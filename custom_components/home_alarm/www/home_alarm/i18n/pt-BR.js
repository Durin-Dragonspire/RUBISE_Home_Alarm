export default {
  "meta": {
    "id": "pt-BR",
    "label": "Portuguese (Brazil)",
    "nativeLabel": "Português (Brasil)",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Falha ao carregar o painel do RUBISE Home Alarm."
    },
    "tabs": {
      "overview": "Visão geral",
      "users": "Usuários",
      "modes": "Modos",
      "zones": "Zonas",
      "sensors": "Sensores",
      "rfBridge": "RF Bridge",
      "devices": "Dispositivos",
      "recipes": "Receitas",
      "esphomeManager": "Gerenciador ESPHome",
      "notifications": "Notificações",
      "sensorAlerts": "Alertas de sensores",
      "system": "Sistema",
      "mqttManager": "Gerenciador MQTT",
      "help": {
        "overview": "Estado atual do alarme e resumo da configuração.",
        "users": "PINs, funções e credenciais.",
        "modes": "Comportamento dos modos de armar.",
        "zones": "Grupos e áreas de sensores.",
        "sensors": "Sensores de alarme gerenciados.",
        "sensorAlerts": "Regras de alerta por sensor.",
        "notifications": "Dispositivos, grupos e regras de notificação.",
        "recipes": "Ações e agendamentos disparados pelo alarme.",
        "devices": "Descubra as entidades do Home Assistant.",
        "mqttManager": "Bridge MQTT e descoberta.",
        "rfBridge": "Pareamento e diagnóstico dos sensores RF integrados.",
        "esphomeManager": "Dispositivos ESPHome e gerador de YAML.",
        "system": "Configurações globais.",
        "alarmCard": "Personalize o cartão de alarme do painel e o assistente de configuração.",
        "sos": "Coação silenciosa, origens de pânico e incidentes de emergência."
      },
      "alarmCard": "Cartão de alarme",
      "sos": "SOS / Coação"
    },
    "common": {
      "actions": "Ações",
      "add": "Adicionar",
      "adding": "Adicionando...",
      "advancedMode": "Modo avançado",
      "alarm": "Alarme",
      "all": "Todos",
      "apply": "Aplicar",
      "available": "disponível",
      "bindings": "vínculo(s)",
      "cancel": "Cancelar",
      "change": "Alterar",
      "clear": "Limpar",
      "close": "Fechar",
      "confirm": "Confirmar",
      "conflict": "As configurações foram alteradas em outro lugar. Atualize e revise antes de salvar.",
      "continue": "Continuar",
      "copy": "Copiar",
      "copied": "copiado",
      "delete": "Excluir",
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
      "loading": "Carregando",
      "managed": "Gerenciado",
      "no": "Não",
      "never": "nunca",
      "none": "Nenhum",
      "refresh": "Atualizar",
      "reload": "Recarregar",
      "remove": "Remover",
      "replace": "Substituir",
      "reset": "Redefinir",
      "resetStats": "Zerar estatísticas",
      "retry": "Tentar novamente",
      "save": "Salvar",
      "saved": "Salvo",
      "saving": "Salvando...",
      "search": "Pesquisar",
      "settings": "Configurações",
      "showAll": "Mostrar tudo ({{count}})",
      "showAll_one": "Mostrar tudo ({{count}})",
      "showLess": "Mostrar menos",
      "unavailable": "indisponível",
      "unknown": "Desconhecido",
      "unsaved": "Não salvo",
      "validate": "Validar",
      "yes": "Sim",
      "states": {
        "disarmed": "Desarmado",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado noite",
        "armed_vacation": "Armado férias",
        "armed_custom_bypass": "Armado com bypass personalizado",
        "arming": "Armando",
        "arming_home": "Armando em casa",
        "arming_away": "Armando ausente",
        "pending": "Pendente",
        "triggered": "Disparado",
        "sos_triggered": "SOS / Coação disparado",
        "sos_cleared": "SOS / Coação encerrado"
      },
      "print": "Imprimir",
      "deleteConfirm": "Excluir {{name}}?",
      "help": "Ajuda",
      "enabledLabel": "Ativado",
      "disabledLabel": "Desativado",
      "typeToConfirm": "Digite a frase para confirmar",
      "ok": "OK",
      "hide": "Ocultar"
    },
    "errors": {
      "unexpected": "Ocorreu um erro inesperado",
      "loadConfig": "Falha ao carregar a configuração",
      "panelSectionFailed": "Falha ao carregar uma seção do painel",
      "saveFailed": "Falha ao salvar",
      "adminPinRequired": "PIN do administrador necessário para esta alteração",
      "reloadFailed": "Falha ao recarregar",
      "actionFailed": "Falha na ação",
      "sectionFailedToLoad": "Falha ao carregar uma seção do painel",
      "sectionFailedToRender": "Falha ao exibir uma seção do painel",
      "configReloadFailed": "Falha ao recarregar a configuração",
      "retry": "Tentar novamente",
      "reloadPanel": "Recarregar o painel",
      "resumeRecovered": "Painel recuperado após a retomada do navegador",
      "activeTabUnavailable": "A seção ativa não está mais disponível",
      "transitionRecovered": {
        "title": "Transição do alarme recuperada",
        "message": "A operação de armar anterior não foi concluída e o alarme voltou para Desarmado."
      },
      "adminPinTitle": "Confirmar com o PIN do administrador",
      "admin_pin_required": "PIN do administrador necessário para esta alteração",
      "adminPinNotEntered": "Não salvo. Esta alteração precisa de um PIN de administrador.",
      "adminPinWrong": "Não salvo. Esse PIN de administrador está errado.",
      "door_side_unknown": "O RUBISE não ouviu a porta com clareza. Abra ou feche a porta uma vez e responda de novo.",
      "integrated_rf_bridge_disabled": "O RF Bridge está desligado. Ligue-o nas configurações do RF Bridge.",
      "notifications_disabled": "As notificações estão desligadas. Ligue-as em Notificações.",
      "notification_device_disabled": "Este dispositivo ainda não recebe alertas do RUBISE. Ative-o primeiro.",
      "no_enabled_notification_targets": "Nenhum dispositivo está ativado para notificações ainda.",
      "pin_already_in_use": "Este PIN já está em uso. Escolha outro.",
      "invalid_pin_format": "Um PIN tem de 4 a 10 dígitos."
    },
    "overview": {
      "currentState": "Estado atual",
      "armDisarm": "Armar / Desarmar",
      "dashboards": "Painel",
      "enterPin": "Digite o PIN",
      "pinRequired": "PIN obrigatório",
      "submit": "Enviar",
      "cancelAction": "Cancelar",
      "noActiveZones": "Nenhuma zona ativa",
      "sensorsOnline": "Sensores online",
      "zonesCovered": "Zonas cobertas",
      "recentActivity": "Atividade recente",
      "cards": {
        "notificationTargets": "Destinos de notificação",
        "sensorSummary": "Resumo dos sensores",
        "systemSetup": "Configuração do sistema",
        "automationSummary": "Resumo das automações",
        "companionTargets": "Destinos de notificação do app",
        "cameras": "Câmeras gerenciadas"
      },
      "metrics": {
        "enabled": "Ativados",
        "available": "Disponíveis",
        "unavailable": "Indisponíveis",
        "total": "Total",
        "managed": "Gerenciados",
        "known": "Conhecidos",
        "alerts": "Alertas",
        "armModes": "Modos de armar",
        "visibleZones": "Zonas visíveis",
        "admins": "Admins",
        "otherUsers": "Outros usuários",
        "alarmActions": "Ações do alarme",
        "inputAdapters": "Adaptadores de entrada",
        "schedules": "Agendamentos",
        "targets": "Destinos",
        "alertRules": "Regras de alerta",
        "users": "Usuários",
        "reactions": "Reações",
        "actionSchedules": "Agendamentos de ações",
        "vacationSchedules": "Agendamentos de férias",
        "alarmSchedules": "Agendamentos do alarme",
        "paired": "Pareados",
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
        "historyPanelEnabled": "Painel de histórico ativado",
        "historyPanelDisabled": "Painel de histórico desativado",
        "noAutomationRecipes": "Nenhuma receita de automação configurada",
        "moreUnavailable": "mais {{count}} indisponíveis",
        "moreUnavailable_one": "mais {{count}} indisponível",
        "armModesEnabled": "{{count}} modos de armar ativados",
        "armModesEnabled_one": "{{count}} modo de armar ativado",
        "usersGuests": "{{users}} usuários, {{guests}} convidados",
        "reactionsSchedules": "{{reactions}} reações, {{schedules}} agendamentos",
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
        "description": "A Visão geral é um painel de saúde e navegação. Use o Cartão de alarme inteligente para armar e desarmar.",
        "ready": "Pronto",
        "protected": "Protegido",
        "pending": "Armando ou aguardando",
        "triggered": "Alarme disparado",
        "triggeredBy": "Disparado por {{sensor}}",
        "exitDelay": "Atraso de saída: {{seconds}}s",
        "entryDelay": "Atraso de entrada: {{seconds}}s",
        "waiting": "Aguardando atualização",
        "lastActivity": "Última atividade: {{sensor}} · {{time}}",
        "noActivity": "Nenhuma atividade recente de sensores"
      },
      "actions": {
        "openAlarmCard": "Abrir o Cartão de alarme",
        "openHistory": "Abrir o Histórico",
        "enableHistory": "Ativar o Histórico",
        "openNotifications": "Abrir Notificações",
        "openSensors": "Abrir Sensores",
        "openSensorAlerts": "Abrir Alertas de sensores",
        "openSystem": "Abrir Sistema",
        "openUsers": "Abrir Usuários",
        "openRecipes": "Abrir Receitas",
        "openRfBridge": "Abrir o RF Bridge",
        "openEspHome": "Abrir o Gerenciador ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Requer atenção",
        "critical": "Crítico",
        "neutral": "Estado"
      },
      "health": {
        "title": "Saúde do sistema",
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
          "ok": "Nenhum sensor ativo informado",
          "active": "{{count}} sensores ativos",
          "active_one": "{{count}} sensor ativo"
        },
        "system": {
          "title": "Configuração do sistema",
          "ok": "A configuração básica parece pronta",
          "historyOff": "Painel de histórico desativado"
        },
        "automation": {
          "title": "Resumo das automações",
          "summary": "{{reactions}} reações · {{schedules}} agendamentos",
          "invalid": "{{count}} agendamentos inválidos",
          "invalid_one": "{{count}} agendamento inválido"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Execução ativa",
          "enabled": "Ativado, aguardando atividade",
          "disabled": "RF Bridge integrado desativado"
        },
        "esphome": {
          "title": "Gerenciador ESPHome",
          "summary": "{{count}} dispositivos gerenciados",
          "summary_one": "{{count}} dispositivo gerenciado",
          "empty": "Nenhum dispositivo gerenciado"
        }
      },
      "attention": {
        "title": "Requer atenção",
        "description": "Itens que pedem ação, com motivo e impacto claros.",
        "notificationsDisabled": {
          "title": "As notificações estão desativadas",
          "description": "O RUBISE está configurado para não enviar notificações.",
          "reason": "A chave global de Notificações está desligada.",
          "impact": "Eventos de alarme, SOS e Alerta de sensor ainda podem ser registrados, mas ninguém será notificado pelos destinos configurados."
        },
        "noNotificationTargets": {
          "title": "Nenhum destino de notificação configurado",
          "description": "Não há destino para o envio de alertas.",
          "reason": "Nenhum app para celular, serviço notify ou destino de evento personalizado está configurado.",
          "impact": "Mesmo com as notificações ativadas, o RUBISE não tem para onde enviar as mensagens de alarme ou de alerta de sensor."
        },
        "notificationUnavailable": {
          "title": "{{count}} destinos de notificação indisponíveis",
          "title_one": "{{count}} destino de notificação indisponível",
          "description": "Um ou mais destinos de notificação ativados não podem ser alcançados no momento.",
          "reason": "{{count}} destinos ativados informam estar indisponíveis ou sem informação de disponibilidade.",
          "reason_one": "{{count}} destino ativado informa estar indisponível ou sem informação de disponibilidade.",
          "impact": "Notificações importantes de alarme ou de alerta de sensor podem não chegar a todos os dispositivos ou serviços previstos."
        },
        "noManagedSensors": {
          "title": "Nenhum sensor de alarme gerenciado",
          "description": "O alarme não tem um inventário de sensores gerenciados para avaliar.",
          "reason": "Nenhum sensor gerenciado pelo RUBISE está configurado.",
          "impact": "As zonas e os modos de alarme não podem proteger a casa até que sensores sejam adicionados e atribuídos."
        },
        "activeSensors": {
          "title": "{{count}} sensores ativos",
          "title_one": "{{count}} sensor ativo",
          "description": "Os sensores ficam ativos enquanto o estado do alarme os torna relevantes.",
          "reason": "O alarme está armado, armando, pendente ou disparado e há {{count}} sensores ativos.",
          "reason_one": "O alarme está armado, armando, pendente ou disparado e há {{count}} sensor ativo.",
          "impact": "Sensores abertos ou ativos podem afetar a prontidão, o atraso de entrada/saída ou o contexto do disparo atual."
        },
        "sensorAlertsDisabled": {
          "title": "Alertas de sensores configurados, mas desativados",
          "description": "Alertas silenciosos de presença estão configurados, mas não serão disparados.",
          "reason": "Existem {{count}} regras de Alerta de sensor, mas o recurso Alertas de sensores está desativado.",
          "reason_one": "Existe {{count}} regra de Alerta de sensor, mas o recurso Alertas de sensores está desativado.",
          "impact": "O alarme principal não muda, mas essas regras somente de notificação não vão notificar quando sensores ou zonas correspondentes ficarem ativos."
        },
        "historyDisabled": {
          "title": "Painel de histórico desativado",
          "description": "O painel nativo de Histórico detalhado não está registrado.",
          "reason": "A configuração do painel de Histórico do alarme está desativada.",
          "impact": "A Visão geral ainda pode mostrar um breve resumo da atividade recente, mas linhas do tempo detalhadas, reprodução, mapas de calor e exportações ficam indisponíveis na barra lateral."
        },
        "noAdmins": {
          "title": "Nenhum usuário administrador configurado",
          "description": "Nenhum usuário do RUBISE tem atualmente a função de administrador.",
          "reason": "A lista de Usuários não tem nenhum usuário com a função de administrador.",
          "impact": "Os fluxos de gerenciamento e de recuperação podem ficar confusos, porque as ações restritas a administradores exigem uma conta de administrador."
        },
        "invalidSchedules": {
          "title": "{{count}} agendamentos inválidos",
          "title_one": "{{count}} agendamento inválido",
          "description": "Alguns agendamentos de Receitas não puderam ser registrados pelo agendador.",
          "reason": "{{count}} agendamentos têm horário, dia, ação ou configuração de segurança inválidos.",
          "reason_one": "{{count}} agendamento tem horário, dia, ação ou configuração de segurança inválidos.",
          "impact": "Esses agendamentos não vão rodar até que a configuração seja corrigida."
        },
        "noNextRun": {
          "title": "{{count}} agendamentos sem próxima execução",
          "title_one": "{{count}} agendamento sem próxima execução",
          "description": "Alguns agendamentos ativados não têm nenhuma nova execução prevista.",
          "reason": "{{count}} agendamentos estão ativados, mas não têm horário de execução futuro.",
          "reason_one": "{{count}} agendamento está ativado, mas não tem horário de execução futuro.",
          "impact": "O agendamento pode estar intencionalmente fora de uso, ou pode precisar de ajuste nos dias, no horário, nas ações ou nos limites de modo."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge desativado com sensores pareados",
          "description": "Existem sensores RF pareados, mas a execução do RF Bridge integrado está desligada.",
          "reason": "O RF Bridge tem sensores pareados armazenados enquanto a recepção RF integrada está desativada.",
          "impact": "As definições dos sensores RF armazenadas permanecem, mas a atividade RF em tempo real não será processada pelo bridge integrado."
        },
        "rfWarnings": {
          "title": "{{count}} avisos do RF Bridge",
          "title_one": "{{count}} aviso do RF Bridge",
          "description": "O diagnóstico do RF Bridge encontrou grupos de avisos que podem precisar de revisão.",
          "reason": "{{count}} grupos de avisos do RF Bridge estão informados no momento.",
          "reason_one": "{{count}} grupo de avisos do RF Bridge está informado no momento.",
          "impact": "Alguns sensores RF podem ter problemas de mapeamento, reconhecimento, filtragem ou capacidade de disparo."
        },
        "esphomeWarnings": {
          "title": "{{count}} avisos do ESPHome",
          "title_one": "{{count}} aviso do ESPHome",
          "description": "O Gerenciador ESPHome tem avisos gerados ou no nível dos dispositivos.",
          "reason": "{{count}} avisos do ESPHome estão informados no momento.",
          "reason_one": "{{count}} aviso do ESPHome está informado no momento.",
          "impact": "Os painéis gerados ou os módulos gerenciados ainda podem funcionar, mas a configuração deles deve ser revisada antes de você confiar neles."
        },
        "labels": {
          "reason": "Motivo:",
          "impact": "Por que importa:"
        },
        "dismiss": "Dispensar",
        "dismissAria": "Dispensar {{title}}",
        "showDismissed": "Mostrar dispensados ({{count}})",
        "showDismissed_one": "Mostrar dispensados ({{count}})",
        "dismissedDescription": "Os avisos atuais foram dispensados. Eles voltam se o estado de saúde relacionado mudar.",
        "notificationRuleNoRecipients": {
          "title": "“{{rule}}” não notifica ninguém",
          "description": "Esta notificação está ativada, mas nenhum dos seus grupos tem um celular ou destino ativado.",
          "reason": "Todos os grupos desta regra estão vazios, ou os dispositivos deles estão desativados ou não foram atribuídos a um administrador.",
          "impact": "Quando isso acontece, o RUBISE registra o evento, mas ninguém recebe notificação. Adicione um dispositivo ao grupo ou escolha outro grupo."
        }
      },
      "registry": {
        "description": "Saúde operacional atual a partir de verificações compartilhadas do back-end. Os sistemas opcionais saudáveis ficam compactos.",
        "openConfiguration": "Revisar a configuração",
        "healthySystems": "Sistemas saudáveis ({{count}})",
        "healthySystems_one": "Sistemas saudáveis ({{count}})",
        "loading": "Carregando a saúde do sistema.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Requer atenção",
          "critical": "Crítico",
          "unknown": "Desconhecido",
          "disabled": "Desativado",
          "not_configured": "Não configurado"
        },
        "categories": {
          "core_protection": "Proteção principal",
          "communications": "Comunicações",
          "automation": "Automação",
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
          "recipes": "Receitas e agendamentos",
          "sensor_alerts": "Alertas de sensores",
          "storage": "Saúde do armazenamento",
          "backup_recovery": "Backup e recuperação",
          "sos_duress": "SOS / Coação",
          "capability_registry": "Ações do alarme",
          "guided_test": "Teste guiado do alarme",
          "phone_departure": "Saída do celular",
          "history_retention": "Retenção do histórico",
          "configuration_sync": "Sincronização da configuração",
          "cameras": "Câmeras"
        },
        "summary": {
          "sos": "Incidente de SOS ativo: {{active}}",
          "phoneDeparture": "{{rules}} regras de Smart Arm; {{profiles}} perfis de localização",
          "capabilities": "{{targets}} destinos registrados; {{unavailable}} indisponíveis",
          "sync": "A revisão da configuração {{revision}} está sincronizada",
          "history": "Retenção do histórico: {{days}} dias",
          "guidedTest": "Estado do teste guiado: {{status}}",
          "alarmRuntime": "Estado atual: {{state}}",
          "protection": "{{modes}} modos ativados protegem {{sensors}} sensores",
          "sensors": "{{enabled}} ativados; {{unavailable}} indisponíveis",
          "notifications": "{{available}} de {{eligible}} destinos ativados estão acessíveis",
          "mqtt": "{{subscriptions}} assinaturas ativas",
          "rfBridge": "{{paired}} sensores pareados; execução ativa: {{runtime}}",
          "esphome": "{{enabled}} dispositivos ativados; {{unavailable}} indisponíveis; {{unknown}} aguardando estado em tempo real",
          "recipes": "{{active}} automações ativas; {{invalid}} inválidas",
          "sensorAlerts": "{{rules}} regras; {{suspended}} suspensas",
          "storage": "As gravações do armazenamento canônico são monitoradas",
          "backup": "{{snapshots}} snapshots de recuperação disponíveis",
          "checkFailed": "Esta verificação de saúde não pôde ser concluída",
          "unknown": "A saúde está desconhecida no momento",
          "access": "{{users}} usuários; {{admins}} administradores",
          "cameras": "{{enabled}} detecções de câmera em uso; {{unavailable}} indisponíveis",
          "sosClear": "Nenhum incidente de SOS ativo · destinos de envio: {{targets}}",
          "sosActive": "Incidente de SOS ativo · destinos de envio: {{targets}}",
          "rfBridgeRunning": "Receptor em execução · sensores pareados: {{paired}}",
          "rfBridgeStopped": "Receptor parado · sensores pareados: {{paired}}"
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
          "users": "Usuários",
          "admins": "Admins",
          "reachable": "Acessíveis",
          "needs_attention": "Requerem atenção",
          "unknown": "Desconhecidos",
          "subscriptions": "Assinaturas",
          "available": "Disponíveis",
          "paired": "Pareados",
          "runtime": "Execução",
          "warnings": "Avisos",
          "invalid": "Inválidos",
          "rules": "Regras",
          "suspended": "Suspensas",
          "write_failures": "Falhas de gravação",
          "blocked": "Gravações bloqueadas",
          "recovery_snapshots": "Snapshots de recuperação",
          "history_pending": "Histórico aguardando salvar",
          "oldest_unsaved_seconds": "Alteração não salva mais antiga",
          "unmerged_bytes": "Histórico ainda não mesclado",
          "merge_failures": "Falhas de mesclagem",
          "cleanup_backlog": "Limpeza pendente",
          "rf_pending": "Aprendizado RF aguardando salvar",
          "rf_unmerged_bytes": "Aprendizado RF ainda não mesclado",
          "rf_commit_ms": "Duração do último salvamento RF",
          "rf_cleanup_backlog": "Limpeza RF pendente",
          "pending_mutation_estimated_bytes": "Tamanho das alterações não salvas",
          "pending_mutation_count": "Alterações não salvas",
          "capacity_warning": "Pouco espaço em disco",
          "capacity_available": "Verificação de disco funcionando",
          "recovery_archive_bytes": "Tamanho do arquivo de recuperação"
        },
        "issues": {
          "guidedTest": {
            "title": "O último teste guiado precisa de revisão",
            "description": "{{count}} itens do teste falharam ou precisam de revisão do administrador.",
            "description_one": "{{count}} item do teste falhou ou precisa de revisão do administrador.",
            "impact": "A proteção não deve ser considerada totalmente verificada até que esses itens do teste sejam resolvidos."
          },
          "alarmUnavailable": {
            "title": "A execução do alarme está indisponível",
            "description": "A entidade principal do alarme não está carregada no momento.",
            "impact": "Não se pode confiar no estado do alarme nem nas ações de segurança até que a execução se recupere."
          },
          "transition": {
            "title": "A transição do alarme precisa de revisão",
            "description": "O diagnóstico de transição informa um estado inconsistente ou com falha do watchdog.",
            "impact": "Um atraso de entrada ou de saída pode não terminar como esperado."
          },
          "noModes": {
            "title": "Nenhum modo de alarme está ativado",
            "description": "Não é possível armar a proteção porque todos os modos de alarme estão desativados.",
            "impact": "A casa não tem nenhum modo de proteção armado utilizável."
          },
          "sensorsUnavailable": {
            "title": "{{count}} sensores ativados estão indisponíveis",
            "title_one": "{{count}} sensor ativado está indisponível",
            "description": "Sensores de proteção configurados estão ausentes ou indisponíveis no Home Assistant.",
            "impact": "As áreas afetadas podem não informar atividade de intrusão."
          },
          "notificationTarget": {
            "title": "Um destino de notificação precisa de atenção",
            "description": "O destino ativado está indisponível no momento ({{reason}}).",
            "impact": "As mensagens de alarme ou de SOS encaminhadas a este destino podem não chegar."
          },
          "mqtt": {
            "title": "O MQTT está ativado, mas indisponível",
            "description": "O bridge MQTT não consegue usar no momento a integração MQTT do Home Assistant.",
            "impact": "As entradas e saídas MQTT configuradas podem parar de atualizar."
          },
          "rfRuntime": {
            "title": "A execução do RF Bridge está inativa",
            "description": "O RF Bridge integrado está ativado, mas nenhuma execução está ativa.",
            "impact": "A atividade dos sensores RF pareados pode não chegar ao alarme."
          },
          "esphome": {
            "title": "{{name}} está indisponível",
            "description": "O RUBISE não consegue confirmar que este dispositivo funciona. Um dispositivo funcionando chama o RUBISE pelo menos uma vez por minuto, e nenhuma chamada chegou recentemente. O Home Assistant ainda pode mostrá-lo como disponível.",
            "impact": "Este painel ou módulo pode não receber nem enviar atualizações do alarme."
          },
          "sensorAlerts": {
            "title": "As regras de Alerta de sensor precisam de reparo manual",
            "description": "{{count}} regras perderam dependências de notificação que não podem ser restauradas automaticamente.",
            "description_one": "{{count}} regra perdeu dependências de notificação que não podem ser restauradas automaticamente.",
            "impact": "Essas regras não enviarão alertas até que seus destinos sejam revisados."
          },
          "sensorAlertsSuspended": {
            "title": "As regras de Alerta de sensor estão temporariamente suspensas",
            "description": "{{count}} regras estão aguardando dispositivos de notificação removidos.",
            "description_one": "{{count}} regra está aguardando dispositivos de notificação removidos.",
            "impact": "Essas regras continuam seguras, mas não conseguem enviar até que uma rota elegível volte."
          },
          "storage": {
            "title": "As gravações do armazenamento canônico estão falhando",
            "description": "O RUBISE detectou {{count}} falhas seguidas de gravação no armazenamento.",
            "description_one": "O RUBISE detectou {{count}} falha seguida de gravação no armazenamento.",
            "impact": "As alterações de configuração podem não sobreviver a uma reinicialização; revise a saúde do armazenamento imediatamente."
          },
          "backup": {
            "title": "A recuperação do backup falhou",
            "description": "O diário de restauração mais recente informa uma recuperação ou reversão com falha.",
            "impact": "A integridade da configuração deve ser revisada antes de outra restauração."
          },
          "checkFailed": {
            "title": "Uma verificação de saúde do sistema falhou",
            "description": "Um subsistema não conseguiu calcular a própria saúde atual.",
            "impact": "Os demais resultados de saúde continuam válidos, mas o estado deste subsistema é desconhecido."
          },
          "history": {
            "title": "A retenção do histórico é inválida",
            "description": "O Histórico do alarme está ativado, mas o período de retenção não é válido.",
            "impact": "A limpeza ou a retenção do histórico não pode funcionar de forma previsível até que a configuração seja corrigida."
          },
          "sos": {
            "title": "O SOS não tem rota de notificação",
            "impact": "As mensagens de emergência não podem ser enviadas até que uma rota de notificação seja restaurada.",
            "description": "Há um incidente de SOS ou de coação ativo, mas nenhum destino de notificação ativado está elegível."
          },
          "capabilities": {
            "title": "Os destinos das ações do alarme precisam de revisão",
            "description": "{{count}} destinos de ação ativados estão explicitamente indisponíveis.",
            "description_one": "{{count}} destino de ação ativado está explicitamente indisponível.",
            "impact": "Receitas ou controles que usam esses destinos podem não ser concluídos."
          },
          "phoneDeparture": {
            "title": "Os perfis de Saída do celular precisam de revisão",
            "description": "{{count}} perfis de Smart Arm ou de localização têm dependências inválidas.",
            "description_one": "{{count}} perfil de Smart Arm ou de localização tem dependências inválidas.",
            "impact": "O armar por saída pode não funcionar até que esses perfis sejam reparados."
          },
          "cameraDetection": {
            "title": "{{count}} entradas de detecção de câmera estão indisponíveis",
            "title_one": "{{count}} entrada de detecção de câmera está indisponível",
            "impact": "Os canais de alarme ou de alerta da câmera afetados não conseguem informar novas detecções.",
            "description": "Uma entidade de detecção de câmera configurada está ausente ou indisponível no Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Nenhum sensor protege sua casa",
            "description": "Você tem sensores, mas nenhum modo de armação ativado os usa.",
            "impact": "Armar não vai detectar nada até que um modo vigie uma zona com sensores."
          },
          "sensorAlertsNoPhone": {
            "description": "Regras de alerta sem ninguém para avisar: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} precisa de um firmware novo",
            "description": "O firmware deste dispositivo é antigo demais para esta versão do RUBISE, por isso nada do que ele envia chega. Abra o Gerenciador ESPHome no painel do RUBISE, gere novamente o arquivo do dispositivo e grave-o.",
            "impact": "Até lá, um teclado ou leitor não consegue armar nem desarmar, e um relé não repassa os sensores de 433 MHz."
          },
          "esphomeRfSensors": {
            "title": "Os sensores de 433 MHz podem mostrar um estado antigo",
            "description": "Nenhum relé está confirmado como funcionando, então o RUBISE não está recebendo nada dos seus sensores de 433 MHz ({{count}}). Cada um continua mostrando o último estado.",
            "impact": "Uma porta aberta pode aparecer como fechada, e esses sensores não conseguem disparar o alarme."
          }
        },
        "details": "Detalhes ({{count}})",
        "details_one": "Detalhes ({{count}})",
        "noConfigured": "Nenhum sistema configurado"
      },
      "activity": {
        "title": "Atividade recente",
        "description": "Uma visão resumida da atividade recente dos sensores. Abra o Histórico para ver o registro completo de eventos.",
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
        "description": "Vá direto à área certa de configuração ou de gerenciamento.",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gerenciador ESPHome",
        "recipes": "Receitas",
        "alarmCard": "Cartão de alarme",
        "history": "Histórico",
        "guidedTest": "Executar teste guiado do alarme"
      }
    },
    "users": {
      "title": "Usuários",
      "addUser": "Adicionar usuário",
      "editUser": "Editar usuário",
      "name": "Nome",
      "role": "Função",
      "pin": "PIN",
      "adminPin": "PIN do administrador",
      "adminPinAddHelp": "Necessário para autorizar a adição de um usuário",
      "accountEnabled": "Conta ativada",
      "credentials": "Credenciais",
      "credentialEnrollment": "Cadastro de credenciais",
      "pinLockout": "Bloqueio por PIN",
      "sosDuressMode": "Modo SOS / Coação",
      "sosSources": "Origens de SOS",
      "rfidTags": "Tags RFID",
      "fingerprints": "Impressões digitais",
      "roles": {
        "admin": "Administrador",
        "user": "Usuário",
        "guest": "Convidado"
      },
      "noUsers": "Nenhum usuário configurado",
      "errors": {
        "adminPinRequiredAdd": "O PIN do administrador é obrigatório para adicionar usuários",
        "nameRequired": "O nome é obrigatório",
        "pinRequired": "O PIN é obrigatório",
        "pinMin4": "O PIN deve ter pelo menos 4 dígitos",
        "addFailed": "Falha ao adicionar o usuário",
        "saveFailed": "Falha ao salvar o usuário",
        "currentAdminPinRequired": "O PIN atual do administrador é obrigatório",
        "newPinRequired": "O novo PIN é obrigatório",
        "pinsDoNotMatch": "Os PINs não conferem",
        "changePinFailed": "Falha ao alterar o PIN",
        "adminPinRequiredRemove": "O PIN do administrador é obrigatório para remover usuários",
        "removeFailed": "Falha ao remover o usuário",
        "lockoutMaxFailures": "O máximo de falhas deve estar entre 1 e 50",
        "lockoutInitial": "A duração inicial do bloqueio deve estar entre 1 e 86400 segundos",
        "lockoutMultiplier": "O multiplicador deve estar entre 1 e 100",
        "confirmDefaultSosPin": "Confirme o PIN de SOS padrão antes de ativar o SOS",
        "adminPinRequired": "O PIN do administrador é obrigatório",
        "sosPinMin6": "O PIN de SOS deve ter pelo menos 6 dígitos",
        "pickManagedSensor": "Escolha primeiro um sensor gerenciado",
        "managedSensorNotFound": "Sensor gerenciado não encontrado",
        "selectManagedPanel": "Selecione um painel de alarme gerenciado",
        "credentialStartFailed": "Falha ao iniciar o cadastro",
        "credentialUpdateFailed": "Falha ao atualizar a credencial",
        "credentialRemoveFailed": "Falha ao remover a credencial",
        "credentialCancelFailed": "Falha ao cancelar o cadastro",
        "fingerprint_slot_in_use": "Outra impressão digital usa esta posição agora. Exclua esta e cadastre o dedo de novo.",
        "enrollment_active": "Outro cadastro ainda está em andamento. Cancele-o primeiro ou espere ele terminar."
      },
      "lockout": {
        "enable": "Ativar bloqueio",
        "enableHelp": "Bloqueia o acesso após falhas repetidas de PIN",
        "logFailedAttempts": "Registrar tentativas com falha",
        "logFailedAttemptsHelp": "Registra no histórico de atividade cada PIN incorreto",
        "maxFailures": "Máximo de falhas antes do bloqueio",
        "maxFailuresHelp": "PINs incorretos consecutivos que causam o primeiro bloqueio",
        "initialDuration": "Duração inicial do bloqueio",
        "initialDurationHelp": "Quanto tempo dura o primeiro bloqueio",
        "escalationMultiplier": "Multiplicador de escalonamento",
        "escalationMultiplierHelp": "Cada bloqueio seguinte dura tantas vezes mais",
        "units": {
          "failures": "falhas",
          "seconds": "segundos",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "As origens de SOS devem ser entradas dedicadas somente a emergências. Quando um sensor gerenciado é usado aqui, ele é movido para uma zona de SOS oculta e excluído de todos os modos de alarme normais.",
        "activeIncident": "Incidente ativo: {{type}} às {{time}}",
        "noActiveIncident": "Nenhum incidente de SOS ativo",
        "enable": "Ativar o modo SOS / Coação",
        "enableHelp": "Permite que o PIN de coação e as origens configuradas criem incidentes de SOS",
        "confirmDefaultPin": "Confirmar o PIN de SOS padrão",
        "confirmDefaultPinHelp": "Necessário antes de ativar enquanto um PIN de emergência ainda usa o valor padrão.",
        "enablePin": "Ativar o PIN de SOS",
        "enablePinHelp": "Reconhece o PIN de SOS dedicado nas ações de armar e desarmar",
        "allowDuringLockout": "Permitir durante o bloqueio",
        "allowDuringLockoutHelp": "Permite usar o PIN de SOS e o PIN de coação durante o bloqueio por PIN. Após 3 PINs incorretos, todos os PINs ficam bloqueados até o bloqueio terminar.",
        "pinBehavior": "Comportamento do PIN",
        "pinBehaviorHelp": "O desarme silencioso é indicado para situações de desarme forçado",
        "sourceBehavior": "Comportamento da origem",
        "sourceBehaviorHelp": "O SOS independente deixa o estado do alarme inalterado",
        "silentDisarm": "Desarme silencioso",
        "standaloneSos": "SOS independente",
        "logIncidents": "Registrar incidentes de SOS",
        "logIncidentsHelp": "Armazena as entradas no registro de auditoria de SOS, restrito a administradores",
        "requireAdminClear": "Exigir PIN do administrador para encerrar",
        "requireAdminClearHelp": "Quando ativado, encerrar um incidente exige um PIN de administrador",
        "notifyGroupsHelp": "Destinos da regra de notificação sos_triggered",
        "notifyDevices": "Notificar dispositivos",
        "notifyDevicesHelp": "Destinos diretos de dispositivos da regra de notificação sos_triggered",
        "noEnabledDevices": "Nenhum dispositivo ativado",
        "noSources": "Nenhuma origem de SOS configurada",
        "sourceMetaManaged": "Sensor gerenciado {{id}} - {{summary}}",
        "sourceMetaLegacy": "origem legada",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Alterar o PIN de SOS",
        "addSource": "Adicionar origem",
        "changePinTitle": "Alterar o PIN de SOS",
        "newPin": "Novo PIN de SOS",
        "confirmPin": "Confirmar o PIN de SOS",
        "pinMinHelp": "Mínimo de 6 dígitos",
        "clearIncidentTitle": "Encerrar incidente de SOS",
        "clearWarning": "Encerrar o SOS reconhece o incidente ativo.",
        "clearAdminDisabled": "A exigência de PIN do administrador está desativada para as operações de encerramento.",
        "clearPolicyTitle": "Política de encerramento",
        "clearPolicyWarning": "Alterar esta configuração exige um PIN de administrador.",
        "addSourceTitle": "Adicionar origem de SOS",
        "editSourceTitle": "Editar origem de SOS",
        "sourceDialogWarning": "As origens de SOS precisam ser adicionadas antes como sensores gerenciados nas abas Sensores ou Dispositivos. Escolha aqui um sensor dedicado somente a emergências; ele será removido das zonas normais e colocado na zona de SOS oculta.",
        "sourceDialogHelp": "O sensor selecionado pode disparar o SOS por eventos do RF Bridge, vínculos de entidades do HA, origens de eventos externos ou injeções manuais/de sensores personalizados, desde que essas entradas resolvam para este sensor gerenciado.",
        "pickManagedSensor": "Escolher origem de sensor gerenciado...",
        "noManagedSensors": "Não há sensores gerenciados disponíveis. Adicione antes a entrada de emergência em Sensores ou Dispositivos e depois volte aqui.",
        "supportedThrough": "Compatível por meio de: {{summary}}",
        "movedToTab": "O comportamento de SOS e Coação agora é configurado na aba SOS / Coação. As credenciais dos usuários continuam aqui; o comportamento de emergência, as origens e as ferramentas de incidentes ficam no fluxo dedicado.",
        "openSosTab": "Abrir SOS / Coação"
      },
      "dialogs": {
        "changePinTitle": "Alterar PIN - {{name}}",
        "currentAdminPin": "PIN atual do administrador",
        "newPin": "Novo PIN",
        "confirmNewPin": "Confirmar o novo PIN",
        "removeUserTitle": "Remover usuário - {{name}}",
        "removeUserWarning": "Isto remove {{name}} do sistema de forma permanente. O nome dele deixará de aparecer nas futuras entradas do registro de atividade. Para manter o histórico intacto e ainda impedir o acesso, use Editar -> desative a conta.",
        "removalAuthHelp": "Necessário para autorizar a remoção",
        "removeUser": "Remover usuário"
      },
      "credentialsPanel": {
        "help": "As credenciais físicas seguem as permissões da função já definida para este usuário.",
        "addTag": "Adicionar tag",
        "addRfid": "Adicionar RFID",
        "addFingerprint": "Adicionar impressão digital",
        "rfidTags": "Tags RFID",
        "fingerprints": "Impressões digitais",
        "tagIdentities": "Identidades de tag",
        "noRfid": "Nenhuma credencial RFID atribuída.",
        "noFingerprints": "Nenhuma credencial de impressão digital atribuída.",
        "noTagIdentities": "Nenhuma identidade de tag unificada atribuída.",
        "rfidTag": "Tag RFID",
        "fingerprint": "Impressão digital",
        "tagIdentity": "Identidade de tag",
        "noTagAliases": "Sem aliases",
        "linkAlias": "Vincular alias",
        "revokeAlias": "Revogar alias",
        "deleteAlias": "Excluir alias",
        "revoked": "Revogado",
        "unverified": "Não verificado",
        "finger": "Dedo {{id}}",
        "maskedUidUnavailable": "UID mascarado indisponível",
        "panel": "Painel {{id}}",
        "confidence": "Confiança {{value}}",
        "created": "Criada {{value}}",
        "lastUsed": "Último uso {{value}}",
        "noActiveEnrollment": "Nenhum cadastro de credencial ativo.",
        "fingerprintEnrollmentActive": "Cadastro de impressão digital ativo",
        "rfidEnrollmentActive": "Cadastro de RFID ativo",
        "tagEnrollmentActive": "Cadastro de tag ativo",
        "enrollmentUser": "Usuário: {{user}}",
        "enrollmentPanel": "Painel: {{panel}}",
        "enrollmentReader": "Leitor: {{reader}}",
        "enrollmentStarted": "Início: {{time}}",
        "enrollmentExpires": "Expira: {{time}}",
        "fingerSlot": "Posição do dedo: {{id}}",
        "tagScanProgress": "Leituras da tag capturadas: {{count}} de 2. Leia a mesma tag uma segunda vez para verificá-la.",
        "tagScanProgress_one": "Leituras da tag capturadas: {{count}} de 2. Leia a mesma tag uma segunda vez para verificá-la.",
        "capturedAlias": "Alias capturado: {{value}}",
        "cancelEnrollment": "Cancelar o cadastro",
        "addCredentialTitle": "Adicionar {{type}} - {{user}}",
        "addTagTitle": "Adicionar tag - {{user}}",
        "linkAliasTitle": "Vincular alias - {{name}}",
        "enrollHelp": "Inicia uma janela de cadastro de 3 minutos no painel de alarme gerenciado selecionado. O próximo {{event}} será vinculado a este usuário.",
        "tagEnrollHelp": "Inicia uma janela guiada de cadastro de tag. As leituras durante o cadastro são capturadas apenas para a configuração e não armam nem desarmam o alarme. Leia a mesma tag duas vezes e depois confirme.",
        "linkAliasHelp": "Isto vincula um novo alias específico do leitor à identidade de tag selecionada. A identidade e as permissões existentes permanecem as mesmas.",
        "fingerprintCompletion": "conclusão do cadastro de impressão digital",
        "rfidScan": "leitura de tag RFID",
        "selectPanel": "Selecionar painel de alarme gerenciado...",
        "defaultHaTagReader": "Leitor de tags padrão do Home Assistant",
        "labelOptional": "Rótulo (opcional)",
        "fingerprintLabelHelp": "Nome amigável para esta impressão digital armazenada",
        "rfidLabelHelp": "Nome amigável para esta tag armazenada",
        "tagIdentityLabelHelp": "Nome amigável para esta identidade de tag unificada",
        "startEnrollment": "Iniciar cadastro",
        "startTagEnrollment": "Iniciar cadastro da tag",
        "starting": "Iniciando...",
        "confirmTagTitle": "Confirmar cadastro da tag",
        "confirmTagHelp": "Confirme o alias de tag verificado {{value}}. Os IDs brutos das tags nunca são exibidos nem guardados neste painel.",
        "confirmTag": "Confirmar tag",
        "confirming": "Confirmando...",
        "confirmTagFailed": "Falha ao confirmar o cadastro da tag.",
        "tagProtection": "Proteção da tag",
        "compositeProtected": "Protegida por UID + NDEF",
        "compositeProtectedHelp": "A verificação composta estrita exige o mesmo UID de hardware e o conteúdo NDEF completo e ordenado em um leitor PN532.",
        "uidOnlyLegacy": "Somente UID · mais fraca",
        "uidOnlyLegacyHelp": "Esta credencial legada verifica apenas o UID do hardware e pode ser clonada. Leia-a duas vezes em um leitor PN532 para atualizá-la.",
        "compositeEnrollmentHelp": "Este leitor PN532 salvará uma impressão estrita de UID + NDEF completo depois de duas leituras correspondentes.",
        "uidOnlyEnrollmentWarning": "Este leitor não consegue verificar o NDEF. O cadastro será somente por UID e oferece uma proteção mais fraca contra clonagem.",
        "tagDetails": "Detalhes seguros da tag",
        "haUuidPresent": "UUID de tag do Home Assistant presente",
        "haUuidAbsent": "Sem UUID de tag do Home Assistant",
        "uidStage": "UID do hardware",
        "ndefStage": "Conteúdo NDEF",
        "haUuidStage": "UUID do Home Assistant",
        "notRequired": "Não obrigatório",
        "revokeAliasTitle": "Revogar alias de tag",
        "revokeAliasHelp": "Revogar {{value}} desativa este alias, mas mantém o rastro de auditoria e o registro da identidade da tag.",
        "deleteAliasTitle": "Excluir alias de tag",
        "deleteAliasHelp": "Excluir {{value}} remove este alias da identidade. Use revogar se quiser manter um registro desativado visível.",
        "removeRfidTitle": "Remover tag RFID",
        "removeFingerprintTitle": "Remover impressão digital",
        "removeHelp": "Isto remove {{name}}. A remoção de uma impressão digital também apaga a posição no leitor físico antes de o mapeamento do back-end ser removido.",
        "removing": "Removendo...",
        "cancelTitle": "Cancelar o cadastro de credencial",
        "cancelHelp": "Cancelar na mesma sessão geralmente não exige PIN de administrador. Se o back-end pedir um, digite-o aqui e tente novamente.",
        "adminPinOptional": "PIN do administrador (opcional)",
        "cancelling": "Cancelando...",
        "enrollmentErrors": {
          "wrong_reader": "Leia no leitor selecionado.",
          "wrong_source": "Leia a partir do tipo de origem selecionado.",
          "reader_enrollment_disabled": "O cadastro está desativado para este leitor.",
          "credential_value_missing": "A leitura não incluiu um valor de tag utilizável.",
          "enrollment_mismatch": "A segunda leitura não correspondeu à primeira. Leia a mesma tag novamente.",
          "ndef_unavailable": "O leitor não conseguiu ler a mensagem NDEF exigida por esta credencial.",
          "ndef_malformed": "A tag retornou conteúdo NDEF malformado.",
          "ndef_too_large": "A mensagem NDEF excede o limite de segurança de 2 KiB.",
          "reader_cannot_verify_composite": "O leitor selecionado não consegue verificar uma credencial de tag composta. Use um leitor PN532 com o firmware atual do RUBISE.",
          "ha_tag_uuid_invalid": "A mensagem NDEF contém um UUID de tag do Home Assistant inválido.",
          "device_failed": "O módulo de impressão digital não conseguiu concluir o cadastro.",
          "fingerprint_slot_owned": "Esta impressão digital já está cadastrada para um usuário do RUBISE. Nada foi alterado.",
          "storage_write_failed": "O módulo não conseguiu salvar o modelo da impressão digital. Verifique o módulo e tente de novo.",
          "features_not_found": "O sensor não conseguiu extrair detalhes suficientes da impressão digital. Reposicione o dedo e tente novamente.",
          "sensor_error": "O sensor de impressão digital rejeitou a operação de cadastro. Verifique a conexão dele e tente novamente.",
          "image_too_messy": "A imagem da impressão digital estava muito pouco nítida. Limpe o sensor, reposicione o dedo e tente novamente.",
          "invalid_slot": "O módulo rejeitou a posição de impressão digital selecionada. Atualize o inventário das posições salvas e tente novamente.",
          "scans_do_not_match": "As duas leituras de impressão digital não correspondem. Nada foi cadastrado; tente de novo com o mesmo dedo e reposicione-o entre as leituras.",
          "wrong_reader_named": "Essa leitura veio de {{reader}}. Leia no leitor selecionado ou cancele e escolha {{reader}}.",
          "wrong_reader_disabled": "Essa leitura veio de {{reader}}, que está desativado. Cancele, ative {{reader}} em Vínculos de leitores e escolha-o ao cadastrar de novo.",
          "credential_used_by_action_tag": "Esta tag já executa ações, então não pode ser uma tag pessoal."
        },
        "tagVerified": "Tag verificada - 2 de 2 leituras correspondentes capturadas.",
        "waitingForConfirmation": "Aguardando a confirmação do administrador.",
        "confirmationExpiresIn": "A confirmação expira em: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "O PIN do administrador não foi aceito. A tag verificada continua aguardando confirmação.",
          "config_lock_required": "A autorização do Bloqueio de configuração é necessária.",
          "enrollment_not_found": "Esta sessão de cadastro não existe mais. Inicie o cadastro novamente.",
          "enrollment_not_verified": "Leia a mesma tag duas vezes antes de confirmar.",
          "enrollment_expired": "A janela de leitura da tag expirou. Inicie o cadastro novamente.",
          "confirmation_expired": "A janela de confirmação expirou. Inicie o cadastro novamente.",
          "credential_missing": "A credencial verificada não está mais disponível. Inicie o cadastro novamente.",
          "credential_already_assigned_same_user": "Esta tag já está atribuída a este usuário.",
          "credential_already_assigned_other_user": "Esta tag já está atribuída a outro usuário do RUBISE. Remova-a ou transfira-a antes de cadastrar de novo.",
          "user_not_found": "O usuário selecionado não existe mais.",
          "reader_not_found": "O leitor de tags selecionado não existe mais.",
          "reader_disabled": "O leitor de tags selecionado está desativado.",
          "storage_failed": "Não foi possível salvar a credencial. A tag verificada continua disponível; tente novamente.",
          "instance_reloaded": "O cadastro foi cancelado porque o RUBISE Home Alarm foi recarregado. Inicie o cadastro novamente."
        },
        "fingerprintSavedAs": "Salva como {{label}}.",
        "enrollmentExpiresIn": "O cadastro expira em: {{time}}",
        "fingerprintSuccess": "Impressão digital cadastrada com sucesso.",
        "fingerprintFailed": "O cadastro da impressão digital terminou: {{reason}}",
        "fingerprintProgress": "Captura de impressão digital {{current}} de {{total}} aceita.",
        "fingerprintReposition": "Retire o dedo, reposicione-o e leia de novo.",
        "fingerprintReady": "Coloque o mesmo dedo no sensor {{total}} vezes. Retire e reposicione o dedo após cada captura aceita.",
        "fingerprintFinalizing": "As duas leituras foram aceitas. Verificando o modelo salvo e confirmando o vínculo protegido...",
        "tagReaderChoiceHelp": "Escolha o leitor em que você vai ler a tag. Depois de iniciar o cadastro, leia a tag duas vezes.",
        "tagScanFirst": "Leia a tag no leitor selecionado.",
        "tagReviewHelp": "Confira os detalhes, depois inicie o cadastro e leia a tag duas vezes neste leitor.",
        "tagEnrolled": "Tag cadastrada",
        "rfidEnrolled": "Credencial RFID cadastrada",
        "fingerprintEnrolled": "Impressão digital cadastrada",
        "enrollmentFailed": "O cadastro não foi concluído",
        "enrollmentEnded": "O cadastro terminou: {{reason}}",
        "panelScannerGroup": "Leitor do painel de alarme",
        "panelScannerBusy": "{{panel}} (ocupado)",
        "panelScannerHelp": "O painel mostra o nome da pessoa e registra o próximo código QR, código de barras ou tag NFC que ele ler. Uma leitura basta.",
        "copyNote": "Códigos QR e códigos de barras impressos podem ser copiados. Use-os onde o risco de uma cópia for aceitável.",
        "panelScanTitle": "Ler em um painel de alarme",
        "panelScanWaiting": "Aguardando uma leitura em {{panel}}.",
        "panelScanRegistered": "Registrado: {{value}}",
        "panelScanSameUser": "Esta pessoa já tem este código ou tag.",
        "panelScanOtherUser": "Este código ou tag já pertence a outra pessoa. Nada foi alterado.",
        "panelScanExpired": "Nada foi lido a tempo.",
        "panelScanCancelled": "O pedido de leitura foi cancelado.",
        "panelScanAction": "Ler no painel de alarme",
        "panelScannerChoose": "Ou leia com um tablet de painel de alarme:",
        "panelScanHold": "{{panel}} agora pede uma leitura para {{user}}. Aproxime o código QR, o código de barras ou a tag NFC da câmera ou do leitor NFC.",
        "panelScanHelp": "Registre um código QR, código de barras ou tag NFC com a câmera ou o leitor NFC de um tablet que executa o app do RUBISE como Painel de alarme. Uma leitura basta. Os administradores também podem fazer isso no app do RUBISE, em Ferramentas → Tags.",
        "panelScanNoPanels": "Nenhum Painel de alarme está conectado ainda. Dê a um tablet a função de Painel de alarme no app do RUBISE para ler aqui com ele."
      },
      "temporaryAccess": {
        "title": "Acesso temporário",
        "addGuest": "Adicionar convidado temporário",
        "enable": "Ativar acesso temporário",
        "help": "Limita este usuário e todas as credenciais dele a uma janela de tempo. A expiração rejeita o acesso, mas não desativa nem exclui o usuário.",
        "starts": "Início",
        "ends": "Fim",
        "timezone": "Fuso horário",
        "quickDuration": "Duração rápida",
        "sharedGuestWarning": "Contas de convidado compartilhadas reduzem a precisão da auditoria, porque várias pessoas podem usar o mesmo PIN ou tag.",
        "quick2h": "2 horas",
        "quick4h": "4 horas",
        "quick1d": "1 dia",
        "quickWeekend": "Fim de semana",
        "quick1w": "1 semana",
        "credentialsFollow": "As credenciais deste usuário seguem a mesma janela de acesso temporário.",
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
          "endRequired": "Escolha um horário de término para o acesso temporário",
          "invalidRange": "O fim do acesso temporário deve ser depois do início"
        },
        "filters": {
          "all": "Todos",
          "active": "Ativos",
          "scheduled": "Agendados",
          "expired": "Expirados",
          "disabled": "Desativados",
          "temporary": "Somente temporários"
        },
        "noFilterMatches": "Nenhum usuário corresponde a este filtro"
      },
      "modern": {
        "summary": {
          "total": "Usuários",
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
        "managePin": "Gerenciar PIN",
        "changePin": "Alterar PIN",
        "filterLabel": "Filtrar usuários",
        "search": "Pesquisar usuários",
        "userEnabled": "Usuário ativado",
        "collapseUser": "Recolher {{name}}",
        "accessWindow": "Janela de acesso",
        "userId": "ID do usuário: {{id}}",
        "currentAccess": "Acesso atual",
        "authentication": "Autenticação",
        "notConfigured": "Não configurado",
        "lockoutPolicy": "Política de bloqueio",
        "pinConfigured": "PIN configurado",
        "securityStatus": "Estado de segurança",
        "credentialSummary": "{{count}} credenciais",
        "credentialSummary_one": "{{count}} credencial",
        "credentialAccess": "Acesso por credenciais",
        "summaryLabel": "Resumo de acesso dos usuários",
        "accessPermissions": "Acesso e permissões",
        "noCredentials": "Nenhuma credencial atribuída",
        "sharedLockoutPolicy": "Usa a política de bloqueio por PIN do sistema",
        "removalImpact": "Credenciais afetadas pela remoção do usuário",
        "noMatches": "Nenhum usuário corresponde a estes filtros ou à pesquisa.",
        "roleDescriptions": {
          "guest": "Acesso limitado ao alarme, conforme a função configurada e a janela de acesso.",
          "user": "Acesso padrão ao controle do alarme, conforme as permissões da função configurada.",
          "admin": "Acesso completo à configuração e ao controle do alarme, sujeito às exigências de PIN e do Bloqueio de configuração. Os perfis de administrador podem alterar todas as configurações e abrir a configuração pelo app. Para o uso diário, atribua um perfil de Usuário."
        },
        "roleChangeWarning": "Alterar a função de {{from}} para {{to}} muda o que este usuário pode autorizar.",
        "pinInactiveHelp": "Este PIN continua armazenado, mas não pode autorizar ações enquanto o usuário estiver inativo.",
        "securitySummary": "O acesso atual está {{status}}. {{count}} credenciais físicas herdam a função e a janela de acesso deste usuário.",
        "securitySummary_one": "O acesso atual está {{status}}. {{count}} credencial física herda a função e a janela de acesso deste usuário.",
        "noCredentialsHelp": "Adicione uma tag, uma credencial RFID ou uma impressão digital para que leitores confiáveis compatíveis identifiquem este usuário.",
        "disableWarning": "Desativar este usuário impede imediatamente que o PIN e as credenciais dele autorizem ações do alarme.",
        "subtitle": "Gerencie permissões de usuários, PINs, acesso temporário e credenciais como tags, RFID e impressões digitais.",
        "pinSecurityHelp": "Os PINs autorizam as ações do alarme compatíveis e continuam sujeitos ao bloqueio por PIN e ao estado de acesso deste usuário.",
        "expandUser": "Expandir {{name}}",
        "editUser": "Editar usuário",
        "adminManagementNote": "Os perfis de administrador podem alterar todas as configurações e abrir a configuração pelo app. Para o uso diário, atribua um perfil de Usuário."
      },
      "credentialsManager": {
        "usersTab": "Usuários",
        "credentialsTab": "Credenciais",
        "summary": {
          "total": "Total",
          "enabled": "Ativas",
          "disabled": "Desativadas",
          "fingerprint": "Impressões digitais",
          "tag": "Tags",
          "rfid": "RFID",
          "action_tag": "Tags de ação"
        },
        "filterBySource": "Filtrar por origem",
        "filters": {
          "fingerprint": "Impressões digitais",
          "active": "Ativas",
          "signed_out": "Desconectadas",
          "disabled": "Desativadas",
          "expired": "Expiradas",
          "needs_attention": "Requerem atenção",
          "tag": "Tags",
          "all": "Todas as credenciais",
          "rfid": "RFID",
          "action_tag": "Executa ações"
        },
        "types": {
          "fingerprint": "Impressão digital",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Executa ações"
        },
        "status": {
          "active": "Ativa",
          "signed_out": "Desconectada",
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
        "owner": "Dono",
        "allUsers": "Todos os usuários",
        "lastUsed": "Último uso",
        "allReaders": "Todos os leitores",
        "allSources": "Todas as origens",
        "lastReader": "Último leitor",
        "neverUsed": "Ainda não usada",
        "chooseUser": "Escolha um usuário",
        "addCredential": "Adicionar credencial",
        "filterByUser": "Filtrar por usuário",
        "testCredential": "Testar a prontidão",
        "credentialType": "Tipo de credencial",
        "allowedActions": "Ações permitidas",
        "readerBindings": "Vínculos de leitores",
        "filterByReader": "Filtrar por leitor",
        "effectiveStatus": "Estado efetivo",
        "actionTitles": {
          "enable": "Ativar credencial",
          "delete": "Excluir credencial",
          "disable": "Desativar credencial",
          "binding_enable": "Ativar vínculo de leitor",
          "binding_disable": "Desativar vínculo de leitor",
          "policy": "Editar política de autorização"
        },
        "title": "Gerenciador de credenciais",
        "manageUser": "Gerenciar credenciais",
        "summaryLabel": "Resumo das credenciais",
        "search": "Pesquisar credenciais",
        "userAccess": "Janela de acesso do usuário",
        "hardwareAuthority": "Propriedade do hardware",
        "identityDetails": "Identidade e acesso",
        "attentionOnly": "Somente as que requerem atenção",
        "fingerprintBinding": "{{reader}} · modelo {{slot}}",
        "navigationLabel": "Usuários e credenciais",
        "anyReader": "Qualquer leitor compatível",
        "filterByTypeStatus": "Filtrar por tipo ou estado",
        "activity": "Atividade recente e teste",
        "expandCredential": "Expandir detalhes da credencial",
        "collapseCredential": "Recolher detalhes da credencial",
        "inheritRole": "Herda as permissões da função do usuário",
        "noActivity": "Nenhuma atividade recente de credenciais.",
        "security": "Segurança e autoridade do hardware",
        "testing": "Verificando a prontidão da credencial...",
        "testFailed": "O teste de prontidão da credencial falhou.",
        "empty": "Nenhuma credencial corresponde a estes filtros.",
        "actionHelp": {
          "binding_enable": "Ativa este vínculo de hardware para {{name}}.",
          "disable": "Desativa {{name}} sem excluir os aliases nem os vínculos de hardware.",
          "delete": "Exclui {{name}} de forma permanente. Os vínculos de hardware precisam ser removidos antes.",
          "binding_disable": "Desativa este vínculo de hardware sem excluir o modelo do dispositivo.",
          "enable": "Ativa {{name}} e permite que siga a política de acesso atual do dono.",
          "policy": "Escolha como {{name}} se comporta após uma leitura bem-sucedida. Esta configuração tem prioridade sobre o padrão do sistema, a menos que um vínculo específico de leitor a substitua."
        },
        "noAliases": "Nenhum alias está vinculado a esta identidade.",
        "noBindings": "Nenhum vínculo de leitor físico está associado.",
        "chooseUserError": "Escolha o usuário dono desta credencial.",
        "emptyHelp": "Limpe os filtros ou adicione uma credencial sem PIN.",
        "testNeedsAttention": "Não está pronta: {{status}}. Nenhuma ação do alarme foi executada.",
        "userSummary": "{{total}} no total · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} impressões digitais",
        "testReady": "Pronta. Este teste não armou, não desarmou nem autenticou nenhuma ação.",
        "userSummaryHelp": "Os PINs ficam separados. Tags, credenciais RFID e impressões digitais são gerenciadas de forma centralizada.",
        "subtitle": "Gerencie em um só lugar identidades sem PIN, aliases, vínculos de leitores, acesso, cadastro e atividade recente das credenciais.",
        "hardwareAuthorityHelp": "O RUBISE é dono da credencial lógica e da política de acesso. O leitor ou dispositivo ESPHome continua sendo dono do modelo físico de impressão digital/RFID.",
        "aliases": "Aliases",
        "readerBinding": "Vínculo de leitor",
        "aliasBindingSummary": "Aliases: {{aliases}} · Vínculos de leitores: {{bindings}}",
        "authorization": {
          "behavior": "Comportamento",
          "authenticationPolicy": "Política de autenticação",
          "directAction": "Ação direta",
          "addBinding": "Adicionar vínculo",
          "scope": "Escopo da concessão",
          "readerTrust": "Confiança do leitor",
          "chooseReader": "Escolher leitor",
          "chooseCredential": "Escolher credencial",
          "directActionType": "Tipo de ação direta",
          "systemDefaults": "Padrões seguros do sistema",
          "editPolicy": "Política de autorização",
          "disarmedAction": "Ação com o alarme desarmado",
          "controlSurfaces": "Superfícies de controle permitidas",
          "window": "Janela de autorização (segundos)",
          "readerOverrides": "Ajustes por credencial e leitor",
          "noOverrides": "Nenhum ajuste de leitor específico de credencial.",
          "systemDefaultsHelp": "Usados somente quando nem a credencial nem o vínculo de leitor definem um comportamento."
        },
        "help": {
          "precedenceTitle": "Precedência das políticas",
          "privacyTitle": "Privacidade e segurança",
          "trustTitle": "A confiança do leitor é um teto",
          "title": "Guia de autorização de credenciais",
          "directActionTitle": "Ações diretas e conforme o estado",
          "ownershipTitle": "Identidade e propriedade do hardware",
          "nextActionTitle": "Autorização de próxima ação de uso único",
          "intro": "O Gerenciador de credenciais é o lugar único onde o RUBISE atribui credenciais sem PIN e decide o que uma apresentação bem-sucedida pode fazer.",
          "trustBody": "A confiança limita a autoridade máxima que um leitor pode exercer. Ela nunca escolhe, por si só, Somente identificar, Autorizar a próxima ação nem Ação direta.",
          "precedenceBody": "Um ajuste ativado de credencial e leitor vale primeiro, depois o padrão da credencial e por último o padrão do sistema. Os campos herdados passam para o nível seguinte.",
          "ownershipBody": "O RUBISE é dono da identidade lógica, dos aliases, do acesso e da autorização. As páginas de MQTT, ESPHome e Home Assistant são donas apenas do transporte do leitor ou da configuração do hardware físico.",
          "directActionBody": "A Ação direta usa imediatamente o fluxo normal do alarme. O modo conforme o estado só arma quando está desarmado e pede o desarme quando está pendente, disparado ou armado. Com o estado do alarme desconhecido, nenhuma ação é executada.",
          "nextActionBody": "Autorizar a próxima ação cria uma aprovação única, mantida só na memória, para as superfícies de controle e a janela de tempo configuradas. A primeira tentativa permitida e compatível a consome. Ela é apagada ao recarregar e nunca é guardada nos backups.",
          "privacyBody": "Os dados públicos contêm apenas aliases mascarados e atividade segura. PINs, UIDs brutos, modelos de impressão digital, segredos e aprovações em execução nunca são exibidos aqui. Todas as ações continuam aplicando o acesso do usuário, as permissões, o estado do alarme e as verificações de sensores."
        },
        "enrollmentHelp": "Inicie um cadastro guiado, apresente a credencial ao leitor selecionado e acompanhe a contagem regressiva em tempo real e as etapas de confirmação.",
        "userGroupSummary": "{{count}} credenciais · {{active}} ativas",
        "userGroupSummary_one": "{{count}} credencial · {{active}} ativa",
        "userGroupAttention": "{{count}} requerem atenção",
        "userGroupAttention_one": "{{count}} requer atenção"
      },
      "profileAuth": {
        "setupRequired": "Configuração necessária",
        "configured": "Configurado",
        "allowed": "Permitida",
        "unlink": "Desvincular",
        "password": "Senha",
        "haUser": "Usuário do Home Assistant",
        "linkHaUser": "Vincular usuário do HA",
        "pinLogin": "Login com PIN",
        "resetPassword": "Redefinir senha",
        "heading": "Login do perfil - {{name}}",
        "personalActivation": "Ativação de celular pessoal",
        "setupCodeTitle": "Código único de configuração da senha",
        "noLinks": "Nenhum usuário do Home Assistant vinculado.",
        "adminApprovalRequired": "Aprovação do administrador necessária",
        "personalRegistration": "Permitir registro de celular pessoal",
        "setupCodeHelp": "Este código é mostrado uma única vez e expira em 15 minutos.",
        "personalRegistrationHelp": "O usuário pode ativar novos celulares pessoais. Os celulares existentes não são revogados quando isto é desativado.",
        "haLinkWarning": "Qualquer pessoa que consiga entrar em uma conta compartilhada do Home Assistant pode acessar automaticamente este perfil do RUBISE a partir de um dispositivo pessoal aprovado.",
        "passwordRequired": "Precisa de uma senha do app. Administradores não podem entrar no app com o PIN do alarme; redefina a senha para gerar um código de configuração único.",
        "open": "Login do perfil"
      },
      "absence": {
        "open": "Ausente…",
        "manage": "Ausência…",
        "badge": "Ausente",
        "badgeUntil": "Ausente até {until}",
        "dialogTitle": "{name} está ausente",
        "explain": "Marque alguém como Ausente enquanto a pessoa estiver fora, por exemplo em uma viagem. Tudo volta ao normal sozinho quando a ausência termina.",
        "effectAlerts": "Os celulares dela não recebem notificações do alarme.",
        "effectDeparture": "A saída do celular a ignora: as regras de saída dela ficam em pausa, e ela nunca bloqueia nem atrasa o armar para os outros.",
        "effectSos": "Os alertas de SOS e de coação ainda chegam a ela se ela for destinatária de SOS.",
        "effectApp": "Ela ainda pode abrir o app, ver o alarme e usar o PIN.",
        "untilDate": "Até uma data e hora",
        "until": "Ausente até",
        "untilTurnedOff": "Até alguém encerrar",
        "pinHelp": "É necessário um PIN de administrador para iniciar, alterar ou encerrar uma ausência.",
        "pinRequired": "Digite um PIN de administrador.",
        "untilInvalid": "Escolha uma data e hora válidas.",
        "untilPast": "O fim deve estar no futuro.",
        "noAdminWarning": "Todos os administradores estariam ausentes, e então ninguém receberia alertas de segurança, como tentativas de PIN com falha.",
        "start": "Marcar como ausente",
        "update": "Salvar alterações",
        "end": "Encerrar ausência",
        "saveFailed": "Não foi possível salvar a ausência.",
        "badgeOnHold": "Ausente · em espera",
        "householdOnHold": "Todos da residência ficariam marcados como Ausentes; por isso, Ausente fica em espera: os alertas do alarme continuam chegando a todos, inclusive a eles, até que a ausência de uma pessoa termine. Para uma viagem em que todos saem, arme em Ausente ou Férias.",
        "householdUncovered": "Todos da residência ficariam marcados como Ausentes e a proteção da residência está desativada, então ninguém seria avisado se o alarme disparar. Para uma viagem em que todos saem, arme em Ausente ou Férias.",
        "onHoldNow": "Todos da residência estão marcados como Ausentes, então Ausente está em espera: os alertas do alarme chegam a todos até que a ausência de uma pessoa termine.",
        "householdUncoveredNow": "Todos da residência estão marcados como Ausentes e a proteção da residência está desativada: ninguém é avisado se o alarme disparar.",
        "safeguardTitle": "Moradores ausentes",
        "safeguardExplain": "Ausente só é definido manualmente. Proteção da residência: se todos que têm celular ou destino de notificação no RUBISE estiverem marcados como Ausentes, Ausente fica em espera e os alertas do alarme continuam chegando a todos. Alterar isto exige um PIN de administrador.",
        "safeguardOn": "Proteção da residência ativada",
        "safeguardOff": "Proteção da residência desativada",
        "safeguardTurnOn": "Ativar a proteção da residência",
        "safeguardTurnOff": "Desativar a proteção da residência",
        "safeguardOffWarning": "Com a proteção desativada, marcar todos como Ausentes significa que ninguém será avisado se o alarme disparar."
      },
      "pinRule": "Um PIN tem de 4 a 10 dígitos.",
      "guestCannotDisarm": "Um convidado pode armar, mas não desarmar. Escolha Usuário se a pessoa precisar entrar com o alarme ligado."
    },
    "modes": {
      "title": "Modos",
      "labels": {
        "disarmed": "Desarmado",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado noite",
        "armed_vacation": "Armado férias",
        "armed_custom_bypass": "Bypass personalizado",
        "triggered": "Disparado",
        "pending": "Pendente",
        "arming": "Armando",
        "arming_home": "Armando em casa",
        "arming_away": "Armando ausente",
        "sos_triggered": "SOS / Coação disparado",
        "sos_cleared": "SOS / Coação encerrado"
      },
      "exitDelay": "Atraso de saída",
      "entryDelay": "Atraso de entrada",
      "triggerDelay": "Atraso de disparo",
      "enabled": "Modo ativado",
      "fields": {
        "modeLabel": "Nome do modo",
        "modeLabelDescription": "Nome personalizado opcional exibido no painel e no Cartão de alarme inteligente. Deixe vazio para usar o padrão traduzido do idioma selecionado.",
        "triggerType": "Tipo de disparo",
        "triggerTypeDescription": "Instantâneo dispara na hora. O atraso de entrada dá tempo para desarmar antes de o alarme soar.",
        "exitDelaySeconds": "Atraso de saída (segundos)",
        "exitDelayDescription": "Tempo para sair antes de este modo ficar armado.",
        "entryDelaySeconds": "Tempo para desarmar depois que uma zona com atraso de entrada é acionada.",
        "triggerTimeoutSeconds": "Duração do disparo (segundos)",
        "triggerTimeoutDescription": "Por quanto tempo o alarme pode ficar disparado antes da redefinição automática.",
        "autoResetAfterTimeout": "Redefinição automática após o tempo limite",
        "autoResetDescription": "Quando desativada, o alarme permanece disparado até ser desarmado.",
        "activeZonesAndDelays": "Zonas ativas",
        "excludedSensors": "Exceções de sensor",
        "excludedSensorsDescription": "Exclua sensores individuais somente deste modo quando a seleção de zonas não bastar.",
        "delay": "Atraso",
        "delayMinusOne": "Usar o atraso do modo",
        "zoneDelayDescription": "Escolha quais zonas são protegidas neste modo.",
        "useTranslatedDefault": "Usar o padrão traduzido"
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
        "autoReset": "Redefinição automática após o tempo limite",
        "summary": "Saída: {exit}s · Entrada: {entry}s · Duração do disparo: {timeout}",
        "stayTriggeredUntilDisarmed": "O alarme permanece disparado até ser desarmado.",
        "untilDisarmed": "Até desarmar"
      },
      "zoneDelays": {
        "title": "Atrasos por zona",
        "description": "Defina atrasos de entrada diferentes para zonas individuais.",
        "edit": "Editar atrasos por zona",
        "useModeDefault": "Usar o atraso do modo",
        "instant": "Instantâneo",
        "custom": "Atraso personalizado",
        "customSeconds": "Segundos do atraso personalizado",
        "inactive": "Inativa",
        "summary": {
          "default": "Usa o atraso do modo",
          "instant": "Instantâneo",
          "custom": "Atraso personalizado: {seconds}s"
        },
        "validation": {
          "invalid": "Informe um atraso personalizado em segundos."
        },
        "sharedSensorHelp": "Quando um sensor pertence a várias zonas ativas, todas as zonas que o contêm devem lhe dar o mesmo atraso efetivo. Alinhe esses atrasos de zona antes de salvar o modo."
      },
      "summary": {
        "modes": "Modos",
        "zonesUsed": "Zonas usadas",
        "enabled": "Modos ativados",
        "customDelays": "Atrasos personalizados",
        "exceptions": "Exceções de sensor",
        "label": "Resumo da configuração dos modos"
      },
      "sections": {
        "protection": "Proteção",
        "timing": "Tempos",
        "zoneDelays": "Atrasos por zona",
        "identity": "Identidade do modo",
        "exceptions": "Exceções de sensor",
        "impact": "Impacto da configuração",
        "identityHelp": "Defina o nome exibido e escolha se a atividade de um sensor protegido dispara na hora ou inicia um atraso de entrada.",
        "impactHelp": "Estes números descrevem os sensores potencialmente protegidos na configuração atual. A disponibilidade em tempo real e as condições de alarme são avaliadas quando o modo é usado.",
        "notifications": "Notificações de alarme",
        "notificationsHelp": "Escolha a gravidade usada quando este modo dispara e nos lembretes posteriores de alarme ainda disparado. O atraso de entrada e as notificações não relacionadas mantêm a própria política."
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
        "noProtectedZones": "Nenhuma zona protegida",
        "activeExceptions": "Exceções em zonas ativas",
        "includesUnassigned": "Inclui sensores não atribuídos",
        "potentiallyProtected": "Sensores potencialmente protegidos",
        "noSensorsConfigured": "Não há sensores disponíveis para exceções específicas do modo.",
        "redundantException": "Não está em uma zona ativa no momento; mantido para uma configuração futura",
        "alwaysOnSensor": "Em uma zona Sempre ativa; sempre ativo",
        "activateZoneForDelay": "Ative uma zona em Proteção antes de definir um atraso específico para ela.",
        "noZonesConfigured": "Ainda não há zonas de proteção configuradas. Crie zonas antes de confiar neste modo.",
        "noProtectedZonesHelp": "No momento este modo não tem zonas de proteção ativas. Ele pode armar, mas os sensores normais das zonas não vão dispará-lo.",
        "unassignedWarning": "Os sensores não atribuídos estão incluídos. Sensores novos ou não organizados podem afetar este modo até serem atribuídos a uma zona normal."
      },
      "expand": "Expandir detalhes do modo",
      "collapse": "Recolher detalhes do modo",
      "subtitle": "Compare e configure como cada modo armado protege as zonas, trata os tempos e exclui sensores individuais.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Aviso",
          "critical": "Crítico",
          "emergency": "Emergência",
          "device_default": "Usar o padrão do dispositivo de notificação"
        },
        "cardSummary": "Notificações: {{severity}}",
        "label": "Gravidade das notificações de alarme",
        "help": {
          "info": "Usa o comportamento Info configurado em cada destino.",
          "warning": "Usa o comportamento Aviso configurado em cada destino.",
          "device_default": "Cada destino usa o próprio modo de notificação padrão, a menos que o Editor de mensagens o substitua explicitamente.",
          "emergency": "Usa o comportamento Emergência configurado em cada destino. Isso pode usar o tratamento de envio mais intenso configurado.",
          "critical": "Usa o comportamento Crítico configurado em cada destino. Revise as configurações de som e de volume forçado antes de confiar nisso."
        },
        "description": "Vale para as notificações de Alarme disparado e de Lembrete de alarme ainda disparado nos incidentes iniciados neste modo. O comportamento de envio definido explicitamente no Editor de mensagens tem prioridade."
      },
      "sharedZones": "Compartilhado entre zonas",
      "openSensors": {
        "title": "Portas e janelas abertas",
        "description": "O que o RUBISE faz quando uma porta, janela ou outro contato está aberto no momento de armar. Sensores de movimento não são verificados.",
        "promptLabel": "Ao armar pelo Cartão de alarme inteligente",
        "prompt": {
          "confirm": "Pedir confirmação",
          "confirmHelp": "Lista os sensores abertos e só arma depois que você escolher Armar assim mesmo.",
          "warn": "Armar e depois avisar",
          "warnHelp": "Arma imediatamente e mostra quais sensores estão abertos."
        },
        "armedLabel": "Se um sensor ainda estiver aberto quando o alarme armar",
        "armed": {
          "bypass": "Ignorar até fechar",
          "bypassHelp": "O alarme arma, envia uma notificação de Armado com sensores abertos e ignora esse sensor até ele fechar. Depois disso, protege normalmente.",
          "violation": "Tratar como uma abertura",
          "violationHelp": "Um sensor de entrada aberto inicia o atraso de entrada e um sensor instantâneo aberto dispara o alarme, como se tivesse acabado de abrir."
        },
        "unattendedNote": "Agendamentos, saída do celular, MQTT, tags NFC e HomeKit ou Google não conseguem perguntar, então armam e avisam. Widgets do app e botões de notificação também armam e avisam.",
        "allowedTitle": "Abertura permitida",
        "allowedDescription": "Contatos que podem ficar abertos neste modo, como a porta de um quarto à noite. Nunca são informados e, enquanto abertos, ficam ignorados até fechar.",
        "notProtectedInMode": "não protegido neste modo",
        "noContacts": "Nenhum sensor de porta, janela ou contato está configurado."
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
        "help": "Os sensores desta zona disparam o alarme na hora em qualquer estado, inclusive Desarmado e durante os atrasos de saída ou de entrada. Nenhum modo consegue desligá-los. Use para sensores de gás, água ou violação que precisam acionar a sirene.",
        "warning": "O alarme, as sirenes e as Reações do alarme vão disparar dia e noite, inclusive enquanto você está em casa e com o alarme desarmado. Adicione apenas sensores que devem sempre acionar o alarme.",
        "badge": "Sempre ativa",
        "impact": "Instantâneo em qualquer estado, inclusive Desarmado"
      },
      "confirmation": {
        "label": "Precisa de um segundo sensor",
        "help": "Um único sensor não dispara o alarme. Outro sensor desta zona também precisa ser acionado dentro do intervalo. Reduz os alarmes falsos causados por um sensor com defeito ou sensível demais.",
        "notWithAlwaysOn": "Indisponível para uma zona Sempre ativa, que dispara na hora.",
        "window": "Intervalo de confirmação",
        "note": "Um acionamento isolado só é registrado no histórico. Um único contato de porta desta zona não dispara o alarme sozinho.",
        "needsTwo": "A confirmação por dois sensores exige pelo menos dois sensores na zona.",
        "windowRange": "O intervalo de confirmação deve ser de 10 a 600 segundos.",
        "badge": "Segundo sensor em até {seconds}s"
      },
      "deleteZone": "Excluir zona",
      "sensorsInZone": "Sensores desta zona",
      "noSensorsDiscovered": "Nenhum sensor descoberto ainda",
      "assignedSensors": "Sensores atribuídos",
      "sensorCount": "{{count}} sensores",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensores fora de qualquer zona",
      "unassignedDescription_one": "{{count}} sensor fora de qualquer zona",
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
        "title": "Excluir zona",
        "confirm": "Excluir zona",
        "delays": "Referências a atrasos personalizados",
        "sensors": "Sensores sem outra zona ficam não atribuídos",
        "modes": "Modos ativados usam esta zona",
        "question": "Excluir {{zone}}? Revise o impacto antes de continuar.",
        "result": "Os sensores em si são mantidos. Um sensor só fica não atribuído quando não pertence a nenhuma outra zona normal. Os modos do alarme e as configurações de tempo não mudam de outra forma."
      },
      "reviewModes": "Revisar modos",
      "customDelay": "Personalizado: {{seconds}} s",
      "zoneIdentity": "Identidade da zona",
      "manageSensors": "Gerenciar sensores",
      "assignSensors": "Atribuir sensores",
      "modeCount": "{{count}} modos ativos",
      "modeCount_one": "{{count}} modo ativo",
      "notUsedByModesShort": "Não usada pelos modos",
      "noSensors": "Nenhum sensor atribuído",
      "expand": "Expandir detalhes da zona",
      "entryDelayCount": "{{count}} com atraso de entrada",
      "entryDelayCount_one": "{{count}} com atraso de entrada",
      "collapse": "Recolher detalhes da zona",
      "emptyState": {
        "title": "Crie sua primeira zona de proteção",
        "body": "As zonas agrupam sensores em áreas que os modos armados podem proteger. Adicione uma zona agora e depois atribua os sensores descobertos."
      },
      "unassignedEmpty": "Todos os sensores descobertos estão atribuídos",
      "notUsedByModes": "Esta zona não é usada por nenhum modo de armar ativado.",
      "unassignedHelp": "Os sensores novos que ainda não foram atribuídos aparecerão aqui.",
      "emptyZoneHelp": "Atribua sensores agora ou deixe esta zona pronta para dispositivos futuros.",
      "modeImpactHelp": "Uma mudança na composição da zona afeta todos os modos ativados que protegem esta zona.",
      "sensorPickerHelp": "Escolha os sensores protegidos por esta zona. Um sensor pode pertencer a mais de uma zona normal.",
      "subtitle": "Organize os sensores do alarme em áreas de proteção claras e veja como cada zona participa dos modos armados.",
      "membershipWarning": "Alterar a composição afeta {{count}} modos ativados que usam esta zona. Revise a proteção deles depois de salvar.",
      "membershipWarning_one": "Alterar a composição afeta {{count}} modo ativado que usa esta zona. Revise a proteção dele depois de salvar.",
      "unassignedWarning": "Estes sensores não têm zona, então valem em todos os modos de armação. Escolha uma zona para cada um.",
      "overlapReview": {
        "back": "Voltar",
        "memberships": "Zonas: {{zones}}",
        "confirm": "Confirmar participação compartilhada",
        "title": "Confirmar a participação compartilhada do sensor",
        "modes": "Modos potencialmente afetados: {{modes}}",
        "delayConflict": "{{sensor}} tem atrasos efetivos conflitantes em {{mode}}: {{zones}}.",
        "body": "Estes sensores já pertencem a outra zona normal. Revise a proteção compartilhada antes de salvar.",
        "warning": "Ativar qualquer zona que contenha um sensor compartilhado protege esse sensor físico. Cada evento é avaliado uma única vez.",
        "delayConflictTitle": "Alinhe os atrasos das zonas antes de salvar"
      },
      "alsoBelongsTo": "Também pertence a {{zones}}",
      "chooseZone": "Escolha uma zona",
      "elsewhere": {
        "updated": "Esta zona acabou de ser alterada em outro lugar. Essas alterações agora também aparecem aqui.",
        "conflict": "Isto também foi alterado em outro lugar: {{changes}}. Ao salvar, a sua versão é mantida.",
        "deleted": "Esta zona foi excluída em outro lugar. Feche esta janela para continuar."
      },
      "alertOnlyMember": "Agora é somente alerta: ele avisa, mas não dispara o alarme. Marque-o para movê-lo para esta zona.",
      "zoneNameTaken": "Já existe uma zona chamada \"{{name}}\". Escolha outro nome."
    },
    "sensorTypes": {
      "door": "Porta",
      "contact": "Contato",
      "window": "Janela",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Sinal RF",
      "remote": "Controle remoto / Botão",
      "vibration": "Vibração",
      "smoke": "Fumaça",
      "co": "Monóxido de carbono",
      "water": "Água",
      "unknown": "Desconhecido",
      "camera": "Câmera",
      "garage_door": "Porta de garagem",
      "garage": "Porta de garagem",
      "opening": "Abertura",
      "laser": "Feixe laser",
      "glass_break": "Quebra de vidro",
      "tamper": "Violação",
      "gas": "Gás",
      "moisture": "Vazamento de água",
      "leak": "Vazamento de água",
      "occupancy": "Ocupação",
      "presence": "Presença",
      "heat": "Calor",
      "sound": "Som",
      "safety": "Segurança"
    },
    "sensors": {
      "title": "Sensores",
      "managed": "Sensores gerenciados",
      "unmanaged": "Sensores não gerenciados",
      "integratedRfBridge": "Sensores do RF Bridge integrado",
      "externalRfBridge": "Sensores de compatibilidade do RF Bridge externo",
      "external": "Sensores externos",
      "custom": "Sensores personalizados",
      "externalEventNormalization": "Normalização de eventos externos",
      "addSensor": "Adicionar sensor",
      "promoteToManaged": "Promover a gerenciado",
      "resetStats": "Zerar estatísticas",
      "clearHistory": "Limpar histórico",
      "inject": "Injetar",
      "reportStatistics": "Estatísticas do relatório",
      "noCustomSensors": "Ainda não há sensores personalizados - adicione um abaixo ou eles aparecem aqui quando promovidos.",
      "unmanagedDescription": "{{count}} têm histórico de atividade, mas nenhum registro gerenciado",
      "unmanagedDescription_one": "{{count}} tem histórico de atividade, mas nenhum registro gerenciado",
      "unmanagedHelp": "têm histórico de atividade, mas nenhum registro gerenciado",
      "unmanagedBadge": "Não gerenciado",
      "lastSeen": "Visto por último",
      "origins": {
        "integratedRfBridge": "RF Bridge interno",
        "externalRfBridge": "RF Bridge externo (compat.)",
        "external": "Externo"
      },
      "fields": {
        "sensorId": "ID do sensor",
        "sensorIdHelp": "Somente letras minúsculas, dígitos e sublinhados",
        "sensorName": "Nome do sensor",
        "displayName": "Nome de exibição",
        "stateOverride": "Estado forçado (opcional)",
        "stateOverrideHelp": "ex.: “open” - deixe em branco para detectar automaticamente",
        "alarmStateOverride": "Estado do alarme forçado (opcional)",
        "alarmStateOverrideHelp": "Deixe em branco para usar o estado atual do alarme",
        "removeFromZones": "Remover das zonas",
        "removeFromZonesHelp": "Remove este sensor de todas as zonas de alarme configuradas.",
        "removeFromHeatmap": "Remover do mapa de calor",
        "removeFromHeatmapHelp": "Oculta este sensor do Mapa de calor, mantendo o histórico normal de atividade.",
        "clearHistoryHelp": "Exclui permanentemente o histórico de atividade e os dados de mapa de calor/estatísticas deste sensor.",
        "eventType": "Tipo de evento",
        "maps": "Mapeia",
        "label": "Rótulo",
        "haEventType": "Tipo de evento do HA",
        "mqttPerSensorTopic": "Tópico de estado de cada sensor",
        "mqttGenericSensorEvent": "Tópico genérico MQTT sensor_event",
        "mqttGenericSensorEventHelp": "Este sensor escuta pelo tópico MQTT sensor_event compartilhado. O payload deve incluir o ID deste sensor.",
        "activeOpenPayloads": "Payloads ativo/aberto",
        "inactiveClosedPayloads": "Payloads inativo/fechado",
        "binarySensorEntityHelp": "Nesta versão, somente entidades binary_sensor são aceitas como entradas do alarme.",
        "sensorType": "Tipo de sensor"
      },
      "bindings": {
        "entityBindings": "Vínculos de entidade",
        "noBindings": "Sem vínculos - o sensor recebe apenas eventos RF",
        "addBinding": "Adicionar vínculo",
        "addEntityBinding": "Adicionar vínculo de entidade",
        "entityBinding": "Vínculo de entidade",
        "rfBridgeEvent": "Evento do RF Bridge",
        "manualOnly": "Somente manual",
        "entityId": "ID da entidade",
        "activeStates": "Estados ativos (separados por vírgula)",
        "activeStatesHelp": "Padrão: “on”",
        "kinds": {
          "ha_entity_state": "Vínculo de entidade",
          "rf_bridge_event": "Evento do RF Bridge",
          "manual": "Somente manual",
          "mqtt_state": "Tópico de estado MQTT",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "Tópico de estado MQTT",
        "enableBinding": "Ativar vínculo",
        "mqttHelp": "Os vínculos MQTT convertem as mensagens existentes de dispositivos MQTT em eventos de sensor do Home Alarm.",
        "topic": "Tópico",
        "topicHelp": "Curingas não são aceitos na v1.1.",
        "payloadFormatText": "Payload de texto",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Ignorar mensagens retidas",
        "ignoreRetainedHelp": "Recomendado. Mensagens MQTT retidas normalmente não devem disparar alarmes.",
        "retainedCanTriggerAlarm": "Mensagens retidas podem disparar o alarme",
        "retainedCanTriggerAlarmHelp": "Ative somente se você entende o risco de estados retidos reenviados.",
        "openPayloads": "Payloads de aberto",
        "closedPayloads": "Payloads de fechado",
        "activePayloads": "Payloads de ativo",
        "inactivePayloads": "Payloads de inativo",
        "wetPayloads": "Payloads de molhado",
        "dryPayloads": "Payloads de seco",
        "detectedPayloads": "Payloads de detectado",
        "clearPayloads": "Payloads de repouso",
        "jsonSensorIdPath": "Caminho JSON do ID do sensor",
        "jsonSensorIdPathHelp": "Caminho com pontos usado em tópicos compartilhados, por exemplo payload.id",
        "jsonStatePath": "Caminho JSON do estado",
        "jsonStatePathHelp": "Obrigatório no modo JSON, por exemplo state ou payload.state",
        "jsonEventPath": "Caminho JSON do evento",
        "jsonEventPathHelp": "Opcional. Substitui o evento derivado quando presente.",
        "jsonNamePath": "Caminho JSON do nome",
        "jsonNamePathHelp": "Nome de exibição opcional, usado só no histórico/registro.",
        "matchSensorId": "Corresponder ao ID do sensor",
        "matchSensorIdHelp": "Recomendado para tópicos JSON compartilhados, para que um tópico possa alimentar vários sensores gerenciados.",
        "retainedWarning": "Não permita que mensagens retidas disparem alarmes, a menos que você queira explicitamente que um estado retido reenviado entre no pipeline do alarme.",
        "validation": {
          "entityIdRequired": "O ID da entidade é obrigatório",
          "topicRequired": "O tópico é obrigatório",
          "wildcardsNotSupported": "Curingas MQTT ainda não são aceitos aqui",
          "invalidQos": "QoS deve ser 0, 1 ou 2",
          "payloadMappingRequired": "Adicione pelo menos um mapeamento de payload para o modo texto",
          "jsonStatePathRequired": "O caminho JSON do estado é obrigatório",
          "payloadMappingOverlap": "O mesmo valor normalizado não pode significar ativo e inativo ao mesmo tempo: {{values}}",
          "invalidNumber": "Digite um número inteiro de 0 a {{max}}."
        },
        "editBinding": "Editar vínculo",
        "normalization": "Normalização do payload",
        "trimWhitespace": "Remover espaços ao redor",
        "trimWhitespaceHelp": "Remove espaços, tabulações e quebras de linha antes da comparação.",
        "normalizeLineEndings": "Normalizar quebras de linha",
        "normalizeLineEndingsHelp": "Trata de forma consistente as quebras de linha do Windows e do Unix.",
        "caseSensitive": "Diferenciar maiúsculas de minúsculas",
        "caseSensitiveHelp": "Quando ativado, ON e on são payloads diferentes.",
        "stripSurroundingQuotes": "Remover aspas correspondentes ao redor",
        "stripSurroundingQuotesHelp": "Opção avançada de compatibilidade para dispositivos que incluem aspas literais.",
        "unknownPayloadPolicy": "Comportamento com payload desconhecido",
        "rejectKeepState": "Rejeitar e manter o estado atual do sensor",
        "removeKeepsSensor": "Remover um vínculo mantém o sensor gerenciado e reserva o ID dele. Use Excluir sensor para remover o sensor e liberar o ID.",
        "autoClearSeconds": "Voltar ao repouso após (segundos)",
        "burstAndHealth": "Repetições e supervisão",
        "retriggerSeconds": "Janela de repetição (segundos)",
        "supervisionHours": "Informar ausência após (horas)",
        "presetHealth": "Também configurado pela configuração guiada: {{fields}}.",
        "supervisionHoursHelp": "Marca o sensor como silencioso e notifica quando nada chega por este tempo. 0 ou vazio desativa.",
        "autoClearSecondsHelp": "Para sensores que só informam quando disparam: volta ao repouso depois deste tempo. Ignorado quando o sensor informa o próprio valor de repouso.",
        "retriggerSecondsHelp": "As repetições da mesma mensagem ativa dentro desta janela contam como um único evento. Útil para sensores RF que enviam o código várias vezes.",
        "entityMissing": "O Home Assistant não tem nenhuma entidade chamada {{entity}}. Confira se está escrita corretamente. Enquanto ela não existir, este sensor não protege nada."
      },
      "dialogs": {
        "injectEvent": "Injetar evento",
        "injectHelp": "Dispara manualmente um evento de sensor no pipeline do alarme, como se o sensor tivesse sido acionado.",
        "resetStatsHelp": "Isto zera os dados de análise de {{name}}. O histórico de atividade permanece intacto e pode ser consultado.",
        "clearHistoryWarning": "Isto exclui permanentemente todas as entradas do registro de atividade deste sensor, em todas as datas. Não é possível desfazer. As estatísticas também serão zeradas.",
        "clearHistoryCannotUndo": "Isto exclui permanentemente todas as entradas do registro de atividade deste sensor, em todas as datas. Não é possível desfazer.",
        "typeSensorNameToConfirm": "Digite o nome do sensor para confirmar",
        "deleteSensor": "Excluir sensor",
        "deleteWarning": "Remove o registro gerenciado de {{name}}. O histórico de atividade é preservado, a menos que você o limpe explicitamente abaixo."
      },
      "actions": {
        "injecting": "Injetando...",
        "clearAllHistory": "Limpar todo o histórico",
        "addMqttSensor": "Adicionar sensor MQTT",
        "addCustomSensor": "Adicionar sensor personalizado",
        "addHaEntitySensor": "Adicionar sensor de entidade do HA",
        "addFromDevices": "Adicionar de Dispositivos",
        "openRfBridge": "Abrir o RF Bridge",
        "promoteToMqtt": "Promover a MQTT",
        "promoteToCustom": "Promover a personalizado",
        "promoteToHaEntity": "Promover a entidade do HA",
        "configureMqttBinding": "Configurar vínculo MQTT",
        "configureEntityBinding": "Configurar vínculo de entidade",
        "injectAccepted": "Evento de sensor aceito para processamento."
      },
      "validation": {
        "sensorIdRequired": "O ID do sensor é obrigatório",
        "sensorIdFormat": "O ID deve ter letras minúsculas, dígitos ou sublinhados",
        "sensorNameRequired": "O nome do sensor é obrigatório",
        "sensorIdExists": "Já existe um sensor com este ID",
        "injectFailed": "Falha ao injetar",
        "nameDoesNotMatch": "O nome não confere - digite o nome do sensor exatamente para confirmar",
        "nameDoesNotMatchClearHistory": "O nome não confere - digite o nome do sensor exatamente para limpar o histórico",
        "labelRequired": "O rótulo é obrigatório",
        "eventTypeRequired": "O tipo de evento é obrigatório",
        "sensorIdMappingRequired": "O mapeamento do campo sensor_id é obrigatório - o sistema precisa identificar o sensor",
        "binarySensorRequired": "Use uma entidade binary_sensor para as entradas do alarme"
      },
      "externalEventHelp": "Mapeie tipos de evento personalizados do HA para o pipeline do alarme definindo quais campos do evento recebido correspondem a sensor_id, nome, tipo e estado. Campos não mapeados usam alternativas seguras.",
      "noExternalEventSources": "Nenhuma origem de evento externo configurada.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifica o sensor",
          "sensorName": "Em branco, usa o ID do sensor",
          "state": "Por exemplo, motion ou open; pode ficar em branco",
          "time": "Em branco, usa a hora atual",
          "unused": "Salvo com o evento, mas não usado pelo alarme"
        },
        "add": "Adicionar origem de evento externo",
        "edit": "Editar origem de evento externo"
      },
      "sections": {
        "integratedRfBridge": "Sensores do RF Bridge integrado",
        "integratedRfBridgeDesc": "Sensores pertencentes ao fluxo de pareamento e importação do RF Bridge integrado.",
        "mqtt": "Sensores MQTT",
        "mqttDesc": "Sensores acionados por payloads genéricos sensor_event do MQTT ou por vínculos de tópico de estado MQTT de cada sensor.",
        "haEntity": "Sensores de entidades do HA",
        "haEntityDesc": "Entidades binary_sensor do Home Assistant vinculadas como entradas do alarme.",
        "custom": "Sensores personalizados",
        "customDesc": "Sensores manuais, de reserva, de teste ou de integrações externas que não pertencem a um gerenciador de origem dedicado.",
        "unmanaged": "Sensores não gerenciados",
        "unmanagedDesc": "Sensores com histórico de atividade, mas sem registro gerenciado.",
        "externalNormalization": "Normalização de eventos externos",
        "externalNormalizationDesc": "Mapeie tipos de evento personalizados do Home Assistant para o pipeline do alarme definindo quais campos do evento recebido correspondem ao ID, nome, tipo, estado e evento do sensor."
      },
      "empty": {
        "noRfBridgeSensors": "Nenhum sensor do RF Bridge integrado. Pareie ou importe sensores na aba RF Bridge.",
        "noMqttSensors": "Ainda não há sensores MQTT.",
        "noHaEntitySensors": "Nenhum sensor de entidade do HA. Adicione um em Dispositivos -> Entradas do alarme.",
        "noCustomSensors": "Ainda não há sensores personalizados."
      },
      "warnings": {
        "rfBridgeDisabled": "O RF Bridge integrado está desativado. Os sensores RF existentes continuam disponíveis para histórico, zonas e configurações, mas a recepção RF em tempo real está desativada.",
        "mqttDisabled": "O MQTT Bridge está desativado. Os sensores MQTT existentes ficam armazenados, mas não receberão atualizações MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Origem genérica MQTT sensor_event",
        "entity": "Entidade",
        "rfBridgeBinding": "Vínculo do RF Bridge",
        "sourceHint": "Origem",
        "format": "Formato"
      },
      "badges": {
        "haEntityExposed": "Entidade do HA exposta",
        "internalOnly": "Somente interno"
      },
      "delete": {
        "title": "Excluir sensor",
        "description": "Excluir permanentemente {{name}} ({{id}}) e todos os seus vínculos ativos.",
        "dependencies": "Configuração ativa afetada",
        "bindingsRemoved": "{{count}} vínculos serão removidos.",
        "bindingsRemoved_one": "{{count}} vínculo será removido.",
        "membershipsRemoved": "{{count}} participações em zonas ou modos serão removidas.",
        "membershipsRemoved_one": "{{count}} participação em zona ou modo será removida.",
        "rulesDisabled": "{{count}} regras de Alerta de sensor ou de receita serão desativadas.",
        "rulesDisabled_one": "{{count}} regra de Alerta de sensor ou de receita será desativada.",
        "historyPreserved": "A atividade e as análises históricas continuam legíveis.",
        "releaseId": "O ID de sensor {{id}} ficará disponível para reutilização imediata.",
        "confirm": "Excluir sensor",
        "success": "{{name}} excluído. O ID {{id}} agora está disponível.",
        "failed": "Não foi possível excluir o sensor.",
        "instanceMismatch": "Este sensor mudou depois que a caixa de diálogo foi aberta. Atualize antes de excluí-lo.",
        "idNowAvailable": "O ID {{id}} agora está disponível."
      },
      "help": {
        "openAria": "Abrir a ajuda de Sensores",
        "links": {
          "custom": "Como funcionam os sensores personalizados",
          "ha": "Como funcionam os sensores de entidades do Home Assistant",
          "rf": "Como funciona a propriedade dos sensores RF",
          "mqtt": "Como funcionam os vínculos de sensores MQTT",
          "unmanaged": "Revisar as origens de atividade não gerenciada",
          "externalEvents": "Como funciona a normalização de eventos externos"
        },
        "panelDescription": "Gerencie identidade dos sensores, vínculos de origem, participação no alarme e diagnóstico em integrações RF, MQTT, Home Assistant e personalizadas."
      },
      "modern": {
        "actions": {
          "openModes": "Abrir Modos",
          "openRf": "Abrir o RF Bridge",
          "openMqtt": "Abrir o Gerenciador MQTT",
          "openZones": "Abrir Zonas",
          "addMapping": "Adicionar mapeamento",
          "openAlerts": "Abrir Alertas de sensores",
          "more": "Mais ações do sensor",
          "expand": "Expandir detalhes do sensor",
          "collapse": "Recolher detalhes do sensor",
          "configure": "Configurar",
          "splitCameraChannel": "Separar sensor",
          "channelSplit": "Detecção movida para um sensor próprio. Atribua a zona dele em Zonas."
        },
        "filters": {
          "all": "Todos",
          "custom": "Personalizado",
          "unmanaged": "Não gerenciados",
          "source": "Filtrar por origem",
          "status": "Filtrar por estado",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "event_mappings": "Mapeamentos de eventos",
          "camera": "Câmera"
        },
        "details": {
          "zone": "Zona",
          "origin": "Origem",
          "policy": "Política",
          "bindings": "Vínculos",
          "currentState": "Estado atual",
          "bindingHealth": "Saúde do vínculo",
          "activeModes": "Ativo nos modos",
          "sourceBinding": "Origem e vínculo",
          "participation": "Participação no alarme",
          "zoneModes": "Impacto em zona e modos",
          "identity": "Identidade e participação",
          "normalPolicy": "Participação normal no alarme"
        },
        "title": "Sensores",
        "summary": {
          "enabled": "Ativados",
          "disabled": "Desativados",
          "unassigned": "Não atribuídos",
          "alertOnly": "Somente alerta",
          "label": "Resumo dos sensores",
          "attention": "Requerem atenção",
          "total": "Sensores gerenciados"
        },
        "status": {
          "enabled": "Ativados",
          "disabled": "Desativados",
          "alert_only": "Somente alerta",
          "unassigned": "Não atribuídos",
          "all": "Todos os estados",
          "needs_attention": "Requerem atenção"
        },
        "addSensor": "Adicionar sensor",
        "badges": {
          "alertOnly": "Somente alerta",
          "unassigned": "Não atribuído"
        },
        "groups": {
          "mqtt": {
            "title": "Sensores MQTT",
            "description": "Sensores acionados por eventos MQTT genéricos ou por vínculos de tópico de estado."
          },
          "custom": {
            "title": "Sensores personalizados",
            "description": "Sensores manuais e de integrações externas gerenciados diretamente pelo RUBISE."
          },
          "unmanaged": {
            "title": "Sensores não gerenciados",
            "description": "Registros de atividade que ainda não têm uma identidade de sensor gerenciado."
          },
          "attention": "{{count}} requerem atenção",
          "attention_one": "{{count}} requer atenção",
          "ha_entity": {
            "title": "Sensores de entidades do Home Assistant",
            "description": "Entidades do Home Assistant vinculadas como entradas do alarme."
          },
          "integrated_rf_bridge": {
            "title": "Sensores do RF Bridge integrado",
            "description": "Sensores pareados pertencentes ao RF Bridge integrado."
          },
          "event_mappings": {
            "title": "Normalização de eventos externos",
            "description": "Mapeamentos que convertem eventos personalizados do Home Assistant em atividade normalizada de sensores."
          },
          "count": "{{count}} itens",
          "count_one": "{{count}} item",
          "camera": {
            "title": "Sensores de câmera",
            "description": "Detecções de câmera gerenciadas pelo pipeline central de sensores."
          }
        },
        "addFromHa": "Adicionar do Home Assistant",
        "pairRf": "Parear sensor RF",
        "search": "Pesquisar sensores",
        "addMqtt": "Adicionar sensor MQTT",
        "health": {
          "healthy": "Vínculo saudável",
          "available": "Entidade disponível",
          "sourceUnavailable": "Origem indisponível",
          "manual": "Sem vínculo automático",
          "missingBinding": "Falta o vínculo necessário",
          "deviceIssue": "O dispositivo requer atenção"
        },
        "addCustom": "Adicionar sensor personalizado",
        "lastActivity": "Última atividade: {{value}}",
        "empty": {
          "noMatchesTitle": "Nenhum sensor correspondente",
          "noMappings": "Nenhum mapeamento de evento externo corresponde aos filtros atuais.",
          "noUnmanaged": "Nenhum registro de atividade não gerenciada corresponde aos filtros atuais.",
          "noMatches": "Altere a pesquisa ou os filtros, ou adicione um sensor para esta origem."
        },
        "subtitle": "Gerencie identidade dos sensores, vínculos de origem, participação no alarme, zonas, atividade e diagnóstico."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zonas",
          "sensors": "Sensores",
          "phases": "Fases do teste",
          "name": "Nome da sessão",
          "duration": "Duração da sessão",
          "namePlaceholder": "Teste de instalação",
          "noMode": "Nenhum modo de referência",
          "session": "Configuração da sessão de teste",
          "mode": "Modo de armar de referência",
          "acknowledge": "Entendo que este é um teste simulado e que o alarme real continua desarmado.",
          "readers": "Leitores de credenciais",
          "notificationTarget": "Destino de notificação",
          "credentials": "Credenciais e leitores",
          "actionTargets": "Destinos de ação e de sirene",
          "outputs": "Notificações e saídas",
          "credentialsHelp": "Escolha as credenciais e os leitores reais que poderão ser apresentados durante a sessão simulada.",
          "outputsHelp": "Escolha destinos opcionais de notificação e de saída. As notificações usam o fluxo normal de envio. Uma saída selecionada só é executada após confirmação explícita e autorização com o PIN de administrador.",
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
          "finish": "Concluir teste",
          "sessions": "Sessões de teste",
          "run": "Executar teste guiado",
          "inaccessible": "Marcar como inacessível",
          "needsReview": "Requer revisão",
          "retest": "Testar de novo",
          "skip": "Pular",
          "sendNotification": "Enviar notificação de teste",
          "testOutput": "Executar teste focado",
          "adminPin": "PIN de administrador",
          "liveTitle": "Teste real focado de saída",
          "rehearseDelays": "Executar ensaio simulado dos atrasos",
          "none": "Nenhum destino de ação ou de sirene foi selecionado para esta sessão.",
          "confirmOutput": "Executar um teste real focado em {target}? O dispositivo selecionado pode ligar, soar ou se mover. O estado do alarme não será alterado.",
          "liveWarning": "Este teste opcional pode ativar o dispositivo selecionado. Exige confirmação explícita e o PIN de administrador. Ele nunca arma nem desarma o RUBISE."
        },
        "tabs": {
          "reports": "Relatórios",
          "session": "Sessão de teste"
        },
        "phases": {
          "review": "Revisão final",
          "credentials": "Teste de credenciais",
          "walk_test": "Teste de caminhada dos sensores",
          "notifications": "Revisão das notificações",
          "actions": "Revisão das ações e saídas",
          "delays": "Revisão dos atrasos"
        },
        "events": "Eventos observados",
        "title": "Teste guiado do alarme",
        "session": {
          "expires": "A sessão expira {{value}}"
        },
        "phaseResult": {
          "reviewed": "Revisado em modo simulado; ainda pode ser necessária uma confirmação real controlada.",
          "inaccessible": "Não foi possível alcançar com segurança durante esta sessão."
        },
        "waiting": "Aguardando atividade de um sensor físico...",
        "reports": {
          "empty": "Ainda não há relatórios de teste guiado.",
          "json": "Baixar JSON",
          "csv": "Baixar CSV"
        },
        "shadow": {
          "title": "Teste simulado: o alarme real permanece desarmado",
          "body": "Os eventos dos sensores físicos e das credenciais selecionados são observados sem iniciar o atraso de entrada, disparar o alarme, executar receitas nem controlar equipamentos."
        },
        "notReady": "O teste não pode começar até que as verificações de prontidão passem.",
        "errors": {
          "acknowledge": "Confirme a limitação de segurança do teste simulado antes de começar.",
          "popupBlocked": "O navegador bloqueou a janela de impressão. Permita pop-ups para o Home Assistant e tente novamente."
        },
        "phaseHelp": {
          "review": "Confirme os resultados, as limitações e o trabalho de acompanhamento antes de concluir o relatório.",
          "delays": "Revise os tempos de entrada e de saída do modo selecionado sem iniciar uma contagem regressiva real.",
          "actions": "Revise as saídas de sirenes, relés, MQTT, ESPHome e receitas. Esta sessão simulada não as ativa.",
          "notifications": "Revise o roteamento e use o teste de notificação controlado existente quando for preciso verificar o envio.",
          "credentials": "Apresente as credenciais aprovadas nos leitores normais delas. A leitura é observada, mas nenhuma ação do alarme é executada.",
          "walk_test": "Ative cada sensor físico selecionado. Os contatos precisam ser abertos e fechados; os sensores de movimento precisam de uma ativação."
        },
        "subtitle": "Verifique sensores, credenciais, atrasos, notificações e saídas em uma sessão simulada controlada.",
        "status": {
          "passed": "Aprovado",
          "needs_review": "Requer revisão",
          "skipped": "Ignorado",
          "active": "Ativa",
          "paused": "Em pausa",
          "cancelled": "Cancelado",
          "expired": "Expirada",
          "failed": "Falhou",
          "unavailable": "Indisponível",
          "denied": "Negada",
          "waiting": "Aguardando",
          "starting": "Iniciando",
          "completed": "Concluído",
          "recognized": "Reconhecida",
          "in_progress": "Em andamento",
          "inaccessible": "Inacessível",
          "idle": "Não está em execução"
        },
        "event": {
          "pause": "Teste pausado",
          "start": "Teste iniciado",
          "resume": "Teste retomado",
          "finish": "Teste concluído",
          "cancel": "Teste cancelado",
          "skip": "Sensor ignorado",
          "phase_result": "Resultado da fase registrado",
          "retest_sensor": "Novo teste do sensor iniciado",
          "sensor_observed": "Sensor físico observado",
          "needs_review": "Sensor marcado para revisão",
          "observation_ignored": "Observação insegura ignorada",
          "inaccessible": "Sensor marcado como inacessível",
          "out_of_scope_sensor_observed": "Sensor fora do escopo observado com segurança",
          "credential_observed": "Credencial observada"
        },
        "unknownReader": "Leitor desconhecido",
        "confirm": {
          "finish": "Concluir este teste guiado e criar o relatório?",
          "cancel": "Cancelar este teste guiado? As observações já coletadas permanecerão no relatório.",
          "finishIncomplete": "{{count}} sensores selecionados ainda estão incompletos. Concluir o teste e registrá-los como precisando de atenção?",
          "finishIncomplete_one": "{{count}} sensor selecionado ainda está incompleto. Concluir o teste e registrá-lo como precisando de atenção?"
        },
        "credentials": {
          "waiting": "Apresente uma credencial real em um leitor configurado. O reconhecimento é registrado, mas nenhuma ação do alarme será executada."
        },
        "presets": {
          "credentials": "Credenciais e leitores",
          "full_installation": "Instalação completa",
          "sensors": "Todos os sensores do alarme",
          "notifications": "Somente notificações",
          "actions": "Somente sirenes e ações"
        },
        "sessionTypes": {
          "selected_sensors": "Sensores selecionados",
          "selected_zones": "Zonas selecionadas",
          "full_installation": "Instalação completa",
          "failed_items_retest": "Repetir itens que falharam",
          "post_maintenance": "Verificação pós-manutenção"
        },
        "delays": {
          "exit": "Atraso de saída",
          "entry": "Atraso de entrada",
          "trigger": "Atraso de disparo",
          "mode": "Modo de referência",
          "noMode": "Selecione um modo de referência ao criar a sessão para ensaiar a configuração de tempos dele."
        },
        "readiness": {
          "warningTitle": "Aviso de prontidão",
          "session_already_active": "Já há uma sessão de teste guiado ativa.",
          "alarm_not_disarmed": "Desarme o alarme antes de iniciar um teste guiado.",
          "system_restore_active": "Aguarde a operação de restauração do sistema terminar.",
          "rf_pairing_active": "O pareamento RF está ativo e pode afetar as observações dos sensores.",
          "sos_incident_active": "Resolva o incidente de SOS ou de coação ativo antes de testar.",
          "alarm_transition_or_incident_active": "Aguarde a transição ou o incidente de alarme em andamento terminar.",
          "credential_enrollment_active": "O cadastro de credenciais está ativo e pode afetar as observações das credenciais."
        },
        "notifications": {
          "none": "Nenhum destino de notificação foi selecionado para esta sessão."
        }
      },
      "mqttHealth": {
        "turnOn": "Ligar",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silencioso",
        "tamper": "Violação",
        "connection": "Conexão",
        "unknown": "Desconhecido",
        "batteryLabel": "Bateria",
        "refresh": "Atualizar",
        "signal": "Sinal",
        "lastMessage": "Última mensagem",
        "state": "Estado: {{value}}",
        "title": "Dispositivo MQTT",
        "recent": "Mensagens recentes",
        "battery": "Bateria {{value}}%",
        "subscribed": "Escutando o tópico",
        "batteryLow": "Bateria fraca {{value}}%",
        "importZigbee2mqtt": "Importar do Zigbee2MQTT",
        "notReported": "Não informado pelo dispositivo",
        "listenFailed": "Não foi possível começar a escutar.",
        "listen": "Escutar a próxima mensagem",
        "listening": "Escutando por 2 minutos. Acione o sensor agora.",
        "noRecent": "Nenhuma mensagem recente. Use Escutar e depois acione o sensor.",
        "inputOff": "A entrada de sensores MQTT está desligada. Os sensores MQTT são ignorados até que ela seja ligada."
      }
    },
    "sensorAlerts": {
      "title": "Alertas de sensores",
      "rules": "Regras",
      "addRule": "Adicionar regra",
      "enable": "Ativar alertas de sensores",
      "enableDescription": "Envia notificações quando sensores individuais disparam fora de um alarme",
      "noRules": "Nenhuma regra configurada. Adicione uma regra para receber alertas de sensores individuais.",
      "addRuleDialog": "Adicionar regra de Alerta de sensor",
      "editRuleDialog": "Editar regra de Alerta de sensor",
      "deleteRule": "Excluir regra",
      "monitoring": {
        "title": "Alertas de sensores binários do Home Assistant",
        "description": "Os alertas de sensores binários do Home Assistant avisam quando os sensores selecionados detectam atividade, mesmo com o alarme desarmado. Eles não disparam o alarme nem alteram o estado do alarme.",
        "notAlarm": "Os alertas de sensores binários do Home Assistant são independentes do armar do alarme. Eles enviam notificações e eventos, mas não disparam o alarme."
      },
      "tabs": {
        "rules": "Regras",
        "active": "Alertas recentes",
        "settings": "Configurações"
      },
      "actions": {
        "addRule": "Adicionar regra de alerta",
        "addMonitoringAlert": "Adicionar alerta de sensor binário do Home Assistant",
        "addRuleShort": "Adicionar regra",
        "test": "Testar",
        "edit": "Editar",
        "delete": "Excluir",
        "acknowledge": "Reconhecer",
        "mute": "Silenciar por 1 hora",
        "muteUntilCleared": "Silenciar até normalizar",
        "save": "Salvar",
        "cancel": "Cancelar",
        "createAlert": "Criar alerta",
        "selectSensors": "Selecionar sensores",
        "selectZones": "Selecionar zonas",
        "selectTargets": "Selecionar destinos",
        "advancedSettings": "Configurações avançadas",
        "saveSelection": "Salvar seleção",
        "saveTargets": "Salvar destinos",
        "saveAdvanced": "Salvar configurações avançadas",
        "addSensorAlert": "Adicionar regra de alerta",
        "refreshHelp": "Recarrega as regras de Alerta de sensor e o estado dos alertas recentes"
      },
      "dialog": {
        "addTitle": "Adicionar Alerta de sensor",
        "editTitle": "Editar Alerta de sensor",
        "subtitle": "Envia uma notificação quando os sensores ou zonas selecionados ficam ativos. Isto não dispara o alarme.",
        "selectSensorsTitle": "Selecionar sensores",
        "selectTargetsTitle": "Selecionar destinos de notificação",
        "advancedTitle": "Configurações avançadas",
        "selectMonitoringSensorsTitle": "Selecionar sensores de monitoramento"
      },
      "alertTypes": {
        "default": {
          "title": "Padrão - qualquer atividade do sensor",
          "description": "Notifica quando os sensores selecionados mudam ou ficam ativos."
        },
        "activity": {
          "title": "Atividade detectada",
          "description": "Para sensores de movimento, ocupação, vibração, presença e som."
        },
        "opened": {
          "title": "Porta/janela aberta",
          "description": "Para portas, janelas, portões, portas de garagem e sensores de caixa de correio."
        },
        "leftOpen": {
          "title": "Deixada aberta",
          "description": "Notifica se uma porta, janela, portão ou porta de garagem fica aberta por tempo demais."
        },
        "safety": {
          "title": "Segurança detectada",
          "description": "Para sensores de vazamento de água, fumaça, CO, gás, calor e segurança."
        },
        "deviceHealth": {
          "title": "O dispositivo requer atenção",
          "description": "Para sensores com bateria fraca, violação, problema, indisponíveis ou desatualizados."
        },
        "unavailable": {
          "title": "Sensor indisponível",
          "description": "Notifica se os sensores selecionados continuam indisponíveis."
        },
        "silent": {
          "title": "Sensor em silêncio por tempo demais",
          "description": "Notifica se os sensores selecionados não informam há tempo demais."
        },
        "custom": {
          "title": "Alerta binário personalizado",
          "description": "Escolha o comportamento do disparo manualmente."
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
        "onlySpecificModes": "Somente em modos específicos",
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
        "notifyOnClear": "Notificar ao normalizar",
        "title": "Nome do alerta",
        "message": "Mensagem personalizada",
        "messagePreview": "Prévia da mensagem",
        "fireEvents": "Disparar eventos do Home Assistant",
        "defaultGroup": "Grupo de notificação padrão",
        "showAcknowledged": "Mostrar alertas reconhecidos",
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
        "alarmStateCondition": "Somente quando o alarme estiver",
        "groups": "Grupos",
        "mobileDevices": "Dispositivos móveis",
        "customEventTargets": "Destinos de evento personalizado",
        "sendTo": "Enviar para",
        "off": "Desligado",
        "source": "Origem",
        "schedule": "Agendamento",
        "searchZones": "Pesquisar zonas",
        "devices": "Dispositivos",
        "modeFilter": "Filtro de modo",
        "searchMonitoringSensors": "Pesquisar sensores de monitoramento",
        "unknownBinaryClass": "Classe binária desconhecida"
      },
      "types": {
        "specificSensors": "Sensores específicos",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Qualquer evento",
        "motion": "Movimento",
        "contact": "Contato (abrir/fechar)",
        "signal": "Sinal perdido",
        "vibration": "Vibração",
        "smoke": "Fumaça",
        "co": "CO",
        "water": "Água",
        "activity": "Atividade"
      },
      "categories": {
        "activity": "Atividade",
        "safety": "Segurança",
        "maintenance": "Manutenção",
        "perimeter": "Perímetro",
        "deviceHealth": "Saúde do dispositivo",
        "custom": "Personalizado"
      },
      "severity": {
        "info": "Info",
        "warning": "Aviso",
        "critical": "Crítico",
        "emergency": "Emergência"
      },
      "templates": {
        "activityDetected": {
          "title": "Atividade detectada",
          "description": "Use para atividade de movimento, ocupação, vibração, som ou presença."
        },
        "opened": {
          "title": "Porta/janela aberta",
          "description": "Use para portas, janelas, aberturas e portas de garagem."
        },
        "leftOpen": {
          "title": "Deixada aberta",
          "description": "Notifica se uma porta, janela ou abertura permanece ativa por um tempo."
        },
        "waterLeak": {
          "title": "Vazamento de água",
          "description": "Alerta crítico para sensores de vazamento ou umidade."
        },
        "smokeFire": {
          "title": "Fumaça / incêndio",
          "description": "Alerta de emergência para sensores de fumaça ou calor."
        },
        "coGas": {
          "title": "CO / gás",
          "description": "Alerta de emergência para sensores de monóxido de carbono ou gás."
        },
        "tamperDetected": {
          "title": "Violação detectada",
          "description": "Alerta crítico para sensores de violação ou de problema."
        },
        "batteryLow": {
          "title": "Bateria fraca",
          "description": "Alerta de manutenção para sensores de bateria ou de problema."
        },
        "sensorUnavailable": {
          "title": "Sensor indisponível",
          "description": "Avisa se um sensor binário do Home Assistant continua indisponível."
        },
        "sensorSilent": {
          "title": "Sensor em silêncio por tempo demais",
          "description": "Avisa se um sensor gerenciado ou binário não informa há tempo demais."
        },
        "customBinary": {
          "title": "Alerta personalizado de sensor binário do Home Assistant",
          "description": "Crie um alerta personalizado para sensores gerenciados ou entidades binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "O sensor fica ativo",
        "staysActive": "O sensor fica ativo por um tempo",
        "becomesInactive": "O sensor fica inativo",
        "anyChange": "O sensor muda de estado",
        "unavailableFor": "O sensor está indisponível",
        "noActivityFor": "O sensor não informa há um tempo"
      },
      "durations": {
        "immediately": "Imediatamente",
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
        "default": "{{sensor}} vai notificar {{targets}} quando detectar atividade.",
        "activity": "{{sensor}} vai notificar {{targets}} quando detectar atividade.",
        "opened": "{{sensor}} vai notificar {{targets}} quando abrir.",
        "leftOpen": "{{sensor}} vai notificar {{targets}} se ficar aberto por {{duration}}.",
        "safety": "{{sensor}} vai notificar {{targets}} quando uma condição de segurança for detectada.",
        "deviceHealth": "{{sensor}} vai notificar {{targets}} quando o dispositivo precisar de atenção.",
        "unavailable": "{{sensor}} vai notificar {{targets}} se continuar indisponível.",
        "silent": "{{sensor}} vai notificar {{targets}} se não informar por {{duration}}.",
        "custom": "{{sensor}} vai notificar {{targets}} usando o disparo selecionado.",
        "binarySensorWithSeverity": "{{sensors}} sensor(es) binário(s) -> {{targets}} destino(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} sensor(es) gerenciado(s) -> {{targets}} destino(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zona(s) -> {{targets}} destino(s) · {{severity}}"
      },
      "conditions": {
        "always": "Sempre",
        "disarmedOnly": "Somente quando desarmado",
        "armedOnly": "Somente quando armado",
        "selectedStates": "Estados de alarme selecionados"
      },
      "discovery": {
        "recommended": "Sensores do Home Assistant recomendados",
        "rubiseManaged": "Sensores gerenciados pelo RUBISE",
        "sourceManaged": "Sensores do RF Bridge / MQTT",
        "otherBinary": "Outros sensores binários do Home Assistant",
        "usesDevicesDiscovery": "A descoberta de candidatos reutiliza o modelo de dados da visão de Dispositivos.",
        "custom": "Personalizado",
        "recommendedManaged": "Sensores gerenciados recomendados",
        "recommendedBinary": "Sensores binários recomendados",
        "securityBinary": "Sensores binários de segurança",
        "deviceHealthBinary": "Sensores binários de saúde do dispositivo",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entidade do HA"
      },
      "help": {
        "numericThresholds": "Para limites numéricos de temperatura, umidade, CO2 ou outros, crie antes um binary_sensor de limite ou de template no Home Assistant e depois adicione-o aqui.",
        "binaryOnly": "Nesta versão, os destinos de entidades do Home Assistant se limitam a binary_sensor, mas os alertas de sensores binários do Home Assistant também podem monitorar diretamente os sensores gerenciados do RUBISE.",
        "canAlsoTriggerAlarm": "Isto adiciona apenas notificações. Se um sensor gerenciado também é usado em Zonas, ele ainda pode disparar o alarme quando armado.",
        "numericSensorsUnsupported": "Os sensores numéricos ainda não são aceitos nos alertas de sensores binários do Home Assistant.",
        "safetyBinarySensor": "Os sensores de segurança normalmente devem usar gravidade crítica ou de emergência.",
        "severityBehavior": "A gravidade controla o comportamento de notificação usado pelos destinos selecionados.",
        "notificationOnly": "Os Alertas de sensores enviam apenas notificações e eventos. Eles não disparam o alarme.",
        "rulesIntro": "Os Alertas de sensores notificam os destinos selecionados quando sensores ou zonas ficam ativos. Funcionam mesmo com o alarme desarmado e nunca disparam o alarme.",
        "recentAlerts": "Os disparos recentes de Alertas de sensores aparecem aqui. Você não adiciona alertas manualmente por esta aba."
      },
      "sourceTypes": {
        "sensorRule": "Regra de sensor",
        "zoneRule": "Regra de zona",
        "binaryRule": "Regra de sensor binário",
        "managedSensors": "Sensores gerenciados",
        "zones": "Zonas",
        "homeAssistantBinarySensors": "Sensores binários do Home Assistant"
      },
      "schedule": {
        "always": "Sempre ativa",
        "scheduled": "Agendada",
        "disabled": "Desativada",
        "from": "Ativa a partir de",
        "to": "Ativa até",
        "timezone": "Horário do agendamento",
        "scheduledRange": "Agendada {{start}}-{{end}}",
        "overnightHelp": "Faixas que atravessam a noite são aceitas. Por exemplo, das 22:00 às 06:00 começa no dia selecionado e continua na manhã seguinte."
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
        "willNotify": "Vai notificar:"
      },
      "empty": {
        "noSensors": "Nenhum sensor descoberto",
        "noRulesTitle": "Ainda não há regras de Alertas de sensores",
        "noRulesBody": "Crie alertas para movimento, portas, vazamentos, fumaça, bateria, violação ou sensores indisponíveis. Os Alertas de sensores enviam notificações mesmo com o alarme desarmado.",
        "noRules": "Nenhuma regra de alerta de sensor binário do Home Assistant configurada. Adicione uma regra para receber notificações dos sensores selecionados mesmo com o alarme desarmado.",
        "noActiveAlerts": "Nenhum Alerta de sensor recente.",
        "noRecentAlertsTitle": "Nenhum Alerta de sensor recente.",
        "noRecentAlertsBody": "Quando uma regra de Alerta de sensor for acionada, ela aparecerá aqui com a regra, o sensor, a gravidade, o destino e o horário."
      },
      "status": {
        "active": "ativo",
        "critical": "crítico",
        "acknowledged": "reconhecido"
      },
      "validation": {
        "ruleNameRequired": "O nome da regra é obrigatório",
        "selectSensor": "Selecione pelo menos um sensor",
        "selectZone": "Selecione pelo menos uma zona",
        "selectEventType": "Selecione pelo menos um tipo de evento",
        "selectTarget": "Selecione pelo menos um destino de notificação",
        "invalidSchedule": "Corrija o intervalo de horário do agendamento.",
        "invalidCooldown": "Insira um intervalo entre alertas de 0 a 86400 segundos."
      },
      "description": "Envie notificações dos sensores selecionados mesmo com o alarme desarmado.",
      "saved": "Alerta de sensor salvo.",
      "alertSent": "Alerta de teste enviado.",
      "confirmDelete": "Excluir esta regra de alerta de sensor?",
      "sections": {
        "managed": "Sensores gerenciados",
        "binary": "Sensores binários do Home Assistant"
      },
      "sources": {
        "managed": "Sensores gerenciados",
        "managedShort": "Gerenciados",
        "binary": "Sensores binários do Home Assistant",
        "binaryShort": "Binário do HA",
        "zone": "Zonas",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Sem intervalo entre alertas"
      },
      "alertOnly": {
        "label": "Modo somente alerta",
        "badge": "Somente alerta",
        "help": "Move os sensores gerenciados selecionados para uma zona somente de alerta, que não dispara o alarme. Eles podem enviar notificações de Alerta de sensor, mas não disparam o alarme principal a partir dessa zona.",
        "zoneName": "Sensores somente de alerta",
        "unassignWhenUnchecked": "Quando desmarcado, o RUBISE pode remover os sensores gerenciados selecionados da zona somente de alerta e deixá-los sem zona.",
        "confirmTitle": "Mover sensores para somente alerta?",
        "confirmMessage": "Alguns sensores selecionados estão atribuídos a zonas de alarme. Movê-los para somente alerta os remove dessas zonas.",
        "confirmMove": "Mover para somente alerta",
        "secondaryHelp": "Use isto para sensores que você quer monitorar sem que eles disparem o alarme."
      },
      "settings": {
        "description": "Estes padrões são usados quando novas regras de Alerta de sensor não especificam os próprios destinos, gravidade ou intervalo. Os agendamentos usam automaticamente o horário do Home Assistant. Eles não afetam o alarme principal.",
        "defaultGroupHelp": "Usado quando uma nova regra de Alerta de sensor não escolhe o próprio destino de notificação.",
        "defaultSeverity": "Gravidade padrão",
        "defaultSeverityHelp": "Usada por regras de Alerta de sensor novas ou sem especificação. A gravidade controla como o mecanismo de notificações existente envia o alerta.",
        "defaultCooldown": "Intervalo padrão entre alertas",
        "defaultCooldownHelp": "Quanto tempo a mesma regra e o mesmo sensor precisam esperar antes de poder notificar de novo.",
        "scheduleTimezoneHelp": "Usado nas janelas agendadas de Alerta de sensor, inclusive em intervalos noturnos como 22:00 às 06:00.",
        "fireEventsHelp": "Também emite o evento rubise_home_alarm_sensor_alert quando um Alerta de sensor dispara. Serve apenas para automações e registros do Home Assistant; não dispara o alarme. As Reações do alarme vinculadas a uma regra rodam com isto ativado ou não."
      },
      "sourceDescriptions": {
        "managed": "Sensores RUBISE gerenciados pelo sistema de alarme. Ideal para portas, sensores de movimento, sensores do RF Bridge e outros sensores de alarme configurados.",
        "zone": "Monitora todos os sensores gerenciados atribuídos às zonas selecionadas. Os sensores adicionados depois à zona são incluídos automaticamente.",
        "binary": "Sensores de segurança ou de presença do Home Assistant, como sensores de fumaça, gás, vazamento, porta, movimento, vibração ou ocupação."
      },
      "selection": {
        "managedHelp": "Escolha um ou mais sensores gerenciados do RUBISE para monitorar.",
        "zoneHelp": "Escolha uma ou mais zonas. A regra monitora os sensores atualmente atribuídos a essas zonas.",
        "zonesHelp": "Escolha uma ou mais zonas. A regra monitora os sensores atualmente atribuídos a essas zonas.",
        "binaryHelp": "Escolha um ou mais sensores binários do Home Assistant para monitorar.",
        "missingSaved": "Sensores salvos que precisam de atenção",
        "missingSavedHelp": "Este sensor salvo não está mais presente no catálogo atual de candidatos. Desmarque-o para remover a referência."
      },
      "scheduleDescriptions": {
        "always": "Esta regra pode notificar a qualquer momento.",
        "scheduled": "Esta regra só notifica nas janelas de horário selecionadas.",
        "disabled": "A regra fica salva, mas não notifica até ser reativada."
      },
      "errors": {
        "invalid_source": "Escolha o que esta regra deve monitorar.",
        "notification_target_required": "Escolha um destino de notificação.",
        "unknown_notification_groups": "Um dos grupos de notificação selecionados não existe mais.",
        "unknown_notification_devices": "Um dos dispositivos de notificação selecionados não existe mais.",
        "invalid_severity": "Escolha uma gravidade válida.",
        "invalid_sensor_alert_severity": "Escolha uma gravidade padrão válida.",
        "invalid_schedule_mode": "Escolha um modo de agendamento válido.",
        "invalid_schedule_window": "Corrija o intervalo de horário do agendamento.",
        "scheduled_windows_required": "Adicione uma janela de agendamento ou escolha Sempre ativa.",
        "invalid_schedule_time": "Use horários de agendamento válidos no formato HH:MM.",
        "invalid_schedule_day": "Escolha dias de agendamento válidos.",
        "invalid_cooldown": "Insira um intervalo entre alertas de 0 a 86400 segundos.",
        "zones_required": "Selecione pelo menos uma zona.",
        "sensors_required": "Selecione pelo menos um sensor.",
        "entities_required": "Selecione pelo menos um sensor binário do Home Assistant.",
        "only_binary_sensor_supported": "Aqui só é possível usar entidades binary_sensor do Home Assistant.",
        "unknown_managed_sensors": "Um dos sensores gerenciados selecionados não existe mais.",
        "rule_not_found": "Esta regra de Alerta de sensor não foi encontrada.",
        "duplicate_rule_id": "Já existe uma regra de Alerta de sensor com este ID.",
        "no_enabled_notification_targets": "Nenhum destino de notificação selecionado está ativado e pronto no momento.",
        "notification_delivery_failed": "Não foi possível enviar o teste a nenhum destino de notificação selecionado.",
        "unknown_notification_users": "Uma das pessoas selecionadas não existe mais."
      },
      "badges": {
        "info": "Info",
        "warning": "Aviso",
        "critical": "Crítico",
        "emergency": "Emergência"
      },
      "recent": {
        "clear": "Limpar alertas recentes",
        "clearConfirmTitle": "Limpar os alertas recentes?",
        "clearConfirmBody": "Limpar o feed de Alertas recentes? Isto limpa apenas o feed de Alertas de sensores. Não exclui o histórico do alarme nem as regras de alerta.",
        "clearSuccess": "Alertas recentes limpos.",
        "retentionTitle": "Feed de alertas recentes",
        "retentionDescription": "Alertas recentes é um feed leve dos disparos de Alerta de sensor. Ajuda a verificar qual regra disparou recentemente.",
        "retentionDays": "Manter os alertas recentes por",
        "retentionDaysHelp": "Dias para manter as entradas do feed de Alertas de sensores. Intervalo permitido: 1 a 365.",
        "maxEntries": "Máximo de alertas recentes",
        "maxEntriesHelp": "Máximo de entradas do feed de Alertas de sensores a manter. Intervalo permitido: 10 a 1000.",
        "notAlarmHistory": "Este feed não é o histórico do alarme nem o registro de auditoria.",
        "invalidSettings": "Insira valores de retenção dos alertas recentes dentro do intervalo permitido.",
        "timeToday": "Hoje, {{time}}",
        "timeYesterday": "Ontem, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Regras ativadas",
          "user_disabled": "Desativadas pelo usuário",
          "temporarily_suspended": "Suspensas temporariamente",
          "needs_attention": "Precisam de atenção / reparo manual"
        },
        "badges": {
          "needsAttention": "Requer atenção",
          "suspended": "Suspensa"
        },
        "openDevices": "Abrir Dispositivos",
        "unknownDevice": "destino removido ou desativado",
        "blockedBy": "Bloqueada por dependência de dispositivo de notificação: {{devices}}",
        "descriptions": {
          "enabled": "Estas regras devem funcionar e não têm nenhuma dependência de dispositivo removido que as bloqueie.",
          "user_disabled": "Estas regras foram desativadas por um administrador e nunca são ativadas automaticamente.",
          "needs_attention": "A recuperação não é mais segura ou possível. Revise e salve um destino substituto válido antes de ativar a regra.",
          "temporarily_suspended": "Estas regras estão ativadas, mas não conseguem enviar nada no momento. Cada uma mostra o que está aguardando."
        },
        "noPhone": "Ninguém seria avisado. Ative um celular em Dispositivos ou edite a regra e escolha quem avisar."
      },
      "alertSentCount": "Alerta de teste aceito por {{count}} destino(s).",
      "alertSentCount_one": "Alerta de teste aceito por {{count}} destino(s).",
      "testPartial": "Alerta de teste aceito por {{accepted}} destino(s); {{failed}} destino(s) falharam.",
      "testOutcomeUnknown": "A solicitação de notificação expirou após o envio e talvez tenha sido entregue mesmo assim.",
      "testNotSent": "Teste não enviado. Esta regra não consegue enviar alertas agora. Verifique se a regra e os Alertas de sensores estão ativados.",
      "testWouldNotFireNow": "Teste enviado. Um alerta real não seria disparado agora por causa do agendamento ou do filtro de modo desta regra.",
      "cameraChannels": "Canais de detecção para este alerta",
      "deviceRules": {
        "help": "Regras criadas por dispositivos gerenciados, como um painel de alarme ESPHome. Edite-as aqui ou no dispositivo.",
        "status": "Status",
        "empty": "Ainda não há regras de dispositivos. Os dispositivos gerenciados que criam as próprias regras de alerta as listam aqui."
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
      "alarmInputs": "Entradas de alarme - Sensores binários",
      "alarmInputsTab": "Entradas de alarme",
      "actionTargets": {
        "title": "Ações do alarme",
        "description": "Conecte luzes, interruptores, botões, scripts, cenas, sirenes e outras entidades controláveis para que as Receitas possam reagir quando o alarme mudar de estado.",
        "sections": {
          "connected": "Dispositivos de ação conectados",
          "available": "Dispositivos de ação disponíveis",
          "manual": "Dispositivo de ação manual"
        },
        "actions": {
          "addAsActionDevice": "Adicionar como dispositivo de ação",
          "useInRecipes": "Usar nas Receitas",
          "addManualActionDevice": "Adicionar dispositivo de ação manual"
        }
      },
      "rfBridgeBinarySensors": "Sensores binários do RF Bridge",
      "manualInput": "Entrada manual",
      "registeredTargets": "Destinos registrados",
      "discoveredOutputEntities": "Entidades de saída descobertas",
      "eventEntities": "Entidades de evento",
      "managedDevices": "Dispositivos gerenciados",
      "notes": {
        "mobileDevices": "Os destinos Android e iPhone são descobertos nos serviços notify do mobile_app do Home Assistant. Abrir Dispositivos ou Notificações atualiza esta lista. A disponibilidade é apenas informativa.",
        "manualNotify": "Adicione serviços notify que não são descobertos automaticamente. Use o nome do serviço como aparece no HA, por exemplo notify.mobile_app_phone ou mobile_app_phone.",
        "customEventTargets": "Os destinos de eventos personalizados podem ser selecionados em qualquer lugar onde se seleciona um destino de celular, mas o envio dispara um evento do Home Assistant em vez de uma notificação push.",
        "rfBridgeBinarySensors": "Estes sensores são gerenciados pelo RF Bridge e rastreados automaticamente. Use Vincular como entrada para adicionar um vínculo de entidade e receber as mudanças de estado em tempo real.",
        "manualInput": "Adicione qualquer entidade do HA como entrada de alarme. Útil para entidades não descobertas automaticamente, sensores virtuais ou integrações personalizadas.",
        "registeredTargets": "Estes destinos ficam disponíveis em Ações do alarme e Agendamentos. Adicione destinos personalizados para entidades não descobertas automaticamente.",
        "discoveredOutputs": "Luzes, interruptores e outras entidades controláveis descobertos automaticamente.",
        "eventEntities": "As entidades de evento disparam em ações físicas, como o toque de um botão ou de uma campainha. O estado delas é sempre um carimbo de data e hora; qualquer mudança de estado significa que ocorreu um evento. Adicione-as abaixo como Origem de sensor para encaminhar os eventos ao fluxo do alarme."
      },
      "empty": {
        "noMobileDevices": "Nenhum dispositivo de notificação de app para celular descoberto ainda.",
        "noManualDevices": "Nenhum dispositivo de notificação manual adicionado.",
        "noCustomEventTargets": "Nenhum destino de notificação de evento personalizado adicionado.",
        "noBinarySensors": "Nenhum sensor binário compatível encontrado.",
        "noRegisteredTargets": "Nenhum destino registrado ainda. Registre as entidades abaixo ou adicione entidades personalizadas.",
        "noOutputEntities": "Nenhuma entidade de saída encontrada.",
        "noEventEntities": "Nenhuma entidade de evento encontrada pela descoberta.",
        "noConnectedEventSources": "Nenhuma origem de eventos conectada ainda. Adicione uma da lista abaixo."
      },
      "actions": {
        "bindAsInput": "Vincular como entrada",
        "scanning": "Procurando...",
        "refreshMobileDevices": "Descobrir destinos de notificação",
        "manualNotifyDevice": "Dispositivo notify manual",
        "customEventTarget": "Destino de evento personalizado",
        "addAlarmInput": "Adicionar entrada de alarme",
        "customTarget": "Destino personalizado",
        "customEvent": "Evento personalizado",
        "registerAsTarget": "Registrar como destino",
        "addAsSensorSource": "Adicionar como origem de sensor",
        "addCustomEventEntity": "Adicionar entidade de evento personalizada"
      },
      "labels": {
        "customEvent": "Evento personalizado",
        "registered": "Registrado",
        "sensorSourceActive": "Origem de sensor ativa"
      },
      "intro": {
        "title": "Conectar dispositivos",
        "body": "Conecte entidades do Home Assistant ao RUBISE Home Alarm. Em Dispositivos você descobre e adiciona entidades; o gerenciamento de longo prazo fica em Sensores, Receitas e Notificações."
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
        "description": "Conecte sensores binários do Home Assistant, como sensores de portas, janelas, movimento, fumaça e vazamento, para que possam disparar o alarme.",
        "recommendedDescription": "Os sensores binários externos do Home Assistant recomendados costumam ser os melhores candidatos para adicionar como sensores de alarme.",
        "rubiseEntitiesDescription": "Estes sensores binários são criados pelo RUBISE Home Alarm para ficarem visíveis no Home Assistant. Em geral já estão conectados pelo sistema de origem e não precisam ser adicionados de volta como sensores de alarme.",
        "sourceManagedDescription": "Estas entidades vêm de fontes MQTT ou RF Bridge que o RUBISE Home Alarm já pode gerenciar nas abas Sensores, Gerenciador MQTT ou RF Bridge. Ficam ocultas aqui por padrão para evitar vínculos duplicados.",
        "otherDescription": "Outros sensores binários talvez ainda possam ser usados, mas a classe de dispositivo deles não é um dos tipos comuns de sensor de alarme. Verifique o estado da entidade antes de adicionar.",
        "manualDescription": "Adicione qualquer binary_sensor do Home Assistant como entrada de alarme se ele não foi descoberto automaticamente. Use o ID da entidade exatamente como aparece no Home Assistant.",
        "sections": {
          "connected": "Sensores de alarme conectados",
          "recommended": "Sensores recomendados do Home Assistant",
          "rubiseEntities": "Entidades do RUBISE Home Alarm",
          "sourceManaged": "Sensores binários gerenciados pela origem",
          "mqttBinary": "Sensores binários MQTT",
          "rfBridgeBinary": "Sensores binários do RF Bridge",
          "other": "Outros sensores binários",
          "manual": "Sensor de alarme manual"
        },
        "empty": {
          "noConnected": "Ainda não há sensores de alarme do Home Assistant conectados.",
          "noRecommended": "Nenhum sensor binário externo recomendado encontrado.",
          "noOther": "Nenhum outro sensor binário encontrado."
        },
        "actions": {
          "addAsAlarmSensor": "Adicionar como sensor de alarme",
          "manageInSensors": "Gerenciar em Sensores",
          "viewInSensors": "Ver em Sensores",
          "alreadyRepresented": "Já representado",
          "addManualAlarmSensor": "Adicionar sensor de alarme manual",
          "manageInMqttManager": "Gerenciar no Gerenciador MQTT",
          "manageInRfBridge": "Gerenciar no RF Bridge"
        },
        "typesHelp": "O que esses tipos significam?"
      },
      "eventSources": {
        "title": "Origens de eventos",
        "description": "Conecte entidades de evento do Home Assistant, como botões, campainhas, controles remotos ou ações únicas, para que seus eventos sejam convertidos em atividade de sensor de alarme.",
        "help": "As origens de eventos não se comportam como sensores comuns de aberto/fechado. Elas disparam quando um evento ocorre e depois voltam a aguardar o próximo evento.",
        "sections": {
          "connected": "Origens de eventos conectadas",
          "available": "Origens de eventos disponíveis",
          "manual": "Origem de eventos manual"
        },
        "actions": {
          "addEventSource": "Adicionar origem de eventos",
          "manageNormalization": "Gerenciar normalização",
          "addManualEventSource": "Adicionar origem de eventos manual"
        },
        "lastLabel": "último",
        "typesLabel": "tipos"
      },
      "notificationDevices": {
        "title": "Dispositivos de notificação",
        "description": "Gerencie destinos do App Companion, push do navegador HTML5, entidades notify, serviços legados e saídas de eventos.",
        "help": "Descubra os destinos de notificação a partir do Home Assistant e depois revise-os e ative-os no RUBISE. Os serviços manuais e as saídas de eventos continuam disponíveis para integrações que não podem ser descobertas.",
        "sections": {
          "mobile": "Destinos de notificação descobertos",
          "manual": "Serviços de notificação manuais",
          "customEvents": "Destinos de notificação de eventos personalizados"
        },
        "actions": {
          "configureInNotifications": "Configurar em Notificações",
          "addManualNotifyService": "Adicionar serviço notify manual",
          "addCustomEventTarget": "Adicionar destino de evento personalizado",
          "removeFromRubise": "Remover do RUBISE",
          "restore": "Restaurar",
          "deletePermanently": "Excluir permanentemente",
          "completeSetup": "Concluir configuração",
          "manage": "Gerenciar",
          "editEventTarget": "Editar evento"
        },
        "lifecycle": {
          "removedTitle": "Dispositivos removidos",
          "removedDescription": "Os destinos descartados continuam salvos para que a descoberta não os adicione de novo. Eles ficam desativados e desvinculados de todas as rotas do RUBISE.",
          "empty": "Nenhum dispositivo de notificação removido.",
          "removedAt": "Removido: {{time}}",
          "stableId": "ID estável: {{id}}",
          "notAvailable": "Indisponível",
          "feedback": {
            "removed": "Dispositivo removido do RUBISE e {{count}} referências ativas foram desvinculadas. As rotas seguras foram salvas para recuperação.",
            "removed_one": "Dispositivo removido do RUBISE e {{count}} referência ativa foi desvinculada. As rotas seguras foram salvas para recuperação.",
            "restored": "Dispositivo restaurado desativado. {{restored}} rotas seguras foram recuperadas; {{conflicts}} conflitos e {{manual}} dependências manuais ainda precisam de revisão.",
            "purged": "A configuração do dispositivo foi excluída permanentemente. O histórico de envios continua disponível. As regras suspensas que dependiam dele agora exigem reparo manual.",
            "restoredStillOff": "O dispositivo foi restaurado, mas continua desligado e ainda não recebe nada. Ative-o quando estiver pronto.",
            "turnOn": "Ativar"
          },
          "dialog": {
            "title": "Remover o dispositivo de notificação do RUBISE?",
            "detach": "O destino será desativado e desvinculado de todas as rotas de notificação do RUBISE.",
            "discovery": "A descoberta vai lembrar a exclusão e não vai adicionar nem ativar este destino novamente.",
            "homeAssistant": "A entidade, o dispositivo, o serviço ou o registro de push do navegador HTML5 do Home Assistant não será excluído.",
            "restore": "Você pode restaurá-lo depois, mas ele voltará desativado e sem rotas."
          },
          "purgeDialog": {
            "title": "Excluir permanentemente este dispositivo removido?",
            "warning": "Isto exclui permanentemente a configuração do dispositivo no RUBISE, as preferências salvas e as substituições de modelos de mensagem específicas do dispositivo. Não é possível restaurar.",
            "history": "O histórico de envios de notificações existente é preservado.",
            "homeAssistant": "A entidade, o dispositivo, o serviço ou o registro de push do navegador HTML5 do Home Assistant não é excluído.",
            "suppression": "Para destinos descobertos pelo Home Assistant, o RUBISE mantém apenas um marcador oculto de supressão para que a descoberta não recrie o dispositivo."
          },
          "preview": {
            "automatic": "Alterações de rotas seguras para as dependências",
            "manual": "Nova aprovação manual ou estado revogado permanentemente",
            "routeCount": "{{count}} vínculos de rota seguros podem ser desvinculados ou restaurados automaticamente.",
            "routeCount_one": "{{count}} vínculo de rota seguro pode ser desvinculado ou restaurado automaticamente.",
            "sensorAlerts": "{{count}} regras de Alerta de sensor podem ser suspensas ou retomadas conforme os destinos ativados utilizáveis.",
            "sensorAlerts_one": "{{count}} regra de Alerta de sensor pode ser suspensa ou retomada conforme os destinos ativados utilizáveis.",
            "conflicts": "{{count}} rotas não podem ser restauradas automaticamente porque o proprietário delas foi editado ou excluído.",
            "conflicts_one": "{{count}} rota não pode ser restaurada automaticamente porque o proprietário dela foi editado ou excluído."
          },
          "restoreDialog": {
            "title": "Restaurar este dispositivo de notificação no RUBISE?",
            "manual": "A autoridade confiável sem PIN, a autoridade de armação rápida e as ações de execução revogadas nunca são restauradas automaticamente.",
            "disabled": "O dispositivo volta desativado. As rotas podem ser recuperadas, mas o envio só será retomado quando um administrador ativar o dispositivo."
          }
        },
        "html5": {
          "status": {
            "available": "Disponível",
            "entityMissing": "Entidade ausente",
            "disabled": "Desativado",
            "unknown": "Status desconhecido",
            "subscriptionExpired": "Assinatura expirada",
            "registrationRemoved": "Registro removido",
            "replacementAvailable": "Substituto disponível",
            "temporarilyUnavailable": "Temporariamente indisponível",
            "pendingReload": "Recarga em andamento"
          },
          "actions": {
            "sendTest": "Enviar teste",
            "repair": "Reparar",
            "recheck": "Verificar novamente",
            "addTarget": "Adicionar destino",
            "useReplacement": "Usar substituto",
            "reload": "Recarregar integração",
            "registrationReady": "Registrei este navegador"
          },
          "repair": {
            "stepsTitle": "Etapas de recuperação",
            "manualPath": "Caminho manual: {{path}}.",
            "chooseReplacement": "Escolher um substituto",
            "title": "Reparar destino de push do navegador",
            "endpoint": "Endpoint HTML5 recém-descoberto",
            "stepRegister": "Permita as notificações e registre o push HTML5 do navegador novamente.",
            "stepOpen": "Abra o Home Assistant no navegador que deve receber as notificações.",
            "stepRecheck": "Volte aqui e selecione Verificar novamente. Se aparecer um novo endpoint, substitua o endpoint salvo abaixo.",
            "preserveReferences": "A substituição altera apenas o endpoint do Home Assistant. O ID estável do destino no RUBISE e todas as referências existentes são preservados."
          },
          "candidates": {
            "available": "Disponíveis para adicionar",
            "title": "Novos registros de navegador",
            "description": "Estes endpoints HTML5 estão visíveis no Home Assistant, mas não estão configurados no RUBISE. Revise o nome do navegador antes de adicionar um; o RUBISE nunca adivinha a quem pertence pelo nome."
          },
          "lastFailure": "Última falha de envio: {{time}}",
          "feedback": {
            "rechecked": "Estado de execução verificado novamente.",
            "reloaded": "HTML5 Push Notifications recarregado e estado de execução verificado novamente.",
            "reloadUnavailable": "A recarga automática não estava disponível. Abra {{path}}, recarregue e verifique novamente.",
            "testAccepted": "O Home Assistant aceitou a solicitação de teste. Isso não prova que o navegador a exibiu.",
            "testConfirmed": "O navegador confirmou o recebimento da notificação de teste.",
            "testUnconfirmed": "O provedor de push do Home Assistant aceitou o teste, mas o RUBISE não recebeu confirmação do navegador em 3 segundos. Verifique as permissões de notificação do navegador e do sistema operacional, os dados do site e o service worker, e o tratamento de HTTPS e WebSocket no proxy reverso.",
            "registrationReady": "Registro do navegador anotado. Recarregue o HTML5 Push Notifications e verifique de novo se há um novo endpoint.",
            "replaced": "Substituição salva. Os grupos, as regras e os modelos existentes continuam referenciando o mesmo destino do RUBISE."
          },
          "reason": {
            "available": "O Home Assistant expõe este destino de push do navegador no momento.",
            "entityMissing": "A entidade de notificação salva do Home Assistant não está carregada no momento.",
            "registrationRemoved": "O registro anterior do navegador não existe mais no Home Assistant.",
            "disabled": "Esta entidade de notificação está desativada no registro de entidades do Home Assistant.",
            "unknown": "O RUBISE não conseguiu determinar o estado atual de funcionamento deste destino.",
            "pendingReload": "O RUBISE pediu ao Home Assistant que recarregue o HTML5 Push Notifications e está aguardando a reconciliação.",
            "temporarilyUnavailable": "O destino salvo está temporariamente indisponível. A configuração e as referências dele são preservadas.",
            "replacementAvailable": "Há um novo registro de navegador ainda não configurado. Revise-o antes de substituir o endpoint salvo.",
            "subscriptionExpired": "A assinatura do navegador recusou um envio por estar expirada. Registre o push do navegador novamente e depois substitua este destino pelo novo endpoint."
          },
          "manualPath": "Configurações > Dispositivos e serviços > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Pessoal",
            "notification_only": "Somente notificação",
            "shared_alarm_interface": "Painel de alarme"
          },
          "configured": "configurado",
          "notConfigured": "não configurado",
          "summary": "{{profile}} · ações seguras: {{status}}",
          "configure": "Configurar no Gerenciador de credenciais"
        },
        "setup": {
          "assignedUser": "Usuário do RUBISE atribuído",
          "usageProfile": "Perfil de uso do dispositivo",
          "pinFallback": "Permitir PIN do RUBISE como alternativa",
          "testSeverity": "Gravidade do teste",
          "sendTest": "Enviar teste",
          "browserPush": "Push do navegador",
          "unassigned": "Não atribuído",
          "total": "Total de destinos",
          "delivery": "Receber alertas do RUBISE neste dispositivo",
          "companionDevices": "Dispositivos do App Companion",
          "testTitle": "Testar destino de notificação",
          "otherServices": "Outros serviços de notificação",
          "companionSecurity": "Segurança do Companion pessoal",
          "secureApproval": "Permitir aprovação segura do dispositivo",
          "title": "Configurar destino de notificação",
          "noBrowserPush": "Nenhum destino de push do navegador configurado.",
          "deliveryHelp": "Quando ativado, o RUBISE envia mensagens do alarme e do sistema para este dispositivo. Desativar pausa os alertas sem excluir a configuração.",
          "securityHelp": "A aprovação de ações protegidas é sensível à segurança e é salva imediatamente pelo Gerenciador de credenciais, com verificações de administrador e do Bloqueio de configuração.",
          "effectiveMode": "Modo efetivo",
          "addTarget": "Adicionar destino",
          "transport": "Transporte",
          "useDeviceDefault": "Usar o padrão do dispositivo",
          "readiness": "Prontidão da configuração",
          "overrideApplied": "Volume forçado aplicado",
          "receipt": "Status do recebimento",
          "testConfirmed": "O destino confirmou o recebimento da notificação de teste.",
          "testAccepted": "O Home Assistant aceitou o teste. Verifique o destino para confirmar que ela foi exibida.",
          "testKind": "Tipo de teste",
          "testActionable": "Botões de ação",
          "testPlain": "Notificação simples",
          "testPlainHelp": "Testa o envio básico, sem botões de ação.",
          "testActionableHelp": "Envia um botão inofensivo Abrir RUBISE. Ele não arma, não desarma, não reconhece nem encerra nada.",
          "testUnconfirmed": "O Home Assistant concluiu a solicitação de envio, mas o RUBISE não recebeu confirmação do dispositivo. Verifique o registro de notificações do App Companion, as permissões e os diagnósticos de push.",
          "essentials": "Essencial",
          "appRegistration": "Registro do app",
          "appRegistrationHelp": "Escolha o registro pendente do RUBISE App exibido no celular que você está configurando.",
          "selectAppRegistration": "Escolher um registro do app",
          "appRegistrationRequired": "Escolha o registro pendente do RUBISE App para este destino de notificação.",
          "saveAndVerify": "Salvar e verificar",
          "appTitle": "Configurar o RUBISE App",
          "savingAndVerifying": "Salvando e verificando…",
          "advancedSecurity": "Política de ações protegidas",
          "readinessNotChecked": "Salve e verifique para checar este dispositivo.",
          "saveFailed": "Não foi possível salvar a configuração do App Companion.",
          "verifiedReady": "A configuração foi salva e este dispositivo está pronto.",
          "advanced": "Configurações avançadas de notificação e segurança",
          "verifiedAttention": "A configuração foi salva, mas uma ou mais verificações de prontidão precisam de atenção.",
          "userRequired": "Escolha um usuário do RUBISE atribuído para os perfis de interface de alarme Pessoal ou Compartilhado.",
          "deliveryReadinessHelp": "A verificação confere o envio e os requisitos do perfil de uso selecionado.",
          "readinessHelp": "Todas as verificações precisam passar para que este dispositivo pessoal possa aprovar com segurança as ações protegidas do alarme.",
          "savedVerificationFailed": "A configuração foi salva, mas não foi possível verificar a prontidão. Verifique a conexão e tente a verificação novamente.",
          "partialSave": "A segurança do Companion foi salva, mas as configurações de notificação não. O estado de segurança salvo foi atualizado; revise o erro e salve novamente.",
          "reviewStep": "Revisão",
          "previous": "Voltar",
          "next": "Avançar",
          "identityStep": "Identidade",
          "alertsStep": "Alertas e segurança",
          "progressLabel": "Progresso da configuração do dispositivo",
          "staleConflict": "Esta configuração foi alterada em outro lugar enquanto você editava. Seu rascunho foi preservado. Revise estes campos antes de salvar novamente: {{fields}}"
        },
        "status": {
          "ready": "Pronto",
          "setupRequired": "Configuração necessária",
          "needsAttention": "Requer atenção"
        },
        "summary": {
          "user": "Usuário: {{user}}",
          "profile": "Perfil: {{profile}}",
          "delivery": "Envio: {{status}}",
          "secureActions": "Ações seguras: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Registros do app",
          "description": "Gerencie as instalações do RUBISE App que se conectaram a esta instância do Home Assistant. A autoridade do registro é independente do envio ao destino de notificação.",
          "status": {
            "pending": "Aguardando configuração",
            "active": "Ativo",
            "signed_out": "Desconectado",
            "disabled": "Desativado",
            "revoked": "Revogado"
          },
          "select": "Selecionar {{name}}",
          "reportedName": "Nome do dispositivo informado: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Visto por último: {{time}}",
          "stableId": "ID do registro: {{id}}",
          "assignedUser": "Usuário atribuído: {{user}}",
          "linkedTarget": "Destino de notificação: {{target}}",
          "notLinked": "Não vinculado",
          "revokedAt": "Revogado: {{time}}",
          "manageTarget": "Gerenciar destino",
          "rename": "Renomear",
          "enable": "Reativar",
          "disable": "Desativar",
          "revoke": "Revogar",
          "selected": "{{count}} registros pendentes selecionados",
          "selected_one": "{{count}} registro pendente selecionado",
          "revokeSelected": "Revogar selecionados",
          "empty": "Nenhum registro do RUBISE App se conectou ainda.",
          "revokedTitle": "Avançado · Histórico de registros",
          "revokedDescription": "Os registros revogados ficam ocultos da lista principal de dispositivos e são apagados automaticamente após o período de retenção configurado.",
          "noRevoked": "Nenhum registro foi revogado.",
          "feedback": {
            "set_alias": "Nome do registro salvo.",
            "disable": "{{count}} registros desativados.",
            "disable_one": "{{count}} registro desativado.",
            "enable": "{{count}} registros reativados.",
            "enable_one": "{{count}} registro reativado.",
            "revoke": "{{count}} registros revogados e desvinculados do RUBISE.",
            "revoke_one": "{{count}} registro revogado e desvinculado do RUBISE.",
            "reject_takeover": "Solicitação de troca de conta rejeitada.",
            "approve_takeover": "Troca de conta aprovada. O dispositivo precisa concluir a configuração novamente.",
            "deny_role_request": "Solicitação de função negada. A função aprovada existente não foi alterada.",
            "approve_targetless_panel": "Painel de alarme aprovado. O envio de notificações continua desvinculado.",
            "sos_button_on": "Botão SOS ativado neste celular.",
            "sos_button_off": "Botão SOS desativado neste celular."
          },
          "manageFailed": "Não foi possível salvar a alteração do registro do app.",
          "noTarget": "O RUBISE ainda não conseguiu criar um destino de configuração para este registro do app. Mantenha o app conectado e tente Concluir configuração novamente.",
          "renameTitle": "Renomear registro do app",
          "selectTargetTitle": "Escolher destino de notificação",
          "revokeTitle": "Revogar {{count}} registros do app?",
          "revokeTitle_one": "Revogar {{count}} registro do app?",
          "alias": "Apelido do administrador",
          "aliasHelp": "Este nome é guardado apenas no RUBISE e não é sobrescrito quando o app se reconecta. Deixe vazio para usar o nome do dispositivo informado.",
          "selectTargetHelp": "Escolha o destino de notificação do Home Assistant para {{name}}.",
          "notificationTarget": "Destino de notificação",
          "revokeWarning": "A revogação é definitiva. O acesso ao RUBISE, as chaves registradas, as atribuições e as aprovações seguras pendentes dos registros selecionados serão removidos.",
          "haRegistrationRemains": "O RUBISE também remove do Home Assistant o dispositivo deste celular e os sensores dele. Os dispositivos do Home Assistant Companion não são afetados.",
          "confirmRevoke": "Revogar registro",
          "ready": "Pronto",
          "setupRequired": "Configuração necessária",
          "offline": "Offline",
          "needsAttention": "Requer atenção",
          "advancedDiagnostics": "Diagnóstico avançado",
          "saveRetention": "Salvar configurações de retenção",
          "haCleanup": "Limpar dispositivos do app no Home Assistant",
          "haCleanupHelp": "Remove os dispositivos e sensores que logins antigos ou substituídos do app RUBISE deixaram no Home Assistant. Os dispositivos do Home Assistant Companion nunca são alterados.",
          "haCleanupConfirm": "Remover {count} dispositivos obsoletos do app RUBISE do Home Assistant? {names}",
          "haCleanupNone": "Nenhum dispositivo obsoleto do app RUBISE no Home Assistant.",
          "haCleanupDone": "{count} dispositivos obsoletos do app RUBISE removidos do Home Assistant.",
          "signedOut": "Desconectado",
          "revocationReason": "Motivo: {{reason}}",
          "rejectTakeover": "Rejeitar solicitação",
          "historyPage": "Página {{page}} de {{pages}}",
          "notificationReady": "Alertas do RUBISE prontos",
          "registrationHistory": "Histórico de registros",
          "notificationPaused": "Alertas do RUBISE pausados",
          "approveTakeover": "Aprovar troca de conta",
          "rejectTakeoverTitle": "Rejeitar esta troca de conta?",
          "lastTrustedActivity": "Última atividade confiável: {{time}}",
          "approveTakeoverTitle": "Aprovar esta troca de conta?",
          "revokedRetention": "Retenção de registros revogados (dias)",
          "inactiveExpiry": "Expiração de registros inativos (dias)",
          "rejectTakeoverWarning": "A conta solicitante não receberá nenhuma autoridade. O registro e a atribuição atuais permanecem inalterados.",
          "retentionConfirm": "{{count}} registros já ultrapassaram {{days}} dias de inatividade e serão revogados imediatamente. Aplicar esta expiração mais curta?",
          "retentionConfirm_one": "{{count}} registro já ultrapassou {{days}} dias de inatividade e será revogado imediatamente. Aplicar esta expiração mais curta?",
          "retentionHelp": "Dispositivos pendentes, ativos e desconectados são revogados após 1 a 365 dias de inatividade. Dispositivos desativados ficam isentos. Os detalhes revogados são mantidos por 7 a 365 dias.",
          "approveTakeoverWarning": "A atribuição anterior e todas as chaves operacionais do dispositivo serão removidas. A nova conta do Home Assistant precisa concluir a configuração antes de receber qualquer autoridade no RUBISE.",
          "orphanedTransport": "O transporte do app para celular do Home Assistant que foi substituído não pôde ser excluído automaticamente. Ele não tem autoridade no RUBISE; remova a entrada antiga do dispositivo no Home Assistant durante a manutenção.",
          "takeoverPending": "Uma reconexão de outro usuário do Home Assistant foi verificada por este dispositivo em {{time}}. Nenhuma autoridade foi transferida. Revise a conta e revogue este registro se a mudança não era esperada.",
          "denyRoleRequest": "Negar solicitação de função",
          "effectiveRole": "Função aprovada: {{role}}",
          "approveWithoutNotifications": "Aprovar sem notificações",
          "roleRequestPending": "Função solicitada: {{role}}. Os controles do alarme ficam pausados até que esta solicitação seja resolvida na configuração do dispositivo.",
          "denyRoleConfirm": "Negar a solicitação de {{role}}? A função aprovada atual e o registro do dispositivo serão mantidos.",
          "disabled": "Desativado",
          "manageRegistration": "Gerenciar registro",
          "sosButton": {
            "title": "Botão SOS",
            "confirm": "Este celular exibirá um botão SOS. Mantê-lo pressionado aciona uma emergência. Não é necessário PIN.",
            "limit": "Somente celulares pessoais nesta versão.",
            "hiddenUntilOn": "Enquanto o SOS estiver desativado, o botão fica oculto."
          },
          "notifyNameConflict": "Este registro do RUBISE e outro app no mesmo celular, em geral o Home Assistant Companion, compartilham o nome notify do Home Assistant {{service}}. As automações que o usam podem atingir o app errado. Revogue este registro se o app RUBISE não estiver mais instalado ou abra o app RUBISE para que ele se registre com o próprio nome.",
          "replacedTargetOff": "Este celular assumiu as notificações de {{name}}, que ainda não está recebendo nenhum alerta.",
          "bringBackReplaced": "Reativar {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "O dispositivo está ativo",
            "help": "Restaure este dispositivo se ele foi removido do RUBISE."
          },
          "target_available": {
            "label": "O Home Assistant consegue alcançar o app",
            "help": "Abra o app e verifique o registro de notificações no Home Assistant e as permissões."
          },
          "user_assigned": {
            "label": "Há um usuário do RUBISE atribuído",
            "help": "Escolha a pessoa que é dona ou usa este dispositivo."
          },
          "personal_profile": {
            "label": "O perfil Pessoal está selecionado",
            "help": "A aprovação segura do dispositivo exige o perfil Pessoal."
          },
          "target_enabled": {
            "label": "Os alertas do RUBISE estão ativados",
            "help": "Ative Receber alertas do RUBISE neste dispositivo e salve novamente."
          },
          "secure_action_enabled": {
            "label": "A aprovação segura do dispositivo está ativada",
            "help": "Ative a aprovação segura do dispositivo para ações protegidas do alarme."
          },
          "capability_supported": {
            "label": "Ações autenticadas são compatíveis",
            "help": "Atualize ou registre novamente o app RUBISE para que o Home Assistant informe o suporte a ações autenticadas."
          },
          "restore_reconciled": {
            "label": "O estado de segurança restaurado está reconciliado",
            "help": "Revise e salve a atribuição do dispositivo após restaurar um backup."
          },
          "user_access": {
            "label": "O usuário atribuído tem acesso no momento",
            "help": "Revise o agendamento de acesso e as permissões do usuário."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Porta / portão",
          "description": "Informa se uma porta, um portão ou um sensor de contato semelhante está aberto ou fechado. Normalmente dispara o alarme quando abre."
        },
        "window": {
          "label": "Janela",
          "description": "Informa se o sensor de contato de uma janela está aberto ou fechado. Normalmente dispara o alarme quando abre."
        },
        "opening": {
          "label": "Abertura",
          "description": "Informa se uma porta, janela, alçapão ou abertura semelhante está aberta ou fechada."
        },
        "motion": {
          "label": "Movimento",
          "description": "Informa movimento. Normalmente dispara o alarme quando o movimento fica ativo."
        },
        "occupancy": {
          "label": "Ocupação",
          "description": "Informa presença ou ocupação. Normalmente dispara o alarme quando a presença fica ativa."
        },
        "vibration": {
          "label": "Vibração",
          "description": "Informa sacudidas, violação, impacto ou movimento em um objeto protegido."
        },
        "smoke": {
          "label": "Fumaça",
          "description": "Informa a detecção de fumaça. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "moisture": {
          "label": "Umidade / vazamento de água",
          "description": "Informa a detecção de água ou umidade. Normalmente usado para alertas de segurança ou reações de automação."
        },
        "gas": {
          "label": "Gás",
          "description": "Informa a detecção de gás perigoso. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "carbonMonoxide": {
          "label": "Monóxido de carbono",
          "description": "Informa a detecção de monóxido de carbono. Normalmente usado para alertas de segurança e notificações urgentes."
        },
        "tamper": {
          "label": "Violação",
          "description": "Informa que um sensor ou dispositivo pode ter sido aberto, movido ou violado."
        },
        "battery": {
          "label": "Bateria",
          "description": "Informa bateria fraca. Costuma ser útil para notificações de manutenção, não como disparo de alarme de intrusão."
        },
        "unknown": {
          "label": "Desconhecido",
          "description": "A entidade não expõe uma classe de dispositivo reconhecida. Você ainda pode adicioná-la manualmente, mas confirme qual estado deve contar como ativo."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Luz",
          "description": "Pode ser ligada e desligada e talvez aceite brilho, cor ou efeitos."
        },
        "switch": {
          "label": "Interruptor",
          "description": "Dispositivo simples de ligar/desligar, como um relé de sirene, uma tomada ou um interruptor de energia."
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
          "description": "Ativa uma cena salva do Home Assistant."
        },
        "siren": {
          "label": "Sirene",
          "description": "Controla uma entidade de sirene, se disponível. Útil para reações disparadas pelo alarme."
        },
        "select": {
          "label": "Seleção",
          "description": "Entidade controlável avançada com opções selecionáveis. Use apenas se você entende o comportamento do dispositivo."
        },
        "number": {
          "label": "Número",
          "description": "Entidade controlável avançada com valores numéricos. Use apenas se você entende o comportamento do dispositivo."
        }
      },
      "badges": {
        "connected": "Conectado",
        "available": "Disponível",
        "unavailable": "Indisponível",
        "unknown": "Desconhecido",
        "rubiseEntity": "Entidade RUBISE",
        "sourceManaged": "Gerenciado pela origem",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge integrado",
        "externalRfBridge": "RF Bridge externo",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Sensores binários do RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Sensores binários expostos pelo RF Bridge integrado. Só aparecem quando a exposição dos sensores binários do RF Bridge está ativada."
      },
      "sourceManaged": {
        "title": "Sensores binários gerenciados pela origem",
        "description": "Estas entidades são geradas ou gerenciadas por origens do RUBISE Home Alarm, como MQTT ou RF Bridge. Ficam ocultas aqui por padrão para evitar vínculos duplicados.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge externo",
          "haEntity": "Entidade do HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Desconhecido"
        },
        "actions": {
          "manageMqtt": "Gerenciar no Gerenciador MQTT",
          "manageRfBridge": "Gerenciar no RF Bridge",
          "manageSensors": "Gerenciar em Sensores",
          "internalSource": "Origem interna",
          "unknownSource": "Origem desconhecida"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Excluir permanentemente esta entidade removida do RUBISE?",
        "homeAssistantUnchanged": "A entidade ou o dispositivo do Home Assistant não é excluído.",
        "purgedFeedback": "A entidade removida foi excluída permanentemente do armazenamento do RUBISE. Ela poderá ser descoberta de novo se ainda existir no Home Assistant.",
        "excludeWarning": "Remover esta entidade do RUBISE? Os vínculos ativos dela com o RUBISE serão desfeitos, e ela continuará disponível em Dispositivos removidos para restauração.",
        "purgeWarning": "Isto exclui a exclusão salva e não pode ser desfeito. Se a entidade ainda existir no Home Assistant, a descoberta poderá oferecê-la de novo como um novo candidato.",
        "excludedFeedback": "A entidade foi removida do RUBISE. {{count}} vínculos ativos foram desfeitos.",
        "excludedFeedback_one": "A entidade foi removida do RUBISE. {{count}} vínculo ativo foi desfeito.",
        "restoredFeedback": "A entidade foi restaurada para a descoberta. Revise-a e ative-a de novo antes que ela possa disparar rotas do alarme."
      },
      "lifecycle": {
        "sosUse": "Fontes de acionamento de SOS que usam este sensor: {{count}}. Elas não podem iniciar um SOS enquanto ele estiver removido, e apagá-lo as exclui.",
        "recoveryUnavailable": "As configurações salvas deste item estão ausentes, por isso ele não pode ser restaurado. Escolha “{{purge}}”, depois “{{forget}}” em “{{suppressed}}”, e adicione-o novamente.",
        "views": {
          "active": "Ativos",
          "suppressed": "Suprimidos",
          "needs_attention": "Requerem atenção",
          "excluded": "Descartados"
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
          "exclude": "Descartar",
          "purge": "Apagar"
        },
        "selectResource": "Selecionar {{name}}",
        "selected": "{{count}} selecionados",
        "selected_one": "{{count}} selecionado",
        "viewsLabel": "Visões do ciclo de vida",
        "title": "Central de ciclo de vida",
        "previewTitle": "Revisar as alterações do ciclo de vida",
        "empty": "Nenhum recurso corresponde a esta visão do ciclo de vida.",
        "confirm": {
          "enable": "O uso em execução é retomado. As dependências inalteradas só são retomadas quando todos os recursos necessários estão ativos e ativados.",
          "disable": "O uso em execução é pausado, mas as dependências salvas continuam vinculadas.",
          "forget": "O registro de supressão é excluído permanentemente. A descoberta poderá oferecer este recurso novamente.",
          "restore": "O recurso é restaurado desativado. As regras que dependem dele continuam suspensas até você pressionar Ativar. As relações seguras inalteradas são restauradas agora; a autoridade de segurança ainda exige aprovação manual.",
          "purge": "Os dados de configuração e de recuperação são removidos permanentemente. Fica um registro mínimo de exclusão para que a descoberta não recrie o recurso.",
          "exclude": "O recurso será desativado, desvinculado do uso em tempo real e suprimido da descoberta. As relações seguras são mantidas para uma restauração com verificação de conflitos."
        },
        "previewDescription": "Revise a ação {{action}} para {{count}} recurso(s). O lote inteiro é aplicado ou nenhuma alteração é salva.",
        "previewDescription_one": "Revise a ação {{action}} para {{count}} recurso(s). O lote inteiro é aplicado ou nenhuma alteração é salva.",
        "description": "Gerencie os recursos gerais do RUBISE em um só lugar. Os recursos do Gerenciador ESPHome e do RF Bridge continuam nos próprios painéis.",
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "App Companion",
          "mobile_app": "App para celular",
          "ha_entity": "Entidade do Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag do Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Câmera"
        },
        "availability": {
          "unknown": "Status desconhecido",
          "runtime": "Execução",
          "available": "Disponível",
          "unavailable": "Indisponível"
        }
      },
      "dialogs": {
        "activeStates": "Estados ativos (separados por vírgula)",
        "activeStatesHelp": "Padrão: on",
        "addAlarmInput": "Adicionar entrada de alarme",
        "addCustomEvent": "Adicionar evento personalizado",
        "addCustomTarget": "Adicionar destino personalizado",
        "addEvent": "Adicionar evento",
        "addSensorSource": "Adicionar como origem de sensor",
        "addTarget": "Adicionar destino",
        "bind": "Vincular",
        "bindHeading": "Vincular — {{name}}",
        "createNewSensor": "Criar novo sensor",
        "customEventIntro": "Os eventos personalizados aparecem no construtor de ações das Receitas e são disparados pelo barramento de eventos do Home Assistant. Use-os quando quiser acionar suas próprias automações em vez de controlar dispositivos diretamente.",
        "customEventNameHelp": "Rótulo legível exibido no seletor de ações das Receitas",
        "customEventTypeHelp": "A string do tipo de evento do Home Assistant a disparar",
        "customEventTypes": "Tipos personalizados (separados por vírgula, opcional)",
        "customTargetEntityHelp": "O ID completo da entidade do dispositivo no Home Assistant",
        "customTargetNameHelp": "Por padrão, o nome amigável da entidade ou o ID da entidade",
        "displayNameHelp": "Por padrão, uma versão legível do nome do serviço",
        "displayNameOptional": "Nome de exibição (opcional)",
        "displayNamePickerHelp": "Exibido nos seletores de destino de notificação",
        "enableTargetNow": "Ativar agora como destino de notificação",
        "entityFound": "Encontrado: {{name}} — estado: {{state}}",
        "entityFoundName": "Encontrado: {{name}}",
        "entityId": "ID da entidade",
        "entityIdHelp": "ID completo da entidade do Home Assistant a usar como disparo de entrada do alarme",
        "entityLabel": "Entidade",
        "entityNotFound": "Não encontrado no Home Assistant — será salvo mesmo assim.",
        "eventType": "Tipo de evento",
        "eventTypeHelp": "O tipo de evento do Home Assistant a disparar quando este destino receber uma notificação",
        "eventTypesFilter": "Filtro de tipos de evento (opcional — se nenhum for selecionado, todos os eventos disparam)",
        "label": "Rótulo",
        "linkExistingSensor": "Vincular a um sensor existente",
        "missingEventType": "tipo de evento ausente",
        "notifyEntityHelp": "Selecione ou digite uma entidade notify do Home Assistant. Os destinos de push do navegador usam callbacks HTML5 quando disponíveis.",
        "notifyService": "Serviço notify",
        "notifyServiceHelp": "Use o nome do serviço notify do Home Assistant. O prefixo notify. é opcional.",
        "outputModes": {
          "notificationMirror": "Espelhar todas as notificações correspondentes",
          "routedTarget": "Destino com roteamento"
        },
        "payloadPresets": {
          "compact": "Compacto",
          "custom_fields": "Campos personalizados",
          "custom_payload": "Payload personalizado",
          "full_safe": "Completo e seguro",
          "standard": "Padrão"
        },
        "payloadProfiles": {
          "basicMessage": "Mensagem básica",
          "customData": "Dados personalizados",
          "mobileApp": "Compatibilidade com o App para celular",
          "titleMessage": "Título + mensagem"
        },
        "selectSensor": "Selecionar sensor",
        "sensorIdExtHelp": "Deve terminar com _ext para sensores vinculados a entidades",
        "sensorIdPatternHelp": "Deve corresponder a [a-z0-9_]+; recomenda-se terminar com _ext",
        "staticEventData": "JSON de dados estáticos do evento",
        "staticEventDataHelp": "Objeto opcional mesclado ao evento disparado do Home Assistant. Exemplo: {\"route\":\"security\"}",
        "targetExists": "Este destino já existe. Ao salvar, o nome e o estado ativado serão atualizados.",
        "targetSensor": "Sensor de destino"
      },
      "errors": {
        "eventTypeFormat": "O tipo de evento só pode conter letras, números e sublinhados",
        "alreadyRegistered": "Este destino já está registrado",
        "bindingFailed": "Falha ao vincular o sensor",
        "entityIdRequired": "O ID da entidade é obrigatório",
        "eventTypeRequired": "O tipo de evento é obrigatório",
        "lifecycleFailed": "Falha ao alterar o ciclo de vida do dispositivo de notificação",
        "notifyEntityRequired": "A entidade notify é obrigatória",
        "notifyServiceRequired": "O serviço notify é obrigatório",
        "selectExistingSensor": "Selecione um sensor existente",
        "sensorIdExists": "Já existe um sensor com este ID",
        "sensorIdFormat": "O ID do sensor deve corresponder a [a-z0-9_]+",
        "sensorIdRequired": "O ID do sensor é obrigatório",
        "sensorNameRequired": "O nome do sensor é obrigatório",
        "sensorNotFound": "Sensor não encontrado"
      }
    },
    "recipes": {
      "title": "Receitas",
      "alarmReactions": "Reações do alarme",
      "inputAdapters": "Adaptadores de entrada",
      "vacationSchedules": "Agendamentos de férias",
      "addAlarmAction": "Adicionar ação do alarme",
      "editAlarmAction": "Editar ação do alarme",
      "addSchedule": "Adicionar agendamento",
      "editSchedule": "Editar agendamento",
      "noAlarmActions": "Nenhuma ação do alarme configurada.",
      "noSchedules": "Nenhum agendamento configurado.",
      "noActions": "Nenhuma ação",
      "test": "Testar",
      "testing": "Testando...",
      "fired": "Disparado!",
      "vacation": {
        "title": "Agendamentos de férias",
        "haTime": "Hora do HA",
        "schedulerStatus": "Agendador",
        "schedulerActive": "ativo",
        "schedulerDisabled": "desativado",
        "registeredSchedules": "agendamentos registrados",
        "invalidSchedulesWarning": "{{count}} agendamentos inválidos não estão registrados.",
        "invalidSchedulesWarning_one": "{{count}} agendamento inválido não está registrado.",
        "addSchedule": "Adicionar agendamento de férias",
        "editSchedule": "Editar agendamento",
        "empty": {
          "title": "Ainda não há agendamentos de férias.",
          "description": "Crie um agendamento simples para ligar luzes ou interruptores enquanto você estiver fora."
        },
        "name": "Nome do agendamento",
        "enabled": "Ativado",
        "manualOn": "Ligado manualmente",
        "manualOnHelp": "Modo de férias manual para este agendamento. Não desativa a execução agendada.",
        "days": "Dias",
        "everyDay": "Todos os dias",
        "startTime": "Horário de início",
        "endTime": "Horário de término",
        "startAction": "Ação de início",
        "endActionHelp": "As ações de término só são executadas quando o agendamento tem uma ação de término explícita.",
        "test": "Testar",
        "nextRun": "Próxima",
        "nextRunNone": "Sem próxima execução",
        "lastRun": "Última",
        "neverRun": "Nunca executado",
        "lastResult": "Último resultado",
        "errors": {
          "scheduleFailed": "Falha no agendamento."
        },
        "validation": {
          "nameRequired": "O nome do agendamento é obrigatório",
          "daysRequired": "Selecione pelo menos um dia",
          "invalidTime": "Insira um horário válido",
          "actionRequired": "Escolha um destino de ação e um serviço"
        },
        "requireVacationMode": "Exigir o modo Férias",
        "requireVacationModeHelp": "Quando ativado, este agendamento só é executado enquanto o alarme está armado (férias).",
        "status": {
          "disabled": "Desativado",
          "invalid": "Inválido",
          "no_action": "Sem ação",
          "scheduled": "Agendado",
          "completed": "Concluído"
        },
        "scope": "Escopo",
        "manualSimulation": {
          "label": "Simulação manual de férias",
          "description": "Liga este agendamento imediatamente para simulação manual de presença ou para testes. Os horários agendados de início e término continuam funcionando normalmente.",
          "badge": "Simulação manual",
          "help": "Executa este agendamento de férias como se estivesse ativo agora. Útil para simulação de presença ou testes. Os horários agendados de início e término continuam funcionando normalmente.",
          "on": "Simulação manual ligada",
          "off": "Simulação manual desligada"
        },
        "onlyVacationMode": {
          "label": "Executar somente no modo Férias",
          "description": "Quando ativado, este agendamento só é executado enquanto o alarme está armado (férias). Desative se quiser que a mesma rotina de presença seja executada mesmo quando o modo Férias não está ativo.",
          "badge": "Somente no modo Férias"
        },
        "startActions": "Ações de início",
        "endActions": "Ações de término",
        "actionsHelp": "As ações de início são executadas no horário de início. As ações de término só são executadas quando há um horário de término configurado.",
        "endActionsHelp": "As ações de término são executadas no horário de término. Deixe vazio para o RUBISE derivar ações inversas seguras quando possível.",
        "enabledHelp": "Permite que este agendamento de férias seja executado no horário agendado.",
        "enabledBadge": "Ativado",
        "disabledBadge": "Desativado",
        "controls": "Controles",
        "scheduleControls": "Controles do agendamento",
        "scopeAndControl": "Escopo e controle",
        "browserTime": "Hora do navegador",
        "timezoneMismatch": "Os fusos horários são diferentes — os horários dos agendamentos são interpretados no horário do Home Assistant."
      },
      "manualOn": "Ligado manualmente",
      "fields": {
        "label": "Rótulo",
        "triggerWhenAlarmStateIs": "Disparar quando o estado do alarme for:",
        "offTime": "Desligar às",
        "activeDays": "Dias ativos",
        "onlyVacationMode": "Ativo somente no modo Férias",
        "manualOverrideActive": "Substituição manual ativa",
        "manualOverrideHelp": "Força as ações de ligar a serem disparadas imediatamente, independentemente do estado do alarme. Útil para testes.",
        "onTimeActions": "Ações do horário de ligar (o horário de desligar inverte turn_on -> turn_off automaticamente):",
        "triggerWhenSensorAlertFires": "Quando um Alerta de sensor for acionado:"
      },
      "description": "As Receitas executam ações simples quando o alarme muda de estado ou quando um horário agendado é atingido. Elas podem controlar luzes, interruptores, cenas, scripts ou emitir eventos de compatibilidade. As Receitas não substituem as automações do Home Assistant; oferecem atalhos comuns voltados ao alarme.",
      "tabs": {
        "alarmReactions": "Reações do alarme",
        "actionSchedules": "Agendamentos de ações",
        "vacationSchedules": "Agendamentos de férias",
        "alarmScheduler": "Agendador do alarme",
        "smartArmTriggers": "Gatilhos de armação inteligente",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Execute ações quando o alarme entrar em um estado selecionado, como disparado, armado (ausente) ou desarmado, ou quando uma regra de Alerta de sensor vinculada for acionada.",
        "actionSchedules": "Execute ações em um horário fixo. Se quiser, limite o agendamento a um modo de alarme.",
        "vacationSchedules": "Execute ações que simulam presença enquanto você estiver ausente ou enquanto o modo Férias estiver ativo.",
        "alarmScheduler": "Arme o alarme automaticamente em horários fixos. O desarme agendado é opcional e deve ser usado com cuidado.",
        "smartArmTriggers": "Deixe sensores selecionados solicitarem a armação pelo fluxo normal do alarme. A armação inteligente só pode armar; ela nunca desarma o alarme."
      },
      "actions": {
        "title": "Ações",
        "add": "Adicionar ação",
        "addReaction": "Adicionar reação",
        "deviceAction": "Ação de dispositivo",
        "deviceActionHelp": "Controle uma entidade conhecida do Home Assistant que o RUBISE consegue tratar diretamente, como uma luz, um interruptor, uma cena, um script ou um auxiliar.",
        "customEvent": "Evento personalizado",
        "customEventHelp": "O Evento personalizado dispara um evento do Home Assistant para compatibilidade com automações ou integrações que não são controladas diretamente pelo RUBISE.",
        "editorHelp": "Escolha um destino registrado, quando houver. Use o ID manual da entidade apenas quando o destino não estiver na lista.",
        "eventType": "Tipo de evento",
        "eventData": "JSON dos dados do evento",
        "eventDataHelp": "Use JSON válido. Use {} se não precisar de dados.",
        "customEvents": "Eventos personalizados",
        "noTargets": "Nenhum destino registrado ainda. Abra Dispositivos e registre um destino, ou digite um ID de entidade manualmente.",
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
          "device": "Controle uma entidade conhecida do Home Assistant que o RUBISE consegue tratar diretamente, como uma luz, um interruptor, uma cena, um script ou um auxiliar.",
          "homeAssistantService": "Chame um serviço do Home Assistant, como light.turn_on, switch.turn_off ou script.turn_on.",
          "sceneScript": "Ative uma cena ou execute um script.",
          "customEvent": "Dispare um evento do Home Assistant para compatibilidade com outras automações ou integrações.",
          "eventData": "Os dados do evento devem ser um JSON válido. Use {} se não precisar de dados.",
          "serviceData": "Dados opcionais do serviço do Home Assistant em JSON. Use {} se não precisar de dados."
        },
        "editor": {
          "type": "Tipo de ação",
          "chooseRegisteredTarget": "Escolher destino registrado",
          "manualEntityHelp": "Use isto apenas quando o destino não estiver na lista.",
          "noTargets": "Nenhum destino registrado encontrado. Digite manualmente um ID de entidade do Home Assistant.",
          "serviceName": "Nome do serviço",
          "serviceData": "JSON dos dados do serviço",
          "addSuccessAction": "Adicionar ação de sucesso",
          "addReactionAction": "Adicionar ação de reação",
          "addScheduledAction": "Adicionar ação agendada",
          "addStartAction": "Adicionar ação de início",
          "addEndAction": "Adicionar ação de término",
          "target": "Destino",
          "manualEntityId": "ID manual da entidade",
          "remove": "Remover ação"
        },
        "validation": {
          "invalidJson": "Os dados do evento devem ser um JSON válido. Use {} se não precisar de dados."
        },
        "compatibilityAcknowledge": "Entendo que esta ação de compatibilidade pode operar a entidade selecionada do Home Assistant.",
        "compatibilityWarning": "As chamadas de serviço manuais avançadas ignoram o editor de ações registradas. O RUBISE ainda valida o domínio, o serviço, a entidade e os dados no momento da execução.",
        "devicesGroup": "Dispositivos",
        "eventOptionPrefix": "[Evento] {{name}}"
      },
      "dialogs": {
        "addReaction": "Adicionar reação do alarme",
        "editReaction": "Editar reação do alarme",
        "reactionSubtitle": "Envie uma ação do Home Assistant quando ocorrerem os estados de alarme selecionados ou quando um Alerta de sensor vinculado for acionado.",
        "triggerHelp": "Escolha quais estados do alarme executarão esta reação. Exemplo: Disparado acende as luzes quando o alarme dispara.",
        "actionScheduleSubtitle": "Execute ações em um horário fixo. Se quiser, limite o agendamento a um modo de alarme.",
        "vacationSubtitle": "Execute ações que simulam presença enquanto você estiver ausente ou enquanto o modo Férias estiver ativo.",
        "alarmScheduleSubtitle": "Solicite a armação ou, opcionalmente, o desarme do alarme pelo fluxo existente do alarme.",
        "overnightHelp": "Faixas que atravessam a noite são aceitas. Por exemplo, das 22:00 às 06:00 começa no dia selecionado e continua na manhã seguinte.",
        "sensorAlertTriggerHelp": "Escolha as regras de Alerta de sensor que executam esta reação quando forem acionadas, mesmo que nenhum celular receba o alerta. Use estados do alarme, regras de Alerta de sensor ou ambos.",
        "noSensorAlertRules": "Ainda não há regras de Alerta de sensor. Adicione uma na aba Alertas de sensores."
      },
      "validation": {
        "nameRequired": "O nome é obrigatório",
        "daysRequired": "Selecione pelo menos um dia",
        "invalidTime": "Insira um horário válido",
        "invalidJson": "Os dados do evento devem ser um JSON válido. Use {} se não precisar de dados.",
        "triggerRequired": "Selecione pelo menos um estado do alarme ou uma regra de Alerta de sensor"
      },
      "modeFilters": {
        "always": "Sempre",
        "disarmed": "Somente quando desarmado",
        "armedHome": "Somente quando armado (em casa)",
        "armedAway": "Somente quando armado (ausente)",
        "armedNight": "Somente quando armado (noite)",
        "armedVacation": "Somente quando armado (férias)",
        "armedCustomBypass": "Somente quando armado (bypass personalizado)"
      },
      "actionSchedules": {
        "add": "Adicionar agendamento de ações",
        "edit": "Editar agendamento de ações",
        "modeFilter": "Limite de modo do alarme",
        "empty": {
          "title": "Ainda não há agendamentos de ações.",
          "description": "Adicione um agendamento para executar ações simples do Home Assistant em um horário fixo."
        },
        "startActions": "Ações de início",
        "endActions": "Ações de término",
        "regenerateEndActions": "Gerar novamente as ações de término",
        "regenerateConfirm": "Substituir as ações de término atuais por inversas seguras derivadas das ações de início?",
        "endActionsHelp": "As ações de término são executadas no horário de término, na ordem exibida. Elas são guardadas separadamente da fase de início."
      },
      "scheduler": {
        "add": "Adicionar agendamento do alarme",
        "edit": "Editar agendamento do alarme",
        "alarmAction": "Ação do alarme",
        "time": "Horário",
        "timezone": "Fuso horário",
        "allowDisarm": "Permitir que este agendamento desarme o alarme",
        "allowDisarmHelp": "O desarme agendado pode reduzir a segurança. Ative-o apenas para rotinas de confiança.",
        "disarmWarning": "O desarme agendado pode reduzir a segurança. Use apenas para rotinas de confiança.",
        "disarmBadge": "Desarme agendado",
        "successActions": "Ações após o sucesso",
        "successActionsHelp": "Ações opcionais a executar somente depois que a ação agendada do alarme for bem-sucedida.",
        "empty": {
          "title": "Ainda não há agendamentos do alarme.",
          "description": "Adicione um agendamento para armar o alarme automaticamente."
        },
        "actions": {
          "armHome": "Armar (em casa)",
          "armAway": "Armar (ausente)",
          "armNight": "Armar (noite)",
          "armVacation": "Armar (férias)",
          "armCustomBypass": "Armar (bypass personalizado)",
          "disarm": "Desarmar"
        },
        "pinPolicies": {
          "backend": "Usar as configurações do alarme",
          "always": "Sempre exigir PIN",
          "never": "Sem PIN, somente se o backend permitir"
        },
        "validation": {
          "disarmRequiresConfirmation": "Ative a confirmação de desarme agendado antes de salvar um agendamento de desarme."
        },
        "approved": "Aprovado",
        "approvalRequired": "Aprovação necessária",
        "reviewApprove": "Revisar e aprovar",
        "approvalConfirm": "Aprovar este agendamento exato? Alterações posteriores na ação, no horário, na recorrência ou nas ações de sucesso revogarão a aprovação. O horário segue o Home Assistant automaticamente.",
        "scopedApprovalHelp": "Salvar alterações revoga qualquer aprovação anterior. Um administrador precisa revisar e aprovar esta definição exata de ação, horário, recorrência e ações de sucesso antes que ela possa ser ativada. O horário do agendamento segue o Home Assistant automaticamente."
      },
      "reactions": {
        "add": "Adicionar reação",
        "edit": "Editar reação",
        "sensorAlertBadge": "Alerta de sensor: {{name}}",
        "ruleRemoved": "Regra removida"
      },
      "schedules": {
        "addActionSchedule": "Adicionar agendamento de ações",
        "addVacationSchedule": "Adicionar agendamento de férias"
      },
      "smartArm": {
        "add": "Adicionar gatilho de armação inteligente",
        "enableFeature": "Ativar os gatilhos de armação inteligente",
        "globalStatus": "Armação inteligente",
        "enabled": "Ativada",
        "disabled": "Desativada",
        "invalid": "Inválida",
        "rulesConfigured": "regras configuradas",
        "conditions": "Condições",
        "cooldown": "Intervalo de {{seconds}} s",
        "oncePerWindow": "Uma vez por janela de agendamento",
        "delay": "atraso pendente",
        "lastResult": "Último resultado",
        "lastOk": "Pronto para armar",
        "test": "Testar",
        "testWouldRun": "O teste solicitaria a armação",
        "testWouldNotRun": "O teste não seria executado",
        "sourceUnknown": "Origem desconhecida",
        "safetyNote": "Os gatilhos de armação inteligente apenas solicitam a armação pelo fluxo existente do alarme. Eles não podem desarmar, ignorar as regras de PIN nem alterar diretamente o estado do alarme.",
        "armOnlyWarning": "A armação inteligente só arma. Use o Agendador do alarme para o desarme por horário e mantenha o desarme como opção a ser ativada por lá.",
        "empty": {
          "title": "Ainda não há gatilhos de armação inteligente.",
          "description": "Adicione um gatilho para que um sensor confiável solicite a armação quando as condições certas forem atendidas."
        },
        "pending": {
          "title": "Armação inteligente pendente",
          "runsAt": "executa às",
          "cancel": "Cancelar armação pendente"
        },
        "dialog": {
          "add": "Adicionar gatilho de armação inteligente",
          "edit": "Editar gatilho de armação inteligente",
          "subtitle": "Escolha um sensor, um gatilho, uma ação de armar, um agendamento e as proteções. Este recurso só solicita a armação."
        },
        "templates": {
          "title": "Modelos iniciais",
          "leave_house": {
            "title": "Sair de casa",
            "description": "Use uma saída final, um portão ou uma porta externa para solicitar Armar (ausente)."
          },
          "bedtime": {
            "title": "Hora de dormir",
            "description": "Use um sensor de corredor ou de quarto para solicitar Armar (noite) durante a noite."
          },
          "manual_sensor": {
            "title": "Sensor personalizado",
            "description": "Comece com uma solicitação simples de armação baseada em sensor."
          },
          "area_protection": {
            "title": "Proteção de área",
            "description": "Use um sensor de área para solicitar a armação de um modo escolhido após um atraso pendente."
          }
        },
        "sections": {
          "source": "Origem",
          "trigger": "Gatilho",
          "action": "Solicitação de armação",
          "schedule": "Agendamento",
          "conditions": "Proteções"
        },
        "fields": {
          "name": "Nome do gatilho",
          "enabledHelp": "Os gatilhos de armação inteligente desativados continuam salvos, mas não solicitam a armação.",
          "manualEntity": "ID manual da entidade do Home Assistant",
          "durationSeconds": "Duração em segundos",
          "windowSeconds": "Janela de fechamento em segundos",
          "delaySeconds": "Atraso pendente em segundos",
          "pinPolicy": "Política de PIN",
          "allowCancel": "Permitir cancelamento durante o atraso pendente",
          "allowCancelHelp": "Se o sensor voltar ao estado anterior durante o atraso, a armação pendente é cancelada. Isso não vale para “Fica ativo” e “Abre”, porque botões e sensores de movimento voltam ao repouso sozinhos.",
          "from": "De",
          "to": "Até",
          "timezone": "Fuso horário",
          "blockTriggered": "Bloquear enquanto o alarme estiver disparado",
          "blockTriggeredHelp": "Evita iniciar uma nova solicitação de armação durante um alarme ativo.",
          "blockPending": "Bloquear enquanto o alarme estiver pendente",
          "blockPendingHelp": "Evita empilhar solicitações de armação inteligente sobre o atraso de entrada ou de saída.",
          "blockSos": "Bloquear durante SOS / Coação",
          "blockSosHelp": "Os incidentes de emergência impedem solicitações automáticas de armação.",
          "cooldownSeconds": "Intervalo em segundos",
          "disarmBlockSeconds": "Espera após um desarme (segundos)",
          "disarmBlockHelp": "O sensor não pode armar tão pouco tempo após um desarme, para que chegar em casa não arme o alarme de novo. 0 desativa isso.",
          "oncePerWindow": "Uma vez por janela de agendamento",
          "oncePerWindowHelp": "Impede que o mesmo gatilho arme repetidamente durante uma janela agendada."
        },
        "sources": {
          "choose": "Escolher a origem do sensor",
          "managed": "Sensores gerenciados",
          "rfBridge": "Sensores do RF Bridge",
          "binarySensors": "Sensores binários do Home Assistant",
          "sensor": "Sensor gerenciado",
          "rf_bridge_sensor": "Sensor do RF Bridge",
          "ha_binary_sensor": "Sensor binário do Home Assistant",
          "service": "Origem de serviço"
        },
        "sourceHelp": "Use sensores confiáveis que representem presença ou saída intencional. As origens da armação inteligente não devem ser sensores que oscilam com frequência ou disparam por acidente.",
        "triggers": {
          "becomesActive": "Fica ativo",
          "becomesInactive": "Fica inativo",
          "opens": "Abre",
          "closes": "Fecha",
          "activeFor": "Ativo por",
          "inactiveFor": "Inativo por",
          "opensThenCloses": "Abre e depois fecha"
        },
        "triggerHelp": "Escolha a transição do sensor que deve solicitar a armação. Os gatilhos de duração aguardam antes de avaliar as condições.",
        "pinPolicies": {
          "useAlarmSettings": "Usar as configurações do alarme",
          "neverRequirePin": "Sem PIN, somente se o backend permitir",
          "requireConfirmation": "Exigir confirmação"
        },
        "schedule": {
          "always": "Sempre ativo",
          "scheduled": "Agendado",
          "disabled": "Desativado"
        },
        "scheduleHelp": {
          "always": "Este gatilho pode solicitar a armação a qualquer momento.",
          "scheduled": "Este gatilho só solicita a armação na janela de horário selecionada. Faixas que atravessam a noite são aceitas.",
          "disabled": "O gatilho fica salvo, mas não solicita a armação até ser reativado."
        },
        "validation": {
          "sourceRequired": "Selecione um sensor de origem ou digite uma entidade de sensor binário do Home Assistant."
        },
        "blockReasons": {
          "none": "Nenhum motivo de bloqueio",
          "disabled": "Desativado",
          "global_disabled": "Armação inteligente desativada",
          "validation_failed": "Falha na validação",
          "schedule_disabled": "Agendamento desativado",
          "outside_schedule": "Fora do agendamento",
          "alarm_state_not_allowed": "Estado do alarme não permitido",
          "alarm_triggered": "O alarme está disparado",
          "alarm_pending": "O alarme está pendente",
          "sos_active": "SOS / Coação ativo",
          "pending_exists": "Outra solicitação de armação inteligente está pendente",
          "cooldown_active": "Intervalo ativo",
          "already_ran_this_window": "Já executado nesta janela de agendamento",
          "clear_zone_active": "Uma zona que deve estar em repouso está ativa",
          "clear_sensor_active": "Um sensor que deve estar em repouso está ativo",
          "required_entity_inactive": "Uma entidade necessária está inativa",
          "required_entity_active": "Uma entidade que deve estar inativa está ativa",
          "no_motion_window": "Condição de ausência de movimento não atendida",
          "presence_home": "A condição de presença indica que há alguém em casa",
          "presence_away": "A condição de presença indica que todos estão ausentes",
          "requires_confirmation": "Confirmação necessária",
          "pending_expired": "O atraso terminou enquanto o Home Assistant estava desligado",
          "confirmation_not_sent": "Não foi possível pedir confirmação a nenhum celular",
          "dependency_suspended": "Em pausa: um sensor usado foi desativado ou removido",
          "no_matching_rule": "Nenhuma regra correspondente",
          "source_inactive": "A origem está inativa",
          "rule_not_found": "Regra não encontrada",
          "disarm_not_supported": "A armação inteligente não pode desarmar",
          "invalid_alarm_action": "Ação de armar inválida",
          "source_required": "Origem necessária",
          "invalid_schedule": "Agendamento inválido",
          "days_required": "Selecione pelo menos um dia",
          "allowed": "Permitido",
          "feature_disabled": "Armação inteligente desativada",
          "rule_disabled": "Regra desativada",
          "schedule_inactive": "Fora do agendamento",
          "pending_rule_exists": "Outra solicitação de armação inteligente está pendente",
          "already_fired_this_window": "Já executado nesta janela de agendamento",
          "zone_not_clear": "Uma zona que deve estar em repouso está ativa",
          "sensor_not_clear": "Um sensor que deve estar em repouso está ativo",
          "entity_condition_failed": "Condição da entidade não atendida",
          "motion_recently_detected": "Condição de movimento recente não atendida",
          "manual_disarm_block": "Bloqueado após desarme manual",
          "unknown_source": "Origem desconhecida",
          "trigger_not_matched": "Condição do gatilho não atendida",
          "waiting_for_close": "Aguardando o evento de fechamento",
          "location_profile_disabled": "Perfil de saída do celular desativado",
          "location_safety_ack_required": "Confirmação de segurança necessária",
          "location_entity_required": "Entidade de presença necessária",
          "location_invalid_entity": "Entidade de presença inválida",
          "location_state_unsafe": "O estado de presença é desconhecido ou indisponível",
          "location_not_home_before_departure": "A entidade não estava em casa antes da saída",
          "location_not_away": "A entidade não está fora de casa",
          "location_not_everyone_away": "Nem todos os selecionados estão ausentes",
          "location_stale": "A atualização de presença é muito antiga",
          "location_condition_failed": "Há uma condição de não armar ativa",
          "location_episode_active": "Já há um episódio de saída pendente",
          "location_episode_completed": "Este episódio de saída já foi executado",
          "location_alarm_not_disarmed": "O alarme não está desarmado",
          "household_home": "Há alguém em casa",
          "household_unavailable": "A presença da residência está indisponível",
          "household_unknown": "A localização de um membro da residência é desconhecida",
          "user_absent": "A pessoa está marcada como ausente"
        }
      },
      "locationAware": {
        "title": "Armação por saída do celular",
        "description": "Arme o alarme opcionalmente quando as entidades de presença selecionadas do Home Assistant saírem de casa. Usa apenas a zona Casa do Home Assistant.",
        "globalEnabled": "Ativar a armação por saída do celular",
        "add": "Adicionar perfil de armação por celular",
        "minutes": "min de tolerância",
        "episode": "Episódio",
        "resetEpisode": "Redefinir episódio",
        "testWouldArm": "O teste solicitaria a armação",
        "testWouldNotArm": "O teste não armaria",
        "testArmAccepted": "Armação de teste aceita",
        "testArmFailed": "Falha na armação de teste",
        "safetyNote": "A armação por saída do celular é opcional e conservadora. Ela nunca desarma, só guarda localizações de GPS se essa opção estiver ativada e confirma que o alarme ainda está desarmado antes de solicitar a armação.",
        "armOnlyWarning": "Este recurso só pode armar. Ele nunca desarma o alarme e nunca ignora o fluxo normal do alarme.",
        "policyHelp": "Pessoa específica monitora uma pessoa selecionada. Qualquer selecionada monitora a primeira entidade selecionada que sair de casa. Todas as selecionadas aguarda até que todas as entidades selecionadas estejam ausentes.",
        "noPresenceEntities": "Nenhuma entidade person ou device_tracker foi encontrada. Crie primeiro uma pessoa ou um rastreador de dispositivo no Home Assistant.",
        "safetyAckText": "Revise isto com atenção antes de ativar. Estados de localização desconhecidos ou indisponíveis falham de forma segura, e celulares que já estavam fora após uma reinicialização não armam até voltarem para casa e saírem de novo.",
        "empty": {
          "title": "Ainda não há perfis de saída do celular.",
          "description": "Adicione um perfil para solicitar a armação depois que um celular ou uma pessoa selecionada sair de casa."
        },
        "dialog": {
          "add": "Adicionar armação por saída do celular",
          "edit": "Editar armação por saída do celular",
          "subtitle": "Use entidades person ou device_tracker do Home Assistant para solicitar a armação após a saída. Os valores de localização não são guardados pelo RUBISE."
        },
        "sections": {
          "departure": "Gatilho de saída",
          "armRequest": "Solicitação de armação",
          "conditions": "Não armar quando",
          "notificationRouting": "Roteamento de notificações"
        },
        "fields": {
          "name": "Nome do perfil",
          "enabledHelp": "Os perfis desativados continuam salvos, mas não solicitam a armação.",
          "triggerPolicy": "Política de gatilho",
          "entities": "Entidades de presença",
          "primaryEntity": "Pessoa específica",
          "graceMinutes": "Minutos do período de tolerância",
          "recentUpdateHours": "Janela de atualização recente em horas",
          "requireRecentUpdate": "Exigir atualização de presença recente",
          "requireRecentUpdateHelp": "Bloqueia a armação se as entidades de presença selecionadas não foram atualizadas recentemente.",
          "requireConfirmedLocation": "Aguardar uma localização confirmada antes de armar",
          "requireConfirmedLocationHelp": "Quando desativado, o RUBISE arma ao fim da contagem regressiva, mesmo que este celular não consiga enviar uma localização nova. Um relato de que está em casa ainda cancela a armação.",
          "manualDisarmSuppression": "Suprimir após desarme manual",
          "manualDisarmSuppressionHelp": "Depois que este perfil armar, ele não armará de novo até que a entidade de saída volte para casa e saia novamente.",
          "safetyAcknowledged": "Entendo que isto pode armar o alarme quando os celulares selecionados saírem de casa.",
          "graceRadiusEnabled": "Mostrar margem de diagnóstico no mapa",
          "graceRadiusDistance": "Margem exibida no mapa",
          "graceRadiusUnit": "Unidade",
          "graceRadiusHelp": "Apenas auxílio visual. O estado do Home Assistant continua decidindo Em casa ou Ausente; esta margem nunca autoriza a armação.",
          "behavior": "Após o período de tolerância da saída",
          "targetArmMode": "Modo de armação de destino",
          "quickArmDevice": "Dispositivo de notificação da Armação rápida",
          "chooseNotificationDevice": "Escolher dispositivo de notificação",
          "quickArmDeviceHelp": "O aviso de saída é enviado apenas a este dispositivo de notificação configurado.",
          "quickArmAuthentication": "Autenticação da Armação rápida",
          "assignedUser": "Usuário do RUBISE atribuído",
          "chooseUser": "Escolher usuário",
          "assignedUserHelp": "Obrigatório para a Armação rápida sem PIN, para que as permissões possam ser verificadas sem adivinhação.",
          "blockedResultRoute": "Notificar quando a solicitação de armação for bloqueada",
          "primaryNotificationTarget": "Destino de notificação principal",
          "notificationGroups": "Grupos de notificação"
        },
        "policies": {
          "specificPerson": "Uma pessoa específica sai",
          "anySelected": "Qualquer pessoa selecionada sai",
          "everyoneSelected": "Todas as pessoas selecionadas estão ausentes"
        },
        "conditions": {
          "help": "Estas proteções opcionais são independentes do gatilho de saída. Se uma condição não puder ser avaliada, o perfil não arma.",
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
          "primaryRequired": "Escolha a pessoa específica a monitorar.",
          "safetyAckRequired": "Confirme o aviso de segurança antes de ativar este perfil.",
          "quickArmDeviceRequired": "Escolha o dispositivo de notificação que deve receber o aviso de Armação rápida.",
          "quickArmUserRequired": "Escolha o usuário do RUBISE para a Armação rápida sem PIN.",
          "quickArmNoPinAckRequired": "Confirme o aviso da Armação rápida sem PIN antes de salvar.",
          "notificationTargetRequired": "Escolha pelo menos um dispositivo ou grupo de notificação para este perfil de saída."
        },
        "setupAndTest": "Configurar e testar",
        "setupPrimary": "Configurar a armação por saída do celular",
        "onboardingAction": "Adicionar perfil",
        "viewSetupSteps": "Ver etapas de configuração",
        "status": {
          "noProfiles": "Desativada - sem perfis",
          "paused": "Pausada",
          "monitoring": "Monitorando {count} perfis"
        },
        "master": {
          "title": "Automação de saída do celular",
          "description": "Quando desativada, todos os perfis de saída do celular ficam pausados. Os controles manuais do alarme e as configurações salvas dos perfis não mudam."
        },
        "readiness": {
          "ready": "Pronto",
          "paused": "Pausado",
          "needs_home_zone": "Requer atenção",
          "needs_presence_entity": "Requer atenção",
          "entity_unavailable": "Requer atenção",
          "presence_stale": "Requer atenção",
          "coordinates_unavailable": "Marcador de mapa indisponível",
          "invalid_profile": "Requer atenção",
          "condition_error": "Bloqueado",
          "blocked": "Bloqueado",
          "waiting_for_departure": "Aguardando a saída",
          "grace_active": "Período de tolerância",
          "already_armed": "Ignorado",
          "suppressed": "Suprimido",
          "needs_notification_target": "Requer destino de notificação"
        },
        "readinessDescriptions": {
          "ready": "O perfil tem as informações necessárias para um episódio de saída seguro.",
          "feature_disabled": "A automação de saída do celular ou a armação inteligente está pausada.",
          "location_profile_disabled": "Este perfil está salvo, mas desativado.",
          "needs_home_zone": "A localização ou o raio da zona Casa do Home Assistant não está disponível.",
          "needs_presence_entity": "Escolha uma entidade person ou device_tracker válida.",
          "entity_unavailable": "A entidade de presença selecionada é desconhecida ou está indisponível.",
          "presence_stale": "O celular ou a pessoa selecionada não enviou uma atualização recente.",
          "coordinates_unavailable": "Este rastreador informa apenas o estado da zona. A armação por saída ainda pode funcionar, mas o marcador não pode ser exibido.",
          "invalid_profile": "O perfil tem configurações ausentes ou inválidas.",
          "condition_error": "Não foi possível avaliar uma condição de Não armar.",
          "location_condition_failed": "Uma condição de Não armar está ativa.",
          "already_armed": "O alarme não está desarmado, então nenhuma solicitação automática de armação será feita.",
          "waiting_for_departure": "O perfil está aguardando uma transição real de Em casa para Ausente.",
          "already_away_no_episode": "A entidade selecionada já está ausente. Volte para casa e saia de novo para iniciar um novo episódio de saída.",
          "grace_active": "Uma saída foi detectada e o período de tolerância está em andamento.",
          "suppressed": "A proteção contra desarme manual está suprimindo outra solicitação automática de armação para esta saída.",
          "allowed": "As verificações atuais foram aprovadas.",
          "location_not_away": "A entidade selecionada não está fora de casa.",
          "location_not_everyone_away": "Nem todos os selecionados estão ausentes ainda.",
          "location_stale": "Os dados de presença são muito antigos.",
          "location_alarm_not_disarmed": "O alarme não está desarmado.",
          "paused_alarm_not_disarmed": "A atualização de localização está pausada porque o alarme não está desarmado. As verificações são retomadas quando o alarme for desarmado.",
          "location_grace_radius_unavailable": "A prévia da margem do mapa precisa das coordenadas ao vivo do rastreador selecionado.",
          "location_within_grace_radius": "O rastreador selecionado está visualmente dentro da zona Casa mais a margem de diagnóstico do mapa.",
          "quick_arm_device_required": "Escolha o dispositivo de notificação que deve receber o aviso de Armação rápida.",
          "quick_arm_user_required": "Escolha o usuário do RUBISE autorizado por este perfil de Armação rápida sem PIN.",
          "quick_arm_no_pin_ack_required": "Confirme o aviso da Armação rápida sem PIN antes de ativar este perfil.",
          "quick_arm_prompt_failed": "O RUBISE não conseguiu enviar o aviso de Armação rápida.",
          "monitor_only": "Este perfil registra o resultado da saída, mas não arma nem envia um aviso de ação.",
          "stale_departure_episode": "Esta ação de Armação rápida não corresponde mais ao episódio de saída atual.",
          "notification_target_required": "Escolha pelo menos um dispositivo ou grupo de notificação antes de ativar este perfil.",
          "notification_target_unavailable": "O destino de notificação de saída configurado não tem nenhum dispositivo ativado.",
          "diagnostic_map_margin_only": "A margem exibida é apenas visual. O estado Em casa/Ausente do Home Assistant continua sendo a referência.",
          "stale_home_verification_disabled": "A verificação de Em casa desatualizado está desativada para este perfil.",
          "fresh_home": "O celular ou a pessoa selecionada está em casa e a atualização ainda é recente.",
          "stale_home": "O celular ou a pessoa selecionada ainda está em casa, mas não foi atualizado recentemente.",
          "no_companion_refresh_target": "Nenhum dispositivo de notificação compatível do App Companion está configurado para este perfil.",
          "multiple_companion_refresh_targets": "Foi encontrado mais de um destino compatível do App Companion. Escolha um destino de notificação.",
          "stale_home_no_refresh_target": "A atualização de Em casa está desatualizada, mas o RUBISE não tem nenhum dispositivo compatível do App Companion para pedir uma atualização nova.",
          "location_refresh_pending": "Uma solicitação de atualização de localização já está aguardando resposta.",
          "location_refresh_cooldown": "Uma atualização de localização foi solicitada há pouco. O RUBISE está aguardando antes de pedir de novo.",
          "location_refresh_no_timely_response": "O Home Assistant aceitou o comando de atualização, mas nenhuma atualização do rastreador foi observada na janela de resposta em tempo hábil.",
          "location_refresh_command_received_no_tracker_yet": "O celular parece ter recebido o comando de atualização, mas o Home Assistant ainda não recebeu uma atualização nova do rastreador.",
          "location_refresh_phone_ack_no_tracker_update": "O celular parece ter recebido o comando de atualização, mas o Home Assistant não recebeu uma atualização nova do rastreador antes de a janela de resposta tardia expirar.",
          "location_refresh_no_phone_ack": "O RUBISE não conseguiu confirmar que o celular recebeu o comando de atualização de localização, e nenhuma atualização nova do rastreador foi observada.",
          "location_refresh_no_response": "Nenhuma atualização nova de localização do Home Assistant foi observada antes de a janela de resposta tardia expirar.",
          "location_refresh_no_response_final": "Nenhuma atualização do rastreador foi observada antes de a janela de resposta tardia expirar.",
          "location_refresh_request_failed": "O Home Assistant rejeitou a solicitação de atualização de localização do Companion.",
          "tracker_updated_after_refresh": "O Home Assistant atualizou este rastreador após a solicitação de atualização.",
          "tracker_updated_still_home": "O rastreador foi atualizado após a solicitação de atualização e continua em casa.",
          "tracker_updated_away": "O rastreador foi atualizado após a solicitação de atualização e está ausente. Uma mudança normal de estado de Em casa para Ausente continua sendo necessária para armar.",
          "tracker_updated_unavailable": "O rastreador foi atualizado após a solicitação de atualização, mas está desconhecido ou indisponível.",
          "home_update_not_stale": "A atualização de Em casa selecionada não é antiga o bastante para pedir a verificação de Em casa desatualizado.",
          "not_home": "O celular ou a pessoa selecionada não está em casa no momento.",
          "companion_location_refresh_unavailable": "O adaptador de atualização de localização do Companion está indisponível.",
          "last_update_trigger_push_notification": "O App Companion informou um gatilho de atualização de localização por notificação push.",
          "last_update_trigger_observed": "O sensor de último gatilho de atualização do App Companion mudou após a solicitação de atualização.",
          "user_absent": "Pausado enquanto esta pessoa estiver marcada como ausente. Retoma sozinho quando a ausência terminar."
        },
        "map": {
          "title": "Prévia da zona Casa",
          "currentHomeZone": "Zona Casa atual",
          "radius": "Raio: {radius} m",
          "homeZoneNeedsAttention": "A zona Casa requer atenção. O RUBISE não pode usar com segurança a armação por saída do celular até que o Home Assistant tenha uma localização e um raio válidos para a zona Casa.",
          "liveLocationNote": "As localizações ao vivo são exibidas apenas nesta prévia de configuração e não são guardadas pelo RUBISE.",
          "coordinatesUnavailable": "Coordenadas indisponíveis. Este rastreador informa apenas o estado da zona no momento.",
          "coordinatesUnavailableShort": "Marcador de mapa indisponível: este rastreador informa apenas o estado da zona.",
          "lastUpdated": "Última atualização",
          "updatedSeconds": "Atualizado há {seconds} s",
          "accuracy": "Precisão +/- {meters} m",
          "diagnosticOnly": "O mapa é apenas para diagnóstico; o estado da entidade no Home Assistant continua sendo a referência para a automação.",
          "markerAvailable": "Prévia do mapa disponível",
          "noSelectedTrackers": "Nenhum rastreador selecionado ainda."
        },
        "test": {
          "safeReadiness": "Executar teste seguro de prontidão",
          "simulateDeparture": "Simular saída",
          "noAlarmActionPerformed": "Nenhuma ação do alarme foi executada.",
          "wouldRequest": "O teste solicitaria a armação",
          "wouldNotRequest": "O teste não armaria",
          "simulationComplete": "Simulação concluída",
          "simulationWouldArm": "O RUBISE solicitaria {action}"
        },
        "setup": {
          "title": "Configurar a armação por saída do celular",
          "subtitle": "O RUBISE usa a zona Casa e as entidades de presença do Home Assistant. Não usa um provedor de mapas externo e nunca desarma automaticamente.",
          "homeBoundary": "1. O limite da sua casa",
          "homeBoundaryIntro": "O RUBISE não cria um limite de mapa próprio. Ele usa o centro e o raio da zona Casa do Home Assistant e depois monitora a pessoa ou o celular configurado para uma mudança de Em casa para Ausente.",
          "openZoneSettings": "Abrir as configurações de zonas do Home Assistant",
          "zoneSteps": {
            "openSettings": "Abra as Configurações do Home Assistant.",
            "openZones": "Abra Áreas, etiquetas e zonas.",
            "selectHome": "Selecione a zona Casa.",
            "adjust": "Edite a posição no mapa, as coordenadas de GPS ou o raio, se necessário.",
            "save": "Salve, volte ao RUBISE e atualize esta lista de verificação."
          },
          "phoneTracking": "2. Configurar o rastreamento de localização do celular",
          "phoneTrackingIntro": "Para uma detecção de saída confiável, o Home Assistant precisa receber atualizações de localização em segundo plano do celular.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Instale o App Companion do Home Assistant e faça login.",
          "iphoneAlways": "Nas Configurações do iOS, permita o Acesso à localização: Sempre.",
          "iphonePrecise": "Mantenha a Localização precisa ativada.",
          "androidTitle": "Android",
          "androidInstall": "Instale o App Companion do Home Assistant e faça login.",
          "androidAlways": "Permita a localização o tempo todo e mantenha os serviços de localização ativados.",
          "androidBackground": "Ative a Localização em segundo plano e o Rastreamento baseado em zona no App Companion.",
          "confirmTracker": "Confirme que o celular aparece no Home Assistant.",
          "mapPrivacy": "A armação por saída pode usar o estado de zona Em casa/Ausente. As coordenadas exatas só são necessárias para o marcador do mapa ao vivo na configuração.",
          "personSetup": "3. Criar ou verificar uma Pessoa do Home Assistant",
          "personIntro": "Uma Pessoa do Home Assistant é recomendada quando um membro da residência tem mais de um rastreador. Para o comportamento direto de saída do celular, você também pode selecionar um device_tracker específico.",
          "openPeopleSettings": "Abrir as configurações de Pessoas do Home Assistant",
          "personCaution": "Atenção: se uma Pessoa inclui um rastreador estacionário, como presença por Wi-Fi ou roteador, o Home Assistant pode manter essa Pessoa em casa por mais tempo do que o rastreador GPS do celular.",
          "createProfile": "4. Escolher quando o RUBISE deve solicitar a armação",
          "createProfileIntro": "Escolha o estilo de gatilho que combina com a rotina da sua residência.",
          "specificExample": "A pessoa selecionada sai de casa, o período de tolerância termina e então o RUBISE solicita Armar (ausente). Os outros membros da residência não bloqueiam isso, a menos que sejam adicionados como condições de Não armar.",
          "anyExample": "A primeira pessoa ou o primeiro celular selecionado que sair de casa pode iniciar o perfil.",
          "everyoneExample": "O RUBISE espera até que todos os selecionados estejam ausentes antes de iniciar o período de tolerância.",
          "anyWarning": "Qualquer pessoa selecionada pode armar enquanto outra ainda está em casa. Use com cuidado.",
          "safetyBehavior": "5. O que acontece depois que um celular sai",
          "lifecycle": "O celular está em casa -> o celular sai da zona Casa do Home Assistant -> o período de tolerância começa -> o RUBISE verifica as condições de segurança -> o RUBISE solicita a armação normal uma vez.",
          "graceExplanation": "Período de tolerância: aguarda antes de armar, para que uma saída rápida da zona ou um retorno rápido para casa não arme o alarme. A verificação opcional de Em casa desatualizado pode pedir a um celular compatível com o App Companion uma atualização nova, mas só uma mudança real de Em casa para Ausente pode iniciar a armação.",
          "alreadyArmedProtection": "Proteção contra já armado: o RUBISE solicita a armação automática somente enquanto o alarme está Desarmado.",
          "manualDisarmProtection": "Proteção contra desarme manual: depois da armação automática por saída, um desarme manual impede outra tentativa até que a pessoa volte para casa e saia de novo.",
          "safeTest": "6. Testar antes de ativar a armação real",
          "realWorldTest": "Teste real controlado",
          "realSteps": {
            "enableAfterSafe": "Ative o recurso somente depois que os testes seguros forem aprovados.",
            "shortGrace": "Defina um período de tolerância curto e temporário, como 1 minuto.",
            "disarmed": "Verifique se o alarme está desarmado e se você consegue desarmá-lo normalmente.",
            "leave": "Saia da zona Casa com o celular selecionado.",
            "confirm": "Aguarde fora da zona Casa até o período de tolerância terminar e confirme que o RUBISE solicita o modo de armação selecionado.",
            "disarm": "Volte ou use uma credencial manual autorizada para desarmar.",
            "noSecondArm": "Confirme que nenhuma segunda solicitação automática de armação ocorre enquanto o celular continua fora."
          },
          "realCaution": "Não faça um teste real de saída se alguém puder se assustar com a armação do alarme.",
          "troubleshooting": "7. Problemas comuns",
          "reliabilityRefresh": "A verificação opcional de Em casa desatualizado pode pedir a um celular compatível com o App Companion uma atualização nova quando ele parece preso em Em casa. Uma resposta de atualização nunca arma o alarme por si só.",
          "androidPrecise": "Mantenha a localização precisa ativada.",
          "androidSingleAccurate": "Ative o sensor de Localização única precisa e evite um requisito de precisão rígido demais.",
          "androidNotifications": "Permita as notificações para que o comando silencioso de atualização de localização chegue ao app.",
          "androidBattery": "Desative a otimização de bateria do app Home Assistant ou defina-a como sem restrições.",
          "androidBackgroundData": "Permita dados móveis em segundo plano para o app Home Assistant.",
          "androidChecklist": "Lista de verificação do Android",
          "iosChecklist": "Lista de verificação do iPhone / iPad",
          "iosBackgroundRefresh": "Mantenha a Atualização em segundo plano ativada, quando disponível.",
          "iosNotifications": "Permita as notificações do app Home Assistant.",
          "remoteAccess": "Confirme que o acesso remoto ao Home Assistant funciona fora do Wi-Fi.",
          "remoteAccessWarning": "Se as atualizações funcionam no Wi-Fi, mas não fora dele, verifique a URL externa do App Companion, o Home Assistant Cloud ou o acesso remoto, a permissão de dados móveis e a conectividade TLS/SSL.",
          "refreshTroubleshooting": "Por que a atualização pode não funcionar",
          "refreshTroubleshootingIntro": "O RUBISE pode pedir ao App Companion que solicite uma atualização de localização. O celular, o sistema operacional, a rede e as permissões do app ainda podem recusar, atrasar ou ignorar a atualização. O RUBISE só age depois que o Home Assistant recebe um estado novo do rastreador.",
          "refreshTarget": "Destino do comando de atualização",
          "refreshTargetUnavailable": "Nenhum destino notify compatível do App Companion foi resolvido para este perfil no momento.",
          "refreshWatchedEntities": "Resposta do rastreador monitorada",
          "refreshWatchedUnavailable": "Nenhum rastreador com suporte a atualização foi resolvido ainda.",
          "directServiceIntro": "Para verificar se o próprio Home Assistant Companion responde, execute isto em Ferramentas do desenvolvedor → Ações do Home Assistant:",
          "directServiceAfter": "Depois de executar, verifique se o rastreador de dispositivo é atualizado, se o último gatilho de atualização do Companion muda para Notificação push e se o celular consegue alcançar o Home Assistant fora do Wi-Fi.",
          "directServiceNeedsProfile": "Crie ou selecione um perfil para gerar uma chamada de serviço exata do Home Assistant para o destino móvel dele."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "O celular nunca sai de casa",
            "body": "Verifique a permissão de localização em segundo plano, o rastreamento de localização do App Companion, o Rastreamento baseado em zona do Android, a localização Sempre e Precisa do iPhone, a entidade selecionada e se o Home Assistant recebe atualizações enquanto o celular está fora."
          },
          "markerMissing": {
            "title": "O marcador do celular não aparece no mapa",
            "body": "O rastreador pode estar enviando apenas nomes de zona em vez de coordenadas exatas. A armação por saída ainda pode usar o estado Em casa/Ausente."
          },
          "personStaysHome": {
            "title": "A pessoa continua em casa depois que o celular sai",
            "body": "A Pessoa pode usar um rastreador estacionário, como Wi-Fi, Bluetooth ou presença por roteador. Selecione diretamente o device_tracker do celular para um comportamento de saída específico do celular."
          },
          "needsAttention": {
            "title": "O perfil mostra Requer atenção",
            "body": "Abra os detalhes de status do perfil. O RUBISE deve mostrar o problema exato, como entidade ausente, entidade indisponível, atualização desatualizada, zona Casa ausente, condição inválida ou estado do alarme não elegível."
          },
          "didNotArm": {
            "title": "Não armou",
            "body": "Verifique se ocorreu uma transição real de Em casa para Ausente depois que o RUBISE iniciou, se o período de tolerância terminou, se o alarme estava Desarmado, se nenhuma condição de Não armar foi atendida, se os dados de localização eram recentes e se o modo selecionado passou nas verificações normais de armação."
          }
        },
        "liveMap": {
          "action": "Teste de localização ao vivo",
          "actionShort": "Teste ao vivo",
          "openForProfile": "Abrir o teste de localização ao vivo deste perfil",
          "title": "Teste ao vivo da zona Casa",
          "description": "Verifique a zona Casa do Home Assistant e as localizações ao vivo dos dispositivos usadas pela armação por saída do celular.",
          "safetyNote": "Esta é apenas uma visão de diagnóstico ao vivo. Ela nunca altera o estado do alarme e o RUBISE não guarda o histórico de localização.",
          "trackedOnly": "Somente dispositivos monitorados",
          "allLocationDevices": "Todos os dispositivos do HA com localização",
          "deviceScope": "Escopo dos dispositivos de localização",
          "homeZone": "Zona Casa",
          "devices": "Dispositivos e status de monitoramento",
          "available": "Disponível",
          "unavailable": "Indisponível",
          "needsAttention": "Requer atenção",
          "radius": "Raio",
          "sourceHomeAssistant": "Origem: Home Assistant",
          "centerConfigured": "Centro configurado",
          "coordinatesHidden": "As coordenadas ficam ocultas nos diagnósticos do RUBISE.",
          "homeZoneNeedsAttention": "O Home Assistant não forneceu uma localização e um raio utilizáveis para a zona Casa.",
          "liveDiagnosticOnly": "Somente diagnóstico ao vivo",
          "diagnosticOnly": "Somente diagnóstico visual. O estado da entidade no Home Assistant continua sendo a referência para a armação por saída.",
          "coordinatesAvailable": "Coordenadas disponíveis",
          "coordinatesUnavailable": "Coordenadas indisponíveis",
          "mapPreviewLimited": "Prévia do mapa limitada",
          "nativeRendererUnavailable": "Renderizador de mapa nativo indisponível",
          "fallbackDiagram": "Diagrama de localização da zona Casa",
          "retryRenderer": "Tentar o mapa de novo",
          "copySafeDiagnostics": "Copiar diagnóstico seguro",
          "copied": "Copiado",
          "refreshState": "Atualizar estado ao vivo",
          "profileSelector": "Perfil em teste",
          "allProfiles": "Todos os perfis",
          "trackedByRubise": "Monitorados pelo RUBISE",
          "trackedByProfile": "Monitorados por {profile}",
          "diagnosticsOnly": "Somente diagnóstico",
          "lastUpdated": "Última atualização",
          "updatedSeconds": "Atualizado há {seconds} s",
          "updatedMinutes": "Atualizado há {minutes} min",
          "updatedHours": "Atualizado há {hours} h",
          "updatedDays": "Atualizado há {days} dias",
          "unknownAge": "Última atualização desconhecida",
          "accuracy": "Precisão +/- {meters} m",
          "notStored": "As localizações ao vivo são exibidas apenas nesta prévia de configuração e não são guardadas pelo RUBISE.",
          "noProfiles": "Nenhum perfil de saída do celular ativado foi configurado ainda.",
          "noEntities": "Nenhuma entidade com localização está visível para esta seleção.",
          "noMarkerExplanation": "A armação por saída ainda pode usar o estado Em casa/Ausente, mas não há marcador ao vivo disponível.",
          "visualOnly": "Diagrama de diagnóstico",
          "insideVisual": "Visualmente dentro da zona Casa",
          "outsideVisual": "Visualmente fora da zona Casa",
          "mapUnavailable": "Prévia do mapa indisponível. A armação por saída do celular não é afetada.",
          "diagnosticListAvailable": "A lista de diagnóstico ao vivo continua disponível, e nenhuma ação do alarme será executada.",
          "readinessResult": "Resultado da prontidão",
          "simulationResult": "Simulação de saída",
          "unnamedProfile": "Perfil sem nome",
          "stale": "Desatualizado",
          "states": {
            "home": "Em casa",
            "not_home": "Ausente",
            "away": "Ausente",
            "unknown": "Desconhecido",
            "unavailable": "Indisponível",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Instantâneo histórico",
          "historicalDiagnosticSnapshot": "Instantâneo histórico de diagnóstico. O estado ao vivo do Home Assistant continua sendo a referência.",
          "takeoverPending": "Uma reconexão de outro usuário do Home Assistant foi verificada por este dispositivo em {{time}}. Nenhuma autoridade foi transferida. Revise a conta e revogue este registro se a mudança não era esperada.",
          "orphanedTransport": "O transporte do app para celular do Home Assistant que foi substituído não pôde ser excluído automaticamente. Ele não tem autoridade no RUBISE; remova a entrada antiga do dispositivo no Home Assistant durante a manutenção.",
          "denyRoleRequest": "Negar solicitação de função",
          "roleRequestPending": "Função solicitada: {{role}}. Os controles do alarme ficam pausados até que esta solicitação seja resolvida na configuração do dispositivo.",
          "denyRoleConfirm": "Negar a solicitação de {{role}}? A função aprovada atual e o registro do dispositivo serão mantidos."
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
          "quickArmPrompt": "Enviar notificação de armação rápida",
          "monitorOnly": "Somente monitorar",
          "help": "Escolha o que acontece depois que o período de tolerância da saída termina e todas as verificações de segurança são aprovadas."
        },
        "noNotificationDestination": "Nenhum dispositivo de notificação configurado ainda.",
        "quickArm": {
          "title": "Notificação de Armação rápida",
          "description": "Envie à pessoa que está saindo um botão de notificação em vez de armar automaticamente.",
          "requirePin": "Exigir PIN",
          "noPin": "Não exigir PIN",
          "noPinWarning": "A Armação rápida sem PIN permite que este dispositivo solicite o modo de armação selecionado sem digitar um PIN. Use apenas em um dispositivo pessoal confiável.",
          "noPinAck": "Entendo que este dispositivo confiável pode solicitar este modo de armação sem PIN durante o episódio de saída atual."
        },
        "confirmation": {
          "title": "Confirmação de armação",
          "description": "Escolha quem recebe o resultado depois que uma solicitação de armação por saída é bem-sucedida ou bloqueada.",
          "phoneArmingDevices": "Todos os celulares com armação por celular",
          "initiatorOnly": "Somente o dispositivo de saída ou que iniciou",
          "initiatorPlusSelected": "Dispositivo de saída ou que iniciou, mais os destinatários selecionados",
          "selectedRecipients": "Somente os destinatários selecionados",
          "allEnabledDevices": "Todos os dispositivos de notificação ativados"
        },
        "blockedRoute": {
          "off": "Desativado",
          "initiatorOnly": "Somente o dispositivo de saída ou que iniciou",
          "fallback": "Destinatários alternativos selecionados"
        },
        "notificationRouting": {
          "title": "Roteamento de notificações",
          "description": "Escolha para onde o RUBISE envia os avisos de Armação rápida e os resultados de armação por saída deste perfil.",
          "required": "Este perfil precisa de um destino de notificação antes de poder ser ativado.",
          "help": "Os perfis de Armação automática e de Armação rápida sempre notificam o dispositivo de saída afetado ou a rota selecionada. Os perfis somente de monitoramento podem ficar em silêncio.",
          "enabledDevices": "dispositivos ativados"
        },
        "reliability": {
          "title": "Confiabilidade da localização",
          "description": "Verificações opcionais para celulares que parecem presos em casa porque o Home Assistant não recebeu uma atualização recente. Estas verificações nunca armam por si sós.",
          "summary": "verificação de desatualização: {minutes} min",
          "staleHomeVerification": "Verificar atualizações de Em casa desatualizadas",
          "staleHomeHelp": "Quando o celular selecionado continua em casa, mas não foi atualizado recentemente, o RUBISE pode pedir uma atualização de localização nova a um dispositivo compatível com o App Companion.",
          "maxHomeAgeMinutes": "Idade máxima da atualização de Em casa (minutos)",
          "minRefreshIntervalMinutes": "Intervalo mínimo entre atualizações (minutos)",
          "responseWindowSeconds": "Janela de resposta (segundos)",
          "lateWindowMinutes": "Janela de resposta tardia (minutos)",
          "wifiHint": "Usar a desconexão do Wi-Fi como indício de atualização",
          "wifiHintHelp": "Apenas um indício opcional. Uma mudança no estado do Wi-Fi pode solicitar uma atualização nova do celular, mas nunca conta como saída.",
          "wifiStatusEntity": "Entidade de status do Wi-Fi",
          "wifiHintNotice": "Use um sensor binário ou um auxiliar que represente o estado da conexão Wi-Fi. Isto nunca é um gatilho de armação.",
          "notifyOnStale": "Notificar quando a atualização de Em casa ficar desatualizada",
          "notifyOnRefreshFailure": "Notificar quando uma solicitação de atualização falhar",
          "notifyOnRecovery": "Notificar quando um rastreador desatualizado se recuperar",
          "requestLocationUpdate": "Solicitar atualização de localização do celular",
          "testAction": "Testar a confiabilidade",
          "testResult": "Teste de confiabilidade",
          "refreshResult": "Solicitação de atualização de localização",
          "refreshRequested": "Atualização de localização do Companion solicitada. Aguardando até {seconds} s por uma atualização do rastreador em tempo hábil; as respostas tardias continuam sendo correlacionadas depois.",
          "diagnosticOnly": "O resultado de uma atualização é apenas de diagnóstico. A armação ainda exige uma mudança normal de estado de Em casa para Ausente.",
          "fullTestAction": "Executar teste completo de atualização de localização do Companion",
          "fullTestRunning": "Executando o teste completo de atualização. Isto pode esperar até {seconds} s por uma resposta do rastreador em tempo hábil.",
          "target": "Destino: {target}",
          "commandLabel": "Comando: {command}",
          "stagePreflight": "Verificação prévia",
          "stageNotify": "Chamada do serviço notify",
          "stageReceipt": "Recebimento do Companion",
          "stageUpdateTrigger": "Último gatilho de atualização",
          "stageTracker": "Atualização do rastreador",
          "stageResult": "Resultado",
          "stagePassed": "Aprovado",
          "notifyAccepted": "Aceito pelo Home Assistant por meio de {service}.",
          "receiptRequested": "Recebimento solicitado. O Histórico de notificações mostrará se um evento de recebimento do Companion correspondeu a este comando.",
          "receiptNotRequested": "O recebimento não foi solicitado para este destino.",
          "triggerEntitiesWatched": "{count} possíveis sensores de último gatilho de atualização monitorados.",
          "triggerUnavailable": "Nenhum sensor de último gatilho de atualização do Companion está associado com segurança a este perfil.",
          "trackerTimely": "O rastreador foi atualizado dentro da janela em tempo hábil, após {seconds} s.",
          "trackerLate": "O rastreador foi atualizado tardiamente, após {seconds} s.",
          "noTimelyResponse": "Nenhuma atualização do rastreador foi observada em {seconds} s. As respostas tardias continuam sendo monitoradas.",
          "noResponse": "Nenhuma atualização do rastreador foi observada antes de a janela de resposta tardia de {minutes} minutos expirar.",
          "waitingForTracker": "Aguardando até {seconds} s por uma atualização do rastreador em tempo hábil.",
          "watchedTrackers": "Entidades de resposta do rastreador monitoradas: {entities}"
        },
        "history": {
          "title": "Histórico de atividade de saída do celular",
          "description": "Decisões recentes da armação por saída do celular, atualizações de rastreadores, solicitações de atualização, períodos de tolerância e resultados de armação. Este registro é apenas de diagnóstico e nunca controla a armação.",
          "unavailable": "O histórico de atividade de saída do celular está temporariamente indisponível.",
          "capacityWarning": "Registros mais antigos de atividade de saída do celular foram apagados porque o limite de segurança foi atingido.",
          "retention": "Retenção",
          "retentionHelp": "Os registros são apagados automaticamente após o período de retenção selecionado.",
          "days": "{count} dia(s)",
          "coordinatePolicy": "Instantâneos de coordenadas",
          "coordinatePolicyHelp": "O padrão é nenhum. Os instantâneos aproximados e exatos são dados opcionais de solução de problemas e nunca aparecem no histórico em lote, nas notificações nem nos logs.",
          "detailedUpdates": "Registrar atualizações detalhadas do rastreador",
          "detailedUpdatesHelp": "Quando ativado, as observações relevantes de atualização do rastreador são mantidas além da atividade resumida.",
          "coordinateScope": "Escopo da captura de coordenadas",
          "profileSection": "Histórico de atividade",
          "profileSectionHelp": "Escolha se este perfil registra atualizações extras do rastreador ou substitui a política global de instantâneos de coordenadas.",
          "profileDetailedUpdates": "Registrar atualizações detalhadas deste perfil",
          "profileDetailedUpdatesHelp": "Use isto para diagnosticar um celular ou uma pessoa sem ativar a captura detalhada de todos os perfis.",
          "profileCoordinatePolicy": "Política de instantâneos de coordenadas do perfil",
          "profileCoordinatePolicyHelp": "Global usa a configuração do Histórico de atividade de saída do celular para todo o sistema.",
          "clearConfirm": "Limpar o Histórico de atividade de saída do celular? O histórico do alarme, o histórico de notificações e as configurações dos perfis não são afetados.",
          "retry": "Tentar novamente",
          "downloadSnapshot": "Baixar instantâneo do histórico",
          "downloadSnapshotFailed": "Não foi possível baixar o instantâneo do Histórico de atividade de saída do celular.",
          "downloadSnapshotPrivacy": "Este instantâneo de diagnóstico contém apenas a visão segura do histórico em lote. Coordenadas exatas, PINs, tags, credenciais, tokens de notificação e payloads brutos do rastreador não estão incluídos.",
          "clear": "Limpar histórico de atividade",
          "loadMore": "Carregar mais",
          "noRecords": "Nenhum registro de atividade de saída do celular corresponde a esta visão.",
          "unknownProfile": "Perfil desconhecido",
          "noReason": "Nenhum motivo adicional foi registrado.",
          "coordinatesStored": "Instantâneo de coordenadas guardado",
          "coordinatesHidden": "Sem instantâneo de coordenadas",
          "coordinatesHiddenHelp": "As coordenadas estão desativadas para este registro, indisponíveis no Home Assistant ou ocultas pela política.",
          "coordinateSnapshotVisible": "O instantâneo de coordenadas só é visível nesta visão de detalhes porque foi ativado explicitamente.",
          "ranges": {
            "1": "Últimas 24 horas",
            "7": "Últimos 7 dias",
            "30": "Últimos 30 dias",
            "90": "Últimos 90 dias"
          },
          "filters": {
            "timeRange": "Período",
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
            "failure": "{count} com falha",
            "blocked": "{count} bloqueados",
            "cancelled": "{count} cancelados",
            "with_coordinates": "{count} com coordenadas"
          },
          "categories": {
            "tracker": "Rastreador",
            "refresh": "Atualização de localização",
            "episode": "Episódio de saída",
            "grace": "Período de tolerância",
            "arm": "Solicitação de armação",
            "quick_arm": "Armação rápida",
            "profile": "Perfil",
            "system": "Sistema"
          },
          "outcomes": {
            "success": "Sucesso",
            "failure": "Falha",
            "blocked": "Bloqueado",
            "skipped": "Ignorado",
            "cancelled": "Cancelado",
            "info": "Info",
            "pending": "Pendente",
            "no_timely_response": "Sem resposta em tempo hábil",
            "no_response": "Sem resposta"
          },
          "detailLevels": {
            "summary": "Resumo",
            "detailed": "Detalhado"
          },
          "coordinatePolicies": {
            "global": "Usar a configuração global",
            "none": "Não guardar coordenadas",
            "approximate": "Guardar instantâneos aproximados",
            "exact": "Guardar instantâneos exatos"
          },
          "coordinateScopes": {
            "significant": "Somente eventos significativos",
            "detailed": "Atualizações resumidas e detalhadas"
          },
          "events": {
            "tracker_state_changed": "Estado do rastreador alterado",
            "tracker_update_observed": "Atualização do rastreador observada",
            "tracker_stale_detected": "O rastreador ficou desatualizado",
            "tracker_recovered": "O rastreador se recuperou",
            "wifi_hint_detected": "Indício de saída pelo Wi-Fi detectado",
            "wifi_hint_ignored": "Indício de saída pelo Wi-Fi ignorado",
            "location_refresh_planned": "Atualização de localização planejada",
            "location_refresh_preflight_blocked": "Verificação prévia da atualização de localização bloqueada",
            "location_refresh_requested": "Atualização de localização solicitada",
            "location_refresh_accepted": "Atualização de localização aceita",
            "location_refresh_failed": "Falha na atualização de localização",
            "location_refresh_receipt_confirmed": "Recebimento da atualização de localização confirmado",
            "location_refresh_command_accepted": "Comando de atualização de localização aceito",
            "location_refresh_command_failed": "Falha no comando de atualização de localização",
            "location_refresh_update_trigger_observed": "Gatilho de atualização de localização observado",
            "location_refresh_tracker_response_timely": "Resposta do rastreador em tempo hábil observada",
            "location_refresh_tracker_response_late": "Resposta tardia do rastreador observada",
            "location_refresh_no_timely_response": "Sem resposta em tempo hábil",
            "location_refresh_command_received_no_tracker_yet": "Comando recebido, aguardando o rastreador",
            "location_refresh_phone_ack_no_tracker_update": "O celular confirmou, mas o rastreador não foi atualizado",
            "location_refresh_no_phone_ack": "Sem confirmação do celular",
            "location_refresh_no_response_final": "Sem resposta antes de a janela tardia expirar",
            "location_refresh_paused_alarm_not_disarmed": "Atualização de localização pausada porque o alarme não está desarmado",
            "location_refresh_response_fresh": "Atualização nova de localização observada",
            "location_refresh_response_late": "Atualização de localização tardia observada",
            "location_refresh_no_response": "Sem resposta à atualização de localização",
            "departure_episode_started": "Episódio de saída iniciado",
            "departure_grace_started": "Período de tolerância da saída iniciado",
            "departure_grace_cancelled": "Período de tolerância da saída cancelado",
            "departure_grace_completed": "Período de tolerância da saída concluído",
            "quick_arm_prompt_sent": "Aviso de Armação rápida enviado",
            "quick_arm_action_used": "Ação de Armação rápida usada",
            "auto_arm_requested": "Armação automática solicitada",
            "arm_request_accepted": "Solicitação de armação aceita",
            "arm_request_blocked": "Solicitação de armação bloqueada",
            "arm_request_failed": "Falha na solicitação de armação",
            "arm_request_skipped_already_armed": "Solicitação de armação ignorada porque o alarme já estava armado",
            "profile_paused": "Perfil pausado",
            "profile_resumed": "Perfil retomado",
            "profile_needs_attention": "O perfil requer atenção",
            "history_capacity_cleanup": "Limpeza por capacidade do histórico"
          },
          "detailTitle": "Detalhes da atividade de saída do celular",
          "detail": {
            "event": "Evento",
            "time": "Horário",
            "outcome": "Resultado",
            "profile": "Perfil",
            "entity": "Pessoa ou rastreador",
            "state": "Mudança de estado",
            "category": "Categoria",
            "detailLevel": "Nível de detalhe",
            "reason": "Motivo",
            "coordinates": "Instantâneo de coordenadas",
            "safeSummaryParams": "Dados seguros do resumo",
            "safeDiagnostics": "Diagnóstico seguro",
            "privacyNote": "Esta visão de detalhes nunca guarda PINs, tags, credenciais, tokens de notificação nem payloads brutos do rastreador. Os instantâneos de coordenadas só aparecem quando ativados explicitamente."
          },
          "disabledNotice": "O Histórico de atividade de saída do celular está pausado. A armação por saída do celular continua funcionando normalmente, mas novas atividades de diagnóstico não são registradas.",
          "enabled": "Registrar o Histórico de atividade de saída do celular",
          "enabledHelp": "Mantém um breve histórico de diagnóstico das mudanças de presença, solicitações de atualização, períodos de tolerância e resultados da armação por saída.",
          "longRetentionConfirm": "Uma retenção longa pode revelar as rotinas da residência e aumentar o armazenamento rapidamente. Continuar com este período de retenção?",
          "exactCoordinatesConfirm": "Instantâneos de localização exata podem revelar os padrões de deslocamento da residência e ficam guardados localmente até a limpeza. Ativar o armazenamento de coordenadas exatas?",
          "viewOnMap": "Ver no mapa de teste da zona Casa",
          "open": "Abrir histórico de atividade",
          "modalTitle": "Histórico de atividade de saída do celular",
          "modalDescription": "Revise atualizações recentes de rastreadores, solicitações de atualização, períodos de tolerância e resultados da armação por saída sem carregar o log completo na página principal.",
          "settings": "Configurações do histórico",
          "advancedFilters": "Filtros",
          "calendarView": "Visão de calendário",
          "monthPrevious": "Mês anterior",
          "monthNext": "Próximo mês",
          "calendarUnavailable": "A visão de calendário está temporariamente indisponível.",
          "coordinateMarker": "{count} localização",
          "selectedDay": "Dia selecionado: {day}",
          "noActivityForDay": "Nenhuma atividade de saída do celular foi registrada neste dia.",
          "lastActivity": "Última atividade",
          "noRecentActivity": "Nenhuma atividade recente",
          "viewActivity": "Ver atividade",
          "closeDetail": "Fechar detalhes",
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
          "title": "A localização do celular pode atrasar",
          "body": "A armação por saída do celular depende das atualizações de presença do Home Assistant. Os celulares podem atrasar as atualizações de GPS em segundo plano por causa da bateria, dos dados móveis, do sistema operacional ou de limites do App Companion. Teste este recurso com o seu próprio celular antes de confiar nele.",
          "learnMore": "Abrir o guia de configuração e testes",
          "dismissForever": "Dispensar para sempre",
          "dismissConfirmBody": "Ocultar este aviso de confiabilidade da armação por saída do celular? Você pode exibi-lo novamente em Sistema > Configurações da interface."
        },
        "departureSystem": {
          "peerRefresh": "Pedir aos outros celulares uma localização atual quando alguém sair",
          "peerRefreshHelp": "A armação aguarda as respostas por até 60 segundos após o período de tolerância. Os celulares com atualizações de localização desativadas nunca são consultados.",
          "state": {
            "home": "Em casa",
            "away": "Ausente",
            "unknown": "Desconhecido",
            "absent": "Ausente"
          },
          "unknownPhone": "um celular",
          "wifiModes": {
            "wifi_only": "Somente Wi-Fi",
            "wifi_or_location": "Wi-Fi ou localização",
            "wifi_and_location": "Wi-Fi e localização (mais seguro)"
          },
          "householdTitle": "Verificação da residência",
          "reportingZones": "Somente atualizações de zona",
          "createdOn": "Criado em {name}",
          "reportingOff": "Atualizações de localização desativadas",
          "exempt": "Ignora a verificação da residência",
          "extraPeople": "Contar também estas pessoas:",
          "reportingInterval": "Atualizações a cada {minutes} min",
          "homeNetworks": "{count} redes Wi-Fi residenciais",
          "departureGrace": "Raio de saída: {meters} m",
          "wifiArming": "Armação pelo Wi-Fi de casa",
          "exemptLabel": "Armar mesmo que haja outras pessoas em casa",
          "wifiGrace": "Minutos fora do Wi-Fi de casa",
          "unknownAsHome": "Contar membros com localização desconhecida como em casa",
          "wifiOnlyAckRequired": "Confirme o aviso de somente Wi-Fi antes de salvar.",
          "exemptAckRequired": "Confirme o aviso da verificação da residência antes de salvar.",
          "wifiOnlyAck": "Entendo o risco de armar apenas pelo Wi-Fi",
          "exemptAck": "Entendo que esta regra pode armar o alarme com pessoas dentro de casa",
          "unknownAsHomeWarning": "Se isto estiver ativado, um celular desligado ou offline bloqueia todas as regras de saída.",
          "exemptHelp": "Pula a verificação da residência nesta regra. Use apenas para os modos Em casa ou Noite.",
          "householdOffWarning": "A verificação da residência está desativada: cada regra arma por conta própria, mesmo que outra pessoa ainda esteja em casa.",
          "wifiArmingHelp": "{name} informa quando sai do Wi-Fi da sua casa. O RUBISE continua decidindo e aplicando todas as verificações da residência.",
          "wifiOnlyWarning": "O Wi-Fi pode cair por muitos motivos, como a reinicialização do roteador ou um sinal fraco. Com somente Wi-Fi, o período de tolerância é a única proteção.",
          "householdHelp": "As regras de saída não armam enquanto qualquer outra pessoa monitorada pelo RUBISE estiver em casa. Contam todos os monitorados por uma regra, mais as pessoas que você marcar aqui."
        },
        "pausedAbsent": "Pausado: ausente"
      },
      "operationalStates": {
        "active": "Pronta",
        "suspended": "Suspensa",
        "needs_attention": "Requer atenção",
        "invalid": "Inválida"
      },
      "issues": {
        "invalid_name": "O nome é inválido",
        "invalid_alarm_action": "A ação do alarme é inválida",
        "days_required": "Selecione pelo menos um dia da semana",
        "action_target_removed": "Um destino de ação foi removido",
        "invalid_time": "O horário agendado é inválido",
        "approval_schedule_changed": "As alterações no agendamento revogaram a aprovação",
        "recipe_changed_while_suspended": "A receita foi alterada enquanto estava suspensa",
        "approval_required": "É necessária a aprovação de um administrador",
        "approval_revoked": "A aprovação do administrador foi revogada",
        "action_target_purged": "Um destino de ação foi excluído permanentemente",
        "invalid_timezone": "O fuso horário não é um fuso IANA válido",
        "scheduled_disarm_not_allowed": "O desarme agendado não foi permitido explicitamente",
        "legacy_pin_migration_review_required": "É necessária uma revisão após a remoção da autoridade de PIN legada armazenada",
        "action_required": "Adicione pelo menos uma ação",
        "invalid_start_time": "O horário de início é inválido",
        "action_target_disabled": "Um destino de ação está desativado",
        "invalid_mode_filter": "O limite de modo do alarme é inválido",
        "id_required": "O identificador da receita está ausente",
        "invalid_trigger_state": "Um estado de disparo não é compatível",
        "invalid_action": "A definição da ação é inválida",
        "trigger_states_required": "Selecione pelo menos um estado do alarme ou uma regra de Alerta de sensor",
        "invalid_json_payload": "Os dados da ação não são um JSON válido",
        "json_payload_must_be_object": "Os dados da ação devem ser um objeto JSON",
        "invalid_event_action": "A ação de evento personalizado é inválida",
        "invalid_service_action": "A ação de serviço do Home Assistant é inválida",
        "too_many_actions": "A receita contém ações demais",
        "action_payload_too_large": "Os dados da ação excedem o limite de tamanho",
        "no_end_action": "Um horário de término exige uma ação de término explícita",
        "missing_event_type": "O nome do evento personalizado está ausente ou é inválido",
        "manual_action_acknowledgement_required": "Uma ação de compatibilidade exige o reconhecimento do administrador",
        "invalid_days": "Dias inválidos",
        "invalid_delay_seconds": "Atraso inválido",
        "invalid_cooldown_seconds": "Intervalo inválido",
        "invalid_date_range": "Intervalo de datas inválido",
        "invalid_time_window": "Janela de horário inválida",
        "invalid_random_offset": "Variação aleatória inválida",
        "invalid_recurrence": "Configuração de repetição inválida",
        "nobody_home_requires_arm": "A verificação de ninguém em casa serve apenas para armar",
        "invalid_sensor_alert_rule_ids": "Uma regra de Alerta de sensor vinculada é inválida",
        "too_many_sensor_alert_rules": "Vincule até 16 regras de Alerta de sensor"
      },
      "confirmDelete": "Excluir {{name}}? O estado de execução dela também será removido.",
      "testUnnamedRecipe": "esta receita",
      "testLiveConfirm": "Este é um teste real de {{name}} e executará {{count}} ação(ões) de verdade. Pode acionar equipamentos conectados ou alterar o estado do alarme. Continuar?",
      "testLiveConfirm_one": "Este é um teste real de {{name}} e executará {{count}} ação de verdade. Pode acionar equipamentos conectados ou alterar o estado do alarme. Continuar?",
      "time": {
        "automaticTimezone": "Usa automaticamente o horário do Home Assistant ({{timezone}}). As mudanças de fuso horário e de exibição em 12/24 horas são aplicadas sem editar este agendamento."
      },
      "dateRange": {
        "from": "De",
        "to": "Até",
        "label": "Limitar a datas",
        "badge": "{{start}} – {{end}}",
        "help": "Executa somente entre estas datas e depois se desativa."
      },
      "results": {
        "skipped_by_user": "Ignorada",
        "cooldown_active": "Intervalo",
        "household_home": "Havia alguém em casa",
        "householdHomeNamed": "{{name}} estava em casa",
        "outside_schedule": "Fora dos dias ou horários",
        "mode_filter_inactive": "O modo do alarme não correspondia",
        "missed_while_offline": "Perdida enquanto o Home Assistant estava offline",
        "household_unavailable": "A presença da residência estava indisponível",
        "state_changed_during_delay": "O estado do alarme mudou durante o atraso",
        "household_unknown": "A localização de um membro da residência era desconhecida",
        "action_target_not_registered": "O dispositivo não foi adicionado em Dispositivos → Ações do alarme",
        "action_target_unavailable": "O dispositivo está indisponível",
        "action_capability_changed": "O dispositivo não aceita mais esta ação",
        "action_confirmation_required": "A ação precisa ser confirmada na receita",
        "action_target_excluded": "O dispositivo foi removido de Ações do alarme",
        "action_validation_failed": "As configurações da ação não são adequadas ao dispositivo",
        "incomplete_action": "Há uma ação incompleta",
        "service_call_timeout": "O Home Assistant não confirmou a ação a tempo"
      },
      "repeat": {
        "once": "Uma vez",
        "date": "Data",
        "label": "Repetir",
        "weekly": "Toda semana",
        "onceOn": "Uma vez em {{date}}",
        "dateRequired": "Escolha a data de execução.",
        "onceHelp": "Executa uma vez nesta data e depois se desativa. Você pode rearmá-la depois."
      },
      "runOnce": {
        "rearm": "Ativar novamente",
        "badge": "Executa uma vez",
        "label": "Executar uma vez e depois desativar",
        "help": "Desativa-se após a próxima execução bem-sucedida. Rearme-a para usá-la de novo."
      },
      "skip": {
        "undo": "Desfazer salto",
        "skipNext": "Pular a próxima execução",
        "skipping": "Pulando {{date}}"
      },
      "nobodyHome": {
        "badge": "Ninguém em casa",
        "label": "Somente quando não há ninguém em casa",
        "help": "Usa a residência de Saída do celular ou, se não houver, todas as pessoas do Home Assistant. Se alguém estiver em casa, ou se a presença não puder ser verificada, nada é armado."
      },
      "randomOffset": {
        "badge": "Aleatório ±{{minutes}} min",
        "label": "Variação aleatória (minutos)",
        "help": "Desloca cada início e fim em até esta quantidade de minutos, de forma diferente a cada dia, para que a casa não pareça automatizada. 0 desativa."
      },
      "reactionLimits": {
        "title": "Quando reagir",
        "delay": "Atraso (segundos)",
        "delayBadge": "Após {{seconds}} s",
        "cooldown": "Intervalo entre execuções (minutos)",
        "mode": "Somente quando armado como",
        "cooldownBadge": "Intervalo {{minutes}} min",
        "window": "Somente entre estes horários",
        "windowHelp": "A faixa pode passar da meia-noite.",
        "modeHelp": "Verifica o modo em que o alarme foi armado.",
        "delayHelp": "Com atraso, as ações só são executadas se o alarme ainda estiver no mesmo estado quando o atraso terminar.",
        "sensorAlertNote": "Para um Alerta de sensor, o modo é o modo atual do alarme, e Somente quando desarmado vale enquanto o alarme estiver desarmado. Após um atraso, as ações são executadas se a reação ainda estiver ativada e ainda vinculada à regra."
      },
      "errors": {
        "invalid_recurrence": "Escolha uma configuração de repetição válida.",
        "no_next_run": "Não há próxima execução para pular.",
        "date_range_in_past": "Esse intervalo de datas já terminou.",
        "invalid_delay_seconds": "O atraso deve ser de 0 a 3600 segundos.",
        "invalid_time_window": "Escolha horários de início e de término diferentes.",
        "once_date_in_past": "Essa data e hora já passaram.",
        "invalid_cooldown_seconds": "O intervalo entre execuções deve ser de 0 a 1440 minutos.",
        "invalid_random_offset": "A variação aleatória deve ser de 0 a 60 minutos.",
        "invalid_date_range": "Escolha uma data de início igual ou anterior à data de término.",
        "scheduler_unavailable": "O agendador ainda não está em execução. Tente novamente em instantes.",
        "nobody_home_requires_arm": "\"Somente quando não há ninguém em casa\" serve apenas para armar.",
        "smart_arm_rule_revision_conflict": "Esta regra foi alterada em outro lugar, por exemplo no app RUBISE. Recarregue e tente novamente.",
        "tag_is_personal": "Esta é a tag pessoal de alguém, então ela não pode executar ações.",
        "tag_already_used": "Outra tag desta lista já a usa.",
        "tag_not_in_home_assistant": "O Home Assistant não tem mais esta tag.",
        "alarm_step_not_allowed": "Escolha o que o alarme faz em Alarme, não como ação."
      },
      "tags": {
        "help": "Leia uma tag com um celular ou painel de alarme para usá-la. Uma tag nunca prova quem a leu, por isso o desarme é verificado como no botão Desarmar.",
        "empty": "Nenhuma tag ainda. Adicione uma para a porta da frente, a mesa de cabeceira ou a garagem.",
        "add": "Nova tag",
        "neverUsed": "Nunca usada",
        "lastUsed": "Último uso: {{details}}",
        "alarmNone": "Deixar como está",
        "alarmSwitch": "Armar se estiver desarmado, desarmar se estiver armado",
        "alarmMode": "Armar neste modo",
        "actionsAfterAlarm": "Ações opcionais executadas depois que o alarme aceita a solicitação.",
        "homeAssistant": "Iniciar também automações do Home Assistant",
        "homeAssistantHelp": "O Home Assistant recebe uma tag com este nome para suas automações.",
        "who": "Quem pode usar",
        "onPanel": "Em um painel de alarme",
        "ask": "Perguntar quem é",
        "anyone": "Qualquer pessoa",
        "onPanelHelp": "Armar e desarmar sempre pedem um PIN ou uma tag pessoal.",
        "anyoneWarning": "Qualquer pessoa em frente ao painel pode executar estas ações, e uma delas abre algo ou executa um script.",
        "people": "Somente estas pessoas",
        "devices": "Somente nestes dispositivos",
        "noneIsAll": "Não escolha nada para permitir tudo.",
        "when": "Quando funciona",
        "onlyBetween": "Somente entre estes horários",
        "ends": "Parar depois de uma data",
        "lastDay": "Último dia",
        "pause": "Pausa entre leituras (segundos)",
        "link": "A tag",
        "linkRubise": "Adesivo ou etiqueta RUBISE",
        "linkScanned": "Um adesivo ou código que você já tinha",
        "linkHomeAssistant": "Tag do Home Assistant “{{name}}”",
        "replace": "Substituir uma tag perdida",
        "replaceBody": "O adesivo ou a etiqueta antiga para de funcionar quando você salvar. Depois disso, grave ou imprima outra.",
        "label": "Adesivo e etiqueta",
        "nothing": "Adicione uma ação ou escolha o que o alarme faz.",
        "start": {
          "title": "Começar com",
          "good_night": "Boa noite",
          "leaving": "Saindo de casa",
          "home": "Cheguei em casa",
          "lights": "Luzes",
          "garage": "Garagem"
        },
        "nextScan": "Na próxima leitura",
        "nextScanHelp": "Adicione ações aqui para a tag alternar: uma leitura executa as ações acima e a próxima executa estas.",
        "whenDisarming": "Ao desarmar",
        "whenDisarmingHelp": "Deixe vazio para executar as mesmas ações de quando ela arma.",
        "notify": "Avisar os administradores quando for usada",
        "notifyHelp": "Eles recebem um alerta no celular com o nome da tag, quem usou e onde.",
        "readers": "Também nestes leitores",
        "readersHelp": "Se a tag arma, desarma, abre algo ou pergunta quem é, a pessoa lê a própria tag ou o dedo no leitor logo em seguida.",
        "labelHelp": "Imprima este código e coloque onde você vai usar. Se preferir gravar um adesivo NFC, abra a tag no app em Ferramentas > Tags.",
        "personalNote": "As tags que identificam uma pessoa ficam no Gerenciador de credenciais.",
        "openCredentialManager": "Abrir o Gerenciador de credenciais"
      }
    },
    "system": {
      "statistics": "Estatísticas",
      "sensors": "Sensores",
      "zones": "Zonas",
      "alertRules": "Regras de alerta",
      "users": "Usuários",
      "uiSettings": "Configurações da interface",
      "panelLanguage": "Idioma do painel",
      "panelLanguageHelp": "Aplica-se aos painéis RUBISE Home Alarm e Histórico do alarme. Os dispositivos de notificação mantêm o próprio idioma.",
      "ui": {
        "clockFormat": {
          "label": "Formato do relógio",
          "description": "Controla como os horários são exibidos nos painéis do RUBISE Home Alarm. A execução dos agendamentos continua usando o horário local do Home Assistant.",
          "options": {
            "auto": "Automático",
            "24h": "24 horas",
            "12h": "12 horas"
          }
        }
      },
      "historyAppearance": {
        "title": "Aparência do Histórico do alarme",
        "description": "Escolha o tema de cores usado pelo painel nativo de Histórico do alarme. Os modos claro e escuro continuam alternando dinamicamente dentro do Histórico do alarme.",
        "theme": {
          "label": "Tema do Histórico do alarme",
          "description": "Controla apenas as cores e os efeitos visuais do painel nativo de Histórico do alarme.",
          "options": {
            "blue": "Azul / Padrão",
            "noir": "Noir",
            "red": "Vermelho",
            "gold": "Dourado",
            "green": "Verde",
            "pink": "Rosa",
            "barebones": "Minimalista"
          },
          "optionDescriptions": {
            "blue": "Tema azul padrão do RUBISE, com paleta escura azul/índigo e paleta clara ciano.",
            "noir": "Paletas em preto e tons de cinza, com tinta de cor mínima.",
            "red": "Paleta escura vinho e paleta clara vermelho-escarlate.",
            "gold": "Paleta escura dourado-mel e paleta clara amarelo-dourado.",
            "green": "Paleta escura verde-esmeralda e paleta clara verde-limão.",
            "pink": "Paleta escura rosa-framboesa e paleta clara rosa-morango.",
            "barebones": "Modo rápido com paletas completas claras e escuras e menos sombras, brilhos, desfoques, gradientes e animações, para navegadores lentos ou painéis de parede."
          }
        },
        "themeUiElements": {
          "label": "Cores dos eventos do tema",
          "description": "Escolha se os controles das categorias de eventos mantêm as cores conhecidas ou combinam com o tema do Histórico selecionado.",
          "options": {
            "semantic": "Manter as cores dos eventos",
            "themed": "Combinar com o tema selecionado"
          },
          "optionDescriptions": {
            "semantic": "Os controles de disparo do alarme, sensor disparado, evento de sensor e armar/desarmar mantêm as cores conhecidas de cada categoria.",
            "themed": "Os controles de eventos se adaptam ao tema selecionado para um visual mais unificado."
          }
        },
        "note": "Isto altera apenas o painel de Histórico do alarme. Não altera o painel principal de configuração nem o tema do Home Assistant."
      },
      "hideDisabledArmModes": "Ocultar modos de armação desativados",
      "hideDisabledArmModesHelp": "Mostrar apenas os modos ativados no painel de visão geral",
      "sidebarPanels": "Painéis da barra lateral",
      "configurationPanel": "Painel de configuração do RUBISE Home Alarm",
      "configurationPanelHelp": "Alterne em Configurações > Dispositivos e serviços > RUBISE Home Alarm > Configurar",
      "alarmHistoryPanel": "Painel Histórico do alarme",
      "reloadIntegrationHelp": "Recarregue a integração para aplicar as alterações",
      "reloadIntegration": "Recarregar integração",
      "reloadPanelVisibility": "Aplicar as alterações de visibilidade dos painéis (atualiza a página)",
      "integratedRfBridge": "RF Bridge integrado",
      "integratedRfBridgeEnabled": "RF Bridge integrado ativado",
      "integratedRfBridgeEnabledHelp": "Ativa o tempo de execução interno de pareamento, ingestão e registro RF.",
      "consumeExternalRfBridgeEvents": "Entrada de eventos RF externos desativada",
      "consumeExternalRfBridgeEventsHelp": "O RUBISE não consome mais eventos rf_bridge_* disparados externamente.",
      "emitCompatRfBridgeEvents": "Emitir eventos de compatibilidade externos",
      "emitCompatRfBridgeEventsHelp": "Publica a atividade RF integrada validada como eventos rf_bridge_* documentados, para automações e outras integrações.",
      "createRfBinarySensors": "Criar entidades de sensor binário RF",
      "createRfBinarySensorsHelp": "Expõe os sensores RF integrados como entidades binary_sensor do Home Assistant.",
      "pairingWindowSeconds": "Janela de pareamento em segundos",
      "pairingWindowSecondsHelp": "Por quanto tempo a janela de aprendizado fica aberta antes do período de tolerância.",
      "pairingSafetyEnabled": "Janela de segurança do pareamento ativada",
      "pairingSafetyEnabledHelp": "Aceita um curto período de tolerância para rajadas tardias depois que a janela principal de pareamento se fecha.",
      "pairingSafetySeconds": "Janela de segurança do pareamento em segundos",
      "pairingSafetySecondsHelp": "Duração do período de tolerância para rajadas tardias após a janela principal de aprendizado.",
      "maxStoredBursts": "Máximo de rajadas guardadas",
      "maxStoredBurstsHelp": "Limita o buffer de rajadas retidas usado para diagnóstico e contexto de importação.",
      "integratedRuntime": "Execução integrada",
      "standaloneCompatRuntime": "Execução de entrada externa desativada",
      "pairedRfSensors": "Sensores RF pareados",
      "storedBursts": "Rajadas guardadas",
      "externalPlatforms": {
        "title": "Plataformas externas",
        "alarmEntity": "Entidade do alarme",
        "pinPolicy": "Política de PIN das plataformas externas",
        "pinPolicyHelp": "Controla como as chamadas de serviço alarm_control_panel do Home Assistant se comportam no HomeKit, no Google Home e em outras plataformas externas.",
        "codeRequiredForArming": "Código necessário para armar",
        "enabledModes": "Modos ativados",
        "configureInHomeAssistant": "Configure o HomeKit e o Google Home no Home Assistant, não aqui.",
        "noPinWarning": "O desarme sem PIN está ativado para plataformas externas. Use isto somente se o seu Home Assistant, os assistentes de voz e a rede forem totalmente confiáveis.",
        "policies": {
          "armWithoutPin": "Armar sem PIN, desarmar com PIN",
          "alwaysRequirePin": "Sempre exigir PIN",
          "noPinRequired": "Permitir armar e desarmar sem PIN"
        }
      },
      "systemInfo": "Informações do sistema",
      "haVersion": "Versão do Home Assistant",
      "alarmState": "Estado do alarme",
      "integration": "Integração",
      "alwaysOn": "LIGADO",
      "officialLanguages": "Idiomas oficiais",
      "funStyles": "Estilos divertidos",
      "selectedLanguage": "Idioma selecionado: {{language}}",
      "description": "Descrição: {{description}}",
      "panelTabs": {
        "title": "Abas do painel",
        "description": "Escolha quais abas de configuração aparecem na navegação superior. Ocultar uma aba não desativa o recurso nem exclui as configurações dele.",
        "alwaysVisible": "Sempre visível",
        "showAll": "Mostrar todas",
        "hideIntegrationManagers": "Ocultar gerenciadores de integração",
        "errorCannotHideAll": "Pelo menos uma aba configurável deve continuar visível.",
        "errorInvalidTabs": "Um ou mais IDs de aba não são válidos."
      },
      "smartCardSetup": {
        "title": "Cartão RUBISE Home Alarm inteligente",
        "description": "Configure o cartão moderno de alarme do RUBISE no seu painel do Home Assistant. A entidade de alarme padrão do Home Assistant continua funcionando em segundo plano.",
        "profile": {
          "expert": {
            "title": "Especialista",
            "description": "Registra somente o cartão. Ideal se você prefere editar os painéis por conta própria.",
            "action": "Aplicar configuração de especialista"
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Adiciona o cartão RUBISE à Visão geral e oculta o cartão de alarme padrão do Home Assistant onde houver suporte.",
            "action": "Aplicar configuração recomendada"
          },
          "compatibility": {
            "title": "Compatibilidade",
            "description": "Adiciona o cartão RUBISE, mas mantém visível também o cartão de alarme padrão do Home Assistant.",
            "action": "Aplicar configuração de compatibilidade"
          }
        },
        "resource": {
          "title": "Recurso do cartão",
          "register": "Registrar o recurso do Cartão inteligente",
          "installed": "Instalado",
          "missing": "Ausente",
          "needsReload": "Recarga necessária",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido"
        },
        "dashboard": {
          "title": "Cartão do painel",
          "add": "Adicionar o Cartão inteligente RUBISE à Visão geral",
          "remove": "Remover o cartão criado pelo RUBISE",
          "added": "Adicionado",
          "notAdded": "Não adicionado",
          "alreadyExists": "Já existe",
          "manualRequired": "Configuração manual necessária",
          "target": "Painel de destino",
          "unknown": "Desconhecido"
        },
        "defaultCard": {
          "title": "Cartão de alarme padrão do Home Assistant",
          "hide": "Ocultar o cartão de alarme padrão do Home Assistant",
          "show": "Exibir o cartão de alarme padrão do Home Assistant",
          "visible": "Visível",
          "hidden": "Oculto",
          "notSupported": "Sem suporte",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido",
          "description": "Mantém a entidade de alarme, as automações, os serviços e o histórico funcionando, mas oculta o cartão padrão dos painéis automáticos de Visão geral onde houver suporte."
        },
        "actions": {
          "check": "Verificar configuração",
          "copyYaml": "Copiar YAML do cartão manual",
          "copyResource": "Copiar URL do recurso",
          "copied": "Copiado",
          "openHelp": "Abrir a ajuda de configuração"
        },
        "manual": {
          "title": "Configuração manual",
          "description": "Use estes detalhes se o Home Assistant não conseguir atualizar o painel automaticamente com segurança."
        },
        "result": {
          "applied": "Configuração do cartão inteligente aplicada.",
          "expertApplied": "Configuração de especialista do cartão inteligente aplicada.",
          "recommendedApplied": "Configuração recomendada do cartão inteligente aplicada.",
          "compatibilityApplied": "Configuração de compatibilidade do cartão inteligente aplicada.",
          "resourceRegistered": "Recurso do cartão inteligente registrado.",
          "cardAdded": "Cartão RUBISE adicionado à Visão geral.",
          "cardRemoved": "Cartão criado pelo RUBISE removido.",
          "defaultHidden": "Cartão de alarme padrão do Home Assistant ocultado.",
          "defaultShown": "Cartão de alarme padrão do Home Assistant exibido.",
          "noDuplicate": "Já existe um cartão RUBISE Home Alarm neste painel.",
          "notManaged": "Este cartão não foi criado pelo RUBISE e não será removido automaticamente.",
          "manualFallback": "Não foi possível fazer a configuração automática. Você ainda pode adicionar o cartão manualmente.",
          "notSafe": "Não foi possível alterar este painel com segurança, então nenhuma alteração automática foi feita.",
          "reloadRequired": "Registrado",
          "copied": "Copiado",
          "copyFailed": "Falha ao copiar.",
          "statusFailed": "Não foi possível verificar o status da configuração.",
          "actionFailed": "Falha na ação de configuração do cartão inteligente.",
          "ok": "Concluído.",
          "registered": "Recurso do cartão inteligente registrado.",
          "updated": "Recurso do cartão inteligente atualizado.",
          "removed": "Cartão criado pelo RUBISE removido.",
          "hidden": "Cartão de alarme padrão do Home Assistant ocultado.",
          "visible": "Cartão de alarme padrão do Home Assistant exibido.",
          "notFound": "Nenhum cartão criado pelo RUBISE foi encontrado.",
          "addFailed": "Não foi possível adicionar o cartão RUBISE automaticamente.",
          "manualRequired": "Configuração manual necessária.",
          "targetViewMissing": "A visualização do painel de destino não foi encontrada.",
          "entityNotFound": "A entidade de alarme não foi encontrada no registro de entidades.",
          "notManagedOrEdited": "O cartão criado pelo RUBISE foi editado ou não pôde ser verificado, então não foi removido automaticamente.",
          "defaultNotHiddenCardMissing": "O cartão padrão não foi ocultado porque o cartão RUBISE não pôde ser verificado antes.",
          "invalidProfile": "Perfil de configuração do cartão inteligente desconhecido."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Cartão de alarme",
          "description": "Personalize o cartão de alarme do RUBISE e a configuração do painel na aba dedicada Cartão de alarme.",
          "open": "Abrir o Cartão de alarme"
        }
      },
      "guidedSetup": {
        "title": "Configuração guiada",
        "heading": "Executar a configuração guiada do alarme",
        "description": "Revise a qualquer momento a lista de verificação da configuração principal do alarme: usuários, zonas, sensores, modos de armação, notificações, destinos de ação, histórico e o Cartão de alarme inteligente.",
        "run": "Executar configuração guiada",
        "lastCompleted": "Última conclusão: {{time}}",
        "never": "nunca"
      },
      "warnings": {
        "title": "Avisos",
        "phoneDepartureReliability": "Aviso de confiabilidade da armação por saída do celular",
        "phoneDepartureReliabilityHelp": "Exiba novamente o aviso amarelo de configuração se ele foi dispensado na página de armação por saída do celular.",
        "showPhoneDepartureReliabilityAgain": "Exibir o aviso novamente"
      },
      "storageHealth": {
        "status": "Status",
        "needsAttention": "Requer atenção",
        "schema": "Esquema",
        "issues": "Problemas",
        "notCommitted": "Não confirmado",
        "classification": "Classificação",
        "lastMigration": "Última ponte legada",
        "committed": "Confirmado e verificado",
        "openRecovery": "Abrir backup e recuperação",
        "downloadDiagnostics": "Baixar diagnóstico seguro",
        "loadFailed": "A integridade do armazenamento está temporariamente indisponível.",
        "description": "Validação somente leitura do armazenamento ativo do RUBISE. A validação nunca reescreve, redefine nem migra dados.",
        "title": "Integridade do armazenamento",
        "valid": "Válido",
        "validate": "Validar agora",
        "recommended": "Recomendado",
        "categories": {
          "access": "Acesso ao armazenamento",
          "integrity": "Integridade do armazenamento",
          "general": "Validação do armazenamento",
          "schema": "Esquema ou migração",
          "orphaned": "Dados órfãos ou legados"
        },
        "unknownIssue": "O RUBISE encontrou uma condição de armazenamento que precisa de revisão.",
        "guidance": {
          "access": "Verifique as permissões de armazenamento do Home Assistant e o espaço livre em disco e valide novamente.",
          "orphaned": "Revise o item antes de aposentá-lo. Não remova o armazenamento ativo com base apenas no nome dele.",
          "schema": "Crie um backup e depois revise o diagnóstico da migração antes de alterar ou aposentar o armazenamento.",
          "integrity": "Baixe o diagnóstico seguro e restaure um backup em bom estado se a validação continuar falhando.",
          "general": "Baixe o diagnóstico seguro e revise os detalhes da validação antes de fazer alterações no armazenamento."
        },
        "retained": "Retida",
        "notPresent": "Não presente",
        "layout": "Estrutura do armazenamento",
        "migrationRecovery": "Recuperação pré-migração",
        "removeMigrationRecovery": "Remover a recuperação de migração",
        "removeRecoveryFailed": "Não foi possível remover a cópia de recuperação da migração.",
        "removeRecoveryPrompt": "Digite REMOVE MIGRATION RECOVERY para remover permanentemente a cópia de recuperação pré-migração retida.",
        "recoverAlarmState": "Recuperar o estado do alarme",
        "recoverAlarmStateHelp": "O alarme está em uma transição de armação. Isto retoma o temporizador ou conclui uma transição expirada; nunca arma antes do prazo.",
        "transitionRecoveryFailed": "Não foi possível recuperar o estado do alarme."
      },
      "navigation": {
        "interface": "Interface",
        "label": "Seções do sistema",
        "activitySaving": "Atividade e salvamento",
        "securityRecovery": "Segurança e recuperação",
        "systemDiagnostics": "Sistema e diagnóstico"
      },
      "help": {
        "title": "Guia das configurações do sistema",
        "description": "Os controles da interface alteram apenas a apresentação. Os controles de salvamento e de plataforma afetam o comportamento em segundo plano. Segurança e recuperação reúne a administração protegida, os backups, a validação do armazenamento e os registros de auditoria. Diagnóstico reúne informações de configuração e de execução. As configurações do RF Bridge agora ficam na aba RF Bridge."
      },
      "subtitle": "Organize as preferências da interface, a atividade e o salvamento, a segurança e a recuperação, e as ferramentas de diagnóstico.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Copiar diagnóstico seguro",
        "copied": "Copiado",
        "online": "Online",
        "connection": "Conexão",
        "states": {
          "synchronized": "Sincronizado",
          "reconciling": "Sincronizando",
          "conflict": "Revisão necessária",
          "stale": "É necessária uma verificação de revisão",
          "error": "Erro de sincronização",
          "offline": "Offline"
        },
        "notAvailable": "Indisponível",
        "reconcileNow": "Sincronizar agora",
        "keepLocal": "Manter edições locais",
        "lastChecked": "Última verificação de revisão",
        "lastReconciled": "Última reconciliação",
        "title": "Sincronização do painel",
        "revision": "Revisão da configuração",
        "conflictTitle": "Alterações externas detectadas",
        "discardLocal": "Descartar edições locais e sincronizar",
        "copyFailed": "Não foi possível copiar o diagnóstico de sincronização.",
        "conflictDescription": "Este painel tem edições não salvas. Manter as edições locais as reaplica sobre a configuração mais recente do servidor; descartar as remove.",
        "description": "Mantém a configuração e o estado ao vivo do alarme atualizados sem recarregar o painel nem descartar edições locais.",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Acesso pelo app RUBISE",
        "help": "Somente perfis de administrador do RUBISE em celulares pessoais ativos podem abrir a Configuração e o Histórico do alarme.",
        "allowUsers": "Permitir que perfis de Usuário abram a Configuração",
        "usersHelp": "Os administradores podem abrir os dois painéis. Os usuários em celulares pessoais ativos podem abrir a Configuração. Os convidados nunca têm acesso.",
        "configLockRecommendation": "Isto concede acesso total à configuração. O Bloqueio de configuração é recomendado para proteger as alterações. Os convidados nunca têm acesso.",
        "allowUsersHistory": "Permitir que perfis de Usuário abram o Histórico do alarme",
        "historyUsersHelp": "Exige que o Histórico do alarme esteja ativado. O acesso à Configuração é separado. Os convidados não têm acesso.",
        "options": {
          "all": "Acesso direto",
          "elevation": "Confirmação necessária",
          "disabled": "Não permitido"
        },
        "optionDescriptions": {
          "all": "Os perfis permitidos podem abrir diretamente.",
          "elevation": "Confirme com o desbloqueio do celular ou o PIN de administrador.",
          "disabled": "Não permitido"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Antes da restauração",
          "manual": "Snapshot manual",
          "recovery": "Snapshot de recuperação",
          "pre_import": "Antes da importação",
          "scheduled": "Snapshot agendado"
        }
      },
      "pushServices": {
        "title": "Serviços de push",
        "description": "Como os alertas na nuvem chegam aos celulares quando o RUBISE não está conectado ao Home Assistant. Cada celular escolhe em Configurações > Avançado > Prontidão do envio > Serviço de push. Os alertas têm criptografia de ponta a ponta, qualquer que seja o serviço que os transporte.",
        "saved": "Salvo. Os celulares agora podem escolher o projeto Firebase desta casa.",
        "removed": "Removido. Os celulares que o usam passam a Somente local até escolherem outro serviço.",
        "updated": "Atualizado.",
        "service": {
          "rubiseCloud": "Nuvem RUBISE",
          "homeFirebase": "Projeto Firebase desta casa",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Somente local"
        },
        "homeFirebase": {
          "title": "Projeto Firebase desta casa",
          "description": "O Home Assistant envia os alertas pelo seu próprio projeto Firebase, sem nenhum gateway do RUBISE no meio. O Google ainda os transporta.",
          "project": "Projeto",
          "sender": "Envia como",
          "remove": "Remover",
          "keyWarning": "A chave da conta de serviço pode enviar notificações em nome do seu projeto. O Home Assistant a mantém privada e nunca a mostra de novo nem a inclui em backups.",
          "keyFile": "Chave da conta de serviço (JSON)",
          "clientFile": "google-services.json",
          "save": "Usar este projeto"
        },
        "unifiedpush": {
          "title": "Permitir UnifiedPush",
          "description": "Os celulares podem usar um distribuidor UnifiedPush, como o ntfy, de modo que nenhum serviço do Google transporte os alertas. O endereço dele deve usar https."
        },
        "phones": {
          "title": "Celulares",
          "unavailable": "indisponível nesta casa"
        },
        "errors": {
          "projectMismatch": "Os dois arquivos pertencem a projetos Firebase diferentes.",
          "keyInvalid": "Esse não é um arquivo de chave de conta de serviço do Firebase.",
          "clientInvalid": "Esse google-services.json não tem um app Android para eu.rubise.homealarm.",
          "keyRefused": "O Google recusou esta chave. Verifique se ela ainda está ativa e pode enviar com o Firebase Cloud Messaging.",
          "googleUnreachable": "O Google não conseguiu verificar esta chave, então nada foi alterado. Verifique a conexão do Home Assistant com a internet e tente novamente.",
          "failed": "Não foi possível alterar os serviços de push. Tente novamente.",
          "filesRequired": "Escolha os dois arquivos.",
          "fileTooLarge": "Estes arquivos nunca têm mais de 64 KB.",
          "notJson": "Um dos arquivos não é um JSON válido."
        }
      },
      "safetyDisclaimer": "Aviso de segurança",
      "disclaimerAccepted": "Aceito em {{date}} (versão {{version}})",
      "disclaimerNotAccepted": "Ainda não aceito — revise em Configurações › Reparos"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Sensores RF integrados, pareamento e diagnóstico",
      "disabledNotice": "O RF Bridge integrado está desativado. Você ainda pode revisar os dados do registro e o diagnóstico aqui, mas o pareamento e as ações de ingestão ao vivo continuam bloqueados até você ativá-lo nas Configurações do RF Bridge.",
      "refreshed": "Dados do RF Bridge atualizados.",
      "views": {
        "overview": "Visão geral",
        "pairing": "Pareamento",
        "sensors": "Sensores",
        "importExport": "Importar / Exportar",
        "diagnostics": "Diagnóstico",
        "help": "Ajuda",
        "settings": "Configurações"
      },
      "navSections": "Seções do RF Bridge",
      "startPairing": "Iniciar pareamento",
      "refreshSensors": "Atualizar sensores",
      "exportSensors": "Exportar sensores",
      "downloadDiagnostics": "Baixar diagnóstico",
      "openLiveView": "Abrir visão ao vivo",
      "notices": {
        "liveOpened": "Atividade ao vivo dos sensores aberta.",
        "liveEnabled": "Atividade ao vivo dos sensores ativada.",
        "livePaused": "Atividade ao vivo dos sensores pausada.",
        "liveClosed": "Atividade ao vivo dos sensores fechada.",
        "liveRefreshed": "Atividade ao vivo dos sensores atualizada.",
        "pairingStarted": "Janela de pareamento iniciada{{suffix}}.",
        "manualCreated": "Sensor manual criado como {{sensorId}}.",
        "metadataUpdated": "Metadados do sensor atualizados.",
        "resetDone": "{{name}} foi redefinido no modo {{mode}}.",
        "codesUpdated": "Códigos atualizados.",
        "codesUpdatedResetRecommended": "Códigos atualizados. Recomenda-se uma redefinição do aprendizado em caso de mudanças significativas na assinatura.",
        "importFileLoaded": "Arquivo de importação {{name}} carregado. Valide-o antes de aplicar.",
        "invalidJson": "O arquivo selecionado não é um JSON válido.",
        "chooseImportFile": "Escolha primeiro um arquivo de importação.",
        "importPreviewUpdated": "Prévia da importação atualizada.",
        "importComplete": "Importação concluída. Adicionados: {{added}}, substituídos: {{replaced}}, ignorados: {{skipped}}.",
        "noExistingSignatureMatch": "Nenhuma assinatura existente correspondente",
        "exactSignatureMatch": "A assinatura exata já existe{{suffix}}",
        "overlappingSignatureMatch": "Existe uma assinatura sobreposta{{suffix}}",
        "onSensor": " em {{name}}",
        "anomalyUpdated": "Anomalia atualizada.",
        "anomaliesDismissed": "Anomalias descartadas.",
        "guidedPairingSaved": "O pareamento guiado salvou {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} foi removido do RF Bridge. Você pode restaurá-lo depois.",
        "resetLearningTitle": "Redefinir aprendizado",
        "resetLearningAndOverrideTitle": "Redefinir aprendizado e limpar substituição",
        "resetLearningMessage": "Isto mantém a propriedade e o tipo do usuário, mas limpa o estado de execução aprendido.",
        "resetLearningAndOverrideMessage": "Isto mantém a propriedade, mas limpa o estado de execução aprendido e a substituição do tipo do usuário.",
        "deleteSensorTitle": "Excluir sensor",
        "deleteSensorMessage": "Excluir {{name}}? Isto remove o sensor pareado e o modelo aprendido dele.",
        "editCodesTitle": "Editar códigos pareados",
        "editCodesMessage": "Alterar os códigos pareados pode quebrar o reconhecimento, invalidar o comportamento aprendido e talvez exija uma redefinição do aprendizado.",
        "editCodesAcknowledge": "Entendo que isto pode quebrar o reconhecimento",
        "fullReplaceTitle": "Importação com substituição total",
        "fullReplaceMessage": "Isto substituirá o conjunto atual de sensores pelos sensores importados.",
        "replaceAll": "Substituir tudo",
        "replaceAllTyped": "SUBSTITUIR TUDO",
        "currentSensors": "Sensores atuais: {{count}}",
        "currentSensors_one": "Sensores atuais: {{count}}",
        "incomingSensors": "Sensores recebidos: {{count}}",
        "incomingSensors_one": "Sensores recebidos: {{count}}",
        "replaceConflictsTitle": "Substituir sensores em conflito",
        "replaceConflictsMessage": "Isto pode sobrescrever sensores existentes que compartilham assinaturas sobrepostas com a importação.",
        "applyImport": "Aplicar importação",
        "sensorId": "ID do sensor: {{id}}",
        "type": "Tipo: {{type}}",
        "signature": "Assinatura: {{signature}}",
        "currentSignature": "Assinatura atual: {{signature}}",
        "typeToContinue": "Digite {{value}} para continuar",
        "lifecycleDone": "Ação do ciclo de vida do sensor RF concluída: {{action}}.",
        "lifecycleForget": "Esquecer a supressão",
        "lifecycleIrreversibleMessage": "Esta ação não pode restaurar automaticamente a configuração RF anterior.",
        "lifecyclePreviewFailed": "Falha na prévia do ciclo de vida do RF Bridge",
        "lifecyclePurge": "Excluir a configuração permanentemente",
        "lifecycleRestore": "Restaurar desativado",
        "lifecycleRestoreMessage": "Os registros derivados do RUBISE serão recriados sem autoridade de disparo.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Resumo do sistema",
        "systemSummaryDescription": "Inventário atual do RF Bridge e cobertura de reconhecimento.",
        "pairedSensors": "Sensores pareados",
        "manualOverrides": "Substituições manuais",
        "sensorsWithWarnings": "Sensores com avisos",
        "pairingStatus": "Status do pareamento",
        "pairingStatusDescription": "Estado atual do pareamento e resultado mais recente.",
        "pairingIdle": "Pareamento ocioso",
        "recentActivitySnapshot": "Instantâneo da atividade recente",
        "recentActivityDescription": "Sensores vistos mais recentemente na última atualização.",
        "noRecentActivity": "Nenhum instantâneo de atividade recente",
        "liveViewHint": "Use Sensores > Visão ao vivo para monitorar a atividade dos sensores em tempo real.",
        "sensorHealth": "Integridade dos sensores / avisos",
        "sensorHealthDescription": "Grupos de avisos abertos e sensores que precisam de revisão.",
        "diagnosticsHint": "Os detalhes avançados de anomalias e aprendizado estão disponíveis em Diagnóstico.",
        "quickActions": {
          "title": "Ações rápidas",
          "description": "Ações comuns de manutenção do RF Bridge.",
          "pair": {
            "title": "Parear um sensor",
            "description": "Abra a janela de pareamento e ensine um novo sensor RF."
          },
          "sensors": {
            "title": "Revisar sensores",
            "description": "Pesquise, inspecione e gerencie os sensores RF pareados."
          },
          "importExport": {
            "title": "Backup ou restauração",
            "description": "Exporte os sensores RF pareados ou valide um arquivo de importação."
          },
          "diagnostics": {
            "title": "Diagnóstico",
            "description": "Revise os avisos e baixe o diagnóstico do RF Bridge."
          }
        },
        "quickActionsDescription": "Ações comuns de manutenção do RF Bridge.",
        "remaining": "{{seconds}} s restantes",
        "status": {
          "title": "Status do RF Bridge",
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
          "emptyTitle": "Nenhum instantâneo de atividade recente",
          "emptyDescription": "Use Sensores > Visão ao vivo para monitorar a atividade dos sensores em tempo real."
        },
        "noWarnings": "Nenhum aviso de sensor do RF Bridge.",
        "warningGroups": {
          "mappingPending": "Aberto/fechado ainda não conhecido",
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
        "title": "Atividade ao vivo dos sensores",
        "description": "Acionamentos de sensores em tempo real enquanto esta gaveta está aberta.",
        "emptyTitle": "Ainda não há atividade ao vivo de sensores",
        "emptyDescription": "Acione um sensor enquanto esta gaveta estiver aberta para ver a atividade aparecer aqui."
      },
      "importExport": {
        "exportTitle": "Exportar",
        "exportDescription": "Baixe os sensores pareados atuais ou um instantâneo de diagnóstico.",
        "exportSensors": "Exportar sensores",
        "downloadDiagnostics": "Baixar diagnóstico",
        "importTitle": "Importar",
        "importDescription": "Selecione um arquivo JSON de sensores e valide-o antes de aplicar.",
        "chooseJson": "Escolher JSON de sensores",
        "validateImport": "Validar importação",
        "previewTitle": "Prévia / aplicar",
        "previewDescription": "Revise as alterações recebidas e escolha como aplicá-las.",
        "safe": "Seguros",
        "duplicates": "Duplicados",
        "conflicts": "Conflitos",
        "addSafe": "Adicionar seguros",
        "replaceConflicts": "Substituir conflitos",
        "fullReplace": "Substituição total",
        "fullReplaceWarning": "A substituição total remove e substitui os sensores existentes.",
        "applyImport": "Aplicar importação",
        "noPreviewTitle": "Ainda não há prévia da importação",
        "noPreviewDescription": "Escolha um arquivo e valide-o para ver a prévia das alterações.",
        "table": {
          "nameId": "Nome / ID",
          "type": "Tipo",
          "action": "Ação",
          "reason": "Motivo"
        },
        "backup": {
          "title": "Backup",
          "description": "Exporte os sensores RF pareados ou baixe um instantâneo de diagnóstico."
        },
        "restore": {
          "title": "Restauração",
          "description": "Escolha um arquivo JSON de sensores e valide-o antes de aplicar as alterações."
        },
        "noPreview": "Ainda não há prévia da importação."
      },
      "diagnostics": {
        "emptyTitle": "Nenhum diagnóstico carregado",
        "emptyDescription": "Use atualizar ou baixar para carregar o instantâneo de diagnóstico mais recente.",
        "snapshotSummary": "Resumo do instantâneo",
        "snapshotDescription": "Ambiente do Home Assistant e totais do instantâneo do RF Bridge.",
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
        "sensorSummaryDescription": "Sensores pareados com os grupos de avisos atuais.",
        "anomalies": "Anomalias",
        "codeEvidence": "Evidência de código",
        "sliceEmpty": "Fatia vazia",
        "downloadTitle": "Baixar / diagnóstico bruto",
        "downloadDescription": "Baixe o instantâneo ou inspecione o payload bruto do diagnóstico.",
        "downloadJson": "Baixar JSON do diagnóstico",
        "rawJson": "JSON bruto do diagnóstico",
        "snapshot": {
          "title": "Resumo do instantâneo"
        },
        "warnings": {
          "title": "Avisos dos sensores"
        },
        "dominantCodesDescription": "Códigos RF observados com mais frequência no instantâneo de diagnóstico atual.",
        "noDominantCodes": "Nenhum código RF dominante neste instantâneo.",
        "showingTopCodes": "Mostrando os principais códigos RF.",
        "anomalyReview": {
          "title": "Revisão de anomalias",
          "description": "Revise os códigos RF que parecem relacionados aos sensores pareados, mas não são códigos de disparo confiáveis.",
          "empty": "Nenhuma anomalia RF não resolvida.",
          "unresolved": "Não resolvida",
          "associated": "Associada",
          "dismissed": "Descartada",
          "doesNotTrigger": "Não dispara o alarme",
          "associateNonTriggering": "Associar como código que não dispara",
          "dismiss": "Descartar",
          "restore": "Restaurar",
          "unassociate": "Desassociar",
          "markAsBattery": "Marcar como bateria",
          "markAsTamper": "Marcar como violação",
          "autoEvidenceNote": "A evidência automática só marca possíveis códigos complementares ou de status. Um tipo de violação ou de status precisa ser confirmado manualmente ou por evidência explícita do dispositivo. O RF Bridge não consegue detectar bateria fraca.",
          "seenInLastActivations": "Visto em {{count}} das últimas {{total}} ativações aceitas",
          "seenInLastActivations_one": "Visto em {{count}} das últimas {{total}} ativações aceitas"
        }
      },
      "detail": {
        "selectTitle": "Selecione um sensor",
        "selectDescription": "Escolha um sensor da lista para inspecioná-lo aqui.",
        "summary": "Resumo",
        "summaryDescription": "Gerencie a identidade do sensor e os metadados de substituição.",
        "name": "Nome",
        "nameHelp": "Nome de exibição mostrado no painel",
        "userTypeOverride": "Substituição do tipo do usuário",
        "userTypeOverrideHelp": "Substituição manual opcional. Deixe sem definir para manter o comportamento inferido.",
        "useInferredType": "Usar o tipo inferido",
        "sensorId": "ID do sensor",
        "effectiveType": "Tipo efetivo",
        "userType": "Tipo do usuário",
        "inherited": "Herdado",
        "inferredType": "Tipo inferido",
        "managedZone": "Zona gerenciada",
        "managedOrigin": "Origem gerenciada",
        "confidence": "Confiança",
        "created": "Criado",
        "saveChanges": "Salvar alterações",
        "resetChanges": "Redefinir alterações",
        "alarmRouting": "Roteamento do alarme",
        "alarmRoutingDescription": "Como este sensor é avaliado atualmente pelo fluxo do alarme.",
        "alarmState": "Estado do alarme",
        "currentArmMode": "Modo de armação atual",
        "triggerPathNow": "Caminho de disparo agora",
        "blockReason": "Motivo do bloqueio",
        "noTriggerContext": "Nenhum contexto de disparo ativo",
        "blocked": "Bloqueado",
        "notBlocked": "Não bloqueado",
        "recognition": "Reconhecimento",
        "recognitionDescription": "Autoridade de disparo atual e integridade do reconhecimento.",
        "recognitionMode": "Modo de reconhecimento",
        "triggerGate": "Porta de disparo",
        "totalAttempts": "Total de tentativas",
        "recognizedBursts": "Rajadas reconhecidas",
        "suppressionRatio": "Taxa de supressão",
        "lastSuppressedReason": "Último motivo de supressão",
        "triggerCapableCodes": "Códigos capazes de disparar",
        "triggerCapableHelp": "Códigos com permissão para disparar este sensor",
        "associatedOnlyCodes": "Códigos somente associados",
        "associatedOnlyHelp": "Códigos próprios que não são âncoras iniciais de disparo",
        "stateLearning": "Aprendizado de estado",
        "stateLearningDescription": "Faixas de estado da porta, semântica e evidência de transição.",
        "stateKind": "Tipo de estado",
        "learningStatus": "Status do aprendizado",
        "semanticMapping": "Mapeamento semântico",
        "mappingReady": "Mapeamento pronto",
        "mappingSource": "Origem do mapeamento",
        "transitions": "Transições",
        "longIdleResolutions": "Resoluções de longa inatividade",
        "bucketA": "Sinal A",
        "bucketAHelp": "Faixa A de estado atual",
        "bucketB": "Sinal B",
        "bucketBHelp": "Faixa B de estado atual",
        "seedBucketA": "Sementes da faixa A",
        "seedBucketAHelp": "Sementes iniciais de pareamento do lado A",
        "seedBucketB": "Sementes da faixa B",
        "seedBucketBHelp": "Sementes iniciais de pareamento do lado B",
        "noStateTitle": "Sem modelo de estado persistente",
        "noStateDescription": "Este sensor não expõe um modelo de estado persistente no momento.",
        "diagnosticsSummary": "Resumo do diagnóstico",
        "diagnosticsSummaryDescription": "Um resumo simples de sinais de execução mais profundos. Os detalhamentos completos ficam em Diagnóstico.",
        "anomaliesDetected": "Anomalias detectadas",
        "recognitionSuppressions": "Supressões de reconhecimento",
        "sliceEmptyCount": "Contagem de fatia vazia",
        "advancedDiagnostics": "Diagnóstico avançado",
        "availableInDiagnostics": "Disponível em Diagnóstico",
        "viewDiagnostics": "Ver diagnóstico",
        "codes": "Códigos",
        "codesDescription": "Grupos de códigos de propriedade e de disparo, somente leitura.",
        "primarySignatureCodes": "Códigos primários / de assinatura",
        "primarySignatureHelp": "Âncoras primárias de propriedade",
        "baseline": "Linha de base",
        "baselineHelp": "Códigos de linha de base próprios",
        "triggerCapable": "Capazes de disparar",
        "triggerCapableInitialHelp": "Âncoras iniciais de disparo",
        "secondaryAssociated": "Secundários / associados",
        "secondaryAssociatedHelp": "Códigos próprios que não disparam",
        "editPairedCodes": "Editar códigos pareados",
        "actionsDescription": "Operações de manutenção seguras, sensíveis e perigosas.",
        "safe": "Seguro",
        "sensitive": "Sensível",
        "dangerous": "Perigoso",
        "saveNameType": "Salvar nome/tipo",
        "resetLearning": "Redefinir aprendizado",
        "resetLearningAndOverride": "Redefinir aprendizado e limpar substituição",
        "deleteSensor": "Excluir sensor",
        "openClosedOverride": "Substituição de aberto / fechado",
        "needsBothSides": "Precisa antes dos dois lados da porta, A e B",
        "mappingConfidence": "Confiança {{confidence}} - {{reason}}",
        "unmapped": "sem mapeamento",
        "swap": "Inverter",
        "automatic": "Automático",
        "lastSeen": "Visto por último",
        "primaryCodes": "Códigos primários",
        "secondaryCodes": "Códigos secundários",
        "acceptedValues": "Valores aceitos"
      },
      "codeList": {
        "none": "Nenhum",
        "codes": "Códigos",
        "copied": "{{title}} copiado"
      },
      "signature": {
        "title": "Editar códigos pareados",
        "warning": "As alterações na assinatura podem quebrar o reconhecimento, invalidar o comportamento aprendido e talvez exijam depois uma redefinição do aprendizado.",
        "currentSignature": "Assinatura atual",
        "currentBaseline": "Linha de base atual",
        "currentTriggerCodes": "Códigos atuais capazes de disparar",
        "proposedSignature": "Assinatura proposta",
        "added": "Adicionado",
        "removed": "Removido",
        "validation": "Validação",
        "valid": "A assinatura parece válida",
        "invalid": "A assinatura não pode ficar vazia",
        "likelyConflicts": "Prováveis conflitos",
        "exact": "exata",
        "overlap": "sobreposição",
        "acknowledge": "Entendo que isto pode quebrar o reconhecimento",
        "typeUpdate": "Digite UPDATE para continuar",
        "saveCodes": "Salvar códigos",
        "discardConfirm": "Descartar as alterações não salvas da assinatura?"
      },
      "time": {
        "never": "Nunca",
        "none": "Nenhum",
        "noRecentActivity": "Nenhuma atividade recente",
        "justNow": "Agora há pouco",
        "secondsAgo": "há {{count}} s",
        "secondsAgo_one": "há {{count}} s",
        "minutesAgo": "há {{count}} min",
        "minutesAgo_one": "há {{count}} min",
        "hoursAgo": "há {{count}} h",
        "hoursAgo_one": "há {{count}} h"
      },
      "warnings": {
        "mappingPending": {
          "label": "Aberto/fechado ainda não conhecido",
          "description": "Este sensor ainda precisa de revisão antes que o RUBISE possa classificar totalmente a atividade RF dele.",
          "effect": "O sensor pode ser reconhecido, mas alguns comportamentos podem ainda não ser confiáveis.",
          "recommendedAction": "Abra Sensores e revise o mapeamento do sensor."
        },
        "modeBlocked": {
          "label": "Bloqueado pelo modo",
          "description": "Este sensor tem atividade bloqueada em um ou mais modos do alarme.",
          "effect": "A atividade pode ser ignorada nos modos em que o sensor não tem permissão para disparar.",
          "recommendedAction": "Revise as configurações de modo do sensor e as atribuições de zona."
        },
        "suppressed": {
          "label": "Filtrado",
          "description": "Este sensor tem atividade que está filtrada no momento pelas regras de segurança do RF Bridge.",
          "effect": "A atividade filtrada não será promovida a um disparo confiável.",
          "recommendedAction": "Abra o Diagnóstico e revise a atividade RF recente antes de mudar o comportamento."
        },
        "needsReview": {
          "label": "Requer revisão",
          "description": "Este sensor tem comportamento aprendido ou metadados que devem ser verificados.",
          "effect": "O RUBISE pode continuar funcionando, mas o sensor pode não estar classificado da melhor forma.",
          "recommendedAction": "Abra Sensores e confirme o tipo, o cômodo e o comportamento de disparo do sensor."
        },
        "noTriggerAnchor": {
          "label": "Sem âncora de disparo",
          "description": "O RUBISE não identificou um código RF confiável e capaz de disparar para este sensor.",
          "effect": "O sensor pode não conseguir disparar o alarme até que um código confiável seja aprendido.",
          "recommendedAction": "Acione o sensor normalmente ou pareie-o de novo para que o RUBISE aprenda o código correto."
        },
        "common": {
          "whatItMeans": "O que significa:",
          "effect": "Efeito:",
          "recommendedAction": "O que fazer:"
        },
        "anomaly": {
          "label": "Anomalia",
          "description": "Este sensor emite códigos RF que não correspondem ao comportamento normal aprendido dele.",
          "effect": "Alguns códigos podem representar violação, restauração, status ou sinais específicos do dispositivo.",
          "recommendedAction": "Revise o Diagnóstico e decida se os códigos extras devem continuar somente associados ou ser promovidos após evidências repetidas."
        },
        "override": {
          "label": "Substituição",
          "description": "Este sensor tem configurações manuais que substituem o comportamento aprendido do RF Bridge.",
          "effect": "As escolhas manuais têm prioridade sobre o aprendizado automático.",
          "recommendedAction": "Revise o sensor se a substituição não for mais necessária."
        },
        "sliceEmpty": {
          "label": "Fatia vazia",
          "description": "O RUBISE não conseguiu derivar uma fatia de ativação útil da atividade RF recente.",
          "effect": "O aprendizado e o diagnóstico podem ter menos evidências para este sensor.",
          "recommendedAction": "Acione o sensor de novo e revise o Diagnóstico se o aviso continuar."
        },
        "codeEvidence": {
          "label": "Evidência de código",
          "description": "Este sensor tem evidências de códigos RF que ainda não são fortes o bastante para promoção automática.",
          "effect": "O RUBISE manterá o código com cautela até que atividades repetidas confirmem a função dele.",
          "recommendedAction": "Use o sensor normalmente e avalie se o código deve continuar somente associado."
        }
      },
      "status": {
        "idle": "Ocioso",
        "success": "Sucesso",
        "failed": "Falhou",
        "duplicate": "Duplicado",
        "latestOutcome": "Último resultado do pareamento",
        "warning": "Aviso",
        "review": "Requer revisão",
        "confirm": "Confirmar"
      },
      "warningFilters": {
        "override": "Substituição",
        "mapping_pending": "Aberto/fechado ainda não conhecido",
        "suppressed": "Filtrado",
        "mode_blocked": "Bloqueado pelo modo",
        "unresolved": "Não resolvida",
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
        "description": "Pesquise, filtre e inspecione os sensores pareados.",
        "searchPlaceholder": "Pesquisar nome, ID ou códigos",
        "type": "Tipo",
        "warning": "Aviso",
        "sort": "Ordenar",
        "liveViewOpen": "Visão ao vivo aberta",
        "resetFilters": "Redefinir filtros",
        "filtersActive": "Filtros ativos",
        "clearFilters": "Limpar filtros",
        "activeSearch": "Pesquisa: {{value}}",
        "activeType": "Tipo: {{value}}",
        "activeWarning": "Aviso: {{value}}",
        "noMatch": "Nenhum sensor corresponde aos filtros atuais",
        "noMatchDescription": "Tente limpar a pesquisa ou os filtros de aviso.",
        "backToSensors": "Voltar aos sensores",
        "empty": {
          "title": "Ainda não há sensores RF pareados",
          "description": "Inicie o pareamento para ensinar um novo sensor RF de porta, PIR, controle remoto ou desconhecido."
        },
        "details": {
          "triggerCapableCodes": "Códigos capazes de disparar",
          "triggerCapableDescription": "Códigos confiáveis para ativar este sensor RF.",
          "associatedCodes": "Códigos associados que não disparam",
          "associatedDescription": "Códigos relacionados a este sensor, como violação, supervisão, status ou sinais secundários desconhecidos. Eles não disparam o alarme.",
          "unresolvedAnomalies": "Anomalias não resolvidas",
          "noAssociatedCodes": "Nenhum código associado que não dispara.",
          "noUnresolvedAnomalies": "Nenhuma anomalia não resolvida."
        },
        "lifecycleRemovedTitle": "Sensores RF removidos",
        "lifecycleRemovedBody": "O RF Bridge mantém esses registros para que possam ser restaurados com segurança. Os sensores restaurados continuam desativados.",
        "lifecycleSuppressedTitle": "Assinaturas RF suprimidas",
        "lifecycleSuppressedBody": "Esqueça uma assinatura suprimida para permitir que o mesmo dispositivo RF seja pareado de novo."
      },
      "pairing": {
        "control": "Controle do pareamento",
        "controlDescription": "Inicie uma janela de pareamento e acompanhe o estado atual dela.",
        "window": "Janela de pareamento",
        "windowHelp": "O padrão é {{defaultSeconds}} s. Você pode escolher uma janela por sessão entre {{minSeconds}} s e {{maxSeconds}} s.",
        "finalizing": "Finalizando - aceitando rajadas tardias por {{seconds}} s",
        "active": "Pareamento ativo - {{remaining}} s restantes de uma janela de {{window}} s",
        "notRunYet": "Nenhum pareamento foi executado ainda.",
        "manualAdd": "Adicionar sensor manualmente",
        "manualAddDescription": "Alternativa somente avançada para adicionar um sensor diretamente a partir de códigos conhecidos.",
        "optionalDisplayName": "Nome de exibição opcional",
        "typeOverride": "Substituição de tipo",
        "unknownUnset": "Desconhecido / não definido",
        "signatureCodes": "Códigos da assinatura",
        "signaturePlaceholder": "Um código por linha, ou separados por vírgula",
        "signatureHelp": "Adicione apenas os códigos próprios da assinatura. O ID do sensor é gerado automaticamente.",
        "result": "Resultado do pareamento",
        "resultDescription": "Último resultado do pareamento e grupos de códigos próprios.",
        "diagnostics": "Diagnóstico do pareamento",
        "diagnosticsDescription": "Seleção do vencedor e resumo do perfil de pareamento.",
        "summaryMode": "Modo",
        "summaryWinnerReject": "Vencedor / rejeitado",
        "summaryCoverage": "Cobertura",
        "summaryMargin": "Margem",
        "stateAnchorPrimaryCodes": "Códigos primários âncora de estado",
        "familyAuxiliaryCodes": "Códigos auxiliares da família",
        "companionOnlyCodes": "Códigos somente complementares",
        "rawPairingProfile": "Perfil de pareamento bruto",
        "lastCreated": "O último pareamento criou {{sensor}}",
        "lastDuplicate": "O último pareamento correspondeu a um sensor existente.",
        "lastFailed": "O último pareamento falhou: {{reason}}",
        "pairedWithAuxiliary": "Pareado com códigos auxiliares",
        "pairedAsDoorFamilySensor": "Pareado como sensor da família de portas",
        "pairedAsSimpleSensor": "Pareado como sensor simples",
        "matchedExistingSensor": "Correspondeu ao sensor existente {{sensor}}",
        "failedGeneric": "Falha no pareamento.",
        "openSensor": "Abrir sensor",
        "openExistingSensor": "Abrir sensor existente",
        "pairAnother": "Parear outro",
        "openDiagnostics": "Abrir diagnóstico",
        "title": "Parear sensor RF",
        "description": "Abra uma janela temporária de aprendizado e acione um sensor RF.",
        "disabled": "Pareamento indisponível enquanto o RF Bridge está desativado.",
        "status": {
          "idle": "Ocioso",
          "listening": "Escutando",
          "success": "Sucesso",
          "failed": "Falhou",
          "duplicate": "Duplicado"
        },
        "profile": {
          "title": "O que você está pareando?",
          "auto": {
            "label": "Automático / Detecção inteligente",
            "description": "O RUBISE analisa a atividade RF e decide automaticamente o melhor modelo de sensor. Este é o padrão e funciona bem para a maioria dos sensores."
          },
          "doorContact": {
            "label": "Sensor de porta / contato",
            "description": "Use para sensores de aberto/fechado, como portas, janelas, portões, gavetas ou sensores de contato. O RUBISE exigirá evidência dos dois estados antes de salvá-lo como um sensor de porta confiável."
          },
          "pirMotion": {
            "label": "Sensor PIR / de movimento",
            "description": "Use para sensores de movimento. O RUBISE espera ativações repetidas no estilo de movimento, sem estados persistentes de aberto/fechado."
          },
          "remoteOther": {
            "label": "Controle remoto / Botão / Outro",
            "description": "Use para controles remotos, botões de pânico, campainhas, sensores de disparo único ou dispositivos RF desconhecidos. O RUBISE evitará tratar isto como um sensor de porta/contato, a menos que você o revise depois."
          }
        },
        "instructions": {
          "auto": "Use a lógica de pareamento automático existente. Ideal quando você não tem certeza ou quando o sensor tem um comportamento RF incomum.",
          "doorContact": "Para sensores de porta/contato, conclua 3 ciclos completos de abrir/fechar durante o pareamento. Espere de 2 a 3 segundos entre cada movimento para que o RUBISE separe com clareza os estados.\n\nExemplo:\nAbrir -> esperar 2-3 s -> Fechar -> esperar 2-3 s -> Abrir -> esperar 2-3 s -> Fechar -> esperar 2-3 s -> Abrir -> esperar 2-3 s -> Fechar\n\nNão pareie um sensor de porta com apenas um movimento. O RUBISE precisa dos dois estados para usá-lo com segurança como sensor de porta/contato.",
          "pirMotion": "Acione o sensor de movimento várias vezes durante o pareamento. Espere alguns segundos entre os acionamentos se o sensor tiver um intervalo de espera.",
          "remoteOther": "Use isto para controles remotos, botões, campainhas, botões de pânico ou dispositivos RF que não representam um estado persistente de aberto/fechado."
        },
        "lastNeedsReview": "O último pareamento requer revisão: {{reason}}",
        "confirm": {
          "title": "Novo sensor RF encontrado",
          "detectedType": "Tipo detectado",
          "expectedProfile": "Perfil esperado",
          "triggerCapableCodes": "Códigos capazes de disparar",
          "nonTriggeringCodes": "Códigos somente associados / que não disparam",
          "stateMapping": "Mapeamento do estado aberto/fechado",
          "warnings": "Avisos"
        },
        "review": {
          "title": "O pareamento requer revisão"
        },
        "validation": {
          "autoMode": "O modo automático manteve o comportamento de pareamento existente.",
          "guidedConfirmRequired": "Revise o sensor RF detectado antes de salvá-lo.",
          "doorTwoStateConfirmed": "O pareamento de porta/contato encontrou evidência confiável dos dois estados.",
          "pirStatelessTriggerConfirmed": "O pareamento no estilo de movimento encontrou evidência confiável de disparo.",
          "remoteStatelessTriggerConfirmed": "O pareamento de controle remoto/botão encontrou evidência confiável de disparo.",
          "doorMissingSecondState": "Pareamento de porta incompleto. O RUBISE detectou apenas um estado confiável da porta, então não o salvou como um sensor de porta/contato confiável.",
          "doorSemanticMappingAmbiguous": "O mapeamento do estado da porta é ambíguo. Confirme os lados aberto/fechado antes de confiar nele como sensor de porta/contato.",
          "doorSecondSideOnlyAnomaly": "O segundo lado da porta só apareceu como anomalia ou evidência que não dispara.",
          "doorNoTriggerAnchor": "O pareamento da porta não encontrou um código âncora capaz de disparar.",
          "pirLooksTwoState": "Isto se parece mais com um sensor de porta/contato do que com um sensor de movimento PIR.",
          "pirNoReliableTrigger": "O pareamento do PIR não encontrou um código de disparo confiável.",
          "remoteLooksTwoState": "Isto se parece mais com um sensor de porta/contato do que com um controle remoto/botão.",
          "ownerConflict": "O pareamento encontrou códigos que parecem pertencer a outro sensor.",
          "duplicateSensor": "O pareamento correspondeu a um sensor existente.",
          "notEnoughEvidence": "O pareamento não coletou evidências RF confiáveis suficientes."
        },
        "actions": {
          "tryAgain": "Tentar parear de novo",
          "saveAsUnknown": "Salvar como sensor desconhecido / sem estado",
          "saveForReview": "Salvar somente para revisão",
          "confirmSave": "Confirmar e salvar",
          "saveAsPirAnyway": "Salvar como PIR mesmo assim",
          "saveAsRemoteAnyway": "Salvar como controle remoto/botão mesmo assim"
        },
        "lastPendingConfirmation": "O último pareamento está pronto para confirmar: {{reason}}",
        "sharedCodesWarning": "Também usados por outro sensor: {{codes}}. Estes códigos nunca disparam este sensor.",
        "openSettings": "Abrir configurações de RF",
        "signalsHeard": "Sinais ouvidos: {{count}}",
        "failure": {
          "noSignal": "O RUBISE não ouviu nenhum sinal. Verifique se o módulo RF está online, aproxime o sensor e tente de novo.",
          "tooFew": "O RUBISE não ouviu sinais claros suficientes. Acione o sensor 3 ou 4 vezes, com alguns segundos de intervalo, e tente de novo."
        },
        "doorNow": {
          "question": "A porta está aberta ou fechada agora?",
          "help": "Assim o RUBISE sabe qual sinal significa aberto, e fechar a porta nunca vai parecer uma abertura.",
          "notSure": "Não sei",
          "savedOpen": "Salvo: a porta está aberta.",
          "savedClosed": "Salvo: a porta está fechada."
        }
      },
      "actions": {
        "startPairing": "Iniciar pareamento",
        "openSensors": "Abrir sensores",
        "openImportExport": "Abrir importar / exportar",
        "openDiagnostics": "Abrir diagnóstico",
        "openLiveView": "Abrir visão ao vivo",
        "openSystemSettings": "Abrir as configurações do RF Bridge",
        "openDiagnosticsFiltered": "Abrir Diagnóstico",
        "openSensorsFiltered": "Abrir Sensores",
        "openSensor": "Abrir sensor",
        "dismissAllAnomalies": "Descartar todas as anomalias",
        "openSettings": "Abrir configurações"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Expor os sensores binários do RF Bridge",
          "description": "Cria entidades binary_sensor do Home Assistant para os sensores integrados do RF Bridge. Desative se quiser que o RUBISE gerencie os sensores RF apenas internamente.",
          "warningDuplicateAvoidance": "Os sensores do RF Bridge continuam gerenciados na aba RF Bridge de qualquer forma. Desative a exposição para evitar linhas duplicadas de binary_sensor no Home Assistant."
        },
        "title": "Configurações do RF Bridge",
        "status": {
          "title": "Status da execução",
          "description": "Status somente leitura da execução integrada, da emissão de eventos de compatibilidade externos, dos sensores pareados e das rajadas retidas."
        },
        "pairing": {
          "title": "Pareamento e retenção",
          "description": "Ajuste a janela de aprendizado, o período de segurança para rajadas tardias e a capacidade de rajadas de diagnóstico."
        },
        "runtime": {
          "title": "Execução e integrações externas",
          "description": "Controle a entrada integrada, a emissão de eventos de compatibilidade externos e as entidades opcionais do Home Assistant."
        },
        "description": "Configure a entrada RF integrada, a emissão de eventos de compatibilidade externos, as janelas de pareamento e a capacidade de diagnóstico retida."
      },
      "disabled": {
        "title": "O RF Bridge está desativado",
        "description": "Os sensores RF e os diagnósticos salvos continuam disponíveis. O pareamento e a ingestão ao vivo exigem ativar a execução do RF Bridge integrado."
      },
      "codeKinds": {
        "batteryLow": "Bateria fraca",
        "tamper": "Violação",
        "supervision": "Supervisão",
        "status": "Código de status",
        "unknownSecondary": "Código secundário desconhecido",
        "other": "Outro código",
        "associated": "Código associado",
        "trigger": "Código de disparo",
        "unknownCompanion": "Código complementar desconhecido",
        "possibleCompanion": "Possível código complementar",
        "possibleStatusCompanion": "Possível código de status / complementar",
        "possibleBatteryStatusCompanion": "Possível complemento de bateria/status",
        "possibleTamperStatusCompanion": "Possível complemento de violação/status"
      },
      "help": {
        "actions": {
          "openPairing": "Abrir Pareamento",
          "openSensors": "Abrir Sensores",
          "openDiagnostics": "Abrir Diagnóstico",
          "openSystem": "Abrir as configurações do Sistema",
          "openImportExport": "Abrir Importar / Exportar"
        },
        "registry": {
          "services": "Serviços do RF Bridge",
          "sensorTypes": "Tipos de sensores RF gerenciados",
          "warningCategories": "Categorias de avisos de diagnóstico",
          "compatibilityEvents": "Eventos de compatibilidade opcionais",
          "pairingProfiles": "Perfis de pareamento compatíveis com esta versão",
          "anomalyActions": "Ações de revisão de anomalias disponíveis"
        },
        "sections": {
          "setup": {
            "title": "Configuração inicial",
            "points": {
              "1": "Conecte e valide o receptor ou a ponte ESPHome no Home Assistant.",
              "2": "Ative o RF Bridge integrado nas configurações do Sistema.",
              "3": "Escolha se os eventos de compatibilidade independentes devem ser consumidos durante a migração.",
              "4": "Evite executar fluxos autoritativos duplicados que ingerem o mesmo quadro duas vezes.",
              "5": "Abra o Diagnóstico e confirme que as observações chegam antes de começar o pareamento."
            },
            "summary": "Ative uma única execução autoritativa e verifique se a recepção RF está limpa.",
            "intro": "Comece pela recepção do hardware, depois ative o gerenciador integrado e só então pareie os sensores do alarme."
          },
          "pairing": {
            "title": "Guia de pareamento",
            "points": {
              "1": "Contato de porta: comece fechado, inicie o pareamento de Contato de porta e depois abra e feche várias vezes.",
              "2": "PIR: deixe-o se estabilizar, inicie o pareamento de Movimento PIR e depois gere várias ativações de movimento espaçadas.",
              "3": "Controle remoto: inicie o pareamento de Controle remoto / Outro e pressione repetidamente apenas o botão pretendido.",
              "4": "Revise os códigos de disparo primários e as evidências secundárias/de status antes de confirmar.",
              "5": "Uma assinatura duplicada é rejeitada porque uma identidade RF não pode pertencer com segurança a dois registros.",
              "6": "Se a captura estiver ruidosa ou ambígua, cancele e repita em vez de forçar um mapeamento."
            },
            "summary": "Capture ações físicas deliberadas e repetidas dentro de uma janela de pareamento limitada.",
            "intro": "Pareie um dispositivo por vez em um ambiente de RF silencioso e use o perfil correspondente."
          },
          "troubleshooting": {
            "title": "Solução de problemas",
            "summary": "Localize as falhas verificando, em ordem, o transporte, a propriedade, o aprendizado e a política.",
            "points": {
              "1": "Sem atividade: verifique a energia do receptor, os logs, a frequência, o suporte ao protocolo, a antena e a configuração de ingestão.",
              "2": "O pareamento não encontra nada: aproxime-se, aumente as repetições deliberadas e reduza o tráfego RF próximo.",
              "3": "Duplicata rejeitada: localize o proprietário existente em vez de criar um segundo registro.",
              "4": "Reconhecido, mas sem alarme: verifique a autoridade de disparo, o estado ativado do sensor, a zona, o modo e o estado atual do alarme.",
              "5": "Estado aberto/fechado errado: repita testes direcionais limpos e revise a evidência de mapeamento.",
              "6": "Anomalias demais: verifique o ruído do receptor e a posição do hardware antes de classificar códigos manualmente."
            },
            "intro": "Comece pelo receptor e avance pelo fluxo, em vez de mudar várias configurações de uma vez."
          },
          "esphome": {
            "title": "Relação com o ESPHome",
            "points": {
              "1": "Use o serviço documentado de ingestão RF do RUBISE ou a ponte de eventos compatível.",
              "2": "Mantenha os segredos na configuração do ESPHome/Home Assistant, nunca nos diagnósticos nem nas exportações de RF.",
              "3": "Valide o YAML do ESPHome gerado antes de gravar e teste a recepção antes de ativar as zonas do alarme."
            },
            "summary": "O ESPHome pode transportar observações RF; o RUBISE continua sendo a autoridade de reconhecimento.",
            "intro": "Um receptor ESPHome pode expor os dados capturados ao Home Assistant e ao RUBISE sem ser dono das decisões do alarme."
          },
          "what": {
            "title": "O que o RF Bridge faz",
            "summary": "Conecta sensores comuns de 433 MHz ao fluxo gerenciado do alarme do RUBISE.",
            "points": {
              "1": "Use-o com contatos de porta, sensores de movimento PIR, controles remotos e outros dispositivos RF unidirecionais compatíveis.",
              "2": "O RF costuma ser sem autenticação e unidirecional. Trate-o como uma entrada do alarme, não como prova de identidade.",
              "3": "O RF Bridge não substitui os usuários, as zonas, os modos, o Gerenciador de sensores nem a máquina de estados do alarme."
            },
            "intro": "O RF Bridge integrado recebe observações de rádio, agrupa rajadas, reconhece dispositivos pareados e emite atividade normalizada de sensores."
          },
          "sensorManagement": {
            "title": "Gerenciar sensores RF",
            "points": {
              "1": "Um registro de sensor RF pareado guarda os metadados de reconhecimento e aprendizado.",
              "2": "Um registro do Gerenciador de sensores controla o nome, o tipo, o estado ativado, a zona e o comportamento do alarme.",
              "3": "Um binary_sensor opcional do Home Assistant é uma projeção de conveniência, não a fonte de verdade do RF.",
              "4": "Excluir ou desativar uma camada não implica que todas as outras camadas foram removidas."
            },
            "summary": "Saiba a diferença entre registros RF pareados, sensores gerenciados e entidades do HA.",
            "intro": "O registro do RF Bridge é dono da identidade de rádio; o Gerenciador de sensores é dono da configuração voltada ao alarme."
          },
          "edgeCases": {
            "title": "Casos extremos importantes",
            "points": {
              "1": "Uma única ação física costuma gerar muitos quadros duplicados; a supressão de rajadas é esperada.",
              "2": "Quadros de bateria ou de supervisão podem chegar sem uma ação do usuário.",
              "3": "Um quadro de fechamento perdido pode deixar o estado projetado do contato desatualizado até a próxima observação.",
              "4": "Dois dispositivos com identificadores sobrepostos não devem receber propriedade em conflito.",
              "5": "Bloqueio de sinal (jamming), repetição, interferência ou uma bateria descarregada podem impedir uma recepção confiável."
            },
            "intro": "Os dispositivos RF simples têm limitações reais que a configuração não consegue eliminar por completo.",
            "summary": "Planeje para quadros duplicados, mensagens de bateria, interferência e incerteza de estado em um canal unidirecional."
          },
          "security": {
            "title": "Segurança e privacidade",
            "points": {
              "1": "Não use um controle remoto ou sensor RF como único fator de identidade para autorizar um desarme sensível.",
              "2": "Use PIN, tag ou outras credenciais gerenciadas pelo fluxo normal de autorização do RUBISE.",
              "3": "Nunca publique códigos RF brutos, credenciais, PINs ou assinaturas da residência em capturas de tela ou logs públicos.",
              "4": "Limite a exposição dos eventos de compatibilidade e proteja o Home Assistant, o MQTT, o ESPHome e o acesso à rede.",
              "5": "Mantenha um backup testado e revise atividades RF incomuns antes de confiar em novos mapeamentos."
            },
            "intro": "A maioria dos sensores de 433 MHz de baixo custo não oferece autenticação nem confidencialidade fortes.",
            "summary": "Trate o RF como uma entrada observável e reproduzível e mantenha evidências sensíveis fora da interface de rotina."
          },
          "frequency": {
            "title": "Compatibilidade com 433 MHz",
            "summary": "A frequência sozinha não garante a compatibilidade de protocolo.",
            "points": {
              "1": "Confirme a frequência do dispositivo e as normas locais de rádio antes de comprar o hardware.",
              "2": "Produtos criptografados, de código rotativo, bidirecionais ou proprietários podem não ser aprendíveis.",
              "3": "O alcance depende das antenas, das paredes, das interferências, das baterias e da posição do receptor."
            },
            "intro": "Um receptor precisa ser compatível com a modulação e o protocolo produzidos pelo sensor físico."
          },
          "zonesModes": {
            "title": "Zonas e modos armados",
            "points": {
              "1": "Atribua o sensor gerenciado à zona pretendida depois do pareamento.",
              "2": "Inclua ou exclua essa zona em cada modo armado de forma deliberada.",
              "3": "Use a atividade ao vivo e um teste controlado de armação para verificar o caminho completo."
            },
            "summary": "O reconhecimento vem primeiro; a política atual do alarme decide a consequência.",
            "intro": "Uma ativação RF válida pode ser bloqueada de propósito pela configuração de zona e de modo."
          },
          "architecture": {
            "title": "Como os dados chegam ao RUBISE",
            "intro": "O RUBISE separa o transporte de rádio do reconhecimento e da autorização do alarme.",
            "points": {
              "1": "Um receptor captura um quadro e uma integração confiável encaminha uma observação normalizada.",
              "2": "O RF Bridge agrupa quadros repetidos em rajadas e os associa a um sensor pareado próprio.",
              "3": "Um evento reconhecido entra no Gerenciador de sensores, onde as políticas de zona e de modo são aplicadas.",
              "4": "Os quadros RF brutos não devem chamar transições do alarme diretamente nem ignorar o fluxo de sensores gerenciados."
            },
            "summary": "Do receptor ao ESPHome ou à integração e depois ao reconhecimento, ao Gerenciador de sensores e à lógica do alarme."
          },
          "testing": {
            "title": "Lista de verificação para testes seguros",
            "points": {
              "1": "Mantenha o alarme desarmado e confirme que o receptor enxerga o dispositivo físico.",
              "2": "Pareie um dispositivo e verifique o nome, o tipo e a propriedade da assinatura.",
              "3": "Use a atividade ao vivo para testar cada estado ou ativação de movimento pretendido.",
              "4": "Confirme que o tráfego complementar/de status não está marcado como capaz de disparar.",
              "5": "Atribua a zona correta e verifique a inclusão no modo armado pretendido.",
              "6": "Execute um teste controlado de armação com um método de desarme autorizado à mão."
            },
            "intro": "Uma captura de rádio bem-sucedida, sozinha, não é um teste de alarme de ponta a ponta.",
            "summary": "Verifique a recepção, o reconhecimento, a política e o comportamento do alarme uma camada por vez."
          },
          "diagnostics": {
            "title": "Diagnóstico e avisos",
            "points": {
              "1": "\"Aberto/fechado ainda não conhecido\" e sem âncora de disparo indicam aprendizado incompleto.",
              "2": "Bloqueado pelo modo significa que o reconhecimento teve êxito, mas a política do alarme impediu o disparo.",
              "3": "Filtrado costuma indicar rajada duplicada ou tráfego complementar que não dispara.",
              "4": "Requer revisão, anomalia e evidência de código exigem interpretação humana deliberada.",
              "5": "Baixe o diagnóstico para o suporte, mas trate o arquivo como metadados sensíveis da residência."
            },
            "summary": "Leia as evidências, as supressões e os bloqueios de política sem expor sinais brutos da residência.",
            "intro": "O diagnóstico explica a qualidade do reconhecimento e por que uma observação virou ou não uma ativação."
          },
          "sensorBehavior": {
            "title": "Comportamento e aprendizado do sensor",
            "points": {
              "1": "Os códigos primários identificam a evidência de ativação aprendida durante o pareamento deliberado.",
              "2": "Os códigos secundários podem representar bateria, violação, supervisão, status ou tráfego complementar desconhecido.",
              "3": "O aprendizado melhora com observações reais, limpas e repetidas.",
              "4": "Redefina o aprendizado somente quando a evidência estiver desatualizada ou uma mudança deliberada de hardware exigir."
            },
            "summary": "Observações repetidas separam a evidência de disparo do tráfego de bateria, violação e supervisão.",
            "intro": "Muitos sensores RF transmitem vários códigos relacionados; nem todo código próprio deve ativar o alarme."
          },
          "doorMapping": {
            "title": "Mapeamento de porta aberta e fechada",
            "summary": "O estado da porta precisa de evidência direcional confiável.",
            "points": {
              "1": "Use ciclos deliberados de abrir e fechar durante o pareamento e evite mover outros dispositivos RF.",
              "2": "\"Aberto/fechado ainda não conhecido\" significa que o RUBISE reconhece o sensor, mas não qual sinal significa aberto.",
              "3": "Não force manualmente um mapeamento de estado a partir de uma única observação.",
              "4": "Teste as duas transições na atividade ao vivo antes de confiar no histórico de aberto/fechado."
            },
            "intro": "Um contato pareado pode ser reconhecido antes de o RUBISE saber com segurança qual observação significa aberto ou fechado."
          },
          "importExport": {
            "title": "Importação, exportação e recuperação",
            "summary": "Valide as alterações do registro antes de aplicá-las.",
            "points": {
              "1": "Exporte antes de uma manutenção importante do registro RF.",
              "2": "Valide uma importação e revise as assinaturas seguras, duplicadas e em conflito.",
              "3": "Adicionar com segurança é o padrão conservador; substituir conflitos e substituição total exigem revisão deliberada.",
              "4": "As importações não substituem um teste físico controlado após a restauração."
            },
            "intro": "As exportações preservam a configuração dos sensores pareados para migração e recuperação; as importações podem entrar em conflito com a propriedade atual."
          },
          "binarySensors": {
            "title": "Sensores binários opcionais do Home Assistant",
            "points": {
              "1": "Estas entidades espelham o estado RF gerenciado e são opcionais.",
              "2": "Desativá-las não desativa o reconhecimento RF interno do RUBISE.",
              "3": "Não realimente a entidade projetada no RUBISE como uma origem de alarme duplicada."
            },
            "intro": "O RUBISE pode criar entidades binary_sensor do HA para os sensores RF integrados.",
            "summary": "Exponha os estados reconhecidos para painéis e automações sem criar um segundo caminho de alarme."
          },
          "triggerAuthority": {
            "title": "Propriedade versus autoridade de disparo",
            "points": {
              "1": "O pareamento prova que os códigos pertencem a um único registro de sensor RF.",
              "2": "Os códigos capazes de disparar são um subconjunto mais restrito, respaldado por evidência de ativação.",
              "3": "Os códigos complementares que não disparam podem atualizar o diagnóstico sem emitir uma ativação.",
              "4": "O estado ativado do sensor, a inclusão na zona, o modo de armação, os bypasses e o estado do alarme continuam valendo."
            },
            "summary": "Um código reconhecido não tem permissão automática para disparar.",
            "intro": "A associação não concede autoridade de disparo. O RUBISE exige evidência explícita aprendida de disparo e a política normal do alarme."
          },
          "compatibility": {
            "title": "Eventos de compatibilidade externos",
            "summary": "Publique a atividade RF integrada validada para automações e outras integrações.",
            "points": {
              "1": "Ative a emissão somente quando uma automação ou integração confiável precisar do contrato público de eventos.",
              "2": "Os nomes dos eventos permanecem estáveis: rf_bridge_burst, rf_bridge_frame, sensor, battery e os resultados de pareamento.",
              "3": "Todo evento emitido leva marcadores de origem integrada e campos normalizados.",
              "4": "Trate os valores de RF e os identificadores de sensores como telemetria privada da residência."
            },
            "intro": "Os eventos de compatibilidade externos são eventos opcionais somente de saída. O RUBISE nunca trata eventos rf_bridge_* disparados externamente como entrada de RF."
          },
          "advanced": {
            "title": "Modo avançado e referência de serviços",
            "points": {
              "1": "Use serviços para ingestão controlada, pareamento, exportação/importação, anúncio de inicialização e redefinição de aprendizado.",
              "2": "As chamadas de serviço ainda validam os payloads e passam pelo gerenciador do RF Bridge.",
              "3": "Evite editar assinaturas manualmente, a menos que você tenha capturado e verificado o comportamento físico."
            },
            "summary": "Use as ferramentas de baixo nível somente quando o fluxo guiado normal não for suficiente.",
            "intro": "O modo avançado revela controles de evidência e manutenção; ele não afrouxa as regras de segurança do alarme."
          },
          "anomalies": {
            "points": {
              "1": "Associe apenas evidências bem compreendidas de violação, supervisão ou status.",
              "2": "Descartar oculta uma anomalia revisada; não torna o código capaz de disparar.",
              "3": "Desassocie um código quando evidências posteriores mostrarem que ele não pertence ao sensor.",
              "4": "Repita os testes controlados depois de qualquer mudança no modelo."
            },
            "intro": "As anomalias são observações que ainda não se encaixam com confiança no modelo aprendido.",
            "summary": "Classifique ou descarte evidências sem promovê-las acidentalmente a um disparo do alarme.",
            "title": "Revisão de anomalias"
          }
        },
        "backToOverview": "Voltar à visão geral",
        "context": {
          "what": {
            "title": "Novo no RF Bridge?",
            "description": "Revise a arquitetura, a configuração inicial e os limites de segurança antes de parear."
          },
          "openGuide": "Abrir o guia relacionado",
          "diagnostics": {
            "title": "Transforme os avisos em ações seguras",
            "description": "Use a evidência e a revisão de anomalias sem promover códigos RF incertos."
          },
          "pairing": {
            "title": "Pareie com uma sequência de teste deliberada",
            "description": "Veja as etapas de pareamento de cada sensor, as capturas esperadas e o tratamento de duplicatas."
          },
          "sensorManagement": {
            "title": "Entenda a propriedade e a autoridade de disparo",
            "description": "Saiba como diferem os registros pareados, os sensores gerenciados, as zonas, os modos e as entidades opcionais do HA."
          },
          "importExport": {
            "title": "Faça backup sem importar conflitos inseguros",
            "description": "Revise a validação, as estratégias de mesclagem e o que uma exportação de RF contém."
          },
          "settings": {
            "title": "Configure a execução integrada",
            "description": "Ative o processamento RF, os eventos de compatibilidade, as entidades do Home Assistant e a retenção de pareamento nesta visão de configurações dedicada."
          }
        },
        "safetyTitle": "Limite de segurança",
        "snapshot": {
          "paired": "Sensores RF pareados",
          "binarySensors": "Sensores binários do HA",
          "runtime": "Execução integrada",
          "compatEvents": "Emissão de eventos legados",
          "bursts": "Rajadas de diagnóstico guardadas",
          "externalEvents": "Compatibilidade de eventos independentes"
        },
        "jumpLabel": "Ir para a seção de ajuda do RF Bridge",
        "title": "Guia de configuração e segurança do RF Bridge",
        "snapshotTitle": "Snapshot da instalação atual",
        "snapshotUnavailable": "Snapshot ao vivo do RF Bridge indisponível",
        "loadFailed": "Não foi possível carregar a visão de Ajuda.",
        "snapshotUnavailableHelp": "O guia continua disponível. Não foi possível carregar os metadados de execução e nenhum comportamento de RF foi alterado.",
        "snapshotDescription": "Contagens e opções, sem dados pessoais, do registro atual do RF Bridge. Os códigos RF brutos nunca são exibidos aqui.",
        "failureIsolation": "O pareamento, o reconhecimento e a operação do alarme do RF Bridge não são afetados. Tente o guia de novo ou continue usando as outras abas.",
        "description": "Saiba como os dispositivos de 433 MHz chegam ao RUBISE, como parear sensores com segurança, como interpretar o diagnóstico e como testar sem enfraquecer as proteções do alarme.",
        "safetySummary": "Os quadros RF brutos não devem ignorar o gerenciador de pareamento e reconhecimento do RF Bridge. O pareamento identifica a propriedade; as verificações normais do Gerenciador de sensores, da zona, do modo e do alarme ainda decidem se um evento pode disparar.",
        "loading": "Carregando o guia do RF Bridge...",
        "eventsOutputOnly": "Esses eventos são somente de saída. O RUBISE não age sobre eventos rf_bridge_* disparados por outros sistemas.",
        "eventField": "Campo",
        "eventFieldType": "Tipo",
        "eventFieldRequired": "Obrigatório"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Um destes códigos RF já pertence a outro sensor, então não foi salvo. Abra esse sensor ou pareie de novo."
      }
    },
    "esphome": {
      "title": "Gerenciador ESPHome",
      "yamlBuilder": "Gerador de YAML",
      "devices": "Dispositivos gerenciados",
      "managedDevices": "Dispositivos ESPHome gerenciados",
      "discoveryResults": "Resultados da descoberta",
      "relay": "Relé",
      "stateChecker": "Verificador de estado",
      "alarmPanel": "Painel de alarme",
      "manager": {
        "intro": "Adicione dispositivos ESPHome que já estão conectados ao Home Assistant, atribua a função deles no RUBISE Home Alarm e inspecione os serviços específicos da função gerados para eles.",
        "discoveryHint": "A descoberta é opcional. Os dispositivos detectados nunca são gerenciados até que você os adicione.",
        "discovering": "Descobrindo...",
        "discover": "Descobrir ESPHome",
        "reloadBridge": "Recarregar a ponte",
        "addManually": "Adicionar manualmente",
        "noManagedDevices": "Ainda não há dispositivos ESPHome gerenciados. Use a descoberta ou adicione um dispositivo manualmente.",
        "discoveryIntro": "Os dispositivos ESPHome são detectados nos registros de dispositivos/entidades do Home Assistant. A inferência de função é conservadora; revise ou substitua a função antes de salvar.",
        "noDiscoveryResults": "Nenhum dispositivo ESPHome foi encontrado. Você ainda pode adicionar um dispositivo manualmente usando o prefixo de nó/serviço do ESPHome.",
        "availableEntities": "Entidades disponíveis",
        "alreadyManaged": "Já gerenciado",
        "addDevice": "Adicionar dispositivo ESPHome gerenciado",
        "editDevice": "Editar dispositivo ESPHome gerenciado",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnóstico",
            "refresh": "Atualizar status",
            "openBuilder": "Abrir o construtor de firmware",
            "openStage2": "Abrir o firmware da etapa 2",
            "reviewUnprotected": "Revisar o modo sem proteção"
          },
          "permission": {
            "enabled": "Ativada",
            "disabled": "Desativada",
            "unknown": "Não verificada"
          },
          "registration": {
            "ready": "Registradas",
            "unknown": "Não verificado",
            "pending": "Registro pendente"
          },
          "labels": {
            "readinessReason": "Prontidão",
            "actionRegistration": "Ações necessárias",
            "haPermission": "Permissão de ação do HA",
            "lastManifest": "Último manifesto de firmware"
          },
          "stage": "etapa {{stage}}",
          "grow": {
            "ready": "Inicializado",
            "unknown": "Não verificado",
            "failed": "Falha na inicialização"
          },
          "methods": {
            "unknown": "Não informado",
            "enhanced_github": "GitHub reforçado",
            "native_two_flash": "Nativo com duas gravações",
            "unprotected_native": "Nativo sem proteção",
            "enhanced_local_copy": "Cópia local reforçada"
          },
          "notObserved": "Não observado",
          "readiness": {
            "unknown": "Prontidão desconhecida"
          },
          "refreshing": "Atualizando o status da impressão digital…",
          "statusRefreshed": "Prontidão da impressão digital atualizada.",
          "title": "Segurança e prontidão da impressão digital",
          "openingBuilder": "Abrindo a definição de firmware vinculada…",
          "statusRefreshFailed": "Não foi possível atualizar a prontidão da impressão digital.",
          "builderUnavailable": "Nenhuma definição exata do Gerador de YAML está vinculada a este leitor.",
          "help": "O Gerenciador ESPHome cuida do firmware e da segurança física do módulo. O Gerenciador de credenciais cuida dos vínculos de usuários e do cadastro."
        },
        "modern": {
          "notLinked": "Não vinculado",
          "relayTransport": {
            "healthy": "Íntegro",
            "disconnected": "Desconectado",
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
            "waiting": "Aguardando"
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
            "suppressed": "Descobertas suprimidas"
          },
          "discovery": {
            "reachable": "Alcançável",
            "unknownRole": "Função desconhecida",
            "prefixConflict": "Conflito de prefixo",
            "noLiveEntities": "Nenhuma entidade ativa",
            "addressConflict": "Conflito de endereço do HA",
            "resolveFirst": "Resolva primeiro no HA",
            "cleanupCandidate": "Candidato à limpeza no HA",
            "identityChanged": "Identidade do nó alterada",
            "conflictHelp": "O RUBISE não o vinculará novamente de forma automática. Resolva primeiro no Home Assistant a entrada ESPHome em conflito."
          },
          "drawer": {
            "overview": "Visão geral",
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
            "credentialClass": "Classe da credencial",
            "inputs": "Entradas de credenciais",
            "lastActivity": "Última atividade segura",
            "lastProbeSuccess": "Última sondagem bem-sucedida",
            "bootAnnouncement": "Anúncio de inicialização",
            "transport": "Transporte da API nativa",
            "synchronization": "Sincronização de estado",
            "pendingReboot": "Motivo da reinicialização pendente",
            "recoveryLevel": "Nível de espera da recuperação"
          },
          "manual": "Manual",
          "deviceCountOne": "1 dispositivo",
          "deviceCount": "{{count}} dispositivos",
          "deviceCount_one": "{{count}} dispositivo",
          "unknownNode": "Nó desconhecido",
          "outgoingServices": "Do Home Assistant para o ESPHome",
          "navigation": "Visões do Gerenciador ESPHome",
          "incomingServices": "Do ESPHome para o Home Alarm",
          "health": {
            "online": "Conectado ao Home Assistant.",
            "fingerprintReady": "O leitor de impressão digital está pronto.",
            "disabled": "O dispositivo está desativado no RUBISE.",
            "waiting": "Aguardando o estado de uma entidade vinculada.",
            "fingerprintAction": "A segurança da impressão digital requer atenção.",
            "firmwareAction": "O firmware da impressão digital requer atenção.",
            "unavailable": "Nenhuma entidade vinculada está disponível no momento."
          },
          "subtitle": "{{count}} dispositivos gerenciados",
          "subtitle_one": "{{count}} dispositivo gerenciado",
          "copied": "Copiado para a área de transferência.",
          "sectionHelp": {
            "removed": "Excluídos da descoberta.",
            "discovered": "Candidatos encontrados no Home Assistant.",
            "suppressed": "A redescoberta automática está bloqueada."
          },
          "entitySummary": "{{count}} entidades do Home Assistant vinculadas",
          "entitySummary_one": "{{count}} entidade do Home Assistant vinculada",
          "notObserved": "Não observado desde a reinicialização",
          "noEntities": "Nenhuma entidade do Home Assistant vinculada.",
          "serviceCount": "{{incoming}} de entrada · {{outgoing}} de saída",
          "copyFailed": "Não foi possível copiar para a área de transferência.",
          "noOutgoingServices": "Nenhum serviço de saída para esta função.",
          "noIncomingServices": "Nenhum serviço de entrada para esta função.",
          "noFingerprint": "Este leitor não anuncia o recurso de impressão digital.",
          "noReaderDiagnostics": "Nenhum diagnóstico específico de leitor está disponível para a função deste dispositivo.",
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
          "transportHealthySyncUnavailable": "Transporte íntegro, sincronização de estado indisponível.",
          "form": {
            "role": "Função",
            "chooseRole": "Escolher função",
            "deviceLabel": "Rótulo do dispositivo",
            "haDeviceId": "ID do dispositivo no HA",
            "noBuilderLink": "Sem vínculo com o construtor",
            "bridgeBehavior": "Comportamento da ponte",
            "credentialReader": "Leitor de credenciais",
            "entityIds": "IDs das entidades vinculadas",
            "suggestedRole": "Função sugerida: {{role}}.",
            "node": "Nó ESPHome / prefixo do serviço",
            "builderModule": "Módulo vinculado do Gerador de YAML",
            "deviceLabelHelp": "Nome amigável exibido apenas no Home Alarm.",
            "roleRequired": "Escolha uma função de dispositivo gerenciado antes de salvar.",
            "nodeHelp": "Usado para montar nomes de serviço como node_alarm_state_update.",
            "roleHelp": "Controla o perfil gerado de serviços de entrada e de saída.",
            "haDeviceIdHelp": "ID opcional do dispositivo no registro. A descoberta o preenche automaticamente quando disponível.",
            "entityIdsHelp": "Entidades opcionais separadas por vírgula, usadas para contexto e para futura inferência de capacidades.",
            "builderModuleHelp": "Apenas uma relação opcional. O YAML do construtor e o gerenciamento do dispositivo ao vivo continuam independentes.",
            "bridgeBehaviorHelp": "Os serviços de entrada de armar e desarmar do ESPHome usam o caminho normal do alarme do Home Assistant, com o código ou PIN informado. Eles nunca ignoram as verificações de PIN ou de bloqueio."
          },
          "purge": {
            "title": "Apagar {{name}}",
            "resetSecurity": "Redefinir a segurança do módulo",
            "keepSecurityHelp": "Sem essa redefinição, o módulo continua bloqueado. O RUBISE guarda a senha dele para que o módulo possa ser adicionado de novo.",
            "deleteSlot": "Excluir um slot de modelo",
            "deleteAll": "Excluir todos os modelos de impressão digital",
            "warning": "Exclui permanentemente esta configuração ESPHome. As credenciais de impressão digital desta encarnação são revogadas imediatamente. A limpeza do hardware é executada agora, quando possível, e continua pendente para o dispositivo exato desativado enquanto ele estiver offline."
          },
          "confirm": {
            "restore": "Restaurar {{name}}?",
            "rediscovery": "Permitir a redescoberta de {{name}}?",
            "remove": "Remover {{name}} do Gerenciador ESPHome? Os serviços do RUBISE e a autoridade de credenciais derivada dele serão revogados, mas o histórico é preservado e o dispositivo pode ser restaurado desativado."
          },
          "feedback": {
            "reloaded": "Ponte ESPHome recarregada.",
            "purged": "Dispositivo ESPHome gerenciado apagado.",
            "enabled": "Dispositivo ativado e ponte recarregada.",
            "disabled": "Dispositivo desativado e ponte recarregada.",
            "rediscoveryAllowed": "A redescoberta automática é permitida novamente.",
            "saved": "Dispositivo ESPHome gerenciado salvo e ponte recarregada.",
            "discoveryFound": "A descoberta encontrou {{count}} candidatos a dispositivo ESPHome.",
            "discoveryFound_one": "A descoberta encontrou {{count}} candidato a dispositivo ESPHome.",
            "excluded": "Dispositivo ESPHome gerenciado descartado e ponte recarregada.",
            "restored": "Dispositivo ESPHome gerenciado restaurado no estado desativado.",
            "operationFailed": "A operação do Gerenciador ESPHome não foi concluída. Atualize o status do dispositivo antes de tentar de novo.",
            "partialFailure": "A configuração foi salva, mas uma operação posterior ainda está pendente ou falhou. Revise o status do dispositivo e tente novamente."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Permissão de ação do HA",
            "expectedFirmware": "Firmware esperado",
            "observedFirmware": "Firmware observado",
            "connection": "Conexão resolvida",
            "connectionEvidence": "Evidência da conexão",
            "lastIngressResult": "Resultado da última entrada",
            "actionRegistered": "Ação RF registrada",
            "lastIngress": "Última entrada RF aceita",
            "ingressCounts": "Entradas recebidas / aceitas / rejeitadas"
          },
          "actions": {
            "regenerateV3": "Gerar firmware novo",
            "openBuilder": "Abrir o construtor de firmware do relé"
          },
          "health": {
            "applicationError": "O ciclo completo da API nativa funciona, mas a rota RF integrada está indisponível.",
            "firmwareUpdateRequired": "O firmware deste dispositivo é antigo demais para esta versão do RUBISE, por isso nada do que ele envia chega."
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
            "description": "Um dispositivo com teclado/display que recebe atualizações ao vivo de estado e de política e envia solicitações de armar, desarmar, credencial, pareamento e emergência pelo fluxo normal de segurança do RUBISE."
          },
          "title": "Funções gerenciadas",
          "state_checker": {
            "title": "Verificador de estado",
            "description": "Um dispositivo de display ou de status por LED que recebe atualizações de estado do alarme, disparo, sensores, pareamento e SOS. O Home Assistant continua sendo a referência."
          },
          "relay": {
            "title": "Ponte receptora RF",
            "description": "Recebe atividade de sensores RF, bruta ou normalizada, e a encaminha ao RUBISE. Esta função não é um controlador genérico de sirene física, estroboscópio ou relé de saída."
          }
        },
        "copyExample": "Copiar exemplo",
        "builder": {
          "title": "Gerador de YAML",
          "description": "O Gerador de YAML cria uma configuração inicial compatível e um contrato de serviços para uma placa, um display e uma função do RUBISE selecionados.",
          "limit": "Ele não é o ESPHome Dashboard, o compilador nem o gravador. Valide o YAML gerado na sua instalação do ESPHome, mantenha os segredos nos segredos do ESPHome, compile-o e teste o hardware real antes de confiar nele.",
          "supportedRoles": "Funções compatíveis",
          "supportedBoards": "Predefinições de placa compatíveis",
          "generatorVersion": "Versão do contrato do gerador",
          "guideline": "Trate o YAML gerado como um exemplo funcional, não como o único projeto compatível. O valor do Gerenciador ESPHome está nos protocolos dele: serviços por função pela API nativa, descoberta por assinatura de serviço, sincronização de estado e de política, verificações de conexão e a segurança de comandos do RUBISE. O YAML adaptado ou escrito à mão que implemente os mesmos serviços é compatível da mesma forma."
        },
        "copySuccess": "Exemplo copiado.",
        "direction": {
          "deviceToRubise": "Do dispositivo para o RUBISE",
          "rubiseToDevice": "Do RUBISE para o dispositivo"
        },
        "manager": {
          "title": "Dispositivos gerenciados",
          "description": "Os Dispositivos gerenciados conectam um nó ESPHome já registrado no Home Assistant a uma função do RUBISE. A função controla quais serviços com escopo de nó o RUBISE registra e chama.",
          "discovery": "A descoberta apenas propõe candidatos. Revise o prefixo do nó e a função antes de adicionar um dispositivo; a inferência de função é propositalmente conservadora. Recarregue a ponte depois de alterar serviços personalizados do YAML."
        },
        "troubleshooting": {
          "title": "Solução de problemas",
          "item2": "Sem atualizações de estado: envie status_ping, confirme que o dispositivo está ativado e online e depois inspecione os logs do ESPHome e do Home Assistant.",
          "item3": "Comando rejeitado: leia command_result; verifique o estado do alarme, a disponibilidade de modos, a política de PIN, as permissões e o bloqueio.",
          "item1": "Serviços ausentes: verifique o prefixo do nó, a função, os serviços de API gerados, a recarga da ponte e a permissão de ação do Home Assistant.",
          "item4": "Atividade RF ignorada: confirme a função de receptor RF e envie quadros brutos válidos ou um evento de sensor normalizado completo.",
          "item7": "Um exemplo da Ajuda está desatualizado: use a lista exata de serviços de execução mostrada aqui e informe a versão do esquema com diagnóstico seguro.",
          "item6": "O YAML gerado não valida mais: compare as mudanças da versão do ESPHome e gere novamente; depois execute de novo a validação e a compilação do ESPHome.",
          "item5": "O display ou o teclado se comporta de forma incorreta: compare a placa, o display, a rotação, as dimensões, os pinos e as configurações de toque/matriz de teclas gerados com o hardware real."
        },
        "openBuilder": "Abrir o Gerador de YAML",
        "availableRoles": "Disponível para as funções",
        "limitations": {
          "title": "Limitações atuais",
          "item1": "O Gerenciador ESPHome não compila, grava, atualiza nem recupera o firmware do ESPHome.",
          "item3": "A função de receptor RF não oferece um contrato genérico de relé físico de saída de alarme.",
          "item2": "A descoberta de funções e a inferência de hardware são sugestões, não prova de fiação ou de capacidade.",
          "item4": "O YAML personalizado e os componentes de terceiros continuam sendo responsabilidade do administrador e podem mudar entre versões do ESPHome.",
          "item5": "A aceitação de um serviço confirma que o RUBISE processou uma solicitação; não prova que um display, buzzer, leitor ou relé físico agiu corretamente.",
          "item6": "fingerprint_delete_all pode ser declarado pelo YAML gerado do Painel de alarme como um gancho local de compatibilidade, mas o RUBISE atualmente não o chama pelo contrato de execução gerenciado."
        },
        "testing": {
          "title": "Fluxo de testes seguro",
          "step1": "Mantenha um caminho de recuperação funcional e faça backup do YAML implantado.",
          "step4": "Use status_ping e inspecione o estado retornado antes de testar os controles.",
          "step2": "Valide e compile antes de gravar; os avisos não são prova de que o hardware funciona.",
          "step3": "Confirme o Wi-Fi, a API nativa, a criptografia, o OTA e a sincronização de horário.",
          "step5": "Teste uma ação autorizada por vez, com o alarme desarmado e sem nenhum incidente ativo.",
          "step6": "Verifique command_result, o Histórico, o comportamento do bloqueio de PIN, o comportamento de reconexão e as entradas físicas no dispositivo real."
        },
        "filterRole": "Filtrar serviços por função",
        "serviceReference": {
          "title": "Referência completa de serviços",
          "description": "Os serviços têm escopo no nó ESPHome. Substitua <NODE> pelo prefixo de serviço configurado. Os serviços do dispositivo para o RUBISE são registrados pelo RUBISE; os serviços do RUBISE para o dispositivo devem ser declarados no YAML do dispositivo."
        },
        "filterDirection": "Filtrar serviços por direção",
        "pinPolicies": "Políticas de PIN das plataformas externas",
        "copyError": "Não foi possível copiar o exemplo.",
        "custom": {
          "title": "Alterar o YAML gerado ou personalizado",
          "warning": "Gere novamente em um arquivo separado e compare as alterações antes de substituir o YAML implantado. Valide e compile de novo a cada mudança de versão do ESPHome, placa, framework, pino, componente ou esquema de serviço.",
          "description": "Você é incentivado a adaptar o YAML gerado, ou escrever o seu, para outras placas, displays, teclados, layouts ou sensores extras. Mantenha o prefixo do nó, as chaves dos serviços, os nomes e os tipos dos campos alinhados com esta referência de execução: é nisso que o RUBISE se apoia. Mantenha ou reimplemente a lógica gerada de recuperação e de proteção de impressão digital ao reescrevê-lo."
        },
        "noFields": "Este serviço não tem campos de payload.",
        "sync": {
          "title": "Sincronização de estado, política e resultado",
          "authority": "As solicitações de armar e desarmar entram no caminho normal de comandos do RUBISE. As permissões de PIN, o bloqueio, a disponibilidade de modos, as regras do estado disparado e a proteção global do estado de armação são aplicados antes que o dispositivo receba um resultado do comando.",
          "description": "Um ping de status do dispositivo pede ao RUBISE que devolva o estado atual do alarme e, para Painéis de alarme, a política atual de comandos/PIN. As atualizações do Verificador de estado e do Painel de alarme levam snapshots do backend, em vez de criar uma segunda máquina de estados do alarme."
        },
        "setup": {
          "step1": "Instale o ESPHome e adicione a integração ESPHome ao Home Assistant.",
          "step4": "Valide e compile o YAML na sua instalação do ESPHome antes de gravar o dispositivo.",
          "step2": "Crie um módulo no Gerador de YAML, escolha a função e o hardware compatível e depois gere o YAML.",
          "step3": "Revise as substituições, os pinos, a fiação do display, a criptografia da API, a autenticação OTA e os segredos do Wi-Fi.",
          "step7": "Recarregue a ponte ESPHome e confirme que os serviços esperados com escopo de nó existem nas Ferramentas do desenvolvedor do Home Assistant.",
          "step5": "Adicione o dispositivo ao Home Assistant e ative Permitir que o dispositivo realize ações do Home Assistant quando ele chamar serviços do RUBISE.",
          "step6": "Abra Dispositivos gerenciados, descubra ou adicione o nó, verifique o prefixo do serviço e atribua a função correspondente.",
          "step8": "Teste primeiro a sincronização de status e depois teste os comandos com o alarme desarmado e uma credencial autorizada normal.",
          "title": "Tutorial de configuração completa"
        },
        "contract": {
          "device_policy_sync": "Envia ao Painel de alarme os requisitos atuais de PIN e a política das plataformas externas.",
          "state_sync": "Solicita um snapshot ao vivo do estado do backend; os Painéis de alarme também recebem a sincronização da política de comandos.",
          "intent_pipeline": "Encaminha a intenção de teclado, credencial, pareamento, SOS ou coação para o fluxo correspondente do RUBISE.",
          "sensor_pipeline": "Encaminha quadros RF brutos válidos ou atividade normalizada de sensores pelo fluxo de sensores apropriado do RUBISE.",
          "device_feedback": "Devolve o resultado do comando do backend para que o dispositivo mostre um retorno de aceito, rejeitado, bloqueado ou erro.",
          "event_or_state_update": "Envia ao dispositivo um evento ou snapshot de estado definido pelo backend. Uma falha de envio não altera o estado do alarme.",
          "pairing_event": "Publica um sinal de pareamento para o fluxo de pareamento configurado do RUBISE; não cria diretamente um sensor de alarme.",
          "command_result": "Executa o fluxo normal de comandos do alarme do RUBISE e devolve um resultado estruturado do comando ao dispositivo gerenciado de origem, quando houver suporte."
        },
        "unavailable": "A Ajuda do ESPHome está temporariamente indisponível. Os Dispositivos gerenciados e o Gerador de YAML continuam disponíveis.",
        "nativeApiNotice": "Os módulos ESPHome do RUBISE usam a API nativa do ESPHome do Home Assistant. O MQTT não é necessário para estes contratos de serviços gerenciados.",
        "description": "Configure dispositivos ESPHome para o RUBISE, entenda cada função gerenciada e use a referência completa de serviços da API nativa.",
        "acceptedValues": "Valores aceitos"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Clock SPI do RC522, obrigatório.",
          "mosiHelp": "Saída do controlador para o leitor.",
          "misoHelp": "Saída do leitor para o controlador.",
          "resetHelp": "Opcional. O IRQ normalmente fica desconectado.",
          "csHelp": "O pino do RC522 marcado como SDA é a seleção de chip SPI, não o SDA do I²C.",
          "cs": "Seleção de chip / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "Barramento SPI do RC522",
          "useBoardDefaults": "Usar os pinos SPI recomendados para esta placa",
          "custom": "Modo SPI personalizado: Clock, MOSI e MISO devem ser todos selecionados.",
          "resolved": "Resolvido a partir da placa selecionada: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Esta placa personalizada não tem padrões SPI conhecidos. Desative os padrões da placa e escolha os três pinos SPI."
        },
        "enable": "Ativar o leitor RFID/NFC RC522",
        "powerWarning": "Alimente o RC522 somente com 3,3 V. Ligá-lo a 5 V pode danificar o leitor.",
        "description": "O RC522 exige um barramento SPI completo. O clock, o MOSI e o MISO vêm por padrão do perfil da placa selecionada."
      },
      "gpioPlanner": {
        "planning": "Planejando…",
        "auto": "Selecionado automaticamente",
        "removeButton": "Remover botão",
        "displayEnable": "Ativar o display",
        "moveUp": "Mover o botão para cima",
        "hold3": "Segurar 3–5 segundos",
        "moveDown": "Mover o botão para baixo",
        "risky": "Pinos de risco: {details}.",
        "custom": "Atribuição personalizada",
        "hold5": "Segurar 5–10 segundos",
        "ledEnable": "Ativar os LEDs de status",
        "addButton": "Adicionar botão físico",
        "press": "Toque (menos de 3 segundos)",
        "hold10": "Segurar 10 segundos ou mais",
        "shared": "{source}; linha compartilhada do barramento {bus}.",
        "unverified": "Pinos da placa não verificados: {details}.",
        "applied": "Um plano de GPIO sem conflitos foi aplicado.",
        "extendedTitle": "Estou usando uma placa com GPIOs adicionais",
        "resolve": "Resolver conflitos / Reaplicar recomendações",
        "displayHelp": "Desative isto em painéis só com botões, só com credenciais ou sem display.",
        "ledHelp": "Desative isto quando o painel não tiver indicador de status discreto nem RGB.",
        "insufficient": "Os módulos selecionados precisam de mais GPIOs; revise as atribuições informadas.",
        "buttonLimit": "Até oito botões. Cada pressão longa concluída executa exatamente uma ação de duração quando o botão é solto.",
        "capacity": "Não resta nenhum GPIO seguro para {roles}. Desative um módulo, reduza o tamanho do teclado ou configure uma placa maior abaixo.",
        "extendedHelp": "Permite a entrada manual de GPIO0–GPIO99 fora do perfil ESP32 clássico selecionado. Não permite fiação duplicada fora de barramentos nem atribuições conhecidas como eletricamente inválidas."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Copiado",
          "copyYaml": "Copiar YAML",
          "copyKey": "Copiar chave",
          "download": "Baixar",
          "title": "YAML gerado",
          "downloadStageOne": "Baixar etapa 1",
          "downloadStageTwo": "Baixar etapa 2",
          "copyStageOne": "Copiar YAML da etapa 1",
          "copyStageTwo": "Copiar YAML da etapa 2",
          "stageOneTitle": "Etapa 1: trocar a senha do módulo",
          "savedApiKey": "Chave de criptografia da API salva para este YAML",
          "stageTwoTitle": "Etapa 2: reconectar com a nova senha",
          "stageTwoLocked": "Confirme a conclusão da etapa 1 para exibir e ativar a etapa 2.",
          "stageOneAck": "Gravei a etapa 1 com sucesso e mantive a senha gerada à mão.",
          "savedApiKeyHelp": "Esta chave é guardada junto com este módulo do construtor e reutilizada quando este YAML é gerado novamente.",
          "stageTwoHelp": "Grave este arquivo em segundo lugar. Ele usa a mesma senha gerada e não tenta outra troca.",
          "stageOneHelp": "Grave este arquivo primeiro. Ele se conecta com a senha atual ou de fábrica e grava a nova senha gerada."
        },
        "localTo": "para",
        "consider": "Considere:",
        "meta": {
          "noManualFiles": "Sem arquivos manuais",
          "oneFlash": "1 gravação de firmware",
          "passwordBinding": "Vínculo por senha",
          "twoFlashes": "2 gravações de firmware",
          "stockEsphome": "Componente padrão do ESPHome",
          "manualCopy": "Cópia manual do componente",
          "offlineCompile": "Offline após a cópia local",
          "noModuleIdentity": "Sem verificação de identidade do módulo",
          "firstCompileInternet": "Internet na primeira compilação",
          "enhanced": "Vínculo por senha e endereço"
        },
        "default": "Padrão recomendado",
        "title": "Segurança do módulo de impressão digital",
        "methods": {
          "native": {
            "title": "Proteção nativa do ESPHome com duas gravações",
            "risk": "As duas gravações são necessárias. Perder a senha gerada ou pular a etapa 2 pode deixar o módulo inacessível.",
            "body": "Usa o ESPHome padrão. A etapa 1 altera a senha do módulo; a etapa 2 reconecta com essa mesma senha e remove a instrução de alteração de senha."
          },
          "unprotected": {
            "title": "Modo de compatibilidade nativo sem proteção",
            "body": "Usa a operação padrão do ESPHome com impressões digitais por slot, com uma gravação e sem componente externo.",
            "risk": "O sucesso da comunicação não identifica o módulo físico original. Um substituto compatível com slots cadastrados iguais pode ser aceito."
          },
          "github": {
            "title": "Proteção reforçada a partir de uma versão fixa do GitHub",
            "risk": "A primeira compilação precisa de acesso ao GitHub. A versão é fixa e só muda quando você seleciona deliberadamente uma versão mais nova.",
            "body": "Cole um YAML e grave uma vez. O ESPHome baixa o componente autônomo de impressão digital do RUBISE a partir de uma versão imutável. Depois da conexão, o RUBISE provisiona e verifica uma senha e um endereço aleatórios do módulo."
          },
          "local": {
            "title": "Proteção reforçada a partir de uma cópia local do componente",
            "risk": "Você precisa manter a cópia local completa e atualizá-la manualmente ao selecionar um protocolo de componente mais novo.",
            "body": "Usa o mesmo componente reforçado, sem dependência de compilação online, depois que você copia manualmente os cinco arquivos do componente para a pasta components do ESPHome."
          }
        },
        "localFiles": "O destino deve conter exatamente:",
        "localIntro": "Copie a versão somente do componente ou copie",
        "nativeWarning": "Conclua a etapa 1 antes da etapa 2. Os dois arquivos gerados compartilham uma senha. Guarde-a em segurança; o RUBISE nunca a mostra nos diagnósticos."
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
        "delete": "Excluir",
        "deleteConfirm": "Excluir {{name}}?",
        "downloadSecrets": "Baixar secrets.yaml",
        "duplicate": "Duplicar",
        "edit": "Editar",
        "editModule": "Editar módulo ESPHome",
        "empty": "Ainda não há módulos de hardware. Adicione um módulo de Relé, Verificador de estado, Painel de alarme ou Leitor de credenciais para gerar o primeiro YAML do ESPHome.",
        "expandedHint": "Visão ampliada da prévia atual da fiação.",
        "generate": "Gerar",
        "generatedSecrets": "secrets.yaml gerado",
        "generatedSecretsHelp": "Este arquivo contém os valores em texto simples dos nomes de segredos referenciados pelo YAML principal. Coloque estas entradas no secrets.yaml do ESPHome ou mescle-as em um arquivo existente.",
        "intro": "Monte o YAML do hardware do Home Alarm a partir de definições de módulos salvas. A geração de Relé, Verificador de estado, Painel de alarme e Leitor de credenciais compartilha este fluxo do construtor.",
        "moduleDeleted": "Módulo excluído.",
        "moduleLabel": "Rótulo do módulo",
        "moduleLabelHelp": "Nome do construtor salvo, exibido neste painel; ele também define os padrões do nome amigável, do slug e dos nomes dos segredos.",
        "moduleType": "Tipo de módulo",
        "moduleTypeHelp": "Escolha a função do hardware. Relé, Verificador de estado, Painel de alarme e Leitor de credenciais reutilizam o mesmo fluxo do construtor, mas exibem apenas os controles correspondentes.",
        "needsConfiguration": "Requer configuração",
        "noYamlUntilValid": "Nenhum YAML é exibido até que a validação seja aprovada. A compilação do ESPHome ainda acontece fora do Home Assistant.",
        "notValidated": "Não validado",
        "save": "Salvar",
        "saving": "Salvando…",
        "scaffold": "Esqueleto",
        "scaffoldOnly": "A geração de YAML é apenas um esqueleto para este tipo na v1.",
        "toolbarHint": "Este construtor valida a configuração e a estrutura gerada, mas não compila o ESPHome dentro do Home Assistant.",
        "validate": "Validar",
        "validationBlocked": "A validação da definição bloqueou a geração.",
        "validationPassed": "A validação da definição foi aprovada. A validação e a compilação pelo ESPHome CLI são verificações separadas.",
        "validationWarnings": "A validação da definição foi aprovada com avisos. A validação e a compilação pelo ESPHome CLI são verificações separadas.",
        "wiringPreview": "Prévia da fiação",
        "zoomTip": "Dica: o zoom do navegador ou o gesto de pinça funciona bem aqui para inspecionar detalhes apertados do roteamento.",
        "guidelineTitle": "O YAML gerado é um ponto de partida",
        "guidelineNotice": "Ele funciona como gerado, mas trate-o como uma diretriz e adapte-o ao seu hardware e às suas necessidades. O valor real está nos protocolos do Gerenciador ESPHome: ele encontra qualquer dispositivo ESPHome que mantenha o prefixo do nó e os nomes de serviços e campos da função dele, mantém-no sincronizado com o alarme, verifica a conexão e passa os comandos dele pelas verificações normais de segurança do RUBISE. A Ajuda lista todos os serviços."
      },
      "ui": {
        "actionButtons": "Botões de ação",
        "activeBuzzer": "Buzzer ativo",
        "activeBuzzerSounder": "Buzzer ativo / sinalizador sonoro",
        "advanced": "Avançado",
        "advancedPathBoardsNotListed": "Caminho avançado para placas não listadas acima. Informe o id exato da placa ESPHome.",
        "alarmPanelWiringGuide": "Guia de fiação do painel de alarme",
        "alarmPanelWiringPreview": "Prévia da fiação do painel de alarme",
        "allListedLevelsEmittedExactly": "Todos os níveis listados são emitidos exatamente como selecionados. NONE desativa os logs do firmware; DEBUG, VERBOSE e VERY_VERBOSE também ativam o log serial por UART a 115200 baud.",
        "allowedControlledBenchSetupBut": "Permitido para uma bancada de testes controlada, mas fortemente desaconselhado, pois qualquer pessoa por perto pode entrar no ponto de acesso de contingência enquanto ele estiver ativo.",
        "allowedControlledBenchSetupBut2": "Permitido para uma bancada de testes controlada, mas fortemente desaconselhado.",
        "alwaysRequirePinLocally": "Sempre exigir o PIN localmente",
        "anyInputCapableGpioChoose": "Qualquer GPIO com capacidade de entrada que você escolher. Ligue esse pino do ESP32 ao terminal TX do módulo de impressão digital.",
        "anyOutputCapableGpioChoose": "Qualquer GPIO com capacidade de saída que você escolher. Ligue esse pino do ESP32 ao terminal RX do módulo de impressão digital.",
        "apiEncryptionKeyCopied": "Chave de criptografia da API copiada.",
        "apiEncryptionKeyGeneratedSave": "Chave de criptografia da API gerada. Salve o módulo para mantê-la neste YAML.",
        "apiEncryptionKeyValue": "Valor da chave de criptografia da API",
        "apiSecretName": "Nome do segredo da API",
        "arduinoDefaultAlarmPanelCredential": "O Arduino é o padrão para as compilações de painel de alarme, leitor de credenciais e verificador de estado, mas você pode trocar se precisar testar outro framework.",
        "armingRepeatInterval": "Intervalo de repetição durante o armamento",
        "assignManagedSensor": "atribuir um sensor gerenciado",
        "backendStillValidatesEveryCommand": "O backend continua validando todos os comandos; isso só controla quando o painel físico pergunta localmente.",
        "backlightGpio": "GPIO da luz de fundo",
        "base64Hint": "O ESPHome espera um valor em base64 gerado a partir de 32 bytes aleatórios.",
        "beepDuringArmingCountdown": "Bipe durante a contagem regressiva de armamento",
        "beepDuringTrigger": "Bipe durante o disparo",
        "beepSensorEvents": "Bipe em eventos de sensores",
        "beepStateChanges": "Bipe em mudanças de estado",
        "bindEachLed": "Associe cada saída LED a um sensor gerenciado do RUBISE. Isso substitui a antiga nomenclatura fixa {{first}}, {{second}} e similares.",
        "blueLed": "LED azul",
        "boardIdHint": "Escolha o id da placa ESPHome separadamente do framework. O relé usa ESP-IDF por padrão; o painel de alarme, o leitor de credenciais e o verificador de estado usam Arduino por padrão.",
        "boardPreset": "Predefinição de placa",
        "boardSpiDefaults": "Usar os valores SPI padrão da placa",
        "builderGeneratesEsphomeMatrixKeypad": "O gerador cria matrix_keypad do ESPHome mais key_collector. Se ao pressionar 2 aparecer 4, ou A aparecer *, a fiação de linhas e colunas está trocada.",
        "buzzerBeepDuration": "Duração do bipe do buzzer",
        "buzzerSignalGpio": "GPIO do sinal do buzzer",
        "buzzerVoltage": "Tensão do buzzer",
        "chooseHomeAlarmManagedSensor": "Escolha o sensor gerenciado do RUBISE que deve acender este LED.",
        "clearGpios": "Limpar GPIOs",
        "clockFormat": "Formato do relógio",
        "colorTag": "Etiqueta de cor",
        "columnsFirst": "colunas primeiro",
        "columnsFirst2": "Colunas primeiro",
        "commandFeedbackWakeDuration": "Duração de ativação após um comando",
        "commonAnodeShownFourthLed": "O ânodo comum é mostrado apenas como o quarto pino do LED. A fiação de alimentação e comum não é roteada de propósito.",
        "commonCathodeShownFourthLed": "O cátodo comum é mostrado apenas como o quarto pino do LED. A fiação de terra e comum não é roteada de propósito.",
        "compactDashboardLayoutEnabledLarger": "O layout compacto do painel está ativado para conjuntos maiores de sensores.",
        "connectPn532Sck": "Ligue ao SCK do PN532.",
        "connectorOrder": "Ordem do conector",
        "connectorOrderCurrently": "A ordem do conector atual é {{order}}.",
        "connectorOrderPreviewNote": "Ordem do conector: {{order}} · A prévia usa as seleções de GPIO atuais do gerador.",
        "connectorShort": "Conector: {{order}}",
        "controlsSmallClockShownGenerated": "Controla o pequeno relógio mostrado nas telas geradas dos painéis de alarme.",
        "copied": "Copiado!",
        "copy": "Copiar",
        "copyFailedSelectTextCopy": "Falha ao copiar. Selecione o texto e copie manualmente.",
        "credentialOutput": "Saída de credenciais",
        "credentials": "Credenciais",
        "currentlyDisabled": "desativado no momento",
        "customBoardHasNoKnown": "Esta placa personalizada não tem valores SPI padrão conhecidos. Selecione os três pinos do barramento.",
        "customSpiStored": "Os pinos do barramento SPI personalizado são salvos na definição deste painel.",
        "dedicatedPn532ChipSelectPin": "Pino de seleção de chip dedicado do PN532.",
        "defaultBackendBehaviorRequiresPin": "Por padrão, o backend exige um PIN para desarmar, a menos que o RUBISE seja configurado de outra forma.",
        "defaultOneBeepPerSecond": "O padrão é um bipe por segundo enquanto o painel está pendente ou armando.",
        "defaultPathLowCurrentActive": "Caminho padrão para buzzers ativos de baixa corrente que podem ser acionados diretamente por um GPIO de 3,3 V.",
        "definitionValidationFoundIssues": "A validação da definição encontrou problemas.",
        "definitionValidationPassed": "A validação da definição passou.",
        "deviceSlug": "Slug do dispositivo",
        "disabled": "desativado",
        "disabledBecauseSetupApOpen": "Desativado porque o ponto de acesso de configuração está aberto.",
        "discreteLedCount": "Quantidade de LEDs discretos",
        "display": "Tela",
        "displayBacklight": "Luz de fundo da tela",
        "displayDisabled": "Tela desativada",
        "displayI2cAddress": "Endereço I2C da tela",
        "displayPreset": "Predefinição de tela",
        "displayReset": "Reset da tela",
        "displayUpdateInterval": "Intervalo de atualização da tela",
        "displayedHomeAssistantUsedFallback": "Mostrado no Home Assistant e usado para o nome do ponto de acesso de contingência de configuração.",
        "displayedHomeAssistantUsedSetup": "Mostrado no Home Assistant e usado para o rótulo do ponto de acesso de configuração.",
        "eachLedSlotBindsOne": "Cada slot de LED é associado a um sensor gerenciado. Vários LEDs podem ficar acesos ao mesmo tempo.",
        "editMs": "Editar em ms",
        "editSeconds": "Editar em segundos",
        "effectiveMatrixMapping": "Mapeamento efetivo da matriz",
        "enableActiveBuzzerSounder": "Ativar buzzer ativo / sinalizador sonoro",
        "enableAs608GrowFingerprintReader": "Ativar o leitor de impressão digital AS608 / Grow",
        "enableMatrixKeypad": "Ativar teclado matricial",
        "enablePhysicalActionButtons": "Ativar botões de ação físicos",
        "enablePn532NfcReaderSpi": "Ativar leitor NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Ativado por padrão para que o painel dê sinal de vida durante um alarme disparado.",
        "enabledLedChannels": "Canais de LED ativados",
        "enablesDetailedFingerprintComponentMessages": "Ativa mensagens detalhadas do componente de impressão digital quando o nível do log é DEBUG ou mais detalhado. O nível de log selecionado continua valendo, e GPIO1/GPIO3 continuam reservados quando usados pelo leitor.",
        "encryptedApiKeyEsphome2026": "Criptografado com a chave da API (ESPHome 2026.9 ou mais recente)",
        "esp32ControllerOutputPn532Mosi": "Saída do controlador ESP32 para o MOSI do PN532.",
        "espIdfDefaultRelayBuilds": "O ESP-IDF é o padrão para as compilações de relé.",
        "espIdfDefaultsCanVery": "Os padrões do ESP-IDF podem ser curtos demais para uma fiação OLED no limite. Use 10 ms ou 13 ms quando a tela responder com NACK ou falhar de forma intermitente.",
        "esphomeApiEncryptionExpectsBase64": "A criptografia da API do ESPHome espera base64 gerado a partir de exatamente 32 bytes aleatórios.",
        "esphomeDefault50khz": "Padrão do ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Use apenas se o seu ESPHome Device Builder for anterior à versão 2026.9, que não reconhece a criptografia OTA. A senha autentica as atualizações, mas o firmware é enviado sem criptografia, e o ESPHome 2026.9+ avisa que isso desperdiça flash e RAM. Um dispositivo que já executa firmware criptografado precisa de uma instalação a partir de um builder 2026.9+ neste modo (ou de um flash por USB) antes que um builder mais antigo possa atualizá-lo.",
        "esphomeFrameworkDefault": "Padrão do ESPHome / do framework",
        "esphomeManagerCompatibility": "Compatibilidade com o ESPHome Manager",
        "esphomeNodeNameHaService": "Nome do nó ESPHome. O prefixo do serviço HA usará sublinhados no lugar de hifens.",
        "esphomeNodeNameKeepLowercase": "Nome do nó ESPHome. Mantenha em minúsculas com hifens.",
        "esphomeNodeNameLowercaseLetters": "Nome do nó ESPHome. Use letras minúsculas, números e hifens.",
        "esphomeReportsDisplayCommunicationFailed": "Se o ESPHome informar falha de comunicação com a tela, comece com o padrão ou 50 kHz, confirme o endereço no log da varredura I2C e depois verifique a fiação SDA/SCL e os resistores pull-up.",
        "esphomeSecretsYamlReferences": "Usar referências ao secrets.yaml do ESPHome",
        "expandPreview": "Expandir prévia",
        "expandTimingLedBehaviorControls": "Expanda para ver os controles de temporização e de comportamento dos LEDs. Ficam ocultos por padrão para manter limpo o caminho de fiação comum.",
        "expandedViewDisplayBusPer": "Visualização expandida do barramento da tela e das saídas LED por sensor.",
        "expandedViewEsp32RelayBoard": "Visualização expandida da placa de relé ESP32 e da fiação do receptor RF.",
        "expandedViewKeypadDisplayLeds": "Visualização expandida do teclado, da tela, dos LEDs, do buzzer e do roteamento dos módulos opcionais.",
        "fingerprintReader": "Leitor de impressão digital",
        "fingerprintSensing": "Detecção de impressão digital",
        "fingerprintStartupDiagnostics": "Diagnóstico de inicialização da impressão digital",
        "fingerprintUartBaudRate": "Taxa de baud UART do leitor de impressão digital",
        "fingerprintWorkflow": "Fluxo de impressão digital «{{action}}» aberto. Revise o firmware gerado antes de gravar.",
        "fingerprintWorkflowStage": "Fluxo de impressão digital «{{action}}» aberto para a etapa {{stage}}. Revise, baixe e grave a etapa de firmware destacada.",
        "firmwareUpdatesApiEncryptionKey": "As atualizações de firmware usam a chave de criptografia da API, então o envio é criptografado e não é preciso uma senha OTA separada. Requer o ESPHome Device Builder 2026.9 ou mais recente. Se o dispositivo ainda executar firmware compilado com um ESPHome anterior à 2026.9, o builder não enviará uma atualização criptografada: instale uma vez no modo legado a partir de um builder 2026.9+ e depois volte ao modo normal.",
        "firstKeypadWiresInterpretedColumns": "Os primeiros fios do teclado são interpretados como colunas e os restantes como linhas.",
        "firstKeypadWiresInterpretedRows": "Os primeiros fios do teclado são interpretados como linhas e os restantes como colunas.",
        "followRubiseBackendPolicy": "Seguir a política do backend do RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Nome amigável do dispositivo",
        "future": "futuro",
        "generatedPanelServicesMatchAlarm": "Os serviços gerados do painel correspondem ao papel alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update e as chamadas de saída arm/disarm/keypad_intent. Os painéis de alarme usam os serviços da API ESPHome do Home Assistant, não MQTT.",
        "generatedServicesMatchCredentialReader": "Os serviços gerados correspondem ao papel credential_reader: entrada canônica credential_scan mais os serviços correlacionados de retorno do leitor, cadastro, identificação e status. Este dispositivo nunca expõe controles de armar ou desarmar e nunca autoriza credenciais localmente.",
        "generationBlockedValidation": "Geração bloqueada pela validação.",
        "genericSensorType": "genérico",
        "gpio4RecommendedDefaultCommonEsp32": "O GPIO4 é o padrão recomendado para as compilações ESP32 de relé comuns. Os pinos acima de GPIO39 são mostrados para planejamento, mas a validação os bloqueia no ESP32.",
        "gpioAssignments": "Atribuições de GPIO",
        "gpioNumber": "Número do GPIO",
        "greenLed": "LED verde",
        "ground3v3OtherCommonReturn": "O terra, o 3V3 e outros retornos comuns são omitidos de propósito para manter o roteamento legível.",
        "groundReturnShownPinoutRouted": "O terra/retorno é mostrado apenas como pinagem. A prévia roteada só desenha o caminho do sinal.",
        "howLongDisplayStaysAwake": "Por quanto tempo a tela fica ativa após uma mudança de estado ou reconexão.",
        "howLongEachSensorLed": "Por quanto tempo cada LED de sensor fica aceso após uma atividade.",
        "howLongPairingSuccessDuplicate": "Por quanto tempo as mensagens de sucesso, duplicado ou falha do pareamento ficam visíveis.",
        "howLongSensorActivityStays": "Por quanto tempo a atividade de um sensor fica visível na tela.",
        "howLongStartupScreenStays": "Por quanto tempo a tela de inicialização fica visível após ligar.",
        "howLongStartupStatusLed": "Por quanto tempo o status de inicialização e o autoteste dos LEDs ficam ativos após ligar.",
        "howManyPerSensorLeds": "Quantos LEDs por sensor este painel deve acionar.",
        "i2cAddress": "Endereço I2C",
        "i2cBusSpeed": "Velocidade do barramento I2C",
        "i2cDisplayHeader": "Cabeçalho da tela I2C",
        "i2cTimeout": "Tempo limite I2C",
        "inputFeedbackWakeDuration": "Duração de ativação após uma entrada",
        "integratedHomeAlarmRfBridge": "RF Bridge RUBISE integrado",
        "keep0DoNotWant": "Mantenha em 0 se não quiser que o tráfego de sinal de vida ative a tela do painel.",
        "keypad": "Teclado",
        "keypadConnectorStatus": "Ordem do conector do teclado definida como {{order}}. Linhas efetivas: {{rows}}. Colunas efetivas: {{columns}}.",
        "keypadDisabled": "Teclado desativado",
        "keypadRecommendedDefaults": "Padrões recomendados: A = Armar em casa, B = Armar ausente, C = Limpar entrada, D = Desarmar. A tecla # pode confirmar o desarmamento e a tecla * pode limpar o PIN digitado.",
        "keypadSize": "Tamanho do teclado",
        "keypadTransposedHint": "Se as teclas parecerem transpostas, mude a chave de ordem do conector acima em vez de reescrever cada pino à mão.",
        "keypadWithSize": "Teclado {{size}}",
        "label": "Rótulo",
        "ledCommandDuration": "Duração do comando do LED",
        "ledCommandFeedback": "LED na resposta a um comando",
        "ledDuringPairing": "LED durante o pareamento",
        "ledHeartbeatDuration": "Duração do sinal de vida do LED",
        "ledHoldDuration": "Duração de retenção do LED",
        "ledPairingResult": "LED no resultado do pareamento",
        "ledSelfTestDuration": "Duração do autoteste dos LEDs",
        "ledSensorEventDuration": "Duração do LED em um evento de sensor",
        "ledSensorEvents": "LED em eventos de sensores",
        "ledSlotCount": "Quantidade de slots de LED",
        "ledStartupSelfTest": "Autoteste dos LEDs na inicialização",
        "ledStateHeartbeat": "LED no sinal de vida do estado",
        "ledStateUpdates": "LED em atualizações de estado",
        "ledTriggeredAlarm": "LED com o alarme disparado",
        "ledType": "Tipo de LED",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "Senha OTA legada (ESPHome Device Builder anterior à 2026.9)",
        "lengthEachOffBeepPulse": "Duração de cada pulso do bipe.",
        "loggerLevel": "Nível do log",
        "lowCurrent33vActive": "Buzzers ativos de 3,3 V e baixa corrente costumam poder ser acionados direto por um GPIO do ESP32, mas verifique antes o consumo de corrente.",
        "lowerValuesMakeKeypadPresses": "Valores menores fazem as teclas pressionadas aparecerem mais rápido na tela, ao custo de mais redesenhos.",
        "lowerValuesRedrawOledMore": "Valores menores redesenham o OLED com mais frequência e refletem as mudanças mais rápido.",
        "managedSensor": "Sensor gerenciado",
        "managedSensorLabelsComeHome": "Os rótulos dos sensores gerenciados vêm do RUBISE. Alimentação e terra são omitidos para manter legível o roteamento do sinal.",
        "managedSensorLedMap": "Mapa de LEDs dos sensores gerenciados",
        "manualBoardId": "Id da placa manual",
        "mapsOneGpioOutputOne": "Associa uma saída GPIO a um indicador de atividade de um sensor gerenciado.",
        "matrixColumns": "Colunas: {{pins}}",
        "matrixRows": "Linhas: {{pins}}",
        "milliseconds": "Milissegundos",
        "moduleDuplicated": "Módulo duplicado.",
        "moduleSaved": "Módulo salvo.",
        "mostGrowCompatibleReaders57600": "A maioria dos leitores compatíveis com Grow usa 57600. Altere apenas se a documentação do leitor indicar outra taxa.",
        "mostSmallOleds0x3cTry": "A maioria dos OLEDs pequenos usa 0x3C; tente 0x3D se o painel não responder.",
        "mustLeast8CharactersUsed": "Deve ter pelo menos 8 caracteres, se usado.",
        "n100khzStandardMode": "100 kHz - modo padrão",
        "n10khzConservativeOledDefault": "10 kHz - padrão conservador para OLED",
        "n10khzTroubleshootingLongWires": "10 kHz - diagnóstico / fios longos",
        "n10msRecommendedEspIdfOled": "10 ms - recomendado para diagnóstico de OLED com ESP-IDF",
        "n13msEspIdfMaximum": "13 ms - máximo do ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "Buzzer ativo de 3,3 V",
        "n33vActiveBuzzerDirect": "Buzzer ativo de 3,3 V · GPIO direto possível se a corrente for baixa",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "Teclados 3x3 só coletam os dígitos 1-9. Adicione botões de ação para os comandos de armar e desarmar.",
        "n433MhzRfReceiver": "Receptor RF de 433 MHz",
        "n50khzConservative": "50 kHz - conservador",
        "n50khzModerate": "50 kHz - moderado",
        "n50msArduinoStyleForgivingTimeout": "50 ms - tempo limite tolerante no estilo Arduino",
        "n5vActiveBuzzer": "Buzzer ativo de 5 V",
        "n5vActiveBuzzerDriverTransistor": "Buzzer ativo de 5 V · requer driver ou transistor",
        "n5vActiveBuzzersShouldDriven": "Buzzers ativos de 5 V devem ser acionados por um transistor ou estágio driver, não diretamente pelo pino do ESP32.",
        "noBoardSelected": "Nenhuma placa selecionada",
        "noManagedSensorsAvailableYet": "Ainda não há sensores gerenciados disponíveis. Adicione-os primeiro na área Sensores/Dispositivos e volte aqui para atribuí-los aos slots de LED.",
        "noOutgoingServices": "sem serviços de saída",
        "noTagGeneric": "Sem tag / genérico",
        "none": "nenhum",
        "normalizedEsphome": "normalizado no ESPHome",
        "notUsed": "Não usado",
        "offDefaultBecauseStateChanges": "Desativado por padrão porque as mudanças de estado já costumam ser visíveis na tela.",
        "offDefaultKeepNormalActivity": "Desativado por padrão para manter silenciosa a atividade normal.",
        "oledDisplay": "Tela OLED",
        "oneTwoThreeChannelsDepending": "Use um, dois ou três canais, conforme a quantidade de cores de LED que você realmente ligou.",
        "openSectionTuneDisplayWording": "Abra esta seção para ajustar os textos da tela na inicialização, em eventos de sensores, nas sobreposições de alarme e no pareamento.",
        "openSectionTuneTextPrinted": "Abra esta seção para ajustar o texto mostrado na tela do painel. Cada grupo abaixo controla um momento diferente da experiência do painel.",
        "openSetupApWithoutPassword": "Abrir o ponto de acesso de configuração sem senha",
        "optionalBacklightControlTftPresets": "Controle opcional da luz de fundo para as predefinições TFT.",
        "optionalConnectReaderPinExplicitly": "Opcional. Ligue apenas a um pino do leitor explicitamente identificado como WAKEUP, TOUCH ou detecção de dedo; caso contrário, deixe vazio.",
        "optionalModules": "Módulos opcionais",
        "optionalOledsRequiredSomeTft": "Opcional para OLED; necessário em algumas predefinições TFT.",
        "optionalResetLineDisplaysExpose": "Linha de reset opcional para telas que a oferecem.",
        "optionalTftBacklightControl": "Controle opcional da luz de fundo TFT.",
        "otaPasswordValue": "Valor da senha OTA",
        "otaSecretName": "Nome do segredo OTA",
        "otaUpdateSecurity": "Segurança das atualizações OTA",
        "outputStaysConfiguredHoldTime": "Esta saída permanece ligada pelo tempo de retenção configurado quando o sensor associado informa atividade.",
        "pairingResultWakeDuration": "Duração de ativação após o resultado do pareamento",
        "pathDesignedActiveBuzzersBuilt": "Este caminho foi pensado para buzzers ativos com oscilador embutido. O ESP32 apenas liga e desliga o buzzer para criar os bipes do alarme.",
        "pinMaxLength": "Tamanho máximo do PIN",
        "pinPolicyArming": "Política de PIN para armar",
        "pinPolicyDisarming": "Política de PIN para desarmar",
        "pinoutPreview13Discrete": "Prévia da pinagem para 1-3 LEDs discretos",
        "pinsColumnsThenRows": "Os pinos 1-{{count}} são tratados como colunas e depois os pinos {{start}}-{{end}} como linhas.",
        "pinsColumnsThenRows_one": "Os pinos 1-{{count}} são tratados como colunas e depois os pinos {{start}}-{{end}} como linhas.",
        "pinsRowsThenColumns": "Os pinos 1-{{count}} são tratados como linhas e depois os pinos {{start}}-{{end}} como colunas.",
        "pinsRowsThenColumns_one": "Os pinos 1-{{count}} são tratados como linhas e depois os pinos {{start}}-{{end}} como colunas.",
        "pn532Cs": "CS do PN532",
        "pn532GndGround": "GND do PN532 -> Terra",
        "pn532OutputEsp32ControllerInput": "Saída do PN532 para a entrada do controlador ESP32.",
        "pn532SpiClock": "Clock SPI do PN532",
        "pn532SpiWiring": "Fiação SPI do PN532",
        "pn532Vcc3v3VerifyBoard": "VCC do PN532 -> 3V3 (verifique sua placa)",
        "presetsLimitedVerifiedEsphomeDriver": "As predefinições se limitam a combinações de driver/barramento do ESPHome verificadas, e não a nomes comerciais genéricos.",
        "previewShowsCurrentDisplayBus": "A prévia mostra a fiação atual do barramento da tela e o mapa de slots de LED associados a sensores gerenciados do RUBISE.",
        "previewShowsPhysicalReceiverWiring": "A prévia mostra apenas a fiação física do receptor.",
        "quickVisualCheckBeforeSaving": "Uma checagem visual rápida antes de salvar ou gravar. Mostra o plano atual de pinos, a ordem do conector e os módulos opcionais.",
        "rc522GndGround": "GND do RC522 -> Terra",
        "rc522ResetNotConnected": "RESET do RC522 -> Não conectado",
        "rc522Vcc3v3": "VCC do RC522 -> somente 3V3",
        "readsIso14443NfcTags": "Lê tags NFC ISO 14443-A e envia cada UID ao gerenciador de credenciais do RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternativa recomendada ao RC522. O RC522 e o PN532 são mutuamente exclusivos em uma mesma definição de painel.",
        "recommendedDefaultGpio4DataCommon": "Padrão recomendado: use o GPIO4 para DATA nas compilações ESP32 de relé comuns. A prévia segue a seleção atual do gerador.",
        "recommendedGpios": "Usar os GPIOs recomendados",
        "recommendedGpiosMirrorKnownGood": "Os GPIOs recomendados reproduzem o layout já testado do controlador anterior. Ajuste-os se a sua fiação for diferente.",
        "recommendedGpiosPreselectedWorkingBaseline": "Os GPIOs recomendados vêm pré-selecionados para uma base funcional. Altere qualquer um deles para combinar com a sua fiação.",
        "recommendedHomeAssistantAllowsAction": "Recomendado. Quando o Home Assistant permite uma ação sem PIN, exija um toque em # antes de enviar para evitar ativação acidental.",
        "redLed": "LED vermelho",
        "relayConnectionCaption": "A prévia mostra apenas a conexão física do receptor: DATA -> {{pin}}, mais 3V3 e GND.",
        "relayManagerCompat": "As rajadas de relé geradas são enviadas por {{burst}}, o nó se anuncia com {{ping}} e o relé expõe {{outgoing}} para a sincronização conduzida pelo gerenciador. Perfil de papel do relé atual: entrada {{incoming}}.",
        "relayV3SendsRawRf": "O relé envia rajadas RF brutas pela rota gerenciada do RF Bridge integrado.",
        "relayV3WorkflowOpenedRegenerate": "O arquivo do dispositivo está aberto. Gere-o novamente, confira e grave o dispositivo.",
        "relayWiringGuide": "Guia de fiação do relé",
        "relayWiringPreview": "Prévia da fiação do relé",
        "requireConfirmationPinFreeActions": "Exigir confirmação para ações sem PIN",
        "resolvedSpiBus": "Barramento SPI resolvido: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Rajada RF recebida",
        "rfBurstTarget": "Destino da rajada RF",
        "rfReceiverGpio": "GPIO do receptor RF",
        "routingLegend": "Legenda do roteamento",
        "rowsFirst": "linhas primeiro",
        "rowsFirst2": "Linhas primeiro",
        "rubisePanelSetting": "Usar a configuração do painel RUBISE",
        "saveBeforeGenerating": "Salve o módulo antes de gerar o YAML para que o mapeamento trocado seja o exportado.",
        "savedModuleUsedOptionalSecrets": "Salvo com este módulo e usado na prévia opcional do secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Salvo com este módulo e escrito diretamente no YAML principal.",
        "screenText": "Texto na tela",
        "seconds": "Segundos",
        "secretsModeExplainer": "O modo secrets.yaml mantém limpo o YAML principal do dispositivo e referencia nomes guardados no secrets.yaml do ESPHome. O modo simples escreve os valores reais de chaves e senhas diretamente no YAML gerado.",
        "secretsModeKeepsMainYaml": "O modo de segredos mantém limpo o YAML principal e pode gerar uma prévia correspondente do secrets.yaml. O modo simples escreve os valores sensíveis diretamente no YAML do dispositivo.",
        "secretsYamlKeyFallbackProvisioning": "A chave do secrets.yaml da senha do ponto de acesso de provisionamento de contingência. As senhas ESPHome/WPA devem ter pelo menos 8 caracteres.",
        "secretsYamlKeyUsedEsphome": "A chave do secrets.yaml usada pelo ESPHome para a criptografia da API.",
        "secretsYamlKeyUsedLegacy": "A chave do secrets.yaml usada para a antiga senha OTA do ESPHome.",
        "selectGpio": "Selecionar GPIO",
        "selectManagedSensor": "Selecionar sensor gerenciado",
        "sendWithoutPin": "Enviar sem PIN",
        "sensorEventRepeatInterval": "Intervalo de repetição de eventos de sensores",
        "sensorEventWakeDuration": "Duração de ativação por evento de sensor",
        "sensorLeds": "LEDs de sensores",
        "sensorOfType": "Sensor do tipo {{type}}",
        "sensorWakeDuration": "Duração de ativação por sensor",
        "sentUpstreamHomeAlarm": "enviado ao RUBISE",
        "setHardwareSwitchesJumpersSpi": "Coloque as chaves/jumpers de hardware em modo SPI antes de ligar a alimentação",
        "setPn532BoardSwitchesJumpers": "Coloque as chaves ou jumpers da placa PN532 em modo SPI antes de alimentá-la. Siga os requisitos de tensão impressos no seu módulo específico.",
        "setupApPasswordValue": "Valor da senha do ponto de acesso de configuração",
        "setupApSecretName": "Nome do segredo do ponto de acesso de configuração",
        "setupApSecurity": "Segurança do ponto de acesso de configuração",
        "shownHomeAssistantUsedSetup": "Mostrado no Home Assistant e usado para o nome do ponto de acesso de configuração.",
        "showsTimeAlarmStateMost": "Mostra a hora, o estado do alarme e a atividade mais recente de um sensor gerenciado.",
        "signalFlow": "Fluxo do sinal",
        "singleColumnLayoutShownSmaller": "O layout em coluna única é mostrado para conjuntos menores de sensores.",
        "singleLedsShownStandardTwo": "LEDs simples são mostrados como encapsulamentos padrão de dois pinos. Os retornos de alimentação e comum aparecem só na pinagem e não são roteados.",
        "spiDisplayHeader": "Cabeçalho da tela SPI",
        "startupMessageDuration": "Duração da mensagem de inicialização",
        "startupScreenDuration": "Duração da tela de inicialização",
        "stateChangeRepeatInterval": "Intervalo de repetição de mudanças de estado",
        "stateCheckerCaption": "O verificador de estado associa cada slot de LED a um sensor gerenciado do RUBISE, então o painel do dispositivo reflete os ids reais do gerenciador de sensores em vez de nomes fixos.",
        "stateCheckerReusesVerifiedDisplay": "O verificador de estado reutiliza a lista de predefinições de tela verificadas do painel de alarme, mas aqui só são geradas as funções de tela e saída.",
        "stateCheckerUsesManagedSensor": "O verificador de estado usa os ids de sensores gerenciados do RUBISE. Atribua os sensores neste gerador em vez de fixar sensor_1, sensor_2 etc.",
        "stateCheckerWiringGuide": "Guia de fiação do verificador de estado",
        "stateCheckerWiringPreview": "Prévia da fiação do verificador de estado",
        "stateHeartbeatWakeDuration": "Duração de ativação por sinal de vida do estado",
        "stateUpdateWakeDuration": "Duração de ativação por atualização de estado",
        "stateWakeDuration": "Duração de ativação por estado",
        "switchBetweenSecondsMillisecondsEditing": "Alterne entre segundos e milissegundos ao editar os tempos da tela e dos LEDs.",
        "taggedBlue": "Etiquetado azul",
        "taggedGreen": "Etiquetado verde",
        "taggedRed": "Etiquetado vermelho",
        "theseLabelsFeedStraightGenerated": "Estes rótulos alimentam diretamente a lambda de tela gerada, então você pode mudar os textos do painel sem editar o YAML à mão depois de exportar.",
        "theseLabelsFeedStraightGenerated2": "Estes rótulos alimentam diretamente a lambda de tela gerada do verificador de estado, então você pode personalizar os textos do painel sem editar o YAML à mão depois de exportar.",
        "timingEditorUnits": "Unidades do editor de tempos",
        "timingValuesStoredMillisecondsCan": "Os tempos são guardados em milissegundos. Aqui você pode editá-los em segundos ou em milissegundos brutos.",
        "timingsOptionalDisplayWordingState": "Tempos e textos de tela opcionais do painel do verificador de estado.",
        "transistorDriverStage5vActive": "Use um transistor ou um estágio driver para buzzers ativos de 5 V. O gerador mantém a mesma lógica de GPIO, mas o caminho de hardware precisa ter buffer.",
        "triggerRepeatInterval": "Intervalo de repetição do disparo",
        "triggeredWakeDuration": "Duração de ativação por disparo",
        "uartLinesCrossEsp32Tx": "As linhas UART se cruzam: TX do ESP32 → RX do leitor, e TX do leitor → RX do ESP32. Use um terra comum e a tensão exigida pelo modelo exato do leitor.",
        "unassigned": "Não atribuído",
        "upThreeSeparateSingleColor": "Use até três LEDs independentes de uma só cor. Etiquetá-los como vermelho, verde e azul permite que se comportem como um indicador RGB discreto.",
        "usedGenerateOptionalSecretsYaml": "Usado para gerar a prévia opcional do secrets.yaml. Deve ter pelo menos 8 caracteres, se informado.",
        "usedGenerateOptionalSecretsYaml2": "Usado para gerar a prévia opcional do secrets.yaml.",
        "usedOledDisplayBus": "Usado para o barramento da tela OLED.",
        "useful3x3KeypadsPanelsDedicated": "Útil para teclados 3x3 ou painéis com botões dedicados de Em casa/Ausente/Desarmar.",
        "usesEsphomeFingerprintGrowOver": "Usa o fingerprint_grow do ESPHome por UART. O cadastro e a autenticação são tratados de forma centralizada pelo gerenciador de credenciais.",
        "vcc3v3GndGroundIrq": "VCC: somente 3V3 · GND: Terra · IRQ: Não conectado",
        "visualGuideDisplayBusSensor": "Guia visual do barramento da tela e das saídas LED de sensores atualmente atribuídas no gerador.",
        "visualGuideEsp32RelayBoard": "Guia visual da placa de relé ESP32 e da fiação do receptor RF.",
        "wakeDisplayShowState": "Ativar tela / mostrar estado",
        "wiringBoardPins": "Pinos da sua placa",
        "wiringBoardPinsHelp": "Conte os pinos das duas bordas da sua placa e escolha aqui o mesmo número.",
        "wiringBuiltInScreen": "Integrado à placa, nada a conectar.",
        "wiringChoiceCaution": "{{net}}, também usado pelo próprio ESP32",
        "wiringChoiceSwap": "{{net}}, trocar com {{pin}}",
        "wiringChoosePin": "Escolher um pino",
        "wiringClear": "Limpar marcas",
        "wiringFit": "Ajustar à janela",
        "wiringFixAll": "Corrigir tudo",
        "wiringFixMove": "Mudar para {{pins}}",
        "wiringFixScreen": "Usar estes pinos",
        "wiringFixUse": "Usar {{pins}}",
        "wiringGenericBoard": "O RUBISE não sabe onde ficam os pinos nesta placa, por isso mostra apenas os que estão em uso. Guie-se pelos nomes impressos na placa.",
        "wiringIntro": "Aponte para um fio, um pino ou um componente para seguir a conexão. Marque cada conexão à medida que a fizer.",
        "wiringIssueBoot": "O ESP32 também verifica estes pinos ao iniciar: {{pins}}. Se a placa não iniciar com tudo conectado, mude um deles para outro pino.",
        "wiringIssueBuiltIn": "A tela desta placa está ligada a pinos fixos, então as configurações precisam corresponder: {{pins}}.",
        "wiringIssueConflict": "{{pin}} é usado mais de uma vez: {{parts}}.",
        "wiringIssueConsole": "A conexão USB também usa estes pinos: {{pins}}. O envio por USB pode falhar enquanto houver algo conectado a eles.",
        "wiringIssueFlash": "{{pin}} pertence à memória do próprio ESP32 e não pode ser usado.",
        "wiringIssueInputOnly": "{{pin}} só consegue ler sinais, então não pode controlar {{parts}}.",
        "wiringIssueMissing": "{{pin}} ainda não tem pino.",
        "wiringIssueNoPull": "{{pin}} não tem resistor de pull dentro do ESP32, então seria preciso adicionar um à mão para {{parts}}.",
        "wiringIssueNotOnBoard": "{{pin}} não está entre os pinos desta placa.",
        "wiringIssueOctal": "Placas com memória extra (o nome do módulo termina em R8 ou R16) usam estes pinos para ela: {{pins}}. Verifique a sua antes de conectar algo aí.",
        "wiringMove": "{{pin}} está em {{net}}. Escolha um pino iluminado para mudá-lo. Os pinos verdes estão livres. Os laranja estão ocupados por outro fio, que então troca de lugar, ou têm uma segunda função no ESP32.",
        "wiringMoveMissing": "{{pin}} ainda não tem pino. Escolha um dos pinos iluminados.",
        "wiringMoveNone": "Nenhum outro pino desta placa serve para {{pin}}.",
        "wiringMoveTo": "Mudar para",
        "wiringNeedBaseResistor": "Resistor de 1 kΩ, para o transistor",
        "wiringNeedBreadboard": "Protoboard, ou uma placa para soldar",
        "wiringNeedButton": "Botão de pressão",
        "wiringNeedBuzzer3": "Buzzer ativo, 3,3 V",
        "wiringNeedBuzzer5": "Buzzer ativo, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Resistor de 220–330 Ω, para os LEDs",
        "wiringNeedPullResistor": "Resistor de 10 kΩ, para pinos sem um interno",
        "wiringNeedRgbAnode": "LED RGB, ânodo comum",
        "wiringNeedRgbCathode": "LED RGB, cátodo comum",
        "wiringNeedTransistor": "Transistor NPN, como o BC547 ou o 2N2222",
        "wiringNeedUsb": "Cabo USB que também transmita dados, não só energia",
        "wiringNeedWires": "Fios jumper, de preferência alguns a mais",
        "wiringNeeds": "O que você precisa",
        "wiringNoFreePin": "Não resta nenhum pino livre para isso. Desative um componente ou use uma placa com mais pinos.",
        "wiringNotConnected": "Não conectado",
        "wiringPinCount": "{{count}} pinos",
        "wiringPlaceLeft": "Borda esquerda da placa, pino {{hole}} a partir da antena",
        "wiringPlaceLeftInner": "Lado esquerdo, fileira interna, pino {{hole}} a partir da antena",
        "wiringPlaceRight": "Borda direita da placa, pino {{hole}} a partir da antena",
        "wiringPlaceRightInner": "Lado direito, fileira interna, pino {{hole}} a partir da antena",
        "wiringPreview": "Prévia da fiação",
        "wiringPrint": "Imprimir",
        "wiringPrintCheck": "Verifique antes de conectar qualquer coisa",
        "wiringPrintPart": "Componente",
        "wiringPrintPin": "Pino do componente",
        "wiringPrintPlace": "Onde fica",
        "wiringPrintProblems": "Resolva estes problemas antes de conectar qualquer coisa",
        "wiringPrintTarget": "Conecta em",
        "wiringPrintWires": "Conexões",
        "wiringProgress": "{{done}} de {{total}} conectados",
        "wiringRail": "Trilha de {{net}}",
        "wiringRailHint": "Uma trilha de alimentação é uma fileira longa de uma protoboard, ou uma pequena barra de terminais. Um único fio da placa a alimenta, e todos os componentes que precisam de {{net}} se conectam a ela.",
        "wiringRails": "Trilhas de alimentação",
        "wiringResistor": "Um resistor de 220–330 Ω em série com cada cor",
        "wiringSave": "Salvar imagem",
        "wiringStepBack": "Voltar",
        "wiringStepCount": "Fio {{step}} de {{total}}",
        "wiringStepDone": "Feito, próximo",
        "wiringStepPower": "Mantenha a placa fora da energia enquanto conecta os fios.",
        "wiringStepSkip": "Pular",
        "wiringSteps": "Conectar passo a passo",
        "wiringStepsFinished": "Está tudo conectado",
        "wiringStepsFinishedHelp": "Antes de ligar a placa na energia, verifique mais uma vez se nenhum fio de 3V3 ou 5V encosta no GND.",
        "wiringStepsLeave": "Mostrar tudo",
        "wiringTick": "{{part}}: {{pin}} em {{target}}",
        "wiringTransistor": "Use um transistor NPN como o BC547 ou o 2N2222. A ordem dos terminais (C, B, E) varia conforme o modelo, então verifique o seu.",
        "wiringUartCross": "TX e RX se cruzam entre o módulo e a placa",
        "wiringVoltageChoice": "Verifique o seu módulo: alguns precisam de 3,3 V, outros de 5 V.",
        "wiringWhichBoard": "Sua placa",
        "wiringWhichBoardHelp": "Placas com este identificador existem em mais de um formato. Escolha a que se parece com a sua.",
        "wiringZoomIn": "Ampliar",
        "wiringZoomOut": "Reduzir",
        "writePlainValuesYaml": "Escrever os valores simples no YAML",
        "writtenDirectlyMainYaml": "Escrito diretamente no YAML principal.",
        "writtenDirectlyMainYamlMust": "Escrito diretamente no YAML principal. Deve ter pelo menos 8 caracteres.",
        "yamlCopied": "YAML copiado.",
        "yamlGenerated": "YAML gerado.",
        "messages": {
          "state_checker_startup": {
            "title": "Inicialização e repouso",
            "description": "Abre o texto mostrado enquanto a tela inicia, aguarda a hora ou está desconectada do Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Título de inicialização",
                "help": "Cabeçalho superior mostrado durante a inicialização."
              },
              "startup_line1": {
                "label": "Linha de inicialização 1",
                "help": "Linha principal de inicialização enquanto o verificador fica online."
              },
              "startup_line2": {
                "label": "Linha de inicialização 2",
                "help": "Linha secundária de inicialização abaixo do cabeçalho."
              },
              "no_time": {
                "label": "Rótulo sem hora",
                "help": "Mostrado quando o verificador ainda não tem um relógio válido."
              },
              "ha_off": {
                "label": "Rótulo de HA offline",
                "help": "Mostrado quando o Wi-Fi funciona mas a API do HA está offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sobreposições de sensores e alarme",
            "description": "Abre os rótulos da atividade atual dos sensores, do nome de sensor reserva e das mensagens de armamento e contagem regressiva.",
            "fields": {
              "sensor_title": {
                "label": "Título do evento de sensor",
                "help": "Mostrado enquanto uma sobreposição de LED ou de evento de sensor está ativa."
              },
              "sensor_fallback": {
                "label": "Nome de sensor reserva",
                "help": "Usado quando o Home Assistant não fornece um nome de sensor."
              },
              "alarm_fallback": {
                "label": "Rótulo de alarme reserva",
                "help": "Texto reserva se um alarme disparado não tiver rótulo de sensor."
              },
              "pending_title": {
                "label": "Título de armamento",
                "help": "Mostrado enquanto o sistema faz a contagem regressiva para o estado armado."
              },
              "entry_title": {
                "label": "Título do atraso de entrada",
                "help": "Mostrado durante a contagem regressiva do atraso de entrada, enquanto o alarme ainda pode ser desarmado."
              },
              "pending_default_mode": {
                "label": "Modo reserva ao armar",
                "help": "Usado quando falta o texto do modo armado."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Mensagens de pareamento",
            "description": "Abre os rótulos usados durante o pareamento e para os resultados de sucesso, duplicado ou falha.",
            "fields": {
              "pairing_title": {
                "label": "Título de pareamento",
                "help": "Cabeçalho mostrado enquanto o modo de pareamento está ativo."
              },
              "pairing_result_title": {
                "label": "Título do resultado do pareamento",
                "help": "Cabeçalho mostrado quando o pareamento termina."
              },
              "pairing_success": {
                "label": "Texto de pareamento bem-sucedido",
                "help": "Texto principal mostrado quando o pareamento tem sucesso."
              },
              "pairing_duplicate": {
                "label": "Texto de pareamento duplicado",
                "help": "Texto principal mostrado quando o sensor já é conhecido."
              },
              "pairing_fail": {
                "label": "Texto de falha de pareamento",
                "help": "Texto principal mostrado quando o pareamento falha."
              }
            }
          },
          "startup_idle": {
            "title": "Inicialização e repouso",
            "description": "Abre o texto mostrado enquanto o painel inicia, aguarda a hora ou está ocioso sem estar ainda totalmente conectado.",
            "fields": {
              "startup_title": {
                "label": "Título de inicialização",
                "help": "Cabeçalho superior mostrado durante a tela de inicialização."
              },
              "startup_line1": {
                "label": "Linha de inicialização 1",
                "help": "Primeira linha principal mostrada enquanto o painel fica online."
              },
              "startup_line2": {
                "label": "Linha de inicialização 2",
                "help": "Linha secundária mostrada abaixo da mensagem de inicialização."
              },
              "no_time": {
                "label": "Rótulo sem hora",
                "help": "Mostrado quando o painel ainda não tem um relógio válido."
              },
              "ha_off": {
                "label": "Rótulo de HA offline",
                "help": "Mostrado quando o painel tem alimentação mas o Home Assistant não está conectado."
              }
            }
          },
          "arming_pin": {
            "title": "Armamento e pedidos de PIN",
            "description": "Abre o texto usado para a contagem regressiva, a prontidão da digitação do PIN e o fluxo local do teclado.",
            "fields": {
              "pending_title": {
                "label": "Título de armamento",
                "help": "Cabeçalho mostrado enquanto o sistema faz a contagem regressiva para um modo armado."
              },
              "entry_title": {
                "label": "Título do atraso de entrada",
                "help": "Mostrado durante a contagem regressiva do atraso de entrada, enquanto o alarme ainda pode ser desarmado."
              },
              "pending_default_mode": {
                "label": "Modo reserva ao armar",
                "help": "Texto do modo reserva mostrado quando o modo armado específico não está disponível."
              },
              "pin_ready_title": {
                "label": "Título de PIN pronto",
                "help": "Cabeçalho mostrado depois que os dígitos são digitados, quando o painel aguarda uma ação."
              },
              "pin_ready_detail": {
                "label": "Detalhe de PIN pronto",
                "help": "Linha de ajuda menor mostrada abaixo do cabeçalho de PIN pronto."
              },
              "action_selected_title": {
                "label": "Título de ação selecionada",
                "help": "Cabeçalho pequeno mostrado depois que uma ação de armar ou desarmar é escolhida, quando o painel aguarda a autenticação."
              },
              "pin_confirm_detail": {
                "label": "Detalhe de confirmação",
                "help": "Linha de ajuda menor mostrada depois que uma ação é escolhida, normalmente pedindo ao usuário que digite o PIN e confirme com #."
              },
              "pinless_confirm_detail": {
                "label": "Detalhe de confirmação sem PIN",
                "help": "Linha de ajuda mostrada quando uma ação sem PIN aguarda confirmação."
              },
              "cmd_pin_entry": {
                "label": "Rótulo de digitação do PIN",
                "help": "Texto de sobreposição de comando mostrado enquanto os dígitos são digitados."
              },
              "cmd_pin_ready": {
                "label": "Rótulo de PIN pronto",
                "help": "Texto de sobreposição de comando usado quando o fluxo do teclado informa que o PIN está pronto."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sobreposições de sensores e alarme",
            "description": "Abre os rótulos usados quando aparecem na tela atividade de sensores, o estado de alarme reserva ou sobreposições genéricas de comandos.",
            "fields": {
              "sensor_title": {
                "label": "Título do evento de sensor",
                "help": "Cabeçalho mostrado acima da sobreposição do sensor ou evento atual."
              },
              "sensor_fallback": {
                "label": "Nome de sensor reserva",
                "help": "Usado quando não há nome de sensor disponível no Home Assistant."
              },
              "alarm_fallback": {
                "label": "Rótulo de alarme reserva",
                "help": "Rótulo reserva usado quando o painel precisa de um nome de alarme genérico."
              },
              "command_title": {
                "label": "Título do comando",
                "help": "Cabeçalho mostrado acima das mensagens temporárias de comando ou ação."
              }
            }
          },
          "pairing": {
            "title": "Mensagens de pareamento",
            "description": "Abre o texto usado durante o modo de pareamento e para os resultados de sucesso, duplicado ou falha.",
            "fields": {
              "pairing_title": {
                "label": "Título de pareamento",
                "help": "Cabeçalho mostrado enquanto o modo de pareamento está ativo."
              },
              "pairing_result_title": {
                "label": "Título do resultado do pareamento",
                "help": "Cabeçalho mostrado quando um resultado de pareamento é exibido."
              },
              "pairing_success": {
                "label": "Texto de pareamento bem-sucedido",
                "help": "Texto de resultado principal mostrado em um pareamento bem-sucedido."
              },
              "pairing_duplicate": {
                "label": "Texto de pareamento duplicado",
                "help": "Texto de resultado principal mostrado quando o sensor já é conhecido."
              },
              "pairing_fail": {
                "label": "Texto de falha de pareamento",
                "help": "Texto de resultado principal mostrado quando o pareamento falha."
              }
            }
          },
          "commands": {
            "title": "Rótulos de comandos e ações",
            "description": "Abre os rótulos curtos da resposta local quando o painel é ativado, conecta, perde o Wi-Fi, executa ações ou lê eventos de RFID/impressão digital.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Painel pronto",
                "help": "Mostrado quando o painel iniciou e está pronto."
              },
              "cmd_waiting_for_ha": {
                "label": "Aguardando o HA",
                "help": "Mostrado enquanto um comando aguarda o Home Assistant ou quando a conexão com a API não está disponível."
              },
              "cmd_ha_connected": {
                "label": "HA conectado",
                "help": "Mostrado quando a conexão com a API do HA é restabelecida."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi perdido",
                "help": "Mostrado quando o painel perde a conectividade Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Entrada limpa",
                "help": "Mostrado depois que a ação de limpar entrada apaga o PIN digitado."
              },
              "cmd_disarm_first": {
                "label": "Aviso: desarmar primeiro",
                "help": "Mostrado quando se tenta armar enquanto o alarme está disparado."
              },
              "cmd_arm_home": {
                "label": "Armar em casa",
                "help": "Rótulo de ação mostrado quando o painel pede Armar em casa."
              },
              "cmd_arm_away": {
                "label": "Armar ausente",
                "help": "Rótulo de ação mostrado quando o painel pede Armar ausente."
              },
              "cmd_arm_night": {
                "label": "Armar noite",
                "help": "Rótulo de ação mostrado quando o painel pede Armar noite."
              },
              "cmd_arm_vacation": {
                "label": "Armar férias",
                "help": "Rótulo de ação mostrado quando o painel pede Armar férias."
              },
              "cmd_arm_custom_bypass": {
                "label": "Bypass personalizado",
                "help": "Rótulo de ação mostrado quando o painel pede o bypass personalizado."
              },
              "cmd_disarm": {
                "label": "Desarmar",
                "help": "Rótulo de ação mostrado quando o painel pede Desarmar."
              },
              "cmd_pairing": {
                "label": "Ação de pareamento",
                "help": "Rótulo de ação mostrado quando o painel inicia o pareamento."
              },
              "cmd_no_action": {
                "label": "Sem ação",
                "help": "Mostrado quando uma tecla ou botão está propositalmente mapeado para não fazer nada."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Mostrado quando uma tag RFID/NFC é lida."
              },
              "cmd_finger": {
                "label": "Leitura de dedo",
                "help": "Mostrado enquanto o leitor de impressão digital aguarda um dedo."
              },
              "cmd_finger_ok": {
                "label": "Dedo reconhecido",
                "help": "Mostrado quando o leitor de impressão digital informa uma correspondência bem-sucedida."
              },
              "cmd_finger_fail": {
                "label": "Dedo não reconhecido",
                "help": "Mostrado quando o leitor de impressão digital informa que não há correspondência."
              }
            }
          }
        },
        "types": {
          "relay": "Ponte receptora RF ESP32 que envia ao Home Assistant rajadas de 433 MHz em buffer.",
          "state_checker": "Painel de atividade de alarme ESP32 com um LED por sensor e uma tela de estado compartilhada.",
          "alarm_panel": "Painel de alarme ESP32 com teclado e tela, com botões, RC522 e leitor de impressão digital opcionais.",
          "credential_reader": "Leitor NFC/impressão digital ESP32 dedicado, com retorno de estado local opcional."
        }
      }
    },
    "validation": {
      "required": "Obrigatório",
      "invalid": "Inválido"
    },
    "dialogs": {
      "confirmDelete": "Confirmar exclusão",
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
            "description": "Revise os dispositivos de notificação e o comportamento do volume forçado.",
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
            "description": "Contate destinos extras se um incidente de alarme ou SOS continuar sem resolução.",
            "action": "Abrir escalonamento"
          },
          "reminder": {
            "title": "Lembrete",
            "description": "Configure as notificações de lembrete de alarme ainda disparado.",
            "action": "Abrir lembrete"
          },
          "messageEditor": {
            "title": "Editor de mensagens",
            "description": "Personalize o texto das notificações por idioma e por evento.",
            "action": "Abrir o editor de mensagens"
          },
          "actionable": {
            "title": "Notificações acionáveis",
            "description": "Permita que as notificações móveis confiáveis ofereçam ações seguras do alarme e do SOS.",
            "action": "Abrir notificações acionáveis"
          }
        }
      },
      "devices": {
        "label": "Dispositivos",
        "defaultMode": "Modo de notificação padrão",
        "defaultModeHelp": "Usado em todo tipo de notificação sem modo próprio neste dispositivo, incluindo Alarme disparado e Lembrete de alarme ainda disparado. Um comportamento de gravidade que você nunca alterou segue este modo e nunca é mais alto.",
        "severity": {
          "warning": "Aviso",
          "info": "Info",
          "critical": "Crítico",
          "emergency": "Emergência"
        },
        "severityBehavior": {
          "title": "Comportamento por gravidade",
          "description": "Escolha se cada gravidade envia notificações silenciosas, com vibração ou com som.",
          "osWarning": "Os sistemas operacionais dos celulares ainda podem aplicar as próprias regras de som e de foco, a menos que o volume forçado esteja ativado.",
          "resetDefaults": "Restaurar padrões"
        },
        "volumeOverride": {
          "title": "Volume forçado",
          "description": "Usa payloads de notificação crítica nas gravidades selecionadas quando o modo efetivo é Som.",
          "allow": "Permitir volume/dispositivo forçado",
          "severities": "Gravidades com volume forçado",
          "profile": "Perfil de volume forçado",
          "profileCritical": "Notificação crítica",
          "profileAndroidAlarmStream": "Fluxo de alarme do Android",
          "profileIosCritical": "Alerta crítico do iOS",
          "warning": "Ative isto somente para gravidades de alarme que devem passar por cima do comportamento normal de volume do dispositivo.",
          "test": "Enviar notificação crítica de teste",
          "testSent": "Notificação de teste enviada.",
          "testFailed": "Falha na notificação de teste.",
          "lastTest": "Detalhes do último teste",
          "effectiveMode": "Modo efetivo",
          "overrideActive": "Volume forçado ativo",
          "service": "Serviço",
          "payloadPreview": "Prévia do payload",
          "platformUnknownChooseProfile": "Plataforma não detectada. Escolha manualmente Fluxo de alarme do Android ou Alerta crítico do iOS para um comportamento de volume forçado confiável."
        },
        "platform": {
          "title": "Plataforma",
          "detected": "Plataforma detectada",
          "effective": "Plataforma efetiva",
          "source": "Origem",
          "confidence": {
            "label": "Confiança",
            "high": "Alta",
            "medium": "Média",
            "low": "Baixa",
            "unknown": "Desconhecida"
          },
          "override": "Plataforma forçada",
          "auto": "Detecção automática",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Desconhecida / conservadora",
          "help": "A detecção automática usa os metadados do app para celular do Home Assistant, quando disponíveis. Se a detecção estiver errada, escolha Android ou iOS manualmente.",
          "detectedAndroidRecommendation": "Perfil de volume forçado recomendado: Fluxo de alarme do Android.",
          "detectedIosRecommendation": "Perfil de volume forçado recomendado: Alerta crítico do iOS.",
          "unknownWarning": "Plataforma não detectada. Escolha manualmente Fluxo de alarme do Android ou Alerta crítico do iOS para um comportamento de volume forçado confiável.",
          "profileMismatchWarning": "O perfil selecionado não corresponde à plataforma detectada. O RUBISE ainda respeitará o perfil que você escolheu explicitamente.",
          "sources": {
            "mobile_app_device_info": "Informações do dispositivo do app para celular",
            "mobile_app_entities": "Entidades do app para celular",
            "service_name": "Nome do serviço notify",
            "device_id": "ID do dispositivo",
            "manual": "Substituição manual",
            "auto": "Detecção automática",
            "unknown": "Desconhecida"
          }
        },
        "defaultModeClarification": "Um modo escolhido para um tipo de notificação sempre prevalece. Caso contrário, as notificações de alarme, atraso de entrada, armação e lembrete usam este modo padrão, qualquer que seja a gravidade definida pelo modo armado ou pelo Editor de mensagens. As regras de SOS e de Alerta de sensor usam o comportamento por gravidade abaixo.",
        "receipts": {
          "title": "Acompanhamento de recebimento do Companion",
          "description": "Quando houver suporte, peça ao App Companion do Home Assistant que confirme que o celular recebeu esta notificação. Isto não prova que o usuário a leu.",
          "automatic": "Automático",
          "request": "Sempre solicitar",
          "disabled": "Desativado"
        },
        "setupMoved": {
          "open": "Abrir Dispositivos de notificação",
          "enabled": "{{count}} ativados",
          "enabled_one": "{{count}} ativado",
          "removed": "{{count}} removidos",
          "removed_one": "{{count}} removido",
          "total": "{{count}} destinos ativos",
          "total_one": "{{count}} destino ativo",
          "title": "A configuração dos dispositivos de notificação mudou de lugar",
          "help": "Os grupos, as regras de eventos, as políticas de escalonamento, os modelos do Editor de mensagens e o histórico de notificações continuam em Notificações.",
          "description": "A descoberta, as preferências de envio, os testes, o reparo, a segurança do Companion e a remoção de dispositivos agora são gerenciados juntos em Dispositivos."
        },
        "lockScreenPrivacy": {
          "full": "Mostrar o conteúdo completo",
          "title": "Privacidade da tela de bloqueio",
          "hide_sensitive": "Ocultar detalhes sensíveis",
          "generic": "Mostrar um alerta de alarme genérico",
          "hide_names": "Ocultar nomes de usuários e de sensores",
          "duress": "As notificações de coação sempre usam um alerta genérico e discreto e nunca expõem ações nem mídia.",
          "companionNote": "No app Companion, este texto substitui o alerta inteiro, não apenas a visão da tela de bloqueio, e os alertas ocultos não têm botões nem imagens. Uma cópia do Companion de um celular que passou para o RUBISE também segue a configuração mais restrita do RUBISE.",
          "description": "Escolha o que o app RUBISE pode revelar antes de o celular ser desbloqueado. A caixa de entrada de notificações principal não muda."
        },
        "alarmPresentation": {
          "title": "Alerta de alarme disparado",
          "description": "Como este dispositivo mostra um alarme disparado ou um SOS. Os alertas de coação permanecem sempre discretos.",
          "defaultsPanel": "Os painéis de alarme começam com um alerta em tela cheia e a sirene do alarme.",
          "defaultsPersonal": "Os celulares pessoais começam com uma notificação normal.",
          "style": "Estilo do alerta",
          "styles": {
            "notification": "Notificação",
            "full_screen": "Tela cheia, sobre a tela de bloqueio"
          },
          "sound": "Som",
          "sounds": {
            "default": "Igual às configurações da notificação",
            "alarm": "Sirene do alarme",
            "notification": "Som de notificação",
            "vibrate": "Somente vibrar",
            "silent": "Silencioso"
          },
          "persistent": "Manter até ser tratado",
          "repeatSound": "Repetir o som até ser aberto",
          "reset": "Usar padrões"
        },
        "actionInput": {
          "title": "Botões do alarme",
          "description": "Como este celular confirma Desarmar, Silenciar sirene e Alarme falso a partir de uma notificação. O PIN do alarme basta, mesmo na tela de bloqueio.",
          "noScreenLock": "Este celular não tem bloqueio de tela, então o teclado de PIN é usado até você definir um.",
          "methods": {
            "device_unlock": "Desbloquear este celular (sem PIN)",
            "pin_keypad": "Teclado de PIN em janela pop-up",
            "pin_reply": "Digitar o PIN na notificação"
          }
        },
        "receives": {
          "title": "O que este dispositivo recebe",
          "description": "O dono de cada celular pode alterar isto no app RUBISE. Os alertas de segurança e os alertas que você marcar como sempre ativos não podem ser desativados.",
          "loadFailed": "Não foi possível carregar esta lista. Tente novamente.",
          "skipOwnActions": "Ignorar minhas próprias ações",
          "skipOwnActionsHelp": "Não notifique este dispositivo quando ele mesmo armar ou desarmar o alarme. Alarmes, SOS e falhas sempre chegam.",
          "reasons": {
            "groups": "De {groups}",
            "direct": "Citado na regra",
            "sensorRules": "Das regras {rules}",
            "safety": "Sempre ativo por segurança",
            "admin": "Sempre ativo (definido por você)",
            "opt_in": "Não enviado aos grupos dele; o dono pode ativar",
            "rule_off": "Desativado nas regras",
            "admins_only": "Somente administradores podem ativar isto",
            "not_offered": "Não oferecido a este dispositivo"
          },
          "viaPerson": "como {{name}}"
        },
        "phoneSettings": {
          "title": "Este celular aplica as próprias configurações de notificação",
          "upToDate": "Em dia com o Home Assistant",
          "waiting": "Aguardando o celular sincronizar as alterações mais recentes"
        }
      },
      "groupTab": "Grupos",
      "rules": "Regras",
      "reminder": "Lembrete",
      "enableNotifications": "Ativar notificações",
      "enableNotificationsHelp": "Permite que o RUBISE Home Alarm envie notificações aos destinos configurados.",
      "noTargets": "Nenhum destino de notificação configurado.",
      "silent": "Silencioso",
      "vibrate": "Vibrar",
      "sound": "Som",
      "sameAsNotificationMode": "Igual ao modo de notificação",
      "customEventMeta": "Evento personalizado: {{event}}",
      "notificationLanguage": "Idioma da notificação",
      "delivery": "Envio",
      "deliveryHelp": "Este destino envia eventos personalizados em vez de notificações móveis.",
      "notificationMode": "Modo de notificação",
      "notificationModeHelp": "Controla como este dispositivo recebe as notificações.",
      "escalation": "Escalonamento",
      "escalationHelp": "Repete as notificações enquanto o alarme continuar ativo.",
      "repeatInterval": "Intervalo de repetição (segundos)",
      "maxRepeats": "Máximo de repetições",
      "maxRepeatsHelp": "0 = repetir até o alarme deixar de estar ativo.",
      "escalationOverride": "Modo de escalonamento",
      "virtualAllHelp": "Grupo virtual que contém todos os dispositivos de notificação ativados.",
      "builtInGroupHelp": "Grupo integrado gerenciado pelo RUBISE Home Alarm.",
      "customGroupHelp": "Grupo personalizado de destinos de notificação.",
      "noDevices": "Nenhum dispositivo.",
      "noEnabledDevices": "Nenhum dispositivo ativado.",
      "customGroups": "Grupos personalizados",
      "customGroupsHelp": "Crie grupos de notificação reutilizáveis para as regras.",
      "addGroup": "Adicionar grupo",
      "editGroup": "Editar grupo",
      "addNotificationGroup": "Adicionar grupo de notificação",
      "groupName": "Nome do grupo",
      "groupNameRequired": "O nome do grupo é obrigatório.",
      "internalKey": "Chave interna",
      "builtInFixedKey": "Este grupo integrado usa uma chave fixa.",
      "members": "Membros",
      "noTargetsConfigured": "Nenhum destino configurado.",
      "nobody": "Ninguém",
      "ruleHelp": "Escolha quais grupos ou dispositivos recebem cada tipo de evento.",
      "disabled": "desativado",
      "enabled": "ativado",
      "notifyGroups": "Notificar grupos",
      "stillTriggeredReminder": "Lembrete de atividade com alarme ainda disparado",
      "stillTriggeredReminderHelp": "Após o intervalo, envia um lembrete enquanto o alarme continuar disparado. Mantenha exigida a nova atividade de sensor para lembretes condicionados à atividade ou desative para lembretes por temporizador.",
      "requireNewSensorEvent": "Exigir nova atividade de sensor",
      "requireNewSensorEventHelp": "Quando ativado, os lembretes só são enviados depois que ocorre nova atividade de sensor após o intervalo. Desative para enviar lembretes por temporizador enquanto o alarme continuar disparado.",
      "useWatchdogDelay": "Usar a duração do disparo como intervalo",
      "useWatchdogDelayHelp": "Usa a duração do disparo do modo armado como intervalo do lembrete de atividade.",
      "customDelay": "Intervalo do lembrete de atividade (segundos)",
      "eventTypes": {
        "alarm_triggered": "Alarme disparado",
        "alarm_armed": "Alarme armado",
        "alarm_disarmed": "Alarme desarmado",
        "failed_pin": "PIN incorreto",
        "locked_out": "Conta bloqueada",
        "sensor_anomaly": "Anomalia de sensor",
        "sos_triggered": "SOS / coação",
        "entry_delay_started": "Atraso de entrada iniciado",
        "alarm_still_triggered_reminder": "Alarme ainda disparado (lembrete)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Bateria do sensor fraca",
        "sensor_tamper": "Violação do sensor",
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
        "description": "Personalize os títulos e as mensagens das notificações. Os modelos podem ser substituídos globalmente por idioma ou para um dispositivo de notificação específico. Se um modelo personalizado for inválido, o RUBISE volta aos padrões seguros para que as notificações nunca sejam bloqueadas.",
        "enableCustomTemplates": "Ativar modelos de mensagem personalizados",
        "enableCustomTemplatesHelp": "Quando desativado, o RUBISE usa os padrões de idioma integrados em todas as notificações.",
        "language": {
          "label": "Idioma",
          "devicesUsing": "{count} dispositivo(s) usam este idioma de notificação.",
          "impact": "As alterações aqui afetam {count} dispositivo(s), a menos que tenham a própria substituição de dispositivo."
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
        "imageHelp": "Caminho opcional do Home Assistant começando com /api/ ou /local/. O RUBISE baixa uma imagem diretamente com a conta conectada; redirecionamentos, tipos sem suporte e arquivos com mais de 2 MB são rejeitados.",
        "imagePreview": "Imagem: {path}",
        "advancedActions": "Rótulos de ação opcionais",
        "primaryAction": "Rótulo da ação principal",
        "secondaryAction": "Rótulo da ação secundária",
        "actionLabelsHelp": "Os rótulos de ação são salvos para as plataformas de notificação compatíveis. Deixe em branco para herdar os padrões.",
        "placeholders": {
          "title": "Variáveis disponíveis",
          "description": "Clique em uma variável para copiá-la. Somente as variáveis listadas são permitidas; variáveis desconhecidas ou inseguras são rejeitadas na validação. Use variáveis de rótulos traduzidos, como {mode_label}, {alarm_state_label} e {severity_label}, para um texto amigável ao destinatário.",
          "translatedLabels": "Rótulos traduzidos",
          "translatedLabelsHelp": "Use estes para estados do alarme, modos, gravidade, tipos de sensores, origens, ações, resultados e motivos no idioma de notificação selecionado.",
          "namesAndIds": "Nomes e IDs",
          "namesAndIdsHelp": "Nomes e identificadores do evento, como detalhes de sensor, zona, usuário, incidente, regra ou agendamento.",
          "timing": "Horários e durações",
          "timingHelp": "Variáveis de tempo legíveis, como {duration_text} e {remaining_text}, são localizadas para o idioma de notificação selecionado.",
          "rawAdvanced": "Valores brutos avançados",
          "rawAdvancedHelp": "As variáveis brutas podem ser úteis para diagnóstico ou automações externas, mas podem mostrar IDs armazenados, como armed_home.",
          "other": "Outras variáveis",
          "otherHelp": "Valores seguros adicionais aceitos por este evento de notificação."
        },
        "preview": {
          "title": "Prévia",
          "action": "Ver prévia da mensagem",
          "ok": "Prévia OK",
          "invalid": "Modelo inválido"
        },
        "defaultPreview": "Padrão do idioma",
        "customPreview": "Prévia personalizada",
        "resetEvent": "Redefinir evento",
        "resetLanguage": "Redefinir idioma",
        "resetAll": "Redefinir todos os modelos",
        "sendTest": "Enviar teste",
        "testTarget": "Destino do teste",
        "selectTarget": "Escolha um dispositivo ou grupo",
        "testHelp": "Envia uma notificação de teste com dados de evento de exemplo. O roteamento e o comportamento de gravidade não mudam.",
        "testSent": "Notificação de teste enviada.",
        "saved": "Modelo de notificação salvo.",
        "futureReady": "Este tipo de evento está disponível para modelos, mas pode ainda não ser emitido pelo fluxo atual.",
        "emergencyWarning": "As mensagens de SOS, Coação e alarme disparado são mensagens de emergência. Mantenha-as claras e reconhecíveis.",
        "fallback": {
          "custom": "Usando modelo personalizado",
          "languageDefault": "Usando o padrão do idioma",
          "englishDefault": "Usando o padrão em inglês",
          "hardcoded": "Usando a alternativa de emergência"
        },
        "validation": {
          "empty_required": "Este campo é obrigatório para este evento de emergência",
          "unsupported_syntax": "Somente variáveis simples como {name} são aceitas. Parênteses, colchetes, | e ; não são permitidos.",
          "invalid_media_path": "Use um caminho de imagem /api/ ou /local/ seguro do Home Assistant",
          "media_placeholders_not_supported": "Os caminhos de imagem não podem conter variáveis",
          "unknown_placeholder": "Variável desconhecida",
          "sensitive_placeholder": "Variáveis sensíveis não são permitidas",
          "too_long": "O texto é longo demais",
          "missing_recommended_placeholder": "Variável recomendada ausente",
          "critical_terms_missing": "Os modelos de emergência devem mencionar claramente o tipo de emergência",
          "target_required": "Escolha um destino de teste",
          "save_failed": "Falha ao salvar",
          "preview_failed": "Falha na prévia",
          "test_failed": "Falha no teste",
          "invalid": "Modelo inválido",
          "errorTitle": "Erro no modelo",
          "raw_duration_seconds": "Isto usa segundos brutos. Use {duration_text} ou {remaining_text} para uma notificação mais natural.",
          "raw_enum_placeholder": "Esta variável insere um valor interno. Use a variável *_label correspondente para um texto de notificação traduzido."
        },
        "importExport": "Importar / Exportar",
        "importExportHelp": "Exporte somente as substituições personalizadas. As importações são validadas antes de substituir as substituições atuais.",
        "exportTemplates": "Exportar modelos",
        "importTemplates": "Importar modelos",
        "importJson": "JSON dos modelos",
        "importInvalidJson": "A importação de modelos deve ser um JSON válido.",
        "importFailed": "Falha na importação dos modelos.",
        "importSucceeded": "Importação dos modelos concluída.",
        "loadFailed": "Falha ao carregar os modelos de notificação.",
        "updateFailed": "Falha ao atualizar os modelos de notificação.",
        "resetFailed": "Falha ao redefinir os modelos de notificação.",
        "exportFailed": "Falha na exportação dos modelos.",
        "scope": {
          "label": "Escopo da edição",
          "language": "Idioma",
          "device": "Dispositivo"
        },
        "device": {
          "label": "Dispositivo",
          "fallback": "Idioma do dispositivo: {language}. Ordem de alternativas: substituição do dispositivo, depois substituição do idioma, depois padrão do idioma e, por fim, padrão em inglês.",
          "inheritsLanguage": "Este dispositivo herda atualmente o modelo personalizado de {language} até você salvar uma substituição de dispositivo."
        },
        "titleTemplate": {
          "label": "Modelo do título"
        },
        "bodyTemplate": {
          "label": "Modelo da mensagem"
        },
        "resetDevice": "Redefinir dispositivo",
        "fallbackChain": "Substituição do dispositivo -> substituição do idioma -> padrão do idioma -> padrão em inglês -> alternativa de emergência",
        "statusHelp": "O modelo selecionado segue automaticamente a cadeia de alternativas. O texto personalizado inválido é ignorado no momento do envio.",
        "actions": {
          "save": "Salvar substituição",
          "reset": "Redefinir para o padrão",
          "test": "Enviar notificação de teste",
          "import": "Importar modelos",
          "export": "Exportar modelos",
          "saveLanguageOverride": "Salvar substituição do idioma",
          "saveDeviceOverride": "Salvar substituição do dispositivo",
          "resetThisEvent": "Redefinir este evento",
          "resetSelectedLanguage": "Redefinir o idioma selecionado",
          "resetSelectedDevice": "Redefinir o dispositivo selecionado",
          "resetAllCustomTemplates": "Redefinir todos os modelos personalizados"
        },
        "status": {
          "usingDefault": "Usando o padrão",
          "languageOverride": "Substituição personalizada de idioma ativa",
          "deviceOverride": "Substituição personalizada de dispositivo ativa",
          "deviceAndLanguageOverride": "Substituição de dispositivo ativa; também existe uma substituição de idioma",
          "inheritsLanguageOverride": "Herdando a substituição do idioma",
          "invalidIgnored": "Substituição inválida ignorada",
          "unsavedChanges": "Alterações não salvas",
          "languageOverrideActive": "Substituição personalizada de idioma ativa",
          "deviceOverrideActive": "Substituição personalizada de dispositivo ativa",
          "languageOverrideAvailable": "Substituição de idioma disponível"
        },
        "errors": {
          "unknownPlaceholder": "Variável desconhecida",
          "noDevices": "Nenhum dispositivo de notificação configurado ainda. Adicione um dispositivo de notificação antes de criar substituições de mensagem específicas de um dispositivo.",
          "saveFailed": "Falha ao salvar",
          "previewFailed": "Falha na prévia"
        },
        "confirmReset": {
          "title": "Redefinir o modelo de notificação?",
          "body": "Redefinir esta substituição para o padrão herdado? O envio continuará usando a cadeia de alternativas.",
          "allBody": "Redefinir todos os modelos de notificação personalizados? Os padrões de idioma integrados são mantidos."
        },
        "mode": {
          "languageTemplates": "Modelos de idioma",
          "deviceTemplates": "Modelos de dispositivo"
        },
        "languageList": {
          "title": "Modelos de idioma",
          "deviceCount": "{count} dispositivo(s)",
          "customCount": "{count} modelo(s) personalizado(s)",
          "usingDefaults": "Usando os padrões"
        },
        "deviceList": {
          "title": "Modelos de dispositivo",
          "customCount": "{count} substituição(ões) de dispositivo",
          "usingInherited": "Usando modelos de idioma/padrão"
        },
        "inheritedPreview": "Alternativa herdada",
        "devicePreview": "Prévia personalizada do dispositivo",
        "resetOptions": "Opções de redefinição",
        "resetOptionsHelp": "As ações de redefinição removem apenas as substituições personalizadas. Os padrões integrados e o comportamento de alternativa seguro para auditoria continuam disponíveis.",
        "fallbackOrder": {
          "title": "Ordem das alternativas",
          "view": "Ver a ordem das alternativas",
          "deviceOverride": "Substituição do dispositivo",
          "languageOverride": "Substituição do idioma",
          "languageDefault": "Padrão do idioma",
          "englishDefault": "Padrão em inglês",
          "emergencyFallback": "Alternativa de emergência"
        },
        "warnings": {
          "title": "Aviso do modelo",
          "saveAnyway": "Salvar mesmo assim",
          "ignoreForTemplate": "Ignorar para este modelo",
          "insertPlaceholder": "Inserir {placeholder}",
          "missingPlaceholder": {
            "title": "Variável recomendada ausente: {placeholder}",
            "description": "Esta variável insere o estado do alarme ou o valor do evento traduzido pelo RUBISE, como Disparado, Armado (em casa) ou Desarmado. Ela pode ajudar os destinatários a entender o que causou a notificação, mas você pode omiti-la se a sua redação personalizada for mais clara."
          },
          "emergencyClarity": {
            "title": "Aviso de clareza em emergência",
            "description": "Esta notificação é usada em situações de SOS, coação, pânico ou emergência. Deixe claro para o destinatário o tipo de emergência. Você pode usar {incident_type}, {source}, {time} ou uma redação clara sua neste idioma."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} mostra o valor armazenado, não o texto traduzido",
            "description": "Isto insere o valor interno, como armed_home. Use {replacement} quando os destinatários devem ver o texto no idioma de notificação deles."
          }
        },
        "stateLabels": {
          "title": "Rótulos de estado",
          "description": "{alarm_state_label}, {mode_label} e {severity_label} usam os rótulos traduzidos do RUBISE para o idioma de notificação selecionado. Variáveis brutas como {mode} continuam disponíveis para modelos avançados ou de diagnóstico.",
          "triggered": "Disparado",
          "armedHome": "Armado (em casa)",
          "armedAway": "Armado (ausente)",
          "disarmed": "Desarmado",
          "pending": "Pendente",
          "sosTriggered": "SOS / Coação disparado",
          "sosCleared": "SOS / Coação encerrado"
        },
        "unsaved": {
          "title": "Alterações de modelo não salvas",
          "body": "Você tem alterações de modelo não salvas. Salve-as, descarte-as ou cancele para continuar editando.",
          "save": "Salvar",
          "discard": "Descartar",
          "cancel": "Cancelar"
        },
        "actionLabels": {
          "acknowledge": "Reconhecer",
          "arm": "Armar",
          "arm_now": "Armar agora",
          "clear": "Encerrar",
          "clear_with_pin": "Encerrar com PIN",
          "disarm": "Desarmar",
          "disarm_with_pin": "Desarmar com PIN",
          "false_alarm": "Alarme falso",
          "false_alarm_with_pin": "Alarme falso (PIN)",
          "open": "Ação Abrir",
          "open_rubise": "Abrir o RUBISE",
          "silence": "Ação Silenciar",
          "silence_siren": "Silenciar sirene",
          "silence_siren_with_pin": "Silenciar sirene (PIN)"
        },
        "delivery": {
          "title": "Comportamento de envio",
          "description": "Escolha como este evento é enviado. Isto controla o comportamento de silencioso, vibração, som e volume forçado, não o texto da mensagem.",
          "resolved": "Envio resolvido: {behavior} de {source}.",
          "preview": "Envio: {behavior} de {source}.",
          "guideTitle": "Guia do comportamento de envio",
          "guide": "O padrão do evento mantém o comportamento recomendado pelo RUBISE para o tipo de notificação selecionado. O padrão do dispositivo usa o modo padrão Silencioso, Vibrar ou Som de cada dispositivo de destino. As opções de gravidade usam a tabela de comportamento por gravidade desse dispositivo e podem usar o volume forçado se o dispositivo permitir.",
          "options": {
            "inherit": "Usar o padrão do evento",
            "device_default": "Usar o modo padrão do dispositivo",
            "info": "Info",
            "warning": "Aviso",
            "critical": "Crítico",
            "emergency": "Emergência",
            "rule_severity": "Usar a gravidade da regra"
          },
          "optionDescriptions": {
            "inherit": "Use o comportamento de envio padrão do RUBISE para este tipo de evento.",
            "device_default": "Use o modo de notificação padrão de cada dispositivo de destino. Este é o caminho normal do ciclo de vida do alarme.",
            "info": "Envia como Info, usando o comportamento de gravidade Info de cada dispositivo.",
            "warning": "Envia como Aviso, usando o comportamento de gravidade Aviso de cada dispositivo.",
            "critical": "Envia como Crítico, usando o comportamento de gravidade Crítico de cada dispositivo.",
            "emergency": "Envia como Emergência, usando o comportamento de gravidade Emergência de cada dispositivo.",
            "rule_severity": "Use a gravidade trazida pela regra de Alerta de sensor ou pelo contexto do evento."
          },
          "sources": {
            "runtime_override": "substituição da prévia",
            "device_override": "substituição do dispositivo",
            "language_override": "substituição do idioma",
            "event_default": "padrão do evento",
            "safe_fallback": "alternativa segura"
          },
          "testResult": "O último teste usou {behavior} de {source}. Modo efetivo: {mode}. Volume forçado: {override}.",
          "ruleSeverityUnavailable": "A gravidade da regra só é exibida para tipos de notificação que trazem uma gravidade de regra ou de evento, como os Alertas de sensores.",
          "recommendations": {
            "general": "Use o padrão do evento, a menos que este evento precise de uma substituição deliberada do envio.",
            "alarm": "Recomendado para eventos do ciclo de vida do alarme: Usar o modo padrão do dispositivo, para que as notificações relacionadas ao alarme sigam o modo de notificação padrão de cada dispositivo.",
            "sos": "Recomendado para eventos de SOS / Coação: gravidade Emergência, a menos que uma política de coação silenciosa mantenha o envio discreto de propósito.",
            "sensorAlert": "Recomendado para Alertas de sensores: Usar a gravidade da regra, para que cada regra de alerta decida se a notificação é de info, aviso, crítica ou emergência."
          },
          "selected": "Selecionado: {behavior}",
          "useEventDefaultWithValue": "Usar o padrão do evento · {behavior}",
          "useInheritedWithValue": "Usar o comportamento herdado · {behavior} de {source}",
          "fromSource": "{behavior} de {source}",
          "effective": "Efetivo: {behavior}",
          "sourceLabel": "Origem: {source}",
          "behavior": {
            "inherit": "Comportamento herdado",
            "device_default": "Modo padrão do dispositivo",
            "info": "Info",
            "warning": "Aviso",
            "critical": "Crítico",
            "emergency": "Emergência",
            "rule_severity": "Gravidade da regra"
          },
          "source": {
            "runtime_override": "Substituição da prévia",
            "device_override": "Substituição do dispositivo",
            "language_override": "Substituição do idioma",
            "event_default": "Padrão do evento",
            "rule_severity": "Regra de Alerta de sensor",
            "safe_fallback": "Alternativa segura",
            "invalid_fallback": "Alternativa inválida",
            "languageOverrideNamed": "Substituição do idioma {language}",
            "deviceOverrideNamed": "Substituição do dispositivo {device}"
          },
          "receipts": {
            "title": "Confirmação de recebimento do Companion",
            "description": "Peça ao App Companion do Home Assistant que confirme que esta notificação chegou ao dispositivo móvel. Os destinos sem suporte continuam aparecendo apenas como aceitos pelo Home Assistant.",
            "inherit": "Usar as configurações do dispositivo e do histórico",
            "request": "Solicitar confirmação de recebimento",
            "disabled": "Não solicitar confirmação de recebimento"
          },
          "modeSeverityInheritance": "Para Alarme disparado e Lembrete de alarme ainda disparado, Herdar usa a gravidade do modo armado registrada quando o incidente começa. Uma escolha explícita no Editor de mensagens tem precedência; escolher explicitamente o padrão do dispositivo ignora a gravidade do modo."
        },
        "testFailed": "Não foi possível enviar a notificação de teste.",
        "rubise": {
          "deviceDeliveryNote": "Este celular usa o aplicativo RUBISE. Seu título, texto e rótulos de botões são mostrados como você os escreve. A gravidade só escolhe entre crítica e emergência; som, vibração e substituição de volume valem apenas para celulares com o aplicativo Companion.",
          "companionBehavior": "Segue o comportamento escolhido: som, vibração, canal de notificação e substituição de volume, quando o dispositivo permite.",
          "appBehavior": "Mostra seu título, texto e botões. Alertas de alarme, SOS e coação sempre usam o canal de alarme, a gravidade escolhe entre crítica e emergência, e a coação permanece silenciosa. As configurações de notificação do próprio celular podem deixar os alertas mais discretos.",
          "lengthHint": "No envio pela nuvem, os celulares com o aplicativo RUBISE mostram até 128 bytes de título e 512 bytes de texto.",
          "actionLengthHint": "No envio pela nuvem, os celulares com o aplicativo RUBISE mostram até 40 caracteres por rótulo de botão.",
          "titleCut": "Este título tem mais de 128 bytes e será encurtado no envio pela nuvem.",
          "bodyCut": "Este texto tem mais de 512 bytes e será encurtado no envio pela nuvem.",
          "speechNote": "Alertas falados que não devem dizer nomes só usam o seu texto se ele não tiver marcadores de pessoa, sensor ou zona. Caso contrário, usam a redação padrão.",
          "lockScreenNote": "Se um celular ocultar os detalhes dos alertas na tela de bloqueio, o aplicativo RUBISE mostra lá seu texto genérico no lugar desta mensagem.",
          "previewTitle": "Prévia do aplicativo RUBISE: {{device}}",
          "previewSeverity": "Mostrado como: {{severity}}",
          "severity": {
            "emergency": "Emergência (canal de alarme)",
            "critical": "Crítica (canal de alarme)",
            "high": "Prioridade alta",
            "app_default": "Padrão do aplicativo"
          }
        },
        "textFallback": "Sem um texto próprio, este evento usa o seu texto para \"{{event}}\"."
      },
      "messageEvents": {
        "alarmTriggered": "Alarme disparado",
        "alarmDisarmed": "Alarme desarmado",
        "alarmArmed": "Alarme armado",
        "alarmArmedHome": "Armar (em casa)",
        "alarmArmedAway": "Armar (ausente)",
        "alarmArmedNight": "Armar (noite)",
        "alarmArmedVacation": "Armar (férias)",
        "alarmArmedCustomBypass": "Armar (bypass personalizado)",
        "alarmPending": "Alarme pendente",
        "entryDelay": "Atraso de entrada",
        "exitDelay": "Atraso de saída",
        "invalidPin": "PIN inválido",
        "failedPin": "PIN incorreto",
        "pinLockout": "Bloqueio por PIN",
        "lockedOut": "Bloqueio do sistema",
        "sensorAlert": "Alerta de sensor",
        "zoneAlert": "Alerta de zona",
        "sosIncidentCreated": "Incidente de SOS criado",
        "sosIncidentCleared": "Incidente de SOS encerrado",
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
        "vacationScheduleRun": "Execução de agendamento de férias",
        "alarmSchedulerRun": "Execução do agendador do alarme",
        "actionScheduleRun": "Execução de agendamento de ações",
        "alarmEscalation": "Escalonamento do alarme",
        "sosEscalation": "Escalonamento de SOS",
        "duressEscalation": "Escalonamento de coação",
        "alarmTriggeredActionable": "Alarme disparado com ações",
        "sosIncidentCreatedActionable": "Incidente de SOS criado com ações",
        "duressIncidentCreatedActionable": "Incidente de coação criado com ações",
        "notificationActionResult": "Resultado da ação da notificação",
        "alarmActionDisarmAccepted": "Desarme do alarme aceito",
        "alarmActionDisarmRejected": "Desarme do alarme rejeitado",
        "sosActionClearAccepted": "Encerramento de SOS aceito",
        "sosActionClearRejected": "Encerramento de SOS rejeitado",
        "sosActionAcknowledgeAccepted": "Reconhecimento de SOS aceito",
        "sosActionAcknowledgeRejected": "Reconhecimento de SOS rejeitado",
        "notificationActionExpired": "Ação da notificação expirada",
        "notificationActionNoLongerApplies": "A ação da notificação não se aplica mais",
        "alarmStillTriggeredReminder": "Lembrete de alarme ainda disparado",
        "alarmStillTriggeredReminderActionable": "Lembrete de alarme ainda disparado com ações",
        "sosStillActiveReminder": "Lembrete de SOS ainda ativo",
        "sosStillActiveReminderActionable": "Lembrete de SOS ainda ativo com ações",
        "duressStillActiveReminder": "Lembrete de coação ainda ativa",
        "duressStillActiveReminderActionable": "Lembrete de coação ainda ativa com ações",
        "entryDelayStarted": "Atraso de entrada iniciado",
        "entryDelayStartedActionable": "Atraso de entrada iniciado com ações",
        "entryDelayActionDisarmAccepted": "Desarme no atraso de entrada aceito",
        "entryDelayActionDisarmRejected": "Desarme no atraso de entrada rejeitado",
        "phoneDepartureQuickArmPrompt": "Aviso de Armação rápida por saída do celular",
        "smartArmConfirmation": "Confirmação de armação inteligente",
        "phoneDepartureArmSuccess": "Armação por saída do celular bem-sucedida",
        "phoneDepartureArmBlocked": "Armação por saída do celular bloqueada",
        "phoneDepartureArmFailed": "Falha na armação por saída do celular",
        "phoneDepartureArmSkipped": "Armação por saída do celular ignorada",
        "armRequestAlreadyArmed": "Solicitação de armação com alarme já armado",
        "sensorTamper": "Violação do sensor",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Bateria do sensor fraca",
        "alarmActionSilenceAccepted": "Silenciamento da sirene aceito",
        "alarmActionSilenceRejected": "Silenciamento da sirene rejeitado",
        "armedWithOpenSensors": "Armado com sensores abertos",
        "userAbsenceStarted": "Ausência iniciada",
        "userAbsenceEnded": "Ausência encerrada",
        "tagUsed": "Tag usada"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Enviada quando o alarme entra no estado disparado.",
        "alarm_disarmed": "Enviada quando o alarme é desarmado.",
        "alarm_armed": "Enviada quando o alarme é armado.",
        "alarm_armed_home": "Enviada quando o modo Em casa é armado.",
        "alarm_armed_away": "Enviada quando o modo Ausente é armado.",
        "alarm_armed_night": "Enviada quando o modo Noite é armado.",
        "alarm_armed_vacation": "Enviada quando o modo Férias é armado.",
        "alarm_armed_custom_bypass": "Enviada quando o modo Bypass personalizado é armado.",
        "alarm_pending": "Enviada durante o atraso de entrada ou de saída.",
        "entry_delay": "Enviada quando o atraso de entrada começa.",
        "exit_delay": "Enviada quando o atraso de saída começa.",
        "invalid_pin": "Enviada quando um PIN inválido é digitado.",
        "failed_pin": "Enviada quando uma tentativa de PIN falha.",
        "pin_lockout": "Enviada quando o bloqueio por PIN está ativo.",
        "locked_out": "Enviada quando o sistema está bloqueado.",
        "sensor_alert": "Enviada quando uma regra de Alerta de sensor é acionada.",
        "zone_alert": "Enviada quando uma regra de Alerta de zona é acionada.",
        "sos_incident_created": "Enviada quando um incidente de emergência SOS é criado.",
        "sos_incident_cleared": "Enviada quando um incidente de SOS é encerrado.",
        "duress_incident_created": "Enviada quando um PIN de coação ou uma origem de coação é usado.",
        "duress_incident_cleared": "Enviada quando um incidente de coação é encerrado.",
        "sos_triggered": "Enviada quando SOS ou coação é disparado.",
        "reminder_alarm_active": "Enviada quando o alarme continua ativo e os lembretes estão ativados.",
        "alarm_still_active": "Enviada enquanto o alarme continuar ativo.",
        "reminder_sensor_open": "Enviada quando um sensor monitorado continua aberto.",
        "sensor_anomaly": "Enviada quando o RUBISE informa uma anomalia de sensor.",
        "rf_bridge_sensor_event": "Enviada para as notificações de atividade de sensores do RF Bridge.",
        "rf_bridge_warning": "Enviada para as notificações de aviso do RF Bridge.",
        "esphome_panel_command_result": "Enviada quando um comando do painel ESPHome informa um resultado.",
        "vacation_schedule_run": "Enviada quando um agendamento de férias é executado.",
        "alarm_scheduler_run": "Enviada quando um agendamento do alarme é executado.",
        "action_schedule_run": "Enviada quando um agendamento de ações é executado.",
        "alarm_escalation": "Enviada quando o escalonamento do alarme é acionado depois que o alarme continua disparado.",
        "sos_escalation": "Enviada quando o escalonamento de SOS é acionado depois que um incidente continua ativo.",
        "duress_escalation": "Enviada quando o escalonamento de coação é acionado depois que um incidente de coação continua ativo.",
        "alarm_triggered_actionable": "Enviada quando o alarme entra no estado disparado e os botões acionáveis estão ativados.",
        "sos_incident_created_actionable": "Enviada quando um incidente de emergência SOS é criado e os botões acionáveis estão ativados.",
        "duress_incident_created_actionable": "Enviada quando um incidente de coação é criado e os botões acionáveis estão ativados.",
        "notification_action_result": "Enviada depois que uma ação de notificação é aceita ou rejeitada.",
        "alarm_action_disarm_accepted": "Enviada ao dispositivo que agiu quando o desarme pela notificação é bem-sucedido.",
        "alarm_action_disarm_rejected": "Enviada ao dispositivo que agiu quando o desarme pela notificação é rejeitado.",
        "sos_action_clear_accepted": "Enviada ao dispositivo que agiu quando o encerramento de SOS é bem-sucedido.",
        "sos_action_clear_rejected": "Enviada ao dispositivo que agiu quando o encerramento de SOS é rejeitado.",
        "sos_action_acknowledge_accepted": "Enviada ao dispositivo que agiu quando o reconhecimento de SOS é bem-sucedido.",
        "sos_action_acknowledge_rejected": "Enviada ao dispositivo que agiu quando o reconhecimento de SOS é rejeitado.",
        "notification_action_expired": "Enviada quando uma ação de notificação sem PIN expirou.",
        "notification_action_no_longer_applies": "Enviada quando uma ação de notificação não corresponde mais ao estado atual do alarme ou do incidente.",
        "alarm_still_triggered_reminder": "Enviada quando o alarme continua disparado e as notificações de lembrete estão ativadas.",
        "alarm_still_triggered_reminder_actionable": "Enviada quando o alarme continua disparado e as notificações de lembrete incluem botões de ação.",
        "sos_still_active_reminder": "Enviada quando um incidente de SOS continua ativo e as notificações de lembrete estão ativadas.",
        "sos_still_active_reminder_actionable": "Enviada quando um incidente de SOS continua ativo e as notificações de lembrete incluem botões de ação.",
        "duress_still_active_reminder": "Enviada quando um incidente de coação continua ativo e as notificações de lembrete estão ativadas.",
        "duress_still_active_reminder_actionable": "Enviada quando um incidente de coação continua ativo e as notificações de lembrete incluem botões de ação.",
        "entry_delay_started": "Enviada quando um sensor protegido inicia o atraso de entrada antes de o alarme disparar por completo.",
        "entry_delay_started_actionable": "Enviada quando o atraso de entrada começa e os botões acionáveis estão ativados.",
        "entry_delay_action_disarm_accepted": "Enviada ao dispositivo que agiu quando o desarme no atraso de entrada é bem-sucedido.",
        "entry_delay_action_disarm_rejected": "Enviada ao dispositivo que agiu quando o desarme no atraso de entrada é rejeitado.",
        "phone_departure_quick_arm_prompt": "Enviada ao dispositivo de saída configurado quando um perfil pede a aprovação da Armação rápida.",
        "smart_arm_confirmation": "Enviada aos celulares que podem armar quando um gatilho de armação inteligente exige confirmação.",
        "phone_departure_arm_success": "Enviada quando uma solicitação de armação por saída do celular é bem-sucedida.",
        "phone_departure_arm_blocked": "Enviada quando uma solicitação de armação por saída do celular é bloqueada, por exemplo quando o alarme já está armado.",
        "phone_departure_arm_failed": "Enviada quando uma solicitação de armação por saída do celular falha na validação normal.",
        "phone_departure_arm_skipped": "Enviada quando um perfil de saída do celular deliberadamente ignora a armação ou o aviso.",
        "arm_request_already_armed": "Enviada quando uma solicitação de armação é rejeitada porque o alarme já está armado.",
        "sensor_tamper": "Enviada quando um sensor MQTT informa violação.",
        "sensor_battery_low": "Enviada quando um sensor MQTT informa bateria fraca.",
        "sensor_offline": "Enviada quando um sensor MQTT informa que está offline ou deixa de enviar mensagens por mais tempo que o tempo de supervisão dele.",
        "alarm_action_silence_accepted": "Enviada ao dispositivo que agiu quando o silenciamento da sirene pela notificação é bem-sucedido.",
        "alarm_action_silence_rejected": "Enviada ao dispositivo que agiu quando o silenciamento da sirene pela notificação falha.",
        "armed_with_open_sensors": "Enviada quando o alarme é armado enquanto uma porta, janela ou contato ainda está aberto.",
        "user_absence_started": "Enviada aos celulares da própria pessoa ausente quando a ausência dela começa ou o horário de término muda. A variável do texto de prazo diz \"até\" mais o horário de término, ou \"até alguém encerrar a sua ausência\".",
        "user_absence_ended": "Enviada aos celulares da própria pessoa quando a ausência dela termina ou expira.",
        "tag_used": "Enviado aos administradores quando alguém usa uma tag configurada para avisá-los."
      },
      "actionable": {
        "title": "Acionáveis",
        "description": "Adicione botões opcionais às notificações móveis de eventos de alarme e de SOS/Coação. As notificações existentes não mudam enquanto isto estiver desativado.",
        "defaultOff": "Desativado por padrão. Ative isto somente para dispositivos com o app móvel confiáveis. As ações protegidas por PIN continuam válidas e são verificadas com o estado atual do alarme ou do SOS quando tocadas.",
        "enable": "Ativar notificações acionáveis",
        "enableHelp": "Permite que o RUBISE anexe botões de ação seguros às notificações móveis selecionadas.",
        "openUri": "Abrir URI do RUBISE",
        "openUriHelp": "URI usado pela ação Abrir o RUBISE, por exemplo /lovelace ou um caminho de painel.",
        "openRubise": "Mostrar a ação Abrir o RUBISE",
        "requireUnlock": "Exigir desbloqueio do dispositivo quando houver suporte",
        "expiration": "Idade máxima da ação (segundos)",
        "expirationHelp": "Use 0 para nenhum limite de tempo, ou de 60 a 604800 segundos. O botão continua sendo de uso único e só funciona enquanto o mesmo incidente, estado do alarme, atribuição de dispositivo e permissão de usuário ainda se aplicarem.",
        "display": {
          "title": "Exibição das notificações acionáveis",
          "description": "Controla como as notificações acionáveis de alarme e de SOS aparecem nos dispositivos móveis. Os modos de substituição afetam apenas a notificação visível; não revogam ações antigas protegidas por PIN.",
          "mode": "Modo de exibição das notificações acionáveis",
          "compatibility": "Modo de compatibilidade",
          "compatibilityDescription": "Mantém o comportamento atual das notificações. Melhor compatibilidade e padrão para sistemas existentes.",
          "replace_per_incident": "Substituir por incidente",
          "replace_per_incidentDescription": "Usa uma notificação acionável visível por incidente de alarme ou de SOS. As atualizações de atraso de entrada, disparo, lembrete e escalonamento substituem a notificação anterior do incidente nos apps móveis compatíveis.",
          "clear_then_replace": "Limpar e depois substituir",
          "clear_then_replaceDescription": "Limpa a notificação visível anterior do incidente antes de enviar a atualizada. Use apenas se Substituir por incidente não for confiável no seu dispositivo Android.",
          "warning": "Isto afeta apenas a apresentação das notificações. As ações protegidas por PIN de notificações mais antigas ainda exigem um PIN válido e são avaliadas com o estado atual do alarme ou do SOS."
        },
        "alarm": {
          "title": "Ações de alarme disparado",
          "description": "Adiciona ações seguras às notificações de alarme disparado. Desarmar sempre pede um PIN e passa pelo fluxo normal do alarme.",
          "enable": "Ativar ações do alarme",
          "enableHelp": "Anexa ações às notificações de alarme disparado.",
          "disarmWithPin": "Mostrar Desarmar com PIN",
          "pinSafety": "Desarmar por uma notificação nunca ignora a validação de PIN nem o bloqueio. As ações protegidas por PIN continuam utilizáveis em notificações mais antigas, mas sempre são executadas com o estado atual do alarme.",
          "reminderActions": "Mostrar ações nos lembretes do alarme",
          "silenceSiren": "Silenciar a sirene (o alarme continua disparado; todos os painéis do RUBISE ficam em silêncio e as automações recebem um evento)",
          "falseAlarm": "Marcar como alarme falso (desarma e registra o incidente como alarme falso)"
        },
        "sos": {
          "title": "Ações de SOS / Coação",
          "description": "Adiciona as ações reconhecer, encerrar e abrir às notificações de SOS/Coação. Encerrar continua protegido pela política configurada.",
          "enable": "Ativar ações de SOS / Coação",
          "enableHelp": "Anexa ações às notificações de incidente de SOS/Coação.",
          "acknowledge": "Mostrar a ação Reconhecer",
          "acknowledgePolicy": "Política de reconhecimento",
          "acknowledgePolicyHelp": "Escolha se reconhecer por uma notificação exige um PIN de administrador.",
          "clear": "Mostrar a ação Encerrar",
          "clearPolicy": "Política de encerramento",
          "clearPolicyHelp": "Escolha como uma notificação pode encerrar um incidente ativo.",
          "trustedDevices": "Dispositivos confiáveis para encerrar",
          "trustedDevicesHelp": "Somente os dispositivos móveis selecionados podem encerrar sem um PIN de administrador. Use isto com moderação.",
          "noMobileDevices": "Nenhum dispositivo de notificação de app para celular configurado.",
          "safety": "A coação silenciosa permanece discreta nas superfícies normais. As ações de SOS com PIN de administrador continuam duráveis e se aplicam ao incidente atual; as ações confiáveis sem PIN ficam restritas ao incidente original.",
          "reminderActions": "Mostrar ações nos lembretes de SOS / Coação"
        },
        "policies": {
          "no_pin": "Sem PIN",
          "admin_pin": "PIN de administrador necessário",
          "trusted_device_no_pin": "Dispositivo confiável, sem PIN",
          "disabled": "Desativado"
        },
        "confirmations": {
          "title": "Confirmações do resultado das ações",
          "description": "Depois que uma ação de notificação é processada, o RUBISE pode enviar, na medida do possível, uma confirmação de volta ao dispositivo que a tocou.",
          "enable": "Ativar confirmações do resultado das ações",
          "enableHelp": "As confirmações são enviadas apenas ao dispositivo que agiu e nunca incluem o texto do PIN enviado.",
          "accepted": "Enviar confirmações de aceitas",
          "rejected": "Enviar confirmações de rejeitadas",
          "expired": "Enviar confirmações de expiradas ou que não se aplicam mais",
          "silentDuressStyle": "Estilo da confirmação de coação silenciosa",
          "silentDuressStyleHelp": "Escolha quanto detalhe enviar quando uma ação de coação silenciosa for bem-sucedida.",
          "bestEffort": "O envio da confirmação é feito na medida do possível. Ele nunca desfaz uma ação concluída se a notificação de confirmação falhar.",
          "styles": {
            "none": "Sem confirmação",
            "generic": "Confirmação genérica",
            "full": "Detalhe completo da emergência"
          }
        },
        "entryDelay": {
          "title": "Ações do atraso de entrada",
          "description": "Adiciona ações seguras aos avisos de atraso de entrada anteriores ao alarme. Eles são enviados antes de o alarme disparar por completo.",
          "enable": "Ativar ações do atraso de entrada",
          "enableHelp": "Anexa ações às notificações de aviso do atraso de entrada.",
          "disarmWithPin": "Mostrar Desarmar com PIN",
          "pinSafety": "O desarme no atraso de entrada sempre pede um PIN e usa o fluxo normal do alarme. As ações antigas de PIN só são aceitas quando o estado atual e a validação do PIN permitem."
        },
        "secureDevice": {
          "unassigned": "Não atribuído",
          "profiles": {
            "personal": "Pessoal",
            "notification_only": "Somente notificação",
            "shared_alarm_interface": "Painel de alarme"
          },
          "policies": {
            "secure_device": "Aprovação segura do dispositivo",
            "secure_device_with_pin_fallback": "Dispositivo seguro, com PIN como alternativa",
            "rubise_pin": "PIN do RUBISE"
          },
          "notConfigured": "PIN ou somente notificação",
          "openCredentialManager": "Gerenciar atribuições de dispositivos",
          "configured": "Aprovação segura configurada",
          "title": "Autorização de ações protegidas",
          "globalPolicy": "Política global de ações protegidas",
          "policyHelp": {
            "rubise_pin": "Mantém o fluxo existente de PIN do RUBISE no próprio local.",
            "secure_device": "Oferece apenas um botão de aprovação segura de uso único aos dispositivos pessoais atribuídos e prontos.",
            "secure_device_with_pin_fallback": "Prefere a aprovação segura do dispositivo; gera o fluxo existente de PIN quando a capacidade ou a prontidão não estão disponíveis."
          },
          "sosUnchanged": "O reconhecimento e o encerramento de SOS continuam usando a política existente de PIN ou de dispositivo explicitamente confiável.",
          "description": "Escolha o padrão de todo o sistema para as ações do alarme. A atribuição de dispositivos, o perfil de uso, a capacidade e as substituições por ação são gerenciados no Gerenciador de credenciais."
        }
      },
      "rulesPanel": {
        "title": "Regras de notificação",
        "description": "Escolha quem recebe os eventos de notificação de alarme, SOS, sensores e sistema. Configure lembretes repetidos para eventos sem resolução.",
        "eventRouting": "Roteamento de eventos",
        "repeatPolicies": "Políticas de repetição / lembrete",
        "reminderPolicy": "Política de lembrete de alarme ainda disparado",
        "reminderPolicyDescription": "Envie notificações de acompanhamento quando um estado de alarme ou SOS continuar sem resolução.",
        "remindersAreFollowUps": "Os lembretes não são novos eventos de alarme. São notificações de acompanhamento de estados de alarme ou SOS sem resolução.",
        "diagnostics": "Diagnóstico das regras",
        "diagnosticsDescription": "Contagens rápidas da configuração atual de roteamento.",
        "routingCount": "{count} rotas de eventos",
        "enabledDevicesCount": "{count} dispositivos ativados",
        "followsRule": "Segue “{rule}” até você alterar.",
        "phoneChoices": "Nos celulares das pessoas",
        "safetyLocked": "Alerta de segurança: sempre ativo. Um celular só pode interromper todos os alertas.",
        "alwaysOn": "Sempre ativo (as pessoas não podem desativar)",
        "whoCanTurnOn": "Quem mais pode ativar",
        "optIn": {
          "anyone": "Qualquer pessoa",
          "admins": "Somente administradores",
          "none": "Ninguém"
        },
        "ringThrough": "Alertar mesmo em Silencioso e Não perturbe",
        "ringThroughHelp": "Passa por cima do modo Silencioso e do Não perturbe do celular. Cada celular com o RUBISE ainda segue a própria configuração: vibrar continua sendo vibrar."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Lembrete de atividade com alarme ainda disparado",
          "description": "Após o intervalo, envia um lembrete enquanto o alarme continuar disparado."
        },
        "activityGateDescription": "O modo condicionado à atividade espera por nova atividade de sensor depois do intervalo. O modo por temporizador envia quando o intervalo termina e o alarme continua disparado. Use o Escalonamento para notificar destinos extras ou acionar automações.",
        "requireNewSensorEvent": "Exigir nova atividade de sensor",
        "requireNewSensorEventDescription": "Quando ativado, os lembretes só são enviados depois que ocorre nova atividade de sensor após o intervalo. Desative para enviar lembretes por temporizador enquanto o alarme continuar disparado.",
        "useWatchdogDelay": "Usar a duração do disparo como intervalo",
        "useWatchdogDelayDescription": "Usa a duração do disparo do modo armado como intervalo do lembrete de atividade.",
        "customDelay": "Intervalo do lembrete de atividade",
        "customDelayDescription": "Uma nova atividade de sensor precisa ocorrer depois que este tempo tiver passado desde o disparo do alarme ou desde o lembrete de atividade anterior.",
        "actionableReminder": "Lembretes acionáveis",
        "actionableReminderDescription": "Quando as notificações acionáveis estão ativadas, os lembretes podem incluir as ações compatíveis. O lembrete em si continua controlado por esta aba.",
        "actionableReminderActive": "As notificações de lembrete incluirão botões de ação novos quando enviadas a dispositivos móveis compatíveis."
      },
      "individualDevices": "Dispositivos individuais",
      "history": {
        "title": "Histórico",
        "heading": "Histórico de notificações",
        "description": "Tentativas recentes de envio de notificações do RUBISE Home Alarm. Os registros são mantidos por até 7 dias e limpos automaticamente.",
        "retention": "Retenção",
        "retentionDays": "{days} dia(s)",
        "retentionHelp": "O histórico de notificações é um histórico de curto prazo para resolver problemas de envio, não um armazenamento permanente de incidentes.",
        "storeMessagePreview": "Guardar a prévia da mensagem da notificação no histórico",
        "storeMessagePreviewWarning": "As prévias de mensagens podem conter informações do alarme e da residência. Mantenha isto desativado, a menos que precise resolver problemas de envio.",
        "retry": "Tentar novamente",
        "clearHistory": "Limpar o histórico de notificações",
        "clearHistoryConfirm": "Limpar o histórico de notificações? O Histórico do alarme, o histórico de SOS, os incidentes e as configurações de notificação não são afetados.",
        "clearHistoryDone": "Histórico de notificações limpo.",
        "clearHistoryFailed": "Falha ao limpar o histórico de notificações.",
        "settingsSaved": "Configurações do histórico de notificações salvas.",
        "settingsFailed": "Falha ao salvar as configurações do histórico de notificações.",
        "last24Hours": "Últimas 24 horas",
        "last2Days": "Últimos 2 dias",
        "last3Days": "Últimos 3 dias",
        "last7Days": "Últimos 7 dias",
        "customRange": "Período personalizado",
        "timeRange": "Período",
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
        "noRecords": "Nenhuma tentativa de notificação neste período. Envie uma notificação de teste ou aguarde o próximo evento do RUBISE.",
        "noMatches": "Nenhuma notificação corresponde a estes filtros.",
        "historyUnavailable": "O histórico de notificações está temporariamente indisponível. O RUBISE ainda pode enviar notificações normalmente.",
        "unknownDestination": "Destino desconhecido",
        "viaGroup": "via {group}",
        "viewDetails": "Ver",
        "directDevice": "Dispositivo direto",
        "defaultSeverity": "Padrão do dispositivo",
        "detailTitle": "Notificação: {status}",
        "messagePreview": "Prévia da mensagem",
        "column": {
          "time": "Horário",
          "result": "Resultado",
          "destination": "Destino",
          "reason": "Motivo",
          "category": "Categoria",
          "delivery": "Envio",
          "details": "Detalhes"
        },
        "status": {
          "accepted": "Aceita",
          "failed": "Falhou",
          "skipped": "Ignorada",
          "pending": "Pendente",
          "interrupted": "Interrompida"
        },
        "resultHelp": {
          "accepted": "O Home Assistant aceitou a solicitação do serviço de notificação.",
          "failed": "O RUBISE não conseguiu enviar a solicitação de notificação com sucesso.",
          "skipped": "O RUBISE deliberadamente não enviou esta notificação.",
          "pending": "A solicitação de notificação ainda não chegou a um resultado final.",
          "interrupted": "O RUBISE foi reiniciado ou recarregado antes de o resultado final ser conhecido."
        },
        "category": {
          "alarm_lifecycle": "Ciclo de vida do alarme",
          "actionable_alarm": "Alarme acionável",
          "sos_duress": "SOS / Coação",
          "sensor_alerts": "Alertas de sensores",
          "temporary_access": "Acesso temporário",
          "phone_departure": "Armação por saída do celular",
          "system": "Sistema",
          "test": "Teste"
        },
        "detail": {
          "result": "Resultado",
          "time": "Horário",
          "destination": "Destino",
          "originalRoute": "Rota original",
          "category": "Categoria",
          "reason": "Motivo",
          "severity": "Gravidade",
          "deliveryBehavior": "Comportamento de envio",
          "language": "Idioma",
          "actionable": "Acionável",
          "availableActions": "Ações disponíveis",
          "sourceEvent": "Evento de origem",
          "failureReason": "Motivo da falha",
          "messagePreview": "Prévia da mensagem",
          "sendAttemptedAt": "Tentativa de envio",
          "haAcceptedAt": "Aceita pelo Home Assistant",
          "deviceDelivery": "Confirmação de envio ao dispositivo",
          "receipt": "Recebimento do Companion",
          "interaction": "Interação",
          "deliveryResolutionSource": "Resolvido a partir de",
          "messageEditorScope": "Escopo do Editor de mensagens",
          "effectiveNotificationMode": "Modo efetivo do dispositivo",
          "alarmMode": "Instantâneo do modo armado",
          "modeNotificationSeverity": "Gravidade de notificação do modo",
          "requestedDeliveryBehavior": "Comportamento de envio solicitado",
          "effectiveDeliveryBehavior": "Comportamento de envio efetivo",
          "authorizationMethod": "Método de autorização",
          "assignedUser": "Usuário atribuído",
          "authorizationResult": "Resultado da autorização",
          "authorizationReason": "Motivo da autorização"
        },
        "reason": {
          "alarmTriggered": "Alarme disparado por {sensor_name}",
          "entryDelay": "Atraso de entrada iniciado para {sensor_name}",
          "stillTriggeredActivity": "O alarme está disparado há {minutes} minuto(s)",
          "alarmEscalation": "Escalonamento do alarme para alarme disparado sem resolução",
          "sos": "Notificação de incidente de SOS / Coação",
          "sensorAlert": "Regra de Alerta de sensor {rule_name}",
          "temporaryAccess": "Notificação de acesso temporário para {user_name}",
          "locationAutoArm": "Notificação de armação por saída do celular para {profile_name}",
          "test": "Notificação de teste",
          "system": "Notificação do sistema"
        },
        "sentAt": "Enviada ao Home Assistant às {time}",
        "acceptedAt": "Aceita pelo Home Assistant às {time}",
        "notSent": "Não enviada",
        "notAccepted": "Ainda não aceita",
        "deviceDelivery": {
          "not_available": "Não há confirmação de envio ao dispositivo para este destino. O Home Assistant aceitou a solicitação, mas o RUBISE não consegue provar que o celular a exibiu.",
          "not_confirmed": "Não confirmado pelo dispositivo.",
          "confirmed": "Confirmado pelo dispositivo.",
          "failed": "Falha no envio ao dispositivo."
        },
        "receiptThreshold": "Tempo limite do recebimento (minutos)",
        "receiptThresholdHelp": "Depois deste tempo, uma notificação móvel aceita sem confirmação de recebimento do Companion aparece como nenhum recebimento observado. Intervalo permitido: 5–60 minutos.",
        "receiptUntil": "aguardando até {time}",
        "receiptState": {
          "not_requested": "Recebimento não solicitado.",
          "awaiting_receipt": "Aguardando o recebimento do Companion.",
          "receipt_confirmed": "Recebimento do Companion confirmado.",
          "receipt_confirmed_late": "Recebimento do Companion confirmado após o tempo limite.",
          "receipt_event_unmatched": "Evento de recebimento do Companion visto, mas sem correspondência.",
          "no_receipt_observed": "Nenhum recebimento do Companion observado.",
          "unsupported": "O acompanhamento de recebimento não é compatível com este destino."
        },
        "receiptMatch": {
          "device_alias": "dispositivo correspondente",
          "no_device_id": "correspondência sem ID de dispositivo",
          "token_only": "correspondência pelo token de recebimento",
          "fallback_correlation": "correspondência pelos metadados da notificação",
          "fallback_content": "correspondência pelo conteúdo da notificação",
          "fallback_message": "correspondência pela mensagem da notificação"
        },
        "receiptDiagnosticsTitle": "Um evento recente de recebimento do Companion não pôde ser associado.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "O celular emitiu um evento de recebimento, mas o RUBISE não conseguiu associá-lo a um único registro de notificação.",
          "unmatched_cleared_event": "O celular emitiu um evento de limpeza, mas o RUBISE não conseguiu associá-lo a um único registro de notificação.",
          "ambiguous_tokenless_receipt": "O evento de recebimento não incluía um token de envio e correspondeu a mais de uma notificação pendente.",
          "receipt_not_requested": "O evento correspondeu a uma notificação que não solicitava recebimento do Companion."
        },
        "interactionState": {
          "none": "Nenhuma ação da notificação usada.",
          "action_used": "Ação da notificação usada.",
          "notification_cleared": "Notificação limpa."
        },
        "deliveryBehavior": {
          "device_default": "Padrão do dispositivo",
          "info": "Info",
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
          "device_default": "Padrão do dispositivo de notificação",
          "message_editor_rule_severity": "Gravidade da regra no Editor de mensagens",
          "fallback_device_default": "Alternativa segura de padrão do dispositivo",
          "message_editor_event": "Substituição do evento no Editor de mensagens",
          "message_editor_device": "Substituição do dispositivo no Editor de mensagens",
          "message_editor_language": "Substituição do idioma no Editor de mensagens",
          "arm_mode": "Instantâneo do incidente do modo armado",
          "message_editor_device_default": "Padrão do dispositivo explícito no Editor de mensagens",
          "arm_mode_device_default": "Política de padrão do dispositivo do modo armado"
        },
        "authorizationResults": {
          "accepted": "Aceita",
          "rejected": "Rejeitada"
        },
        "authorizationMethods": {
          "secure_device": "Aprovação segura do dispositivo",
          "trusted_device": "Dispositivo explicitamente confiável",
          "rubise_pin": "PIN do RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Tipo de destino",
        "targetTypes": {
          "generic": "Destino de notificação",
          "mobileApp": "App para celular",
          "eventOutput": "Saída de evento",
          "html5Push": "Push do navegador (HTML5)",
          "legacyNotifyService": "Serviço notify legado",
          "notifyEntity": "Entidade notify"
        },
        "outputMode": "Modo de saída",
        "payloadPreset": "Predefinição do payload",
        "payloadProfile": "Perfil do payload",
        "addEventOutput": "Adicionar saída de evento",
        "capabilityCount": "{{count}} capacidades",
        "capabilityCount_one": "{{count}} capacidade",
        "capabilitiesTitle": "Capacidades de transporte",
        "addTarget": "Adicionar destino de notificação",
        "eventOutputSummary": "Dispara um evento do Home Assistant seguro para a privacidade no modo {{mode}}, usando a predefinição de payload {{preset}}.",
        "capabilitiesHelp": "As configurações se limitam aos recursos que este destino consegue representar. Os controles de som, volume crítico e ações do celular sem suporte não são aplicados.",
        "eventOutputPrivacy": "As saídas de evento expõem um envelope limitado e seguro para a privacidade. Elas nunca incluem PINs, tokens de ação, credenciais nem a configuração bruta do serviço de notificação."
      },
      "targets": {
        "status": {
          "ready": "Pronto",
          "disabled": "Desativado",
          "needs_attention": "Requer atenção"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Atribuído a {{user}}",
        "companionApp": "Aplicativo Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entidade do Home Assistant",
          "manual": "Manual",
          "keypad": "Teclado",
          "card_gesture": "Gesto no cartão",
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
          "accepted": "Aceita",
          "rejected": "Rejeitada",
          "expired": "Expirada",
          "cancelled": "Cancelada",
          "canceled": "Cancelada",
          "no_longer_applies": "Não se aplica mais",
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
          "sos_incident": "Incidente de SOS",
          "duress_incident": "Incidente de coação",
          "alarm_notification": "Notificação do alarme",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Ponte MQTT",
      "description": "Faça a ponte do estado, dos eventos, dos comandos e, opcionalmente, dos eventos de sensores do RUBISE Home Alarm pelo MQTT do Home Assistant.",
      "general": {
        "enable": "Ativar a ponte MQTT",
        "status": "Status do MQTT",
        "baseTopic": "Tópico base",
        "baseTopicHelp": "Usado como prefixo de tópico padrão. Os tópicos personalizados existentes não são sobrescritos.",
        "qos": "QoS",
        "qosHelp": "Qualidade de serviço do MQTT: 0, 1 ou 2."
      },
      "publishing": {
        "title": "Publicação",
        "availability": "Publicar disponibilidade",
        "availabilityTopic": "Tópico de disponibilidade",
        "state": "Publicar estado",
        "stateTopic": "Tópico de estado",
        "status": "Publicar status detalhado",
        "statusTopic": "Tópico de status",
        "events": "Publicar eventos",
        "eventTopic": "Tópico de eventos",
        "sensorActivity": "Publicar atividade dos sensores",
        "sensorActivityHelp": "Publica a atividade normalizada dos sensores somente quando ativado.",
        "retainState": "Reter o estado",
        "retainStateHelp": "Mantém o último estado simples do alarme para novos assinantes.",
        "retainStatus": "Reter o status",
        "retainStatusHelp": "Mantém o último JSON de status detalhado para novos assinantes.",
        "retainEvents": "Reter os eventos"
      },
      "commands": {
        "title": "Comandos",
        "enable": "Ativar o tópico de comandos",
        "enableHelp": "Permite que payloads MQTT solicitem as ações de armar/desarmar/status pela validação de PIN existente.",
        "commandTopic": "Tópico de comandos",
        "requireCode": "Exigir PIN nos comandos",
        "requireCodeHelp": "Recomendado. Os PINs nunca são registrados em log nem publicados.",
        "allowArmWithoutCode": "Permitir armar sem PIN",
        "allowArmWithoutCodeHelp": "Só se aplica quando a exigência de PIN está desativada.",
        "allowDisarmWithoutCode": "Permitir desarmar sem PIN",
        "allowDisarmWithoutCodeHelp": "Fortemente desaconselhado, a menos que o seu broker e a sua rede sejam totalmente confiáveis.",
        "publishResults": "Publicar os resultados dos comandos",
        "publishResultsHelp": "Publica os resultados aceito/negado sem expor os valores de PIN.",
        "commandResultTopic": "Tópico de resultado dos comandos",
        "allowedSources": "Origens permitidas",
        "allowedSourcesHelp": "Nomes de origem separados por vírgula. Deixe vazio para permitir qualquer origem."
      },
      "sensors": {
        "title": "Sensores MQTT",
        "enableGeneric": "Ativar o tópico genérico de eventos de sensores",
        "enableGenericHelp": "Aceita eventos de sensores em JSON normalizado no tópico configurado.",
        "sensorEventTopic": "Tópico de eventos de sensores",
        "allowUnknown": "Permitir sensores desconhecidos",
        "allowUnknownHelp": "Os sensores MQTT desconhecidos só podem registrar atividade quando isto está ativado ou a promoção automática está ativada.",
        "autoPromote": "Promover automaticamente sensores desconhecidos",
        "autoPromoteHelp": "Cria registros no Gerenciador de sensores para novos IDs de sensores MQTT.",
        "ignoreRetained": "Ignorar eventos de sensores retidos",
        "ignoreRetainedHelp": "Recomendado. As mensagens retidas de sensores MQTT normalmente não devem disparar alarmes.",
        "enableBindings": "Ativar os vínculos de sensores MQTT",
        "enableBindingsHelp": "Assina os vínculos de tópicos de estado MQTT do Gerenciador de sensores para os sensores gerenciados."
      },
      "discovery": {
        "title": "Descoberta / Avançado",
        "enable": "Ativar a descoberta MQTT",
        "enableHelp": "Publica configurações opcionais de descoberta MQTT para consumidores externos ou instâncias secundárias do Home Assistant.",
        "prefix": "Prefixo de descoberta",
        "publishAlarmPanel": "Publicar a descoberta do painel de controle de alarme",
        "publishBinarySensors": "Publicar a descoberta binária dos sensores conhecidos",
        "managedSensorSources": "Origens de sensores gerenciados",
        "managedSensorSourcesHelp": "A descoberta MQTT expõe os sensores gerenciados do RUBISE Home Alarm, incluindo os do RF Bridge, MQTT, ESPHome, vinculados a entidades do HA e adicionados manualmente.",
        "sourceMqtt": "Sensores MQTT",
        "sourceRfBridge": "Sensores do RF Bridge",
        "sourceEsphome": "Sensores ESPHome",
        "sourceHaEntity": "Sensores vinculados a entidades do HA",
        "sourceManual": "Sensores personalizados / manuais",
        "warning": "A descoberta MQTT se destina a consumidores MQTT externos ou instâncias secundárias do Home Assistant. Pode criar entidades duplicadas se ativada na mesma instância do Home Assistant.",
        "publishSensorActivity": "Publicar tópicos de estado por sensor",
        "publishSensorActivityHelp": "Necessário para que os sensores binários da descoberta MQTT recebam as atualizações de estado ON/OFF.",
        "retainDiscovery": "Reter as configurações de descoberta",
        "retainDiscoveryHelp": "Recomendado para que os consumidores externos mantenham a configuração de descoberta entre reconexões.",
        "alarmPanelUnavailable": "A descoberta do alarme está indisponível enquanto o tratamento de comandos ainda exigir comportamento seguro com PIN. Só fica segura quando os comandos MQTT estão ativados e armar/desarmar são explicitamente permitidos sem PIN.",
        "statusWarning": "Aviso da descoberta: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "A descoberta do painel de alarme foi ignorada ({{value}}).",
          "binary_sensor_state_topics_disabled": "A descoberta de sensores está ativada, mas os tópicos de estado por sensor estão desativados, então os sensores descobertos não serão atualizados.",
          "skipped_rf_bridge_duplicates": "Sensores do RF Bridge ignorados para evitar entidades duplicadas: {{value}}.",
          "stale_discovery_clear_failed": "Não foi possível limpar as configurações de descoberta antigas.",
          "discovery_publish_failed": "Configurações de descoberta que falharam ao publicar: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testar publicação",
        "reload": "Recarregar a ponte MQTT",
        "publishDiscovery": "Publicar a descoberta agora",
        "clearDiscovery": "Limpar as configurações de descoberta"
      },
      "warnings": {
        "security": "Os comandos MQTT podem controlar o alarme. Ative os tópicos de comandos somente em um broker e uma rede confiáveis.",
        "commands": "Os comandos de desarme devem exigir um PIN. Nunca publique mensagens de comando retidas.",
        "retainedEvents": "Os eventos retidos podem confundir os assinantes. Deixe isto desativado, a menos que saiba que precisa."
      },
      "status": {
        "available": "disponível",
        "unavailable": "MQTT indisponível",
        "disabled": "desativado",
        "subscriptions": "{{count}} assinaturas ativas",
        "subscriptions_one": "{{count}} assinatura ativa",
        "lastError": "Último erro: {{error}}"
      },
      "errors": {
        "reloadFailed": "Falha ao recarregar a ponte MQTT.",
        "testPublishFailed": "Falha no teste de publicação MQTT.",
        "discoveryPublishFailed": "Falha ao publicar a descoberta MQTT.",
        "discoveryClearFailed": "Falha ao limpar a descoberta MQTT."
      },
      "tagReaders": {
        "help": "Os leitores de tag MQTT aceitam leituras de tópicos MQTT configurados. Um leitor primeiro identifica um usuário; qualquer ação do alarme ainda usa o fluxo normal do alarme do RUBISE.",
        "safety": "Leitores desconhecidos e credenciais desconhecidas são ignorados. As mensagens retidas de leitura MQTT são rejeitadas e não contam como tentativas de PIN malsucedidas.",
        "saved": "Leitor de tag MQTT salvo.",
        "deleted": "Leitor de tag MQTT excluído.",
        "saveFailed": "Falha ao salvar o leitor de tag MQTT.",
        "deleteFailed": "Falha ao excluir o leitor de tag MQTT.",
        "noTopic": "Nenhum tópico configurado",
        "lastScan": "Última leitura: {{time}}",
        "name": "Nome do leitor",
        "topic": "Tópico MQTT",
        "payloadFormat": "Formato do payload",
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
          "raw": "Bruto",
          "upperHex": "Hexadecimal em maiúsculas",
          "lower": "Texto em minúsculas",
          "stripSeparators": "Remover separadores",
          "help": "Normaliza os valores de credenciais lidos antes de compará-los com os apelidos conhecidos."
        },
        "operationMode": "Modo do leitor",
        "modes": {
          "authenticatePending": "Autenticar ação pendente",
          "identityOnly": "Somente identificar",
          "directAction": "Ação direta"
        },
        "authenticationPolicy": "Política de autenticação",
        "authPolicies": {
          "tagOnly": "Somente tag",
          "tagThenPin": "Tag e depois PIN"
        },
        "directAction": "Ação direta",
        "directActions": {
          "none": "Nenhuma ação direta",
          "armHome": "Armar (em casa)",
          "armAway": "Armar (ausente)",
          "armNight": "Armar (noite)",
          "disarm": "Desarmar"
        },
        "cooldown": "Intervalo entre leituras em segundos",
        "empty": "Nenhum leitor de tag MQTT configurado ainda.",
        "add": "Adicionar leitor de tag MQTT",
        "subscriptionCount": "{{count}} assinaturas de leitor de tag",
        "subscriptionCount_one": "{{count}} assinatura de leitor de tag",
        "defaultName": "Leitor de tag MQTT",
        "readerIdentity": "Identidade do leitor",
        "scanFormat": "Formato da leitura recebida",
        "authenticationBehavior": "Comportamento da autenticação",
        "safetyTiming": "Segurança e temporização",
        "nameHelp": "Nome amigável exibido no RUBISE Home Alarm.",
        "topicHelp": "Tópico exato em que este leitor publica as leituras de tags.",
        "payloadFormatHelp": "Escolha se o leitor envia a credencial como texto simples ou dentro de um payload JSON. O texto simples usa o payload inteiro como o valor da credencial.",
        "jsonPathHelp": "O campo JSON que contém a tag ou o UID lido.",
        "formatHelp": "Como o RUBISE deve interpretar o valor da credencial deste leitor.",
        "pendingActionHelp": "Uma leitura bem-sucedida autoriza uma ação permitida do Cartão de alarme inteligente por 30 segundos. Os painéis gerenciados também podem apresentar uma ação primeiro e depois solicitar a leitura.",
        "identityOnlyHelp": "As leituras identificam uma credencial conhecida, mas não alteram o estado do alarme.",
        "directActionHelp": "As leituras podem solicitar a ação selecionada pelo fluxo normal do alarme.",
        "authenticationPolicyHelp": "Escolha se a tag sozinha basta ou se este leitor também exige um PIN.",
        "modeReview": "Este leitor foi definido aqui antes como “{{chosen}}”, mas ainda funciona como “{{current}}”. Qual você quer usar?",
        "useMode": "Usar: {{mode}}",
        "trustLimit": "A confiança do leitor é baixa demais para este modo. As leituras são recusadas ou apenas identificam a pessoa.",
        "directActionSelectHelp": "Ação a solicitar quando este leitor está no modo Ação direta.",
        "cooldownHelp": "Ignora leituras repetidas da mesma credencial neste leitor durante este tempo.",
        "trust": {
          "trusted": "Confiável",
          "untrusted": "Não confiável",
          "enrollmentOnly": "Somente cadastro"
        },
        "deleteReader": "Excluir leitor"
      },
      "diagnostics": {
        "title": "Diagnóstico do MQTT",
        "description": "Inspecione a integridade da ponte, as assinaturas, os bytes de payload recebidos, as decisões dos vínculos e o fluxo de sensores sem alterar o estado do alarme.",
        "bridgeHealth": "Integridade da ponte",
        "bridge": "Ponte MQTT",
        "bridgeEnabled": "Ponte ativada",
        "haMqtt": "MQTT do Home Assistant",
        "subscriptions": "Todas as assinaturas",
        "bindingSubscriptions": "Tópicos de vínculos de sensores",
        "tagSubscriptions": "Tópicos de leitores de tag",
        "commandSubscription": "Assinatura de comandos",
        "lastMessage": "Última mensagem MQTT",
        "activeBindings": "Vínculos de sensores MQTT",
        "topic": "Tópico",
        "expectedActive": "Esperado ativo/aberto",
        "expectedInactive": "Esperado inativo/fechado",
        "lastResult": "Último resultado",
        "inspect": "Inspecionar",
        "listenNext": "Escutar por perto",
        "testPayload": "Payload de teste",
        "openSensor": "Abrir Sensores",
        "noBindings": "Nenhum vínculo de estado MQTT configurado.",
        "liveInspector": "Inspetor de mensagens ao vivo",
        "listening": "Escutando",
        "notListening": "Sem escutar",
        "scope": "Escopo da escuta",
        "scopeConfigured": "Tráfego dos vínculos configurados",
        "scopeBinding": "Vínculo selecionado e tópicos próximos",
        "scopeAllRubise": "Todo o tráfego do tópico base do RUBISE",
        "binding": "Vínculo de sensor",
        "duration": "Duração",
        "startListening": "Começar a escutar",
        "stopListening": "Parar de escutar",
        "clear": "Limpar diagnóstico",
        "listeningUntil": "O escutador temporário para às {{time}}.",
        "noEvents": "Nenhuma mensagem MQTT foi observada neste buffer de diagnóstico.",
        "dryRun": "Simulação",
        "simulateRetained": "Avaliar como mensagem retida",
        "evaluate": "Avaliar",
        "wouldAccept": "Este payload seria aceito.",
        "wouldReject": "Este payload seria rejeitado.",
        "noPublishNoAlarm": "Este teste não publica no MQTT, não atualiza o sensor e não afeta o alarme.",
        "rawPayload": "Payload bruto",
        "escapedPayload": "Payload com escape",
        "hexPreview": "Bytes em hexadecimal",
        "payloadLength": "Tamanho do payload",
        "normalizedPayload": "Payload normalizado",
        "expectedValues": "Valores esperados",
        "mappingResult": "Resultado do mapeamento",
        "generatedCommands": "Comandos de teste prontos para copiar",
        "windowsCmd": "Prompt de Comando do Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "O Prompt de Comando do Windows não remove aspas simples. Use -m OPEN, não -m 'OPEN', ou os apóstrofos passam a fazer parte do payload MQTT.",
        "retained": "retida",
        "notRetained": "não retida",
        "bindingMatched": "Vínculo {{id}} correspondente",
        "noBindingMatched": "Nenhum vínculo correspondeu a este tópico",
        "closestTopic": "Tópico configurado mais próximo: {{topic}}",
        "sensitivePayloadHidden": "Payload sensível oculto",
        "loadFailed": "Falha ao carregar o diagnóstico do MQTT.",
        "listenFailed": "Falha ao iniciar o escutador de diagnóstico do MQTT.",
        "stopFailed": "Falha ao parar o escutador de diagnóstico do MQTT.",
        "evaluateFailed": "Falha ao avaliar este payload MQTT.",
        "clearFailed": "Falha ao limpar o diagnóstico do MQTT.",
        "health": {
          "healthy": "Íntegro",
          "never_received": "Aguardando a primeira mensagem",
          "repeated_unmapped_payloads": "Payloads sem mapeamento",
          "subscription_missing": "Sem assinatura",
          "binding_conflict": "Conflito de tópico",
          "sensor_disabled": "Sensor desativado",
          "binding_disabled": "Vínculo desativado"
        },
        "results": {
          "observed": "Observado",
          "accepted": "Aceito",
          "rejected": "Rejeitado",
          "passed": "Aprovado",
          "failed": "Falhou",
          "changed": "Alterado",
          "unchanged": "Sem alteração",
          "submitted": "Enviado",
          "presentation_only": "Somente apresentação",
          "not_reached": "Não alcançado",
          "not_run_dry_test": "Não executado no teste simulado",
          "absent": "Ausente",
          "ignored": "Ignorado"
        },
        "reasons": {
          "invalid_payload": "Não foi possível decodificar ou interpretar o payload.",
          "payload_not_mapped": "O valor normalizado não corresponde a nenhum dos valores configurados neste vínculo.",
          "sensor_id_mismatch": "O ID do sensor do tópico compartilhado pertence a outro vínculo.",
          "retained_message_ignored": "A política de segurança de mensagens retidas rejeitou esta mensagem.",
          "topic_not_matched": "O tópico não corresponde exatamente a um vínculo configurado.",
          "internal_error": "O fluxo de processamento do sensor falhou de forma segura.",
          "duplicate_state": "O sensor repetiu o estado que já tinha informado.",
          "auto_clear": "O sensor voltou ao repouso após o atraso de normalização.",
          "retrigger_suppressed": "Repetição do mesmo evento dentro da janela de repetição.",
          "retained_state_only": "Uma mensagem retida definiu o estado atual sem disparar.",
          "state_field_absent": "A mensagem não tem campo de estado (por exemplo, uma atualização apenas de bateria), então o estado do sensor não muda."
        },
        "stages": {
          "message_received": "Mensagem recebida",
          "binding_match": "Tópico correspondeu ao vínculo",
          "binding_enabled": "Vínculo ativado",
          "payload_decode": "Decodificação UTF-8",
          "retained_policy": "Política de mensagens retidas",
          "payload_parse": "Interpretação do payload",
          "sensor_id_match": "ID do sensor do tópico compartilhado",
          "normalization": "Normalização",
          "payload_mapping": "Mapeamento do payload",
          "activity_coalescing": "Agrupamento do histórico de atividade",
          "sensor_pipeline": "Fluxo canônico de sensores",
          "state_field": "Campo de estado",
          "payload_size": "Tamanho do payload"
        },
        "pipelineResult": "Fluxo de sensores",
        "submittedToPipeline": "Enviado ao fluxo normal de sensores do alarme",
        "notSubmittedToPipeline": "Não enviado",
        "overviewHelp": "Inspecione as assinaturas dos vínculos de sensores, os resultados recentes de mapeamento e o diagnóstico seguro dos payloads.",
        "openDiagnostics": "Abrir Diagnóstico",
        "identicalRepeated": "{{count}} mensagens rejeitadas idênticas observadas; exibidas como um único registro de diagnóstico limitado.",
        "identicalRepeated_one": "{{count}} mensagem rejeitada idêntica observada; exibida como um único registro de diagnóstico limitado.",
        "qos": "QoS",
        "scopeTopic": "Um tópico",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "Gerenciador MQTT",
      "subtitle": "Configure a ponte MQTT opcional para publicação de estado, comandos seguros, entrada de eventos de sensores, vínculos por sensor e Descoberta.",
      "sections": {
        "overview": "Visão geral",
        "publishing": "Publicação",
        "commands": "Comandos",
        "sensors": "Sensores",
        "discovery": "Descoberta",
        "advanced": "Avançado",
        "tagReaders": "Leitores de tag",
        "help": "Ajuda",
        "diagnostics": "Diagnóstico"
      },
      "fields": {
        "securityEvents": "Publicar eventos de segurança",
        "integrationEvents": "Publicar eventos da integração",
        "schema": "Esquema MQTT",
        "topicSummary": "Resumo dos tópicos",
        "commandExample": "Exemplo de comando",
        "sensorEventExample": "Exemplo de evento de sensor"
      },
      "warnings": {
        "mqttUnavailable": "Para disponibilizar o MQTT, configure a integração MQTT do Home Assistant com um broker e depois use Recarregar a ponte MQTT aqui.",
        "commandTopicEnabled": "Os comandos MQTT podem controlar o alarme. Use isto somente com um broker e uma rede confiáveis.",
        "commandsWithoutPin": "Comandos sem PIN são menos seguros. Exija PIN, a menos que a origem seja totalmente confiável.",
        "disarmWithoutPin": "Desarmar sem PIN é inseguro, a menos que o seu broker e a sua rede sejam estritamente confiáveis.",
        "genericSensorEvents": "Os eventos genéricos de sensores MQTT entram no fluxo normal de sensores do alarme.",
        "unknownSensors": "Os sensores MQTT desconhecidos são permitidos. Revise com cuidado os nomes e IDs de origem.",
        "autoPromoteSensors": "A promoção automática pode criar sensores gerenciados a partir de novos IDs MQTT.",
        "retainEvents": "As mensagens de eventos retidas podem confundir os assinantes e normalmente devem ficar desativadas.",
        "discoveryEnabled": "A Descoberta MQTT é avançada e pode criar entidades duplicadas nesta instância do Home Assistant."
      },
      "actions": {
        "openMqttManager": "Abrir o Gerenciador MQTT",
        "openSensors": "Configurar os vínculos de sensores em Sensores"
      },
      "status": {
        "bridge": "Ponte MQTT",
        "baseTopic": "Tópico base",
        "stateTopic": "Tópico de estado",
        "commandTopic": "Tópico de comandos",
        "genericSensorTopic": "Tópico genérico de sensores",
        "sensorBindings": "Vínculos de sensores",
        "discovery": "Descoberta",
        "reloaded": "Recarga da ponte MQTT solicitada.",
        "testPublished": "Teste de publicação MQTT solicitado.",
        "discoveryPublished": "Publicação da descoberta MQTT solicitada.",
        "discoveryCleared": "Limpeza da descoberta MQTT solicitada."
      },
      "help": {
        "commands": {
          "summary": "O RUBISE Home Alarm nunca publica os PINs de volta. Os payloads dos comandos são validados pela lógica de alarme existente.",
          "title": "Comandos e resultados dos comandos",
          "description": "Assine primeiro o tópico de resultados e depois publique uma solicitação. Os comandos aceitos são PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS e DISARM.",
          "choose": "Exemplo de comando",
          "code": "PIN de um usuário do RUBISE, mantido como texto entre aspas para preservar os zeros à esquerda. PING e STATUS não precisam dele.",
          "requestId": "Valor de correlação gerado pelo cliente e copiado para o resultado do comando.",
          "source": "Nome estável do cliente, usado no contexto da auditoria e no filtro opcional de Origens permitidas.",
          "resultsTitle": "Tratamento do resultado",
          "results": "accepted informa se o RUBISE aplicou a solicitação. Um resultado rejeitado inclui um motivo seguro e o estado atual do bloqueio.",
          "enabled": "A assinatura de comandos está ativada no momento.",
          "disabled": "A assinatura de comandos está desativada no momento. Ative-a em Comandos antes de testar.",
          "denials": "Os motivos comuns de recusa incluem invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed e retained_message_ignored."
        },
        "sensors": "O sensor_event genérico aceita JSON normalizado. Os vínculos MQTT por sensor são configurados em cada sensor gerenciado, na aba Sensores.",
        "advanced": "Estes valores são mostrados para clientes MQTT e diagnósticos. Valores de dados, chaves de modo, nomes de eventos e nomes de tópicos continuam técnicos.",
        "securityEvents": "Publica eventos do ciclo de vida do alarme e da segurança, como bloqueio, SOS e recusa de comando, quando disponíveis.",
        "integrationEvents": "Publica eventos selecionados da ponte e das integrações, como a atividade do RF Bridge ou do ESPHome, quando ativados.",
        "intro": "Saiba como conectar clientes MQTT ao broker usado pelo Home Assistant, entender os tópicos do RUBISE e montar comandos seguros, eventos de sensores, vínculos e leituras de tags.",
        "platform": "Formato de exemplo",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell do Linux / macOS",
          "raw": "Payload ou tópico bruto"
        },
        "bridgeAvailable": "MQTT disponível · {{count}} assinaturas ativas",
        "bridgeAvailable_one": "MQTT disponível · {{count}} assinatura ativa",
        "bridgeUnavailable": "O MQTT está indisponível ou desconectado",
        "copy": "Copiar",
        "copied": "Copiado",
        "copyLabel": "Copiar {{label}}",
        "copySuccess": "Exemplo MQTT copiado.",
        "copyFailed": "O navegador não conseguiu copiar este exemplo MQTT.",
        "broker": {
          "title": "Configuração do broker e da conexão",
          "description": "Um broker MQTT é o servidor de mensagens compartilhado pelo Home Assistant, pelo RUBISE e pelos clientes MQTT. O RUBISE usa a integração MQTT do Home Assistant; ele não se conecta diretamente ao broker nem guarda as credenciais do broker.",
          "whereTitle": "Onde o broker é executado",
          "whereBody": "Use o add-on Mosquitto Broker no Home Assistant OS, outra máquina confiável da rede local ou outro broker já configurado para o Home Assistant.",
          "addressTitle": "Qual endereço usar",
          "addressBody": "127.0.0.1 é a máquina que executa o mosquitto_pub. A partir de outro computador, use o nome de host ou o endereço IP do broker na rede local.",
          "integrationTitle": "Conexão com o Home Assistant",
          "integrationBody": "Configure Configurações → Dispositivos e serviços → MQTT com o host do broker, a porta, a autenticação e as configurações de TLS. O Gerenciador MQTT fica disponível depois que o Home Assistant se conecta.",
          "securityTitle": "Portas e segurança",
          "securityBody": "A porta 1883 costuma indicar MQTT sem criptografia e a 8883, MQTT sobre TLS, mas use os valores configurados no seu broker. Mantenha os tópicos de comandos em uma rede confiável.",
          "stepInstall": "Instale ou identifique o broker MQTT e crie as credenciais conforme a documentação do broker.",
          "stepIntegration": "Conecte a integração MQTT do Home Assistant a esse broker e confirme que ela está disponível.",
          "stepEnable": "Ative a ponte MQTT do RUBISE e depois ative apenas os recursos de entrada que pretende usar.",
          "stepSubscribe": "Assine um tópico de estado ou de resultado antes de publicar uma solicitação de teste.",
          "authNote": "Clientes autenticados podem precisar de -u <USERNAME> e da opção de senha segura do próprio cliente. Adicione opções de TLS, como --cafile, somente quando o broker exigir. O RUBISE nunca guarda esses argumentos do cliente."
        },
        "topics": {
          "title": "Tópicos e direção das mensagens",
          "description": "Um tópico é o canal nomeado usado por publicadores e assinantes. Estes valores seguem a configuração atual do RUBISE.",
          "purpose": "Finalidade",
          "topic": "Tópico atual",
          "direction": "Direção",
          "behavior": "Comportamento",
          "availability": "Disponibilidade",
          "availabilityDescription": "Estado online/offline da ponte, retido.",
          "state": "Estado simples",
          "stateDescription": "Estado do alarme legível por máquina, retido.",
          "status": "Estado completo",
          "statusDescription": "Estado em JSON, retido, para painéis e dashboards.",
          "events": "Fluxo de eventos",
          "eventsDescription": "Eventos de alarme, segurança, integração e, opcionalmente, de sensores, não retidos.",
          "commands": "Comandos",
          "commandsDescription": "Solicitações não retidas recebidas e validadas pelo RUBISE.",
          "commandResults": "Resultados dos comandos",
          "commandResultsDescription": "Resultado não retido, aceito ou negado, correlacionado por request_id.",
          "sensorEvents": "Eventos genéricos de sensores",
          "sensorEventsDescription": "JSON normalizado de sensor, não retido, recebido pelo RUBISE.",
          "retainWarning": "Retenha a disponibilidade, o estado e o status quando um instantâneo atual for útil. Nunca retenha comandos, eventos genéricos de sensores nem leituras de tags."
        },
        "direction": {
          "inbound": "Cliente → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Eventos genéricos de sensores",
          "description": "Use sensor_event quando quem publica puder enviar um objeto de sensor normalizado completo, com ID, tipo, evento e estado.",
          "enabled": "A entrada de eventos genéricos de sensores está ativada no momento.",
          "disabled": "A entrada de eventos genéricos de sensores está desativada no momento. Ative-a em Sensores antes de testar.",
          "distinction": "Os eventos genéricos de sensores já descrevem um evento normalizado do RUBISE. Os vínculos por sensor, em vez disso, traduzem o payload de estado simples de um dispositivo existente para essa forma normalizada."
        },
        "bindings": {
          "title": "Vínculos MQTT por sensor",
          "description": "Os vínculos de estado MQTT são configurados nos sensores gerenciados, na aba Sensores. Eles assinam o tópico de um dispositivo existente e traduzem o estado em texto ou JSON para um evento de sensor do RUBISE.",
          "openSensors": "Abrir Sensores",
          "stepNew": "Para um novo sensor MQTT, abra Sensores → Sensores MQTT → Adicionar sensor MQTT.",
          "stepExisting": "Para um sensor gerenciado existente, edite-o e adicione um vínculo de tópico de estado MQTT.",
          "stepConfigure": "Defina o tópico exato, o formato do payload, o QoS, os valores aceitos, os caminhos JSON e a política de mensagens retidas.",
          "stepReload": "Salve o sensor e recarregue a ponte MQTT quando uma assinatura alterada ainda não estiver ativa.",
          "choose": "Vínculo configurado",
          "topic": "Tópico exato",
          "format": "Formato e QoS",
          "acceptedActive": "Valores de aberto / ativo",
          "acceptedInactive": "Valores de fechado / inativo",
          "paths": "Caminhos JSON: estado={{state}}, ID do sensor={{id}}, ID exigido={{match}}. São caminhos simples com pontos, não JSONPath completo.",
          "mapping": "As listas de payload de texto são exatas e diferenciam maiúsculas de minúsculas. Os sensores de contato mapeiam valores de aberto/fechado para estados de contato; os de movimento e os demais mapeiam os valores ativo/inativo configurados conforme o tipo do sensor gerenciado.",
          "observability": "Payloads de vínculo rejeitados nunca disparam o alarme. Os motivos seguros são registrados em log e MQTT_SENSOR_EVENT_REJECTED é emitido no fluxo de eventos quando a publicação de eventos está disponível; PINs e segredos de credenciais não são incluídos.",
          "noBindings": "Nenhum vínculo de estado MQTT está configurado. Use Abrir Sensores para criar um e volte aqui para ver exemplos sob medida.",
          "bridgeDisabled": "A ponte MQTT está desativada.",
          "globalDisabled": "Os vínculos MQTT globais de sensores estão desativados.",
          "sensorDisabled": "O sensor gerenciado está desativado.",
          "bindingDisabled": "Este vínculo está desativado.",
          "topicMissing": "Este vínculo não tem tópico.",
          "wildcardTopic": "Tópicos com curingas não são permitidos em vínculos de sensores.",
          "reservedTopic": "Este tópico entra em conflito com um tópico reservado do RUBISE.",
          "ready": "Este vínculo está apto a ser assinado.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Leitores de tag MQTT",
          "description": "Um leitor de tag assina um único tópico exato e apresenta uma credencial ao sistema de identidade unificado. Não é o mesmo que o tópico de comandos do alarme.",
          "choose": "Leitor configurado",
          "topic": "Tópico exato de leitura",
          "payload": "Formato do payload e caminho JSON",
          "mode": "Modo do leitor",
          "policy": "Autenticação e normalização",
          "noReaders": "Nenhum leitor de tag MQTT está configurado. Adicione um em Leitores de tag para gerar um exemplo sob medida.",
          "safety": "Credenciais desconhecidas não fazem nada por padrão. Leituras retidas são rejeitadas, IDs de evento repetidos e intervalos entre leituras evitam duplicatas, e qualquer ação do alarme ainda passa pelo fluxo normal de autorização."
        },
        "examples": {
          "subscribeStatus": "Assinar o estado completo",
          "subscribeResults": "Assinar os resultados dos comandos",
          "publishCommand": "Publicar o comando selecionado",
          "publishSensorEvent": "Publicar evento genérico de sensor",
          "publishBindingActive": "Publicar o estado de vínculo aberto ou ativo",
          "publishBindingInactive": "Publicar o estado de vínculo fechado ou inativo",
          "publishTagScan": "Publicar leitura do leitor de tag"
        },
        "rejections": {
          "reason": "Motivo",
          "meaning": "Significado",
          "action": "O que verificar",
          "effect": "Efeito no alarme",
          "invalidPayload": "Falha na análise do JSON ou do payload.",
          "notMapped": "O estado observado não corresponde a nenhuma das listas de payload configuradas.",
          "idMismatch": "Uma mensagem JSON em tópico compartilhado pertence a outro ID de sensor.",
          "retained": "O broker marcou a mensagem como retida e a política de segurança a rejeitou.",
          "internal": "O fluxo normalizado de sensores estava indisponível ou o processamento falhou.",
          "noSubscription": "Sem assinatura",
          "noSubscriptionMeaning": "O RUBISE nunca recebeu a mensagem, porque a ponte, o vínculo global, o sensor, o vínculo ou o tópico está inativo.",
          "checkJson": "Valide o JSON e os caminhos com pontos configurados.",
          "checkLists": "Confira a grafia e as maiúsculas e minúsculas exatamente com os valores aceitos.",
          "checkId": "Verifique json_sensor_id_path e match_sensor_id.",
          "publishWithoutRetain": "Publique sem o sinalizador retain.",
          "checkLogs": "Revise os logs seguros do Home Assistant e a disponibilidade da ponte.",
          "reload": "Ative todas as condições, use um tópico exato e não reservado e recarregue a ponte.",
          "noTrigger": "Rejeitado; nenhum disparo do alarme.",
          "intentionalIgnore": "Ignorado para este vínculo.",
          "notReceived": "Nenhum evento chega ao fluxo de sensores."
        },
        "troubleshooting": {
          "title": "Solução de problemas e segurança",
          "unavailable": "MQTT indisponível significa que o Home Assistant não está conectado a um broker ou que a integração MQTT não foi carregada.",
          "noResult": "Se os comandos não geram resultado, assine primeiro, confira os tópicos atuais exatos, ative os resultados dos comandos e confirme que a origem é permitida.",
          "invalidPayload": "Use JSON de verdade em produção. Quem usa PowerShell deve preferir ConvertTo-Json para evitar a remoção das aspas.",
          "retained": "Remova do broker as mensagens retidas de comandos, sensores ou leituras antes de reconectar os clientes.",
          "reload": "Recarregue a ponte MQTT depois de alterar tópicos, vínculos, leitores ou configurações da Descoberta, quando as assinaturas não forem atualizadas.",
          "privacy": "O RUBISE não inclui valores de PIN, credenciais brutas nem senhas do broker nos resultados publicados nem nos diagnósticos normais."
        }
      },
      "errors": {
        "actionFailed": "A ação do MQTT falhou."
      },
      "modern": {
        "editReader": "Editar leitor",
        "attention": "Requer atenção",
        "bridgeHealth": "Integridade da ponte",
        "section": "Seção do Gerenciador MQTT",
        "subscriptions": "Assinaturas",
        "inbound": "Recursos de entrada",
        "security": "Postura de segurança",
        "outbound": "Publicação de saída",
        "summary": "Resumo operacional do MQTT",
        "collapseReader": "Recolher as configurações do leitor",
        "outboundHelp": "Canais de estado e de eventos publicados pelo RUBISE.",
        "noAttention": "Nenhum aviso de configuração do MQTT requer atenção.",
        "attentionHelp": "Configurações ou condições de execução que merecem revisão.",
        "securityHelp": "Proteções de alto impacto e comportamento opcional de descoberta.",
        "schemaHelp": "Esquema MQTT atual do RUBISE e registro de tópicos configurado.",
        "bridgeHealthHelp": "Disponibilidade do MQTT no Home Assistant e resumo da conexão atual do RUBISE.",
        "advancedDescription": "Inspecione o esquema ativo, o registro de tópicos e exemplos seguros de payloads.",
        "tagReadersDescription": "Gerencie leitores de credenciais MQTT confiáveis sem expor os valores das credenciais.",
        "sensorsDescription": "Receba eventos normalizados de sensores e gerencie os vínculos de estado MQTT por sensor.",
        "inboundHelp": "Comandos, eventos de sensores, vínculos e leitores de credenciais aceitos pelo RUBISE.",
        "discoveryDescription": "Publique entidades opcionais da Descoberta MQTT do Home Assistant e escolha as origens elegíveis de sensores gerenciados.",
        "publishingDescription": "Escolha quais fluxos de estado e de eventos do RUBISE são publicados e como o estado retido é tratado.",
        "overviewDescription": "Revise rapidamente a integridade da ponte, a publicação de saída, os controles de entrada e as configurações de segurança.",
        "commandsDescription": "Controle o alarme por um tópico de comandos MQTT confiável, usando o fluxo de autorização existente."
      },
      "sensorsTab": {
        "add": "Adicionar sensor MQTT",
        "turnOn": "Ativar",
        "listTitle": "Sensores MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Sem sinal",
        "tamper": "Violação",
        "healthSensors": "Sensores MQTT",
        "listen": "Escutar",
        "lowBatteryCount": "Bateria fraca",
        "healthTitle": "Integridade dos sensores",
        "state": "Estado: {{value}}",
        "edit": "Editar em Sensores",
        "battery": "Bateria {{value}}%",
        "batteryLow": "Bateria fraca {{value}}%",
        "open": "Abrir sensores MQTT",
        "lastMessage": "Última mensagem: {{value}}",
        "importZigbee2mqtt": "Importar do Zigbee2MQTT",
        "genericTitle": "Avançado: tópico compartilhado de eventos de sensores",
        "empty": "Ainda não há sensores MQTT. Use Adicionar sensor MQTT.",
        "healthHelp": "Estado online, bateria e silêncio dos sensores MQTT.",
        "inputOff": "A entrada de sensores MQTT está desativada, então os sensores MQTT são ignorados.",
        "summary": "Sensores: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Requerem atenção: {{attention}}",
        "description": "Sensores que informam pelo MQTT, com a integridade deles. Adicione sensores aqui ou em Sensores."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Armar (ausente)",
          "arm_home": "Armar (em casa)",
          "arm_night": "Armar (noite)",
          "arm_vacation": "Armar (férias)",
          "arm_custom_bypass": "Armar (bypass personalizado)",
          "disarm": "Desarmar"
        },
        "compatible": "Compatível",
        "title": "Formato dos comandos",
        "strict": "Estrito (RUBISE)",
        "shellExample": "Teste pela linha de comando",
        "haExample": "Painel de alarme MQTT do Home Assistant",
        "stateNames": "Nomes de estado no tópico de estado",
        "help": "Escolha o que o tópico de comandos aceita.",
        "payloadNames": "Nomes dos comandos (deixe vazio para os nomes padrão)",
        "disarmNeedsCode": "No modo compatível, desarmar sempre exige um código.",
        "stateNamesHelp": "Deixe vazio para publicar os nomes de estado do Home Assistant (armed_away, disarmed…). Defina um nome apenas se o seu teclado esperar outro.",
        "strictHelp": "Cada armar ou desarmar deve incluir um ID de solicitação e um prazo de validade. Mensagens repetidas ou tardias são recusadas. Use isto para as suas próprias automações e para dispositivos RUBISE.",
        "compatibleHelp": "Aceita o que os teclados MQTT de alarme padrão enviam: ARM_AWAY ou DISARM em texto simples, ou JSON com command e code. Use isto para o painel de alarme MQTT do Home Assistant, teclados no estilo Alarmo e tablets de parede.",
        "compatibleRisk": "Qualquer pessoa que possa publicar neste tópico pode tentar comandos. Desarmar sempre exige um código neste modo, e códigos errados contam para o bloqueio por PIN. Proteja o seu broker com usuário e senha."
      },
      "getStarted": {
        "fix": {
          "zones": "Abrir Zonas",
          "haMqtt": "Configurar o MQTT",
          "broker": "Abrir as configurações do MQTT"
        },
        "status": {
          "broker": "Broker desconectado",
          "haMqtt": "A integração MQTT do Home Assistant não está configurada"
        },
        "steps": {
          "input": "Entrada de sensores MQTT ativada",
          "haMqtt": "Integração MQTT do Home Assistant",
          "sensors": "Sensores MQTT adicionados: {{count}}",
          "sensors_one": "Sensores MQTT adicionados: {{count}}",
          "broker": "Conectado ao broker MQTT",
          "zones": "Sensores em uma zona: {{count}} de {{total}}",
          "zones_one": "Sensores em uma zona: {{count}} de {{total}}"
        },
        "title": "Comece com os sensores MQTT",
        "help": {
          "input": "Ativa a ponte MQTT e os vínculos por sensor.",
          "sensors": "A configuração guiada escuta enquanto você aciona cada sensor.",
          "haMqtt": "Adicione a integração MQTT em Configurações → Dispositivos e serviços.",
          "broker": "Verifique se o broker está em execução e se a integração MQTT consegue fazer login.",
          "zones": "Um sensor sem zona vale em todos os modos de armação."
        },
        "description": "Alguns passos para ir de nenhum MQTT a sensores que protegem a sua casa."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge interno",
      "externalRfBridge": "RF Bridge externo",
      "mqtt": "MQTT",
      "haEntity": "Entidade do HA",
      "custom": "Personalizado",
      "unknown": "Desconhecido",
      "unmanaged": "Não gerenciado",
      "camera": "Câmera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Desarmado",
        "arming": "Armando",
        "arming_home": "Armando em casa",
        "arming_away": "Armando ausente",
        "armed_home": "Armado em casa",
        "armed_away": "Armado ausente",
        "armed_night": "Armado noite",
        "armed_vacation": "Armado férias",
        "armed_custom_bypass": "Armado com bypass personalizado",
        "pending": "Atraso de entrada",
        "triggered": "Disparado",
        "unavailable": "Indisponível",
        "unknown": "Desconhecido",
        "lockedOut": "Bloqueado"
      },
      "actions": {
        "armHome": "Armar (em casa)",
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
        "lockout": "Bloqueio de PIN"
      },
      "messages": {
        "ready": "Pronto",
        "readyToArm": "Pronto para armar",
        "sensorsActive": "{{count}} sensores ativos",
        "sensorsActive_one": "{{count}} sensor ativo",
        "noModesEnabled": "Nenhum modo de armar ativado. Configure os modos no RUBISE Home Alarm.",
        "enterPin": "Digite o PIN",
        "pinRequired": "PIN obrigatório",
        "wrongPin": "PIN incorreto",
        "pinLocked": "PIN bloqueado",
        "commandAccepted": "Comando aceito",
        "commandUnavailable": "Comando indisponível",
        "commandNotAllowed": "Comando não permitido",
        "missingCode": "PIN obrigatório",
        "invalidPayload": "Dados do comando inválidos",
        "triggeredBy": "Disparado por {{sensor}}",
        "recentActivity": "Atividade recente",
        "activeSensors": "Sensores ativos",
        "lastAction": "Última ação",
        "sourceHealth": "Estado da origem",
        "configError": "Configure uma entidade alarm_control_panel para este cartão.",
        "eventsUnavailable": "Atualizações em tempo real indisponíveis; pode ser necessário usar consulta periódica.",
        "safetyGestureEnabled": "Gesto de segurança ativado"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Perfil automático",
        "updateMode": "Modo de atualização",
        "pinEntryMode": "Modo de digitação do PIN",
        "showRecentSensors": "Mostrar sensores recentes",
        "showActiveSensors": "Mostrar sensores ativos",
        "showZones": "Mostrar zonas",
        "showSourceHealth": "Mostrar o estado da origem",
        "sosEnabled": "Gesto de segurança",
        "sosGesture": "Gesto",
        "sosHoldSeconds": "Segundos de toque",
        "activityTimeFormat": {
          "label": "Hora da atividade",
          "elapsed": "Há quanto tempo",
          "clock": "Hora do relógio",
          "both": "Ambos"
        },
        "moreViewMode": {
          "label": "Visualização de mais detalhes",
          "takeover": "Tela do cartão",
          "dialog": "Pop-up"
        },
        "iconUrl": {
          "label": "URL do ícone personalizado",
          "description": "URL de imagem opcional. Se não estiver disponível, o emblema do RUBISE é usado."
        },
        "hiddenAction": {
          "title": "Ação oculta",
          "enabled": "Ativar ação oculta",
          "description": "Gesto oculto opcional para ações de emergência/SOS sem mostrar um botão SOS visível.",
          "gesture": "Gesto",
          "gestures": {
            "disabled": "Desativado",
            "cornerTopLeft": "Segurar canto superior esquerdo",
            "cornerTopRight": "Segurar canto superior direito",
            "cornerBottomLeft": "Segurar canto inferior esquerdo",
            "cornerBottomRight": "Segurar canto inferior direito",
            "holdDisarm": "Segurar Desarmar",
            "holdPinButton": "Segurar botão do teclado"
          },
          "holdSeconds": "Duração do toque",
          "pinButton": "Botão do teclado",
          "confirm": "Exigir confirmação",
          "disarmWarning": "Se Desarmar abrir a confirmação por PIN, configure um gesto de botão do teclado como alternativa."
        },
        "language": {
          "label": "Idioma",
          "auto": "Auto",
          "description": "Auto segue o idioma do painel RUBISE quando disponível, depois o idioma do Home Assistant, com o inglês como alternativa."
        }
      },
      "pin": {
        "code": "Código",
        "enterCode": "Digite o código",
        "enterCodeForAction": "Digite o código para {{action}}"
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
        "lastSensor": "Último sensor: {{sensor}}",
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
        "noRecentActivity": "Nenhuma atividade recente"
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
        "failed": "Falha na ação",
        "prompt": "Confirme esta ação ou cancele."
      },
      "sensorStates": {
        "open": "Aberto",
        "closed": "Fechado",
        "detected": "Detectado",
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
        "idle": "Ocioso",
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
        "accepted": "Aceito",
        "armingHome": "Armando em casa",
        "armingAway": "Armando ausente",
        "armingNight": "Armando noite",
        "armingVacation": "Armando férias",
        "armingCustom": "Armando personalizado",
        "disarmed": "Desarmado",
        "sending": "Enviando...",
        "confirming": "Confirmando...",
        "triggering": "Disparando...",
        "codeRequired": "Código obrigatório",
        "invalidCode": "Código inválido",
        "lockedOut": "Bloqueado - {{time}}",
        "commandNotAllowed": "Comando não permitido",
        "cannotArmOpenSensors": "Não é possível armar - sensores abertos",
        "alarmUnavailable": "Alarme indisponível",
        "commandRejected": "Comando rejeitado",
        "sosAcknowledged": "SOS reconhecido",
        "sosCleared": "SOS encerrado"
      },
      "settings": {
        "title": "Cartão da Visão geral",
        "description": "Configure o cartão de alarme compacto exibido na aba Visão geral.",
        "theme": {
          "label": "Tema do cartão",
          "description": "Escolha o estilo de cor usado pelo cartão de alarme da Visão geral.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Azul",
            "noir": "Noir",
            "red": "Vermelho",
            "gold": "Dourado",
            "green": "Verde",
            "pink": "Rosa",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Combinar os controles do cartão com o tema",
          "description": "Aplica a cor do tema escolhido aos botões de ação, aos detalhes do teclado, aos painéis de atividade, às bordas e ao brilho. Os estados críticos do alarme continuam usando cores de alerta."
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
          "description": "Mostra o emblema do RUBISE, ou sua própria imagem, ao lado do título do cartão."
        },
        "activeSensorLimit": {
          "label": "Sensores ativos exibidos",
          "description": "Defina 0 para ocultar os Sensores ativos. Use valores maiores em layouts de monitor ou de painel de parede."
        },
        "recentActivityLimit": {
          "label": "Atividade recente exibida",
          "description": "Defina 0 para ocultar a Atividade recente."
        },
        "keypadMode": {
          "label": "Comportamento do teclado",
          "description": "Sempre mostrar é útil em painéis de parede.",
          "options": {
            "auto": "Mostrar quando necessário",
            "always": "Sempre mostrar o teclado",
            "hidden": "Ocultar o teclado"
          }
        },
        "pinPromptArm": {
          "label": "Pedido de PIN para armar",
          "description": "Controla quando o cartão pede um PIN antes de armar. As verificações de PIN do back-end continuam valendo."
        },
        "pinPromptDisarm": {
          "label": "Pedido de PIN para desarmar",
          "description": "Controla quando o cartão pede um PIN antes de desarmar. As verificações de PIN do back-end continuam valendo."
        },
        "pinPrompt": {
          "options": {
            "system": "Usar as configurações do alarme",
            "always": "Sempre pedir antes",
            "onReject": "Pedir somente se necessário"
          }
        },
        "fastFeedback": {
          "label": "Feedback visual rápido",
          "description": "Atualiza o cartão imediatamente enquanto espera o Home Assistant confirmar o estado do alarme."
        },
        "showSensorSource": {
          "label": "Mostrar a origem do sensor"
        },
        "showSensorDuration": {
          "label": "Mostrar a duração do sensor"
        },
        "layout": {
          "label": "Layout do cartão",
          "description": "Escolha quanta informação o cartão de alarme da Visão geral mostra.",
          "options": {
            "auto": "Auto",
            "compact": "Compacto",
            "standard": "Padrão",
            "monitor": "Monitor",
            "wallPanel": "Painel de parede"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Tela de confirmação por PIN",
          "description": "Mostra uma tela de confirmação por PIN em foco antes de os comandos protegidos do alarme serem enviados."
        },
        "pinTakeoverTimeout": {
          "label": "Tempo limite da confirmação por PIN",
          "description": "Por quanto tempo a tela de confirmação fica aberta antes de cancelar automaticamente."
        },
        "keypadButtonSize": {
          "label": "Tamanho dos botões do teclado",
          "description": "Escolha o tamanho dos botões do teclado usado pelo cartão de alarme da Visão geral."
        },
        "keypadDensity": {
          "label": "Espaçamento do teclado",
          "description": "Escolha o quanto o teclado fica espaçado."
        },
        "unavailableGrace": {
          "label": "Tolerância para indisponibilidade",
          "description": "Mantém visível o último estado conhecido do cartão por esta quantidade de segundos enquanto o Home Assistant reconecta. Defina 0 para mostrar indisponível imediatamente."
        },
        "sos": {
          "title": "Exibição de SOS / Coação",
          "description": "Controle como o Cartão de alarme inteligente mostra incidentes de emergência ativos. A coação silenciosa fica oculta, a menos que seja ativada explicitamente.",
          "showSosIncidents": {
            "label": "Mostrar incidentes de SOS",
            "description": "Mostra no cartão os incidentes de SOS visíveis ou de pânico sonoro."
          },
          "showDuressIncidents": {
            "label": "Mostrar incidentes de coação",
            "description": "Mostra neste cartão os incidentes de coação silenciosa. Deixe desativado em painéis compartilhados ou públicos."
          },
          "showButton": {
            "label": "Mostrar botão SOS visível",
            "description": "Adiciona um botão SOS que exige manter pressionado para confirmar. Vem desativado por padrão para evitar ações de pânico acidentais."
          },
          "holdSeconds": {
            "label": "Tempo de toque do botão SOS",
            "description": "Por quanto tempo o botão SOS visível deve ser mantido pressionado até a confirmação aparecer."
          },
          "showAcknowledge": {
            "label": "Mostrar a ação de reconhecer",
            "description": "Permite que o cartão reconheça incidentes ativos quando a política do back-end permitir."
          },
          "showClear": {
            "label": "Mostrar a ação de encerrar",
            "description": "Permite que o cartão encerre incidentes ativos quando a política do back-end permitir."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Tela de confirmação por PIN",
        "pinTakeoverTimeout": "Tempo limite da confirmação por PIN",
        "keypadButtonSize": "Tamanho dos botões do teclado",
        "keypadDensity": "Espaçamento do teclado",
        "advancedKeypad": "Opções do teclado",
        "keypadMode": "Comportamento do teclado",
        "activeSensorLimit": "Sensores ativos exibidos",
        "recentActivityLimit": "Atividade recente exibida"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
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
        "prompt": "Digite um PIN válido para confirmar: {{action}}.",
        "cancel": "Cancelar",
        "ok": "OK",
        "timeout": "Cancela em {{seconds}}s",
        "accepted": "Comando aceito",
        "cancelled": "Digitação do PIN cancelada",
        "expired": "Tempo esgotado para digitar o PIN",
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
        "sosControlGeneric": "Ação disponível - digite o PIN de controle",
        "sosControlAcknowledge": "SOS ativo - digite o PIN de controle SOS para reconhecer",
        "sosControlClear": "SOS ativo - digite o PIN de controle SOS para encerrar",
        "sosControlAcknowledgeThenClear": "SOS ativo - digite o PIN de controle SOS para reconhecer. Digite de novo para encerrar."
      },
      "unavailable": {
        "stateUnavailable": "Estado indisponível",
        "reconnecting": "Reconectando...",
        "lastKnown": "Último conhecido",
        "reconnectingLastKnown": "Reconectando... mostrando o último estado conhecido.",
        "commandNotSent": "Não foi possível enviar o comando. O Home Assistant está reconectando."
      },
      "sos": {
        "title": "Incidente de SOS ativo",
        "duressTitle": "Incidente de emergência ativo",
        "active": "Ativo",
        "acknowledged": "Reconhecido",
        "activeFor": "ativo há {{time}}",
        "source": "Origem: {{source}}",
        "acknowledge": "Reconhecer",
        "acknowledgeWithPin": "Reconhecer com PIN",
        "clear": "Encerrar",
        "clearWithPin": "Encerrar com PIN",
        "acknowledgeCommand": "Reconhecer incidente de SOS",
        "clearCommand": "Encerrar incidente de SOS",
        "noActiveIncident": "Nenhum incidente de SOS ativo",
        "button": "SOS",
        "buttonAria": "Mantenha pressionado para iniciar a emergência SOS",
        "buttonHold": "Segure {{seconds}}s",
        "behaviors": {
          "silent_duress": "Coação silenciosa",
          "silent_disarm": "Coação silenciosa",
          "loud_panic": "Pânico sonoro",
          "incident_only": "Somente incidente",
          "trigger_alarm": "Disparar o alarme",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Ainda abertos",
        "consequenceBypass": "Se ainda estiverem abertos quando o alarme armar, serão ignorados até fechar.",
        "consequenceViolation": "Se ainda estiverem abertos quando o alarme armar, vão disparar o alarme.",
        "armAnyway": "Armar assim mesmo",
        "cancel": "Cancelar",
        "cancelled": "Operação de armar cancelada.",
        "armingWithOpen": "Armando. Ainda abertos: {{sensors}}",
        "bypassed": "Ignorados até fechar: {{sensors}}",
        "verificationFailed": "Não foi possível verificar as portas e janelas.",
        "unavailableSensor": "{{name}} (indisponível)"
      }
    },
    "alarmCard": {
      "title": "Cartão de alarme",
      "description": "Registre o recurso do cartão RUBISE, copie modelos de painel e gerencie os padrões alternativos para cartões com configuração mínima.",
      "sections": {
        "appearance": {
          "title": "Aparência alternativa do cartão",
          "description": "Controle como o cartão de alarme personalizado do RUBISE aparece nos painéis."
        },
        "content": {
          "title": "Conteúdo alternativo do painel",
          "description": "Escolha quanta informação dos sensores aparece no cartão."
        },
        "keypad": {
          "title": "Teclado e PIN alternativos",
          "description": "Configure como o cartão pede e exibe a digitação do PIN."
        },
        "setup": {
          "title": "Cartão inteligente",
          "description": "Registre o recurso do cartão personalizado e consulte as orientações de configuração manual."
        },
        "manual": {
          "title": "Configuração manual",
          "description": "Copie a URL do recurso ou o YAML do cartão se preferir configurar o cartão você mesmo."
        }
      },
      "setupGuidance": {
        "title": "Orientações de configuração",
        "description": "Registre o recurso, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE no editor de cartões do painel.",
        "perCard": "Cada cartão do painel pode ter o próprio layout, tamanho, tema, comportamento do teclado e exibição de sensores.",
        "globalFallback": "As configurações globais são apenas padrões alternativos. As configurações de cada cartão têm prioridade."
      },
      "templates": {
        "title": "Modelos de cartão",
        "description": "Copie uma configuração YAML inicial para diferentes tipos de painel.",
        "standard": "Cartão de painel padrão",
        "mobile": "Cartão compacto para celular",
        "wall": "Cartão para tablet / painel de parede",
        "monitor": "Cartão de monitor de sensores",
        "compatibility": "Cartão de compatibilidade",
        "copy": "Copiar YAML",
        "copied": "Copiado"
      },
      "everyday": {
        "description": "Padrões para todos os cartões RUBISE. Um cartão pode substituí-los no editor do painel."
      },
      "globalFallback": {
        "title": "Padrões alternativos globais",
        "description": "Usados somente quando um cartão RUBISE individual não define as próprias configurações. Configure cada cartão no editor do painel para ter layouts por dispositivo.",
        "advanced": "Padrões alternativos avançados"
      },
      "smartSetup": {
        "title": "Cartão RUBISE Home Alarm inteligente",
        "description": "Registre o recurso do cartão personalizado do RUBISE e depois reinicie ou recarregue o Home Assistant antes de adicionar o cartão ao seu painel.",
        "resource": {
          "title": "Recurso do cartão",
          "register": "Registrar o recurso do Cartão inteligente",
          "check": "Verificar recurso",
          "installed": "Instalado",
          "missing": "Ausente",
          "reloadRequired": "Registrado",
          "manualRequired": "Configuração manual necessária",
          "unknown": "Desconhecido",
          "registered": "Registrado",
          "refreshNotice": "Recurso registrado. Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor de painel.",
          "reloadNotice": "Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor de painel.",
          "refreshHelp": "Se o cartão não aparecer no seletor de cartões, reinicie ou recarregue o Home Assistant e abra o editor de painel novamente.",
          "refreshButton": "Recarregar o Home Assistant",
          "refreshConfirm": "Recarregar o Home Assistant agora? Edições não salvas do painel podem ser perdidas."
        },
        "suggestions": {
          "title": "Sugestões de configuração",
          "expert": {
            "title": "Avançado",
            "description": "Registre o recurso do cartão e depois adicione o cartão manualmente a qualquer painel."
          },
          "recommended": {
            "title": "Recomendado",
            "description": "Use o cartão inteligente do RUBISE como seu cartão de alarme principal. Adicione-o manualmente à Visão geral depois de registrar o recurso. Se quiser só um cartão visível, você mesmo pode remover ou ocultar o cartão de alarme padrão do Home Assistant."
          },
          "compatibility": {
            "title": "Compatibilidade",
            "description": "Use os dois cartões. Mantenha visível o cartão de alarme padrão do Home Assistant e adicione o cartão inteligente do RUBISE ao lado."
          }
        },
        "manual": {
          "title": "Configuração manual do cartão",
          "subtitle": "URL do recurso e exemplo de YAML para configuração avançada/manual.",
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
        "description": "Registre o recurso do cartão RUBISE, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE no editor de cartões do painel.",
        "guidance": "Cada cartão do painel pode ter o próprio layout, tamanho, tema, comportamento do teclado e exibição de sensores. As configurações de cada cartão têm prioridade."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Aviso",
      "critical": "Crítico",
      "emergency": "Emergência"
    },
    "sos": {
      "title": "SOS / Coação",
      "description": "Configure coação silenciosa, ações de pânico, origens exclusivas de emergência, notificações de incidentes e eventos externos de automação de SOS.",
      "status": {
        "disabled": "Desativado",
        "ready": "Pronto",
        "active": "Incidente ativo",
        "acknowledged": "Reconhecido"
      },
      "profiles": {
        "duress": "Coação",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Coação silenciosa",
        "loudPanic": "Pânico sonoro",
        "incidentOnly": "Somente incidente",
        "triggerAlarm": "Disparar o alarme",
        "silentDuressDescription": "Mantém calmas as superfícies normais do alarme enquanto cria um incidente de emergência oculto e notifica destinos de confiança.",
        "loudPanicDescription": "Cria um incidente de emergência visível e envia notificações de emergência. Pode ser combinado com sirenes ou ações de emergência.",
        "incidentOnlyDescription": "Cria e notifica um incidente de SOS/Coação sem alterar o estado do alarme.",
        "triggerAlarmDescription": "Cria um incidente de SOS/Coação e dispara o alarme pelo fluxo normal do alarme.",
        "silent_duress": {
          "label": "Coação silenciosa",
          "description": "Mantém calmas as superfícies normais do alarme enquanto cria um incidente de emergência oculto e notifica destinos de confiança."
        },
        "loud_panic": {
          "label": "Pânico sonoro",
          "description": "Cria um incidente de emergência visível e envia notificações de emergência. Pode ser combinado com sirenes ou ações de emergência."
        },
        "incident_only": {
          "label": "Somente incidente",
          "description": "Cria e notifica um incidente de SOS/Coação sem alterar o estado do alarme."
        },
        "trigger_alarm": {
          "label": "Disparar o alarme",
          "description": "Cria um incidente de SOS/Coação e dispara o alarme pelo fluxo normal do alarme."
        }
      },
      "behavior": {
        "title": "Comportamento",
        "guideTitle": "Guia de comportamento"
      },
      "fields": {
        "clearAtPanelHelp": "Um PIN de coação ou de SOS inicia um incidente, e um PIN normal digitado em um painel físico o encerra, seja qual for esta configuração.",
        "enabled": "Ativar SOS / Coação",
        "enabledHelp": "Permite que PINs de emergência, origens configuradas, gestos do cartão e painéis de hardware criem incidentes de SOS / Coação.",
        "defaultDuressBehavior": "Comportamento padrão da Coação",
        "defaultDuressBehaviorHelp": "A coação silenciosa mantém calmas as superfícies normais do alarme enquanto notifica destinos de confiança.",
        "defaultSosBehavior": "Comportamento padrão do SOS",
        "defaultSosBehaviorHelp": "O pânico sonoro serve para sinais explícitos de emergência e pode ser configurado para disparar o alarme.",
        "blockAudibleDuringDuress": "Manter as automações silenciosas durante a coação",
        "blockAudibleDuringDuressHelp": "Enquanto um incidente de coação está ativo, as automações pulam as etapas que emitem som, como sirenes, alto-falantes e mensagens faladas. Luzes, webhooks e notificações continuam funcionando. Se você desativar isto, uma automação poderá soar uma sirene e revelar que alguém pediu ajuda.",
        "unknownSoundTitle": "O RUBISE não consegue saber se estas etapas emitem som",
        "unknownSoundBody": "Estas etapas de automação continuam rodando durante a coação. Se alguma acionar uma sirene ou um alto-falante, poderá revelar que alguém pediu ajuda. Verifique cada uma e remova as etapas que emitem som.",
        "unknownSoundMore": "E mais {{count}}.",
        "unknownSoundMore_one": "E mais {{count}}.",
        "includeDuressDetailsInEvents": "Incluir detalhes da coação nos eventos",
        "includeDuressDetailsInEventsHelp": "Desativado por padrão, para que os eventos do Home Assistant, o MQTT e os nós ESPHome mostrem um incidente de coação como um SOS silencioso comum. Ative somente para monitoramento privado: qualquer coisa inscrita nos eventos do Home Assistant ou no MQTT poderia então ver que a coação foi usada. As reações de “SOS encerrado” nunca rodam para um incidente de coação, mesmo com isto ativado."
      },
      "incident": {
        "title": "Estado do incidente atual",
        "none": "Nenhum incidente de SOS ativo.",
        "activeTitle": "Incidente de emergência ativo",
        "acknowledgedTitle": "Incidente de emergência reconhecido",
        "started": "Iniciado {{time}}",
        "source": "Origem: {{source}}",
        "clearHelp": "Encerrar interrompe as notificações repetidas e registra quem resolveu a emergência.",
        "acknowledgedBy": "Reconhecido por {{actor}} às {{time}}",
        "acknowledgeHelp": "O reconhecimento registra que um administrador viu o incidente. O incidente continua ativo até ser encerrado.",
        "acknowledgeDialogHelp": "Digite um PIN de administrador ou o PIN de controle de incidentes SOS ativado para reconhecer este incidente.",
        "acknowledgeAdminPinHelp": "Digite um PIN de administrador ou um PIN de controle de incidentes SOS válido que possa reconhecer incidentes.",
        "clearAdminPinHelp": "Digite um PIN de administrador ou um PIN de controle de incidentes SOS válido que possa encerrar incidentes."
      },
      "pins": {
        "title": "Configurações de PIN",
        "duressTitle": "PIN de coação",
        "duressDescription": "Use quando alguém for forçado a desarmar o alarme. O sistema pode parecer desarmar normalmente enquanto contatos de confiança são notificados em silêncio e um incidente de Coação é registrado.",
        "sosTitle": "PIN de SOS",
        "sosDescription": "Use para ativação explícita de pânico ou de emergência. Pode criar um pânico sonoro, disparar o alarme ou criar uma emergência somente de incidente, conforme o comportamento selecionado.",
        "defaultWarning": "Os PINs de emergência padrão são fáceis de adivinhar. Altere o PIN de Coação, o PIN de SOS e o PIN de controle de incidentes SOS antes de confiar no modo SOS / Coação, ou marque “Entendo” para permitir os PINs padrão em testes.",
        "newDuressPin": "Novo PIN de Coação",
        "newSosPin": "Novo PIN de SOS",
        "duressDefaultPin": "PIN de Coação padrão: {{pin}}",
        "sosDefaultPin": "PIN de SOS padrão: {{pin}}",
        "defaultPinHelp": "Altere este PIN antes de confiar no modo de emergência. Os PINs de emergência padrão devem ser alterados ou confirmados explicitamente antes de ativar.",
        "confirmDefaultPin": "Entendo e permito os PINs de emergência padrão",
        "incidentControlSection": "Controle de incidentes",
        "incidentControlTitle": "PIN de controle de incidentes SOS",
        "incidentControlDescription": "PIN opcional usado para reconhecer ou encerrar um incidente de SOS/Coação ativo pelo teclado normal do alarme. Este PIN não dispara o SOS. Ele só funciona enquanto um incidente de SOS/Coação estiver ativo.",
        "incidentControlDefaultPin": "PIN de controle de incidentes SOS padrão: {{pin}}",
        "incidentControlMode": "Quando este PIN é digitado",
        "incidentControlModeHelp": "Escolha o que este PIN faz enquanto um incidente de SOS/Coação estiver ativo.",
        "incidentControlModeHelpAcknowledgeThenClear": "A primeira digitação válida reconhece o incidente ativo e pausa os lembretes. Uma segunda digitação válida o encerra.",
        "incidentControlModes": {
          "disabled": "Não fazer nada / Desativado",
          "acknowledge": "Reconhecer o incidente",
          "clear": "Encerrar o incidente",
          "acknowledgeThenClear": "Reconhecer primeiro, encerrar na segunda digitação"
        },
        "newIncidentControlPin": "Novo PIN de controle de incidentes SOS",
        "adminPinDialogHelp": "Digite um PIN de administrador existente para autorizar esta alteração do PIN de emergência.",
        "defaultPinChanged": "O PIN padrão foi alterado.",
        "offWarning": "SOS / Coação está desativado, então estes PINs ainda não fazem nada."
      },
      "notifications": {
        "title": "Notificações e escalonamento",
        "severity": "Gravidade",
        "severityHelp": "Controla como as notificações de SOS/Coação são enviadas pelo mecanismo de notificações existente, incluindo as regras de som, vibração e volume forçado de cada dispositivo.",
        "repeatUntil": "Repetir notificações",
        "repeatUntilHelp": "Controla quando os lembretes de emergência param.",
        "repeatInterval": "Intervalo de repetição (segundos)",
        "repeatIntervalHelp": "Mínimo de 30 segundos. O padrão é 300 segundos.",
        "groupsHelp": "Grupos de notificação que recebem os incidentes de SOS / Coação.",
        "devicesHelp": "Dispositivos de notificação diretos que recebem os incidentes de SOS / Coação.",
        "volumeOverrideTitle": "Volume forçado",
        "volumeOverrideHint": "O volume forçado é controlado por dispositivo em Notificações > Dispositivos.",
        "openDevices": "Abrir os dispositivos de notificação",
        "peopleLabel": "Pessoas a avisar",
        "peopleHelp": "Cada pessoa é avisada em todos os celulares atribuídos a ela. Um celular com os dois aplicativos é avisado uma só vez, pelo aplicativo RUBISE.",
        "personNoPhone": "Nenhum celular atribuído. Atribua um em Usuários.",
        "noPeople": "Ainda não há usuários ativados. Adicione pessoas em Usuários.",
        "moreTargets": "Mais destinos",
        "moreTargetsCount": "Mais destinos ({{count}} escolhidos)",
        "moreTargetsCount_one": "Mais destinos ({{count}} escolhido)",
        "moreTargetsHelp": "Grupos de notificação e celulares individuais, para instalações que não funcionam por pessoa.",
        "volumeOverrideCompanionHint": "Vale apenas para celulares com o aplicativo Companion, definido por dispositivo em Notificações > Dispositivos. Celulares com o aplicativo RUBISE usam o som de alarme definido no aplicativo."
      },
      "repeat": {
        "never": "Não repetir",
        "acknowledged": "Até ser reconhecido",
        "cleared": "Até ser encerrado"
      },
      "sources": {
        "title": "Origens de emergência",
        "description": "Sensores dedicados e entradas de hardware podem criar incidentes de SOS / Coação sem se tornarem controles normais do alarme.",
        "addTitle": "Adicionar origem de emergência",
        "editTitle": "Editar origem de emergência",
        "profile": "Perfil",
        "behavior": "Comportamento",
        "participation": "Participação no alarme",
        "emergencyOnly": "Origem somente de emergência",
        "alsoAlarmSensor": "Também é sensor de alarme",
        "emergencyOnlyHelp": "As origens somente de emergência são movidas para uma zona de SOS oculta que não dispara. Use também-sensor-de-alarme apenas se esta mesma entrada deve participar dos modos normais do alarme."
      },
      "actions": {
        "acknowledge": "Reconhecer",
        "clearIncident": "Encerrar incidente",
        "setDuressPin": "Definir PIN de Coação",
        "setSosPin": "Definir PIN de SOS",
        "addSource": "Adicionar origem",
        "testDuress": "Testar incidente de Coação",
        "testSos": "Testar incidente de SOS",
        "setIncidentControlPin": "Definir PIN de controle SOS"
      },
      "recent": {
        "title": "Incidentes recentes",
        "empty": "Nenhum incidente recente para mostrar.",
        "description": "Atividade recente de SOS/Coação exibida para revisão rápida. Os registros de auditoria são mantidos mesmo quando esta lista é limpa.",
        "displayWindow": "Janela de exibição dos incidentes recentes",
        "displayWindowHelp": "Controla por quanto tempo os incidentes encerrados continuam visíveis nesta lista. Não exclui os registros de auditoria.",
        "displayWindow7": "7 dias",
        "displayWindow14": "14 dias",
        "displayWindow30": "30 dias",
        "displayWindowAll": "Todos",
        "clear": "Limpar incidentes recentes",
        "clearConfirmTitle": "Limpar os incidentes recentes?",
        "clearConfirmBody": "Isto apenas oculta os incidentes encerrados da lista recente de SOS / Coação. Os registros de auditoria e o histórico do alarme são mantidos.",
        "emptyAfterClear": "Os incidentes encerrados continuam retidos no histórico de auditoria."
      },
      "audit": {
        "sos_triggered": "Incidente criado",
        "sos_cleared": "Incidente encerrado",
        "sos_acknowledged": "Incidente reconhecido",
        "sos_pin_changed": "PIN de SOS alterado",
        "duress_pin_changed": "PIN de coação alterado",
        "sos_clear_policy_changed": "Política de encerramento alterada",
        "ack_clear_pin_changed": "PIN de controle de incidentes SOS alterado",
        "sos_acknowledged_by_incident_control_pin": "Incidente reconhecido com o PIN de controle de incidentes SOS",
        "sos_cleared_by_incident_control_pin": "Incidente encerrado com o PIN de controle de incidentes SOS",
        "sos_incident_control_pin_rejected": "PIN de controle de incidentes SOS rejeitado",
        "sos_notification_action_rejected": "Ação da notificação de SOS rejeitada",
        "sos_audible_action_blocked": "Etapa de automação mantida em silêncio durante a coação"
      },
      "errors": {
        "pinMin6": "O PIN de emergência deve ter pelo menos 6 dígitos",
        "pickSource": "Escolha primeiro uma origem de emergência gerenciada",
        "confirmDefaultDuressPin": "Altere o PIN de Coação ou marque “Entendo” antes de ativar o PIN de Coação.",
        "confirmDefaultSosPin": "Altere o PIN de SOS ou marque “Entendo” antes de ativar o PIN de SOS.",
        "confirmDefaultIncidentControlPin": "Altere o PIN de controle de incidentes SOS ou marque “Entendo” antes de ativá-lo."
      },
      "haEvents": {
        "title": "Eventos do Home Assistant",
        "description": "Os incidentes de SOS/Coação também emitem eventos do Home Assistant, para que usuários avançados criem automações fora do RUBISE Home Alarm.",
        "expand": "Mostrar nomes dos eventos"
      },
      "incidents": {
        "duressCreated": "Incidente de coação criado",
        "sosCreated": "Incidente de SOS criado",
        "cleared": "Incidente de SOS encerrado",
        "acknowledged": "Incidente de SOS reconhecido",
        "event": "Evento de SOS / Coação",
        "testIncident": "Incidente de teste",
        "sourceLine": "Origem: {{source}}",
        "actorLine": "Origem: {{source}} · Por: {{actor}}",
        "statusCreated": "Ativo",
        "statusAcknowledged": "Reconhecido",
        "statusCleared": "Encerrado",
        "acknowledgeAdminPinHelp": "Digite um PIN de administrador ou um PIN de controle de incidentes SOS válido que possa reconhecer incidentes.",
        "clearAdminPinHelp": "Digite um PIN de administrador ou um PIN de controle de incidentes SOS válido que possa encerrar incidentes.",
        "statusHeldBack": "Mantido em silêncio"
      },
      "readiness": {
        "title": "Prontidão para emergências",
        "description": "Use esta lista antes de confiar no SOS / Coação em uma emergência real. Ela é apenas um guia; o back-end continua aplicando todas as regras de segurança.",
        "readyBadge": "Pronto",
        "summaryReady": "As configurações principais de SOS / Coação parecem prontas.",
        "summaryWarnings": "{{count}} itens podem precisar de revisão antes de você depender disto.",
        "summaryWarnings_one": "{{count}} item pode precisar de revisão antes de você depender disto.",
        "privacyTitle": "Privacidade da coação silenciosa",
        "privacyDesc": "A coação silenciosa mantém calmas as superfícies normais do alarme. A interface de administração/configuração ainda pode mostrar os incidentes para segurança e revisão de auditoria.",
        "systemEnabledTitle": "SOS / Coação ativado",
        "systemEnabledDesc": "PINs de emergência, origens, gestos e intenções do painel podem criar incidentes.",
        "systemDisabledTitle": "SOS / Coação desativado",
        "systemDisabledDesc": "Os sinais de emergência não criarão incidentes de SOS / Coação até que o recurso seja ativado.",
        "duressReadyTitle": "PIN de coação pronto",
        "duressReadyDesc": "O PIN de coação está ativado e não usa o PIN de emergência padrão.",
        "duressDefaultTitle": "O PIN de coação ainda é o padrão",
        "duressDefaultDesc": "Altere o PIN de coação ou confirme explicitamente o padrão antes de ativá-lo para uso real.",
        "duressDisabledTitle": "PIN de coação desativado",
        "duressDisabledDesc": "A coação por PIN em desarme forçado está desligada. Outras origens de emergência ainda podem ser usadas se ativadas.",
        "sosReadyTitle": "PIN de SOS pronto",
        "sosReadyDesc": "O PIN de SOS está ativado e não usa o PIN de emergência padrão.",
        "sosDefaultTitle": "O PIN de SOS ainda é o padrão",
        "sosDefaultDesc": "Altere o PIN de SOS ou confirme explicitamente o padrão antes de ativá-lo para uso real.",
        "sosDisabledTitle": "PIN de SOS desativado",
        "sosDisabledDesc": "A ativação explícita de emergência pelo PIN de SOS está desligada. Outras origens de emergência ainda podem ser usadas se ativadas.",
        "notificationsReadyTitle": "Notificações disponíveis",
        "notificationsReadyDesc": "O SOS / Coação pode usar o mecanismo de notificações existente e as regras de envio dos dispositivos.",
        "notificationsDisabledTitle": "Notificações desativadas",
        "notificationsDisabledDesc": "Os incidentes de emergência ainda podem ser registrados, mas as notificações podem não chegar a ninguém.",
        "targetsReadyTitle": "Destinos de notificação selecionados",
        "targetsReadyDesc": "Os grupos ou dispositivos configurados receberão as notificações de SOS / Coação.",
        "targetsMissingTitle": "Nenhum destino de SOS / Coação selecionado",
        "targetsMissingDesc": "Escolha pelo menos um grupo ou dispositivo de notificação para que os contatos de confiança sejam alertados.",
        "testReadyTitle": "Teste enviado recentemente",
        "testReadyDesc": "Existe no registro de auditoria um teste de SOS / Coação feito pelo painel de configuração.",
        "testMissingTitle": "Nenhum teste recente encontrado",
        "testMissingDesc": "Envie um incidente de teste depois de configurar os destinos e o comportamento de envio dos dispositivos.",
        "repeatReadyTitle": "Lembretes repetidos ativados",
        "repeatReadyDesc": "Os incidentes ativos se repetirão até a condição de parada configurada.",
        "repeatOffTitle": "Lembretes repetidos desativados",
        "repeatOffDesc": "As notificações de emergência são enviadas uma vez, a menos que ocorra outra ação no incidente.",
        "clearProtectedTitle": "Encerrar exige PIN de administrador",
        "clearProtectedDesc": "Encerrar um incidente ativo exige a confirmação do administrador.",
        "clearUnprotectedTitle": "Encerrar não exige PIN de administrador",
        "clearUnprotectedDesc": "Os incidentes podem ser encerrados por este painel sem digitar um PIN de administrador.",
        "sourcesReadyTitle": "Origens de emergência configuradas",
        "sourcesReadyDesc": "Pelo menos um sensor ou origem de hardware dedicado pode criar incidentes.",
        "sourcesMissingTitle": "Nenhuma origem de emergência configurada",
        "sourcesMissingDesc": "Tudo bem se você usa apenas PINs de emergência ou gestos do cartão.",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} itens",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarningOne": "1 item pode precisar de revisão antes de você depender disto."
      },
      "testing": {
        "title": "Testes e prévia do envio",
        "summary": "Veja quem será notificado e envie incidentes de teste deliberados.",
        "description": "Use isto antes de confiar no SOS / Coação. Os testes criam entradas de auditoria, mas são marcados como testes do painel de configuração.",
        "severity": "Gravidade",
        "targets": "Vai notificar",
        "repeat": "Política de repetição",
        "lastTest": "Último teste",
        "noLastTest": "Nenhum incidente de teste enviado ainda",
        "lastTestBadge": "Testado",
        "noTestBadge": "Não testado",
        "noTargets": "Nenhum destino selecionado",
        "moreTargets": "+ {{count}} mais",
        "moreTargets_one": "+ {{count}} mais",
        "deliveryTitle": "Comportamento de envio dos dispositivos",
        "deliveryDesc": "O SOS / Coação usa o mecanismo de notificações existente, incluindo as configurações de som, vibração, idioma e volume forçado de cada dispositivo.",
        "confirm": "Isto envia notificações reais a todos que recebem incidentes de SOS / Coação e cria um incidente de teste. Encerre-o quando terminar.",
        "send": "Enviar teste"
      },
      "escalation": {
        "summary": "O escalonamento do SOS / Coação é configurado em Notificações. Ele só é executado se um incidente continuar ativo após o atraso de escalonamento.",
        "openSettings": "Abrir configurações de escalonamento"
      },
      "acknowledgement": {
        "title": "Comportamento do reconhecimento",
        "description": "O reconhecimento confirma que o incidente foi visto. Ele não encerra a emergência por si só.",
        "stopReminders": "O reconhecimento interrompe os lembretes repetidos",
        "stopRemindersHelp": "Ativado por padrão. O incidente continua ativo, mas as notificações de lembrete param após o reconhecimento.",
        "stopEscalation": "O reconhecimento interrompe o escalonamento",
        "stopEscalationHelp": "Desativado por padrão. Deixe o escalonamento ativo, a menos que seu fluxo trate o reconhecimento como suficiente para interrompê-lo.",
        "sendConfirmation": "Enviar confirmação do reconhecimento",
        "sendConfirmationHelp": "Envia uma confirmação do resultado ao dispositivo que reconheceu o incidente quando as confirmações acionáveis estão ativadas.",
        "requirePin": "Exigir PIN para reconhecer",
        "requirePinHelp": "Quando ativado, reconhecer por este painel exige um PIN de administrador ou o PIN de controle de incidentes SOS ativado."
      },
      "recipients": {
        "title": "Quem é avisado",
        "noOneElse": "Ninguém mais seria avisado. Adicione outro celular ou outra pessoa.",
        "noOneElseHelp": "Você ainda pode salvar. Uma casa com uma só pessoa pode contar com sirenes ou automações.",
        "affected": "Afeta: {{ways}}",
        "checking": "Verificando quem seria avisado...",
        "unavailable": "Não foi possível verificar quem seria avisado.",
        "unavailableHelp": "Isto não confirma que alguém seria avisado.",
        "nobodyElse": "Ninguém mais",
        "viaEscalation": "{{name}} (depois, se não for encerrado)",
        "noWays": "Ainda não há nenhuma forma de iniciar o SOS ativada.",
        "phoneWay": "Botão SOS em {{name}}",
        "pill": "Ver quem é avisado",
        "personNoPhone": "{{name}} não tem nenhum celular que possa receber alertas.",
        "personDisabled": "{{name}} está desativado ou não existe mais."
      },
      "guide": {
        "howItEnds": "Para encerrar um incidente, digite um PIN normal em um painel de parede ou teclado, mesmo que o alarme já mostre Desarmado.",
        "open": "Configuração guiada",
        "stepOf": "Etapa {{step}} de {{total}}: {{title}}",
        "stepStart": "Como começa",
        "stepAction": "O que faz",
        "stepWho": "Quem é avisado",
        "stepTest": "Teste seguro",
        "testHelp": "Isto envia um aviso de teste a estes celulares. Sem sirene, sem alarme e sem incidente.",
        "testSend": "Enviar teste",
        "checkReceipts": "Verificar confirmações",
        "sent": "Enviado",
        "received": "Recebido",
        "unknown": "Não confirmado",
        "failed": "Não recebido",
        "cooldown": "Aguarde alguns segundos e tente de novo.",
        "testFailed": "Não foi possível enviar o teste."
      }
    },
    "setupWizard": {
      "title": "Configuração guiada do alarme",
      "description": "Configure usuários, zonas, modos, destinos de notificação, celulares do RUBISE App, SOS, Dispositivos/câmeras e um mapa de sensores — com as abas completas a um clique de distância.",
      "loading": "Carregando o estado da configuração...",
      "exit": "Fechar",
      "back": "Voltar",
      "next": "Avançar",
      "skip": "Pular por enquanto",
      "finish": "Concluir a revisão da configuração",
      "notCompleted": "O assistente de configuração ainda não foi concluído.",
      "lastCompleted": "Última conclusão: {{time}}",
      "stepProgress": "Etapa {{current}} de {{total}}",
      "testResult": "{{status}} às {{time}}",
      "overviewPrompt": {
        "title": "Concluir a configuração guiada do alarme",
        "description": "Um assistente curto verifica usuários, zonas, modos de armar, notificações, celulares do RUBISE App, SOS / Coação, histórico, Dispositivos/câmeras e como os sensores são adicionados.",
        "start": "Iniciar a configuração guiada",
        "dismiss": "Dispensar"
      },
      "status": {
        "ready": "Pronto",
        "warning": "Requer revisão",
        "missing": "Faltando",
        "optional": "Opcional",
        "skipped": "Ignorada"
      },
      "overall": {
        "ready": {
          "title": "A configuração parece pronta",
          "description": "As verificações obrigatórias da configuração do alarme passaram. Os itens opcionais ainda podem ser refinados depois."
        },
        "warning": {
          "title": "A configuração é utilizável, com itens a revisar",
          "description": "Nenhum item obrigatório da configuração está faltando, mas uma ou mais áreas devem ser testadas ou revisadas antes de você confiar no sistema."
        },
        "missing": {
          "title": "A configuração ainda precisa de itens obrigatórios",
          "description": "Conclua os itens que faltam antes de confiar no RUBISE Home Alarm para proteção."
        }
      },
      "steps": {
        "users": {
          "short": "Usuários",
          "title": "Usuários e PINs",
          "description": "Garanta que pelo menos um administrador ativado possa gerenciar e recuperar o alarme.",
          "helper": "Crie um usuário administrador com um PIN ou uma credencial compatível. Os valores de PIN são gravados pelas mesmas APIs seguras de usuários da aba Usuários."
        },
        "zones": {
          "short": "Zonas",
          "title": "Zonas do alarme",
          "description": "Crie as áreas normais do alarme às quais os sensores pertencem.",
          "helper": "Use as zonas para a cobertura real do alarme. As áreas somente de alerta e somente de SOS ficam separadas do disparo normal do alarme."
        },
        "sensors": {
          "short": "Sensores",
          "title": "Sensores",
          "description": "Revise os sensores gerenciados e atribua os sensores ativados às zonas normais do alarme.",
          "helper": "Os sensores são configurados na aba Sensores completa, para que o pareamento, os vínculos e as filas de revisão continuem visíveis."
        },
        "modes": {
          "short": "Modos",
          "title": "Modos de armar",
          "description": "Confirme que Armar (em casa) ou Armar (ausente) protege pelo menos uma zona normal.",
          "helper": "Revise quais zonas participam de cada modo de armar. O assistente só verifica a prontidão; ele não arma o alarme."
        },
        "notifications": {
          "short": "Destinos",
          "title": "Destinos de notificação",
          "description": "Configure pelo menos um dispositivo ou grupo de notificação ativado (serviços notify do Home Assistant, HTML5 ou outros destinos).",
          "helper": "Use esta etapa para serviços notify genéricos e grupos. Os celulares do RUBISE App são configurados na próxima etapa, em Dispositivos."
        },
        "notification_test": {
          "short": "Teste",
          "title": "Teste de envio de notificação",
          "description": "Envie uma notificação de teste segura para confirmar que o envio funciona.",
          "helper": "Isto envia apenas uma mensagem de teste. Não dispara o alarme, o SOS / Coação, os Alertas de sensores nem as receitas."
        },
        "history_card": {
          "short": "Histórico",
          "title": "Histórico e Cartão de alarme inteligente",
          "description": "Confirme que você tem uma superfície de controle clara para o dia a dia e uma forma de revisar o histórico.",
          "helper": "A Visão geral é um painel de saúde. O Cartão de alarme inteligente é a superfície de controle, e o Histórico é o registro detalhado de eventos."
        },
        "review": {
          "short": "Revisão",
          "title": "Revisão da prontidão",
          "description": "Revise o resumo da configuração e conclua o assistente.",
          "helper": "Concluir o assistente guarda um instantâneo de prontidão para a interface. Isso não altera o estado nem o comportamento do alarme."
        },
        "welcome": {
          "short": "Início",
          "title": "Boas-vindas",
          "description": "Comece pelo essencial e deixe a configuração avançada a um clique de distância.",
          "helper": "Use este assistente para a primeira configuração. Abra as abas completas sempre que precisar de ajustes detalhados."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Coação",
          "description": "Revise os PINs de emergência, a coação silenciosa, o comportamento de pânico e os destinos de notificação.",
          "helper": "SOS / Coação é opcional, mas o comportamento de emergência deve ser definido de propósito antes de alguém depender dele."
        },
        "mobile": {
          "short": "Celulares",
          "title": "RUBISE App / celulares",
          "description": "Registre celulares Companion para que se tornem destinos de notificação e possam liberar ações seguras no celular mais tarde.",
          "helper": "Os celulares se cadastram em Dispositivos → Dispositivos de notificação. Esta etapa não configura o App Check na nuvem."
        },
        "devices": {
          "short": "Dispositivos",
          "title": "Dispositivos e câmeras",
          "description": "Use o hub de Dispositivos para celulares, câmeras, ações do alarme, origens de eventos e ferramentas de ciclo de vida.",
          "helper": "As câmeras cadastradas aqui criam Sensores de câmera gerenciados, que você atribui depois em Sensores ou Zonas."
        },
        "sensors_guide": {
          "short": "Mapa",
          "title": "Como os sensores entram no RUBISE",
          "description": "Os sensores ficam na aba Sensores. O RF Bridge, o Gerenciador MQTT, o Gerenciador ESPHome e as Câmeras alimentam esse registro de formas diferentes.",
          "helper": "Esta etapa explica o mapa. Ela não pareia hardware nem edita registros de sensores."
        }
      },
      "actions": {
        "openUsers": "Abrir Usuários",
        "openZones": "Abrir Zonas",
        "openSensors": "Abrir Sensores",
        "openRfBridge": "Abrir o RF Bridge",
        "openModes": "Abrir Modos",
        "openNotifications": "Abrir Notificações",
        "sendTestNotification": "Enviar notificação de teste",
        "openRecipes": "Abrir Receitas",
        "openAlarmCard": "Abrir o Cartão de alarme",
        "openHistory": "Abrir o Histórico",
        "openOverview": "Abrir a Visão geral",
        "openDevices": "Abrir Dispositivos",
        "saveUser": "Salvar usuário",
        "updateUser": "Atualizar usuário",
        "saveZone": "Salvar zona",
        "saveMode": "Salvar modo",
        "saveNotifyTarget": "Salvar destino",
        "saveNotificationGroup": "Salvar grupo",
        "saveHistoryCard": "Salvar configurações de histórico e cartão",
        "openSos": "Abrir SOS / Coação",
        "saveSos": "Salvar o básico de SOS / Coação",
        "openTab": "Abrir aba",
        "markReviewed": "Marcar como revisado",
        "openMqttManager": "Abrir o Gerenciador MQTT",
        "openEsphomeManager": "Abrir o Gerenciador ESPHome",
        "openMobileDevices": "Abrir Dispositivos (celulares)",
        "openCameras": "Abrir Câmeras",
        "openAlarmActions": "Abrir Ações do alarme"
      },
      "fields": {
        "testTarget": "Destino do teste",
        "severity": "Gravidade do teste",
        "userToEdit": "Usuário a editar",
        "createNewUser": "Criar novo usuário",
        "userName": "Nome do usuário",
        "role": "Função",
        "userEnabled": "Usuário ativado",
        "pin": "PIN",
        "confirmPin": "Confirmar PIN",
        "adminPin": "PIN do administrador",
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
        "chooseHaSensor": "Escolha o sensor do Home Assistant",
        "entityId": "ID da entidade",
        "mqttTopic": "Tópico MQTT",
        "mqttTopicHelper": "Use o tópico de cada sensor que publica o estado deste sensor.",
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
        "notificationLanguage": "Idioma da notificação",
        "targetEnabled": "Destino ativado",
        "groupName": "Nome do grupo",
        "actionType": "Tipo de ação",
        "actionName": "Nome do destino da ação",
        "actionEntityId": "ID da entidade da ação",
        "eventType": "Tipo de evento",
        "eventDataJson": "JSON dos dados do evento",
        "actionTarget": "Destino da ação",
        "testAction": "Testar ação",
        "historyPanel": "Ativar o painel de Histórico",
        "cardResourceUrl": "URL do recurso do Cartão de alarme inteligente",
        "sosEnabled": "Ativar SOS / Coação",
        "defaultDuressBehavior": "Comportamento padrão da Coação",
        "defaultSosBehavior": "Comportamento padrão do SOS"
      },
      "empty": {
        "noNotificationTargets": "Nenhum destino de notificação ativado",
        "noneYet": "Nenhum ainda",
        "noSensors": "Ainda não há sensores gerenciados",
        "noZones": "Ainda não há zonas normais",
        "noActionTargets": "Ainda não há destinos de ação"
      },
      "errors": {
        "loadFailed": "Falha ao carregar o estado da configuração guiada.",
        "saveFailed": "Falha ao salvar o progresso da configuração guiada.",
        "testFailed": "Falha ao enviar o teste da configuração.",
        "nameRequired": "O nome é obrigatório.",
        "pinRequired": "O PIN é obrigatório.",
        "pinMismatch": "Os valores de PIN não conferem.",
        "adminPinRequired": "O PIN do administrador é obrigatório.",
        "userRequired": "Escolha um usuário primeiro.",
        "zoneNameRequired": "O nome da zona é obrigatório.",
        "sensorIdRequired": "O ID do sensor é obrigatório.",
        "sensorIdFormat": "O ID do sensor pode usar letras, números, sublinhados e hifens.",
        "sensorNameRequired": "O nome do sensor é obrigatório.",
        "entityRequired": "O ID da entidade é obrigatório.",
        "topicRequired": "O tópico MQTT é obrigatório.",
        "notifyServiceRequired": "O serviço notify é obrigatório.",
        "groupNameRequired": "O nome do grupo é obrigatório.",
        "eventTypeRequired": "O tipo de evento é obrigatório.",
        "jsonRequired": "Os dados do evento devem ser um JSON válido. Use {} se não precisar de dados.",
        "actionTargetRequired": "Escolha um destino de ação primeiro."
      },
      "metrics": {
        "users": "Usuários",
        "admins": "Admins",
        "admin_credentials": "Credenciais de admin",
        "normal_zones": "Zonas normais",
        "managed": "Gerenciados",
        "enabled": "Ativados",
        "assigned_enabled": "Atribuídos ativados",
        "unassigned_enabled": "Não atribuídos ativados",
        "rf_bridge_paired": "RF pareados",
        "armed_home_sensors": "Sensores de Armar (em casa)",
        "armed_away_sensors": "Sensores de Armar (ausente)",
        "notifications_enabled": "Notificações ativadas",
        "enabled_devices": "Dispositivos ativados",
        "groups": "Grupos",
        "unavailable": "Indisponíveis",
        "ok": "Resultado",
        "target_type": "Tipo de destino",
        "target_id": "Destino",
        "sent_devices": "Dispositivos enviados",
        "tested_at": "Testado em",
        "alarm_reactions": "Reações do alarme",
        "action_targets": "Destinos de ação",
        "last_test": "Último teste",
        "history_enabled": "Histórico ativado",
        "smart_card_ready": "Cartão inteligente pronto",
        "skipped": "Ignorados",
        "execution": "Execução",
        "message": "Mensagem",
        "enabled_modes": "Modos ativados",
        "armed_home_zones": "Zonas de Armar (em casa)",
        "armed_away_zones": "Zonas de Armar (ausente)",
        "sos_enabled": "SOS ativado",
        "duress_pin_enabled": "PIN de coação",
        "sos_pin_enabled": "PIN de SOS",
        "companion_devices": "Celulares Companion",
        "pending_registrations": "Registros pendentes",
        "active_registrations": "Registros ativos",
        "managed_cameras": "Câmeras gerenciadas",
        "cameras": "Câmeras",
        "devices_reviewed": "Dispositivos revisados",
        "enabled_managed": "Sensores ativados"
      },
      "readiness": {
        "ready": "A configuração atual passa nesta verificação.",
        "warning": "Esta área é utilizável, mas deve ser revisada ou testada.",
        "missing": "Esta área obrigatória ainda precisa ser configurada antes de você confiar no alarme.",
        "optional": "Esta etapa é opcional para configurações somente de notificação ou manuais.",
        "skipped": "Você optou por pular esta etapa por enquanto."
      },
      "saved": "Salvo. A Configuração guiada atualizou as verificações de prontidão.",
      "welcome": {
        "title": "Configure o RUBISE Home Alarm sem sair do assistente",
        "description": "Este assistente cria os usuários, zonas, modos e destinos de notificação essenciais, o caminho dos celulares do RUBISE App, a revisão de SOS / Coação, as configurações do histórico, as orientações sobre Dispositivos/câmeras e uma visão geral dos sensores usados pelo restante do painel.",
        "principle": "O assistente grava na mesma configuração das abas normais. Ele guarda separadamente apenas o progresso da configuração."
      },
      "lists": {
        "users": "Usuários",
        "zones": "Zonas",
        "sensors": "Sensores",
        "notificationTargets": "Destinos de notificação",
        "actionTargets": "Destinos de ação",
        "credentials": "Metadados de novo vínculo das credenciais",
        "companionTargets": "Destinos Companion do RUBISE App",
        "cameras": "Câmeras gerenciadas"
      },
      "direct": {
        "users": {
          "title": "Criar ou editar um usuário",
          "enabledHelp": "Os usuários desativados continuam salvos, mas não podem operar o alarme.",
          "adminPinHelp": "Obrigatório quando as configurações protegidas existentes exigem a confirmação do administrador.",
          "firstAdminHelp": "Ainda não existe um administrador do RUBISE, então você pode criar o primeiro administrador sem um PIN de administrador existente. Os perfis de administrador podem alterar todas as configurações e abrir a configuração pelo app. Para o uso diário, atribua um perfil de Usuário."
        },
        "zones": {
          "title": "Criar ou editar uma zona normal do alarme",
          "templates": {
            "entrance": "Entrada",
            "garage": "Garagem",
            "interior": "Interior",
            "outdoor": "Área externa",
            "perimeter": "Perímetro"
          }
        },
        "sensors": {
          "title": "Criar ou editar um sensor gerenciado",
          "enabledHelp": "Os sensores desativados continuam salvos, mas não participam dos modos de armar.",
          "rfHelp": "O pareamento RF é feito na aba RF Bridge para que os detalhes do pareamento não se percam durante a revisão."
        },
        "modes": {
          "title": "Configurar um modo de armar normal",
          "enabledHelp": "Os modos desativados continuam salvos, mas não ficam disponíveis como ações normais de armar.",
          "advancedTitle": "Cobertura do modo",
          "advancedHelp": "Selecione quais zonas este modo protege. Os atrasos de entrada e de saída são em segundos."
        },
        "notifications": {
          "explanation": "Crie um destino ou grupo de notificação ativado para que os eventos do alarme cheguem às pessoas.",
          "enabledHelp": "Desativar as notificações mantém os destinos salvos, mas interrompe o envio normal.",
          "targetTitle": "Adicionar um serviço notify ou destino genérico",
          "targetEnabledHelp": "Os destinos desativados continuam salvos, mas não são usados para o envio.",
          "groupTitle": "Adicionar um grupo de notificação",
          "groupsExisting": "Os grupos existentes estão listados em Notificações > Grupos.",
          "groupsEmpty": "Ainda não há grupos de notificação configurados."
        },
        "actions": {
          "title": "Adicionar um destino de ação seguro",
          "entityHelp": "Use uma entidade controlável do Home Assistant, como light.hall, switch.siren, scene.night ou script.alert."
        },
        "history": {
          "explanation": "Ative o Histórico e garanta que o recurso do Cartão de alarme inteligente esteja disponível para os painéis.",
          "historyHelp": "O Histórico guarda o registro detalhado de eventos usado para revisão e solução de problemas.",
          "cardHelp": "Use a URL do recurso do Cartão de alarme inteligente instalado, a menos que você hospede o cartão em outro lugar."
        },
        "mobile": {
          "explanation": "O RUBISE App se registra em Dispositivos → Dispositivos de notificação. Depois de vinculado, o celular passa a ser um destino de notificação e, mais tarde, pode liberar ações seguras no celular após as verificações de prontidão da configuração.",
          "statusTitle": "Estado do registro dos celulares",
          "empty": "Ainda não há destinos de notificação Companion do RUBISE App vinculados.",
          "pendingHelp": "{{count}} registros pendentes aguardam a configuração do administrador em Dispositivos.",
          "pendingHelp_one": "{{count}} registro pendente aguarda a configuração do administrador em Dispositivos.",
          "helper": "Permita o registro de celular pessoal no usuário, se necessário, e conclua o registro pendente em Dispositivos → Dispositivos de notificação."
        },
        "devices": {
          "explanation": "Dispositivos é o hub de celulares, câmeras, ações do alarme, origens de eventos e ferramentas de ciclo de vida. O cadastro pesado fica nessa aba.",
          "hubTitle": "Hub de Dispositivos",
          "hubBody": "Use Dispositivos de notificação para os celulares do RUBISE App, Câmeras para as origens de detecção, Ações do alarme para sirenes/luzes/scripts e Origens de eventos para entradas personalizadas.",
          "camerasTitle": "Câmeras",
          "camerasBody": "Cadastre câmeras do Home Assistant ou ONVIF, ative os canais de detecção (por exemplo, Pessoa) e depois atribua os Sensores de câmera resultantes em Sensores ou Zonas.",
          "camerasEmpty": "Ainda não há câmeras gerenciadas."
        },
        "sensorsGuide": {
          "title": "Adicione seus sensores",
          "description": "O alarme só reage aos sensores que você adiciona. Escolha de onde vêm os seus.",
          "pathsTitle": "De onde vêm os sensores",
          "assignReminder": "Depois que os sensores existirem, atribua-os às zonas e confirme que Armar (em casa) / Armar (ausente) cobre essas zonas.",
          "paths": {
            "sensors": {
              "title": "Aba Sensores",
              "body": "Adicione sensores binários e outras entidades do Home Assistant, revise os candidatos não gerenciados e edite os detalhes dos sensores gerenciados."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Pareie os sensores RF aqui. Os dispositivos pareados aparecem como sensores RF gerenciados na aba Sensores."
            },
            "mqtt_manager": {
              "title": "Gerenciador MQTT",
              "body": "Ative os vínculos MQTT e a descoberta. Os tópicos vinculados se tornam sensores MQTT gerenciados."
            },
            "esphome_manager": {
              "title": "Gerenciador ESPHome",
              "body": "Crie e gerencie teclados, painéis e leitores de credenciais. Este caminho é mais de hardware/controle do que de sensores de porta/janela."
            },
            "cameras": {
              "title": "Dispositivos → Câmeras",
              "body": "Os canais de detecção das câmeras criam Sensores de câmera gerenciados que podem disparar ou alertar quando atribuídos."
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
        "explanation": "SOS / Coação trata sinais exclusivos de emergência. Coação serve para situações discretas de desarme forçado; SOS serve para fluxos explícitos de pânico ou de pedido de ajuda imediato.",
        "enabledHelp": "Permite que PINs de emergência, origens configuradas, gestos do cartão e painéis de hardware criem incidentes de SOS / Coação.",
        "duressPinHelp": "PIN de Coação padrão: {{pin}}. Use quando alguém estiver forçando você a desarmar; contatos de confiança podem ser notificados em silêncio.",
        "sosPinHelp": "PIN de SOS padrão: {{pin}}. Use para ativação explícita de emergência, pânico sonoro, registro apenas do incidente ou disparo do alarme, conforme o comportamento.",
        "defaultPinWarning": "Os PINs de emergência padrão são fáceis de adivinhar. Altere os dois PINs antes de confiar no modo SOS / Coação, ou permita explicitamente os padrões para testes.",
        "adminPinHelp": "Necessário porque as configurações de SOS / Coação são sensíveis à segurança.",
        "behaviorGuide": "Guia de comportamento",
        "targetsConfigured": "SOS / Coação tem {{groups}} grupo(s) de notificação e {{devices}} dispositivo(s) direto(s) selecionado(s).",
        "inheritsNotificationTargets": "Nenhum destino dedicado de SOS / Coação foi selecionado ainda. Ele ainda pode usar as configurações de envio de notificações existentes; há {{count}} destinos de notificação ativados disponíveis.",
        "inheritsNotificationTargets_one": "Nenhum destino dedicado de SOS / Coação foi selecionado ainda. Ele ainda pode usar as configurações de envio de notificações existentes; há {{count}} destino de notificação ativado disponível.",
        "noNotificationTargets": "Ainda não há destinos de notificação ativados configurados. Adicione um destino de notificação antes de confiar nos alertas de SOS / Coação."
      },
      "review": {
        "coreTitle": "Resumo da configuração principal",
        "optionalTitle": "Áreas avançadas opcionais",
        "optionalDescription": "Estas abas são úteis, mas não são obrigatórias para concluir a primeira configuração. Abra-as quando sua configuração precisar de ajustes mais profundos.",
        "tabGuideTitle": "O que cada aba faz",
        "tabGuideDescription": "Use este mapa rápido quando precisar saber a que lugar pertence uma configuração.",
        "status": {
          "configured": "Configurado",
          "reviewed": "Revisado",
          "notReviewed": "Não revisado",
          "available": "Disponível",
          "disabled": "Desativado"
        },
        "optionalDetails": {
          "configured": "Existe configuração nesta área.",
          "notConfigured": "Nenhuma configuração encontrada ainda; revise somente se precisar deste recurso.",
          "available": "Disponível para configuração posterior.",
          "disabled": "O recurso está desativado ou indisponível."
        },
        "tabs": {
          "overview": {
            "title": "Visão geral",
            "description": "Painel de saúde, resumo de prontidão, itens de atenção, atividade recente e atalhos."
          },
          "users": {
            "title": "Usuários",
            "description": "Pessoas, PINs de administrador, credenciais, bloqueio por PIN e acesso às contas."
          },
          "modes": {
            "title": "Modos",
            "description": "Armar (em casa), Armar (ausente), Noite, Férias, atrasos e participação das zonas."
          },
          "zones": {
            "title": "Zonas",
            "description": "Áreas nomeadas do alarme, como entrada, perímetro, interior, garagem ou área externa."
          },
          "sensors": {
            "title": "Sensores",
            "description": "Registro de sensores de alarme gerenciados. Entidades do HA podem ser adicionadas aqui; RF, MQTT, ESPHome e Câmeras alimentam esta lista."
          },
          "sensor_alerts": {
            "title": "Alertas de sensores",
            "description": "Regras somente de alerta que notificam sem alterar o estado principal do alarme."
          },
          "sos": {
            "title": "SOS / Coação",
            "description": "Coação silenciosa, comportamento de pânico, PINs de emergência, origens, incidentes e testes."
          },
          "notifications": {
            "title": "Notificações",
            "description": "Dispositivos de notificação, grupos, regras, escalonamento, lembretes e modelos de mensagem."
          },
          "recipes": {
            "title": "Receitas",
            "description": "Reações do alarme, ações agendadas, agendamentos de férias e atalhos do agendador do alarme."
          },
          "devices": {
            "title": "Dispositivos",
            "description": "Dispositivos de notificação (celulares do RUBISE App), Câmeras, Sensores de alarme, Ações do alarme, Origens de eventos e ferramentas de ciclo de vida."
          },
          "mqtt_manager": {
            "title": "Gerenciador MQTT",
            "description": "Publicação MQTT opcional, comandos, descoberta e sensores acionados por MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Pareamento RF integrado, reconhecimento de sensores, filas de revisão, diagnóstico e importação/exportação."
          },
          "esphome_manager": {
            "title": "Gerenciador ESPHome",
            "description": "Painéis de alarme ESPHome gerados, intenções de teclado, painéis e estado dos dispositivos."
          },
          "alarm_card": {
            "title": "Cartão de alarme",
            "description": "Configuração do Cartão de alarme inteligente, recursos, comportamento no painel e opções visuais do cartão."
          },
          "system": {
            "title": "Sistema",
            "description": "Configuração global, backup/restauração, registro de auditoria, configuração guiada e ferramentas de manutenção."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Ativado",
        "disabled": "Desativado",
        "passwordSet": "PIN de administrador ou senha de configuração",
        "adminPinOnly": "Somente PIN de administrador"
      },
      "dialog": {
        "title": "Autorizar alteração de configuração",
        "description": "O Bloqueio de configuração está ativado. Digite um PIN de administrador ou a senha do Bloqueio de configuração para aplicar esta alteração.",
        "placeholder": "PIN de administrador ou senha do Bloqueio de configuração",
        "authorize": "Autorizar alteração",
        "invalidSecret": "Esse PIN de administrador ou senha do Bloqueio de configuração não foi aceito.",
        "lockedOut": "As alterações de configuração ficam bloqueadas por {{seconds}} segundos após tentativas malsucedidas."
      },
      "system": {
        "title": "Bloqueio de configuração",
        "heading": "Exigir autorização para cada alteração de configuração",
        "description": "Quando ativado, o painel continua visível, mas cada salvamento, exclusão, aprovação de pareamento, importação, redefinição ou alteração de configuração exige um PIN de administrador ou a senha do Bloqueio de configuração. Isto não desbloqueia uma sessão.",
        "passwordStatus": "Método de autorização",
        "lastAuthorized": "Última alteração autorizada",
        "lockoutUntil": "As alterações de configuração ficam bloqueadas até {{time}} após tentativas de autorização malsucedidas.",
        "noAuthorizer": "Crie um PIN de administrador ativado ou defina uma senha do Bloqueio de configuração antes de ativar.",
        "enable": "Ativar o Bloqueio de configuração",
        "disable": "Desativar o Bloqueio de configuração",
        "setPassword": "Definir senha de configuração",
        "changePassword": "Alterar senha de configuração",
        "adminPin": "PIN de administrador",
        "password": "Senha de configuração",
        "confirmPassword": "Confirmar senha",
        "editor": {
          "enable": "Digite um PIN de administrador. Você também pode definir uma senha do Bloqueio de configuração para alterações futuras.",
          "disable": "Digite um PIN de administrador para desativar o Bloqueio de configuração. A senha de configuração opcional, sozinha, não pode desativá-lo.",
          "change_password": "Digite um PIN de administrador e depois defina uma nova senha do Bloqueio de configuração. Deixe a senha em branco para usar somente o PIN de administrador."
        },
        "errors": {
          "adminPinRequired": "Digite um PIN de administrador.",
          "passwordMismatch": "A confirmação da senha não confere."
        }
      },
      "lockNow": "Bloquear agora",
      "applyMine": "Aplicar o meu",
      "useCurrent": "Usar o atual",
      "editHistory": "Alterações recentes",
      "editingUntil": "Edição desbloqueada até {{time}}",
      "runtimeDegraded": "Salvo; falha ao aplicar na execução.",
      "auditPending": "Alteração confirmada; o registro da atividade está pendente de recuperação. Não repita a operação.",
      "setupCodeUnavailable": "A redefinição já foi confirmada. O código de configuração dela não pode ser exibido de novo; inicie uma nova redefinição se necessário.",
      "saving": "Salvando..."
    },
    "backup": {
      "title": "Backup / Restauração",
      "heading": "Assistente de backup / restauração",
      "description": "Exporte um backup seguro do RUBISE Home Alarm, valide um backup importado, compare-o com este sistema e restaure seções selecionadas de forma deliberada.",
      "safety": {
        "title": "Segurança",
        "summary": "Os segredos são excluídos por padrão. A restauração exige autorização do Bloqueio de configuração quando ele está ativado.",
        "blocked": "Bloqueado: {{blockers}}.",
        "ready": "Pronto: os fluxos do alarme e de segurança estão ociosos."
      },
      "actions": {
        "createBackup": "Criar backup",
        "importBackup": "Importar / comparar backup",
        "download": "Baixar backup",
        "validate": "Validar backup",
        "compare": "Comparar com a configuração atual",
        "previewRestore": "Prévia da restauração",
        "applyRestore": "Aplicar restauração"
      },
      "export": {
        "scope": "Escopo do backup",
        "customSectionsHelp": "Escolha exatamente quais seções de configuração incluir.",
        "name": "Nome do backup",
        "note": "Observação opcional",
        "namePlaceholder": "Antes de uma grande mudança de configuração",
        "notePlaceholder": "Descreva por que este backup foi criado"
      },
      "exportScope": {
        "full": "Backup completo",
        "core": "Configuração principal do alarme",
        "rfBridge": "Somente RF Bridge",
        "notifications": "Notificações",
        "recipes": "Receitas",
        "sosDuress": "SOS / Coação",
        "esphomeManager": "Gerenciador ESPHome",
        "mqtt": "MQTT",
        "ui": "Interface do painel e do cartão",
        "custom": "Seções personalizadas",
        "auditLog": "Registro de auditoria da configuração"
      },
      "exportScopeDescriptions": {
        "full": "Inclui todas as seções de configuração compatíveis, com os segredos sensíveis removidos.",
        "core": "Usuários, metadados de novo vínculo de credenciais, zonas, modos e sensores gerenciados.",
        "rfBridge": "Sensores RF pareados, metadados de pareamento e configurações do RF Bridge.",
        "notifications": "Dispositivos de notificação, grupos, regras, Alertas de sensores e modelos de mensagem.",
        "recipes": "Reações do alarme, agendamentos, destinos de ação e gatilhos de armação inteligente.",
        "sosDuress": "Configurações e origens de SOS / Coação.",
        "esphomeManager": "Configuração do Gerenciador ESPHome e do construtor.",
        "mqtt": "Configuração da ponte MQTT, sem segredos.",
        "ui": "Configurações do Cartão de alarme, do painel de histórico, do idioma, do relógio e da interface de compatibilidade.",
        "custom": "Somente as seções selecionadas abaixo.",
        "auditLog": "Entradas de auditoria de configuração arquivadas. Não são incluídas nos backups normais, a menos que sejam selecionadas."
      },
      "sections": {
        "users": "Usuários",
        "zones": "Zonas",
        "modes": "Modos",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "notificationTemplates": "Modelos de notificação",
        "recipes": "Receitas",
        "smartArmTriggers": "Gatilhos de armação inteligente",
        "sosDuress": "SOS / Coação",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Gerenciador ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Cartão de alarme",
        "history": "Histórico",
        "system": "Sistema",
        "auditLog": "Registro de auditoria da configuração",
        "deviceCapabilities": "Capacidades dos dispositivos",
        "mobileApp": "Metadados do app para celular (é necessário um novo cadastro)",
        "credentials": "Metadados de novo vínculo de credenciais",
        "guidedTest": "Executar teste guiado do alarme",
        "escalation": "Escalonamento",
        "resourceLifecycle": "Ciclo de vida dos recursos (itens removidos e restaurados)"
      },
      "options": {
        "includeHistory": "Incluir registros de atividade/histórico",
        "includeSosIncidents": "Incluir registros de incidentes SOS da interface",
        "includeRfEvidence": "Incluir evidências do RF Bridge e revisões de pareamento",
        "includeHashedCredentials": "Incluir credenciais seguras de PIN de usuário em hash",
        "hashedCredentialsWarning": "Inclua os PINs de usuário em hash somente ao mover entre sistemas em que você confia. PINs em texto simples, senhas do Bloqueio de configuração, tokens e credenciais brutas nunca são exportados.",
        "secretSafety": "Os backups portáteis excluem hashes de PIN, segredos do Bloqueio de configuração, hashes de credenciais, tokens, estado de execução, incidentes e dados de localização. Os metadados das credenciais são restaurados desativados e precisam ser vinculados novamente.",
        "includeAuditLog": "Incluir o Registro de auditoria da configuração",
        "includeRfDetail": "Adiciona as revisões de pareamento e as rajadas de RF retidas.",
        "includeAuditDetail": "Adiciona a seção de auditoria da configuração do administrador, com dados omitidos.",
        "includeSosDetail": "Adiciona os registros de incidentes retidos, depois da filtragem de segredos para portabilidade.",
        "includeHistoryDetail": "Adiciona a atividade retida, os incidentes do alarme, o envio de notificações e o histórico de saída sem coordenadas."
      },
      "import": {
        "file": "Arquivo de backup portátil",
        "fileHelp": "Escolha um arquivo .rubisebackup do RUBISE. O manifesto, as seções, as somas de verificação e os limites de segurança são validados antes da comparação.",
        "pasteJson": "Colar JSON do backup",
        "placeholder": "Cole o JSON do backup aqui..."
      },
      "summary": {
        "valid": "O arquivo de backup é válido",
        "invalid": "O arquivo de backup requer atenção",
        "created": "Criado: {{time}}",
        "warnings": "Avisos",
        "errors": "Erros",
        "counts": {
          "users": "Usuários",
          "zones": "Zonas",
          "managedSensors": "Sensores gerenciados",
          "rfBridgeSensors": "Sensores do RF Bridge",
          "notificationDevices": "Dispositivos de notificação",
          "notificationRules": "Regras de notificação",
          "notificationTemplates": "Modelos de notificação",
          "recipes": "Receitas",
          "sosSources": "Origens de SOS",
          "esphomeDevices": "Dispositivos ESPHome",
          "auditEntries": "Entradas de auditoria",
          "registeredActionTargets": "Destinos de ação registrados"
        }
      },
      "compare": {
        "ready": "Prévia da restauração pronta",
        "blocked": "A prévia da restauração encontrou conflitos que a bloqueiam",
        "description": "Revise as seções alteradas antes de aplicar uma restauração.",
        "diff": "{{added}} adicionados · {{changed}} alterados · {{removed}} removidos",
        "status": {
          "missing": "Ausente",
          "unchanged": "Sem alteração",
          "changed": "Alterado",
          "added": "Adicionado"
        },
        "revisionBound": "Este plano de restauração está vinculado à configuração atual e expira após 15 minutos."
      },
      "restore": {
        "title": "Restaurar backup",
        "description": "Escolha as seções, veja a prévia das alterações e digite RESTORE antes de aplicar. A restauração só atualiza a configuração depois desta confirmação explícita.",
        "sectionsHelp": "Selecione as seções a restaurar. Deixe desmarcadas as seções de risco se você só precisa de parte do backup.",
        "confirmationRequired": "Digite RESTORE antes de aplicar este backup.",
        "mode": {
          "label": "Modo de restauração",
          "selective": "Substituição seletiva",
          "mergeSafe": "Mesclagem segura",
          "fullReplace": "Substituição total"
        },
        "modeDescriptions": {
          "selective": "Substitui somente as seções selecionadas do backup.",
          "mergeSafe": "Adiciona os itens compatíveis que faltam e bloqueia os conflitos conhecidos.",
          "fullReplace": "Substitui as seções selecionadas exatamente como estão guardadas no backup."
        },
        "confirm": {
          "label": "Confirmação",
          "placeholder": "Digite RESTORE",
          "description": "Isto evita restaurações acidentais. O comportamento ativo do alarme não é alterado diretamente pelo assistente de backup."
        }
      },
      "results": {
        "exportReady": "O download do backup está pronto.",
        "fileLoaded": "{{name}} carregado.",
        "restoreComplete": "Restauração concluída para {{count}} seção(ões).",
        "restoreComplete_one": "Restauração concluída para {{count}} seção.",
        "restoreCleanupWarning": "Restauração concluída. Algumas tarefas posteriores de armazenamento precisam de atenção."
      },
      "errors": {
        "requestFailed": "Falha na solicitação de backup.",
        "exportMissingBackup": "A resposta da exportação não incluiu um backup.",
        "fileReadFailed": "Não foi possível ler o arquivo de backup selecionado.",
        "backupJsonRequired": "Escolha ou cole um arquivo JSON de backup.",
        "invalidJson": "O JSON do backup é inválido.",
        "noRestoreSections": "Selecione pelo menos uma seção para restaurar.",
        "archiveRequired": "Escolha primeiro um arquivo .rubisebackup.",
        "archiveTooLarge": "O backup selecionado excede o limite de 10 MB.",
        "previewRequired": "Veja novamente a prévia da restauração antes de aplicá-la."
      },
      "recovery": {
        "create": "Criar snapshot local",
        "title": "Snapshots de recuperação locais",
        "restore": "Restaurar snapshot selecionado",
        "created": "Snapshot de recuperação local criado.",
        "restored": "Snapshot de recuperação local restaurado.",
        "empty": "Nenhum snapshot de recuperação local disponível.",
        "createConfirmation": "Digite CREATE para criar um snapshot de recuperação local.",
        "restoreConfirmation": "Selecione um snapshot e digite RESTORE para recuperá-lo.",
        "confirmation": "Digite CREATE para um novo snapshot ou RESTORE para o snapshot selecionado",
        "description": "Snapshots privados e exatos da mesma instalação. Nunca saem do Home Assistant e não podem ser baixados."
      }
    },
    "auditLog": {
      "title": "Registro de auditoria da configuração",
      "heading": "Acompanhar as alterações de configuração",
      "description": "Veja quem alterou as configurações do RUBISE Home Alarm, quando isso aconteceu e quais campos mudaram. Os segredos são sempre omitidos.",
      "open": "Abrir auditoria",
      "close": "Fechar auditoria",
      "empty": "Nenhuma entrada de auditoria de configuração corresponde aos filtros atuais.",
      "loaded": "{{count}} entradas de auditoria carregadas.",
      "loaded_one": "{{count}} entrada de auditoria carregada.",
      "exported": "A exportação do registro de auditoria está pronta.",
      "confirmPurge": "Apagar as entradas de auditoria mais antigas que o período de retenção selecionado? Esta ação cria uma nova entrada de auditoria.",
      "purged": "{{count}} entradas de auditoria apagadas.",
      "purged_one": "{{count}} entrada de auditoria apagada.",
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
        "purge": "Apagar entradas antigas",
        "viewDetails": "Ver detalhes",
        "hideDetails": "Ocultar detalhes"
      },
      "settings": {
        "title": "Configurações da auditoria",
        "enabled": "Registro de auditoria ativado",
        "retentionDays": "Período de retenção",
        "maxEntries": "Máximo de entradas",
        "saved": "Configurações da auditoria salvas."
      },
      "retention": {
        "days": "{{days}} dias",
        "forever": "Para sempre"
      },
      "categories": {
        "users": "Usuários",
        "modes": "Modos",
        "zones": "Zonas",
        "sensors": "Sensores",
        "sensorAlerts": "Alertas de sensores",
        "notifications": "Notificações",
        "notificationTemplates": "Modelos de notificação",
        "recipes": "Receitas",
        "smartArmTriggers": "Gatilhos de armação inteligente",
        "sosDuress": "SOS / Coação",
        "rfBridge": "RF Bridge",
        "esphome": "Gerenciador ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Cartão de alarme",
        "system": "Sistema",
        "configLock": "Bloqueio de configuração",
        "backupRestore": "Backup / Restauração",
        "guidedSetup": "Configuração guiada",
        "history": "Histórico",
        "auditLog": "Registro de auditoria da configuração",
        "deviceCapabilityRegistry": "Registro de capacidades dos dispositivos",
        "guidedTest": "Executar teste guiado do alarme"
      },
      "actor": {
        "system": "Sistema"
      },
      "details": {
        "action": "Ação",
        "method": "Método",
        "noFieldChanges": "Nenhuma alteração em nível de campo foi registrada para esta entrada."
      },
      "sensitive": {
        "changed": "Alterado",
        "set": "Definido",
        "notSet": "Não definido"
      },
      "summary": {
        "updated": "Configuração atualizada",
        "created": "Configuração criada",
        "deleted": "Configuração excluída",
        "enabled": "Configuração ativada",
        "disabled": "Configuração desativada",
        "restored": "Configuração restaurada",
        "exported": "Configuração exportada"
      },
      "errors": {
        "loadFailed": "Falha ao carregar o registro de auditoria.",
        "exportFailed": "Falha ao exportar o registro de auditoria.",
        "purgeFailed": "Falha ao apagar o registro de auditoria.",
        "settingsFailed": "Falha ao salvar as configurações da auditoria."
      }
    },
    "deviceCapabilities": {
      "title": "Registro de capacidades dos dispositivos",
      "description": "Revise as entidades controláveis do Home Assistant, registre destinos de ação confiáveis e teste as ações usadas pelas receitas do alarme.",
      "open": "Abrir o registro",
      "refresh": "Atualizar capacidades",
      "system": {
        "heading": "Revisar destinos de ação",
        "summary": "{{registered}} registrados · {{available}} disponíveis · {{untested}} não testados · {{unavailable}} indisponíveis"
      },
      "summary": {
        "availableEntities": "Entidades disponíveis",
        "registeredTargets": "Destinos registrados",
        "untestedTargets": "Destinos não testados",
        "unavailableTargets": "Destinos indisponíveis"
      },
      "sections": {
        "registered": "Destinos de ação registrados",
        "registeredDescription": "Destinos confiáveis que o RUBISE pode oferecer nas Receitas, nos agendamentos e nos editores de reação do alarme.",
        "available": "Entidades controláveis disponíveis",
        "availableDescription": "Entidades do Home Assistant com ações seguras conhecidas. Os domínios desconhecidos ainda podem ser usados por chamadas de serviço manuais.",
        "manual": "Alternativas manuais",
        "manualDescription": "Registre uma entidade do Home Assistant manualmente ou continue usando eventos personalizados e chamadas de serviço avançadas."
      },
      "filters": {
        "search": "Pesquisar",
        "domain": "Domínio",
        "area": "Área",
        "availableOnly": "Somente disponíveis",
        "registeredOnly": "Somente registrados"
      },
      "actions": {
        "registerTarget": "Registrar destino",
        "editTarget": "Editar destino",
        "deleteTarget": "Excluir destino",
        "test": "Testar",
        "refresh": "Atualizar"
      },
      "fields": {
        "entity": "Entidade",
        "friendlyName": "Nome amigável",
        "category": "Categoria",
        "preferredAction": "Ação preferida",
        "defaultParameters": "Parâmetros padrão",
        "notes": "Observações",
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
        "press": "Pressionar",
        "volumeSet": "Definir volume",
        "manualService": "Chamada de serviço manual"
      },
      "capabilityDescriptions": {
        "turn_on": "Liga a entidade.",
        "turn_off": "Desliga a entidade.",
        "toggle": "Alterna o estado da entidade.",
        "activate_scene": "Ativa uma cena.",
        "run_script": "Executa um script.",
        "lock": "Tranca uma entidade de fechadura.",
        "unlock": "Destranca uma entidade de fechadura.",
        "open_cover": "Abre uma cobertura.",
        "close_cover": "Fecha uma cobertura.",
        "stop_cover": "Para o movimento da cobertura.",
        "press_button": "Pressiona uma entidade de botão.",
        "volume_set": "Define o volume do reprodutor de mídia.",
        "manual_service": "Use uma chamada de serviço avançada do Home Assistant."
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
        "entityMissing": "Entidade ausente",
        "unsupportedAction": "Ação não compatível",
        "unknownCapability": "Capacidade desconhecida",
        "untestedTarget": "Destino não testado",
        "securitySensitiveAction": "Ação sensível à segurança",
        "loudActionRequiresConfirmation": "Ação sonora",
        "manualServiceUsed": "Serviço manual"
      },
      "test": {
        "title": "Testar destino de ação",
        "warningSiren": "Isto pode acionar uma sirene ou um dispositivo sonoro alto. Continuar?",
        "warningUnlock": "Destrancar é sensível à segurança e não é recomendado em automações do alarme.",
        "confirmRisky": "Esta ação pode ser sonora ou sensível à segurança. Continuar?",
        "testing": "Testando...",
        "success": "Teste bem-sucedido",
        "failed": "Falha no teste"
      }
    },
    "escalation": {
      "title": "Escalonamento",
      "description": "Configure notificações adicionais caso um alarme ou incidente de SOS continue sem solução. Os destinos padrão são notificados imediatamente, como antes; os destinos de escalonamento só são contatados depois do atraso.",
      "enabled": "Ativar o escalonamento",
      "delayValue": "atraso de {{seconds}}s",
      "delay": {
        "label": "Escalonar após",
        "default": "O padrão é 600 segundos (10 minutos). O mínimo é 60 segundos."
      },
      "targets": "Destinos de escalonamento",
      "targetsHelp": "Escolha grupos de notificação extras ou dispositivos individuais a contatar somente durante o escalonamento.",
      "targetCount": "{{count}} destinos",
      "targetCount_one": "{{count}} destino",
      "groups": "Grupos de notificação",
      "devices": "Dispositivos individuais",
      "severity": "Gravidade",
      "fireEvent": "Disparar evento do Home Assistant",
      "eventName": "Nome do evento",
      "eventHelp": "Automações avançadas podem escutar este evento do Home Assistant.",
      "stopWhenAcknowledged": "Parar quando reconhecido",
      "alarm": {
        "title": "Escalonamento do alarme",
        "description": "Escalona quando o alarme continua disparado depois do atraso.",
        "flowHelp": "Os destinos normais do alarme são notificados imediatamente. Os destinos de escalonamento só são notificados se o alarme continuar ativo depois do atraso."
      },
      "sos": {
        "title": "Escalonamento de SOS / Coação",
        "description": "Escalona quando um incidente de SOS ou de coação continua ativo depois do atraso.",
        "flowHelp": "Os destinos normais de SOS são notificados imediatamente. Os destinos de escalonamento só são notificados se o incidente ainda estiver ativo depois do atraso."
      },
      "repeat": {
        "enabled": "Repetir o escalonamento",
        "interval": "Repetir a cada",
        "maxRepeats": "Máximo de repetições",
        "maxRepeatsHelp": "0 significa continuar repetindo até o alarme ou incidente ser resolvido."
      },
      "warning": {
        "title": "Use o escalonamento com cuidado",
        "body": "O escalonamento pode notificar mais pessoas ou disparar automações externas se um alarme ou incidente de SOS continuar sem solução. Teste o fluxo e garanta que os destinatários entendam o que a mensagem significa.",
        "silentDuress": "Escalonar uma coação silenciosa pode revelar o estado de emergência a mais destinatários ou automações. Escalone apenas para destinos de confiança.",
        "autoReset": "Estes modos redefinem o alarme antes do fim do atraso, portanto ele nunca é escalonado: {modes}. Use um atraso menor ou desative “Redefinição automática após o tempo limite” nesses modos."
      },
      "test": {
        "alarmNotification": "Testar notificação de escalonamento do alarme",
        "sosNotification": "Testar notificação de escalonamento de SOS",
        "event": "Disparar evento de teste de escalonamento",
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
        "alarmEscalated": "Alarme escalonado",
        "sosEscalated": "SOS escalonado"
      },
      "errors": {
        "noTargets": "Escolha destinos de escalonamento ou ative o evento do Home Assistant.",
        "invalidDelay": "O atraso de escalonamento deve ser de pelo menos 60 segundos.",
        "targetMissing": "Um ou mais destinos de escalonamento não existem mais."
      },
      "people": "Pessoas"
    },
    "settingsSave": {
      "saved": "Salvo",
      "unsaved": "{{count}} alterações não salvas",
      "unsaved_one": "{{count}} alteração não salva",
      "saving": "Salvando...",
      "discard": "Descartar",
      "retry": "Tentar novamente",
      "failed": "Falha ao salvar",
      "failedWithReason": "Falha ao salvar: {{reason}}",
      "configLockRequired": "Desbloqueio necessário",
      "conflict": "As configurações foram alteradas em outro lugar. Atualize e revise antes de salvar.",
      "partialFailure": "Algumas configurações não puderam ser salvas.",
      "reloaded": "Configurações salvas e atualizadas.",
      "noPendingChanges": "Nenhuma alteração pendente",
      "discardConfirm": "Descartar {{count}} alterações não salvas?",
      "discardConfirm_one": "Descartar {{count}} alteração não salva?",
      "leaveConfirm": "Algumas alterações ainda não estão confirmadas como salvas. Sair mesmo assim?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Atividade e Histórico",
        "description": "Comprime rajadas repetidas de PIR ou de movimento em uma única sessão de atividade legível na Visão geral, no Histórico e no Cartão de alarme inteligente. O diagnóstico bruto do RF Bridge e a avaliação do disparo do alarme não mudam.",
        "enabled": {
          "label": "Comprimir atividade repetida de movimento",
          "description": "Quando ativado, os eventos de movimento repetidos do mesmo sensor aparecem como uma única sessão curta, em vez de muitas linhas duplicadas."
        },
        "viewMode": {
          "label": "Visualização padrão da atividade",
          "description": "A visualização agrupada mantém o histórico normal legível. A visualização bruta continua disponível pela API de atividade com view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sessões agrupadas",
        "raw": "Eventos brutos"
      },
      "types": {
        "pir": "Movimento PIR",
        "motion": "Movimento",
        "door": "Porta",
        "contact": "Contato",
        "window": "Janela",
        "generic": "Atividade genérica"
      },
      "typeHelp": {
        "pir": "Ativado por padrão para as rajadas comuns de PIR.",
        "motion": "Ativado por padrão para eventos do tipo movimento.",
        "door": "Desativado por padrão para que o histórico de abrir/fechar permaneça exato.",
        "contact": "Desativado por padrão para que as transições dos contatos permaneçam exatas.",
        "window": "Desativado por padrão para que o histórico de abrir/fechar das janelas permaneça exato.",
        "generic": "Desativado por padrão para atividade desconhecida ou mista."
      },
      "fields": {
        "gapSeconds": "Iniciar nova sessão após",
        "gapSecondsHelp": "Se o mesmo sensor informar de novo depois deste número de segundos, mostre como uma nova linha de atividade.",
        "maxSessionSeconds": "Sessão agrupada máxima",
        "maxSessionSecondsHelp": "Maior tempo que uma sessão comprimida pode cobrir antes de os eventos seguintes iniciarem uma nova sessão."
      },
      "sensor": {
        "title": "Agrupamento de atividade",
        "description": "Substitui o agrupamento de atividade somente para este sensor. O disparo do alarme continua usando imediatamente o primeiro evento.",
        "modes": {
          "default": "Usar o padrão do sistema",
          "enabled": "Sempre agrupar este sensor",
          "disabled": "Nunca agrupar este sensor"
        }
      },
      "card": {
        "repeatCount": "{{count}} eventos",
        "repeatCount_one": "{{count}} evento"
      },
      "history": {
        "session": "Sessão de atividade",
        "sessionSummary": "{{count}} eventos brutos em {{seconds}}s",
        "sessionSummary_one": "{{count}} evento bruto em {{seconds}}s",
        "started": "Início",
        "ended": "Fim"
      },
      "defaults": {
        "title": "Política de agrupamento padrão",
        "description": "Estes tempos valem para todos os tipos de atividade configurados para usar a política padrão."
      },
      "overrides": {
        "title": "Políticas por tipo de sensor",
        "description": "Escolha quais tipos de atividade são agrupados. Abra uma linha somente quando esse tipo precisar de tempos personalizados.",
        "effectiveTiming": "intervalo de {{gap}}s · máx. {{max}}s"
      },
      "status": {
        "enabled": "Ativado",
        "disabled": "Desativado",
        "default": "Usa o padrão",
        "custom": "Tempos personalizados"
      },
      "override": {
        "edit": "Editar",
        "close": "Fechar",
        "done": "Concluído",
        "reset": "Voltar ao padrão",
        "policy": "Política",
        "defaultDescription": "Este tipo usa o padrão global: {{gap}}s antes de uma nova sessão e duração máxima de sessão de {{max}}s.",
        "disabledDescription": "Este tipo de atividade permanece exato e não é agrupado.",
        "modes": {
          "default": "Usar o padrão",
          "custom": "Personalizado",
          "disabled": "Desativado"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Ligado",
        "off": "Desligado",
        "action": "? Ajuda",
        "open": {
          "sos": "Abrir SOS / Coação",
          "mqtt_manager": "Abrir o Gerenciador MQTT",
          "zones": "Abrir Zonas",
          "system": "Abrir Sistema",
          "devices": "Abrir Dispositivos",
          "sensors": "Abrir Sensores",
          "alarm_card": "Abrir o Cartão de alarme",
          "esphome_manager": "Abrir o Gerenciador ESPHome",
          "notifications": "Abrir Notificações",
          "modes": "Abrir Modos"
        },
        "close": "Fechar a ajuda",
        "contents": "Conteúdo da ajuda",
        "related": "Configurações relacionadas",
        "currentSnapshot": "Resumo da configuração atual",
        "readOnly": "Este guia é somente leitura. Abri-lo não envia nem atrasa edições de configuração."
      },
      "users": {
        "title": "Ajuda dos usuários",
        "snapshot": {
          "lockout": "Bloqueio por PIN",
          "enabled": "Usuários ativados",
          "temporary": "Horários de acesso temporário",
          "total": "Usuários"
        },
        "sections": {
          "troubleshooting": {
            "title": "Solução de problemas",
            "bullet1": "PIN rejeitado: confirme o PIN correto do usuário, a janela temporária e o estado atual do bloqueio.",
            "bullet3": "Impressão digital ou RFID ausente: confirme que o dispositivo ESPHome gerenciado e o serviço de cadastro estão disponíveis.",
            "body": "Quando o acesso for negado, verifique, nesta ordem, a conta, o horário, o perfil, a credencial, o leitor e o estado do bloqueio.",
            "bullet5": "Acesso inesperado: desative o usuário primeiro e depois revise cada credencial e a atividade recente antes de reativar qualquer coisa.",
            "bullet2": "Tag ignorada: confirme que o cadastro foi concluído, que o apelido está ativado e que o leitor configurado recebeu uma leitura não retida.",
            "bullet4": "Ação negada após a identificação: a credencial funcionou, mas o perfil do usuário ou a política de ações permitidas não autorizou a ação solicitada."
          },
          "testing": {
            "title": "Teste o acesso com segurança",
            "bullet1": "Confirme que o usuário está ativado e que o estado do acesso temporário é Ativo ou Ilimitado.",
            "bullet4": "Revogue a credencial de teste depois da validação, quando ela não se destinar a uso contínuo.",
            "bullet2": "Arme um modo de teste de baixo risco e depois verifique se o usuário esperado consegue desarmar, quando o perfil dele permitir.",
            "bullet3": "Teste uma credencial por vez e inspecione a atividade do usuário ou os diagnósticos para ver a identidade resolvida.",
            "warning": "Não teste o bloqueio, a coação nem o SOS sem avisar as outras pessoas que podem receber notificações de emergência.",
            "body": "Teste novos usuários e credenciais com o alarme desarmado e com outro método de desarme controlado por um administrador disponível."
          },
          "roles": {
            "title": "Perfis e permissões",
            "bullet2": "Usuário: armar e desarmar pelos caminhos de controle aprovados do RUBISE.",
            "body": "Os perfis Administrador, Usuário e Convidado têm autoridade diferente de propósito. Os perfis de administrador podem mudar todas as configurações e abrir a configuração pelo app. Para o uso diário, atribua um perfil de Usuário.",
            "warning": "Escolha o perfil de menor poder que ainda atenda à rotina normal da pessoa.",
            "bullet1": "Administrador: armar, desarmar, alterar PINs e configurar os tempos protegidos.",
            "bullet3": "Convidado: somente armar. Um Convidado não pode desarmar, a menos que o perfil ou a implementação seja alterado por uma futura política explícita.",
            "example": "Exemplo: um morador que opera o alarme normalmente usa Usuário. Um visitante de curta duração, que só deve proteger o imóvel, pode usar Convidado."
          },
          "examples": {
            "title": "Padrões de configuração comuns",
            "bullet3": "Visita curta: perfil de Convidado com uma janela de acesso temporário limitada.",
            "body": "Monte o acesso em torno de pessoas e responsabilidades, não de dispositivos.",
            "bullet1": "Morador principal: perfil de Usuário, PIN exclusivo e tag pessoal ou impressão digital opcionais.",
            "bullet2": "Responsável pelo sistema: perfil de Administrador com um PIN forte, usado apenas na configuração protegida.",
            "bullet4": "Tag perdida: revogue ou exclua esse apelido e cadastre uma substituta sem mudar o PIN do usuário.",
            "example": "Quando uma credencial for perdida, remova apenas essa credencial, a menos que todo o acesso da pessoa deva cessar."
          },
          "temporary": {
            "title": "Acesso temporário e com validade",
            "bullet2": "Um horário de término é obrigatório quando o acesso temporário está ativado.",
            "bullet3": "As notificações opcionais de início, de pré-expiração e de expiração usam o roteamento normal de notificações.",
            "bullet1": "Os horários são guardados com segurança e exibidos no fuso horário configurado do Home Assistant e no formato de relógio do RUBISE.",
            "example": "Exemplo: crie um Convidado cujo acesso comece antes de uma visita planejada e expire logo depois dela. Teste a credencial enquanto a janela estiver ativa.",
            "body": "O acesso temporário adiciona uma janela de início e de fim a um usuário, sem criar um mecanismo de alarme separado. Antes da janela, o acesso está agendado; durante ela, as credenciais funcionam normalmente; depois dela, a autorização é negada."
          },
          "overview": {
            "title": "Como funcionam os usuários e a autorização",
            "bullet1": "Use um usuário por pessoa, para que a atividade e as decisões de acesso continuem compreensíveis.",
            "bullet3": "As mudanças nas configurações protegidas de usuários seguem a política existente do Bloqueio de configuração.",
            "bullet2": "Use nomes descritivos, mas nunca coloque um PIN nem um valor bruto de credencial em um nome ou rótulo.",
            "body2": "Desativar um usuário nega todas as credenciais associadas a ele. Uma credencial nunca concede mais permissão do que o dono dela tem.",
            "body": "Um usuário do RUBISE representa uma pessoa ou uma identidade de acesso. O perfil define quais ações do alarme são permitidas, enquanto cada PIN, tag, credencial RFID ou impressão digital comprova qual usuário está pedindo a ação."
          },
          "lockout": {
            "title": "Bloqueio por PIN e tentativas malsucedidas",
            "bullet3": "A rejeição de leitores de credenciais é mantida separada da contagem de falhas de PIN.",
            "bullet1": "Uma autenticação por PIN bem-sucedida redefine o estado acumulado de escalonamento do bloqueio.",
            "bullet2": "Valores numéricos em branco ou inválidos são rejeitados, em vez de substituir em silêncio os valores salvos.",
            "warning": "Não desative o bloqueio só para facilitar os testes. Use um usuário de teste dedicado e confirme o PIN salvo.",
            "body": "O bloqueio por PIN retarda tentativas repetidas de PIN incorreto. Depois do limite de falhas configurado, o RUBISE bloqueia a autenticação por PIN durante a duração inicial; os bloqueios seguintes ficam mais longos conforme o multiplicador de escalonamento."
          },
          "credentials": {
            "title": "PINs, tags, RFID e impressões digitais",
            "bullet2": "O cadastro de RFID e de impressão digital usa o painel ESPHome gerenciado selecionado, quando compatível.",
            "warning": "Confirme o leitor e o usuário exibidos no painel de cadastro antes de aceitar uma nova credencial.",
            "bullet1": "O cadastro de uma tag exige o leitor esperado e leituras de verificação correspondentes antes da confirmação.",
            "bullet3": "Desativar ou revogar uma credencial não desativa automaticamente o usuário nem as outras credenciais dele.",
            "bullet4": "Leitores desconhecidos, credenciais desconhecidas e leituras MQTT retidas rejeitadas não contam como tentativas de PIN malsucedidas.",
            "example": "Exemplo: um usuário pode ter um PIN para o teclado e um apelido de tag para um leitor de parede. Os dois resolvem para as mesmas permissões e para a mesma identidade de atividade do usuário.",
            "body": "Um PIN é verificado pelo RUBISE e nunca é exibido depois de salvo. As tags e as credenciais de hardware são guardadas como identidades protegidas ou apelidos mascarados, e não como valores brutos expostos."
          }
        },
        "intro": "Entenda os perfis, os PINs, o acesso temporário e as credenciais que identificam as pessoas para o RUBISE Home Alarm.",
        "safetyNote": "As credenciais autorizam ações do alarme. Desative uma conta ou credencial imediatamente quando o acesso deve cessar; não compartilhe os PINs de administrador."
      },
      "modes": {
        "title": "Ajuda de Modos",
        "snapshot": {
          "zones": "Zonas nomeadas",
          "enabled": "Modos ativados",
          "sensors": "Sensores conhecidos",
          "total": "Modos compatíveis"
        },
        "sections": {
          "troubleshooting": {
            "title": "Solução de problemas",
            "bullet3": "Atraso errado: confira o ajuste por zona antes do atraso de entrada de todo o modo.",
            "bullet5": "Nova zona ativa inesperadamente: salve uma configuração explícita da zona em cada modo afetado.",
            "body": "Quando um modo se comporta de forma inesperada, compare as camadas de sensor, zona, exclusão e tempo.",
            "bullet4": "O alarme foi reinicializado inesperadamente: verifique se a reinicialização automática do disparo está ativada e qual é sua duração.",
            "bullet1": "Modo ausente: confirme que ele está ativado; modos desativados ocultos também podem ser excluídos pelas configurações da interface.",
            "bullet2": "O sensor não disparou: confirme que o sensor está ativado, não é somente alerta, não está excluído e está em uma zona ativa."
          },
          "testing": {
            "title": "Teste um modo com segurança",
            "bullet4": "Desarme durante um atraso de entrada e confirme que nenhum evento Disparado se segue.",
            "bullet1": "Confirme que o modo está ativado e anote seus atrasos de saída, de entrada e por zona.",
            "warning": "Avise os moradores e desative as ações de sirene quando for necessário um teste silencioso.",
            "body": "Use um percurso controlado, com notificações e uma credencial de desarme conhecida à disposição.",
            "bullet2": "Arme o modo e verifique que a contagem regressiva de Armando termina antes de o estado protegido aparecer.",
            "bullet3": "Ative um sensor de cada zona ativa e confirme o comportamento esperado de Pendente ou Disparado.",
            "bullet5": "Revise o Histórico do alarme e o Histórico de notificações para ver os eventos separados do ciclo de vida do atraso de entrada e do disparo."
          },
          "overview": {
            "title": "O que um modo de armação controla",
            "bullet1": "Modos desativados continuam configurados, mas não podem iniciar uma nova transição de armação.",
            "bullet3": "Um alarme que já está armado precisa ser desarmado antes que outro modo possa ser selecionado.",
            "bullet2": "Um atraso de saída igual a zero arma imediatamente; um atraso positivo entra primeiro no estado Armando.",
            "body2": "A chave técnica estável do modo não muda quando você personaliza seu rótulo de exibição, então automações e referências armazenadas continuam compatíveis.",
            "body": "Um modo de armação é uma política de proteção salva. Ele controla se o modo está disponível, seu rótulo de exibição, quais zonas participam, quais sensores são excluídos e como funcionam os tempos de saída, de entrada e de disparo."
          },
          "zones": {
            "title": "Zonas e exclusões de sensores",
            "bullet4": "Excluir um sensor tem prioridade sobre sua zona ativa nesse modo.",
            "bullet3": "Desativar uma zona impede que os sensores que pertencem a ela disparem esse modo.",
            "bullet2": "Não atribuída é um grupo de política real para sensores que não estão em uma zona nomeada.",
            "bullet1": "Uma zona ainda não armazenada na configuração de um modo mais antigo é tratada como ativa por padrão.",
            "warning": "Depois de adicionar, mover, renomear ou excluir zonas, abra cada modo ativado e verifique a participação nas zonas e os atrasos.",
            "body": "Zonas são grupos amplos de proteção. Exclusões de sensores são exceções pontuais dentro de um modo. Use zonas para a estrutura normal e exclusões apenas para diferenças deliberadas por sensor."
          },
          "examples": {
            "title": "Exemplos de modos e casos extremos",
            "bullet3": "Noite: movimento selecionado no andar de baixo excluído, enquanto as aberturas externas continuam ativas.",
            "bullet1": "Em casa: entradas e perímetro ativos, movimento interno inativo, porta de entrada com atraso.",
            "bullet2": "Ausente: entradas, perímetro e interior ativos, com tempo de saída suficiente para sair com segurança.",
            "body": "Trate cada modo como uma lista de verificação independente, em vez de supor que um modo herda outro.",
            "bullet4": "Sensor aberto ao armar: a validação normal de armação pode bloquear ou informar a condição conforme a política atual.",
            "example": "Um sensor movido para uma nova zona pode ficar ativo em modos nos quais essa zona ainda não tem configuração salva. Revise o modo em vez de confiar na atribuição antiga da zona."
          },
          "evaluation": {
            "title": "Como os eventos de sensores são avaliados",
            "bullet2": "Um sensor listado nas exclusões do modo é ignorado nesse modo.",
            "bullet1": "O sensor gerenciado deve estar ativado e apto a disparar o alarme.",
            "bullet5": "Um evento duplicado ou posterior não pode contornar as regras canônicas do estado do alarme.",
            "bullet3": "A zona nomeada do sensor, ou Não atribuída quando ele não tem nenhuma, deve estar ativa no modo.",
            "bullet4": "O ajuste de tempo da zona é aplicado; caso contrário, usam-se o tipo de disparo do modo e o atraso de entrada.",
            "body": "O RUBISE avalia um evento de sensor gerenciado em uma ordem fixa antes de iniciar um atraso de entrada ou um disparo.",
            "example": "Exemplo: um sensor de porta ativado em uma zona Entrada ativa, com atraso personalizado de 30 segundos na zona, inicia Pendente por 30 segundos, mesmo que o padrão do modo seja instantâneo."
          },
          "settings": {
            "title": "Rótulos, atrasos e comportamento de disparo",
            "bullet1": "O comportamento de disparo instantâneo não usa aviso de entrada na zona afetada.",
            "bullet3": "Com a reinicialização automática desativada, Disparado permanece ativo até um desarme autorizado.",
            "bullet4": "O tempo por zona pode usar o padrão do modo, forçar o comportamento instantâneo ou definir um atraso personalizado.",
            "bullet2": "O comportamento com atraso de entrada começa em Pendente e só dispara se o alarme não for desarmado a tempo.",
            "warning": "Um atraso de entrada curto reduz o tempo de resposta. Um atraso longo deixa mais tempo antes que o alarme dispare por completo.",
            "body": "O atraso de saída controla quanto tempo a armação espera. O atraso de entrada controla o período de aviso antes de um evento protegido se tornar um disparo. A duração do disparo só se aplica quando a reinicialização automática do disparo está ativada."
          },
          "types": {
            "bullet3": "Armar (noite) pode ser ajustado para áreas de dormir e para o comportamento de entrada durante a noite.",
            "warning": "Os nomes dos modos são apenas uma orientação. Revise as zonas ativas exibidas em cada cartão de modo.",
            "bullet4": "Armar (férias) pode usar uma proteção mais rigorosa ou de maior duração para um imóvel vazio.",
            "bullet1": "Armar (em casa) normalmente protege entradas e sensores de perímetro enquanto as pessoas permanecem no interior.",
            "bullet5": "Armar (bypass personalizado) é uma política explícita adicional, não uma exceção temporária automática.",
            "bullet2": "Armar (ausente) normalmente inclui os sensores de movimento internos, além das entradas e dos sensores de perímetro.",
            "body": "O RUBISE oferece cinco modos estáveis: Armar (em casa), Armar (ausente), Armar (noite), Armar (férias) e Armar (bypass personalizado). Os nomes descrevem o uso pretendido, mas a proteção real vem da configuração salva de zonas e tempos.",
            "title": "Em casa, Ausente, Noite, Férias e bypass personalizado"
          }
        },
        "intro": "Saiba como cada modo armado seleciona zonas, atrasos e exceções de sensores antes que o alarme possa disparar.",
        "safetyNote": "Alterações nos modos afetam as próximas decisões de armação e de disparo. Teste as alterações com o sistema desarmado e verifique cada entrada protegida antes de confiar nelas."
      },
      "zones": {
        "title": "Ajuda de Zonas",
        "snapshot": {
          "named": "Zonas nomeadas",
          "empty": "Zonas vazias",
          "assigned": "Sensores atribuídos",
          "unassigned": "Sensores não atribuídos"
        },
        "sections": {
          "overview": {
            "title": "O que as zonas fazem",
            "bullet2": "Uma zona pode ficar vazia enquanto os dispositivos estão sendo planejados ou substituídos.",
            "bullet3": "Alertas de sensores e origens somente alerta são separados da avaliação normal de disparo das zonas.",
            "body2": "Os nomes das zonas são para as pessoas; o RUBISE mantém uma chave interna estável da zona quando você renomeia uma zona existente.",
            "bullet1": "Use zonas que correspondam ao comportamento de proteção, como Entrada, Perímetro, Interior, ou um andar ou área.",
            "body": "Uma zona agrupa sensores de alarme gerenciados para que cada modo possa ativar o grupo e aplicar uma única política de tempo. Um sensor pode pertencer a mais de uma zona nomeada."
          },
          "troubleshooting": {
            "title": "Solução de problemas",
            "bullet1": "Sensor ausente: confirme que ele existe e está ativado em Sensores antes de atribuí-lo.",
            "bullet5": "Nomes que parecem duplicados: compare os IDs dos sensores gerenciados em Sensores antes de alterar a participação.",
            "bullet3": "Zona excluída ainda afeta o resumo de um modo: abra e salve o modo para remover ou substituir referências de tempo obsoletas.",
            "bullet4": "O sensor dispara quando se achava que estava desprotegido: confira a política da zona de destino ou de Não atribuídos e as exclusões do modo.",
            "bullet2": "Sensor aparece em várias políticas: revise todas as suas participações em zonas normais e as zonas ativas no modo atual.",
            "body": "Quando um sensor aparece na política errada, comece pelo ID do sensor gerenciado, revise todas as zonas normais que o contêm e depois confira quais dessas zonas estão ativas no modo."
          },
          "unassigned": {
            "title": "Sensores não atribuídos",
            "bullet1": "Cada modo pode proteger ou ignorar Não atribuídos de forma independente.",
            "bullet2": "Quando uma zona nomeada é excluída, seus sensores sem outra zona passam automaticamente para Não atribuídos.",
            "bullet3": "Os sensores novos permanecem Não atribuídos até que você os coloque deliberadamente em uma zona nomeada.",
            "warning": "Não presuma que um sensor não atribuído é ignorado. A política padrão do modo pode proteger Não atribuídos.",
            "body": "Não atribuídos é o grupo calculado dos sensores gerenciados que não pertencem a nenhuma zona nomeada. Não é uma zona armazenada que possa ser renomeada ou excluída."
          },
          "testing": {
            "title": "Teste as mudanças nas zonas com segurança",
            "bullet1": "Expanda cada zona e confirme que ela contém os sensores esperados.",
            "bullet3": "Abra cada modo ativado e confirme as zonas ativas e os atrasos por zona.",
            "bullet2": "Confira a lista de Não atribuídos para ver sensores movidos por uma exclusão ou por uma edição incompleta.",
            "bullet4": "Arme um modo de teste controlado e ative um sensor representativo de cada zona alterada.",
            "bullet5": "Confirme o atraso de entrada ou o disparo instantâneo esperado e depois desarme com uma credencial autorizada.",
            "body": "Depois de editar as zonas, verifique a política resultante nas páginas Zonas e Modos antes de armar normalmente."
          },
          "membership": {
            "title": "Adicionar, renomear, mover e excluir",
            "bullet3": "Excluir remove a zona nomeada. Sensores sem outra zona ficam Não atribuídos.",
            "bullet1": "Renomear mantém a chave interna da zona e a participação dos sensores.",
            "bullet4": "Excluir uma zona não exclui seus sensores nem o histórico de atividade deles.",
            "bullet2": "Mover um sensor altera qual política de zona e qual atraso por zona se aplicam aos eventos futuros.",
            "warning": "A exclusão atual não reescreve automaticamente todas as referências de atraso salvas nos modos. Revise e salve os modos afetados após a exclusão.",
            "body": "Ao adicionar ou editar uma zona, você define quais sensores ela contém. Os sensores selecionados também continuam nas outras zonas nomeadas a que pertencem."
          },
          "modeImpact": {
            "title": "Como as mudanças nas zonas afetam os modos",
            "bullet3": "Uma zona renomeada mantém sua política porque a chave interna não muda.",
            "bullet2": "Uma zona recém-criada, sem configuração explícita em um modo mais antigo, é tratada como ativa.",
            "bullet4": "Uma zona excluída desaparece da interface de Zonas; seus sensores sem outra zona seguem a política de Não atribuídos.",
            "bullet1": "Um sensor movido para outra zona segue imediatamente a política de modo da zona de destino.",
            "example": "Exemplo: mover um sensor de movimento interno para Entrada pode dar a ele um atraso de entrada no modo Ausente, se Entrada tiver uma substituição com atraso.",
            "body": "Os modos armazenam as zonas ativas escolhidas e os atrasos opcionais pela chave estável da zona. Por isso, mudar a participação pode alterar a proteção sem alterar o próprio cartão do modo."
          },
          "behavior": {
            "title": "Sempre ativa e confirmação por dois sensores",
            "body": "Cada zona tem dois comportamentos opcionais em Comportamento da zona, na janela da zona.",
            "bullet1": "Sempre ativa (24 horas): os sensores da zona disparam o alarme imediatamente em qualquer estado, inclusive Desarmado e durante os atrasos de saída ou de entrada. Nenhum modo, exceção ou bypass de sensor aberto pode silenciá-los.",
            "bullet2": "Use Sempre ativa para sensores de gás, água ou violação que precisam acionar a sirene. Sem isso, esses sensores só enviam o Alerta de sensor enquanto o alarme está desarmado.",
            "bullet3": "Exige um segundo sensor: um único acionamento não dispara. Um sensor diferente da mesma zona também deve ser acionado dentro da janela (10 a 600 segundos). Um acionamento não confirmado é apenas registrado no histórico.",
            "bullet4": "A confirmação exige pelo menos dois sensores e não pode ser combinada com Sempre ativa. Um sensor que também está em uma zona sem confirmação continua disparando sozinho.",
            "warning": "Uma zona Sempre ativa dispara de dia e de noite, inclusive enquanto você está em casa e o alarme está desarmado. Um único sensor de abertura de porta em uma zona com confirmação nunca dispara o alarme sozinho."
          },
          "examples": {
            "title": "Layouts práticos e casos extremos",
            "bullet1": "Entrada: portas usadas na chegada normal, geralmente com um atraso de entrada.",
            "bullet2": "Perímetro: janelas e aberturas externas que podem disparar instantaneamente.",
            "bullet3": "Interior: sensores de movimento normalmente ativos no modo Ausente e inativos no modo Em casa.",
            "bullet4": "Não atribuídos: área de espera temporária que ainda precisa ser revisada em todos os modos.",
            "body": "Prefira poucas zonas voltadas ao comportamento em vez de muitos cômodos com políticas idênticas.",
            "example": "Se uma janela precisa de um comportamento diferente do resto do Perímetro, use uma exclusão de sensor no modo ou uma zona distinta, somente quando a diferença for intencional e mantida."
          }
        },
        "intro": "Organize os sensores gerenciados em grupos de proteção nomeados e entenda como as mudanças nas zonas afetam os modos armados.",
        "safetyNote": "As zonas organizam as decisões do alarme; não substituem a ativação dos sensores, as exclusões dos modos nem o tempo por modo.",
        "modeReviewWarning": "Importante: após qualquer mudança na participação, no nome ou na exclusão de uma zona, revise todos os modos ativados. A política de zonas novas ou não atribuídas pode estar ativa por padrão, e referências de tempo de zonas excluídas podem permanecer nos dados salvos do modo até que o modo seja atualizado."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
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
          "severity": "Gravidade padrão"
        },
        "related": {
          "rules": "Abrir Regras",
          "zones": "Abrir Zonas",
          "sensors": "Abrir Sensores",
          "recent": "Abrir Alertas recentes",
          "notifications": "Abrir Notificações",
          "messageEditor": "Abrir Editor de mensagens",
          "history": "Abrir Histórico de notificações",
          "settings": "Abrir configurações de Alertas de sensores"
        },
        "sections": {
          "tutorials": {
            "title": "12. Tutoriais",
            "bullet1": "Confirme que o Teste aparece no Histórico de notificações.",
            "bullet3": "Repita dentro do intervalo e verifique que nenhum segundo alerta é enviado.",
            "bullet4": "Use uma janela de agendamento temporária e curta para verificar o comportamento dentro e fora dela.",
            "bullet2": "Confirme que a ativação real aparece no Histórico de notificações e em Alertas recentes.",
            "example": "Para um contato de caixa de correio, escolha a origem do contato, a gravidade Info, Sempre, um dispositivo pessoal e a notificação de retorno ao repouso desativada.",
            "body": "Comece com uma origem de baixo risco e um dispositivo conhecido. Salve uma regra Info sempre ativa com um intervalo curto, use Testar e depois faça uma ativação real com o alarme desarmado."
          },
          "edgeCases": {
            "title": "14. Casos extremos",
            "bullet1": "Origens desativadas ou indisponíveis não geram alerta nem alteram o estado do alarme.",
            "bullet2": "As mudanças na participação em zonas valem em tempo de execução; zonas vazias ou excluídas não podem disparar.",
            "bullet3": "Um destino excluído ou um grupo vazio pode não deixar nenhum destino ativado, então nenhum envio é declarado.",
            "warning": "Um alarme armado pode processar a mesma origem de forma independente, pela política normal do modo.",
            "bullet4": "Uma falha de notificação nunca altera o estado do alarme, e os demais dispositivos resolvidos ainda são tentados em sequência.",
            "bullet5": "Regras, configurações, Alertas recentes e carimbos de data e hora do intervalo são persistidos no armazenamento de Alertas de sensores; a limpeza por retenção continua valendo.",
            "body": "Os eventos gerenciados são avaliados como atividade; eventos inativos explícitos e estados inativos são ignorados. Os sensores binários do Home Assistant disparam apenas em uma transição real de um valor inativo para o valor ativo configurado, não continuamente enquanto estão ativos."
          },
          "events": {
            "title": "11. Eventos do Home Assistant",
            "warning": "Evite loops de automação que alterem repetidamente a mesma origem. Adicione condições e um intervalo adequado.",
            "bullet2": "Destina-se a automações avançadas do Home Assistant. Para executar ações a partir do próprio RUBISE, vincule a regra a uma Reação de alarme; Alertas de sensores não executam nenhuma outra ação.",
            "bullet1": "O evento contém metadados higienizados da regra, origem, sensor, zona, gravidade, agendamento e destinos, quando disponíveis.",
            "body": "Quando a publicação global de eventos e a opção de evento da regra estão ativadas, o RUBISE dispara rubise_home_alarm_sensor_alert após registrar o alerta elegível."
          },
          "uses": {
            "title": "13. Usos comuns",
            "bullet4": "Portão: contato, Sempre, intervalo de 30 segundos.",
            "bullet3": "Armário de remédios: contato, Sempre, dispositivo do cuidador, Aviso.",
            "bullet1": "Galpão dos fundos: movimento, Sempre, dispositivo do proprietário, Aviso, intervalo de 5 minutos.",
            "bullet2": "Garagem separada: zona, 22:00-07:00, grupo de segurança, Aviso, intervalo de 2 minutos.",
            "bullet5": "Porta do freezer: sensor binário de template que só ativa depois da duração de abertura desejada.",
            "body": "Escolha uma gravidade e um intervalo que correspondam ao custo da atividade repetida, e não à importância do nome do cômodo."
          },
          "recent": {
            "title": "9. Alertas recentes",
            "bullet1": "Não é o Histórico do alarme, o Histórico de notificações nem um armazenamento de auditoria permanente.",
            "bullet2": "Os dias de retenção e o máximo de entradas são controlados em Configurações e limpos automaticamente.",
            "bullet3": "Limpar Alertas recentes remove apenas este feed, não as regras, os sensores, os carimbos de data e hora do intervalo, o Histórico do alarme nem o Histórico de notificações.",
            "body": "Alertas recentes é um feed curto, em tempo de execução, dos disparos reais de Alertas de sensores que passaram pela correspondência de origem, agendamento, intervalo e resolução de destinos. Pode mostrar a regra, a origem, a zona, a gravidade, o resumo do destino e a hora."
          },
          "testing": {
            "title": "15. Testes seguros",
            "bullet1": "Use um dispositivo de teste e a gravidade Info ou Aviso.",
            "bullet4": "Teste um agendamento noturno perto do início, da meia-noite e do fim.",
            "bullet3": "Repita dentro e depois do intervalo para verificar os limites da supressão.",
            "bullet2": "Com o alarme desarmado, ative a origem e confirme que o alarme principal continua Desarmado.",
            "bullet5": "Só teste uma interação com o alarme armado depois de revisar sirenes, escalonamentos, reações e um método confiável de desarme.",
            "warning": "Avise as pessoas que podem receber notificações de segurança antes de testar o comportamento Crítico, Emergência ou de alarme armado.",
            "body": "Teste primeiro o roteamento, depois a ativação real, o intervalo, o agendamento e, por fim, a interação com o alarme em um ambiente controlado."
          },
          "creating": {
            "title": "4. Criar uma regra",
            "bullet2": "Escolha a gravidade Info, Aviso, Crítico ou Emergência.",
            "bullet1": "Selecione um ou mais dispositivos ou grupos de notificação ativados.",
            "bullet3": "Escolha Sempre, Agendado ou Desativado e configure um intervalo entre alertas.",
            "bullet4": "Os controles opcionais incluem um evento do Home Assistant e a colocação em somente alerta, quando o tipo de origem permite.",
            "bullet5": "Salve e use Testar para verificar o roteamento e a renderização da mensagem sem simular uma mudança de estado do sensor.",
            "example": "Um nome claro, como Atividade do galpão dos fundos, é mais fácil de diagnosticar do que o modelo de um dispositivo ou o ID interno de uma entidade.",
            "body": "Abra Regras, escolha Adicionar regra de alerta, dê um nome baseado na finalidade, selecione Sensor gerenciado, Sensor binário do Home Assistant ou Zona e escolha as origens exatas."
          },
          "troubleshooting": {
            "title": "16. Solução de problemas",
            "bullet4": "Horário errado: verifique o fuso horário do Home Assistant, sua preferência de 12/24 horas e o dia de início da janela noturna.",
            "bullet5": "A regra de zona parou: confirme que a zona ainda existe e contém sensores ativados.",
            "bullet2": "Sem entrada em Recentes: o evento falhou na correspondência, no agendamento, no intervalo ou na resolução de destinos.",
            "bullet6": "Evento do HA ausente: ative os eventos globais de Alertas de sensores e a opção de evento da regra.",
            "bullet3": "Alertas demais: aumente o intervalo, restrinja o agendamento ou use um sensor binário de template que considere a duração.",
            "body": "Se o Teste funciona mas a atividade real não, verifique nesta ordem: ativação global, a regra, a transição de estado da origem, o agendamento, o intervalo, a ativação da origem, a participação atual na zona e a disponibilidade dos destinos.",
            "bullet1": "Há entrada em Recentes, mas nenhuma notificação no celular: confira o Histórico de notificações e o comportamento de envio do dispositivo."
          },
          "alertOnly": {
            "title": "8. Sensores somente alerta",
            "bullet3": "Mover um sensor altera seu comportamento normal de modo e de zona.",
            "bullet1": "Somente alerta é uma escolha de organização do sensor, não um interruptor de notificação.",
            "warning": "Revise os Modos e a participação nas zonas antes de confirmar a mudança para somente alerta.",
            "bullet2": "Não se aplica a regras de sensor binário do Home Assistant nem diretamente a regras de zona.",
            "body": "As regras de sensor gerenciado compatíveis podem mover sensores para a área dedicada somente alerta. O sensor continua ativado para Alertas de sensores, mas não dispara o alarme principal por meio dessa atribuição de zona."
          },
          "targets": {
            "title": "5. Destinos e gravidade",
            "bullet1": "Info é adequado para atividade de rotina.",
            "bullet2": "Aviso é para atividade que exige atenção.",
            "bullet3": "Crítico e Emergência podem selecionar um comportamento de dispositivo mais forte e devem ser usados com critério.",
            "bullet4": "O Histórico de notificações registra as tentativas reais de envio por dispositivo; Alertas recentes é apenas o feed de disparos de Alertas de sensores.",
            "warning": "Movimento de rotina com gravidade Crítico ou Emergência pode produzir som ou volume forçado, conforme configurado nesse dispositivo.",
            "body": "Uma regra resolve os grupos e dispositivos selecionados em dispositivos de notificação atualmente ativados. Os grupos usam sua composição atual. Se nenhum destino ativado for resolvido, o RUBISE não envia nem cria um disparo bem-sucedido em Alertas recentes."
          },
          "overview": {
            "title": "1. O que os Alertas de sensores fazem",
            "bullet1": "Eles não armam nem desarmam o alarme.",
            "bullet2": "Eles não entram em atraso de entrada nem em Disparado.",
            "bullet3": "Eles não ativam sirenes, reações do alarme nem Receitas.",
            "bullet4": "As configurações de envio do dispositivo de notificação e o comportamento do Editor de mensagens continuam valendo.",
            "body2": "Depois que um envio real é tentado, o RUBISE armazena uma entrada higienizada em Alertas recentes e pode disparar um evento opcional do Home Assistant.",
            "example": "Use Alertas de sensores para um galpão, portão, caixa de correio, armário, porta de freezer, oficina, depósito ou outra atividade que vale a pena saber sem tratá-la como invasão.",
            "body": "Alertas de sensores avisam você quando origens binárias de atividade selecionadas ficam ativas, mesmo com o RUBISE Home Alarm desarmado. Uma regra correspondente verifica seu agendamento, o intervalo entre alertas por origem e os destinos de notificação ativados antes de enviar."
          },
          "sources": {
            "title": "3. Origens e tipos de regra",
            "bullet2": "As regras de zona armazenam IDs de zona e resolvem a participação atual em tempo de execução.",
            "bullet3": "Mover um sensor para dentro ou para fora de uma zona selecionada altera o que a regra dessa zona observa.",
            "bullet4": "Uma zona vazia, excluída ou inválida não pode gerar alerta e exige revisão da configuração.",
            "bullet1": "Entidades numéricas não são observadas diretamente; crie primeiro um sensor binário de limite (threshold) ou de template no Home Assistant.",
            "example": "Temperatura do freezer acima de um limite: sensor numérico -> sensor binário de limite do Home Assistant -> regra de Alerta de sensor.",
            "body": "As regras de sensor gerenciado observam origens gerenciadas pelo RUBISE, incluindo sensores compatíveis do RF Bridge, MQTT, ESPHome, Home Assistant e personalizados. As regras de sensor binário do Home Assistant observam entidades binary_sensor selecionadas. As regras de zona observam os membros atuais das zonas selecionadas do RUBISE."
          },
          "settings": {
            "title": "10. Configurações de Alertas de sensores",
            "bullet2": "Os padrões preenchem valores novos ou incompletos das regras; não alteram os modos do alarme principal.",
            "bullet3": "Essas configurações não alteram o atraso de entrada, os lembretes de disparo, as sirenes nem as regras de notificação do alarme.",
            "bullet1": "Os destinos, a gravidade, o intervalo, o agendamento e as configurações de evento específicos da regra têm prioridade quando armazenados.",
            "body": "Configurações contém os padrões de Alertas de sensores e os limites do feed em tempo de execução: grupo padrão, gravidade, intervalo entre alertas, hora automática do Home Assistant, política de eventos do Home Assistant e retenção e máximo de entradas de Alertas recentes."
          },
          "schedules": {
            "title": "6. Agendamentos e janelas de horário",
            "example": "Garagem separada: dias úteis das 22:00 às 06:00 e fins de semana das 23:00 às 08:00.",
            "bullet1": "Várias janelas podem cobrir períodos diferentes de dias úteis e de fim de semana.",
            "bullet3": "As mudanças de horário de verão seguem os dados de fuso horário fornecidos pelo Home Assistant.",
            "bullet2": "O fuso horário atual do Home Assistant é usado automaticamente; um fuso horário inválido da plataforma volta com segurança para UTC em tempo de execução.",
            "body2": "Uma janela noturna, como segunda-feira das 22:00 às 06:00, começa na noite de segunda e continua pela manhã de terça. O dia selecionado é o dia de início.",
            "body": "Sempre permite atividade a qualquer momento. Agendado permite atividade apenas dentro de uma das janelas salvas. Desativado mantém a regra, mas nunca a deixa disparar."
          },
          "limits": {
            "title": "17. Limites e automações do Home Assistant",
            "bullet2": "Use automações do Home Assistant para serviços arbitrários, scripts, novas tentativas, ramificações ou controle de dispositivos.",
            "bullet3": "Use o alarme principal para estado de intrusão, atraso de entrada, sirenes, reações, lembretes e escalonamento.",
            "bullet1": "Use um sensor binário de limite (threshold) ou de template do Home Assistant para valores numéricos, durações ou condições compostas.",
            "bullet4": "Reserve Alertas de sensores para uma percepção concisa da atividade, com agendamentos, intervalos, destinos e gravidade previsíveis.",
            "body": "Alertas de sensores observam intencionalmente atividade binária e oferecem roteamento somente de notificação. Não são um mecanismo geral de automação."
          },
          "cooldown": {
            "title": "7. Intervalo entre alertas e atividade repetida",
            "bullet4": "Limpar Alertas recentes não redefine os carimbos de data e hora do intervalo das regras.",
            "bullet1": "A atividade dentro do intervalo é descartada, não enfileirada para envio posterior.",
            "bullet2": "Uma ativação é elegível quando o tempo decorrido é igual ou maior que o intervalo.",
            "bullet3": "Os carimbos de data e hora do intervalo são atualizados depois que os destinos são resolvidos e as tentativas de notificação são concluídas.",
            "example": "Com um intervalo de 60 segundos, a atividade às 12:00:20 é suprimida após um alerta às 12:00:00; a atividade às 12:01:00 pode ser elegível.",
            "body": "O intervalo entre alertas é verificado por regra e por origem de disparo. Em uma regra de zona, o intervalo de um sensor não suprime automaticamente outro sensor da mesma zona."
          },
          "comparison": {
            "title": "2. Alertas de sensores versus o alarme principal",
            "bullet1": "O mesmo sensor físico pode participar dos dois sistemas.",
            "bullet2": "Um Alerta de sensor nunca suprime um disparo normal do alarme quando esse sensor é elegível no modo armado.",
            "bullet3": "Adicionar um sensor a todos os modos o transforma em detecção de intrusão; adicionar uma regra de alerta apenas informa a atividade elegível.",
            "warning": "Ao testar um sensor que também pertence a uma zona de alarme ativa, espere os dois resultados e se prepare para sirenes, escalonamentos e notificações de alarme.",
            "body": "O alarme principal protege as zonas ativas conforme o modo armado atual e pode entrar em atraso de entrada ou em Disparado. Alertas de sensores são regras independentes, somente de notificação, com suas próprias origens, agendamento, destinos, gravidade e intervalo entre alertas."
          }
        },
        "title": "Ajuda de Alertas de sensores",
        "openAria": "Abrir ajuda de Alertas de sensores",
        "intro": "Saiba como funciona o monitoramento de sensores e zonas somente por notificação, sem alterar o estado principal do alarme.",
        "safetyNote": "Alertas de sensores podem notificar com o alarme desarmado, mas nunca armam, desarmam, iniciam o atraso de entrada, disparam sirenes nem executam reações do alarme."
      },
      "sosDuress": {
        "title": "Ajuda de SOS / Coação",
        "intro": "Entenda perfis de emergência, PINs, incidentes, notificações, controles do Cartão de alarme inteligente, origens de hardware e testes seguros.",
        "openAria": "Abrir ajuda de SOS e Coação",
        "safetyNote": "SOS e Coação podem contatar pessoas de confiança, criar incidentes de emergência persistentes ou disparar o alarme normal. Revise cada comportamento e cada destino de envio antes que alguém dependa deles.",
        "snapshot": {
          "enabled": "Fluxo de emergência",
          "incident": "Incidente atual",
          "targets": "Rotas diretas",
          "sources": "Origens ativadas",
          "repeat": "Política de repetição",
          "escalation": "Escalonamento"
        },
        "related": {
          "devices": "Abrir Dispositivos de notificação",
          "messageEditor": "Abrir Editor de mensagens",
          "history": "Abrir Histórico de notificações",
          "alarmCard": "Abrir configurações do Cartão de alarme",
          "esphome": "Abrir Gerenciador ESPHome",
          "users": "Abrir Usuários e credenciais",
          "system": "Abrir configurações do Sistema",
          "alarmHistory": "Abrir Histórico do alarme"
        },
        "sections": {
          "overview": {
            "title": "1. O que é SOS / Coação",
            "body": "SOS / Coação é o fluxo exclusivo de emergência do RUBISE. Ele cria um incidente separado e persistente, com perfil de emergência, comportamento, origem, rota de notificação e ciclo de vida do incidente.",
            "body2": "Ele pode permanecer independente do alarme normal ou entrar deliberadamente no caminho normal de Disparado. O comportamento selecionado decide qual efeito ocorre.",
            "bullet1": "Coação destina-se a situações de desarme forçado e discreto.",
            "bullet2": "SOS destina-se a situações explícitas de pânico ou de pedido de ajuda imediata.",
            "bullet3": "Um incidente ativo continua podendo ser revisado separadamente, mesmo quando o alarme normal parece calmo ou muda de estado depois.",
            "example": "Um botão de pânico dedicado pode criar um incidente SOS visível, enquanto um PIN de coação pode criar um incidente discreto durante um desarme aparentemente normal."
          },
          "separation": {
            "title": "2. Por que é separado do alarme",
            "body": "O estado normal do alarme responde se o imóvel está Desarmado, Armando, Pendente, Armado ou Disparado. Um incidente de emergência responde se alguém comunicou SOS ou Coação e se os responsáveis o reconheceram ou o encerraram.",
            "bullet1": "Somente incidente pode notificar e registrar em auditoria sem alterar o estado do alarme.",
            "bullet2": "Coação silenciosa pode aplicar seu efeito discreto enquanto o incidente permanece ativo.",
            "bullet3": "Disparar alarme cria deliberadamente tanto um incidente de emergência quanto um disparo normal do alarme.",
            "warning": "Não trate uma tela calma ou de alarme Desarmado como prova de que não existe um incidente de Coação."
          },
          "comparison": {
            "title": "3. Coação versus SOS",
            "body": "O perfil expressa o significado da ativação. Coação prioriza a discrição; SOS prioriza uma resposta de emergência visível. Qualquer perfil pode ser combinado com um comportamento compatível, mas a combinação deve corresponder ao caso de uso real.",
            "bullet1": "Perfil de Coação: interação forçada, comunicação discreta, destinatários de confiança, interface discreta por padrão.",
            "bullet2": "Perfil SOS: pânico explícito, incidente visível, notificações de emergência, disparo opcional do alarme.",
            "bullet3": "Use PINs diferentes e origens de hardware claramente identificadas para os dois perfis.",
            "warning": "Não configure um fluxo de Coação discreto para transmitir indicadores visíveis que possam colocar alguém em maior risco."
          },
          "behaviors": {
            "title": "4. Modos de comportamento",
            "body": "Cada ativação usa um de quatro modos de comportamento definidos pelo backend.",
            "bullet1": "Coação silenciosa: cria um incidente discreto, envia notificações de confiança e aplica o efeito configurado de aparência calma.",
            "bullet2": "Pânico sonoro: cria um incidente de emergência visível e pode ser combinado com sirenes ou ações de emergência.",
            "bullet3": "Somente incidente: cria e notifica um incidente sem alterar o estado normal do alarme.",
            "bullet4": "Disparar alarme: cria um incidente e entra no pipeline normal de disparo do alarme, incluindo suas reações e notificações de alarme.",
            "warning": "Disparar alarme pode gerar tanto notificações de SOS / Coação quanto notificações normais de alarme Disparado. Teste as duas rotas."
          },
          "pins": {
            "title": "5. PINs, padrões e bloqueio",
            "body": "A ativação de Coação, a ativação de SOS e o controle de incidentes usam configurações de PIN separadas. Os valores brutos dos PINs nunca são exibidos neste guia, retornados pelas APIs de configuração nem incluídos em notificações e eventos.",
            "bullet1": "O PIN de Coação de fábrica é 000000. Altere-o antes do uso real; o suporte a PIN de Coação já vem ativado na configuração padrão.",
            "bullet2": "O PIN de SOS de fábrica é 111111. O suporte a PIN de SOS começa desativado.",
            "bullet3": "O PIN de controle de incidentes de fábrica é 222222. O controle de incidentes começa desativado e não pode ativar o SOS.",
            "bullet4": "Os PINs de emergência padrão exigem uma confirmação explícita de teste quando mantidos.",
            "bullet5": "A ativação de emergência pode ser permitida durante o bloqueio normal de PIN, conforme a política. O acesso do controle de incidentes durante o bloqueio é uma configuração separada e vem desativado por padrão.",
            "bullet6": "As alterações de configuração e o encerramento protegido por administrador continuam seguindo o Bloqueio de configuração e a autorização do backend.",
            "warning": "Nunca reutilize um PIN de usuário normal, um PIN de Coação, um PIN de SOS ou um PIN de controle de incidentes."
          },
          "lifecycle": {
            "title": "6. Ciclo de vida do incidente",
            "body": "Um incidente passa pelos estados Ativo, Reconhecido e Encerrado. Esses estados são independentes do estado normal do alarme.",
            "bullet1": "Ativo: a emergência continua sem solução, e as repetições ou o escalonamento podem continuar.",
            "bullet2": "Reconhecido: uma pessoa autorizada registra que o incidente foi visto; o incidente não está resolvido.",
            "bullet3": "Encerrado: o incidente está resolvido, as notificações repetidas param e quem o resolveu é registrado com segurança.",
            "bullet4": "Uma nova ativação enquanto há um incidente ativo atualiza o incidente ativo, em vez de criar um estado de alarme normal não relacionado.",
            "bullet5": "A lista de incidentes recentes é uma superfície de revisão; a auditoria e o histórico do alarme continuam sendo as superfícies de evidência duradoura.",
            "warning": "Reconhecido não significa seguro e não significa automaticamente Encerrado."
          },
          "notifications": {
            "title": "7. Notificações, repetições e escalonamento",
            "body": "SOS / Coação usa o mecanismo normal de notificações, incluindo idioma por dispositivo, comportamento por gravidade, comportamento de envio, dispositivos diretos, grupos, modelos do Editor de mensagens e Histórico de notificações.",
            "bullet1": "A repetição pode ser desativada, continuar até o reconhecimento ou continuar até o encerramento.",
            "bullet2": "O intervalo de repetição padrão é de cinco minutos; a validação em tempo de execução impõe um mínimo de 30 segundos.",
            "bullet3": "O reconhecimento interrompe os lembretes quando essa política está ativada. O encerramento sempre interrompe as repetições do incidente ativo.",
            "bullet4": "O escalonamento é opcional e vem desativado por padrão. Ele só é executado enquanto o incidente continua sem solução após o atraso configurado.",
            "bullet5": "O reconhecimento interrompe o escalonamento somente quando a política de escalonamento diz isso explicitamente; o encerramento o interrompe.",
            "bullet6": "O Histórico de notificações registra as tentativas por dispositivo como Aceito, Falhou, Ignorado, Pendente ou Interrompido, sem afirmar que uma pessoa recebeu a mensagem.",
            "warning": "Escolha apenas destinatários de confiança. As mensagens de emergência podem revelar que ocorreu um incidente ou um evento de Coação discreto."
          },
          "incidentControl": {
            "title": "8. Reconhecer e encerrar",
            "body": "Os controles do painel e do Cartão de alarme inteligente usam indicadores de autorização do backend. Conforme a política, uma operação pode estar disponível diretamente, exigir um PIN de controle de incidentes ou exigir um PIN de administrador.",
            "bullet1": "Reconhecer registra que alguém viu o incidente e pode interromper os lembretes, se configurado.",
            "bullet2": "Encerrar resolve o incidente, interrompe as notificações repetidas e registra quem o resolveu.",
            "bullet3": "Exigir PIN do administrador para encerrar vem ativado por padrão.",
            "bullet4": "O PIN de controle de incidentes opcional pode ser configurado para reconhecer, encerrar ou reconhecer e depois encerrar.",
            "bullet5": "A digitação do PIN de controle de incidentes só funciona enquanto há um incidente de SOS / Coação ativo e não dispara o SOS por si só.",
            "warning": "Não encerre um incidente apenas para silenciar as notificações. Confirme primeiro que a emergência foi resolvida."
          },
          "sources": {
            "title": "9. Origens de emergência",
            "body": "Registros de origem dedicados podem identificar um sensor gerenciado ou um sinal de hardware como Coação ou SOS e selecionar seu comportamento. As origens podem ser alimentadas por caminhos compatíveis do RF Bridge, MQTT, Home Assistant, ESPHome ou de sensores gerenciados.",
            "bullet1": "Somente emergência exclui a origem da participação normal no alarme.",
            "bullet2": "Também sensor de alarme permite que a origem continue elegível para a avaliação normal dos modos, além da ativação de emergência.",
            "bullet3": "Origens desativadas, ausentes, desconhecidas ou inválidas não ganham autoridade de emergência.",
            "bullet4": "Uma leitura MQTT retida ou uma credencial desconhecida é rejeitada pelo seu próprio caminho de segurança e não se torna uma tentativa de PIN de emergência.",
            "warning": "Use Somente emergência para entradas dedicadas de pânico ou discretas, a menos que o comportamento normal de intrusão seja intencionalmente necessário."
          },
          "smartCard": {
            "title": "10. Configuração do Cartão de alarme inteligente",
            "body": "As configurações do Cartão de alarme controlam a visibilidade dos incidentes, as ações opcionais, um botão SOS visível de pressionar e segurar e gestos ocultos. São controles de apresentação e de entrada; o backend continua validando cada solicitação.",
            "bullet1": "Incidentes de SOS visíveis vêm ativados por padrão; incidentes de Coação discretos vêm ocultos por padrão.",
            "bullet2": "Os controles Reconhecer e Encerrar vêm ativados por padrão, mas só aparecem quando o incidente e a política do backend os permitem.",
            "bullet3": "O botão SOS visível vem desativado por padrão. Quando ativado, usa um toque longo confirmado, com padrão de três segundos.",
            "bullet4": "As ações de emergência ocultas vêm desativadas por padrão e podem usar um toque longo em um canto (superior esquerdo, superior direito, inferior esquerdo ou inferior direito), manter pressionado Desarmar ou manter pressionado um botão de PIN selecionado.",
            "bullet5": "Os toques longos ocultos têm padrão de três segundos e podem exigir uma etapa de confirmação.",
            "bullet6": "Os controles acionáveis protegidos por PIN continuam sujeitos ao estado atual do incidente e à autorização quando usados depois.",
            "warning": "Gestos ocultos não são segurança por obscuridade. Teste o risco de ativação acidental em cada layout de celular e tablet."
          },
          "hardware": {
            "title": "11. ESPHome e painéis de hardware",
            "body": "Painéis ESPHome gerenciados e outras integrações configuradas podem enviar uma intenção de SOS / Coação pelo pipeline normal de emergência do RUBISE. O painel fornece uma intenção; o RUBISE cuida da identidade, da autorização, do comportamento, da criação do incidente e do roteamento das notificações.",
            "bullet1": "Não coloque PINs reais, tags ou segredos de credenciais em YAML gerado, tópicos MQTT, logs ou rótulos de botões.",
            "bullet2": "Use controles distintos e um toque longo deliberado para as operações de SOS, Coação, reconhecer e encerrar.",
            "bullet3": "Confirme o comportamento offline, de reconexão, de pressionamento duplicado e de serviço indisponível antes de confiar no hardware.",
            "bullet4": "Um indicador de sucesso do hardware deve refletir o resultado do backend, e não apenas um botão pressionado localmente.",
            "example": "Um botão de pânico de parede envia uma intenção de SOS. O RUBISE cria o incidente e devolve o resultado aceito ou rejeitado pelo caminho do painel gerenciado."
          },
          "events": {
            "title": "12. Eventos do Home Assistant",
            "body": "Automações avançadas podem escutar eventos de ciclo de vida higienizados sem receber PINs nem segredos de credenciais.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "As automações não devem presumir que um evento foi revisado por uma pessoa. Adicione condições explícitas, evite loops e preserve a distinção entre Reconhecido e Encerrado."
          },
          "uses": {
            "title": "13. Usos recomendados",
            "body": "Use perfis de emergência apenas em situações em que um incidente persistente e um caminho de resposta deliberado sejam valiosos.",
            "bullet1": "Comunicação discreta de desarme forçado, com um PIN de Coação exclusivo e destinatários privados de confiança.",
            "bullet2": "Um botão de pânico deliberado que cria um incidente de SOS visível.",
            "bullet3": "Um botão médico ou de assistência com Somente incidente, quando o disparo normal do alarme não é apropriado.",
            "bullet4": "Uma entrada de emergência que dispara intencionalmente as sirenes e o alarme normal por meio de Disparar alarme.",
            "bullet5": "Um painel de parede gerenciado com controles explícitos de reconhecer e encerrar para responsáveis autorizados."
          },
          "unsafeUses": {
            "title": "14. Usos inseguros a evitar",
            "body": "O comportamento de emergência não deve ser associado a controles rotineiros, ruidosos ou ambíguos.",
            "bullet1": "Não use um PIN padrão fácil de adivinhar fora de testes controlados.",
            "bullet2": "Não envie notificações de Coação discretas a dispositivos não confiáveis, compartilhados ou exibidos de forma visível.",
            "bullet3": "Não use sensores de movimento comuns como entradas de pânico sem uma filtragem forte e um motivo claro.",
            "bullet4": "Não deixe um único toque acidental criar uma emergência; use toques longos deliberados ou hardware protegido.",
            "bullet5": "Não presuma que o reconhecimento resolve o perigo nem que a aceitação da notificação prova que uma pessoa a viu.",
            "bullet6": "Não crie automações do Home Assistant que encerrem incidentes automaticamente sem um processo de segurança verificado."
          },
          "setup": {
            "title": "15. Tutorial de configuração completa",
            "body": "Monte o fluxo de emergência a partir do envio de notificações para dentro e teste cada camada enquanto todos os afetados sabem que é um teste.",
            "bullet1": "Adicione e teste Dispositivos de notificação de confiança, grupos, idioma e comportamento de envio.",
            "bullet2": "Ative SOS / Coação e escolha comportamentos padrão separados para Coação e SOS.",
            "bullet3": "Altere todos os PINs de emergência que pretende usar; deixe desativados os tipos de PIN não utilizados.",
            "bullet4": "Escolha as políticas de parada da repetição e do escalonamento e verifique seus destinos.",
            "bullet5": "Configure deliberadamente a política de controle de incidentes e de encerramento por administrador.",
            "bullet6": "Adicione origens de emergência dedicadas e decida entre Somente emergência e Também sensor de alarme.",
            "bullet7": "Configure, se necessário, a visibilidade, os controles, os toques longos e os gestos ocultos do Cartão de alarme inteligente.",
            "bullet8": "Configure e valide as intenções do ESPHome ou do hardware sem embutir segredos.",
            "bullet9": "Envie testes de envio e depois crie, reconheça e encerre um incidente de teste identificado.",
            "bullet10": "Revise o Histórico de notificações, o Histórico do alarme e o Registro de auditoria da configuração antes de declarar o fluxo pronto.",
            "warning": "Avise todos os destinatários antes dos testes. Pânico sonoro e Disparar alarme podem ativar reações reais da residência."
          },
          "testing": {
            "title": "16. Tutorial de testes seguros",
            "body": "Comece com as notificações e com Somente incidente antes de testar o pânico visível ou um disparo normal do alarme.",
            "bullet1": "Confirme que o alarme está Desarmado e que há uma credencial de administrador confiável à disposição.",
            "bullet2": "Use o teste de envio do painel e verifique cada dispositivo previsto no Histórico de notificações.",
            "bullet3": "Crie um teste de Somente incidente, verifique Ativo, reconheça-o, verifique Reconhecido e depois encerre-o.",
            "bullet4": "Teste repetir até reconhecer e repetir até encerrar com um intervalo curto e seguro e depois restaure o intervalo desejado.",
            "bullet5": "Teste uma origem de hardware ou de cartão por vez e verifique seu perfil, comportamento, rótulo da origem e visibilidade do incidente.",
            "bullet6": "Só então teste Coação silenciosa, Pânico sonoro ou Disparar alarme com sirenes e reações controladas.",
            "warning": "Nunca faça um teste de Coação ou de pânico sem aviso. Os destinatários de emergência podem reagir como se o incidente fosse real."
          },
          "edgeCases": {
            "title": "17. Casos extremos",
            "body": "O tratamento de emergência continua conservador quando a configuração, a identidade, o estado ou o envio estão incompletos.",
            "bullet1": "Reconhecer pode interromper os lembretes, mas deixa o incidente sem solução.",
            "bullet2": "O escalonamento pode continuar após o reconhecimento, a menos que sua opção de parar ao reconhecer esteja ativada.",
            "bullet3": "A falha de um serviço de notificação não apaga nem encerra o incidente.",
            "bullet4": "Disparar alarme pode gerar tanto o fluxo de notificações de emergência quanto o de notificações normais de alarme Disparado.",
            "bullet5": "Incidentes de Coação discretos ficam ocultos no cartão, a menos que ativados explicitamente, mas continuam ativos no backend.",
            "bullet6": "Um PIN de controle de incidentes desativado não pode reconhecer nem encerrar pelo teclado normal.",
            "bullet7": "O acesso do controle de incidentes durante o bloqueio normal é negado, a menos que seja ativado separadamente.",
            "bullet8": "Limpar as entradas recentes da interface não apaga as evidências de auditoria nem do histórico do alarme.",
            "bullet9": "Uma ativação duplicada ou repetida atualiza o contexto de emergência ativo, em vez de autorizar ações não relacionadas.",
            "bullet10": "O Bloqueio de configuração protege as alterações de configurações, mas não substitui a autorização de emergência em tempo de execução."
          },
          "troubleshooting": {
            "title": "18. Solução de problemas",
            "body": "Acompanhe o fluxo em ordem: ativação global, origem ou PIN, comportamento selecionado, incidente ativo, resolução de destinos, envio por dispositivo e autorização do controle de incidentes.",
            "bullet1": "Sem incidente: confirme que SOS / Coação, o PIN ou a origem e seu perfil estão ativados.",
            "bullet2": "Incidente, mas sem mensagem no celular: confira os destinos configurados, os Dispositivos de notificação e o Histórico de notificações.",
            "bullet3": "Coação não visível no cartão: os incidentes discretos ficam ocultos por padrão; revise a configuração de exibição do cartão com segurança.",
            "bullet4": "Reconhecer ou Encerrar ausente: confira a visibilidade no cartão e a política can_acknowledge e can_clear do backend.",
            "bullet5": "PIN de administrador solicitado: o encerramento é protegido por administrador por padrão.",
            "bullet6": "A repetição continua após o reconhecimento: a repetição pode estar configurada até o encerramento, ou parar ao reconhecer pode estar desativado.",
            "bullet7": "Evento de escalonamento ausente: verifique se o escalonamento está ativado, se o atraso decorreu, se o incidente continuou sem solução e se a emissão de eventos está ativada.",
            "bullet8": "Pressionamento de hardware rejeitado: confira o resultado do painel gerenciado e os logs do backend; não confie apenas em um LED local."
          },
          "security": {
            "title": "19. Limites de segurança e privacidade",
            "body": "O RUBISE mantém a autorização de emergência e o estado dos incidentes no backend. Este guia e seu resumo ao vivo são somente leitura e nunca exibem PINs configurados, tags brutas, apelidos de credenciais, tokens de ação nem credenciais de notificação.",
            "bullet1": "Os PINs são verificados por caminhos protegidos do backend e não são devolvidos ao painel.",
            "bullet2": "Notificações e eventos contêm contexto higienizado, não credenciais brutas.",
            "bullet3": "Os registros de incidentes e de auditoria identificam responsáveis e origens seguros, quando disponíveis, sem expor segredos.",
            "bullet4": "Somente usuários de configuração autorizados devem acessar as configurações de emergência, os detalhes de incidentes ao vivo e os destinos de envio.",
            "bullet5": "Revise as saídas de backup, diagnóstico, MQTT, ESPHome e automação antes de compartilhá-las fora da residência.",
            "warning": "SOS / Coação é um auxílio de segurança local, não um serviço de emergência monitorado. Confirme como a ajuda real será acionada no seu local."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Abrir Modos",
          "sensors": "Abrir Sensores",
          "alarmHistory": "Abrir Histórico do alarme",
          "alarmScheduler": "Abrir Agendador do alarme",
          "alarmReactions": "Abrir Reações de alarme",
          "actionSchedules": "Abrir Agendamentos de ações",
          "smartArm": "Abrir Gatilhos de armação inteligente",
          "vacationSchedules": "Abrir Agendamentos de férias",
          "notificationHistory": "Abrir Histórico de notificações",
          "phoneDeparture": "Abrir configuração de Saída do celular",
          "tags": "Abrir Tags"
        },
        "title": "Ajuda de Receitas",
        "snapshot": {
          "current": "Visualização atual",
          "reactions": "Reações ativadas",
          "alarmSchedules": "Agendamentos de alarme ativados",
          "smartArm": "Regras de armação inteligente ativadas",
          "actionSchedules": "Agendamentos de ações ativados",
          "vacationSchedules": "Agendamentos de férias ativados"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Casos extremos",
            "bullet3": "As reinicializações não reproduzem chamadas de horário perdidas.",
            "bullet1": "Entidades excluídas ou indisponíveis bloqueiam ou fazem falhar sua ação, em vez de serem adivinhadas.",
            "bullet2": "Agendamentos sobrepostos podem ser executados os dois, a menos que seus limites de modo ou horários o impeçam.",
            "bullet5": "Chamadas duplicadas são protegidas quando possível, mas Receitas independentes continuam independentes.",
            "body": "As verificações em tempo de execução são intencionalmente conservadoras quando a configuração ou o estado do Home Assistant mudam inesperadamente.",
            "bullet4": "A proteção global de armação rejeita toda solicitação de armar, a menos que o estado atual do alarme seja Desarmado."
          },
          "overview": {
            "title": "1. O que as Receitas fazem",
            "bullet3": "As Reações de alarme executam ações quando ocorrem estados selecionados do ciclo de vida do alarme.",
            "bullet1": "O Agendador do alarme solicita uma ação de armar ou, opcionalmente, de desarmar em um horário configurado.",
            "bullet4": "Os Agendamentos de ações e de férias executam ações registradas do Home Assistant ou eventos de compatibilidade seguros.",
            "bullet2": "Os Gatilhos de armação inteligente solicitam a armação depois que uma regra de sensor ou de presença passa por suas salvaguardas.",
            "body": "As Receitas oferecem uma orquestração comum voltada ao alarme, sem exigir uma automação separada do Home Assistant para cada rotina."
          },
          "alarmReactions": {
            "title": "8. Reações de alarme",
            "bullet2": "As ações são executadas em ordem pelo executor de ações compartilhado.",
            "bullet1": "O rótulo explica a rotina; os chips de estado selecionados definem quando ela é executada.",
            "warning": "Evite loops quando uma ação de reação puder produzir outro evento selecionado do ciclo de vida.",
            "bullet3": "Uma reação não altera diretamente o estado do alarme, a menos que sua ação configurada chame explicitamente um serviço de alarme.",
            "body": "As Reações de alarme executam sua lista de ações quando o alarme entra em um dos estados selecionados do ciclo de vida, incluindo armado, desarmado, disparado, pendente ou estados de SOS configurados."
          },
          "actionSchedules": {
            "title": "9. Agendamentos de ações",
            "bullet2": "As ações finais noturnas são executadas no dia seguinte.",
            "warning": "Testar executa as ações configuradas em destinos reais do Home Assistant.",
            "bullet3": "Somente as ações finais configuradas são executadas; o RUBISE não deduz como reverter cada chamada de serviço.",
            "bullet1": "Nome, estado ativado, dias da semana, horário de início e de término e limite opcional de modo de alarme controlam a elegibilidade.",
            "body": "Os Agendamentos de ações executam uma lista de ações iniciais em um horário fixo e podem executar ações finais ao término de um intervalo de tempo."
          },
          "troubleshooting": {
            "title": "17. Solução de problemas",
            "bullet5": "Ação duplicada: procure Receitas e automações do Home Assistant sobrepostas.",
            "bullet1": "Sem próxima execução: confira o estado ativado, os dias da semana, o horário e o status do agendador.",
            "bullet4": "Horário local errado: confira o fuso horário do Home Assistant e a configuração de exibição do relógio do painel.",
            "bullet3": "A ação falhou: confirme que o destino ainda existe e que o serviço ou os dados do evento são válidos.",
            "bullet2": "Armação bloqueada: confira o estado atual do alarme, a disponibilidade do modo, a política de PIN, os sensores e as condições.",
            "body": "Quando uma receita não é executada, siga nesta ordem: a ativação salva, o agendamento ou gatilho, as salvaguardas em tempo de execução, a resolução do destino e o último resultado."
          },
          "scheduleConcepts": {
            "title": "4. Conceitos de agendamento",
            "bullet3": "Os limites de modo são verificados no momento da execução.",
            "bullet1": "As configurações de ativação e de dias da semana devem, as duas, permitir a execução.",
            "warning": "Verifique o fuso horário do Home Assistant antes de confiar em agendamentos sem supervisão.",
            "bullet4": "Execuções perdidas durante uma reinicialização ou queda não são reproduzidas automaticamente.",
            "bullet2": "Um intervalo noturno começa no dia selecionado e termina na manhã seguinte.",
            "body": "Os agendamentos usam o horário local do Home Assistant. Os horários armazenados continuam no formato de 24 horas, mesmo quando o painel exibe um relógio de 12 horas."
          },
          "vacationSchedules": {
            "title": "10. Agendamentos de férias",
            "bullet3": "As ações de início e de término continuam explícitas, inclusive em janelas noturnas.",
            "warning": "Desative ou limpe Ligado manualmente quando uma substituição temporária não for mais necessária.",
            "bullet2": "Pode-se exigir somente o modo Férias quando a rotina não deve ser executada em outros modos de alarme.",
            "bullet1": "Ligado manualmente é uma substituição deliberada e é separado da janela de agendamento calculada.",
            "body": "Os Agendamentos de férias oferecem janelas recorrentes semelhantes a datas para rotinas que só devem ser executadas em dias e horários selecionados."
          },
          "examples": {
            "title": "13. Exemplos práticos",
            "bullet1": "Armar (ausente) todo fim de tarde de dias úteis com uma entrada do Agendador do alarme.",
            "bullet2": "Solicitar Armar (ausente) depois que um sensor estável de saída final fechar, usando a armação inteligente.",
            "bullet4": "Executar uma cena de iluminação em horários fixos, como ao pôr do sol, usando um Agendamento de ações.",
            "bullet3": "Ligar luzes selecionadas quando o alarme passar a Disparado, usando uma Reação de alarme.",
            "bullet5": "Usar um Agendamento de férias para rotinas de aparência de casa ocupada enquanto o modo Férias está ativo.",
            "body": "Comece com uma rotina restrita, verifique-a e só então adicione mais condições ou destinatários."
          },
          "statusResults": {
            "title": "12. Status e resultados",
            "bullet1": "Desativado significa que a regra salva continua disponível, mas não pode ser executada.",
            "bullet2": "Bloqueado ou ignorado explica por que nenhuma ação solicitada foi aplicada.",
            "bullet4": "Use o Histórico do alarme e o Histórico de notificações para obter evidências relacionadas do ciclo de vida e do envio.",
            "bullet3": "Um resultado de ação bem-sucedido significa que o pipeline configurado aceitou a solicitação; confira o estado do destino no Home Assistant para saber sua condição final.",
            "body": "As linhas das Receitas mostram a ativação salva e dados de execução, como próxima execução, última execução, último resultado, atraso pendente, pronto, bloqueado, ignorado ou desativado."
          },
          "safeTesting": {
            "title": "16. Fluxo de testes seguros",
            "bullet2": "Use testes de simulação quando disponíveis e leia cada bloqueio.",
            "bullet1": "Mantenha a receita desativada enquanto verifica os campos e os destinos.",
            "bullet4": "Verifique o horário noturno, o fuso horário, os limites de modo e o comportamento após reinicializações.",
            "bullet5": "Ative a receita final somente depois que seu resultado e histórico forem compreensíveis.",
            "bullet3": "Em testes com ações reais, escolha um destino inofensivo e acompanhe o estado e os logs do Home Assistant.",
            "body": "Teste novas rotinas em uma janela controlada, com um destino observável, antes de ativar a execução sem supervisão."
          },
          "actions": {
            "title": "3. Tipos de ação e segurança",
            "bullet1": "Prefira destinos registrados, pois o RUBISE pode validá-los e descrevê-los com clareza.",
            "bullet2": "IDs de entidade manuais servem para destinos que não estão listados e devem corresponder exatamente ao Home Assistant.",
            "warning": "O teste de uma ação manual pode acionar um dispositivo real, executar um script ou emitir um evento real.",
            "bullet3": "Os dados de eventos personalizados devem ser JSON válido e não devem conter PINs, tokens nem credenciais.",
            "body": "As ações das Receitas podem controlar um destino registrado do Home Assistant, chamar um serviço compatível, ativar uma cena ou um script ou emitir um evento personalizado."
          },
          "phoneDeparture": {
            "title": "7. Armação por saída do celular",
            "bullet3": "O mapa ao vivo serve apenas para diagnóstico e nunca decide se o alarme pode armar.",
            "bullet2": "O roteamento das notificações, a atualização dos dados, a prontidão da zona Em casa e as condições de Não armar devem ser satisfeitos.",
            "warning": "A atualização da localização do Companion é feita no melhor esforço. Dados de presença desatualizados ou indisponíveis bloqueiam por segurança.",
            "body": "Os perfis de Saída do celular usam o estado de pessoa ou de rastreador de dispositivo do Home Assistant como autoridade para as transições de Em casa e Ausente.",
            "bullet1": "Os perfis podem monitorar, enviar um aviso de Armação rápida ou solicitar a armação automática após um período de tolerância.",
            "bullet4": "A Saída do celular nunca desarma e não pode alterar um alarme que já está armado, pendente, armando, disparado, desconhecido ou indisponível."
          },
          "haAutomations": {
            "title": "2. Receitas e automações do Home Assistant",
            "bullet1": "Use Receitas quando os campos visíveis descrevem a rotina inteira.",
            "warning": "Evite executar a mesma rotina nos dois sistemas, a menos que a execução duplicada seja intencional.",
            "body": "As Receitas são atalhos mantidos para rotinas comuns de alarme. Não substituem as automações do Home Assistant.",
            "bullet2": "Use automações do Home Assistant para ramificações complexas, templates, limites numéricos, novas tentativas, longas cadeias de ações ou integrações não representadas aqui."
          },
          "tests": {
            "title": "11. Comportamento de testes e execuções manuais",
            "body": "Testar não significa a mesma coisa em todas as áreas das Receitas.",
            "bullet2": "O teste do Agendador do alarme segue o pipeline normal do alarme e pode alterar o estado do alarme.",
            "bullet3": "Os testes de Reações de alarme, Agendamentos de ações e Agendamentos de férias executam ações reais configuradas.",
            "bullet1": "O teste de regras de armação inteligente e a verificação de prontidão ou simulação da Saída do celular são simulações e não armam.",
            "warning": "Antes de testar, identifique todos os destinos e garanta que sirenes, fechaduras, portas, iluminação e moradores estejam preparados."
          },
          "limits": {
            "title": "18. Limites e orientações avançadas",
            "bullet2": "Elas não reproduzem agendamentos perdidos após uma indisponibilidade.",
            "bullet4": "Mova a lógica avançada para automações do Home Assistant e mantenha um único responsável claro para cada rotina.",
            "body": "As Receitas privilegiam rotinas visíveis e previsíveis em vez de uma linguagem de automação de uso geral.",
            "bullet1": "Elas não oferecem templates arbitrários, loops, grafos de ramificação nem novas tentativas garantidas.",
            "bullet3": "Elas não deduzem a propriedade, não revertem ações e não contornam a autorização nem as verificações de segurança do alarme."
          },
          "connections": {
            "title": "14. Conexões com o resto do RUBISE",
            "bullet1": "Os rótulos e a disponibilidade dos modos vêm de Modos.",
            "bullet2": "As origens da armação inteligente vêm de Sensores gerenciados e do seu estado atual.",
            "bullet3": "Os resultados e avisos da Saída do celular usam os dispositivos e grupos de notificação configurados.",
            "bullet4": "O Histórico do alarme explica as transições de estado; o Histórico de notificações explica as tentativas de envio e as confirmações de recebimento.",
            "body": "As Receitas reutilizam Modos, Sensores, Usuários, Notificações, destinos de ação, histórico e o pipeline canônico do alarme já existentes."
          },
          "smartArm": {
            "bullet2": "A armação inteligente só arma e nunca desarma.",
            "bullet1": "Os modelos são pontos de partida; revise todos os campos gerados.",
            "bullet3": "Um atraso pendente é cancelado quando a regra deixa de se qualificar.",
            "warning": "Use origens estáveis e intencionais, não sensores que oscilam com frequência ou ativam acidentalmente.",
            "bullet4": "O avaliador de teste é uma simulação e informa se a regra solicitaria a armação.",
            "body": "A armação inteligente observa um sensor gerenciado configurado e pode solicitar um modo de armação depois que seu gatilho, atraso, agendamento, política de PIN, condições e intervalo entre execuções são satisfeitos.",
            "title": "6. Gatilhos de armação inteligente"
          },
          "alarmScheduler": {
            "warning": "Testar uma entrada do Agendador do alarme pode armar ou desarmar o alarme real.",
            "bullet2": "O desarme agendado é deliberadamente opcional, pois reduz a segurança.",
            "bullet3": "A disponibilidade normal dos modos, as verificações de sensores, a autorização e as proteções do estado atual continuam valendo.",
            "bullet1": "Nome, estado ativado, ação, horário, dias da semana, política de PIN, intervalo entre execuções e ações opcionais de sucesso definem cada entrada.",
            "body": "O Agendador do alarme envia, pelo pipeline normal do alarme, uma solicitação de Armar (em casa), Armar (ausente), Armar (noite), Armar (férias), Armar (bypass personalizado) ou um Desarmar explicitamente permitido.",
            "title": "5. Agendador do alarme"
          },
          "tags": {
            "title": "19. Tags",
            "body": "Uma tag é um adesivo ou código impresso que arma, desarma ou executa ações quando alguém o lê com um celular ou painel de alarme.",
            "bullet1": "Uma tag nunca prova quem a leu. Para armar e desarmar ainda é preciso um PIN, uma tag pessoal ou o celular da própria pessoa.",
            "bullet2": "Escolha para cada tag se, em um painel de alarme, qualquer pessoa pode executar as ações dela ou se o painel pergunta antes quem é.",
            "bullet3": "Se o alarme recusar a solicitação, as outras ações da tag também não são executadas.",
            "bullet4": "Se perder uma tag, substitua-a aqui. O adesivo ou a etiqueta antiga para de funcionar quando você salvar.",
            "warning": "Quem vê um código impresso pode copiá-lo. Para fechaduras, portas de garagem e portões, deixe o painel perguntar quem é."
          }
        },
        "snapshotTabs": {
          "reactions": "Reações de alarme",
          "action_schedules": "Agendamentos de ações",
          "vacation_schedules": "Agendamentos de férias",
          "alarm_scheduler": "Agendador do alarme",
          "smart_arm": "Gatilhos de armação inteligente",
          "tags": "Tags"
        },
        "openAria": "Abrir ajuda de Receitas",
        "intro": "Entenda os agendamentos e as ações do RUBISE voltados ao alarme, escolha a ferramenta certa e teste as alterações sem surpresas.",
        "safetyNote": "Alguns testes de Receitas executam ações reais, e os testes do Agendador do alarme podem alterar o estado do alarme. Leia a seção de testes antes de usar Testar."
      },
      "devices": {
        "related": {
          "mqtt": "Abrir Gerenciador MQTT",
          "rfBridge": "Abrir RF Bridge",
          "sensors": "Abrir Sensores",
          "esphome": "Abrir Gerenciador ESPHome",
          "alarmSensors": "Abrir Sensores de alarme",
          "alarmActions": "Abrir Ações de alarme",
          "eventSources": "Abrir Origens de eventos",
          "sensorAlerts": "Abrir Alertas de sensores",
          "notifications": "Abrir Notificações",
          "notificationDevices": "Abrir Dispositivos de notificação",
          "recipes": "Abrir Receitas"
        },
        "title": "Ajuda dos dispositivos",
        "snapshotTabs": {
          "inputs": "Sensores de alarme",
          "outputs": "Ações de alarme",
          "events": "Origens de eventos",
          "mobile": "Dispositivos de notificação"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Casos extremos",
            "bullet3": "Origem duplicada: dois vínculos para um mesmo sensor físico podem gerar atividade repetida.",
            "bullet5": "Mudança no esquema de eventos personalizados: atualize os mapeamentos de campos e teste novamente antes de ativar consequências do alarme.",
            "warning": "Excluir uma entidade do Home Assistant não remove automaticamente todas as referências do RUBISE ao sensor gerenciado ou ao destino de ação.",
            "bullet4": "Entidade restaurada: verifique a propriedade da origem antes de reconectar, para que um espelho interno não seja confundido com uma origem externa.",
            "bullet2": "Dispositivo removido: desative ou exclua seu registro gerenciado do RUBISE depois de confirmar que nenhuma Receita, zona ou regra ainda o referencia.",
            "bullet1": "Entidade renomeada: atualize ou recrie o vínculo; o ID antigo da entidade não vira automaticamente o novo em todos os registros salvos.",
            "body": "Os registros de entidades e as integrações físicas mudam com o tempo. O RUBISE preserva a configuração salva, então referências obsoletas exigem uma revisão deliberada."
          },
          "alarmSensors": {
            "title": "4. Sensores de alarme",
            "bullet1": "Criar novo sensor dá à entidade um novo ID de sensor gerenciado e um novo nome de exibição.",
            "bullet3": "Escolha o tipo de sensor pelo comportamento físico, não apenas pelo nome da entidade.",
            "bullet5": "Depois de conectar, confira em Sensores o estado ativado, os vínculos e a propriedade da origem.",
            "bullet4": "Use somente alerta quando a atividade deve alimentar Alertas de sensores sem disparar o alarme armado.",
            "example": "Para binary_sensor.front_door, crie um sensor de Porta, atribua-o a Entrada e teste as transições de fechado para aberto com o alarme desarmado.",
            "bullet2": "Vincular a sensor existente associa a entidade a um registro gerenciado que já representa a mesma origem física.",
            "warning": "Não conecte o mesmo contato físico por várias origens ativas, a menos que os eventos duplicados sejam tratados intencionalmente.",
            "body": "Conectar um binary_sensor externo cria ou vincula um sensor gerenciado do RUBISE com um vínculo ha_entity_state. O vínculo converte as mudanças de estado do Home Assistant em atividade normalizada para zonas, modos, histórico e Alertas de sensores."
          },
          "alarmActions": {
            "title": "5. Ações de alarme",
            "bullet1": "Luzes e interruptores normalmente aceitam ligar, desligar e alternar.",
            "bullet4": "Ações de destrancar e de sirene são marcadas como arriscadas e podem exigir confirmação.",
            "bullet3": "Sirenes podem expor tom, duração e volume; ativar uma é um teste real de alto impacto.",
            "example": "Registre uma luz do corredor e, em Receitas, use uma Reação de alarme para ligá-la somente quando ocorrer Disparado.",
            "warning": "A ação Testar pode chamar o serviço real do Home Assistant. Avise os ocupantes e escolha um estado inofensivo antes de testar.",
            "bullet5": "Uma alternativa de serviço manual é avançada, pode não ser testável e deve usar exatamente o domínio, o serviço e o ID da entidade.",
            "bullet2": "Scripts são executados, cenas são ativadas, botões são pressionados, fechaduras trancam ou destrancam, e persianas e coberturas abrem, fecham ou param, quando houver suporte.",
            "body": "Ações de alarme registra destinos que as Receitas podem controlar após eventos de alarme ou agendamentos. A detecção de recursos limita cada destino às ações compatíveis com seu domínio do Home Assistant e seus indicadores de recursos."
          },
          "eventSources": {
            "title": "6. Origens de eventos",
            "example": "Mapeie event.doorbell para um sensor gerenciado Campainha e aceite apenas o tipo de evento press.",
            "bullet1": "Vincule cada fonte a um sensor gerenciado existente ou crie um sensor de destino com nome claro.",
            "bullet4": "Mapeamentos inativos podem criar um evento inativo normalizado separado quando a origem fornece um.",
            "bullet3": "Para eventos do barramento, o ID do sensor mapeado é obrigatório; destinos ausentes ou desconhecidos são descartados com segurança.",
            "bullet2": "Para entidades de evento, selecione os tipos de evento aceitos quando apenas alguns toques ou gestos devem contar.",
            "warning": "Os formatos de conteúdo dos eventos pertencem à integração de origem e podem mudar. Teste após atualizar essa integração.",
            "body2": "Uma origem de evento externa manual escuta exatamente um nome de evento do barramento do Home Assistant e mapeia campos selecionados do conteúdo para o ID do sensor, nome, tipo, estado e carimbo de data e hora.",
            "body": "Uma entidade de evento do Home Assistant representa uma ocorrência pontual, como o toque de um botão ou de uma campainha. O RUBISE detecta a mudança de seu carimbo de data e hora e pode filtrar opcionalmente o atributo event_type antes de criar a atividade de sensor normalizada."
          },
          "troubleshooting": {
            "title": "15. Solução de problemas",
            "bullet7": "Visualização desatualizada: confira o status de sincronização e resolva qualquer alteração não salva ou conflito visível.",
            "bullet3": "Entrada inativa: confirme que a entidade muda de estado e que o sensor gerenciado e o vínculo estão ativados.",
            "bullet2": "Grupo de origem errado: confira a origem e o vínculo do sensor gerenciado em Sensores ou em seu gerenciador de origem.",
            "bullet5": "Evento ignorado: confirme o nome exato do evento, o filtro de tipo de evento, o mapeamento do ID do sensor e os campos do conteúdo.",
            "bullet4": "Ação indisponível: confira o registro de recursos, os indicadores de recursos, a disponibilidade da entidade e o serviço exato.",
            "body": "Siga a cadeia da integração responsável até o estado do Home Assistant, a descoberta do RUBISE, o vínculo salvo, a política e a ação final.",
            "bullet1": "Entidade ausente: atualize, confirme que ela existe no Home Assistant e verifique se seu domínio é compatível com a visão de descoberta correspondente.",
            "bullet6": "Notificação ausente: teste o dispositivo final em Notificações e confira no Histórico de notificações se consta Aceita, Falhou ou Ignorada."
          },
          "overview": {
            "title": "1. O que Dispositivos faz",
            "bullet2": "Ações de alarme registram entidades controláveis do Home Assistant para as Receitas.",
            "bullet1": "Sensores de alarme conectam entradas de atividade ao pipeline de sensores gerenciados.",
            "bullet3": "Origens de eventos transformam eventos pontuais do Home Assistant em atividade de sensor gerenciada.",
            "bullet4": "Dispositivos de notificação registram serviços notify de celulares, serviços notify manuais ou destinos de eventos personalizados do Home Assistant.",
            "example": "Um sensor de abertura de porta pode ser descoberto aqui, conectado como Sensor de alarme, atribuído a uma zona e então avaliado pelos modos de armação ativados.",
            "body": "Dispositivos descobre entidades compatíveis que já existem no Home Assistant e ajuda a conectá-las ao RUBISE. Não substitui a integração responsável pelo dispositivo físico.",
            "body2": "Após a configuração inicial, gerencie os registros de sensores de alarme em Sensores, as ações em Receitas, o roteamento de notificações em Notificações e o hardware específico de cada origem no Gerenciador MQTT, no RF Bridge ou no Gerenciador ESPHome."
          },
          "notificationDevices": {
            "title": "7. Dispositivos de notificação",
            "bullet3": "Destinos de entidade notify chamam uma entidade notify.* descoberta pelo caminho de ação notify compatível. São úteis para integrações que expõem entidades em vez de serviços individuais.",
            "bullet5": "Saídas de evento disparam um evento configurado do Home Assistant com um envelope limitado e versionado, para automações e pontes externas; elas não são dispositivos de push.",
            "warning": "O fato de o Home Assistant aceitar uma chamada de serviço notify não prova que um celular exibiu ou que uma pessoa leu a mensagem. Para outros tipos de destino, a aceitação também confirma apenas que o Home Assistant aceitou a solicitação de serviço, ação ou evento.",
            "bullet1": "Destinos Mobile App usam serviços notify.mobile_app_* e podem oferecer ações, comportamento de envio da plataforma e eventos de confirmação de recebimento do Companion.",
            "bullet4": "Destinos de serviço notify legado preservam a compatibilidade com serviços notify instalados que não podem ser representados como entidade notify.",
            "bullet2": "Destinos de push HTML5 do navegador usam o serviço notify HTML5 do Home Assistant. O estado do navegador e das permissões afeta o envio; confirmações de recebimento exclusivas do Companion e ações de celular não estão disponíveis.",
            "example": "Descubra aqui um celular Companion, um destino de navegador HTML5 ou uma entidade notify; configure e teste o destino e abra Notificações somente quando precisar de grupos, rotas de eventos, modelos ou Histórico.",
            "body": "Dispositivos de notificação registra destinos de envio usando um modelo único e compartilhado do RUBISE. Os destinos compatíveis incluem serviços do Companion App Mobile App, push HTML5 do navegador, entidades notify, serviços notify legados e Saídas de evento do Home Assistant. O registro não adiciona automaticamente um destino a todas as regras de notificação.",
            "bullet8": "Use o fluxo de Teste do destino e confira o transporte, a política efetiva e o resultado da confirmação de recebimento antes de confiar no roteamento de alarme, SOS ou Alertas de sensores.",
            "bullet7": "Configure cada destino aqui: ativação, idioma, comportamento padrão e por gravidade, volume forçado, confirmações de recebimento, escalonamento e diagnósticos da plataforma usam a configuração canônica de Notificações.",
            "bullet6": "A descoberta automática registra metadados de propriedade do Home Assistant e evita mesclar silenciosamente destinos que apenas têm nomes parecidos.",
            "body2": "Cada destino declara seus recursos. O RUBISE mantém consistentes o roteamento, o idioma, os modelos, os grupos e o Histórico, e ativa somente os recursos que o transporte selecionado pode oferecer com segurança.",
            "bullet12": "Grupos, roteamento de eventos, modelos, propriedade da política de escalonamento e histórico de envios permanecem em Notificações. Esta página edita o registro do destino sem duplicar esses armazenamentos.",
            "bullet10": "Destinos de navegador HTML5 incluem orientações de reparo, nova verificação, recarga da integração, teste e substituição explícita. A aceitação do serviço não prova que o navegador exibiu a notificação.",
            "bullet9": "Para um dispositivo Companion pessoal, atribua um usuário do RUBISE e revise a aprovação segura, o PIN alternativo, a política padrão de ações protegidas, os ajustes por ação e a prontidão. Dispositivos compartilhados ou somente de notificação não podem se passar por um usuário.",
            "bullet11": "Remover do RUBISE é reversível e suprime a nova descoberta. Restaurar devolve o destino desativado; ative-o deliberadamente depois de revisar as rotas recuperadas. A exclusão permanente mantém as regras de supressão do ciclo de vida documentadas pelo RUBISE."
          },
          "examples": {
            "title": "12. Exemplos comuns de configuração",
            "bullet4": "Luz de alarme: registre uma luz e adicione uma reação Disparado em Receitas.",
            "bullet1": "Sensor de abertura de porta: conecte binary_sensor.entry_door, escolha Porta, atribua Entrada e configure um atraso de entrada.",
            "bullet5": "Evento de campainha: mapeie uma entidade de evento para uma origem gerenciada e use um fluxo somente de notificação.",
            "body": "Comece com uma entrada e uma saída inofensiva, verifique o caminho completo e só então adicione mais dispositivos.",
            "bullet2": "Movimento: conecte um sensor binário de movimento, atribua Interior e ative essa zona apenas nos modos adequados.",
            "example": "Teste a origem no Home Assistant, conecte-a em Dispositivos, verifique-a em Sensores, atribua sua política e, por fim, execute um teste completo controlado.",
            "bullet3": "Aviso de vazamento: conecte um sensor binário de umidade e use Alertas de sensores ou o comportamento somente alerta quando ele nunca deve disparar o alarme de intrusão."
          },
          "discovery": {
            "title": "2. Descoberta e propriedade",
            "bullet1": "Sensores MQTT são gerenciados no Gerenciador MQTT.",
            "bullet2": "Sensores do RF Bridge, integrados ou externos, são gerenciados no RF Bridge.",
            "bullet3": "Vínculos de entidades do Home Assistant e registros gerenciados personalizados são gerenciados em Sensores.",
            "bullet4": "Os espelhos criados pelo RUBISE ficam agrupados separadamente para não serem conectados uma segunda vez.",
            "bullet5": "A descoberta não tira a propriedade da integração do Home Assistant que criou a entidade.",
            "warning": "Não vincule um espelho do RUBISE de volta ao RUBISE. Use a ação de gerenciamento da origem exibida ao lado da linha.",
            "example": "Um sensor binário integrado do RF Bridge é apenas informativo em Dispositivos, porque o sensor gerenciado correspondente já existe no RF Bridge e em Sensores.",
            "body": "Atualizar lê os estados ao vivo do Home Assistant e os metadados do registro. O RUBISE classifica as origens gerenciadas a partir dos dados salvos de origem e de vínculo antes de usar metadados de entidade de menor confiança."
          },
          "safeTesting": {
            "title": "14. Lista de verificação para testes seguros",
            "bullet1": "Verifique primeiro o estado ou o evento da entidade de origem no Home Assistant.",
            "bullet4": "Para notificações, envie para um dispositivo de teste antes de testar grupos.",
            "bullet2": "Conecte um dispositivo e confirme seu registro gerenciado e a propriedade da origem.",
            "bullet6": "Depois, revise o Histórico do alarme, o Histórico de notificações e os diagnósticos da origem.",
            "bullet3": "Para ações, escolha um estado de destino inofensivo e evite destrancar, sirene ou scripts destrutivos.",
            "body": "Teste com o alarme desarmado, as pessoas informadas e um método de desarmar conhecido à disposição.",
            "warning": "A janela de Ajuda de Dispositivos é somente leitura, mas os controles de Teste em outros lugares podem executar chamadas de serviço reais.",
            "bullet5": "Para entradas de alarme, arme um modo controlado, percorra o atraso previsto e desarme antes de escalar."
          },
          "compatibility": {
            "title": "3. Entidades compatíveis do Home Assistant",
            "bullet2": "Origens de eventos usam entidades event.*; origens de eventos externas também podem escutar um evento nomeado do barramento do Home Assistant.",
            "bullet1": "A classe de dispositivo do Home Assistant altera o significado e a exibição, mas não prova que um sensor é seguro para uso em alarmes.",
            "bullet3": "Entidades indisponíveis e desconhecidas continuam visíveis para diagnóstico, mas não devem ser usadas até que a integração responsável esteja funcionando corretamente.",
            "example": "Um sensor numérico de temperatura não é diretamente uma entrada de alarme. Crie um auxiliar Limite (Threshold) ou um sensor binário de template no Home Assistant e conecte esse sensor binário.",
            "body2": "A descoberta automática de ações lista entidades light, switch, button, select, number, script, scene e siren. O registro de recursos também pode modelar destinos lock, cover, fan, input_boolean e media_player quando registrados por fluxos compatíveis ou manuais.",
            "body": "A descoberta de entradas de alarme aceita entidades binary_sensor. Ela reconhece as classes de dispositivo porta, abertura, movimento, janela, porta de garagem, presença, fumaça, umidade, vibração, gás, monóxido de carbono, violação, fechadura, som, problema, segurança e bateria, enquanto os demais sensores binários continuam disponíveis para análise manual deliberada."
          },
          "manualFallbacks": {
            "title": "8. Adições manuais e alternativas",
            "bullet1": "Adicionar sensor de alarme manual aceita o ID exato de uma entidade binary_sensor.",
            "bullet4": "Origens de eventos manuais exigem um nome de evento exato e mapeamentos de campos explícitos.",
            "bullet2": "Destinos de ação manuais exigem o caminho exato da entidade ou do serviço e devem ser testados com cautela.",
            "bullet3": "Serviços notify manuais omitem o prefixo notify. quando é assim que o formulário descreve o ID do serviço.",
            "warning": "Nunca cole tokens de acesso, senhas, PINs, valores de tags, segredos de webhook ou credenciais do broker em nomes ou dados de eventos.",
            "bullet5": "Uma entrada manual continua dependendo da integração do Home Assistant responsável e pode ficar indisponível se essa entidade ou serviço for renomeado.",
            "example": "Se um serviço notify compatível estiver instalado, mas não for descoberto, adicione o serviço notify exato e envie um teste de baixo risco em Notificações.",
            "body": "As adições manuais existem para entidades ou serviços que a descoberta segura não consegue classificar. Exigem identificadores exatos e não ignoram a validação normal."
          },
          "statesTesting": {
            "title": "11. Estados, disponibilidade e testes",
            "bullet2": "Confirme que as entidades de evento são atualizadas a cada toque ou gesto previsto.",
            "bullet4": "Confirme que os serviços de notificação estão ativados e teste cada dispositivo final resolvido.",
            "bullet5": "Repita os testes após renomear entidades, recarregar integrações, atualizar firmware ou alterar o registro.",
            "bullet1": "Confirme nas Ferramentas do desenvolvedor do Home Assistant que os sensores binários alternam entre desligado e ligado antes de conectá-los.",
            "bullet3": "Confirme que os destinos de ação expõem a ação compatível esperada e verifique os avisos antes de testar.",
            "example": "Uma porta exibida como indisponível deve ser reparada na integração responsável antes de testar os modos do alarme.",
            "body": "O estado de uma entidade do Home Assistant é um dado operacional ao vivo. O RUBISE não torna confiável uma entidade indisponível só por registrá-la."
          },
          "limits": {
            "title": "16. Limites e orientações avançadas do Home Assistant",
            "bullet1": "Somente entidades binary_sensor são entradas de alarme diretas neste fluxo de Dispositivos.",
            "bullet3": "Eventos personalizados e alternativas de serviço manual exigem conhecimento avançado do Home Assistant.",
            "bullet4": "Use os auxiliares Limite (Threshold) ou Template do Home Assistant para normalizar dados não suportados antes de chegarem ao RUBISE.",
            "bullet5": "Use o Gerenciador MQTT, o RF Bridge ou o Gerenciador ESPHome para a configuração e os diagnósticos específicos de cada origem.",
            "bullet2": "A descoberta é baseada em domínio e não garante que um dispositivo físico seja adequado para uso em segurança.",
            "bullet6": "O RUBISE não corrige a cobertura de rádio, o envio de push para celulares, o firmware dos dispositivos nem integrações indisponíveis do Home Assistant.",
            "example": "Mantenha transformações complexas em auxiliares ou automações do Home Assistant e exponha ao RUBISE um sensor binário, evento ou contrato de serviço pequeno e estável.",
            "body": "Dispositivos oferece intencionalmente uma configuração inicial segura, não um editor universal de entidades nem um construtor de automações. O Home Assistant continua responsável por integrações, auxiliares, templates, alterações no registro de entidades e disponibilidade de serviços."
          },
          "unsupportedData": {
            "title": "10. Tornar compatíveis dados não suportados",
            "bullet3": "Atribua uma classe de dispositivo de sensor binário adequada para que o Home Assistant apresente ligado e desligado de forma significativa.",
            "bullet1": "Use um auxiliar Limite (Threshold) quando um sensor numérico deve ficar ativo acima ou abaixo de um valor.",
            "bullet2": "Use um sensor binário de template para condições que envolvam várias entidades ou estados fora do padrão.",
            "bullet4": "Use delay_on ou delay_off em um sensor binário de template quando o ruído da origem exigir uma estabilização intencional.",
            "warning": "O RUBISE usa o estado do sensor binário que recebe. Um limite ou template incorreto pode gerar alarmes falsos ou esconder uma condição real.",
            "body": "As entradas de alarme do RUBISE são origens binárias de atividade. Converta dados numéricos, de texto ou compostos em um sensor binário significativo do Home Assistant antes de conectá-los.",
            "example": "Padrão YAML atual do Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Prefira o auxiliar Limite (Threshold) quando um único limite numérico for suficiente."
          },
          "customEvents": {
            "title": "9. Saídas de evento e automações de compatibilidade",
            "bullet1": "Use um nome de evento estável em minúsculas que siga as regras de validação do projeto e documente o listener responsável por ele.",
            "bullet3": "A saída mínima omite detalhes opcionais para integrações que precisam apenas do contexto de roteamento e resultado; a saída padrão fornece os campos normais e seguros para solução de problemas.",
            "bullet4": "Os consumidores do evento devem validar a versão do esquema e os campos antes de agir, e devem ignorar campos que não entendem.",
            "example": "Crie um destino de Saída de evento, escute seu evento em uma automação do Home Assistant, valide a versão do envelope e encaminhe apenas os campos exigidos pelo destino.",
            "warning": "Não encaminhe o envelope completo do evento a um sistema não confiável. Mesmo o contexto de notificação com dados ocultados pode revelar informações da residência, do alarme, de incidentes ou de destinatários.",
            "bullet2": "O envelope canônico é versionado e limitado. Ele identifica o evento, a categoria, o instantâneo do destino, o conteúdo renderizado, a política, o contexto seguro e o carimbo de data e hora, sem expor segredos de ações executáveis.",
            "body": "Saídas de evento permitem que o RUBISE emita um evento do barramento do Home Assistant para uma automação ou ponte de compatibilidade. Usam o mesmo modelo de roteamento de notificações, mas não chamam um celular, navegador ou serviço notify.",
            "bullet5": "Mantenha os consumidores idempotentes, pois reinicializações, novas tentativas ou eventos duplicados de origem podem afetar fluxos externos.",
            "body2": "Escolha o modo direto para o nome de evento configurado ou o modo compartilhado para um evento de saída comum do RUBISE. As predefinições padrão e mínima controlam quanto contexto seguro é incluído."
          }
        },
        "openAria": "Abrir a ajuda de Dispositivos",
        "snapshot": {
          "notifications": "Destinos de notificação",
          "current": "Visualização atual de Dispositivos",
          "inputs": "Sensores binários descobertos",
          "events": "Entidades de evento descobertas",
          "outputs": "Entidades de ação descobertas"
        },
        "intro": "Saiba como o RUBISE descobre as entidades do Home Assistant e conecta sensores de alarme, destinos de ações, origens de eventos e destinos de notificação.",
        "safetyNote": "Dispositivos é um hub de integração inicial. Conectar uma entidade altera a configuração do RUBISE, mas este guia somente leitura nunca salva, testa nem controla um dispositivo."
      },
      "sensors": {
        "related": {
          "modes": "Abrir Modos",
          "rfBridge": "Abrir o RF Bridge",
          "sos": "Abrir SOS / Coação",
          "zones": "Abrir Zonas",
          "sensorAlerts": "Abrir Alertas de sensores",
          "history": "Abrir o Histórico do alarme",
          "mqttDiagnostics": "Abrir o diagnóstico do MQTT",
          "recipes": "Abrir os Gatilhos de Armação inteligente",
          "mqtt": "Abrir as configurações de sensores MQTT",
          "devices": "Abrir os sensores de alarme em Dispositivos"
        },
        "title": "Ajuda dos sensores",
        "sections": {
          "bestPractices": {
            "title": "Boas práticas",
            "body": "Prefira identidade explícita, uma única fonte de verdade e padrões conservadores.",
            "bullet2": "Evite realimentar os espelhos de compatibilidade no fluxo de onde se originam.",
            "bullet4": "Mantenha origens desconhecidas ou indisponíveis fora dos modos protegidos até serem verificadas.",
            "bullet5": "Documente as dependências de zonas, modos, alertas, SOS e receitas antes de excluir um sensor.",
            "bullet1": "Use IDs estáveis e nomes descritivos que identifiquem o local físico e a finalidade.",
            "bullet3": "Rejeite entradas de alarme retidas e valide as origens MQTT ou de eventos em uma rede confiável."
          },
          "troubleshooting": {
            "title": "Solução de problemas",
            "body": "Rastreie as falhas desde o transporte da origem até a identidade, o mapeamento, a política e o resultado final do alarme.",
            "bullet6": "Duplicatas inesperadas: verifique vários vínculos, o encaminhamento de eventos de compatibilidade e as entidades espelhadas.",
            "bullet5": "Divergência de RF: revise o protocolo e o código pareados e qualquer colisão entre o integrado e o externo de compatibilidade.",
            "bullet4": "Entidade do HA ignorada: confirme que a entidade ainda existe, está disponível e entrou em um estado ativo configurado.",
            "bullet2": "A linha aparece, mas não há alarme: verifique o estado ativado, a colocação somente de alerta, a zona, o modo atual, o mapeamento do evento e o estado do alarme.",
            "bullet3": "MQTT ignorado: inspecione a prontidão da assinatura, o sinalizador retain, o mapeamento de texto exato, o caminho JSON, o ID de sensor compartilhado e o motivo do diagnóstico.",
            "bullet1": "Nenhuma linha aparece: confirme que o gerenciador da origem está ativado, assinado ou escutando e usando o tópico, a entidade, o código ou o tipo de evento esperado."
          },
          "sources": {
            "title": "Propriedade da origem",
            "bullet3": "Entidade do HA: o Home Assistant é dono da entidade de origem; o RUBISE observa o estado dela por meio de um vínculo.",
            "bullet4": "Personalizado: o RUBISE ou uma integração externa cuida da entrega de eventos de uma identidade criada manualmente.",
            "bullet5": "Não gerenciado: existe atividade sem um registro gerenciado canônico, e ela não é automaticamente confiável.",
            "bullet1": "RF Bridge integrado: o RF Bridge cuida do pareamento e dos metadados de rádio; o Gerenciador de sensores espelha a identidade gerenciada.",
            "bullet6": "Normalização de eventos externos: um mapeamento traduz um evento escolhido do Home Assistant em um evento de sensor gerenciado.",
            "bullet2": "MQTT: o Gerenciador MQTT cuida das assinaturas e do transporte dos payloads; o vínculo de Sensores mapeia os payloads para eventos normalizados.",
            "body": "O rótulo da origem indica qual subsistema cuida da descoberta e do transporte. O Gerenciador de sensores cuida da identidade compartilhada e da política do alarme."
          },
          "ha": {
            "title": "Sensores de entidades do Home Assistant",
            "bullet3": "Escolha estados ativos que correspondam ao domínio real e à classe de dispositivo da entidade.",
            "bullet1": "Use Dispositivos -> Sensores de alarme para descobrir e conectar as entidades binary_sensor compatíveis.",
            "bullet4": "Não vincule de volta ao mesmo fluxo de sensores um espelho de compatibilidade criado pelo RUBISE.",
            "body": "Os vínculos de entidades do Home Assistant observam uma entidade existente e traduzem os estados ativos configurados em eventos do RUBISE.",
            "bullet2": "A entidade de origem continua sendo do Home Assistant; excluí-la lá deixa o vínculo do RUBISE indisponível até ser reparado ou removido."
          },
          "zonesModes": {
            "title": "Zonas e modos de armação",
            "bullet2": "Mover um sensor muda quais regras de modo no nível da zona se aplicam a ele.",
            "bullet3": "As exceções de sensor específicas de um modo podem substituir o comportamento mais amplo da zona.",
            "bullet1": "Os sensores novos podem começar em Sem atribuição até você colocá-los deliberadamente em uma zona.",
            "body": "As zonas agrupam sensores por área ou finalidade. Os modos de armação decidem quais zonas e exceções de sensores ficam protegidas.",
            "bullet4": "Revise a política de atraso de entrada e de disparo instantâneo depois de mudar a zona de um sensor de porta, de perímetro ou interno."
          },
          "edgeCases": {
            "title": "Casos limite importantes",
            "bullet2": "Uma entidade do Home Assistant indisponível não consegue fornecer uma transição nova.",
            "bullet3": "Uma mensagem MQTT retida pode ser recebida e rejeitada de propósito.",
            "bullet1": "Um sensor desativado ainda pode ter histórico antigo, mas não participa normalmente.",
            "bullet5": "Excluir e recriar um ID representa uma nova instância de sensor, mesmo quando o ID visível é reutilizado.",
            "body": "Uma origem pode estar saudável enquanto o vínculo ou a política impede um resultado de alarme, e o inverso também pode ocorrer.",
            "bullet4": "Dois vínculos para uma mesma identidade podem gerar atividade duplicada, a menos que a origem forneça IDs de evento estáveis ou comportamento de intervalo."
          },
          "security": {
            "title": "Segurança e privacidade",
            "bullet1": "Use MQTT autenticado, acesso de rede restrito, tópicos exatos e mensagens de segurança não retidas.",
            "bullet4": "Use o menor privilégio nas integrações externas e desative uma origem comprometida antes de investigá-la.",
            "bullet2": "Proteja as edições de sensores, a exclusão, os mapeamentos de eventos externos e as configurações de origem com a política existente do Bloqueio de configuração.",
            "bullet3": "Os diagnósticos normais não devem expor payloads brutos, credenciais, PINs, tags, segredos de webhook nem coordenadas.",
            "body": "As entradas dos sensores podem iniciar ações de segurança, então os transportes e o acesso à configuração devem ser tratados como superfícies de controle confiáveis.",
            "warning": "Um transporte confiável não torna confiável todo ID de sensor recebido. A identidade e a política ainda precisam ser configuradas deliberadamente."
          },
          "useCases": {
            "title": "Padrões de configuração comuns",
            "body": "Escolha um caminho de propriedade claro para cada origem física.",
            "bullet5": "Integração de eventos de terceiros: mapeamento de evento externo para um ID gerenciado estável.",
            "bullet2": "PIR interno: mapeamento de movimento ativo/inativo com agrupamento de atividade para um histórico legível.",
            "bullet4": "Dispositivo MQTT existente: vínculo por sensor com tópico exato e mensagens retidas desativadas.",
            "bullet1": "Contato de porta: mapeamento com estado aberto/fechado, zona de entrada ou de perímetro, atraso de entrada opcional.",
            "bullet3": "Sensor de fumaça ou de água: mapeamento explícito de detectado/em repouso, alertas voltados à segurança e participação no alarme escolhida com cuidado."
          },
          "custom": {
            "title": "Sensores gerenciados personalizados",
            "bullet3": "A integração externa continua responsável pela entrega confiável e pela deduplicação.",
            "bullet1": "Um sensor personalizado sem vínculo fica inerte até que uma injeção ou uma integração envie atividade.",
            "warning": "A injeção manual é um teste operacional e pode disparar o alarme quando a política atual permitir.",
            "bullet2": "Mantenha o mesmo ID de sensor durante toda a vida de uma origem física, para que zonas, histórico e regras continuem coerentes.",
            "body": "Um sensor personalizado é uma identidade gerenciada estável para testes manuais ou para uma integração externa que não usa um gerenciador de origem embutido."
          },
          "overview": {
            "title": "O que o Gerenciador de sensores faz",
            "bullet3": "O histórico de atividade, por si só, não torna automaticamente uma origem desconhecida confiável nem capaz de acionar o alarme.",
            "bullet2": "RF Bridge, MQTT, entidades do Home Assistant, integrações personalizadas e eventos externos entram todos em um único fluxo normalizado de sensores.",
            "bullet1": "Um sensor gerenciado tem um ID de sensor estável, nome de exibição, tipo, estado ativado, metadados de origem, vínculos e contexto de política.",
            "body": "O Gerenciador de sensores é o registro canônico da identidade dos sensores e da política do alarme. As seções de origem são visões dos mesmos registros gerenciados, não bancos de dados de sensores separados."
          },
          "controls": {
            "title": "O que os controles alteram",
            "warning": "Injetar atividade usa o fluxo real de sensores. Use apenas em um teste deliberado.",
            "bullet2": "Redefinir estatísticas limpa os contadores derivados, não o sensor gerenciado nem a sua configuração.",
            "bullet4": "Excluir considera a origem e remove o registro gerenciado e as referências próprias após a confirmação.",
            "body": "Editar altera os campos de identidade e de política. Os controles de vínculo alteram como uma origem chega a essa identidade.",
            "bullet3": "Limpar o histórico remove a atividade registrada conforme as salvaguardas de manutenção, não a definição do sensor.",
            "bullet1": "Ativar ou desativar controla se o sensor participa do processamento normal; não exclui o histórico."
          },
          "mqtt": {
            "title": "Sensores e vínculos MQTT",
            "bullet4": "As mensagens de segurança retidas são rejeitadas por padrão, para evitar a repetição após uma reinicialização.",
            "bullet3": "Tópicos compartilhados podem exigir um ID de sensor correspondente, para que uma mensagem chegue só ao vínculo pretendido.",
            "warning": "Nunca publique comandos, credenciais, leituras de tags nem eventos de sensores de alarme ativos com o sinalizador retain do MQTT.",
            "bullet1": "Um vínculo por sensor assina um único tópico exato e não reservado e mapeia valores de texto ou JSON configurados.",
            "bullet2": "Os mapeamentos de texto são exatos e diferenciam maiúsculas de minúsculas por padrão. Os caminhos JSON são caminhos simples de propriedades separadas por ponto, não expressões JSONPath completas.",
            "bullet5": "Payloads malformados, sem mapeamento, divergentes, retidos ou sem assinatura não disparam o alarme; consulte o Diagnóstico do MQTT para ver o motivo seguro.",
            "body": "O MQTT pode entregar eventos genéricos de sensores normalizados ou payloads simples de estado por sensor. As duas rotas entram no fluxo normal de sensores gerenciados."
          },
          "unmanaged": {
            "title": "Origens de atividade não gerenciadas",
            "bullet2": "Promova uma origem somente depois de identificar a origem, o tipo e a zona pretendida.",
            "bullet1": "Elas ficam visíveis para revisão e diagnóstico, mas não são automaticamente confiáveis como sensores de alarme normais.",
            "bullet3": "As políticas de promoção automática devem se limitar a transportes confiáveis e a eventos normalizados bem formados.",
            "body": "As linhas não gerenciadas apareceram na atividade ou nas estatísticas, mas ainda não têm um registro canônico de sensor gerenciado.",
            "warning": "Um ID desconhecido pode ser ruído, uma integração antiga ou uma origem de eventos não confiável. Investigue antes de promovê-lo."
          },
          "externalEvents": {
            "title": "Normalização de eventos externos",
            "bullet3": "A prévia valida o mapeamento sem enviar um evento de alarme.",
            "bullet4": "O tratamento de sensor desconhecido determina se uma nova identidade é ignorada, revisada ou promovida.",
            "warning": "Normalize apenas eventos de integrações confiáveis. Caso contrário, um evento do Home Assistant pode virar uma entrada do alarme.",
            "bullet2": "Use um ID de sensor estático para uma única origem dedicada ou um caminho dinâmico para um fluxo confiável de eventos de vários sensores.",
            "body": "Um mapeamento de evento externo escuta um único tipo de evento do Home Assistant e converte os campos dele em um evento de sensor normalizado do RUBISE.",
            "bullet1": "Configure o tipo de evento e os caminhos das propriedades do ID do sensor e do evento; nome, tipo, estado e data e hora são opcionais."
          },
          "testing": {
            "title": "Adicione e teste um sensor com segurança",
            "bullet4": "Mantenha um método de desarme autorizado disponível durante todo teste real do alarme.",
            "warning": "As ferramentas de prévia não alteram nada; Injetar atividade e os eventos reais de origem alteram.",
            "bullet1": "Use primeiro o pareamento de RF, o Diagnóstico do MQTT, o estado da entidade do Home Assistant ou o teste da própria integração de origem.",
            "bullet2": "Confirme o ID gerenciado, o tipo, o estado ativado, a zona, a participação nos modos e o mapeamento esperado de ativo/em repouso.",
            "bullet3": "Faça o primeiro teste de atividade física com o alarme desarmado e verifique o histórico antes de testar um modo armado controlado.",
            "body": "Comece pelo responsável pela origem, crie ou descubra a identidade, verifique o vínculo e depois confirme a política antes de um teste com o alarme armado."
          },
          "pipeline": {
            "title": "O fluxo normalizado de eventos",
            "bullet4": "Um evento normalizado pode atualizar o estado e o histórico sem disparar o alarme.",
            "bullet1": "O transporte da origem recebe um evento e o resolve para uma identidade de sensor gerenciado.",
            "bullet2": "O tipo do sensor e o evento mapeado determinam o comportamento ativo, inativo, aberto, fechado, detectado ou em repouso.",
            "bullet3": "O estado ativado, a colocação somente de alerta, a participação na zona, a política de modos, o atraso de entrada e outras salvaguardas decidem o resultado.",
            "body": "O RUBISE traduz cada origem compatível em um evento de sensor normalizado antes de aplicar as regras de sensor, zona, modo e alarme."
          },
          "identity": {
            "title": "Identidade do sensor e IDs estáveis",
            "bullet1": "Mudar o nome de exibição não muda o ID do sensor.",
            "bullet3": "A exclusão gerenciada de verdade remove as referências próprias e libera o ID para reutilização deliberada.",
            "warning": "Não codifique PINs, tags, credenciais, coordenadas nem outros segredos em IDs ou nomes de sensores.",
            "bullet2": "Vários vínculos podem alimentar a mesma identidade gerenciada quando representam o mesmo sensor físico.",
            "body": "O ID do sensor é o contrato interno do RUBISE entre vínculos, zonas, modos, histórico, alertas, receitas e integrações."
          },
          "states": {
            "title": "Tipos, estados e eventos dos sensores",
            "bullet1": "As origens de porta, contato e janela normalmente mapeiam para aberto e fechado.",
            "bullet4": "Os tipos desconhecidos são tratados de forma conservadora até que o significado deles seja configurado.",
            "bullet3": "Fumaça, monóxido de carbono, água e vibração devem usar mapeamentos explícitos de detectado/em repouso ou molhado/seco.",
            "bullet5": "Eventos de controle remoto e de botão exigem uma política explícita antes de poderem solicitar ações de alarme, de SOS ou de receita.",
            "bullet2": "As origens de movimento e PIR normalmente mapeiam para ativo e inativo; a atividade repetida pode ser agrupada na exibição sem atrasar o primeiro evento do alarme.",
            "body": "O tipo do sensor dá sentido aos eventos. Portas e contatos têm estado; movimento, vibração, fumaça, água e entradas remotas podem usar semânticas diferentes de ativo e em repouso."
          },
          "sosRecipes": {
            "title": "SOS, Receitas e entradas remotas",
            "bullet3": "Sensores remotos e de botão devem receber uma única finalidade clara, para evitar ações duplicadas.",
            "body": "As origens de emergência e os gatilhos de automação usam políticas explícitas sobre a identidade do sensor gerenciado.",
            "bullet1": "As origens de SOS / Coação são configuradas separadamente e podem ser somente de emergência ou também participar do alarme.",
            "warning": "Teste as entradas de emergência e de automação somente depois de avisar todas as pessoas que podem receber notificações ou ações de hardware.",
            "bullet2": "Os Gatilhos de Armação inteligente podem solicitar a armação pelo fluxo normal do alarme; eles nunca contornam as regras de estado e de autorização dele."
          },
          "history": {
            "title": "Histórico, estatísticas e mapa de calor",
            "bullet4": "O Histórico do alarme registra os resultados do alarme, não todas as mensagens no nível do transporte.",
            "bullet3": "Os diagnósticos de RF e os logs de origem podem reter o contexto de transporte separadamente do histórico normal do sensor.",
            "bullet2": "Redefinir estatísticas, limpar o histórico de atividade, limpar o mapa de calor e a exclusão gerenciada são operações distintas.",
            "bullet1": "O agrupamento da atividade muda apenas a apresentação; o primeiro evento normalizado ainda chega de imediato à avaliação do alarme.",
            "body": "A atividade dos sensores alimenta a atividade recente, o histórico do sensor, as estatísticas, as análises do mapa de calor e o contexto dos incidentes de alarme."
          },
          "rf": {
            "title": "Sensores RF integrados e externos",
            "warning": "Confirme o protocolo, o código, o tipo de sensor e a zona antes de testar uma origem RF com o alarme armado.",
            "bullet3": "Os Eventos de compatibilidade externos são somente de saída e nunca são aceitos de volta no RUBISE como observações de RF.",
            "bullet4": "Excluir um sensor RF integrado remove o registro pareado dele no RF Bridge por meio do gerenciador responsável.",
            "bullet1": "Edite aqui o nome ou o tipo gerenciado; os metadados de RF integrados são sincronizados de volta com o registro pareado.",
            "bullet2": "Os sensores binários de RF opcionais do Home Assistant são espelhos de compatibilidade, não uma segunda origem que deva voltar ao RUBISE.",
            "body": "Pareie e diagnostique os sensores integrados de 433 MHz no RF Bridge. O registro pareado é espelhado no Gerenciador de sensores com o mesmo ID de sensor estável."
          },
          "alerts": {
            "title": "Alertas de sensores e sensores somente de alerta",
            "bullet2": "A atividade somente de alerta ainda pode aparecer no histórico e nos diagnósticos do sensor.",
            "bullet3": "Horários, intervalos entre alertas, destinos e comportamento de envio pertencem à regra de Alerta de sensor.",
            "warning": "Mover um sensor protegido para somente de alerta o remove do disparo do alarme em todos os modos.",
            "body": "Os Alertas de sensores podem notificar sobre a atividade dos sensores, independentemente do ciclo de vida principal do alarme.",
            "bullet1": "A zona oculta somente de alerta mantém um sensor disponível para os Alertas de sensores e o exclui do disparo normal do alarme."
          }
        },
        "snapshot": {
          "managed": "Sensores gerenciados",
          "enabled": "Sensores ativados",
          "alertOnly": "Sensores somente de alerta",
          "unassigned": "Sensores sem atribuição",
          "externalMappings": "Mapeamentos de eventos externos",
          "unmanaged": "Origens de atividade não gerenciadas"
        },
        "intro": "Entenda a identidade dos sensores, a propriedade das origens, os vínculos, a participação no alarme, os testes e a remoção segura no RUBISE Home Alarm.",
        "safetyNote": "Mudanças nos sensores podem alterar o que dispara o alarme. Revise a zona, o estado ativado, os vínculos e a participação nos modos do sensor antes de confiar nele."
      },
      "cameras": {
        "snapshot": {
          "managed": "Câmeras gerenciadas",
          "alerts": "Canais com alertas ativados",
          "alarm": "Canais com alarme ativado"
        },
        "related": {
          "sensors": "Abrir Sensores",
          "zones": "Abrir Zonas",
          "modes": "Abrir Modos",
          "alerts": "Abrir Alertas de sensores",
          "cameras": "Abrir Câmeras"
        },
        "sections": {
          "testing": {
            "title": "Testes",
            "bullet1": "O teste não suprime o processamento real do alarme. Teste com cuidado enquanto estiver armado.",
            "bullet2": "Inspecione a última detecção, a disponibilidade da origem, a profundidade da fila e o estado de reconexão do ONVIF.",
            "body": "Execute o teste passivo de detecção da câmera, acione Pessoa e Movimento genérico separadamente e confirme que só o sensor de Pessoa configurado entra no caminho do alarme."
          },
          "privacy": {
            "title": "Privacidade",
            "warning": "Não coloque URLs de stream com senhas em nomes de câmeras, tópicos nem rótulos de origem manual.",
            "body": "O RUBISE guarda a identidade da câmera, o tipo de detecção, a data e hora e o contexto do alarme. Não grava vídeo, áudio, rostos nem snapshots da configuração."
          },
          "onvif": {
            "title": "ONVIF direto",
            "bullet1": "Descubra um dispositivo local ou digite o endereço IP privado e a porta, teste as credenciais e depois revise os perfis e os tópicos.",
            "bullet3": "As credenciais ficam na entrada de configuração do HA, não no registro de câmeras do RUBISE nem no backup portátil de Sensores.",
            "bullet2": "Os tópicos diretos começam apenas como diagnóstico. Observe o tópico real e o item booleano exato antes de promover um canal de Pessoa.",
            "warning": "Uma conexão ONVIF malsucedida afeta apenas aquela câmera direta; vincule as credenciais novamente depois de restaurar em outra instalação do HA.",
            "body": "Use as entidades ONVIF do HA quando a câmera já estiver configurada no Home Assistant. O ONVIF direto serve para câmeras locais que precisam de um caminho de eventos separado."
          },
          "sources": {
            "title": "Origens das câmeras",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC e snapshots são caminhos de mídia, não origens de detecção.",
            "bullet1": "Use o vínculo manual para NVRs, entidades de modelo e análises fora do dispositivo da câmera. Separe um canal no Gerenciador de sensores quando ele precisar de outra zona.",
            "body": "Os dispositivos de câmera do Home Assistant expõem automaticamente os sensores binários e as entidades de evento do mesmo dispositivo, inclusive dispositivos com vários perfis de vídeo ONVIF."
          },
          "overview": {
            "title": "Propriedade da câmera",
            "body": "Uma câmera é um dispositivo com recursos independentes de mídia e de detecção. O RUBISE consome os metadados de detecção; o Home Assistant e a integração da câmera cuidam do vídeo, dos codecs, dos streams e dos controles do fabricante."
          },
          "alerts": {
            "title": "Alertas e integridade",
            "bullet1": "A Integridade do sistema avisa quando uma origem de detecção de câmera ativada e em uso está ausente ou indisponível.",
            "body": "Alerta e Disparo do alarme são controles de canal independentes. As regras de Alerta de sensor podem ter como alvo canais exatos de um Sensor de câmera. Mídia offline, por si só, não revoga uma entidade de detecção saudável."
          },
          "media": {
            "title": "Mídia e controles",
            "bullet2": "Use a integração do HA que é dona da câmera para os controles do fabricante e as configurações de stream.",
            "bullet1": "Uma origem somente de vídeo não pode disparar o alarme sem uma entidade de detecção.",
            "body": "Abrir câmera usa a visualização de câmera do Home Assistant. Tirar snapshot pede uma imagem única pelo proxy do HA para a configuração e não a salva no RUBISE."
          },
          "recovery": {
            "title": "Reparo e recuperação",
            "bullet2": "Os backups portáteis de Sensores contêm os metadados e os canais das câmeras, mas não as senhas do ONVIF direto.",
            "bullet1": "As câmeras desativadas mantêm os registros, mas não processam eventos. As câmeras excluídas ficam fora da descoberta ativa.",
            "body": "Atualize os recursos para adicionar novas entidades de detecção do HA sem substituir os mapeamentos existentes. Vincule de novo um canal existente para preservar o ID dele no Gerenciador de sensores."
          },
          "personOnly": {
            "title": "Configuração de alarme só para pessoas",
            "warning": "Os canais novos são observados de forma passiva; as rotas de alerta e de alarme começam desligadas.",
            "bullet1": "Deixe o Movimento genérico apenas observado, ou ative os Alertas de sensores sem ativar o disparo do alarme.",
            "bullet2": "O nome de um canal pode sugerir detecção de Pessoa, mas não prova que os eventos são entregues. Verifique antes uma transição ao vivo.",
            "body": "Cadastre a câmera, ative o Disparo do alarme no canal de Pessoa observado e depois atribua o Sensor de câmera gerenciado a uma zona de entrada em Sensores ou Zonas. Escolha ali a participação nos modos armados."
          }
        },
        "title": "Ajuda das câmeras",
        "intro": "Conecte as detecções das câmeras ao RUBISE sem levar o transporte de vídeo nem a análise para dentro da integração do alarme.",
        "safetyNote": "Mudanças na detecção das câmeras podem afetar a cobertura do alarme. Verifique a origem exata de Pessoa e a sua zona antes de confiar nela."
      }
    },
    "notificationDependencyHealth": {
      "action": "Revisar dispositivos removidos",
      "notifications": "{{count}} rotas de notificação são afetadas por dispositivos removidos. Revise a restauração ou substitua as rotas.",
      "notifications_one": "{{count}} rota de notificação é afetada por dispositivos removidos. Revise a restauração ou substitua a rota.",
      "recipes": "{{count}} dependências de notificação da Armação inteligente ou da Armação rápida são afetadas por dispositivos removidos.",
      "recipes_one": "{{count}} dependência de notificação da Armação inteligente ou da Armação rápida é afetada por dispositivos removidos.",
      "sos": "{{count}} dependências de envio de SOS ou de dispositivos confiáveis são afetadas por dispositivos removidos. A autoridade de segurança exige nova aprovação manual.",
      "sos_one": "{{count}} dependência de envio de SOS ou de dispositivo confiável é afetada por dispositivos removidos. A autoridade de segurança exige nova aprovação manual."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Prévia da recuperação",
        "package": "Importar pacote criptografado",
        "export": "Exportar pacote criptografado",
        "apply": "Restaurar entradas correspondentes",
        "raw": "Restaurar cofre bruto e chave",
        "download": "Baixar pacote criptografado"
      },
      "title": "Recuperação do cofre de impressões digitais",
      "raw": {
        "vault": "Arquivo bruto do cofre de impressões digitais",
        "key": "Arquivo bruto da chave do cofre de impressões digitais"
      },
      "package": {
        "file": "Pacote de recuperação criptografado",
        "passphrase": "Senha do pacote de recuperação",
        "newPassphrase": "Nova senha do pacote de recuperação"
      },
      "errors": {
        "fileRequired": "Escolha todos os arquivos de recuperação necessários.",
        "fileTooLarge": "Os arquivos de recuperação de impressões digitais devem ter 4 MB ou menos."
      },
      "preview": "Correspondentes: {{matched}}, conflitos: {{conflicts}}, ignorados: {{ignored}}.",
      "exported": "Pacote criptografado de recuperação de impressões digitais baixado.",
      "acknowledgement": "Entendo que esta operação lida com material de autorização reutilizável de módulos.",
      "description": "Recupere o material de autorização reutilizável dos módulos Grow separadamente dos backups portáteis comuns.",
      "restored": "As entradas correspondentes que faltavam no cofre foram restauradas. Todos os leitores afetados agora exigem uma nova verificação ao vivo.",
      "warning": "Este material pode autorizar módulos de impressão digital protegidos. Guarde os pacotes exportados offline e nunca os inclua em diagnósticos nem em backups comuns."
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
          "description": "Sensores recebidos por um receptor de rádio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Sensores Shelly de porta, janela e movimento e entradas Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Interruptores e entradas Tasmota ligados a um contato de porta, janela ou movimento."
        },
        "generic": {
          "name": "Outro dispositivo",
          "description": "Qualquer outro dispositivo: digite o tópico a escutar."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Sensores Zigbee pelo Zigbee2MQTT. Você também pode importá-los todos de uma vez."
        },
        "tasmota_rf": {
          "name": "RF Bridge com Tasmota",
          "description": "Sensores de 433 MHz recebidos por um Sonoff RF Bridge com Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Sensores binários do ESPHome que publicam no MQTT."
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
        "health": "Relato de integridade",
        "learnTopic": "Tópico a escutar",
        "baseTopicHelp": "Normalmente zigbee2mqtt.",
        "baseTopic": "Tópico base do Zigbee2MQTT",
        "sensorIdHelp": "Letras minúsculas, números e sublinhados.",
        "learnTopicHelp": "Por exemplo home/garagem/#. Um curinga para todo o broker não é permitido.",
        "protection": "Proteção",
        "advanced": "Avançado"
      },
      "actions": {
        "listen": "Começar a escutar",
        "stop": "Parar",
        "back": "Voltar",
        "next": "Avançar",
        "add": "Adicionar sensor",
        "refresh": "Atualizar",
        "useSecondCode": "Usar",
        "finish": "Concluir",
        "saving": "Salvando…",
        "addAnother": "Adicionar outro",
        "listenAgain": "Escutar de novo",
        "importDevices": "Importar dispositivos",
        "importSelected": "Importar {{count}}",
        "importSelected_one": "Importar {{count}}",
        "swap": "Trocar os dois valores",
        "advanced": "Configurar manualmente",
        "turnOnInput": "Ativar a entrada de sensores MQTT",
        "walkTest": "Executar um teste completo de caminhada"
      },
      "values": {
        "open": "Aberto",
        "closed": "Fechado",
        "detected": "Detectado",
        "clear": "Em repouso",
        "active": "Ativo",
        "inactive": "Inativo",
        "wet": "Molhado",
        "dry": "Seco"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "nenhum",
        "tamper": "violação",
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
        "nameRequired": "Digite um nome.",
        "unknown_preset": "Tipo de dispositivo desconhecido.",
        "invalid_topic": "O tópico não é válido.",
        "nothingSelected": "Escolha pelo menos um dispositivo.",
        "topic_required": "Digite um tópico a escutar.",
        "invalid_base_topic": "O tópico base não é válido.",
        "sensor_id_exists": "Já existe um sensor com este ID.",
        "generic": "Não foi possível configurar o sensor MQTT.",
        "noActiveValue": "Nenhum valor foi capturado para o estado acionado.",
        "binding_overlap": "Outro sensor já usa este tópico e este valor.",
        "idFormat": "Use letras minúsculas, números e sublinhados no ID do sensor.",
        "topic_too_broad": "Esse tópico escutaria o broker inteiro. Use um tópico mais restrito.",
        "mqtt_unavailable": "A ponte MQTT não está em execução. Ative primeiro a ponte MQTT no Gerenciador MQTT.",
        "zigbee2mqtt_devices_unavailable": "O Zigbee2MQTT não respondeu. Verifique o tópico base e se o Zigbee2MQTT está em execução.",
        "mqtt_bridge_off": "A entrada de sensores MQTT está desativada. Ative-a primeiro.",
        "unknown_zone": "Essa zona não existe mais. Escolha outra.",
        "invalid_protection": "Escolha como o sensor deve proteger a sua casa.",
        "ha_mqtt_not_set_up": "A integração MQTT do Home Assistant não está configurada. Adicione-a antes em Configurações → Dispositivos e serviços.",
        "broker_disconnected": "O Home Assistant não está conectado ao broker MQTT. Verifique o broker e a integração MQTT."
      },
      "listenEnded": "Escuta encerrada",
      "confirmed": "Os dois estados foram confirmados.",
      "waiting": "Aguardando o sensor…",
      "done": "{{count}} sensores adicionados.",
      "done_one": "{{count}} sensor adicionado.",
      "listening": "Escutando… {{seconds}} s restantes",
      "autoClears": "Volta ao repouso sozinho após {{seconds}} s",
      "loadingDevices": "Lendo a lista de dispositivos do Zigbee2MQTT…",
      "noDevices": "Nenhum sensor compatível do Zigbee2MQTT foi encontrado.",
      "willTurnOnInput": "A entrada de sensores MQTT será ativada quando você salvar.",
      "nothingHeard": "Nada foi ouvido. Verifique o tipo de dispositivo e escute de novo.",
      "triggerNow": {
        "openmqttgateway": "Agora acione o sensor: abra a porta ou pressione o botão do controle remoto.",
        "rtl_433": "Agora acione o sensor: abra a porta ou pressione o botão do controle remoto.",
        "generic": "Agora acione o sensor. Os dispositivos que enviarem uma mensagem aparecem abaixo.",
        "tasmota": "Agora acione o sensor: abra a porta ou a janela ou pressione o botão.",
        "esphome": "Agora acione o sensor: abra a porta ou a janela ou passe pelo sensor de movimento.",
        "shelly": "Agora acione o sensor: abra a porta ou a janela ou passe pelo sensor de movimento.",
        "zigbee2mqtt": "Agora acione o sensor: abra a porta ou a janela, passe na frente do sensor de movimento ou pressione o botão.",
        "tasmota_rf": "Agora acione o sensor: abra a porta ou pressione o botão do controle remoto. Os sensores RF repetem o código várias vezes; isso é normal."
      },
      "unconfirmedNote": "Apenas um estado foi visto. Você pode continuar, mas verifique os valores antes.",
      "inputOff": "A entrada de sensores MQTT está desativada, então os sensores MQTT ainda não conseguem chegar ao alarme.",
      "doOpposite": "Agora faça o oposto (feche a porta ou a janela) para que o RUBISE confirme os dois estados.",
      "ecosystemIntro": "De onde o sensor envia as mensagens MQTT? O RUBISE preenche o tópico e os valores para você.",
      "importIntro": "Escolha os sensores a adicionar. Cada um recebe automaticamente o campo de estado, os valores de aberto/fechado, a disponibilidade e a bateria configurados.",
      "secondCode": "Outro código ({{code}}) chegou logo depois deste. Se este for um sensor de porta com códigos separados de aberto e fechado, use-o como o código de fechado.",
      "readiness": {
        "blocked": {
          "input": "A entrada de sensores MQTT está desativada, então os sensores MQTT ainda não conseguem chegar ao alarme.",
          "broker": "O Home Assistant não consegue alcançar o seu broker MQTT no momento.",
          "haMqtt": "A integração MQTT do Home Assistant ainda não está configurada, então o RUBISE não consegue ouvir nenhum dispositivo MQTT."
        },
        "haMqtt": {
          "fix": "Configurar o MQTT",
          "label": "Integração MQTT do Home Assistant",
          "help": "Adicione a integração MQTT (por exemplo, com o add-on do broker Mosquitto) em Configurações → Dispositivos e serviços."
        },
        "title": "Antes de começar",
        "broker": {
          "fix": "Abrir as configurações do MQTT",
          "label": "Conectado ao broker MQTT",
          "help": "Verifique se o broker está em execução e se o endereço, o usuário e a senha da integração MQTT estão corretos."
        },
        "input": {
          "label": "Entrada de sensores MQTT do RUBISE",
          "help": "Ativa a ponte MQTT e os vínculos por sensor."
        },
        "allReady": "O MQTT está conectado e a entrada de sensores está ativada."
      },
      "test": {
        "waiting": "Aguardando o sensor…",
        "message": "uma mensagem",
        "received": "Recebido: {{state}}",
        "policyOff": "Ignorado quando armado: {{modes}}.",
        "policyInstant": "{{mode}}: o alarme soa imediatamente.",
        "trigger": {
          "moment": "Agora acione uma vez. O RUBISE mostra aqui quando ouvir.",
          "stateful": "Agora abra e feche uma vez. O RUBISE mostra aqui quando ouvir."
        },
        "policyNotify": "Ele notifica {{group}} a qualquer momento e nunca soa o alarme.",
        "policyDelay": "{{mode}}: você tem {{seconds}} s para desarmar antes de o alarme soar.",
        "triggerMany": "Acione cada sensor uma vez. Cada um recebe um visto quando o RUBISE o ouvir.",
        "sensorAlertsOn": "Os Alertas de sensores estavam desativados e agora estão ativados, para que as notificações de risco possam ser enviadas."
      },
      "protect": {
        "none": "Sem zona",
        "suggested": "Sugerido",
        "notify": "Avisar-me a qualquer momento",
        "noAlarmType": "Botões e controles remotos nunca soam o alarme; use-os nas Receitas.",
        "noneHelp": "Não recomendado: o sensor vale em todos os modos de armação, com o atraso de entrada próprio de cada modo.",
        "noneWarning": "Sem uma zona, este sensor fica ativo em todos os modos de armação: {{summary}}.",
        "noTargets": "Ninguém está em {{group}} ainda, então as notificações não iriam a lugar nenhum. Adicione um celular em Notificações.",
        "notifyHelp": "Nunca soa o alarme. Envia uma notificação para {{group}} sempre que for acionado, com o alarme armado ou não.",
        "introHazard": "Os sensores de fumaça, vazamento e CO normalmente avisam você a qualquer momento, em vez de soar o alarme contra intrusão.",
        "intro": "Como este sensor deve proteger a sua casa? A linha abaixo de cada opção mostra o que ele faz em cada modo de armação."
      }
    },
    "zonePolicy": {
      "off": "Desligado",
      "instant": "Instantâneo",
      "delay": "{{seconds}} s para desarmar",
      "unassignedWarning": "Sem zona: ativo em todos os modos de armação, com o atraso próprio de cada modo. Escolha uma zona em Zonas.",
      "autoZone": "O RUBISE colocou {{sensor}} na zona {{zone}} quando ele deu sinal pela primeira vez.",
      "changeZone": "Mudar zona"
    }
  },
  "history": {
    "title": "Histórico do alarme",
    "subtitle": "Registro de eventos · atividade dos sensores · reprodução",
    "panelFailed": "Não foi possível carregar o painel Histórico do alarme",
    "loading": "Carregando...",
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
    "newActivity": "Nova atividade do alarme detectada",
    "dismiss": "Dispensar",
    "tabs": {
      "timeline": "Linha do tempo",
      "timelineShort": "Hora",
      "alarms": "Alarmes",
      "alarmsShort": "Alar.",
      "sensors": "Sensores",
      "sensorsShort": "Sens.",
      "users": "Usuários",
      "usersShort": "Usu.",
      "heatmap": "Mapa de calor",
      "heatmapShort": "Calor",
      "maintenance": "Manutenção",
      "maintenanceShort": "Manut."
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
      "itemSingular": "{{count}} item correspondente",
      "itemSingular_one": "{{count}} item correspondente",
      "itemPlural": "{{count}} itens correspondentes",
      "itemPlural_one": "{{count}} item correspondente",
      "itemForDaySingular": "{{count}} item correspondente neste dia",
      "itemForDaySingular_one": "{{count}} item correspondente neste dia",
      "itemForDayPlural": "{{count}} itens correspondentes neste dia",
      "itemForDayPlural_one": "{{count}} item correspondente neste dia",
      "noEvents": "Nenhum evento"
    },
    "themes": {
      "light": "Claro",
      "dark": "Escuro",
      "system": "Sistema"
    },
    "themeFamilies": {
      "current": "Tema atual",
      "blue": "Azul / Padrão",
      "noir": "Noir",
      "red": "Vermelho",
      "gold": "Dourado",
      "green": "Verde",
      "pink": "Rosa",
      "barebones": "Mínimo"
    },
    "modes": {
      "disarmed": "Desarmado",
      "armed_home": "Em casa",
      "armed_away": "Ausente",
      "armed_night": "Noite",
      "armed_vacation": "Férias",
      "armed_custom_bypass": "Bypass personalizado",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "Armando"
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
      "arm_home": "Armar em casa",
      "arm_away": "Armar ausente",
      "arm_night": "Armar noite",
      "arm_vacation": "Armar férias",
      "arm_custom_bypass": "Armar com bypass personalizado",
      "disarm": "Desarmar",
      "set_pin": "Definir PIN",
      "set_delays": "Definir atrasos",
      "failed_pin": "PIN incorreto",
      "locked_out": "Bloqueio do sistema",
      "locked": "Rejeitado (sistema bloqueado)",
      "command_pin_cancelled": "Digitação do PIN cancelada",
      "history_purge_recoverable": "Histórico apagado",
      "history_cleanup": "Limpeza do histórico",
      "history_restore": "Histórico restaurado",
      "history_recovery_deleted": "Snapshot de recuperação excluído",
      "history_settings_update": "Configurações do histórico atualizadas",
      "armed_with_open_sensors": "Armado com sensores abertos",
      "entry_delay_started": "Atraso de entrada iniciado",
      "configuration_updated": "Configuração atualizada",
      "configuration_auto_configured": "Sensor configurado automaticamente",
      "configuration_created": "Item de configuração criado",
      "configuration_deleted": "Item de configuração excluído",
      "tag_run": "Tag usada"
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
        "user": "Ação de usuário",
        "system": "Evento do sistema"
      },
      "openCalendar": "Abrir calendário",
      "calendar": "Calendário",
      "noMatchingEvents": "Nenhum evento corresponde aos filtros atuais.",
      "replay": "Reproduzir",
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
        "user": "Usuário",
        "action": "Ação",
        "result": "Resultado",
        "details": "Detalhes"
      }
    },
    "alarms": {
      "noTriggers": "Nenhum disparo do alarme registrado ainda.",
      "noSubEvents": "Nenhum subevento registrado."
    },
    "sensors": {
      "noActivity": "Nenhuma atividade de sensor registrada ainda."
    },
    "users": {
      "noActivity": "Nenhuma atividade de usuário registrada ainda.",
      "correctPinLockout": "PIN correto - bloqueio aplicado",
      "failedAttemptBefore": "{{count}} tentativas malsucedidas antes do código correto",
      "failedAttemptBefore_one": "{{count}} tentativa malsucedida antes do código correto",
      "failedAttemptsBefore": "{{count}} tentativas malsucedidas antes do código correto",
      "failedAttemptsBefore_one": "{{count}} tentativa malsucedida antes do código correto",
      "timestamp": "Data e hora",
      "userId": "ID do usuário",
      "details": "Detalhes",
      "pinEntered": "PIN digitado",
      "digits": "{{count}} dígitos",
      "digits_one": "{{count}} dígito",
      "note": "Observação",
      "validPinRejected": "PIN válido rejeitado - bloqueio do sistema ativo",
      "unknown": "Desconhecido",
      "pinFailures": "Falhas de PIN",
      "episode": "episódio {{number}}",
      "attemptSingular": "{{count}} tentativas",
      "attemptSingular_one": "{{count}} tentativa",
      "attemptPlural": "{{count}} tentativas",
      "attemptPlural_one": "{{count}} tentativa",
      "lockedDuration": "bloqueado por {{duration}}",
      "noLockout": "sem bloqueio",
      "failedAttempts": "Tentativas malsucedidas",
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
      "noEvents": "nenhum evento",
      "anomaly": "Anomalia",
      "lastSeen": "Visto pela última vez",
      "avgInterval": "Intervalo médio",
      "samples": "Amostras",
      "pattern": "Padrão",
      "activeDays": "Dias ativos",
      "totalEvents": "Total de eventos",
      "stateBreakdown": "Detalhamento por estado",
      "lessThanOneDay": "< 1 dia",
      "avgDays": "{{count}} dias",
      "avgDays_one": "{{count}} dia",
      "inRange": "{{count}} no período",
      "inRange_one": "{{count}} no período",
      "activeInRange": "Ativos no período",
      "trackedAnalytics": "Análises acompanhadas",
      "hiddenRows": "Linhas ocultas",
      "showAllAnalytics": "Mostrar todas as linhas de análise",
      "showAllAnalyticsHelp": "Inclui as linhas de análise acompanhadas mesmo quando o sensor não teve atividade no período selecionado.",
      "hide": "Ocultar",
      "hideFromHeatmap": "Ocultar do mapa de calor",
      "noActivityInRange": "Nenhum sensor teve atividade no período selecionado de {{days}} dias. Use Mostrar todas as linhas de análise para rever sensores acompanhados mais antigos.",
      "status": {
        "current": "Atual",
        "inactive": "Inativo",
        "removed": "Removido",
        "history_only": "Somente no histórico",
        "analytics_only": "Somente nas análises",
        "hidden": "Oculto"
      }
    },
    "calendar": {
      "previousMonth": "Mês anterior",
      "nextMonth": "Próximo mês",
      "close": "Fechar",
      "latest": "Mais recente",
      "activeDaySingular": "{{count}} dias ativos neste mês",
      "activeDaySingular_one": "{{count}} dia ativo neste mês",
      "activeDayPlural": "{{count}} dias ativos neste mês",
      "activeDayPlural_one": "{{count}} dia ativo neste mês",
      "noActivityThisMonth": "Nenhuma atividade neste mês",
      "jumpHere": "{{date}} - ir para este dia",
      "weekdays": {
        "su": "Do",
        "mo": "Se",
        "tu": "Te",
        "we": "Qu",
        "th": "Qu",
        "fr": "Se",
        "sa": "Sá",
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
      "title": "Modo de reprodução",
      "stop": "Parar",
      "noEvents": "Nenhum evento para reproduzir."
    },
    "printDialog": {
      "title": "Imprimir {{title}}",
      "description": "Escolha os dias e os tipos de item a incluir antes de gerar a prévia de impressão.",
      "allDays": "Todos os dias",
      "latest7": "Últimos 7 dias",
      "latest30": "Últimos 30 dias",
      "clearDays": "Limpar dias",
      "allTypes": "Todos: {{type}}",
      "clearTypes": "Limpar: {{type}}",
      "daysHelp": "Reduza o arquivo apenas às datas que você realmente quer no papel.",
      "typesHelp": "Mantenha somente as categorias de linhas que importam para este relatório.",
      "noFilters": "Esta aba não oferece filtros de impressão extras no momento, então a visualização inteira será impressa.",
      "cancel": "Cancelar",
      "print": "Imprimir",
      "defaultRecentNote": "Por padrão, os últimos 7 dias, para manter leve a prévia de impressão. Mude para todos os dias sempre que precisar do arquivo completo.",
      "allRowsSummary": "Todas as linhas da aba atual",
      "allDaysSummary": "todos os dias",
      "allTypesSummary": "todos os tipos de item",
      "unableToPrepare": "Não foi possível preparar os filtros de impressão",
      "printFailed": "Falha na impressão",
      "noDataForView": "Sem dados para esta visualização.",
      "documentTitle": "Histórico do alarme - {{title}}",
      "eventLog": "Registro de eventos do RUBISE Home Alarm",
      "printed": "Impresso em {{time}}",
      "rows": "Linhas: {{count}}",
      "rows_one": "Linhas: {{count}}",
      "footer": "Gerado pelo painel Histórico do RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Linha do tempo",
      "alarms": "Alarmes",
      "sensors": "Sensores",
      "users": "Usuários",
      "heatmap": "Mapa de calor ({{days}} dias)",
      "days": "Dias",
      "itemTypes": "Tipos de item",
      "timelineItemTypes": "Tipos de item da linha do tempo",
      "alarmItemTypes": "Tipos de item de alarme",
      "sensorEventTypes": "Tipos de evento de sensor",
      "userActionTypes": "Tipos de ação de usuário",
      "daysColumns": "Dias / colunas",
      "sensorStatus": "Estado dos sensores",
      "triggerSummary": "Resumo dos disparos",
      "anomalySensors": "Sensores com anomalia",
      "activeSensors": "Sensores ativos",
      "idleSensors": "Sensores ociosos",
      "statusAnomaly": "Anomalia",
      "statusActive": "Ativo",
      "statusIdle": "Ocioso"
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
      "userId": "ID do usuário",
      "userName": "Nome do usuário",
      "action": "Ação",
      "result": "Resultado",
      "details": "Detalhes",
      "time": "Hora",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Visto pela última vez",
      "status": "Status"
    },
    "maintenance": {
      "title": "Manutenção do histórico",
      "description": "Limpe atividades antigas, gerencie a retenção e recupere alterações recentes de manutenção. A Linha do tempo continua sendo a principal visualização do histórico.",
      "adminPin": "PIN de administrador",
      "retention": {
        "title": "Política de retenção",
        "description": "Escolha por quanto tempo o RUBISE guarda o histórico visível e os snapshots de recuperação. A retenção é fixada em 30 dias ou mais, exceto os eventos de segurança, que podem ser mantidos para sempre com -1.",
        "security": "Dias de retenção dos eventos de segurança",
        "foreverHint": "Use -1 para manter os eventos de segurança para sempre. Qualquer outro valor é mantido em 30 dias ou mais.",
        "sensorActivity": "Dias de retenção da atividade dos sensores",
        "heatmap": "Dias de retenção das análises do mapa de calor",
        "recovery": "Dias de apagamento recuperável",
        "minimumHelp": "Mínimo de 30 dias.",
        "recoveryHelp": "Mínimo de 30 dias. Os snapshots de recuperação expiram conforme esta política de retenção e não são excluídos manualmente aqui.",
        "flushInterval": "Salvar o histórico a cada (segundos)",
        "flushIntervalHelp": "De 2 a 60 segundos; padrão 10. Uma queda de energia pode perder o histórico informativo não salvo. Os contadores e comprovantes de segurança são salvos imediatamente.",
        "mergeInterval": "Mesclar o histórico a cada (minutos)",
        "mergeIntervalHelp": "De 1 a 1440 minutos; padrão 15. Os salvamentos do diário continuam durante as mesclagens.",
        "rfLearningHelp": "Esses intervalos também valem para o aprendizado de RF. A retenção do histórico não exclui os dados de treinamento de RF."
      },
      "counts": {
        "visibleEvents": "Eventos visíveis",
        "alarmTriggers": "Disparos do alarme",
        "sensorActivity": "Atividade dos sensores",
        "sensorProfiles": "Perfis de sensores",
        "visible_events": "Eventos visíveis",
        "activity_days": "Dias de atividade",
        "activity_events": "Eventos de atividade",
        "user_activity_days": "Dias de atividade dos usuários",
        "user_events": "Eventos de usuários",
        "alarm_triggers": "Disparos do alarme",
        "alarm_trigger_events": "Eventos de disparo",
        "sensor_stats": "Perfis de sensores",
        "activity_sessions": "Sessões de atividade",
        "heatmap_analytics": "Análises do mapa de calor",
        "security_events": "Eventos de segurança",
        "internalDiagnostics": "Diagnósticos internos"
      },
      "scopes": {
        "sensorActivity": "Atividade dos sensores",
        "sensorActivityHelp": "Remove da Linha do tempo e de Sensores as linhas antigas de atividade dos sensores.",
        "heatmapAnalytics": "Análises do mapa de calor",
        "heatmapAnalyticsHelp": "Remove do mapa de calor as análises antigas dos perfis de sensores.",
        "securityEvents": "Eventos de segurança",
        "securityEventsHelp": "Inclui os disparos do alarme e as linhas de auditoria de usuários e administradores. Use apenas em uma manutenção deliberada."
      },
      "cleanup": {
        "title": "Assistente de limpeza",
        "description": "Veja uma prévia dos registros antigos antes da limpeza. Um snapshot de recuperação é criado antes de qualquer remoção.",
        "olderThan": "Remover registros com mais de (dias)",
        "securityWarning": "O histórico de segurança é sensível para auditoria. Inclua-o somente quando realmente quiser limpar registros antigos do alarme e dos usuários.",
        "confirmSecurity": "Entendo que esta limpeza inclui eventos de segurança.",
        "olderThanHelp": "Mínimo de 14 dias. Veja a prévia primeiro para confirmar exatamente o que será removido.",
        "fullWarning": "Esta limpeza removeria todo o histórico atualmente visível. Use somente quando quiser deliberadamente uma limpeza equivalente a apagar tudo.",
        "confirmFull": "Entendo que esta limpeza removerá todo o histórico atualmente visível."
      },
      "purge": {
        "title": "Apagamento recuperável",
        "description": "Limpa o histórico visível imediatamente, mantendo um snapshot de recuperação durante o período de recuperação configurado.",
        "warning": "Isto oculta de imediato os dados atuais do painel Histórico. Um snapshot de recuperação é mantido temporariamente para que você possa restaurá-lo nesta aba.",
        "confirm": "Entendo que isto limpará o histórico visível agora.",
        "confirmHelp": "O snapshot de recuperação continua disponível até a política de retenção expirá-lo.",
        "quotaTitle": "Limite mensal de apagamentos",
        "quotaHelp": "Restam {{remaining}} de {{limit}} apagamentos recuperáveis em {{month}}.",
        "quotaBlocked": "O limite mensal de apagamentos recuperáveis foi atingido. Novos snapshots de apagamento ficam bloqueados até o próximo mês."
      },
      "preview": {
        "title": "Prévia",
        "cutoff": "{{total}} item(ns) seriam afetados para registros com mais de {{days}} dias.",
        "total": "{{total}} item(ns) seriam afetados."
      },
      "recovery": {
        "title": "Snapshots de recuperação",
        "description": "Os snapshots são criados antes de um apagamento recuperável ou de uma limpeza e expiram automaticamente.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Criado em {{time}}",
        "expires": "Expira em {{time}}",
        "empty": "Não há snapshots de recuperação disponíveis.",
        "additiveHelp": "A restauração é aditiva: ela mescla as linhas recuperadas de volta ao histórico atual, sem substituir as entradas mais novas.",
        "retentionManagedHelp": "Os snapshots são removidos apenas pela política de retenção, não por esta interface de manutenção."
      },
      "actions": {
        "saveSettings": "Salvar configurações de retenção",
        "previewCleanup": "Prévia da limpeza",
        "runCleanup": "Executar a limpeza",
        "previewPurge": "Prévia do apagamento",
        "purgeVisible": "Apagar o histórico visível",
        "restoreMerge": "Restaurar com mesclagem",
        "restoreReplace": "Restaurar com substituição",
        "deleteSnapshot": "Excluir snapshot",
        "restoreSnapshot": "Restaurar snapshot"
      },
      "messages": {
        "settingsSaved": "Configurações do histórico salvas.",
        "purgeComplete": "O histórico visível foi apagado e a recuperação está disponível.",
        "cleanupComplete": "Limpeza do histórico concluída.",
        "restoreComplete": "Snapshot de recuperação restaurado.",
        "snapshotDeleted": "Snapshot de recuperação excluído.",
        "heatmapSensorUnhidden": "Linha do mapa de calor restaurada."
      },
      "errors": {
        "noHass": "A API do Home Assistant não está pronta.",
        "loadFailed": "Não foi possível carregar os dados de manutenção do histórico.",
        "saveFailed": "Não foi possível salvar as configurações do histórico.",
        "previewFailed": "Não foi possível gerar a prévia da ação de manutenção.",
        "purgeFailed": "Não foi possível apagar o histórico visível.",
        "cleanupFailed": "Não foi possível executar a limpeza.",
        "restoreFailed": "Não foi possível restaurar o snapshot de recuperação.",
        "deleteFailed": "Não foi possível excluir o snapshot de recuperação.",
        "heatmapDisplayFailed": "Não foi possível atualizar as configurações de exibição do mapa de calor."
      },
      "adminPinAction": "PIN de administrador para ações protegidas",
      "adminPinActionHelp": "Necessário para salvar configurações, executar a limpeza, apagar o histórico visível ou restaurar snapshots. As ações de prévia não precisam de PIN.",
      "pinRequired": "Digite um PIN de administrador para executar esta ação protegida.",
      "heatmapDisplay": {
        "title": "Exibição do mapa de calor",
        "description": "Gerencie quais linhas de análise aparecem no mapa de calor sem excluir o histórico nem as análises dos sensores.",
        "explanation": "O mapa de calor agora mostra, por padrão, os sensores com atividade no período selecionado. As linhas ocultas só ficam ocultas na exibição; o histórico do alarme e as análises do mapa de calor continuam disponíveis até a limpeza por retenção removê-los.",
        "analyticsRetentionHelp": "A retenção das análises do mapa de calor é controlada pela política de retenção acima e é independente do período de 7/14/30 dias da visualização do mapa de calor.",
        "hiddenTitle": "Linhas ocultas do mapa de calor",
        "hiddenEmpty": "Nenhuma linha do mapa de calor está oculta.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Reexibir"
      }
    },
    "appearancePreview": {
      "alarm": "Disparo do alarme",
      "sensor": "Atividade de sensor",
      "user": "Ação de usuário",
      "title": "Prévia da aparência"
    },
    "eventColorModes": {
      "themed": "Combinar com o tema selecionado",
      "semantic": "Manter as cores por categoria"
    },
    "appearance": "Aparência",
    "themeFamily": "Tema de cores",
    "navigation": "Visualização do histórico",
    "eventColors": "Cores dos eventos",
    "search": "Pesquisar no histórico",
    "colorMode": "Modo claro e escuro",
    "appearanceDescriptions": {
      "semantic": "Mantém cores distintas para alarme, sensor e usuário, para que as categorias de eventos continuem reconhecíveis de imediato.",
      "themed": "Usa o tema de cores selecionado nos destaques dos eventos, preservando os rótulos, os ícones e o texto acessível.",
      "family": "Muda as superfícies, bordas, destaques, gráficos e controles selecionados do painel, sem alterar o significado dos eventos."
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
      "title": "⚠️ Tentativa de PIN malsucedida",
      "message": "Possível acesso não autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Muitas tentativas. Bloqueado por {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Alerta de SOS / Coação",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor em silêncio",
      "message": "{{sensor}} inativo há {{days}} dias"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor}} detectou atividade"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} foi aberto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectou movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectou água"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectou fumaça"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{{sensor_name}} detectou gás"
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
      "title": "Desarme aceito",
      "message": "O alarme foi desarmado pela ação da notificação."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarme rejeitado",
      "message": "Não foi possível desarmar o alarme pela ação da notificação."
    },
    "sos_action_clear_accepted": {
      "title": "SOS encerrado",
      "message": "O incidente de SOS foi encerrado."
    },
    "sos_action_clear_rejected": {
      "title": "Encerramento do SOS rejeitado",
      "message": "Não foi possível encerrar o incidente de SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS reconhecido",
      "message": "O incidente de SOS foi reconhecido. Encerre-o quando a emergência estiver resolvida."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Reconhecimento do SOS rejeitado",
      "message": "Não foi possível reconhecer o incidente de SOS."
    },
    "notification_action_expired": {
      "title": "Ação expirada",
      "message": "Esta ação de notificação sem PIN expirou. Abra o RUBISE Home Alarm para ver o estado atual."
    },
    "notification_action_no_longer_applies": {
      "title": "A ação não se aplica mais",
      "message": "Esta ação de notificação não corresponde mais ao estado atual do alarme ou do incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {{duration_text}}. Último sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {{duration_text}}. Último sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {{incident_id}} está ativo há {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Atraso de entrada iniciado",
      "message": "{{sensor_name}} foi aberto com o alarme em {{alarm_state_label}}. Desarme em até {{remaining_text}} para evitar o alarme."
    },
    "entry_delay_started_actionable": {
      "title": "Atraso de entrada iniciado",
      "message": "{{sensor_name}} foi aberto com o alarme em {{alarm_state_label}}. Desarme em até {{remaining_text}} para evitar o alarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Atraso de entrada desarmado",
      "message": "O aviso do atraso de entrada foi desarmado."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarme do atraso de entrada rejeitado",
      "message": "Não foi possível desarmar o aviso do atraso de entrada pela ação da notificação."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armação rápida disponível",
      "message": "{{departure_entity_name}} saiu de casa. Toque para armar o alarme no modo {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Armar o alarme?",
      "message": "{{rule_name}} pede para armar o alarme no modo {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarme armado: {{mode_label}}",
      "message": "Alarme armado pela saída do celular às {{time}}, depois que {{departure_subjects}} saiu."
    },
    "phone_departure_arm_blocked": {
      "title": "Pedido de armação não aplicado",
      "message": "O alarme já está armado no modo {{current_mode}}. Desarme e arme de novo para mudar o modo."
    },
    "phone_departure_arm_failed": {
      "title": "Falha ao armar na saída",
      "message": "Não foi possível solicitar o modo {{mode_label}} após a saída. Motivo: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armação na saída ignorada",
      "message": "{{profile_name}} não solicitou a armação. Motivo: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Pedido de armação não aplicado",
      "message": "O alarme já está armado no modo {{current_mode}}. Desarme e arme de novo para mudar o modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Bateria fraca",
      "message": "A bateria de {{sensor}} está fraca"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} parou de informar"
    },
    "sensor_tamper": {
      "title": "⚠️ Violação de sensor",
      "message": "{{sensor}} informa violação"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene silenciada",
      "message": "A sirene foi silenciada. O alarme continua disparado."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene não silenciada",
      "message": "Não foi possível silenciar a sirene pela ação da notificação."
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
        "description": "Ajuste a escala do cartão de alarme da Visão geral para painéis, tablets ou painéis de parede.",
        "custom": "Tamanho personalizado",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Exibição de SOS / Coação",
        "description": "Controle como o Cartão de alarme inteligente mostra incidentes de emergência ativos. A coação silenciosa fica oculta, a menos que seja ativada explicitamente.",
        "showSosIncidents": {
          "label": "Mostrar incidentes de SOS",
          "description": "Mostra no cartão os incidentes de SOS visíveis ou de pânico sonoro."
        },
        "showDuressIncidents": {
          "label": "Mostrar incidentes de coação",
          "description": "Mostra neste cartão os incidentes de coação silenciosa. Deixe desativado em painéis compartilhados ou públicos."
        },
        "showButton": {
          "label": "Mostrar botão SOS visível",
          "description": "Adiciona um botão SOS que exige manter pressionado para confirmar. Vem desativado por padrão para evitar ações de pânico acidentais."
        },
        "holdSeconds": {
          "label": "Tempo de toque do botão SOS",
          "description": "Por quanto tempo o botão SOS visível deve ser mantido pressionado até a confirmação aparecer."
        },
        "showAcknowledge": {
          "label": "Mostrar a ação de reconhecer",
          "description": "Permite que o cartão reconheça incidentes ativos quando a política do back-end permitir."
        },
        "showClear": {
          "label": "Mostrar a ação de encerrar",
          "description": "Permite que o cartão encerre incidentes ativos quando a política do back-end permitir."
        }
      }
    },
    "editor": {
      "size": "Tamanho do cartão",
      "custom": "Personalizado",
      "customSize": "Tamanho personalizado",
      "theme": "Tema",
      "matchThemeElements": "Combinar os controles com o tema",
      "themeGlow": "Brilho do tema",
      "everyday": "Uso diário",
      "appearance": "Aparência",
      "changed": "Alterado",
      "showHeaderIcon": "Mostrar ícone do cabeçalho",
      "pinTakeoverEnabled": "Tela de confirmação por PIN",
      "pinTakeoverTimeout": "Tempo limite da confirmação por PIN",
      "keypadButtonSize": "Tamanho dos botões do teclado",
      "keypadDensity": "Espaçamento do teclado",
      "advancedKeypad": "Opções do teclado",
      "keypadMode": "Comportamento do teclado",
      "activeSensorLimit": "Sensores ativos exibidos",
      "recentActivityLimit": "Atividade recente exibida",
      "general": "Geral",
      "entity": "Entidade",
      "name": "Nome",
      "content": "Conteúdo",
      "keypadPin": "Teclado e PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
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
      "prompt": "Digite um PIN válido para confirmar: {{action}}.",
      "cancel": "Cancelar",
      "ok": "OK",
      "timeout": "Cancela em {{seconds}}s",
      "accepted": "Comando aceito",
      "cancelled": "Digitação do PIN cancelada",
      "expired": "Tempo esgotado para digitar o PIN",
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
      "title": "Incidente de SOS ativo",
      "duressTitle": "Incidente de emergência ativo",
      "active": "Ativo",
      "acknowledged": "Reconhecido",
      "activeFor": "ativo há {{time}}",
      "source": "Origem: {{source}}",
      "acknowledge": "Reconhecer",
      "acknowledgeWithPin": "Reconhecer com PIN",
      "clear": "Encerrar",
      "clearWithPin": "Encerrar com PIN",
      "acknowledgeCommand": "Reconhecer incidente de SOS",
      "clearCommand": "Encerrar incidente de SOS",
      "noActiveIncident": "Nenhum incidente de SOS ativo",
      "button": "SOS",
      "buttonAria": "Mantenha pressionado para iniciar a emergência SOS",
      "buttonHold": "Segure {{seconds}}s",
      "behaviors": {
        "silent_duress": "Coação silenciosa",
        "silent_disarm": "Coação silenciosa",
        "loud_panic": "Pânico sonoro",
        "incident_only": "Somente incidente",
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
        "both": "Ambos"
      },
      "moreViewMode": {
        "label": "Visualização de mais detalhes",
        "takeover": "Tela do cartão",
        "dialog": "Pop-up"
      },
      "iconUrl": {
        "label": "URL do ícone personalizado",
        "description": "URL de imagem opcional. Se não estiver disponível, o emblema do RUBISE é usado."
      },
      "hiddenAction": {
        "title": "Ação oculta",
        "enabled": "Ativar ação oculta",
        "description": "Gesto oculto opcional para ações de emergência/SOS sem mostrar um botão SOS visível.",
        "gesture": "Gesto",
        "gestures": {
          "disabled": "Desativado",
          "cornerTopLeft": "Segurar canto superior esquerdo",
          "cornerTopRight": "Segurar canto superior direito",
          "cornerBottomLeft": "Segurar canto inferior esquerdo",
          "cornerBottomRight": "Segurar canto inferior direito",
          "holdDisarm": "Segurar Desarmar",
          "holdPinButton": "Segurar botão do teclado"
        },
        "holdSeconds": "Duração do toque",
        "pinButton": "Botão do teclado",
        "confirm": "Exigir confirmação",
        "disarmWarning": "Se Desarmar abrir a confirmação por PIN, configure um gesto de botão do teclado como alternativa."
      }
    },
    "hiddenAction": {
      "ready": "Ação pronta",
      "confirm": "Confirmar",
      "cancel": "Cancelar",
      "sent": "Ação enviada",
      "failed": "Falha na ação",
      "prompt": "Confirme esta ação ou cancele."
    },
    "credentialAuth": {
      "ready": "{{user}} autenticado",
      "nextAction": "A próxima ação permitida de armar ou desarmar usará esta credencial."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Cartão RUBISE Home Alarm inteligente",
      "description": "Registre o recurso do cartão personalizado do RUBISE e depois reinicie ou recarregue o Home Assistant antes de adicionar o cartão ao seu painel.",
      "resource": {
        "title": "Recurso do cartão",
        "register": "Registrar o recurso do Cartão inteligente",
        "check": "Verificar recurso",
        "installed": "Instalado",
        "missing": "Ausente",
        "reloadRequired": "Registrado",
        "manualRequired": "Configuração manual necessária",
        "unknown": "Desconhecido",
        "registered": "Registrado",
        "refreshNotice": "Recurso registrado. Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor de painel.",
        "reloadNotice": "Reinicie ou recarregue o Home Assistant antes de adicionar o cartão RUBISE no editor de painel.",
        "refreshHelp": "Se o cartão não aparecer no seletor de cartões, reinicie ou recarregue o Home Assistant e abra o editor de painel novamente.",
        "refreshButton": "Recarregar o Home Assistant",
        "refreshConfirm": "Recarregar o Home Assistant agora? Edições não salvas do painel podem ser perdidas."
      },
      "suggestions": {
        "title": "Sugestões de configuração",
        "expert": {
          "title": "Avançado",
          "description": "Registre o recurso do cartão e depois adicione o cartão manualmente a qualquer painel."
        },
        "recommended": {
          "title": "Recomendado",
          "description": "Use o cartão inteligente do RUBISE como seu cartão de alarme principal. Adicione-o manualmente à Visão geral depois de registrar o recurso. Se quiser só um cartão visível, você mesmo pode remover ou ocultar o cartão de alarme padrão do Home Assistant."
        },
        "compatibility": {
          "title": "Compatibilidade",
          "description": "Use os dois cartões. Mantenha visível o cartão de alarme padrão do Home Assistant e adicione o cartão inteligente do RUBISE ao lado."
        }
      },
      "manual": {
        "title": "Configuração manual do cartão",
        "subtitle": "URL do recurso e exemplo de YAML para configuração avançada/manual.",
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
      "description": "Registre o recurso do cartão RUBISE, reinicie ou recarregue o Home Assistant e depois adicione e configure cada cartão RUBISE no editor de cartões do painel.",
      "guidance": "Cada cartão do painel pode ter o próprio layout, tamanho, tema, comportamento do teclado e exibição de sensores. As configurações de cada cartão têm prioridade."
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
      "testing": "Lista de testes",
      "troubleshooting": "Solução de problemas",
      "history": "Histórico de notificações",
      "security": "Privacidade e segurança",
      "overview": "Como as notificações funcionam",
      "actionable": "Notificações com ações",
      "reminders": "Lembretes de alarme ainda disparado",
      "transports": "Tipos de destino e compatibilidade"
    },
    "copied": "Copiado",
    "historyResults": {
      "failed": {
        "title": "Falhou",
        "description": "O RUBISE tentou a solicitação, mas ela falhou ou excedeu o tempo. A explicação é sanitizada."
      },
      "skipped": {
        "title": "Ignorado",
        "description": "O RUBISE deliberadamente não enviou a este destino porque ele estava desativado, vazio, filtrado, deduplicado ou substituído."
      },
      "pending": {
        "title": "Pendente",
        "description": "A solicitação começou, mas ainda não há um resultado final do serviço."
      },
      "accepted": {
        "title": "Aceito",
        "description": "O Home Assistant concluiu a chamada do serviço notify. Isso não prova a exibição no celular nem a leitura por uma pessoa."
      },
      "interrupted": {
        "title": "Interrompido",
        "description": "O RUBISE foi reiniciado ou recarregado antes de o resultado ser conhecido."
      }
    },
    "content": {
      "escalationEventTitle": "Evento do Home Assistant",
      "openRubiseTitle": "Abrir o RUBISE",
      "groupsPurposeTitle": "Por que usar grupos",
      "ruleSeverityTitle": "Gravidade do evento",
      "timerModeTitle": "Lembrete por temporizador",
      "alarmEscalationTitle": "Escalonamento do alarme",
      "severityTitle": "Comportamento por gravidade",
      "escalationTargetsTitle": "Destinos adicionais",
      "actionableOptionalTitle": "Opcional por design",
      "compatibilityTitle": "Modo de compatibilidade",
      "clearReplaceTitle": "Limpar e depois substituir",
      "languageTemplatesTitle": "Modelos por idioma",
      "rulesPurposeTitle": "Regras de roteamento de eventos",
      "generalEnableTitle": "Ativar as notificações",
      "groupResolutionTitle": "Expansão por dispositivo",
      "activityGatedTitle": "Exigir nova atividade",
      "replaceIncidentTitle": "Substituir por incidente",
      "deviceLanguageTitle": "Idioma da notificação",
      "platformTitle": "Recursos da plataforma",
      "sosActionsTitle": "Ações do incidente de SOS",
      "currentRegistryTitle": "Registro atual de eventos",
      "noPinActionsTitle": "Ações sem PIN",
      "validationTitle": "Prévia e validação",
      "historyRetentionTitle": "Retenção e limpeza",
      "generalShortcutsTitle": "Atalhos de configuração",
      "writingTitle": "Como escrever mensagens úteis",
      "emptyGroupTitle": "Grupos vazios ou desativados",
      "reminderRepeatTitle": "Repetição e contagem máxima",
      "defaultModeTitle": "Modo de notificação padrão",
      "deliveryOrderTitle": "Ordem de resolução do comportamento",
      "deviceTemplatesTitle": "Modelos específicos de dispositivo",
      "sharedEngineTitle": "Um único mecanismo de envio compartilhado",
      "volumeOverrideTitle": "Volume e substituição no dispositivo",
      "reminderEscalationTitle": "Lembrete versus escalonamento",
      "sosEscalationTitle": "Escalonamento de SOS e coação",
      "editorDeliveryTitle": "Substituição do comportamento de envio",
      "historyGroupsTitle": "Grupos e dispositivos resolvidos",
      "historyDismissedTitle": "Eventos de recebido e de limpo",
      "historyPrivacyTitle": "Prévia da mensagem e privacidade",
      "earlyActivityTitle": "Atividade antes do intervalo",
      "disarmActionTitle": "Desarme e verificação de PIN",
      "receiptTitle": "Política de recibo do Companion",
      "ruleTemplateDifferenceTitle": "Regras de roteamento versus modelos",
      "durableActionsTitle": "Ações duráveis protegidas por PIN",
      "deliveryKeysTitle": "Chaves de comportamento de envio disponíveis",
      "ruleTargetsTitle": "Destinos e proteção contra duplicatas",
      "deviceIdentityTitle": "Identidade e transporte do destino",
      "editorReceiptTitle": "Substituição da política de recibo",
      "groupHistoryTitle": "Histórico após mudanças na configuração",
      "receiptKeysTitle": "Chaves de política de recibo disponíveis",
      "historyReceiptsTitle": "Aceitação pelo serviço versus recibo",
      "deviceLanguageBody": "Cada dispositivo pode receber o seu próprio idioma, independente do idioma do painel.",
      "compatibilityBody": "Envia as mensagens do ciclo de vida separadamente, para dispositivos com suporte limitado à substituição.",
      "groupsPurposeBody": "Os grupos oferecem conjuntos reutilizáveis de destinatários, como administradores ou contatos de emergência.",
      "historyGroupsBody": "O envio a um grupo cria um registro por dispositivo resolvido e preserva a rota original.",
      "escalationTargetsBody": "Os destinos de escalonamento são avisados depois do atraso e não substituem os destinos imediatos do evento.",
      "openRubiseBody": "Abrir o RUBISE leva ao painel relevante. Por si só, não altera o estado do alarme nem do incidente.",
      "activityGatedBody": "Um lembrete é enviado somente depois de uma nova atividade de sensor qualificada, enquanto o alarme continua disparado.",
      "ruleSeverityBody": "A gravidade afeta o comportamento do dispositivo, a menos que exista uma substituição mais específica do evento ou do Editor de mensagens.",
      "actionableOptionalBody": "Uma notificação pode continuar apenas informativa. Ative as ações somente onde o controle remoto for adequado.",
      "templateFallbackDiagram": "substituição do dispositivo\n  -> substituição do evento por idioma\n  -> modelo base do evento\n  -> reserva interna segura",
      "escalationEventBody": "Um evento opcional permite que automações avançadas reajam. Use um nome estável e evite segredos nos payloads.",
      "sosActionsBody": "As ações de reconhecer ou encerrar o SOS usam a política de controle de incidentes e o caminho de autorização configurado.",
      "clearReplaceBody": "Limpa a exibição anterior antes de enviar a etapa mais nova, sem invalidar as ações duráveis nem o histórico.",
      "deviceTemplatesBody": "Uma substituição por dispositivo pode especializar um único ponto final. Mantenha as substituições raras para que o texto compartilhado continue fácil de manter.",
      "ruleTemplateDifferenceBody": "As regras respondem a quem recebe um evento. O Editor de mensagens responde ao que a pessoa vê e pode substituir o comportamento de envio.",
      "rulesPurposeBody": "As regras decidem quais dispositivos ou grupos recebem cada evento estruturado. Elas não correspondem aos títulos das mensagens renderizadas.",
      "disarmActionBody": "Desarmar com proteção de PIN abre o fluxo seguro do RUBISE. Os PINs nunca são guardados em modelos nem no Histórico de notificações.",
      "validationBody": "Veja a prévia de cada idioma e teste o dispositivo pretendido, nomes longos, rótulos de ações, gravidade, comportamento e recibos.",
      "historyRetentionBody": "Limpar remove apenas os registros de envio de notificações, não o Histórico do alarme, o histórico de SOS, a configuração nem os incidentes.",
      "noPinActionsBody": "As ações sem PIN exigem configuração explícita e escopo limitado; não devem virar controles permanentes reutilizáveis.",
      "replaceIncidentBody": "Uma etapa mais avançada do ciclo de vida pode substituir visualmente uma etapa anterior. O Alarme disparado deve continuar mais recente que o Atraso de entrada.",
      "escalationSafety": "O escalonamento pode avisar mais pessoas ou revelar o estado do SOS. Teste os atrasos, os limites de repetição, os destinatários e os ouvintes.",
      "historyDismissedBody": "Os horários de recebido e de limpo, quando compatíveis, são evidência de interação com o dispositivo. Limpo pode significar dispensa ou substituição.",
      "groupHistoryBody": "O Histórico guarda instantâneos seguros dos nomes de destinos e grupos durante o período de retenção, sem reter credenciais de serviço.",
      "placeholderBody": "Use somente as variáveis listadas para o evento. Teste a ausência do contexto opcional, em vez de inserir em silêncio dados sem relação.",
      "quickSetupIntro": "Siga estas etapas em ordem para uma primeira configuração previsível. Teste cada camada antes de adicionar escalonamento ou substituições por dispositivo.",
      "alarmEscalationBody": "Configure o atraso, a gravidade, os destinos adicionais, o evento opcional, o intervalo de repetição e o máximo de repetições para alarmes sem solução.",
      "sosEscalationBody": "O escalonamento de SOS é independente. A coação silenciosa pode revelar o estado de emergência, então escolha destinos confiáveis e teste o fluxo.",
      "editorDeliveryBody": "Herdar mantém o comportamento normal. Silencioso, Vibrar ou Som explícitos substituem esse modelo de evento e são registrados no histórico.",
      "escalationIntro": "O escalonamento só ocorre quando um alarme ou incidente de SOS continua sem solução depois do seu atraso. Os destinos imediatos são avisados primeiro.",
      "testingIntro": "Teste desde o envio simples até o comportamento do ciclo de vida. Um teste básico não prova o roteamento do alarme, as substituições, as ações nem os recibos.",
      "emptyGroupBody": "Um grupo sem destinos ativados não consegue enviar. O RUBISE registra um resultado seguro de ignorado e não inventa um destinatário substituto.",
      "historyIntro": "O Histórico de notificações é um registro operacional de curta retenção que explica por que o RUBISE escolheu um destino e o que conseguiu verificar.",
      "deviceIdentityBody": "Escolha o destino ou o identificador exato descoberto para o ponto final. O nome amigável do RUBISE é só um rótulo; o envio usa o tipo de destino e o identificador de transporte salvos.",
      "severityBody": "Info, Aviso, Crítico e Emergência podem resultar em silencioso, vibrar ou som. As substituições explícitas do Editor de mensagens têm prioridade.",
      "generalShortcutsBody": "Use os atalhos de Geral para ir direto às configurações relacionadas. Trocar de aba preserva os valores de rascunho já mantidos por Notificações.",
      "reminderRepeatBody": "O tempo de repetição controla os lembretes seguintes. Um máximo limita os envios; zero pode continuar até a resolução, quando a interface indicar esse comportamento.",
      "actionableIntro": "As notificações com ações adicionam comandos como Desarmar ou Abrir o RUBISE. Os pedidos ainda passam pela autorização e pelas verificações de estado do RUBISE.",
      "timerModeBody": "Quando não se exige nova atividade, o lembrete segue o intervalo configurado. O foco da mensagem continua sendo há quanto tempo o alarme está disparado.",
      "actionSecurityWarning": "Trate as notificações com ações como controles remotos. Prefira a proteção por PIN, dispositivos confiáveis e o menor conjunto de ações necessário.",
      "languageTemplatesBody": "Edite um evento e um idioma por vez. O idioma do dispositivo seleciona o catálogo renderizado, e o texto personalizado ausente segue a cadeia de reserva.",
      "reminderEscalationBody": "Os lembretes mantêm informados os destinatários atuais. O escalonamento pode avisar destinatários adicionais ou disparar um evento de automação após outro atraso.",
      "writingBody": "Comece pelo fato do ciclo de vida e depois a origem e o momento. Nos lembretes, a duração do alarme é o principal e a atividade do sensor é o contexto de apoio.",
      "historyReceiptsBody": "Aceito significa que o Home Assistant concluiu a chamada do serviço. Confirmado pelo Companion significa que chegou um evento correlacionado do app. Nenhum dos dois prova que uma pessoa leu.",
      "platformBody": "Android e iOS diferem em canais, substituição, recibos e ações. O RUBISE aplica os campos seguros compatíveis e mantém o roteamento consistente.",
      "editorIntro": "O Editor de mensagens personaliza os títulos, os textos, o comportamento, a política de recibo e as ações dos eventos registrados, sem alterar as regras de roteamento.",
      "earlyActivityBody": "A atividade pode ser observada antes de um lembrete ser devido. O mecanismo espera o tempo configurado, em vez de enviar duplicatas sem controle.",
      "editorReceiptBody": "Herdar usa a política do dispositivo. Pedir recibo solicita eventos de correlação aos apps Companion compatíveis. Não solicitado evita a espera.",
      "globalDisableWarning": "Desativar as notificações pode remover caminhos remotos de aviso e controle. Verifique de forma independente as sirenes e os painéis locais antes de confiar nesta configuração.",
      "overrideWarning": "A substituição de som ou volume pode contornar o volume habitual do celular ou as expectativas de foco. Reserve-a para caminhos urgentes deliberados e teste cada dispositivo.",
      "durableActionsBody": "Uma notificação mais nova ou uma substituição visual não invalida uma ação mais antiga protegida por PIN. Um PIN válido e o estado atual decidem o resultado.",
      "volumeOverrideBody": "Payloads de substituição da plataforma podem contornar o comportamento sonoro normal do celular para certas gravidades. O suporte varia conforme o sistema operacional e a versão do app.",
      "securityIntro": "As notificações podem expor o estado da residência e dar controle remoto. Aplique o menor privilégio aos destinatários, às ações, às prévias e às substituições urgentes.",
      "historyPrivacyBody": "O armazenamento da prévia vem desativado por padrão. PINs, tokens de ação, credenciais, IDs de tags, coordenadas, segredos de serviço e payloads brutos nunca devem ser guardados.",
      "deliveryOrderBody": "O RUBISE resolve primeiro uma substituição explícita do Editor de mensagens, depois a política do evento e do fluxo do alarme, depois o comportamento por gravidade e, por fim, o padrão do dispositivo.",
      "remindersIntro": "Os lembretes de alarme ainda disparado informam que um alarme continua Disparado. Eles são separados da notificação inicial de Alarme disparado e dos alertas somente de sensor.",
      "ruleTargetsBody": "Selecione apenas os destinatários que precisam do evento. Dispositivos diretos e grupos podem resolver para o mesmo ponto final; o roteamento aplica proteção contra duplicatas por evento e destino.",
      "groupResolutionBody": "No momento do envio, um grupo se expande para os dispositivos ativados. Cada destino recebe o seu próprio idioma, comportamento, chamada de serviço e registro no Histórico, preservando a rota do grupo.",
      "defaultModeBody": "Os eventos de disparo do alarme e os eventos sem um comportamento mais específico usam o padrão do dispositivo. Os rótulos de gravidade classificam os demais eventos e não substituem o padrão do fluxo do alarme.",
      "currentRegistryBody": "O sistema em execução informa {{count}} definições de eventos de notificação registradas. Os IDs técnicos são mostrados para automações e solução de problemas; as mensagens normais usam rótulos traduzidos.",
      "currentRegistryBody_one": "O sistema em execução informa {{count}} definição de evento de notificação registrada. Os IDs técnicos são mostrados para automações e solução de problemas; as mensagens normais usam rótulos traduzidos.",
      "receiptBody": "A aceitação pelo Home Assistant prova apenas que a chamada notify foi concluída. Os apps Companion compatíveis podem emitir depois eventos de recebido ou de limpo. São sinais do app, não prova de que uma pessoa leu a mensagem.",
      "devicesIntro": "Um dispositivo de notificação é um destino do RUBISE apoiado por um transporte tipado do Home Assistant. Ele guarda idioma, comportamento padrão, comportamento por gravidade, política de recibo, metadados da plataforma e recursos, independentemente do nome amigável.",
      "entryTriggeredBoundary": "O atraso de entrada é apenas um aviso antes do disparo. Se o alarme passar para Disparado, o RUBISE cria e roteia de forma independente o Alarme disparado. O Atraso de entrada nunca deve suprimi-lo nem substituí-lo.",
      "generalEnableBody": "A chave global controla o envio das notificações do RUBISE. Desligá-la pausa os envios normais, mas não altera o estado do alarme, os incidentes, as regras, os registros de dispositivos nem as notificações do Home Assistant criadas em outro lugar.",
      "overviewIntro": "O RUBISE cria um evento estruturado, resolve as regras e os destinos, renderiza o idioma e o modelo corretos, aplica o comportamento de envio, pede ao Home Assistant que chame cada serviço notify e registra um resultado de envio por dispositivo resolvido.",
      "pipelineDiagram": "Evento do RUBISE\n  -> configuração do evento e regras de roteamento\n  -> resolução de grupos e dispositivos\n  -> idioma e modelo da mensagem\n  -> gravidade e comportamento de envio\n  -> serviço notify do Home Assistant\n  -> recibo opcional do Companion\n  -> Histórico de notificações",
      "sharedEngineBody": "O ciclo de vida do alarme, o SOS, os Alertas de sensores, os lembretes, o escalonamento, o acesso temporário, a saída do celular, as mensagens do sistema e os envios de teste usam o mesmo modelo de dispositivos, grupos, comportamento, idioma e histórico. Uma falha ao gravar o histórico nunca deve bloquear uma notificação de alarme ou de SOS.",
      "placeholderTitle": "Variáveis",
      "mobileAppTransportTitle": "Mobile App",
      "html5TransportTitle": "Push do navegador (HTML5)",
      "notifyEntityTransportTitle": "Entidade notify",
      "legacyTransportTitle": "Serviço notify legado",
      "eventOutputTransportTitle": "Saída de evento",
      "transportDiscoveryTitle": "Descoberta e propriedade",
      "capabilityNegotiationTitle": "Envio ciente dos recursos",
      "transportReceiptTitle": "Limites da aceitação e do recibo",
      "legacyTransportBody": "Chama um serviço notify configurado explicitamente, para integrações que não expõem uma entidade notify. Isso preserva a compatibilidade, mas as opções específicas do serviço não são tratadas como recursos portáteis.",
      "transportsIntro": "O RUBISE normaliza vários transportes de notificação do Home Assistant em um único modelo de roteamento. O tipo de destino determina quais recursos de envio estão disponíveis; os recursos sem suporte são omitidos, em vez de adivinhados.",
      "mobileAppTransportBody": "Chama um serviço notify.mobile_app_* pertencente ao registro de um app Companion. É o tipo de destino mais completo e pode oferecer botões de ação, opções de envio do Android ou do iOS, comportamento de substituição e eventos de recibo do Companion.",
      "transportDiscoveryBody": "A descoberta usa o registro do Home Assistant e os metadados de serviço, quando disponíveis. Revise manualmente os candidatos ambíguos; o RUBISE não deve atribuir propriedade por correspondência aproximada de nomes nem redirecionar em silêncio um destino para outro dispositivo da residência.",
      "notifyEntityTransportBody": "Chama uma entidade notify.* descoberta pela ação notify compatível do Home Assistant. Os recursos dependem da integração que é dona da entidade, então o RUBISE envia o envelope portátil de título e mensagem, a menos que haja suporte mais rico declarado.",
      "html5TransportBody": "Usa o push HTML5 do Home Assistant para navegadores registrados. As permissões do navegador, as restrições em segundo plano e a saúde da assinatura afetam o envio. Se um registro expirar, registre o navegador de novo, recarregue as Notificações push HTML5, verifique novamente e substitua o endpoint salvo quando surgir um novo. O RUBISE preserva o destino estável e as suas rotas. Ações exclusivas de celular, canais da plataforma e confirmação de recibo do Companion não são presumidos.",
      "capabilityNegotiationBody": "Ações, pedidos de recibo, substituições de som, payloads da plataforma e metadados de substituição só são aplicados quando o destino declara suporte. Idioma, modelos, grupos, regras e Histórico são comuns a todos os tipos de destino.",
      "eventOutputTransportBody": "Dispara um evento do Home Assistant com um envelope de notificação limitado e versionado. Destina-se a automações e pontes de compatibilidade, não como prova de envio ao dispositivo. Os modos de evento direto e compartilhado e as predefinições padrão ou mínima controlam o roteamento e o nível de detalhe.",
      "eventOutputPrivacyHelp": "As Saídas de evento podem expor às automações o contexto renderizado da notificação e do alarme. Use a saída mínima sempre que possível, valide a versão do esquema e encaminhe apenas os campos necessários. O RUBISE nunca inclui PINs, tokens de ação, segredos de credenciais nem coordenadas brutas de localização no envelope canônico.",
      "transportReceiptBody": "Aceito significa que o Home Assistant concluiu a chamada do serviço ou da ação. Os destinos Companion compatíveis podem confirmar depois um recibo do app, e os navegadores HTML5 compatíveis podem emitir retornos de recebido, clicado ou fechado. Outras entidades notify, serviços legados e Saídas de evento podem não ter um recibo equivalente no dispositivo, então o Histórico não deve chamá-los de entregues nem lidos."
    },
    "context": {
      "open": "Abrir a ajuda de {{section}}",
      "description": "Precisa de orientação para esta seção? Abra o tópico correspondente sem sair de Notificações."
    },
    "tests": {
      "group": {
        "title": "Expansão do grupo",
        "description": "Confirme um resultado no histórico para cada dispositivo resolvido."
      },
      "severity": {
        "title": "Comportamento por gravidade",
        "description": "Teste os mapeamentos de Info, Aviso, Crítico e Emergência."
      },
      "editor": {
        "title": "Reserva do modelo",
        "description": "Teste idiomas, rótulos longos, contexto ausente e substituições de comportamento."
      },
      "actionable": {
        "title": "Autorização das ações",
        "description": "Teste PINs válidos e inválidos, a rejeição por estado, ações antigas duráveis e o controle de incidentes."
      },
      "basic": {
        "title": "Envio básico ao dispositivo",
        "description": "Envie um teste comum a cada dispositivo configurado."
      },
      "reminder": {
        "title": "Lembrete de alarme ainda disparado",
        "description": "Verifique o tempo, a condição de atividade, o texto centrado no alarme e o comportamento de parada."
      },
      "override": {
        "title": "Substituição de som e volume",
        "description": "Verifique os eventos urgentes no celular de verdade, com as suas configurações de foco e de volume."
      },
      "escalation": {
        "title": "Atraso e repetições do escalonamento",
        "description": "Verifique os destinos adicionais, o disparo do evento, o intervalo e a contagem máxima."
      },
      "lifecycle": {
        "title": "Do atraso de entrada ao Alarme disparado",
        "description": "Deixe o atraso de entrada expirar e verifique uma notificação e um registro de histórico separados de Alarme disparado."
      },
      "receipt": {
        "title": "Correlação de recibos",
        "description": "Verifique se os eventos de recebido ou de limpo compatíveis correspondem à linha certa; recibos ausentes continuam desconhecidos."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nada foi enviado",
        "description": "Verifique a chave global, a regra do evento, o dispositivo, o serviço notify, a participação no grupo e o histórico de ignorados."
      },
      "actionRejected": {
        "title": "Uma ação foi rejeitada",
        "description": "Verifique a autorização do PIN, o bloqueio, o estado atual, as permissões e o escopo sem PIN."
      },
      "noSound": {
        "title": "O celular ficou em silêncio",
        "description": "Verifique o comportamento resolvido, o mapeamento de gravidade, o canal, o modo de foco, o volume e as restrições da plataforma."
      },
      "olderAction": {
        "title": "Uma ação antiga ainda funciona",
        "description": "Isso é esperado para ações duráveis protegidas por PIN; um PIN válido e o estado atual decidem o resultado."
      },
      "overrideMissing": {
        "title": "A substituição de volume não foi aplicada",
        "description": "Verifique a gravidade selecionada, o comportamento de Som efetivo, o suporte da plataforma e os detalhes do histórico."
      },
      "editorOverride": {
        "title": "O comportamento do Editor de mensagens é diferente",
        "description": "Uma substituição explícita do evento tem prioridade sobre os padrões do dispositivo. Escolha Herdar para restaurar a resolução normal."
      },
      "partialGroup": {
        "title": "Só parte do grupo recebeu",
        "description": "Filtre por grupo e compare cada dispositivo quanto a resultados desativados, ignorados, malsucedidos ou sem suporte."
      },
      "actionsMissing": {
        "title": "Faltam as ações da notificação",
        "description": "Confirme que o evento e o dispositivo aceitam ações e que o envio usou um caminho com ações."
      },
      "receiptMissing": {
        "title": "Nenhum recibo do Companion apareceu",
        "description": "O suporte varia. Confirme que o recibo foi solicitado e inspecione os diagnósticos sem correspondência. A ausência é desconhecida, não prova de falha."
      },
      "triggerMissing": {
        "title": "O Atraso de entrada chegou, mas o Alarme disparado não",
        "description": "Confirme que o alarme chegou a Disparado e que o Alarme disparado está ativado e roteado. O Atraso de entrada nunca é um substituto."
      },
      "acceptedNotReceived": {
        "title": "O histórico diz Aceito, mas o celular não exibiu",
        "description": "Aceito significa apenas que o Home Assistant aceitou a chamada. Verifique a rede, o registro do app, as restrições do sistema, os canais e as permissões."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Enviar um teste básico",
        "description": "Confirme que o Home Assistant aceita a chamada do serviço e que o ponto final pretendido a recebe."
      },
      "rules": {
        "title": "Atribuir regras de eventos",
        "description": "Escolha os destinatários e a gravidade dos eventos registrados."
      },
      "editor": {
        "title": "Personalizar as mensagens",
        "description": "Veja a prévia das traduções, das variáveis, do comportamento, da política de recibo e das ações."
      },
      "groups": {
        "title": "Montar grupos de destinatários",
        "description": "Crie grupos reutilizáveis e verifique se todos os membros estão ativados."
      },
      "discover": {
        "title": "Descobrir ou adicionar dispositivos",
        "description": "Registre cada serviço notify pretendido e dê a ele um nome claro."
      },
      "actionable": {
        "title": "Ativar as ações necessárias",
        "description": "Prefira ações protegidas por PIN e teste a rejeição além do sucesso."
      },
      "escalation": {
        "title": "Adicionar o escalonamento com cuidado",
        "description": "Selecione destinos adicionais com atraso, eventos opcionais e repetições limitadas."
      },
      "history": {
        "title": "Verificar o Histórico de notificações",
        "description": "Confira as tentativas por dispositivo, as rotas, a aceitação, os recibos, as falhas e os ignorados."
      },
      "enable": {
        "title": "Ativar o envio de notificações",
        "description": "Ative as Notificações e confirme que os serviços notify do Home Assistant estão disponíveis."
      },
      "reminders": {
        "description": "Escolha só temporizador ou a condição de atividade, o tempo de repetição e os limites.",
        "title": "Configurar os lembretes"
      },
      "configureDevice": {
        "description": "Defina o idioma, o modo padrão, o comportamento por gravidade, a política de recibo e as substituições de plataforma necessárias.",
        "title": "Configurar cada dispositivo"
      }
    },
    "title": "Ajuda das notificações",
    "tableOfContents": "Tópicos da ajuda das notificações",
    "unavailable": "A ajuda das notificações está temporariamente indisponível.",
    "deliveryUnaffected": "A configuração e o envio de notificações continuam disponíveis.",
    "security": {
      "coordinates": "As notificações e o histórico delas não devem guardar coordenadas de GPS nem payloads de rastreadores.",
      "receipts": "Os recibos do Companion confirmam um evento correlacionado do app, não que uma pessoa leu ou entendeu a mensagem.",
      "tokens": "Assinaturas de ações, URLs de webhook, credenciais de serviço e payloads brutos ficam fora do histórico visível ao usuário e dos metadados da ajuda.",
      "sharedDevices": "Revise tablets compartilhados, grupos, destinos de escalonamento e prévias, porque as mensagens podem revelar informações da residência e de segurança.",
      "pin": "Os PINs são validados somente por fluxos seguros de alarme ou de incidente e nunca devem aparecer em modelos, prévias, histórico nem diagnósticos."
    },
    "readOnly": "Este guia é somente leitura. Abri-lo não salva configurações, não descarta rascunhos nem envia notificações.",
    "metadataUnavailable": "Não foi possível carregar o registro ativo de notificações. O guia de configuração continua disponível, mas as listas técnicas podem estar incompletas.",
    "introduction": "Configure, teste e resolva problemas das notificações do RUBISE, do roteamento até o recebimento no dispositivo. Este guia segue o mecanismo de notificações atual.",
    "copyAria": "Copiar exemplo para a área de transferência"
  },
  "credentialManager": {
    "title": "Gerenciador de credenciais",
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
      "next": "Próxima",
      "previous": "Anterior",
      "addOverride": "Adicionar ajuste",
      "applyFilters": "Aplicar filtros",
      "runSafeTest": "Executar teste seguro",
      "enroll": "Cadastrar credencial",
      "forgetReader": "Esquecer leitor obsoleto",
      "configureSource": "Configurar ou remover origem",
      "removeSource": "Remover origem",
      "configureBehavior": "Configurar comportamento do leitor",
      "removeOverride": "Remover ajuste",
      "clearAll": "Limpar tudo",
      "cleanupNow": "Limpar agora",
      "deleteFiltered": "Excluir filtradas",
      "enableReader": "Ativar leitor",
      "disableReader": "Desativar leitor",
      "restoreReader": "Restaurar leitor",
      "configureDefault": "Configurar padrão",
      "addTag": "Adicionar tag ou impressão digital"
    },
    "labels": {
      "active": "Ativa",
      "signed_out": "Desconectada",
      "disabled": "Desativada",
      "removed": "Removida",
      "unavailable": "Indisponível",
      "event": "Evento",
      "result": "Resultado",
      "allUsers": "Todos os usuários",
      "allCredentials": "Todas as credenciais",
      "allReaders": "Todos os leitores",
      "chooseCredential": "Escolher credencial",
      "chooseReader": "Escolher leitor",
      "unknownReader": "Leitor desconhecido",
      "reader": "Leitor",
      "orphaned": "Órfã",
      "replaced": "Substituída",
      "credential": "Credencial",
      "unknownUser": "Usuário desconhecido",
      "securityCapability": "Capacidade de segurança",
      "additionalVerification": "Verificação adicional",
      "review": "Revisar",
      "user": "Usuário",
      "label": "Rótulo"
    },
    "behavior": {
      "identifyOnly": "Somente identificar",
      "directAction": "Ação direta",
      "singleAction": "Ação única",
      "inheritReader": "Herdar do leitor",
      "credentialOnly": "Somente credencial",
      "authorizeNextAction": "Autenticação",
      "credentialThenPin": "Credencial e depois PIN",
      "stateAware": "Armar / Desarmar conforme o estado"
    },
    "readers": {
      "overrides": "Ajustes por credencial e leitor",
      "sources": {
        "homeAssistant": "Tags do Home Assistant",
        "esphome": "Leitores ESPHome",
        "mqtt": "Leitores MQTT",
        "rfBridge": "Leitores RF Bridge",
        "external": "Leitores externos",
        "companion": "Leitores Home Assistant / Companion"
      },
      "safeFallback": "Alternativa segura do sistema",
      "inactiveGroup": "Indisponíveis, removidos e órfãos",
      "safeFallbackHelp": "Usada somente quando nem um ajuste de credencial e leitor nem o padrão do leitor definem um comportamento.",
      "overridesHelp": "Use-os somente quando uma credencial deve se comportar de forma diferente em um leitor. Os ajustes por par têm prioridade sobre o padrão da credencial; os ajustes órfãos continuam visíveis, mas não podem conceder autoridade.",
      "retiredHelp": "Este leitor é mantido para auditoria e para a visibilidade de políticas órfãs. Ele não pode identificar, autorizar, cadastrar nem executar ações.",
      "pairHelp": "Esta exceção vale apenas para a credencial e o leitor citados acima. Remova-a para voltar ao padrão da credencial.",
      "openEsphomeManager": "Abrir o Gerenciador ESPHome",
      "labels": {
        "growStatus": "Módulo Grow",
        "desiredMethod": "Método desejado",
        "expectedFirmware": "Firmware esperado",
        "observedFirmware": "Firmware observado"
      },
      "readiness": {
        "ready": "Pronto para o cadastro",
        "notReady": "Não está pronto para o cadastro"
      },
      "chooseExactBinding": "Escolha um Vínculo de leitor exato",
      "availableUnlinked": "Leitores ESPHome disponíveis / sem vínculo",
      "physicalManagedByEsphome": "Leitor físico gerenciado pelo Gerenciador ESPHome",
      "exactBindingRequired": "Selecione um Vínculo de leitor atual, com identidade de leitor verificada, antes de iniciar o cadastro de impressão digital.",
      "availableUnlinkedHelp": "Revise os leitores ESPHome gerenciados que não estão ligados a um Vínculo de leitor atual, precisam de reparo do ciclo de vida ou estão offline.",
      "physicalManagedByEsphomeHelp": "O firmware, a segurança do módulo, a recuperação, a substituição e o diagnóstico do hardware são controlados no Gerenciador ESPHome. O Gerenciador de credenciais só gerencia vínculos lógicos e o cadastro.",
      "templatePolicy": "Modelos existentes",
      "chooseAdoptUser": "Escolha o usuário dono desta impressão digital",
      "templatePolicyAdoptConfirm": "Adotar o modelo correspondente",
      "templatePolicyFresh": "Cadastrar na próxima posição vazia",
      "templatePolicyErase": "Apagar os modelos e cadastrar do zero",
      "templatePolicyAdopt": "Manter e adotar os modelos existentes (correspondência em tempo real)",
      "templatePolicyAdoptMatched": "Posição {{slot}} correspondente. Escolha o usuário e o rótulo. O número da posição, sozinho, não atribui a propriedade.",
      "templatePolicyHelp": "Adote uma correspondência em tempo real somente depois que a posição correspondente for mostrada; o número da posição nunca atribui a propriedade. Apagar exclui todos os modelos do módulo, inclusive as impressões digitais já atribuídas a usuários.",
      "templateInventory": "Inventário do módulo físico: {{occupied}} de {{capacity}} posições ocupadas.",
      "policySummary": "Comportamento: {{behavior}} · Verificação: {{verification}} · Autoridade máxima: {{capability}}"
    },
    "test": {
      "ready": "Pronto",
      "needsAttention": "Requer atenção",
      "testing": "Testando…",
      "title": "Testar tags e impressões digitais",
      "help": "Este teste resolve a prontidão de reconhecimento e a política efetiva. Ele nunca cadastra uma credencial nem opera o alarme.",
      "scanHelp": "Aproxime uma tag ou um dedo para ver se é reconhecido. Durante o teste, as leituras neste leitor só mostram um resultado aqui. Elas não controlam o alarme. Os outros leitores funcionam normalmente.",
      "start": "Iniciar teste",
      "stop": "Parar teste",
      "waiting": "Aguardando uma leitura. Tempo restante: {{time}}",
      "ended": "O teste terminou.",
      "endedArmed": "O teste terminou porque o alarme não está mais desarmado. As leituras voltaram a funcionar normalmente.",
      "withoutScan": "Verificar sem leitura",
      "recognized": "Reconhecido",
      "notRecognized": "Não reconhecido",
      "refused": "Reconhecido, mas recusado",
      "outcome": "No uso normal: {{result}}",
      "failed": "Não foi possível iniciar ou atualizar o teste de leitura.",
      "reasons": {
        "credentialDisabled": "Esta credencial está desativada.",
        "userDisabled": "A conta desta pessoa está desativada.",
        "access": "O acesso desta pessoa não é válido no momento.",
        "credentialKind": "Este leitor não aceita este tipo de credencial.",
        "role": "A função desta pessoa não é permitida neste leitor.",
        "credentialReader": "Esta credencial não é permitida neste leitor.",
        "reader": "Este leitor está desativado ou não é confiável o suficiente.",
        "action": "Esta ação não é permitida ou não está configurada.",
        "tagContent": "O conteúdo da tag mudou ou não pode ser verificado.",
        "fingerprintModule": "O módulo de impressão digital não conseguiu verificar esta leitura.",
        "tagReader": "Esta tag não está configurada para este leitor.",
        "tagLimits": "A tag não pode ser usada agora. Verifique os dias, os horários e o último dia em Receitas."
      }
    },
    "help": {
      "policy": "Política",
      "troubleshooting": "Solução de problemas",
      "verify": "Verificar",
      "present": "Apresentar",
      "security": "Segurança",
      "ownership": "Propriedade",
      "flow": "Como funciona",
      "applyPolicy": "Aplicar a política",
      "flowTitle": "Fluxo da credencial",
      "topics": "Tópicos de ajuda do Gerenciador de credenciais",
      "presentHelp": "Um leitor informa o alias de uma credencial.",
      "verifyHelp": "O RUBISE identifica o usuário e verifica o acesso.",
      "applyPolicyHelp": "Ajuste, padrão do leitor e, por fim, alternativa segura.",
      "troubleshootingHelp": "Use Testar para confirmar o reconhecimento e a política efetiva sem armar nem desarmar. Configure o transporte ESPHome e MQTT nos painéis responsáveis. Os leitores removidos continuam visíveis para auditoria até serem esquecidos explicitamente."
    },
    "activity": {
      "loading": "Carregando…",
      "title": "Atividade das credenciais",
      "records": "{{count}} registros · página {{page}} de {{pages}}",
      "records_one": "{{count}} registro · página {{page}} de {{pages}}",
      "cleanupHelp": "As ações de limpeza exigem um PIN de administrador e a autorização do Bloqueio de configuração. Excluir filtradas exige pelo menos um filtro ativo.",
      "entry": "Atividade da credencial",
      "actions": {
        "credential_authenticated": "Credencial aceita",
        "credential_denied": "Credencial negada",
        "credential_identity_denied": "Credencial negada",
        "credential_identity_seen": "Credencial reconhecida",
        "credential_identity_missing": "Credencial desconhecida",
        "credential_identity_unknown_reader": "Leitura em um leitor desconhecido",
        "credential_identity_created": "Credencial criada",
        "credential_identity_deleted": "Credencial excluída",
        "credential_alias_added": "Alias adicionado",
        "credential_alias_deleted": "Alias excluído",
        "credential_alias_revoked": "Alias revogado",
        "credential_removed": "Credencial removida",
        "credential_authorization_defaults_changed": "Padrões de autorização alterados",
        "credential_enrollment_started": "Cadastro iniciado",
        "credential_enrollment_scan_captured": "Leitura do cadastro capturada",
        "credential_enrollment_verified": "Cadastro verificado",
        "credential_enrollment_completed": "Cadastro concluído",
        "credential_enrollment_cancelled": "Cadastro cancelado",
        "credential_enrollment_failed": "Falha no cadastro",
        "credential_enrollment_confirmation_failed": "Falha na confirmação do cadastro",
        "credential_enrollment_duplicate": "Credencial já cadastrada",
        "credential_enrollment_mismatch": "As leituras do cadastro não correspondem",
        "credential_enrollment_wrong_device": "Leitura no leitor errado",
        "credential_enrollment_inventory_rejected": "Inventário do leitor rejeitado",
        "credential_enrollment_event_ignored": "Evento de cadastro ignorado",
        "credential_enrollment_changed": "Cadastro alterado",
        "credential_enrollment_update": "Cadastro atualizado",
        "credential_session_started": "Autorização iniciada",
        "credential_session_consumed": "Autorização usada",
        "credential_session_denied": "Autorização negada",
        "credential_session_expired": "Autorização expirada",
        "credential_session_invalidated": "Autorização cancelada",
        "credential_session_absent": "Nenhuma autorização ativa",
        "credential_issuance_prepared": "Emissão de credencial preparada",
        "credential_issuance_cancelled": "Emissão de credencial cancelada",
        "credential_issued": "Credencial emitida",
        "fingerprint_backend_mapping_removed": "Mapeamento de impressão digital removido",
        "fingerprint_delete_requested": "Exclusão de impressão digital solicitada",
        "credential_scan_test_started": "Teste de leitura iniciado",
        "credential_scan_test_ended": "Teste de leitura encerrado",
        "tag_run": "Tag usada"
      },
      "results": {
        "success": "Sucesso",
        "failure": "Falhou",
        "denied": "Negado",
        "accepted": "Aceito",
        "failed": "Falhou",
        "info": "Info",
        "pending": "Pendente",
        "cancelled": "Cancelado"
      }
    },
    "add": {
      "failed": "Não foi possível criar a credencial.",
      "help": "Crie primeiro a credencial lógica. Ela continua inativa até você cadastrar ou vincular um alias de leitor."
    },
    "discovery": {
      "notAdded": "Não adicionado",
      "added": "Adicionado",
      "add": "Adicionar desativado",
      "deviceId": "ID do dispositivo do Home Assistant",
      "title": "Encontrar leitores",
      "scanning": "Procurando leitores…",
      "scan": "Encontrar prováveis leitores",
      "showAll": "Mostrar todos os dispositivos do HA",
      "unknownIntegration": "Integração desconhecida",
      "manual": "Avançado: adicionar pelo ID do dispositivo do Home Assistant",
      "help": "Encontre dispositivos do Home Assistant que emitem eventos tag_scanned e leitores ESPHome gerenciados. Os novos leitores começam desativados e em Somente identificar. Um leitor do Home Assistant também pode ser aprendido com segurança quando a primeira leitura chega.",
      "working": "Processando…",
      "actions": {
        "enable": "Ativar leitor",
        "restore": "Restaurar leitor",
        "open": "Abrir leitor",
        "diagnose": "Diagnosticar leitor",
        "add_to_reader_bindings": "Adicionar aos Vínculos de leitores",
        "forget_and_add": "Esquecer a supressão e adicionar",
        "retire_and_add": "Aposentar o vínculo obsoleto e adicionar"
      },
      "states": {
        "not_registered": "Não registrado",
        "active_current": "Vínculo atual",
        "offline": "O leitor está offline",
        "stale_incarnation": "Encarnação obsoleta do leitor",
        "suppressed": "A redescoberta está suprimida",
        "disabled_current": "O vínculo atual está desativado",
        "excluded_current": "O vínculo atual está omitido"
      },
      "actionFailed": "Não foi possível concluir a ação do ciclo de vida do leitor.",
      "noEsphomeReaders": "Nenhum leitor de credenciais ESPHome disponível ou sem vínculo foi encontrado."
    },
    "defaults": {
      "title": "Padrões das credenciais",
      "help": "Escolha o que cada credencial normalmente faz em todos os leitores compatíveis. Um ajuste específico de credencial e leitor continua tendo prioridade."
    },
    "scope": {
      "manualCompatibility": "Avançado: IDs de controles legados ou externos",
      "selectedHelp": "Somente os controles marcados do RUBISE ou do Home Assistant podem consumir a autorização.",
      "anyHelp": "Qualquer controle interativo de alarme compatível do RUBISE ou do Home Assistant pode consumi-la. Automações em segundo plano e operações administrativas continuam excluídas.",
      "linkedHelp": "Somente controles ligados física ou logicamente a este leitor podem consumir a autorização. Um leitor gerenciado dedicado se liga aos controles interativos de alarme integrados do RUBISE; um painel de alarme gerenciado se liga a si mesmo. Para outros leitores sem ligação, use Controles selecionados."
    },
    "policy": {
      "inheritHelp": "Usa a próxima política configurada na cadeia de precedência.",
      "identifyHelp": "Registra quem apresentou a credencial, mas não autoriza nem opera o alarme.",
      "authenticateHelp": "Cria uma autorização curta, de uso único, para a próxima ação interativa elegível do alarme.",
      "directHelp": "Solicita imediatamente a ação configurada do alarme depois que todas as verificações de acesso e do leitor forem aprovadas."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Este firmware usa um fluxo protegido de regravação. Abra a definição vinculada no Construtor ESPHome, conclua a etapa de gravação indicada e volte aqui depois que o leitor se reconectar.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Ações pendentes",
        "component_failed": "Componente com falha",
        "firmware_manifest_unavailable": "Manifesto ausente",
        "firmware_mismatch": "Firmware incompatível",
        "native_stage2_required": "Etapa 2 necessária",
        "native_stage2_ready": "Proteção nativa",
        "protected_verified": "Protegido",
        "unprotected": "Desprotegido",
        "provisioning_required": "Configuração necessária",
        "recovery_required": "Recuperação necessária",
        "verification_unavailable": "Verificação indisponível",
        "inventory_mismatch": "Inventário divergente",
        "replacement_suspected": "Suspeita de troca",
        "provisioning": "Provisionando",
        "disabling": "Desativando",
        "revision_stale": "Tente Recuperar",
        "preview_required": "Reabra Recuperar",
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
        "enterCredentials": "Digitar as credenciais de autorização do módulo",
        "useFactoryProfile": "Usar o perfil de fábrica padrão do Grow",
        "recoverExisting": "Recuperar módulo existente",
        "reconnectExisting": "Reconectar módulo existente",
        "delete_slot": "Excluir posição",
        "manageSlots": "Gerenciar posições salvas",
        "reviewSlots": "Revisar impressões digitais salvas",
        "setup_with_templates": "Configurar e revisar modelos",
        "reconnect_existing": "Reconectar módulo registrado"
      },
      "working": "Processando…",
      "dialogTitles": {
        "provision": "Proteger módulo de impressão digital",
        "verify": "Verificar módulo de impressão digital",
        "replace": "Substituir módulo de impressão digital",
        "recover": "Configurar ou reparar leitor de impressão digital",
        "disable": "Desativar a proteção de impressão digital",
        "setup_new": "Proteger e configurar módulo",
        "restore_credentials": "Restaurar credenciais verificadas do módulo",
        "restore_credentials_input": "Digitar as credenciais de autorização do módulo",
        "slots": "Posições de impressão digital salvas",
        "delete_slot": "Excluir posição de impressão digital salva",
        "setup_with_templates": "Configurar e revisar impressões digitais salvas",
        "reconnect_existing": "Reconectar módulo de impressão digital registrado"
      },
      "title": "Proteção do módulo de impressão digital",
      "failure": "A verificação de proteção falhou: {{reason}}",
      "states": {
        "offline": "O leitor de impressão digital está offline.",
        "action_registration_pending": "O leitor está online, mas as ações necessárias do Home Assistant ainda estão sendo registradas. Aguarde um pouco e atualize o estado do firmware.",
        "component_failed": "O módulo de impressão digital não respondeu pela UART. Ligue o TX do ESP32 ao RX do módulo e o RX do ESP32 ao TX do módulo, com terra em comum e 57.600 baud. Os sinais UART usam lógica de 3,3 V, mas essa não é necessariamente a tensão de alimentação do módulo: ligue o V+ do módulo à tensão exigida pela folha de dados (geralmente 5 V nos módulos Grow ópticos de 300 posições). Não ligue TX com TX.",
        "firmware_manifest_unavailable": "O leitor não publicou um manifesto de firmware compatível.",
        "firmware_mismatch": "O firmware em execução não corresponde ao método de segurança de impressão digital configurado.",
        "native_stage2_required": "A etapa 1 da proteção nativa está instalada. Grave a etapa 2 antes do cadastro ou da autenticação.",
        "native_stage2_ready": "A etapa 2 da proteção nativa de duas gravações está ativa.",
        "protected_verified": "Este leitor está vinculado ao módulo físico de impressão digital verificado.",
        "provisioning": "A segurança do módulo está sendo provisionada. A autorização por impressão digital continua bloqueada.",
        "unprotected": "O vínculo do módulo está desativado. Outro módulo com as mesmas posições ocupadas pode ser aceito.",
        "replacement_suspected": "O módulo conectado não provou a identidade esperada. A autorização por impressão digital está em quarentena.",
        "recovery_required": "O segredo local de proteção não está disponível ou uma operação interrompida precisa de recuperação pelo administrador. Os módulos Grow não podem ser redefinidos por software sem uma senha atual válida; use a recuperação documentada do fabricante ou substitua o módulo se nenhum candidato do cofre autenticar.",
        "inventory_mismatch": "O inventário de posições do módulo mudou inesperadamente. Revise o módulo antes de restaurar o acesso por impressão digital.",
        "provisioning_required": "A proteção está ativada, mas o módulo físico precisa ser protegido antes que as impressões digitais possam autorizar ações.",
        "verification_unavailable": "A última verificação do módulo não pôde ser concluída. Use Recuperar antes de usar as impressões digitais.",
        "disabling": "O módulo está sendo redefinido para os valores de segurança de fábrica. A autorização por impressão digital continua bloqueada até a alteração ser salva de forma durável.",
        "esphome_entry_unavailable": "A entrada de integração ESPHome do leitor não está carregada. Recarregue-a e confirme que o nó se reconecta.",
        "firmware_update_required": "O firmware instalado não consegue responder a um pedido sob demanda de estado de impressão digital. Regrave-o com uma definição atual do RUBISE.",
        "firmware_response_timeout": "O RUBISE pediu um manifesto de firmware novo, mas o leitor não respondeu a tempo. Verifique a permissão de ações do HA, a conectividade e a ação de estado gerada.",
        "ha_actions_disabled": "O Home Assistant está bloqueando as ações enviadas por este dispositivo ESPHome. Abra Configurações > Dispositivos e serviços > ESPHome, abra a configuração deste dispositivo e ative ‘Permitir que o dispositivo realize ações do Home Assistant’.",
        "ha_actions_unknown": "O RUBISE não conseguiu verificar a permissão de ações do Home Assistant para este dispositivo ESPHome. Confirme que a entrada de integração ESPHome dele ainda é dona do dispositivo gerenciado, está carregada e permite ações do Home Assistant.",
        "unknown": "A prontidão da impressão digital não foi confirmada. Atualize ou diagnostique o leitor no Gerenciador ESPHome.",
        "preview_required": "Esta confirmação expirou ou não corresponde mais ao leitor. Inicie a ação novamente a partir do cartão atual do leitor.",
        "service_rejected": "O Home Assistant rejeitou o payload da ação de impressão digital. Recarregue o RUBISE e tente Recuperar de novo. Se persistir, regrave o YAML do leitor.",
        "revision_stale": "A configuração do leitor mudou depois que esta confirmação foi aberta. Revise o estado atual e inicie a ação novamente.",
        "verification_required": "O firmware está conectado, mas a credencial do módulo guardada no cofre não foi autenticada nesta sessão de inicialização. Use Recuperar."
      },
      "freshEnrollmentRequired": "Todas as impressões digitais precisam ser cadastradas de novo no módulo substituto. Os números de posição existentes não são considerados confiáveis.",
      "previews": {
        "replace": "O RUBISE vai criar uma nova geração de vínculo do módulo. Todas as credenciais de impressão digital anteriores serão suspensas e exigirão novo cadastro.",
        "verify": "O RUBISE vai autenticar o módulo atual e comparar a capacidade, o nível de segurança e o inventário completo de posições com o registro protegido.",
        "recover": "O RUBISE vai tentar primeiro o segredo atual, os pares parciais de etapas persistidos e as entradas locais de recuperação não colocadas em quarentena, deixadas por operações interrompidas. Essas verificações são somente de leitura; a NVM do módulo só é alterada depois que uma delas autenticar. As impressões digitais continuam bloqueadas até a verificação final ter sucesso.",
        "provision": "O RUBISE vai preservar os modelos existentes que estiverem fisicamente presentes, definir uma senha e um endereço privados para o módulo, verificar o inventário de posições e vincular as credenciais a este módulo.",
        "disable": "O RUBISE vai autenticar o módulo atual, redefinir a senha e o endereço dele para os padrões de fábrica e depois permitir a correspondência legada somente por posição. Isso reduz a proteção contra substituição.",
        "restore_credentials_input": "Digite uma senha e um endereço atuais conhecidos. O RUBISE faz a autenticação e a verificação do inventário somente em modo de leitura antes de oferecer qualquer gravação.",
        "setup_new": "Este módulo vazio autenticou com um perfil de fábrica conhecido. Confirme antes que o RUBISE crie uma nova geração de vínculo e instale credenciais de proteção aleatórias.",
        "restore_credentials": "A tupla de autorização enviada autenticou na sessão de inicialização atual. Confirme o resultado ocultado antes de restaurar a entrada criptografada do cofre ou de proteger um módulo vazio.",
        "delete_slot": "Revise este modelo físico sem vínculo antes de excluí-lo. As credenciais vinculadas devem ser removidas no Gerenciador de credenciais.",
        "slots": "O RUBISE vai autenticar o módulo protegido e ler o inventário completo de posições. Isso não altera o módulo.",
        "setup_with_templates": "Este módulo, visto pela primeira vez, autenticou com um perfil de fábrica conhecido e contém impressões digitais salvas. O RUBISE vai protegê-lo sem apagar os modelos e depois abrir a revisão das impressões digitais salvas.",
        "reconnect_existing": "O inventário do módulo autenticado com o perfil de fábrica corresponde exatamente a este leitor registrado. O RUBISE vai restaurar a tupla protegida existente e preservar o vínculo, a geração e as atribuições de credenciais."
      },
      "refreshingStatus": "Atualizando o estado do firmware…",
      "statusReady": "O firmware do leitor de impressão digital e o módulo Grow estão prontos para o cadastro.",
      "credentials": {
        "address": "Endereço atual do módulo",
        "password": "Senha atual do módulo",
        "addressHelp": "Exatamente oito dígitos hexadecimais. Endereço de fábrica padrão: FFFFFFFF.",
        "passwordHelp": "Exatamente oito dígitos hexadecimais. É verificada uma vez e nunca devolvida ao navegador."
      },
      "appearsFactoryDefault": "Parece estar com a configuração de fábrica",
      "inventoryCount": "Quantidade de modelos verificados: {{count}}",
      "inventoryCount_one": "Quantidade de modelos verificados: {{count}}",
      "detection": {
        "unsupported": "Este firmware não consegue executar a configuração protegida do módulo.",
        "factory_empty": "Parece estar com a configuração de fábrica e vazio. Pronto para a configuração protegida.",
        "unreachable": "O módulo não respondeu às sondagens de detecção limitadas, somente de leitura.",
        "known_protected": "A tupla de autorização já guardada no cofre autentica este módulo.",
        "ambiguous": "O módulo respondeu de forma inconsistente. Inspecione o diagnóstico antes de alterar a segurança.",
        "credentials_required": "O módulo se comunica, mas nenhuma das tuplas de autorização conhecidas do RUBISE o autentica.",
        "factory_with_templates": "As credenciais de fábrica autenticam, mas existem modelos. A configuração fica bloqueada até uma revisão de substituição ou adoção.",
        "known_recoverable": "Uma tupla de autorização persistida para este mesmo vínculo de módulo o autentica. A recuperação preserva seus modelos, posições, geração e vínculos de credenciais."
      },
      "credentialResults": {
        "restore_known_binding": "As credenciais correspondem ao vínculo de módulo confiável deste leitor.",
        "setup_empty": "As credenciais autenticam um módulo vazio. O RUBISE vai substituí-las por novas credenciais protegidas.",
        "inventory_review_required": "As credenciais autenticam, mas o inventário não pode herdar este vínculo. Use a revisão de substituição ou adoção."
      },
      "credentialsAcknowledgement": "Salve estas credenciais somente depois que a autenticação em tempo real e a verificação do inventário forem bem-sucedidas.",
      "credentialsRestored": "As credenciais de autorização do módulo foram verificadas e restauradas. Atualize a prontidão antes do cadastro.",
      "setupAcknowledgement": "Entendo que o módulo ficará preso a esta instalação do RUBISE até a proteção ser desativada online.",
      "freshEnrollmentAcknowledgement": "Entendo que os vínculos anteriores de impressões digitais serão suspensos e que todas as impressões digitais precisarão ser cadastradas de novo.",
      "setupWarnings": "O hardware Grow não consegue provar que é realmente novo. O RUBISE vai alterar permanentemente a senha e o endereço deste módulo, e as novas credenciais existirão apenas no cofre local criptografado. Configurações originais ou de fábrica não poderão usá-lo enquanto a proteção estiver ativada. Desative a proteção com o módulo online antes de movê-lo para outro controlador. Perder o cofre e as credenciais do módulo pode exigir a recuperação pelo fabricante ou a substituição do módulo. A configuração não cadastra nem apaga modelos de impressão digital.",
      "slots": {
        "delete": "Excluir",
        "slot": "Posição {{slot}}",
        "empty": "{{count}} posições vazias",
        "empty_one": "{{count}} posição vazia",
        "identifyAssign": "Identificar e atribuir",
        "bindingSummary": "{{bound}} vinculadas · {{unbound}} sem vínculo",
        "unbound": "Modelo físico sem vínculo",
        "summary": "{{occupied}} de {{capacity}} posições ocupadas",
        "none": "O módulo não tem modelos de impressão digital salvos.",
        "bound": "Vinculada a {{name}}. Remova no Gerenciador de credenciais.",
        "deleted": "A posição de impressão digital salva foi excluída e o inventário verificado foi atualizado.",
        "deleteWarning": "Excluir o modelo de impressão digital guardado na posição física {{slot}}? Não é possível desfazer."
      },
      "uiStates": {
        "ready": "Pronto",
        "checking": "Verificando o módulo",
        "reviewTemplates": "Revisar impressões digitais salvas",
        "reconnecting": "Reconectando automaticamente",
        "replacementRequired": "Revisão de substituição necessária",
        "reconnectRequired": "Confirmação de reconexão necessária"
      },
      "reconciliation": {
        "ready": "Módulo verificado automaticamente.",
        "recovered": "A proteção interrompida do módulo foi recuperada automaticamente.",
        "factory_empty": "Este módulo parece estar com a configuração de fábrica e pronto para a configuração.",
        "unreachable": "O módulo não respondeu às verificações de autorização limitadas.",
        "ambiguous": "O módulo respondeu, mas o estado dele não pôde ser classificado com segurança.",
        "disable_completed": "A operação interrompida de desativação da proteção foi concluída automaticamente.",
        "inventory_mismatch": "O inventário de impressões digitais salvas não corresponde a este módulo registrado.",
        "credentials_required": "O módulo se comunica, mas nenhuma tupla de autorização conhecida autentica.",
        "factory_with_templates": "Este módulo parece estar com a configuração de fábrica e contém impressões digitais salvas que precisam de revisão.",
        "factory_reconnect_required": "O módulo registrado está usando a autorização de fábrica e exige confirmação de reconexão.",
        "known_protected": "A tupla de autorização registrada do RUBISE autenticou.",
        "unsupported": "O firmware instalado não aceita este fluxo de reconciliação.",
        "known_recoverable": "Uma credencial de recuperação salva autenticou. Confirme a recuperação antes de usar este leitor."
      }
    },
    "companion": {
      "unassigned": "Não atribuído",
      "assignedUser": "Usuário do RUBISE atribuído",
      "chooseUser": "Escolha um usuário",
      "status": {
        "ready": "Pronto",
        "notReady": "Não está pronto"
      },
      "actions": {
        "disarm": "Desarmar",
        "arm_home": "Armar (em casa)",
        "arm_away": "Armar (ausente)",
        "arm_night": "Armar (noite)",
        "arm_vacation": "Armar (férias)",
        "arm_custom_bypass": "Armar com bypass personalizado"
      },
      "profiles": {
        "personal": "Pessoal",
        "notification_only": "Somente notificações",
        "shared_alarm_interface": "Painel de alarme"
      },
      "capabilities": {
        "supported": "Compatível",
        "unsupported": "Incompatível",
        "unknown": "Capacidade desconhecida"
      },
      "check": "Verificar prontidão",
      "reason": "Prontidão: {{reason}}",
      "unassign": "Desvincular dispositivo",
      "usageProfile": "Perfil de uso do dispositivo",
      "actionOverrides": "Ajustes por ação",
      "dialogTitle": "Ações seguras — {{name}}",
      "policies": {
        "inherit": "Herdar a política global",
        "secure_device": "Aprovação segura pelo dispositivo",
        "secure_device_with_pin_fallback": "Dispositivo seguro, com PIN como alternativa",
        "rubise_pin": "PIN do RUBISE"
      },
      "secureApproval": "Aprovação segura pelo dispositivo",
      "title": "Dispositivos Companion pessoais",
      "pinFallback": "Permitir alternativa com PIN do RUBISE",
      "defaultPolicy": "Política padrão para ações protegidas",
      "ready": "A aprovação segura pelo dispositivo está pronta.",
      "userSummary": "{{count}} dispositivos Companion atribuídos",
      "userSummary_one": "{{count}} dispositivo Companion atribuído",
      "saved": "A segurança do dispositivo Companion foi salva.",
      "notReady": "A aprovação segura pelo dispositivo não está pronta: {{reason}}.",
      "profileHelp": {
        "notification_only": "Recebe somente notificações e não pode aprovar ações protegidas.",
        "personal": "Um dispositivo controlado por um único usuário atribuído. Elegível para aprovação segura pelo dispositivo.",
        "shared_alarm_interface": "Um controle de alarme compartilhado. Pode receber notificações, mas não pode se passar por um único usuário na aprovação segura."
      },
      "empty": "Nenhum destino de notificação do app Companion está registrado. Descubra um primeiro em Dispositivos.",
      "sosUnchanged": "O reconhecimento e o encerramento de SOS mantêm as políticas existentes de PIN do RUBISE e de dispositivo confiável; esta configuração não amplia a autoridade sobre o SOS.",
      "securityWarning": "Atribua apenas um dispositivo pessoal controlado por este usuário. Tablets de alarme compartilhados e dispositivos somente de notificação não podem aprovar ações protegidas.",
      "pinFallbackHelp": "Gera a ação de PIN já existente quando a aprovação segura não pode ser oferecida com segurança. Uma incompatibilidade de segurança ou uma repetição nunca recorre ao PIN depois que o botão é tocado.",
      "secureApprovalHelp": "Permite que este dispositivo pessoal aprove uma ação de notificação elegível depois da autenticação no dispositivo. A autorização é de uso único, de curta duração e vinculada a este dispositivo, usuário, ação e incidente.",
      "description": "Atribua destinos de notificação confiáveis do app Companion aos usuários do RUBISE e escolha como as ações protegidas do alarme são aprovadas. O Gerenciador de credenciais é a fonte de verdade desta relação de segurança.",
      "configure": "Configurar segurança"
    },
    "errors": {
      "haReaderAddFailed": "Não foi possível adicionar o leitor do Home Assistant.",
      "defaultsSaveFailed": "Não foi possível salvar os padrões das credenciais.",
      "activityLoadFailed": "Não foi possível carregar a atividade das credenciais.",
      "readerPolicySaveFailed": "Não foi possível salvar a política do leitor de credenciais.",
      "readerRestoreFailed": "Não foi possível restaurar o leitor de credenciais.",
      "enrollmentFailed": "Não foi possível concluir o cadastro da credencial.",
      "bindingSaveFailed": "Não foi possível salvar o vínculo do leitor de credenciais.",
      "haDiscoveryFailed": "Não foi possível concluir a descoberta de leitores do Home Assistant.",
      "esphomeDiscoveryFailed": "Não foi possível concluir a descoberta de leitores do ESPHome.",
      "policyTestFailed": "Não foi possível concluir o teste da política de credenciais.",
      "bindingRemoveFailed": "Não foi possível remover o vínculo do leitor de credenciais.",
      "activityCleanupFailed": "Não foi possível concluir a limpeza da atividade das credenciais.",
      "fingerprintPreviewFailed": "Não foi possível carregar a prévia da proteção de impressão digital.",
      "enrollmentStatusFailed": "Não foi possível atualizar o estado do cadastro da credencial.",
      "fingerprintOperationFailed": "Não foi possível concluir a operação de proteção de impressão digital.",
      "readerLifecycleFailed": "Não foi possível concluir a mudança no ciclo de vida do leitor de credenciais.",
      "alarm_not_disarmed": "Desarme o alarme antes de iniciar um teste.",
      "test_busy": "Outro teste ou um cadastro está em andamento. Tente de novo quando terminar."
    },
    "capability": {
      "untrusted": "Não confiável",
      "identity_only": "Somente identificar",
      "authentication": "Autenticação",
      "direct_action": "Ação direta"
    },
    "actionTags": {
      "title": "Tags que executam ações",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Editar em Receitas",
      "purpose": "Para que serve?",
      "person": "Identificar uma pessoa",
      "personHelp": "Uma tag, um cartão ou um dedo que arma e desarma como essa pessoa.",
      "actions": "Executar ações",
      "actionsHelp": "Um adesivo ou código que apaga as luzes, arma o modo Noite e muito mais. Você configura em Receitas.",
      "homeAssistantTitle": "Tags do Home Assistant",
      "homeAssistantHelp": "O RUBISE não tem configurações para estas. O Home Assistant talvez já as use em uma automação.",
      "giveActions": "Dar ações a ela",
      "makePersonal": "Torná-la pessoal",
      "open": "Mostrar esta tag",
      "loadFailed": "Não foi possível carregar as tags do Home Assistant.",
      "labelFailed": "Não foi possível abrir a etiqueta para imprimir."
    }
  },
  "mqttReliability": {
    "queueDepth": "Mensagens na fila",
    "overflow": "Mensagens descartadas",
    "expired": "Comandos expirados",
    "duplicates": "Comandos duplicados",
    "retainedState": "Estado salvo no broker",
    "retainedPolicy": "Leituras salvas no broker",
    "ignore": "Ignorar leituras salvas",
    "cleanup": "Limpeza de tópicos pendente",
    "state_only": "Exibir apenas o estado salvo",
    "trigger": "Permitir que leituras salvas disparem ações"
  },
  "cameras": {
    "previewOff": "Prévia automática desativada",
    "genericMediaOnly": "A Câmera genérica publica vídeo, não eventos de detecção. O estado “idle” da câmera não indica movimento nem uma pessoa. Adicione uma origem de detecção do fabricante ou ONVIF, ou escolha abaixo uma entidade existente do HA.",
    "availableDetectionSources": "Origens de detecção do Home Assistant",
    "chooseDetectionSource": "Escolha uma origem de detecção",
    "sameDevice": "Mesmo dispositivo",
    "sameDeviceSources": "origens não mapeadas neste dispositivo do HA",
    "noPublishedSources": "O Home Assistant não publicou nenhuma entidade de detecção. Apenas o vídeo de uma câmera não fornece detecção de pessoas.",
    "catalogSafety": "As novas origens começam apenas como diagnóstico. Escolha uma origem exata de pessoa e uma zona de alarme antes de ativar o uso no alarme.",
    "refreshPartial": "A alteração pode ter sido salva, mas não foi possível atualizar o estado da câmera. Atualize a página antes de tentar de novo.",
    "snapshotSourceFailed": "O Home Assistant não conseguiu obter uma imagem. Verifique a URL de imagem estática ou a origem do stream da câmera no Home Assistant.",
    "snapshotNotSupported": "Esta câmera não tem uma origem de snapshot funcional. Configure um provedor de imagem estática no Home Assistant ou use snapshots ONVIF.",
    "attention": "Requerem atenção",
    "available": "Disponível",
    "unavailable": "Indisponível",
    "configure": "Configurar",
    "save": "Salvar",
    "close": "Fechar",
    "onvif": {
      "password": "Senha",
      "up": "Inclinar para cima",
      "zoom_in": "Aumentar o zoom",
      "username": "Nome de usuário",
      "left": "Girar à esquerda",
      "zoom_out": "Diminuir o zoom",
      "right": "Girar à direita",
      "down": "Inclinar para baixo",
      "port": "Porta ONVIF",
      "add": "Adicionar câmera",
      "topics": "tópicos de evento",
      "ptzAvailable": "PTZ disponível",
      "profiles": "perfis de mídia",
      "test": "Testar conexão",
      "select": "Usar esta câmera",
      "ptzUnavailable": "Sem recurso de PTZ",
      "probeReady": "Conexão verificada",
      "relink": "Vincular a câmera ONVIF novamente",
      "discover": "Descobrir câmeras locais",
      "title": "Adicionar câmera ONVIF direta",
      "host": "Endereço IP local da câmera",
      "name": "Nome de exibição (opcional)",
      "ptzControls": "Giro, inclinação e zoom da câmera",
      "safeDefaults": "Os tópicos de evento começam apenas como diagnóstico. Escolha explicitamente uma entrada de alarme depois do cadastro.",
      "clockProblem": "O relógio da câmera está errado ou não pode ser lido, então o RUBISE ignora as detecções dela. Ajuste a data e a hora da câmera e depois confira uma detecção ao vivo.",
      "haTransportGuidance": "No Home Assistant, abra Configurações > Dispositivos e serviços > ONVIF > Configurar. Para a Tapo C200, tente primeiro o transporte RTSP UDP; o UDP multicast também entregou eventos de Pessoa em um teste, enquanto TCP/HTTP não. O transporte RTSP controla o vídeo, então verifique um evento real de Pessoa em cada câmera antes de usá-la no alarme."
    },
    "enable": "Ativar",
    "disable": "Desativar",
    "exclude": "Omitir",
    "restore": "Restaurar",
    "forget": "Esquecer",
    "reconcile": "Atualizar recursos",
    "lifecycle": {
      "managed": "Gerenciada",
      "disabled": "Desativada",
      "excluded": "Omitida"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Somente diagnóstico",
      "ignore": "Ignorar",
      "alert_only": "Somente alerta",
      "alarm_sensor": "Sensor de alarme"
    },
    "type": {
      "motion": "Movimento",
      "occupancy": "Ocupação",
      "sound": "Som",
      "tamper": "Violação",
      "custom": "Personalizado",
      "pet": "Pet",
      "person": "Pessoa",
      "vehicle": "Veículo",
      "package": "Encomenda",
      "doorbell": "Campainha",
      "intrusion": "Intrusão",
      "crying": "Choro de bebê",
      "glass_break": "Quebra de vidro",
      "scene_change": "Mudança de cena",
      "line_crossing": "Cruzamento de linha",
      "health_problem": "Problema na câmera"
    },
    "title": "Câmeras",
    "stopTest": "Parar teste",
    "alertOnly": "Somente alerta",
    "working": "Processando...",
    "openCamera": "Abrir câmera",
    "name": "Nome da câmera",
    "destinationLabel": "Uso no RUBISE",
    "add": "Gerenciar câmera",
    "takeSnapshot": "Tirar snapshot",
    "alarmSensors": "Sensores de câmera",
    "lastDetection": "Última detecção",
    "detectionType": "Tipo de detecção",
    "managed": "Câmeras gerenciadas",
    "candidates": "Câmeras do Home Assistant",
    "test": "Testar detecções",
    "group": {
      "home_assistant": "Câmeras do Home Assistant",
      "onvif": "Câmeras ONVIF diretas",
      "manual": "Câmeras genéricas / manuais",
      "unavailable": "Indisponíveis / Precisam de reparo"
    },
    "discover": "Descobrir câmeras",
    "noMedia": "Nenhuma entidade de câmera",
    "detectionSource": "Entidade de detecção",
    "snapshotLoading": "Carregando snapshot",
    "addManual": "Adicionar origem de câmera",
    "sourceEventType": "Tipo de evento da origem",
    "onvifTopic": "Tópico de evento ONVIF",
    "keepZone": "Manter a zona atual",
    "detections": "Canais de detecção",
    "mapTopic": "Adicionar como diagnóstico",
    "testObserved": "Detecções observadas",
    "addDetection": "Adicionar origem de detecção",
    "unknownTopics": "Tópicos ONVIF não mapeados",
    "snapshotAlt": "Snapshot de configuração da câmera",
    "saved": "Configurações da câmera salvas.",
    "identity": "Identidade estável da origem",
    "empty": "Ainda não há câmeras gerenciadas.",
    "cameraEntity": "Entidade de câmera do Home Assistant (opcional)",
    "errors": {
      "onvif_ptz_busy": "Outro movimento PTZ está em andamento.",
      "onvif_credentials_invalid": "Digite o nome de usuário e a senha da câmera.",
      "onvif_endpoint_invalid": "Digite um host e uma porta ONVIF locais válidos.",
      "onvif_connect_timeout": "A câmera ONVIF não respondeu a tempo.",
      "onvif_ptz_failed": "O comando PTZ falhou. A detecção não é afetada.",
      "onvif_endpoint_already_managed": "Este endpoint ONVIF já é gerenciado pelo RUBISE.",
      "sensor_binding_conflict": "Esta entidade já está vinculada a outro sensor gerenciado.",
      "camera_zone_required": "Escolha uma zona antes de usar esta detecção no alarme.",
      "camera_test_already_active": "Um teste de detecção de câmera já está em execução. Pare-o primeiro.",
      "onvif_discovery_failed": "A descoberta ONVIF falhou; digite o endereço da câmera manualmente.",
      "camera_detection_entity_missing": "A entidade de detecção não está disponível no momento no Home Assistant.",
      "onvif_probe_busy": "Há testes de conexão de câmera demais em execução. Tente novamente em instantes.",
      "onvif_ptz_unsupported": "Este perfil de câmera não permite movimento PTZ contínuo seguro.",
      "camera_detection_source_conflict": "Esta origem de detecção já está atribuída a outro canal de câmera.",
      "camera_save_failed": "Não foi possível salvar a configuração da câmera. Nenhuma alteração foi aplicada.",
      "onvif_discovery_unavailable": "A descoberta ONVIF local está indisponível; digite o endereço da câmera manualmente.",
      "onvif_connect_failed": "Não foi possível conectar à câmera ONVIF. Verifique o endereço e as credenciais.",
      "camera_event_type_required": "Digite o tipo de evento exato da origem antes de usar este evento em alertas ou alarmes.",
      "onvif_already_in_home_assistant": "Esta câmera ONVIF já está configurada no Home Assistant. Use as entidades dela no HA.",
      "onvif_dependency_unavailable": "Não foi possível instalar a biblioteca ONVIF opcional. As detecções das câmeras do Home Assistant não são afetadas.",
      "onvif_ptz_stop_failed": "O comando de parada do PTZ falhou. Verifique a posição da câmera; o tempo limite do próprio dispositivo deve interromper o movimento."
    },
    "onvifItem": "Item de evento ONVIF (entrada exata, ex.: ishuman)",
    "snapshotPrivacy": "Esta prévia de configuração não é armazenada pelo RUBISE.",
    "error": "Não foi possível concluir a operação da câmera.",
    "snapshotUnavailable": "O Home Assistant não fornece um proxy de snapshot para esta câmera.",
    "forgetConfirm": "Esquecer esta câmera e as credenciais ONVIF diretas armazenadas?",
    "snapshotFailed": "O pedido de snapshot falhou; a detecção da câmera não é afetada.",
    "noDetections": "Nenhuma origem de detecção configurada. Adicione uma entidade compatível do Home Assistant.",
    "discoveryUnavailable": "A descoberta de câmeras está indisponível. As detecções das câmeras gerenciadas continuam ativas.",
    "intro": "Use as detecções das câmeras como sensores e alertas do alarme. O Home Assistant cuida do vídeo ao vivo.",
    "manualMediaNote": "Origens somente de vídeo não fornecem detecções. Vincule um sensor binário ou uma entidade de evento para usar no alarme.",
    "monitor": "Monitorar",
    "manage": "Gerenciar",
    "previous": "Anterior",
    "next": "Próxima",
    "seconds": "segundos",
    "off": "Desligado",
    "detectedAt": "Detectado",
    "capturedAt": "Capturado",
    "refreshPreview": "Atualizar imagem",
    "noPreview": "Ainda sem prévia",
    "captureFailed": "Falha na captura",
    "eventStills": "Imagens de detecção",
    "captureInterval": "Prévia automática",
    "noEventStills": "Nenhuma imagem de detecção",
    "captureQueued": "Captura de imagem na fila.",
    "eventStillAlt": "Imagem de detecção da câmera",
    "captureOnDetection": "Capturar uma imagem nesta detecção",
    "actionsMore": "Mais ações",
    "overview": "Visão geral",
    "diagnostics": "Diagnóstico",
    "useForAlerts": "Alertas de sensores",
    "useForAlarm": "Disparo do alarme",
    "observedLive": "Atividade ao vivo observada",
    "inferredType": "Tipo deduzido pelo nome",
    "advertisedOnly": "Disponível, ainda não observado",
    "addOrRepairSource": "Adicionar ou reparar uma origem de detecção",
    "advancedSource": "Detalhes da origem e mapeamento manual",
    "neverObserved": "Nenhuma atividade de detecção registrada ainda",
    "motionWarning": "O movimento genérico pode ser acionado por insetos, animais de estimação ou pela sensibilidade da câmera. Verifique eventos reais antes de usá-lo no alarme.",
    "access": "Acesso móvel",
    "mobileControls": "Controles da câmera no celular",
    "mobileAccess": "Quem pode ver esta câmera",
    "mobileAccessModes": {
      "admin_only": "Somente administradores",
      "all": "Todos os perfis móveis",
      "restricted": "Somente usuários selecionados"
    },
    "mobileAccessAllow": "Usuários permitidos",
    "mobileAccessMode": "Política de visualização",
    "mobileAccessDeny": "Usuários excluídos",
    "addCatalogDetection": "Adicionar do catálogo",
    "addManualDetection": "Adicionar manualmente"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Armazenamento {used}; recuperação {recovery}; livre {free}",
      "capacityForecast": "Crescimento do diário {daily}/dia; reserva para {days} dias (sem recuperação de espaço)",
      "capacityWarning": "O armazenamento pode atingir a reserva do diário em até 7 dias.",
      "pendingMutations": "Pendentes {count}; tamanho estimado {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "A exportação respeita os limites do importador.",
      "importWarning": "A exportação está próxima ou fora dos limites do importador, ou a compatibilidade é desconhecida.",
      "importNearLimit": "A exportação cabe, mas está perto de um limite de tamanho do importador.",
      "importIncompatible": "A exportação não atende aos limites nem ao esquema atuais do importador.",
      "importUnknown": "A compatibilidade da exportação é desconhecida porque o limite HTTP não está disponível."
    }
  }
};
