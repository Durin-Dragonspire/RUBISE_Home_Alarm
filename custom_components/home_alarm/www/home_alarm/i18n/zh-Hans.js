export default {
  "meta": {
    "id": "zh-Hans",
    "label": "Chinese (Simplified)",
    "nativeLabel": "简体中文",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm 面板加载失败。"
    },
    "tabs": {
      "overview": "概览",
      "users": "用户",
      "modes": "模式",
      "zones": "区域",
      "sensors": "传感器",
      "rfBridge": "RF Bridge",
      "devices": "设备",
      "recipes": "配方",
      "esphomeManager": "ESPHome 管理器",
      "notifications": "通知",
      "sensorAlerts": "传感器提醒",
      "system": "系统",
      "mqttManager": "MQTT 管理器",
      "help": {
        "overview": "当前警报状态和设置摘要。",
        "users": "PIN、角色和凭据。",
        "modes": "布防模式行为。",
        "zones": "传感器分组和区域。",
        "sensors": "受管的警报传感器。",
        "sensorAlerts": "按传感器的提醒规则。",
        "notifications": "通知设备、分组和规则。",
        "recipes": "警报触发的操作和计划。",
        "devices": "发现 Home Assistant 实体。",
        "mqttManager": "MQTT 桥接和发现。",
        "rfBridge": "集成的 RF 传感器配对和诊断。",
        "esphomeManager": "ESPHome 设备和 YAML 构建器。",
        "system": "全局设置。",
        "alarmCard": "自定义仪表板警报卡片和设置助手。",
        "sos": "静默胁迫、紧急按钮来源和紧急事件。"
      },
      "alarmCard": "警报卡片",
      "sos": "SOS／胁迫"
    },
    "common": {
      "actions": "操作",
      "add": "添加",
      "adding": "正在添加…",
      "advancedMode": "高级模式",
      "alarm": "警报",
      "all": "全部",
      "apply": "应用",
      "available": "可用",
      "bindings": "个绑定",
      "cancel": "取消",
      "close": "关闭",
      "change": "更改",
      "clear": "清除",
      "confirm": "确认",
      "conflict": "设置已在别处更改。请先刷新并检查，再保存。",
      "continue": "继续",
      "copy": "复制",
      "copied": "已复制",
      "delete": "删除",
      "disable": "停用",
      "diagnostics": "诊断",
      "disabled": "已停用",
      "duplicate": "复制副本",
      "edit": "编辑",
      "enable": "启用",
      "enabled": "已启用",
      "error": "错误",
      "export": "导出",
      "import": "导入",
      "inactive": "未激活",
      "active": "已激活",
      "id": "ID",
      "language": "语言",
      "loading": "加载中",
      "managed": "已托管",
      "no": "否",
      "never": "从不",
      "none": "无",
      "refresh": "刷新",
      "reload": "重新加载",
      "remove": "移除",
      "replace": "替换",
      "retry": "重试",
      "reset": "重置",
      "resetStats": "重置统计",
      "save": "保存",
      "saved": "已保存",
      "saving": "正在保存…",
      "search": "搜索",
      "settings": "设置",
      "showAll": "显示全部（{{count}}）",
      "showLess": "收起",
      "unavailable": "不可用",
      "unknown": "未知",
      "unsaved": "未保存",
      "validate": "验证",
      "yes": "是",
      "states": {
        "disarmed": "已撤防",
        "armed_home": "在家布防",
        "armed_away": "离家布防",
        "armed_night": "夜间布防",
        "armed_vacation": "度假布防",
        "armed_custom_bypass": "自定义旁路布防",
        "arming_home": "在家布防中",
        "arming_away": "离家布防中",
        "arming": "布防中",
        "pending": "等待中",
        "triggered": "已触发",
        "sos_triggered": "SOS／胁迫已触发",
        "sos_cleared": "SOS／胁迫已解除"
      },
      "print": "打印",
      "deleteConfirm": "删除{{name}}？",
      "help": "帮助",
      "enabledLabel": "已启用",
      "disabledLabel": "已停用",
      "typeToConfirm": "输入短语以确认",
      "ok": "确定",
      "hide": "隐藏"
    },
    "errors": {
      "unexpected": "发生意外错误",
      "loadConfig": "加载配置失败",
      "panelSectionFailed": "面板部分加载失败",
      "saveFailed": "保存失败",
      "adminPinRequired": "此更改需要管理员 PIN",
      "reloadFailed": "重新加载失败",
      "actionFailed": "操作失败",
      "sectionFailedToLoad": "面板部分加载失败",
      "sectionFailedToRender": "面板部分渲染失败",
      "configReloadFailed": "重新加载配置失败",
      "retry": "重试",
      "reloadPanel": "重新加载面板",
      "resumeRecovered": "浏览器恢复后面板已恢复",
      "activeTabUnavailable": "当前部分已不可用",
      "adminPinTitle": "使用管理员 PIN 确认",
      "admin_pin_required": "此更改需要管理员 PIN",
      "transitionRecovered": {
        "title": "警报转换已恢复",
        "message": "上一次的布防操作未完成，警报已恢复为撤防状态。"
      },
      "adminPinNotEntered": "未保存。此更改需要管理员 PIN。",
      "adminPinWrong": "未保存。管理员 PIN错误。",
      "door_side_unknown": "RUBISE 没有清楚地收到门的信号。请开门或关门一次，然后重新回答。",
      "integrated_rf_bridge_disabled": "RF Bridge 已关闭。请在 RF Bridge 设置中开启。",
      "notifications_disabled": "通知已关闭。请在“通知”中开启。",
      "notification_device_disabled": "此设备尚未接收 RUBISE 警报。请先启用它。",
      "no_enabled_notification_targets": "尚未有设备启用通知。",
      "pin_already_in_use": "此 PIN 已被使用。请选择其他 PIN。",
      "invalid_pin_format": "PIN 为 4 至 10 位数字。"
    },
    "overview": {
      "currentState": "当前状态",
      "armDisarm": "布防／撤防",
      "dashboards": "仪表板",
      "enterPin": "输入 PIN",
      "pinRequired": "需要 PIN",
      "submit": "提交",
      "cancelAction": "取消",
      "noActiveZones": "没有活动区域",
      "sensorsOnline": "在线传感器",
      "zonesCovered": "已覆盖的区域",
      "recentActivity": "最近活动",
      "cards": {
        "notificationTargets": "通知目标",
        "sensorSummary": "传感器摘要",
        "systemSetup": "系统设置",
        "automationSummary": "自动化摘要",
        "companionTargets": "Companion 通知目标",
        "cameras": "受管摄像头"
      },
      "metrics": {
        "enabled": "已启用",
        "available": "可用",
        "unavailable": "不可用",
        "total": "总计",
        "managed": "已托管",
        "known": "已知",
        "alerts": "提醒",
        "armModes": "布防模式",
        "visibleZones": "可见区域",
        "admins": "管理员",
        "otherUsers": "其他用户",
        "alarmActions": "警报操作",
        "inputAdapters": "输入适配器",
        "schedules": "计划",
        "targets": "目标",
        "alertRules": "提醒规则",
        "users": "用户",
        "reactions": "响应",
        "actionSchedules": "操作计划",
        "vacationSchedules": "度假计划",
        "alarmSchedules": "警报计划",
        "paired": "已配对",
        "warnings": "警告",
        "bursts": "突发",
        "runtime": "运行时",
        "devices": "设备",
        "panels": "面板"
      },
      "status": {
        "allTargetsReachable": "所有已启用的目标均可连通",
        "noEnabledTargets": "没有已启用的通知目标",
        "noActiveSensorAlerts": "没有活动的传感器提醒",
        "historyPanelEnabled": "历史面板已启用",
        "historyPanelDisabled": "历史面板已停用",
        "noAutomationRecipes": "没有已配置的自动化配方",
        "moreUnavailable": "另有{{count}}个不可用",
        "armModesEnabled": "已启用{{count}}种布防模式",
        "usersGuests": "{{users}}个用户，{{guests}}个访客",
        "reactionsSchedules": "{{reactions}}个响应，{{schedules}}个计划",
        "targetsCount": "{{count}}个目标",
        "knownSensorsCount": "{{count}}个已知传感器",
        "sensorAlertsCount": "{{count}}条传感器提醒",
        "actionTargetsCount": "{{count}}个操作目标",
        "armModesEnabled_one": "已启用{{count}}种布防模式"
      },
      "hero": {
        "title": "当前警报状态",
        "description": "“概览”是健康状况与导航面板。布防／撤防控制请使用智能警报卡片。",
        "ready": "就绪",
        "protected": "受保护",
        "pending": "布防中或等待中",
        "triggered": "警报已触发",
        "triggeredBy": "由{{sensor}}触发",
        "exitDelay": "离开延迟：{{seconds}}秒",
        "entryDelay": "进入延迟：{{seconds}}秒",
        "waiting": "等待更新",
        "lastActivity": "最近活动：{{sensor}} · {{time}}",
        "noActivity": "没有最近的传感器活动"
      },
      "actions": {
        "openAlarmCard": "打开警报卡片",
        "openHistory": "打开历史",
        "enableHistory": "启用历史",
        "openNotifications": "打开通知",
        "openSensors": "打开传感器",
        "openSensorAlerts": "打开传感器提醒",
        "openSystem": "打开系统",
        "openUsers": "打开用户",
        "openRecipes": "打开配方",
        "openRfBridge": "打开 RF Bridge",
        "openEspHome": "打开 ESPHome 管理器"
      },
      "tones": {
        "ok": "正常",
        "info": "信息",
        "warn": "需要关注",
        "critical": "严重",
        "neutral": "状态"
      },
      "health": {
        "title": "系统健康",
        "description": "RUBISE Home Alarm 主要子系统的紧凑状态卡片。",
        "notifications": {
          "title": "通知目标",
          "ok": "所有已启用的目标均可连通",
          "unavailable": "{{count}}个目标不可用",
          "disabled": "通知已停用"
        },
        "sensors": {
          "title": "传感器摘要",
          "ok": "没有报告活动传感器",
          "active": "{{count}}个活动传感器"
        },
        "system": {
          "title": "系统设置",
          "ok": "核心设置看起来已就绪",
          "historyOff": "历史面板已停用"
        },
        "automation": {
          "title": "自动化摘要",
          "summary": "{{reactions}}个响应 · {{schedules}}个计划",
          "invalid": "{{count}}个无效计划"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "运行时已激活",
          "enabled": "已启用，等待活动",
          "disabled": "集成 RF Bridge 已停用"
        },
        "esphome": {
          "title": "ESPHome 管理器",
          "summary": "{{count}}台受管设备",
          "empty": "没有受管设备"
        }
      },
      "attention": {
        "title": "需要关注",
        "description": "有明确原因和影响的待处理事项。",
        "notificationsDisabled": {
          "title": "通知已停用",
          "description": "RUBISE 已配置为不发送通知。",
          "reason": "全局“通知”开关已关闭。",
          "impact": "警报、SOS 和传感器提醒事件仍可能被记录，但不会通过已配置的目标通知任何人。"
        },
        "noNotificationTargets": {
          "title": "未配置通知目标",
          "description": "没有可用于发送提醒的目的地。",
          "reason": "未配置移动应用、notify 服务或自定义事件目标。",
          "impact": "即使启用了通知，RUBISE 也没有可发送警报或传感器提醒消息的地方。"
        },
        "notificationUnavailable": {
          "title": "{{count}}个通知目标不可用",
          "description": "一个或多个已启用的通知目标当前无法连通。",
          "reason": "{{count}}个已启用的目标报告不可用或缺少可用性信息。",
          "impact": "重要的警报或传感器提醒通知可能无法送达每个预期的设备或服务。"
        },
        "noManagedSensors": {
          "title": "没有受管的警报传感器",
          "description": "警报没有可供评估的受管传感器清单。",
          "reason": "尚未配置 RUBISE 受管传感器。",
          "impact": "在添加并分配传感器之前，区域和警报模式无法保护家庭。"
        },
        "activeSensors": {
          "title": "{{count}}个活动传感器",
          "description": "当警报状态使传感器相关时，传感器处于活动状态。",
          "reason": "警报处于已布防、布防中、等待中或已触发状态，且有{{count}}个传感器处于活动状态。",
          "impact": "敞开或活动的传感器可能影响就绪状态、进入／离开延迟或当前触发上下文。"
        },
        "sensorAlertsDisabled": {
          "title": "传感器提醒已配置但已停用",
          "description": "静默在场提醒已配置，但不会触发。",
          "reason": "传感器提醒功能已停用，但存在{{count}}条传感器提醒规则。",
          "impact": "主警报不受影响，但当匹配的传感器或区域变为活动状态时，这些仅通知规则不会发送通知。"
        },
        "historyDisabled": {
          "title": "历史面板已停用",
          "description": "详细的原生历史面板未注册。",
          "reason": "“警报历史”面板设置已关闭。",
          "impact": "“概览”仍可显示简短的最近活动摘要，但详细的时间线、回放、热力图和导出在侧边栏中不可用。"
        },
        "noAdmins": {
          "title": "未配置管理员用户",
          "description": "目前没有 RUBISE 用户拥有管理员角色。",
          "reason": "“用户”列表中的管理员角色用户数为零。",
          "impact": "管理和恢复工作流可能变得不明确，因为需要管理员的操作要求有管理员账户。"
        },
        "invalidSchedules": {
          "title": "{{count}}个无效计划",
          "description": "调度器无法注册某些“配方”计划。",
          "reason": "{{count}}个计划的时间、日期、操作或安全配置无效。",
          "impact": "在更正配置之前，这些计划不会运行。"
        },
        "noNextRun": {
          "title": "{{count}}个计划没有下次运行时间",
          "description": "某些已启用的计划目前预计不会再次运行。",
          "reason": "{{count}}个计划已启用，但没有未来的运行时间。",
          "impact": "该计划可能有意不在范围内，也可能需要调整其日期、时间、操作或模式限制。"
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge 已停用但有已配对传感器",
          "description": "存在已配对的 RF 传感器，但集成 RF Bridge 运行时已关闭。",
          "reason": "RF Bridge 中存有已配对传感器，而集成 RF 接收已停用。",
          "impact": "存储的 RF 传感器定义仍然保留，但实时 RF 活动不会通过集成桥接处理。"
        },
        "rfWarnings": {
          "title": "{{count}}条 RF Bridge 警告",
          "description": "RF Bridge 诊断发现可能需要检查的警告组。",
          "reason": "当前报告了{{count}}个 RF Bridge 警告组。",
          "impact": "某些 RF 传感器可能存在映射、识别、抑制或可触发性方面的问题。"
        },
        "esphomeWarnings": {
          "title": "{{count}}条 ESPHome 警告",
          "description": "ESPHome 管理器有生成的或设备级的警告。",
          "reason": "当前报告了{{count}}条 ESPHome 警告。",
          "impact": "生成的面板或受管模块可能仍然可以工作，但在依赖它们之前应检查其配置。"
        },
        "labels": {
          "reason": "原因：",
          "impact": "影响："
        },
        "dismiss": "忽略",
        "dismissAria": "忽略{{title}}",
        "showDismissed": "显示已忽略项（{{count}}）",
        "dismissedDescription": "当前通知已被忽略。如果相关健康状态发生变化，它们会再次出现。",
        "notificationRuleNoRecipients": {
          "title": "“{{rule}}”不会通知任何人",
          "description": "此通知已开启，但其任何分组中都没有已启用的手机或目标。",
          "reason": "此规则中的每个分组都为空，或其设备已停用或未分配给管理员。",
          "impact": "出现这种情况时，RUBISE 会记录下来，但没有人会收到通知。请向分组添加设备，或选择另一个分组。"
        }
      },
      "registry": {
        "description": "来自共享后端检查的当前运行健康状况。健康的可选系统保持紧凑显示。",
        "openConfiguration": "检查配置",
        "healthySystems": "健康的系统（{{count}}）",
        "loading": "正在加载系统健康状况。",
        "states": {
          "healthy": "正常",
          "informational": "信息",
          "degraded": "需要关注",
          "critical": "严重",
          "unknown": "未知",
          "disabled": "已停用",
          "not_configured": "未配置"
        },
        "categories": {
          "core_protection": "核心防护",
          "communications": "通信",
          "automation": "自动化",
          "integrity": "完整性与维护"
        },
        "providers": {
          "alarm_runtime": "警报运行时",
          "protection_coverage": "防护覆盖",
          "sensors": "传感器",
          "credentials_access": "凭据和访问",
          "notifications": "通知投递",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "配方和计划",
          "sensor_alerts": "传感器提醒",
          "storage": "存储健康",
          "backup_recovery": "备份与恢复",
          "sos_duress": "SOS／胁迫",
          "capability_registry": "警报操作",
          "guided_test": "警报引导测试",
          "phone_departure": "手机离开",
          "history_retention": "历史保留",
          "configuration_sync": "配置同步",
          "cameras": "摄像头"
        },
        "summary": {
          "sos": "进行中的 SOS 事件：{{active}}",
          "phoneDeparture": "{{rules}}条智能布防规则；{{profiles}}个位置配置",
          "capabilities": "{{targets}}个已注册目标；{{unavailable}}个不可用",
          "sync": "配置修订版本{{revision}}已同步",
          "history": "历史保留：{{days}}天",
          "guidedTest": "引导测试状态：{{status}}",
          "alarmRuntime": "当前状态：{{state}}",
          "protection": "{{modes}}种已启用的模式保护{{sensors}}个传感器",
          "sensors": "{{enabled}}个已启用；{{unavailable}}个不可用",
          "notifications": "{{eligible}}个已启用的目标中有{{available}}个可连通",
          "mqtt": "{{subscriptions}}个活动订阅",
          "rfBridge": "{{paired}}个已配对传感器；运行时已激活：{{runtime}}",
          "esphome": "{{enabled}}台已启用设备；{{unavailable}}台不可用；{{unknown}}台等待实时状态",
          "recipes": "{{active}}个活动自动化；{{invalid}}个无效",
          "sensorAlerts": "{{rules}}条规则；{{suspended}}条已暂停",
          "storage": "正在监控规范存储写入",
          "backup": "有{{snapshots}}个恢复快照可用",
          "checkFailed": "此健康检查未能完成",
          "unknown": "当前健康状况未知",
          "access": "{{users}}个用户；{{admins}}个管理员",
          "cameras": "使用中的摄像头检测有{{enabled}}个；{{unavailable}}个不可用",
          "sosClear": "没有进行中的 SOS 事件 · 投递目标：{{targets}}",
          "sosActive": "SOS 事件进行中 · 投递目标：{{targets}}",
          "rfBridgeRunning": "接收器运行中 · 已配对传感器：{{paired}}",
          "rfBridgeStopped": "接收器已停止 · 已配对传感器：{{paired}}"
        },
        "metrics": {
          "needs_review": "需要检查",
          "active_incident": "进行中的事件",
          "delivery_targets": "投递目标",
          "profiles": "配置",
          "targets": "目标",
          "revision": "修订版本",
          "retention_days": "保留天数",
          "active_session": "活动会话",
          "state": "状态",
          "transition": "转换",
          "enabled_modes": "已启用的模式",
          "protected_sensors": "受保护的传感器",
          "zones": "区域",
          "enabled": "已启用",
          "unavailable": "不可用",
          "active": "活动",
          "users": "用户",
          "admins": "管理员",
          "reachable": "可连通",
          "needs_attention": "需要关注",
          "unknown": "未知",
          "subscriptions": "订阅",
          "available": "可用",
          "paired": "已配对",
          "runtime": "运行时",
          "warnings": "警告",
          "invalid": "无效",
          "rules": "规则",
          "suspended": "已暂停",
          "write_failures": "写入失败",
          "blocked": "写入已阻止",
          "recovery_snapshots": "恢复快照",
          "history_pending": "等待保存的历史",
          "oldest_unsaved_seconds": "最早的未保存更改",
          "unmerged_bytes": "尚未合并的历史",
          "merge_failures": "合并失败",
          "cleanup_backlog": "清理积压",
          "rf_pending": "等待保存的 RF 学习数据",
          "rf_unmerged_bytes": "尚未合并的 RF 学习数据",
          "rf_commit_ms": "最后一次 RF 保存时间",
          "rf_cleanup_backlog": "RF 清理积压",
          "pending_mutation_estimated_bytes": "未保存更改的大小",
          "pending_mutation_count": "未保存的更改",
          "capacity_warning": "磁盘空间不足",
          "capacity_available": "磁盘检查正常",
          "recovery_archive_bytes": "恢复归档大小"
        },
        "issues": {
          "guidedTest": {
            "title": "最近一次引导测试需要检查",
            "description": "有{{count}}个测试项失败或需要管理员检查。",
            "impact": "在这些测试项解决之前，不应认为防护已完全验证。",
            "description_one": "有{{count}}个测试项失败或需要管理员检查。"
          },
          "alarmUnavailable": {
            "title": "警报运行时不可用",
            "description": "主警报实体当前未加载。",
            "impact": "在运行时恢复之前，不能依赖警报状态和安全操作。"
          },
          "transition": {
            "title": "警报转换需要检查",
            "description": "转换诊断报告看门狗状态不一致或失败。",
            "impact": "进入或离开延迟可能无法按预期完成。"
          },
          "noModes": {
            "title": "没有启用任何警报模式",
            "description": "由于所有警报模式都已停用，无法布防。",
            "impact": "家中没有可用的布防防护模式。"
          },
          "sensorsUnavailable": {
            "title": "{{count}}个已启用的传感器不可用",
            "description": "已配置的防护传感器在 Home Assistant 中缺失或不可用。",
            "impact": "受影响的区域可能无法报告入侵活动。",
            "title_one": "{{count}}个已启用的传感器不可用"
          },
          "notificationTarget": {
            "title": "有通知目标需要关注",
            "description": "已启用的目标当前不可用（{{reason}}）。",
            "impact": "发送到此目标的警报或 SOS 消息可能无法送达。"
          },
          "mqtt": {
            "title": "MQTT 已启用但不可用",
            "description": "MQTT 桥接当前无法使用 Home Assistant 的 MQTT 集成。",
            "impact": "已配置的 MQTT 输入和输出可能停止更新。"
          },
          "rfRuntime": {
            "title": "RF Bridge 运行时未激活",
            "description": "集成 RF Bridge 已启用，但没有运行时处于激活状态。",
            "impact": "已配对的 RF 传感器活动可能无法到达警报。"
          },
          "esphome": {
            "title": "{{name}}不可用",
            "description": "RUBISE 无法确认此设备正常工作。正常工作的设备每分钟至少联系 RUBISE 一次，而最近没有收到任何联系。Home Assistant 仍可能显示它可用。",
            "impact": "此面板或模块可能无法接收或发送警报更新。"
          },
          "sensorAlerts": {
            "title": "传感器提醒规则需要手动修复",
            "description": "有{{count}}条规则丢失了无法自动恢复的通知依赖项。",
            "impact": "在检查其目标之前，这些规则不会发送提醒。",
            "description_one": "有{{count}}条规则丢失了无法自动恢复的通知依赖项。"
          },
          "sensorAlertsSuspended": {
            "title": "传感器提醒规则已暂时暂停",
            "description": "有{{count}}条规则正在等待已移除的通知设备。",
            "impact": "这些规则保持安全，但在合格的路由恢复之前无法投递。",
            "description_one": "有{{count}}条规则正在等待已移除的通知设备。"
          },
          "storage": {
            "title": "规范存储写入失败",
            "description": "RUBISE 检测到连续{{count}}次存储写入失败。",
            "impact": "配置更改可能无法在重启后保留；请立即检查存储健康状况。"
          },
          "backup": {
            "title": "备份恢复失败",
            "description": "最近一次还原日志报告恢复或回滚失败。",
            "impact": "在再次还原之前，必须检查配置完整性。"
          },
          "checkFailed": {
            "title": "系统健康检查失败",
            "description": "有一个子系统无法计算其当前健康状况。",
            "impact": "其他健康结果仍然有效，但此子系统的状态未知。"
          },
          "history": {
            "title": "历史保留设置无效",
            "description": "“警报历史”已启用，但其保留期限无效。",
            "impact": "在更正该设置之前，历史清理或保留无法可预测地工作。"
          },
          "sos": {
            "title": "SOS 没有通知路由",
            "impact": "在恢复通知路由之前，紧急消息无法送达。",
            "description": "有 SOS 或胁迫事件进行中，但没有合格的已启用通知目标。"
          },
          "capabilities": {
            "title": "警报操作目标需要检查",
            "description": "有{{count}}个已启用的操作目标明确不可用。",
            "impact": "使用这些目标的配方或控件可能无法完成。"
          },
          "phoneDeparture": {
            "title": "手机离开配置需要检查",
            "description": "有{{count}}个智能布防或位置配置存在无效依赖项。",
            "impact": "在修复这些配置之前，基于离开的布防可能不会运行。"
          },
          "cameraDetection": {
            "title": "{{count}}个摄像头检测输入不可用",
            "impact": "受影响的摄像头警报或提醒通道无法报告新的检测。",
            "description": "已配置的摄像头检测实体在 Home Assistant 中缺失或不可用。"
          },
          "noProtectingSensors": {
            "title": "没有传感器在保护您的家",
            "description": "您有传感器，但没有任何已启用的布防模式使用它们。",
            "impact": "在某个模式监视包含传感器的区域之前，布防不会检测到任何情况。"
          },
          "sensorAlertsNoPhone": {
            "description": "没有通知对象的提醒规则：{{count}}条。"
          },
          "esphomeFirmware": {
            "title": "{{name}}需要新固件",
            "description": "此设备的固件对当前版本的 RUBISE 来说太旧，因此它发送的内容都无法送达。请在 RUBISE 面板中打开“ESPHome 管理器”，重新生成该设备的文件并刷写。",
            "impact": "在此之前，键盘或读卡器无法布防或撤防，继电器也不会转发其 433 MHz 传感器的信号。"
          },
          "esphomeRfSensors": {
            "title": "433 MHz 传感器可能显示旧状态",
            "description": "没有任何继电器被确认正常工作，因此 RUBISE 收不到您的 433 MHz 传感器（{{count}} 个）的信号。每个传感器仍显示其最后的状态。",
            "impact": "打开的门可能显示为关闭，并且这些传感器无法触发警报。"
          }
        },
        "details": "详情（{{count}}）",
        "noConfigured": "没有已配置的系统"
      },
      "activity": {
        "title": "最近活动",
        "description": "最近传感器活动的轻量视图。打开“历史”可查看完整事件日志。",
        "empty": "暂无最近活动。",
        "unknownTime": "时间未知",
        "justNow": "刚刚",
        "minutesAgo": "{{count}}分钟前",
        "hoursAgo": "{{count}}小时前"
      },
      "quickActions": {
        "title": "快捷操作",
        "description": "跳转到合适的设置或管理区域。",
        "sensors": "传感器",
        "sensorAlerts": "传感器提醒",
        "notifications": "通知",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 管理器",
        "recipes": "配方",
        "alarmCard": "警报卡片",
        "history": "历史",
        "guidedTest": "运行警报引导测试"
      }
    },
    "users": {
      "title": "用户",
      "addUser": "添加用户",
      "editUser": "编辑用户",
      "name": "名称",
      "role": "角色",
      "pin": "PIN",
      "adminPin": "管理员 PIN",
      "adminPinAddHelp": "授权添加用户时必填",
      "accountEnabled": "账户已启用",
      "noUsers": "未配置用户",
      "credentials": "凭据",
      "credentialEnrollment": "凭据录入",
      "pinLockout": "PIN 锁定",
      "sosDuressMode": "SOS／胁迫模式",
      "sosSources": "SOS 来源",
      "rfidTags": "RFID 标签",
      "fingerprints": "指纹",
      "roles": {
        "admin": "管理员",
        "user": "用户",
        "guest": "访客"
      },
      "errors": {
        "adminPinRequiredAdd": "添加用户需要管理员 PIN",
        "nameRequired": "名称为必填项",
        "pinRequired": "PIN 为必填项",
        "pinMin4": "PIN 至少需要 4 位数字",
        "addFailed": "添加用户失败",
        "saveFailed": "保存用户失败",
        "currentAdminPinRequired": "需要当前的管理员 PIN",
        "newPinRequired": "新 PIN 为必填项",
        "pinsDoNotMatch": "两次 PIN 不一致",
        "changePinFailed": "更改 PIN 失败",
        "adminPinRequiredRemove": "移除用户需要管理员 PIN",
        "removeFailed": "移除用户失败",
        "lockoutMaxFailures": "最大失败次数必须在 1 到 50 之间",
        "lockoutInitial": "初始锁定时长必须在 1 到 86400 秒之间",
        "lockoutMultiplier": "倍数必须在 1 到 100 之间",
        "confirmDefaultSosPin": "启用 SOS 前请确认默认 SOS PIN",
        "adminPinRequired": "需要管理员 PIN",
        "sosPinMin6": "SOS PIN 至少需要 6 位数字",
        "pickManagedSensor": "请先选择一个受管传感器",
        "managedSensorNotFound": "未找到受管传感器",
        "selectManagedPanel": "请选择一个受管警报面板",
        "credentialStartFailed": "无法开始录入",
        "credentialUpdateFailed": "更新凭据失败",
        "credentialRemoveFailed": "移除凭据失败",
        "credentialCancelFailed": "取消录入失败",
        "fingerprint_slot_in_use": "此槽位现由另一枚指纹使用。请删除这枚指纹，然后重新录入手指。",
        "enrollment_active": "另一项录入仍在进行。请先取消它，或等待其结束。"
      },
      "lockout": {
        "enable": "启用锁定",
        "enableHelp": "多次 PIN 失败后锁定访问",
        "logFailedAttempts": "记录失败尝试",
        "logFailedAttemptsHelp": "将每次失败的 PIN 记录到活动历史中",
        "maxFailures": "锁定前的最大失败次数",
        "maxFailuresHelp": "触发首次锁定的连续错误 PIN 次数",
        "initialDuration": "初始锁定时长",
        "initialDurationHelp": "首次锁定持续多久",
        "escalationMultiplier": "升级倍数",
        "escalationMultiplierHelp": "之后每次锁定的时长是前一次的这么多倍",
        "units": {
          "failures": "次失败",
          "seconds": "秒",
          "multiplier": "倍"
        }
      },
      "sos": {
        "warning": "SOS 来源应为专用的仅紧急输入。在此使用受管传感器时，它会被移到隐藏的 SOS 区域，并从所有普通警报模式中排除。",
        "activeIncident": "进行中的事件：{{type}}，{{time}}",
        "noActiveIncident": "没有进行中的 SOS 事件",
        "enable": "启用 SOS／胁迫模式",
        "enableHelp": "允许胁迫 PIN 和已配置的来源创建 SOS 事件",
        "confirmDefaultPin": "确认默认 SOS PIN",
        "confirmDefaultPinHelp": "当紧急 PIN 仍在使用默认值时，启用前必须确认。",
        "enablePin": "启用 SOS PIN",
        "enablePinHelp": "识别专用 SOS PIN，用于布防和撤防操作",
        "allowDuringLockout": "锁定期间允许",
        "allowDuringLockoutHelp": "允许在 PIN 锁定期间使用 SOS PIN 和胁迫 PIN。输错 3 次 PIN 后，所有 PIN 都会被阻止，直到锁定结束。",
        "pinBehavior": "PIN 行为",
        "pinBehaviorHelp": "静默撤防适用于被迫撤防的情况",
        "sourceBehavior": "来源行为",
        "sourceBehaviorHelp": "独立 SOS 不改变警报状态",
        "silentDisarm": "静默撤防",
        "standaloneSos": "独立 SOS",
        "logIncidents": "记录 SOS 事件",
        "logIncidentsHelp": "将条目存入仅管理员可见的 SOS 审计日志",
        "requireAdminClear": "清除时需要管理员 PIN",
        "requireAdminClearHelp": "启用后，清除事件需要管理员 PIN",
        "notifyGroupsHelp": "sos_triggered 通知规则的目标",
        "notifyDevices": "通知设备",
        "notifyDevicesHelp": "sos_triggered 通知规则的直接设备目标",
        "noEnabledDevices": "没有已启用的设备",
        "noSources": "未配置 SOS 来源",
        "sourceMetaManaged": "受管传感器{{id}} - {{summary}}",
        "sourceMetaLegacy": "旧来源",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "更改 SOS PIN",
        "addSource": "添加来源",
        "changePinTitle": "更改 SOS PIN",
        "newPin": "新 SOS PIN",
        "confirmPin": "确认 SOS PIN",
        "pinMinHelp": "至少 6 位数字",
        "clearIncidentTitle": "清除 SOS 事件",
        "clearWarning": "清除 SOS 会确认进行中的事件。",
        "clearAdminDisabled": "清除操作已停用管理员 PIN 要求。",
        "clearPolicyTitle": "清除策略",
        "clearPolicyWarning": "更改此设置需要管理员 PIN。",
        "addSourceTitle": "添加 SOS 来源",
        "editSourceTitle": "编辑 SOS 来源",
        "sourceDialogWarning": "SOS 来源必须先在“传感器”或“设备”选项卡中添加为受管传感器。请在此选择专用的仅紧急传感器；它将从普通区域中移除，并放入隐藏的 SOS 区域。",
        "sourceDialogHelp": "只要这些输入最终都解析到此受管传感器，所选传感器就可以通过 RF Bridge 事件、HA 实体绑定、外部事件源，或手动／自定义传感器注入来触发 SOS。",
        "pickManagedSensor": "选择受管传感器来源…",
        "noManagedSensors": "没有可用的受管传感器。请先在“传感器”或“设备”中添加紧急输入，然后返回此处。",
        "supportedThrough": "支持方式：{{summary}}",
        "movedToTab": "SOS 和胁迫行为现在在“SOS／胁迫”选项卡中配置。用户凭据仍保留在此处；紧急行为、来源和事件工具位于专用工作流中。",
        "openSosTab": "打开 SOS／胁迫"
      },
      "dialogs": {
        "changePinTitle": "更改 PIN - {{name}}",
        "currentAdminPin": "当前管理员 PIN",
        "newPin": "新 PIN",
        "confirmNewPin": "确认新 PIN",
        "removeUserTitle": "移除用户 - {{name}}",
        "removeUserWarning": "这会将{{name}}从系统中永久移除。之后的活动日志条目中将不再显示其名称。如需保留历史并阻止访问，请改用“编辑”→停用该账户。",
        "removalAuthHelp": "授权移除时必填",
        "removeUser": "移除用户"
      },
      "credentialsPanel": {
        "help": "硬件凭据遵循此用户现有的角色权限。",
        "addTag": "添加标签",
        "addRfid": "添加 RFID",
        "addFingerprint": "添加指纹",
        "rfidTags": "RFID 标签",
        "fingerprints": "指纹",
        "tagIdentities": "标签身份",
        "noRfid": "未分配 RFID 凭据。",
        "noFingerprints": "未分配指纹凭据。",
        "noTagIdentities": "未分配统一标签身份。",
        "rfidTag": "RFID 标签",
        "fingerprint": "指纹",
        "tagIdentity": "标签身份",
        "noTagAliases": "无别名",
        "linkAlias": "关联别名",
        "revokeAlias": "撤销别名",
        "deleteAlias": "删除别名",
        "revoked": "已撤销",
        "unverified": "未验证",
        "finger": "手指{{id}}",
        "maskedUidUnavailable": "无法显示已屏蔽的 UID",
        "panel": "面板{{id}}",
        "confidence": "置信度{{value}}",
        "created": "创建于{{value}}",
        "lastUsed": "最后使用于{{value}}",
        "noActiveEnrollment": "没有进行中的凭据录入。",
        "fingerprintEnrollmentActive": "指纹录入进行中",
        "rfidEnrollmentActive": "RFID 录入进行中",
        "tagEnrollmentActive": "标签录入进行中",
        "enrollmentUser": "用户：{{user}}",
        "enrollmentPanel": "面板：{{panel}}",
        "enrollmentReader": "读卡器：{{reader}}",
        "enrollmentStarted": "开始时间：{{time}}",
        "enrollmentExpires": "到期时间：{{time}}",
        "fingerSlot": "手指槽位：{{id}}",
        "tagScanProgress": "已采集标签扫描：{{count}}/2。请再扫描同一标签一次以验证。",
        "capturedAlias": "已采集的别名：{{value}}",
        "cancelEnrollment": "取消录入",
        "addCredentialTitle": "添加{{type}} - {{user}}",
        "addTagTitle": "添加标签 - {{user}}",
        "linkAliasTitle": "关联别名 - {{name}}",
        "enrollHelp": "在所选的受管警报面板上开启 3 分钟的录入窗口。下一次{{event}}将绑定到此用户。",
        "tagEnrollHelp": "开始引导式标签录入窗口。录入期间的扫描仅用于设置，不会布防或撤防。请对同一标签扫描两次，然后确认。",
        "linkAliasHelp": "这会将新的读卡器专用别名关联到所选标签身份。现有身份和权限保持不变。",
        "fingerprintCompletion": "指纹录入完成",
        "rfidScan": "RFID 标签扫描",
        "selectPanel": "选择受管警报面板…",
        "defaultHaTagReader": "默认 Home Assistant 标签读卡器",
        "labelOptional": "标签（可选）",
        "fingerprintLabelHelp": "此已存储指纹的易记名称",
        "rfidLabelHelp": "此已存储标签的易记名称",
        "tagIdentityLabelHelp": "此统一标签身份的易记名称",
        "startEnrollment": "开始录入",
        "startTagEnrollment": "开始标签录入",
        "starting": "正在开始…",
        "confirmTagTitle": "确认标签录入",
        "confirmTagHelp": "确认已验证的标签别名{{value}}。原始标签 ID 绝不会在此面板中显示或存储。",
        "confirmTag": "确认标签",
        "confirming": "正在确认…",
        "confirmTagFailed": "确认标签录入失败。",
        "tagProtection": "标签保护",
        "compositeProtected": "UID + NDEF 保护",
        "compositeProtectedHelp": "严格的复合验证要求 PN532 读卡器读取相同的硬件 UID 和完整有序的 NDEF 内容。",
        "uidOnlyLegacy": "仅 UID · 较弱",
        "uidOnlyLegacyHelp": "此旧版凭据仅验证硬件 UID，可能被克隆。请使用 PN532 读卡器重新扫描两次以升级。",
        "compositeEnrollmentHelp": "此 PN532 读卡器在两次匹配扫描后，将保存严格的 UID + 完整 NDEF 指纹。",
        "uidOnlyEnrollmentWarning": "此读卡器无法验证 NDEF。录入将仅使用 UID，防克隆保护较弱。",
        "tagDetails": "安全的标签详情",
        "haUuidPresent": "存在 Home Assistant 标签 UUID",
        "haUuidAbsent": "没有 Home Assistant 标签 UUID",
        "uidStage": "硬件 UID",
        "ndefStage": "NDEF 内容",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "不需要",
        "revokeAliasTitle": "撤销标签别名",
        "revokeAliasHelp": "撤销{{value}}会停用此别名，但保留审计记录和标签身份记录。",
        "deleteAliasTitle": "删除标签别名",
        "deleteAliasHelp": "删除{{value}}会将此别名从身份中移除。如果希望保留可见的已停用记录，请使用撤销。",
        "removeRfidTitle": "移除 RFID 标签",
        "removeFingerprintTitle": "移除指纹",
        "removeHelp": "这会移除{{name}}。移除指纹时，会先从物理读卡器中删除该槽位，再移除后端映射。",
        "removing": "正在移除…",
        "cancelTitle": "取消凭据录入",
        "cancelHelp": "在同一会话中取消通常不需要管理员 PIN。如果后端要求，请在此输入后重试。",
        "adminPinOptional": "管理员 PIN（可选）",
        "cancelling": "正在取消…",
        "enrollmentErrors": {
          "wrong_reader": "请在所选读卡器上扫描。",
          "wrong_source": "请从所选来源类型扫描。",
          "reader_enrollment_disabled": "此读卡器已停用录入。",
          "credential_value_missing": "此次扫描不包含可用的标签值。",
          "enrollment_mismatch": "第二次扫描与第一次不匹配。请再次扫描同一标签。",
          "ndef_unavailable": "读卡器无法读取此凭据所需的 NDEF 消息。",
          "ndef_malformed": "标签返回了格式错误的 NDEF 内容。",
          "ndef_too_large": "NDEF 消息超过 2 KiB 的安全限制。",
          "reader_cannot_verify_composite": "所选读卡器无法验证复合标签凭据。请使用搭配当前 RUBISE 固件的 PN532 读卡器。",
          "ha_tag_uuid_invalid": "NDEF 消息包含无效的 Home Assistant 标签 UUID。",
          "device_failed": "指纹模块无法完成录入。",
          "fingerprint_slot_owned": "此指纹已登记给一位 RUBISE 用户。未作任何更改。",
          "storage_write_failed": "模块无法保存指纹模板。请检查模块并重试。",
          "features_not_found": "传感器无法提取足够的指纹细节。请重新放置手指，然后重试。",
          "sensor_error": "指纹传感器拒绝了录入操作。请检查其连接并重试。",
          "image_too_messy": "指纹图像过于模糊。请清洁传感器，重新放置手指，然后重试。",
          "invalid_slot": "模块拒绝了所选的指纹槽位。请刷新已保存槽位清单后重试。",
          "scans_do_not_match": "两次指纹扫描不匹配。未录入任何内容；请用同一根手指重试，并在两次扫描之间重新放置手指。",
          "wrong_reader_named": "这次扫描来自“{{reader}}”。请在所选读卡器上扫描，或取消后改选“{{reader}}”。",
          "wrong_reader_disabled": "这次扫描来自已关闭的“{{reader}}”。请先取消，在“读卡器绑定”中启用“{{reader}}”，再重新录入并选择它。",
          "credential_used_by_action_tag": "此标签已用于执行操作，因此不能作为个人标签。"
        },
        "tagVerified": "标签已验证——已采集 2/2 次匹配扫描。",
        "waitingForConfirmation": "等待管理员确认。",
        "confirmationExpiresIn": "确认将在以下时间后过期：{{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "管理员 PIN 未被接受。已验证的标签仍在等待确认。",
          "config_lock_required": "需要配置锁定授权。",
          "enrollment_not_found": "此录入会话已不存在。请重新开始录入。",
          "enrollment_not_verified": "确认前请先对同一标签扫描两次。",
          "enrollment_expired": "标签扫描窗口已过期。请重新开始录入。",
          "confirmation_expired": "确认窗口已过期。请重新开始录入。",
          "credential_missing": "已验证的凭据不再可用。请重新开始录入。",
          "credential_already_assigned_same_user": "此标签已分配给此用户。",
          "credential_already_assigned_other_user": "此标签已分配给另一个 RUBISE 用户。请先移除或转移，然后再次录入。",
          "user_not_found": "所选用户已不存在。",
          "reader_not_found": "所选标签读卡器已不存在。",
          "reader_disabled": "所选标签读卡器已停用。",
          "storage_failed": "无法保存凭据。已验证的标签仍然可用；请重试。",
          "instance_reloaded": "录入因 RUBISE Home Alarm 重新加载而取消。请重新开始录入。"
        },
        "fingerprintSavedAs": "已保存为{{label}}。",
        "enrollmentExpiresIn": "录入将在以下时间后过期：{{time}}",
        "fingerprintSuccess": "指纹录入成功。",
        "fingerprintFailed": "指纹录入已结束：{{reason}}",
        "fingerprintProgress": "第{{current}}次指纹采集（共{{total}}次）已接受。",
        "fingerprintReposition": "请移开手指，重新放置后再次扫描。",
        "fingerprintReady": "请将同一根手指放在传感器上{{total}}次。每次采集被接受后，请移开并重新放置手指。",
        "fingerprintFinalizing": "两次扫描均已接受。正在验证已保存的模板并提交其受保护的绑定…",
        "tagReaderChoiceHelp": "选择你将用来扫描标签的读卡器。开始录入后，请对标签扫描两次。",
        "tagScanFirst": "请在所选读卡器上扫描标签。",
        "tagReviewHelp": "请检查详情，然后开始录入，并在此读卡器上对标签扫描两次。",
        "tagEnrolled": "标签已录入",
        "rfidEnrolled": "RFID 凭据已录入",
        "fingerprintEnrolled": "指纹已录入",
        "enrollmentFailed": "录入未完成",
        "enrollmentEnded": "录入已结束：{{reason}}",
        "panelScannerGroup": "警报面板扫描仪",
        "panelScannerBusy": "{{panel}}（忙碌）",
        "panelScannerHelp": "面板会显示此人的姓名，并登记它读取到的下一个二维码、条形码或 NFC 标签。扫描一次即可。",
        "copyNote": "打印出的二维码和条形码可以被复制。请仅在复制风险可接受的场合使用。",
        "panelScanTitle": "在警报面板上扫描",
        "panelScanWaiting": "正在等待在{{panel}}上扫描。",
        "panelScanRegistered": "已登记：{{value}}",
        "panelScanSameUser": "此人已拥有此代码或标签。",
        "panelScanOtherUser": "此代码或标签已属于其他人。未做任何更改。",
        "panelScanExpired": "未在规定时间内扫描到任何内容。",
        "panelScanCancelled": "扫描请求已取消。",
        "panelScanAction": "在警报面板上扫描",
        "panelScannerChoose": "或使用警报面板平板电脑扫描：",
        "panelScanHold": "{{panel}}现在请求为{{user}}扫描。请将二维码、条形码或 NFC 标签靠近其摄像头或 NFC 读卡器。",
        "panelScanHelp": "使用运行 RUBISE 应用并作为警报面板的平板电脑的摄像头或 NFC 读卡器，登记二维码、条形码或 NFC 标签。扫描一次即可。管理员也可以在 RUBISE 应用的“工具”→“标签”中完成。",
        "panelScanNoPanels": "尚未连接任何警报面板。请在 RUBISE 应用中为一台平板电脑设置“警报面板”角色，即可在此使用它扫描。"
      },
      "temporaryAccess": {
        "title": "临时访问",
        "addGuest": "添加临时访客",
        "enable": "启用临时访问",
        "help": "将此用户及其所有凭据限制在某个时间窗口内。到期会拒绝访问，但不会停用或删除该用户。",
        "starts": "开始",
        "ends": "结束",
        "timezone": "时区",
        "quickDuration": "快速时长",
        "sharedGuestWarning": "共享访客账户会降低审计准确性，因为多人可能使用同一个 PIN 或标签。",
        "quick2h": "2 小时",
        "quick4h": "4 小时",
        "quick1d": "1 天",
        "quickWeekend": "周末",
        "quick1w": "1 周",
        "credentialsFollow": "此用户的凭据遵循相同的临时访问时间窗口。",
        "unlimited": "无限制访问",
        "activeUntil": "有效期至{{time}}",
        "startsAt": "开始于{{time}}",
        "expiredAt": "已于{{time}}过期",
        "status": {
          "unlimited": "无限制",
          "active": "临时有效",
          "scheduled": "已计划",
          "expired": "已过期",
          "disabled": "已停用"
        },
        "errors": {
          "endRequired": "请为临时访问选择结束时间",
          "invalidRange": "临时访问的结束时间必须晚于开始时间"
        },
        "filters": {
          "all": "全部",
          "active": "活动",
          "scheduled": "已计划",
          "expired": "已过期",
          "disabled": "已停用",
          "temporary": "仅临时"
        },
        "noFilterMatches": "没有符合此筛选条件的用户"
      },
      "modern": {
        "summary": {
          "total": "用户",
          "active": "活动",
          "expired": "已过期",
          "disabled": "已停用",
          "scheduled": "已计划",
          "temporary": "临时"
        },
        "status": {
          "active": "活动",
          "expired": "已过期",
          "disabled": "已停用",
          "scheduled": "已计划"
        },
        "noPin": "无 PIN",
        "setPin": "设置 PIN",
        "temporary": "临时",
        "editUser": "编辑用户",
        "configured": "已配置",
        "managePin": "管理 PIN",
        "expandUser": "展开{{name}}",
        "changePin": "更改 PIN",
        "filterLabel": "筛选用户",
        "search": "搜索用户",
        "userEnabled": "用户已启用",
        "collapseUser": "收起{{name}}",
        "accessWindow": "访问时间窗口",
        "userId": "用户 ID：{{id}}",
        "currentAccess": "当前访问",
        "authentication": "身份验证",
        "notConfigured": "未配置",
        "lockoutPolicy": "锁定策略",
        "pinConfigured": "已配置 PIN",
        "securityStatus": "安全状态",
        "credentialSummary": "{{count}}个凭据",
        "credentialAccess": "凭据访问",
        "summaryLabel": "用户访问摘要",
        "accessPermissions": "访问和权限",
        "noCredentials": "未分配凭据",
        "sharedLockoutPolicy": "使用系统 PIN 锁定策略",
        "removalImpact": "受用户移除影响的凭据",
        "noMatches": "没有符合这些筛选条件或搜索的用户。",
        "roleDescriptions": {
          "guest": "根据已配置的角色和访问时间窗口，拥有有限的警报访问权限。",
          "user": "根据已配置的角色权限，拥有标准的警报控制权限。",
          "admin": "完整的配置和警报控制权限，受 PIN 和配置锁定要求约束。管理员配置文件可以更改所有设置，并可从应用中打开配置。日常使用请分配“用户”配置文件。"
        },
        "roleChangeWarning": "将角色从{{from}}更改为{{to}}会改变此用户可以授权的内容。",
        "pinInactiveHelp": "此 PIN 仍会保存，但在用户处于非活动状态时无法授权操作。",
        "securitySummary": "当前访问状态为{{status}}。{{count}}个硬件凭据继承此用户的角色和访问时间窗口。",
        "noCredentialsHelp": "添加标签、RFID 凭据或指纹，让兼容的受信任读卡器识别此用户。",
        "disableWarning": "停用此用户会立即阻止其 PIN 和凭据授权警报操作。",
        "subtitle": "管理用户权限、PIN、临时访问以及标签、RFID 和指纹等凭据。",
        "pinSecurityHelp": "PIN 可授权受支持的警报操作，并仍受 PIN 锁定及此用户访问状态的约束。",
        "adminManagementNote": "管理员配置文件可以更改所有设置，并可从应用中打开配置。日常使用请分配“用户”配置文件。",
        "credentialSummary_one": "{{count}}个凭据"
      },
      "credentialsManager": {
        "usersTab": "用户",
        "credentialsTab": "凭据",
        "summary": {
          "total": "总计",
          "enabled": "活动",
          "disabled": "已停用",
          "fingerprint": "指纹",
          "tag": "标签",
          "rfid": "RFID",
          "action_tag": "操作标签"
        },
        "filterBySource": "按来源筛选",
        "filters": {
          "fingerprint": "指纹",
          "active": "活动",
          "signed_out": "已登出",
          "disabled": "已停用",
          "expired": "已过期",
          "needs_attention": "需要关注",
          "tag": "标签",
          "rfid": "RFID",
          "all": "所有凭据",
          "action_tag": "执行操作"
        },
        "types": {
          "fingerprint": "指纹",
          "tag": "标签",
          "rfid": "RFID",
          "action_tag": "执行操作"
        },
        "status": {
          "active": "活动",
          "signed_out": "已登出",
          "disabled": "已停用",
          "revoked": "已撤销",
          "expired": "已过期",
          "scheduled": "已计划",
          "needs_attention": "需要关注",
          "confirmed": "已确认",
          "offline": "读卡器离线",
          "pending_cleanup": "待清理"
        },
        "continue": "继续",
        "created": "创建时间",
        "confirmAction": "确认",
        "owner": "所有者",
        "aliases": "别名",
        "allUsers": "所有用户",
        "lastUsed": "最后使用",
        "allReaders": "所有读卡器",
        "allSources": "所有来源",
        "lastReader": "最后使用的读卡器",
        "neverUsed": "尚未使用",
        "chooseUser": "选择用户",
        "addCredential": "添加凭据",
        "filterByUser": "按用户筛选",
        "readerBinding": "读卡器绑定",
        "testCredential": "测试就绪状态",
        "credentialType": "凭据类型",
        "allowedActions": "允许的操作",
        "readerBindings": "读卡器绑定",
        "filterByReader": "按读卡器筛选",
        "effectiveStatus": "有效状态",
        "actionTitles": {
          "enable": "启用凭据",
          "delete": "删除凭据",
          "disable": "停用凭据",
          "binding_enable": "启用读卡器绑定",
          "binding_disable": "停用读卡器绑定",
          "policy": "编辑授权策略"
        },
        "title": "凭据管理",
        "manageUser": "管理凭据",
        "summaryLabel": "凭据摘要",
        "search": "搜索凭据",
        "userAccess": "用户访问时间窗口",
        "hardwareAuthority": "硬件所有权",
        "identityDetails": "身份和访问",
        "attentionOnly": "仅显示需要关注的",
        "fingerprintBinding": "{{reader}} · 模板{{slot}}",
        "navigationLabel": "用户和凭据",
        "anyReader": "任何兼容的读卡器",
        "filterByTypeStatus": "按类型或状态筛选",
        "activity": "近期活动和测试",
        "expandCredential": "展开凭据详情",
        "collapseCredential": "收起凭据详情",
        "inheritRole": "继承用户角色权限",
        "noActivity": "没有近期凭据活动。",
        "security": "安全与硬件权限",
        "testing": "正在检查凭据就绪状态…",
        "testFailed": "凭据就绪测试失败。",
        "aliasBindingSummary": "别名：{{aliases}} · 读卡器绑定：{{bindings}}",
        "empty": "没有符合这些筛选条件的凭据。",
        "actionHelp": {
          "binding_enable": "为{{name}}启用此硬件绑定。",
          "disable": "停用{{name}}，但不删除其别名或硬件绑定。",
          "delete": "永久删除{{name}}。必须先移除硬件绑定。",
          "binding_disable": "停用此硬件绑定，但不删除设备模板。",
          "enable": "启用{{name}}，并允许它遵循所有者当前的访问策略。",
          "policy": "选择成功扫描后{{name}}的行为。除非特定读卡器的绑定另行覆盖，否则此覆盖优先于系统默认值。"
        },
        "noAliases": "没有别名关联到此身份。",
        "noBindings": "没有关联的硬件读卡器绑定。",
        "chooseUserError": "选择拥有此凭据的用户。",
        "emptyHelp": "请清除筛选条件，或添加非 PIN 凭据。",
        "testNeedsAttention": "未就绪：{{status}}。未执行任何警报操作。",
        "userSummary": "共{{total}}个 · {{tag}}个标签 · {{rfid}}个 RFID · {{fingerprint}}个指纹",
        "testReady": "就绪。此测试没有布防、撤防，也没有验证任何操作。",
        "userSummaryHelp": "PIN 保持独立。标签、RFID 凭据和指纹集中管理。",
        "subtitle": "在一处管理非 PIN 身份、别名、读卡器绑定、访问权限、录入和近期凭据活动。",
        "hardwareAuthorityHelp": "RUBISE 拥有逻辑凭据和访问策略。读卡器或 ESPHome 设备仍拥有其物理指纹／RFID 模板。",
        "authorization": {
          "behavior": "行为",
          "authenticationPolicy": "身份验证策略",
          "directAction": "直接操作",
          "addBinding": "添加绑定",
          "scope": "授权范围",
          "readerTrust": "读卡器信任度",
          "chooseReader": "选择读卡器",
          "chooseCredential": "选择凭据",
          "directActionType": "直接操作类型",
          "systemDefaults": "系统安全默认值",
          "editPolicy": "授权策略",
          "disarmedAction": "撤防状态下的操作",
          "controlSurfaces": "允许的控制界面",
          "window": "授权窗口（秒）",
          "readerOverrides": "凭据和读卡器覆盖",
          "noOverrides": "没有针对特定凭据的读卡器覆盖。",
          "systemDefaultsHelp": "仅当凭据和读卡器绑定都未选择行为时才使用。"
        },
        "help": {
          "precedenceTitle": "策略优先级",
          "privacyTitle": "隐私与安全",
          "trustTitle": "读卡器信任度是上限",
          "title": "凭据授权指南",
          "directActionTitle": "直接操作和状态感知操作",
          "ownershipTitle": "身份和硬件所有权",
          "nextActionTitle": "一次性下一次操作授权",
          "intro": "凭据管理是 RUBISE 分配非 PIN 凭据并决定成功出示后可执行哪些操作的唯一位置。",
          "trustBody": "信任度限制读卡器可行使的最大权限。它本身绝不会选择“仅识别”“授权下一次操作”或“直接操作”。",
          "precedenceBody": "已启用的凭据加读卡器覆盖最先生效，其次是凭据默认值，最后是系统默认值。继承的字段会继续使用下一级。",
          "ownershipBody": "RUBISE 拥有逻辑身份、别名、访问和授权。MQTT、ESPHome 和 Home Assistant 页面只拥有读卡器传输或物理硬件配置。",
          "directActionBody": "“直接操作”会立即使用常规警报管道。状态感知模式仅在撤防时布防，并在等待中、已触发或已布防时请求撤防。警报状态未知时不执行任何操作。",
          "nextActionBody": "“授权下一次操作”会为已配置的控制界面和时间窗口创建一次内存中的批准。第一次匹配且被允许的尝试会消耗它。重新加载时会清除，也绝不会存入备份。",
          "privacyBody": "公开数据仅包含已屏蔽的别名和安全活动。PIN、原始 UID、指纹模板、机密和运行时批准绝不会在此处显示。所有操作仍会强制检查用户访问、权限、警报状态和传感器检查。"
        },
        "enrollmentHelp": "开始引导录入，将凭据出示给所选读卡器，并按照实时倒计时和确认步骤操作。",
        "userGroupSummary": "{{count}}个凭据 · {{active}}个活动",
        "userGroupSummary_one": "{{count}}个凭据 · {{active}}个活动",
        "userGroupAttention": "{{count}}个需要关注",
        "userGroupAttention_one": "{{count}}个需要关注"
      },
      "profileAuth": {
        "setupRequired": "需要设置",
        "configured": "已配置",
        "allowed": "允许",
        "unlink": "取消关联",
        "password": "密码",
        "haUser": "Home Assistant 用户",
        "linkHaUser": "关联 HA 用户",
        "pinLogin": "PIN 登录",
        "resetPassword": "重置密码",
        "heading": "个人资料登录 - {{name}}",
        "personalActivation": "个人手机激活",
        "setupCodeTitle": "一次性密码设置码",
        "noLinks": "没有关联 Home Assistant 用户。",
        "adminApprovalRequired": "需要管理员批准",
        "personalRegistration": "允许个人手机注册",
        "setupCodeHelp": "此代码只显示一次，15 分钟后过期。",
        "personalRegistrationHelp": "该用户可以激活新的个人手机。停用此项时，现有手机不会被撤销。",
        "haLinkWarning": "任何能登录共享 Home Assistant 账户的人，都可以通过已批准的个人设备自动访问此 RUBISE 个人资料。",
        "passwordRequired": "需要应用密码。管理员无法使用警报 PIN 登录应用；请重置密码，为其生成一次性设置码。",
        "open": "个人资料登录"
      },
      "absence": {
        "open": "缺席…",
        "manage": "缺席…",
        "badge": "缺席",
        "badgeUntil": "缺席至{until}",
        "dialogTitle": "{name}不在家",
        "explain": "在某人外出期间（例如旅行）将其标记为缺席。缺席结束后，一切会自动恢复。",
        "effectAlerts": "他们的手机不会收到警报通知。",
        "effectDeparture": "手机离开功能会忽略他们：他们自己的离开规则暂停，并且绝不会阻止或延迟其他人的布防。",
        "effectSos": "如果他们是 SOS 接收人，仍会收到 SOS 和胁迫提醒。",
        "effectApp": "他们仍可打开应用、查看警报并使用自己的 PIN。",
        "untilDate": "直到某个日期和时间",
        "until": "缺席至",
        "untilTurnedOff": "直到有人结束",
        "pinHelp": "开始、更改或结束缺席都需要管理员 PIN。",
        "pinRequired": "请输入管理员 PIN。",
        "untilInvalid": "请选择有效的日期和时间。",
        "untilPast": "结束时间必须在将来。",
        "noAdminWarning": "所有管理员都将缺席，导致没有人会收到 PIN 失败尝试等安全提醒。",
        "start": "标记为缺席",
        "update": "保存更改",
        "end": "结束缺席",
        "saveFailed": "无法保存缺席设置。",
        "badgeOnHold": "缺席 · 已搁置",
        "householdOnHold": "这样会导致家中所有人都被标记为缺席，因此“缺席”将被搁置：警报提醒会继续送达所有人（包括他们），直到有一个人的缺席结束。如果是所有人都离开的旅行，请改用离家布防或度假布防。",
        "householdUncovered": "这样会导致家中所有人都被标记为缺席，并且家庭保护措施已关闭，因此警报响起时不会通知任何人。如果是所有人都离开的旅行，请改用离家布防或度假布防。",
        "onHoldNow": "家中所有人都被标记为缺席，因此“缺席”已被搁置：警报提醒会送达所有人，直到有一个人的缺席结束。",
        "householdUncoveredNow": "家中所有人都被标记为缺席，且家庭保护措施已关闭：警报响起时不会通知任何人。",
        "safeguardTitle": "缺席的家庭成员",
        "safeguardExplain": "“缺席”只能手动设置。家庭保护措施：如果 RUBISE 中每一位拥有手机或通知目标的人都被标记为缺席，“缺席”将被搁置，警报提醒会继续送达所有人。更改此项需要管理员 PIN。",
        "safeguardOn": "家庭保护措施已开启",
        "safeguardOff": "家庭保护措施已关闭",
        "safeguardTurnOn": "开启家庭保护措施",
        "safeguardTurnOff": "关闭家庭保护措施",
        "safeguardOffWarning": "关闭保护措施后，将所有人标记为缺席意味着警报响起时没有人会收到通知。"
      },
      "pinRule": "PIN 为 4 至 10 位数字。",
      "guestCannotDisarm": "访客可以布防，但不能撤防。如果对方需要在警报开启时进入，请选择“用户”。"
    },
    "modes": {
      "title": "模式",
      "labels": {
        "disarmed": "已撤防",
        "armed_home": "在家布防",
        "armed_away": "离家布防",
        "armed_night": "夜间布防",
        "armed_vacation": "度假布防",
        "armed_custom_bypass": "自定义旁路",
        "triggered": "已触发",
        "pending": "等待中",
        "arming": "布防中",
        "arming_home": "在家布防中",
        "arming_away": "离家布防中",
        "sos_triggered": "SOS／胁迫已触发",
        "sos_cleared": "SOS／胁迫已解除"
      },
      "exitDelay": "离开延迟",
      "entryDelay": "进入延迟",
      "triggerDelay": "触发延迟",
      "enabled": "模式已启用",
      "fields": {
        "modeLabel": "模式标签",
        "modeLabelDescription": "可选的自定义名称，显示在面板和智能警报卡片中。留空则使用所选语言的默认译名。",
        "triggerType": "触发类型",
        "triggerTypeDescription": "“立即”会马上触发。“进入延迟”会在警报响起前给你时间撤防。",
        "exitDelaySeconds": "离开延迟（秒）",
        "exitDelayDescription": "此模式生效前留给你离开的时间。",
        "entryDelaySeconds": "进入延迟区域被触发后用于撤防的时间。",
        "triggerTimeoutSeconds": "触发超时（秒）",
        "triggerTimeoutDescription": "警报在自动重置前可持续触发的时长。",
        "autoResetAfterTimeout": "超时后自动重置",
        "autoResetDescription": "关闭时，警报会一直保持触发状态，直到撤防。",
        "activeZonesAndDelays": "活动区域",
        "excludedSensors": "传感器例外",
        "excludedSensorsDescription": "仅当区域选择不够用时，才在此模式中排除个别传感器。",
        "delay": "延迟",
        "delayMinusOne": "使用模式延迟",
        "zoneDelayDescription": "选择此模式中受保护的区域。",
        "useTranslatedDefault": "使用默认译名"
      },
      "triggerTypes": {
        "instant": "立即",
        "entry": "进入延迟"
      },
      "delays": {
        "title": "时间",
        "edit": "设置离开时间、进入时间和警报持续时间。",
        "exitDelay": "离开延迟",
        "entryDelay": "进入延迟",
        "triggerTimeout": "触发超时",
        "autoReset": "超时后自动重置",
        "summary": "离开：{exit}秒 · 进入：{entry}秒 · 触发超时：{timeout}",
        "stayTriggeredUntilDisarmed": "警报会一直保持触发，直到撤防。",
        "untilDisarmed": "直到撤防"
      },
      "zoneDelays": {
        "title": "区域延迟",
        "description": "为个别区域设置不同的进入延迟。",
        "edit": "编辑区域延迟",
        "useModeDefault": "使用模式延迟",
        "instant": "立即",
        "custom": "自定义延迟",
        "customSeconds": "自定义延迟秒数",
        "inactive": "未激活",
        "summary": {
          "default": "使用模式延迟",
          "instant": "立即",
          "custom": "自定义延迟：{seconds}秒"
        },
        "validation": {
          "invalid": "请输入以秒为单位的自定义延迟。"
        },
        "sharedSensorHelp": "当一个传感器属于多个活动区域时，每个包含它的区域必须给出相同的有效延迟。保存模式前请先统一这些区域延迟。"
      },
      "summary": {
        "modes": "模式",
        "zonesUsed": "使用的区域",
        "enabled": "已启用的模式",
        "customDelays": "自定义延迟",
        "exceptions": "传感器例外",
        "label": "模式配置摘要"
      },
      "sections": {
        "timing": "时间",
        "protection": "防护",
        "zoneDelays": "区域延迟",
        "identity": "模式标识",
        "exceptions": "传感器例外",
        "impact": "配置影响",
        "identityHelp": "设置显示标签，并选择受保护的传感器活动是立即触发，还是先开始进入延迟。",
        "impactHelp": "这些数字根据当前配置描述可能受保护的传感器。实时可用性和警报状态会在使用该模式时评估。",
        "notifications": "警报通知",
        "notificationsHelp": "选择此模式触发时以及之后持续触发提醒所用的严重程度。进入延迟和其他无关通知保留各自的策略。"
      },
      "card": {
        "emptyZone": "空区域",
        "sensorCount": "{{count}}个传感器",
        "exceptionCount": "{{count}}个例外",
        "zoneCount": "{{count}}个活动区域",
        "customDelayCount": "{{count}}个自定义延迟",
        "noProtectedZones": "没有受保护的区域",
        "activeExceptions": "活动区域中的例外",
        "includesUnassigned": "包含未分配的传感器",
        "potentiallyProtected": "可能受保护的传感器",
        "noSensorsConfigured": "没有可用于模式专用例外的传感器。",
        "redundantException": "当前不在活动区域中；已保留供将来配置使用",
        "alwaysOnSensor": "位于“始终开启”区域；始终处于活动状态",
        "activateZoneForDelay": "设置区域专用延迟前，请先在“防护”中启用该区域。",
        "noZonesConfigured": "尚未配置防护区域。在依赖此模式之前，请先创建区域。",
        "noProtectedZonesHelp": "此模式当前没有活动的防护区域。它可以布防，但普通区域传感器不会触发它。",
        "unassignedWarning": "已包含未分配的传感器。在分配到普通区域之前，新增或未整理的传感器可能影响此模式。",
        "sensorCount_one": "{{count}}个传感器",
        "exceptionCount_one": "{{count}}个例外",
        "zoneCount_one": "{{count}}个活动区域"
      },
      "expand": "展开模式详情",
      "collapse": "收起模式详情",
      "subtitle": "比较并配置每种布防模式如何保护区域、处理时间，以及排除个别传感器。",
      "notificationSeverity": {
        "options": {
          "info": "信息",
          "warning": "警告",
          "critical": "严重",
          "emergency": "紧急",
          "device_default": "使用通知设备默认值"
        },
        "cardSummary": "通知：{{severity}}",
        "label": "警报通知严重程度",
        "help": {
          "info": "使用每个目标已配置的“信息”行为。",
          "warning": "使用每个目标已配置的“警告”行为。",
          "device_default": "除非消息编辑器明确覆盖，否则每个目标都使用自己默认的通知模式。",
          "emergency": "使用每个目标已配置的“紧急”行为。这可能会采用最强的已配置投递方式。",
          "critical": "使用每个目标已配置的“严重”行为。依赖它之前，请检查声音和音量覆盖设置。"
        },
        "description": "适用于在此模式下开始的事件的“警报已触发”和“持续触发提醒”通知。消息编辑器中明确设置的投递行为优先。"
      },
      "sharedZones": "各区域共用",
      "openSensors": {
        "title": "敞开的门窗",
        "description": "布防时，如果门、窗或其他触点处于敞开状态，RUBISE 会如何处理。移动传感器不会被检查。",
        "promptLabel": "从智能警报卡片布防时",
        "prompt": {
          "confirm": "要求确认",
          "confirmHelp": "列出敞开的传感器，只有在你选择“仍然布防”后才布防。",
          "warn": "先布防，再警告",
          "warnHelp": "立即布防，并显示哪些传感器处于敞开状态。"
        },
        "armedLabel": "如果布防时传感器仍处于敞开状态",
        "armed": {
          "bypass": "旁路直到关闭",
          "bypassHelp": "警报布防后会发送“带敞开传感器布防”通知，并忽略该传感器，直到它关闭。之后恢复正常防护。",
          "violation": "视为刚刚打开",
          "violationHelp": "敞开的进入传感器会开始进入延迟，敞开的立即传感器会触发警报，就像它刚刚打开一样。"
        },
        "unattendedNote": "计划、手机离开、MQTT、NFC 标签以及 HomeKit 或 Google 无法询问，因此会直接布防并警告。应用小组件和通知按钮同样直接布防并警告。",
        "allowedTitle": "允许敞开",
        "allowedDescription": "在此模式下可以保持敞开的触点，例如夜间的卧室门。它们永远不会被报告，且在敞开期间保持旁路，直到关闭。",
        "notProtectedInMode": "在此模式下不受保护",
        "noContacts": "尚未配置门、窗或触点传感器。"
      }
    },
    "zones": {
      "title": "区域",
      "addZone": "添加区域",
      "editZone": "编辑区域",
      "noZones": "未配置区域",
      "zoneName": "区域名称",
      "zoneNameRequired": "区域名称为必填项",
      "options": {
        "title": "区域行为"
      },
      "alwaysOn": {
        "label": "始终开启（24 小时）",
        "help": "此区域中的传感器在任何状态下都会立即触发警报，包括已撤防状态以及离开或进入延迟期间。任何模式都无法将其关闭。适用于必须使警笛鸣响的燃气、水浸或防拆传感器。",
        "warning": "警报、警笛和警报响应会昼夜触发，包括你在家且已撤防时。只添加必须始终触发警报的传感器。",
        "badge": "始终开启",
        "impact": "在任何状态下都立即触发，包括已撤防"
      },
      "confirmation": {
        "label": "需要第二个传感器",
        "help": "单个传感器不会触发警报。此区域中的另一个传感器也必须在时间窗口内触发。可减少因某个故障或过于灵敏的传感器造成的误报。",
        "notWithAlwaysOn": "“始终开启”区域会立即触发，因此不可用。",
        "window": "确认窗口",
        "note": "单次触发只会记录在历史中。此区域中单独的一个门触点不会自行触发警报。",
        "needsTwo": "双传感器确认需要区域中至少有两个传感器。",
        "windowRange": "确认窗口必须在 10 到 600 秒之间。",
        "badge": "{seconds}秒内出现第二个传感器"
      },
      "deleteZone": "删除区域",
      "sensorsInZone": "此区域中的传感器",
      "noSensorsDiscovered": "尚未发现传感器",
      "assignedSensors": "已分配的传感器",
      "sensorCount": "{{count}}个传感器",
      "unassignedDescription": "{{count}}个传感器不在任何区域中",
      "builtin": {
        "entrance": "入口",
        "perimeter": "周界",
        "interior": "室内",
        "unassigned": "未分配"
      },
      "summary": {
        "zones": "区域",
        "empty": "空区域",
        "assigned": "已分配的传感器",
        "unassigned": "未分配的传感器",
        "label": "区域配置摘要"
      },
      "instant": "立即",
      "modeImpact": "模式影响",
      "entryDelay": "进入延迟",
      "deleteDialog": {
        "title": "删除区域",
        "confirm": "删除区域",
        "delays": "自定义延迟引用",
        "sensors": "没有其他区域的传感器将变为未分配",
        "modes": "已启用的模式使用此区域",
        "question": "删除{{zone}}？继续之前请先查看影响。",
        "result": "传感器本身会保留。只有当传感器没有任何其他普通区域成员关系时，才会变为未分配。警报模式和时间设置不会有其他更改。"
      },
      "reviewModes": "检查模式",
      "customDelay": "自定义{{seconds}}秒",
      "zoneIdentity": "区域标识",
      "manageSensors": "管理传感器",
      "assignSensors": "分配传感器",
      "modeCount": "{{count}}种活动模式",
      "notUsedByModesShort": "未被模式使用",
      "noSensors": "未分配传感器",
      "expand": "展开区域详情",
      "entryDelayCount": "{{count}}个带进入延迟",
      "collapse": "收起区域详情",
      "emptyState": {
        "title": "创建你的第一个防护区域",
        "body": "区域将传感器分组为布防模式可以保护的区域。现在添加一个区域，然后分配已发现的传感器。"
      },
      "unassignedEmpty": "所有已发现的传感器都已分配",
      "notUsedByModes": "没有任何已启用的布防模式使用此区域。",
      "unassignedHelp": "尚未分配的新传感器会显示在这里。",
      "emptyZoneHelp": "现在分配传感器，或让此区域为将来的设备保持就绪。",
      "modeImpactHelp": "区域成员变更会影响每个保护此区域的已启用模式。",
      "sensorPickerHelp": "选择此区域保护的传感器。一个传感器可以属于多个普通区域。",
      "subtitle": "将警报传感器整理成清晰的防护区域，并查看每个区域如何参与布防模式。",
      "membershipWarning": "更改成员会影响使用此区域的{{count}}种已启用模式。保存后请检查它们的防护。",
      "unassignedWarning": "这些传感器没有区域，因此在每种布防模式下都会计入。请为每个传感器选择一个区域。",
      "overlapReview": {
        "back": "返回",
        "memberships": "区域：{{zones}}",
        "confirm": "确认共享成员",
        "delayConflictTitle": "保存前请统一区域延迟",
        "title": "确认共享的传感器成员",
        "modes": "可能受影响的模式：{{modes}}",
        "delayConflict": "{{sensor}}在{{mode}}中的有效延迟存在冲突：{{zones}}。",
        "body": "这些传感器已属于另一个普通区域。保存前请检查共享防护。",
        "warning": "激活任何包含共享传感器的区域，都会保护该物理传感器。同一事件只会评估一次。"
      },
      "alsoBelongsTo": "同时属于{{zones}}",
      "sensorCount_one": "{{count}}个传感器",
      "unassignedDescription_one": "{{count}}个传感器不在任何区域中",
      "modeCount_one": "{{count}}种活动模式",
      "chooseZone": "选择区域",
      "elsewhere": {
        "updated": "此区域刚刚在别处被更改。这些更改现在也显示在这里。",
        "conflict": "以下内容也在别处被更改：{{changes}}。保存后将保留您的版本。",
        "deleted": "此区域已在别处被删除。请关闭此窗口以继续。"
      },
      "alertOnlyMember": "目前仅提醒：它会发送通知，但不会触发警报。勾选后会移到此区域。",
      "zoneNameTaken": "已存在名为“{{name}}”的区域。请选择其他名称。"
    },
    "sensorTypes": {
      "door": "门",
      "contact": "触点",
      "window": "窗",
      "pir": "移动（PIR）",
      "motion": "移动",
      "rf": "RF 信号",
      "remote": "遥控器／按钮",
      "vibration": "振动",
      "smoke": "烟雾",
      "co": "一氧化碳",
      "water": "水",
      "unknown": "未知",
      "camera": "摄像头",
      "garage_door": "车库门",
      "garage": "车库门",
      "opening": "开口",
      "laser": "激光束",
      "glass_break": "玻璃破碎",
      "tamper": "防拆",
      "gas": "燃气",
      "moisture": "漏水",
      "leak": "漏水",
      "occupancy": "有人",
      "presence": "存在",
      "heat": "热",
      "sound": "声音",
      "safety": "安全"
    },
    "sensors": {
      "title": "传感器",
      "managed": "受管传感器",
      "unmanaged": "未托管传感器",
      "integratedRfBridge": "集成 RF Bridge 传感器",
      "externalRfBridge": "外部 RF Bridge 兼容传感器",
      "external": "外部传感器",
      "custom": "自定义传感器",
      "externalEventNormalization": "外部事件规范化",
      "addSensor": "添加传感器",
      "promoteToManaged": "提升为受管",
      "resetStats": "重置统计",
      "clearHistory": "清除历史",
      "inject": "注入",
      "reportStatistics": "报告统计",
      "noCustomSensors": "尚无自定义传感器——请在下方添加，或在提升后显示在此处。",
      "unmanagedDescription": "有{{count}}个有活动历史但没有受管记录",
      "unmanagedHelp": "有活动历史但没有受管记录",
      "unmanagedBadge": "未托管",
      "lastSeen": "最后一次出现",
      "origins": {
        "integratedRfBridge": "RF Bridge 内部",
        "externalRfBridge": "RF Bridge 外部兼容",
        "external": "外部"
      },
      "fields": {
        "sensorId": "传感器 ID",
        "sensorIdHelp": "仅限小写字母、数字和下划线",
        "sensorName": "传感器名称",
        "displayName": "显示名称",
        "stateOverride": "状态覆盖（可选）",
        "stateOverrideHelp": "例如“open”——留空则自动检测",
        "alarmStateOverride": "警报状态覆盖（可选）",
        "alarmStateOverrideHelp": "留空则使用当前警报状态",
        "removeFromZones": "从区域中移除",
        "removeFromZonesHelp": "将此传感器从任何已配置的警报区域中移除。",
        "removeFromHeatmap": "从热力图中移除",
        "removeFromHeatmapHelp": "在保留常规活动历史的同时，在热力图中隐藏此传感器。",
        "clearHistoryHelp": "永久删除此传感器的活动历史和热力图／统计数据。",
        "eventType": "事件类型",
        "maps": "映射",
        "label": "标签",
        "haEventType": "HA 事件类型",
        "mqttPerSensorTopic": "按传感器的状态主题",
        "mqttGenericSensorEvent": "通用 MQTT sensor_event 主题",
        "mqttGenericSensorEventHelp": "此传感器通过共享的 MQTT sensor_event 主题监听。负载必须包含此传感器 ID。",
        "activeOpenPayloads": "活动／打开负载",
        "inactiveClosedPayloads": "不活动／关闭负载",
        "binarySensorEntityHelp": "此版本中，只有 binary_sensor 实体支持作为警报输入。",
        "sensorType": "传感器类型"
      },
      "bindings": {
        "entityBindings": "实体绑定",
        "noBindings": "无绑定——传感器仅接收 RF 事件",
        "addBinding": "添加绑定",
        "addEntityBinding": "添加实体绑定",
        "entityBinding": "实体绑定",
        "rfBridgeEvent": "RF Bridge 事件",
        "manualOnly": "仅手动",
        "entityId": "实体 ID",
        "activeStates": "活动状态（以逗号分隔）",
        "activeStatesHelp": "默认：“on”",
        "kinds": {
          "ha_entity_state": "实体绑定",
          "rf_bridge_event": "RF Bridge 事件",
          "manual": "仅手动",
          "mqtt_state": "MQTT 状态主题",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT 状态主题",
        "enableBinding": "启用绑定",
        "mqttHelp": "MQTT 绑定会将现有 MQTT 设备消息转换为 Home Alarm 传感器事件。",
        "topic": "主题",
        "topicHelp": "v1.1 不支持通配符。",
        "payloadFormatText": "文本负载",
        "payloadFormatJson": "JSON 负载",
        "qos": "QoS",
        "ignoreRetained": "忽略保留消息",
        "ignoreRetainedHelp": "推荐。保留的 MQTT 消息通常不应触发警报。",
        "retainedCanTriggerAlarm": "保留消息可以触发警报",
        "retainedCanTriggerAlarmHelp": "仅当你了解重放保留状态的风险时才启用。",
        "openPayloads": "打开负载",
        "closedPayloads": "关闭负载",
        "activePayloads": "活动负载",
        "inactivePayloads": "不活动负载",
        "wetPayloads": "潮湿负载",
        "dryPayloads": "干燥负载",
        "detectedPayloads": "检测到负载",
        "clearPayloads": "正常负载",
        "jsonSensorIdPath": "JSON 传感器 ID 路径",
        "jsonSensorIdPathHelp": "用于共享主题的点路径，例如 payload.id",
        "jsonStatePath": "JSON 状态路径",
        "jsonStatePathHelp": "JSON 模式下必填，例如 state 或 payload.state",
        "jsonEventPath": "JSON 事件路径",
        "jsonEventPathHelp": "可选。存在时会覆盖推导出的事件。",
        "jsonNamePath": "JSON 名称路径",
        "jsonNamePathHelp": "可选的显示名称覆盖，仅用于历史／日志。",
        "matchSensorId": "匹配传感器 ID",
        "matchSensorIdHelp": "建议用于共享 JSON 主题，使一个主题可以供多个受管传感器使用。",
        "retainedWarning": "除非你明确希望重放的保留状态进入警报管道，否则不要允许保留消息触发警报。",
        "validation": {
          "entityIdRequired": "实体 ID 为必填项",
          "topicRequired": "主题为必填项",
          "wildcardsNotSupported": "此处暂不支持 MQTT 通配符",
          "invalidQos": "QoS 必须为 0、1 或 2",
          "payloadMappingRequired": "文本模式下请至少添加一个负载映射",
          "jsonStatePathRequired": "JSON 状态路径为必填项",
          "payloadMappingOverlap": "同一个规范化值不能同时表示活动和不活动：{{values}}",
          "invalidNumber": "请输入 0 到{{max}}之间的整数。"
        },
        "editBinding": "编辑绑定",
        "normalization": "负载规范化",
        "trimWhitespace": "去除首尾空白",
        "trimWhitespaceHelp": "匹配前移除空格、制表符和换行符。",
        "normalizeLineEndings": "规范化换行符",
        "normalizeLineEndingsHelp": "一致地处理 Windows 和 Unix 换行符。",
        "caseSensitive": "区分大小写匹配",
        "caseSensitiveHelp": "启用后，ON 和 on 是不同的负载。",
        "stripSurroundingQuotes": "去除匹配的首尾引号",
        "stripSurroundingQuotesHelp": "适用于包含字面引号字符的设备的高级兼容选项。",
        "unknownPayloadPolicy": "未知负载行为",
        "rejectKeepState": "拒绝并保持当前传感器状态",
        "removeKeepsSensor": "移除绑定会保留受管传感器并保留其传感器 ID。使用“删除传感器”可移除传感器并释放其 ID。",
        "autoClearSeconds": "清除时间（秒）",
        "burstAndHealth": "重复与监督",
        "retriggerSeconds": "重复窗口（秒）",
        "supervisionHours": "超过多少小时未上报则报告缺失",
        "presetHealth": "引导设置也会设置：{{fields}}。",
        "supervisionHoursHelp": "当这么长时间没有任何消息到达时，将传感器标记为静默并发出通知。0 或留空则关闭。",
        "autoClearSecondsHelp": "适用于仅在被触发时才上报的传感器：经过此时间后返回正常。如果传感器自己上报正常值，则忽略此项。",
        "retriggerSecondsHelp": "在此窗口内重复的同一活动消息只算一次事件。适用于多次发送其代码的 RF 传感器。",
        "entityMissing": "Home Assistant 中没有名为 {{entity}} 的实体。请检查拼写。在该实体存在之前，此传感器不会提供任何保护。"
      },
      "dialogs": {
        "injectEvent": "注入事件",
        "injectHelp": "手动向警报管道发送一个传感器事件，就像传感器被触发一样。",
        "resetStatsHelp": "这将把{{name}}的分析数据清零。活动历史保持完整，仍可浏览。",
        "clearHistoryWarning": "这将永久删除此传感器在所有日期的全部活动日志条目。此操作无法撤销。统计数据也会被清零。",
        "clearHistoryCannotUndo": "这将永久删除此传感器在所有日期的全部活动日志条目。此操作无法撤销。",
        "typeSensorNameToConfirm": "输入传感器名称以确认",
        "deleteSensor": "删除传感器",
        "deleteWarning": "移除{{name}}的受管记录。除非你在下方明确清除，否则活动历史会保留。"
      },
      "actions": {
        "injecting": "正在注入…",
        "clearAllHistory": "清除所有历史",
        "addMqttSensor": "添加 MQTT 传感器",
        "addCustomSensor": "添加自定义传感器",
        "addHaEntitySensor": "添加 HA 实体传感器",
        "addFromDevices": "从设备添加",
        "openRfBridge": "打开 RF Bridge",
        "promoteToMqtt": "提升为 MQTT",
        "promoteToCustom": "提升为自定义",
        "promoteToHaEntity": "提升为 HA 实体",
        "configureMqttBinding": "配置 MQTT 绑定",
        "configureEntityBinding": "配置实体绑定",
        "injectAccepted": "传感器事件已接受处理。"
      },
      "validation": {
        "sensorIdRequired": "传感器 ID 为必填项",
        "sensorIdFormat": "ID 必须是小写字母、数字或下划线",
        "sensorNameRequired": "传感器名称为必填项",
        "sensorIdExists": "已存在使用此 ID 的传感器",
        "injectFailed": "注入失败",
        "nameDoesNotMatch": "名称不匹配——请准确输入传感器名称以确认",
        "nameDoesNotMatchClearHistory": "名称不匹配——请准确输入传感器名称以清除历史",
        "labelRequired": "标签为必填项",
        "eventTypeRequired": "事件类型为必填项",
        "sensorIdMappingRequired": "必须提供 sensor_id 字段映射——系统需要识别传感器",
        "binarySensorRequired": "警报输入请使用 binary_sensor 实体"
      },
      "externalEventHelp": "通过定义哪些传入事件字段对应 sensor_id、名称、类型和状态，将自定义 HA 事件类型映射到警报管道。未映射的字段使用安全的后备值。",
      "noExternalEventSources": "尚未配置外部事件源。",
      "externalSources": {
        "notes": {
          "sensorId": "用于识别传感器",
          "sensorName": "留空则使用传感器 ID",
          "state": "例如 motion 或 open；可以留空",
          "time": "留空则使用当前时间",
          "unused": "随事件一起保存，但警报系统不使用"
        },
        "add": "添加外部事件源",
        "edit": "编辑外部事件源"
      },
      "sections": {
        "integratedRfBridge": "集成 RF Bridge 传感器",
        "integratedRfBridgeDesc": "由集成 RF Bridge 配对和导入流程拥有的传感器。",
        "mqtt": "MQTT 传感器",
        "mqttDesc": "由 MQTT 通用 sensor_event 负载或按传感器的 MQTT 状态主题绑定驱动的传感器。",
        "haEntity": "HA 实体传感器",
        "haEntityDesc": "绑定为警报输入的 Home Assistant binary_sensor 实体。",
        "custom": "自定义传感器",
        "customDesc": "不属于专用来源管理器的手动、占位、测试或外部集成传感器。",
        "unmanaged": "未托管传感器",
        "unmanagedDesc": "有活动历史但没有受管记录的传感器。",
        "externalNormalization": "外部事件规范化",
        "externalNormalizationDesc": "通过定义哪些传入事件字段对应传感器 ID、名称、类型、状态和事件，将自定义 Home Assistant 事件类型映射到警报管道。"
      },
      "empty": {
        "noRfBridgeSensors": "没有集成 RF Bridge 传感器。请从 RF Bridge 选项卡配对或导入传感器。",
        "noMqttSensors": "尚无 MQTT 传感器。",
        "noHaEntitySensors": "没有 HA 实体传感器。请从“设备”→“警报输入”添加。",
        "noCustomSensors": "尚无自定义传感器。"
      },
      "warnings": {
        "rfBridgeDisabled": "集成 RF Bridge 已停用。现有 RF 传感器仍可用于历史、区域和设置，但实时 RF 接收已停用。",
        "mqttDisabled": "MQTT 桥接已停用。现有 MQTT 传感器会被保存，但不会收到 MQTT 更新。"
      },
      "details": {
        "genericMqttSensorEvent": "通用 MQTT sensor_event 来源",
        "entity": "实体",
        "rfBridgeBinding": "RF Bridge 绑定",
        "sourceHint": "来源",
        "format": "格式"
      },
      "badges": {
        "haEntityExposed": "已向 HA 公开实体",
        "internalOnly": "仅内部"
      },
      "delete": {
        "title": "删除传感器",
        "description": "永久删除{{name}}（{{id}}）及其所有活动绑定。",
        "dependencies": "受影响的活动配置",
        "bindingsRemoved": "将移除{{count}}个绑定。",
        "membershipsRemoved": "将移除{{count}}个区域或模式成员关系。",
        "rulesDisabled": "将停用{{count}}条传感器提醒或配方规则。",
        "historyPreserved": "历史活动和分析数据仍可读取。",
        "releaseId": "传感器 ID {{id}}将立即可供重复使用。",
        "confirm": "删除传感器",
        "success": "已删除{{name}}。ID {{id}}现已可用。",
        "failed": "无法删除该传感器。",
        "instanceMismatch": "此传感器在对话框打开后发生了变化。删除前请先刷新。",
        "idNowAvailable": "ID {{id}}现已可用。"
      },
      "help": {
        "openAria": "打开传感器帮助",
        "links": {
          "custom": "自定义传感器的运作方式",
          "ha": "Home Assistant 实体传感器的运作方式",
          "rf": "RF 传感器所有权的运作方式",
          "mqtt": "MQTT 传感器绑定的运作方式",
          "unmanaged": "检查未托管的活动来源",
          "externalEvents": "外部事件规范化的运作方式"
        },
        "panelDescription": "管理 RF、MQTT、Home Assistant 和自定义集成中的传感器标识、来源绑定、警报参与和诊断。"
      },
      "modern": {
        "filters": {
          "all": "全部",
          "custom": "自定义",
          "unmanaged": "未托管",
          "event_mappings": "事件映射",
          "source": "按来源筛选",
          "status": "按状态筛选",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "摄像头"
        },
        "details": {
          "zone": "区域",
          "origin": "来源",
          "policy": "策略",
          "bindings": "绑定",
          "currentState": "当前状态",
          "bindingHealth": "绑定健康状况",
          "activeModes": "在以下模式中活动",
          "sourceBinding": "来源和绑定",
          "participation": "警报参与",
          "zoneModes": "区域和模式影响",
          "identity": "标识和参与",
          "normalPolicy": "正常警报参与"
        },
        "title": "传感器",
        "summary": {
          "enabled": "已启用",
          "disabled": "已停用",
          "unassigned": "未分配",
          "alertOnly": "仅提醒",
          "label": "传感器摘要",
          "attention": "需要关注",
          "total": "受管传感器"
        },
        "status": {
          "enabled": "已启用",
          "disabled": "已停用",
          "alert_only": "仅提醒",
          "unassigned": "未分配",
          "all": "全部状态",
          "needs_attention": "需要关注"
        },
        "actions": {
          "configure": "配置",
          "openRf": "打开 RF Bridge",
          "openMqtt": "打开 MQTT 管理器",
          "openZones": "打开区域",
          "openModes": "打开模式",
          "addMapping": "添加映射",
          "openAlerts": "打开传感器提醒",
          "more": "更多传感器操作",
          "expand": "展开传感器详情",
          "collapse": "收起传感器详情",
          "splitCameraChannel": "拆分传感器",
          "channelSplit": "检测已移至其自己的传感器。请在“区域”中分配其区域。"
        },
        "addSensor": "添加传感器",
        "badges": {
          "alertOnly": "仅提醒",
          "unassigned": "未分配"
        },
        "groups": {
          "count": "{{count}}项",
          "mqtt": {
            "title": "MQTT 传感器",
            "description": "由通用 MQTT 事件或状态主题绑定驱动的传感器。"
          },
          "custom": {
            "title": "自定义传感器",
            "description": "由 RUBISE 直接管理的手动和外部集成传感器。"
          },
          "unmanaged": {
            "title": "未托管传感器",
            "description": "尚无受管传感器标识的活动记录。"
          },
          "attention": "{{count}}项需要关注",
          "ha_entity": {
            "title": "Home Assistant 实体传感器",
            "description": "绑定为警报输入的 Home Assistant 实体。"
          },
          "integrated_rf_bridge": {
            "title": "集成 RF Bridge 传感器",
            "description": "集成 RF Bridge 拥有的已配对传感器。"
          },
          "event_mappings": {
            "title": "外部事件规范化",
            "description": "将自定义 Home Assistant 事件转换为规范化传感器活动的映射。"
          },
          "camera": {
            "title": "摄像头传感器",
            "description": "通过中央传感器管道管理的摄像头检测。"
          },
          "count_one": "{{count}}项"
        },
        "addFromHa": "从 Home Assistant 添加",
        "pairRf": "配对 RF 传感器",
        "search": "搜索传感器",
        "addMqtt": "添加 MQTT 传感器",
        "health": {
          "healthy": "绑定正常",
          "available": "实体可用",
          "sourceUnavailable": "来源不可用",
          "manual": "无自动绑定",
          "missingBinding": "缺少必需的绑定",
          "deviceIssue": "设备需要关注"
        },
        "addCustom": "添加自定义传感器",
        "lastActivity": "最近活动：{{value}}",
        "empty": {
          "noMatchesTitle": "没有匹配的传感器",
          "noMappings": "没有与当前筛选条件匹配的外部事件映射。",
          "noUnmanaged": "没有与当前筛选条件匹配的未托管活动记录。",
          "noMatches": "请更改搜索或筛选条件，或为此来源添加传感器。"
        },
        "subtitle": "管理传感器标识、来源绑定、警报参与、区域、活动和诊断。"
      },
      "guidedTest": {
        "setup": {
          "zones": "区域",
          "sensors": "传感器",
          "phases": "测试阶段",
          "name": "会话名称",
          "duration": "会话时长",
          "namePlaceholder": "安装测试",
          "noMode": "无参考模式",
          "session": "测试会话设置",
          "mode": "参考布防模式",
          "acknowledge": "我了解这是影子测试，实际警报保持撤防。",
          "readers": "凭据读卡器",
          "notificationTarget": "通知目标",
          "credentials": "凭据和读卡器",
          "actionTargets": "操作和警笛目标",
          "outputs": "通知和输出",
          "credentialsHelp": "选择在影子会话期间可能出示的真实凭据和读卡器。",
          "outputsHelp": "选择可选的通知和输出目标。通知使用常规投递流程。所选输出仅在明确确认并通过管理员 PIN 授权后才会运行。",
          "sessionType": "会话类型",
          "presets": "快速测试预设"
        },
        "metrics": {
          "passed": "已通过",
          "attention": "需要关注",
          "total": "已选择",
          "progress": "进度",
          "credentials": "已观察到的凭据"
        },
        "actions": {
          "pause": "暂停",
          "resume": "继续",
          "start": "开始测试",
          "finish": "完成测试",
          "sessions": "测试会话",
          "run": "运行引导测试",
          "inaccessible": "标记为无法访问",
          "needsReview": "需要检查",
          "skip": "跳过",
          "retest": "重新测试",
          "sendNotification": "发送测试通知",
          "testOutput": "运行有针对性的测试",
          "adminPin": "管理员 PIN",
          "liveTitle": "有针对性的实时输出测试",
          "rehearseDelays": "运行影子延迟演练",
          "none": "此会话未选择任何操作或警笛目标。",
          "confirmOutput": "对{target}运行有针对性的实时测试？所选设备可能会切换、发声或移动。警报状态不会改变。",
          "liveWarning": "此可选测试可能会激活所选设备。它需要明确确认和管理员 PIN。它绝不会让 RUBISE 布防或撤防。"
        },
        "tabs": {
          "reports": "报告",
          "session": "测试会话"
        },
        "phases": {
          "delays": "延迟检查",
          "review": "最终检查",
          "credentials": "凭据测试",
          "walk_test": "传感器走测",
          "notifications": "通知检查",
          "actions": "操作和输出检查"
        },
        "events": "已观察到的事件",
        "title": "警报引导测试",
        "session": {
          "expires": "会话于{{value}}到期"
        },
        "phaseResult": {
          "reviewed": "已在影子模式下检查；可能仍需受控的实时确认。",
          "inaccessible": "在此会话期间无法安全到达。"
        },
        "waiting": "正在等待物理传感器活动…",
        "reports": {
          "empty": "暂无引导测试报告。",
          "json": "下载 JSON",
          "csv": "下载 CSV"
        },
        "shadow": {
          "title": "影子测试：实际警报保持撤防",
          "body": "会观察所选物理传感器和凭据事件，但不会启动进入延迟、不会触发警报、不会运行配方，也不会控制硬件。"
        },
        "notReady": "在就绪检查通过之前，无法开始测试。",
        "errors": {
          "acknowledge": "开始前请确认影子测试的安全限制。",
          "popupBlocked": "浏览器阻止了打印窗口。请允许 Home Assistant 弹出窗口，然后重试。"
        },
        "phaseHelp": {
          "review": "在完成报告之前，确认结果、限制和后续工作。",
          "delays": "检查所选模式的进入和离开时间，而不启动实时倒计时。",
          "actions": "检查警笛、继电器、MQTT、ESPHome 和配方输出。此影子会话不会激活它们。",
          "notifications": "检查路由，并在需要验证投递时使用现有的受控通知测试。",
          "credentials": "通过常规读卡器出示已批准的凭据。扫描会被观察，但不会运行任何警报操作。",
          "walk_test": "激活每个所选物理传感器。触点必须打开再关闭；移动传感器只需激活一次。"
        },
        "subtitle": "在受控的影子会话中验证传感器、凭据、延迟、通知和输出。",
        "status": {
          "passed": "已通过",
          "needs_review": "需要检查",
          "skipped": "已跳过",
          "active": "进行中",
          "paused": "已暂停",
          "cancelled": "已取消",
          "expired": "已过期",
          "failed": "失败",
          "unavailable": "不可用",
          "denied": "已拒绝",
          "waiting": "等待中",
          "starting": "正在启动",
          "completed": "已完成",
          "recognized": "已识别",
          "in_progress": "进行中",
          "inaccessible": "无法访问",
          "idle": "未运行"
        },
        "event": {
          "pause": "测试已暂停",
          "start": "测试已开始",
          "resume": "测试已继续",
          "finish": "测试已完成",
          "cancel": "测试已取消",
          "skip": "传感器已跳过",
          "credential_observed": "已观察到凭据",
          "phase_result": "已记录阶段结果",
          "retest_sensor": "传感器重新测试已开始",
          "sensor_observed": "已观察到物理传感器",
          "needs_review": "传感器已标记为需要检查",
          "observation_ignored": "已忽略不安全的观察",
          "inaccessible": "传感器已标记为无法访问",
          "out_of_scope_sensor_observed": "已安全观察到范围外的传感器"
        },
        "unknownReader": "未知读卡器",
        "confirm": {
          "finish": "完成此引导测试并生成报告？",
          "cancel": "取消此引导测试？已收集的观察结果将保留在其报告中。",
          "finishIncomplete": "所选传感器中还有{{count}}个未完成。完成测试并将它们记录为需要关注？"
        },
        "credentials": {
          "waiting": "在已配置的读卡器上出示一个真实凭据。识别结果会被记录，但不会运行任何警报操作。"
        },
        "presets": {
          "credentials": "凭据和读卡器",
          "full_installation": "完整安装",
          "sensors": "所有警报传感器",
          "notifications": "仅通知",
          "actions": "仅警笛和操作"
        },
        "sessionTypes": {
          "selected_sensors": "所选传感器",
          "selected_zones": "所选区域",
          "full_installation": "完整安装",
          "failed_items_retest": "重新测试失败项",
          "post_maintenance": "维护后检查"
        },
        "delays": {
          "exit": "离开延迟",
          "entry": "进入延迟",
          "trigger": "触发延迟",
          "mode": "参考模式",
          "noMode": "创建会话时选择一个参考模式，即可演练其时间配置。"
        },
        "readiness": {
          "warningTitle": "就绪警告",
          "session_already_active": "已有引导测试会话正在进行。",
          "alarm_not_disarmed": "开始引导测试前请先撤防。",
          "system_restore_active": "请等待系统还原操作完成。",
          "rf_pairing_active": "RF 配对正在进行，可能影响传感器观察结果。",
          "sos_incident_active": "测试前请先处理进行中的 SOS 或胁迫事件。",
          "alarm_transition_or_incident_active": "请等待当前的警报转换或事件结束。",
          "credential_enrollment_active": "凭据录入正在进行，可能影响凭据观察结果。"
        },
        "notifications": {
          "none": "此会话未选择任何通知目标。"
        }
      },
      "mqttHealth": {
        "turnOn": "开启",
        "online": "在线",
        "offline": "离线",
        "silent": "静默",
        "tamper": "防拆",
        "connection": "连接",
        "unknown": "未知",
        "batteryLabel": "电池",
        "refresh": "刷新",
        "signal": "信号",
        "lastMessage": "最后一条消息",
        "state": "状态：{{value}}",
        "title": "MQTT 设备",
        "recent": "最近的消息",
        "battery": "电量{{value}}%",
        "subscribed": "正在监听主题",
        "batteryLow": "低电量{{value}}%",
        "importZigbee2mqtt": "从 Zigbee2MQTT 导入",
        "notReported": "设备未上报",
        "listenFailed": "无法开始监听。",
        "listen": "监听下一条消息",
        "listening": "正在监听 2 分钟。现在请触发传感器。",
        "noRecent": "没有最近的消息。请使用“监听”，然后触发传感器。",
        "inputOff": "MQTT 传感器输入已关闭。开启之前，MQTT 传感器会被忽略。"
      }
    },
    "sensorAlerts": {
      "title": "传感器提醒",
      "rules": "规则",
      "addRule": "添加规则",
      "enable": "启用传感器提醒",
      "enableDescription": "在警报未触发的情况下，当单个传感器被触发时发送通知",
      "noRules": "尚未配置规则。请添加规则以接收来自单个传感器的提醒。",
      "addRuleDialog": "添加传感器提醒规则",
      "editRuleDialog": "编辑传感器提醒规则",
      "deleteRule": "删除规则",
      "monitoring": {
        "title": "Home Assistant 二进制传感器提醒",
        "description": "Home Assistant 二进制传感器提醒会在所选传感器检测到活动时通知你，即使警报处于撤防状态。它们不会触发警报，也不会改变警报状态。",
        "notAlarm": "Home Assistant 二进制传感器提醒独立于警报布防。它们会发送通知和事件，但不会触发警报。"
      },
      "tabs": {
        "rules": "规则",
        "active": "近期提醒",
        "settings": "设置"
      },
      "actions": {
        "addRule": "添加提醒规则",
        "addMonitoringAlert": "添加 Home Assistant 二进制传感器提醒",
        "addRuleShort": "添加规则",
        "test": "测试",
        "edit": "编辑",
        "delete": "删除",
        "acknowledge": "确认",
        "mute": "静音 1 小时",
        "muteUntilCleared": "静音直到恢复正常",
        "save": "保存",
        "cancel": "取消",
        "createAlert": "创建提醒",
        "selectSensors": "选择传感器",
        "selectZones": "选择区域",
        "selectTargets": "选择目标",
        "advancedSettings": "高级设置",
        "saveSelection": "保存所选项",
        "saveTargets": "保存目标",
        "saveAdvanced": "保存高级设置",
        "addSensorAlert": "添加提醒规则",
        "refreshHelp": "重新加载传感器提醒规则和近期提醒状态"
      },
      "dialog": {
        "addTitle": "添加传感器提醒",
        "editTitle": "编辑传感器提醒",
        "subtitle": "当所选传感器或区域变为活动时发送通知。这不会触发警报。",
        "selectSensorsTitle": "选择传感器",
        "selectTargetsTitle": "选择通知目标",
        "advancedTitle": "高级设置",
        "selectMonitoringSensorsTitle": "选择监控传感器"
      },
      "alertTypes": {
        "default": {
          "title": "默认——任何传感器活动",
          "description": "当所选传感器发生变化或变为活动时通知。"
        },
        "activity": {
          "title": "检测到活动",
          "description": "适用于移动、有人、振动、存在和声音传感器。"
        },
        "opened": {
          "title": "门／窗已打开",
          "description": "适用于门、窗、大门、车库门和邮箱传感器。"
        },
        "leftOpen": {
          "title": "一直开着",
          "description": "当门、窗、大门或车库门保持打开过久时通知。"
        },
        "safety": {
          "title": "检测到安全问题",
          "description": "适用于漏水、烟雾、CO、燃气、热和安全传感器。"
        },
        "deviceHealth": {
          "title": "设备需要关注",
          "description": "适用于电量低、防拆、故障、不可用或过期的传感器。"
        },
        "unavailable": {
          "title": "传感器不可用",
          "description": "当所选传感器持续不可用时通知。"
        },
        "silent": {
          "title": "传感器静默过久",
          "description": "当所选传感器过久没有上报时通知。"
        },
        "custom": {
          "title": "自定义二进制提醒",
          "description": "手动选择触发行为。"
        }
      },
      "steps": {
        "template": "选择模板"
      },
      "fields": {
        "ruleName": "规则名称",
        "sensors": "传感器",
        "targets": "目标",
        "zones": "区域",
        "eventTypes": "事件类型",
        "onlySpecificModes": "仅在特定模式下",
        "notifyGroups": "通知分组",
        "notifySpecificDevices": "通知特定设备",
        "cooldown": "冷却时间",
        "cooldownSeconds": "冷却时间（秒）",
        "ruleEnabled": "规则已启用",
        "sensor": "传感器",
        "trigger": "触发条件",
        "duration": "持续时间（秒）",
        "noActivityDuration": "无活动持续时间（秒）",
        "notificationGroups": "通知分组",
        "repeat": "重复通知",
        "repeatInterval": "重复间隔",
        "notifyOnClear": "恢复正常时通知",
        "title": "提醒名称",
        "message": "自定义消息",
        "messagePreview": "消息预览",
        "fireEvents": "触发 Home Assistant 事件",
        "defaultGroup": "默认通知分组",
        "showAcknowledged": "显示已确认的提醒",
        "severity": "严重程度",
        "category": "类别",
        "alertType": "提醒类型",
        "searchSensors": "搜索传感器…",
        "notify": "通知",
        "summary": "摘要",
        "advancedOptions": "高级选项",
        "notifyWhen": "通知时机",
        "waitBeforeNotifying": "通知前等待",
        "activeStates": "活动状态",
        "clearStates": "正常状态",
        "alarmStateCondition": "仅当警报处于",
        "groups": "分组",
        "mobileDevices": "移动设备",
        "customEventTargets": "自定义事件目标",
        "sendTo": "发送给",
        "off": "关",
        "source": "来源",
        "schedule": "计划",
        "searchZones": "搜索区域",
        "devices": "设备",
        "modeFilter": "模式筛选",
        "searchMonitoringSensors": "搜索监控传感器",
        "unknownBinaryClass": "未知二进制类别"
      },
      "types": {
        "specificSensors": "特定传感器",
        "zone": "区域"
      },
      "eventTypes": {
        "any": "任何事件",
        "motion": "移动",
        "contact": "触点（打开／关闭）",
        "signal": "信号丢失",
        "vibration": "振动",
        "smoke": "烟雾",
        "co": "CO",
        "water": "水",
        "activity": "活动"
      },
      "categories": {
        "activity": "活动",
        "safety": "安全",
        "maintenance": "维护",
        "perimeter": "周界",
        "deviceHealth": "设备健康",
        "custom": "自定义"
      },
      "severity": {
        "info": "信息",
        "warning": "警告",
        "critical": "严重",
        "emergency": "紧急"
      },
      "templates": {
        "activityDetected": {
          "title": "检测到活动",
          "description": "用于移动、有人、振动、声音或存在活动。"
        },
        "opened": {
          "title": "门／窗已打开",
          "description": "用于门、窗、开口和车库门。"
        },
        "leftOpen": {
          "title": "一直开着",
          "description": "当门、窗或开口保持活动状态一段时间时通知。"
        },
        "waterLeak": {
          "title": "漏水",
          "description": "针对漏水或潮湿传感器的严重提醒。"
        },
        "smokeFire": {
          "title": "烟雾／火情",
          "description": "针对烟雾或热传感器的紧急提醒。"
        },
        "coGas": {
          "title": "CO／燃气",
          "description": "针对一氧化碳或燃气传感器的紧急提醒。"
        },
        "tamperDetected": {
          "title": "检测到防拆",
          "description": "针对防拆或故障传感器的严重提醒。"
        },
        "batteryLow": {
          "title": "电量低",
          "description": "针对电池或故障传感器的维护提醒。"
        },
        "sensorUnavailable": {
          "title": "传感器不可用",
          "description": "当 Home Assistant 二进制传感器持续不可用时发出警告。"
        },
        "sensorSilent": {
          "title": "传感器静默过久",
          "description": "当受管传感器或二进制传感器过久没有上报时发出警告。"
        },
        "customBinary": {
          "title": "自定义 Home Assistant 二进制传感器提醒",
          "description": "为受管传感器或 binary_sensor 实体创建自定义提醒。"
        }
      },
      "triggers": {
        "becomesActive": "传感器变为活动",
        "staysActive": "传感器保持活动一段时间",
        "becomesInactive": "传感器变为不活动",
        "anyChange": "传感器状态改变",
        "unavailableFor": "传感器不可用",
        "noActivityFor": "传感器已有一段时间未上报"
      },
      "durations": {
        "immediately": "立即",
        "seconds30": "30 秒",
        "minute1": "1 分钟",
        "minutes5": "5 分钟",
        "minutes10": "10 分钟",
        "minutes30": "30 分钟",
        "hour1": "1 小时",
        "hours24": "24 小时",
        "custom": "自定义"
      },
      "summary": {
        "selectedSensor": "所选传感器",
        "selectedSensors": "所选传感器",
        "noSensorsSelected": "已选 0 个",
        "noTargetsSelected": "未选择目标",
        "oneSensor": "1 个传感器",
        "sensorCount": "{{count}}个传感器",
        "targetCount": "{{count}}个目标",
        "zoneCount": "{{count}}个区域",
        "default": "检测到活动时，{{sensor}}将通知{{targets}}。",
        "activity": "检测到活动时，{{sensor}}将通知{{targets}}。",
        "opened": "打开时，{{sensor}}将通知{{targets}}。",
        "leftOpen": "如果保持打开达{{duration}}，{{sensor}}将通知{{targets}}。",
        "safety": "检测到安全状况时，{{sensor}}将通知{{targets}}。",
        "deviceHealth": "当设备需要关注时，{{sensor}}将通知{{targets}}。",
        "unavailable": "如果持续不可用，{{sensor}}将通知{{targets}}。",
        "silent": "如果已有{{duration}}未上报，{{sensor}}将通知{{targets}}。",
        "custom": "{{sensor}}将按所选触发条件通知{{targets}}。",
        "binarySensorWithSeverity": "{{sensors}}个二进制传感器 → {{targets}}个目标 · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}}个受管传感器 → {{targets}}个目标 · {{severity}}",
        "zoneWithSeverity": "{{sensors}}个区域 → {{targets}}个目标 · {{severity}}",
        "sensorCount_one": "{{count}}个传感器",
        "targetCount_one": "{{count}}个目标",
        "zoneCount_one": "{{count}}个区域"
      },
      "conditions": {
        "always": "始终",
        "disarmedOnly": "仅在撤防时",
        "armedOnly": "仅在布防时",
        "selectedStates": "所选警报状态"
      },
      "discovery": {
        "recommended": "推荐的 Home Assistant 传感器",
        "rubiseManaged": "RUBISE 受管传感器",
        "sourceManaged": "RF Bridge／MQTT 传感器",
        "otherBinary": "其他 Home Assistant 二进制传感器",
        "usesDevicesDiscovery": "候选项发现沿用“设备”视图的数据模型。",
        "custom": "自定义",
        "recommendedManaged": "推荐的受管传感器",
        "recommendedBinary": "推荐的二进制传感器",
        "securityBinary": "安全二进制传感器",
        "deviceHealthBinary": "设备健康二进制传感器",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA 实体"
      },
      "help": {
        "numericThresholds": "对于温度、湿度、CO2 或其他数值阈值，请先创建 Home Assistant 阈值或模板 binary_sensor，然后在此添加。",
        "binaryOnly": "在此版本中，Home Assistant 实体目标仅限于 binary_sensor，但 Home Assistant 二进制传感器提醒也可以直接监视 RUBISE 受管传感器。",
        "canAlsoTriggerAlarm": "这只会添加通知。如果受管传感器也用于“区域”，它在布防时仍然可以触发警报。",
        "numericSensorsUnsupported": "Home Assistant 二进制传感器提醒暂不支持数值传感器。",
        "safetyBinarySensor": "安全传感器通常应使用严重或紧急的严重程度。",
        "severityBehavior": "严重程度控制所选目标使用的通知行为。",
        "notificationOnly": "传感器提醒只发送通知和事件。它们不会触发警报。",
        "rulesIntro": "当传感器或区域变为活动时，传感器提醒会通知所选目标。即使警报处于撤防状态，它们也能工作，并且绝不会触发警报。",
        "recentAlerts": "近期的传感器提醒触发记录显示在此处。你无需在此选项卡中手动添加提醒。"
      },
      "sourceTypes": {
        "sensorRule": "传感器规则",
        "zoneRule": "区域规则",
        "binaryRule": "二进制传感器规则",
        "managedSensors": "受管传感器",
        "zones": "区域",
        "homeAssistantBinarySensors": "Home Assistant 二进制传感器"
      },
      "schedule": {
        "always": "始终有效",
        "scheduled": "已计划",
        "disabled": "已停用",
        "from": "生效开始",
        "to": "生效结束",
        "timezone": "计划时间",
        "scheduledRange": "计划{{start}}-{{end}}",
        "overnightHelp": "支持跨夜时段。例如，22:00 至 06:00 从所选日期开始，持续到次日早晨。"
      },
      "zonePicker": {
        "title": "选择区域",
        "subtitle": "区域规则会自动覆盖当前分配给每个所选区域的传感器。",
        "sensorCount": "{{count}}个传感器",
        "emptyWarning": "此区域没有分配传感器。",
        "emptyBadge": "空区域",
        "sensorCount_one": "{{count}}个传感器"
      },
      "preview": {
        "willNotify": "将通知："
      },
      "empty": {
        "noSensors": "未发现传感器",
        "noRulesTitle": "尚无传感器提醒规则",
        "noRulesBody": "为移动、门、漏水、烟雾、电池、防拆或不可用的传感器创建提醒。即使警报处于撤防状态，传感器提醒也会发送通知。",
        "noRules": "尚未配置 Home Assistant 二进制传感器提醒规则。请添加规则，以便即使警报处于撤防状态，也能接收所选传感器的通知。",
        "noActiveAlerts": "没有近期的传感器提醒。",
        "noRecentAlertsTitle": "没有近期的传感器提醒。",
        "noRecentAlertsBody": "当传感器提醒规则触发时，它会连同规则、传感器、严重程度、目标和时间一起显示在此处。"
      },
      "status": {
        "active": "进行中",
        "critical": "严重",
        "acknowledged": "已确认"
      },
      "validation": {
        "ruleNameRequired": "规则名称为必填项",
        "selectSensor": "请至少选择一个传感器",
        "selectZone": "请至少选择一个区域",
        "selectEventType": "请至少选择一种事件类型",
        "selectTarget": "请至少选择一个通知目标",
        "invalidSchedule": "请修正计划时间范围。",
        "invalidCooldown": "请输入 0 到 86400 秒的冷却时间。"
      },
      "description": "即使警报处于撤防状态，也发送所选传感器的通知。",
      "saved": "传感器提醒已保存。",
      "alertSent": "测试提醒已发送。",
      "confirmDelete": "要删除此传感器提醒规则吗？",
      "sections": {
        "managed": "受管传感器",
        "binary": "Home Assistant 二进制传感器"
      },
      "sources": {
        "managed": "受管传感器",
        "managedShort": "受管",
        "binary": "Home Assistant 二进制传感器",
        "binaryShort": "HA 二进制",
        "zone": "区域",
        "zoneShort": "区域"
      },
      "cooldowns": {
        "none": "无冷却时间"
      },
      "alertOnly": {
        "label": "仅提醒模式",
        "badge": "仅提醒",
        "help": "将所选的受管传感器移到不触发的仅提醒区域。它们可以发送传感器提醒通知，但不会从该区域触发主警报。",
        "zoneName": "仅提醒传感器",
        "unassignWhenUnchecked": "取消勾选后，RUBISE 可以将所选的受管传感器从仅提醒区域中移除，并使其保持未分配状态。",
        "confirmTitle": "将传感器移到仅提醒？",
        "confirmMessage": "部分所选传感器已分配到警报区域。将它们移到仅提醒会把它们从这些区域中移除。",
        "confirmMove": "移到仅提醒",
        "secondaryHelp": "用于你想监控但不希望其成为警报触发源的传感器。"
      },
      "settings": {
        "description": "当新的传感器提醒规则未指定自己的目标、严重程度或冷却时间时，将使用这些默认值。计划会自动使用 Home Assistant 的时间。它们不影响主警报。",
        "defaultGroupHelp": "当新的传感器提醒规则未选择自己的通知目标时使用。",
        "defaultSeverity": "默认严重程度",
        "defaultSeverityHelp": "用于新建或未指定的传感器提醒规则。严重程度控制现有通知引擎如何送达提醒。",
        "defaultCooldown": "默认冷却时间",
        "defaultCooldownHelp": "同一规则和传感器必须等待多久才能再次通知。",
        "scheduleTimezoneHelp": "用于计划的传感器提醒时间窗口，包括 22:00 至 06:00 这样的跨夜时段。",
        "fireEventsHelp": "传感器提醒触发时，同时发出 rubise_home_alarm_sensor_alert 事件。这仅用于 Home Assistant 自动化和日志记录；不会触发警报。无论是否开启此项，关联到规则的警报响应都会运行。"
      },
      "sourceDescriptions": {
        "managed": "由警报系统管理的 RUBISE 传感器。最适合门、移动传感器、RF Bridge 传感器和其他已配置的警报传感器。",
        "zone": "监视分配给所选区域的所有受管传感器。之后添加到该区域的传感器会自动包含在内。",
        "binary": "来自 Home Assistant 的安全或存在传感器，例如烟雾、燃气、漏水、门、移动、振动或有人传感器。"
      },
      "selection": {
        "managedHelp": "选择要监视的一个或多个 RUBISE 受管传感器。",
        "zoneHelp": "选择一个或多个区域。该规则会监视当前分配给这些区域的传感器。",
        "zonesHelp": "选择一个或多个区域。该规则会监视当前分配给这些区域的传感器。",
        "binaryHelp": "选择要监视的一个或多个 Home Assistant 二进制传感器。",
        "missingSaved": "需要关注的已保存传感器",
        "missingSavedHelp": "此已保存的传感器已不在当前的候选目录中。取消勾选即可移除该引用。"
      },
      "scheduleDescriptions": {
        "always": "此规则可以随时发送通知。",
        "scheduled": "此规则只会在所选时间窗口内发送通知。",
        "disabled": "该规则已保存，但在重新启用之前不会发送通知。"
      },
      "errors": {
        "invalid_source": "请选择此规则应监视的内容。",
        "notification_target_required": "请选择一个通知目标。",
        "unknown_notification_groups": "所选的某个通知分组已不存在。",
        "unknown_notification_devices": "所选的某个通知设备已不存在。",
        "invalid_severity": "请选择有效的严重程度。",
        "invalid_sensor_alert_severity": "请选择有效的默认严重程度。",
        "invalid_schedule_mode": "请选择有效的计划模式。",
        "invalid_schedule_window": "请修正计划时间范围。",
        "scheduled_windows_required": "请添加计划时间窗口，或选择“始终有效”。",
        "invalid_schedule_time": "请使用有效的 HH:MM 计划时间。",
        "invalid_schedule_day": "请选择有效的计划日期。",
        "invalid_cooldown": "请输入 0 到 86400 秒的冷却时间。",
        "zones_required": "请至少选择一个区域。",
        "sensors_required": "请至少选择一个传感器。",
        "entities_required": "请至少选择一个 Home Assistant 二进制传感器。",
        "only_binary_sensor_supported": "此处只能使用 Home Assistant 的 binary_sensor 实体。",
        "unknown_managed_sensors": "所选的某个受管传感器已不存在。",
        "rule_not_found": "未找到此传感器提醒规则。",
        "duplicate_rule_id": "已存在使用此 ID 的传感器提醒规则。",
        "no_enabled_notification_targets": "当前没有已启用且就绪的所选通知目标。",
        "notification_delivery_failed": "无法将测试送达任何所选的通知目标。",
        "unknown_notification_users": "所选人员之一已不存在。"
      },
      "badges": {
        "info": "信息",
        "warning": "警告",
        "critical": "严重",
        "emergency": "紧急"
      },
      "recent": {
        "clear": "清除近期提醒",
        "clearConfirmTitle": "清除近期提醒？",
        "clearConfirmBody": "清除“近期提醒”信息流？这只会清除传感器提醒信息流。不会删除警报历史或提醒规则。",
        "clearSuccess": "近期提醒已清除。",
        "retentionTitle": "近期提醒信息流",
        "retentionDescription": "“近期提醒”是传感器提醒触发记录的轻量信息流。它有助于确认最近触发了哪条规则。",
        "retentionDays": "近期提醒保留时长",
        "retentionDaysHelp": "传感器提醒信息流条目的保留天数。允许范围：1 到 365。",
        "maxEntries": "近期提醒最大数量",
        "maxEntriesHelp": "传感器提醒信息流保留的最大条目数。允许范围：10 到 1000。",
        "notAlarmHistory": "此信息流不是警报历史或审计日志。",
        "invalidSettings": "请输入在允许范围内的近期提醒保留值。",
        "timeToday": "今天，{{time}}",
        "timeYesterday": "昨天，{{time}}",
        "timeDate": "{{date}}，{{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "已启用的规则",
          "user_disabled": "已被用户停用",
          "needs_attention": "需要关注／手动修复",
          "temporarily_suspended": "暂时挂起"
        },
        "badges": {
          "needsAttention": "需要关注",
          "suspended": "已挂起"
        },
        "openDevices": "打开设备",
        "unknownDevice": "已移除或已停用的目标",
        "blockedBy": "受通知设备依赖阻碍：{{devices}}",
        "descriptions": {
          "enabled": "这些规则预期会运行，且没有已移除设备依赖造成的阻碍。",
          "user_disabled": "这些规则已被管理员停用，且绝不会自动启用。",
          "needs_attention": "恢复已不再安全或不可能。启用规则之前，请先审核并保存有效的替代目标。",
          "temporarily_suspended": "这些规则已开启，但目前无法发送任何内容。每条规则都会说明它在等待什么。"
        },
        "noPhone": "不会通知任何人。请在“设备”中开启一部手机，或编辑规则并选择要通知的人。"
      },
      "alertSentCount": "测试提醒已被{{count}}个目标接受。",
      "testPartial": "测试提醒已被{{accepted}}个目标接受；{{failed}}个目标失败。",
      "testOutcomeUnknown": "通知请求在派发后超时，可能仍已送达。",
      "testNotSent": "测试未发送。此规则目前无法送达提醒。请检查该规则和传感器提醒是否已开启。",
      "testWouldNotFireNow": "测试已发送。由于此规则的计划或模式筛选，真实提醒此时不会触发。",
      "cameraChannels": "此提醒的检测通道",
      "deviceRules": {
        "help": "由受管设备（例如 ESPHome 警报面板）创建的规则。可在此处或设备上编辑它们。",
        "status": "状态",
        "empty": "尚无设备规则。创建自身提醒规则的受管设备会在此处列出。"
      },
      "reactions": {
        "runs": "运行：{{reactions}}"
      }
    },
    "devices": {
      "title": "设备",
      "mobileDevices": "移动设备",
      "manualAddedDevices": "手动添加的设备",
      "customEventTargets": "自定义事件目标",
      "alarmInputs": "警报输入 - 二进制传感器",
      "alarmInputsTab": "警报输入",
      "actionTargets": {
        "title": "警报操作",
        "description": "连接灯、开关、按钮、脚本、场景、警笛和其他可控制的实体，使配方能在警报状态改变时作出反应。",
        "sections": {
          "connected": "已连接的操作设备",
          "available": "可用的操作设备",
          "manual": "手动操作设备"
        },
        "actions": {
          "addAsActionDevice": "添加为操作设备",
          "useInRecipes": "在配方中使用",
          "addManualActionDevice": "添加手动操作设备"
        }
      },
      "rfBridgeBinarySensors": "RF Bridge 二进制传感器",
      "manualInput": "手动输入",
      "registeredTargets": "已注册的目标",
      "discoveredOutputEntities": "已发现的输出实体",
      "eventEntities": "事件实体",
      "managedDevices": "受管设备",
      "notes": {
        "mobileDevices": "Android 和 iPhone 目标是从 Home Assistant 的 mobile_app notify 服务中发现的。打开“设备”或“通知”都会刷新此列表。可用性仅供参考。",
        "manualNotify": "添加未被自动发现的 notify 服务。请使用 HA 中显示的服务名称，例如 notify.mobile_app_phone 或 mobile_app_phone。",
        "customEventTargets": "自定义事件目标可以在任何能选择手机目标的地方选择，但送达时会触发 Home Assistant 事件，而不是推送通知。",
        "rfBridgeBinarySensors": "这些传感器由 RF Bridge 管理并自动跟踪。使用“绑定为输入”可添加实体绑定，以获取实时状态变化。",
        "manualInput": "将任何 HA 实体添加为警报输入——适用于未被自动发现的实体、虚拟传感器或自定义集成。",
        "registeredTargets": "这些目标可用于警报操作和计划。可为未被自动发现的实体添加自定义目标。",
        "discoveredOutputs": "自动发现的灯、开关和其他可控制的实体。",
        "eventEntities": "事件实体会在按下按钮、门铃响起等物理动作时触发。它们的状态始终是时间戳；任何状态变化都表示发生了事件。请将它们添加为下方的传感器来源，以便将事件路由到警报管道。"
      },
      "empty": {
        "noMobileDevices": "尚未发现移动应用通知设备。",
        "noManualDevices": "尚未添加手动通知设备。",
        "noCustomEventTargets": "尚未添加自定义事件通知目标。",
        "noBinarySensors": "未找到兼容的二进制传感器。",
        "noRegisteredTargets": "尚无已注册的目标。请在下方注册实体，或添加自定义目标。",
        "noOutputEntities": "未找到输出实体。",
        "noEventEntities": "通过发现未找到事件实体。",
        "noConnectedEventSources": "尚未连接事件源。请从下方列表中添加一个。"
      },
      "actions": {
        "bindAsInput": "绑定为输入",
        "scanning": "正在扫描…",
        "refreshMobileDevices": "发现通知目标",
        "manualNotifyDevice": "手动 notify 设备",
        "customEventTarget": "自定义事件目标",
        "addAlarmInput": "添加警报输入",
        "customTarget": "自定义目标",
        "customEvent": "自定义事件",
        "registerAsTarget": "注册为目标",
        "addAsSensorSource": "添加为传感器来源",
        "addCustomEventEntity": "添加自定义事件实体"
      },
      "labels": {
        "customEvent": "自定义事件",
        "registered": "已注册",
        "sensorSourceActive": "传感器来源已激活"
      },
      "intro": {
        "title": "连接设备",
        "body": "将 Home Assistant 实体连接到 RUBISE Home Alarm。“设备”帮助你发现并添加实体；长期管理则在“传感器”、“配方”和“通知”中进行。"
      },
      "tabs": {
        "alarmSensors": "警报传感器",
        "alarmActions": "警报操作",
        "eventSources": "事件源",
        "notificationDevices": "通知设备",
        "lifecycle": "生命周期"
      },
      "alarmSensors": {
        "title": "警报传感器",
        "description": "连接 Home Assistant 二进制传感器，例如门、窗、移动传感器、烟雾传感器和漏水传感器，使它们可以触发警报。",
        "recommendedDescription": "推荐的外部 Home Assistant 二进制传感器通常是最适合添加为警报传感器的候选项。",
        "rubiseEntitiesDescription": "这些二进制传感器由 RUBISE Home Alarm 创建，以便在 Home Assistant 中可见。它们通常已通过各自的来源系统连接，无需再添加为警报传感器。",
        "sourceManagedDescription": "这些实体来自 RUBISE Home Alarm 已可通过“传感器”、MQTT 管理器或 RF Bridge 选项卡管理的 MQTT 或 RF Bridge 来源。默认在此处隐藏，以避免重复绑定。",
        "otherDescription": "其他二进制传感器可能仍然可用，但其设备类别不属于常见的警报传感器类型。添加之前请检查实体状态。",
        "manualDescription": "如果某个 Home Assistant binary_sensor 未被自动发现，可将其添加为警报输入。请完全按照 Home Assistant 中显示的内容使用实体 ID。",
        "sections": {
          "connected": "已连接的警报传感器",
          "recommended": "推荐的 Home Assistant 传感器",
          "rubiseEntities": "RUBISE Home Alarm 实体",
          "sourceManaged": "来源托管的二进制传感器",
          "mqttBinary": "MQTT 二进制传感器",
          "rfBridgeBinary": "RF Bridge 二进制传感器",
          "other": "其他二进制传感器",
          "manual": "手动警报传感器"
        },
        "empty": {
          "noConnected": "尚无已连接的 Home Assistant 警报传感器。",
          "noRecommended": "未找到推荐的外部二进制传感器。",
          "noOther": "未找到其他二进制传感器。"
        },
        "actions": {
          "addAsAlarmSensor": "添加为警报传感器",
          "manageInSensors": "在“传感器”中管理",
          "viewInSensors": "在“传感器”中查看",
          "alreadyRepresented": "已存在",
          "addManualAlarmSensor": "添加手动警报传感器",
          "manageInMqttManager": "在 MQTT 管理器中管理",
          "manageInRfBridge": "在 RF Bridge 中管理"
        },
        "typesHelp": "这些类型是什么意思？"
      },
      "eventSources": {
        "title": "事件源",
        "description": "连接 Home Assistant 事件实体，例如按钮、门铃、遥控器或一次性操作，使其事件可以转换为警报传感器活动。",
        "help": "事件源的行为不像普通的打开／关闭传感器。它们在事件发生时触发，然后回到等待下一个事件的状态。",
        "sections": {
          "connected": "已连接的事件源",
          "available": "可用的事件源",
          "manual": "手动事件源"
        },
        "actions": {
          "addEventSource": "添加事件源",
          "manageNormalization": "管理规范化",
          "addManualEventSource": "添加手动事件源"
        },
        "lastLabel": "最近",
        "typesLabel": "类型"
      },
      "notificationDevices": {
        "title": "通知设备",
        "description": "管理 Companion App、HTML5 浏览器推送、notify 实体、旧版服务和事件输出目标。",
        "help": "从 Home Assistant 发现通知目标，然后在 RUBISE 中审核并启用它们。对于无法被发现的集成，仍可使用手动服务和事件输出。",
        "sections": {
          "mobile": "已发现的通知目标",
          "manual": "手动通知服务",
          "customEvents": "自定义事件通知目标"
        },
        "actions": {
          "configureInNotifications": "在“通知”中配置",
          "addManualNotifyService": "添加手动 notify 服务",
          "addCustomEventTarget": "添加自定义事件目标",
          "removeFromRubise": "从 RUBISE 中移除",
          "restore": "恢复",
          "deletePermanently": "永久删除",
          "completeSetup": "完成设置",
          "manage": "管理",
          "editEventTarget": "编辑事件"
        },
        "lifecycle": {
          "removedTitle": "已移除的设备",
          "removedDescription": "被排除的目标会保留已保存状态，使发现功能无法重新添加它们。它们已停用，并与所有 RUBISE 路由分离。",
          "empty": "没有已移除的通知设备。",
          "removedAt": "移除时间：{{time}}",
          "stableId": "稳定 ID：{{id}}",
          "notAvailable": "不可用",
          "feedback": {
            "removed": "设备已从 RUBISE 中移除，并分离了{{count}}个实时引用。已保存安全路由以便恢复。",
            "restored": "设备已以停用状态恢复。已恢复{{restored}}条安全路由；仍有{{conflicts}}个冲突和{{manual}}个手动依赖项需要审核。",
            "purged": "设备配置已被永久删除。送达历史仍可使用。依赖它的已挂起规则现在需要手动修复。",
            "restoredStillOff": "设备已恢复，但仍处于关闭状态，因此尚未收到任何内容。准备好后请将其开启。",
            "turnOn": "开启"
          },
          "dialog": {
            "title": "要从 RUBISE 中移除通知设备吗？",
            "detach": "该目标将被停用，并与所有 RUBISE 通知路由分离。",
            "discovery": "发现功能会记住此排除，不会重新添加或启用此目标。",
            "homeAssistant": "不会删除底层的 Home Assistant 实体、设备、服务或 HTML5 浏览器注册。",
            "restore": "你以后可以恢复它，但它将以停用且无路由的状态返回。"
          },
          "purgeDialog": {
            "title": "要永久删除这个已移除的设备吗？",
            "warning": "这会永久删除 RUBISE 的设备配置、已保存的偏好设置以及设备专属的消息模板覆盖。此操作无法恢复。",
            "history": "现有的通知送达历史会保留。",
            "homeAssistant": "不会删除底层的 Home Assistant 实体、设备、服务或 HTML5 浏览器注册。",
            "suppression": "对于由 Home Assistant 发现的目标，RUBISE 只会保留一个隐藏的抑制标记，使发现功能无法重新创建该设备。"
          },
          "preview": {
            "automatic": "依赖项安全的路由更改",
            "manual": "需要手动重新批准或已被永久撤销的状态",
            "routeCount": "可以自动分离或恢复{{count}}个安全路由绑定。",
            "sensorAlerts": "{{count}}条传感器提醒规则可能会根据可用的已启用目标而挂起或恢复。",
            "conflicts": "有{{count}}条路由无法自动恢复，因为其所有者已被编辑或删除。",
            "conflicts_one": "有{{count}}条路由无法自动恢复，因为其所有者已被编辑或删除。"
          },
          "restoreDialog": {
            "title": "要将此通知设备恢复到 RUBISE 吗？",
            "manual": "受信任的免 PIN 权限、快速布防权限和已撤销的运行时操作绝不会被自动恢复。",
            "disabled": "设备将以停用状态返回。路由可能会被恢复，但在管理员启用该设备之前，不会恢复送达。"
          }
        },
        "html5": {
          "status": {
            "available": "可用",
            "entityMissing": "实体缺失",
            "disabled": "已停用",
            "unknown": "状态未知",
            "pendingReload": "正在重新加载",
            "subscriptionExpired": "订阅已过期",
            "registrationRemoved": "注册已移除",
            "replacementAvailable": "有可用的替代项",
            "temporarilyUnavailable": "暂时不可用"
          },
          "actions": {
            "sendTest": "发送测试",
            "repair": "修复",
            "recheck": "重新检查",
            "addTarget": "添加目标",
            "useReplacement": "使用替换项",
            "reload": "重新加载集成",
            "registrationReady": "我已注册此浏览器"
          },
          "repair": {
            "stepsTitle": "恢复步骤",
            "manualPath": "手动路径：{{path}}。",
            "chooseReplacement": "选择替换项",
            "title": "修复浏览器推送目标",
            "endpoint": "新发现的 HTML5 端点",
            "stepRegister": "允许通知，并重新注册 HTML5 浏览器推送。",
            "stepOpen": "在应该接收通知的浏览器中打开 Home Assistant。",
            "stepRecheck": "返回此处并选择“重新检查”。如果出现新的端点，请在下方替换已保存的端点。",
            "preserveReferences": "替换只会更改 Home Assistant 端点。稳定的 RUBISE 目标 ID 和所有现有引用都会保留。"
          },
          "candidates": {
            "available": "可添加",
            "title": "新的浏览器注册",
            "description": "这些 HTML5 端点在 Home Assistant 中可见，但尚未在 RUBISE 中配置。添加之前请查看浏览器名称；RUBISE 绝不会按名称猜测归属。"
          },
          "lastFailure": "最近一次发送失败：{{time}}",
          "feedback": {
            "rechecked": "运行状态已重新检查。",
            "reloaded": "HTML5 推送通知已重新加载，并已重新检查运行状态。",
            "reloadUnavailable": "自动重新加载不可用。请打开{{path}}，重新加载后再重新检查。",
            "testAccepted": "Home Assistant 已接受测试请求。这并不能证明浏览器已显示它。",
            "testConfirmed": "浏览器已确认收到测试通知。",
            "testUnconfirmed": "Home Assistant 的推送提供程序已接受测试，但 RUBISE 在 3 秒内未收到浏览器的确认。请检查浏览器和操作系统的通知权限、站点数据和 service worker，以及反向代理的 HTTPS 和 WebSocket 处理。",
            "registrationReady": "已记录浏览器注册。请重新加载 HTML5 推送通知，然后重新检查新的端点。",
            "replaced": "替换已保存。现有的分组、规则和模板仍引用同一个 RUBISE 目标。"
          },
          "reason": {
            "available": "Home Assistant 当前提供此浏览器推送目标。",
            "entityMissing": "已保存的 Home Assistant 通知实体当前未加载。",
            "registrationRemoved": "之前的浏览器注册已不在 Home Assistant 中。",
            "disabled": "此通知实体在 Home Assistant 的实体注册表中已被停用。",
            "unknown": "RUBISE 无法确定此目标当前的运行健康状况。",
            "pendingReload": "RUBISE 已请求 Home Assistant 重新加载 HTML5 推送通知，正在等待协调完成。",
            "temporarilyUnavailable": "已保存的目标暂时不可用。其配置和引用均已保留。",
            "replacementAvailable": "有一个新的未配置的浏览器注册可用。替换已保存的端点之前，请先查看它。",
            "subscriptionExpired": "浏览器订阅以已过期为由拒绝了一次发送。请重新注册浏览器推送，然后用新的端点替换此目标。"
          },
          "manualPath": "设置 > 设备与服务 > HTML5 推送通知"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "个人",
            "notification_only": "仅通知",
            "shared_alarm_interface": "警报面板"
          },
          "configured": "已配置",
          "notConfigured": "未配置",
          "summary": "{{profile}} · 安全操作：{{status}}",
          "configure": "在凭据管理中配置"
        },
        "setup": {
          "assignedUser": "已分配的 RUBISE 用户",
          "usageProfile": "设备使用配置文件",
          "pinFallback": "允许 RUBISE PIN 后备",
          "testSeverity": "测试严重程度",
          "sendTest": "发送测试",
          "browserPush": "浏览器推送",
          "unassigned": "未分配",
          "total": "目标总数",
          "delivery": "在此设备上接收 RUBISE 提醒",
          "companionDevices": "Companion App 设备",
          "testTitle": "测试通知目标",
          "otherServices": "其他通知服务",
          "companionSecurity": "个人 Companion 安全",
          "secureApproval": "允许安全设备批准",
          "title": "配置通知目标",
          "noBrowserPush": "尚未配置浏览器推送目标。",
          "deliveryHelp": "启用后，RUBISE 会向此设备发送警报和系统消息。关闭会暂停提醒，但不会删除其设置。",
          "securityHelp": "受保护操作的批准涉及安全敏感内容，会通过凭据管理立即保存，并经过管理员和配置锁定检查。",
          "effectiveMode": "有效模式",
          "addTarget": "添加目标",
          "transport": "传输",
          "useDeviceDefault": "使用设备默认值",
          "readiness": "设置就绪状态",
          "overrideApplied": "已应用音量覆盖",
          "receipt": "回执状态",
          "testConfirmed": "目标已确认收到测试通知。",
          "testAccepted": "Home Assistant 已接受测试。请检查目的地以确认是否已显示。",
          "testKind": "测试类型",
          "testActionable": "操作按钮",
          "testPlain": "普通通知",
          "testPlainHelp": "测试基本送达，不含操作按钮。",
          "testActionableHelp": "发送一个无害的“打开 RUBISE”按钮。它不会布防、撤防、确认或清除任何内容。",
          "testUnconfirmed": "Home Assistant 已完成发送请求，但 RUBISE 未收到设备确认。请检查 Companion App 通知注册、权限和推送诊断。",
          "essentials": "基本信息",
          "appRegistration": "应用注册",
          "appRegistrationHelp": "请选择你正在设置的手机上显示的待处理 RUBISE 应用注册。",
          "selectAppRegistration": "选择应用注册",
          "appRegistrationRequired": "请为此通知目标选择待处理的 RUBISE 应用注册。",
          "saveAndVerify": "保存并验证",
          "appTitle": "设置 RUBISE 应用",
          "savingAndVerifying": "正在保存并验证…",
          "advancedSecurity": "受保护操作策略",
          "readinessNotChecked": "请保存并验证以检查此设备。",
          "saveFailed": "无法保存 Companion App 设置。",
          "verifiedReady": "设置已保存，此设备已就绪。",
          "advanced": "高级通知和安全设置",
          "verifiedAttention": "设置已保存，但有一项或多项就绪检查需要关注。",
          "userRequired": "请为“个人”或“共享警报界面”配置文件选择一位已分配的 RUBISE 用户。",
          "deliveryReadinessHelp": "验证会检查送达情况以及所选使用配置文件的要求。",
          "readinessHelp": "必须通过每一项检查，此个人设备才能安全地批准受保护的警报操作。",
          "savedVerificationFailed": "设置已保存，但无法检查就绪状态。请检查连接，然后再次尝试验证。",
          "partialSave": "Companion 安全设置已保存，但通知设置未保存。已刷新保存的安全状态；请查看错误并再次保存。",
          "reviewStep": "审核",
          "previous": "返回",
          "next": "下一步",
          "identityStep": "身份",
          "alertsStep": "提醒和安全",
          "progressLabel": "设备设置进度",
          "staleConflict": "此设置在你编辑期间已在别处发生变化。你的草稿已保留。再次保存之前，请查看这些字段：{{fields}}"
        },
        "status": {
          "ready": "就绪",
          "setupRequired": "需要设置",
          "needsAttention": "需要关注"
        },
        "summary": {
          "user": "用户：{{user}}",
          "profile": "配置文件：{{profile}}",
          "delivery": "送达：{{status}}",
          "secureActions": "安全操作：{{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "应用注册",
          "description": "管理已连接到此 Home Assistant 实例的 RUBISE 应用安装。注册权限与通知目标的送达相互独立。",
          "status": {
            "pending": "等待设置",
            "active": "活动",
            "signed_out": "已登出",
            "disabled": "已停用",
            "revoked": "已撤销"
          },
          "select": "选择{{name}}",
          "reportedName": "上报的设备名称：{{name}}",
          "platformVersion": "{{platform}} · 应用{{version}}",
          "lastSeen": "最后在线：{{time}}",
          "stableId": "注册 ID：{{id}}",
          "assignedUser": "已分配用户：{{user}}",
          "linkedTarget": "通知目标：{{target}}",
          "notLinked": "未关联",
          "revokedAt": "撤销时间：{{time}}",
          "manageTarget": "管理目标",
          "rename": "重命名",
          "enable": "重新启用",
          "disable": "停用",
          "revoke": "撤销",
          "selected": "已选择{{count}}个待处理的注册",
          "revokeSelected": "撤销所选项",
          "empty": "尚无 RUBISE 应用注册连接。",
          "revokedTitle": "高级 · 注册历史",
          "revokedDescription": "已撤销的记录会从主设备列表中隐藏，并在配置的保留期之后自动清除。",
          "noRevoked": "没有已撤销的注册。",
          "feedback": {
            "set_alias": "注册名称已保存。",
            "disable": "已停用{{count}}个注册。",
            "enable": "已重新启用{{count}}个注册。",
            "revoke": "已撤销{{count}}个注册并取消其与 RUBISE 的关联。",
            "reject_takeover": "账户更改请求已被拒绝。",
            "approve_takeover": "账户更改已批准。设备必须重新完成设置。",
            "deny_role_request": "角色请求已被拒绝。现有的已批准角色保持不变。",
            "approve_targetless_panel": "警报面板已批准。通知送达仍未关联。",
            "disable_one": "已停用{{count}}个注册。",
            "enable_one": "已重新启用{{count}}个注册。",
            "revoke_one": "已撤销{{count}}个注册并取消其与 RUBISE 的关联。",
            "sos_button_on": "已为此手机开启 SOS 按钮。",
            "sos_button_off": "已为此手机关闭 SOS 按钮。"
          },
          "manageFailed": "无法保存应用注册更改。",
          "noTarget": "RUBISE 暂时无法为此应用注册创建设置目标。请保持应用连接，然后重试“完成设置”。",
          "renameTitle": "重命名应用注册",
          "selectTargetTitle": "选择通知目标",
          "revokeTitle": "要撤销{{count}}个应用注册吗？",
          "alias": "管理员别名",
          "aliasHelp": "此名称仅存储在 RUBISE 中，应用重新连接时不会被覆盖。留空则使用上报的设备名称。",
          "selectTargetHelp": "为{{name}}选择 Home Assistant 通知目标。",
          "notificationTarget": "通知目标",
          "revokeWarning": "撤销是终局操作。所选注册的 RUBISE 访问权限、已注册的密钥、分配以及待处理的安全批准都将被移除。",
          "haRegistrationRemains": "RUBISE 还会从 Home Assistant 中移除此手机的设备及其传感器。Home Assistant Companion 设备不受影响。",
          "confirmRevoke": "撤销注册",
          "ready": "就绪",
          "setupRequired": "需要设置",
          "offline": "离线",
          "needsAttention": "需要关注",
          "advancedDiagnostics": "高级诊断",
          "saveRetention": "保存保留设置",
          "haCleanup": "清理 Home Assistant 应用设备",
          "haCleanupHelp": "移除旧的或被替换的 RUBISE 应用登录在 Home Assistant 中遗留的设备和传感器。绝不会触及 Home Assistant Companion 设备。",
          "haCleanupConfirm": "要从 Home Assistant 中移除{count}个过期的 RUBISE 应用设备吗？{names}",
          "haCleanupNone": "Home Assistant 中没有过期的 RUBISE 应用设备。",
          "haCleanupDone": "已从 Home Assistant 中移除{count}个过期的 RUBISE 应用设备。",
          "signedOut": "已登出",
          "revocationReason": "原因：{{reason}}",
          "rejectTakeover": "拒绝请求",
          "historyPage": "第{{page}}页，共{{pages}}页",
          "notificationReady": "RUBISE 提醒已就绪",
          "registrationHistory": "注册历史",
          "notificationPaused": "RUBISE 提醒已暂停",
          "approveTakeover": "批准账户更改",
          "rejectTakeoverTitle": "拒绝此账户更改？",
          "lastTrustedActivity": "最后一次可信活动：{{time}}",
          "approveTakeoverTitle": "批准此账户更改？",
          "revokedRetention": "已撤销记录保留时间（天）",
          "inactiveExpiry": "闲置注册过期时间（天）",
          "rejectTakeoverWarning": "发出请求的账户不会获得任何权限。当前的注册和分配保持不变。",
          "retentionConfirm": "有{{count}}个注册的闲置时间已超过{{days}}天，将被立即撤销。要应用这个更短的过期时间吗？",
          "retentionHelp": "待处理、活动和已登出的设备在闲置 1–365 天后会被撤销。已停用的设备不受影响。已撤销的详细信息保留 7–365 天。",
          "approveTakeoverWarning": "之前的分配和每一个运行设备密钥都将被移除。新的 Home Assistant 账户必须先完成设置，才会获得任何 RUBISE 权限。",
          "orphanedTransport": "无法自动删除被替换的 Home Assistant 移动应用传输。它没有任何 RUBISE 权限；请在维护期间移除旧的 Home Assistant 设备条目。",
          "takeoverPending": "此设备已于{{time}}验证了来自另一位 Home Assistant 用户的重新连接。没有转移任何权限。请查看该账户，如果此变更并不在预期之内，请撤销此注册。",
          "denyRoleRequest": "拒绝角色请求",
          "effectiveRole": "已批准的角色：{{role}}",
          "approveWithoutNotifications": "批准但不启用通知",
          "roleRequestPending": "请求的角色：{{role}}。在设备设置中解决此请求之前，警报控制已暂停。",
          "denyRoleConfirm": "要拒绝对{{role}}的请求吗？当前已批准的角色和设备注册将被保留。",
          "disabled": "已停用",
          "manageRegistration": "管理注册",
          "sosButton": {
            "title": "SOS 按钮",
            "confirm": "此手机将显示一个 SOS 按钮。长按会发出紧急求助。无需 PIN。",
            "limit": "此版本仅适用于个人手机。",
            "hiddenUntilOn": "在开启 SOS 之前，按钮保持隐藏。"
          },
          "notifyNameConflict": "此 RUBISE 注册与同一部手机上的另一个应用（通常是 Home Assistant Companion）共用 Home Assistant 的 notify 名称{{service}}。使用该名称的自动化可能会送达错误的应用。如果不再安装 RUBISE 应用，请撤销此注册；或打开 RUBISE 应用，使其以自己的名称注册。",
          "replacedTargetOff": "这部手机曾接管了{{name}}的通知，而该设备目前仍未收到任何提醒。",
          "bringBackReplaced": "恢复{{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "设备处于活动状态",
            "help": "如果此设备已从 RUBISE 中移除，请恢复它。"
          },
          "target_available": {
            "label": "Home Assistant 可以连接到该应用",
            "help": "请打开应用，检查其 Home Assistant 通知注册和权限。"
          },
          "user_assigned": {
            "label": "已分配 RUBISE 用户",
            "help": "请选择拥有或使用此设备的人。"
          },
          "personal_profile": {
            "label": "已选择个人配置文件",
            "help": "安全设备批准需要个人配置文件。"
          },
          "target_enabled": {
            "label": "已启用 RUBISE 提醒",
            "help": "请开启此设备上的“接收 RUBISE 提醒”，然后再次保存。"
          },
          "secure_action_enabled": {
            "label": "已启用安全设备批准",
            "help": "请为受保护的警报操作启用安全设备批准。"
          },
          "capability_supported": {
            "label": "支持已验证的操作",
            "help": "请更新或重新注册 RUBISE 应用，使 Home Assistant 报告支持已验证的操作。"
          },
          "restore_reconciled": {
            "label": "已还原的安全状态已协调",
            "help": "还原备份之后，请查看并保存设备分配。"
          },
          "user_access": {
            "label": "已分配的用户当前拥有访问权限",
            "help": "请查看该用户的访问计划和权限。"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "门／大门",
          "description": "报告门、大门或类似触点传感器是打开还是关闭。通常在变为打开时触发警报。"
        },
        "window": {
          "label": "窗",
          "description": "报告窗户触点传感器是打开还是关闭。通常在变为打开时触发警报。"
        },
        "opening": {
          "label": "开口",
          "description": "报告门、窗、舱口或类似开口是打开还是关闭。"
        },
        "motion": {
          "label": "移动",
          "description": "报告移动。通常在移动变为活动时触发警报。"
        },
        "occupancy": {
          "label": "有人",
          "description": "报告存在或有人。通常在存在变为活动时触发警报。"
        },
        "vibration": {
          "label": "振动",
          "description": "报告受保护物体上的晃动、被动手脚、撞击或移动。"
        },
        "smoke": {
          "label": "烟雾",
          "description": "报告烟雾检测。通常用于安全提醒和紧急通知。"
        },
        "moisture": {
          "label": "潮湿／漏水",
          "description": "报告水或潮湿检测。通常用于安全提醒或自动化响应。"
        },
        "gas": {
          "label": "燃气",
          "description": "报告危险燃气检测。通常用于安全提醒和紧急通知。"
        },
        "carbonMonoxide": {
          "label": "一氧化碳",
          "description": "报告一氧化碳检测。通常用于安全提醒和紧急通知。"
        },
        "tamper": {
          "label": "防拆",
          "description": "报告传感器或设备可能已被打开、移动或被人动过手脚。"
        },
        "battery": {
          "label": "电池",
          "description": "报告电池电量低的状况。通常适用于维护通知，而不是作为入侵警报的触发源。"
        },
        "unknown": {
          "label": "未知",
          "description": "该实体未提供可识别的设备类别。你仍可手动添加，但请确认哪种状态应视为活动。"
        }
      },
      "actionDomains": {
        "light": {
          "label": "灯",
          "description": "可以打开／关闭，并可能支持亮度、颜色或效果。"
        },
        "switch": {
          "label": "开关",
          "description": "简单的开／关设备，例如警笛继电器、插座或电源开关。"
        },
        "button": {
          "label": "按钮",
          "description": "瞬时操作，例如重启、脉冲、测试或触发。按钮不会保持开或关。"
        },
        "script": {
          "label": "脚本",
          "description": "运行 Home Assistant 脚本。适用于复杂的警报响应。"
        },
        "scene": {
          "label": "场景",
          "description": "激活已保存的 Home Assistant 场景。"
        },
        "siren": {
          "label": "警笛",
          "description": "如果可用，控制警笛实体。适用于由警报触发的响应。"
        },
        "select": {
          "label": "选择",
          "description": "带有可选选项的高级可控实体。仅在你了解设备行为时使用。"
        },
        "number": {
          "label": "数字",
          "description": "带有数值的高级可控实体。仅在你了解设备行为时使用。"
        }
      },
      "badges": {
        "connected": "已连接",
        "available": "可用",
        "unavailable": "不可用",
        "unknown": "未知",
        "rubiseEntity": "RUBISE 实体",
        "sourceManaged": "来源托管",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "内置 RF Bridge",
        "externalRfBridge": "外置 RF Bridge",
        "autoDiscovered": "自动"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge 二进制传感器"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "由内置 RF Bridge 提供的二进制传感器。仅在启用 RF Bridge 二进制传感器公开时才会显示。"
      },
      "sourceManaged": {
        "title": "来源托管的二进制传感器",
        "description": "这些实体由 MQTT 或 RF Bridge 等 RUBISE Home Alarm 来源生成或管理。默认在此处隐藏，以避免重复绑定。",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "外置 RF Bridge",
          "haEntity": "HA 实体",
          "rubiseInternal": "RUBISE",
          "unknown": "未知"
        },
        "actions": {
          "manageMqtt": "在 MQTT 管理器中管理",
          "manageRfBridge": "在 RF Bridge 中管理",
          "manageSensors": "在“传感器”中管理",
          "internalSource": "内部来源",
          "unknownSource": "未知来源"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "要从 RUBISE 中永久删除这个已移除的实体吗？",
        "homeAssistantUnchanged": "不会删除底层的 Home Assistant 实体或设备。",
        "purgedFeedback": "已移除的实体已从 RUBISE 存储中永久删除。如果它仍存在于 Home Assistant 中，可能会被再次发现。",
        "excludeWarning": "要从 RUBISE 中移除此实体吗？它在 RUBISE 中的实时关联将被分离，并会保留在“已移除的设备”中以便恢复。",
        "purgeWarning": "这会删除已保存的排除项，且无法撤销。如果该实体仍存在于 Home Assistant 中，发现功能可能会将其作为新的候选项再次提供。",
        "excludedFeedback": "该实体已从 RUBISE 中移除。已分离{{count}}个实时关联。",
        "restoredFeedback": "该实体已恢复到发现列表。请先审核并重新启用，然后它才能触发警报路由。"
      },
      "lifecycle": {
        "sosUse": "使用此传感器的 SOS 触发源：{{count}}。传感器被移除期间，它们无法启动 SOS；清除传感器会一并删除它们。",
        "recoveryUnavailable": "此项目的已保存设置缺失，因此无法恢复。请选择“{{purge}}”，然后在“{{suppressed}}”下选择“{{forget}}”，再重新添加。",
        "views": {
          "active": "活动",
          "suppressed": "已抑制",
          "needs_attention": "需要关注",
          "excluded": "已排除"
        },
        "types": {
          "action_target": "警报操作",
          "notification_target": "通知目标",
          "alarm_sensor": "警报传感器",
          "event_source": "事件源",
          "credential_reader": "凭据读卡器"
        },
        "actions": {
          "enable": "启用",
          "disable": "停用",
          "restore": "恢复",
          "purge": "清除",
          "forget": "忘记",
          "exclude": "排除"
        },
        "selectResource": "选择{{name}}",
        "selected": "已选择{{count}}个",
        "viewsLabel": "生命周期视图",
        "title": "生命周期中心",
        "previewTitle": "审核生命周期更改",
        "empty": "没有符合此生命周期视图的资源。",
        "confirm": {
          "enable": "运行时使用将恢复。未更改的依赖项仅在每个必需的资源都处于活动且已启用状态时才恢复。",
          "disable": "运行时使用暂停，但已保存的依赖项仍保持关联。",
          "forget": "抑制墓碑记录将被永久删除。发现功能可能会再次提供此资源。",
          "restore": "该资源将以停用状态恢复。依赖它的规则在你点击“启用”之前保持挂起。未更改的安全关系现在即被恢复；安全权限仍需手动批准。",
          "purge": "配置和恢复数据将被永久移除。会保留一条最小的墓碑记录，使发现功能无法重新创建该资源。",
          "exclude": "该资源将被停用，脱离实时使用，并在发现中被抑制。安全的关系会被保留，以便经冲突检查后恢复。"
        },
        "previewDescription": "审核对{{count}}项资源执行的{{action}}。整批操作要么全部成功，要么不保存任何更改。",
        "description": "在一处管理通用的 RUBISE 资源。ESPHome 管理器和 RF Bridge 资源仍保留在各自的面板中。",
        "providers": {
          "manual": "手动",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion 应用",
          "mobile_app": "移动应用",
          "ha_entity": "Home Assistant 实体",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant 标签",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "摄像头"
        },
        "availability": {
          "unknown": "状态未知",
          "runtime": "运行时",
          "available": "可用",
          "unavailable": "不可用"
        }
      },
      "dialogs": {
        "activeStates": "活动状态（以逗号分隔）",
        "activeStatesHelp": "默认：on",
        "addAlarmInput": "添加警报输入",
        "addCustomEvent": "添加自定义事件",
        "addCustomTarget": "添加自定义目标",
        "addEvent": "添加事件",
        "addSensorSource": "添加为传感器来源",
        "addTarget": "添加目标",
        "bind": "绑定",
        "bindHeading": "绑定 — {{name}}",
        "createNewSensor": "创建新传感器",
        "customEventIntro": "自定义事件会出现在配方的操作构建器中，并通过 Home Assistant 事件总线触发。当你想触发自己的自动化而不是直接控制设备时，请使用它们。",
        "customEventNameHelp": "显示在配方操作选择器中的易读标签",
        "customEventTypeHelp": "要触发的 Home Assistant 事件类型字符串",
        "customEventTypes": "自定义类型（以逗号分隔，可选）",
        "customTargetEntityHelp": "设备完整的 Home Assistant 实体 ID",
        "customTargetNameHelp": "默认使用实体的友好名称或实体 ID",
        "displayNameHelp": "默认使用服务名称的易读形式",
        "displayNameOptional": "显示名称（可选）",
        "displayNamePickerHelp": "显示在通知目标选择器中",
        "enableTargetNow": "立即启用为通知目标",
        "entityFound": "已找到：{{name}} — 状态：{{state}}",
        "entityFoundName": "已找到：{{name}}",
        "entityId": "实体 ID",
        "entityIdHelp": "用作警报输入触发源的完整 Home Assistant 实体 ID",
        "entityLabel": "实体",
        "entityNotFound": "在 Home Assistant 中未找到——仍会保存。",
        "eventType": "事件类型",
        "eventTypeHelp": "此目标收到通知时要触发的 Home Assistant 事件类型",
        "eventTypesFilter": "事件类型筛选（可选——如果未选择，则所有事件都会触发）",
        "label": "标签",
        "linkExistingSensor": "关联到现有传感器",
        "missingEventType": "缺少事件类型",
        "notifyEntityHelp": "选择或输入 Home Assistant 的 notify 实体。浏览器推送目标在可用时使用 HTML5 回调。",
        "notifyService": "notify 服务",
        "notifyServiceHelp": "请使用 Home Assistant 的 notify 服务名称。notify. 前缀是可选的。",
        "outputModes": {
          "notificationMirror": "镜像每一条匹配的通知",
          "routedTarget": "路由目标"
        },
        "payloadPresets": {
          "compact": "精简",
          "custom_fields": "自定义字段",
          "custom_payload": "自定义载荷",
          "full_safe": "完整安全",
          "standard": "标准"
        },
        "payloadProfiles": {
          "basicMessage": "基本消息",
          "customData": "自定义数据",
          "mobileApp": "移动应用兼容",
          "titleMessage": "标题 + 消息"
        },
        "selectSensor": "选择传感器",
        "sensorIdExtHelp": "实体绑定的传感器必须以 _ext 结尾",
        "sensorIdPatternHelp": "必须匹配 [a-z0-9_]+；建议以 _ext 结尾",
        "staticEventData": "静态事件数据 JSON",
        "staticEventDataHelp": "可选对象，合并到触发的 Home Assistant 事件中。示例：{\"route\":\"security\"}",
        "targetExists": "此目标已存在。保存将更新其名称和启用状态。",
        "targetSensor": "目标传感器"
      },
      "errors": {
        "eventTypeFormat": "事件类型只能包含字母、数字和下划线",
        "alreadyRegistered": "此目标已注册",
        "bindingFailed": "传感器绑定失败",
        "entityIdRequired": "实体 ID 为必填项",
        "eventTypeRequired": "事件类型为必填项",
        "lifecycleFailed": "通知设备生命周期更改失败",
        "notifyEntityRequired": "notify 实体为必填项",
        "notifyServiceRequired": "notify 服务为必填项",
        "selectExistingSensor": "请选择一个现有的传感器",
        "sensorIdExists": "传感器 ID 已存在",
        "sensorIdFormat": "传感器 ID 必须匹配 [a-z0-9_]+",
        "sensorIdRequired": "传感器 ID 为必填项",
        "sensorNameRequired": "传感器名称为必填项",
        "sensorNotFound": "未找到传感器"
      }
    },
    "recipes": {
      "title": "配方",
      "alarmReactions": "警报响应",
      "inputAdapters": "输入适配器",
      "vacationSchedules": "度假计划",
      "addAlarmAction": "添加警报操作",
      "editAlarmAction": "编辑警报操作",
      "addSchedule": "添加计划",
      "editSchedule": "编辑计划",
      "noAlarmActions": "尚未配置警报操作。",
      "noSchedules": "尚未配置计划。",
      "noActions": "无操作",
      "test": "测试",
      "testing": "正在测试…",
      "fired": "已触发！",
      "vacation": {
        "title": "度假计划",
        "haTime": "HA 时间",
        "schedulerStatus": "计划器",
        "schedulerActive": "活动",
        "schedulerDisabled": "已停用",
        "registeredSchedules": "个已注册的计划",
        "invalidSchedulesWarning": "有{{count}}个无效计划未被注册。",
        "addSchedule": "添加度假计划",
        "editSchedule": "编辑计划",
        "empty": {
          "title": "尚无度假计划。",
          "description": "创建一个简单的计划，在你外出期间打开灯或开关。"
        },
        "name": "计划名称",
        "enabled": "已启用",
        "manualOn": "手动开启",
        "manualOnHelp": "此计划的手动度假模式。它不会停用计划执行。",
        "days": "日期",
        "everyDay": "每天",
        "startTime": "开始时间",
        "endTime": "结束时间",
        "startAction": "开始操作",
        "endActionHelp": "只有当计划具有明确的结束操作时，结束操作才会运行。",
        "test": "测试",
        "nextRun": "下一次",
        "nextRunNone": "没有下一次运行",
        "lastRun": "上一次",
        "neverRun": "从未运行",
        "lastResult": "上次结果",
        "errors": {
          "scheduleFailed": "计划失败。"
        },
        "validation": {
          "nameRequired": "计划名称为必填项",
          "daysRequired": "请至少选择一天",
          "invalidTime": "请输入有效的时间",
          "actionRequired": "请选择操作目标和服务"
        },
        "requireVacationMode": "需要度假模式",
        "requireVacationModeHelp": "启用后，此计划仅在警报处于度假布防时运行。",
        "status": {
          "disabled": "已停用",
          "invalid": "无效",
          "no_action": "无操作",
          "scheduled": "已计划",
          "completed": "已完成"
        },
        "scope": "范围",
        "manualSimulation": {
          "label": "手动度假模拟",
          "description": "立即开启此计划，用于手动有人在家模拟或测试。计划的开始和结束时间仍然正常生效。",
          "badge": "手动模拟",
          "help": "让此度假计划按当前处于活动状态来运行。适用于有人在家模拟或测试。计划的开始和结束时间仍然正常生效。",
          "on": "手动模拟已开启",
          "off": "手动模拟已关闭"
        },
        "onlyVacationMode": {
          "label": "仅在度假模式下运行",
          "description": "启用后，此计划仅在警报处于度假布防时运行。如果希望即使度假模式未生效也运行同样的有人在家例行任务，请将其关闭。",
          "badge": "仅限度假模式"
        },
        "startActions": "开始操作",
        "endActions": "结束操作",
        "actionsHelp": "开始操作在开始时间运行。结束操作仅在配置了结束时间时运行。",
        "endActionsHelp": "结束操作在结束时间运行。留空可让 RUBISE 在可能时推导出安全的反向操作。",
        "enabledHelp": "允许此度假计划在其计划时间运行。",
        "enabledBadge": "已启用",
        "disabledBadge": "已停用",
        "controls": "控制",
        "scheduleControls": "计划控制",
        "scopeAndControl": "范围和控制",
        "browserTime": "浏览器时间",
        "timezoneMismatch": "时区不同——计划时间按 Home Assistant 的时间解释。"
      },
      "manualOn": "手动开启",
      "fields": {
        "label": "标签",
        "triggerWhenAlarmStateIs": "当警报状态为以下情况时触发：",
        "offTime": "关闭时间",
        "activeDays": "生效日期",
        "onlyVacationMode": "仅在度假模式下生效",
        "manualOverrideActive": "手动覆盖已生效",
        "manualOverrideHelp": "无论警报状态如何，强制立即触发开启操作。适用于测试。",
        "onTimeActions": "开启时间的操作（关闭时间会自动将 turn_on 反转为 turn_off）：",
        "triggerWhenSensorAlertFires": "当传感器提醒触发时："
      },
      "description": "配方会在警报状态改变或到达计划时间时运行简单的操作。它们可以控制灯、开关、场景、脚本，或发出兼容性事件。配方不能取代 Home Assistant 自动化；它们只是提供常用的、以警报为中心的快捷方式。",
      "tabs": {
        "alarmReactions": "警报响应",
        "actionSchedules": "操作计划",
        "vacationSchedules": "度假计划",
        "alarmScheduler": "警报计划器",
        "smartArmTriggers": "智能布防触发器",
        "tags": "标签"
      },
      "help": {
        "alarmReactions": "当警报进入所选状态（例如已触发、离家布防或撤防），或关联的传感器提醒规则触发时，运行操作。",
        "actionSchedules": "在固定时间运行操作。你可以选择性地将计划限定为某一种警报模式。",
        "vacationSchedules": "在你离家或度假模式生效期间，运行模拟有人在家的操作。",
        "alarmScheduler": "在固定时间自动布防警报。计划撤防是可选的，请谨慎使用。",
        "smartArmTriggers": "让所选传感器通过常规警报管道请求布防。智能布防只能布防，绝不会撤防。"
      },
      "actions": {
        "title": "操作",
        "add": "添加操作",
        "addReaction": "添加响应",
        "deviceAction": "设备操作",
        "deviceActionHelp": "控制 RUBISE 可以直接处理的已知 Home Assistant 实体，例如灯、开关、场景、脚本或辅助工具。",
        "customEvent": "自定义事件",
        "customEventHelp": "自定义事件会触发 Home Assistant 事件，以兼容并非由 RUBISE 直接控制的自动化或集成。",
        "editorHelp": "有可用的已注册目标时请选择它。仅当目标未列出时才使用手动实体 ID。",
        "eventType": "事件类型",
        "eventData": "事件数据 JSON",
        "eventDataHelp": "请使用有效的 JSON。如果不需要数据，请使用 {}。",
        "customEvents": "自定义事件",
        "noTargets": "尚无已注册的目标。请打开“设备”并注册目标，或手动输入实体 ID。",
        "entityId": "实体 ID",
        "state": "状态",
        "entityNotFound": "在 Home Assistant 中未找到该实体",
        "selectAction": "选择操作…",
        "service": "服务，例如 turn_on",
        "types": {
          "device": "设备操作",
          "homeAssistantService": "Home Assistant 服务",
          "sceneScript": "场景或脚本",
          "customEvent": "自定义事件"
        },
        "helpers": {
          "device": "控制 RUBISE 可以直接处理的已知 Home Assistant 实体，例如灯、开关、场景、脚本或辅助工具。",
          "homeAssistantService": "调用 Home Assistant 服务，例如 light.turn_on、switch.turn_off 或 script.turn_on。",
          "sceneScript": "激活场景或运行脚本。",
          "customEvent": "触发 Home Assistant 事件，以兼容其他自动化或集成。",
          "eventData": "事件数据必须是有效的 JSON。如果不需要数据，请使用 {}。",
          "serviceData": "可选的 Home Assistant 服务数据，格式为 JSON。如果不需要数据，请使用 {}。"
        },
        "editor": {
          "type": "操作类型",
          "chooseRegisteredTarget": "选择已注册的目标",
          "manualEntityHelp": "仅当目标未列出时才使用此项。",
          "noTargets": "未找到已注册的目标。请手动输入 Home Assistant 实体 ID。",
          "serviceName": "服务名称",
          "serviceData": "服务数据 JSON",
          "addSuccessAction": "添加成功后操作",
          "addReactionAction": "添加响应操作",
          "addScheduledAction": "添加计划操作",
          "addStartAction": "添加开始操作",
          "addEndAction": "添加结束操作",
          "target": "目标",
          "manualEntityId": "手动实体 ID",
          "remove": "移除操作"
        },
        "validation": {
          "invalidJson": "事件数据必须是有效的 JSON。如果不需要数据，请使用 {}。"
        },
        "compatibilityAcknowledge": "我了解此兼容性操作可能会操作所选的 Home Assistant 实体。",
        "compatibilityWarning": "高级手动服务调用会绕过已注册的操作编辑器。RUBISE 仍会在执行时验证其域、服务、实体和数据。",
        "devicesGroup": "设备",
        "eventOptionPrefix": "[事件] {{name}}"
      },
      "dialogs": {
        "addReaction": "添加警报响应",
        "editReaction": "编辑警报响应",
        "reactionSubtitle": "当所选警报状态出现或关联的传感器提醒触发时，发送一个 Home Assistant 操作。",
        "triggerHelp": "选择哪些警报状态会运行此响应。示例：“已触发”会在警报响起时开灯。",
        "actionScheduleSubtitle": "在固定时间运行操作。你可以选择性地将计划限定为某一种警报模式。",
        "vacationSubtitle": "在你离家或度假模式生效期间，运行模拟有人在家的操作。",
        "alarmScheduleSubtitle": "通过现有的警报管道请求警报布防或可选的撤防。",
        "overnightHelp": "支持跨夜时段。例如，22:00 至 06:00 从所选日期开始，持续到次日早晨。",
        "sensorAlertTriggerHelp": "选择在触发时运行此响应的传感器提醒规则，即使没有手机收到提醒。可使用警报状态、传感器提醒规则，或两者并用。",
        "noSensorAlertRules": "尚无传感器提醒规则。请在“传感器提醒”选项卡中添加一条。"
      },
      "validation": {
        "nameRequired": "名称为必填项",
        "daysRequired": "请至少选择一天",
        "invalidTime": "请输入有效的时间",
        "invalidJson": "事件数据必须是有效的 JSON。如果不需要数据，请使用 {}。",
        "triggerRequired": "请至少选择一个警报状态或传感器提醒规则"
      },
      "modeFilters": {
        "always": "始终",
        "disarmed": "仅在撤防时",
        "armedHome": "仅在在家布防时",
        "armedAway": "仅在离家布防时",
        "armedNight": "仅在夜间布防时",
        "armedVacation": "仅在度假布防时",
        "armedCustomBypass": "仅在自定义旁路布防时"
      },
      "actionSchedules": {
        "add": "添加操作计划",
        "edit": "编辑操作计划",
        "modeFilter": "警报模式限制",
        "empty": {
          "title": "尚无操作计划。",
          "description": "添加一个计划，以在固定时间运行简单的 Home Assistant 操作。"
        },
        "startActions": "开始操作",
        "endActions": "结束操作",
        "regenerateEndActions": "重新生成结束操作",
        "regenerateConfirm": "要用由开始操作推导出的安全逆操作替换当前的结束操作吗？",
        "endActionsHelp": "结束操作会在结束时间按显示的顺序运行。它们与开始阶段分开存储。"
      },
      "scheduler": {
        "add": "添加警报计划",
        "edit": "编辑警报计划",
        "alarmAction": "警报操作",
        "time": "时间",
        "timezone": "时区",
        "allowDisarm": "允许此计划撤防警报",
        "allowDisarmHelp": "计划撤防可能会降低安全性。仅对可信的例行任务启用它。",
        "disarmWarning": "计划撤防可能会降低安全性。仅用于可信的例行任务。",
        "disarmBadge": "计划撤防",
        "successActions": "成功后的操作",
        "successActionsHelp": "仅在计划的警报操作成功之后才运行的可选操作。",
        "empty": {
          "title": "尚无警报计划。",
          "description": "添加一个计划，以自动布防警报。"
        },
        "actions": {
          "armHome": "在家布防",
          "armAway": "离家布防",
          "armNight": "夜间布防",
          "armVacation": "度假布防",
          "armCustomBypass": "自定义旁路布防",
          "disarm": "撤防"
        },
        "pinPolicies": {
          "backend": "使用警报设置",
          "always": "始终需要 PIN",
          "never": "无需 PIN，仅当后端允许时"
        },
        "validation": {
          "disarmRequiresConfirmation": "保存撤防计划之前，请先启用计划撤防确认。"
        },
        "approved": "已批准",
        "approvalRequired": "需要批准",
        "reviewApprove": "审核并批准",
        "approvalConfirm": "要批准这个确切的计划吗？之后对其操作、时间、重复规则或成功后操作的更改都会撤销批准。时间自动跟随 Home Assistant。",
        "scopedApprovalHelp": "保存更改会撤销之前的所有批准。管理员必须先审核并批准这个确切的操作、时间、重复规则和成功后操作的定义，才能启用。计划时间自动跟随 Home Assistant。"
      },
      "reactions": {
        "add": "添加响应",
        "edit": "编辑响应",
        "sensorAlertBadge": "传感器提醒：{{name}}",
        "ruleRemoved": "规则已移除"
      },
      "schedules": {
        "addActionSchedule": "添加操作计划",
        "addVacationSchedule": "添加度假计划"
      },
      "smartArm": {
        "add": "添加智能布防触发器",
        "enableFeature": "启用智能布防触发器",
        "globalStatus": "智能布防",
        "enabled": "已启用",
        "disabled": "已停用",
        "invalid": "无效",
        "rulesConfigured": "条规则已配置",
        "conditions": "条件",
        "cooldown": "冷却{{seconds}}秒",
        "oncePerWindow": "每个计划窗口一次",
        "delay": "待处理的延迟",
        "lastResult": "上次结果",
        "lastOk": "准备布防",
        "test": "测试",
        "testWouldRun": "测试将会请求布防",
        "testWouldNotRun": "测试不会运行",
        "sourceUnknown": "未知来源",
        "safetyNote": "智能布防触发器只会通过现有的警报管道请求布防。它们不能撤防、绕过 PIN 规则，也不能直接改变警报状态。",
        "armOnlyWarning": "智能布防只能布防。如需基于时钟的撤防，请使用警报计划器，并且在那里保持撤防为需主动选择启用。",
        "empty": {
          "title": "尚无智能布防触发器。",
          "description": "添加一个触发器，让受信任的传感器在满足合适条件时请求布防。"
        },
        "pending": {
          "title": "智能布防待处理",
          "runsAt": "运行时间",
          "cancel": "取消待处理的布防"
        },
        "dialog": {
          "add": "添加智能布防触发器",
          "edit": "编辑智能布防触发器",
          "subtitle": "选择传感器、触发条件、布防操作、计划和保护措施。此功能仅请求布防。"
        },
        "templates": {
          "title": "入门模板",
          "leave_house": {
            "title": "离开家",
            "description": "使用最终出口、大门或室外的门来请求离家布防。"
          },
          "bedtime": {
            "title": "就寝",
            "description": "在晚间使用走廊或卧室传感器来请求夜间布防。"
          },
          "manual_sensor": {
            "title": "自定义传感器",
            "description": "从一个简单的基于传感器的布防请求开始。"
          },
          "area_protection": {
            "title": "区域保护",
            "description": "使用区域传感器，在待处理延迟之后请求以所选模式布防。"
          }
        },
        "sections": {
          "source": "来源",
          "trigger": "触发条件",
          "action": "布防请求",
          "schedule": "计划",
          "conditions": "保护措施"
        },
        "fields": {
          "name": "触发器名称",
          "enabledHelp": "已停用的智能布防触发器会被保留，但不会请求布防。",
          "manualEntity": "手动输入 Home Assistant 实体 ID",
          "durationSeconds": "持续秒数",
          "windowSeconds": "关闭窗口秒数",
          "delaySeconds": "待处理延迟秒数",
          "pinPolicy": "PIN 策略",
          "allowCancel": "允许在待处理延迟期间取消",
          "allowCancelHelp": "如果传感器在延迟期间恢复原状，待处理的布防会被取消。这不适用于“变为活动”和“打开”，因为按钮和移动传感器会自行恢复。",
          "from": "从",
          "to": "到",
          "timezone": "时区",
          "blockTriggered": "警报触发时阻止",
          "blockTriggeredHelp": "避免在警报进行期间开始新的布防请求。",
          "blockPending": "警报待处理时阻止",
          "blockPendingHelp": "避免在进入或离开延迟之上叠加智能布防请求。",
          "blockSos": "SOS／胁迫期间阻止",
          "blockSosHelp": "紧急事件会阻止自动布防请求。",
          "cooldownSeconds": "冷却秒数",
          "disarmBlockSeconds": "撤防后等待（秒）",
          "disarmBlockHelp": "刚撤防后传感器无法布防，因此回家时不会再次布防。设为 0 可关闭。",
          "oncePerWindow": "每个计划窗口一次",
          "oncePerWindowHelp": "防止同一个触发器在一个计划窗口内反复布防。"
        },
        "sources": {
          "choose": "选择传感器来源",
          "managed": "受管传感器",
          "rfBridge": "RF Bridge 传感器",
          "binarySensors": "Home Assistant 二进制传感器",
          "sensor": "受管传感器",
          "rf_bridge_sensor": "RF Bridge 传感器",
          "ha_binary_sensor": "Home Assistant 二进制传感器",
          "service": "服务来源"
        },
        "sourceHelp": "请使用代表有意在场或离开行为的可信传感器。智能布防的来源不应是经常抖动或容易被意外触发的传感器。",
        "triggers": {
          "becomesActive": "变为活动",
          "becomesInactive": "变为不活动",
          "opens": "打开",
          "closes": "关闭",
          "activeFor": "持续活动",
          "inactiveFor": "持续不活动",
          "opensThenCloses": "先打开再关闭"
        },
        "triggerHelp": "选择应请求布防的传感器状态转换。持续时间类触发器会先等待，然后再评估条件。",
        "pinPolicies": {
          "useAlarmSettings": "使用警报设置",
          "neverRequirePin": "无需 PIN，仅当后端允许时",
          "requireConfirmation": "需要确认"
        },
        "schedule": {
          "always": "始终有效",
          "scheduled": "已计划",
          "disabled": "已停用"
        },
        "scheduleHelp": {
          "always": "此触发器可以随时请求布防。",
          "scheduled": "此触发器只会在所选时间窗口内请求布防。支持跨夜时段。",
          "disabled": "该触发器已保存，但在重新启用之前不会请求布防。"
        },
        "validation": {
          "sourceRequired": "请选择来源传感器，或输入 Home Assistant 二进制传感器实体。"
        },
        "blockReasons": {
          "none": "没有阻止原因",
          "disabled": "已停用",
          "global_disabled": "智能布防已停用",
          "validation_failed": "验证失败",
          "schedule_disabled": "计划已停用",
          "outside_schedule": "不在计划时间内",
          "alarm_state_not_allowed": "警报状态不允许",
          "alarm_triggered": "警报已触发",
          "alarm_pending": "警报待处理",
          "sos_active": "SOS／胁迫进行中",
          "pending_exists": "另一个智能布防请求待处理",
          "cooldown_active": "冷却中",
          "already_ran_this_window": "在此计划窗口内已运行过",
          "clear_zone_active": "某个必须保持正常的区域处于活动状态",
          "clear_sensor_active": "某个必须保持正常的传感器处于活动状态",
          "required_entity_inactive": "某个必需的实体处于不活动状态",
          "required_entity_active": "某个必须保持不活动的实体处于活动状态",
          "no_motion_window": "无移动条件不满足",
          "presence_home": "在家条件显示有人在家",
          "presence_away": "在家条件显示所有人都已离开",
          "requires_confirmation": "需要确认",
          "pending_expired": "延迟在 Home Assistant 停止运行期间结束",
          "confirmation_not_sent": "没有可请求确认的手机",
          "dependency_suspended": "已暂停：所用的传感器已被禁用或移除",
          "no_matching_rule": "没有匹配的规则",
          "source_inactive": "来源处于不活动状态",
          "rule_not_found": "未找到规则",
          "disarm_not_supported": "智能布防无法撤防",
          "invalid_alarm_action": "布防操作无效",
          "source_required": "需要来源",
          "invalid_schedule": "计划无效",
          "days_required": "请至少选择一天",
          "allowed": "允许",
          "feature_disabled": "智能布防已停用",
          "rule_disabled": "规则已停用",
          "schedule_inactive": "不在计划时间内",
          "pending_rule_exists": "另一个智能布防请求待处理",
          "already_fired_this_window": "在此计划窗口内已运行过",
          "zone_not_clear": "某个必须保持正常的区域处于活动状态",
          "sensor_not_clear": "某个必须保持正常的传感器处于活动状态",
          "entity_condition_failed": "实体条件不满足",
          "motion_recently_detected": "近期移动条件不满足",
          "manual_disarm_block": "手动撤防后已被阻止",
          "unknown_source": "未知来源",
          "trigger_not_matched": "触发条件不匹配",
          "waiting_for_close": "正在等待关闭事件",
          "location_profile_disabled": "手机离开配置文件已停用",
          "location_safety_ack_required": "需要安全确认",
          "location_entity_required": "需要在家实体",
          "location_invalid_entity": "在家实体无效",
          "location_state_unsafe": "在家状态未知或不可用",
          "location_not_home_before_departure": "离开前该实体不在家",
          "location_not_away": "该实体并未离开家",
          "location_not_everyone_away": "并非所有所选人员都已离开",
          "location_stale": "在家状态更新过旧",
          "location_condition_failed": "有一个禁止布防的条件处于生效状态",
          "location_episode_active": "已有一个离开事件待处理",
          "location_episode_completed": "此离开事件已经运行过",
          "location_alarm_not_disarmed": "警报未处于撤防状态",
          "household_home": "有人在家",
          "household_unavailable": "家庭在家状态不可用",
          "household_unknown": "某位家庭成员的位置未知",
          "user_absent": "此人已被标记为缺席"
        }
      },
      "locationAware": {
        "title": "手机离开布防",
        "description": "可选：当所选的 Home Assistant 存在实体离开“家”时，自动布防警报。这仅使用 Home Assistant 的“家”区域。",
        "globalEnabled": "启用手机离开布防",
        "add": "添加手机布防配置",
        "minutes": "分钟宽限",
        "episode": "事件",
        "resetEpisode": "重置事件",
        "testWouldArm": "测试将会请求布防",
        "testWouldNotArm": "测试不会布防",
        "testArmAccepted": "测试布防已接受",
        "testArmFailed": "测试布防失败",
        "safetyNote": "手机离开布防是可选且保守的。它绝不会撤防，只有在开启该选项后才会存储 GPS 位置，并会在请求布防之前检查警报是否仍处于撤防状态。",
        "armOnlyWarning": "此功能只能布防。它绝不会撤防，也绝不会绕过常规的警报管道。",
        "policyHelp": "“特定人员”监视某一位所选人员。“任一所选”监视第一个离开“家”的所选实体。“所有所选”则等待所有所选实体都离开。",
        "noPresenceEntities": "未找到 person 或 device_tracker 实体。请先创建 Home Assistant 的 person 或设备追踪器。",
        "safetyAckText": "启用之前请仔细检查。位置状态未知或不可用时会按安全方式处理（不布防），重启后已经离开的手机，在回到家并再次离开之前不会触发布防。",
        "empty": {
          "title": "尚无手机离开配置。",
          "description": "添加一个配置，以便在所选手机或人员离开家之后请求布防。"
        },
        "dialog": {
          "add": "添加手机离开布防",
          "edit": "编辑手机离开布防",
          "subtitle": "使用 Home Assistant 的 person 或 device_tracker 实体，在离开后请求布防。RUBISE 不会存储位置值。"
        },
        "sections": {
          "departure": "离开触发",
          "armRequest": "布防请求",
          "conditions": "以下情况不要布防",
          "notificationRouting": "通知路由"
        },
        "fields": {
          "name": "配置名称",
          "enabledHelp": "已停用的配置会被保留，但不会请求布防。",
          "triggerPolicy": "触发策略",
          "entities": "在家实体",
          "primaryEntity": "特定人员",
          "graceMinutes": "宽限时间分钟数",
          "recentUpdateHours": "近期更新窗口小时数",
          "requireRecentUpdate": "需要近期的在家更新",
          "requireRecentUpdateHelp": "如果所选在家实体最近没有更新，则阻止布防。",
          "requireConfirmedLocation": "布防前等待确认的位置",
          "requireConfirmedLocationHelp": "关闭时，即使此手机无法发送新的位置，RUBISE 也会在倒计时结束时布防。收到在家的报告仍会取消布防。",
          "manualDisarmSuppression": "手动撤防后抑制",
          "manualDisarmSuppressionHelp": "此配置布防之后，在离开实体回到家并再次离开之前，不会再次布防。",
          "safetyAcknowledged": "我了解当所选手机离开家时，这可能会布防警报。",
          "graceRadiusEnabled": "显示诊断地图余量",
          "graceRadiusDistance": "地图显示余量",
          "graceRadiusUnit": "单位",
          "graceRadiusHelp": "仅为视觉辅助。在家或外出仍由 Home Assistant 状态决定；此余量绝不会授权布防。",
          "behavior": "离开宽限时间之后",
          "targetArmMode": "目标布防模式",
          "quickArmDevice": "快速布防通知设备",
          "chooseNotificationDevice": "选择通知设备",
          "quickArmDeviceHelp": "离开提示仅会发送到这台已配置的通知设备。",
          "quickArmAuthentication": "快速布防身份验证",
          "assignedUser": "已分配的 RUBISE 用户",
          "chooseUser": "选择用户",
          "assignedUserHelp": "免 PIN 快速布防必须设置，以便检查权限时无需猜测。",
          "blockedResultRoute": "布防请求被阻止时通知",
          "primaryNotificationTarget": "主通知目标",
          "notificationGroups": "通知分组"
        },
        "policies": {
          "specificPerson": "特定人员离开",
          "anySelected": "任一所选人员离开",
          "everyoneSelected": "所有所选人员都已离开"
        },
        "conditions": {
          "help": "这些可选的保护措施与离开触发条件相互独立。如果某个条件无法评估，则此配置不会布防。",
          "add": "添加条件",
          "entity": "实体 ID",
          "operator": "运算符",
          "value": "值",
          "operators": {
            "stateEquals": "状态等于",
            "stateNotEquals": "状态不等于",
            "stateIn": "状态为以下之一",
            "numericAbove": "数值状态大于",
            "numericBelow": "数值状态小于",
            "isUnknown": "为未知",
            "isUnavailable": "为不可用"
          }
        },
        "validation": {
          "entityRequired": "请至少选择一个人员或设备追踪器。",
          "primaryRequired": "请选择要监视的特定人员。",
          "safetyAckRequired": "启用此配置之前，请先确认安全说明。",
          "quickArmDeviceRequired": "请选择应接收快速布防提示的通知设备。",
          "quickArmUserRequired": "请为免 PIN 快速布防选择 RUBISE 用户。",
          "quickArmNoPinAckRequired": "保存之前，请先确认免 PIN 快速布防警告。",
          "notificationTargetRequired": "请为此离开配置至少选择一个通知设备或分组。"
        },
        "setupAndTest": "设置并测试",
        "setupPrimary": "设置手机离开布防",
        "onboardingAction": "添加配置",
        "viewSetupSteps": "查看设置步骤",
        "status": {
          "noProfiles": "关——无配置",
          "paused": "已暂停",
          "monitoring": "正在监控{count}个配置"
        },
        "master": {
          "title": "手机离开自动化",
          "description": "关闭时，所有手机离开配置都会暂停。手动警报控制和已保存的配置设置保持不变。"
        },
        "readiness": {
          "ready": "就绪",
          "paused": "已暂停",
          "needs_home_zone": "需要关注",
          "needs_presence_entity": "需要关注",
          "entity_unavailable": "需要关注",
          "presence_stale": "需要关注",
          "coordinates_unavailable": "地图标记不可用",
          "invalid_profile": "需要关注",
          "condition_error": "已阻止",
          "blocked": "已阻止",
          "waiting_for_departure": "等待离开",
          "grace_active": "宽限时间",
          "already_armed": "已跳过",
          "suppressed": "已抑制",
          "needs_notification_target": "需要通知目标"
        },
        "readinessDescriptions": {
          "ready": "此配置具备安全离开事件所需的信息。",
          "feature_disabled": "手机离开自动化或智能布防已暂停。",
          "location_profile_disabled": "此配置已保存但已停用。",
          "needs_home_zone": "Home Assistant 的家区域位置或半径不可用。",
          "needs_presence_entity": "请选择有效的 person 或 device_tracker 实体。",
          "entity_unavailable": "所选的在家实体未知或不可用。",
          "presence_stale": "所选的手机或人员没有提供最近的更新。",
          "coordinates_unavailable": "此追踪器仅共享区域状态。离开布防可能仍然有效，但无法显示标记。",
          "invalid_profile": "此配置缺少设置或设置无效。",
          "condition_error": "无法评估“不要布防”条件。",
          "location_condition_failed": "“不要布防”条件处于生效状态。",
          "already_armed": "警报未处于撤防状态，因此不会发出自动布防请求。",
          "waiting_for_departure": "此配置正在等待一次真实的从在家到外出的转换。",
          "already_away_no_episode": "所选实体已处于外出状态。请先回到家，然后再次离开，以开始新的离开事件。",
          "grace_active": "已检测到离开，宽限时间正在计时。",
          "suppressed": "手动撤防保护正在抑制针对此次离开的另一次自动布防请求。",
          "allowed": "当前检查已通过。",
          "location_not_away": "所选实体并未离开家。",
          "location_not_everyone_away": "并非所有所选人员都已离开。",
          "location_stale": "在家数据过旧。",
          "location_alarm_not_disarmed": "警报未处于撤防状态。",
          "paused_alarm_not_disarmed": "由于警报未处于撤防状态，位置刷新已暂停。警报撤防后检查会恢复。",
          "location_grace_radius_unavailable": "地图余量预览需要所选追踪器的实时坐标。",
          "location_within_grace_radius": "所选追踪器在视觉上位于家区域加诊断地图余量之内。",
          "quick_arm_device_required": "选择应接收快速布防提示的通知设备。",
          "quick_arm_user_required": "选择此免 PIN 快速布防配置所授权的 RUBISE 用户。",
          "quick_arm_no_pin_ack_required": "启用此配置之前，请先确认免 PIN 快速布防警告。",
          "quick_arm_prompt_failed": "RUBISE 无法发送快速布防提示。",
          "monitor_only": "此配置只记录离开结果，不会布防，也不会发送操作提示。",
          "stale_departure_episode": "此快速布防操作已不再与当前的离开事件相符。",
          "notification_target_required": "启用此配置之前，请至少选择一个通知设备或分组。",
          "notification_target_unavailable": "已配置的离开通知目标没有已启用的设备。",
          "diagnostic_map_margin_only": "显示余量仅用于可视化。Home Assistant 的在家／外出状态仍为准。",
          "stale_home_verification_disabled": "此配置已停用过期在家验证。",
          "fresh_home": "所选的手机或人员在家，且其更新仍然是最新的。",
          "stale_home": "所选的手机或人员仍在家，但最近没有更新。",
          "no_companion_refresh_target": "此配置未配置兼容的 Companion App 通知设备。",
          "multiple_companion_refresh_targets": "找到多个兼容的 Companion App 目标。请选择一个通知目标。",
          "stale_home_no_refresh_target": "在家更新已过期，但 RUBISE 没有可请求新更新的兼容 Companion App 设备。",
          "location_refresh_pending": "位置刷新请求已在等待响应。",
          "location_refresh_cooldown": "最近已请求过位置刷新。RUBISE 正在等待，之后才会再次询问。",
          "location_refresh_no_timely_response": "Home Assistant 已接受刷新命令，但在及时响应窗口内未观察到追踪器更新。",
          "location_refresh_command_received_no_tracker_yet": "手机似乎已收到刷新命令，但 Home Assistant 尚未收到新的追踪器更新。",
          "location_refresh_phone_ack_no_tracker_update": "手机似乎已收到刷新命令，但在迟到响应窗口到期之前，Home Assistant 没有收到新的追踪器更新。",
          "location_refresh_no_phone_ack": "RUBISE 无法确认手机已收到位置刷新命令，也未观察到新的追踪器更新。",
          "location_refresh_no_response": "在迟到响应窗口到期之前，未观察到新的 Home Assistant 位置更新。",
          "location_refresh_no_response_final": "在迟到响应窗口到期之前，未观察到追踪器更新。",
          "location_refresh_request_failed": "Home Assistant 拒绝了 Companion 位置刷新请求。",
          "tracker_updated_after_refresh": "刷新请求之后，Home Assistant 更新了此追踪器。",
          "tracker_updated_still_home": "追踪器在刷新请求之后已更新，并且仍在家。",
          "tracker_updated_away": "追踪器在刷新请求之后已更新，并且为外出状态。布防仍需要一次正常的从在家到外出的状态变化。",
          "tracker_updated_unavailable": "追踪器在刷新请求之后已更新，但状态未知或不可用。",
          "home_update_not_stale": "所选的在家更新还不够旧，无法请求过期在家验证。",
          "not_home": "所选的手机或人员当前不在家。",
          "companion_location_refresh_unavailable": "Companion 位置刷新适配器不可用。",
          "last_update_trigger_push_notification": "Companion App 报告了一次推送通知位置更新触发。",
          "last_update_trigger_observed": "刷新请求之后，Companion App 的最后更新触发传感器发生了变化。",
          "user_absent": "此人被标记为缺席期间已暂停。缺席结束后会自动恢复。"
        },
        "map": {
          "title": "家区域预览",
          "currentHomeZone": "当前家区域",
          "radius": "半径：{radius} 米",
          "homeZoneNeedsAttention": "家区域需要关注。在 Home Assistant 拥有有效的家位置和半径之前，RUBISE 无法安全地使用手机离开布防。",
          "liveLocationNote": "实时位置仅在此设置预览中显示，RUBISE 不会存储。",
          "coordinatesUnavailable": "坐标不可用。此追踪器当前仅提供区域状态。",
          "coordinatesUnavailableShort": "地图标记不可用：此追踪器仅提供区域状态。",
          "lastUpdated": "最后更新",
          "updatedSeconds": "{seconds}秒前更新",
          "accuracy": "精度 +/- {meters} 米",
          "diagnosticOnly": "地图仅用于诊断；自动化仍以 Home Assistant 实体状态为准。",
          "markerAvailable": "地图预览可用",
          "noSelectedTrackers": "尚未选择追踪器。"
        },
        "test": {
          "safeReadiness": "运行安全就绪测试",
          "simulateDeparture": "模拟离开",
          "noAlarmActionPerformed": "未执行任何警报操作。",
          "wouldRequest": "测试将会请求布防",
          "wouldNotRequest": "测试不会布防",
          "simulationComplete": "模拟完成",
          "simulationWouldArm": "RUBISE 将会请求{action}"
        },
        "setup": {
          "title": "设置手机离开布防",
          "subtitle": "RUBISE 使用 Home Assistant 的家区域和在家实体。它不使用外部地图提供商，也绝不会自动撤防。",
          "homeBoundary": "1. 你的家的边界",
          "homeBoundaryIntro": "RUBISE 不会创建自己的地图边界。它使用 Home Assistant 的家区域中心和半径，然后监视已配置的人员或手机是否发生从在家到外出的变化。",
          "openZoneSettings": "打开 Home Assistant 区域设置",
          "zoneSteps": {
            "openSettings": "打开 Home Assistant 设置。",
            "openZones": "打开“区域、标签和地点”。",
            "selectHome": "选择“家”区域。",
            "adjust": "如有需要，编辑地图位置、GPS 坐标或半径。",
            "save": "保存，然后返回 RUBISE 并刷新此清单。"
          },
          "phoneTracking": "2. 设置手机位置跟踪",
          "phoneTrackingIntro": "为了可靠地检测离开，Home Assistant 必须接收来自手机的后台位置更新。",
          "iphoneTitle": "iPhone／iPad",
          "iphoneInstall": "安装并登录 Home Assistant Companion App。",
          "iphoneAlways": "在 iOS 设置中，允许位置访问：始终。",
          "iphonePrecise": "保持开启“精确位置”。",
          "androidTitle": "Android",
          "androidInstall": "安装并登录 Home Assistant Companion App。",
          "androidAlways": "始终允许位置，并保持位置服务开启。",
          "androidBackground": "在 Companion App 中启用“后台位置”和“基于区域的跟踪”。",
          "confirmTracker": "确认手机出现在 Home Assistant 中。",
          "mapPrivacy": "离开布防可以使用在家／外出区域状态。只有实时设置地图标记才需要精确坐标。",
          "personSetup": "3. 创建或检查 Home Assistant 人员",
          "personIntro": "当一位家庭成员有多个追踪器时，建议使用 Home Assistant 人员。对于直接的手机离开行为，你也可以选择某个特定的 device_tracker。",
          "openPeopleSettings": "打开 Home Assistant 人员设置",
          "personCaution": "提示：如果某个人员包含静止的追踪器（例如 Wi-Fi 或路由器在场），Home Assistant 可能会让该人员保持“在家”的时间比手机 GPS 追踪器更长。",
          "createProfile": "4. 选择 RUBISE 何时请求布防",
          "createProfileIntro": "选择与你家庭日常习惯相符的触发方式。",
          "specificExample": "所选人员离开家，宽限时间结束，然后 RUBISE 请求离家布防。除非被添加为“不要布防”条件，否则其他家庭成员不会阻止这一点。",
          "anyExample": "第一个离开家的所选人员或手机即可启动该配置。",
          "everyoneExample": "RUBISE 会等到所有所选人员都离开，才开始宽限时间。",
          "anyWarning": "只要有任何一位所选人员，即使还有其他人在家，也可以触发布防。请谨慎使用。",
          "safetyBehavior": "5. 手机离开之后会发生什么",
          "lifecycle": "手机在家 → 手机离开 Home Assistant 家区域 → 宽限时间开始 → RUBISE 检查安全条件 → RUBISE 请求一次常规布防。",
          "graceExplanation": "宽限时间：在布防之前等待，使短暂走出区域或很快回到家都不会布防警报。可选的过期在家验证可以请求兼容的 Companion App 手机提供一次新的更新，但只有真正的从在家到外出的状态变化才能启动布防。",
          "alreadyArmedProtection": "已布防保护：RUBISE 仅在警报处于撤防状态时才会请求自动布防。",
          "manualDisarmProtection": "手动撤防保护：自动离开布防之后，手动撤防会阻止再次尝试，直到此人回到家并再次离开。",
          "safeTest": "6. 在启用真实布防之前先测试",
          "realWorldTest": "受控的真实环境测试",
          "realSteps": {
            "enableAfterSafe": "仅在安全测试通过后才启用此功能。",
            "shortGrace": "设置一个较短的临时宽限时间，例如 1 分钟。",
            "disarmed": "确保警报处于撤防状态，并且你可以正常撤防。",
            "leave": "带着所选手机离开家区域。",
            "confirm": "在家区域外等待，直到宽限时间结束，并确认 RUBISE 请求了所选的布防模式。",
            "disarm": "返回，或使用授权的手动凭据撤防。",
            "noSecondArm": "确认在手机保持外出期间，不会出现第二次自动布防请求。"
          },
          "realCaution": "当有人可能会被警报布防吓到时，请不要运行真实的离开测试。",
          "troubleshooting": "7. 常见问题",
          "reliabilityRefresh": "当兼容的 Companion App 手机看似卡在“在家”状态时，可选的过期在家验证可以请求它提供一次新的更新。刷新响应本身绝不会布防警报。",
          "androidPrecise": "保持开启精确位置。",
          "androidSingleAccurate": "启用“单次精确位置”传感器，并避免设置过于严格的精度要求。",
          "androidNotifications": "允许通知，以便静默的位置刷新命令能到达应用。",
          "androidBattery": "为 Home Assistant 应用停用电池优化，或将其设置为不受限制。",
          "androidBackgroundData": "允许 Home Assistant 应用使用后台移动数据。",
          "androidChecklist": "Android 清单",
          "iosChecklist": "iPhone／iPad 清单",
          "iosBackgroundRefresh": "在可用的情况下，保持开启“后台应用刷新”。",
          "iosNotifications": "允许来自 Home Assistant 应用的通知。",
          "remoteAccess": "确认在离开 Wi-Fi 时，仍可远程访问 Home Assistant。",
          "remoteAccessWarning": "如果更新在 Wi-Fi 下正常，但离开 Wi-Fi 后不正常，请检查 Companion App 的外部 URL、Home Assistant Cloud 或远程访问、移动数据权限，以及 TLS/SSL 连接。",
          "refreshTroubleshooting": "刷新为何可能不起作用",
          "refreshTroubleshootingIntro": "RUBISE 可以请求 Companion App 提供位置更新。手机、操作系统、网络和应用权限仍可能拒绝、延迟或跳过该更新。只有在 Home Assistant 收到新的追踪器状态之后，RUBISE 才会采取行动。",
          "refreshTarget": "刷新命令目标",
          "refreshTargetUnavailable": "当前没有为此配置解析出兼容的 Companion App notify 目标。",
          "refreshWatchedEntities": "受监视的追踪器响应",
          "refreshWatchedUnavailable": "尚未解析出支持刷新的追踪器。",
          "directServiceIntro": "若要验证 Home Assistant Companion 本身是否响应，请在 Home Assistant 的“开发者工具”→“服务”中运行以下内容：",
          "directServiceAfter": "运行之后，请检查设备追踪器是否更新、Companion 最后更新触发是否变为“推送通知”，以及手机在离开 Wi-Fi 时能否访问 Home Assistant。",
          "directServiceNeedsProfile": "创建或选择一个配置，即可为其移动目标生成准确的 Home Assistant 服务调用。"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "手机从未离开“在家”",
            "body": "请检查后台位置权限、Companion App 位置跟踪、Android 的基于区域的跟踪、iPhone 的“始终”和“精确位置”、所选实体，以及手机外出时 Home Assistant 是否接收到更新。"
          },
          "markerMissing": {
            "title": "手机标记未出现在地图上",
            "body": "追踪器可能只发送区域名称，而不是精确坐标。离开布防仍可使用在家／外出状态。"
          },
          "personStaysHome": {
            "title": "手机离开后，人员仍显示“在家”",
            "body": "该人员可能使用了静止的追踪器，例如 Wi-Fi、蓝牙或路由器在场。请直接选择手机的 device_tracker，以获得针对手机的离开行为。"
          },
          "needsAttention": {
            "title": "配置显示“需要关注”",
            "body": "请打开配置状态详情。RUBISE 应显示确切的问题，例如实体缺失、实体不可用、更新过旧、缺少家区域、条件无效，或警报状态不符合条件。"
          },
          "didNotArm": {
            "title": "没有布防",
            "body": "请检查：RUBISE 启动之后是否发生了真正的从在家到外出的转换、宽限时间是否已结束、警报是否处于撤防状态、是否没有“不要布防”条件匹配、位置数据是否是新的，以及所选模式是否通过了常规布防检查。"
          }
        },
        "liveMap": {
          "action": "实时位置测试",
          "actionShort": "实时测试",
          "openForProfile": "打开此配置的实时位置测试",
          "title": "实时家区域测试",
          "description": "验证手机离开布防所使用的 Home Assistant 家区域和实时设备位置。",
          "safetyNote": "这只是一个实时诊断视图。它绝不会更改警报状态，RUBISE 也不会存储位置历史。",
          "trackedOnly": "仅已跟踪的设备",
          "allLocationDevices": "所有具备位置功能的 HA 设备",
          "deviceScope": "位置设备范围",
          "homeZone": "家区域",
          "devices": "设备和跟踪状态",
          "available": "可用",
          "unavailable": "不可用",
          "needsAttention": "需要关注",
          "radius": "半径",
          "sourceHomeAssistant": "来源：Home Assistant",
          "centerConfigured": "已配置中心点",
          "coordinatesHidden": "坐标在 RUBISE 诊断中已隐藏。",
          "homeZoneNeedsAttention": "Home Assistant 尚未提供可用的家区域位置和半径。",
          "liveDiagnosticOnly": "仅实时诊断",
          "diagnosticOnly": "仅为可视化诊断。离开布防仍以 Home Assistant 实体状态为准。",
          "coordinatesAvailable": "坐标可用",
          "coordinatesUnavailable": "坐标不可用",
          "mapPreviewLimited": "地图预览受限",
          "nativeRendererUnavailable": "原生地图渲染器不可用",
          "fallbackDiagram": "家区域位置示意图",
          "retryRenderer": "重试地图渲染器",
          "copySafeDiagnostics": "复制安全诊断信息",
          "copied": "已复制",
          "refreshState": "刷新实时状态",
          "profileSelector": "测试配置",
          "allProfiles": "所有配置",
          "trackedByRubise": "由 RUBISE 跟踪",
          "trackedByProfile": "由{profile}跟踪",
          "diagnosticsOnly": "仅诊断",
          "lastUpdated": "最后更新",
          "updatedSeconds": "{seconds}秒前更新",
          "updatedMinutes": "{minutes}分钟前更新",
          "updatedHours": "{hours}小时前更新",
          "updatedDays": "{days}天前更新",
          "unknownAge": "最后更新时间未知",
          "accuracy": "精度 +/- {meters} 米",
          "notStored": "实时位置仅在此设置预览中显示，RUBISE 不会存储。",
          "noProfiles": "尚未配置已启用的手机离开配置。",
          "noEntities": "在此选择下没有可见的具备位置功能的实体。",
          "noMarkerExplanation": "离开布防仍可使用在家／外出状态，但没有可用的实时标记。",
          "visualOnly": "诊断示意图",
          "insideVisual": "视觉上位于家区域内",
          "outsideVisual": "视觉上位于家区域外",
          "mapUnavailable": "地图预览不可用。手机离开布防不受影响。",
          "diagnosticListAvailable": "实时诊断列表仍然可用，也不会执行任何警报操作。",
          "readinessResult": "就绪结果",
          "simulationResult": "离开模拟",
          "unnamedProfile": "未命名的配置",
          "stale": "已过期",
          "states": {
            "home": "在家",
            "not_home": "外出",
            "away": "外出",
            "unknown": "未知",
            "unavailable": "不可用",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "历史快照",
          "historicalDiagnosticSnapshot": "历史诊断快照。Home Assistant 实时状态仍为准。",
          "takeoverPending": "此设备已于{{time}}验证了来自另一位 Home Assistant 用户的重新连接。没有转移任何权限。请查看该账户，如果此变更并不在预期之内，请撤销此注册。",
          "orphanedTransport": "无法自动删除被替换的 Home Assistant 移动应用传输。它没有任何 RUBISE 权限；请在维护期间移除旧的 Home Assistant 设备条目。",
          "denyRoleRequest": "拒绝角色请求",
          "roleRequestPending": "请求的角色：{{role}}。在设备设置中解决此请求之前，警报控制已暂停。",
          "denyRoleConfirm": "要拒绝对{{role}}的请求吗？当前已批准的角色和设备注册将被保留。"
        },
        "graceRadiusSummary": "+ {distance} {unit}地图余量",
        "units": {
          "meters": "米",
          "feet": "英尺",
          "metersShort": "米",
          "feetShort": "英尺"
        },
        "behavior": {
          "autoArm": "自动布防",
          "quickArmPrompt": "发送快速布防通知",
          "monitorOnly": "仅监控",
          "help": "选择在离开宽限时间结束且所有安全检查通过之后会发生什么。"
        },
        "noNotificationDestination": "尚未配置通知设备。",
        "quickArm": {
          "title": "快速布防通知",
          "description": "向离开的人发送一个通知按钮，而不是自动布防。",
          "requirePin": "需要 PIN",
          "noPin": "不需要 PIN",
          "noPinWarning": "免 PIN 快速布防允许此设备无需输入 PIN 即可请求所选的布防模式。仅用于受信任的个人设备。",
          "noPinAck": "我了解在当前离开事件期间，此受信任设备无需 PIN 即可请求此布防模式。"
        },
        "confirmation": {
          "title": "布防确认",
          "description": "选择在离开布防请求成功或被阻止之后，由谁接收结果。",
          "phoneArmingDevices": "所有启用手机布防的手机",
          "initiatorOnly": "仅离开的设备或发起设备",
          "initiatorPlusSelected": "离开的设备或发起设备，外加所选接收者",
          "selectedRecipients": "仅所选接收者",
          "allEnabledDevices": "所有已启用的通知设备"
        },
        "blockedRoute": {
          "off": "关",
          "initiatorOnly": "仅离开的设备或发起设备",
          "fallback": "所选的备用接收者"
        },
        "notificationRouting": {
          "title": "通知路由",
          "description": "选择 RUBISE 将此配置的快速布防提示和离开布防结果发送到哪里。",
          "required": "此配置需要先设置通知目标，才能启用。",
          "help": "自动布防和快速布防配置始终会通知受影响的离开设备或所选路由。仅监控的配置可以保持静默。",
          "enabledDevices": "个已启用的设备"
        },
        "reliability": {
          "title": "位置可靠性",
          "description": "针对因 Home Assistant 未收到近期更新而看似卡在“在家”状态的手机，提供可选检查。这些检查本身绝不会布防。",
          "summary": "过期检查{minutes}分钟",
          "staleHomeVerification": "验证过期的在家更新",
          "staleHomeHelp": "当所选手机仍在家但最近没有更新时，RUBISE 可以请求一台兼容的 Companion App 设备提供新的位置更新。",
          "maxHomeAgeMinutes": "在家更新的最大时效（分钟）",
          "minRefreshIntervalMinutes": "最小刷新间隔（分钟）",
          "responseWindowSeconds": "响应窗口（秒）",
          "lateWindowMinutes": "迟到响应窗口（分钟）",
          "wifiHint": "将 Wi-Fi 断开用作刷新提示",
          "wifiHintHelp": "仅为可选提示。Wi-Fi 状态变化可能会请求手机提供新的更新，但绝不会被视为离开。",
          "wifiStatusEntity": "Wi-Fi 状态实体",
          "wifiHintNotice": "请使用表示 Wi-Fi 连接状态的二进制传感器或辅助工具。这绝不是布防触发条件。",
          "notifyOnStale": "在家更新变得过期时通知",
          "notifyOnRefreshFailure": "刷新请求失败时通知",
          "notifyOnRecovery": "过期的追踪器恢复时通知",
          "requestLocationUpdate": "请求手机位置更新",
          "testAction": "测试可靠性",
          "testResult": "可靠性测试",
          "refreshResult": "位置刷新请求",
          "refreshRequested": "已请求 Companion 位置更新。最多等待{seconds}秒以获取及时的追踪器更新；之后仍会关联迟到的响应。",
          "diagnosticOnly": "刷新结果仅用于诊断。布防仍需要一次正常的从在家到外出的状态变化。",
          "fullTestAction": "运行完整的 Companion 位置刷新测试",
          "fullTestRunning": "正在运行完整的刷新测试。这最多可能等待{seconds}秒，以获取及时的追踪器响应。",
          "target": "目标：{target}",
          "commandLabel": "命令：{command}",
          "stagePreflight": "预检",
          "stageNotify": "notify 服务调用",
          "stageReceipt": "Companion 回执",
          "stageUpdateTrigger": "最后更新触发",
          "stageTracker": "追踪器更新",
          "stageResult": "结果",
          "stagePassed": "通过",
          "notifyAccepted": "已由 Home Assistant 通过{service}接受。",
          "receiptRequested": "已请求回执。通知历史会显示是否有 Companion 回执事件与此命令匹配。",
          "receiptNotRequested": "未对此目标请求回执。",
          "triggerEntitiesWatched": "正在监视{count}个可能的最后更新触发传感器。",
          "triggerUnavailable": "没有安全地与此配置关联的 Companion 最后更新触发传感器。",
          "trackerTimely": "追踪器在{seconds}秒后的及时窗口内已更新。",
          "trackerLate": "追踪器在{seconds}秒后迟到更新。",
          "noTimelyResponse": "在{seconds}秒内未观察到追踪器更新。仍会监视迟到的响应。",
          "noResponse": "在{minutes}分钟的迟到响应窗口到期之前，未观察到追踪器更新。",
          "waitingForTracker": "正在等待最多{seconds}秒，以获取及时的追踪器更新。",
          "watchedTrackers": "受监视的追踪器响应实体：{entities}"
        },
        "history": {
          "title": "手机离开活动历史",
          "description": "最近的手机离开布防决策、追踪器更新、刷新请求、宽限时间和布防结果。此日志仅用于诊断，绝不会控制布防。",
          "unavailable": "手机离开活动历史暂时不可用。",
          "capacityWarning": "由于达到了安全上限，较早的手机离开活动记录已被清理。",
          "retention": "保留时间",
          "retentionHelp": "记录会在所选保留期之后自动清理。",
          "days": "{count}天",
          "coordinatePolicy": "坐标快照",
          "coordinatePolicyHelp": "默认为无。近似和精确快照是可选的故障排除数据，绝不会显示在批量历史、通知或日志中。",
          "detailedUpdates": "记录详细的追踪器更新",
          "detailedUpdatesHelp": "启用后，除摘要活动之外，还会保留有意义的追踪器更新观察记录。",
          "coordinateScope": "坐标采集范围",
          "profileSection": "活动历史",
          "profileSectionHelp": "选择此配置是否记录额外的追踪器更新，或覆盖全局坐标快照策略。",
          "profileDetailedUpdates": "为此配置记录详细更新",
          "profileDetailedUpdatesHelp": "在诊断某一部手机或某个人时使用，无需为每个配置启用详细采集。",
          "profileCoordinatePolicy": "配置的坐标快照策略",
          "profileCoordinatePolicyHelp": "“全局”使用系统范围的手机离开活动历史设置。",
          "clearConfirm": "要清除手机离开活动历史吗？警报历史、通知历史和配置设置不受影响。",
          "retry": "重试",
          "downloadSnapshot": "下载历史快照",
          "downloadSnapshotFailed": "无法下载手机离开活动历史快照。",
          "downloadSnapshotPrivacy": "此诊断快照仅包含安全的批量历史视图。不包含精确坐标、PIN、标签、凭据、通知令牌和原始追踪器载荷。",
          "clear": "清除活动历史",
          "loadMore": "加载更多",
          "noRecords": "没有符合此视图的手机离开活动记录。",
          "unknownProfile": "未知配置",
          "noReason": "未记录额外的原因。",
          "coordinatesStored": "已存储坐标快照",
          "coordinatesHidden": "无坐标快照",
          "coordinatesHiddenHelp": "此记录的坐标已停用、Home Assistant 无法提供，或被策略隐藏。",
          "coordinateSnapshotVisible": "坐标快照仅在此详情视图中可见，因为它已被明确启用。",
          "ranges": {
            "1": "过去 24 小时",
            "7": "过去 7 天",
            "30": "过去 30 天",
            "90": "过去 90 天"
          },
          "filters": {
            "timeRange": "时间范围",
            "profile": "配置",
            "entity": "人员或追踪器",
            "category": "类别",
            "outcome": "结果",
            "detailLevel": "详细程度",
            "coordinates": "坐标",
            "allProfiles": "所有配置",
            "allEntities": "所有人员和追踪器",
            "allCategories": "所有类别",
            "allOutcomes": "所有结果",
            "allDetails": "摘要和详细",
            "allCoordinates": "所有坐标状态",
            "withCoordinates": "含坐标快照",
            "withoutCoordinates": "不含坐标快照",
            "clear": "清除筛选"
          },
          "summary": {
            "total": "共{count}条",
            "success": "{count}条成功",
            "failure": "{count}条失败",
            "blocked": "{count}条已阻止",
            "cancelled": "{count}条已取消",
            "with_coordinates": "{count}条含坐标"
          },
          "categories": {
            "tracker": "追踪器",
            "refresh": "位置刷新",
            "episode": "离开事件",
            "grace": "宽限时间",
            "arm": "布防请求",
            "quick_arm": "快速布防",
            "profile": "配置",
            "system": "系统"
          },
          "outcomes": {
            "success": "成功",
            "failure": "失败",
            "blocked": "已阻止",
            "skipped": "已跳过",
            "cancelled": "已取消",
            "info": "信息",
            "pending": "待处理",
            "no_timely_response": "无及时响应",
            "no_response": "无响应"
          },
          "detailLevels": {
            "summary": "摘要",
            "detailed": "详细"
          },
          "coordinatePolicies": {
            "global": "使用全局设置",
            "none": "不存储坐标",
            "approximate": "存储近似快照",
            "exact": "存储精确快照"
          },
          "coordinateScopes": {
            "significant": "仅重要事件",
            "detailed": "摘要和详细更新"
          },
          "events": {
            "tracker_state_changed": "追踪器状态已更改",
            "tracker_update_observed": "已观察到追踪器更新",
            "tracker_stale_detected": "追踪器已过期",
            "tracker_recovered": "追踪器已恢复",
            "wifi_hint_detected": "检测到 Wi-Fi 离开提示",
            "wifi_hint_ignored": "已忽略 Wi-Fi 离开提示",
            "location_refresh_planned": "已计划位置刷新",
            "location_refresh_preflight_blocked": "位置刷新预检被阻止",
            "location_refresh_requested": "已请求位置刷新",
            "location_refresh_accepted": "位置刷新已接受",
            "location_refresh_failed": "位置刷新失败",
            "location_refresh_receipt_confirmed": "位置刷新回执已确认",
            "location_refresh_command_accepted": "位置刷新命令已接受",
            "location_refresh_command_failed": "位置刷新命令失败",
            "location_refresh_update_trigger_observed": "已观察到位置更新触发",
            "location_refresh_tracker_response_timely": "已观察到及时的追踪器响应",
            "location_refresh_tracker_response_late": "已观察到迟到的追踪器响应",
            "location_refresh_no_timely_response": "无及时响应",
            "location_refresh_command_received_no_tracker_yet": "命令已收到，正在等待追踪器",
            "location_refresh_phone_ack_no_tracker_update": "手机已确认，但追踪器未更新",
            "location_refresh_no_phone_ack": "手机无确认",
            "location_refresh_no_response_final": "迟到窗口到期前无响应",
            "location_refresh_paused_alarm_not_disarmed": "由于警报未处于撤防状态，位置刷新已暂停",
            "location_refresh_response_fresh": "已观察到新的位置更新",
            "location_refresh_response_late": "已观察到迟到的位置更新",
            "location_refresh_no_response": "位置刷新无响应",
            "departure_episode_started": "离开事件已开始",
            "departure_grace_started": "离开宽限时间已开始",
            "departure_grace_cancelled": "离开宽限时间已取消",
            "departure_grace_completed": "离开宽限时间已完成",
            "quick_arm_prompt_sent": "快速布防提示已发送",
            "quick_arm_action_used": "快速布防操作已使用",
            "auto_arm_requested": "已请求自动布防",
            "arm_request_accepted": "布防请求已接受",
            "arm_request_blocked": "布防请求已被阻止",
            "arm_request_failed": "布防请求失败",
            "arm_request_skipped_already_armed": "由于警报已处于布防状态，布防请求已跳过",
            "profile_paused": "配置已暂停",
            "profile_resumed": "配置已恢复",
            "profile_needs_attention": "配置需要关注",
            "history_capacity_cleanup": "历史容量清理"
          },
          "detailTitle": "手机离开活动详情",
          "detail": {
            "event": "事件",
            "time": "时间",
            "outcome": "结果",
            "profile": "配置",
            "entity": "人员或追踪器",
            "state": "状态变化",
            "category": "类别",
            "detailLevel": "详细程度",
            "reason": "原因",
            "coordinates": "坐标快照",
            "safeSummaryParams": "安全摘要数据",
            "safeDiagnostics": "安全诊断信息",
            "privacyNote": "此详情视图绝不会存储 PIN、标签、凭据、通知令牌或原始追踪器载荷。只有在明确启用时才会显示坐标快照。"
          },
          "disabledNotice": "手机离开活动历史已暂停。手机离开布防仍可正常工作，但不会记录新的诊断活动。",
          "enabled": "记录手机离开活动历史",
          "enabledHelp": "为在家状态变化、刷新请求、宽限时间和离开布防结果保留一份简短的诊断历史。",
          "longRetentionConfirm": "较长的保留时间可能会暴露家庭的日常规律，并使存储快速增长。要继续使用此保留期吗？",
          "exactCoordinatesConfirm": "精确的位置快照可能会暴露家庭的出行规律，并会本地存储直到被清理。要启用精确坐标存储吗？",
          "viewOnMap": "在家区域测试地图上查看",
          "open": "打开活动历史",
          "modalTitle": "手机离开活动历史",
          "modalDescription": "查看近期的追踪器更新、刷新请求、宽限时间和离开布防结果，而无需在主页面加载完整日志。",
          "settings": "历史设置",
          "advancedFilters": "筛选",
          "calendarView": "日历视图",
          "monthPrevious": "上个月",
          "monthNext": "下个月",
          "calendarUnavailable": "日历视图暂时不可用。",
          "coordinateMarker": "{count}个位置",
          "selectedDay": "所选日期：{day}",
          "noActivityForDay": "此日没有记录手机离开活动。",
          "lastActivity": "最近活动",
          "noRecentActivity": "没有近期活动",
          "viewActivity": "查看活动",
          "closeDetail": "关闭详情",
          "weekdays": {
            "sun": "周日",
            "mon": "周一",
            "tue": "周二",
            "wed": "周三",
            "thu": "周四",
            "fri": "周五",
            "sat": "周六"
          }
        },
        "warning": {
          "title": "手机位置可能有延迟",
          "body": "手机离开布防依赖于 Home Assistant 的在家状态更新。由于电池、移动数据、操作系统或 Companion App 的限制，手机可能会延迟后台 GPS 更新。在依赖此功能之前，请用你自己的手机测试。",
          "learnMore": "打开设置和测试指南",
          "dismissForever": "不再提示",
          "dismissConfirmBody": "要隐藏此手机离开布防可靠性警告吗？你可以在“系统”>“界面设置”中再次显示它。"
        },
        "departureSystem": {
          "peerRefresh": "有人离开时，请其他手机提供最新位置",
          "peerRefreshHelp": "宽限时间结束后，布防最多会等待 60 秒以获取它们的回复。已关闭位置更新的手机绝不会被询问。",
          "state": {
            "home": "在家",
            "away": "外出",
            "unknown": "未知",
            "absent": "缺席"
          },
          "unknownPhone": "一部手机",
          "wifiModes": {
            "wifi_only": "仅 Wi-Fi",
            "wifi_or_location": "Wi-Fi 或位置",
            "wifi_and_location": "Wi-Fi 和位置（最安全）"
          },
          "householdTitle": "家庭检查",
          "reportingZones": "仅区域更新",
          "createdOn": "创建于{name}",
          "reportingOff": "位置更新已关闭",
          "exempt": "忽略家庭检查",
          "extraPeople": "同时计入这些人：",
          "reportingInterval": "每{minutes}分钟更新",
          "homeNetworks": "{count}个家庭 Wi-Fi 网络",
          "departureGrace": "离开范围：{meters}米",
          "wifiArming": "家庭 Wi-Fi 布防",
          "exemptLabel": "即使其他人在家也布防",
          "wifiGrace": "离开家庭 Wi-Fi 的分钟数",
          "unknownAsHome": "将位置未知的成员视为在家",
          "wifiOnlyAckRequired": "保存之前，请确认“仅 Wi-Fi”警告。",
          "exemptAckRequired": "保存之前，请确认家庭检查警告。",
          "wifiOnlyAck": "我了解仅凭 Wi-Fi 布防的风险",
          "exemptAck": "我了解此规则可能会在屋内有人时布防警报",
          "unknownAsHomeWarning": "如果开启此项，已关机或离线的手机会阻止每一条离开规则。",
          "exemptHelp": "为此规则跳过家庭检查。仅用于在家布防或夜间布防模式。",
          "householdOffWarning": "家庭检查已关闭：每条规则各自布防，即使还有其他人在家。",
          "wifiArmingHelp": "当{name}离开你的家庭 Wi-Fi 时会上报。RUBISE 仍会做出决定，并执行每一项家庭检查。",
          "wifiOnlyWarning": "Wi-Fi 可能因多种原因断开，例如路由器重启或信号微弱。仅使用 Wi-Fi 时，宽限时间是唯一的保护。",
          "householdHelp": "只要 RUBISE 跟踪的其他任何人在家，离开规则就不会布防。受规则监视的每个人都会计入，加上你在此勾选的人员。"
        },
        "pausedAbsent": "已暂停：缺席"
      },
      "operationalStates": {
        "active": "就绪",
        "suspended": "已挂起",
        "needs_attention": "需要关注",
        "invalid": "无效"
      },
      "issues": {
        "invalid_name": "名称无效",
        "invalid_alarm_action": "警报操作无效",
        "days_required": "请至少选择一个工作日",
        "action_target_removed": "某个操作目标已被移除",
        "invalid_time": "计划时间无效",
        "approval_schedule_changed": "计划更改撤销了批准",
        "recipe_changed_while_suspended": "配方在挂起期间发生了更改",
        "approval_required": "需要管理员批准",
        "approval_revoked": "管理员批准已被撤销",
        "action_target_purged": "某个操作目标已被永久删除",
        "invalid_timezone": "时区不是有效的 IANA 时区",
        "scheduled_disarm_not_allowed": "尚未明确允许计划撤防",
        "legacy_pin_migration_review_required": "移除旧版存储的 PIN 权限之后，需要进行审核",
        "action_required": "请至少添加一个操作",
        "invalid_start_time": "开始时间无效",
        "action_target_disabled": "某个操作目标已被停用",
        "invalid_mode_filter": "警报模式限制无效",
        "id_required": "缺少配方标识符",
        "invalid_trigger_state": "不支持某个触发状态",
        "invalid_action": "操作定义无效",
        "trigger_states_required": "请至少选择一个警报状态或传感器提醒规则",
        "invalid_json_payload": "操作数据不是有效的 JSON",
        "json_payload_must_be_object": "操作数据必须是 JSON 对象",
        "invalid_event_action": "自定义事件操作无效",
        "invalid_service_action": "Home Assistant 服务操作无效",
        "too_many_actions": "配方包含的操作过多",
        "action_payload_too_large": "操作数据超出大小限制",
        "no_end_action": "结束时间需要明确的结束操作",
        "missing_event_type": "自定义事件名称缺失或无效",
        "manual_action_acknowledgement_required": "兼容性操作需要管理员确认",
        "invalid_days": "日期无效",
        "invalid_delay_seconds": "延迟无效",
        "invalid_cooldown_seconds": "冷却时间无效",
        "invalid_date_range": "日期范围无效",
        "invalid_time_window": "时间窗口无效",
        "invalid_random_offset": "随机偏移无效",
        "invalid_recurrence": "重复设置无效",
        "nobody_home_requires_arm": "无人在家检查仅用于布防",
        "invalid_sensor_alert_rule_ids": "某条关联的传感器提醒规则无效",
        "too_many_sensor_alert_rules": "最多可关联 16 条传感器提醒规则"
      },
      "confirmDelete": "要删除{{name}}吗？其运行时状态也将被移除。",
      "testUnnamedRecipe": "此配方",
      "testLiveConfirm": "这是对{{name}}的实际测试，将执行{{count}}个真实操作。它可能会操作所连接的设备或改变警报状态。要继续吗？",
      "time": {
        "automaticTimezone": "自动使用 Home Assistant 的时间（{{timezone}}）。时区和 12／24 小时制显示的更改无需编辑此计划即可生效。"
      },
      "dateRange": {
        "from": "从",
        "to": "到",
        "label": "限定日期",
        "badge": "{{start}} – {{end}}",
        "help": "仅在这两个日期之间运行，然后自动关闭。"
      },
      "results": {
        "skipped_by_user": "已跳过",
        "cooldown_active": "冷却时间",
        "household_home": "有人在家",
        "householdHomeNamed": "{{name}}在家",
        "outside_schedule": "不在其日期或时间范围内",
        "mode_filter_inactive": "警报模式不匹配",
        "missed_while_offline": "Home Assistant 离线期间错过",
        "household_unavailable": "家庭在家状态不可用",
        "state_changed_during_delay": "延迟期间警报状态发生了变化",
        "household_unknown": "某位家庭成员的位置未知",
        "action_target_not_registered": "该设备尚未添加到“设备”→“警报操作”下",
        "action_target_unavailable": "设备不可用",
        "action_capability_changed": "设备不再支持此操作",
        "action_confirmation_required": "必须在配方中确认该操作",
        "action_target_excluded": "该设备已从警报操作中移除",
        "action_validation_failed": "操作设置不适合该设备",
        "incomplete_action": "有一个操作不完整",
        "service_call_timeout": "Home Assistant 未在规定时间内确认该操作"
      },
      "repeat": {
        "once": "一次",
        "date": "日期",
        "label": "重复",
        "weekly": "每周",
        "onceOn": "仅在{{date}}一次",
        "dateRequired": "请选择要运行的日期。",
        "onceHelp": "在此日期运行一次，然后自动关闭。之后你可以重新启用它。"
      },
      "runOnce": {
        "rearm": "再次开启",
        "badge": "仅运行一次",
        "label": "运行一次，然后关闭",
        "help": "在下一次成功运行之后自动关闭。需要再次使用时请重新启用。"
      },
      "skip": {
        "undo": "撤销跳过",
        "skipNext": "跳过下一次运行",
        "skipping": "正在跳过{{date}}"
      },
      "nobodyHome": {
        "badge": "无人在家",
        "label": "仅在无人在家时",
        "help": "使用“手机离开”中的家庭成员；如果没有，则使用每一位 Home Assistant 人员。如果有人在家，或无法检查在家状态，则不会布防。"
      },
      "randomOffset": {
        "badge": "随机 ±{{minutes}} 分钟",
        "label": "随机偏移（分钟）",
        "help": "将每个开始和结束时间每天随机偏移最多这么多分钟，使房子看起来不像是自动化的。0 表示关闭。"
      },
      "reactionLimits": {
        "title": "何时响应",
        "delay": "延迟（秒）",
        "delayBadge": "{{seconds}}秒后",
        "cooldown": "冷却时间（分钟）",
        "mode": "仅当布防模式为",
        "cooldownBadge": "冷却{{minutes}}分钟",
        "window": "仅在这些时间之间",
        "windowHelp": "该范围可以跨越午夜。",
        "modeHelp": "检查警报布防时所用的模式。",
        "delayHelp": "设置延迟后，只有在延迟结束时警报仍处于同一状态，操作才会运行。",
        "sensorAlertNote": "对于传感器提醒，模式是警报当前的模式，“仅在撤防时”会在警报撤防期间匹配。延迟之后，如果该响应仍处于开启状态并仍关联到规则，则操作会运行。"
      },
      "errors": {
        "invalid_recurrence": "请选择有效的重复设置。",
        "no_next_run": "没有可以跳过的即将运行。",
        "date_range_in_past": "该日期范围已经结束。",
        "invalid_delay_seconds": "延迟必须为 0 到 3600 秒。",
        "invalid_time_window": "请选择不同的开始和结束时间。",
        "once_date_in_past": "该日期和时间已经过去。",
        "invalid_cooldown_seconds": "冷却时间必须为 0 到 1440 分钟。",
        "invalid_random_offset": "随机偏移必须为 0 到 60 分钟。",
        "invalid_date_range": "请选择不晚于结束日期的开始日期。",
        "scheduler_unavailable": "计划器尚未运行。请稍后再试。",
        "nobody_home_requires_arm": "“仅在无人在家时”仅用于布防。",
        "smart_arm_rule_revision_conflict": "此规则已在别处被更改，例如在 RUBISE 应用中。请重新加载后再试。",
        "tag_is_personal": "这是某人的个人标签，因此不能执行操作。",
        "tag_already_used": "此列表中的另一个标签已在使用它。",
        "tag_not_in_home_assistant": "Home Assistant 中已没有此标签。",
        "alarm_step_not_allowed": "请在“警报”中选择警报要做什么，而不是作为操作添加。"
      },
      "tags": {
        "help": "用手机或警报面板扫描标签即可使用。标签无法证明是谁扫描的，因此撤防时会进行与“撤防”按钮相同的验证。",
        "empty": "还没有标签。为前门、床头柜或车库添加一个吧。",
        "add": "新标签",
        "neverUsed": "从未使用",
        "lastUsed": "上次使用：{{details}}",
        "alarmNone": "保持不变",
        "alarmSwitch": "未布防时布防，已布防时撤防",
        "alarmMode": "以此模式布防",
        "actionsAfterAlarm": "警报接受请求后执行的可选操作。",
        "homeAssistant": "同时启动 Home Assistant 自动化",
        "homeAssistantHelp": "Home Assistant 会获得一个同名标签，供您的自动化使用。",
        "who": "谁可以使用",
        "onPanel": "在警报面板上",
        "ask": "询问是谁",
        "anyone": "任何人",
        "onPanelHelp": "布防和撤防始终需要 PIN 或个人标签。",
        "anyoneWarning": "站在面板前的任何人都可以执行这些操作，其中一项会打开某些东西或运行脚本。",
        "people": "仅限这些人",
        "devices": "仅限这些设备",
        "noneIsAll": "不选择则允许全部。",
        "when": "何时可用",
        "onlyBetween": "仅在这些时间之间",
        "ends": "在某个日期后停止",
        "lastDay": "最后一天",
        "pause": "两次扫描的间隔（秒）",
        "link": "标签",
        "linkRubise": "RUBISE 贴纸或打印代码",
        "linkScanned": "您已有的贴纸或代码",
        "linkHomeAssistant": "Home Assistant 标签“{{name}}”",
        "replace": "更换丢失的标签",
        "replaceBody": "保存后，旧贴纸或打印代码将失效。之后请写入或打印新的。",
        "label": "贴纸和代码",
        "nothing": "请添加操作，或选择警报要做什么。",
        "start": {
          "title": "从模板开始",
          "good_night": "晚安",
          "leaving": "离家",
          "home": "我回来了",
          "lights": "灯光",
          "garage": "车库"
        },
        "nextScan": "下一次扫描时",
        "nextScanHelp": "在此添加操作后，标签会轮流执行：一次扫描执行上面的操作，下一次扫描执行这些操作。",
        "whenDisarming": "撤防时",
        "whenDisarmingHelp": "留空则执行与布防时相同的操作。",
        "notify": "使用时通知管理员",
        "notifyHelp": "管理员的手机会收到提醒，显示标签名称、使用者和地点。",
        "readers": "也可在这些读卡器上使用",
        "readersHelp": "如果标签会布防、撤防、打开某些东西或询问是谁，该人员需紧接着在读卡器上扫描自己的标签或手指。",
        "labelHelp": "打印此代码并贴在您要使用的地方。如果想写入 NFC 贴纸，请在应用的“工具 > 标签”中打开该标签。",
        "personalNote": "表明是谁的标签在“凭据管理”中。",
        "openCredentialManager": "打开“凭据管理”"
      }
    },
    "system": {
      "statistics": "统计",
      "sensors": "传感器",
      "zones": "区域",
      "alertRules": "提醒规则",
      "users": "用户",
      "uiSettings": "界面设置",
      "panelLanguage": "面板语言",
      "panelLanguageHelp": "适用于 RUBISE Home Alarm 和警报历史面板。通知设备保留各自的语言。",
      "ui": {
        "clockFormat": {
          "label": "时钟格式",
          "description": "控制 RUBISE Home Alarm 面板中时间的显示方式。计划的执行仍使用 Home Assistant 本地时间。",
          "options": {
            "auto": "自动",
            "24h": "24 小时制",
            "12h": "12 小时制"
          }
        }
      },
      "historyAppearance": {
        "title": "警报历史外观",
        "description": "选择原生警报历史面板使用的颜色主题。亮色和暗色模式仍会在警报历史中动态切换。",
        "theme": {
          "label": "警报历史主题",
          "description": "仅控制原生警报历史面板的颜色和视觉效果。",
          "options": {
            "blue": "蓝色／默认",
            "noir": "黑夜",
            "red": "红色",
            "gold": "金色",
            "green": "绿色",
            "pink": "粉色",
            "barebones": "极简"
          },
          "optionDescriptions": {
            "blue": "默认的 RUBISE 蓝色主题，暗色为蓝／靛蓝配色，亮色为青色配色。",
            "noir": "黑色和灰度配色，色调极少。",
            "red": "暗色为酒红色配色，亮色为猩红色配色。",
            "gold": "暗色为蜜金色配色，亮色为金黄色配色。",
            "green": "暗色为翡翠森林配色，亮色为青柠绿配色。",
            "pink": "暗色为树莓粉配色，亮色为草莓粉配色。",
            "barebones": "快速模式，具有完整的亮／暗配色，并减少阴影、发光、模糊、渐变和动画，适用于较慢的浏览器或墙面面板。"
          }
        },
        "themeUiElements": {
          "label": "主题化的事件颜色",
          "description": "选择事件类别控件是保持熟悉的颜色，还是与所选的历史主题相匹配。",
          "options": {
            "semantic": "保持事件颜色",
            "themed": "与所选主题匹配"
          },
          "optionDescriptions": {
            "semantic": "警报触发、已触发的传感器、传感器事件以及布防／撤防控件保持其熟悉的类别颜色。",
            "themed": "事件控件会适应所选主题，以获得更统一的外观。"
          }
        },
        "note": "这只会更改警报历史面板。它不会更改主配置面板或 Home Assistant 主题。"
      },
      "hideDisabledArmModes": "隐藏已停用的布防模式",
      "hideDisabledArmModesHelp": "仅在概览面板上显示已启用的模式",
      "sidebarPanels": "侧边栏面板",
      "configurationPanel": "RUBISE Home Alarm 配置面板",
      "configurationPanelHelp": "可通过“设置”>“设备与服务”>“RUBISE Home Alarm”>“配置”切换",
      "alarmHistoryPanel": "警报历史面板",
      "reloadIntegrationHelp": "重新加载集成以应用更改",
      "reloadIntegration": "重新加载集成",
      "reloadPanelVisibility": "应用面板可见性更改（会刷新页面）",
      "integratedRfBridge": "内置 RF Bridge",
      "integratedRfBridgeEnabled": "已启用内置 RF Bridge",
      "integratedRfBridgeEnabledHelp": "开启内部的配对、接收和 RF 注册表运行时。",
      "consumeExternalRfBridgeEvents": "外部 RF 事件接入已停用",
      "consumeExternalRfBridgeEventsHelp": "RUBISE 不再使用外部触发的 rf_bridge_* 事件。",
      "emitCompatRfBridgeEvents": "发出外部兼容性事件",
      "emitCompatRfBridgeEventsHelp": "将经过验证的内置 RF 活动发布为文档化的 rf_bridge_* 事件，供自动化和其他集成使用。",
      "createRfBinarySensors": "创建 RF 二进制传感器实体",
      "createRfBinarySensorsHelp": "将内置 RF 传感器公开为 Home Assistant 的 binary_sensor 实体。",
      "pairingWindowSeconds": "配对窗口秒数",
      "pairingWindowSecondsHelp": "学习窗口在进入宽限时间之前保持打开的时长。",
      "pairingSafetyEnabled": "已启用配对安全窗口",
      "pairingSafetyEnabledHelp": "在主配对窗口关闭之后，接受一段短暂的迟到突发宽限时间。",
      "pairingSafetySeconds": "配对安全窗口秒数",
      "pairingSafetySecondsHelp": "主学习窗口之后的迟到突发宽限时间长度。",
      "maxStoredBursts": "最大存储突发数",
      "maxStoredBurstsHelp": "限制用于诊断和导入上下文的保留突发缓冲区大小。",
      "integratedRuntime": "内置运行时",
      "standaloneCompatRuntime": "已停用的外部接入运行时",
      "pairedRfSensors": "已配对的 RF 传感器",
      "storedBursts": "已存储的突发",
      "externalPlatforms": {
        "title": "外部平台",
        "alarmEntity": "警报实体",
        "pinPolicy": "外部平台 PIN 策略",
        "pinPolicyHelp": "控制 Home Assistant 的 alarm_control_panel 服务调用在 HomeKit、Google Home 和其他外部平台上的行为。",
        "codeRequiredForArming": "布防需要代码",
        "enabledModes": "已启用的模式",
        "configureInHomeAssistant": "请在 Home Assistant 中配置 HomeKit 和 Google Home，而不是在此处。",
        "noPinWarning": "已为外部平台启用免 PIN 撤防。仅当你的 Home Assistant 实例、语音助手和网络完全可信时才使用此项。",
        "policies": {
          "armWithoutPin": "布防无需 PIN，撤防需要 PIN",
          "alwaysRequirePin": "始终需要 PIN",
          "noPinRequired": "允许无需 PIN 布防和撤防"
        }
      },
      "systemInfo": "系统信息",
      "haVersion": "Home Assistant 版本",
      "alarmState": "警报状态",
      "integration": "集成",
      "alwaysOn": "开",
      "officialLanguages": "官方语言",
      "funStyles": "趣味风格",
      "selectedLanguage": "所选语言：{{language}}",
      "description": "描述：{{description}}",
      "panelTabs": {
        "title": "面板选项卡",
        "description": "选择哪些配置选项卡显示在顶部导航中。隐藏某个选项卡不会停用该功能，也不会删除其设置。",
        "alwaysVisible": "始终可见",
        "showAll": "全部显示",
        "hideIntegrationManagers": "隐藏集成管理器",
        "errorCannotHideAll": "必须至少保留一个可配置的选项卡可见。",
        "errorInvalidTabs": "一个或多个选项卡 ID 无效。"
      },
      "smartCardSetup": {
        "title": "智能 RUBISE Home Alarm 卡片",
        "description": "在你的 Home Assistant 仪表板上设置现代的 RUBISE 警报卡片。默认的 Home Assistant 警报实体会继续在后台工作。",
        "profile": {
          "expert": {
            "title": "专家",
            "description": "仅注册卡片。如果你更喜欢自己编辑仪表板，这是最佳选择。",
            "action": "应用专家设置"
          },
          "recommended": {
            "title": "推荐",
            "description": "将 RUBISE 卡片添加到“概览”，并在受支持的情况下隐藏默认的 Home Assistant 警报卡片。",
            "action": "应用推荐设置"
          },
          "compatibility": {
            "title": "兼容",
            "description": "添加 RUBISE 卡片，同时仍保持默认的 Home Assistant 警报卡片可见。",
            "action": "应用兼容设置"
          }
        },
        "resource": {
          "title": "卡片资源",
          "register": "注册智能卡片资源",
          "installed": "已安装",
          "missing": "缺失",
          "needsReload": "需要重新加载",
          "manualRequired": "需要手动设置",
          "unknown": "未知"
        },
        "dashboard": {
          "title": "仪表板卡片",
          "add": "将 RUBISE 智能卡片添加到“概览”",
          "remove": "移除由 RUBISE 创建的卡片",
          "added": "已添加",
          "notAdded": "未添加",
          "alreadyExists": "已存在",
          "manualRequired": "需要手动设置",
          "target": "目标仪表板",
          "unknown": "未知"
        },
        "defaultCard": {
          "title": "默认的 Home Assistant 警报卡片",
          "hide": "隐藏默认的 Home Assistant 警报卡片",
          "show": "显示默认的 Home Assistant 警报卡片",
          "visible": "可见",
          "hidden": "已隐藏",
          "notSupported": "不支持",
          "manualRequired": "需要手动设置",
          "unknown": "未知",
          "description": "警报实体、自动化、服务和历史继续正常工作，但在受支持的情况下，会从自动生成的概览仪表板中隐藏默认卡片。"
        },
        "actions": {
          "check": "检查设置",
          "copyYaml": "复制手动卡片 YAML",
          "copyResource": "复制资源 URL",
          "copied": "已复制",
          "openHelp": "打开设置帮助"
        },
        "manual": {
          "title": "手动设置",
          "description": "如果 Home Assistant 无法安全地自动更新仪表板，请使用这些详细信息。"
        },
        "result": {
          "applied": "智能卡片设置已应用。",
          "expertApplied": "专家智能卡片设置已应用。",
          "recommendedApplied": "推荐的智能卡片设置已应用。",
          "compatibilityApplied": "兼容的智能卡片设置已应用。",
          "resourceRegistered": "智能卡片资源已注册。",
          "cardAdded": "RUBISE 卡片已添加到“概览”。",
          "cardRemoved": "已移除由 RUBISE 创建的卡片。",
          "defaultHidden": "默认的 Home Assistant 警报卡片已隐藏。",
          "defaultShown": "默认的 Home Assistant 警报卡片已显示。",
          "noDuplicate": "此仪表板上已存在 RUBISE Home Alarm 卡片。",
          "notManaged": "此卡片不是由 RUBISE 创建的，不会被自动移除。",
          "manualFallback": "无法自动设置。你仍可手动添加该卡片。",
          "notSafe": "无法安全地更改此仪表板，因此未做任何自动更改。",
          "reloadRequired": "已注册",
          "copied": "已复制",
          "copyFailed": "复制失败。",
          "statusFailed": "无法检查设置状态。",
          "actionFailed": "智能卡片设置操作失败。",
          "ok": "完成。",
          "registered": "智能卡片资源已注册。",
          "updated": "智能卡片资源已更新。",
          "removed": "已移除由 RUBISE 创建的卡片。",
          "hidden": "默认的 Home Assistant 警报卡片已隐藏。",
          "visible": "默认的 Home Assistant 警报卡片已显示。",
          "notFound": "未找到由 RUBISE 创建的卡片。",
          "addFailed": "无法自动添加 RUBISE 卡片。",
          "manualRequired": "需要手动设置。",
          "targetViewMissing": "未找到目标仪表板视图。",
          "entityNotFound": "在实体注册表中未找到警报实体。",
          "notManagedOrEdited": "由 RUBISE 创建的卡片已被编辑或无法验证，因此未被自动移除。",
          "defaultNotHiddenCardMissing": "由于无法先验证 RUBISE 卡片，默认卡片未被隐藏。",
          "invalidProfile": "未知的智能卡片设置配置。"
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "警报卡片",
          "description": "在专用的“警报卡片”选项卡中自定义 RUBISE 警报卡片和仪表板设置。",
          "open": "打开警报卡片"
        }
      },
      "guidedSetup": {
        "title": "设置向导",
        "heading": "运行警报设置向导",
        "description": "随时查看核心警报设置清单：用户、区域、传感器、布防模式、通知、操作目标、历史以及智能警报卡片。",
        "run": "运行设置向导",
        "lastCompleted": "上次完成：{{time}}",
        "never": "从未"
      },
      "warnings": {
        "title": "警告",
        "phoneDepartureReliability": "手机离开布防可靠性警告",
        "phoneDepartureReliabilityHelp": "如果黄色的设置警告已在手机离开布防页面中被忽略，请重新显示它。",
        "showPhoneDepartureReliabilityAgain": "再次显示警告"
      },
      "storageHealth": {
        "status": "状态",
        "needsAttention": "需要关注",
        "valid": "有效",
        "schema": "模式",
        "issues": "问题",
        "validate": "立即验证",
        "notCommitted": "未提交",
        "title": "存储健康",
        "classification": "分类",
        "lastMigration": "上一次旧版桥接",
        "committed": "已提交并验证",
        "openRecovery": "打开备份和恢复",
        "downloadDiagnostics": "下载安全诊断信息",
        "loadFailed": "存储健康暂时不可用。",
        "description": "对 RUBISE 实时存储的只读验证。验证绝不会重写、重置或迁移数据。",
        "recommended": "推荐",
        "categories": {
          "access": "存储访问",
          "integrity": "存储完整性",
          "general": "存储验证",
          "schema": "模式或迁移",
          "orphaned": "孤立或旧版数据"
        },
        "unknownIssue": "RUBISE 发现了需要审核的存储状况。",
        "guidance": {
          "access": "请检查 Home Assistant 的存储权限和可用磁盘空间，然后再次验证。",
          "orphaned": "停用之前请先查看该项目。不要仅根据名称就移除实时存储。",
          "schema": "请先创建备份，然后在更改或停用存储之前查看迁移诊断信息。",
          "integrity": "如果验证持续失败，请下载安全诊断信息，并还原一个已知良好的备份。",
          "general": "更改存储之前，请下载安全诊断信息并查看验证详情。"
        },
        "retained": "已保留",
        "notPresent": "不存在",
        "layout": "存储布局",
        "migrationRecovery": "迁移前恢复",
        "removeMigrationRecovery": "移除迁移恢复",
        "removeRecoveryFailed": "无法移除迁移恢复副本。",
        "removeRecoveryPrompt": "请输入 REMOVE MIGRATION RECOVERY，以永久移除保留的迁移前恢复副本。",
        "recoverAlarmState": "恢复警报状态",
        "recoverAlarmStateHelp": "警报正处于布防转换中。这会恢复其计时器，或完成已过期的转换；绝不会在截止时间之前布防。",
        "transitionRecoveryFailed": "无法恢复警报状态。"
      },
      "navigation": {
        "interface": "界面",
        "label": "系统部分",
        "activitySaving": "活动与保存",
        "securityRecovery": "安全与恢复",
        "systemDiagnostics": "系统与诊断"
      },
      "help": {
        "title": "系统设置指南",
        "description": "界面控制只更改显示方式。保存和平台控制会影响后台行为。“安全与恢复”包含受保护的管理、备份、存储验证和审计记录。“诊断”包含设置和运行时信息。RF Bridge 设置现已移至 RF Bridge 选项卡。"
      },
      "subtitle": "整理界面偏好设置、活动和保存、安全和恢复，以及诊断工具。",
      "sync": {
        "status": "状态",
        "copyDiagnostics": "复制安全诊断信息",
        "copied": "已复制",
        "online": "在线",
        "offline": "离线",
        "states": {
          "offline": "离线",
          "synchronized": "已同步",
          "reconciling": "正在同步",
          "conflict": "需要审核",
          "stale": "需要检查修订版本",
          "error": "同步错误"
        },
        "connection": "连接",
        "notAvailable": "不可用",
        "reconcileNow": "立即同步",
        "keepLocal": "保留本地编辑",
        "lastChecked": "上次修订检查",
        "lastReconciled": "上次协调",
        "title": "面板同步",
        "revision": "配置修订版本",
        "conflictTitle": "检测到外部更改",
        "discardLocal": "放弃本地编辑并同步",
        "copyFailed": "无法复制同步诊断信息。",
        "conflictDescription": "此面板有未保存的编辑。“保留本地编辑”会将其变基到较新的服务器配置上；“放弃”则会将其移除。",
        "description": "在不重新加载面板、也不丢弃本地编辑的情况下，保持配置和实时警报状态为最新。"
      },
      "appAccess": {
        "label": "通过 RUBISE 应用访问",
        "help": "只有处于活动的个人手机上的 RUBISE 管理员配置文件，才能打开“配置”和“警报历史”。",
        "allowUsers": "允许“用户”配置文件打开“配置”",
        "usersHelp": "管理员可以打开这两个面板。处于活动个人手机上的用户可以打开“配置”。访客永远无法访问。",
        "configLockRecommendation": "这会授予完整的配置访问权限。建议使用配置锁定来保护更改。访客永远无法访问。",
        "allowUsersHistory": "允许“用户”配置文件打开“警报历史”",
        "historyUsersHelp": "需要先启用“警报历史”。配置访问权限是独立的。访客无法访问。",
        "options": {
          "all": "直接访问",
          "elevation": "需要确认",
          "disabled": "不允许"
        },
        "optionDescriptions": {
          "all": "允许的配置文件可以直接打开。",
          "elevation": "使用手机解锁或管理员 PIN 确认。",
          "disabled": "不允许"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "还原之前",
          "manual": "手动快照",
          "recovery": "恢复快照",
          "pre_import": "导入之前",
          "scheduled": "计划快照"
        }
      },
      "pushServices": {
        "title": "推送服务",
        "description": "当 RUBISE 未连接到 Home Assistant 时，云端提醒如何送达手机。每部手机在“设置”>“高级”>“送达就绪状态”>“推送服务”下进行选择。无论由哪种服务传送，提醒都经过端到端加密。",
        "saved": "已保存。手机现在可以选择此家庭的 Firebase 项目。",
        "removed": "已移除。使用它的手机会回退到“仅本地”，直到它们选择另一种服务。",
        "updated": "已更新。",
        "service": {
          "rubiseCloud": "RUBISE 云",
          "homeFirebase": "此家庭的 Firebase 项目",
          "unifiedpush": "UnifiedPush",
          "localOnly": "仅本地"
        },
        "homeFirebase": {
          "title": "此家庭的 Firebase 项目",
          "description": "Home Assistant 通过你自己的 Firebase 项目发送提醒，中间没有 RUBISE 网关。仍由 Google 传送。",
          "project": "项目",
          "sender": "发送身份",
          "remove": "移除",
          "keyWarning": "服务账号密钥可以你的项目的名义发送通知。Home Assistant 会将其保密，不会再次显示，也不会将其纳入备份。",
          "keyFile": "服务账号密钥（JSON）",
          "clientFile": "google-services.json",
          "save": "使用此项目"
        },
        "unifiedpush": {
          "title": "允许 UnifiedPush",
          "description": "手机可以使用 ntfy 等 UnifiedPush 分发器，这样就没有任何 Google 服务传送提醒。其地址必须使用 https。"
        },
        "phones": {
          "title": "手机",
          "unavailable": "此家庭中不可用"
        },
        "errors": {
          "projectMismatch": "这两个文件属于不同的 Firebase 项目。",
          "keyInvalid": "这不是 Firebase 服务账号密钥文件。",
          "clientInvalid": "该 google-services.json 中没有 eu.rubise.homealarm 的 Android 应用。",
          "keyRefused": "Google 拒绝了此密钥。请检查它是否仍然有效，并且可以通过 Firebase Cloud Messaging 发送。",
          "googleUnreachable": "Google 无法检查此密钥，因此未作任何更改。请检查 Home Assistant 的互联网连接，然后重试。",
          "failed": "无法更改推送服务。请重试。",
          "filesRequired": "请选择这两个文件。",
          "fileTooLarge": "这些文件的大小绝不会超过 64 KB。",
          "notJson": "其中一个文件不是有效的 JSON。"
        }
      },
      "safetyDisclaimer": "安全须知",
      "disclaimerAccepted": "已于 {{date}} 接受（版本 {{version}}）",
      "disclaimerNotAccepted": "尚未接受——请在“设置 › 修复”中查看"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "内置 RF 传感器、配对和诊断",
      "disabledNotice": "内置 RF Bridge 已停用。你仍可在此查看注册表数据和诊断信息，但在你于“RF Bridge 设置”中启用之前，配对和实时接收操作将保持被阻止。",
      "refreshed": "已刷新 RF Bridge 数据。",
      "views": {
        "overview": "概览",
        "pairing": "配对",
        "sensors": "传感器",
        "importExport": "导入／导出",
        "diagnostics": "诊断",
        "help": "帮助",
        "settings": "设置"
      },
      "navSections": "RF Bridge 部分",
      "startPairing": "开始配对",
      "refreshSensors": "刷新传感器",
      "exportSensors": "导出传感器",
      "downloadDiagnostics": "下载诊断信息",
      "openLiveView": "打开实时视图",
      "notices": {
        "liveOpened": "实时传感器活动已打开。",
        "liveEnabled": "实时传感器活动已启用。",
        "livePaused": "实时传感器活动已暂停。",
        "liveClosed": "实时传感器活动已关闭。",
        "liveRefreshed": "实时传感器活动已刷新。",
        "pairingStarted": "配对窗口已开始{{suffix}}。",
        "manualCreated": "手动传感器已创建为{{sensorId}}。",
        "metadataUpdated": "传感器元数据已更新。",
        "resetDone": "{{name}}已在{{mode}}模式下重置。",
        "codesUpdated": "码已更新。",
        "codesUpdatedResetRecommended": "码已更新。对于重大的特征码更改，建议重置学习。",
        "importFileLoaded": "已加载导入文件{{name}}。应用之前请先验证。",
        "invalidJson": "所选文件不是有效的 JSON。",
        "chooseImportFile": "请先选择一个导入文件。",
        "importPreviewUpdated": "导入预览已更新。",
        "importComplete": "导入完成。新增：{{added}}，替换：{{replaced}}，跳过：{{skipped}}。",
        "noExistingSignatureMatch": "没有匹配的现有特征码",
        "exactSignatureMatch": "完全相同的特征码已存在{{suffix}}",
        "overlappingSignatureMatch": "存在重叠的特征码{{suffix}}",
        "onSensor": " 于{{name}}",
        "anomalyUpdated": "异常已更新。",
        "anomaliesDismissed": "异常已忽略。",
        "guidedPairingSaved": "引导式配对已保存{{sensorId}}。"
      },
      "confirm": {
        "deletedNotice": "已从 RF Bridge 移除 {{name}}。您可以稍后恢复。",
        "resetLearningTitle": "重置学习",
        "resetLearningAndOverrideTitle": "重置学习并清除覆盖",
        "resetLearningMessage": "这会保留归属和用户类型，但会清除已学到的运行时状态。",
        "resetLearningAndOverrideMessage": "这会保留归属，但会清除已学到的运行时状态和用户类型覆盖。",
        "deleteSensorTitle": "删除传感器",
        "deleteSensorMessage": "要删除{{name}}吗？这会移除该已配对的传感器及其已学到的模型。",
        "editCodesTitle": "编辑已配对的码",
        "editCodesMessage": "更改已配对的码可能会破坏识别、使已学到的行为失效，并可能需要重置学习。",
        "editCodesAcknowledge": "我了解这可能会破坏识别",
        "fullReplaceTitle": "完整替换导入",
        "fullReplaceMessage": "这会用导入的传感器替换当前的传感器集合。",
        "replaceAll": "全部替换",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "当前传感器：{{count}}",
        "incomingSensors": "传入的传感器：{{count}}",
        "replaceConflictsTitle": "替换冲突的传感器",
        "replaceConflictsMessage": "这可能会覆盖与导入内容具有重叠特征码的现有传感器。",
        "applyImport": "应用导入",
        "sensorId": "传感器 ID：{{id}}",
        "type": "类型：{{type}}",
        "signature": "特征码：{{signature}}",
        "currentSignature": "当前特征码：{{signature}}",
        "typeToContinue": "输入{{value}}以继续",
        "lifecycleDone": "RF 传感器生命周期操作已完成：{{action}}。",
        "lifecycleForget": "忘记抑制",
        "lifecycleIrreversibleMessage": "此操作无法自动恢复之前的 RF 配置。",
        "lifecyclePreviewFailed": "RF Bridge 生命周期预览失败",
        "lifecyclePurge": "永久删除配置",
        "lifecycleRestore": "以停用状态还原",
        "lifecycleRestoreMessage": "派生的 RUBISE 记录将在没有触发权限的情况下重新创建。",
        "lifecycleTitle": "{{action}}：{{name}}"
      },
      "overview": {
        "systemSummary": "系统摘要",
        "systemSummaryDescription": "当前 RF Bridge 的清单和识别覆盖范围。",
        "pairedSensors": "已配对的传感器",
        "manualOverrides": "手动覆盖",
        "sensorsWithWarnings": "有警告的传感器",
        "pairingStatus": "配对状态",
        "pairingStatusDescription": "当前配对状态和最近一次结果。",
        "pairingIdle": "配对空闲",
        "recentActivitySnapshot": "近期活动快照",
        "recentActivityDescription": "最近一次刷新中最近见到的传感器。",
        "noRecentActivity": "没有近期活动快照",
        "liveViewHint": "使用“传感器”>“实时视图”可实时监控传感器活动。",
        "sensorHealth": "传感器健康／警告",
        "sensorHealthDescription": "打开需要审核的警告分组和传感器。",
        "diagnosticsHint": "高级异常和学习详情可在“诊断”中查看。",
        "quickActions": {
          "title": "快速操作",
          "description": "常用的 RF Bridge 维护操作。",
          "pair": {
            "title": "配对传感器",
            "description": "打开配对窗口并学习新的 RF 传感器。"
          },
          "sensors": {
            "title": "查看传感器",
            "description": "搜索、检查和管理已配对的 RF 传感器。"
          },
          "importExport": {
            "title": "备份或还原",
            "description": "导出已配对的 RF 传感器，或验证导入文件。"
          },
          "diagnostics": {
            "title": "诊断",
            "description": "查看警告并下载 RF Bridge 诊断信息。"
          }
        },
        "quickActionsDescription": "常用的 RF Bridge 维护操作。",
        "remaining": "剩余{{seconds}}秒",
        "status": {
          "title": "RF Bridge 状态",
          "description": "当前 RF Bridge 的清单和识别覆盖范围。"
        },
        "runtime": "运行时",
        "recentActivityCount": "近期活动",
        "warnings": {
          "title": "警告"
        },
        "recentActivity": {
          "title": "近期活动快照",
          "description": "最近一次刷新中最近见到的传感器。",
          "emptyTitle": "没有近期活动快照",
          "emptyDescription": "使用“传感器”>“实时视图”可实时监控传感器活动。"
        },
        "noWarnings": "没有 RF Bridge 传感器警告。",
        "warningGroups": {
          "mappingPending": "尚不清楚开/关",
          "modeBlocked": "模式被阻止",
          "suppressed": "已抑制",
          "needsReview": "需要审核",
          "noTriggerAnchor": "无触发锚点",
          "anomaly": "异常",
          "override": "覆盖",
          "sliceEmpty": "切片为空",
          "codeEvidence": "码证据"
        }
      },
      "live": {
        "title": "实时传感器活动",
        "description": "此抽屉打开期间的实时传感器命中。",
        "emptyTitle": "尚无实时传感器活动",
        "emptyDescription": "在此抽屉打开期间触发传感器，即可在此看到活动出现。"
      },
      "importExport": {
        "exportTitle": "导出",
        "exportDescription": "下载当前已配对的传感器或诊断快照。",
        "exportSensors": "导出传感器",
        "downloadDiagnostics": "下载诊断信息",
        "importTitle": "导入",
        "importDescription": "选择一个传感器 JSON 文件，并在应用之前验证。",
        "chooseJson": "选择传感器 JSON",
        "validateImport": "验证导入",
        "previewTitle": "预览／应用",
        "previewDescription": "查看传入的更改，并选择应用方式。",
        "safe": "安全",
        "duplicates": "重复项",
        "conflicts": "冲突",
        "addSafe": "添加安全项",
        "replaceConflicts": "替换冲突项",
        "fullReplace": "完全替换",
        "fullReplaceWarning": "完全替换会移除并替换现有的传感器。",
        "applyImport": "应用导入",
        "noPreviewTitle": "尚无导入预览",
        "noPreviewDescription": "选择文件并进行验证，即可预览更改。",
        "table": {
          "nameId": "名称／ID",
          "type": "类型",
          "action": "操作",
          "reason": "原因"
        },
        "backup": {
          "title": "备份",
          "description": "导出已配对的 RF 传感器，或下载诊断快照。"
        },
        "restore": {
          "title": "还原",
          "description": "选择传感器 JSON 文件，并在应用更改之前验证。"
        },
        "noPreview": "尚无导入预览。"
      },
      "diagnostics": {
        "emptyTitle": "未加载诊断信息",
        "emptyDescription": "使用刷新或下载来加载最新的诊断快照。",
        "snapshotSummary": "快照摘要",
        "snapshotDescription": "Home Assistant 环境和 RF Bridge 快照总计。",
        "generated": "生成时间",
        "haVersion": "HA 版本",
        "python": "Python",
        "timeZone": "时区",
        "totalSensors": "传感器总数",
        "uniqueCodes": "唯一 RF 码",
        "dominantCodes": {
          "title": "主要 RF 码"
        },
        "sensorSummary": "传感器诊断摘要",
        "sensorSummaryDescription": "带有当前警告分组的已配对传感器。",
        "anomalies": "异常",
        "codeEvidence": "码证据",
        "sliceEmpty": "切片为空",
        "downloadTitle": "下载／原始诊断信息",
        "downloadDescription": "下载快照，或检查原始诊断载荷。",
        "downloadJson": "下载诊断 JSON",
        "rawJson": "原始诊断 JSON",
        "snapshot": {
          "title": "快照摘要"
        },
        "warnings": {
          "title": "传感器警告"
        },
        "dominantCodesDescription": "当前诊断快照中最常观察到的 RF 码。",
        "noDominantCodes": "此快照中没有主要的 RF 码。",
        "showingTopCodes": "显示最常见的 RF 码。",
        "anomalyReview": {
          "title": "异常审核",
          "description": "查看看似与已配对传感器相关、但不是受信任触发码的 RF 码。",
          "empty": "没有未解决的 RF 异常。",
          "unresolved": "未解决",
          "associated": "已关联",
          "dismissed": "已忽略",
          "doesNotTrigger": "不触发警报",
          "associateNonTriggering": "关联为非触发",
          "dismiss": "忽略",
          "restore": "恢复",
          "unassociate": "取消关联",
          "markAsBattery": "标记为电池",
          "markAsTamper": "标记为防拆",
          "autoEvidenceNote": "自动证据只会标记可能的伴随码或状态码。防拆或状态类型必须手动确认，或由明确的设备证据确认。RF Bridge 无法检测电池电量低。",
          "seenInLastActivations": "在最近{{total}}次被接受的激活中出现了{{count}}次"
        }
      },
      "detail": {
        "selectTitle": "选择传感器",
        "selectDescription": "从列表中选择一个传感器，以在此检查它。",
        "summary": "摘要",
        "summaryDescription": "管理传感器的身份和覆盖元数据。",
        "name": "名称",
        "nameHelp": "面板中显示的显示名称",
        "userTypeOverride": "用户类型覆盖",
        "userTypeOverrideHelp": "可选的手动覆盖。留空则保持推断的行为。",
        "useInferredType": "使用推断的类型",
        "sensorId": "传感器 ID",
        "effectiveType": "有效类型",
        "userType": "用户类型",
        "inherited": "继承",
        "inferredType": "推断的类型",
        "managedZone": "受管区域",
        "managedOrigin": "受管来源",
        "confidence": "置信度",
        "created": "创建时间",
        "saveChanges": "保存更改",
        "resetChanges": "重置更改",
        "alarmRouting": "警报路由",
        "alarmRoutingDescription": "警报管道当前如何评估此传感器。",
        "alarmState": "警报状态",
        "currentArmMode": "当前布防模式",
        "triggerPathNow": "当前触发路径",
        "blockReason": "阻止原因",
        "noTriggerContext": "没有活动的触发上下文",
        "blocked": "已阻止",
        "notBlocked": "未阻止",
        "recognition": "识别",
        "recognitionDescription": "当前的触发权限和识别健康状况。",
        "recognitionMode": "识别模式",
        "triggerGate": "触发门控",
        "totalAttempts": "总尝试次数",
        "recognizedBursts": "已识别的突发",
        "suppressionRatio": "抑制比例",
        "lastSuppressedReason": "上次抑制原因",
        "triggerCapableCodes": "具备触发能力的码",
        "triggerCapableHelp": "允许触发此传感器的码",
        "associatedOnlyCodes": "仅关联的码",
        "associatedOnlyHelp": "已归属但不是初始触发锚点的码",
        "stateLearning": "状态学习",
        "stateLearningDescription": "门状态分组、语义和转换证据。",
        "stateKind": "状态类型",
        "learningStatus": "学习状态",
        "semanticMapping": "语义映射",
        "mappingReady": "映射就绪",
        "mappingSource": "映射来源",
        "transitions": "转换",
        "longIdleResolutions": "长时间空闲的解析",
        "bucketA": "信号 A",
        "bucketAHelp": "当前状态分组 A",
        "bucketB": "信号 B",
        "bucketBHelp": "当前状态分组 B",
        "seedBucketA": "分组 A 种子",
        "seedBucketAHelp": "初始的 A 侧配对种子",
        "seedBucketB": "分组 B 种子",
        "seedBucketBHelp": "初始的 B 侧配对种子",
        "noStateTitle": "没有持久的状态模型",
        "noStateDescription": "此传感器当前未公开持久的状态模型。",
        "diagnosticsSummary": "诊断摘要",
        "diagnosticsSummaryDescription": "更深层运行时信号的简单摘要。完整的明细位于“诊断”中。",
        "anomaliesDetected": "检测到的异常",
        "recognitionSuppressions": "识别抑制",
        "sliceEmptyCount": "切片为空计数",
        "advancedDiagnostics": "高级诊断",
        "availableInDiagnostics": "可在“诊断”中查看",
        "viewDiagnostics": "查看诊断",
        "codes": "码",
        "codesDescription": "只读的归属码和触发码分组。",
        "primarySignatureCodes": "主要／特征码",
        "primarySignatureHelp": "主要归属锚点",
        "baseline": "基线",
        "baselineHelp": "已归属的基线码",
        "triggerCapable": "具备触发能力",
        "triggerCapableInitialHelp": "初始触发锚点",
        "secondaryAssociated": "次要／已关联",
        "secondaryAssociatedHelp": "已归属的非触发码",
        "editPairedCodes": "编辑已配对的码",
        "actionsDescription": "安全、敏感和危险的维护操作。",
        "safe": "安全",
        "sensitive": "敏感",
        "dangerous": "危险",
        "saveNameType": "保存名称／类型",
        "resetLearning": "重置学习",
        "resetLearningAndOverride": "重置学习并清除覆盖",
        "deleteSensor": "删除传感器",
        "openClosedOverride": "打开／关闭覆盖",
        "needsBothSides": "需要先具备门的 A 侧和 B 侧",
        "mappingConfidence": "置信度{{confidence}} - {{reason}}",
        "unmapped": "未映射",
        "swap": "交换",
        "automatic": "自动",
        "lastSeen": "最后一次见到",
        "primaryCodes": "主要码",
        "secondaryCodes": "次要码",
        "acceptedValues": "可接受的值"
      },
      "codeList": {
        "none": "无",
        "codes": "码",
        "copied": "已复制{{title}}"
      },
      "signature": {
        "title": "编辑已配对的码",
        "warning": "特征码的更改可能会破坏识别、使已学到的行为失效，之后可能需要重置学习。",
        "currentSignature": "当前特征码",
        "currentBaseline": "当前基线",
        "currentTriggerCodes": "当前具备触发能力的码",
        "proposedSignature": "拟议的特征码",
        "added": "已新增",
        "removed": "已移除",
        "validation": "验证",
        "valid": "特征码看起来有效",
        "invalid": "特征码不能为空",
        "likelyConflicts": "可能的冲突",
        "exact": "完全相同",
        "overlap": "重叠",
        "acknowledge": "我了解这可能会破坏识别",
        "typeUpdate": "输入 UPDATE 以继续",
        "saveCodes": "保存码",
        "discardConfirm": "要放弃未保存的特征码更改吗？"
      },
      "time": {
        "never": "从未",
        "none": "无",
        "noRecentActivity": "没有近期活动",
        "justNow": "刚刚",
        "secondsAgo": "{{count}}秒前",
        "minutesAgo": "{{count}}分钟前",
        "hoursAgo": "{{count}}小时前"
      },
      "warnings": {
        "mappingPending": {
          "label": "尚不清楚开/关",
          "description": "此传感器仍需要审核，RUBISE 才能完全分类其 RF 活动。",
          "effect": "该传感器可能已被识别，但部分行为可能尚未受到信任。",
          "recommendedAction": "请打开“传感器”并查看传感器映射。"
        },
        "modeBlocked": {
          "label": "模式被阻止",
          "description": "此传感器的活动在一种或多种警报模式下被阻止。",
          "effect": "在传感器不允许触发的模式下，活动可能会被忽略。",
          "recommendedAction": "请查看传感器的模式设置和区域分配。"
        },
        "suppressed": {
          "label": "已抑制",
          "description": "此传感器的活动当前被 RF Bridge 安全规则抑制。",
          "effect": "被抑制的活动不会被提升为受信任的触发。",
          "recommendedAction": "在更改行为之前，请打开“诊断”并查看近期的 RF 活动。"
        },
        "needsReview": {
          "label": "需要审核",
          "description": "此传感器有需要检查的已学习行为或元数据。",
          "effect": "RUBISE 可能仍能继续工作，但该传感器可能没有被最优地分类。",
          "recommendedAction": "请打开“传感器”，并确认传感器类型、房间和触发行为。"
        },
        "noTriggerAnchor": {
          "label": "无触发锚点",
          "description": "RUBISE 尚未为此传感器识别出受信任的、具备触发能力的 RF 码。",
          "effect": "在学到可靠的码之前，该传感器可能无法触发警报。",
          "recommendedAction": "请正常触发该传感器，或重新配对，以便 RUBISE 学到正确的码。"
        },
        "common": {
          "whatItMeans": "含义：",
          "effect": "影响：",
          "recommendedAction": "建议操作："
        },
        "anomaly": {
          "label": "异常",
          "description": "此传感器发出的 RF 码与其正常的已学习行为不符。",
          "effect": "某些码可能表示防拆、恢复、状态或设备特定的信号。",
          "recommendedAction": "请查看“诊断”，并决定这些额外的码应保持为仅关联，还是在反复出现证据之后被提升。"
        },
        "override": {
          "label": "覆盖",
          "description": "此传感器有手动设置，覆盖了 RF Bridge 已学习的行为。",
          "effect": "手动选择优先于自动学习。",
          "recommendedAction": "如果不再需要该覆盖，请检查该传感器。"
        },
        "sliceEmpty": {
          "label": "切片为空",
          "description": "RUBISE 无法从近期的 RF 活动中得出有用的激活切片。",
          "effect": "此传感器的学习和诊断可能证据较少。",
          "recommendedAction": "请再次触发该传感器；如果警告仍然存在，请查看“诊断”。"
        },
        "codeEvidence": {
          "label": "码证据",
          "description": "此传感器有 RF 码证据，但尚未强到足以自动提升。",
          "effect": "在反复出现的活动确认其作用之前，RUBISE 会对该码保持谨慎。",
          "recommendedAction": "请正常使用该传感器，并检查该码是否应保持为仅关联。"
        }
      },
      "status": {
        "idle": "空闲",
        "success": "成功",
        "failed": "失败",
        "duplicate": "重复",
        "latestOutcome": "最新配对结果",
        "warning": "警告",
        "review": "需要审核",
        "confirm": "确认"
      },
      "warningFilters": {
        "override": "覆盖",
        "mapping_pending": "尚不清楚开/关",
        "suppressed": "已抑制",
        "mode_blocked": "模式被阻止",
        "unresolved": "未解决",
        "no_trigger_anchor": "无触发锚点",
        "anomaly": "异常",
        "needs_review": "需要审核",
        "slice_empty": "切片为空",
        "code_evidence": "码证据"
      },
      "sort": {
        "name": "名称",
        "activity": "活动",
        "type": "类型",
        "created": "创建时间"
      },
      "sensors": {
        "description": "搜索、筛选并检查已配对的传感器。",
        "searchPlaceholder": "搜索名称、ID 或码",
        "type": "类型",
        "warning": "警告",
        "sort": "排序",
        "liveViewOpen": "实时视图已打开",
        "resetFilters": "重置筛选",
        "filtersActive": "筛选已启用",
        "clearFilters": "清除筛选",
        "activeSearch": "搜索：{{value}}",
        "activeType": "类型：{{value}}",
        "activeWarning": "警告：{{value}}",
        "noMatch": "没有符合当前筛选条件的传感器",
        "noMatchDescription": "请尝试清除搜索或警告筛选。",
        "backToSensors": "返回传感器",
        "empty": {
          "title": "尚无已配对的 RF 传感器",
          "description": "开始配对，以学习新的 RF 门、PIR、遥控器或未知传感器。"
        },
        "details": {
          "triggerCapableCodes": "具备触发能力的码",
          "triggerCapableDescription": "受信任可激活此 RF 传感器的码。",
          "associatedCodes": "已关联的非触发码",
          "associatedDescription": "与此传感器相关的码，例如防拆、监督、状态或未知的次要信号。这些不会触发警报。",
          "unresolvedAnomalies": "未解决的异常",
          "noAssociatedCodes": "没有已关联的非触发码。",
          "noUnresolvedAnomalies": "没有未解决的异常。"
        },
        "lifecycleRemovedTitle": "已移除的射频传感器",
        "lifecycleRemovedBody": "RF Bridge 保留这些记录，以便安全恢复。恢复的传感器保持禁用状态。",
        "lifecycleSuppressedTitle": "已抑制的射频签名",
        "lifecycleSuppressedBody": "忘记已抑制的签名，以便同一射频设备可以再次配对。"
      },
      "pairing": {
        "control": "配对控制",
        "controlDescription": "开始一个配对窗口并监控其当前状态。",
        "window": "配对窗口",
        "windowHelp": "默认为{{defaultSeconds}}秒。你可以为每次会话选择{{minSeconds}}秒到{{maxSeconds}}秒之间的窗口。",
        "finalizing": "正在收尾——接受迟到的突发，持续{{seconds}}秒",
        "active": "配对进行中——{{window}}秒窗口中还剩{{remaining}}秒",
        "notRunYet": "尚未运行过配对。",
        "manualAdd": "手动添加传感器",
        "manualAddDescription": "仅限高级的后备方式，用于根据已知的码直接添加传感器。",
        "optionalDisplayName": "可选的显示名称",
        "typeOverride": "类型覆盖",
        "unknownUnset": "未知／未设置",
        "signatureCodes": "特征码",
        "signaturePlaceholder": "每行一个码，或以逗号分隔",
        "signatureHelp": "仅添加已归属的特征码。传感器 ID 会自动生成。",
        "result": "配对结果",
        "resultDescription": "最新配对结果和已归属的码分组。",
        "diagnostics": "配对诊断",
        "diagnosticsDescription": "优胜者选择和配对配置摘要。",
        "summaryMode": "模式",
        "summaryWinnerReject": "优胜者／拒绝",
        "summaryCoverage": "覆盖率",
        "summaryMargin": "余量",
        "stateAnchorPrimaryCodes": "状态锚点主要码",
        "familyAuxiliaryCodes": "系列辅助码",
        "companionOnlyCodes": "仅伴随码",
        "rawPairingProfile": "原始配对配置",
        "lastCreated": "上次配对创建了{{sensor}}",
        "lastDuplicate": "上次配对匹配了现有的传感器。",
        "lastFailed": "上次配对失败：{{reason}}",
        "pairedWithAuxiliary": "已使用辅助码配对",
        "pairedAsDoorFamilySensor": "已按门系列传感器配对",
        "pairedAsSimpleSensor": "已按简单传感器配对",
        "matchedExistingSensor": "已匹配现有传感器{{sensor}}",
        "failedGeneric": "配对失败。",
        "openSensor": "打开传感器",
        "openExistingSensor": "打开现有传感器",
        "pairAnother": "再配对一个",
        "openDiagnostics": "打开诊断",
        "title": "配对 RF 传感器",
        "description": "打开一个临时学习窗口，并触发一个 RF 传感器。",
        "disabled": "RF Bridge 已停用时，无法配对。",
        "status": {
          "idle": "空闲",
          "listening": "监听中",
          "success": "成功",
          "failed": "失败",
          "duplicate": "重复"
        },
        "profile": {
          "title": "你要配对什么？",
          "auto": {
            "label": "自动／智能检测",
            "description": "RUBISE 会分析 RF 活动，并自动决定最合适的传感器型号。这是默认选项，适用于大多数传感器。"
          },
          "doorContact": {
            "label": "门／触点传感器",
            "description": "适用于打开／关闭类传感器，例如门、窗、大门、抽屉或触点传感器。RUBISE 在将其保存为受信任的门传感器之前，会要求两种状态的证据。"
          },
          "pirMotion": {
            "label": "PIR／移动传感器",
            "description": "适用于移动传感器。RUBISE 预期会出现重复的移动式激活，而没有持续的打开／关闭状态。"
          },
          "remoteOther": {
            "label": "遥控器／按钮／其他",
            "description": "适用于遥控器、紧急按钮、门铃、一次性传感器或未知的 RF 设备。除非你之后进行审核，否则 RUBISE 会避免将其视为门／触点传感器。"
          }
        },
        "instructions": {
          "auto": "使用现有的自动配对逻辑。当你不确定，或传感器的 RF 行为不寻常时，这是最佳选择。",
          "doorContact": "对于门／触点传感器，请在配对期间完整地进行 3 次打开／关闭循环。每次动作之间等待 2 到 3 秒，以便 RUBISE 能清楚地区分这些状态。\n\n示例：\n打开 → 等待 2-3 秒 → 关闭 → 等待 2-3 秒 → 打开 → 等待 2-3 秒 → 关闭 → 等待 2-3 秒 → 打开 → 等待 2-3 秒 → 关闭\n\n请勿仅用一次动作来配对门传感器。RUBISE 需要两种状态，才能安全地将其用作门／触点传感器。",
          "pirMotion": "配对期间请多次触发移动传感器。如果传感器有冷却时间，请在两次触发之间等待几秒钟。",
          "remoteOther": "用于遥控器、按钮、门铃、紧急按钮，或不表示持续打开／关闭状态的 RF 设备。"
        },
        "lastNeedsReview": "上次配对需要审核：{{reason}}",
        "confirm": {
          "title": "发现新的 RF 传感器",
          "detectedType": "检测到的类型",
          "expectedProfile": "预期的配置",
          "triggerCapableCodes": "具备触发能力的码",
          "nonTriggeringCodes": "仅关联／非触发码",
          "stateMapping": "打开／关闭状态映射",
          "warnings": "警告"
        },
        "review": {
          "title": "配对需要审核"
        },
        "validation": {
          "autoMode": "自动模式保留了现有的配对行为。",
          "guidedConfirmRequired": "保存之前，请先查看检测到的 RF 传感器。",
          "doorTwoStateConfirmed": "门／触点配对找到了两种状态的可信证据。",
          "pirStatelessTriggerConfirmed": "移动式配对找到了可靠的触发证据。",
          "remoteStatelessTriggerConfirmed": "遥控器／按钮配对找到了可靠的触发证据。",
          "doorMissingSecondState": "门配对不完整。RUBISE 只检测到一种可靠的门状态，因此未将其保存为受信任的门／触点传感器。",
          "doorSemanticMappingAmbiguous": "门状态映射含糊不清。在信任其为门／触点传感器之前，请确认打开／关闭的两侧。",
          "doorSecondSideOnlyAnomaly": "门的另一侧仅表现为异常或非触发证据。",
          "doorNoTriggerAnchor": "门配对未找到具备触发能力的锚点码。",
          "pirLooksTwoState": "这看起来更像门／触点传感器，而不是 PIR 移动传感器。",
          "pirNoReliableTrigger": "PIR 配对未找到可靠的触发码。",
          "remoteLooksTwoState": "这看起来更像门／触点传感器，而不是遥控器／按钮设备。",
          "ownerConflict": "配对发现了一些似乎属于另一个传感器的码。",
          "duplicateSensor": "配对匹配了现有的传感器。",
          "notEnoughEvidence": "配对未能收集到足够可靠的 RF 证据。"
        },
        "actions": {
          "tryAgain": "重新尝试配对",
          "saveAsUnknown": "保存为未知／无状态传感器",
          "saveForReview": "仅保存以供审核",
          "confirmSave": "确认保存",
          "saveAsPirAnyway": "仍然保存为 PIR",
          "saveAsRemoteAnyway": "仍然保存为遥控器／按钮"
        },
        "lastPendingConfirmation": "上次配对已准备好确认：{{reason}}",
        "sharedCodesWarning": "也被另一个传感器使用：{{codes}}。这些码绝不会触发此传感器。",
        "openSettings": "打开 RF 设置",
        "signalsHeard": "收到的信号：{{count}}",
        "failure": {
          "noSignal": "RUBISE 没有收到信号。请检查 RF 模块是否在线，将传感器移近后重试。",
          "tooFew": "RUBISE 没有收到足够清晰的信号。请每隔几秒触发传感器一次，共 3 或 4 次，然后重试。"
        },
        "doorNow": {
          "question": "门现在是开着还是关着？",
          "help": "这样 RUBISE 就知道哪个信号表示打开，关门就不会被当成开门。",
          "notSure": "不确定",
          "savedOpen": "已保存：门开着。",
          "savedClosed": "已保存：门关着。"
        }
      },
      "actions": {
        "startPairing": "开始配对",
        "openSensors": "打开传感器",
        "openImportExport": "打开导入／导出",
        "openDiagnostics": "打开诊断",
        "openLiveView": "打开实时视图",
        "openSystemSettings": "打开 RF Bridge 设置",
        "openDiagnosticsFiltered": "打开诊断",
        "openSensorsFiltered": "打开传感器",
        "openSensor": "打开传感器",
        "dismissAllAnomalies": "忽略所有异常",
        "openSettings": "打开设置"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "公开 RF Bridge 二进制传感器",
          "description": "为内置 RF Bridge 传感器创建 Home Assistant 的 binary_sensor 实体。如果你只想让 RUBISE 在内部管理 RF 传感器，请关闭此项。",
          "warningDuplicateAvoidance": "无论哪种情况，RF Bridge 传感器仍在 RF Bridge 选项卡中管理。停用公开可避免出现重复的 Home Assistant binary_sensor 行。"
        },
        "title": "RF Bridge 设置",
        "status": {
          "title": "运行时状态",
          "description": "内置运行时、外部兼容事件发出、已配对传感器和保留突发的只读状态。"
        },
        "pairing": {
          "title": "配对和保留",
          "description": "调整学习窗口、迟到突发安全期以及诊断突发容量。"
        },
        "runtime": {
          "title": "运行时和外部集成",
          "description": "控制内置接入、外部兼容事件发出以及可选的 Home Assistant 实体。"
        },
        "description": "配置内置 RF 接入、外部兼容事件发出、配对窗口以及保留的诊断容量。"
      },
      "disabled": {
        "title": "RF Bridge 已停用",
        "description": "已保存的 RF 传感器和诊断信息仍然可用。配对和实时接收需要启用内置 RF Bridge 运行时。"
      },
      "codeKinds": {
        "batteryLow": "电池电量低",
        "tamper": "防拆",
        "supervision": "监督",
        "status": "状态码",
        "unknownSecondary": "未知的次要码",
        "other": "其他码",
        "associated": "已关联的码",
        "trigger": "触发码",
        "unknownCompanion": "未知的伴随码",
        "possibleCompanion": "可能的伴随码",
        "possibleStatusCompanion": "可能的状态／伴随码",
        "possibleBatteryStatusCompanion": "可能的电池／状态伴随码",
        "possibleTamperStatusCompanion": "可能的防拆／状态伴随码"
      },
      "help": {
        "actions": {
          "openPairing": "打开配对",
          "openSensors": "打开传感器",
          "openDiagnostics": "打开诊断",
          "openSystem": "打开系统设置",
          "openImportExport": "打开导入／导出"
        },
        "registry": {
          "services": "RF Bridge 服务",
          "sensorTypes": "受管 RF 传感器类型",
          "warningCategories": "诊断警告类别",
          "compatibilityEvents": "可选的兼容事件",
          "anomalyActions": "可用的异常审核操作",
          "pairingProfiles": "此版本支持的配对配置"
        },
        "sections": {
          "setup": {
            "title": "初始设置",
            "points": {
              "1": "在 Home Assistant 中连接并验证接收器或 ESPHome 桥接。",
              "2": "在“系统”设置中启用“内置 RF Bridge”。",
              "3": "选择在迁移期间是否应使用独立的兼容事件。",
              "4": "避免运行重复的权威管道，使同一帧被接收两次。",
              "5": "开始配对之前，请打开“诊断”并确认观察结果已到达。"
            },
            "summary": "启用一个权威运行时，并验证 RF 接收干净。",
            "intro": "从硬件接收开始，然后启用内置管理器，之后再配对警报传感器。"
          },
          "pairing": {
            "title": "配对指南",
            "points": {
              "1": "门触点：从关闭开始，启动“门触点”配对，然后打开和关闭几次。",
              "2": "PIR：让其稳定下来，启动“PIR 移动”配对，然后制造几次相隔较远的移动触发。",
              "3": "遥控器：启动“遥控器／其他”配对，只反复按下想要的那个按钮。",
              "4": "确认之前，请查看主要触发码和次要／状态证据。",
              "5": "重复的特征码会被拒绝，因为一个 RF 身份不能安全地属于两条记录。",
              "6": "如果采集有噪声或含糊不清，请取消并重复，而不是强行映射。"
            },
            "summary": "在有限的配对窗口内，采集有意的、重复的物理动作。",
            "intro": "在安静的 RF 环境中一次只配对一台设备，并使用匹配的配置。"
          },
          "anomalies": {
            "title": "异常审核",
            "points": {
              "1": "仅关联已充分理解的防拆、监督或状态证据。",
              "2": "忽略会隐藏已审核的异常；它不会使该码具备触发能力。",
              "3": "当后来的证据表明某个码不属于该传感器时，请取消关联。",
              "4": "在任何模型更改之后，请重复受控测试。"
            },
            "intro": "异常是尚未能可靠地符合已学模型的观察结果。",
            "summary": "对证据进行分类或忽略，而不会意外地将其提升为警报触发源。"
          },
          "troubleshooting": {
            "title": "故障排除",
            "summary": "按顺序检查传输、归属、学习和策略，以定位故障。",
            "points": {
              "1": "无活动：请检查接收器供电、日志、频率、协议支持、天线和接收配置。",
              "2": "配对一无所获：请靠近一些，增加有意的重复次数，并减少附近的 RF 流量。",
              "3": "重复被拒绝：请找到现有的所有者，而不是创建第二条记录。",
              "4": "已识别但无警报：请检查触发权限、传感器启用状态、区域、模式和当前警报状态。",
              "5": "打开／关闭状态错误：请重复进行干净的方向性测试，并查看映射证据。",
              "6": "异常过多：在手动分类码之前，请检查接收器噪声和硬件位置。"
            },
            "intro": "从接收器开始，沿管道向前推进，而不是一次更改多项设置。"
          },
          "esphome": {
            "title": "与 ESPHome 的关系",
            "points": {
              "1": "请使用文档中说明的 RUBISE RF 接收服务或受支持的事件桥接。",
              "2": "请将机密保存在 ESPHome／Home Assistant 配置中，绝不要放在 RF 诊断或导出内容里。",
              "3": "刷写之前请验证生成的 ESPHome YAML，并在启用警报区域之前测试接收情况。"
            },
            "summary": "ESPHome 可以传输 RF 观察结果；RUBISE 仍然是识别的权威。",
            "intro": "ESPHome 接收器可以将采集的数据公开给 Home Assistant 和 RUBISE，而不拥有警报决策权。"
          },
          "what": {
            "title": "RF Bridge 的作用",
            "summary": "将常见的 433 MHz 传感器连接到 RUBISE 的受管警报管道。",
            "points": {
              "1": "适用于兼容的门触点、PIR 移动传感器、遥控器和类似的单向 RF 设备。",
              "2": "RF 通常没有身份验证，且是单向的。请将其视为警报输入，而不是身份证明。",
              "3": "RF Bridge 不能取代用户、区域、模式、传感器管理器或警报状态机。"
            },
            "intro": "内置 RF Bridge 接收无线电观察结果，将突发分组，识别已配对的设备，并发出规范化的传感器活动。"
          },
          "sensorManagement": {
            "title": "管理 RF 传感器",
            "points": {
              "1": "已配对的 RF 传感器记录存储识别和学习元数据。",
              "2": "传感器管理器记录控制名称、类型、启用状态、区域和警报行为。",
              "3": "可选的 Home Assistant binary_sensor 是一种便利的投影，而不是 RF 的唯一数据来源。",
              "4": "删除或停用某一层，并不意味着其他每一层都已被移除。"
            },
            "summary": "了解已配对的 RF 记录、受管传感器和 HA 实体之间的区别。",
            "intro": "RF Bridge 注册表拥有无线电身份；传感器管理器拥有面向警报的配置。"
          },
          "edgeCases": {
            "title": "重要的边缘情况",
            "points": {
              "1": "一次物理动作通常会产生许多重复帧；突发抑制是预期之中的。",
              "2": "电池或监督帧可能在没有用户操作的情况下到达。",
              "3": "丢失的关闭帧可能使投影出的触点状态保持过期，直到下一次观察。",
              "4": "具有重叠标识符的两台设备，不得被分配冲突的归属。",
              "5": "干扰、重放、干扰源或电池耗尽，都可能妨碍可靠接收。"
            },
            "intro": "简单的 RF 设备有真实的局限，配置无法完全消除。",
            "summary": "请为重复帧、电池消息、干扰以及单向状态的不确定性做好准备。"
          },
          "security": {
            "title": "安全与隐私",
            "points": {
              "1": "请勿将 RF 遥控器或传感器作为敏感撤防授权的唯一身份因素。",
              "2": "请通过 RUBISE 常规的授权管道使用 PIN、标签或其他受管凭据。",
              "3": "绝不要在截图或公开日志中公布原始 RF 码、凭据、PIN 或家庭特征码。",
              "4": "限制兼容事件的暴露，并保护 Home Assistant、MQTT、ESPHome 和网络访问。",
              "5": "请保留一份经过测试的备份，并在信任新映射之前，查看异常的 RF 活动。"
            },
            "intro": "大多数低成本的 433 MHz 传感器不提供强身份验证或保密性。",
            "summary": "请将 RF 视为可被观察、可被重放的输入，并让敏感证据远离日常界面。"
          },
          "frequency": {
            "title": "433 MHz 兼容性",
            "summary": "仅凭频率并不能保证协议兼容。",
            "points": {
              "1": "购买硬件之前，请确认设备频率和当地的无线电法规。",
              "2": "加密、滚动码、双向或专有的产品可能无法学习。",
              "3": "范围取决于天线、墙壁、干扰、电池和接收器位置。"
            },
            "intro": "接收器必须支持实体传感器所产生的调制方式和协议。"
          },
          "zonesModes": {
            "title": "区域和布防模式",
            "points": {
              "1": "配对之后，将受管传感器分配到预期的区域。",
              "2": "有意地在每种布防模式中包含或排除该区域。",
              "3": "使用实时活动和受控的布防测试来验证完整的路径。"
            },
            "summary": "先识别，再由当前的警报策略决定后果。",
            "intro": "有效的 RF 激活可能会被区域和模式配置有意阻止。"
          },
          "architecture": {
            "title": "数据如何到达 RUBISE",
            "intro": "RUBISE 将无线电传输与识别和警报授权分开。",
            "points": {
              "1": "接收器采集一个帧，受信任的集成转发一条规范化的观察结果。",
              "2": "RF Bridge 将重复的帧分组为突发，并将其与已归属的已配对传感器相匹配。",
              "3": "被识别的事件进入传感器管理器，在其中应用区域和模式策略。",
              "4": "原始 RF 帧不得直接调用警报转换，也不得绕过受管传感器管道。"
            },
            "summary": "接收器到 ESPHome 或集成，然后是识别、传感器管理器和警报逻辑。"
          },
          "testing": {
            "title": "安全测试清单",
            "points": {
              "1": "保持警报处于撤防状态，并确认接收器能看到实体设备。",
              "2": "配对一台设备，并验证其名称、类型和特征码归属。",
              "3": "使用实时活动测试每一个预期的状态或移动触发。",
              "4": "确认伴随／状态流量没有被标记为具备触发能力。",
              "5": "分配正确的区域，并验证其包含在预期的布防模式中。",
              "6": "在准备好授权的撤防方式的前提下，运行一次受控的布防测试。"
            },
            "intro": "仅仅成功采集无线电信号，并不是端到端的警报测试。",
            "summary": "一次一层地验证接收、识别、策略和警报行为。"
          },
          "diagnostics": {
            "title": "诊断和警告",
            "points": {
              "1": "“尚不清楚开/关”和无触发锚点表示学习不完整。",
              "2": "模式被阻止表示识别成功，但警报策略阻止了触发。",
              "3": "已抑制通常表示重复的突发或不触发的伴随流量。",
              "4": "需要审核、异常和码证据需要人工审慎地解读。",
              "5": "可以下载诊断信息用于支持，但请将该文件视为敏感的家庭元数据。"
            },
            "summary": "在不暴露家庭原始信号的情况下，读取证据、抑制和策略阻碍。",
            "intro": "诊断说明识别质量，以及一次观察为何成为或未成为激活。"
          },
          "sensorBehavior": {
            "title": "传感器行为和学习",
            "points": {
              "1": "主要码用于识别在有意配对期间学到的激活证据。",
              "2": "次要码可能表示电池、防拆、监督、状态或未知的伴随流量。",
              "3": "通过干净、重复的真实世界观察，学习效果会提高。",
              "4": "仅当证据已过期，或有意的硬件更换需要时，才重置学习。"
            },
            "summary": "重复的观察结果会把触发证据与电池、防拆和监督流量区分开。",
            "intro": "许多 RF 传感器会发送多个相关的码；并非每个已归属的码都应激活警报。"
          },
          "doorMapping": {
            "title": "门的打开和关闭映射",
            "summary": "门状态需要可信的方向性证据。",
            "points": {
              "1": "在配对期间进行有意的打开和关闭循环，并避免移动其他 RF 设备。",
              "2": "“尚不清楚开/关”表示 RUBISE 能识别该传感器，但不知道哪个信号表示打开。",
              "3": "请勿根据单次观察手动强制指定状态映射。",
              "4": "在依赖打开／关闭历史之前，请在实时活动中测试这两种转换。"
            },
            "intro": "在 RUBISE 能够确定哪个观察结果表示打开或关闭之前，已配对的触点就可能已被识别。"
          },
          "importExport": {
            "title": "导入、导出和恢复",
            "summary": "在应用之前验证注册表更改。",
            "points": {
              "1": "在进行重大的 RF 注册表维护之前，请先导出。",
              "2": "验证导入，并查看安全、重复和冲突的特征码。",
              "3": "“仅添加安全项”是保守的默认选择；“替换冲突项”和“完全替换”需要审慎审核。",
              "4": "导入不能取代恢复之后的受控实体测试。"
            },
            "intro": "导出会保留已配对传感器的配置，用于迁移和恢复；导入可能与当前归属发生冲突。"
          },
          "binarySensors": {
            "title": "可选的 Home Assistant 二进制传感器",
            "points": {
              "1": "这些实体镜像受管 RF 状态，并且是可选的。",
              "2": "关闭它们并不会停用 RUBISE 内部的 RF 识别。",
              "3": "请勿将投影出的实体作为重复的警报来源再反馈给 RUBISE。"
            },
            "intro": "RUBISE 可以为内置 RF 传感器创建 HA 的 binary_sensor 实体。",
            "summary": "为仪表板和自动化公开已识别的状态，而不创建第二条警报路径。"
          },
          "triggerAuthority": {
            "title": "归属与触发权限",
            "points": {
              "1": "配对证明这些码属于一条 RF 传感器记录。",
              "2": "具备触发能力的码，是由激活证据支持的更窄的子集。",
              "3": "不触发的伴随码可以更新诊断信息，而不会发出激活。",
              "4": "传感器的启用状态、区域包含、布防模式、旁路和警报状态仍然适用。"
            },
            "summary": "被识别的码并不会自动被允许触发。",
            "intro": "关联并不授予触发权限。RUBISE 需要明确学到的触发证据以及常规的警报策略。"
          },
          "compatibility": {
            "title": "外部兼容事件",
            "summary": "为自动化和其他集成发布经过验证的内置 RF 活动。",
            "points": {
              "1": "仅当受信任的自动化或集成需要公开的事件约定时，才启用发出。",
              "2": "事件名称保持稳定：rf_bridge_burst、rf_bridge_frame、sensor、battery 以及配对结果。",
              "3": "每个发出的事件都带有内置来源标记和规范化字段。",
              "4": "请将 RF 值和传感器标识符视为私有的家庭遥测数据。"
            },
            "intro": "外部兼容事件是可选的、仅输出的事件。RUBISE 绝不会将外部触发的 rf_bridge_* 事件视为 RF 接入。"
          },
          "advanced": {
            "title": "高级模式和服务参考",
            "points": {
              "1": "使用服务进行受控接收、配对、导出／导入、启动公告和学习重置。",
              "2": "服务调用仍会验证载荷，并经过 RF Bridge 管理器。",
              "3": "除非你已采集并验证了实体行为，否则请避免手动编辑特征码。"
            },
            "summary": "仅当常规的引导式流程不够用时，才使用底层工具。",
            "intro": "高级模式会显示证据和维护控件；它不会放宽警报安全规则。"
          }
        },
        "backToOverview": "返回概览",
        "context": {
          "what": {
            "title": "刚接触 RF Bridge？",
            "description": "配对之前，请先了解架构、初始设置和安全边界。"
          },
          "openGuide": "打开相关指南",
          "diagnostics": {
            "title": "将警告转化为安全的操作",
            "description": "使用证据和异常审核，而不要提升不确定的 RF 码。"
          },
          "pairing": {
            "title": "通过有意设计的测试顺序进行配对",
            "description": "查看针对各传感器的配对步骤、预期的采集结果和重复项处理。"
          },
          "sensorManagement": {
            "title": "了解归属和触发权限",
            "description": "了解已配对记录、受管传感器、区域、模式和可选 HA 实体之间的区别。"
          },
          "importExport": {
            "title": "备份，但不导入不安全的冲突",
            "description": "查看验证、合并策略以及 RF 导出包含的内容。"
          },
          "settings": {
            "title": "配置内置运行时",
            "description": "在这个专用的设置视图中，启用 RF 处理、兼容事件、Home Assistant 实体和配对保留。"
          }
        },
        "safetyTitle": "安全边界",
        "snapshot": {
          "paired": "已配对的 RF 传感器",
          "binarySensors": "HA 二进制传感器",
          "runtime": "内置运行时",
          "compatEvents": "旧版事件发出",
          "bursts": "已存储的诊断突发",
          "externalEvents": "独立事件兼容"
        },
        "loading": "正在加载 RF Bridge 指南…",
        "jumpLabel": "跳转到 RF Bridge 帮助部分",
        "title": "RF Bridge 设置和安全指南",
        "snapshotTitle": "当前安装快照",
        "snapshotUnavailable": "实时 RF Bridge 快照不可用",
        "loadFailed": "无法加载“帮助”视图。",
        "snapshotUnavailableHelp": "该指南仍然可用。无法加载运行时元数据，也没有更改任何 RF 行为。",
        "snapshotDescription": "来自当前 RF Bridge 注册表的、保护隐私的计数和开关。此处绝不会显示原始 RF 码。",
        "failureIsolation": "RF Bridge 的配对、识别和警报运行不受影响。请重试该指南，或继续使用其他选项卡。",
        "description": "了解 433 MHz 设备如何到达 RUBISE，如何安全地配对传感器、解读诊断信息，以及如何在不削弱警报保护的情况下进行测试。",
        "safetySummary": "原始 RF 帧不得绕过 RF Bridge 的配对和识别管理器。配对确定归属；常规的传感器管理器、区域、模式和警报检查仍然决定事件能否触发。",
        "eventsOutputOnly": "这些事件仅用于发出。RUBISE 不会响应其他系统触发的 rf_bridge_* 事件。",
        "eventField": "字段",
        "eventFieldType": "类型",
        "eventFieldRequired": "必填"
      },
      "errors": {
        "codeOwnedByOtherSensor": "其中一个 RF 码已属于另一个传感器，因此未被保存。请打开该传感器，或重新配对。"
      }
    },
    "esphome": {
      "title": "ESPHome 管理器",
      "yamlBuilder": "YAML 构建器",
      "devices": "受管设备",
      "managedDevices": "受管的 ESPHome 设备",
      "discoveryResults": "发现结果",
      "relay": "继电器",
      "stateChecker": "状态检查器",
      "alarmPanel": "警报面板",
      "manager": {
        "intro": "添加已连接到 Home Assistant 的 ESPHome 设备，分配其 RUBISE Home Alarm 角色，并查看为其生成的特定角色服务。",
        "discoveryHint": "发现是选择性启用的。检测到的设备在你添加之前绝不会被管理。",
        "discovering": "正在发现…",
        "discover": "发现 ESPHome",
        "reloadBridge": "重新加载桥接",
        "addManually": "手动添加",
        "noManagedDevices": "尚无受管的 ESPHome 设备。请使用发现，或手动添加设备。",
        "discoveryIntro": "ESPHome 设备是从 Home Assistant 的设备／实体注册表中检测到的。角色推断是保守的；保存之前请查看或覆盖角色。",
        "noDiscoveryResults": "未找到 ESPHome 设备。你仍可使用其 ESPHome 节点／服务前缀手动添加设备。",
        "availableEntities": "可用实体",
        "alreadyManaged": "已在管理",
        "addDevice": "添加受管的 ESPHome 设备",
        "editDevice": "编辑受管的 ESPHome 设备",
        "fingerprint": {
          "actions": {
            "diagnostics": "诊断",
            "refresh": "刷新状态",
            "openBuilder": "打开固件构建器",
            "openStage2": "打开第 2 阶段固件",
            "reviewUnprotected": "查看未受保护模式"
          },
          "permission": {
            "enabled": "已启用",
            "disabled": "已停用",
            "unknown": "未验证"
          },
          "registration": {
            "ready": "已注册",
            "unknown": "未验证",
            "pending": "注册待处理"
          },
          "labels": {
            "readinessReason": "就绪状态",
            "actionRegistration": "必需的操作",
            "haPermission": "HA 操作权限",
            "lastManifest": "最近的固件清单"
          },
          "stage": "第{{stage}}阶段",
          "grow": {
            "ready": "已初始化",
            "unknown": "未验证",
            "failed": "初始化失败"
          },
          "methods": {
            "unknown": "未上报",
            "enhanced_github": "增强版 GitHub",
            "native_two_flash": "原生两次刷写",
            "unprotected_native": "未受保护的原生",
            "enhanced_local_copy": "增强版本地副本"
          },
          "notObserved": "未观察到",
          "readiness": {
            "unknown": "就绪状态未知"
          },
          "refreshing": "正在刷新指纹状态…",
          "statusRefreshed": "指纹就绪状态已刷新。",
          "title": "指纹安全和就绪状态",
          "openingBuilder": "正在打开关联的固件定义…",
          "statusRefreshFailed": "无法刷新指纹就绪状态。",
          "builderUnavailable": "没有与此读卡器关联的确切 YAML 构建器定义。",
          "help": "ESPHome 管理器拥有固件和物理模块安全。凭据管理拥有用户绑定和录入。"
        },
        "modern": {
          "notLinked": "未关联",
          "relayTransport": {
            "healthy": "健康",
            "disconnected": "已断开连接",
            "unknown": "未观察到探测",
            "transport_unconfirmed": "传输未确认",
            "application_error": "Home Alarm 路由不可用"
          },
          "groups": {
            "credential_reader": "凭据读卡器",
            "relay": "继电器",
            "alarm_panel": "警报面板",
            "other": "其他设备",
            "state_checker": "状态检查器"
          },
          "availability": {
            "online": "在线",
            "unavailable": "不可用",
            "waiting": "等待中"
          },
          "actions": {
            "details": "详情",
            "copy": "复制",
            "testReader": "测试读卡器",
            "more": "更多操作",
            "toggle": "启用或停用{{name}}"
          },
          "sections": {
            "removed": "已移除的设备",
            "suppressed": "已抑制的发现"
          },
          "discovery": {
            "reachable": "可达",
            "unknownRole": "角色未知",
            "prefixConflict": "前缀冲突",
            "noLiveEntities": "没有实时实体",
            "addressConflict": "HA 地址冲突",
            "resolveFirst": "请先在 HA 中解决",
            "cleanupCandidate": "HA 清理候选项",
            "identityChanged": "节点身份已更改",
            "conflictHelp": "RUBISE 不会自动重新关联它。请先在 Home Assistant 中解决冲突的 ESPHome 条目。"
          },
          "drawer": {
            "overview": "概览",
            "diagnostics": "诊断",
            "entities": "实体",
            "services": "服务",
            "navigation": "设备详情"
          },
          "labels": {
            "role": "角色",
            "state": "状态",
            "origin": "来源",
            "availability": "可用性",
            "entities": "实体",
            "services": "服务",
            "node": "ESPHome 节点",
            "lastEvent": "最后事件",
            "lastProbe": "上次探测",
            "haDevice": "Home Assistant 设备",
            "capabilities": "功能",
            "profile": "角色配置",
            "probeResult": "探测结果",
            "readerChannel": "读卡器通道",
            "relayTransport": "继电器传输",
            "credentialClass": "凭据类别",
            "inputs": "凭据输入",
            "lastActivity": "最后的安全活动",
            "lastProbeSuccess": "上次成功的探测",
            "bootAnnouncement": "启动公告",
            "transport": "原生 API 传输",
            "synchronization": "状态同步",
            "pendingReboot": "待处理的重启原因",
            "recoveryLevel": "恢复退避级别"
          },
          "manual": "手动",
          "deviceCountOne": "1 个设备",
          "deviceCount": "{{count}}个设备",
          "unknownNode": "未知节点",
          "outgoingServices": "Home Assistant 到 ESPHome",
          "navigation": "ESPHome 管理器视图",
          "incomingServices": "ESPHome 到 Home Alarm",
          "health": {
            "online": "已连接到 Home Assistant。",
            "fingerprintReady": "指纹读卡器已就绪。",
            "disabled": "设备已在 RUBISE 中停用。",
            "waiting": "正在等待关联实体的状态。",
            "fingerprintAction": "指纹安全需要关注。",
            "firmwareAction": "指纹固件需要关注。",
            "unavailable": "当前没有可用的关联实体。"
          },
          "subtitle": "{{count}}个受管设备",
          "copied": "已复制到剪贴板。",
          "sectionHelp": {
            "removed": "已从发现中排除。",
            "discovered": "在 Home Assistant 中找到的候选项。",
            "suppressed": "自动重新发现已被阻止。"
          },
          "entitySummary": "已关联{{count}}个 Home Assistant 实体",
          "notObserved": "重启后尚未观察到",
          "noEntities": "没有关联的 Home Assistant 实体。",
          "serviceCount": "{{incoming}}个传入 · {{outgoing}}个传出",
          "copyFailed": "无法复制到剪贴板。",
          "noOutgoingServices": "此角色没有传出服务。",
          "noIncomingServices": "此角色没有传入服务。",
          "noFingerprint": "此读卡器未声明指纹功能。",
          "noReaderDiagnostics": "此设备角色没有读卡器专用的诊断信息。",
          "bootAnnouncement": {
            "pending": "待处理",
            "received": "已收到"
          },
          "synchronization": {
            "pending": "待处理",
            "ready": "就绪",
            "unavailable": "不可用",
            "unknown": "未观察到"
          },
          "transportHealthySyncUnavailable": "传输健康，但状态同步不可用。",
          "form": {
            "role": "角色",
            "chooseRole": "选择角色",
            "deviceLabel": "设备标签",
            "haDeviceId": "HA 设备 ID",
            "noBuilderLink": "无构建器关联",
            "bridgeBehavior": "桥接行为",
            "credentialReader": "凭据读卡器",
            "entityIds": "关联的实体 ID",
            "suggestedRole": "建议的角色：{{role}}。",
            "node": "ESPHome 节点／服务前缀",
            "builderModule": "关联的 YAML 构建器模块",
            "deviceLabelHelp": "仅在 Home Alarm 中显示的友好名称。",
            "roleRequired": "保存之前，请选择受管设备的角色。",
            "nodeHelp": "用于构建诸如 node_alarm_state_update 之类的服务名称。",
            "roleHelp": "控制生成的传入和传出服务配置。",
            "haDeviceIdHelp": "可选的注册表设备 ID。可用时，发现会自动填写。",
            "entityIdsHelp": "可选的以逗号分隔的实体，用于上下文和未来的功能推断。",
            "builderModuleHelp": "仅为可选的关联关系。构建器 YAML 和实时设备管理保持相互独立。",
            "bridgeBehaviorHelp": "传入的 ESPHome 布防和撤防服务使用常规的 Home Assistant 警报路径，并带有所提供的代码或 PIN。它们绝不会绕过 PIN 或锁定检查。"
          },
          "purge": {
            "title": "清除{{name}}",
            "resetSecurity": "重置模块安全",
            "keepSecurityHelp": "如果不重置，模块将保持锁定。RUBISE 会保留其密码，以便重新添加该模块。",
            "deleteSlot": "删除一个模板槽位",
            "deleteAll": "删除所有指纹模板",
            "warning": "永久删除此 ESPHome 配置。此实例的指纹凭据会立即被撤销。硬件清理会在可能时立即运行；如果设备离线，则对于确切的已停用设备，清理仍保持待处理。"
          },
          "confirm": {
            "restore": "要恢复{{name}}吗？",
            "rediscovery": "要允许重新发现{{name}}吗？",
            "remove": "要从 ESPHome 管理器中移除{{name}}吗？其 RUBISE 服务和派生的凭据权限将被撤销，但历史会保留，设备可以以停用状态恢复。"
          },
          "feedback": {
            "reloaded": "ESPHome 桥接已重新加载。",
            "purged": "受管的 ESPHome 设备已清除。",
            "enabled": "设备已启用，桥接已重新加载。",
            "disabled": "设备已停用，桥接已重新加载。",
            "rediscoveryAllowed": "已再次允许自动重新发现。",
            "saved": "受管的 ESPHome 设备已保存，桥接已重新加载。",
            "discoveryFound": "发现找到了{{count}}个 ESPHome 设备候选项。",
            "excluded": "受管的 ESPHome 设备已排除，桥接已重新加载。",
            "restored": "受管的 ESPHome 设备已以停用状态恢复。",
            "operationFailed": "ESPHome 管理器操作未完成。重试之前请刷新设备状态。",
            "partialFailure": "配置已保存，但后续操作仍待处理或已失败。请查看设备状态并重试。"
          },
          "deviceCount_one": "{{count}}个设备",
          "subtitle_one": "{{count}}个受管设备"
        },
        "relay": {
          "labels": {
            "actionPermission": "HA 操作权限",
            "expectedFirmware": "预期的固件",
            "observedFirmware": "观察到的固件",
            "connection": "解析出的连接",
            "connectionEvidence": "连接证据",
            "lastIngressResult": "最近的接入结果",
            "actionRegistered": "RF 操作已注册",
            "lastIngress": "最近被接受的 RF 接入",
            "ingressCounts": "接入已收到／已接受／已拒绝"
          },
          "actions": {
            "regenerateV3": "生成新固件",
            "openBuilder": "打开继电器固件构建器"
          },
          "health": {
            "applicationError": "原生 API 往返正常，但内置 RF 路由不可用。",
            "firmwareUpdateRequired": "此设备的固件对当前版本的 RUBISE 来说太旧，因此它发送的内容都无法送达。"
          }
        }
      },
      "help": {
        "title": "帮助",
        "required": "必填",
        "optional": "可选",
        "sensitive": "敏感",
        "roles": {
          "alarm_panel": {
            "title": "警报面板",
            "description": "键盘／显示屏设备，接收实时状态和策略更新，并通过 RUBISE 常规的安全管道请求布防、撤防、凭据、配对和紧急意图。"
          },
          "title": "受管角色",
          "state_checker": {
            "title": "状态检查器",
            "description": "显示屏或 LED 状态设备，接收警报状态、触发、传感器、配对和 SOS 更新。Home Assistant 仍然是权威。"
          },
          "relay": {
            "title": "RF 接收器桥接",
            "description": "接收原始或规范化的 RF 传感器活动，并将其转发到 RUBISE。此角色不是通用的物理警笛、频闪灯或输出继电器控制器。"
          }
        },
        "copyExample": "复制示例",
        "builder": {
          "title": "YAML 构建器",
          "description": "YAML 构建器会为所选的开发板、显示屏和 RUBISE 角色创建受支持的起始配置和服务约定。",
          "limit": "它不是 ESPHome 仪表板、编译器或刷写工具。在依赖它之前，请在你的 ESPHome 安装中验证生成的 YAML，将机密保存在 ESPHome 的机密中，编译它，并测试真实的硬件。",
          "supportedRoles": "支持的角色",
          "supportedBoards": "支持的开发板预设",
          "generatorVersion": "生成器约定版本",
          "guideline": "请将生成的 YAML 视为可用的示例，而不是唯一受支持的设计。ESPHome 管理器的价值在于其协议：基于原生 API 的、按角色划分的服务，按服务特征码进行发现，状态和策略同步，连接检查，以及 RUBISE 的命令安全。实现了同样服务的、经过改编或手写的 YAML，同样受到支持。"
        },
        "copySuccess": "示例已复制。",
        "direction": {
          "deviceToRubise": "设备到 RUBISE",
          "rubiseToDevice": "RUBISE 到设备"
        },
        "manager": {
          "title": "受管设备",
          "description": "“受管设备”将已在 Home Assistant 中注册的 ESPHome 节点连接到某个 RUBISE 角色。该角色控制 RUBISE 注册和调用哪些节点范围的服务。",
          "discovery": "发现只会提出候选项。添加设备之前，请查看节点前缀和角色；角色推断是有意保守的。更改自定义 YAML 服务之后，请重新加载桥接。"
        },
        "troubleshooting": {
          "title": "故障排除",
          "item2": "没有状态更新：请发送 status_ping，确认设备已启用且在线，然后检查 ESPHome 和 Home Assistant 日志。",
          "item3": "命令被拒绝：请阅读 command_result；检查警报状态、模式可用性、PIN 策略、权限和锁定。",
          "item1": "缺少服务：请检查节点前缀、角色、生成的 API 服务、桥接重新加载以及 Home Assistant 操作权限。",
          "item4": "RF 活动被忽略：请确认 RF 接收器角色，并发送有效的原始帧，或完整的规范化传感器事件。",
          "item7": "帮助中的示例已过时：请使用此处显示的确切运行时服务列表，并连同安全诊断信息报告架构版本。",
          "item6": "生成的 YAML 不再通过验证：请比较 ESPHome 版本更改并重新生成，然后再次运行 ESPHome 验证和编译。",
          "item5": "显示屏或键盘行为不正确：请将生成的开发板、显示屏、旋转、尺寸、引脚以及触摸／按键矩阵设置与真实硬件进行比较。"
        },
        "openBuilder": "打开 YAML 构建器",
        "availableRoles": "适用的角色",
        "limitations": {
          "title": "当前限制",
          "item1": "ESPHome 管理器不会编译、刷写、更新或恢复 ESPHome 固件。",
          "item3": "RF 接收器角色不提供通用的物理警报输出继电器约定。",
          "item2": "角色发现和硬件推断只是建议，而不是接线或功能的证明。",
          "item4": "自定义 YAML 和第三方组件仍由管理员负责，并且可能随 ESPHome 版本而变化。",
          "item5": "服务被接受表示 RUBISE 已处理请求；并不能证明物理显示屏、蜂鸣器、读卡器或继电器已正确动作。",
          "item6": "fingerprint_delete_all 可能由生成的警报面板 YAML 声明为本地兼容挂钩，但 RUBISE 目前不会通过受管运行时约定调用它。"
        },
        "testing": {
          "title": "安全测试流程",
          "step1": "保留一条可用的恢复路径，并备份已部署的 YAML。",
          "step4": "在测试控制之前，先使用 status_ping 并检查返回的状态。",
          "step2": "刷写之前先验证并编译；警告不等于硬件已验证。",
          "step3": "确认 Wi-Fi、原生 API、加密、OTA 和时间同步。",
          "step5": "在警报处于撤防状态且没有进行中事件时，一次测试一个已授权的操作。",
          "step6": "在实际设备上验证 command_result、历史、PIN 锁定行为、重新连接行为和物理输入。"
        },
        "filterRole": "按角色筛选服务",
        "setup": {
          "title": "完整的设置教程",
          "step1": "安装 ESPHome，并将 ESPHome 集成添加到 Home Assistant。",
          "step4": "在刷写设备之前，请在你的 ESPHome 安装中验证并编译 YAML。",
          "step2": "创建 YAML 构建器模块，选择角色和受支持的硬件，然后生成 YAML。",
          "step3": "检查替换项、引脚、显示屏接线、API 加密、OTA 身份验证和 Wi-Fi 机密。",
          "step7": "重新加载 ESPHome 桥接，并在 Home Assistant 开发者工具中确认存在预期的节点范围服务。",
          "step5": "将设备添加到 Home Assistant，并在其调用 RUBISE 服务时启用“允许设备执行 Home Assistant 操作”。",
          "step6": "打开“受管设备”，发现或添加该节点，验证其服务前缀，并分配匹配的角色。",
          "step8": "先测试状态同步，然后在警报处于撤防状态、并使用正常的授权凭据的情况下测试命令。"
        },
        "serviceReference": {
          "title": "完整的服务参考",
          "description": "服务的作用范围限于 ESPHome 节点。请将 <NODE> 替换为已配置的服务前缀。设备到 RUBISE 的服务由 RUBISE 注册；RUBISE 到设备的服务必须由设备 YAML 声明。"
        },
        "filterDirection": "按方向筛选服务",
        "pinPolicies": "外部平台 PIN 策略",
        "copyError": "无法复制该示例。",
        "custom": {
          "title": "更改生成的或自定义的 YAML",
          "warning": "请重新生成到一个单独的文件，并在替换已部署的 YAML 之前比较更改。每次 ESPHome 版本、开发板、框架、引脚、组件或服务架构发生更改之后，请重新验证并编译。",
          "description": "我们鼓励你为其他开发板、显示屏、键盘、布局或额外的传感器改编生成的 YAML，或编写你自己的 YAML。请保持节点前缀、服务键、字段名称和字段类型与此运行时参考一致：RUBISE 依赖的正是这些。重写时，请保留或重新实现生成的恢复和指纹保护逻辑。"
        },
        "noFields": "此服务没有载荷字段。",
        "sync": {
          "title": "状态、策略和结果同步",
          "authority": "布防和撤防请求进入常规的 RUBISE 命令路径。在设备收到命令结果之前，会先强制执行 PIN 权限、锁定、模式可用性、已触发状态规则和全局布防状态保护。",
          "description": "设备状态 ping 会请求 RUBISE 返回当前的警报状态，对于警报面板，还会返回当前的命令／PIN 策略。状态检查器和警报面板的更新携带后端快照，而不是创建第二个警报状态机。"
        },
        "contract": {
          "device_policy_sync": "向警报面板发送当前的 PIN 要求和外部平台策略。",
          "state_sync": "请求实时的后端状态快照；警报面板还会收到命令策略同步。",
          "intent_pipeline": "将键盘、凭据、配对、SOS 或胁迫意图路由到相应的 RUBISE 工作流。",
          "sensor_pipeline": "通过相应的 RUBISE 传感器管道路由有效的原始 RF 帧或规范化的传感器活动。",
          "device_feedback": "返回后端的命令结果，使设备可以显示已接受、已拒绝、已锁定或错误的反馈。",
          "event_or_state_update": "向设备发送以后端为权威的事件或状态快照。送达失败不会改变警报状态。",
          "pairing_event": "为已配置的 RUBISE 配对流程发布配对信号；它不会直接创建警报传感器。",
          "command_result": "运行常规的 RUBISE 警报命令管道，并在受支持时向发起的受管设备返回结构化的命令结果。"
        },
        "unavailable": "ESPHome 帮助暂时不可用。受管设备和 YAML 构建器仍然可用。",
        "nativeApiNotice": "RUBISE ESPHome 模块使用 Home Assistant 的原生 ESPHome API。这些受管服务约定不需要 MQTT。",
        "description": "为 RUBISE 设置 ESPHome 设备，了解每个受管角色，并使用完整的原生 API 服务参考。",
        "acceptedValues": "可接受的值"
      },
      "gpioPlanner": {
        "resolve": "解决冲突／重新应用建议",
        "planning": "正在规划…",
        "applied": "已应用无冲突的 GPIO 方案。",
        "insufficient": "所选模块需要更多的 GPIO；请查看所报告的分配。",
        "capacity": "没有可用的安全 GPIO 分配给{roles}。请停用某个模块、减小键盘尺寸，或在下方配置更大的开发板。",
        "risky": "高风险引脚：{details}。",
        "unverified": "未经验证的开发板引脚：{details}。",
        "extendedTitle": "我使用的开发板具有额外的 GPIO",
        "extendedHelp": "允许在所选的经典 ESP32 配置之外手动输入 GPIO0–GPIO99。它不允许重复的非总线接线或已知的电气无效分配。",
        "auto": "自动选择",
        "custom": "自定义分配",
        "shared": "{source}；共享{bus}总线线路。",
        "displayEnable": "启用显示屏",
        "displayHelp": "对于仅按钮、仅凭据或无显示屏的面板，请将其停用。",
        "ledEnable": "启用状态 LED",
        "ledHelp": "当面板没有独立的或 RGB 状态指示灯时，请将其停用。",
        "addButton": "添加物理按钮",
        "buttonLimit": "最多八个按钮。每次完成的长按在松开时只运行一个对应时长的操作。",
        "press": "短按（少于 3 秒）",
        "hold3": "长按 3–5 秒",
        "hold5": "长按 5–10 秒",
        "hold10": "长按 10 秒或更久",
        "moveUp": "上移按钮",
        "moveDown": "下移按钮",
        "removeButton": "移除按钮"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "时钟／SCK",
          "reset": "复位／RST",
          "cs": "片选／SDA",
          "clockHelp": "必需的 RC522 SPI 时钟。",
          "mosiHelp": "控制器到读卡器的输出。",
          "misoHelp": "读卡器到控制器的输出。",
          "resetHelp": "可选。IRQ 通常保持不连接。",
          "csHelp": "RC522 上标有 SDA 的引脚是 SPI 片选，而不是 I²C SDA。"
        },
        "spi": {
          "title": "RC522 SPI 总线",
          "useBoardDefaults": "使用此开发板推荐的 SPI 引脚",
          "custom": "自定义 SPI 模式：必须同时选择时钟、MOSI 和 MISO。",
          "resolved": "根据所选开发板解析：时钟 {clk}，MOSI {mosi}，MISO {miso}。",
          "unknownBoard": "此自定义开发板没有已知的 SPI 默认值。请关闭开发板默认值，并选择全部三个 SPI 引脚。"
        },
        "enable": "启用 RC522 RFID／NFC 读卡器",
        "powerWarning": "RC522 仅使用 3.3 V 供电。连接到 5 V 可能会损坏读卡器。",
        "description": "RC522 需要完整的 SPI 总线。时钟、MOSI 和 MISO 默认来自所选的开发板配置。"
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "已复制",
          "copyYaml": "复制 YAML",
          "copyKey": "复制密钥",
          "download": "下载",
          "title": "生成的 YAML",
          "downloadStageOne": "下载第 1 阶段",
          "downloadStageTwo": "下载第 2 阶段",
          "copyStageOne": "复制第 1 阶段 YAML",
          "copyStageTwo": "复制第 2 阶段 YAML",
          "stageOneTitle": "第 1 阶段：轮换模块密码",
          "savedApiKey": "此 YAML 已保存的 API 加密密钥",
          "stageTwoTitle": "第 2 阶段：使用新密码重新连接",
          "stageTwoLocked": "请确认第 1 阶段已完成，以显示并启用第 2 阶段。",
          "stageOneAck": "我已成功刷写第 1 阶段，并保留了生成的密码。",
          "savedApiKeyHelp": "此密钥与此构建器模块一起存储，并在重新生成此 YAML 时复用。",
          "stageTwoHelp": "请其次刷写此文件。它使用同一个生成的密码，不会再尝试一次轮换。",
          "stageOneHelp": "请先刷写此文件。它使用当前或出厂密码连接，并写入新生成的密码。"
        },
        "localTo": "到",
        "consider": "请考虑：",
        "meta": {
          "noManualFiles": "无需手动文件",
          "oneFlash": "刷写 1 次固件",
          "passwordBinding": "密码绑定",
          "twoFlashes": "刷写 2 次固件",
          "stockEsphome": "原装 ESPHome 组件",
          "manualCopy": "手动复制组件",
          "offlineCompile": "本地复制之后可离线",
          "noModuleIdentity": "不检查模块身份",
          "firstCompileInternet": "首次编译需要联网",
          "enhanced": "密码和地址绑定"
        },
        "default": "推荐的默认值",
        "title": "指纹模块安全",
        "methods": {
          "native": {
            "title": "原生 ESPHome 两次刷写保护",
            "risk": "两次刷写都是必需的。丢失生成的密码或跳过第 2 阶段，可能导致模块无法访问。",
            "body": "使用原装 ESPHome。第 1 阶段更改模块密码；第 2 阶段使用相同的密码重新连接，并移除更改密码的指令。"
          },
          "unprotected": {
            "title": "未受保护的原生兼容模式",
            "body": "使用原装的基于槽位的指纹操作，只需一次刷写，也不需要外部组件。",
            "risk": "通信成功并不能识别原始的实体模块。具有匹配已录入槽位的兼容替换品可能会被接受。"
          },
          "github": {
            "title": "来自固定版本 GitHub 发布的增强保护",
            "risk": "首次编译需要访问 GitHub。该发布版本已被固定，只有在你有意选择更新版本时才会改变。",
            "body": "粘贴一份 YAML 并只刷写一次。ESPHome 会从不可变的发布版本下载 RUBISE 的独立指纹组件。连接之后，RUBISE 会配置并验证随机的模块密码和地址。"
          },
          "local": {
            "title": "来自本地组件副本的增强保护",
            "risk": "你必须保持本地副本完整，并在选择更新的组件协议时手动更新它。",
            "body": "使用同样的增强组件，在你手动将五个组件文件复制到 ESPHome 的 components 文件夹之后，无需依赖在线编译。"
          }
        },
        "localFiles": "目标位置必须恰好包含：",
        "localIntro": "复制仅含组件的发布版本，或复制",
        "nativeWarning": "请在第 2 阶段之前完成第 1 阶段。两个生成的文件共用同一个密码。请妥善保管；RUBISE 绝不会在诊断信息中打印它。"
      },
      "builder": {
        "addModule": "添加模块／设备",
        "addModuleHeading": "添加 ESPHome 模块",
        "cancel": "取消",
        "close": "关闭",
        "configureRc522": "配置 RC522",
        "copied": "已复制！",
        "copySecrets": "复制 secrets.yaml",
        "currentGenerator": "当前生成器",
        "definitionValid": "定义有效",
        "definitionValidWarnings": "定义有效，但有警告",
        "delete": "删除",
        "deleteConfirm": "要删除{{name}}吗？",
        "downloadSecrets": "下载 secrets.yaml",
        "duplicate": "复制",
        "edit": "编辑",
        "editModule": "编辑 ESPHome 模块",
        "empty": "尚无硬件模块。添加继电器、状态检查器、警报面板或凭据读卡器模块，即可生成第一份 ESPHome YAML。",
        "expandedHint": "当前接线预览的放大视图。",
        "generate": "生成",
        "generatedSecrets": "生成的 secrets.yaml",
        "generatedSecretsHelp": "此文件包含主 YAML 所引用的机密名称的明文值。请将这些条目放入 ESPHome 的 secrets.yaml，或合并到现有文件中。",
        "intro": "根据已保存的模块定义构建 Home Alarm 硬件 YAML。继电器、状态检查器、警报面板和凭据读卡器的生成共用此构建流程。",
        "moduleDeleted": "模块已删除。",
        "moduleLabel": "模块标签",
        "moduleLabelHelp": "显示在此面板中的已保存构建器名称；它也会生成友好名称、slug 和机密名称的默认值。",
        "moduleType": "模块类型",
        "moduleTypeHelp": "选择硬件角色。继电器、状态检查器、警报面板和凭据读卡器使用相同的构建流程，但只显示匹配的控件。",
        "needsConfiguration": "需要配置",
        "noYamlUntilValid": "在验证通过之前，不会显示任何 YAML。ESPHome 编译仍在 Home Assistant 之外进行。",
        "notValidated": "未验证",
        "save": "保存",
        "saving": "正在保存…",
        "scaffold": "脚手架",
        "scaffoldOnly": "此类型的 YAML 生成在 v1 中仅为脚手架。",
        "toolbarHint": "此构建器会验证配置和生成的结构，但不会在 Home Assistant 内部编译 ESPHome。",
        "validate": "验证",
        "validationBlocked": "定义验证阻止了生成。",
        "validationPassed": "定义验证已通过。ESPHome CLI 验证和编译是另外的检查。",
        "validationWarnings": "定义验证已通过，但有警告。ESPHome CLI 验证和编译是另外的检查。",
        "wiringPreview": "接线预览",
        "zoomTip": "提示：浏览器缩放或双指缩放在此处很适合用来检查紧凑的布线细节。",
        "guidelineTitle": "生成的 YAML 只是一个起点",
        "guidelineNotice": "它按生成的内容即可工作，但请将其视为指导，并根据你自己的硬件和需求加以调整。真正的价值在于 ESPHome 管理器的协议：它能找到任何保留了节点前缀及其角色服务名称和字段的 ESPHome 设备，使其与警报保持同步，检查其连接，并让其命令经过 RUBISE 常规的安全检查。“帮助”中列出了每一个服务。"
      },
      "ui": {
        "actionButtons": "操作按钮",
        "activeBuzzer": "有源蜂鸣器",
        "activeBuzzerSounder": "有源蜂鸣器 / 声音提示",
        "advanced": "高级",
        "advancedPathBoardsNotListed": "适用于上面未列出的开发板的高级路径。请输入准确的 ESPHome 开发板 ID。",
        "alarmPanelWiringGuide": "报警面板接线指南",
        "alarmPanelWiringPreview": "报警面板接线预览",
        "allListedLevelsEmittedExactly": "所列的每个级别都按所选原样输出。NONE 会关闭固件日志；DEBUG、VERBOSE 和 VERY_VERBOSE 还会以 115200 波特率开启 UART 串口日志。",
        "allowedControlledBenchSetupBut": "可用于受控测试，但强烈不推荐，因为备用接入点开启期间，范围内的任何人都可以连接。",
        "allowedControlledBenchSetupBut2": "可用于受控测试，但强烈不推荐。",
        "alwaysRequirePinLocally": "始终要求在本地输入 PIN",
        "anyInputCapableGpioChoose": "可自选任意支持输入的 GPIO。将此 ESP32 引脚连接到指纹模块的 TX 触点。",
        "anyOutputCapableGpioChoose": "可自选任意支持输出的 GPIO。将此 ESP32 引脚连接到指纹模块的 RX 触点。",
        "apiEncryptionKeyCopied": "API 加密密钥已复制。",
        "apiEncryptionKeyGeneratedSave": "API 加密密钥已生成。请保存模块，使其保留在此 YAML 中。",
        "apiEncryptionKeyValue": "API 加密密钥值",
        "apiSecretName": "API 密钥名称",
        "arduinoDefaultAlarmPanelCredential": "报警面板、凭据读取器和健康检查构建默认使用 Arduino，但如需尝试其他框架，可以更改。",
        "armingRepeatInterval": "布防重复间隔",
        "assignManagedSensor": "分配受管传感器",
        "backendStillValidatesEveryCommand": "后端仍会验证每条命令；此选项只决定实体面板何时在本地请求确认。",
        "backlightGpio": "背光 GPIO",
        "base64Hint": "ESPHome 需要由 32 个随机字节生成的 base64 值。",
        "beepDuringArmingCountdown": "布防倒计时期间蜂鸣",
        "beepDuringTrigger": "警报触发时蜂鸣",
        "beepSensorEvents": "传感器事件时蜂鸣",
        "beepStateChanges": "状态变化时蜂鸣",
        "bindEachLed": "将每个 LED 输出分配给一个受管 RUBISE 传感器。这将取代之前固定的 {{first}}、{{second}} 等命名。",
        "blueLed": "蓝色 LED",
        "boardIdHint": "请将 ESPHome 开发板 ID 与框架分开选择。继电器默认使用 ESP-IDF；报警面板、凭据读取器和健康检查使用 Arduino。",
        "boardPreset": "开发板预设",
        "boardSpiDefaults": "使用开发板默认的 SPI 值",
        "builderGeneratesEsphomeMatrixKeypad": "生成器基于 ESPHome 的 matrix_keypad 和 key_collector 构建。如果按下 2 返回 4，或按下 A 返回 *，说明行和列接反了。",
        "buzzerBeepDuration": "蜂鸣器蜂鸣时长",
        "buzzerSignalGpio": "蜂鸣器信号 GPIO",
        "buzzerVoltage": "蜂鸣器电压",
        "chooseHomeAlarmManagedSensor": "选择应点亮此 LED 的受管 RUBISE 传感器。",
        "clearGpios": "清除 GPIO",
        "clockFormat": "时钟格式",
        "colorTag": "颜色标签",
        "columnsFirst": "先列后行",
        "columnsFirst2": "先列后行",
        "commandFeedbackWakeDuration": "命令后的唤醒时间",
        "commonAnodeShownFourthLed": "共阳极仅显示为 LED 的第四个引脚。电源接线和公共线有意不绘制。",
        "commonCathodeShownFourthLed": "共阴极仅显示为 LED 的第四个引脚。接地接线和公共线有意不绘制。",
        "compactDashboardLayoutEnabledLarger": "传感器分组较多时，面板启用紧凑布局。",
        "connectPn532Sck": "连接到 PN532 模块的 SCK。",
        "connectorOrder": "接口顺序",
        "connectorOrderCurrently": "当前接口顺序为 {{order}}。",
        "connectorOrderPreviewNote": "接口顺序：{{order}} · 预览使用生成器中当前选择的 GPIO。",
        "connectorShort": "接口：{{order}}",
        "controlsSmallClockShownGenerated": "控制生成的报警面板屏幕上显示的小时钟。",
        "copied": "已复制！",
        "copy": "复制",
        "copyFailedSelectTextCopy": "复制失败。请选中文本后手动复制。",
        "credentialOutput": "凭据输出",
        "credentials": "凭据",
        "currentlyDisabled": "当前已禁用",
        "customBoardHasNoKnown": "此自定义开发板没有已知的默认 SPI 值。请选择全部三个总线引脚。",
        "customSpiStored": "自定义 SPI 总线引脚保存在此面板的定义中。",
        "dedicatedPn532ChipSelectPin": "PN532 专用的片选（chip select）引脚。",
        "defaultBackendBehaviorRequiresPin": "除非 RUBISE 另有设置，否则后端默认要求输入 PIN 才能撤防。",
        "defaultOneBeepPerSecond": "默认情况下，面板等待或布防期间每秒蜂鸣一次。",
        "defaultPathLowCurrentActive": "适用于低功耗有源蜂鸣器的默认路径，可直接由 3.3 V GPIO 驱动。",
        "definitionValidationFoundIssues": "定义验证发现了问题。",
        "definitionValidationPassed": "定义验证通过。",
        "deviceSlug": "设备简称",
        "disabled": "已禁用",
        "disabledBecauseSetupApOpen": "已禁用，因为设置接入点处于开放状态。",
        "discreteLedCount": "单个 LED 数量",
        "display": "显示屏",
        "displayBacklight": "显示屏背光",
        "displayDisabled": "显示屏已禁用",
        "displayI2cAddress": "显示屏 I2C 地址",
        "displayPreset": "显示屏预设",
        "displayReset": "显示屏复位",
        "displayUpdateInterval": "显示屏刷新间隔",
        "displayedHomeAssistantUsedFallback": "显示在 Home Assistant 中，并用于备用设置接入点的名称。",
        "displayedHomeAssistantUsedSetup": "显示在 Home Assistant 中，并用于设置接入点的标签。",
        "eachLedSlotBindsOne": "每个 LED 位置分配给一个受管传感器。可以同时点亮多个 LED。",
        "editMs": "以毫秒编辑",
        "editSeconds": "以秒编辑",
        "effectiveMatrixMapping": "实际矩阵映射",
        "enableActiveBuzzerSounder": "启用有源蜂鸣器 / 声音提示",
        "enableAs608GrowFingerprintReader": "启用 AS608 / Grow 指纹读取器",
        "enableMatrixKeypad": "启用矩阵键盘",
        "enablePhysicalActionButtons": "启用实体操作按钮",
        "enablePn532NfcReaderSpi": "启用 PN532 NFC 读取器（SPI）",
        "enabledDefaultPanelSoundsAlive": "默认启用，使面板在警报触发时能被听到。",
        "enabledLedChannels": "已启用的 LED 通道",
        "enablesDetailedFingerprintComponentMessages": "当日志级别为 DEBUG 或更详细时，开启指纹组件的详细消息。所选日志级别仍起决定作用；如果读取器使用 GPIO1/GPIO3，这两个引脚保持保留。",
        "encryptedApiKeyEsphome2026": "使用 API 密钥加密（ESPHome 2026.9 或更新）",
        "esp32ControllerOutputPn532Mosi": "ESP32 控制器到 PN532 模块 MOSI 的输出。",
        "espIdfDefaultRelayBuilds": "继电器构建默认使用 ESP-IDF。",
        "espIdfDefaultsCanVery": "ESP-IDF 默认值对于临界的 OLED 接线可能太短。当显示屏返回 NACK 或偶尔报告错误时，请使用 10 ms 或 13 ms。",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API 加密需要由恰好 32 个随机字节生成的 base64。",
        "esphomeDefault50khz": "ESPHome 默认值（50 kHz）",
        "esphomeDeviceBuilderOlderThan": "仅当你的 ESPHome Device Builder 低于 2026.9 且不支持 OTA 加密时使用。密码可验证更新，但固件以未加密方式发送，且 ESPHome 2026.9+ 会警告这会浪费闪存和 RAM。已运行加密固件的设备在此模式下需要先从 2026.9+ 的构建器安装（或通过 USB 烧录），旧版构建器才能更新它。",
        "esphomeFrameworkDefault": "ESPHome / 框架默认值",
        "esphomeManagerCompatibility": "ESPHome Manager 兼容性",
        "esphomeNodeNameHaService": "ESPHome 节点名称。HA 服务前缀使用下划线而不是连字符。",
        "esphomeNodeNameKeepLowercase": "ESPHome 节点名称。请使用小写字母和连字符。",
        "esphomeNodeNameLowercaseLetters": "ESPHome 节点名称。请使用小写字母、数字和连字符。",
        "esphomeReportsDisplayCommunicationFailed": "如果 ESPHome 报告与显示屏通信失败，请先使用默认值或 50 kHz，在 I2C 扫描日志中确认地址，然后检查 SDA/SCL 接线和上拉电阻。",
        "esphomeSecretsYamlReferences": "使用 ESPHome 的 secrets.yaml 引用",
        "expandPreview": "展开预览",
        "expandTimingLedBehaviorControls": "展开以查看 LED 时序和行为控制。默认隐藏，使常见接线保持清晰。",
        "expandedViewDisplayBusPer": "显示屏总线和各传感器 LED 输出的展开视图。",
        "expandedViewEsp32RelayBoard": "ESP32 继电器和射频接收器接线的展开视图。",
        "expandedViewKeypadDisplayLeds": "键盘、显示屏、LED、蜂鸣器和可选模块走线的展开视图。",
        "fingerprintReader": "指纹读取器",
        "fingerprintSensing": "指纹检测",
        "fingerprintStartupDiagnostics": "启动时指纹诊断",
        "fingerprintUartBaudRate": "指纹读取器 UART 波特率",
        "fingerprintWorkflow": "已打开指纹流程“{{action}}”。安装前请检查生成的固件。",
        "fingerprintWorkflowStage": "已打开阶段 {{stage}} 的指纹流程“{{action}}”。请检查、下载并安装高亮的固件阶段。",
        "firmwareUpdatesApiEncryptionKey": "固件更新使用 API 加密密钥，因此传输是加密的，不需要单独的 OTA 密码。需要 ESPHome Device Builder 2026.9 或更新版本。如果设备仍运行由低于 2026.9 的 ESPHome 构建的固件，构建器不会向其发送加密更新：请先用 2026.9+ 的构建器以旧模式安装一次，然后切换回常规模式。",
        "firstKeypadWiresInterpretedColumns": "键盘前面的导线按列读取，其余按行读取。",
        "firstKeypadWiresInterpretedRows": "键盘前面的导线按行读取，其余按列读取。",
        "followRubiseBackendPolicy": "遵循 RUBISE 后端策略",
        "framework": "框架",
        "friendlyDeviceName": "设备显示名称",
        "future": "未来",
        "generatedPanelServicesMatchAlarm": "生成的面板服务与 alarm_panel 角色匹配：alarm_state_update、alarm_triggered、sensor_activity、pairing、command_result、live command_policy_update，以及发出的 arm/disarm/keypad_intent 调用。报警面板使用 Home Assistant 中的 ESPHome API 服务，而不是 MQTT。",
        "generatedServicesMatchCredentialReader": "生成的服务与 credential_reader 角色匹配：规范输入 credential_scan，以及相关的读取器反馈、登记、识别和状态服务。此设备从不发布布防或撤防命令，也从不在本地授权凭据。",
        "generationBlockedValidation": "生成被验证阻止。",
        "genericSensorType": "通用",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 是常见 ESP32 继电器构建的推荐默认值。高于 GPIO39 的引脚会显示以便规划，但 ESP32 的验证会将其阻止。",
        "gpioAssignments": "GPIO 分配",
        "gpioNumber": "GPIO 编号",
        "greenLed": "绿色 LED",
        "ground3v3OtherCommonReturn": "地线、3V3 和其他公共回路有意省略，以保持接线清晰可读。",
        "groundReturnShownPinoutRouted": "地线/回路仅显示在引脚布局中。接线预览只绘制信号路径。",
        "howLongDisplayStaysAwake": "状态变化或重新连接后，显示屏保持唤醒的时长。",
        "howLongEachSensorLed": "活动后每个传感器 LED 点亮的时长。",
        "howLongPairingSuccessDuplicate": "配对成功、重复或失败的消息保持可见的时长。",
        "howLongSensorActivityStays": "传感器活动在屏幕上保持可见的时长。",
        "howLongStartupScreenStays": "通电后欢迎屏保持可见的时长。",
        "howLongStartupStatusLed": "通电后欢迎状态和 LED 自检保持活动的时长。",
        "howManyPerSensorLeds": "此面板应为每个传感器控制多少个 LED。",
        "i2cAddress": "I2C 地址",
        "i2cBusSpeed": "I2C 总线速度",
        "i2cDisplayHeader": "I2C 显示屏标头",
        "i2cTimeout": "I2C 超时",
        "inputFeedbackWakeDuration": "输入后的唤醒时间",
        "integratedHomeAlarmRfBridge": "内置 RUBISE RF Bridge",
        "keep0DoNotWant": "如果心跳流量不应唤醒面板显示屏，请保持为 0。",
        "keypad": "键盘",
        "keypadConnectorStatus": "键盘接口顺序已设为 {{order}}。实际行：{{rows}}。实际列：{{columns}}。",
        "keypadDisabled": "键盘已禁用",
        "keypadRecommendedDefaults": "推荐默认值：A = 布防（在家），B = 布防（离家），C = 清除输入，D = 撤防。# 键可确认撤防，* 键可清除已输入的 PIN。",
        "keypadSize": "键盘尺寸",
        "keypadTransposedHint": "如果按键看起来接反了，请更改上面的接口顺序开关，而不是手动重写每个引脚。",
        "keypadWithSize": "{{size}} 键盘",
        "label": "标签",
        "ledCommandDuration": "命令时 LED 点亮时长",
        "ledCommandFeedback": "命令确认 LED",
        "ledDuringPairing": "配对 LED",
        "ledHeartbeatDuration": "心跳时 LED 点亮时长",
        "ledHoldDuration": "LED 保持时间",
        "ledPairingResult": "配对结果 LED",
        "ledSelfTestDuration": "LED 自检时长",
        "ledSensorEventDuration": "传感器事件时 LED 点亮时长",
        "ledSensorEvents": "传感器事件 LED",
        "ledSlotCount": "LED 位置数量",
        "ledStartupSelfTest": "启动时 LED 自检",
        "ledStateHeartbeat": "状态心跳 LED",
        "ledStateUpdates": "状态更新 LED",
        "ledTriggeredAlarm": "警报触发 LED",
        "ledType": "LED 类型",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "旧版 OTA 密码（低于 2026.9 的 ESPHome Device Builder）",
        "lengthEachOffBeepPulse": "每次蜂鸣的时长。",
        "loggerLevel": "日志级别",
        "lowCurrent33vActive": "3.3 V 低功耗有源蜂鸣器通常可直接由 ESP32 GPIO 驱动，但请先检查电流消耗。",
        "lowerValuesMakeKeypadPresses": "较低的值会让按键更快出现在屏幕上，代价是更频繁的重绘。",
        "lowerValuesRedrawOledMore": "较低的值会更频繁地重绘 OLED，更快反映变化。",
        "managedSensor": "受管传感器",
        "managedSensorLabelsComeHome": "受管传感器标签来自 RUBISE。电源和地线已省略，以保持信号路径清晰可读。",
        "managedSensorLedMap": "受管传感器 LED 映射",
        "manualBoardId": "手动开发板 ID",
        "mapsOneGpioOutputOne": "将 GPIO 输出分配给受管传感器的活动指示。",
        "matrixColumns": "列：{{pins}}",
        "matrixRows": "行：{{pins}}",
        "milliseconds": "毫秒",
        "moduleDuplicated": "模块已创建副本。",
        "moduleSaved": "模块已保存。",
        "mostGrowCompatibleReaders57600": "大多数兼容 Grow 的读取器使用 57600。仅当读取器文档指明其他速率时才更改。",
        "mostSmallOleds0x3cTry": "大多数小型 OLED 使用 0x3C；如果面板无响应，请尝试 0x3D。",
        "mustLeast8CharactersUsed": "如果使用，至少需要 8 个字符。",
        "n100khzStandardMode": "100 kHz – 标准模式",
        "n10khzConservativeOledDefault": "10 kHz – 适用于 OLED 的保守值",
        "n10khzTroubleshootingLongWires": "10 kHz – 故障排查 / 长导线",
        "n10msRecommendedEspIdfOled": "10 ms – 推荐用于 ESP-IDF 的 OLED 故障排查",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF 最大值",
        "n1Led": "1 个 LED",
        "n2Leds": "2 个 LED",
        "n33vActiveBuzzer": "3.3 V 有源蜂鸣器",
        "n33vActiveBuzzerDirect": "3.3 V 有源蜂鸣器 · 小电流时可直接用 GPIO",
        "n3Leds": "3 个 LED",
        "n3x3KeypadsCanCollectDigits": "3x3 键盘只能捕获数字 1–9。请添加操作按钮用于布防和撤防命令。",
        "n433MhzRfReceiver": "433 MHz 射频接收器",
        "n50khzConservative": "50 kHz – 保守",
        "n50khzModerate": "50 kHz – 适中",
        "n50msArduinoStyleForgivingTimeout": "50 ms – 宽松的 Arduino 式超时",
        "n5vActiveBuzzer": "5 V 有源蜂鸣器",
        "n5vActiveBuzzerDriverTransistor": "5 V 有源蜂鸣器 · 需要驱动器或晶体管",
        "n5vActiveBuzzersShouldDriven": "5 V 有源蜂鸣器应通过晶体管或驱动级驱动，而不是直接连接 ESP32 引脚。",
        "noBoardSelected": "未选择开发板",
        "noManagedSensorsAvailableYet": "尚无可用的受管传感器。请先在“传感器/设备”区域添加，然后回到这里将它们分配给 LED 位置。",
        "noOutgoingServices": "无发出服务",
        "noTagGeneric": "无标签 / 通用",
        "none": "无",
        "normalizedEsphome": "已在 ESPHome 中规范化",
        "notUsed": "未使用",
        "offDefaultBecauseStateChanges": "默认关闭，因为状态变化通常已在屏幕上可见。",
        "offDefaultKeepNormalActivity": "默认关闭，使日常活动保持安静。",
        "oledDisplay": "OLED 显示屏",
        "oneTwoThreeChannelsDepending": "根据你实际接线的 LED 颜色数量，使用一个、两个或三个通道。",
        "openSectionTuneDisplayWording": "打开此部分，可编辑启动、传感器事件、警报叠加层和配对时的显示文字。",
        "openSectionTuneTextPrinted": "打开此部分，可编辑面板屏幕上显示的文字。下面每个分组控制面板运行中的不同时刻。",
        "openSetupApWithoutPassword": "无密码开放设置接入点",
        "optionalBacklightControlTftPresets": "TFT 预设的可选背光控制。",
        "optionalConnectReaderPinExplicitly": "可选。仅连接到读取器上明确标有 WAKEUP、TOUCH 或手指检测的引脚；否则留空。",
        "optionalModules": "可选模块",
        "optionalOledsRequiredSomeTft": "OLED 可选；某些 TFT 预设需要。",
        "optionalResetLineDisplaysExpose": "带复位线的显示屏的可选复位线。",
        "optionalTftBacklightControl": "可选的 TFT 背光控制。",
        "otaPasswordValue": "OTA 密码值",
        "otaSecretName": "OTA 密钥名称",
        "otaUpdateSecurity": "OTA 更新安全",
        "outputStaysConfiguredHoldTime": "当分配的传感器报告活动时，此输出会保持激活，时长为设定的保持时间。",
        "pairingResultWakeDuration": "配对结果后的唤醒时间",
        "pathDesignedActiveBuzzersBuilt": "此路径适用于带内置振荡器的有源蜂鸣器。ESP32 只负责开关蜂鸣器，以产生警报蜂鸣声。",
        "pinMaxLength": "PIN 最大长度",
        "pinPolicyArming": "布防 PIN 策略",
        "pinPolicyDisarming": "撤防 PIN 策略",
        "pinoutPreview13Discrete": "1–3 个单独 LED 的引脚布局预览",
        "pinsColumnsThenRows": "引脚 1–{{count}} 按列读取，然后引脚 {{start}}–{{end}} 按行读取。",
        "pinsRowsThenColumns": "引脚 1–{{count}} 按行读取，然后引脚 {{start}}–{{end}} 按列读取。",
        "pn532Cs": "PN532 模块 CS",
        "pn532GndGround": "PN532 模块 GND -> 地",
        "pn532OutputEsp32ControllerInput": "PN532 输出到 ESP32 控制器输入。",
        "pn532SpiClock": "PN532 模块 SPI 时钟",
        "pn532SpiWiring": "PN532 模块 SPI 接线",
        "pn532Vcc3v3VerifyBoard": "PN532 模块 VCC -> 3V3（请核对你的开发板）",
        "presetsLimitedVerifiedEsphomeDriver": "预设仅限于经过验证的 ESPHome 驱动与总线组合，而不是通用商品名称。",
        "previewShowsCurrentDisplayBus": "预览显示当前显示屏总线接线，以及分配给受管 RUBISE 传感器的 LED 位置映射。",
        "previewShowsPhysicalReceiverWiring": "预览只显示接收器的实体接线。",
        "quickVisualCheckBeforeSaving": "保存或烧录前的快速视觉检查。显示当前引脚规划、接口顺序和可选模块。",
        "rc522GndGround": "RC522 模块 GND -> 地",
        "rc522ResetNotConnected": "RC522 模块 RESET -> 不连接",
        "rc522Vcc3v3": "RC522 模块 VCC -> 仅限 3V3",
        "readsIso14443NfcTags": "读取 ISO 14443-A NFC 标签，并将每个 UID 发送给 RUBISE 凭据管理器。",
        "recommendedAlternativeRc522Rc522Pn532": "RC522 的推荐替代方案。同一个面板定义中，RC522 与 PN532 互斥。",
        "recommendedDefaultGpio4DataCommon": "推荐默认值：常见 ESP32 继电器构建中，DATA 使用 GPIO4。预览会跟随生成器中的当前选择。",
        "recommendedGpios": "使用推荐的 GPIO",
        "recommendedGpiosMirrorKnownGood": "推荐的 GPIO 与上一代控制器的已验证布局一致。如果你的接线不同，请自行调整。",
        "recommendedGpiosPreselectedWorkingBaseline": "推荐的 GPIO 已预先选中，作为可用的基础。可按你的接线更改其中任意一个。",
        "recommendedHomeAssistantAllowsAction": "推荐。当 Home Assistant 允许无 PIN 操作时，发送前要求按下 #，以避免误触发。",
        "redLed": "红色 LED",
        "relayConnectionCaption": "预览只显示接收器的实体连接：DATA -> {{pin}}，以及 3V3 和 GND。",
        "relayManagerCompat": "生成的继电器突发数据通过 {{burst}} 发送，节点通过 {{ping}} 上报，继电器提供 {{outgoing}} 用于由管理器驱动的同步。当前继电器角色配置：传入 {{incoming}}。",
        "relayV3SendsRawRf": "继电器通过内置 RF Bridge 的受管路径发送原始射频突发数据。",
        "relayV3WorkflowOpenedRegenerate": "设备的文件已打开。请重新生成、检查，然后自行刷写设备。",
        "relayWiringGuide": "继电器接线指南",
        "relayWiringPreview": "继电器接线预览",
        "requireConfirmationPinFreeActions": "无 PIN 操作需要确认",
        "resolvedSpiBus": "SPI 总线已解析：CLK {{clk}}，MOSI {{mosi}}，MISO {{miso}}。",
        "rfBurstReceived": "收到的射频突发数据",
        "rfBurstTarget": "射频突发数据目标",
        "rfReceiverGpio": "射频接收器 GPIO",
        "routingLegend": "接线图例",
        "rowsFirst": "先行后列",
        "rowsFirst2": "先行后列",
        "rubisePanelSetting": "使用 RUBISE 面板设置",
        "saveBeforeGenerating": "生成 YAML 前请先保存模块，以导出对调后的映射。",
        "savedModuleUsedOptionalSecrets": "随此模块一起保存，并用于可选的 secrets.yaml 预览。",
        "savedModuleWrittenDirectlyMain": "随此模块一起保存，并直接写入主 YAML。",
        "screenText": "屏幕文字",
        "seconds": "秒",
        "secretsModeExplainer": "secrets.yaml 模式使设备主 YAML 保持整洁，并引用存储在 ESPHome secrets.yaml 中的名称。简单模式则把实际的密钥和密码值直接写入生成的 YAML。",
        "secretsModeKeepsMainYaml": "密钥模式使主 YAML 保持整洁，并可生成对应的 secrets.yaml 预览。简单模式则把敏感值直接写入设备 YAML。",
        "secretsYamlKeyFallbackProvisioning": "备用设置接入点密码所用的 secrets.yaml 键。ESPHome/WPA 密码至少需要 8 个字符。",
        "secretsYamlKeyUsedEsphome": "ESPHome 用于 API 加密的 secrets.yaml 键。",
        "secretsYamlKeyUsedLegacy": "用于旧版 ESPHome OTA 密码的 secrets.yaml 键。",
        "selectGpio": "选择 GPIO",
        "selectManagedSensor": "选择受管传感器",
        "sendWithoutPin": "无 PIN 发送",
        "sensorEventRepeatInterval": "传感器事件重复间隔",
        "sensorEventWakeDuration": "每次传感器事件的唤醒时间",
        "sensorLeds": "传感器 LED",
        "sensorOfType": "{{type}} 类型传感器",
        "sensorWakeDuration": "每个传感器的唤醒时间",
        "sentUpstreamHomeAlarm": "已发送到 RUBISE",
        "setHardwareSwitchesJumpersSpi": "通电前，请将硬件开关/跳线切换到 SPI 模式",
        "setPn532BoardSwitchesJumpers": "通电前，请将 PN532 板上的开关或跳线切换到 SPI 模式。请遵守你的具体模块上印刷的电压要求。",
        "setupApPasswordValue": "设置接入点密码值",
        "setupApSecretName": "设置接入点密钥名称",
        "setupApSecurity": "设置接入点安全",
        "shownHomeAssistantUsedSetup": "显示在 Home Assistant 中，并用于设置接入点的名称。",
        "showsTimeAlarmStateMost": "显示时间、警报状态和受管传感器的最近活动。",
        "signalFlow": "信号流向",
        "singleColumnLayoutShownSmaller": "传感器分组较少时，显示单列布局。",
        "singleLedsShownStandardTwo": "单个 LED 显示为标准双引脚元件。电源和公共回路只出现在引脚布局中，不绘制。",
        "spiDisplayHeader": "SPI 显示屏标头",
        "startupMessageDuration": "欢迎消息时长",
        "startupScreenDuration": "欢迎屏时长",
        "stateChangeRepeatInterval": "状态变化重复间隔",
        "stateCheckerCaption": "健康检查将每个 LED 位置分配给一个受管 RUBISE 传感器，使设备上的面板反映真实的传感器管理器 ID，而不是固定名称。",
        "stateCheckerReusesVerifiedDisplay": "健康检查复用报警面板已验证的显示屏预设列表，但这里只生成显示屏和输出功能。",
        "stateCheckerUsesManagedSensor": "健康检查使用 RUBISE 受管传感器 ID。请在此生成器中分配传感器，而不是硬编码 sensor_1、sensor_2 等。",
        "stateCheckerWiringGuide": "健康检查接线指南",
        "stateCheckerWiringPreview": "健康检查接线预览",
        "stateHeartbeatWakeDuration": "每次状态心跳的唤醒时间",
        "stateUpdateWakeDuration": "每次状态更新的唤醒时间",
        "stateWakeDuration": "每次状态的唤醒时间",
        "switchBetweenSecondsMillisecondsEditing": "编辑显示屏和 LED 时序时，可在秒和毫秒之间切换。",
        "taggedBlue": "标记为蓝色",
        "taggedGreen": "标记为绿色",
        "taggedRed": "标记为红色",
        "theseLabelsFeedStraightGenerated": "这些标签直接输入生成的显示屏 lambda，因此导出后无需手动编辑 YAML 即可更改面板文字。",
        "theseLabelsFeedStraightGenerated2": "这些标签直接输入生成的健康检查显示屏 lambda，因此导出后无需手动编辑 YAML 即可自定义面板文字。",
        "timingEditorUnits": "时序编辑器单位",
        "timingValuesStoredMillisecondsCan": "时序以毫秒保存。你可以在这里以秒或原始毫秒编辑。",
        "timingsOptionalDisplayWordingState": "健康检查面板的可选显示屏时序和文字。",
        "transistorDriverStage5vActive": "5 V 有源蜂鸣器请使用晶体管或驱动级。生成器保持相同的 GPIO 逻辑，但硬件路径必须分开。",
        "triggerRepeatInterval": "警报触发重复间隔",
        "triggeredWakeDuration": "警报触发唤醒时间",
        "uartLinesCrossEsp32Tx": "UART 线需交叉：ESP32 TX → 读取器 RX，读取器 TX → ESP32 RX。请共用地线，并使用具体读取器型号所需的电压。",
        "unassigned": "未分配",
        "upThreeSeparateSingleColor": "最多可使用三个独立的单色 LED。将它们标记为红、绿、蓝后，行为类似一个独立的 RGB 指示灯。",
        "usedGenerateOptionalSecretsYaml": "用于生成可选的 secrets.yaml 预览。如果填写，至少需要 8 个字符。",
        "usedGenerateOptionalSecretsYaml2": "用于生成可选的 secrets.yaml 预览。",
        "usedOledDisplayBus": "用于 OLED 显示屏总线。",
        "useful3x3KeypadsPanelsDedicated": "适用于 3x3 键盘，或带有专用“在家/离家/撤防”按钮的面板。",
        "usesEsphomeFingerprintGrowOver": "通过 UART 使用 ESPHome 的 fingerprint_grow。登记和验证由凭据管理器集中处理。",
        "vcc3v3GndGroundIrq": "VCC：仅限 3V3 · GND：地 · IRQ：不连接",
        "visualGuideDisplayBusSensor": "显示屏总线以及当前在生成器中分配的传感器 LED 输出的可视化指南。",
        "visualGuideEsp32RelayBoard": "ESP32 继电器和射频接收器接线的可视化指南。",
        "wakeDisplayShowState": "唤醒显示屏 / 显示状态",
        "wiringBoardPins": "开发板上的引脚",
        "wiringBoardPinsHelp": "数一数开发板两侧的引脚，然后在这里选择相同的数量。",
        "wiringBuiltInScreen": "已内置在开发板上，无需连接。",
        "wiringChoiceCaution": "{{net}}，ESP32自身也在使用",
        "wiringChoiceSwap": "{{net}}，与{{pin}}互换",
        "wiringChoosePin": "选择引脚",
        "wiringClear": "清除勾选",
        "wiringFit": "适应窗口",
        "wiringFixAll": "全部修复",
        "wiringFixMove": "移动到{{pins}}",
        "wiringFixScreen": "使用这些引脚",
        "wiringFixUse": "使用{{pins}}",
        "wiringGenericBoard": "RUBISE不知道这块开发板的引脚位置，因此只列出正在使用的引脚。请以开发板上印刷的名称为准。",
        "wiringIntro": "指向导线、引脚或元件即可查看它的连接。每接好一根就打一个勾。",
        "wiringIssueBoot": "ESP32启动时还会检查这些引脚：{{pins}}。如果全部接好后开发板无法启动，请把其中一个移到别的引脚。",
        "wiringIssueBuiltIn": "这块开发板的屏幕接在固定引脚上，因此设置必须一致：{{pins}}。",
        "wiringIssueConflict": "{{pin}}被重复使用：{{parts}}。",
        "wiringIssueConsole": "USB连接也会使用这些引脚：{{pins}}。如果上面接有东西，通过USB上传可能会失败。",
        "wiringIssueFlash": "{{pin}}由ESP32自身的存储器占用，无法使用。",
        "wiringIssueInputOnly": "{{pin}}只能读取信号，无法驱动{{parts}}。",
        "wiringIssueMissing": "{{pin}}还没有引脚。",
        "wiringIssueNoPull": "{{pin}}在ESP32内部没有上拉或下拉电阻，因此{{parts}}需要手动加一个。",
        "wiringIssueNotOnBoard": "{{pin}}不在这块开发板的引脚之中。",
        "wiringIssueOctal": "带扩展内存的开发板（模块名称以R8或R16结尾）会占用这些引脚：{{pins}}。在这些引脚上接线之前，请先核对开发板。",
        "wiringMove": "{{pin}}当前接在{{net}}。选择一个亮起的引脚即可移动。绿色引脚空闲。橙色引脚已被另一根导线占用，选择后两者互换位置；或者在ESP32上另有用途。",
        "wiringMoveMissing": "{{pin}}还没有引脚。请选择一个亮起的引脚。",
        "wiringMoveNone": "这块开发板上没有其他适合{{pin}}的引脚。",
        "wiringMoveTo": "移动到",
        "wiringNeedBaseResistor": "1 kΩ电阻，用于晶体管",
        "wiringNeedBreadboard": "面包板，或用于焊接的电路板",
        "wiringNeedButton": "按钮",
        "wiringNeedBuzzer3": "有源蜂鸣器，3.3 V",
        "wiringNeedBuzzer5": "有源蜂鸣器，5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω电阻，用于LED",
        "wiringNeedPullResistor": "10 kΩ电阻，用于没有内部电阻的引脚",
        "wiringNeedRgbAnode": "RGB LED，共阳极",
        "wiringNeedRgbCathode": "RGB LED，共阴极",
        "wiringNeedTransistor": "NPN晶体管，例如BC547或2N2222",
        "wiringNeedUsb": "能传输数据而不仅是供电的USB数据线",
        "wiringNeedWires": "跳线，最好多备几根",
        "wiringNeeds": "需要准备",
        "wiringNoFreePin": "没有空闲的引脚了。请关闭一个元件，或使用引脚更多的开发板。",
        "wiringNotConnected": "未连接",
        "wiringPinCount": "{{count}}个引脚",
        "wiringPlaceLeft": "开发板左侧，从天线一端数第{{hole}}个引脚",
        "wiringPlaceLeftInner": "左侧内排，从天线一端数第{{hole}}个引脚",
        "wiringPlaceRight": "开发板右侧，从天线一端数第{{hole}}个引脚",
        "wiringPlaceRightInner": "右侧内排，从天线一端数第{{hole}}个引脚",
        "wiringPreview": "接线预览",
        "wiringPrint": "打印",
        "wiringPrintCheck": "连接之前请先检查",
        "wiringPrintPart": "元件",
        "wiringPrintPin": "元件上的引脚",
        "wiringPrintPlace": "位置",
        "wiringPrintProblems": "连接之前请先解决这些问题",
        "wiringPrintTarget": "连接到",
        "wiringPrintWires": "连接",
        "wiringProgress": "已连接{{done}}/{{total}}",
        "wiringRail": "{{net}}电源轨",
        "wiringRailHint": "电源轨是面包板上的一整条长排，或一个小接线端子。由开发板引出一根导线为它供电，所有需要{{net}}的元件都接到这里。",
        "wiringRails": "电源轨",
        "wiringResistor": "每种颜色串联一个220–330 Ω电阻",
        "wiringSave": "保存图片",
        "wiringStepBack": "返回",
        "wiringStepCount": "第{{step}}根导线，共{{total}}根",
        "wiringStepDone": "完成，下一根",
        "wiringStepPower": "连接导线时，请让开发板保持断电。",
        "wiringStepSkip": "跳过",
        "wiringSteps": "逐步接线",
        "wiringStepsFinished": "全部连接完成",
        "wiringStepsFinishedHelp": "给开发板通电前，请再次确认没有任何3V3或5V导线碰到GND。",
        "wiringStepsLeave": "显示全部",
        "wiringTick": "{{part}}：{{pin}}接到{{target}}",
        "wiringTransistor": "使用NPN晶体管，例如BC547或2N2222。不同型号的引脚顺序（C、B、E）不同，请核对手中的型号。",
        "wiringUartCross": "模块与开发板之间的TX和RX需要交叉连接",
        "wiringVoltageChoice": "请检查模块：有些需要3.3 V，有些需要5 V。",
        "wiringWhichBoard": "你的开发板",
        "wiringWhichBoardHelp": "使用此ID的开发板有多种外形。请选择与手中开发板相似的一种。",
        "wiringZoomIn": "放大",
        "wiringZoomOut": "缩小",
        "writePlainValuesYaml": "将简单值写入 YAML",
        "writtenDirectlyMainYaml": "直接写入主 YAML。",
        "writtenDirectlyMainYamlMust": "直接写入主 YAML。至少需要 8 个字符。",
        "yamlCopied": "YAML 已复制。",
        "yamlGenerated": "YAML 已生成。",
        "messages": {
          "state_checker_startup": {
            "title": "启动与空闲",
            "description": "打开显示屏启动、等待时间或与 Home Assistant 断开期间显示的文字。",
            "fields": {
              "startup_title": {
                "label": "欢迎标题",
                "help": "启动期间显示的顶部标题。"
              },
              "startup_line1": {
                "label": "欢迎第 1 行",
                "help": "健康检查连接期间的主要欢迎行。"
              },
              "startup_line2": {
                "label": "欢迎第 2 行",
                "help": "标题下方的次要欢迎行。"
              },
              "no_time": {
                "label": "无时间标签",
                "help": "健康检查尚无有效时钟时显示。"
              },
              "ha_off": {
                "label": "HA 离线标签",
                "help": "Wi-Fi 正常但 HA API 离线时显示。"
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "传感器和警报叠加层",
            "description": "打开当前传感器活动、备用传感器名称，以及布防和倒计时消息的标签。",
            "fields": {
              "sensor_title": {
                "label": "传感器事件标题",
                "help": "LED 或传感器事件叠加层处于活动状态时显示。"
              },
              "sensor_fallback": {
                "label": "备用传感器名称",
                "help": "Home Assistant 未提供传感器名称时使用。"
              },
              "alarm_fallback": {
                "label": "备用警报标签",
                "help": "已触发的警报没有传感器标签时使用的备用文字。"
              },
              "pending_title": {
                "label": "布防标题",
                "help": "系统倒计时进入布防状态期间显示。"
              },
              "entry_title": {
                "label": "进入延迟标题",
                "help": "进入延迟倒计时、仍可撤防期间显示。"
              },
              "pending_default_mode": {
                "label": "备用布防模式",
                "help": "缺少布防模式文字时使用。"
              }
            }
          },
          "state_checker_pairing": {
            "title": "配对消息",
            "description": "打开配对期间以及成功、重复或失败结果使用的标签。",
            "fields": {
              "pairing_title": {
                "label": "配对标题",
                "help": "配对模式处于活动状态时显示的标题。"
              },
              "pairing_result_title": {
                "label": "配对结果标题",
                "help": "配对完成后显示的标题。"
              },
              "pairing_success": {
                "label": "配对成功文字",
                "help": "配对成功时显示的主要文字。"
              },
              "pairing_duplicate": {
                "label": "重复配对文字",
                "help": "传感器已知时显示的主要文字。"
              },
              "pairing_fail": {
                "label": "配对失败文字",
                "help": "配对失败时显示的主要文字。"
              }
            }
          },
          "startup_idle": {
            "title": "启动与空闲",
            "description": "打开面板启动、等待时间或空闲但尚未完全连接期间显示的文字。",
            "fields": {
              "startup_title": {
                "label": "欢迎标题",
                "help": "欢迎屏期间显示的顶部标题。"
              },
              "startup_line1": {
                "label": "欢迎第 1 行",
                "help": "面板连接期间的第一条主要行。"
              },
              "startup_line2": {
                "label": "欢迎第 2 行",
                "help": "欢迎消息下方的次要行。"
              },
              "no_time": {
                "label": "无时间标签",
                "help": "面板尚无有效时钟时显示。"
              },
              "ha_off": {
                "label": "HA 离线标签",
                "help": "面板已通电但 Home Assistant 未连接时显示。"
              }
            }
          },
          "arming_pin": {
            "title": "布防和 PIN 提示",
            "description": "打开用于倒计时、PIN 输入就绪和本地键盘流程的文字。",
            "fields": {
              "pending_title": {
                "label": "布防标题",
                "help": "系统倒计时进入布防模式期间显示的标题。"
              },
              "entry_title": {
                "label": "进入延迟标题",
                "help": "进入延迟倒计时、仍可撤防期间显示。"
              },
              "pending_default_mode": {
                "label": "备用布防模式",
                "help": "特定布防模式不可用时显示的备用模式文字。"
              },
              "pin_ready_title": {
                "label": "“PIN 已就绪”标题",
                "help": "输入数字后、面板等待操作期间显示的标题。"
              },
              "pin_ready_detail": {
                "label": "“PIN 已就绪”详情",
                "help": "“PIN 已就绪”标题下方显示的较小提示行。"
              },
              "action_selected_title": {
                "label": "所选操作标题",
                "help": "选择布防或撤防操作后、面板等待确认期间显示的小标题。"
              },
              "pin_confirm_detail": {
                "label": "确认详情",
                "help": "选择操作后显示的较小提示行，通常提示用户输入 PIN 并按 # 确认。"
              },
              "pinless_confirm_detail": {
                "label": "无 PIN 确认详情",
                "help": "无 PIN 操作等待确认期间显示的提示行。"
              },
              "cmd_pin_entry": {
                "label": "PIN 输入标签",
                "help": "输入数字时显示的命令叠加文字。"
              },
              "cmd_pin_ready": {
                "label": "“PIN 已就绪”标签",
                "help": "键盘流程报告 PIN 已就绪时使用的命令叠加文字。"
              }
            }
          },
          "sensor_alarm": {
            "title": "传感器和警报叠加层",
            "description": "打开屏幕上出现传感器活动、备用警报状态或通用命令叠加层时使用的标签。",
            "fields": {
              "sensor_title": {
                "label": "传感器事件标题",
                "help": "显示在当前传感器或事件叠加层上方的标题。"
              },
              "sensor_fallback": {
                "label": "备用传感器名称",
                "help": "Home Assistant 未提供传感器名称时使用。"
              },
              "alarm_fallback": {
                "label": "备用警报标签",
                "help": "面板需要通用警报名称时使用的备用标签。"
              },
              "command_title": {
                "label": "命令标题",
                "help": "显示在临时命令或操作消息上方的标题。"
              }
            }
          },
          "pairing": {
            "title": "配对消息",
            "description": "打开配对模式期间以及成功、重复或失败结果使用的文字。",
            "fields": {
              "pairing_title": {
                "label": "配对标题",
                "help": "配对模式处于活动状态时显示的标题。"
              },
              "pairing_result_title": {
                "label": "配对结果标题",
                "help": "呈现配对结果时显示的标题。"
              },
              "pairing_success": {
                "label": "配对成功文字",
                "help": "配对成功时的主要结果文字。"
              },
              "pairing_duplicate": {
                "label": "重复配对文字",
                "help": "传感器已知时的主要结果文字。"
              },
              "pairing_fail": {
                "label": "配对失败文字",
                "help": "配对失败时的主要结果文字。"
              }
            }
          },
          "commands": {
            "title": "命令和操作标签",
            "description": "打开面板唤醒、连接、丢失 Wi-Fi、执行操作或读取 RFID/指纹事件时的简短本地反馈标签。",
            "fields": {
              "cmd_panel_ready": {
                "label": "面板就绪",
                "help": "面板启动完成并就绪时显示。"
              },
              "cmd_waiting_for_ha": {
                "label": "等待 HA",
                "help": "命令正在等待 Home Assistant，或 API 连接不可用时显示。"
              },
              "cmd_ha_connected": {
                "label": "HA 已连接",
                "help": "HA API 连接恢复时显示。"
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi 已断开",
                "help": "面板丢失 Wi-Fi 连接时显示。"
              },
              "cmd_cleared": {
                "label": "输入已清除",
                "help": "清除输入操作清除已输入的 PIN 后显示。"
              },
              "cmd_disarm_first": {
                "label": "注意：请先撤防",
                "help": "警报已触发期间尝试布防时显示。"
              },
              "cmd_arm_home": {
                "label": "布防（在家）",
                "help": "面板请求“布防（在家）”时显示的操作标签。"
              },
              "cmd_arm_away": {
                "label": "布防（离家）",
                "help": "面板请求“布防（离家）”时显示的操作标签。"
              },
              "cmd_arm_night": {
                "label": "布防（夜间）",
                "help": "面板请求“布防（夜间）”时显示的操作标签。"
              },
              "cmd_arm_vacation": {
                "label": "布防（度假）",
                "help": "面板请求“布防（度假）”时显示的操作标签。"
              },
              "cmd_arm_custom_bypass": {
                "label": "自定义旁路",
                "help": "面板请求自定义旁路时显示的操作标签。"
              },
              "cmd_disarm": {
                "label": "撤防",
                "help": "面板请求“撤防”时显示的操作标签。"
              },
              "cmd_pairing": {
                "label": "配对操作",
                "help": "面板开始配对时显示的操作标签。"
              },
              "cmd_no_action": {
                "label": "无操作",
                "help": "按键或按钮被有意映射为不执行任何操作时显示。"
              },
              "cmd_rfid_tag": {
                "label": "RFID 标签",
                "help": "读取到 RFID/NFC 标签时显示。"
              },
              "cmd_finger": {
                "label": "扫描手指",
                "help": "指纹读取器等待手指期间显示。"
              },
              "cmd_finger_ok": {
                "label": "已识别手指",
                "help": "指纹读取器报告匹配成功时显示。"
              },
              "cmd_finger_fail": {
                "label": "未识别手指",
                "help": "指纹读取器报告未找到匹配时显示。"
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 上的射频接收器桥接，将缓冲的 433 MHz 突发数据转发到 Home Assistant。",
          "state_checker": "ESP32 上的警报活动面板，每个传感器一个 LED，并带有共用的状态显示屏。",
          "alarm_panel": "ESP32 上带键盘和显示屏的报警面板，可选按钮、RC522 和指纹读取器。",
          "credential_reader": "ESP32 上的独立 NFC/指纹读取器，可选本地状态反馈。"
        }
      }
    },
    "validation": {
      "required": "必填",
      "invalid": "无效"
    },
    "dialogs": {
      "confirmDelete": "确认删除",
      "confirm": "确认"
    },
    "notifications": {
      "title": "通知",
      "general": {
        "label": "常规",
        "shortcuts": {
          "title": "快捷方式",
          "devices": {
            "title": "设备",
            "description": "查看通知设备和音量覆盖行为。",
            "action": "打开设备"
          },
          "groups": {
            "title": "分组",
            "description": "创建并维护通知分组。",
            "action": "打开分组"
          },
          "rules": {
            "title": "规则",
            "description": "选择由谁接收每个警报事件。",
            "action": "打开规则"
          },
          "escalation": {
            "title": "升级",
            "description": "如果警报或 SOS 事件仍未解决，则联系额外的目标。",
            "action": "打开升级"
          },
          "reminder": {
            "title": "提醒",
            "description": "配置仍处于触发状态的提醒通知。",
            "action": "打开提醒"
          },
          "messageEditor": {
            "title": "消息编辑器",
            "description": "按语言和事件自定义通知文本。",
            "action": "打开消息编辑器"
          },
          "actionable": {
            "title": "可操作的通知",
            "description": "允许受信任的移动通知提供安全的警报和 SOS 操作。",
            "action": "打开可操作的通知"
          }
        }
      },
      "devices": {
        "label": "设备",
        "defaultMode": "默认通知模式",
        "defaultModeHelp": "用于此设备上每一种没有自己模式的通知类型，包括“警报已触发”和“仍处于触发的提醒”。你从未更改过的严重程度行为会遵循此模式，并且绝不会更响。",
        "severity": {
          "warning": "警告",
          "info": "信息",
          "critical": "严重",
          "emergency": "紧急"
        },
        "severityBehavior": {
          "title": "严重程度行为",
          "description": "选择每种严重程度发送静音、振动还是声音通知。",
          "osWarning": "除非启用音量覆盖，否则手机操作系统仍可能应用其自己的声音和专注规则。",
          "resetDefaults": "重置默认值"
        },
        "volumeOverride": {
          "title": "音量覆盖",
          "description": "当有效模式为声音时，对所选的严重程度使用严重通知载荷。",
          "allow": "允许音量／设备覆盖",
          "severities": "覆盖的严重程度",
          "profile": "覆盖配置",
          "profileCritical": "严重通知",
          "profileAndroidAlarmStream": "Android 闹钟音频流",
          "profileIosCritical": "iOS 严重提醒",
          "warning": "仅对应当突破正常设备音量行为的警报严重程度启用此项。",
          "test": "发送测试严重通知",
          "testSent": "测试通知已发送。",
          "testFailed": "测试通知失败。",
          "lastTest": "上次测试详情",
          "effectiveMode": "有效模式",
          "overrideActive": "覆盖已生效",
          "service": "服务",
          "payloadPreview": "载荷预览",
          "platformUnknownChooseProfile": "未检测到平台。请手动选择 Android 闹钟音频流或 iOS 严重提醒，以获得可靠的覆盖行为。"
        },
        "platform": {
          "title": "平台",
          "detected": "检测到的平台",
          "effective": "有效平台",
          "source": "来源",
          "confidence": {
            "label": "置信度",
            "high": "高",
            "medium": "中",
            "low": "低",
            "unknown": "未知"
          },
          "override": "平台覆盖",
          "auto": "自动检测",
          "android": "Android",
          "ios": "iOS",
          "unknown": "未知／保守",
          "help": "自动检测在可用时使用 Home Assistant 移动应用的元数据。如果检测有误，请手动选择 Android 或 iOS。",
          "detectedAndroidRecommendation": "推荐的覆盖配置：Android 闹钟音频流。",
          "detectedIosRecommendation": "推荐的覆盖配置：iOS 严重提醒。",
          "unknownWarning": "未检测到平台。请手动选择 Android 闹钟音频流或 iOS 严重提醒，以获得可靠的覆盖行为。",
          "profileMismatchWarning": "所选配置与检测到的平台不符。RUBISE 仍会遵循你明确选择的配置。",
          "sources": {
            "mobile_app_device_info": "移动应用设备信息",
            "mobile_app_entities": "移动应用实体",
            "service_name": "notify 服务名称",
            "device_id": "设备 ID",
            "manual": "手动覆盖",
            "auto": "自动检测",
            "unknown": "未知"
          }
        },
        "defaultModeClarification": "为某种通知类型选择的模式始终优先。否则，警报、进入延迟、布防和提醒通知使用此默认模式，无论布防模式或消息编辑器设置了何种严重程度。SOS 和传感器提醒规则使用下方的严重程度行为。",
        "receipts": {
          "title": "Companion 回执跟踪",
          "description": "在受支持时，请 Home Assistant Companion App 确认手机已收到此通知。这并不能证明用户已阅读。",
          "automatic": "自动",
          "request": "始终请求",
          "disabled": "已停用"
        },
        "setupMoved": {
          "open": "打开通知设备",
          "enabled": "{{count}}个已启用",
          "removed": "{{count}}个已移除",
          "total": "{{count}}个活动目标",
          "title": "通知设备设置已移动",
          "help": "分组、事件规则、升级策略、消息编辑器模板和通知历史仍保留在“通知”中。",
          "description": "设备发现、送达偏好、测试、修复、Companion 安全和移除，现在统一在“设备”中管理。",
          "total_one": "{{count}}个活动目标"
        },
        "lockScreenPrivacy": {
          "full": "显示完整内容",
          "title": "锁屏隐私",
          "hide_sensitive": "隐藏敏感详情",
          "generic": "显示通用的警报提醒",
          "hide_names": "隐藏用户和传感器名称",
          "duress": "胁迫通知始终使用低调的通用提醒，绝不会显示操作或媒体。",
          "companionNote": "在 Companion 应用上，此文本会替换整个提醒，而不仅仅是锁屏视图，并且被隐藏的提醒没有按钮或图片。已迁移到 RUBISE 的手机上的 Companion 副本，也遵循更严格的 RUBISE 设置。",
          "description": "选择 RUBISE 应用在手机解锁之前可以显示的内容。权威的通知收件箱保持不变。"
        },
        "alarmPresentation": {
          "title": "警报触发提醒",
          "description": "此设备如何显示警报触发或 SOS。胁迫提醒始终保持低调。",
          "defaultsPanel": "警报面板以全屏提醒和警报警笛开始。",
          "defaultsPersonal": "个人手机以普通通知开始。",
          "style": "提醒样式",
          "styles": {
            "notification": "通知",
            "full_screen": "全屏，显示在锁屏之上"
          },
          "sound": "声音",
          "sounds": {
            "default": "与通知设置相同",
            "alarm": "警报警笛",
            "notification": "通知声音",
            "vibrate": "仅振动",
            "silent": "静音"
          },
          "persistent": "保持到被处理",
          "repeatSound": "重复声音，直到被打开",
          "reset": "使用默认值"
        },
        "actionInput": {
          "title": "警报按钮",
          "description": "此手机如何确认通知中的“撤防”“静音警笛”和“误报”。仅需警报 PIN 即可，即使在锁屏上也是如此。",
          "noScreenLock": "此手机没有屏幕锁定，因此在你设置之前使用 PIN 键盘。",
          "methods": {
            "device_unlock": "解锁此手机（无需 PIN）",
            "pin_keypad": "PIN 键盘弹窗",
            "pin_reply": "在通知中输入 PIN"
          }
        },
        "receives": {
          "title": "此设备接收的内容",
          "description": "每部手机的所有者都可以在 RUBISE 应用中更改这些设置。安全提醒以及你标记为“始终开启”的提醒无法关闭。",
          "loadFailed": "无法加载此列表。请重试。",
          "skipOwnActions": "跳过我自己的操作",
          "skipOwnActionsHelp": "当此设备自己布防或撤防警报时，不通知此设备。警报、SOS 和故障始终会送达。",
          "reasons": {
            "groups": "来自{groups}",
            "direct": "在规则中指定",
            "sensorRules": "来自规则{rules}",
            "safety": "出于安全始终开启",
            "admin": "始终开启（由你设置）",
            "opt_in": "未发送给其分组；所有者可以将其开启",
            "rule_off": "已在规则中关闭",
            "admins_only": "只有管理员可以开启此项",
            "not_offered": "未向此设备提供"
          },
          "viaPerson": "以 {{name}} 的身份"
        },
        "phoneSettings": {
          "title": "此手机使用其自己的通知设置",
          "upToDate": "已与 Home Assistant 保持最新",
          "waiting": "正在等待手机同步最新更改"
        }
      },
      "groupTab": "分组",
      "rules": "规则",
      "reminder": "提醒",
      "enableNotifications": "启用通知",
      "enableNotificationsHelp": "允许 RUBISE Home Alarm 向已配置的目标发送通知。",
      "noTargets": "尚未配置通知目标。",
      "silent": "静音",
      "vibrate": "振动",
      "sound": "声音",
      "sameAsNotificationMode": "与通知模式相同",
      "customEventMeta": "自定义事件：{{event}}",
      "notificationLanguage": "通知语言",
      "delivery": "送达",
      "deliveryHelp": "此目标发送自定义事件，而不是移动通知。",
      "notificationMode": "通知模式",
      "notificationModeHelp": "控制此设备如何接收通知。",
      "escalation": "升级",
      "escalationHelp": "在警报保持活动期间重复发送通知。",
      "repeatInterval": "重复间隔（秒）",
      "maxRepeats": "最大重复次数",
      "maxRepeatsHelp": "0 = 重复，直到警报不再处于活动状态。",
      "escalationOverride": "升级模式",
      "virtualAllHelp": "包含每台已启用的通知设备的虚拟分组。",
      "builtInGroupHelp": "由 RUBISE Home Alarm 管理的内置分组。",
      "customGroupHelp": "自定义通知目标分组。",
      "noDevices": "没有设备。",
      "noEnabledDevices": "没有已启用的设备。",
      "customGroups": "自定义分组",
      "customGroupsHelp": "创建可供规则重复使用的通知分组。",
      "addGroup": "添加分组",
      "editGroup": "编辑分组",
      "addNotificationGroup": "添加通知分组",
      "groupName": "分组名称",
      "groupNameRequired": "分组名称为必填项。",
      "internalKey": "内部键",
      "builtInFixedKey": "此内置分组使用固定的键。",
      "members": "成员",
      "noTargetsConfigured": "尚未配置目标。",
      "nobody": "无人",
      "ruleHelp": "选择哪些分组或设备接收每种事件类型。",
      "disabled": "已停用",
      "enabled": "已启用",
      "notifyGroups": "通知分组",
      "stillTriggeredReminder": "仍处于触发的活动提醒",
      "stillTriggeredReminderHelp": "在冷却时间之后，只要警报仍处于触发状态，就发送提醒。对于活动门控提醒，请保持“需要新的传感器活动”；对于定时器提醒，则将其关闭。",
      "requireNewSensorEvent": "需要新的传感器活动",
      "requireNewSensorEventHelp": "启用后，仅在冷却时间之后出现新的传感器活动时才发送提醒。关闭此项，则在警报仍处于触发状态时发送基于定时器的提醒。",
      "useWatchdogDelay": "使用触发超时作为冷却时间",
      "useWatchdogDelayHelp": "使用布防模式的触发超时作为活动提醒的冷却时间。",
      "customDelay": "活动提醒冷却时间（秒）",
      "eventTypes": {
        "alarm_triggered": "警报已触发",
        "alarm_armed": "警报已布防",
        "alarm_disarmed": "警报已撤防",
        "failed_pin": "PIN 错误",
        "locked_out": "账户已被锁定",
        "sensor_anomaly": "传感器异常",
        "sos_triggered": "SOS／胁迫",
        "entry_delay_started": "进入延迟已开始",
        "alarm_still_triggered_reminder": "警报仍处于触发状态（提醒）",
        "sensor_offline": "传感器离线",
        "sensor_battery_low": "传感器电池电量低",
        "sensor_tamper": "传感器被拆动",
        "sensor_alert": "传感器提醒",
        "armed_with_open_sensors": "在传感器未关闭时布防"
      },
      "groups": {
        "builtin": {
          "all": "所有设备",
          "securityAdmin": "安全管理员"
        }
      },
      "notifyGroupsLabel": "通知分组",
      "modes": {
        "silent": "静音",
        "vibrate": "振动",
        "sound": "声音"
      },
      "messageEditor": {
        "title": "消息编辑器",
        "description": "自定义通知标题和消息。模板可以按语言全局覆盖，或针对特定的通知设备覆盖。如果自定义模板无效，RUBISE 会回退到安全的默认值，因此通知绝不会被阻止。",
        "enableCustomTemplates": "启用自定义消息模板",
        "enableCustomTemplatesHelp": "停用时，RUBISE 对每条通知都使用内置的语言默认值。",
        "language": {
          "label": "语言",
          "devicesUsing": "有{count}台设备使用此通知语言。",
          "impact": "除非这些设备有自己的设备覆盖，否则此处的更改会影响{count}台设备。"
        },
        "eventType": {
          "label": "事件类型",
          "defaultDescription": "此通知事件的模板。"
        },
        "editor": "模板",
        "titleField": "标题",
        "messageField": "消息",
        "subtitleField": "副标题",
        "imageField": "通知图片",
        "imageHelp": "可选的、以 /api/ 或 /local/ 开头的 Home Assistant 路径。RUBISE 使用已登录的账户直接下载一张图片；重定向、不受支持的类型以及超过 2 MB 的文件会被拒绝。",
        "imagePreview": "图片：{path}",
        "advancedActions": "可选的操作标签",
        "primaryAction": "主要操作标签",
        "secondaryAction": "次要操作标签",
        "actionLabelsHelp": "操作标签会为受支持的通知平台保存。留空则继承默认值。",
        "placeholders": {
          "title": "可用的占位符",
          "description": "点击占位符即可复制。只允许使用列出的占位符；未知或不安全的占位符在验证时会被拒绝。为了让文本便于收件人理解，请使用已翻译的标签占位符，例如 {mode_label}、{alarm_state_label} 和 {severity_label}。",
          "translatedLabels": "已翻译的标签",
          "translatedLabelsHelp": "在所选的通知语言中，将这些用于警报状态、模式、严重程度、传感器类型、来源、操作、结果和原因。",
          "namesAndIds": "名称和 ID",
          "namesAndIdsHelp": "来自事件的名称和标识符，例如传感器、区域、用户、事件、规则或计划的详情。",
          "timing": "时间",
          "timingHelp": "诸如 {duration_text} 和 {remaining_text} 之类的易读时间占位符，会针对所选的通知语言进行本地化。",
          "rawAdvanced": "原始高级值",
          "rawAdvancedHelp": "原始占位符可用于诊断或外部自动化，但可能会显示已存储的 ID，例如 armed_home。",
          "other": "其他占位符",
          "otherHelp": "此通知事件支持的其他安全值。"
        },
        "preview": {
          "title": "预览",
          "action": "预览消息",
          "ok": "预览正常",
          "invalid": "无效的模板"
        },
        "defaultPreview": "语言默认值",
        "customPreview": "自定义预览",
        "resetEvent": "重置事件",
        "resetLanguage": "重置语言",
        "resetAll": "重置所有模板",
        "sendTest": "发送测试",
        "testTarget": "测试目标",
        "selectTarget": "选择设备或分组",
        "testHelp": "使用示例事件数据发送一条测试通知。路由和严重程度行为保持不变。",
        "testSent": "测试通知已发送。",
        "saved": "通知模板已保存。",
        "futureReady": "此事件类型可用于模板，但当前的管道可能尚未发出它。",
        "emergencyWarning": "SOS、胁迫和警报触发的消息属于紧急消息。请让它们保持清晰且易于识别。",
        "fallback": {
          "custom": "使用自定义模板",
          "languageDefault": "使用语言默认值",
          "englishDefault": "使用英语默认值",
          "hardcoded": "使用紧急后备"
        },
        "validation": {
          "empty_required": "此紧急事件必须填写此字段",
          "unsupported_syntax": "仅支持简单的 {name} 占位符。不允许使用圆括号、方括号、| 和 ;。",
          "invalid_media_path": "请使用安全的 Home Assistant /api/ 或 /local/ 图片路径",
          "media_placeholders_not_supported": "图片路径不能包含占位符",
          "unknown_placeholder": "未知的占位符",
          "sensitive_placeholder": "不允许使用敏感占位符",
          "too_long": "文本过长",
          "missing_recommended_placeholder": "缺少推荐的占位符",
          "critical_terms_missing": "紧急模板必须清楚地提到紧急类型",
          "target_required": "请选择测试目标",
          "save_failed": "保存失败",
          "preview_failed": "预览失败",
          "test_failed": "测试失败",
          "invalid": "无效的模板",
          "errorTitle": "模板错误",
          "raw_duration_seconds": "这使用的是原始秒数。请使用 {duration_text} 或 {remaining_text}，让通知更自然。",
          "raw_enum_placeholder": "此占位符会插入内部值。请使用匹配的 *_label 占位符，以获得已翻译的通知文本。"
        },
        "importExport": "导入／导出",
        "importExportHelp": "仅导出自定义覆盖。导入内容在替换当前覆盖之前会先经过验证。",
        "exportTemplates": "导出模板",
        "importTemplates": "导入模板",
        "importJson": "模板 JSON",
        "importInvalidJson": "模板导入必须是有效的 JSON。",
        "importFailed": "模板导入失败。",
        "importSucceeded": "模板导入已完成。",
        "loadFailed": "加载通知模板失败。",
        "updateFailed": "更新通知模板失败。",
        "resetFailed": "重置通知模板失败。",
        "exportFailed": "模板导出失败。",
        "scope": {
          "label": "编辑范围",
          "language": "语言",
          "device": "设备"
        },
        "device": {
          "label": "设备",
          "fallback": "设备语言：{language}。后备顺序：设备覆盖，然后是语言覆盖，然后是语言默认值，最后是英语默认值。",
          "inheritsLanguage": "在你保存设备覆盖之前，此设备目前继承自定义的{language}模板。"
        },
        "titleTemplate": {
          "label": "标题模板"
        },
        "bodyTemplate": {
          "label": "消息模板"
        },
        "resetDevice": "重置设备",
        "fallbackChain": "设备覆盖 → 语言覆盖 → 语言默认值 → 英语默认值 → 紧急后备",
        "statusHelp": "所选模板会自动遵循后备链。无效的自定义文本会在送达时被忽略。",
        "actions": {
          "save": "保存覆盖",
          "reset": "重置为默认值",
          "test": "发送测试通知",
          "import": "导入模板",
          "export": "导出模板",
          "saveLanguageOverride": "保存语言覆盖",
          "saveDeviceOverride": "保存设备覆盖",
          "resetThisEvent": "重置此事件",
          "resetSelectedLanguage": "重置所选语言",
          "resetSelectedDevice": "重置所选设备",
          "resetAllCustomTemplates": "重置所有自定义模板"
        },
        "status": {
          "usingDefault": "使用默认值",
          "languageOverride": "自定义语言覆盖已生效",
          "deviceOverride": "自定义设备覆盖已生效",
          "deviceAndLanguageOverride": "设备覆盖已生效；同时也存在语言覆盖",
          "inheritsLanguageOverride": "继承语言覆盖",
          "invalidIgnored": "已忽略无效的覆盖",
          "unsavedChanges": "有未保存的更改",
          "languageOverrideActive": "自定义语言覆盖已生效",
          "deviceOverrideActive": "自定义设备覆盖已生效",
          "languageOverrideAvailable": "有可用的语言覆盖"
        },
        "errors": {
          "unknownPlaceholder": "未知的占位符",
          "noDevices": "尚未配置通知设备。创建设备专用的消息覆盖之前，请先添加通知设备。",
          "saveFailed": "保存失败",
          "previewFailed": "预览失败"
        },
        "confirmReset": {
          "title": "要重置通知模板吗？",
          "body": "要将此覆盖重置为继承的默认值吗？送达将继续使用后备链。",
          "allBody": "要重置所有自定义通知模板吗？内置的语言默认值会保留。"
        },
        "mode": {
          "languageTemplates": "语言模板",
          "deviceTemplates": "设备模板"
        },
        "languageList": {
          "title": "语言模板",
          "deviceCount": "{count}台设备",
          "customCount": "{count}个自定义模板",
          "usingDefaults": "使用默认值"
        },
        "deviceList": {
          "title": "设备模板",
          "customCount": "{count}个设备覆盖",
          "usingInherited": "使用语言／默认模板"
        },
        "inheritedPreview": "继承的后备",
        "devicePreview": "设备自定义预览",
        "resetOptions": "重置选项",
        "resetOptionsHelp": "重置操作只会移除自定义覆盖。内置默认值和对审计安全的后备行为仍然可用。",
        "fallbackOrder": {
          "title": "后备顺序",
          "view": "查看后备顺序",
          "deviceOverride": "设备覆盖",
          "languageOverride": "语言覆盖",
          "languageDefault": "语言默认值",
          "englishDefault": "英语默认值",
          "emergencyFallback": "紧急后备"
        },
        "warnings": {
          "title": "模板警告",
          "saveAnyway": "仍然保存",
          "ignoreForTemplate": "对此模板忽略",
          "insertPlaceholder": "插入 {placeholder}",
          "missingPlaceholder": {
            "title": "缺少推荐的占位符：{placeholder}",
            "description": "此占位符会插入 RUBISE 已翻译的警报状态或事件值，例如“已触发”“在家布防”或“撤防”。它可以帮助收件人了解通知的起因，但如果你自定义的措辞更清晰，也可以省略。"
          },
          "emergencyClarity": {
            "title": "紧急情况清晰度警告",
            "description": "此通知用于 SOS、胁迫、紧急按钮或紧急情况。请让收件人清楚地知道紧急类型。你可以在此语言中使用 {incident_type}、{source}、{time}，或你自己清晰的措辞。"
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} 显示的是存储的值，而不是翻译后的文本",
            "description": "这会插入内部值，例如 armed_home。如果希望收件人看到其通知语言的措辞，请使用 {replacement}。"
          }
        },
        "stateLabels": {
          "title": "状态标签",
          "description": "{alarm_state_label}、{mode_label} 和 {severity_label} 使用 RUBISE 针对所选通知语言已翻译的标签。诸如 {mode} 之类的原始占位符仍可用于高级或诊断模板。",
          "triggered": "已触发",
          "armedHome": "在家布防",
          "armedAway": "离家布防",
          "disarmed": "已撤防",
          "pending": "等待中",
          "sosTriggered": "SOS／胁迫已触发",
          "sosCleared": "SOS／胁迫已解除"
        },
        "unsaved": {
          "title": "未保存的模板更改",
          "body": "你有未保存的模板更改。请保存、放弃，或取消以继续编辑。",
          "save": "保存",
          "discard": "放弃",
          "cancel": "取消"
        },
        "actionLabels": {
          "acknowledge": "确认",
          "arm": "布防",
          "arm_now": "立即布防",
          "clear": "解除",
          "clear_with_pin": "使用 PIN 解除",
          "disarm": "撤防",
          "disarm_with_pin": "使用 PIN 撤防",
          "false_alarm": "误报",
          "false_alarm_with_pin": "误报 (PIN)",
          "open": "打开操作",
          "open_rubise": "打开 RUBISE",
          "silence": "静音操作",
          "silence_siren": "静音警笛",
          "silence_siren_with_pin": "静音警笛 (PIN)"
        },
        "delivery": {
          "title": "送达行为",
          "description": "选择此事件的送达方式。这控制静音、振动、声音和音量覆盖行为，而不是消息文本。",
          "resolved": "已解析的送达：来自{source}的{behavior}。",
          "preview": "送达：来自{source}的{behavior}。",
          "guideTitle": "送达行为指南",
          "guide": "“事件默认值”保留 RUBISE 为所选通知类型推荐的行为。“设备默认值”使用每个目标设备默认的静音、振动或声音模式。严重程度选项使用该设备的严重程度行为表，并在设备允许时可使用音量覆盖。",
          "options": {
            "inherit": "使用事件默认值",
            "device_default": "使用设备默认模式",
            "info": "信息",
            "warning": "警告",
            "critical": "严重",
            "emergency": "紧急",
            "rule_severity": "使用规则严重程度"
          },
          "optionDescriptions": {
            "inherit": "对此事件类型使用 RUBISE 的默认送达行为。",
            "device_default": "使用每个目标设备的默认通知模式。这是正常的警报生命周期路径。",
            "info": "按“信息”送达，使用每台设备的“信息”严重程度行为。",
            "warning": "按“警告”送达，使用每台设备的“警告”严重程度行为。",
            "critical": "按“严重”送达，使用每台设备的“严重”严重程度行为。",
            "emergency": "按“紧急”送达，使用每台设备的“紧急”严重程度行为。",
            "rule_severity": "使用传感器提醒规则或事件上下文所携带的严重程度。"
          },
          "sources": {
            "runtime_override": "预览覆盖",
            "device_override": "设备覆盖",
            "language_override": "语言覆盖",
            "event_default": "事件默认值",
            "safe_fallback": "安全后备"
          },
          "testResult": "上次测试使用了来自{source}的{behavior}。有效模式：{mode}。音量覆盖：{override}。",
          "ruleSeverityUnavailable": "只有携带规则或事件严重程度的通知类型（例如传感器提醒）才会显示规则严重程度。",
          "recommendations": {
            "general": "除非此事件需要有意的送达覆盖，否则请使用事件默认值。",
            "alarm": "对于警报生命周期事件，推荐：使用设备默认模式，使警报相关通知遵循每台设备的默认通知模式。",
            "sos": "对于 SOS／胁迫事件，推荐：紧急严重程度，除非静默胁迫策略有意让送达保持安静。",
            "sensorAlert": "对于传感器提醒，推荐：使用规则严重程度，让每条提醒规则决定该通知是信息、警告、严重还是紧急。"
          },
          "selected": "已选择：{behavior}",
          "useEventDefaultWithValue": "使用事件默认值 · {behavior}",
          "useInheritedWithValue": "使用继承的行为 · 来自{source}的{behavior}",
          "fromSource": "来自{source}的{behavior}",
          "effective": "有效：{behavior}",
          "sourceLabel": "来源：{source}",
          "behavior": {
            "inherit": "继承的行为",
            "device_default": "设备默认模式",
            "info": "信息",
            "warning": "警告",
            "critical": "严重",
            "emergency": "紧急",
            "rule_severity": "规则严重程度"
          },
          "source": {
            "runtime_override": "预览覆盖",
            "device_override": "设备覆盖",
            "language_override": "语言覆盖",
            "event_default": "事件默认值",
            "rule_severity": "传感器提醒规则",
            "safe_fallback": "安全后备",
            "invalid_fallback": "无效的后备",
            "languageOverrideNamed": "{language}语言覆盖",
            "deviceOverrideNamed": "{device}设备覆盖"
          },
          "receipts": {
            "title": "Companion 回执确认",
            "description": "请 Home Assistant Companion App 确认此通知已到达移动设备。不受支持的目标仍仅显示为已被 Home Assistant 接受。",
            "inherit": "使用设备和历史设置",
            "request": "请求回执确认",
            "disabled": "不请求回执"
          },
          "modeSeverityInheritance": "对于“警报已触发”和“仍处于触发的提醒”，“继承”使用事件开始时捕获的布防模式严重程度。消息编辑器中明确的选择优先；明确选择“设备默认值”会绕过模式严重程度。"
        },
        "testFailed": "无法发送测试通知。",
        "rubise": {
          "deviceDeliveryNote": "此手机使用 RUBISE 应用。标题、正文和按钮标签将按你的输入原样显示。严重级别只能在严重和紧急之间选择；声音、振动和音量覆盖仅适用于使用 Companion 应用的手机。",
          "companionBehavior": "遵循所选行为：声音、振动、通知渠道，以及设备允许时的音量覆盖。",
          "appBehavior": "显示你的标题、正文和按钮。警报、SOS 和胁迫通知始终使用警报渠道，严重级别在严重和紧急之间选择，胁迫则保持静默。手机上的自定义通知设置可能会让提醒更低调。",
          "lengthHint": "通过云端发送时，使用 RUBISE 应用的手机最多显示 128 字节的标题和 512 字节的正文。",
          "actionLengthHint": "通过云端发送时，使用 RUBISE 应用的手机每个按钮标签最多显示 40 个字符。",
          "titleCut": "此标题超过 128 字节，通过云端发送时将被截断。",
          "bodyCut": "此正文超过 512 字节，通过云端发送时将被截断。",
          "speechNote": "不应读出姓名的语音提醒，仅当你的文字不含人员、传感器或区域占位符时才使用你的文字，否则使用默认措辞。",
          "lockScreenNote": "如果手机在锁屏上隐藏通知详情，RUBISE 应用会在那里显示其通用文字，而不是此消息。",
          "previewTitle": "RUBISE 应用预览：{{device}}",
          "previewSeverity": "显示为：{{severity}}",
          "severity": {
            "emergency": "紧急（警报渠道）",
            "critical": "严重（警报渠道）",
            "high": "高优先级",
            "app_default": "应用默认"
          }
        },
        "textFallback": "如果此事件没有自己的文本，则使用你为“{{event}}”编写的文本。"
      },
      "messageEvents": {
        "alarmTriggered": "警报已触发",
        "alarmDisarmed": "警报已撤防",
        "alarmArmed": "警报已布防",
        "alarmArmedHome": "在家布防",
        "alarmArmedAway": "离家布防",
        "alarmArmedNight": "夜间布防",
        "alarmArmedVacation": "度假布防",
        "alarmArmedCustomBypass": "自定义旁路布防",
        "alarmPending": "警报等待中",
        "entryDelay": "进入延迟",
        "exitDelay": "离开延迟",
        "invalidPin": "无效的 PIN",
        "failedPin": "PIN 错误",
        "pinLockout": "PIN 锁定",
        "lockedOut": "系统锁定",
        "sensorAlert": "传感器提醒",
        "zoneAlert": "区域提醒",
        "sosIncidentCreated": "已创建 SOS 事件",
        "sosIncidentCleared": "SOS 事件已解除",
        "duressIncidentCreated": "已创建胁迫事件",
        "duressIncidentCleared": "胁迫事件已解除",
        "sosTriggered": "SOS／胁迫已触发",
        "reminderAlarmActive": "警报仍处于活动状态的提醒",
        "alarmStillActive": "警报仍处于活动状态",
        "reminderSensorOpen": "传感器仍处于打开状态的提醒",
        "sensorAnomaly": "传感器异常",
        "rfBridgeSensorEvent": "RF Bridge 传感器事件",
        "rfBridgeWarning": "RF Bridge 警告",
        "esphomePanelCommandResult": "ESPHome 面板命令结果",
        "vacationScheduleRun": "度假计划已运行",
        "alarmSchedulerRun": "警报计划器已运行",
        "actionScheduleRun": "操作计划已运行",
        "alarmEscalation": "警报升级",
        "sosEscalation": "SOS 升级",
        "duressEscalation": "胁迫升级",
        "alarmTriggeredActionable": "带操作的警报已触发",
        "sosIncidentCreatedActionable": "带操作的 SOS 事件已创建",
        "duressIncidentCreatedActionable": "带操作的胁迫事件已创建",
        "notificationActionResult": "通知操作结果",
        "alarmActionDisarmAccepted": "警报撤防已接受",
        "alarmActionDisarmRejected": "警报撤防被拒绝",
        "sosActionClearAccepted": "SOS 解除已接受",
        "sosActionClearRejected": "SOS 解除被拒绝",
        "sosActionAcknowledgeAccepted": "SOS 确认已接受",
        "sosActionAcknowledgeRejected": "SOS 确认被拒绝",
        "notificationActionExpired": "通知操作已过期",
        "notificationActionNoLongerApplies": "通知操作已不再适用",
        "alarmStillTriggeredReminder": "警报仍处于触发状态的提醒",
        "alarmStillTriggeredReminderActionable": "带操作的警报仍处于触发状态的提醒",
        "sosStillActiveReminder": "SOS 仍处于活动状态的提醒",
        "sosStillActiveReminderActionable": "带操作的 SOS 仍处于活动状态的提醒",
        "duressStillActiveReminder": "胁迫仍处于活动状态的提醒",
        "duressStillActiveReminderActionable": "带操作的胁迫仍处于活动状态的提醒",
        "entryDelayStarted": "进入延迟已开始",
        "entryDelayStartedActionable": "带操作的进入延迟已开始",
        "entryDelayActionDisarmAccepted": "进入延迟撤防已接受",
        "entryDelayActionDisarmRejected": "进入延迟撤防被拒绝",
        "phoneDepartureQuickArmPrompt": "手机离开快速布防提示",
        "smartArmConfirmation": "智能布防确认",
        "phoneDepartureArmSuccess": "手机离开布防成功",
        "phoneDepartureArmBlocked": "手机离开布防被阻止",
        "phoneDepartureArmFailed": "手机离开布防失败",
        "phoneDepartureArmSkipped": "手机离开布防已跳过",
        "armRequestAlreadyArmed": "布防请求时已处于布防状态",
        "sensorTamper": "传感器防拆",
        "sensorOffline": "传感器离线",
        "sensorBatteryLow": "传感器电池电量低",
        "alarmActionSilenceAccepted": "警笛静音已接受",
        "alarmActionSilenceRejected": "警笛静音被拒绝",
        "armedWithOpenSensors": "在传感器未关闭时布防",
        "userAbsenceStarted": "缺席已开始",
        "userAbsenceEnded": "缺席已结束",
        "tagUsed": "标签已使用"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "警报进入触发状态时发送。",
        "alarm_disarmed": "警报撤防时发送。",
        "alarm_armed": "警报布防时发送。",
        "alarm_armed_home": "在家模式布防时发送。",
        "alarm_armed_away": "离家模式布防时发送。",
        "alarm_armed_night": "夜间模式布防时发送。",
        "alarm_armed_vacation": "度假模式布防时发送。",
        "alarm_armed_custom_bypass": "自定义旁路模式布防时发送。",
        "alarm_pending": "在进入或离开延迟期间发送。",
        "entry_delay": "进入延迟开始时发送。",
        "exit_delay": "离开延迟开始时发送。",
        "invalid_pin": "输入无效的 PIN 时发送。",
        "failed_pin": "PIN 尝试失败时发送。",
        "pin_lockout": "PIN 锁定生效时发送。",
        "locked_out": "系统被锁定时发送。",
        "sensor_alert": "传感器提醒规则触发时发送。",
        "zone_alert": "区域提醒规则触发时发送。",
        "sos_incident_created": "创建 SOS 紧急事件时发送。",
        "sos_incident_cleared": "SOS 事件被解除时发送。",
        "duress_incident_created": "使用胁迫 PIN 或胁迫来源时发送。",
        "duress_incident_cleared": "胁迫事件被解除时发送。",
        "sos_triggered": "SOS 或胁迫被触发时发送。",
        "reminder_alarm_active": "警报仍处于活动状态且已启用提醒时发送。",
        "alarm_still_active": "在警报保持活动期间发送。",
        "reminder_sensor_open": "受监视的传感器保持打开时发送。",
        "sensor_anomaly": "RUBISE 报告传感器异常时发送。",
        "rf_bridge_sensor_event": "用于 RF Bridge 传感器活动通知。",
        "rf_bridge_warning": "用于 RF Bridge 警告通知。",
        "esphome_panel_command_result": "ESPHome 面板命令报告结果时发送。",
        "vacation_schedule_run": "度假计划运行时发送。",
        "alarm_scheduler_run": "警报计划运行时发送。",
        "action_schedule_run": "操作计划运行时发送。",
        "alarm_escalation": "警报保持触发之后，警报升级触发时发送。",
        "sos_escalation": "事件保持活动之后，SOS 升级触发时发送。",
        "duress_escalation": "胁迫事件保持活动之后，胁迫升级触发时发送。",
        "alarm_triggered_actionable": "警报进入触发状态且已启用可操作按钮时发送。",
        "sos_incident_created_actionable": "创建 SOS 紧急事件且已启用可操作按钮时发送。",
        "duress_incident_created_actionable": "创建胁迫事件且已启用可操作按钮时发送。",
        "notification_action_result": "通知操作被接受或被拒绝之后发送。",
        "alarm_action_disarm_accepted": "通知撤防成功时，发送到执行操作的设备。",
        "alarm_action_disarm_rejected": "通知撤防被拒绝时，发送到执行操作的设备。",
        "sos_action_clear_accepted": "SOS 解除成功时，发送到执行操作的设备。",
        "sos_action_clear_rejected": "SOS 解除被拒绝时，发送到执行操作的设备。",
        "sos_action_acknowledge_accepted": "SOS 确认成功时，发送到执行操作的设备。",
        "sos_action_acknowledge_rejected": "SOS 确认被拒绝时，发送到执行操作的设备。",
        "notification_action_expired": "免 PIN 的通知操作已过期时发送。",
        "notification_action_no_longer_applies": "通知操作不再与当前的警报或事件状态相符时发送。",
        "alarm_still_triggered_reminder": "警报仍处于触发状态且已启用提醒通知时发送。",
        "alarm_still_triggered_reminder_actionable": "警报仍处于触发状态且提醒通知包含操作按钮时发送。",
        "sos_still_active_reminder": "SOS 事件仍处于活动状态且已启用提醒通知时发送。",
        "sos_still_active_reminder_actionable": "SOS 事件仍处于活动状态且提醒通知包含操作按钮时发送。",
        "duress_still_active_reminder": "胁迫事件仍处于活动状态且已启用提醒通知时发送。",
        "duress_still_active_reminder_actionable": "胁迫事件仍处于活动状态且提醒通知包含操作按钮时发送。",
        "entry_delay_started": "在警报完全触发之前，当受保护的传感器启动进入延迟时发送。",
        "entry_delay_started_actionable": "进入延迟开始且已启用可操作按钮时发送。",
        "entry_delay_action_disarm_accepted": "进入延迟撤防成功时，发送到执行操作的设备。",
        "entry_delay_action_disarm_rejected": "进入延迟撤防被拒绝时，发送到执行操作的设备。",
        "phone_departure_quick_arm_prompt": "当某个配置请求快速布防批准时，发送到已配置的离开设备。",
        "smart_arm_confirmation": "当智能布防触发器需要确认时，发送到可以布防的手机。",
        "phone_departure_arm_success": "手机离开布防请求成功时发送。",
        "phone_departure_arm_blocked": "手机离开布防请求被阻止时发送，例如警报已处于布防状态时。",
        "phone_departure_arm_failed": "手机离开布防请求未通过常规验证时发送。",
        "phone_departure_arm_skipped": "手机离开配置有意跳过布防或提示时发送。",
        "arm_request_already_armed": "由于警报已处于布防状态而拒绝布防请求时发送。",
        "sensor_tamper": "MQTT 传感器报告被拆动时发送。",
        "sensor_battery_low": "MQTT 传感器报告电池电量低时发送。",
        "sensor_offline": "MQTT 传感器报告离线，或停止发送消息的时间超过其监督时间时发送。",
        "alarm_action_silence_accepted": "通过通知将警笛静音成功时，发送到执行操作的设备。",
        "alarm_action_silence_rejected": "通过通知将警笛静音失败时，发送到执行操作的设备。",
        "armed_with_open_sensors": "当门、窗或触点仍处于打开状态时警报变为布防，则发送。",
        "user_absence_started": "当缺席者的缺席开始或其结束时间改变时，发送到其本人的手机。“直到”文本占位符的内容为“直到”加上结束时间，或“直到有人结束你的缺席”。",
        "user_absence_ended": "当其缺席结束或到期时，发送到其本人的手机。",
        "tag_used": "有人使用设置了通知管理员的标签时，发送给管理员。"
      },
      "actionable": {
        "title": "可操作",
        "description": "为警报和 SOS／胁迫事件添加可选的移动通知按钮。在此功能停用期间，现有通知保持不变。",
        "defaultOff": "默认停用。仅对受信任的移动应用设备启用此项。受 PIN 保护的操作仍然有效，并在点击时对照当前的警报或 SOS 状态进行检查。",
        "enable": "启用可操作通知",
        "enableHelp": "允许 RUBISE 为所选的移动通知附加安全的操作按钮。",
        "openUri": "打开 RUBISE URI",
        "openUriHelp": "“打开 RUBISE”操作使用的 URI，例如 /lovelace 或仪表板路径。",
        "openRubise": "显示“打开 RUBISE”操作",
        "requireUnlock": "受支持时要求设备解锁",
        "expiration": "操作的最长有效期（秒）",
        "expirationHelp": "使用 0 表示无时间限制，或使用 60 到 604800 秒。该按钮保持一次性使用，并且只有在同一事件、警报状态、设备分配和用户权限仍然适用时才有效。",
        "display": {
          "title": "可操作通知的显示",
          "description": "控制可操作的警报和 SOS 通知在移动设备上的显示方式。替换模式只影响可见的通知；不会撤销较早的受 PIN 保护的操作。",
          "mode": "可操作通知的显示模式",
          "compatibility": "兼容模式",
          "compatibilityDescription": "保持当前的通知行为。兼容性最佳，也是现有系统的默认值。",
          "replace_per_incident": "按事件替换",
          "replace_per_incidentDescription": "每个警报或 SOS 事件使用一条可见的可操作通知。在受支持的移动应用上，进入延迟、已触发、提醒和升级更新会替换之前的事件通知。",
          "clear_then_replace": "先清除再替换",
          "clear_then_replaceDescription": "在发送更新的通知之前，先清除之前可见的事件通知。仅当“按事件替换”在你的 Android 设备上不可靠时才使用。",
          "warning": "这只影响通知的呈现方式。来自较早通知的受 PIN 保护的操作仍需要有效的 PIN，并会对照当前的警报或 SOS 状态进行评估。"
        },
        "alarm": {
          "title": "警报触发的操作",
          "description": "为警报触发的通知添加安全的操作。撤防始终要求输入 PIN，并经过常规的警报管道。",
          "enable": "启用警报操作",
          "enableHelp": "为警报触发的通知附加操作。",
          "disarmWithPin": "显示“使用 PIN 撤防”",
          "pinSafety": "通过通知撤防绝不会绕过 PIN 验证或锁定。受 PIN 保护的操作在较早的通知上仍可使用，但它们始终针对当前的警报状态运行。",
          "reminderActions": "在警报提醒上显示操作",
          "silenceSiren": "警笛静音（警报保持触发；每个 RUBISE 面板都会安静下来，自动化会收到一个事件）",
          "falseAlarm": "标记为误报（撤防，并将该事件记录为误报）"
        },
        "sos": {
          "title": "SOS／胁迫操作",
          "description": "为 SOS／胁迫通知添加确认、解除和打开操作。解除仍受已配置策略的保护。",
          "enable": "启用 SOS／胁迫操作",
          "enableHelp": "为 SOS／胁迫事件通知附加操作。",
          "acknowledge": "显示“确认”操作",
          "acknowledgePolicy": "确认策略",
          "acknowledgePolicyHelp": "选择通过通知确认时是否需要管理员 PIN。",
          "clear": "显示“解除”操作",
          "clearPolicy": "解除策略",
          "clearPolicyHelp": "选择允许通知以何种方式解除进行中的事件。",
          "trustedDevices": "受信任的解除设备",
          "trustedDevicesHelp": "只有所选的移动设备可以在没有管理员 PIN 的情况下解除。请谨慎使用。",
          "noMobileDevices": "尚未配置移动应用通知设备。",
          "safety": "静默胁迫在常规界面上保持平静。管理员 PIN 的 SOS 操作保持持久，并适用于当前事件；受信任的免 PIN 操作仅限于其原始事件。",
          "reminderActions": "在 SOS／胁迫提醒上显示操作"
        },
        "policies": {
          "no_pin": "无需 PIN",
          "admin_pin": "需要管理员 PIN",
          "trusted_device_no_pin": "受信任设备，无需 PIN",
          "disabled": "已停用"
        },
        "confirmations": {
          "title": "操作结果确认",
          "description": "通知操作处理完毕后，RUBISE 可以尽力向点击它的设备发回确认。",
          "enable": "启用操作结果确认",
          "enableHelp": "确认仅发送给执行操作的设备，并且绝不包含提交的 PIN 文本。",
          "accepted": "发送已接受的确认",
          "rejected": "发送已拒绝的确认",
          "expired": "发送已过期或已不再适用的确认",
          "silentDuressStyle": "静默胁迫的确认样式",
          "silentDuressStyleHelp": "选择静默胁迫操作成功时要发送多少详情。",
          "bestEffort": "确认的送达是尽力而为的。即使确认通知失败，也绝不会撤销已完成的操作。",
          "styles": {
            "none": "无确认",
            "generic": "通用确认",
            "full": "完整的紧急详情"
          }
        },
        "entryDelay": {
          "title": "进入延迟操作",
          "description": "为预警的进入延迟警告添加安全的操作。这些通知在警报完全触发之前发送。",
          "enable": "启用进入延迟操作",
          "enableHelp": "为进入延迟警告通知附加操作。",
          "disarmWithPin": "显示“使用 PIN 撤防”",
          "pinSafety": "进入延迟撤防始终要求输入 PIN，并使用常规的警报管道。仅当当前状态和 PIN 验证允许时，才会接受较早的 PIN 操作。"
        },
        "secureDevice": {
          "unassigned": "未分配",
          "profiles": {
            "personal": "个人",
            "notification_only": "仅通知",
            "shared_alarm_interface": "警报面板"
          },
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "安全设备批准",
            "secure_device_with_pin_fallback": "安全设备，PIN 作为后备"
          },
          "notConfigured": "PIN 或仅通知",
          "openCredentialManager": "管理设备分配",
          "configured": "已配置安全批准",
          "title": "受保护操作的授权",
          "globalPolicy": "全局受保护操作策略",
          "policyHelp": {
            "rubise_pin": "保留现有的内联 RUBISE PIN 流程。",
            "secure_device": "仅向就绪的已分配个人设备提供一次性的安全批准按钮。",
            "secure_device_with_pin_fallback": "优先使用安全设备批准；当功能或就绪状态不可用时，生成现有的 PIN 流程。"
          },
          "sosUnchanged": "SOS 确认和解除继续使用其现有的 PIN 或明确受信任设备的策略。",
          "description": "选择警报操作的系统级默认值。设备分配、使用配置文件、功能和每个操作的覆盖，均在凭据管理中管理。"
        }
      },
      "rulesPanel": {
        "title": "通知规则",
        "description": "选择由谁接收警报、SOS、传感器和系统通知事件。为未解决的事件配置重复提醒。",
        "eventRouting": "事件路由",
        "repeatPolicies": "重复／提醒策略",
        "reminderPolicy": "仍处于触发的提醒策略",
        "reminderPolicyDescription": "当警报或 SOS 状态仍未解决时，发送后续通知。",
        "remindersAreFollowUps": "提醒不是新的警报事件。它们是针对未解决的警报或 SOS 状态的后续通知。",
        "diagnostics": "规则诊断",
        "diagnosticsDescription": "当前路由配置的快速统计。",
        "routingCount": "{count}条事件路由",
        "enabledDevicesCount": "{count}个已启用的设备",
        "followsRule": "遵循“{rule}”，直到你更改它。",
        "phoneChoices": "在用户的手机上",
        "safetyLocked": "安全提醒：始终开启。手机只能停止所有提醒。",
        "alwaysOn": "始终开启（用户无法关闭）",
        "whoCanTurnOn": "还有谁可以开启它",
        "optIn": {
          "anyone": "任何人",
          "admins": "仅管理员",
          "none": "无人"
        },
        "ringThrough": "穿透静音和勿扰模式提醒",
        "ringThroughHelp": "可穿透手机的静音和勿扰模式。每部 RUBISE 手机仍遵循其自己的设置：振动仍为振动。"
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "仍处于触发的活动提醒",
          "description": "在冷却时间之后，只要警报仍处于触发状态，就发送提醒。"
        },
        "activityGateDescription": "活动门控模式会在冷却时间之后等待新的传感器活动。定时器模式则在冷却时间到期且警报仍处于触发状态时发送。如需通知额外的目标或触发自动化，请使用“升级”。",
        "requireNewSensorEvent": "需要新的传感器活动",
        "requireNewSensorEventDescription": "启用后，仅在冷却时间之后出现新的传感器活动时才发送提醒。关闭此项，则在警报仍处于触发状态时发送基于定时器的提醒。",
        "useWatchdogDelay": "使用触发超时作为冷却时间",
        "useWatchdogDelayDescription": "使用布防模式的触发超时作为活动提醒的冷却时间。",
        "customDelay": "活动提醒冷却时间",
        "customDelayDescription": "自警报触发或上一次活动提醒起，经过这段时间之后，必须出现新的传感器活动。",
        "actionableReminder": "可操作的提醒",
        "actionableReminderDescription": "启用可操作的通知后，提醒可以包含受支持的操作。提醒本身仍由此选项卡控制。",
        "actionableReminderActive": "发送到受支持的移动设备时，提醒通知将包含最新的操作按钮。"
      },
      "individualDevices": "单个设备",
      "history": {
        "title": "历史",
        "heading": "通知历史",
        "description": "RUBISE Home Alarm 近期的通知送达尝试。记录最多保留 7 天，并会自动清理。",
        "retention": "保留时间",
        "retentionDays": "{days}天",
        "retentionHelp": "通知历史是用于送达故障排除的短期历史，而不是永久的事件存储。",
        "storeMessagePreview": "在历史中存储通知消息预览",
        "storeMessagePreviewWarning": "消息预览可能包含警报和家庭信息。除非需要排查送达问题，否则请保持停用。",
        "retry": "重试",
        "clearHistory": "清除通知历史",
        "clearHistoryConfirm": "要清除通知历史吗？警报历史、SOS 历史、事件和通知设置不受影响。",
        "clearHistoryDone": "通知历史已清除。",
        "clearHistoryFailed": "清除通知历史失败。",
        "settingsSaved": "通知历史设置已保存。",
        "settingsFailed": "保存通知历史设置失败。",
        "last24Hours": "过去 24 小时",
        "last2Days": "过去 2 天",
        "last3Days": "过去 3 天",
        "last7Days": "过去 7 天",
        "customRange": "自定义范围",
        "timeRange": "时间范围",
        "destinationDevice": "目标设备",
        "destinationGroup": "目标分组",
        "result": "结果",
        "categoryFilter": "类别",
        "allDevices": "所有设备",
        "allGroups": "所有分组",
        "allResults": "所有结果",
        "allCategories": "所有类别",
        "clearFilters": "清除筛选",
        "loadMore": "加载更多",
        "noRecords": "此时间范围内没有通知尝试。请发送一条测试通知，或等待下一个 RUBISE 事件。",
        "noMatches": "没有符合这些筛选条件的通知。",
        "historyUnavailable": "通知历史暂时不可用。RUBISE 仍可正常发送通知。",
        "unknownDestination": "未知目标",
        "viaGroup": "经由{group}",
        "viewDetails": "查看",
        "directDevice": "直接设备",
        "defaultSeverity": "设备默认值",
        "detailTitle": "通知{status}",
        "messagePreview": "消息预览",
        "column": {
          "time": "时间",
          "result": "结果",
          "destination": "目标",
          "reason": "原因",
          "category": "类别",
          "delivery": "送达",
          "details": "详情"
        },
        "status": {
          "accepted": "已接受",
          "failed": "失败",
          "skipped": "已跳过",
          "pending": "待处理",
          "interrupted": "已中断"
        },
        "resultHelp": {
          "accepted": "Home Assistant 已接受通知服务请求。",
          "failed": "RUBISE 未能成功提交通知请求。",
          "skipped": "RUBISE 有意没有提交此通知。",
          "pending": "通知请求尚未得到最终结果。",
          "interrupted": "RUBISE 在得知最终结果之前已重启或重新加载。"
        },
        "category": {
          "alarm_lifecycle": "警报生命周期",
          "actionable_alarm": "可操作的警报",
          "sos_duress": "SOS／胁迫",
          "sensor_alerts": "传感器提醒",
          "temporary_access": "临时访问",
          "phone_departure": "手机离开布防",
          "system": "系统",
          "test": "测试"
        },
        "detail": {
          "result": "结果",
          "time": "时间",
          "destination": "目标",
          "originalRoute": "原始路由",
          "category": "类别",
          "reason": "原因",
          "severity": "严重程度",
          "deliveryBehavior": "送达行为",
          "language": "语言",
          "actionable": "可操作",
          "availableActions": "可用操作",
          "sourceEvent": "来源事件",
          "failureReason": "失败原因",
          "messagePreview": "消息预览",
          "sendAttemptedAt": "发送尝试",
          "haAcceptedAt": "Home Assistant 已接受",
          "deviceDelivery": "设备送达确认",
          "receipt": "Companion 回执",
          "interaction": "交互",
          "deliveryResolutionSource": "解析自",
          "messageEditorScope": "消息编辑器范围",
          "effectiveNotificationMode": "有效的设备模式",
          "alarmMode": "布防模式快照",
          "modeNotificationSeverity": "模式通知严重程度",
          "requestedDeliveryBehavior": "请求的送达行为",
          "effectiveDeliveryBehavior": "有效的送达行为",
          "authorizationMethod": "授权方式",
          "assignedUser": "已分配的用户",
          "authorizationResult": "授权结果",
          "authorizationReason": "授权原因"
        },
        "reason": {
          "alarmTriggered": "警报由{sensor_name}触发",
          "entryDelay": "{sensor_name}的进入延迟已开始",
          "stillTriggeredActivity": "警报已触发{minutes}分钟",
          "alarmEscalation": "针对未解决的已触发警报的警报升级",
          "sos": "SOS／胁迫事件通知",
          "sensorAlert": "传感器提醒规则{rule_name}",
          "temporaryAccess": "{user_name}的临时访问通知",
          "locationAutoArm": "{profile_name}的手机离开布防通知",
          "test": "测试通知",
          "system": "系统通知"
        },
        "sentAt": "已于{time}发送给 Home Assistant",
        "acceptedAt": "Home Assistant 已于{time}接受",
        "notSent": "未发送",
        "notAccepted": "尚未被接受",
        "deviceDelivery": {
          "not_available": "此目标没有可用的设备送达回执。Home Assistant 已接受该请求，但 RUBISE 无法证明手机已显示它。",
          "not_confirmed": "设备未确认。",
          "confirmed": "设备已确认。",
          "failed": "设备送达失败。"
        },
        "receiptThreshold": "回执超时（分钟）",
        "receiptThresholdHelp": "超过这段时间后，已被接受但没有 Companion 回执的移动通知将显示为“未观察到回执”。允许范围：5–60 分钟。",
        "receiptUntil": "等待至{time}",
        "receiptState": {
          "not_requested": "未请求回执。",
          "awaiting_receipt": "正在等待 Companion 回执。",
          "receipt_confirmed": "Companion 回执已确认。",
          "receipt_confirmed_late": "Companion 回执在超时之后才被确认。",
          "receipt_event_unmatched": "看到了 Companion 回执事件，但未能匹配。",
          "no_receipt_observed": "未观察到 Companion 回执。",
          "unsupported": "此目标不支持回执跟踪。"
        },
        "receiptMatch": {
          "device_alias": "已匹配设备",
          "no_device_id": "已匹配，但无设备 ID",
          "token_only": "按回执令牌匹配",
          "fallback_correlation": "按通知元数据匹配",
          "fallback_content": "按通知内容匹配",
          "fallback_message": "按通知消息匹配"
        },
        "receiptDiagnosticsTitle": "无法匹配近期的 Companion 回执事件。",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "手机发出了回执事件，但 RUBISE 无法将其匹配到某一条通知记录。",
          "unmatched_cleared_event": "手机发出了已清除事件，但 RUBISE 无法将其匹配到某一条通知记录。",
          "ambiguous_tokenless_receipt": "该回执事件不包含送达令牌，并匹配了多条待处理的通知。",
          "receipt_not_requested": "该事件匹配的是一条并未请求 Companion 回执的通知。"
        },
        "interactionState": {
          "none": "未使用通知操作。",
          "action_used": "已使用通知操作。",
          "notification_cleared": "通知已清除。"
        },
        "deliveryBehavior": {
          "device_default": "设备默认值",
          "info": "信息",
          "warning": "警告",
          "critical": "严重",
          "emergency": "紧急",
          "rule_severity": "规则严重程度"
        },
        "notificationMode": {
          "silent": "静音",
          "vibrate": "振动",
          "sound": "声音"
        },
        "messageEditorScope": {
          "device": "设备",
          "language": "语言",
          "event": "事件"
        },
        "resolutionSource": {
          "device_default": "通知设备默认值",
          "message_editor_rule_severity": "消息编辑器的规则严重程度",
          "fallback_device_default": "安全的设备默认后备",
          "message_editor_event": "消息编辑器的事件覆盖",
          "message_editor_device": "消息编辑器的设备覆盖",
          "message_editor_language": "消息编辑器的语言覆盖",
          "arm_mode": "布防模式事件快照",
          "message_editor_device_default": "消息编辑器中明确选择的设备默认值",
          "arm_mode_device_default": "布防模式的设备默认策略"
        },
        "authorizationResults": {
          "accepted": "已接受",
          "rejected": "已拒绝"
        },
        "authorizationMethods": {
          "rubise_pin": "RUBISE PIN",
          "secure_device": "安全设备批准",
          "trusted_device": "明确受信任的设备"
        }
      },
      "compatibility": {
        "targetType": "目标类型",
        "targetTypes": {
          "generic": "通知目标",
          "mobileApp": "移动应用",
          "eventOutput": "事件输出",
          "notifyEntity": "notify 实体",
          "html5Push": "浏览器推送（HTML5）",
          "legacyNotifyService": "旧版 notify 服务"
        },
        "outputMode": "输出模式",
        "payloadPreset": "载荷预设",
        "payloadProfile": "载荷配置",
        "addEventOutput": "添加事件输出",
        "capabilityCount": "{{count}}项功能",
        "capabilitiesTitle": "传输功能",
        "addTarget": "添加通知目标",
        "eventOutputSummary": "在{{mode}}模式下，使用{{preset}}载荷预设触发一个保护隐私的 Home Assistant 事件。",
        "capabilitiesHelp": "设置仅限于此目标能够表示的功能。不受支持的移动声音、严重音量和操作控件不会被应用。",
        "eventOutputPrivacy": "事件输出公开一个有界的、保护隐私的信封。它们绝不包含 PIN、操作令牌、凭据或原始通知服务配置。",
        "capabilityCount_one": "{{count}}项功能"
      },
      "targets": {
        "status": {
          "ready": "就绪",
          "disabled": "已停用",
          "needs_attention": "需要关注"
        },
        "rubiseApp": "RUBISE 应用",
        "assignedUser": "已分配给{{user}}",
        "companionApp": "Companion 应用"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant 实体",
          "manual": "手动",
          "keypad": "键盘",
          "card_gesture": "卡片手势",
          "esphome_panel": "ESPHome 面板",
          "pin": "PIN",
          "service": "服务",
          "test": "测试",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "智能警报卡片",
          "esphome": "ESPHome",
          "manual_test": "配置面板测试"
        },
        "results": {
          "success": "成功",
          "failure": "失败",
          "failed": "失败",
          "error": "错误",
          "accepted": "已接受",
          "rejected": "已拒绝",
          "expired": "已过期",
          "cancelled": "已取消",
          "canceled": "已取消",
          "no_longer_applies": "已不再适用",
          "ok": "正常"
        },
        "reasons": {
          "invalid_pin": "无效的 PIN",
          "pin_required": "需要 PIN",
          "code_required": "需要代码",
          "locked_out": "已锁定",
          "lockout": "已锁定",
          "permission_denied": "权限被拒绝",
          "not_allowed": "不允许",
          "already_disarmed": "已处于撤防状态",
          "already_armed": "已处于布防状态",
          "backend_error": "后端错误",
          "ha_unavailable": "Home Assistant 不可用",
          "open_sensors": "传感器未关闭",
          "location_fix_unconfirmed": "无法确认位置"
        },
        "incident_types": {
          "duress": "胁迫",
          "emergency": "紧急情况",
          "sos_incident": "SOS 事件",
          "duress_incident": "胁迫事件",
          "alarm_notification": "警报通知",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT 桥接",
      "description": "通过 Home Assistant MQTT 桥接 RUBISE Home Alarm 的状态、事件、命令和可选的传感器事件。",
      "general": {
        "enable": "启用 MQTT 桥接",
        "status": "MQTT 状态",
        "baseTopic": "基础主题",
        "baseTopicHelp": "用作默认的主题前缀。现有的自定义主题不会被覆盖。",
        "qos": "QoS",
        "qosHelp": "MQTT 服务质量：0、1 或 2。"
      },
      "publishing": {
        "title": "发布",
        "availability": "发布可用性",
        "availabilityTopic": "可用性主题",
        "state": "发布状态",
        "stateTopic": "状态主题",
        "status": "发布详细状态",
        "statusTopic": "状态主题",
        "events": "发布事件",
        "eventTopic": "事件主题",
        "sensorActivity": "发布传感器活动",
        "sensorActivityHelp": "仅在启用时才发布规范化的传感器活动。",
        "retainState": "保留状态",
        "retainStateHelp": "为新订阅者保留最新的简单警报状态。",
        "retainStatus": "保留详细状态",
        "retainStatusHelp": "为新订阅者保留最新的详细状态 JSON。",
        "retainEvents": "保留事件"
      },
      "commands": {
        "title": "命令",
        "enable": "启用命令主题",
        "enableHelp": "允许 MQTT 载荷通过现有的 PIN 验证来请求布防／撤防／状态操作。",
        "commandTopic": "命令主题",
        "requireCode": "命令需要 PIN",
        "requireCodeHelp": "推荐。PIN 绝不会被记录或发布。",
        "allowArmWithoutCode": "允许无需 PIN 布防",
        "allowArmWithoutCodeHelp": "仅在停用 PIN 要求时适用。",
        "allowDisarmWithoutCode": "允许无需 PIN 撤防",
        "allowDisarmWithoutCodeHelp": "强烈不建议，除非你的 broker 和网络完全可信。",
        "publishResults": "发布命令结果",
        "publishResultsHelp": "发布已接受／已拒绝的结果，而不暴露 PIN 值。",
        "commandResultTopic": "命令结果主题",
        "allowedSources": "允许的来源",
        "allowedSourcesHelp": "以逗号分隔的来源名称。留空则允许任何来源。"
      },
      "sensors": {
        "title": "MQTT 传感器",
        "enableGeneric": "启用通用传感器事件主题",
        "enableGenericHelp": "接受已配置主题上的规范化 JSON 传感器事件。",
        "sensorEventTopic": "传感器事件主题",
        "allowUnknown": "允许未知传感器",
        "allowUnknownHelp": "只有在启用此项或启用自动提升时，未知的 MQTT 传感器才能记录活动。",
        "autoPromote": "自动提升未知传感器",
        "autoPromoteHelp": "为新的 MQTT 传感器 ID 创建传感器管理器记录。",
        "ignoreRetained": "忽略保留的传感器事件",
        "ignoreRetainedHelp": "推荐。保留的 MQTT 传感器消息通常不应触发警报。",
        "enableBindings": "启用 MQTT 传感器绑定",
        "enableBindingsHelp": "订阅受管传感器的传感器管理器 MQTT 状态主题绑定。"
      },
      "discovery": {
        "title": "发现／高级",
        "enable": "启用 MQTT 发现",
        "enableHelp": "为外部使用者或辅助的 Home Assistant 实例发布可选的 MQTT 发现配置。",
        "prefix": "发现前缀",
        "publishAlarmPanel": "发布警报控制面板发现",
        "publishBinarySensors": "发布已知传感器的二进制发现",
        "managedSensorSources": "受管传感器来源",
        "managedSensorSourcesHelp": "MQTT 发现会公开 RUBISE Home Alarm 的受管传感器，包括 RF Bridge、MQTT、ESPHome、绑定到 HA 实体的传感器以及手动添加的传感器。",
        "sourceMqtt": "MQTT 传感器",
        "sourceRfBridge": "RF Bridge 传感器",
        "sourceEsphome": "ESPHome 传感器",
        "sourceHaEntity": "绑定到 HA 实体的传感器",
        "sourceManual": "自定义／手动传感器",
        "warning": "MQTT 发现适用于外部 MQTT 使用者或辅助的 Home Assistant 实例。如果在同一个 Home Assistant 实例中启用，可能会创建重复的实体。",
        "publishSensorActivity": "发布每个传感器的状态主题",
        "publishSensorActivityHelp": "MQTT 发现的二进制传感器需要此项，才能接收 ON/OFF 状态更新。",
        "retainDiscovery": "保留发现配置",
        "retainDiscoveryHelp": "推荐，这样外部使用者在重新连接后仍保留其发现配置。",
        "alarmPanelUnavailable": "在命令处理仍需要感知 PIN 的安全行为时，警报发现不可用。只有在启用 MQTT 命令，并明确允许无需 PIN 布防和撤防时，它才会变得安全。",
        "statusWarning": "发现警告：{{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "已跳过警报面板发现（{{value}}）。",
          "binary_sensor_state_topics_disabled": "传感器发现已开启，但每个传感器的状态主题已关闭，因此被发现的传感器不会更新。",
          "skipped_rf_bridge_duplicates": "为避免重复实体，已跳过 RF Bridge 传感器：{{value}}。",
          "stale_discovery_clear_failed": "无法清除旧的发现配置。",
          "discovery_publish_failed": "发布失败的发现配置：{{value}}。"
        }
      },
      "actions": {
        "testPublish": "测试发布",
        "reload": "重新加载 MQTT 桥接",
        "publishDiscovery": "立即发布发现",
        "clearDiscovery": "清除发现配置"
      },
      "warnings": {
        "security": "MQTT 命令可以控制警报。请仅在受信任的 broker 和网络上启用命令主题。",
        "commands": "撤防命令应要求输入 PIN。绝不要发布保留的命令消息。",
        "retainedEvents": "保留的事件可能会使订阅者困惑。除非你明确需要，否则请保持关闭。"
      },
      "status": {
        "available": "可用",
        "unavailable": "MQTT 不可用",
        "disabled": "已停用",
        "subscriptions": "{{count}}个活动订阅",
        "lastError": "最后一次错误：{{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT 桥接重新加载失败。",
        "testPublishFailed": "MQTT 测试发布失败。",
        "discoveryPublishFailed": "MQTT 发现发布失败。",
        "discoveryClearFailed": "MQTT 发现清除失败。"
      },
      "tagReaders": {
        "help": "MQTT 标签读卡器接受来自已配置 MQTT 主题的扫描。读卡器首先识别用户；任何警报操作仍使用常规的 RUBISE 警报管道。",
        "safety": "未知的读卡器和未知的凭据会被忽略。保留的 MQTT 扫描消息会被拒绝，并且不计为 PIN 失败尝试。",
        "saved": "MQTT 标签读卡器已保存。",
        "deleted": "MQTT 标签读卡器已删除。",
        "saveFailed": "保存 MQTT 标签读卡器失败。",
        "deleteFailed": "删除 MQTT 标签读卡器失败。",
        "noTopic": "未配置主题",
        "lastScan": "上次扫描：{{time}}",
        "name": "读卡器名称",
        "topic": "MQTT 主题",
        "payloadFormat": "载荷格式",
        "payloadFormats": {
          "plain": "纯文本",
          "json": "JSON"
        },
        "jsonPath": "JSON 路径",
        "format": "凭据格式",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "外部 UID"
        },
        "normalization": {
          "label": "UID 规范化",
          "raw": "原始",
          "upperHex": "大写十六进制",
          "lower": "小写文本",
          "stripSeparators": "去除分隔符",
          "help": "在匹配已知别名之前，先规范化已扫描的凭据值。"
        },
        "operationMode": "读卡器模式",
        "modes": {
          "authenticatePending": "验证待处理的操作",
          "identityOnly": "仅识别",
          "directAction": "直接操作"
        },
        "authenticationPolicy": "身份验证策略",
        "authPolicies": {
          "tagOnly": "仅标签",
          "tagThenPin": "先标签，再 PIN"
        },
        "directAction": "直接操作",
        "directActions": {
          "none": "无直接操作",
          "armHome": "在家布防",
          "armAway": "离家布防",
          "armNight": "夜间布防",
          "disarm": "撤防"
        },
        "cooldown": "扫描冷却秒数",
        "empty": "尚未配置 MQTT 标签读卡器。",
        "add": "添加 MQTT 标签读卡器",
        "subscriptionCount": "{{count}}个标签读卡器订阅",
        "defaultName": "MQTT 标签读卡器",
        "readerIdentity": "读卡器身份",
        "scanFormat": "传入的扫描格式",
        "authenticationBehavior": "身份验证行为",
        "safetyTiming": "安全与时间",
        "nameHelp": "在 RUBISE Home Alarm 中显示的友好名称。",
        "topicHelp": "此读卡器发布标签扫描所用的确切主题。",
        "payloadFormatHelp": "选择读卡器是将凭据作为纯文本发送，还是放在 JSON 载荷中发送。纯文本会将整个载荷用作凭据值。",
        "jsonPathHelp": "包含已扫描标签或 UID 的 JSON 字段。",
        "formatHelp": "RUBISE 应如何解读来自此读卡器的凭据值。",
        "pendingActionHelp": "一次成功的扫描会授权一个被允许的智能警报卡片操作，有效期为 30 秒。受管面板也可以先提供一个操作，再请求扫描。",
        "identityOnlyHelp": "扫描会识别已知的凭据，但不会改变警报状态。",
        "directActionHelp": "扫描可以通过常规的警报管道请求所选的操作。",
        "authenticationPolicyHelp": "选择仅凭标签是否足够，或此读卡器是否还需要 PIN。",
        "modeReview": "此读卡器之前在这里设为“{{chosen}}”，但仍以“{{current}}”方式工作。您想使用哪一个？",
        "useMode": "使用：{{mode}}",
        "trustLimit": "读卡器信任度对此模式来说太低。扫描会被拒绝，或仅识别人员。",
        "directActionSelectHelp": "当此读卡器处于“直接操作”模式时要请求的操作。",
        "cooldownHelp": "在这段时间内，忽略此读卡器对同一凭据的重复扫描。",
        "trust": {
          "trusted": "受信任",
          "untrusted": "不受信任",
          "enrollmentOnly": "仅用于录入"
        },
        "deleteReader": "删除读卡器"
      },
      "diagnostics": {
        "title": "MQTT 诊断",
        "description": "在不改变警报状态的情况下，检查桥接健康状况、订阅、收到的载荷字节、绑定决策和传感器管道。",
        "bridgeHealth": "桥接健康状况",
        "bridge": "MQTT 桥接",
        "bridgeEnabled": "桥接已启用",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "所有订阅",
        "bindingSubscriptions": "传感器绑定主题",
        "tagSubscriptions": "标签读卡器主题",
        "commandSubscription": "命令订阅",
        "lastMessage": "最后一条 MQTT 消息",
        "activeBindings": "MQTT 传感器绑定",
        "topic": "主题",
        "expectedActive": "预期的活动／打开",
        "expectedInactive": "预期的不活动／关闭",
        "lastResult": "上次结果",
        "inspect": "检查",
        "listenNext": "监听附近",
        "testPayload": "测试载荷",
        "openSensor": "打开传感器",
        "noBindings": "尚未配置 MQTT 状态绑定。",
        "liveInspector": "实时消息检查器",
        "listening": "监听中",
        "notListening": "未监听",
        "scope": "监听范围",
        "scopeConfigured": "已配置的绑定流量",
        "scopeBinding": "所选绑定及其附近的主题",
        "scopeAllRubise": "所有 RUBISE 基础主题流量",
        "binding": "传感器绑定",
        "duration": "时长",
        "startListening": "开始监听",
        "stopListening": "停止监听",
        "clear": "清除诊断",
        "listeningUntil": "临时监听器将于{{time}}停止。",
        "noEvents": "此诊断缓冲区中尚未观察到任何 MQTT 消息。",
        "dryRun": "试运行",
        "simulateRetained": "作为保留消息进行评估",
        "evaluate": "评估",
        "wouldAccept": "此载荷将会被接受。",
        "wouldReject": "此载荷将会被拒绝。",
        "noPublishNoAlarm": "此测试不会发布 MQTT、不会更新传感器，也不会影响警报。",
        "rawPayload": "原始载荷",
        "escapedPayload": "转义后的载荷",
        "hexPreview": "十六进制字节",
        "payloadLength": "载荷长度",
        "normalizedPayload": "规范化后的载荷",
        "expectedValues": "预期值",
        "mappingResult": "映射结果",
        "generatedCommands": "可直接复制的测试命令",
        "windowsCmd": "Windows 命令提示符",
        "linuxMac": "Linux／macOS",
        "windowsQuoteWarning": "Windows 命令提示符不会去除单引号。请使用 -m OPEN，而不是 -m 'OPEN'，否则撇号会成为 MQTT 载荷的一部分。",
        "retained": "已保留",
        "notRetained": "未保留",
        "bindingMatched": "已匹配绑定{{id}}",
        "noBindingMatched": "没有绑定匹配此主题",
        "closestTopic": "最接近的已配置主题：{{topic}}",
        "sensitivePayloadHidden": "敏感载荷已隐藏",
        "loadFailed": "加载 MQTT 诊断失败。",
        "listenFailed": "启动 MQTT 诊断监听器失败。",
        "stopFailed": "停止 MQTT 诊断监听器失败。",
        "evaluateFailed": "评估此 MQTT 载荷失败。",
        "clearFailed": "清除 MQTT 诊断失败。",
        "health": {
          "healthy": "健康",
          "never_received": "等待第一条消息",
          "repeated_unmapped_payloads": "载荷未映射",
          "subscription_missing": "未订阅",
          "binding_conflict": "主题冲突",
          "sensor_disabled": "传感器已停用",
          "binding_disabled": "绑定已停用"
        },
        "results": {
          "observed": "已观察到",
          "accepted": "已接受",
          "rejected": "已拒绝",
          "passed": "通过",
          "failed": "失败",
          "changed": "已更改",
          "unchanged": "未更改",
          "submitted": "已提交",
          "presentation_only": "仅用于展示",
          "not_reached": "未到达",
          "not_run_dry_test": "在试运行测试中未运行",
          "absent": "缺席",
          "ignored": "已忽略"
        },
        "reasons": {
          "invalid_payload": "无法解码或解析载荷。",
          "payload_not_mapped": "规范化后的值与此绑定的任何已配置值都不匹配。",
          "sensor_id_mismatch": "共享主题的传感器 ID 属于另一个绑定。",
          "retained_message_ignored": "保留消息安全策略拒绝了此消息。",
          "topic_not_matched": "该主题与任何已配置的绑定都不完全匹配。",
          "internal_error": "传感器处理管道已安全地失败。",
          "duplicate_state": "传感器重复了它已经上报的状态。",
          "auto_clear": "传感器在其清除延迟之后恢复为正常。",
          "retrigger_suppressed": "在重复窗口内重复的同一事件。",
          "retained_state_only": "一条保留消息设置了当前状态，但没有触发。",
          "state_field_absent": "该消息没有状态字段（例如仅电池更新），因此传感器状态保持不变。"
        },
        "stages": {
          "message_received": "消息已收到",
          "binding_match": "主题已匹配绑定",
          "binding_enabled": "绑定已启用",
          "payload_decode": "UTF-8 解码",
          "retained_policy": "保留消息策略",
          "payload_parse": "载荷解析",
          "sensor_id_match": "共享主题传感器 ID",
          "normalization": "规范化",
          "payload_mapping": "载荷映射",
          "activity_coalescing": "活动历史合并",
          "sensor_pipeline": "规范的传感器管道",
          "state_field": "状态字段",
          "payload_size": "载荷大小"
        },
        "pipelineResult": "传感器管道",
        "submittedToPipeline": "已提交到常规的警报传感器管道",
        "notSubmittedToPipeline": "未提交",
        "overviewHelp": "检查传感器绑定的订阅、近期的映射结果以及安全的载荷诊断信息。",
        "openDiagnostics": "打开诊断",
        "identicalRepeated": "观察到{{count}}条相同的被拒绝消息；以一条有界的诊断记录显示。",
        "qos": "QoS",
        "scopeTopic": "一个主题",
        "durationMinutes": "{{count}}分钟"
      }
    },
    "mqttManager": {
      "title": "MQTT 管理器",
      "subtitle": "配置可选的 MQTT 桥接，用于状态发布、安全命令、传感器事件接收、每个传感器的绑定和发现。",
      "sections": {
        "overview": "概览",
        "publishing": "发布",
        "commands": "命令",
        "sensors": "传感器",
        "discovery": "发现",
        "advanced": "高级",
        "tagReaders": "标签读卡器",
        "help": "帮助",
        "diagnostics": "诊断"
      },
      "fields": {
        "securityEvents": "发布安全事件",
        "integrationEvents": "发布集成事件",
        "schema": "MQTT 架构",
        "topicSummary": "主题摘要",
        "commandExample": "命令示例",
        "sensorEventExample": "传感器事件示例"
      },
      "warnings": {
        "mqttUnavailable": "若要使 MQTT 可用，请在 Home Assistant 的 MQTT 集成中配置一个 broker，然后在此处使用“重新加载 MQTT 桥接”。",
        "commandTopicEnabled": "MQTT 命令可以控制警报。请仅在受信任的 broker 和网络上使用。",
        "commandsWithoutPin": "不带 PIN 的命令不够安全。除非来源完全可信，否则请要求 PIN。",
        "disarmWithoutPin": "除非你的 broker 和网络受到严格信任，否则无需 PIN 的撤防是不安全的。",
        "genericSensorEvents": "通用的 MQTT 传感器事件会进入常规的警报传感器管道。",
        "unknownSensors": "已允许未知的 MQTT 传感器。请仔细检查来源名称和 ID。",
        "autoPromoteSensors": "自动提升可以根据新的 MQTT ID 创建受管传感器。",
        "retainEvents": "保留的事件消息可能会使订阅者困惑，通常应保持停用。",
        "discoveryEnabled": "MQTT 发现属于高级功能，可能会在此 Home Assistant 实例中创建重复的实体。"
      },
      "actions": {
        "openMqttManager": "打开 MQTT 管理器",
        "openSensors": "在“传感器”中配置传感器绑定"
      },
      "status": {
        "bridge": "MQTT 桥接",
        "baseTopic": "基础主题",
        "stateTopic": "状态主题",
        "commandTopic": "命令主题",
        "genericSensorTopic": "通用传感器主题",
        "sensorBindings": "传感器绑定",
        "discovery": "发现",
        "reloaded": "已请求重新加载 MQTT 桥接。",
        "testPublished": "已请求 MQTT 测试发布。",
        "discoveryPublished": "已请求 MQTT 发现发布。",
        "discoveryCleared": "已请求清除 MQTT 发现。"
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm 绝不会回传 PIN 值。命令载荷由现有的警报逻辑验证。",
          "title": "命令和命令结果",
          "description": "请先订阅结果主题，然后再发布请求。支持的命令有 PING、STATUS、ARM_HOME、ARM_AWAY、ARM_NIGHT、ARM_VACATION、ARM_CUSTOM_BYPASS 和 DISARM。",
          "choose": "命令示例",
          "code": "RUBISE 用户 PIN 保持为带引号的字符串，以便保留前导零。PING 和 STATUS 不需要它。",
          "requestId": "由客户端生成、并复制到命令结果中的关联值。",
          "source": "用于审计上下文和可选的“允许的来源”筛选的稳定客户端名称。",
          "resultsTitle": "结果处理",
          "results": "accepted 报告 RUBISE 是否已应用该请求。被拒绝的结果包含安全的原因和当前的锁定状态。",
          "enabled": "命令订阅当前已启用。",
          "disabled": "命令订阅当前已停用。测试之前，请先在“命令”下启用它。",
          "denials": "常见的拒绝原因包括 invalid_payload、unknown_command、missing_code、invalid_code、lockout_active、mode_disabled、not_allowed、source_not_allowed 和 retained_message_ignored。"
        },
        "sensors": "通用的 sensor_event 接受规范化的 JSON。每个传感器的 MQTT 绑定在“传感器”选项卡的每个受管传感器上配置。",
        "advanced": "这些值是为 MQTT 客户端和诊断而显示的。数据值、模式键、事件名称和主题名称保持为技术形式。",
        "securityEvents": "在可用时，发布警报／安全生命周期事件，例如锁定、SOS 和命令拒绝。",
        "integrationEvents": "在启用时，发布所选的桥接／集成事件，例如 RF Bridge 或 ESPHome 活动。",
        "intro": "了解如何将 MQTT 客户端连接到 Home Assistant 使用的 broker，理解 RUBISE 的主题，并构建安全的命令、传感器事件、绑定和标签扫描。",
        "platform": "示例格式",
        "platforms": {
          "powershell": "Windows PowerShell／Mosquitto",
          "posix": "Linux／macOS shell",
          "raw": "原始载荷或主题"
        },
        "bridgeAvailable": "MQTT 可用 · {{count}}个活动订阅",
        "bridgeUnavailable": "MQTT 不可用或已断开连接",
        "copy": "复制",
        "copied": "已复制",
        "copyLabel": "复制{{label}}",
        "copySuccess": "MQTT 示例已复制。",
        "copyFailed": "浏览器无法复制此 MQTT 示例。",
        "broker": {
          "title": "Broker 和连接设置",
          "description": "MQTT broker 是 Home Assistant、RUBISE 和 MQTT 客户端共用的消息服务器。RUBISE 使用 Home Assistant 的 MQTT 集成；它不直接连接到 broker，也不存储 broker 的凭据。",
          "whereTitle": "Broker 运行在哪里",
          "whereBody": "请使用 Home Assistant OS 上的 Mosquitto Broker 加载项、本地网络上另一台受信任的机器，或已为 Home Assistant 配置好的其他 broker。",
          "addressTitle": "使用哪个地址",
          "addressBody": "127.0.0.1 指的是运行 mosquitto_pub 的那台机器。在另一台计算机上，请使用 broker 所在机器的局域网主机名或 IP 地址。",
          "integrationTitle": "Home Assistant 连接",
          "integrationBody": "请在“设置”→“设备与服务”→“MQTT”中，配置 broker 的主机、端口、身份验证和 TLS 设置。Home Assistant 连接之后，MQTT 管理器即可使用。",
          "securityTitle": "端口和安全",
          "securityBody": "端口 1883 通常表示未加密的 MQTT，8883 通常表示基于 TLS 的 MQTT，但请使用你的 broker 上配置的值。请将命令主题保留在受信任的网络上。",
          "stepInstall": "请按照 broker 的文档，安装或确认 MQTT broker，并创建凭据。",
          "stepIntegration": "将 Home Assistant 的 MQTT 集成连接到该 broker，并确认其可用。",
          "stepEnable": "启用 RUBISE MQTT 桥接，然后只启用你打算使用的入站功能。",
          "stepSubscribe": "在发布测试请求之前，先订阅状态或结果主题。",
          "authNote": "需要身份验证的客户端可能需要 -u <USERNAME> 以及其客户端的安全密码选项。仅在 broker 需要时才添加 --cafile 等 TLS 选项。RUBISE 绝不会存储这些客户端参数。"
        },
        "topics": {
          "title": "主题和消息方向",
          "description": "主题是发布者和订阅者使用的命名通道。这些值遵循当前的 RUBISE 配置。",
          "purpose": "用途",
          "topic": "当前主题",
          "direction": "方向",
          "behavior": "行为",
          "availability": "可用性",
          "availabilityDescription": "保留的在线／离线桥接状态。",
          "state": "简单状态",
          "stateDescription": "保留的、机器可读的警报状态。",
          "status": "详细状态",
          "statusDescription": "保留的 JSON 状态，供仪表板和面板使用。",
          "events": "事件流",
          "eventsDescription": "不保留的警报、安全、集成和可选的传感器事件。",
          "commands": "命令",
          "commandsDescription": "由 RUBISE 接收并验证的、不保留的请求。",
          "commandResults": "命令结果",
          "commandResultsDescription": "不保留的、已接受或已拒绝的结果，通过 request_id 关联。",
          "sensorEvents": "通用传感器事件",
          "sensorEventsDescription": "RUBISE 接收的、不保留的规范化传感器 JSON。",
          "retainWarning": "当最新快照有用时，请保留可用性、状态和详细状态。绝不要保留命令、通用传感器事件或标签扫描。"
        },
        "direction": {
          "inbound": "客户端 → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "通用传感器事件",
          "description": "当发布者可以发送包含 ID、类型、事件和状态的完整规范化传感器对象时，请使用 sensor_event。",
          "enabled": "通用传感器事件接收当前已启用。",
          "disabled": "通用传感器事件接收当前已停用。测试之前，请先在“传感器”下启用它。",
          "distinction": "通用传感器事件已经描述了一个规范化的 RUBISE 事件。而每个传感器的绑定，则是将设备现有的简单状态载荷转换为这种规范化形式。"
        },
        "bindings": {
          "title": "每个传感器的 MQTT 绑定",
          "description": "MQTT 状态绑定在“传感器”选项卡的受管传感器上配置。它们订阅现有的设备主题，并将其文本或 JSON 状态转换为 RUBISE 传感器事件。",
          "openSensors": "打开传感器",
          "stepNew": "对于新的 MQTT 传感器，请打开“传感器”→“MQTT 传感器”→“添加 MQTT 传感器”。",
          "stepExisting": "对于现有的受管传感器，请编辑它并添加 MQTT 状态主题绑定。",
          "stepConfigure": "设置确切的主题、载荷格式、QoS、可接受的值、JSON 路径和保留消息策略。",
          "stepReload": "保存传感器，并在已更改的订阅尚未生效时重新加载 MQTT 桥接。",
          "choose": "已配置的绑定",
          "topic": "确切的主题",
          "format": "格式和 QoS",
          "acceptedActive": "打开／活动值",
          "acceptedInactive": "关闭／不活动值",
          "paths": "JSON 路径：state={{state}}，传感器 ID={{id}}，必需的 ID={{match}}。这些是简单的点路径，而不是完整的 JSONPath。",
          "mapping": "文本载荷列表是精确匹配且区分大小写的。触点传感器会将打开／关闭值映射为触点状态；移动及其他传感器则根据受管传感器类型，映射已配置的活动／不活动值。",
          "observability": "被拒绝的绑定载荷绝不会触发警报。安全的原因会被记录，并且在事件发布可用时，会在事件流上发出 MQTT_SENSOR_EVENT_REJECTED；其中不包含 PIN 和凭据机密。",
          "noBindings": "尚未配置 MQTT 状态绑定。请使用“打开传感器”创建一个，然后返回此处获取定制的示例。",
          "bridgeDisabled": "MQTT 桥接已停用。",
          "globalDisabled": "全局 MQTT 传感器绑定已停用。",
          "sensorDisabled": "受管传感器已停用。",
          "bindingDisabled": "此绑定已停用。",
          "topicMissing": "此绑定没有主题。",
          "wildcardTopic": "传感器绑定不允许使用通配符主题。",
          "reservedTopic": "此主题与 RUBISE 的保留主题冲突。",
          "ready": "此绑定符合订阅条件。",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT 标签读卡器",
          "description": "标签读卡器订阅一个确切的主题，并将凭据提交给统一身份系统。它与警报命令主题不同。",
          "choose": "已配置的读卡器",
          "topic": "确切的扫描主题",
          "payload": "载荷格式和 JSON 路径",
          "mode": "读卡器模式",
          "policy": "身份验证和规范化",
          "noReaders": "尚未配置 MQTT 标签读卡器。请在“标签读卡器”下添加一个，以生成定制的示例。",
          "safety": "默认情况下，未知的凭据不会产生任何效果。保留的扫描会被拒绝，重复的事件 ID 和冷却时间会防止重复，任何警报操作仍使用常规的授权管道。"
        },
        "examples": {
          "subscribeStatus": "订阅详细状态",
          "subscribeResults": "订阅命令结果",
          "publishCommand": "发布所选命令",
          "publishSensorEvent": "发布通用传感器事件",
          "publishBindingActive": "发布打开或活动的绑定状态",
          "publishBindingInactive": "发布关闭或不活动的绑定状态",
          "publishTagScan": "发布标签读卡器扫描"
        },
        "rejections": {
          "reason": "原因",
          "meaning": "含义",
          "action": "需要检查的内容",
          "effect": "对警报的影响",
          "invalidPayload": "JSON 或载荷解析失败。",
          "notMapped": "观察到的状态与任何已配置的载荷列表都不匹配。",
          "idMismatch": "共享主题的 JSON 消息属于另一个传感器 ID。",
          "retained": "Broker 将该消息标记为保留，并且安全策略拒绝了它。",
          "internal": "规范化的传感器管道不可用，或处理失败。",
          "noSubscription": "无订阅",
          "noSubscriptionMeaning": "RUBISE 从未收到该消息，因为桥接、全局绑定、传感器、绑定或主题处于未启用状态。",
          "checkJson": "验证 JSON 和已配置的点路径。",
          "checkLists": "将拼写和大小写与可接受的值精确匹配。",
          "checkId": "检查 json_sensor_id_path 和 match_sensor_id。",
          "publishWithoutRetain": "不带保留标志发布。",
          "checkLogs": "查看安全的 Home Assistant 日志和桥接可用性。",
          "reload": "启用所有门控，使用确切的非保留主题，并重新加载桥接。",
          "noTrigger": "已拒绝；不会触发警报。",
          "intentionalIgnore": "已针对此绑定忽略。",
          "notReceived": "没有事件到达传感器管道。"
        },
        "troubleshooting": {
          "title": "故障排除和安全",
          "unavailable": "MQTT 不可用表示 Home Assistant 未连接到 broker，或 MQTT 集成未加载。",
          "noResult": "如果命令没有产生结果，请先订阅，核实确切的当前主题，启用命令结果，并确认来源已被允许。",
          "invalidPayload": "在正式环境中请使用真正的 JSON。PowerShell 用户应优先使用 ConvertTo-Json，以避免引号被去除。",
          "retained": "在重新连接客户端之前，请从 broker 中移除保留的命令、传感器或扫描消息。",
          "reload": "当订阅没有更新时，请在更改主题、绑定、读卡器或发现设置之后，重新加载 MQTT 桥接。",
          "privacy": "RUBISE 不会在已发布的结果或常规诊断中包含 PIN 值、原始凭据或 broker 密码。"
        }
      },
      "errors": {
        "actionFailed": "MQTT 操作失败。"
      },
      "modern": {
        "attention": "需要关注",
        "bridgeHealth": "桥接健康状况",
        "editReader": "编辑读卡器",
        "section": "MQTT 管理器部分",
        "subscriptions": "订阅",
        "inbound": "入站功能",
        "security": "安全态势",
        "outbound": "出站发布",
        "summary": "MQTT 运行摘要",
        "collapseReader": "收起读卡器设置",
        "outboundHelp": "RUBISE 发布的状态和事件通道。",
        "noAttention": "没有需要关注的 MQTT 配置警告。",
        "attentionHelp": "值得查看的设置或运行时状况。",
        "securityHelp": "高影响的保护措施和可选的发现行为。",
        "schemaHelp": "当前的 RUBISE MQTT 架构和已配置的主题注册表。",
        "bridgeHealthHelp": "Home Assistant MQTT 的可用性以及当前的 RUBISE 连接摘要。",
        "advancedDescription": "检查当前的架构、主题注册表和安全的载荷示例。",
        "tagReadersDescription": "管理受信任的 MQTT 凭据读卡器，而不暴露凭据值。",
        "sensorsDescription": "接收规范化的传感器事件，并管理每个传感器的 MQTT 状态绑定。",
        "inboundHelp": "RUBISE 接受的命令、传感器事件、绑定和凭据读卡器。",
        "discoveryDescription": "发布可选的 Home Assistant MQTT 发现实体，并选择符合条件的受管传感器来源。",
        "publishingDescription": "选择发布哪些 RUBISE 状态和事件流，以及如何处理保留状态。",
        "overviewDescription": "一目了然地查看桥接健康状况、出站发布、入站控制和安全设置。",
        "commandsDescription": "通过受信任的 MQTT 命令主题，使用现有的授权管道控制警报。"
      },
      "sensorsTab": {
        "add": "添加 MQTT 传感器",
        "turnOn": "开启",
        "listTitle": "MQTT 传感器",
        "online": "在线",
        "offline": "离线",
        "silent": "静默",
        "tamper": "防拆",
        "healthSensors": "MQTT 传感器",
        "listen": "监听",
        "lowBatteryCount": "低电量",
        "healthTitle": "传感器健康",
        "state": "状态：{{value}}",
        "edit": "在“传感器”中编辑",
        "battery": "电量{{value}}%",
        "batteryLow": "低电量{{value}}%",
        "open": "打开 MQTT 传感器",
        "lastMessage": "最后一条消息：{{value}}",
        "importZigbee2mqtt": "从 Zigbee2MQTT 导入",
        "genericTitle": "高级：共享的传感器事件主题",
        "empty": "尚无 MQTT 传感器。请使用“添加 MQTT 传感器”。",
        "healthHelp": "MQTT 传感器的在线状态、电池和静默情况。",
        "inputOff": "MQTT 传感器输入已关闭，因此 MQTT 传感器会被忽略。",
        "summary": "传感器：{{sensors}} · 在线：{{online}} · 离线：{{offline}} · 需要关注：{{attention}}",
        "description": "通过 MQTT 上报的传感器及其健康状况。可在此处或在“传感器”中添加传感器。"
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "离家布防",
          "arm_home": "在家布防",
          "arm_night": "夜间布防",
          "arm_vacation": "度假布防",
          "arm_custom_bypass": "自定义旁路布防",
          "disarm": "撤防"
        },
        "compatible": "兼容",
        "title": "命令格式",
        "strict": "严格（RUBISE）",
        "shellExample": "命令行测试",
        "haExample": "Home Assistant MQTT 警报面板",
        "stateNames": "状态主题上的状态名称",
        "help": "选择命令主题接受的内容。",
        "payloadNames": "命令名称（留空则使用标准名称）",
        "disarmNeedsCode": "在兼容模式下，撤防始终需要代码。",
        "stateNamesHelp": "留空则发布 Home Assistant 的状态名称（armed_away、disarmed…）。仅当你的键盘需要其他名称时才设置名称。",
        "strictHelp": "每次布防或撤防都必须包含请求 ID 和过期时间。重复或迟到的消息会被拒绝。用于你自己的自动化和 RUBISE 设备。",
        "compatibleHelp": "接受标准 MQTT 警报键盘所发送的内容：纯文本 ARM_AWAY 或 DISARM，或带有 command 和 code 的 JSON。用于 Home Assistant 的 MQTT 警报面板、Alarmo 风格的键盘和墙面平板电脑。",
        "compatibleRisk": "任何可以向此主题发布消息的人都可以尝试发出命令。在此模式下，撤防始终需要代码，错误的代码会计入 PIN 锁定。请用用户名和密码保护你的 broker。"
      },
      "getStarted": {
        "fix": {
          "zones": "打开区域",
          "haMqtt": "设置 MQTT",
          "broker": "打开 MQTT 设置"
        },
        "status": {
          "broker": "Broker 已断开连接",
          "haMqtt": "Home Assistant 的 MQTT 集成尚未设置"
        },
        "steps": {
          "input": "MQTT 传感器输入已开启",
          "haMqtt": "Home Assistant MQTT 集成",
          "sensors": "已添加的 MQTT 传感器：{{count}}",
          "broker": "已连接到 MQTT broker",
          "zones": "位于区域中的传感器：{{count}}／{{total}}"
        },
        "title": "开始使用 MQTT 传感器",
        "help": {
          "input": "开启 MQTT 桥接和每个传感器的绑定。",
          "sensors": "在你触发每个传感器时，设置向导会进行监听。",
          "haMqtt": "请在“设置”→“设备与服务”中添加 MQTT 集成。",
          "broker": "请检查 broker 是否正在运行，以及 MQTT 集成能否登录。",
          "zones": "没有区域的传感器会在每种布防模式下计入。"
        },
        "description": "只需几步，即可从没有 MQTT 到拥有保护你家的传感器。"
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge 内置",
      "externalRfBridge": "RF Bridge 外置",
      "mqtt": "MQTT",
      "haEntity": "HA 实体",
      "custom": "自定义",
      "unknown": "未知",
      "unmanaged": "未托管",
      "camera": "摄像头"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "已撤防",
        "arming": "布防中",
        "arming_home": "在家布防中",
        "arming_away": "离家布防中",
        "armed_home": "在家布防",
        "armed_away": "离家布防",
        "armed_night": "夜间布防",
        "armed_vacation": "度假布防",
        "armed_custom_bypass": "自定义旁路布防",
        "pending": "进入延迟",
        "triggered": "已触发",
        "unavailable": "不可用",
        "unknown": "未知",
        "lockedOut": "已锁定"
      },
      "actions": {
        "armHome": "在家布防",
        "armAway": "离家布防",
        "armNight": "夜间布防",
        "armVacation": "度假布防",
        "armCustomBypass": "自定义布防",
        "disarm": "撤防",
        "clear": "清除",
        "enter": "确认",
        "backspace": "退格",
        "history": "历史",
        "guidedTest": "运行警报引导测试"
      },
      "timers": {
        "exit_delay": "离开延迟",
        "entry_delay": "进入延迟",
        "trigger_timeout": "触发超时",
        "lockout": "PIN 锁定"
      },
      "messages": {
        "ready": "就绪",
        "readyToArm": "可以布防",
        "sensorsActive": "{{count}}个传感器处于活动状态",
        "noModesEnabled": "未启用任何布防模式。请在 RUBISE Home Alarm 中配置模式。",
        "enterPin": "输入 PIN",
        "pinRequired": "需要 PIN",
        "wrongPin": "PIN 错误",
        "pinLocked": "PIN 已锁定",
        "commandAccepted": "命令已接受",
        "commandUnavailable": "命令不可用",
        "commandNotAllowed": "命令不被允许",
        "missingCode": "需要 PIN",
        "invalidPayload": "命令内容无效",
        "triggeredBy": "由{{sensor}}触发",
        "recentActivity": "最近活动",
        "activeSensors": "活动传感器",
        "lastAction": "最近操作",
        "sourceHealth": "来源健康状态",
        "configError": "请为此卡片配置一个 alarm_control_panel 实体。",
        "eventsUnavailable": "实时更新不可用；可能需要使用轮询作为备用。",
        "safetyGestureEnabled": "已启用安全手势",
        "sensorsActive_one": "{{count}}个传感器处于活动状态"
      },
      "editor": {
        "layout": "布局",
        "autoProfile": "自动配置",
        "updateMode": "更新模式",
        "pinEntryMode": "PIN 输入模式",
        "showRecentSensors": "显示最近的传感器",
        "showActiveSensors": "显示活动传感器",
        "showZones": "显示区域",
        "showSourceHealth": "显示来源健康状态",
        "sosEnabled": "安全手势",
        "sosGesture": "手势",
        "sosHoldSeconds": "长按秒数",
        "activityTimeFormat": {
          "label": "活动时间",
          "elapsed": "多久之前",
          "clock": "时钟时间",
          "both": "两者"
        },
        "moreViewMode": {
          "label": "更多详情视图",
          "takeover": "卡片界面",
          "dialog": "弹窗"
        },
        "iconUrl": {
          "label": "自定义图标 URL",
          "description": "可选的图片 URL。如果不可用，则使用 RUBISE 标志。"
        },
        "hiddenAction": {
          "title": "隐藏操作",
          "enabled": "启用隐藏操作",
          "description": "用于紧急／SOS 操作的可选隐藏手势，无需显示可见的 SOS 按钮。",
          "gesture": "手势",
          "gestures": {
            "disabled": "已停用",
            "cornerTopLeft": "长按左上角",
            "cornerTopRight": "长按右上角",
            "cornerBottomLeft": "长按左下角",
            "cornerBottomRight": "长按右下角",
            "holdDisarm": "长按撤防",
            "holdPinButton": "长按键盘按键"
          },
          "holdSeconds": "长按时长",
          "pinButton": "键盘按键",
          "confirm": "需要确认",
          "disarmWarning": "如果撤防会打开 PIN 确认，请配置一个键盘按键手势作为备用。"
        },
        "language": {
          "label": "语言",
          "auto": "自动",
          "description": "“自动”会在可用时跟随 RUBISE 面板语言，其次是 Home Assistant 语言，并以英语作为后备。"
        }
      },
      "pin": {
        "code": "代码",
        "enterCode": "输入代码",
        "enterCodeForAction": "输入代码以{{action}}"
      },
      "status": {
        "ready": "就绪",
        "readyToArm": "可以布防",
        "protected": "受保护",
        "stateUnavailable": "状态不可用",
        "alarmTriggered": "警报已触发",
        "triggeredBy": "由{{sensor}}触发",
        "entryDelay": "进入延迟 · {{time}}",
        "exitDelay": "离开延迟 · {{time}}",
        "lockedOutRemaining": "已锁定 · {{time}}",
        "activeSensors": "{{count}}个活动传感器",
        "lastSensor": "最后的传感器：{{sensor}}",
        "lastActivity": "最近活动：{{sensor}}",
        "activeSensors_one": "{{count}}个活动传感器"
      },
      "sections": {
        "activeSensors": "活动传感器",
        "recentActivity": "最近活动"
      },
      "sensors": {
        "more": "另有{{count}}项",
        "noneActive": "没有活动传感器",
        "noRecentActivity": "没有最近活动"
      },
      "more": {
        "showAll": "显示全部",
        "back": "返回",
        "close": "关闭",
        "recentActivityTitle": "最近活动",
        "activeSensorsTitle": "活动传感器",
        "count": "{{count}}项",
        "count_one": "{{count}}项"
      },
      "hiddenAction": {
        "ready": "操作已就绪",
        "confirm": "确认",
        "cancel": "取消",
        "sent": "操作已发送",
        "failed": "操作失败",
        "prompt": "请确认此操作或取消。"
      },
      "sensorStates": {
        "open": "打开",
        "closed": "已关闭",
        "detected": "已检测到",
        "clear": "正常",
        "active": "已激活",
        "inactive": "未激活",
        "wet": "潮湿",
        "dry": "干燥",
        "on": "开",
        "off": "关",
        "cleared": "已解除",
        "alarm": "警报",
        "triggered": "已触发",
        "motion": "有移动",
        "no_motion": "无移动",
        "normal": "正常",
        "idle": "空闲",
        "activity": "活动"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "自定义传感器"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "已接受",
        "armingHome": "在家布防中",
        "armingAway": "离家布防中",
        "armingNight": "夜间布防中",
        "armingVacation": "度假布防中",
        "armingCustom": "自定义布防中",
        "disarmed": "已撤防",
        "sending": "正在发送…",
        "confirming": "正在确认…",
        "triggering": "正在触发…",
        "codeRequired": "需要代码",
        "invalidCode": "代码无效",
        "lockedOut": "已锁定 - {{time}}",
        "commandNotAllowed": "命令不被允许",
        "cannotArmOpenSensors": "无法布防 - 传感器敞开",
        "alarmUnavailable": "警报不可用",
        "commandRejected": "命令被拒绝",
        "sosAcknowledged": "SOS 已确认",
        "sosCleared": "SOS 已解除"
      },
      "settings": {
        "title": "概览卡片",
        "description": "配置“概览”选项卡上显示的紧凑警报卡片。",
        "theme": {
          "label": "卡片主题",
          "description": "选择“概览”警报卡片使用的配色风格。",
          "options": {
            "merlot": "梅洛红",
            "rubise": "RUBISE",
            "blue": "蓝色",
            "noir": "黑夜",
            "red": "红色",
            "gold": "金色",
            "green": "绿色",
            "pink": "粉色",
            "auto": "自动"
          }
        },
        "matchThemeElements": {
          "label": "控件匹配主题",
          "description": "将所选主题颜色应用于操作按钮、键盘强调色、活动面板、边框和光晕。严重警报状态仍使用警告色。"
        },
        "themeGlow": {
          "label": "主题光晕",
          "description": "为卡片添加柔和的光晕和主题颜色的渲染。关闭则为朴素卡片。",
          "options": {
            "off": "关",
            "soft": "柔和",
            "full": "完整"
          }
        },
        "showHeaderIcon": {
          "label": "显示标题图标",
          "description": "在卡片标题旁显示 RUBISE 标志或你自己的图片。"
        },
        "activeSensorLimit": {
          "label": "显示的活动传感器数",
          "description": "设为 0 可隐藏“活动传感器”。监视器或墙面面板布局可使用更大的值。"
        },
        "recentActivityLimit": {
          "label": "显示的最近活动数",
          "description": "设为 0 可隐藏“最近活动”。"
        },
        "keypadMode": {
          "label": "键盘行为",
          "description": "“始终显示”适合墙面面板。",
          "options": {
            "auto": "需要时显示",
            "always": "始终显示键盘",
            "hidden": "隐藏键盘"
          }
        },
        "pinPromptArm": {
          "label": "布防时的 PIN 提示",
          "description": "控制卡片在布防前何时要求输入 PIN。后端 PIN 检查仍然适用。"
        },
        "pinPromptDisarm": {
          "label": "撤防时的 PIN 提示",
          "description": "控制卡片在撤防前何时要求输入 PIN。后端 PIN 检查仍然适用。"
        },
        "pinPrompt": {
          "options": {
            "system": "使用警报设置",
            "always": "始终先询问",
            "onReject": "仅在需要时询问"
          }
        },
        "fastFeedback": {
          "label": "快速视觉反馈",
          "description": "在等待 Home Assistant 确认警报状态期间，立即更新卡片。"
        },
        "showSensorSource": {
          "label": "显示传感器来源"
        },
        "showSensorDuration": {
          "label": "显示传感器持续时间"
        },
        "layout": {
          "label": "卡片布局",
          "description": "选择“概览”警报卡片显示多少信息。",
          "options": {
            "auto": "自动",
            "compact": "紧凑",
            "standard": "标准",
            "monitor": "监视器",
            "wallPanel": "墙面面板"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN 确认界面",
          "description": "在发送受保护的警报命令之前，显示专注的 PIN 确认界面。"
        },
        "pinTakeoverTimeout": {
          "label": "PIN 确认超时",
          "description": "确认界面保持打开多久后自动取消。"
        },
        "keypadButtonSize": {
          "label": "键盘按键大小",
          "description": "选择“概览”警报卡片使用的键盘按键大小。"
        },
        "keypadDensity": {
          "label": "键盘间距",
          "description": "选择键盘的间距紧密程度。"
        },
        "unavailableGrace": {
          "label": "不可用宽限时间",
          "description": "在 Home Assistant 重新连接期间，将最后已知的卡片状态保持可见这么多秒。设为 0 则立即显示不可用。"
        },
        "sos": {
          "title": "SOS／胁迫显示",
          "description": "控制智能警报卡片如何显示进行中的紧急事件。除非明确启用，否则静默胁迫保持隐藏。",
          "showSosIncidents": {
            "label": "显示 SOS 事件",
            "description": "在卡片上显示可见的 SOS 或响亮紧急报警事件。"
          },
          "showDuressIncidents": {
            "label": "显示胁迫事件",
            "description": "在此卡片上显示静默胁迫事件。共享或公开的仪表板请保持关闭。"
          },
          "showButton": {
            "label": "显示可见的 SOS 按钮",
            "description": "添加一个长按确认的 SOS 按钮。默认停用，以避免误触紧急操作。"
          },
          "holdSeconds": {
            "label": "SOS 按钮长按时间",
            "description": "可见的 SOS 按钮需要长按多久才会出现确认。"
          },
          "showAcknowledge": {
            "label": "显示确认操作",
            "description": "在后端策略允许时，允许卡片确认进行中的事件。"
          },
          "showClear": {
            "label": "显示解除操作",
            "description": "在后端策略允许时，允许卡片解除进行中的事件。"
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN 确认界面",
        "pinTakeoverTimeout": "PIN 确认超时",
        "keypadButtonSize": "键盘按键大小",
        "keypadDensity": "键盘间距",
        "advancedKeypad": "键盘选项",
        "keypadMode": "键盘行为",
        "activeSensorLimit": "显示的活动传感器数",
        "recentActivityLimit": "显示的最近活动数"
      },
      "keypad": {
        "size": {
          "auto": "自动",
          "small": "小",
          "medium": "中",
          "large": "大",
          "xl": "特大",
          "custom": "自定义"
        },
        "density": {
          "compact": "紧凑",
          "balanced": "均衡",
          "comfortable": "宽松"
        }
      },
      "takeover": {
        "title": "确认命令",
        "prompt": "请输入有效的 PIN 以确认{{action}}。",
        "cancel": "取消",
        "ok": "确定",
        "timeout": "{{seconds}}秒后取消",
        "accepted": "命令已接受",
        "cancelled": "PIN 输入已取消",
        "expired": "PIN 输入已超时",
        "invalidPin": "PIN 无效",
        "lockedOut": "已锁定",
        "commandRejected": "命令被拒绝"
      },
      "layouts": {
        "monitorLabel": "传感器监视器",
        "recentCount": "最近{{count}}项"
      },
      "pin": {
        "sosControlGeneric": "操作可用 - 请输入控制 PIN",
        "sosControlAcknowledge": "SOS 进行中 - 请输入 SOS 控制 PIN 以确认",
        "sosControlClear": "SOS 进行中 - 请输入 SOS 控制 PIN 以解除",
        "sosControlAcknowledgeThenClear": "SOS 进行中 - 请输入 SOS 控制 PIN 以确认。再次输入以解除。"
      },
      "unavailable": {
        "stateUnavailable": "状态不可用",
        "reconnecting": "正在重新连接…",
        "lastKnown": "最后已知",
        "reconnectingLastKnown": "正在重新连接…显示的是最后已知状态。",
        "commandNotSent": "无法发送命令。Home Assistant 正在重新连接。"
      },
      "sos": {
        "title": "SOS 事件进行中",
        "duressTitle": "紧急事件进行中",
        "active": "进行中",
        "acknowledged": "已确认",
        "activeFor": "已持续{{time}}",
        "source": "来源：{{source}}",
        "acknowledge": "确认",
        "acknowledgeWithPin": "使用 PIN 确认",
        "clear": "解除",
        "clearWithPin": "使用 PIN 解除",
        "acknowledgeCommand": "确认 SOS 事件",
        "clearCommand": "解除 SOS 事件",
        "noActiveIncident": "没有进行中的 SOS 事件",
        "button": "SOS",
        "buttonAria": "长按以启动 SOS 紧急求助",
        "buttonHold": "长按{{seconds}}秒",
        "behaviors": {
          "silent_duress": "静默胁迫",
          "silent_disarm": "静默胁迫",
          "loud_panic": "响亮紧急报警",
          "incident_only": "仅记录事件",
          "trigger_alarm": "触发警报",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "仍然敞开",
        "consequenceBypass": "如果布防时它们仍然敞开，将被旁路，直到关闭。",
        "consequenceViolation": "如果布防时它们仍然敞开，将会触发警报。",
        "armAnyway": "仍然布防",
        "cancel": "取消",
        "cancelled": "布防已取消。",
        "armingWithOpen": "布防中。仍然敞开：{{sensors}}",
        "bypassed": "已旁路，直到关闭：{{sensors}}",
        "verificationFailed": "无法验证门窗状态。",
        "unavailableSensor": "{{name}}（不可用）"
      }
    },
    "alarmCard": {
      "title": "警报卡片",
      "description": "注册 RUBISE 卡片资源，复制仪表板模板，并管理最简配置卡片的后备默认值。",
      "sections": {
        "appearance": {
          "title": "后备卡片外观",
          "description": "控制 RUBISE 自定义警报卡片在仪表板上的显示方式。"
        },
        "content": {
          "title": "后备仪表板内容",
          "description": "选择卡片中显示多少传感器信息。"
        },
        "keypad": {
          "title": "后备键盘和 PIN",
          "description": "配置卡片如何请求并显示 PIN 输入。"
        },
        "setup": {
          "title": "智能卡片设置",
          "description": "注册自定义卡片资源，并查看手动设置指南。"
        },
        "manual": {
          "title": "手动设置",
          "description": "如果你更想自己设置卡片，请复制资源 URL 或卡片 YAML。"
        }
      },
      "setupGuidance": {
        "title": "设置指南",
        "description": "注册资源，重启或重新加载 Home Assistant，然后在仪表板卡片编辑器中添加并配置每张 RUBISE 卡片。",
        "perCard": "每张仪表板卡片都可以有自己的布局、大小、主题、键盘行为和传感器显示。",
        "globalFallback": "全局设置仅作后备默认值。单张卡片的设置优先。"
      },
      "templates": {
        "title": "卡片模板",
        "description": "复制适用于不同仪表板类型的 YAML 起始配置。",
        "standard": "标准仪表板卡片",
        "mobile": "移动端紧凑卡片",
        "wall": "平板电脑／墙面面板卡片",
        "monitor": "传感器监视卡片",
        "compatibility": "兼容卡片",
        "copy": "复制 YAML",
        "copied": "已复制"
      },
      "everyday": {
        "description": "适用于每张 RUBISE 卡片的默认值。卡片可以在其仪表板编辑器中覆盖这些值。"
      },
      "globalFallback": {
        "title": "全局后备默认值",
        "description": "仅在单张 RUBISE 卡片未定义自己的设置时使用。如需按设备设置布局，请在仪表板编辑器中配置每张卡片。",
        "advanced": "高级后备默认值"
      },
      "smartSetup": {
        "title": "智能 RUBISE Home Alarm 卡片",
        "description": "注册 RUBISE 自定义卡片资源，然后重启或重新加载 Home Assistant，再将卡片添加到仪表板。",
        "resource": {
          "title": "卡片资源",
          "register": "注册智能卡片资源",
          "check": "检查资源",
          "installed": "已安装",
          "missing": "缺失",
          "reloadRequired": "已注册",
          "manualRequired": "需要手动设置",
          "unknown": "未知",
          "registered": "已注册",
          "refreshNotice": "资源已注册。请重启或重新加载 Home Assistant，再在仪表板编辑器中添加 RUBISE 卡片。",
          "reloadNotice": "请重启或重新加载 Home Assistant，再在仪表板编辑器中添加 RUBISE 卡片。",
          "refreshHelp": "如果卡片选择器中没有出现该卡片，请重启或重新加载 Home Assistant，然后重新打开仪表板编辑器。",
          "refreshButton": "重新加载 Home Assistant",
          "refreshConfirm": "现在重新加载 Home Assistant？未保存的仪表板编辑可能会丢失。"
        },
        "suggestions": {
          "title": "设置建议",
          "expert": {
            "title": "专家",
            "description": "注册卡片资源，然后手动将卡片添加到任意仪表板。"
          },
          "recommended": {
            "title": "推荐",
            "description": "将 RUBISE 智能卡片用作主要警报卡片。注册资源后，手动将其添加到“概览”。如果只想显示一张卡片，你可以自行移除或隐藏默认的 Home Assistant 警报卡片。"
          },
          "compatibility": {
            "title": "兼容",
            "description": "同时使用两张卡片。保持默认的 Home Assistant 警报卡片可见，并在其旁边添加 RUBISE 智能卡片。"
          }
        },
        "manual": {
          "title": "手动设置卡片",
          "subtitle": "用于高级／手动设置的资源 URL 和示例 YAML。",
          "resourceUrl": "资源 URL",
          "resourceType": "资源类型",
          "module": "JavaScript 模块",
          "cardYaml": "卡片 YAML",
          "copyResource": "复制资源 URL",
          "copyYaml": "复制卡片 YAML",
          "copied": "已复制"
        }
      },
      "header": {
        "title": "警报卡片",
        "description": "注册 RUBISE 卡片资源，重启或重新加载 Home Assistant，然后在仪表板卡片编辑器中添加并配置每张 RUBISE 卡片。",
        "guidance": "每张仪表板卡片都可以有自己的布局、大小、主题、键盘行为和传感器显示。单张卡片的设置优先。"
      }
    },
    "severity": {
      "info": "信息",
      "warning": "警告",
      "critical": "严重",
      "emergency": "紧急"
    },
    "sos": {
      "title": "SOS／胁迫",
      "description": "配置静默胁迫、紧急按钮操作、仅限紧急情况的来源、事件通知以及外部 SOS 自动化事件。",
      "status": {
        "disabled": "已停用",
        "ready": "就绪",
        "active": "进行中的事件",
        "acknowledged": "已确认"
      },
      "profiles": {
        "duress": "胁迫",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "静默胁迫",
        "loudPanic": "响亮紧急报警",
        "incidentOnly": "仅记录事件",
        "triggerAlarm": "触发警报",
        "silentDuressDescription": "让常规警报界面保持平静，同时创建隐藏的紧急事件并通知受信任的目标。",
        "loudPanicDescription": "创建可见的紧急事件并发送紧急通知。可与警笛或紧急操作搭配使用。",
        "incidentOnlyDescription": "创建并通知 SOS／胁迫事件，不更改警报状态。",
        "triggerAlarmDescription": "创建 SOS／胁迫事件，并通过常规警报管道触发警报。",
        "silent_duress": {
          "label": "静默胁迫",
          "description": "让常规警报界面保持平静，同时创建隐藏的紧急事件并通知受信任的目标。"
        },
        "loud_panic": {
          "label": "响亮紧急报警",
          "description": "创建可见的紧急事件并发送紧急通知。可与警笛或紧急操作搭配使用。"
        },
        "incident_only": {
          "label": "仅记录事件",
          "description": "创建并通知 SOS／胁迫事件，不更改警报状态。"
        },
        "trigger_alarm": {
          "label": "触发警报",
          "description": "创建 SOS／胁迫事件，并通过常规警报管道触发警报。"
        }
      },
      "behavior": {
        "title": "行为",
        "guideTitle": "行为指南"
      },
      "fields": {
        "clearAtPanelHelp": "无论此设置如何，胁迫或 SOS PIN 都会启动一个事件，而在物理面板上输入普通 PIN 则会结束它。",
        "enabled": "启用 SOS／胁迫",
        "enabledHelp": "允许紧急 PIN、已配置的来源、卡片手势和硬件面板创建 SOS／胁迫事件。",
        "defaultDuressBehavior": "默认胁迫行为",
        "defaultDuressBehaviorHelp": "静默胁迫在通知受信任目标的同时，让常规警报界面保持平静。",
        "defaultSosBehavior": "默认 SOS 行为",
        "defaultSosBehaviorHelp": "响亮紧急报警用于明确的紧急信号，并可配置为触发警报。",
        "blockAudibleDuringDuress": "胁迫期间让自动化保持安静",
        "blockAudibleDuringDuressHelp": "胁迫事件进行期间，自动化会跳过会发出声音的步骤，例如警笛、扬声器和语音消息。灯光、webhook 和通知仍会运行。如果关闭此项，自动化可能会鸣响警笛，暴露有人求助的事实。",
        "unknownSoundTitle": "RUBISE 无法判断这些步骤是否会发出声音",
        "unknownSoundBody": "这些自动化步骤在胁迫期间仍会继续运行。如果其中某一步驱动警笛或扬声器，可能会暴露有人求助的事实。请逐一检查，并移除任何会发出声音的步骤。",
        "unknownSoundMore": "另有{{count}}个。",
        "includeDuressDetailsInEvents": "在事件中包含胁迫详情",
        "includeDuressDetailsInEventsHelp": "默认关闭，因此 Home Assistant 事件、MQTT 和 ESPHome 节点会把胁迫事件显示为普通的静默 SOS。仅在私有监控时开启：任何订阅了 Home Assistant 事件或 MQTT 的对象，之后都能看出使用过胁迫。即使开启此项，胁迫事件也绝不会运行“SOS 已解除”响应。"
      },
      "incident": {
        "title": "当前事件状态",
        "none": "没有进行中的 SOS 事件。",
        "activeTitle": "紧急事件进行中",
        "acknowledgedTitle": "紧急事件已确认",
        "started": "开始于{{time}}",
        "source": "来源：{{source}}",
        "clearHelp": "解除会停止重复通知，并记录是谁解决了紧急情况。",
        "acknowledgedBy": "由{{actor}}于{{time}}确认",
        "acknowledgeHelp": "确认只表示管理员已看到该事件。在被解除之前，事件仍保持进行中。",
        "acknowledgeDialogHelp": "请输入管理员 PIN 或已启用的 SOS 事件控制 PIN 以确认此事件。",
        "acknowledgeAdminPinHelp": "请输入管理员 PIN，或允许确认事件的有效 SOS 事件控制 PIN。",
        "clearAdminPinHelp": "请输入管理员 PIN，或允许解除事件的有效 SOS 事件控制 PIN。"
      },
      "pins": {
        "title": "PIN 设置",
        "duressTitle": "胁迫 PIN",
        "duressDescription": "当有人被迫撤防警报时使用。系统看起来可以正常撤防，同时静默通知受信任的联系人，并记录一个胁迫事件。",
        "sosTitle": "SOS PIN",
        "sosDescription": "用于明确的紧急求助启动。根据所选行为，它可以产生响亮紧急报警、触发警报，或创建仅记录事件的紧急情况。",
        "defaultWarning": "默认的紧急 PIN 很容易被猜到。在依赖 SOS／胁迫模式之前，请更改胁迫 PIN、SOS PIN 和 SOS 事件控制 PIN，或勾选“我了解”以允许在测试时使用默认 PIN。",
        "newDuressPin": "新的胁迫 PIN",
        "newSosPin": "新的 SOS PIN",
        "duressDefaultPin": "默认胁迫 PIN：{{pin}}",
        "sosDefaultPin": "默认 SOS PIN：{{pin}}",
        "defaultPinHelp": "依赖紧急模式之前，请更改此 PIN。启用前，必须更改默认的紧急 PIN，或明确确认使用。",
        "confirmDefaultPin": "我了解并允许使用默认的紧急 PIN",
        "incidentControlSection": "事件控制",
        "incidentControlTitle": "SOS 事件控制 PIN",
        "incidentControlDescription": "可选的 PIN，用于在常规警报键盘上确认或解除进行中的 SOS／胁迫事件。此 PIN 不会触发 SOS。它仅在 SOS／胁迫事件进行期间有效。",
        "incidentControlDefaultPin": "默认 SOS 事件控制 PIN：{{pin}}",
        "incidentControlMode": "输入此 PIN 时",
        "incidentControlModeHelp": "选择在 SOS／胁迫事件进行期间此 PIN 的作用。",
        "incidentControlModeHelpAcknowledgeThenClear": "第一次有效输入会确认进行中的事件并暂停提醒。第二次有效输入会将其解除。",
        "incidentControlModes": {
          "disabled": "不执行任何操作／已停用",
          "acknowledge": "确认事件",
          "clear": "解除事件",
          "acknowledgeThenClear": "先确认，第二次输入时解除"
        },
        "newIncidentControlPin": "新的 SOS 事件控制 PIN",
        "adminPinDialogHelp": "请输入现有的管理员 PIN，以授权此次紧急 PIN 更改。",
        "defaultPinChanged": "默认 PIN 已更改。",
        "offWarning": "SOS／胁迫已关闭，因此这些 PIN 目前不起作用。"
      },
      "notifications": {
        "title": "通知和升级",
        "severity": "严重程度",
        "severityHelp": "控制现有通知引擎如何送达 SOS／胁迫通知，包括每台设备的声音、振动和音量覆盖规则。",
        "repeatUntil": "重复通知",
        "repeatUntilHelp": "控制紧急提醒何时停止。",
        "repeatInterval": "重复间隔（秒）",
        "repeatIntervalHelp": "最少 30 秒。默认为 300 秒。",
        "groupsHelp": "接收 SOS／胁迫事件的通知分组。",
        "devicesHelp": "接收 SOS／胁迫事件的直接通知设备。",
        "volumeOverrideTitle": "音量覆盖",
        "volumeOverrideHint": "音量覆盖在“通知”>“设备”中按设备控制。",
        "openDevices": "打开通知设备",
        "peopleLabel": "通知对象",
        "peopleHelp": "每个人都会在分配给他们的所有手机上收到通知。同时安装两个应用的手机只会收到一次通知，通过 RUBISE 应用送达。",
        "personNoPhone": "尚未分配手机。请在“用户”部分分配。",
        "noPeople": "尚无已启用的用户。请在“用户”部分添加人员。",
        "moreTargets": "其他目标",
        "moreTargetsCount": "其他目标（已选：{{count}}）",
        "moreTargetsHelp": "适用于不基于人员的安装的通知组和单个手机。",
        "volumeOverrideCompanionHint": "仅适用于使用 Companion 应用的手机，需在“通知 > 设备”中逐个设备设置。使用 RUBISE 应用的手机采用应用内设置的警报声音。"
      },
      "repeat": {
        "never": "不重复",
        "acknowledged": "直到被确认",
        "cleared": "直到被解除"
      },
      "sources": {
        "title": "紧急来源",
        "description": "专用传感器和硬件输入可以创建 SOS／胁迫事件，而不会成为常规的警报控制。",
        "addTitle": "添加紧急来源",
        "editTitle": "编辑紧急来源",
        "profile": "配置文件",
        "behavior": "行为",
        "participation": "警报参与",
        "emergencyOnly": "仅限紧急情况的来源",
        "alsoAlarmSensor": "同时是警报传感器",
        "emergencyOnlyHelp": "仅限紧急情况的来源会被移到隐藏的非触发 SOS 区域。仅当同一输入也应参与常规警报模式时，才使用“同时是警报传感器”。"
      },
      "actions": {
        "acknowledge": "确认",
        "clearIncident": "解除事件",
        "setDuressPin": "设置胁迫 PIN",
        "setSosPin": "设置 SOS PIN",
        "addSource": "添加来源",
        "testDuress": "测试胁迫事件",
        "testSos": "测试 SOS 事件",
        "setIncidentControlPin": "设置 SOS 控制 PIN"
      },
      "recent": {
        "title": "近期事件",
        "empty": "没有可显示的近期事件。",
        "description": "为便于快速查看，此处显示近期的 SOS／胁迫活动。即使清空此列表，审计记录也会保留。",
        "displayWindow": "近期事件显示时限",
        "displayWindowHelp": "控制已解除的事件在此列表中保留可见多长时间。它不会删除审计记录。",
        "displayWindow7": "7 天",
        "displayWindow14": "14 天",
        "displayWindow30": "30 天",
        "displayWindowAll": "全部",
        "clear": "清除近期事件",
        "clearConfirmTitle": "清除近期事件？",
        "clearConfirmBody": "这只会从 SOS／胁迫近期列表中隐藏已解除的事件。审计记录和警报历史会保留。",
        "emptyAfterClear": "已解除的事件仍保留在审计历史中。"
      },
      "audit": {
        "sos_triggered": "事件已创建",
        "sos_cleared": "事件已解除",
        "sos_acknowledged": "事件已确认",
        "sos_pin_changed": "SOS PIN 已更改",
        "duress_pin_changed": "胁迫 PIN 已更改",
        "sos_clear_policy_changed": "解除策略已更改",
        "ack_clear_pin_changed": "SOS 事件控制 PIN 已更改",
        "sos_acknowledged_by_incident_control_pin": "已使用 SOS 事件控制 PIN 确认事件",
        "sos_cleared_by_incident_control_pin": "已使用 SOS 事件控制 PIN 解除事件",
        "sos_incident_control_pin_rejected": "SOS 事件控制 PIN 被拒绝",
        "sos_notification_action_rejected": "SOS 通知操作被拒绝",
        "sos_audible_action_blocked": "胁迫期间自动化步骤已保持安静"
      },
      "errors": {
        "pinMin6": "紧急 PIN 至少需要 6 位数字",
        "pickSource": "请先选择一个受管紧急来源",
        "confirmDefaultDuressPin": "启用胁迫 PIN 之前，请更改胁迫 PIN 或勾选“我了解”。",
        "confirmDefaultSosPin": "启用 SOS PIN 之前，请更改 SOS PIN 或勾选“我了解”。",
        "confirmDefaultIncidentControlPin": "启用 SOS 事件控制 PIN 之前，请更改它或勾选“我了解”。"
      },
      "haEvents": {
        "title": "Home Assistant 事件",
        "description": "SOS／胁迫事件也会发出 Home Assistant 事件，以便高级用户在 RUBISE Home Alarm 之外构建自动化。",
        "expand": "显示事件名称"
      },
      "incidents": {
        "duressCreated": "已创建胁迫事件",
        "sosCreated": "已创建 SOS 事件",
        "cleared": "SOS 事件已解除",
        "acknowledged": "SOS 事件已确认",
        "event": "SOS／胁迫事件",
        "testIncident": "测试事件",
        "sourceLine": "来源：{{source}}",
        "actorLine": "来源：{{source}} · 操作者：{{actor}}",
        "statusCreated": "进行中",
        "statusAcknowledged": "已确认",
        "statusCleared": "已解除",
        "acknowledgeAdminPinHelp": "请输入管理员 PIN，或允许确认事件的有效 SOS 事件控制 PIN。",
        "clearAdminPinHelp": "请输入管理员 PIN，或允许解除事件的有效 SOS 事件控制 PIN。",
        "statusHeldBack": "已保持安静"
      },
      "readiness": {
        "title": "紧急就绪状态",
        "description": "在真实紧急情况下依赖 SOS／胁迫之前，请使用此清单。它仅供参考；后端仍会强制执行所有安全规则。",
        "readyBadge": "就绪",
        "summaryReady": "核心 SOS／胁迫设置看起来已就绪。",
        "summaryWarnings": "有{{count}}项可能需要在依赖之前审核。",
        "privacyTitle": "静默胁迫隐私",
        "privacyDesc": "静默胁迫让常规警报界面保持平静。出于安全和审计审核的需要，管理员／配置界面仍可显示事件。",
        "systemEnabledTitle": "SOS／胁迫已启用",
        "systemEnabledDesc": "紧急 PIN、来源、手势和面板意图都可以创建事件。",
        "systemDisabledTitle": "SOS／胁迫已停用",
        "systemDisabledDesc": "在启用此功能之前，紧急信号不会创建 SOS／胁迫事件。",
        "duressReadyTitle": "胁迫 PIN 已就绪",
        "duressReadyDesc": "胁迫 PIN 已启用，并且没有使用默认的紧急 PIN。",
        "duressDefaultTitle": "胁迫 PIN 仍为默认值",
        "duressDefaultDesc": "在正式使用前启用之前，请更改胁迫 PIN，或明确确认使用默认值。",
        "duressDisabledTitle": "胁迫 PIN 已停用",
        "duressDisabledDesc": "通过 PIN 的被迫撤防胁迫功能已关闭。如已启用，仍可使用其他紧急来源。",
        "sosReadyTitle": "SOS PIN 已就绪",
        "sosReadyDesc": "SOS PIN 已启用，并且没有使用默认的紧急 PIN。",
        "sosDefaultTitle": "SOS PIN 仍为默认值",
        "sosDefaultDesc": "在正式使用前启用之前，请更改 SOS PIN，或明确确认使用默认值。",
        "sosDisabledTitle": "SOS PIN 已停用",
        "sosDisabledDesc": "通过 SOS PIN 的明确紧急启动已关闭。如已启用，仍可使用其他紧急来源。",
        "notificationsReadyTitle": "通知可用",
        "notificationsReadyDesc": "SOS／胁迫可使用现有的通知引擎和设备送达规则。",
        "notificationsDisabledTitle": "通知已停用",
        "notificationsDisabledDesc": "仍可记录紧急事件，但通知可能无法送达任何人。",
        "targetsReadyTitle": "已选择通知目标",
        "targetsReadyDesc": "已配置的分组或设备将接收 SOS／胁迫通知。",
        "targetsMissingTitle": "未选择 SOS／胁迫目标",
        "targetsMissingDesc": "请至少选择一个通知分组或设备，以便提醒受信任的联系人。",
        "testReadyTitle": "最近已发送测试",
        "testReadyDesc": "审计日志中存在一次配置面板的 SOS／胁迫测试。",
        "testMissingTitle": "未发现最近的测试",
        "testMissingDesc": "配置目标和设备送达行为之后，请发送一次测试事件。",
        "repeatReadyTitle": "重复提醒已启用",
        "repeatReadyDesc": "进行中的事件会重复，直到达到配置的停止条件。",
        "repeatOffTitle": "重复提醒已关闭",
        "repeatOffDesc": "除非发生其他事件操作，否则紧急通知只发送一次。",
        "clearProtectedTitle": "解除需要管理员 PIN",
        "clearProtectedDesc": "解除进行中的事件需要管理员确认。",
        "clearUnprotectedTitle": "解除不需要管理员 PIN",
        "clearUnprotectedDesc": "无需输入管理员 PIN，即可从此面板解除事件。",
        "sourcesReadyTitle": "已配置紧急来源",
        "sourcesReadyDesc": "至少有一个专用传感器或硬件来源可以创建事件。",
        "sourcesMissingTitle": "未配置紧急来源",
        "sourcesMissingDesc": "如果你只使用紧急 PIN 或卡片手势，这是没问题的。",
        "warningBadgeOne": "1 项",
        "warningBadgeMany": "{{count}}项",
        "summaryWarningOne": "有 1 项可能需要在依赖之前审核。",
        "warningBadgeMany_one": "{{count}}项",
        "summaryWarnings_one": "有{{count}}项可能需要在依赖之前审核。"
      },
      "testing": {
        "title": "测试和送达预览",
        "summary": "预览谁将收到通知，并发送有意的测试事件。",
        "description": "依赖 SOS／胁迫之前请使用此功能。测试会创建审计条目，但会被标记为配置面板测试。",
        "severity": "严重程度",
        "targets": "将通知",
        "repeat": "重复策略",
        "lastTest": "上次测试",
        "noLastTest": "尚未发送测试事件",
        "lastTestBadge": "已测试",
        "noTestBadge": "未测试",
        "noTargets": "未选择目标",
        "moreTargets": "另有{{count}}个",
        "deliveryTitle": "设备送达行为",
        "deliveryDesc": "SOS／胁迫使用现有的通知引擎，包括每台设备的声音、振动、语言和音量覆盖设置。",
        "confirm": "这会向所有接收 SOS／胁迫事件的人发送真实通知，并创建一个测试事件。完成后请将其解除。",
        "send": "发送测试"
      },
      "escalation": {
        "summary": "SOS／胁迫的升级在“通知”中配置。只有当事件在升级延迟之后仍在进行时，才会运行。",
        "openSettings": "打开升级设置"
      },
      "acknowledgement": {
        "title": "确认行为",
        "description": "确认表示已看到该事件。它本身不会解除紧急情况。",
        "stopReminders": "确认后停止重复提醒",
        "stopRemindersHelp": "默认开启。事件仍保持进行中，但确认后提醒通知会停止。",
        "stopEscalation": "确认后停止升级",
        "stopEscalationHelp": "默认关闭。除非你的流程认为确认已足以停止升级，否则请保持升级处于活动状态。",
        "sendConfirmation": "发送确认回执",
        "sendConfirmationHelp": "当启用可操作的确认时，向确认该事件的设备回传结果确认。",
        "requirePin": "确认时需要 PIN",
        "requirePinHelp": "启用后，从此面板确认需要管理员 PIN 或已启用的 SOS 事件控制 PIN。"
      },
      "recipients": {
        "title": "谁会收到通知",
        "noOneElse": "没有其他人会收到通知。请添加另一部手机或另一个人。",
        "noOneElseHelp": "你仍然可以保存。单人家庭可以依靠警笛或自动化。",
        "affected": "影响：{{ways}}",
        "checking": "正在检查谁会收到通知…",
        "unavailable": "无法检查谁会收到通知。",
        "unavailableHelp": "这并不能确认有人会收到通知。",
        "nobodyElse": "没有其他人",
        "viaEscalation": "{{name}}（稍后，如果未解除）",
        "noWays": "尚未开启任何启动 SOS 的方式。",
        "phoneWay": "{{name}}上的 SOS 按钮",
        "pill": "检查谁会收到通知",
        "personNoPhone": "{{name}} 没有可接收警报通知的手机。",
        "personDisabled": "{{name}} 已被禁用或已不存在。"
      },
      "guide": {
        "howItEnds": "要结束事件，请在墙面面板或键盘上输入普通 PIN，即使警报已显示为撤防。",
        "open": "设置向导",
        "stepOf": "第{{step}}步，共{{total}}步：{{title}}",
        "stepStart": "如何启动",
        "stepAction": "执行什么",
        "stepWho": "谁会收到通知",
        "stepTest": "安全测试",
        "testHelp": "这会向这些手机发送一条测试通知。不会有警笛、不会触发警报，也不会产生事件。",
        "testSend": "发送测试",
        "checkReceipts": "检查回执",
        "sent": "已发送",
        "received": "已收到",
        "unknown": "未确认",
        "failed": "未收到",
        "cooldown": "请等待几秒钟，然后重试。",
        "testFailed": "无法发送测试。"
      }
    },
    "setupWizard": {
      "title": "警报设置向导",
      "description": "配置用户、区域、模式、通知目标、RUBISE 应用手机、SOS、设备／摄像头和传感器地图——完整的选项卡仅需一次点击即可打开。",
      "loading": "正在加载设置状态…",
      "exit": "关闭",
      "back": "返回",
      "next": "下一步",
      "skip": "暂时跳过",
      "finish": "完成设置审核",
      "notCompleted": "设置向导尚未完成。",
      "lastCompleted": "上次完成：{{time}}",
      "stepProgress": "第{{current}}步，共{{total}}步",
      "testResult": "{{status}}，时间：{{time}}",
      "overviewPrompt": {
        "title": "完成警报设置向导",
        "description": "一个简短的向导会检查用户、区域、布防模式、通知、RUBISE 应用手机、SOS／胁迫、历史、设备／摄像头，以及传感器的添加方式。",
        "start": "开始设置向导",
        "dismiss": "忽略"
      },
      "status": {
        "ready": "就绪",
        "warning": "需要审核",
        "missing": "缺失",
        "optional": "可选",
        "skipped": "已跳过"
      },
      "overall": {
        "ready": {
          "title": "设置看起来已就绪",
          "description": "必需的警报设置检查已通过。可选项之后仍可继续完善。"
        },
        "warning": {
          "title": "设置可用，但有待审核的项目",
          "description": "没有缺失的必需设置项，但在依赖系统之前，应测试或审核一个或多个部分。"
        },
        "missing": {
          "title": "设置仍缺少必需项",
          "description": "在依赖 RUBISE Home Alarm 提供保护之前，请先完成缺失的项目。"
        }
      },
      "steps": {
        "users": {
          "short": "用户",
          "title": "用户和 PIN",
          "description": "确保至少有一名已启用的管理员可以管理和恢复警报。",
          "helper": "创建一名带有 PIN 或受支持凭据的管理员用户。PIN 值通过与“用户”选项卡相同的安全用户 API 写入。"
        },
        "zones": {
          "short": "区域",
          "title": "警报区域",
          "description": "创建传感器所属的常规警报区域。",
          "helper": "请将区域用于真实的警报覆盖。仅提醒和仅 SOS 的区域与常规警报触发保持分离。"
        },
        "sensors": {
          "short": "传感器",
          "title": "传感器",
          "description": "查看受管传感器，并将已启用的传感器分配到常规警报区域。",
          "helper": "传感器在完整的“传感器”选项卡中配置，这样配对、绑定和审核队列都保持可见。"
        },
        "modes": {
          "short": "模式",
          "title": "布防模式",
          "description": "确认在家布防或离家布防至少保护一个常规区域。",
          "helper": "查看每种布防模式包含哪些区域。向导只检查就绪状态，不会让警报布防。"
        },
        "notifications": {
          "short": "目标",
          "title": "通知目标",
          "description": "至少配置一个已启用的通知设备或分组（Home Assistant notify 服务、HTML5 或其他目标）。",
          "helper": "此步骤用于通用 notify 服务和分组。RUBISE 应用手机在下一步的“设备”下设置。"
        },
        "notification_test": {
          "short": "测试通知",
          "title": "通知送达测试",
          "description": "发送一条安全的设置测试通知，以确认送达正常。",
          "helper": "这只会发送一条测试消息。它不会触发警报、SOS／胁迫、传感器提醒或配方。"
        },
        "history_card": {
          "short": "历史／卡片",
          "title": "历史和智能警报卡片",
          "description": "确认你有清晰的日常控制界面，以及查看历史的途径。",
          "helper": "“概览”是健康状况仪表板。智能警报卡片是控制界面，“历史”是详细的事件日志。"
        },
        "review": {
          "short": "审核",
          "title": "就绪审核",
          "description": "查看设置摘要并完成向导。",
          "helper": "完成向导会为界面存储一份就绪快照。它不会更改警报状态或行为。"
        },
        "welcome": {
          "short": "欢迎",
          "title": "欢迎",
          "description": "从基本设置开始，高级配置仅需一次点击即可打开。",
          "helper": "首次运行请使用此向导进行设置。需要详细调整时，请随时打开完整的选项卡。"
        },
        "sos": {
          "short": "SOS",
          "title": "SOS／胁迫",
          "description": "查看紧急 PIN、静默胁迫、紧急按钮行为和通知目标。",
          "helper": "SOS／胁迫是可选的，但在任何人依赖紧急行为之前，应当审慎设定。"
        },
        "mobile": {
          "short": "手机",
          "title": "RUBISE 应用／手机",
          "description": "注册 Companion 手机，使其成为通知目标，并可在之后解锁安全的手机操作。",
          "helper": "手机在“设备”→“通知设备”下注册。此步骤不会配置云端 App Check。"
        },
        "devices": {
          "short": "设备",
          "title": "设备和摄像头",
          "description": "使用“设备”中心管理手机、摄像头、警报操作、事件源和生命周期工具。",
          "helper": "在此录入的摄像头会创建受管的摄像头传感器，你之后可在“传感器”或“区域”中分配它们。"
        },
        "sensors_guide": {
          "short": "传感器地图",
          "title": "传感器如何进入 RUBISE",
          "description": "传感器位于“传感器”选项卡中。RF Bridge、MQTT 管理器、ESPHome 管理器和摄像头各自以不同方式为该注册表提供传感器。",
          "helper": "此步骤用于说明地图。它不会配对硬件，也不会编辑传感器记录。"
        }
      },
      "actions": {
        "openUsers": "打开用户",
        "openZones": "打开区域",
        "openSensors": "打开传感器",
        "openRfBridge": "打开 RF Bridge",
        "openModes": "打开模式",
        "openNotifications": "打开通知",
        "sendTestNotification": "发送测试通知",
        "openRecipes": "打开配方",
        "openAlarmCard": "打开警报卡片",
        "openHistory": "打开历史",
        "openOverview": "打开概览",
        "openDevices": "打开设备",
        "saveUser": "保存用户",
        "updateUser": "更新用户",
        "saveZone": "保存区域",
        "saveMode": "保存模式",
        "saveNotifyTarget": "保存目标",
        "saveNotificationGroup": "保存分组",
        "saveHistoryCard": "保存历史和卡片设置",
        "openSos": "打开 SOS／胁迫",
        "saveSos": "保存 SOS／胁迫基本设置",
        "openTab": "打开选项卡",
        "markReviewed": "标记为已审核",
        "openMqttManager": "打开 MQTT 管理器",
        "openEsphomeManager": "打开 ESPHome 管理器",
        "openMobileDevices": "打开设备（手机）",
        "openCameras": "打开摄像头",
        "openAlarmActions": "打开警报操作"
      },
      "fields": {
        "testTarget": "测试目标",
        "severity": "测试严重程度",
        "userToEdit": "要编辑的用户",
        "createNewUser": "创建新用户",
        "userName": "用户名",
        "role": "角色",
        "userEnabled": "用户已启用",
        "pin": "PIN",
        "confirmPin": "确认 PIN",
        "adminPin": "管理员 PIN",
        "zoneToEdit": "要编辑的区域",
        "createNewZone": "创建新区域",
        "zoneName": "区域名称",
        "zoneSensors": "此区域中的传感器",
        "sensorToEdit": "要编辑的传感器",
        "createNewSensor": "创建新传感器",
        "sensorSource": "传感器来源",
        "sensorId": "传感器 ID",
        "sensorIdHelper": "请使用稳定的小写 ID，例如 entry_door。",
        "sensorName": "传感器名称",
        "sensorType": "传感器类型",
        "zone": "区域",
        "noZone": "暂无区域",
        "recommendedHaSensor": "推荐的 Home Assistant 传感器",
        "chooseHaSensor": "选择 Home Assistant 传感器",
        "entityId": "实体 ID",
        "mqttTopic": "MQTT 主题",
        "mqttTopicHelper": "请使用发布此传感器状态的单传感器主题。",
        "sensorEnabled": "传感器已启用",
        "armMode": "布防模式",
        "modeLabel": "模式标签",
        "triggerType": "触发类型",
        "exitDelay": "离开延迟",
        "entryDelay": "进入延迟",
        "modeEnabled": "模式已启用",
        "activeZones": "活动区域",
        "notificationsEnabled": "通知已启用",
        "notifyService": "通知服务",
        "notifyServiceHelper": "示例：notify.mobile_app_pixel_9",
        "notifyName": "目标名称",
        "notificationLanguage": "通知语言",
        "targetEnabled": "目标已启用",
        "groupName": "分组名称",
        "actionType": "操作类型",
        "actionName": "操作目标名称",
        "actionEntityId": "操作实体 ID",
        "eventType": "事件类型",
        "eventDataJson": "事件数据 JSON",
        "actionTarget": "操作目标",
        "testAction": "测试操作",
        "historyPanel": "启用历史面板",
        "cardResourceUrl": "智能警报卡片资源 URL",
        "sosEnabled": "启用 SOS／胁迫",
        "defaultDuressBehavior": "默认胁迫行为",
        "defaultSosBehavior": "默认 SOS 行为"
      },
      "empty": {
        "noNotificationTargets": "没有已启用的通知目标",
        "noneYet": "暂无",
        "noSensors": "暂无受管传感器",
        "noZones": "暂无常规区域",
        "noActionTargets": "暂无操作目标"
      },
      "errors": {
        "loadFailed": "加载设置向导状态失败。",
        "saveFailed": "保存设置向导进度失败。",
        "testFailed": "发送设置测试失败。",
        "nameRequired": "名称为必填项。",
        "pinRequired": "PIN 为必填项。",
        "pinMismatch": "两次 PIN 不一致。",
        "adminPinRequired": "管理员 PIN 为必填项。",
        "userRequired": "请先选择一个用户。",
        "zoneNameRequired": "区域名称为必填项。",
        "sensorIdRequired": "传感器 ID 为必填项。",
        "sensorIdFormat": "传感器 ID 可以使用字母、数字、下划线和连字符。",
        "sensorNameRequired": "传感器名称为必填项。",
        "entityRequired": "实体 ID 为必填项。",
        "topicRequired": "MQTT 主题为必填项。",
        "notifyServiceRequired": "notify 服务为必填项。",
        "groupNameRequired": "分组名称为必填项。",
        "eventTypeRequired": "事件类型为必填项。",
        "jsonRequired": "事件数据必须是有效的 JSON。如果不需要数据，请使用 {}。",
        "actionTargetRequired": "请先选择一个操作目标。"
      },
      "metrics": {
        "users": "用户",
        "admins": "管理员",
        "admin_credentials": "管理员凭据",
        "normal_zones": "常规区域",
        "managed": "受管",
        "enabled": "已启用",
        "assigned_enabled": "已分配且已启用",
        "unassigned_enabled": "未分配但已启用",
        "rf_bridge_paired": "已 RF 配对",
        "armed_home_sensors": "在家布防的传感器",
        "armed_away_sensors": "离家布防的传感器",
        "notifications_enabled": "通知已启用",
        "enabled_devices": "已启用的设备",
        "groups": "分组",
        "unavailable": "不可用",
        "ok": "结果",
        "target_type": "目标类型",
        "target_id": "目标",
        "sent_devices": "已发送的设备",
        "tested_at": "测试时间",
        "alarm_reactions": "警报响应",
        "action_targets": "操作目标",
        "last_test": "上次测试",
        "history_enabled": "历史已启用",
        "smart_card_ready": "智能卡片已就绪",
        "skipped": "已跳过",
        "execution": "执行",
        "message": "消息",
        "enabled_modes": "已启用的模式",
        "armed_home_zones": "在家布防的区域",
        "armed_away_zones": "离家布防的区域",
        "sos_enabled": "SOS 已启用",
        "duress_pin_enabled": "胁迫 PIN",
        "sos_pin_enabled": "SOS PIN",
        "companion_devices": "Companion 手机",
        "pending_registrations": "待处理的注册",
        "active_registrations": "活动的注册",
        "managed_cameras": "受管摄像头",
        "cameras": "摄像头",
        "devices_reviewed": "已审核的设备",
        "enabled_managed": "已启用的传感器"
      },
      "readiness": {
        "ready": "当前配置通过此项检查。",
        "warning": "此部分可以使用，但应进行审核或测试。",
        "missing": "在你依赖警报之前，此必需部分仍需要设置。",
        "optional": "对于仅通知或手动设置，此步骤是可选的。",
        "skipped": "你选择暂时跳过此步骤。"
      },
      "saved": "已保存。设置向导已刷新就绪检查。",
      "welcome": {
        "title": "无需离开向导即可设置 RUBISE Home Alarm",
        "description": "此助手会创建面板其余部分使用的必要用户、区域、模式、通知目标、RUBISE 应用手机路径、SOS／胁迫审核、历史设置、设备／摄像头指引以及传感器概览。",
        "principle": "向导写入的配置与常规选项卡相同。它只单独存储设置进度。"
      },
      "lists": {
        "users": "用户",
        "zones": "区域",
        "sensors": "传感器",
        "notificationTargets": "通知目标",
        "actionTargets": "操作目标",
        "credentials": "凭据重新关联元数据",
        "companionTargets": "RUBISE 应用 Companion 目标",
        "cameras": "受管摄像头"
      },
      "direct": {
        "users": {
          "title": "创建或编辑用户",
          "enabledHelp": "已停用的用户会被保留，但无法操作警报。",
          "adminPinHelp": "当现有的受保护设置需要管理员确认时必填。",
          "firstAdminHelp": "尚不存在 RUBISE 管理员，因此你可以在没有现有管理员 PIN 的情况下创建第一位管理员。管理员配置文件可以更改所有设置，并可从应用中打开配置。日常使用请分配“用户”配置文件。"
        },
        "zones": {
          "title": "创建或编辑常规警报区域",
          "templates": {
            "entrance": "入口",
            "garage": "车库",
            "interior": "室内",
            "outdoor": "室外",
            "perimeter": "周界"
          }
        },
        "sensors": {
          "title": "创建或编辑受管传感器",
          "enabledHelp": "已停用的传感器会被保留，但不参与布防模式。",
          "rfHelp": "RF 配对由 RF Bridge 选项卡处理，因此审核期间不会丢失配对详情。"
        },
        "modes": {
          "title": "配置常规布防模式",
          "enabledHelp": "已停用的模式会被保留，但不能作为常规布防操作使用。",
          "advancedTitle": "模式覆盖范围",
          "advancedHelp": "选择此模式保护哪些区域。进入和离开延迟以秒为单位。"
        },
        "notifications": {
          "explanation": "创建一个已启用的通知目标或分组，使警报事件能够送达相关人员。",
          "enabledHelp": "关闭通知会保留目标，但停止常规送达。",
          "targetTitle": "添加 notify 服务或通用目标",
          "targetEnabledHelp": "已停用的目标会被保留，但不用于送达。",
          "groupTitle": "添加通知分组",
          "groupsExisting": "现有分组列在“通知”>“分组”中。",
          "groupsEmpty": "尚未配置通知分组。"
        },
        "actions": {
          "title": "添加安全操作目标",
          "entityHelp": "请使用可控的 Home Assistant 实体，例如 light.hall、switch.siren、scene.night 或 script.alert。"
        },
        "history": {
          "explanation": "启用“历史”，并确保仪表板可使用智能警报卡片资源。",
          "historyHelp": "“历史”存储用于审核和故障排除的详细事件日志。",
          "cardHelp": "除非你把卡片托管在其他地方，否则请使用已安装的智能警报卡片资源 URL。"
        },
        "mobile": {
          "explanation": "RUBISE 应用在“设备”→“通知设备”下注册。关联后，手机即成为通知目标，并可在设置就绪检查通过后，解锁安全的手机操作。",
          "statusTitle": "手机注册状态",
          "empty": "尚未关联任何 RUBISE 应用 Companion 通知目标。",
          "pendingHelp": "有{{count}}个待处理的注册正在等待在“设备”中完成管理员设置。",
          "helper": "如有需要，请在用户上允许个人手机注册，然后在“设备”→“通知设备”中完成待处理的注册。"
        },
        "devices": {
          "explanation": "“设备”是管理手机、摄像头、警报操作、事件源和生命周期工具的中心。繁重的录入工作仍在该选项卡中进行。",
          "hubTitle": "设备中心",
          "hubBody": "请使用“通知设备”管理 RUBISE 应用手机，用“摄像头”管理检测源，用“警报操作”管理警笛／灯光／脚本，用“事件源”管理自定义入口。",
          "camerasTitle": "摄像头",
          "camerasBody": "录入 Home Assistant 或 ONVIF 摄像头，启用检测通道（例如“人员”），然后在“传感器”或“区域”中分配生成的摄像头传感器。",
          "camerasEmpty": "尚无受管摄像头。"
        },
        "sensorsGuide": {
          "title": "添加您的传感器",
          "description": "警报只对您添加的传感器作出反应。请选择您的传感器来自哪里。",
          "pathsTitle": "传感器的来源",
          "assignReminder": "传感器创建之后，请将它们分配到区域，并确认在家布防／离家布防覆盖了这些区域。",
          "paths": {
            "sensors": {
              "title": "“传感器”选项卡",
              "body": "添加 Home Assistant 二进制传感器和其他实体，查看未托管的候选项，并编辑受管传感器的详细信息。"
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "在此配对 RF 传感器。已配对的设备会在“传感器”选项卡中显示为受管 RF 传感器。"
            },
            "mqtt_manager": {
              "title": "MQTT 管理器",
              "body": "启用 MQTT 绑定和发现。已绑定的主题会成为受管 MQTT 传感器。"
            },
            "esphome_manager": {
              "title": "ESPHome 管理器",
              "body": "构建并管理键盘、面板和凭据读卡器。这条路径更偏向硬件／控制，而不是门窗传感器。"
            },
            "cameras": {
              "title": "设备→摄像头",
              "body": "摄像头检测通道会创建受管的摄像头传感器，分配后即可触发警报或发出提醒。"
            }
          }
        }
      },
      "sensorSources": {
        "custom": "手动／自定义传感器",
        "mqtt": "MQTT 状态主题",
        "ha_entity": "Home Assistant 二进制传感器"
      },
      "actionTypes": {
        "light": "灯",
        "switch": "开关",
        "siren": "警笛",
        "scene": "场景",
        "script": "脚本",
        "helper": "辅助工具",
        "custom_event": "自定义事件"
      },
      "testActions": {
        "turnOn": "打开",
        "turnOff": "关闭",
        "toggle": "切换"
      },
      "sos": {
        "explanation": "SOS／胁迫处理仅限紧急情况的信号。胁迫用于被迫撤防的隐秘情形；SOS 用于明确的紧急求助流程。",
        "enabledHelp": "允许紧急 PIN、已配置的来源、卡片手势和硬件面板创建 SOS／胁迫事件。",
        "duressPinHelp": "默认胁迫 PIN：{{pin}}。当有人胁迫你撤防时使用；可以静默通知受信任的联系人。",
        "sosPinHelp": "默认 SOS PIN：{{pin}}。用于明确的紧急启动、响亮的紧急报警、仅记录事件，或根据行为设置触发警报。",
        "defaultPinWarning": "默认的紧急 PIN 很容易被猜到。在依赖 SOS／胁迫模式之前，请更改这两个 PIN，或明确允许在测试时使用默认值。",
        "adminPinHelp": "必填，因为 SOS／胁迫设置涉及安全敏感内容。",
        "behaviorGuide": "行为指南",
        "targetsConfigured": "SOS／胁迫已选择{{groups}}个通知分组和{{devices}}个直接设备。",
        "inheritsNotificationTargets": "尚未选择专用的 SOS／胁迫目标。它仍可使用现有的通知送达设置；目前有{{count}}个已启用的通知目标可用。",
        "noNotificationTargets": "尚未配置已启用的通知目标。在依赖 SOS／胁迫提醒之前，请先添加通知目标。"
      },
      "review": {
        "coreTitle": "核心设置摘要",
        "optionalTitle": "可选的高级部分",
        "optionalDescription": "这些选项卡很有用，但不是完成首次设置所必需的。当你的设置需要更深入的调整时再打开它们。",
        "tabGuideTitle": "各选项卡的作用",
        "tabGuideDescription": "需要知道某项设置属于哪里时，请使用这张快速地图。",
        "status": {
          "configured": "已配置",
          "reviewed": "已审核",
          "notReviewed": "未审核",
          "available": "可用",
          "disabled": "已停用"
        },
        "optionalDetails": {
          "configured": "此部分存在配置。",
          "notConfigured": "尚未发现设置；仅当你需要此功能时再审核。",
          "available": "可供之后配置。",
          "disabled": "功能已停用或不可用。"
        },
        "tabs": {
          "overview": {
            "title": "概览",
            "description": "健康状况仪表板、就绪摘要、需要关注的项目、近期活动和快捷方式。"
          },
          "users": {
            "title": "用户",
            "description": "人员、管理员 PIN、凭据、PIN 锁定和账户访问。"
          },
          "modes": {
            "title": "模式",
            "description": "在家布防、离家布防、夜间、度假、延迟和区域参与情况。"
          },
          "zones": {
            "title": "区域",
            "description": "命名的警报区域，例如入口、周界、室内、车库或室外。"
          },
          "sensors": {
            "title": "传感器",
            "description": "受管警报传感器注册表。可在此添加 HA 实体；RF、MQTT、ESPHome 和摄像头各自为此列表提供传感器。"
          },
          "sensor_alerts": {
            "title": "传感器提醒",
            "description": "仅提醒的规则，在不改变主警报状态的情况下发出通知。"
          },
          "sos": {
            "title": "SOS／胁迫",
            "description": "静默胁迫、紧急按钮行为、紧急 PIN、来源、事件和测试。"
          },
          "notifications": {
            "title": "通知",
            "description": "通知设备、分组、规则、升级、提醒和消息模板。"
          },
          "recipes": {
            "title": "配方",
            "description": "警报响应、计划操作、度假计划和警报计划器快捷方式。"
          },
          "devices": {
            "title": "设备",
            "description": "通知设备（RUBISE 应用手机）、摄像头、警报传感器、警报操作、事件源和生命周期工具。"
          },
          "mqtt_manager": {
            "title": "MQTT 管理器",
            "description": "可选的 MQTT 发布、命令、发现，以及由 MQTT 驱动的传感器。"
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "集成的 RF 配对、传感器识别、审核队列、诊断以及导入／导出。"
          },
          "esphome_manager": {
            "title": "ESPHome 管理器",
            "description": "生成的 ESPHome 警报面板、键盘意图、面板和设备状态。"
          },
          "alarm_card": {
            "title": "警报卡片",
            "description": "智能警报卡片的设置、资源、仪表板行为和卡片视觉选项。"
          },
          "system": {
            "title": "系统",
            "description": "全局配置、备份／还原、审计日志、设置向导和维护工具。"
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "已启用",
        "disabled": "已停用",
        "passwordSet": "管理员 PIN 或配置密码",
        "adminPinOnly": "仅管理员 PIN"
      },
      "dialog": {
        "title": "授权配置更改",
        "description": "配置锁定已启用。请输入管理员 PIN 或配置锁定密码，以应用这一项更改。",
        "placeholder": "管理员 PIN 或配置锁定密码",
        "authorize": "授权更改",
        "invalidSecret": "该管理员 PIN 或配置锁定密码未被接受。",
        "lockedOut": "授权失败之后，配置更改被锁定{{seconds}}秒。"
      },
      "system": {
        "title": "配置锁定",
        "heading": "每次配置更改都需要授权",
        "description": "启用后，面板仍然可见，但每次保存、删除、配对批准、导入、重置或设置更改都需要管理员 PIN 或配置锁定密码。这不会解锁会话。",
        "passwordStatus": "授权方式",
        "lastAuthorized": "上次授权的更改",
        "lockoutUntil": "授权尝试失败之后，配置更改被锁定，直到{{time}}。",
        "noAuthorizer": "启用之前，请创建一个已启用的管理员 PIN，或设置配置锁定密码。",
        "enable": "启用配置锁定",
        "disable": "停用配置锁定",
        "setPassword": "设置配置密码",
        "changePassword": "更改配置密码",
        "adminPin": "管理员 PIN",
        "password": "配置密码",
        "confirmPassword": "确认密码",
        "editor": {
          "enable": "请输入管理员 PIN。你也可以为将来的更改设置配置锁定密码。",
          "disable": "请输入管理员 PIN 以停用配置锁定。仅凭可选的配置密码无法停用它。",
          "change_password": "请输入管理员 PIN，然后设置新的配置锁定密码。将密码留空则仅使用管理员 PIN。"
        },
        "errors": {
          "adminPinRequired": "请输入管理员 PIN。",
          "passwordMismatch": "两次密码不一致。"
        }
      },
      "lockNow": "立即锁定",
      "applyMine": "应用我的更改",
      "useCurrent": "使用当前版本",
      "editHistory": "近期更改",
      "editingUntil": "编辑已解锁，直到{{time}}",
      "runtimeDegraded": "已保存；运行时应用失败。",
      "auditPending": "更改已提交；活动记录正在等待恢复。请勿重复此操作。",
      "setupCodeUnavailable": "重置已经提交。其设置代码无法再次显示；如有需要，请开始新的重置。",
      "saving": "正在保存…"
    },
    "backup": {
      "title": "备份／还原",
      "heading": "备份／还原助手",
      "description": "导出安全的 RUBISE Home Alarm 备份，验证导入的备份，将其与此系统比较，并有选择地还原所选部分。",
      "safety": {
        "title": "安全",
        "summary": "默认不包含机密信息。启用配置锁定时，还原需要配置锁定授权。",
        "blocked": "已阻止：{{blockers}}。",
        "ready": "就绪：警报和安全流程均处于空闲状态。"
      },
      "actions": {
        "createBackup": "创建备份",
        "importBackup": "导入／比较备份",
        "download": "下载备份",
        "validate": "验证备份",
        "compare": "与当前设置比较",
        "previewRestore": "预览还原",
        "applyRestore": "应用还原"
      },
      "export": {
        "scope": "备份范围",
        "customSectionsHelp": "请准确选择要包含的配置部分。",
        "name": "备份名称",
        "note": "可选备注",
        "namePlaceholder": "重大配置更改之前",
        "notePlaceholder": "说明创建此备份的原因"
      },
      "exportScope": {
        "full": "完整备份",
        "core": "核心警报设置",
        "rfBridge": "仅 RF Bridge",
        "notifications": "通知",
        "recipes": "配方",
        "sosDuress": "SOS／胁迫",
        "esphomeManager": "ESPHome 管理器",
        "mqtt": "MQTT",
        "ui": "面板和卡片界面",
        "custom": "自定义部分",
        "auditLog": "配置审计日志"
      },
      "exportScopeDescriptions": {
        "full": "包含所有受支持的配置部分，但已移除敏感机密。",
        "core": "用户、凭据重新关联元数据、区域、模式和受管传感器。",
        "rfBridge": "已配对的 RF 传感器、配对元数据和 RF Bridge 设置。",
        "notifications": "通知设备、分组、规则、传感器提醒和消息模板。",
        "recipes": "警报响应、计划、操作目标和智能布防触发器。",
        "sosDuress": "SOS／胁迫设置和来源。",
        "esphomeManager": "ESPHome 管理器和构建器配置。",
        "mqtt": "不含机密的 MQTT 桥接配置。",
        "ui": "警报卡片、历史面板、语言、时钟和兼容性界面设置。",
        "custom": "仅包含下方所选的部分。",
        "auditLog": "已归档的配置审计条目。除非选择，否则不包含在常规备份中。"
      },
      "sections": {
        "users": "用户",
        "zones": "区域",
        "modes": "模式",
        "sensors": "传感器",
        "sensorAlerts": "传感器提醒",
        "notifications": "通知",
        "notificationTemplates": "通知模板",
        "recipes": "配方",
        "smartArmTriggers": "智能布防触发器",
        "sosDuress": "SOS／胁迫",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 管理器",
        "mqtt": "MQTT",
        "alarmCard": "警报卡片",
        "history": "历史",
        "system": "系统",
        "auditLog": "配置审计日志",
        "deviceCapabilities": "设备功能",
        "mobileApp": "移动应用元数据（需要重新录入）",
        "credentials": "凭据重新关联元数据",
        "guidedTest": "运行引导式警报测试",
        "escalation": "升级",
        "resourceLifecycle": "资源生命周期（已移除和已恢复的项目）"
      },
      "options": {
        "includeHistory": "包含活动／历史记录",
        "includeSosIncidents": "包含 SOS 事件界面记录",
        "includeRfEvidence": "包含 RF Bridge 证据和配对审核",
        "includeHashedCredentials": "包含安全的已哈希用户 PIN 凭据",
        "hashedCredentialsWarning": "仅在不同的受信任系统之间迁移时才包含已哈希的用户 PIN。明文 PIN、配置锁定密码、令牌和原始凭据绝不会被导出。",
        "secretSafety": "可移植备份不包含 PIN 哈希、配置锁定机密、凭据哈希、令牌、运行时状态、事件和位置数据。凭据元数据会以停用状态还原，必须重新关联。",
        "includeAuditLog": "包含配置审计日志",
        "includeRfDetail": "添加保留的配对审核和 RF 突发数据。",
        "includeAuditDetail": "添加已脱敏的管理员配置审计部分。",
        "includeSosDetail": "在可移植机密过滤之后，添加保留的事件记录。",
        "includeHistoryDetail": "添加保留的活动、警报事件、通知送达和不含坐标的离开历史。"
      },
      "import": {
        "file": "可移植备份文件",
        "fileHelp": "选择一个 RUBISE .rubisebackup 归档。在比较之前，会先验证其清单、部分、校验和及安全限制。",
        "pasteJson": "粘贴备份 JSON",
        "placeholder": "在此粘贴备份 JSON…"
      },
      "summary": {
        "valid": "备份归档有效",
        "invalid": "备份归档需要关注",
        "created": "创建时间：{{time}}",
        "warnings": "警告",
        "errors": "错误",
        "counts": {
          "users": "用户",
          "zones": "区域",
          "managedSensors": "受管传感器",
          "rfBridgeSensors": "RF Bridge 传感器",
          "notificationDevices": "通知设备",
          "notificationRules": "通知规则",
          "notificationTemplates": "通知模板",
          "recipes": "配方",
          "sosSources": "SOS 来源",
          "esphomeDevices": "ESPHome 设备",
          "auditEntries": "审计条目",
          "registeredActionTargets": "已注册的操作目标"
        }
      },
      "compare": {
        "ready": "还原预览已就绪",
        "blocked": "还原预览发现了阻止性冲突",
        "description": "应用还原之前，请先查看已更改的部分。",
        "diff": "新增{{added}}项 · 更改{{changed}}项 · 移除{{removed}}项",
        "status": {
          "missing": "缺失",
          "unchanged": "未更改",
          "changed": "已更改",
          "added": "已新增"
        },
        "revisionBound": "此还原计划与当前配置绑定，并在 15 分钟后过期。"
      },
      "restore": {
        "title": "还原备份",
        "description": "选择部分、预览更改，并在应用之前输入 RESTORE。仅在此明确确认之后，还原才会更新配置。",
        "sectionsHelp": "选择要还原的部分。如果只需要备份的一部分，请不要勾选有风险的部分。",
        "confirmationRequired": "应用此备份之前，请输入 RESTORE。",
        "mode": {
          "label": "还原模式",
          "selective": "选择性替换",
          "mergeSafe": "安全合并",
          "fullReplace": "完整替换"
        },
        "modeDescriptions": {
          "selective": "仅替换备份中所选的部分。",
          "mergeSafe": "添加缺失的兼容项，并阻止已知冲突。",
          "fullReplace": "完全按备份中存储的内容替换所选部分。"
        },
        "confirm": {
          "label": "确认",
          "placeholder": "输入 RESTORE",
          "description": "这可以防止意外还原。备份助手不会直接更改当前警报的行为。"
        }
      },
      "results": {
        "exportReady": "备份下载已就绪。",
        "fileLoaded": "已加载{{name}}。",
        "restoreComplete": "已完成{{count}}个部分的还原。",
        "restoreCleanupWarning": "还原已完成。部分后续存储工作需要关注。"
      },
      "errors": {
        "requestFailed": "备份请求失败。",
        "exportMissingBackup": "导出响应中不包含备份。",
        "fileReadFailed": "无法读取所选的备份文件。",
        "backupJsonRequired": "请选择或粘贴备份 JSON 文件。",
        "invalidJson": "备份 JSON 无效。",
        "noRestoreSections": "请至少选择一个要还原的部分。",
        "archiveRequired": "请先选择一个 .rubisebackup 文件。",
        "archiveTooLarge": "所选备份超出 10 MB 的限制。",
        "previewRequired": "应用之前，请重新预览还原。"
      },
      "recovery": {
        "create": "创建本地快照",
        "title": "本地恢复快照",
        "restore": "还原所选快照",
        "created": "本地恢复快照已创建。",
        "restored": "本地恢复快照已还原。",
        "empty": "没有可用的本地恢复快照。",
        "createConfirmation": "请输入 CREATE 以创建本地恢复快照。",
        "restoreConfirmation": "请选择一个快照并输入 RESTORE 以恢复它。",
        "confirmation": "新建快照请输入 CREATE，还原所选快照请输入 RESTORE",
        "description": "私有的、同一安装的精确快照。它们绝不会离开 Home Assistant，也无法下载。"
      }
    },
    "auditLog": {
      "title": "配置审计日志",
      "heading": "跟踪配置更改",
      "description": "查看谁更改了 RUBISE Home Alarm 设置、更改时间以及更改了哪些字段。机密信息始终会被脱敏。",
      "open": "打开审计日志",
      "close": "关闭审计日志",
      "empty": "没有符合当前筛选条件的配置审计条目。",
      "loaded": "已加载{{count}}条审计条目。",
      "exported": "审计日志导出已就绪。",
      "confirmPurge": "要清除早于所选保留期的审计条目吗？此操作会创建一条新的审计条目。",
      "purged": "已清除{{count}}条审计条目。",
      "filters": {
        "category": "类别",
        "actor": "操作者",
        "dateRange": "日期范围",
        "search": "搜索"
      },
      "actions": {
        "refresh": "刷新",
        "export": "导出",
        "exportJson": "导出 JSON",
        "exportCsv": "导出 CSV",
        "purge": "清除旧条目",
        "viewDetails": "查看详情",
        "hideDetails": "隐藏详情"
      },
      "settings": {
        "title": "审计设置",
        "enabled": "审计日志已启用",
        "retentionDays": "保留期",
        "maxEntries": "最大条目数",
        "saved": "审计设置已保存。"
      },
      "retention": {
        "days": "{{days}}天",
        "forever": "永久"
      },
      "categories": {
        "users": "用户",
        "modes": "模式",
        "zones": "区域",
        "sensors": "传感器",
        "sensorAlerts": "传感器提醒",
        "notifications": "通知",
        "notificationTemplates": "通知模板",
        "recipes": "配方",
        "smartArmTriggers": "智能布防触发器",
        "sosDuress": "SOS／胁迫",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome 管理器",
        "mqtt": "MQTT",
        "alarmCard": "警报卡片",
        "system": "系统",
        "configLock": "配置锁定",
        "backupRestore": "备份／还原",
        "guidedSetup": "设置向导",
        "history": "历史",
        "auditLog": "配置审计日志",
        "deviceCapabilityRegistry": "设备功能注册表",
        "guidedTest": "运行引导式警报测试"
      },
      "actor": {
        "system": "系统"
      },
      "details": {
        "action": "操作",
        "method": "方法",
        "noFieldChanges": "此条目没有记录字段级别的更改。"
      },
      "sensitive": {
        "changed": "已更改",
        "set": "已设置",
        "notSet": "未设置"
      },
      "summary": {
        "updated": "配置已更新",
        "created": "配置已创建",
        "deleted": "配置已删除",
        "enabled": "配置已启用",
        "disabled": "配置已停用",
        "restored": "配置已还原",
        "exported": "配置已导出"
      },
      "errors": {
        "loadFailed": "加载审计日志失败。",
        "exportFailed": "导出审计日志失败。",
        "purgeFailed": "清除审计日志失败。",
        "settingsFailed": "保存审计设置失败。"
      },
      "loaded_one": "已加载{{count}}条审计条目。",
      "purged_one": "已清除{{count}}条审计条目。"
    },
    "deviceCapabilities": {
      "title": "设备功能注册表",
      "description": "查看可控制的 Home Assistant 实体，注册受信任的操作目标，并测试警报配方所使用的操作。",
      "open": "打开注册表",
      "refresh": "刷新功能",
      "system": {
        "heading": "查看操作目标",
        "summary": "已注册{{registered}}个 · 可用{{available}}个 · 未测试{{untested}}个 · 不可用{{unavailable}}个"
      },
      "summary": {
        "availableEntities": "可用实体",
        "registeredTargets": "已注册的目标",
        "untestedTargets": "未测试的目标",
        "unavailableTargets": "不可用的目标"
      },
      "sections": {
        "registered": "已注册的操作目标",
        "registeredDescription": "RUBISE 可在配方、计划和警报响应编辑器中提供的受信任目标。",
        "available": "可用的可控实体",
        "availableDescription": "具有已知安全操作的 Home Assistant 实体。未知的域仍可通过手动服务调用使用。",
        "manual": "手动备用方案",
        "manualDescription": "手动注册 Home Assistant 实体，或继续使用自定义事件和高级服务调用。"
      },
      "filters": {
        "search": "搜索",
        "domain": "域",
        "area": "区域",
        "availableOnly": "仅可用",
        "registeredOnly": "仅已注册"
      },
      "actions": {
        "registerTarget": "注册目标",
        "editTarget": "编辑目标",
        "deleteTarget": "删除目标",
        "test": "测试",
        "refresh": "刷新"
      },
      "fields": {
        "entity": "实体",
        "friendlyName": "友好名称",
        "category": "类别",
        "preferredAction": "首选操作",
        "defaultParameters": "默认参数",
        "notes": "备注",
        "lastTested": "上次测试"
      },
      "capabilities": {
        "turnOn": "打开",
        "turnOff": "关闭",
        "toggle": "切换",
        "activate": "激活",
        "run": "运行",
        "lock": "上锁",
        "unlock": "解锁",
        "openCover": "打开",
        "closeCover": "关闭",
        "stopCover": "停止",
        "press": "按下",
        "volumeSet": "设置音量",
        "manualService": "手动服务调用"
      },
      "capabilityDescriptions": {
        "turn_on": "打开该实体。",
        "turn_off": "关闭该实体。",
        "toggle": "切换该实体的状态。",
        "activate_scene": "激活场景。",
        "run_script": "运行脚本。",
        "lock": "锁上锁实体。",
        "unlock": "解锁锁实体。",
        "open_cover": "打开遮盖物。",
        "close_cover": "关闭遮盖物。",
        "stop_cover": "停止遮盖物移动。",
        "press_button": "按下按钮实体。",
        "volume_set": "设置媒体播放器音量。",
        "manual_service": "使用高级的 Home Assistant 服务调用。"
      },
      "parameters": {
        "brightness": "亮度",
        "brightnessPct": "亮度",
        "transition": "渐变",
        "duration": "时长",
        "tone": "音调",
        "volume": "音量"
      },
      "status": {
        "available": "可用",
        "unavailable": "不可用",
        "unknown": "未知"
      },
      "warnings": {
        "entityUnavailable": "实体不可用",
        "entityMissing": "实体缺失",
        "unsupportedAction": "不支持的操作",
        "unknownCapability": "功能未知",
        "untestedTarget": "未测试的目标",
        "securitySensitiveAction": "涉及安全敏感的操作",
        "loudActionRequiresConfirmation": "响亮的操作",
        "manualServiceUsed": "手动服务"
      },
      "test": {
        "title": "测试操作目标",
        "warningSiren": "这可能会激活警笛或发出声响的设备。要继续吗？",
        "warningUnlock": "解锁涉及安全敏感内容，不建议用于警报自动化。",
        "confirmRisky": "此操作可能会发出声响或涉及安全敏感内容。要继续吗？",
        "testing": "正在测试…",
        "success": "测试成功",
        "failed": "测试失败"
      }
    },
    "escalation": {
      "title": "升级",
      "description": "配置在警报或 SOS 事件仍未解决时发送的额外通知。默认目标仍像以前一样立即收到通知；升级目标只会在延迟之后才被联系。",
      "enabled": "启用升级",
      "delayValue": "延迟{{seconds}}秒",
      "delay": {
        "label": "升级时间",
        "default": "默认为 600 秒（10 分钟）。最少 60 秒。"
      },
      "targets": "升级目标",
      "targetsHelp": "选择仅在升级期间才联系的额外通知分组或单个设备。",
      "targetCount": "{{count}}个目标",
      "groups": "通知分组",
      "devices": "单个设备",
      "severity": "严重程度",
      "fireEvent": "触发 Home Assistant 事件",
      "eventName": "事件名称",
      "eventHelp": "高级自动化可以监听此 Home Assistant 事件。",
      "stopWhenAcknowledged": "确认后停止",
      "alarm": {
        "title": "警报升级",
        "description": "如果警报在延迟之后仍处于触发状态，则进行升级。",
        "flowHelp": "常规警报目标会立即收到通知。升级目标只有在警报于延迟之后仍处于活动状态时才会收到通知。"
      },
      "sos": {
        "title": "SOS／胁迫升级",
        "description": "如果 SOS 或胁迫事件在延迟之后仍处于活动状态，则进行升级。",
        "flowHelp": "常规 SOS 目标会立即收到通知。升级目标只有在事件于延迟之后仍在进行时才会收到通知。"
      },
      "repeat": {
        "enabled": "重复升级",
        "interval": "重复间隔",
        "maxRepeats": "最大重复次数",
        "maxRepeatsHelp": "0 表示持续重复，直到警报或事件被解决。"
      },
      "warning": {
        "title": "请谨慎使用升级",
        "body": "如果警报或 SOS 事件仍未解决，升级可以通知更多的人或触发外部自动化。请测试该流程，并确保接收者明白消息的含义。",
        "silentDuress": "对静默胁迫进行升级，可能会让更多的接收者或自动化得知紧急状态。请仅升级到受信任的目标。",
        "autoReset": "以下模式会在延迟结束前重置警报，因此永远不会升级：{modes}。请缩短延迟，或为这些模式关闭“超时后自动重置”。"
      },
      "test": {
        "alarmNotification": "测试警报升级通知",
        "sosNotification": "测试 SOS 升级通知",
        "event": "触发测试升级事件",
        "success": "升级测试已发送。",
        "failed": "升级测试失败。"
      },
      "history": {
        "alarmScheduled": "警报升级已安排",
        "alarmCancelled": "警报升级已取消",
        "alarmSent": "警报升级已发送",
        "sosScheduled": "SOS 升级已安排",
        "sosCancelled": "SOS 升级已取消",
        "sosSent": "SOS 升级已发送"
      },
      "events": {
        "alarmEscalated": "警报已升级",
        "sosEscalated": "SOS 已升级"
      },
      "errors": {
        "noTargets": "请选择升级目标，或启用 Home Assistant 事件。",
        "invalidDelay": "升级延迟必须至少为 60 秒。",
        "targetMissing": "一个或多个升级目标已不存在。"
      },
      "targetCount_one": "{{count}}个目标",
      "people": "人员"
    },
    "settingsSave": {
      "saved": "已保存",
      "unsaved": "{{count}}项未保存的更改",
      "saving": "正在保存…",
      "discard": "放弃",
      "retry": "重试",
      "failed": "保存失败",
      "failedWithReason": "保存失败：{{reason}}",
      "configLockRequired": "需要解锁",
      "conflict": "设置已在别处更改。保存前请刷新并查看。",
      "partialFailure": "部分设置无法保存。",
      "reloaded": "设置已保存并刷新。",
      "noPendingChanges": "没有待处理的更改",
      "discardConfirm": "要放弃{{count}}项未保存的更改吗？",
      "leaveConfirm": "部分更改尚未确认已保存。仍要离开吗？"
    },
    "activityCoalescing": {
      "system": {
        "title": "活动和历史",
        "description": "在“概览”、“历史”和智能警报卡片中，将重复的 PIR 或移动突发合并为一个易读的活动会话。原始 RF Bridge 诊断和警报触发评估不受影响。",
        "enabled": {
          "label": "合并重复的移动活动",
          "description": "启用后，同一传感器的重复移动事件会显示为一个简短的会话，而不是许多重复的行。"
        },
        "viewMode": {
          "label": "默认活动视图",
          "description": "分组视图让常规历史保持易读。原始视图仍可通过活动 API 使用 view=raw 获得。"
        }
      },
      "viewModes": {
        "grouped": "分组会话",
        "raw": "原始事件"
      },
      "types": {
        "pir": "PIR 移动",
        "motion": "移动",
        "door": "门",
        "contact": "触点",
        "window": "窗",
        "generic": "通用活动"
      },
      "typeHelp": {
        "pir": "对常见的 PIR 突发默认启用。",
        "motion": "对移动类事件默认启用。",
        "door": "默认停用，以保持开／关历史精确。",
        "contact": "默认停用，以保持触点转换精确。",
        "window": "默认停用，以保持窗户开／关历史精确。",
        "generic": "对未知或混合活动默认停用。"
      },
      "fields": {
        "gapSeconds": "在此时间后开始新会话",
        "gapSecondsHelp": "如果同一传感器在这么多秒之后再次上报，则显示为新的活动行。",
        "maxSessionSeconds": "最长分组会话",
        "maxSessionSecondsHelp": "一个压缩会话在后续事件开启新会话之前所能覆盖的最长时间。"
      },
      "sensor": {
        "title": "活动合并",
        "description": "仅为此传感器覆盖活动分组。警报触发仍会立即使用第一个事件。",
        "modes": {
          "default": "使用系统默认值",
          "enabled": "始终对此传感器分组",
          "disabled": "从不对此传感器分组"
        }
      },
      "card": {
        "repeatCount": "{{count}}个事件",
        "repeatCount_one": "{{count}}个事件"
      },
      "history": {
        "session": "活动会话",
        "sessionSummary": "{{seconds}}秒内共{{count}}个原始事件",
        "started": "开始",
        "ended": "结束"
      },
      "defaults": {
        "title": "默认分组策略",
        "description": "每个设置为使用默认策略的活动类型都使用这些时间设置。"
      },
      "overrides": {
        "title": "传感器类型策略",
        "description": "选择要分组的活动类型。仅当某个类型需要自定义时间时才展开对应行。",
        "effectiveTiming": "间隔{{gap}}秒 · 最长{{max}}秒"
      },
      "status": {
        "enabled": "已启用",
        "disabled": "已停用",
        "default": "使用默认值",
        "custom": "自定义时间"
      },
      "override": {
        "edit": "编辑",
        "close": "关闭",
        "done": "完成",
        "reset": "重置为默认值",
        "policy": "策略",
        "defaultDescription": "此类型使用全局默认值：{{gap}}秒后开始新会话，会话最长持续{{max}}秒。",
        "disabledDescription": "此活动类型保持精确，不进行分组。",
        "modes": {
          "default": "使用默认值",
          "custom": "自定义",
          "disabled": "已停用"
        }
      }
    },
    "help": {
      "shared": {
        "on": "开",
        "off": "关",
        "action": "? 帮助",
        "open": {
          "sos": "打开 SOS／胁迫",
          "mqtt_manager": "打开 MQTT 管理器",
          "zones": "打开区域",
          "modes": "打开模式",
          "system": "打开系统",
          "devices": "打开设备",
          "sensors": "打开传感器",
          "alarm_card": "打开警报卡片",
          "esphome_manager": "打开 ESPHome 管理器",
          "notifications": "打开通知"
        },
        "close": "关闭帮助",
        "contents": "帮助目录",
        "related": "相关设置",
        "currentSnapshot": "当前配置摘要",
        "readOnly": "本指南是只读的。打开它不会提交或延迟配置编辑。"
      },
      "users": {
        "snapshot": {
          "total": "用户",
          "lockout": "PIN 锁定",
          "enabled": "已启用的用户",
          "temporary": "临时访问计划"
        },
        "title": "用户帮助",
        "sections": {
          "troubleshooting": {
            "title": "故障排除",
            "bullet1": "PIN 被拒绝：确认正确的用户 PIN、临时时间窗口和当前的锁定状态。",
            "bullet3": "缺少指纹或 RFID：确认受管的 ESPHome 设备和录入服务可用。",
            "body": "当访问被拒绝时，请按顺序检查账户、计划、角色、凭据、读卡器和锁定状态。",
            "bullet5": "意外的访问：请先停用该用户，然后在重新启用任何内容之前，检查每个凭据和近期活动。",
            "bullet2": "标签被忽略：确认录入已完成、别名已启用，并且已配置的读卡器收到了不保留的扫描。",
            "bullet4": "识别之后操作被拒绝：凭据有效，但用户的角色或允许操作的策略不允许所请求的操作。"
          },
          "testing": {
            "title": "安全地测试访问",
            "bullet1": "确认该用户已启用，并且临时访问状态为“有效”或“无限制”。",
            "bullet4": "验证之后，如果测试凭据不打算继续使用，请将其撤销。",
            "bullet2": "对一个低风险的测试模式布防，然后在其角色允许时，验证预期的用户可以撤防。",
            "bullet3": "每次只测试一个凭据，并查看用户活动或诊断信息中解析出的身份。",
            "warning": "在没有提醒其他可能收到紧急通知的人之前，请勿测试锁定、胁迫或 SOS 行为。",
            "body": "请在警报已撤防，并且有另一种由管理员控制的撤防方式可用时，测试新用户和凭据。"
          },
          "roles": {
            "title": "角色和权限",
            "bullet2": "用户：通过获准的 RUBISE 控制途径布防和撤防。",
            "body": "管理员、用户和访客角色有意拥有不同的权限。管理员档案可以更改所有设置，并从应用中打开配置。日常使用时，请分配用户档案。",
            "warning": "请选择仍能满足此人日常使用的、权限最小的角色。",
            "bullet1": "管理员：布防、撤防、更改 PIN，并配置受保护的时间设置。",
            "bullet3": "访客：仅可布防。除非日后通过明确的策略更改角色或实现，否则访客无法撤防。",
            "example": "示例：平时操作警报的家庭成员使用“用户”。只需要锁好房屋的短期访客可以使用“访客”。"
          },
          "examples": {
            "title": "常见的设置模式",
            "bullet3": "短期来访：访客角色，并带有限定范围的临时访问时间窗口。",
            "body": "围绕人员和职责构建访问权限，而不是围绕设备。",
            "bullet1": "主要住户：用户角色、唯一的 PIN，以及可选的个人标签或指纹。",
            "bullet2": "系统维护者：管理员角色，使用强 PIN，且仅用于受保护的配置。",
            "bullet4": "标签丢失：撤销或删除该别名，然后录入替换品，而无需更改用户的 PIN。",
            "example": "当某一个凭据丢失时，只移除该凭据，除非应当停止此人的所有访问。"
          },
          "temporary": {
            "title": "临时和到期的访问",
            "bullet2": "启用临时访问时，必须设置结束时间。",
            "bullet3": "可选的开始、到期前和到期通知使用常规的通知路由。",
            "bullet1": "时间会被安全存储，并使用已配置的 Home Assistant 时区和 RUBISE 时钟格式显示。",
            "example": "示例：创建一个访客，其访问权限在计划的来访之前开始，并在来访之后不久到期。在时间窗口生效期间测试该凭据。",
            "body": "临时访问会为用户添加开始和结束的时间窗口，而无需另建警报引擎。在时间窗口之前，访问处于已计划状态；在其期间，凭据正常工作；在其之后，授权被拒绝。"
          },
          "overview": {
            "title": "用户和授权的工作原理",
            "bullet1": "请为每个人使用一个用户，使活动和访问决策保持易于理解。",
            "bullet3": "对受保护的用户设置的更改遵循现有的配置锁定策略。",
            "bullet2": "请使用描述性的名称，但绝不要将 PIN 或原始凭据值放入名称或标签中。",
            "body2": "停用某个用户，会拒绝与该用户相关的每个凭据。凭据授予的权限永远不会超过其所有者。",
            "body": "RUBISE 用户代表一个人或一个访问身份。角色定义允许哪些警报操作，而每个 PIN、标签、RFID 凭据或指纹则证明是哪位用户在请求该操作。"
          },
          "lockout": {
            "title": "PIN 锁定和失败的尝试",
            "bullet3": "凭据读卡器的拒绝与 PIN 失败的计数是分开的。",
            "bullet1": "一次成功的 PIN 身份验证会重置累积的锁定升级状态。",
            "bullet2": "空白或无效的数值设置会被拒绝，而不是悄悄替换已保存的值。",
            "warning": "请勿仅仅为了方便测试而停用锁定。请使用专用的测试用户，并确认已保存的 PIN。",
            "body": "PIN 锁定会减缓重复的错误 PIN 尝试。达到配置的失败阈值后，RUBISE 会在初始时长内阻止 PIN 身份验证；之后的锁定会按升级倍数变得更长。"
          },
          "credentials": {
            "title": "PIN、标签、RFID 和指纹",
            "bullet2": "在受支持时，RFID 和指纹录入使用所选的受管 ESPHome 面板。",
            "warning": "在接受新凭据之前，请确认录入面板中显示的读卡器和用户。",
            "bullet1": "标签录入需要预期的读卡器，并在确认之前进行匹配的验证扫描。",
            "bullet3": "停用或撤销某一个凭据，不会自动停用该用户或其其他凭据。",
            "bullet4": "未知的读卡器、未知的凭据，以及被拒绝的保留 MQTT 扫描，不计为 PIN 失败尝试。",
            "example": "示例：一个用户可能为键盘设置 PIN，并为墙面读卡器设置标签别名。两者都解析为相同的权限和用户活动身份。",
            "body": "PIN 由 RUBISE 验证，保存后绝不会再显示。标签和硬件凭据以受保护的身份或遮蔽的别名存储，而不是以原始值暴露。"
          }
        },
        "intro": "了解角色、PIN、临时访问，以及向 RUBISE Home Alarm 标识身份的凭据。",
        "safetyNote": "凭据用于授权警报操作。当应当停止访问时，请立即停用账户或凭据；请勿共享管理员 PIN。"
      },
      "modes": {
        "title": "模式帮助",
        "snapshot": {
          "zones": "已命名的区域",
          "enabled": "已启用的模式",
          "sensors": "已知的传感器",
          "total": "支持的模式"
        },
        "sections": {
          "troubleshooting": {
            "title": "故障排除",
            "bullet3": "延迟错误：请先检查每个区域的覆盖项，再检查整个模式的进入延迟。",
            "bullet5": "新区域意外变为活动：请在每个受影响的模式中保存一项明确的区域设置。",
            "body": "当某个模式的行为出乎意料时，请比较传感器、区域、排除项和时间这几个层面。",
            "bullet4": "警报意外重置：请检查是否启用了自动触发重置及其超时。",
            "bullet1": "模式缺失：请确认它已启用；隐藏的已停用模式也可能被界面设置排除。",
            "bullet2": "传感器未触发：请确认传感器已启用、不是仅提醒、没有被排除，并且位于活动区域。"
          },
          "testing": {
            "title": "安全地测试模式",
            "bullet4": "在进入延迟期间撤防，并确认之后不会出现“已触发”事件。",
            "bullet1": "确认该模式已启用，并记下其离开、进入和每个区域的延迟。",
            "warning": "当需要静音测试时，请提醒家庭成员，并停用警笛操作。",
            "body": "请使用受控的走查，并保证通知可用，且有已知的撤防凭据。",
            "bullet2": "对该模式布防，并验证“布防中”倒计时在受保护的状态出现之前结束。",
            "bullet3": "从每个活动区域中激活一个传感器，并确认预期的“等待中”或“已触发”行为。",
            "bullet5": "请在警报历史和通知历史中，查看各自独立的进入延迟和触发生命周期事件。"
          },
          "overview": {
            "title": "布防模式控制什么",
            "bullet1": "已停用的模式仍保留配置，但无法开始新的布防转换。",
            "bullet3": "已经布防的警报，必须先撤防，才能选择另一种模式。",
            "bullet2": "离开延迟为零会立即布防；为正数则会先进入“布防中”状态。",
            "body2": "当你自定义其显示标签时，稳定的技术模式键不会改变，因此自动化和已存储的引用仍保持兼容。",
            "body": "布防模式是一项已保存的保护策略。它控制该模式是否可用、其显示标签、哪些区域参与、哪些传感器被排除，以及离开、进入和触发的时间行为。"
          },
          "zones": {
            "title": "区域和传感器排除项",
            "bullet4": "排除某个传感器，会在该模式下覆盖其所在的活动区域。",
            "bullet3": "停用某个区域，会使其成员传感器无法触发该模式。",
            "bullet2": "“未分配”是一个真实的策略分组，用于不在任何命名区域中的传感器。",
            "bullet1": "尚未存储在较旧模式配置中的区域，默认被视为处于活动状态。",
            "warning": "在添加、移动、重命名或删除区域之后，请打开每一种已启用的模式，并验证区域成员和延迟。",
            "body": "区域是较宽泛的保护分组。传感器排除项是某一种模式内较窄的例外。请用区域来表达常规结构，仅在有意为之的单个传感器差异时才使用排除项。"
          },
          "examples": {
            "title": "模式示例和边缘情况",
            "bullet3": "夜间：排除选定的楼下移动传感器，同时外部开口保持活动。",
            "bullet1": "在家：入口和外围处于活动状态，室内移动处于不活动状态，入口门有延迟。",
            "bullet2": "离家：入口、外围和室内都处于活动状态，并留出足够的离开时间以便安全离开。",
            "body": "请将每种模式视为独立的检查清单，而不要假定某一种模式继承自另一种。",
            "bullet4": "布防时有传感器打开：根据当前的策略，常规的布防验证可能会阻止布防或报告该情况。",
            "example": "移入新区域的传感器，可能会在该区域尚无已保存设置的模式中变为活动状态。请检查该模式，而不要依赖旧的区域分配。"
          },
          "evaluation": {
            "title": "传感器事件如何被评估",
            "bullet2": "列在该模式排除项中的传感器，在该模式下会被忽略。",
            "bullet1": "受管传感器必须已启用，并且有资格触发警报。",
            "bullet5": "重复的或较晚的事件，不能绕过规范的警报状态规则。",
            "bullet3": "传感器所在的命名区域（没有时为“未分配”）必须在该模式中处于活动状态。",
            "bullet4": "会应用区域的时间覆盖；否则使用该模式的触发类型和进入延迟。",
            "body": "在开始进入延迟或触发之前，RUBISE 会按固定顺序评估受管传感器事件。",
            "example": "示例：位于活动的“入口”区域、已启用的门传感器，若其自定义区域延迟为 30 秒，即使模式默认值为即时，也会先进入“等待中”30 秒。"
          },
          "settings": {
            "title": "标签、延迟和触发行为",
            "bullet1": "即时触发行为对受影响的区域不使用进入警告。",
            "bullet3": "关闭自动重置时，“已触发”会一直保持，直到经授权的撤防。",
            "bullet4": "每个区域的时间可以使用模式默认值、强制即时行为，或定义自定义延迟。",
            "bullet2": "进入延迟行为先进入“等待中”，仅当警报没有及时撤防时才会触发。",
            "warning": "较短的进入延迟会缩短响应时间。较长的延迟则在警报完全触发之前留出更多时间。",
            "body": "离开延迟控制布防要等待多久。进入延迟控制受保护事件变成触发之前的警告期。触发超时仅在启用自动触发重置时适用。"
          },
          "types": {
            "title": "在家、离家、夜间、度假和自定义旁路",
            "bullet3": "“夜间布防”可以针对睡眠区域和夜间的进入行为进行定制。",
            "warning": "模式名称仅供参考。请检查每个模式卡片中显示的活动区域。",
            "bullet4": "“度假布防”可以对无人的房产使用更严格或持续时间更长的保护。",
            "bullet1": "“在家布防”通常在有人留在室内时，保护入口和外围传感器。",
            "bullet5": "“自定义旁路布防”是一项额外的明确策略，而不是自动的临时例外。",
            "bullet2": "“离家布防”通常除入口和外围传感器外，还包括室内移动传感器。",
            "body": "RUBISE 支持五种稳定的模式：在家布防、离家布防、夜间布防、度假布防和自定义旁路布防。它们的名称描述的是预期用途，但实际的保护来自你保存的区域和时间配置。"
          }
        },
        "intro": "了解每种布防模式如何在警报触发之前，选择区域、延迟和传感器例外。",
        "safetyNote": "模式的更改会影响之后的布防和触发决策。请在系统已撤防时测试更改，并在依赖之前验证每个受保护的入口。"
      },
      "zones": {
        "title": "区域帮助",
        "snapshot": {
          "named": "已命名的区域",
          "empty": "空的区域",
          "assigned": "已分配的传感器",
          "unassigned": "未分配的传感器"
        },
        "sections": {
          "overview": {
            "title": "区域的作用",
            "bullet2": "在规划或更换设备期间，区域可以为空。",
            "bullet3": "传感器提醒和仅提醒的来源，与常规的区域触发评估是分开的。",
            "body2": "区域名称是给人看的；当你重命名现有区域时，RUBISE 会保留一个稳定的内部区域键。",
            "bullet1": "请使用与保护行为相符的区域，例如“入口”、“外围”、“室内”，或某个楼层或区域。",
            "body": "区域会将受管的警报传感器分组，使每种模式都可以启用该分组并应用一项时间策略。一个传感器可以属于多个命名区域。"
          },
          "troubleshooting": {
            "title": "故障排除",
            "bullet1": "传感器缺失：在分配之前，请确认它在“传感器”中存在并已启用。",
            "bullet5": "名称看起来重复：在更改成员之前，请先在“传感器”中比较受管传感器 ID。",
            "bullet3": "已删除的区域仍影响模式摘要：请打开并保存该模式，以移除或替换过时的时间引用。",
            "bullet4": "传感器在你以为没有保护时触发：请检查目标区域或“未分配”的策略，以及模式排除项。",
            "bullet2": "传感器出现在多个策略中：请检查其所有常规区域成员，以及当前模式中的活动区域。",
            "body": "当传感器出现在错误的策略中时，请从其受管传感器 ID 开始，检查包含它的每一个常规区域，然后核对其中哪些区域在该模式中处于活动状态。"
          },
          "unassigned": {
            "title": "未分配的传感器",
            "bullet1": "每种模式都可以独立地保护或忽略“未分配”。",
            "bullet2": "删除命名区域后，其中没有其他区域的传感器会自动移入“未分配”。",
            "bullet3": "新传感器会一直保持“未分配”，直到你有意将它们放入命名区域。",
            "warning": "请勿假定未分配的传感器会被忽略。默认的模式策略可能会保护“未分配”。",
            "body": "“未分配”是由不属于任何命名区域的受管传感器所组成的、计算得出的分组。它不是可以重命名或删除的已存储区域。"
          },
          "testing": {
            "title": "安全地测试区域的更改",
            "bullet1": "展开每个区域，并确认其中包含您预期的传感器。",
            "bullet3": "打开每一种已启用的模式，并确认活动区域和每个区域的延迟。",
            "bullet2": "请检查“未分配”列表中，是否有因删除或不完整的编辑而被移入的传感器。",
            "bullet4": "对一个受控的测试模式布防，并为每个更改过的区域，激活一个有代表性的传感器。",
            "bullet5": "确认预期的进入延迟或即时触发，然后使用已授权的凭据撤防。",
            "body": "编辑区域之后，在正常布防之前，请从“区域”和“模式”两个页面验证最终的策略。"
          },
          "membership": {
            "title": "添加、重命名、移动和删除",
            "bullet3": "删除会移除该命名区域。没有其他区域的传感器将变为“未分配”。",
            "bullet1": "重命名会保留现有的内部区域键和传感器成员。",
            "bullet4": "删除区域不会删除其传感器或其活动历史。",
            "bullet2": "移动传感器会改变适用于之后事件的区域策略和每个区域的延迟。",
            "warning": "目前的删除不会自动改写每一个已保存的模式延迟引用。删除之后，请检查并保存受影响的模式。",
            "body": "添加或编辑区域时，您可以决定它包含哪些传感器。所选的传感器也会继续留在其所属的其他命名区域中。"
          },
          "modeImpact": {
            "title": "区域的更改如何影响模式",
            "bullet3": "重命名的区域会保留其策略，因为内部键没有变化。",
            "bullet2": "没有明确的旧模式设置的新建区域，会被视为处于活动状态。",
            "bullet4": "已删除的区域会从“区域”界面中消失；其中没有其他区域的传感器遵循“未分配”的策略。",
            "bullet1": "移到另一个区域的传感器，会立即遵循目标区域的模式策略。",
            "example": "示例：如果“入口”有延迟覆盖，将室内移动传感器移入“入口”，可以让它在离家模式下拥有进入延迟。",
            "body": "模式按稳定的区域键，存储活动区域的选择和可选的延迟。因此，更改成员可能会改变保护，而模式卡片本身不会变化。"
          },
          "behavior": {
            "title": "始终开启和双传感器确认",
            "body": "每个区域在区域对话框的“区域行为”下，有两项可选的行为。",
            "bullet1": "始终开启（24 小时）：该区域的传感器在每种状态下都会立即触发警报，包括已撤防，以及在离开或进入延迟期间。任何模式、例外或打开传感器的旁路都无法使其静音。",
            "bullet2": "对于必须让警笛响起的燃气、水或防拆传感器，请使用“始终开启”。如果不使用，这些传感器只会在警报已撤防时发送其传感器提醒。",
            "bullet3": "需要第二个传感器：单次触发不会触发警报。同一区域中的另一个传感器，也必须在时间窗口内（10 到 600 秒）触发。未经确认的触发只会记录在历史中。",
            "bullet4": "确认至少需要两个传感器，并且不能与“始终开启”组合使用。同时位于没有确认的区域中的传感器，仍会单独触发。",
            "warning": "“始终开启”的区域日夜都会响，包括你在家且已撤防的时候。确认区域中的单个门触点，绝不会单独触发警报。"
          },
          "examples": {
            "title": "实用的布局和边缘情况",
            "bullet1": "入口：用于日常进入的门，通常带有进入延迟。",
            "bullet2": "外围：可能会立即触发的窗和外部开口。",
            "bullet3": "室内：移动传感器，通常在离家时处于活动状态，在家时处于不活动状态。",
            "bullet4": "未分配：临时的存放区，仍须在每种模式中检查。",
            "body": "相比许多策略相同的房间，更建议使用少量以行为为重点的区域。",
            "example": "如果某一扇窗需要与“外围”的其余部分不同的行为，请使用模式传感器排除项，或者仅在差异是有意的并且会被维护时，才使用单独的区域。"
          }
        },
        "intro": "将受管传感器整理成命名的保护分组，并了解区域的更改如何影响已布防的模式。",
        "safetyNote": "区域用于组织警报决策；它们不会取代传感器的启用、模式排除项或每种模式的时间设置。",
        "modeReviewWarning": "重要：在任何区域成员、重命名或删除的更改之后，请检查每一种已启用的模式。新的或未分配的区域策略可能默认处于活动状态，并且已删除区域的时间引用可能会保留在已保存的模式数据中，直到该模式被更新。"
      },
      "sensorAlerts": {
        "severity": {
          "info": "信息",
          "warning": "警告",
          "critical": "严重",
          "emergency": "紧急"
        },
        "snapshot": {
          "total": "规则",
          "enabled": "已启用的规则",
          "recent": "最近的提醒",
          "disabled": "已停用的规则",
          "scheduled": "已计划的规则",
          "severity": "默认严重级别"
        },
        "related": {
          "rules": "打开规则",
          "zones": "打开区域",
          "sensors": "打开传感器",
          "recent": "打开最近的提醒",
          "notifications": "打开通知",
          "messageEditor": "打开消息编辑器",
          "history": "打开通知历史",
          "settings": "打开传感器提醒设置"
        },
        "sections": {
          "tutorials": {
            "title": "12. 教程",
            "bullet1": "确认“测试”出现在通知历史中。",
            "bullet3": "在冷却时间内重复一次，并验证没有发送第二条提醒。",
            "bullet4": "使用一个简短的临时计划窗口，来验证窗口内和窗口外的行为。",
            "bullet2": "确认真实的激活同时出现在通知历史和“最近的提醒”中。",
            "example": "对于信箱触点，请选择该触点来源、信息严重级别、“始终”、一台个人设备，并关闭清除通知。",
            "body": "请从一个低风险的来源和一台已知设备开始。保存一条冷却时间较短、“始终”有效的信息规则，使用“测试”，然后在警报已撤防时进行一次真实的激活。"
          },
          "edgeCases": {
            "title": "14. 边缘情况",
            "bullet1": "已停用或不可用的来源不会产生提醒，也不会改变警报状态。",
            "bullet2": "区域成员的变化会在运行时生效；空的或已删除的区域无法触发。",
            "bullet3": "已删除的目标或空的分组可能不留下任何已启用的目的地，因此不会声称已发送。",
            "warning": "已布防的警报可能会按其常规的模式策略，独立处理同一个来源。",
            "bullet4": "通知失败绝不会改变警报状态，其他已解析的设备仍会被依次尝试。",
            "bullet5": "规则、设置、“最近的提醒”和冷却时间戳都持久保存在传感器提醒存储中；保留期清理仍然适用。",
            "body": "受管事件会被作为活动来评估；明确的不活动事件和不活动状态会被忽略。Home Assistant 二进制传感器仅在从不活动值真正转换为已配置的活动值时才触发，而不是在处于活动状态期间持续触发。"
          },
          "events": {
            "title": "11. Home Assistant 事件",
            "warning": "请避免反复更改同一个来源的自动化循环。请添加条件和合适的冷却时间。",
            "bullet2": "它面向高级的 Home Assistant 自动化。若要从 RUBISE 自身运行操作，请将规则关联到一个警报响应；传感器提醒不会运行任何其他操作。",
            "bullet1": "该事件包含经过清理的规则、来源、传感器、区域、严重级别、计划和目标元数据（如有）。",
            "body": "当全局事件发布和规则的事件选项都已启用时，RUBISE 会在记录符合条件的提醒之后，触发 rubise_home_alarm_sensor_alert。"
          },
          "uses": {
            "title": "13. 常见用途",
            "bullet4": "大门：触点，始终，30 秒冷却时间。",
            "bullet3": "药柜：触点，始终，看护人的设备，警告。",
            "bullet1": "后棚屋：移动，始终，所有者的设备，警告，5 分钟冷却时间。",
            "bullet2": "独立车库：区域，22:00-07:00，安防分组，警告，2 分钟冷却时间。",
            "bullet5": "冷冻柜门：仅在达到所需的打开时长之后才会激活的模板二进制传感器。",
            "body": "请选择与重复活动的代价相匹配的严重级别和冷却时间，而不是与房间名称的重要性相匹配。"
          },
          "recent": {
            "title": "9. 最近的提醒",
            "bullet1": "它不是警报历史、通知历史，也不是永久的审计存储。",
            "bullet2": "保留天数和最大条目数在“设置”中控制，并会自动清理。",
            "bullet3": "“清除最近的提醒”只会移除此动态，而不会移除规则、传感器、冷却时间戳、警报历史或通知历史。",
            "body": "“最近的提醒”是一个简短的运行时动态，记录通过了来源匹配、计划、冷却时间和目标解析的真实传感器提醒触发。它可能显示规则、来源、区域、严重级别、目标摘要和时间。"
          },
          "testing": {
            "title": "15. 安全测试",
            "bullet1": "请使用一台测试设备，以及信息或警告的严重级别。",
            "bullet4": "请在跨夜计划的开始、午夜和结束前后进行测试。",
            "bullet3": "在冷却时间之内和之后分别重复，以验证抑制的边界。",
            "bullet2": "在已撤防时，激活该来源，并确认主警报保持“已撤防”。",
            "bullet5": "只有在检查了警笛、升级、响应和可靠的撤防方式之后，才测试已布防的交互。",
            "warning": "在测试严重、紧急或已布防警报的行为之前，请提醒可能会收到安防通知的人。",
            "body": "请先测试路由，然后在受控的环境中依次测试真实的激活、冷却时间、计划，最后测试与警报的交互。"
          },
          "creating": {
            "title": "4. 创建规则",
            "bullet2": "选择信息、警告、严重或紧急的严重级别。",
            "bullet1": "选择一个或多个已启用的通知设备或分组。",
            "bullet3": "选择“始终”、“按计划”或“已停用”，并配置冷却时间。",
            "bullet4": "可选的控制包括一个 Home Assistant 事件，以及来源类型支持时的仅提醒放置。",
            "bullet5": "保存，然后使用“测试”来验证路由和消息渲染，而无需模拟传感器状态变化。",
            "example": "像“后棚屋活动”这样清晰的名称，比设备型号或内部实体 ID 更容易诊断。",
            "body": "打开“规则”，选择“添加提醒规则”，为其起一个基于用途的名称，然后选择“受管传感器”、“Home Assistant 二进制传感器”或“区域”，并选择确切的来源。"
          },
          "troubleshooting": {
            "title": "16. 故障排除",
            "bullet4": "时间错误：请验证 Home Assistant 的时区、其 12/24 小时偏好，以及跨夜的开始日期。",
            "bullet5": "区域规则停止了：请确认该区域仍然存在，并且包含已启用的传感器。",
            "bullet2": "没有最近的条目：该事件未通过匹配、计划、冷却时间或目标解析。",
            "bullet6": "缺少 HA 事件：请同时启用全局传感器提醒事件和规则的事件选项。",
            "bullet1": "有最近的条目但手机没有通知：请检查通知历史和设备的送达行为。",
            "bullet3": "提醒过多：请延长冷却时间、缩小计划范围，或使用能感知时长的模板二进制传感器。",
            "body": "如果“测试”可用但真实的活动不行，请按顺序检查全局启用、规则、来源状态转换、计划、冷却时间、来源启用、当前的区域成员和目标可用性。"
          },
          "alertOnly": {
            "title": "8. 仅提醒的传感器",
            "bullet3": "移动传感器会改变其常规的模式和区域行为。",
            "bullet1": "“仅提醒”是传感器的组织方式选择，而不是通知开关。",
            "warning": "在确认仅提醒的移动之前，请检查模式和区域成员。",
            "bullet2": "它不适用于 Home Assistant 二进制传感器规则，也不直接适用于区域规则。",
            "body": "受支持的受管传感器规则可以将传感器移入专用的仅提醒区。该传感器对传感器提醒仍保持启用，但不会通过该区域分配触发主警报。"
          },
          "targets": {
            "title": "5. 目标和严重级别",
            "bullet1": "信息适用于例行的活动。",
            "bullet2": "警告用于需要关注的活动。",
            "bullet3": "严重和紧急可以选择更强的设备行为，应有意地使用。",
            "bullet4": "通知历史记录实际的每台设备的送达尝试；“最近的提醒”只是传感器提醒的触发动态。",
            "warning": "以严重或紧急的严重级别发出的例行移动，可能会产生为该设备配置的声音或音量覆盖行为。",
            "body": "规则会将其所选的分组和设备解析为当前已启用的通知设备。分组使用其当前的成员。如果没有已启用的目标被解析出来，RUBISE 不会发送，也不会创建成功的“最近的提醒”触发记录。"
          },
          "overview": {
            "title": "1. 传感器提醒的作用",
            "bullet1": "它们不会布防或撤防警报。",
            "bullet2": "它们不会进入“进入延迟”或“已触发”。",
            "bullet3": "它们不会激活警笛、警报响应或配方。",
            "bullet4": "通知设备的送达设置和消息编辑器的行为仍然适用。",
            "body2": "在尝试真实发送之后，RUBISE 会存储一条经过清理的“最近的提醒”条目，并可能触发一个可选的 Home Assistant 事件。",
            "example": "请对棚屋、大门、信箱、橱柜、冷冻柜门、工作间、储藏室，或其他值得了解却不应视为入侵的活动，使用传感器提醒。",
            "body": "当所选的二进制活动来源变为活动状态时，即使 RUBISE Home Alarm 处于已撤防状态，传感器提醒也会通知你。匹配的规则会在发送之前，检查其计划、每个来源的冷却时间和已启用的通知目标。"
          },
          "sources": {
            "title": "3. 来源和规则类型",
            "bullet2": "区域规则存储区域 ID，并在运行时解析当前成员。",
            "bullet3": "将传感器移入或移出所选区域，会改变其区域规则所监视的内容。",
            "bullet4": "空的、已删除的或无效的区域无法产生提醒，需要检查配置。",
            "bullet1": "数值型实体不会被直接监视；请先创建一个 Home Assistant 阈值或模板二进制传感器。",
            "example": "冰柜温度高于限值：数值传感器 -> Home Assistant 阈值二进制传感器 -> 传感器提醒规则。",
            "body": "受管传感器规则监视 RUBISE 受管的来源，包括受支持的 RF Bridge、MQTT、ESPHome、Home Assistant 和自定义传感器。Home Assistant 二进制传感器规则监视所选的 binary_sensor 实体。区域规则监视所选 RUBISE 区域的当前成员。"
          },
          "settings": {
            "title": "10. 传感器提醒设置",
            "bullet2": "默认值会填充新的或不完整的规则值；它们不会改变主警报模式。",
            "bullet3": "这些设置不会改变进入延迟、触发提醒、警笛或警报通知规则。",
            "bullet1": "在已存储的情况下，规则专属的目标、严重级别、冷却时间、计划和事件设置优先。",
            "body": "“设置”包含传感器提醒的默认值和运行时动态的限制：默认分组、严重级别、冷却时间、自动的 Home Assistant 时间、Home Assistant 事件策略，以及“最近的提醒”的保留期和最大条目数。"
          },
          "schedules": {
            "title": "6. 计划和时间窗口",
            "example": "独立车库：工作日 22:00-06:00，周末 23:00-08:00。",
            "bullet1": "多个窗口可以覆盖不同的工作日和周末时段。",
            "bullet3": "夏令时的变化遵循 Home Assistant 提供的时区数据。",
            "bullet2": "会自动使用 Home Assistant 当前的时区；无效的平台时区在运行时会安全地回退到 UTC。",
            "body2": "像周一 22:00 到 06:00 这样的跨夜窗口，从周一晚上开始，并持续到周二早晨。所选的日期是开始日期。",
            "body": "“始终”允许任何时间的活动。“按计划”仅允许已保存的时间窗口之内的活动。“已停用”会保留规则，但永远不让它触发。"
          },
          "limits": {
            "title": "17. 限制和 Home Assistant 自动化",
            "bullet2": "对于任意服务、脚本、重试、分支或设备控制，请使用 Home Assistant 自动化。",
            "bullet3": "对于入侵状态、进入延迟、警笛、响应、提醒和升级，请使用主警报。",
            "bullet1": "对于数值、时长或复合条件，请使用 Home Assistant 阈值或模板二进制传感器。",
            "bullet4": "请将传感器提醒保留给简洁的活动感知，使其具有可预测的计划、冷却时间、目标和严重级别。",
            "body": "传感器提醒有意只监视二进制活动，并提供仅用于通知的路由。它们不是通用的自动化引擎。"
          },
          "cooldown": {
            "title": "7. 冷却时间和重复活动",
            "bullet4": "清除“最近的提醒”不会重置规则的冷却时间戳。",
            "bullet1": "冷却时间内的活动会被丢弃，而不是排队等待以后送达。",
            "bullet2": "当经过的时间大于或等于冷却时间时，该次激活符合条件。",
            "bullet3": "冷却时间的时间戳会在目标被解析且通知尝试完成之后更新。",
            "example": "冷却时间为 60 秒时，在 12:00:00 的提醒之后，12:00:20 的活动会被抑制；12:01:00 的活动则可能符合条件。",
            "body": "冷却时间按每条规则和每个触发来源检查。在区域规则中，一个传感器的冷却时间不会自动抑制同一区域中的另一个传感器。"
          },
          "comparison": {
            "title": "2. 传感器提醒与主警报的对比",
            "bullet1": "同一个物理传感器可以同时参与这两个系统。",
            "bullet2": "当传感器在已布防的模式中符合条件时，传感器提醒绝不会抑制正常的警报触发。",
            "bullet3": "将传感器添加到每种模式中，就构成了入侵检测；而添加提醒规则，则只会报告符合条件的活动。",
            "warning": "测试同时属于某个活动警报区域的传感器时，请预期会出现两种结果，并为警笛、升级和警报通知做好准备。",
            "body": "主警报根据当前的布防模式保护活动的区域，并且可以进入“进入延迟”或“已触发”。传感器提醒是独立的、仅用于通知的规则，拥有自己的来源、计划、目标、严重级别和冷却时间。"
          }
        },
        "title": "传感器提醒帮助",
        "openAria": "打开传感器提醒帮助",
        "intro": "了解仅用于通知的传感器和区域监控如何工作，而不改变主警报状态。",
        "safetyNote": "传感器提醒可以在警报已撤防时发出通知，但它们绝不会布防、撤防、启动进入延迟、触发警笛或运行警报响应。"
      },
      "sosDuress": {
        "title": "SOS／胁迫帮助",
        "intro": "了解紧急档案、PIN、事件、通知、智能警报卡片控制、硬件来源和安全测试。",
        "openAria": "打开 SOS 和胁迫帮助",
        "safetyNote": "SOS 和胁迫可以联系受信任的人、创建持久的紧急事件，或触发常规警报。在任何人依赖之前，请检查每种行为和送达目标。",
        "snapshot": {
          "enabled": "紧急流程",
          "incident": "当前的事件",
          "targets": "直接路由",
          "sources": "已启用的来源",
          "repeat": "重复策略",
          "escalation": "升级"
        },
        "related": {
          "devices": "打开通知设备",
          "messageEditor": "打开消息编辑器",
          "history": "打开通知历史",
          "alarmCard": "打开警报卡片设置",
          "esphome": "打开 ESPHome 管理器",
          "users": "打开用户和凭据",
          "system": "打开系统设置",
          "alarmHistory": "打开警报历史"
        },
        "sections": {
          "overview": {
            "title": "1. 什么是 SOS／胁迫",
            "body": "SOS／胁迫是 RUBISE 的紧急专用工作流。它会创建一个单独的、持久的事件，其带有紧急档案、行为、来源、通知路由和事件生命周期。",
            "body2": "它可以独立于常规警报，也可以有意进入常规的“已触发”路径。由所选的行为决定出现哪种效果。",
            "bullet1": "胁迫用于被迫撤防的隐蔽情形。",
            "bullet2": "SOS 用于明确的紧急求助或立即需要帮助的情形。",
            "bullet3": "即使常规警报看起来平静，或之后改变了状态，处于活动状态的事件仍然可以被单独查看。",
            "example": "专用的紧急按钮可以创建可见的 SOS 事件，而胁迫 PIN 则可以在看似正常的撤防过程中创建隐蔽的事件。"
          },
          "separation": {
            "title": "2. 为什么它与警报是分开的",
            "body": "常规的警报状态回答的是房产处于已撤防、布防中、等待中、已布防还是已触发。紧急事件回答的是有人是否报告了 SOS 或胁迫，以及响应人员是否已确认或解除。",
            "bullet1": "“仅事件”可以在不改变警报状态的情况下发出通知并进行审计。",
            "bullet2": "静默胁迫可以在事件保持活动期间产生其隐蔽的效果。",
            "bullet3": "“触发警报”会有意同时创建紧急事件和常规的警报触发。",
            "warning": "请勿将平静的或“已撤防”的警报界面，视为不存在胁迫事件的证明。"
          },
          "comparison": {
            "title": "3. 胁迫与 SOS",
            "body": "档案表达的是激活的含义。胁迫优先考虑隐蔽；SOS 优先考虑可见的紧急响应。任一档案都可以与兼容的行为搭配，但搭配应符合真实的使用场景。",
            "bullet1": "胁迫档案：被迫交互、隐蔽上报、受信任的收件人，默认为低调的界面。",
            "bullet2": "SOS 档案：明确的紧急求助、可见的事件、紧急通知，以及可选的警报触发。",
            "bullet3": "请为这两种档案使用不同的 PIN 和标识清晰的硬件来源。",
            "warning": "请勿将隐蔽的胁迫工作流配置为广播可见的提示，这可能会使人面临更大的风险。"
          },
          "behaviors": {
            "title": "4. 行为模式",
            "body": "每次激活都使用由后端掌管的四种行为模式之一。",
            "bullet1": "静默胁迫：创建隐蔽的事件，发送受信任的通知，并应用已配置的、看起来平静的效果。",
            "bullet2": "响亮紧急报警：创建可见的紧急事件，并可搭配警笛或紧急操作。",
            "bullet3": "仅事件：创建事件并发出通知，而不改变常规的警报状态。",
            "bullet4": "触发警报：创建事件并进入常规的警报触发管道，包括其响应和警报通知。",
            "warning": "“触发警报”可以同时产生 SOS／胁迫通知和常规的“警报已触发”通知。请测试这两条路由。"
          },
          "pins": {
            "title": "5. PIN、默认值和锁定",
            "body": "胁迫激活、SOS 激活和事件控制使用各自独立的 PIN 设置。原始的 PIN 值绝不会由本指南显示、由配置 API 返回，或包含在通知和事件中。",
            "bullet1": "出厂的胁迫 PIN 是 000000。请在实际使用前更改它；在默认配置中，胁迫 PIN 支持默认为启用。",
            "bullet2": "出厂的 SOS PIN 是 111111。SOS PIN 支持默认为停用。",
            "bullet3": "出厂的事件控制 PIN 是 222222。事件控制默认为停用，并且无法激活 SOS。",
            "bullet4": "默认的紧急 PIN 在保留时，需要明确的测试确认。",
            "bullet5": "根据策略，在常规的 PIN 锁定期间可能仍允许紧急激活。事件控制在锁定期间的访问是单独的设置，默认关闭。",
            "bullet6": "配置更改和受管理员保护的清除，仍遵循配置锁定和后端授权。",
            "warning": "切勿重复使用普通用户 PIN、胁迫 PIN、SOS PIN 或事件控制 PIN。"
          },
          "lifecycle": {
            "title": "6. 事件生命周期",
            "body": "事件会经历“活动”、“已确认”和“已解除”状态。这些状态独立于常规的警报状态。",
            "bullet1": "活动：紧急情况尚未解决，重复提醒或升级可能会继续。",
            "bullet2": "已确认：经授权的人员记录了该事件已被看到；事件尚未解决。",
            "bullet3": "已解除：事件已解决，重复通知停止，并安全地记录解决者。",
            "bullet4": "事件处于活动状态期间的重复激活，会更新该活动事件，而不会创建无关的常规警报状态。",
            "bullet5": "最近的事件列表是供查看的界面；审计和警报历史才是持久的证据界面。",
            "warning": "“已确认”并不意味着安全，也不自动意味着“已解除”。"
          },
          "notifications": {
            "title": "7. 通知、重复和升级",
            "body": "SOS／胁迫使用常规的通知引擎，包括每台设备的语言、严重级别行为、送达行为、直接设备、分组、消息编辑器模板和通知历史。",
            "bullet1": "重复可以停用，也可以持续到确认，或持续到解除。",
            "bullet2": "默认的重复间隔是五分钟；运行时验证强制要求最少 30 秒。",
            "bullet3": "启用该策略时，确认会停止提醒。解除则始终会停止该活动事件的重复。",
            "bullet4": "升级是可选的，默认停用。它只会在事件于配置的延迟之后仍未解决时运行。",
            "bullet5": "只有当升级策略明确这样规定时，确认才会停止升级；解除则会停止升级。",
            "bullet6": "通知历史将每台设备的尝试记录为“已接受”、“失败”、“已跳过”、“待处理”或“已中断”，而不声称有人已收到。",
            "warning": "请只选择受信任的收件人。紧急消息可能会泄露发生了事件或隐蔽的胁迫事件。"
          },
          "incidentControl": {
            "title": "8. 确认和解除",
            "body": "面板和智能警报卡片的控制使用后端的授权标志。根据策略，某项操作可能直接可用、需要事件控制 PIN，或需要管理员 PIN。",
            "bullet1": "“确认”记录有人看到了该事件，并可在配置后停止提醒。",
            "bullet2": "“解除”会解决该事件，停止重复通知，并记录是谁解决的。",
            "bullet3": "“需要管理员才能解除”默认为启用。",
            "bullet4": "可选的事件控制 PIN 可以配置为用于确认、解除，或先确认再解除。",
            "bullet5": "事件控制 PIN 的输入只在 SOS／胁迫事件处于活动状态时才有效，并且本身不会触发 SOS。",
            "warning": "请勿仅仅为了让通知安静下来而解除事件。请先确认紧急情况已经解决。"
          },
          "sources": {
            "title": "9. 紧急来源",
            "body": "专用的来源记录可以将受管传感器或硬件信号标识为胁迫或 SOS，并选择其行为。来源可以由受支持的 RF Bridge、MQTT、Home Assistant、ESPHome 或受管传感器路径提供。",
            "bullet1": "“仅紧急”会将该来源排除在常规警报的参与之外。",
            "bullet2": "“同时作为警报传感器”让该来源在紧急激活之外，仍可参与常规的模式评估。",
            "bullet3": "已停用、缺失、未知或无效的来源不会获得紧急权限。",
            "bullet4": "保留的 MQTT 扫描或未知的凭据，会被其自身的安全路径拒绝，并且不会变成紧急 PIN 尝试。",
            "warning": "对于专用的紧急或隐蔽输入，请使用“仅紧急”，除非有意需要常规的入侵行为。"
          },
          "smartCard": {
            "title": "10. 智能警报卡片设置",
            "body": "警报卡片设置控制事件的可见性、可选的操作、可见的 SOS 长按按钮和隐藏的手势。这些是呈现和输入控制；后端仍会验证每个请求。",
            "bullet1": "可见的 SOS 事件默认开启；低调的胁迫事件默认隐藏。",
            "bullet2": "“确认”和“解除”控件默认开启，但只有在事件和后端策略允许时才会出现。",
            "bullet3": "可见的 SOS 按钮默认关闭。启用后，它使用经过确认的长按，默认为三秒。",
            "bullet4": "隐藏的紧急操作默认关闭，可以使用左上、右上、左下或右下角的长按、长按“撤防”，或长按所选的 PIN 按钮。",
            "bullet5": "隐藏的长按默认为三秒，并且可以要求一个确认步骤。",
            "bullet6": "受 PIN 保护的可操作控件，在以后使用时，仍受当前事件状态和授权的约束。",
            "warning": "隐藏的手势并不是靠隐蔽来换取安全。请在每种手机和平板电脑布局上测试意外激活的风险。"
          },
          "hardware": {
            "title": "11. ESPHome 和硬件面板",
            "body": "受管的 ESPHome 面板和其他已配置的集成，可以通过 RUBISE 常规的紧急管道提交 SOS／胁迫意图。面板提供意图；RUBISE 负责身份、授权、行为、事件创建和通知路由。",
            "bullet1": "请勿在生成的 YAML、MQTT 主题、日志或按钮标签中放入真实的 PIN、标签或凭据机密。",
            "bullet2": "请对 SOS、胁迫、确认和解除操作使用不同的控件和有意的长按行为。",
            "bullet3": "在依赖硬件之前，请确认其离线、重新连接、重复按下和服务不可用时的行为。",
            "bullet4": "硬件的成功指示必须反映后端的结果，而不仅仅是本地按钮被按下。",
            "example": "墙面紧急按钮会提交一个 SOS 意图。RUBISE 创建事件，并通过受管面板的路径返回已接受或已拒绝的结果。"
          },
          "events": {
            "title": "12. Home Assistant 事件",
            "body": "高级自动化可以监听经过清理的生命周期事件，而不会收到 PIN 或凭据机密。",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "自动化不得假定某个事件已经过人工查看。请添加明确的条件，避免循环，并保持“已确认”和“已解除”之间的区别。"
          },
          "uses": {
            "title": "13. 建议的用途",
            "body": "仅在持久的事件和有意的响应路径有价值的情形下，才使用紧急档案。",
            "bullet1": "使用唯一的胁迫 PIN 和受信任的私人收件人，进行隐蔽的被迫撤防上报。",
            "bullet2": "创建可见 SOS 事件的、有意按下的紧急按钮。",
            "bullet3": "在不适合触发常规警报时，使用“仅事件”的医疗或求助按钮。",
            "bullet4": "通过“触发警报”，有意触发警笛和常规警报的紧急输入。",
            "bullet5": "带有明确的确认和解除控件、供获授权的响应人员使用的受管墙面面板。"
          },
          "unsafeUses": {
            "title": "14. 应避免的不安全用法",
            "body": "不应将紧急行为附加到例行的、嘈杂的或含糊不清的控件上。",
            "bullet1": "除受控测试之外，请勿使用容易猜到的默认 PIN。",
            "bullet2": "请勿将隐蔽的胁迫通知发送到不受信任的、共享的或显眼展示的设备。",
            "bullet3": "在没有强力过滤和明确理由的情况下，请勿将普通的移动传感器用作紧急输入。",
            "bullet4": "请勿让一次意外的轻触就创建紧急情况；请使用有意的长按或受保护的硬件。",
            "bullet5": "请勿假定确认就能解除危险，或通知被接受就证明有人看到了。",
            "bullet6": "在没有经过验证的安全流程的情况下，请勿创建会自动解除事件的 Home Assistant 自动化。"
          },
          "setup": {
            "title": "15. 完整的设置教程",
            "body": "从通知送达入手，由内而外构建紧急工作流，然后在所有相关人员都知道这是测试的情况下，测试每一层。",
            "bullet1": "添加并测试受信任的通知设备、分组、语言和送达行为。",
            "bullet2": "启用 SOS／胁迫，并为胁迫和 SOS 分别选择默认行为。",
            "bullet3": "更改你计划使用的每一个紧急 PIN；让未使用的 PIN 类型保持停用。",
            "bullet4": "选择重复和升级的停止策略，并验证其目标。",
            "bullet5": "有意地配置事件控制和管理员解除的策略。",
            "bullet6": "添加专用的紧急来源，并决定是“仅紧急”还是“同时作为警报传感器”。",
            "bullet7": "如有需要，请配置智能警报卡片的可见性、控件、长按和隐藏的手势。",
            "bullet8": "配置并验证 ESPHome 或硬件的意图，且不嵌入机密。",
            "bullet9": "发送送达测试，然后创建、确认并解除一个带有标记的测试事件。",
            "bullet10": "在宣布该工作流就绪之前，请查看通知历史、警报历史和配置审计日志。",
            "warning": "测试之前请告知每一位收件人。“响亮紧急报警”和“触发警报”可能会激活真实的家庭响应。"
          },
          "testing": {
            "title": "16. 安全测试教程",
            "body": "在测试可见的紧急按钮或常规的警报触发之前，请先从通知和“仅事件”开始。",
            "bullet1": "确认警报处于“已撤防”，并且有可靠的管理员凭据可用。",
            "bullet2": "使用面板的送达测试，并在通知历史中验证每台目标设备。",
            "bullet3": "创建一个“仅事件”测试，验证其为“活动”，确认它，验证其为“已确认”，然后解除它。",
            "bullet4": "使用较短而安全的间隔，测试“重复直到确认”和“重复直到解除”，然后恢复预期的间隔。",
            "bullet5": "每次只测试一个硬件或卡片来源，并验证其档案、行为、来源标签和事件可见性。",
            "bullet6": "只有在此之后，才在警笛和响应受控的情况下，测试“静默胁迫”、“响亮紧急报警”或“触发警报”。",
            "warning": "切勿进行未经通知的胁迫或紧急测试。紧急收件人可能会把该事件当作真实情况来响应。"
          },
          "edgeCases": {
            "title": "17. 边缘情况",
            "body": "当配置、身份、状态或送达不完整时，紧急处理仍保持保守。",
            "bullet1": "确认可能会停止提醒，但事件仍未解决。",
            "bullet2": "除非启用了“确认时停止”选项，否则升级可能会在确认之后继续。",
            "bullet3": "通知服务失败不会抹去或解除事件。",
            "bullet4": "“触发警报”可以同时产生紧急和常规“警报已触发”两个通知流。",
            "bullet5": "除非明确启用，否则卡片会隐藏低调的胁迫事件，但它们在后端仍处于活动状态。",
            "bullet6": "已停用的事件控制 PIN，无法从常规键盘进行确认或解除。",
            "bullet7": "除非单独启用，否则在常规锁定期间，事件控制的访问会被拒绝。",
            "bullet8": "清除最近的界面条目，不会删除审计或警报历史的证据。",
            "bullet9": "重复的或反复的激活，会更新活动的紧急上下文，而不会授权无关的操作。",
            "bullet10": "配置锁定保护设置的更改，但不能取代运行时的紧急授权。"
          },
          "troubleshooting": {
            "title": "18. 故障排除",
            "body": "请按顺序追踪该工作流：全局启用、来源或 PIN、所选的行为、活动事件、目标解析、每台设备的送达，以及事件控制授权。",
            "bullet1": "没有事件：请确认 SOS／胁迫、PIN 或来源及其档案已启用。",
            "bullet2": "有事件但手机没有消息：请检查已配置的目标、通知设备和通知历史。",
            "bullet3": "卡片上看不到胁迫：低调的事件默认隐藏；请安全地检查卡片的显示设置。",
            "bullet4": "缺少“确认”或“解除”：请检查卡片的可见性，以及后端的 can_acknowledge 和 can_clear 策略。",
            "bullet5": "要求输入管理员 PIN：解除默认受管理员保护。",
            "bullet6": "确认之后仍在重复：可能已将重复配置为持续到解除，或“确认时停止”已关闭。",
            "bullet7": "缺少升级事件：请验证升级已启用、延迟已过、事件仍未解决，并且已启用事件发出。",
            "bullet8": "硬件按下被拒绝：请检查受管面板的结果和后端日志；不要只相信本地 LED。"
          },
          "security": {
            "title": "19. 安全和隐私边界",
            "body": "RUBISE 将紧急授权和事件状态保存在后端。本指南及其实时摘要是只读的，绝不会显示已配置的 PIN、原始标签、凭据别名、操作令牌或通知凭据。",
            "bullet1": "PIN 通过受保护的后端路径进行验证，不会返回到面板。",
            "bullet2": "通知和事件包含经过清理的上下文，而不是原始凭据。",
            "bullet3": "事件和审计记录会在可用时标识安全的操作者和来源，而不暴露机密。",
            "bullet4": "只有获授权的配置用户，才应访问紧急设置、实时的事件详情和送达目标。",
            "bullet5": "在家庭之外分享备份、诊断信息、MQTT、ESPHome 和自动化输出之前，请先检查它们。",
            "warning": "SOS／胁迫是本地的安全辅助工具，而不是受监控的紧急服务。请确认在你所在的地区如何联系真正的救援。"
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "打开模式",
          "sensors": "打开传感器",
          "alarmHistory": "打开警报历史",
          "alarmScheduler": "打开警报计划器",
          "alarmReactions": "打开警报响应",
          "actionSchedules": "打开操作计划",
          "smartArm": "打开智能布防触发器",
          "vacationSchedules": "打开度假计划",
          "notificationHistory": "打开通知历史",
          "phoneDeparture": "打开手机离开设置",
          "tags": "打开标签"
        },
        "title": "配方帮助",
        "snapshot": {
          "current": "当前视图",
          "reactions": "已启用的响应",
          "alarmSchedules": "已启用的警报计划",
          "smartArm": "已启用的智能布防规则",
          "actionSchedules": "已启用的操作计划",
          "vacationSchedules": "已启用的度假计划"
        },
        "sections": {
          "edgeCases": {
            "title": "15. 边缘情况",
            "bullet3": "重启不会补跑错过的时间回调。",
            "bullet1": "已删除或不可用的实体会使其操作被阻止或失败，而不是靠猜测。",
            "bullet2": "重叠的计划可能同时执行，除非它们的模式限制或时间阻止了这一点。",
            "bullet5": "重复的回调会尽可能受到保护，但相互独立的配方仍然彼此独立。",
            "body": "当配置或 Home Assistant 状态意外变化时，运行时检查会有意保持保守。",
            "bullet4": "除非当前的警报状态为“已撤防”，否则全局布防保护会拒绝每一个布防请求。"
          },
          "overview": {
            "title": "1. 配方的作用",
            "bullet3": "警报响应会在所选的警报生命周期状态出现时，运行操作。",
            "bullet1": "警报计划器会在配置的时间请求布防，或可选的撤防操作。",
            "bullet4": "操作计划和度假计划会运行已注册的 Home Assistant 操作，或安全的兼容性事件。",
            "bullet2": "智能布防触发器会在传感器或在家规则通过其保护措施之后，请求布防。",
            "body": "配方提供常见的、以警报为中心的编排，而无需为每一项例行任务都单独创建一个 Home Assistant 自动化。"
          },
          "alarmScheduler": {
            "title": "5. 警报计划器",
            "warning": "测试某条警报计划器记录，可能会布防或撤防真实的警报。",
            "bullet2": "计划撤防有意设为需要主动选择，因为它会降低安全性。",
            "bullet3": "常规的模式可用性、传感器检查、授权和当前状态保护仍然适用。",
            "bullet1": "名称、启用状态、操作、时间、星期、PIN 策略、冷却时间和可选的成功操作，共同定义每一条记录。",
            "body": "警报计划器会通过常规的警报管道，发送“在家布防”、“离家布防”、“夜间布防”、“度假布防”、“自定义旁路布防”，或明确允许的“撤防”请求。"
          },
          "alarmReactions": {
            "title": "8. 警报响应",
            "bullet2": "操作通过共享的操作执行器按顺序运行。",
            "bullet1": "标签用于说明该例行任务；所选的状态标记则定义它何时运行。",
            "warning": "当响应的操作可能产生另一个所选的生命周期事件时，请防止循环。",
            "bullet3": "除非其已配置的操作明确调用警报服务，否则响应不会直接改变警报状态。",
            "body": "当警报进入所选的生命周期状态之一时，警报响应会运行其操作列表，这些状态包括已布防、已撤防、已触发、等待中，或已配置的 SOS 状态。"
          },
          "actionSchedules": {
            "title": "9. 操作计划",
            "bullet2": "跨夜的结束操作会在次日运行。",
            "warning": "“测试”会针对真实的 Home Assistant 目标执行已配置的操作。",
            "bullet3": "只有已配置的结束操作才会运行；RUBISE 不会推断如何撤销每一次服务调用。",
            "bullet1": "名称、启用状态、星期、开始和结束时间，以及可选的警报模式限制，共同控制其是否符合条件。",
            "body": "操作计划会在固定时间运行开始操作列表，并可在时间范围结束时运行结束操作。"
          },
          "troubleshooting": {
            "title": "17. 故障排除",
            "bullet5": "重复的操作：请查找重叠的配方和 Home Assistant 自动化。",
            "bullet1": "没有下次运行：请检查启用状态、星期、时间和计划器状态。",
            "bullet4": "本地时间错误：请检查 Home Assistant 的时区和面板的时钟显示设置。",
            "bullet3": "操作失败：请确认目标仍然存在，并且服务或事件数据有效。",
            "bullet2": "布防被阻止：请检查当前的警报状态、模式可用性、PIN 策略、传感器和条件。",
            "body": "当配方没有运行时，请按顺序追踪其已保存的启用状态、计划或触发器、运行时保护措施、目标解析和上次结果。"
          },
          "scheduleConcepts": {
            "title": "4. 计划概念",
            "bullet3": "模式限制会在执行时检查。",
            "bullet1": "“已启用”和星期设置必须都允许运行。",
            "warning": "在依赖无人值守的计划之前，请检查 Home Assistant 的时区。",
            "bullet4": "重启或中断期间错过的运行不会被自动补跑。",
            "bullet2": "跨夜的范围从所选日期开始，到次日早晨结束。",
            "body": "计划使用 Home Assistant 的本地时间。即使面板显示的是 12 小时制时钟，存储的时间仍保持 24 小时制。"
          },
          "smartArm": {
            "title": "6. 智能布防触发器",
            "bullet2": "智能布防仅用于布防，绝不会撤防。",
            "bullet1": "模板只是起点；请检查每个生成的字段。",
            "bullet3": "当规则不再满足条件时，待处理的延迟会被取消。",
            "warning": "请使用稳定的、有意选择的来源，而不是经常抖动或意外激活的传感器。",
            "bullet4": "测试评估器是一次试运行，会报告该规则是否会请求布防。",
            "body": "智能布防会观察已配置的受管传感器，并在其触发条件、延迟、计划、PIN 策略、条件和冷却时间都通过之后，请求一种布防模式。"
          },
          "vacationSchedules": {
            "title": "10. 度假计划",
            "bullet3": "开始和结束操作保持明确，包括跨夜的时间窗口。",
            "warning": "当临时覆盖不再需要时，请停用或清除“手动开启”。",
            "bullet2": "当例行任务不得在其他警报模式下运行时，可以要求仅限度假模式。",
            "bullet1": "“手动开启”是有意的覆盖，并且独立于计算出的计划窗口。",
            "body": "度假计划为只应在选定的日期和时间内运行的例行任务，提供类似日期的重复时间窗口。"
          },
          "examples": {
            "title": "13. 实用示例",
            "bullet1": "使用一条警报计划器记录，在每个工作日的傍晚离家布防。",
            "bullet2": "使用智能布防，在稳定的最终离开传感器关闭之后，请求离家布防。",
            "bullet4": "使用操作计划，在类似日落的固定时间运行照明场景。",
            "bullet3": "使用警报响应，在警报变为“已触发”时打开选定的灯。",
            "bullet5": "在度假模式处于活动状态时，使用度假计划来运行制造有人在家假象的例行任务。",
            "body": "请从一个狭窄的例行任务开始，验证它，然后再添加更多条件或收件人。"
          },
          "statusResults": {
            "title": "12. 状态和结果",
            "bullet1": "“已停用”表示已保存的规则仍然可用，但无法运行。",
            "bullet2": "“已阻止”或“已跳过”说明了为何没有应用所请求的操作。",
            "bullet4": "请使用警报历史和通知历史，查看相关的生命周期和送达证据。",
            "bullet3": "操作结果为成功，表示已配置的管道接受了该请求；请查看目标的 Home Assistant 状态，以了解其最终的情况。",
            "body": "配方行会显示已保存的启用状态和运行时的信息，例如下次运行、上次运行、上次结果、待处理的延迟、就绪、已阻止、已跳过或已停用。"
          },
          "safeTesting": {
            "title": "16. 安全测试流程",
            "bullet2": "请在可用时使用试运行测试，并阅读每一个阻止原因。",
            "bullet1": "在检查字段和目标时，请保持配方为停用状态。",
            "bullet4": "请验证跨夜的时间、时区、模式限制和重启行为。",
            "bullet5": "只有在其结果和历史都已能理解之后，才启用最终的配方。",
            "bullet3": "对于真实操作的测试，请选择一个无害的目标，并留意 Home Assistant 的状态和日志。",
            "body": "在启用无人值守执行之前，请在受控的时间窗口内，针对一个可观察的目标测试新的例行任务。"
          },
          "actions": {
            "title": "3. 操作类型和安全",
            "bullet1": "优先使用已注册的目标，因为 RUBISE 可以对其进行验证并清楚地描述。",
            "bullet2": "手动实体 ID 适用于未列出的目标，并且必须与 Home Assistant 完全一致。",
            "warning": "手动操作测试可能会切换真实的设备、运行脚本或发出真实的事件。",
            "bullet3": "自定义事件数据必须是有效的 JSON，并且不应包含 PIN、令牌或凭据。",
            "body": "配方操作可以控制已注册的 Home Assistant 目标、调用受支持的服务、激活场景或脚本，或发出自定义事件。"
          },
          "phoneDeparture": {
            "title": "7. 手机离开布防",
            "bullet3": "实时地图仅用于诊断，绝不会决定警报是否可以布防。",
            "bullet2": "通知路由、新鲜度、家区域就绪情况和“不要布防”条件都必须通过。",
            "warning": "Companion 的位置刷新是尽力而为的。过期或不可用的在家数据会被安全地阻止。",
            "body": "手机离开配置档案，以 Home Assistant 人员或设备追踪器的状态，作为在家和外出转换的依据。",
            "bullet1": "配置档案可以监控、发送快速布防提示，或在宽限时间之后请求自动布防。",
            "bullet4": "手机离开绝不会撤防，并且无法更改已处于布防、等待中、布防中、已触发、未知或不可用状态的警报。"
          },
          "haAutomations": {
            "title": "2. 配方与 Home Assistant 自动化",
            "bullet1": "当可见的字段能够描述整个例行任务时，请使用配方。",
            "warning": "除非有意重复执行，否则请避免在两个系统中运行同一个例行任务。",
            "body": "配方是针对常见警报例行任务的、受维护的快捷方式。它们不会取代 Home Assistant 自动化。",
            "bullet2": "对于复杂的分支、模板、数值阈值、重试、较长的操作链，或此处未涵盖的集成，请使用 Home Assistant 自动化。"
          },
          "tests": {
            "title": "11. 测试和手动运行的行为",
            "body": "“测试”在配方的各个区域含义并不相同。",
            "bullet2": "警报计划器的测试遵循常规的警报管道，并且可能改变警报状态。",
            "bullet3": "警报响应、操作计划和度假计划的测试会执行真实的已配置操作。",
            "bullet1": "智能布防规则的测试，以及手机离开的就绪情况或模拟，都是试运行，不会布防。",
            "warning": "测试之前，请确认每个目标，并确保警笛、门锁、门、照明和家庭成员都已做好准备。"
          },
          "limits": {
            "title": "18. 限制和高级指引",
            "bullet2": "它们不会在停机之后补跑错过的计划。",
            "bullet4": "请将高级逻辑移到 Home Assistant 自动化中，并为每个例行任务保留一个明确的负责方。",
            "body": "配方偏重可见的、可预测的例行任务，而不是通用的自动化语言。",
            "bullet1": "它们不提供任意的模板、循环、分支图或有保证的重试。",
            "bullet3": "它们不会推断所有权、撤销操作，或绕过警报授权和安全检查。"
          },
          "connections": {
            "title": "14. 与 RUBISE 其余部分的连接",
            "bullet1": "模式的标签和可用性来自“模式”。",
            "bullet2": "智能布防的来源来自受管传感器及其当前状态。",
            "bullet3": "手机离开的结果和提示，使用已配置的通知设备和分组。",
            "bullet4": "警报历史说明状态转换；通知历史说明发送尝试和回执。",
            "body": "配方会复用现有的模式、传感器、用户、通知、操作目标、历史和规范的警报管道。"
          },
          "tags": {
            "title": "19. 标签",
            "body": "标签是贴纸或打印的代码。有人用手机或警报面板扫描时，它会布防、撤防或执行操作。",
            "bullet1": "标签无法证明是谁扫描的。布防和撤防仍然需要 PIN、个人标签或本人的手机。",
            "bullet2": "请为每个标签选择：在警报面板上任何人都可以执行其操作，还是面板先询问是谁。",
            "bullet3": "如果警报拒绝请求，标签的其他操作也不会执行。",
            "bullet4": "如果标签丢失，请在此更换。保存后，旧贴纸或打印代码将失效。",
            "warning": "任何看到打印代码的人都可以复制它。对于门锁、车库门和大门，请让面板询问是谁。"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "警报计划器",
          "reactions": "警报响应",
          "action_schedules": "操作计划",
          "smart_arm": "智能布防触发器",
          "vacation_schedules": "度假计划",
          "tags": "标签"
        },
        "openAria": "打开配方帮助",
        "intro": "了解 RUBISE 以警报为中心的计划和操作，选择合适的工具，并在没有意外的情况下测试更改。",
        "safetyNote": "部分配方测试会执行真实的操作，警报计划器测试可能会改变警报状态。使用“测试”之前，请阅读测试部分。"
      },
      "devices": {
        "related": {
          "mqtt": "打开 MQTT 管理器",
          "rfBridge": "打开 RF Bridge",
          "sensors": "打开传感器",
          "recipes": "打开配方",
          "esphome": "打开 ESPHome 管理器",
          "alarmSensors": "打开警报传感器",
          "alarmActions": "打开警报操作",
          "eventSources": "打开事件来源",
          "sensorAlerts": "打开传感器提醒",
          "notifications": "打开通知",
          "notificationDevices": "打开通知设备"
        },
        "title": "设备帮助",
        "snapshotTabs": {
          "inputs": "警报传感器",
          "outputs": "警报操作",
          "events": "事件来源",
          "mobile": "通知设备"
        },
        "sections": {
          "edgeCases": {
            "title": "13. 边缘情况",
            "bullet3": "重复的来源：同一个物理传感器的两个绑定可能产生重复的活动。",
            "bullet5": "自定义事件架构变更：在启用警报后果之前，请更新字段映射并重新测试。",
            "warning": "删除 Home Assistant 实体，并不会自动移除 RUBISE 对其受管传感器或操作目标的所有引用。",
            "bullet4": "已恢复的实体：重新连接之前请验证来源所有权，以免将内部镜像误认为外部来源。",
            "bullet2": "设备已移除：在确认没有配方、区域或规则仍引用它之后，请停用或删除其受管的 RUBISE 记录。",
            "bullet1": "实体已重命名：请更新或重新创建绑定；旧的实体 ID 不会在每条已保存的记录中自动变成新的。",
            "body": "实体注册表和物理集成会随时间变化。RUBISE 会保留已保存的配置，因此过时的引用需要有意审查。"
          },
          "alarmSensors": {
            "title": "4. 警报传感器",
            "bullet1": "“创建新传感器”会为该实体分配一个新的受管传感器 ID 和显示名称。",
            "bullet3": "请根据物理行为选择传感器类型，而不仅仅是根据实体名称。",
            "bullet5": "连接之后，请在“传感器”中验证启用状态、绑定和来源所有权。",
            "bullet4": "当活动应当支持传感器提醒，但不触发已布防的警报时，请使用仅提醒。",
            "example": "对于 binary_sensor.front_door，请创建一个“门”传感器，将其分配到“入口”，并在已撤防时测试从关闭到打开的转换。",
            "bullet2": "“关联到现有传感器”会将该实体附加到已经代表同一物理来源的受管记录。",
            "warning": "请勿通过多个实时来源连接同一个物理触点，除非有意处理重复事件。",
            "body": "连接外部 binary_sensor 会创建或关联一个带有 ha_entity_state 绑定的受管 RUBISE 传感器。该绑定会将 Home Assistant 的状态变化转换为用于区域、模式、历史和传感器提醒的规范化活动。"
          },
          "alarmActions": {
            "title": "5. 警报操作",
            "bullet1": "灯和开关通常支持开启、关闭和切换。",
            "bullet4": "解锁和警笛操作被标记为有风险，可能需要确认。",
            "bullet3": "警笛可能提供音调、时长和音量；激活警笛是一项真实的、影响重大的测试。",
            "example": "注册一盏走廊灯，然后在“配方”中使用一个警报响应，仅在“已触发”发生时将其打开。",
            "warning": "“测试”操作可以调用真实的 Home Assistant 服务。测试之前，请提醒住户，并选择一个无害的状态。",
            "bullet5": "手动服务后备属于高级功能，可能无法测试，并且必须使用确切的域、服务和实体 ID。",
            "bullet2": "脚本运行、场景激活、按钮按下、锁上锁或解锁，以及窗帘／卷帘在受支持时打开、关闭或停止。",
            "body": "“警报操作”会注册“配方”在警报事件或计划之后可以控制的目标。功能检测会将每个目标限制为其 Home Assistant 域和功能标志所支持的操作。"
          },
          "eventSources": {
            "title": "6. 事件来源",
            "example": "将 event.doorbell 映射到一个受管的“门铃”传感器，并只接受按下的事件类型。",
            "bullet1": "请将每个来源关联到现有的受管传感器，或创建一个命名清晰的目标传感器。",
            "bullet4": "当来源提供时，不活动的映射可以创建单独的规范化不活动事件。",
            "bullet3": "对于总线事件，映射的传感器 ID 是必需的；缺失或未知的目标会被安全地丢弃。",
            "bullet2": "对于事件实体，当只有部分按下或手势才应计入时，请选择接受的事件类型。",
            "warning": "事件载荷的布局属于来源集成，并且可能会改变。更新该集成之后请进行测试。",
            "body2": "手动的外部事件来源会监听一个确切的 Home Assistant 总线事件名称，并将所选的载荷字段映射为传感器 ID、名称、类型、状态和时间戳。",
            "body": "Home Assistant 事件实体代表一次性发生的情况，例如按钮按下或门铃事件。RUBISE 会检测其时间戳变化，并可以在创建规范化的传感器活动之前，选择性地筛选 event_type 属性。"
          },
          "troubleshooting": {
            "title": "15. 故障排除",
            "bullet7": "视图过期：请检查同步状态，并解决任何可见的未保存更改或冲突。",
            "bullet3": "输入不活动：请确认实体会改变状态，并且受管传感器和绑定已启用。",
            "bullet2": "来源分组错误：请在“传感器”或其来源管理器中检查受管传感器的来源和绑定。",
            "bullet5": "事件被忽略：请确认确切的事件名称、事件类型筛选、传感器 ID 映射和载荷字段。",
            "bullet4": "操作不可用：请检查功能注册表、功能标志、实体可用性和确切的服务。",
            "body": "请沿着从所属集成到 Home Assistant 状态、RUBISE 发现、已保存的绑定、策略和最终操作的链路追踪。",
            "bullet1": "实体缺失：请刷新，确认它存在于 Home Assistant 中，并检查其域是否受相应发现视图支持。",
            "bullet6": "通知缺失：请在“通知”中测试最终的设备，并在通知历史中查看“已接受”、“失败”或“已跳过”。"
          },
          "overview": {
            "title": "1. 设备的作用",
            "bullet2": "警报操作为“配方”注册可控制的 Home Assistant 实体。",
            "bullet1": "警报传感器将活动输入连接到受管传感器管道。",
            "bullet3": "事件来源将 Home Assistant 的一次性事件转换为受管传感器活动。",
            "bullet4": "通知设备注册移动端 notify 服务、手动 notify 服务，或自定义的 Home Assistant 事件目标。",
            "example": "门触点可以在此处被发现，作为警报传感器连接，分配到一个区域，然后由已启用的布防模式进行评估。",
            "body": "“设备”会发现 Home Assistant 中已有的兼容实体，并帮助将其连接到 RUBISE。它不会取代拥有该物理设备的集成。",
            "body2": "引导完成后，请在“传感器”中管理警报传感器记录，在“配方”中管理操作，在“通知”中管理通知路由，并在 MQTT 管理器、RF Bridge 或 ESPHome 管理器中管理特定来源的硬件。"
          },
          "notificationDevices": {
            "title": "7. 通知设备",
            "bullet3": "Notify 实体目标通过受支持的 notify 操作路径，调用已发现的 notify.* 实体。它们适用于公开实体而不是单个服务的集成。",
            "bullet5": "事件输出会触发一个已配置的 Home Assistant 事件，其带有受限的、带版本的封装，供自动化和外部桥接使用；它们不是推送设备。",
            "warning": "Home Assistant 接受 notify 服务调用，并不能证明手机已显示或有人读过该消息。对于其他目标类型，“已接受”同样只确认 Home Assistant 接受了服务、操作或事件请求。",
            "bullet1": "移动应用目标使用 notify.mobile_app_* 服务，并且可以支持操作、平台送达行为和 Companion 回执事件。",
            "bullet4": "旧版 notify 服务目标保留了与已安装的、无法表示为 notify 实体的 notify 服务的兼容性。",
            "bullet2": "HTML5 浏览器推送目标使用 Home Assistant 的 HTML5 notify 服务。浏览器和权限状态会影响送达；仅限 Companion 的回执和移动端操作不可用。",
            "example": "请在此处发现 Companion 手机、HTML5 浏览器目标或 notify 实体；配置并测试该目标，然后只有在需要分组、事件路由、模板或历史时，才打开“通知”。",
            "body": "“通知设备”使用一个共享的 RUBISE 模型来注册送达目标。支持的目标包括 Companion 应用的移动应用服务、HTML5 浏览器推送、notify 实体、旧版 notify 服务和 Home Assistant 事件输出。注册并不会自动将目标添加到每一条通知规则。",
            "bullet8": "在依赖警报、SOS 或传感器提醒的路由之前，请使用目标的“测试”流程，并检查其传输、有效策略和回执结果。",
            "bullet7": "请在此处配置每个目标：启用、语言、默认和严重级别行为、音量覆盖、回执、升级和平台诊断，都使用规范的“通知”配置。",
            "bullet6": "自动发现会记录 Home Assistant 的所有权元数据，并避免悄悄合并仅仅名称相似的目标。",
            "body2": "每个目标都会声明其功能。RUBISE 会保持路由、语言、模板、分组和历史的一致，同时只启用所选传输能够安全支持的功能。",
            "bullet12": "分组、事件路由、模板、升级策略的所有权以及送达历史仍在“通知”中。此页面编辑目标记录，而不会重复这些存储。",
            "bullet10": "HTML5 浏览器目标包含修复、重新检查、集成重新加载、测试和明确的替换指引。服务被接受并不能证明浏览器已显示该通知。",
            "bullet9": "对于个人的 Companion 设备，请分配一个 RUBISE 用户，并查看安全批准、PIN 后备、默认的受保护操作策略、按操作的覆盖项和就绪情况。共享设备或仅用于通知的设备无法冒充用户。",
            "bullet11": "“从 RUBISE 移除”是可逆的，并会抑制重新发现。“恢复”会让目标以停用状态返回；请在检查已恢复的路由之后，再有意地将其启用。永久删除会保留 RUBISE 所记录的生命周期抑制规则。"
          },
          "examples": {
            "title": "12. 常见的设置示例",
            "bullet4": "警报灯：注册一盏灯，并在“配方”中添加一个“已触发”响应。",
            "bullet1": "门触点：连接 binary_sensor.entry_door，选择“门”，分配到“入口”，并配置进入延迟。",
            "bullet5": "门铃事件：将事件实体映射到受管来源，并使用仅通知的工作流。",
            "body": "从一个输入和一个无害的输出开始，验证完整的路径，然后再添加更多设备。",
            "bullet2": "移动：连接一个移动二进制传感器，分配到“室内”，并只在合适的模式中启用该区域。",
            "example": "先在 Home Assistant 中测试来源，在“设备”中连接它，在“传感器”中验证它，分配其策略，最后运行一次受控的端到端测试。",
            "bullet3": "漏水警告：连接一个水分二进制传感器，当它绝不应触发防盗警报时，请使用传感器提醒或仅提醒的行为。"
          },
          "discovery": {
            "title": "2. 发现和所有权",
            "bullet1": "由 MQTT 拥有的传感器在 MQTT 管理器中管理。",
            "bullet2": "集成的或外部的 RF Bridge 传感器在 RF Bridge 中管理。",
            "bullet3": "Home Assistant 实体绑定和自定义的受管记录在“传感器”中管理。",
            "bullet4": "RUBISE 创建的镜像会被单独归组，因此不会被第二次连接。",
            "bullet5": "发现不会从创建某个实体的 Home Assistant 集成那里夺走所有权。",
            "warning": "请勿将 RUBISE 镜像再绑定回 RUBISE。请使用该行旁边显示的来源管理操作。",
            "example": "集成的 RF Bridge 二进制传感器在“设备”中仅供参考，因为其配对的受管传感器已存在于 RF Bridge 和“传感器”中。",
            "body": "刷新会读取实时的 Home Assistant 状态和注册表元数据。在使用可信度较低的实体元数据之前，RUBISE 会根据已保存的来源和绑定数据，对受管来源进行分类。"
          },
          "safeTesting": {
            "title": "14. 安全测试清单",
            "bullet1": "请先在 Home Assistant 中验证来源实体的状态或事件。",
            "bullet4": "对于通知，请先向一台测试设备发送，再测试分组。",
            "bullet2": "连接一台设备，并确认其受管记录和来源所有权。",
            "bullet6": "之后请查看警报历史、通知历史和来源诊断信息。",
            "bullet3": "对于操作，请选择无害的目标状态，并避免解锁、警笛或具破坏性的脚本。",
            "body": "请在警报已撤防、相关人员已知情，并且有已知的撤防方式可用时进行测试。",
            "warning": "“设备帮助”对话框是只读的，但其他位置的“测试”控件可能会执行真实的服务调用。",
            "bullet5": "对于警报输入，请对一个受控的模式布防，执行预期的延迟，并在升级之前撤防。"
          },
          "compatibility": {
            "title": "3. 兼容的 Home Assistant 实体",
            "bullet2": "事件来源使用 event.* 实体；外部事件来源还可以监听指定名称的 Home Assistant 总线事件。",
            "bullet1": "Home Assistant 的设备类别会改变含义和显示，但并不能证明传感器可安全地用于警报。",
            "bullet3": "不可用和未知的实体仍可见，以便诊断，但在其所属集成恢复正常之前，不应依赖它们。",
            "example": "数值型温度传感器不能直接作为警报输入。请在 Home Assistant 中创建阈值辅助实体或模板二进制传感器，然后连接该二进制传感器。",
            "body2": "自动操作发现会列出灯、开关、按钮、选择、数字、脚本、场景和警笛实体。通过受支持的或手动的工作流注册时，功能注册表还可以额外为锁、窗帘／卷帘、风扇、input_boolean 和 media_player 目标建模。",
            "body": "警报输入发现接受 binary_sensor 实体。它可识别门、开口、移动、窗、车库门、占用、烟雾、水分、振动、燃气、一氧化碳、防拆、锁、声音、问题、安全和电池等设备类别，而其他二进制传感器则仍可供有意的手动审查。"
          },
          "manualFallbacks": {
            "title": "8. 手动添加和后备",
            "bullet1": "“添加手动警报传感器”接受确切的 binary_sensor 实体 ID。",
            "bullet4": "手动事件来源需要确切的事件名称和明确的字段映射。",
            "bullet2": "手动操作目标需要确切的实体或服务路径，并且应谨慎测试。",
            "bullet3": "当表单是这样描述服务 ID 时，手动 notify 服务应省略 notify. 前缀。",
            "warning": "绝不要将访问令牌、密码、PIN、标签值、webhook 机密或 broker 凭据粘贴到名称或事件数据中。",
            "bullet5": "手动条目仍依赖于所属的 Home Assistant 集成，如果该实体或服务被重命名，则可能变得不可用。",
            "example": "如果已安装受支持的 notify 服务但没有被发现，请添加其确切的 notify 服务，并在“通知”中发送一次低风险的测试。",
            "body": "手动添加适用于安全发现无法分类的实体或服务。它们需要确切的标识符，并且不会绕过常规的验证。"
          },
          "statesTesting": {
            "title": "11. 状态、可用性和测试",
            "bullet2": "请确认事件实体会针对每一次预期的按下或手势进行更新。",
            "bullet4": "请确认通知服务已启用，并测试每一台最终解析出的设备。",
            "bullet5": "在实体重命名、集成重新加载、固件更新或注册表更改之后，请重复测试。",
            "bullet1": "在连接二进制传感器之前，请先在 Home Assistant 开发者工具中确认它们能在关和开之间切换。",
            "bullet3": "在测试之前，请确认操作目标公开了预期的受支持操作，并检查警告。",
            "example": "显示为不可用的门，应先在其所属的集成中修复，然后再进行警报模式测试。",
            "body": "Home Assistant 的实体状态是实时的运行数据。注册一个不可用的实体，并不会让它变得可靠。"
          },
          "limits": {
            "title": "16. 限制和 Home Assistant 高级指引",
            "bullet1": "在此“设备”工作流中，只有 binary_sensor 实体是直接的警报输入。",
            "bullet3": "自定义事件和手动服务后备需要具备 Home Assistant 的高级知识。",
            "bullet4": "请先使用 Home Assistant 的阈值或模板辅助实体，将不受支持的数据规范化，再交给 RUBISE。",
            "bullet5": "对于特定来源的配置和诊断，请使用 MQTT 管理器、RF Bridge 或 ESPHome 管理器。",
            "bullet2": "发现是基于域的，并不保证某个物理设备适合用于安防。",
            "bullet6": "RUBISE 不会修复无线电覆盖、移动推送送达、设备固件或不可用的 Home Assistant 集成。",
            "example": "请将复杂的转换保留在 Home Assistant 的辅助实体或自动化中，然后向 RUBISE 公开一个小而稳定的二进制传感器、事件或服务约定。",
            "body": "“设备”有意提供安全的引导，而不是通用的实体编辑器或自动化构建器。集成、辅助实体、模板、实体注册表更改和服务可用性，仍由 Home Assistant 负责。"
          },
          "unsupportedData": {
            "title": "10. 让不受支持的数据变得兼容",
            "bullet3": "请分配合适的二进制传感器设备类别，以便 Home Assistant 有意义地显示开和关。",
            "bullet1": "当数值传感器应在高于或低于某个限值时变为活动状态时，请使用阈值辅助实体。",
            "bullet2": "对于涉及多个实体或非标准状态的条件，请使用模板二进制传感器。",
            "bullet4": "当来源的噪声需要有意稳定时，请在模板二进制传感器中使用 delay_on 或 delay_off。",
            "warning": "RUBISE 使用它所收到的二进制传感器状态。错误的阈值或模板可能造成误报，或掩盖真实的情况。",
            "body": "RUBISE 的警报输入是二进制活动来源。在连接之前，请先将数值、文本或复合数据转换为有意义的 Home Assistant 二进制传感器。",
            "example": "当前的 Home Assistant YAML 模式：template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem。当单一数值阈值足够时，请优先使用阈值辅助实体。"
          },
          "customEvents": {
            "title": "9. 事件输出和兼容性自动化",
            "bullet1": "请使用稳定的小写事件名称，使其符合项目验证规则，并记录负责它的监听器。",
            "bullet3": "对于只需要路由和结果上下文的集成，最小输出会省略可选的详细信息；标准输出则提供常规的、安全的故障排除字段。",
            "bullet4": "事件使用者在采取行动之前，必须验证架构版本和字段，并应忽略自己不理解的字段。",
            "example": "创建一个事件输出目标，在 Home Assistant 自动化中监听其事件，验证封装版本，并只转发目的地所需的字段。",
            "warning": "请勿将完整的事件封装转发给不受信任的系统。即使是经过编辑的通知上下文，也可能泄露家庭、警报、事件或收件人的信息。",
            "bullet2": "规范封装是带版本且受限的。它标识事件、类别、目标快照、已渲染的内容、策略、安全上下文和时间戳，而不会暴露可执行的操作机密。",
            "body": "事件输出让 RUBISE 可以为自动化或兼容性桥接发出一个 Home Assistant 总线事件。它们使用相同的通知路由模型，但不会调用手机、浏览器或 notify 服务。",
            "bullet5": "请保持使用者的幂等性，因为重启、重试或上游的重复事件可能会影响外部工作流。",
            "body2": "对已配置的事件名称请选择直接模式，对通用的 RUBISE 输出事件请选择共享模式。标准和最小预设控制包含多少安全上下文。"
          }
        },
        "openAria": "打开设备帮助",
        "snapshot": {
          "notifications": "通知目标",
          "current": "当前的设备视图",
          "inputs": "已发现的二进制传感器",
          "events": "已发现的事件实体",
          "outputs": "已发现的操作实体"
        },
        "intro": "了解 RUBISE 如何发现 Home Assistant 实体，并连接警报传感器、操作目标、事件来源和通知目标。",
        "safetyNote": "“设备”是一个引导中心。连接实体会更改 RUBISE 的配置，但本只读指南绝不会保存、测试或控制设备。"
      },
      "sensors": {
        "related": {
          "rfBridge": "打开 RF Bridge",
          "sos": "打开 SOS／胁迫",
          "zones": "打开区域",
          "modes": "打开模式",
          "sensorAlerts": "打开传感器提醒",
          "history": "打开警报历史",
          "mqttDiagnostics": "打开 MQTT 诊断",
          "recipes": "打开智能布防触发器",
          "mqtt": "打开 MQTT 传感器设置",
          "devices": "打开设备警报传感器"
        },
        "title": "传感器帮助",
        "sections": {
          "bestPractices": {
            "title": "最佳实践",
            "body": "优先采用明确的身份、单一事实来源和保守的默认值。",
            "bullet2": "避免将兼容性镜像回馈到其来源管道。",
            "bullet4": "在验证之前，请让未知或不可用的来源远离受保护的模式。",
            "bullet5": "删除传感器之前，请记录区域、模式、提醒、SOS 和配方的依赖关系。",
            "bullet1": "使用稳定的 ID 和描述性的名称，以标明物理位置和用途。",
            "bullet3": "拒绝保留的警报输入，并在受信任的网络上验证 MQTT 或事件来源。"
          },
          "troubleshooting": {
            "title": "故障排除",
            "body": "从来源传输到身份、映射、策略和最终的警报结果，逐步追踪故障。",
            "bullet6": "意外的重复：请检查多个绑定、兼容性事件转发和镜像的实体。",
            "bullet5": "RF 不匹配：请检查配对的协议／代码，以及任何集成与外部兼容性之间的冲突。",
            "bullet4": "HA 实体被忽略：确认该实体仍然存在、可用，并且进入了已配置的活动状态。",
            "bullet2": "出现行但没有警报：请检查启用状态、仅提醒的设置、区域、当前模式、事件映射和警报状态。",
            "bullet3": "MQTT 被忽略：请检查订阅就绪情况、保留标志、确切的文本映射、JSON 路径、共享的传感器 ID 和诊断原因。",
            "bullet1": "没有出现任何行：确认来源管理器已启用、已订阅或正在监听，并且使用了预期的主题、实体、代码或事件类型。"
          },
          "sources": {
            "title": "来源所有权",
            "bullet3": "HA 实体：Home Assistant 拥有来源实体；RUBISE 通过绑定观察其状态。",
            "bullet4": "自定义：对于手动创建的身份，由 RUBISE 或外部集成负责事件送达。",
            "bullet5": "未托管：存在活动，但没有规范的受管记录，并且不会被自动信任。",
            "bullet1": "集成的 RF Bridge：RF Bridge 负责配对和无线电元数据；传感器管理器镜像受管身份。",
            "bullet6": "外部事件规范化：映射会将所选的 Home Assistant 事件转换为受管传感器事件。",
            "bullet2": "MQTT：MQTT 管理器负责订阅和载荷传输；传感器绑定将载荷映射为规范化事件。",
            "body": "来源标签告诉你由哪个子系统负责发现和传输。传感器管理器负责共享的身份和警报策略。"
          },
          "ha": {
            "title": "Home Assistant 实体传感器",
            "bullet3": "请选择与实体真实的域和设备类别相符的活动状态。",
            "bullet1": "请使用“设备”->“警报传感器”来发现并连接受支持的 binary_sensor 实体。",
            "bullet4": "请勿将 RUBISE 创建的兼容性镜像绑定回同一个传感器管道。",
            "body": "Home Assistant 实体绑定会观察现有的实体，并将已配置的活动状态转换为 RUBISE 事件。",
            "bullet2": "来源实体仍由 Home Assistant 拥有；在那里将其删除，会使 RUBISE 绑定变为不可用，直到修复或移除。"
          },
          "zonesModes": {
            "title": "区域和布防模式",
            "bullet2": "移动传感器会改变适用于它的区域级模式规则。",
            "bullet3": "特定于模式的传感器例外可以覆盖更宽泛的区域行为。",
            "bullet1": "新传感器可能一开始处于“未分配”，直到你有意将其放置。",
            "body": "区域按区域位置或用途对传感器分组。布防模式决定哪些区域和传感器例外受到保护。",
            "bullet4": "更改门、外围或室内传感器的区域之后，请检查进入延迟和即时触发策略。"
          },
          "edgeCases": {
            "title": "重要的边缘情况",
            "bullet2": "不可用的 Home Assistant 实体无法提供新的状态转换。",
            "bullet3": "保留的 MQTT 消息可能已被接收，但被有意拒绝。",
            "bullet1": "已停用的传感器可能仍有旧的历史，但不会正常参与。",
            "bullet5": "删除并重新创建某个 ID，代表一个新的传感器实例，即使可见的 ID 被重复使用。",
            "body": "来源可能是正常的，但其绑定或策略会阻止警报结果，反过来也可能发生。",
            "bullet4": "同一身份的两个绑定可能产生重复的活动，除非来源提供稳定的事件 ID 或冷却行为。"
          },
          "security": {
            "title": "安全和隐私",
            "bullet1": "请使用经过身份验证的 MQTT、限定范围的网络访问、确切的主题和不保留的安全消息。",
            "bullet4": "对外部集成使用最小权限，并在调查之前先停用已被入侵的来源。",
            "bullet2": "请用现有的配置锁定策略保护传感器编辑、删除、外部事件映射和来源设置。",
            "bullet3": "常规诊断不应暴露原始载荷、凭据、PIN、标签、webhook 机密或坐标。",
            "body": "传感器输入可以发起安全操作，因此必须将传输和配置访问视为受信任的控制面。",
            "warning": "受信任的传输并不意味着每个传入的传感器 ID 都可信。身份和策略仍须有意地加以配置。"
          },
          "useCases": {
            "title": "常见的设置模式",
            "body": "为每个物理来源选择一条明确的所有权路径。",
            "bullet5": "第三方事件集成：将外部事件映射为稳定的受管 ID。",
            "bullet2": "室内 PIR：活动／不活动的移动映射，并带有活动分组，使历史易于阅读。",
            "bullet4": "现有的 MQTT 设备：每传感器的确切主题绑定，并停用保留消息。",
            "bullet1": "门触点：有状态的打开／已关闭映射，入口或外围区域，可选的进入延迟。",
            "bullet3": "烟雾或水传感器：明确的已检测到／正常映射、以安全为重点的提醒，以及谨慎选择的警报参与方式。"
          },
          "custom": {
            "title": "自定义受管传感器",
            "bullet3": "外部集成仍需负责可靠的送达和去重。",
            "bullet1": "没有绑定的自定义传感器是惰性的，直到注入或集成提交活动。",
            "warning": "手动注入是一种操作性测试，在当前策略允许时可以触发警报。",
            "bullet2": "请在一个物理来源的整个生命周期内保持同一个传感器 ID，使区域、历史和规则保持一致。",
            "body": "自定义传感器是一个稳定的受管身份，用于手动测试，或用于不使用内置来源管理器的外部集成。"
          },
          "overview": {
            "title": "传感器管理器的作用",
            "bullet3": "仅凭活动历史，并不会自动使未知来源变得可信或具备触发警报的能力。",
            "bullet2": "RF Bridge、MQTT、Home Assistant 实体、自定义集成和外部事件，都进入同一个规范化的传感器管道。",
            "bullet1": "受管传感器具有稳定的传感器 ID、显示名称、类型、启用状态、来源元数据、绑定和策略上下文。",
            "body": "传感器管理器是传感器身份和警报策略的规范注册表。各来源部分是同一批受管记录的视图，而不是各自独立的传感器数据库。"
          },
          "controls": {
            "title": "这些控制会更改什么",
            "warning": "“注入活动”使用真实的传感器管道。请仅在有意测试时使用。",
            "bullet2": "“重置统计”清除派生的计数器，而不是受管传感器或其配置。",
            "bullet4": "“删除”会考虑来源，并在确认后移除受管记录以及所拥有的引用。",
            "body": "“编辑”更改身份和策略字段。绑定控制则更改来源到达该身份的方式。",
            "bullet3": "“清除历史”会根据维护保护措施移除已记录的活动，而不是传感器的定义。",
            "bullet1": "“启用或停用”控制传感器是否参与常规处理；它不会删除历史。"
          },
          "mqtt": {
            "title": "MQTT 传感器和绑定",
            "bullet4": "默认情况下，保留的安全消息会被拒绝，以防止重启后重放。",
            "bullet3": "共享主题可以要求匹配的传感器 ID，以便一条消息只到达其目标绑定。",
            "warning": "绝不要使用 MQTT 保留标志发布命令、凭据、标签扫描或活动的警报传感器事件。",
            "bullet1": "每传感器绑定会订阅一个确切的、非保留的主题，并映射已配置的文本或 JSON 值。",
            "bullet2": "文本映射默认是精确匹配且区分大小写的。JSON 路径是简单的以点分隔的属性路径，而不是完整的 JSONPath 表达式。",
            "bullet5": "格式错误、未映射、不匹配、保留或未订阅的载荷不会触发警报；请在 MQTT 诊断中查看其安全的原因。",
            "body": "MQTT 可以送达规范化的通用传感器事件，或简单的每传感器状态载荷。这两种途径都会进入常规的受管传感器管道。"
          },
          "unmanaged": {
            "title": "未托管的活动来源",
            "bullet2": "只有在确认其来源、类型和预期区域之后，才应提升某个来源。",
            "bullet1": "它们可供查看和诊断，但不会被自动信任为正常的警报传感器。",
            "bullet3": "自动提升策略应仅限于受信任的传输和格式正确的规范化事件。",
            "body": "未托管的行已出现在活动或统计中，但尚无规范的受管传感器记录。",
            "warning": "陌生的 ID 可能是干扰、过期的集成，或不受信任的事件来源。在提升之前请先调查。"
          },
          "externalEvents": {
            "title": "外部事件规范化",
            "bullet3": "预览会验证映射，而不提交警报事件。",
            "bullet4": "未知传感器的处理方式，决定新身份是被忽略、被审阅，还是被提升。",
            "warning": "只对来自受信任集成的事件进行规范化。否则，Home Assistant 事件可能会成为警报输入。",
            "bullet2": "对于一个专用的来源，请使用静态的传感器 ID；对于受信任的多传感器事件流，请使用动态路径。",
            "body": "外部事件映射会监听一种 Home Assistant 事件类型，并将其字段转换为规范化的 RUBISE 传感器事件。",
            "bullet1": "请配置事件类型，以及传感器 ID 和事件的属性路径；名称、类型、状态和时间戳是可选的。"
          },
          "testing": {
            "title": "安全地添加并测试传感器",
            "bullet4": "在每次实际的警报测试期间，请保持一种已授权的撤防方式可用。",
            "warning": "预览工具不会产生更改；而“注入活动”和真实的来源事件则会。",
            "bullet1": "请先使用 RF 配对、MQTT 诊断、Home Assistant 实体状态，或来源集成自带的测试。",
            "bullet2": "确认受管 ID、类型、启用状态、区域、模式参与情况，以及预期的活动／正常映射。",
            "bullet3": "请在已撤防时进行首次实物活动测试，并在测试受控的布防模式之前先验证历史。",
            "body": "从来源所有者开始，创建或发现身份，验证其绑定，然后在布防测试之前确认策略。"
          },
          "pipeline": {
            "title": "规范化的事件管道",
            "bullet4": "规范化的事件可以更新状态和历史，而不触发警报。",
            "bullet1": "来源传输接收事件，然后将其解析为受管传感器的身份。",
            "bullet2": "传感器的类型和映射的事件，决定活动、不活动、打开、关闭、检测到或正常的行为。",
            "bullet3": "启用状态、仅提醒的设置、区域成员、模式策略、进入延迟和其他保护措施，共同决定结果。",
            "body": "在应用传感器、区域、模式和警报规则之前，RUBISE 会将每个受支持的来源转换为规范化的传感器事件。"
          },
          "identity": {
            "title": "传感器身份和稳定的 ID",
            "bullet1": "更改显示名称不会更改传感器 ID。",
            "bullet3": "真正的受管删除会移除所拥有的引用，并释放该 ID 以供有意重新使用。",
            "warning": "请勿在传感器 ID 或名称中编码 PIN、标签、凭据、坐标或其他机密。",
            "bullet2": "当多个绑定代表同一个物理传感器时，它们可以馈入同一个受管身份。",
            "body": "传感器 ID 是 RUBISE 在绑定、区域、模式、历史、提醒、配方和集成之间的内部约定。"
          },
          "states": {
            "title": "传感器类型、状态和事件",
            "bullet1": "门、触点和窗来源通常映射为打开和已关闭。",
            "bullet4": "在配置好含义之前，未知类型会被保守处理。",
            "bullet3": "烟雾、一氧化碳、水和振动应使用明确的已检测到／正常或潮湿／干燥映射。",
            "bullet5": "遥控器和按钮事件需要明确的策略，才能请求警报、SOS 或配方操作。",
            "bullet2": "移动和 PIR 来源通常映射为活动和不活动；重复的活动可以在显示时归为一组，而不会延迟第一个警报事件。",
            "body": "传感器类型赋予事件含义。门和触点是有状态的；移动、振动、烟雾、水和遥控输入可能使用不同的活动和正常语义。"
          },
          "sosRecipes": {
            "title": "SOS、配方和远程输入",
            "bullet3": "遥控器和按钮传感器应分配一个明确的用途，以避免重复操作。",
            "body": "紧急来源和自动化触发器，在受管传感器身份之上使用明确的策略。",
            "bullet1": "SOS／胁迫来源单独配置，可以仅用于紧急情况，也可以同时参与警报。",
            "warning": "测试紧急和自动化输入之前，请先提醒每一个可能收到通知或硬件动作的人。",
            "bullet2": "智能布防触发器可以通过常规的警报管道请求布防；它们绝不会绕过其状态和授权规则。"
          },
          "history": {
            "title": "历史、统计和热力图",
            "bullet4": "警报历史记录警报结果，而不是每一条传输层消息。",
            "bullet3": "RF 诊断和来源日志可能会将传输上下文与常规的传感器历史分开保留。",
            "bullet2": "重置统计、清除活动历史、热力图清理和受管删除是各不相同的操作。",
            "bullet1": "活动分组只改变呈现方式；第一个规范化事件仍会立即进入警报评估。",
            "body": "传感器活动支持近期活动、传感器历史、统计、热力图分析和警报事件上下文。"
          },
          "rf": {
            "title": "集成的和外部的 RF 传感器",
            "warning": "在布防状态下测试 RF 来源之前，请确认协议、代码、传感器类型和区域。",
            "bullet3": "外部兼容性事件仅用于输出，绝不会作为 RF 观测被接受回 RUBISE。",
            "bullet4": "删除集成的 RF 传感器，会通过所属的管理器移除其配对的 RF Bridge 记录。",
            "bullet1": "请在此处编辑受管的名称或类型；集成的 RF 元数据会同步回配对的记录。",
            "bullet2": "可选的 Home Assistant RF 二进制传感器是兼容性镜像，而不是应当回馈到 RUBISE 的第二个来源。",
            "body": "请在 RF Bridge 中配对并诊断集成的 433 MHz 传感器。配对的记录会以相同的稳定传感器 ID 镜像到传感器管理器中。"
          },
          "alerts": {
            "title": "传感器提醒和仅提醒的传感器",
            "bullet2": "仅提醒的活动仍可显示在传感器历史和诊断信息中。",
            "bullet3": "计划、冷却时间、目标和送达行为属于传感器提醒规则。",
            "warning": "将受保护的传感器移到仅提醒，会使其在所有模式下都不再触发警报。",
            "body": "传感器提醒可以独立于主警报生命周期，对传感器活动发出通知。",
            "bullet1": "隐藏的仅提醒区域使传感器可用于传感器提醒，同时将其排除在常规警报触发之外。"
          }
        },
        "snapshot": {
          "managed": "受管传感器",
          "enabled": "已启用的传感器",
          "alertOnly": "仅提醒的传感器",
          "unassigned": "未分配的传感器",
          "externalMappings": "外部事件映射",
          "unmanaged": "未托管的活动来源"
        },
        "intro": "了解 RUBISE Home Alarm 中的传感器身份、来源所有权、绑定、警报参与、测试和安全移除。",
        "safetyNote": "传感器的更改可能会改变触发警报的条件。在依赖之前，请先检查传感器的区域、启用状态、绑定和模式参与情况。"
      },
      "cameras": {
        "snapshot": {
          "managed": "受管摄像头",
          "alerts": "已启用提醒的通道",
          "alarm": "已启用警报的通道"
        },
        "related": {
          "sensors": "打开传感器",
          "zones": "打开区域",
          "modes": "打开模式",
          "alerts": "打开传感器提醒",
          "cameras": "打开摄像头"
        },
        "sections": {
          "testing": {
            "title": "测试",
            "bullet1": "该测试不会抑制正式的警报处理。布防时请谨慎测试。",
            "bullet2": "查看最近一次检测、来源可用性、队列深度和 ONVIF 重新连接状态。",
            "body": "运行被动的摄像头检测测试，分别触发“人员”和通用“移动”，并确认只有已配置的“人员”传感器进入警报路径。"
          },
          "privacy": {
            "title": "隐私",
            "warning": "请勿将带密码的流 URL 放入摄像头名称、主题或手动来源标签中。",
            "body": "RUBISE 存储摄像头身份、检测类型、时间戳和警报上下文。它不会录制视频、音频、人脸或设置快照。"
          },
          "onvif": {
            "title": "直接 ONVIF",
            "bullet1": "发现本地设备，或输入其私有 IP 地址和端口，测试凭据，然后查看配置文件和主题。",
            "bullet3": "凭据由 HA 配置条目保存，而不是由 RUBISE 的摄像头注册表或可移植的传感器备份保存。",
            "bullet2": "直接主题起初仅用于诊断。在提升某个“人员”通道之前，请先观察真实的主题和确切的布尔项。",
            "warning": "ONVIF 连接失败只会影响该直连摄像头；还原到另一个 HA 安装后，请重新关联凭据。",
            "body": "当摄像头已在 Home Assistant 中配置时，请使用 HA ONVIF 实体。直接 ONVIF 适用于需要单独事件路径的本地摄像头。"
          },
          "sources": {
            "title": "摄像头来源",
            "bullet2": "RTSP、MJPEG、HLS、WebRTC 和快照是媒体路径，而不是检测来源。",
            "bullet1": "对于 NVR、模板实体以及摄像头设备之外的分析，请使用手动绑定。当某个通道需要不同的区域时，请在传感器管理器中将其单独分开。",
            "body": "Home Assistant 摄像头设备会自动公开其同一设备的二进制传感器和事件实体，包括具有多个 ONVIF 视频配置文件的设备。"
          },
          "overview": {
            "title": "摄像头所有权",
            "body": "摄像头是具有独立媒体和检测功能的设备。RUBISE 使用检测元数据；视频、编解码器、流和厂商控制由 Home Assistant 和摄像头集成负责。"
          },
          "alerts": {
            "title": "提醒和健康状况",
            "bullet1": "当已启用且正在使用的摄像头检测来源缺失或不可用时，系统健康会发出警告。",
            "body": "“提醒”和“警报触发”是相互独立的通道控制。传感器提醒规则可以指向某个摄像头传感器上的确切通道。仅仅媒体离线，并不会撤销一个正常的检测实体。"
          },
          "media": {
            "title": "媒体和控制",
            "bullet2": "对于厂商控制和流设置，请使用所属的 HA 集成。",
            "bullet1": "没有检测实体的纯视频来源无法触发警报。",
            "body": "“打开摄像头”使用 Home Assistant 的摄像头视图。“截取快照”会为设置请求一张一次性的 HA 代理图像，并且不会将其保存在 RUBISE 中。"
          },
          "recovery": {
            "title": "修复和恢复",
            "bullet2": "可移植的传感器备份包含摄像头元数据和通道，但不包含直接 ONVIF 的密码。",
            "bullet1": "已停用的摄像头会保留其记录，但不处理事件。已排除的摄像头不会参与主动发现。",
            "body": "刷新功能可以添加新的 HA 检测实体，而不会替换现有的映射。重新绑定现有通道可保留其传感器管理器 ID。"
          },
          "personOnly": {
            "title": "仅人员的警报设置",
            "warning": "新通道只会被被动观察；提醒和警报路由默认关闭。",
            "bullet1": "通用的“移动”只作观察，或者在不启用警报触发的情况下启用传感器提醒。",
            "bullet2": "通道名称可能暗示人员检测，但并不能证明事件会被送达。请先验证一次实际的状态转换。",
            "body": "录入摄像头，在其观察到的“人员”通道上启用“警报触发”，然后在“传感器”或“区域”中，将其受管的摄像头传感器分配到入口区域。在那里选择参与哪些布防模式。"
          }
        },
        "title": "摄像头帮助",
        "intro": "将摄像头检测接入 RUBISE，而无需把视频传输或分析移入警报集成。",
        "safetyNote": "摄像头检测的更改可能会影响警报覆盖范围。在依赖之前，请先核实确切的“人员”来源及其区域。"
      }
    },
    "notificationDependencyHealth": {
      "action": "查看已移除的设备",
      "notifications": "有{{count}}条通知路由受已移除设备的影响。请查看恢复情况，或替换这些路由。",
      "recipes": "有{{count}}个智能布防通知或快速布防依赖项受已移除设备的影响。",
      "sos": "有{{count}}个 SOS 送达或受信任设备依赖项受已移除设备的影响。安全权限需要手动重新批准。",
      "sos_one": "有{{count}}个 SOS 送达或受信任设备依赖项受已移除设备的影响。安全权限需要手动重新批准。"
    },
    "fingerprintVault": {
      "actions": {
        "preview": "预览恢复",
        "package": "导入加密包",
        "export": "导出加密包",
        "apply": "还原匹配的条目",
        "raw": "还原原始保险库和密钥",
        "download": "下载加密包"
      },
      "title": "指纹保险库恢复",
      "raw": {
        "vault": "原始指纹保险库文件",
        "key": "原始指纹保险库密钥文件"
      },
      "package": {
        "file": "加密恢复包",
        "passphrase": "恢复包口令",
        "newPassphrase": "新的恢复包口令"
      },
      "errors": {
        "fileRequired": "请选择所有必需的恢复文件。",
        "fileTooLarge": "指纹恢复文件不得超过 4 MB。"
      },
      "preview": "已匹配{{matched}}项，冲突{{conflicts}}项，已忽略{{ignored}}项。",
      "exported": "已下载加密的指纹恢复包。",
      "acknowledgement": "我了解此操作会处理可重复使用的模块授权材料。",
      "description": "将可重复使用的 Grow 模块授权材料与普通的可移植备份分开恢复。",
      "restored": "缺失的匹配保险库条目已还原。每个受影响的读卡器现在都需要重新进行实时验证。",
      "warning": "此材料可以授权受保护的指纹模块。请将导出的包离线存放，并且绝不要将其纳入诊断信息或普通备份。"
    },
    "mqttWizard": {
      "title": "添加 MQTT 传感器",
      "steps": {
        "confirm": "确认",
        "details": "名称",
        "done": "完成",
        "listen": "监听",
        "ecosystem": "设备类型",
        "import": "选择设备",
        "test": "测试",
        "protect": "保护"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "由 rtl_433 无线电接收器接收的传感器。"
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly 门、窗和移动传感器，以及 Shelly 输入。"
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "接到门、窗或移动触点的 Tasmota 开关和输入。"
        },
        "generic": {
          "name": "其他设备",
          "description": "任何其他设备：请输入要监听的主题。"
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "通过 Zigbee2MQTT 连接的 Zigbee 传感器。你也可以一次性全部导入。"
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "由运行 Tasmota 的 Sonoff RF Bridge 接收的 433 MHz 传感器。"
        },
        "esphome": {
          "name": "ESPHome（MQTT）",
          "description": "发布到 MQTT 的 ESPHome 二进制传感器。"
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "由 OpenMQTTGateway 接收的 433 MHz 传感器。"
        }
      },
      "fields": {
        "device": "设备",
        "topic": "主题",
        "code": "代码",
        "sensorType": "传感器类型",
        "name": "名称",
        "sensorId": "传感器 ID",
        "stateField": "状态字段",
        "health": "健康上报",
        "learnTopic": "要监听的主题",
        "baseTopicHelp": "通常为 zigbee2mqtt。",
        "baseTopic": "Zigbee2MQTT 基础主题",
        "sensorIdHelp": "小写字母、数字和下划线。",
        "learnTopicHelp": "例如 home/garage/#。不允许监听整个 broker 的通配符。",
        "protection": "保护",
        "advanced": "高级"
      },
      "actions": {
        "listen": "开始监听",
        "stop": "停止",
        "back": "返回",
        "next": "下一步",
        "add": "添加传感器",
        "refresh": "刷新",
        "useSecondCode": "使用它",
        "finish": "完成",
        "saving": "正在保存…",
        "addAnother": "再添加一个",
        "listenAgain": "再次监听",
        "importDevices": "导入设备",
        "importSelected": "导入{{count}}个",
        "swap": "交换这两个值",
        "advanced": "改为手动设置",
        "turnOnInput": "开启 MQTT 传感器输入",
        "walkTest": "运行完整的步行测试"
      },
      "values": {
        "open": "打开",
        "closed": "已关闭",
        "detected": "已检测到",
        "clear": "正常",
        "active": "活动",
        "inactive": "不活动",
        "wet": "潮湿",
        "dry": "干燥"
      },
      "healthParts": {
        "availability": "在线／离线",
        "none": "无",
        "tamper": "防拆",
        "signal": "信号",
        "battery": "电池"
      },
      "badges": {
        "likely": "最可能",
        "alreadyAdded": "已添加",
        "bothStates": "已看到两种状态",
        "messages": "{{count}}条消息",
        "messages_one": "{{count}}条消息"
      },
      "codeLabel": "代码{{code}}",
      "errors": {
        "nameRequired": "请输入名称。",
        "unknown_preset": "未知的设备类型。",
        "invalid_topic": "该主题无效。",
        "nothingSelected": "请至少选择一个设备。",
        "topic_required": "请输入要监听的主题。",
        "invalid_base_topic": "该基础主题无效。",
        "sensor_id_exists": "已存在使用此 ID 的传感器。",
        "generic": "无法设置此 MQTT 传感器。",
        "noActiveValue": "没有捕获到触发状态的值。",
        "binding_overlap": "另一个传感器已使用此主题和值。",
        "idFormat": "传感器 ID 请使用小写字母、数字和下划线。",
        "topic_too_broad": "该主题会监听整个 broker。请使用范围更窄的主题。",
        "mqtt_unavailable": "MQTT 桥接未运行。请先在 MQTT 管理器中开启 MQTT 桥接。",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT 没有响应。请检查基础主题，并确认 Zigbee2MQTT 正在运行。",
        "mqtt_bridge_off": "MQTT 传感器输入已关闭。请先将其开启。",
        "unknown_zone": "该区域已不存在。请选择另一个。",
        "invalid_protection": "请选择此传感器应如何保护你的家。",
        "ha_mqtt_not_set_up": "Home Assistant 的 MQTT 集成尚未设置。请先在“设置”→“设备与服务”中添加它。",
        "broker_disconnected": "Home Assistant 未连接到 MQTT broker。请检查 broker 和 MQTT 集成。"
      },
      "listenEnded": "监听已停止",
      "confirmed": "两种状态均已确认。",
      "waiting": "正在等待传感器…",
      "done": "已添加{{count}}个传感器。",
      "listening": "监听中… 还剩{{seconds}}秒",
      "autoClears": "{{seconds}}秒后自动恢复正常",
      "loadingDevices": "正在读取 Zigbee2MQTT 设备列表…",
      "noDevices": "未找到受支持的 Zigbee2MQTT 传感器。",
      "willTurnOnInput": "保存时将开启 MQTT 传感器输入。",
      "nothingHeard": "没有听到任何内容。请检查设备类型，然后再次监听。",
      "triggerNow": {
        "openmqttgateway": "现在请触发传感器：打开门，或按下遥控器按钮。",
        "rtl_433": "现在请触发传感器：打开门，或按下遥控器按钮。",
        "generic": "现在请触发传感器。发送消息的设备会显示在下方。",
        "tasmota": "现在请触发传感器：打开门或窗，或按下按钮。",
        "esphome": "现在请触发传感器：打开门或窗，或从移动传感器旁走过。",
        "shelly": "现在请触发传感器：打开门或窗，或从移动传感器旁走过。",
        "zigbee2mqtt": "现在请触发传感器：打开门或窗、在移动传感器前走过，或按下按钮。",
        "tasmota_rf": "现在请触发传感器：打开门，或按下遥控器按钮。RF 传感器会重复发送其代码数次；这是正常的。"
      },
      "unconfirmedNote": "只看到了一种状态。你可以继续，但请先检查这些值。",
      "inputOff": "MQTT 传感器输入已关闭，因此 MQTT 传感器暂时无法到达警报。",
      "doOpposite": "现在请做相反的动作（关上门或窗），以便 RUBISE 确认两种状态。",
      "ecosystemIntro": "传感器从哪里发送它的 MQTT 消息？RUBISE 会为你填入主题和值。",
      "importIntro": "选择要添加的传感器。每个传感器的状态字段、打开／关闭值、可用性和电池都会为你设置好。",
      "secondCode": "紧接着此代码之后，又收到了另一个代码（{{code}}）。如果这是一个具有独立打开和关闭代码的门传感器，请将其用作关闭代码。",
      "readiness": {
        "blocked": {
          "input": "MQTT 传感器输入已关闭，因此 MQTT 传感器暂时无法到达警报。",
          "broker": "Home Assistant 目前无法连接到你的 MQTT broker。",
          "haMqtt": "Home Assistant 的 MQTT 集成尚未设置，因此 RUBISE 无法听到任何 MQTT 设备。"
        },
        "haMqtt": {
          "fix": "设置 MQTT",
          "label": "Home Assistant MQTT 集成",
          "help": "请在“设置”→“设备与服务”中添加 MQTT 集成（例如配合 Mosquitto broker 加载项）。"
        },
        "title": "开始之前",
        "broker": {
          "fix": "打开 MQTT 设置",
          "label": "已连接到 MQTT broker",
          "help": "请检查 broker 是否正在运行，以及 MQTT 集成的地址、用户名和密码是否正确。"
        },
        "input": {
          "label": "RUBISE MQTT 传感器输入",
          "help": "开启 MQTT 桥接和每个传感器的绑定。"
        },
        "allReady": "MQTT 已连接，且传感器输入已开启。"
      },
      "test": {
        "waiting": "正在等待传感器…",
        "message": "一条消息",
        "received": "已收到：{{state}}",
        "policyOff": "布防时忽略：{{modes}}。",
        "policyInstant": "{{mode}}：警报会立即响起。",
        "trigger": {
          "moment": "现在请触发它一次。RUBISE 在听到时会在此处显示。",
          "stateful": "现在请打开并关闭它一次。RUBISE 在听到时会在此处显示。"
        },
        "policyNotify": "它会随时通知{{group}}，并且绝不会响起警报。",
        "policyDelay": "{{mode}}：你有{{seconds}}秒时间在警报响起之前撤防。",
        "triggerMany": "请将每个传感器各触发一次。RUBISE 每听到一个，就会给它打上一个勾。",
        "sensorAlertsOn": "传感器提醒原先是关闭的，现已开启，因此可以发送危险通知。"
      },
      "protect": {
        "none": "无区域",
        "suggested": "建议",
        "notify": "随时通知我",
        "noAlarmType": "按钮和遥控器绝不会触发警报；请在“配方”中使用它们。",
        "noneHelp": "不推荐：该传感器在每种布防模式下都会计入，并使用各模式自己的进入延迟。",
        "noneWarning": "没有区域时，此传感器在每种布防模式下都处于活动状态：{{summary}}。",
        "noTargets": "{{group}}中还没有人，因此通知将无处可去。请在“通知”中添加一部手机。",
        "notifyHelp": "绝不会响起警报。每当触发时（无论是否布防），都会向{{group}}发送通知。",
        "introHazard": "烟雾、漏水和 CO 传感器通常会随时通知你，而不是触发防盗警报。",
        "intro": "此传感器应如何保护你的家？每个选项下方的一行说明了它在各种布防模式下的作用。"
      }
    },
    "zonePolicy": {
      "off": "关",
      "instant": "立即",
      "delay": "{{seconds}}秒内撤防",
      "unassignedWarning": "没有区域：在每种布防模式下都处于活动状态，并使用各模式自己的延迟。请在“区域”中选择一个区域。",
      "autoZone": "{{sensor}} 首次上报时，RUBISE 将其放入了“{{zone}}”区域。",
      "changeZone": "更改区域"
    }
  },
  "history": {
    "title": "警报历史",
    "subtitle": "事件日志 · 传感器活动 · 回放",
    "panelFailed": "警报历史面板加载失败",
    "loading": "正在加载…",
    "failedToLoad": "加载失败",
    "failedToLoadData": "加载数据失败",
    "retry": "重试",
    "refresh": "刷新",
    "csvLabel": "CSV",
    "exportCsv": "导出 CSV",
    "print": "打印",
    "choosePrint": "选择要打印的内容",
    "theme": "主题",
    "noDataTitle": "暂无数据",
    "noDataDetail": "随着警报系统的使用，事件将显示在此处。",
    "newActivity": "检测到新的警报活动",
    "dismiss": "忽略",
    "tabs": {
      "timeline": "时间线",
      "timelineShort": "时间",
      "alarms": "警报",
      "alarmsShort": "警报",
      "sensors": "传感器",
      "sensorsShort": "传感",
      "users": "用户",
      "usersShort": "用户",
      "heatmap": "热力图",
      "heatmapShort": "热力",
      "maintenance": "维护",
      "maintenanceShort": "维护"
    },
    "date": {
      "today": "今天"
    },
    "common": {
      "unknown": "未知",
      "unknownMode": "未知模式",
      "unknownSensor": "未知传感器",
      "unknownAction": "未知操作",
      "eventSingular": "{{count}}个事件",
      "eventPlural": "{{count}}个事件",
      "triggerSingular": "{{count}}次触发",
      "triggerPlural": "{{count}}次触发",
      "itemSingular": "{{count}}个匹配项",
      "itemPlural": "{{count}}个匹配项",
      "itemForDaySingular": "当天有{{count}}个匹配项",
      "itemForDayPlural": "当天有{{count}}个匹配项",
      "noEvents": "无事件"
    },
    "themes": {
      "light": "浅色",
      "dark": "深色",
      "system": "跟随系统"
    },
    "themeFamilies": {
      "current": "当前主题",
      "blue": "蓝色／默认",
      "noir": "黑夜",
      "red": "红色",
      "gold": "金色",
      "green": "绿色",
      "pink": "粉色",
      "barebones": "极简"
    },
    "modes": {
      "disarmed": "已撤防",
      "armed_home": "在家",
      "armed_away": "离家",
      "armed_night": "夜间",
      "armed_vacation": "度假",
      "armed_custom_bypass": "自定义旁路",
      "triggered": "已触发",
      "pending": "等待中",
      "arming": "布防中"
    },
    "contexts": {
      "instant": "立即",
      "triggered": "已触发"
    },
    "results": {
      "success": "成功",
      "failure": "失败",
      "blocked": "已阻止",
      "warn": "警告",
      "cancelled": "已取消"
    },
    "actions": {
      "arm_home": "在家布防",
      "arm_away": "离家布防",
      "arm_night": "夜间布防",
      "arm_vacation": "度假布防",
      "arm_custom_bypass": "自定义旁路布防",
      "disarm": "撤防",
      "set_pin": "设置 PIN",
      "set_delays": "设置延迟",
      "failed_pin": "PIN 错误",
      "locked_out": "系统锁定",
      "locked": "已拒绝（系统已锁定）",
      "command_pin_cancelled": "PIN 输入已取消",
      "history_purge_recoverable": "历史已清除",
      "history_cleanup": "历史清理",
      "history_restore": "历史已恢复",
      "history_recovery_deleted": "恢复快照已删除",
      "history_settings_update": "历史设置已更新",
      "armed_with_open_sensors": "在有传感器打开的情况下布防",
      "entry_delay_started": "进入延迟已开始",
      "configuration_updated": "配置已更新",
      "configuration_auto_configured": "传感器已自动设置",
      "configuration_created": "配置项已创建",
      "configuration_deleted": "配置项已删除",
      "tag_run": "已使用标签"
    },
    "timeline": {
      "filters": {
        "trigger": "警报触发",
        "trigger_event": "已触发的传感器",
        "sensor": "传感器事件",
        "user": "布防／撤防",
        "system": "系统"
      },
      "types": {
        "trigger": "警报触发",
        "trigger_event": "已触发的传感器",
        "sensor": "传感器事件",
        "user": "用户操作",
        "system": "系统事件"
      },
      "openCalendar": "打开日历",
      "calendar": "日历",
      "noMatchingEvents": "没有事件符合当前的筛选条件。",
      "replay": "回放",
      "session": "会话",
      "details": {
        "mode": "模式",
        "sensor": "传感器",
        "events": "事件",
        "closed": "已关闭",
        "zone": "区域",
        "context": "上下文",
        "id": "ID",
        "type": "类型",
        "event": "事件",
        "state": "状态",
        "time": "时间",
        "user": "用户",
        "action": "操作",
        "result": "结果",
        "details": "详情"
      }
    },
    "alarms": {
      "noTriggers": "尚未记录任何警报触发。",
      "noSubEvents": "未记录任何子事件。"
    },
    "sensors": {
      "noActivity": "尚未记录任何传感器活动。"
    },
    "users": {
      "noActivity": "尚未记录任何用户活动。",
      "correctPinLockout": "PIN 正确 - 已执行锁定",
      "failedAttemptBefore": "输入正确的代码之前有{{count}}次失败尝试",
      "failedAttemptsBefore": "输入正确的代码之前有{{count}}次失败尝试",
      "timestamp": "时间戳",
      "userId": "用户 ID",
      "details": "详情",
      "pinEntered": "已输入的 PIN",
      "digits": "{{count}}位数字",
      "note": "备注",
      "validPinRejected": "有效的 PIN 被拒绝 - 系统锁定生效中",
      "unknown": "未知",
      "pinFailures": "PIN 失败次数",
      "episode": "第{{number}}次",
      "attemptSingular": "{{count}}次尝试",
      "attemptPlural": "{{count}}次尝试",
      "lockedDuration": "已锁定{{duration}}",
      "noLockout": "无锁定",
      "failedAttempts": "失败的尝试",
      "systemLocked": "系统已锁定",
      "duringLockout": "锁定期间",
      "correctPin": "PIN 正确",
      "accessRejected": "访问被拒绝",
      "correctPinBadge": "PIN 正确"
    },
    "heatmap": {
      "noData": "没有可用于热力图的传感器数据。",
      "activeSensors": "活动的传感器",
      "events": "事件",
      "anomalies": "异常",
      "days": "{{count}}天",
      "sensor": "传感器",
      "eventSingular": "{{count}}个事件",
      "eventPlural": "{{count}}个事件",
      "noEvents": "无事件",
      "anomaly": "异常",
      "lastSeen": "最后一次出现",
      "avgInterval": "平均间隔",
      "samples": "样本",
      "pattern": "规律",
      "activeDays": "活动天数",
      "totalEvents": "事件总数",
      "stateBreakdown": "状态明细",
      "lessThanOneDay": "< 1 天",
      "avgDays": "{{count}}天",
      "inRange": "范围内{{count}}个",
      "activeInRange": "范围内的活动",
      "trackedAnalytics": "已追踪的分析",
      "hiddenRows": "已隐藏的行",
      "showAllAnalytics": "显示所有分析行",
      "showAllAnalyticsHelp": "即使传感器在所选范围内没有活动，也包括已追踪的分析行。",
      "hide": "隐藏",
      "hideFromHeatmap": "从热力图中隐藏",
      "noActivityInRange": "在所选的{{days}}天范围内没有传感器有活动。请使用“显示所有分析行”来查看较早的已追踪传感器。",
      "status": {
        "current": "当前",
        "inactive": "不活动",
        "removed": "已移除",
        "history_only": "仅历史",
        "analytics_only": "仅分析",
        "hidden": "已隐藏"
      }
    },
    "calendar": {
      "previousMonth": "上个月",
      "nextMonth": "下个月",
      "close": "关闭",
      "latest": "最新",
      "activeDaySingular": "本月有{{count}}天活跃",
      "activeDayPlural": "本月有{{count}}天活跃",
      "noActivityThisMonth": "本月无活动",
      "jumpHere": "{{date}} - 跳转到此处",
      "weekdays": {
        "su": "日",
        "mo": "一",
        "tu": "二",
        "we": "三",
        "th": "四",
        "fr": "五",
        "sa": "六",
        "mon": "周一",
        "tue": "周二",
        "wed": "周三",
        "thu": "周四",
        "fri": "周五",
        "sat": "周六",
        "sun": "周日"
      }
    },
    "replay": {
      "title": "回放模式",
      "stop": "停止",
      "noEvents": "没有可回放的事件。"
    },
    "printDialog": {
      "title": "打印{{title}}",
      "description": "请在生成打印预览之前，选择要包含的日期和项目类型。",
      "allDays": "所有日期",
      "latest7": "最近 7 天",
      "latest30": "最近 30 天",
      "clearDays": "清除日期",
      "allTypes": "所有{{type}}",
      "clearTypes": "清除{{type}}",
      "daysHelp": "将存档裁剪为你真正想要打印的日期。",
      "typesHelp": "只保留对此报告重要的行类别。",
      "noFilters": "此选项卡目前没有提供额外的打印筛选，因此将打印整个视图。",
      "cancel": "取消",
      "print": "打印",
      "defaultRecentNote": "默认为最近 7 天，以保持打印预览轻量。需要完整存档时，随时可切换为所有日期。",
      "allRowsSummary": "当前选项卡中的所有行",
      "allDaysSummary": "所有日期",
      "allTypesSummary": "所有项目类型",
      "unableToPrepare": "无法准备打印筛选",
      "printFailed": "打印失败",
      "noDataForView": "此视图没有数据。",
      "documentTitle": "警报历史 - {{title}}",
      "eventLog": "RUBISE Home Alarm 事件日志",
      "printed": "打印于{{time}}",
      "rows": "行数：{{count}}",
      "footer": "由 RUBISE Home Alarm 历史面板生成。"
    },
    "printDatasets": {
      "timeline": "时间线",
      "alarms": "警报",
      "sensors": "传感器",
      "users": "用户",
      "heatmap": "热力图（{{days}}天）",
      "days": "天数",
      "itemTypes": "项目类型",
      "timelineItemTypes": "时间线项目类型",
      "alarmItemTypes": "警报项目类型",
      "sensorEventTypes": "传感器事件类型",
      "userActionTypes": "用户操作类型",
      "daysColumns": "天数／列",
      "sensorStatus": "传感器状态",
      "triggerSummary": "触发摘要",
      "anomalySensors": "异常传感器",
      "activeSensors": "活动的传感器",
      "idleSensors": "空闲的传感器",
      "statusAnomaly": "异常",
      "statusActive": "活动",
      "statusIdle": "空闲"
    },
    "csv": {
      "ts": "时间戳",
      "type": "类型",
      "title": "标题",
      "start": "开始",
      "mode": "模式",
      "initialSensor": "初始传感器",
      "eventTs": "事件时间戳",
      "eventSensor": "事件传感器",
      "zone": "区域",
      "context": "上下文",
      "day": "日期",
      "sensorId": "传感器 ID",
      "sensorName": "传感器名称",
      "sensorType": "传感器类型",
      "event": "事件",
      "state": "状态",
      "userId": "用户 ID",
      "userName": "用户名",
      "action": "操作",
      "result": "结果",
      "details": "详情",
      "time": "时间",
      "sensor": "传感器",
      "id": "ID",
      "total": "总计",
      "lastSeen": "最后一次出现",
      "status": "状态"
    },
    "maintenance": {
      "title": "历史维护",
      "description": "清理旧的活动记录、管理保留期限，并恢复最近的维护更改。时间线仍是主要的历史视图。",
      "adminPin": "管理员 PIN",
      "retention": {
        "title": "保留策略",
        "description": "选择 RUBISE 保留可见历史和恢复快照的时长。保留期限被锁定为 30 天或更长，唯一的例外是安全事件可以用 -1 永久保留。",
        "security": "安全事件保留天数",
        "foreverHint": "使用 -1 可永久保留安全事件。任何其他值都将至少保留 30 天。",
        "sensorActivity": "传感器活动保留天数",
        "heatmap": "热力图分析保留天数",
        "recovery": "可恢复清除的天数",
        "minimumHelp": "最少 30 天。",
        "recoveryHelp": "最少 30 天。恢复快照会根据此保留策略过期，不会在此处手动删除。",
        "flushInterval": "保存历史的间隔（秒）",
        "flushIntervalHelp": "2-60 秒；默认为 10。断电可能会丢失尚未保存的信息类历史。安全计数器和回执会立即保存。",
        "mergeInterval": "合并历史的间隔（分钟）",
        "mergeIntervalHelp": "1-1440 分钟；默认为 15。合并期间日志仍会继续保存。",
        "rfLearningHelp": "这些间隔同样适用于 RF 学习。历史保留期限不会删除 RF 训练数据。"
      },
      "counts": {
        "visibleEvents": "可见事件",
        "alarmTriggers": "警报触发",
        "sensorActivity": "传感器活动",
        "sensorProfiles": "传感器档案",
        "visible_events": "可见事件",
        "activity_days": "活动天数",
        "activity_events": "活动事件",
        "user_activity_days": "用户活动天数",
        "user_events": "用户事件",
        "alarm_triggers": "警报触发",
        "alarm_trigger_events": "触发事件",
        "sensor_stats": "传感器档案",
        "activity_sessions": "活动会话",
        "heatmap_analytics": "热力图分析",
        "security_events": "安全事件",
        "internalDiagnostics": "内部诊断"
      },
      "scopes": {
        "sensorActivity": "传感器活动",
        "sensorActivityHelp": "从时间线和传感器中移除旧的传感器活动行。",
        "heatmapAnalytics": "热力图分析",
        "heatmapAnalyticsHelp": "从热力图中移除旧的传感器档案分析。",
        "securityEvents": "安全事件",
        "securityEventsHelp": "包括警报触发和用户／管理员审计行。仅在有意进行维护时使用。"
      },
      "cleanup": {
        "title": "清理助手",
        "description": "清理之前先预览旧记录。在移除任何内容之前，会先创建一个恢复快照。",
        "olderThan": "移除早于以下天数的记录",
        "securityWarning": "安全历史对审计很敏感。仅当你有意清理旧的警报和用户记录时才包含它。",
        "confirmSecurity": "我了解此清理包括安全事件。",
        "olderThanHelp": "最少 14 天。请先预览，以确认究竟会移除什么。",
        "fullWarning": "此清理将移除当前所有可见的历史。仅在你有意进行类似清除的清理时才使用。",
        "confirmFull": "我了解此清理将移除当前所有可见的历史。"
      },
      "purge": {
        "title": "可恢复的清除",
        "description": "立即清除可见历史，同时在设定的恢复期内保留一个恢复快照。",
        "warning": "这会立即隐藏当前历史面板中的数据。恢复快照会被临时保留，以便你从此选项卡中恢复。",
        "confirm": "我了解这将立即清除可见历史。",
        "confirmHelp": "在保留策略使其过期之前，恢复快照一直可用。",
        "quotaTitle": "每月清除上限",
        "quotaHelp": "{{month}}还剩{{remaining}}次可恢复清除（上限{{limit}}次）。",
        "quotaBlocked": "已达到每月可恢复清除的上限。在下个月之前，将无法创建新的清除快照。"
      },
      "preview": {
        "title": "预览",
        "cutoff": "对于早于{{days}}天的记录，将影响{{total}}项。",
        "total": "将影响{{total}}项。"
      },
      "recovery": {
        "title": "恢复快照",
        "description": "快照会在可恢复清除或清理之前创建，并会自动过期。",
        "snapshotTitle": "快照{{id}}",
        "created": "创建于{{time}}",
        "expires": "过期于{{time}}",
        "empty": "没有可用的恢复快照。",
        "additiveHelp": "恢复是累加的：它会将恢复的行合并回当前历史，而不会替换较新的条目。",
        "retentionManagedHelp": "快照只会由保留策略移除，而不能从此维护界面中移除。"
      },
      "actions": {
        "saveSettings": "保存保留设置",
        "previewCleanup": "预览清理",
        "runCleanup": "运行清理",
        "previewPurge": "预览清除",
        "purgeVisible": "清除可见历史",
        "restoreMerge": "恢复并合并",
        "restoreReplace": "恢复并替换",
        "deleteSnapshot": "删除快照",
        "restoreSnapshot": "恢复快照"
      },
      "messages": {
        "settingsSaved": "历史设置已保存。",
        "purgeComplete": "可见历史已被清除，且可以恢复。",
        "cleanupComplete": "历史清理已完成。",
        "restoreComplete": "恢复快照已还原。",
        "snapshotDeleted": "恢复快照已删除。",
        "heatmapSensorUnhidden": "热力图行已恢复。"
      },
      "errors": {
        "noHass": "Home Assistant API 尚未就绪。",
        "loadFailed": "加载历史维护数据失败。",
        "saveFailed": "保存历史设置失败。",
        "previewFailed": "预览维护操作失败。",
        "purgeFailed": "清除可见历史失败。",
        "cleanupFailed": "运行清理失败。",
        "restoreFailed": "还原恢复快照失败。",
        "deleteFailed": "删除恢复快照失败。",
        "heatmapDisplayFailed": "更新热力图显示设置失败。"
      },
      "adminPinAction": "受保护操作所需的管理员 PIN",
      "adminPinActionHelp": "保存设置、运行清理、清除可见历史或恢复快照时需要。预览操作不需要 PIN。",
      "pinRequired": "请输入管理员 PIN 以运行此受保护的操作。",
      "heatmapDisplay": {
        "title": "热力图显示",
        "description": "管理热力图中显示哪些分析行，而不删除历史或传感器分析。",
        "explanation": "热力图现在默认显示在所选范围内有活动的传感器。已隐藏的行只是不显示；在保留期限清理将其移除之前，警报历史和热力图分析仍然可用。",
        "analyticsRetentionHelp": "热力图分析的保留期限由上方的保留策略控制，与 7/14/30 天的热力图视图范围无关。",
        "hiddenTitle": "已隐藏的热力图行",
        "hiddenEmpty": "没有隐藏任何热力图行。",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "取消隐藏"
      }
    },
    "appearancePreview": {
      "alarm": "警报触发",
      "sensor": "传感器活动",
      "user": "用户操作",
      "title": "外观预览"
    },
    "eventColorModes": {
      "themed": "匹配所选主题",
      "semantic": "保留类别颜色"
    },
    "appearance": "外观",
    "themeFamily": "颜色主题",
    "navigation": "历史视图",
    "eventColors": "事件颜色",
    "search": "搜索历史",
    "colorMode": "浅色和深色模式",
    "appearanceDescriptions": {
      "semantic": "保留不同的警报、传感器和用户颜色，使事件类别始终一目了然。",
      "themed": "事件强调色使用所选的颜色主题，同时保留标签、图标和无障碍文本。",
      "family": "更改面板表面、边框、强调色、图表和所选控件，而不改变事件的含义。"
    },
    "searchPlaceholder": "搜索名称、操作、传感器、模式和结果"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 警报已触发",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 警报已布防",
      "message": "模式：{{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 警报已布防",
      "message": "{{user_name}}已布防警报 · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 警报已撤防",
      "message": "系统已撤防"
    },
    "alarm_disarmed_by": {
      "title": "🔓 警报已撤防",
      "message": "{{user_name}}已撤防警报"
    },
    "failed_pin": {
      "title": "⚠️ PIN 尝试失败",
      "message": "可能存在未经授权的访问"
    },
    "locked_out": {
      "title": "🔒 系统已锁定",
      "message": "尝试次数过多。已锁定{{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS／胁迫警报",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 传感器静默",
      "message": "{{sensor}}已不活动{{days}}天"
    },
    "sensor_alert": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor}}检测到活动"
    },
    "sensor_alert_open": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor_name}}被打开"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor_name}}检测到移动"
    },
    "sensor_alert_water": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor_name}}检测到水"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor_name}}检测到烟雾"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 传感器提醒",
      "message": "{{sensor_name}}检测到燃气"
    },
    "sensor_alert_test": {
      "title": "🧪 测试提醒",
      "message": "测试{{rule_name}}。警报未被触发。"
    },
    "alarm_still_active": {
      "title": "🚨 警报仍在进行",
      "message": "警报已持续{{duration_text}}。"
    },
    "alarm_escalation": {
      "title": "警报升级",
      "message": "经过{{duration_text}}后，警报仍在进行。"
    },
    "sos_escalation": {
      "title": "SOS 升级",
      "message": "经过{{duration_text}}后，SOS／胁迫事件仍在进行。"
    },
    "duress_escalation": {
      "title": "SOS 升级",
      "message": "经过{{duration_text}}后，SOS／胁迫事件仍在进行。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 警报已触发",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 紧急情况进行中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 紧急情况进行中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "撤防已接受",
      "message": "已通过通知操作撤防警报。"
    },
    "alarm_action_disarm_rejected": {
      "title": "撤防被拒绝",
      "message": "无法通过通知操作撤防警报。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS 已解除",
      "message": "SOS 事件已解除。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS 解除被拒绝",
      "message": "无法解除该 SOS 事件。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 已确认",
      "message": "SOS 事件已确认。紧急情况解决后，请将其解除。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 确认被拒绝",
      "message": "无法确认该 SOS 事件。"
    },
    "notification_action_expired": {
      "title": "操作已过期",
      "message": "此无需 PIN 的通知操作已过期。请打开 RUBISE Home Alarm 查看当前状态。"
    },
    "notification_action_no_longer_applies": {
      "title": "操作已不再适用",
      "message": "此通知操作与当前的警报或事件状态不再相符。"
    },
    "alarm_still_triggered_reminder": {
      "title": "警报仍处于触发状态",
      "message": "警报已触发{{duration_text}}。最近的传感器：{{sensor}}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "警报仍处于触发状态",
      "message": "警报已触发{{duration_text}}。最近的传感器：{{sensor}}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {{incident_id}} 已持续{{duration_text}}。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {{incident_id}} 已持续{{duration_text}}。"
    },
    "duress_still_active_reminder": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {{incident_id}} 已持续{{duration_text}}。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {{incident_id}} 已持续{{duration_text}}。"
    },
    "entry_delay_started": {
      "title": "进入延迟已开始",
      "message": "在{{alarm_state_label}}时，{{sensor_name}}被打开。请在{{remaining_text}}内撤防，以避免警报响起。"
    },
    "entry_delay_started_actionable": {
      "title": "进入延迟已开始",
      "message": "在{{alarm_state_label}}时，{{sensor_name}}被打开。请在{{remaining_text}}内撤防，以避免警报响起。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "进入延迟已撤防",
      "message": "进入延迟警告已撤防。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "进入延迟撤防被拒绝",
      "message": "无法通过通知操作撤防进入延迟警告。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "可快速布防",
      "message": "{{departure_entity_name}}已离开家。点按即可以{{mode_label}}布防警报。"
    },
    "smart_arm_confirmation": {
      "title": "要布防警报吗？",
      "message": "{{rule_name}}请求以{{mode_label}}布防警报。"
    },
    "phone_departure_arm_success": {
      "title": "警报已{{mode_label}}布防",
      "message": "在{{departure_subjects}}离开后，已于{{time}}因手机离开而布防警报。"
    },
    "phone_departure_arm_blocked": {
      "title": "布防请求未应用",
      "message": "警报已处于{{current_mode}}布防状态。请先撤防，再重新布防以更改模式。"
    },
    "phone_departure_arm_failed": {
      "title": "离开布防失败",
      "message": "离开后无法请求{{mode_label}}。原因：{{reason_label}}。"
    },
    "phone_departure_arm_skipped": {
      "title": "离开布防已跳过",
      "message": "{{profile_name}}没有请求布防。原因：{{reason_label}}。"
    },
    "arm_request_already_armed": {
      "title": "布防请求未应用",
      "message": "警报已处于{{current_mode}}布防状态。请先撤防，再重新布防以更改模式。"
    },
    "sensor_battery_low": {
      "title": "🪫 电量低",
      "message": "{{sensor}}的电量低"
    },
    "sensor_offline": {
      "title": "📴 传感器离线",
      "message": "{{sensor}}已停止上报"
    },
    "sensor_tamper": {
      "title": "⚠️ 传感器防拆",
      "message": "{{sensor}}报告被拆动"
    },
    "alarm_action_silence_accepted": {
      "title": "警笛已静音",
      "message": "警笛已静音。警报仍处于触发状态。"
    },
    "alarm_action_silence_rejected": {
      "title": "警笛未能静音",
      "message": "无法通过通知操作将警笛静音。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 在传感器打开的情况下布防",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "卡片大小",
        "description": "为仪表板、平板电脑或墙面面板缩放“概览”警报卡片。",
        "custom": "自定义大小",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS／胁迫显示",
        "description": "控制智能警报卡片如何显示进行中的紧急事件。除非明确启用，否则静默胁迫保持隐藏。",
        "showSosIncidents": {
          "label": "显示 SOS 事件",
          "description": "在卡片上显示可见的 SOS 或响亮紧急报警事件。"
        },
        "showDuressIncidents": {
          "label": "显示胁迫事件",
          "description": "在此卡片上显示静默胁迫事件。共享或公开的仪表板请保持关闭。"
        },
        "showButton": {
          "label": "显示可见的 SOS 按钮",
          "description": "添加一个长按确认的 SOS 按钮。默认停用，以避免误触紧急操作。"
        },
        "holdSeconds": {
          "label": "SOS 按钮长按时间",
          "description": "可见的 SOS 按钮需要长按多久才会出现确认。"
        },
        "showAcknowledge": {
          "label": "显示确认操作",
          "description": "在后端策略允许时，允许卡片确认进行中的事件。"
        },
        "showClear": {
          "label": "显示解除操作",
          "description": "在后端策略允许时，允许卡片解除进行中的事件。"
        }
      }
    },
    "editor": {
      "size": "卡片大小",
      "custom": "自定义",
      "customSize": "自定义大小",
      "theme": "主题",
      "matchThemeElements": "控件匹配主题",
      "themeGlow": "主题光晕",
      "everyday": "日常",
      "appearance": "外观",
      "changed": "已更改",
      "showHeaderIcon": "显示标题图标",
      "pinTakeoverEnabled": "PIN 确认界面",
      "pinTakeoverTimeout": "PIN 确认超时",
      "keypadButtonSize": "键盘按键大小",
      "keypadDensity": "键盘间距",
      "advancedKeypad": "键盘选项",
      "keypadMode": "键盘行为",
      "activeSensorLimit": "显示的活动传感器数",
      "recentActivityLimit": "显示的最近活动数",
      "general": "常规",
      "entity": "实体",
      "name": "名称",
      "content": "内容",
      "keypadPin": "键盘和 PIN",
      "feedback": "反馈"
    },
    "keypad": {
      "size": {
        "auto": "自动",
        "small": "小",
        "medium": "中",
        "large": "大",
        "xl": "特大",
        "custom": "自定义"
      },
      "density": {
        "compact": "紧凑",
        "balanced": "均衡",
        "comfortable": "宽松"
      }
    },
    "takeover": {
      "title": "确认命令",
      "prompt": "请输入有效的 PIN 以确认{{action}}。",
      "cancel": "取消",
      "ok": "确定",
      "timeout": "{{seconds}}秒后取消",
      "accepted": "命令已接受",
      "cancelled": "PIN 输入已取消",
      "expired": "PIN 输入已超时",
      "invalidPin": "PIN 无效",
      "lockedOut": "已锁定",
      "commandRejected": "命令被拒绝"
    },
    "layouts": {
      "monitorLabel": "传感器监视器",
      "recentCount": "最近{{count}}项"
    },
    "sos": {
      "title": "SOS 事件进行中",
      "duressTitle": "紧急事件进行中",
      "active": "进行中",
      "acknowledged": "已确认",
      "activeFor": "已持续{{time}}",
      "source": "来源：{{source}}",
      "acknowledge": "确认",
      "acknowledgeWithPin": "使用 PIN 确认",
      "clear": "解除",
      "clearWithPin": "使用 PIN 解除",
      "acknowledgeCommand": "确认 SOS 事件",
      "clearCommand": "解除 SOS 事件",
      "noActiveIncident": "没有进行中的 SOS 事件",
      "button": "SOS",
      "buttonAria": "长按以启动 SOS 紧急求助",
      "buttonHold": "长按{{seconds}}秒",
      "behaviors": {
        "silent_duress": "静默胁迫",
        "silent_disarm": "静默胁迫",
        "loud_panic": "响亮紧急报警",
        "incident_only": "仅记录事件",
        "trigger_alarm": "触发警报",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "最近活动：",
      "lastActivityShortLabel": "最近："
    },
    "more": {
      "showAll": "显示全部",
      "back": "返回",
      "close": "关闭",
      "recentActivityTitle": "最近活动",
      "activeSensorsTitle": "活动传感器",
      "count": "{{count}}项"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "活动时间",
        "elapsed": "多久之前",
        "clock": "时钟时间",
        "both": "两者"
      },
      "moreViewMode": {
        "label": "更多详情视图",
        "takeover": "卡片界面",
        "dialog": "弹窗"
      },
      "iconUrl": {
        "label": "自定义图标 URL",
        "description": "可选的图片 URL。如果不可用，则使用 RUBISE 标志。"
      },
      "hiddenAction": {
        "title": "隐藏操作",
        "enabled": "启用隐藏操作",
        "description": "用于紧急／SOS 操作的可选隐藏手势，无需显示可见的 SOS 按钮。",
        "gesture": "手势",
        "gestures": {
          "disabled": "已停用",
          "cornerTopLeft": "长按左上角",
          "cornerTopRight": "长按右上角",
          "cornerBottomLeft": "长按左下角",
          "cornerBottomRight": "长按右下角",
          "holdDisarm": "长按撤防",
          "holdPinButton": "长按键盘按键"
        },
        "holdSeconds": "长按时长",
        "pinButton": "键盘按键",
        "confirm": "需要确认",
        "disarmWarning": "如果撤防会打开 PIN 确认，请配置一个键盘按键手势作为备用。"
      }
    },
    "hiddenAction": {
      "ready": "操作已就绪",
      "confirm": "确认",
      "cancel": "取消",
      "sent": "操作已发送",
      "failed": "操作失败",
      "prompt": "请确认此操作或取消。"
    },
    "credentialAuth": {
      "ready": "{{user}}已通过身份验证",
      "nextAction": "下一次允许的布防或撤防操作将使用此凭据。"
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "智能 RUBISE Home Alarm 卡片",
      "description": "注册 RUBISE 自定义卡片资源，然后重启或重新加载 Home Assistant，再将卡片添加到仪表板。",
      "resource": {
        "title": "卡片资源",
        "register": "注册智能卡片资源",
        "check": "检查资源",
        "installed": "已安装",
        "missing": "缺失",
        "reloadRequired": "已注册",
        "manualRequired": "需要手动设置",
        "unknown": "未知",
        "registered": "已注册",
        "refreshNotice": "资源已注册。请重启或重新加载 Home Assistant，再在仪表板编辑器中添加 RUBISE 卡片。",
        "reloadNotice": "请重启或重新加载 Home Assistant，再在仪表板编辑器中添加 RUBISE 卡片。",
        "refreshHelp": "如果卡片选择器中没有出现该卡片，请重启或重新加载 Home Assistant，然后重新打开仪表板编辑器。",
        "refreshButton": "重新加载 Home Assistant",
        "refreshConfirm": "现在重新加载 Home Assistant？未保存的仪表板编辑可能会丢失。"
      },
      "suggestions": {
        "title": "设置建议",
        "expert": {
          "title": "专家",
          "description": "注册卡片资源，然后手动将卡片添加到任意仪表板。"
        },
        "recommended": {
          "title": "推荐",
          "description": "将 RUBISE 智能卡片用作主要警报卡片。注册资源后，手动将其添加到“概览”。如果只想显示一张卡片，你可以自行移除或隐藏默认的 Home Assistant 警报卡片。"
        },
        "compatibility": {
          "title": "兼容",
          "description": "同时使用两张卡片。保持默认的 Home Assistant 警报卡片可见，并在其旁边添加 RUBISE 智能卡片。"
        }
      },
      "manual": {
        "title": "手动设置卡片",
        "subtitle": "用于高级／手动设置的资源 URL 和示例 YAML。",
        "resourceUrl": "资源 URL",
        "resourceType": "资源类型",
        "module": "JavaScript 模块",
        "cardYaml": "卡片 YAML",
        "copyResource": "复制资源 URL",
        "copyYaml": "复制卡片 YAML",
        "copied": "已复制"
      }
    },
    "header": {
      "title": "警报卡片",
      "description": "注册 RUBISE 卡片资源，重启或重新加载 Home Assistant，然后在仪表板卡片编辑器中添加并配置每张 RUBISE 卡片。",
      "guidance": "每张仪表板卡片都可以有自己的布局、大小、主题、键盘行为和传感器显示。单张卡片的设置优先。"
    }
  },
  "notificationsHelp": {
    "tab": "帮助",
    "copy": "复制",
    "sections": {
      "rules": "规则",
      "groups": "分组",
      "general": "常规",
      "devices": "设备",
      "escalation": "升级",
      "quickSetup": "完整设置",
      "editor": "消息编辑器",
      "testing": "测试清单",
      "troubleshooting": "故障排除",
      "history": "通知历史",
      "security": "隐私和安全",
      "overview": "通知的工作原理",
      "actionable": "可操作通知",
      "reminders": "仍在触发的提醒",
      "transports": "目标类型和兼容性"
    },
    "copied": "已复制",
    "historyResults": {
      "failed": {
        "title": "失败",
        "description": "RUBISE 尝试了该请求，但它失败或超时。说明内容已经过清理。"
      },
      "skipped": {
        "title": "已跳过",
        "description": "RUBISE 有意没有提交此目标，因为它已被停用、为空、被筛选、被去重或被取代。"
      },
      "pending": {
        "title": "待处理",
        "description": "请求已开始，但尚无最终的服务结果。"
      },
      "accepted": {
        "title": "已接受",
        "description": "Home Assistant 完成了 notify 服务调用。这并不能证明手机已显示或有人读过。"
      },
      "interrupted": {
        "title": "已中断",
        "description": "在得知结果之前，RUBISE 已重新启动或重新加载。"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant 事件",
      "openRubiseTitle": "打开 RUBISE",
      "placeholderTitle": "占位符",
      "groupsPurposeTitle": "为什么使用分组",
      "ruleSeverityTitle": "事件严重级别",
      "timerModeTitle": "定时提醒",
      "alarmEscalationTitle": "警报升级",
      "severityTitle": "严重级别行为",
      "escalationTargetsTitle": "额外目标",
      "actionableOptionalTitle": "设计上为可选",
      "compatibilityTitle": "兼容模式",
      "clearReplaceTitle": "先清除再替换",
      "languageTemplatesTitle": "语言模板",
      "rulesPurposeTitle": "事件路由规则",
      "generalEnableTitle": "启用通知",
      "groupResolutionTitle": "按设备展开",
      "activityGatedTitle": "需要新的活动",
      "replaceIncidentTitle": "按事件替换",
      "deviceLanguageTitle": "通知语言",
      "platformTitle": "平台功能",
      "sosActionsTitle": "SOS 事件操作",
      "currentRegistryTitle": "当前的事件注册表",
      "noPinActionsTitle": "无需 PIN 的操作",
      "validationTitle": "预览和验证",
      "historyRetentionTitle": "保留和清除",
      "generalShortcutsTitle": "配置快捷方式",
      "writingTitle": "撰写有用的消息",
      "emptyGroupTitle": "空的或已停用的分组",
      "reminderRepeatTitle": "重复和最大次数",
      "defaultModeTitle": "默认通知模式",
      "deliveryOrderTitle": "行为解析顺序",
      "deviceTemplatesTitle": "设备专属模板",
      "sharedEngineTitle": "一个共享的送达引擎",
      "volumeOverrideTitle": "音量和设备覆盖",
      "reminderEscalationTitle": "提醒与升级",
      "sosEscalationTitle": "SOS 和胁迫升级",
      "editorDeliveryTitle": "送达行为覆盖",
      "historyGroupsTitle": "分组和已解析的设备",
      "historyDismissedTitle": "已接收和已清除的事件",
      "historyPrivacyTitle": "消息预览和隐私",
      "earlyActivityTitle": "间隔之前的活动",
      "disarmActionTitle": "撤防和 PIN 验证",
      "receiptTitle": "Companion 回执策略",
      "ruleTemplateDifferenceTitle": "路由规则与模板",
      "durableActionsTitle": "持久的受 PIN 保护的操作",
      "deliveryKeysTitle": "可用的送达行为键",
      "ruleTargetsTitle": "目标和重复保护",
      "deviceIdentityTitle": "目标身份和传输",
      "editorReceiptTitle": "回执策略覆盖",
      "groupHistoryTitle": "配置更改后的历史",
      "receiptKeysTitle": "可用的回执策略键",
      "historyReceiptsTitle": "服务接受与回执",
      "deviceLanguageBody": "每台设备都可以独立于面板语言，接收自己的语言。",
      "compatibilityBody": "对替换支持有限的设备，分别发送生命周期消息。",
      "groupsPurposeBody": "分组提供可重复使用的收件人集合，例如管理员或紧急联系人。",
      "historyGroupsBody": "向分组发送会为每台已解析的设备创建一条记录，并保留原始路由。",
      "escalationTargetsBody": "升级目标会在延迟之后被联系，且不会取代即时的事件目标。",
      "openRubiseBody": "“打开 RUBISE”会跳转到相关的面板。它本身不会更改警报或事件状态。",
      "activityGatedBody": "只有在警报仍处于触发状态期间出现符合条件的新传感器活动之后，才会发送提醒。",
      "ruleSeverityBody": "除非存在更具体的事件或消息编辑器覆盖项，否则严重级别会影响设备行为。",
      "actionableOptionalBody": "通知可以只用于提供信息。仅在适合远程控制的地方启用操作。",
      "templateFallbackDiagram": "设备覆盖\n  -> 语言事件覆盖\n  -> 基础事件模板\n  -> 安全的内置后备",
      "escalationEventBody": "可选的事件可让高级自动化作出响应。请使用稳定的名称，并避免在载荷中包含机密。",
      "sosActionsBody": "SOS 确认或解除操作使用事件控制策略和已配置的授权路径。",
      "clearReplaceBody": "在发送较新的阶段之前清除先前的显示，同时不使持久的操作或历史失效。",
      "deviceTemplatesBody": "设备覆盖项可以针对单个端点进行专门定制。请尽量少用覆盖项，以便共享的措辞保持易于维护。",
      "ruleTemplateDifferenceBody": "规则回答“谁接收事件”。消息编辑器回答“他们看到什么”，并且可以覆盖送达行为。",
      "rulesPurposeBody": "规则决定哪些设备或分组接收每个结构化事件。它们不会匹配已渲染的消息标题。",
      "disarmActionBody": "受 PIN 保护的“撤防”会打开安全的 RUBISE 流程。PIN 绝不会存储在模板或通知历史中。",
      "validationBody": "请预览每种语言，并测试目标设备、长名称、操作标签、严重级别、行为和回执。",
      "historyRetentionBody": "清除只会移除通知送达记录，而不会移除警报历史、SOS 历史、配置或事件。",
      "noPinActionsBody": "无需 PIN 的操作需要明确的配置和有限的范围；它们不得变成可重复使用的永久控件。",
      "replaceIncidentBody": "较高的生命周期阶段可以在视觉上替换较早的阶段。“警报已触发”必须比“进入延迟”更新。",
      "escalationSafety": "升级可能会通知更多的人，或暴露 SOS 状态。请测试延迟、重复上限、收件人和监听器。",
      "historyDismissedBody": "受支持的已接收和已清除时间戳是设备交互的证据。“已清除”可能表示被忽略或被替换。",
      "groupHistoryBody": "历史会在其保留期内保留安全的目标和分组名称快照，而不保留服务凭据。",
      "placeholderBody": "请仅使用为该事件列出的占位符。请测试缺失的可选上下文，而不是悄悄插入不相关的数据。",
      "quickSetupIntro": "请按顺序完成这些步骤，以获得可预期的首次设置。在添加升级或设备覆盖之前，请先测试每一层。",
      "alarmEscalationBody": "为未解决的警报配置延迟、严重级别、额外目标、可选事件、重复间隔和最大重复次数。",
      "sosEscalationBody": "SOS 升级是独立的。静默胁迫可能会暴露紧急状态，因此请选择受信任的目标并测试该流程。",
      "editorDeliveryBody": "“继承”保持常规行为。明确设置的“静音”、“振动”或“声音”会覆盖该事件模板，并记录在历史中。",
      "escalationIntro": "仅当警报或 SOS 事件在其延迟之后仍未解决时，才会执行升级。会先通知即时目标。",
      "testingIntro": "请从简单的送达一直测试到生命周期行为。基本测试并不能证明警报路由、覆盖、操作或回执。",
      "emptyGroupBody": "没有已启用目标的分组无法送达。RUBISE 会记录一条安全的已跳过结果，并且不会凭空创造后备收件人。",
      "historyIntro": "通知历史是一份保留时间较短的运行记录，用于说明 RUBISE 为何选择某个目标，以及它能够验证什么。",
      "deviceIdentityBody": "请选择该端点确切的已发现目标或标识符。RUBISE 的友好名称只是一个标签；送达使用已保存的目标类型和传输标识符。",
      "severityBody": "信息、警告、严重和紧急可以解析为静音、振动或声音。明确的消息编辑器覆盖项优先。",
      "generalShortcutsBody": "使用“常规”快捷方式可直接跳转到相关设置。切换选项卡会保留“通知”已持有的草稿值。",
      "reminderRepeatBody": "重复间隔控制之后的提醒。上限用于限制发送次数；在界面说明了该行为的地方，设为零则可持续到问题解决。",
      "actionableIntro": "可操作通知会添加诸如“撤防”或“打开 RUBISE”之类的命令。这些请求仍会经过 RUBISE 的授权和状态检查。",
      "timerModeBody": "当不需要新的活动时，按配置的间隔提醒。消息的重点仍然是警报已触发多久。",
      "actionSecurityWarning": "请将可操作通知视为遥控器。优先使用 PIN 保护、受信任的设备，以及所需权限最小的操作集。",
      "languageTemplatesBody": "一次编辑一个事件和一种语言。设备语言决定所渲染的目录，缺失的自定义文本会沿后备链处理。",
      "reminderEscalationBody": "提醒让当前的收件人保持知情。升级可以在再经过一段延迟后，联系更多的收件人，或触发一个自动化事件。",
      "writingBody": "先陈述生命周期事实，然后是来源和时间。对于提醒，警报持续时间是首要内容，传感器活动是辅助上下文。",
      "historyReceiptsBody": "“已接受”表示 Home Assistant 完成了服务调用。“已由 Companion 确认”表示收到了一个相关联的应用事件。两者都不能证明有人读过。",
      "platformBody": "Android 和 iOS 在通道、替换、回执和操作方面有所不同。RUBISE 会应用受支持的安全字段，同时保持路由一致。",
      "editorIntro": "消息编辑器可自定义已注册事件的标题、正文、行为、回执策略和操作，而不会更改路由规则。",
      "earlyActivityBody": "在提醒到期之前，可能已经观察到活动。引擎会等待配置的时间门限，而不是发送不受控制的重复消息。",
      "editorReceiptBody": "“继承”使用设备的策略。“请求回执”会请求受支持的 Companion 应用提供关联事件。“不请求”则避免等待。",
      "globalDisableWarning": "停用通知可能会移除远程警告和控制途径。在依赖此设置之前，请独立验证本地警笛和面板。",
      "overrideWarning": "声音或音量覆盖可能会绕过手机通常的音量或专注模式预期。请仅将其保留给有意设置的紧急途径，并测试每台设备。",
      "durableActionsBody": "较新的通知或视觉替换不会使较旧的受 PIN 保护的操作失效。结果由有效的 PIN 和当前状态决定。",
      "volumeOverrideBody": "平台覆盖载荷可以让所选的严重级别绕过手机的常规声音行为。支持情况因操作系统和应用版本而异。",
      "securityIntro": "通知可能会暴露家庭状态，并提供远程控制。请对收件人、操作、预览和紧急覆盖应用最小权限。",
      "historyPrivacyBody": "预览存储默认关闭。绝不能存储 PIN、操作令牌、凭据、标签 ID、坐标、服务机密和原始载荷。",
      "deliveryOrderBody": "RUBISE 首先解析明确的消息编辑器覆盖项，然后是事件和警报流策略，接着是严重级别行为，最后是设备默认值。",
      "remindersIntro": "仍在触发的提醒用于报告警报仍处于“已触发”状态。它们独立于最初的“警报已触发”通知，也独立于仅针对传感器的提醒。",
      "ruleTargetsBody": "只选择需要该事件的收件人。直接设备和分组可能会解析到同一个端点；路由会按事件和目标应用重复保护。",
      "groupResolutionBody": "在发送时，分组会展开为已启用的设备。每个目标都会收到自己的语言、行为、服务调用和历史记录，同时保留分组路由。",
      "defaultModeBody": "警报触发事件和没有更具体行为的事件使用设备默认值。严重级别标签用于对其他事件分类，不会取代警报流的默认值。",
      "currentRegistryBody": "正在运行的系统报告了{{count}}个已注册的通知事件定义。技术 ID 用于自动化和故障排除；常规消息使用翻译后的标签。",
      "receiptBody": "Home Assistant 的接受仅证明 notify 调用已完成。受支持的 Companion 应用之后可能会发出已接收或已清除的事件。这些是应用信号，并不能证明有人读过该消息。",
      "devicesIntro": "通知设备是由带类型的 Home Assistant 传输所支撑的 RUBISE 目标。它独立于其友好标签，存储语言、默认行为、严重级别行为、回执策略、平台元数据和功能。",
      "entryTriggeredBoundary": "进入延迟只是触发前的警告。如果警报转为“已触发”，RUBISE 会独立创建并路由“警报已触发”。进入延迟绝不能抑制或代替它。",
      "generalEnableBody": "全局开关控制 RUBISE 的通知派发。关闭它会暂停常规发送，但不会更改警报状态、事件、规则、设备记录，或在其他地方创建的 Home Assistant 通知。",
      "overviewIntro": "RUBISE 会创建一个结构化事件，解析规则和目标，渲染正确的语言和模板，应用送达行为，请 Home Assistant 调用每个 notify 服务，并为每台已解析的设备记录一条送达结果。",
      "pipelineDiagram": "RUBISE 事件\n  -> 事件配置和路由规则\n  -> 分组和设备解析\n  -> 语言和消息模板\n  -> 严重级别和送达行为\n  -> Home Assistant notify 服务\n  -> 可选的 Companion 回执\n  -> 通知历史",
      "sharedEngineBody": "警报生命周期、SOS、传感器提醒、提醒、升级、临时访问、手机离开、系统消息和测试发送，使用相同的设备、分组、行为、语言和历史模型。历史写入失败绝不能阻止警报或 SOS 通知。",
      "mobileAppTransportTitle": "移动应用",
      "html5TransportTitle": "浏览器推送（HTML5）",
      "notifyEntityTransportTitle": "Notify 实体",
      "legacyTransportTitle": "旧版 notify 服务",
      "eventOutputTransportTitle": "事件输出",
      "transportDiscoveryTitle": "发现和所有权",
      "capabilityNegotiationTitle": "感知功能的送达",
      "transportReceiptTitle": "接受和回执的限制",
      "legacyTransportBody": "为不公开 notify 实体的集成调用明确配置的 notify 服务。这样可保持兼容性，但特定于服务的选项不会被视为可移植的功能。",
      "transportsIntro": "RUBISE 将多种 Home Assistant 通知传输规范化为一个路由模型。目标类型决定哪些送达功能可用；不受支持的功能会被省略，而不是靠猜测。",
      "mobileAppTransportBody": "调用由 Companion 应用注册所拥有的 notify.mobile_app_* 服务。这是功能最丰富的目标类型，可能支持可操作按钮、Android 或 iOS 的送达选项、替换行为，以及 Companion 回执事件。",
      "transportDiscoveryBody": "发现会在可用时使用 Home Assistant 的注册表和服务元数据。请手动检查有歧义的候选项；RUBISE 不得通过模糊的名称匹配来指定所有权，也不得悄悄地将目标重定向到家中的另一台设备。",
      "notifyEntityTransportBody": "通过 Home Assistant 支持的 notify 操作，调用已发现的 notify.* 实体。功能取决于拥有该实体的集成，因此除非声明了更丰富的支持，RUBISE 会发送可移植的标题和消息封装。",
      "html5TransportBody": "对已注册的浏览器使用 Home Assistant 的 HTML5 推送。浏览器权限、后台限制和订阅的健康状况都会影响送达。如果注册已过期，请重新注册该浏览器，重新加载 HTML5 推送通知，重新检查，并在出现新的端点时替换已保存的端点。RUBISE 会保留稳定的目标及其路由。不会假定支持仅限移动端的操作、平台通道和 Companion 回执确认。",
      "capabilityNegotiationBody": "只有当目标声明支持时，才会应用操作、回执请求、声音覆盖、平台载荷和替换元数据。语言、模板、分组、规则和历史对每种目标类型都是通用的。",
      "eventOutputTransportBody": "触发一个带有受限的、带版本的通知封装的 Home Assistant 事件。它面向自动化和兼容性桥接，并不能作为设备送达的证明。直接和共享的事件模式，以及标准或最小预设，控制路由和详细程度。",
      "eventOutputPrivacyHelp": "事件输出可以向自动化公开已渲染的通知和警报上下文。请尽可能使用最小输出，验证架构版本，并只转发必需的字段。RUBISE 绝不会在规范封装中包含 PIN、操作令牌、凭据机密或原始位置坐标。",
      "transportReceiptBody": "“已接受”表示 Home Assistant 完成了服务或操作调用。受支持的 Companion 目标之后可能会确认应用回执，受支持的 HTML5 浏览器可能会发出已接收、已点击或已关闭的回调。其他 notify 实体、旧版服务和事件输出可能没有可比的设备端回执，因此历史不得将它们称为已送达或已读。"
    },
    "context": {
      "open": "打开{{section}}帮助",
      "description": "需要此部分的指引吗？无需离开“通知”，即可打开对应的主题。"
    },
    "tests": {
      "group": {
        "title": "分组展开",
        "description": "确认每台已解析的设备都有一条历史结果。"
      },
      "severity": {
        "title": "严重级别行为",
        "description": "测试信息、警告、严重和紧急的映射。"
      },
      "editor": {
        "title": "模板后备",
        "description": "测试语言、长标签、缺失的上下文和行为覆盖。"
      },
      "actionable": {
        "title": "操作授权",
        "description": "测试有效和无效的 PIN、状态拒绝、持久的较旧操作以及事件控制。"
      },
      "basic": {
        "title": "基本设备送达",
        "description": "向每台已配置的设备发送一条普通测试。"
      },
      "reminder": {
        "title": "仍在触发的提醒",
        "description": "验证时间、活动门控、以警报为重点的措辞和停止行为。"
      },
      "override": {
        "title": "声音和音量覆盖",
        "description": "在真实手机上，结合其专注模式和音量设置，验证紧急事件。"
      },
      "escalation": {
        "title": "升级延迟和重复",
        "description": "验证额外目标、事件触发、间隔和最大次数。"
      },
      "lifecycle": {
        "title": "从进入延迟到警报已触发",
        "description": "让进入延迟到期，并验证有一条单独的“警报已触发”通知和历史记录。"
      },
      "receipt": {
        "title": "回执关联",
        "description": "验证受支持的已接收或已清除事件与正确的行相匹配；缺失的回执仍为未知。"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "什么都没有发送",
        "description": "请检查全局开关、事件规则、设备、notify 服务、分组成员和已跳过的历史。"
      },
      "actionRejected": {
        "title": "操作被拒绝",
        "description": "请检查 PIN 授权、锁定、当前状态、权限和无需 PIN 的范围。"
      },
      "noSound": {
        "title": "手机保持静音",
        "description": "请检查已解析的行为、严重级别映射、通道、专注模式、音量和平台限制。"
      },
      "olderAction": {
        "title": "较旧的操作仍然有效",
        "description": "对于持久的受 PIN 保护的操作，这是预期的行为；结果由有效的 PIN 和当前状态决定。"
      },
      "overrideMissing": {
        "title": "音量覆盖没有生效",
        "description": "请验证所选的严重级别、实际生效的“声音”行为、平台支持和历史详情。"
      },
      "editorOverride": {
        "title": "消息编辑器的行为不同",
        "description": "明确的事件覆盖项优先于设备默认值。选择“继承”可恢复常规解析。"
      },
      "partialGroup": {
        "title": "只有部分分组成员收到了",
        "description": "按分组筛选，并逐台比较设备是否有已停用、已跳过、失败或不受支持的结果。"
      },
      "actionsMissing": {
        "title": "缺少通知操作",
        "description": "请确认该事件和设备支持操作，并且发送时使用了可操作的路径。"
      },
      "receiptMissing": {
        "title": "没有出现 Companion 回执",
        "description": "支持情况各不相同。请确认已请求回执，并检查未匹配的诊断信息。没有回执表示未知，并不证明失败。"
      },
      "triggerMissing": {
        "title": "进入延迟已到，但“警报已触发”没有到",
        "description": "确认警报已进入“已触发”，并且“警报已触发”已启用且已路由。进入延迟绝不能作为替代。"
      },
      "acceptedNotReceived": {
        "title": "历史显示“已接受”，但手机没有显示",
        "description": "“已接受”仅表示 Home Assistant 接受了该调用。请检查网络、应用注册、操作系统限制、通道和权限。"
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "发送基本测试",
        "description": "确认 Home Assistant 接受了该服务调用，并且目标端点收到了它。"
      },
      "rules": {
        "title": "分配事件规则",
        "description": "为已注册的事件选择收件人和严重级别。"
      },
      "editor": {
        "title": "自定义消息",
        "description": "预览翻译、占位符、行为、回执策略和操作。"
      },
      "reminders": {
        "title": "配置提醒",
        "description": "选择仅定时或按活动门控、重复间隔和上限。"
      },
      "configureDevice": {
        "title": "配置每台设备",
        "description": "设置语言、默认模式、严重级别行为、回执策略和必要的平台覆盖。"
      },
      "groups": {
        "title": "建立收件人分组",
        "description": "创建可重复使用的分组，并确认每个成员都已启用。"
      },
      "discover": {
        "title": "发现或添加设备",
        "description": "注册每个目标 notify 服务，并为其起一个清晰的名称。"
      },
      "actionable": {
        "title": "启用所需的操作",
        "description": "优先使用受 PIN 保护的操作，并同时测试被拒绝和成功的情况。"
      },
      "escalation": {
        "title": "谨慎添加升级",
        "description": "选择延迟的额外目标、可选事件和有上限的重复。"
      },
      "history": {
        "title": "核对通知历史",
        "description": "检查每台设备的尝试、路由、接受、回执、失败和跳过情况。"
      },
      "enable": {
        "title": "启用通知送达",
        "description": "开启“通知”，并确认 Home Assistant 的 notify 服务可用。"
      }
    },
    "title": "通知帮助",
    "tableOfContents": "通知帮助主题",
    "copyAria": "将示例复制到剪贴板",
    "unavailable": "通知帮助暂时不可用。",
    "deliveryUnaffected": "通知配置和送达仍然可用。",
    "security": {
      "coordinates": "通知及其历史不得存储 GPS 坐标或追踪器载荷。",
      "receipts": "Companion 回执确认的是一个相关联的应用事件，而不是有人读过或理解了消息。",
      "tokens": "操作签名、webhook URL、服务凭据和原始载荷不包含在面向用户的历史和帮助元数据中。",
      "sharedDevices": "请检查共享平板电脑、分组、升级目标和预览，因为消息可能会泄露家庭和安全信息。",
      "pin": "PIN 只会通过安全的警报或事件流程进行验证，绝不应出现在模板、预览、历史或诊断信息中。"
    },
    "readOnly": "本指南是只读的。打开它不会保存设置、丢弃草稿或发送通知。",
    "metadataUnavailable": "无法加载实时通知注册表。设置指南仍然可用，但技术列表可能不完整。",
    "introduction": "从路由到设备接收，设置、测试和排查 RUBISE 通知。本指南遵循当前的通知引擎。"
  },
  "credentialManager": {
    "title": "凭据管理",
    "tabs": {
      "credentials": "凭据",
      "help": "帮助",
      "readers": "读卡器"
    },
    "actions": {
      "activity": "活动",
      "test": "测试",
      "add": "添加凭据",
      "close": "关闭",
      "next": "下一个",
      "previous": "上一个",
      "addOverride": "添加覆盖",
      "removeSource": "移除来源",
      "applyFilters": "应用筛选",
      "runSafeTest": "运行安全测试",
      "removeOverride": "移除覆盖",
      "enroll": "录入凭据",
      "forgetReader": "忘记过期的读卡器",
      "configureBehavior": "配置读卡器行为",
      "configureSource": "配置或移除来源",
      "clearAll": "全部清除",
      "cleanupNow": "立即清理",
      "deleteFiltered": "删除已筛选项",
      "enableReader": "启用读卡器",
      "disableReader": "停用读卡器",
      "restoreReader": "恢复读卡器",
      "configureDefault": "配置默认值",
      "addTag": "添加标签或指纹"
    },
    "labels": {
      "active": "活动",
      "signed_out": "已登出",
      "disabled": "已停用",
      "removed": "已移除",
      "unavailable": "不可用",
      "event": "事件",
      "result": "结果",
      "allUsers": "所有用户",
      "allCredentials": "所有凭据",
      "allReaders": "所有读卡器",
      "chooseCredential": "选择凭据",
      "chooseReader": "选择读卡器",
      "unknownReader": "未知读卡器",
      "reader": "读卡器",
      "orphaned": "孤立",
      "replaced": "已替换",
      "credential": "凭据",
      "unknownUser": "未知用户",
      "securityCapability": "安全能力",
      "additionalVerification": "附加验证",
      "review": "审核",
      "user": "用户",
      "label": "标签"
    },
    "behavior": {
      "identifyOnly": "仅识别",
      "directAction": "直接操作",
      "singleAction": "单次操作",
      "inheritReader": "继承读卡器设置",
      "credentialOnly": "仅凭据",
      "authorizeNextAction": "身份验证",
      "credentialThenPin": "先凭据，再 PIN",
      "stateAware": "状态感知布防／撤防"
    },
    "readers": {
      "overrides": "凭据和读卡器覆盖",
      "sources": {
        "homeAssistant": "Home Assistant 标签",
        "esphome": "ESPHome 读卡器",
        "mqtt": "MQTT 读卡器",
        "rfBridge": "RF Bridge 读卡器",
        "external": "外部读卡器",
        "companion": "Home Assistant／Companion 读卡器"
      },
      "safeFallback": "安全的系统后备",
      "inactiveGroup": "不可用、已移除和孤立",
      "safeFallbackHelp": "仅当凭据加读卡器覆盖与读卡器默认值都未选择行为时才使用。",
      "overridesHelp": "仅当某一凭据在某一读卡器上应有不同行为时才使用这些。配对覆盖优先于凭据默认值；孤立的覆盖仍然可见，但无法授予权限。",
      "retiredHelp": "保留此读卡器是为了审计和孤立策略的可见性。它无法识别、授权、录入或执行操作。",
      "pairHelp": "此例外仅适用于上面指定的凭据和读卡器。移除它即可恢复为凭据默认值。",
      "openEsphomeManager": "打开 ESPHome 管理器",
      "labels": {
        "growStatus": "Grow 模块",
        "desiredMethod": "期望的方法",
        "expectedFirmware": "期望的固件",
        "observedFirmware": "观察到的固件"
      },
      "readiness": {
        "ready": "可以录入",
        "notReady": "尚不能录入"
      },
      "chooseExactBinding": "选择确切的读卡器绑定",
      "availableUnlinked": "可用／未关联的 ESPHome 读卡器",
      "physicalManagedByEsphome": "由 ESPHome 管理器管理的物理读卡器",
      "exactBindingRequired": "开始指纹录入之前，请选择身份已验证的当前读卡器绑定。",
      "availableUnlinkedHelp": "查看未关联到当前读卡器绑定、需要生命周期修复或处于离线状态的受管 ESPHome 读卡器。",
      "physicalManagedByEsphomeHelp": "固件、模块安全、恢复、更换和硬件诊断均在 ESPHome 管理器中控制。凭据管理只管理逻辑绑定和录入。",
      "templatePolicy": "现有模板",
      "chooseAdoptUser": "选择拥有此指纹的用户",
      "templatePolicyAdoptConfirm": "采用匹配的模板",
      "templatePolicyFresh": "录入到下一个空槽位",
      "templatePolicyErase": "清除模板并重新录入",
      "templatePolicyAdopt": "保留并采用现有模板（实时匹配）",
      "templatePolicyAdoptMatched": "匹配的槽位{{slot}}。请选择用户和标签。仅凭槽位编号不会分配所有权。",
      "templatePolicyHelp": "只有在显示出匹配的槽位后，才采用实时匹配；槽位编号绝不会分配所有权。清除会删除模块上的所有模板，包括已分配给用户的指纹。",
      "templateInventory": "物理模块清单：{{capacity}}个槽位中已占用{{occupied}}个。",
      "policySummary": "行为：{{behavior}} · 验证：{{verification}} · 最大权限：{{capability}}"
    },
    "test": {
      "ready": "就绪",
      "needsAttention": "需要关注",
      "testing": "正在测试…",
      "title": "测试标签和指纹",
      "help": "此测试会判断识别就绪状态和有效策略。它绝不会录入凭据，也不会操作警报。",
      "scanHelp": "刷一下标签或按一下手指，看看能否识别。测试期间，在此读卡器上的扫描只会在这里显示结果，不会控制警报。其他读卡器照常工作。",
      "start": "开始测试",
      "stop": "停止测试",
      "waiting": "正在等待扫描。剩余时间：{{time}}",
      "ended": "测试已结束。",
      "endedArmed": "警报已不再处于撤防状态，因此测试已结束。扫描已恢复正常。",
      "withoutScan": "不扫描直接检查",
      "recognized": "已识别",
      "notRecognized": "未识别",
      "refused": "已识别，但被拒绝",
      "outcome": "正常使用时：{{result}}",
      "failed": "无法启动或更新扫描测试。",
      "reasons": {
        "credentialDisabled": "此凭据已停用。",
        "userDisabled": "此人的账户已停用。",
        "access": "此人的访问权限目前无效。",
        "credentialKind": "此读卡器不接受这种类型的凭据。",
        "role": "此人的角色不允许使用此读卡器。",
        "credentialReader": "此凭据不允许在此读卡器上使用。",
        "reader": "此读卡器已停用或信任级别不足。",
        "action": "此操作不被允许或尚未设置。",
        "tagContent": "标签内容已更改或无法核对。",
        "fingerprintModule": "指纹模块无法验证此次扫描。",
        "tagReader": "此标签未设置为在此读卡器上使用。",
        "tagLimits": "此标签现在无法使用。请在“配方”中检查其日期、时间和最后一天。"
      }
    },
    "help": {
      "policy": "策略",
      "troubleshooting": "故障排除",
      "verify": "验证",
      "present": "出示",
      "security": "安全",
      "ownership": "所有权",
      "flow": "工作原理",
      "applyPolicy": "应用策略",
      "flowTitle": "凭据流程",
      "topics": "凭据管理帮助主题",
      "presentHelp": "读卡器上报一个凭据别名。",
      "verifyHelp": "RUBISE 识别其所属用户并检查访问权限。",
      "applyPolicyHelp": "覆盖，其次是读卡器默认值，最后是安全后备。",
      "troubleshootingHelp": "使用“测试”可确认识别情况和有效策略，而不会布防或撤防。请在各自所属的面板中配置 ESPHome 和 MQTT 传输。已移除的读卡器会保留可见以供审计，直到被明确忘记。"
    },
    "activity": {
      "loading": "正在加载…",
      "title": "凭据活动",
      "records": "{{count}}条记录 · 第{{page}}页，共{{pages}}页",
      "cleanupHelp": "清理操作需要管理员 PIN 和配置锁定授权。“删除已筛选项”至少需要一个启用的筛选条件。",
      "entry": "凭据活动",
      "actions": {
        "credential_authenticated": "凭据已接受",
        "credential_denied": "凭据被拒绝",
        "credential_identity_denied": "凭据被拒绝",
        "credential_identity_seen": "凭据已识别",
        "credential_identity_missing": "未知凭据",
        "credential_identity_unknown_reader": "来自未知读卡器的扫描",
        "credential_identity_created": "凭据已创建",
        "credential_identity_deleted": "凭据已删除",
        "credential_alias_added": "别名已添加",
        "credential_alias_deleted": "别名已删除",
        "credential_alias_revoked": "别名已撤销",
        "credential_removed": "凭据已移除",
        "credential_authorization_defaults_changed": "授权默认值已更改",
        "credential_enrollment_started": "录入已开始",
        "credential_enrollment_scan_captured": "已采集录入扫描",
        "credential_enrollment_verified": "录入已验证",
        "credential_enrollment_completed": "录入已完成",
        "credential_enrollment_cancelled": "录入已取消",
        "credential_enrollment_failed": "录入失败",
        "credential_enrollment_confirmation_failed": "录入确认失败",
        "credential_enrollment_duplicate": "凭据已录入过",
        "credential_enrollment_mismatch": "录入扫描不匹配",
        "credential_enrollment_wrong_device": "来自错误读卡器的扫描",
        "credential_enrollment_inventory_rejected": "读卡器清单被拒绝",
        "credential_enrollment_event_ignored": "录入事件已忽略",
        "credential_enrollment_changed": "录入已更改",
        "credential_enrollment_update": "录入已更新",
        "credential_session_started": "授权已开始",
        "credential_session_consumed": "授权已使用",
        "credential_session_denied": "授权被拒绝",
        "credential_session_expired": "授权已过期",
        "credential_session_invalidated": "授权已取消",
        "credential_session_absent": "没有进行中的授权",
        "credential_issuance_prepared": "凭据签发已准备",
        "credential_issuance_cancelled": "凭据签发已取消",
        "credential_issued": "凭据已签发",
        "fingerprint_backend_mapping_removed": "指纹映射已移除",
        "fingerprint_delete_requested": "已请求删除指纹",
        "credential_scan_test_started": "扫描测试已开始",
        "credential_scan_test_ended": "扫描测试已结束",
        "tag_run": "已使用标签"
      },
      "results": {
        "success": "成功",
        "failure": "失败",
        "denied": "已拒绝",
        "accepted": "已接受",
        "failed": "失败",
        "info": "信息",
        "pending": "待处理",
        "cancelled": "已取消"
      }
    },
    "add": {
      "failed": "无法创建凭据。",
      "help": "请先创建逻辑凭据。在你录入或关联读卡器别名之前，它保持未激活状态。"
    },
    "discovery": {
      "notAdded": "未添加",
      "added": "已添加",
      "add": "以停用状态添加",
      "deviceId": "Home Assistant 设备 ID",
      "title": "查找读卡器",
      "scanning": "正在查找读卡器…",
      "scan": "查找可能的读卡器",
      "showAll": "显示所有 HA 设备",
      "unknownIntegration": "未知集成",
      "manual": "高级：按 Home Assistant 设备 ID 添加",
      "help": "查找会发出 tag_scanned 事件的 Home Assistant 设备以及受管的 ESPHome 读卡器。新读卡器一开始为停用状态且仅识别。Home Assistant 读卡器在其首次扫描到达时，也可以被安全地学习。",
      "working": "处理中…",
      "actions": {
        "enable": "启用读卡器",
        "restore": "恢复读卡器",
        "open": "打开读卡器",
        "diagnose": "诊断读卡器",
        "add_to_reader_bindings": "添加到读卡器绑定",
        "forget_and_add": "忘记抑制并添加",
        "retire_and_add": "淘汰过期绑定并添加"
      },
      "states": {
        "not_registered": "未注册",
        "active_current": "当前绑定",
        "offline": "读卡器离线",
        "stale_incarnation": "过期的读卡器实例",
        "suppressed": "重新发现已被抑制",
        "disabled_current": "当前绑定已停用",
        "excluded_current": "当前绑定已被排除"
      },
      "actionFailed": "无法完成读卡器生命周期操作。",
      "noEsphomeReaders": "未找到可用或未关联的 ESPHome 凭据读卡器。"
    },
    "defaults": {
      "title": "凭据默认值",
      "help": "选择每种凭据在所有兼容读卡器上通常的行为。特定的凭据加读卡器覆盖仍然优先。"
    },
    "scope": {
      "manualCompatibility": "高级：旧版或外部控件 ID",
      "selectedHelp": "只有勾选的 RUBISE 或 Home Assistant 控件才能使用该授权。",
      "anyHelp": "任何受支持的交互式 RUBISE 或 Home Assistant 警报控件都可以使用它。后台自动化和管理操作仍被排除。",
      "linkedHelp": "只有与此读卡器在物理或逻辑上关联的控件才能使用该授权。专用的受管读卡器关联到 RUBISE 内置的交互式警报控件；受管警报面板则关联到其自身。对于其他未关联的读卡器，请使用“所选控件”。"
    },
    "policy": {
      "inheritHelp": "使用优先级链中的下一个已配置策略。",
      "identifyHelp": "记录是谁出示了凭据，但不授权也不操作警报。",
      "authenticateHelp": "为下一次符合条件的交互式警报操作创建一次性的短期授权。",
      "directHelp": "在所有访问和读卡器检查通过后，立即请求已配置的警报操作。"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "此固件使用受保护的重新刷写流程。请打开关联的 ESPHome Builder 定义，完成指示的刷写阶段，然后在读卡器重新连接后返回此处。",
      "shortStates": {
        "offline": "离线",
        "action_registration_pending": "操作待处理",
        "component_failed": "组件失败",
        "firmware_manifest_unavailable": "缺少清单",
        "firmware_mismatch": "固件不匹配",
        "native_stage2_required": "需要第 2 阶段",
        "native_stage2_ready": "原生已保护",
        "protected_verified": "已保护",
        "unprotected": "未保护",
        "provisioning": "配置中",
        "provisioning_required": "需要设置",
        "recovery_required": "需要恢复",
        "verification_unavailable": "无法验证",
        "inventory_mismatch": "清单不匹配",
        "replacement_suspected": "疑似被替换",
        "disabling": "正在停用",
        "revision_stale": "重试恢复",
        "preview_required": "重新打开恢复",
        "service_rejected": "操作被拒绝"
      },
      "actions": {
        "recover": "恢复",
        "verify": "立即验证",
        "provision": "设置读卡器",
        "replace": "更换模块",
        "disable": "停用保护",
        "refreshStatus": "刷新固件状态",
        "setup_new": "设置此模块",
        "verifyCredentials": "验证凭据",
        "restore_credentials": "恢复凭据",
        "enterCredentials": "输入模块授权凭据",
        "useFactoryProfile": "使用标准 Grow 出厂配置",
        "recoverExisting": "恢复现有模块",
        "reconnectExisting": "重新连接现有模块",
        "delete_slot": "删除槽位",
        "manageSlots": "管理已保存的槽位",
        "reviewSlots": "查看已保存的指纹",
        "setup_with_templates": "设置并审核模板",
        "reconnect_existing": "重新连接已注册的模块"
      },
      "working": "处理中…",
      "dialogTitles": {
        "provision": "保护指纹模块",
        "verify": "验证指纹模块",
        "replace": "更换指纹模块",
        "recover": "设置或修复指纹读卡器",
        "disable": "停用指纹保护",
        "setup_new": "保护并设置模块",
        "restore_credentials": "恢复已验证的模块凭据",
        "restore_credentials_input": "输入模块授权凭据",
        "slots": "已保存的指纹槽位",
        "delete_slot": "删除已保存的指纹槽位",
        "setup_with_templates": "设置并审核已保存的指纹",
        "reconnect_existing": "重新连接已注册的指纹模块"
      },
      "title": "指纹模块保护",
      "failure": "保护检查失败：{{reason}}",
      "states": {
        "offline": "指纹读卡器离线。",
        "action_registration_pending": "读卡器已在线，但所需的 Home Assistant 操作仍在注册。请稍等片刻，然后刷新固件状态。",
        "component_failed": "指纹模块未通过 UART 响应。请将 ESP32 TX 连接到模块 RX，将 ESP32 RX 连接到模块 TX，共地，波特率为 57,600。UART 信号使用 3.3 V 逻辑，但这不一定是模块的供电电压：请将模块 V+ 连接到其数据手册要求的电压（光学 300 槽位的 Grow 模块通常为 5 V）。请勿将 TX 连接到 TX。",
        "firmware_manifest_unavailable": "读卡器尚未发布兼容的固件清单。",
        "firmware_mismatch": "实际固件与配置的指纹安全方法不符。",
        "native_stage2_required": "原生保护的第 1 阶段已安装。在录入或验证之前，请刷写第 2 阶段。",
        "native_stage2_ready": "原生双次刷写保护的第 2 阶段已生效。",
        "protected_verified": "此读卡器已绑定到其经过验证的物理指纹模块。",
        "provisioning": "正在配置模块安全。指纹授权仍被阻止。",
        "unprotected": "模块绑定已停用。可能会接受另一个已占用槽位相同的模块。",
        "replacement_suspected": "已连接的模块未能证明预期的身份。指纹授权已被隔离。",
        "recovery_required": "本地保护密钥不可用，或被中断的操作需要管理员恢复。没有有效的当前密码，无法通过软件重置 Grow 模块；如果没有任何保险库候选项能通过验证，请使用有文档说明的厂商恢复方式，或更换模块。",
        "inventory_mismatch": "模块的槽位清单发生了意外变化。恢复指纹访问之前，请检查该模块。",
        "provisioning_required": "保护已启用，但必须先保护物理模块，指纹才能授权操作。",
        "verification_unavailable": "最近一次模块验证未能完成。使用指纹之前请先执行“恢复”。",
        "disabling": "模块正在重置为出厂安全值。在更改被持久保存之前，指纹授权仍被阻止。",
        "esphome_entry_unavailable": "该读卡器的 ESPHome 集成条目未加载。请重新加载它，并确认节点重新连接。",
        "firmware_update_required": "已安装的固件无法响应按需的指纹状态请求。请使用当前的 RUBISE 定义重新刷写。",
        "firmware_response_timeout": "RUBISE 请求了新的固件清单，但读卡器未能及时响应。请检查 HA 操作权限、连接性以及生成的状态操作。",
        "ha_actions_disabled": "Home Assistant 正在阻止此 ESPHome 设备发送的操作。请打开“设置”>“设备与服务”>“ESPHome”，打开此设备的配置，并启用“允许设备执行 Home Assistant 操作”。",
        "ha_actions_unknown": "RUBISE 无法验证此 ESPHome 设备的 Home Assistant 操作权限。请确认其 ESPHome 集成条目仍然拥有该受管设备、已加载，并且允许 Home Assistant 操作。",
        "unknown": "指纹就绪状态尚未确认。请在 ESPHome 管理器中刷新或诊断该读卡器。",
        "preview_required": "此确认已过期，或不再与读卡器匹配。请从当前读卡器卡片重新开始该操作。",
        "service_rejected": "Home Assistant 拒绝了指纹操作载荷。请重新加载 RUBISE 并重试“恢复”。如果问题仍然存在，请重新刷写读卡器 YAML。",
        "revision_stale": "在此确认打开之后，读卡器配置发生了变化。请查看当前状态并重新开始该操作。",
        "verification_required": "固件已连接，但保险库中的模块凭据在本次启动会话中尚未通过验证。请使用“恢复”。"
      },
      "freshEnrollmentRequired": "每个指纹都必须在更换后的模块上重新录入。现有的槽位编号不被信任。",
      "previews": {
        "replace": "RUBISE 将创建新的模块绑定代数。所有之前的指纹凭据都会被暂停，需要重新录入。",
        "verify": "RUBISE 将验证当前模块，并将其容量、安全级别和完整槽位清单与受保护的记录进行比对。",
        "recover": "RUBISE 会先尝试当前的密钥、已持久化的部分阶段配对，以及被中断操作遗留的、未被隔离的本地恢复条目。这些检查是只读的；只有在其中一项通过验证后，才会更改模块的 NVM。在最终验证成功之前，指纹仍被阻止。",
        "provision": "RUBISE 将保留物理上存在的现有模板，设置私有的模块密码和地址，验证槽位清单，并将凭据绑定到此模块。",
        "disable": "RUBISE 将验证当前模块，把其密码和地址重置为出厂默认值，然后允许旧版仅按槽位匹配。这会降低更换保护。",
        "restore_credentials_input": "输入已知的当前密码和地址。RUBISE 在提供保存任何内容之前，会先执行只读验证和清单验证。",
        "setup_new": "此空模块已通过已知的出厂配置验证。请在 RUBISE 创建新的绑定代数并安装随机保护凭据之前确认。",
        "restore_credentials": "提交的授权元组在当前启动会话中已通过验证。在恢复加密的保险库条目或保护空模块之前，请先确认已隐去敏感信息的结果。",
        "delete_slot": "删除之前，请先查看此未绑定的物理模板。已绑定的凭据必须在凭据管理中移除。",
        "slots": "RUBISE 将验证受保护的模块并读取其完整的槽位清单。这不会更改模块。",
        "setup_with_templates": "此首次出现的模块已通过已知的出厂配置验证，并且包含已保存的指纹。RUBISE 将在不清除模板的情况下保护它，然后打开已保存指纹的审核。",
        "reconnect_existing": "通过出厂验证的模块清单与此已注册读卡器完全一致。RUBISE 将恢复现有的受保护元组，并保留其绑定、代数和凭据分配。"
      },
      "refreshingStatus": "正在刷新固件状态…",
      "statusReady": "指纹读卡器固件和 Grow 模块已可以录入。",
      "credentials": {
        "address": "当前模块地址",
        "password": "当前模块密码",
        "addressHelp": "必须恰好为八位十六进制数字。标准出厂地址：FFFFFFFF。",
        "passwordHelp": "必须恰好为八位十六进制数字。仅验证一次，绝不会返回浏览器。"
      },
      "appearsFactoryDefault": "看似出厂默认",
      "inventoryCount": "已验证的模板数量：{{count}}",
      "detection": {
        "unsupported": "此固件无法执行受保护的模块设置。",
        "factory_empty": "看似出厂默认且为空。可以进行受保护的设置。",
        "unreachable": "模块未响应有界的只读检测探测。",
        "known_protected": "现有的保险库授权元组可验证此模块。",
        "ambiguous": "模块的响应不一致。更改安全设置之前请检查诊断信息。",
        "credentials_required": "模块可以通信，但 RUBISE 已知的授权元组都无法验证它。",
        "factory_with_templates": "出厂凭据验证通过，但存在模板。在更换或采用审核完成之前，设置被阻止。",
        "known_recoverable": "同一模块绑定的持久化授权元组可验证它。恢复会保留其模板、槽位、代数和凭据绑定。"
      },
      "credentialResults": {
        "restore_known_binding": "凭据与此读卡器受信任的模块绑定相符。",
        "setup_empty": "凭据可验证一个空模块。RUBISE 将用新的受保护凭据替换它们。",
        "inventory_review_required": "凭据验证通过，但清单无法继承此绑定。请使用更换或采用审核。"
      },
      "credentialsAcknowledgement": "仅在实时验证和清单验证成功后，才保存这些凭据。",
      "credentialsRestored": "模块授权凭据已验证并恢复。录入之前请刷新就绪状态。",
      "setupAcknowledgement": "我了解在保护于在线状态下被停用之前，该模块将被锁定到此 RUBISE 安装。",
      "freshEnrollmentAcknowledgement": "我了解之前的指纹绑定将被暂停，且每个指纹都必须重新录入。",
      "setupWarnings": "Grow 硬件无法证明它确实是全新的。RUBISE 将永久更改此模块的密码和地址，新的凭据只会存在于加密的本地保险库中。保护启用期间，原装或出厂默认配置无法使用它。在将其移至另一个控制器之前，请在模块在线时停用保护。如果同时丢失保险库和模块凭据，可能需要厂商恢复或更换模块。设置不会录入或清除指纹模板。",
      "slots": {
        "delete": "删除",
        "slot": "槽位{{slot}}",
        "empty": "{{count}}个空槽位",
        "identifyAssign": "识别并分配",
        "bindingSummary": "已绑定{{bound}}个 · 未绑定{{unbound}}个",
        "unbound": "未绑定的物理模板",
        "summary": "{{capacity}}个槽位中已占用{{occupied}}个",
        "none": "该模块没有已保存的指纹模板。",
        "bound": "已绑定到{{name}}。请在凭据管理中移除。",
        "deleted": "已删除已保存的指纹槽位，并更新了已验证的清单。",
        "deleteWarning": "要删除存储在物理槽位{{slot}}中的指纹模板吗？此操作无法撤销。"
      },
      "uiStates": {
        "ready": "就绪",
        "checking": "正在检查模块",
        "reviewTemplates": "查看已保存的指纹",
        "reconnecting": "正在自动重新连接",
        "replacementRequired": "需要审核更换",
        "reconnectRequired": "需要确认重新连接"
      },
      "reconciliation": {
        "ready": "模块已自动验证。",
        "recovered": "被中断的模块保护已自动恢复。",
        "factory_empty": "此模块看似出厂默认，可以进行设置。",
        "unreachable": "模块未响应有界的授权检查。",
        "ambiguous": "模块已响应，但无法安全地判断其状态。",
        "disable_completed": "被中断的停用保护操作已自动完成。",
        "inventory_mismatch": "已保存的指纹清单与此已注册模块不符。",
        "credentials_required": "模块可以通信，但没有已知的授权元组能通过验证。",
        "factory_with_templates": "此模块看似出厂默认，并包含需要审核的已保存指纹。",
        "factory_reconnect_required": "已注册的模块正在使用出厂授权，需要确认重新连接。",
        "known_protected": "已注册的 RUBISE 授权元组验证通过。",
        "unsupported": "已安装的固件不支持此协调流程。",
        "known_recoverable": "已保存的恢复凭据验证通过。使用此读卡器之前，请确认恢复。"
      }
    },
    "companion": {
      "unassigned": "未分配",
      "assignedUser": "已分配的 RUBISE 用户",
      "chooseUser": "选择用户",
      "status": {
        "ready": "就绪",
        "notReady": "未就绪"
      },
      "actions": {
        "disarm": "撤防",
        "arm_home": "在家布防",
        "arm_away": "离家布防",
        "arm_night": "夜间布防",
        "arm_vacation": "度假布防",
        "arm_custom_bypass": "自定义旁路布防"
      },
      "profiles": {
        "personal": "个人",
        "notification_only": "仅通知",
        "shared_alarm_interface": "警报面板"
      },
      "capabilities": {
        "supported": "支持",
        "unsupported": "不支持",
        "unknown": "能力未知"
      },
      "policies": {
        "rubise_pin": "RUBISE PIN",
        "inherit": "继承全局策略",
        "secure_device": "安全设备批准",
        "secure_device_with_pin_fallback": "安全设备，PIN 作为后备"
      },
      "check": "检查就绪状态",
      "reason": "就绪状态：{{reason}}",
      "unassign": "取消分配设备",
      "configure": "配置安全性",
      "usageProfile": "设备使用配置文件",
      "actionOverrides": "按操作覆盖",
      "dialogTitle": "安全操作 — {{name}}",
      "secureApproval": "安全设备批准",
      "title": "个人 Companion 设备",
      "pinFallback": "允许 RUBISE PIN 后备",
      "defaultPolicy": "默认的受保护操作策略",
      "ready": "安全设备批准已就绪。",
      "userSummary": "已分配{{count}}台 Companion 设备",
      "saved": "Companion 设备安全设置已保存。",
      "notReady": "安全设备批准未就绪：{{reason}}。",
      "profileHelp": {
        "notification_only": "仅接收通知，无法批准受保护的操作。",
        "personal": "由一名已分配用户控制的设备。符合安全设备批准的条件。",
        "shared_alarm_interface": "共享的警报控制设备。它可以接收通知，但不能冒充某一位用户进行安全批准。"
      },
      "empty": "没有已注册的 Companion App 通知目标。请先在“设备”中发现一个。",
      "sosUnchanged": "SOS 确认和清除保持其现有的 RUBISE PIN 和受信任设备策略；此设置不会扩大 SOS 权限。",
      "securityWarning": "请仅分配由此用户控制的个人设备。共享警报平板电脑和仅通知设备无法批准受保护的操作。",
      "pinFallbackHelp": "当无法安全地提供安全批准时，生成现有的 PIN 操作。点击按钮之后若出现安全不匹配或重放，绝不会回退。",
      "secureApprovalHelp": "允许此个人设备在设备身份验证后批准符合条件的通知操作。该授权为一次性、短时效，并绑定到此设备、用户、操作和事件。",
      "description": "将受信任的 Companion App 通知目标分配给 RUBISE 用户，并选择受保护的警报操作如何获得批准。凭据管理是这一安全关系的唯一权威来源。"
    },
    "errors": {
      "haReaderAddFailed": "无法添加 Home Assistant 读卡器。",
      "defaultsSaveFailed": "无法保存凭据默认值。",
      "activityLoadFailed": "无法加载凭据活动。",
      "readerPolicySaveFailed": "无法保存凭据读卡器策略。",
      "readerRestoreFailed": "无法恢复凭据读卡器。",
      "enrollmentFailed": "无法完成凭据录入。",
      "bindingSaveFailed": "无法保存凭据读卡器绑定。",
      "haDiscoveryFailed": "无法完成 Home Assistant 读卡器发现。",
      "esphomeDiscoveryFailed": "无法完成 ESPHome 读卡器发现。",
      "policyTestFailed": "无法完成凭据策略测试。",
      "bindingRemoveFailed": "无法移除凭据读卡器绑定。",
      "activityCleanupFailed": "无法完成凭据活动清理。",
      "fingerprintPreviewFailed": "无法加载指纹保护预览。",
      "enrollmentStatusFailed": "无法刷新凭据录入状态。",
      "fingerprintOperationFailed": "无法完成指纹保护操作。",
      "readerLifecycleFailed": "无法完成凭据读卡器生命周期更改。",
      "alarm_not_disarmed": "请先撤防警报，再开始测试。",
      "test_busy": "另一项测试或录入正在进行。请等它结束后再试。"
    },
    "capability": {
      "untrusted": "不受信任",
      "identity_only": "仅识别",
      "authentication": "身份验证",
      "direct_action": "直接操作"
    },
    "actionTags": {
      "title": "执行操作的标签",
      "count_one": "{{count}} 个标签",
      "count": "{{count}} 个标签",
      "edit": "在“配方”中编辑",
      "purpose": "它用来做什么？",
      "person": "表明是谁",
      "personHelp": "以此人的身份布防和撤防的标签、卡片或手指。",
      "actions": "执行操作",
      "actionsHelp": "用来关灯、夜间布防等的贴纸或二维码。在“配方”中设置。",
      "homeAssistantTitle": "Home Assistant 标签",
      "homeAssistantHelp": "RUBISE 没有这些标签的设置。Home Assistant 可能已在自动化中使用它们。",
      "giveActions": "为其设置操作",
      "makePersonal": "设为个人标签",
      "open": "显示此标签",
      "loadFailed": "无法加载 Home Assistant 的标签。",
      "labelFailed": "无法打开可打印的标签。"
    }
  },
  "mqttReliability": {
    "queueDepth": "排队的消息",
    "overflow": "已丢弃的消息",
    "expired": "已过期的命令",
    "duplicates": "重复的命令",
    "retainedState": "已保存的代理状态",
    "retainedPolicy": "已保存的代理读数",
    "ignore": "忽略已保存的读数",
    "cleanup": "待清理的主题",
    "state_only": "仅显示已保存的状态",
    "trigger": "允许已保存的读数触发操作"
  },
  "cameras": {
    "previewOff": "自动预览已关闭",
    "genericMediaOnly": "通用摄像头只提供视频，不提供检测事件。摄像头状态“idle”并不表示有移动或有人。请添加厂商或 ONVIF 检测源，或在下方选择现有的 HA 实体。",
    "availableDetectionSources": "Home Assistant 检测源",
    "chooseDetectionSource": "选择检测源",
    "sameDevice": "同一设备",
    "sameDeviceSources": "此 HA 设备上未映射的来源",
    "noPublishedSources": "Home Assistant 尚未发布任何检测实体。仅凭摄像头画面无法提供人员检测。",
    "catalogSafety": "新来源一开始仅用于诊断。启用警报功能前，请选择准确的人员来源和警报区域。",
    "refreshPartial": "更改可能已保存，但无法刷新摄像头状态。重试前请刷新页面。",
    "snapshotSourceFailed": "Home Assistant 无法获取静态图。请检查 Home Assistant 中摄像头的静态图像 URL 或流来源。",
    "snapshotNotSupported": "此摄像头没有可用的快照来源。请在 Home Assistant 中配置静态图像提供程序，或使用 ONVIF 快照。",
    "attention": "需要关注",
    "available": "可用",
    "unavailable": "不可用",
    "configure": "配置",
    "save": "保存",
    "close": "关闭",
    "onvif": {
      "password": "密码",
      "up": "向上倾斜",
      "zoom_in": "放大",
      "username": "用户名",
      "left": "向左平移",
      "zoom_out": "缩小",
      "right": "向右平移",
      "down": "向下倾斜",
      "port": "ONVIF 端口",
      "add": "添加摄像头",
      "topics": "个事件主题",
      "ptzAvailable": "支持 PTZ",
      "profiles": "个媒体配置文件",
      "test": "测试连接",
      "select": "使用此摄像头",
      "ptzUnavailable": "无 PTZ 功能",
      "probeReady": "连接已验证",
      "relink": "重新关联 ONVIF 摄像头",
      "discover": "发现本地摄像头",
      "title": "添加直连 ONVIF 摄像头",
      "host": "本地摄像头 IP 地址",
      "name": "显示名称（可选）",
      "ptzControls": "摄像头平移、倾斜和变焦",
      "safeDefaults": "事件主题一开始仅用于诊断。录入后请明确选择一个警报输入。",
      "clockProblem": "摄像头的时钟不准确或无法读取，因此 RUBISE 会忽略它的检测。请设置摄像头的日期和时间，然后检查一次实时检测。",
      "haTransportGuidance": "在 Home Assistant 中，打开“设置”>“设备与服务”>“ONVIF”>“配置”。对于 Tapo C200，请先尝试 RTSP 传输 UDP；在一次测试中，UDP 组播也能送达“人员”事件，而 TCP/HTTP 不能。RTSP 传输控制视频，因此在用于警报前，请对每台摄像头验证一次实时的“人员”事件。"
    },
    "enable": "启用",
    "disable": "停用",
    "exclude": "排除",
    "restore": "恢复",
    "forget": "忘记",
    "reconcile": "刷新功能",
    "lifecycle": {
      "managed": "已托管",
      "disabled": "已停用",
      "excluded": "已排除"
    },
    "zone": "区域",
    "destination": {
      "diagnostics": "仅诊断",
      "ignore": "忽略",
      "alert_only": "仅提醒",
      "alarm_sensor": "警报传感器"
    },
    "type": {
      "motion": "移动",
      "occupancy": "有人",
      "sound": "声音",
      "tamper": "防拆",
      "custom": "自定义",
      "pet": "宠物",
      "person": "人员",
      "vehicle": "车辆",
      "package": "包裹",
      "doorbell": "门铃",
      "intrusion": "入侵",
      "crying": "婴儿哭声",
      "glass_break": "玻璃破碎",
      "scene_change": "场景变化",
      "line_crossing": "越线",
      "health_problem": "摄像头问题"
    },
    "title": "摄像头",
    "stopTest": "停止测试",
    "alertOnly": "仅提醒",
    "working": "处理中…",
    "openCamera": "打开摄像头",
    "name": "摄像头名称",
    "destinationLabel": "RUBISE 用途",
    "add": "管理摄像头",
    "takeSnapshot": "拍摄快照",
    "alarmSensors": "摄像头传感器",
    "lastDetection": "最近检测",
    "detectionType": "检测类型",
    "managed": "受管摄像头",
    "candidates": "Home Assistant 摄像头",
    "test": "测试检测",
    "group": {
      "home_assistant": "Home Assistant 摄像头",
      "onvif": "直连 ONVIF 摄像头",
      "manual": "通用／手动摄像头",
      "unavailable": "不可用／需要修复"
    },
    "discover": "发现摄像头",
    "noMedia": "没有摄像头实体",
    "detectionSource": "检测实体",
    "snapshotLoading": "正在加载快照",
    "addManual": "添加摄像头来源",
    "sourceEventType": "来源事件类型",
    "onvifTopic": "ONVIF 事件主题",
    "keepZone": "保持当前区域",
    "detections": "检测通道",
    "mapTopic": "作为诊断添加",
    "testObserved": "已观察到的检测",
    "addDetection": "添加检测源",
    "unknownTopics": "未映射的 ONVIF 主题",
    "snapshotAlt": "摄像头设置快照",
    "saved": "摄像头设置已保存。",
    "identity": "稳定的来源标识",
    "empty": "尚未管理任何摄像头。",
    "cameraEntity": "Home Assistant 摄像头实体（可选）",
    "errors": {
      "onvif_ptz_busy": "另一个 PTZ 移动正在进行。",
      "onvif_credentials_invalid": "请输入摄像头的用户名和密码。",
      "onvif_endpoint_invalid": "请输入有效的本地 ONVIF 主机和端口。",
      "onvif_connect_timeout": "ONVIF 摄像头未能及时响应。",
      "onvif_ptz_failed": "PTZ 命令失败。检测不受影响。",
      "onvif_endpoint_already_managed": "此 ONVIF 端点已由 RUBISE 管理。",
      "sensor_binding_conflict": "此实体已绑定到另一个受管传感器。",
      "camera_zone_required": "在将此检测用于警报之前，请先选择区域。",
      "camera_test_already_active": "摄像头检测测试已在运行。请先停止它。",
      "onvif_discovery_failed": "ONVIF 发现失败；请手动输入摄像头地址。",
      "camera_detection_entity_missing": "该检测实体当前在 Home Assistant 中不可用。",
      "onvif_probe_busy": "正在运行的摄像头连接测试过多。请稍后重试。",
      "onvif_ptz_unsupported": "此摄像头配置文件不支持安全的连续 PTZ 移动。",
      "camera_detection_source_conflict": "此检测源已分配给另一个摄像头通道。",
      "camera_save_failed": "无法保存摄像头配置。未应用任何更改。",
      "onvif_discovery_unavailable": "本地 ONVIF 发现不可用；请手动输入摄像头地址。",
      "onvif_connect_failed": "无法连接到 ONVIF 摄像头。请检查其地址和凭据。",
      "camera_event_type_required": "在将此事件用于提醒或警报之前，请输入准确的来源事件类型。",
      "onvif_already_in_home_assistant": "此 ONVIF 摄像头已在 Home Assistant 中配置。请改用其 HA 实体。",
      "onvif_dependency_unavailable": "无法安装可选的 ONVIF 库。Home Assistant 摄像头检测不受影响。",
      "onvif_ptz_stop_failed": "PTZ 停止命令失败。请检查摄像头位置；设备端的超时应会停止移动。"
    },
    "onvifItem": "ONVIF 事件项（精确输入，例如 ishuman）",
    "snapshotPrivacy": "此设置预览不会由 RUBISE 存储。",
    "error": "无法完成摄像头操作。",
    "snapshotUnavailable": "Home Assistant 没有为此摄像头提供快照代理。",
    "forgetConfirm": "忘记此摄像头及任何已存储的直连 ONVIF 凭据？",
    "snapshotFailed": "快照请求失败；摄像头检测不受影响。",
    "noDetections": "未配置检测源。请添加受支持的 Home Assistant 实体。",
    "discoveryUnavailable": "摄像头发现不可用。受管摄像头检测仍保持活动。",
    "intro": "将摄像头检测用作警报传感器和提醒。实时视频由 Home Assistant 处理。",
    "manualMediaNote": "仅视频的来源不提供检测。请为警报用途绑定二进制传感器或事件实体。",
    "monitor": "监控",
    "manage": "管理",
    "previous": "上一个",
    "next": "下一个",
    "seconds": "秒",
    "off": "关",
    "detectedAt": "检测时间",
    "capturedAt": "抓拍时间",
    "refreshPreview": "刷新静态图",
    "noPreview": "暂无预览",
    "captureFailed": "抓拍失败",
    "eventStills": "检测静态图",
    "captureInterval": "自动预览",
    "noEventStills": "没有检测静态图",
    "captureQueued": "静态图抓拍已排队。",
    "eventStillAlt": "摄像头检测静态图",
    "captureOnDetection": "在此次检测时抓拍静态图",
    "actionsMore": "更多操作",
    "overview": "概览",
    "diagnostics": "诊断",
    "useForAlerts": "传感器提醒",
    "useForAlarm": "警报触发",
    "observedLive": "已观察到实时活动",
    "inferredType": "类型由名称推断",
    "advertisedOnly": "可用，尚未观察到",
    "addOrRepairSource": "添加或修复检测源",
    "advancedSource": "来源详情和手动映射",
    "neverObserved": "尚无检测活动记录",
    "motionWarning": "通用移动检测可能被昆虫、宠物或摄像头灵敏度触发。在用于警报之前，请先验证真实事件。",
    "access": "移动访问",
    "mobileControls": "移动摄像头控制",
    "mobileAccess": "谁可以查看此摄像头",
    "mobileAccessModes": {
      "admin_only": "仅管理员",
      "all": "所有移动配置文件",
      "restricted": "仅所选用户"
    },
    "mobileAccessAllow": "允许的用户",
    "mobileAccessMode": "查看策略",
    "mobileAccessDeny": "排除的用户",
    "addCatalogDetection": "从目录添加",
    "addManualDetection": "手动添加"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "存储 {used}；恢复 {recovery}；可用 {free}",
      "capacityForecast": "日志增长 {daily}／天；预留可用 {days} 天（不回收）",
      "capacityWarning": "存储可能会在 7 天内达到其日志预留空间。",
      "pendingMutations": "待处理 {count}；估计大小 {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "导出内容符合导入程序的限制。",
      "importWarning": "导出内容接近或超出导入程序的限制，或兼容性未知。",
      "importNearLimit": "导出内容符合限制，但已接近导入程序的大小限制。",
      "importIncompatible": "导出内容不符合当前导入程序的限制或架构。",
      "importUnknown": "由于 HTTP 限制不可用，导出的兼容性未知。"
    }
  }
};
