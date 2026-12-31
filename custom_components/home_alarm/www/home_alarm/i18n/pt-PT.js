export default {
  "mqttReliability": {
    "retainedPolicy": "Leituras guardadas no broker",
    "ignore": "Ignorar leituras guardadas",
    "state_only": "Mostrar apenas o estado guardado",
    "trigger": "Permitir que as leituras guardadas acionem ações",
    "queueDepth": "Mensagens em fila",
    "overflow": "Mensagens descartadas",
    "duplicates": "Comandos duplicados",
    "expired": "Comandos expirados",
    "cleanup": "Limpeza de tópicos pendente",
    "retainedState": "Estado guardado no broker"
  },
  "meta": {
    "id": "pt-PT",
    "label": "Portuguese (Portugal)",
    "nativeLabel": "Português (Portugal)",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Não foi possível carregar o painel do RUBISE Home Alarm."
    },
    "tabs": {
      "overview": "Resumo",
      "users": "Utilizadores",
      "modes": "Modos",
      "zones": "Zonas",
      "sensors": "Sensores",
      "rfBridge": "RF Bridge",
      "devices": "Dispositivos",
      "recipes": "Receitas",
      "esphomeManager": "Gestor ESPHome",
      "notifications": "Notificações",
      "sensorAlerts": "Alertas de sensores",
      "system": "Sistema",
      "mqttManager": "Gestor MQTT",
      "help": {
        "overview": "Estado atual do alarme e resumo da configuração.",
        "users": "PIN, funções e credenciais.",
        "modes": "Comportamento dos modos de armar.",
        "zones": "Grupos de sensores e áreas.",
        "sensors": "Sensores de alarme geridos.",
        "sensorAlerts": "Regras de alerta por sensor.",
        "notifications": "Dispositivos, grupos e regras de notificação.",
        "recipes": "Ações e horários acionados pelo alarme.",
        "devices": "Detetar entidades do Home Assistant.",
        "mqttManager": "Bridge MQTT e deteção.",
        "rfBridge": "Emparelhamento e diagnóstico de sensores RF integrados.",
        "esphomeManager": "Dispositivos ESPHome e gerador de YAML.",
        "system": "Definições globais.",
        "alarmCard": "Personalize o cartão de alarme do painel de controlo e o assistente de configuração.",
        "sos": "Coação silenciosa, origens de pânico e incidentes de emergência."
      },
      "alarmCard": "Cartão de alarme",
      "sos": "SOS / Coação"
    },
    "common": {
      "actions": "Ações",
      "add": "Adicionar",
      "adding": "A adicionar...",
      "advancedMode": "Modo avançado",
      "alarm": "Alarme",
      "all": "Todos",
      "apply": "Aplicar",
      "available": "disponível",
      "bindings": "associação(ões)",
      "cancel": "Cancelar",
      "change": "Alterar",
      "clear": "Limpar",
      "close": "Fechar",
      "confirm": "Confirmar",
      "conflict": "As definições foram alteradas noutro local. Atualize e reveja antes de guardar.",
      "continue": "Continuar",
      "copy": "Copiar",
      "copied": "copiado",
      "delete": "Eliminar",
      "diagnostics": "Diagnóstico",
      "disabled": "desativado",
      "disable": "Desativar",
      "duplicate": "Duplicar",
      "edit": "Editar",
      "enabled": "ativado",
      "enable": "Ativar",
      "error": "Erro",
      "export": "Exportar",
      "import": "Importar",
      "inactive": "Inativo",
      "active": "Ativo",
      "id": "ID",
      "language": "Idioma",
      "loading": "A carregar",
      "managed": "Gerido",
      "no": "Não",
      "never": "nunca",
      "none": "Nenhum",
      "refresh": "Atualizar",
      "reload": "Recarregar",
      "remove": "Remover",
      "replace": "Substituir",
      "reset": "Repor",
      "resetStats": "Repor estatísticas",
      "retry": "Tentar novamente",
      "save": "Guardar",
      "saved": "Guardado",
      "saving": "A guardar...",
      "search": "Pesquisar",
      "settings": "Definições",
      "showAll": "Mostrar tudo ({{count}})",
      "showAll_one": "Mostrar tudo ({{count}})",
      "showLess": "Mostrar menos",
      "unavailable": "indisponível",
      "unknown": "Desconhecido",
      "unsaved": "Por guardar",
      "validate": "Validar",
      "yes": "Sim",
      "states": {
        "disarmed": "Desarmado",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado de noite",
        "armed_vacation": "Armado em férias",
        "armed_custom_bypass": "Armado com exclusão personalizada",
        "arming": "A armar",
        "arming_home": "A armar em casa",
        "arming_away": "A armar ausente",
        "pending": "Pendente",
        "triggered": "Disparado",
        "sos_triggered": "SOS / Coação disparado",
        "sos_cleared": "SOS / Coação terminado"
      },
      "print": "Imprimir",
      "deleteConfirm": "Eliminar {{name}}?",
      "help": "Ajuda",
      "enabledLabel": "Ativado",
      "disabledLabel": "Desativado",
      "typeToConfirm": "Escreva a frase para confirmar",
      "ok": "OK",
      "hide": "Ocultar"
    },
    "errors": {
      "unexpected": "Ocorreu um erro inesperado",
      "loadConfig": "Falha ao carregar a configuração",
      "panelSectionFailed": "Falha ao carregar a secção do painel",
      "saveFailed": "Falha ao guardar",
      "adminPinRequired": "PIN de administrador necessário para esta alteração",
      "reloadFailed": "Falha ao recarregar",
      "actionFailed": "A ação falhou",
      "sectionFailedToLoad": "Falha ao carregar a secção do painel",
      "sectionFailedToRender": "Falha ao apresentar a secção do painel",
      "configReloadFailed": "Falha ao recarregar a configuração",
      "retry": "Tentar novamente",
      "reloadPanel": "Recarregar painel",
      "resumeRecovered": "Painel recuperado após a retoma do navegador",
      "activeTabUnavailable": "A secção ativa já não está disponível",
      "transitionRecovered": {
        "title": "Transição do alarme recuperada",
        "message": "A operação de armar anterior não foi concluída e o alarme voltou a Desarmado."
      },
      "adminPinTitle": "Confirmar com PIN de administrador",
      "admin_pin_required": "PIN de administrador necessário para esta alteração",
      "adminPinNotEntered": "Não guardado. Esta alteração precisa de um PIN de administrador.",
      "adminPinWrong": "Não guardado. Esse PIN de administrador está errado.",
      "door_side_unknown": "O RUBISE não ouviu bem a porta. Abra-a ou feche-a uma vez e responda de novo.",
      "integrated_rf_bridge_disabled": "O RF Bridge está desligado. Ligue-o nas definições do RF Bridge.",
      "notifications_disabled": "As notificações estão desligadas. Ligue-as em Notificações.",
      "notification_device_disabled": "Este dispositivo ainda não recebe alertas do RUBISE. Ative-o primeiro.",
      "no_enabled_notification_targets": "Ainda não há nenhum dispositivo ativado para notificações.",
      "pin_already_in_use": "Este PIN já está a ser usado. Escolha outro.",
      "invalid_pin_format": "Um PIN tem 4 a 10 dígitos."
    },
    "overview": {
      "currentState": "Estado atual",
      "armDisarm": "Armar / Desarmar",
      "dashboards": "Painel de controlo",
      "enterPin": "Introduza o PIN",
      "pinRequired": "PIN necessário",
      "submit": "Submeter",
      "cancelAction": "Cancelar",
      "noActiveZones": "Sem zonas ativas",
      "sensorsOnline": "Sensores online",
      "zonesCovered": "Zonas cobertas",
      "recentActivity": "Atividade recente",
      "cards": {
        "notificationTargets": "Destinos de notificação",
        "sensorSummary": "Resumo dos sensores",
        "systemSetup": "Configuração do sistema",
        "automationSummary": "Resumo das automatizações",
        "companionTargets": "Destinos de notificação Companion",
        "cameras": "Câmaras geridas"
      },
      "metrics": {
        "enabled": "Ativados",
        "available": "Disponíveis",
        "unavailable": "Indisponíveis",
        "total": "Total",
        "managed": "Geridos",
        "known": "Conhecidos",
        "alerts": "Alertas",
        "armModes": "Modos de armar",
        "visibleZones": "Zonas visíveis",
        "admins": "Administradores",
        "otherUsers": "Outros utilizadores",
        "alarmActions": "Ações do alarme",
        "inputAdapters": "Adaptadores de entrada",
        "schedules": "Horários",
        "targets": "Destinos",
        "alertRules": "Regras de alerta",
        "users": "Utilizadores",
        "reactions": "Reações",
        "actionSchedules": "Horários de ações",
        "vacationSchedules": "Horários de férias",
        "alarmSchedules": "Horários do alarme",
        "paired": "Emparelhados",
        "warnings": "Avisos",
        "bursts": "Rajadas",
        "runtime": "Execução",
        "devices": "Dispositivos",
        "panels": "Painéis"
      },
      "status": {
        "allTargetsReachable": "Todos os destinos ativados estão acessíveis",
        "noEnabledTargets": "Nenhum destino de notificação ativado",
        "noActiveSensorAlerts": "Nenhum alerta de sensor ativo",
        "historyPanelEnabled": "Painel do Histórico ativado",
        "historyPanelDisabled": "Painel do Histórico desativado",
        "noAutomationRecipes": "Nenhuma receita de automatização configurada",
        "moreUnavailable": "mais {{count}} indisponíveis",
        "moreUnavailable_one": "mais {{count}} indisponível",
        "armModesEnabled": "{{count}} modos de armar ativados",
        "armModesEnabled_one": "{{count}} modo de armar ativado",
        "usersGuests": "{{users}} utilizadores, {{guests}} convidados",
        "reactionsSchedules": "{{reactions}} reações, {{schedules}} horários",
        "targetsCount": "{{count}} destinos",
        "targetsCount_one": "{{count}} destino",
        "knownSensorsCount": "{{count}} sensores conhecidos",
        "knownSensorsCount_one": "{{count}} sensor conhecido",
        "sensorAlertsCount": "{{count}} alertas de sensores",
        "sensorAlertsCount_one": "{{count}} alerta de sensor",
        "actionTargetsCount": "{{count}} destinos de ação",
        "actionTargetsCount_one": "{{count}} destino de ação"
      },
      "hero": {
        "title": "Estado atual do alarme",
        "description": "O Resumo é um painel de estado e de navegação. Use o Cartão de alarme inteligente para os controlos de armar/desarmar.",
        "ready": "Pronto",
        "protected": "Protegido",
        "pending": "A armar ou em espera",
        "triggered": "Alarme disparado",
        "triggeredBy": "Disparado por {{sensor}}",
        "exitDelay": "Atraso de saída: {{seconds}}s",
        "entryDelay": "Atraso de entrada: {{seconds}}s",
        "waiting": "A aguardar atualização",
        "lastActivity": "Última atividade: {{sensor}} · {{time}}",
        "noActivity": "Sem atividade recente de sensores"
      },
      "actions": {
        "openAlarmCard": "Abrir o Cartão de alarme",
        "openHistory": "Abrir o Histórico",
        "enableHistory": "Ativar o Histórico",
        "openNotifications": "Abrir as Notificações",
        "openSensors": "Abrir os Sensores",
        "openSensorAlerts": "Abrir os Alertas de sensores",
        "openSystem": "Abrir o Sistema",
        "openUsers": "Abrir os Utilizadores",
        "openRecipes": "Abrir as Receitas",
        "openRfBridge": "Abrir o RF Bridge",
        "openEspHome": "Abrir o Gestor ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Informação",
        "warn": "Requer atenção",
        "critical": "Crítico",
        "neutral": "Estado"
      },
      "health": {
        "title": "Estado do sistema",
        "description": "Cartões de estado compactos dos principais subsistemas do RUBISE Home Alarm.",
        "notifications": {
          "title": "Destinos de notificação",
          "ok": "Todos os destinos ativados estão acessíveis",
          "unavailable": "{{count}} destinos indisponíveis",
          "unavailable_one": "{{count}} destino indisponível",
          "disabled": "Notificações desativadas"
        },
        "sensors": {
          "title": "Resumo dos sensores",
          "ok": "Nenhum sensor ativo comunicado",
          "active": "{{count}} sensores ativos",
          "active_one": "{{count}} sensor ativo"
        },
        "system": {
          "title": "Configuração do sistema",
          "ok": "A configuração base parece pronta",
          "historyOff": "Painel do Histórico desativado"
        },
        "automation": {
          "title": "Resumo das automatizações",
          "summary": "{{reactions}} reações · {{schedules}} horários",
          "invalid": "{{count}} horários inválidos",
          "invalid_one": "{{count}} horário inválido"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Execução ativa",
          "enabled": "Ativado, a aguardar atividade",
          "disabled": "RF Bridge integrado desativado"
        },
        "esphome": {
          "title": "Gestor ESPHome",
          "summary": "{{count}} dispositivos geridos",
          "summary_one": "{{count}} dispositivo gerido",
          "empty": "Sem dispositivos geridos"
        }
      },
      "attention": {
        "title": "Requer atenção",
        "description": "Itens acionáveis, com um motivo e um impacto claros.",
        "notificationsDisabled": {
          "title": "As notificações estão desativadas",
          "description": "O RUBISE está configurado para não enviar notificações.",
          "reason": "O interruptor global das Notificações está desligado.",
          "impact": "Os eventos de alarme, SOS e Alertas de sensores podem continuar a ser registados, mas ninguém será notificado através dos destinos configurados."
        },
        "noNotificationTargets": {
          "title": "Nenhum destino de notificação configurado",
          "description": "Não há destino para o envio de alertas.",
          "reason": "Não está configurado nenhum destino de aplicação móvel, serviço notify ou evento personalizado.",
          "impact": "Mesmo com as notificações ativadas, o RUBISE não tem para onde enviar mensagens de alarme ou de alerta de sensores."
        },
        "notificationUnavailable": {
          "title": "{{count}} destinos de notificação indisponíveis",
          "title_one": "{{count}} destino de notificação indisponível",
          "description": "Um ou mais destinos de notificação ativados não podem ser contactados neste momento.",
          "reason": "{{count}} destinos ativados estão a comunicar indisponibilidade ou falta de disponibilidade.",
          "reason_one": "{{count}} destino ativado está a comunicar indisponibilidade ou falta de disponibilidade.",
          "impact": "As notificações importantes de alarme ou de alerta de sensores podem não chegar a todos os dispositivos ou serviços previstos."
        },
        "noManagedSensors": {
          "title": "Sem sensores de alarme geridos",
          "description": "O alarme não tem inventário de sensores geridos para avaliar.",
          "reason": "Não está configurado nenhum sensor gerido pelo RUBISE.",
          "impact": "As zonas e os modos de alarme não podem proteger a casa enquanto não forem adicionados e atribuídos sensores."
        },
        "activeSensors": {
          "title": "{{count}} sensores ativos",
          "title_one": "{{count}} sensor ativo",
          "description": "Os sensores estão ativos enquanto o estado do alarme os torna relevantes.",
          "reason": "O alarme está armado, a armar, pendente ou disparado e há {{count}} sensores ativos.",
          "reason_one": "O alarme está armado, a armar, pendente ou disparado e há {{count}} sensor ativo.",
          "impact": "Sensores abertos ou ativos podem afetar a prontidão, o atraso de entrada/saída ou o contexto do disparo atual."
        },
        "sensorAlertsDisabled": {
          "title": "Alertas de sensores configurados mas desativados",
          "description": "Os alertas de presença silenciosos estão configurados, mas não serão acionados.",
          "reason": "Existem {{count}} regras de Alertas de sensores enquanto a funcionalidade Alertas de sensores está desativada.",
          "reason_one": "Existe {{count}} regra de Alertas de sensores enquanto a funcionalidade Alertas de sensores está desativada.",
          "impact": "O alarme principal não é afetado, mas essas regras, que só enviam notificações, não notificarão quando os sensores ou zonas correspondentes ficarem ativos."
        },
        "historyDisabled": {
          "title": "Painel do Histórico desativado",
          "description": "O painel nativo do Histórico detalhado não está registado.",
          "reason": "A definição do painel do Histórico do alarme está desligada.",
          "impact": "O Resumo pode continuar a mostrar um pequeno resumo da atividade recente, mas as cronologias detalhadas, a reprodução, os mapas de calor e as exportações não estão disponíveis na barra lateral."
        },
        "noAdmins": {
          "title": "Sem utilizadores administradores configurados",
          "description": "Atualmente, nenhum utilizador RUBISE tem a função de administrador.",
          "reason": "A lista de Utilizadores tem zero utilizadores com a função de administrador.",
          "impact": "Os fluxos de gestão e de recuperação podem tornar-se pouco claros, porque as ações reservadas a administradores exigem uma conta de administrador."
        },
        "invalidSchedules": {
          "title": "{{count}} horários inválidos",
          "title_one": "{{count}} horário inválido",
          "description": "Alguns horários das Receitas não puderam ser registados pelo agendador.",
          "reason": "{{count}} horários têm uma configuração de hora, dia, ação ou segurança inválida.",
          "reason_one": "{{count}} horário tem uma configuração de hora, dia, ação ou segurança inválida.",
          "impact": "Esses horários não serão executados enquanto a respetiva configuração não for corrigida."
        },
        "noNextRun": {
          "title": "{{count}} horários sem próxima execução",
          "title_one": "{{count}} horário sem próxima execução",
          "description": "Alguns horários ativados não têm atualmente previsão de voltar a ser executados.",
          "reason": "{{count}} horários estão ativados, mas não têm hora de execução futura.",
          "reason_one": "{{count}} horário está ativado, mas não tem hora de execução futura.",
          "impact": "O horário pode estar fora do âmbito de propósito, ou pode ser preciso ajustar os seus dias, hora, ações ou limites de modo."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge desativado com sensores emparelhados",
          "description": "Existem sensores RF emparelhados, mas a execução do RF Bridge integrado está desligada.",
          "reason": "O RF Bridge tem sensores emparelhados guardados enquanto a receção RF integrada está desativada.",
          "impact": "As definições dos sensores RF guardados mantêm-se, mas a atividade RF em direto não será processada pelo bridge integrado."
        },
        "rfWarnings": {
          "title": "{{count}} avisos do RF Bridge",
          "title_one": "{{count}} aviso do RF Bridge",
          "description": "O diagnóstico do RF Bridge encontrou grupos de avisos que podem precisar de revisão.",
          "reason": "Atualmente são comunicados {{count}} grupos de avisos do RF Bridge.",
          "reason_one": "Atualmente é comunicado {{count}} grupo de avisos do RF Bridge.",
          "impact": "Alguns sensores RF podem ter problemas de mapeamento, de reconhecimento, de filtragem ou de capacidade de disparo."
        },
        "esphomeWarnings": {
          "title": "{{count}} avisos do ESPHome",
          "title_one": "{{count}} aviso do ESPHome",
          "description": "O Gestor ESPHome tem avisos gerados ou ao nível dos dispositivos.",
          "reason": "Atualmente são comunicados {{count}} avisos do ESPHome.",
          "reason_one": "Atualmente é comunicado {{count}} aviso do ESPHome.",
          "impact": "Os painéis gerados ou os módulos geridos podem continuar a funcionar, mas a sua configuração deve ser revista antes de contar com eles."
        },
        "labels": {
          "reason": "Motivo:",
          "impact": "Porque é importante:"
        },
        "dismiss": "Dispensar",
        "dismissAria": "Dispensar {{title}}",
        "showDismissed": "Mostrar dispensados ({{count}})",
        "showDismissed_one": "Mostrar dispensados ({{count}})",
        "dismissedDescription": "Os avisos atuais foram dispensados. Voltarão a aparecer se o estado de saúde correspondente mudar.",
        "notificationRuleNoRecipients": {
          "title": "“{{rule}}” não notifica ninguém",
          "description": "Esta notificação está ativa, mas nenhum dos seus grupos tem um telemóvel ou destino ativado.",
          "reason": "Todos os grupos desta regra estão vazios, ou os seus dispositivos estão desativados ou não estão atribuídos a um administrador.",
          "impact": "Quando isto acontecer, o RUBISE regista-o, mas ninguém recebe uma notificação. Adicione um dispositivo ao grupo ou escolha outro grupo."
        }
      },
      "registry": {
        "description": "Estado de funcionamento atual com base em verificações partilhadas do servidor. Os sistemas opcionais em bom estado ficam compactos.",
        "openConfiguration": "Rever configuração",
        "healthySystems": "Sistemas em bom estado ({{count}})",
        "healthySystems_one": "Sistemas em bom estado ({{count}})",
        "loading": "O estado do sistema está a carregar.",
        "states": {
          "healthy": "OK",
          "informational": "Informação",
          "degraded": "Requer atenção",
          "critical": "Crítico",
          "unknown": "Desconhecido",
          "disabled": "Desativado",
          "not_configured": "Não configurado"
        },
        "categories": {
          "core_protection": "Proteção principal",
          "communications": "Comunicações",
          "automation": "Automatização",
          "integrity": "Integridade e manutenção"
        },
        "providers": {
          "alarm_runtime": "Execução do alarme",
          "protection_coverage": "Cobertura de proteção",
          "sensors": "Sensores",
          "credentials_access": "Credenciais e acesso",
          "notifications": "Envio de notificações",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Receitas e horários",
          "sensor_alerts": "Alertas de sensores",
          "storage": "Estado do armazenamento",
          "backup_recovery": "Cópia de segurança e recuperação",
          "sos_duress": "SOS / Coação",
          "capability_registry": "Ações do alarme",
          "guided_test": "Teste guiado do alarme",
          "phone_departure": "Saída do telemóvel",
          "history_retention": "Retenção do histórico",
          "configuration_sync": "Sincronização da configuração",
          "cameras": "Câmaras"
        },
        "summary": {
          "sos": "Incidente SOS ativo: {{active}}",
          "phoneDeparture": "{{rules}} regras de armar inteligente; {{profiles}} perfis de localização",
          "capabilities": "{{targets}} destinos registados; {{unavailable}} indisponíveis",
          "sync": "A revisão da configuração {{revision}} está sincronizada",
          "history": "Retenção do histórico: {{days}} dias",
          "guidedTest": "Estado do teste guiado: {{status}}",
          "alarmRuntime": "Estado atual: {{state}}",
          "protection": "{{modes}} modos ativados protegem {{sensors}} sensores",
          "sensors": "{{enabled}} ativados; {{unavailable}} indisponíveis",
          "notifications": "{{available}} de {{eligible}} destinos ativados estão acessíveis",
          "mqtt": "{{subscriptions}} subscrições ativas",
          "rfBridge": "{{paired}} sensores emparelhados; execução ativa: {{runtime}}",
          "esphome": "{{enabled}} dispositivos ativados; {{unavailable}} indisponíveis; {{unknown}} a aguardar estado em direto",
          "recipes": "{{active}} automatizações ativas; {{invalid}} inválidas",
          "sensorAlerts": "{{rules}} regras; {{suspended}} suspensas",
          "storage": "As escritas no armazenamento principal são monitorizadas",
          "backup": "{{snapshots}} cópias de recuperação disponíveis",
          "checkFailed": "Não foi possível concluir esta verificação de estado",
          "unknown": "O estado de funcionamento é atualmente desconhecido",
          "access": "{{users}} utilizadores; {{admins}} administradores",
          "cameras": "{{enabled}} deteções de câmara em uso; {{unavailable}} indisponíveis",
          "sosClear": "Nenhum incidente SOS ativo · destinos de envio: {{targets}}",
          "sosActive": "Incidente SOS ativo · destinos de envio: {{targets}}",
          "rfBridgeRunning": "Recetor em funcionamento · sensores emparelhados: {{paired}}",
          "rfBridgeStopped": "Recetor parado · sensores emparelhados: {{paired}}"
        },
        "metrics": {
          "needs_review": "Requer revisão",
          "active_incident": "Incidente ativo",
          "delivery_targets": "Destinos de envio",
          "profiles": "Perfis",
          "targets": "Destinos",
          "revision": "Revisão",
          "retention_days": "Dias de retenção",
          "active_session": "Sessão ativa",
          "state": "Estado",
          "transition": "Transição",
          "enabled_modes": "Modos ativados",
          "protected_sensors": "Sensores protegidos",
          "zones": "Zonas",
          "enabled": "Ativados",
          "unavailable": "Indisponíveis",
          "active": "Ativos",
          "users": "Utilizadores",
          "admins": "Administradores",
          "reachable": "Acessíveis",
          "needs_attention": "Requerem atenção",
          "unknown": "Desconhecidos",
          "subscriptions": "Subscrições",
          "available": "Disponíveis",
          "paired": "Emparelhados",
          "runtime": "Execução",
          "warnings": "Avisos",
          "invalid": "Inválidos",
          "rules": "Regras",
          "suspended": "Suspensas",
          "write_failures": "Falhas de escrita",
          "blocked": "Escritas bloqueadas",
          "recovery_snapshots": "Cópias de recuperação",
          "history_pending": "Histórico a aguardar gravação",
          "oldest_unsaved_seconds": "Alteração não guardada mais antiga",
          "unmerged_bytes": "Histórico ainda não combinado",
          "merge_failures": "Falhas de combinação",
          "cleanup_backlog": "Limpeza em atraso",
          "rf_pending": "Aprendizagem RF a aguardar gravação",
          "rf_unmerged_bytes": "Aprendizagem RF ainda não combinada",
          "rf_commit_ms": "Última gravação RF",
          "rf_cleanup_backlog": "Limpeza RF em atraso",
          "pending_mutation_estimated_bytes": "Tamanho das alterações não guardadas",
          "pending_mutation_count": "Alterações não guardadas",
          "capacity_warning": "Pouco espaço em disco",
          "capacity_available": "Verificação do disco a funcionar",
          "recovery_archive_bytes": "Tamanho do arquivo de recuperação"
        },
        "issues": {
          "guidedTest": {
            "title": "O último teste guiado requer revisão",
            "description": "{{count}} itens do teste falharam ou requerem a revisão de um administrador.",
            "description_one": "{{count}} item do teste falhou ou requer a revisão de um administrador.",
            "impact": "A proteção não deve ser considerada totalmente verificada até estes itens do teste estarem resolvidos."
          },
          "alarmUnavailable": {
            "title": "A execução do alarme está indisponível",
            "description": "A entidade principal do alarme não está atualmente carregada.",
            "impact": "Não é possível confiar no estado do alarme nem nas ações de segurança até a execução recuperar."
          },
          "transition": {
            "title": "A transição do alarme requer revisão",
            "description": "O diagnóstico de transição comunica um estado de watchdog inconsistente ou falhado.",
            "impact": "Um atraso de entrada ou de saída pode não terminar como esperado."
          },
          "noModes": {
            "title": "Nenhum modo de alarme ativado",
            "description": "Não é possível armar a proteção porque todos os modos de alarme estão desativados.",
            "impact": "A casa não tem nenhum modo de proteção armada utilizável."
          },
          "sensorsUnavailable": {
            "title": "{{count}} sensores ativados estão indisponíveis",
            "title_one": "{{count}} sensor ativado está indisponível",
            "description": "Os sensores de proteção configurados estão em falta ou indisponíveis no Home Assistant.",
            "impact": "As áreas afetadas podem não comunicar atividade de intrusão."
          },
          "notificationTarget": {
            "title": "Um destino de notificação requer atenção",
            "description": "O destino ativado está atualmente indisponível ({{reason}}).",
            "impact": "As mensagens de alarme ou de SOS encaminhadas para este destino podem não chegar."
          },
          "mqtt": {
            "title": "O MQTT está ativado, mas indisponível",
            "description": "O bridge MQTT não pode usar atualmente a integração MQTT do Home Assistant.",
            "impact": "As entradas e saídas MQTT configuradas podem deixar de atualizar."
          },
          "rfRuntime": {
            "title": "A execução do RF Bridge está inativa",
            "description": "O RF Bridge integrado está ativado, mas não há nenhuma execução ativa.",
            "impact": "A atividade dos sensores RF emparelhados pode não chegar ao alarme."
          },
          "esphome": {
            "title": "{{name}} está indisponível",
            "description": "O RUBISE não consegue confirmar que este dispositivo funciona. Um dispositivo a funcionar contacta o RUBISE pelo menos uma vez por minuto, e ultimamente não chegou nenhum contacto. O Home Assistant pode continuar a mostrá-lo como disponível.",
            "impact": "Este painel ou módulo pode não receber nem enviar atualizações do alarme."
          },
          "sensorAlerts": {
            "title": "As regras de Alertas de sensores requerem reparação manual",
            "description": "{{count}} regras perderam dependências de notificação que não podem ser restauradas automaticamente.",
            "description_one": "{{count}} regra perdeu dependências de notificação que não podem ser restauradas automaticamente.",
            "impact": "Essas regras não enviarão alertas até os respetivos destinos serem revistos."
          },
          "sensorAlertsSuspended": {
            "title": "As regras de Alertas de sensores estão temporariamente suspensas",
            "description": "{{count}} regras estão a aguardar dispositivos de notificação removidos.",
            "description_one": "{{count}} regra está a aguardar dispositivos de notificação removidos.",
            "impact": "Essas regras permanecem seguras, mas não podem enviar até voltar a existir um percurso elegível."
          },
          "storage": {
            "title": "As escritas no armazenamento principal estão a falhar",
            "description": "O RUBISE detetou {{count}} falhas consecutivas de escrita no armazenamento.",
            "description_one": "O RUBISE detetou {{count}} falha consecutiva de escrita no armazenamento.",
            "impact": "As alterações de configuração podem não sobreviver a um reinício; reveja de imediato o estado do armazenamento."
          },
          "backup": {
            "title": "A recuperação da cópia de segurança falhou",
            "description": "O último diário de restauro comunica uma recuperação ou reversão falhada.",
            "impact": "A integridade da configuração tem de ser revista antes de outro restauro."
          },
          "checkFailed": {
            "title": "Falhou uma verificação do estado do sistema",
            "description": "Um subsistema não conseguiu calcular o seu estado atual.",
            "impact": "Os restantes resultados de estado continuam válidos, mas o estado deste subsistema é desconhecido."
          },
          "history": {
            "title": "A retenção do histórico é inválida",
            "description": "O Histórico do alarme está ativado, mas o seu período de retenção não é válido.",
            "impact": "A limpeza ou a retenção do histórico não pode funcionar de forma previsível até a definição ser corrigida."
          },
          "sos": {
            "title": "O SOS não tem percurso de notificação",
            "impact": "As mensagens de emergência não podem ser enviadas até um percurso de notificação ser restabelecido.",
            "description": "Está ativo um incidente SOS ou de coação, mas nenhum destino de notificação ativado é elegível."
          },
          "capabilities": {
            "title": "Os destinos das ações do alarme requerem revisão",
            "description": "{{count}} destinos de ação ativados estão explicitamente indisponíveis.",
            "description_one": "{{count}} destino de ação ativado está explicitamente indisponível.",
            "impact": "As receitas ou controlos que usam esses destinos podem não ser concluídos."
          },
          "phoneDeparture": {
            "title": "Os perfis de Saída do telemóvel requerem revisão",
            "description": "{{count}} perfis de armar inteligente ou de localização têm dependências inválidas.",
            "description_one": "{{count}} perfil de armar inteligente ou de localização tem dependências inválidas.",
            "impact": "O armar por saída pode não ser executado até esses perfis serem reparados."
          },
          "cameraDetection": {
            "title": "{{count}} entradas de deteção de câmara estão indisponíveis",
            "title_one": "{{count}} entrada de deteção de câmara está indisponível",
            "impact": "Os canais de alarme ou de alerta de câmara afetados não podem comunicar novas deteções.",
            "description": "Uma entidade de deteção de câmara configurada está em falta ou indisponível no Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Nenhum sensor protege a sua casa",
            "description": "Tem sensores, mas nenhum modo de armar ativado os usa.",
            "impact": "Armar não vai detetar nada enquanto um modo não vigiar uma zona com sensores."
          },
          "sensorAlertsNoPhone": {
            "description": "Regras de alerta sem ninguém para avisar: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} precisa de firmware novo",
            "description": "O firmware deste dispositivo é demasiado antigo para esta versão do RUBISE, por isso nada do que ele envia chega. Abra o Gestor ESPHome no painel do RUBISE, gere de novo o ficheiro do dispositivo e grave-o.",
            "impact": "Até lá, um teclado ou leitor não consegue armar nem desarmar, e um relé não transmite os seus sensores de 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Os sensores de 433 MHz podem mostrar um estado antigo",
            "description": "Nenhum relé está confirmado como a funcionar, por isso o RUBISE não está a receber nada dos seus sensores de 433 MHz ({{count}}). Cada um continua a mostrar o último estado.",
            "impact": "Uma porta aberta pode aparecer como fechada, e estes sensores não conseguem disparar o alarme."
          }
        },
        "details": "Detalhes ({{count}})",
        "details_one": "Detalhes ({{count}})",
        "noConfigured": "Nenhum sistema configurado"
      },
      "activity": {
        "title": "Atividade recente",
        "description": "Uma vista simples da atividade recente dos sensores. Abra o Histórico para ver o registo completo de eventos.",
        "empty": "Ainda não há atividade recente disponível.",
        "unknownTime": "Hora desconhecida",
        "justNow": "agora mesmo",
        "minutesAgo": "há {{count}} min",
        "minutesAgo_one": "há {{count}} min",
        "hoursAgo": "há {{count}} h",
        "hoursAgo_one": "há {{count}} h"
      },
      "quickActions": {
        "title": "Ações rápidas",
        "description": "Salte para a área de configuração ou de gestão certa.",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestor ESPHome",
        "recipes": "Receitas",
        "alarmCard": "Cartão de alarme",
        "history": "Histórico",
        "guidedTest": "Executar teste guiado do alarme"
      }
    },
    "users": {
      "title": "Utilizadores",
      "addUser": "Adicionar utilizador",
      "editUser": "Editar utilizador",
      "name": "Nome",
      "role": "Função",
      "pin": "PIN",
      "adminPin": "PIN de administrador",
      "adminPinAddHelp": "Necessário para autorizar a adição de um utilizador",
      "accountEnabled": "Conta ativada",
      "credentials": "Credenciais",
      "credentialEnrollment": "Registo de credenciais",
      "pinLockout": "Bloqueio por PIN",
      "sosDuressMode": "Modo SOS / Coação",
      "sosSources": "Origens de SOS",
      "rfidTags": "Etiquetas RFID",
      "fingerprints": "Impressões digitais",
      "roles": {
        "admin": "Administrador",
        "user": "Utilizador",
        "guest": "Convidado"
      },
      "noUsers": "Nenhum utilizador configurado",
      "errors": {
        "adminPinRequiredAdd": "É necessário o PIN de administrador para adicionar utilizadores",
        "nameRequired": "O nome é obrigatório",
        "pinRequired": "O PIN é obrigatório",
        "pinMin4": "O PIN tem de ter pelo menos 4 dígitos",
        "addFailed": "Falha ao adicionar utilizador",
        "saveFailed": "Não foi possível guardar o utilizador",
        "currentAdminPinRequired": "É necessário o PIN de administrador atual",
        "newPinRequired": "É necessário o novo PIN",
        "pinsDoNotMatch": "Os PIN não coincidem",
        "changePinFailed": "Não foi possível alterar o PIN",
        "adminPinRequiredRemove": "É necessário o PIN de administrador para remover utilizadores",
        "removeFailed": "Não foi possível remover o utilizador",
        "lockoutMaxFailures": "O máximo de falhas tem de estar entre 1 e 50",
        "lockoutInitial": "A duração do bloqueio inicial tem de estar entre 1 e 86400 segundos",
        "lockoutMultiplier": "O multiplicador tem de estar entre 1 e 100",
        "confirmDefaultSosPin": "Confirme o PIN de SOS predefinido antes de ativar o SOS",
        "adminPinRequired": "É necessário o PIN de administrador",
        "sosPinMin6": "O PIN de SOS tem de ter pelo menos 6 dígitos",
        "pickManagedSensor": "Escolha primeiro um sensor gerido",
        "managedSensorNotFound": "Sensor gerido não encontrado",
        "selectManagedPanel": "Selecione um painel de alarme gerido",
        "credentialStartFailed": "Não foi possível iniciar o registo",
        "credentialUpdateFailed": "Não foi possível atualizar a credencial",
        "credentialRemoveFailed": "Não foi possível remover a credencial",
        "credentialCancelFailed": "Não foi possível cancelar o registo",
        "fingerprint_slot_in_use": "Outra impressão digital usa agora esta posição. Elimine esta e registe o dedo de novo.",
        "enrollment_active": "Ainda está a decorrer outro registo. Cancele-o primeiro ou espere que termine."
      },
      "lockout": {
        "enable": "Ativar bloqueio",
        "enableHelp": "Bloquear o acesso após falhas repetidas de PIN",
        "logFailedAttempts": "Registar tentativas falhadas",
        "logFailedAttemptsHelp": "Regista cada PIN falhado no histórico de atividade",
        "maxFailures": "Máximo de falhas antes do bloqueio",
        "maxFailuresHelp": "PIN errados consecutivos que provocam o primeiro bloqueio",
        "initialDuration": "Duração do bloqueio inicial",
        "initialDurationHelp": "Quanto tempo dura o primeiro bloqueio",
        "escalationMultiplier": "Multiplicador de escalonamento",
        "escalationMultiplierHelp": "Cada bloqueio seguinte dura este número de vezes mais",
        "units": {
          "failures": "falhas",
          "seconds": "segundos",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "As origens de SOS devem ser entradas dedicadas exclusivamente a emergências. Quando se usa aqui um sensor gerido, este é movido para uma zona SOS oculta e excluído de todos os modos de alarme normais.",
        "activeIncident": "Incidente ativo: {{type}} às {{time}}",
        "noActiveIncident": "Nenhum incidente SOS ativo",
        "enable": "Ativar o modo SOS / Coação",
        "enableHelp": "Permite que o PIN de coação e as origens configuradas criem incidentes SOS",
        "confirmDefaultPin": "Confirmar o PIN de SOS predefinido",
        "confirmDefaultPinHelp": "Necessário antes de ativar enquanto um PIN de emergência ainda usar o valor predefinido.",
        "enablePin": "Ativar o PIN de SOS",
        "enablePinHelp": "Reconhecer o PIN de SOS dedicado nas ações de armar e desarmar",
        "allowDuringLockout": "Permitir durante o bloqueio",
        "allowDuringLockoutHelp": "Permite usar o PIN de SOS e o PIN de coação durante o bloqueio por PIN. Após 3 PIN errados, todos os PIN ficam bloqueados até o bloqueio terminar.",
        "pinBehavior": "Comportamento do PIN",
        "pinBehaviorHelp": "O desarmar silencioso destina-se a situações de desarme forçado",
        "sourceBehavior": "Comportamento da origem",
        "sourceBehaviorHelp": "O SOS autónomo deixa o estado do alarme inalterado",
        "silentDisarm": "Desarmar silencioso",
        "standaloneSos": "SOS autónomo",
        "logIncidents": "Registar incidentes SOS",
        "logIncidentsHelp": "Guarda as entradas no registo de auditoria de SOS reservado a administradores",
        "requireAdminClear": "Exigir PIN de administrador para encerrar",
        "requireAdminClearHelp": "Quando ativado, encerrar um incidente exige um PIN de administrador",
        "notifyGroupsHelp": "Destinos da regra de notificação sos_triggered",
        "notifyDevices": "Notificar dispositivos",
        "notifyDevicesHelp": "Destinos diretos de dispositivos da regra de notificação sos_triggered",
        "noEnabledDevices": "Nenhum dispositivo ativado",
        "noSources": "Nenhuma origem de SOS configurada",
        "sourceMetaManaged": "Sensor gerido {{id}} - {{summary}}",
        "sourceMetaLegacy": "origem antiga",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Alterar PIN de SOS",
        "addSource": "Adicionar origem",
        "changePinTitle": "Alterar PIN de SOS",
        "newPin": "Novo PIN de SOS",
        "confirmPin": "Confirmar PIN de SOS",
        "pinMinHelp": "Mínimo de 6 dígitos",
        "clearIncidentTitle": "Encerrar incidente SOS",
        "clearWarning": "Encerrar o SOS confirma a receção do incidente ativo.",
        "clearAdminDisabled": "O requisito de PIN de administrador está desativado para as operações de encerramento.",
        "clearPolicyTitle": "Política de encerramento",
        "clearPolicyWarning": "Alterar esta definição exige um PIN de administrador.",
        "addSourceTitle": "Adicionar origem de SOS",
        "editSourceTitle": "Editar origem de SOS",
        "sourceDialogWarning": "As origens de SOS têm de ser primeiro adicionadas como sensores geridos nos separadores Sensores ou Dispositivos. Escolha aqui um sensor dedicado exclusivamente a emergências; será retirado das zonas normais e colocado na zona SOS oculta.",
        "sourceDialogHelp": "O sensor selecionado pode disparar o SOS a partir de eventos do RF Bridge, associações a entidades HA, origens de eventos externos ou injeções manuais/de sensores personalizados, desde que essas entradas correspondam a este sensor gerido.",
        "pickManagedSensor": "Escolher origem do sensor gerido...",
        "noManagedSensors": "Não há sensores geridos disponíveis. Adicione primeiro a entrada de emergência em Sensores ou Dispositivos e volte depois aqui.",
        "supportedThrough": "Suportado através de: {{summary}}",
        "movedToTab": "O comportamento de SOS e Coação é agora configurado no separador SOS / Coação. As credenciais dos utilizadores permanecem aqui; o comportamento de emergência, as origens e as ferramentas de incidentes ficam no fluxo dedicado.",
        "openSosTab": "Abrir SOS / Coação"
      },
      "dialogs": {
        "changePinTitle": "Alterar PIN - {{name}}",
        "currentAdminPin": "PIN de administrador atual",
        "newPin": "Novo PIN",
        "confirmNewPin": "Confirmar novo PIN",
        "removeUserTitle": "Remover utilizador - {{name}}",
        "removeUserWarning": "Isto remove {{name}} do sistema de forma permanente. O nome deixará de aparecer em futuras entradas do registo de atividade. Para manter o histórico intacto e impedir o acesso, use antes Editar -> desativar a conta.",
        "removalAuthHelp": "Necessário para autorizar a remoção",
        "removeUser": "Remover utilizador"
      },
      "credentialsPanel": {
        "help": "As credenciais de hardware seguem as permissões de função já existentes deste utilizador.",
        "addTag": "Adicionar etiqueta",
        "addRfid": "Adicionar RFID",
        "addFingerprint": "Adicionar impressão digital",
        "rfidTags": "Etiquetas RFID",
        "fingerprints": "Impressões digitais",
        "tagIdentities": "Identidades de etiquetas",
        "noRfid": "Nenhuma credencial RFID atribuída.",
        "noFingerprints": "Nenhuma credencial de impressão digital atribuída.",
        "noTagIdentities": "Nenhuma identidade de etiqueta unificada atribuída.",
        "rfidTag": "Etiqueta RFID",
        "fingerprint": "Impressão digital",
        "tagIdentity": "Identidade de etiqueta",
        "noTagAliases": "Sem alias",
        "linkAlias": "Associar alias",
        "revokeAlias": "Revogar alias",
        "deleteAlias": "Eliminar alias",
        "revoked": "Revogada",
        "unverified": "Não verificada",
        "finger": "Dedo {{id}}",
        "maskedUidUnavailable": "UID mascarado indisponível",
        "panel": "Painel {{id}}",
        "confidence": "Confiança {{value}}",
        "created": "Criada {{value}}",
        "lastUsed": "Última utilização {{value}}",
        "noActiveEnrollment": "Nenhum registo de credencial ativo.",
        "fingerprintEnrollmentActive": "Registo de impressão digital ativo",
        "rfidEnrollmentActive": "Registo RFID ativo",
        "tagEnrollmentActive": "Registo de etiqueta ativo",
        "enrollmentUser": "Utilizador: {{user}}",
        "enrollmentPanel": "Painel: {{panel}}",
        "enrollmentReader": "Leitor: {{reader}}",
        "enrollmentStarted": "Iniciado: {{time}}",
        "enrollmentExpires": "Expira: {{time}}",
        "fingerSlot": "Posição do dedo: {{id}}",
        "tagScanProgress": "Leituras da etiqueta capturadas: {{count}} de 2. Leia a mesma etiqueta uma segunda vez para a verificar.",
        "tagScanProgress_one": "Leituras da etiqueta capturadas: {{count}} de 2. Leia a mesma etiqueta uma segunda vez para a verificar.",
        "capturedAlias": "Alias capturado: {{value}}",
        "cancelEnrollment": "Cancelar registo",
        "addCredentialTitle": "Adicionar {{type}} - {{user}}",
        "addTagTitle": "Adicionar etiqueta - {{user}}",
        "linkAliasTitle": "Associar alias - {{name}}",
        "enrollHelp": "Inicia uma janela de registo de 3 minutos no painel de alarme gerido selecionado. O próximo {{event}} fica associado a este utilizador.",
        "tagEnrollHelp": "Inicia uma janela de registo guiado de etiquetas. As leituras durante o registo são capturadas apenas para a configuração e não armam nem desarmam o alarme. Leia a mesma etiqueta duas vezes e confirme.",
        "linkAliasHelp": "Isto associa um novo alias específico do leitor à identidade de etiqueta selecionada. A identidade e as permissões existentes permanecem as mesmas.",
        "fingerprintCompletion": "conclusão do registo da impressão digital",
        "rfidScan": "leitura de etiqueta RFID",
        "selectPanel": "Selecionar painel de alarme gerido...",
        "defaultHaTagReader": "Leitor de etiquetas predefinido do Home Assistant",
        "labelOptional": "Nome (opcional)",
        "fingerprintLabelHelp": "Nome amigável para esta impressão digital guardada",
        "rfidLabelHelp": "Nome amigável para esta etiqueta guardada",
        "tagIdentityLabelHelp": "Nome amigável para esta identidade de etiqueta unificada",
        "startEnrollment": "Iniciar registo",
        "startTagEnrollment": "Iniciar registo de etiqueta",
        "starting": "A iniciar...",
        "confirmTagTitle": "Confirmar registo da etiqueta",
        "confirmTagHelp": "Confirme o alias de etiqueta verificado {{value}}. Os ID de etiqueta em bruto nunca são mostrados nem guardados neste painel.",
        "confirmTag": "Confirmar etiqueta",
        "confirming": "A confirmar...",
        "confirmTagFailed": "Não foi possível confirmar o registo da etiqueta.",
        "tagProtection": "Proteção da etiqueta",
        "compositeProtected": "Protegida por UID + NDEF",
        "compositeProtectedHelp": "A verificação composta rigorosa exige o mesmo UID de hardware e o conteúdo NDEF completo e ordenado, num leitor PN532.",
        "uidOnlyLegacy": "Só UID · mais fraca",
        "uidOnlyLegacyHelp": "Esta credencial antiga verifica apenas o UID de hardware e pode ser clonada. Leia-a duas vezes com um leitor PN532 para a melhorar.",
        "compositeEnrollmentHelp": "Este leitor PN532 guardará uma impressão rigorosa de UID + NDEF completo após duas leituras coincidentes.",
        "uidOnlyEnrollmentWarning": "Este leitor não consegue verificar NDEF. O registo será só por UID e oferece menor proteção contra clonagem.",
        "tagDetails": "Detalhes seguros da etiqueta",
        "haUuidPresent": "UUID da etiqueta do Home Assistant presente",
        "haUuidAbsent": "Sem UUID de etiqueta do Home Assistant",
        "uidStage": "UID de hardware",
        "ndefStage": "Conteúdo NDEF",
        "haUuidStage": "UUID do Home Assistant",
        "notRequired": "Não necessário",
        "revokeAliasTitle": "Revogar alias de etiqueta",
        "revokeAliasHelp": "Revogar {{value}} desativa este alias, mas mantém o rasto de auditoria e o registo da identidade da etiqueta.",
        "deleteAliasTitle": "Eliminar alias de etiqueta",
        "deleteAliasHelp": "Eliminar {{value}} remove este alias da identidade. Use Revogar se quiser manter um registo desativado visível.",
        "removeRfidTitle": "Remover etiqueta RFID",
        "removeFingerprintTitle": "Remover impressão digital",
        "removeHelp": "Isto remove {{name}}. A remoção de uma impressão digital também elimina a posição no leitor físico antes de a associação no servidor ser removida.",
        "removing": "A remover...",
        "cancelTitle": "Cancelar registo de credencial",
        "cancelHelp": "Cancelar a partir da mesma sessão normalmente não exige um PIN de administrador. Se o servidor pedir um, introduza-o aqui e tente novamente.",
        "adminPinOptional": "PIN de administrador (opcional)",
        "cancelling": "A cancelar...",
        "enrollmentErrors": {
          "wrong_reader": "Leia a partir do leitor selecionado.",
          "wrong_source": "Leia a partir do tipo de origem selecionado.",
          "reader_enrollment_disabled": "O registo está desativado para este leitor.",
          "credential_value_missing": "A leitura não incluiu um valor de etiqueta utilizável.",
          "enrollment_mismatch": "A segunda leitura não coincidiu com a primeira. Leia novamente a mesma etiqueta.",
          "ndef_unavailable": "O leitor não conseguiu ler a mensagem NDEF exigida por esta credencial.",
          "ndef_malformed": "A etiqueta devolveu conteúdo NDEF malformado.",
          "ndef_too_large": "A mensagem NDEF excede o limite de segurança de 2 KiB.",
          "reader_cannot_verify_composite": "O leitor selecionado não consegue verificar uma credencial de etiqueta composta. Use um leitor PN532 com o firmware RUBISE atual.",
          "ha_tag_uuid_invalid": "A mensagem NDEF contém um UUID de etiqueta do Home Assistant inválido.",
          "device_failed": "O módulo de impressões digitais não conseguiu concluir o registo.",
          "fingerprint_slot_owned": "Esta impressão digital já está registada para um utilizador RUBISE. Nada foi alterado.",
          "storage_write_failed": "O módulo não conseguiu guardar o modelo da impressão digital. Verifique o módulo e tente novamente.",
          "features_not_found": "O sensor não conseguiu extrair detalhe suficiente da impressão digital. Volte a posicionar o dedo e tente novamente.",
          "sensor_error": "O sensor de impressões digitais rejeitou a operação de registo. Verifique a respetiva ligação e tente novamente.",
          "image_too_messy": "A imagem da impressão digital estava demasiado pouco nítida. Limpe o sensor, volte a posicionar o dedo e tente novamente.",
          "invalid_slot": "O módulo rejeitou a posição de impressão digital selecionada. Atualize o inventário das posições guardadas e tente novamente.",
          "scans_do_not_match": "As duas leituras da impressão digital não coincidiram. Nada foi registado; tente novamente com o mesmo dedo e volte a posicioná-lo entre leituras.",
          "wrong_reader_named": "Essa leitura veio de {{reader}}. Leia no leitor selecionado ou cancele e escolha {{reader}}.",
          "wrong_reader_disabled": "Essa leitura veio de {{reader}}, que está desativado. Cancele, ative {{reader}} em Associações a leitores e escolha-o ao registar de novo.",
          "credential_used_by_action_tag": "Esta etiqueta já executa ações, por isso não pode ser uma etiqueta pessoal."
        },
        "tagVerified": "Etiqueta verificada - 2 de 2 leituras coincidentes capturadas.",
        "waitingForConfirmation": "A aguardar a confirmação do administrador.",
        "confirmationExpiresIn": "A confirmação expira em: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "O PIN de administrador não foi aceite. A etiqueta verificada continua a aguardar confirmação.",
          "config_lock_required": "É necessária a autorização do Bloqueio da configuração.",
          "enrollment_not_found": "Esta sessão de registo já não existe. Inicie o registo novamente.",
          "enrollment_not_verified": "Leia a mesma etiqueta duas vezes antes de confirmar.",
          "enrollment_expired": "A janela de leitura da etiqueta expirou. Inicie o registo novamente.",
          "confirmation_expired": "A janela de confirmação expirou. Inicie o registo novamente.",
          "credential_missing": "A credencial verificada já não está disponível. Inicie o registo novamente.",
          "credential_already_assigned_same_user": "Esta etiqueta já está atribuída a este utilizador.",
          "credential_already_assigned_other_user": "Esta etiqueta já está atribuída a outro utilizador RUBISE. Remova-a ou transfira-a antes de a registar novamente.",
          "user_not_found": "O utilizador selecionado já não existe.",
          "reader_not_found": "O leitor de etiquetas selecionado já não existe.",
          "reader_disabled": "O leitor de etiquetas selecionado está desativado.",
          "storage_failed": "Não foi possível guardar a credencial. A etiqueta verificada continua disponível; tente novamente.",
          "instance_reloaded": "O registo foi cancelado porque o RUBISE Home Alarm foi recarregado. Inicie o registo novamente."
        },
        "fingerprintSavedAs": "Guardada como {{label}}.",
        "enrollmentExpiresIn": "O registo expira em: {{time}}",
        "fingerprintSuccess": "Impressão digital registada com sucesso.",
        "fingerprintFailed": "O registo da impressão digital terminou: {{reason}}",
        "fingerprintProgress": "Captura de impressão digital {{current}} de {{total}} aceite.",
        "fingerprintReposition": "Retire o dedo, volte a posicioná-lo e leia novamente.",
        "fingerprintReady": "Coloque o mesmo dedo no sensor {{total}} vezes. Retire-o e volte a posicioná-lo após cada captura aceite.",
        "fingerprintFinalizing": "Ambas as leituras foram aceites. A verificar o modelo guardado e a confirmar a respetiva associação protegida...",
        "tagReaderChoiceHelp": "Escolha o leitor onde vai ler a etiqueta. Depois de iniciar o registo, leia a etiqueta duas vezes.",
        "tagScanFirst": "Leia a etiqueta no leitor selecionado.",
        "tagReviewHelp": "Verifique os detalhes, inicie o registo e leia a etiqueta duas vezes neste leitor.",
        "tagEnrolled": "Etiqueta registada",
        "rfidEnrolled": "Credencial RFID registada",
        "fingerprintEnrolled": "Impressão digital registada",
        "enrollmentFailed": "O registo não foi concluído",
        "enrollmentEnded": "O registo terminou: {{reason}}",
        "panelScannerGroup": "Leitor do painel de alarme",
        "panelScannerBusy": "{{panel}} (ocupado)",
        "panelScannerHelp": "O painel mostra o nome da pessoa e regista o próximo código QR, código de barras ou etiqueta NFC que ler. Basta uma leitura.",
        "copyNote": "Os códigos QR e códigos de barras impressos podem ser copiados. Use-os onde uma cópia seja um risco aceitável.",
        "panelScanTitle": "Ler num painel de alarme",
        "panelScanWaiting": "A aguardar uma leitura em {{panel}}.",
        "panelScanRegistered": "Registado: {{value}}",
        "panelScanSameUser": "Esta pessoa já tem este código ou etiqueta.",
        "panelScanOtherUser": "Este código ou etiqueta já pertence a outra pessoa. Nada foi alterado.",
        "panelScanExpired": "Nada foi lido a tempo.",
        "panelScanCancelled": "O pedido de leitura foi cancelado.",
        "panelScanAction": "Ler no painel de alarme",
        "panelScannerChoose": "Ou leia com um tablet de painel de alarme:",
        "panelScanHold": "{{panel}} pede agora uma leitura para {{user}}. Aproxime o código QR, o código de barras ou a etiqueta NFC da câmara ou do leitor NFC.",
        "panelScanHelp": "Registe um código QR, código de barras ou etiqueta NFC com a câmara ou o leitor NFC de um tablet que execute a RUBISE App como Painel de alarme. Basta uma leitura. Os administradores também o podem fazer na RUBISE App, em Ferramentas → Etiquetas.",
        "panelScanNoPanels": "Ainda não há nenhum Painel de alarme ligado. Atribua a função de Painel de alarme a um tablet na RUBISE App para ler com ele aqui."
      },
      "temporaryAccess": {
        "title": "Acesso temporário",
        "addGuest": "Adicionar convidado temporário",
        "enable": "Ativar acesso temporário",
        "help": "Limite este utilizador e todas as suas credenciais a uma janela de tempo. A expiração rejeita o acesso, mas não desativa nem elimina o utilizador.",
        "starts": "Início",
        "ends": "Fim",
        "timezone": "Fuso horário",
        "quickDuration": "Duração rápida",
        "sharedGuestWarning": "As contas de convidado partilhadas reduzem a precisão da auditoria, porque várias pessoas podem usar o mesmo PIN ou etiqueta.",
        "quick2h": "2 horas",
        "quick4h": "4 horas",
        "quick1d": "1 dia",
        "quickWeekend": "Fim de semana",
        "quick1w": "1 semana",
        "credentialsFollow": "As credenciais deste utilizador seguem a mesma janela de acesso temporário.",
        "unlimited": "Acesso ilimitado",
        "activeUntil": "Ativo até {{time}}",
        "startsAt": "Começa {{time}}",
        "expiredAt": "Expirou {{time}}",
        "status": {
          "unlimited": "Ilimitado",
          "active": "Temporário ativo",
          "scheduled": "Agendado",
          "expired": "Expirado",
          "disabled": "Desativado"
        },
        "errors": {
          "endRequired": "Escolha uma hora de fim para o acesso temporário",
          "invalidRange": "A hora de fim do acesso temporário tem de ser posterior à hora de início"
        },
        "filters": {
          "all": "Todos",
          "active": "Ativos",
          "scheduled": "Agendados",
          "expired": "Expirados",
          "disabled": "Desativados",
          "temporary": "Só temporários"
        },
        "noFilterMatches": "Nenhum utilizador corresponde a este filtro"
      },
      "modern": {
        "summary": {
          "total": "Utilizadores",
          "active": "Ativos",
          "expired": "Expirados",
          "disabled": "Desativados",
          "scheduled": "Agendados",
          "temporary": "Temporários"
        },
        "status": {
          "active": "Ativo",
          "expired": "Expirado",
          "disabled": "Desativado",
          "scheduled": "Agendado"
        },
        "noPin": "Sem PIN",
        "setPin": "Definir PIN",
        "temporary": "Temporário",
        "configured": "Configurado",
        "managePin": "Gerir PIN",
        "changePin": "Alterar PIN",
        "filterLabel": "Filtrar utilizadores",
        "search": "Pesquisar utilizadores",
        "userEnabled": "Utilizador ativado",
        "collapseUser": "Recolher {{name}}",
        "accessWindow": "Janela de acesso",
        "userId": "ID do utilizador: {{id}}",
        "currentAccess": "Acesso atual",
        "authentication": "Autenticação",
        "notConfigured": "Não configurado",
        "lockoutPolicy": "Política de bloqueio",
        "pinConfigured": "PIN configurado",
        "securityStatus": "Estado de segurança",
        "credentialSummary": "{{count}} credenciais",
        "credentialSummary_one": "{{count}} credencial",
        "credentialAccess": "Acesso por credenciais",
        "summaryLabel": "Resumo do acesso dos utilizadores",
        "accessPermissions": "Acesso e permissões",
        "noCredentials": "Nenhuma credencial atribuída",
        "sharedLockoutPolicy": "Usa a política de bloqueio por PIN do sistema",
        "removalImpact": "Credenciais afetadas pela remoção do utilizador",
        "noMatches": "Nenhum utilizador corresponde a estes filtros ou à pesquisa.",
        "roleDescriptions": {
          "guest": "Acesso limitado ao alarme, de acordo com a função configurada e a janela de acesso.",
          "user": "Acesso normal ao controlo do alarme, de acordo com as permissões da função configurada.",
          "admin": "Acesso total à configuração e ao controlo do alarme, sujeito aos requisitos de PIN e do Bloqueio da configuração. Os perfis de administrador podem alterar todas as definições e abrir a configuração a partir da aplicação. Para o uso diário, atribua um perfil de Utilizador."
        },
        "roleChangeWarning": "Alterar a função de {{from}} para {{to}} altera o que este utilizador pode autorizar.",
        "pinInactiveHelp": "Este PIN continua guardado, mas não pode autorizar ações enquanto o utilizador estiver inativo.",
        "securitySummary": "O acesso atual é {{status}}. {{count}} credenciais de hardware herdam a função e a janela de acesso deste utilizador.",
        "securitySummary_one": "O acesso atual é {{status}}. {{count}} credencial de hardware herda a função e a janela de acesso deste utilizador.",
        "noCredentialsHelp": "Adicione uma etiqueta, uma credencial RFID ou uma impressão digital para que os leitores de confiança compatíveis identifiquem este utilizador.",
        "disableWarning": "Desativar este utilizador impede de imediato que o seu PIN e as suas credenciais autorizem ações de alarme.",
        "subtitle": "Gira as permissões dos utilizadores, os PIN, o acesso temporário e as credenciais, como etiquetas, RFID e impressões digitais.",
        "pinSecurityHelp": "Os PIN autorizam as ações de alarme suportadas e continuam sujeitos ao bloqueio por PIN e ao estado de acesso deste utilizador.",
        "expandUser": "Expandir {{name}}",
        "editUser": "Editar utilizador",
        "adminManagementNote": "Os perfis de administrador podem alterar todas as definições e abrir a configuração a partir da aplicação. Para o uso diário, atribua um perfil de Utilizador."
      },
      "credentialsManager": {
        "usersTab": "Utilizadores",
        "credentialsTab": "Credenciais",
        "summary": {
          "total": "Total",
          "enabled": "Ativas",
          "disabled": "Desativadas",
          "fingerprint": "Impressões digitais",
          "tag": "Etiquetas",
          "rfid": "RFID",
          "action_tag": "Etiquetas de ação"
        },
        "filterBySource": "Filtrar por origem",
        "filters": {
          "fingerprint": "Impressões digitais",
          "active": "Ativas",
          "signed_out": "Sessão terminada",
          "disabled": "Desativadas",
          "expired": "Expiradas",
          "needs_attention": "Requerem atenção",
          "tag": "Etiquetas",
          "all": "Todas as credenciais",
          "rfid": "RFID",
          "action_tag": "Executa ações"
        },
        "types": {
          "fingerprint": "Impressão digital",
          "tag": "Etiqueta",
          "rfid": "RFID",
          "action_tag": "Executa ações"
        },
        "status": {
          "active": "Ativa",
          "signed_out": "Sessão terminada",
          "disabled": "Desativada",
          "revoked": "Revogada",
          "expired": "Expirada",
          "scheduled": "Agendada",
          "needs_attention": "Requer atenção",
          "confirmed": "Confirmada",
          "offline": "Leitor offline",
          "pending_cleanup": "Limpeza pendente"
        },
        "continue": "Continuar",
        "created": "Criada",
        "confirmAction": "Confirmar",
        "owner": "Proprietário",
        "allUsers": "Todos os utilizadores",
        "lastUsed": "Última utilização",
        "allReaders": "Todos os leitores",
        "allSources": "Todas as origens",
        "lastReader": "Último leitor",
        "neverUsed": "Ainda não utilizada",
        "chooseUser": "Escolha um utilizador",
        "addCredential": "Adicionar credencial",
        "filterByUser": "Filtrar por utilizador",
        "testCredential": "Testar prontidão",
        "credentialType": "Tipo de credencial",
        "allowedActions": "Ações permitidas",
        "readerBindings": "Associações a leitores",
        "filterByReader": "Filtrar por leitor",
        "effectiveStatus": "Estado efetivo",
        "actionTitles": {
          "enable": "Ativar credencial",
          "delete": "Eliminar credencial",
          "disable": "Desativar credencial",
          "binding_enable": "Ativar associação ao leitor",
          "binding_disable": "Desativar associação ao leitor",
          "policy": "Editar política de autorização"
        },
        "title": "Gestor de credenciais",
        "manageUser": "Gerir credenciais",
        "summaryLabel": "Resumo das credenciais",
        "search": "Pesquisar credenciais",
        "userAccess": "Janela de acesso do utilizador",
        "hardwareAuthority": "Propriedade do hardware",
        "identityDetails": "Identidade e acesso",
        "attentionOnly": "Só as que requerem atenção",
        "fingerprintBinding": "{{reader}} · modelo {{slot}}",
        "navigationLabel": "Utilizadores e credenciais",
        "anyReader": "Qualquer leitor compatível",
        "filterByTypeStatus": "Filtrar por tipo ou estado",
        "activity": "Atividade recente e teste",
        "expandCredential": "Expandir detalhes da credencial",
        "collapseCredential": "Recolher detalhes da credencial",
        "inheritRole": "Herda as permissões da função do utilizador",
        "noActivity": "Sem atividade recente de credenciais.",
        "security": "Segurança e autoridade do hardware",
        "testing": "A verificar a prontidão da credencial...",
        "testFailed": "O teste de prontidão da credencial falhou.",
        "empty": "Nenhuma credencial corresponde a estes filtros.",
        "actionHelp": {
          "binding_enable": "Ativar esta associação de hardware para {{name}}.",
          "disable": "Desativar {{name}} sem eliminar os respetivos alias nem as associações de hardware.",
          "delete": "Eliminar {{name}} de forma permanente. As associações de hardware têm de ser removidas primeiro.",
          "binding_disable": "Desativar esta associação de hardware sem eliminar o modelo do dispositivo.",
          "enable": "Ativar {{name}} e permitir que siga a política de acesso atual do proprietário.",
          "policy": "Escolha como {{name}} se comporta depois de uma leitura bem-sucedida. Esta substituição tem prioridade sobre a predefinição do sistema, a menos que uma associação específica de um leitor a substitua."
        },
        "noAliases": "Nenhum alias está associado a esta identidade.",
        "noBindings": "Não há associações a leitores de hardware.",
        "chooseUserError": "Escolha o utilizador a quem pertence esta credencial.",
        "emptyHelp": "Limpe os filtros ou adicione uma credencial sem PIN.",
        "testNeedsAttention": "Não está pronta: {{status}}. Não foi executada nenhuma ação de alarme.",
        "userSummary": "{{total}} no total · {{tag}} etiquetas · {{rfid}} RFID · {{fingerprint}} impressões digitais",
        "testReady": "Pronta. Este teste não armou, não desarmou nem autenticou nenhuma ação.",
        "userSummaryHelp": "Os PIN permanecem separados. As etiquetas, as credenciais RFID e as impressões digitais são geridas centralmente.",
        "subtitle": "Gira num só local as identidades sem PIN, os alias, as associações a leitores, o acesso, o registo e a atividade recente das credenciais.",
        "hardwareAuthorityHelp": "O RUBISE é dono da credencial lógica e da política de acesso. O leitor ou o dispositivo ESPHome continua a ser dono do respetivo modelo físico de impressão digital/RFID.",
        "aliases": "Alias",
        "readerBinding": "Associação a leitor",
        "aliasBindingSummary": "Alias: {{aliases}} · Associações a leitores: {{bindings}}",
        "authorization": {
          "behavior": "Comportamento",
          "authenticationPolicy": "Política de autenticação",
          "directAction": "Ação direta",
          "addBinding": "Adicionar associação",
          "scope": "Âmbito da concessão",
          "readerTrust": "Confiança no leitor",
          "chooseReader": "Escolher leitor",
          "chooseCredential": "Escolher credencial",
          "directActionType": "Tipo de ação direta",
          "systemDefaults": "Predefinições seguras do sistema",
          "editPolicy": "Política de autorização",
          "disarmedAction": "Ação com o alarme desarmado",
          "controlSurfaces": "Superfícies de controlo permitidas",
          "window": "Janela de autorização (segundos)",
          "readerOverrides": "Substituições por credencial e leitor",
          "noOverrides": "Sem substituições de leitor específicas de credenciais.",
          "systemDefaultsHelp": "Usadas apenas quando nem uma credencial nem uma associação a leitor escolhem um comportamento."
        },
        "help": {
          "precedenceTitle": "Precedência das políticas",
          "privacyTitle": "Privacidade e segurança",
          "trustTitle": "A confiança no leitor é um limite máximo",
          "title": "Guia de autorização de credenciais",
          "directActionTitle": "Ações diretas e conforme o estado",
          "ownershipTitle": "Identidade e propriedade do hardware",
          "nextActionTitle": "Autorização de próxima ação de utilização única",
          "intro": "O Gestor de credenciais é o único local onde o RUBISE atribui credenciais sem PIN e decide o que pode fazer uma apresentação bem-sucedida.",
          "trustBody": "A confiança limita a autoridade máxima que um leitor pode exercer. Nunca escolhe, por si só, Só identificar, Autorizar a próxima ação ou Ação direta.",
          "precedenceBody": "Uma substituição ativada de credencial e leitor prevalece primeiro, depois a predefinição da credencial e por fim a predefinição do sistema. Os campos herdados passam para o nível seguinte.",
          "ownershipBody": "O RUBISE é dono da identidade lógica, dos alias, do acesso e da autorização. As páginas de MQTT, ESPHome e Home Assistant são donas apenas do transporte do leitor ou da configuração física do hardware.",
          "directActionBody": "A Ação direta usa de imediato o circuito normal do alarme. O modo conforme o estado só arma enquanto desarmado e pede o desarme quando pendente, disparado ou armado. Um estado do alarme desconhecido não executa nenhuma ação.",
          "nextActionBody": "Autorizar a próxima ação cria uma aprovação em memória, para as superfícies de controlo e a janela de tempo configuradas. A primeira tentativa permitida que corresponda consome-a. É limpa ao recarregar e nunca é guardada nas cópias de segurança.",
          "privacyBody": "Os dados públicos contêm apenas alias mascarados e atividade segura. Os PIN, os UID em bruto, os modelos de impressões digitais, os segredos e as aprovações em execução nunca são expostos aqui. Todas as ações continuam a aplicar o acesso do utilizador, as permissões, o estado do alarme e as verificações de sensores."
        },
        "enrollmentHelp": "Inicie um registo guiado, apresente a credencial ao leitor selecionado e siga a contagem decrescente em direto e os passos de confirmação.",
        "userGroupSummary": "{{count}} credenciais · {{active}} ativas",
        "userGroupSummary_one": "{{count}} credencial · {{active}} ativa",
        "userGroupAttention": "{{count}} requerem atenção",
        "userGroupAttention_one": "{{count}} requer atenção"
      },
      "profileAuth": {
        "setupRequired": "Configuração necessária",
        "configured": "Configurado",
        "allowed": "Permitido",
        "unlink": "Desassociar",
        "password": "Palavra-passe",
        "haUser": "Utilizador do Home Assistant",
        "linkHaUser": "Associar utilizador HA",
        "pinLogin": "Acesso com PIN",
        "resetPassword": "Repor palavra-passe",
        "heading": "Início de sessão do perfil - {{name}}",
        "personalActivation": "Ativação de telemóvel pessoal",
        "setupCodeTitle": "Código único da palavra-passe",
        "noLinks": "Nenhum utilizador do Home Assistant associado.",
        "adminApprovalRequired": "Aprovação do administrador necessária",
        "personalRegistration": "Permitir o registo de telemóveis pessoais",
        "setupCodeHelp": "Este código é mostrado uma só vez e expira em 15 minutos.",
        "personalRegistrationHelp": "O utilizador pode ativar novos telemóveis pessoais. Os telemóveis existentes não são revogados quando isto é desativado.",
        "haLinkWarning": "Qualquer pessoa que consiga iniciar sessão numa conta partilhada do Home Assistant pode aceder automaticamente a este perfil RUBISE a partir de um dispositivo pessoal aprovado.",
        "passwordRequired": "Precisa de uma palavra-passe da aplicação. Os administradores não podem iniciar sessão na aplicação com o PIN do alarme; reponha a palavra-passe para lhes dar um código de configuração de utilização única.",
        "open": "Início de sessão do perfil"
      },
      "absence": {
        "open": "Ausente…",
        "manage": "Ausência…",
        "badge": "Ausente",
        "badgeUntil": "Ausente até {until}",
        "dialogTitle": "{name} está ausente",
        "explain": "Marque alguém como Ausente enquanto estiver fora, por exemplo numa viagem. Tudo volta ao normal sozinho quando a ausência terminar.",
        "effectAlerts": "Os telemóveis da pessoa não recebem notificações do alarme.",
        "effectDeparture": "A saída do telemóvel ignora a pessoa: as suas próprias regras de saída ficam em pausa e nunca bloqueiam nem atrasam o armar para os restantes.",
        "effectSos": "Os alertas de SOS e de coação continuam a chegar à pessoa, se for destinatária de SOS.",
        "effectApp": "A pessoa pode continuar a abrir a aplicação, ver o alarme e usar o seu PIN.",
        "untilDate": "Até uma data e hora",
        "until": "Ausente até",
        "untilTurnedOff": "Até alguém terminar",
        "pinHelp": "É necessário um PIN de administrador para iniciar, alterar ou terminar uma ausência.",
        "pinRequired": "Introduza um PIN de administrador.",
        "untilInvalid": "Escolha uma data e hora válidas.",
        "untilPast": "O fim tem de ser no futuro.",
        "noAdminWarning": "Todos os administradores ficariam ausentes, pelo que ninguém receberia alertas de segurança, como tentativas falhadas de PIN.",
        "start": "Marcar como ausente",
        "update": "Guardar alterações",
        "end": "Terminar ausência",
        "saveFailed": "Não foi possível guardar a ausência.",
        "badgeOnHold": "Ausente · em espera",
        "householdOnHold": "Todos os elementos do agregado ficariam então marcados como Ausentes, pelo que a ausência fica em espera: os alertas do alarme continuam a chegar a todos, incluindo a eles, até a ausência de uma pessoa terminar. Numa viagem em que todos saem, arme em Ausente ou em Férias.",
        "householdUncovered": "Todos os elementos do agregado ficariam então marcados como Ausentes e a salvaguarda do agregado está desativada, pelo que ninguém seria avisado se o alarme disparasse. Numa viagem em que todos saem, arme em Ausente ou em Férias.",
        "onHoldNow": "Todos os elementos do agregado estão marcados como Ausentes, pelo que a ausência está em espera: os alertas do alarme chegam a todos até a ausência de uma pessoa terminar.",
        "householdUncoveredNow": "Todos os elementos do agregado estão marcados como Ausentes e a salvaguarda do agregado está desativada: ninguém é avisado se o alarme disparar.",
        "safeguardTitle": "Membros do agregado ausentes",
        "safeguardExplain": "A ausência só é definida manualmente. Salvaguarda do agregado: se todas as pessoas com um telemóvel ou destino de notificação no RUBISE estiverem marcadas como Ausentes, a ausência fica em espera e os alertas do alarme continuam a chegar a todos. Alterar isto exige um PIN de administrador.",
        "safeguardOn": "Salvaguarda do agregado ativada",
        "safeguardOff": "Salvaguarda do agregado desativada",
        "safeguardTurnOn": "Ativar a salvaguarda do agregado",
        "safeguardTurnOff": "Desativar a salvaguarda do agregado",
        "safeguardOffWarning": "Com a salvaguarda desativada, marcar todos como Ausentes significa que ninguém é avisado se o alarme disparar."
      },
      "pinRule": "Um PIN tem 4 a 10 dígitos.",
      "guestCannotDisarm": "Um convidado pode armar, mas não desarmar. Escolha Utilizador se a pessoa precisar de entrar com o alarme ligado."
    },
    "modes": {
      "title": "Modos",
      "labels": {
        "disarmed": "Desarmado",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado de noite",
        "armed_vacation": "Armado em férias",
        "armed_custom_bypass": "Exclusão personalizada",
        "triggered": "Disparado",
        "pending": "Pendente",
        "arming": "A armar",
        "arming_home": "A armar em casa",
        "arming_away": "A armar ausente",
        "sos_triggered": "SOS / Coação disparado",
        "sos_cleared": "SOS / Coação terminado"
      },
      "exitDelay": "Atraso de saída",
      "entryDelay": "Atraso de entrada",
      "triggerDelay": "Atraso de disparo",
      "enabled": "Modo ativado",
      "fields": {
        "modeLabel": "Nome do modo",
        "modeLabelDescription": "Nome personalizado opcional apresentado no painel e no Cartão de alarme inteligente. Deixe em branco para usar o nome predefinido traduzido para o idioma selecionado.",
        "triggerType": "Tipo de disparo",
        "triggerTypeDescription": "O modo instantâneo dispara de imediato. O atraso de entrada dá-lhe tempo para desarmar antes de o alarme disparar.",
        "exitDelaySeconds": "Atraso de saída (segundos)",
        "exitDelayDescription": "Tempo para sair antes de este modo ficar armado.",
        "entryDelaySeconds": "Tempo para desarmar depois de disparada uma zona com atraso de entrada.",
        "triggerTimeoutSeconds": "Duração do disparo (segundos)",
        "triggerTimeoutDescription": "Durante quanto tempo o alarme pode permanecer disparado antes de repor automaticamente.",
        "autoResetAfterTimeout": "Reposição automática após o tempo limite",
        "autoResetDescription": "Quando desativado, o alarme permanece disparado até ser desarmado.",
        "activeZonesAndDelays": "Zonas ativas",
        "excludedSensors": "Exceções de sensores",
        "excludedSensorsDescription": "Exclua sensores individuais apenas deste modo quando a seleção de zonas não for suficiente.",
        "delay": "Atraso",
        "delayMinusOne": "Usar o atraso do modo",
        "zoneDelayDescription": "Escolha que zonas ficam protegidas neste modo.",
        "useTranslatedDefault": "Usar o nome predefinido traduzido"
      },
      "triggerTypes": {
        "instant": "Instantâneo",
        "entry": "Atraso de entrada"
      },
      "delays": {
        "title": "Tempos",
        "edit": "Defina o tempo de saída, o tempo de entrada e a duração do alarme.",
        "exitDelay": "Atraso de saída",
        "entryDelay": "Atraso de entrada",
        "triggerTimeout": "Duração do disparo",
        "autoReset": "Reposição automática após o tempo limite",
        "summary": "Saída: {exit}s · Entrada: {entry}s · Duração do disparo: {timeout}",
        "stayTriggeredUntilDisarmed": "O alarme permanece disparado até ser desarmado.",
        "untilDisarmed": "Até ser desarmado"
      },
      "zoneDelays": {
        "title": "Atrasos das zonas",
        "description": "Defina atrasos de entrada diferentes para zonas individuais.",
        "edit": "Editar atrasos das zonas",
        "useModeDefault": "Usar o atraso do modo",
        "instant": "Instantâneo",
        "custom": "Atraso personalizado",
        "customSeconds": "Segundos do atraso personalizado",
        "inactive": "Não ativa",
        "summary": {
          "default": "Usa o atraso do modo",
          "instant": "Instantâneo",
          "custom": "Atraso personalizado: {seconds}s"
        },
        "validation": {
          "invalid": "Introduza um atraso personalizado em segundos."
        },
        "sharedSensorHelp": "Quando um sensor pertence a várias zonas ativas, todas as zonas que o contêm têm de lhe dar o mesmo atraso efetivo. Alinhe esses atrasos das zonas antes de guardar o modo."
      },
      "summary": {
        "modes": "Modos",
        "zonesUsed": "Zonas utilizadas",
        "enabled": "Modos ativados",
        "customDelays": "Atrasos personalizados",
        "exceptions": "Exceções de sensores",
        "label": "Resumo da configuração dos modos"
      },
      "sections": {
        "protection": "Proteção",
        "timing": "Tempos",
        "zoneDelays": "Atrasos das zonas",
        "identity": "Identidade do modo",
        "exceptions": "Exceções de sensores",
        "impact": "Impacto da configuração",
        "identityHelp": "Defina o nome apresentado e escolha se a atividade dos sensores protegidos dispara de imediato ou inicia um atraso de entrada.",
        "impactHelp": "Estes valores descrevem os sensores potencialmente protegidos segundo a configuração atual. A disponibilidade em tempo real e as condições de alarme são avaliadas quando o modo é utilizado.",
        "notifications": "Notificações de alarme",
        "notificationsHelp": "Escolha a gravidade usada quando este modo dispara e nos lembretes seguintes de alarme ainda disparado. O atraso de entrada e as notificações não relacionadas mantêm a sua própria política."
      },
      "card": {
        "emptyZone": "Zona vazia",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} exceções",
        "exceptionCount_one": "{{count}} exceção",
        "zoneCount": "{{count}} zonas ativas",
        "zoneCount_one": "{{count}} zona ativa",
        "customDelayCount": "{{count}} atrasos personalizados",
        "customDelayCount_one": "{{count}} atraso personalizado",
        "noProtectedZones": "Sem zonas protegidas",
        "activeExceptions": "Exceções em zonas ativas",
        "includesUnassigned": "Inclui sensores não atribuídos",
        "potentiallyProtected": "Sensores potencialmente protegidos",
        "noSensorsConfigured": "Não há sensores disponíveis para exceções específicas do modo.",
        "redundantException": "Atualmente fora de uma zona ativa; mantido para configuração futura",
        "alwaysOnSensor": "Numa zona Sempre ativa; sempre ativo",
        "activateZoneForDelay": "Ative uma zona em Proteção antes de definir um atraso específico da zona.",
        "noZonesConfigured": "Ainda não há zonas de proteção configuradas. Crie zonas antes de confiar neste modo.",
        "noProtectedZonesHelp": "Este modo não tem atualmente zonas de proteção ativas. Pode armar, mas os sensores normais das zonas não o irão disparar.",
        "unassignedWarning": "Os sensores não atribuídos estão incluídos. Sensores novos ou por organizar podem afetar este modo até serem atribuídos a uma zona normal."
      },
      "expand": "Expandir detalhes do modo",
      "collapse": "Recolher detalhes do modo",
      "subtitle": "Compare e configure como cada modo armado protege as zonas, trata os tempos e exclui sensores individuais.",
      "notificationSeverity": {
        "options": {
          "info": "Informação",
          "warning": "Aviso",
          "critical": "Crítico",
          "emergency": "Emergência",
          "device_default": "Usar o padrão do dispositivo de notificação"
        },
        "cardSummary": "Notificações: {{severity}}",
        "label": "Gravidade das notificações de alarme",
        "help": {
          "info": "Usa o comportamento de Informação configurado em cada destino.",
          "warning": "Usa o comportamento de Aviso configurado em cada destino.",
          "device_default": "Cada destino usa o seu próprio modo de notificação predefinido, a menos que o Editor de mensagens o substitua explicitamente.",
          "emergency": "Usa o comportamento de Emergência configurado em cada destino. Pode usar o tratamento de envio mais forte que estiver configurado.",
          "critical": "Usa o comportamento Crítico configurado em cada destino. Reveja as definições de som e de volume forçado antes de contar com ele."
        },
        "description": "Aplica-se às notificações de Alarme disparado e de Lembrete de alarme ainda disparado, em incidentes iniciados neste modo. O comportamento de envio definido explicitamente no Editor de mensagens tem prioridade."
      },
      "sharedZones": "Partilhado entre zonas",
      "openSensors": {
        "title": "Portas e janelas abertas",
        "description": "O que o RUBISE faz quando uma porta, janela ou outro contacto está aberto ao armar. Os sensores de movimento não são verificados.",
        "promptLabel": "Ao armar a partir do Cartão de alarme inteligente",
        "prompt": {
          "confirm": "Pedir confirmação",
          "confirmHelp": "Lista os sensores abertos e só arma depois de escolher Armar mesmo assim.",
          "warn": "Armar e depois avisar",
          "warnHelp": "Arma de imediato e mostra quais os sensores abertos."
        },
        "armedLabel": "Se um sensor ainda estiver aberto quando o alarme armar",
        "armed": {
          "bypass": "Excluí-lo até fechar",
          "bypassHelp": "O alarme arma, envia uma notificação de Armado com sensores abertos e ignora esse sensor até fechar. Depois protege normalmente.",
          "violation": "Tratá-lo como uma abertura",
          "violationHelp": "Um sensor de entrada aberto inicia o atraso de entrada e um sensor instantâneo aberto dispara o alarme, como se tivesse acabado de abrir."
        },
        "unattendedNote": "Os horários, a saída do telemóvel, o MQTT, as etiquetas NFC e o HomeKit ou o Google não podem perguntar, por isso armam e avisam. Os widgets da aplicação e os botões das notificações também armam e avisam.",
        "allowedTitle": "Aberto permitido",
        "allowedDescription": "Contactos que podem ficar abertos neste modo, como a porta de um quarto durante a noite. Nunca são comunicados e, enquanto abertos, ficam excluídos até fecharem.",
        "notProtectedInMode": "não protegido neste modo",
        "noContacts": "Não há sensores de porta, janela ou contacto configurados."
      }
    },
    "zones": {
      "title": "Zonas",
      "addZone": "Adicionar zona",
      "editZone": "Editar zona",
      "noZones": "Nenhuma zona configurada",
      "zoneName": "Nome da zona",
      "zoneNameRequired": "O nome da zona é obrigatório",
      "options": {
        "title": "Comportamento da zona"
      },
      "alwaysOn": {
        "label": "Sempre ativa (24 horas)",
        "help": "Os sensores desta zona disparam o alarme de imediato em qualquer estado, incluindo Desarmado e durante os atrasos de saída ou de entrada. Nenhum modo os pode desligar. Use-a para sensores de gás, água ou antissabotagem que têm de fazer soar a sirene.",
        "warning": "O alarme, as sirenes e as Reações do alarme serão ativados de dia e de noite, incluindo quando está em casa e com o alarme desarmado. Adicione apenas sensores que têm de fazer sempre soar o alarme.",
        "badge": "Sempre ativa",
        "impact": "Instantâneo em qualquer estado, incluindo Desarmado"
      },
      "confirmation": {
        "label": "Requer um segundo sensor",
        "help": "Um único sensor não dispara o alarme. Outro sensor desta zona também tem de ser acionado dentro do intervalo definido. Reduz os alarmes falsos causados por um sensor avariado ou demasiado sensível.",
        "notWithAlwaysOn": "Não disponível para uma zona Sempre ativa, que dispara de imediato.",
        "window": "Intervalo de confirmação",
        "note": "Um acionamento isolado fica apenas registado no histórico. Um único contacto de porta desta zona não dispara o alarme por si só.",
        "needsTwo": "A confirmação por dois sensores requer pelo menos dois sensores na zona.",
        "windowRange": "O intervalo de confirmação tem de estar entre 10 e 600 segundos.",
        "badge": "Segundo sensor em {seconds}s"
      },
      "deleteZone": "Eliminar zona",
      "sensorsInZone": "Sensores desta zona",
      "noSensorsDiscovered": "Ainda não foram detetados sensores",
      "assignedSensors": "Sensores atribuídos",
      "sensorCount": "{{count}} sensores",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensores que não estão em nenhuma zona",
      "unassignedDescription_one": "{{count}} sensor que não está em nenhuma zona",
      "builtin": {
        "entrance": "Entrada",
        "perimeter": "Perímetro",
        "interior": "Interior",
        "unassigned": "Não atribuídos"
      },
      "summary": {
        "zones": "Zonas",
        "empty": "Zonas vazias",
        "assigned": "Sensores atribuídos",
        "unassigned": "Sensores não atribuídos",
        "label": "Resumo da configuração das zonas"
      },
      "instant": "Instantâneo",
      "modeImpact": "Impacto nos modos",
      "entryDelay": "Atraso de entrada",
      "deleteDialog": {
        "title": "Eliminar zona",
        "confirm": "Eliminar zona",
        "delays": "Referências a atrasos personalizados",
        "sensors": "Os sensores sem outra zona ficam não atribuídos",
        "modes": "Os modos ativados usam esta zona",
        "question": "Eliminar {{zone}}? Reveja o impacto antes de continuar.",
        "result": "Os sensores em si são mantidos. Um sensor só fica não atribuído quando não pertence a nenhuma outra zona normal. Os modos de alarme e as definições de tempos não são alterados de outra forma."
      },
      "reviewModes": "Rever modos",
      "customDelay": "{{seconds}} s personalizado",
      "zoneIdentity": "Identidade da zona",
      "manageSensors": "Gerir sensores",
      "assignSensors": "Atribuir sensores",
      "modeCount": "{{count}} modos ativos",
      "modeCount_one": "{{count}} modo ativo",
      "notUsedByModesShort": "Não usada por modos",
      "noSensors": "Nenhum sensor atribuído",
      "expand": "Expandir detalhes da zona",
      "entryDelayCount": "{{count}} com atraso de entrada",
      "entryDelayCount_one": "{{count}} com atraso de entrada",
      "collapse": "Recolher detalhes da zona",
      "emptyState": {
        "title": "Crie a sua primeira zona de proteção",
        "body": "As zonas agrupam sensores em áreas que os modos armados podem proteger. Adicione agora uma zona e depois atribua os sensores detetados."
      },
      "unassignedEmpty": "Todos os sensores detetados estão atribuídos",
      "notUsedByModes": "Esta zona não é usada por nenhum modo de armar ativado.",
      "unassignedHelp": "Os sensores novos que ainda não estejam atribuídos aparecerão aqui.",
      "emptyZoneHelp": "Atribua sensores agora ou deixe esta zona pronta para dispositivos futuros.",
      "modeImpactHelp": "Uma alteração dos membros da zona afeta todos os modos ativados que protegem esta zona.",
      "sensorPickerHelp": "Escolha os sensores protegidos por esta zona. Um sensor pode pertencer a mais de uma zona normal.",
      "subtitle": "Organize os sensores do alarme em áreas de proteção claras e reveja como cada zona participa nos modos armados.",
      "membershipWarning": "Alterar os membros da zona afeta {{count}} modos ativados que usam esta zona. Reveja a respetiva proteção depois de guardar.",
      "membershipWarning_one": "Alterar os membros da zona afeta {{count}} modo ativado que usa esta zona. Reveja a respetiva proteção depois de guardar.",
      "unassignedWarning": "Estes sensores não têm zona, por isso contam em todos os modos de armar. Escolha uma zona para cada um.",
      "overlapReview": {
        "back": "Voltar",
        "memberships": "Zonas: {{zones}}",
        "confirm": "Confirmar pertença partilhada",
        "title": "Confirmar pertença partilhada de sensores",
        "modes": "Modos potencialmente afetados: {{modes}}",
        "delayConflict": "{{sensor}} tem atrasos efetivos em conflito em {{mode}}: {{zones}}.",
        "body": "Estes sensores já pertencem a outra zona normal. Reveja a proteção partilhada antes de guardar.",
        "warning": "Ativar qualquer zona que contenha um sensor partilhado protege esse sensor físico. Um evento é avaliado apenas uma vez.",
        "delayConflictTitle": "Alinhe os atrasos das zonas antes de guardar"
      },
      "alsoBelongsTo": "Pertence também a {{zones}}",
      "chooseZone": "Escolha uma zona",
      "elsewhere": {
        "updated": "Esta zona acabou de ser alterada noutro local. Essas alterações também já aparecem aqui.",
        "conflict": "Isto também foi alterado noutro local: {{changes}}. Ao guardar, mantém-se a sua versão.",
        "deleted": "Esta zona foi eliminada noutro local. Feche esta janela para continuar."
      },
      "alertOnlyMember": "Agora é só alerta: avisa, mas não faz soar o alarme. Selecione-o para o mover para esta zona.",
      "zoneNameTaken": "Já existe uma zona chamada \"{{name}}\". Escolha outro nome."
    },
    "sensorTypes": {
      "door": "Porta",
      "contact": "Contacto",
      "window": "Janela",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Sinal RF",
      "remote": "Comando / Botão",
      "vibration": "Vibração",
      "smoke": "Fumo",
      "co": "Monóxido de carbono",
      "water": "Água",
      "unknown": "Desconhecido",
      "camera": "Câmara",
      "garage_door": "Porta de garagem",
      "garage": "Porta de garagem",
      "opening": "Abertura",
      "laser": "Feixe laser",
      "glass_break": "Vidro partido",
      "tamper": "Antissabotagem",
      "gas": "Gás",
      "moisture": "Fuga de água",
      "leak": "Fuga de água",
      "occupancy": "Ocupação",
      "presence": "Presença",
      "heat": "Calor",
      "sound": "Som",
      "safety": "Segurança"
    },
    "sensors": {
      "title": "Sensores",
      "managed": "Sensores geridos",
      "unmanaged": "Sensores não geridos",
      "integratedRfBridge": "Sensores do RF Bridge integrado",
      "externalRfBridge": "Sensores de compatibilidade do RF Bridge externo",
      "external": "Sensores externos",
      "custom": "Sensores personalizados",
      "externalEventNormalization": "Normalização de eventos externos",
      "addSensor": "Adicionar sensor",
      "promoteToManaged": "Passar a gerido",
      "resetStats": "Repor estatísticas",
      "clearHistory": "Limpar histórico",
      "inject": "Injetar",
      "reportStatistics": "Estatísticas do relatório",
      "noCustomSensors": "Ainda não há sensores personalizados - adicione um abaixo ou aparecerão aqui quando forem promovidos.",
      "unmanagedDescription": "{{count}} têm histórico de atividade mas nenhum registo gerido",
      "unmanagedDescription_one": "{{count}} tem histórico de atividade mas nenhum registo gerido",
      "unmanagedHelp": "têm histórico de atividade mas nenhum registo gerido",
      "unmanagedBadge": "Não gerido",
      "lastSeen": "Visto pela última vez",
      "origins": {
        "integratedRfBridge": "RF Bridge interno",
        "externalRfBridge": "RF Bridge externo (compat.)",
        "external": "Externo"
      },
      "fields": {
        "sensorId": "ID do sensor",
        "sensorIdHelp": "Apenas letras minúsculas, dígitos e sublinhados",
        "sensorName": "Nome do sensor",
        "displayName": "Nome apresentado",
        "stateOverride": "Estado forçado (opcional)",
        "stateOverrideHelp": "p. ex. “open” - deixe em branco para deteção automática",
        "alarmStateOverride": "Estado do alarme forçado (opcional)",
        "alarmStateOverrideHelp": "Deixe em branco para usar o estado atual do alarme",
        "removeFromZones": "Remover das zonas",
        "removeFromZonesHelp": "Remove este sensor de quaisquer zonas de alarme configuradas.",
        "removeFromHeatmap": "Remover do mapa de calor",
        "removeFromHeatmapHelp": "Oculta este sensor do mapa de calor, mantendo o histórico normal de atividade.",
        "clearHistoryHelp": "Elimina permanentemente o histórico de atividade deste sensor e os respetivos dados de mapa de calor/estatísticas.",
        "eventType": "Tipo de evento",
        "maps": "Mapeia",
        "label": "Etiqueta",
        "haEventType": "Tipo de evento HA",
        "mqttPerSensorTopic": "Tópico de estado por sensor",
        "mqttGenericSensorEvent": "Tópico MQTT sensor_event genérico",
        "mqttGenericSensorEventHelp": "Este sensor escuta através do tópico MQTT sensor_event partilhado. O payload tem de incluir o ID deste sensor.",
        "activeOpenPayloads": "Payloads ativo/aberto",
        "inactiveClosedPayloads": "Payloads inativo/fechado",
        "binarySensorEntityHelp": "Nesta versão, apenas as entidades binary_sensor são suportadas como entradas do alarme.",
        "sensorType": "Tipo de sensor"
      },
      "bindings": {
        "entityBindings": "Associações a entidades",
        "noBindings": "Sem associações - o sensor recebe apenas eventos RF",
        "addBinding": "Adicionar associação",
        "addEntityBinding": "Adicionar associação a entidade",
        "entityBinding": "Associação a entidade",
        "rfBridgeEvent": "Evento do RF Bridge",
        "manualOnly": "Apenas manual",
        "entityId": "ID da entidade",
        "activeStates": "Estados ativos (separados por vírgulas)",
        "activeStatesHelp": "Predefinição: “on”",
        "kinds": {
          "ha_entity_state": "Associação a entidade",
          "rf_bridge_event": "Evento do RF Bridge",
          "manual": "Apenas manual",
          "mqtt_state": "Tópico de estado MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Tópico de estado MQTT",
        "enableBinding": "Ativar associação",
        "mqttHelp": "As associações MQTT convertem mensagens MQTT já existentes de dispositivos em eventos de sensor do Home Alarm.",
        "topic": "Tópico",
        "topicHelp": "Os carateres universais não são suportados na v1.1.",
        "payloadFormatText": "Payload de texto",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignorar mensagens retidas",
        "ignoreRetainedHelp": "Recomendado. As mensagens MQTT retidas normalmente não devem disparar alarmes.",
        "retainedCanTriggerAlarm": "As mensagens retidas podem disparar o alarme",
        "retainedCanTriggerAlarmHelp": "Ative apenas se compreender o risco de estados retidos reenviados.",
        "openPayloads": "Payloads de aberto",
        "closedPayloads": "Payloads de fechado",
        "activePayloads": "Payloads de ativo",
        "inactivePayloads": "Payloads de inativo",
        "wetPayloads": "Payloads de molhado",
        "dryPayloads": "Payloads de seco",
        "detectedPayloads": "Payloads de detetado",
        "clearPayloads": "Payloads de repouso",
        "jsonSensorIdPath": "Caminho JSON do ID do sensor",
        "jsonSensorIdPathHelp": "Caminho com pontos usado em tópicos partilhados, por exemplo payload.id",
        "jsonStatePath": "Caminho JSON do estado",
        "jsonStatePathHelp": "Obrigatório no modo JSON, por exemplo state ou payload.state",
        "jsonEventPath": "Caminho JSON do evento",
        "jsonEventPathHelp": "Opcional. Substitui o evento derivado quando presente.",
        "jsonNamePath": "Caminho JSON do nome",
        "jsonNamePathHelp": "Substituição opcional do nome apresentado, apenas para o histórico/registos.",
        "matchSensorId": "Corresponder ao ID do sensor",
        "matchSensorIdHelp": "Recomendado para tópicos JSON partilhados, para que um tópico possa alimentar vários sensores geridos.",
        "retainedWarning": "Não permita que mensagens retidas disparem alarmes, a menos que queira explicitamente que um estado retido reenviado entre no circuito do alarme.",
        "validation": {
          "entityIdRequired": "O ID da entidade é obrigatório",
          "topicRequired": "O tópico é obrigatório",
          "wildcardsNotSupported": "Os carateres universais MQTT ainda não são suportados aqui",
          "invalidQos": "O QoS tem de ser 0, 1 ou 2",
          "payloadMappingRequired": "Adicione pelo menos um mapeamento de payload para o modo de texto",
          "jsonStatePathRequired": "O caminho JSON do estado é obrigatório",
          "payloadMappingOverlap": "O mesmo valor normalizado não pode significar ativo e inativo ao mesmo tempo: {{values}}",
          "invalidNumber": "Introduza um número inteiro de 0 a {{max}}."
        },
        "editBinding": "Editar associação",
        "normalization": "Normalização do payload",
        "trimWhitespace": "Remover espaços em redor",
        "trimWhitespaceHelp": "Remove espaços, tabulações e fins de linha antes da comparação.",
        "normalizeLineEndings": "Normalizar fins de linha",
        "normalizeLineEndingsHelp": "Trata de forma consistente os fins de linha do Windows e do Unix.",
        "caseSensitive": "Distinguir maiúsculas de minúsculas",
        "caseSensitiveHelp": "Quando ativado, ON e on são payloads diferentes.",
        "stripSurroundingQuotes": "Remover aspas envolventes correspondentes",
        "stripSurroundingQuotesHelp": "Opção avançada de compatibilidade para dispositivos que incluem carateres de aspas literais.",
        "unknownPayloadPolicy": "Comportamento perante payloads desconhecidos",
        "rejectKeepState": "Rejeitar e manter o estado atual do sensor",
        "removeKeepsSensor": "Remover uma associação mantém o sensor gerido e reserva o respetivo ID. Use Eliminar sensor para remover o sensor e libertar o ID.",
        "autoClearSeconds": "Repor em repouso após (segundos)",
        "burstAndHealth": "Repetições e supervisão",
        "retriggerSeconds": "Janela de repetição (segundos)",
        "supervisionHours": "Comunicar ausência após (horas)",
        "presetHealth": "Também definido pela configuração guiada: {{fields}}.",
        "supervisionHoursHelp": "Marca o sensor como silencioso e notifica quando não chega nada durante este tempo. 0 ou vazio desativa.",
        "autoClearSecondsHelp": "Para sensores que só comunicam quando são acionados: voltam ao repouso passado este tempo. Ignorado quando o sensor comunica o seu próprio valor de repouso.",
        "retriggerSecondsHelp": "As repetições da mesma mensagem ativa dentro desta janela contam como um só evento. Útil para sensores RF que enviam o código várias vezes.",
        "entityMissing": "O Home Assistant não tem nenhuma entidade chamada {{entity}}. Verifique se está bem escrita. Enquanto não existir, este sensor não protege nada."
      },
      "dialogs": {
        "injectEvent": "Injetar evento",
        "injectHelp": "Dispara manualmente um evento de sensor no circuito do alarme como se o sensor tivesse sido acionado.",
        "resetStatsHelp": "Isto repõe a zero os dados estatísticos de {{name}}. O histórico de atividade permanece intacto e consultável.",
        "clearHistoryWarning": "Isto elimina permanentemente todas as entradas do registo de atividade deste sensor, em todas as datas. Não pode ser desfeito. As estatísticas também serão repostas a zero.",
        "clearHistoryCannotUndo": "Isto elimina permanentemente todas as entradas do registo de atividade deste sensor, em todas as datas. Não pode ser desfeito.",
        "typeSensorNameToConfirm": "Escreva o nome do sensor para confirmar",
        "deleteSensor": "Eliminar sensor",
        "deleteWarning": "Remove o registo gerido de {{name}}. O histórico de atividade é preservado, a menos que o limpe explicitamente abaixo."
      },
      "actions": {
        "injecting": "A injetar...",
        "clearAllHistory": "Limpar todo o histórico",
        "addMqttSensor": "Adicionar sensor MQTT",
        "addCustomSensor": "Adicionar sensor personalizado",
        "addHaEntitySensor": "Adicionar sensor de entidade HA",
        "addFromDevices": "Adicionar de Dispositivos",
        "openRfBridge": "Abrir o RF Bridge",
        "promoteToMqtt": "Passar a MQTT",
        "promoteToCustom": "Passar a personalizado",
        "promoteToHaEntity": "Passar a entidade HA",
        "configureMqttBinding": "Configurar associação MQTT",
        "configureEntityBinding": "Configurar associação a entidade",
        "injectAccepted": "Evento do sensor aceite para processamento."
      },
      "validation": {
        "sensorIdRequired": "O ID do sensor é obrigatório",
        "sensorIdFormat": "O ID tem de ter letras minúsculas, dígitos ou sublinhados",
        "sensorNameRequired": "O nome do sensor é obrigatório",
        "sensorIdExists": "Já existe um sensor com este ID",
        "injectFailed": "A injeção falhou",
        "nameDoesNotMatch": "O nome não corresponde - escreva exatamente o nome do sensor para confirmar",
        "nameDoesNotMatchClearHistory": "O nome não corresponde - escreva exatamente o nome do sensor para limpar o histórico",
        "labelRequired": "A etiqueta é obrigatória",
        "eventTypeRequired": "O tipo de evento é obrigatório",
        "sensorIdMappingRequired": "O mapeamento do campo sensor_id é obrigatório - o sistema precisa de identificar o sensor",
        "binarySensorRequired": "Use uma entidade binary_sensor para as entradas do alarme"
      },
      "externalEventHelp": "Mapeie tipos de eventos HA personalizados para o circuito do alarme, definindo que campos do evento recebido correspondem a sensor_id, nome, tipo e estado. Os campos não mapeados usam alternativas seguras.",
      "noExternalEventSources": "Nenhuma origem de eventos externos configurada.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifica o sensor",
          "sensorName": "Em branco, usa o ID do sensor",
          "state": "Por exemplo, motion ou open; pode ficar em branco",
          "time": "Em branco, usa a hora atual",
          "unused": "Guardado com o evento, mas não usado pelo alarme"
        },
        "add": "Adicionar origem de eventos externos",
        "edit": "Editar origem de eventos externos"
      },
      "sections": {
        "integratedRfBridge": "Sensores do RF Bridge integrado",
        "integratedRfBridgeDesc": "Sensores pertencentes ao fluxo de emparelhamento e importação do RF Bridge integrado.",
        "mqtt": "Sensores MQTT",
        "mqttDesc": "Sensores acionados por payloads sensor_event genéricos do MQTT ou por associações de tópicos de estado MQTT por sensor.",
        "haEntity": "Sensores de entidades HA",
        "haEntityDesc": "Entidades binary_sensor do Home Assistant associadas como entradas do alarme.",
        "custom": "Sensores personalizados",
        "customDesc": "Sensores manuais, de marcação de posição, de teste ou de integrações externas que não pertencem a um gestor de origem dedicado.",
        "unmanaged": "Sensores não geridos",
        "unmanagedDesc": "Sensores com histórico de atividade mas sem registo gerido.",
        "externalNormalization": "Normalização de eventos externos",
        "externalNormalizationDesc": "Mapeie tipos de eventos personalizados do Home Assistant para o circuito do alarme, definindo que campos do evento recebido correspondem ao ID, nome, tipo, estado e evento do sensor."
      },
      "empty": {
        "noRfBridgeSensors": "Nenhum sensor do RF Bridge integrado. Emparelhe ou importe sensores no separador RF Bridge.",
        "noMqttSensors": "Ainda não há sensores MQTT.",
        "noHaEntitySensors": "Nenhum sensor de entidade HA. Adicione um em Dispositivos -> Entradas do alarme.",
        "noCustomSensors": "Ainda não há sensores personalizados."
      },
      "warnings": {
        "rfBridgeDisabled": "O RF Bridge integrado está desativado. Os sensores RF existentes continuam disponíveis para o histórico, as zonas e as definições, mas a receção RF em direto está desativada.",
        "mqttDisabled": "O bridge MQTT está desativado. Os sensores MQTT existentes ficam guardados, mas não receberão atualizações MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Origem genérica MQTT sensor_event",
        "entity": "Entidade",
        "rfBridgeBinding": "Associação ao RF Bridge",
        "sourceHint": "Origem",
        "format": "Formato"
      },
      "badges": {
        "haEntityExposed": "Entidade HA exposta",
        "internalOnly": "Apenas interno"
      },
      "delete": {
        "title": "Eliminar sensor",
        "description": "Eliminar permanentemente {{name}} ({{id}}) e todas as suas associações ativas.",
        "dependencies": "Configuração ativa afetada",
        "bindingsRemoved": "{{count}} associações serão removidas.",
        "bindingsRemoved_one": "{{count}} associação será removida.",
        "membershipsRemoved": "{{count}} pertenças a zonas ou modos serão removidas.",
        "membershipsRemoved_one": "{{count}} pertença a zona ou modo será removida.",
        "rulesDisabled": "{{count}} regras de Alertas de sensores ou de receitas serão desativadas.",
        "rulesDisabled_one": "{{count}} regra de Alertas de sensores ou de receitas será desativada.",
        "historyPreserved": "A atividade histórica e as estatísticas continuam legíveis.",
        "releaseId": "O ID de sensor {{id}} ficará disponível para reutilização imediata.",
        "confirm": "Eliminar sensor",
        "success": "{{name}} eliminado. O ID {{id}} está agora disponível.",
        "failed": "Não foi possível eliminar o sensor.",
        "instanceMismatch": "Este sensor foi alterado depois de a caixa de diálogo abrir. Atualize antes de o eliminar.",
        "idNowAvailable": "O ID {{id}} está agora disponível."
      },
      "help": {
        "openAria": "Abrir a ajuda dos Sensores",
        "links": {
          "custom": "Como funcionam os sensores personalizados",
          "ha": "Como funcionam os sensores de entidades do Home Assistant",
          "rf": "Como funciona a propriedade dos sensores RF",
          "mqtt": "Como funcionam as associações de sensores MQTT",
          "unmanaged": "Rever origens de atividade não geridas",
          "externalEvents": "Como funciona a normalização de eventos externos"
        },
        "panelDescription": "Gira a identidade dos sensores, as associações à origem, a participação no alarme e o diagnóstico em integrações RF, MQTT, Home Assistant e personalizadas."
      },
      "modern": {
        "actions": {
          "openModes": "Abrir os Modos",
          "openRf": "Abrir o RF Bridge",
          "openMqtt": "Abrir o Gestor MQTT",
          "openZones": "Abrir as Zonas",
          "addMapping": "Adicionar mapeamento",
          "openAlerts": "Abrir os Alertas de sensores",
          "splitCameraChannel": "Sensor separado",
          "channelSplit": "Deteção movida para o seu próprio sensor. Atribua a respetiva zona em Zonas.",
          "more": "Mais ações do sensor",
          "expand": "Expandir detalhes do sensor",
          "collapse": "Recolher detalhes do sensor",
          "configure": "Configurar"
        },
        "filters": {
          "all": "Todos",
          "custom": "Personalizado",
          "unmanaged": "Não geridos",
          "source": "Filtrar por origem",
          "status": "Filtrar por estado",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Câmara",
          "event_mappings": "Mapeamentos de eventos"
        },
        "details": {
          "zone": "Zona",
          "origin": "Origem",
          "policy": "Política",
          "bindings": "Associações",
          "currentState": "Estado atual",
          "bindingHealth": "Estado da associação",
          "activeModes": "Ativo nos modos",
          "sourceBinding": "Origem e associação",
          "participation": "Participação no alarme",
          "zoneModes": "Impacto nas zonas e nos modos",
          "identity": "Identidade e participação",
          "normalPolicy": "Participação normal no alarme"
        },
        "title": "Sensores",
        "summary": {
          "enabled": "Ativados",
          "disabled": "Desativados",
          "unassigned": "Não atribuídos",
          "alertOnly": "Só alerta",
          "label": "Resumo dos sensores",
          "attention": "Requerem atenção",
          "total": "Sensores geridos"
        },
        "status": {
          "enabled": "Ativados",
          "disabled": "Desativados",
          "alert_only": "Só alerta",
          "unassigned": "Não atribuídos",
          "all": "Todos os estados",
          "needs_attention": "Requerem atenção"
        },
        "addSensor": "Adicionar sensor",
        "badges": {
          "alertOnly": "Só alerta",
          "unassigned": "Não atribuído"
        },
        "groups": {
          "mqtt": {
            "title": "Sensores MQTT",
            "description": "Sensores acionados por eventos MQTT genéricos ou por associações a tópicos de estado."
          },
          "custom": {
            "title": "Sensores personalizados",
            "description": "Sensores manuais e de integrações externas geridos diretamente pelo RUBISE."
          },
          "unmanaged": {
            "title": "Sensores não geridos",
            "description": "Registos de atividade que ainda não têm uma identidade de sensor gerido."
          },
          "attention": "{{count}} requerem atenção",
          "attention_one": "{{count}} requer atenção",
          "ha_entity": {
            "title": "Sensores de entidades do Home Assistant",
            "description": "Entidades do Home Assistant associadas como entradas do alarme."
          },
          "camera": {
            "title": "Sensores de câmara",
            "description": "Deteções de câmara geridas através do circuito central de sensores."
          },
          "integrated_rf_bridge": {
            "title": "Sensores do RF Bridge integrado",
            "description": "Sensores emparelhados pertencentes ao RF Bridge integrado."
          },
          "event_mappings": {
            "title": "Normalização de eventos externos",
            "description": "Mapeamentos que traduzem eventos personalizados do Home Assistant em atividade de sensor normalizada."
          },
          "count": "{{count}} itens",
          "count_one": "{{count}} item"
        },
        "addFromHa": "Adicionar do Home Assistant",
        "pairRf": "Emparelhar sensor RF",
        "search": "Pesquisar sensores",
        "addMqtt": "Adicionar sensor MQTT",
        "health": {
          "healthy": "Associação saudável",
          "available": "Entidade disponível",
          "sourceUnavailable": "Origem indisponível",
          "manual": "Sem associação automática",
          "missingBinding": "Falta a associação necessária",
          "deviceIssue": "O dispositivo requer atenção"
        },
        "addCustom": "Adicionar sensor personalizado",
        "lastActivity": "Última atividade: {{value}}",
        "empty": {
          "noMatchesTitle": "Nenhum sensor correspondente",
          "noMappings": "Nenhum mapeamento de eventos externos corresponde aos filtros atuais.",
          "noUnmanaged": "Nenhum registo de atividade não gerida corresponde aos filtros atuais.",
          "noMatches": "Altere a pesquisa ou os filtros, ou adicione um sensor para esta origem."
        },
        "subtitle": "Gira a identidade dos sensores, as associações à origem, a participação no alarme, as zonas, a atividade e o diagnóstico."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zonas",
          "sensors": "Sensores",
          "phases": "Fases do teste",
          "name": "Nome da sessão",
          "duration": "Duração da sessão",
          "namePlaceholder": "Teste de instalação",
          "noMode": "Sem modo de referência",
          "session": "Configuração da sessão de teste",
          "mode": "Modo de armar de referência",
          "acknowledge": "Compreendo que este é um teste-sombra e que o alarme real permanece desarmado.",
          "readers": "Leitores de credenciais",
          "notificationTarget": "Destino de notificação",
          "credentials": "Credenciais e leitores",
          "actionTargets": "Destinos de ação e de sirene",
          "outputs": "Notificações e saídas",
          "credentialsHelp": "Escolha as credenciais e os leitores reais que podem ser apresentados durante a sessão-sombra.",
          "outputsHelp": "Escolha destinos opcionais de notificação e de saída. As notificações usam o circuito normal de envio. Uma saída selecionada só é executada após confirmação explícita e autorização com o PIN de administrador.",
          "sessionType": "Tipo de sessão",
          "presets": "Predefinições de teste rápido"
        },
        "metrics": {
          "passed": "Aprovados",
          "attention": "Requerem atenção",
          "total": "Selecionados",
          "progress": "Progresso",
          "credentials": "Credenciais observadas"
        },
        "actions": {
          "pause": "Pausar",
          "resume": "Retomar",
          "start": "Iniciar teste",
          "finish": "Terminar teste",
          "sessions": "Sessões de teste",
          "run": "Executar teste guiado",
          "inaccessible": "Marcar como inacessível",
          "needsReview": "Requer revisão",
          "retest": "Repetir teste",
          "skip": "Ignorar",
          "sendNotification": "Enviar notificação de teste",
          "testOutput": "Executar teste focado",
          "adminPin": "PIN de administrador",
          "liveTitle": "Teste real focado de uma saída",
          "rehearseDelays": "Executar ensaio-sombra dos atrasos",
          "none": "Não foi selecionado nenhum destino de ação ou de sirene para esta sessão.",
          "confirmOutput": "Executar um teste real focado em {target}? O dispositivo selecionado pode ligar, soar ou mover-se. O estado do alarme não será alterado.",
          "liveWarning": "Este teste opcional pode ativar o dispositivo selecionado. Exige confirmação explícita e um PIN de administrador. Nunca arma nem desarma o RUBISE."
        },
        "tabs": {
          "reports": "Relatórios",
          "session": "Sessão de teste"
        },
        "phases": {
          "review": "Revisão final",
          "credentials": "Teste de credenciais",
          "walk_test": "Teste de passagem pelos sensores",
          "notifications": "Revisão das notificações",
          "actions": "Revisão de ações e saídas",
          "delays": "Revisão dos atrasos"
        },
        "events": "Eventos observados",
        "title": "Teste guiado do alarme",
        "session": {
          "expires": "A sessão expira {{value}}"
        },
        "phaseResult": {
          "reviewed": "Revisto em modo-sombra; ainda pode ser necessária confirmação real controlada.",
          "inaccessible": "Não foi possível chegar até ele em segurança durante esta sessão."
        },
        "waiting": "A aguardar atividade de um sensor físico...",
        "reports": {
          "empty": "Ainda não há relatórios de testes guiados disponíveis.",
          "json": "Transferir JSON",
          "csv": "Transferir CSV"
        },
        "shadow": {
          "title": "Teste-sombra: o alarme real permanece desarmado",
          "body": "Os eventos dos sensores físicos e das credenciais selecionados são observados sem iniciar o atraso de entrada, disparar o alarme, executar receitas nem controlar equipamento."
        },
        "notReady": "O teste não pode começar enquanto as verificações de prontidão não forem aprovadas.",
        "errors": {
          "acknowledge": "Reconheça a limitação de segurança do teste-sombra antes de começar.",
          "popupBlocked": "O navegador bloqueou a janela de impressão. Permita janelas pop-up para o Home Assistant e tente novamente."
        },
        "phaseHelp": {
          "review": "Confirme os resultados, as limitações e o trabalho de seguimento antes de concluir o relatório.",
          "delays": "Reveja os tempos de entrada e de saída do modo selecionado sem iniciar uma contagem decrescente real.",
          "actions": "Reveja as sirenes, relés, MQTT, ESPHome e saídas de receitas. Esta sessão-sombra não os ativa.",
          "notifications": "Reveja o encaminhamento e use o teste de notificação controlado existente quando for necessária a verificação do envio.",
          "credentials": "Apresente as credenciais aprovadas nos respetivos leitores normais. A leitura é observada, mas nenhuma ação de alarme é executada.",
          "walk_test": "Ative cada sensor físico selecionado. Os contactos têm de ser abertos e fechados; os sensores de movimento precisam de uma ativação."
        },
        "subtitle": "Verifique sensores, credenciais, atrasos, notificações e saídas numa sessão-sombra controlada.",
        "status": {
          "passed": "Aprovado",
          "needs_review": "Requer revisão",
          "skipped": "Ignorado",
          "active": "Ativa",
          "paused": "Em pausa",
          "cancelled": "Cancelada",
          "expired": "Expirada",
          "failed": "Falhada",
          "unavailable": "Indisponível",
          "denied": "Recusada",
          "waiting": "Em espera",
          "starting": "A iniciar",
          "completed": "Concluída",
          "recognized": "Reconhecida",
          "in_progress": "Em curso",
          "inaccessible": "Inacessível",
          "idle": "Parada"
        },
        "event": {
          "pause": "Teste em pausa",
          "start": "Teste iniciado",
          "resume": "Teste retomado",
          "finish": "Teste terminado",
          "cancel": "Teste cancelado",
          "skip": "Sensor ignorado",
          "phase_result": "Resultado da fase registado",
          "retest_sensor": "Novo teste do sensor iniciado",
          "sensor_observed": "Sensor físico observado",
          "needs_review": "Sensor marcado para revisão",
          "observation_ignored": "Observação insegura ignorada",
          "inaccessible": "Sensor marcado como inacessível",
          "out_of_scope_sensor_observed": "Sensor fora do âmbito observado em segurança",
          "credential_observed": "Credencial observada"
        },
        "unknownReader": "Leitor desconhecido",
        "confirm": {
          "finish": "Terminar este teste guiado e criar o respetivo relatório?",
          "cancel": "Cancelar este teste guiado? As observações já recolhidas permanecerão no respetivo relatório.",
          "finishIncomplete": "{{count}} sensores selecionados continuam incompletos. Terminar o teste e registá-los como requerendo atenção?",
          "finishIncomplete_one": "{{count}} sensor selecionado continua incompleto. Terminar o teste e registá-lo como requerendo atenção?"
        },
        "credentials": {
          "waiting": "Apresente uma credencial real num leitor configurado. O reconhecimento é registado, mas nenhuma ação de alarme será executada."
        },
        "presets": {
          "credentials": "Credenciais e leitores",
          "full_installation": "Instalação completa",
          "sensors": "Todos os sensores do alarme",
          "notifications": "Só notificações",
          "actions": "Só sirenes e ações"
        },
        "sessionTypes": {
          "selected_sensors": "Sensores selecionados",
          "selected_zones": "Zonas selecionadas",
          "full_installation": "Instalação completa",
          "failed_items_retest": "Repetir os itens falhados",
          "post_maintenance": "Verificação pós-manutenção"
        },
        "delays": {
          "exit": "Atraso de saída",
          "entry": "Atraso de entrada",
          "trigger": "Atraso de disparo",
          "mode": "Modo de referência",
          "noMode": "Selecione um modo de referência ao criar a sessão para ensaiar a respetiva configuração de tempos."
        },
        "readiness": {
          "warningTitle": "Aviso de prontidão",
          "session_already_active": "Já existe uma sessão de teste guiado ativa.",
          "alarm_not_disarmed": "Desarme o alarme antes de iniciar um teste guiado.",
          "system_restore_active": "Aguarde que a operação de restauro do sistema termine.",
          "rf_pairing_active": "O emparelhamento RF está ativo e pode afetar as observações de sensores.",
          "sos_incident_active": "Resolva o incidente SOS ou de coação ativo antes de testar.",
          "alarm_transition_or_incident_active": "Aguarde que a transição ou o incidente de alarme ativo termine.",
          "credential_enrollment_active": "O registo de credenciais está ativo e pode afetar as observações de credenciais."
        },
        "notifications": {
          "none": "Não foi selecionado nenhum destino de notificação para esta sessão."
        }
      },
      "mqttHealth": {
        "turnOn": "Ligar",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silencioso",
        "tamper": "Antissabotagem",
        "connection": "Ligação",
        "unknown": "Desconhecido",
        "batteryLabel": "Bateria",
        "refresh": "Atualizar",
        "signal": "Sinal",
        "lastMessage": "Última mensagem",
        "state": "Estado: {{value}}",
        "title": "Dispositivo MQTT",
        "recent": "Mensagens recentes",
        "battery": "Bateria {{value}}%",
        "subscribed": "A escutar o tópico",
        "batteryLow": "Bateria fraca {{value}}%",
        "importZigbee2mqtt": "Importar do Zigbee2MQTT",
        "notReported": "Não comunicado pelo dispositivo",
        "listenFailed": "Não foi possível começar a escutar.",
        "listen": "Escutar a próxima mensagem",
        "listening": "A escutar durante 2 minutos. Acione o sensor agora.",
        "noRecent": "Sem mensagens recentes. Use Escutar e depois acione o sensor.",
        "inputOff": "A entrada de sensores MQTT está desligada. Os sensores MQTT são ignorados até ser ligada."
      }
    },
    "sensorAlerts": {
      "title": "Alertas de sensores",
      "cameraChannels": "Canais de deteção para este alerta",
      "rules": "Regras",
      "addRule": "Adicionar regra",
      "enable": "Ativar alertas de sensores",
      "enableDescription": "Enviar notificações quando sensores individuais disparam fora de um alarme",
      "noRules": "Nenhuma regra configurada. Adicione uma regra para receber alertas de sensores individuais.",
      "addRuleDialog": "Adicionar regra de Alerta de sensor",
      "editRuleDialog": "Editar regra de Alerta de sensor",
      "deleteRule": "Eliminar regra",
      "monitoring": {
        "title": "Alertas de sensores binários do Home Assistant",
        "description": "Os alertas de sensores binários do Home Assistant avisam-no quando os sensores selecionados detetam atividade, mesmo com o alarme desarmado. Não disparam o alarme nem alteram o estado do alarme.",
        "notAlarm": "Os alertas de sensores binários do Home Assistant são independentes do armar do alarme. Enviam notificações e eventos, mas não disparam o alarme."
      },
      "tabs": {
        "rules": "Regras",
        "active": "Alertas recentes",
        "settings": "Definições"
      },
      "actions": {
        "addRule": "Adicionar regra de alerta",
        "addMonitoringAlert": "Adicionar alerta de sensor binário do Home Assistant",
        "addRuleShort": "Adicionar regra",
        "test": "Testar",
        "edit": "Editar",
        "delete": "Eliminar",
        "acknowledge": "Confirmar a receção",
        "mute": "Silenciar 1 hora",
        "muteUntilCleared": "Silenciar até voltar ao normal",
        "save": "Guardar",
        "cancel": "Cancelar",
        "createAlert": "Criar alerta",
        "selectSensors": "Selecionar sensores",
        "selectZones": "Selecionar zonas",
        "selectTargets": "Selecionar destinos",
        "advancedSettings": "Definições avançadas",
        "saveSelection": "Guardar seleção",
        "saveTargets": "Guardar destinos",
        "saveAdvanced": "Guardar definições avançadas",
        "addSensorAlert": "Adicionar regra de alerta",
        "refreshHelp": "Recarregar as regras de Alertas de sensores e o estado dos alertas recentes"
      },
      "dialog": {
        "addTitle": "Adicionar Alerta de sensor",
        "editTitle": "Editar Alerta de sensor",
        "subtitle": "Envie uma notificação quando os sensores ou zonas selecionados ficarem ativos. Isto não disparará o alarme.",
        "selectSensorsTitle": "Selecionar sensores",
        "selectTargetsTitle": "Selecionar destinos de notificação",
        "advancedTitle": "Definições avançadas",
        "selectMonitoringSensorsTitle": "Selecionar sensores de monitorização"
      },
      "alertTypes": {
        "default": {
          "title": "Predefinição - qualquer atividade do sensor",
          "description": "Notificar quando os sensores selecionados mudarem ou ficarem ativos."
        },
        "activity": {
          "title": "Atividade detetada",
          "description": "Para sensores de movimento, ocupação, vibração, presença e som."
        },
        "opened": {
          "title": "Porta/janela aberta",
          "description": "Para portas, janelas, portões, portas de garagem e sensores de caixa de correio."
        },
        "leftOpen": {
          "title": "Deixado aberto",
          "description": "Notificar se uma porta, janela, portão ou porta de garagem ficar aberto durante demasiado tempo."
        },
        "safety": {
          "title": "Segurança detetada",
          "description": "Para sensores de fuga de água, fumo, CO, gás, calor e segurança."
        },
        "deviceHealth": {
          "title": "O dispositivo requer atenção",
          "description": "Para sensores com bateria fraca, antissabotagem, problema, indisponíveis ou desatualizados."
        },
        "unavailable": {
          "title": "Sensor indisponível",
          "description": "Notificar se os sensores selecionados permanecerem indisponíveis."
        },
        "silent": {
          "title": "Sensor silencioso há demasiado tempo",
          "description": "Notificar se os sensores selecionados não comunicarem há demasiado tempo."
        },
        "custom": {
          "title": "Alerta binário personalizado",
          "description": "Escolha manualmente o comportamento do disparo."
        }
      },
      "steps": {
        "template": "Escolher modelo"
      },
      "fields": {
        "ruleName": "Nome da regra",
        "sensors": "Sensores",
        "targets": "Destinos",
        "zones": "Zonas",
        "eventTypes": "Tipos de evento",
        "onlySpecificModes": "Só em modos específicos",
        "notifyGroups": "Notificar grupos",
        "notifySpecificDevices": "Notificar dispositivos específicos",
        "cooldown": "Intervalo",
        "cooldownSeconds": "Intervalo entre alertas (segundos)",
        "ruleEnabled": "Regra ativada",
        "sensor": "Sensor",
        "trigger": "Disparo",
        "duration": "Duração (segundos)",
        "noActivityDuration": "Duração sem atividade (segundos)",
        "notificationGroups": "Grupos de notificação",
        "repeat": "Repetir notificações",
        "repeatInterval": "Intervalo de repetição",
        "notifyOnClear": "Notificar quando voltar ao normal",
        "title": "Nome do alerta",
        "message": "Mensagem personalizada",
        "messagePreview": "Pré-visualização da mensagem",
        "fireEvents": "Disparar eventos do Home Assistant",
        "defaultGroup": "Grupo de notificação predefinido",
        "showAcknowledged": "Mostrar alertas confirmados",
        "severity": "Gravidade",
        "category": "Categoria",
        "alertType": "Tipo de alerta",
        "searchSensors": "Pesquisar sensores...",
        "notify": "Notificar",
        "summary": "Resumo",
        "advancedOptions": "Opções avançadas",
        "notifyWhen": "Notificar quando",
        "waitBeforeNotifying": "Aguardar antes de notificar",
        "activeStates": "Estados ativos",
        "clearStates": "Estados de repouso",
        "alarmStateCondition": "Só quando o alarme está",
        "groups": "Grupos",
        "mobileDevices": "Dispositivos móveis",
        "customEventTargets": "Destinos de eventos personalizados",
        "sendTo": "Enviar para",
        "off": "Desligado",
        "source": "Origem",
        "schedule": "Horário",
        "searchZones": "Pesquisar zonas",
        "devices": "Dispositivos",
        "modeFilter": "Filtro de modos",
        "searchMonitoringSensors": "Pesquisar sensores de monitorização",
        "unknownBinaryClass": "Classe binária desconhecida"
      },
      "types": {
        "specificSensors": "Sensores específicos",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Qualquer evento",
        "motion": "Movimento",
        "contact": "Contacto (abrir/fechar)",
        "signal": "Sinal perdido",
        "vibration": "Vibração",
        "smoke": "Fumo",
        "co": "CO",
        "water": "Água",
        "activity": "Atividade"
      },
      "categories": {
        "activity": "Atividade",
        "safety": "Segurança",
        "maintenance": "Manutenção",
        "perimeter": "Perímetro",
        "deviceHealth": "Estado do dispositivo",
        "custom": "Personalizado"
      },
      "severity": {
        "info": "Informação",
        "warning": "Aviso",
        "critical": "Crítico",
        "emergency": "Emergência"
      },
      "templates": {
        "activityDetected": {
          "title": "Atividade detetada",
          "description": "Use para atividade de movimento, ocupação, vibração, som ou presença."
        },
        "opened": {
          "title": "Porta/janela aberta",
          "description": "Use para portas, janelas, aberturas e portas de garagem."
        },
        "leftOpen": {
          "title": "Deixado aberto",
          "description": "Notificar se uma porta, janela ou abertura ficar ativa durante algum tempo."
        },
        "waterLeak": {
          "title": "Fuga de água",
          "description": "Alerta crítico para sensores de fuga ou de humidade."
        },
        "smokeFire": {
          "title": "Fumo / incêndio",
          "description": "Alerta de emergência para sensores de fumo ou de calor."
        },
        "coGas": {
          "title": "CO / gás",
          "description": "Alerta de emergência para sensores de monóxido de carbono ou de gás."
        },
        "tamperDetected": {
          "title": "Antissabotagem detetada",
          "description": "Alerta crítico para sensores de antissabotagem ou de problema."
        },
        "batteryLow": {
          "title": "Bateria fraca",
          "description": "Alerta de manutenção para sensores de bateria ou de problema."
        },
        "sensorUnavailable": {
          "title": "Sensor indisponível",
          "description": "Avisar se um sensor binário do Home Assistant permanecer indisponível."
        },
        "sensorSilent": {
          "title": "Sensor silencioso há demasiado tempo",
          "description": "Avisar se um sensor gerido ou binário não comunicar há demasiado tempo."
        },
        "customBinary": {
          "title": "Alerta personalizado de sensor binário do Home Assistant",
          "description": "Crie um alerta personalizado para sensores geridos ou entidades binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "O sensor fica ativo",
        "staysActive": "O sensor permanece ativo durante algum tempo",
        "becomesInactive": "O sensor fica inativo",
        "anyChange": "O sensor muda de estado",
        "unavailableFor": "O sensor está indisponível",
        "noActivityFor": "O sensor não comunica há algum tempo"
      },
      "durations": {
        "immediately": "De imediato",
        "seconds30": "30 segundos",
        "minute1": "1 minuto",
        "minutes5": "5 minutos",
        "minutes10": "10 minutos",
        "minutes30": "30 minutos",
        "hour1": "1 hora",
        "hours24": "24 horas",
        "custom": "Personalizado"
      },
      "summary": {
        "selectedSensor": "Sensor selecionado",
        "selectedSensors": "Sensores selecionados",
        "noSensorsSelected": "0 selecionados",
        "noTargetsSelected": "Nenhum destino selecionado",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "targetCount": "{{count}} destinos",
        "targetCount_one": "{{count}} destino",
        "zoneCount": "{{count}} zonas",
        "zoneCount_one": "{{count}} zona",
        "default": "{{sensor}} notificará {{targets}} quando for detetada atividade.",
        "activity": "{{sensor}} notificará {{targets}} quando for detetada atividade.",
        "opened": "{{sensor}} notificará {{targets}} quando abrir.",
        "leftOpen": "{{sensor}} notificará {{targets}} se ficar aberto durante {{duration}}.",
        "safety": "{{sensor}} notificará {{targets}} quando for detetada uma condição de segurança.",
        "deviceHealth": "{{sensor}} notificará {{targets}} quando o dispositivo requerer atenção.",
        "unavailable": "{{sensor}} notificará {{targets}} se permanecer indisponível.",
        "silent": "{{sensor}} notificará {{targets}} se não comunicar durante {{duration}}.",
        "custom": "{{sensor}} notificará {{targets}} com o disparo selecionado.",
        "binarySensorWithSeverity": "{{sensors}} sensor(es) binário(s) -> {{targets}} destino(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} sensor(es) gerido(s) -> {{targets}} destino(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zona(s) -> {{targets}} destino(s) · {{severity}}"
      },
      "conditions": {
        "always": "Sempre",
        "disarmedOnly": "Só quando desarmado",
        "armedOnly": "Só quando armado",
        "selectedStates": "Estados do alarme selecionados"
      },
      "discovery": {
        "recommended": "Sensores do Home Assistant recomendados",
        "rubiseManaged": "Sensores geridos pelo RUBISE",
        "sourceManaged": "Sensores RF Bridge / MQTT",
        "otherBinary": "Outros sensores binários do Home Assistant",
        "usesDevicesDiscovery": "A deteção de candidatos reutiliza o modelo de dados da vista Dispositivos.",
        "custom": "Personalizado",
        "recommendedManaged": "Sensores geridos recomendados",
        "recommendedBinary": "Sensores binários recomendados",
        "securityBinary": "Sensores binários de segurança",
        "deviceHealthBinary": "Sensores binários do estado dos dispositivos",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entidade HA"
      },
      "help": {
        "numericThresholds": "Para temperatura, humidade, CO2 ou outros limiares numéricos, crie primeiro um binary_sensor de limiar ou de modelo no Home Assistant e adicione-o depois aqui.",
        "binaryOnly": "Neste momento, os destinos de entidades do Home Assistant limitam-se a binary_sensor, mas os alertas de sensores binários do Home Assistant também podem vigiar diretamente os sensores geridos do RUBISE.",
        "canAlsoTriggerAlarm": "Isto adiciona apenas notificações. Se um sensor gerido também for usado em Zonas, pode continuar a disparar o alarme quando armado.",
        "numericSensorsUnsupported": "Os sensores numéricos ainda não são suportados nos alertas de sensores binários do Home Assistant.",
        "safetyBinarySensor": "Os sensores de segurança devem normalmente usar a gravidade crítica ou de emergência.",
        "severityBehavior": "A gravidade controla o comportamento de notificação usado pelos destinos selecionados.",
        "notificationOnly": "Os Alertas de sensores enviam apenas notificações e eventos. Não disparam o alarme.",
        "rulesIntro": "Os Alertas de sensores notificam os destinos selecionados quando os sensores ou zonas ficam ativos. Funcionam mesmo com o alarme desarmado e nunca disparam o alarme.",
        "recentAlerts": "Os disparos recentes de Alertas de sensores aparecem aqui. Não adiciona alertas manualmente a partir deste separador."
      },
      "sourceTypes": {
        "sensorRule": "Regra de sensor",
        "zoneRule": "Regra de zona",
        "binaryRule": "Regra de sensor binário",
        "managedSensors": "Sensores geridos",
        "zones": "Zonas",
        "homeAssistantBinarySensors": "Sensores binários do Home Assistant"
      },
      "schedule": {
        "always": "Sempre ativa",
        "scheduled": "Agendada",
        "disabled": "Desativada",
        "from": "Ativa a partir de",
        "to": "Ativa até",
        "timezone": "Hora do horário",
        "scheduledRange": "Agendada {{start}}-{{end}}",
        "overnightHelp": "São suportados intervalos noturnos. Por exemplo, das 22:00 às 06:00 começa no dia selecionado e continua pela manhã seguinte."
      },
      "zonePicker": {
        "title": "Selecionar zonas",
        "subtitle": "As regras de zona cobrem automaticamente os sensores atualmente atribuídos a cada zona selecionada.",
        "sensorCount": "{{count}} sensores",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Esta zona não tem sensores atribuídos.",
        "emptyBadge": "Zona vazia"
      },
      "preview": {
        "willNotify": "Notificará:"
      },
      "empty": {
        "noSensors": "Nenhum sensor detetado",
        "noRulesTitle": "Ainda não há regras de Alertas de sensores",
        "noRulesBody": "Crie alertas para sensores de movimento, portas, fugas, fumo, bateria, antissabotagem ou indisponíveis. Os Alertas de sensores enviam notificações mesmo com o alarme desarmado.",
        "noRules": "Nenhuma regra de alertas de sensores binários do Home Assistant configurada. Adicione uma regra para receber notificações dos sensores selecionados mesmo com o alarme desarmado.",
        "noActiveAlerts": "Sem Alertas de sensores recentes.",
        "noRecentAlertsTitle": "Sem Alertas de sensores recentes.",
        "noRecentAlertsBody": "Quando uma regra de Alerta de sensor disparar, aparecerá aqui com a regra, o sensor, a gravidade, o destino e a hora."
      },
      "status": {
        "active": "ativo",
        "critical": "crítico",
        "acknowledged": "confirmado"
      },
      "validation": {
        "ruleNameRequired": "O nome da regra é obrigatório",
        "selectSensor": "Selecione pelo menos um sensor",
        "selectZone": "Selecione pelo menos uma zona",
        "selectEventType": "Selecione pelo menos um tipo de evento",
        "selectTarget": "Selecione pelo menos um destino de notificação",
        "invalidSchedule": "Corrija o intervalo horário do horário.",
        "invalidCooldown": "Introduza um intervalo entre 0 e 86400 segundos."
      },
      "description": "Envie notificações dos sensores selecionados mesmo com o alarme desarmado.",
      "saved": "Alerta de sensor guardado.",
      "alertSent": "Alerta de teste enviado.",
      "confirmDelete": "Eliminar esta regra de alerta de sensor?",
      "sections": {
        "managed": "Sensores geridos",
        "binary": "Sensores binários do Home Assistant"
      },
      "sources": {
        "managed": "Sensores geridos",
        "managedShort": "Geridos",
        "binary": "Sensores binários do Home Assistant",
        "binaryShort": "Binários HA",
        "zone": "Zonas",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Sem intervalo"
      },
      "alertOnly": {
        "label": "Modo só de alerta",
        "badge": "Só alerta",
        "help": "Move os sensores geridos selecionados para uma zona só de alerta que não dispara. Podem enviar notificações de Alertas de sensores, mas não dispararão o alarme principal a partir dessa zona.",
        "zoneName": "Sensores só de alerta",
        "unassignWhenUnchecked": "Quando desmarcado, o RUBISE pode remover os sensores geridos selecionados da zona só de alerta e deixá-los não atribuídos.",
        "confirmTitle": "Mover sensores para só de alerta?",
        "confirmMessage": "Alguns sensores selecionados estão atribuídos a zonas de alarme. Movê-los para só de alerta remove-os dessas zonas.",
        "confirmMove": "Mover para só de alerta",
        "secondaryHelp": "Use para sensores que quer monitorizar sem que sejam disparos do alarme."
      },
      "settings": {
        "description": "Estas predefinições são usadas quando as novas regras de Alertas de sensores não especificam os seus próprios destinos, gravidade ou intervalo. Os horários usam automaticamente a hora do Home Assistant. Não afetam o alarme principal.",
        "defaultGroupHelp": "Usado quando uma nova regra de Alerta de sensor não escolhe o seu próprio destino de notificação.",
        "defaultSeverity": "Gravidade predefinida",
        "defaultSeverityHelp": "Usada por regras de Alertas de sensores novas ou não especificadas. A gravidade controla como o motor de notificações existente envia o alerta.",
        "defaultCooldown": "Intervalo predefinido",
        "defaultCooldownHelp": "Quanto tempo a mesma regra e o mesmo sensor têm de esperar antes de poderem notificar novamente.",
        "scheduleTimezoneHelp": "Usado para as janelas horárias dos Alertas de sensores, incluindo intervalos noturnos como das 22:00 às 06:00.",
        "fireEventsHelp": "Emite também o evento rubise_home_alarm_sensor_alert quando um Alerta de sensor dispara. Destina-se apenas a automatizações e registos do Home Assistant; não dispara o alarme. As Reações do alarme associadas a uma regra são executadas esteja isto ativado ou não."
      },
      "sourceDescriptions": {
        "managed": "Sensores RUBISE geridos pelo sistema de alarme. Ideal para portas, sensores de movimento, sensores RF Bridge e outros sensores de alarme configurados.",
        "zone": "Vigia todos os sensores geridos atribuídos às zonas selecionadas. Os sensores adicionados mais tarde à zona são incluídos automaticamente.",
        "binary": "Sensores de segurança ou de presença do Home Assistant, como sensores de fumo, gás, fuga, porta, movimento, vibração ou ocupação."
      },
      "selection": {
        "managedHelp": "Escolha um ou mais sensores geridos do RUBISE a vigiar.",
        "zoneHelp": "Escolha uma ou mais zonas. A regra vigia os sensores atualmente atribuídos a essas zonas.",
        "zonesHelp": "Escolha uma ou mais zonas. A regra vigia os sensores atualmente atribuídos a essas zonas.",
        "binaryHelp": "Escolha um ou mais sensores binários do Home Assistant a vigiar.",
        "missingSaved": "Sensores guardados que requerem atenção",
        "missingSavedHelp": "Este sensor guardado já não existe no catálogo atual de candidatos. Desmarque-o para remover a referência."
      },
      "scheduleDescriptions": {
        "always": "Esta regra pode notificar a qualquer momento.",
        "scheduled": "Esta regra só notifica durante as janelas horárias selecionadas.",
        "disabled": "A regra está guardada, mas não notificará até ser reativada."
      },
      "errors": {
        "invalid_source": "Escolha o que esta regra deve vigiar.",
        "notification_target_required": "Escolha um destino de notificação.",
        "unknown_notification_groups": "Um dos grupos de notificação selecionados já não existe.",
        "unknown_notification_devices": "Um dos dispositivos de notificação selecionados já não existe.",
        "invalid_severity": "Escolha uma gravidade válida.",
        "invalid_sensor_alert_severity": "Escolha uma gravidade predefinida válida.",
        "invalid_schedule_mode": "Escolha um modo de horário válido.",
        "invalid_schedule_window": "Corrija o intervalo horário do horário.",
        "scheduled_windows_required": "Adicione uma janela horária ou escolha Sempre ativa.",
        "invalid_schedule_time": "Use horas de horário válidas no formato HH:MM.",
        "invalid_schedule_day": "Escolha dias de horário válidos.",
        "invalid_cooldown": "Introduza um intervalo entre 0 e 86400 segundos.",
        "zones_required": "Selecione pelo menos uma zona.",
        "sensors_required": "Selecione pelo menos um sensor.",
        "entities_required": "Selecione pelo menos um sensor binário do Home Assistant.",
        "only_binary_sensor_supported": "Aqui só podem ser usadas entidades binary_sensor do Home Assistant.",
        "unknown_managed_sensors": "Um dos sensores geridos selecionados já não existe.",
        "rule_not_found": "Esta regra de Alerta de sensor não foi encontrada.",
        "duplicate_rule_id": "Já existe uma regra de Alerta de sensor com este ID.",
        "no_enabled_notification_targets": "Nenhum destino de notificação selecionado está atualmente ativado e pronto.",
        "notification_delivery_failed": "Não foi possível enviar o teste a nenhum destino de notificação selecionado.",
        "unknown_notification_users": "Uma das pessoas selecionadas já não existe."
      },
      "badges": {
        "info": "Informação",
        "warning": "Aviso",
        "critical": "Crítico",
        "emergency": "Emergência"
      },
      "recent": {
        "clear": "Limpar alertas recentes",
        "clearConfirmTitle": "Limpar alertas recentes?",
        "clearConfirmBody": "Limpar o feed de alertas recentes? Isto apenas limpa o feed de Alertas de sensores. Não elimina o histórico do alarme nem as regras de alerta.",
        "clearSuccess": "Alertas recentes limpos.",
        "retentionTitle": "Feed de alertas recentes",
        "retentionDescription": "Os alertas recentes são um feed simples dos disparos de Alertas de sensores. Ajuda a verificar que regra disparou recentemente.",
        "retentionDays": "Manter os alertas recentes durante",
        "retentionDaysHelp": "Dias para manter as entradas do feed de Alertas de sensores. Intervalo permitido: 1 a 365.",
        "maxEntries": "Máximo de alertas recentes",
        "maxEntriesHelp": "Máximo de entradas do feed de Alertas de sensores a manter. Intervalo permitido: 10 a 1000.",
        "notAlarmHistory": "Este feed não é o histórico do alarme nem o registo de auditoria.",
        "invalidSettings": "Introduza valores de retenção dos alertas recentes dentro do intervalo permitido.",
        "timeToday": "Hoje, {{time}}",
        "timeYesterday": "Ontem, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Regras ativadas",
          "user_disabled": "Desativadas pelo utilizador",
          "temporarily_suspended": "Temporariamente suspensas",
          "needs_attention": "Requerem atenção / reparação manual"
        },
        "badges": {
          "needsAttention": "Requer atenção",
          "suspended": "Suspensa"
        },
        "openDevices": "Abrir os Dispositivos",
        "unknownDevice": "destino removido ou desativado",
        "blockedBy": "Bloqueada por dependência de um dispositivo de notificação: {{devices}}",
        "descriptions": {
          "enabled": "Estas regras destinam-se a ser executadas e não têm nenhum bloqueio por dependência de dispositivos removidos.",
          "user_disabled": "Estas regras foram desativadas por um administrador e nunca são ativadas automaticamente.",
          "needs_attention": "A recuperação já não é segura nem possível. Reveja e guarde um destino de substituição válido antes de ativar a regra.",
          "temporarily_suspended": "Estas regras estão ativadas, mas de momento não conseguem enviar nada. Cada uma indica o que está a aguardar."
        },
        "noPhone": "Ninguém seria avisado. Ative um telemóvel em Dispositivos ou edite a regra e escolha quem avisar."
      },
      "alertSentCount": "Alerta de teste aceite por {{count}} destinos.",
      "alertSentCount_one": "Alerta de teste aceite por {{count}} destino.",
      "testPartial": "Alerta de teste aceite por {{accepted}} destino(s); {{failed}} destino(s) falharam.",
      "testOutcomeUnknown": "O pedido de notificação expirou após o envio e pode ainda ter sido entregue.",
      "testNotSent": "Teste não enviado. Esta regra não consegue enviar alertas neste momento. Verifique se a regra e os Alertas de sensores estão ativados.",
      "testWouldNotFireNow": "Teste enviado. Um alerta real não dispararia agora por causa do horário ou do filtro de modos desta regra.",
      "deviceRules": {
        "help": "Regras criadas por dispositivos geridos, como um painel de alarme ESPHome. Edite-as aqui ou no dispositivo.",
        "status": "Estado",
        "empty": "Ainda não há regras de dispositivos. Os dispositivos geridos que criam as suas próprias regras de alerta listam-nas aqui."
      },
      "reactions": {
        "runs": "Executa: {{reactions}}"
      }
    },
    "devices": {
      "title": "Dispositivos",
      "mobileDevices": "Dispositivos móveis",
      "manualAddedDevices": "Dispositivos adicionados manualmente",
      "customEventTargets": "Destinos de eventos personalizados",
      "alarmInputs": "Entradas do alarme - Sensores binários",
      "alarmInputsTab": "Entradas do alarme",
      "actionTargets": {
        "title": "Ações do alarme",
        "description": "Ligue luzes, interruptores, botões, scripts, cenas, sirenes e outras entidades controláveis para que as Receitas possam reagir quando o alarme mudar de estado.",
        "sections": {
          "connected": "Dispositivos de ação ligados",
          "available": "Dispositivos de ação disponíveis",
          "manual": "Dispositivo de ação manual"
        },
        "actions": {
          "addAsActionDevice": "Adicionar como dispositivo de ação",
          "useInRecipes": "Usar nas Receitas",
          "addManualActionDevice": "Adicionar dispositivo de ação manual"
        }
      },
      "rfBridgeBinarySensors": "Sensores binários do RF-Bridge",
      "manualInput": "Entrada manual",
      "registeredTargets": "Destinos registados",
      "discoveredOutputEntities": "Entidades de saída detetadas",
      "eventEntities": "Entidades de eventos",
      "managedDevices": "Dispositivos geridos",
      "notes": {
        "mobileDevices": "Os destinos Android e iPhone são detetados a partir dos serviços notify mobile_app do Home Assistant. Abrir os Dispositivos ou as Notificações atualiza esta lista. A disponibilidade é apenas informativa.",
        "manualNotify": "Adicione serviços notify que não são detetados automaticamente. Use o nome do serviço tal como aparece no HA, por exemplo notify.mobile_app_phone ou mobile_app_phone.",
        "customEventTargets": "Os destinos de eventos personalizados podem ser selecionados em qualquer lugar onde se possa selecionar um telemóvel, mas o envio dispara um evento do Home Assistant em vez de uma notificação push.",
        "rfBridgeBinarySensors": "Estes sensores são geridos pelo RF Bridge e acompanhados automaticamente. Use Associar como entrada para adicionar uma associação de entidade para alterações de estado em tempo real.",
        "manualInput": "Adicione qualquer entidade HA como entrada do alarme - útil para entidades não detetadas automaticamente, sensores virtuais ou integrações personalizadas.",
        "registeredTargets": "Estes destinos estão disponíveis nas Ações do alarme e nos Horários. Adicione destinos personalizados para entidades não detetadas automaticamente.",
        "discoveredOutputs": "Luzes, interruptores e outras entidades controláveis detetados automaticamente.",
        "eventEntities": "As entidades de eventos disparam em ações físicas, como premir botões e tocar à campainha. O seu estado é sempre uma data/hora; qualquer mudança de estado significa que ocorreu um evento. Adicione-as abaixo como Origem de sensor para encaminhar os eventos para o circuito do alarme."
      },
      "empty": {
        "noMobileDevices": "Ainda não foram detetados dispositivos de notificação da app móvel.",
        "noManualDevices": "Não foram adicionados dispositivos de notificação manuais.",
        "noCustomEventTargets": "Não foram adicionados destinos de notificação por evento personalizado.",
        "noBinarySensors": "Não foram encontrados sensores binários compatíveis.",
        "noRegisteredTargets": "Ainda não há destinos registados. Registe entidades abaixo ou adicione personalizadas.",
        "noOutputEntities": "Não foram encontradas entidades de saída.",
        "noEventEntities": "Não foram encontradas entidades de evento pela deteção.",
        "noConnectedEventSources": "Ainda não há origens de eventos ligadas. Adicione uma da lista abaixo."
      },
      "actions": {
        "bindAsInput": "Associar como entrada",
        "scanning": "A procurar...",
        "refreshMobileDevices": "Detetar destinos de notificação",
        "manualNotifyDevice": "Dispositivo de notificação manual",
        "customEventTarget": "Destino de evento personalizado",
        "addAlarmInput": "Adicionar entrada de alarme",
        "customTarget": "Destino personalizado",
        "customEvent": "Evento personalizado",
        "registerAsTarget": "Registar como destino",
        "addAsSensorSource": "Adicionar como origem de sensor",
        "addCustomEventEntity": "Adicionar entidade de evento personalizado"
      },
      "labels": {
        "customEvent": "Evento personalizado",
        "registered": "Registado",
        "sensorSourceActive": "Origem de sensor ativa"
      },
      "intro": {
        "title": "Ligar dispositivos",
        "body": "Ligue entidades do Home Assistant ao RUBISE Home Alarm. Os Dispositivos ajudam a detetar e adicionar entidades; a gestão a longo prazo faz-se em Sensores, Receitas e Notificações."
      },
      "tabs": {
        "alarmSensors": "Sensores de alarme",
        "alarmActions": "Ações do alarme",
        "eventSources": "Origens de eventos",
        "notificationDevices": "Dispositivos de notificação",
        "lifecycle": "Ciclo de vida"
      },
      "alarmSensors": {
        "title": "Sensores de alarme",
        "description": "Ligue sensores binários do Home Assistant, como sensores de portas, janelas, movimento, fumo e fugas, para que possam disparar o alarme.",
        "recommendedDescription": "Os sensores binários externos do Home Assistant recomendados são normalmente os melhores candidatos para adicionar como sensores de alarme.",
        "rubiseEntitiesDescription": "Estes sensores binários são criados pelo RUBISE Home Alarm para visibilidade no Home Assistant. Normalmente já estão ligados através do seu sistema de origem e não precisam de ser adicionados de novo como sensores de alarme.",
        "sourceManagedDescription": "Estas entidades provêm de origens MQTT ou RF Bridge que o RUBISE Home Alarm já consegue gerir através dos separadores Sensores, Gestor MQTT ou RF Bridge. Ficam ocultas aqui por predefinição para evitar associações duplicadas.",
        "otherDescription": "Outros sensores binários podem ainda ser utilizáveis, mas a sua classe de dispositivo não é um dos tipos comuns de sensores de alarme. Verifique o estado da entidade antes de adicionar.",
        "manualDescription": "Adicione qualquer binary_sensor do Home Assistant como entrada do alarme, se não tiver sido detetado automaticamente. Use o ID da entidade exatamente como aparece no Home Assistant.",
        "sections": {
          "connected": "Sensores de alarme ligados",
          "recommended": "Sensores do Home Assistant recomendados",
          "rubiseEntities": "Entidades do RUBISE Home Alarm",
          "sourceManaged": "Sensores binários geridos pela origem",
          "mqttBinary": "Sensores binários MQTT",
          "rfBridgeBinary": "Sensores binários RF Bridge",
          "other": "Outros sensores binários",
          "manual": "Sensor de alarme manual"
        },
        "empty": {
          "noConnected": "Ainda não há sensores de alarme do Home Assistant ligados.",
          "noRecommended": "Não foram encontrados sensores binários externos recomendados.",
          "noOther": "Não foram encontrados outros sensores binários."
        },
        "actions": {
          "addAsAlarmSensor": "Adicionar como sensor de alarme",
          "manageInSensors": "Gerir em Sensores",
          "viewInSensors": "Ver em Sensores",
          "alreadyRepresented": "Já representado",
          "addManualAlarmSensor": "Adicionar sensor de alarme manual",
          "manageInMqttManager": "Gerir no Gestor MQTT",
          "manageInRfBridge": "Gerir no RF Bridge"
        },
        "typesHelp": "O que significam estes tipos?"
      },
      "eventSources": {
        "title": "Origens de eventos",
        "description": "Ligue entidades de eventos do Home Assistant, como botões, campainhas, comandos ou ações pontuais, para que os seus eventos possam ser convertidos em atividade de sensores de alarme.",
        "help": "As origens de eventos não se comportam como sensores normais de aberto/fechado. Disparam quando ocorre um evento e depois voltam a aguardar o evento seguinte.",
        "sections": {
          "connected": "Origens de eventos ligadas",
          "available": "Origens de eventos disponíveis",
          "manual": "Origem de eventos manual"
        },
        "actions": {
          "addEventSource": "Adicionar origem de eventos",
          "manageNormalization": "Gerir normalização",
          "addManualEventSource": "Adicionar origem de eventos manual"
        },
        "lastLabel": "último",
        "typesLabel": "tipos"
      },
      "notificationDevices": {
        "title": "Dispositivos de notificação",
        "description": "Gira os destinos da Companion App, das notificações push do navegador HTML5, das entidades de notificação, dos serviços antigos e das saídas de evento.",
        "help": "Detete os destinos de notificação no Home Assistant, reveja-os e ative-os no RUBISE. Os serviços manuais e as saídas de evento continuam disponíveis para integrações que não podem ser detetadas.",
        "sections": {
          "mobile": "Destinos de notificação detetados",
          "manual": "Serviços de notificação manuais",
          "customEvents": "Destinos de notificação por evento personalizado"
        },
        "actions": {
          "configureInNotifications": "Configurar em Notificações",
          "addManualNotifyService": "Adicionar serviço de notificação manual",
          "addCustomEventTarget": "Adicionar destino de evento personalizado",
          "removeFromRubise": "Remover do RUBISE",
          "restore": "Restaurar",
          "deletePermanently": "Eliminar definitivamente",
          "completeSetup": "Concluir configuração",
          "manage": "Gerir",
          "editEventTarget": "Editar evento"
        },
        "lifecycle": {
          "removedTitle": "Dispositivos removidos",
          "removedDescription": "Os destinos excluídos ficam guardados para que a deteção não os volte a adicionar. Estão desativados e desligados de todas as rotas do RUBISE.",
          "empty": "Não há dispositivos de notificação removidos.",
          "removedAt": "Removido: {{time}}",
          "stableId": "ID estável: {{id}}",
          "notAvailable": "Não disponível",
          "feedback": {
            "removed": "Dispositivo removido do RUBISE e {{count}} referências ativas foram desligadas. As rotas seguras ficaram guardadas para recuperação.",
            "removed_one": "Dispositivo removido do RUBISE e {{count}} referência ativa foi desligada. As rotas seguras ficaram guardadas para recuperação.",
            "restored": "Dispositivo restaurado e desativado. Foram recuperadas {{restored}} rotas seguras; {{conflicts}} conflitos e {{manual}} dependências manuais ainda requerem revisão.",
            "purged": "A configuração do dispositivo foi eliminada definitivamente. O histórico de envios continua disponível. As regras suspensas que dependiam dele requerem agora reparação manual.",
            "restoredStillOff": "O dispositivo foi restaurado, mas continua desativado, por isso ainda não recebe nada. Ative-o quando estiver pronto.",
            "turnOn": "Ativar"
          },
          "dialog": {
            "title": "Remover o dispositivo de notificação do RUBISE?",
            "detach": "O destino será desativado e desligado de todas as rotas de notificação do RUBISE.",
            "discovery": "A deteção vai memorizar a exclusão e não voltará a adicionar nem a ativar este destino.",
            "homeAssistant": "A entidade, o dispositivo, o serviço ou o registo de navegador HTML5 subjacente do Home Assistant não será eliminado.",
            "restore": "Pode restaurá-lo mais tarde, mas voltará desativado e sem rotas."
          },
          "purgeDialog": {
            "title": "Eliminar definitivamente este dispositivo removido?",
            "warning": "Isto elimina definitivamente a configuração do dispositivo RUBISE, as preferências guardadas e as substituições de modelos de mensagem específicas do dispositivo. Não pode ser restaurado.",
            "history": "O histórico de envios de notificações existente é preservado.",
            "homeAssistant": "A entidade, o dispositivo, o serviço ou o registo de navegador HTML5 subjacente do Home Assistant não é eliminado.",
            "suppression": "Nos destinos detetados pelo Home Assistant, o RUBISE mantém apenas uma marca de supressão oculta para que a deteção não volte a criar o dispositivo."
          },
          "preview": {
            "automatic": "Alterações de rotas sem riscos para as dependências",
            "manual": "Nova aprovação manual ou estado revogado definitivamente",
            "routeCount": "{{count}} associações de rotas seguras podem ser desligadas ou restauradas automaticamente.",
            "routeCount_one": "{{count}} associação de rota segura pode ser desligada ou restaurada automaticamente.",
            "sensorAlerts": "{{count}} regras de Alertas de sensores podem ser suspensas ou retomadas consoante os destinos ativados utilizáveis.",
            "sensorAlerts_one": "{{count}} regra de Alertas de sensores pode ser suspensa ou retomada consoante os destinos ativados utilizáveis.",
            "conflicts": "{{count}} rotas não podem ser restauradas automaticamente porque o respetivo proprietário foi editado ou eliminado.",
            "conflicts_one": "{{count}} rota não pode ser restaurada automaticamente porque o respetivo proprietário foi editado ou eliminado."
          },
          "restoreDialog": {
            "title": "Restaurar este dispositivo de notificação no RUBISE?",
            "manual": "A autoridade fidedigna sem PIN, a autoridade de Armar rápido e as ações de execução revogadas nunca são restauradas automaticamente.",
            "disabled": "O dispositivo volta desativado. As rotas podem ser recuperadas, mas o envio não será retomado até um administrador ativar o dispositivo."
          }
        },
        "html5": {
          "status": {
            "available": "Disponível",
            "entityMissing": "Entidade em falta",
            "disabled": "Desativado",
            "unknown": "Estado desconhecido",
            "subscriptionExpired": "Subscrição expirada",
            "registrationRemoved": "Registo removido",
            "replacementAvailable": "Substituição disponível",
            "temporarilyUnavailable": "Temporariamente indisponível",
            "pendingReload": "Recarregamento em curso"
          },
          "actions": {
            "sendTest": "Enviar teste",
            "repair": "Reparar",
            "recheck": "Verificar de novo",
            "addTarget": "Adicionar destino",
            "useReplacement": "Usar substituição",
            "reload": "Recarregar integração",
            "registrationReady": "Registei este navegador"
          },
          "repair": {
            "stepsTitle": "Passos de recuperação",
            "manualPath": "Caminho manual: {{path}}.",
            "chooseReplacement": "Escolher uma substituição",
            "title": "Reparar destino de push do navegador",
            "endpoint": "Endpoint HTML5 recém-detetado",
            "stepRegister": "Permita as notificações e registe de novo o push do navegador HTML5.",
            "stepOpen": "Abra o Home Assistant no navegador que deve receber as notificações.",
            "stepRecheck": "Volte aqui e selecione Verificar de novo. Se aparecer um novo endpoint, substitua abaixo o endpoint guardado.",
            "preserveReferences": "A substituição altera apenas o endpoint do Home Assistant. O ID estável do destino RUBISE e todas as referências existentes são preservados."
          },
          "candidates": {
            "available": "Disponíveis para adicionar",
            "title": "Novos registos de navegador",
            "description": "Estes endpoints HTML5 são visíveis no Home Assistant, mas não estão configurados no RUBISE. Reveja o nome do navegador antes de adicionar um; o RUBISE nunca adivinha a quem pertence pelo nome."
          },
          "lastFailure": "Última falha de envio: {{time}}",
          "feedback": {
            "rechecked": "Estado de funcionamento verificado de novo.",
            "reloaded": "HTML5 Push Notifications recarregadas e estado de funcionamento verificado de novo.",
            "reloadUnavailable": "O recarregamento automático não estava disponível. Abra {{path}}, recarregue-o e volte a verificar.",
            "testAccepted": "O Home Assistant aceitou o pedido de teste. Isto não prova que o navegador a tenha apresentado.",
            "testConfirmed": "O navegador confirmou a receção da notificação de teste.",
            "testUnconfirmed": "O fornecedor de push do Home Assistant aceitou o teste, mas o RUBISE não recebeu confirmação do navegador em 3 segundos. Verifique as permissões de notificações do navegador e do sistema operativo, os dados do site e o service worker, e o tratamento de HTTPS e WebSocket no proxy inverso.",
            "registrationReady": "Registo do navegador anotado. Recarregue as HTML5 Push Notifications e volte a verificar o novo endpoint.",
            "replaced": "Substituição guardada. Os grupos, regras e modelos existentes continuam a referir o mesmo destino RUBISE."
          },
          "reason": {
            "available": "O Home Assistant expõe atualmente este destino de push do navegador.",
            "entityMissing": "A entidade de notificação do Home Assistant guardada não está atualmente carregada.",
            "registrationRemoved": "O registo anterior do navegador já não existe no Home Assistant.",
            "disabled": "Esta entidade de notificação está desativada no registo de entidades do Home Assistant.",
            "unknown": "O RUBISE não conseguiu determinar o estado de funcionamento atual deste destino.",
            "pendingReload": "O RUBISE pediu ao Home Assistant que recarregasse as HTML5 Push Notifications e aguarda a reconciliação.",
            "temporarilyUnavailable": "O destino guardado está temporariamente indisponível. A sua configuração e as referências são preservadas.",
            "replacementAvailable": "Está disponível um novo registo de navegador por configurar. Reveja-o antes de substituir o endpoint guardado.",
            "subscriptionExpired": "A subscrição do navegador rejeitou um envio por estar expirada. Registe de novo o push do navegador e substitua este destino pelo novo endpoint."
          },
          "manualPath": "Definições > Dispositivos e serviços > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Pessoal",
            "notification_only": "Só notificações",
            "shared_alarm_interface": "Painel de alarme"
          },
          "configured": "configurado",
          "notConfigured": "não configurado",
          "summary": "{{profile}} · ações seguras: {{status}}",
          "configure": "Configurar no Gestor de credenciais"
        },
        "setup": {
          "assignedUser": "Utilizador RUBISE atribuído",
          "usageProfile": "Perfil de utilização do dispositivo",
          "pinFallback": "Permitir recurso ao PIN do RUBISE",
          "testSeverity": "Gravidade do teste",
          "sendTest": "Enviar teste",
          "browserPush": "Push do navegador",
          "unassigned": "Sem atribuição",
          "total": "Total de destinos",
          "delivery": "Receber alertas RUBISE neste dispositivo",
          "companionDevices": "Dispositivos da Companion App",
          "testTitle": "Testar destino de notificação",
          "otherServices": "Outros serviços de notificação",
          "companionSecurity": "Segurança da Companion pessoal",
          "secureApproval": "Permitir aprovação segura do dispositivo",
          "title": "Configurar destino de notificação",
          "noBrowserPush": "Não há destinos de push do navegador configurados.",
          "deliveryHelp": "Quando ativado, o RUBISE envia mensagens do alarme e do sistema para este dispositivo. Desativar pausa os alertas sem eliminar a configuração.",
          "securityHelp": "A aprovação de ações protegidas é sensível para a segurança e é guardada de imediato através do Gestor de credenciais, com verificações de administrador e do Bloqueio da configuração.",
          "effectiveMode": "Modo efetivo",
          "addTarget": "Adicionar destino",
          "transport": "Transporte",
          "useDeviceDefault": "Usar o predefinido do dispositivo",
          "readiness": "Estado da configuração",
          "overrideApplied": "Volume forçado aplicado",
          "receipt": "Estado da receção",
          "testConfirmed": "O destino confirmou a receção da notificação de teste.",
          "testAccepted": "O Home Assistant aceitou o teste. Verifique no destino se a notificação foi apresentada.",
          "testKind": "Tipo de teste",
          "testActionable": "Botões de ação",
          "testPlain": "Notificação simples",
          "testPlainHelp": "Testa o envio básico, sem botões de ação.",
          "testActionableHelp": "Envia um botão inofensivo Abrir RUBISE. Não arma, não desarma, não confirma nem encerra nada.",
          "testUnconfirmed": "O Home Assistant concluiu o pedido de envio, mas o RUBISE não recebeu confirmação do dispositivo. Verifique o registo de notificações da Companion App, as permissões e o diagnóstico de push.",
          "essentials": "Essencial",
          "appRegistration": "Registo da app",
          "appRegistrationHelp": "Escolha o registo pendente da RUBISE App que aparece no telemóvel que está a configurar.",
          "selectAppRegistration": "Escolha um registo da app",
          "appRegistrationRequired": "Escolha o registo pendente da RUBISE App para este destino de notificação.",
          "saveAndVerify": "Guardar e verificar",
          "appTitle": "Configurar a RUBISE App",
          "savingAndVerifying": "A guardar e a verificar…",
          "advancedSecurity": "Política de ações protegidas",
          "readinessNotChecked": "Guarde e verifique para testar este dispositivo.",
          "saveFailed": "Não foi possível guardar a configuração da Companion App.",
          "verifiedReady": "A configuração foi guardada e este dispositivo está pronto.",
          "advanced": "Definições avançadas de notificações e segurança",
          "verifiedAttention": "A configuração foi guardada, mas uma ou mais verificações requerem atenção.",
          "userRequired": "Escolha um utilizador RUBISE atribuído para os perfis de interface de alarme Pessoal ou Partilhado.",
          "deliveryReadinessHelp": "A verificação testa o envio e os requisitos do perfil de utilização selecionado.",
          "readinessHelp": "Todas as verificações têm de passar para que este dispositivo pessoal possa aprovar com segurança as ações protegidas do alarme.",
          "savedVerificationFailed": "A configuração foi guardada, mas não foi possível verificar o estado. Verifique a ligação e tente de novo a verificação.",
          "partialSave": "A segurança da Companion foi guardada, mas as definições de notificação não. O estado de segurança guardado foi atualizado; reveja o erro e guarde de novo.",
          "reviewStep": "Revisão",
          "previous": "Anterior",
          "next": "Seguinte",
          "identityStep": "Identidade",
          "alertsStep": "Alertas e segurança",
          "progressLabel": "Progresso da configuração do dispositivo",
          "staleConflict": "Esta configuração foi alterada noutro local enquanto a editava. O seu rascunho foi preservado. Reveja estes campos antes de guardar de novo: {{fields}}"
        },
        "status": {
          "ready": "Pronto",
          "setupRequired": "Configuração necessária",
          "needsAttention": "Requer atenção"
        },
        "summary": {
          "user": "Utilizador: {{user}}",
          "profile": "Perfil: {{profile}}",
          "delivery": "Envio: {{status}}",
          "secureActions": "Ações seguras: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registos da app",
          "description": "Gira as instalações da RUBISE App que se ligaram a esta instância do Home Assistant. A autoridade do registo é independente do envio para o destino de notificação.",
          "status": {
            "pending": "A aguardar configuração",
            "active": "Ativo",
            "signed_out": "Sessão terminada",
            "disabled": "Desativado",
            "revoked": "Revogado"
          },
          "select": "Selecionar {{name}}",
          "reportedName": "Nome do dispositivo comunicado: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Visto pela última vez: {{time}}",
          "stableId": "ID do registo: {{id}}",
          "assignedUser": "Utilizador atribuído: {{user}}",
          "linkedTarget": "Destino de notificação: {{target}}",
          "notLinked": "Não associado",
          "revokedAt": "Revogado: {{time}}",
          "manageTarget": "Gerir destino",
          "rename": "Mudar o nome",
          "enable": "Reativar",
          "disable": "Desativar",
          "revoke": "Revogar",
          "selected": "{{count}} registos pendentes selecionados",
          "selected_one": "{{count}} registo pendente selecionado",
          "revokeSelected": "Revogar selecionados",
          "empty": "Ainda não se ligou nenhum registo da RUBISE App.",
          "revokedTitle": "Avançado · Histórico de registos",
          "revokedDescription": "Os registos revogados ficam ocultos da lista principal de dispositivos e são eliminados automaticamente após o período de retenção configurado.",
          "noRevoked": "Não foi revogado nenhum registo.",
          "feedback": {
            "set_alias": "Nome do registo guardado.",
            "disable": "{{count}} registos desativados.",
            "disable_one": "{{count}} registo desativado.",
            "enable": "{{count}} registos reativados.",
            "enable_one": "{{count}} registo reativado.",
            "revoke": "{{count}} registos revogados e desassociados do RUBISE.",
            "revoke_one": "{{count}} registo revogado e desassociado do RUBISE.",
            "reject_takeover": "Pedido de mudança de conta rejeitado.",
            "approve_takeover": "Mudança de conta aprovada. O dispositivo tem de concluir de novo a configuração.",
            "deny_role_request": "Pedido de função recusado. A função aprovada existente mantém-se.",
            "approve_targetless_panel": "Painel de alarme aprovado. O envio de notificações continua sem associação.",
            "sos_button_on": "Botão SOS ativado para este telemóvel.",
            "sos_button_off": "Botão SOS desativado para este telemóvel."
          },
          "manageFailed": "Não foi possível guardar a alteração ao registo da app.",
          "noTarget": "O RUBISE ainda não conseguiu criar um destino de configuração para este registo da app. Mantenha a app ligada e tente de novo Concluir configuração.",
          "renameTitle": "Mudar o nome do registo da app",
          "selectTargetTitle": "Escolher destino de notificação",
          "revokeTitle": "Revogar {{count}} registos da app?",
          "revokeTitle_one": "Revogar {{count}} registo da app?",
          "alias": "Alcunha do administrador",
          "aliasHelp": "Este nome fica guardado apenas no RUBISE e não é substituído quando a app volta a ligar-se. Deixe vazio para usar o nome do dispositivo comunicado.",
          "selectTargetHelp": "Escolha o destino de notificação do Home Assistant para {{name}}.",
          "notificationTarget": "Destino de notificação",
          "revokeWarning": "A revogação é definitiva. O acesso ao RUBISE, as chaves registadas, as atribuições e as aprovações seguras pendentes dos registos selecionados serão removidos.",
          "haRegistrationRemains": "O RUBISE também remove do Home Assistant o dispositivo deste telemóvel e os respetivos sensores. Os dispositivos da Home Assistant Companion não são afetados.",
          "confirmRevoke": "Revogar registo",
          "ready": "Pronto",
          "setupRequired": "Configuração necessária",
          "offline": "Offline",
          "needsAttention": "Requer atenção",
          "advancedDiagnostics": "Diagnóstico avançado",
          "saveRetention": "Guardar definições de retenção",
          "haCleanup": "Limpar dispositivos de app no Home Assistant",
          "haCleanupHelp": "Remove os dispositivos e sensores que sessões antigas ou substituídas da app RUBISE deixaram no Home Assistant. Os dispositivos da Home Assistant Companion nunca são afetados.",
          "haCleanupConfirm": "Remover do Home Assistant {count} dispositivos de app RUBISE obsoletos? {names}",
          "haCleanupNone": "Não há dispositivos de app RUBISE obsoletos no Home Assistant.",
          "haCleanupDone": "Foram removidos {count} dispositivos de app RUBISE obsoletos do Home Assistant.",
          "signedOut": "Sessão terminada",
          "revocationReason": "Motivo: {{reason}}",
          "rejectTakeover": "Rejeitar pedido",
          "historyPage": "Página {{page}} de {{pages}}",
          "notificationReady": "Alertas RUBISE prontos",
          "registrationHistory": "Histórico de registos",
          "notificationPaused": "Alertas RUBISE em pausa",
          "approveTakeover": "Aprovar mudança de conta",
          "rejectTakeoverTitle": "Rejeitar esta mudança de conta?",
          "lastTrustedActivity": "Última atividade fidedigna: {{time}}",
          "approveTakeoverTitle": "Aprovar esta mudança de conta?",
          "revokedRetention": "Retenção de registos revogados (dias)",
          "inactiveExpiry": "Expiração de registos inativos (dias)",
          "rejectTakeoverWarning": "A conta que fez o pedido não receberá qualquer autoridade. O registo e a atribuição atuais mantêm-se inalterados.",
          "retentionConfirm": "{{count}} registos já excederam {{days}} dias de inatividade e serão revogados imediatamente. Aplicar esta expiração mais curta?",
          "retentionConfirm_one": "{{count}} registo já excedeu {{days}} dias de inatividade e será revogado imediatamente. Aplicar esta expiração mais curta?",
          "retentionHelp": "Os dispositivos pendentes, ativos e com sessão terminada são revogados após 1–365 dias de inatividade. Os dispositivos desativados estão isentos. Os detalhes revogados são mantidos durante 7–365 dias.",
          "approveTakeoverWarning": "A atribuição anterior e todas as chaves operacionais do dispositivo serão removidas. A nova conta do Home Assistant tem de concluir a configuração antes de receber qualquer autoridade no RUBISE.",
          "orphanedTransport": "Não foi possível eliminar automaticamente o transporte da aplicação móvel do Home Assistant que foi substituído. Não tem autoridade no RUBISE; remova a entrada do dispositivo antigo no Home Assistant durante a manutenção.",
          "takeoverPending": "Este dispositivo verificou, em {{time}}, uma nova ligação de um utilizador do Home Assistant diferente. Não foi transferida nenhuma autoridade. Reveja a conta e revogue este registo se a alteração não for esperada.",
          "denyRoleRequest": "Recusar pedido de função",
          "effectiveRole": "Função aprovada: {{role}}",
          "approveWithoutNotifications": "Aprovar sem notificações",
          "roleRequestPending": "Função pedida: {{role}}. Os controlos do alarme ficam em pausa até este pedido ser resolvido na configuração do dispositivo.",
          "denyRoleConfirm": "Recusar o pedido de {{role}}? A função aprovada atual e o registo do dispositivo serão mantidos.",
          "disabled": "Desativado",
          "manageRegistration": "Gerir registo",
          "sosButton": {
            "title": "Botão SOS",
            "confirm": "Este telemóvel vai mostrar um botão SOS. Premir sem soltar desencadeia uma emergência. Não é necessário PIN.",
            "limit": "Nesta versão, apenas para telemóveis pessoais.",
            "hiddenUntilOn": "Enquanto o SOS estiver desativado, o botão fica oculto."
          },
          "notifyNameConflict": "Este registo do RUBISE e outra app no mesmo telemóvel, normalmente a Home Assistant Companion, partilham o nome de notificação {{service}} do Home Assistant. As automatizações que o usam podem chegar à app errada. Revogue este registo se a app RUBISE já não estiver instalada, ou abra a app RUBISE para que se registe com o seu próprio nome.",
          "replacedTargetOff": "Este telemóvel tinha assumido as notificações de {{name}}, que continua sem receber alertas.",
          "bringBackReplaced": "Repor {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "O dispositivo está ativo",
            "help": "Restaure este dispositivo se tiver sido removido do RUBISE."
          },
          "target_available": {
            "label": "O Home Assistant consegue alcançar a app",
            "help": "Abra a app e verifique o registo de notificações no Home Assistant e as permissões."
          },
          "user_assigned": {
            "label": "Está atribuído um utilizador RUBISE",
            "help": "Escolha a pessoa a quem pertence ou que usa este dispositivo."
          },
          "personal_profile": {
            "label": "O perfil Pessoal está selecionado",
            "help": "A aprovação segura do dispositivo exige o perfil Pessoal."
          },
          "target_enabled": {
            "label": "Os alertas RUBISE estão ativados",
            "help": "Ative Receber alertas RUBISE neste dispositivo e guarde de novo."
          },
          "secure_action_enabled": {
            "label": "A aprovação segura do dispositivo está ativada",
            "help": "Ative a aprovação segura do dispositivo para as ações protegidas do alarme."
          },
          "capability_supported": {
            "label": "As ações autenticadas são suportadas",
            "help": "Atualize ou registe de novo a app RUBISE para que o Home Assistant indique o suporte de ações autenticadas."
          },
          "restore_reconciled": {
            "label": "O estado de segurança restaurado está reconciliado",
            "help": "Depois de restaurar uma cópia de segurança, reveja e guarde a atribuição do dispositivo."
          },
          "user_access": {
            "label": "O utilizador tem acesso aos alarmes",
            "help": "Reveja o horário de acesso e as permissões do utilizador."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Porta / portão",
          "description": "Indica se um sensor de contacto de porta, portão ou semelhante está aberto ou fechado. Normalmente dispara o alarme quando abre."
        },
        "window": {
          "label": "Janela",
          "description": "Indica se um sensor de contacto de janela está aberto ou fechado. Normalmente dispara o alarme quando abre."
        },
        "opening": {
          "label": "Abertura",
          "description": "Indica se uma porta, janela, alçapão ou abertura semelhante está aberta ou fechada."
        },
        "motion": {
          "label": "Movimento",
          "description": "Indica movimento. Normalmente dispara o alarme quando o movimento fica ativo."
        },
        "occupancy": {
          "label": "Ocupação",
          "description": "Indica presença ou ocupação. Normalmente dispara o alarme quando a presença fica ativa."
        },
        "vibration": {
          "label": "Vibração",
          "description": "Indica abanões, adulteração, impacto ou movimento num objeto protegido."
        },
        "smoke": {
          "label": "Fumo",
          "description": "Indica a deteção de fumo. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "moisture": {
          "label": "Humidade / fuga de água",
          "description": "Indica a deteção de água ou humidade. Normalmente usado para alertas de segurança ou reações de automatização."
        },
        "gas": {
          "label": "Gás",
          "description": "Indica a deteção de gás perigoso. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "carbonMonoxide": {
          "label": "Monóxido de carbono",
          "description": "Indica a deteção de monóxido de carbono. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "tamper": {
          "label": "Antissabotagem",
          "description": "Indica que um sensor ou dispositivo pode ter sido aberto, movido ou sabotado."
        },
        "battery": {
          "label": "Bateria",
          "description": "Indica bateria fraca. Normalmente útil para notificações de manutenção, não como disparador de alarme de intrusão."
        },
        "unknown": {
          "label": "Desconhecido",
          "description": "A entidade não expõe uma classe de dispositivo reconhecida. Pode adicioná-la manualmente, mas verifique qual o estado que deve contar como ativo."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Luz",
          "description": "Pode ser ligada e desligada e pode suportar brilho, cor ou efeitos."
        },
        "switch": {
          "label": "Interruptor",
          "description": "Dispositivo simples de ligar/desligar, como um relé de sirene, uma ficha ou um interruptor de corrente."
        },
        "button": {
          "label": "Botão",
          "description": "Ação momentânea, como reiniciar, pulsar, testar ou disparar. Os botões não ficam ligados nem desligados."
        },
        "script": {
          "label": "Script",
          "description": "Executa um script do Home Assistant. Útil para reações complexas do alarme."
        },
        "scene": {
          "label": "Cena",
          "description": "Ativa uma cena guardada do Home Assistant."
        },
        "siren": {
          "label": "Sirene",
          "description": "Controla uma entidade de sirene, se existir. Útil para reações disparadas pelo alarme."
        },
        "select": {
          "label": "Seleção",
          "description": "Entidade controlável avançada com opções selecionáveis. Use-a apenas se compreender o comportamento do dispositivo."
        },
        "number": {
          "label": "Número",
          "description": "Entidade controlável avançada com valores numéricos. Use-a apenas se compreender o comportamento do dispositivo."
        }
      },
      "badges": {
        "connected": "Ligado",
        "available": "Disponível",
        "unavailable": "Indisponível",
        "unknown": "Desconhecido",
        "rubiseEntity": "Entidade RUBISE",
        "sourceManaged": "Origem gerida",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge integrado",
        "externalRfBridge": "RF Bridge externo",
        "autoDiscovered": "Automático"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Sensores binários do RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Sensores binários expostos pelo RF Bridge integrado. Só são mostrados quando a exposição de sensores binários do RF Bridge está ativada."
      },
      "sourceManaged": {
        "title": "Sensores binários geridos pela origem",
        "description": "Estas entidades são geradas ou geridas por origens do RUBISE Home Alarm, como o MQTT ou o RF Bridge. Ficam aqui ocultas por omissão para evitar associações duplicadas.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge externo",
          "haEntity": "Entidade HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Desconhecido"
        },
        "actions": {
          "manageMqtt": "Gerir no Gestor MQTT",
          "manageRfBridge": "Gerir no RF Bridge",
          "manageSensors": "Gerir em Sensores",
          "internalSource": "Origem interna",
          "unknownSource": "Origem desconhecida"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Eliminar definitivamente esta entidade removida do RUBISE?",
        "homeAssistantUnchanged": "A entidade ou o dispositivo subjacente do Home Assistant não é eliminado.",
        "purgedFeedback": "A entidade removida foi eliminada definitivamente do armazenamento do RUBISE. Pode ser detetada de novo se ainda existir no Home Assistant.",
        "excludeWarning": "Remover esta entidade do RUBISE? As ligações ativas do RUBISE serão desligadas e a entidade ficará disponível em Dispositivos removidos para restauro.",
        "purgeWarning": "Isto elimina a exclusão guardada e não pode ser anulado. Se a entidade ainda existir no Home Assistant, a deteção pode voltar a oferecê-la como novo candidato.",
        "excludedFeedback": "A entidade foi removida do RUBISE. Foram desligadas {{count}} ligações ativas.",
        "excludedFeedback_one": "A entidade foi removida do RUBISE. Foi desligada {{count}} ligação ativa.",
        "restoredFeedback": "A entidade foi restaurada para a deteção. Reveja-a e volte a ativá-la antes de poder disparar rotas do alarme."
      },
      "lifecycle": {
        "sosUse": "Fontes de ativação de SOS que usam este sensor: {{count}}. Não podem iniciar um SOS enquanto estiver removido, e a eliminação definitiva apaga-as.",
        "recoveryUnavailable": "Faltam as definições guardadas deste item, pelo que não pode ser restaurado. Escolha “{{purge}}”, depois “{{forget}}” em “{{suppressed}}”, e adicione-o novamente.",
        "views": {
          "active": "Ativos",
          "suppressed": "Suprimidos",
          "needs_attention": "Requerem atenção",
          "excluded": "Excluídos"
        },
        "types": {
          "action_target": "Ação do alarme",
          "notification_target": "Destino de notificação",
          "alarm_sensor": "Sensor de alarme",
          "event_source": "Origem de eventos",
          "credential_reader": "Leitor de credenciais"
        },
        "actions": {
          "enable": "Ativar",
          "disable": "Desativar",
          "restore": "Restaurar",
          "forget": "Esquecer",
          "exclude": "Excluir",
          "purge": "Eliminar definitivamente"
        },
        "selectResource": "Selecionar {{name}}",
        "selected": "{{count}} selecionados",
        "selected_one": "{{count}} selecionado",
        "viewsLabel": "Vistas do ciclo de vida",
        "title": "Centro do ciclo de vida",
        "previewTitle": "Rever alterações do ciclo de vida",
        "empty": "Nenhum recurso corresponde a esta vista do ciclo de vida.",
        "confirm": {
          "enable": "A utilização em execução é retomada. As dependências inalteradas só são retomadas quando todos os recursos necessários estiverem ativos e ativados.",
          "disable": "A utilização em execução fica em pausa, mas as dependências guardadas permanecem associadas.",
          "forget": "O registo de supressão é eliminado de forma permanente. A deteção pode voltar a oferecer este recurso.",
          "restore": "O recurso é restaurado desativado. As regras que dependem dele permanecem suspensas até premir Ativar. As relações seguras inalteradas são restauradas agora; a autoridade de segurança continua a exigir aprovação manual.",
          "purge": "A configuração e os dados de recuperação são removidos de forma permanente. Permanece um registo mínimo, para que a deteção não possa recriar o recurso.",
          "exclude": "O recurso será desativado, desligado da utilização em direto e suprimido da deteção. As relações seguras são mantidas para uma restauração com verificação de conflitos."
        },
        "previewDescription": "Reveja {{action}} para {{count}} recursos. O lote inteiro tem êxito ou nenhuma alteração é guardada.",
        "previewDescription_one": "Reveja {{action}} para {{count}} recurso. O lote inteiro tem êxito ou nenhuma alteração é guardada.",
        "description": "Gira num só local os recursos gerais do RUBISE. Os recursos do Gestor ESPHome e do RF Bridge permanecem nos seus próprios painéis.",
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplicação Companion",
          "mobile_app": "Aplicação móvel",
          "ha_entity": "Entidade do Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Etiqueta do Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Câmara"
        },
        "availability": {
          "unknown": "Estado desconhecido",
          "runtime": "Execução",
          "available": "Disponível",
          "unavailable": "Indisponível"
        }
      },
      "dialogs": {
        "activeStates": "Estados ativos (separados por vírgulas)",
        "activeStatesHelp": "Predefinição: on",
        "addAlarmInput": "Adicionar entrada do alarme",
        "addCustomEvent": "Adicionar evento personalizado",
        "addCustomTarget": "Adicionar destino personalizado",
        "addEvent": "Adicionar evento",
        "addSensorSource": "Adicionar como origem de sensor",
        "addTarget": "Adicionar destino",
        "bind": "Associar",
        "bindHeading": "Associar — {{name}}",
        "createNewSensor": "Criar novo sensor",
        "customEventIntro": "Os eventos personalizados aparecem no construtor de ações das Receitas e são disparados através do barramento de eventos do Home Assistant. Use-os quando quiser acionar as suas próprias automatizações em vez de controlar diretamente os dispositivos.",
        "customEventNameHelp": "Nome legível apresentado no seletor de ações das Receitas",
        "customEventTypeHelp": "O texto do tipo de evento do Home Assistant a disparar",
        "customEventTypes": "Tipos personalizados (separados por vírgulas, opcional)",
        "customTargetEntityHelp": "O ID completo da entidade do dispositivo no Home Assistant",
        "customTargetNameHelp": "Por omissão, o nome amigável da entidade ou o ID da entidade",
        "displayNameHelp": "Por predefinição, uma versão legível do nome do serviço",
        "displayNameOptional": "Nome apresentado (opcional)",
        "displayNamePickerHelp": "Mostrado nos seletores de destinos de notificação",
        "enableTargetNow": "Ativar agora como destino de notificação",
        "entityFound": "Encontrada: {{name}} — estado: {{state}}",
        "entityFoundName": "Encontrada: {{name}}",
        "entityId": "ID da entidade",
        "entityIdHelp": "ID completo da entidade do Home Assistant a usar como disparo de entrada do alarme",
        "entityLabel": "Entidade",
        "entityNotFound": "Não encontrada no Home Assistant — será guardada na mesma.",
        "eventType": "Tipo de evento",
        "eventTypeHelp": "O tipo de evento do Home Assistant a disparar quando este destino recebe uma notificação",
        "eventTypesFilter": "Filtro de tipos de evento (opcional — se nenhum for selecionado, todos os eventos acionam)",
        "label": "Nome",
        "linkExistingSensor": "Associar a um sensor existente",
        "missingEventType": "tipo de evento em falta",
        "notifyEntityHelp": "Selecione ou introduza uma entidade notify do Home Assistant. Os destinos de Push do navegador usam callbacks HTML5 quando disponíveis.",
        "notifyService": "Serviço notify",
        "notifyServiceHelp": "Use o nome do serviço notify do Home Assistant. O prefixo notify. é opcional.",
        "outputModes": {
          "notificationMirror": "Espelhar todas as notificações correspondentes",
          "routedTarget": "Destino encaminhado"
        },
        "payloadPresets": {
          "compact": "Compacto",
          "custom_fields": "Campos personalizados",
          "custom_payload": "Payload personalizado",
          "full_safe": "Completo seguro",
          "standard": "Padrão"
        },
        "payloadProfiles": {
          "basicMessage": "Mensagem simples",
          "customData": "Dados personalizados",
          "mobileApp": "Compatibilidade com a aplicação móvel",
          "titleMessage": "Título + mensagem"
        },
        "selectSensor": "Selecionar sensor",
        "sensorIdExtHelp": "Tem de terminar em _ext para sensores associados a entidades",
        "sensorIdPatternHelp": "Tem de corresponder a [a-z0-9_]+; recomenda-se terminar em _ext",
        "staticEventData": "JSON dos dados estáticos do evento",
        "staticEventDataHelp": "Objeto opcional unido ao evento do Home Assistant disparado. Exemplo: {\"route\":\"security\"}",
        "targetExists": "Este destino já existe. Guardar atualizará o respetivo nome e estado de ativação.",
        "targetSensor": "Sensor de destino"
      },
      "errors": {
        "eventTypeFormat": "O tipo de evento só pode conter letras, números e sublinhados",
        "alreadyRegistered": "Este destino já está registado",
        "bindingFailed": "A associação do sensor falhou",
        "entityIdRequired": "O ID da entidade é obrigatório",
        "eventTypeRequired": "O tipo de evento é obrigatório",
        "lifecycleFailed": "A alteração do ciclo de vida do dispositivo de notificação falhou",
        "notifyEntityRequired": "A entidade de notificação é obrigatória",
        "notifyServiceRequired": "O serviço de notificação é obrigatório",
        "selectExistingSensor": "Selecione um sensor existente",
        "sensorIdExists": "O ID do sensor já existe",
        "sensorIdFormat": "O ID do sensor tem de corresponder a [a-z0-9_]+",
        "sensorIdRequired": "O ID do sensor é obrigatório",
        "sensorNameRequired": "O nome do sensor é obrigatório",
        "sensorNotFound": "Sensor não encontrado"
      }
    },
    "recipes": {
      "title": "Receitas",
      "alarmReactions": "Reações do alarme",
      "inputAdapters": "Adaptadores de entrada",
      "vacationSchedules": "Horários de férias",
      "addAlarmAction": "Adicionar ação do alarme",
      "editAlarmAction": "Editar ação do alarme",
      "addSchedule": "Adicionar horário",
      "editSchedule": "Editar horário",
      "noAlarmActions": "Não há ações do alarme configuradas.",
      "noSchedules": "Não há horários configurados.",
      "noActions": "Sem ações",
      "test": "Testar",
      "testing": "A testar...",
      "fired": "Disparado!",
      "vacation": {
        "title": "Horários de férias",
        "haTime": "Hora do HA",
        "schedulerStatus": "Agendador",
        "schedulerActive": "ativos",
        "schedulerDisabled": "desativados",
        "registeredSchedules": "horários registados",
        "invalidSchedulesWarning": "{{count}} horários inválidos não estão registados.",
        "invalidSchedulesWarning_one": "{{count}} horário inválido não está registado.",
        "addSchedule": "Adicionar horário de férias",
        "editSchedule": "Editar horário",
        "empty": {
          "title": "Ainda não há horários de férias.",
          "description": "Crie um horário simples para ligar luzes ou interruptores enquanto está ausente."
        },
        "name": "Nome do horário",
        "enabled": "Ativado",
        "manualOn": "Ligado manualmente",
        "manualOnHelp": "Modo de férias manual para este horário. Não desativa a execução programada.",
        "days": "Dias",
        "everyDay": "Todos os dias",
        "startTime": "Hora de início",
        "endTime": "Hora de fim",
        "startAction": "Ação de início",
        "endActionHelp": "As ações de fim só são executadas quando o horário tem uma ação de fim explícita.",
        "test": "Testar",
        "nextRun": "Seguinte",
        "nextRunNone": "Sem próxima execução",
        "lastRun": "Última",
        "neverRun": "Nunca executado",
        "lastResult": "Último resultado",
        "errors": {
          "scheduleFailed": "O horário falhou."
        },
        "validation": {
          "nameRequired": "O nome do horário é obrigatório",
          "daysRequired": "Selecione pelo menos um dia",
          "invalidTime": "Introduza uma hora válida",
          "actionRequired": "Escolha um destino de ação e um serviço"
        },
        "requireVacationMode": "Exigir o modo Férias",
        "requireVacationModeHelp": "Quando ativado, este horário só é executado enquanto o alarme está armado (férias).",
        "status": {
          "disabled": "Desativado",
          "invalid": "Inválido",
          "no_action": "Sem ação",
          "scheduled": "Programado",
          "completed": "Concluído"
        },
        "scope": "Âmbito",
        "manualSimulation": {
          "label": "Simulação manual de férias",
          "description": "Liga este horário de imediato para simulação manual de presença ou teste. As horas programadas de início e de fim continuam a funcionar normalmente.",
          "badge": "Simulação manual",
          "help": "Executa este horário de férias como se estivesse ativo neste momento. Útil para simulação de presença ou teste. As horas programadas de início e de fim continuam a funcionar normalmente.",
          "on": "Simulação manual ligada",
          "off": "Simulação manual desligada"
        },
        "onlyVacationMode": {
          "label": "Executar apenas no modo Férias",
          "description": "Quando ativado, este horário só é executado enquanto o alarme está armado (férias). Desative-o se quiser que a mesma rotina de presença seja executada mesmo quando o modo Férias não está ativo.",
          "badge": "Só no modo Férias"
        },
        "startActions": "Ações de início",
        "endActions": "Ações de fim",
        "actionsHelp": "As ações de início são executadas à hora de início. As ações de fim só são executadas quando está configurada uma hora de fim.",
        "endActionsHelp": "As ações de fim são executadas à hora de fim. Deixe vazio para que o RUBISE derive ações inversas seguras, quando possível.",
        "enabledHelp": "Permite que este horário de férias seja executado à hora programada.",
        "enabledBadge": "Ativado",
        "disabledBadge": "Desativado",
        "controls": "Controlos",
        "scheduleControls": "Controlos do horário",
        "scopeAndControl": "Âmbito e controlo",
        "browserTime": "Hora do navegador",
        "timezoneMismatch": "Os fusos horários são diferentes — as horas dos horários são interpretadas na hora do Home Assistant."
      },
      "manualOn": "LIGADO manual",
      "fields": {
        "label": "Nome",
        "triggerWhenAlarmStateIs": "Disparar quando o estado do alarme for:",
        "offTime": "Hora de desligar",
        "activeDays": "Dias ativos",
        "onlyVacationMode": "Só ativo no modo Férias",
        "manualOverrideActive": "Substituição manual ativa",
        "manualOverrideHelp": "Força as ações de ligar a disparar de imediato, independentemente do estado do alarme. Útil para testes.",
        "onTimeActions": "Ações da hora de ligar (a hora de desligar inverte turn_on -> turn_off automaticamente):",
        "triggerWhenSensorAlertFires": "Quando um Alerta de sensor dispara:"
      },
      "description": "As receitas executam ações simples quando o alarme muda de estado ou quando é atingido um horário. Podem controlar luzes, interruptores, cenas e scripts, ou emitir eventos de compatibilidade. As receitas não substituem as automatizações do Home Assistant; oferecem atalhos comuns centrados no alarme.",
      "tabs": {
        "alarmReactions": "Reações do alarme",
        "actionSchedules": "Horários de ações",
        "vacationSchedules": "Horários de férias",
        "alarmScheduler": "Agendador do alarme",
        "smartArmTriggers": "Disparadores de armar inteligente",
        "tags": "Etiquetas"
      },
      "help": {
        "alarmReactions": "Executa ações quando o alarme entra num estado selecionado, como disparado, armado (ausente) ou desarmado, ou quando uma regra de Alerta de sensor associada dispara.",
        "actionSchedules": "Executa ações a uma hora fixa. Pode opcionalmente limitar o horário a um modo de alarme.",
        "vacationSchedules": "Executa ações que simulam presença enquanto está ausente ou enquanto o modo Férias está ativo.",
        "alarmScheduler": "Arma o alarme automaticamente a horas fixas. O desarme programado é opcional e deve ser usado com cuidado.",
        "smartArmTriggers": "Permite que sensores selecionados peçam o armar através do circuito normal do alarme. O armar inteligente só pode armar; nunca desarma o alarme."
      },
      "actions": {
        "title": "Ações",
        "add": "Adicionar ação",
        "addReaction": "Adicionar reação",
        "deviceAction": "Ação de dispositivo",
        "deviceActionHelp": "Controle uma entidade conhecida do Home Assistant que o RUBISE consegue tratar diretamente, como uma luz, interruptor, cena, script ou auxiliar.",
        "customEvent": "Evento personalizado",
        "customEventHelp": "O evento personalizado dispara um evento do Home Assistant, por compatibilidade com automatizações ou integrações que o RUBISE não controla diretamente.",
        "editorHelp": "Escolha um destino registado, se disponível. Use o ID de entidade manual apenas se o destino não estiver listado.",
        "eventType": "Tipo de evento",
        "eventData": "JSON dos dados do evento",
        "eventDataHelp": "Use JSON válido. Use {} se não forem precisos dados.",
        "customEvents": "Eventos personalizados",
        "noTargets": "Ainda não há destinos registados. Abra Dispositivos e registe um destino, ou introduza manualmente um ID de entidade.",
        "entityId": "ID da entidade",
        "state": "Estado",
        "entityNotFound": "Entidade não encontrada no Home Assistant",
        "selectAction": "Selecionar ação...",
        "service": "Serviço, por exemplo turn_on",
        "types": {
          "device": "Ação de dispositivo",
          "homeAssistantService": "Serviço do Home Assistant",
          "sceneScript": "Cena ou script",
          "customEvent": "Evento personalizado"
        },
        "helpers": {
          "device": "Controle uma entidade conhecida do Home Assistant que o RUBISE consegue tratar diretamente, como uma luz, interruptor, cena, script ou auxiliar.",
          "homeAssistantService": "Chame um serviço do Home Assistant, como light.turn_on, switch.turn_off ou script.turn_on.",
          "sceneScript": "Ative uma cena ou execute um script.",
          "customEvent": "Dispare um evento do Home Assistant, por compatibilidade com outras automatizações ou integrações.",
          "eventData": "Os dados do evento têm de ser JSON válido. Use {} se não forem precisos dados.",
          "serviceData": "Dados opcionais do serviço do Home Assistant em JSON. Use {} se não forem precisos dados."
        },
        "editor": {
          "type": "Tipo de ação",
          "chooseRegisteredTarget": "Escolher destino registado",
          "manualEntityHelp": "Use isto apenas se o destino não estiver listado.",
          "noTargets": "Não foram encontrados destinos registados. Introduza manualmente um ID de entidade do Home Assistant.",
          "serviceName": "Nome do serviço",
          "serviceData": "JSON dos dados do serviço",
          "addSuccessAction": "Adicionar ação de sucesso",
          "addReactionAction": "Adicionar ação de reação",
          "addScheduledAction": "Adicionar ação programada",
          "addStartAction": "Adicionar ação de início",
          "addEndAction": "Adicionar ação de fim",
          "target": "Destino",
          "manualEntityId": "ID de entidade manual",
          "remove": "Remover ação"
        },
        "validation": {
          "invalidJson": "Os dados do evento têm de ser JSON válido. Use {} se não forem precisos dados."
        },
        "compatibilityAcknowledge": "Compreendo que esta ação de compatibilidade pode operar a entidade do Home Assistant selecionada.",
        "compatibilityWarning": "As chamadas de serviço manuais avançadas contornam o editor de ações registadas. O RUBISE continua a validar o domínio, o serviço, a entidade e os dados no momento da execução.",
        "devicesGroup": "Dispositivos",
        "eventOptionPrefix": "[Evento] {{name}}"
      },
      "dialogs": {
        "addReaction": "Adicionar reação do alarme",
        "editReaction": "Editar reação do alarme",
        "reactionSubtitle": "Envia uma ação do Home Assistant quando ocorrem os estados do alarme selecionados ou dispara um Alerta de sensor associado.",
        "triggerHelp": "Escolha os estados do alarme que executarão esta reação. Exemplo: Disparado liga as luzes quando o alarme dispara.",
        "actionScheduleSubtitle": "Executa ações a uma hora fixa. Pode opcionalmente limitar o horário a um modo de alarme.",
        "vacationSubtitle": "Executa ações que simulam presença enquanto está ausente ou enquanto o modo Férias está ativo.",
        "alarmScheduleSubtitle": "Pede o armar ou, opcionalmente, o desarmar do alarme através do circuito normal do alarme.",
        "overnightHelp": "São suportados intervalos noturnos. Por exemplo, das 22:00 às 06:00 começa no dia selecionado e continua pela manhã seguinte.",
        "sensorAlertTriggerHelp": "Escolha as regras de Alerta de sensor que executam esta reação quando disparam, mesmo que nenhum telemóvel receba o alerta. Use estados do alarme, regras de Alerta de sensor, ou ambos.",
        "noSensorAlertRules": "Ainda não há regras de Alerta de sensor. Adicione uma no separador Alertas de sensores."
      },
      "validation": {
        "nameRequired": "O nome é obrigatório",
        "daysRequired": "Selecione pelo menos um dia",
        "invalidTime": "Introduza uma hora válida",
        "invalidJson": "Os dados do evento têm de ser JSON válido. Use {} se não forem precisos dados.",
        "triggerRequired": "Selecione pelo menos um estado do alarme ou uma regra de Alerta de sensor"
      },
      "modeFilters": {
        "always": "Sempre",
        "disarmed": "Só quando desarmado",
        "armedHome": "Só quando armado (casa)",
        "armedAway": "Só quando armado (ausente)",
        "armedNight": "Só quando armado (noite)",
        "armedVacation": "Só quando armado (férias)",
        "armedCustomBypass": "Só quando armado (exclusão personalizada)"
      },
      "actionSchedules": {
        "add": "Adicionar horário de ações",
        "edit": "Editar horário de ações",
        "modeFilter": "Limite de modo do alarme",
        "empty": {
          "title": "Ainda não há horários de ações.",
          "description": "Adicione um horário para executar ações simples do Home Assistant a uma hora fixa."
        },
        "startActions": "Ações de início",
        "endActions": "Ações de fim",
        "regenerateEndActions": "Regenerar ações de fim",
        "regenerateConfirm": "Substituir as ações de fim atuais por inversos seguros derivados das ações de início?",
        "endActionsHelp": "As ações de fim são executadas à hora de fim, pela ordem apresentada. São guardadas independentemente da fase de início."
      },
      "scheduler": {
        "add": "Adicionar horário do alarme",
        "edit": "Editar horário do alarme",
        "alarmAction": "Ação do alarme",
        "time": "Hora",
        "timezone": "Fuso horário",
        "allowDisarm": "Permitir que este horário desarme o alarme",
        "allowDisarmHelp": "O desarme programado pode reduzir a segurança. Ative-o apenas para rotinas de confiança.",
        "disarmWarning": "O desarme programado pode reduzir a segurança. Use-o apenas para rotinas de confiança.",
        "disarmBadge": "Desarme programado",
        "successActions": "Ações após sucesso",
        "successActionsHelp": "Ações opcionais a executar apenas depois de a ação programada do alarme ter êxito.",
        "empty": {
          "title": "Ainda não há horários do alarme.",
          "description": "Adicione um horário para armar o alarme automaticamente."
        },
        "actions": {
          "armHome": "Armar (casa)",
          "armAway": "Armar (ausente)",
          "armNight": "Armar (noite)",
          "armVacation": "Armar (férias)",
          "armCustomBypass": "Armar (personalizado)",
          "disarm": "Desarmar"
        },
        "pinPolicies": {
          "backend": "Usar as definições do alarme",
          "always": "Exigir sempre PIN",
          "never": "Sem PIN, apenas se o backend o permitir"
        },
        "validation": {
          "disarmRequiresConfirmation": "Ative a confirmação de desarme programado antes de guardar um horário de desarme."
        },
        "approved": "Aprovado",
        "approvalRequired": "Aprovação necessária",
        "reviewApprove": "Rever e aprovar",
        "approvalConfirm": "Aprovar este horário exato? Alterações posteriores à ação, hora, recorrência ou ações de sucesso revogarão a aprovação. A hora segue automaticamente o Home Assistant.",
        "scopedApprovalHelp": "Guardar alterações revoga qualquer aprovação anterior. Um administrador tem de rever e aprovar esta definição exata de ação, hora, recorrência e ações de sucesso antes de poder ser ativada. A hora do horário segue automaticamente o Home Assistant."
      },
      "reactions": {
        "add": "Adicionar reação",
        "edit": "Editar reação",
        "sensorAlertBadge": "Alerta de sensor: {{name}}",
        "ruleRemoved": "Regra removida"
      },
      "schedules": {
        "addActionSchedule": "Adicionar horário de ações",
        "addVacationSchedule": "Adicionar horário de férias"
      },
      "smartArm": {
        "add": "Adicionar disparador de armar inteligente",
        "enableFeature": "Ativar disparadores de armar inteligente",
        "globalStatus": "Armar inteligente",
        "enabled": "Ativado",
        "disabled": "Desativado",
        "invalid": "Inválido",
        "rulesConfigured": "regras configuradas",
        "conditions": "Condições",
        "cooldown": "Intervalo de {{seconds}} s",
        "oncePerWindow": "Uma vez por janela do horário",
        "delay": "atraso pendente",
        "lastResult": "Último resultado",
        "lastOk": "Pronto para armar",
        "test": "Testar",
        "testWouldRun": "O teste pediria o armar",
        "testWouldNotRun": "O teste não seria executado",
        "sourceUnknown": "Origem desconhecida",
        "safetyNote": "Os disparadores de armar inteligente só pedem o armar através do circuito normal do alarme. Não podem desarmar, contornar as regras de PIN nem alterar diretamente o estado do alarme.",
        "armOnlyWarning": "O armar inteligente só arma. Use o Agendador do alarme para desarmar por horário e mantenha lá o desarme como opção a ativar.",
        "empty": {
          "title": "Ainda não há disparadores de armar inteligente.",
          "description": "Adicione um disparador para que um sensor de confiança peça o armar quando as condições certas se verificarem."
        },
        "pending": {
          "title": "Armar inteligente pendente",
          "runsAt": "executa às",
          "cancel": "Cancelar armar pendente"
        },
        "dialog": {
          "add": "Adicionar disparador de armar inteligente",
          "edit": "Editar disparador de armar inteligente",
          "subtitle": "Escolha um sensor, um disparador, uma ação de armar, um horário e as salvaguardas. Esta funcionalidade só pede o armar."
        },
        "templates": {
          "title": "Modelos de arranque",
          "leave_house": {
            "title": "Sair de casa",
            "description": "Use uma saída final, um portão ou uma porta exterior para pedir Armar (ausente)."
          },
          "bedtime": {
            "title": "Hora de deitar",
            "description": "Use um sensor do corredor ou do quarto para pedir Armar (noite) durante a noite."
          },
          "manual_sensor": {
            "title": "Sensor personalizado",
            "description": "Comece por um pedido de armar simples baseado num sensor."
          },
          "area_protection": {
            "title": "Proteção de área",
            "description": "Use um sensor de área para pedir o armar de um modo escolhido depois de um atraso pendente."
          }
        },
        "sections": {
          "source": "Origem",
          "trigger": "Disparador",
          "action": "Pedido de armar",
          "schedule": "Horário",
          "conditions": "Salvaguardas"
        },
        "fields": {
          "name": "Nome do disparador",
          "enabledHelp": "Os disparadores de armar inteligente desativados ficam guardados mas não pedem o armar.",
          "manualEntity": "ID de entidade do Home Assistant manual",
          "durationSeconds": "Duração em segundos",
          "windowSeconds": "Janela de fecho em segundos",
          "delaySeconds": "Atraso pendente em segundos",
          "pinPolicy": "Política de PIN",
          "allowCancel": "Permitir cancelamento durante o atraso pendente",
          "allowCancelHelp": "Se o sensor voltar ao estado anterior durante o atraso, o armar pendente é cancelado. Isto não se aplica a “Fica ativo” e “Abre”, porque os botões e os sensores de movimento voltam sozinhos ao repouso.",
          "from": "De",
          "to": "Até",
          "timezone": "Fuso horário",
          "blockTriggered": "Bloquear enquanto o alarme está disparado",
          "blockTriggeredHelp": "Evita iniciar um novo pedido de armar durante um alarme ativo.",
          "blockPending": "Bloquear enquanto o alarme está pendente",
          "blockPendingHelp": "Evita acumular pedidos de armar inteligente sobre o atraso de entrada ou de saída.",
          "blockSos": "Bloquear durante SOS / Coação",
          "blockSosHelp": "Os incidentes de emergência impedem pedidos de armar automáticos.",
          "cooldownSeconds": "Intervalo em segundos",
          "disarmBlockSeconds": "Espera após um desarme (segundos)",
          "disarmBlockHelp": "O sensor não pode armar tão pouco tempo após um desarme, para que chegar a casa não volte a armar o alarme. 0 desativa isto.",
          "oncePerWindow": "Uma vez por janela do horário",
          "oncePerWindowHelp": "Impede que o mesmo disparador arme repetidamente durante uma janela do horário."
        },
        "sources": {
          "choose": "Escolher origem do sensor",
          "managed": "Sensores geridos",
          "rfBridge": "Sensores RF Bridge",
          "binarySensors": "Sensores binários do Home Assistant",
          "sensor": "Sensor gerido",
          "rf_bridge_sensor": "Sensor RF Bridge",
          "ha_binary_sensor": "Sensor binário do Home Assistant",
          "service": "Origem do serviço"
        },
        "sourceHelp": "Use sensores de confiança que representem presença ou saída intencionais. As origens do armar inteligente não devem ser sensores que oscilam com frequência ou disparam por acidente.",
        "triggers": {
          "becomesActive": "Fica ativo",
          "becomesInactive": "Fica inativo",
          "opens": "Abre",
          "closes": "Fecha",
          "activeFor": "Ativo durante",
          "inactiveFor": "Inativo durante",
          "opensThenCloses": "Abre e depois fecha"
        },
        "triggerHelp": "Escolha a transição do sensor que deve pedir o armar. Os disparadores por duração esperam antes de avaliar as condições.",
        "pinPolicies": {
          "useAlarmSettings": "Usar as definições do alarme",
          "neverRequirePin": "Sem PIN, apenas se o backend o permitir",
          "requireConfirmation": "Exigir confirmação"
        },
        "schedule": {
          "always": "Sempre ativo",
          "scheduled": "Programado",
          "disabled": "Desativado"
        },
        "scheduleHelp": {
          "always": "Este disparador pode pedir o armar a qualquer momento.",
          "scheduled": "Este disparador só pede o armar durante a janela horária selecionada. São suportados intervalos noturnos.",
          "disabled": "O disparador está guardado mas não pedirá o armar até ser reativado."
        },
        "validation": {
          "sourceRequired": "Selecione um sensor de origem ou introduza uma entidade de sensor binário do Home Assistant."
        },
        "blockReasons": {
          "none": "Sem motivo de bloqueio",
          "disabled": "Desativado",
          "global_disabled": "Armar inteligente desativado",
          "validation_failed": "A validação falhou",
          "schedule_disabled": "Horário desativado",
          "outside_schedule": "Fora do horário",
          "alarm_state_not_allowed": "Estado do alarme não permitido",
          "alarm_triggered": "O alarme está disparado",
          "alarm_pending": "O alarme está pendente",
          "sos_active": "SOS / Coação ativo",
          "pending_exists": "Outro pedido de armar inteligente está pendente",
          "cooldown_active": "Intervalo ativo",
          "already_ran_this_window": "Já foi executado durante esta janela do horário",
          "clear_zone_active": "Uma zona que tem de estar em repouso está ativa",
          "clear_sensor_active": "Um sensor que tem de estar em repouso está ativo",
          "required_entity_inactive": "Uma entidade obrigatória está inativa",
          "required_entity_active": "Uma entidade que tem de estar inativa está ativa",
          "no_motion_window": "Condição de ausência de movimento não cumprida",
          "presence_home": "A condição de presença indica que está alguém em casa",
          "presence_away": "A condição de presença indica que todos estão ausentes",
          "requires_confirmation": "Confirmação necessária",
          "pending_expired": "O atraso terminou enquanto o Home Assistant estava desligado",
          "confirmation_not_sent": "Não foi possível pedir confirmação a nenhum telemóvel",
          "dependency_suspended": "Em pausa: um sensor utilizado foi desativado ou removido",
          "no_matching_rule": "Nenhuma regra correspondente",
          "source_inactive": "A origem está inativa",
          "rule_not_found": "Regra não encontrada",
          "disarm_not_supported": "O armar inteligente não pode desarmar",
          "invalid_alarm_action": "Ação de armar inválida",
          "source_required": "Origem obrigatória",
          "invalid_schedule": "Horário inválido",
          "days_required": "Selecione pelo menos um dia",
          "allowed": "Permitido",
          "feature_disabled": "Armar inteligente desativado",
          "rule_disabled": "Regra desativada",
          "schedule_inactive": "Fora do horário",
          "pending_rule_exists": "Outro pedido de armar inteligente está pendente",
          "already_fired_this_window": "Já foi executado durante esta janela do horário",
          "zone_not_clear": "Uma zona que tem de estar em repouso está ativa",
          "sensor_not_clear": "Um sensor que tem de estar em repouso está ativo",
          "entity_condition_failed": "Condição da entidade não cumprida",
          "motion_recently_detected": "Condição de movimento recente não cumprida",
          "manual_disarm_block": "Bloqueado após desarme manual",
          "unknown_source": "Origem desconhecida",
          "trigger_not_matched": "Condição do disparador não correspondida",
          "waiting_for_close": "A aguardar o evento de fecho",
          "location_profile_disabled": "Perfil de saída do telemóvel desativado",
          "location_safety_ack_required": "Confirmação de segurança necessária",
          "location_entity_required": "Entidade de presença obrigatória",
          "location_invalid_entity": "Entidade de presença inválida",
          "location_state_unsafe": "O estado de presença é desconhecido ou indisponível",
          "location_not_home_before_departure": "A entidade não estava em casa antes da saída",
          "location_not_away": "A entidade não está fora de casa",
          "location_not_everyone_away": "Nem todos os selecionados estão ausentes",
          "location_stale": "A atualização de presença é demasiado antiga",
          "location_condition_failed": "Está ativa uma condição de não armar",
          "location_episode_active": "Já há um episódio de saída pendente",
          "location_episode_completed": "Este episódio de saída já foi executado",
          "location_alarm_not_disarmed": "O alarme não está desarmado",
          "household_home": "Está alguém em casa",
          "household_unavailable": "A presença do agregado não está disponível",
          "household_unknown": "A localização de um membro do agregado é desconhecida",
          "user_absent": "A pessoa está marcada como Ausente"
        }
      },
      "locationAware": {
        "title": "Armar por saída do telemóvel",
        "description": "Opcionalmente, arma o alarme quando as entidades de presença do Home Assistant selecionadas saem de casa. Usa apenas a zona Casa do Home Assistant.",
        "globalEnabled": "Ativar armar por saída do telemóvel",
        "add": "Adicionar perfil de armar por telemóvel",
        "minutes": "min de tolerância",
        "episode": "Episódio",
        "resetEpisode": "Repor episódio",
        "testWouldArm": "O teste pediria o armar",
        "testWouldNotArm": "O teste não armaria",
        "testArmAccepted": "Armar do teste aceite",
        "testArmFailed": "Armar do teste falhou",
        "safetyNote": "Armar por saída do telemóvel é opcional e conservador. Nunca desarma, só guarda localizações GPS se essa opção estiver ativada e verifica se o alarme continua desarmado antes de pedir o armar.",
        "armOnlyWarning": "Esta funcionalidade só pode armar. Nunca desarma o alarme nem contorna o circuito normal do alarme.",
        "policyHelp": "Pessoa específica vigia uma pessoa selecionada. Qualquer selecionada vigia a primeira entidade selecionada que sai de casa. Todas as selecionadas espera até todas as entidades selecionadas estarem fora.",
        "noPresenceEntities": "Não foram encontradas entidades person ou device_tracker. Crie primeiro uma pessoa ou um rastreador de dispositivo no Home Assistant.",
        "safetyAckText": "Reveja isto com cuidado antes de ativar. Os estados de localização desconhecidos ou indisponíveis falham em modo seguro, e os telemóveis que já estão fora após um reinício não armam até regressarem a casa e saírem de novo.",
        "empty": {
          "title": "Ainda não há perfis de saída do telemóvel.",
          "description": "Adicione um perfil para pedir o armar depois de um telemóvel ou pessoa selecionado sair de casa."
        },
        "dialog": {
          "add": "Adicionar armar por saída do telemóvel",
          "edit": "Editar armar por saída do telemóvel",
          "subtitle": "Use entidades person ou device_tracker do Home Assistant para pedir o armar após a saída. Os valores de localização não são guardados pelo RUBISE."
        },
        "sections": {
          "departure": "Disparador de saída",
          "armRequest": "Pedido de armar",
          "conditions": "Não armar quando",
          "notificationRouting": "Encaminhamento de notificações"
        },
        "fields": {
          "name": "Nome do perfil",
          "enabledHelp": "Os perfis desativados ficam guardados mas não pedem o armar.",
          "triggerPolicy": "Política do disparador",
          "entities": "Entidades de presença",
          "primaryEntity": "Pessoa específica",
          "graceMinutes": "Minutos do período de tolerância",
          "recentUpdateHours": "Horas da janela de atualização recente",
          "requireRecentUpdate": "Exigir atualização de presença recente",
          "requireRecentUpdateHelp": "Bloqueia o armar se as entidades de presença selecionadas não se atualizaram recentemente.",
          "requireConfirmedLocation": "Esperar por uma localização confirmada antes de armar",
          "requireConfirmedLocationHelp": "Quando desativado, o RUBISE arma quando a contagem decrescente termina, mesmo que este telemóvel não consiga enviar uma localização recente. Um aviso de que está em casa cancela-o na mesma.",
          "manualDisarmSuppression": "Suspender após desarme manual",
          "manualDisarmSuppressionHelp": "Depois de este perfil armar, não voltará a armar até a entidade de saída regressar a casa e sair de novo.",
          "safetyAcknowledged": "Compreendo que isto pode armar o alarme quando os telemóveis selecionados saem de casa.",
          "graceRadiusEnabled": "Mostrar margem do mapa de diagnóstico",
          "graceRadiusDistance": "Margem de apresentação do mapa",
          "graceRadiusUnit": "Unidade",
          "graceRadiusHelp": "Apenas auxílio visual. O estado do Home Assistant continua a decidir Em casa ou Fora; esta margem nunca autoriza o armar.",
          "behavior": "Após o período de tolerância da saída",
          "targetArmMode": "Modo de armar de destino",
          "quickArmDevice": "Dispositivo de notificação de Armar rápido",
          "chooseNotificationDevice": "Escolher dispositivo de notificação",
          "quickArmDeviceHelp": "O pedido de saída é enviado apenas para este dispositivo de notificação configurado.",
          "quickArmAuthentication": "Autenticação do Armar rápido",
          "assignedUser": "Utilizador RUBISE atribuído",
          "chooseUser": "Escolher utilizador",
          "assignedUserHelp": "Necessário para o Armar rápido sem PIN, para que as permissões possam ser verificadas sem adivinhar.",
          "blockedResultRoute": "Notificar quando o pedido de armar é bloqueado",
          "primaryNotificationTarget": "Destino de notificação principal",
          "notificationGroups": "Grupos de notificação"
        },
        "policies": {
          "specificPerson": "Uma pessoa específica sai",
          "anySelected": "Qualquer pessoa selecionada sai",
          "everyoneSelected": "Todos os selecionados estão fora"
        },
        "conditions": {
          "help": "Estas salvaguardas opcionais são independentes do disparador de saída. Se uma condição não puder ser avaliada, o perfil não arma.",
          "add": "Adicionar condição",
          "entity": "ID da entidade",
          "operator": "Operador",
          "value": "Valor",
          "operators": {
            "stateEquals": "O estado é igual a",
            "stateNotEquals": "O estado é diferente de",
            "stateIn": "O estado é um de",
            "numericAbove": "Estado numérico acima de",
            "numericBelow": "Estado numérico abaixo de",
            "isUnknown": "É desconhecido",
            "isUnavailable": "Está indisponível"
          }
        },
        "validation": {
          "entityRequired": "Selecione pelo menos uma pessoa ou um rastreador de dispositivo.",
          "primaryRequired": "Escolha a pessoa específica a vigiar.",
          "safetyAckRequired": "Confirme a nota de segurança antes de ativar este perfil.",
          "quickArmDeviceRequired": "Escolha o dispositivo de notificação que deve receber o pedido de Armar rápido.",
          "quickArmUserRequired": "Escolha o utilizador RUBISE para o Armar rápido sem PIN.",
          "quickArmNoPinAckRequired": "Reconheça o aviso do Armar rápido sem PIN antes de guardar.",
          "notificationTargetRequired": "Escolha pelo menos um dispositivo ou grupo de notificação para este perfil de saída."
        },
        "setupAndTest": "Configurar e testar",
        "setupPrimary": "Configurar armar por saída do telemóvel",
        "onboardingAction": "Adicionar perfil",
        "viewSetupSteps": "Ver passos de configuração",
        "status": {
          "noProfiles": "Desligado - sem perfis",
          "paused": "Em pausa",
          "monitoring": "A monitorizar {count} perfis"
        },
        "master": {
          "title": "Automatização de saída do telemóvel",
          "description": "Quando desligada, todos os perfis de saída do telemóvel ficam em pausa. Os controlos manuais do alarme e as definições guardadas dos perfis não se alteram."
        },
        "readiness": {
          "ready": "Pronto",
          "paused": "Em pausa",
          "needs_home_zone": "Requer atenção",
          "needs_presence_entity": "Requer atenção",
          "entity_unavailable": "Requer atenção",
          "presence_stale": "Requer atenção",
          "coordinates_unavailable": "Marcador do mapa indisponível",
          "invalid_profile": "Requer atenção",
          "condition_error": "Bloqueado",
          "blocked": "Bloqueado",
          "waiting_for_departure": "A aguardar a saída",
          "grace_active": "Período de tolerância",
          "already_armed": "Ignorado",
          "suppressed": "Filtrado",
          "needs_notification_target": "Requer destino de notificação"
        },
        "readinessDescriptions": {
          "ready": "O perfil tem a informação necessária para um episódio de saída seguro.",
          "feature_disabled": "A automatização de saída do telemóvel ou o armar inteligente está em pausa.",
          "location_profile_disabled": "Este perfil está guardado mas desativado.",
          "needs_home_zone": "A localização ou o raio da zona Casa do Home Assistant não está disponível.",
          "needs_presence_entity": "Escolha uma entidade person ou device_tracker válida.",
          "entity_unavailable": "A entidade de presença selecionada é desconhecida ou está indisponível.",
          "presence_stale": "O telemóvel ou a pessoa selecionada não enviou uma atualização recente.",
          "coordinates_unavailable": "Este rastreador só partilha o estado da zona. O armar por saída pode funcionar na mesma, mas não é possível mostrar o marcador.",
          "invalid_profile": "O perfil tem definições em falta ou inválidas.",
          "condition_error": "Não foi possível avaliar uma condição de Não armar.",
          "location_condition_failed": "Está ativa uma condição de Não armar.",
          "already_armed": "O alarme não está desarmado, por isso não será feito nenhum pedido de armar automático.",
          "waiting_for_departure": "O perfil está à espera de uma verdadeira transição de Em casa para Fora.",
          "already_away_no_episode": "A entidade selecionada já está fora. Regresse a casa e saia de novo para iniciar um novo episódio de saída.",
          "grace_active": "Foi detetada uma saída e o período de tolerância está a decorrer.",
          "suppressed": "A proteção contra desarme manual está a impedir outro pedido de armar automático para esta saída.",
          "allowed": "As verificações atuais passaram.",
          "location_not_away": "A entidade selecionada não está fora de casa.",
          "location_not_everyone_away": "Ainda nem todos os selecionados estão fora.",
          "location_stale": "Os dados de presença são demasiado antigos.",
          "location_alarm_not_disarmed": "O alarme não está desarmado.",
          "paused_alarm_not_disarmed": "A atualização da localização está em pausa porque o alarme não está desarmado. As verificações retomam quando o alarme for desarmado.",
          "location_grace_radius_unavailable": "A pré-visualização da margem do mapa precisa das coordenadas em direto do rastreador selecionado.",
          "location_within_grace_radius": "O rastreador selecionado está visualmente dentro da zona Casa mais a margem do mapa de diagnóstico.",
          "quick_arm_device_required": "Escolha o dispositivo de notificação que deve receber o pedido de Armar rápido.",
          "quick_arm_user_required": "Escolha o utilizador RUBISE autorizado por este perfil de Armar rápido sem PIN.",
          "quick_arm_no_pin_ack_required": "Reconheça o aviso do Armar rápido sem PIN antes de ativar este perfil.",
          "quick_arm_prompt_failed": "O RUBISE não conseguiu enviar o pedido de Armar rápido.",
          "monitor_only": "Este perfil regista o resultado da saída mas não arma nem envia um pedido de ação.",
          "stale_departure_episode": "Esta ação de Armar rápido já não corresponde ao episódio de saída atual.",
          "notification_target_required": "Escolha pelo menos um dispositivo ou grupo de notificação antes de ativar este perfil.",
          "notification_target_unavailable": "O destino de notificação de saída configurado não tem dispositivos ativados.",
          "diagnostic_map_margin_only": "A margem apresentada é apenas visual. O estado Em casa/Fora do Home Assistant continua a ser a referência.",
          "stale_home_verification_disabled": "A verificação de Em casa desatualizado está desativada para este perfil.",
          "fresh_home": "O telemóvel ou a pessoa selecionada está em casa e a atualização ainda é recente.",
          "stale_home": "O telemóvel ou a pessoa selecionada continua em casa mas não se atualizou recentemente.",
          "no_companion_refresh_target": "Não está configurado para este perfil nenhum dispositivo de notificação da Companion App compatível.",
          "multiple_companion_refresh_targets": "Foi encontrado mais de um destino da Companion App compatível. Escolha um destino de notificação.",
          "stale_home_no_refresh_target": "A atualização de Em casa está desatualizada, mas o RUBISE não tem nenhum dispositivo da Companion App compatível a quem pedir uma atualização.",
          "location_refresh_pending": "Um pedido de atualização da localização já está à espera de resposta.",
          "location_refresh_cooldown": "Foi pedida há pouco uma atualização da localização. O RUBISE está a aguardar antes de pedir de novo.",
          "location_refresh_no_timely_response": "O Home Assistant aceitou o comando de atualização, mas não foi observada nenhuma atualização do rastreador na janela de resposta atempada.",
          "location_refresh_command_received_no_tracker_yet": "O telemóvel parece ter recebido o comando de atualização, mas o Home Assistant ainda não recebeu uma atualização recente do rastreador.",
          "location_refresh_phone_ack_no_tracker_update": "O telemóvel parece ter recebido o comando de atualização, mas o Home Assistant não recebeu uma atualização recente do rastreador antes de a janela de resposta tardia expirar.",
          "location_refresh_no_phone_ack": "O RUBISE não conseguiu confirmar que o telemóvel recebeu o comando de atualização da localização e não foi observada nenhuma atualização recente do rastreador.",
          "location_refresh_no_response": "Não foi observada nenhuma atualização recente da localização no Home Assistant antes de a janela de resposta tardia expirar.",
          "location_refresh_no_response_final": "Não foi observada nenhuma atualização do rastreador antes de a janela de resposta tardia expirar.",
          "location_refresh_request_failed": "O Home Assistant rejeitou o pedido de atualização da localização da Companion.",
          "tracker_updated_after_refresh": "O Home Assistant atualizou este rastreador depois do pedido de atualização.",
          "tracker_updated_still_home": "O rastreador atualizou-se depois do pedido de atualização e continua em casa.",
          "tracker_updated_away": "O rastreador atualizou-se depois do pedido de atualização e está fora. Continua a ser necessária uma mudança normal de estado de Em casa para Fora para armar.",
          "tracker_updated_unavailable": "O rastreador atualizou-se depois do pedido de atualização, mas está desconhecido ou indisponível.",
          "home_update_not_stale": "A atualização de Em casa selecionada ainda não é suficientemente antiga para pedir a verificação de Em casa desatualizado.",
          "not_home": "O telemóvel ou a pessoa selecionada não está atualmente em casa.",
          "companion_location_refresh_unavailable": "O adaptador de atualização da localização da Companion está indisponível.",
          "last_update_trigger_push_notification": "A Companion App comunicou um acionador de atualização da localização por notificação push.",
          "last_update_trigger_observed": "O sensor de último acionador de atualização da Companion App mudou depois do pedido de atualização.",
          "user_absent": "Em pausa enquanto esta pessoa está marcada como Ausente. Retoma por si quando a ausência terminar."
        },
        "map": {
          "title": "Pré-visualização da zona Casa",
          "currentHomeZone": "Zona Casa atual",
          "radius": "Raio: {radius} m",
          "homeZoneNeedsAttention": "A zona Casa requer atenção. O RUBISE não pode usar com segurança o armar por saída do telemóvel enquanto o Home Assistant não tiver uma localização e um raio de casa válidos.",
          "liveLocationNote": "As localizações em direto só são mostradas nesta pré-visualização de configuração e não são guardadas pelo RUBISE.",
          "coordinatesUnavailable": "Coordenadas indisponíveis. Este rastreador fornece de momento apenas o estado da zona.",
          "coordinatesUnavailableShort": "Marcador do mapa indisponível: este rastreador fornece apenas o estado da zona.",
          "lastUpdated": "Última atualização",
          "updatedSeconds": "Atualizado há {seconds} s",
          "accuracy": "Precisão +/- {meters} m",
          "diagnosticOnly": "O mapa é apenas de diagnóstico; o estado da entidade no Home Assistant continua a ser a referência para a automatização.",
          "markerAvailable": "Pré-visualização do mapa disponível",
          "noSelectedTrackers": "Ainda não há rastreadores selecionados."
        },
        "test": {
          "safeReadiness": "Executar teste de prontidão seguro",
          "simulateDeparture": "Simular saída",
          "noAlarmActionPerformed": "Não foi executada nenhuma ação do alarme.",
          "wouldRequest": "O teste pediria o armar",
          "wouldNotRequest": "O teste não armaria",
          "simulationComplete": "Simulação concluída",
          "simulationWouldArm": "O RUBISE pediria {action}"
        },
        "setup": {
          "title": "Configurar o armar por saída do telemóvel",
          "subtitle": "O RUBISE usa a zona Casa e as entidades de presença do Home Assistant. Não usa um fornecedor de mapas externo e nunca desarma automaticamente.",
          "homeBoundary": "1. O limite da sua casa",
          "homeBoundaryIntro": "O RUBISE não cria um limite de mapa próprio. Usa o centro e o raio da zona Casa do Home Assistant e depois vigia a pessoa ou o telemóvel configurado para detetar uma mudança de Em casa para Fora.",
          "openZoneSettings": "Abrir as definições de zonas do Home Assistant",
          "zoneSteps": {
            "openSettings": "Abra as Definições do Home Assistant.",
            "openZones": "Abra Áreas, etiquetas e zonas.",
            "selectHome": "Selecione a zona Casa.",
            "adjust": "Edite a posição no mapa, as coordenadas GPS ou o raio, se necessário.",
            "save": "Guarde, volte ao RUBISE e atualize esta lista de verificação."
          },
          "phoneTracking": "2. Configurar o acompanhamento da localização do telemóvel",
          "phoneTrackingIntro": "Para uma deteção de saída fiável, o Home Assistant tem de receber do telemóvel atualizações de localização em segundo plano.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Instale a Home Assistant Companion App e inicie sessão.",
          "iphoneAlways": "Nas Definições do iOS, permita o Acesso à localização: Sempre.",
          "iphonePrecise": "Mantenha a Localização precisa ativada.",
          "androidTitle": "Android",
          "androidInstall": "Instale a Home Assistant Companion App e inicie sessão.",
          "androidAlways": "Permita a localização o tempo todo e mantenha os serviços de localização ativados.",
          "androidBackground": "Ative a Localização em segundo plano e o Acompanhamento baseado em zonas na Companion App.",
          "confirmTracker": "Confirme que o telemóvel aparece no Home Assistant.",
          "mapPrivacy": "O armar por saída pode usar o estado de zona Em casa/Fora. As coordenadas exatas só são necessárias para o marcador do mapa de configuração em direto.",
          "personSetup": "3. Criar ou verificar uma Pessoa do Home Assistant",
          "personIntro": "Recomenda-se uma Pessoa do Home Assistant quando um membro do agregado tem mais de um rastreador. Para o comportamento de saída direto do telemóvel, também pode selecionar um device_tracker específico.",
          "openPeopleSettings": "Abrir as definições de Pessoas do Home Assistant",
          "personCaution": "Atenção: se uma Pessoa incluir um rastreador estacionário, como presença por Wi-Fi ou router, o Home Assistant pode manter essa Pessoa em casa durante mais tempo do que o rastreador GPS do telemóvel.",
          "createProfile": "4. Escolher quando o RUBISE deve pedir o armar",
          "createProfileIntro": "Escolha o estilo de disparador que corresponde à rotina do seu agregado.",
          "specificExample": "A pessoa selecionada sai de casa, o período de tolerância termina e o RUBISE pede Armar (ausente). Os outros membros do agregado não bloqueiam isto, a menos que sejam adicionados como condições de Não armar.",
          "anyExample": "A primeira pessoa ou telemóvel selecionado que sair de casa pode iniciar o perfil.",
          "everyoneExample": "O RUBISE espera até todos os selecionados estarem fora antes de iniciar o período de tolerância.",
          "anyWarning": "Qualquer pessoa selecionada pode armar enquanto mais alguém ainda está em casa. Use com cuidado.",
          "safetyBehavior": "5. O que acontece depois de um telemóvel sair",
          "lifecycle": "O telemóvel está em casa -> o telemóvel sai da zona Casa do Home Assistant -> o período de tolerância começa -> o RUBISE verifica as condições de segurança -> o RUBISE pede o armar normal uma vez.",
          "graceExplanation": "Período de tolerância: espera antes de armar para que uma curta saída da zona ou um regresso rápido a casa não arme o alarme. A verificação opcional de Em casa desatualizado pode pedir a um telemóvel com a Companion App compatível uma atualização recente, mas só uma verdadeira mudança de estado de Em casa para Fora pode iniciar o armar.",
          "alreadyArmedProtection": "Proteção de já armado: o RUBISE só pede o armar automático enquanto o alarme está Desarmado.",
          "manualDisarmProtection": "Proteção de desarme manual: depois de um armar automático por saída, um desarme manual impede nova tentativa até a pessoa regressar a casa e sair de novo.",
          "safeTest": "6. Testar antes de ativar o armar real",
          "realWorldTest": "Teste real controlado",
          "realSteps": {
            "enableAfterSafe": "Ative a funcionalidade apenas depois de os testes seguros passarem.",
            "shortGrace": "Defina um período de tolerância curto e temporário, por exemplo 1 minuto.",
            "disarmed": "Certifique-se de que o alarme está desarmado e de que consegue desarmar normalmente.",
            "leave": "Saia da zona Casa com o telemóvel selecionado.",
            "confirm": "Espere fora da zona Casa até o período de tolerância terminar e confirme que o RUBISE pede o modo de armar selecionado.",
            "disarm": "Regresse ou use uma credencial manual autorizada para desarmar.",
            "noSecondArm": "Confirme que não ocorre um segundo pedido de armar automático enquanto o telemóvel continua fora."
          },
          "realCaution": "Não faça um teste real de saída se alguém puder ser apanhado de surpresa pelo armar do alarme.",
          "troubleshooting": "7. Problemas comuns",
          "reliabilityRefresh": "A verificação opcional de Em casa desatualizado pode pedir a um telemóvel com a Companion App compatível uma atualização recente quando parece preso em casa. Uma resposta de atualização nunca arma o alarme por si só.",
          "androidPrecise": "Mantenha a localização precisa ativada.",
          "androidSingleAccurate": "Ative o sensor Localização precisa única e evite um requisito de precisão demasiado rigoroso.",
          "androidNotifications": "Permita as notificações para que o comando silencioso de atualização da localização chegue à app.",
          "androidBattery": "Desative a otimização da bateria para a app Home Assistant ou defina-a como sem restrições.",
          "androidBackgroundData": "Permita os dados móveis em segundo plano para a app Home Assistant.",
          "androidChecklist": "Lista de verificação do Android",
          "iosChecklist": "Lista de verificação do iPhone / iPad",
          "iosBackgroundRefresh": "Mantenha a Atualização de apps em segundo plano ativada, quando disponível.",
          "iosNotifications": "Permita as notificações da app Home Assistant.",
          "remoteAccess": "Confirme que o acesso remoto ao Home Assistant funciona fora do Wi-Fi.",
          "remoteAccessWarning": "Se as atualizações funcionam com Wi-Fi mas não fora do Wi-Fi, verifique o URL externo da Companion App, o Home Assistant Cloud ou o acesso remoto, a permissão de dados móveis e a ligação TLS/SSL.",
          "refreshTroubleshooting": "Porque pode a atualização não funcionar",
          "refreshTroubleshootingIntro": "O RUBISE pode pedir à Companion App que solicite uma atualização da localização. O telemóvel, o sistema operativo, a rede e as permissões da app podem na mesma recusar, atrasar ou ignorar a atualização. O RUBISE só atua depois de o Home Assistant receber um estado recente do rastreador.",
          "refreshTarget": "Destino do comando de atualização",
          "refreshTargetUnavailable": "De momento não está resolvido nenhum destino de notificação da Companion App compatível para este perfil.",
          "refreshWatchedEntities": "Resposta do rastreador vigiada",
          "refreshWatchedUnavailable": "Ainda não foi resolvido nenhum rastreador capaz de atualização.",
          "directServiceIntro": "Para verificar se a própria Home Assistant Companion responde, execute isto em Ferramentas de programador -> Ações do Home Assistant:",
          "directServiceAfter": "Depois de executar, verifique se o rastreador de dispositivo se atualiza, se o último acionador de atualização da Companion muda para Notificação push e se o telemóvel consegue chegar ao Home Assistant fora do Wi-Fi.",
          "directServiceNeedsProfile": "Crie ou selecione um perfil para gerar uma chamada de serviço exata do Home Assistant para o respetivo destino móvel."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "O telemóvel nunca sai de casa",
            "body": "Verifique a permissão de localização em segundo plano, o acompanhamento de localização da Companion App, o Acompanhamento baseado em zonas no Android, o Sempre e a Localização precisa no iPhone, a entidade selecionada e se o Home Assistant recebe atualizações enquanto o telemóvel está fora."
          },
          "markerMissing": {
            "title": "O marcador do telemóvel não aparece no mapa",
            "body": "O rastreador pode estar a enviar apenas nomes de zonas em vez de coordenadas exatas. O armar por saída pode usar na mesma o estado Em casa/Fora."
          },
          "personStaysHome": {
            "title": "A pessoa continua em casa depois de o telemóvel sair",
            "body": "A Pessoa pode usar um rastreador estacionário, como presença por Wi-Fi, Bluetooth ou router. Selecione diretamente o device_tracker do telemóvel para um comportamento de saída específico do telemóvel."
          },
          "needsAttention": {
            "title": "O perfil mostra Requer atenção",
            "body": "Abra os detalhes do estado do perfil. O RUBISE deve mostrar o problema exato, como entidade em falta, entidade indisponível, atualização desatualizada, zona Casa em falta, condição inválida ou estado do alarme não elegível."
          },
          "didNotArm": {
            "title": "Não armou",
            "body": "Verifique se ocorreu uma verdadeira transição de Em casa para Fora depois de o RUBISE arrancar, se o período de tolerância terminou, se o alarme estava Desarmado, se nenhuma condição de Não armar se verificou, se os dados de localização eram recentes e se o modo selecionado passou as verificações normais de armar."
          }
        },
        "liveMap": {
          "action": "Teste de localização em direto",
          "actionShort": "Teste em direto",
          "openForProfile": "Abrir o teste de localização em direto deste perfil",
          "title": "Teste em direto da zona Casa",
          "description": "Verifique a zona Casa do Home Assistant e as localizações em direto dos dispositivos usadas pelo Armar por saída do telemóvel.",
          "safetyNote": "Esta é apenas uma vista de diagnóstico em direto. Nunca altera o estado do alarme e o RUBISE não guarda histórico de localizações.",
          "trackedOnly": "Só dispositivos acompanhados",
          "allLocationDevices": "Todos os dispositivos HA com localização",
          "deviceScope": "Âmbito dos dispositivos de localização",
          "homeZone": "Zona Casa",
          "devices": "Dispositivos e estado do acompanhamento",
          "available": "Disponível",
          "unavailable": "Indisponível",
          "needsAttention": "Requer atenção",
          "radius": "Raio",
          "sourceHomeAssistant": "Origem: Home Assistant",
          "centerConfigured": "Centro configurado",
          "coordinatesHidden": "As coordenadas estão ocultas no diagnóstico do RUBISE.",
          "homeZoneNeedsAttention": "O Home Assistant não forneceu uma localização e um raio utilizáveis para a zona Casa.",
          "liveDiagnosticOnly": "Apenas diagnóstico em direto",
          "diagnosticOnly": "Apenas diagnóstico visual. O estado da entidade no Home Assistant continua a ser a referência para o armar por saída.",
          "coordinatesAvailable": "Coordenadas disponíveis",
          "coordinatesUnavailable": "Coordenadas indisponíveis",
          "mapPreviewLimited": "Pré-visualização do mapa limitada",
          "nativeRendererUnavailable": "Renderizador de mapa nativo indisponível",
          "fallbackDiagram": "Diagrama da localização da zona Casa",
          "retryRenderer": "Repetir mapa",
          "copySafeDiagnostics": "Copiar diagnóstico seguro",
          "copied": "Copiado",
          "refreshState": "Atualizar estado em direto",
          "profileSelector": "Perfil em teste",
          "allProfiles": "Todos os perfis",
          "trackedByRubise": "Acompanhado pelo RUBISE",
          "trackedByProfile": "Acompanhado por {profile}",
          "diagnosticsOnly": "Apenas diagnóstico",
          "lastUpdated": "Última atualização",
          "updatedSeconds": "Atualizado há {seconds} s",
          "updatedMinutes": "Atualizado há {minutes} min",
          "updatedHours": "Atualizado há {hours} h",
          "updatedDays": "Atualizado há {days} dias",
          "unknownAge": "Última atualização desconhecida",
          "accuracy": "Precisão +/- {meters} m",
          "notStored": "As localizações em direto só são mostradas nesta pré-visualização de configuração e não são guardadas pelo RUBISE.",
          "noProfiles": "Ainda não há perfis de saída do telemóvel ativados.",
          "noEntities": "Não há entidades com localização visíveis para esta seleção.",
          "noMarkerExplanation": "O armar por saída ainda pode usar o estado Em casa/Fora, mas não há marcador em direto disponível.",
          "visualOnly": "Diagrama de diagnóstico",
          "insideVisual": "Visualmente dentro da zona Casa",
          "outsideVisual": "Visualmente fora da zona Casa",
          "mapUnavailable": "Pré-visualização do mapa indisponível. O Armar por saída do telemóvel não é afetado.",
          "diagnosticListAvailable": "A lista de diagnóstico em direto continua disponível e não será executada nenhuma ação do alarme.",
          "readinessResult": "Resultado da prontidão",
          "simulationResult": "Simulação de saída",
          "unnamedProfile": "Perfil sem nome",
          "stale": "Desatualizado",
          "states": {
            "home": "Em casa",
            "not_home": "Fora",
            "away": "Fora",
            "unknown": "Desconhecido",
            "unavailable": "Indisponível",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Instantâneo histórico",
          "historicalDiagnosticSnapshot": "Instantâneo de diagnóstico histórico. O estado em direto do Home Assistant continua a ser a referência.",
          "takeoverPending": "Este dispositivo verificou, em {{time}}, uma nova ligação de um utilizador do Home Assistant diferente. Não foi transferida nenhuma autoridade. Reveja a conta e revogue este registo se a alteração não for esperada.",
          "orphanedTransport": "Não foi possível eliminar automaticamente o transporte da aplicação móvel do Home Assistant que foi substituído. Não tem autoridade no RUBISE; remova a entrada do dispositivo antigo no Home Assistant durante a manutenção.",
          "denyRoleRequest": "Recusar pedido de função",
          "roleRequestPending": "Função pedida: {{role}}. Os controlos do alarme ficam em pausa até este pedido ser resolvido na configuração do dispositivo.",
          "denyRoleConfirm": "Recusar o pedido de {{role}}? A função aprovada atual e o registo do dispositivo serão mantidos."
        },
        "graceRadiusSummary": "+ {distance} {unit} de margem no mapa",
        "units": {
          "meters": "Metros",
          "feet": "Pés",
          "metersShort": "m",
          "feetShort": "pés"
        },
        "behavior": {
          "autoArm": "Armar automaticamente",
          "quickArmPrompt": "Enviar notificação de armar rápido",
          "monitorOnly": "Só monitorizar",
          "help": "Escolha o que acontece depois de terminar o período de tolerância da saída e de todas as verificações de segurança passarem."
        },
        "noNotificationDestination": "Ainda não há dispositivos de notificação configurados.",
        "quickArm": {
          "title": "Notificação de Armar rápido",
          "description": "Enviar à pessoa que sai um botão de notificação em vez de armar automaticamente.",
          "requirePin": "Exigir PIN",
          "noPin": "Não exigir PIN",
          "noPinWarning": "O Armar rápido sem PIN permite que este dispositivo peça o modo de armar selecionado sem introduzir um PIN. Use apenas num dispositivo pessoal de confiança.",
          "noPinAck": "Compreendo que este dispositivo de confiança pode pedir este modo de armar sem PIN durante o episódio de saída atual."
        },
        "confirmation": {
          "title": "Confirmação do armar",
          "description": "Escolha quem recebe o resultado depois de um pedido de armar por saída ter êxito ou ser bloqueado.",
          "phoneArmingDevices": "Todos os telemóveis com armar por telemóvel",
          "initiatorOnly": "Apenas o dispositivo de saída ou que iniciou",
          "initiatorPlusSelected": "O dispositivo de saída ou que iniciou mais os destinatários selecionados",
          "selectedRecipients": "Apenas os destinatários selecionados",
          "allEnabledDevices": "Todos os dispositivos de notificação ativados"
        },
        "blockedRoute": {
          "off": "Desligado",
          "initiatorOnly": "Apenas o dispositivo de saída ou que iniciou",
          "fallback": "Destinatários alternativos selecionados"
        },
        "notificationRouting": {
          "title": "Encaminhamento de notificações",
          "description": "Escolha para onde o RUBISE envia os pedidos de Armar rápido e os resultados do armar por saída deste perfil.",
          "required": "Este perfil precisa de um destino de notificação antes de poder ser ativado.",
          "help": "Os perfis de Armar automático e de Armar rápido notificam sempre o dispositivo de saída afetado ou a rota selecionada. Os perfis só de monitorização podem ficar em silêncio.",
          "enabledDevices": "dispositivos ativados"
        },
        "reliability": {
          "title": "Fiabilidade da localização",
          "description": "Verificações opcionais para telemóveis que parecem presos em casa porque o Home Assistant não recebeu uma atualização recente. Estas verificações nunca armam por si só.",
          "summary": "verificação de desatualização {minutes} min",
          "staleHomeVerification": "Verificar atualizações de Em casa desatualizadas",
          "staleHomeHelp": "Quando o telemóvel selecionado continua em casa mas não se atualizou recentemente, o RUBISE pode pedir a um dispositivo com a Companion App compatível uma atualização recente da localização.",
          "maxHomeAgeMinutes": "Idade máxima da atualização de Em casa (minutos)",
          "minRefreshIntervalMinutes": "Intervalo mínimo de atualização (minutos)",
          "responseWindowSeconds": "Janela de resposta (segundos)",
          "lateWindowMinutes": "Janela de resposta tardia (minutos)",
          "wifiHint": "Usar a desligação do Wi-Fi como indício de atualização",
          "wifiHintHelp": "Apenas um indício opcional. Uma mudança do estado do Wi-Fi pode pedir uma atualização recente do telemóvel, mas nunca conta como saída.",
          "wifiStatusEntity": "Entidade do estado do Wi-Fi",
          "wifiHintNotice": "Use um sensor binário ou auxiliar que represente o estado da ligação Wi-Fi. Nunca é um disparador de armar.",
          "notifyOnStale": "Notificar quando a atualização de Em casa fica desatualizada",
          "notifyOnRefreshFailure": "Notificar quando um pedido de atualização falha",
          "notifyOnRecovery": "Notificar quando um rastreador desatualizado recupera",
          "requestLocationUpdate": "Pedir atualização da localização do telemóvel",
          "testAction": "Testar fiabilidade",
          "testResult": "Teste de fiabilidade",
          "refreshResult": "Pedido de atualização da localização",
          "refreshRequested": "Atualização da localização da Companion pedida. A aguardar até {seconds} s por uma atualização atempada do rastreador; as respostas tardias continuam a ser correlacionadas depois.",
          "diagnosticOnly": "O resultado de uma atualização é apenas de diagnóstico. O armar continua a exigir uma mudança normal de estado de Em casa para Fora.",
          "fullTestAction": "Executar teste completo de atualização da Companion",
          "fullTestRunning": "A executar o teste completo de atualização. Pode esperar até {seconds} s por uma resposta atempada do rastreador.",
          "target": "Destino: {target}",
          "commandLabel": "Comando: {command}",
          "stagePreflight": "Verificação prévia",
          "stageNotify": "Chamada do serviço de notificação",
          "stageReceipt": "Receção na Companion",
          "stageUpdateTrigger": "Último acionador de atualização",
          "stageTracker": "Atualização do rastreador",
          "stageResult": "Resultado",
          "stagePassed": "Passou",
          "notifyAccepted": "Aceite pelo Home Assistant através de {service}.",
          "receiptRequested": "Receção pedida. O Histórico de notificações mostrará se um evento de receção da Companion correspondeu a este comando.",
          "receiptNotRequested": "Não foi pedida a receção para este destino.",
          "triggerEntitiesWatched": "{count} possíveis sensores de último acionador de atualização vigiados.",
          "triggerUnavailable": "Nenhum sensor de último acionador de atualização da Companion está associado com segurança a este perfil.",
          "trackerTimely": "O rastreador atualizou-se dentro da janela atempada após {seconds} s.",
          "trackerLate": "O rastreador atualizou-se tarde, após {seconds} s.",
          "noTimelyResponse": "Não foi observada nenhuma atualização do rastreador em {seconds} s. As respostas tardias continuam a ser vigiadas.",
          "noResponse": "Não foi observada nenhuma atualização do rastreador antes de a janela de resposta tardia de {minutes} minutos expirar.",
          "waitingForTracker": "A aguardar até {seconds} s por uma atualização atempada do rastreador.",
          "watchedTrackers": "Entidades de resposta do rastreador vigiadas: {entities}"
        },
        "history": {
          "title": "Histórico de atividade da saída do telemóvel",
          "description": "Decisões recentes do Armar por saída do telemóvel, atualizações de rastreadores, pedidos de atualização, períodos de tolerância e resultados de armar. Este registo é apenas de diagnóstico e nunca controla o armar.",
          "unavailable": "O histórico de atividade da saída do telemóvel está temporariamente indisponível.",
          "capacityWarning": "Os registos de atividade de saída do telemóvel mais antigos foram limpos porque o limite de segurança foi atingido.",
          "retention": "Retenção",
          "retentionHelp": "Os registos são limpos automaticamente após o período de retenção selecionado.",
          "days": "{count} dia(s)",
          "coordinatePolicy": "Instantâneos de coordenadas",
          "coordinatePolicyHelp": "Por omissão, nenhum. Os instantâneos aproximados e exatos são dados opcionais de resolução de problemas e nunca são mostrados no histórico geral, nas notificações nem nos registos.",
          "detailedUpdates": "Registar atualizações detalhadas do rastreador",
          "detailedUpdatesHelp": "Quando ativado, as observações relevantes de atualização do rastreador são mantidas além da atividade resumida.",
          "coordinateScope": "Âmbito da captura de coordenadas",
          "profileSection": "Histórico de atividade",
          "profileSectionHelp": "Escolha se este perfil regista atualizações adicionais do rastreador ou substitui a política global de instantâneos de coordenadas.",
          "profileDetailedUpdates": "Registar atualizações detalhadas deste perfil",
          "profileDetailedUpdatesHelp": "Use isto para diagnosticar um telemóvel ou uma pessoa sem ativar a captura detalhada em todos os perfis.",
          "profileCoordinatePolicy": "Política de instantâneos de coordenadas do perfil",
          "profileCoordinatePolicyHelp": "Global usa a definição do Histórico de atividade da saída do telemóvel de todo o sistema.",
          "clearConfirm": "Limpar o Histórico de atividade da saída do telemóvel? O histórico do alarme, o histórico de notificações e as definições dos perfis não são afetados.",
          "retry": "Tentar de novo",
          "downloadSnapshot": "Transferir instantâneo do histórico",
          "downloadSnapshotFailed": "Não foi possível transferir o instantâneo do Histórico de atividade da saída do telemóvel.",
          "downloadSnapshotPrivacy": "Este instantâneo de diagnóstico contém apenas a vista geral segura do histórico. Não inclui coordenadas exatas, PIN, etiquetas, credenciais, tokens de notificação nem dados brutos dos rastreadores.",
          "clear": "Limpar histórico de atividade",
          "loadMore": "Carregar mais",
          "noRecords": "Nenhum registo de atividade de saída do telemóvel corresponde a esta vista.",
          "unknownProfile": "Perfil desconhecido",
          "noReason": "Não foi registado nenhum motivo adicional.",
          "coordinatesStored": "Instantâneo de coordenadas guardado",
          "coordinatesHidden": "Sem instantâneo de coordenadas",
          "coordinatesHiddenHelp": "As coordenadas estão desativadas para este registo, indisponíveis no Home Assistant ou ocultas pela política.",
          "coordinateSnapshotVisible": "O instantâneo de coordenadas só é visível nesta vista de detalhe porque foi ativado explicitamente.",
          "ranges": {
            "1": "Últimas 24 horas",
            "7": "Últimos 7 dias",
            "30": "Últimos 30 dias",
            "90": "Últimos 90 dias"
          },
          "filters": {
            "timeRange": "Intervalo de tempo",
            "profile": "Perfil",
            "entity": "Pessoa ou rastreador",
            "category": "Categoria",
            "outcome": "Resultado",
            "detailLevel": "Detalhe",
            "coordinates": "Coordenadas",
            "allProfiles": "Todos os perfis",
            "allEntities": "Todas as pessoas e rastreadores",
            "allCategories": "Todas as categorias",
            "allOutcomes": "Todos os resultados",
            "allDetails": "Resumido e detalhado",
            "allCoordinates": "Todos os estados de coordenadas",
            "withCoordinates": "Com instantâneo de coordenadas",
            "withoutCoordinates": "Sem instantâneo de coordenadas",
            "clear": "Limpar filtros"
          },
          "summary": {
            "total": "{count} no total",
            "success": "{count} com sucesso",
            "failure": "{count} falhados",
            "blocked": "{count} bloqueados",
            "cancelled": "{count} cancelados",
            "with_coordinates": "{count} com coordenadas"
          },
          "categories": {
            "tracker": "Rastreador",
            "refresh": "Atualização da localização",
            "episode": "Episódio de saída",
            "grace": "Período de tolerância",
            "arm": "Pedido de armar",
            "quick_arm": "Armar rápido",
            "profile": "Perfil",
            "system": "Sistema"
          },
          "outcomes": {
            "success": "Sucesso",
            "failure": "Falhou",
            "blocked": "Bloqueado",
            "skipped": "Ignorado",
            "cancelled": "Cancelado",
            "info": "Informação",
            "pending": "Pendente",
            "no_timely_response": "Sem resposta atempada",
            "no_response": "Sem resposta"
          },
          "detailLevels": {
            "summary": "Resumo",
            "detailed": "Detalhado"
          },
          "coordinatePolicies": {
            "global": "Usar a definição global",
            "none": "Não guardar coordenadas",
            "approximate": "Guardar instantâneos aproximados",
            "exact": "Guardar instantâneos exatos"
          },
          "coordinateScopes": {
            "significant": "Só eventos significativos",
            "detailed": "Atualizações resumidas e detalhadas"
          },
          "events": {
            "tracker_state_changed": "Estado do rastreador alterado",
            "tracker_update_observed": "Atualização do rastreador observada",
            "tracker_stale_detected": "O rastreador ficou desatualizado",
            "tracker_recovered": "O rastreador recuperou",
            "wifi_hint_detected": "Indício de saída por Wi-Fi detetado",
            "wifi_hint_ignored": "Indício de saída por Wi-Fi ignorado",
            "location_refresh_planned": "Atualização da localização planeada",
            "location_refresh_preflight_blocked": "Verificação prévia da atualização da localização bloqueada",
            "location_refresh_requested": "Atualização da localização pedida",
            "location_refresh_accepted": "Atualização da localização aceite",
            "location_refresh_failed": "Atualização da localização falhou",
            "location_refresh_receipt_confirmed": "Receção da atualização da localização confirmada",
            "location_refresh_command_accepted": "Comando de atualização da localização aceite",
            "location_refresh_command_failed": "Comando de atualização da localização falhou",
            "location_refresh_update_trigger_observed": "Acionador de atualização da localização observado",
            "location_refresh_tracker_response_timely": "Resposta atempada do rastreador observada",
            "location_refresh_tracker_response_late": "Resposta tardia do rastreador observada",
            "location_refresh_no_timely_response": "Sem resposta atempada",
            "location_refresh_command_received_no_tracker_yet": "Comando recebido, a aguardar o rastreador",
            "location_refresh_phone_ack_no_tracker_update": "O telemóvel confirmou mas o rastreador não se atualizou",
            "location_refresh_no_phone_ack": "Sem confirmação do telemóvel",
            "location_refresh_no_response_final": "Sem resposta antes de a janela tardia expirar",
            "location_refresh_paused_alarm_not_disarmed": "Atualização da localização em pausa porque o alarme não está desarmado",
            "location_refresh_response_fresh": "Atualização recente da localização observada",
            "location_refresh_response_late": "Atualização tardia da localização observada",
            "location_refresh_no_response": "Sem resposta à atualização da localização",
            "departure_episode_started": "Episódio de saída iniciado",
            "departure_grace_started": "Período de tolerância da saída iniciado",
            "departure_grace_cancelled": "Período de tolerância da saída cancelado",
            "departure_grace_completed": "Período de tolerância da saída concluído",
            "quick_arm_prompt_sent": "Pedido de Armar rápido enviado",
            "quick_arm_action_used": "Ação de Armar rápido utilizada",
            "auto_arm_requested": "Armar automático pedido",
            "arm_request_accepted": "Pedido de armar aceite",
            "arm_request_blocked": "Pedido de armar bloqueado",
            "arm_request_failed": "Pedido de armar falhou",
            "arm_request_skipped_already_armed": "Pedido de armar ignorado porque o alarme já estava armado",
            "profile_paused": "Perfil em pausa",
            "profile_resumed": "Perfil retomado",
            "profile_needs_attention": "O perfil requer atenção",
            "history_capacity_cleanup": "Limpeza por capacidade do histórico"
          },
          "detailTitle": "Detalhes da atividade de saída do telemóvel",
          "detail": {
            "event": "Evento",
            "time": "Hora",
            "outcome": "Resultado",
            "profile": "Perfil",
            "entity": "Pessoa ou rastreador",
            "state": "Mudança de estado",
            "category": "Categoria",
            "detailLevel": "Nível de detalhe",
            "reason": "Motivo",
            "coordinates": "Instantâneo de coordenadas",
            "safeSummaryParams": "Dados de resumo seguros",
            "safeDiagnostics": "Diagnóstico seguro",
            "privacyNote": "Esta vista de detalhe nunca guarda PIN, etiquetas, credenciais, tokens de notificação nem dados brutos dos rastreadores. Os instantâneos de coordenadas só aparecem se forem explicitamente ativados."
          },
          "disabledNotice": "O Histórico de atividade da saída do telemóvel está em pausa. O Armar por saída do telemóvel continua a funcionar normalmente, mas a nova atividade de diagnóstico não é registada.",
          "enabled": "Registar o histórico de atividade da saída do telemóvel",
          "enabledHelp": "Mantém um histórico de diagnóstico curto das mudanças de presença, pedidos de atualização, períodos de tolerância e resultados do armar por saída.",
          "longRetentionConfirm": "Uma retenção longa pode revelar rotinas do agregado e fazer crescer rapidamente o armazenamento. Continuar com este período de retenção?",
          "exactCoordinatesConfirm": "Os instantâneos de localização exata podem revelar padrões de deslocação do agregado e são guardados localmente até à limpeza. Ativar o armazenamento de coordenadas exatas?",
          "viewOnMap": "Ver no mapa de teste da zona Casa",
          "open": "Abrir histórico de atividade",
          "modalTitle": "Histórico de atividade da saída do telemóvel",
          "modalDescription": "Reveja as atualizações recentes dos rastreadores, os pedidos de atualização, os períodos de tolerância e os resultados do armar por saída sem carregar o registo completo na página principal.",
          "settings": "Definições do histórico",
          "advancedFilters": "Filtros",
          "calendarView": "Vista de calendário",
          "monthPrevious": "Mês anterior",
          "monthNext": "Mês seguinte",
          "calendarUnavailable": "A vista de calendário está temporariamente indisponível.",
          "coordinateMarker": "{count} localização",
          "selectedDay": "Dia selecionado: {day}",
          "noActivityForDay": "Não foi registada atividade de saída do telemóvel neste dia.",
          "lastActivity": "Última atividade",
          "noRecentActivity": "Sem atividade recente",
          "viewActivity": "Ver atividade",
          "closeDetail": "Fechar detalhe",
          "weekdays": {
            "sun": "Dom",
            "mon": "Seg",
            "tue": "Ter",
            "wed": "Qua",
            "thu": "Qui",
            "fri": "Sex",
            "sat": "Sáb"
          }
        },
        "warning": {
          "title": "A localização do telemóvel pode atrasar-se",
          "body": "O armar por saída do telemóvel depende das atualizações de presença do Home Assistant. Os telemóveis podem atrasar as atualizações de GPS em segundo plano devido à bateria, aos dados móveis, ao sistema operativo ou às limitações da Companion App. Teste esta funcionalidade com o seu próprio telemóvel antes de depender dela.",
          "learnMore": "Abrir guia de configuração e teste",
          "dismissForever": "Dispensar para sempre",
          "dismissConfirmBody": "Ocultar este aviso de fiabilidade do Armar por saída do telemóvel? Pode voltar a mostrá-lo em Sistema > Definições da interface."
        },
        "departureSystem": {
          "peerRefresh": "Pedir a outros telemóveis uma localização atualizada quando alguém sai",
          "peerRefreshHelp": "O armar espera até 60 segundos depois do período de tolerância pelas respostas. Os telemóveis com as atualizações de localização desativadas nunca são consultados.",
          "state": {
            "home": "Em casa",
            "away": "Fora",
            "unknown": "Desconhecido",
            "absent": "Ausente"
          },
          "unknownPhone": "um telemóvel",
          "wifiModes": {
            "wifi_only": "Só Wi-Fi",
            "wifi_or_location": "Wi-Fi ou localização",
            "wifi_and_location": "Wi-Fi e localização (mais seguro)"
          },
          "householdTitle": "Verificação do agregado",
          "reportingZones": "Apenas atualizações de zona",
          "createdOn": "Criado em {name}",
          "reportingOff": "Atualizações de localização desativadas",
          "exempt": "Ignora a verificação do agregado",
          "extraPeople": "Contar também estas pessoas:",
          "reportingInterval": "Atualiza a cada {minutes} min",
          "homeNetworks": "{count} redes Wi-Fi de casa",
          "departureGrace": "Raio de saída: {meters} m",
          "wifiArming": "Armar por Wi-Fi de casa",
          "exemptLabel": "Armar mesmo que haja outras pessoas em casa",
          "wifiGrace": "Minutos fora do Wi-Fi de casa",
          "unknownAsHome": "Contar como em casa os membros com localização desconhecida",
          "wifiOnlyAckRequired": "Confirme o aviso de só Wi-Fi antes de guardar.",
          "exemptAckRequired": "Confirme o aviso da verificação do agregado antes de guardar.",
          "wifiOnlyAck": "Compreendo o risco de armar apenas por Wi-Fi",
          "exemptAck": "Compreendo que esta regra pode armar o alarme com pessoas lá dentro",
          "unknownAsHomeWarning": "Se estiver ativado, um telemóvel desligado ou offline bloqueia todas as regras de saída.",
          "exemptHelp": "Ignora a verificação do agregado nesta regra. Use-a apenas nos modos Casa ou Noite.",
          "householdOffWarning": "A verificação do agregado está desativada: cada regra arma por si só, mesmo que mais alguém ainda esteja em casa.",
          "wifiArmingHelp": "{name} indica quando sai do Wi-Fi de casa. O RUBISE continua a decidir e a aplicar todas as verificações do agregado.",
          "wifiOnlyWarning": "O Wi-Fi pode cair por muitos motivos, como o reinício do router ou um sinal fraco. Só com Wi-Fi, o período de tolerância é a única proteção.",
          "householdHelp": "As regras de saída não armam enquanto qualquer outra pessoa acompanhada pelo RUBISE estiver em casa. Contam todas as pessoas vigiadas por uma regra, mais as que assinalar aqui."
        },
        "pausedAbsent": "Em pausa: ausente"
      },
      "operationalStates": {
        "active": "Pronto",
        "suspended": "Suspenso",
        "needs_attention": "Requer atenção",
        "invalid": "Inválido"
      },
      "issues": {
        "invalid_name": "O nome é inválido",
        "invalid_alarm_action": "A ação do alarme é inválida",
        "days_required": "Selecione pelo menos um dia da semana",
        "action_target_removed": "Um destino de ação foi removido",
        "invalid_time": "A hora programada é inválida",
        "approval_schedule_changed": "As alterações ao horário revogaram a aprovação",
        "recipe_changed_while_suspended": "A receita foi alterada enquanto estava suspensa",
        "approval_required": "É necessária a aprovação de um administrador",
        "approval_revoked": "A aprovação do administrador foi revogada",
        "action_target_purged": "Um destino de ação foi eliminado definitivamente",
        "invalid_timezone": "O fuso horário não é um fuso horário IANA válido",
        "scheduled_disarm_not_allowed": "O desarme programado não foi explicitamente permitido",
        "legacy_pin_migration_review_required": "É necessária uma revisão após remover a autoridade de PIN guardado antiga",
        "action_required": "Adicione pelo menos uma ação",
        "invalid_start_time": "A hora de início é inválida",
        "action_target_disabled": "Um destino de ação está desativado",
        "invalid_mode_filter": "O limite do modo de alarme é inválido",
        "id_required": "Falta o identificador da receita",
        "invalid_trigger_state": "Um estado disparador não é suportado",
        "invalid_action": "A definição da ação é inválida",
        "trigger_states_required": "Selecione pelo menos um estado do alarme ou uma regra de Alerta de sensor",
        "invalid_json_payload": "Os dados da ação não são JSON válido",
        "json_payload_must_be_object": "Os dados da ação têm de ser um objeto JSON",
        "invalid_event_action": "A ação de evento personalizado é inválida",
        "invalid_service_action": "A ação de serviço do Home Assistant é inválida",
        "too_many_actions": "A receita contém demasiadas ações",
        "action_payload_too_large": "Os dados da ação excedem o limite de tamanho",
        "no_end_action": "Uma hora de fim exige uma ação de fim explícita",
        "missing_event_type": "O nome do evento personalizado falta ou é inválido",
        "manual_action_acknowledgement_required": "Uma ação de compatibilidade exige a confirmação do administrador",
        "invalid_days": "Dias inválidos",
        "invalid_delay_seconds": "Atraso inválido",
        "invalid_cooldown_seconds": "Intervalo inválido",
        "invalid_date_range": "Intervalo de datas inválido",
        "invalid_time_window": "Janela horária inválida",
        "invalid_random_offset": "Desvio aleatório inválido",
        "invalid_recurrence": "Definição de repetição inválida",
        "nobody_home_requires_arm": "A verificação de ninguém em casa destina-se apenas a armar",
        "invalid_sensor_alert_rule_ids": "Uma regra de Alerta de sensor associada é inválida",
        "too_many_sensor_alert_rules": "Associe até 16 regras de Alerta de sensor"
      },
      "confirmDelete": "Eliminar {{name}}? O respetivo estado de execução também será removido.",
      "testUnnamedRecipe": "esta receita",
      "testLiveConfirm": "Este é um teste real de {{name}} e executará {{count}} ações reais. Pode acionar equipamento ligado ou alterar o estado do alarme. Continuar?",
      "testLiveConfirm_one": "Este é um teste real de {{name}} e executará {{count}} ação real. Pode acionar equipamento ligado ou alterar o estado do alarme. Continuar?",
      "time": {
        "automaticTimezone": "Usa automaticamente a hora do Home Assistant ({{timezone}}). As alterações de fuso horário e de formato de 12/24 horas aplicam-se sem editar este horário."
      },
      "dateRange": {
        "from": "De",
        "to": "Até",
        "label": "Limitar a datas",
        "badge": "{{start}} – {{end}}",
        "help": "Executa apenas entre estas datas e depois desativa-se."
      },
      "results": {
        "skipped_by_user": "Ignorado",
        "cooldown_active": "Intervalo",
        "household_home": "Estava alguém em casa",
        "householdHomeNamed": "{{name}} estava em casa",
        "outside_schedule": "Fora dos dias ou horas definidos",
        "mode_filter_inactive": "O modo do alarme não correspondia",
        "missed_while_offline": "Perdido enquanto o Home Assistant estava offline",
        "household_unavailable": "A presença do agregado não estava disponível",
        "state_changed_during_delay": "O estado do alarme mudou durante o atraso",
        "household_unknown": "A localização de um membro do agregado era desconhecida",
        "action_target_not_registered": "O dispositivo não está adicionado em Dispositivos → Ações do alarme",
        "action_target_unavailable": "O dispositivo está indisponível",
        "action_capability_changed": "O dispositivo já não suporta esta ação",
        "action_confirmation_required": "A ação tem de ser confirmada na receita",
        "action_target_excluded": "O dispositivo foi removido das Ações do alarme",
        "action_validation_failed": "As definições da ação não são adequadas ao dispositivo",
        "incomplete_action": "Uma ação está incompleta",
        "service_call_timeout": "O Home Assistant não confirmou a ação a tempo"
      },
      "repeat": {
        "once": "Uma vez",
        "date": "Data",
        "label": "Repetir",
        "weekly": "Todas as semanas",
        "onceOn": "Uma vez em {{date}}",
        "dateRequired": "Escolha a data de execução.",
        "onceHelp": "Executa uma vez nesta data e depois desativa-se. Pode voltar a armá-la depois."
      },
      "runOnce": {
        "rearm": "Ativar de novo",
        "badge": "Executa uma vez",
        "label": "Executar uma vez e depois desativar",
        "help": "Desativa-se depois da próxima execução bem-sucedida. Volte a armá-la para a usar de novo."
      },
      "skip": {
        "undo": "Anular salto",
        "skipNext": "Saltar a próxima execução",
        "skipping": "A saltar {{date}}"
      },
      "nobodyHome": {
        "badge": "Ninguém em casa",
        "label": "Só quando não está ninguém em casa",
        "help": "Usa o agregado da Saída do telemóvel ou, se não existir, todas as pessoas do Home Assistant. Se alguém estiver em casa, ou se a presença não puder ser verificada, não é armado nada."
      },
      "randomOffset": {
        "badge": "Aleatório ±{{minutes}} min",
        "label": "Desvio aleatório (minutos)",
        "help": "Desloca cada início e fim até este número de minutos, de forma diferente todos os dias, para que a casa não pareça automatizada. 0 desativa."
      },
      "reactionLimits": {
        "title": "Quando reagir",
        "delay": "Atraso (segundos)",
        "delayBadge": "Após {{seconds}} s",
        "cooldown": "Intervalo entre execuções (minutos)",
        "mode": "Só quando armado como",
        "cooldownBadge": "Intervalo {{minutes}} min",
        "window": "Só entre estas horas",
        "windowHelp": "O intervalo pode atravessar a meia-noite.",
        "modeHelp": "Verifica o modo em que o alarme foi armado.",
        "delayHelp": "Com atraso, as ações só são executadas se o alarme continuar no mesmo estado quando o atraso terminar.",
        "sensorAlertNote": "Num Alerta de sensor, o modo é o modo atual do alarme, e Só quando desarmado corresponde enquanto o alarme está desarmado. Depois de um atraso, as ações são executadas se a reação continuar ativa e ainda associada à regra."
      },
      "errors": {
        "invalid_recurrence": "Escolha uma definição de repetição válida.",
        "no_next_run": "Não há nenhuma próxima execução para saltar.",
        "date_range_in_past": "Esse intervalo de datas já terminou.",
        "invalid_delay_seconds": "O atraso tem de ser de 0 a 3600 segundos.",
        "invalid_time_window": "Escolha horas de início e de fim diferentes.",
        "once_date_in_past": "Essa data e hora já passaram.",
        "invalid_cooldown_seconds": "O intervalo tem de ser de 0 a 1440 minutos.",
        "invalid_random_offset": "O desvio aleatório tem de ser de 0 a 60 minutos.",
        "invalid_date_range": "Escolha uma data de início igual ou anterior à data de fim.",
        "scheduler_unavailable": "O agendador ainda não está em execução. Tente de novo dentro de instantes.",
        "nobody_home_requires_arm": "“Só quando não está ninguém em casa” destina-se apenas a armar.",
        "smart_arm_rule_revision_conflict": "Esta regra foi alterada noutro local, por exemplo na app RUBISE. Recarregue e tente de novo.",
        "tag_is_personal": "Esta é a etiqueta pessoal de alguém, por isso não pode executar ações.",
        "tag_already_used": "Outra etiqueta desta lista já a usa.",
        "tag_not_in_home_assistant": "O Home Assistant já não tem esta etiqueta.",
        "alarm_step_not_allowed": "Escolha o que o alarme faz em Alarme, não como ação."
      },
      "tags": {
        "help": "Leia uma etiqueta com um telemóvel ou um painel de alarme para a usar. Uma etiqueta nunca prova quem a leu, por isso desarmar é verificado tal como no botão Desarmar.",
        "empty": "Ainda não há etiquetas. Adicione uma para a porta de entrada, a mesa de cabeceira ou a garagem.",
        "add": "Nova etiqueta",
        "neverUsed": "Nunca usada",
        "lastUsed": "Última utilização: {{details}}",
        "alarmNone": "Deixar como está",
        "alarmSwitch": "Armar se estiver desarmado, desarmar se estiver armado",
        "alarmMode": "Armar neste modo",
        "actionsAfterAlarm": "Ações opcionais que são executadas depois de o alarme aceitar o pedido.",
        "homeAssistant": "Iniciar também automatizações do Home Assistant",
        "homeAssistantHelp": "O Home Assistant recebe uma etiqueta com este nome para as suas automatizações.",
        "who": "Quem a pode usar",
        "onPanel": "Num painel de alarme",
        "ask": "Perguntar quem é",
        "anyone": "Qualquer pessoa",
        "onPanelHelp": "Armar e desarmar pedem sempre um PIN ou uma etiqueta pessoal.",
        "anyoneWarning": "Qualquer pessoa junto ao painel pode executar estas ações, e uma delas abre algo ou executa um script.",
        "people": "Só estas pessoas",
        "devices": "Só nestes dispositivos",
        "noneIsAll": "Não escolha nada para permitir tudo.",
        "when": "Quando funciona",
        "onlyBetween": "Só entre estas horas",
        "ends": "Parar depois de uma data",
        "lastDay": "Último dia",
        "pause": "Pausa entre leituras (segundos)",
        "link": "A etiqueta",
        "linkRubise": "Autocolante ou código impresso RUBISE",
        "linkScanned": "Um autocolante ou código que já tinha",
        "linkHomeAssistant": "Etiqueta do Home Assistant “{{name}}”",
        "replace": "Substituir uma etiqueta perdida",
        "replaceBody": "O autocolante ou código impresso antigo deixa de funcionar quando guardar. Depois disso, grave ou imprima um novo.",
        "label": "Autocolante e código",
        "nothing": "Adicione uma ação ou escolha o que o alarme faz.",
        "start": {
          "title": "Começar com",
          "good_night": "Boa noite",
          "leaving": "Sair de casa",
          "home": "Estou em casa",
          "lights": "Luzes",
          "garage": "Garagem"
        },
        "nextScan": "Na leitura seguinte",
        "nextScanHelp": "Adicione ações aqui para a etiqueta alternar: uma leitura executa as ações acima e a seguinte executa estas.",
        "whenDisarming": "Ao desarmar",
        "whenDisarmingHelp": "Deixe vazio para executar as mesmas ações de quando arma.",
        "notify": "Avisar os administradores quando for usada",
        "notifyHelp": "Recebem um alerta no telemóvel com o nome da etiqueta, quem a usou e onde.",
        "readers": "Também nestes leitores",
        "readersHelp": "Se a etiqueta arma, desarma, abre algo ou pergunta quem é, a pessoa lê logo a seguir a sua própria etiqueta ou o dedo no leitor.",
        "labelHelp": "Imprima este código e coloque-o onde o vai usar. Se preferir gravar um autocolante NFC, abra a etiqueta na aplicação em Ferramentas > Etiquetas.",
        "personalNote": "As etiquetas que identificam uma pessoa estão no Gestor de credenciais.",
        "openCredentialManager": "Abrir o Gestor de credenciais"
      }
    },
    "system": {
      "statistics": "Estatísticas",
      "sensors": "Sensores",
      "zones": "Zonas",
      "alertRules": "Regras de alerta",
      "users": "Utilizadores",
      "uiSettings": "Definições da interface",
      "panelLanguage": "Idioma do painel",
      "panelLanguageHelp": "Aplica-se aos painéis RUBISE Home Alarm e Histórico do alarme. Os dispositivos de notificação mantêm o seu próprio idioma.",
      "ui": {
        "clockFormat": {
          "label": "Formato do relógio",
          "description": "Controla como as horas são mostradas nos painéis do RUBISE Home Alarm. A execução dos horários continua a usar a hora local do Home Assistant.",
          "options": {
            "auto": "Auto",
            "24h": "24 horas",
            "12h": "12 horas"
          }
        }
      },
      "historyAppearance": {
        "title": "Aspeto do Histórico do alarme",
        "description": "Escolha o tema de cores usado pelo painel nativo do Histórico do alarme. Os modos claro e escuro continuam a alternar dinamicamente dentro do Histórico do alarme.",
        "theme": {
          "label": "Tema do Histórico do alarme",
          "description": "Controla apenas as cores e os efeitos visuais do painel nativo do Histórico do alarme.",
          "options": {
            "blue": "Azul / Predefinido",
            "noir": "Noir",
            "red": "Vermelho",
            "gold": "Dourado",
            "green": "Verde",
            "pink": "Rosa",
            "barebones": "Essencial"
          },
          "optionDescriptions": {
            "blue": "Tema azul RUBISE predefinido, com paleta escura azul/índigo e paleta clara ciano.",
            "noir": "Paletas a preto e em tons de cinzento com um mínimo de matiz de cor.",
            "red": "Paleta escura vinho e paleta clara vermelho-escarlate.",
            "gold": "Paleta escura dourado-mel e paleta clara amarelo-dourado.",
            "green": "Paleta escura verde-esmeralda e paleta clara verde-lima.",
            "pink": "Paleta escura rosa-framboesa e paleta clara rosa-morango.",
            "barebones": "Modo rápido com paletas claras e escuras completas e sombras, brilhos, desfocagens, gradientes e animações reduzidos, para navegadores lentos ou painéis de parede."
          }
        },
        "themeUiElements": {
          "label": "Cores dos eventos do tema",
          "description": "Escolha se os controlos de categoria de evento mantêm as cores habituais ou combinam com o tema do Histórico selecionado.",
          "options": {
            "semantic": "Manter as cores dos eventos",
            "themed": "Combinar com o tema selecionado"
          },
          "optionDescriptions": {
            "semantic": "Os controlos de disparo do alarme, sensor disparado, evento de sensor e armar/desarmar mantêm as cores habituais da respetiva categoria.",
            "themed": "Os controlos de eventos adaptam-se ao tema selecionado para um aspeto mais unificado."
          }
        },
        "note": "Isto altera apenas o painel do Histórico do alarme. Não altera o painel de configuração principal nem o tema do Home Assistant."
      },
      "hideDisabledArmModes": "Ocultar modos de armar desativados",
      "hideDisabledArmModesHelp": "Mostrar apenas os modos ativados no painel de resumo",
      "sidebarPanels": "Painéis da barra lateral",
      "configurationPanel": "Painel de configuração do RUBISE Home Alarm",
      "configurationPanelHelp": "Alterne em Definições > Dispositivos e serviços > RUBISE Home Alarm > Configurar",
      "alarmHistoryPanel": "Painel do Histórico do alarme",
      "reloadIntegrationHelp": "Recarregue a integração para aplicar as alterações",
      "reloadIntegration": "Recarregar integração",
      "reloadPanelVisibility": "Aplicar as alterações de visibilidade dos painéis (atualiza a página)",
      "integratedRfBridge": "RF Bridge integrado",
      "integratedRfBridgeEnabled": "RF Bridge integrado ativado",
      "integratedRfBridgeEnabledHelp": "Ativa o emparelhamento interno, a ingestão e o registo RF em execução.",
      "consumeExternalRfBridgeEvents": "Entrada de eventos RF externos descontinuada",
      "consumeExternalRfBridgeEventsHelp": "O RUBISE já não consome eventos rf_bridge_* disparados externamente.",
      "emitCompatRfBridgeEvents": "Emitir eventos de compatibilidade externos",
      "emitCompatRfBridgeEventsHelp": "Publica a atividade RF integrada validada como eventos rf_bridge_* documentados para automatizações e outras integrações.",
      "createRfBinarySensors": "Criar entidades de sensor binário RF",
      "createRfBinarySensorsHelp": "Expõe os sensores RF integrados como entidades binary_sensor do Home Assistant.",
      "pairingWindowSeconds": "Segundos da janela de emparelhamento",
      "pairingWindowSecondsHelp": "Durante quanto tempo a janela de aprendizagem fica aberta antes do período de tolerância.",
      "pairingSafetyEnabled": "Janela de segurança do emparelhamento ativada",
      "pairingSafetyEnabledHelp": "Aceita um curto período de tolerância para rajadas tardias depois de a janela de emparelhamento principal fechar.",
      "pairingSafetySeconds": "Segundos da janela de segurança do emparelhamento",
      "pairingSafetySecondsHelp": "Duração do período de tolerância para rajadas tardias depois da janela de aprendizagem principal.",
      "maxStoredBursts": "Máximo de rajadas guardadas",
      "maxStoredBurstsHelp": "Limita a memória de rajadas retida, usada para diagnóstico e contexto de importação.",
      "integratedRuntime": "Execução integrada",
      "standaloneCompatRuntime": "Execução de entrada externa descontinuada",
      "pairedRfSensors": "Sensores RF emparelhados",
      "storedBursts": "Rajadas guardadas",
      "externalPlatforms": {
        "title": "Plataformas externas",
        "alarmEntity": "Entidade de alarme",
        "pinPolicy": "Política de PIN das plataformas externas",
        "pinPolicyHelp": "Controla como se comportam as chamadas de serviço alarm_control_panel do Home Assistant para o HomeKit, o Google Home e outras plataformas externas.",
        "codeRequiredForArming": "Código necessário para armar",
        "enabledModes": "Modos ativados",
        "configureInHomeAssistant": "Configure o HomeKit e o Google Home no Home Assistant, não aqui.",
        "noPinWarning": "O desarme sem PIN está ativado para as plataformas externas. Use-o apenas se a sua instância do Home Assistant, os assistentes de voz e a rede forem totalmente de confiança.",
        "policies": {
          "armWithoutPin": "Armar sem PIN, desarmar com PIN",
          "alwaysRequirePin": "Exigir sempre PIN",
          "noPinRequired": "Permitir armar e desarmar sem PIN"
        }
      },
      "systemInfo": "Informação do sistema",
      "haVersion": "Versão do Home Assistant",
      "alarmState": "Estado do alarme",
      "integration": "Integração",
      "alwaysOn": "ATIVADO",
      "officialLanguages": "Idiomas oficiais",
      "funStyles": "Estilos divertidos",
      "selectedLanguage": "Idioma selecionado: {{language}}",
      "description": "Descrição: {{description}}",
      "panelTabs": {
        "title": "Separadores do painel",
        "description": "Escolha que separadores de configuração aparecem na navegação superior. Ocultar um separador não desativa essa funcionalidade nem elimina as suas definições.",
        "alwaysVisible": "Sempre visível",
        "showAll": "Mostrar todos",
        "hideIntegrationManagers": "Ocultar gestores de integração",
        "errorCannotHideAll": "Tem de continuar visível pelo menos um separador configurável.",
        "errorInvalidTabs": "Um ou mais IDs de separadores não são válidos."
      },
      "smartCardSetup": {
        "title": "Cartão inteligente RUBISE Home Alarm",
        "description": "Configure o moderno cartão de alarme RUBISE no seu painel de controlo do Home Assistant. A entidade de alarme predefinida do Home Assistant continua a funcionar em segundo plano.",
        "profile": {
          "expert": {
            "title": "Avançado",
            "description": "Regista apenas o cartão. Ideal se preferir editar os painéis de controlo por si.",
            "action": "Aplicar configuração avançada"
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Adiciona o cartão RUBISE à Visão geral e oculta o cartão de alarme predefinido do Home Assistant onde for suportado.",
            "action": "Aplicar configuração recomendada"
          },
          "compatibility": {
            "title": "Compatibilidade",
            "description": "Adiciona o cartão RUBISE mas mantém também visível o cartão de alarme predefinido do Home Assistant.",
            "action": "Aplicar configuração de compatibilidade"
          }
        },
        "resource": {
          "title": "Recurso do cartão",
          "register": "Registar recurso do cartão inteligente",
          "installed": "Instalado",
          "missing": "Em falta",
          "needsReload": "Recarregamento necessário",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido"
        },
        "dashboard": {
          "title": "Cartão do painel de controlo",
          "add": "Adicionar o cartão inteligente RUBISE à Visão geral",
          "remove": "Remover o cartão criado pelo RUBISE",
          "added": "Adicionado",
          "notAdded": "Não adicionado",
          "alreadyExists": "Já existe",
          "manualRequired": "Configuração manual necessária",
          "target": "Painel de controlo de destino",
          "unknown": "Desconhecido"
        },
        "defaultCard": {
          "title": "Cartão de alarme predefinido do Home Assistant",
          "hide": "Ocultar o cartão de alarme predefinido do Home Assistant",
          "show": "Mostrar o cartão de alarme predefinido do Home Assistant",
          "visible": "Visível",
          "hidden": "Oculto",
          "notSupported": "Não suportado",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido",
          "description": "Mantém a entidade de alarme, as automatizações, os serviços e o histórico a funcionar, mas oculta o cartão predefinido dos painéis de Visão geral automáticos onde for suportado."
        },
        "actions": {
          "check": "Verificar configuração",
          "copyYaml": "Copiar YAML manual do cartão",
          "copyResource": "Copiar URL do recurso",
          "copied": "Copiado",
          "openHelp": "Abrir ajuda da configuração"
        },
        "manual": {
          "title": "Configuração manual",
          "description": "Use estes detalhes se o Home Assistant não puder atualizar o painel de controlo automaticamente com segurança."
        },
        "result": {
          "applied": "Configuração do cartão inteligente aplicada.",
          "expertApplied": "Configuração avançada do cartão inteligente aplicada.",
          "recommendedApplied": "Configuração recomendada do cartão inteligente aplicada.",
          "compatibilityApplied": "Configuração de compatibilidade do cartão inteligente aplicada.",
          "resourceRegistered": "Recurso do cartão inteligente registado.",
          "cardAdded": "Cartão RUBISE adicionado à Visão geral.",
          "cardRemoved": "Cartão criado pelo RUBISE removido.",
          "defaultHidden": "Cartão de alarme predefinido do Home Assistant oculto.",
          "defaultShown": "Cartão de alarme predefinido do Home Assistant mostrado.",
          "noDuplicate": "Já existe um cartão RUBISE Home Alarm neste painel de controlo.",
          "notManaged": "Este cartão não foi criado pelo RUBISE e não será removido automaticamente.",
          "manualFallback": "A configuração automática não foi possível. Ainda pode adicionar o cartão manualmente.",
          "notSafe": "Não foi possível alterar este painel de controlo com segurança, por isso não foram feitas alterações automáticas.",
          "reloadRequired": "Registado",
          "copied": "Copiado",
          "copyFailed": "A cópia falhou.",
          "statusFailed": "Não foi possível verificar o estado da configuração.",
          "actionFailed": "A ação de configuração do cartão inteligente falhou.",
          "ok": "Concluído.",
          "registered": "Recurso do cartão inteligente registado.",
          "updated": "Recurso do cartão inteligente atualizado.",
          "removed": "Cartão criado pelo RUBISE removido.",
          "hidden": "Cartão de alarme predefinido do Home Assistant oculto.",
          "visible": "Cartão de alarme predefinido do Home Assistant mostrado.",
          "notFound": "Não foi encontrado nenhum cartão criado pelo RUBISE.",
          "addFailed": "Não foi possível adicionar o cartão RUBISE automaticamente.",
          "manualRequired": "Configuração manual necessária.",
          "targetViewMissing": "A vista do painel de controlo de destino não foi encontrada.",
          "entityNotFound": "A entidade de alarme não foi encontrada no registo de entidades.",
          "notManagedOrEdited": "O cartão criado pelo RUBISE foi editado ou não pôde ser verificado, por isso não foi removido automaticamente.",
          "defaultNotHiddenCardMissing": "O cartão predefinido não foi ocultado porque o cartão RUBISE não pôde ser verificado primeiro.",
          "invalidProfile": "Perfil de configuração do cartão inteligente desconhecido."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Cartão de alarme",
          "description": "Personalize o cartão de alarme RUBISE e a configuração do painel de controlo no separador dedicado Cartão de alarme.",
          "open": "Abrir Cartão de alarme"
        }
      },
      "guidedSetup": {
        "title": "Configuração guiada",
        "heading": "Executar a configuração guiada do alarme",
        "description": "Reveja em qualquer altura a lista de verificação da configuração principal do alarme: utilizadores, zonas, sensores, modos de armar, notificações, destinos de ação, histórico e o cartão de alarme inteligente.",
        "run": "Executar configuração guiada",
        "lastCompleted": "Última conclusão: {{time}}",
        "never": "nunca"
      },
      "warnings": {
        "title": "Avisos",
        "phoneDepartureReliability": "Aviso de fiabilidade do Armar por saída do telemóvel",
        "phoneDepartureReliabilityHelp": "Mostra de novo o aviso amarelo de configuração se tiver sido dispensado na página do Armar por saída do telemóvel.",
        "showPhoneDepartureReliabilityAgain": "Mostrar aviso de novo"
      },
      "storageHealth": {
        "status": "Estado",
        "needsAttention": "Requer atenção",
        "schema": "Esquema",
        "issues": "Problemas",
        "notCommitted": "Não confirmado",
        "classification": "Classificação",
        "lastMigration": "Última ponte antiga",
        "committed": "Confirmado e verificado",
        "openRecovery": "Abrir cópia de segurança e recuperação",
        "downloadDiagnostics": "Transferir diagnóstico seguro",
        "loadFailed": "O estado do armazenamento está temporariamente indisponível.",
        "description": "Validação só de leitura do armazenamento ativo do RUBISE. A validação nunca reescreve, repõe nem migra dados.",
        "title": "Estado do armazenamento",
        "valid": "Válido",
        "validate": "Validar agora",
        "recommended": "Recomendado",
        "categories": {
          "access": "Acesso ao armazenamento",
          "integrity": "Integridade do armazenamento",
          "general": "Validação do armazenamento",
          "schema": "Esquema ou migração",
          "orphaned": "Dados órfãos ou antigos"
        },
        "unknownIssue": "O RUBISE encontrou uma situação no armazenamento que requer revisão.",
        "guidance": {
          "access": "Verifique as permissões de armazenamento do Home Assistant e o espaço livre em disco e valide de novo.",
          "orphaned": "Reveja o item antes da retirada. Não remova armazenamento ativo apenas com base no nome.",
          "schema": "Crie uma cópia de segurança e depois reveja o diagnóstico da migração antes de alterar ou retirar armazenamento.",
          "integrity": "Transfira o diagnóstico seguro e restaure uma cópia de segurança em bom estado se a validação continuar a falhar.",
          "general": "Transfira o diagnóstico seguro e reveja os detalhes da validação antes de alterar o armazenamento."
        },
        "retained": "Retida",
        "notPresent": "Inexistente",
        "layout": "Estrutura do armazenamento",
        "migrationRecovery": "Recuperação pré-migração",
        "removeMigrationRecovery": "Remover recuperação da migração",
        "removeRecoveryFailed": "Não foi possível remover a cópia de recuperação da migração.",
        "removeRecoveryPrompt": "Escreva REMOVE MIGRATION RECOVERY para remover definitivamente a cópia de recuperação pré-migração retida.",
        "recoverAlarmState": "Recuperar estado do alarme",
        "recoverAlarmStateHelp": "O alarme está numa transição de armar. Isto retoma o respetivo temporizador ou conclui uma transição expirada; nunca arma antes do prazo.",
        "transitionRecoveryFailed": "Não foi possível recuperar o estado do alarme."
      },
      "navigation": {
        "interface": "Interface",
        "label": "Secções do sistema",
        "activitySaving": "Atividade e gravação",
        "securityRecovery": "Segurança e recuperação",
        "systemDiagnostics": "Sistema e diagnóstico"
      },
      "help": {
        "title": "Guia das definições do sistema",
        "description": "Os controlos da interface alteram apenas a apresentação. Os controlos de gravação e de plataforma afetam o comportamento em segundo plano. Segurança e recuperação contém a administração protegida, as cópias de segurança, a validação do armazenamento e os registos de auditoria. Diagnóstico contém informação de configuração e de execução. As definições do RF Bridge estão agora no separador RF Bridge."
      },
      "subtitle": "Organize as preferências da interface, a atividade e a gravação, a segurança e a recuperação, e as ferramentas de diagnóstico.",
      "sync": {
        "status": "Estado",
        "copyDiagnostics": "Copiar diagnóstico seguro",
        "copied": "Copiado",
        "online": "Online",
        "connection": "Ligação",
        "states": {
          "synchronized": "Sincronizado",
          "reconciling": "A sincronizar",
          "conflict": "Revisão necessária",
          "stale": "Verificação da revisão necessária",
          "error": "Erro de sincronização",
          "offline": "Offline"
        },
        "notAvailable": "Não disponível",
        "reconcileNow": "Sincronizar agora",
        "keepLocal": "Manter edições locais",
        "lastChecked": "Última verificação da revisão",
        "lastReconciled": "Última reconciliação",
        "title": "Sincronização do painel",
        "revision": "Revisão da configuração",
        "conflictTitle": "Alterações externas detetadas",
        "discardLocal": "Descartar edições locais e sincronizar",
        "copyFailed": "Não foi possível copiar o diagnóstico de sincronização.",
        "conflictDescription": "Este painel tem edições por guardar. Manter edições locais reaplica-as sobre a configuração mais recente do servidor; descartar remove-as.",
        "description": "Mantém a configuração e o estado do alarme em direto atualizados sem recarregar o painel nem descartar edições locais.",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Acesso a partir da app RUBISE",
        "help": "Só os perfis de administrador RUBISE em telemóveis pessoais ativos podem abrir a Configuração e o Histórico do alarme.",
        "allowUsers": "Permitir que os perfis de Utilizador abram a Configuração",
        "usersHelp": "Os administradores podem abrir ambos os painéis. Os utilizadores em telemóveis pessoais ativos podem abrir a Configuração. Os convidados nunca têm acesso.",
        "configLockRecommendation": "Isto concede acesso total à configuração. Recomenda-se o Bloqueio da configuração para proteger as alterações. Os convidados nunca têm acesso.",
        "allowUsersHistory": "Permitir que os perfis de Utilizador abram o Histórico do alarme",
        "historyUsersHelp": "Requer que o Histórico do alarme esteja ativado. O acesso à Configuração é independente. Os convidados não têm acesso.",
        "options": {
          "all": "Acesso direto",
          "elevation": "Confirmação necessária",
          "disabled": "Não permitido"
        },
        "optionDescriptions": {
          "all": "Os perfis permitidos podem abrir diretamente.",
          "elevation": "Confirme com o desbloqueio do telemóvel ou o PIN de administrador.",
          "disabled": "Não permitido"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Antes do restauro",
          "manual": "Cópia manual",
          "recovery": "Cópia de recuperação",
          "pre_import": "Antes da importação",
          "scheduled": "Cópia programada"
        }
      },
      "pushServices": {
        "title": "Serviços de push",
        "description": "Como os alertas na nuvem chegam aos telemóveis quando o RUBISE não está ligado ao Home Assistant. Cada telemóvel escolhe em Definições > Avançado > Prontidão do envio > Serviço push. Os alertas são encriptados de ponta a ponta, qualquer que seja o serviço que os transporte.",
        "saved": "Guardado. Os telemóveis já podem escolher o projeto Firebase desta casa.",
        "removed": "Removido. Os telemóveis que o usavam passam a Só local até escolherem outro serviço.",
        "updated": "Atualizado.",
        "service": {
          "rubiseCloud": "Nuvem RUBISE",
          "homeFirebase": "Projeto Firebase desta casa",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Só local"
        },
        "homeFirebase": {
          "title": "Projeto Firebase desta casa",
          "description": "O Home Assistant envia os alertas através do seu próprio projeto Firebase, sem nenhum gateway RUBISE pelo meio. A Google continua a transportá-los.",
          "project": "Projeto",
          "sender": "Envia como",
          "remove": "Remover",
          "keyWarning": "A chave da conta de serviço pode enviar notificações como o seu projeto. O Home Assistant mantém-na privada e nunca a volta a mostrar nem a inclui em cópias de segurança.",
          "keyFile": "Chave da conta de serviço (JSON)",
          "clientFile": "google-services.json",
          "save": "Usar este projeto"
        },
        "unifiedpush": {
          "title": "Permitir UnifiedPush",
          "description": "Os telemóveis podem usar um distribuidor UnifiedPush, como o ntfy, para que nenhum serviço da Google transporte os alertas. O endereço tem de usar https."
        },
        "phones": {
          "title": "Telemóveis",
          "unavailable": "não disponível nesta casa"
        },
        "errors": {
          "projectMismatch": "Os dois ficheiros pertencem a projetos Firebase diferentes.",
          "keyInvalid": "Isso não é um ficheiro de chave de conta de serviço do Firebase.",
          "clientInvalid": "Esse google-services.json não tem nenhuma app Android para eu.rubise.homealarm.",
          "keyRefused": "A Google recusou esta chave. Verifica se ainda está ativa e se pode enviar com o Firebase Cloud Messaging.",
          "googleUnreachable": "A Google não conseguiu verificar esta chave, por isso nada foi alterado. Verifica a ligação do Home Assistant à internet e tenta de novo.",
          "failed": "Não foi possível alterar os serviços de push. Tente de novo.",
          "filesRequired": "Escolha os dois ficheiros.",
          "fileTooLarge": "Estes ficheiros nunca têm mais de 64 KB.",
          "notJson": "Um dos ficheiros não é JSON válido."
        }
      },
      "safetyDisclaimer": "Aviso de segurança",
      "disclaimerAccepted": "Aceite em {{date}} (versão {{version}})",
      "disclaimerNotAccepted": "Ainda não aceite — reveja-o em Definições › Reparações"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Sensores RF integrados, emparelhamento e diagnóstico",
      "disabledNotice": "O RF Bridge integrado está desativado. Pode continuar a rever aqui os dados do registo e o diagnóstico, mas o emparelhamento e as ações de ingestão em direto ficam bloqueados até o ativar nas Definições do RF Bridge.",
      "refreshed": "Dados do RF Bridge atualizados.",
      "views": {
        "overview": "Resumo",
        "pairing": "Emparelhamento",
        "sensors": "Sensores",
        "importExport": "Importar / Exportar",
        "diagnostics": "Diagnóstico",
        "help": "Ajuda",
        "settings": "Definições"
      },
      "navSections": "Secções do RF Bridge",
      "startPairing": "Iniciar emparelhamento",
      "refreshSensors": "Atualizar sensores",
      "exportSensors": "Exportar sensores",
      "downloadDiagnostics": "Transferir diagnóstico",
      "openLiveView": "Abrir vista em direto",
      "notices": {
        "liveOpened": "Atividade de sensores em direto aberta.",
        "liveEnabled": "Atividade de sensores em direto ativada.",
        "livePaused": "Atividade de sensores em direto em pausa.",
        "liveClosed": "Atividade de sensores em direto fechada.",
        "liveRefreshed": "Atividade de sensores em direto atualizada.",
        "pairingStarted": "Janela de emparelhamento iniciada{{suffix}}.",
        "manualCreated": "Sensor manual criado como {{sensorId}}.",
        "metadataUpdated": "Metadados do sensor atualizados.",
        "resetDone": "{{name}} foi reposto no modo {{mode}}.",
        "codesUpdated": "Códigos atualizados.",
        "codesUpdatedResetRecommended": "Códigos atualizados. Recomenda-se repor a aprendizagem quando há alterações significativas da assinatura.",
        "importFileLoaded": "Ficheiro de importação {{name}} carregado. Valide-o antes de aplicar.",
        "invalidJson": "O ficheiro selecionado não é JSON válido.",
        "chooseImportFile": "Escolha primeiro um ficheiro de importação.",
        "importPreviewUpdated": "Pré-visualização da importação atualizada.",
        "importComplete": "Importação concluída. Adicionados: {{added}}, substituídos: {{replaced}}, ignorados: {{skipped}}.",
        "noExistingSignatureMatch": "Sem correspondência com uma assinatura existente",
        "exactSignatureMatch": "A assinatura exata já existe{{suffix}}",
        "overlappingSignatureMatch": "Existe uma assinatura sobreposta{{suffix}}",
        "onSensor": " em {{name}}",
        "anomalyUpdated": "Anomalia atualizada.",
        "anomaliesDismissed": "Anomalias dispensadas.",
        "guidedPairingSaved": "O emparelhamento guiado guardou {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} foi removido do RF Bridge. Pode restaurá-lo mais tarde.",
        "resetLearningTitle": "Repor aprendizagem",
        "resetLearningAndOverrideTitle": "Repor aprendizagem e limpar substituição",
        "resetLearningMessage": "Mantém a propriedade e o tipo de utilizador, mas limpa o estado aprendido em execução.",
        "resetLearningAndOverrideMessage": "Mantém a propriedade, mas limpa o estado aprendido em execução e a substituição do tipo de utilizador.",
        "deleteSensorTitle": "Eliminar sensor",
        "deleteSensorMessage": "Eliminar {{name}}? Isto remove o sensor emparelhado e o respetivo modelo aprendido.",
        "editCodesTitle": "Editar códigos emparelhados",
        "editCodesMessage": "Alterar os códigos emparelhados pode prejudicar o reconhecimento, invalidar o comportamento aprendido e pode exigir a reposição da aprendizagem.",
        "editCodesAcknowledge": "Compreendo que isto pode prejudicar o reconhecimento",
        "fullReplaceTitle": "Importação com substituição total",
        "fullReplaceMessage": "Isto vai substituir o conjunto atual de sensores pelos sensores importados.",
        "replaceAll": "Substituir tudo",
        "replaceAllTyped": "SUBSTITUIR TUDO",
        "currentSensors": "Sensores atuais: {{count}}",
        "currentSensors_one": "Sensores atuais: {{count}}",
        "incomingSensors": "Sensores a importar: {{count}}",
        "incomingSensors_one": "Sensores a importar: {{count}}",
        "replaceConflictsTitle": "Substituir sensores em conflito",
        "replaceConflictsMessage": "Isto pode substituir sensores existentes que partilhem assinaturas sobrepostas com a importação.",
        "applyImport": "Aplicar importação",
        "sensorId": "ID do sensor: {{id}}",
        "type": "Tipo: {{type}}",
        "signature": "Assinatura: {{signature}}",
        "currentSignature": "Assinatura atual: {{signature}}",
        "typeToContinue": "Escreva {{value}} para continuar",
        "lifecycleDone": "Ação do ciclo de vida do sensor RF concluída: {{action}}.",
        "lifecycleForget": "Esquecer filtragem",
        "lifecycleIrreversibleMessage": "Esta ação não consegue restaurar automaticamente a configuração RF anterior.",
        "lifecyclePreviewFailed": "A pré-visualização do ciclo de vida do RF Bridge falhou",
        "lifecyclePurge": "Eliminar configuração definitivamente",
        "lifecycleRestore": "Restaurar desativado",
        "lifecycleRestoreMessage": "Os registos RUBISE derivados serão recriados sem autoridade de disparo.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Resumo do sistema",
        "systemSummaryDescription": "Inventário atual do RF Bridge e cobertura de reconhecimento.",
        "pairedSensors": "Sensores emparelhados",
        "manualOverrides": "Substituições manuais",
        "sensorsWithWarnings": "Sensores com avisos",
        "pairingStatus": "Estado do emparelhamento",
        "pairingStatusDescription": "Estado atual do emparelhamento e o resultado mais recente.",
        "pairingIdle": "Emparelhamento inativo",
        "recentActivitySnapshot": "Instantâneo da atividade recente",
        "recentActivityDescription": "Sensores vistos mais recentemente na última atualização.",
        "noRecentActivity": "Sem instantâneo de atividade recente",
        "liveViewHint": "Use Sensores > Vista em direto para monitorizar a atividade dos sensores em tempo real.",
        "sensorHealth": "Saúde dos sensores / avisos",
        "sensorHealthDescription": "Abra os grupos de avisos e os sensores que requerem revisão.",
        "diagnosticsHint": "Os detalhes avançados de anomalias e de aprendizagem estão disponíveis no Diagnóstico.",
        "quickActions": {
          "title": "Ações rápidas",
          "description": "Ações comuns de manutenção do RF Bridge.",
          "pair": {
            "title": "Emparelhar um sensor",
            "description": "Abra a janela de emparelhamento e aprenda um novo sensor RF."
          },
          "sensors": {
            "title": "Rever sensores",
            "description": "Pesquise, inspecione e gira os sensores RF emparelhados."
          },
          "importExport": {
            "title": "Cópia de segurança ou restauro",
            "description": "Exporte os sensores RF emparelhados ou valide um ficheiro de importação."
          },
          "diagnostics": {
            "title": "Diagnóstico",
            "description": "Reveja os avisos e transfira o diagnóstico do RF Bridge."
          }
        },
        "quickActionsDescription": "Ações comuns de manutenção do RF Bridge.",
        "remaining": "Faltam {{seconds}} s",
        "status": {
          "title": "Estado do RF Bridge",
          "description": "Inventário atual do RF Bridge e cobertura de reconhecimento."
        },
        "runtime": "Execução",
        "recentActivityCount": "Atividade recente",
        "warnings": {
          "title": "Avisos"
        },
        "recentActivity": {
          "title": "Instantâneo da atividade recente",
          "description": "Sensores vistos mais recentemente na última atualização.",
          "emptyTitle": "Sem instantâneo de atividade recente",
          "emptyDescription": "Use Sensores > Vista em direto para monitorizar a atividade dos sensores em tempo real."
        },
        "noWarnings": "Sem avisos de sensores do RF Bridge.",
        "warningGroups": {
          "mappingPending": "Aberto/fechado ainda por saber",
          "modeBlocked": "Bloqueado pelo modo",
          "suppressed": "Filtrado",
          "needsReview": "Requer revisão",
          "noTriggerAnchor": "Sem âncora de disparo",
          "anomaly": "Anomalia",
          "override": "Substituição",
          "sliceEmpty": "Fatia vazia",
          "codeEvidence": "Evidência de código"
        }
      },
      "live": {
        "title": "Atividade de sensores em direto",
        "description": "Deteções de sensores em tempo real enquanto esta gaveta está aberta.",
        "emptyTitle": "Ainda sem atividade de sensores em direto",
        "emptyDescription": "Dispare um sensor enquanto esta gaveta está aberta para ver a atividade a aparecer aqui."
      },
      "importExport": {
        "exportTitle": "Exportar",
        "exportDescription": "Transfira os sensores emparelhados atuais ou um instantâneo de diagnóstico.",
        "exportSensors": "Exportar sensores",
        "downloadDiagnostics": "Transferir diagnóstico",
        "importTitle": "Importar",
        "importDescription": "Selecione um ficheiro JSON de sensores e valide-o antes de aplicar.",
        "chooseJson": "Escolher JSON de sensores",
        "validateImport": "Validar importação",
        "previewTitle": "Pré-visualizar / aplicar",
        "previewDescription": "Reveja as alterações a importar e escolha como aplicá-las.",
        "safe": "Seguros",
        "duplicates": "Duplicados",
        "conflicts": "Conflitos",
        "addSafe": "Adicionar seguros",
        "replaceConflicts": "Substituir conflitos",
        "fullReplace": "Substituição total",
        "fullReplaceWarning": "A substituição total remove e substitui os sensores existentes.",
        "applyImport": "Aplicar importação",
        "noPreviewTitle": "Ainda sem pré-visualização da importação",
        "noPreviewDescription": "Escolha um ficheiro e valide-o para pré-visualizar as alterações.",
        "table": {
          "nameId": "Nome / ID",
          "type": "Tipo",
          "action": "Ação",
          "reason": "Motivo"
        },
        "backup": {
          "title": "Cópia de segurança",
          "description": "Exporte os sensores RF emparelhados ou transfira um instantâneo de diagnóstico."
        },
        "restore": {
          "title": "Restauro",
          "description": "Escolha um ficheiro JSON de sensores e valide-o antes de aplicar alterações."
        },
        "noPreview": "Ainda sem pré-visualização da importação."
      },
      "diagnostics": {
        "emptyTitle": "Nenhum diagnóstico carregado",
        "emptyDescription": "Use atualizar ou transferir para carregar o instantâneo de diagnóstico mais recente.",
        "snapshotSummary": "Resumo do instantâneo",
        "snapshotDescription": "Totais do ambiente do Home Assistant e do instantâneo do RF Bridge.",
        "generated": "Gerado",
        "haVersion": "Versão do HA",
        "python": "Python",
        "timeZone": "Fuso horário",
        "totalSensors": "Total de sensores",
        "uniqueCodes": "Códigos RF únicos",
        "dominantCodes": {
          "title": "Códigos RF dominantes"
        },
        "sensorSummary": "Resumo do diagnóstico dos sensores",
        "sensorSummaryDescription": "Sensores emparelhados com grupos de avisos atuais.",
        "anomalies": "Anomalias",
        "codeEvidence": "Evidência de código",
        "sliceEmpty": "Fatia vazia",
        "downloadTitle": "Transferir / diagnóstico em bruto",
        "downloadDescription": "Transfira o instantâneo ou inspecione os dados de diagnóstico em bruto.",
        "downloadJson": "Transferir JSON do diagnóstico",
        "rawJson": "JSON do diagnóstico em bruto",
        "snapshot": {
          "title": "Resumo do instantâneo"
        },
        "warnings": {
          "title": "Avisos dos sensores"
        },
        "dominantCodesDescription": "Códigos RF observados com mais frequência no instantâneo de diagnóstico atual.",
        "noDominantCodes": "Sem códigos RF dominantes neste instantâneo.",
        "showingTopCodes": "A mostrar os principais códigos RF.",
        "anomalyReview": {
          "title": "Revisão de anomalias",
          "description": "Reveja códigos RF que parecem relacionados com sensores emparelhados mas não são códigos de disparo de confiança.",
          "empty": "Sem anomalias RF por resolver.",
          "unresolved": "Por resolver",
          "associated": "Associado",
          "dismissed": "Dispensado",
          "doesNotTrigger": "Não dispara o alarme",
          "associateNonTriggering": "Associar como sem disparo",
          "dismiss": "Dispensar",
          "restore": "Restaurar",
          "unassociate": "Desassociar",
          "markAsBattery": "Marcar como bateria",
          "markAsTamper": "Marcar como antissabotagem",
          "autoEvidenceNote": "A evidência automática apenas assinala possíveis códigos acompanhantes ou de estado. Um tipo de antissabotagem ou de estado tem de ser confirmado manualmente ou por evidência explícita do dispositivo. O RF Bridge não consegue detetar bateria fraca.",
          "seenInLastActivations": "Visto em {{count}} das últimas {{total}} ativações aceites",
          "seenInLastActivations_one": "Visto em {{count}} das últimas {{total}} ativações aceites"
        }
      },
      "detail": {
        "selectTitle": "Selecione um sensor",
        "selectDescription": "Escolha um sensor da lista para o inspecionar aqui.",
        "summary": "Resumo",
        "summaryDescription": "Gira a identidade do sensor e os metadados de substituição.",
        "name": "Nome",
        "nameHelp": "Nome apresentado no painel",
        "userTypeOverride": "Substituição do tipo de utilizador",
        "userTypeOverrideHelp": "Substituição manual opcional. Deixe por definir para manter o comportamento inferido.",
        "useInferredType": "Usar tipo inferido",
        "sensorId": "ID do sensor",
        "effectiveType": "Tipo efetivo",
        "userType": "Tipo de utilizador",
        "inherited": "Herdado",
        "inferredType": "Tipo inferido",
        "managedZone": "Zona gerida",
        "managedOrigin": "Origem gerida",
        "confidence": "Confiança",
        "created": "Criado",
        "saveChanges": "Guardar alterações",
        "resetChanges": "Repor alterações",
        "alarmRouting": "Encaminhamento do alarme",
        "alarmRoutingDescription": "Como este sensor é atualmente avaliado pelo circuito do alarme.",
        "alarmState": "Estado do alarme",
        "currentArmMode": "Modo de armar atual",
        "triggerPathNow": "Caminho de disparo agora",
        "blockReason": "Motivo do bloqueio",
        "noTriggerContext": "Sem contexto de disparo ativo",
        "blocked": "Bloqueado",
        "notBlocked": "Não bloqueado",
        "recognition": "Reconhecimento",
        "recognitionDescription": "Autoridade de disparo atual e estado do reconhecimento.",
        "recognitionMode": "Modo de reconhecimento",
        "triggerGate": "Porta de disparo",
        "totalAttempts": "Total de tentativas",
        "recognizedBursts": "Rajadas reconhecidas",
        "suppressionRatio": "Taxa de supressão",
        "lastSuppressedReason": "Último motivo de supressão",
        "triggerCapableCodes": "Códigos capazes de disparar",
        "triggerCapableHelp": "Códigos autorizados a disparar este sensor",
        "associatedOnlyCodes": "Códigos só associados",
        "associatedOnlyHelp": "Códigos que lhe pertencem e que não são âncoras de disparo iniciais",
        "stateLearning": "Aprendizagem de estados",
        "stateLearningDescription": "Grupos de estados da porta, semântica e evidências de transição.",
        "stateKind": "Tipo de estado",
        "learningStatus": "Estado da aprendizagem",
        "semanticMapping": "Mapeamento semântico",
        "mappingReady": "Mapeamento pronto",
        "mappingSource": "Origem do mapeamento",
        "transitions": "Transições",
        "longIdleResolutions": "Resoluções de longa inatividade",
        "bucketA": "Sinal A",
        "bucketAHelp": "Grupo de estado atual A",
        "bucketB": "Sinal B",
        "bucketBHelp": "Grupo de estado atual B",
        "seedBucketA": "Sementes do grupo A",
        "seedBucketAHelp": "Sementes iniciais de emparelhamento do lado A",
        "seedBucketB": "Sementes do grupo B",
        "seedBucketBHelp": "Sementes iniciais de emparelhamento do lado B",
        "noStateTitle": "Sem modelo de estado persistente",
        "noStateDescription": "Este sensor não expõe atualmente um modelo de estado persistente.",
        "diagnosticsSummary": "Resumo do diagnóstico",
        "diagnosticsSummaryDescription": "Um resumo simples de sinais de execução mais profundos. Os detalhes completos estão no Diagnóstico.",
        "anomaliesDetected": "Anomalias detetadas",
        "recognitionSuppressions": "Supressões do reconhecimento",
        "sliceEmptyCount": "Contagem de fatias vazias",
        "advancedDiagnostics": "Diagnóstico avançado",
        "availableInDiagnostics": "Disponível no Diagnóstico",
        "viewDiagnostics": "Ver diagnóstico",
        "codes": "Códigos",
        "codesDescription": "Grupos de códigos de propriedade e de disparo, só de leitura.",
        "primarySignatureCodes": "Códigos primários / de assinatura",
        "primarySignatureHelp": "Âncoras primárias de propriedade",
        "baseline": "Base",
        "baselineHelp": "Códigos de base que lhe pertencem",
        "triggerCapable": "Capazes de disparar",
        "triggerCapableInitialHelp": "Âncoras de disparo iniciais",
        "secondaryAssociated": "Secundários / associados",
        "secondaryAssociatedHelp": "Códigos que lhe pertencem e que não disparam",
        "editPairedCodes": "Editar códigos emparelhados",
        "actionsDescription": "Operações de manutenção seguras, sensíveis e perigosas.",
        "safe": "Seguro",
        "sensitive": "Sensível",
        "dangerous": "Perigoso",
        "saveNameType": "Guardar nome/tipo",
        "resetLearning": "Repor aprendizagem",
        "resetLearningAndOverride": "Repor aprendizagem e limpar substituição",
        "deleteSensor": "Eliminar sensor",
        "openClosedOverride": "Substituição aberto / fechado",
        "needsBothSides": "Precisa primeiro dos dois lados A e B da porta",
        "mappingConfidence": "Confiança {{confidence}} - {{reason}}",
        "unmapped": "sem mapeamento",
        "swap": "Trocar",
        "automatic": "Automático",
        "lastSeen": "Visto pela última vez",
        "primaryCodes": "Códigos primários",
        "secondaryCodes": "Códigos secundários",
        "acceptedValues": "Valores aceites"
      },
      "codeList": {
        "none": "Nenhum",
        "codes": "Códigos",
        "copied": "{{title}} copiado"
      },
      "signature": {
        "title": "Editar códigos emparelhados",
        "warning": "As alterações da assinatura podem prejudicar o reconhecimento, invalidar o comportamento aprendido e podem exigir a reposição da aprendizagem depois.",
        "currentSignature": "Assinatura atual",
        "currentBaseline": "Base atual",
        "currentTriggerCodes": "Códigos atuais capazes de disparar",
        "proposedSignature": "Assinatura proposta",
        "added": "Adicionados",
        "removed": "Removidos",
        "validation": "Validação",
        "valid": "A assinatura parece válida",
        "invalid": "A assinatura não pode estar vazia",
        "likelyConflicts": "Prováveis conflitos",
        "exact": "exato",
        "overlap": "sobreposição",
        "acknowledge": "Compreendo que isto pode prejudicar o reconhecimento",
        "typeUpdate": "Escreva UPDATE para continuar",
        "saveCodes": "Guardar códigos",
        "discardConfirm": "Descartar as alterações da assinatura por guardar?"
      },
      "time": {
        "never": "Nunca",
        "none": "Nenhum",
        "noRecentActivity": "Sem atividade recente",
        "justNow": "Agora mesmo",
        "secondsAgo": "há {{count}} s",
        "secondsAgo_one": "há {{count}} s",
        "minutesAgo": "há {{count}} min",
        "minutesAgo_one": "há {{count}} min",
        "hoursAgo": "há {{count}} h",
        "hoursAgo_one": "há {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Aberto/fechado ainda por saber",
          "description": "Este sensor ainda precisa de revisão antes de o RUBISE conseguir classificar totalmente a sua atividade RF.",
          "effect": "O sensor pode ser reconhecido, mas alguns comportamentos podem ainda não ser de confiança.",
          "recommendedAction": "Abra Sensores e reveja o mapeamento do sensor."
        },
        "modeBlocked": {
          "label": "Bloqueado pelo modo",
          "description": "Este sensor tem atividade bloqueada para um ou mais modos de alarme.",
          "effect": "A atividade pode ser ignorada nos modos em que o sensor não pode disparar.",
          "recommendedAction": "Reveja as definições de modo do sensor e as atribuições de zona."
        },
        "suppressed": {
          "label": "Filtrado",
          "description": "Este sensor tem atividade que está atualmente filtrada pelas regras de segurança do RF Bridge.",
          "effect": "A atividade filtrada não será promovida a disparador de confiança.",
          "recommendedAction": "Abra o Diagnóstico e reveja a atividade RF recente antes de alterar o comportamento."
        },
        "needsReview": {
          "label": "Requer revisão",
          "description": "Este sensor tem comportamento aprendido ou metadados que devem ser verificados.",
          "effect": "O RUBISE pode continuar a funcionar, mas o sensor pode não estar classificado da melhor forma.",
          "recommendedAction": "Abra Sensores e confirme o tipo de sensor, a divisão e o comportamento de disparo."
        },
        "noTriggerAnchor": {
          "label": "Sem âncora de disparo",
          "description": "O RUBISE não identificou um código RF de confiança capaz de disparar para este sensor.",
          "effect": "O sensor pode não conseguir disparar o alarme até ser aprendido um código fiável.",
          "recommendedAction": "Dispare o sensor normalmente ou emparelhe-o de novo para que o RUBISE aprenda o código correto."
        },
        "common": {
          "whatItMeans": "O que significa:",
          "effect": "Efeito:",
          "recommendedAction": "O que fazer:"
        },
        "anomaly": {
          "label": "Anomalia",
          "description": "Este sensor emite códigos RF que não correspondem ao seu comportamento aprendido normal.",
          "effect": "Alguns códigos podem representar sinais de antissabotagem, de restabelecimento, de estado ou específicos do dispositivo.",
          "recommendedAction": "Reveja o Diagnóstico e decida se os códigos adicionais devem ficar só associados ou ser promovidos após evidências repetidas."
        },
        "override": {
          "label": "Substituição",
          "description": "Este sensor tem definições manuais que substituem o comportamento aprendido do RF Bridge.",
          "effect": "As escolhas manuais têm prioridade sobre a aprendizagem automática.",
          "recommendedAction": "Reveja o sensor se a substituição já não for necessária."
        },
        "sliceEmpty": {
          "label": "Fatia vazia",
          "description": "O RUBISE não conseguiu derivar uma fatia de ativação útil da atividade RF recente.",
          "effect": "A aprendizagem e o diagnóstico podem ter menos evidências para este sensor.",
          "recommendedAction": "Dispare o sensor de novo e reveja o Diagnóstico se o aviso persistir."
        },
        "codeEvidence": {
          "label": "Evidência de código",
          "description": "Este sensor tem evidências de código RF que ainda não são suficientemente fortes para promoção automática.",
          "effect": "O RUBISE manterá o código com cautela até a atividade repetida confirmar a sua função.",
          "recommendedAction": "Use o sensor normalmente e reveja se o código deve continuar só associado."
        }
      },
      "status": {
        "idle": "Inativo",
        "success": "Sucesso",
        "failed": "Falhou",
        "duplicate": "Duplicado",
        "latestOutcome": "Último resultado do emparelhamento",
        "warning": "Aviso",
        "review": "Requer revisão",
        "confirm": "Confirmar"
      },
      "warningFilters": {
        "override": "Substituição",
        "mapping_pending": "Aberto/fechado ainda por saber",
        "suppressed": "Filtrado",
        "mode_blocked": "Bloqueado pelo modo",
        "unresolved": "Por resolver",
        "no_trigger_anchor": "Sem âncora de disparo",
        "anomaly": "Anomalia",
        "needs_review": "Requer revisão",
        "slice_empty": "Fatia vazia",
        "code_evidence": "Evidência de código"
      },
      "sort": {
        "name": "Nome",
        "activity": "Atividade",
        "type": "Tipo",
        "created": "Criado"
      },
      "sensors": {
        "description": "Pesquise, filtre e inspecione os sensores emparelhados.",
        "searchPlaceholder": "Pesquisar nome, ID ou códigos",
        "type": "Tipo",
        "warning": "Aviso",
        "sort": "Ordenar",
        "liveViewOpen": "Vista em direto aberta",
        "resetFilters": "Repor filtros",
        "filtersActive": "Filtros ativos",
        "clearFilters": "Limpar filtros",
        "activeSearch": "Pesquisa: {{value}}",
        "activeType": "Tipo: {{value}}",
        "activeWarning": "Aviso: {{value}}",
        "noMatch": "Nenhum sensor corresponde aos filtros atuais",
        "noMatchDescription": "Experimente limpar a pesquisa ou os filtros de avisos.",
        "backToSensors": "Voltar aos sensores",
        "empty": {
          "title": "Ainda não há sensores RF emparelhados",
          "description": "Inicie o emparelhamento para aprender um novo sensor RF de porta, PIR, comando ou desconhecido."
        },
        "details": {
          "triggerCapableCodes": "Códigos capazes de disparar",
          "triggerCapableDescription": "Códigos de confiança para ativar este sensor RF.",
          "associatedCodes": "Códigos associados que não disparam",
          "associatedDescription": "Códigos relacionados com este sensor, como sinais de antissabotagem, supervisão, estado ou secundários desconhecidos. Estes não disparam o alarme.",
          "unresolvedAnomalies": "Anomalias por resolver",
          "noAssociatedCodes": "Sem códigos associados que não disparam.",
          "noUnresolvedAnomalies": "Sem anomalias por resolver."
        },
        "lifecycleRemovedTitle": "Sensores RF removidos",
        "lifecycleRemovedBody": "O RF Bridge mantém estes registos para que possam ser restaurados com segurança. Os sensores restaurados ficam desativados.",
        "lifecycleSuppressedTitle": "Assinaturas RF suprimidas",
        "lifecycleSuppressedBody": "Esqueça uma assinatura suprimida para permitir que o mesmo dispositivo RF seja novamente associado."
      },
      "pairing": {
        "control": "Controlo do emparelhamento",
        "controlDescription": "Inicie uma janela de emparelhamento e monitorize o seu estado atual.",
        "window": "Janela de emparelhamento",
        "windowHelp": "A predefinição é {{defaultSeconds}} s. Pode escolher uma janela por sessão entre {{minSeconds}} s e {{maxSeconds}} s.",
        "finalizing": "A finalizar - a aceitar rajadas tardias durante {{seconds}} s",
        "active": "Emparelhamento ativo - faltam {{remaining}} s de uma janela de {{window}} s",
        "notRunYet": "Ainda não foi feito nenhum emparelhamento.",
        "manualAdd": "Adicionar sensor manualmente",
        "manualAddDescription": "Alternativa apenas avançada para adicionar um sensor diretamente a partir de códigos conhecidos.",
        "optionalDisplayName": "Nome de apresentação opcional",
        "typeOverride": "Substituição do tipo",
        "unknownUnset": "Desconhecido / não definido",
        "signatureCodes": "Códigos de assinatura",
        "signaturePlaceholder": "Um código por linha, ou separados por vírgulas",
        "signatureHelp": "Adicione apenas os códigos de assinatura que lhe pertencem. O ID do sensor é gerado automaticamente.",
        "result": "Resultado do emparelhamento",
        "resultDescription": "Último resultado do emparelhamento e grupos de códigos que lhe pertencem.",
        "diagnostics": "Diagnóstico do emparelhamento",
        "diagnosticsDescription": "Seleção do vencedor e resumo do perfil de emparelhamento.",
        "summaryMode": "Modo",
        "summaryWinnerReject": "Vencedor / rejeitado",
        "summaryCoverage": "Cobertura",
        "summaryMargin": "Margem",
        "stateAnchorPrimaryCodes": "Códigos primários âncora de estado",
        "familyAuxiliaryCodes": "Códigos auxiliares da família",
        "companionOnlyCodes": "Códigos só acompanhantes",
        "rawPairingProfile": "Perfil de emparelhamento em bruto",
        "lastCreated": "O último emparelhamento criou {{sensor}}",
        "lastDuplicate": "O último emparelhamento correspondeu a um sensor existente.",
        "lastFailed": "O último emparelhamento falhou: {{reason}}",
        "pairedWithAuxiliary": "Emparelhado com códigos auxiliares",
        "pairedAsDoorFamilySensor": "Emparelhado como sensor da família de portas",
        "pairedAsSimpleSensor": "Emparelhado como sensor simples",
        "matchedExistingSensor": "Correspondeu ao sensor existente {{sensor}}",
        "failedGeneric": "O emparelhamento falhou.",
        "openSensor": "Abrir sensor",
        "openExistingSensor": "Abrir sensor existente",
        "pairAnother": "Emparelhar outro",
        "openDiagnostics": "Abrir diagnóstico",
        "title": "Emparelhar sensor RF",
        "description": "Abra uma janela de aprendizagem temporária e dispare um sensor RF.",
        "disabled": "Emparelhamento indisponível enquanto o RF Bridge está desativado.",
        "status": {
          "idle": "Inativo",
          "listening": "A escutar",
          "success": "Sucesso",
          "failed": "Falhou",
          "duplicate": "Duplicado"
        },
        "profile": {
          "title": "O que vai emparelhar?",
          "auto": {
            "label": "Deteção automática / inteligente",
            "description": "O RUBISE analisa a atividade RF e decide automaticamente o melhor modelo de sensor. É a predefinição e funciona bem na maioria dos sensores."
          },
          "doorContact": {
            "label": "Sensor de porta / contacto",
            "description": "Use para sensores aberto/fechado, como portas, janelas, portões, gavetas ou sensores de contacto. O RUBISE exigirá evidências dos dois estados antes de o guardar como sensor de porta de confiança."
          },
          "pirMotion": {
            "label": "Sensor de movimento PIR",
            "description": "Use para sensores de movimento. O RUBISE espera ativações repetidas do tipo movimento, sem estados aberto/fechado persistentes."
          },
          "remoteOther": {
            "label": "Comando / Botão / Outro",
            "description": "Use para comandos, botões de pânico, campainhas, sensores de disparo único ou dispositivos RF desconhecidos. O RUBISE evitará tratá-lo como sensor de porta/contacto, a menos que o reveja mais tarde."
          }
        },
        "instructions": {
          "auto": "Usa a lógica de emparelhamento automático existente. Ideal quando não tem a certeza ou quando o sensor tem um comportamento RF invulgar.",
          "doorContact": "Nos sensores de porta/contacto, complete 3 ciclos completos de abrir/fechar durante o emparelhamento. Aguarde 2 a 3 segundos entre cada movimento para que o RUBISE consiga separar claramente os estados.\n\nExemplo:\nAbrir -> aguardar 2-3 s -> Fechar -> aguardar 2-3 s -> Abrir -> aguardar 2-3 s -> Fechar -> aguardar 2-3 s -> Abrir -> aguardar 2-3 s -> Fechar\n\nNão emparelhe um sensor de porta com um único movimento. O RUBISE precisa dos dois estados para o usar com segurança como sensor de porta/contacto.",
          "pirMotion": "Dispare o sensor de movimento várias vezes durante o emparelhamento. Aguarde alguns segundos entre disparos se o sensor tiver um intervalo de repouso.",
          "remoteOther": "Use isto para comandos, botões, campainhas, botões de pânico ou dispositivos RF que não representam um estado persistente de aberto/fechado."
        },
        "lastNeedsReview": "O último emparelhamento requer revisão: {{reason}}",
        "confirm": {
          "title": "Novo sensor RF encontrado",
          "detectedType": "Tipo detetado",
          "expectedProfile": "Perfil esperado",
          "triggerCapableCodes": "Códigos capazes de disparar",
          "nonTriggeringCodes": "Códigos só associados / que não disparam",
          "stateMapping": "Mapeamento do estado aberto/fechado",
          "warnings": "Avisos"
        },
        "review": {
          "title": "O emparelhamento requer revisão"
        },
        "validation": {
          "autoMode": "O modo automático manteve o comportamento de emparelhamento existente.",
          "guidedConfirmRequired": "Reveja o sensor RF detetado antes de o guardar.",
          "doorTwoStateConfirmed": "O emparelhamento de porta/contacto encontrou evidências de confiança dos dois estados.",
          "pirStatelessTriggerConfirmed": "O emparelhamento do tipo movimento encontrou evidências de disparo fiáveis.",
          "remoteStatelessTriggerConfirmed": "O emparelhamento de comando/botão encontrou evidências de disparo fiáveis.",
          "doorMissingSecondState": "Emparelhamento de porta incompleto. O RUBISE detetou apenas um estado de porta fiável, por isso não o guardou como sensor de porta/contacto de confiança.",
          "doorSemanticMappingAmbiguous": "O mapeamento do estado da porta é ambíguo. Confirme os lados aberto/fechado antes de confiar nele como sensor de porta/contacto.",
          "doorSecondSideOnlyAnomaly": "O segundo lado da porta só apareceu como anomalia ou evidência que não dispara.",
          "doorNoTriggerAnchor": "O emparelhamento de porta não encontrou um código âncora capaz de disparar.",
          "pirLooksTwoState": "Isto parece mais um sensor de porta/contacto do que um sensor de movimento PIR.",
          "pirNoReliableTrigger": "O emparelhamento PIR não encontrou um código de disparo fiável.",
          "remoteLooksTwoState": "Isto parece mais um sensor de porta/contacto do que um comando/botão.",
          "ownerConflict": "O emparelhamento encontrou códigos que parecem pertencer a outro sensor.",
          "duplicateSensor": "O emparelhamento correspondeu a um sensor existente.",
          "notEnoughEvidence": "O emparelhamento não recolheu evidências RF fiáveis suficientes."
        },
        "actions": {
          "tryAgain": "Tentar emparelhar de novo",
          "saveAsUnknown": "Guardar como sensor desconhecido / sem estado",
          "saveForReview": "Guardar apenas para revisão",
          "confirmSave": "Confirmar gravação",
          "saveAsPirAnyway": "Guardar como PIR mesmo assim",
          "saveAsRemoteAnyway": "Guardar como comando/botão mesmo assim"
        },
        "lastPendingConfirmation": "O último emparelhamento está pronto a confirmar: {{reason}}",
        "sharedCodesWarning": "Também usado por outro sensor: {{codes}}. Estes códigos nunca disparam este sensor.",
        "openSettings": "Abrir definições de RF",
        "signalsHeard": "Sinais ouvidos: {{count}}",
        "failure": {
          "noSignal": "O RUBISE não ouviu nenhum sinal. Verifique se o módulo RF está online, aproxime o sensor e tente novamente.",
          "tooFew": "O RUBISE não ouviu sinais claros suficientes. Acione o sensor 3 ou 4 vezes, com alguns segundos de intervalo, e tente novamente."
        },
        "doorNow": {
          "question": "A porta está aberta ou fechada neste momento?",
          "help": "Assim o RUBISE sabe que sinal significa aberto, e fechar a porta nunca vai parecer uma abertura.",
          "notSure": "Não sei",
          "savedOpen": "Guardado: a porta está aberta.",
          "savedClosed": "Guardado: a porta está fechada."
        }
      },
      "actions": {
        "startPairing": "Iniciar emparelhamento",
        "openSensors": "Abrir sensores",
        "openImportExport": "Abrir importar / exportar",
        "openDiagnostics": "Abrir diagnóstico",
        "openLiveView": "Abrir vista em direto",
        "openSystemSettings": "Abrir definições do RF Bridge",
        "openDiagnosticsFiltered": "Abrir Diagnóstico",
        "openSensorsFiltered": "Abrir Sensores",
        "openSensor": "Abrir sensor",
        "dismissAllAnomalies": "Dispensar todas as anomalias",
        "openSettings": "Abrir definições"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Expor sensores binários do RF Bridge",
          "description": "Cria entidades binary_sensor do Home Assistant para os sensores integrados do RF Bridge. Desative se quiser que o RUBISE gira os sensores RF apenas internamente.",
          "warningDuplicateAvoidance": "Os sensores do RF Bridge continuam a ser geridos no separador RF Bridge em qualquer caso. Desative a exposição para evitar linhas binary_sensor duplicadas no Home Assistant."
        },
        "title": "Definições do RF Bridge",
        "status": {
          "title": "Estado da execução",
          "description": "Estado só de leitura da execução integrada, da emissão de eventos de compatibilidade externos, dos sensores emparelhados e das rajadas retidas."
        },
        "pairing": {
          "title": "Emparelhamento e retenção",
          "description": "Ajuste a janela de aprendizagem, o período de segurança de rajadas tardias e a capacidade de rajadas de diagnóstico."
        },
        "runtime": {
          "title": "Execução e integrações externas",
          "description": "Controle a entrada integrada, a emissão de eventos de compatibilidade externos e as entidades opcionais do Home Assistant."
        },
        "description": "Configure a entrada RF integrada, a emissão de eventos de compatibilidade externos, as janelas de emparelhamento e a capacidade de diagnóstico retida."
      },
      "disabled": {
        "title": "O RF Bridge está desativado",
        "description": "Os sensores RF guardados e o diagnóstico continuam disponíveis. O emparelhamento e a ingestão em direto exigem a ativação da execução integrada do RF Bridge."
      },
      "codeKinds": {
        "batteryLow": "Bateria fraca",
        "tamper": "Antissabotagem",
        "supervision": "Supervisão",
        "status": "Código de estado",
        "unknownSecondary": "Código secundário desconhecido",
        "other": "Outro código",
        "associated": "Código associado",
        "trigger": "Código de disparo",
        "unknownCompanion": "Código acompanhante desconhecido",
        "possibleCompanion": "Possível código acompanhante",
        "possibleStatusCompanion": "Possível código de estado / acompanhante",
        "possibleBatteryStatusCompanion": "Possível acompanhante de bateria/estado",
        "possibleTamperStatusCompanion": "Possível acompanhante de antissabotagem/estado"
      },
      "help": {
        "actions": {
          "openPairing": "Abrir Emparelhamento",
          "openSensors": "Abrir Sensores",
          "openDiagnostics": "Abrir Diagnóstico",
          "openSystem": "Abrir definições do Sistema",
          "openImportExport": "Abrir Importar / Exportar"
        },
        "registry": {
          "services": "Serviços do RF Bridge",
          "sensorTypes": "Tipos de sensor RF geridos",
          "warningCategories": "Categorias de aviso de diagnóstico",
          "compatibilityEvents": "Eventos de compatibilidade opcionais",
          "pairingProfiles": "Perfis de emparelhamento suportados por esta versão",
          "anomalyActions": "Ações de revisão de anomalias disponíveis"
        },
        "sections": {
          "setup": {
            "title": "Configuração inicial",
            "points": {
              "1": "Ligue e valide o recetor ou a ponte ESPHome no Home Assistant.",
              "2": "Ative o RF Bridge integrado nas definições do Sistema.",
              "3": "Escolha se os eventos de compatibilidade autónomos devem ser consumidos durante a migração.",
              "4": "Evite executar circuitos autoritativos duplicados que ingerem a mesma trama duas vezes.",
              "5": "Abra o Diagnóstico e confirme que as observações chegam antes de começar o emparelhamento."
            },
            "summary": "Ative uma única execução autoritativa e verifique uma receção RF limpa.",
            "intro": "Comece pela receção do equipamento, depois ative o gestor integrado e só então emparelhe os sensores do alarme."
          },
          "pairing": {
            "title": "Guia de emparelhamento",
            "points": {
              "1": "Contacto de porta: comece fechado, inicie o emparelhamento de Contacto de porta e depois abra e feche várias vezes.",
              "2": "PIR: deixe-o estabilizar, inicie o emparelhamento de Movimento PIR e depois crie várias ativações de movimento separadas.",
              "3": "Comando: inicie o emparelhamento de Comando / Outro e prima repetidamente apenas o botão pretendido.",
              "4": "Reveja os códigos de disparo primários e as evidências secundárias/de estado antes de confirmar.",
              "5": "Uma assinatura duplicada é rejeitada porque uma identidade RF não pode pertencer em segurança a dois registos.",
              "6": "Se a captura for ruidosa ou ambígua, cancele e repita em vez de forçar um mapeamento."
            },
            "summary": "Capture ações físicas deliberadas e repetidas dentro de uma janela de emparelhamento limitada.",
            "intro": "Emparelhe um dispositivo de cada vez num ambiente RF silencioso e use o perfil correspondente."
          },
          "troubleshooting": {
            "title": "Resolução de problemas",
            "summary": "Localize as falhas verificando por ordem o transporte, a propriedade, a aprendizagem e a política.",
            "points": {
              "1": "Sem atividade: verifique a alimentação do recetor, os registos, a frequência, o suporte do protocolo, a antena e a configuração de ingestão.",
              "2": "O emparelhamento não encontra nada: aproxime-se, aumente as repetições deliberadas e reduza o tráfego RF próximo.",
              "3": "Duplicado rejeitado: localize o proprietário existente em vez de criar um segundo registo.",
              "4": "Reconhecido mas sem alarme: inspecione a autoridade de disparo, o estado ativado do sensor, a zona, o modo e o estado atual do alarme.",
              "5": "Estado aberto/fechado errado: repita testes direcionais limpos e reveja as evidências de mapeamento.",
              "6": "Demasiadas anomalias: verifique o ruído do recetor e a colocação do equipamento antes de classificar códigos manualmente."
            },
            "intro": "Comece no recetor e avance pelo circuito em vez de alterar várias definições ao mesmo tempo."
          },
          "esphome": {
            "title": "Relação com o ESPHome",
            "points": {
              "1": "Use o serviço de ingestão RF documentado do RUBISE ou a ponte de eventos suportada.",
              "2": "Mantenha os segredos na configuração do ESPHome/Home Assistant, nunca no diagnóstico ou nas exportações RF.",
              "3": "Valide o YAML do ESPHome gerado antes de gravar e teste a receção antes de ativar as zonas do alarme."
            },
            "summary": "O ESPHome pode transportar observações RF; o RUBISE continua a ser a autoridade de reconhecimento.",
            "intro": "Um recetor ESPHome pode expor os dados capturados ao Home Assistant e ao RUBISE sem ser dono das decisões do alarme."
          },
          "what": {
            "title": "O que faz o RF Bridge",
            "summary": "Liga sensores comuns de 433 MHz ao circuito de alarme gerido do RUBISE.",
            "points": {
              "1": "Use-o com contactos de porta compatíveis, sensores de movimento PIR, comandos e dispositivos RF unidirecionais semelhantes.",
              "2": "O RF é frequentemente não autenticado e unidirecional. Trate-o como uma entrada do alarme, não como prova de identidade.",
              "3": "O RF Bridge não substitui os utilizadores, as zonas, os modos, o Gestor de sensores nem a máquina de estados do alarme."
            },
            "intro": "O RF Bridge integrado recebe observações de rádio, agrupa rajadas, reconhece dispositivos emparelhados e emite atividade de sensor normalizada."
          },
          "sensorManagement": {
            "title": "Gerir sensores RF",
            "points": {
              "1": "Um registo de sensor RF emparelhado guarda metadados de reconhecimento e de aprendizagem.",
              "2": "Um registo do Gestor de sensores controla o nome, o tipo, o estado ativado, a zona e o comportamento do alarme.",
              "3": "Um binary_sensor opcional do Home Assistant é uma projeção de conveniência, não a fonte de verdade do RF.",
              "4": "Eliminar ou desativar uma camada não implica que todas as outras tenham sido removidas."
            },
            "summary": "Conheça a diferença entre registos RF emparelhados, sensores geridos e entidades HA.",
            "intro": "O registo do RF Bridge é dono da identidade de rádio; o Gestor de sensores é dono da configuração voltada para o alarme."
          },
          "edgeCases": {
            "title": "Casos limite importantes",
            "points": {
              "1": "Uma ação física cria normalmente muitas tramas duplicadas; a supressão de rajadas é esperada.",
              "2": "As tramas de bateria ou de supervisão podem chegar sem uma ação do utilizador.",
              "3": "Uma trama de fecho perdida pode deixar o estado projetado do contacto desatualizado até à observação seguinte.",
              "4": "Dois dispositivos com identificadores sobrepostos não podem ter propriedades em conflito atribuídas.",
              "5": "A interferência deliberada, a repetição de sinal, as interferências ou uma pilha gasta podem impedir uma receção fiável."
            },
            "intro": "Os dispositivos RF simples têm limitações reais que a configuração não consegue eliminar por completo.",
            "summary": "Preveja tramas duplicadas, mensagens de bateria, interferências e incerteza do estado unidirecional."
          },
          "security": {
            "title": "Segurança e privacidade",
            "points": {
              "1": "Não use um comando ou sensor RF como único fator de identidade para uma autorização de desarme sensível.",
              "2": "Use PIN, etiqueta ou outras credenciais geridas através do circuito normal de autorização do RUBISE.",
              "3": "Nunca publique códigos RF em bruto, credenciais, PIN ou assinaturas da casa em capturas de ecrã ou registos públicos.",
              "4": "Limite a exposição dos eventos de compatibilidade e proteja o Home Assistant, o MQTT, o ESPHome e o acesso à rede.",
              "5": "Mantenha uma cópia de segurança testada e reveja a atividade RF invulgar antes de confiar em novos mapeamentos."
            },
            "intro": "A maioria dos sensores de 433 MHz de baixo custo não oferece autenticação nem confidencialidade fortes.",
            "summary": "Trate o RF como entrada observável e repetível, e mantenha as evidências sensíveis fora da interface de rotina."
          },
          "frequency": {
            "title": "Compatibilidade com 433 MHz",
            "summary": "A frequência por si só não garante a compatibilidade do protocolo.",
            "points": {
              "1": "Confirme a frequência do dispositivo e a regulamentação local de rádio antes de comprar o equipamento.",
              "2": "Os produtos encriptados, de código variável, bidirecionais ou proprietários podem não ser aprendíveis.",
              "3": "O alcance depende das antenas, das paredes, das interferências, das pilhas e da colocação do recetor."
            },
            "intro": "Um recetor tem de suportar a modulação e o protocolo produzidos pelo sensor físico."
          },
          "zonesModes": {
            "title": "Zonas e modos armados",
            "points": {
              "1": "Atribua o sensor gerido à zona pretendida depois do emparelhamento.",
              "2": "Inclua ou exclua essa zona em cada modo armado de forma deliberada.",
              "3": "Use a atividade em direto e um teste de armar controlado para verificar o caminho completo."
            },
            "summary": "O reconhecimento acontece primeiro; a política atual do alarme decide a consequência.",
            "intro": "Uma ativação RF válida pode ser intencionalmente bloqueada pela configuração de zona e de modo."
          },
          "architecture": {
            "title": "Como os dados chegam ao RUBISE",
            "intro": "O RUBISE separa o transporte de rádio do reconhecimento e da autorização do alarme.",
            "points": {
              "1": "Um recetor captura uma trama e uma integração de confiança reencaminha uma observação normalizada.",
              "2": "O RF Bridge agrupa tramas repetidas em rajadas e faz a correspondência com um sensor emparelhado que lhe pertence.",
              "3": "Um evento reconhecido entra no Gestor de sensores, onde se aplicam as políticas de zona e de modo.",
              "4": "As tramas RF em bruto não podem chamar diretamente transições do alarme nem contornar o circuito dos sensores geridos."
            },
            "summary": "Do recetor ao ESPHome ou à integração, depois o reconhecimento, o Gestor de sensores e a lógica do alarme."
          },
          "testing": {
            "title": "Lista de verificação de testes seguros",
            "points": {
              "1": "Mantenha o alarme desarmado e confirme que o recetor vê o dispositivo físico.",
              "2": "Emparelhe um dispositivo e verifique o nome, o tipo e a propriedade da assinatura.",
              "3": "Use a atividade em direto para testar cada estado ou ativação de movimento pretendida.",
              "4": "Confirme que o tráfego acompanhante/de estado não está marcado como capaz de disparar.",
              "5": "Atribua a zona correta e verifique a inclusão no modo armado pretendido.",
              "6": "Execute um teste de armar controlado com um método de desarme autorizado à mão."
            },
            "intro": "Uma captura de rádio bem-sucedida, por si só, não é um teste completo do alarme.",
            "summary": "Verifique a receção, o reconhecimento, a política e o comportamento do alarme uma camada de cada vez."
          },
          "diagnostics": {
            "title": "Diagnóstico e avisos",
            "points": {
              "1": "\"Aberto/fechado ainda por saber\" e sem âncora de disparo indicam aprendizagem incompleta.",
              "2": "Bloqueado pelo modo significa que o reconhecimento teve êxito mas a política do alarme impediu um disparo.",
              "3": "Filtrado indica normalmente uma rajada duplicada ou tráfego acompanhante que não dispara.",
              "4": "Requer revisão, anomalia e evidências de código exigem interpretação humana deliberada.",
              "5": "Transfira o diagnóstico para suporte, mas trate o ficheiro como metadados sensíveis da casa."
            },
            "summary": "Leia as evidências, as supressões e os bloqueios de política sem expor sinais em bruto da casa.",
            "intro": "O diagnóstico explica a qualidade do reconhecimento e porque uma observação se tornou ou não uma ativação."
          },
          "sensorBehavior": {
            "title": "Comportamento e aprendizagem do sensor",
            "points": {
              "1": "Os códigos primários identificam as evidências de ativação aprendidas durante o emparelhamento deliberado.",
              "2": "Os códigos secundários podem representar bateria, antissabotagem, supervisão, estado ou tráfego acompanhante desconhecido.",
              "3": "A aprendizagem melhora com observações reais repetidas e limpas.",
              "4": "Reponha a aprendizagem apenas quando as evidências estiverem desatualizadas ou uma alteração deliberada do equipamento o exigir."
            },
            "summary": "As observações repetidas separam as evidências de disparo do tráfego de bateria, antissabotagem e supervisão.",
            "intro": "Muitos sensores RF transmitem vários códigos relacionados; nem todos os códigos associados devem ativar o alarme."
          },
          "doorMapping": {
            "title": "Mapeamento de porta aberta e fechada",
            "summary": "O estado da porta precisa de evidências direcionais fiáveis.",
            "points": {
              "1": "Use ciclos deliberados de abrir e fechar durante o emparelhamento e evite mover outros dispositivos RF.",
              "2": "\"Aberto/fechado ainda por saber\" significa que o RUBISE reconhece o sensor, mas não sabe que sinal significa aberto.",
              "3": "Não force manualmente um mapeamento de estado a partir de uma única observação.",
              "4": "Teste as duas transições na atividade em direto antes de confiar no histórico de aberto/fechado."
            },
            "intro": "Um contacto emparelhado pode ser reconhecido antes de o RUBISE saber com confiança qual observação significa aberto ou fechado."
          },
          "importExport": {
            "title": "Importação, exportação e recuperação",
            "summary": "Valide as alterações ao registo antes de as aplicar.",
            "points": {
              "1": "Exporte antes de manutenção significativa do registo RF.",
              "2": "Valide uma importação e reveja as assinaturas seguras, duplicadas e em conflito.",
              "3": "Adicionar com segurança é a predefinição conservadora; substituir conflitos e substituição total exigem revisão deliberada.",
              "4": "As importações não substituem um teste físico controlado depois do restauro."
            },
            "intro": "As exportações preservam a configuração dos sensores emparelhados para migração e recuperação; as importações podem entrar em conflito com a propriedade atual."
          },
          "binarySensors": {
            "title": "Sensores binários opcionais do Home Assistant",
            "points": {
              "1": "Estas entidades refletem o estado RF gerido e são opcionais.",
              "2": "Desativá-las não desativa o reconhecimento RF interno do RUBISE.",
              "3": "Não devolva a entidade projetada ao RUBISE como uma origem de alarme duplicada."
            },
            "intro": "O RUBISE pode criar entidades binary_sensor do HA para os sensores RF integrados.",
            "summary": "Exponha os estados reconhecidos para painéis de controlo e automatizações sem criar um segundo caminho de alarme."
          },
          "triggerAuthority": {
            "title": "Propriedade versus autoridade de disparo",
            "points": {
              "1": "O emparelhamento prova que os códigos pertencem a um registo de sensor RF.",
              "2": "Os códigos capazes de disparar são um subconjunto mais restrito, apoiado por evidências de ativação.",
              "3": "Os códigos acompanhantes que não disparam podem atualizar o diagnóstico sem emitir uma ativação.",
              "4": "O estado ativado do sensor, a inclusão na zona, o modo de armar, as exclusões e o estado do alarme continuam a aplicar-se."
            },
            "summary": "Um código reconhecido não tem automaticamente permissão para disparar.",
            "intro": "A associação não concede autoridade de disparo. O RUBISE exige evidências de disparo aprendidas explicitamente e a política normal do alarme."
          },
          "compatibility": {
            "title": "Eventos de compatibilidade externos",
            "summary": "Publica a atividade RF integrada validada para automatizações e outras integrações.",
            "points": {
              "1": "Ative a emissão apenas quando uma automatização ou integração de confiança precisar do contrato de eventos público.",
              "2": "Os nomes dos eventos mantêm-se estáveis: rf_bridge_burst, rf_bridge_frame, sensor, battery e os resultados de emparelhamento.",
              "3": "Cada evento emitido leva marcas de origem integrada e campos normalizados.",
              "4": "Trate os valores RF e os identificadores de sensor como telemetria privada da casa."
            },
            "intro": "Os eventos de compatibilidade externos são eventos opcionais apenas de saída. O RUBISE nunca trata eventos rf_bridge_* disparados externamente como entrada RF."
          },
          "advanced": {
            "title": "Modo avançado e referência de serviços",
            "points": {
              "1": "Use os serviços para ingestão controlada, emparelhamento, exportação/importação, anúncio de arranque e reposição da aprendizagem.",
              "2": "As chamadas de serviço continuam a validar os dados e passam pelo gestor do RF Bridge.",
              "3": "Evite editar assinaturas manualmente, a menos que tenha capturado e verificado o comportamento físico."
            },
            "summary": "Use as ferramentas de baixo nível apenas quando o fluxo guiado normal não for suficiente.",
            "intro": "O modo avançado revela controlos de evidências e de manutenção; não relaxa as regras de segurança do alarme."
          },
          "anomalies": {
            "points": {
              "1": "Associe apenas evidências de antissabotagem, supervisão ou estado bem compreendidas.",
              "2": "Dispensar oculta uma anomalia revista; não torna o código capaz de disparar.",
              "3": "Desassocie um código quando evidências posteriores mostrarem que não pertence ao sensor.",
              "4": "Repita os testes controlados depois de qualquer alteração ao modelo."
            },
            "intro": "As anomalias são observações que ainda não se ajustam com confiança ao modelo aprendido.",
            "summary": "Classifique ou dispense evidências sem as promover acidentalmente a disparador de alarme.",
            "title": "Revisão de anomalias"
          }
        },
        "backToOverview": "Voltar ao resumo",
        "context": {
          "what": {
            "title": "Novo no RF Bridge?",
            "description": "Reveja a arquitetura, a configuração inicial e os limites de segurança antes de emparelhar."
          },
          "openGuide": "Abrir guia relacionado",
          "diagnostics": {
            "title": "Transformar avisos em ações seguras",
            "description": "Use as evidências e a revisão de anomalias sem promover códigos RF incertos."
          },
          "pairing": {
            "title": "Emparelhar com uma sequência de teste deliberada",
            "description": "Veja os passos de emparelhamento específicos de cada sensor, as capturas esperadas e o tratamento de duplicados."
          },
          "sensorManagement": {
            "title": "Compreender a propriedade e a autoridade de disparo",
            "description": "Saiba como diferem os registos emparelhados, os sensores geridos, as zonas, os modos e as entidades HA opcionais."
          },
          "importExport": {
            "title": "Fazer cópia de segurança sem importar conflitos perigosos",
            "description": "Reveja a validação, as estratégias de fusão e o que contém uma exportação RF."
          },
          "settings": {
            "title": "Configurar a execução integrada",
            "description": "Ative o processamento RF, os eventos de compatibilidade, as entidades do Home Assistant e a retenção do emparelhamento nesta vista de definições dedicada."
          }
        },
        "safetyTitle": "Limite de segurança",
        "snapshot": {
          "paired": "Sensores RF emparelhados",
          "binarySensors": "Sensores binários HA",
          "runtime": "Execução integrada",
          "compatEvents": "Emissão de eventos antigos",
          "bursts": "Rajadas de diagnóstico guardadas",
          "externalEvents": "Compatibilidade de eventos autónomos"
        },
        "jumpLabel": "Ir para a secção de ajuda do RF Bridge",
        "title": "Guia de configuração e segurança do RF Bridge",
        "snapshotTitle": "Instantâneo da instalação atual",
        "snapshotUnavailable": "Instantâneo do RF Bridge em direto indisponível",
        "loadFailed": "Não foi possível carregar a vista de Ajuda.",
        "snapshotUnavailableHelp": "O guia continua disponível. Não foi possível carregar os metadados de execução e não foi alterado nenhum comportamento RF.",
        "snapshotDescription": "Contagens e interruptores, sem dados pessoais, do registo atual do RF Bridge. Os códigos RF em bruto nunca são mostrados aqui.",
        "failureIsolation": "O emparelhamento, o reconhecimento e o funcionamento do alarme do RF Bridge não são afetados. Tente de novo o guia ou continue a usar os outros separadores.",
        "description": "Saiba como os dispositivos de 433 MHz chegam ao RUBISE, como emparelhar sensores em segurança, como interpretar o diagnóstico e como testar sem enfraquecer as proteções do alarme.",
        "safetySummary": "As tramas RF em bruto não podem contornar o gestor de emparelhamento e reconhecimento do RF Bridge. O emparelhamento identifica a propriedade; as verificações normais do Gestor de sensores, das zonas, dos modos e do alarme continuam a decidir se um evento pode disparar.",
        "loading": "A carregar o guia do RF Bridge...",
        "eventsOutputOnly": "Estes eventos são apenas de saída. O RUBISE não age sobre eventos rf_bridge_* disparados por outros sistemas.",
        "eventField": "Campo",
        "eventFieldType": "Tipo",
        "eventFieldRequired": "Obrigatório"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Um destes códigos RF já pertence a outro sensor, por isso não foi guardado. Abra esse sensor ou emparelhe de novo."
      }
    },
    "esphome": {
      "title": "Gestor ESPHome",
      "yamlBuilder": "Gerador de YAML",
      "devices": "Dispositivos geridos",
      "managedDevices": "Dispositivos ESPHome geridos",
      "discoveryResults": "Resultados da deteção",
      "relay": "Relé",
      "stateChecker": "Verificador de estado",
      "alarmPanel": "Painel de alarme",
      "manager": {
        "intro": "Adicione dispositivos ESPHome que já estão ligados ao Home Assistant, atribua-lhes a função no RUBISE Home Alarm e inspecione os serviços específicos da função gerados para eles.",
        "discoveryHint": "A deteção é opcional. Os dispositivos detetados nunca são geridos até os adicionar.",
        "discovering": "A detetar...",
        "discover": "Detetar ESPHome",
        "reloadBridge": "Recarregar ponte",
        "addManually": "Adicionar manualmente",
        "noManagedDevices": "Ainda não há dispositivos ESPHome geridos. Use a deteção ou adicione um dispositivo manualmente.",
        "discoveryIntro": "Os dispositivos ESPHome são detetados a partir dos registos de dispositivos/entidades do Home Assistant. A inferência da função é conservadora; reveja ou substitua a função antes de guardar.",
        "noDiscoveryResults": "Não foram encontrados dispositivos ESPHome. Pode ainda adicionar um dispositivo manualmente com o respetivo prefixo de nó/serviço do ESPHome.",
        "availableEntities": "Entidades disponíveis",
        "alreadyManaged": "Já geridos",
        "addDevice": "Adicionar dispositivo ESPHome gerido",
        "editDevice": "Editar dispositivo ESPHome gerido",
        "fingerprint": {
          "title": "Segurança e prontidão das impressões digitais",
          "help": "O Gestor ESPHome é responsável pelo firmware e pela segurança física do módulo. O Gestor de credenciais é responsável pelas associações de utilizadores e pelo registo.",
          "labels": {
            "haPermission": "Permissão de ações do HA",
            "actionRegistration": "Ações necessárias",
            "lastManifest": "Último manifesto de firmware",
            "readinessReason": "Prontidão"
          },
          "actions": {
            "refresh": "Atualizar estado",
            "openBuilder": "Abrir gerador de firmware",
            "openStage2": "Abrir firmware da fase 2",
            "reviewUnprotected": "Rever modo sem proteção",
            "diagnostics": "Diagnóstico"
          },
          "refreshing": "A atualizar o estado das impressões digitais…",
          "statusRefreshed": "Prontidão das impressões digitais atualizada.",
          "statusRefreshFailed": "Não foi possível atualizar a prontidão das impressões digitais.",
          "openingBuilder": "A abrir a definição de firmware associada…",
          "builderUnavailable": "Nenhuma definição exata do Gerador de YAML está associada a este leitor.",
          "permission": {
            "enabled": "Ativado",
            "disabled": "Desativado",
            "unknown": "Não verificado"
          },
          "registration": {
            "ready": "Registado",
            "pending": "Registo pendente",
            "unknown": "Não verificado"
          },
          "grow": {
            "ready": "Inicializado",
            "failed": "A inicialização falhou",
            "unknown": "Não verificado"
          },
          "readiness": {
            "unknown": "Prontidão desconhecida"
          },
          "methods": {
            "enhanced_github": "Reforçado GitHub",
            "enhanced_local_copy": "Reforçado cópia local",
            "native_two_flash": "Nativo de duas gravações",
            "unprotected_native": "Nativo sem proteção",
            "unknown": "Não comunicado"
          },
          "stage": "fase {{stage}}",
          "notObserved": "Não observado"
        },
        "modern": {
          "notLinked": "Não associado",
          "relayTransport": {
            "healthy": "Saudável",
            "disconnected": "Desligado",
            "unknown": "Nenhuma sondagem observada",
            "transport_unconfirmed": "Transporte não confirmado",
            "application_error": "Rota do Home Alarm indisponível"
          },
          "groups": {
            "credential_reader": "Leitores de credenciais",
            "relay": "Relés",
            "alarm_panel": "Painéis de alarme",
            "other": "Outros dispositivos",
            "state_checker": "Verificadores de estado"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Indisponível",
            "waiting": "A aguardar"
          },
          "actions": {
            "details": "Detalhes",
            "copy": "Copiar",
            "testReader": "Testar leitor",
            "more": "Mais ações",
            "toggle": "Ativar ou desativar {{name}}"
          },
          "sections": {
            "removed": "Dispositivos removidos",
            "suppressed": "Deteções filtradas"
          },
          "discovery": {
            "reachable": "Acessível",
            "unknownRole": "Função desconhecida",
            "prefixConflict": "Conflito de prefixo",
            "noLiveEntities": "Sem entidades em direto",
            "addressConflict": "Conflito de endereço HA",
            "resolveFirst": "Resolva primeiro no HA",
            "cleanupCandidate": "Candidato a limpeza no HA",
            "identityChanged": "Identidade do nó alterada",
            "conflictHelp": "O RUBISE não voltará a associá-lo automaticamente. Resolva primeiro a entrada ESPHome em conflito no Home Assistant."
          },
          "drawer": {
            "overview": "Resumo",
            "diagnostics": "Diagnóstico",
            "entities": "Entidades",
            "services": "Serviços",
            "navigation": "Detalhes do dispositivo"
          },
          "labels": {
            "role": "Função",
            "state": "Estado",
            "origin": "Origem",
            "availability": "Disponibilidade",
            "entities": "Entidades",
            "services": "Serviços",
            "node": "Nó ESPHome",
            "lastEvent": "Último evento",
            "lastProbe": "Última sondagem",
            "haDevice": "Dispositivo do Home Assistant",
            "capabilities": "Capacidades",
            "profile": "Perfil da função",
            "probeResult": "Resultado da sondagem",
            "readerChannel": "Canal do leitor",
            "relayTransport": "Transporte do relé",
            "credentialClass": "Classe de credencial",
            "inputs": "Entradas de credenciais",
            "lastActivity": "Última atividade segura",
            "lastProbeSuccess": "Última sondagem com êxito",
            "bootAnnouncement": "Anúncio de arranque",
            "transport": "Transporte da API nativa",
            "synchronization": "Sincronização de estado",
            "pendingReboot": "Motivo de reinício pendente",
            "recoveryLevel": "Nível de espera de recuperação"
          },
          "manual": "Manual",
          "deviceCountOne": "1 dispositivo",
          "deviceCount": "{{count}} dispositivos",
          "deviceCount_one": "{{count}} dispositivo",
          "unknownNode": "Nó desconhecido",
          "outgoingServices": "Do Home Assistant para o ESPHome",
          "navigation": "Vistas do Gestor ESPHome",
          "incomingServices": "Do ESPHome para o Home Alarm",
          "health": {
            "online": "Ligado ao Home Assistant.",
            "fingerprintReady": "O leitor de impressões digitais está pronto.",
            "disabled": "O dispositivo está desativado no RUBISE.",
            "waiting": "A aguardar o estado de uma entidade associada.",
            "fingerprintAction": "A segurança das impressões digitais requer atenção.",
            "firmwareAction": "O firmware das impressões digitais requer atenção.",
            "unavailable": "Nenhuma entidade associada está disponível de momento."
          },
          "subtitle": "{{count}} dispositivos geridos",
          "subtitle_one": "{{count}} dispositivo gerido",
          "copied": "Copiado para a área de transferência.",
          "sectionHelp": {
            "removed": "Excluídos da deteção.",
            "discovered": "Candidatos encontrados no Home Assistant.",
            "suppressed": "A nova deteção automática está bloqueada."
          },
          "entitySummary": "{{count}} entidades do Home Assistant associadas",
          "entitySummary_one": "{{count}} entidade do Home Assistant associada",
          "notObserved": "Não observado desde o reinício",
          "noEntities": "Não há entidades do Home Assistant associadas.",
          "serviceCount": "{{incoming}} de entrada · {{outgoing}} de saída",
          "copyFailed": "Não foi possível copiar para a área de transferência.",
          "noOutgoingServices": "Sem serviços de saída para esta função.",
          "noIncomingServices": "Sem serviços de entrada para esta função.",
          "noFingerprint": "Este leitor não anuncia capacidade de impressões digitais.",
          "noReaderDiagnostics": "Não há diagnósticos específicos de leitor para esta função de dispositivo.",
          "bootAnnouncement": {
            "pending": "Pendente",
            "received": "Recebido"
          },
          "synchronization": {
            "pending": "Pendente",
            "ready": "Pronto",
            "unavailable": "Indisponível",
            "unknown": "Não observado"
          },
          "transportHealthySyncUnavailable": "Transporte saudável, sincronização de estado indisponível.",
          "form": {
            "role": "Função",
            "chooseRole": "Escolher função",
            "deviceLabel": "Nome do dispositivo",
            "haDeviceId": "ID do dispositivo HA",
            "noBuilderLink": "Sem associação ao gerador",
            "bridgeBehavior": "Comportamento da ponte",
            "credentialReader": "Leitor de credenciais",
            "entityIds": "IDs de entidades associadas",
            "suggestedRole": "Função sugerida: {{role}}.",
            "node": "Nó ESPHome / prefixo de serviço",
            "builderModule": "Módulo do gerador de YAML associado",
            "deviceLabelHelp": "Nome amigável mostrado apenas no Home Alarm.",
            "roleRequired": "Escolha uma função de dispositivo gerido antes de guardar.",
            "nodeHelp": "Usado para construir nomes de serviço como node_alarm_state_update.",
            "roleHelp": "Controla o perfil de serviços de entrada e de saída gerado.",
            "haDeviceIdHelp": "ID do dispositivo no registo, opcional. A deteção preenche-o automaticamente quando disponível.",
            "entityIdsHelp": "Entidades opcionais separadas por vírgulas, usadas como contexto e para futura inferência de capacidades.",
            "builderModuleHelp": "Relação apenas opcional. O YAML do gerador e a gestão do dispositivo em direto continuam independentes.",
            "bridgeBehaviorHelp": "Os serviços de entrada de armar e desarmar do ESPHome usam o circuito normal de alarme do Home Assistant com o código ou PIN fornecido. Nunca contornam as verificações de PIN nem de bloqueio."
          },
          "purge": {
            "title": "Eliminar definitivamente {{name}}",
            "resetSecurity": "Repor a segurança do módulo",
            "keepSecurityHelp": "Sem esta reposição, o módulo continua bloqueado. O RUBISE guarda a palavra-passe para que o módulo possa ser adicionado de novo.",
            "deleteSlot": "Eliminar uma posição de modelo",
            "deleteAll": "Eliminar todos os modelos de impressões digitais",
            "warning": "Elimina definitivamente esta configuração ESPHome. As credenciais de impressões digitais desta instância são revogadas de imediato. A limpeza do equipamento é executada agora, quando possível, e fica pendente para o dispositivo retirado exato quando estiver offline."
          },
          "confirm": {
            "restore": "Restaurar {{name}}?",
            "rediscovery": "Permitir nova deteção de {{name}}?",
            "remove": "Remover {{name}} do Gestor ESPHome? Os respetivos serviços RUBISE e a autoridade de credenciais derivada serão revogados, mas o histórico é preservado e o dispositivo pode ser restaurado desativado."
          },
          "feedback": {
            "reloaded": "Ponte ESPHome recarregada.",
            "purged": "Dispositivo ESPHome gerido eliminado definitivamente.",
            "enabled": "Dispositivo ativado e ponte recarregada.",
            "disabled": "Dispositivo desativado e ponte recarregada.",
            "rediscoveryAllowed": "A nova deteção automática voltou a ser permitida.",
            "saved": "Dispositivo ESPHome gerido guardado e ponte recarregada.",
            "discoveryFound": "A deteção encontrou {{count}} candidatos a dispositivos ESPHome.",
            "discoveryFound_one": "A deteção encontrou {{count}} candidato a dispositivo ESPHome.",
            "excluded": "Dispositivo ESPHome gerido excluído e ponte recarregada.",
            "restored": "Dispositivo ESPHome gerido restaurado no estado desativado.",
            "operationFailed": "A operação do Gestor ESPHome não foi concluída. Atualize o estado do dispositivo antes de tentar de novo.",
            "partialFailure": "A configuração foi guardada, mas uma operação de seguimento ainda está pendente ou falhou. Reveja o estado do dispositivo e tente de novo."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Permissão de ações do HA",
            "expectedFirmware": "Firmware esperado",
            "observedFirmware": "Firmware observado",
            "connection": "Ligação resolvida",
            "connectionEvidence": "Evidências da ligação",
            "lastIngressResult": "Resultado da última entrada",
            "actionRegistered": "Ação RF registada",
            "lastIngress": "Última entrada RF aceite",
            "ingressCounts": "Entradas recebidas / aceites / rejeitadas"
          },
          "actions": {
            "regenerateV3": "Gerar firmware novo",
            "openBuilder": "Abrir gerador de firmware do relé"
          },
          "health": {
            "applicationError": "A ida e volta da API nativa funciona, mas a rota RF integrada está indisponível.",
            "firmwareUpdateRequired": "O firmware deste dispositivo é demasiado antigo para esta versão do RUBISE, por isso nada do que ele envia chega."
          }
        }
      },
      "help": {
        "title": "Ajuda",
        "required": "Obrigatório",
        "optional": "Opcional",
        "sensitive": "Sensível",
        "roles": {
          "alarm_panel": {
            "title": "Painel de alarme",
            "description": "Um dispositivo com teclado/ecrã que recebe atualizações em direto do estado e das políticas e pede intenções de armar, desarmar, credenciais, emparelhamento e emergência através do circuito de segurança normal do RUBISE."
          },
          "title": "Funções geridas",
          "state_checker": {
            "title": "Verificador de estado",
            "description": "Um dispositivo de estado com ecrã ou LED que recebe atualizações de estado do alarme, disparo, sensores, emparelhamento e SOS. O Home Assistant continua a ser a referência."
          },
          "relay": {
            "title": "Ponte de recetor RF",
            "description": "Recebe a atividade de sensores RF em bruto ou normalizada e encaminha-a para o RUBISE. Esta função não é um controlador genérico de sirene física, estroboscópio ou relé de saída."
          }
        },
        "copyExample": "Copiar exemplo",
        "builder": {
          "title": "Gerador de YAML",
          "description": "O Gerador de YAML cria uma configuração inicial suportada e um contrato de serviços para uma placa, um ecrã e uma função RUBISE selecionados.",
          "limit": "Não é o Painel ESPHome, o compilador nem o gravador. Valide o YAML gerado na sua instalação do ESPHome, mantenha os segredos nos segredos do ESPHome, compile-o e teste o equipamento real antes de depender dele.",
          "supportedRoles": "Funções suportadas",
          "supportedBoards": "Predefinições de placa suportadas",
          "generatorVersion": "Versão do contrato do gerador",
          "guideline": "Trate o YAML gerado como um exemplo funcional, não como o único desenho suportado. O valor do Gestor ESPHome está nos seus protocolos: serviços por função sobre a API nativa, deteção por assinatura de serviço, sincronização de estado e de políticas, verificações de ligação e a segurança de comandos do RUBISE. O YAML adaptado ou escrito à mão que implemente os mesmos serviços é suportado da mesma forma."
        },
        "copySuccess": "Exemplo copiado.",
        "direction": {
          "deviceToRubise": "Do dispositivo para o RUBISE",
          "rubiseToDevice": "Do RUBISE para o dispositivo"
        },
        "manager": {
          "title": "Dispositivos geridos",
          "description": "Os Dispositivos geridos ligam um nó ESPHome já registado no Home Assistant a uma função do RUBISE. A função controla que serviços com âmbito de nó o RUBISE regista e chama.",
          "discovery": "A deteção apenas propõe candidatos. Reveja o prefixo do nó e a função antes de adicionar um dispositivo; a inferência da função é intencionalmente conservadora. Recarregue a ponte depois de alterar serviços YAML personalizados."
        },
        "troubleshooting": {
          "title": "Resolução de problemas",
          "item2": "Sem atualizações de estado: envie status_ping, confirme que o dispositivo está ativado e online e depois inspecione os registos do ESPHome e do Home Assistant.",
          "item3": "Comando rejeitado: leia command_result; verifique o estado do alarme, a disponibilidade dos modos, a política de PIN, as permissões e o bloqueio.",
          "item1": "Serviços em falta: verifique o prefixo do nó, a função, os serviços de API gerados, o recarregamento da ponte e a permissão de ações do Home Assistant.",
          "item4": "Atividade RF ignorada: confirme a função de recetor RF e envie tramas em bruto válidas ou um evento de sensor normalizado completo.",
          "item7": "Um exemplo da Ajuda está desatualizado: use a lista exata de serviços em execução mostrada aqui e comunique a versão do esquema com o diagnóstico seguro.",
          "item6": "O YAML gerado já não valida: compare as alterações da versão do ESPHome e gere de novo, depois execute outra vez a validação e a compilação do ESPHome.",
          "item5": "O ecrã ou teclado comporta-se incorretamente: compare a placa, o ecrã, a rotação, as dimensões, os pinos e as definições da matriz tátil/de teclas geradas com o equipamento real."
        },
        "openBuilder": "Abrir Gerador de YAML",
        "availableRoles": "Disponível para as funções",
        "limitations": {
          "title": "Limitações atuais",
          "item1": "O Gestor ESPHome não compila, não grava, não atualiza nem recupera firmware ESPHome.",
          "item3": "A função de recetor RF não fornece um contrato genérico de relé físico de saída do alarme.",
          "item2": "A deteção de funções e a inferência do equipamento são sugestões, não prova de cablagem nem de capacidade.",
          "item4": "O YAML personalizado e os componentes de terceiros continuam a ser da responsabilidade do administrador e podem mudar entre versões do ESPHome.",
          "item5": "A aceitação do serviço confirma que o RUBISE processou um pedido; não prova que um ecrã, uma buzina, um leitor ou um relé físico tenha atuado corretamente.",
          "item6": "fingerprint_delete_all pode ser declarado pelo YAML gerado do Painel de alarme como um gancho local de compatibilidade, mas o RUBISE não o chama atualmente através do contrato de execução gerido."
        },
        "testing": {
          "title": "Fluxo de testes seguro",
          "step1": "Mantenha um caminho de recuperação funcional e faça cópia de segurança do YAML implementado.",
          "step4": "Use status_ping e inspecione o estado devolvido antes de testar os controlos.",
          "step2": "Valide e compile antes de gravar; os avisos não são prova do equipamento.",
          "step3": "Confirme o Wi-Fi, a API nativa, a encriptação, o OTA e a sincronização da hora.",
          "step5": "Teste uma ação autorizada de cada vez, com o alarme desarmado e sem nenhum incidente ativo.",
          "step6": "Verifique command_result, o Histórico, o comportamento do bloqueio de PIN, o comportamento de religação e as entradas físicas no dispositivo real."
        },
        "filterRole": "Filtrar serviços por função",
        "serviceReference": {
          "title": "Referência completa de serviços",
          "description": "Os serviços têm âmbito do nó ESPHome. Substitua <NODE> pelo prefixo de serviço configurado. Os serviços do dispositivo para o RUBISE são registados pelo RUBISE; os serviços do RUBISE para o dispositivo têm de ser declarados no YAML do dispositivo."
        },
        "filterDirection": "Filtrar serviços por direção",
        "pinPolicies": "Políticas de PIN das plataformas externas",
        "copyError": "Não foi possível copiar o exemplo.",
        "custom": {
          "title": "Alterar o YAML gerado ou personalizado",
          "warning": "Gere para um ficheiro separado e compare as alterações antes de substituir o YAML implementado. Valide e compile de novo após cada alteração de versão do ESPHome, placa, framework, pino, componente ou esquema de serviço.",
          "description": "Pode adaptar o YAML gerado, ou escrever o seu, para outras placas, ecrãs, teclados, disposições ou sensores adicionais. Mantenha o prefixo do nó, as chaves de serviço, os nomes e os tipos dos campos alinhados com esta referência de execução: é nela que o RUBISE se baseia. Mantenha ou reimplemente a lógica de recuperação e de proteção das impressões digitais gerada, se a reescrever."
        },
        "noFields": "Este serviço não tem campos de dados.",
        "sync": {
          "title": "Sincronização de estado, de políticas e de resultados",
          "authority": "Os pedidos de armar e desarmar entram no circuito normal de comandos do RUBISE. As permissões de PIN, o bloqueio, a disponibilidade dos modos, as regras do estado disparado e a proteção global do estado de armar são aplicados antes de o dispositivo receber um resultado do comando.",
          "description": "Um ping de estado do dispositivo pede ao RUBISE que devolva o estado atual do alarme e, nos Painéis de alarme, a política atual de comandos/PIN. As atualizações do Verificador de estado e do Painel de alarme transportam instantâneos do backend em vez de criar uma segunda máquina de estados do alarme."
        },
        "setup": {
          "step1": "Instale o ESPHome e adicione a integração ESPHome ao Home Assistant.",
          "step4": "Valide e compile o YAML na sua instalação do ESPHome antes de gravar o dispositivo.",
          "step2": "Crie um módulo no Gerador de YAML, escolha a função e o equipamento suportado e depois gere o YAML.",
          "step3": "Reveja as substituições, os pinos, a cablagem do ecrã, a encriptação da API, a autenticação OTA e os segredos do Wi-Fi.",
          "step7": "Recarregue a ponte ESPHome e confirme que os serviços esperados com âmbito de nó existem nas Ferramentas de programador do Home Assistant.",
          "step5": "Adicione o dispositivo ao Home Assistant e ative Permitir que o dispositivo execute ações do Home Assistant quando chamar serviços do RUBISE.",
          "step6": "Abra os Dispositivos geridos, detete ou adicione o nó, verifique o prefixo do serviço e atribua a função correspondente.",
          "step8": "Teste primeiro a sincronização de estado e depois os comandos, com o alarme desarmado e uma credencial autorizada normal.",
          "title": "Tutorial de configuração completa"
        },
        "contract": {
          "device_policy_sync": "Envia ao Painel de alarme os requisitos de PIN atuais e a política das plataformas externas.",
          "state_sync": "Pede um instantâneo do estado em direto do backend; os Painéis de alarme também recebem a sincronização da política de comandos.",
          "intent_pipeline": "Encaminha a intenção do teclado, de credenciais, de emparelhamento, de SOS ou de coação para o fluxo correspondente do RUBISE.",
          "sensor_pipeline": "Encaminha tramas RF em bruto válidas ou atividade de sensor normalizada através do circuito de sensores adequado do RUBISE.",
          "device_feedback": "Devolve o resultado do comando do backend para que o dispositivo possa mostrar a resposta de aceite, rejeitado, bloqueado ou erro.",
          "event_or_state_update": "Envia ao dispositivo um evento ou instantâneo de estado com autoridade do backend. Uma falha de envio não altera o estado do alarme.",
          "pairing_event": "Publica um sinal de emparelhamento para o fluxo de emparelhamento do RUBISE configurado; não cria diretamente um sensor de alarme.",
          "command_result": "Executa o circuito normal de comandos do alarme do RUBISE e devolve um resultado de comando estruturado ao dispositivo gerido de origem, quando suportado."
        },
        "unavailable": "A Ajuda do ESPHome está temporariamente indisponível. Os Dispositivos geridos e o Gerador de YAML continuam disponíveis.",
        "nativeApiNotice": "Os módulos ESPHome do RUBISE usam a API nativa do ESPHome do Home Assistant. O MQTT não é necessário para estes contratos de serviços geridos.",
        "description": "Configure dispositivos ESPHome para o RUBISE, compreenda cada função gerida e use a referência completa de serviços da API nativa.",
        "acceptedValues": "Valores aceites"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Relógio / SCK",
          "clockHelp": "Relógio SPI do RC522 obrigatório.",
          "mosiHelp": "Saída do controlador para o leitor.",
          "misoHelp": "Saída do leitor para o controlador.",
          "resetHelp": "Opcional. O IRQ normalmente fica desligado.",
          "csHelp": "O pino do RC522 marcado SDA é a seleção de chip SPI, não o SDA do I²C.",
          "cs": "Seleção de chip / SDA",
          "reset": "Reposição / RST"
        },
        "spi": {
          "title": "Barramento SPI do RC522",
          "useBoardDefaults": "Usar os pinos SPI recomendados para esta placa",
          "custom": "Modo SPI personalizado: o relógio, o MOSI e o MISO têm de estar todos selecionados.",
          "resolved": "Resolvido a partir da placa selecionada: relógio {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Esta placa personalizada não tem predefinições SPI conhecidas. Desative as predefinições da placa e escolha os três pinos SPI."
        },
        "enable": "Ativar leitor RFID/NFC RC522",
        "powerWarning": "Alimente o RC522 apenas a 3,3 V. Ligá-lo a 5 V pode danificar o leitor.",
        "description": "O RC522 exige um barramento SPI completo. O relógio, o MOSI e o MISO vêm por omissão do perfil da placa selecionada."
      },
      "gpioPlanner": {
        "planning": "A planear…",
        "auto": "Selecionado automaticamente",
        "removeButton": "Remover botão",
        "displayEnable": "Ativar ecrã",
        "moveUp": "Mover botão para cima",
        "hold3": "Manter 3–5 segundos",
        "moveDown": "Mover botão para baixo",
        "risky": "Pinos de risco: {details}.",
        "custom": "Atribuição personalizada",
        "hold5": "Manter 5–10 segundos",
        "ledEnable": "Ativar LED de estado",
        "addButton": "Adicionar botão físico",
        "press": "Premir (menos de 3 segundos)",
        "hold10": "Manter 10 segundos ou mais",
        "shared": "{source}; linha partilhada do barramento {bus}.",
        "unverified": "Pinos de placa não verificados: {details}.",
        "applied": "Foi aplicado um plano de GPIO sem conflitos.",
        "extendedTitle": "Estou a usar uma placa com GPIO adicionais",
        "resolve": "Resolver conflitos / Reaplicar recomendações",
        "displayHelp": "Desative isto em painéis só com botões, só com credenciais ou sem ecrã.",
        "ledHelp": "Desative isto quando o painel não tem indicador de estado discreto ou RGB.",
        "insufficient": "Os módulos selecionados precisam de mais GPIO; reveja as atribuições indicadas.",
        "buttonLimit": "Até oito botões. Cada pressão completa executa exatamente uma ação de duração quando é largada.",
        "capacity": "Não resta nenhum GPIO seguro para {roles}. Desative um módulo, reduza o tamanho do teclado ou configure abaixo uma placa maior.",
        "extendedHelp": "Permite a introdução manual de GPIO0–GPIO99 fora do perfil ESP32 clássico selecionado. Não permite cablagem duplicada fora de barramentos nem atribuições eletricamente inválidas conhecidas."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Copiado",
          "copyYaml": "Copiar YAML",
          "copyKey": "Copiar chave",
          "download": "Transferir",
          "title": "YAML gerado",
          "downloadStageOne": "Transferir fase 1",
          "downloadStageTwo": "Transferir fase 2",
          "copyStageOne": "Copiar YAML da fase 1",
          "copyStageTwo": "Copiar YAML da fase 2",
          "stageOneTitle": "Fase 1: alterar a palavra-passe do módulo",
          "savedApiKey": "Chave de encriptação da API guardada para este YAML",
          "stageTwoTitle": "Fase 2: voltar a ligar com a nova palavra-passe",
          "stageTwoLocked": "Confirme a conclusão da fase 1 para revelar e ativar a fase 2.",
          "stageOneAck": "Gravei a fase 1 com êxito e mantive a palavra-passe gerada disponível.",
          "savedApiKeyHelp": "Esta chave é guardada com este módulo do gerador e reutilizada quando este YAML for gerado de novo.",
          "stageTwoHelp": "Grave este ficheiro em segundo lugar. Usa a mesma palavra-passe gerada e não tenta outra alteração.",
          "stageOneHelp": "Grave este ficheiro primeiro. Liga-se com a palavra-passe atual ou de fábrica e escreve a nova palavra-passe gerada."
        },
        "localTo": "para",
        "consider": "Considere:",
        "meta": {
          "noManualFiles": "Sem ficheiros manuais",
          "oneFlash": "1 gravação de firmware",
          "passwordBinding": "Associação de palavra-passe",
          "twoFlashes": "2 gravações de firmware",
          "stockEsphome": "Componente ESPHome de origem",
          "manualCopy": "Cópia manual do componente",
          "offlineCompile": "Offline depois da cópia local",
          "noModuleIdentity": "Sem verificação de identidade do módulo",
          "firstCompileInternet": "Internet na primeira compilação",
          "enhanced": "Associação de palavra-passe e de endereço"
        },
        "default": "Predefinição recomendada",
        "title": "Segurança do módulo de impressões digitais",
        "methods": {
          "native": {
            "title": "Proteção nativa de duas gravações do ESPHome",
            "risk": "As duas gravações são necessárias. Perder a palavra-passe gerada ou saltar a fase 2 pode deixar o módulo inacessível.",
            "body": "Usa o ESPHome de origem. A fase 1 altera a palavra-passe do módulo; a fase 2 volta a ligar com essa mesma palavra-passe e remove a instrução de alteração da palavra-passe."
          },
          "unprotected": {
            "title": "Modo de compatibilidade nativo sem proteção",
            "body": "Usa o funcionamento de impressões digitais por posições de origem, com uma gravação e sem componente externo.",
            "risk": "O êxito da comunicação não identifica o módulo físico original. Pode ser aceite um substituto compatível com posições registadas correspondentes."
          },
          "github": {
            "title": "Proteção reforçada a partir de uma versão do GitHub fixada",
            "risk": "A primeira compilação precisa de acesso ao GitHub. A versão está fixada e só muda quando selecionar deliberadamente uma versão mais recente.",
            "body": "Cole um YAML e grave uma vez. O ESPHome transfere o componente de impressões digitais autónomo do RUBISE a partir de uma versão imutável. Depois da ligação, o RUBISE configura e verifica uma palavra-passe e um endereço aleatórios do módulo."
          },
          "local": {
            "title": "Proteção reforçada a partir de uma cópia local do componente",
            "risk": "Tem de manter a cópia local completa e atualizá-la manualmente ao selecionar um protocolo de componente mais recente.",
            "body": "Usa o mesmo componente reforçado sem depender de uma compilação online, depois de copiar manualmente os cinco ficheiros do componente para a pasta components do ESPHome."
          }
        },
        "localFiles": "O destino tem de conter exatamente:",
        "localIntro": "Copie a versão só com o componente, ou copie",
        "nativeWarning": "Conclua a fase 1 antes da fase 2. Os dois ficheiros gerados partilham uma palavra-passe. Guarde-a em segurança; o RUBISE nunca a mostra no diagnóstico."
      },
      "builder": {
        "addModule": "Adicionar módulo/dispositivo",
        "addModuleHeading": "Adicionar módulo ESPHome",
        "cancel": "Cancelar",
        "close": "Fechar",
        "configureRc522": "Configurar RC522",
        "copied": "Copiado!",
        "copySecrets": "Copiar secrets.yaml",
        "currentGenerator": "Gerador atual",
        "definitionValid": "Definição válida",
        "definitionValidWarnings": "Definição válida com avisos",
        "delete": "Eliminar",
        "deleteConfirm": "Eliminar {{name}}?",
        "downloadSecrets": "Transferir secrets.yaml",
        "duplicate": "Duplicar",
        "edit": "Editar",
        "editModule": "Editar módulo ESPHome",
        "empty": "Ainda não há módulos de equipamento. Adicione um módulo Relé, Verificador de estado, Painel de alarme ou Leitor de credenciais para gerar o primeiro YAML do ESPHome.",
        "expandedHint": "Vista ampliada da pré-visualização atual da cablagem.",
        "generate": "Gerar",
        "generatedSecrets": "secrets.yaml gerado",
        "generatedSecretsHelp": "Este ficheiro contém os valores em texto simples dos nomes de segredos referidos pelo YAML principal. Coloque estas entradas no secrets.yaml do ESPHome ou junte-as a um ficheiro existente.",
        "intro": "Crie o YAML do equipamento do Home Alarm a partir das definições de módulo guardadas. A geração de Relé, Verificador de estado, Painel de alarme e Leitor de credenciais partilha este fluxo do gerador.",
        "moduleDeleted": "Módulo eliminado.",
        "moduleLabel": "Nome do módulo",
        "moduleLabelHelp": "Nome do gerador guardado e mostrado neste painel; serve também de base para o nome amigável, o slug e os nomes de segredos predefinidos.",
        "moduleType": "Tipo de módulo",
        "moduleTypeHelp": "Escolha a função do equipamento. Relé, Verificador de estado, Painel de alarme e Leitor de credenciais reutilizam o mesmo fluxo do gerador, mas só expõem os controlos correspondentes.",
        "needsConfiguration": "Requer configuração",
        "noYamlUntilValid": "Nenhum YAML é mostrado até a validação passar. A compilação do ESPHome continua a ser feita fora do Home Assistant.",
        "notValidated": "Não validado",
        "save": "Guardar",
        "saving": "A guardar…",
        "scaffold": "Esqueleto",
        "scaffoldOnly": "A geração de YAML é apenas um esqueleto para este tipo na v1.",
        "toolbarHint": "Este gerador valida a configuração e a estrutura gerada, mas não compila o ESPHome dentro do Home Assistant.",
        "validate": "Validar",
        "validationBlocked": "A validação da definição bloqueou a geração.",
        "validationPassed": "A validação da definição passou. A validação e a compilação pela CLI do ESPHome são verificações separadas.",
        "validationWarnings": "A validação da definição passou com avisos. A validação e a compilação pela CLI do ESPHome são verificações separadas.",
        "wiringPreview": "Pré-visualização da cablagem",
        "zoomTip": "Sugestão: o zoom do navegador ou o zoom por pinça funciona bem aqui para inspecionar pormenores de encaminhamento apertados.",
        "guidelineTitle": "O YAML gerado é um ponto de partida",
        "guidelineNotice": "Funciona tal como gerado, mas trate-o como uma orientação e adapte-o ao seu equipamento e às suas necessidades. O verdadeiro valor está nos protocolos do Gestor ESPHome: encontra qualquer dispositivo ESPHome que mantenha o prefixo do nó e os nomes de serviços e campos da respetiva função, mantém-no sincronizado com o alarme, verifica a ligação e passa os seus comandos pelas verificações de segurança normais do RUBISE. A Ajuda lista todos os serviços."
      },
      "ui": {
        "actionButtons": "Botões de ação",
        "activeBuzzer": "Buzzer ativo",
        "activeBuzzerSounder": "Buzzer ativo / avisador sonoro",
        "advanced": "Avançado",
        "advancedPathBoardsNotListed": "Caminho avançado para placas não listadas acima. Introduza o id exato da placa ESPHome.",
        "alarmPanelWiringGuide": "Guia de cablagem do painel de alarme",
        "alarmPanelWiringPreview": "Pré-visualização da cablagem do painel de alarme",
        "allListedLevelsEmittedExactly": "Todos os níveis listados são emitidos exatamente como selecionados. NONE desativa os registos do firmware; DEBUG, VERBOSE e VERY_VERBOSE ativam também o registo série por UART a 115200 baud.",
        "allowedControlledBenchSetupBut": "Permitido para uma instalação de teste controlada, mas fortemente desaconselhado, porque qualquer pessoa nas proximidades pode ligar-se ao ponto de acesso de recurso enquanto estiver ativo.",
        "allowedControlledBenchSetupBut2": "Permitido para uma instalação de teste controlada, mas fortemente desaconselhado.",
        "alwaysRequirePinLocally": "Exigir sempre o PIN localmente",
        "anyInputCapableGpioChoose": "Qualquer GPIO com capacidade de entrada à sua escolha. Ligue este pino do ESP32 ao terminal TX do módulo de impressões digitais.",
        "anyOutputCapableGpioChoose": "Qualquer GPIO com capacidade de saída à sua escolha. Ligue este pino do ESP32 ao terminal RX do módulo de impressões digitais.",
        "apiEncryptionKeyCopied": "Chave de encriptação da API copiada.",
        "apiEncryptionKeyGeneratedSave": "Chave de encriptação da API gerada. Guarde o módulo para a manter neste YAML.",
        "apiEncryptionKeyValue": "Valor da chave de encriptação da API",
        "apiSecretName": "Nome do segredo da API",
        "arduinoDefaultAlarmPanelCredential": "O Arduino é a predefinição para as compilações de painel de alarme, leitor de credenciais e verificador de estado, mas pode mudar se precisar de testar outra framework.",
        "armingRepeatInterval": "Intervalo de repetição durante o armamento",
        "assignManagedSensor": "atribuir um sensor gerido",
        "backendStillValidatesEveryCommand": "O backend continua a validar todos os comandos; isto apenas controla quando o painel físico pergunta localmente.",
        "backlightGpio": "GPIO da retroiluminação",
        "base64Hint": "O ESPHome espera um valor em base64 gerado a partir de 32 bytes aleatórios.",
        "beepDuringArmingCountdown": "Sinal sonoro durante a contagem decrescente de armamento",
        "beepDuringTrigger": "Sinal sonoro durante o disparo",
        "beepSensorEvents": "Sinal sonoro em eventos de sensores",
        "beepStateChanges": "Sinal sonoro em mudanças de estado",
        "bindEachLed": "Associe cada saída LED a um sensor gerido do RUBISE. Isto substitui a antiga nomenclatura fixa {{first}}, {{second}} e semelhantes.",
        "blueLed": "LED azul",
        "boardIdHint": "Escolha o id da placa ESPHome separadamente da framework. O relé usa ESP-IDF por predefinição; o painel de alarme, o leitor de credenciais e o verificador de estado usam Arduino por predefinição.",
        "boardPreset": "Predefinição de placa",
        "boardSpiDefaults": "Usar os valores SPI predefinidos da placa",
        "builderGeneratesEsphomeMatrixKeypad": "O gerador cria matrix_keypad do ESPHome mais key_collector. Se ao premir 2 se ler 4, ou A se ler *, a cablagem de linhas e colunas está trocada.",
        "buzzerBeepDuration": "Duração do sinal sonoro do buzzer",
        "buzzerSignalGpio": "GPIO do sinal do buzzer",
        "buzzerVoltage": "Tensão do buzzer",
        "chooseHomeAlarmManagedSensor": "Escolha o sensor gerido do RUBISE que deve acender este LED.",
        "clearGpios": "Limpar GPIO",
        "clockFormat": "Formato do relógio",
        "colorTag": "Etiqueta de cor",
        "columnsFirst": "colunas primeiro",
        "columnsFirst2": "Colunas primeiro",
        "commandFeedbackWakeDuration": "Duração de ativação após um comando",
        "commonAnodeShownFourthLed": "O ânodo comum é mostrado apenas como o quarto pino do LED. A cablagem de alimentação e comum não é encaminhada de propósito.",
        "commonCathodeShownFourthLed": "O cátodo comum é mostrado apenas como o quarto pino do LED. A cablagem de massa e comum não é encaminhada de propósito.",
        "compactDashboardLayoutEnabledLarger": "A disposição compacta do painel de controlo está ativada para conjuntos de sensores maiores.",
        "connectPn532Sck": "Ligue ao SCK do PN532.",
        "connectorOrder": "Ordem do conector",
        "connectorOrderCurrently": "A ordem do conector é atualmente {{order}}.",
        "connectorOrderPreviewNote": "Ordem do conector: {{order}} · A pré-visualização usa as seleções de GPIO atuais do gerador.",
        "connectorShort": "Conector: {{order}}",
        "controlsSmallClockShownGenerated": "Controla o pequeno relógio mostrado nos ecrãs gerados dos painéis de alarme.",
        "copied": "Copiado!",
        "copy": "Copiar",
        "copyFailedSelectTextCopy": "Falha ao copiar. Selecione o texto e copie-o manualmente.",
        "credentialOutput": "Saída de credenciais",
        "credentials": "Credenciais",
        "currentlyDisabled": "atualmente desativado",
        "customBoardHasNoKnown": "Esta placa personalizada não tem valores SPI predefinidos conhecidos. Selecione os três pinos do barramento.",
        "customSpiStored": "Os pinos do barramento SPI personalizado são guardados na definição deste painel.",
        "dedicatedPn532ChipSelectPin": "Pino de seleção de chip dedicado do PN532.",
        "defaultBackendBehaviorRequiresPin": "Por predefinição, o backend exige um PIN para desarmar, a menos que o RUBISE esteja configurado de outra forma.",
        "defaultOneBeepPerSecond": "Por predefinição é um sinal sonoro por segundo enquanto o painel está em modo pendente ou de armamento.",
        "defaultPathLowCurrentActive": "Caminho predefinido para buzzers ativos de baixa corrente que podem ser comutados diretamente a partir de um GPIO de 3,3 V.",
        "definitionValidationFoundIssues": "A validação da definição encontrou problemas.",
        "definitionValidationPassed": "A validação da definição foi concluída com êxito.",
        "deviceSlug": "Slug do dispositivo",
        "disabled": "desativado",
        "disabledBecauseSetupApOpen": "Desativado porque o ponto de acesso de configuração está aberto.",
        "discreteLedCount": "Número de LED discretos",
        "display": "Ecrã",
        "displayBacklight": "Retroiluminação do ecrã",
        "displayDisabled": "Ecrã desativado",
        "displayI2cAddress": "Endereço I2C do ecrã",
        "displayPreset": "Predefinição de ecrã",
        "displayReset": "Reposição do ecrã",
        "displayUpdateInterval": "Intervalo de atualização do ecrã",
        "displayedHomeAssistantUsedFallback": "Mostrado no Home Assistant e usado para o nome do ponto de acesso de recurso de configuração.",
        "displayedHomeAssistantUsedSetup": "Mostrado no Home Assistant e usado para a etiqueta do ponto de acesso de configuração.",
        "eachLedSlotBindsOne": "Cada ranhura de LED associa-se a um sensor gerido. Vários LED podem ficar acesos ao mesmo tempo.",
        "editMs": "Editar em ms",
        "editSeconds": "Editar em segundos",
        "effectiveMatrixMapping": "Mapeamento efetivo da matriz",
        "enableActiveBuzzerSounder": "Ativar buzzer ativo / avisador sonoro",
        "enableAs608GrowFingerprintReader": "Ativar o leitor de impressões digitais AS608 / Grow",
        "enableMatrixKeypad": "Ativar teclado de matriz",
        "enablePhysicalActionButtons": "Ativar botões de ação físicos",
        "enablePn532NfcReaderSpi": "Ativar leitor NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Ativado por predefinição para que o painel dê sinal de vida durante um alarme disparado.",
        "enabledLedChannels": "Canais LED ativados",
        "enablesDetailedFingerprintComponentMessages": "Ativa mensagens detalhadas do componente de impressões digitais quando o nível do registo é DEBUG ou mais detalhado. O nível de registo selecionado continua a prevalecer, e GPIO1/GPIO3 continuam reservados quando usados pelo leitor.",
        "encryptedApiKeyEsphome2026": "Encriptado com a chave da API (ESPHome 2026.9 ou posterior)",
        "esp32ControllerOutputPn532Mosi": "Saída do controlador ESP32 para o MOSI do PN532.",
        "espIdfDefaultRelayBuilds": "O ESP-IDF é a predefinição para as compilações de relé.",
        "espIdfDefaultsCanVery": "As predefinições do ESP-IDF podem ser muito curtas para uma cablagem OLED no limite. Use 10 ms ou 13 ms quando o ecrã responder com NACK ou falhar de forma intermitente.",
        "esphomeApiEncryptionExpectsBase64": "A encriptação da API do ESPHome espera base64 gerado a partir de exatamente 32 bytes aleatórios.",
        "esphomeDefault50khz": "Predefinição do ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Use apenas se o seu ESPHome Device Builder for anterior a 2026.9, que não reconhece a encriptação OTA. A palavra-passe autentica as atualizações, mas o firmware é enviado sem encriptação, e o ESPHome 2026.9+ avisa que isso desperdiça flash e RAM. Um dispositivo que já executa firmware encriptado precisa de uma instalação a partir de um builder 2026.9+ neste modo (ou de um flash por USB) antes de um builder mais antigo o poder atualizar.",
        "esphomeFrameworkDefault": "Predefinição do ESPHome / da framework",
        "esphomeManagerCompatibility": "Compatibilidade com o ESPHome Manager",
        "esphomeNodeNameHaService": "Nome do nó ESPHome. O prefixo do serviço HA usará sublinhados em vez de hífenes.",
        "esphomeNodeNameKeepLowercase": "Nome do nó ESPHome. Mantenha-o em minúsculas com hífenes.",
        "esphomeNodeNameLowercaseLetters": "Nome do nó ESPHome. Use letras minúsculas, números e hífenes.",
        "esphomeReportsDisplayCommunicationFailed": "Se o ESPHome indicar falha de comunicação com o ecrã, comece com a predefinição ou 50 kHz, confirme o endereço no registo da pesquisa I2C e depois verifique a cablagem SDA/SCL e as resistências pull-up.",
        "esphomeSecretsYamlReferences": "Usar referências ao secrets.yaml do ESPHome",
        "expandPreview": "Expandir pré-visualização",
        "expandTimingLedBehaviorControls": "Expanda para aceder aos controlos de temporização e de comportamento dos LED. Ficam ocultos por predefinição para manter limpo o caminho de cablagem habitual.",
        "expandedViewDisplayBusPer": "Vista expandida do barramento do ecrã e das saídas LED por sensor.",
        "expandedViewEsp32RelayBoard": "Vista expandida da placa de relé ESP32 e da cablagem do recetor RF.",
        "expandedViewKeypadDisplayLeds": "Vista expandida do teclado, do ecrã, dos LED, do buzzer e do encaminhamento dos módulos opcionais.",
        "fingerprintReader": "Leitor de impressões digitais",
        "fingerprintSensing": "Deteção de impressões digitais",
        "fingerprintStartupDiagnostics": "Diagnóstico de arranque das impressões digitais",
        "fingerprintUartBaudRate": "Velocidade UART do leitor de impressões digitais",
        "fingerprintWorkflow": "Fluxo de impressões digitais «{{action}}» aberto. Reveja o firmware gerado antes de o gravar.",
        "fingerprintWorkflowStage": "Fluxo de impressões digitais «{{action}}» aberto para a fase {{stage}}. Reveja, transfira e grave a fase de firmware realçada.",
        "firmwareUpdatesApiEncryptionKey": "As atualizações de firmware usam a chave de encriptação da API, por isso o envio é encriptado e não é preciso uma palavra-passe OTA separada. Requer o ESPHome Device Builder 2026.9 ou posterior. Se o dispositivo ainda executar firmware compilado com um ESPHome anterior a 2026.9, o builder não lhe enviará uma atualização encriptada: instale uma vez em modo legado a partir de um builder 2026.9+ e depois volte ao modo normal.",
        "firstKeypadWiresInterpretedColumns": "Os primeiros fios do teclado são interpretados como colunas e os restantes como linhas.",
        "firstKeypadWiresInterpretedRows": "Os primeiros fios do teclado são interpretados como linhas e os restantes como colunas.",
        "followRubiseBackendPolicy": "Seguir a política do backend do RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Nome amigável do dispositivo",
        "future": "futuro",
        "generatedPanelServicesMatchAlarm": "Os serviços gerados do painel correspondem ao papel alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update e as chamadas de saída arm/disarm/keypad_intent. Os painéis de alarme usam os serviços da API ESPHome do Home Assistant, não MQTT.",
        "generatedServicesMatchCredentialReader": "Os serviços gerados correspondem ao papel credential_reader: entrada canónica credential_scan mais os serviços correlacionados de resposta do leitor, registo, identificação e estado. Este dispositivo nunca expõe controlos de armar ou desarmar e nunca autoriza credenciais localmente.",
        "generationBlockedValidation": "Geração bloqueada pela validação.",
        "genericSensorType": "genérico",
        "gpio4RecommendedDefaultCommonEsp32": "O GPIO4 é a predefinição recomendada para as compilações ESP32 de relé habituais. Os pinos acima de GPIO39 são mostrados para planeamento, mas a validação bloqueia-os no ESP32.",
        "gpioAssignments": "Atribuições de GPIO",
        "gpioNumber": "Número do GPIO",
        "greenLed": "LED verde",
        "ground3v3OtherCommonReturn": "A massa, o 3V3 e outros retornos comuns são omitidos de propósito para manter o encaminhamento legível.",
        "groundReturnShownPinoutRouted": "A massa/retorno é mostrada apenas como pinagem. A pré-visualização encaminhada só desenha o caminho do sinal.",
        "howLongDisplayStaysAwake": "Durante quanto tempo o ecrã fica ativo após uma mudança de estado ou uma reconexão.",
        "howLongEachSensorLed": "Durante quanto tempo cada LED de sensor fica aceso após atividade.",
        "howLongPairingSuccessDuplicate": "Durante quanto tempo as mensagens de êxito, duplicado ou falha da associação ficam visíveis.",
        "howLongSensorActivityStays": "Durante quanto tempo a atividade de um sensor fica visível no ecrã.",
        "howLongStartupScreenStays": "Durante quanto tempo o ecrã de arranque fica visível após o arranque.",
        "howLongStartupStatusLed": "Durante quanto tempo o estado de arranque e o autoteste dos LED ficam ativos após o arranque.",
        "howManyPerSensorLeds": "Quantos LED por sensor este painel de controlo deve acionar.",
        "i2cAddress": "Endereço I2C",
        "i2cBusSpeed": "Velocidade do barramento I2C",
        "i2cDisplayHeader": "Cabeçalho do ecrã I2C",
        "i2cTimeout": "Tempo limite I2C",
        "inputFeedbackWakeDuration": "Duração de ativação após uma entrada",
        "integratedHomeAlarmRfBridge": "RF Bridge RUBISE integrado",
        "keep0DoNotWant": "Mantenha em 0 se não quiser que o tráfego de sinal de vida ative o ecrã do painel.",
        "keypad": "Teclado",
        "keypadConnectorStatus": "Ordem do conector do teclado definida como {{order}}. Linhas efetivas: {{rows}}. Colunas efetivas: {{columns}}.",
        "keypadDisabled": "Teclado desativado",
        "keypadRecommendedDefaults": "Predefinições recomendadas: A = Armar em casa, B = Armar ausente, C = Limpar entrada, D = Desarmar. A tecla # pode confirmar o desarmar e a tecla * pode limpar o PIN introduzido.",
        "keypadSize": "Tamanho do teclado",
        "keypadTransposedHint": "Se as teclas parecerem transpostas, altere o interruptor da ordem do conector acima em vez de reescrever cada pino à mão.",
        "keypadWithSize": "Teclado {{size}}",
        "label": "Etiqueta",
        "ledCommandDuration": "Duração do comando LED",
        "ledCommandFeedback": "LED na resposta a um comando",
        "ledDuringPairing": "LED durante a associação",
        "ledHeartbeatDuration": "Duração do sinal de vida do LED",
        "ledHoldDuration": "Duração de retenção do LED",
        "ledPairingResult": "LED no resultado da associação",
        "ledSelfTestDuration": "Duração do autoteste dos LED",
        "ledSensorEventDuration": "Duração do LED num evento de sensor",
        "ledSensorEvents": "LED em eventos de sensores",
        "ledSlotCount": "Número de ranhuras de LED",
        "ledStartupSelfTest": "Autoteste dos LED no arranque",
        "ledStateHeartbeat": "LED no sinal de vida do estado",
        "ledStateUpdates": "LED em atualizações de estado",
        "ledTriggeredAlarm": "LED com o alarme disparado",
        "ledType": "Tipo de LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Palavra-passe OTA legada (ESPHome Device Builder anterior a 2026.9)",
        "lengthEachOffBeepPulse": "Duração de cada pulso do sinal sonoro.",
        "loggerLevel": "Nível do registo",
        "lowCurrent33vActive": "Os buzzers ativos de 3,3 V e baixa corrente podem muitas vezes ser acionados diretamente a partir de um GPIO do ESP32, mas verifique primeiro o consumo de corrente.",
        "lowerValuesMakeKeypadPresses": "Valores mais baixos fazem as teclas premidas aparecer mais depressa no ecrã, à custa de mais redesenhos.",
        "lowerValuesRedrawOledMore": "Valores mais baixos redesenham o OLED com mais frequência e refletem as alterações mais depressa.",
        "managedSensor": "Sensor gerido",
        "managedSensorLabelsComeHome": "As etiquetas dos sensores geridos vêm do RUBISE. A alimentação e a massa são omitidas para manter legível o encaminhamento do sinal.",
        "managedSensorLedMap": "Mapa de LED de sensores geridos",
        "manualBoardId": "Id da placa manual",
        "mapsOneGpioOutputOne": "Associa uma saída GPIO a um indicador de atividade de um sensor gerido.",
        "matrixColumns": "Colunas: {{pins}}",
        "matrixRows": "Linhas: {{pins}}",
        "milliseconds": "Milissegundos",
        "moduleDuplicated": "Módulo duplicado.",
        "moduleSaved": "Módulo guardado.",
        "mostGrowCompatibleReaders57600": "A maioria dos leitores compatíveis com Grow usa 57600. Altere apenas se a documentação do leitor indicar outra velocidade.",
        "mostSmallOleds0x3cTry": "A maioria dos OLED pequenos usa 0x3C; experimente 0x3D se o painel não responder.",
        "mustLeast8CharactersUsed": "Tem de ter pelo menos 8 caracteres, se for usado.",
        "n100khzStandardMode": "100 kHz - modo padrão",
        "n10khzConservativeOledDefault": "10 kHz - valor conservador para OLED",
        "n10khzTroubleshootingLongWires": "10 kHz - resolução de problemas / fios longos",
        "n10msRecommendedEspIdfOled": "10 ms - recomendado para resolver problemas de OLED com ESP-IDF",
        "n13msEspIdfMaximum": "13 ms - máximo do ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Buzzer ativo de 3,3 V",
        "n33vActiveBuzzerDirect": "Buzzer ativo de 3,3 V · GPIO direto possível se a corrente for baixa",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Os teclados 3x3 só conseguem recolher os dígitos 1-9. Adicione botões de ação para os comandos de armar e desarmar.",
        "n433MhzRfReceiver": "Recetor RF de 433 MHz",
        "n50khzConservative": "50 kHz - conservador",
        "n50khzModerate": "50 kHz - moderado",
        "n50msArduinoStyleForgivingTimeout": "50 ms - tempo limite tolerante ao estilo Arduino",
        "n5vActiveBuzzer": "Buzzer ativo de 5 V",
        "n5vActiveBuzzerDriverTransistor": "Buzzer ativo de 5 V · requer driver ou transístor",
        "n5vActiveBuzzersShouldDriven": "Os buzzers ativos de 5 V devem ser acionados por um transístor ou um andar driver, não diretamente a partir do pino do ESP32.",
        "noBoardSelected": "Nenhuma placa selecionada",
        "noManagedSensorsAvailableYet": "Ainda não há sensores geridos disponíveis. Adicione-os primeiro na área Sensores/Dispositivos e volte aqui para os atribuir às ranhuras de LED.",
        "noOutgoingServices": "sem serviços de saída",
        "noTagGeneric": "Sem tag / genérico",
        "none": "nenhum",
        "normalizedEsphome": "normalizado no ESPHome",
        "notUsed": "Não utilizado",
        "offDefaultBecauseStateChanges": "Desativado por predefinição, porque as mudanças de estado já costumam ser visíveis no ecrã.",
        "offDefaultKeepNormalActivity": "Desativado por predefinição para manter silenciosa a atividade normal.",
        "oledDisplay": "Ecrã OLED",
        "oneTwoThreeChannelsDepending": "Use um, dois ou três canais, consoante o número de cores de LED que cablou realmente.",
        "openSectionTuneDisplayWording": "Abra esta secção para ajustar os textos do ecrã no arranque, em eventos de sensores, nas sobreposições de alarme e na associação.",
        "openSectionTuneTextPrinted": "Abra esta secção para ajustar o texto mostrado no ecrã do painel. Cada grupo abaixo controla um momento diferente da experiência do painel.",
        "openSetupApWithoutPassword": "Abrir o ponto de acesso de configuração sem palavra-passe",
        "optionalBacklightControlTftPresets": "Controlo opcional da retroiluminação para as predefinições TFT.",
        "optionalConnectReaderPinExplicitly": "Opcional. Ligue apenas a um pino do leitor explicitamente identificado como WAKEUP, TOUCH ou deteção de dedo; caso contrário, deixe vazio.",
        "optionalModules": "Módulos opcionais",
        "optionalOledsRequiredSomeTft": "Opcional para OLED; necessário em algumas predefinições TFT.",
        "optionalResetLineDisplaysExpose": "Linha de reposição opcional para ecrãs que a disponibilizam.",
        "optionalTftBacklightControl": "Controlo opcional da retroiluminação TFT.",
        "otaPasswordValue": "Valor da palavra-passe OTA",
        "otaSecretName": "Nome do segredo OTA",
        "otaUpdateSecurity": "Segurança das atualizações OTA",
        "outputStaysConfiguredHoldTime": "Esta saída fica ativa durante o tempo de retenção configurado quando o sensor associado comunica atividade.",
        "pairingResultWakeDuration": "Duração de ativação após o resultado da associação",
        "pathDesignedActiveBuzzersBuilt": "Este caminho foi concebido para buzzers ativos com oscilador integrado. O ESP32 limita-se a ligar e desligar o buzzer para criar os sinais sonoros do alarme.",
        "pinMaxLength": "Comprimento máximo do PIN",
        "pinPolicyArming": "Política de PIN para armar",
        "pinPolicyDisarming": "Política de PIN para desarmar",
        "pinoutPreview13Discrete": "Pré-visualização da pinagem para 1-3 LED discretos",
        "pinsColumnsThenRows": "Os pinos 1-{{count}} são tratados como colunas e depois os pinos {{start}}-{{end}} como linhas.",
        "pinsColumnsThenRows_one": "Os pinos 1-{{count}} são tratados como colunas e depois os pinos {{start}}-{{end}} como linhas.",
        "pinsRowsThenColumns": "Os pinos 1-{{count}} são tratados como linhas e depois os pinos {{start}}-{{end}} como colunas.",
        "pinsRowsThenColumns_one": "Os pinos 1-{{count}} são tratados como linhas e depois os pinos {{start}}-{{end}} como colunas.",
        "pn532Cs": "CS do PN532",
        "pn532GndGround": "GND do PN532 -> Massa",
        "pn532OutputEsp32ControllerInput": "Saída do PN532 para a entrada do controlador ESP32.",
        "pn532SpiClock": "Relógio SPI do PN532",
        "pn532SpiWiring": "Cablagem SPI do PN532",
        "pn532Vcc3v3VerifyBoard": "VCC do PN532 -> 3V3 (verifique a sua placa)",
        "presetsLimitedVerifiedEsphomeDriver": "As predefinições limitam-se a combinações de controlador/barramento do ESPHome verificadas, e não a nomes comerciais genéricos.",
        "previewShowsCurrentDisplayBus": "A pré-visualização mostra a cablagem atual do barramento do ecrã e o mapa de ranhuras de LED associadas a sensores geridos do RUBISE.",
        "previewShowsPhysicalReceiverWiring": "A pré-visualização mostra apenas a cablagem física do recetor.",
        "quickVisualCheckBeforeSaving": "Uma verificação visual rápida antes de guardar ou gravar. Mostra o plano atual de pinos, a ordem do conector e os módulos opcionais.",
        "rc522GndGround": "GND do RC522 -> Massa",
        "rc522ResetNotConnected": "RESET do RC522 -> Não ligado",
        "rc522Vcc3v3": "VCC do RC522 -> apenas 3V3",
        "readsIso14443NfcTags": "Lê tags NFC ISO 14443-A e envia cada UID para o gestor de credenciais do RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternativa recomendada ao RC522. O RC522 e o PN532 são mutuamente exclusivos numa mesma definição de painel.",
        "recommendedDefaultGpio4DataCommon": "Predefinição recomendada: use o GPIO4 para DATA nas compilações ESP32 de relé habituais. A pré-visualização acompanha a seleção atual do gerador.",
        "recommendedGpios": "Usar os GPIO recomendados",
        "recommendedGpiosMirrorKnownGood": "Os GPIO recomendados reproduzem a disposição comprovada do controlador anterior. Ajuste-os se a sua cablagem for diferente.",
        "recommendedGpiosPreselectedWorkingBaseline": "Os GPIO recomendados vêm pré-selecionados para uma base funcional. Altere qualquer um deles para corresponder à sua cablagem.",
        "recommendedHomeAssistantAllowsAction": "Recomendado. Quando o Home Assistant permite uma ação sem PIN, exija uma pressão de # antes de enviar, para evitar ativações acidentais.",
        "redLed": "LED vermelho",
        "relayConnectionCaption": "A pré-visualização mostra apenas a ligação física do recetor: DATA -> {{pin}}, mais 3V3 e GND.",
        "relayManagerCompat": "As rajadas de relé geradas são enviadas através de {{burst}}, o nó anuncia-se com {{ping}} e o relé expõe {{outgoing}} para a sincronização conduzida pelo gestor. Perfil de papel do relé atual: entrada {{incoming}}.",
        "relayV3SendsRawRf": "O relé envia rajadas RF em bruto pela rota gerida do RF Bridge integrado.",
        "relayV3WorkflowOpenedRegenerate": "O ficheiro do dispositivo está aberto. Gere-o de novo, reveja-o e grave o dispositivo.",
        "relayWiringGuide": "Guia de cablagem do relé",
        "relayWiringPreview": "Pré-visualização da cablagem do relé",
        "requireConfirmationPinFreeActions": "Exigir confirmação para ações sem PIN",
        "resolvedSpiBus": "Barramento SPI resolvido: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Rajada RF recebida",
        "rfBurstTarget": "Destino da rajada RF",
        "rfReceiverGpio": "GPIO do recetor RF",
        "routingLegend": "Legenda do encaminhamento",
        "rowsFirst": "linhas primeiro",
        "rowsFirst2": "Linhas primeiro",
        "rubisePanelSetting": "Usar a definição do painel RUBISE",
        "saveBeforeGenerating": "Guarde o módulo antes de gerar o YAML para que o mapeamento trocado seja o exportado.",
        "savedModuleUsedOptionalSecrets": "Guardado com este módulo e usado na pré-visualização opcional do secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Guardado com este módulo e escrito diretamente no YAML principal.",
        "screenText": "Texto no ecrã",
        "seconds": "Segundos",
        "secretsModeExplainer": "O modo secrets.yaml mantém limpo o YAML principal do dispositivo e referencia nomes guardados no secrets.yaml do ESPHome. O modo simples escreve os valores reais de chaves e palavras-passe diretamente no YAML gerado.",
        "secretsModeKeepsMainYaml": "O modo de segredos mantém limpo o YAML principal e pode gerar uma pré-visualização correspondente do secrets.yaml. O modo simples escreve os valores sensíveis diretamente no YAML do dispositivo.",
        "secretsYamlKeyFallbackProvisioning": "A chave do secrets.yaml para a palavra-passe do ponto de acesso de aprovisionamento de recurso. As palavras-passe ESPHome/WPA têm de ter pelo menos 8 caracteres.",
        "secretsYamlKeyUsedEsphome": "A chave do secrets.yaml usada pelo ESPHome para a encriptação da API.",
        "secretsYamlKeyUsedLegacy": "A chave do secrets.yaml usada para a antiga palavra-passe OTA do ESPHome.",
        "selectGpio": "Selecionar GPIO",
        "selectManagedSensor": "Selecionar sensor gerido",
        "sendWithoutPin": "Enviar sem PIN",
        "sensorEventRepeatInterval": "Intervalo de repetição de eventos de sensores",
        "sensorEventWakeDuration": "Duração de ativação por evento de sensor",
        "sensorLeds": "LED de sensores",
        "sensorOfType": "Sensor do tipo {{type}}",
        "sensorWakeDuration": "Duração de ativação por sensor",
        "sentUpstreamHomeAlarm": "enviado para o RUBISE",
        "setHardwareSwitchesJumpersSpi": "Coloque os interruptores/jumpers de hardware em modo SPI antes de ligar a alimentação",
        "setPn532BoardSwitchesJumpers": "Coloque os interruptores ou jumpers da placa PN532 em modo SPI antes de a alimentar. Siga os requisitos de tensão impressos no seu módulo específico.",
        "setupApPasswordValue": "Valor da palavra-passe do ponto de acesso de configuração",
        "setupApSecretName": "Nome do segredo do ponto de acesso de configuração",
        "setupApSecurity": "Segurança do ponto de acesso de configuração",
        "shownHomeAssistantUsedSetup": "Mostrado no Home Assistant e usado para o nome do ponto de acesso de configuração.",
        "showsTimeAlarmStateMost": "Mostra a hora, o estado do alarme e a atividade mais recente de um sensor gerido.",
        "signalFlow": "Fluxo do sinal",
        "singleColumnLayoutShownSmaller": "A disposição numa única coluna é mostrada para conjuntos de sensores mais pequenos.",
        "singleLedsShownStandardTwo": "Os LED simples são mostrados como encapsulamentos standard de dois pinos. Os retornos de alimentação e comum são mostrados apenas na pinagem e não são encaminhados.",
        "spiDisplayHeader": "Cabeçalho do ecrã SPI",
        "startupMessageDuration": "Duração da mensagem de arranque",
        "startupScreenDuration": "Duração do ecrã de arranque",
        "stateChangeRepeatInterval": "Intervalo de repetição de mudanças de estado",
        "stateCheckerCaption": "O verificador de estado associa cada ranhura de LED a um sensor gerido do RUBISE, pelo que o painel de controlo do dispositivo reflete os id reais do gestor de sensores em vez de nomes fixos.",
        "stateCheckerReusesVerifiedDisplay": "O verificador de estado reutiliza a lista de predefinições de ecrã verificadas do painel de alarme, mas aqui só são geradas as funções de ecrã e de saída.",
        "stateCheckerUsesManagedSensor": "O verificador de estado usa os id de sensores geridos do RUBISE. Atribua os sensores neste gerador em vez de fixar sensor_1, sensor_2, etc.",
        "stateCheckerWiringGuide": "Guia de cablagem do verificador de estado",
        "stateCheckerWiringPreview": "Pré-visualização da cablagem do verificador de estado",
        "stateHeartbeatWakeDuration": "Duração de ativação por sinal de vida do estado",
        "stateUpdateWakeDuration": "Duração de ativação por atualização de estado",
        "stateWakeDuration": "Duração de ativação por estado",
        "switchBetweenSecondsMillisecondsEditing": "Alterne entre segundos e milissegundos ao editar os tempos do ecrã e dos LED.",
        "taggedBlue": "Etiquetado azul",
        "taggedGreen": "Etiquetado verde",
        "taggedRed": "Etiquetado vermelho",
        "theseLabelsFeedStraightGenerated": "Estas etiquetas alimentam diretamente a lambda de ecrã gerada, pelo que pode alterar os textos do painel sem editar o YAML à mão após a exportação.",
        "theseLabelsFeedStraightGenerated2": "Estas etiquetas alimentam diretamente a lambda de ecrã gerada do verificador de estado, pelo que pode personalizar os textos do painel de controlo sem editar o YAML à mão após a exportação.",
        "timingEditorUnits": "Unidades do editor de tempos",
        "timingValuesStoredMillisecondsCan": "Os tempos são guardados em milissegundos. Pode editá-los aqui em segundos ou em milissegundos em bruto.",
        "timingsOptionalDisplayWordingState": "Tempos e textos de ecrã opcionais do painel de controlo do verificador de estado.",
        "transistorDriverStage5vActive": "Use um transístor ou um andar driver para buzzers ativos de 5 V. O gerador mantém a mesma lógica de GPIO, mas o caminho de hardware tem de ter buffer.",
        "triggerRepeatInterval": "Intervalo de repetição do disparo",
        "triggeredWakeDuration": "Duração de ativação por disparo",
        "uartLinesCrossEsp32Tx": "As linhas UART cruzam-se: TX do ESP32 → RX do leitor, e TX do leitor → RX do ESP32. Use uma massa comum e a tensão exigida pelo modelo exato do leitor.",
        "unassigned": "Não atribuído",
        "upThreeSeparateSingleColor": "Use até três LED independentes de uma só cor. Etiquetá-los como vermelho, verde e azul permite que se comportem como um indicador RGB discreto.",
        "usedGenerateOptionalSecretsYaml": "Usado para gerar a pré-visualização opcional do secrets.yaml. Tem de ter pelo menos 8 caracteres, se for introduzido.",
        "usedGenerateOptionalSecretsYaml2": "Usado para gerar a pré-visualização opcional do secrets.yaml.",
        "usedOledDisplayBus": "Usado para o barramento do ecrã OLED.",
        "useful3x3KeypadsPanelsDedicated": "Útil para teclados 3x3 ou painéis com botões dedicados de Em casa/Ausente/Desarmar.",
        "usesEsphomeFingerprintGrowOver": "Usa o fingerprint_grow do ESPHome por UART. O registo e a autenticação são tratados de forma centralizada pelo gestor de credenciais.",
        "vcc3v3GndGroundIrq": "VCC: apenas 3V3 · GND: Massa · IRQ: Não ligado",
        "visualGuideDisplayBusSensor": "Guia visual do barramento do ecrã e das saídas LED de sensores atualmente atribuídas no gerador.",
        "visualGuideEsp32RelayBoard": "Guia visual da placa de relé ESP32 e da cablagem do recetor RF.",
        "wakeDisplayShowState": "Ativar ecrã / mostrar estado",
        "wiringBoardPins": "Pinos da sua placa",
        "wiringBoardPinsHelp": "Conte os pinos dos dois lados da sua placa e escolha aqui o mesmo número.",
        "wiringBuiltInScreen": "Integrado na placa, nada a ligar.",
        "wiringChoiceCaution": "{{net}}, também usado pelo próprio ESP32",
        "wiringChoiceSwap": "{{net}}, trocar com {{pin}}",
        "wiringChoosePin": "Escolher um pino",
        "wiringClear": "Limpar marcas",
        "wiringFit": "Ajustar à janela",
        "wiringFixAll": "Corrigir tudo",
        "wiringFixMove": "Mudar para {{pins}}",
        "wiringFixScreen": "Usar estes pinos",
        "wiringFixUse": "Usar {{pins}}",
        "wiringGenericBoard": "O RUBISE não sabe onde ficam os pinos nesta placa, por isso mostra apenas os que estão a ser usados. Guie-se pelos nomes impressos na placa.",
        "wiringIntro": "Aponte para um fio, um pino ou um componente para seguir a ligação. Assinale cada ligação à medida que a faz.",
        "wiringIssueBoot": "O ESP32 também verifica estes pinos ao arrancar: {{pins}}. Se a placa não arrancar com tudo ligado, mude um deles para outro pino.",
        "wiringIssueBuiltIn": "O ecrã desta placa está ligado a pinos fixos, por isso as definições têm de corresponder: {{pins}}.",
        "wiringIssueConflict": "{{pin}} é usado mais do que uma vez: {{parts}}.",
        "wiringIssueConsole": "A ligação USB também usa estes pinos: {{pins}}. O envio por USB pode falhar enquanto houver algo ligado a eles.",
        "wiringIssueFlash": "{{pin}} pertence à memória do próprio ESP32 e não pode ser usado.",
        "wiringIssueInputOnly": "{{pin}} só consegue ler sinais, por isso não pode controlar {{parts}}.",
        "wiringIssueMissing": "{{pin}} ainda não tem pino.",
        "wiringIssueNoPull": "{{pin}} não tem resistência de pull dentro do ESP32, por isso seria preciso acrescentar uma à mão para {{parts}}.",
        "wiringIssueNotOnBoard": "{{pin}} não está entre os pinos desta placa.",
        "wiringIssueOctal": "As placas com memória adicional (o nome do módulo termina em R8 ou R16) usam estes pinos para ela: {{pins}}. Verifique a sua antes de ligar algo aí.",
        "wiringMove": "{{pin}} está em {{net}}. Escolha um pino iluminado para o mudar. Os pinos verdes estão livres. Os cor de laranja estão ocupados por outro fio, que então troca de lugar, ou têm uma segunda função no ESP32.",
        "wiringMoveMissing": "{{pin}} ainda não tem pino. Escolha um dos pinos iluminados.",
        "wiringMoveNone": "Nenhum outro pino desta placa serve para {{pin}}.",
        "wiringMoveTo": "Mudar para",
        "wiringNeedBaseResistor": "Resistência de 1 kΩ, para o transístor",
        "wiringNeedBreadboard": "Placa de ensaio, ou uma placa para soldar",
        "wiringNeedButton": "Botão de pressão",
        "wiringNeedBuzzer3": "Buzzer ativo, 3,3 V",
        "wiringNeedBuzzer5": "Buzzer ativo, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Resistência de 220–330 Ω, para os LED",
        "wiringNeedPullResistor": "Resistência de 10 kΩ, para pinos sem uma interna",
        "wiringNeedRgbAnode": "LED RGB, ânodo comum",
        "wiringNeedRgbCathode": "LED RGB, cátodo comum",
        "wiringNeedTransistor": "Transístor NPN, como o BC547 ou o 2N2222",
        "wiringNeedUsb": "Cabo USB que também transmita dados, não só alimentação",
        "wiringNeedWires": "Fios de ligação, de preferência alguns a mais",
        "wiringNeeds": "O que é preciso",
        "wiringNoFreePin": "Não resta nenhum pino livre para isto. Desative um componente ou use uma placa com mais pinos.",
        "wiringNotConnected": "Não ligado",
        "wiringPinCount": "{{count}} pinos",
        "wiringPlaceLeft": "Lado esquerdo da placa, pino {{hole}} a contar da antena",
        "wiringPlaceLeftInner": "Lado esquerdo, fila interior, pino {{hole}} a contar da antena",
        "wiringPlaceRight": "Lado direito da placa, pino {{hole}} a contar da antena",
        "wiringPlaceRightInner": "Lado direito, fila interior, pino {{hole}} a contar da antena",
        "wiringPreview": "Pré-visualização da cablagem",
        "wiringPrint": "Imprimir",
        "wiringPrintCheck": "Verifique antes de ligar seja o que for",
        "wiringPrintPart": "Componente",
        "wiringPrintPin": "Pino do componente",
        "wiringPrintPlace": "Onde fica",
        "wiringPrintProblems": "Resolva estes problemas antes de ligar seja o que for",
        "wiringPrintTarget": "Liga-se a",
        "wiringPrintWires": "Ligações",
        "wiringProgress": "{{done}} de {{total}} ligados",
        "wiringRail": "Linha de {{net}}",
        "wiringRailHint": "Uma linha de alimentação é uma fila comprida de uma placa de ensaio, ou uma pequena régua de terminais. Um único fio da placa alimenta-a, e todos os componentes que precisam de {{net}} ligam-se a ela.",
        "wiringRails": "Linhas de alimentação",
        "wiringResistor": "Uma resistência de 220–330 Ω em série por cor",
        "wiringSave": "Guardar imagem",
        "wiringStepBack": "Anterior",
        "wiringStepCount": "Fio {{step}} de {{total}}",
        "wiringStepDone": "Feito, seguinte",
        "wiringStepPower": "Mantenha a placa desligada da corrente enquanto liga os fios.",
        "wiringStepSkip": "Saltar",
        "wiringSteps": "Ligar passo a passo",
        "wiringStepsFinished": "Está tudo ligado",
        "wiringStepsFinishedHelp": "Antes de ligar a placa à corrente, verifique mais uma vez que nenhum fio de 3V3 ou 5V toca em GND.",
        "wiringStepsLeave": "Mostrar tudo",
        "wiringTick": "{{part}}: {{pin}} a {{target}}",
        "wiringTransistor": "Use um transístor NPN como o BC547 ou o 2N2222. A ordem dos terminais (C, B, E) varia consoante o modelo, por isso verifique o seu.",
        "wiringUartCross": "TX e RX cruzam-se entre o módulo e a placa",
        "wiringVoltageChoice": "Verifique o seu módulo: alguns precisam de 3,3 V, outros de 5 V.",
        "wiringWhichBoard": "A sua placa",
        "wiringWhichBoardHelp": "As placas com este identificador existem em mais do que um formato. Escolha a que se parece com a sua.",
        "wiringZoomIn": "Ampliar",
        "wiringZoomOut": "Reduzir",
        "writePlainValuesYaml": "Escrever os valores simples no YAML",
        "writtenDirectlyMainYaml": "Escrito diretamente no YAML principal.",
        "writtenDirectlyMainYamlMust": "Escrito diretamente no YAML principal. Tem de ter pelo menos 8 caracteres.",
        "yamlCopied": "YAML copiado.",
        "yamlGenerated": "YAML gerado.",
        "messages": {
          "state_checker_startup": {
            "title": "Arranque e repouso",
            "description": "Abre o texto mostrado enquanto o ecrã arranca, aguarda a hora ou está desligado do Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Título de arranque",
                "help": "Cabeçalho superior mostrado durante o arranque."
              },
              "startup_line1": {
                "label": "Linha de arranque 1",
                "help": "Linha principal de arranque enquanto o verificador fica online."
              },
              "startup_line2": {
                "label": "Linha de arranque 2",
                "help": "Linha secundária de arranque sob o cabeçalho."
              },
              "no_time": {
                "label": "Etiqueta sem hora",
                "help": "Mostrada quando o verificador ainda não tem um relógio válido."
              },
              "ha_off": {
                "label": "Etiqueta de HA offline",
                "help": "Mostrada quando o Wi-Fi funciona mas a API do HA está offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sobreposições de sensores e alarme",
            "description": "Abre as etiquetas da atividade atual dos sensores, do nome de sensor de recurso e das mensagens de armamento e contagem decrescente.",
            "fields": {
              "sensor_title": {
                "label": "Título do evento de sensor",
                "help": "Mostrado enquanto está ativa uma sobreposição de LED ou de evento de sensor."
              },
              "sensor_fallback": {
                "label": "Nome de sensor de recurso",
                "help": "Usado quando o Home Assistant não fornece um nome de sensor."
              },
              "alarm_fallback": {
                "label": "Etiqueta de alarme de recurso",
                "help": "Texto de recurso se um alarme disparado não tiver etiqueta de sensor."
              },
              "pending_title": {
                "label": "Título de armamento",
                "help": "Mostrado enquanto o sistema faz a contagem decrescente para o estado armado."
              },
              "entry_title": {
                "label": "Título do atraso de entrada",
                "help": "Mostrado durante a contagem decrescente do atraso de entrada, enquanto o alarme ainda pode ser desarmado."
              },
              "pending_default_mode": {
                "label": "Modo de recurso ao armar",
                "help": "Usado quando falta o texto do modo armado."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Mensagens de associação",
            "description": "Abre as etiquetas usadas durante a associação e para os resultados de êxito, duplicado ou falha.",
            "fields": {
              "pairing_title": {
                "label": "Título de associação",
                "help": "Cabeçalho mostrado enquanto o modo de associação está ativo."
              },
              "pairing_result_title": {
                "label": "Título do resultado da associação",
                "help": "Cabeçalho mostrado quando a associação termina."
              },
              "pairing_success": {
                "label": "Texto de associação bem-sucedida",
                "help": "Texto principal mostrado quando a associação é bem-sucedida."
              },
              "pairing_duplicate": {
                "label": "Texto de associação duplicada",
                "help": "Texto principal mostrado quando o sensor já é conhecido."
              },
              "pairing_fail": {
                "label": "Texto de falha de associação",
                "help": "Texto principal mostrado quando a associação falha."
              }
            }
          },
          "startup_idle": {
            "title": "Arranque e repouso",
            "description": "Abre o texto mostrado enquanto o painel arranca, aguarda a hora ou está inativo sem estar ainda totalmente ligado.",
            "fields": {
              "startup_title": {
                "label": "Título de arranque",
                "help": "Cabeçalho superior mostrado durante o ecrã de arranque."
              },
              "startup_line1": {
                "label": "Linha de arranque 1",
                "help": "Primeira linha principal mostrada enquanto o painel fica online."
              },
              "startup_line2": {
                "label": "Linha de arranque 2",
                "help": "Linha secundária mostrada sob a mensagem de arranque."
              },
              "no_time": {
                "label": "Etiqueta sem hora",
                "help": "Mostrada quando o painel ainda não tem um relógio válido."
              },
              "ha_off": {
                "label": "Etiqueta de HA offline",
                "help": "Mostrada quando o painel tem alimentação mas o Home Assistant não está ligado."
              }
            }
          },
          "arming_pin": {
            "title": "Armamento e pedidos de PIN",
            "description": "Abre o texto usado para a contagem decrescente, a disponibilidade da introdução do PIN e o fluxo local do teclado.",
            "fields": {
              "pending_title": {
                "label": "Título de armamento",
                "help": "Cabeçalho mostrado enquanto o sistema faz a contagem decrescente para um modo armado."
              },
              "entry_title": {
                "label": "Título do atraso de entrada",
                "help": "Mostrado durante a contagem decrescente do atraso de entrada, enquanto o alarme ainda pode ser desarmado."
              },
              "pending_default_mode": {
                "label": "Modo de recurso ao armar",
                "help": "Texto do modo de recurso mostrado quando o modo armado específico não está disponível."
              },
              "pin_ready_title": {
                "label": "Título de PIN pronto",
                "help": "Cabeçalho mostrado depois de os dígitos serem introduzidos, quando o painel aguarda uma ação."
              },
              "pin_ready_detail": {
                "label": "Detalhe de PIN pronto",
                "help": "Linha de ajuda mais pequena mostrada sob o cabeçalho de PIN pronto."
              },
              "action_selected_title": {
                "label": "Título de ação selecionada",
                "help": "Cabeçalho pequeno mostrado depois de escolhida uma ação de armar ou desarmar, quando o painel aguarda a autenticação."
              },
              "pin_confirm_detail": {
                "label": "Detalhe de confirmação",
                "help": "Linha de ajuda mais pequena mostrada depois de escolhida uma ação, normalmente a pedir ao utilizador que introduza o PIN e confirme com #."
              },
              "pinless_confirm_detail": {
                "label": "Detalhe de confirmação sem PIN",
                "help": "Linha de ajuda mostrada quando uma ação sem PIN aguarda confirmação."
              },
              "cmd_pin_entry": {
                "label": "Etiqueta de introdução de PIN",
                "help": "Texto de sobreposição de comando mostrado enquanto os dígitos são escritos."
              },
              "cmd_pin_ready": {
                "label": "Etiqueta de PIN pronto",
                "help": "Texto de sobreposição de comando usado quando o fluxo do teclado indica que o PIN está pronto."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sobreposições de sensores e alarme",
            "description": "Abre as etiquetas usadas quando aparecem no ecrã atividade de sensores, o estado de alarme de recurso ou sobreposições genéricas de comandos.",
            "fields": {
              "sensor_title": {
                "label": "Título do evento de sensor",
                "help": "Cabeçalho mostrado acima da sobreposição do sensor ou evento atual."
              },
              "sensor_fallback": {
                "label": "Nome de sensor de recurso",
                "help": "Usado quando não há nome de sensor disponível no Home Assistant."
              },
              "alarm_fallback": {
                "label": "Etiqueta de alarme de recurso",
                "help": "Etiqueta de recurso usada quando o painel precisa de um nome de alarme genérico."
              },
              "command_title": {
                "label": "Título do comando",
                "help": "Cabeçalho mostrado acima das mensagens temporárias de comando ou ação."
              }
            }
          },
          "pairing": {
            "title": "Mensagens de associação",
            "description": "Abre o texto usado durante o modo de associação e para os resultados de êxito, duplicado ou falha.",
            "fields": {
              "pairing_title": {
                "label": "Título de associação",
                "help": "Cabeçalho mostrado enquanto o modo de associação está ativo."
              },
              "pairing_result_title": {
                "label": "Título do resultado da associação",
                "help": "Cabeçalho mostrado quando é apresentado um resultado de associação."
              },
              "pairing_success": {
                "label": "Texto de associação bem-sucedida",
                "help": "Texto de resultado principal mostrado numa associação bem-sucedida."
              },
              "pairing_duplicate": {
                "label": "Texto de associação duplicada",
                "help": "Texto de resultado principal mostrado quando o sensor já é conhecido."
              },
              "pairing_fail": {
                "label": "Texto de falha de associação",
                "help": "Texto de resultado principal mostrado quando a associação falha."
              }
            }
          },
          "commands": {
            "title": "Etiquetas de comandos e ações",
            "description": "Abre as etiquetas curtas da resposta local quando o painel é ativado, se liga, perde o Wi-Fi, executa ações ou lê eventos de RFID/impressões digitais.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Painel pronto",
                "help": "Mostrado quando o painel arrancou e está pronto."
              },
              "cmd_waiting_for_ha": {
                "label": "A aguardar o HA",
                "help": "Mostrado enquanto um comando aguarda o Home Assistant ou quando a ligação à API não está disponível."
              },
              "cmd_ha_connected": {
                "label": "HA ligado",
                "help": "Mostrado quando a ligação à API do HA é restabelecida."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi perdido",
                "help": "Mostrado quando o painel perde a conectividade Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Entrada limpa",
                "help": "Mostrado depois de a ação de limpar entrada apagar o PIN introduzido."
              },
              "cmd_disarm_first": {
                "label": "Aviso: desarmar primeiro",
                "help": "Mostrado quando se tenta armar enquanto o alarme está disparado."
              },
              "cmd_arm_home": {
                "label": "Armar em casa",
                "help": "Etiqueta de ação mostrada quando o painel pede Armar em casa."
              },
              "cmd_arm_away": {
                "label": "Armar ausente",
                "help": "Etiqueta de ação mostrada quando o painel pede Armar ausente."
              },
              "cmd_arm_night": {
                "label": "Armar noite",
                "help": "Etiqueta de ação mostrada quando o painel pede Armar noite."
              },
              "cmd_arm_vacation": {
                "label": "Armar férias",
                "help": "Etiqueta de ação mostrada quando o painel pede Armar férias."
              },
              "cmd_arm_custom_bypass": {
                "label": "Bypass personalizado",
                "help": "Etiqueta de ação mostrada quando o painel pede o bypass personalizado."
              },
              "cmd_disarm": {
                "label": "Desarmar",
                "help": "Etiqueta de ação mostrada quando o painel pede Desarmar."
              },
              "cmd_pairing": {
                "label": "Ação de associação",
                "help": "Etiqueta de ação mostrada quando o painel inicia a associação."
              },
              "cmd_no_action": {
                "label": "Sem ação",
                "help": "Mostrado quando uma tecla ou botão está intencionalmente mapeado para não fazer nada."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Mostrado quando uma tag RFID/NFC é lida."
              },
              "cmd_finger": {
                "label": "Leitura de dedo",
                "help": "Mostrado enquanto o leitor de impressões digitais aguarda um dedo."
              },
              "cmd_finger_ok": {
                "label": "Dedo reconhecido",
                "help": "Mostrado quando o leitor de impressões digitais comunica uma correspondência bem-sucedida."
              },
              "cmd_finger_fail": {
                "label": "Dedo não reconhecido",
                "help": "Mostrado quando o leitor de impressões digitais comunica que não há correspondência."
              }
            }
          }
        },
        "types": {
          "relay": "Ponte recetora RF ESP32 que envia rajadas de 433 MHz em buffer para o Home Assistant.",
          "state_checker": "Painel de atividade de alarme ESP32 com um LED por sensor e um ecrã de estado partilhado.",
          "alarm_panel": "Painel de alarme ESP32 com teclado e ecrã, com botões, RC522 e leitor de impressões digitais opcionais.",
          "credential_reader": "Leitor NFC/impressões digitais ESP32 dedicado, com resposta de estado local opcional."
        }
      }
    },
    "validation": {
      "required": "Obrigatório",
      "invalid": "Inválido"
    },
    "dialogs": {
      "confirmDelete": "Confirmar eliminação",
      "confirm": "Confirmar"
    },
    "notifications": {
      "title": "Notificações",
      "general": {
        "label": "Geral",
        "shortcuts": {
          "title": "Atalhos",
          "devices": {
            "title": "Dispositivos",
            "description": "Reveja os dispositivos de notificação e o comportamento do volume forçado.",
            "action": "Abrir dispositivos"
          },
          "groups": {
            "title": "Grupos",
            "description": "Crie e mantenha grupos de notificação.",
            "action": "Abrir grupos"
          },
          "rules": {
            "title": "Regras",
            "description": "Escolha quem recebe cada evento do alarme.",
            "action": "Abrir regras"
          },
          "escalation": {
            "title": "Escalonamento",
            "description": "Contacte destinos adicionais se um incidente de alarme ou SOS continuar por resolver.",
            "action": "Abrir escalonamento"
          },
          "reminder": {
            "title": "Lembrete",
            "description": "Configure as notificações de lembrete de alarme ainda disparado.",
            "action": "Abrir lembrete"
          },
          "messageEditor": {
            "title": "Editor de mensagens",
            "description": "Personalize o texto das notificações por idioma e evento.",
            "action": "Abrir editor de mensagens"
          },
          "actionable": {
            "title": "Notificações interativas",
            "description": "Permita que as notificações móveis de confiança ofereçam ações seguras de alarme e SOS.",
            "action": "Abrir notificações interativas"
          }
        }
      },
      "devices": {
        "label": "Dispositivos",
        "defaultMode": "Modo de notificação predefinido",
        "defaultModeHelp": "Usado em todos os tipos de notificação sem modo próprio neste dispositivo, incluindo Alarme disparado e Lembrete de alarme ainda disparado. Um comportamento de gravidade que nunca alterou segue este modo e nunca é mais alto.",
        "severity": {
          "warning": "Aviso",
          "info": "Informação",
          "critical": "Crítico",
          "emergency": "Emergência"
        },
        "severityBehavior": {
          "title": "Comportamento por gravidade",
          "description": "Escolha se cada gravidade envia notificações silenciosas, com vibração ou com som.",
          "osWarning": "Os sistemas operativos dos telemóveis podem continuar a aplicar as suas próprias regras de som e de concentração, a menos que o volume forçado esteja ativado.",
          "resetDefaults": "Repor predefinições"
        },
        "volumeOverride": {
          "title": "Volume forçado",
          "description": "Usa dados de notificação crítica nas gravidades selecionadas quando o modo efetivo é Som.",
          "allow": "Permitir volume/dispositivo forçado",
          "severities": "Gravidades com volume forçado",
          "profile": "Perfil de volume forçado",
          "profileCritical": "Notificação crítica",
          "profileAndroidAlarmStream": "Canal de alarme do Android",
          "profileIosCritical": "Alerta crítico do iOS",
          "warning": "Ative isto apenas para as gravidades de alarme que devem ultrapassar o comportamento normal do volume do dispositivo.",
          "test": "Enviar notificação crítica de teste",
          "testSent": "Notificação de teste enviada.",
          "testFailed": "A notificação de teste falhou.",
          "lastTest": "Detalhes do último teste",
          "effectiveMode": "Modo efetivo",
          "overrideActive": "Volume forçado ativo",
          "service": "Serviço",
          "payloadPreview": "Pré-visualização dos dados",
          "platformUnknownChooseProfile": "Plataforma não detetada. Escolha manualmente Canal de alarme do Android ou Alerta crítico do iOS para um comportamento de volume forçado fiável."
        },
        "platform": {
          "title": "Plataforma",
          "detected": "Plataforma detetada",
          "effective": "Plataforma efetiva",
          "source": "Origem",
          "confidence": {
            "label": "Confiança",
            "high": "Alta",
            "medium": "Média",
            "low": "Baixa",
            "unknown": "Desconhecida"
          },
          "override": "Substituição da plataforma",
          "auto": "Deteção automática",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Desconhecida / conservadora",
          "help": "A deteção automática usa os metadados da app móvel do Home Assistant quando disponíveis. Se a deteção estiver errada, escolha Android ou iOS manualmente.",
          "detectedAndroidRecommendation": "Perfil de volume forçado recomendado: Canal de alarme do Android.",
          "detectedIosRecommendation": "Perfil de volume forçado recomendado: Alerta crítico do iOS.",
          "unknownWarning": "Plataforma não detetada. Escolha manualmente Canal de alarme do Android ou Alerta crítico do iOS para um comportamento de volume forçado fiável.",
          "profileMismatchWarning": "O perfil selecionado não corresponde à plataforma detetada. O RUBISE continuará a respeitar o perfil que escolheu explicitamente.",
          "sources": {
            "mobile_app_device_info": "Informação do dispositivo da app móvel",
            "mobile_app_entities": "Entidades da app móvel",
            "service_name": "Nome do serviço de notificação",
            "device_id": "ID do dispositivo",
            "manual": "Substituição manual",
            "auto": "Deteção automática",
            "unknown": "Desconhecida"
          }
        },
        "defaultModeClarification": "Um modo escolhido para um tipo de notificação prevalece sempre. Caso contrário, as notificações de alarme, atraso de entrada, armar e lembrete usam este modo predefinido, qualquer que seja a gravidade definida pelo modo armado ou pelo Editor de mensagens. As regras de SOS e de Alertas de sensores usam o comportamento de gravidade abaixo.",
        "receipts": {
          "title": "Acompanhamento da confirmação de receção da Companion",
          "description": "Quando suportado, pede à Home Assistant Companion App que confirme que o telemóvel recebeu esta notificação. Isto não prova que o utilizador a leu.",
          "automatic": "Automático",
          "request": "Pedir sempre",
          "disabled": "Desativado"
        },
        "setupMoved": {
          "open": "Abrir dispositivos de notificação",
          "enabled": "{{count}} ativados",
          "enabled_one": "{{count}} ativado",
          "removed": "{{count}} removidos",
          "removed_one": "{{count}} removido",
          "total": "{{count}} destinos ativos",
          "total_one": "{{count}} destino ativo",
          "title": "A configuração dos dispositivos de notificação mudou de local",
          "help": "Os grupos, as regras de eventos, as políticas de escalonamento, os modelos do Editor de mensagens e o histórico de notificações continuam em Notificações.",
          "description": "A deteção de dispositivos, as preferências de envio, os testes, a reparação, a segurança da Companion e a remoção são agora geridos em conjunto em Dispositivos."
        },
        "lockScreenPrivacy": {
          "full": "Mostrar o conteúdo completo",
          "title": "Privacidade do ecrã de bloqueio",
          "hide_sensitive": "Ocultar detalhes sensíveis",
          "generic": "Mostrar um alerta de alarme genérico",
          "hide_names": "Ocultar nomes de utilizadores e sensores",
          "duress": "As notificações de coação usam sempre um alerta genérico discreto e nunca expõem ações nem multimédia.",
          "companionNote": "Na app Companion, este texto substitui todo o alerta, não só a vista do ecrã de bloqueio, e os alertas ocultos não têm botões nem imagens. Uma cópia da Companion de um telemóvel que passou para o RUBISE também segue a definição mais estrita do RUBISE.",
          "description": "Escolha o que a app RUBISE pode revelar antes de o telemóvel ser desbloqueado. A caixa de entrada de notificações autoritativa não se altera."
        },
        "alarmPresentation": {
          "title": "Alerta de alarme disparado",
          "description": "Como este dispositivo mostra um alarme disparado ou um SOS. Os alertas de coação mantêm-se sempre discretos.",
          "defaultsPanel": "Os painéis de alarme começam com um alerta em ecrã completo e a sirene do alarme.",
          "defaultsPersonal": "Os telemóveis pessoais começam com uma notificação normal.",
          "style": "Estilo do alerta",
          "styles": {
            "notification": "Notificação",
            "full_screen": "Ecrã completo, sobre o ecrã de bloqueio"
          },
          "sound": "Som",
          "sounds": {
            "default": "Igual às definições de notificação",
            "alarm": "Sirene do alarme",
            "notification": "Som da notificação",
            "vibrate": "Só vibração",
            "silent": "Silencioso"
          },
          "persistent": "Manter até ser tratado",
          "repeatSound": "Repetir o som até ser aberto",
          "reset": "Usar predefinições"
        },
        "actionInput": {
          "title": "Botões de alarme",
          "description": "Como este telemóvel confirma Desarmar, Silenciar sirene e Falso alarme a partir de uma notificação. O PIN do alarme é suficiente, mesmo a partir do ecrã de bloqueio.",
          "noScreenLock": "Este telemóvel não tem bloqueio de ecrã, por isso é usado o teclado de PIN até definir um.",
          "methods": {
            "device_unlock": "Desbloquear este telemóvel (sem PIN)",
            "pin_keypad": "Janela do teclado de PIN",
            "pin_reply": "Escrever o PIN na notificação"
          }
        },
        "receives": {
          "title": "O que este dispositivo recebe",
          "description": "O proprietário de cada telemóvel pode alterar isto na app RUBISE. Os alertas de segurança e os alertas que marcou como sempre ativos não podem ser desativados.",
          "loadFailed": "Não foi possível carregar esta lista. Tente de novo.",
          "skipOwnActions": "Ignorar as minhas próprias ações",
          "skipOwnActionsHelp": "Não notificar este dispositivo quando foi ele próprio a armar ou desarmar o alarme. Os alarmes, o SOS e as falhas chegam sempre.",
          "reasons": {
            "groups": "De {groups}",
            "direct": "Nomeado na regra",
            "sensorRules": "Das regras {rules}",
            "safety": "Sempre ativo por segurança",
            "admin": "Sempre ativo (definido por si)",
            "opt_in": "Não enviado aos seus grupos; o proprietário pode ativá-lo",
            "rule_off": "Desativado nas regras",
            "admins_only": "Só os administradores o podem ativar",
            "not_offered": "Não oferecido a este dispositivo"
          },
          "viaPerson": "como {{name}}"
        },
        "phoneSettings": {
          "title": "Este telemóvel aplica as suas próprias definições de notificação",
          "upToDate": "Atualizado com o Home Assistant",
          "waiting": "A aguardar que o telemóvel sincronize as últimas alterações"
        }
      },
      "groupTab": "Grupos",
      "rules": "Regras",
      "reminder": "Lembrete",
      "enableNotifications": "Ativar notificações",
      "enableNotificationsHelp": "Permite que o RUBISE Home Alarm envie notificações para os destinos configurados.",
      "noTargets": "Não há destinos de notificação configurados.",
      "silent": "Silencioso",
      "vibrate": "Vibrar",
      "sound": "Som",
      "sameAsNotificationMode": "Igual ao modo de notificação",
      "customEventMeta": "Evento personalizado: {{event}}",
      "notificationLanguage": "Idioma da notificação",
      "delivery": "Envio",
      "deliveryHelp": "Este destino envia eventos personalizados em vez de notificações móveis.",
      "notificationMode": "Modo de notificação",
      "notificationModeHelp": "Controla como este dispositivo recebe notificações.",
      "escalation": "Escalonamento",
      "escalationHelp": "Repete as notificações enquanto o alarme continuar ativo.",
      "repeatInterval": "Intervalo de repetição (segundos)",
      "maxRepeats": "Máximo de repetições",
      "maxRepeatsHelp": "0 = repetir até o alarme deixar de estar ativo.",
      "escalationOverride": "Modo de escalonamento",
      "virtualAllHelp": "Grupo virtual que contém todos os dispositivos de notificação ativados.",
      "builtInGroupHelp": "Grupo incorporado gerido pelo RUBISE Home Alarm.",
      "customGroupHelp": "Grupo personalizado de destinos de notificação.",
      "noDevices": "Sem dispositivos.",
      "noEnabledDevices": "Sem dispositivos ativados.",
      "customGroups": "Grupos personalizados",
      "customGroupsHelp": "Crie grupos de notificação reutilizáveis para as regras.",
      "addGroup": "Adicionar grupo",
      "editGroup": "Editar grupo",
      "addNotificationGroup": "Adicionar grupo de notificação",
      "groupName": "Nome do grupo",
      "groupNameRequired": "O nome do grupo é obrigatório.",
      "internalKey": "Chave interna",
      "builtInFixedKey": "Este grupo incorporado usa uma chave fixa.",
      "members": "Membros",
      "noTargetsConfigured": "Não há destinos configurados.",
      "nobody": "Ninguém",
      "ruleHelp": "Escolha que grupos ou dispositivos recebem cada tipo de evento.",
      "disabled": "desativado",
      "enabled": "ativado",
      "notifyGroups": "Notificar grupos",
      "stillTriggeredReminder": "Lembrete de atividade com alarme ainda disparado",
      "stillTriggeredReminderHelp": "Depois do intervalo, envia um lembrete enquanto o alarme continuar disparado. Mantenha a exigência de nova atividade de sensores para lembretes condicionados pela atividade, ou desative-a para lembretes por temporizador.",
      "requireNewSensorEvent": "Exigir nova atividade de sensores",
      "requireNewSensorEventHelp": "Quando ativado, os lembretes só são enviados depois de ocorrer nova atividade de sensores após o intervalo. Desative para enviar lembretes por temporizador enquanto o alarme continuar disparado.",
      "useWatchdogDelay": "Usar a duração do disparo como intervalo",
      "useWatchdogDelayHelp": "Usa a duração do disparo do modo armado como intervalo do lembrete de atividade.",
      "customDelay": "Intervalo do lembrete de atividade (segundos)",
      "eventTypes": {
        "alarm_triggered": "Alarme disparado",
        "alarm_armed": "Alarme armado",
        "alarm_disarmed": "Alarme desarmado",
        "failed_pin": "PIN falhado",
        "locked_out": "Conta bloqueada",
        "sensor_anomaly": "Anomalia de sensor",
        "sos_triggered": "SOS / coação",
        "entry_delay_started": "Atraso de entrada iniciado",
        "alarm_still_triggered_reminder": "Alarme ainda disparado (lembrete)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Bateria do sensor fraca",
        "sensor_tamper": "Sensor sabotado",
        "sensor_alert": "Alertas de sensores",
        "armed_with_open_sensors": "Armado com sensores abertos"
      },
      "groups": {
        "builtin": {
          "all": "Todos os dispositivos",
          "securityAdmin": "Administrador de segurança"
        }
      },
      "notifyGroupsLabel": "Notificar grupos",
      "modes": {
        "silent": "Silencioso",
        "vibrate": "Vibrar",
        "sound": "Som"
      },
      "messageEditor": {
        "title": "Editor de mensagens",
        "description": "Personalize os títulos e as mensagens das notificações. Os modelos podem ser substituídos globalmente por idioma ou para um dispositivo de notificação específico. Se um modelo personalizado for inválido, o RUBISE recorre às predefinições seguras para que as notificações nunca sejam bloqueadas.",
        "enableCustomTemplates": "Ativar modelos de mensagem personalizados",
        "enableCustomTemplatesHelp": "Quando desativado, o RUBISE usa as predefinições incorporadas do idioma em todas as notificações.",
        "language": {
          "label": "Idioma",
          "devicesUsing": "{count} dispositivo(s) usam este idioma de notificação.",
          "impact": "As alterações aqui afetam {count} dispositivo(s), a menos que tenham a sua própria substituição de dispositivo."
        },
        "eventType": {
          "label": "Tipo de evento",
          "defaultDescription": "Modelo para este evento de notificação."
        },
        "editor": "Modelo",
        "titleField": "Título",
        "messageField": "Mensagem",
        "subtitleField": "Subtítulo",
        "imageField": "Imagem da notificação",
        "imageHelp": "Caminho opcional do Home Assistant a começar por /api/ ou /local/. O RUBISE transfere uma imagem diretamente com a conta com sessão iniciada; redirecionamentos, tipos não suportados e ficheiros com mais de 2 MB são rejeitados.",
        "imagePreview": "Imagem: {path}",
        "advancedActions": "Nomes de ações opcionais",
        "primaryAction": "Nome da ação principal",
        "secondaryAction": "Nome da ação secundária",
        "actionLabelsHelp": "Os nomes das ações são guardados para as plataformas de notificação suportadas. Deixe em branco para herdar as predefinições.",
        "placeholders": {
          "title": "Variáveis disponíveis",
          "description": "Clique numa variável para a copiar. Só são permitidas as variáveis listadas; as variáveis desconhecidas ou inseguras são rejeitadas na validação. Use variáveis de etiquetas traduzidas, como {mode_label}, {alarm_state_label} e {severity_label}, para um texto compreensível para os destinatários.",
          "translatedLabels": "Etiquetas traduzidas",
          "translatedLabelsHelp": "Use-as para estados do alarme, modos, gravidade, tipos de sensor, origens, ações, resultados e motivos no idioma de notificação selecionado.",
          "namesAndIds": "Nomes e IDs",
          "namesAndIdsHelp": "Nomes e identificadores do evento, como detalhes de sensor, zona, utilizador, incidente, regra ou horário.",
          "timing": "Tempo",
          "timingHelp": "As variáveis de tempo legíveis, como {duration_text} e {remaining_text}, são localizadas para o idioma de notificação selecionado.",
          "rawAdvanced": "Valores avançados em bruto",
          "rawAdvancedHelp": "As variáveis em bruto podem ser úteis para diagnóstico ou automatizações externas, mas podem mostrar IDs guardados como armed_home.",
          "other": "Outras variáveis",
          "otherHelp": "Valores seguros adicionais suportados por este evento de notificação."
        },
        "preview": {
          "title": "Pré-visualização",
          "action": "Pré-visualizar mensagem",
          "ok": "Pré-visualização OK",
          "invalid": "Modelo inválido"
        },
        "defaultPreview": "Predefinição do idioma",
        "customPreview": "Pré-visualização personalizada",
        "resetEvent": "Repor evento",
        "resetLanguage": "Repor idioma",
        "resetAll": "Repor todos os modelos",
        "sendTest": "Enviar teste",
        "testTarget": "Destino do teste",
        "selectTarget": "Escolha um dispositivo ou grupo",
        "testHelp": "Envia uma notificação de teste com dados de evento de exemplo. O encaminhamento e o comportamento de gravidade não se alteram.",
        "testSent": "Notificação de teste enviada.",
        "saved": "Modelo de notificação guardado.",
        "futureReady": "Este tipo de evento está disponível para modelos, mas pode ainda não ser emitido pelo circuito atual.",
        "emergencyWarning": "As mensagens de SOS, coação e alarme disparado são mensagens de emergência. Mantenha-as claras e reconhecíveis.",
        "fallback": {
          "custom": "A usar o modelo personalizado",
          "languageDefault": "A usar a predefinição do idioma",
          "englishDefault": "A usar a predefinição em inglês",
          "hardcoded": "A usar a alternativa de emergência"
        },
        "validation": {
          "empty_required": "Este campo é obrigatório neste evento de emergência",
          "unsupported_syntax": "Só são suportadas variáveis simples {name}. Não são permitidos parênteses, parênteses retos, | nem ;.",
          "invalid_media_path": "Use um caminho de imagem /api/ ou /local/ seguro do Home Assistant",
          "media_placeholders_not_supported": "Os caminhos de imagem não podem conter variáveis",
          "unknown_placeholder": "Variável desconhecida",
          "sensitive_placeholder": "Não são permitidas variáveis sensíveis",
          "too_long": "O texto é demasiado longo",
          "missing_recommended_placeholder": "Falta a variável recomendada",
          "critical_terms_missing": "Os modelos de emergência têm de mencionar claramente o tipo de emergência",
          "target_required": "Escolha um destino de teste",
          "save_failed": "Falha ao guardar",
          "preview_failed": "A pré-visualização falhou",
          "test_failed": "O teste falhou",
          "invalid": "Modelo inválido",
          "errorTitle": "Erro no modelo",
          "raw_duration_seconds": "Isto usa segundos em bruto. Use {duration_text} ou {remaining_text} para uma notificação mais natural.",
          "raw_enum_placeholder": "Esta variável insere um valor interno. Use a variável *_label correspondente para um texto de notificação traduzido."
        },
        "importExport": "Importar / Exportar",
        "importExportHelp": "Exporte apenas as substituições personalizadas. As importações são validadas antes de substituírem as substituições atuais.",
        "exportTemplates": "Exportar modelos",
        "importTemplates": "Importar modelos",
        "importJson": "JSON dos modelos",
        "importInvalidJson": "A importação de modelos tem de ser JSON válido.",
        "importFailed": "A importação dos modelos falhou.",
        "importSucceeded": "Importação dos modelos concluída.",
        "loadFailed": "Não foi possível carregar os modelos de notificação.",
        "updateFailed": "Não foi possível atualizar os modelos de notificação.",
        "resetFailed": "Não foi possível repor os modelos de notificação.",
        "exportFailed": "A exportação dos modelos falhou.",
        "scope": {
          "label": "Âmbito da edição",
          "language": "Idioma",
          "device": "Dispositivo"
        },
        "device": {
          "label": "Dispositivo",
          "fallback": "Idioma do dispositivo: {language}. Alternativa: substituição do dispositivo, depois substituição do idioma, depois predefinição do idioma, depois predefinição em inglês.",
          "inheritsLanguage": "Este dispositivo herda atualmente o modelo personalizado de {language} até guardar uma substituição do dispositivo."
        },
        "titleTemplate": {
          "label": "Modelo do título"
        },
        "bodyTemplate": {
          "label": "Modelo da mensagem"
        },
        "resetDevice": "Repor dispositivo",
        "fallbackChain": "Substituição do dispositivo -> substituição do idioma -> predefinição do idioma -> predefinição em inglês -> alternativa de emergência",
        "statusHelp": "O modelo selecionado segue automaticamente a cadeia de alternativas. O texto personalizado inválido é ignorado no momento do envio.",
        "actions": {
          "save": "Guardar substituição",
          "reset": "Repor a predefinição",
          "test": "Enviar notificação de teste",
          "import": "Importar modelos",
          "export": "Exportar modelos",
          "saveLanguageOverride": "Guardar substituição do idioma",
          "saveDeviceOverride": "Guardar substituição do dispositivo",
          "resetThisEvent": "Repor este evento",
          "resetSelectedLanguage": "Repor o idioma selecionado",
          "resetSelectedDevice": "Repor o dispositivo selecionado",
          "resetAllCustomTemplates": "Repor todos os modelos personalizados"
        },
        "status": {
          "usingDefault": "A usar a predefinição",
          "languageOverride": "Substituição personalizada do idioma ativa",
          "deviceOverride": "Substituição personalizada do dispositivo ativa",
          "deviceAndLanguageOverride": "Substituição do dispositivo ativa; existe também uma substituição do idioma",
          "inheritsLanguageOverride": "A herdar a substituição do idioma",
          "invalidIgnored": "Substituição inválida ignorada",
          "unsavedChanges": "Alterações por guardar",
          "languageOverrideActive": "Substituição personalizada do idioma ativa",
          "deviceOverrideActive": "Substituição personalizada do dispositivo ativa",
          "languageOverrideAvailable": "Substituição do idioma disponível"
        },
        "errors": {
          "unknownPlaceholder": "Variável desconhecida",
          "noDevices": "Ainda não há dispositivos de notificação configurados. Adicione um dispositivo de notificação antes de criar substituições de mensagem específicas do dispositivo.",
          "saveFailed": "Falha ao guardar",
          "previewFailed": "A pré-visualização falhou"
        },
        "confirmReset": {
          "title": "Repor o modelo de notificação?",
          "body": "Repor esta substituição para a predefinição herdada? O envio continuará a usar a cadeia de alternativas.",
          "allBody": "Repor todos os modelos de notificação personalizados? As predefinições incorporadas do idioma são mantidas."
        },
        "mode": {
          "languageTemplates": "Modelos por idioma",
          "deviceTemplates": "Modelos por dispositivo"
        },
        "languageList": {
          "title": "Modelos por idioma",
          "deviceCount": "{count} dispositivo(s)",
          "customCount": "{count} modelo(s) personalizado(s)",
          "usingDefaults": "A usar as predefinições"
        },
        "deviceList": {
          "title": "Modelos por dispositivo",
          "customCount": "{count} substituição(ões) de dispositivo",
          "usingInherited": "A usar modelos do idioma/predefinidos"
        },
        "inheritedPreview": "Alternativa herdada",
        "devicePreview": "Pré-visualização personalizada do dispositivo",
        "resetOptions": "Opções de reposição",
        "resetOptionsHelp": "As ações de reposição removem apenas as substituições personalizadas. As predefinições incorporadas e o comportamento de alternativa seguro para auditoria continuam disponíveis.",
        "fallbackOrder": {
          "title": "Ordem das alternativas",
          "view": "Ver a ordem das alternativas",
          "deviceOverride": "Substituição do dispositivo",
          "languageOverride": "Substituição do idioma",
          "languageDefault": "Predefinição do idioma",
          "englishDefault": "Predefinição em inglês",
          "emergencyFallback": "Alternativa de emergência"
        },
        "warnings": {
          "title": "Aviso do modelo",
          "saveAnyway": "Guardar mesmo assim",
          "ignoreForTemplate": "Ignorar neste modelo",
          "insertPlaceholder": "Inserir {placeholder}",
          "missingPlaceholder": {
            "title": "Falta a variável recomendada: {placeholder}",
            "description": "Esta variável insere o estado do alarme ou o valor do evento traduzido pelo RUBISE, como Disparado, Armado (casa) ou Desarmado. Pode ajudar os destinatários a perceber o que causou a notificação, mas pode omiti-la se a sua redação personalizada for mais clara."
          },
          "emergencyClarity": {
            "title": "Aviso de clareza em emergência",
            "description": "Esta notificação é usada em situações de SOS, coação, pânico ou emergência. Deixe claro ao destinatário o tipo de emergência. Pode usar {incident_type}, {source}, {time} ou a sua própria redação clara neste idioma."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} mostra o valor guardado, não o texto traduzido",
            "description": "Isto insere o valor interno, como armed_home. Use {replacement} quando os destinatários devem ver o texto no seu idioma de notificação."
          }
        },
        "stateLabels": {
          "title": "Etiquetas de estado",
          "description": "{alarm_state_label}, {mode_label} e {severity_label} usam as etiquetas traduzidas do RUBISE para o idioma de notificação selecionado. As variáveis em bruto, como {mode}, continuam disponíveis para modelos avançados ou de diagnóstico.",
          "triggered": "Disparado",
          "armedHome": "Armado em casa",
          "armedAway": "Armado ausente",
          "disarmed": "Desarmado",
          "pending": "Pendente",
          "sosTriggered": "SOS / Coação disparado",
          "sosCleared": "SOS / Coação encerrado"
        },
        "unsaved": {
          "title": "Alterações do modelo por guardar",
          "body": "Tem alterações do modelo por guardar. Guarde-as, descarte-as ou cancele para continuar a editar.",
          "save": "Guardar",
          "discard": "Descartar",
          "cancel": "Cancelar"
        },
        "actionLabels": {
          "acknowledge": "Confirmar a receção",
          "arm": "Armar",
          "arm_now": "Armar agora",
          "clear": "Encerrar",
          "clear_with_pin": "Encerrar com PIN",
          "disarm": "Desarmar",
          "disarm_with_pin": "Desarmar com PIN",
          "false_alarm": "Falso alarme",
          "false_alarm_with_pin": "Falso alarme (PIN)",
          "open": "Ação Abrir",
          "open_rubise": "Abrir RUBISE",
          "silence": "Ação Silenciar",
          "silence_siren": "Silenciar sirene",
          "silence_siren_with_pin": "Silenciar sirene (PIN)"
        },
        "delivery": {
          "title": "Comportamento de envio",
          "description": "Escolha como este evento é enviado. Controla o comportamento de silêncio, vibração, som e volume forçado, não o texto da mensagem.",
          "resolved": "Envio resolvido: {behavior} de {source}.",
          "preview": "Envio: {behavior} de {source}.",
          "guideTitle": "Guia do comportamento de envio",
          "guide": "O predefinido do evento mantém o comportamento recomendado do RUBISE para o tipo de notificação selecionado. O predefinido do dispositivo usa o modo Silencioso, Vibrar ou Som predefinido de cada dispositivo de destino. As opções de gravidade usam a tabela de comportamento por gravidade desse dispositivo e podem usar o volume forçado, se o dispositivo o permitir.",
          "options": {
            "inherit": "Usar o predefinido do evento",
            "device_default": "Usar o modo predefinido do dispositivo",
            "info": "Informação",
            "warning": "Aviso",
            "critical": "Crítico",
            "emergency": "Emergência",
            "rule_severity": "Usar a gravidade da regra"
          },
          "optionDescriptions": {
            "inherit": "Usa o comportamento de envio predefinido do RUBISE para este tipo de evento.",
            "device_default": "Usa o modo de notificação predefinido de cada dispositivo de destino. É o caminho normal do ciclo de vida do alarme.",
            "info": "Envia como Informação, com o comportamento de gravidade Informação de cada dispositivo.",
            "warning": "Envia como Aviso, com o comportamento de gravidade Aviso de cada dispositivo.",
            "critical": "Envia como Crítico, com o comportamento de gravidade Crítico de cada dispositivo.",
            "emergency": "Envia como Emergência, com o comportamento de gravidade Emergência de cada dispositivo.",
            "rule_severity": "Usa a gravidade da regra do Alerta de sensor ou do contexto do evento."
          },
          "sources": {
            "runtime_override": "substituição de pré-visualização",
            "device_override": "substituição do dispositivo",
            "language_override": "substituição do idioma",
            "event_default": "predefinição do evento",
            "safe_fallback": "alternativa segura"
          },
          "testResult": "O último teste usou {behavior} de {source}. Modo efetivo: {mode}. Volume forçado: {override}.",
          "ruleSeverityUnavailable": "A gravidade da regra só é mostrada nos tipos de notificação que têm uma gravidade de regra ou de evento, como os Alertas de sensores.",
          "recommendations": {
            "general": "Use o predefinido do evento, a menos que este evento precise de um envio forçado deliberado.",
            "alarm": "Recomendado para eventos do ciclo de vida do alarme: usar o modo predefinido do dispositivo, para que as notificações relacionadas com o alarme sigam o modo de notificação predefinido de cada dispositivo.",
            "sos": "Recomendado para eventos de SOS / Coação: gravidade Emergência, a menos que uma política de coação silenciosa mantenha intencionalmente o envio discreto.",
            "sensorAlert": "Recomendado para Alertas de sensores: usar a gravidade da regra, para que cada regra de alerta decida se a notificação é de informação, aviso, crítica ou de emergência."
          },
          "selected": "Selecionado: {behavior}",
          "useEventDefaultWithValue": "Usar o predefinido do evento · {behavior}",
          "useInheritedWithValue": "Usar o comportamento herdado · {behavior} de {source}",
          "fromSource": "{behavior} de {source}",
          "effective": "Efetivo: {behavior}",
          "sourceLabel": "Origem: {source}",
          "behavior": {
            "inherit": "Comportamento herdado",
            "device_default": "Modo predefinido do dispositivo",
            "info": "Informação",
            "warning": "Aviso",
            "critical": "Crítico",
            "emergency": "Emergência",
            "rule_severity": "Gravidade da regra"
          },
          "source": {
            "runtime_override": "Substituição de pré-visualização",
            "device_override": "Substituição do dispositivo",
            "language_override": "Substituição do idioma",
            "event_default": "Predefinição do evento",
            "rule_severity": "Regra de Alerta de sensor",
            "safe_fallback": "Alternativa segura",
            "invalid_fallback": "Alternativa inválida",
            "languageOverrideNamed": "Substituição do idioma {language}",
            "deviceOverrideNamed": "Substituição do dispositivo {device}"
          },
          "receipts": {
            "title": "Confirmação de receção da Companion",
            "description": "Pede à Home Assistant Companion App que confirme que esta notificação chegou ao dispositivo móvel. Os destinos sem suporte continuam a aparecer apenas como aceites pelo Home Assistant.",
            "inherit": "Usar as definições do dispositivo e do histórico",
            "request": "Pedir confirmação de receção",
            "disabled": "Não pedir confirmações de receção"
          },
          "modeSeverityInheritance": "Em Alarme disparado e Lembrete de alarme ainda disparado, Herdar usa a gravidade do modo armado registada quando o incidente começa. Uma escolha explícita no Editor de mensagens tem precedência; escolher explicitamente o predefinido do dispositivo ignora a gravidade do modo."
        },
        "testFailed": "Não foi possível enviar a notificação de teste.",
        "rubise": {
          "deviceDeliveryNote": "Este telemóvel usa a aplicação RUBISE. O seu título, texto e etiquetas de botões são mostrados tal como os escreve. A gravidade só escolhe entre crítica e emergência; o som, a vibração e a substituição de volume aplicam-se apenas a telemóveis com a aplicação Companion.",
          "companionBehavior": "Segue o comportamento escolhido: som, vibração, canal de notificação e substituição de volume, quando o dispositivo o permite.",
          "appBehavior": "Mostra o seu título, texto e botões. Os alertas de alarme, SOS e coação usam sempre o canal de alarme, a gravidade escolhe entre crítica e emergência, e a coação permanece silenciosa. As definições de notificações do próprio telemóvel podem tornar os alertas mais discretos.",
          "lengthHint": "Com o envio pela cloud, os telemóveis com a aplicação RUBISE mostram até 128 bytes de título e 512 bytes de texto.",
          "actionLengthHint": "Com o envio pela cloud, os telemóveis com a aplicação RUBISE mostram até 40 caracteres por etiqueta de botão.",
          "titleCut": "Este título tem mais de 128 bytes e será encurtado no envio pela cloud.",
          "bodyCut": "Este texto tem mais de 512 bytes e será encurtado no envio pela cloud.",
          "speechNote": "Os alertas falados que não devem dizer nomes só usam o seu texto se não tiver marcadores de pessoa, sensor ou zona. Caso contrário, usam a redação padrão.",
          "lockScreenNote": "Se um telemóvel ocultar os detalhes dos alertas no ecrã de bloqueio, a aplicação RUBISE mostra aí o seu texto genérico em vez desta mensagem.",
          "previewTitle": "Pré-visualização da aplicação RUBISE: {{device}}",
          "previewSeverity": "Mostrado como: {{severity}}",
          "severity": {
            "emergency": "Emergência (canal de alarme)",
            "critical": "Crítica (canal de alarme)",
            "high": "Prioridade alta",
            "app_default": "Predefinição da aplicação"
          }
        },
        "textFallback": "Sem um texto próprio, este evento usa o seu texto para \"{{event}}\"."
      },
      "messageEvents": {
        "alarmTriggered": "Alarme disparado",
        "alarmDisarmed": "Alarme desarmado",
        "alarmArmed": "Alarme armado",
        "alarmArmedHome": "Armar (casa)",
        "alarmArmedAway": "Armar (ausente)",
        "alarmArmedNight": "Armar (noite)",
        "alarmArmedVacation": "Armar (férias)",
        "alarmArmedCustomBypass": "Armar (exclusão personalizada)",
        "alarmPending": "Alarme pendente",
        "entryDelay": "Atraso de entrada",
        "exitDelay": "Atraso de saída",
        "invalidPin": "PIN inválido",
        "failedPin": "PIN falhado",
        "pinLockout": "Bloqueio por PIN",
        "lockedOut": "Bloqueio do sistema",
        "sensorAlert": "Alerta de sensor",
        "zoneAlert": "Alerta de zona",
        "sosIncidentCreated": "Incidente SOS criado",
        "sosIncidentCleared": "Incidente SOS encerrado",
        "duressIncidentCreated": "Incidente de coação criado",
        "duressIncidentCleared": "Incidente de coação encerrado",
        "sosTriggered": "SOS / Coação disparado",
        "reminderAlarmActive": "Lembrete de alarme ainda ativo",
        "alarmStillActive": "Alarme ainda ativo",
        "reminderSensorOpen": "Lembrete de sensor ainda aberto",
        "sensorAnomaly": "Anomalia de sensor",
        "rfBridgeSensorEvent": "Evento de sensor do RF Bridge",
        "rfBridgeWarning": "Aviso do RF Bridge",
        "esphomePanelCommandResult": "Resultado de comando do painel ESPHome",
        "vacationScheduleRun": "Execução de horário de férias",
        "alarmSchedulerRun": "Execução do agendador do alarme",
        "actionScheduleRun": "Execução de horário de ações",
        "alarmEscalation": "Escalonamento do alarme",
        "sosEscalation": "Escalonamento de SOS",
        "duressEscalation": "Escalonamento de coação",
        "alarmTriggeredActionable": "Alarme disparado com ações",
        "sosIncidentCreatedActionable": "Incidente SOS criado com ações",
        "duressIncidentCreatedActionable": "Incidente de coação criado com ações",
        "notificationActionResult": "Resultado da ação de notificação",
        "alarmActionDisarmAccepted": "Desarme do alarme aceite",
        "alarmActionDisarmRejected": "Desarme do alarme rejeitado",
        "sosActionClearAccepted": "Encerramento de SOS aceite",
        "sosActionClearRejected": "Encerramento de SOS rejeitado",
        "sosActionAcknowledgeAccepted": "Confirmação de receção de SOS aceite",
        "sosActionAcknowledgeRejected": "Confirmação de receção de SOS rejeitada",
        "notificationActionExpired": "Ação de notificação expirada",
        "notificationActionNoLongerApplies": "A ação de notificação já não se aplica",
        "alarmStillTriggeredReminder": "Lembrete de alarme ainda disparado",
        "alarmStillTriggeredReminderActionable": "Lembrete de alarme ainda disparado com ações",
        "sosStillActiveReminder": "Lembrete de SOS ainda ativo",
        "sosStillActiveReminderActionable": "Lembrete de SOS ainda ativo com ações",
        "duressStillActiveReminder": "Lembrete de coação ainda ativa",
        "duressStillActiveReminderActionable": "Lembrete de coação ainda ativa com ações",
        "entryDelayStarted": "Atraso de entrada iniciado",
        "entryDelayStartedActionable": "Atraso de entrada iniciado com ações",
        "entryDelayActionDisarmAccepted": "Desarme no atraso de entrada aceite",
        "entryDelayActionDisarmRejected": "Desarme no atraso de entrada rejeitado",
        "phoneDepartureQuickArmPrompt": "Pedido de Armar rápido por saída do telemóvel",
        "smartArmConfirmation": "Confirmação de armar inteligente",
        "phoneDepartureArmSuccess": "Armar por saída do telemóvel com êxito",
        "phoneDepartureArmBlocked": "Armar por saída do telemóvel bloqueado",
        "phoneDepartureArmFailed": "Armar por saída do telemóvel falhado",
        "phoneDepartureArmSkipped": "Armar por saída do telemóvel ignorado",
        "armRequestAlreadyArmed": "Pedido de armar com o alarme já armado",
        "sensorTamper": "Antissabotagem do sensor",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Bateria do sensor fraca",
        "alarmActionSilenceAccepted": "Silenciamento da sirene aceite",
        "alarmActionSilenceRejected": "Silenciamento da sirene rejeitado",
        "armedWithOpenSensors": "Armado com sensores abertos",
        "userAbsenceStarted": "Ausência iniciada",
        "userAbsenceEnded": "Ausência terminada",
        "tagUsed": "Etiqueta usada"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Enviado quando o alarme passa ao estado disparado.",
        "alarm_disarmed": "Enviado quando o alarme é desarmado.",
        "alarm_armed": "Enviado quando o alarme é armado.",
        "alarm_armed_home": "Enviado quando o modo Casa é armado.",
        "alarm_armed_away": "Enviado quando o modo Ausente é armado.",
        "alarm_armed_night": "Enviado quando o modo Noite é armado.",
        "alarm_armed_vacation": "Enviado quando o modo Férias é armado.",
        "alarm_armed_custom_bypass": "Enviado quando o modo Exclusão personalizada é armado.",
        "alarm_pending": "Enviado durante o atraso de entrada ou de saída.",
        "entry_delay": "Enviado quando o atraso de entrada começa.",
        "exit_delay": "Enviado quando o atraso de saída começa.",
        "invalid_pin": "Enviado quando é introduzido um PIN inválido.",
        "failed_pin": "Enviado quando uma tentativa de PIN falha.",
        "pin_lockout": "Enviado quando o bloqueio por PIN está ativo.",
        "locked_out": "Enviado quando o sistema fica bloqueado.",
        "sensor_alert": "Enviado quando dispara uma regra de Alerta de sensor.",
        "zone_alert": "Enviado quando dispara uma regra de Alerta de zona.",
        "sos_incident_created": "Enviado quando é criado um incidente de emergência SOS.",
        "sos_incident_cleared": "Enviado quando um incidente SOS é encerrado.",
        "duress_incident_created": "Enviado quando é usado um PIN de coação ou uma origem de coação.",
        "duress_incident_cleared": "Enviado quando um incidente de coação é encerrado.",
        "sos_triggered": "Enviado quando o SOS ou a coação é disparado.",
        "reminder_alarm_active": "Enviado quando o alarme continua ativo e os lembretes estão ativados.",
        "alarm_still_active": "Enviado enquanto o alarme continua ativo.",
        "reminder_sensor_open": "Enviado quando um sensor vigiado continua aberto.",
        "sensor_anomaly": "Enviado quando o RUBISE comunica uma anomalia de sensor.",
        "rf_bridge_sensor_event": "Enviado nas notificações de atividade de sensores do RF Bridge.",
        "rf_bridge_warning": "Enviado nas notificações de aviso do RF Bridge.",
        "esphome_panel_command_result": "Enviado quando um comando do painel ESPHome comunica um resultado.",
        "vacation_schedule_run": "Enviado quando um horário de férias é executado.",
        "alarm_scheduler_run": "Enviado quando um horário do alarme é executado.",
        "action_schedule_run": "Enviado quando um horário de ações é executado.",
        "alarm_escalation": "Enviado quando o escalonamento do alarme dispara depois de o alarme continuar disparado.",
        "sos_escalation": "Enviado quando o escalonamento de SOS dispara depois de um incidente continuar ativo.",
        "duress_escalation": "Enviado quando o escalonamento de coação dispara depois de um incidente de coação continuar ativo.",
        "alarm_triggered_actionable": "Enviado quando o alarme passa ao estado disparado e os botões interativos estão ativados.",
        "sos_incident_created_actionable": "Enviado quando é criado um incidente de emergência SOS e os botões interativos estão ativados.",
        "duress_incident_created_actionable": "Enviado quando é criado um incidente de coação e os botões interativos estão ativados.",
        "notification_action_result": "Enviado depois de uma ação de notificação ser aceite ou rejeitada.",
        "alarm_action_disarm_accepted": "Enviado ao dispositivo que atuou quando o desarme por notificação tem êxito.",
        "alarm_action_disarm_rejected": "Enviado ao dispositivo que atuou quando o desarme por notificação é rejeitado.",
        "sos_action_clear_accepted": "Enviado ao dispositivo que atuou quando o encerramento de SOS tem êxito.",
        "sos_action_clear_rejected": "Enviado ao dispositivo que atuou quando o encerramento de SOS é rejeitado.",
        "sos_action_acknowledge_accepted": "Enviado ao dispositivo que atuou quando a confirmação de receção de SOS tem êxito.",
        "sos_action_acknowledge_rejected": "Enviado ao dispositivo que atuou quando a confirmação de receção de SOS é rejeitada.",
        "notification_action_expired": "Enviado quando uma ação de notificação sem PIN expirou.",
        "notification_action_no_longer_applies": "Enviado quando uma ação de notificação já não corresponde ao estado atual do alarme ou do incidente.",
        "alarm_still_triggered_reminder": "Enviado quando o alarme continua disparado e as notificações de lembrete estão ativadas.",
        "alarm_still_triggered_reminder_actionable": "Enviado quando o alarme continua disparado e as notificações de lembrete incluem botões de ação.",
        "sos_still_active_reminder": "Enviado quando um incidente SOS continua ativo e as notificações de lembrete estão ativadas.",
        "sos_still_active_reminder_actionable": "Enviado quando um incidente SOS continua ativo e as notificações de lembrete incluem botões de ação.",
        "duress_still_active_reminder": "Enviado quando um incidente de coação continua ativo e as notificações de lembrete estão ativadas.",
        "duress_still_active_reminder_actionable": "Enviado quando um incidente de coação continua ativo e as notificações de lembrete incluem botões de ação.",
        "entry_delay_started": "Enviado quando um sensor protegido inicia o atraso de entrada antes de o alarme disparar por completo.",
        "entry_delay_started_actionable": "Enviado quando o atraso de entrada começa e os botões interativos estão ativados.",
        "entry_delay_action_disarm_accepted": "Enviado ao dispositivo que atuou quando o desarme no atraso de entrada tem êxito.",
        "entry_delay_action_disarm_rejected": "Enviado ao dispositivo que atuou quando o desarme no atraso de entrada é rejeitado.",
        "phone_departure_quick_arm_prompt": "Enviado ao dispositivo de saída configurado quando um perfil pede a aprovação de Armar rápido.",
        "smart_arm_confirmation": "Enviado aos telemóveis que podem armar quando um disparador de armar inteligente exige confirmação.",
        "phone_departure_arm_success": "Enviado quando um pedido de armar por saída do telemóvel tem êxito.",
        "phone_departure_arm_blocked": "Enviado quando um pedido de armar por saída do telemóvel é bloqueado, por exemplo quando o alarme já está armado.",
        "phone_departure_arm_failed": "Enviado quando um pedido de armar por saída do telemóvel falha a validação normal.",
        "phone_departure_arm_skipped": "Enviado quando um perfil de saída do telemóvel ignora intencionalmente o armar ou o pedido.",
        "arm_request_already_armed": "Enviado quando um pedido de armar é rejeitado porque o alarme já está armado.",
        "sensor_tamper": "Enviado quando um sensor MQTT comunica sabotagem.",
        "sensor_battery_low": "Enviado quando um sensor MQTT comunica bateria fraca.",
        "sensor_offline": "Enviado quando um sensor MQTT fica offline ou deixa de enviar mensagens durante mais do que o seu tempo de supervisão.",
        "alarm_action_silence_accepted": "Enviado ao dispositivo que atuou quando o silenciamento da sirene a partir de uma notificação tem êxito.",
        "alarm_action_silence_rejected": "Enviado ao dispositivo que atuou quando o silenciamento da sirene a partir de uma notificação falha.",
        "armed_with_open_sensors": "Enviado quando o alarme é armado enquanto uma porta, janela ou contacto ainda está aberto.",
        "user_absence_started": "Enviado aos telemóveis da própria pessoa ausente quando a ausência começa ou a hora de fim muda. A variável do texto de prazo lê “até” mais a hora de fim, ou “até alguém terminar a sua ausência”.",
        "user_absence_ended": "Enviado aos telemóveis da própria pessoa quando a ausência termina ou expira.",
        "tag_used": "Enviado aos administradores quando alguém usa uma etiqueta configurada para os avisar."
      },
      "actionable": {
        "title": "Interativas",
        "description": "Adicione botões opcionais às notificações móveis de eventos de alarme e de SOS/Coação. As notificações existentes não se alteram enquanto isto estiver desativado.",
        "defaultOff": "Desativado por omissão. Ative-o apenas em dispositivos de app móvel de confiança. As ações protegidas por PIN continuam válidas e são verificadas com o estado atual do alarme ou do SOS quando tocadas.",
        "enable": "Ativar notificações interativas",
        "enableHelp": "Permite que o RUBISE anexe botões de ação seguros às notificações móveis selecionadas.",
        "openUri": "Abrir URI do RUBISE",
        "openUriHelp": "URI usado pela ação Abrir RUBISE, por exemplo /lovelace ou um caminho de painel de controlo.",
        "openRubise": "Mostrar a ação Abrir RUBISE",
        "requireUnlock": "Exigir desbloqueio do dispositivo, quando suportado",
        "expiration": "Idade máxima da ação (segundos)",
        "expirationHelp": "Use 0 para sem limite de tempo, ou 60 a 604800 segundos. O botão continua a ser de utilização única e só funciona enquanto o mesmo incidente, estado do alarme, atribuição de dispositivo e permissão do utilizador continuarem a aplicar-se.",
        "display": {
          "title": "Apresentação das notificações interativas",
          "description": "Controla como as notificações interativas de alarme e SOS aparecem nos dispositivos móveis. Os modos de substituição só afetam a notificação visível; não revogam ações antigas protegidas por PIN.",
          "mode": "Modo de apresentação das notificações interativas",
          "compatibility": "Modo de compatibilidade",
          "compatibilityDescription": "Mantém o comportamento atual das notificações. Melhor compatibilidade e predefinição dos sistemas existentes.",
          "replace_per_incident": "Substituir por incidente",
          "replace_per_incidentDescription": "Usa uma notificação interativa visível por incidente de alarme ou SOS. As atualizações de atraso de entrada, disparo, lembrete e escalonamento substituem a notificação anterior do incidente nas apps móveis suportadas.",
          "clear_then_replace": "Limpar e depois substituir",
          "clear_then_replaceDescription": "Limpa a notificação visível anterior do incidente antes de enviar a atualizada. Use apenas se Substituir por incidente não for fiável no seu dispositivo Android.",
          "warning": "Isto só afeta a apresentação das notificações. As ações protegidas por PIN de notificações mais antigas continuam a exigir um PIN válido e são avaliadas com o estado atual do alarme ou do SOS."
        },
        "alarm": {
          "title": "Ações de alarme disparado",
          "description": "Adiciona ações seguras às notificações de alarme disparado. Desarmar pede sempre um PIN e passa pelo circuito normal do alarme.",
          "enable": "Ativar ações do alarme",
          "enableHelp": "Anexar ações às notificações de alarme disparado.",
          "disarmWithPin": "Mostrar Desarmar com PIN",
          "pinSafety": "Desarmar a partir de uma notificação nunca contorna a validação do PIN nem o bloqueio. As ações protegidas por PIN continuam utilizáveis a partir de notificações mais antigas, mas são sempre executadas com o estado atual do alarme.",
          "reminderActions": "Mostrar ações nos lembretes do alarme",
          "silenceSiren": "Silenciar sirene (o alarme continua disparado; todos os painéis RUBISE ficam em silêncio e as automatizações recebem um evento)",
          "falseAlarm": "Marcar como falso alarme (desarma e regista o incidente como falso alarme)"
        },
        "sos": {
          "title": "Ações de SOS / Coação",
          "description": "Adiciona ações de confirmar a receção, encerrar e abrir às notificações de SOS/Coação. O encerramento continua protegido pela política configurada.",
          "enable": "Ativar ações de SOS / Coação",
          "enableHelp": "Anexar ações às notificações de incidentes de SOS/Coação.",
          "acknowledge": "Mostrar a ação Confirmar a receção",
          "acknowledgePolicy": "Política de confirmação de receção",
          "acknowledgePolicyHelp": "Escolha se confirmar a receção a partir de uma notificação exige um PIN de administrador.",
          "clear": "Mostrar a ação Encerrar",
          "clearPolicy": "Política de encerramento",
          "clearPolicyHelp": "Escolha como uma notificação pode encerrar um incidente ativo.",
          "trustedDevices": "Dispositivos de confiança para encerrar",
          "trustedDevicesHelp": "Só os dispositivos móveis selecionados podem encerrar sem PIN de administrador. Use isto com moderação.",
          "noMobileDevices": "Não há dispositivos de notificação de app móvel configurados.",
          "safety": "A coação silenciosa mantém-se discreta nas superfícies normais. As ações de SOS com PIN de administrador permanecem duradouras e aplicam-se ao incidente atual; as ações de confiança sem PIN ficam limitadas ao incidente original.",
          "reminderActions": "Mostrar ações nos lembretes de SOS / Coação"
        },
        "policies": {
          "no_pin": "Sem PIN",
          "admin_pin": "PIN de administrador necessário",
          "trusted_device_no_pin": "Dispositivo de confiança, sem PIN",
          "disabled": "Desativado"
        },
        "confirmations": {
          "title": "Confirmações do resultado das ações",
          "description": "Depois de uma ação de notificação ser processada, o RUBISE pode enviar uma confirmação, em melhor esforço, ao dispositivo que lhe tocou.",
          "enable": "Ativar confirmações do resultado das ações",
          "enableHelp": "As confirmações são enviadas apenas ao dispositivo que atuou e nunca incluem o texto do PIN submetido.",
          "accepted": "Enviar confirmações de aceite",
          "rejected": "Enviar confirmações de rejeitado",
          "expired": "Enviar confirmações de expirado ou que já não se aplica",
          "silentDuressStyle": "Estilo da confirmação de coação silenciosa",
          "silentDuressStyleHelp": "Escolha o nível de detalhe a enviar quando uma ação de coação silenciosa tem êxito.",
          "bestEffort": "O envio da confirmação é feito em melhor esforço. Nunca desfaz uma ação concluída se a notificação de confirmação falhar.",
          "styles": {
            "none": "Sem confirmação",
            "generic": "Confirmação genérica",
            "full": "Detalhe completo da emergência"
          }
        },
        "entryDelay": {
          "title": "Ações do atraso de entrada",
          "description": "Adiciona ações seguras aos avisos de atraso de entrada anteriores ao alarme. São enviadas antes de o alarme disparar por completo.",
          "enable": "Ativar ações do atraso de entrada",
          "enableHelp": "Anexar ações às notificações de aviso do atraso de entrada.",
          "disarmWithPin": "Mostrar Desarmar com PIN",
          "pinSafety": "O desarme no atraso de entrada pede sempre um PIN e usa o circuito normal do alarme. As ações de PIN mais antigas só são aceites quando o estado atual e a validação do PIN o permitirem."
        },
        "secureDevice": {
          "unassigned": "Sem atribuição",
          "profiles": {
            "personal": "Pessoal",
            "notification_only": "Só notificações",
            "shared_alarm_interface": "Painel de alarme"
          },
          "policies": {
            "secure_device": "Aprovação segura do dispositivo",
            "secure_device_with_pin_fallback": "Dispositivo seguro, com recurso ao PIN",
            "rubise_pin": "PIN do RUBISE"
          },
          "notConfigured": "PIN ou apenas notificação",
          "openCredentialManager": "Gerir atribuições de dispositivos",
          "configured": "Aprovação segura configurada",
          "title": "Autorização das ações protegidas",
          "globalPolicy": "Política global das ações protegidas",
          "policyHelp": {
            "rubise_pin": "Mantém o fluxo existente do PIN do RUBISE na própria notificação.",
            "secure_device": "Oferece apenas um botão de aprovação segura de utilização única aos dispositivos pessoais atribuídos e prontos.",
            "secure_device_with_pin_fallback": "Prefere a aprovação segura do dispositivo; gera o fluxo de PIN existente quando a capacidade ou a prontidão não estão disponíveis."
          },
          "sosUnchanged": "A confirmação de receção e o encerramento de SOS continuam a usar a respetiva política de PIN ou de dispositivo explicitamente de confiança.",
          "description": "Escolha a predefinição de todo o sistema para as ações do alarme. A atribuição de dispositivos, o perfil de utilização, a capacidade e as definições próprias de cada ação são geridos no Gestor de credenciais."
        }
      },
      "rulesPanel": {
        "title": "Regras de notificação",
        "description": "Escolha quem recebe os eventos de notificação de alarme, SOS, sensores e sistema. Configure lembretes repetidos para eventos por resolver.",
        "eventRouting": "Encaminhamento de eventos",
        "repeatPolicies": "Políticas de repetição / lembrete",
        "reminderPolicy": "Política de lembrete de alarme ainda disparado",
        "reminderPolicyDescription": "Envia notificações de seguimento quando um estado de alarme ou SOS continua por resolver.",
        "remindersAreFollowUps": "Os lembretes não são novos eventos de alarme. São notificações de seguimento de estados de alarme ou SOS por resolver.",
        "diagnostics": "Diagnóstico das regras",
        "diagnosticsDescription": "Contagens rápidas da configuração de encaminhamento atual.",
        "routingCount": "{count} rotas de eventos",
        "enabledDevicesCount": "{count} dispositivos ativados",
        "followsRule": "Segue “{rule}” até o alterar.",
        "phoneChoices": "Nos telemóveis das pessoas",
        "safetyLocked": "Alerta de segurança: sempre ativo. Um telemóvel só pode parar todos os alertas.",
        "alwaysOn": "Sempre ativo (as pessoas não o podem desativar)",
        "whoCanTurnOn": "Quem mais o pode ativar",
        "optIn": {
          "anyone": "Qualquer pessoa",
          "admins": "Só administradores",
          "none": "Ninguém"
        },
        "ringThrough": "Alertar mesmo em Silêncio e Não incomodar",
        "ringThroughHelp": "Ultrapassa o Silêncio e o Não incomodar do telemóvel. Cada telemóvel RUBISE continua a seguir a sua própria definição: vibrar continua a ser vibrar."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Lembrete de atividade com alarme ainda disparado",
          "description": "Depois do intervalo, envia um lembrete enquanto o alarme continuar disparado."
        },
        "activityGateDescription": "O modo condicionado pela atividade espera por nova atividade de sensores depois do intervalo. O modo de temporizador envia quando o intervalo termina enquanto o alarme continua disparado. Use o Escalonamento para notificar destinos adicionais ou disparar automatizações.",
        "requireNewSensorEvent": "Exigir nova atividade de sensores",
        "requireNewSensorEventDescription": "Quando ativado, os lembretes só são enviados depois de ocorrer nova atividade de sensores após o intervalo. Desative para enviar lembretes por temporizador enquanto o alarme continuar disparado.",
        "useWatchdogDelay": "Usar a duração do disparo como intervalo",
        "useWatchdogDelayDescription": "Usa a duração do disparo do modo armado como intervalo do lembrete de atividade.",
        "customDelay": "Intervalo do lembrete de atividade",
        "customDelayDescription": "Tem de ocorrer nova atividade de sensores depois de decorrido este tempo desde que o alarme disparou ou desde o lembrete de atividade anterior.",
        "actionableReminder": "Lembretes interativos",
        "actionableReminderDescription": "Quando as notificações interativas estão ativadas, os lembretes podem incluir ações suportadas. O próprio lembrete continua a ser controlado por este separador.",
        "actionableReminderActive": "Os lembretes de notificação incluirão botões de ação novos quando enviados para dispositivos móveis suportados."
      },
      "individualDevices": "Dispositivos individuais",
      "history": {
        "title": "Histórico",
        "heading": "Histórico de notificações",
        "description": "Tentativas recentes de envio de notificações do RUBISE Home Alarm. Os registos são retidos até 7 dias e limpos automaticamente.",
        "retention": "Retenção",
        "retentionDays": "{days} dia(s)",
        "retentionHelp": "O histórico de notificações é um histórico de curto prazo para resolução de problemas de envio, não um armazenamento permanente de incidentes.",
        "storeMessagePreview": "Guardar no histórico a pré-visualização da mensagem da notificação",
        "storeMessagePreviewWarning": "As pré-visualizações das mensagens podem conter informação do alarme e da casa. Mantenha isto desativado, a menos que precise de resolver problemas de envio.",
        "retry": "Tentar de novo",
        "clearHistory": "Limpar o histórico de notificações",
        "clearHistoryConfirm": "Limpar o histórico de notificações? O Histórico do alarme, o histórico de SOS, os incidentes e as definições de notificação não são afetados.",
        "clearHistoryDone": "Histórico de notificações limpo.",
        "clearHistoryFailed": "Não foi possível limpar o histórico de notificações.",
        "settingsSaved": "Definições do histórico de notificações guardadas.",
        "settingsFailed": "Não foi possível guardar as definições do histórico de notificações.",
        "last24Hours": "Últimas 24 horas",
        "last2Days": "Últimos 2 dias",
        "last3Days": "Últimos 3 dias",
        "last7Days": "Últimos 7 dias",
        "customRange": "Intervalo personalizado",
        "timeRange": "Intervalo de tempo",
        "destinationDevice": "Dispositivo de destino",
        "destinationGroup": "Grupo de destino",
        "result": "Resultado",
        "categoryFilter": "Categoria",
        "allDevices": "Todos os dispositivos",
        "allGroups": "Todos os grupos",
        "allResults": "Todos os resultados",
        "allCategories": "Todas as categorias",
        "clearFilters": "Limpar filtros",
        "loadMore": "Carregar mais",
        "noRecords": "Não houve tentativas de notificação neste intervalo de tempo. Envie uma notificação de teste ou aguarde o próximo evento do RUBISE.",
        "noMatches": "Nenhuma notificação corresponde a estes filtros.",
        "historyUnavailable": "O histórico de notificações está temporariamente indisponível. O RUBISE continua a poder enviar notificações normalmente.",
        "unknownDestination": "Destino desconhecido",
        "viaGroup": "através de {group}",
        "viewDetails": "Ver",
        "directDevice": "Dispositivo direto",
        "defaultSeverity": "Predefinido do dispositivo",
        "detailTitle": "Notificação {status}",
        "messagePreview": "Pré-visualização da mensagem",
        "column": {
          "time": "Hora",
          "result": "Resultado",
          "destination": "Destino",
          "reason": "Motivo",
          "category": "Categoria",
          "delivery": "Envio",
          "details": "Detalhes"
        },
        "status": {
          "accepted": "Aceite",
          "failed": "Falhou",
          "skipped": "Ignorada",
          "pending": "Pendente",
          "interrupted": "Interrompida"
        },
        "resultHelp": {
          "accepted": "O Home Assistant aceitou o pedido ao serviço de notificação.",
          "failed": "O RUBISE não conseguiu submeter o pedido de notificação com êxito.",
          "skipped": "O RUBISE não submeteu intencionalmente esta notificação.",
          "pending": "O pedido de notificação ainda não chegou a um resultado final.",
          "interrupted": "O RUBISE reiniciou ou recarregou antes de o resultado final ser conhecido."
        },
        "category": {
          "alarm_lifecycle": "Ciclo de vida do alarme",
          "actionable_alarm": "Alarme interativo",
          "sos_duress": "SOS / Coação",
          "sensor_alerts": "Alertas de sensores",
          "temporary_access": "Acesso temporário",
          "phone_departure": "Armar por saída do telemóvel",
          "system": "Sistema",
          "test": "Teste"
        },
        "detail": {
          "result": "Resultado",
          "time": "Hora",
          "destination": "Destino",
          "originalRoute": "Rota original",
          "category": "Categoria",
          "reason": "Motivo",
          "severity": "Gravidade",
          "deliveryBehavior": "Comportamento de envio",
          "language": "Idioma",
          "actionable": "Interativa",
          "availableActions": "Ações disponíveis",
          "sourceEvent": "Evento de origem",
          "failureReason": "Motivo da falha",
          "messagePreview": "Pré-visualização da mensagem",
          "sendAttemptedAt": "Tentativa de envio",
          "haAcceptedAt": "Aceite pelo Home Assistant",
          "deviceDelivery": "Confirmação de receção no dispositivo",
          "receipt": "Confirmação de receção da Companion",
          "interaction": "Interação",
          "deliveryResolutionSource": "Resolvido a partir de",
          "messageEditorScope": "Âmbito do Editor de mensagens",
          "effectiveNotificationMode": "Modo efetivo do dispositivo",
          "alarmMode": "Instantâneo do modo armado",
          "modeNotificationSeverity": "Gravidade de notificação do modo",
          "requestedDeliveryBehavior": "Comportamento de envio pedido",
          "effectiveDeliveryBehavior": "Comportamento de envio efetivo",
          "authorizationMethod": "Método de autorização",
          "assignedUser": "Utilizador atribuído",
          "authorizationResult": "Resultado da autorização",
          "authorizationReason": "Motivo da autorização"
        },
        "reason": {
          "alarmTriggered": "Alarme disparado por {sensor_name}",
          "entryDelay": "Atraso de entrada iniciado para {sensor_name}",
          "stillTriggeredActivity": "O alarme está disparado há {minutes} minuto(s)",
          "alarmEscalation": "Escalonamento do alarme disparado por resolver",
          "sos": "Notificação de incidente SOS / Coação",
          "sensorAlert": "Regra de Alerta de sensor {rule_name}",
          "temporaryAccess": "Notificação de acesso temporário para {user_name}",
          "locationAutoArm": "Notificação de armar por saída do telemóvel para {profile_name}",
          "test": "Notificação de teste",
          "system": "Notificação do sistema"
        },
        "sentAt": "Enviado ao Home Assistant às {time}",
        "acceptedAt": "Aceite pelo Home Assistant às {time}",
        "notSent": "Não enviado",
        "notAccepted": "Ainda não aceite",
        "deviceDelivery": {
          "not_available": "Não há confirmação de receção no dispositivo para este destino. O Home Assistant aceitou o pedido, mas o RUBISE não consegue provar que o telemóvel a apresentou.",
          "not_confirmed": "Não confirmado pelo dispositivo.",
          "confirmed": "Confirmado pelo dispositivo.",
          "failed": "O envio ao dispositivo falhou."
        },
        "receiptThreshold": "Tempo limite da confirmação de receção (minutos)",
        "receiptThresholdHelp": "Passado este tempo, uma notificação móvel aceite sem confirmação de receção da Companion é mostrada como sem confirmação observada. Intervalo permitido: 5–60 minutos.",
        "receiptUntil": "à espera até às {time}",
        "receiptState": {
          "not_requested": "Confirmação de receção não pedida.",
          "awaiting_receipt": "A aguardar a confirmação de receção da Companion.",
          "receipt_confirmed": "Confirmação de receção da Companion recebida.",
          "receipt_confirmed_late": "Confirmação de receção da Companion recebida depois do tempo limite.",
          "receipt_event_unmatched": "Evento de confirmação de receção da Companion visto mas não correspondido.",
          "no_receipt_observed": "Nenhuma confirmação de receção da Companion observada.",
          "unsupported": "O acompanhamento da confirmação de receção não é suportado para este destino."
        },
        "receiptMatch": {
          "device_alias": "dispositivo correspondido",
          "no_device_id": "correspondido sem ID do dispositivo",
          "token_only": "correspondido pelo token de receção",
          "fallback_correlation": "correspondido pelos metadados da notificação",
          "fallback_content": "correspondido pelo conteúdo da notificação",
          "fallback_message": "correspondido pela mensagem da notificação"
        },
        "receiptDiagnosticsTitle": "Não foi possível corresponder o evento recente de confirmação de receção da Companion.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "O telemóvel emitiu um evento de confirmação de receção, mas o RUBISE não conseguiu associá-lo a um único registo de notificação.",
          "unmatched_cleared_event": "O telemóvel emitiu um evento de notificação removida, mas o RUBISE não conseguiu associá-lo a um único registo de notificação.",
          "ambiguous_tokenless_receipt": "O evento de confirmação de receção não incluía um token de envio e correspondia a mais do que uma notificação pendente.",
          "receipt_not_requested": "O evento correspondeu a uma notificação que não pedia confirmação de receção da Companion."
        },
        "interactionState": {
          "none": "Nenhuma ação de notificação utilizada.",
          "action_used": "Ação de notificação utilizada.",
          "notification_cleared": "Notificação removida."
        },
        "deliveryBehavior": {
          "device_default": "Predefinido do dispositivo",
          "info": "Informação",
          "warning": "Aviso",
          "critical": "Crítico",
          "emergency": "Emergência",
          "rule_severity": "Gravidade da regra"
        },
        "notificationMode": {
          "silent": "Silencioso",
          "vibrate": "Vibrar",
          "sound": "Som"
        },
        "messageEditorScope": {
          "device": "Dispositivo",
          "language": "Idioma",
          "event": "Evento"
        },
        "resolutionSource": {
          "device_default": "Predefinido do dispositivo de notificação",
          "message_editor_rule_severity": "Gravidade da regra no Editor de mensagens",
          "fallback_device_default": "Alternativa segura predefinida do dispositivo",
          "message_editor_event": "Substituição do evento no Editor de mensagens",
          "message_editor_device": "Substituição do dispositivo no Editor de mensagens",
          "message_editor_language": "Substituição do idioma no Editor de mensagens",
          "arm_mode": "Instantâneo do incidente do modo armado",
          "message_editor_device_default": "Predefinido do dispositivo explícito no Editor de mensagens",
          "arm_mode_device_default": "Política predefinida do dispositivo do modo armado"
        },
        "authorizationResults": {
          "accepted": "Aceite",
          "rejected": "Rejeitado"
        },
        "authorizationMethods": {
          "secure_device": "Aprovação segura do dispositivo",
          "trusted_device": "Dispositivo explicitamente de confiança",
          "rubise_pin": "PIN do RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Tipo de destino",
        "targetTypes": {
          "generic": "Destino de notificação",
          "mobileApp": "App móvel",
          "eventOutput": "Saída de evento",
          "html5Push": "Push do navegador (HTML5)",
          "legacyNotifyService": "Serviço de notificação antigo",
          "notifyEntity": "Entidade de notificação"
        },
        "outputMode": "Modo de saída",
        "payloadPreset": "Predefinição de dados",
        "payloadProfile": "Perfil de dados",
        "addEventOutput": "Adicionar saída de evento",
        "capabilityCount": "{{count}} capacidades",
        "capabilityCount_one": "{{count}} capacidade",
        "capabilitiesTitle": "Capacidades de transporte",
        "addTarget": "Adicionar destino de notificação",
        "eventOutputSummary": "Dispara um evento do Home Assistant sem dados pessoais, no modo {{mode}}, com a predefinição de dados {{preset}}.",
        "capabilitiesHelp": "As definições ficam limitadas às funcionalidades que este destino consegue representar. Os controlos de som móvel, volume crítico e ações sem suporte não são aplicados.",
        "eventOutputPrivacy": "As saídas de evento expõem um envelope limitado e sem dados pessoais. Nunca incluem PIN, tokens de ação, credenciais nem a configuração em bruto do serviço de notificação."
      },
      "targets": {
        "status": {
          "ready": "Pronto",
          "disabled": "Desativado",
          "needs_attention": "Requer atenção"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Atribuído a {{user}}",
        "companionApp": "Aplicação Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entidade do Home Assistant",
          "manual": "Manual",
          "keypad": "Teclado",
          "card_gesture": "Gesto do cartão",
          "esphome_panel": "Painel ESPHome",
          "pin": "PIN",
          "service": "Serviço",
          "test": "Teste",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Cartão de alarme inteligente",
          "esphome": "ESPHome",
          "manual_test": "Teste do painel de configuração"
        },
        "results": {
          "success": "Sucesso",
          "failure": "Falha",
          "failed": "Falhou",
          "error": "Erro",
          "accepted": "Aceite",
          "rejected": "Rejeitado",
          "expired": "Expirado",
          "cancelled": "Cancelado",
          "canceled": "Cancelado",
          "no_longer_applies": "Já não se aplica",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "PIN inválido",
          "pin_required": "PIN necessário",
          "code_required": "Código necessário",
          "locked_out": "Bloqueado",
          "lockout": "Bloqueado",
          "permission_denied": "Permissão negada",
          "not_allowed": "Não permitido",
          "already_disarmed": "Já desarmado",
          "already_armed": "Já armado",
          "backend_error": "Erro do backend",
          "ha_unavailable": "Home Assistant indisponível",
          "open_sensors": "Sensores abertos",
          "location_fix_unconfirmed": "Não foi possível confirmar a localização"
        },
        "incident_types": {
          "duress": "Coação",
          "emergency": "Emergência",
          "sos_incident": "Incidente SOS",
          "duress_incident": "Incidente de coação",
          "alarm_notification": "Notificação de alarme",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Ponte MQTT",
      "description": "Liga o estado, os eventos, os comandos e, opcionalmente, os eventos de sensores do RUBISE Home Alarm através do MQTT do Home Assistant.",
      "general": {
        "enable": "Ativar a ponte MQTT",
        "status": "Estado do MQTT",
        "baseTopic": "Tópico base",
        "baseTopicHelp": "Usado como prefixo de tópico predefinido. Os tópicos personalizados existentes não são substituídos.",
        "qos": "QoS",
        "qosHelp": "Qualidade de serviço do MQTT: 0, 1 ou 2."
      },
      "publishing": {
        "title": "Publicação",
        "availability": "Publicar disponibilidade",
        "availabilityTopic": "Tópico de disponibilidade",
        "state": "Publicar estado",
        "stateTopic": "Tópico de estado",
        "status": "Publicar estado detalhado",
        "statusTopic": "Tópico de estado detalhado",
        "events": "Publicar eventos",
        "eventTopic": "Tópico de eventos",
        "sensorActivity": "Publicar atividade de sensores",
        "sensorActivityHelp": "Publica a atividade de sensores normalizada apenas quando ativado.",
        "retainState": "Reter o estado",
        "retainStateHelp": "Mantém o estado simples mais recente do alarme para novos subscritores.",
        "retainStatus": "Reter o estado detalhado",
        "retainStatusHelp": "Mantém o JSON de estado detalhado mais recente para novos subscritores.",
        "retainEvents": "Reter eventos"
      },
      "commands": {
        "title": "Comandos",
        "enable": "Ativar o tópico de comandos",
        "enableHelp": "Permite que os dados MQTT peçam ações de armar/desarmar/estado através da validação de PIN existente.",
        "commandTopic": "Tópico de comandos",
        "requireCode": "Exigir PIN nos comandos",
        "requireCodeHelp": "Recomendado. Os PIN nunca são registados nem publicados.",
        "allowArmWithoutCode": "Permitir armar sem PIN",
        "allowArmWithoutCodeHelp": "Só se aplica quando a exigência de PIN está desativada.",
        "allowDisarmWithoutCode": "Permitir desarmar sem PIN",
        "allowDisarmWithoutCodeHelp": "Fortemente desaconselhado, a menos que o broker e a rede sejam totalmente de confiança.",
        "publishResults": "Publicar resultados dos comandos",
        "publishResultsHelp": "Publica os resultados de aceite/negado sem expor os valores dos PIN.",
        "commandResultTopic": "Tópico de resultados dos comandos",
        "allowedSources": "Origens permitidas",
        "allowedSourcesHelp": "Nomes de origem separados por vírgulas. Deixe vazio para permitir qualquer origem."
      },
      "sensors": {
        "title": "Sensores MQTT",
        "enableGeneric": "Ativar o tópico genérico de eventos de sensores",
        "enableGenericHelp": "Aceita eventos de sensores em JSON normalizado no tópico configurado.",
        "sensorEventTopic": "Tópico de eventos de sensores",
        "allowUnknown": "Permitir sensores desconhecidos",
        "allowUnknownHelp": "Os sensores MQTT desconhecidos só podem registar atividade quando isto está ativado ou a promoção automática está ativada.",
        "autoPromote": "Promover automaticamente sensores desconhecidos",
        "autoPromoteHelp": "Cria registos no Gestor de sensores para novos IDs de sensores MQTT.",
        "ignoreRetained": "Ignorar eventos de sensores retidos",
        "ignoreRetainedHelp": "Recomendado. As mensagens de sensores MQTT retidas normalmente não devem disparar alarmes.",
        "enableBindings": "Ativar as associações de sensores MQTT",
        "enableBindingsHelp": "Subscreve as associações de tópicos de estado MQTT do Gestor de sensores para os sensores geridos."
      },
      "discovery": {
        "title": "Deteção / Avançado",
        "enable": "Ativar a deteção MQTT",
        "enableHelp": "Publica configurações opcionais de deteção MQTT para consumidores externos ou instâncias secundárias do Home Assistant.",
        "prefix": "Prefixo da deteção",
        "publishAlarmPanel": "Publicar a deteção do painel de alarme",
        "publishBinarySensors": "Publicar a deteção binária dos sensores conhecidos",
        "managedSensorSources": "Origens de sensores geridos",
        "managedSensorSourcesHelp": "A deteção MQTT expõe os sensores geridos do RUBISE Home Alarm, incluindo os do RF Bridge, MQTT, ESPHome, associados a entidades HA e adicionados manualmente.",
        "sourceMqtt": "Sensores MQTT",
        "sourceRfBridge": "Sensores RF Bridge",
        "sourceEsphome": "Sensores ESPHome",
        "sourceHaEntity": "Sensores associados a entidades HA",
        "sourceManual": "Sensores personalizados / manuais",
        "warning": "A deteção MQTT destina-se a consumidores MQTT externos ou instâncias secundárias do Home Assistant. Pode criar entidades duplicadas se estiver ativada na mesma instância do Home Assistant.",
        "publishSensorActivity": "Publicar tópicos de estado por sensor",
        "publishSensorActivityHelp": "Necessário para que os sensores binários da deteção MQTT recebam atualizações de estado ON/OFF.",
        "retainDiscovery": "Reter as configurações de deteção",
        "retainDiscoveryHelp": "Recomendado para que os consumidores externos mantenham a configuração de deteção entre religações.",
        "alarmPanelUnavailable": "A deteção do alarme está indisponível enquanto o tratamento de comandos exigir comportamento seguro com PIN. Só passa a ser segura quando os comandos MQTT estão ativados e tanto armar como desarmar são explicitamente permitidos sem PIN.",
        "statusWarning": "Aviso da deteção: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "A deteção do painel de alarme foi ignorada ({{value}}).",
          "binary_sensor_state_topics_disabled": "A deteção de sensores está ativa mas os tópicos de estado por sensor estão desativados, por isso os sensores detetados não serão atualizados.",
          "skipped_rf_bridge_duplicates": "Sensores RF Bridge ignorados para evitar entidades duplicadas: {{value}}.",
          "stale_discovery_clear_failed": "Não foi possível limpar as configurações de deteção antigas.",
          "discovery_publish_failed": "Configurações de deteção cuja publicação falhou: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Publicação de teste",
        "reload": "Recarregar ponte MQTT",
        "publishDiscovery": "Publicar deteção agora",
        "clearDiscovery": "Limpar configurações de deteção"
      },
      "warnings": {
        "security": "Os comandos MQTT podem controlar o alarme. Ative os tópicos de comandos apenas num broker e numa rede de confiança.",
        "commands": "Os comandos de desarme devem exigir um PIN. Nunca publique mensagens de comando retidas.",
        "retainedEvents": "Os eventos retidos podem confundir os subscritores. Deixe isto desativado, a menos que saiba que precisa."
      },
      "status": {
        "available": "disponível",
        "unavailable": "MQTT indisponível",
        "disabled": "desativado",
        "subscriptions": "{{count}} subscrições ativas",
        "subscriptions_one": "{{count}} subscrição ativa",
        "lastError": "Último erro: {{error}}"
      },
      "errors": {
        "reloadFailed": "O recarregamento da ponte MQTT falhou.",
        "testPublishFailed": "A publicação de teste MQTT falhou.",
        "discoveryPublishFailed": "A publicação da deteção MQTT falhou.",
        "discoveryClearFailed": "A limpeza da deteção MQTT falhou."
      },
      "tagReaders": {
        "help": "Os leitores de etiquetas MQTT aceitam leituras dos tópicos MQTT configurados. Um leitor identifica primeiro um utilizador; qualquer ação do alarme continua a usar o circuito normal do alarme do RUBISE.",
        "safety": "Os leitores desconhecidos e as credenciais desconhecidas são ignorados. As mensagens de leitura MQTT retidas são rejeitadas e não contam como tentativas de PIN falhadas.",
        "saved": "Leitor de etiquetas MQTT guardado.",
        "deleted": "Leitor de etiquetas MQTT eliminado.",
        "saveFailed": "Não foi possível guardar o leitor de etiquetas MQTT.",
        "deleteFailed": "Não foi possível eliminar o leitor de etiquetas MQTT.",
        "noTopic": "Nenhum tópico configurado",
        "lastScan": "Última leitura: {{time}}",
        "name": "Nome do leitor",
        "topic": "Tópico MQTT",
        "payloadFormat": "Formato dos dados",
        "payloadFormats": {
          "plain": "Texto simples",
          "json": "JSON"
        },
        "jsonPath": "Caminho JSON",
        "format": "Formato da credencial",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "UID externo"
        },
        "normalization": {
          "label": "Normalização do UID",
          "raw": "Em bruto",
          "upperHex": "Hexadecimal em maiúsculas",
          "lower": "Texto em minúsculas",
          "stripSeparators": "Remover separadores",
          "help": "Normaliza os valores de credenciais lidos antes de os comparar com os alias conhecidos."
        },
        "operationMode": "Modo do leitor",
        "modes": {
          "authenticatePending": "Autenticar ação pendente",
          "identityOnly": "Só identificar",
          "directAction": "Ação direta"
        },
        "authenticationPolicy": "Política de autenticação",
        "authPolicies": {
          "tagOnly": "Só etiqueta",
          "tagThenPin": "Etiqueta e depois PIN"
        },
        "directAction": "Ação direta",
        "directActions": {
          "none": "Sem ação direta",
          "armHome": "Armar (casa)",
          "armAway": "Armar (ausente)",
          "armNight": "Armar (noite)",
          "disarm": "Desarmar"
        },
        "cooldown": "Segundos de intervalo entre leituras",
        "empty": "Ainda não há leitores de etiquetas MQTT configurados.",
        "add": "Adicionar leitor de etiquetas MQTT",
        "subscriptionCount": "{{count}} subscrições de leitores de etiquetas",
        "subscriptionCount_one": "{{count}} subscrição de leitor de etiquetas",
        "defaultName": "Leitor de etiquetas MQTT",
        "readerIdentity": "Identidade do leitor",
        "scanFormat": "Formato da leitura recebida",
        "authenticationBehavior": "Comportamento de autenticação",
        "safetyTiming": "Segurança e temporização",
        "nameHelp": "Nome amigável mostrado no RUBISE Home Alarm.",
        "topicHelp": "Tópico exato onde este leitor publica as leituras de etiquetas.",
        "payloadFormatHelp": "Escolha se o leitor envia a credencial como texto simples ou dentro de dados JSON. O texto simples usa todos os dados como valor da credencial.",
        "jsonPathHelp": "O campo JSON que contém a etiqueta ou o UID lido.",
        "formatHelp": "Como o RUBISE deve interpretar o valor da credencial deste leitor.",
        "pendingActionHelp": "Uma leitura bem-sucedida autoriza uma ação permitida do Cartão de alarme inteligente durante 30 segundos. Os painéis geridos também podem apresentar primeiro uma ação e só depois pedir a leitura.",
        "identityOnlyHelp": "As leituras identificam uma credencial conhecida mas não alteram o estado do alarme.",
        "directActionHelp": "As leituras podem pedir a ação selecionada através do circuito normal do alarme.",
        "authenticationPolicyHelp": "Escolha se uma etiqueta basta ou se este leitor exige também um PIN.",
        "modeReview": "Este leitor foi definido aqui anteriormente como “{{chosen}}”, mas continua a funcionar como “{{current}}”. Qual pretende usar?",
        "useMode": "Usar: {{mode}}",
        "trustLimit": "A confiança no leitor é demasiado baixa para este modo. As leituras são recusadas ou apenas identificam a pessoa.",
        "directActionSelectHelp": "Ação a pedir quando este leitor está no modo Ação direta.",
        "cooldownHelp": "Ignora, durante este tempo, leituras repetidas da mesma credencial neste leitor.",
        "trust": {
          "trusted": "De confiança",
          "untrusted": "Sem confiança",
          "enrollmentOnly": "Só registo"
        },
        "deleteReader": "Eliminar leitor"
      },
      "diagnostics": {
        "title": "Diagnóstico MQTT",
        "description": "Inspecione o estado da ponte, as subscrições, os bytes dos dados recebidos, as decisões de associação e o circuito de sensores sem alterar o estado do alarme.",
        "bridgeHealth": "Estado da ponte",
        "bridge": "Ponte MQTT",
        "bridgeEnabled": "Ponte ativada",
        "haMqtt": "MQTT do Home Assistant",
        "subscriptions": "Todas as subscrições",
        "bindingSubscriptions": "Tópicos de associação de sensores",
        "tagSubscriptions": "Tópicos dos leitores de etiquetas",
        "commandSubscription": "Subscrição de comandos",
        "lastMessage": "Última mensagem MQTT",
        "activeBindings": "Associações de sensores MQTT",
        "topic": "Tópico",
        "expectedActive": "Esperado ativo/aberto",
        "expectedInactive": "Esperado inativo/fechado",
        "lastResult": "Último resultado",
        "inspect": "Inspecionar",
        "listenNext": "Escutar nas proximidades",
        "testPayload": "Testar dados",
        "openSensor": "Abrir Sensores",
        "noBindings": "Não há associações de estado MQTT configuradas.",
        "liveInspector": "Inspetor de mensagens em direto",
        "listening": "A escutar",
        "notListening": "Sem escuta",
        "scope": "Âmbito da escuta",
        "scopeConfigured": "Tráfego das associações configuradas",
        "scopeBinding": "Associação selecionada e tópicos próximos",
        "scopeAllRubise": "Todo o tráfego do tópico base do RUBISE",
        "binding": "Associação de sensor",
        "duration": "Duração",
        "startListening": "Iniciar escuta",
        "stopListening": "Parar escuta",
        "clear": "Limpar diagnóstico",
        "listeningUntil": "O ouvinte temporário pára às {{time}}.",
        "noEvents": "Não foram observadas mensagens MQTT neste buffer de diagnóstico.",
        "dryRun": "Simulação",
        "simulateRetained": "Avaliar como mensagem retida",
        "evaluate": "Avaliar",
        "wouldAccept": "Estes dados seriam aceites.",
        "wouldReject": "Estes dados seriam rejeitados.",
        "noPublishNoAlarm": "Este teste não publica MQTT, não atualiza o sensor nem afeta o alarme.",
        "rawPayload": "Dados em bruto",
        "escapedPayload": "Dados com escape",
        "hexPreview": "Bytes em hexadecimal",
        "payloadLength": "Tamanho dos dados",
        "normalizedPayload": "Dados normalizados",
        "expectedValues": "Valores esperados",
        "mappingResult": "Resultado do mapeamento",
        "generatedCommands": "Comandos de teste prontos a copiar",
        "windowsCmd": "Linha de comandos do Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "A linha de comandos do Windows não remove as plicas. Use -m OPEN, não -m 'OPEN', ou as plicas passam a fazer parte dos dados MQTT.",
        "retained": "retida",
        "notRetained": "não retida",
        "bindingMatched": "Associação {{id}} correspondida",
        "noBindingMatched": "Nenhuma associação correspondeu a este tópico",
        "closestTopic": "Tópico configurado mais próximo: {{topic}}",
        "sensitivePayloadHidden": "Dados sensíveis ocultados",
        "loadFailed": "Não foi possível carregar o diagnóstico MQTT.",
        "listenFailed": "Não foi possível iniciar o ouvinte de diagnóstico MQTT.",
        "stopFailed": "Não foi possível parar o ouvinte de diagnóstico MQTT.",
        "evaluateFailed": "Não foi possível avaliar estes dados MQTT.",
        "clearFailed": "Não foi possível limpar o diagnóstico MQTT.",
        "health": {
          "healthy": "Saudável",
          "never_received": "A aguardar a primeira mensagem",
          "repeated_unmapped_payloads": "Dados não mapeados",
          "subscription_missing": "Sem subscrição",
          "binding_conflict": "Conflito de tópico",
          "sensor_disabled": "Sensor desativado",
          "binding_disabled": "Associação desativada"
        },
        "results": {
          "observed": "Observado",
          "accepted": "Aceite",
          "rejected": "Rejeitado",
          "passed": "Passou",
          "failed": "Falhou",
          "changed": "Alterado",
          "unchanged": "Inalterado",
          "submitted": "Submetido",
          "presentation_only": "Só apresentação",
          "not_reached": "Não alcançado",
          "not_run_dry_test": "Não executado no teste simulado",
          "absent": "Ausente",
          "ignored": "Ignorado"
        },
        "reasons": {
          "invalid_payload": "Não foi possível descodificar ou analisar os dados.",
          "payload_not_mapped": "O valor normalizado não corresponde a nenhum dos valores configurados desta associação.",
          "sensor_id_mismatch": "O ID de sensor do tópico partilhado pertence a outra associação.",
          "retained_message_ignored": "A política de segurança das mensagens retidas rejeitou esta mensagem.",
          "topic_not_matched": "O tópico não corresponde exatamente a uma associação configurada.",
          "internal_error": "O circuito de processamento do sensor falhou em segurança.",
          "duplicate_state": "O sensor repetiu o estado que já tinha comunicado.",
          "auto_clear": "O sensor voltou ao repouso depois do seu atraso de repouso.",
          "retrigger_suppressed": "Uma repetição do mesmo evento dentro da janela de repetição.",
          "retained_state_only": "Uma mensagem retida definiu o estado atual sem disparar.",
          "state_field_absent": "A mensagem não tem campo de estado (por exemplo, uma atualização só de bateria), por isso o estado do sensor não se altera."
        },
        "stages": {
          "message_received": "Mensagem recebida",
          "binding_match": "Tópico correspondeu à associação",
          "binding_enabled": "Associação ativada",
          "payload_decode": "Descodificação UTF-8",
          "retained_policy": "Política de mensagens retidas",
          "payload_parse": "Análise dos dados",
          "sensor_id_match": "ID de sensor do tópico partilhado",
          "normalization": "Normalização",
          "payload_mapping": "Mapeamento dos dados",
          "activity_coalescing": "Agrupamento do histórico de atividade",
          "sensor_pipeline": "Circuito de sensores canónico",
          "state_field": "Campo de estado",
          "payload_size": "Tamanho dos dados"
        },
        "pipelineResult": "Circuito de sensores",
        "submittedToPipeline": "Submetido ao circuito normal de sensores do alarme",
        "notSubmittedToPipeline": "Não submetido",
        "overviewHelp": "Inspecione as subscrições de associação de sensores, os resultados de mapeamento recentes e o diagnóstico seguro dos dados.",
        "openDiagnostics": "Abrir Diagnóstico",
        "identicalRepeated": "{{count}} mensagens rejeitadas idênticas observadas; mostradas como um único registo de diagnóstico limitado.",
        "identicalRepeated_one": "{{count}} mensagem rejeitada idêntica observada; mostrada como um único registo de diagnóstico limitado.",
        "qos": "QoS",
        "scopeTopic": "Um tópico",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Gestor MQTT",
      "subtitle": "Configure a ponte MQTT opcional para publicação de estado, comandos seguros, receção de eventos de sensores, associações por sensor e Deteção.",
      "sections": {
        "overview": "Resumo",
        "publishing": "Publicação",
        "commands": "Comandos",
        "sensors": "Sensores",
        "discovery": "Deteção",
        "advanced": "Avançado",
        "tagReaders": "Leitores de etiquetas",
        "help": "Ajuda",
        "diagnostics": "Diagnóstico"
      },
      "fields": {
        "securityEvents": "Publicar eventos de segurança",
        "integrationEvents": "Publicar eventos de integração",
        "schema": "Esquema MQTT",
        "topicSummary": "Resumo dos tópicos",
        "commandExample": "Exemplo de comando",
        "sensorEventExample": "Exemplo de evento de sensor"
      },
      "warnings": {
        "mqttUnavailable": "Para disponibilizar o MQTT, configure a integração MQTT do Home Assistant com um broker e depois use aqui Recarregar ponte MQTT.",
        "commandTopicEnabled": "Os comandos MQTT podem controlar o alarme. Use isto apenas com um broker e uma rede de confiança.",
        "commandsWithoutPin": "Os comandos sem PIN são menos seguros. Exija PIN, a menos que a origem seja totalmente de confiança.",
        "disarmWithoutPin": "Desarmar sem PIN não é seguro, a menos que o broker e a rede sejam estritamente de confiança.",
        "genericSensorEvents": "Os eventos genéricos de sensores MQTT entram no circuito normal de sensores do alarme.",
        "unknownSensors": "Os sensores MQTT desconhecidos são permitidos. Reveja com cuidado os nomes e IDs das origens.",
        "autoPromoteSensors": "A promoção automática pode criar sensores geridos a partir de novos IDs MQTT.",
        "retainEvents": "As mensagens de eventos retidas podem confundir os subscritores e normalmente devem ficar desativadas.",
        "discoveryEnabled": "A Deteção MQTT é avançada e pode criar entidades duplicadas nesta instância do Home Assistant."
      },
      "actions": {
        "openMqttManager": "Abrir o Gestor MQTT",
        "openSensors": "Configurar as associações de sensores em Sensores"
      },
      "status": {
        "bridge": "Ponte MQTT",
        "baseTopic": "Tópico base",
        "stateTopic": "Tópico de estado",
        "commandTopic": "Tópico de comandos",
        "genericSensorTopic": "Tópico genérico de sensores",
        "sensorBindings": "Associações de sensores",
        "discovery": "Deteção",
        "reloaded": "Recarregamento da ponte MQTT pedido.",
        "testPublished": "Publicação de teste MQTT pedida.",
        "discoveryPublished": "Publicação da deteção MQTT pedida.",
        "discoveryCleared": "Limpeza da deteção MQTT pedida."
      },
      "help": {
        "commands": {
          "summary": "Os valores de PIN nunca são republicados pelo RUBISE Home Alarm. Os dados dos comandos são validados pela lógica de alarme existente.",
          "title": "Comandos e resultados dos comandos",
          "description": "Subscreva primeiro o tópico de resultados e só depois publique um pedido. Os comandos suportados são PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS e DISARM.",
          "choose": "Exemplo de comando",
          "code": "PIN do utilizador RUBISE mantido como texto entre aspas para preservar os zeros à esquerda. PING e STATUS não precisam dele.",
          "requestId": "Valor de correlação gerado pelo cliente, copiado para o resultado do comando.",
          "source": "Nome estável do cliente usado no contexto de auditoria e no filtro opcional de Origens permitidas.",
          "resultsTitle": "Tratamento do resultado",
          "results": "accepted indica se o RUBISE aplicou o pedido. Um resultado rejeitado inclui um motivo seguro e o estado atual do bloqueio.",
          "enabled": "A subscrição de comandos está atualmente ativada.",
          "disabled": "A subscrição de comandos está atualmente desativada. Ative-a em Comandos antes de testar.",
          "denials": "Os motivos de recusa comuns incluem invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed e retained_message_ignored."
        },
        "sensors": "O sensor_event genérico aceita JSON normalizado. As associações MQTT por sensor são configuradas em cada sensor gerido no separador Sensores.",
        "advanced": "Estes valores são mostrados para clientes MQTT e diagnóstico. Os valores de dados, as chaves de modo, os nomes de eventos e os nomes de tópicos mantêm-se técnicos.",
        "securityEvents": "Publica eventos do ciclo de vida do alarme/segurança, como bloqueio, SOS e recusa de comandos, quando disponíveis.",
        "integrationEvents": "Publica eventos selecionados da ponte/integração, como atividade do RF Bridge ou do ESPHome, quando ativados.",
        "intro": "Saiba como ligar clientes MQTT ao broker usado pelo Home Assistant, compreender os tópicos do RUBISE e criar comandos seguros, eventos de sensores, associações e leituras de etiquetas.",
        "platform": "Formato de exemplo",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Dados em bruto ou tópico"
        },
        "bridgeAvailable": "MQTT disponível · {{count}} subscrições ativas",
        "bridgeAvailable_one": "MQTT disponível · {{count}} subscrição ativa",
        "bridgeUnavailable": "O MQTT está indisponível ou desligado",
        "copy": "Copiar",
        "copied": "Copiado",
        "copyLabel": "Copiar {{label}}",
        "copySuccess": "Exemplo MQTT copiado.",
        "copyFailed": "O navegador não conseguiu copiar este exemplo MQTT.",
        "broker": {
          "title": "Configuração do broker e da ligação",
          "description": "Um broker MQTT é o servidor de mensagens partilhado pelo Home Assistant, pelo RUBISE e pelos clientes MQTT. O RUBISE usa a integração MQTT do Home Assistant; não se liga diretamente ao broker nem guarda credenciais do broker.",
          "whereTitle": "Onde corre o broker",
          "whereBody": "Use o add-on Mosquitto Broker no Home Assistant OS, outra máquina de confiança na rede local, ou outro broker já configurado para o Home Assistant.",
          "addressTitle": "Que endereço usar",
          "addressBody": "127.0.0.1 significa a máquina onde corre o mosquitto_pub. A partir de outro computador, use o nome de anfitrião na rede local ou o endereço IP da máquina do broker.",
          "integrationTitle": "Ligação do Home Assistant",
          "integrationBody": "Configure Definições → Dispositivos e serviços → MQTT com o anfitrião, a porta, a autenticação e as definições TLS do broker. O Gestor MQTT fica disponível depois de o Home Assistant se ligar.",
          "securityTitle": "Portas e segurança",
          "securityBody": "A porta 1883 significa normalmente MQTT sem encriptação e a 8883 significa normalmente MQTT sobre TLS, mas use os valores configurados no seu broker. Mantenha os tópicos de comandos numa rede de confiança.",
          "stepInstall": "Instale ou identifique o broker MQTT e crie as credenciais segundo a documentação do broker.",
          "stepIntegration": "Ligue a integração MQTT do Home Assistant a esse broker e confirme que está disponível.",
          "stepEnable": "Ative a ponte MQTT do RUBISE e ative apenas as funcionalidades de entrada que pretende usar.",
          "stepSubscribe": "Subscreva um tópico de estado ou de resultados antes de publicar um pedido de teste.",
          "authNote": "Os clientes autenticados podem precisar de -u <USERNAME> e da opção de palavra-passe segura do seu cliente. Acrescente opções TLS, como --cafile, apenas quando o broker as exigir. O RUBISE nunca guarda estes argumentos do cliente."
        },
        "topics": {
          "title": "Tópicos e direção das mensagens",
          "description": "Um tópico é o canal nomeado usado por publicadores e subscritores. Estes valores seguem a configuração atual do RUBISE.",
          "purpose": "Finalidade",
          "topic": "Tópico atual",
          "direction": "Direção",
          "behavior": "Comportamento",
          "availability": "Disponibilidade",
          "availabilityDescription": "Estado online/offline da ponte, retido.",
          "state": "Estado simples",
          "stateDescription": "Estado do alarme legível por máquina, retido.",
          "status": "Estado detalhado",
          "statusDescription": "Estado em JSON retido para painéis de controlo e painéis.",
          "events": "Fluxo de eventos",
          "eventsDescription": "Eventos de alarme, segurança, integração e, opcionalmente, de sensores, não retidos.",
          "commands": "Comandos",
          "commandsDescription": "Pedidos não retidos recebidos e validados pelo RUBISE.",
          "commandResults": "Resultados dos comandos",
          "commandResultsDescription": "Resultado aceite ou negado, não retido, correlacionado por request_id.",
          "sensorEvents": "Eventos genéricos de sensores",
          "sensorEventsDescription": "JSON de sensor normalizado, não retido, recebido pelo RUBISE.",
          "retainWarning": "Retenha a disponibilidade, o estado e o estado detalhado quando um instantâneo atual for útil. Nunca retenha comandos, eventos genéricos de sensores nem leituras de etiquetas."
        },
        "direction": {
          "inbound": "Cliente → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Eventos genéricos de sensores",
          "description": "Use sensor_event quando o publicador consegue enviar um objeto de sensor normalizado completo com ID, tipo, evento e estado.",
          "enabled": "A receção genérica de eventos de sensores está atualmente ativada.",
          "disabled": "A receção genérica de eventos de sensores está atualmente desativada. Ative-a em Sensores antes de testar.",
          "distinction": "Os eventos genéricos de sensores já descrevem um evento normalizado do RUBISE. As associações por sensor, em vez disso, traduzem os dados de estado simples já existentes de um dispositivo para essa forma normalizada."
        },
        "bindings": {
          "title": "Associações MQTT por sensor",
          "description": "As associações de estado MQTT são configuradas nos sensores geridos no separador Sensores. Subscrevem um tópico de dispositivo existente e traduzem o seu estado em texto ou JSON num evento de sensor do RUBISE.",
          "openSensors": "Abrir Sensores",
          "stepNew": "Para um novo sensor MQTT, abra Sensores → Sensores MQTT → Adicionar sensor MQTT.",
          "stepExisting": "Para um sensor gerido existente, edite-o e adicione uma associação de tópico de estado MQTT.",
          "stepConfigure": "Defina o tópico exato, o formato dos dados, o QoS, os valores aceites, os caminhos JSON e a política de mensagens retidas.",
          "stepReload": "Guarde o sensor e recarregue a ponte MQTT quando uma subscrição alterada ainda não estiver ativa.",
          "choose": "Associação configurada",
          "topic": "Tópico exato",
          "format": "Formato e QoS",
          "acceptedActive": "Valores de aberto / ativo",
          "acceptedInactive": "Valores de fechado / inativo",
          "paths": "Caminhos JSON: estado={{state}}, ID do sensor={{id}}, ID obrigatório={{match}}. São caminhos simples com pontos, não JSONPath completo.",
          "mapping": "As listas de dados de texto são exatas e sensíveis a maiúsculas e minúsculas. Os sensores de contacto mapeiam valores de aberto/fechado para estados de contacto; os sensores de movimento e outros mapeiam os valores ativo/inativo configurados segundo o tipo de sensor gerido.",
          "observability": "Os dados de associações rejeitados nunca disparam o alarme. Os motivos seguros são registados e MQTT_SENSOR_EVENT_REJECTED é emitido no fluxo de eventos quando a publicação de eventos está disponível; os PIN e os segredos das credenciais não são incluídos.",
          "noBindings": "Não há associações de estado MQTT configuradas. Use Abrir Sensores para criar uma e depois volte aqui para exemplos à medida.",
          "bridgeDisabled": "A ponte MQTT está desativada.",
          "globalDisabled": "As associações globais de sensores MQTT estão desativadas.",
          "sensorDisabled": "O sensor gerido está desativado.",
          "bindingDisabled": "Esta associação está desativada.",
          "topicMissing": "Esta associação não tem tópico.",
          "wildcardTopic": "Os tópicos com caracteres universais não são permitidos nas associações de sensores.",
          "reservedTopic": "Este tópico entra em conflito com um tópico reservado do RUBISE.",
          "ready": "Esta associação é elegível para subscrição.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Leitores de etiquetas MQTT",
          "description": "Um leitor de etiquetas subscreve um único tópico exato e apresenta uma credencial ao sistema de identidade unificado. Não é o mesmo que o tópico de comandos do alarme.",
          "choose": "Leitor configurado",
          "topic": "Tópico exato de leitura",
          "payload": "Formato dos dados e caminho JSON",
          "mode": "Modo do leitor",
          "policy": "Autenticação e normalização",
          "noReaders": "Não há leitores de etiquetas MQTT configurados. Adicione um em Leitores de etiquetas para gerar um exemplo à medida.",
          "safety": "As credenciais desconhecidas não fazem nada por omissão. As leituras retidas são rejeitadas, os IDs de evento repetidos e os intervalos impedem duplicados, e qualquer ação do alarme continua a usar o circuito normal de autorização."
        },
        "examples": {
          "subscribeStatus": "Subscrever o estado detalhado",
          "subscribeResults": "Subscrever os resultados dos comandos",
          "publishCommand": "Publicar o comando selecionado",
          "publishSensorEvent": "Publicar evento genérico de sensor",
          "publishBindingActive": "Publicar o estado de associação aberto ou ativo",
          "publishBindingInactive": "Publicar o estado de associação fechado ou inativo",
          "publishTagScan": "Publicar leitura de leitor de etiquetas"
        },
        "rejections": {
          "reason": "Motivo",
          "meaning": "Significado",
          "action": "O que verificar",
          "effect": "Efeito no alarme",
          "invalidPayload": "A análise do JSON ou dos dados falhou.",
          "notMapped": "O estado observado não correspondeu a nenhuma das listas de dados configuradas.",
          "idMismatch": "Uma mensagem JSON de tópico partilhado pertence a um ID de sensor diferente.",
          "retained": "O broker marcou a mensagem como retida e a política de segurança rejeitou-a.",
          "internal": "O circuito de sensores normalizado estava indisponível ou o processamento falhou.",
          "noSubscription": "Sem subscrição",
          "noSubscriptionMeaning": "O RUBISE nunca recebeu a mensagem porque a ponte, a associação global, o sensor, a associação ou o tópico está inativo.",
          "checkJson": "Valide o JSON e os caminhos com pontos configurados.",
          "checkLists": "Faça corresponder exatamente a grafia e as maiúsculas/minúsculas aos valores aceites.",
          "checkId": "Verifique json_sensor_id_path e match_sensor_id.",
          "publishWithoutRetain": "Publique sem a marca de retenção.",
          "checkLogs": "Reveja os registos seguros do Home Assistant e a disponibilidade da ponte.",
          "reload": "Ative todas as condições, use um tópico exato não reservado e recarregue a ponte.",
          "noTrigger": "Rejeitado; sem disparo do alarme.",
          "intentionalIgnore": "Ignorado nesta associação.",
          "notReceived": "Nenhum evento chega ao circuito de sensores."
        },
        "troubleshooting": {
          "title": "Resolução de problemas e segurança",
          "unavailable": "MQTT indisponível significa que o Home Assistant não está ligado a um broker ou que a integração MQTT não está carregada.",
          "noResult": "Se os comandos não produzem resultado, subscreva primeiro, verifique os tópicos atuais exatos, ative os resultados dos comandos e confirme que a origem é permitida.",
          "invalidPayload": "Use JSON real em produção. Os utilizadores de PowerShell devem preferir ConvertTo-Json para evitar a remoção de aspas.",
          "retained": "Remova do broker as mensagens retidas de comandos, sensores ou leituras antes de voltar a ligar os clientes.",
          "reload": "Recarregue a ponte MQTT depois de alterar tópicos, associações, leitores ou definições de Deteção quando as subscrições não se atualizam.",
          "privacy": "O RUBISE não inclui valores de PIN, credenciais em bruto nem palavras-passe do broker nos resultados publicados nem no diagnóstico normal."
        }
      },
      "errors": {
        "actionFailed": "A ação MQTT falhou."
      },
      "modern": {
        "editReader": "Editar leitor",
        "attention": "Requer atenção",
        "bridgeHealth": "Estado da ponte",
        "section": "Secção do Gestor MQTT",
        "subscriptions": "Subscrições",
        "inbound": "Funcionalidades de entrada",
        "security": "Postura de segurança",
        "outbound": "Publicação de saída",
        "summary": "Resumo operacional do MQTT",
        "collapseReader": "Recolher as definições do leitor",
        "outboundHelp": "Canais de estado e de eventos publicados pelo RUBISE.",
        "noAttention": "Nenhum aviso de configuração do MQTT requer atenção.",
        "attentionHelp": "Definições ou condições de execução que merecem revisão.",
        "securityHelp": "Proteções de alto impacto e comportamento opcional da deteção.",
        "schemaHelp": "Esquema MQTT atual do RUBISE e registo de tópicos configurado.",
        "bridgeHealthHelp": "Disponibilidade do MQTT do Home Assistant e resumo da ligação atual do RUBISE.",
        "advancedDescription": "Inspecione o esquema ativo, o registo de tópicos e exemplos seguros de dados.",
        "tagReadersDescription": "Gira leitores de credenciais MQTT de confiança sem expor os valores das credenciais.",
        "sensorsDescription": "Receba eventos de sensores normalizados e gira as associações de estado MQTT por sensor.",
        "inboundHelp": "Comandos, eventos de sensores, associações e leitores de credenciais aceites pelo RUBISE.",
        "discoveryDescription": "Publique entidades opcionais da Deteção MQTT do Home Assistant e escolha as origens de sensores geridos elegíveis.",
        "publishingDescription": "Escolha que fluxos de estado e de eventos do RUBISE são publicados e como o estado retido é tratado.",
        "overviewDescription": "Reveja de relance o estado da ponte, a publicação de saída, os controlos de entrada e as definições de segurança.",
        "commandsDescription": "Controle o alarme através de um tópico de comandos MQTT de confiança, usando o circuito de autorização existente."
      },
      "sensorsTab": {
        "add": "Adicionar sensor MQTT",
        "turnOn": "Ativar",
        "listTitle": "Sensores MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Em silêncio",
        "tamper": "Antissabotagem",
        "healthSensors": "Sensores MQTT",
        "listen": "Escutar",
        "lowBatteryCount": "Bateria fraca",
        "healthTitle": "Saúde dos sensores",
        "state": "Estado: {{value}}",
        "edit": "Editar em Sensores",
        "battery": "Bateria {{value}}%",
        "batteryLow": "Bateria fraca {{value}}%",
        "open": "Abrir sensores MQTT",
        "lastMessage": "Última mensagem: {{value}}",
        "importZigbee2mqtt": "Importar do Zigbee2MQTT",
        "genericTitle": "Avançado: tópico partilhado de eventos de sensores",
        "empty": "Ainda não há sensores MQTT. Use Adicionar sensor MQTT.",
        "healthHelp": "Estado online, bateria e silêncio dos sensores MQTT.",
        "inputOff": "A entrada de sensores MQTT está desativada, por isso os sensores MQTT são ignorados.",
        "summary": "Sensores: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Requerem atenção: {{attention}}",
        "description": "Sensores que comunicam por MQTT, com o respetivo estado de saúde. Adicione sensores aqui ou em Sensores."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Armar (ausente)",
          "arm_home": "Armar (casa)",
          "arm_night": "Armar (noite)",
          "arm_vacation": "Armar (férias)",
          "arm_custom_bypass": "Armar (exclusão personalizada)",
          "disarm": "Desarmar"
        },
        "compatible": "Compatível",
        "title": "Formato dos comandos",
        "strict": "Estrito (RUBISE)",
        "shellExample": "Teste na linha de comandos",
        "haExample": "Painel de alarme MQTT do Home Assistant",
        "stateNames": "Nomes de estado no tópico de estado",
        "help": "Escolha o que o tópico de comandos aceita.",
        "payloadNames": "Nomes dos comandos (deixe vazio para os nomes padrão)",
        "disarmNeedsCode": "No modo compatível, desarmar exige sempre um código.",
        "stateNamesHelp": "Deixe vazio para publicar os nomes de estado do Home Assistant (armed_away, disarmed…). Defina um nome apenas se o seu teclado esperar outro.",
        "strictHelp": "Cada armar ou desarmar tem de incluir um ID de pedido e um prazo de expiração. As mensagens repetidas ou tardias são recusadas. Use isto para as suas próprias automatizações e para dispositivos RUBISE.",
        "compatibleHelp": "Aceita o que enviam os teclados de alarme MQTT padrão: ARM_AWAY ou DISARM em texto simples, ou JSON com comando e código. Use isto para o painel de alarme MQTT do Home Assistant, teclados ao estilo Alarmo e tablets de parede.",
        "compatibleRisk": "Quem puder publicar neste tópico pode tentar comandos. Neste modo, desarmar exige sempre um código, e os códigos errados contam para o bloqueio por PIN. Proteja o seu broker com nome de utilizador e palavra-passe."
      },
      "getStarted": {
        "fix": {
          "zones": "Abrir Zonas",
          "haMqtt": "Configurar MQTT",
          "broker": "Abrir definições do MQTT"
        },
        "status": {
          "broker": "Broker desligado",
          "haMqtt": "A integração MQTT do Home Assistant não está configurada"
        },
        "steps": {
          "input": "Entrada de sensores MQTT ativada",
          "haMqtt": "Integração MQTT do Home Assistant",
          "sensors": "Sensores MQTT adicionados: {{count}}",
          "sensors_one": "Sensores MQTT adicionados: {{count}}",
          "broker": "Ligado ao broker MQTT",
          "zones": "Sensores numa zona: {{count}} de {{total}}",
          "zones_one": "Sensores numa zona: {{count}} de {{total}}"
        },
        "title": "Começar com sensores MQTT",
        "help": {
          "input": "Ativa a ponte MQTT e as associações por sensor.",
          "sensors": "A configuração guiada escuta enquanto dispara cada sensor.",
          "haMqtt": "Adicione a integração MQTT em Definições → Dispositivos e serviços.",
          "broker": "Verifique se o broker está em execução e se a integração MQTT consegue iniciar sessão.",
          "zones": "Um sensor sem zona conta em todos os modos de armar."
        },
        "description": "Alguns passos desde nenhum MQTT até sensores que protegem a sua casa."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge interno",
      "externalRfBridge": "RF Bridge externo",
      "mqtt": "MQTT",
      "haEntity": "Entidade HA",
      "custom": "Personalizado",
      "unknown": "Desconhecido",
      "unmanaged": "Não gerido",
      "camera": "Câmara"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Desarmado",
        "arming": "A armar",
        "arming_home": "A armar em casa",
        "arming_away": "A armar ausente",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado de noite",
        "armed_vacation": "Armado em férias",
        "armed_custom_bypass": "Armado com exclusão personalizada",
        "pending": "Atraso de entrada",
        "triggered": "Disparado",
        "unavailable": "Indisponível",
        "unknown": "Desconhecido",
        "lockedOut": "Bloqueado"
      },
      "actions": {
        "armHome": "Armar (casa)",
        "armAway": "Armar (ausente)",
        "armNight": "Armar (noite)",
        "armVacation": "Armar (férias)",
        "armCustomBypass": "Armar (personalizado)",
        "disarm": "Desarmar",
        "clear": "Limpar",
        "enter": "Enter",
        "backspace": "Apagar",
        "history": "Histórico",
        "guidedTest": "Executar teste guiado do alarme"
      },
      "timers": {
        "exit_delay": "Atraso de saída",
        "entry_delay": "Atraso de entrada",
        "trigger_timeout": "Duração do disparo",
        "lockout": "Bloqueio do PIN"
      },
      "messages": {
        "ready": "Pronto",
        "readyToArm": "Pronto para armar",
        "sensorsActive": "{{count}} sensores ativos",
        "sensorsActive_one": "{{count}} sensor ativo",
        "noModesEnabled": "Nenhum modo de armar ativado. Configure os modos no RUBISE Home Alarm.",
        "enterPin": "Introduza o PIN",
        "pinRequired": "PIN necessário",
        "wrongPin": "PIN incorreto",
        "pinLocked": "PIN bloqueado",
        "commandAccepted": "Comando aceite",
        "commandUnavailable": "Comando indisponível",
        "commandNotAllowed": "Comando não permitido",
        "missingCode": "PIN necessário",
        "invalidPayload": "Dados do comando inválidos",
        "triggeredBy": "Disparado por {{sensor}}",
        "recentActivity": "Atividade recente",
        "activeSensors": "Sensores ativos",
        "lastAction": "Última ação",
        "sourceHealth": "Estado das origens",
        "configError": "Configure uma entidade alarm_control_panel para este cartão.",
        "eventsUnavailable": "Atualizações em direto indisponíveis; pode ser necessário recorrer a consultas periódicas.",
        "safetyGestureEnabled": "Gesto de segurança ativado"
      },
      "editor": {
        "layout": "Disposição",
        "autoProfile": "Perfil automático",
        "updateMode": "Modo de atualização",
        "pinEntryMode": "Modo de introdução do PIN",
        "showRecentSensors": "Mostrar sensores recentes",
        "showActiveSensors": "Mostrar sensores ativos",
        "showZones": "Mostrar zonas",
        "showSourceHealth": "Mostrar estado das origens",
        "sosEnabled": "Gesto de segurança",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Segundos de pressão",
        "activityTimeFormat": {
          "label": "Hora da atividade",
          "elapsed": "Há quanto tempo",
          "clock": "Hora do relógio",
          "both": "Ambas"
        },
        "moreViewMode": {
          "label": "Vista de mais detalhes",
          "takeover": "Ecrã do cartão",
          "dialog": "Janela"
        },
        "iconUrl": {
          "label": "URL do ícone personalizado",
          "description": "URL de imagem opcional. Se não estiver disponível, é usado o emblema RUBISE."
        },
        "hiddenAction": {
          "title": "Ação oculta",
          "enabled": "Ativar ação oculta",
          "description": "Gesto oculto opcional para ações de emergência/SOS sem mostrar um botão SOS visível.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Desativado",
            "cornerTopLeft": "Manter premido o canto superior esquerdo",
            "cornerTopRight": "Manter premido o canto superior direito",
            "cornerBottomLeft": "Manter premido o canto inferior esquerdo",
            "cornerBottomRight": "Manter premido o canto inferior direito",
            "holdDisarm": "Manter premido Desarmar",
            "holdPinButton": "Manter premida uma tecla do teclado"
          },
          "holdSeconds": "Duração da pressão",
          "pinButton": "Tecla do teclado",
          "confirm": "Exigir confirmação",
          "disarmWarning": "Se Desarmar abrir a confirmação por PIN, configure como alternativa um gesto com tecla do teclado."
        },
        "language": {
          "label": "Idioma",
          "auto": "Automático",
          "description": "O modo automático segue o idioma do painel RUBISE, quando disponível, depois o idioma do Home Assistant, com o inglês como alternativa."
        }
      },
      "pin": {
        "code": "Código",
        "enterCode": "Introduza o código",
        "enterCodeForAction": "Introduza o código para {{action}}"
      },
      "status": {
        "ready": "Pronto",
        "readyToArm": "Pronto para armar",
        "protected": "Protegido",
        "stateUnavailable": "Estado indisponível",
        "alarmTriggered": "Alarme disparado",
        "triggeredBy": "Disparado por {{sensor}}",
        "entryDelay": "Atraso de entrada · {{time}}",
        "exitDelay": "Atraso de saída · {{time}}",
        "lockedOutRemaining": "Bloqueado · {{time}}",
        "activeSensors": "{{count}} sensores ativos",
        "activeSensors_one": "{{count}} sensor ativo",
        "lastSensor": "Sensor mais recente: {{sensor}}",
        "lastActivity": "Última atividade: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Sensores ativos",
        "recentActivity": "Atividade recente"
      },
      "sensors": {
        "more": "+ {{count}} mais",
        "more_one": "+ {{count}} mais",
        "noneActive": "Nenhum sensor ativo",
        "noRecentActivity": "Sem atividade recente"
      },
      "more": {
        "showAll": "Mostrar tudo",
        "back": "Voltar",
        "close": "Fechar",
        "recentActivityTitle": "Atividade recente",
        "activeSensorsTitle": "Sensores ativos",
        "count": "{{count}} itens",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "Ação pronta",
        "confirm": "Confirmar",
        "cancel": "Cancelar",
        "sent": "Ação enviada",
        "failed": "A ação falhou",
        "prompt": "Confirme esta ação ou cancele."
      },
      "sensorStates": {
        "open": "Aberto",
        "closed": "Fechado",
        "detected": "Detetado",
        "clear": "Em repouso",
        "active": "Ativo",
        "inactive": "Inativo",
        "wet": "Molhado",
        "dry": "Seco",
        "on": "Ligado",
        "off": "Desligado",
        "cleared": "Voltou ao repouso",
        "alarm": "Alarme",
        "triggered": "Disparado",
        "motion": "Movimento",
        "no_motion": "Sem movimento",
        "normal": "Normal",
        "idle": "Inativo",
        "activity": "Atividade"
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
        "accepted": "Aceite",
        "armingHome": "A armar em casa",
        "armingAway": "A armar ausente",
        "armingNight": "A armar de noite",
        "armingVacation": "A armar em férias",
        "armingCustom": "A armar personalizado",
        "disarmed": "Desarmado",
        "sending": "A enviar...",
        "confirming": "A confirmar...",
        "triggering": "A disparar...",
        "codeRequired": "Código necessário",
        "invalidCode": "Código inválido",
        "lockedOut": "Bloqueado - {{time}}",
        "commandNotAllowed": "Comando não permitido",
        "cannotArmOpenSensors": "Não é possível armar - sensores abertos",
        "alarmUnavailable": "Alarme indisponível",
        "commandRejected": "Comando rejeitado",
        "sosAcknowledged": "SOS confirmado",
        "sosCleared": "SOS encerrado"
      },
      "settings": {
        "title": "Cartão do Resumo",
        "description": "Configure o cartão de alarme compacto apresentado no separador Resumo.",
        "theme": {
          "label": "Tema do cartão",
          "description": "Escolha o estilo de cor usado pelo cartão de alarme do Resumo.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Azul",
            "noir": "Preto",
            "red": "Vermelho",
            "gold": "Dourado",
            "green": "Verde",
            "pink": "Rosa",
            "auto": "Automático"
          }
        },
        "matchThemeElements": {
          "label": "Adaptar os controlos do cartão ao tema",
          "description": "Aplica a cor do tema escolhido aos botões de ação, aos realces do teclado, aos painéis de atividade, aos limites e ao brilho. Os estados críticos do alarme continuam a usar cores de aviso."
        },
        "themeGlow": {
          "label": "Brilho do tema",
          "description": "Adiciona ao cartão um brilho suave e um toque da cor do tema. Desative para um cartão simples.",
          "options": {
            "off": "Desligado",
            "soft": "Suave",
            "full": "Total"
          }
        },
        "showHeaderIcon": {
          "label": "Mostrar ícone do cabeçalho",
          "description": "Mostra o emblema RUBISE, ou uma imagem sua, junto ao título do cartão."
        },
        "activeSensorLimit": {
          "label": "Sensores ativos apresentados",
          "description": "Defina 0 para ocultar os Sensores ativos. Use valores mais altos em disposições de monitor ou de painel de parede."
        },
        "recentActivityLimit": {
          "label": "Atividade recente apresentada",
          "description": "Defina 0 para ocultar a Atividade recente."
        },
        "keypadMode": {
          "label": "Comportamento do teclado",
          "description": "Mostrar sempre é útil em painéis de parede.",
          "options": {
            "auto": "Mostrar quando necessário",
            "always": "Mostrar sempre o teclado",
            "hidden": "Ocultar o teclado"
          }
        },
        "pinPromptArm": {
          "label": "Pedido de PIN ao armar",
          "description": "Controla quando o cartão pede um PIN antes de armar. As verificações de PIN do servidor continuam a aplicar-se."
        },
        "pinPromptDisarm": {
          "label": "Pedido de PIN ao desarmar",
          "description": "Controla quando o cartão pede um PIN antes de desarmar. As verificações de PIN do servidor continuam a aplicar-se."
        },
        "pinPrompt": {
          "options": {
            "system": "Usar as definições do alarme",
            "always": "Pedir sempre primeiro",
            "onReject": "Pedir só se necessário"
          }
        },
        "fastFeedback": {
          "label": "Resposta visual rápida",
          "description": "Atualiza o cartão de imediato enquanto aguarda que o Home Assistant confirme o estado do alarme."
        },
        "showSensorSource": {
          "label": "Mostrar origem do sensor"
        },
        "showSensorDuration": {
          "label": "Mostrar duração do sensor"
        },
        "layout": {
          "label": "Disposição do cartão",
          "description": "Escolha a quantidade de informação que o cartão de alarme do Resumo mostra.",
          "options": {
            "auto": "Automático",
            "compact": "Compacta",
            "standard": "Padrão",
            "monitor": "Monitor",
            "wallPanel": "Painel de parede"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Ecrã de confirmação por PIN",
          "description": "Mostra um ecrã de confirmação por PIN dedicado antes de serem enviados comandos de alarme protegidos."
        },
        "pinTakeoverTimeout": {
          "label": "Tempo limite da confirmação por PIN",
          "description": "Durante quanto tempo o ecrã de confirmação permanece aberto antes de cancelar automaticamente."
        },
        "keypadButtonSize": {
          "label": "Tamanho das teclas do teclado",
          "description": "Escolha o tamanho das teclas do teclado usado pelo cartão de alarme do Resumo."
        },
        "keypadDensity": {
          "label": "Espaçamento do teclado",
          "description": "Escolha a que distância ficam as teclas do teclado."
        },
        "unavailableGrace": {
          "label": "Período de tolerância de indisponibilidade",
          "description": "Mantém visível o último estado conhecido do cartão durante este número de segundos enquanto o Home Assistant restabelece a ligação. Defina 0 para mostrar logo o estado indisponível."
        },
        "sos": {
          "title": "Apresentação de SOS / Coação",
          "description": "Controle como o Cartão de alarme inteligente mostra os incidentes de emergência ativos. A coação silenciosa permanece oculta, a menos que seja explicitamente ativada.",
          "showSosIncidents": {
            "label": "Mostrar incidentes SOS",
            "description": "Mostra no cartão os incidentes SOS visíveis ou de pânico sonoro."
          },
          "showDuressIncidents": {
            "label": "Mostrar incidentes de coação",
            "description": "Mostra neste cartão os incidentes de coação silenciosa. Deixe desativado em painéis de controlo partilhados ou públicos."
          },
          "showButton": {
            "label": "Mostrar botão SOS visível",
            "description": "Adiciona um botão SOS que exige manter premido para confirmar. Está desativado por predefinição para evitar ações de pânico acidentais."
          },
          "holdSeconds": {
            "label": "Tempo de pressão do botão SOS",
            "description": "Durante quanto tempo o botão SOS visível tem de ser mantido premido antes de surgir a confirmação."
          },
          "showAcknowledge": {
            "label": "Mostrar a ação de confirmar a receção",
            "description": "Permite que o cartão confirme a receção de incidentes ativos quando a política do servidor o permitir."
          },
          "showClear": {
            "label": "Mostrar a ação de encerrar",
            "description": "Permite que o cartão encerre incidentes ativos quando a política do servidor o permitir."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Ecrã de confirmação por PIN",
        "pinTakeoverTimeout": "Tempo limite da confirmação por PIN",
        "keypadButtonSize": "Tamanho das teclas do teclado",
        "keypadDensity": "Espaçamento do teclado",
        "advancedKeypad": "Opções do teclado",
        "keypadMode": "Comportamento do teclado",
        "activeSensorLimit": "Sensores ativos apresentados",
        "recentActivityLimit": "Atividade recente apresentada"
      },
      "keypad": {
        "size": {
          "auto": "Automático",
          "small": "Pequeno",
          "medium": "Médio",
          "large": "Grande",
          "xl": "Extragrande",
          "custom": "Personalizado"
        },
        "density": {
          "compact": "Compacto",
          "balanced": "Equilibrado",
          "comfortable": "Confortável"
        }
      },
      "takeover": {
        "title": "Confirmar comando",
        "prompt": "Introduza um PIN válido para confirmar {{action}}.",
        "cancel": "Cancelar",
        "ok": "OK",
        "timeout": "Cancela em {{seconds}}s",
        "accepted": "Comando aceite",
        "cancelled": "Introdução do PIN cancelada",
        "expired": "A introdução do PIN expirou",
        "invalidPin": "PIN inválido",
        "lockedOut": "Bloqueado",
        "commandRejected": "Comando rejeitado"
      },
      "layouts": {
        "monitorLabel": "Monitor de sensores",
        "recentCount": "{{count}} recentes",
        "recentCount_one": "{{count}} recente"
      },
      "pin": {
        "sosControlGeneric": "Ação disponível - introduza o PIN de controlo",
        "sosControlAcknowledge": "SOS ativo - introduza o PIN de controlo SOS para confirmar a receção",
        "sosControlClear": "SOS ativo - introduza o PIN de controlo SOS para encerrar",
        "sosControlAcknowledgeThenClear": "SOS ativo - introduza o PIN de controlo SOS para confirmar a receção. Introduza-o novamente para encerrar."
      },
      "unavailable": {
        "stateUnavailable": "Estado indisponível",
        "reconnecting": "A restabelecer a ligação...",
        "lastKnown": "Último conhecido",
        "reconnectingLastKnown": "A restabelecer a ligação... a mostrar o último estado conhecido.",
        "commandNotSent": "Não foi possível enviar o comando. O Home Assistant está a restabelecer a ligação."
      },
      "sos": {
        "title": "Incidente SOS ativo",
        "duressTitle": "Incidente de emergência ativo",
        "active": "Ativo",
        "acknowledged": "Confirmado",
        "activeFor": "ativo há {{time}}",
        "source": "Origem: {{source}}",
        "acknowledge": "Confirmar a receção",
        "acknowledgeWithPin": "Confirmar a receção com PIN",
        "clear": "Encerrar",
        "clearWithPin": "Encerrar com PIN",
        "acknowledgeCommand": "Confirmar a receção do incidente SOS",
        "clearCommand": "Encerrar incidente SOS",
        "noActiveIncident": "Nenhum incidente SOS ativo",
        "button": "SOS",
        "buttonAria": "Mantenha premido para iniciar uma emergência SOS",
        "buttonHold": "Mantenha premido {{seconds}}s",
        "behaviors": {
          "silent_duress": "Coação silenciosa",
          "silent_disarm": "Coação silenciosa",
          "loud_panic": "Pânico sonoro",
          "incident_only": "Só incidente",
          "trigger_alarm": "Disparar o alarme",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Ainda abertos",
        "consequenceBypass": "Se ainda estiverem abertos quando o alarme armar, ficam excluídos até fecharem.",
        "consequenceViolation": "Se ainda estiverem abertos quando o alarme armar, farão disparar o alarme.",
        "armAnyway": "Armar mesmo assim",
        "cancel": "Cancelar",
        "cancelled": "Armar cancelado.",
        "armingWithOpen": "A armar. Ainda abertos: {{sensors}}",
        "bypassed": "Excluídos até fecharem: {{sensors}}",
        "verificationFailed": "Não foi possível verificar as portas e janelas.",
        "unavailableSensor": "{{name}} (indisponível)"
      }
    },
    "alarmCard": {
      "title": "Cartão de alarme",
      "description": "Registe o recurso do cartão RUBISE, copie modelos de painel de controlo e gira as predefinições alternativas para cartões com configuração mínima.",
      "sections": {
        "appearance": {
          "title": "Aspeto alternativo do cartão",
          "description": "Controle o aspeto do cartão de alarme personalizado RUBISE nos painéis de controlo."
        },
        "content": {
          "title": "Conteúdo alternativo do painel de controlo",
          "description": "Escolha a quantidade de informação dos sensores que aparece no cartão."
        },
        "keypad": {
          "title": "Teclado e PIN alternativos",
          "description": "Configure como o cartão pede e apresenta a introdução do PIN."
        },
        "setup": {
          "title": "Cartão inteligente",
          "description": "Registe o recurso do cartão personalizado e consulte as indicações de configuração manual."
        },
        "manual": {
          "title": "Configuração manual",
          "description": "Copie o URL do recurso ou o YAML do cartão se preferir configurar o cartão por si."
        }
      },
      "setupGuidance": {
        "title": "Indicações de configuração",
        "description": "Registe o recurso, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE a partir do editor de cartões do painel de controlo.",
        "perCard": "Cada cartão do painel de controlo pode ter o seu próprio esquema, tamanho, tema, comportamento do teclado e apresentação de sensores.",
        "globalFallback": "As definições globais são apenas predefinições alternativas. As definições de cada cartão têm prioridade."
      },
      "templates": {
        "title": "Modelos de cartão",
        "description": "Copie uma configuração YAML inicial para diferentes tipos de painel de controlo.",
        "standard": "Cartão de painel de controlo padrão",
        "mobile": "Cartão compacto para telemóvel",
        "wall": "Cartão para tablet / painel de parede",
        "monitor": "Cartão de monitor de sensores",
        "compatibility": "Cartão de compatibilidade",
        "copy": "Copiar YAML",
        "copied": "Copiado"
      },
      "everyday": {
        "description": "Predefinições para todos os cartões RUBISE. Um cartão pode substituí-las no editor do seu painel de controlo."
      },
      "globalFallback": {
        "title": "Predefinições alternativas globais",
        "description": "Usadas apenas quando um cartão RUBISE individual não define as suas próprias definições. Configure cada cartão a partir do editor do painel de controlo para obter disposições por dispositivo.",
        "advanced": "Predefinições alternativas avançadas"
      },
      "smartSetup": {
        "title": "Cartão RUBISE Home Alarm inteligente",
        "description": "Registe o recurso do cartão personalizado RUBISE e depois reinicie ou recarregue o Home Assistant antes de adicionar o cartão ao seu painel de controlo.",
        "resource": {
          "title": "Recurso do cartão",
          "register": "Registar o recurso do cartão inteligente",
          "check": "Verificar recurso",
          "installed": "Instalado",
          "missing": "Em falta",
          "reloadRequired": "Registado",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido",
          "registered": "Registado",
          "refreshNotice": "Recurso registado. Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor do painel de controlo.",
          "reloadNotice": "Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor do painel de controlo.",
          "refreshHelp": "Se o cartão não aparecer no seletor de cartões, reinicie ou recarregue o Home Assistant e volte a abrir o editor do painel de controlo.",
          "refreshButton": "Recarregar o Home Assistant",
          "refreshConfirm": "Recarregar o Home Assistant agora? As edições não guardadas do painel de controlo podem perder-se."
        },
        "suggestions": {
          "title": "Sugestões de configuração",
          "expert": {
            "title": "Avançado",
            "description": "Registe o recurso do cartão e depois adicione o cartão manualmente a qualquer painel de controlo."
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Use o cartão inteligente RUBISE como cartão de alarme principal. Adicione-o manualmente à Visão geral depois de registar o recurso. Pode remover ou ocultar o cartão de alarme predefinido do Home Assistant se quiser apenas um cartão visível."
          },
          "compatibility": {
            "title": "Compatibilidade",
            "description": "Use ambos os cartões. Mantenha visível o cartão de alarme predefinido do Home Assistant e adicione ao lado o cartão inteligente RUBISE."
          }
        },
        "manual": {
          "title": "Configuração manual do cartão",
          "subtitle": "URL do recurso e YAML de exemplo para configuração avançada/manual.",
          "resourceUrl": "URL do recurso",
          "resourceType": "Tipo de recurso",
          "module": "Módulo JavaScript",
          "cardYaml": "YAML do cartão",
          "copyResource": "Copiar URL do recurso",
          "copyYaml": "Copiar YAML do cartão",
          "copied": "Copiado"
        }
      },
      "header": {
        "title": "Cartão de alarme",
        "description": "Registe o recurso do cartão RUBISE, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE a partir do editor de cartões do painel de controlo.",
        "guidance": "Cada cartão do painel de controlo pode ter o seu próprio esquema, tamanho, tema, comportamento do teclado e apresentação de sensores. As definições de cada cartão têm prioridade."
      }
    },
    "severity": {
      "info": "Informação",
      "warning": "Aviso",
      "critical": "Crítico",
      "emergency": "Emergência"
    },
    "sos": {
      "title": "SOS / Coação",
      "description": "Configure a coação silenciosa, as ações de pânico, as origens exclusivamente de emergência, as notificações de incidentes e os eventos de automatização externa de SOS.",
      "status": {
        "disabled": "Desativado",
        "ready": "Pronto",
        "active": "Incidente ativo",
        "acknowledged": "Confirmado"
      },
      "profiles": {
        "duress": "Coação",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Coação silenciosa",
        "loudPanic": "Pânico sonoro",
        "incidentOnly": "Só incidente",
        "triggerAlarm": "Disparar o alarme",
        "silentDuressDescription": "Mantém calmas as superfícies normais do alarme, enquanto cria um incidente de emergência oculto e notifica destinos de confiança.",
        "loudPanicDescription": "Cria um incidente de emergência visível e envia notificações de emergência. Pode ser combinado com sirenes ou ações de emergência.",
        "incidentOnlyDescription": "Cria e notifica um incidente de SOS/Coação sem alterar o estado do alarme.",
        "triggerAlarmDescription": "Cria um incidente de SOS/Coação e dispara o alarme através do circuito normal do alarme.",
        "silent_duress": {
          "label": "Coação silenciosa",
          "description": "Mantém calmas as superfícies normais do alarme, enquanto cria um incidente de emergência oculto e notifica destinos de confiança."
        },
        "loud_panic": {
          "label": "Pânico sonoro",
          "description": "Cria um incidente de emergência visível e envia notificações de emergência. Pode ser combinado com sirenes ou ações de emergência."
        },
        "incident_only": {
          "label": "Só incidente",
          "description": "Cria e notifica um incidente de SOS/Coação sem alterar o estado do alarme."
        },
        "trigger_alarm": {
          "label": "Disparar o alarme",
          "description": "Cria um incidente de SOS/Coação e dispara o alarme através do circuito normal do alarme."
        }
      },
      "behavior": {
        "title": "Comportamento",
        "guideTitle": "Guia de comportamento"
      },
      "fields": {
        "clearAtPanelHelp": "Um PIN de coação ou de SOS inicia um incidente, e um PIN normal introduzido num painel físico termina-o, seja qual for esta definição.",
        "enabled": "Ativar SOS / Coação",
        "enabledHelp": "Permite que PIN de emergência, origens configuradas, gestos no cartão e painéis de hardware criem incidentes de SOS / Coação.",
        "defaultDuressBehavior": "Comportamento de Coação predefinido",
        "defaultDuressBehaviorHelp": "A coação silenciosa mantém calmas as superfícies normais do alarme enquanto notifica destinos de confiança.",
        "defaultSosBehavior": "Comportamento de SOS predefinido",
        "defaultSosBehaviorHelp": "O pânico sonoro destina-se a sinais explícitos de emergência e pode ser configurado para disparar o alarme.",
        "blockAudibleDuringDuress": "Manter as automatizações silenciosas durante a coação",
        "blockAudibleDuringDuressHelp": "Enquanto um incidente de coação estiver ativo, as automatizações ignoram os passos que emitem som, como sirenes, altifalantes e mensagens faladas. As luzes, os webhooks e as notificações continuam a funcionar. Se desativar isto, uma automatização pode fazer soar uma sirene e revelar que alguém pediu ajuda.",
        "unknownSoundTitle": "O RUBISE não consegue saber se estes passos emitem som",
        "unknownSoundBody": "Estes passos de automatização continuam a ser executados durante a coação. Se algum acionar uma sirene ou um altifalante, pode revelar que alguém pediu ajuda. Verifique cada um e remova qualquer passo que emita som.",
        "unknownSoundMore": "E mais {{count}}.",
        "unknownSoundMore_one": "E mais {{count}}.",
        "includeDuressDetailsInEvents": "Incluir detalhes de coação nos eventos",
        "includeDuressDetailsInEventsHelp": "Desativado por predefinição, para que os eventos do Home Assistant, o MQTT e os nós ESPHome mostrem um incidente de coação como um SOS silencioso comum. Ative apenas para monitorização privada: tudo o que esteja subscrito a eventos do Home Assistant ou ao MQTT poderia ver que a coação foi usada. As reações de “SOS terminado” nunca são executadas num incidente de coação, mesmo com isto ativado."
      },
      "incident": {
        "title": "Estado do incidente atual",
        "none": "Nenhum incidente SOS ativo.",
        "activeTitle": "Incidente de emergência ativo",
        "acknowledgedTitle": "Incidente de emergência confirmado",
        "started": "Iniciado {{time}}",
        "source": "Origem: {{source}}",
        "clearHelp": "Encerrar interrompe as notificações repetidas e regista quem resolveu a emergência.",
        "acknowledgedBy": "Receção confirmada por {{actor}} às {{time}}",
        "acknowledgeHelp": "A confirmação da receção regista que um administrador viu o incidente. O incidente permanece ativo até ser encerrado.",
        "acknowledgeDialogHelp": "Introduza um PIN de administrador ou um PIN de controlo de incidentes SOS ativado para confirmar a receção deste incidente.",
        "acknowledgeAdminPinHelp": "Introduza um PIN de administrador ou um PIN de controlo de incidentes SOS válido que possa confirmar a receção de incidentes.",
        "clearAdminPinHelp": "Introduza um PIN de administrador ou um PIN de controlo de incidentes SOS válido que possa encerrar incidentes."
      },
      "pins": {
        "title": "Definições de PIN",
        "duressTitle": "PIN de Coação",
        "duressDescription": "Use quando alguém for forçado a desarmar o alarme. O sistema pode parecer desarmar normalmente enquanto os contactos de confiança são notificados em silêncio e é registado um incidente de Coação.",
        "sosTitle": "PIN de SOS",
        "sosDescription": "Use para uma ativação explícita de pânico ou de emergência. Pode criar um pânico sonoro, disparar o alarme ou criar uma emergência só de incidente, consoante o comportamento selecionado.",
        "defaultWarning": "Os PIN de emergência predefinidos são fáceis de adivinhar. Altere o PIN de Coação, o PIN de SOS e o PIN de controlo de incidentes SOS antes de contar com o modo SOS / Coação, ou assinale “Compreendo” para permitir PIN predefinidos em testes.",
        "newDuressPin": "Novo PIN de Coação",
        "newSosPin": "Novo PIN de SOS",
        "duressDefaultPin": "PIN de Coação predefinido: {{pin}}",
        "sosDefaultPin": "PIN de SOS predefinido: {{pin}}",
        "defaultPinHelp": "Altere este PIN antes de contar com o modo de emergência. Os PIN de emergência predefinidos têm de ser alterados ou confirmados explicitamente antes de ativar.",
        "confirmDefaultPin": "Compreendo e permito os PIN de emergência predefinidos",
        "incidentControlSection": "Controlo de incidentes",
        "incidentControlTitle": "PIN de controlo de incidentes SOS",
        "incidentControlDescription": "PIN opcional usado para confirmar a receção ou encerrar um incidente SOS/Coação ativo a partir do teclado normal do alarme. Este PIN não aciona o SOS. Só funciona enquanto um incidente SOS/Coação estiver ativo.",
        "incidentControlDefaultPin": "PIN de controlo de incidentes SOS predefinido: {{pin}}",
        "incidentControlMode": "Quando este PIN é introduzido",
        "incidentControlModeHelp": "Escolha o que este PIN faz enquanto um incidente SOS/Coação estiver ativo.",
        "incidentControlModeHelpAcknowledgeThenClear": "A primeira introdução válida confirma a receção do incidente ativo e suspende os lembretes. Uma segunda introdução válida encerra-o.",
        "incidentControlModes": {
          "disabled": "Não fazer nada / Desativado",
          "acknowledge": "Confirmar a receção do incidente",
          "clear": "Encerrar incidente",
          "acknowledgeThenClear": "Confirmar primeiro, encerrar à segunda introdução"
        },
        "newIncidentControlPin": "Novo PIN de controlo de incidentes SOS",
        "adminPinDialogHelp": "Introduza um PIN de administrador existente para autorizar esta alteração do PIN de emergência.",
        "defaultPinChanged": "O PIN predefinido foi alterado.",
        "offWarning": "SOS / Coação está desativado, por isso estes PIN ainda não fazem nada."
      },
      "notifications": {
        "title": "Notificações e escalonamento",
        "severity": "Gravidade",
        "severityHelp": "Controla como as notificações de SOS/Coação são enviadas pelo motor de notificações existente, incluindo as regras por dispositivo de som, vibração e volume forçado.",
        "repeatUntil": "Repetir notificações",
        "repeatUntilHelp": "Controla quando os lembretes de emergência param.",
        "repeatInterval": "Intervalo de repetição (segundos)",
        "repeatIntervalHelp": "Mínimo de 30 segundos. A predefinição é 300 segundos.",
        "groupsHelp": "Grupos de notificação que recebem incidentes de SOS / Coação.",
        "devicesHelp": "Dispositivos de notificação diretos que recebem incidentes de SOS / Coação.",
        "volumeOverrideTitle": "Volume forçado",
        "volumeOverrideHint": "O volume forçado é controlado por dispositivo em Notificações > Dispositivos.",
        "openDevices": "Abrir dispositivos de notificação",
        "peopleLabel": "Pessoas a avisar",
        "peopleHelp": "Cada pessoa é avisada em todos os telemóveis que lhe estão atribuídos. Um telemóvel com as duas aplicações é avisado uma só vez, através da aplicação RUBISE.",
        "personNoPhone": "Nenhum telemóvel atribuído. Atribua um em Utilizadores.",
        "noPeople": "Ainda não há utilizadores ativados. Adicione pessoas em Utilizadores.",
        "moreTargets": "Mais destinos",
        "moreTargetsCount": "Mais destinos ({{count}} escolhidos)",
        "moreTargetsCount_one": "Mais destinos ({{count}} escolhido)",
        "moreTargetsHelp": "Grupos de notificação e telemóveis individuais, para instalações que não funcionam por pessoa.",
        "volumeOverrideCompanionHint": "Aplica-se apenas aos telemóveis com a aplicação Companion, definido por dispositivo em Notificações > Dispositivos. Os telemóveis com a aplicação RUBISE usam o som de alarme definido na aplicação."
      },
      "repeat": {
        "never": "Não repetir",
        "acknowledged": "Até à confirmação da receção",
        "cleared": "Até ser encerrado"
      },
      "sources": {
        "title": "Origens de emergência",
        "description": "Sensores dedicados e entradas de hardware podem criar incidentes de SOS / Coação sem se tornarem controlos normais do alarme.",
        "addTitle": "Adicionar origem de emergência",
        "editTitle": "Editar origem de emergência",
        "profile": "Perfil",
        "behavior": "Comportamento",
        "participation": "Participação no alarme",
        "emergencyOnly": "Origem só de emergência",
        "alsoAlarmSensor": "Também sensor de alarme",
        "emergencyOnlyHelp": "As origens só de emergência são movidas para uma zona SOS oculta que não dispara. Use também-sensor-de-alarme apenas se esta mesma entrada deva participar nos modos normais do alarme."
      },
      "actions": {
        "acknowledge": "Confirmar a receção",
        "clearIncident": "Encerrar incidente",
        "setDuressPin": "Definir PIN de Coação",
        "setSosPin": "Definir PIN de SOS",
        "addSource": "Adicionar origem",
        "testDuress": "Testar incidente de Coação",
        "testSos": "Testar incidente de SOS",
        "setIncidentControlPin": "Definir PIN de controlo SOS"
      },
      "recent": {
        "title": "Incidentes recentes",
        "empty": "Sem incidentes recentes para mostrar.",
        "description": "Atividade recente de SOS/Coação apresentada para consulta rápida. Os registos de auditoria são mantidos mesmo quando esta lista é limpa.",
        "displayWindow": "Período de apresentação dos incidentes recentes",
        "displayWindowHelp": "Controla durante quanto tempo os incidentes encerrados permanecem visíveis nesta lista. Não elimina registos de auditoria.",
        "displayWindow7": "7 dias",
        "displayWindow14": "14 dias",
        "displayWindow30": "30 dias",
        "displayWindowAll": "Todos",
        "clear": "Limpar incidentes recentes",
        "clearConfirmTitle": "Limpar incidentes recentes?",
        "clearConfirmBody": "Isto apenas oculta os incidentes encerrados da lista recente de SOS / Coação. Os registos de auditoria e o histórico do alarme são mantidos.",
        "emptyAfterClear": "Os incidentes encerrados continuam retidos no histórico de auditoria."
      },
      "audit": {
        "sos_triggered": "Incidente criado",
        "sos_cleared": "Incidente encerrado",
        "sos_acknowledged": "Receção do incidente confirmada",
        "sos_pin_changed": "PIN de SOS alterado",
        "duress_pin_changed": "PIN de Coação alterado",
        "sos_clear_policy_changed": "Política de encerramento alterada",
        "ack_clear_pin_changed": "PIN de controlo de incidentes SOS alterado",
        "sos_acknowledged_by_incident_control_pin": "Receção do incidente confirmada com o PIN de controlo de incidentes SOS",
        "sos_cleared_by_incident_control_pin": "Incidente encerrado com o PIN de controlo de incidentes SOS",
        "sos_incident_control_pin_rejected": "PIN de controlo de incidentes SOS rejeitado",
        "sos_notification_action_rejected": "Ação de notificação de SOS rejeitada",
        "sos_audible_action_blocked": "Passo de automatização mantido em silêncio durante a coação"
      },
      "errors": {
        "pinMin6": "O PIN de emergência tem de ter pelo menos 6 dígitos",
        "pickSource": "Escolha primeiro uma origem de emergência gerida",
        "confirmDefaultDuressPin": "Altere o PIN de Coação ou assinale “Compreendo” antes de ativar o PIN de Coação.",
        "confirmDefaultSosPin": "Altere o PIN de SOS ou assinale “Compreendo” antes de ativar o PIN de SOS.",
        "confirmDefaultIncidentControlPin": "Altere o PIN de controlo de incidentes SOS ou assinale “Compreendo” antes de o ativar."
      },
      "haEvents": {
        "title": "Eventos do Home Assistant",
        "description": "Os incidentes de SOS/Coação também emitem eventos do Home Assistant, para que utilizadores avançados possam criar automatizações fora do RUBISE Home Alarm.",
        "expand": "Mostrar nomes dos eventos"
      },
      "incidents": {
        "duressCreated": "Incidente de coação criado",
        "sosCreated": "Incidente SOS criado",
        "cleared": "Incidente SOS encerrado",
        "acknowledged": "Receção do incidente SOS confirmada",
        "event": "Evento de SOS / Coação",
        "testIncident": "Incidente de teste",
        "sourceLine": "Origem: {{source}}",
        "actorLine": "Origem: {{source}} · Por: {{actor}}",
        "statusCreated": "Ativo",
        "statusAcknowledged": "Confirmado",
        "statusCleared": "Encerrado",
        "acknowledgeAdminPinHelp": "Introduza um PIN de administrador ou um PIN de controlo de incidentes SOS válido que possa confirmar a receção de incidentes.",
        "clearAdminPinHelp": "Introduza um PIN de administrador ou um PIN de controlo de incidentes SOS válido que possa encerrar incidentes.",
        "statusHeldBack": "Mantido em silêncio"
      },
      "readiness": {
        "title": "Prontidão para emergências",
        "description": "Use esta lista de verificação antes de contar com o SOS / Coação numa emergência real. É apenas um guia; o servidor continua a aplicar todas as regras de segurança.",
        "readyBadge": "Pronto",
        "summaryReady": "As definições principais de SOS / Coação parecem prontas.",
        "summaryWarnings": "{{count}} itens podem precisar de revisão antes de se contar com isto.",
        "summaryWarnings_one": "{{count}} item pode precisar de revisão antes de se contar com isto.",
        "privacyTitle": "Privacidade da coação silenciosa",
        "privacyDesc": "A coação silenciosa mantém calmas as superfícies normais do alarme. A interface de administração/configuração pode continuar a mostrar incidentes para fins de segurança e de auditoria.",
        "systemEnabledTitle": "SOS / Coação ativado",
        "systemEnabledDesc": "Os PIN de emergência, as origens, os gestos e as intenções do painel podem criar incidentes.",
        "systemDisabledTitle": "SOS / Coação desativado",
        "systemDisabledDesc": "Os sinais de emergência não criarão incidentes de SOS / Coação até a funcionalidade ser ativada.",
        "duressReadyTitle": "PIN de Coação pronto",
        "duressReadyDesc": "O PIN de Coação está ativado e não usa o PIN de emergência predefinido.",
        "duressDefaultTitle": "O PIN de Coação ainda é o predefinido",
        "duressDefaultDesc": "Altere o PIN de Coação ou confirme explicitamente o predefinido antes de o ativar para uso real.",
        "duressDisabledTitle": "PIN de Coação desativado",
        "duressDisabledDesc": "A coação por PIN em desarme forçado está desligada. As outras origens de emergência continuam a poder ser usadas, se estiverem ativadas.",
        "sosReadyTitle": "PIN de SOS pronto",
        "sosReadyDesc": "O PIN de SOS está ativado e não usa o PIN de emergência predefinido.",
        "sosDefaultTitle": "O PIN de SOS ainda é o predefinido",
        "sosDefaultDesc": "Altere o PIN de SOS ou confirme explicitamente o predefinido antes de o ativar para uso real.",
        "sosDisabledTitle": "PIN de SOS desativado",
        "sosDisabledDesc": "A ativação explícita de emergência por PIN de SOS está desligada. As outras origens de emergência continuam a poder ser usadas, se estiverem ativadas.",
        "notificationsReadyTitle": "Notificações disponíveis",
        "notificationsReadyDesc": "O SOS / Coação pode usar o motor de notificações e as regras de envio por dispositivo existentes.",
        "notificationsDisabledTitle": "Notificações desativadas",
        "notificationsDisabledDesc": "Os incidentes de emergência podem continuar a ser registados, mas as notificações podem não chegar a ninguém.",
        "targetsReadyTitle": "Destinos de notificação selecionados",
        "targetsReadyDesc": "Os grupos ou dispositivos configurados receberão as notificações de SOS / Coação.",
        "targetsMissingTitle": "Nenhum destino de SOS / Coação selecionado",
        "targetsMissingDesc": "Escolha pelo menos um grupo ou dispositivo de notificação para que os contactos de confiança sejam alertados.",
        "testReadyTitle": "Teste enviado recentemente",
        "testReadyDesc": "Existe no registo de auditoria um teste de SOS / Coação feito a partir do painel de configuração.",
        "testMissingTitle": "Nenhum teste recente encontrado",
        "testMissingDesc": "Envie um incidente de teste depois de configurar os destinos e o comportamento de envio nos dispositivos.",
        "repeatReadyTitle": "Lembretes repetidos ativados",
        "repeatReadyDesc": "Os incidentes ativos repetir-se-ão até à condição de paragem configurada.",
        "repeatOffTitle": "Lembretes repetidos desativados",
        "repeatOffDesc": "As notificações de emergência são enviadas uma só vez, a menos que ocorra outra ação sobre o incidente.",
        "clearProtectedTitle": "Encerrar exige PIN de administrador",
        "clearProtectedDesc": "Encerrar um incidente ativo exige a confirmação de um administrador.",
        "clearUnprotectedTitle": "Encerrar não exige PIN de administrador",
        "clearUnprotectedDesc": "Os incidentes podem ser encerrados a partir deste painel sem introduzir um PIN de administrador.",
        "sourcesReadyTitle": "Origens de emergência configuradas",
        "sourcesReadyDesc": "Pelo menos um sensor dedicado ou origem de hardware pode criar incidentes.",
        "sourcesMissingTitle": "Nenhuma origem de emergência configurada",
        "sourcesMissingDesc": "Não há problema se só usar PIN de emergência ou gestos no cartão.",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} itens",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarningOne": "1 item pode precisar de revisão antes de se contar com isto."
      },
      "testing": {
        "title": "Testes e pré-visualização do envio",
        "summary": "Pré-visualize quem será notificado e envie incidentes de teste deliberados.",
        "description": "Use isto antes de contar com o SOS / Coação. Os testes criam entradas de auditoria, mas ficam marcados como testes do painel de configuração.",
        "severity": "Gravidade",
        "targets": "Serão notificados",
        "repeat": "Política de repetição",
        "lastTest": "Último teste",
        "noLastTest": "Ainda não foi enviado nenhum incidente de teste",
        "lastTestBadge": "Testado",
        "noTestBadge": "Não testado",
        "noTargets": "Nenhum destino selecionado",
        "moreTargets": "+ {{count}} mais",
        "moreTargets_one": "+ {{count}} mais",
        "deliveryTitle": "Comportamento de envio nos dispositivos",
        "deliveryDesc": "O SOS / Coação usa o motor de notificações existente, incluindo as definições por dispositivo de som, vibração, idioma e volume forçado.",
        "confirm": "Isto envia notificações reais a todos os que recebem incidentes de SOS / Coação e cria um incidente de teste. Encerre-o quando terminar.",
        "send": "Enviar teste"
      },
      "escalation": {
        "summary": "O escalonamento de SOS / Coação é configurado em Notificações. Só é executado se um incidente continuar ativo depois do atraso de escalonamento.",
        "openSettings": "Abrir definições de escalonamento"
      },
      "acknowledgement": {
        "title": "Comportamento da confirmação de receção",
        "description": "A confirmação da receção confirma que o incidente foi visto. Não encerra a emergência por si só.",
        "stopReminders": "A confirmação da receção interrompe os lembretes repetidos",
        "stopRemindersHelp": "Ativado por predefinição. O incidente permanece ativo, mas os lembretes param depois da confirmação da receção.",
        "stopEscalation": "A confirmação da receção interrompe o escalonamento",
        "stopEscalationHelp": "Desativado por predefinição. Deixe o escalonamento ativo, a menos que o seu fluxo de trabalho trate a confirmação da receção como suficiente para o parar.",
        "sendConfirmation": "Enviar confirmação da receção",
        "sendConfirmationHelp": "Envia uma confirmação do resultado ao dispositivo que confirmou a receção do incidente, quando as confirmações interativas estão ativadas.",
        "requirePin": "Exigir PIN para confirmar a receção",
        "requirePinHelp": "Quando ativado, confirmar a receção neste painel exige um PIN de administrador ou um PIN de controlo de incidentes SOS ativado."
      },
      "recipients": {
        "title": "Quem é avisado",
        "noOneElse": "Mais ninguém seria avisado. Adicione outro telemóvel ou pessoa.",
        "noOneElseHelp": "Pode guardar na mesma. Uma casa com uma só pessoa pode contar com sirenes ou automatizações.",
        "affected": "Afeta: {{ways}}",
        "checking": "A verificar quem seria avisado...",
        "unavailable": "Não foi possível verificar quem seria avisado.",
        "unavailableHelp": "Isto não confirma que alguém seria avisado.",
        "nobodyElse": "Mais ninguém",
        "viaEscalation": "{{name}} (mais tarde, se não for encerrado)",
        "noWays": "Ainda não há nenhuma forma de iniciar o SOS ativada.",
        "phoneWay": "Botão SOS em {{name}}",
        "pill": "Ver quem é avisado",
        "personNoPhone": "{{name}} não tem nenhum telemóvel que possa receber alertas.",
        "personDisabled": "{{name}} está desativado ou já não existe."
      },
      "guide": {
        "howItEnds": "Para terminar um incidente, introduza um PIN normal num painel de parede ou teclado, mesmo que o alarme já mostre Desarmado.",
        "open": "Configuração guiada",
        "stepOf": "Passo {{step}} de {{total}}: {{title}}",
        "stepStart": "Como começa",
        "stepAction": "O que faz",
        "stepWho": "Quem é avisado",
        "stepTest": "Teste seguro",
        "testHelp": "Isto envia um aviso de teste para estes telemóveis. Sem sirene, sem alarme e sem incidente.",
        "testSend": "Enviar teste",
        "checkReceipts": "Ver receções",
        "sent": "Enviado",
        "received": "Recebido",
        "unknown": "Não confirmado",
        "failed": "Não recebido",
        "cooldown": "Aguarde alguns segundos e tente novamente.",
        "testFailed": "Não foi possível enviar o teste."
      }
    },
    "setupWizard": {
      "title": "Configuração guiada do alarme",
      "description": "Configure utilizadores, zonas, modos, destinos de notificação, telemóveis da RUBISE App, SOS, Dispositivos/câmaras e um mapa de sensores — com os separadores completos a um clique de distância.",
      "loading": "A carregar o estado da configuração...",
      "exit": "Fechar",
      "back": "Voltar",
      "next": "Seguinte",
      "skip": "Saltar por agora",
      "finish": "Concluir a revisão da configuração",
      "notCompleted": "O assistente de configuração ainda não foi concluído.",
      "lastCompleted": "Última conclusão: {{time}}",
      "stepProgress": "Passo {{current}} de {{total}}",
      "testResult": "{{status}} às {{time}}",
      "overviewPrompt": {
        "title": "Concluir a configuração guiada do alarme",
        "description": "Um assistente curto verifica utilizadores, zonas, modos de armar, notificações, telemóveis da RUBISE App, SOS / Coação, histórico, Dispositivos/câmaras e como são adicionados os sensores.",
        "start": "Iniciar a configuração guiada",
        "dismiss": "Dispensar"
      },
      "status": {
        "ready": "Pronto",
        "warning": "Requer revisão",
        "missing": "Em falta",
        "optional": "Opcional",
        "skipped": "Ignorado"
      },
      "overall": {
        "ready": {
          "title": "A configuração parece pronta",
          "description": "As verificações obrigatórias da configuração do alarme foram aprovadas. Os itens opcionais ainda podem ser aperfeiçoados mais tarde."
        },
        "warning": {
          "title": "A configuração é utilizável, com itens para rever",
          "description": "Não falta nenhum item obrigatório, mas uma ou mais áreas devem ser testadas ou revistas antes de contar com o sistema."
        },
        "missing": {
          "title": "A configuração ainda precisa de itens obrigatórios",
          "description": "Conclua os itens em falta antes de contar com o RUBISE Home Alarm para proteção."
        }
      },
      "steps": {
        "users": {
          "short": "Utilizadores",
          "title": "Utilizadores e PIN",
          "description": "Garanta que pelo menos um administrador ativado consegue gerir e recuperar o alarme.",
          "helper": "Crie um utilizador administrador com um PIN ou uma credencial suportada. Os valores de PIN são escritos através das mesmas APIs seguras de utilizadores do separador Utilizadores."
        },
        "zones": {
          "short": "Zonas",
          "title": "Zonas do alarme",
          "description": "Crie as áreas normais do alarme a que os sensores pertencem.",
          "helper": "Use zonas para uma cobertura de alarme real. As áreas só de alerta e só de SOS permanecem separadas do disparo normal do alarme."
        },
        "sensors": {
          "short": "Sensores",
          "title": "Sensores",
          "description": "Reveja os sensores geridos e atribua os sensores ativados às zonas normais do alarme.",
          "helper": "Os sensores são configurados no separador Sensores completo, para que o emparelhamento, as associações e as filas de revisão permaneçam visíveis."
        },
        "modes": {
          "short": "Modos",
          "title": "Modos de armar",
          "description": "Confirme que Armar (casa) ou Armar (ausente) protege pelo menos uma zona normal.",
          "helper": "Reveja que zonas participam em cada modo de armar. O assistente apenas verifica a prontidão; não arma o alarme."
        },
        "notifications": {
          "short": "Destinos",
          "title": "Destinos de notificação",
          "description": "Configure pelo menos um dispositivo ou grupo de notificação ativado (serviços notify do Home Assistant, HTML5 ou outros destinos).",
          "helper": "Use este passo para serviços notify genéricos e grupos. Os telemóveis da RUBISE App são configurados no passo seguinte, em Dispositivos."
        },
        "notification_test": {
          "short": "Testar notif.",
          "title": "Teste de envio de notificações",
          "description": "Envie uma notificação de teste de configuração, segura, para confirmar que o envio funciona.",
          "helper": "Isto envia apenas uma mensagem de teste. Não aciona o alarme, o SOS / Coação, os Alertas de sensores nem as receitas."
        },
        "history_card": {
          "short": "Histórico/cartão",
          "title": "Histórico e Cartão de alarme inteligente",
          "description": "Confirme que tem uma superfície de controlo clara para o dia a dia e uma forma de rever o histórico.",
          "helper": "O Resumo é um painel de estado. O Cartão de alarme inteligente é a superfície de controlo e o Histórico é o registo detalhado de eventos."
        },
        "review": {
          "short": "Revisão",
          "title": "Revisão de prontidão",
          "description": "Reveja o resumo da configuração e conclua o assistente.",
          "helper": "Concluir o assistente guarda um instantâneo de prontidão para a interface. Não altera o estado nem o comportamento do alarme."
        },
        "welcome": {
          "short": "Boas-vindas",
          "title": "Boas-vindas",
          "description": "Comece pelo essencial e mantenha a configuração avançada a um clique de distância.",
          "helper": "Use este assistente para a configuração inicial. Abra os separadores completos sempre que precisar de ajustes detalhados."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Coação",
          "description": "Reveja os PIN de emergência, a coação silenciosa, o comportamento de pânico e os destinos de notificação.",
          "helper": "O SOS / Coação é opcional, mas o comportamento de emergência deve ser deliberado antes de alguém contar com ele."
        },
        "mobile": {
          "short": "Telemóveis",
          "title": "RUBISE App / telemóveis",
          "description": "Registe telemóveis Companion para que passem a ser destinos de notificação e possam mais tarde desbloquear ações seguras no telemóvel.",
          "helper": "Os telemóveis são registados em Dispositivos → Dispositivos de notificação. Este passo não configura o App Check na nuvem."
        },
        "devices": {
          "short": "Dispositivos",
          "title": "Dispositivos e câmaras",
          "description": "Use o centro de Dispositivos para telemóveis, câmaras, ações do alarme, origens de eventos e ferramentas de ciclo de vida.",
          "helper": "As câmaras registadas aqui criam Sensores de câmara geridos, que atribui depois em Sensores ou Zonas."
        },
        "sensors_guide": {
          "short": "Mapa de sensores",
          "title": "Como os sensores entram no RUBISE",
          "description": "Os sensores vivem no separador Sensores. O RF Bridge, o Gestor MQTT, o Gestor ESPHome e as Câmaras alimentam esse registo de formas diferentes.",
          "helper": "Este passo explica o mapa. Não emparelha hardware nem edita registos de sensores."
        }
      },
      "actions": {
        "openUsers": "Abrir os Utilizadores",
        "openZones": "Abrir as Zonas",
        "openSensors": "Abrir os Sensores",
        "openRfBridge": "Abrir o RF Bridge",
        "openModes": "Abrir os Modos",
        "openNotifications": "Abrir as Notificações",
        "sendTestNotification": "Enviar notificação de teste",
        "openRecipes": "Abrir as Receitas",
        "openAlarmCard": "Abrir o Cartão de alarme",
        "openHistory": "Abrir o Histórico",
        "openOverview": "Abrir o Resumo",
        "openDevices": "Abrir os Dispositivos",
        "saveUser": "Guardar utilizador",
        "updateUser": "Atualizar utilizador",
        "saveZone": "Guardar zona",
        "saveMode": "Guardar modo",
        "saveNotifyTarget": "Guardar destino",
        "saveNotificationGroup": "Guardar grupo",
        "saveHistoryCard": "Guardar definições do histórico e do cartão",
        "openSos": "Abrir o SOS / Coação",
        "saveSos": "Guardar noções básicas de SOS / Coação",
        "openTab": "Abrir separador",
        "markReviewed": "Marcar como revisto",
        "openMqttManager": "Abrir o Gestor MQTT",
        "openEsphomeManager": "Abrir o Gestor ESPHome",
        "openMobileDevices": "Abrir os Dispositivos (telemóveis)",
        "openCameras": "Abrir as Câmaras",
        "openAlarmActions": "Abrir as Ações do alarme"
      },
      "fields": {
        "testTarget": "Testar destino",
        "severity": "Gravidade do teste",
        "userToEdit": "Utilizador a editar",
        "createNewUser": "Criar novo utilizador",
        "userName": "Nome do utilizador",
        "role": "Função",
        "userEnabled": "Utilizador ativado",
        "pin": "PIN",
        "confirmPin": "Confirmar PIN",
        "adminPin": "PIN de administrador",
        "zoneToEdit": "Zona a editar",
        "createNewZone": "Criar nova zona",
        "zoneName": "Nome da zona",
        "zoneSensors": "Sensores desta zona",
        "sensorToEdit": "Sensor a editar",
        "createNewSensor": "Criar novo sensor",
        "sensorSource": "Origem do sensor",
        "sensorId": "ID do sensor",
        "sensorIdHelper": "Use um ID estável em minúsculas, como entry_door.",
        "sensorName": "Nome do sensor",
        "sensorType": "Tipo de sensor",
        "zone": "Zona",
        "noZone": "Ainda sem zona",
        "recommendedHaSensor": "Sensor do Home Assistant recomendado",
        "chooseHaSensor": "Escolher sensor do Home Assistant",
        "entityId": "ID da entidade",
        "mqttTopic": "Tópico MQTT",
        "mqttTopicHelper": "Use o tópico por sensor que publica o estado deste sensor.",
        "sensorEnabled": "Sensor ativado",
        "armMode": "Modo de armar",
        "modeLabel": "Nome do modo",
        "triggerType": "Tipo de disparo",
        "exitDelay": "Atraso de saída",
        "entryDelay": "Atraso de entrada",
        "modeEnabled": "Modo ativado",
        "activeZones": "Zonas ativas",
        "notificationsEnabled": "Notificações ativadas",
        "notifyService": "Serviço notify",
        "notifyServiceHelper": "Exemplo: notify.mobile_app_pixel_9",
        "notifyName": "Nome do destino",
        "notificationLanguage": "Idioma das notificações",
        "targetEnabled": "Destino ativado",
        "groupName": "Nome do grupo",
        "actionType": "Tipo de ação",
        "actionName": "Nome do destino da ação",
        "actionEntityId": "ID da entidade da ação",
        "eventType": "Tipo de evento",
        "eventDataJson": "JSON dos dados do evento",
        "actionTarget": "Destino da ação",
        "testAction": "Testar ação",
        "historyPanel": "Ativar o painel do Histórico",
        "cardResourceUrl": "URL do recurso do Cartão de alarme inteligente",
        "sosEnabled": "Ativar SOS / Coação",
        "defaultDuressBehavior": "Comportamento de Coação predefinido",
        "defaultSosBehavior": "Comportamento de SOS predefinido"
      },
      "empty": {
        "noNotificationTargets": "Nenhum destino de notificação ativado",
        "noneYet": "Ainda nenhum",
        "noSensors": "Ainda não há sensores geridos",
        "noZones": "Ainda não há zonas normais",
        "noActionTargets": "Ainda não há destinos de ação"
      },
      "errors": {
        "loadFailed": "Falha ao carregar o estado da configuração guiada.",
        "saveFailed": "Falha ao guardar o progresso da configuração guiada.",
        "testFailed": "Falha ao enviar o teste de configuração.",
        "nameRequired": "O nome é obrigatório.",
        "pinRequired": "O PIN é obrigatório.",
        "pinMismatch": "Os valores de PIN não coincidem.",
        "adminPinRequired": "O PIN de administrador é obrigatório.",
        "userRequired": "Escolha primeiro um utilizador.",
        "zoneNameRequired": "O nome da zona é obrigatório.",
        "sensorIdRequired": "O ID do sensor é obrigatório.",
        "sensorIdFormat": "O ID do sensor pode usar letras, números, sublinhados e hífenes.",
        "sensorNameRequired": "O nome do sensor é obrigatório.",
        "entityRequired": "O ID da entidade é obrigatório.",
        "topicRequired": "O tópico MQTT é obrigatório.",
        "notifyServiceRequired": "O serviço notify é obrigatório.",
        "groupNameRequired": "O nome do grupo é obrigatório.",
        "eventTypeRequired": "O tipo de evento é obrigatório.",
        "jsonRequired": "Os dados do evento têm de ser JSON válido. Use {} se não forem necessários dados.",
        "actionTargetRequired": "Escolha primeiro um destino de ação."
      },
      "metrics": {
        "users": "Utilizadores",
        "admins": "Administradores",
        "admin_credentials": "Credenciais de administrador",
        "normal_zones": "Zonas normais",
        "managed": "Geridos",
        "enabled": "Ativados",
        "assigned_enabled": "Atribuídos ativados",
        "unassigned_enabled": "Não atribuídos ativados",
        "rf_bridge_paired": "RF emparelhados",
        "armed_home_sensors": "Sensores de Armar (casa)",
        "armed_away_sensors": "Sensores de Armar (ausente)",
        "notifications_enabled": "Notificações ativadas",
        "enabled_devices": "Dispositivos ativados",
        "groups": "Grupos",
        "unavailable": "Indisponíveis",
        "ok": "Resultado",
        "target_type": "Tipo de destino",
        "target_id": "Destino",
        "sent_devices": "Dispositivos com envio",
        "tested_at": "Testado às",
        "alarm_reactions": "Reações do alarme",
        "action_targets": "Destinos de ação",
        "last_test": "Último teste",
        "history_enabled": "Histórico ativado",
        "smart_card_ready": "Cartão inteligente pronto",
        "skipped": "Ignorado",
        "execution": "Execução",
        "message": "Mensagem",
        "enabled_modes": "Modos ativados",
        "armed_home_zones": "Zonas de Armar (casa)",
        "armed_away_zones": "Zonas de Armar (ausente)",
        "sos_enabled": "SOS ativado",
        "duress_pin_enabled": "PIN de Coação",
        "sos_pin_enabled": "PIN de SOS",
        "companion_devices": "Telemóveis Companion",
        "pending_registrations": "Registos pendentes",
        "active_registrations": "Registos ativos",
        "managed_cameras": "Câmaras geridas",
        "cameras": "Câmaras",
        "devices_reviewed": "Dispositivos revistos",
        "enabled_managed": "Sensores ativados"
      },
      "readiness": {
        "ready": "A configuração atual passa esta verificação.",
        "warning": "Esta área é utilizável, mas deve ser revista ou testada.",
        "missing": "Esta área obrigatória ainda precisa de configuração antes de contar com o alarme.",
        "optional": "Este passo é opcional para configurações só de notificações ou manuais.",
        "skipped": "Escolheu saltar este passo por agora."
      },
      "saved": "Guardado. A Configuração guiada atualizou as verificações de prontidão.",
      "welcome": {
        "title": "Configure o RUBISE Home Alarm sem sair do assistente",
        "description": "Este assistente cria os utilizadores, zonas, modos e destinos de notificação essenciais, o percurso dos telemóveis da RUBISE App, a revisão de SOS / Coação, as definições do histórico, as indicações de Dispositivos/câmaras e uma orientação sobre sensores, usados pelo resto do painel.",
        "principle": "O assistente escreve na mesma configuração dos separadores normais. Guarda em separado apenas o progresso da configuração."
      },
      "lists": {
        "users": "Utilizadores",
        "zones": "Zonas",
        "sensors": "Sensores",
        "notificationTargets": "Destinos de notificação",
        "actionTargets": "Destinos de ação",
        "credentials": "Metadados de nova associação de credenciais",
        "companionTargets": "Destinos Companion da RUBISE App",
        "cameras": "Câmaras geridas"
      },
      "direct": {
        "users": {
          "title": "Criar ou editar um utilizador",
          "enabledHelp": "Os utilizadores desativados permanecem guardados, mas não podem operar o alarme.",
          "adminPinHelp": "Necessário quando as definições protegidas existentes exigem confirmação de administrador.",
          "firstAdminHelp": "Ainda não existe nenhum administrador RUBISE, por isso pode criar o primeiro administrador sem um PIN de administrador existente. Os perfis de administrador podem alterar todas as definições e abrir a configuração a partir da aplicação. Para o uso diário, atribua um perfil de Utilizador."
        },
        "zones": {
          "title": "Criar ou editar uma zona normal do alarme",
          "templates": {
            "entrance": "Entrada",
            "garage": "Garagem",
            "interior": "Interior",
            "outdoor": "Exterior",
            "perimeter": "Perímetro"
          }
        },
        "sensors": {
          "title": "Criar ou editar um sensor gerido",
          "enabledHelp": "Os sensores desativados permanecem guardados, mas não participam nos modos de armar.",
          "rfHelp": "O emparelhamento RF é tratado no separador RF Bridge, para que os detalhes do emparelhamento não se percam durante a revisão."
        },
        "modes": {
          "title": "Configurar um modo de armar normal",
          "enabledHelp": "Os modos desativados permanecem guardados, mas não ficam disponíveis como ações normais de armar.",
          "advancedTitle": "Cobertura do modo",
          "advancedHelp": "Selecione que zonas este modo protege. Os atrasos de entrada e de saída usam segundos."
        },
        "notifications": {
          "explanation": "Crie um destino ou grupo de notificação ativado para que os eventos do alarme cheguem às pessoas.",
          "enabledHelp": "Desativar as notificações mantém os destinos guardados, mas interrompe o envio normal.",
          "targetTitle": "Adicionar um serviço notify ou destino genérico",
          "targetEnabledHelp": "Os destinos desativados permanecem guardados, mas não são usados para envio.",
          "groupTitle": "Adicionar um grupo de notificação",
          "groupsExisting": "Os grupos existentes estão listados em Notificações > Grupos.",
          "groupsEmpty": "Ainda não há grupos de notificação configurados."
        },
        "actions": {
          "title": "Adicionar um destino de ação seguro",
          "entityHelp": "Use uma entidade controlável do Home Assistant, como light.hall, switch.siren, scene.night ou script.alert."
        },
        "history": {
          "explanation": "Ative o Histórico e garanta que o recurso do Cartão de alarme inteligente está disponível para os painéis de controlo.",
          "historyHelp": "O Histórico guarda o registo detalhado de eventos usado para revisão e resolução de problemas.",
          "cardHelp": "Use o URL do recurso do Cartão de alarme inteligente instalado, a menos que aloje o cartão noutro local."
        },
        "mobile": {
          "explanation": "A RUBISE App regista-se em Dispositivos → Dispositivos de notificação. Depois de associado, o telemóvel passa a ser um destino de notificação e pode mais tarde desbloquear ações seguras no telemóvel, após as verificações de prontidão da configuração.",
          "statusTitle": "Estado do registo de telemóveis",
          "empty": "Ainda não há destinos de notificação Companion da RUBISE App associados.",
          "pendingHelp": "{{count}} registos pendentes aguardam a configuração por um administrador em Dispositivos.",
          "pendingHelp_one": "{{count}} registo pendente aguarda a configuração por um administrador em Dispositivos.",
          "helper": "Se necessário, permita o registo de telemóveis pessoais no utilizador e depois conclua o registo pendente em Dispositivos → Dispositivos de notificação."
        },
        "devices": {
          "explanation": "Os Dispositivos são o centro dos telemóveis, câmaras, ações do alarme, origens de eventos e ferramentas de ciclo de vida. O registo mais pesado fica nesse separador.",
          "hubTitle": "Centro de Dispositivos",
          "hubBody": "Use os Dispositivos de notificação para os telemóveis da RUBISE App, as Câmaras para as origens de deteção, as Ações do alarme para sirenes/luzes/scripts e as Origens de eventos para entradas personalizadas.",
          "camerasTitle": "Câmaras",
          "camerasBody": "Registe câmaras do Home Assistant ou ONVIF, ative os canais de deteção (por exemplo, Pessoa) e depois atribua os Sensores de câmara resultantes em Sensores ou Zonas.",
          "camerasEmpty": "Ainda não há câmaras geridas."
        },
        "sensorsGuide": {
          "title": "Adicione os seus sensores",
          "description": "O alarme só reage aos sensores que adicionar. Escolha de onde vêm os seus.",
          "pathsTitle": "De onde vêm os sensores",
          "assignReminder": "Depois de os sensores existirem, atribua-os a zonas e confirme que Armar (casa) / Armar (ausente) cobre essas zonas.",
          "paths": {
            "sensors": {
              "title": "Separador Sensores",
              "body": "Adicione sensores binários e outras entidades do Home Assistant, reveja os candidatos não geridos e edite os detalhes dos sensores geridos."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Emparelhe aqui os sensores RF. Os dispositivos emparelhados aparecem como sensores RF geridos no separador Sensores."
            },
            "mqtt_manager": {
              "title": "Gestor MQTT",
              "body": "Ative as associações MQTT e a deteção. Os tópicos associados tornam-se sensores MQTT geridos."
            },
            "esphome_manager": {
              "title": "Gestor ESPHome",
              "body": "Crie e gira teclados, painéis e leitores de credenciais. Este percurso é mais de hardware/controlo do que de sensores de porta/janela."
            },
            "cameras": {
              "title": "Dispositivos → Câmaras",
              "body": "Os canais de deteção das câmaras criam Sensores de câmara geridos, que podem disparar ou alertar quando atribuídos."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Sensor manual/personalizado",
        "mqtt": "Tópico de estado MQTT",
        "ha_entity": "Sensor binário do Home Assistant"
      },
      "actionTypes": {
        "light": "Luz",
        "switch": "Interruptor",
        "siren": "Sirene",
        "scene": "Cena",
        "script": "Script",
        "helper": "Auxiliar",
        "custom_event": "Evento personalizado"
      },
      "testActions": {
        "turnOn": "Ligar",
        "turnOff": "Desligar",
        "toggle": "Alternar"
      },
      "sos": {
        "explanation": "O SOS / Coação trata sinais exclusivamente de emergência. A coação destina-se a situações de desarme forçado encoberto; o SOS destina-se a fluxos explícitos de pânico ou de pedido de ajuda imediato.",
        "enabledHelp": "Permite que PIN de emergência, origens configuradas, gestos no cartão e painéis de hardware criem incidentes SOS / Coação.",
        "duressPinHelp": "PIN de Coação predefinido: {{pin}}. Use quando alguém o estiver a obrigar a desarmar; os contactos de confiança podem ser notificados em silêncio.",
        "sosPinHelp": "PIN de SOS predefinido: {{pin}}. Use para ativação explícita de emergência, pânico sonoro, registo só de incidente ou disparo do alarme, conforme o comportamento.",
        "defaultPinWarning": "Os PIN de emergência predefinidos são fáceis de adivinhar. Altere ambos os PIN antes de contar com o modo SOS / Coação ou permita explicitamente as predefinições para testes.",
        "adminPinHelp": "Necessário porque as definições de SOS / Coação são sensíveis para a segurança.",
        "behaviorGuide": "Guia de comportamento",
        "targetsConfigured": "O SOS / Coação tem {{groups}} grupos de notificação e {{devices}} dispositivos diretos selecionados.",
        "inheritsNotificationTargets": "Ainda não há destinos dedicados de SOS / Coação selecionados. Pode continuar a usar as definições de envio de notificações existentes; estão disponíveis {{count}} destinos de notificação ativados.",
        "inheritsNotificationTargets_one": "Ainda não há destinos dedicados de SOS / Coação selecionados. Pode continuar a usar as definições de envio de notificações existentes; está disponível {{count}} destino de notificação ativado.",
        "noNotificationTargets": "Ainda não há destinos de notificação ativados configurados. Adicione um destino de notificação antes de contar com os alertas de SOS / Coação."
      },
      "review": {
        "coreTitle": "Resumo da configuração principal",
        "optionalTitle": "Áreas avançadas opcionais",
        "optionalDescription": "Estes separadores são úteis, mas não são necessários para concluir a configuração inicial. Abra-os quando a sua configuração precisar de ajustes mais profundos.",
        "tabGuideTitle": "O que faz cada separador",
        "tabGuideDescription": "Use este mapa rápido quando precisar de saber onde fica uma definição.",
        "status": {
          "configured": "Configurado",
          "reviewed": "Revisto",
          "notReviewed": "Não revisto",
          "available": "Disponível",
          "disabled": "Desativado"
        },
        "optionalDetails": {
          "configured": "Existe configuração nesta área.",
          "notConfigured": "Ainda não foi encontrada configuração; reveja apenas se precisar desta funcionalidade.",
          "available": "Disponível para configuração posterior.",
          "disabled": "A funcionalidade está desativada ou indisponível."
        },
        "tabs": {
          "overview": {
            "title": "Resumo",
            "description": "Painel de estado, resumo de prontidão, itens de atenção, atividade recente e atalhos."
          },
          "users": {
            "title": "Utilizadores",
            "description": "Pessoas, PIN de administrador, credenciais, bloqueio por PIN e acesso às contas."
          },
          "modes": {
            "title": "Modos",
            "description": "Armar (casa), Armar (ausente), Noite, Férias, atrasos e participação das zonas."
          },
          "zones": {
            "title": "Zonas",
            "description": "Áreas do alarme com nome, como entrada, perímetro, interior, garagem ou exterior."
          },
          "sensors": {
            "title": "Sensores",
            "description": "Registo de sensores de alarme geridos. As entidades HA podem ser adicionadas aqui; RF, MQTT, ESPHome e Câmaras alimentam esta lista."
          },
          "sensor_alerts": {
            "title": "Alertas de sensores",
            "description": "Regras só de alerta que notificam sem alterar o estado principal do alarme."
          },
          "sos": {
            "title": "SOS / Coação",
            "description": "Coação silenciosa, comportamento de pânico, PIN de emergência, origens, incidentes e testes."
          },
          "notifications": {
            "title": "Notificações",
            "description": "Dispositivos de notificação, grupos, regras, escalonamento, lembretes e modelos de mensagem."
          },
          "recipes": {
            "title": "Receitas",
            "description": "Reações do alarme, ações agendadas, horários de férias e atalhos do agendador do alarme."
          },
          "devices": {
            "title": "Dispositivos",
            "description": "Dispositivos de notificação (telemóveis da RUBISE App), Câmaras, Sensores de alarme, Ações do alarme, Origens de eventos e ferramentas de ciclo de vida."
          },
          "mqtt_manager": {
            "title": "Gestor MQTT",
            "description": "Publicação MQTT opcional, comandos, deteção e sensores acionados por MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Emparelhamento RF integrado, reconhecimento de sensores, filas de revisão, diagnóstico e importação/exportação."
          },
          "esphome_manager": {
            "title": "Gestor ESPHome",
            "description": "Painéis de alarme ESPHome gerados, intenções de teclado, painéis e estado dos dispositivos."
          },
          "alarm_card": {
            "title": "Cartão de alarme",
            "description": "Configuração do Cartão de alarme inteligente, recursos, comportamento no painel de controlo e opções visuais do cartão."
          },
          "system": {
            "title": "Sistema",
            "description": "Configuração global, cópia de segurança/restauro, registo de auditoria, configuração guiada e ferramentas de manutenção."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Ativado",
        "disabled": "Desativado",
        "passwordSet": "PIN de administrador ou palavra-passe de configuração",
        "adminPinOnly": "Apenas PIN de administrador"
      },
      "dialog": {
        "title": "Autorizar alteração de configuração",
        "description": "O Bloqueio da configuração está ativado. Introduza um PIN de administrador ou a palavra-passe do Bloqueio da configuração para aplicar esta alteração.",
        "placeholder": "PIN de administrador ou palavra-passe do Bloqueio da configuração",
        "authorize": "Autorizar alteração",
        "invalidSecret": "Esse PIN de administrador ou palavra-passe do Bloqueio da configuração não foi aceite.",
        "lockedOut": "As alterações de configuração ficam bloqueadas durante {{seconds}} segundos após tentativas falhadas."
      },
      "system": {
        "title": "Bloqueio da configuração",
        "heading": "Exigir autorização para cada alteração de configuração",
        "description": "Quando ativado, o painel continua visível, mas cada gravação, eliminação, aprovação de emparelhamento, importação, reposição ou alteração de configuração exige um PIN de administrador ou a palavra-passe do Bloqueio da configuração. Isto não desbloqueia uma sessão.",
        "passwordStatus": "Método de autorização",
        "lastAuthorized": "Última alteração autorizada",
        "lockoutUntil": "As alterações de configuração ficam bloqueadas até {{time}} após tentativas de autorização falhadas.",
        "noAuthorizer": "Crie um PIN de administrador ativado ou defina uma palavra-passe do Bloqueio da configuração antes de ativar.",
        "enable": "Ativar Bloqueio da configuração",
        "disable": "Desativar Bloqueio da configuração",
        "setPassword": "Definir palavra-passe de configuração",
        "changePassword": "Alterar palavra-passe de configuração",
        "adminPin": "PIN de administrador",
        "password": "Palavra-passe de configuração",
        "confirmPassword": "Confirmar palavra-passe",
        "editor": {
          "enable": "Introduza um PIN de administrador. Também pode definir uma palavra-passe do Bloqueio da configuração para alterações futuras.",
          "disable": "Introduza um PIN de administrador para desativar o Bloqueio da configuração. A palavra-passe de configuração opcional, sozinha, não o pode desativar.",
          "change_password": "Introduza um PIN de administrador e defina uma nova palavra-passe do Bloqueio da configuração. Deixe a palavra-passe em branco para usar apenas o PIN de administrador."
        },
        "errors": {
          "adminPinRequired": "Introduza um PIN de administrador.",
          "passwordMismatch": "A confirmação da palavra-passe não coincide."
        }
      },
      "lockNow": "Bloquear agora",
      "applyMine": "Aplicar o meu",
      "useCurrent": "Usar o atual",
      "editHistory": "Alterações recentes",
      "editingUntil": "Edição desbloqueada até {{time}}",
      "runtimeDegraded": "Guardado; a aplicação em execução falhou.",
      "auditPending": "Alteração confirmada; o registo da atividade aguarda recuperação. Não repita a operação.",
      "setupCodeUnavailable": "A reposição já foi confirmada. O respetivo código de configuração não pode voltar a ser apresentado; inicie uma nova reposição, se necessário.",
      "saving": "A guardar..."
    },
    "backup": {
      "title": "Cópia de segurança / Restauro",
      "heading": "Assistente de cópia de segurança / restauro",
      "description": "Exporte uma cópia de segurança segura do RUBISE Home Alarm, valide uma cópia importada, compare-a com este sistema e restaure deliberadamente secções selecionadas.",
      "safety": {
        "title": "Segurança",
        "summary": "Os segredos são excluídos por omissão. O restauro exige a autorização do Bloqueio da configuração quando este está ativado.",
        "blocked": "Bloqueado: {{blockers}}.",
        "ready": "Pronto: os fluxos de trabalho do alarme e de segurança estão inativos."
      },
      "actions": {
        "createBackup": "Criar cópia de segurança",
        "importBackup": "Importar / comparar cópia de segurança",
        "download": "Transferir cópia de segurança",
        "validate": "Validar cópia de segurança",
        "compare": "Comparar com a configuração atual",
        "previewRestore": "Pré-visualizar restauro",
        "applyRestore": "Aplicar restauro"
      },
      "export": {
        "scope": "Âmbito",
        "customSectionsHelp": "Escolha exatamente que secções de configuração incluir.",
        "name": "Nome",
        "note": "Nota opcional",
        "namePlaceholder": "Antes de uma grande alteração de configuração",
        "notePlaceholder": "Descreva porque foi criada esta cópia de segurança"
      },
      "exportScope": {
        "full": "Cópia completa",
        "core": "Configuração principal do alarme",
        "rfBridge": "Apenas RF Bridge",
        "notifications": "Notificações",
        "recipes": "Receitas",
        "sosDuress": "SOS / Coação",
        "esphomeManager": "Gestor ESPHome",
        "mqtt": "MQTT",
        "ui": "Painel e interface do cartão",
        "custom": "Secções personalizadas",
        "auditLog": "Registo de auditoria da configuração"
      },
      "exportScopeDescriptions": {
        "full": "Inclui todas as secções de configuração suportadas, com os segredos sensíveis removidos.",
        "core": "Utilizadores, metadados de nova associação de credenciais, zonas, modos e sensores geridos.",
        "rfBridge": "Sensores RF emparelhados, metadados de emparelhamento e definições do RF Bridge.",
        "notifications": "Dispositivos de notificação, grupos, regras, Alertas de sensores e modelos de mensagem.",
        "recipes": "Reações do alarme, horários, destinos de ação e disparadores de armar inteligente.",
        "sosDuress": "Definições e origens de SOS / Coação.",
        "esphomeManager": "Configuração do Gestor ESPHome e do gerador.",
        "mqtt": "Configuração da ponte MQTT sem segredos.",
        "ui": "Cartão de alarme, painel de histórico, idioma, relógio e definições de interface de compatibilidade.",
        "custom": "Apenas as secções selecionadas abaixo.",
        "auditLog": "Entradas arquivadas do registo de auditoria da configuração. Não é incluído nas cópias de segurança normais, a menos que seja selecionado."
      },
      "sections": {
        "users": "Utilizadores",
        "zones": "Zonas",
        "modes": "Modos",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "notificationTemplates": "Modelos de notificação",
        "recipes": "Receitas",
        "smartArmTriggers": "Disparadores de armar inteligente",
        "sosDuress": "SOS / Coação",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gestor ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Cartão de alarme",
        "history": "Histórico",
        "system": "Sistema",
        "auditLog": "Registo de auditoria da configuração",
        "deviceCapabilities": "Capacidades dos dispositivos",
        "mobileApp": "Metadados da app móvel (requer novo registo)",
        "credentials": "Metadados de nova associação de credenciais",
        "guidedTest": "Executar teste guiado do alarme",
        "escalation": "Escalonamento",
        "resourceLifecycle": "Ciclo de vida dos recursos (itens removidos e restaurados)"
      },
      "options": {
        "includeHistory": "Incluir registos de atividade/histórico",
        "includeSosIncidents": "Incluir registos da interface de incidentes SOS",
        "includeRfEvidence": "Incluir evidências do RF Bridge e revisões de emparelhamento",
        "includeHashedCredentials": "Incluir PIN de utilizador com hash seguro",
        "hashedCredentialsWarning": "Inclua os PIN de utilizador com hash apenas ao mover entre sistemas de confiança. Os PIN em texto simples, as palavras-passe do Bloqueio da configuração, os tokens e as credenciais em bruto nunca são exportados.",
        "secretSafety": "As cópias de segurança portáteis excluem os hashes de PIN, os segredos do Bloqueio da configuração, os hashes de credenciais, os tokens, o estado de execução, os incidentes e os dados de localização. Os metadados das credenciais são restaurados desativados e têm de ser associados de novo.",
        "includeAuditLog": "Incluir o Registo de auditoria da configuração",
        "includeRfDetail": "Acrescenta as revisões de emparelhamento retidas e as rajadas RF.",
        "includeAuditDetail": "Acrescenta a secção ocultada do registo de auditoria da configuração do administrador.",
        "includeSosDetail": "Acrescenta os registos de incidentes retidos depois da filtragem de segredos portáteis.",
        "includeHistoryDetail": "Acrescenta a atividade retida, os incidentes de alarme, os envios de notificações e o histórico de saídas sem coordenadas."
      },
      "import": {
        "file": "Ficheiro de cópia de segurança portátil",
        "fileHelp": "Escolha um arquivo .rubisebackup do RUBISE. O manifesto, as secções, as somas de verificação e os limites de segurança são validados antes da comparação.",
        "pasteJson": "Colar o JSON da cópia de segurança",
        "placeholder": "Cole aqui o JSON da cópia de segurança..."
      },
      "summary": {
        "valid": "O arquivo de cópia de segurança é válido",
        "invalid": "O arquivo de cópia de segurança requer atenção",
        "created": "Criado: {{time}}",
        "warnings": "Avisos",
        "errors": "Erros",
        "counts": {
          "users": "Utilizadores",
          "zones": "Zonas",
          "managedSensors": "Sensores geridos",
          "rfBridgeSensors": "Sensores RF Bridge",
          "notificationDevices": "Dispositivos de notificação",
          "notificationRules": "Regras de notificação",
          "notificationTemplates": "Modelos de notificação",
          "recipes": "Receitas",
          "sosSources": "Origens de SOS",
          "esphomeDevices": "Dispositivos ESPHome",
          "auditEntries": "Entradas de auditoria",
          "registeredActionTargets": "Destinos de ação registados"
        }
      },
      "compare": {
        "ready": "Pré-visualização do restauro pronta",
        "blocked": "A pré-visualização do restauro encontrou conflitos bloqueantes",
        "description": "Reveja as secções alteradas antes de aplicar um restauro.",
        "diff": "{{added}} adicionados · {{changed}} alterados · {{removed}} removidos",
        "status": {
          "missing": "Em falta",
          "unchanged": "Inalterado",
          "changed": "Alterado",
          "added": "Adicionado"
        },
        "revisionBound": "Este plano de restauro está associado à configuração atual e expira após 15 minutos."
      },
      "restore": {
        "title": "Restaurar cópia de segurança",
        "description": "Escolha as secções, pré-visualize as alterações e escreva RESTORE antes de aplicar. O restauro só atualiza a configuração depois desta confirmação explícita.",
        "sectionsHelp": "Selecione as secções a restaurar. Deixe sem marcar as secções de risco se só precisar de parte da cópia de segurança.",
        "confirmationRequired": "Escreva RESTORE antes de aplicar esta cópia de segurança.",
        "mode": {
          "label": "Modo de restauro",
          "selective": "Substituição seletiva",
          "mergeSafe": "Fusão segura",
          "fullReplace": "Substituição total"
        },
        "modeDescriptions": {
          "selective": "Substitui apenas as secções selecionadas da cópia de segurança.",
          "mergeSafe": "Adiciona os itens compatíveis em falta e bloqueia os conflitos conhecidos.",
          "fullReplace": "Substitui as secções selecionadas exatamente como estão guardadas na cópia de segurança."
        },
        "confirm": {
          "label": "Confirmação",
          "placeholder": "Escreva RESTORE",
          "description": "Isto evita restauros acidentais. O comportamento ativo do alarme não é alterado diretamente pelo assistente de cópia de segurança."
        }
      },
      "results": {
        "exportReady": "A transferência da cópia de segurança está pronta.",
        "fileLoaded": "{{name}} carregado.",
        "restoreComplete": "Restauro concluído para {{count}} secções.",
        "restoreComplete_one": "Restauro concluído para {{count}} secção.",
        "restoreCleanupWarning": "Restauro concluído. Algum trabalho de seguimento no armazenamento requer atenção."
      },
      "errors": {
        "requestFailed": "O pedido de cópia de segurança falhou.",
        "exportMissingBackup": "A resposta da exportação não incluía uma cópia de segurança.",
        "fileReadFailed": "Não foi possível ler o ficheiro de cópia de segurança selecionado.",
        "backupJsonRequired": "Escolha ou cole um ficheiro JSON de cópia de segurança.",
        "invalidJson": "O JSON da cópia de segurança é inválido.",
        "noRestoreSections": "Selecione pelo menos uma secção a restaurar.",
        "archiveRequired": "Escolha primeiro um ficheiro .rubisebackup.",
        "archiveTooLarge": "A cópia de segurança selecionada excede o limite de 10 MB.",
        "previewRequired": "Pré-visualize novamente o restauro antes de o aplicar."
      },
      "recovery": {
        "create": "Criar cópia local",
        "title": "Cópias de recuperação locais",
        "restore": "Restaurar cópia selecionada",
        "created": "Cópia de recuperação local criada.",
        "restored": "Cópia de recuperação local restaurada.",
        "empty": "Não há cópias de recuperação locais disponíveis.",
        "createConfirmation": "Escreva CREATE para fazer uma cópia de recuperação local.",
        "restoreConfirmation": "Selecione uma cópia e escreva RESTORE para a recuperar.",
        "confirmation": "Escreva CREATE para uma nova cópia, ou RESTORE para a cópia selecionada",
        "description": "Cópias privadas e exatas da mesma instalação. Nunca saem do Home Assistant e não podem ser transferidas."
      }
    },
    "auditLog": {
      "title": "Registo de auditoria da configuração",
      "heading": "Acompanhar alterações de configuração",
      "description": "Reveja quem alterou as definições do RUBISE Home Alarm, quando aconteceu e que campos mudaram. Os segredos são sempre ocultados.",
      "open": "Abrir registo de auditoria",
      "close": "Fechar registo de auditoria",
      "empty": "Nenhuma entrada de auditoria da configuração corresponde aos filtros atuais.",
      "loaded": "{{count}} entradas de auditoria carregadas.",
      "loaded_one": "{{count}} entrada de auditoria carregada.",
      "exported": "A exportação do registo de auditoria está pronta.",
      "confirmPurge": "Eliminar as entradas de auditoria mais antigas do que o período de retenção selecionado? Esta ação cria uma nova entrada de auditoria.",
      "purged": "{{count}} entradas de auditoria eliminadas.",
      "purged_one": "{{count}} entrada de auditoria eliminada.",
      "filters": {
        "category": "Categoria",
        "actor": "Autor",
        "dateRange": "Intervalo de datas",
        "search": "Pesquisar"
      },
      "actions": {
        "refresh": "Atualizar",
        "export": "Exportar",
        "exportJson": "Exportar JSON",
        "exportCsv": "Exportar CSV",
        "purge": "Eliminar entradas antigas",
        "viewDetails": "Ver detalhes",
        "hideDetails": "Ocultar detalhes"
      },
      "settings": {
        "title": "Definições da auditoria",
        "enabled": "Registo de auditoria ativado",
        "retentionDays": "Período de retenção",
        "maxEntries": "Máximo de entradas",
        "saved": "Definições da auditoria guardadas."
      },
      "retention": {
        "days": "{{days}} dias",
        "forever": "Para sempre"
      },
      "categories": {
        "users": "Utilizadores",
        "modes": "Modos",
        "zones": "Zonas",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "notificationTemplates": "Modelos de notificação",
        "recipes": "Receitas",
        "smartArmTriggers": "Disparadores de armar inteligente",
        "sosDuress": "SOS / Coação",
        "rfBridge": "RF Bridge",
        "esphome": "Gestor ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Cartão de alarme",
        "system": "Sistema",
        "configLock": "Bloqueio da configuração",
        "backupRestore": "Cópia de segurança / Restauro",
        "guidedSetup": "Configuração guiada",
        "history": "Histórico",
        "auditLog": "Registo de auditoria da configuração",
        "deviceCapabilityRegistry": "Registo de capacidades dos dispositivos",
        "guidedTest": "Executar teste guiado do alarme"
      },
      "actor": {
        "system": "Sistema"
      },
      "details": {
        "action": "Ação",
        "method": "Método",
        "noFieldChanges": "Não foram registadas alterações ao nível dos campos para esta entrada."
      },
      "sensitive": {
        "changed": "Alterado",
        "set": "Definido",
        "notSet": "Não definido"
      },
      "summary": {
        "updated": "Configuração atualizada",
        "created": "Configuração criada",
        "deleted": "Configuração eliminada",
        "enabled": "Configuração ativada",
        "disabled": "Configuração desativada",
        "restored": "Configuração restaurada",
        "exported": "Configuração exportada"
      },
      "errors": {
        "loadFailed": "Não foi possível carregar o registo de auditoria.",
        "exportFailed": "Não foi possível exportar o registo de auditoria.",
        "purgeFailed": "Não foi possível limpar o registo de auditoria.",
        "settingsFailed": "Não foi possível guardar as definições da auditoria."
      }
    },
    "deviceCapabilities": {
      "title": "Registo de capacidades dos dispositivos",
      "description": "Reveja as entidades controláveis do Home Assistant, registe destinos de ação de confiança e teste as ações usadas pelas receitas do alarme.",
      "open": "Abrir registo",
      "refresh": "Atualizar capacidades",
      "system": {
        "heading": "Rever destinos de ação",
        "summary": "{{registered}} registados · {{available}} disponíveis · {{untested}} por testar · {{unavailable}} indisponíveis"
      },
      "summary": {
        "availableEntities": "Entidades disponíveis",
        "registeredTargets": "Destinos registados",
        "untestedTargets": "Destinos por testar",
        "unavailableTargets": "Destinos indisponíveis"
      },
      "sections": {
        "registered": "Destinos de ação registados",
        "registeredDescription": "Destinos de confiança que o RUBISE pode oferecer nas Receitas, nos horários e nos editores de reações do alarme.",
        "available": "Entidades controláveis disponíveis",
        "availableDescription": "Entidades do Home Assistant com ações seguras conhecidas. Os domínios desconhecidos ainda podem ser usados através de chamadas de serviço manuais.",
        "manual": "Alternativas manuais",
        "manualDescription": "Registe manualmente uma entidade do Home Assistant ou continue a usar eventos personalizados e chamadas de serviço avançadas."
      },
      "filters": {
        "search": "Pesquisar",
        "domain": "Domínio",
        "area": "Área",
        "availableOnly": "Só disponíveis",
        "registeredOnly": "Só registados"
      },
      "actions": {
        "registerTarget": "Registar destino",
        "editTarget": "Editar destino",
        "deleteTarget": "Eliminar destino",
        "test": "Testar",
        "refresh": "Atualizar"
      },
      "fields": {
        "entity": "Entidade",
        "friendlyName": "Nome amigável",
        "category": "Categoria",
        "preferredAction": "Ação preferida",
        "defaultParameters": "Parâmetros predefinidos",
        "notes": "Notas",
        "lastTested": "Último teste"
      },
      "capabilities": {
        "turnOn": "Ligar",
        "turnOff": "Desligar",
        "toggle": "Alternar",
        "activate": "Ativar",
        "run": "Executar",
        "lock": "Trancar",
        "unlock": "Destrancar",
        "openCover": "Abrir",
        "closeCover": "Fechar",
        "stopCover": "Parar",
        "press": "Premir",
        "volumeSet": "Definir volume",
        "manualService": "Chamada de serviço manual"
      },
      "capabilityDescriptions": {
        "turn_on": "Liga a entidade.",
        "turn_off": "Desliga a entidade.",
        "toggle": "Alterna o estado da entidade.",
        "activate_scene": "Ativa uma cena.",
        "run_script": "Executa um script.",
        "lock": "Tranca uma fechadura.",
        "unlock": "Destranca uma fechadura.",
        "open_cover": "Abre uma cobertura.",
        "close_cover": "Fecha uma cobertura.",
        "stop_cover": "Para o movimento da cobertura.",
        "press_button": "Prime uma entidade de botão.",
        "volume_set": "Define o volume de um leitor multimédia.",
        "manual_service": "Usa uma chamada de serviço avançada do Home Assistant."
      },
      "parameters": {
        "brightness": "Brilho",
        "brightnessPct": "Brilho",
        "transition": "Transição",
        "duration": "Duração",
        "tone": "Tom",
        "volume": "Volume"
      },
      "status": {
        "available": "Disponível",
        "unavailable": "Indisponível",
        "unknown": "Desconhecido"
      },
      "warnings": {
        "entityUnavailable": "Entidade indisponível",
        "entityMissing": "Entidade em falta",
        "unsupportedAction": "Ação não suportada",
        "unknownCapability": "Capacidade desconhecida",
        "untestedTarget": "Destino por testar",
        "securitySensitiveAction": "Ação sensível para a segurança",
        "loudActionRequiresConfirmation": "Ação ruidosa",
        "manualServiceUsed": "Serviço manual"
      },
      "test": {
        "title": "Testar destino de ação",
        "warningSiren": "Isto pode ativar uma sirene ou um dispositivo ruidoso. Continuar?",
        "warningUnlock": "Destrancar é sensível para a segurança e não é recomendado em automatizações do alarme.",
        "confirmRisky": "Esta ação pode ser ruidosa ou sensível para a segurança. Continuar?",
        "testing": "A testar...",
        "success": "Teste bem-sucedido",
        "failed": "Teste falhado"
      }
    },
    "escalation": {
      "title": "Escalonamento",
      "description": "Configure notificações adicionais se um alarme ou incidente SOS continuar por resolver. Os destinos predefinidos são notificados de imediato, como antes; os destinos de escalonamento só são contactados depois do atraso.",
      "enabled": "Ativar escalonamento",
      "delayValue": "atraso de {{seconds}}s",
      "delay": {
        "label": "Escalar após",
        "default": "A predefinição é 600 segundos (10 minutos). O mínimo é 60 segundos."
      },
      "targets": "Destinos de escalonamento",
      "targetsHelp": "Escolha grupos de notificação ou dispositivos individuais adicionais a contactar apenas durante o escalonamento.",
      "targetCount": "{{count}} destinos",
      "targetCount_one": "{{count}} destino",
      "groups": "Grupos de notificação",
      "devices": "Dispositivos individuais",
      "severity": "Gravidade",
      "fireEvent": "Disparar evento do Home Assistant",
      "eventName": "Nome do evento",
      "eventHelp": "As automatizações avançadas podem escutar este evento do Home Assistant.",
      "stopWhenAcknowledged": "Parar quando houver confirmação da receção",
      "alarm": {
        "title": "Escalonamento do alarme",
        "description": "Escale quando o alarme continuar disparado depois do atraso.",
        "flowHelp": "Os destinos normais do alarme são notificados de imediato. Os destinos de escalonamento só são notificados se o alarme continuar ativo depois do atraso."
      },
      "sos": {
        "title": "Escalonamento de SOS / Coação",
        "description": "Escale quando um incidente de SOS ou de coação continuar ativo depois do atraso.",
        "flowHelp": "Os destinos normais de SOS são notificados de imediato. Os destinos de escalonamento só são notificados se o incidente continuar ativo depois do atraso."
      },
      "repeat": {
        "enabled": "Repetir escalonamento",
        "interval": "Repetir a cada",
        "maxRepeats": "Máximo de repetições",
        "maxRepeatsHelp": "0 significa continuar a repetir até o alarme ou o incidente ser resolvido."
      },
      "warning": {
        "title": "Use o escalonamento com cuidado",
        "body": "O escalonamento pode notificar mais pessoas ou acionar automatizações externas se um alarme ou incidente SOS continuar por resolver. Teste o fluxo e garanta que os destinatários compreendem o que a mensagem significa.",
        "silentDuress": "Escalar uma coação silenciosa pode revelar o estado de emergência a mais destinatários ou automatizações. Escale apenas para destinos de confiança.",
        "autoReset": "Estes modos repõem o alarme antes de o atraso terminar, pelo que nunca é escalado: {modes}. Utilize um atraso mais curto ou desative «Reposição automática após o tempo limite» nestes modos."
      },
      "test": {
        "alarmNotification": "Testar notificação de escalonamento do alarme",
        "sosNotification": "Testar notificação de escalonamento de SOS",
        "event": "Disparar evento de escalonamento de teste",
        "success": "Teste de escalonamento enviado.",
        "failed": "O teste de escalonamento falhou."
      },
      "history": {
        "alarmScheduled": "Escalonamento do alarme agendado",
        "alarmCancelled": "Escalonamento do alarme cancelado",
        "alarmSent": "Escalonamento do alarme enviado",
        "sosScheduled": "Escalonamento de SOS agendado",
        "sosCancelled": "Escalonamento de SOS cancelado",
        "sosSent": "Escalonamento de SOS enviado"
      },
      "events": {
        "alarmEscalated": "Alarme escalado",
        "sosEscalated": "SOS escalado"
      },
      "errors": {
        "noTargets": "Escolha destinos de escalonamento ou ative o evento do Home Assistant.",
        "invalidDelay": "O atraso de escalonamento tem de ser de pelo menos 60 segundos.",
        "targetMissing": "Um ou mais destinos de escalonamento já não existem."
      },
      "people": "Pessoas"
    },
    "settingsSave": {
      "saved": "Guardado",
      "unsaved": "{{count}} alterações por guardar",
      "unsaved_one": "{{count}} alteração por guardar",
      "saving": "A guardar...",
      "discard": "Descartar",
      "retry": "Tentar novamente",
      "failed": "Falha ao guardar",
      "failedWithReason": "Falha ao guardar: {{reason}}",
      "configLockRequired": "Desbloqueio necessário",
      "conflict": "As definições foram alteradas noutro local. Atualize e reveja antes de guardar.",
      "partialFailure": "Algumas definições não puderam ser guardadas.",
      "reloaded": "Definições guardadas e atualizadas.",
      "noPendingChanges": "Sem alterações pendentes",
      "discardConfirm": "Descartar {{count}} alterações por guardar?",
      "discardConfirm_one": "Descartar {{count}} alteração por guardar?",
      "leaveConfirm": "Algumas alterações ainda não estão confirmadas como guardadas. Sair mesmo assim?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Atividade e Histórico",
        "description": "Comprime rajadas repetidas de PIR ou de movimento numa única sessão de atividade legível no Resumo, no Histórico e no Cartão de alarme inteligente. O diagnóstico em bruto do RF Bridge e a avaliação do disparo do alarme não são alterados.",
        "enabled": {
          "label": "Comprimir atividade de movimento repetida",
          "description": "Quando ativado, os eventos de movimento repetidos do mesmo sensor são mostrados como uma única sessão curta, em vez de muitas linhas duplicadas."
        },
        "viewMode": {
          "label": "Vista de atividade predefinida",
          "description": "A vista agrupada mantém o histórico normal legível. A vista em bruto continua disponível através da API de atividade com view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sessões agrupadas",
        "raw": "Eventos em bruto"
      },
      "types": {
        "pir": "Movimento PIR",
        "motion": "Movimento",
        "door": "Porta",
        "contact": "Contacto",
        "window": "Janela",
        "generic": "Atividade genérica"
      },
      "typeHelp": {
        "pir": "Ativado por predefinição para rajadas comuns de PIR.",
        "motion": "Ativado por predefinição para eventos do tipo movimento.",
        "door": "Desativado por predefinição para que o histórico de abertura/fecho se mantenha exato.",
        "contact": "Desativado por predefinição para que as transições de contacto se mantenham exatas.",
        "window": "Desativado por predefinição para que o histórico de abertura/fecho das janelas se mantenha exato.",
        "generic": "Desativado por predefinição para atividade desconhecida ou mista."
      },
      "fields": {
        "gapSeconds": "Iniciar nova sessão após",
        "gapSecondsHelp": "Se o mesmo sensor voltar a comunicar passados estes segundos, mostre-o como uma nova linha de atividade.",
        "maxSessionSeconds": "Sessão agrupada máxima",
        "maxSessionSecondsHelp": "O tempo máximo que uma sessão comprimida pode abranger antes de eventos posteriores iniciarem uma nova sessão."
      },
      "sensor": {
        "title": "Agrupamento de atividade",
        "description": "Substitua o agrupamento de atividade apenas para este sensor. O disparo do alarme continua a usar de imediato o primeiro evento.",
        "modes": {
          "default": "Usar a predefinição do sistema",
          "enabled": "Agrupar sempre este sensor",
          "disabled": "Nunca agrupar este sensor"
        }
      },
      "card": {
        "repeatCount": "{{count}} eventos",
        "repeatCount_one": "{{count}} evento"
      },
      "history": {
        "session": "Sessão de atividade",
        "sessionSummary": "{{count}} eventos em bruto ao longo de {{seconds}}s",
        "sessionSummary_one": "{{count}} evento em bruto ao longo de {{seconds}}s",
        "started": "Iniciada",
        "ended": "Terminada"
      },
      "defaults": {
        "title": "Política de agrupamento predefinida",
        "description": "Estes tempos são usados por todos os tipos de atividade definidos para usar a política predefinida."
      },
      "overrides": {
        "title": "Políticas por tipo de sensor",
        "description": "Escolha que tipos de atividade são agrupados. Abra uma linha apenas quando esse tipo precisar de tempos próprios.",
        "effectiveTiming": "intervalo de {{gap}}s · máx. {{max}}s"
      },
      "status": {
        "enabled": "Ativado",
        "disabled": "Desativado",
        "default": "Usa a predefinição",
        "custom": "Tempos próprios"
      },
      "override": {
        "edit": "Editar",
        "close": "Fechar",
        "done": "Concluído",
        "reset": "Repor a predefinição",
        "policy": "Política",
        "defaultDescription": "Este tipo usa a predefinição global: {{gap}}s antes de uma nova sessão e duração máxima da sessão de {{max}}s.",
        "disabledDescription": "Este tipo de atividade permanece exato e não é agrupado.",
        "modes": {
          "default": "Usar predefinição",
          "custom": "Personalizado",
          "disabled": "Desativado"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Ativado",
        "off": "Desativado",
        "action": "? Ajuda",
        "open": {
          "sos": "Abrir SOS / Coação",
          "mqtt_manager": "Abrir o Gestor MQTT",
          "zones": "Abrir Zonas",
          "system": "Abrir Sistema",
          "devices": "Abrir Dispositivos",
          "sensors": "Abrir Sensores",
          "alarm_card": "Abrir o Cartão de alarme",
          "esphome_manager": "Abrir o Gestor ESPHome",
          "notifications": "Abrir Notificações",
          "modes": "Abrir Modos"
        },
        "close": "Fechar a ajuda",
        "contents": "Índice da ajuda",
        "related": "Definições relacionadas",
        "currentSnapshot": "Resumo da configuração atual",
        "readOnly": "Este guia é só de leitura. Abri-lo não submete nem atrasa alterações à configuração."
      },
      "users": {
        "title": "Ajuda dos Utilizadores",
        "snapshot": {
          "lockout": "Bloqueio por PIN",
          "enabled": "Utilizadores ativados",
          "temporary": "Horários de acesso temporário",
          "total": "Utilizadores"
        },
        "sections": {
          "troubleshooting": {
            "title": "Resolução de problemas",
            "bullet1": "PIN rejeitado: confirme o PIN correto do utilizador, a janela temporária e o estado atual do bloqueio.",
            "bullet3": "Impressão digital ou RFID em falta: confirme que o dispositivo ESPHome gerido e o serviço de registo estão disponíveis.",
            "body": "Quando o acesso é negado, verifique por esta ordem a conta, o horário, a função, a credencial, o leitor e o estado de bloqueio.",
            "bullet5": "Acesso inesperado: desative primeiro o utilizador e depois reveja cada credencial e a atividade recente antes de reativar o que quer que seja.",
            "bullet2": "Etiqueta ignorada: confirme que o registo foi concluído, que o alias está ativado e que o leitor configurado recebeu uma leitura não retida.",
            "bullet4": "Ação negada após a identificação: a credencial funcionou, mas a função do utilizador ou a política de ações permitidas não autorizou a ação pedida."
          },
          "testing": {
            "title": "Testar o acesso em segurança",
            "bullet1": "Confirme que o utilizador está ativado e que o estado do acesso temporário é Ativo ou Ilimitado.",
            "bullet4": "Revogue a credencial de teste após a validação, quando não se destina a uso contínuo.",
            "bullet2": "Arme um modo de teste de baixo risco e depois verifique se o utilizador esperado consegue desarmar, quando a sua função o permitir.",
            "bullet3": "Teste uma credencial de cada vez e consulte a atividade do utilizador ou o diagnóstico para ver a identidade resolvida.",
            "warning": "Não teste o comportamento de bloqueio, de coação nem de SOS sem avisar as outras pessoas que possam receber notificações de emergência.",
            "body": "Teste os novos utilizadores e credenciais com o alarme desarmado e com outro método de desarmar controlado por um administrador disponível."
          },
          "roles": {
            "title": "Funções e permissões",
            "bullet2": "Utilizador: armar e desarmar através dos caminhos de controlo aprovados do RUBISE.",
            "body": "As funções Administrador, Utilizador e Convidado têm, de propósito, autoridades diferentes. Os perfis de administrador podem alterar todas as definições e abrir a configuração a partir da aplicação. Para o uso diário, atribua um perfil de Utilizador.",
            "warning": "Escolha a função menos poderosa que ainda suporte a rotina normal da pessoa.",
            "bullet1": "Administrador: armar, desarmar, alterar PIN e configurar as definições de tempo protegidas.",
            "bullet3": "Convidado: só pode armar. Um Convidado não pode desarmar, a menos que a função ou a implementação seja alterada por uma futura política explícita.",
            "example": "Exemplo: um membro do agregado que opera normalmente o alarme usa Utilizador. Um visitante de curta duração que apenas deva proteger a propriedade pode usar Convidado."
          },
          "examples": {
            "title": "Padrões de configuração comuns",
            "bullet3": "Visita curta: função Convidado com uma janela de acesso temporário limitada.",
            "body": "Construa o acesso em torno de pessoas e de responsabilidades, não de dispositivos.",
            "bullet1": "Residente principal: função Utilizador, PIN único e etiqueta ou impressão digital pessoal opcionais.",
            "bullet2": "Responsável pelo sistema: função Administrador com um PIN forte usado apenas para a configuração protegida.",
            "bullet4": "Etiqueta perdida: revogue ou elimine esse alias e depois registe um de substituição, sem alterar o PIN do utilizador.",
            "example": "Quando se perde uma credencial, remova apenas essa credencial, a menos que todo o acesso da pessoa deva cessar."
          },
          "temporary": {
            "title": "Acesso temporário e com validade",
            "bullet2": "É necessária uma hora de fim quando o acesso temporário está ativado.",
            "bullet3": "As notificações opcionais de início, de pré-expiração e de expiração usam o encaminhamento normal de notificações.",
            "bullet1": "As horas são guardadas em segurança e apresentadas com o fuso horário configurado do Home Assistant e o formato de relógio do RUBISE.",
            "example": "Exemplo: crie um Convidado cujo acesso comece antes de uma visita planeada e expire pouco depois. Teste a credencial enquanto a janela estiver ativa.",
            "body": "O acesso temporário acrescenta a um utilizador uma janela de início e de fim, sem criar um motor de alarme separado. Antes da janela, o acesso está agendado; durante ela, as credenciais funcionam normalmente; depois dela, a autorização é negada."
          },
          "overview": {
            "title": "Como funcionam os utilizadores e a autorização",
            "bullet1": "Use um utilizador por pessoa, para que a atividade e as decisões de acesso continuem compreensíveis.",
            "bullet3": "As alterações às definições protegidas dos utilizadores seguem a política existente do Bloqueio da configuração.",
            "bullet2": "Use nomes descritivos, mas nunca coloque um PIN nem um valor de credencial em bruto num nome ou numa etiqueta.",
            "body2": "Desativar um utilizador nega todas as credenciais associadas a esse utilizador. Uma credencial nunca concede mais permissões do que o seu titular tem.",
            "body": "Um utilizador do RUBISE representa uma pessoa ou uma identidade de acesso. A função define que ações do alarme são permitidas, enquanto cada PIN, etiqueta, credencial RFID ou impressão digital prova que utilizador pede a ação."
          },
          "lockout": {
            "title": "Bloqueio por PIN e tentativas falhadas",
            "bullet3": "A rejeição pelo leitor de credenciais é mantida separada da contagem de falhas de PIN.",
            "bullet1": "Uma autenticação por PIN bem-sucedida repõe o estado acumulado de escalonamento do bloqueio.",
            "bullet2": "As definições numéricas em branco ou inválidas são rejeitadas, em vez de substituírem em silêncio os valores guardados.",
            "warning": "Não desative o bloqueio só para facilitar os testes. Use um utilizador de teste dedicado e confirme o PIN guardado.",
            "body": "O bloqueio por PIN abranda as tentativas repetidas de PIN incorreto. Depois do limite de falhas configurado, o RUBISE bloqueia a autenticação por PIN durante a duração inicial; os bloqueios seguintes tornam-se mais longos, com o multiplicador de escalonamento."
          },
          "credentials": {
            "title": "PIN, etiquetas, RFID e impressões digitais",
            "bullet2": "O registo de RFID e de impressões digitais usa o painel ESPHome gerido selecionado, quando suportado.",
            "warning": "Confirme o leitor e o utilizador indicados no painel de registo antes de aceitar uma nova credencial.",
            "bullet1": "O registo de etiquetas exige o leitor esperado e leituras de verificação coincidentes antes da confirmação.",
            "bullet3": "Desativar ou revogar uma credencial não desativa automaticamente o utilizador nem as suas outras credenciais.",
            "bullet4": "Leitores desconhecidos, credenciais desconhecidas e leituras MQTT retidas rejeitadas não contam como tentativas de PIN falhadas.",
            "example": "Exemplo: um utilizador pode ter um PIN para o teclado e um alias de etiqueta para um leitor de parede. Ambos resolvem as mesmas permissões e a mesma identidade de atividade do utilizador.",
            "body": "Um PIN é verificado pelo RUBISE e nunca é mostrado depois de guardado. As etiquetas e as credenciais de equipamento são guardadas como identidades protegidas ou alias mascarados, em vez de valores expostos em bruto."
          }
        },
        "intro": "Compreenda as funções, os PIN, o acesso temporário e as credenciais que identificam as pessoas perante o RUBISE Home Alarm.",
        "safetyNote": "As credenciais autorizam ações do alarme. Desative de imediato uma conta ou credencial quando o acesso deva cessar; não partilhe os PIN de administrador."
      },
      "modes": {
        "title": "Ajuda dos Modos",
        "snapshot": {
          "zones": "Zonas com nome",
          "enabled": "Modos ativados",
          "sensors": "Sensores conhecidos",
          "total": "Modos suportados"
        },
        "sections": {
          "troubleshooting": {
            "title": "Resolução de problemas",
            "bullet3": "Atraso errado: verifique a substituição por zona antes do atraso de entrada do modo.",
            "bullet5": "Nova zona inesperadamente ativa: guarde uma definição de zona explícita em cada modo afetado.",
            "body": "Quando um modo se comporta de forma inesperada, compare as camadas de sensor, zona, exclusão e tempos.",
            "bullet4": "O alarme reiniciou inesperadamente: verifique se o reinício automático do disparo está ativado e a sua duração.",
            "bullet1": "Modo em falta: confirme que está ativado; os modos desativados ocultos também podem ser excluídos pelas definições da interface.",
            "bullet2": "O sensor não disparou: confirme que o sensor está ativado, não é só de alerta, não está excluído e está numa zona ativa."
          },
          "testing": {
            "title": "Testar um modo em segurança",
            "bullet4": "Desarme durante um atraso de entrada e confirme que não se segue nenhum evento Disparado.",
            "bullet1": "Confirme que o modo está ativado e anote os seus atrasos de saída, de entrada e por zona.",
            "warning": "Avise os membros do agregado e desative as ações de sirene quando for necessário um teste silencioso.",
            "body": "Use um percurso controlado, com as notificações e uma credencial de desarmar conhecida disponíveis.",
            "bullet2": "Arme o modo e verifique que a contagem decrescente de A armar termina antes de aparecer o estado protegido.",
            "bullet3": "Ative um sensor de cada zona ativa e confirme o comportamento Pendente ou Disparado esperado.",
            "bullet5": "Reveja o Histórico do alarme e o Histórico de notificações quanto aos eventos separados de atraso de entrada e de disparo."
          },
          "overview": {
            "title": "O que controla um modo de armar",
            "bullet1": "Os modos desativados continuam configurados, mas não podem iniciar uma nova transição de armar.",
            "bullet3": "Um alarme que já está armado tem de ser desarmado antes de se poder selecionar outro modo.",
            "bullet2": "Um atraso de saída de zero arma de imediato; um atraso positivo entra primeiro no estado A armar.",
            "body2": "A chave técnica estável do modo não muda quando personaliza a sua etiqueta, por isso as automatizações e as referências guardadas continuam compatíveis.",
            "body": "Um modo de armar é uma política de proteção guardada. Controla se o modo está disponível, a sua etiqueta, que zonas participam, que sensores ficam excluídos e como se comportam os tempos de saída, de entrada e de disparo."
          },
          "zones": {
            "title": "Zonas e exclusões de sensores",
            "bullet4": "Excluir um sensor prevalece sobre a sua zona ativa nesse modo.",
            "bullet3": "Desativar uma zona impede os seus sensores de disparar esse modo.",
            "bullet2": "Não atribuídos é um grupo de política real para os sensores que não estão numa zona com nome.",
            "bullet1": "Uma zona que ainda não está guardada numa configuração de modo mais antiga é tratada como ativa por defeito.",
            "warning": "Depois de adicionar, mover, renomear ou eliminar zonas, abra cada modo ativado e verifique a pertença às zonas e os atrasos.",
            "body": "As zonas são grupos de proteção amplos. As exclusões de sensores são exceções restritas dentro de um modo. Use as zonas para a estrutura normal e as exclusões apenas para diferenças deliberadas por sensor."
          },
          "examples": {
            "title": "Exemplos de modos e casos limite",
            "bullet3": "Noite: movimento do piso inferior selecionado excluído, mantendo ativas as aberturas exteriores.",
            "bullet1": "Casa: entrada e perímetro ativos, movimento interior inativo, porta de entrada com atraso.",
            "bullet2": "Ausente: entrada, perímetro e interior ativos, com tempo de saída suficiente para sair em segurança.",
            "body": "Trate cada modo como uma lista de verificação independente, em vez de presumir que um modo herda de outro.",
            "bullet4": "Sensor aberto ao armar: a validação normal do armar pode bloquear ou comunicar a situação, segundo a política atual.",
            "example": "Um sensor movido para uma nova zona pode ficar ativo em modos em que essa zona ainda não tem definição guardada. Reveja o modo em vez de confiar na atribuição antiga da zona."
          },
          "evaluation": {
            "title": "Como são avaliados os eventos dos sensores",
            "bullet2": "Um sensor indicado nas exclusões do modo é ignorado nesse modo.",
            "bullet1": "O sensor gerido tem de estar ativado e apto a disparar o alarme.",
            "bullet5": "Um evento duplicado ou posterior não pode contornar as regras canónicas do estado do alarme.",
            "bullet3": "A zona com nome do sensor, ou Não atribuídos quando não tem nenhuma, tem de estar ativa no modo.",
            "bullet4": "Aplica-se a substituição de tempo da zona; caso contrário, usam-se o tipo de disparo e o atraso de entrada do modo.",
            "body": "O RUBISE avalia um evento de sensor gerido numa ordem fixa antes de iniciar um atraso de entrada ou um disparo.",
            "example": "Exemplo: um sensor de porta ativado numa zona Entrada ativa, com um atraso personalizado de 30 segundos na zona, fica Pendente durante 30 segundos, mesmo que o valor predefinido do modo seja instantâneo."
          },
          "settings": {
            "title": "Etiquetas, atrasos e comportamento do disparo",
            "bullet1": "O comportamento de disparo instantâneo não usa aviso de entrada na zona afetada.",
            "bullet3": "Com o reinício automático desativado, o estado Disparado mantém-se até um desarmar autorizado.",
            "bullet4": "O tempo por zona pode usar o valor predefinido do modo, forçar o comportamento instantâneo ou definir um atraso personalizado.",
            "bullet2": "O comportamento de atraso de entrada começa em Pendente e só dispara se o alarme não for desarmado a tempo.",
            "warning": "Um atraso de entrada curto reduz o tempo de resposta. Um atraso longo deixa mais tempo antes de o alarme disparar por completo.",
            "body": "O atraso de saída controla quanto tempo o armar espera. O atraso de entrada controla o período de aviso antes de um evento protegido se tornar um disparo. A duração do disparo só se aplica quando o reinício automático do disparo está ativado."
          },
          "types": {
            "bullet3": "Armar (noite) pode ser adaptado às zonas de dormir e ao comportamento de entrada durante a noite.",
            "warning": "Os nomes dos modos são apenas orientativos. Reveja as zonas ativas apresentadas em cada cartão de modo.",
            "bullet4": "Armar (férias) pode usar uma proteção mais estrita ou de maior duração para uma propriedade vazia.",
            "bullet1": "Armar (casa) protege normalmente as entradas e os sensores de perímetro enquanto as pessoas permanecem no interior.",
            "bullet5": "Armar (exclusão personalizada) é uma política explícita adicional, não uma exceção temporária automática.",
            "bullet2": "Armar (ausente) inclui normalmente os sensores de movimento interiores, além das entradas e dos sensores de perímetro.",
            "body": "O RUBISE suporta cinco modos estáveis: Armar (casa), Armar (ausente), Armar (noite), Armar (férias) e Armar (exclusão personalizada). Os nomes descrevem o uso previsto, mas a proteção real resulta da configuração guardada de zonas e tempos.",
            "title": "Casa, Ausente, Noite, Férias e Exclusão personalizada"
          }
        },
        "intro": "Saiba como cada modo armado seleciona as zonas, os atrasos e as exceções de sensores antes de o alarme poder disparar.",
        "safetyNote": "As alterações aos modos afetam as futuras decisões de armar e de disparo. Teste as alterações com o sistema desarmado e verifique todas as entradas protegidas antes de depender delas."
      },
      "zones": {
        "title": "Ajuda de Zonas",
        "snapshot": {
          "named": "Zonas com nome",
          "empty": "Zonas vazias",
          "assigned": "Sensores atribuídos",
          "unassigned": "Sensores não atribuídos"
        },
        "sections": {
          "overview": {
            "title": "O que fazem as zonas",
            "bullet2": "Uma zona pode estar vazia enquanto os dispositivos estão a ser planeados ou substituídos.",
            "bullet3": "Os Alertas de sensores e as origens só de alerta são independentes da avaliação normal de disparo das zonas.",
            "body2": "Os nomes das zonas são para as pessoas; o RUBISE mantém uma chave interna estável da zona quando renomeia uma zona existente.",
            "bullet1": "Use zonas que correspondam ao comportamento de proteção, como Entrada, Perímetro, Interior ou um piso ou uma área.",
            "body": "Uma zona agrupa sensores de alarme geridos, para que cada modo possa ativar o grupo e aplicar uma única política de tempo. Um sensor pode pertencer a mais de uma zona com nome."
          },
          "troubleshooting": {
            "title": "Resolução de problemas",
            "bullet1": "Sensor em falta: confirme que existe e está ativado em Sensores antes de o atribuir.",
            "bullet5": "Nomes com aspeto duplicado: compare os IDs dos sensores geridos em Sensores antes de alterar a composição.",
            "bullet3": "Uma zona eliminada ainda afeta o resumo de um modo: abra e guarde o modo para remover ou substituir as referências de tempo obsoletas.",
            "bullet4": "O sensor dispara quando se julgava desprotegido: verifique a política da zona de destino ou dos Não atribuídos e as exclusões do modo.",
            "bullet2": "O sensor aparece em várias políticas: reveja todas as suas pertenças a zonas normais e as zonas ativas no modo atual.",
            "body": "Quando um sensor aparece numa política errada, comece pelo ID do sensor gerido, reveja todas as zonas normais que o contêm e depois verifique quais dessas zonas estão ativas no modo."
          },
          "unassigned": {
            "title": "Sensores não atribuídos",
            "bullet1": "Cada modo pode proteger ou ignorar os Não atribuídos de forma independente.",
            "bullet2": "Quando uma zona com nome é eliminada, os seus sensores sem outra zona passam automaticamente para Não atribuídos.",
            "bullet3": "Os sensores novos permanecem Não atribuídos até os colocar deliberadamente numa zona com nome.",
            "warning": "Não assuma que um sensor não atribuído é ignorado. A política predefinida do modo pode proteger os Não atribuídos.",
            "body": "Não atribuídos é o grupo calculado de sensores geridos que não pertencem a nenhuma zona com nome. Não é uma zona guardada que possa ser renomeada ou eliminada."
          },
          "testing": {
            "title": "Teste as alterações às zonas em segurança",
            "bullet1": "Expanda cada zona e confirme que contém os sensores esperados.",
            "bullet3": "Abra cada modo ativado e confirme as zonas ativas e os atrasos por zona.",
            "bullet2": "Verifique a lista de Não atribuídos para encontrar sensores movidos por uma eliminação ou por uma edição incompleta.",
            "bullet4": "Arme um modo de teste controlado e ative um sensor representativo por cada zona alterada.",
            "bullet5": "Confirme o atraso de entrada ou o disparo instantâneo esperado e depois desarme com uma credencial autorizada.",
            "body": "Depois de editar zonas, verifique a política resultante nas páginas Zonas e Modos antes de armar normalmente."
          },
          "membership": {
            "title": "Adicionar, renomear, mover e eliminar",
            "bullet3": "Eliminar remove a zona com nome. Os sensores sem outra zona ficam Não atribuídos.",
            "bullet1": "Mudar o nome mantém a chave interna da zona e a composição dos sensores.",
            "bullet4": "Eliminar uma zona não elimina os seus sensores nem o histórico da sua atividade.",
            "bullet2": "Mover um sensor altera a política da zona e o atraso por zona que se aplicam a eventos futuros.",
            "warning": "A eliminação atual não reescreve automaticamente todas as referências de atraso guardadas nos modos. Reveja e guarde os modos afetados depois de eliminar.",
            "body": "Ao adicionar ou editar uma zona, define que sensores contém. Os sensores selecionados continuam também nas outras zonas com nome a que pertencem."
          },
          "modeImpact": {
            "title": "Como as alterações às zonas afetam os modos",
            "bullet3": "Uma zona renomeada mantém a sua política, porque a chave interna não muda.",
            "bullet2": "Uma zona recém-criada, sem definição de modo anterior explícita, é tratada como ativa.",
            "bullet4": "Uma zona eliminada desaparece da interface de Zonas; os seus sensores sem outra zona seguem a política dos Não atribuídos.",
            "bullet1": "Um sensor movido para outra zona segue de imediato a política de modo da zona de destino.",
            "example": "Exemplo: mover um sensor de movimento interior para Entrada pode dar-lhe um atraso de entrada no modo Ausente, se Entrada tiver uma substituição com atraso.",
            "body": "Os modos guardam as zonas ativas e os atrasos opcionais pela chave estável da zona. Por isso, alterar a composição pode mudar a proteção sem alterar o cartão do próprio modo."
          },
          "behavior": {
            "title": "Sempre ativa e confirmação por dois sensores",
            "body": "Cada zona tem dois comportamentos opcionais, em Comportamento da zona, na janela da zona.",
            "bullet1": "Sempre ativa (24 horas): os sensores da zona disparam o alarme de imediato em qualquer estado, incluindo Desarmado e durante os atrasos de saída ou de entrada. Nenhum modo, exceção ou exclusão de sensor aberto os pode silenciar.",
            "bullet2": "Use Sempre ativa para sensores de gás, água ou antissabotagem que têm de fazer soar a sirene. Sem ela, estes sensores só enviam o seu Alerta de sensor enquanto o alarme está desarmado.",
            "bullet3": "Requer um segundo sensor: um único disparo não aciona o alarme. Outro sensor da mesma zona também tem de disparar dentro da janela (10 a 600 segundos). Um disparo não confirmado fica apenas registado no histórico.",
            "bullet4": "A confirmação requer pelo menos dois sensores e não pode ser combinada com Sempre ativa. Um sensor que também esteja numa zona sem confirmação continua a disparar por si só.",
            "warning": "Uma zona Sempre ativa dispara de dia e de noite, incluindo quando está em casa e com o alarme desarmado. Um único contacto de porta numa zona de confirmação nunca dispara o alarme por si só."
          },
          "examples": {
            "title": "Esquemas práticos e casos limite",
            "bullet1": "Entrada: portas usadas na chegada normal, muitas vezes com um atraso de entrada.",
            "bullet2": "Perímetro: janelas e aberturas exteriores que podem disparar de imediato.",
            "bullet3": "Interior: sensores de movimento normalmente ativos no modo Ausente e inativos no modo Casa.",
            "bullet4": "Não atribuídos: área de espera temporária que continua a ter de ser revista em todos os modos.",
            "body": "Prefira poucas zonas focadas no comportamento a muitas divisões com políticas idênticas.",
            "example": "Se uma janela precisar de um comportamento diferente do resto do Perímetro, use uma exclusão de sensor do modo ou uma zona distinta, apenas quando a diferença for intencional e mantida."
          }
        },
        "intro": "Organize os sensores geridos em grupos de proteção com nome e compreenda como as alterações às zonas afetam os modos armados.",
        "safetyNote": "As zonas organizam as decisões do alarme; não substituem a ativação dos sensores, as exclusões dos modos nem os tempos por modo.",
        "modeReviewWarning": "Importante: depois de qualquer alteração à composição, ao nome ou à eliminação de uma zona, reveja todos os modos ativados. A política de uma zona nova ou não atribuída pode estar ativa por predefinição, e as referências de tempo a zonas eliminadas podem permanecer nos dados guardados do modo até este ser atualizado."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Informação",
          "warning": "Aviso",
          "emergency": "Emergência",
          "critical": "Crítico"
        },
        "snapshot": {
          "total": "Regras",
          "enabled": "Regras ativadas",
          "recent": "Alertas recentes",
          "disabled": "Regras desativadas",
          "scheduled": "Regras agendadas",
          "severity": "Gravidade predefinida"
        },
        "related": {
          "rules": "Abrir Regras",
          "zones": "Abrir Zonas",
          "sensors": "Abrir Sensores",
          "recent": "Abrir Alertas recentes",
          "notifications": "Abrir Notificações",
          "messageEditor": "Abrir o Editor de mensagens",
          "history": "Abrir o Histórico de notificações",
          "settings": "Abrir as definições dos Alertas de sensores"
        },
        "sections": {
          "tutorials": {
            "title": "12. Tutoriais",
            "bullet1": "Confirme que o teste aparece no Histórico de notificações.",
            "bullet3": "Repita dentro do intervalo e verifique que nenhum segundo alerta é enviado.",
            "bullet4": "Use uma janela de horário temporária e curta para verificar o comportamento dentro e fora dela.",
            "bullet2": "Confirme que a ativação real aparece no Histórico de notificações e em Alertas recentes.",
            "example": "Para um contacto de caixa de correio, escolha a origem do contacto, a gravidade Informação, Sempre, um dispositivo pessoal e a notificação de voltou ao normal desativada.",
            "body": "Comece com uma origem de baixo risco e um dispositivo conhecido. Guarde uma regra de Informação com Sempre ativa e um intervalo curto, use Testar e depois faça uma ativação real com o alarme desarmado."
          },
          "edgeCases": {
            "title": "14. Casos limite",
            "bullet1": "As origens desativadas ou indisponíveis não geram alertas nem alteram o estado do alarme.",
            "bullet2": "As mudanças na composição das zonas têm efeito durante a execução; as zonas vazias ou eliminadas não podem disparar.",
            "bullet3": "Um destino eliminado ou um grupo vazio pode não deixar nenhum destino ativado, pelo que não é declarado nenhum envio.",
            "warning": "Um alarme armado pode processar a mesma origem de forma independente, segundo a política normal do seu modo.",
            "bullet4": "Uma falha de notificação nunca altera o estado do alarme e os outros dispositivos resolvidos continuam a ser tentados em sequência.",
            "bullet5": "As regras, definições, Alertas recentes e marcas de tempo do intervalo são guardados no armazenamento dos Alertas de sensores; a limpeza por retenção continua a aplicar-se.",
            "body": "Os eventos geridos são avaliados como atividade; os eventos inativos explícitos e os estados inativos são ignorados. Os sensores binários do Home Assistant só disparam numa transição real de um valor inativo para o valor ativo configurado, não continuamente enquanto estão ativos."
          },
          "events": {
            "title": "11. Eventos do Home Assistant",
            "warning": "Evite ciclos de automatização que alterem repetidamente a mesma origem. Adicione condições e um intervalo adequado.",
            "bullet2": "Destina-se a automatizações avançadas do Home Assistant. Para executar ações a partir do próprio RUBISE, associe a regra a uma Reação do alarme; os Alertas de sensores não executam outras ações.",
            "bullet1": "O evento contém metadados higienizados da regra, origem, sensor, zona, gravidade, horário e destinos, quando disponíveis.",
            "body": "Quando a publicação global de eventos e a opção de evento da regra estão ativadas, o RUBISE dispara rubise_home_alarm_sensor_alert depois de registar o alerta elegível."
          },
          "uses": {
            "title": "13. Utilizações comuns",
            "bullet4": "Portão: contacto, Sempre, intervalo de 30 segundos.",
            "bullet3": "Armário dos medicamentos: contacto, Sempre, dispositivo do cuidador, Aviso.",
            "bullet1": "Barracão das traseiras: movimento, Sempre, dispositivo do proprietário, Aviso, intervalo de 5 minutos.",
            "bullet2": "Garagem separada: zona, 22:00-07:00, grupo de segurança, Aviso, intervalo de 2 minutos.",
            "bullet5": "Porta do congelador: sensor binário de modelo que só ativa depois da duração de abertura pretendida.",
            "body": "Escolha uma gravidade e um intervalo que correspondam ao custo da atividade repetida, e não à importância do nome da divisão."
          },
          "recent": {
            "title": "9. Alertas recentes",
            "bullet1": "Não é o Histórico do alarme, o Histórico de notificações nem um armazenamento de auditoria permanente.",
            "bullet2": "Os dias de retenção e o número máximo de entradas são controlados nas Definições e limpos automaticamente.",
            "bullet3": "Limpar Alertas recentes remove apenas este feed, não as regras, os sensores, as marcas de tempo do intervalo, o Histórico do alarme nem o Histórico de notificações.",
            "body": "Alertas recentes é um feed curto, em tempo de execução, das ativações reais dos Alertas de sensores que passaram a correspondência de origem, o horário, o intervalo e a resolução de destinos. Pode mostrar a regra, a origem, a zona, a gravidade, o resumo dos destinos e a hora."
          },
          "testing": {
            "title": "15. Testes seguros",
            "bullet1": "Use um dispositivo de teste e a gravidade Informação ou Aviso.",
            "bullet4": "Teste um horário noturno perto do início, da meia-noite e do fim.",
            "bullet3": "Repita dentro e depois do intervalo para verificar os limites da supressão.",
            "bullet2": "Com o alarme desarmado, ative a origem e confirme que o alarme principal continua Desarmado.",
            "bullet5": "Só teste uma interação com o alarme armado depois de rever sirenes, escalonamentos, reações e um método fiável de desarmar.",
            "warning": "Avise as pessoas que possam receber notificações de segurança antes de testar o comportamento Crítico, Emergência ou com o alarme armado.",
            "body": "Teste primeiro o encaminhamento e, depois, a ativação real, o intervalo, o horário e, por fim, a interação com o alarme, num ambiente controlado."
          },
          "creating": {
            "title": "4. Criar uma regra",
            "bullet2": "Escolha a gravidade Informação, Aviso, Crítico ou Emergência.",
            "bullet1": "Selecione um ou mais dispositivos ou grupos de notificação ativados.",
            "bullet3": "Escolha Sempre, Agendado ou Desativado e configure um intervalo entre alertas.",
            "bullet4": "Os controlos opcionais incluem um evento do Home Assistant e a colocação só de alerta, quando o tipo de origem a suporta.",
            "bullet5": "Guarde e use Testar para verificar o encaminhamento e a composição da mensagem, sem simular uma mudança de estado do sensor.",
            "example": "Um nome claro como Atividade no barracão das traseiras é mais fácil de diagnosticar do que o modelo de um dispositivo ou o ID interno de uma entidade.",
            "body": "Abra Regras, escolha Adicionar regra de alerta, dê-lhe um nome que indique a finalidade, selecione Sensor gerido, Sensor binário do Home Assistant ou Zona e escolha as origens exatas."
          },
          "troubleshooting": {
            "title": "16. Resolução de problemas",
            "bullet4": "Hora errada: verifique o fuso horário do Home Assistant, a sua preferência de 12/24 horas e o dia de início do horário noturno.",
            "bullet5": "A regra de zona deixou de funcionar: confirme que a zona ainda existe e contém sensores ativados.",
            "bullet2": "Sem entrada em Recentes: o evento falhou na correspondência, no horário, no intervalo ou na resolução de destinos.",
            "bullet6": "Falta o evento do HA: ative os eventos globais dos Alertas de sensores e a opção de evento da regra.",
            "bullet3": "Demasiados alertas: aumente o intervalo, restrinja o horário ou use um sensor binário de modelo que tenha em conta a duração.",
            "body": "Se o teste funciona mas a atividade real não, verifique por esta ordem a ativação global, a regra, a transição de estado da origem, o horário, o intervalo, a ativação da origem, a composição atual da zona e a disponibilidade dos destinos.",
            "bullet1": "Há entrada em Recentes mas não chegou notificação ao telemóvel: verifique o Histórico de notificações e o comportamento de envio do dispositivo."
          },
          "alertOnly": {
            "title": "8. Sensores só de alerta",
            "bullet3": "Mover um sensor altera o seu comportamento normal nos modos e nas zonas.",
            "bullet1": "Só alerta é uma opção de organização do sensor, não um interruptor de notificações.",
            "warning": "Reveja os Modos e a composição das zonas antes de confirmar a mudança para só alerta.",
            "bullet2": "Não se aplica às regras de sensor binário do Home Assistant nem diretamente às regras de zona.",
            "body": "As regras de sensor gerido compatíveis podem mover sensores para a área dedicada só de alerta. O sensor continua ativado para os Alertas de sensores, mas não dispara o alarme principal através dessa atribuição de zona."
          },
          "targets": {
            "title": "5. Destinos e gravidade",
            "bullet1": "Informação é adequada para atividade de rotina.",
            "bullet2": "Aviso destina-se a atividade que requer atenção.",
            "bullet3": "Crítico e Emergência podem selecionar um comportamento mais forte do dispositivo e devem ser usados com critério.",
            "bullet4": "O Histórico de notificações regista as tentativas de envio reais por dispositivo; Alertas recentes é apenas o feed de ativações dos Alertas de sensores.",
            "warning": "Movimento de rotina com gravidade Crítico ou Emergência pode produzir o som ou o volume forçado configurado nesse dispositivo.",
            "body": "Uma regra resolve os grupos e dispositivos selecionados para os dispositivos de notificação atualmente ativados. Os grupos usam a sua composição atual. Se nenhum destino ativado for resolvido, o RUBISE não envia nem cria uma ativação bem-sucedida em Alertas recentes."
          },
          "overview": {
            "title": "1. O que fazem os Alertas de sensores",
            "bullet1": "Não armam nem desarmam o alarme.",
            "bullet2": "Não entram em Atraso de entrada nem em Disparado.",
            "bullet3": "Não ativam sirenes, reações do alarme nem Receitas.",
            "bullet4": "As definições de envio dos dispositivos de notificação e o comportamento do Editor de mensagens continuam a aplicar-se.",
            "body2": "Depois de tentado um envio real, o RUBISE guarda uma entrada higienizada em Alertas recentes e pode disparar um evento opcional do Home Assistant.",
            "example": "Use os Alertas de sensores para um barracão, um portão, uma caixa de correio, um armário, a porta de um congelador, uma oficina, uma arrecadação ou outra atividade que valha a pena conhecer sem a tratar como intrusão.",
            "body": "Os Alertas de sensores notificam-no quando as origens de atividade binária selecionadas ficam ativas, mesmo com o RUBISE Home Alarm desarmado. Uma regra correspondente verifica o seu horário, o intervalo entre alertas por origem e os destinos de notificação ativados antes de enviar."
          },
          "sources": {
            "title": "3. Origens e tipos de regra",
            "bullet2": "As regras de zona guardam os IDs das zonas e resolvem a composição atual durante a execução.",
            "bullet3": "Mover um sensor para dentro ou para fora de uma zona selecionada altera o que a respetiva regra de zona vigia.",
            "bullet4": "Uma zona vazia, eliminada ou inválida não pode gerar alertas e requer uma revisão da configuração.",
            "bullet1": "As entidades numéricas não são vigiadas diretamente; crie primeiro um sensor binário de limiar ou de modelo do Home Assistant.",
            "example": "Temperatura do congelador acima de um limite: sensor numérico -> sensor binário de limiar do Home Assistant -> regra de Alerta de sensor.",
            "body": "As regras de sensor gerido vigiam origens geridas pelo RUBISE, incluindo sensores RF Bridge, MQTT, ESPHome, Home Assistant e personalizados compatíveis. As regras de sensor binário do Home Assistant vigiam entidades binary_sensor selecionadas. As regras de zona vigiam os membros atuais das zonas RUBISE selecionadas."
          },
          "settings": {
            "title": "10. Definições dos Alertas de sensores",
            "bullet2": "Os valores predefinidos preenchem valores de regras novas ou incompletas; não alteram os modos do alarme principal.",
            "bullet3": "Estas definições não alteram o atraso de entrada, os lembretes de disparo, as sirenes nem as regras de notificação do alarme.",
            "bullet1": "Os destinos, a gravidade, o intervalo, o horário e os eventos próprios de cada regra têm prioridade quando estão guardados.",
            "body": "As Definições contêm os valores predefinidos dos Alertas de sensores e os limites do feed em tempo de execução: grupo predefinido, gravidade, intervalo entre alertas, hora automática do Home Assistant, política de eventos do Home Assistant e retenção e número máximo de entradas de Alertas recentes."
          },
          "schedules": {
            "title": "6. Horários e janelas de tempo",
            "example": "Garagem separada: dias úteis das 22:00 às 06:00 e fins de semana das 23:00 às 08:00.",
            "bullet1": "Várias janelas podem cobrir períodos diferentes de dias úteis e de fim de semana.",
            "bullet3": "As mudanças de hora de verão seguem os dados de fuso horário fornecidos pelo Home Assistant.",
            "bullet2": "O fuso horário atual do Home Assistant é usado automaticamente; um fuso horário inválido da plataforma passa em segurança para UTC durante a execução.",
            "body2": "Uma janela noturna, como segunda-feira das 22:00 às 06:00, começa na noite de segunda-feira e continua pela manhã de terça-feira. O dia selecionado é o dia de início.",
            "body": "Sempre permite atividade a qualquer momento. Agendado permite atividade apenas dentro de uma das janelas guardadas. Desativado mantém a regra, mas nunca a deixa disparar."
          },
          "limits": {
            "title": "17. Limites e automatizações do Home Assistant",
            "bullet2": "Use as automatizações do Home Assistant para serviços arbitrários, scripts, novas tentativas, ramificações ou controlo de dispositivos.",
            "bullet3": "Use o alarme principal para o estado de intrusão, o atraso de entrada, as sirenes, as reações, os lembretes e o escalonamento.",
            "bullet1": "Use um sensor binário de limiar ou de modelo do Home Assistant para valores numéricos, durações ou condições compostas.",
            "bullet4": "Reserve os Alertas de sensores para um conhecimento conciso da atividade, com horários, intervalos, destinos e gravidade previsíveis.",
            "body": "Os Alertas de sensores vigiam intencionalmente atividade binária e oferecem encaminhamento apenas de notificações. Não são um motor de automatização geral."
          },
          "cooldown": {
            "title": "7. Intervalo entre alertas e atividade repetida",
            "bullet4": "Limpar Alertas recentes não repõe as marcas de tempo do intervalo das regras.",
            "bullet1": "A atividade dentro do intervalo é descartada, não fica em fila para envio posterior.",
            "bullet2": "Uma ativação é elegível quando o tempo decorrido é igual ou superior ao intervalo.",
            "bullet3": "As marcas de tempo do intervalo são atualizadas depois de os destinos serem resolvidos e de as tentativas de notificação terminarem.",
            "example": "Com um intervalo de 60 segundos, a atividade às 12:00:20 é suprimida depois de um alerta às 12:00:00; a atividade às 12:01:00 pode ser elegível.",
            "body": "O intervalo entre alertas é verificado por regra e por origem que dispara. Numa regra de zona, o intervalo de um sensor não suprime automaticamente outro sensor da mesma zona."
          },
          "comparison": {
            "title": "2. Alertas de sensores versus o alarme principal",
            "bullet1": "O mesmo sensor físico pode participar nos dois sistemas.",
            "bullet2": "Um Alerta de sensor nunca suprime um disparo normal do alarme quando esse sensor é elegível no modo armado.",
            "bullet3": "Adicionar um sensor a todos os modos transforma-o em deteção de intrusão; adicionar uma regra de alerta apenas comunica a atividade elegível.",
            "warning": "Ao testar um sensor que também pertence a uma zona de alarme ativa, espere os dois resultados e prepare-se para sirenes, escalonamentos e notificações do alarme.",
            "body": "O alarme principal protege as zonas ativas segundo o modo armado atual e pode entrar em Atraso de entrada ou em Disparado. Os Alertas de sensores são regras independentes, só de notificação, com as suas próprias origens, horário, destinos, gravidade e intervalo entre alertas."
          }
        },
        "title": "Ajuda dos Alertas de sensores",
        "openAria": "Abrir a ajuda dos Alertas de sensores",
        "intro": "Saiba como funciona a monitorização só de notificação de sensores e zonas, sem alterar o estado principal do alarme.",
        "safetyNote": "Os Alertas de sensores podem notificar com o alarme desarmado, mas nunca armam, desarmam, iniciam o Atraso de entrada, disparam sirenes nem executam reações do alarme."
      },
      "sosDuress": {
        "title": "Ajuda de SOS / Coação",
        "intro": "Compreenda os perfis de emergência, os PIN, os incidentes, as notificações, os controlos do Cartão de alarme inteligente, as origens de hardware e os testes seguros.",
        "openAria": "Abrir a ajuda de SOS e Coação",
        "safetyNote": "O SOS e a Coação podem contactar pessoas de confiança, criar incidentes de emergência persistentes ou disparar o alarme normal. Reveja cada comportamento e cada destino de envio antes de alguém depender deles.",
        "snapshot": {
          "enabled": "Fluxo de emergência",
          "incident": "Incidente atual",
          "targets": "Rotas diretas",
          "sources": "Origens ativadas",
          "repeat": "Política de repetição",
          "escalation": "Escalonamento"
        },
        "related": {
          "devices": "Abrir dispositivos de notificação",
          "messageEditor": "Abrir o Editor de mensagens",
          "history": "Abrir o Histórico de notificações",
          "alarmCard": "Abrir as definições do Cartão de alarme",
          "esphome": "Abrir o Gestor ESPHome",
          "users": "Abrir Utilizadores e credenciais",
          "system": "Abrir as definições do sistema",
          "alarmHistory": "Abrir o Histórico do alarme"
        },
        "sections": {
          "overview": {
            "title": "1. O que é o SOS / Coação",
            "body": "O SOS / Coação é o fluxo exclusivo de emergência do RUBISE. Cria um incidente separado e persistente, com um perfil de emergência, comportamento, origem, rota de notificação e ciclo de vida do incidente.",
            "body2": "Pode manter-se independente do alarme normal ou entrar deliberadamente no caminho normal de Disparado. O comportamento selecionado decide qual o efeito.",
            "bullet1": "A Coação destina-se a situações encobertas de desarme forçado.",
            "bullet2": "O SOS destina-se a situações explícitas de pânico ou de pedido de ajuda imediata.",
            "bullet3": "Um incidente ativo continua a poder ser revisto em separado, mesmo quando o alarme normal parece calmo ou muda de estado mais tarde.",
            "example": "Um botão de pânico dedicado pode criar um incidente SOS visível, enquanto um PIN de coação pode criar um incidente encoberto durante um desarme aparentemente normal."
          },
          "separation": {
            "title": "2. Porque é separado do alarme",
            "body": "O estado normal do alarme responde se a propriedade está Desarmada, a Armar, Pendente, Armada ou Disparada. Um incidente de emergência responde se alguém comunicou SOS ou Coação e se os responsáveis o confirmaram ou encerraram.",
            "bullet1": "Só incidente pode notificar e auditar sem alterar o estado do alarme.",
            "bullet2": "A Coação silenciosa pode aplicar o seu efeito encoberto enquanto o incidente continua ativo.",
            "bullet3": "Disparar o alarme cria deliberadamente um incidente de emergência e um disparo normal do alarme.",
            "warning": "Não trate um alarme com aspeto calmo ou Desarmado como prova de que não existe um incidente de Coação."
          },
          "comparison": {
            "title": "3. Coação versus SOS",
            "body": "O perfil exprime o significado da ativação. A Coação privilegia a discrição; o SOS privilegia a resposta de emergência visível. Qualquer perfil pode ser combinado com um comportamento compatível, mas a combinação deve corresponder ao caso de uso real.",
            "bullet1": "Perfil de Coação: interação forçada, comunicação encoberta, destinatários de confiança, interface discreta por predefinição.",
            "bullet2": "Perfil de SOS: pânico explícito, incidente visível, notificações de emergência, disparo opcional do alarme.",
            "bullet3": "Use PIN diferentes e origens de hardware claramente identificadas para os dois perfis.",
            "warning": "Não configure um fluxo encoberto de Coação para emitir indicadores visíveis que possam colocar alguém em maior risco."
          },
          "behaviors": {
            "title": "4. Modos de comportamento",
            "body": "Cada ativação usa um de quatro modos de comportamento geridos pelo backend.",
            "bullet1": "Coação silenciosa: cria um incidente encoberto, envia notificações de confiança e aplica o efeito configurado com aspeto calmo.",
            "bullet2": "Pânico sonoro: cria um incidente de emergência visível e pode ser combinado com sirenes ou ações de emergência.",
            "bullet3": "Só incidente: cria e notifica um incidente sem alterar o estado normal do alarme.",
            "bullet4": "Disparar o alarme: cria um incidente e entra no processo normal de disparo do alarme, incluindo as suas reações e notificações do alarme.",
            "warning": "Disparar o alarme pode produzir notificações de SOS / Coação e notificações normais de Alarme disparado. Teste as duas rotas."
          },
          "pins": {
            "title": "5. PIN, predefinições e bloqueio",
            "body": "A ativação de Coação, a ativação de SOS e o controlo de incidentes usam definições de PIN separadas. Os valores brutos dos PIN nunca são mostrados por este guia, devolvidos pelas APIs de configuração nem incluídos em notificações e eventos.",
            "bullet1": "O PIN de coação de fábrica é 000000. Altere-o antes de uma utilização real; o suporte de PIN de coação começa ativado na configuração predefinida.",
            "bullet2": "O PIN de SOS de fábrica é 111111. O suporte de PIN de SOS começa desativado.",
            "bullet3": "O PIN de controlo de incidentes de fábrica é 222222. O controlo de incidentes começa desativado e não pode ativar o SOS.",
            "bullet4": "Os PIN de emergência predefinidos exigem uma confirmação explícita de teste quando são mantidos.",
            "bullet5": "A ativação de emergência pode ser permitida durante o bloqueio normal de PIN, conforme a política. O acesso de controlo de incidentes durante o bloqueio é uma definição separada e está desativado por predefinição.",
            "bullet6": "As alterações de configuração e a limpeza protegida por administrador continuam a seguir o Bloqueio da configuração e a autorização do backend.",
            "warning": "Nunca reutilize um PIN de utilizador normal, PIN de coação, PIN de SOS ou PIN de controlo de incidentes."
          },
          "lifecycle": {
            "title": "6. Ciclo de vida do incidente",
            "body": "Um incidente passa pelos estados Ativo, Confirmado e Encerrado. Estes estados são independentes do estado normal do alarme.",
            "bullet1": "Ativo: a emergência continua por resolver e as repetições ou o escalonamento podem continuar.",
            "bullet2": "Confirmado: uma pessoa autorizada regista que viu o incidente; o incidente não está resolvido.",
            "bullet3": "Encerrado: o incidente está resolvido, as notificações repetidas param e quem o resolveu é registado em segurança.",
            "bullet4": "A ativação repetida enquanto um incidente está ativo atualiza o incidente ativo em vez de criar um estado de alarme normal não relacionado.",
            "bullet5": "A lista de incidentes recentes serve para consulta; a auditoria e o histórico do alarme continuam a ser as fontes duradouras de prova.",
            "warning": "Confirmado não significa seguro e não significa automaticamente Encerrado."
          },
          "notifications": {
            "title": "7. Notificações, repetições e escalonamento",
            "body": "O SOS / Coação usa o motor normal de notificações, incluindo o idioma por dispositivo, o comportamento por gravidade, o comportamento de envio, dispositivos diretos, grupos, modelos do Editor de mensagens e o Histórico de notificações.",
            "bullet1": "A repetição pode ser desativada, continuar até à confirmação ou continuar até ao encerramento.",
            "bullet2": "O intervalo de repetição predefinido é de cinco minutos; a validação em tempo de execução impõe um mínimo de 30 segundos.",
            "bullet3": "A confirmação para os lembretes quando essa política está ativada. O encerramento para sempre as repetições do incidente ativo.",
            "bullet4": "O escalonamento é opcional e está desativado por predefinição. Só é executado enquanto o incidente continuar por resolver depois do atraso configurado.",
            "bullet5": "A confirmação só para o escalonamento quando a política de escalonamento o indicar explicitamente; o encerramento para-o.",
            "bullet6": "O Histórico de notificações regista as tentativas por dispositivo como Aceite, Falhou, Ignorado, Pendente ou Interrompido, sem afirmar que uma pessoa as recebeu.",
            "warning": "Escolha apenas destinatários de confiança. As mensagens de emergência podem revelar que ocorreu um incidente ou um evento encoberto de Coação."
          },
          "incidentControl": {
            "title": "8. Confirmar e encerrar",
            "body": "Os controlos do painel e do Cartão de alarme inteligente usam indicadores de autorização do backend. Consoante a política, uma operação pode estar disponível diretamente, exigir um PIN de controlo de incidentes ou exigir um PIN de administrador.",
            "bullet1": "Confirmar a receção regista que alguém viu o incidente e pode parar os lembretes, se estiver configurado.",
            "bullet2": "Encerrar resolve o incidente, para as notificações repetidas e regista quem o resolveu.",
            "bullet3": "Exigir PIN de administrador para encerrar está ativado por predefinição.",
            "bullet4": "O PIN de controlo de incidentes opcional pode ser configurado para confirmar, encerrar ou confirmar e depois encerrar.",
            "bullet5": "A introdução do PIN de controlo de incidentes só funciona enquanto um incidente de SOS / Coação está ativo e não dispara o SOS por si só.",
            "warning": "Não encerre um incidente apenas para silenciar as notificações. Confirme primeiro que a emergência está resolvida."
          },
          "sources": {
            "title": "9. Origens de emergência",
            "body": "Registos de origem dedicados podem identificar um sensor gerido ou um sinal de hardware como Coação ou SOS e selecionar o seu comportamento. As origens podem ser alimentadas por caminhos RF Bridge, MQTT, Home Assistant, ESPHome ou de sensor gerido compatíveis.",
            "bullet1": "Só de emergência exclui a origem da participação normal no alarme.",
            "bullet2": "Também sensor de alarme permite que a origem continue elegível para a avaliação normal dos modos, além da ativação de emergência.",
            "bullet3": "As origens desativadas, em falta, desconhecidas ou inválidas não ganham autoridade de emergência.",
            "bullet4": "Uma leitura MQTT retida ou uma credencial desconhecida é rejeitada pelo seu próprio caminho de segurança e não se torna uma tentativa de PIN de emergência.",
            "warning": "Use Só de emergência para entradas de pânico dedicadas ou encobertas, a menos que o comportamento normal de intrusão seja intencionalmente necessário."
          },
          "smartCard": {
            "title": "10. Configuração do Cartão de alarme inteligente",
            "body": "As definições do Cartão de alarme controlam a visibilidade dos incidentes, as ações opcionais, um botão SOS visível de pressão prolongada e os gestos ocultos. São controlos de apresentação e de entrada; o backend continua a validar todos os pedidos.",
            "bullet1": "Os incidentes SOS visíveis estão ativados por predefinição; os incidentes discretos de Coação estão ocultos por predefinição.",
            "bullet2": "Os controlos Confirmar e Encerrar estão ativados por predefinição, mas só aparecem quando o incidente e a política do backend o permitem.",
            "bullet3": "O botão SOS visível está desativado por predefinição. Quando ativado, usa uma pressão prolongada confirmada com a predefinição de três segundos.",
            "bullet4": "As ações de emergência ocultas estão desativadas por predefinição e podem usar uma pressão prolongada num canto superior esquerdo, superior direito, inferior esquerdo ou inferior direito, uma pressão prolongada em Desarmar ou numa tecla de PIN selecionada.",
            "bullet5": "As pressões prolongadas ocultas têm a predefinição de três segundos e podem exigir um passo de confirmação.",
            "bullet6": "Os controlos interativos protegidos por PIN continuam sujeitos ao estado atual do incidente e à autorização quando usados mais tarde.",
            "warning": "Os gestos ocultos não são segurança por obscuridade. Teste o risco de ativação acidental em todos os esquemas de telemóvel e tablet."
          },
          "hardware": {
            "title": "11. ESPHome e painéis de hardware",
            "body": "Os painéis ESPHome geridos e outras integrações configuradas podem submeter uma intenção de SOS / Coação através do fluxo normal de emergência do RUBISE. O painel fornece uma intenção; o RUBISE controla a identidade, a autorização, o comportamento, a criação do incidente e o encaminhamento das notificações.",
            "bullet1": "Não coloque PIN reais, etiquetas ou segredos de credenciais em YAML gerado, tópicos MQTT, registos ou nomes de botões.",
            "bullet2": "Use controlos distintos e pressões prolongadas deliberadas para as operações de SOS, Coação, confirmação e encerramento.",
            "bullet3": "Confirme o comportamento offline, de religação, de pressão duplicada e de serviço indisponível antes de depender do hardware.",
            "bullet4": "Um indicador de sucesso do hardware deve refletir o resultado do backend, e não apenas uma pressão local no botão.",
            "example": "Um botão de pânico de parede submete uma intenção de SOS. O RUBISE cria o incidente e devolve o resultado aceite ou rejeitado através do caminho do painel gerido."
          },
          "events": {
            "title": "12. Eventos do Home Assistant",
            "body": "As automatizações avançadas podem escutar eventos de ciclo de vida higienizados, sem receber PIN nem segredos de credenciais.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "As automatizações não devem assumir que um evento foi revisto por uma pessoa. Adicione condições explícitas, evite ciclos e preserve a distinção entre Confirmado e Encerrado."
          },
          "uses": {
            "title": "13. Utilizações recomendadas",
            "body": "Use os perfis de emergência apenas em situações em que um incidente persistente e um caminho de resposta deliberado sejam valiosos.",
            "bullet1": "Comunicação encoberta de desarme forçado com um PIN de coação único e destinatários privados de confiança.",
            "bullet2": "Um botão de pânico deliberado que cria um incidente SOS visível.",
            "bullet3": "Um botão médico ou de assistência com Só incidente, quando o disparo normal do alarme não é adequado.",
            "bullet4": "Uma entrada de emergência que dispara intencionalmente as sirenes e o alarme normal através de Disparar o alarme.",
            "bullet5": "Um painel de parede gerido com controlos explícitos de confirmação e encerramento para responsáveis autorizados."
          },
          "unsafeUses": {
            "title": "14. Utilizações inseguras a evitar",
            "body": "O comportamento de emergência não deve ser associado a controlos de rotina, ruidosos ou ambíguos.",
            "bullet1": "Não use um PIN predefinido fácil de adivinhar fora de testes controlados.",
            "bullet2": "Não envie notificações encobertas de Coação para dispositivos não fiáveis, partilhados ou à vista de todos.",
            "bullet3": "Não use sensores de movimento comuns como entradas de pânico sem uma filtragem forte e um motivo claro.",
            "bullet4": "Não deixe que um único toque acidental crie uma emergência; use pressões prolongadas deliberadas ou hardware protegido.",
            "bullet5": "Não assuma que a confirmação resolve o perigo nem que a aceitação da notificação prova que alguém a viu.",
            "bullet6": "Não crie automatizações do Home Assistant que encerrem incidentes automaticamente sem um processo de segurança verificado."
          },
          "setup": {
            "title": "15. Tutorial de configuração completa",
            "body": "Construa o fluxo de emergência a partir do envio de notificações para dentro e teste cada camada, com todos os afetados cientes de que é um teste.",
            "bullet1": "Adicione e teste dispositivos de notificação de confiança, grupos, idioma e comportamento de envio.",
            "bullet2": "Ative o SOS / Coação e escolha comportamentos predefinidos separados para a Coação e o SOS.",
            "bullet3": "Altere todos os PIN de emergência que pretende usar; deixe desativados os tipos de PIN não utilizados.",
            "bullet4": "Escolha as políticas de paragem da repetição e do escalonamento e verifique os respetivos destinos.",
            "bullet5": "Configure deliberadamente a política de controlo de incidentes e de encerramento por administrador.",
            "bullet6": "Adicione origens de emergência dedicadas e decida entre Só de emergência e Também sensor de alarme.",
            "bullet7": "Configure, se necessário, a visibilidade, os controlos, as pressões prolongadas e os gestos ocultos do Cartão de alarme inteligente.",
            "bullet8": "Configure e valide as intenções ESPHome ou de hardware sem incorporar segredos.",
            "bullet9": "Envie testes de envio e depois crie, confirme e encerre um incidente de teste identificado.",
            "bullet10": "Reveja o Histórico de notificações, o Histórico do alarme e o Registo de auditoria da configuração antes de declarar o fluxo pronto.",
            "warning": "Avise todos os destinatários antes dos testes. O Pânico sonoro e Disparar o alarme podem ativar reações reais da casa."
          },
          "testing": {
            "title": "16. Tutorial de testes seguros",
            "body": "Comece pelas notificações e por Só incidente antes de testar o pânico visível ou um disparo normal do alarme.",
            "bullet1": "Confirme que o alarme está Desarmado e que há uma credencial de administrador fiável disponível.",
            "bullet2": "Use o teste de envio do painel e verifique cada dispositivo pretendido no Histórico de notificações.",
            "bullet3": "Crie um teste de Só incidente, verifique Ativo, confirme-o, verifique Confirmado e depois encerre-o.",
            "bullet4": "Teste a repetição até à confirmação e até ao encerramento com um intervalo curto e seguro, e depois restaure o intervalo pretendido.",
            "bullet5": "Teste uma origem de hardware ou de cartão de cada vez e verifique o seu perfil, comportamento, etiqueta da origem e visibilidade do incidente.",
            "bullet6": "Só depois teste a Coação silenciosa, o Pânico sonoro ou Disparar o alarme, com as sirenes e as reações controladas.",
            "warning": "Nunca faça um teste de Coação ou de pânico sem aviso. Os destinatários de emergência podem reagir como se o incidente fosse real."
          },
          "edgeCases": {
            "title": "17. Casos limite",
            "body": "O tratamento de emergência mantém-se conservador quando a configuração, a identidade, o estado ou o envio estão incompletos.",
            "bullet1": "Confirmar pode parar os lembretes, mas deixa o incidente por resolver.",
            "bullet2": "O escalonamento pode continuar após a confirmação, a menos que a sua opção de parar ao confirmar esteja ativada.",
            "bullet3": "Uma falha do serviço de notificações não apaga nem encerra o incidente.",
            "bullet4": "Disparar o alarme pode gerar fluxos de notificação de emergência e de Alarme disparado normais.",
            "bullet5": "Os incidentes discretos de Coação ficam ocultos no cartão, a menos que seja ativado explicitamente, mas continuam ativos no backend.",
            "bullet6": "Um PIN de controlo de incidentes desativado não pode confirmar nem encerrar a partir do teclado normal.",
            "bullet7": "O acesso de controlo de incidentes durante o bloqueio normal é negado, a menos que seja ativado em separado.",
            "bullet8": "Limpar entradas recentes da interface não elimina a prova de auditoria nem do histórico do alarme.",
            "bullet9": "A ativação duplicada ou repetida atualiza o contexto de emergência ativo em vez de autorizar ações não relacionadas.",
            "bullet10": "O Bloqueio da configuração protege as alterações de definições, mas não substitui a autorização de emergência em tempo de execução."
          },
          "troubleshooting": {
            "title": "18. Resolução de problemas",
            "body": "Siga o fluxo por ordem: ativação global, origem ou PIN, comportamento selecionado, incidente ativo, resolução de destinos, envio por dispositivo e autorização do controlo de incidentes.",
            "bullet1": "Sem incidente: confirme que o SOS / Coação, o PIN ou a origem e o respetivo perfil estão ativados.",
            "bullet2": "Há incidente mas não chegou mensagem ao telemóvel: verifique os destinos configurados, os dispositivos de notificação e o Histórico de notificações.",
            "bullet3": "A Coação não aparece no cartão: os incidentes discretos estão ocultos por predefinição; reveja a definição de apresentação do cartão com segurança.",
            "bullet4": "Falta Confirmar ou Encerrar: verifique a visibilidade no cartão e a política can_acknowledge e can_clear do backend.",
            "bullet5": "É pedido o PIN de administrador: o encerramento está protegido por administrador por predefinição.",
            "bullet6": "A repetição continua após a confirmação: a repetição pode estar configurada até ao encerramento, ou a paragem ao confirmar pode estar desativada.",
            "bullet7": "Falta o evento de escalonamento: verifique se o escalonamento está ativado, se o atraso decorreu, se o incidente continuou por resolver e se a emissão de eventos está ativada.",
            "bullet8": "Pressão no hardware rejeitada: verifique o resultado do painel gerido e os registos do backend; não confie apenas num LED local."
          },
          "security": {
            "title": "19. Limites de segurança e privacidade",
            "body": "O RUBISE mantém a autorização de emergência e o estado dos incidentes no backend. Este guia e o seu resumo em direto são só de leitura e nunca mostram PIN configurados, etiquetas em bruto, alias de credenciais, tokens de ação nem credenciais de notificação.",
            "bullet1": "Os PIN são verificados por caminhos protegidos do backend e não são devolvidos ao painel.",
            "bullet2": "As notificações e os eventos contêm contexto higienizado, não credenciais em bruto.",
            "bullet3": "Os registos de incidentes e de auditoria identificam intervenientes e origens seguros, quando disponíveis, sem expor segredos.",
            "bullet4": "Apenas utilizadores de configuração autorizados devem aceder às definições de emergência, aos detalhes de incidentes em direto e aos destinos de envio.",
            "bullet5": "Reveja as cópias de segurança, o diagnóstico e os resultados de MQTT, ESPHome e automatizações antes de os partilhar fora do agregado.",
            "warning": "O SOS / Coação é um auxiliar de segurança local, não um serviço de emergência monitorizado. Confirme como será contactada ajuda real na sua zona."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Abrir Modos",
          "sensors": "Abrir Sensores",
          "alarmHistory": "Abrir o Histórico do alarme",
          "alarmScheduler": "Abrir o Agendador do alarme",
          "alarmReactions": "Abrir as Reações do alarme",
          "actionSchedules": "Abrir os Horários de ações",
          "smartArm": "Abrir os Disparadores de armar inteligente",
          "vacationSchedules": "Abrir os Horários de férias",
          "notificationHistory": "Abrir o Histórico de notificações",
          "phoneDeparture": "Abrir a configuração de Saída do telemóvel",
          "tags": "Abrir Etiquetas"
        },
        "title": "Ajuda de Receitas",
        "snapshot": {
          "current": "Vista atual",
          "reactions": "Reações ativadas",
          "alarmSchedules": "Horários de alarme ativados",
          "smartArm": "Regras de Armar inteligente ativadas",
          "actionSchedules": "Horários de ações ativados",
          "vacationSchedules": "Horários de férias ativados"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Casos limite",
            "bullet3": "Os reinícios não repetem chamadas de hora perdidas.",
            "bullet1": "As entidades eliminadas ou indisponíveis bloqueiam ou fazem falhar a sua ação, em vez de serem adivinhadas.",
            "bullet2": "Os horários sobrepostos podem ser ambos executados, a menos que os seus limites de modo ou horas o impeçam.",
            "bullet5": "As chamadas duplicadas são protegidas sempre que possível, mas as receitas independentes continuam independentes.",
            "body": "As verificações em tempo de execução são intencionalmente conservadoras quando a configuração ou o estado do Home Assistant mudam inesperadamente.",
            "bullet4": "A proteção global de armar rejeita todos os pedidos de armar, a menos que o estado atual do alarme seja Desarmado."
          },
          "overview": {
            "title": "1. O que fazem as Receitas",
            "bullet3": "As Reações do alarme executam ações quando ocorrem estados do ciclo de vida do alarme selecionados.",
            "bullet1": "O Agendador do alarme pede uma ação de armar ou, opcionalmente, de desarmar a uma hora configurada.",
            "bullet4": "Os Horários de ações e de férias executam ações registadas do Home Assistant ou eventos de compatibilidade seguros.",
            "bullet2": "Os Disparadores de armar inteligente pedem o armar depois de uma regra de sensor ou de presença passar as suas salvaguardas.",
            "body": "As Receitas oferecem orquestração comum centrada no alarme, sem exigir uma automatização separada do Home Assistant para cada rotina."
          },
          "alarmReactions": {
            "title": "8. Reações do alarme",
            "bullet2": "As ações são executadas por ordem através do executor de ações partilhado.",
            "bullet1": "A etiqueta explica a rotina; os chips de estado selecionados definem quando é executada.",
            "warning": "Evite ciclos quando uma ação de uma reação puder produzir outro evento do ciclo de vida selecionado.",
            "bullet3": "Uma reação não altera diretamente o estado do alarme, a menos que a sua ação configurada chame explicitamente um serviço do alarme.",
            "body": "As Reações do alarme executam a sua lista de ações quando o alarme entra num dos estados do ciclo de vida selecionados, incluindo armado, desarmado, disparado, pendente ou estados de SOS configurados."
          },
          "actionSchedules": {
            "title": "9. Horários de ações",
            "bullet2": "As ações de fim noturnas são executadas no dia seguinte.",
            "warning": "Testar executa as ações configuradas em destinos reais do Home Assistant.",
            "bullet3": "Só são executadas as ações de fim configuradas; o RUBISE não deduz como reverter cada chamada de serviço.",
            "bullet1": "O nome, o estado de ativação, os dias da semana, as horas de início e de fim e o limite opcional de modo do alarme controlam a elegibilidade.",
            "body": "Os Horários de ações executam uma lista de ações de início a uma hora fixa e podem executar ações de fim no final de um intervalo de tempo."
          },
          "troubleshooting": {
            "title": "17. Resolução de problemas",
            "bullet5": "Ação duplicada: procure Receitas e automatizações do Home Assistant sobrepostas.",
            "bullet1": "Sem próxima execução: verifique o estado de ativação, os dias da semana, a hora e o estado do agendador.",
            "bullet4": "Hora local errada: verifique o fuso horário do Home Assistant e a definição de relógio do painel.",
            "bullet3": "A ação falhou: confirme que o destino ainda existe e que os dados do serviço ou do evento são válidos.",
            "bullet2": "Armar bloqueado: verifique o estado atual do alarme, a disponibilidade do modo, a política de PIN, os sensores e as condições.",
            "body": "Quando uma receita não é executada, verifique por esta ordem a ativação guardada, o horário ou disparador, as salvaguardas de execução, a resolução do destino e o último resultado."
          },
          "scheduleConcepts": {
            "title": "4. Conceitos de horário",
            "bullet3": "Os limites de modo são verificados no momento da execução.",
            "bullet1": "As definições de ativação e de dias da semana têm de permitir ambas uma execução.",
            "warning": "Verifique o fuso horário do Home Assistant antes de depender de horários sem supervisão.",
            "bullet4": "As execuções perdidas durante um reinício ou uma falha não são repetidas automaticamente.",
            "bullet2": "Um intervalo noturno começa no dia selecionado e termina na manhã seguinte.",
            "body": "Os horários usam a hora local do Home Assistant. As horas guardadas mantêm-se no formato de 24 horas, mesmo quando o painel mostra um relógio de 12 horas."
          },
          "vacationSchedules": {
            "title": "10. Horários de férias",
            "bullet3": "As ações de início e de fim continuam explícitas, incluindo em janelas noturnas.",
            "warning": "Desative ou limpe Ligado manualmente quando a substituição temporária deixar de ser necessária.",
            "bullet2": "Pode exigir-se Só no modo Férias quando a rotina não deve ser executada noutros modos do alarme.",
            "bullet1": "Ligado manualmente é uma substituição deliberada e é independente da janela de horário calculada.",
            "body": "Os Horários de férias oferecem janelas recorrentes, semelhantes a datas, para rotinas que só devem ser executadas em dias e horas selecionados."
          },
          "examples": {
            "title": "13. Exemplos práticos",
            "bullet1": "Armar (ausente) todas as noites dos dias úteis com uma entrada do Agendador do alarme.",
            "bullet2": "Pedir Armar (ausente) depois de um sensor estável da saída final fechar, com o Armar inteligente.",
            "bullet4": "Executar uma cena de iluminação a horas fixas semelhantes ao pôr do sol, com um Horário de ações.",
            "bullet3": "Ligar luzes selecionadas quando o alarme passa a Disparado, com uma Reação do alarme.",
            "bullet5": "Usar um Horário de férias para rotinas de casa com aspeto habitado enquanto o modo Férias está ativo.",
            "body": "Comece com uma rotina restrita, verifique-a e só depois adicione mais condições ou destinatários."
          },
          "statusResults": {
            "title": "12. Estados e resultados",
            "bullet1": "Desativado significa que a regra guardada continua disponível, mas não pode ser executada.",
            "bullet2": "Bloqueado ou ignorado explica porque não foi aplicada nenhuma ação pedida.",
            "bullet4": "Use o Histórico do alarme e o Histórico de notificações para obter provas do ciclo de vida e do envio.",
            "bullet3": "Um resultado de ação bem-sucedido significa que o processo configurado aceitou o pedido; verifique o estado do destino no Home Assistant para saber a sua condição final.",
            "body": "As linhas das Receitas mostram a ativação guardada e factos de execução, como a próxima execução, a última execução, o último resultado, o atraso pendente, pronto, bloqueado, ignorado ou desativado."
          },
          "safeTesting": {
            "title": "16. Fluxo de testes seguros",
            "bullet2": "Use testes de simulação quando disponíveis e leia todos os bloqueios.",
            "bullet1": "Mantenha a receita desativada enquanto verifica os campos e os destinos.",
            "bullet4": "Verifique a hora noturna, o fuso horário, os limites de modo e o comportamento após reinício.",
            "bullet5": "Ative a receita final apenas depois de o seu resultado e histórico serem compreensíveis.",
            "bullet3": "Nos testes de ações reais, escolha um destino inofensivo e observe o estado e os registos do Home Assistant.",
            "body": "Teste as rotinas novas numa janela controlada e com um destino observável antes de ativar a execução sem supervisão."
          },
          "actions": {
            "title": "3. Tipos de ação e segurança",
            "bullet1": "Prefira destinos registados, porque o RUBISE os pode validar e descrever com clareza.",
            "bullet2": "Os IDs de entidade manuais destinam-se a destinos que não estão na lista e têm de corresponder exatamente ao Home Assistant.",
            "warning": "O teste de uma ação manual pode ligar ou desligar um dispositivo real, executar um script ou emitir um evento real.",
            "bullet3": "Os dados de um evento personalizado têm de ser JSON válido e não devem conter PIN, tokens nem credenciais.",
            "body": "As ações das Receitas podem controlar um destino registado do Home Assistant, chamar um serviço compatível, ativar uma cena ou um script, ou emitir um evento personalizado."
          },
          "phoneDeparture": {
            "title": "7. Armar por saída do telemóvel",
            "bullet3": "O mapa em direto serve apenas para diagnóstico e nunca decide se o alarme pode armar.",
            "bullet2": "O encaminhamento das notificações, a atualidade dos dados, a prontidão da zona Casa e as condições de Não armar têm de ser cumpridos.",
            "warning": "A atualização da localização da aplicação Companion é feita com o melhor esforço. Dados de presença desatualizados ou indisponíveis bloqueiam em segurança.",
            "body": "Os perfis de Saída do telemóvel usam o estado de pessoa ou de device-tracker do Home Assistant como referência para as transições de Casa e Ausente.",
            "bullet1": "Os perfis podem monitorizar, enviar um pedido de Armar rápido ou pedir o armar automático após um período de tolerância.",
            "bullet4": "A Saída do telemóvel nunca desarma e não pode alterar um alarme que já esteja armado, pendente, a armar, disparado, desconhecido ou indisponível."
          },
          "haAutomations": {
            "title": "2. Receitas e automatizações do Home Assistant",
            "bullet1": "Use as Receitas quando os campos visíveis descrevem a rotina completa.",
            "warning": "Evite executar a mesma rotina nos dois sistemas, a menos que a execução duplicada seja intencional.",
            "body": "As Receitas são atalhos mantidos para rotinas comuns do alarme. Não substituem as automatizações do Home Assistant.",
            "bullet2": "Use as automatizações do Home Assistant para ramificações complexas, modelos, limiares numéricos, novas tentativas, longas cadeias de ações ou integrações não representadas aqui."
          },
          "tests": {
            "title": "11. Comportamento de teste e de execução manual",
            "body": "Testar não significa o mesmo em todas as áreas das Receitas.",
            "bullet2": "O teste do Agendador do alarme segue o processo normal do alarme e pode alterar o estado do alarme.",
            "bullet3": "Os testes de Reações do alarme, de Horários de ações e de Horários de férias executam ações reais configuradas.",
            "bullet1": "O teste das regras de Armar inteligente e a verificação de prontidão ou simulação da Saída do telemóvel são simulações e não armam.",
            "warning": "Antes de testar, identifique todos os destinos e certifique-se de que as sirenes, fechaduras, portas, iluminação e pessoas da casa estão preparadas."
          },
          "limits": {
            "title": "18. Limites e orientação avançada",
            "bullet2": "Não repetem horários perdidos após um período de inatividade.",
            "bullet4": "Passe a lógica avançada para as automatizações do Home Assistant e mantenha um único responsável claro por cada rotina.",
            "body": "As Receitas privilegiam rotinas visíveis e previsíveis em vez de uma linguagem de automatização geral.",
            "bullet1": "Não oferecem modelos arbitrários, ciclos, grafos de ramificação nem novas tentativas garantidas.",
            "bullet3": "Não deduzem a propriedade, não revertem ações nem contornam a autorização e as verificações de segurança do alarme."
          },
          "connections": {
            "title": "14. Ligações ao resto do RUBISE",
            "bullet1": "As etiquetas e a disponibilidade dos modos vêm de Modos.",
            "bullet2": "As origens do Armar inteligente vêm dos Sensores geridos e do seu estado atual.",
            "bullet3": "Os resultados e pedidos da Saída do telemóvel usam os dispositivos e grupos de notificação configurados.",
            "bullet4": "O Histórico do alarme explica as transições de estado; o Histórico de notificações explica as tentativas de envio e as confirmações de receção.",
            "body": "As Receitas reutilizam os Modos, os Sensores, os Utilizadores, as Notificações, os destinos de ações, o histórico e o processo canónico do alarme."
          },
          "smartArm": {
            "bullet2": "O Armar inteligente só arma e nunca desarma.",
            "bullet1": "Os modelos são pontos de partida; reveja todos os campos gerados.",
            "bullet3": "Um atraso pendente é cancelado quando a regra deixa de se qualificar.",
            "warning": "Use origens estáveis e intencionais, não sensores que oscilam com frequência ou se ativam acidentalmente.",
            "bullet4": "O avaliador de teste é uma simulação e indica se a regra pediria o armar.",
            "body": "O Armar inteligente observa um sensor gerido configurado e pode pedir um modo de armar depois de passarem o seu disparador, atraso, horário, política de PIN, condições e intervalo entre execuções.",
            "title": "6. Disparadores de armar inteligente"
          },
          "alarmScheduler": {
            "warning": "Testar uma entrada do Agendador do alarme pode armar ou desarmar o alarme real.",
            "bullet2": "O desarme agendado é deliberadamente opcional, porque reduz a segurança.",
            "bullet3": "A disponibilidade normal dos modos, as verificações de sensores, a autorização e as salvaguardas do estado atual continuam a aplicar-se.",
            "bullet1": "O nome, o estado de ativação, a ação, a hora, os dias da semana, a política de PIN, o intervalo entre execuções e as ações de sucesso opcionais definem cada entrada.",
            "body": "O Agendador do alarme envia um pedido de Armar (casa), Armar (ausente), Armar (noite), Armar (férias), Armar (exclusão personalizada) ou, se explicitamente permitido, de Desarmar pelo processo normal do alarme.",
            "title": "5. Agendador do alarme"
          },
          "tags": {
            "title": "19. Etiquetas",
            "body": "Uma etiqueta é um autocolante ou código impresso que arma, desarma ou executa ações quando alguém o lê com um telemóvel ou um painel de alarme.",
            "bullet1": "Uma etiqueta nunca prova quem a leu. Para armar e desarmar continua a ser preciso um PIN, uma etiqueta pessoal ou o telemóvel da própria pessoa.",
            "bullet2": "Escolha para cada etiqueta se, num painel de alarme, qualquer pessoa pode executar as suas ações ou se o painel pergunta primeiro quem é.",
            "bullet3": "Se o alarme recusar o pedido, as outras ações da etiqueta também não são executadas.",
            "bullet4": "Se perder uma etiqueta, substitua-a aqui. O autocolante ou código impresso antigo deixa de funcionar quando guardar.",
            "warning": "Quem vir um código impresso pode copiá-lo. Para fechaduras, portas de garagem e portões, deixe o painel perguntar quem é."
          }
        },
        "snapshotTabs": {
          "reactions": "Reações do alarme",
          "action_schedules": "Horários de ações",
          "vacation_schedules": "Horários de férias",
          "alarm_scheduler": "Agendador do alarme",
          "smart_arm": "Disparadores de armar inteligente",
          "tags": "Etiquetas"
        },
        "openAria": "Abrir a ajuda de Receitas",
        "intro": "Compreenda os horários e as ações do RUBISE centrados no alarme, escolha a ferramenta certa e teste alterações sem surpresas.",
        "safetyNote": "Alguns testes de Receitas executam ações reais e os testes do Agendador do alarme podem alterar o estado do alarme. Leia a secção de testes antes de usar Testar."
      },
      "devices": {
        "related": {
          "mqtt": "Abrir o Gestor MQTT",
          "rfBridge": "Abrir o RF Bridge",
          "sensors": "Abrir Sensores",
          "esphome": "Abrir o Gestor ESPHome",
          "alarmSensors": "Abrir Sensores de alarme",
          "alarmActions": "Abrir Ações do alarme",
          "eventSources": "Abrir Origens de eventos",
          "sensorAlerts": "Abrir Alertas de sensores",
          "notifications": "Abrir Notificações",
          "notificationDevices": "Abrir Dispositivos de notificação",
          "recipes": "Abrir Receitas"
        },
        "title": "Ajuda dos Dispositivos",
        "snapshotTabs": {
          "inputs": "Sensores de alarme",
          "outputs": "Ações do alarme",
          "events": "Origens de eventos",
          "mobile": "Dispositivos de notificação"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Casos limite",
            "bullet3": "Origem duplicada: duas associações para um mesmo sensor físico podem criar atividade repetida.",
            "bullet5": "Alteração do esquema de eventos personalizados: atualize os mapeamentos de campos e volte a testar antes de ativar consequências no alarme.",
            "warning": "Eliminar uma entidade do Home Assistant não remove automaticamente todas as referências do RUBISE ao respetivo sensor gerido ou destino de ação.",
            "bullet4": "Entidade restaurada: verifique a propriedade da origem antes de voltar a ligar, para que um espelho interno não seja confundido com uma origem externa.",
            "bullet2": "Dispositivo removido: desative ou elimine o respetivo registo gerido do RUBISE depois de confirmar que nenhuma Receita, zona ou regra ainda o referencia.",
            "bullet1": "Entidade renomeada: atualize ou recrie a associação; o ID antigo da entidade não passa automaticamente a ser o novo em todos os registos guardados.",
            "body": "Os registos de entidades e as integrações físicas mudam com o tempo. O RUBISE preserva a configuração guardada, por isso as referências desatualizadas exigem revisão deliberada."
          },
          "alarmSensors": {
            "title": "4. Sensores de alarme",
            "bullet1": "Criar novo sensor dá à entidade um novo ID de sensor gerido e um nome a apresentar.",
            "bullet3": "Escolha o tipo de sensor pelo comportamento físico, não apenas pelo nome da entidade.",
            "bullet5": "Depois de ligar, verifique em Sensores o estado ativado, as associações e a propriedade da origem.",
            "bullet4": "Use só alerta quando a atividade deva apoiar os Alertas de sensores sem disparar o alarme armado.",
            "example": "Para binary_sensor.front_door, crie um sensor de Porta, atribua-o a Entrada e teste as transições de fechado para aberto com o alarme desarmado.",
            "bullet2": "Associar a um sensor existente liga a entidade a um registo gerido que já representa a mesma origem física.",
            "warning": "Não ligue o mesmo contacto físico através de várias origens em direto, a menos que os eventos duplicados sejam tratados de propósito.",
            "body": "Ligar um binary_sensor externo cria ou associa um sensor gerido do RUBISE com uma associação ha_entity_state. A associação converte as mudanças de estado do Home Assistant em atividade normalizada para as zonas, os modos, o histórico e os Alertas de sensores."
          },
          "alarmActions": {
            "title": "5. Ações do alarme",
            "bullet1": "As luzes e os interruptores costumam suportar ligar, desligar e alternar.",
            "bullet4": "As ações de destrancar e de sirene são marcadas como arriscadas e podem exigir confirmação.",
            "bullet3": "As sirenes podem expor tom, duração e volume; ativar uma é um teste real de grande impacto.",
            "example": "Registe uma luz do corredor e depois use uma Reação do alarme nas Receitas para a ligar apenas quando ocorrer Disparado.",
            "warning": "A ação Testar pode chamar o serviço real do Home Assistant. Avise os ocupantes e escolha um estado inofensivo antes de testar.",
            "bullet5": "Uma alternativa manual de serviço é avançada, pode não ser testável e tem de usar um domínio, um serviço e um ID de entidade exatos.",
            "bullet2": "Os scripts são executados, as cenas ativadas, os botões premidos, as fechaduras trancadas ou destrancadas e os estores abertos, fechados ou parados, quando suportado.",
            "body": "As Ações do alarme registam destinos que as Receitas podem controlar após eventos ou horários do alarme. A deteção de capacidades limita cada destino às ações suportadas pelo seu domínio e pelas suas funcionalidades no Home Assistant."
          },
          "eventSources": {
            "title": "6. Origens de eventos",
            "example": "Mapeie event.doorbell para um sensor gerido Campainha e aceite apenas o tipo de evento press.",
            "bullet1": "Associe cada origem a um sensor gerido existente ou crie um sensor de destino com um nome claro.",
            "bullet4": "Os mapeamentos inativos podem criar um evento inativo normalizado separado, quando a origem o fornece.",
            "bullet3": "Nos eventos do barramento, o ID de sensor mapeado é obrigatório; os destinos em falta ou desconhecidos são descartados em segurança.",
            "bullet2": "Nas entidades de evento, selecione os tipos de evento aceites quando só algumas pressões ou gestos devam contar.",
            "warning": "A estrutura dos dados do evento pertence à integração de origem e pode mudar. Teste depois de atualizar essa integração.",
            "body2": "Uma origem de evento externa manual escuta o nome exato de um evento do barramento do Home Assistant e mapeia campos escolhidos dos dados para o ID do sensor, o nome, o tipo, o estado e a data e hora.",
            "body": "Uma entidade de evento do Home Assistant representa uma ocorrência pontual, como o premir de um botão ou um evento de campainha. O RUBISE deteta a alteração da sua data e hora e pode, opcionalmente, filtrar o atributo event_type antes de criar atividade de sensor normalizada."
          },
          "troubleshooting": {
            "title": "15. Resolução de problemas",
            "bullet7": "Vista desatualizada: verifique o estado da sincronização e resolva qualquer alteração não guardada ou conflito visível.",
            "bullet3": "Entrada inativa: confirme que a entidade muda de estado e que o sensor gerido e a associação estão ativados.",
            "bullet2": "Grupo de origem errado: verifique a origem e a associação do sensor gerido em Sensores ou no gestor da origem.",
            "bullet5": "Evento ignorado: confirme o nome exato do evento, o filtro do tipo de evento, o mapeamento do ID do sensor e os campos dos dados.",
            "bullet4": "Ação indisponível: verifique o registo de capacidades, as funcionalidades, a disponibilidade da entidade e o serviço exato.",
            "body": "Siga a cadeia desde a integração responsável até ao estado do Home Assistant, à deteção do RUBISE, à associação guardada, à política e à ação final.",
            "bullet1": "Entidade em falta: atualize, confirme que existe no Home Assistant e verifique se o seu domínio é suportado pela vista de deteção relevante.",
            "bullet6": "Notificação em falta: teste o dispositivo final em Notificações e consulte o Histórico de notificações para ver Aceite, Falhou ou Ignorado."
          },
          "overview": {
            "title": "1. O que faz Dispositivos",
            "bullet2": "As Ações do alarme registam entidades controláveis do Home Assistant para as Receitas.",
            "bullet1": "Os Sensores de alarme ligam as entradas de atividade ao circuito de sensores geridos.",
            "bullet3": "As Origens de eventos traduzem eventos pontuais do Home Assistant em atividade de sensores geridos.",
            "bullet4": "Os Dispositivos de notificação registam serviços notify de aplicações móveis, serviços notify manuais ou destinos de eventos personalizados do Home Assistant.",
            "example": "Um contacto de porta pode ser detetado aqui, ligado como Sensor de alarme, atribuído a uma zona e depois avaliado pelos modos de armar ativados.",
            "body": "Dispositivos deteta as entidades compatíveis que já existem no Home Assistant e ajuda a ligá-las ao RUBISE. Não substitui a integração que é dona do dispositivo físico.",
            "body2": "Depois da integração inicial, gira os registos dos sensores de alarme em Sensores, as ações em Receitas, o encaminhamento de notificações em Notificações e o equipamento específico de cada origem no Gestor MQTT, no RF Bridge ou no Gestor ESPHome."
          },
          "notificationDevices": {
            "title": "7. Dispositivos de notificação",
            "bullet3": "Os destinos de entidades notify chamam uma entidade notify.* detetada através do caminho de ação notify suportado. São úteis para integrações que expõem entidades em vez de serviços individuais.",
            "bullet5": "As Saídas de evento disparam um evento configurado do Home Assistant com um envelope limitado e versionado para automatizações e pontes externas; não são dispositivos de push.",
            "warning": "O facto de o Home Assistant aceitar uma chamada de serviço notify não prova que um telemóvel mostrou nem que uma pessoa leu a mensagem. Nos outros tipos de destino, a aceitação também confirma apenas que o Home Assistant aceitou o pedido de serviço, de ação ou de evento.",
            "bullet1": "Os destinos da aplicação móvel usam serviços notify.mobile_app_* e podem suportar ações, comportamento de envio da plataforma e eventos de confirmação de receção do Companion.",
            "bullet4": "Os destinos de serviços notify antigos preservam a compatibilidade com serviços notify instalados que não podem ser representados como entidade notify.",
            "bullet2": "Os destinos de push do navegador HTML5 usam o serviço notify HTML5 do Home Assistant. O estado do navegador e das permissões afeta o envio; as confirmações de receção exclusivas do Companion e as ações móveis não estão disponíveis.",
            "example": "Detete aqui um telemóvel Companion, um destino de navegador HTML5 ou uma entidade notify; configure e teste o destino e só depois abra Notificações, se precisar de grupos, encaminhamentos de eventos, modelos ou Histórico.",
            "body": "Os Dispositivos de notificação registam destinos de envio com um único modelo partilhado do RUBISE. Os destinos suportados incluem serviços da Companion App, push do navegador HTML5, entidades notify, serviços notify antigos e Saídas de evento do Home Assistant. O registo não adiciona automaticamente um destino a todas as regras de notificação.",
            "bullet8": "Use o fluxo Testar do destino e verifique o transporte, a política efetiva e o resultado da confirmação de receção antes de depender do encaminhamento de alarme, de SOS ou de Alertas de sensores.",
            "bullet7": "Configure aqui cada destino: a ativação, o idioma, o comportamento predefinido e por gravidade, a substituição de volume, as confirmações de receção, o escalonamento e o diagnóstico da plataforma usam todos a configuração canónica das Notificações.",
            "bullet6": "A deteção automática regista metadados de propriedade do Home Assistant e evita fundir em silêncio destinos que apenas têm nomes parecidos.",
            "body2": "Cada destino declara capacidades. O RUBISE mantém coerentes o encaminhamento, o idioma, os modelos, os grupos e o Histórico, ativando apenas as funcionalidades que o transporte selecionado consegue suportar em segurança.",
            "bullet12": "Os grupos, o encaminhamento de eventos, os modelos, a propriedade da política de escalonamento e o histórico de envios continuam em Notificações. Esta página edita o registo do destino sem duplicar esses repositórios.",
            "bullet10": "Os destinos do navegador HTML5 incluem reparação, nova verificação, recarregamento da integração, teste e orientação expressa para substituição. A aceitação do serviço não prova que o navegador mostrou a notificação.",
            "bullet9": "Num dispositivo Companion pessoal, atribua um utilizador do RUBISE e reveja a aprovação segura, a alternativa por PIN, a política predefinida de ações protegidas, as definições próprias de cada ação e a prontidão. Os dispositivos partilhados ou só de notificações não podem fazer-se passar por um utilizador.",
            "bullet11": "Remover do RUBISE é reversível e suprime nova deteção. Restaurar devolve o destino desativado; ative-o deliberadamente depois de rever os encaminhamentos recuperados. A eliminação permanente mantém as regras de supressão do ciclo de vida documentadas pelo RUBISE."
          },
          "examples": {
            "title": "12. Exemplos de configuração comuns",
            "bullet4": "Luz do alarme: registe uma luz e adicione uma reação a Disparado nas Receitas.",
            "bullet1": "Contacto de porta: ligue binary_sensor.entry_door, escolha Porta, atribua Entrada e configure um atraso de entrada.",
            "bullet5": "Evento de campainha: mapeie uma entidade de evento para uma origem gerida e use um fluxo só de notificação.",
            "body": "Comece com uma entrada e uma saída inofensiva, verifique o percurso completo e só depois adicione mais dispositivos.",
            "bullet2": "Movimento: ligue um sensor binário de movimento, atribua Interior e ative essa zona apenas nos modos adequados.",
            "example": "Teste a origem no Home Assistant, ligue-a em Dispositivos, verifique-a em Sensores, atribua a sua política e, por fim, execute um teste completo controlado.",
            "bullet3": "Aviso de fuga: ligue um sensor binário de humidade e use os Alertas de sensores ou o comportamento só de alerta quando nunca deva disparar o alarme de intrusão."
          },
          "discovery": {
            "title": "2. Deteção e propriedade",
            "bullet1": "Os sensores pertencentes ao MQTT são geridos no Gestor MQTT.",
            "bullet2": "Os sensores RF Bridge integrados ou externos são geridos no RF Bridge.",
            "bullet3": "As associações a entidades do Home Assistant e os registos geridos personalizados são geridos em Sensores.",
            "bullet4": "Os espelhos criados pelo RUBISE são agrupados em separado, para não serem ligados uma segunda vez.",
            "bullet5": "A deteção não retira a propriedade à integração do Home Assistant que criou uma entidade.",
            "warning": "Não associe um espelho do RUBISE de volta ao RUBISE. Use a ação de gestão da origem apresentada junto à linha.",
            "example": "Um sensor binário integrado do RF Bridge é apenas informativo em Dispositivos, porque o respetivo sensor gerido emparelhado já existe no RF Bridge e em Sensores.",
            "body": "Atualizar lê os estados em direto do Home Assistant e os metadados do registo. O RUBISE classifica as origens geridas a partir dos dados guardados de origem e de associação, antes de usar metadados de entidades de menor confiança."
          },
          "safeTesting": {
            "title": "14. Lista de verificação de testes seguros",
            "bullet1": "Verifique primeiro, no Home Assistant, o estado ou o evento da entidade de origem.",
            "bullet4": "Nas notificações, envie para um dispositivo de teste antes de testar grupos.",
            "bullet2": "Ligue um dispositivo e confirme o respetivo registo gerido e a propriedade da origem.",
            "bullet6": "Reveja depois o Histórico do alarme, o Histórico de notificações e o diagnóstico das origens.",
            "bullet3": "Nas ações, escolha um estado de destino inofensivo e evite scripts de destrancar, de sirene ou destrutivos.",
            "body": "Teste com o alarme desarmado, as pessoas informadas e um método de desarmar conhecido disponível.",
            "warning": "A janela de Ajuda de Dispositivos é só de leitura, mas os controlos de Teste noutros locais podem fazer chamadas de serviço reais.",
            "bullet5": "Nas entradas do alarme, arme um modo controlado, percorra o atraso pretendido e desarme antes de avançar."
          },
          "compatibility": {
            "title": "3. Entidades compatíveis do Home Assistant",
            "bullet2": "As Origens de eventos usam entidades event.*; as origens de eventos externas também podem escutar um evento nomeado do barramento do Home Assistant.",
            "bullet1": "A classe de dispositivo do Home Assistant altera o significado e a apresentação, mas não prova que um sensor seja seguro para uso no alarme.",
            "bullet3": "As entidades indisponíveis e desconhecidas continuam visíveis para diagnóstico, mas não se deve depender delas até a integração responsável estar saudável.",
            "example": "Um sensor numérico de temperatura não é diretamente uma entrada do alarme. Crie um auxiliar Threshold ou um sensor binário de modelo no Home Assistant e depois ligue esse sensor binário.",
            "body2": "A deteção automática de ações lista entidades light, switch, button, select, number, script, scene e siren. O registo de capacidades pode ainda modelar destinos lock, cover, fan, input_boolean e media_player, quando registados por fluxos suportados ou manuais.",
            "body": "A deteção de entradas do alarme aceita entidades binary_sensor. Reconhece as classes de dispositivo door, opening, motion, window, garage door, occupancy, smoke, moisture, vibration, gas, carbon monoxide, tamper, lock, sound, problem, safety e battery, enquanto os outros sensores binários continuam disponíveis para revisão manual deliberada."
          },
          "manualFallbacks": {
            "title": "8. Adições manuais e alternativas",
            "bullet1": "Adicionar sensor de alarme manual aceita o ID exato de uma entidade binary_sensor.",
            "bullet4": "As origens de eventos manuais exigem um nome de evento exato e mapeamentos de campos explícitos.",
            "bullet2": "Os destinos de ação manuais exigem uma entidade ou um caminho de serviço exatos e devem ser testados com prudência.",
            "bullet3": "Os serviços notify manuais omitem o prefixo notify. quando é assim que o formulário descreve o ID do serviço.",
            "warning": "Nunca cole tokens de acesso, palavras-passe, PIN, valores de etiquetas, segredos de webhooks nem credenciais do broker em nomes ou dados de eventos.",
            "bullet5": "Uma entrada manual continua dependente da integração do Home Assistant responsável e pode ficar indisponível se essa entidade ou serviço for renomeado.",
            "example": "Se um serviço notify suportado estiver instalado mas não detetado, adicione o seu serviço notify exato e envie um teste de baixo risco em Notificações.",
            "body": "As adições manuais existem para entidades ou serviços que a deteção segura não consegue classificar. Exigem identificadores exatos e não contornam a validação normal."
          },
          "statesTesting": {
            "title": "11. Estados, disponibilidade e teste",
            "bullet2": "Confirme que as entidades de evento são atualizadas em cada pressão ou gesto pretendido.",
            "bullet4": "Confirme que os serviços de notificação estão ativados e teste cada dispositivo final resolvido.",
            "bullet5": "Repita os testes depois de mudanças de nome de entidades, recarregamentos de integrações, atualizações de firmware ou alterações ao registo.",
            "bullet1": "Confirme que os sensores binários alternam entre desligado e ligado nas Ferramentas de programador do Home Assistant antes de os ligar.",
            "bullet3": "Confirme que os destinos de ação expõem a ação suportada esperada e consulte os avisos antes de testar.",
            "example": "Uma porta apresentada como indisponível deve ser reparada na integração responsável antes de testar os modos do alarme.",
            "body": "O estado das entidades do Home Assistant são dados operacionais em direto. O RUBISE não torna fiável uma entidade indisponível só por a registar."
          },
          "limits": {
            "title": "16. Limites e orientações avançadas do Home Assistant",
            "bullet1": "Neste fluxo de Dispositivos, só as entidades binary_sensor são entradas diretas do alarme.",
            "bullet3": "As alternativas de eventos personalizados e de serviços manuais exigem conhecimentos avançados do Home Assistant.",
            "bullet4": "Use os auxiliares Threshold ou Template do Home Assistant para normalizar dados não suportados antes de chegarem ao RUBISE.",
            "bullet5": "Use o Gestor MQTT, o RF Bridge ou o Gestor ESPHome para a configuração e o diagnóstico específicos de cada origem.",
            "bullet2": "A deteção baseia-se no domínio e não garante que um dispositivo físico seja adequado a uso de segurança.",
            "bullet6": "O RUBISE não repara a cobertura de rádio, o envio de push móvel, o firmware dos dispositivos nem as integrações indisponíveis do Home Assistant.",
            "example": "Mantenha as transformações complexas em auxiliares ou automatizações do Home Assistant e exponha ao RUBISE um sensor binário, evento ou contrato de serviço pequeno e estável.",
            "body": "Dispositivos oferece, de propósito, uma integração inicial segura, não um editor universal de entidades nem um construtor de automatizações. O Home Assistant continua responsável pelas integrações, auxiliares, modelos, alterações ao registo de entidades e disponibilidade dos serviços."
          },
          "unsupportedData": {
            "title": "10. Tornar compatíveis dados não suportados",
            "bullet3": "Atribua uma classe de dispositivo de sensor binário adequada, para que o Home Assistant apresente ligado e desligado de forma significativa.",
            "bullet1": "Use um auxiliar Threshold quando um sensor numérico deva ficar ativo acima ou abaixo de um limite.",
            "bullet2": "Use um sensor binário Template para condições que envolvam várias entidades ou estados não padronizados.",
            "bullet4": "Use delay_on ou delay_off num sensor binário de modelo quando o ruído da origem precisar de estabilização intencional.",
            "warning": "O RUBISE usa o estado do sensor binário que recebe. Um limite ou um modelo errado pode criar falsos alarmes ou esconder uma condição real.",
            "body": "As entradas de alarme do RUBISE são origens de atividade binária. Converta dados numéricos, de texto ou compostos num sensor binário do Home Assistant com significado antes de os ligar.",
            "example": "Padrão YAML atual do Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Prefira o auxiliar Threshold quando um único limite numérico bastar."
          },
          "customEvents": {
            "title": "9. Saídas de evento e automatizações de compatibilidade",
            "bullet1": "Use um nome de evento estável em minúsculas que cumpra as regras de validação do projeto e documente o recetor que é dono dele.",
            "bullet3": "A saída mínima omite detalhes opcionais para integrações que só precisam do contexto de encaminhamento e de resultado; a saída padrão fornece os campos normais de resolução de problemas seguros.",
            "bullet4": "Os consumidores de eventos devem validar a versão do esquema e os campos antes de agir, e ignorar os campos que não compreendem.",
            "example": "Crie um destino de Saída de evento, escute o seu evento numa automatização do Home Assistant, valide a versão do envelope e reencaminhe apenas os campos exigidos pelo destino.",
            "warning": "Não reencaminhe o envelope completo do evento para um sistema não fiável. Mesmo o contexto de notificação redigido pode revelar informações do agregado, do alarme, de incidentes ou de destinatários.",
            "bullet2": "O envelope canónico é versionado e limitado. Identifica o evento, a categoria, o instantâneo do destino, o conteúdo apresentado, a política, o contexto seguro e a data e hora, sem expor segredos de ações executáveis.",
            "body": "As Saídas de evento permitem ao RUBISE emitir um evento do barramento do Home Assistant para uma automatização ou ponte de compatibilidade. Usam o mesmo modelo de encaminhamento de notificações, mas não chamam um telemóvel, um navegador nem um serviço notify.",
            "bullet5": "Mantenha os consumidores idempotentes, porque reinícios, repetições ou eventos duplicados a montante podem afetar fluxos externos.",
            "body2": "Escolha o modo direto para o nome de evento configurado ou o modo partilhado para um evento de saída comum do RUBISE. As predefinições padrão e mínima controlam a quantidade de contexto seguro incluída."
          }
        },
        "openAria": "Abrir a ajuda dos Dispositivos",
        "snapshot": {
          "notifications": "Destinos de notificações",
          "current": "Vista atual de Dispositivos",
          "inputs": "Sensores binários detetados",
          "events": "Entidades de evento detetadas",
          "outputs": "Entidades de ação detetadas"
        },
        "intro": "Saiba como o RUBISE deteta entidades do Home Assistant e liga sensores de alarme, destinos de ações, origens de eventos e destinos de notificações.",
        "safetyNote": "Dispositivos é um centro de integração inicial. Ligar uma entidade altera a configuração do RUBISE, mas este guia só de leitura nunca guarda, testa nem controla um dispositivo."
      },
      "sensors": {
        "related": {
          "modes": "Abrir Modos",
          "rfBridge": "Abrir o RF Bridge",
          "sos": "Abrir SOS / Coação",
          "zones": "Abrir Zonas",
          "sensorAlerts": "Abrir Alertas de sensores",
          "history": "Abrir o Histórico do alarme",
          "mqttDiagnostics": "Abrir o diagnóstico MQTT",
          "recipes": "Abrir Disparadores de armar inteligente",
          "mqtt": "Abrir as definições de sensores MQTT",
          "devices": "Abrir os sensores de alarme em Dispositivos"
        },
        "title": "Ajuda dos Sensores",
        "sections": {
          "bestPractices": {
            "title": "Boas práticas",
            "body": "Prefira identidade explícita, uma única fonte de verdade e predefinições prudentes.",
            "bullet2": "Evite devolver os espelhos de compatibilidade ao circuito de onde provêm.",
            "bullet4": "Mantenha as origens desconhecidas ou indisponíveis fora dos modos protegidos até serem verificadas.",
            "bullet5": "Documente as dependências de zonas, modos, alertas, SOS e receitas antes de eliminar um sensor.",
            "bullet1": "Use IDs estáveis e nomes descritivos que identifiquem a localização física e a finalidade.",
            "bullet3": "Rejeite as entradas de alarme retidas e valide as origens MQTT ou de eventos numa rede fiável."
          },
          "troubleshooting": {
            "title": "Resolução de problemas",
            "body": "Siga as falhas desde o transporte da origem até à identidade, ao mapeamento, à política e ao resultado final do alarme.",
            "bullet6": "Duplicados inesperados: verifique várias associações, o reencaminhamento de eventos de compatibilidade e as entidades espelhadas.",
            "bullet5": "Discrepância RF: reveja o protocolo/código emparelhado e qualquer colisão entre a compatibilidade integrada e a externa.",
            "bullet4": "Entidade HA ignorada: confirme que a entidade ainda existe, está disponível e entrou num estado ativo configurado.",
            "bullet2": "Aparece a linha mas não há alarme: verifique o estado ativado, a colocação só de alerta, a zona, o modo atual, o mapeamento do evento e o estado do alarme.",
            "bullet3": "MQTT ignorado: verifique a prontidão da subscrição, a marca retain, o mapeamento de texto exato, o caminho JSON, o ID de sensor partilhado e o motivo do diagnóstico.",
            "bullet1": "Não aparece nenhuma linha: confirme que o gestor da origem está ativado, subscrito ou à escuta, e a usar o tópico, a entidade, o código ou o tipo de evento esperados."
          },
          "sources": {
            "title": "Propriedade da origem",
            "bullet3": "Entidade HA: o Home Assistant é dono da entidade de origem; o RUBISE observa o seu estado através de uma associação.",
            "bullet4": "Personalizado: o RUBISE ou uma integração externa é dono da entrega de eventos de uma identidade criada manualmente.",
            "bullet5": "Não gerido: existe atividade sem um registo gerido canónico e não é automaticamente fiável.",
            "bullet1": "RF Bridge integrado: o RF Bridge é dono do emparelhamento e dos metadados de rádio; o Gestor de sensores espelha a identidade gerida.",
            "bullet6": "Normalização de eventos externos: um mapeamento traduz um evento escolhido do Home Assistant num evento de sensor gerido.",
            "bullet2": "MQTT: o Gestor MQTT é dono das subscrições e do transporte dos dados; a associação dos Sensores mapeia os dados em eventos normalizados.",
            "body": "A etiqueta da origem indica que subsistema é dono da deteção e do transporte. O Gestor de sensores é dono da identidade partilhada e da política do alarme."
          },
          "ha": {
            "title": "Sensores de entidades do Home Assistant",
            "bullet3": "Escolha estados ativos que correspondam ao domínio e à classe de dispositivo reais da entidade.",
            "bullet1": "Use Dispositivos -> Sensores de alarme para detetar e ligar as entidades binary_sensor suportadas.",
            "bullet4": "Não associe de volta ao mesmo circuito de sensores um espelho de compatibilidade criado pelo RUBISE.",
            "body": "As associações a entidades do Home Assistant observam uma entidade existente e traduzem os estados ativos configurados em eventos do RUBISE.",
            "bullet2": "A entidade de origem continua a pertencer ao Home Assistant; eliminá-la lá deixa a associação do RUBISE indisponível até ser reparada ou removida."
          },
          "zonesModes": {
            "title": "Zonas e modos de armar",
            "bullet2": "Mover um sensor altera as regras de modo ao nível da zona que lhe são aplicadas.",
            "bullet3": "As exceções de sensores específicas de um modo podem substituir o comportamento mais geral da zona.",
            "bullet1": "Os sensores novos podem começar em Não atribuídos até os colocar deliberadamente.",
            "body": "As zonas agrupam os sensores por área ou finalidade. Os modos de armar decidem que zonas e exceções de sensores ficam protegidas.",
            "bullet4": "Reveja a política de atraso de entrada e de disparo instantâneo depois de alterar a zona de um sensor de porta, de perímetro ou interior."
          },
          "edgeCases": {
            "title": "Casos limite importantes",
            "bullet2": "Uma entidade do Home Assistant indisponível não pode fornecer uma transição nova.",
            "bullet3": "Uma mensagem MQTT retida pode ser recebida e, ainda assim, rejeitada de propósito.",
            "bullet1": "Um sensor desativado pode ainda ter histórico antigo, mas não participa normalmente.",
            "bullet5": "Eliminar e voltar a criar um ID representa uma nova instância de sensor, mesmo quando o ID visível é reutilizado.",
            "body": "Uma origem pode estar saudável enquanto a sua associação ou política impede um resultado de alarme, e o inverso também pode acontecer.",
            "bullet4": "Duas associações para a mesma identidade podem produzir atividade duplicada, a menos que a origem forneça IDs de evento estáveis ou intervalos entre execuções."
          },
          "security": {
            "title": "Segurança e privacidade",
            "bullet1": "Use MQTT autenticado, acesso de rede limitado, tópicos exatos e mensagens de segurança não retidas.",
            "bullet4": "Aplique o menor privilégio às integrações externas e desative uma origem comprometida antes de a investigar.",
            "bullet2": "Proteja as edições de sensores, a eliminação, os mapeamentos de eventos externos e as definições das origens com a política existente do Bloqueio da configuração.",
            "bullet3": "O diagnóstico normal não deve expor dados em bruto, credenciais, PIN, etiquetas, segredos de webhooks nem coordenadas.",
            "body": "As entradas dos sensores podem iniciar ações de segurança, por isso os transportes e o acesso à configuração têm de ser tratados como superfícies de controlo fiáveis.",
            "warning": "Um transporte fiável não torna fiável todos os IDs de sensores recebidos. A identidade e a política têm de continuar a ser configuradas deliberadamente."
          },
          "useCases": {
            "title": "Padrões de configuração comuns",
            "body": "Escolha um único caminho de propriedade claro para cada origem física.",
            "bullet5": "Integração de eventos de terceiros: mapeamento de eventos externos para um ID gerido estável.",
            "bullet2": "PIR interior: mapeamento de movimento ativo/inativo com agrupamento de atividade para um histórico legível.",
            "bullet4": "Dispositivo MQTT existente: associação por sensor a um tópico exato, com as mensagens retidas desativadas.",
            "bullet1": "Contacto de porta: mapeamento com estado aberto/fechado, zona de entrada ou de perímetro, atraso de entrada opcional.",
            "bullet3": "Sensor de fumo ou de água: mapeamento explícito de detetado/repouso, alertas centrados na segurança e participação no alarme escolhida com cuidado."
          },
          "custom": {
            "title": "Sensores geridos personalizados",
            "bullet3": "A integração externa continua responsável pela entrega fiável e pela deduplicação.",
            "bullet1": "Um sensor personalizado sem associação fica inerte até uma injeção ou uma integração submeter atividade.",
            "warning": "A injeção manual é um teste operacional e pode disparar o alarme quando a política atual o permitir.",
            "bullet2": "Mantenha o mesmo ID de sensor durante toda a vida de uma origem física, para que as zonas, o histórico e as regras continuem coerentes.",
            "body": "Um sensor personalizado é uma identidade gerida estável, para teste manual ou para uma integração externa que não usa um gestor de origens integrado."
          },
          "overview": {
            "title": "O que faz o Gestor de sensores",
            "bullet3": "O histórico de atividade, por si só, não torna automaticamente fiável nem capaz de alarme uma origem desconhecida.",
            "bullet2": "O RF Bridge, o MQTT, as entidades do Home Assistant, as integrações personalizadas e os eventos externos entram todos num único circuito normalizado de sensores.",
            "bullet1": "Um sensor gerido tem um ID de sensor estável, nome a apresentar, tipo, estado ativado, metadados da origem, associações e contexto de política.",
            "body": "O Gestor de sensores é o registo canónico da identidade dos sensores e da política do alarme. As secções por origem são vistas dos mesmos registos geridos, não bases de dados de sensores separadas."
          },
          "controls": {
            "title": "O que alteram os controlos",
            "warning": "Injetar atividade usa o circuito real do sensor. Use-o apenas para um teste deliberado.",
            "bullet2": "Repor estatísticas limpa os contadores derivados, não o sensor gerido nem a sua configuração.",
            "bullet4": "Eliminar depende da origem e remove o registo gerido e as referências próprias após confirmação.",
            "body": "Editar altera os campos de identidade e de política. Os controlos de associação alteram o modo como uma origem chega a essa identidade.",
            "bullet3": "Limpar histórico remove a atividade registada segundo as salvaguardas de manutenção, não a definição do sensor.",
            "bullet1": "Ativar ou desativar controla se o sensor participa no processamento normal; não elimina o histórico."
          },
          "mqtt": {
            "title": "Sensores e associações MQTT",
            "bullet4": "As mensagens de segurança retidas são rejeitadas por defeito, para evitar a repetição após um reinício.",
            "bullet3": "Os tópicos partilhados podem exigir um ID de sensor correspondente, para que uma mensagem chegue apenas à associação a que se destina.",
            "warning": "Nunca publique comandos, credenciais, leituras de etiquetas nem eventos de sensores de alarme ativos com a marca retain do MQTT.",
            "bullet1": "Uma associação por sensor subscreve um tópico exato e não reservado e mapeia os valores de texto ou JSON configurados.",
            "bullet2": "Os mapeamentos de texto são exatos e, por defeito, sensíveis a maiúsculas e minúsculas. Os caminhos JSON são caminhos simples de propriedades separados por pontos, não expressões JSONPath completas.",
            "bullet5": "Os dados malformados, sem mapeamento, não correspondentes, retidos ou sem subscrição não disparam o alarme; consulte o Diagnóstico MQTT para ver o motivo seguro.",
            "body": "O MQTT pode entregar eventos de sensores genéricos normalizados ou dados simples de estado por sensor. Ambos os caminhos entram no circuito normal de sensores geridos."
          },
          "unmanaged": {
            "title": "Origens de atividade não geridas",
            "bullet2": "Promova uma origem apenas depois de identificar a sua proveniência, o tipo e a zona pretendida.",
            "bullet1": "Ficam visíveis para revisão e diagnóstico, mas não são automaticamente fiáveis como sensores de alarme normais.",
            "bullet3": "As políticas de promoção automática devem limitar-se a transportes fiáveis e a eventos normalizados bem formados.",
            "body": "As linhas não geridas apareceram na atividade ou nas estatísticas, mas ainda não têm um registo de sensor gerido canónico.",
            "warning": "Um ID desconhecido pode ser ruído, uma integração desatualizada ou uma origem de eventos não fiável. Investigue-o antes de o promover."
          },
          "externalEvents": {
            "title": "Normalização de eventos externos",
            "bullet3": "A pré-visualização valida o mapeamento sem submeter um evento de alarme.",
            "bullet4": "O tratamento de sensores desconhecidos determina se uma nova identidade é ignorada, revista ou promovida.",
            "warning": "Normalize apenas eventos de integrações fiáveis. Caso contrário, um evento do Home Assistant pode tornar-se uma entrada do alarme.",
            "bullet2": "Use um ID de sensor estático para uma origem dedicada ou um caminho dinâmico para um fluxo de eventos fiável com vários sensores.",
            "body": "Um mapeamento de evento externo escuta um tipo de evento do Home Assistant e converte os seus campos num evento de sensor do RUBISE normalizado.",
            "bullet1": "Configure o tipo de evento e os caminhos de propriedades do ID do sensor e do evento; o nome, o tipo, o estado e a data e hora são opcionais."
          },
          "testing": {
            "title": "Adicionar e testar um sensor em segurança",
            "bullet4": "Mantenha um método de desarmar autorizado disponível durante todos os testes reais do alarme.",
            "warning": "As ferramentas de pré-visualização não alteram nada; Injetar atividade e os eventos reais das origens alteram.",
            "bullet1": "Use primeiro o emparelhamento RF, o Diagnóstico MQTT, o estado da entidade do Home Assistant ou o teste da própria integração de origem.",
            "bullet2": "Confirme o ID gerido, o tipo, o estado ativado, a zona, a participação nos modos e o mapeamento esperado de ativo/repouso.",
            "bullet3": "Faça o primeiro teste de atividade física com o alarme desarmado e verifique o histórico antes de testar num modo armado controlado.",
            "body": "Comece pelo responsável da origem, crie ou detete a identidade, verifique a associação e confirme a política antes de um teste com o alarme armado."
          },
          "pipeline": {
            "title": "O circuito normalizado de eventos",
            "bullet4": "Um evento normalizado pode atualizar o estado e o histórico sem disparar o alarme.",
            "bullet1": "O transporte da origem recebe um evento e depois resolve-o numa identidade de sensor gerida.",
            "bullet2": "O tipo do sensor e o evento mapeado determinam o comportamento ativo, inativo, aberto, fechado, detetado ou em repouso.",
            "bullet3": "O estado ativado, a colocação só de alerta, a pertença à zona, a política do modo, o atraso de entrada e outras salvaguardas decidem o resultado.",
            "body": "O RUBISE traduz cada origem suportada num evento de sensor normalizado antes de aplicar as regras de sensor, zona, modo e alarme."
          },
          "identity": {
            "title": "Identidade do sensor e IDs estáveis",
            "bullet1": "Alterar um nome a apresentar não altera o ID do sensor.",
            "bullet3": "A eliminação gerida completa remove as referências próprias e liberta o ID para reutilização deliberada.",
            "warning": "Não codifique PIN, etiquetas, credenciais, coordenadas nem outros segredos em IDs ou nomes de sensores.",
            "bullet2": "Várias associações podem alimentar a mesma identidade gerida quando representam o mesmo sensor físico.",
            "body": "O ID do sensor é o contrato interno do RUBISE entre as associações, as zonas, os modos, o histórico, os alertas, as receitas e as integrações."
          },
          "states": {
            "title": "Tipos, estados e eventos do sensor",
            "bullet1": "As origens de porta, contacto e janela mapeiam-se normalmente em aberto e fechado.",
            "bullet4": "Os tipos desconhecidos são tratados com prudência até o seu significado ser configurado.",
            "bullet3": "Fumo, monóxido de carbono, água e vibração devem usar mapeamentos explícitos de detetado/repouso ou molhado/seco.",
            "bullet5": "Os eventos de comando e de botão exigem uma política explícita antes de poderem pedir ações de alarme, de SOS ou de receitas.",
            "bullet2": "As origens de movimento e PIR mapeiam-se normalmente em ativo e inativo; a atividade repetida pode ser agrupada na visualização sem atrasar o primeiro evento de alarme.",
            "body": "O tipo de sensor dá significado aos eventos. As portas e os contactos têm estado; o movimento, a vibração, o fumo, a água e as entradas remotas podem usar semânticas diferentes de ativo e de repouso."
          },
          "sosRecipes": {
            "title": "SOS, Receitas e entradas remotas",
            "bullet3": "Aos sensores de comando e de botão deve atribuir-se uma finalidade clara, para evitar ações duplicadas.",
            "body": "As origens de emergência e os disparadores de automatização usam políticas explícitas por cima da identidade do sensor gerido.",
            "bullet1": "As origens de SOS / Coação são configuradas em separado e podem ser só de emergência ou participar também no alarme.",
            "warning": "Teste as entradas de emergência e de automatização só depois de avisar todas as pessoas que possam receber notificações ou ações de equipamento.",
            "bullet2": "Os Disparadores de armar inteligente podem pedir o armar através do circuito normal do alarme; nunca contornam as suas regras de estado e de autorização."
          },
          "history": {
            "title": "Histórico, estatísticas e mapa de calor",
            "bullet4": "O Histórico do alarme regista os resultados do alarme, não todas as mensagens ao nível do transporte.",
            "bullet3": "O diagnóstico RF e os registos das origens podem reter o contexto de transporte em separado do histórico normal dos sensores.",
            "bullet2": "Repor estatísticas, limpar o histórico de atividade, limpar o mapa de calor e a eliminação gerida são operações distintas.",
            "bullet1": "O agrupamento de atividade altera apenas a apresentação; o primeiro evento normalizado continua a chegar imediatamente à avaliação do alarme.",
            "body": "A atividade dos sensores alimenta a atividade recente, o histórico dos sensores, as estatísticas, a análise do mapa de calor e o contexto dos incidentes de alarme."
          },
          "rf": {
            "title": "Sensores RF integrados e externos",
            "warning": "Confirme o protocolo, o código, o tipo de sensor e a zona antes de testar uma origem RF com o alarme armado.",
            "bullet3": "Os Eventos de compatibilidade externos são só de saída e nunca são aceites de volta no RUBISE como observações RF.",
            "bullet4": "Eliminar um sensor RF integrado remove o respetivo registo emparelhado do RF Bridge através do gestor que o detém.",
            "bullet1": "Edite aqui o nome ou o tipo geridos; os metadados RF integrados são sincronizados de volta para o registo emparelhado.",
            "bullet2": "Os sensores binários RF opcionais do Home Assistant são espelhos de compatibilidade, não uma segunda origem que deva ser devolvida ao RUBISE.",
            "body": "Emparelhe e diagnostique os sensores integrados de 433 MHz no RF Bridge. O registo emparelhado é espelhado no Gestor de sensores com o mesmo ID de sensor estável."
          },
          "alerts": {
            "title": "Alertas de sensores e sensores só de alerta",
            "bullet2": "A atividade só de alerta pode continuar a aparecer no histórico e no diagnóstico dos sensores.",
            "bullet3": "Os horários, os intervalos entre alertas, os destinos e o comportamento do envio pertencem à regra dos Alertas de sensores.",
            "warning": "Mover um sensor protegido para só de alerta retira-o do disparo do alarme em todos os modos.",
            "body": "Os Alertas de sensores podem notificar a atividade dos sensores independentemente do ciclo de vida principal do alarme.",
            "bullet1": "A zona oculta só de alerta mantém um sensor disponível para os Alertas de sensores, excluindo-o do disparo normal do alarme."
          }
        },
        "snapshot": {
          "managed": "Sensores geridos",
          "enabled": "Sensores ativados",
          "alertOnly": "Sensores só de alerta",
          "unassigned": "Sensores não atribuídos",
          "externalMappings": "Mapeamentos de eventos externos",
          "unmanaged": "Origens de atividade não geridas"
        },
        "intro": "Compreenda a identidade dos sensores, a propriedade das origens, as associações, a participação no alarme, o teste e a remoção segura no RUBISE Home Alarm.",
        "safetyNote": "As alterações aos sensores podem mudar o que dispara o alarme. Reveja a zona, o estado ativado, as associações e a participação nos modos do sensor antes de depender dele."
      },
      "cameras": {
        "snapshot": {
          "managed": "Câmaras geridas",
          "alerts": "Canais com alertas ativados",
          "alarm": "Canais com alarme ativado"
        },
        "related": {
          "sensors": "Abrir Sensores",
          "zones": "Abrir Zonas",
          "modes": "Abrir Modos",
          "alerts": "Abrir Alertas de sensores",
          "cameras": "Abrir as Câmaras"
        },
        "sections": {
          "testing": {
            "title": "Teste",
            "bullet1": "O teste não suprime o processamento real do alarme. Teste com cuidado com o alarme armado.",
            "bullet2": "Verifique a última deteção, a disponibilidade da origem, a profundidade da fila e o estado da reconexão ONVIF.",
            "body": "Execute o teste passivo de deteção da câmara, dispare Pessoa e Movimento genérico em separado e confirme que só o sensor Pessoa configurado entra no caminho do alarme."
          },
          "privacy": {
            "title": "Privacidade",
            "warning": "Não coloque URL de transmissão com palavras-passe em nomes de câmaras, tópicos nem etiquetas de origens manuais.",
            "body": "O RUBISE guarda a identidade da câmara, o tipo de deteção, a data e hora e o contexto do alarme. Não grava vídeo, áudio, rostos nem capturas de configuração."
          },
          "onvif": {
            "title": "ONVIF direto",
            "bullet1": "Detete um dispositivo local ou introduza o seu endereço IP privado e porta, teste as credenciais e depois reveja os perfis e os tópicos.",
            "bullet3": "As credenciais ficam na entrada de configuração do HA, não no registo de câmaras do RUBISE nem na cópia de segurança portátil dos Sensores.",
            "bullet2": "Os tópicos diretos começam só como diagnóstico. Observe o tópico real e o item booleano exato antes de promover um canal Pessoa.",
            "warning": "Uma ligação ONVIF falhada afeta apenas essa câmara direta; volte a associar as credenciais depois de restaurar noutra instalação do HA.",
            "body": "Use as entidades ONVIF do HA quando a câmara já estiver configurada no Home Assistant. O ONVIF direto destina-se a câmaras locais que precisam de um caminho de eventos próprio."
          },
          "sources": {
            "title": "Origens da câmara",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC e capturas são caminhos de multimédia, não origens de deteção.",
            "bullet1": "Use a associação manual para NVR, entidades de modelo e análises fora do dispositivo da câmara. Separe um canal no Gestor de sensores quando precisar de outra zona.",
            "body": "Os dispositivos de câmara do Home Assistant expõem automaticamente os sensores binários e as entidades de eventos do mesmo dispositivo, incluindo dispositivos com vários perfis de vídeo ONVIF."
          },
          "overview": {
            "title": "Propriedade da câmara",
            "body": "Uma câmara é um dispositivo com capacidades independentes de multimédia e de deteção. O RUBISE consome os metadados de deteção; o Home Assistant e a integração da câmara são donos do vídeo, dos codecs, das transmissões e dos controlos do fabricante."
          },
          "alerts": {
            "title": "Alertas e estado",
            "bullet1": "O Estado do sistema avisa quando falta ou está indisponível uma origem de deteção de câmara ativada e em uso.",
            "body": "Alerta e Disparo do alarme são controlos de canal independentes. As regras de Alertas de sensores podem visar canais exatos de um Sensor de câmara. Só o facto de o multimédia estar offline não revoga uma entidade de deteção saudável."
          },
          "media": {
            "title": "Multimédia e controlos",
            "bullet2": "Use a integração do HA que é dona da câmara para os controlos do fabricante e as definições de transmissão.",
            "bullet1": "Uma origem só de vídeo não pode disparar um alarme sem uma entidade de deteção.",
            "body": "Abrir câmara usa a vista de câmara do Home Assistant. Tirar captura pede uma imagem pontual através do proxy do HA, para a configuração, e não a guarda no RUBISE."
          },
          "recovery": {
            "title": "Reparação e recuperação",
            "bullet2": "As cópias de segurança portáteis dos Sensores contêm os metadados e os canais das câmaras, mas não as palavras-passe do ONVIF direto.",
            "bullet1": "As câmaras desativadas mantêm os registos, mas não processam eventos. As câmaras excluídas ficam fora da deteção ativa.",
            "body": "Atualize as capacidades para adicionar novas entidades de deteção do HA sem substituir as associações existentes. Volte a associar um canal existente para preservar o seu ID no Gestor de sensores."
          },
          "personOnly": {
            "title": "Configuração do alarme só com Pessoa",
            "warning": "Os canais novos são observados de forma passiva; os encaminhamentos de alertas e de alarme começam desativados.",
            "bullet1": "Deixe o Movimento genérico apenas observado ou ative os Alertas de sensores sem ativar o disparo do alarme.",
            "bullet2": "O nome de um canal pode sugerir deteção de Pessoa, mas não prova que os eventos são entregues. Verifique primeiro uma transição real.",
            "body": "Registe a câmara, ative o Disparo do alarme no canal Pessoa observado e atribua o respetivo Sensor de câmara gerido a uma zona de entrada em Sensores ou Zonas. Escolha aí a participação nos modos armados."
          }
        },
        "title": "Ajuda das Câmaras",
        "intro": "Ligue as deteções das câmaras ao RUBISE sem passar o transporte de vídeo nem a análise para a integração do alarme.",
        "safetyNote": "As alterações à deteção das câmaras podem afetar a cobertura do alarme. Verifique a origem exata de Pessoa e a sua zona antes de depender dela."
      }
    },
    "notificationDependencyHealth": {
      "action": "Rever dispositivos removidos",
      "notifications": "{{count}} rotas de notificação são afetadas por dispositivos removidos. Reveja o restauro ou substitua as rotas.",
      "notifications_one": "{{count}} rota de notificação é afetada por dispositivos removidos. Reveja o restauro ou substitua a rota.",
      "recipes": "{{count}} dependências de notificação de armar inteligente ou de Armar rápido são afetadas por dispositivos removidos.",
      "recipes_one": "{{count}} dependência de notificação de armar inteligente ou de Armar rápido é afetada por dispositivos removidos.",
      "sos": "{{count}} dependências de envio de SOS ou de dispositivos de confiança são afetadas por dispositivos removidos. A autoridade de segurança exige nova aprovação manual.",
      "sos_one": "{{count}} dependência de envio de SOS ou de dispositivo de confiança é afetada por dispositivos removidos. A autoridade de segurança exige nova aprovação manual."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Pré-visualizar recuperação",
        "package": "Importar pacote encriptado",
        "export": "Exportar pacote encriptado",
        "apply": "Restaurar entradas correspondentes",
        "raw": "Restaurar cofre em bruto e chave",
        "download": "Transferir pacote encriptado"
      },
      "title": "Recuperação do cofre de impressões digitais",
      "raw": {
        "vault": "Ficheiro em bruto do cofre de impressões digitais",
        "key": "Ficheiro em bruto da chave do cofre de impressões digitais"
      },
      "package": {
        "file": "Pacote de recuperação encriptado",
        "passphrase": "Frase-passe do pacote de recuperação",
        "newPassphrase": "Nova frase-passe do pacote de recuperação"
      },
      "errors": {
        "fileRequired": "Escolha todos os ficheiros de recuperação necessários.",
        "fileTooLarge": "Os ficheiros de recuperação de impressões digitais têm de ter 4 MB ou menos."
      },
      "preview": "Correspondências {{matched}}, conflitos {{conflicts}}, ignorados {{ignored}}.",
      "exported": "Pacote de recuperação de impressões digitais encriptado transferido.",
      "acknowledgement": "Compreendo que esta operação manuseia material de autorização de módulos reutilizável.",
      "description": "Recupere o material de autorização reutilizável dos módulos Grow separadamente das cópias de segurança portáteis normais.",
      "restored": "As entradas do cofre em falta correspondentes foram restauradas. Cada leitor afetado exige agora uma nova verificação em direto.",
      "warning": "Este material pode autorizar módulos de impressões digitais protegidos. Guarde os pacotes exportados offline e nunca os inclua em diagnósticos nem em cópias de segurança normais."
    },
    "mqttWizard": {
      "title": "Adicionar sensor MQTT",
      "steps": {
        "confirm": "Confirmar",
        "details": "Nome",
        "done": "Concluído",
        "listen": "Escutar",
        "ecosystem": "Tipo de dispositivo",
        "import": "Escolher dispositivos",
        "test": "Testar",
        "protect": "Proteger"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensores recebidos por um recetor de rádio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Sensores Shelly de porta, janela e movimento e entradas Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Interruptores e entradas Tasmota ligados a um contacto de porta, janela ou movimento."
        },
        "generic": {
          "name": "Outro dispositivo",
          "description": "Qualquer outro dispositivo: introduza o tópico a escutar."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Sensores Zigbee através do Zigbee2MQTT. Também os pode importar todos de uma vez."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Sensores de 433 MHz recebidos por um Sonoff RF Bridge com Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Sensores binários ESPHome que publicam para o MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Sensores de 433 MHz recebidos por um OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Dispositivo",
        "topic": "Tópico",
        "code": "Código",
        "sensorType": "Tipo de sensor",
        "name": "Nome",
        "sensorId": "ID do sensor",
        "stateField": "Campo de estado",
        "health": "Comunicação do estado de saúde",
        "learnTopic": "Tópico a escutar",
        "baseTopicHelp": "Normalmente zigbee2mqtt.",
        "baseTopic": "Tópico base do Zigbee2MQTT",
        "sensorIdHelp": "Letras minúsculas, números e sublinhados.",
        "learnTopicHelp": "Por exemplo home/garagem/#. Não é permitido um caractere universal para todo o broker.",
        "protection": "Proteção",
        "advanced": "Avançado"
      },
      "actions": {
        "listen": "Iniciar escuta",
        "stop": "Parar",
        "back": "Anterior",
        "next": "Seguinte",
        "add": "Adicionar sensor",
        "refresh": "Atualizar",
        "useSecondCode": "Usar",
        "finish": "Concluir",
        "saving": "A guardar…",
        "addAnother": "Adicionar outro",
        "listenAgain": "Escutar de novo",
        "importDevices": "Importar dispositivos",
        "importSelected": "Importar {{count}}",
        "importSelected_one": "Importar {{count}}",
        "swap": "Trocar os dois valores",
        "advanced": "Configurar manualmente",
        "turnOnInput": "Ativar a entrada de sensores MQTT",
        "walkTest": "Executar um teste de passagem completo"
      },
      "values": {
        "open": "Aberto",
        "closed": "Fechado",
        "detected": "Detetado",
        "clear": "Em repouso",
        "active": "Ativo",
        "inactive": "Inativo",
        "wet": "Molhado",
        "dry": "Seco"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "nenhum",
        "tamper": "antissabotagem",
        "signal": "sinal",
        "battery": "bateria"
      },
      "badges": {
        "likely": "Mais provável",
        "alreadyAdded": "Já adicionado",
        "bothStates": "Os dois estados foram vistos",
        "messages": "{{count}} mensagens",
        "messages_one": "{{count}} mensagem"
      },
      "codeLabel": "Código {{code}}",
      "errors": {
        "nameRequired": "Introduza um nome.",
        "unknown_preset": "Tipo de dispositivo desconhecido.",
        "invalid_topic": "O tópico não é válido.",
        "nothingSelected": "Escolha pelo menos um dispositivo.",
        "topic_required": "Introduza um tópico a escutar.",
        "invalid_base_topic": "O tópico base não é válido.",
        "sensor_id_exists": "Já existe um sensor com este ID.",
        "generic": "Não foi possível configurar o sensor MQTT.",
        "noActiveValue": "Não foi capturado nenhum valor para o estado disparado.",
        "binding_overlap": "Outro sensor já usa este tópico e valor.",
        "idFormat": "Use letras minúsculas, números e sublinhados no ID do sensor.",
        "topic_too_broad": "Esse tópico escutaria todo o broker. Use um tópico mais restrito.",
        "mqtt_unavailable": "A ponte MQTT não está em execução. Ative primeiro a ponte MQTT no Gestor MQTT.",
        "zigbee2mqtt_devices_unavailable": "O Zigbee2MQTT não respondeu. Verifique o tópico base e se o Zigbee2MQTT está em execução.",
        "mqtt_bridge_off": "A entrada de sensores MQTT está desativada. Ative-a primeiro.",
        "unknown_zone": "Essa zona já não existe. Escolha outra.",
        "invalid_protection": "Escolha como o sensor deve proteger a sua casa.",
        "ha_mqtt_not_set_up": "A integração MQTT do Home Assistant não está configurada. Adicione-a primeiro em Definições → Dispositivos e serviços.",
        "broker_disconnected": "O Home Assistant não está ligado ao broker MQTT. Verifique o broker e a integração MQTT."
      },
      "listenEnded": "Escuta parada",
      "confirmed": "Os dois estados foram confirmados.",
      "waiting": "A aguardar o sensor…",
      "done": "{{count}} sensor(es) adicionado(s).",
      "done_one": "{{count}} sensor adicionado.",
      "listening": "A escutar… faltam {{seconds}} s",
      "autoClears": "Volta sozinho ao repouso após {{seconds}} s",
      "loadingDevices": "A ler a lista de dispositivos do Zigbee2MQTT…",
      "noDevices": "Não foram encontrados sensores Zigbee2MQTT suportados.",
      "willTurnOnInput": "A entrada de sensores MQTT será ativada quando guardar.",
      "nothingHeard": "Não se ouviu nada. Verifique o tipo de dispositivo e escute de novo.",
      "triggerNow": {
        "openmqttgateway": "Agora dispare o sensor: abra a porta ou prima o botão do comando.",
        "rtl_433": "Agora dispare o sensor: abra a porta ou prima o botão do comando.",
        "generic": "Agora dispare o sensor. Os dispositivos que enviarem uma mensagem aparecem abaixo.",
        "tasmota": "Agora dispare o sensor: abra a porta ou a janela, ou prima o botão.",
        "esphome": "Agora dispare o sensor: abra a porta ou a janela ou passe junto ao sensor de movimento.",
        "shelly": "Agora dispare o sensor: abra a porta ou a janela ou passe junto ao sensor de movimento.",
        "zigbee2mqtt": "Agora dispare o sensor: abra a porta ou a janela, passe à frente do sensor de movimento ou prima o botão.",
        "tasmota_rf": "Agora dispare o sensor: abra a porta ou prima o botão do comando. Os sensores RF repetem o código várias vezes; é normal."
      },
      "unconfirmedNote": "Só foi visto um estado. Pode continuar, mas verifique primeiro os valores.",
      "inputOff": "A entrada de sensores MQTT está desativada, por isso os sensores MQTT ainda não chegam ao alarme.",
      "doOpposite": "Agora faça o contrário (feche a porta ou a janela) para que o RUBISE possa confirmar os dois estados.",
      "ecosystemIntro": "De onde envia o sensor as suas mensagens MQTT? O RUBISE preenche o tópico e os valores por si.",
      "importIntro": "Escolha os sensores a adicionar. Cada um fica com o campo de estado, os valores de aberto/fechado, a disponibilidade e a bateria configurados por si.",
      "secondCode": "Outro código ({{code}}) chegou logo a seguir a este. Se este é um sensor de porta com códigos separados de aberto e fechado, use-o como o código de fechado.",
      "readiness": {
        "blocked": {
          "input": "A entrada de sensores MQTT está desativada, por isso os sensores MQTT ainda não chegam ao alarme.",
          "broker": "O Home Assistant não consegue alcançar o seu broker MQTT neste momento.",
          "haMqtt": "A integração MQTT do Home Assistant ainda não está configurada, por isso o RUBISE não consegue ouvir nenhum dispositivo MQTT."
        },
        "haMqtt": {
          "fix": "Configurar MQTT",
          "label": "Integração MQTT do Home Assistant",
          "help": "Adicione a integração MQTT (por exemplo com o add-on do broker Mosquitto) em Definições → Dispositivos e serviços."
        },
        "title": "Antes de começar",
        "broker": {
          "fix": "Abrir definições do MQTT",
          "label": "Ligado ao broker MQTT",
          "help": "Verifique se o broker está em execução e se o endereço, o nome de utilizador e a palavra-passe da integração MQTT estão corretos."
        },
        "input": {
          "label": "Entrada de sensores MQTT do RUBISE",
          "help": "Ativa a ponte MQTT e as associações por sensor."
        },
        "allReady": "O MQTT está ligado e a entrada de sensores está ativada."
      },
      "test": {
        "waiting": "A aguardar o sensor…",
        "message": "uma mensagem",
        "received": "Recebido: {{state}}",
        "policyOff": "Ignorado quando armado: {{modes}}.",
        "policyInstant": "{{mode}}: o alarme soa de imediato.",
        "trigger": {
          "moment": "Agora dispare uma vez. O RUBISE mostra aqui quando o ouvir.",
          "stateful": "Agora abra e feche uma vez. O RUBISE mostra aqui quando o ouvir."
        },
        "policyNotify": "Notifica {{group}} a qualquer momento e nunca faz soar o alarme.",
        "policyDelay": "{{mode}}: tem {{seconds}} s para desarmar antes de o alarme soar.",
        "triggerMany": "Dispare cada sensor uma vez. Cada um recebe um visto quando o RUBISE o ouvir.",
        "sensorAlertsOn": "Os Alertas de sensores estavam desativados e agora estão ativados, para que as notificações de perigo possam ser enviadas."
      },
      "protect": {
        "none": "Sem zona",
        "suggested": "Sugerido",
        "notify": "Notificar-me a qualquer momento",
        "noAlarmType": "Os botões e os comandos nunca fazem soar o alarme; use-os nas Receitas.",
        "noneHelp": "Não recomendado: o sensor conta em todos os modos de armar, com o atraso de entrada próprio de cada modo.",
        "noneWarning": "Sem uma zona, este sensor fica ativo em todos os modos de armar: {{summary}}.",
        "noTargets": "Ainda não há ninguém em {{group}}, por isso as notificações não iriam para lado nenhum. Adicione um telemóvel em Notificações.",
        "notifyHelp": "Nunca faz soar o alarme. Envia uma notificação a {{group}} sempre que dispara, armado ou não.",
        "introHazard": "Os sensores de fumo, fuga e CO normalmente notificam-no a qualquer momento em vez de fazerem soar o alarme de intrusão.",
        "intro": "Como deve este sensor proteger a sua casa? A linha sob cada opção mostra o que faz em cada modo de armar."
      }
    },
    "zonePolicy": {
      "off": "Desligado",
      "instant": "Instantâneo",
      "delay": "{{seconds}} s para desarmar",
      "unassignedWarning": "Sem zona: ativo em todos os modos de armar, com o atraso próprio de cada modo. Escolha uma zona em Zonas.",
      "autoZone": "O RUBISE colocou {{sensor}} na zona {{zone}} quando deu sinal pela primeira vez.",
      "changeZone": "Mudar de zona"
    }
  },
  "history": {
    "title": "Histórico do alarme",
    "subtitle": "Registo de eventos · atividade de sensores · repetição",
    "panelFailed": "Não foi possível carregar o painel Histórico do alarme",
    "loading": "A carregar...",
    "failedToLoad": "Falha ao carregar",
    "failedToLoadData": "Falha ao carregar os dados",
    "retry": "Tentar de novo",
    "refresh": "Atualizar",
    "csvLabel": "CSV",
    "exportCsv": "Exportar CSV",
    "print": "Imprimir",
    "choosePrint": "Escolha o que imprimir",
    "theme": "Tema",
    "noDataTitle": "Ainda sem dados",
    "noDataDetail": "Os eventos aparecerão aqui à medida que o seu sistema de alarme for usado.",
    "newActivity": "Nova atividade do alarme detetada",
    "dismiss": "Dispensar",
    "tabs": {
      "timeline": "Cronologia",
      "timelineShort": "Hora",
      "alarms": "Alarmes",
      "alarmsShort": "Alrm",
      "sensors": "Sensores",
      "sensorsShort": "Sens",
      "users": "Utilizadores",
      "usersShort": "Util",
      "heatmap": "Mapa de calor",
      "heatmapShort": "Calor",
      "maintenance": "Manutenção",
      "maintenanceShort": "Manut"
    },
    "date": {
      "today": "Hoje"
    },
    "common": {
      "unknown": "Desconhecido",
      "unknownMode": "Modo desconhecido",
      "unknownSensor": "Sensor desconhecido",
      "unknownAction": "ação desconhecida",
      "eventSingular": "{{count}} eventos",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventos",
      "eventPlural_one": "{{count}} evento",
      "triggerSingular": "{{count}} disparos",
      "triggerSingular_one": "{{count}} disparo",
      "triggerPlural": "{{count}} disparos",
      "triggerPlural_one": "{{count}} disparo",
      "itemSingular": "{{count}} itens correspondentes",
      "itemSingular_one": "{{count}} item correspondente",
      "itemPlural": "{{count}} itens correspondentes",
      "itemPlural_one": "{{count}} item correspondente",
      "itemForDaySingular": "{{count}} itens correspondentes neste dia",
      "itemForDaySingular_one": "{{count}} item correspondente neste dia",
      "itemForDayPlural": "{{count}} itens correspondentes neste dia",
      "itemForDayPlural_one": "{{count}} item correspondente neste dia",
      "noEvents": "Sem eventos"
    },
    "themes": {
      "light": "Claro",
      "dark": "Escuro",
      "system": "Sistema"
    },
    "themeFamilies": {
      "current": "Tema atual",
      "blue": "Azul / Predefinido",
      "noir": "Noir",
      "red": "Vermelho",
      "gold": "Dourado",
      "green": "Verde",
      "pink": "Rosa",
      "barebones": "Essencial"
    },
    "modes": {
      "disarmed": "Desarmado",
      "armed_home": "Casa",
      "armed_away": "Ausente",
      "armed_night": "Noite",
      "armed_vacation": "Férias",
      "armed_custom_bypass": "Exclusão personalizada",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "A armar"
    },
    "contexts": {
      "instant": "Instantâneo",
      "triggered": "Disparado"
    },
    "results": {
      "success": "sucesso",
      "failure": "falha",
      "blocked": "bloqueado",
      "warn": "aviso",
      "cancelled": "cancelado"
    },
    "actions": {
      "arm_home": "Armar (casa)",
      "arm_away": "Armar (ausente)",
      "arm_night": "Armar (noite)",
      "arm_vacation": "Armar (férias)",
      "arm_custom_bypass": "Armar (exclusão personalizada)",
      "disarm": "Desarmar",
      "set_pin": "Definir PIN",
      "set_delays": "Definir atrasos",
      "failed_pin": "PIN falhado",
      "locked_out": "Bloqueio do sistema",
      "locked": "Rejeitado (sistema bloqueado)",
      "command_pin_cancelled": "Introdução de PIN cancelada",
      "history_purge_recoverable": "Histórico eliminado",
      "history_cleanup": "Limpeza do histórico",
      "history_restore": "Histórico restaurado",
      "history_recovery_deleted": "Cópia de recuperação eliminada",
      "history_settings_update": "Definições do histórico atualizadas",
      "armed_with_open_sensors": "Armado com sensores abertos",
      "entry_delay_started": "Atraso de entrada iniciado",
      "configuration_updated": "Configuração atualizada",
      "configuration_auto_configured": "Sensor configurado automaticamente",
      "configuration_created": "Item de configuração criado",
      "configuration_deleted": "Item de configuração eliminado",
      "tag_run": "Etiqueta usada"
    },
    "timeline": {
      "filters": {
        "trigger": "Disparo do alarme",
        "trigger_event": "Sensor disparado",
        "sensor": "Evento de sensor",
        "user": "Armar / Desarmar",
        "system": "Sistema"
      },
      "types": {
        "trigger": "Disparo do alarme",
        "trigger_event": "Sensor disparado",
        "sensor": "Evento de sensor",
        "user": "Ação do utilizador",
        "system": "Evento do sistema"
      },
      "openCalendar": "Abrir calendário",
      "calendar": "Calendário",
      "noMatchingEvents": "Nenhum evento corresponde aos filtros atuais.",
      "replay": "Repetição",
      "session": "Sessão",
      "details": {
        "mode": "Modo",
        "sensor": "Sensor",
        "events": "Eventos",
        "closed": "Fechado",
        "zone": "Zona",
        "context": "Contexto",
        "id": "ID",
        "type": "Tipo",
        "event": "Evento",
        "state": "Estado",
        "time": "Hora",
        "user": "Utilizador",
        "action": "Ação",
        "result": "Resultado",
        "details": "Detalhes"
      }
    },
    "alarms": {
      "noTriggers": "Ainda não há disparos do alarme registados.",
      "noSubEvents": "Não há subeventos registados."
    },
    "sensors": {
      "noActivity": "Ainda não há atividade de sensores registada."
    },
    "users": {
      "noActivity": "Ainda não há atividade de utilizadores registada.",
      "correctPinLockout": "PIN correto - bloqueio aplicado",
      "failedAttemptBefore": "{{count}} tentativas falhadas antes do código correto",
      "failedAttemptBefore_one": "{{count}} tentativa falhada antes do código correto",
      "failedAttemptsBefore": "{{count}} tentativas falhadas antes do código correto",
      "failedAttemptsBefore_one": "{{count}} tentativa falhada antes do código correto",
      "timestamp": "Data e hora",
      "userId": "ID do utilizador",
      "details": "Detalhes",
      "pinEntered": "PIN introduzido",
      "digits": "{{count}} dígitos",
      "digits_one": "{{count}} dígito",
      "note": "Nota",
      "validPinRejected": "PIN válido rejeitado - bloqueio do sistema ativo",
      "unknown": "Desconhecido",
      "pinFailures": "Falhas de PIN",
      "episode": "episódio {{number}}",
      "attemptSingular": "{{count}} tentativas",
      "attemptSingular_one": "{{count}} tentativa",
      "attemptPlural": "{{count}} tentativas",
      "attemptPlural_one": "{{count}} tentativa",
      "lockedDuration": "bloqueado {{duration}}",
      "noLockout": "sem bloqueio",
      "failedAttempts": "Tentativas falhadas",
      "systemLocked": "Sistema bloqueado",
      "duringLockout": "Durante o bloqueio",
      "correctPin": "PIN correto",
      "accessRejected": "Acesso rejeitado",
      "correctPinBadge": "PIN CORRETO"
    },
    "heatmap": {
      "noData": "Não há dados de sensores disponíveis para o mapa de calor.",
      "activeSensors": "Sensores ativos",
      "events": "Eventos",
      "anomalies": "Anomalias",
      "days": "{{count}} dias",
      "days_one": "{{count}} dia",
      "sensor": "Sensor",
      "eventSingular": "{{count}} eventos",
      "eventSingular_one": "{{count}} evento",
      "eventPlural": "{{count}} eventos",
      "eventPlural_one": "{{count}} evento",
      "noEvents": "sem eventos",
      "anomaly": "Anomalia",
      "lastSeen": "Visto pela última vez",
      "avgInterval": "Intervalo médio",
      "samples": "Amostras",
      "pattern": "Padrão",
      "activeDays": "Dias ativos",
      "totalEvents": "Total de eventos",
      "stateBreakdown": "Distribuição dos estados",
      "lessThanOneDay": "< 1 dia",
      "avgDays": "{{count}} dias",
      "avgDays_one": "{{count}} dia",
      "inRange": "{{count}} no intervalo",
      "inRange_one": "{{count}} no intervalo",
      "activeInRange": "Ativos no intervalo",
      "trackedAnalytics": "Análises acompanhadas",
      "hiddenRows": "Linhas ocultas",
      "showAllAnalytics": "Mostrar todas as linhas de análise",
      "showAllAnalyticsHelp": "Inclui as linhas de análise acompanhadas mesmo quando o sensor não teve atividade no intervalo selecionado.",
      "hide": "Ocultar",
      "hideFromHeatmap": "Ocultar do mapa de calor",
      "noActivityInRange": "Nenhum sensor teve atividade no intervalo selecionado de {{days}} dias. Use Mostrar todas as linhas de análise para rever sensores acompanhados mais antigos.",
      "status": {
        "current": "Atual",
        "inactive": "Inativo",
        "removed": "Removido",
        "history_only": "Só histórico",
        "analytics_only": "Só análise",
        "hidden": "Oculto"
      }
    },
    "calendar": {
      "previousMonth": "Mês anterior",
      "nextMonth": "Mês seguinte",
      "close": "Fechar",
      "latest": "Mais recente",
      "activeDaySingular": "{{count}} dias ativos este mês",
      "activeDaySingular_one": "{{count}} dia ativo este mês",
      "activeDayPlural": "{{count}} dias ativos este mês",
      "activeDayPlural_one": "{{count}} dia ativo este mês",
      "noActivityThisMonth": "Sem atividade este mês",
      "jumpHere": "{{date}} - ir para aqui",
      "weekdays": {
        "su": "D",
        "mo": "S",
        "tu": "T",
        "we": "Q",
        "th": "Q",
        "fr": "S",
        "sa": "S",
        "mon": "Seg",
        "tue": "Ter",
        "wed": "Qua",
        "thu": "Qui",
        "fri": "Sex",
        "sat": "Sáb",
        "sun": "Dom"
      }
    },
    "replay": {
      "title": "Modo de repetição",
      "stop": "Parar",
      "noEvents": "Não há eventos para repetir."
    },
    "printDialog": {
      "title": "Imprimir {{title}}",
      "description": "Escolha os dias e os tipos de itens a incluir antes de a pré-visualização de impressão ser gerada.",
      "allDays": "Todos os dias",
      "latest7": "Últimos 7 dias",
      "latest30": "Últimos 30 dias",
      "clearDays": "Limpar dias",
      "allTypes": "Todos: {{type}}",
      "clearTypes": "Limpar: {{type}}",
      "daysHelp": "Reduza o arquivo apenas às datas que realmente quer em papel.",
      "typesHelp": "Mantenha apenas as categorias de linhas que interessam a este relatório.",
      "noFilters": "Este separador não oferece de momento filtros de impressão adicionais, por isso será impressa toda a vista.",
      "cancel": "Cancelar",
      "print": "Imprimir",
      "defaultRecentNote": "Por omissão, os últimos 7 dias, para que a pré-visualização de impressão fique leve. Mude para todos os dias sempre que precisar do arquivo completo.",
      "allRowsSummary": "Todas as linhas do separador atual",
      "allDaysSummary": "todos os dias",
      "allTypesSummary": "todos os tipos de itens",
      "unableToPrepare": "Não foi possível preparar os filtros de impressão",
      "printFailed": "A impressão falhou",
      "noDataForView": "Não há dados para esta vista.",
      "documentTitle": "Histórico do alarme - {{title}}",
      "eventLog": "Registo de eventos do RUBISE Home Alarm",
      "printed": "Impresso {{time}}",
      "rows": "Linhas: {{count}}",
      "rows_one": "Linhas: {{count}}",
      "footer": "Gerado pelo painel Histórico do RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Cronologia",
      "alarms": "Alarmes",
      "sensors": "Sensores",
      "users": "Utilizadores",
      "heatmap": "Mapa de calor ({{days}} dias)",
      "days": "Dias",
      "itemTypes": "Tipos de itens",
      "timelineItemTypes": "Tipos de itens da cronologia",
      "alarmItemTypes": "Tipos de itens de alarme",
      "sensorEventTypes": "Tipos de eventos de sensores",
      "userActionTypes": "Tipos de ações de utilizadores",
      "daysColumns": "Dias / colunas",
      "sensorStatus": "Estado dos sensores",
      "triggerSummary": "Resumo dos disparos",
      "anomalySensors": "Sensores com anomalia",
      "activeSensors": "Sensores ativos",
      "idleSensors": "Sensores inativos",
      "statusAnomaly": "Anomalia",
      "statusActive": "Ativo",
      "statusIdle": "Inativo"
    },
    "csv": {
      "ts": "Data e hora",
      "type": "Tipo",
      "title": "Título",
      "start": "Início",
      "mode": "Modo",
      "initialSensor": "Sensor inicial",
      "eventTs": "Data e hora do evento",
      "eventSensor": "Sensor do evento",
      "zone": "Zona",
      "context": "Contexto",
      "day": "Dia",
      "sensorId": "ID do sensor",
      "sensorName": "Nome do sensor",
      "sensorType": "Tipo de sensor",
      "event": "Evento",
      "state": "Estado",
      "userId": "ID do utilizador",
      "userName": "Nome do utilizador",
      "action": "Ação",
      "result": "Resultado",
      "details": "Detalhes",
      "time": "Hora",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Visto pela última vez",
      "status": "Estado"
    },
    "maintenance": {
      "title": "Manutenção do histórico",
      "description": "Limpe a atividade antiga, gira a retenção e recupere alterações recentes de manutenção. A Cronologia continua a ser a vista principal do histórico.",
      "adminPin": "PIN de administrador",
      "retention": {
        "title": "Política de retenção",
        "description": "Escolha durante quanto tempo o RUBISE mantém o histórico visível e as cópias de recuperação. A retenção fica bloqueada em 30 dias ou mais, exceto os eventos de segurança, que podem ser mantidos para sempre com -1.",
        "security": "Dias de retenção dos eventos de segurança",
        "foreverHint": "Use -1 para manter os eventos de segurança para sempre. Qualquer outro valor é mantido em 30 dias ou mais.",
        "sensorActivity": "Dias de retenção da atividade de sensores",
        "heatmap": "Dias de retenção das análises do mapa de calor",
        "recovery": "Dias de eliminação recuperável",
        "minimumHelp": "Mínimo de 30 dias.",
        "recoveryHelp": "Mínimo de 30 dias. As cópias de recuperação expiram segundo esta política de retenção e não são eliminadas manualmente aqui.",
        "flushInterval": "Guardar o histórico a cada (segundos)",
        "flushIntervalHelp": "2-60 segundos; predefinição 10. Uma falha de energia pode perder histórico informativo por guardar. Os contadores de segurança e as confirmações de receção são guardados de imediato.",
        "mergeInterval": "Fundir o histórico a cada (minutos)",
        "mergeIntervalHelp": "1-1440 minutos; predefinição 15. As gravações do diário continuam durante as fusões.",
        "rfLearningHelp": "Estes intervalos aplicam-se também à aprendizagem RF. A retenção do histórico não elimina os dados de treino RF."
      },
      "counts": {
        "visibleEvents": "Eventos visíveis",
        "alarmTriggers": "Disparos do alarme",
        "sensorActivity": "Atividade de sensores",
        "sensorProfiles": "Perfis de sensores",
        "visible_events": "Eventos visíveis",
        "activity_days": "Dias de atividade",
        "activity_events": "Eventos de atividade",
        "user_activity_days": "Dias de atividade de utilizadores",
        "user_events": "Eventos de utilizadores",
        "alarm_triggers": "Disparos do alarme",
        "alarm_trigger_events": "Eventos de disparo",
        "sensor_stats": "Perfis de sensores",
        "activity_sessions": "Sessões de atividade",
        "heatmap_analytics": "Análises do mapa de calor",
        "security_events": "Eventos de segurança",
        "internalDiagnostics": "Diagnóstico interno"
      },
      "scopes": {
        "sensorActivity": "Atividade de sensores",
        "sensorActivityHelp": "Remove as linhas antigas de atividade de sensores da Cronologia e dos Sensores.",
        "heatmapAnalytics": "Análises do mapa de calor",
        "heatmapAnalyticsHelp": "Remove as análises antigas de perfis de sensores do Mapa de calor.",
        "securityEvents": "Eventos de segurança",
        "securityEventsHelp": "Inclui disparos do alarme e linhas de auditoria de utilizadores/administradores. Use apenas em manutenção deliberada."
      },
      "cleanup": {
        "title": "Assistente de limpeza",
        "description": "Pré-visualize os registos antigos antes da limpeza. É criada uma cópia de recuperação antes de qualquer remoção.",
        "olderThan": "Remover registos com mais de (dias)",
        "securityWarning": "O histórico de segurança é sensível para auditoria. Inclua-o apenas quando quiser limpar deliberadamente registos antigos de alarme e de utilizadores.",
        "confirmSecurity": "Compreendo que esta limpeza inclui eventos de segurança.",
        "olderThanHelp": "Mínimo de 14 dias. Pré-visualize primeiro para confirmar exatamente o que será removido.",
        "fullWarning": "Esta limpeza removeria todo o Histórico atualmente visível. Use isto apenas quando quiser deliberadamente uma limpeza semelhante a uma eliminação.",
        "confirmFull": "Compreendo que esta limpeza removerá todo o Histórico atualmente visível."
      },
      "purge": {
        "title": "Eliminação recuperável",
        "description": "Limpa de imediato o Histórico visível mantendo uma cópia de recuperação durante a janela de recuperação configurada.",
        "warning": "Isto oculta de imediato os dados atuais do painel Histórico. Uma cópia de recuperação é mantida temporariamente para a poder restaurar neste separador.",
        "confirm": "Compreendo que isto vai limpar já o Histórico visível.",
        "confirmHelp": "A cópia de recuperação continua disponível até a política de retenção a expirar.",
        "quotaTitle": "Limite mensal de eliminações",
        "quotaHelp": "Restam {{remaining}} de {{limit}} eliminações recuperáveis para {{month}}.",
        "quotaBlocked": "Foi atingido o limite mensal de eliminações recuperáveis. Novas cópias de eliminação ficam bloqueadas até ao próximo mês."
      },
      "preview": {
        "title": "Pré-visualização",
        "cutoff": "{{total}} item(ns) seriam afetados por registos com mais de {{days}} dias.",
        "total": "{{total}} item(ns) seriam afetados."
      },
      "recovery": {
        "title": "Cópias de recuperação",
        "description": "As cópias são criadas antes de uma eliminação recuperável ou de uma limpeza e expiram automaticamente.",
        "snapshotTitle": "Cópia {{id}}",
        "created": "Criada {{time}}",
        "expires": "Expira {{time}}",
        "empty": "Não há cópias de recuperação disponíveis.",
        "additiveHelp": "O restauro é aditivo: funde os registos recuperados no Histórico atual sem substituir entradas mais recentes.",
        "retentionManagedHelp": "As cópias só são removidas pela política de retenção, não a partir desta interface de manutenção."
      },
      "actions": {
        "saveSettings": "Guardar definições de retenção",
        "previewCleanup": "Pré-visualizar limpeza",
        "runCleanup": "Executar limpeza",
        "previewPurge": "Pré-visualizar eliminação",
        "purgeVisible": "Eliminar histórico visível",
        "restoreMerge": "Restaurar com fusão",
        "restoreReplace": "Restaurar com substituição",
        "deleteSnapshot": "Eliminar cópia",
        "restoreSnapshot": "Restaurar cópia"
      },
      "messages": {
        "settingsSaved": "Definições do histórico guardadas.",
        "purgeComplete": "O histórico visível foi eliminado e a recuperação está disponível.",
        "cleanupComplete": "Limpeza do histórico concluída.",
        "restoreComplete": "Cópia de recuperação restaurada.",
        "snapshotDeleted": "Cópia de recuperação eliminada.",
        "heatmapSensorUnhidden": "Linha do mapa de calor restaurada."
      },
      "errors": {
        "noHass": "A API do Home Assistant não está pronta.",
        "loadFailed": "Não foi possível carregar os dados de manutenção do histórico.",
        "saveFailed": "Não foi possível guardar as definições do histórico.",
        "previewFailed": "Não foi possível pré-visualizar a ação de manutenção.",
        "purgeFailed": "Não foi possível eliminar o histórico visível.",
        "cleanupFailed": "Não foi possível executar a limpeza.",
        "restoreFailed": "Não foi possível restaurar a cópia de recuperação.",
        "deleteFailed": "Não foi possível eliminar a cópia de recuperação.",
        "heatmapDisplayFailed": "Não foi possível atualizar as definições de apresentação do mapa de calor."
      },
      "adminPinAction": "PIN de administrador para ações protegidas",
      "adminPinActionHelp": "Necessário para guardar definições, executar a limpeza, eliminar o histórico visível ou restaurar cópias. As ações de pré-visualização não precisam de PIN.",
      "pinRequired": "Introduza um PIN de administrador para executar esta ação protegida.",
      "heatmapDisplay": {
        "title": "Apresentação do mapa de calor",
        "description": "Gira que linhas de análise aparecem no Mapa de calor sem eliminar o histórico nem as análises dos sensores.",
        "explanation": "O Mapa de calor mostra agora, por omissão, os sensores com atividade no intervalo selecionado. As linhas ocultas só ficam ocultas na apresentação; o histórico do alarme e as análises do mapa de calor continuam disponíveis até a limpeza por retenção as remover.",
        "analyticsRetentionHelp": "A retenção das análises do mapa de calor é controlada pela política de retenção acima e é independente do intervalo de vista de 7/14/30 dias do Mapa de calor.",
        "hiddenTitle": "Linhas ocultas do mapa de calor",
        "hiddenEmpty": "Não há linhas do mapa de calor ocultas.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Mostrar"
      }
    },
    "appearancePreview": {
      "alarm": "Disparo do alarme",
      "sensor": "Atividade de sensores",
      "user": "Ação do utilizador",
      "title": "Pré-visualização do aspeto"
    },
    "eventColorModes": {
      "themed": "Combinar com o tema selecionado",
      "semantic": "Manter as cores das categorias"
    },
    "appearance": "Aspeto",
    "themeFamily": "Tema de cores",
    "navigation": "Vista do histórico",
    "eventColors": "Cores dos eventos",
    "search": "Pesquisar no histórico",
    "colorMode": "Modo claro e escuro",
    "appearanceDescriptions": {
      "semantic": "Mantém cores distintas para alarme, sensores e utilizadores, para que as categorias de eventos continuem imediatamente reconhecíveis.",
      "themed": "Usa o tema de cores selecionado nos destaques dos eventos, preservando as etiquetas, os ícones e o texto acessível.",
      "family": "Altera as superfícies, os limites, os destaques, os gráficos e os controlos selecionados do painel, sem alterar o significado dos eventos."
    },
    "searchPlaceholder": "Pesquise nomes, ações, sensores, modos e resultados"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarme disparado",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarme armado",
      "message": "Modo: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarme armado",
      "message": "{{user_name}} armou o alarme · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarme desarmado",
      "message": "Sistema desarmado"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarme desarmado",
      "message": "{{user_name}} desarmou o alarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentativa de PIN falhada",
      "message": "Possível acesso não autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Demasiadas tentativas. Bloqueado durante {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Alerta SOS / Coação",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor em silêncio",
      "message": "{{sensor}} inativo há {{days}} dias"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor}} detetou atividade"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} foi aberto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detetou movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detetou água"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detetou fumo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detetou gás"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerta de teste",
      "message": "Teste de {{rule_name}}. O alarme não foi disparado."
    },
    "alarm_still_active": {
      "title": "🚨 Alarme ainda ativo",
      "message": "O alarme está ativo há {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Escalonamento do alarme",
      "message": "O alarme continua ativo após {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarme disparado",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Desarme aceite",
      "message": "O alarme foi desarmado a partir da ação da notificação."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarme rejeitado",
      "message": "Não foi possível desarmar o alarme a partir da ação da notificação."
    },
    "sos_action_clear_accepted": {
      "title": "SOS encerrado",
      "message": "O incidente SOS foi encerrado."
    },
    "sos_action_clear_rejected": {
      "title": "Encerramento do SOS rejeitado",
      "message": "Não foi possível encerrar o incidente SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS recebido",
      "message": "A receção do incidente SOS foi confirmada. Encerre-o quando a emergência estiver resolvida."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Confirmação de receção do SOS rejeitada",
      "message": "Não foi possível confirmar a receção do incidente SOS."
    },
    "notification_action_expired": {
      "title": "Ação expirada",
      "message": "Esta ação de notificação sem PIN expirou. Abra o RUBISE Home Alarm para ver o estado atual."
    },
    "notification_action_no_longer_applies": {
      "title": "A ação já não se aplica",
      "message": "Esta ação de notificação já não corresponde ao estado atual do alarme ou do incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {{duration_text}}. Sensor mais recente: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {{duration_text}}. Sensor mais recente: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Atraso de entrada iniciado",
      "message": "{{sensor_name}} foi aberto com o alarme {{alarm_state_label}}. Desarme em {{remaining_text}} para evitar o alarme."
    },
    "entry_delay_started_actionable": {
      "title": "Atraso de entrada iniciado",
      "message": "{{sensor_name}} foi aberto com o alarme {{alarm_state_label}}. Desarme em {{remaining_text}} para evitar o alarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Atraso de entrada desarmado",
      "message": "O aviso de atraso de entrada foi desarmado."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarme no atraso de entrada rejeitado",
      "message": "Não foi possível desarmar o aviso de atraso de entrada a partir da ação da notificação."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armar rápido disponível",
      "message": "{{departure_entity_name}} saiu de casa. Toque para armar o alarme em {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Armar o alarme?",
      "message": "{{rule_name}} pede para armar o alarme em {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarme armado {{mode_label}}",
      "message": "Alarme armado por saída do telemóvel às {{time}}, depois de {{departure_subjects}} sair."
    },
    "phone_departure_arm_blocked": {
      "title": "Pedido de armar não aplicado",
      "message": "O alarme já está armado em {{current_mode}}. Desarme e volte a armar para mudar de modo."
    },
    "phone_departure_arm_failed": {
      "title": "O armar por saída falhou",
      "message": "Não foi possível pedir {{mode_label}} após a saída. Motivo: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armar por saída ignorado",
      "message": "{{profile_name}} não pediu o armar. Motivo: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Pedido de armar não aplicado",
      "message": "O alarme já está armado em {{current_mode}}. Desarme e volte a armar para mudar de modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Bateria fraca",
      "message": "A bateria de {{sensor}} está fraca"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} deixou de comunicar"
    },
    "sensor_tamper": {
      "title": "⚠️ Antissabotagem do sensor",
      "message": "{{sensor}} comunica sabotagem"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene silenciada",
      "message": "A sirene foi silenciada. O alarme continua disparado."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene não silenciada",
      "message": "Não foi possível silenciar a sirene a partir da ação da notificação."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armado com sensores abertos",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Tamanho do cartão",
        "description": "Ajuste a escala do cartão de alarme do Resumo para painéis de controlo, tablets ou painéis de parede.",
        "custom": "Tamanho personalizado",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Apresentação de SOS / Coação",
        "description": "Controle como o Cartão de alarme inteligente mostra os incidentes de emergência ativos. A coação silenciosa permanece oculta, a menos que seja explicitamente ativada.",
        "showSosIncidents": {
          "label": "Mostrar incidentes SOS",
          "description": "Mostra no cartão os incidentes SOS visíveis ou de pânico sonoro."
        },
        "showDuressIncidents": {
          "label": "Mostrar incidentes de coação",
          "description": "Mostra neste cartão os incidentes de coação silenciosa. Deixe desativado em painéis de controlo partilhados ou públicos."
        },
        "showButton": {
          "label": "Mostrar botão SOS visível",
          "description": "Adiciona um botão SOS que exige manter premido para confirmar. Está desativado por predefinição para evitar ações de pânico acidentais."
        },
        "holdSeconds": {
          "label": "Tempo de pressão do botão SOS",
          "description": "Durante quanto tempo o botão SOS visível tem de ser mantido premido antes de surgir a confirmação."
        },
        "showAcknowledge": {
          "label": "Mostrar a ação de confirmar a receção",
          "description": "Permite que o cartão confirme a receção de incidentes ativos quando a política do servidor o permitir."
        },
        "showClear": {
          "label": "Mostrar a ação de encerrar",
          "description": "Permite que o cartão encerre incidentes ativos quando a política do servidor o permitir."
        }
      }
    },
    "editor": {
      "size": "Tamanho do cartão",
      "custom": "Personalizado",
      "customSize": "Tamanho personalizado",
      "theme": "Tema",
      "matchThemeElements": "Adaptar os controlos ao tema",
      "themeGlow": "Brilho do tema",
      "everyday": "Uso diário",
      "appearance": "Aspeto",
      "changed": "Alterado",
      "showHeaderIcon": "Mostrar ícone do cabeçalho",
      "pinTakeoverEnabled": "Ecrã de confirmação por PIN",
      "pinTakeoverTimeout": "Tempo limite da confirmação por PIN",
      "keypadButtonSize": "Tamanho das teclas do teclado",
      "keypadDensity": "Espaçamento do teclado",
      "advancedKeypad": "Opções do teclado",
      "keypadMode": "Comportamento do teclado",
      "activeSensorLimit": "Sensores ativos apresentados",
      "recentActivityLimit": "Atividade recente apresentada",
      "general": "Geral",
      "entity": "Entidade",
      "name": "Nome",
      "content": "Conteúdo",
      "keypadPin": "Teclado e PIN",
      "feedback": "Resposta visual"
    },
    "keypad": {
      "size": {
        "auto": "Automático",
        "small": "Pequeno",
        "medium": "Médio",
        "large": "Grande",
        "xl": "Extragrande",
        "custom": "Personalizado"
      },
      "density": {
        "compact": "Compacto",
        "balanced": "Equilibrado",
        "comfortable": "Confortável"
      }
    },
    "takeover": {
      "title": "Confirmar comando",
      "prompt": "Introduza um PIN válido para confirmar {{action}}.",
      "cancel": "Cancelar",
      "ok": "OK",
      "timeout": "Cancela em {{seconds}}s",
      "accepted": "Comando aceite",
      "cancelled": "Introdução do PIN cancelada",
      "expired": "A introdução do PIN expirou",
      "invalidPin": "PIN inválido",
      "lockedOut": "Bloqueado",
      "commandRejected": "Comando rejeitado"
    },
    "layouts": {
      "monitorLabel": "Monitor de sensores",
      "recentCount": "{{count}} recentes",
      "recentCount_one": "{{count}} recente"
    },
    "sos": {
      "title": "Incidente SOS ativo",
      "duressTitle": "Incidente de emergência ativo",
      "active": "Ativo",
      "acknowledged": "Confirmado",
      "activeFor": "ativo há {{time}}",
      "source": "Origem: {{source}}",
      "acknowledge": "Confirmar a receção",
      "acknowledgeWithPin": "Confirmar a receção com PIN",
      "clear": "Encerrar",
      "clearWithPin": "Encerrar com PIN",
      "acknowledgeCommand": "Confirmar a receção do incidente SOS",
      "clearCommand": "Encerrar incidente SOS",
      "noActiveIncident": "Nenhum incidente SOS ativo",
      "button": "SOS",
      "buttonAria": "Mantenha premido para iniciar uma emergência SOS",
      "buttonHold": "Mantenha premido {{seconds}}s",
      "behaviors": {
        "silent_duress": "Coação silenciosa",
        "silent_disarm": "Coação silenciosa",
        "loud_panic": "Pânico sonoro",
        "incident_only": "Só incidente",
        "trigger_alarm": "Disparar o alarme",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Última atividade:",
      "lastActivityShortLabel": "Última:"
    },
    "more": {
      "showAll": "Mostrar tudo",
      "back": "Voltar",
      "close": "Fechar",
      "recentActivityTitle": "Atividade recente",
      "activeSensorsTitle": "Sensores ativos",
      "count": "{{count}} itens",
      "count_one": "{{count}} item"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Hora da atividade",
        "elapsed": "Há quanto tempo",
        "clock": "Hora do relógio",
        "both": "Ambas"
      },
      "moreViewMode": {
        "label": "Vista de mais detalhes",
        "takeover": "Ecrã do cartão",
        "dialog": "Janela"
      },
      "iconUrl": {
        "label": "URL do ícone personalizado",
        "description": "URL de imagem opcional. Se não estiver disponível, é usado o emblema RUBISE."
      },
      "hiddenAction": {
        "title": "Ação oculta",
        "enabled": "Ativar ação oculta",
        "description": "Gesto oculto opcional para ações de emergência/SOS sem mostrar um botão SOS visível.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Desativado",
          "cornerTopLeft": "Manter premido o canto superior esquerdo",
          "cornerTopRight": "Manter premido o canto superior direito",
          "cornerBottomLeft": "Manter premido o canto inferior esquerdo",
          "cornerBottomRight": "Manter premido o canto inferior direito",
          "holdDisarm": "Manter premido Desarmar",
          "holdPinButton": "Manter premida uma tecla do teclado"
        },
        "holdSeconds": "Duração da pressão",
        "pinButton": "Tecla do teclado",
        "confirm": "Exigir confirmação",
        "disarmWarning": "Se Desarmar abrir a confirmação por PIN, configure como alternativa um gesto com tecla do teclado."
      }
    },
    "hiddenAction": {
      "ready": "Ação pronta",
      "confirm": "Confirmar",
      "cancel": "Cancelar",
      "sent": "Ação enviada",
      "failed": "A ação falhou",
      "prompt": "Confirme esta ação ou cancele."
    },
    "credentialAuth": {
      "ready": "{{user}} autenticado",
      "nextAction": "A próxima ação de armar ou desarmar permitida usará esta credencial."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Cartão RUBISE Home Alarm inteligente",
      "description": "Registe o recurso do cartão personalizado RUBISE e depois reinicie ou recarregue o Home Assistant antes de adicionar o cartão ao seu painel de controlo.",
      "resource": {
        "title": "Recurso do cartão",
        "register": "Registar o recurso do cartão inteligente",
        "check": "Verificar recurso",
        "installed": "Instalado",
        "missing": "Em falta",
        "reloadRequired": "Registado",
        "manualRequired": "Configuração manual necessária",
        "unknown": "Desconhecido",
        "registered": "Registado",
        "refreshNotice": "Recurso registado. Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor do painel de controlo.",
        "reloadNotice": "Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor do painel de controlo.",
        "refreshHelp": "Se o cartão não aparecer no seletor de cartões, reinicie ou recarregue o Home Assistant e volte a abrir o editor do painel de controlo.",
        "refreshButton": "Recarregar o Home Assistant",
        "refreshConfirm": "Recarregar o Home Assistant agora? As edições não guardadas do painel de controlo podem perder-se."
      },
      "suggestions": {
        "title": "Sugestões de configuração",
        "expert": {
          "title": "Avançado",
          "description": "Registe o recurso do cartão e depois adicione o cartão manualmente a qualquer painel de controlo."
        },
        "recommended": {
          "title": "Recomendado",
          "description": "Use o cartão inteligente RUBISE como cartão de alarme principal. Adicione-o manualmente à Visão geral depois de registar o recurso. Pode remover ou ocultar o cartão de alarme predefinido do Home Assistant se quiser apenas um cartão visível."
        },
        "compatibility": {
          "title": "Compatibilidade",
          "description": "Use ambos os cartões. Mantenha visível o cartão de alarme predefinido do Home Assistant e adicione ao lado o cartão inteligente RUBISE."
        }
      },
      "manual": {
        "title": "Configuração manual do cartão",
        "subtitle": "URL do recurso e YAML de exemplo para configuração avançada/manual.",
        "resourceUrl": "URL do recurso",
        "resourceType": "Tipo de recurso",
        "module": "Módulo JavaScript",
        "cardYaml": "YAML do cartão",
        "copyResource": "Copiar URL do recurso",
        "copyYaml": "Copiar YAML do cartão",
        "copied": "Copiado"
      }
    },
    "header": {
      "title": "Cartão de alarme",
      "description": "Registe o recurso do cartão RUBISE, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE a partir do editor de cartões do painel de controlo.",
      "guidance": "Cada cartão do painel de controlo pode ter o seu próprio esquema, tamanho, tema, comportamento do teclado e apresentação de sensores. As definições de cada cartão têm prioridade."
    }
  },
  "notificationsHelp": {
    "tab": "Ajuda",
    "copy": "Copiar",
    "sections": {
      "rules": "Regras",
      "groups": "Grupos",
      "general": "Geral",
      "devices": "Dispositivos",
      "escalation": "Escalonamento",
      "quickSetup": "Configuração completa",
      "editor": "Editor de mensagens",
      "testing": "Lista de verificação de testes",
      "troubleshooting": "Resolução de problemas",
      "history": "Histórico de notificações",
      "security": "Privacidade e segurança",
      "overview": "Como funcionam as notificações",
      "actionable": "Notificações interativas",
      "reminders": "Lembretes de alarme ainda disparado",
      "transports": "Tipos de destino e compatibilidade"
    },
    "copied": "Copiado",
    "historyResults": {
      "failed": {
        "title": "Falhou",
        "description": "O RUBISE tentou fazer o pedido, mas este falhou ou excedeu o tempo limite. A explicação é higienizada."
      },
      "skipped": {
        "title": "Ignorado",
        "description": "O RUBISE não submeteu este destino de propósito, porque estava desativado, vazio, filtrado, deduplicado ou substituído."
      },
      "pending": {
        "title": "Pendente",
        "description": "O pedido foi iniciado, mas ainda não tem um resultado final do serviço."
      },
      "accepted": {
        "title": "Aceite",
        "description": "O Home Assistant concluiu a chamada ao serviço notify. Isto não prova que o telemóvel mostrou a mensagem nem que uma pessoa a leu."
      },
      "interrupted": {
        "title": "Interrompido",
        "description": "O RUBISE reiniciou ou recarregou antes de o resultado ser conhecido."
      }
    },
    "content": {
      "escalationEventTitle": "Evento do Home Assistant",
      "openRubiseTitle": "Abrir RUBISE",
      "groupsPurposeTitle": "Porquê usar grupos",
      "ruleSeverityTitle": "Gravidade do evento",
      "timerModeTitle": "Lembrete por temporizador",
      "alarmEscalationTitle": "Escalonamento do alarme",
      "severityTitle": "Comportamento por gravidade",
      "escalationTargetsTitle": "Destinos adicionais",
      "actionableOptionalTitle": "Opcionais por conceção",
      "compatibilityTitle": "Modo de compatibilidade",
      "clearReplaceTitle": "Limpar e depois substituir",
      "languageTemplatesTitle": "Modelos por idioma",
      "rulesPurposeTitle": "Regras de encaminhamento de eventos",
      "generalEnableTitle": "Ativar notificações",
      "groupResolutionTitle": "Expansão por dispositivo",
      "activityGatedTitle": "Exigir nova atividade",
      "replaceIncidentTitle": "Substituir por incidente",
      "deviceLanguageTitle": "Idioma da notificação",
      "platformTitle": "Capacidades da plataforma",
      "sosActionsTitle": "Ações de incidentes SOS",
      "currentRegistryTitle": "Registo atual de eventos",
      "noPinActionsTitle": "Ações sem PIN",
      "validationTitle": "Pré-visualização e validação",
      "historyRetentionTitle": "Retenção e limpeza",
      "generalShortcutsTitle": "Atalhos de configuração",
      "writingTitle": "Escrever mensagens úteis",
      "emptyGroupTitle": "Grupos vazios ou desativados",
      "reminderRepeatTitle": "Repetição e contagem máxima",
      "defaultModeTitle": "Modo de notificação predefinido",
      "deliveryOrderTitle": "Ordem de resolução do comportamento",
      "deviceTemplatesTitle": "Modelos por dispositivo",
      "sharedEngineTitle": "Um único motor de envio partilhado",
      "volumeOverrideTitle": "Volume e dispositivo forçados",
      "reminderEscalationTitle": "Lembrete versus escalonamento",
      "sosEscalationTitle": "Escalonamento de SOS e Coação",
      "editorDeliveryTitle": "Substituição do comportamento de envio",
      "historyGroupsTitle": "Grupos e dispositivos resolvidos",
      "historyDismissedTitle": "Eventos de receção e de limpeza",
      "historyPrivacyTitle": "Pré-visualização da mensagem e privacidade",
      "earlyActivityTitle": "Atividade antes do intervalo",
      "disarmActionTitle": "Desarmar e verificação do PIN",
      "receiptTitle": "Política de confirmação de receção da Companion",
      "ruleTemplateDifferenceTitle": "Regras de encaminhamento versus modelos",
      "durableActionsTitle": "Ações duradouras protegidas por PIN",
      "deliveryKeysTitle": "Chaves de comportamento de envio disponíveis",
      "ruleTargetsTitle": "Destinos e proteção contra duplicados",
      "deviceIdentityTitle": "Identidade e transporte do destino",
      "editorReceiptTitle": "Substituição da confirmação de receção",
      "groupHistoryTitle": "Histórico após alterações de configuração",
      "receiptKeysTitle": "Chaves de política de confirmação de receção disponíveis",
      "historyReceiptsTitle": "Aceitação do serviço versus confirmação de receção",
      "deviceLanguageBody": "Cada dispositivo pode receber o seu próprio idioma, independentemente do idioma do painel.",
      "compatibilityBody": "Envia as mensagens do ciclo de vida em separado, para dispositivos com suporte limitado à substituição.",
      "groupsPurposeBody": "Os grupos oferecem conjuntos de destinatários reutilizáveis, como administradores ou contactos de emergência.",
      "historyGroupsBody": "Um envio a um grupo cria um registo por dispositivo resolvido e preserva o encaminhamento original.",
      "escalationTargetsBody": "Os destinos de escalonamento são contactados após o atraso e não substituem os destinos imediatos do evento.",
      "openRubiseBody": "Abrir RUBISE navega até ao painel relevante. Por si só, não altera o estado do alarme nem do incidente.",
      "activityGatedBody": "Só é enviado um lembrete após nova atividade de sensor que cumpra os critérios, enquanto o alarme continuar disparado.",
      "ruleSeverityBody": "A gravidade afeta o comportamento do dispositivo, a menos que exista uma substituição mais específica do evento ou do Editor de mensagens.",
      "actionableOptionalBody": "Uma notificação pode continuar a ser apenas informativa. Ative as ações só onde o controlo remoto for adequado.",
      "templateFallbackDiagram": "substituição do dispositivo\n  -> substituição do evento por idioma\n  -> modelo base do evento\n  -> alternativa segura integrada",
      "escalationEventBody": "Um evento opcional permite que automatizações avançadas reajam. Use um nome estável e evite segredos nos dados enviados.",
      "sosActionsBody": "As ações de confirmar a receção ou encerrar o SOS usam a política de controlo de incidentes e o caminho de autorização configurado.",
      "clearReplaceBody": "Limpa o ecrã anterior antes de enviar a fase mais recente, sem invalidar as ações duradouras nem o histórico.",
      "deviceTemplatesBody": "Uma substituição por dispositivo pode especializar um único destino. Mantenha-as raras, para que o texto partilhado continue fácil de manter.",
      "ruleTemplateDifferenceBody": "As regras definem quem recebe um evento. O Editor de mensagens define o que essas pessoas veem e pode substituir o comportamento do envio.",
      "rulesPurposeBody": "As regras decidem que dispositivos ou grupos recebem cada evento estruturado. Não correspondem aos títulos das mensagens renderizadas.",
      "disarmActionBody": "Desarmar com proteção por PIN abre o fluxo seguro do RUBISE. Os PIN nunca são guardados em modelos nem no Histórico de notificações.",
      "validationBody": "Pré-visualize cada idioma e teste o dispositivo pretendido, nomes longos, etiquetas de ações, gravidade, comportamento e confirmações de receção.",
      "historyRetentionBody": "A limpeza remove apenas os registos de envio de notificações, não o Histórico do alarme, o histórico de SOS, a configuração nem os incidentes.",
      "noPinActionsBody": "As ações sem PIN exigem configuração explícita e um âmbito limitado; não devem tornar-se controlos permanentes reutilizáveis.",
      "replaceIncidentBody": "Uma fase superior do ciclo de vida pode substituir visualmente uma fase anterior. O Alarme disparado tem de continuar mais recente do que o Atraso de entrada.",
      "escalationSafety": "O escalonamento pode notificar pessoas adicionais ou revelar o estado do SOS. Teste os atrasos, os limites de repetição, os destinatários e os recetores do evento.",
      "historyDismissedBody": "As datas de receção e de limpeza, quando suportadas, são prova de interação com o dispositivo. Limpa pode significar dispensada ou substituída.",
      "groupHistoryBody": "O Histórico guarda cópias seguras dos nomes de destinos e de grupos durante a sua janela de retenção, sem reter credenciais de serviço.",
      "placeholderBody": "Use apenas as variáveis indicadas para o evento. Teste o contexto opcional em falta, em vez de inserir em silêncio dados não relacionados.",
      "quickSetupIntro": "Conclua estes passos por ordem para uma primeira configuração previsível. Teste cada camada antes de adicionar escalonamento ou substituições de dispositivo.",
      "alarmEscalationBody": "Configure o atraso, a gravidade, os destinos adicionais, o evento opcional, o intervalo de repetição e o máximo de repetições para os alarmes por resolver.",
      "sosEscalationBody": "O escalonamento de SOS é independente. A Coação silenciosa pode revelar um estado de emergência, por isso escolha destinos de confiança e teste o procedimento.",
      "editorDeliveryBody": "Herdar mantém o comportamento normal. Silencioso, Vibrar ou Som, quando escolhidos expressamente, substituem o modelo desse evento e ficam registados no histórico.",
      "escalationIntro": "O escalonamento só é executado quando um alarme ou incidente SOS continua por resolver depois do seu atraso. Os destinos imediatos são notificados primeiro.",
      "testingIntro": "Teste desde o envio simples até ao comportamento do ciclo de vida. Um teste básico não prova o encaminhamento do alarme, a substituição, as ações nem as confirmações de receção.",
      "emptyGroupBody": "Um grupo sem destinos ativados não consegue enviar. O RUBISE regista um resultado seguro de ignorado e não inventa um destinatário alternativo.",
      "historyIntro": "O Histórico de notificações é um registo operacional de curta retenção que explica por que razão o RUBISE escolheu um destino e o que conseguiu verificar.",
      "deviceIdentityBody": "Escolha o destino ou o identificador exato detetado para o ponto de destino. Um nome amigável do RUBISE é apenas uma etiqueta; o envio usa o tipo de destino e o identificador de transporte guardados.",
      "severityBody": "Informação, Aviso, Crítico e Emergência podem resolver-se em silencioso, vibração ou som. As substituições explícitas do Editor de mensagens prevalecem.",
      "generalShortcutsBody": "Use os atalhos de Geral para ir diretamente às definições relacionadas. Mudar de separador preserva os valores de rascunho já mantidos pelas Notificações.",
      "reminderRepeatBody": "O tempo de repetição controla os lembretes seguintes. Um máximo limita os envios; zero pode continuar até à resolução, quando a interface indicar esse comportamento.",
      "actionableIntro": "As notificações interativas acrescentam comandos como Desarmar ou Abrir RUBISE. Os pedidos continuam a passar pela autorização e pelas verificações de estado do RUBISE.",
      "timerModeBody": "Quando não é exigida nova atividade, o lembrete é enviado no intervalo configurado. A mensagem continua a destacar há quanto tempo o alarme está disparado.",
      "actionSecurityWarning": "Trate as notificações interativas como controlos remotos. Prefira a proteção por PIN, dispositivos de confiança e o conjunto de ações menos poderoso que for necessário.",
      "languageTemplatesBody": "Edite um evento e um idioma de cada vez. O idioma do dispositivo seleciona o catálogo apresentado e o texto personalizado em falta segue a cadeia de alternativas.",
      "reminderEscalationBody": "Os lembretes mantêm informados os destinatários atuais. O escalonamento pode contactar destinatários adicionais ou disparar um evento de automatização após outro atraso.",
      "writingBody": "Comece pelo facto do ciclo de vida e depois indique a origem e o momento. Nos lembretes, a duração do alarme é o essencial e a atividade dos sensores é contexto de apoio.",
      "historyReceiptsBody": "Aceite significa que o Home Assistant concluiu a chamada ao serviço. Confirmada pelo Companion significa que chegou um evento correlacionado da aplicação. Nenhuma das duas prova que uma pessoa leu a mensagem.",
      "platformBody": "O Android e o iOS diferem nos canais, na substituição, nas confirmações de receção e nas ações. O RUBISE aplica os campos seguros suportados mantendo o encaminhamento consistente.",
      "editorIntro": "O Editor de mensagens personaliza os títulos, os corpos, o comportamento, a política de confirmação de receção e as ações dos eventos registados, sem alterar as regras de encaminhamento.",
      "earlyActivityBody": "Pode ser detetada atividade antes de um lembrete estar previsto. O motor aguarda o intervalo configurado, em vez de enviar duplicados sem controlo.",
      "editorReceiptBody": "Herdar usa a política do dispositivo. Pedir confirmação de receção pede às aplicações Companion compatíveis eventos de correlação. Não pedida evita a espera.",
      "globalDisableWarning": "Desativar as notificações pode remover caminhos remotos de aviso e de controlo. Verifique de forma independente as sirenes e os painéis locais antes de confiar nesta configuração.",
      "overrideWarning": "O som ou volume forçado pode contornar as expectativas habituais de volume ou de concentração do telemóvel. Reserve-o para caminhos urgentes deliberados e teste todos os dispositivos.",
      "durableActionsBody": "Uma notificação mais recente ou uma substituição visual não invalida uma ação mais antiga protegida por PIN. Um PIN válido e o estado atual decidem o resultado.",
      "volumeOverrideBody": "Os dados de substituição da plataforma podem contornar o comportamento sonoro normal do telemóvel para gravidades selecionadas. O suporte difere consoante o sistema operativo e a versão da app.",
      "securityIntro": "As notificações podem expor o estado do agregado e dar controlo remoto. Aplique o princípio do menor privilégio aos destinatários, às ações, às pré-visualizações e às substituições urgentes.",
      "historyPrivacyBody": "O armazenamento da pré-visualização está desativado por defeito. Os PIN, os tokens de ação, as credenciais, os IDs de etiquetas, as coordenadas, os segredos de serviços e os dados em bruto nunca devem ser guardados.",
      "deliveryOrderBody": "O RUBISE resolve primeiro uma substituição explícita do Editor de mensagens, depois a política do evento e do canal de alarme, depois o comportamento por gravidade e, por fim, o predefinido do dispositivo.",
      "remindersIntro": "Os lembretes de alarme ainda disparado indicam que um alarme continua Disparado. São independentes da notificação inicial de Alarme disparado e dos alertas só de sensores.",
      "ruleTargetsBody": "Selecione apenas os destinatários que precisam do evento. Os dispositivos diretos e os grupos podem resolver-se para o mesmo ponto de destino; o encaminhamento aplica a proteção contra duplicados por evento e destino.",
      "groupResolutionBody": "No momento do envio, um grupo expande-se para os dispositivos ativados. Cada destino recebe o seu próprio idioma, comportamento, chamada de serviço e registo no Histórico, preservando a rota do grupo.",
      "defaultModeBody": "Os eventos de disparo do alarme e os eventos sem comportamento mais específico usam o predefinido do dispositivo. As etiquetas de gravidade classificam os outros eventos e não substituem a predefinição do canal de alarme.",
      "currentRegistryBody": "O sistema em execução comunica {{count}} definições de eventos de notificação registadas. Os IDs técnicos são mostrados para automatização e resolução de problemas; as mensagens normais usam etiquetas traduzidas.",
      "currentRegistryBody_one": "O sistema em execução comunica {{count}} definição de evento de notificação registada. Os IDs técnicos são mostrados para automatização e resolução de problemas; as mensagens normais usam etiquetas traduzidas.",
      "receiptBody": "A aceitação pelo Home Assistant prova apenas que a chamada de notificação foi concluída. As Companion Apps suportadas podem emitir mais tarde eventos de recebido ou removido. São sinais da app, não prova de que uma pessoa leu a mensagem.",
      "devicesIntro": "Um dispositivo de notificação é um destino do RUBISE apoiado por um transporte tipado do Home Assistant. Guarda o idioma, o comportamento predefinido, o comportamento por gravidade, a política de confirmação de receção, os metadados da plataforma e as capacidades, independentemente do nome amigável.",
      "entryTriggeredBoundary": "O atraso de entrada é apenas um aviso anterior ao disparo. Se o alarme passar a Disparado, o RUBISE cria e encaminha por si só o Alarme disparado. O atraso de entrada nunca deve suprimi-lo nem substituí-lo.",
      "generalEnableBody": "O interruptor global controla o envio de notificações do RUBISE. Desativá-lo pausa os envios normais mas não altera o estado do alarme, os incidentes, as regras, os registos de dispositivos nem as notificações do Home Assistant criadas noutro local.",
      "overviewIntro": "O RUBISE cria um evento estruturado, resolve as regras e os destinos, gera o idioma e o modelo corretos, aplica o comportamento de envio, pede ao Home Assistant que chame cada serviço de notificação e regista um resultado de envio por dispositivo resolvido.",
      "pipelineDiagram": "Evento RUBISE\n  -> configuração do evento e regras de encaminhamento\n  -> resolução de grupos e dispositivos\n  -> idioma e modelo de mensagem\n  -> gravidade e comportamento de envio\n  -> serviço de notificação do Home Assistant\n  -> confirmação de receção da Companion (opcional)\n  -> Histórico de notificações",
      "sharedEngineBody": "O ciclo de vida do alarme, o SOS, os Alertas de sensores, os lembretes, o escalonamento, o acesso temporário, a saída do telemóvel, as mensagens do sistema e os envios de teste usam o mesmo modelo de dispositivo, grupo, comportamento, idioma e histórico. Uma falha ao gravar o histórico nunca pode bloquear uma notificação de alarme ou de SOS.",
      "placeholderTitle": "Variáveis",
      "mobileAppTransportTitle": "App móvel",
      "html5TransportTitle": "Push do navegador (HTML5)",
      "notifyEntityTransportTitle": "Entidade de notificação",
      "legacyTransportTitle": "Serviço de notificação antigo",
      "eventOutputTransportTitle": "Saída de evento",
      "transportDiscoveryTitle": "Deteção e propriedade",
      "capabilityNegotiationTitle": "Envio consciente das capacidades",
      "transportReceiptTitle": "Limites da aceitação e da confirmação de receção",
      "legacyTransportBody": "Chama um serviço de notificação configurado explicitamente, para integrações que não expõem uma entidade de notificação. Isto preserva a compatibilidade, mas as opções específicas do serviço não são tratadas como capacidades portáteis.",
      "transportsIntro": "O RUBISE normaliza vários transportes de notificação do Home Assistant num único modelo de encaminhamento. O tipo de destino determina que funcionalidades de envio estão disponíveis; as funcionalidades sem suporte são omitidas em vez de adivinhadas.",
      "mobileAppTransportBody": "Chama um serviço notify.mobile_app_* pertencente a um registo da Companion App. É o tipo de destino mais completo e pode suportar botões interativos, opções de envio para Android ou iOS, comportamento de substituição e eventos de confirmação de receção da Companion.",
      "transportDiscoveryBody": "A deteção usa o registo do Home Assistant e os metadados de serviço, quando disponíveis. Reveja manualmente os candidatos ambíguos; o RUBISE não pode atribuir propriedade por correspondência aproximada de nomes nem redirecionar silenciosamente um destino para outro dispositivo da casa.",
      "notifyEntityTransportBody": "Chama uma entidade notify.* detetada através da ação de notificação suportada do Home Assistant. As capacidades dependem da integração a que a entidade pertence, por isso o RUBISE envia o envelope portátil de título e mensagem, a menos que seja declarado suporte mais rico.",
      "html5TransportBody": "Usa o push HTML5 do Home Assistant para navegadores registados. As permissões do navegador, as restrições em segundo plano e o estado da subscrição afetam o envio. Se um registo expirar, registe de novo esse navegador, recarregue as HTML5 Push Notifications, verifique de novo e substitua o endpoint guardado quando aparecer um novo. O RUBISE preserva o destino estável e as suas rotas. Não se assumem ações só móveis, canais de plataforma nem confirmação de receção da Companion.",
      "capabilityNegotiationBody": "As ações, os pedidos de confirmação de receção, as substituições de som, os dados da plataforma e os metadados de substituição só são aplicados quando o destino declara suporte. O idioma, os modelos, os grupos, as regras e o Histórico são comuns a todos os tipos de destino.",
      "eventOutputTransportBody": "Dispara um evento do Home Assistant com um envelope de notificação limitado e versionado. Destina-se a automatizações e pontes de compatibilidade, não como prova de entrega ao dispositivo. Os modos de evento direto e partilhado e as predefinições padrão ou mínimas controlam o encaminhamento e o detalhe.",
      "eventOutputPrivacyHelp": "As saídas de evento podem expor a automatizações o contexto renderizado da notificação e do alarme. Use a saída mínima sempre que possível, valide a versão do esquema e reencaminhe apenas os campos necessários. O RUBISE nunca inclui PIN, tokens de ação, segredos de credenciais nem coordenadas de localização em bruto no envelope canónico.",
      "transportReceiptBody": "Aceite significa que o Home Assistant concluiu a chamada do serviço ou da ação. Os destinos Companion suportados podem confirmar mais tarde a receção pela app, e os navegadores HTML5 suportados podem emitir chamadas de recebido, clicado ou fechado. Outras entidades de notificação, serviços antigos e saídas de evento podem não ter uma confirmação equivalente no dispositivo, por isso o Histórico não deve chamar-lhes entregues nem lidas."
    },
    "context": {
      "open": "Abrir ajuda de {{section}}",
      "description": "Precisa de ajuda nesta secção? Abra o tópico correspondente sem sair das Notificações."
    },
    "tests": {
      "group": {
        "title": "Expansão do grupo",
        "description": "Confirme que há um resultado no histórico para cada dispositivo resolvido."
      },
      "severity": {
        "title": "Comportamento por gravidade",
        "description": "Teste as correspondências de Informação, Aviso, Crítico e Emergência."
      },
      "editor": {
        "title": "Alternativa de modelo",
        "description": "Teste idiomas, etiquetas longas, contexto em falta e substituições de comportamento."
      },
      "actionable": {
        "title": "Autorização das ações",
        "description": "Teste PIN válidos e inválidos, a rejeição por estado, as ações duradouras mais antigas e o controlo de incidentes."
      },
      "basic": {
        "title": "Envio básico ao dispositivo",
        "description": "Envie um teste simples a cada dispositivo configurado."
      },
      "reminder": {
        "title": "Lembrete de alarme ainda disparado",
        "description": "Verifique o tempo, a condicionação pela atividade, o texto centrado no alarme e o comportamento de paragem."
      },
      "override": {
        "title": "Substituição de som e volume",
        "description": "Verifique os eventos urgentes no telemóvel real, com as suas definições de foco e de volume."
      },
      "escalation": {
        "title": "Atraso e repetições do escalonamento",
        "description": "Verifique os destinos adicionais, o disparo do evento, o intervalo e a contagem máxima."
      },
      "lifecycle": {
        "title": "De Atraso de entrada a Alarme disparado",
        "description": "Deixe o atraso de entrada terminar e verifique se há uma notificação e um registo de histórico de Alarme disparado em separado."
      },
      "receipt": {
        "title": "Correlação da confirmação de receção",
        "description": "Verifique se os eventos de receção ou de limpeza suportados correspondem à linha certa; as confirmações em falta continuam desconhecidas."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nada foi enviado",
        "description": "Verifique o interruptor global, a regra do evento, o dispositivo, o serviço notify, a pertença ao grupo e os ignorados no histórico."
      },
      "actionRejected": {
        "title": "Uma ação foi rejeitada",
        "description": "Verifique a autorização por PIN, o bloqueio, o estado atual, as permissões e o âmbito sem PIN."
      },
      "noSound": {
        "title": "O telemóvel ficou em silêncio",
        "description": "Verifique o comportamento resolvido, a correspondência da gravidade, o canal, o modo de foco, o volume e as restrições da plataforma."
      },
      "olderAction": {
        "title": "Uma ação antiga ainda funciona",
        "description": "É o esperado nas ações duradouras protegidas por PIN; um PIN válido e o estado atual decidem o resultado."
      },
      "overrideMissing": {
        "title": "A substituição do volume não foi aplicada",
        "description": "Verifique a gravidade selecionada, o comportamento de Som efetivo, o suporte da plataforma e os detalhes do histórico."
      },
      "editorOverride": {
        "title": "O comportamento do Editor de mensagens é diferente",
        "description": "Uma substituição expressa do evento tem prioridade sobre as predefinições do dispositivo. Escolha Herdar para repor a resolução normal."
      },
      "partialGroup": {
        "title": "Só parte de um grupo a recebeu",
        "description": "Filtre por grupo e compare cada dispositivo quanto a resultados desativados, ignorados, falhados ou não suportados."
      },
      "actionsMissing": {
        "title": "Faltam as ações da notificação",
        "description": "Confirme que o evento e o dispositivo suportam ações e que o envio usou um caminho interativo."
      },
      "receiptMissing": {
        "title": "Não apareceu nenhuma confirmação de receção do Companion",
        "description": "O suporte varia. Confirme que a confirmação de receção foi pedida e consulte o diagnóstico de eventos sem correspondência. A ausência é desconhecida, não prova de falha."
      },
      "triggerMissing": {
        "title": "Chegou o Atraso de entrada, mas o Alarme disparado não",
        "description": "Confirme que o alarme chegou a Disparado e que o Alarme disparado está ativado e encaminhado. O Atraso de entrada nunca o substitui."
      },
      "acceptedNotReceived": {
        "title": "O histórico diz Aceite, mas o telemóvel não a mostrou",
        "description": "Aceite significa apenas que o Home Assistant aceitou a chamada. Verifique a rede, o registo da aplicação, as restrições do sistema operativo, os canais e as permissões."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Enviar um teste básico",
        "description": "Confirme que o Home Assistant aceita a chamada ao serviço e que o destino pretendido a recebe."
      },
      "rules": {
        "title": "Atribuir regras de eventos",
        "description": "Escolha os destinatários e a gravidade dos eventos registados."
      },
      "editor": {
        "title": "Personalizar mensagens",
        "description": "Pré-visualize as traduções, as variáveis, o comportamento, a política de confirmação de receção e as ações."
      },
      "groups": {
        "title": "Criar grupos de destinatários",
        "description": "Crie grupos reutilizáveis e verifique se todos os membros estão ativados."
      },
      "discover": {
        "title": "Detetar ou adicionar dispositivos",
        "description": "Registe cada serviço notify pretendido e dê-lhe um nome claro."
      },
      "actionable": {
        "title": "Ativar as ações necessárias",
        "description": "Prefira ações protegidas por PIN e teste tanto a rejeição como o sucesso."
      },
      "escalation": {
        "title": "Adicionar escalonamento com cuidado",
        "description": "Selecione destinos adicionais com atraso, eventos opcionais e repetições limitadas."
      },
      "history": {
        "title": "Verificar o Histórico de notificações",
        "description": "Verifique, por dispositivo, as tentativas, os encaminhamentos, as aceitações, as confirmações de receção, as falhas e os ignorados."
      },
      "enable": {
        "title": "Ativar o envio de notificações",
        "description": "Ative as Notificações e confirme que os serviços notify do Home Assistant estão disponíveis."
      },
      "reminders": {
        "description": "Escolha só temporizador ou condicionado pela atividade, o tempo de repetição e os limites.",
        "title": "Configurar lembretes"
      },
      "configureDevice": {
        "description": "Defina o idioma, o modo predefinido, o comportamento por gravidade, a política de confirmação de receção e as substituições de plataforma necessárias.",
        "title": "Configurar cada dispositivo"
      }
    },
    "title": "Ajuda das notificações",
    "tableOfContents": "Tópicos de ajuda das notificações",
    "unavailable": "A ajuda das notificações está temporariamente indisponível.",
    "deliveryUnaffected": "A configuração e o envio de notificações continuam disponíveis.",
    "security": {
      "coordinates": "As notificações e o respetivo histórico não devem guardar coordenadas GPS nem dados de rastreadores.",
      "receipts": "As confirmações de receção do Companion atestam um evento correlacionado da aplicação, não que uma pessoa leu ou compreendeu a mensagem.",
      "tokens": "As assinaturas de ações, os URL de webhooks, as credenciais de serviços e os dados em bruto ficam excluídos do histórico e dos metadados da ajuda visíveis ao utilizador.",
      "sharedDevices": "Reveja os tablets partilhados, os grupos, os destinos de escalonamento e as pré-visualizações, porque as mensagens podem revelar informações do agregado e de segurança.",
      "pin": "Os PIN são validados apenas através de fluxos seguros do alarme ou de incidentes e nunca devem constar de modelos, pré-visualizações, históricos nem diagnósticos."
    },
    "readOnly": "Este guia é só de leitura. Abri-lo não guarda definições, não descarta rascunhos nem envia notificações.",
    "metadataUnavailable": "Não foi possível carregar o registo de notificações em direto. O guia de configuração continua disponível, mas as listas técnicas podem estar incompletas.",
    "introduction": "Configure, teste e resolva problemas das notificações do RUBISE, do encaminhamento até à receção no dispositivo. Este guia segue o motor de notificações atual.",
    "copyAria": "Copiar o exemplo para a área de transferência"
  },
  "credentialManager": {
    "title": "Gestor de credenciais",
    "errors": {
      "enrollmentFailed": "Não foi possível concluir o registo da credencial.",
      "enrollmentStatusFailed": "Não foi possível atualizar o estado do registo da credencial.",
      "activityLoadFailed": "Não foi possível carregar a atividade das credenciais.",
      "activityCleanupFailed": "Não foi possível concluir a limpeza da atividade das credenciais.",
      "policyTestFailed": "Não foi possível concluir o teste da política de credenciais.",
      "readerPolicySaveFailed": "Não foi possível guardar a política do leitor de credenciais.",
      "defaultsSaveFailed": "Não foi possível guardar as predefinições das credenciais.",
      "bindingSaveFailed": "Não foi possível guardar a associação do leitor de credenciais.",
      "bindingRemoveFailed": "Não foi possível remover a associação do leitor de credenciais.",
      "haDiscoveryFailed": "Não foi possível concluir a deteção de leitores do Home Assistant.",
      "esphomeDiscoveryFailed": "Não foi possível concluir a deteção de leitores ESPHome.",
      "haReaderAddFailed": "Não foi possível adicionar o leitor do Home Assistant.",
      "readerRestoreFailed": "Não foi possível restaurar o leitor de credenciais.",
      "readerLifecycleFailed": "Não foi possível concluir a alteração do ciclo de vida do leitor de credenciais.",
      "fingerprintPreviewFailed": "Não foi possível carregar a pré-visualização da proteção da impressão digital.",
      "fingerprintOperationFailed": "Não foi possível concluir a operação de proteção da impressão digital.",
      "alarm_not_disarmed": "Desarme o alarme antes de iniciar um teste.",
      "test_busy": "Está a decorrer outro teste ou um registo. Tente novamente quando terminar."
    },
    "tabs": {
      "credentials": "Credenciais",
      "help": "Ajuda",
      "readers": "Leitores"
    },
    "actions": {
      "activity": "Atividade",
      "test": "Testar",
      "add": "Adicionar credencial",
      "close": "Fechar",
      "next": "Seguinte",
      "previous": "Anterior",
      "addOverride": "Adicionar substituição",
      "applyFilters": "Aplicar filtros",
      "runSafeTest": "Executar teste seguro",
      "enroll": "Registar credencial",
      "forgetReader": "Esquecer leitor obsoleto",
      "configureSource": "Configurar ou remover origem",
      "removeSource": "Remover origem",
      "configureBehavior": "Configurar o comportamento do leitor",
      "removeOverride": "Remover substituição",
      "clearAll": "Limpar tudo",
      "cleanupNow": "Limpar agora",
      "deleteFiltered": "Eliminar filtrados",
      "enableReader": "Ativar leitor",
      "disableReader": "Desativar leitor",
      "restoreReader": "Restaurar leitor",
      "configureDefault": "Configurar predefinição",
      "addTag": "Adicionar etiqueta ou impressão digital"
    },
    "labels": {
      "active": "Ativa",
      "signed_out": "Sessão terminada",
      "disabled": "Desativada",
      "removed": "Removida",
      "unavailable": "Indisponível",
      "event": "Evento",
      "result": "Resultado",
      "allUsers": "Todos os utilizadores",
      "allCredentials": "Todas as credenciais",
      "allReaders": "Todos os leitores",
      "chooseCredential": "Escolher credencial",
      "chooseReader": "Escolher leitor",
      "unknownReader": "Leitor desconhecido",
      "reader": "Leitor",
      "orphaned": "Órfã",
      "replaced": "Substituída",
      "credential": "Credencial",
      "unknownUser": "Utilizador desconhecido",
      "securityCapability": "Capacidade de segurança",
      "additionalVerification": "Verificação adicional",
      "review": "Rever",
      "user": "Utilizador",
      "label": "Nome"
    },
    "behavior": {
      "identifyOnly": "Só identificar",
      "directAction": "Ação direta",
      "singleAction": "Ação única",
      "inheritReader": "Herdar do leitor",
      "credentialOnly": "Só credencial",
      "authorizeNextAction": "Autenticação",
      "credentialThenPin": "Credencial e depois PIN",
      "stateAware": "Armar / Desarmar conforme o estado"
    },
    "readers": {
      "overrides": "Substituições por credencial e leitor",
      "sources": {
        "homeAssistant": "Etiquetas do Home Assistant",
        "esphome": "Leitores ESPHome",
        "mqtt": "Leitores MQTT",
        "rfBridge": "Leitores RF Bridge",
        "external": "Leitores externos",
        "companion": "Leitores Home Assistant / Companion"
      },
      "safeFallback": "Alternativa segura do sistema",
      "inactiveGroup": "Indisponíveis, removidos e órfãos",
      "safeFallbackHelp": "Usada apenas quando nem uma substituição de credencial e leitor nem a predefinição do leitor escolhem um comportamento.",
      "overridesHelp": "Use-as apenas quando uma credencial deva comportar-se de forma diferente num leitor. As substituições por par prevalecem sobre a predefinição da credencial; as substituições órfãs permanecem visíveis mas não podem conceder autoridade.",
      "retiredHelp": "Este leitor é mantido para auditoria e para a visibilidade de políticas órfãs. Não pode identificar, autorizar, registar nem executar ações.",
      "pairHelp": "Esta exceção aplica-se apenas à credencial e ao leitor indicados acima. Remova-a para voltar à predefinição da credencial.",
      "exactBindingRequired": "Selecione uma Associação de leitor atual com uma identidade de leitor verificada antes de iniciar o registo de impressões digitais.",
      "physicalManagedByEsphome": "Leitor físico gerido pelo Gestor ESPHome",
      "physicalManagedByEsphomeHelp": "O firmware, a segurança do módulo, a recuperação, a substituição e o diagnóstico de hardware são controlados no Gestor ESPHome. O Gestor de credenciais gere apenas as associações lógicas e o registo.",
      "openEsphomeManager": "Abrir o Gestor ESPHome",
      "availableUnlinked": "Leitores ESPHome disponíveis / por ligar",
      "availableUnlinkedHelp": "Reveja os leitores ESPHome geridos que não estão ligados a uma Associação de leitor atual, precisam de reparação do ciclo de vida ou estão offline.",
      "chooseExactBinding": "Escolha uma Associação de leitor exata",
      "labels": {
        "desiredMethod": "Método pretendido",
        "expectedFirmware": "Firmware esperado",
        "observedFirmware": "Firmware observado",
        "growStatus": "Módulo Grow"
      },
      "readiness": {
        "ready": "Pronto para registo",
        "notReady": "Não está pronto para registo"
      },
      "templatePolicy": "Modelos existentes",
      "chooseAdoptUser": "Escolha o utilizador a quem pertence esta impressão digital",
      "templatePolicyAdoptConfirm": "Adotar o modelo correspondente",
      "templatePolicyFresh": "Registar na próxima posição vazia",
      "templatePolicyErase": "Apagar os modelos e registar de novo",
      "templatePolicyAdopt": "Manter e adotar os modelos existentes (correspondência em direto)",
      "templatePolicyAdoptMatched": "Posição {{slot}} correspondente. Escolha o utilizador e o nome. O número da posição, por si só, não atribui propriedade.",
      "templatePolicyHelp": "Adote uma correspondência em direto apenas depois de a posição correspondente ser mostrada; os números das posições nunca atribuem propriedade. Apagar elimina todos os modelos do módulo, incluindo as impressões digitais já atribuídas a utilizadores.",
      "templateInventory": "Inventário do módulo físico: {{occupied}} de {{capacity}} posições ocupadas.",
      "policySummary": "Comportamento: {{behavior}} · Verificação: {{verification}} · Autoridade máxima: {{capability}}"
    },
    "test": {
      "ready": "Pronto",
      "needsAttention": "Requer atenção",
      "testing": "A testar…",
      "title": "Testar etiquetas e impressões digitais",
      "help": "Este teste verifica a prontidão do reconhecimento e a política efetiva. Nunca regista uma credencial nem opera o alarme.",
      "scanHelp": "Aproxime uma etiqueta ou um dedo para ver se é reconhecido. Durante o teste, as leituras neste leitor só mostram um resultado aqui. Não controlam o alarme. Os outros leitores funcionam como habitualmente.",
      "start": "Iniciar teste",
      "stop": "Parar teste",
      "waiting": "À espera de uma leitura. Tempo restante: {{time}}",
      "ended": "O teste terminou.",
      "endedArmed": "O teste terminou porque o alarme já não está desarmado. As leituras voltaram a funcionar normalmente.",
      "withoutScan": "Verificar sem leitura",
      "recognized": "Reconhecido",
      "notRecognized": "Não reconhecido",
      "refused": "Reconhecido, mas recusado",
      "outcome": "Em utilização normal: {{result}}",
      "failed": "Não foi possível iniciar ou atualizar o teste de leitura.",
      "reasons": {
        "credentialDisabled": "Esta credencial está desativada.",
        "userDisabled": "A conta desta pessoa está desativada.",
        "access": "O acesso desta pessoa não é válido neste momento.",
        "credentialKind": "Este leitor não aceita este tipo de credencial.",
        "role": "A função desta pessoa não é permitida neste leitor.",
        "credentialReader": "Esta credencial não é permitida neste leitor.",
        "reader": "Este leitor está desativado ou não tem confiança suficiente.",
        "action": "Esta ação não é permitida ou não está configurada.",
        "tagContent": "O conteúdo da etiqueta mudou ou não pode ser verificado.",
        "fingerprintModule": "O módulo de impressões digitais não conseguiu verificar esta leitura.",
        "tagReader": "Esta etiqueta não está configurada para este leitor.",
        "tagLimits": "A etiqueta não pode ser usada agora. Verifique os dias, as horas e o último dia em Receitas."
      }
    },
    "help": {
      "policy": "Política",
      "troubleshooting": "Resolução de problemas",
      "verify": "Verificar",
      "present": "Apresentar",
      "security": "Segurança",
      "ownership": "Propriedade",
      "flow": "Como funciona",
      "applyPolicy": "Aplicar política",
      "flowTitle": "Fluxo da credencial",
      "topics": "Tópicos de ajuda do Gestor de credenciais",
      "presentHelp": "Um leitor comunica um alias de credencial.",
      "verifyHelp": "O RUBISE identifica o utilizador e verifica o acesso.",
      "applyPolicyHelp": "Substituição, predefinição do leitor e, por fim, alternativa segura.",
      "troubleshootingHelp": "Use Testar para confirmar o reconhecimento e a política efetiva sem armar nem desarmar. Configure o transporte ESPHome e MQTT nos respetivos painéis. Os leitores removidos permanecem visíveis para auditoria até serem explicitamente esquecidos."
    },
    "activity": {
      "loading": "A carregar…",
      "title": "Atividade das credenciais",
      "records": "{{count}} registos · página {{page}} de {{pages}}",
      "records_one": "{{count}} registo · página {{page}} de {{pages}}",
      "cleanupHelp": "As ações de limpeza exigem um PIN de administrador e a autorização do Bloqueio da configuração. Eliminar filtrados exige pelo menos um filtro ativo.",
      "entry": "Atividade das credenciais",
      "actions": {
        "credential_authenticated": "Credencial aceite",
        "credential_denied": "Credencial recusada",
        "credential_identity_denied": "Credencial recusada",
        "credential_identity_seen": "Credencial reconhecida",
        "credential_identity_missing": "Credencial desconhecida",
        "credential_identity_unknown_reader": "Leitura de um leitor desconhecido",
        "credential_identity_created": "Credencial criada",
        "credential_identity_deleted": "Credencial eliminada",
        "credential_alias_added": "Alias adicionado",
        "credential_alias_deleted": "Alias eliminado",
        "credential_alias_revoked": "Alias revogado",
        "credential_removed": "Credencial removida",
        "credential_authorization_defaults_changed": "Predefinições de autorização alteradas",
        "credential_enrollment_started": "Registo iniciado",
        "credential_enrollment_scan_captured": "Leitura de registo capturada",
        "credential_enrollment_verified": "Registo verificado",
        "credential_enrollment_completed": "Registo concluído",
        "credential_enrollment_cancelled": "Registo cancelado",
        "credential_enrollment_failed": "O registo falhou",
        "credential_enrollment_confirmation_failed": "A confirmação do registo falhou",
        "credential_enrollment_duplicate": "Credencial já registada",
        "credential_enrollment_mismatch": "As leituras do registo não coincidiram",
        "credential_enrollment_wrong_device": "Leitura no leitor errado",
        "credential_enrollment_inventory_rejected": "Inventário do leitor rejeitado",
        "credential_enrollment_event_ignored": "Evento de registo ignorado",
        "credential_enrollment_changed": "Registo alterado",
        "credential_enrollment_update": "Registo atualizado",
        "credential_session_started": "Autorização iniciada",
        "credential_session_consumed": "Autorização utilizada",
        "credential_session_denied": "Autorização recusada",
        "credential_session_expired": "Autorização expirada",
        "credential_session_invalidated": "Autorização cancelada",
        "credential_session_absent": "Sem autorização ativa",
        "credential_issuance_prepared": "Emissão de credencial preparada",
        "credential_issuance_cancelled": "Emissão de credencial cancelada",
        "credential_issued": "Credencial emitida",
        "fingerprint_backend_mapping_removed": "Mapeamento de impressão digital removido",
        "fingerprint_delete_requested": "Eliminação de impressão digital pedida",
        "credential_scan_test_started": "Teste de leitura iniciado",
        "credential_scan_test_ended": "Teste de leitura terminado",
        "tag_run": "Etiqueta usada"
      },
      "results": {
        "success": "Com êxito",
        "failure": "Falhou",
        "denied": "Recusado",
        "accepted": "Aceite",
        "failed": "Falhou",
        "info": "Informação",
        "pending": "Pendente",
        "cancelled": "Cancelado"
      }
    },
    "add": {
      "failed": "Não foi possível criar a credencial.",
      "help": "Crie primeiro a credencial lógica. Permanece inativa até registar ou associar um alias de leitor."
    },
    "discovery": {
      "notAdded": "Não adicionado",
      "added": "Adicionado",
      "add": "Adicionar desativado",
      "deviceId": "ID de dispositivo do Home Assistant",
      "title": "Encontrar leitores",
      "scanning": "A encontrar leitores…",
      "scan": "Encontrar prováveis leitores",
      "showAll": "Mostrar todos os dispositivos HA",
      "unknownIntegration": "Integração desconhecida",
      "manual": "Avançado: adicionar por ID de dispositivo do Home Assistant",
      "help": "Encontre dispositivos do Home Assistant que emitem eventos tag_scanned e leitores ESPHome geridos. Os leitores novos começam desativados e em Só identificar. Um leitor do Home Assistant também pode ser aprendido em segurança quando chega a sua primeira leitura.",
      "working": "A processar…",
      "actionFailed": "Não foi possível concluir a ação do ciclo de vida do leitor.",
      "noEsphomeReaders": "Não foram encontrados leitores de credenciais ESPHome disponíveis ou por ligar.",
      "actions": {
        "add_to_reader_bindings": "Adicionar às Associações de leitores",
        "open": "Abrir leitor",
        "enable": "Ativar leitor",
        "restore": "Restaurar leitor",
        "forget_and_add": "Esquecer a supressão e adicionar",
        "retire_and_add": "Retirar a associação obsoleta e adicionar",
        "diagnose": "Diagnosticar leitor"
      },
      "states": {
        "not_registered": "Não registado",
        "active_current": "Associação atual",
        "disabled_current": "A associação atual está desativada",
        "excluded_current": "A associação atual está excluída",
        "suppressed": "A nova deteção está suprimida",
        "stale_incarnation": "Encarnação obsoleta do leitor",
        "offline": "O leitor está offline"
      }
    },
    "defaults": {
      "title": "Predefinições das credenciais",
      "help": "Escolha o que cada credencial faz normalmente em todos os leitores compatíveis. Uma substituição específica de credencial e leitor continua a prevalecer."
    },
    "scope": {
      "manualCompatibility": "Avançado: ID de controlos antigos ou externos",
      "selectedHelp": "Só os controlos RUBISE ou do Home Assistant assinalados podem consumir a autorização.",
      "anyHelp": "Qualquer controlo interativo de alarme RUBISE ou do Home Assistant suportado pode consumi-la. As automatizações em segundo plano e as operações administrativas continuam excluídas.",
      "linkedHelp": "Só os controlos ligados física ou logicamente a este leitor podem consumir a autorização. Um leitor gerido dedicado liga-se aos controlos interativos de alarme incorporados do RUBISE; um painel de alarme gerido liga-se a si próprio. Para outros leitores não ligados, use Controlos selecionados."
    },
    "policy": {
      "inheritHelp": "Usa a política configurada seguinte na cadeia de precedência.",
      "identifyHelp": "Regista quem apresentou a credencial, mas não autoriza nem opera o alarme.",
      "authenticateHelp": "Cria uma autorização curta, de utilização única, para a próxima ação interativa elegível do alarme.",
      "directHelp": "Pede de imediato a ação de alarme configurada depois de todas as verificações de acesso e de leitor serem aprovadas."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Este firmware usa um fluxo de regravação protegido. Abra a definição do Gerador ESPHome associada, conclua a fase de gravação indicada e volte aqui depois de o leitor se religar.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Ações pendentes",
        "component_failed": "Componente com falha",
        "firmware_manifest_unavailable": "Manifesto em falta",
        "firmware_mismatch": "Firmware incompatível",
        "native_stage2_required": "Fase 2 necessária",
        "native_stage2_ready": "Protegido (nativo)",
        "protected_verified": "Protegido",
        "unprotected": "Desprotegido",
        "provisioning_required": "Configuração necessária",
        "recovery_required": "Recuperação necessária",
        "verification_unavailable": "Verificação indisponível",
        "inventory_mismatch": "Inventário incoerente",
        "replacement_suspected": "Suspeita de substituição",
        "provisioning": "A configurar",
        "disabling": "A desativar",
        "revision_stale": "Repetir Recuperar",
        "preview_required": "Reabrir Recuperar",
        "service_rejected": "Ação rejeitada"
      },
      "actions": {
        "recover": "Recuperar",
        "verify": "Verificar agora",
        "provision": "Configurar leitor",
        "replace": "Substituir módulo",
        "disable": "Desativar proteção",
        "refreshStatus": "Atualizar estado do firmware",
        "setup_new": "Configurar este módulo",
        "verifyCredentials": "Verificar credenciais",
        "restore_credentials": "Restaurar credenciais",
        "enterCredentials": "Introduzir as credenciais de autorização do módulo",
        "useFactoryProfile": "Usar o perfil de fábrica Grow padrão",
        "recoverExisting": "Recuperar módulo existente",
        "reconnectExisting": "Religar módulo existente",
        "delete_slot": "Eliminar posição",
        "manageSlots": "Gerir posições guardadas",
        "reviewSlots": "Rever impressões digitais guardadas",
        "setup_with_templates": "Configurar e rever modelos",
        "reconnect_existing": "Religar módulo registado"
      },
      "working": "A processar…",
      "dialogTitles": {
        "provision": "Proteger módulo de impressões digitais",
        "verify": "Verificar módulo de impressões digitais",
        "replace": "Substituir módulo de impressões digitais",
        "recover": "Configurar ou reparar leitor de impressões digitais",
        "disable": "Desativar proteção de impressões digitais",
        "setup_new": "Proteger e configurar módulo",
        "restore_credentials": "Restaurar as credenciais verificadas do módulo",
        "restore_credentials_input": "Introduzir as credenciais de autorização do módulo",
        "slots": "Posições de impressões digitais guardadas",
        "delete_slot": "Eliminar posição de impressão digital guardada",
        "setup_with_templates": "Configurar e rever impressões digitais guardadas",
        "reconnect_existing": "Religar módulo de impressões digitais registado"
      },
      "title": "Proteção do módulo de impressões digitais",
      "failure": "A verificação da proteção falhou: {{reason}}",
      "states": {
        "unknown": "A prontidão das impressões digitais não foi confirmada. Atualize ou diagnostique o leitor no Gestor ESPHome.",
        "offline": "O leitor de impressões digitais está offline.",
        "action_registration_pending": "O leitor está online, mas as ações do Home Assistant necessárias ainda estão a ser registadas. Aguarde um pouco e atualize o estado do firmware.",
        "component_failed": "O módulo de impressões digitais não respondeu por UART. Ligue o TX do ESP32 ao RX do módulo e o RX do ESP32 ao TX do módulo, com massa comum e 57 600 baud. Os sinais UART usam lógica de 3,3 V, mas isso não é necessariamente a tensão de alimentação do módulo: ligue o V+ do módulo à tensão exigida pela sua ficha técnica (normalmente 5 V nos módulos Grow óticos de 300 posições). Não ligue TX a TX.",
        "firmware_manifest_unavailable": "O leitor não publicou um manifesto de firmware compatível.",
        "firmware_mismatch": "O firmware em execução não corresponde ao método de segurança de impressões digitais configurado.",
        "native_stage2_required": "A fase 1 da proteção nativa está instalada. Grave a fase 2 antes do registo ou da autenticação.",
        "native_stage2_ready": "A fase 2 da proteção nativa de duas gravações está ativa.",
        "protected_verified": "Este leitor está associado ao seu módulo físico de impressões digitais verificado.",
        "provisioning": "A segurança do módulo está a ser configurada. A autorização por impressão digital continua bloqueada.",
        "unprotected": "A associação do módulo está desativada. Pode ser aceite outro módulo com posições ocupadas idênticas.",
        "replacement_suspected": "O módulo ligado não provou a identidade esperada. A autorização por impressão digital está em quarentena.",
        "recovery_required": "O segredo local de proteção não está disponível ou uma operação interrompida precisa de recuperação por um administrador. Os módulos Grow não podem ser repostos por software sem uma palavra-passe atual válida; use a recuperação documentada do fabricante ou substitua o módulo se nenhum candidato do cofre autenticar.",
        "inventory_mismatch": "O inventário de posições do módulo mudou inesperadamente. Reveja o módulo antes de restaurar o acesso por impressão digital.",
        "provisioning_required": "A proteção está ativada, mas o módulo físico tem de ser protegido antes de as impressões digitais poderem autorizar ações.",
        "verification_unavailable": "A última verificação do módulo não pôde ser concluída. Use Recuperar antes de usar impressões digitais.",
        "disabling": "O módulo está a ser reposto nos valores de segurança de fábrica. A autorização por impressão digital continua bloqueada até a alteração ser guardada de forma duradoura.",
        "esphome_entry_unavailable": "A entrada da integração ESPHome do leitor não está carregada. Recarregue-a e confirme que o nó volta a ligar-se.",
        "firmware_update_required": "O firmware instalado não consegue responder a um pedido de estado de impressões digitais a pedido. Regrave-o com uma definição RUBISE atual.",
        "firmware_response_timeout": "O RUBISE pediu um manifesto de firmware novo, mas o leitor não respondeu a tempo. Verifique a permissão de ações do HA, a conectividade e a ação de estado gerada.",
        "ha_actions_disabled": "O Home Assistant está a bloquear as ações enviadas por este dispositivo ESPHome. Abra Definições > Dispositivos e serviços > ESPHome, abra a configuração deste dispositivo e ative ‘Permitir que o dispositivo execute ações do Home Assistant’.",
        "ha_actions_unknown": "O RUBISE não conseguiu verificar a permissão de ações do Home Assistant para este dispositivo ESPHome. Confirme que a respetiva entrada da integração ESPHome continua a ser dona do dispositivo gerido, está carregada e permite ações do Home Assistant.",
        "preview_required": "Esta confirmação expirou ou já não corresponde ao leitor. Inicie a ação novamente a partir do cartão do leitor atual.",
        "service_rejected": "O Home Assistant rejeitou os dados da ação de impressões digitais. Recarregue o RUBISE e tente Recuperar novamente. Se persistir, regrave o YAML do leitor.",
        "revision_stale": "A configuração do leitor mudou depois de esta confirmação abrir. Reveja o estado atual e inicie a ação novamente.",
        "verification_required": "O firmware está ligado, mas a credencial do módulo guardada no cofre não foi autenticada nesta sessão de arranque. Use Recuperar."
      },
      "freshEnrollmentRequired": "Todas as impressões digitais têm de ser registadas de novo no módulo de substituição. Os números de posição existentes não são considerados de confiança.",
      "previews": {
        "replace": "O RUBISE criará uma nova geração de associação do módulo. Todas as credenciais de impressões digitais anteriores serão suspensas e exigirão um novo registo.",
        "verify": "O RUBISE autenticará o módulo atual e comparará a sua capacidade, nível de segurança e inventário completo de posições com o registo protegido.",
        "recover": "O RUBISE tentará primeiro o segredo atual, os pares parciais de fase persistidos e as entradas de recuperação locais, não colocadas em quarentena, deixadas por operações interrompidas. Estas verificações são só de leitura; a NVM do módulo só é alterada depois de uma delas autenticar. As impressões digitais permanecem bloqueadas até a verificação final ter êxito.",
        "provision": "O RUBISE preservará os modelos existentes fisicamente presentes, definirá uma palavra-passe e um endereço privados para o módulo, verificará o inventário de posições e associará as credenciais a este módulo.",
        "disable": "O RUBISE autenticará o módulo atual, repõe a respetiva palavra-passe e endereço nos valores de fábrica e depois permitirá a correspondência antiga só por posição. Isto reduz a proteção contra substituição.",
        "restore_credentials_input": "Introduza uma palavra-passe e um endereço atuais conhecidos. O RUBISE faz uma autenticação e uma verificação do inventário só de leitura antes de se oferecer para guardar seja o que for.",
        "setup_new": "Este módulo vazio autenticou com um perfil de fábrica conhecido. Confirme antes de o RUBISE criar uma nova geração de associação e instalar credenciais de proteção aleatórias.",
        "restore_credentials": "O conjunto de autorização submetido autenticou na sessão de arranque atual. Confirme o resultado censurado antes de restaurar a entrada do cofre cifrado ou de proteger um módulo vazio.",
        "delete_slot": "Reveja este modelo físico não associado antes de o eliminar. As credenciais associadas têm de ser removidas no Gestor de credenciais.",
        "slots": "O RUBISE autenticará o módulo protegido e lerá o seu inventário completo de posições. Isto não altera o módulo.",
        "setup_with_templates": "Este módulo, visto pela primeira vez, autenticou com um perfil de fábrica conhecido e contém impressões digitais guardadas. O RUBISE protegê-lo-á sem apagar os modelos e depois abrirá a revisão das impressões digitais guardadas.",
        "reconnect_existing": "O inventário do módulo autenticado com a credencial de fábrica corresponde exatamente a este leitor registado. O RUBISE restaurará o conjunto protegido existente e preservará a sua associação, geração e atribuições de credenciais."
      },
      "refreshingStatus": "A atualizar o estado do firmware…",
      "statusReady": "O firmware do leitor de impressões digitais e o módulo Grow estão prontos para registo.",
      "credentials": {
        "address": "Endereço atual do módulo",
        "password": "Palavra-passe atual do módulo",
        "addressHelp": "Exatamente oito dígitos hexadecimais. Endereço de fábrica padrão: FFFFFFFF.",
        "passwordHelp": "Exatamente oito dígitos hexadecimais. É verificada uma vez e nunca é devolvida ao navegador."
      },
      "appearsFactoryDefault": "Parece estar nas predefinições de fábrica",
      "inventoryCount": "Número de modelos verificados: {{count}}",
      "inventoryCount_one": "Número de modelos verificados: {{count}}",
      "detection": {
        "unsupported": "Este firmware não consegue executar a configuração protegida do módulo.",
        "factory_empty": "Parece estar nas predefinições de fábrica e vazio. Pronto para a configuração protegida.",
        "unreachable": "O módulo não respondeu às sondas de deteção só de leitura delimitadas.",
        "known_protected": "O conjunto de autorização existente no cofre autentica este módulo.",
        "ambiguous": "O módulo respondeu de forma inconsistente. Inspecione o diagnóstico antes de alterar a segurança.",
        "credentials_required": "O módulo comunica, mas nenhum dos conjuntos de autorização conhecidos do RUBISE o autentica.",
        "factory_with_templates": "As credenciais de fábrica autenticam, mas existem modelos. A configuração está bloqueada até haver uma revisão de substituição ou de adoção.",
        "known_recoverable": "Um conjunto de autorização guardado para esta mesma associação de módulo autentica-o. A recuperação preserva os seus modelos, posições, geração e associações de credenciais."
      },
      "credentialResults": {
        "restore_known_binding": "As credenciais correspondem à associação de módulo de confiança deste leitor.",
        "setup_empty": "As credenciais autenticam um módulo vazio. O RUBISE substitui-as por novas credenciais protegidas.",
        "inventory_review_required": "As credenciais autenticam, mas o inventário não pode herdar esta associação. Use a revisão de substituição ou de adoção."
      },
      "credentialsAcknowledgement": "Guarde estas credenciais apenas depois de a autenticação em direto e a verificação do inventário terem êxito.",
      "credentialsRestored": "As credenciais de autorização do módulo foram verificadas e restauradas. Atualize a prontidão antes do registo.",
      "setupAcknowledgement": "Compreendo que o módulo ficará bloqueado a esta instalação do RUBISE até a proteção ser desativada online.",
      "freshEnrollmentAcknowledgement": "Compreendo que as associações de impressões digitais anteriores serão suspensas e que todas as impressões digitais têm de ser registadas de novo.",
      "setupWarnings": "O hardware Grow não consegue provar que é genuinamente novo. O RUBISE alterará de forma permanente a palavra-passe e o endereço deste módulo, e as novas credenciais existirão apenas no cofre local cifrado. As configurações de origem ou de fábrica não o poderão usar enquanto a proteção estiver ativada. Desative a proteção com o módulo online antes de o mudar para outro controlador. Perder o cofre e as credenciais do módulo pode exigir a recuperação pelo fabricante ou a substituição do módulo. A configuração não regista nem apaga modelos de impressões digitais.",
      "slots": {
        "delete": "Eliminar",
        "slot": "Posição {{slot}}",
        "empty": "{{count}} posições vazias",
        "empty_one": "{{count}} posição vazia",
        "identifyAssign": "Identificar e atribuir",
        "bindingSummary": "{{bound}} associadas · {{unbound}} não associadas",
        "unbound": "Modelo físico não associado",
        "summary": "{{occupied}} de {{capacity}} posições ocupadas",
        "none": "O módulo não tem modelos de impressões digitais guardados.",
        "bound": "Associada a {{name}}. Remova-a no Gestor de credenciais.",
        "deleted": "A posição de impressão digital guardada foi eliminada e o inventário verificado foi atualizado.",
        "deleteWarning": "Eliminar o modelo de impressão digital guardado na posição física {{slot}}? Não pode ser desfeito."
      },
      "uiStates": {
        "ready": "Pronto",
        "checking": "A verificar o módulo",
        "reviewTemplates": "Rever impressões digitais guardadas",
        "reconnecting": "A religar automaticamente",
        "replacementRequired": "Revisão de substituição necessária",
        "reconnectRequired": "Confirmação de religação necessária"
      },
      "reconciliation": {
        "ready": "Módulo verificado automaticamente.",
        "recovered": "A proteção do módulo interrompida foi recuperada automaticamente.",
        "factory_empty": "Este módulo parece estar nas predefinições de fábrica e está pronto para configuração.",
        "unreachable": "O módulo não respondeu às verificações de autorização delimitadas.",
        "ambiguous": "O módulo respondeu, mas o seu estado não pôde ser classificado em segurança.",
        "disable_completed": "A operação interrompida de desativação da proteção foi concluída automaticamente.",
        "inventory_mismatch": "O inventário de impressões digitais guardadas não corresponde a este módulo registado.",
        "credentials_required": "O módulo comunica, mas nenhum conjunto de autorização conhecido autentica.",
        "factory_with_templates": "Este módulo parece estar nas predefinições de fábrica e contém impressões digitais guardadas que exigem revisão.",
        "factory_reconnect_required": "O módulo registado está a usar autorização de fábrica e exige confirmação de religação.",
        "known_protected": "O conjunto de autorização RUBISE registado autenticou.",
        "unsupported": "O firmware instalado não suporta este fluxo de reconciliação.",
        "known_recoverable": "Uma credencial de recuperação guardada autenticou. Confirme a recuperação antes de usar este leitor."
      }
    },
    "companion": {
      "unassigned": "Não atribuído",
      "assignedUser": "Utilizador RUBISE atribuído",
      "chooseUser": "Escolha um utilizador",
      "status": {
        "ready": "Pronto",
        "notReady": "Não está pronto"
      },
      "actions": {
        "disarm": "Desarmar",
        "arm_home": "Armar (casa)",
        "arm_away": "Armar (ausente)",
        "arm_night": "Armar (noite)",
        "arm_vacation": "Armar (férias)",
        "arm_custom_bypass": "Armar (exclusão personalizada)"
      },
      "profiles": {
        "personal": "Pessoal",
        "notification_only": "Só notificações",
        "shared_alarm_interface": "Painel de alarme"
      },
      "capabilities": {
        "supported": "Suportado",
        "unsupported": "Não suportado",
        "unknown": "Capacidade desconhecida"
      },
      "check": "Verificar prontidão",
      "reason": "Prontidão: {{reason}}",
      "unassign": "Desatribuir dispositivo",
      "usageProfile": "Perfil de utilização do dispositivo",
      "actionOverrides": "Definições próprias de cada ação",
      "dialogTitle": "Ações seguras — {{name}}",
      "policies": {
        "inherit": "Herdar a política global",
        "secure_device": "Aprovação segura do dispositivo",
        "secure_device_with_pin_fallback": "Dispositivo seguro, com alternativa por PIN",
        "rubise_pin": "PIN do RUBISE"
      },
      "secureApproval": "Aprovação segura do dispositivo",
      "title": "Dispositivos Companion pessoais",
      "pinFallback": "Permitir alternativa com PIN do RUBISE",
      "defaultPolicy": "Política predefinida para ações protegidas",
      "ready": "A aprovação segura do dispositivo está pronta.",
      "userSummary": "{{count}} dispositivos Companion atribuídos",
      "userSummary_one": "{{count}} dispositivo Companion atribuído",
      "saved": "A segurança do dispositivo Companion foi guardada.",
      "notReady": "A aprovação segura do dispositivo não está pronta: {{reason}}.",
      "profileHelp": {
        "notification_only": "Só recebe notificações e não pode aprovar ações protegidas.",
        "personal": "Um dispositivo controlado por um utilizador atribuído. Elegível para aprovação segura do dispositivo.",
        "shared_alarm_interface": "Um controlo de alarme partilhado. Pode receber notificações, mas não pode representar um utilizador para a aprovação segura."
      },
      "empty": "Não há destinos de notificação da Companion App registados. Detete primeiro um em Dispositivos.",
      "sosUnchanged": "A confirmação e o encerramento de SOS mantêm as respetivas políticas de PIN do RUBISE e de dispositivos de confiança; esta definição não alarga a autoridade sobre o SOS.",
      "securityWarning": "Atribua apenas um dispositivo pessoal controlado por este utilizador. Os tablets de alarme partilhados e os dispositivos só de notificações não podem aprovar ações protegidas.",
      "pinFallbackHelp": "Gera a ação por PIN existente quando a aprovação segura não pode ser oferecida em segurança. Uma divergência de segurança ou uma repetição nunca recorre à alternativa depois de o botão ser tocado.",
      "secureApprovalHelp": "Permite que este dispositivo pessoal aprove uma ação elegível de uma notificação depois da autenticação no dispositivo. A autorização é de utilização única, de curta duração e ligada a este dispositivo, utilizador, ação e incidente.",
      "description": "Atribua destinos de notificação de confiança da Companion App a utilizadores RUBISE e escolha como são aprovadas as ações protegidas do alarme. O Gestor de credenciais é a fonte de verdade desta relação de segurança.",
      "configure": "Configurar segurança"
    },
    "capability": {
      "untrusted": "Sem confiança",
      "identity_only": "Só identificar",
      "authentication": "Autenticação",
      "direct_action": "Ação direta"
    },
    "actionTags": {
      "title": "Etiquetas que executam ações",
      "count_one": "{{count}} etiqueta",
      "count": "{{count}} etiquetas",
      "edit": "Editar em Receitas",
      "purpose": "Para que serve?",
      "person": "Identificar uma pessoa",
      "personHelp": "Uma etiqueta, um cartão ou um dedo que arma e desarma em nome dessa pessoa.",
      "actions": "Executar ações",
      "actionsHelp": "Um autocolante ou código que apaga as luzes, arma o modo Noite e muito mais. É configurado em Receitas.",
      "homeAssistantTitle": "Etiquetas do Home Assistant",
      "homeAssistantHelp": "O RUBISE não tem definições para estas. O Home Assistant pode já usá-las numa automatização.",
      "giveActions": "Dar-lhe ações",
      "makePersonal": "Torná-la pessoal",
      "open": "Mostrar esta etiqueta",
      "loadFailed": "Não foi possível carregar as etiquetas do Home Assistant.",
      "labelFailed": "Não foi possível abrir a etiqueta para imprimir."
    }
  },
  "cameras": {
    "previewOff": "Pré-visualização automática desligada",
    "genericMediaOnly": "A Câmara genérica publica vídeo, não eventos de deteção. O estado “idle” da câmara não indica movimento nem uma pessoa. Adicione uma origem de deteção do fabricante ou ONVIF, ou escolha abaixo uma entidade HA existente.",
    "availableDetectionSources": "Origens de deteção do Home Assistant",
    "chooseDetectionSource": "Escolha uma origem de deteção",
    "sameDevice": "Mesmo dispositivo",
    "sameDeviceSources": "origens por mapear neste dispositivo HA",
    "noPublishedSources": "O Home Assistant não publicou nenhuma entidade de deteção. Uma câmara por si só não consegue fornecer deteção de pessoas.",
    "catalogSafety": "As origens novas começam apenas como diagnóstico. Escolha uma origem exata de pessoa e uma zona de alarme antes de ativar o uso no alarme.",
    "refreshPartial": "A alteração pode ter sido guardada, mas não foi possível atualizar o estado da câmara. Atualize a página antes de tentar novamente.",
    "snapshotSourceFailed": "O Home Assistant não conseguiu obter uma imagem. Verifique o URL da imagem fixa ou a origem do fluxo da câmara no Home Assistant.",
    "snapshotNotSupported": "Esta câmara não tem uma origem de captura de imagem funcional. Configure um fornecedor de imagem fixa no Home Assistant ou use capturas ONVIF.",
    "title": "Câmaras",
    "alertOnly": "Só alerta",
    "add": "Gerir câmara",
    "alarmSensors": "Sensores de câmara",
    "managed": "Câmaras geridas",
    "candidates": "Câmaras do Home Assistant",
    "discover": "Detetar câmaras",
    "addManual": "Adicionar origem de câmara",
    "detections": "Canais de deteção",
    "intro": "Use as deteções das câmaras como sensores e alertas do alarme. O Home Assistant trata do vídeo em direto.",
    "attention": "Requerem atenção",
    "available": "Disponível",
    "unavailable": "Indisponível",
    "configure": "Configurar",
    "save": "Guardar",
    "close": "Fechar",
    "onvif": {
      "password": "Palavra-passe",
      "up": "Inclinar para cima",
      "zoom_in": "Aumentar zoom",
      "username": "Nome de utilizador",
      "left": "Rodar à esquerda",
      "zoom_out": "Diminuir zoom",
      "right": "Rodar à direita",
      "down": "Inclinar para baixo",
      "port": "Porta ONVIF",
      "add": "Adicionar câmara",
      "topics": "tópicos de eventos",
      "ptzAvailable": "PTZ disponível",
      "profiles": "perfis multimédia",
      "test": "Testar ligação",
      "select": "Usar esta câmara",
      "ptzUnavailable": "Sem capacidade PTZ",
      "probeReady": "Ligação verificada",
      "relink": "Voltar a associar câmara ONVIF",
      "discover": "Detetar câmaras locais",
      "title": "Adicionar câmara ONVIF direta",
      "host": "Endereço IP local da câmara",
      "name": "Nome apresentado (opcional)",
      "ptzControls": "Rotação horizontal, inclinação e zoom da câmara",
      "safeDefaults": "Os tópicos de eventos começam apenas como diagnóstico. Escolha explicitamente uma entrada do alarme depois do registo.",
      "clockProblem": "O relógio da câmara está errado ou não pode ser lido, por isso o RUBISE ignora as deteções dela. Acerte a data e a hora da câmara e depois verifique uma deteção em direto.",
      "haTransportGuidance": "No Home Assistant, abra Definições > Dispositivos e serviços > ONVIF > Configurar. Para a Tapo C200, experimente primeiro o transporte RTSP UDP; o UDP multicast também entregou eventos de Pessoa num teste, ao contrário do TCP/HTTP. O transporte RTSP controla o vídeo, por isso verifique um evento real de Pessoa em cada câmara antes de a usar no alarme."
    },
    "enable": "Ativar",
    "disable": "Desativar",
    "exclude": "Excluir",
    "restore": "Restaurar",
    "forget": "Esquecer",
    "reconcile": "Atualizar capacidades",
    "lifecycle": {
      "managed": "Geridas",
      "disabled": "Desativadas",
      "excluded": "Excluídas"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Só diagnóstico",
      "alert_only": "Só alerta",
      "ignore": "Ignorar",
      "alarm_sensor": "Sensor de alarme"
    },
    "type": {
      "motion": "Movimento",
      "occupancy": "Ocupação",
      "sound": "Som",
      "tamper": "Antissabotagem",
      "custom": "Personalizado",
      "pet": "Animal",
      "person": "Pessoa",
      "vehicle": "Veículo",
      "package": "Encomenda",
      "doorbell": "Campainha",
      "intrusion": "Intrusão",
      "crying": "Choro de bebé",
      "glass_break": "Vidro partido",
      "scene_change": "Mudança de cena",
      "line_crossing": "Passagem de linha",
      "health_problem": "Problema da câmara"
    },
    "stopTest": "Parar teste",
    "working": "A processar...",
    "openCamera": "Abrir câmara",
    "name": "Nome da câmara",
    "destinationLabel": "Utilização no RUBISE",
    "takeSnapshot": "Tirar captura",
    "lastDetection": "Última deteção",
    "observedLive": "Atividade em direto observada",
    "advertisedOnly": "Disponível, ainda não observada",
    "neverObserved": "Ainda não foi registada atividade de deteção",
    "inferredType": "Tipo inferido a partir do nome",
    "useForAlerts": "Alertas de sensores",
    "useForAlarm": "Disparo do alarme",
    "motionWarning": "O movimento genérico pode ser acionado por insetos, animais de estimação ou pela sensibilidade da câmara. Verifique eventos reais antes de o usar no alarme.",
    "advancedSource": "Detalhes da origem e mapeamento manual",
    "addOrRepairSource": "Adicionar ou reparar uma origem de deteção",
    "detectionType": "Tipo de deteção",
    "test": "Testar deteções",
    "group": {
      "home_assistant": "Câmaras do Home Assistant",
      "onvif": "Câmaras ONVIF diretas",
      "manual": "Câmaras genéricas / manuais",
      "unavailable": "Indisponíveis / Precisam de reparação"
    },
    "noMedia": "Sem entidade de câmara",
    "detectionSource": "Entidade de deteção",
    "snapshotLoading": "A carregar captura",
    "sourceEventType": "Tipo de evento da origem",
    "onvifTopic": "Tópico de evento ONVIF",
    "keepZone": "Manter a zona atual",
    "mapTopic": "Adicionar como diagnóstico",
    "testObserved": "Deteções observadas",
    "addDetection": "Adicionar origem de deteção",
    "unknownTopics": "Tópicos ONVIF não mapeados",
    "snapshotAlt": "Captura de configuração da câmara",
    "saved": "Definições da câmara guardadas.",
    "identity": "Identidade estável da origem",
    "empty": "Ainda não há câmaras geridas.",
    "cameraEntity": "Entidade de câmara do Home Assistant (opcional)",
    "errors": {
      "onvif_ptz_busy": "Está em curso outro movimento PTZ.",
      "onvif_credentials_invalid": "Introduza o nome de utilizador e a palavra-passe da câmara.",
      "onvif_endpoint_invalid": "Introduza um endereço e uma porta ONVIF locais válidos.",
      "onvif_connect_timeout": "A câmara ONVIF não respondeu a tempo.",
      "onvif_ptz_failed": "O comando PTZ falhou. A deteção não é afetada.",
      "onvif_endpoint_already_managed": "Este ponto de acesso ONVIF já é gerido pelo RUBISE.",
      "sensor_binding_conflict": "Esta entidade já está associada a outro sensor gerido.",
      "camera_zone_required": "Escolha uma zona antes de usar esta deteção no alarme.",
      "camera_test_already_active": "Já está a decorrer um teste de deteção de câmara. Pare-o primeiro.",
      "onvif_discovery_failed": "A deteção ONVIF falhou; introduza o endereço da câmara manualmente.",
      "camera_detection_entity_missing": "A entidade de deteção não está atualmente disponível no Home Assistant.",
      "onvif_probe_busy": "Estão a decorrer demasiados testes de ligação a câmaras. Tente novamente dentro de instantes.",
      "onvif_ptz_unsupported": "Este perfil de câmara não suporta movimento PTZ contínuo seguro.",
      "camera_detection_source_conflict": "Esta origem de deteção já está atribuída a outro canal de câmara.",
      "camera_save_failed": "Não foi possível guardar a configuração da câmara. Não foi aplicada nenhuma alteração.",
      "onvif_discovery_unavailable": "A deteção ONVIF local está indisponível; introduza o endereço da câmara manualmente.",
      "onvif_connect_failed": "Não foi possível ligar à câmara ONVIF. Verifique o endereço e as credenciais.",
      "camera_event_type_required": "Introduza o tipo de evento exato da origem antes de usar este evento em alertas ou alarmes.",
      "onvif_already_in_home_assistant": "Esta câmara ONVIF já está configurada no Home Assistant. Use antes as respetivas entidades HA.",
      "onvif_dependency_unavailable": "Não foi possível instalar a biblioteca ONVIF opcional. As deteções das câmaras do Home Assistant não são afetadas.",
      "onvif_ptz_stop_failed": "O comando de paragem PTZ falhou. Verifique a posição da câmara; o tempo limite no dispositivo deve parar o movimento."
    },
    "onvifItem": "Item de evento ONVIF (entrada exata, p. ex. ishuman)",
    "snapshotPrivacy": "Esta pré-visualização de configuração não é guardada pelo RUBISE.",
    "error": "Não foi possível concluir a operação da câmara.",
    "snapshotUnavailable": "O Home Assistant não fornece um proxy de capturas para esta câmara.",
    "forgetConfirm": "Esquecer esta câmara e quaisquer credenciais ONVIF diretas guardadas?",
    "snapshotFailed": "O pedido de captura falhou; a deteção da câmara não é afetada.",
    "noDetections": "Não há origens de deteção configuradas. Adicione uma entidade do Home Assistant suportada.",
    "discoveryUnavailable": "A deteção de câmaras está indisponível. As deteções das câmaras geridas continuam ativas.",
    "manualMediaNote": "As origens só de vídeo não fornecem deteções. Associe um sensor binário ou uma entidade de eventos para usar no alarme.",
    "monitor": "Monitorizar",
    "manage": "Gerir",
    "previous": "Anterior",
    "next": "Seguinte",
    "seconds": "segundos",
    "off": "Desligado",
    "detectedAt": "Detetado",
    "capturedAt": "Capturado",
    "refreshPreview": "Atualizar imagem",
    "noPreview": "Ainda sem pré-visualização",
    "captureFailed": "A captura falhou",
    "eventStills": "Imagens das deteções",
    "captureInterval": "Pré-visualização automática",
    "noEventStills": "Sem imagens de deteção",
    "captureQueued": "Captura de imagem em fila.",
    "eventStillAlt": "Imagem de deteção da câmara",
    "captureOnDetection": "Capturar uma imagem nesta deteção",
    "actionsMore": "Mais ações",
    "overview": "Resumo",
    "diagnostics": "Diagnóstico",
    "access": "Acesso móvel",
    "mobileControls": "Controlos da câmara no telemóvel",
    "mobileAccess": "Quem pode ver esta câmara",
    "mobileAccessModes": {
      "admin_only": "Só administradores",
      "all": "Todos os perfis móveis",
      "restricted": "Só os utilizadores selecionados"
    },
    "mobileAccessAllow": "Utilizadores permitidos",
    "mobileAccessMode": "Política de visualização",
    "mobileAccessDeny": "Utilizadores excluídos",
    "addCatalogDetection": "Adicionar do catálogo",
    "addManualDetection": "Adicionar manualmente"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Armazenamento {used}; recuperação {recovery}; livre {free}",
      "capacityForecast": "Crescimento do diário {daily}/dia; autonomia da reserva {days} dias (sem recuperação de espaço)",
      "capacityWarning": "O armazenamento pode atingir a reserva do diário em 7 dias.",
      "pendingMutations": "Pendentes {count}; tamanho estimado {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "A exportação cabe nos limites do importador.",
      "importWarning": "A exportação está perto ou fora dos limites do importador, ou a compatibilidade é desconhecida.",
      "importNearLimit": "A exportação cabe mas está perto de um limite de tamanho do importador.",
      "importIncompatible": "A exportação não cumpre os limites ou o esquema atuais do importador.",
      "importUnknown": "A compatibilidade da exportação é desconhecida porque o limite HTTP não está disponível."
    }
  }
};
