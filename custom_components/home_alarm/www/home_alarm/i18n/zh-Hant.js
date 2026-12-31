export default {
  "meta": {
    "id": "zh-Hant",
    "label": "Chinese (Traditional)",
    "nativeLabel": "繁體中文",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm 面板載入失敗。"
    },
    "tabs": {
      "overview": "總覽",
      "users": "使用者",
      "modes": "模式",
      "zones": "區域",
      "sensors": "感測器",
      "rfBridge": "RF Bridge",
      "devices": "裝置",
      "recipes": "配方",
      "esphomeManager": "ESPHome 管理器",
      "notifications": "通知",
      "sensorAlerts": "感測器提醒",
      "system": "系統",
      "mqttManager": "MQTT 管理器",
      "help": {
        "overview": "目前的警報狀態和設定摘要。",
        "users": "PIN、角色和憑證。",
        "modes": "設防模式行為。",
        "zones": "感測器群組和區域。",
        "sensors": "受管的警報感測器。",
        "sensorAlerts": "每個感測器各自的提醒規則。",
        "notifications": "通知裝置、群組和規則。",
        "recipes": "警報觸發的動作和排程。",
        "devices": "探索 Home Assistant 實體。",
        "mqttManager": "MQTT 橋接和探索。",
        "rfBridge": "整合式 RF 感測器的配對和診斷。",
        "esphomeManager": "ESPHome 裝置和 YAML 建構工具。",
        "system": "全域設定。",
        "alarmCard": "自訂儀表板警報卡片和設定輔助工具。",
        "sos": "靜默脅迫、緊急求助來源和緊急事件。"
      },
      "alarmCard": "警報卡片",
      "sos": "SOS／脅迫"
    },
    "common": {
      "actions": "動作",
      "add": "新增",
      "adding": "新增中⋯",
      "advancedMode": "進階模式",
      "alarm": "警報",
      "all": "全部",
      "apply": "套用",
      "available": "可用",
      "bindings": "個綁定",
      "cancel": "取消",
      "close": "關閉",
      "change": "變更",
      "clear": "清除",
      "confirm": "確認",
      "conflict": "設定已在其他地方變更。請在儲存前重新整理並檢查。",
      "continue": "繼續",
      "copy": "複製",
      "copied": "已複製",
      "delete": "刪除",
      "disable": "停用",
      "diagnostics": "診斷",
      "disabled": "已停用",
      "duplicate": "複製",
      "edit": "編輯",
      "enable": "啟用",
      "enabled": "已啟用",
      "error": "錯誤",
      "export": "匯出",
      "import": "匯入",
      "inactive": "未啟動",
      "active": "啟動中",
      "id": "ID",
      "language": "語言",
      "loading": "載入中",
      "managed": "受管",
      "no": "否",
      "never": "從未",
      "none": "無",
      "refresh": "重新整理",
      "reload": "重新載入",
      "remove": "移除",
      "replace": "取代",
      "retry": "重試",
      "reset": "重設",
      "resetStats": "重設統計",
      "save": "儲存",
      "saved": "已儲存",
      "saving": "儲存中⋯",
      "search": "搜尋",
      "settings": "設定",
      "showAll": "顯示全部（{{count}}）",
      "showLess": "顯示較少",
      "unavailable": "無法使用",
      "unknown": "未知",
      "unsaved": "未儲存",
      "validate": "驗證",
      "yes": "是",
      "states": {
        "disarmed": "已撤防",
        "armed_home": "在家設防",
        "armed_away": "離家設防",
        "armed_night": "夜間設防",
        "armed_vacation": "度假設防",
        "armed_custom_bypass": "自訂略過設防",
        "arming_home": "正在設防（在家）",
        "arming_away": "正在設防（離家）",
        "arming": "正在設防",
        "pending": "等待中",
        "triggered": "已觸發",
        "sos_triggered": "SOS／脅迫已觸發",
        "sos_cleared": "SOS／脅迫已解除"
      },
      "print": "列印",
      "deleteConfirm": "要刪除{{name}}嗎？",
      "help": "說明",
      "enabledLabel": "已啟用",
      "disabledLabel": "已停用",
      "typeToConfirm": "請輸入文字以確認",
      "ok": "確定",
      "hide": "隱藏"
    },
    "errors": {
      "unexpected": "發生非預期的錯誤",
      "loadConfig": "載入設定失敗",
      "panelSectionFailed": "面板區段載入失敗",
      "saveFailed": "儲存失敗",
      "adminPinRequired": "此變更需要管理員 PIN",
      "reloadFailed": "重新載入失敗",
      "actionFailed": "動作失敗",
      "sectionFailedToLoad": "面板區段載入失敗",
      "sectionFailedToRender": "面板區段呈現失敗",
      "configReloadFailed": "設定重新載入失敗",
      "retry": "重試",
      "reloadPanel": "重新載入面板",
      "resumeRecovered": "面板已在瀏覽器恢復後復原",
      "activeTabUnavailable": "目前的區段已無法使用",
      "adminPinTitle": "使用管理員 PIN 確認",
      "admin_pin_required": "此變更需要管理員 PIN",
      "transitionRecovered": {
        "title": "警報轉換已復原",
        "message": "先前的設防作業未完成，警報已恢復為已撤防。"
      },
      "adminPinNotEntered": "未儲存。此變更需要管理員 PIN。",
      "adminPinWrong": "未儲存。管理員 PIN錯誤。",
      "door_side_unknown": "RUBISE 沒有清楚收到門的訊號。請開門或關門一次，然後重新回答。",
      "integrated_rf_bridge_disabled": "RF Bridge 已關閉。請在 RF Bridge 設定中開啟。",
      "notifications_disabled": "通知已關閉。請在「通知」中開啟。",
      "notification_device_disabled": "此裝置尚未接收 RUBISE 警報。請先啟用它。",
      "no_enabled_notification_targets": "尚未有裝置啟用通知。",
      "pin_already_in_use": "此 PIN 已被使用。請選擇其他 PIN。",
      "invalid_pin_format": "PIN為 4 至 10 位數字。"
    },
    "overview": {
      "currentState": "目前狀態",
      "armDisarm": "設防／撤防",
      "dashboards": "儀表板",
      "enterPin": "輸入 PIN",
      "pinRequired": "需要 PIN",
      "submit": "送出",
      "cancelAction": "取消",
      "noActiveZones": "沒有啟動中的區域",
      "sensorsOnline": "線上的感測器",
      "zonesCovered": "已涵蓋的區域",
      "recentActivity": "最近活動",
      "cards": {
        "notificationTargets": "通知目標",
        "sensorSummary": "感測器摘要",
        "systemSetup": "系統設定",
        "automationSummary": "自動化摘要",
        "companionTargets": "Companion 通知目標",
        "cameras": "受管攝影機"
      },
      "metrics": {
        "enabled": "已啟用",
        "available": "可用",
        "unavailable": "無法使用",
        "total": "總計",
        "managed": "受管",
        "known": "已知",
        "alerts": "提醒",
        "armModes": "設防模式",
        "visibleZones": "可見的區域",
        "admins": "管理員",
        "otherUsers": "其他使用者",
        "alarmActions": "警報動作",
        "inputAdapters": "輸入轉接器",
        "schedules": "排程",
        "targets": "目標",
        "alertRules": "提醒規則",
        "users": "使用者",
        "reactions": "反應",
        "actionSchedules": "動作排程",
        "vacationSchedules": "度假排程",
        "alarmSchedules": "警報排程",
        "paired": "已配對",
        "warnings": "警告",
        "bursts": "突發",
        "runtime": "執行階段",
        "devices": "裝置",
        "panels": "面板"
      },
      "status": {
        "allTargetsReachable": "所有已啟用的目標都可連線",
        "noEnabledTargets": "沒有已啟用的通知目標",
        "noActiveSensorAlerts": "沒有啟動中的感測器提醒",
        "historyPanelEnabled": "歷程記錄面板已啟用",
        "historyPanelDisabled": "歷程記錄面板已停用",
        "noAutomationRecipes": "沒有已設定的自動化配方",
        "moreUnavailable": "另外{{count}}個無法使用",
        "armModesEnabled": "已啟用{{count}}個設防模式",
        "usersGuests": "{{users}}位使用者、{{guests}}位訪客",
        "reactionsSchedules": "{{reactions}}個反應、{{schedules}}個排程",
        "targetsCount": "{{count}}個目標",
        "knownSensorsCount": "{{count}}個已知的感測器",
        "sensorAlertsCount": "{{count}}個感測器提醒",
        "actionTargetsCount": "{{count}}個動作目標",
        "armModesEnabled_one": "已啟用{{count}}個設防模式"
      },
      "hero": {
        "title": "目前警報狀態",
        "description": "「總覽」是健康狀態與導覽的儀表板。設防／撤防的控制請使用智慧警報卡片。",
        "ready": "就緒",
        "protected": "受保護",
        "pending": "正在設防或等待中",
        "triggered": "警報已觸發",
        "triggeredBy": "由{{sensor}}觸發",
        "exitDelay": "離開延遲：{{seconds}}秒",
        "entryDelay": "進入延遲：{{seconds}}秒",
        "waiting": "等待更新",
        "lastActivity": "最近活動：{{sensor}} · {{time}}",
        "noActivity": "沒有最近的感測器活動"
      },
      "actions": {
        "openAlarmCard": "開啟警報卡片",
        "openHistory": "開啟歷程記錄",
        "enableHistory": "啟用歷程記錄",
        "openNotifications": "開啟通知",
        "openSensors": "開啟感測器",
        "openSensorAlerts": "開啟感測器提醒",
        "openSystem": "開啟系統",
        "openUsers": "開啟使用者",
        "openRecipes": "開啟配方",
        "openRfBridge": "開啟 RF Bridge",
        "openEspHome": "開啟 ESPHome 管理器"
      },
      "tones": {
        "ok": "正常",
        "info": "資訊",
        "warn": "需要注意",
        "critical": "嚴重",
        "neutral": "狀態"
      },
      "health": {
        "title": "系統健康狀態",
        "description": "RUBISE Home Alarm 主要子系統的精簡狀態卡片。",
        "notifications": {
          "title": "通知目標",
          "ok": "所有已啟用的目標都可連線",
          "unavailable": "{{count}}個目標無法使用",
          "disabled": "通知已停用"
        },
        "sensors": {
          "title": "感測器摘要",
          "ok": "沒有回報任何啟動中的感測器",
          "active": "{{count}}個啟動中的感測器"
        },
        "system": {
          "title": "系統設定",
          "ok": "核心設定看起來已就緒",
          "historyOff": "歷程記錄面板已停用"
        },
        "automation": {
          "title": "自動化摘要",
          "summary": "{{reactions}}個反應 · {{schedules}}個排程",
          "invalid": "{{count}}個無效的排程"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "執行階段啟動中",
          "enabled": "已啟用，等待活動",
          "disabled": "整合式 RF Bridge 已停用"
        },
        "esphome": {
          "title": "ESPHome 管理器",
          "summary": "{{count}}個受管裝置",
          "empty": "沒有受管裝置"
        }
      },
      "attention": {
        "title": "需要注意",
        "description": "有明確原因和影響、可採取行動的項目。",
        "notificationsDisabled": {
          "title": "通知已停用",
          "description": "RUBISE 已設定為不發送通知。",
          "reason": "全域「通知」開關已關閉。",
          "impact": "警報、SOS 和感測器提醒事件仍可能被記錄，但不會透過已設定的目標通知任何人。"
        },
        "noNotificationTargets": {
          "title": "尚未設定任何通知目標",
          "description": "沒有可供提醒送達的目的地。",
          "reason": "尚未設定任何行動應用程式、notify 服務或自訂事件目標。",
          "impact": "即使已啟用通知，RUBISE 也沒有地方可以傳送警報或感測器提醒訊息。"
        },
        "notificationUnavailable": {
          "title": "{{count}}個通知目標無法使用",
          "description": "目前無法連線到一個或多個已啟用的通知目標。",
          "reason": "{{count}}個已啟用的目標回報為無法使用，或缺少可用性資訊。",
          "impact": "重要的警報或感測器提醒通知，可能無法送達每個預期的裝置或服務。"
        },
        "noManagedSensors": {
          "title": "沒有受管的警報感測器",
          "description": "警報沒有可供評估的受管感測器清單。",
          "reason": "尚未設定任何 RUBISE 受管感測器。",
          "impact": "在新增並分配感測器之前，區域和設防模式無法保護住家。"
        },
        "activeSensors": {
          "title": "{{count}}個啟動中的感測器",
          "description": "當警報狀態使感測器相關時，感測器處於啟動中。",
          "reason": "警報處於已設防、正在設防、等待中或已觸發的狀態，並且有{{count}}個感測器啟動中。",
          "impact": "開啟或啟動中的感測器，可能會影響就緒狀態、進入／離開延遲，或目前的觸發內容。"
        },
        "sensorAlertsDisabled": {
          "title": "已設定感測器提醒，但已停用",
          "description": "已設定靜默的在家提醒，但不會觸發。",
          "reason": "在感測器提醒功能停用的情況下，仍有{{count}}條感測器提醒規則。",
          "impact": "主要警報不受影響，但當相符的感測器或區域啟動時，這些僅供通知的規則不會發出通知。"
        },
        "historyDisabled": {
          "title": "歷程記錄面板已停用",
          "description": "詳細的原生歷程記錄面板尚未註冊。",
          "reason": "警報歷程記錄面板的設定已關閉。",
          "impact": "「總覽」仍可顯示簡短的最近活動摘要，但無法從側邊欄使用詳細的時間軸、重播、熱度圖和匯出。"
        },
        "noAdmins": {
          "title": "尚未設定任何管理員使用者",
          "description": "目前沒有任何 RUBISE 使用者擁有管理員角色。",
          "reason": "使用者清單中沒有管理員角色的使用者。",
          "impact": "管理和還原的工作流程可能變得不明確，因為需要管理員的動作必須有管理員帳號。"
        },
        "invalidSchedules": {
          "title": "{{count}}個無效的排程",
          "description": "排程器無法註冊部分配方排程。",
          "reason": "{{count}}個排程的時間、日期、動作或安全設定無效。",
          "impact": "在更正其設定之前，這些排程不會執行。"
        },
        "noNextRun": {
          "title": "{{count}}個排程沒有下次執行時間",
          "description": "部分已啟用的排程目前預計不會再次執行。",
          "reason": "{{count}}個排程已啟用，但沒有未來的執行時間。",
          "impact": "該排程可能是刻意超出範圍，也可能需要調整其日期、時間、動作或模式限制。"
        },
        "rfBridgeDisabled": {
          "title": "已配對感測器，但 RF Bridge 已停用",
          "description": "存在已配對的 RF 感測器，但整合式 RF Bridge 的執行階段已關閉。",
          "reason": "RF Bridge 儲存了已配對的感測器，但整合式 RF 接收已停用。",
          "impact": "儲存的 RF 感測器定義仍然存在，但不會透過整合式橋接處理即時的 RF 活動。"
        },
        "rfWarnings": {
          "title": "{{count}}個 RF Bridge 警告",
          "description": "RF Bridge 診斷發現了可能需要檢查的警告群組。",
          "reason": "目前回報了{{count}}個 RF Bridge 警告群組。",
          "impact": "部分 RF 感測器可能有對應、辨識、抑制或可觸發性方面的問題。"
        },
        "esphomeWarnings": {
          "title": "{{count}}個 ESPHome 警告",
          "description": "ESPHome 管理器有產生的或裝置層級的警告。",
          "reason": "目前回報了{{count}}個 ESPHome 警告。",
          "impact": "產生的面板或受管模組可能仍可運作，但在依賴它們之前，應檢查其設定。"
        },
        "labels": {
          "reason": "原因：",
          "impact": "為什麼重要："
        },
        "dismiss": "忽略",
        "dismissAria": "忽略{{title}}",
        "showDismissed": "顯示已忽略的項目（{{count}}）",
        "dismissedDescription": "目前的通知已被忽略。如果相關的健康狀態變更，它們會再次出現。",
        "notificationRuleNoRecipients": {
          "title": "「{{rule}}」不會通知任何人",
          "description": "此通知已開啟，但其群組中沒有任何已啟用的手機或目標。",
          "reason": "此規則上的每個群組都是空的，或其裝置已停用，或未指派給管理員。",
          "impact": "發生這種情況時，RUBISE 會記錄下來，但沒有人會收到通知。請將裝置新增到群組，或選擇其他群組。"
        }
      },
      "registry": {
        "description": "來自共用後端檢查的目前運作健康狀態。健康的選用系統會保持精簡。",
        "openConfiguration": "檢查設定",
        "healthySystems": "健康的系統（{{count}}）",
        "loading": "系統健康狀態載入中。",
        "states": {
          "healthy": "正常",
          "informational": "資訊",
          "degraded": "需要注意",
          "critical": "嚴重",
          "unknown": "未知",
          "disabled": "已停用",
          "not_configured": "尚未設定"
        },
        "categories": {
          "core_protection": "核心保護",
          "communications": "通訊",
          "automation": "自動化",
          "integrity": "完整性和維護"
        },
        "providers": {
          "alarm_runtime": "警報執行階段",
          "protection_coverage": "保護涵蓋範圍",
          "sensors": "感測器",
          "credentials_access": "憑證和存取",
          "notifications": "通知送達",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "配方和排程",
          "sensor_alerts": "感測器提醒",
          "storage": "儲存空間健康狀態",
          "backup_recovery": "備份和還原",
          "sos_duress": "SOS／脅迫",
          "capability_registry": "警報動作",
          "guided_test": "引導式警報測試",
          "phone_departure": "手機離開",
          "history_retention": "歷程記錄保留",
          "configuration_sync": "設定同步",
          "cameras": "攝影機"
        },
        "summary": {
          "sos": "SOS 事件進行中：{{active}}",
          "phoneDeparture": "{{rules}}條智慧設防規則；{{profiles}}個位置設定檔",
          "capabilities": "{{targets}}個已註冊的目標；{{unavailable}}個無法使用",
          "sync": "設定修訂版本{{revision}}已同步",
          "history": "歷程記錄保留：{{days}}天",
          "guidedTest": "引導式測試狀態：{{status}}",
          "alarmRuntime": "目前狀態：{{state}}",
          "protection": "{{modes}}個已啟用的模式保護{{sensors}}個感測器",
          "sensors": "{{enabled}}個已啟用；{{unavailable}}個無法使用",
          "notifications": "{{eligible}}個已啟用的目標中，有{{available}}個可連線",
          "mqtt": "{{subscriptions}}個啟動中的訂閱",
          "rfBridge": "{{paired}}個已配對的感測器；執行階段啟動中：{{runtime}}",
          "esphome": "{{enabled}}個已啟用的裝置；{{unavailable}}個無法使用；{{unknown}}個等待即時狀態",
          "recipes": "{{active}}個啟動中的自動化；{{invalid}}個無效",
          "sensorAlerts": "{{rules}}條規則；{{suspended}}條已暫停",
          "storage": "正在監控標準儲存空間的寫入",
          "backup": "{{snapshots}}個還原快照可用",
          "checkFailed": "此健康檢查無法完成",
          "unknown": "目前健康狀態未知",
          "access": "{{users}}位使用者；{{admins}}位管理員",
          "cameras": "使用中的攝影機偵測：{{enabled}}個；{{unavailable}}個無法使用",
          "sosClear": "沒有進行中的 SOS 事件 · 送達目標：{{targets}}",
          "sosActive": "SOS 事件進行中 · 送達目標：{{targets}}",
          "rfBridgeRunning": "接收器執行中 · 已配對的感測器：{{paired}}",
          "rfBridgeStopped": "接收器已停止 · 已配對的感測器：{{paired}}"
        },
        "metrics": {
          "needs_review": "需要檢查",
          "active_incident": "進行中的事件",
          "delivery_targets": "送達目標",
          "profiles": "設定檔",
          "targets": "目標",
          "revision": "修訂版本",
          "retention_days": "保留天數",
          "active_session": "進行中的工作階段",
          "state": "狀態",
          "transition": "轉換",
          "enabled_modes": "已啟用的模式",
          "protected_sensors": "受保護的感測器",
          "zones": "區域",
          "enabled": "已啟用",
          "unavailable": "無法使用",
          "active": "啟動中",
          "users": "使用者",
          "admins": "管理員",
          "reachable": "可連線",
          "needs_attention": "需要注意",
          "unknown": "未知",
          "subscriptions": "訂閱",
          "available": "可用",
          "paired": "已配對",
          "runtime": "執行階段",
          "warnings": "警告",
          "invalid": "無效",
          "rules": "規則",
          "suspended": "已暫停",
          "write_failures": "寫入失敗",
          "blocked": "寫入已封鎖",
          "recovery_snapshots": "還原快照",
          "history_pending": "歷程記錄等待儲存",
          "oldest_unsaved_seconds": "最早未儲存的變更",
          "unmerged_bytes": "尚未合併的歷程記錄",
          "merge_failures": "合併失敗",
          "cleanup_backlog": "清理積壓",
          "rf_pending": "RF 學習等待儲存",
          "rf_unmerged_bytes": "尚未合併的 RF 學習",
          "rf_commit_ms": "上次 RF 儲存時間",
          "rf_cleanup_backlog": "RF 清理積壓",
          "pending_mutation_estimated_bytes": "未儲存的變更大小",
          "pending_mutation_count": "未儲存的變更",
          "capacity_warning": "磁碟空間不足",
          "capacity_available": "磁碟檢查運作中",
          "recovery_archive_bytes": "還原封存大小"
        },
        "issues": {
          "guidedTest": {
            "title": "最新的引導式測試需要檢查",
            "description": "{{count}}個測試項目失敗，或需要管理員檢查。",
            "impact": "在這些測試項目解決之前，不應將保護視為已完全驗證。",
            "description_one": "{{count}}個測試項目失敗，或需要管理員檢查。"
          },
          "alarmUnavailable": {
            "title": "警報執行階段無法使用",
            "description": "主要警報實體目前尚未載入。",
            "impact": "在執行階段恢復之前，無法依賴警報狀態和安全動作。"
          },
          "transition": {
            "title": "警報轉換需要檢查",
            "description": "轉換診斷回報了不一致或失敗的看門狗狀態。",
            "impact": "進入或離開延遲可能無法如預期完成。"
          },
          "noModes": {
            "title": "沒有啟用任何警報模式",
            "description": "無法啟動設防，因為每個警報模式都已停用。",
            "impact": "住家沒有可用的設防保護模式。"
          },
          "sensorsUnavailable": {
            "title": "{{count}}個已啟用的感測器無法使用",
            "description": "已設定的保護感測器在 Home Assistant 中遺失或無法使用。",
            "impact": "受影響的區域可能不會回報入侵活動。",
            "title_one": "{{count}}個已啟用的感測器無法使用"
          },
          "notificationTarget": {
            "title": "有通知目標需要注意",
            "description": "已啟用的目標目前無法使用（{{reason}}）。",
            "impact": "傳送到此目標的警報或 SOS 訊息可能無法送達。"
          },
          "mqtt": {
            "title": "MQTT 已啟用但無法使用",
            "description": "MQTT 橋接目前無法使用 Home Assistant 的 MQTT 整合。",
            "impact": "已設定的 MQTT 輸入和輸出可能會停止更新。"
          },
          "rfRuntime": {
            "title": "RF Bridge 執行階段未啟動",
            "description": "整合式 RF Bridge 已啟用，但沒有啟動中的執行階段。",
            "impact": "已配對的 RF 感測器活動可能無法到達警報。"
          },
          "esphome": {
            "title": "{{name}}無法使用",
            "description": "RUBISE 無法確認此裝置正常運作。正常運作的裝置每分鐘至少聯絡 RUBISE 一次，而最近沒有收到任何聯絡。Home Assistant 仍可能顯示它可用。",
            "impact": "此面板或模組可能無法接收或傳送警報更新。"
          },
          "sensorAlerts": {
            "title": "感測器提醒規則需要手動修復",
            "description": "{{count}}條規則失去了無法自動還原的通知相依項目。",
            "impact": "在檢查其目標之前，這些規則不會送出提醒。",
            "description_one": "{{count}}條規則失去了無法自動還原的通知相依項目。"
          },
          "sensorAlertsSuspended": {
            "title": "感測器提醒規則已暫時暫停",
            "description": "{{count}}條規則正在等待已移除的通知裝置。",
            "impact": "這些規則仍然安全，但在有符合條件的路徑恢復之前無法送達。",
            "description_one": "{{count}}條規則正在等待已移除的通知裝置。"
          },
          "storage": {
            "title": "標準儲存空間的寫入失敗",
            "description": "RUBISE 偵測到連續{{count}}次儲存空間寫入失敗。",
            "impact": "設定的變更在重新啟動後可能不會保留；請立即檢查儲存空間的健康狀態。"
          },
          "backup": {
            "title": "備份還原失敗",
            "description": "最新的還原日誌回報了失敗的還原或復原。",
            "impact": "在再次還原之前，必須檢查設定的完整性。"
          },
          "checkFailed": {
            "title": "系統健康檢查失敗",
            "description": "有一個子系統無法計算其目前的健康狀態。",
            "impact": "其他的健康檢查結果仍然有效，但此子系統的狀態未知。"
          },
          "history": {
            "title": "歷程記錄保留設定無效",
            "description": "警報歷程記錄已啟用，但其保留期間無效。",
            "impact": "在更正設定之前，歷程記錄的清理或保留無法以可預期的方式運作。"
          },
          "sos": {
            "title": "SOS 沒有通知路徑",
            "impact": "在通知路徑恢復之前，無法送達緊急訊息。",
            "description": "有 SOS 或脅迫事件進行中，但沒有符合條件的已啟用通知目標。"
          },
          "capabilities": {
            "title": "警報動作目標需要檢查",
            "description": "{{count}}個已啟用的動作目標明確無法使用。",
            "impact": "使用這些目標的配方或控制可能無法完成。"
          },
          "phoneDeparture": {
            "title": "手機離開設定檔需要檢查",
            "description": "{{count}}個智慧設防或位置設定檔的相依項目無效。",
            "impact": "在這些設定檔修復之前，離開時的設防可能不會執行。"
          },
          "cameraDetection": {
            "title": "{{count}}個攝影機偵測輸入無法使用",
            "impact": "受影響的攝影機警報或提醒通道無法回報新的偵測。",
            "description": "已設定的攝影機偵測實體在 Home Assistant 中遺失或無法使用。"
          },
          "noProtectingSensors": {
            "title": "沒有感測器在保護您的家",
            "description": "您有感測器，但沒有任何已啟用的設防模式使用它們。",
            "impact": "在某個模式監看含有感測器的區域之前，設防不會偵測到任何情況。"
          },
          "sensorAlertsNoPhone": {
            "description": "沒有通知對象的提醒規則：{{count}}條。"
          },
          "esphomeFirmware": {
            "title": "{{name}}需要新韌體",
            "description": "此裝置的韌體對目前版本的 RUBISE 來說太舊，因此它傳送的內容都無法送達。請在 RUBISE 面板中開啟「ESPHome 管理器」，重新產生該裝置的檔案並燒錄。",
            "impact": "在此之前，鍵盤或讀卡機無法設防或解除，繼電器也不會轉送其 433 MHz 感測器的訊號。"
          },
          "esphomeRfSensors": {
            "title": "433 MHz 感測器可能顯示舊狀態",
            "description": "沒有任何繼電器被確認正常運作，因此 RUBISE 收不到您的 433 MHz 感測器（{{count}} 個）的訊號。每個感測器仍顯示其最後的狀態。",
            "impact": "開著的門可能顯示為關閉，而且這些感測器無法觸發警報。"
          }
        },
        "details": "詳細資料（{{count}}）",
        "noConfigured": "沒有已設定的系統"
      },
      "activity": {
        "title": "最近活動",
        "description": "最近感測器活動的輕量檢視。完整的事件記錄請開啟「歷程記錄」。",
        "empty": "目前還沒有最近的活動。",
        "unknownTime": "未知時間",
        "justNow": "剛剛",
        "minutesAgo": "{{count}}分鐘前",
        "hoursAgo": "{{count}}小時前"
      },
      "quickActions": {
        "title": "快速動作",
        "description": "跳到正確的設定或管理區域。",
        "sensors": "感測器",
        "sensorAlerts": "感測器提醒",
        "notifications": "通知",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 管理器",
        "recipes": "配方",
        "alarmCard": "警報卡片",
        "history": "歷程記錄",
        "guidedTest": "執行引導式警報測試"
      }
    },
    "users": {
      "title": "使用者",
      "addUser": "新增使用者",
      "editUser": "編輯使用者",
      "name": "名稱",
      "role": "角色",
      "pin": "PIN",
      "adminPin": "管理員 PIN",
      "adminPinAddHelp": "授權新增使用者時必填",
      "accountEnabled": "帳號已啟用",
      "noUsers": "尚未設定任何使用者",
      "credentials": "憑證",
      "credentialEnrollment": "憑證錄入",
      "pinLockout": "PIN 鎖定",
      "sosDuressMode": "SOS／脅迫模式",
      "sosSources": "SOS 來源",
      "rfidTags": "RFID 標籤",
      "fingerprints": "指紋",
      "roles": {
        "admin": "管理員",
        "user": "使用者",
        "guest": "訪客"
      },
      "errors": {
        "adminPinRequiredAdd": "新增使用者需要管理員 PIN",
        "nameRequired": "必須填寫名稱",
        "pinRequired": "必須填寫 PIN",
        "pinMin4": "PIN 至少要有 4 位數字",
        "addFailed": "新增使用者失敗",
        "saveFailed": "儲存使用者失敗",
        "currentAdminPinRequired": "需要目前的管理員 PIN",
        "newPinRequired": "必須填寫新的 PIN",
        "pinsDoNotMatch": "PIN 不相符",
        "changePinFailed": "變更 PIN 失敗",
        "adminPinRequiredRemove": "移除使用者需要管理員 PIN",
        "removeFailed": "移除使用者失敗",
        "lockoutMaxFailures": "最大失敗次數必須介於 1 到 50 之間",
        "lockoutInitial": "初始鎖定時間長度必須介於 1 到 86400 秒之間",
        "lockoutMultiplier": "倍數必須介於 1 到 100 之間",
        "confirmDefaultSosPin": "啟用 SOS 之前，請先確認預設的 SOS PIN",
        "adminPinRequired": "需要管理員 PIN",
        "sosPinMin6": "SOS PIN 至少要有 6 位數字",
        "pickManagedSensor": "請先選擇一個受管感測器",
        "managedSensorNotFound": "找不到受管感測器",
        "selectManagedPanel": "請選擇一個受管警報面板",
        "credentialStartFailed": "開始錄入失敗",
        "credentialUpdateFailed": "更新憑證失敗",
        "credentialRemoveFailed": "移除憑證失敗",
        "credentialCancelFailed": "取消錄入失敗",
        "fingerprint_slot_in_use": "此插槽現由另一枚指紋使用。請刪除這枚指紋，然後重新錄入手指。",
        "enrollment_active": "另一項錄入仍在進行。請先取消它，或等待其結束。"
      },
      "lockout": {
        "enable": "啟用鎖定",
        "enableHelp": "在 PIN 重複失敗後，鎖定存取",
        "logFailedAttempts": "記錄失敗的嘗試",
        "logFailedAttemptsHelp": "在活動歷程記錄中記錄每次失敗的 PIN",
        "maxFailures": "鎖定前的最大失敗次數",
        "maxFailuresHelp": "觸發第一次鎖定的連續錯誤 PIN 次數",
        "initialDuration": "初始鎖定時間長度",
        "initialDurationHelp": "第一次鎖定持續多久",
        "escalationMultiplier": "升級倍數",
        "escalationMultiplierHelp": "之後每次鎖定的時間，都是上一次的這麼多倍",
        "units": {
          "failures": "次失敗",
          "seconds": "秒",
          "multiplier": "倍"
        }
      },
      "sos": {
        "warning": "SOS 來源應該是專用的僅緊急輸入。若在此處使用受管感測器，它會被移到隱藏的 SOS 區域，並從所有一般警報模式中排除。",
        "activeIncident": "進行中的事件：{{time}}的{{type}}",
        "noActiveIncident": "沒有進行中的 SOS 事件",
        "enable": "啟用 SOS／脅迫模式",
        "enableHelp": "允許脅迫 PIN 和已設定的來源建立 SOS 事件",
        "confirmDefaultPin": "確認預設的 SOS PIN",
        "confirmDefaultPinHelp": "當緊急 PIN 仍使用其預設值時，啟用之前必須先確認。",
        "enablePin": "啟用 SOS PIN",
        "enablePinHelp": "辨識專用的 SOS PIN，用於設防和撤防動作",
        "allowDuringLockout": "鎖定期間允許",
        "allowDuringLockoutHelp": "允許在 PIN 鎖定期間使用 SOS PIN 和脅迫 PIN。輸錯 3 次 PIN 後，所有 PIN 都會被封鎖，直到鎖定結束。",
        "pinBehavior": "PIN 行為",
        "pinBehaviorHelp": "靜默撤防適用於被迫撤防的情況",
        "sourceBehavior": "來源行為",
        "sourceBehaviorHelp": "獨立的 SOS 不會改變警報狀態",
        "silentDisarm": "靜默撤防",
        "standaloneSos": "獨立的 SOS",
        "logIncidents": "記錄 SOS 事件",
        "logIncidentsHelp": "將項目儲存在僅限管理員的 SOS 稽核日誌中",
        "requireAdminClear": "清除時需要管理員 PIN",
        "requireAdminClearHelp": "啟用時，解除事件需要管理員 PIN",
        "notifyGroupsHelp": "sos_triggered 通知規則的目標",
        "notifyDevices": "通知裝置",
        "notifyDevicesHelp": "sos_triggered 通知規則的直接裝置目標",
        "noEnabledDevices": "沒有已啟用的裝置",
        "noSources": "尚未設定任何 SOS 來源",
        "sourceMetaManaged": "受管感測器 {{id}} - {{summary}}",
        "sourceMetaLegacy": "舊版來源",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "變更 SOS PIN",
        "addSource": "新增來源",
        "changePinTitle": "變更 SOS PIN",
        "newPin": "新的 SOS PIN",
        "confirmPin": "確認 SOS PIN",
        "pinMinHelp": "至少 6 位數字",
        "clearIncidentTitle": "解除 SOS 事件",
        "clearWarning": "解除 SOS 會確認進行中的事件。",
        "clearAdminDisabled": "解除操作已停用管理員 PIN 的要求。",
        "clearPolicyTitle": "解除原則",
        "clearPolicyWarning": "變更此設定需要管理員 PIN。",
        "addSourceTitle": "新增 SOS 來源",
        "editSourceTitle": "編輯 SOS 來源",
        "sourceDialogWarning": "必須先在「感測器」或「裝置」分頁將 SOS 來源新增為受管感測器。請在此處選擇專用的僅緊急感測器；它會從一般區域中移除，並放入隱藏的 SOS 區域。",
        "sourceDialogHelp": "只要這些輸入最終解析為此受管感測器，所選的感測器就可以透過 RF Bridge 事件、HA 實體綁定、外部事件來源，或手動／自訂的感測器注入來觸發 SOS。",
        "pickManagedSensor": "選擇受管感測器來源⋯",
        "noManagedSensors": "沒有可用的受管感測器。請先在「感測器」或「裝置」中新增緊急輸入，然後再回到這裡。",
        "supportedThrough": "支援的方式：{{summary}}",
        "movedToTab": "SOS 和脅迫的行為現在改在「SOS／脅迫」分頁中設定。使用者憑證仍留在這裡；緊急行為、來源和事件工具則位於專用的工作流程中。",
        "openSosTab": "開啟 SOS／脅迫"
      },
      "dialogs": {
        "changePinTitle": "變更 PIN - {{name}}",
        "currentAdminPin": "目前的管理員 PIN",
        "newPin": "新的 PIN",
        "confirmNewPin": "確認新的 PIN",
        "removeUserTitle": "移除使用者 - {{name}}",
        "removeUserWarning": "這會從系統中永久移除{{name}}。之後的活動日誌項目將不再顯示其名稱。若要在保留歷程記錄的同時阻止存取，請改用「編輯」->停用該帳號。",
        "removalAuthHelp": "授權移除時必填",
        "removeUser": "移除使用者"
      },
      "credentialsPanel": {
        "help": "硬體憑證遵循此使用者現有的角色權限。",
        "addTag": "新增標籤",
        "addRfid": "新增 RFID",
        "addFingerprint": "新增指紋",
        "rfidTags": "RFID 標籤",
        "fingerprints": "指紋",
        "tagIdentities": "標籤身分",
        "noRfid": "沒有指派任何 RFID 憑證。",
        "noFingerprints": "沒有指派任何指紋憑證。",
        "noTagIdentities": "沒有指派任何統一的標籤身分。",
        "rfidTag": "RFID 標籤",
        "fingerprint": "指紋",
        "tagIdentity": "標籤身分",
        "noTagAliases": "沒有別名",
        "linkAlias": "連結別名",
        "revokeAlias": "撤銷別名",
        "deleteAlias": "刪除別名",
        "revoked": "已撤銷",
        "unverified": "未驗證",
        "finger": "手指{{id}}",
        "maskedUidUnavailable": "遮蔽的 UID 無法使用",
        "panel": "面板{{id}}",
        "confidence": "信賴度{{value}}",
        "created": "建立於{{value}}",
        "lastUsed": "最後使用於{{value}}",
        "noActiveEnrollment": "沒有進行中的憑證錄入。",
        "fingerprintEnrollmentActive": "指紋錄入進行中",
        "rfidEnrollmentActive": "RFID 錄入進行中",
        "tagEnrollmentActive": "標籤錄入進行中",
        "enrollmentUser": "使用者：{{user}}",
        "enrollmentPanel": "面板：{{panel}}",
        "enrollmentReader": "讀卡機：{{reader}}",
        "enrollmentStarted": "開始時間：{{time}}",
        "enrollmentExpires": "到期時間：{{time}}",
        "fingerSlot": "手指插槽：{{id}}",
        "tagScanProgress": "已擷取的標籤掃描：{{count}}／2。請再掃描同一個標籤一次以驗證。",
        "capturedAlias": "已擷取的別名：{{value}}",
        "cancelEnrollment": "取消錄入",
        "addCredentialTitle": "新增{{type}} - {{user}}",
        "addTagTitle": "新增標籤 - {{user}}",
        "linkAliasTitle": "連結別名 - {{name}}",
        "enrollHelp": "在所選的受管警報面板上，開始 3 分鐘的錄入時間窗口。下一個{{event}}會綁定到此使用者。",
        "tagEnrollHelp": "開始引導式標籤錄入時間窗口。錄入期間的掃描僅用於設定，不會設防或撤防。請將同一個標籤掃描兩次，然後確認。",
        "linkAliasHelp": "這會將新的、特定讀卡機的別名，連結到所選的標籤身分。現有的身分和權限維持不變。",
        "fingerprintCompletion": "指紋錄入完成",
        "rfidScan": "RFID 標籤掃描",
        "selectPanel": "選擇受管警報面板⋯",
        "defaultHaTagReader": "預設的 Home Assistant 標籤讀卡機",
        "labelOptional": "標籤（選填）",
        "fingerprintLabelHelp": "此已儲存指紋的易記名稱",
        "rfidLabelHelp": "此已儲存標籤的易記名稱",
        "tagIdentityLabelHelp": "此統一標籤身分的易記名稱",
        "startEnrollment": "開始錄入",
        "startTagEnrollment": "開始標籤錄入",
        "starting": "開始中⋯",
        "confirmTagTitle": "確認標籤錄入",
        "confirmTagHelp": "確認已驗證的標籤別名{{value}}。原始標籤 ID 絕不會在此面板中顯示或儲存。",
        "confirmTag": "確認標籤",
        "confirming": "確認中⋯",
        "confirmTagFailed": "確認標籤錄入失敗。",
        "tagProtection": "標籤保護",
        "compositeProtected": "UID + NDEF 保護",
        "compositeProtectedHelp": "嚴格的複合驗證，需要在 PN532 讀卡機上取得相同的硬體 UID 和完整、有序的 NDEF 內容。",
        "uidOnlyLegacy": "僅 UID · 較弱",
        "uidOnlyLegacyHelp": "此舊版憑證只驗證硬體 UID，可能被複製。請使用 PN532 讀卡機重新掃描兩次，以進行升級。",
        "compositeEnrollmentHelp": "此 PN532 讀卡機會在兩次相符的掃描之後，儲存嚴格的 UID + 完整 NDEF 指紋。",
        "uidOnlyEnrollmentWarning": "此讀卡機無法驗證 NDEF。錄入將僅使用 UID，防複製的保護較弱。",
        "tagDetails": "安全的標籤詳細資料",
        "haUuidPresent": "存在 Home Assistant 標籤 UUID",
        "haUuidAbsent": "沒有 Home Assistant 標籤 UUID",
        "uidStage": "硬體 UID",
        "ndefStage": "NDEF 內容",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "不需要",
        "revokeAliasTitle": "撤銷標籤別名",
        "revokeAliasHelp": "撤銷{{value}}會停用此別名，但會保留稽核軌跡和標籤身分記錄。",
        "deleteAliasTitle": "刪除標籤別名",
        "deleteAliasHelp": "刪除{{value}}會從身分中移除此別名。如果你想保留可見的已停用記錄，請改用撤銷。",
        "removeRfidTitle": "移除 RFID 標籤",
        "removeFingerprintTitle": "移除指紋",
        "removeHelp": "這會移除{{name}}。移除指紋時，會先從實體讀卡機刪除該插槽，再移除後端的對應。",
        "removing": "移除中⋯",
        "cancelTitle": "取消憑證錄入",
        "cancelHelp": "從同一個工作階段取消，通常不需要管理員 PIN。如果後端要求，請在此輸入後再試一次。",
        "adminPinOptional": "管理員 PIN（選填）",
        "cancelling": "取消中⋯",
        "enrollmentErrors": {
          "wrong_reader": "請從所選的讀卡機掃描。",
          "wrong_source": "請從所選的來源類型掃描。",
          "reader_enrollment_disabled": "此讀卡機已停用錄入。",
          "credential_value_missing": "此次掃描沒有包含可用的標籤值。",
          "enrollment_mismatch": "第二次掃描與第一次不相符。請再次掃描同一個標籤。",
          "ndef_unavailable": "讀卡機無法讀取此憑證所需的 NDEF 訊息。",
          "ndef_malformed": "該標籤傳回了格式錯誤的 NDEF 內容。",
          "ndef_too_large": "NDEF 訊息超過了 2 KiB 的安全上限。",
          "reader_cannot_verify_composite": "所選的讀卡機無法驗證複合標籤憑證。請使用搭載目前 RUBISE 韌體的 PN532 讀卡機。",
          "ha_tag_uuid_invalid": "NDEF 訊息包含無效的 Home Assistant 標籤 UUID。",
          "device_failed": "指紋模組無法完成錄入。",
          "fingerprint_slot_owned": "此指紋已登記給一位 RUBISE 使用者。未作任何變更。",
          "storage_write_failed": "模組無法儲存指紋範本。請檢查模組並重試。",
          "features_not_found": "感測器無法擷取足夠的指紋細節。請重新擺放手指，然後再試一次。",
          "sensor_error": "指紋感測器拒絕了錄入作業。請檢查其連線，然後再試一次。",
          "image_too_messy": "指紋影像太模糊。請清潔感測器，重新擺放手指，然後再試一次。",
          "invalid_slot": "模組拒絕了所選的指紋插槽。請重新整理已儲存的插槽清單，然後再試一次。",
          "scans_do_not_match": "兩次指紋掃描不相符。沒有錄入任何內容；請用同一根手指再試一次，並在兩次掃描之間重新擺放。",
          "wrong_reader_named": "這次掃描來自「{{reader}}」。請在所選的讀卡機上掃描，或取消後改選「{{reader}}」。",
          "wrong_reader_disabled": "這次掃描來自已關閉的「{{reader}}」。請先取消，在「讀卡機綁定」中啟用「{{reader}}」，再重新錄入並選擇它。",
          "credential_used_by_action_tag": "此標籤已用於執行動作，因此不能作為個人標籤。"
        },
        "tagVerified": "標籤已驗證 - 已擷取 2／2 次相符的掃描。",
        "waitingForConfirmation": "正在等待管理員確認。",
        "confirmationExpiresIn": "確認將於以下時間後到期：{{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "管理員 PIN 未被接受。已驗證的標籤仍在等待確認。",
          "config_lock_required": "需要設定鎖定授權。",
          "enrollment_not_found": "此錄入工作階段已不存在。請重新開始錄入。",
          "enrollment_not_verified": "確認之前，請將同一個標籤掃描兩次。",
          "enrollment_expired": "標籤掃描時間窗口已到期。請重新開始錄入。",
          "confirmation_expired": "確認時間窗口已到期。請重新開始錄入。",
          "credential_missing": "已驗證的憑證已無法使用。請重新開始錄入。",
          "credential_already_assigned_same_user": "此標籤已指派給此使用者。",
          "credential_already_assigned_other_user": "此標籤已指派給另一位 RUBISE 使用者。重新錄入之前，請先移除或轉移它。",
          "user_not_found": "所選的使用者已不存在。",
          "reader_not_found": "所選的標籤讀卡機已不存在。",
          "reader_disabled": "所選的標籤讀卡機已停用。",
          "storage_failed": "無法儲存憑證。已驗證的標籤仍可使用；請再試一次。",
          "instance_reloaded": "錄入已取消，因為 RUBISE Home Alarm 重新載入了。請重新開始錄入。"
        },
        "fingerprintSavedAs": "已儲存為{{label}}。",
        "enrollmentExpiresIn": "錄入將於以下時間後到期：{{time}}",
        "fingerprintSuccess": "指紋錄入成功。",
        "fingerprintFailed": "指紋錄入已結束：{{reason}}",
        "fingerprintProgress": "指紋擷取{{current}}／{{total}}已接受。",
        "fingerprintReposition": "請移開手指，重新擺放，然後再掃描一次。",
        "fingerprintReady": "請將同一根手指放在感測器上{{total}}次。每次成功擷取之後，請移開並重新擺放手指。",
        "fingerprintFinalizing": "兩次掃描都已接受。正在驗證已儲存的範本，並提交其受保護的綁定⋯",
        "tagReaderChoiceHelp": "請選擇你要用來掃描標籤的讀卡機。開始錄入之後，請將標籤掃描兩次。",
        "tagScanFirst": "請在所選的讀卡機上掃描標籤。",
        "tagReviewHelp": "請檢查詳細資料，然後開始錄入，並在此讀卡機上將標籤掃描兩次。",
        "tagEnrolled": "標籤已錄入",
        "rfidEnrolled": "RFID 憑證已錄入",
        "fingerprintEnrolled": "指紋已錄入",
        "enrollmentFailed": "錄入未完成",
        "enrollmentEnded": "錄入已結束：{{reason}}",
        "panelScannerGroup": "警報面板掃描器",
        "panelScannerBusy": "{{panel}}（忙碌中）",
        "panelScannerHelp": "面板會顯示此人的姓名，並登記它讀到的下一個 QR Code、條碼或 NFC 標籤。掃描一次就足夠。",
        "copyNote": "印出的 QR Code 和條碼可以被複製。請在可以接受複製風險的情況下使用。",
        "panelScanTitle": "在警報面板上掃描",
        "panelScanWaiting": "正在等待在{{panel}}上掃描。",
        "panelScanRegistered": "已登記：{{value}}",
        "panelScanSameUser": "此人已經有這個代碼或標籤。",
        "panelScanOtherUser": "這個代碼或標籤已屬於其他人。沒有做任何變更。",
        "panelScanExpired": "在時限內沒有掃描任何內容。",
        "panelScanCancelled": "掃描請求已取消。",
        "panelScanAction": "在警報面板上掃描",
        "panelScannerChoose": "或使用警報面板平板電腦掃描：",
        "panelScanHold": "{{panel}}現在要求為{{user}}進行掃描。請將 QR Code、條碼或 NFC 標籤靠近其相機或 NFC 讀卡機。",
        "panelScanHelp": "使用執行 RUBISE 應用程式、作為警報面板的平板電腦的相機或 NFC 讀卡機，登記 QR Code、條碼或 NFC 標籤。掃描一次就足夠。管理員也可以在 RUBISE 應用程式的「工具」→「標籤」中完成。",
        "panelScanNoPanels": "尚未連接任何警報面板。請在 RUBISE 應用程式中，將一台平板電腦設為「警報面板」角色，即可在此使用它進行掃描。"
      },
      "temporaryAccess": {
        "title": "臨時存取",
        "addGuest": "新增臨時訪客",
        "enable": "啟用臨時存取",
        "help": "將此使用者及其所有憑證限制在一個時間窗口內。到期會拒絕存取，但不會停用或刪除該使用者。",
        "starts": "開始",
        "ends": "結束",
        "timezone": "時區",
        "quickDuration": "快速選擇時間長度",
        "sharedGuestWarning": "共用的訪客帳號會降低稽核的準確性，因為多個人可能使用相同的 PIN 或標籤。",
        "quick2h": "2 小時",
        "quick4h": "4 小時",
        "quick1d": "1 天",
        "quickWeekend": "週末",
        "quick1w": "1 週",
        "credentialsFollow": "此使用者的憑證遵循相同的臨時存取時間窗口。",
        "unlimited": "無限制存取",
        "activeUntil": "有效至{{time}}",
        "startsAt": "開始於{{time}}",
        "expiredAt": "已於{{time}}到期",
        "status": {
          "unlimited": "無限制",
          "active": "臨時有效",
          "scheduled": "已排程",
          "expired": "已到期",
          "disabled": "已停用"
        },
        "errors": {
          "endRequired": "請選擇臨時存取的結束時間",
          "invalidRange": "臨時存取的結束時間必須晚於開始時間"
        },
        "filters": {
          "all": "全部",
          "active": "啟動中",
          "scheduled": "已排程",
          "expired": "已到期",
          "disabled": "已停用",
          "temporary": "僅臨時"
        },
        "noFilterMatches": "沒有使用者符合此篩選條件"
      },
      "modern": {
        "summary": {
          "total": "使用者",
          "active": "啟動中",
          "expired": "已到期",
          "disabled": "已停用",
          "scheduled": "已排程",
          "temporary": "臨時"
        },
        "status": {
          "active": "啟動中",
          "expired": "已到期",
          "disabled": "已停用",
          "scheduled": "已排程"
        },
        "noPin": "沒有 PIN",
        "setPin": "設定 PIN",
        "temporary": "臨時",
        "editUser": "編輯使用者",
        "configured": "已設定",
        "managePin": "管理 PIN",
        "expandUser": "展開{{name}}",
        "changePin": "變更 PIN",
        "filterLabel": "篩選使用者",
        "search": "搜尋使用者",
        "userEnabled": "使用者已啟用",
        "collapseUser": "收合{{name}}",
        "accessWindow": "存取時間窗口",
        "userId": "使用者 ID：{{id}}",
        "currentAccess": "目前的存取",
        "authentication": "驗證",
        "notConfigured": "未設定",
        "lockoutPolicy": "鎖定原則",
        "pinConfigured": "已設定 PIN",
        "securityStatus": "安全狀態",
        "credentialSummary": "{{count}}個憑證",
        "credentialAccess": "憑證存取",
        "summaryLabel": "使用者存取摘要",
        "accessPermissions": "存取和權限",
        "noCredentials": "尚未指派任何憑證",
        "sharedLockoutPolicy": "使用系統的 PIN 鎖定原則",
        "removalImpact": "受移除使用者影響的憑證",
        "noMatches": "沒有使用者符合這些篩選條件或搜尋。",
        "roleDescriptions": {
          "guest": "依據所設定的角色和存取時間窗口，提供有限的警報存取權。",
          "user": "依據所設定的角色權限，提供標準的警報控制存取權。",
          "admin": "完整的設定和警報控制存取權，受 PIN 和設定鎖定要求的約束。管理員設定檔可以變更所有設定，並從應用程式中開啟設定。日常使用請指派使用者設定檔。"
        },
        "roleChangeWarning": "將角色從{{from}}變更為{{to}}，會改變此使用者可以授權的內容。",
        "pinInactiveHelp": "此 PIN 仍會被保留，但在使用者未啟用期間，無法授權動作。",
        "securitySummary": "目前的存取狀態為{{status}}。{{count}}個硬體憑證沿用此使用者的角色和存取時間窗口。",
        "noCredentialsHelp": "新增標籤、RFID 憑證或指紋，讓相容的受信任讀卡機能夠辨識此使用者。",
        "disableWarning": "停用此使用者，會立即使其 PIN 和憑證無法授權警報動作。",
        "subtitle": "管理使用者權限、PIN、臨時存取，以及標籤、RFID 和指紋等憑證。",
        "pinSecurityHelp": "PIN 可授權受支援的警報動作，並仍受 PIN 鎖定和此使用者的存取狀態約束。",
        "adminManagementNote": "管理員設定檔可以變更所有設定，並從應用程式中開啟設定。日常使用請指派使用者設定檔。",
        "credentialSummary_one": "{{count}}個憑證"
      },
      "credentialsManager": {
        "usersTab": "使用者",
        "credentialsTab": "憑證",
        "summary": {
          "total": "總計",
          "enabled": "啟動中",
          "disabled": "已停用",
          "fingerprint": "指紋",
          "tag": "標籤",
          "rfid": "RFID",
          "action_tag": "動作標籤"
        },
        "filterBySource": "依來源篩選",
        "filters": {
          "fingerprint": "指紋",
          "active": "啟動中",
          "signed_out": "已登出",
          "disabled": "已停用",
          "expired": "已到期",
          "needs_attention": "需要注意",
          "tag": "標籤",
          "rfid": "RFID",
          "all": "所有憑證",
          "action_tag": "執行動作"
        },
        "types": {
          "fingerprint": "指紋",
          "tag": "標籤",
          "rfid": "RFID",
          "action_tag": "執行動作"
        },
        "status": {
          "active": "啟動中",
          "signed_out": "已登出",
          "disabled": "已停用",
          "revoked": "已撤銷",
          "expired": "已到期",
          "scheduled": "已排程",
          "needs_attention": "需要注意",
          "confirmed": "已確認",
          "offline": "讀卡機離線",
          "pending_cleanup": "等待清理"
        },
        "continue": "繼續",
        "created": "建立時間",
        "confirmAction": "確認",
        "owner": "擁有者",
        "aliases": "別名",
        "allUsers": "所有使用者",
        "lastUsed": "最後使用",
        "allReaders": "所有讀卡機",
        "allSources": "所有來源",
        "lastReader": "最後使用的讀卡機",
        "neverUsed": "尚未使用",
        "chooseUser": "選擇使用者",
        "addCredential": "新增憑證",
        "filterByUser": "依使用者篩選",
        "readerBinding": "讀卡機綁定",
        "testCredential": "測試就緒狀態",
        "credentialType": "憑證類型",
        "allowedActions": "允許的動作",
        "readerBindings": "讀卡機綁定",
        "filterByReader": "依讀卡機篩選",
        "effectiveStatus": "有效狀態",
        "actionTitles": {
          "enable": "啟用憑證",
          "delete": "刪除憑證",
          "disable": "停用憑證",
          "binding_enable": "啟用讀卡機綁定",
          "binding_disable": "停用讀卡機綁定",
          "policy": "編輯授權原則"
        },
        "title": "憑證管理",
        "manageUser": "管理憑證",
        "summaryLabel": "憑證摘要",
        "search": "搜尋憑證",
        "userAccess": "使用者存取時間窗口",
        "hardwareAuthority": "硬體擁有權",
        "identityDetails": "身分和存取",
        "attentionOnly": "僅顯示需要注意的項目",
        "fingerprintBinding": "{{reader}} · 範本{{slot}}",
        "navigationLabel": "使用者和憑證",
        "anyReader": "任何相容的讀卡機",
        "filterByTypeStatus": "依類型或狀態篩選",
        "activity": "最近活動和測試",
        "expandCredential": "展開憑證詳細資料",
        "collapseCredential": "收合憑證詳細資料",
        "inheritRole": "沿用使用者的角色權限",
        "noActivity": "沒有最近的憑證活動。",
        "security": "安全和硬體權限",
        "testing": "正在檢查憑證的就緒狀態⋯",
        "testFailed": "憑證就緒測試失敗。",
        "aliasBindingSummary": "別名：{{aliases}} · 讀卡機綁定：{{bindings}}",
        "empty": "沒有憑證符合這些篩選條件。",
        "actionHelp": {
          "binding_enable": "為{{name}}啟用此硬體綁定。",
          "disable": "停用{{name}}，但不刪除其別名或硬體綁定。",
          "delete": "永久刪除{{name}}。必須先移除硬體綁定。",
          "binding_disable": "停用此硬體綁定，但不刪除裝置範本。",
          "enable": "啟用{{name}}，並讓它遵循擁有者目前的存取原則。",
          "policy": "選擇{{name}}在成功掃描之後的行為。除非特定讀卡機的綁定另行覆寫，否則此覆寫優先於系統預設值。"
        },
        "noAliases": "沒有別名連結到此身分。",
        "noBindings": "沒有連結任何硬體讀卡機綁定。",
        "chooseUserError": "選擇擁有此憑證的使用者。",
        "emptyHelp": "請清除篩選條件，或新增非 PIN 的憑證。",
        "testNeedsAttention": "尚未就緒：{{status}}。沒有執行任何警報動作。",
        "userSummary": "共{{total}}個 · {{tag}}個標籤 · {{rfid}}個 RFID · {{fingerprint}}個指紋",
        "testReady": "已就緒。此測試沒有設防、撤防，也沒有驗證任何動作。",
        "userSummaryHelp": "PIN 仍是獨立的。標籤、RFID 憑證和指紋則集中管理。",
        "subtitle": "在同一處管理非 PIN 的身分、別名、讀卡機綁定、存取、錄入和最近的憑證活動。",
        "hardwareAuthorityHelp": "RUBISE 擁有邏輯憑證和存取原則。讀卡機或 ESPHome 裝置仍擁有其實體指紋／RFID 範本。",
        "authorization": {
          "behavior": "行為",
          "authenticationPolicy": "驗證原則",
          "directAction": "直接動作",
          "addBinding": "新增綁定",
          "scope": "授權範圍",
          "readerTrust": "讀卡機信任",
          "chooseReader": "選擇讀卡機",
          "chooseCredential": "選擇憑證",
          "directActionType": "直接動作類型",
          "systemDefaults": "系統安全預設值",
          "editPolicy": "授權原則",
          "disarmedAction": "已撤防時的動作",
          "controlSurfaces": "允許的控制介面",
          "window": "授權時間窗口（秒）",
          "readerOverrides": "憑證和讀卡機覆寫",
          "noOverrides": "沒有特定憑證的讀卡機覆寫。",
          "systemDefaultsHelp": "僅在憑證和讀卡機綁定都沒有選擇行為時使用。"
        },
        "help": {
          "precedenceTitle": "原則優先順序",
          "privacyTitle": "隱私和安全",
          "trustTitle": "讀卡機信任是上限",
          "title": "憑證授權指南",
          "directActionTitle": "直接動作和狀態感知動作",
          "ownershipTitle": "身分和硬體擁有權",
          "nextActionTitle": "一次性的下一個動作授權",
          "intro": "憑證管理是 RUBISE 指派非 PIN 憑證，並決定成功出示後可以做什麼的唯一位置。",
          "trustBody": "信任度限制讀卡機可以行使的最大權限。它本身絕不會選擇「僅辨識」、「授權下一個動作」或「直接動作」。",
          "precedenceBody": "已啟用的「憑證加讀卡機」覆寫最優先，其次是憑證預設值，最後是系統預設值。繼承的欄位會繼續套用下一層。",
          "ownershipBody": "RUBISE 擁有邏輯身分、別名、存取和授權。MQTT、ESPHome 和 Home Assistant 頁面只擁有讀卡機的傳輸或實體硬體設定。",
          "directActionBody": "「直接動作」會立即使用一般的警報管道。狀態感知模式只在已撤防時設防，並在等待中、已觸發或已設防時請求撤防。警報狀態未知時，不會執行任何動作。",
          "nextActionBody": "「授權下一個動作」會針對所設定的控制介面和時間窗口，建立一個僅存在記憶體中的核准。第一個相符且允許的嘗試會用掉它。重新載入時會清除，且絕不會儲存在備份中。",
          "privacyBody": "公開資料只包含遮蔽後的別名和安全的活動。PIN、原始 UID、指紋範本、機密和執行階段的核准，絕不會在此處公開。所有動作仍會強制執行使用者存取、權限、警報狀態和感測器檢查。"
        },
        "enrollmentHelp": "開始引導式錄入，向所選的讀卡機出示憑證，並依照即時倒數和確認步驟進行。",
        "userGroupSummary": "{{count}}個憑證 · {{active}}個啟動中",
        "userGroupSummary_one": "{{count}}個憑證 · {{active}}個啟動中",
        "userGroupAttention": "{{count}}個需要注意",
        "userGroupAttention_one": "{{count}}個需要注意"
      },
      "profileAuth": {
        "setupRequired": "需要設定",
        "configured": "已設定",
        "allowed": "已允許",
        "unlink": "取消連結",
        "password": "密碼",
        "haUser": "Home Assistant 使用者",
        "linkHaUser": "連結 HA 使用者",
        "pinLogin": "PIN 登入",
        "resetPassword": "重設密碼",
        "heading": "設定檔登入 - {{name}}",
        "personalActivation": "個人手機啟用",
        "setupCodeTitle": "一次性密碼設定碼",
        "noLinks": "沒有連結任何 Home Assistant 使用者。",
        "adminApprovalRequired": "需要管理員核准",
        "personalRegistration": "允許註冊個人手機",
        "setupCodeHelp": "此代碼只會顯示一次，並會在 15 分鐘後到期。",
        "personalRegistrationHelp": "該使用者可以啟用新的個人手機。停用此項目時，不會撤銷現有的手機。",
        "haLinkWarning": "任何可以登入共用 Home Assistant 帳號的人，都能從已核准的個人裝置自動存取此 RUBISE 設定檔。",
        "passwordRequired": "需要應用程式密碼。管理員無法使用其警報 PIN 登入應用程式；請重設密碼，以提供一次性的設定碼。",
        "open": "設定檔登入"
      },
      "absence": {
        "open": "缺席⋯",
        "manage": "缺席設定⋯",
        "badge": "缺席",
        "badgeUntil": "缺席至 {until}",
        "dialogTitle": "{name}不在家",
        "explain": "在某人外出期間（例如旅行），將其標記為「缺席」。缺席結束時，一切會自動恢復。",
        "effectAlerts": "他們的手機不會收到任何警報通知。",
        "effectDeparture": "手機離開功能會忽略他們：他們自己的離開規則會暫停，而且絕不會阻擋或延遲其他人的設防。",
        "effectSos": "如果他們是 SOS 收件人，SOS 和脅迫警報仍會傳送給他們。",
        "effectApp": "他們仍然可以開啟應用程式、查看警報狀態，並使用自己的 PIN。",
        "untilDate": "直到某個日期和時間",
        "until": "缺席至",
        "untilTurnedOff": "直到有人結束",
        "pinHelp": "開始、變更或結束缺席，需要管理員 PIN。",
        "pinRequired": "請輸入管理員 PIN。",
        "untilInvalid": "請選擇有效的日期和時間。",
        "untilPast": "結束時間必須在未來。",
        "noAdminWarning": "每位管理員都會缺席，這樣就沒有人會收到像 PIN 嘗試失敗這類的安全警報。",
        "start": "標記為缺席",
        "update": "儲存變更",
        "end": "結束缺席",
        "saveFailed": "無法儲存缺席設定。",
        "badgeOnHold": "缺席 · 已擱置",
        "householdOnHold": "這樣一來，家中所有人都會被標記為「缺席」，因此「缺席」會被擱置：警報提醒會繼續傳送給每個人（包括他們），直到其中一人的缺席結束。若是所有人都離開的旅行，請改用「離家設防」或「度假設防」。",
        "householdUncovered": "這樣一來，家中所有人都會被標記為「缺席」，而且家庭保護措施已關閉，因此警報響起時不會通知任何人。若是所有人都離開的旅行，請改用「離家設防」或「度假設防」。",
        "onHoldNow": "家中所有人都被標記為「缺席」，因此「缺席」已被擱置：警報提醒會傳送給每個人，直到其中一人的缺席結束。",
        "householdUncoveredNow": "家中所有人都被標記為「缺席」，而且家庭保護措施已關閉：警報響起時不會通知任何人。",
        "safeguardTitle": "缺席的家庭成員",
        "safeguardExplain": "「缺席」只能手動設定。家庭保護措施：如果 RUBISE 中每個擁有手機或通知目標的人都被標記為「缺席」，「缺席」會被擱置，警報提醒會繼續傳送給每個人。變更此項目需要管理員 PIN。",
        "safeguardOn": "家庭保護措施已開啟",
        "safeguardOff": "家庭保護措施已關閉",
        "safeguardTurnOn": "開啟家庭保護措施",
        "safeguardTurnOff": "關閉家庭保護措施",
        "safeguardOffWarning": "在保護措施關閉的情況下，將所有人標記為「缺席」，表示警報響起時不會通知任何人。"
      },
      "pinRule": "PIN為 4 至 10 位數字。",
      "guestCannotDisarm": "訪客可以設防，但不能撤防。如果對方需要在警報開啟時進入，請選擇「使用者」。"
    },
    "modes": {
      "title": "模式",
      "labels": {
        "disarmed": "已撤防",
        "armed_home": "在家設防",
        "armed_away": "離家設防",
        "armed_night": "夜間設防",
        "armed_vacation": "度假設防",
        "armed_custom_bypass": "自訂略過",
        "triggered": "已觸發",
        "pending": "等待中",
        "arming": "正在設防",
        "arming_home": "正在設防（在家）",
        "arming_away": "正在設防（離家）",
        "sos_triggered": "SOS／脅迫已觸發",
        "sos_cleared": "SOS／脅迫已解除"
      },
      "exitDelay": "離開延遲",
      "entryDelay": "進入延遲",
      "triggerDelay": "觸發延遲",
      "enabled": "已啟用模式",
      "fields": {
        "modeLabel": "模式標籤",
        "modeLabelDescription": "在面板和智慧警報卡片中顯示的自訂名稱（選填）。留空則使用所選語言的翻譯預設值。",
        "triggerType": "觸發類型",
        "triggerTypeDescription": "「立即」會馬上觸發。「進入延遲」會在警報響起之前，給你撤防的時間。",
        "exitDelaySeconds": "離開延遲（秒）",
        "exitDelayDescription": "此模式開始設防之前，離開所需的時間。",
        "entryDelaySeconds": "進入延遲區域被觸發之後，撤防的時間。",
        "triggerTimeoutSeconds": "觸發逾時（秒）",
        "triggerTimeoutDescription": "警報在自動重設之前，可以持續觸發多久。",
        "autoResetAfterTimeout": "逾時後自動重設",
        "autoResetDescription": "關閉時，警報會一直維持觸發，直到撤防。",
        "activeZonesAndDelays": "使用中的區域",
        "excludedSensors": "感測器例外",
        "excludedSensorsDescription": "只有在選擇區域仍不夠用時，才將個別感測器排除在此模式之外。",
        "delay": "延遲",
        "delayMinusOne": "使用模式延遲",
        "zoneDelayDescription": "選擇在此模式中要保護哪些區域。",
        "useTranslatedDefault": "使用翻譯預設值"
      },
      "triggerTypes": {
        "instant": "立即",
        "entry": "進入延遲"
      },
      "delays": {
        "title": "時間",
        "edit": "設定離開時間、進入時間和警報持續時間。",
        "exitDelay": "離開延遲",
        "entryDelay": "進入延遲",
        "triggerTimeout": "觸發逾時",
        "autoReset": "逾時後自動重設",
        "summary": "離開：{exit} 秒 · 進入：{entry} 秒 · 觸發逾時：{timeout}",
        "stayTriggeredUntilDisarmed": "警報會一直維持觸發，直到撤防。",
        "untilDisarmed": "直到撤防"
      },
      "zoneDelays": {
        "title": "區域延遲",
        "description": "為個別區域設定不同的進入延遲。",
        "edit": "編輯區域延遲",
        "useModeDefault": "使用模式延遲",
        "instant": "立即",
        "custom": "自訂延遲",
        "customSeconds": "自訂延遲秒數",
        "inactive": "未啟用",
        "summary": {
          "default": "使用模式延遲",
          "instant": "立即",
          "custom": "自訂延遲：{seconds} 秒"
        },
        "validation": {
          "invalid": "請輸入自訂延遲的秒數。"
        },
        "sharedSensorHelp": "當感測器屬於多個使用中的區域時，每個包含它的區域都必須給它相同的有效延遲。請在儲存模式之前，對齊這些區域的延遲。"
      },
      "summary": {
        "modes": "模式",
        "zonesUsed": "使用中的區域",
        "enabled": "已啟用的模式",
        "customDelays": "自訂延遲",
        "exceptions": "感測器例外",
        "label": "模式設定摘要"
      },
      "sections": {
        "timing": "時間",
        "protection": "保護",
        "zoneDelays": "區域延遲",
        "identity": "模式識別",
        "exceptions": "感測器例外",
        "impact": "設定影響",
        "identityHelp": "設定顯示名稱，並選擇受保護的感測器活動是立即觸發，還是開始進入延遲。",
        "impactHelp": "這些數字是根據目前的設定，描述可能受到保護的感測器。實際的可用狀態和警報條件，會在使用此模式時評估。",
        "notifications": "警報通知",
        "notificationsHelp": "選擇此模式觸發時，以及之後仍在觸發的提醒所使用的嚴重程度。進入延遲和不相關的通知維持各自的原則。"
      },
      "card": {
        "emptyZone": "空的區域",
        "sensorCount": "{{count}}個感測器",
        "exceptionCount": "{{count}}個例外",
        "zoneCount": "{{count}}個使用中的區域",
        "customDelayCount": "{{count}}個自訂延遲",
        "noProtectedZones": "沒有受保護的區域",
        "activeExceptions": "使用中區域內的例外",
        "includesUnassigned": "包含未分配的感測器",
        "potentiallyProtected": "可能受到保護的感測器",
        "noSensorsConfigured": "沒有可用於模式專屬例外的感測器。",
        "redundantException": "目前不在使用中的區域內；保留供日後設定",
        "alwaysOnSensor": "位於「始終啟動」的區域；永遠啟動",
        "activateZoneForDelay": "在設定特定區域的延遲之前，請先在「保護」中啟用該區域。",
        "noZonesConfigured": "尚未設定任何保護區域。在依賴此模式之前，請先建立區域。",
        "noProtectedZonesHelp": "此模式目前沒有任何使用中的保護區域。它仍可設防，但一般區域的感測器不會觸發它。",
        "unassignedWarning": "未分配的感測器已包含在內。在它們被分配到一般區域之前，新的或未整理的感測器可能會影響此模式。",
        "sensorCount_one": "{{count}}個感測器",
        "exceptionCount_one": "{{count}}個例外",
        "zoneCount_one": "{{count}}個使用中的區域"
      },
      "expand": "展開模式詳細資料",
      "collapse": "收合模式詳細資料",
      "subtitle": "比較並設定每種設防模式如何保護區域、處理時間，以及排除個別感測器。",
      "notificationSeverity": {
        "options": {
          "info": "資訊",
          "warning": "警告",
          "critical": "嚴重",
          "emergency": "緊急",
          "device_default": "使用通知裝置的預設值"
        },
        "cardSummary": "通知：{{severity}}",
        "label": "警報通知嚴重程度",
        "help": {
          "info": "使用每個目的地所設定的「資訊」行為。",
          "warning": "使用每個目的地所設定的「警告」行為。",
          "device_default": "除非訊息編輯器明確覆寫，否則每個目的地都使用自己預設的通知模式。",
          "emergency": "使用每個目的地所設定的「緊急」行為。這可能會使用最強的已設定送達處理方式。",
          "critical": "使用每個目的地所設定的「嚴重」行為。在依賴它之前，請先檢查聲音和音量覆寫設定。"
        },
        "description": "適用於在此模式下開始的事件的「警報已觸發」和「仍在觸發的提醒」通知。明確設定的訊息編輯器送達行為優先。"
      },
      "sharedZones": "跨區域共用",
      "openSensors": {
        "title": "開啟的門窗",
        "description": "設防時，若有門、窗或其他接點是開啟的，RUBISE 會怎麼做。不會檢查移動感測器。",
        "promptLabel": "從智慧警報卡片啟動設防時",
        "prompt": {
          "confirm": "請求確認",
          "confirmHelp": "列出開啟的感測器，並且只有在你選擇「仍要設防」之後才設防。",
          "warn": "先設防，再警告",
          "warnHelp": "立即設防，並顯示哪些感測器是開啟的。"
        },
        "armedLabel": "警報設防時，若感測器仍是開啟的",
        "armed": {
          "bypass": "略過它，直到它關閉",
          "bypassHelp": "警報會啟動設防，發送「已在有感測器開啟的情況下設防」的通知，並忽略該感測器，直到它關閉。之後再正常保護。",
          "violation": "視為開啟事件",
          "violationHelp": "開啟的進入感測器會開始進入延遲，開啟的立即感測器則會觸發警報，就像它剛剛才被開啟一樣。"
        },
        "unattendedNote": "排程、手機離開、MQTT、NFC 標籤，以及 HomeKit 或 Google 無法詢問，因此它們會先設防再警告。應用程式小工具和通知按鈕同樣會先設防再警告。",
        "allowedTitle": "允許開啟",
        "allowedDescription": "在此模式中可以保持開啟的接點，例如夜間的臥室門。它們永遠不會被回報，並且在開啟期間會保持略過，直到關閉。",
        "notProtectedInMode": "在此模式中不受保護",
        "noContacts": "尚未設定任何門、窗或接點感測器。"
      }
    },
    "zones": {
      "title": "區域",
      "addZone": "新增區域",
      "editZone": "編輯區域",
      "noZones": "尚未設定任何區域",
      "zoneName": "區域名稱",
      "zoneNameRequired": "必須填寫區域名稱",
      "options": {
        "title": "區域行為"
      },
      "alwaysOn": {
        "label": "始終啟動（24 小時）",
        "help": "此區域中的感測器在每種狀態下都會立即觸發警報，包括已撤防，以及離開或進入延遲期間。任何模式都無法將它們關閉。適用於必須讓警報器響起的瓦斯、水或防拆感測器。",
        "warning": "警報、警報器和警報反應會日夜響起，包括你在家且已撤防的時候。請只新增必須隨時觸發警報的感測器。",
        "badge": "始終啟動",
        "impact": "在每種狀態下都立即觸發，包括已撤防"
      },
      "confirmation": {
        "label": "需要第二個感測器",
        "help": "單一感測器不會觸發警報。此區域中的另一個感測器，也必須在時間窗口內觸發。可減少因單一故障或過度敏感的感測器造成的誤報。",
        "notWithAlwaysOn": "不適用於會立即觸發的「始終啟動」區域。",
        "window": "確認時間窗口",
        "note": "單次觸發只會記錄在歷程記錄中。此區域中的單一門接點，不會單獨觸發警報。",
        "needsTwo": "雙感測器確認，需要區域中至少有兩個感測器。",
        "windowRange": "確認時間窗口必須介於 10 到 600 秒之間。",
        "badge": "{seconds} 秒內第二個感測器"
      },
      "deleteZone": "刪除區域",
      "sensorsInZone": "此區域中的感測器",
      "noSensorsDiscovered": "尚未探索到任何感測器",
      "assignedSensors": "已分配的感測器",
      "sensorCount": "{{count}}個感測器",
      "unassignedDescription": "{{count}}個感測器不在任何區域中",
      "builtin": {
        "entrance": "入口",
        "perimeter": "周界",
        "interior": "室內",
        "unassigned": "未分配"
      },
      "summary": {
        "zones": "區域",
        "empty": "空的區域",
        "assigned": "已分配的感測器",
        "unassigned": "未分配的感測器",
        "label": "區域設定摘要"
      },
      "instant": "立即",
      "modeImpact": "模式影響",
      "entryDelay": "進入延遲",
      "deleteDialog": {
        "title": "刪除區域",
        "confirm": "刪除區域",
        "delays": "自訂延遲引用",
        "sensors": "沒有其他區域的感測器會變成未分配",
        "modes": "已啟用的模式使用此區域",
        "question": "要刪除{{zone}}嗎？繼續之前請先檢查影響。",
        "result": "感測器本身會保留。只有在感測器沒有其他一般區域成員資格時，才會變成未分配。警報模式和時間設定不會有其他變更。"
      },
      "reviewModes": "檢查模式",
      "customDelay": "自訂 {{seconds}} 秒",
      "zoneIdentity": "區域識別",
      "manageSensors": "管理感測器",
      "assignSensors": "分配感測器",
      "modeCount": "{{count}}個使用中的模式",
      "notUsedByModesShort": "未被模式使用",
      "noSensors": "沒有分配任何感測器",
      "expand": "展開區域詳細資料",
      "entryDelayCount": "{{count}}個有進入延遲",
      "collapse": "收合區域詳細資料",
      "emptyState": {
        "title": "建立你的第一個保護區域",
        "body": "區域會將感測器分組為設防模式可以保護的範圍。現在就新增一個區域，然後分配已探索到的感測器。"
      },
      "unassignedEmpty": "所有已探索到的感測器都已分配",
      "notUsedByModes": "沒有任何已啟用的設防模式使用此區域。",
      "unassignedHelp": "尚未分配的新感測器會顯示在此處。",
      "emptyZoneHelp": "現在就分配感測器，或讓此區域保留給日後的裝置。",
      "modeImpactHelp": "區域成員的變更，會影響每個保護此區域的已啟用模式。",
      "sensorPickerHelp": "選擇此區域所保護的感測器。一個感測器可以屬於多個一般區域。",
      "subtitle": "將警報感測器整理成清楚的保護區域，並查看每個區域如何參與各種設防模式。",
      "membershipWarning": "變更成員會影響{{count}}個使用此區域的已啟用模式。儲存之後，請檢查它們的保護。",
      "unassignedWarning": "這些感測器沒有區域，因此在每個設防模式下都會計入。請為每個感測器選擇一個區域。",
      "overlapReview": {
        "back": "返回",
        "memberships": "區域：{{zones}}",
        "confirm": "確認共用成員",
        "delayConflictTitle": "儲存之前請先對齊區域延遲",
        "title": "確認共用的感測器成員",
        "modes": "可能受影響的模式：{{modes}}",
        "delayConflict": "{{sensor}}在{{mode}}中有互相衝突的有效延遲：{{zones}}。",
        "body": "這些感測器已屬於另一個一般區域。請在儲存之前，檢查共用的保護。",
        "warning": "啟用任何包含共用感測器的區域，都會保護該實體感測器。一個事件只會被評估一次。"
      },
      "alsoBelongsTo": "同時屬於{{zones}}",
      "sensorCount_one": "{{count}}個感測器",
      "unassignedDescription_one": "{{count}}個感測器不在任何區域中",
      "modeCount_one": "{{count}}個使用中的模式",
      "chooseZone": "選擇區域",
      "elsewhere": {
        "updated": "此區域剛剛在別處被變更。這些變更現在也顯示在這裡。",
        "conflict": "以下內容也在別處被變更：{{changes}}。儲存後將保留您的版本。",
        "deleted": "此區域已在別處被刪除。請關閉此視窗以繼續。"
      },
      "alertOnlyMember": "目前僅提醒：它會傳送通知，但不會觸發警報。勾選後會移到此區域。",
      "zoneNameTaken": "已有名為「{{name}}」的區域。請選擇其他名稱。"
    },
    "sensorTypes": {
      "door": "門",
      "contact": "接點",
      "window": "窗",
      "pir": "移動（PIR）",
      "motion": "移動",
      "rf": "RF 訊號",
      "remote": "遙控器／按鈕",
      "vibration": "振動",
      "smoke": "煙霧",
      "co": "一氧化碳",
      "water": "水",
      "unknown": "未知",
      "camera": "攝影機",
      "garage_door": "車庫門",
      "garage": "車庫門",
      "opening": "開口",
      "laser": "雷射光束",
      "glass_break": "玻璃破碎",
      "tamper": "防拆",
      "gas": "瓦斯",
      "moisture": "漏水",
      "leak": "漏水",
      "occupancy": "有人佔用",
      "presence": "在場",
      "heat": "熱",
      "sound": "聲音",
      "safety": "安全"
    },
    "sensors": {
      "title": "感測器",
      "managed": "受管的感測器",
      "unmanaged": "未託管的感測器",
      "integratedRfBridge": "整合式 RF Bridge 感測器",
      "externalRfBridge": "外部 RF Bridge 相容性感測器",
      "external": "外部感測器",
      "custom": "自訂感測器",
      "externalEventNormalization": "外部事件正規化",
      "addSensor": "新增感測器",
      "promoteToManaged": "升級為受管",
      "resetStats": "重設統計",
      "clearHistory": "清除歷程記錄",
      "inject": "注入",
      "reportStatistics": "回報統計",
      "noCustomSensors": "尚無自訂感測器 - 請在下方新增，或在升級後它們會顯示在此處。",
      "unmanagedDescription": "{{count}}個有活動歷程記錄但沒有受管記錄",
      "unmanagedHelp": "有活動歷程記錄但沒有受管記錄",
      "unmanagedBadge": "未託管",
      "lastSeen": "最後出現",
      "origins": {
        "integratedRfBridge": "RF Bridge 內部",
        "externalRfBridge": "RF Bridge 外部相容",
        "external": "外部"
      },
      "fields": {
        "sensorId": "感測器 ID",
        "sensorIdHelp": "僅限小寫字母、數字和底線",
        "sensorName": "感測器名稱",
        "displayName": "顯示名稱",
        "stateOverride": "狀態覆寫（選填）",
        "stateOverrideHelp": "例如「open」- 留空則自動偵測",
        "alarmStateOverride": "警報狀態覆寫（選填）",
        "alarmStateOverrideHelp": "留空則使用目前的警報狀態",
        "removeFromZones": "從區域中移除",
        "removeFromZonesHelp": "將此感測器從任何已設定的警報區域中移除。",
        "removeFromHeatmap": "從熱度圖中移除",
        "removeFromHeatmapHelp": "在保留一般活動歷程記錄的同時，從熱度圖中隱藏此感測器。",
        "clearHistoryHelp": "永久刪除此感測器的活動歷程記錄，以及熱度圖／統計資料。",
        "eventType": "事件類型",
        "maps": "對應",
        "label": "標籤",
        "haEventType": "HA 事件類型",
        "mqttPerSensorTopic": "每個感測器的狀態主題",
        "mqttGenericSensorEvent": "通用 MQTT sensor_event 主題",
        "mqttGenericSensorEventHelp": "此感測器透過共用的 MQTT sensor_event 主題接聽。酬載必須包含此感測器 ID。",
        "activeOpenPayloads": "啟動／開啟酬載",
        "inactiveClosedPayloads": "未啟動／關閉酬載",
        "binarySensorEntityHelp": "此版本僅支援 binary_sensor 實體作為警報輸入。",
        "sensorType": "感測器類型"
      },
      "bindings": {
        "entityBindings": "實體綁定",
        "noBindings": "沒有綁定 - 感測器只會接收 RF 事件",
        "addBinding": "新增綁定",
        "addEntityBinding": "新增實體綁定",
        "entityBinding": "實體綁定",
        "rfBridgeEvent": "RF Bridge 事件",
        "manualOnly": "僅限手動",
        "entityId": "實體 ID",
        "activeStates": "啟動狀態（以逗號分隔）",
        "activeStatesHelp": "預設：「on」",
        "kinds": {
          "ha_entity_state": "實體綁定",
          "rf_bridge_event": "RF Bridge 事件",
          "manual": "僅限手動",
          "mqtt_state": "MQTT 狀態主題",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT 狀態主題",
        "enableBinding": "啟用綁定",
        "mqttHelp": "MQTT 綁定會將現有 MQTT 裝置的訊息，轉換為 Home Alarm 的感測器事件。",
        "topic": "主題",
        "topicHelp": "v1.1 不支援萬用字元。",
        "payloadFormatText": "文字酬載",
        "payloadFormatJson": "JSON 酬載",
        "qos": "QoS",
        "ignoreRetained": "忽略保留的訊息",
        "ignoreRetainedHelp": "建議。保留的 MQTT 訊息通常不應觸發警報。",
        "retainedCanTriggerAlarm": "保留的訊息可以觸發警報",
        "retainedCanTriggerAlarmHelp": "只有在你了解重播保留狀態的風險時，才啟用此項目。",
        "openPayloads": "開啟酬載",
        "closedPayloads": "關閉酬載",
        "activePayloads": "啟動酬載",
        "inactivePayloads": "未啟動酬載",
        "wetPayloads": "潮濕酬載",
        "dryPayloads": "乾燥酬載",
        "detectedPayloads": "偵測到酬載",
        "clearPayloads": "正常酬載",
        "jsonSensorIdPath": "JSON 感測器 ID 路徑",
        "jsonSensorIdPathHelp": "用於共用主題的點路徑，例如 payload.id",
        "jsonStatePath": "JSON 狀態路徑",
        "jsonStatePathHelp": "在 JSON 模式下必填，例如 state 或 payload.state",
        "jsonEventPath": "JSON 事件路徑",
        "jsonEventPathHelp": "選填。存在時會覆寫推導出的事件。",
        "jsonNamePath": "JSON 名稱路徑",
        "jsonNamePathHelp": "選填的顯示名稱覆寫，僅用於歷程記錄／日誌。",
        "matchSensorId": "比對感測器 ID",
        "matchSensorIdHelp": "建議用於共用的 JSON 主題，讓一個主題可以供應多個受管感測器。",
        "retainedWarning": "請不要讓保留的訊息觸發警報，除非你明確希望重播的保留狀態進入警報管道。",
        "validation": {
          "entityIdRequired": "必須填寫實體 ID",
          "topicRequired": "必須填寫主題",
          "wildcardsNotSupported": "此處尚不支援 MQTT 萬用字元",
          "invalidQos": "QoS 必須是 0、1 或 2",
          "payloadMappingRequired": "文字模式至少要新增一個酬載對應",
          "jsonStatePathRequired": "必須填寫 JSON 狀態路徑",
          "payloadMappingOverlap": "同一個正規化的值，不能同時代表啟動和未啟動：{{values}}",
          "invalidNumber": "請輸入 0 到 {{max}} 之間的整數。"
        },
        "editBinding": "編輯綁定",
        "normalization": "酬載正規化",
        "trimWhitespace": "修剪前後的空白",
        "trimWhitespaceHelp": "在比對之前，移除空格、定位字元和行尾字元。",
        "normalizeLineEndings": "正規化行尾字元",
        "normalizeLineEndingsHelp": "一致地處理 Windows 和 Unix 的行尾字元。",
        "caseSensitive": "區分大小寫的比對",
        "caseSensitiveHelp": "啟用時，ON 和 on 是不同的酬載。",
        "stripSurroundingQuotes": "移除前後相符的引號",
        "stripSurroundingQuotesHelp": "適用於會包含實際引號字元之裝置的進階相容性選項。",
        "unknownPayloadPolicy": "未知酬載的行為",
        "rejectKeepState": "拒絕並保留目前的感測器狀態",
        "removeKeepsSensor": "移除綁定會保留受管感測器，並保留其感測器 ID。使用「刪除感測器」可移除感測器並釋放其 ID。",
        "autoClearSeconds": "多久後恢復正常（秒）",
        "burstAndHealth": "重複和監控",
        "retriggerSeconds": "重複時間窗口（秒）",
        "supervisionHours": "多久後回報遺失（小時）",
        "presetHealth": "引導式設定也會設定：{{fields}}。",
        "supervisionHoursHelp": "當這麼長的時間都沒有收到任何訊息時，將感測器標記為靜默並發出通知。0 或留空則關閉。",
        "autoClearSecondsHelp": "適用於只在被觸發時才回報的感測器：經過這段時間後恢復為正常。如果感測器會回報自己的正常值，則會忽略此設定。",
        "retriggerSecondsHelp": "此時間窗口內重複出現的相同啟動訊息，會算作一個事件。適用於會多次傳送其代碼的 RF 感測器。",
        "entityMissing": "Home Assistant 中沒有名為 {{entity}} 的實體。請檢查拼字。在該實體存在之前，此感測器不會提供任何保護。"
      },
      "dialogs": {
        "injectEvent": "注入事件",
        "injectHelp": "手動將感測器事件觸發到警報管道中，就像感測器已被觸發一樣。",
        "resetStatsHelp": "這會將{{name}}的分析資料歸零。活動歷程記錄仍然完整，並可瀏覽。",
        "clearHistoryWarning": "這會永久刪除此感測器在所有日期的所有活動日誌項目。此操作無法復原。統計資料也會歸零。",
        "clearHistoryCannotUndo": "這會永久刪除此感測器在所有日期的所有活動日誌項目。此操作無法復原。",
        "typeSensorNameToConfirm": "輸入感測器名稱以確認",
        "deleteSensor": "刪除感測器",
        "deleteWarning": "移除{{name}}的受管記錄。除非你在下方明確清除，否則會保留活動歷程記錄。"
      },
      "actions": {
        "injecting": "注入中⋯",
        "clearAllHistory": "清除所有歷程記錄",
        "addMqttSensor": "新增 MQTT 感測器",
        "addCustomSensor": "新增自訂感測器",
        "addHaEntitySensor": "新增 HA 實體感測器",
        "addFromDevices": "從「裝置」新增",
        "openRfBridge": "開啟 RF Bridge",
        "promoteToMqtt": "升級為 MQTT",
        "promoteToCustom": "升級為自訂",
        "promoteToHaEntity": "升級為 HA 實體",
        "configureMqttBinding": "設定 MQTT 綁定",
        "configureEntityBinding": "設定實體綁定",
        "injectAccepted": "感測器事件已接受並等待處理。"
      },
      "validation": {
        "sensorIdRequired": "必須填寫感測器 ID",
        "sensorIdFormat": "ID 必須是小寫字母、數字或底線",
        "sensorNameRequired": "必須填寫感測器名稱",
        "sensorIdExists": "已存在使用此 ID 的感測器",
        "injectFailed": "注入失敗",
        "nameDoesNotMatch": "名稱不符 - 請準確輸入感測器名稱以確認",
        "nameDoesNotMatchClearHistory": "名稱不符 - 請準確輸入感測器名稱以清除歷程記錄",
        "labelRequired": "必須填寫標籤",
        "eventTypeRequired": "必須填寫事件類型",
        "sensorIdMappingRequired": "必須填寫 sensor_id 欄位對應 - 系統需要辨識感測器",
        "binarySensorRequired": "警報輸入請使用 binary_sensor 實體"
      },
      "externalEventHelp": "透過定義哪些傳入的事件欄位對應到 sensor_id、名稱、類型和狀態，將自訂的 HA 事件類型對應到警報管道。未對應的欄位會使用安全的備援值。",
      "noExternalEventSources": "尚未設定任何外部事件來源。",
      "externalSources": {
        "notes": {
          "sensorId": "用於識別感測器",
          "sensorName": "留空則使用感測器 ID",
          "state": "例如 motion 或 open；可以留空",
          "time": "留空則使用目前時間",
          "unused": "隨事件一起儲存，但警報系統不使用"
        },
        "add": "新增外部事件來源",
        "edit": "編輯外部事件來源"
      },
      "sections": {
        "integratedRfBridge": "整合式 RF Bridge 感測器",
        "integratedRfBridgeDesc": "由整合式 RF Bridge 配對和匯入流程擁有的感測器。",
        "mqtt": "MQTT 感測器",
        "mqttDesc": "由 MQTT 通用 sensor_event 酬載，或每個感測器各自的 MQTT 狀態主題綁定所驅動的感測器。",
        "haEntity": "HA 實體感測器",
        "haEntityDesc": "綁定為警報輸入的 Home Assistant binary_sensor 實體。",
        "custom": "自訂感測器",
        "customDesc": "不屬於專用來源管理器的手動、預留位置、測試或外部整合感測器。",
        "unmanaged": "未託管的感測器",
        "unmanagedDesc": "有活動歷程記錄但沒有受管記錄的感測器。",
        "externalNormalization": "外部事件正規化",
        "externalNormalizationDesc": "透過定義哪些傳入的事件欄位對應到感測器 ID、名稱、類型、狀態和事件，將自訂的 Home Assistant 事件類型對應到警報管道。"
      },
      "empty": {
        "noRfBridgeSensors": "沒有整合式 RF Bridge 感測器。請從 RF Bridge 分頁配對或匯入感測器。",
        "noMqttSensors": "尚無 MQTT 感測器。",
        "noHaEntitySensors": "沒有 HA 實體感測器。請從「裝置」->「警報輸入」新增。",
        "noCustomSensors": "尚無自訂感測器。"
      },
      "warnings": {
        "rfBridgeDisabled": "整合式 RF Bridge 已停用。現有的 RF 感測器仍可用於歷程記錄、區域和設定，但即時 RF 接收已停用。",
        "mqttDisabled": "MQTT 橋接已停用。現有的 MQTT 感測器會被保留，但不會接收 MQTT 更新。"
      },
      "details": {
        "genericMqttSensorEvent": "通用 MQTT sensor_event 來源",
        "entity": "實體",
        "rfBridgeBinding": "RF Bridge 綁定",
        "sourceHint": "來源",
        "format": "格式"
      },
      "badges": {
        "haEntityExposed": "已公開為 HA 實體",
        "internalOnly": "僅限內部"
      },
      "delete": {
        "title": "刪除感測器",
        "description": "永久刪除{{name}}（{{id}}）及其所有啟動中的綁定。",
        "dependencies": "受影響的啟動中設定",
        "bindingsRemoved": "將移除{{count}}個綁定。",
        "membershipsRemoved": "將移除{{count}}個區域或模式成員資格。",
        "rulesDisabled": "將停用{{count}}個感測器提醒或配方規則。",
        "historyPreserved": "歷史活動和分析仍然可以讀取。",
        "releaseId": "感測器 ID {{id}} 將可立即重複使用。",
        "confirm": "刪除感測器",
        "success": "已刪除{{name}}。ID {{id}} 現在可以使用。",
        "failed": "無法刪除該感測器。",
        "instanceMismatch": "此感測器在對話框開啟之後已變更。刪除之前請先重新整理。",
        "idNowAvailable": "ID {{id}} 現在可以使用。"
      },
      "help": {
        "openAria": "開啟感測器說明",
        "links": {
          "custom": "自訂感測器如何運作",
          "ha": "Home Assistant 實體感測器如何運作",
          "rf": "RF 感測器的擁有權如何運作",
          "mqtt": "MQTT 感測器綁定如何運作",
          "unmanaged": "檢查未託管的活動來源",
          "externalEvents": "外部事件正規化如何運作"
        },
        "panelDescription": "管理 RF、MQTT、Home Assistant 和自訂整合的感測器識別、來源綁定、警報參與和診斷。"
      },
      "modern": {
        "filters": {
          "all": "全部",
          "custom": "自訂",
          "unmanaged": "未託管",
          "event_mappings": "事件對應",
          "source": "依來源篩選",
          "status": "依狀態篩選",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "攝影機"
        },
        "details": {
          "zone": "區域",
          "origin": "來源",
          "policy": "原則",
          "bindings": "綁定",
          "currentState": "目前狀態",
          "bindingHealth": "綁定健康狀態",
          "activeModes": "在模式中啟用",
          "sourceBinding": "來源和綁定",
          "participation": "警報參與",
          "zoneModes": "區域和模式的影響",
          "identity": "識別和參與",
          "normalPolicy": "一般警報參與"
        },
        "title": "感測器",
        "summary": {
          "enabled": "已啟用",
          "disabled": "已停用",
          "unassigned": "未分配",
          "alertOnly": "僅提醒",
          "label": "感測器摘要",
          "attention": "需要注意",
          "total": "受管的感測器"
        },
        "status": {
          "enabled": "已啟用",
          "disabled": "已停用",
          "alert_only": "僅提醒",
          "unassigned": "未分配",
          "all": "所有狀態",
          "needs_attention": "需要注意"
        },
        "actions": {
          "configure": "設定",
          "openRf": "開啟 RF Bridge",
          "openMqtt": "開啟 MQTT 管理器",
          "openZones": "開啟區域",
          "openModes": "開啟模式",
          "addMapping": "新增對應",
          "openAlerts": "開啟感測器提醒",
          "more": "更多感測器動作",
          "expand": "展開感測器詳細資料",
          "collapse": "收合感測器詳細資料",
          "splitCameraChannel": "分開的感測器",
          "channelSplit": "偵測已移到它自己的感測器。請在「區域」中分配其區域。"
        },
        "addSensor": "新增感測器",
        "badges": {
          "alertOnly": "僅提醒",
          "unassigned": "未分配"
        },
        "groups": {
          "count": "{{count}}個項目",
          "mqtt": {
            "title": "MQTT 感測器",
            "description": "由通用 MQTT 事件或狀態主題綁定驅動的感測器。"
          },
          "custom": {
            "title": "自訂感測器",
            "description": "由 RUBISE 直接管理的手動和外部整合感測器。"
          },
          "unmanaged": {
            "title": "未託管的感測器",
            "description": "尚未有受管感測器識別的活動記錄。"
          },
          "attention": "{{count}}個需要注意",
          "ha_entity": {
            "title": "Home Assistant 實體感測器",
            "description": "綁定為警報輸入的 Home Assistant 實體。"
          },
          "integrated_rf_bridge": {
            "title": "整合式 RF Bridge 感測器",
            "description": "由整合式 RF Bridge 擁有的已配對感測器。"
          },
          "event_mappings": {
            "title": "外部事件正規化",
            "description": "將自訂 Home Assistant 事件轉換為正規化感測器活動的對應。"
          },
          "camera": {
            "title": "攝影機感測器",
            "description": "透過中央感測器管道管理的攝影機偵測。"
          },
          "count_one": "{{count}}個項目"
        },
        "addFromHa": "從 Home Assistant 新增",
        "pairRf": "配對 RF 感測器",
        "search": "搜尋感測器",
        "addMqtt": "新增 MQTT 感測器",
        "health": {
          "healthy": "綁定正常",
          "available": "實體可用",
          "sourceUnavailable": "來源無法使用",
          "manual": "沒有自動綁定",
          "missingBinding": "缺少必要的綁定",
          "deviceIssue": "裝置需要注意"
        },
        "addCustom": "新增自訂感測器",
        "lastActivity": "最近活動：{{value}}",
        "empty": {
          "noMatchesTitle": "沒有符合的感測器",
          "noMappings": "沒有符合目前篩選條件的外部事件對應。",
          "noUnmanaged": "沒有符合目前篩選條件的未託管活動記錄。",
          "noMatches": "請變更搜尋或篩選條件，或為此來源新增感測器。"
        },
        "subtitle": "管理感測器識別、來源綁定、警報參與、區域、活動和診斷。"
      },
      "guidedTest": {
        "setup": {
          "zones": "區域",
          "sensors": "感測器",
          "phases": "測試階段",
          "name": "工作階段名稱",
          "duration": "工作階段持續時間",
          "namePlaceholder": "安裝測試",
          "noMode": "沒有參考模式",
          "session": "測試工作階段設定",
          "mode": "參考設防模式",
          "acknowledge": "我了解這是影子測試，實際的警報仍保持撤防。",
          "readers": "憑證讀卡機",
          "notificationTarget": "通知目標",
          "credentials": "憑證和讀卡機",
          "actionTargets": "動作和警報器目標",
          "outputs": "通知和輸出",
          "credentialsHelp": "選擇在影子工作階段期間可能出示的真實憑證和讀卡機。",
          "outputsHelp": "選擇選用的通知和輸出目標。通知使用一般的送達管道。所選的輸出只會在明確確認並經過管理員 PIN 授權之後才會執行。",
          "sessionType": "工作階段類型",
          "presets": "快速測試預設"
        },
        "metrics": {
          "passed": "已通過",
          "attention": "需要注意",
          "total": "已選擇",
          "progress": "進度",
          "credentials": "已觀察到的憑證"
        },
        "actions": {
          "pause": "暫停",
          "resume": "繼續",
          "start": "開始測試",
          "finish": "完成測試",
          "sessions": "測試工作階段",
          "run": "執行引導式測試",
          "inaccessible": "標記為無法接觸",
          "needsReview": "需要檢查",
          "skip": "略過",
          "retest": "重新測試",
          "sendNotification": "傳送測試通知",
          "testOutput": "執行重點測試",
          "adminPin": "管理員 PIN",
          "liveTitle": "重點即時輸出測試",
          "rehearseDelays": "執行影子延遲演練",
          "none": "此工作階段沒有選擇任何動作或警報器目標。",
          "confirmOutput": "要對{target}執行重點即時測試嗎？所選的裝置可能會切換、發出聲音或移動。警報狀態不會改變。",
          "liveWarning": "此選用測試可以啟動所選的裝置。它需要明確確認和管理員 PIN。它絕不會設防或撤防 RUBISE。"
        },
        "tabs": {
          "reports": "報告",
          "session": "測試工作階段"
        },
        "phases": {
          "delays": "延遲檢查",
          "review": "最終檢查",
          "credentials": "憑證測試",
          "walk_test": "感測器走查測試",
          "notifications": "通知檢查",
          "actions": "動作和輸出檢查"
        },
        "events": "已觀察到的事件",
        "title": "引導式警報測試",
        "session": {
          "expires": "工作階段到期時間：{{value}}"
        },
        "phaseResult": {
          "reviewed": "已在影子模式下檢查；可能仍需要受控的即時確認。",
          "inaccessible": "在此工作階段期間無法安全到達。"
        },
        "waiting": "正在等待實體感測器的活動⋯",
        "reports": {
          "empty": "目前還沒有引導式測試報告。",
          "json": "下載 JSON",
          "csv": "下載 CSV"
        },
        "shadow": {
          "title": "影子測試：實際的警報保持撤防",
          "body": "會觀察所選的實體感測器和憑證事件，而不會開始進入延遲、觸發警報、執行配方或控制硬體。"
        },
        "notReady": "在就緒檢查通過之前，無法開始測試。",
        "errors": {
          "acknowledge": "開始之前，請先確認已了解影子測試的安全限制。",
          "popupBlocked": "瀏覽器封鎖了列印視窗。請允許 Home Assistant 的彈出式視窗，然後再試一次。"
        },
        "phaseHelp": {
          "review": "在完成報告之前，請確認結果、限制和後續工作。",
          "delays": "檢查所選模式的進入和離開時間，而不開始即時倒數。",
          "actions": "檢查警報器、繼電器、MQTT、ESPHome 和配方的輸出。此影子工作階段不會啟動它們。",
          "notifications": "檢查路由，並在需要驗證送達時，使用現有的受控通知測試。",
          "credentials": "透過其一般的讀卡機出示已核准的憑證。掃描會被觀察，但不會執行任何警報動作。",
          "walk_test": "啟動每個所選的實體感測器。接點必須開啟再關閉；移動感測器只需啟動一次。"
        },
        "subtitle": "在受控的影子工作階段中，驗證感測器、憑證、延遲、通知和輸出。",
        "status": {
          "passed": "已通過",
          "needs_review": "需要檢查",
          "skipped": "已略過",
          "active": "啟動中",
          "paused": "已暫停",
          "cancelled": "已取消",
          "expired": "已到期",
          "failed": "失敗",
          "unavailable": "無法使用",
          "denied": "已拒絕",
          "waiting": "等待中",
          "starting": "啟動中",
          "completed": "已完成",
          "recognized": "已辨識",
          "in_progress": "進行中",
          "inaccessible": "無法接觸",
          "idle": "未執行"
        },
        "event": {
          "pause": "測試已暫停",
          "start": "測試已開始",
          "resume": "測試已繼續",
          "finish": "測試已完成",
          "cancel": "測試已取消",
          "skip": "感測器已略過",
          "credential_observed": "已觀察到憑證",
          "phase_result": "已記錄階段結果",
          "retest_sensor": "感測器重新測試已開始",
          "sensor_observed": "已觀察到實體感測器",
          "needs_review": "感測器已標記為需要檢查",
          "observation_ignored": "已忽略不安全的觀察",
          "inaccessible": "感測器已標記為無法接觸",
          "out_of_scope_sensor_observed": "已安全地觀察到範圍外的感測器"
        },
        "unknownReader": "未知的讀卡機",
        "confirm": {
          "finish": "要完成此引導式測試並建立報告嗎？",
          "cancel": "要取消此引導式測試嗎？已經收集的觀察結果會保留在其報告中。",
          "finishIncomplete": "仍有{{count}}個所選的感測器尚未完成。要完成測試並將它們記錄為需要注意嗎？"
        },
        "credentials": {
          "waiting": "請在已設定的讀卡機上出示真實的憑證。辨識結果會被記錄，但不會執行任何警報動作。"
        },
        "presets": {
          "credentials": "憑證和讀卡機",
          "full_installation": "完整安裝",
          "sensors": "所有警報感測器",
          "notifications": "僅通知",
          "actions": "僅警報器和動作"
        },
        "sessionTypes": {
          "selected_sensors": "所選的感測器",
          "selected_zones": "所選的區域",
          "full_installation": "完整安裝",
          "failed_items_retest": "重新測試失敗的項目",
          "post_maintenance": "維護後檢查"
        },
        "delays": {
          "exit": "離開延遲",
          "entry": "進入延遲",
          "trigger": "觸發延遲",
          "mode": "參考模式",
          "noMode": "建立工作階段時，請選擇一個參考模式，以演練其時間設定。"
        },
        "readiness": {
          "warningTitle": "就緒警告",
          "session_already_active": "已有引導式測試工作階段進行中。",
          "alarm_not_disarmed": "開始引導式測試之前，請先撤防。",
          "system_restore_active": "請等待系統還原作業完成。",
          "rf_pairing_active": "RF 配對進行中，可能會影響感測器的觀察。",
          "sos_incident_active": "測試之前，請先解決進行中的 SOS 或脅迫事件。",
          "alarm_transition_or_incident_active": "請等待進行中的警報轉換或事件結束。",
          "credential_enrollment_active": "憑證錄入進行中，可能會影響憑證的觀察。"
        },
        "notifications": {
          "none": "此工作階段沒有選擇任何通知目標。"
        }
      },
      "mqttHealth": {
        "turnOn": "開啟",
        "online": "線上",
        "offline": "離線",
        "silent": "靜默",
        "tamper": "防拆",
        "connection": "連線",
        "unknown": "未知",
        "batteryLabel": "電池",
        "refresh": "重新整理",
        "signal": "訊號",
        "lastMessage": "最後一則訊息",
        "state": "狀態：{{value}}",
        "title": "MQTT 裝置",
        "recent": "最近的訊息",
        "battery": "電量 {{value}}%",
        "subscribed": "正在接聽的主題",
        "batteryLow": "低電量 {{value}}%",
        "importZigbee2mqtt": "從 Zigbee2MQTT 匯入",
        "notReported": "裝置未回報",
        "listenFailed": "無法開始接聽。",
        "listen": "接聽下一則訊息",
        "listening": "正在接聽 2 分鐘。請現在觸發感測器。",
        "noRecent": "沒有最近的訊息。請使用「接聽」，然後觸發感測器。",
        "inputOff": "MQTT 感測器輸入已關閉。在開啟之前，MQTT 感測器會被忽略。"
      }
    },
    "sensorAlerts": {
      "title": "感測器提醒",
      "rules": "規則",
      "addRule": "新增規則",
      "enable": "啟用感測器提醒",
      "enableDescription": "當個別感測器在警報之外被觸發時，傳送通知",
      "noRules": "尚未設定任何規則。請新增規則，以接收來自個別感測器的提醒。",
      "addRuleDialog": "新增感測器提醒規則",
      "editRuleDialog": "編輯感測器提醒規則",
      "deleteRule": "刪除規則",
      "monitoring": {
        "title": "Home Assistant 二元感測器提醒",
        "description": "當所選的感測器偵測到活動時，Home Assistant 二元感測器提醒會通知你，即使警報已撤防也一樣。它們不會觸發警報，也不會改變警報狀態。",
        "notAlarm": "Home Assistant 二元感測器提醒與警報設防無關。它們會傳送通知和事件，但不會觸發警報。"
      },
      "tabs": {
        "rules": "規則",
        "active": "最近的提醒",
        "settings": "設定"
      },
      "actions": {
        "addRule": "新增提醒規則",
        "addMonitoringAlert": "新增 Home Assistant 二元感測器提醒",
        "addRuleShort": "新增規則",
        "test": "測試",
        "edit": "編輯",
        "delete": "刪除",
        "acknowledge": "確認",
        "mute": "靜音 1 小時",
        "muteUntilCleared": "靜音直到恢復正常",
        "save": "儲存",
        "cancel": "取消",
        "createAlert": "建立提醒",
        "selectSensors": "選擇感測器",
        "selectZones": "選擇區域",
        "selectTargets": "選擇目標",
        "advancedSettings": "進階設定",
        "saveSelection": "儲存選擇",
        "saveTargets": "儲存目標",
        "saveAdvanced": "儲存進階設定",
        "addSensorAlert": "新增提醒規則",
        "refreshHelp": "重新載入感測器提醒規則和最近的提醒狀態"
      },
      "dialog": {
        "addTitle": "新增感測器提醒",
        "editTitle": "編輯感測器提醒",
        "subtitle": "當所選的感測器或區域啟動時，傳送通知。這不會觸發警報。",
        "selectSensorsTitle": "選擇感測器",
        "selectTargetsTitle": "選擇通知目標",
        "advancedTitle": "進階設定",
        "selectMonitoringSensorsTitle": "選擇監控的感測器"
      },
      "alertTypes": {
        "default": {
          "title": "預設 - 任何感測器活動",
          "description": "當所選的感測器變化或啟動時通知。"
        },
        "activity": {
          "title": "偵測到活動",
          "description": "適用於移動、有人佔用、振動、在場和聲音感測器。"
        },
        "opened": {
          "title": "門／窗已開啟",
          "description": "適用於門、窗、柵門、車庫門和信箱感測器。"
        },
        "leftOpen": {
          "title": "保持開啟",
          "description": "當門、窗、柵門或車庫門保持開啟太久時通知。"
        },
        "safety": {
          "title": "偵測到安全問題",
          "description": "適用於漏水、煙霧、CO、瓦斯、熱和安全感測器。"
        },
        "deviceHealth": {
          "title": "裝置需要注意",
          "description": "適用於電量不足、防拆、問題、無法使用或過期的感測器。"
        },
        "unavailable": {
          "title": "感測器無法使用",
          "description": "當所選的感測器持續無法使用時通知。"
        },
        "silent": {
          "title": "感測器靜默太久",
          "description": "當所選的感測器太久沒有回報時通知。"
        },
        "custom": {
          "title": "自訂二元提醒",
          "description": "手動選擇觸發行為。"
        }
      },
      "steps": {
        "template": "選擇範本"
      },
      "fields": {
        "ruleName": "規則名稱",
        "sensors": "感測器",
        "targets": "目標",
        "zones": "區域",
        "eventTypes": "事件類型",
        "onlySpecificModes": "僅限特定模式",
        "notifyGroups": "通知群組",
        "notifySpecificDevices": "通知特定裝置",
        "cooldown": "冷卻時間",
        "cooldownSeconds": "冷卻時間（秒）",
        "ruleEnabled": "規則已啟用",
        "sensor": "感測器",
        "trigger": "觸發",
        "duration": "持續時間（秒）",
        "noActivityDuration": "無活動的持續時間（秒）",
        "notificationGroups": "通知群組",
        "repeat": "重複通知",
        "repeatInterval": "重複間隔",
        "notifyOnClear": "恢復正常時通知",
        "title": "提醒名稱",
        "message": "自訂訊息",
        "messagePreview": "訊息預覽",
        "fireEvents": "觸發 Home Assistant 事件",
        "defaultGroup": "預設的通知群組",
        "showAcknowledged": "顯示已確認的提醒",
        "severity": "嚴重程度",
        "category": "類別",
        "alertType": "提醒類型",
        "searchSensors": "搜尋感測器⋯",
        "notify": "通知",
        "summary": "摘要",
        "advancedOptions": "進階選項",
        "notifyWhen": "通知時機",
        "waitBeforeNotifying": "通知前等待",
        "activeStates": "啟動狀態",
        "clearStates": "正常狀態",
        "alarmStateCondition": "僅在警報為以下狀態時",
        "groups": "群組",
        "mobileDevices": "行動裝置",
        "customEventTargets": "自訂事件目標",
        "sendTo": "傳送給",
        "off": "關",
        "source": "來源",
        "schedule": "排程",
        "searchZones": "搜尋區域",
        "devices": "裝置",
        "modeFilter": "模式篩選",
        "searchMonitoringSensors": "搜尋監控的感測器",
        "unknownBinaryClass": "未知的二元類別"
      },
      "types": {
        "specificSensors": "特定的感測器",
        "zone": "區域"
      },
      "eventTypes": {
        "any": "任何事件",
        "motion": "移動",
        "contact": "接點（開／關）",
        "signal": "訊號遺失",
        "vibration": "振動",
        "smoke": "煙霧",
        "co": "CO",
        "water": "水",
        "activity": "活動"
      },
      "categories": {
        "activity": "活動",
        "safety": "安全",
        "maintenance": "維護",
        "perimeter": "周界",
        "deviceHealth": "裝置健康狀態",
        "custom": "自訂"
      },
      "severity": {
        "info": "資訊",
        "warning": "警告",
        "critical": "嚴重",
        "emergency": "緊急"
      },
      "templates": {
        "activityDetected": {
          "title": "偵測到活動",
          "description": "適用於移動、有人佔用、振動、聲音或在場的活動。"
        },
        "opened": {
          "title": "門／窗已開啟",
          "description": "適用於門、窗、開口和車庫門。"
        },
        "leftOpen": {
          "title": "保持開啟",
          "description": "當門、窗或開口保持啟動一段時間時通知。"
        },
        "waterLeak": {
          "title": "漏水",
          "description": "漏水或濕度感測器的嚴重提醒。"
        },
        "smokeFire": {
          "title": "煙霧／火災",
          "description": "煙霧或熱感測器的緊急提醒。"
        },
        "coGas": {
          "title": "CO／瓦斯",
          "description": "一氧化碳或瓦斯感測器的緊急提醒。"
        },
        "tamperDetected": {
          "title": "偵測到防拆",
          "description": "防拆或問題感測器的嚴重提醒。"
        },
        "batteryLow": {
          "title": "電量不足",
          "description": "電池或問題感測器的維護提醒。"
        },
        "sensorUnavailable": {
          "title": "感測器無法使用",
          "description": "當 Home Assistant 二元感測器持續無法使用時發出警告。"
        },
        "sensorSilent": {
          "title": "感測器靜默太久",
          "description": "當受管感測器或二元感測器太久沒有回報時發出警告。"
        },
        "customBinary": {
          "title": "自訂 Home Assistant 二元感測器提醒",
          "description": "為受管感測器或 binary_sensor 實體建立自訂提醒。"
        }
      },
      "triggers": {
        "becomesActive": "感測器變為啟動",
        "staysActive": "感測器保持啟動一段時間",
        "becomesInactive": "感測器變為未啟動",
        "anyChange": "感測器狀態改變",
        "unavailableFor": "感測器無法使用",
        "noActivityFor": "感測器已有一段時間沒有回報"
      },
      "durations": {
        "immediately": "立即",
        "seconds30": "30 秒",
        "minute1": "1 分鐘",
        "minutes5": "5 分鐘",
        "minutes10": "10 分鐘",
        "minutes30": "30 分鐘",
        "hour1": "1 小時",
        "hours24": "24 小時",
        "custom": "自訂"
      },
      "summary": {
        "selectedSensor": "所選的感測器",
        "selectedSensors": "所選的感測器",
        "noSensorsSelected": "已選擇 0 個",
        "noTargetsSelected": "未選擇目標",
        "oneSensor": "1 個感測器",
        "sensorCount": "{{count}}個感測器",
        "targetCount": "{{count}}個目標",
        "zoneCount": "{{count}}個區域",
        "default": "偵測到活動時，{{sensor}}會通知{{targets}}。",
        "activity": "偵測到活動時，{{sensor}}會通知{{targets}}。",
        "opened": "開啟時，{{sensor}}會通知{{targets}}。",
        "leftOpen": "如果保持開啟{{duration}}，{{sensor}}會通知{{targets}}。",
        "safety": "偵測到安全狀況時，{{sensor}}會通知{{targets}}。",
        "deviceHealth": "裝置需要注意時，{{sensor}}會通知{{targets}}。",
        "unavailable": "如果持續無法使用，{{sensor}}會通知{{targets}}。",
        "silent": "如果{{duration}}沒有回報，{{sensor}}會通知{{targets}}。",
        "custom": "{{sensor}}會使用所選的觸發條件通知{{targets}}。",
        "binarySensorWithSeverity": "{{sensors}}個二元感測器 -> {{targets}}個目標 · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}}個受管感測器 -> {{targets}}個目標 · {{severity}}",
        "zoneWithSeverity": "{{sensors}}個區域 -> {{targets}}個目標 · {{severity}}",
        "sensorCount_one": "{{count}}個感測器",
        "targetCount_one": "{{count}}個目標",
        "zoneCount_one": "{{count}}個區域"
      },
      "conditions": {
        "always": "一律",
        "disarmedOnly": "僅在已撤防時",
        "armedOnly": "僅在已設防時",
        "selectedStates": "所選的警報狀態"
      },
      "discovery": {
        "recommended": "建議的 Home Assistant 感測器",
        "rubiseManaged": "RUBISE 受管的感測器",
        "sourceManaged": "RF Bridge／MQTT 感測器",
        "otherBinary": "其他 Home Assistant 二元感測器",
        "usesDevicesDiscovery": "候選項的探索，重複使用「裝置」檢視的資料模型。",
        "custom": "自訂",
        "recommendedManaged": "建議的受管感測器",
        "recommendedBinary": "建議的二元感測器",
        "securityBinary": "安全二元感測器",
        "deviceHealthBinary": "裝置健康狀態二元感測器",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA 實體"
      },
      "help": {
        "numericThresholds": "對於溫度、濕度、CO2 或其他數值閾值，請先建立 Home Assistant 閾值或範本 binary_sensor，然後在此新增。",
        "binaryOnly": "在這個階段，Home Assistant 實體目標僅限於 binary_sensor，但 Home Assistant 二元感測器提醒也可以直接監控 RUBISE 受管的感測器。",
        "canAlsoTriggerAlarm": "這只會新增通知。如果受管感測器同時也用於「區域」，它在設防時仍可觸發警報。",
        "numericSensorsUnsupported": "Home Assistant 二元感測器提醒尚不支援數值感測器。",
        "safetyBinarySensor": "安全感測器通常應使用嚴重或緊急的嚴重程度。",
        "severityBehavior": "嚴重程度控制所選目標所使用的通知行為。",
        "notificationOnly": "感測器提醒只會傳送通知和事件。它們不會觸發警報。",
        "rulesIntro": "當感測器或區域啟動時，感測器提醒會通知所選的目標。即使警報已撤防，它們也能運作，而且絕不會觸發警報。",
        "recentAlerts": "最近的感測器提醒觸發會顯示在此處。你不需要從此分頁手動新增提醒。"
      },
      "sourceTypes": {
        "sensorRule": "感測器規則",
        "zoneRule": "區域規則",
        "binaryRule": "二元感測器規則",
        "managedSensors": "受管的感測器",
        "zones": "區域",
        "homeAssistantBinarySensors": "Home Assistant 二元感測器"
      },
      "schedule": {
        "always": "一律啟動",
        "scheduled": "已排程",
        "disabled": "已停用",
        "from": "啟動自",
        "to": "啟動至",
        "timezone": "排程時間",
        "scheduledRange": "已排程 {{start}}-{{end}}",
        "overnightHelp": "支援跨夜的範圍。例如，22:00 到 06:00 從所選的日期開始，並持續到隔天早晨。"
      },
      "zonePicker": {
        "title": "選擇區域",
        "subtitle": "區域規則會自動涵蓋目前指派給每個所選區域的感測器。",
        "sensorCount": "{{count}}個感測器",
        "emptyWarning": "此區域沒有指派任何感測器。",
        "emptyBadge": "空的區域",
        "sensorCount_one": "{{count}}個感測器"
      },
      "preview": {
        "willNotify": "將通知："
      },
      "empty": {
        "noSensors": "尚未探索到感測器",
        "noRulesTitle": "尚無感測器提醒規則",
        "noRulesBody": "為移動、門、漏水、煙霧、電池、防拆或無法使用的感測器建立提醒。即使警報已撤防，感測器提醒仍會傳送通知。",
        "noRules": "尚未設定任何 Home Assistant 二元感測器提醒規則。請新增規則，以便在警報已撤防時，仍能收到所選感測器的通知。",
        "noActiveAlerts": "沒有最近的感測器提醒。",
        "noRecentAlertsTitle": "沒有最近的感測器提醒。",
        "noRecentAlertsBody": "當感測器提醒規則觸發時，它會連同規則、感測器、嚴重程度、目標和時間顯示在這裡。"
      },
      "status": {
        "active": "啟動中",
        "critical": "嚴重",
        "acknowledged": "已確認"
      },
      "validation": {
        "ruleNameRequired": "必須填寫規則名稱",
        "selectSensor": "請至少選擇一個感測器",
        "selectZone": "請至少選擇一個區域",
        "selectEventType": "請至少選擇一種事件類型",
        "selectTarget": "請至少選擇一個通知目標",
        "invalidSchedule": "請修正排程的時間範圍。",
        "invalidCooldown": "請輸入 0 到 86400 秒之間的冷卻時間。"
      },
      "description": "即使警報已撤防，也傳送來自所選感測器的通知。",
      "saved": "感測器提醒已儲存。",
      "alertSent": "測試提醒已傳送。",
      "confirmDelete": "要刪除此感測器提醒規則嗎？",
      "sections": {
        "managed": "受管的感測器",
        "binary": "Home Assistant 二元感測器"
      },
      "sources": {
        "managed": "受管的感測器",
        "managedShort": "受管",
        "binary": "Home Assistant 二元感測器",
        "binaryShort": "HA 二元",
        "zone": "區域",
        "zoneShort": "區域"
      },
      "cooldowns": {
        "none": "無冷卻時間"
      },
      "alertOnly": {
        "label": "僅提醒模式",
        "badge": "僅提醒",
        "help": "將所選的受管感測器移到不會觸發的僅提醒區域。它們可以傳送感測器提醒通知，但不會從該區域觸發主要警報。",
        "zoneName": "僅提醒的感測器",
        "unassignWhenUnchecked": "取消勾選時，RUBISE 可以將所選的受管感測器從僅提醒區域中移除，並讓它們保持未分配。",
        "confirmTitle": "要將感測器移到僅提醒嗎？",
        "confirmMessage": "部分所選的感測器已指派到警報區域。將它們移到僅提醒，會將它們從這些區域中移除。",
        "confirmMove": "移到僅提醒",
        "secondaryHelp": "對於你想監控、但不想讓它們成為警報觸發來源的感測器，請使用此項目。"
      },
      "settings": {
        "description": "當新的感測器提醒規則沒有指定自己的目標、嚴重程度或冷卻時間時，會使用這些預設值。排程會自動使用 Home Assistant 的時間。它們不會影響主要警報。",
        "defaultGroupHelp": "當新的感測器提醒規則沒有選擇自己的通知目標時使用。",
        "defaultSeverity": "預設的嚴重程度",
        "defaultSeverityHelp": "由新的或未指定的感測器提醒規則使用。嚴重程度控制現有的通知引擎如何送達提醒。",
        "defaultCooldown": "預設的冷卻時間",
        "defaultCooldownHelp": "同一條規則和同一個感測器，必須等待多久才能再次通知。",
        "scheduleTimezoneHelp": "用於排程的感測器提醒時間窗口，包括 22:00 到 06:00 這類跨夜的範圍。",
        "fireEventsHelp": "當感測器提醒觸發時，也發出 rubise_home_alarm_sensor_alert 事件。這僅供 Home Assistant 自動化和記錄使用；它不會觸發警報。無論此項目是否開啟，連結到規則的警報反應都會執行。"
      },
      "sourceDescriptions": {
        "managed": "由警報系統管理的 RUBISE 感測器。最適合門、移動感測器、RF Bridge 感測器，以及其他已設定的警報感測器。",
        "zone": "監控指派給所選區域的每個受管感測器。之後新增到該區域的感測器會自動納入。",
        "binary": "來自 Home Assistant 的安全或在場感測器，例如煙霧、瓦斯、漏水、門、移動、振動或有人佔用感測器。"
      },
      "selection": {
        "managedHelp": "選擇要監控的一個或多個 RUBISE 受管感測器。",
        "zoneHelp": "選擇一個或多個區域。此規則會監控目前指派給這些區域的感測器。",
        "zonesHelp": "選擇一個或多個區域。此規則會監控目前指派給這些區域的感測器。",
        "binaryHelp": "選擇要監控的一個或多個 Home Assistant 二元感測器。",
        "missingSaved": "需要注意的已儲存感測器",
        "missingSavedHelp": "此已儲存的感測器已不在目前的候選項目錄中。取消勾選即可移除該引用。"
      },
      "scheduleDescriptions": {
        "always": "此規則可以隨時發出通知。",
        "scheduled": "此規則只在所選的時間窗口內發出通知。",
        "disabled": "此規則已儲存，但在重新啟用之前不會發出通知。"
      },
      "errors": {
        "invalid_source": "請選擇此規則要監控的內容。",
        "notification_target_required": "請選擇通知目標。",
        "unknown_notification_groups": "所選的其中一個通知群組已不存在。",
        "unknown_notification_devices": "所選的其中一個通知裝置已不存在。",
        "invalid_severity": "請選擇有效的嚴重程度。",
        "invalid_sensor_alert_severity": "請選擇有效的預設嚴重程度。",
        "invalid_schedule_mode": "請選擇有效的排程模式。",
        "invalid_schedule_window": "請修正排程的時間範圍。",
        "scheduled_windows_required": "請新增排程時間窗口，或選擇「一律啟動」。",
        "invalid_schedule_time": "請使用有效的 HH:MM 排程時間。",
        "invalid_schedule_day": "請選擇有效的排程日期。",
        "invalid_cooldown": "請輸入 0 到 86400 秒之間的冷卻時間。",
        "zones_required": "請至少選擇一個區域。",
        "sensors_required": "請至少選擇一個感測器。",
        "entities_required": "請至少選擇一個 Home Assistant 二元感測器。",
        "only_binary_sensor_supported": "此處只能使用 Home Assistant 的 binary_sensor 實體。",
        "unknown_managed_sensors": "所選的其中一個受管感測器已不存在。",
        "rule_not_found": "找不到此感測器提醒規則。",
        "duplicate_rule_id": "已存在使用此 ID 的感測器提醒規則。",
        "no_enabled_notification_targets": "目前沒有已啟用且就緒的所選通知目標。",
        "notification_delivery_failed": "無法將測試送達任何所選的通知目標。",
        "unknown_notification_users": "所選人員之一已不存在。"
      },
      "badges": {
        "info": "資訊",
        "warning": "警告",
        "critical": "嚴重",
        "emergency": "緊急"
      },
      "recent": {
        "clear": "清除最近的提醒",
        "clearConfirmTitle": "要清除最近的提醒嗎？",
        "clearConfirmBody": "要清除「最近的提醒」動態嗎？這只會清除感測器提醒的動態。它不會刪除警報歷程記錄或提醒規則。",
        "clearSuccess": "最近的提醒已清除。",
        "retentionTitle": "最近的提醒動態",
        "retentionDescription": "「最近的提醒」是感測器提醒觸發的輕量動態。它有助於確認最近是哪條規則觸發。",
        "retentionDays": "最近的提醒保留時間",
        "retentionDaysHelp": "感測器提醒動態項目的保留天數。允許範圍：1 到 365。",
        "maxEntries": "最近的提醒數量上限",
        "maxEntriesHelp": "要保留的感測器提醒動態項目數量上限。允許範圍：10 到 1000。",
        "notAlarmHistory": "此動態不是警報歷程記錄或稽核日誌。",
        "invalidSettings": "請輸入在允許範圍內的最近提醒保留值。",
        "timeToday": "今天 {{time}}",
        "timeYesterday": "昨天 {{time}}",
        "timeDate": "{{date}} {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "已啟用的規則",
          "user_disabled": "已由使用者停用",
          "needs_attention": "需要注意／手動修復",
          "temporarily_suspended": "暫時暫停"
        },
        "badges": {
          "needsAttention": "需要注意",
          "suspended": "已暫停"
        },
        "openDevices": "開啟裝置",
        "unknownDevice": "已移除或已停用的目標",
        "blockedBy": "因通知裝置相依性而被阻擋：{{devices}}",
        "descriptions": {
          "enabled": "這些規則預期會執行，且沒有因已移除裝置而造成的相依阻礙。",
          "user_disabled": "這些規則已由管理員停用，絕不會自動啟用。",
          "needs_attention": "還原已不再安全或不可行。啟用規則之前，請先檢查並儲存有效的替代目標。",
          "temporarily_suspended": "這些規則已開啟，但目前無法傳送任何內容。每條規則都會說明它在等待什麼。"
        },
        "noPhone": "不會通知任何人。請在「裝置」中開啟一支手機，或編輯規則並選擇要通知的人。"
      },
      "alertSentCount": "測試提醒已被{{count}}個目標接受。",
      "testPartial": "測試提醒已被{{accepted}}個目標接受；{{failed}}個目標失敗。",
      "testOutcomeUnknown": "通知請求在派送之後逾時，但可能仍已送達。",
      "testNotSent": "測試未傳送。此規則目前無法送出提醒。請檢查規則和感測器提醒是否已開啟。",
      "testWouldNotFireNow": "測試已傳送。由於此規則的排程或模式篩選，真正的提醒目前不會觸發。",
      "cameraChannels": "此提醒的偵測通道",
      "deviceRules": {
        "help": "由受管裝置（例如 ESPHome 警報面板）建立的規則。可在此處或在裝置上編輯。",
        "status": "狀態",
        "empty": "尚無裝置規則。會建立自己提醒規則的受管裝置，會列在這裡。"
      },
      "reactions": {
        "runs": "執行：{{reactions}}"
      }
    },
    "devices": {
      "title": "裝置",
      "mobileDevices": "行動裝置",
      "manualAddedDevices": "手動新增的裝置",
      "customEventTargets": "自訂事件目標",
      "alarmInputs": "警報輸入 - 二元感測器",
      "alarmInputsTab": "警報輸入",
      "actionTargets": {
        "title": "警報動作",
        "description": "連接燈、開關、按鈕、腳本、場景、警報器和其他可控制的實體，讓「配方」可以在警報狀態改變時作出反應。",
        "sections": {
          "connected": "已連接的動作裝置",
          "available": "可用的動作裝置",
          "manual": "手動動作裝置"
        },
        "actions": {
          "addAsActionDevice": "新增為動作裝置",
          "useInRecipes": "在配方中使用",
          "addManualActionDevice": "新增手動動作裝置"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge 二元感測器",
      "manualInput": "手動輸入",
      "registeredTargets": "已註冊的目標",
      "discoveredOutputEntities": "已探索到的輸出實體",
      "eventEntities": "事件實體",
      "managedDevices": "受管的裝置",
      "notes": {
        "mobileDevices": "Android 和 iPhone 目標是從 Home Assistant 的 mobile_app notify 服務探索而來。開啟「裝置」或「通知」都會重新整理此清單。可用狀態僅供參考。",
        "manualNotify": "新增未被自動探索到的 notify 服務。請使用 HA 中顯示的服務名稱，例如 notify.mobile_app_phone 或 mobile_app_phone。",
        "customEventTargets": "自訂事件目標可以在任何可選擇手機目標的地方選擇，但送達時會觸發 Home Assistant 事件，而不是推播通知。",
        "rfBridgeBinarySensors": "這些感測器由 RF Bridge 管理並自動追蹤。請使用「綁定為輸入」，為即時的狀態變更新增實體綁定。",
        "manualInput": "將任何 HA 實體新增為警報輸入 - 適用於未被自動探索到的實體、虛擬感測器或自訂整合。",
        "registeredTargets": "這些目標可用於「警報動作」和「排程」。請為未被自動探索到的實體新增自訂目標。",
        "discoveredOutputs": "自動探索到的燈、開關和其他可控制的實體。",
        "eventEntities": "事件實體會在按下按鈕、按門鈴等實際動作時觸發。其狀態永遠是時間戳；任何狀態變化都表示發生了事件。請在下方將它們新增為感測器來源，以將事件導入警報管道。"
      },
      "empty": {
        "noMobileDevices": "尚未探索到行動應用程式通知裝置。",
        "noManualDevices": "尚未新增手動通知裝置。",
        "noCustomEventTargets": "尚未新增自訂事件通知目標。",
        "noBinarySensors": "找不到相容的二元感測器。",
        "noRegisteredTargets": "尚無已註冊的目標。請在下方註冊實體，或新增自訂的。",
        "noOutputEntities": "找不到輸出實體。",
        "noEventEntities": "透過探索找不到事件實體。",
        "noConnectedEventSources": "尚未連接任何事件來源。請從下方的清單中新增一個。"
      },
      "actions": {
        "bindAsInput": "綁定為輸入",
        "scanning": "掃描中⋯",
        "refreshMobileDevices": "探索通知目標",
        "manualNotifyDevice": "手動 notify 裝置",
        "customEventTarget": "自訂事件目標",
        "addAlarmInput": "新增警報輸入",
        "customTarget": "自訂目標",
        "customEvent": "自訂事件",
        "registerAsTarget": "註冊為目標",
        "addAsSensorSource": "新增為感測器來源",
        "addCustomEventEntity": "新增自訂事件實體"
      },
      "labels": {
        "customEvent": "自訂事件",
        "registered": "已註冊",
        "sensorSourceActive": "感測器來源已啟動"
      },
      "intro": {
        "title": "連接裝置",
        "body": "將 Home Assistant 實體連接到 RUBISE Home Alarm。「裝置」可協助你探索並新增實體；長期的管理則在「感測器」、「配方」和「通知」中進行。"
      },
      "tabs": {
        "alarmSensors": "警報感測器",
        "alarmActions": "警報動作",
        "eventSources": "事件來源",
        "notificationDevices": "通知裝置",
        "lifecycle": "生命週期"
      },
      "alarmSensors": {
        "title": "警報感測器",
        "description": "連接 Home Assistant 二元感測器，例如門、窗、移動感測器、煙霧感測器和漏水感測器，讓它們可以觸發警報。",
        "recommendedDescription": "建議的外部 Home Assistant 二元感測器，通常是最適合新增為警報感測器的候選項。",
        "rubiseEntitiesDescription": "這些二元感測器由 RUBISE Home Alarm 建立，以便在 Home Assistant 中顯示。它們通常已透過其來源系統連接，不需要再次新增為警報感測器。",
        "sourceManagedDescription": "這些實體來自 RUBISE Home Alarm 已可透過「感測器」、「MQTT 管理器」或「RF Bridge」分頁管理的 MQTT 或 RF Bridge 來源。預設會在這裡隱藏，以避免重複綁定。",
        "otherDescription": "其他二元感測器可能仍然可用，但其裝置類別不屬於常見的警報感測器類型。新增之前請檢查實體狀態。",
        "manualDescription": "如果未被自動探索到，可將任何 Home Assistant binary_sensor 新增為警報輸入。請使用與 Home Assistant 中顯示的完全相同的實體 ID。",
        "sections": {
          "connected": "已連接的警報感測器",
          "recommended": "建議的 Home Assistant 感測器",
          "rubiseEntities": "RUBISE Home Alarm 實體",
          "sourceManaged": "由來源管理的二元感測器",
          "mqttBinary": "MQTT 二元感測器",
          "rfBridgeBinary": "RF Bridge 二元感測器",
          "other": "其他二元感測器",
          "manual": "手動警報感測器"
        },
        "empty": {
          "noConnected": "尚未連接任何 Home Assistant 警報感測器。",
          "noRecommended": "找不到建議的外部二元感測器。",
          "noOther": "找不到其他二元感測器。"
        },
        "actions": {
          "addAsAlarmSensor": "新增為警報感測器",
          "manageInSensors": "在「感測器」中管理",
          "viewInSensors": "在「感測器」中檢視",
          "alreadyRepresented": "已有對應項目",
          "addManualAlarmSensor": "新增手動警報感測器",
          "manageInMqttManager": "在 MQTT 管理器中管理",
          "manageInRfBridge": "在 RF Bridge 中管理"
        },
        "typesHelp": "這些類型是什麼意思？"
      },
      "eventSources": {
        "title": "事件來源",
        "description": "連接 Home Assistant 事件實體，例如按鈕、門鈴、遙控器或一次性動作，讓它們的事件可以轉換為警報感測器活動。",
        "help": "事件來源的行為不像一般的開／關感測器。它們在事件發生時觸發，然後回到等待下一個事件的狀態。",
        "sections": {
          "connected": "已連接的事件來源",
          "available": "可用的事件來源",
          "manual": "手動事件來源"
        },
        "actions": {
          "addEventSource": "新增事件來源",
          "manageNormalization": "管理正規化",
          "addManualEventSource": "新增手動事件來源"
        },
        "lastLabel": "最後",
        "typesLabel": "種類型"
      },
      "notificationDevices": {
        "title": "通知裝置",
        "description": "管理 Companion 應用程式、HTML5 瀏覽器推播、notify 實體、舊版服務和事件輸出目標。",
        "help": "從 Home Assistant 探索通知目標，然後在 RUBISE 中檢查並啟用它們。對於無法被探索到的整合，仍可使用手動服務和事件輸出。",
        "sections": {
          "mobile": "已探索到的通知目標",
          "manual": "手動的通知服務",
          "customEvents": "自訂事件通知目標"
        },
        "actions": {
          "configureInNotifications": "在「通知」中設定",
          "addManualNotifyService": "新增手動 notify 服務",
          "addCustomEventTarget": "新增自訂事件目標",
          "removeFromRubise": "從 RUBISE 移除",
          "restore": "還原",
          "deletePermanently": "永久刪除",
          "completeSetup": "完成設定",
          "manage": "管理",
          "editEventTarget": "編輯事件"
        },
        "lifecycle": {
          "removedTitle": "已移除的裝置",
          "removedDescription": "被排除的目標會保持儲存，讓探索無法重新新增它們。它們會被停用，並與每一條 RUBISE 路由脫離。",
          "empty": "沒有已移除的通知裝置。",
          "removedAt": "移除時間：{{time}}",
          "stableId": "穩定 ID：{{id}}",
          "notAvailable": "無法使用",
          "feedback": {
            "removed": "裝置已從 RUBISE 移除，並已脫離{{count}}個即時引用。安全的路由已儲存，以供還原使用。",
            "restored": "裝置已以停用狀態還原。已還原{{restored}}條安全的路由；仍有{{conflicts}}個衝突和{{manual}}個手動相依項目需要檢查。",
            "purged": "裝置設定已被永久刪除。送達歷程記錄仍可使用。依賴它而被暫停的規則，現在需要手動修復。",
            "restoredStillOff": "裝置已還原，但仍是關閉狀態，所以目前不會收到任何東西。準備好時再將它開啟。",
            "turnOn": "開啟"
          },
          "dialog": {
            "title": "要從 RUBISE 移除通知裝置嗎？",
            "detach": "目標會被停用，並與所有 RUBISE 通知路由脫離。",
            "discovery": "探索會記住這項排除，不會重新新增或啟用此目標。",
            "homeAssistant": "底層的 Home Assistant 實體、裝置、服務或 HTML5 瀏覽器註冊，不會被刪除。",
            "restore": "你之後可以還原它，但它會以停用且未設定路由的狀態返回。"
          },
          "purgeDialog": {
            "title": "要永久刪除這個已移除的裝置嗎？",
            "warning": "這會永久刪除 RUBISE 的裝置設定、已儲存的偏好設定，以及該裝置專屬的訊息範本覆寫。此操作無法還原。",
            "history": "現有的通知送達歷程記錄會被保留。",
            "homeAssistant": "底層的 Home Assistant 實體、裝置、服務或 HTML5 瀏覽器註冊，不會被刪除。",
            "suppression": "對於由 Home Assistant 探索到的目標，RUBISE 只會保留一個隱藏的抑制標記，讓探索無法重新建立該裝置。"
          },
          "preview": {
            "automatic": "相依安全的路由變更",
            "manual": "需要手動重新核准，或已被永久撤銷的狀態",
            "routeCount": "有{{count}}個安全的路由綁定，可以自動脫離或還原。",
            "sensorAlerts": "有{{count}}條感測器提醒規則，可能會依可用的已啟用目標而暫停或恢復。",
            "conflicts": "有{{count}}條路由無法自動還原，因為其擁有者已被編輯或刪除。",
            "conflicts_one": "有{{count}}條路由無法自動還原，因為其擁有者已被編輯或刪除。"
          },
          "restoreDialog": {
            "title": "要將此通知裝置還原到 RUBISE 嗎？",
            "manual": "受信任的免 PIN 權限、快速設防權限和已撤銷的執行階段動作，絕不會被自動還原。",
            "disabled": "裝置會以停用狀態返回。路由可以被還原，但在管理員啟用該裝置之前，送達不會恢復。"
          }
        },
        "html5": {
          "status": {
            "available": "可用",
            "entityMissing": "缺少實體",
            "disabled": "已停用",
            "unknown": "狀態未知",
            "pendingReload": "正在重新載入",
            "subscriptionExpired": "訂閱已過期",
            "registrationRemoved": "註冊已移除",
            "replacementAvailable": "有可用的替代項目",
            "temporarilyUnavailable": "暫時無法使用"
          },
          "actions": {
            "sendTest": "傳送測試",
            "repair": "修復",
            "recheck": "重新檢查",
            "addTarget": "新增目標",
            "useReplacement": "使用替代項目",
            "reload": "重新載入整合",
            "registrationReady": "我已註冊此瀏覽器"
          },
          "repair": {
            "stepsTitle": "還原步驟",
            "manualPath": "手動路徑：{{path}}。",
            "chooseReplacement": "選擇替代項目",
            "title": "修復瀏覽器推播目標",
            "endpoint": "新探索到的 HTML5 端點",
            "stepRegister": "允許通知，並再次註冊 HTML5 瀏覽器推播。",
            "stepOpen": "在應該接收通知的瀏覽器中開啟 Home Assistant。",
            "stepRecheck": "回到這裡並選擇「重新檢查」。如果出現新的端點，請取代下方已儲存的端點。",
            "preserveReferences": "取代只會變更 Home Assistant 端點。穩定的 RUBISE 目標 ID 和所有現有的引用都會被保留。"
          },
          "candidates": {
            "available": "可新增",
            "title": "新的瀏覽器註冊",
            "description": "這些 HTML5 端點在 Home Assistant 中可見，但尚未在 RUBISE 中設定。新增之前請先檢查瀏覽器名稱；RUBISE 絕不會依名稱猜測擁有者。"
          },
          "lastFailure": "上次傳送失敗：{{time}}",
          "feedback": {
            "rechecked": "執行階段狀態已重新檢查。",
            "reloaded": "HTML5 Push Notifications 已重新載入，執行階段狀態已重新檢查。",
            "reloadUnavailable": "無法自動重新載入。請開啟 {{path}}，重新載入它，然後再重新檢查。",
            "testAccepted": "Home Assistant 已接受測試要求。這並不能證明瀏覽器已顯示它。",
            "testConfirmed": "瀏覽器已確認收到測試通知。",
            "testUnconfirmed": "Home Assistant 的推播提供者已接受測試，但 RUBISE 在 3 秒內沒有收到瀏覽器的確認。請檢查瀏覽器和作業系統的通知權限、網站資料和 service worker，以及反向代理的 HTTPS 和 WebSocket 處理。",
            "registrationReady": "已記錄瀏覽器註冊。請重新載入 HTML5 Push Notifications，然後重新檢查新的端點。",
            "replaced": "取代已儲存。現有的群組、規則和範本，仍引用同一個 RUBISE 目標。"
          },
          "reason": {
            "available": "Home Assistant 目前提供此瀏覽器推播目標。",
            "entityMissing": "已儲存的 Home Assistant 通知實體目前沒有載入。",
            "registrationRemoved": "先前的瀏覽器註冊已不存在於 Home Assistant 中。",
            "disabled": "此通知實體在 Home Assistant 的實體註冊表中已被停用。",
            "unknown": "RUBISE 無法判斷此目標目前的執行階段健康狀態。",
            "pendingReload": "RUBISE 已要求 Home Assistant 重新載入 HTML5 Push Notifications，並正在等待協調完成。",
            "temporarilyUnavailable": "已儲存的目標暫時無法使用。其設定和引用會被保留。",
            "replacementAvailable": "有新的、尚未設定的瀏覽器註冊可用。在取代已儲存的端點之前，請先檢查它。",
            "subscriptionExpired": "瀏覽器訂閱將一次傳送拒絕為已過期。請再次註冊瀏覽器推播，然後以新的端點取代此目標。"
          },
          "manualPath": "設定 > 裝置與服務 > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "個人",
            "notification_only": "僅通知",
            "shared_alarm_interface": "警報面板"
          },
          "configured": "已設定",
          "notConfigured": "未設定",
          "summary": "{{profile}} · 安全動作：{{status}}",
          "configure": "在憑證管理中設定"
        },
        "setup": {
          "assignedUser": "指派的 RUBISE 使用者",
          "usageProfile": "裝置使用設定檔",
          "pinFallback": "允許 RUBISE PIN 備援",
          "testSeverity": "測試嚴重程度",
          "sendTest": "傳送測試",
          "browserPush": "瀏覽器推播",
          "unassigned": "未指派",
          "total": "目標總數",
          "delivery": "在此裝置上接收 RUBISE 提醒",
          "companionDevices": "Companion 應用程式裝置",
          "testTitle": "測試通知目標",
          "otherServices": "其他通知服務",
          "companionSecurity": "個人 Companion 安全",
          "secureApproval": "允許安全裝置核准",
          "title": "設定通知目標",
          "noBrowserPush": "尚未設定瀏覽器推播目標。",
          "deliveryHelp": "啟用時，RUBISE 會向此裝置傳送警報和系統訊息。關閉它會暫停提醒，但不會刪除其設定。",
          "securityHelp": "受保護動作的核准與安全相關，會透過憑證管理立即儲存，並進行管理員和設定鎖定的檢查。",
          "effectiveMode": "有效模式",
          "addTarget": "新增目標",
          "transport": "傳輸通道",
          "useDeviceDefault": "使用裝置預設值",
          "readiness": "設定就緒狀態",
          "overrideApplied": "已套用音量覆寫",
          "receipt": "回條狀態",
          "testConfirmed": "目標已確認收到測試通知。",
          "testAccepted": "Home Assistant 已接受該測試。請檢查目的地，以確認它是否已顯示。",
          "testKind": "測試類型",
          "testActionable": "動作按鈕",
          "testPlain": "一般通知",
          "testPlainHelp": "測試基本送達，不含動作按鈕。",
          "testActionableHelp": "傳送一個無害的「開啟 RUBISE」按鈕。它不會設防、撤防、確認或清除任何東西。",
          "testUnconfirmed": "Home Assistant 已完成傳送要求，但 RUBISE 沒有收到裝置的確認。請檢查 Companion 應用程式的通知註冊、權限和推播診斷。",
          "essentials": "基本資料",
          "appRegistration": "應用程式註冊",
          "appRegistrationHelp": "請選擇你正在設定的手機上所顯示的待處理 RUBISE App 註冊。",
          "selectAppRegistration": "選擇應用程式註冊",
          "appRegistrationRequired": "請為此通知目標選擇待處理的 RUBISE App 註冊。",
          "saveAndVerify": "儲存並驗證",
          "appTitle": "設定 RUBISE App",
          "savingAndVerifying": "正在儲存並驗證…",
          "advancedSecurity": "受保護動作的原則",
          "readinessNotChecked": "請儲存並驗證，以檢查此裝置。",
          "saveFailed": "無法儲存 Companion 應用程式的設定。",
          "verifiedReady": "設定已儲存，此裝置已就緒。",
          "advanced": "進階通知和安全設定",
          "verifiedAttention": "設定已儲存，但有一項或多項就緒檢查需要注意。",
          "userRequired": "請為「個人」或「共用」的警報介面設定檔，選擇一位指派的 RUBISE 使用者。",
          "deliveryReadinessHelp": "驗證會檢查送達情況，以及所選使用設定檔的需求。",
          "readinessHelp": "每一項檢查都必須通過，這個個人裝置才能安全地核准受保護的警報動作。",
          "savedVerificationFailed": "設定已儲存，但無法檢查就緒狀態。請檢查連線，然後再次嘗試驗證。",
          "partialSave": "Companion 安全設定已儲存，但通知設定沒有。已重新整理已儲存的安全狀態；請檢查錯誤，然後再次儲存。",
          "reviewStep": "檢查",
          "previous": "上一步",
          "next": "下一步",
          "identityStep": "身分",
          "alertsStep": "提醒與安全",
          "progressLabel": "裝置設定進度",
          "staleConflict": "你在編輯時，此設定已在別處變更。你的草稿已保留。再次儲存之前，請檢查這些欄位：{{fields}}"
        },
        "status": {
          "ready": "就緒",
          "setupRequired": "需要設定",
          "needsAttention": "需要注意"
        },
        "summary": {
          "user": "使用者：{{user}}",
          "profile": "設定檔：{{profile}}",
          "delivery": "送達：{{status}}",
          "secureActions": "安全動作：{{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "應用程式註冊",
          "description": "管理已連接到此 Home Assistant 實例的 RUBISE App 安裝。註冊權限與通知目標的送達是分開的。",
          "status": {
            "pending": "等待設定",
            "active": "啟動中",
            "signed_out": "已登出",
            "disabled": "已停用",
            "revoked": "已撤銷"
          },
          "select": "選擇{{name}}",
          "reportedName": "回報的裝置名稱：{{name}}",
          "platformVersion": "{{platform}} · 應用程式 {{version}}",
          "lastSeen": "上次上線：{{time}}",
          "stableId": "註冊 ID：{{id}}",
          "assignedUser": "指派的使用者：{{user}}",
          "linkedTarget": "通知目標：{{target}}",
          "notLinked": "未連結",
          "revokedAt": "撤銷時間：{{time}}",
          "manageTarget": "管理目標",
          "rename": "重新命名",
          "enable": "重新啟用",
          "disable": "停用",
          "revoke": "撤銷",
          "selected": "已選擇{{count}}個待處理的註冊",
          "revokeSelected": "撤銷所選項目",
          "empty": "尚無 RUBISE App 註冊連接過。",
          "revokedTitle": "進階 · 註冊歷程記錄",
          "revokedDescription": "已撤銷的記錄會從主要的裝置清單中隱藏，並在設定的保留期間之後自動清除。",
          "noRevoked": "沒有已撤銷的註冊。",
          "feedback": {
            "set_alias": "註冊名稱已儲存。",
            "disable": "已停用{{count}}個註冊。",
            "enable": "已重新啟用{{count}}個註冊。",
            "revoke": "已撤銷{{count}}個註冊，並從 RUBISE 取消連結。",
            "reject_takeover": "帳號變更要求已被拒絕。",
            "approve_takeover": "帳號變更已核准。裝置必須再次完成設定。",
            "deny_role_request": "角色要求已被拒絕。現有核准的角色維持不變。",
            "approve_targetless_panel": "警報面板已核准。通知送達仍未連結。",
            "disable_one": "已停用{{count}}個註冊。",
            "enable_one": "已重新啟用{{count}}個註冊。",
            "revoke_one": "已撤銷{{count}}個註冊，並從 RUBISE 取消連結。",
            "sos_button_on": "此手機的 SOS 按鈕已開啟。",
            "sos_button_off": "此手機的 SOS 按鈕已關閉。"
          },
          "manageFailed": "無法儲存應用程式註冊的變更。",
          "noTarget": "RUBISE 暫時還無法為此應用程式註冊建立設定目標。請讓應用程式保持連線，然後再次嘗試「完成設定」。",
          "renameTitle": "重新命名應用程式註冊",
          "selectTargetTitle": "選擇通知目標",
          "revokeTitle": "要撤銷{{count}}個應用程式註冊嗎？",
          "alias": "管理員別名",
          "aliasHelp": "此名稱只儲存在 RUBISE 中，應用程式重新連線時不會被覆寫。留空則使用回報的裝置名稱。",
          "selectTargetHelp": "請為{{name}}選擇 Home Assistant 通知目標。",
          "notificationTarget": "通知目標",
          "revokeWarning": "撤銷是最終的。所選註冊的 RUBISE 存取權、已註冊的金鑰、指派，以及待處理的安全核准，都會被移除。",
          "haRegistrationRemains": "RUBISE 也會從 Home Assistant 移除此手機的裝置和其感測器。Home Assistant Companion 裝置不受影響。",
          "confirmRevoke": "撤銷註冊",
          "ready": "就緒",
          "setupRequired": "需要設定",
          "offline": "離線",
          "needsAttention": "需要注意",
          "advancedDiagnostics": "進階診斷",
          "saveRetention": "儲存保留設定",
          "haCleanup": "清理 Home Assistant 應用程式裝置",
          "haCleanupHelp": "移除舊的或被取代的 RUBISE 應用程式登入，在 Home Assistant 中留下的裝置和感測器。Home Assistant Companion 裝置絕不會被動到。",
          "haCleanupConfirm": "要從 Home Assistant 移除{count}個過期的 RUBISE 應用程式裝置嗎？{names}",
          "haCleanupNone": "Home Assistant 中沒有過期的 RUBISE 應用程式裝置。",
          "haCleanupDone": "已從 Home Assistant 移除{count}個過期的 RUBISE 應用程式裝置。",
          "signedOut": "已登出",
          "revocationReason": "原因：{{reason}}",
          "rejectTakeover": "拒絕要求",
          "historyPage": "第{{page}}／{{pages}}頁",
          "notificationReady": "RUBISE 提醒已就緒",
          "registrationHistory": "註冊歷程記錄",
          "notificationPaused": "RUBISE 提醒已暫停",
          "approveTakeover": "核准帳號變更",
          "rejectTakeoverTitle": "要拒絕此帳號變更嗎？",
          "lastTrustedActivity": "上次受信任的活動：{{time}}",
          "approveTakeoverTitle": "要核准此帳號變更嗎？",
          "revokedRetention": "已撤銷記錄的保留時間（天）",
          "inactiveExpiry": "閒置註冊的到期時間（天）",
          "rejectTakeoverWarning": "提出要求的帳號不會獲得任何權限。目前的註冊和指派維持不變。",
          "retentionConfirm": "有{{count}}個註冊已經超過{{days}}天沒有活動，將會被立即撤銷。要套用這個較短的到期時間嗎？",
          "retentionHelp": "待處理、啟動中和已登出的裝置，在閒置 1–365 天之後會被撤銷。已停用的裝置不受影響。已撤銷的詳細資料會保留 7–365 天。",
          "approveTakeoverWarning": "先前的指派和每一把運作中的裝置金鑰都會被移除。新的 Home Assistant 帳號必須先完成設定，才會獲得任何 RUBISE 權限。",
          "orphanedTransport": "被取代的 Home Assistant 行動應用程式傳輸通道，無法自動刪除。它沒有任何 RUBISE 權限；請在維護期間移除舊的 Home Assistant 裝置項目。",
          "takeoverPending": "此裝置已於{{time}}驗證，有來自不同 Home Assistant 使用者的重新連線。沒有轉移任何權限。請檢查該帳號；如果此變更在預期之內，請撤銷此註冊。",
          "denyRoleRequest": "拒絕角色要求",
          "effectiveRole": "核准的角色：{{role}}",
          "approveWithoutNotifications": "核准但不啟用通知",
          "roleRequestPending": "要求的角色：{{role}}。在裝置設定中解決此要求之前，警報控制會暫停。",
          "denyRoleConfirm": "要拒絕「{{role}}」的要求嗎？目前核准的角色和裝置註冊會被保留。",
          "disabled": "已停用",
          "manageRegistration": "管理註冊",
          "sosButton": {
            "title": "SOS 按鈕",
            "confirm": "此手機會顯示 SOS 按鈕。長按會發出緊急求助。不需要 PIN。",
            "limit": "此版本僅限個人手機。",
            "hiddenUntilOn": "在開啟 SOS 之前，按鈕會保持隱藏。"
          },
          "notifyNameConflict": "此 RUBISE 註冊與同一支手機上的另一個應用程式（通常是 Home Assistant Companion），共用 Home Assistant 的 notify 名稱 {{service}}。使用它的自動化可能會送到錯誤的應用程式。如果已不再安裝 RUBISE 應用程式，請撤銷此註冊；或開啟 RUBISE 應用程式，讓它以自己的名稱註冊。",
          "replacedTargetOff": "此手機已接手{{name}}的通知，而它仍未收到任何提醒。",
          "bringBackReplaced": "帶回{{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "裝置已啟動",
            "help": "如果此裝置已從 RUBISE 移除，請還原它。"
          },
          "target_available": {
            "label": "Home Assistant 可以連到該應用程式",
            "help": "請開啟應用程式，並檢查其 Home Assistant 通知註冊和權限。"
          },
          "user_assigned": {
            "label": "已指派 RUBISE 使用者",
            "help": "請選擇擁有或使用此裝置的人。"
          },
          "personal_profile": {
            "label": "已選擇個人設定檔",
            "help": "安全裝置核准需要使用個人設定檔。"
          },
          "target_enabled": {
            "label": "RUBISE 提醒已啟用",
            "help": "請在此裝置上開啟「接收 RUBISE 提醒」，然後再次儲存。"
          },
          "secure_action_enabled": {
            "label": "已啟用安全裝置核准",
            "help": "請啟用安全裝置核准，以便進行受保護的警報動作。"
          },
          "capability_supported": {
            "label": "支援已驗證的動作",
            "help": "請更新或重新註冊 RUBISE 應用程式，讓 Home Assistant 回報已驗證動作的支援。"
          },
          "restore_reconciled": {
            "label": "還原後的安全狀態已協調",
            "help": "還原備份之後，請檢查並儲存裝置的指派。"
          },
          "user_access": {
            "label": "被指派的使用者目前有存取權",
            "help": "請檢查使用者的存取排程和權限。"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "門／柵門",
          "description": "回報門、柵門或類似的接點感測器是開啟還是關閉。通常在變為開啟時觸發警報。"
        },
        "window": {
          "label": "窗",
          "description": "回報窗戶接點感測器是開啟還是關閉。通常在變為開啟時觸發警報。"
        },
        "opening": {
          "label": "開口",
          "description": "回報門、窗、艙口或類似的開口是開啟還是關閉。"
        },
        "motion": {
          "label": "移動",
          "description": "回報移動。通常在移動變為啟動時觸發警報。"
        },
        "occupancy": {
          "label": "有人佔用",
          "description": "回報在場或有人佔用。通常在在場變為啟動時觸發警報。"
        },
        "vibration": {
          "label": "振動",
          "description": "回報被保護物件上的搖晃、防拆、撞擊或移動。"
        },
        "smoke": {
          "label": "煙霧",
          "description": "回報煙霧偵測。通常用於安全提醒和緊急通知。"
        },
        "moisture": {
          "label": "濕氣／漏水",
          "description": "回報水或濕氣偵測。通常用於安全提醒或自動化反應。"
        },
        "gas": {
          "label": "瓦斯",
          "description": "回報有害瓦斯的偵測。通常用於安全提醒和緊急通知。"
        },
        "carbonMonoxide": {
          "label": "一氧化碳",
          "description": "回報一氧化碳偵測。通常用於安全提醒和緊急通知。"
        },
        "tamper": {
          "label": "防拆",
          "description": "回報感測器或裝置可能被打開、移動或被破壞。"
        },
        "battery": {
          "label": "電池",
          "description": "回報電量不足的狀況。通常對維護通知有用，不適合作為入侵警報的觸發來源。"
        },
        "unknown": {
          "label": "未知",
          "description": "此實體沒有提供可辨識的裝置類別。你仍然可以手動新增它，但請確認哪個狀態應視為啟動。"
        }
      },
      "actionDomains": {
        "light": {
          "label": "燈",
          "description": "可以開啟／關閉，並可能支援亮度、顏色或效果。"
        },
        "switch": {
          "label": "開關",
          "description": "簡單的開／關裝置，例如警報器繼電器、插座或電源開關。"
        },
        "button": {
          "label": "按鈕",
          "description": "短暫的動作，例如重新啟動、脈衝、測試或觸發。按鈕不會保持開啟或關閉。"
        },
        "script": {
          "label": "腳本",
          "description": "執行 Home Assistant 腳本。適用於複雜的警報反應。"
        },
        "scene": {
          "label": "場景",
          "description": "啟用已儲存的 Home Assistant 場景。"
        },
        "siren": {
          "label": "警報器",
          "description": "控制警報器實體（如果有的話）。適用於由警報觸發的反應。"
        },
        "select": {
          "label": "選擇",
          "description": "具有可選選項的進階可控制實體。僅在你了解該裝置的行為時才使用。"
        },
        "number": {
          "label": "數字",
          "description": "具有數值的進階可控制實體。僅在你了解該裝置的行為時才使用。"
        }
      },
      "badges": {
        "connected": "已連接",
        "available": "可用",
        "unavailable": "無法使用",
        "unknown": "未知",
        "rubiseEntity": "RUBISE 實體",
        "sourceManaged": "由來源管理",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "整合式 RF Bridge",
        "externalRfBridge": "外部 RF Bridge",
        "autoDiscovered": "自動"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge 二元感測器"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "由整合式 RF Bridge 提供的二元感測器。只有在啟用 RF Bridge 二元感測器的對外提供時，才會顯示這些感測器。"
      },
      "sourceManaged": {
        "title": "由來源管理的二元感測器",
        "description": "這些實體由 RUBISE Home Alarm 的來源（例如 MQTT 或 RF Bridge）產生或管理。預設會在這裡隱藏，以避免重複綁定。",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "外部 RF Bridge",
          "haEntity": "HA 實體",
          "rubiseInternal": "RUBISE",
          "unknown": "未知"
        },
        "actions": {
          "manageMqtt": "在 MQTT 管理器中管理",
          "manageRfBridge": "在 RF Bridge 中管理",
          "manageSensors": "在「感測器」中管理",
          "internalSource": "內部來源",
          "unknownSource": "未知的來源"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "要從 RUBISE 永久刪除這個已移除的實體嗎？",
        "homeAssistantUnchanged": "底層的 Home Assistant 實體或裝置不會被刪除。",
        "purgedFeedback": "已移除的實體已從 RUBISE 儲存空間中永久刪除。如果它仍存在於 Home Assistant 中，可能會再次被探索到。",
        "excludeWarning": "要從 RUBISE 移除此實體嗎？它在 RUBISE 中的即時連結會被脫離，而它會保留在「已移除的裝置」中，以供還原。",
        "purgeWarning": "這會刪除已儲存的排除項目，且無法復原。如果該實體仍存在於 Home Assistant 中，探索可能會再次將它作為新的候選項提供。",
        "excludedFeedback": "實體已從 RUBISE 移除。已脫離{{count}}個即時連結。",
        "restoredFeedback": "實體已還原到探索中。在它可以觸發警報路由之前，請檢查並重新啟用它。"
      },
      "lifecycle": {
        "sosUse": "使用此感測器的 SOS 觸發來源：{{count}}。感測器被移除期間，它們無法啟動 SOS；清除感測器會一併刪除它們。",
        "recoveryUnavailable": "此項目的已儲存設定遺失，因此無法還原。請選擇「{{purge}}」，然後在「{{suppressed}}」下選擇「{{forget}}」，再重新新增。",
        "views": {
          "active": "啟動中",
          "suppressed": "已抑制",
          "needs_attention": "需要注意",
          "excluded": "已排除"
        },
        "types": {
          "action_target": "警報動作",
          "notification_target": "通知目標",
          "alarm_sensor": "警報感測器",
          "event_source": "事件來源",
          "credential_reader": "憑證讀卡機"
        },
        "actions": {
          "enable": "啟用",
          "disable": "停用",
          "restore": "還原",
          "purge": "清除",
          "forget": "忘記",
          "exclude": "排除"
        },
        "selectResource": "選擇{{name}}",
        "selected": "已選擇{{count}}個",
        "viewsLabel": "生命週期檢視",
        "title": "生命週期中心",
        "previewTitle": "檢查生命週期變更",
        "empty": "沒有資源符合此生命週期檢視。",
        "confirm": {
          "enable": "恢復執行階段的使用。未變更的相依項目，只有在每個必要的資源都是啟動中且已啟用時，才會恢復。",
          "disable": "執行階段的使用會暫停，但已儲存的相依項目仍保持附加。",
          "forget": "抑制的墓碑記錄會被永久刪除。探索可能會再次提供此資源。",
          "restore": "資源會以停用狀態還原。依賴它的規則會保持暫停，直到你按下「啟用」。未變更的安全關係現在就會還原；安全權限仍需要手動核准。",
          "purge": "設定和還原資料會被永久移除。會留下最小的墓碑記錄，使探索無法重新建立該資源。",
          "exclude": "此資源會被停用、與即時使用脫離，並從探索中抑制。安全的關係會被保留，以供經過衝突檢查的還原使用。"
        },
        "previewDescription": "檢查{{count}}個資源的{{action}}。整批操作要嘛全部成功，要嘛不儲存任何變更。",
        "description": "在同一處管理一般的 RUBISE 資源。ESPHome 管理器和 RF Bridge 的資源仍留在各自的面板中。",
        "providers": {
          "manual": "手動",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion 應用程式",
          "mobile_app": "行動應用程式",
          "ha_entity": "Home Assistant 實體",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant 標籤",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "攝影機"
        },
        "availability": {
          "unknown": "狀態未知",
          "runtime": "執行階段",
          "available": "可用",
          "unavailable": "無法使用"
        }
      },
      "dialogs": {
        "activeStates": "啟動狀態（以逗號分隔）",
        "activeStatesHelp": "預設：on",
        "addAlarmInput": "新增警報輸入",
        "addCustomEvent": "新增自訂事件",
        "addCustomTarget": "新增自訂目標",
        "addEvent": "新增事件",
        "addSensorSource": "新增為感測器來源",
        "addTarget": "新增目標",
        "bind": "綁定",
        "bindHeading": "綁定 — {{name}}",
        "createNewSensor": "建立新感測器",
        "customEventIntro": "自訂事件會出現在「配方」的動作建構器中，並透過 Home Assistant 事件匯流排觸發。當你想觸發自己的自動化，而不是直接控制裝置時，請使用它們。",
        "customEventNameHelp": "顯示在「配方」動作選擇器中的易讀標籤",
        "customEventTypeHelp": "要觸發的 Home Assistant 事件類型字串",
        "customEventTypes": "自訂類型（以逗號分隔，選填）",
        "customTargetEntityHelp": "裝置完整的 Home Assistant 實體 ID",
        "customTargetNameHelp": "預設為實體的易記名稱或實體 ID",
        "displayNameHelp": "預設為服務名稱的易讀版本",
        "displayNameOptional": "顯示名稱（選填）",
        "displayNamePickerHelp": "顯示在通知目標選擇器中",
        "enableTargetNow": "現在就啟用為通知目標",
        "entityFound": "已找到：{{name}} — 狀態：{{state}}",
        "entityFoundName": "已找到：{{name}}",
        "entityId": "實體 ID",
        "entityIdHelp": "要用作警報輸入觸發來源的完整 Home Assistant 實體 ID",
        "entityLabel": "實體",
        "entityNotFound": "在 Home Assistant 中找不到 — 仍會被儲存。",
        "eventType": "事件類型",
        "eventTypeHelp": "此目標收到通知時要觸發的 Home Assistant 事件類型",
        "eventTypesFilter": "事件類型篩選（選填 — 若未選擇任何項目，所有事件都會觸發）",
        "label": "標籤",
        "linkExistingSensor": "連結到現有的感測器",
        "missingEventType": "缺少事件類型",
        "notifyEntityHelp": "選擇或輸入 Home Assistant notify 實體。瀏覽器推播目標在可用時，會使用 HTML5 回呼。",
        "notifyService": "Notify 服務",
        "notifyServiceHelp": "請使用 Home Assistant notify 服務名稱。notify. 前綴是選填的。",
        "outputModes": {
          "notificationMirror": "鏡像每則相符的通知",
          "routedTarget": "路由目標"
        },
        "payloadPresets": {
          "compact": "精簡",
          "custom_fields": "自訂欄位",
          "custom_payload": "自訂酬載",
          "full_safe": "完整安全",
          "standard": "標準"
        },
        "payloadProfiles": {
          "basicMessage": "基本訊息",
          "customData": "自訂資料",
          "mobileApp": "行動應用程式相容",
          "titleMessage": "標題 + 訊息"
        },
        "selectSensor": "選擇感測器",
        "sensorIdExtHelp": "對於綁定實體的感測器，必須以 _ext 結尾",
        "sensorIdPatternHelp": "必須符合 [a-z0-9_]+；建議以 _ext 結尾",
        "staticEventData": "靜態事件資料 JSON",
        "staticEventDataHelp": "選填的物件，會合併到所觸發的 Home Assistant 事件中。範例：{\"route\":\"security\"}",
        "targetExists": "此目標已存在。儲存會更新其名稱和啟用狀態。",
        "targetSensor": "目標感測器"
      },
      "errors": {
        "eventTypeFormat": "事件類型只能包含字母、數字和底線",
        "alreadyRegistered": "此目標已註冊",
        "bindingFailed": "感測器綁定失敗",
        "entityIdRequired": "必須填寫實體 ID",
        "eventTypeRequired": "必須填寫事件類型",
        "lifecycleFailed": "通知裝置的生命週期變更失敗",
        "notifyEntityRequired": "必須填寫 Notify 實體",
        "notifyServiceRequired": "必須填寫 Notify 服務",
        "selectExistingSensor": "請選擇現有的感測器",
        "sensorIdExists": "感測器 ID 已存在",
        "sensorIdFormat": "感測器 ID 必須符合 [a-z0-9_]+",
        "sensorIdRequired": "必須填寫感測器 ID",
        "sensorNameRequired": "必須填寫感測器名稱",
        "sensorNotFound": "找不到感測器"
      }
    },
    "recipes": {
      "title": "配方",
      "alarmReactions": "警報反應",
      "inputAdapters": "輸入轉接器",
      "vacationSchedules": "度假排程",
      "addAlarmAction": "新增警報動作",
      "editAlarmAction": "編輯警報動作",
      "addSchedule": "新增排程",
      "editSchedule": "編輯排程",
      "noAlarmActions": "尚未設定警報動作。",
      "noSchedules": "尚未設定排程。",
      "noActions": "沒有動作",
      "test": "測試",
      "testing": "測試中⋯",
      "fired": "已觸發！",
      "vacation": {
        "title": "度假排程",
        "haTime": "HA 時間",
        "schedulerStatus": "排程器",
        "schedulerActive": "啟動中",
        "schedulerDisabled": "已停用",
        "registeredSchedules": "個已註冊的排程",
        "invalidSchedulesWarning": "有{{count}}個無效的排程未被註冊。",
        "addSchedule": "新增度假排程",
        "editSchedule": "編輯排程",
        "empty": {
          "title": "尚無度假排程。",
          "description": "建立一個簡單的排程，在你外出時開啟燈或開關。"
        },
        "name": "排程名稱",
        "enabled": "已啟用",
        "manualOn": "手動開啟",
        "manualOnHelp": "此排程的手動度假模式。它不會停用排程的執行。",
        "days": "日期",
        "everyDay": "每天",
        "startTime": "開始時間",
        "endTime": "結束時間",
        "startAction": "開始動作",
        "endActionHelp": "只有在排程有明確的結束動作時，結束動作才會執行。",
        "test": "測試",
        "nextRun": "下次",
        "nextRunNone": "沒有下次執行",
        "lastRun": "上次",
        "neverRun": "從未執行",
        "lastResult": "上次結果",
        "errors": {
          "scheduleFailed": "排程失敗。"
        },
        "validation": {
          "nameRequired": "必須填寫排程名稱",
          "daysRequired": "請至少選擇一天",
          "invalidTime": "請輸入有效的時間",
          "actionRequired": "請選擇動作目標和服務"
        },
        "requireVacationMode": "需要度假模式",
        "requireVacationModeHelp": "啟用時，此排程只在警報為度假設防時執行。",
        "status": {
          "disabled": "已停用",
          "invalid": "無效",
          "no_action": "沒有動作",
          "scheduled": "已排程",
          "completed": "已完成"
        },
        "scope": "範圍",
        "manualSimulation": {
          "label": "手動度假模擬",
          "description": "立即開啟此排程，以進行手動的有人在家模擬或測試。排程的開始和結束時間仍照常運作。",
          "badge": "手動模擬",
          "help": "將此度假排程當作目前正在啟動來執行。適用於有人在家模擬或測試。排程的開始和結束時間仍照常運作。",
          "on": "手動模擬已開啟",
          "off": "手動模擬已關閉"
        },
        "onlyVacationMode": {
          "label": "僅在度假模式下執行",
          "description": "啟用時，此排程只在警報為度假設防時執行。如果你希望即使度假模式未啟動，同一個有人在家的例行流程也能執行，請將此項關閉。",
          "badge": "僅限度假模式"
        },
        "startActions": "開始動作",
        "endActions": "結束動作",
        "actionsHelp": "開始動作會在開始時間執行。結束動作只在設定了結束時間時才會執行。",
        "endActionsHelp": "結束動作會在結束時間執行。留空則可讓 RUBISE 在可能時，自行衍生出安全的反向動作。",
        "enabledHelp": "允許此度假排程在其排程時間執行。",
        "enabledBadge": "已啟用",
        "disabledBadge": "已停用",
        "controls": "控制",
        "scheduleControls": "排程控制",
        "scopeAndControl": "範圍與控制",
        "browserTime": "瀏覽器時間",
        "timezoneMismatch": "時區不同 — 排程時間以 Home Assistant 的時間來解讀。"
      },
      "manualOn": "手動開啟",
      "fields": {
        "label": "標籤",
        "triggerWhenAlarmStateIs": "當警報狀態為以下時觸發：",
        "offTime": "關閉時間",
        "activeDays": "啟動的日期",
        "onlyVacationMode": "僅在度假模式下啟動",
        "manualOverrideActive": "手動覆寫已啟動",
        "manualOverrideHelp": "強制開啟的動作立即觸發，不論警報狀態為何。適用於測試。",
        "onTimeActions": "開啟時間的動作（關閉時間會自動將 turn_on 反轉為 turn_off）：",
        "triggerWhenSensorAlertFires": "當感測器提醒觸發時："
      },
      "description": "配方會在警報狀態改變，或到達排程時，執行簡單的動作。它們可以控制燈、開關、場景、腳本，或發出相容性事件。配方不會取代 Home Assistant 自動化；它們提供常見的、以警報為主的捷徑。",
      "tabs": {
        "alarmReactions": "警報反應",
        "actionSchedules": "動作排程",
        "vacationSchedules": "度假排程",
        "alarmScheduler": "警報排程器",
        "smartArmTriggers": "智慧設防觸發",
        "tags": "標籤"
      },
      "help": {
        "alarmReactions": "當警報進入所選狀態（例如已觸發、離家設防或已撤防），或當連結的感測器提醒規則觸發時，執行動作。",
        "actionSchedules": "在固定時間執行動作。你可以選擇性地將排程限制在某一種警報模式。",
        "vacationSchedules": "在你外出或度假模式啟動期間，執行類似有人在家的動作。",
        "alarmScheduler": "在固定時間自動設防。排程撤防是選用的，請謹慎使用。",
        "smartArmTriggers": "讓所選的感測器透過一般的警報管道要求設防。智慧設防只能設防；它絕不會撤防。"
      },
      "actions": {
        "title": "動作",
        "add": "新增動作",
        "addReaction": "新增反應",
        "deviceAction": "裝置動作",
        "deviceActionHelp": "控制 RUBISE 可以直接處理的已知 Home Assistant 實體，例如燈、開關、場景、腳本或輔助工具。",
        "customEvent": "自訂事件",
        "customEventHelp": "自訂事件會觸發 Home Assistant 事件，以相容於不由 RUBISE 直接控制的自動化或整合。",
        "editorHelp": "可用時請選擇已註冊的目標。只有在目標未列出時，才使用手動輸入的實體 ID。",
        "eventType": "事件類型",
        "eventData": "事件資料 JSON",
        "eventDataHelp": "請使用有效的 JSON。如果不需要資料，請使用 {}。",
        "customEvents": "自訂事件",
        "noTargets": "尚無已註冊的目標。請開啟「裝置」並註冊目標，或手動輸入實體 ID。",
        "entityId": "實體 ID",
        "state": "狀態",
        "entityNotFound": "在 Home Assistant 中找不到實體",
        "selectAction": "選擇動作⋯",
        "service": "服務，例如 turn_on",
        "types": {
          "device": "裝置動作",
          "homeAssistantService": "Home Assistant 服務",
          "sceneScript": "場景或腳本",
          "customEvent": "自訂事件"
        },
        "helpers": {
          "device": "控制 RUBISE 可以直接處理的已知 Home Assistant 實體，例如燈、開關、場景、腳本或輔助工具。",
          "homeAssistantService": "呼叫 Home Assistant 服務，例如 light.turn_on、switch.turn_off 或 script.turn_on。",
          "sceneScript": "啟用場景或執行腳本。",
          "customEvent": "觸發 Home Assistant 事件，以相容於其他自動化或整合。",
          "eventData": "事件資料必須是有效的 JSON。如果不需要資料，請使用 {}。",
          "serviceData": "選填的 Home Assistant 服務資料，格式為 JSON。如果不需要資料，請使用 {}。"
        },
        "editor": {
          "type": "動作類型",
          "chooseRegisteredTarget": "選擇已註冊的目標",
          "manualEntityHelp": "僅在目標未列出時使用。",
          "noTargets": "找不到已註冊的目標。請手動輸入 Home Assistant 實體 ID。",
          "serviceName": "服務名稱",
          "serviceData": "服務資料 JSON",
          "addSuccessAction": "新增成功後的動作",
          "addReactionAction": "新增反應動作",
          "addScheduledAction": "新增排程動作",
          "addStartAction": "新增開始動作",
          "addEndAction": "新增結束動作",
          "target": "目標",
          "manualEntityId": "手動輸入實體 ID",
          "remove": "移除動作"
        },
        "validation": {
          "invalidJson": "事件資料必須是有效的 JSON。如果不需要資料，請使用 {}。"
        },
        "compatibilityAcknowledge": "我了解此相容性動作可能會操作所選的 Home Assistant 實體。",
        "compatibilityWarning": "進階的手動服務呼叫會繞過已註冊的動作編輯器。RUBISE 仍會在執行時驗證其網域、服務、實體和資料。",
        "devicesGroup": "裝置",
        "eventOptionPrefix": "[事件] {{name}}"
      },
      "dialogs": {
        "addReaction": "新增警報反應",
        "editReaction": "編輯警報反應",
        "reactionSubtitle": "當所選的警報狀態發生，或連結的感測器提醒觸發時，傳送 Home Assistant 動作。",
        "triggerHelp": "選擇哪些警報狀態會執行此反應。例如：「已觸發」會在警報觸發時開燈。",
        "actionScheduleSubtitle": "在固定時間執行動作。你可以選擇性地將排程限制在某一種警報模式。",
        "vacationSubtitle": "在你外出或度假模式啟動期間，執行類似有人在家的動作。",
        "alarmScheduleSubtitle": "透過現有的警報管道，要求設防或選用的撤防。",
        "overnightHelp": "支援跨夜的範圍。例如，22:00 到 06:00 從所選的日期開始，並持續到隔天早晨。",
        "sensorAlertTriggerHelp": "選擇在感測器提醒規則觸發時執行此反應的規則，即使沒有手機收到提醒也一樣。可以使用警報狀態、感測器提醒規則，或兩者並用。",
        "noSensorAlertRules": "尚無感測器提醒規則。請在「感測器提醒」分頁新增一條。"
      },
      "validation": {
        "nameRequired": "必須填寫名稱",
        "daysRequired": "請至少選擇一天",
        "invalidTime": "請輸入有效的時間",
        "invalidJson": "事件資料必須是有效的 JSON。如果不需要資料，請使用 {}。",
        "triggerRequired": "請至少選擇一個警報狀態或感測器提醒規則"
      },
      "modeFilters": {
        "always": "一律",
        "disarmed": "僅在已撤防時",
        "armedHome": "僅在在家設防時",
        "armedAway": "僅在離家設防時",
        "armedNight": "僅在夜間設防時",
        "armedVacation": "僅在度假設防時",
        "armedCustomBypass": "僅在自訂略過設防時"
      },
      "actionSchedules": {
        "add": "新增動作排程",
        "edit": "編輯動作排程",
        "modeFilter": "警報模式限制",
        "empty": {
          "title": "尚無動作排程。",
          "description": "新增排程，以便在固定時間執行簡單的 Home Assistant 動作。"
        },
        "startActions": "開始動作",
        "endActions": "結束動作",
        "regenerateEndActions": "重新產生結束動作",
        "regenerateConfirm": "要用從開始動作衍生出的安全反向動作，取代目前的結束動作嗎？",
        "endActionsHelp": "結束動作會在結束時間，依顯示的順序執行。它們與開始階段分開儲存。"
      },
      "scheduler": {
        "add": "新增警報排程",
        "edit": "編輯警報排程",
        "alarmAction": "警報動作",
        "time": "時間",
        "timezone": "時區",
        "allowDisarm": "允許此排程解除警報",
        "allowDisarmHelp": "排程撤防可能會降低安全性。請只為受信任的例行流程啟用。",
        "disarmWarning": "排程撤防可能會降低安全性。請只用於受信任的例行流程。",
        "disarmBadge": "排程撤防",
        "successActions": "成功後的動作",
        "successActionsHelp": "選用的動作，只在排程的警報動作成功之後才執行。",
        "empty": {
          "title": "尚無警報排程。",
          "description": "新增排程，以自動設防。"
        },
        "actions": {
          "armHome": "在家設防",
          "armAway": "離家設防",
          "armNight": "夜間設防",
          "armVacation": "度假設防",
          "armCustomBypass": "自訂略過設防",
          "disarm": "撤防"
        },
        "pinPolicies": {
          "backend": "使用警報設定",
          "always": "一律要求 PIN",
          "never": "免 PIN，僅在後端允許時"
        },
        "validation": {
          "disarmRequiresConfirmation": "在儲存撤防排程之前，請先啟用排程撤防的確認。"
        },
        "approved": "已核准",
        "approvalRequired": "需要核准",
        "reviewApprove": "檢查並核准",
        "approvalConfirm": "要核准這個確切的排程嗎？之後對其動作、時間、重複或成功後動作的變更，會撤銷核准。時間會自動跟隨 Home Assistant。",
        "scopedApprovalHelp": "儲存變更會撤銷先前的任何核准。管理員必須檢查並核准這個確切的動作、時間、重複和成功後動作的定義，才能啟用它。排程時間會自動跟隨 Home Assistant。"
      },
      "reactions": {
        "add": "新增反應",
        "edit": "編輯反應",
        "sensorAlertBadge": "感測器提醒：{{name}}",
        "ruleRemoved": "規則已移除"
      },
      "schedules": {
        "addActionSchedule": "新增動作排程",
        "addVacationSchedule": "新增度假排程"
      },
      "smartArm": {
        "add": "新增智慧設防觸發",
        "enableFeature": "啟用智慧設防觸發",
        "globalStatus": "智慧設防",
        "enabled": "已啟用",
        "disabled": "已停用",
        "invalid": "無效",
        "rulesConfigured": "條規則已設定",
        "conditions": "條件",
        "cooldown": "冷卻時間{{seconds}}秒",
        "oncePerWindow": "每個排程窗口一次",
        "delay": "待處理的延遲",
        "lastResult": "上次結果",
        "lastOk": "準備好設防",
        "test": "測試",
        "testWouldRun": "測試將會要求設防",
        "testWouldNotRun": "測試不會執行",
        "sourceUnknown": "未知的來源",
        "safetyNote": "智慧設防觸發只會透過現有的警報管道要求設防。它們無法撤防、繞過 PIN 規則，或直接改變警報狀態。",
        "armOnlyWarning": "智慧設防只能設防。請使用警報排程器進行依時鐘的撤防，並讓撤防在那裡保持選用。",
        "empty": {
          "title": "尚無智慧設防觸發。",
          "description": "新增觸發，讓受信任的感測器在滿足適當的條件時要求設防。"
        },
        "pending": {
          "title": "智慧設防待處理",
          "runsAt": "執行時間",
          "cancel": "取消待處理的設防"
        },
        "dialog": {
          "add": "新增智慧設防觸發",
          "edit": "編輯智慧設防觸發",
          "subtitle": "選擇感測器、觸發、設防動作、排程和保護措施。此功能只會要求設防。"
        },
        "templates": {
          "title": "起始範本",
          "leave_house": {
            "title": "離開家",
            "description": "使用最後的出口、柵門或外面的門，來要求離家設防。"
          },
          "bedtime": {
            "title": "就寢時間",
            "description": "在晚上使用走廊或臥室的感測器，來要求夜間設防。"
          },
          "manual_sensor": {
            "title": "自訂感測器",
            "description": "從簡單的、以感測器為基礎的設防要求開始。"
          },
          "area_protection": {
            "title": "區域保護",
            "description": "使用區域感測器，在待處理的延遲之後，要求設防所選的模式。"
          }
        },
        "sections": {
          "source": "來源",
          "trigger": "觸發",
          "action": "設防要求",
          "schedule": "排程",
          "conditions": "保護措施"
        },
        "fields": {
          "name": "觸發名稱",
          "enabledHelp": "已停用的智慧設防觸發會保持儲存，但不會要求設防。",
          "manualEntity": "手動輸入 Home Assistant 實體 ID",
          "durationSeconds": "持續秒數",
          "windowSeconds": "關閉窗口秒數",
          "delaySeconds": "待處理的延遲秒數",
          "pinPolicy": "PIN 原則",
          "allowCancel": "允許在待處理的延遲期間取消",
          "allowCancelHelp": "如果感測器在延遲期間恢復原狀，待處理的設防會被取消。這不適用於「變為啟動」和「開啟」，因為按鈕和動作感測器會自行恢復。",
          "from": "從",
          "to": "到",
          "timezone": "時區",
          "blockTriggered": "警報已觸發時封鎖",
          "blockTriggeredHelp": "避免在警報啟動期間開始新的設防要求。",
          "blockPending": "警報待處理時封鎖",
          "blockPendingHelp": "避免在進入或離開延遲之上，堆疊智慧設防要求。",
          "blockSos": "在 SOS／脅迫期間封鎖",
          "blockSosHelp": "緊急事件會阻止自動的設防要求。",
          "cooldownSeconds": "冷卻秒數",
          "disarmBlockSeconds": "撤防後等待（秒）",
          "disarmBlockHelp": "剛撤防後感測器無法設防，因此回家時不會再次設防。設為 0 可關閉。",
          "oncePerWindow": "每個排程窗口一次",
          "oncePerWindowHelp": "防止同一個觸發在一個排程窗口內重複設防。"
        },
        "sources": {
          "choose": "選擇感測器來源",
          "managed": "受管的感測器",
          "rfBridge": "RF Bridge 感測器",
          "binarySensors": "Home Assistant 二元感測器",
          "sensor": "受管的感測器",
          "rf_bridge_sensor": "RF Bridge 感測器",
          "ha_binary_sensor": "Home Assistant 二元感測器",
          "service": "服務來源"
        },
        "sourceHelp": "請使用代表刻意的在場或離開行為的受信任感測器。智慧設防的來源不應是經常閃爍或意外觸發的感測器。",
        "triggers": {
          "becomesActive": "變為啟動",
          "becomesInactive": "變為未啟動",
          "opens": "開啟",
          "closes": "關閉",
          "activeFor": "啟動持續",
          "inactiveFor": "未啟動持續",
          "opensThenCloses": "先開啟再關閉"
        },
        "triggerHelp": "選擇應該要求設防的感測器轉換。持續時間的觸發，會在評估條件之前先等待。",
        "pinPolicies": {
          "useAlarmSettings": "使用警報設定",
          "neverRequirePin": "免 PIN，僅在後端允許時",
          "requireConfirmation": "需要確認"
        },
        "schedule": {
          "always": "一律啟動",
          "scheduled": "已排程",
          "disabled": "已停用"
        },
        "scheduleHelp": {
          "always": "此觸發可以隨時要求設防。",
          "scheduled": "此觸發只在所選的時間窗口內要求設防。支援跨夜的範圍。",
          "disabled": "此觸發已儲存，但在重新啟用之前不會要求設防。"
        },
        "validation": {
          "sourceRequired": "請選擇來源感測器，或輸入 Home Assistant 二元感測器實體。"
        },
        "blockReasons": {
          "none": "沒有封鎖原因",
          "disabled": "已停用",
          "global_disabled": "智慧設防已停用",
          "validation_failed": "驗證失敗",
          "schedule_disabled": "排程已停用",
          "outside_schedule": "在排程之外",
          "alarm_state_not_allowed": "警報狀態不允許",
          "alarm_triggered": "警報已觸發",
          "alarm_pending": "警報待處理",
          "sos_active": "SOS／脅迫進行中",
          "pending_exists": "另一個智慧設防要求待處理中",
          "cooldown_active": "冷卻時間進行中",
          "already_ran_this_window": "在此排程窗口內已執行過",
          "clear_zone_active": "有必須正常的區域處於啟動狀態",
          "clear_sensor_active": "有必須正常的感測器處於啟動狀態",
          "required_entity_inactive": "有必要的實體處於未啟動狀態",
          "required_entity_active": "有必須未啟動的實體處於啟動狀態",
          "no_motion_window": "無移動條件未滿足",
          "presence_home": "在場條件顯示有人在家",
          "presence_away": "在場條件顯示所有人都外出",
          "requires_confirmation": "需要確認",
          "pending_expired": "延遲在 Home Assistant 停止執行期間結束",
          "confirmation_not_sent": "沒有可要求確認的手機",
          "dependency_suspended": "已暫停：使用的感測器已被停用或移除",
          "no_matching_rule": "沒有相符的規則",
          "source_inactive": "來源未啟動",
          "rule_not_found": "找不到規則",
          "disarm_not_supported": "智慧設防無法撤防",
          "invalid_alarm_action": "設防動作無效",
          "source_required": "必須有來源",
          "invalid_schedule": "排程無效",
          "days_required": "請至少選擇一天",
          "allowed": "已允許",
          "feature_disabled": "智慧設防已停用",
          "rule_disabled": "規則已停用",
          "schedule_inactive": "在排程之外",
          "pending_rule_exists": "另一個智慧設防要求待處理中",
          "already_fired_this_window": "在此排程窗口內已執行過",
          "zone_not_clear": "有必須正常的區域處於啟動狀態",
          "sensor_not_clear": "有必須正常的感測器處於啟動狀態",
          "entity_condition_failed": "實體條件未滿足",
          "motion_recently_detected": "最近的移動條件未滿足",
          "manual_disarm_block": "手動撤防後被封鎖",
          "unknown_source": "未知的來源",
          "trigger_not_matched": "觸發條件不相符",
          "waiting_for_close": "等待關閉事件",
          "location_profile_disabled": "手機離開設定檔已停用",
          "location_safety_ack_required": "需要安全確認",
          "location_entity_required": "必須有在場實體",
          "location_invalid_entity": "在場實體無效",
          "location_state_unsafe": "在場狀態未知或無法使用",
          "location_not_home_before_departure": "實體在離開之前不在家",
          "location_not_away": "實體並未離開家",
          "location_not_everyone_away": "並非所有選擇的人都已外出",
          "location_stale": "在場更新太舊",
          "location_condition_failed": "有「不要設防」的條件處於啟動狀態",
          "location_episode_active": "已有一個離開事件待處理",
          "location_episode_completed": "此離開事件已經執行過",
          "location_alarm_not_disarmed": "警報並非已撤防",
          "household_home": "有人在家",
          "household_unavailable": "家庭成員的在場狀態無法使用",
          "household_unknown": "有家庭成員的位置未知",
          "user_absent": "此人被標記為缺席"
        }
      },
      "locationAware": {
        "title": "手機離開設防",
        "description": "選擇性地在所選的 Home Assistant 在場實體離開「家」時設防。這僅使用 Home Assistant 的「家」區域。",
        "globalEnabled": "啟用手機離開設防",
        "add": "新增手機設防設定檔",
        "minutes": "分鐘寬限時間",
        "episode": "離開事件",
        "resetEpisode": "重設離開事件",
        "testWouldArm": "測試將會要求設防",
        "testWouldNotArm": "測試不會設防",
        "testArmAccepted": "測試設防已被接受",
        "testArmFailed": "測試設防失敗",
        "safetyNote": "手機離開設防是選用的，而且很保守。它絕不會撤防，只有在開啟該選項後才會儲存 GPS 位置，並且在要求設防之前，會檢查警報仍是已撤防。",
        "armOnlyWarning": "此功能只能設防。它絕不會解除警報，也絕不會繞過一般的警報管道。",
        "policyHelp": "「特定的人」只監看一位所選的人。「任何所選的人」監看第一個離開「家」的所選實體。「所有所選的人」會等到所有所選的實體都外出。",
        "noPresenceEntities": "找不到 person 或 device_tracker 實體。請先建立 Home Assistant 的人員或裝置追蹤器。",
        "safetyAckText": "啟用之前請仔細檢查。未知或無法使用的位置狀態會採取失敗即封鎖（fail closed）；而重新啟動之後已經外出的手機，在它們回到「家」並再次離開之前，不會設防。",
        "empty": {
          "title": "尚無手機離開設定檔。",
          "description": "新增設定檔，以便在所選的手機或人員離開「家」之後要求設防。"
        },
        "dialog": {
          "add": "新增手機離開設防",
          "edit": "編輯手機離開設防",
          "subtitle": "使用 Home Assistant 的 person 或 device_tracker 實體，在離開之後要求設防。位置的值不會由 RUBISE 儲存。"
        },
        "sections": {
          "departure": "離開觸發",
          "armRequest": "設防要求",
          "conditions": "在以下情況不要設防",
          "notificationRouting": "通知路由"
        },
        "fields": {
          "name": "設定檔名稱",
          "enabledHelp": "已停用的設定檔會保持儲存，但不會要求設防。",
          "triggerPolicy": "觸發原則",
          "entities": "在場實體",
          "primaryEntity": "特定的人",
          "graceMinutes": "寬限時間分鐘數",
          "recentUpdateHours": "最近更新的時間窗口小時數",
          "requireRecentUpdate": "需要最近的在場更新",
          "requireRecentUpdateHelp": "如果所選的在場實體最近沒有更新，就阻止設防。",
          "requireConfirmedLocation": "設防前等待已確認的位置",
          "requireConfirmedLocationHelp": "關閉時，倒數結束後 RUBISE 就會設防，即使這支手機無法傳送新的位置也一樣。回家的回報仍會取消設防。",
          "manualDisarmSuppression": "手動撤防後抑制",
          "manualDisarmSuppressionHelp": "此設定檔設防之後，在離開實體回到「家」並再次離開之前，不會再次設防。",
          "safetyAcknowledged": "我了解當所選的手機離開「家」時，這可能會讓警報設防。",
          "graceRadiusEnabled": "顯示診斷地圖邊界",
          "graceRadiusDistance": "地圖顯示邊界",
          "graceRadiusUnit": "單位",
          "graceRadiusHelp": "僅為視覺輔助。仍由 Home Assistant 的狀態決定在家或外出；此邊界絕不會授權設防。",
          "behavior": "離開寬限時間之後",
          "targetArmMode": "目標設防模式",
          "quickArmDevice": "快速設防通知裝置",
          "chooseNotificationDevice": "選擇通知裝置",
          "quickArmDeviceHelp": "離開提示只會傳送到這個已設定的通知裝置。",
          "quickArmAuthentication": "快速設防驗證",
          "assignedUser": "指派的 RUBISE 使用者",
          "chooseUser": "選擇使用者",
          "assignedUserHelp": "免 PIN 的快速設防需要此項，這樣才能不靠猜測就檢查權限。",
          "blockedResultRoute": "設防要求被封鎖時通知",
          "primaryNotificationTarget": "主要通知目標",
          "notificationGroups": "通知群組"
        },
        "policies": {
          "specificPerson": "特定的人離開",
          "anySelected": "任何一位所選的人離開",
          "everyoneSelected": "所有所選的人都已外出"
        },
        "conditions": {
          "help": "這些選用的保護措施與離開觸發是分開的。如果無法評估某個條件，設定檔就不會設防。",
          "add": "新增條件",
          "entity": "實體 ID",
          "operator": "運算子",
          "value": "值",
          "operators": {
            "stateEquals": "狀態等於",
            "stateNotEquals": "狀態不等於",
            "stateIn": "狀態為其中之一",
            "numericAbove": "數值狀態大於",
            "numericBelow": "數值狀態小於",
            "isUnknown": "為未知",
            "isUnavailable": "為無法使用"
          }
        },
        "validation": {
          "entityRequired": "請至少選擇一位人員或裝置追蹤器。",
          "primaryRequired": "請選擇要監看的特定人員。",
          "safetyAckRequired": "啟用此設定檔之前，請先確認安全說明。",
          "quickArmDeviceRequired": "請選擇應該接收快速設防提示的通知裝置。",
          "quickArmUserRequired": "請為免 PIN 的快速設防選擇 RUBISE 使用者。",
          "quickArmNoPinAckRequired": "儲存之前，請先確認免 PIN 快速設防的警告。",
          "notificationTargetRequired": "請為此離開設定檔至少選擇一個通知裝置或群組。"
        },
        "setupAndTest": "設定與測試",
        "setupPrimary": "設定手機離開設防",
        "onboardingAction": "新增設定檔",
        "viewSetupSteps": "檢視設定步驟",
        "status": {
          "noProfiles": "關閉 - 沒有設定檔",
          "paused": "已暫停",
          "monitoring": "正在監控{count}個設定檔"
        },
        "master": {
          "title": "手機離開自動化",
          "description": "關閉時，所有手機離開設定檔都會暫停。手動警報控制和已儲存的設定檔設定不變。"
        },
        "readiness": {
          "ready": "就緒",
          "paused": "已暫停",
          "needs_home_zone": "需要注意",
          "needs_presence_entity": "需要注意",
          "entity_unavailable": "需要注意",
          "presence_stale": "需要注意",
          "coordinates_unavailable": "地圖標記無法使用",
          "invalid_profile": "需要注意",
          "condition_error": "已封鎖",
          "blocked": "已封鎖",
          "waiting_for_departure": "等待離開",
          "grace_active": "寬限時間",
          "already_armed": "已略過",
          "suppressed": "已抑制",
          "needs_notification_target": "需要通知目標"
        },
        "readinessDescriptions": {
          "ready": "此設定檔具備安全的離開事件所需的資訊。",
          "feature_disabled": "手機離開自動化或智慧設防已暫停。",
          "location_profile_disabled": "此設定檔已儲存，但已停用。",
          "needs_home_zone": "Home Assistant 的「家」區域位置或半徑無法使用。",
          "needs_presence_entity": "請選擇有效的 person 或 device_tracker 實體。",
          "entity_unavailable": "所選的在場實體未知或無法使用。",
          "presence_stale": "所選的手機或人員沒有提供最近的更新。",
          "coordinates_unavailable": "此追蹤器只共用區域狀態。離開設防仍可能有效，但無法顯示標記。",
          "invalid_profile": "此設定檔有缺少或無效的設定。",
          "condition_error": "無法評估「不要設防」的條件。",
          "location_condition_failed": "有「不要設防」的條件處於啟動狀態。",
          "already_armed": "警報並非已撤防，因此不會提出自動設防要求。",
          "waiting_for_departure": "此設定檔正在等待真正的「在家」到「外出」轉換。",
          "already_away_no_episode": "所選的實體已經外出。請回到家，然後再次離開，以開始新的離開事件。",
          "grace_active": "偵測到離開，寬限時間正在進行。",
          "suppressed": "手動撤防的保護，正在抑制針對此次離開的另一個自動設防要求。",
          "allowed": "目前的檢查已通過。",
          "location_not_away": "所選的實體並未離開「家」。",
          "location_not_everyone_away": "並非所有選擇的人都已外出。",
          "location_stale": "在場資料太舊。",
          "location_alarm_not_disarmed": "警報並非已撤防。",
          "paused_alarm_not_disarmed": "由於警報並非已撤防，位置重新整理已暫停。警報撤防後，檢查會恢復。",
          "location_grace_radius_unavailable": "地圖邊界預覽需要所選追蹤器的即時座標。",
          "location_within_grace_radius": "所選的追蹤器在視覺上位於「家」區域加上診斷地圖邊界之內。",
          "quick_arm_device_required": "請選擇應該接收快速設防提示的通知裝置。",
          "quick_arm_user_required": "請選擇此免 PIN 快速設防設定檔所授權的 RUBISE 使用者。",
          "quick_arm_no_pin_ack_required": "啟用此設定檔之前，請先確認免 PIN 快速設防的警告。",
          "quick_arm_prompt_failed": "RUBISE 無法傳送快速設防提示。",
          "monitor_only": "此設定檔會記錄離開的結果，但不會設防，也不會傳送動作提示。",
          "stale_departure_episode": "此快速設防動作已不符合目前的離開事件。",
          "notification_target_required": "啟用此設定檔之前，請至少選擇一個通知裝置或群組。",
          "notification_target_unavailable": "所設定的離開通知目標沒有已啟用的裝置。",
          "diagnostic_map_margin_only": "顯示邊界僅為視覺用途。仍以 Home Assistant 的在家／外出狀態為準。",
          "stale_home_verification_disabled": "此設定檔已停用「在家但過期」的驗證。",
          "fresh_home": "所選的手機或人員在家，且其更新仍然是新的。",
          "stale_home": "所選的手機或人員仍在家，但最近沒有更新。",
          "no_companion_refresh_target": "此設定檔沒有設定相容的 Companion 應用程式通知裝置。",
          "multiple_companion_refresh_targets": "找到多個相容的 Companion 應用程式目標。請選擇一個通知目標。",
          "stale_home_no_refresh_target": "「在家」的更新已過期，但 RUBISE 沒有相容的 Companion 應用程式裝置可供索取最新的更新。",
          "location_refresh_pending": "已有一個位置重新整理要求正在等待回應。",
          "location_refresh_cooldown": "最近已要求過位置重新整理。RUBISE 正在等待後再次詢問。",
          "location_refresh_no_timely_response": "Home Assistant 已接受重新整理指令，但在及時回應的時間窗口內，沒有觀察到追蹤器更新。",
          "location_refresh_command_received_no_tracker_yet": "手機似乎已收到重新整理指令，但 Home Assistant 尚未收到新的追蹤器更新。",
          "location_refresh_phone_ack_no_tracker_update": "手機似乎已收到重新整理指令，但在較晚的回應時間窗口到期之前，Home Assistant 沒有收到新的追蹤器更新。",
          "location_refresh_no_phone_ack": "RUBISE 無法確認手機已收到位置重新整理指令，也沒有觀察到新的追蹤器更新。",
          "location_refresh_no_response": "在較晚的回應時間窗口到期之前，沒有觀察到新的 Home Assistant 位置更新。",
          "location_refresh_no_response_final": "在較晚的回應時間窗口到期之前，沒有觀察到追蹤器更新。",
          "location_refresh_request_failed": "Home Assistant 拒絕了 Companion 的位置重新整理要求。",
          "tracker_updated_after_refresh": "Home Assistant 在重新整理要求之後，更新了此追蹤器。",
          "tracker_updated_still_home": "追蹤器在重新整理要求之後已更新，仍然在家。",
          "tracker_updated_away": "追蹤器在重新整理要求之後已更新，目前外出。設防仍需要一次正常的「在家」到「外出」狀態變化。",
          "tracker_updated_unavailable": "追蹤器在重新整理要求之後已更新，但狀態未知或無法使用。",
          "home_update_not_stale": "所選的「在家」更新還不夠舊，不需要要求「在家但過期」的驗證。",
          "not_home": "所選的手機或人員目前不在家。",
          "companion_location_refresh_unavailable": "Companion 的位置重新整理轉接器無法使用。",
          "last_update_trigger_push_notification": "Companion 應用程式回報了推播通知的位置更新觸發。",
          "last_update_trigger_observed": "在重新整理要求之後，Companion 應用程式的上次更新觸發感測器發生了變化。",
          "user_absent": "此人被標記為缺席時暫停。缺席結束時會自行恢復。"
        },
        "map": {
          "title": "「家」區域預覽",
          "currentHomeZone": "目前的「家」區域",
          "radius": "半徑：{radius} 公尺",
          "homeZoneNeedsAttention": "「家」區域需要注意。在 Home Assistant 有有效的「家」位置和半徑之前，RUBISE 無法安全地使用手機離開設防。",
          "liveLocationNote": "即時位置只會顯示在這個設定預覽中，RUBISE 不會儲存。",
          "coordinatesUnavailable": "座標無法使用。此追蹤器目前只提供區域狀態。",
          "coordinatesUnavailableShort": "地圖標記無法使用：此追蹤器只提供區域狀態。",
          "lastUpdated": "上次更新",
          "updatedSeconds": "{seconds} 秒前更新",
          "accuracy": "精確度 +/- {meters} 公尺",
          "diagnosticOnly": "地圖僅供診斷；自動化仍以 Home Assistant 的實體狀態為準。",
          "markerAvailable": "地圖預覽可用",
          "noSelectedTrackers": "尚未選擇追蹤器。"
        },
        "test": {
          "safeReadiness": "執行安全就緒測試",
          "simulateDeparture": "模擬離開",
          "noAlarmActionPerformed": "沒有執行任何警報動作。",
          "wouldRequest": "測試將會要求設防",
          "wouldNotRequest": "測試不會設防",
          "simulationComplete": "模擬完成",
          "simulationWouldArm": "RUBISE 會要求{action}"
        },
        "setup": {
          "title": "設定手機離開設防",
          "subtitle": "RUBISE 使用 Home Assistant 的「家」區域和在場實體。它不使用外部的地圖提供者，也絕不會自動撤防。",
          "homeBoundary": "1. 你的「家」邊界",
          "homeBoundaryIntro": "RUBISE 不會建立自己的地圖邊界。它使用 Home Assistant 的「家」區域中心點和半徑，然後監看所設定的人員或手機，是否從「在家」變為「外出」。",
          "openZoneSettings": "開啟 Home Assistant 區域設定",
          "zoneSteps": {
            "openSettings": "開啟 Home Assistant 的「設定」。",
            "openZones": "開啟「區域、標籤與地區」。",
            "selectHome": "選擇「家」區域。",
            "adjust": "如有需要，編輯地圖位置、GPS 座標或半徑。",
            "save": "儲存，然後回到 RUBISE 並重新整理此檢查清單。"
          },
          "phoneTracking": "2. 設定手機位置追蹤",
          "phoneTrackingIntro": "為了可靠地偵測離開，Home Assistant 必須從手機接收背景位置更新。",
          "iphoneTitle": "iPhone／iPad",
          "iphoneInstall": "安裝並登入 Home Assistant Companion 應用程式。",
          "iphoneAlways": "在 iOS 設定中，允許位置存取：永遠。",
          "iphonePrecise": "保持啟用精確位置。",
          "androidTitle": "Android",
          "androidInstall": "安裝並登入 Home Assistant Companion 應用程式。",
          "androidAlways": "一律允許位置存取，並保持位置服務啟用。",
          "androidBackground": "在 Companion 應用程式中啟用背景位置和區域式追蹤。",
          "confirmTracker": "確認手機有出現在 Home Assistant 中。",
          "mapPrivacy": "離開設防可以使用在家／外出的區域狀態。只有即時設定地圖的標記需要精確座標。",
          "personSetup": "3. 建立或檢查 Home Assistant 人員",
          "personIntro": "當一位家庭成員有多個追蹤器時，建議使用 Home Assistant 人員。若要直接採用手機的離開行為，你也可以選擇特定的 device_tracker。",
          "openPeopleSettings": "開啟 Home Assistant 人員設定",
          "personCaution": "提醒：如果某位人員包含固定的追蹤器，例如 Wi-Fi 或路由器在場偵測，Home Assistant 可能會讓該人員保持「在家」的時間，比手機的 GPS 追蹤器更久。",
          "createProfile": "4. 選擇 RUBISE 何時要求設防",
          "createProfileIntro": "選擇符合你家庭作息的觸發方式。",
          "specificExample": "所選的人員離開「家」，寬限時間完成，然後 RUBISE 要求離家設防。其他家庭成員不會阻止這一點，除非被新增為「不要設防」的條件。",
          "anyExample": "第一位離開「家」的所選人員或手機，就可以啟動此設定檔。",
          "everyoneExample": "RUBISE 會等到所有所選的人都已外出，才開始寬限時間。",
          "anyWarning": "任何一位所選的人都可以在其他人還在家時設防。請謹慎使用。",
          "safetyBehavior": "5. 手機離開之後會發生什麼",
          "lifecycle": "手機在家 -> 手機離開 Home Assistant 的「家」區域 -> 寬限時間開始 -> RUBISE 檢查安全條件 -> RUBISE 一次性地要求正常設防。",
          "graceExplanation": "寬限時間：設防前先等待，這樣短暫離開區域，或很快就回到家，就不會讓警報設防。選用的「在家但過期」驗證，可以向相容的 Companion 應用程式手機索取一次新的更新，但只有真正的「在家」到「外出」狀態變化，才能啟動設防。",
          "alreadyArmedProtection": "已設防保護：只有在警報為已撤防時，RUBISE 才會要求自動設防。",
          "manualDisarmProtection": "手動撤防保護：在自動離開設防之後，手動撤防會阻止再次嘗試，直到該人員回到家並再次離開。",
          "safeTest": "6. 在啟用真正的設防之前先測試",
          "realWorldTest": "受控的真實環境測試",
          "realSteps": {
            "enableAfterSafe": "請在安全測試通過之後，才啟用此功能。",
            "shortGrace": "設定一個簡短的臨時寬限時間，例如 1 分鐘。",
            "disarmed": "確保警報已撤防，且你可以正常撤防。",
            "leave": "帶著所選的手機離開「家」區域。",
            "confirm": "在「家」區域外等待，直到寬限時間完成，並確認 RUBISE 要求了所選的設防模式。",
            "disarm": "返回，或使用經授權的手動憑證撤防。",
            "noSecondArm": "確認在手機保持外出期間，沒有發生第二次自動設防要求。"
          },
          "realCaution": "當有人可能會被警報設防嚇到時，請不要執行真實的離開測試。",
          "troubleshooting": "7. 常見問題",
          "reliabilityRefresh": "選用的「在家但過期」驗證，可以在相容的 Companion 應用程式手機看似卡在「在家」時，向它索取一次新的更新。重新整理的回應本身絕不會設防。",
          "androidPrecise": "保持啟用精確位置。",
          "androidSingleAccurate": "啟用「單次精確位置」感測器，並避免過於嚴格的精確度要求。",
          "androidNotifications": "允許通知，讓靜默的位置重新整理指令可以送達應用程式。",
          "androidBattery": "停用 Home Assistant 應用程式的電池最佳化，或將其設為不受限制。",
          "androidBackgroundData": "允許 Home Assistant 應用程式在背景使用行動數據。",
          "androidChecklist": "Android 檢查清單",
          "iosChecklist": "iPhone／iPad 檢查清單",
          "iosBackgroundRefresh": "在可用的地方，保持啟用背景 App 重新整理。",
          "iosNotifications": "允許來自 Home Assistant 應用程式的通知。",
          "remoteAccess": "確認不連接 Wi-Fi 時，遠端存取 Home Assistant 可以正常運作。",
          "remoteAccessWarning": "如果更新在 Wi-Fi 上有效，但不在 Wi-Fi 時無效，請檢查 Companion 應用程式的外部 URL、Home Assistant Cloud 或遠端存取、行動數據的權限，以及 TLS/SSL 的連線。",
          "refreshTroubleshooting": "為什麼重新整理可能無效",
          "refreshTroubleshootingIntro": "RUBISE 可以要求 Companion 應用程式請求位置更新。手機、作業系統、網路和應用程式權限，仍可能拒絕、延遲或略過該更新。只有在 Home Assistant 收到新的追蹤器狀態之後，RUBISE 才會採取動作。",
          "refreshTarget": "重新整理指令的目標",
          "refreshTargetUnavailable": "目前沒有為此設定檔解析出相容的 Companion 應用程式 notify 目標。",
          "refreshWatchedEntities": "所監看的追蹤器回應",
          "refreshWatchedUnavailable": "尚未解析出支援重新整理的追蹤器。",
          "directServiceIntro": "若要驗證 Home Assistant Companion 本身是否有回應，請從 Home Assistant「開發者工具」->「服務」執行下列內容：",
          "directServiceAfter": "執行之後，請檢查裝置追蹤器是否更新、Companion 的上次更新觸發是否變為「推播通知」，以及手機不連接 Wi-Fi 時是否能連到 Home Assistant。",
          "directServiceNeedsProfile": "建立或選擇一個設定檔，以便為其行動目標產生確切的 Home Assistant 服務呼叫。"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "手機一直沒有離開「家」",
            "body": "請檢查背景位置權限、Companion 應用程式的位置追蹤、Android 的區域式追蹤、iPhone 的「永遠」和精確位置、所選的實體，以及手機外出時 Home Assistant 是否有收到更新。"
          },
          "markerMissing": {
            "title": "手機標記沒有出現在地圖上",
            "body": "追蹤器可能只傳送區域名稱，而不是精確座標。離開設防仍可使用在家／外出狀態。"
          },
          "personStaysHome": {
            "title": "手機離開後，人員仍然在家",
            "body": "該人員可能使用固定的追蹤器，例如 Wi-Fi、藍牙或路由器在場偵測。若要採用手機專屬的離開行為，請直接選擇手機的 device_tracker。"
          },
          "needsAttention": {
            "title": "設定檔顯示「需要注意」",
            "body": "請開啟設定檔的狀態詳細資料。RUBISE 應該會顯示確切的問題，例如缺少實體、實體無法使用、更新過期、缺少「家」區域、條件無效，或警報狀態不符合資格。"
          },
          "didNotArm": {
            "title": "它沒有設防",
            "body": "請檢查以下事項：RUBISE 啟動之後確實發生過「在家」到「外出」的轉換、寬限時間已完成、警報為已撤防、沒有「不要設防」的條件符合、位置資料是新的，以及所選的模式通過了一般的設防檢查。"
          }
        },
        "liveMap": {
          "action": "即時位置測試",
          "actionShort": "即時測試",
          "openForProfile": "開啟此設定檔的即時位置測試",
          "title": "即時「家」區域測試",
          "description": "驗證手機離開設防所使用的 Home Assistant「家」區域和即時裝置位置。",
          "safetyNote": "這只是即時的診斷檢視。它絕不會改變警報狀態，而且 RUBISE 不會儲存位置歷程記錄。",
          "trackedOnly": "僅限追蹤中的裝置",
          "allLocationDevices": "所有具備位置功能的 HA 裝置",
          "deviceScope": "位置裝置範圍",
          "homeZone": "「家」區域",
          "devices": "裝置和追蹤狀態",
          "available": "可用",
          "unavailable": "無法使用",
          "needsAttention": "需要注意",
          "radius": "半徑",
          "sourceHomeAssistant": "來源：Home Assistant",
          "centerConfigured": "已設定中心點",
          "coordinatesHidden": "座標在 RUBISE 診斷中是隱藏的。",
          "homeZoneNeedsAttention": "Home Assistant 尚未提供可用的「家」區域位置和半徑。",
          "liveDiagnosticOnly": "僅限即時診斷",
          "diagnosticOnly": "僅為視覺診斷。對於離開設防，仍以 Home Assistant 的實體狀態為準。",
          "coordinatesAvailable": "座標可用",
          "coordinatesUnavailable": "座標無法使用",
          "mapPreviewLimited": "地圖預覽受限",
          "nativeRendererUnavailable": "原生地圖轉譯器無法使用",
          "fallbackDiagram": "「家」區域位置示意圖",
          "retryRenderer": "重試地圖轉譯器",
          "copySafeDiagnostics": "複製安全診斷資訊",
          "copied": "已複製",
          "refreshState": "重新整理即時狀態",
          "profileSelector": "測試中的設定檔",
          "allProfiles": "所有設定檔",
          "trackedByRubise": "由 RUBISE 追蹤",
          "trackedByProfile": "由 {profile} 追蹤",
          "diagnosticsOnly": "僅供診斷",
          "lastUpdated": "上次更新",
          "updatedSeconds": "{seconds} 秒前更新",
          "updatedMinutes": "{minutes} 分鐘前更新",
          "updatedHours": "{hours} 小時前更新",
          "updatedDays": "{days} 天前更新",
          "unknownAge": "上次更新時間未知",
          "accuracy": "精確度 +/- {meters} 公尺",
          "notStored": "即時位置只會顯示在這個設定預覽中，RUBISE 不會儲存。",
          "noProfiles": "尚未設定已啟用的手機離開設定檔。",
          "noEntities": "此選擇中沒有可見的具備位置功能的實體。",
          "noMarkerExplanation": "離開設防仍可使用在家／外出狀態，但沒有可用的即時標記。",
          "visualOnly": "診斷示意圖",
          "insideVisual": "視覺上在「家」區域內",
          "outsideVisual": "視覺上在「家」區域外",
          "mapUnavailable": "地圖預覽無法使用。手機離開設防不受影響。",
          "diagnosticListAvailable": "即時診斷清單仍然可用，而且不會執行任何警報動作。",
          "readinessResult": "就緒結果",
          "simulationResult": "離開模擬",
          "unnamedProfile": "未命名的設定檔",
          "stale": "過期",
          "states": {
            "home": "在家",
            "not_home": "外出",
            "away": "外出",
            "unknown": "未知",
            "unavailable": "無法使用",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "歷史快照",
          "historicalDiagnosticSnapshot": "歷史診斷快照。仍以 Home Assistant 的即時狀態為準。",
          "takeoverPending": "此裝置已於{{time}}驗證，有來自不同 Home Assistant 使用者的重新連線。沒有轉移任何權限。請檢查該帳號；如果此變更在預期之內，請撤銷此註冊。",
          "orphanedTransport": "被取代的 Home Assistant 行動應用程式傳輸通道，無法自動刪除。它沒有任何 RUBISE 權限；請在維護期間移除舊的 Home Assistant 裝置項目。",
          "denyRoleRequest": "拒絕角色要求",
          "roleRequestPending": "要求的角色：{{role}}。在裝置設定中解決此要求之前，警報控制會暫停。",
          "denyRoleConfirm": "要拒絕「{{role}}」的要求嗎？目前核准的角色和裝置註冊會被保留。"
        },
        "graceRadiusSummary": "+ {distance} {unit} 地圖邊界",
        "units": {
          "meters": "公尺",
          "feet": "英尺",
          "metersShort": "公尺",
          "feetShort": "英尺"
        },
        "behavior": {
          "autoArm": "自動設防",
          "quickArmPrompt": "傳送快速設防通知",
          "monitorOnly": "僅監控",
          "help": "選擇在離開寬限時間結束、且所有安全檢查通過之後，要執行的動作。"
        },
        "noNotificationDestination": "尚未設定通知裝置。",
        "quickArm": {
          "title": "快速設防通知",
          "description": "向離開的人傳送通知按鈕，而不是自動設防。",
          "requirePin": "需要 PIN",
          "noPin": "不需要 PIN",
          "noPinWarning": "免 PIN 的快速設防，讓此裝置不必輸入 PIN，就能要求所選的設防模式。請只用於受信任的個人裝置。",
          "noPinAck": "我了解在目前的離開事件期間，此受信任的裝置不需要 PIN，就能要求此設防模式。"
        },
        "confirmation": {
          "title": "設防確認",
          "description": "選擇在離開設防要求成功或被封鎖之後，誰會收到結果。",
          "phoneArmingDevices": "所有啟用手機設防的手機",
          "initiatorOnly": "僅限離開或發起的裝置",
          "initiatorPlusSelected": "離開或發起的裝置，加上所選的收件人",
          "selectedRecipients": "僅限所選的收件人",
          "allEnabledDevices": "所有已啟用的通知裝置"
        },
        "blockedRoute": {
          "off": "關",
          "initiatorOnly": "僅限離開或發起的裝置",
          "fallback": "所選的備援收件人"
        },
        "notificationRouting": {
          "title": "通知路由",
          "description": "選擇 RUBISE 將此設定檔的快速設防提示和離開設防結果，傳送到何處。",
          "required": "此設定檔需要通知目標，才能啟用。",
          "help": "自動設防和快速設防設定檔，一律會通知受影響的離開裝置或所選的路由。僅監控的設定檔可以保持靜默。",
          "enabledDevices": "個已啟用的裝置"
        },
        "reliability": {
          "title": "位置可靠性",
          "description": "針對看似卡在「在家」的手機（因為 Home Assistant 沒有收到最近的更新）所做的選用檢查。這些檢查絕不會自行設防。",
          "summary": "過期檢查 {minutes} 分鐘",
          "staleHomeVerification": "驗證過期的「在家」更新",
          "staleHomeHelp": "當所選的手機仍在家、但最近沒有更新時，RUBISE 可以向一個相容的 Companion 應用程式裝置索取新的位置更新。",
          "maxHomeAgeMinutes": "「在家」更新的最大期限（分鐘）",
          "minRefreshIntervalMinutes": "最短的重新整理間隔（分鐘）",
          "responseWindowSeconds": "回應時間窗口（秒）",
          "lateWindowMinutes": "較晚的回應時間窗口（分鐘）",
          "wifiHint": "使用 Wi-Fi 中斷作為重新整理提示",
          "wifiHintHelp": "僅為選用的提示。Wi-Fi 狀態變化可能會要求手機提供新的更新，但絕不會被視為離開。",
          "wifiStatusEntity": "Wi-Fi 狀態實體",
          "wifiHintNotice": "使用代表 Wi-Fi 連線狀態的二元感測器或輔助工具。這絕不是設防的觸發來源。",
          "notifyOnStale": "「在家」更新變為過期時通知",
          "notifyOnRefreshFailure": "重新整理要求失敗時通知",
          "notifyOnRecovery": "過期的追蹤器恢復時通知",
          "requestLocationUpdate": "要求手機位置更新",
          "testAction": "測試可靠性",
          "testResult": "可靠性測試",
          "refreshResult": "位置重新整理要求",
          "refreshRequested": "已要求 Companion 位置更新。正在等待最多 {seconds} 秒，以取得及時的追蹤器更新；較晚的回應之後仍會被對應。",
          "diagnosticOnly": "重新整理的結果僅供診斷。設防仍需要一次正常的「在家」到「外出」狀態變化。",
          "fullTestAction": "執行完整的 Companion 位置重新整理測試",
          "fullTestRunning": "正在執行完整的重新整理測試。這最多可能會等待 {seconds} 秒，以取得及時的追蹤器回應。",
          "target": "目標：{target}",
          "commandLabel": "指令：{command}",
          "stagePreflight": "預檢",
          "stageNotify": "Notify 服務呼叫",
          "stageReceipt": "Companion 回條",
          "stageUpdateTrigger": "上次更新觸發",
          "stageTracker": "追蹤器更新",
          "stageResult": "結果",
          "stagePassed": "已通過",
          "notifyAccepted": "已透過 {service} 被 Home Assistant 接受。",
          "receiptRequested": "已要求回條。「通知歷程記錄」會顯示是否有 Companion 的回條事件符合此指令。",
          "receiptNotRequested": "沒有為此目標要求回條。",
          "triggerEntitiesWatched": "正在監看{count}個可能的上次更新觸發感測器。",
          "triggerUnavailable": "沒有 Companion 的上次更新觸發感測器，可以安全地關聯到此設定檔。",
          "trackerTimely": "追蹤器在 {seconds} 秒後，於及時的時間窗口內更新。",
          "trackerLate": "追蹤器在 {seconds} 秒後較晚更新。",
          "noTimelyResponse": "在 {seconds} 秒內沒有觀察到追蹤器更新。仍會監看較晚的回應。",
          "noResponse": "在 {minutes} 分鐘的較晚回應時間窗口到期之前，沒有觀察到追蹤器更新。",
          "waitingForTracker": "正在等待最多 {seconds} 秒，以取得及時的追蹤器更新。",
          "watchedTrackers": "所監看的追蹤器回應實體：{entities}"
        },
        "history": {
          "title": "手機離開活動歷程記錄",
          "description": "最近的手機離開設防決策、追蹤器更新、重新整理要求、寬限時間和設防結果。此記錄僅供診斷，絕不會控制設防。",
          "unavailable": "手機離開活動歷程記錄暫時無法使用。",
          "capacityWarning": "由於達到安全上限，較舊的手機離開活動記錄已被清理。",
          "retention": "保留時間",
          "retentionHelp": "記錄會在所選的保留期間之後自動清理。",
          "days": "{count} 天",
          "coordinatePolicy": "座標快照",
          "coordinatePolicyHelp": "預設為無。近似和精確的快照是選用的疑難排解資料，絕不會顯示在整批歷程記錄、通知或記錄檔中。",
          "detailedUpdates": "記錄詳細的追蹤器更新",
          "detailedUpdatesHelp": "啟用時，除了摘要活動之外，也會保留有意義的追蹤器更新觀察。",
          "coordinateScope": "座標擷取範圍",
          "profileSection": "活動歷程記錄",
          "profileSectionHelp": "選擇此設定檔是否記錄額外的追蹤器更新，或覆寫全域的座標快照原則。",
          "profileDetailedUpdates": "為此設定檔記錄詳細的更新",
          "profileDetailedUpdatesHelp": "在診斷單一手機或人員、而不想為每個設定檔啟用詳細擷取時使用。",
          "profileCoordinatePolicy": "設定檔的座標快照原則",
          "profileCoordinatePolicyHelp": "「全域」會使用整個系統的手機離開活動歷程記錄設定。",
          "clearConfirm": "要清除手機離開活動歷程記錄嗎？警報歷程記錄、通知歷程記錄和設定檔設定不受影響。",
          "retry": "重試",
          "downloadSnapshot": "下載歷程記錄快照",
          "downloadSnapshotFailed": "無法下載手機離開活動歷程記錄快照。",
          "downloadSnapshotPrivacy": "此診斷快照只包含安全的整批歷程記錄檢視。不包含精確座標、PIN、標籤、憑證、通知權杖和原始的追蹤器酬載。",
          "clear": "清除活動歷程記錄",
          "loadMore": "載入更多",
          "noRecords": "沒有符合此檢視的手機離開活動記錄。",
          "unknownProfile": "未知的設定檔",
          "noReason": "沒有記錄額外的原因。",
          "coordinatesStored": "已儲存座標快照",
          "coordinatesHidden": "沒有座標快照",
          "coordinatesHiddenHelp": "此記錄的座標已停用、Home Assistant 無法提供，或被原則隱藏。",
          "coordinateSnapshotVisible": "座標快照只會顯示在此詳細檢視中，因為它已被明確啟用。",
          "ranges": {
            "1": "過去 24 小時",
            "7": "過去 7 天",
            "30": "過去 30 天",
            "90": "過去 90 天"
          },
          "filters": {
            "timeRange": "時間範圍",
            "profile": "設定檔",
            "entity": "人員或追蹤器",
            "category": "類別",
            "outcome": "結果",
            "detailLevel": "詳細程度",
            "coordinates": "座標",
            "allProfiles": "所有設定檔",
            "allEntities": "所有人員和追蹤器",
            "allCategories": "所有類別",
            "allOutcomes": "所有結果",
            "allDetails": "摘要與詳細",
            "allCoordinates": "所有座標狀態",
            "withCoordinates": "有座標快照",
            "withoutCoordinates": "沒有座標快照",
            "clear": "清除篩選條件"
          },
          "summary": {
            "total": "共 {count} 筆",
            "success": "{count} 筆成功",
            "failure": "{count} 筆失敗",
            "blocked": "{count} 筆被封鎖",
            "cancelled": "{count} 筆已取消",
            "with_coordinates": "{count} 筆有座標"
          },
          "categories": {
            "tracker": "追蹤器",
            "refresh": "位置重新整理",
            "episode": "離開事件",
            "grace": "寬限時間",
            "arm": "設防要求",
            "quick_arm": "快速設防",
            "profile": "設定檔",
            "system": "系統"
          },
          "outcomes": {
            "success": "成功",
            "failure": "失敗",
            "blocked": "已封鎖",
            "skipped": "已略過",
            "cancelled": "已取消",
            "info": "資訊",
            "pending": "待處理",
            "no_timely_response": "沒有及時的回應",
            "no_response": "沒有回應"
          },
          "detailLevels": {
            "summary": "摘要",
            "detailed": "詳細"
          },
          "coordinatePolicies": {
            "global": "使用全域設定",
            "none": "不儲存座標",
            "approximate": "儲存近似的快照",
            "exact": "儲存精確的快照"
          },
          "coordinateScopes": {
            "significant": "僅限重要的事件",
            "detailed": "摘要與詳細的更新"
          },
          "events": {
            "tracker_state_changed": "追蹤器狀態已改變",
            "tracker_update_observed": "已觀察到追蹤器更新",
            "tracker_stale_detected": "追蹤器已過期",
            "tracker_recovered": "追蹤器已恢復",
            "wifi_hint_detected": "偵測到 Wi-Fi 離開提示",
            "wifi_hint_ignored": "已忽略 Wi-Fi 離開提示",
            "location_refresh_planned": "位置重新整理已規劃",
            "location_refresh_preflight_blocked": "位置重新整理的預檢被封鎖",
            "location_refresh_requested": "已要求位置重新整理",
            "location_refresh_accepted": "位置重新整理已被接受",
            "location_refresh_failed": "位置重新整理失敗",
            "location_refresh_receipt_confirmed": "位置重新整理的回條已確認",
            "location_refresh_command_accepted": "位置重新整理指令已被接受",
            "location_refresh_command_failed": "位置重新整理指令失敗",
            "location_refresh_update_trigger_observed": "已觀察到位置更新觸發",
            "location_refresh_tracker_response_timely": "已觀察到及時的追蹤器回應",
            "location_refresh_tracker_response_late": "已觀察到較晚的追蹤器回應",
            "location_refresh_no_timely_response": "沒有及時的回應",
            "location_refresh_command_received_no_tracker_yet": "指令已收到，正在等待追蹤器",
            "location_refresh_phone_ack_no_tracker_update": "手機已確認，但追蹤器沒有更新",
            "location_refresh_no_phone_ack": "手機沒有確認",
            "location_refresh_no_response_final": "較晚的時間窗口到期前沒有回應",
            "location_refresh_paused_alarm_not_disarmed": "由於警報並非已撤防，位置重新整理已暫停",
            "location_refresh_response_fresh": "已觀察到新的位置更新",
            "location_refresh_response_late": "已觀察到較晚的位置更新",
            "location_refresh_no_response": "位置重新整理沒有回應",
            "departure_episode_started": "離開事件已開始",
            "departure_grace_started": "離開寬限時間已開始",
            "departure_grace_cancelled": "離開寬限時間已取消",
            "departure_grace_completed": "離開寬限時間已完成",
            "quick_arm_prompt_sent": "快速設防提示已傳送",
            "quick_arm_action_used": "快速設防動作已使用",
            "auto_arm_requested": "已要求自動設防",
            "arm_request_accepted": "設防要求已被接受",
            "arm_request_blocked": "設防要求被封鎖",
            "arm_request_failed": "設防要求失敗",
            "arm_request_skipped_already_armed": "由於警報已設防，設防要求已略過",
            "profile_paused": "設定檔已暫停",
            "profile_resumed": "設定檔已恢復",
            "profile_needs_attention": "設定檔需要注意",
            "history_capacity_cleanup": "歷程記錄容量清理"
          },
          "detailTitle": "手機離開活動詳細資料",
          "detail": {
            "event": "事件",
            "time": "時間",
            "outcome": "結果",
            "profile": "設定檔",
            "entity": "人員或追蹤器",
            "state": "狀態變化",
            "category": "類別",
            "detailLevel": "詳細程度",
            "reason": "原因",
            "coordinates": "座標快照",
            "safeSummaryParams": "安全的摘要資料",
            "safeDiagnostics": "安全診斷資訊",
            "privacyNote": "此詳細檢視絕不會儲存 PIN、標籤、憑證、通知權杖或原始的追蹤器酬載。座標快照只有在明確啟用時才會出現。"
          },
          "disabledNotice": "手機離開活動歷程記錄已暫停。手機離開設防仍正常運作，但不會記錄新的診斷活動。",
          "enabled": "記錄手機離開活動歷程記錄",
          "enabledHelp": "為在場變化、重新整理要求、寬限時間和離開設防結果，保留一份簡短的診斷歷程記錄。",
          "longRetentionConfirm": "長時間的保留可能會洩漏家庭的生活規律，並使儲存空間快速增長。要以此保留期間繼續嗎？",
          "exactCoordinatesConfirm": "精確的位置快照可能會洩漏家庭的行動規律，並在清理之前儲存在本機。要啟用精確座標的儲存嗎？",
          "viewOnMap": "在「家」區域測試地圖上檢視",
          "open": "開啟活動歷程記錄",
          "modalTitle": "手機離開活動歷程記錄",
          "modalDescription": "檢視最近的追蹤器更新、重新整理要求、寬限時間和離開設防結果，而不需在主頁面載入完整的記錄。",
          "settings": "歷程記錄設定",
          "advancedFilters": "篩選條件",
          "calendarView": "日曆檢視",
          "monthPrevious": "上個月",
          "monthNext": "下個月",
          "calendarUnavailable": "日曆檢視暫時無法使用。",
          "coordinateMarker": "{count} 個位置",
          "selectedDay": "所選的日期：{day}",
          "noActivityForDay": "這一天沒有記錄到手機離開活動。",
          "lastActivity": "上次活動",
          "noRecentActivity": "沒有最近的活動",
          "viewActivity": "檢視活動",
          "closeDetail": "關閉詳細資料",
          "weekdays": {
            "sun": "週日",
            "mon": "週一",
            "tue": "週二",
            "wed": "週三",
            "thu": "週四",
            "fri": "週五",
            "sat": "週六"
          }
        },
        "warning": {
          "title": "手機位置可能會延遲",
          "body": "手機離開設防依賴 Home Assistant 的在場更新。手機可能因電池、行動數據、作業系統或 Companion 應用程式的限制，而延遲背景 GPS 更新。在依賴此功能之前，請先用你自己的手機測試。",
          "learnMore": "開啟設定與測試指南",
          "dismissForever": "永久關閉",
          "dismissConfirmBody": "要隱藏這則手機離開設防的可靠性警告嗎？你可以從「系統」>「介面設定」再次顯示它。"
        },
        "departureSystem": {
          "peerRefresh": "當有人離開時，向其他手機索取最新的位置",
          "peerRefreshHelp": "在寬限時間之後，設防最多會等待 60 秒以取得它們的回覆。已關閉位置更新的手機，絕不會被詢問。",
          "state": {
            "home": "在家",
            "away": "外出",
            "unknown": "未知",
            "absent": "缺席"
          },
          "unknownPhone": "一支手機",
          "wifiModes": {
            "wifi_only": "僅 Wi-Fi",
            "wifi_or_location": "Wi-Fi 或位置",
            "wifi_and_location": "Wi-Fi 與位置（最安全）"
          },
          "householdTitle": "家庭檢查",
          "reportingZones": "僅區域更新",
          "createdOn": "建立於 {name}",
          "reportingOff": "位置更新已關閉",
          "exempt": "忽略家庭檢查",
          "extraPeople": "同時計入這些人：",
          "reportingInterval": "每 {minutes} 分鐘更新",
          "homeNetworks": "{count} 個家用 Wi-Fi 網路",
          "departureGrace": "離開範圍：{meters} 公尺",
          "wifiArming": "家用 Wi-Fi 設防",
          "exemptLabel": "即使其他人在家也設防",
          "wifiGrace": "離開家用 Wi-Fi 的分鐘數",
          "unknownAsHome": "將位置未知的成員視為在家",
          "wifiOnlyAckRequired": "儲存之前，請先確認僅 Wi-Fi 的警告。",
          "exemptAckRequired": "儲存之前，請先確認家庭檢查的警告。",
          "wifiOnlyAck": "我了解僅憑 Wi-Fi 設防的風險",
          "exemptAck": "我了解此規則可能會在有人在室內時設防",
          "unknownAsHomeWarning": "如果開啟，已關機或離線的手機會封鎖每一條離開規則。",
          "exemptHelp": "略過此規則的家庭檢查。僅用於居家或夜間模式。",
          "householdOffWarning": "家庭檢查已關閉：每條規則都會各自設防，即使還有其他人在家。",
          "wifiArmingHelp": "{name}會在它離開你的家用 Wi-Fi 時回報。RUBISE 仍會決定並套用每一項家庭檢查。",
          "wifiOnlyWarning": "Wi-Fi 可能因許多原因中斷，例如路由器重新啟動或訊號微弱。僅使用 Wi-Fi 時，寬限時間是唯一的保護。",
          "householdHelp": "只要 RUBISE 追蹤的任何其他人在家，離開規則就不會設防。規則所監看的每個人都會被計入，再加上你在此勾選的人。"
        },
        "pausedAbsent": "已暫停：缺席"
      },
      "operationalStates": {
        "active": "就緒",
        "suspended": "已暫停",
        "needs_attention": "需要注意",
        "invalid": "無效"
      },
      "issues": {
        "invalid_name": "名稱無效",
        "invalid_alarm_action": "警報動作無效",
        "days_required": "請至少選擇一個星期幾",
        "action_target_removed": "有動作目標已被移除",
        "invalid_time": "排程的時間無效",
        "approval_schedule_changed": "排程變更撤銷了核准",
        "recipe_changed_while_suspended": "配方在暫停期間被變更",
        "approval_required": "需要管理員核准",
        "approval_revoked": "管理員核准已被撤銷",
        "action_target_purged": "有動作目標已被永久刪除",
        "invalid_timezone": "時區不是有效的 IANA 時區",
        "scheduled_disarm_not_allowed": "尚未明確允許排程撤防",
        "legacy_pin_migration_review_required": "移除舊版已儲存的 PIN 權限之後，需要檢查",
        "action_required": "請至少新增一個動作",
        "invalid_start_time": "開始時間無效",
        "action_target_disabled": "有動作目標已被停用",
        "invalid_mode_filter": "警報模式的限制無效",
        "id_required": "缺少配方識別碼",
        "invalid_trigger_state": "不支援某個觸發狀態",
        "invalid_action": "動作定義無效",
        "trigger_states_required": "請至少選擇一個警報狀態或感測器提醒規則",
        "invalid_json_payload": "動作資料不是有效的 JSON",
        "json_payload_must_be_object": "動作資料必須是 JSON 物件",
        "invalid_event_action": "自訂事件動作無效",
        "invalid_service_action": "Home Assistant 服務動作無效",
        "too_many_actions": "配方包含太多動作",
        "action_payload_too_large": "動作資料超過大小限制",
        "no_end_action": "結束時間需要明確的結束動作",
        "missing_event_type": "自訂事件名稱缺失或無效",
        "manual_action_acknowledgement_required": "相容性動作需要管理員確認",
        "invalid_days": "日期無效",
        "invalid_delay_seconds": "延遲無效",
        "invalid_cooldown_seconds": "冷卻時間無效",
        "invalid_date_range": "日期範圍無效",
        "invalid_time_window": "時間窗口無效",
        "invalid_random_offset": "隨機偏移無效",
        "invalid_recurrence": "重複設定無效",
        "nobody_home_requires_arm": "沒人在家的檢查只適用於設防",
        "invalid_sensor_alert_rule_ids": "連結的感測器提醒規則無效",
        "too_many_sensor_alert_rules": "最多可連結 16 條感測器提醒規則"
      },
      "confirmDelete": "要刪除{{name}}嗎？其執行階段狀態也會被移除。",
      "testUnnamedRecipe": "此配方",
      "testLiveConfirm": "這是{{name}}的即時測試，將執行{{count}}個真實的動作。它可能會操作已連接的設備或改變警報狀態。要繼續嗎？",
      "time": {
        "automaticTimezone": "自動使用 Home Assistant 的時間（{{timezone}}）。時區和 12／24 小時顯示的變更，無需編輯此排程即可套用。"
      },
      "dateRange": {
        "from": "從",
        "to": "到",
        "label": "限定日期",
        "badge": "{{start}} – {{end}}",
        "help": "只在這些日期之間執行，然後自行關閉。"
      },
      "results": {
        "skipped_by_user": "已略過",
        "cooldown_active": "冷卻時間",
        "household_home": "有人在家",
        "householdHomeNamed": "{{name}}在家",
        "outside_schedule": "在其日期或時間之外",
        "mode_filter_inactive": "警報模式不相符",
        "missed_while_offline": "在 Home Assistant 離線期間錯過",
        "household_unavailable": "家庭成員的在場狀態無法使用",
        "state_changed_during_delay": "警報狀態在延遲期間改變了",
        "household_unknown": "有家庭成員的位置未知",
        "action_target_not_registered": "此裝置尚未新增到「裝置」→「警報動作」",
        "action_target_unavailable": "裝置無法使用",
        "action_capability_changed": "裝置已不再支援此動作",
        "action_confirmation_required": "此動作必須在配方中確認",
        "action_target_excluded": "裝置已從「警報動作」中移除",
        "action_validation_failed": "動作設定不適合此裝置",
        "incomplete_action": "有動作尚未完成",
        "service_call_timeout": "Home Assistant 沒有及時確認該動作"
      },
      "repeat": {
        "once": "一次",
        "date": "日期",
        "label": "重複",
        "weekly": "每週",
        "onceOn": "{{date}}一次",
        "dateRequired": "請選擇要執行的日期。",
        "onceHelp": "在此日期執行一次，然後自行關閉。之後你可以重新啟用它。"
      },
      "runOnce": {
        "rearm": "再次開啟",
        "badge": "執行一次",
        "label": "執行一次，然後關閉",
        "help": "在下次成功執行之後自行關閉。重新啟用它才能再次使用。"
      },
      "skip": {
        "undo": "取消略過",
        "skipNext": "略過下次執行",
        "skipping": "略過{{date}}"
      },
      "nobodyHome": {
        "badge": "沒人在家",
        "label": "僅在沒人在家時",
        "help": "使用「手機離開」的家庭成員；如果沒有，則使用所有 Home Assistant 的人員。如果有任何人在家，或無法檢查在場狀態，就不會設防。"
      },
      "randomOffset": {
        "badge": "隨機 ±{{minutes}} 分鐘",
        "label": "隨機偏移（分鐘）",
        "help": "每天以不同的方式，將每個開始和結束時間提前或延後最多這麼多分鐘，讓住家看起來不像是自動化的。0 表示關閉。"
      },
      "reactionLimits": {
        "title": "何時反應",
        "delay": "延遲（秒）",
        "delayBadge": "{{seconds}}秒後",
        "cooldown": "冷卻時間（分鐘）",
        "mode": "僅在以下列設防狀態設防時",
        "cooldownBadge": "冷卻 {{minutes}} 分鐘",
        "window": "僅在這些時間之間",
        "windowHelp": "此範圍可以跨越午夜。",
        "modeHelp": "檢查警報被設防時所使用的模式。",
        "delayHelp": "設定延遲時，只有在延遲結束時警報仍處於相同狀態，動作才會執行。",
        "sensorAlertNote": "對於感測器提醒，模式是警報目前的模式，而「僅在已撤防時」會在警報已撤防時相符。延遲之後，如果該反應仍是開啟的，並且仍連結到規則，動作就會執行。"
      },
      "errors": {
        "invalid_recurrence": "請選擇有效的重複設定。",
        "no_next_run": "沒有可略過的下次執行。",
        "date_range_in_past": "該日期範圍已經結束。",
        "invalid_delay_seconds": "延遲必須介於 0 到 3600 秒。",
        "invalid_time_window": "請選擇不同的開始和結束時間。",
        "once_date_in_past": "該日期和時間已經過去。",
        "invalid_cooldown_seconds": "冷卻時間必須介於 0 到 1440 分鐘。",
        "invalid_random_offset": "隨機偏移必須介於 0 到 60 分鐘。",
        "invalid_date_range": "請選擇不晚於結束日期的開始日期。",
        "scheduler_unavailable": "排程器尚未執行。請稍候再試。",
        "nobody_home_requires_arm": "「僅在沒人在家時」只適用於設防。",
        "smart_arm_rule_revision_conflict": "此規則已在別處被變更，例如在 RUBISE 應用程式中。請重新載入並再試一次。",
        "tag_is_personal": "這是某人的個人標籤，因此不能執行動作。",
        "tag_already_used": "此清單中的另一個標籤已在使用它。",
        "tag_not_in_home_assistant": "Home Assistant 中已沒有此標籤。",
        "alarm_step_not_allowed": "請在「警報」中選擇警報要做什麼，而不是當成動作新增。"
      },
      "tags": {
        "help": "用手機或警報面板掃描標籤即可使用。標籤無法證明是誰掃描的，因此撤防時會進行與「撤防」按鈕相同的驗證。",
        "empty": "還沒有標籤。為前門、床頭櫃或車庫新增一個吧。",
        "add": "新標籤",
        "neverUsed": "從未使用",
        "lastUsed": "上次使用：{{details}}",
        "alarmNone": "保持不變",
        "alarmSwitch": "未設防時設防，已設防時撤防",
        "alarmMode": "以此模式設防",
        "actionsAfterAlarm": "警報接受要求後可選擇執行的動作。",
        "homeAssistant": "同時啟動 Home Assistant 自動化",
        "homeAssistantHelp": "Home Assistant 會取得一個同名標籤，供您的自動化使用。",
        "who": "誰可以使用",
        "onPanel": "在警報面板上",
        "ask": "詢問是誰",
        "anyone": "任何人",
        "onPanelHelp": "設防和撤防一律需要 PIN 或個人標籤。",
        "anyoneWarning": "站在面板前的任何人都可以執行這些動作，其中一項會開啟某些東西或執行指令碼。",
        "people": "僅限這些人",
        "devices": "僅限這些裝置",
        "noneIsAll": "不選擇則允許全部。",
        "when": "何時可用",
        "onlyBetween": "僅在這些時間之間",
        "ends": "在某個日期後停止",
        "lastDay": "最後一天",
        "pause": "兩次掃描的間隔（秒）",
        "link": "標籤",
        "linkRubise": "RUBISE 貼紙或列印代碼",
        "linkScanned": "您已有的貼紙或代碼",
        "linkHomeAssistant": "Home Assistant 標籤「{{name}}」",
        "replace": "更換遺失的標籤",
        "replaceBody": "儲存後，舊貼紙或列印代碼將失效。之後請寫入或列印新的。",
        "label": "貼紙和代碼",
        "nothing": "請新增動作，或選擇警報要做什麼。",
        "start": {
          "title": "從範本開始",
          "good_night": "晚安",
          "leaving": "離家",
          "home": "我回來了",
          "lights": "燈光",
          "garage": "車庫"
        },
        "nextScan": "下一次掃描時",
        "nextScanHelp": "在此新增動作後，標籤會輪流執行：一次掃描執行上面的動作，下一次掃描執行這些動作。",
        "whenDisarming": "撤防時",
        "whenDisarmingHelp": "留空則執行與設防時相同的動作。",
        "notify": "使用時通知管理員",
        "notifyHelp": "管理員的手機會收到提醒，顯示標籤名稱、使用者和地點。",
        "readers": "也可在這些讀卡機上使用",
        "readersHelp": "如果標籤會設防、撤防、開啟某些東西或詢問是誰，該人員需緊接著在讀卡機上掃描自己的標籤或手指。",
        "labelHelp": "列印此代碼並貼在您要使用的地方。如果想寫入 NFC 貼紙，請在應用程式的「工具 > 標籤」中開啟該標籤。",
        "personalNote": "表明是誰的標籤在「憑證管理」中。",
        "openCredentialManager": "開啟「憑證管理」"
      }
    },
    "system": {
      "statistics": "統計資料",
      "sensors": "感測器",
      "zones": "區域",
      "alertRules": "提醒規則",
      "users": "使用者",
      "uiSettings": "介面設定",
      "panelLanguage": "面板語言",
      "panelLanguageHelp": "套用於 RUBISE Home Alarm 和警報歷程記錄面板。通知裝置保有自己的語言。",
      "ui": {
        "clockFormat": {
          "label": "時鐘格式",
          "description": "控制時間在 RUBISE Home Alarm 面板中的顯示方式。排程的執行仍使用 Home Assistant 的本地時間。",
          "options": {
            "auto": "自動",
            "24h": "24 小時制",
            "12h": "12 小時制"
          }
        }
      },
      "historyAppearance": {
        "title": "警報歷程記錄的外觀",
        "description": "選擇原生警報歷程記錄面板所使用的色彩主題。淺色和深色模式仍會在警報歷程記錄中動態切換。",
        "theme": {
          "label": "警報歷程記錄主題",
          "description": "只控制原生警報歷程記錄面板的顏色和視覺效果。",
          "options": {
            "blue": "藍色／預設",
            "noir": "黑夜",
            "red": "紅色",
            "gold": "金色",
            "green": "綠色",
            "pink": "粉紅色",
            "barebones": "極簡"
          },
          "optionDescriptions": {
            "blue": "預設的 RUBISE 藍色主題，深色為藍／靛藍色調，淺色為青色調。",
            "noir": "黑色和灰階色調，只有極少的色彩傾向。",
            "red": "深色為酒紅色調，淺色為緋紅色調。",
            "gold": "深色為蜂蜜金色調，淺色為金黃色調。",
            "green": "深色為翡翠森林色調，淺色為萊姆綠色調。",
            "pink": "深色為覆盆子粉紅色調，淺色為草莓粉紅色調。",
            "barebones": "快速模式，具備完整的淺色／深色色調，並減少陰影、光暈、模糊、漸層和動畫，適合速度較慢的瀏覽器或壁掛面板。"
          }
        },
        "themeUiElements": {
          "label": "主題的事件顏色",
          "description": "選擇事件類別的控制項是否保持熟悉的顏色，或配合所選的歷程記錄主題。",
          "options": {
            "semantic": "保留事件顏色",
            "themed": "配合所選的主題"
          },
          "optionDescriptions": {
            "semantic": "警報觸發、已觸發的感測器、感測器事件，以及設防／撤防的控制項，會保持其熟悉的類別顏色。",
            "themed": "事件控制項會配合所選的主題，呈現更統一的外觀。"
          }
        },
        "note": "這只會變更警報歷程記錄面板。它不會變更主要的設定面板或 Home Assistant 的主題。"
      },
      "hideDisabledArmModes": "隱藏已停用的設防模式",
      "hideDisabledArmModesHelp": "只在總覽面板上顯示已啟用的模式",
      "sidebarPanels": "側邊欄面板",
      "configurationPanel": "RUBISE Home Alarm 設定面板",
      "configurationPanelHelp": "請透過「設定」>「裝置與服務」> RUBISE Home Alarm >「設定」來切換",
      "alarmHistoryPanel": "警報歷程記錄面板",
      "reloadIntegrationHelp": "重新載入整合以套用變更",
      "reloadIntegration": "重新載入整合",
      "reloadPanelVisibility": "套用面板可見性的變更（會重新整理頁面）",
      "integratedRfBridge": "整合式 RF Bridge",
      "integratedRfBridgeEnabled": "整合式 RF Bridge 已啟用",
      "integratedRfBridgeEnabledHelp": "開啟內部的配對、擷取和 RF 註冊表的執行階段。",
      "consumeExternalRfBridgeEvents": "外部 RF 事件的接收已停用",
      "consumeExternalRfBridgeEventsHelp": "RUBISE 不再處理外部觸發的 rf_bridge_* 事件。",
      "emitCompatRfBridgeEvents": "發出外部相容性事件",
      "emitCompatRfBridgeEventsHelp": "將經過驗證的整合式 RF 活動，以文件中記載的 rf_bridge_* 事件發布，供自動化和其他整合使用。",
      "createRfBinarySensors": "建立 RF 二元感測器實體",
      "createRfBinarySensorsHelp": "將整合式 RF 感測器作為 Home Assistant 的 binary_sensor 實體對外提供。",
      "pairingWindowSeconds": "配對時間窗口秒數",
      "pairingWindowSecondsHelp": "學習時間窗口在進入寬限時間之前保持開啟的時間。",
      "pairingSafetyEnabled": "配對安全時間窗口已啟用",
      "pairingSafetyEnabledHelp": "在主要配對時間窗口關閉之後，接受一段短暫的延遲突發訊號寬限時間。",
      "pairingSafetySeconds": "配對安全時間窗口秒數",
      "pairingSafetySecondsHelp": "主要學習時間窗口之後的延遲突發訊號寬限時間長度。",
      "maxStoredBursts": "儲存的突發訊號上限",
      "maxStoredBurstsHelp": "限制用於診斷和匯入情境的突發訊號緩衝區的保留量。",
      "integratedRuntime": "整合式執行階段",
      "standaloneCompatRuntime": "已停用的外部接收執行階段",
      "pairedRfSensors": "已配對的 RF 感測器",
      "storedBursts": "已儲存的突發訊號",
      "externalPlatforms": {
        "title": "外部平台",
        "alarmEntity": "警報實體",
        "pinPolicy": "外部平台的 PIN 原則",
        "pinPolicyHelp": "控制 Home Assistant 的 alarm_control_panel 服務呼叫，對 HomeKit、Google Home 和其他外部平台的行為。",
        "codeRequiredForArming": "設防需要密碼",
        "enabledModes": "已啟用的模式",
        "configureInHomeAssistant": "請在 Home Assistant 中設定 HomeKit 和 Google Home，而不是在這裡。",
        "noPinWarning": "外部平台已啟用免 PIN 撤防。只有在你的 Home Assistant 實例、語音助理和網路完全受信任時，才使用此項。",
        "policies": {
          "armWithoutPin": "免 PIN 設防，以 PIN 撤防",
          "alwaysRequirePin": "一律要求 PIN",
          "noPinRequired": "允許免 PIN 設防和撤防"
        }
      },
      "systemInfo": "系統資訊",
      "haVersion": "Home Assistant 版本",
      "alarmState": "警報狀態",
      "integration": "整合",
      "alwaysOn": "開",
      "officialLanguages": "官方語言",
      "funStyles": "趣味風格",
      "selectedLanguage": "所選的語言：{{language}}",
      "description": "說明：{{description}}",
      "panelTabs": {
        "title": "面板分頁",
        "description": "選擇哪些設定分頁要顯示在頂端的導覽列。隱藏分頁不會停用該功能，也不會刪除其設定。",
        "alwaysVisible": "一律可見",
        "showAll": "全部顯示",
        "hideIntegrationManagers": "隱藏整合管理器",
        "errorCannotHideAll": "至少必須保留一個可設定的分頁為可見。",
        "errorInvalidTabs": "一個或多個分頁 ID 無效。"
      },
      "smartCardSetup": {
        "title": "智慧 RUBISE Home Alarm 卡片",
        "description": "在你的 Home Assistant 儀表板上，設定現代的 RUBISE 警報卡片。預設的 Home Assistant 警報實體會在背景繼續運作。",
        "profile": {
          "expert": {
            "title": "專家",
            "description": "僅註冊卡片。如果你偏好自己編輯儀表板，這最合適。",
            "action": "套用專家設定"
          },
          "recommended": {
            "title": "建議",
            "description": "將 RUBISE 卡片新增到「總覽」，並在支援的地方隱藏預設的 Home Assistant 警報卡片。",
            "action": "套用建議的設定"
          },
          "compatibility": {
            "title": "相容",
            "description": "新增 RUBISE 卡片，但同時保持預設的 Home Assistant 警報卡片可見。",
            "action": "套用相容設定"
          }
        },
        "resource": {
          "title": "卡片資源",
          "register": "註冊智慧卡片資源",
          "installed": "已安裝",
          "missing": "缺少",
          "needsReload": "需要重新載入",
          "manualRequired": "需要手動設定",
          "unknown": "未知"
        },
        "dashboard": {
          "title": "儀表板卡片",
          "add": "將 RUBISE 智慧卡片新增到「總覽」",
          "remove": "移除由 RUBISE 建立的卡片",
          "added": "已新增",
          "notAdded": "未新增",
          "alreadyExists": "已存在",
          "manualRequired": "需要手動設定",
          "target": "目標儀表板",
          "unknown": "未知"
        },
        "defaultCard": {
          "title": "預設的 Home Assistant 警報卡片",
          "hide": "隱藏預設的 Home Assistant 警報卡片",
          "show": "顯示預設的 Home Assistant 警報卡片",
          "visible": "可見",
          "hidden": "已隱藏",
          "notSupported": "不支援",
          "manualRequired": "需要手動設定",
          "unknown": "未知",
          "description": "讓警報實體、自動化、服務和歷程記錄繼續運作，但在支援的地方，會從自動產生的「總覽」儀表板中隱藏預設的卡片。"
        },
        "actions": {
          "check": "檢查設定",
          "copyYaml": "複製手動卡片 YAML",
          "copyResource": "複製資源 URL",
          "copied": "已複製",
          "openHelp": "開啟設定說明"
        },
        "manual": {
          "title": "手動設定",
          "description": "如果 Home Assistant 無法安全地自動更新儀表板，請使用這些詳細資料。"
        },
        "result": {
          "applied": "智慧卡片設定已套用。",
          "expertApplied": "專家智慧卡片設定已套用。",
          "recommendedApplied": "建議的智慧卡片設定已套用。",
          "compatibilityApplied": "相容的智慧卡片設定已套用。",
          "resourceRegistered": "智慧卡片資源已註冊。",
          "cardAdded": "RUBISE 卡片已新增到「總覽」。",
          "cardRemoved": "由 RUBISE 建立的卡片已移除。",
          "defaultHidden": "預設的 Home Assistant 警報卡片已隱藏。",
          "defaultShown": "預設的 Home Assistant 警報卡片已顯示。",
          "noDuplicate": "此儀表板上已存在 RUBISE Home Alarm 卡片。",
          "notManaged": "此卡片不是由 RUBISE 建立的，不會被自動移除。",
          "manualFallback": "無法自動設定。你仍然可以手動新增卡片。",
          "notSafe": "無法安全地變更此儀表板，因此沒有進行任何自動變更。",
          "reloadRequired": "已註冊",
          "copied": "已複製",
          "copyFailed": "複製失敗。",
          "statusFailed": "無法檢查設定狀態。",
          "actionFailed": "智慧卡片的設定動作失敗。",
          "ok": "完成。",
          "registered": "智慧卡片資源已註冊。",
          "updated": "智慧卡片資源已更新。",
          "removed": "由 RUBISE 建立的卡片已移除。",
          "hidden": "預設的 Home Assistant 警報卡片已隱藏。",
          "visible": "預設的 Home Assistant 警報卡片已顯示。",
          "notFound": "找不到由 RUBISE 建立的卡片。",
          "addFailed": "無法自動新增 RUBISE 卡片。",
          "manualRequired": "需要手動設定。",
          "targetViewMissing": "找不到目標儀表板的檢視。",
          "entityNotFound": "在實體註冊表中找不到警報實體。",
          "notManagedOrEdited": "由 RUBISE 建立的卡片已被編輯，或無法驗證，因此沒有自動移除。",
          "defaultNotHiddenCardMissing": "預設的卡片沒有被隱藏，因為無法先驗證 RUBISE 卡片。",
          "invalidProfile": "未知的智慧卡片設定檔。"
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "警報卡片",
          "description": "從專屬的「警報卡片」分頁，自訂 RUBISE 警報卡片和儀表板設定。",
          "open": "開啟警報卡片"
        }
      },
      "guidedSetup": {
        "title": "引導式設定",
        "heading": "執行引導式警報設定",
        "description": "隨時檢視核心的警報設定檢查清單：使用者、區域、感測器、設防模式、通知、動作目標、歷程記錄和智慧警報卡片。",
        "run": "執行引導式設定",
        "lastCompleted": "上次完成：{{time}}",
        "never": "從未"
      },
      "warnings": {
        "title": "警告",
        "phoneDepartureReliability": "手機離開設防的可靠性警告",
        "phoneDepartureReliabilityHelp": "如果黃色的設定警告已從「手機離開設防」頁面關閉，請再次顯示它。",
        "showPhoneDepartureReliabilityAgain": "再次顯示警告"
      },
      "storageHealth": {
        "status": "狀態",
        "needsAttention": "需要注意",
        "valid": "有效",
        "schema": "結構描述",
        "issues": "問題",
        "validate": "立即驗證",
        "notCommitted": "未提交",
        "title": "儲存空間健康狀態",
        "classification": "分類",
        "lastMigration": "上次舊版橋接",
        "committed": "已提交並驗證",
        "openRecovery": "開啟備份與還原",
        "downloadDiagnostics": "下載安全診斷資訊",
        "loadFailed": "儲存空間健康狀態暫時無法使用。",
        "description": "對 RUBISE 即時儲存空間進行唯讀驗證。驗證絕不會改寫、重設或移轉資料。",
        "recommended": "建議",
        "categories": {
          "access": "儲存空間存取",
          "integrity": "儲存空間完整性",
          "general": "儲存空間驗證",
          "schema": "結構描述或移轉",
          "orphaned": "孤立或舊版的資料"
        },
        "unknownIssue": "RUBISE 發現了需要檢查的儲存狀況。",
        "guidance": {
          "access": "請檢查 Home Assistant 的儲存空間權限和可用的磁碟空間，然後再次驗證。",
          "orphaned": "請在停用之前檢查該項目。不要只依名稱就移除即時的儲存空間。",
          "schema": "請建立備份，然後在變更或停用儲存空間之前，檢查移轉診斷資訊。",
          "integrity": "如果驗證持續失敗，請下載安全診斷資訊，並還原已知良好的備份。",
          "general": "請在變更儲存空間之前，下載安全診斷資訊並檢查驗證的詳細資料。"
        },
        "retained": "已保留",
        "notPresent": "不存在",
        "layout": "儲存空間配置",
        "migrationRecovery": "移轉前的還原",
        "removeMigrationRecovery": "移除移轉還原",
        "removeRecoveryFailed": "無法移除移轉還原副本。",
        "removeRecoveryPrompt": "請輸入 REMOVE MIGRATION RECOVERY，以永久移除保留的移轉前還原副本。",
        "recoverAlarmState": "還原警報狀態",
        "recoverAlarmStateHelp": "警報正處於設防轉換中。這會恢復其計時器，或完成已到期的轉換；它絕不會在期限之前設防。",
        "transitionRecoveryFailed": "無法還原警報狀態。"
      },
      "navigation": {
        "interface": "介面",
        "label": "系統區段",
        "activitySaving": "活動與儲存",
        "securityRecovery": "安全與還原",
        "systemDiagnostics": "系統與診斷"
      },
      "help": {
        "title": "系統設定指南",
        "description": "介面控制項只會改變呈現方式。儲存和平台控制項會影響背景行為。安全與還原包含受保護的管理、備份、儲存驗證和稽核記錄。診斷包含設定和執行階段資訊。RF Bridge 的設定現在位於 RF Bridge 分頁中。"
      },
      "subtitle": "整理介面偏好設定、活動與儲存、安全與還原，以及診斷工具。",
      "sync": {
        "status": "狀態",
        "copyDiagnostics": "複製安全診斷資訊",
        "copied": "已複製",
        "online": "在線上",
        "offline": "離線",
        "states": {
          "offline": "離線",
          "synchronized": "已同步",
          "reconciling": "同步中",
          "conflict": "需要檢查",
          "stale": "需要檢查修訂版本",
          "error": "同步錯誤"
        },
        "connection": "連線",
        "notAvailable": "無法使用",
        "reconcileNow": "立即同步",
        "keepLocal": "保留本機編輯",
        "lastChecked": "上次修訂檢查",
        "lastReconciled": "上次協調",
        "title": "面板同步",
        "revision": "設定修訂版本",
        "conflictTitle": "偵測到外部變更",
        "discardLocal": "捨棄本機編輯並同步",
        "copyFailed": "無法複製同步診斷資訊。",
        "conflictDescription": "此面板有未儲存的編輯。「保留本機編輯」會將它們重新套用到較新的伺服器設定上；捨棄則會將它們移除。",
        "description": "讓設定和即時的警報狀態保持最新，而不需重新載入面板或捨棄本機的編輯。"
      },
      "appAccess": {
        "label": "從 RUBISE 應用程式存取",
        "help": "只有使用中的個人手機上的 RUBISE 管理員設定檔，才能開啟「設定」和「警報歷程記錄」。",
        "allowUsers": "允許使用者設定檔開啟「設定」",
        "usersHelp": "管理員可以開啟兩個面板。使用中個人手機上的使用者可以開啟「設定」。訪客永遠無法存取。",
        "configLockRecommendation": "這會授予完整的設定存取權。建議使用設定鎖定來保護變更。訪客永遠無法存取。",
        "allowUsersHistory": "允許使用者設定檔開啟「警報歷程記錄」",
        "historyUsersHelp": "需要啟用「警報歷程記錄」。設定的存取權是分開的。訪客無法存取。",
        "options": {
          "all": "直接存取",
          "elevation": "需要確認",
          "disabled": "不允許"
        },
        "optionDescriptions": {
          "all": "獲准的設定檔可以直接開啟。",
          "elevation": "使用手機解鎖或管理員 PIN 確認。",
          "disabled": "不允許"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "還原之前",
          "manual": "手動快照",
          "recovery": "還原快照",
          "pre_import": "匯入之前",
          "scheduled": "排程快照"
        }
      },
      "pushServices": {
        "title": "推播服務",
        "description": "當 RUBISE 未連線到 Home Assistant 時，雲端提醒如何送達手機。每支手機在「設定」>「進階」>「送達就緒狀態」>「推播服務」下各自選擇。無論由哪個服務傳送，提醒都是端對端加密的。",
        "saved": "已儲存。手機現在可以選擇這個家的 Firebase 專案了。",
        "removed": "已移除。使用它的手機會退回到「僅限本機」，直到它們選擇另一個服務。",
        "updated": "已更新。",
        "service": {
          "rubiseCloud": "RUBISE 雲端",
          "homeFirebase": "這個家的 Firebase 專案",
          "unifiedpush": "UnifiedPush",
          "localOnly": "僅限本機"
        },
        "homeFirebase": {
          "title": "這個家的 Firebase 專案",
          "description": "Home Assistant 透過你自己的 Firebase 專案傳送提醒，中間沒有 RUBISE 閘道。Google 仍會傳送它們。",
          "project": "專案",
          "sender": "傳送身分",
          "remove": "移除",
          "keyWarning": "服務帳戶金鑰可以以你的專案身分傳送通知。Home Assistant 會將它保密，不會再次顯示，也不會將它包含在備份中。",
          "keyFile": "服務帳戶金鑰（JSON）",
          "clientFile": "google-services.json",
          "save": "使用此專案"
        },
        "unifiedpush": {
          "title": "允許 UnifiedPush",
          "description": "手機可以使用 UnifiedPush 發行者，例如 ntfy，這樣就沒有 Google 的服務來傳送提醒。其位址必須使用 https。"
        },
        "phones": {
          "title": "手機",
          "unavailable": "此家中無法使用"
        },
        "errors": {
          "projectMismatch": "這兩個檔案屬於不同的 Firebase 專案。",
          "keyInvalid": "那不是 Firebase 服務帳戶的金鑰檔案。",
          "clientInvalid": "該 google-services.json 沒有 eu.rubise.homealarm 的 Android 應用程式。",
          "keyRefused": "Google 拒絕了此金鑰。請檢查它是否仍有效，並且可以透過 Firebase Cloud Messaging 傳送。",
          "googleUnreachable": "Google 無法檢查此金鑰，因此未做任何變更。請檢查 Home Assistant 的網際網路連線，然後再試一次。",
          "failed": "無法變更推播服務。請再試一次。",
          "filesRequired": "請選擇兩個檔案。",
          "fileTooLarge": "這些檔案都不會超過 64 KB。",
          "notJson": "其中一個檔案不是有效的 JSON。"
        }
      },
      "safetyDisclaimer": "安全須知",
      "disclaimerAccepted": "已於 {{date}} 接受（版本 {{version}}）",
      "disclaimerNotAccepted": "尚未接受——請在「設定 › 修復」中查看"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "整合式 RF 感測器、配對和診斷",
      "disabledNotice": "整合式 RF Bridge 已停用。你仍可在這裡檢視註冊表資料和診斷資訊，但在你於「RF Bridge 設定」中啟用它之前，配對和即時擷取的動作會保持封鎖。",
      "refreshed": "已重新整理 RF Bridge 資料。",
      "views": {
        "overview": "總覽",
        "pairing": "配對",
        "sensors": "感測器",
        "importExport": "匯入／匯出",
        "diagnostics": "診斷",
        "help": "說明",
        "settings": "設定"
      },
      "navSections": "RF Bridge 區段",
      "startPairing": "開始配對",
      "refreshSensors": "重新整理感測器",
      "exportSensors": "匯出感測器",
      "downloadDiagnostics": "下載診斷資訊",
      "openLiveView": "開啟即時檢視",
      "notices": {
        "liveOpened": "已開啟即時感測器活動。",
        "liveEnabled": "已啟用即時感測器活動。",
        "livePaused": "已暫停即時感測器活動。",
        "liveClosed": "已關閉即時感測器活動。",
        "liveRefreshed": "已重新整理即時感測器活動。",
        "pairingStarted": "配對時間窗口已開始{{suffix}}。",
        "manualCreated": "已將手動感測器建立為{{sensorId}}。",
        "metadataUpdated": "感測器中繼資料已更新。",
        "resetDone": "{{name}}已在{{mode}}模式下重設。",
        "codesUpdated": "代碼已更新。",
        "codesUpdatedResetRecommended": "代碼已更新。對於重大的簽章變更，建議進行學習重設。",
        "importFileLoaded": "已載入匯入檔案{{name}}。套用之前請先驗證。",
        "invalidJson": "所選的檔案不是有效的 JSON。",
        "chooseImportFile": "請先選擇匯入檔案。",
        "importPreviewUpdated": "匯入預覽已更新。",
        "importComplete": "匯入完成。已新增：{{added}}，已取代：{{replaced}}，已略過：{{skipped}}。",
        "noExistingSignatureMatch": "沒有現有的簽章相符",
        "exactSignatureMatch": "完全相同的簽章已存在{{suffix}}",
        "overlappingSignatureMatch": "有重疊的簽章存在{{suffix}}",
        "onSensor": " 於{{name}}",
        "anomalyUpdated": "異常已更新。",
        "anomaliesDismissed": "異常已忽略。",
        "guidedPairingSaved": "引導式配對已儲存{{sensorId}}。"
      },
      "confirm": {
        "deletedNotice": "已從 RF Bridge 移除 {{name}}。您可以稍後還原。",
        "resetLearningTitle": "重設學習",
        "resetLearningAndOverrideTitle": "重設學習並清除覆寫",
        "resetLearningMessage": "這會保留所有權和使用者類型，但會清除已學習的執行階段狀態。",
        "resetLearningAndOverrideMessage": "這會保留所有權，但會清除已學習的執行階段狀態和使用者類型的覆寫。",
        "deleteSensorTitle": "刪除感測器",
        "deleteSensorMessage": "要刪除{{name}}嗎？這會移除已配對的感測器及其已學習的模型。",
        "editCodesTitle": "編輯已配對的代碼",
        "editCodesMessage": "變更已配對的代碼，可能會破壞辨識、使已學習的行為失效，並可能需要學習重設。",
        "editCodesAcknowledge": "我了解這可能會破壞辨識",
        "fullReplaceTitle": "完整取代匯入",
        "fullReplaceMessage": "這會用匯入的感測器，取代目前的感測器集合。",
        "replaceAll": "全部取代",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "目前的感測器：{{count}}",
        "incomingSensors": "匯入的感測器：{{count}}",
        "replaceConflictsTitle": "取代衝突的感測器",
        "replaceConflictsMessage": "這可能會覆寫與匯入內容有重疊簽章的現有感測器。",
        "applyImport": "套用匯入",
        "sensorId": "感測器 ID：{{id}}",
        "type": "類型：{{type}}",
        "signature": "簽章：{{signature}}",
        "currentSignature": "目前的簽章：{{signature}}",
        "typeToContinue": "請輸入 {{value}} 以繼續",
        "lifecycleDone": "RF 感測器的生命週期動作已完成：{{action}}。",
        "lifecycleForget": "忘記抑制",
        "lifecycleIrreversibleMessage": "此動作無法自動還原先前的 RF 設定。",
        "lifecyclePreviewFailed": "RF Bridge 生命週期預覽失敗",
        "lifecyclePurge": "永久刪除設定",
        "lifecycleRestore": "以停用狀態還原",
        "lifecycleRestoreMessage": "衍生的 RUBISE 記錄會被重新建立，且沒有觸發權限。",
        "lifecycleTitle": "{{action}}：{{name}}"
      },
      "overview": {
        "systemSummary": "系統摘要",
        "systemSummaryDescription": "目前 RF Bridge 的清單和辨識涵蓋範圍。",
        "pairedSensors": "已配對的感測器",
        "manualOverrides": "手動覆寫",
        "sensorsWithWarnings": "有警告的感測器",
        "pairingStatus": "配對狀態",
        "pairingStatusDescription": "目前的配對狀態和最近的結果。",
        "pairingIdle": "配對閒置中",
        "recentActivitySnapshot": "最近的活動快照",
        "recentActivityDescription": "最近一次重新整理中，最近看到的感測器。",
        "noRecentActivity": "沒有最近的活動快照",
        "liveViewHint": "請使用「感測器」>「即時檢視」，即時監控感測器的活動。",
        "sensorHealth": "感測器健康狀態／警告",
        "sensorHealthDescription": "開啟需要檢查的警告群組和感測器。",
        "diagnosticsHint": "進階的異常和學習詳細資料，可在「診斷」中查看。",
        "quickActions": {
          "title": "快速動作",
          "description": "常見的 RF Bridge 維護動作。",
          "pair": {
            "title": "配對感測器",
            "description": "開啟配對時間窗口，並學習新的 RF 感測器。"
          },
          "sensors": {
            "title": "檢查感測器",
            "description": "搜尋、檢查和管理已配對的 RF 感測器。"
          },
          "importExport": {
            "title": "備份或還原",
            "description": "匯出已配對的 RF 感測器，或驗證匯入檔案。"
          },
          "diagnostics": {
            "title": "診斷",
            "description": "檢視警告，並下載 RF Bridge 的診斷資訊。"
          }
        },
        "quickActionsDescription": "常見的 RF Bridge 維護動作。",
        "remaining": "剩餘 {{seconds}} 秒",
        "status": {
          "title": "RF Bridge 狀態",
          "description": "目前 RF Bridge 的清單和辨識涵蓋範圍。"
        },
        "runtime": "執行階段",
        "recentActivityCount": "最近的活動",
        "warnings": {
          "title": "警告"
        },
        "recentActivity": {
          "title": "最近的活動快照",
          "description": "最近一次重新整理中，最近看到的感測器。",
          "emptyTitle": "沒有最近的活動快照",
          "emptyDescription": "請使用「感測器」>「即時檢視」，即時監控感測器的活動。"
        },
        "noWarnings": "沒有 RF Bridge 感測器的警告。",
        "warningGroups": {
          "mappingPending": "尚不清楚開/關",
          "modeBlocked": "模式已封鎖",
          "suppressed": "已抑制",
          "needsReview": "需要檢查",
          "noTriggerAnchor": "沒有觸發錨點",
          "anomaly": "異常",
          "override": "覆寫",
          "sliceEmpty": "切片為空",
          "codeEvidence": "代碼證據"
        }
      },
      "live": {
        "title": "即時感測器活動",
        "description": "此抽屜開啟期間的即時感測器觸發。",
        "emptyTitle": "尚無即時感測器活動",
        "emptyDescription": "在此抽屜開啟期間觸發感測器，活動就會顯示在這裡。"
      },
      "importExport": {
        "exportTitle": "匯出",
        "exportDescription": "下載目前已配對的感測器，或診斷快照。",
        "exportSensors": "匯出感測器",
        "downloadDiagnostics": "下載診斷資訊",
        "importTitle": "匯入",
        "importDescription": "請選擇感測器的 JSON 檔案，並在套用之前先驗證。",
        "chooseJson": "選擇感測器 JSON",
        "validateImport": "驗證匯入",
        "previewTitle": "預覽／套用",
        "previewDescription": "檢查傳入的變更，並選擇如何套用。",
        "safe": "安全",
        "duplicates": "重複",
        "conflicts": "衝突",
        "addSafe": "新增安全項目",
        "replaceConflicts": "取代衝突項目",
        "fullReplace": "完整取代",
        "fullReplaceWarning": "完整取代會移除並取代現有的感測器。",
        "applyImport": "套用匯入",
        "noPreviewTitle": "尚無匯入預覽",
        "noPreviewDescription": "請選擇檔案並驗證它，以預覽變更。",
        "table": {
          "nameId": "名稱／ID",
          "type": "類型",
          "action": "動作",
          "reason": "原因"
        },
        "backup": {
          "title": "備份",
          "description": "匯出已配對的 RF 感測器，或下載診斷快照。"
        },
        "restore": {
          "title": "還原",
          "description": "請選擇感測器的 JSON 檔案，並在套用變更之前先驗證。"
        },
        "noPreview": "尚無匯入預覽。"
      },
      "diagnostics": {
        "emptyTitle": "尚未載入診斷資訊",
        "emptyDescription": "請使用重新整理或下載，以載入最新的診斷快照。",
        "snapshotSummary": "快照摘要",
        "snapshotDescription": "Home Assistant 環境和 RF Bridge 快照的總計。",
        "generated": "產生時間",
        "haVersion": "HA 版本",
        "python": "Python",
        "timeZone": "時區",
        "totalSensors": "感測器總數",
        "uniqueCodes": "不重複的 RF 代碼",
        "dominantCodes": {
          "title": "主要的 RF 代碼"
        },
        "sensorSummary": "感測器診斷摘要",
        "sensorSummaryDescription": "目前有警告群組的已配對感測器。",
        "anomalies": "異常",
        "codeEvidence": "代碼證據",
        "sliceEmpty": "切片為空",
        "downloadTitle": "下載／原始診斷資訊",
        "downloadDescription": "下載快照，或檢視原始的診斷酬載。",
        "downloadJson": "下載診斷資訊 JSON",
        "rawJson": "原始診斷資訊 JSON",
        "snapshot": {
          "title": "快照摘要"
        },
        "warnings": {
          "title": "感測器警告"
        },
        "dominantCodesDescription": "目前診斷快照中最常被觀察到的 RF 代碼。",
        "noDominantCodes": "此快照中沒有主要的 RF 代碼。",
        "showingTopCodes": "顯示最常見的 RF 代碼。",
        "anomalyReview": {
          "title": "異常檢查",
          "description": "檢查看起來與已配對的感測器有關，但不是受信任觸發代碼的 RF 代碼。",
          "empty": "沒有未解決的 RF 異常。",
          "unresolved": "未解決",
          "associated": "已關聯",
          "dismissed": "已忽略",
          "doesNotTrigger": "不會觸發警報",
          "associateNonTriggering": "關聯為不會觸發",
          "dismiss": "忽略",
          "restore": "還原",
          "unassociate": "取消關聯",
          "markAsBattery": "標記為電池",
          "markAsTamper": "標記為防拆",
          "autoEvidenceNote": "自動證據只會標記可能的伴隨或狀態代碼。防拆或狀態的種類，必須手動確認，或由明確的裝置證據確認。RF Bridge 無法偵測電量不足。",
          "seenInLastActivations": "在最近 {{total}} 次被接受的啟動中，出現過 {{count}} 次"
        }
      },
      "detail": {
        "selectTitle": "選擇感測器",
        "selectDescription": "從清單中挑選一個感測器，即可在此檢視。",
        "summary": "摘要",
        "summaryDescription": "管理感測器的身分和覆寫的中繼資料。",
        "name": "名稱",
        "nameHelp": "在面板中顯示的名稱",
        "userTypeOverride": "使用者類型覆寫",
        "userTypeOverrideHelp": "選用的手動覆寫。保持未設定，即可維持推斷的行為。",
        "useInferredType": "使用推斷的類型",
        "sensorId": "感測器 ID",
        "effectiveType": "有效的類型",
        "userType": "使用者類型",
        "inherited": "繼承",
        "inferredType": "推斷的類型",
        "managedZone": "受管的區域",
        "managedOrigin": "受管的來源",
        "confidence": "信賴度",
        "created": "建立時間",
        "saveChanges": "儲存變更",
        "resetChanges": "重設變更",
        "alarmRouting": "警報路由",
        "alarmRoutingDescription": "警報管道目前如何評估此感測器。",
        "alarmState": "警報狀態",
        "currentArmMode": "目前的設防模式",
        "triggerPathNow": "目前的觸發路徑",
        "blockReason": "封鎖原因",
        "noTriggerContext": "沒有啟動中的觸發情境",
        "blocked": "已封鎖",
        "notBlocked": "未封鎖",
        "recognition": "辨識",
        "recognitionDescription": "目前的觸發權限和辨識的健康狀態。",
        "recognitionMode": "辨識模式",
        "triggerGate": "觸發閘門",
        "totalAttempts": "嘗試總數",
        "recognizedBursts": "已辨識的突發訊號",
        "suppressionRatio": "抑制比例",
        "lastSuppressedReason": "上次抑制的原因",
        "triggerCapableCodes": "具備觸發能力的代碼",
        "triggerCapableHelp": "允許觸發此感測器的代碼",
        "associatedOnlyCodes": "僅關聯的代碼",
        "associatedOnlyHelp": "已擁有但不是初始觸發錨點的代碼",
        "stateLearning": "狀態學習",
        "stateLearningDescription": "門的狀態桶、語意和轉換證據。",
        "stateKind": "狀態種類",
        "learningStatus": "學習狀態",
        "semanticMapping": "語意對應",
        "mappingReady": "對應已就緒",
        "mappingSource": "對應來源",
        "transitions": "轉換",
        "longIdleResolutions": "長時間閒置的解析",
        "bucketA": "訊號 A",
        "bucketAHelp": "目前的狀態桶 A",
        "bucketB": "訊號 B",
        "bucketBHelp": "目前的狀態桶 B",
        "seedBucketA": "種子桶 A",
        "seedBucketAHelp": "初始的 A 側配對種子",
        "seedBucketB": "種子桶 B",
        "seedBucketBHelp": "初始的 B 側配對種子",
        "noStateTitle": "沒有持續的狀態模型",
        "noStateDescription": "此感測器目前沒有提供持續的狀態模型。",
        "diagnosticsSummary": "診斷摘要",
        "diagnosticsSummaryDescription": "對更深層執行階段訊號的簡單摘要。完整的細項在「診斷」中。",
        "anomaliesDetected": "偵測到的異常",
        "recognitionSuppressions": "辨識的抑制",
        "sliceEmptyCount": "切片為空的次數",
        "advancedDiagnostics": "進階診斷",
        "availableInDiagnostics": "可在「診斷」中查看",
        "viewDiagnostics": "檢視診斷",
        "codes": "代碼",
        "codesDescription": "唯讀的所有權和觸發代碼群組。",
        "primarySignatureCodes": "主要／簽章代碼",
        "primarySignatureHelp": "主要的所有權錨點",
        "baseline": "基準",
        "baselineHelp": "已擁有的基準代碼",
        "triggerCapable": "具備觸發能力",
        "triggerCapableInitialHelp": "初始觸發錨點",
        "secondaryAssociated": "次要／關聯",
        "secondaryAssociatedHelp": "已擁有的非觸發代碼",
        "editPairedCodes": "編輯已配對的代碼",
        "actionsDescription": "安全、敏感和危險的維護操作。",
        "safe": "安全",
        "sensitive": "敏感",
        "dangerous": "危險",
        "saveNameType": "儲存名稱／類型",
        "resetLearning": "重設學習",
        "resetLearningAndOverride": "重設學習並清除覆寫",
        "deleteSensor": "刪除感測器",
        "openClosedOverride": "開啟／關閉覆寫",
        "needsBothSides": "需要先有門的 A 側和 B 側",
        "mappingConfidence": "信賴度 {{confidence}} - {{reason}}",
        "unmapped": "未對應",
        "swap": "對調",
        "automatic": "自動",
        "lastSeen": "上次出現",
        "primaryCodes": "主要代碼",
        "secondaryCodes": "次要代碼",
        "acceptedValues": "接受的值"
      },
      "codeList": {
        "none": "無",
        "codes": "代碼",
        "copied": "已複製{{title}}"
      },
      "signature": {
        "title": "編輯已配對的代碼",
        "warning": "簽章變更可能會破壞辨識、使已學習的行為失效，之後可能需要學習重設。",
        "currentSignature": "目前的簽章",
        "currentBaseline": "目前的基準",
        "currentTriggerCodes": "目前具備觸發能力的代碼",
        "proposedSignature": "建議的簽章",
        "added": "已新增",
        "removed": "已移除",
        "validation": "驗證",
        "valid": "簽章看起來有效",
        "invalid": "簽章不能是空的",
        "likelyConflicts": "可能的衝突",
        "exact": "完全相同",
        "overlap": "重疊",
        "acknowledge": "我了解這可能會破壞辨識",
        "typeUpdate": "請輸入 UPDATE 以繼續",
        "saveCodes": "儲存代碼",
        "discardConfirm": "要捨棄未儲存的簽章變更嗎？"
      },
      "time": {
        "never": "從未",
        "none": "無",
        "noRecentActivity": "沒有最近的活動",
        "justNow": "剛剛",
        "secondsAgo": "{{count}} 秒前",
        "minutesAgo": "{{count}} 分鐘前",
        "hoursAgo": "{{count}} 小時前"
      },
      "warnings": {
        "mappingPending": {
          "label": "尚不清楚開/關",
          "description": "此感測器仍需要檢查，RUBISE 才能完全分類其 RF 活動。",
          "effect": "此感測器可能已被辨識，但部分行為可能尚未受到信任。",
          "recommendedAction": "請開啟「感測器」，並檢查感測器的對應。"
        },
        "modeBlocked": {
          "label": "模式已封鎖",
          "description": "此感測器有活動在一個或多個警報模式下被封鎖。",
          "effect": "在不允許該感測器觸發的模式下，活動可能會被忽略。",
          "recommendedAction": "請檢查感測器的模式設定和區域指派。"
        },
        "suppressed": {
          "label": "已抑制",
          "description": "此感測器有活動，目前被 RF Bridge 的安全規則抑制。",
          "effect": "被抑制的活動不會被提升為受信任的觸發。",
          "recommendedAction": "在變更行為之前，請開啟「診斷」並檢查最近的 RF 活動。"
        },
        "needsReview": {
          "label": "需要檢查",
          "description": "此感測器有應該被檢查的已學習行為或中繼資料。",
          "effect": "RUBISE 可能會繼續運作，但此感測器可能沒有被最佳地分類。",
          "recommendedAction": "請開啟「感測器」，並確認感測器的類型、房間和觸發行為。"
        },
        "noTriggerAnchor": {
          "label": "沒有觸發錨點",
          "description": "RUBISE 尚未為此感測器找到受信任的、具備觸發能力的 RF 代碼。",
          "effect": "在學到可靠的代碼之前，此感測器可能無法觸發警報。",
          "recommendedAction": "請正常觸發感測器，或重新配對，讓 RUBISE 可以學到正確的代碼。"
        },
        "common": {
          "whatItMeans": "含義：",
          "effect": "影響：",
          "recommendedAction": "建議的動作："
        },
        "anomaly": {
          "label": "異常",
          "description": "此感測器發出的 RF 代碼，與其正常的已學習行為不符。",
          "effect": "部分代碼可能代表防拆、恢復、狀態或裝置特有的訊號。",
          "recommendedAction": "請檢查「診斷」，並決定額外的代碼應保持為僅關聯，還是在重複的證據之後提升。"
        },
        "override": {
          "label": "覆寫",
          "description": "此感測器有手動設定，會覆寫 RF Bridge 已學習的行為。",
          "effect": "手動選擇的優先順序高於自動學習。",
          "recommendedAction": "如果不再需要此覆寫，請檢查該感測器。"
        },
        "sliceEmpty": {
          "label": "切片為空",
          "description": "RUBISE 無法從最近的 RF 活動中，推導出有用的啟動切片。",
          "effect": "此感測器的學習和診斷，可能只有較少的證據。",
          "recommendedAction": "請再次觸發感測器；如果警告仍然存在，請檢查「診斷」。"
        },
        "codeEvidence": {
          "label": "代碼證據",
          "description": "此感測器有 RF 代碼的證據，但還不夠強，不足以自動提升。",
          "effect": "在重複的活動確認其角色之前，RUBISE 會對該代碼保持謹慎。",
          "recommendedAction": "請正常使用感測器，並檢查該代碼是否應保持為僅關聯。"
        }
      },
      "status": {
        "idle": "閒置",
        "success": "成功",
        "failed": "失敗",
        "duplicate": "重複",
        "latestOutcome": "最近的配對結果",
        "warning": "警告",
        "review": "需要檢查",
        "confirm": "確認"
      },
      "warningFilters": {
        "override": "覆寫",
        "mapping_pending": "尚不清楚開/關",
        "suppressed": "已抑制",
        "mode_blocked": "模式已封鎖",
        "unresolved": "未解決",
        "no_trigger_anchor": "沒有觸發錨點",
        "anomaly": "異常",
        "needs_review": "需要檢查",
        "slice_empty": "切片為空",
        "code_evidence": "代碼證據"
      },
      "sort": {
        "name": "名稱",
        "activity": "活動",
        "type": "類型",
        "created": "建立時間"
      },
      "sensors": {
        "description": "搜尋、篩選和檢查已配對的感測器。",
        "searchPlaceholder": "搜尋名稱、ID 或代碼",
        "type": "類型",
        "warning": "警告",
        "sort": "排序",
        "liveViewOpen": "即時檢視已開啟",
        "resetFilters": "重設篩選條件",
        "filtersActive": "篩選條件已啟用",
        "clearFilters": "清除篩選條件",
        "activeSearch": "搜尋：{{value}}",
        "activeType": "類型：{{value}}",
        "activeWarning": "警告：{{value}}",
        "noMatch": "沒有符合目前篩選條件的感測器",
        "noMatchDescription": "請嘗試清除搜尋或警告的篩選條件。",
        "backToSensors": "返回感測器",
        "empty": {
          "title": "尚無已配對的 RF 感測器",
          "description": "開始配對，以學習新的 RF 門、PIR、遙控器或未知的感測器。"
        },
        "details": {
          "triggerCapableCodes": "具備觸發能力的代碼",
          "triggerCapableDescription": "受信任可啟動此 RF 感測器的代碼。",
          "associatedCodes": "關聯的非觸發代碼",
          "associatedDescription": "與此感測器相關的代碼，例如防拆、監督、狀態或未知的次要訊號。這些不會觸發警報。",
          "unresolvedAnomalies": "未解決的異常",
          "noAssociatedCodes": "沒有關聯的非觸發代碼。",
          "noUnresolvedAnomalies": "沒有未解決的異常。"
        },
        "lifecycleRemovedTitle": "已移除的射頻感測器",
        "lifecycleRemovedBody": "RF Bridge 會保留這些記錄，以便安全還原。還原的感測器會維持停用。",
        "lifecycleSuppressedTitle": "已抑制的射頻簽章",
        "lifecycleSuppressedBody": "忘記已抑制的簽章，讓同一個射頻裝置可以再次配對。"
      },
      "pairing": {
        "control": "配對控制",
        "controlDescription": "開始配對時間窗口，並監控其目前的狀態。",
        "window": "配對時間窗口",
        "windowHelp": "預設為 {{defaultSeconds}} 秒。你可以為每個工作階段，選擇介於 {{minSeconds}} 秒到 {{maxSeconds}} 秒之間的時間窗口。",
        "finalizing": "正在完成 - 接受較晚的突發訊號 {{seconds}} 秒",
        "active": "配對進行中 - {{window}} 秒的時間窗口，剩餘 {{remaining}} 秒",
        "notRunYet": "尚未執行過配對。",
        "manualAdd": "手動新增感測器",
        "manualAddDescription": "僅供進階使用的備援，用於直接從已知的代碼新增感測器。",
        "optionalDisplayName": "選用的顯示名稱",
        "typeOverride": "類型覆寫",
        "unknownUnset": "未知／未設定",
        "signatureCodes": "簽章代碼",
        "signaturePlaceholder": "每行一個代碼，或以逗號分隔",
        "signatureHelp": "只新增已擁有的簽章代碼。感測器 ID 會自動產生。",
        "result": "配對結果",
        "resultDescription": "最近的配對結果和已擁有的代碼群組。",
        "diagnostics": "配對診斷",
        "diagnosticsDescription": "勝出者選擇和配對設定檔的摘要。",
        "summaryMode": "模式",
        "summaryWinnerReject": "勝出者／拒絕",
        "summaryCoverage": "涵蓋範圍",
        "summaryMargin": "邊界",
        "stateAnchorPrimaryCodes": "狀態錨點的主要代碼",
        "familyAuxiliaryCodes": "同系列的輔助代碼",
        "companionOnlyCodes": "僅伴隨的代碼",
        "rawPairingProfile": "原始配對設定檔",
        "lastCreated": "上次配對建立了{{sensor}}",
        "lastDuplicate": "上次配對符合現有的感測器。",
        "lastFailed": "上次配對失敗：{{reason}}",
        "pairedWithAuxiliary": "已與輔助代碼配對",
        "pairedAsDoorFamilySensor": "已配對為門系列感測器",
        "pairedAsSimpleSensor": "已配對為簡單感測器",
        "matchedExistingSensor": "符合現有的感測器{{sensor}}",
        "failedGeneric": "配對失敗。",
        "openSensor": "開啟感測器",
        "openExistingSensor": "開啟現有的感測器",
        "pairAnother": "配對另一個",
        "openDiagnostics": "開啟診斷",
        "title": "配對 RF 感測器",
        "description": "開啟臨時的學習時間窗口，並觸發一個 RF 感測器。",
        "disabled": "RF Bridge 已停用時，無法配對。",
        "status": {
          "idle": "閒置",
          "listening": "監聽中",
          "success": "成功",
          "failed": "失敗",
          "duplicate": "重複"
        },
        "profile": {
          "title": "你要配對什麼？",
          "auto": {
            "label": "自動／智慧偵測",
            "description": "RUBISE 會分析 RF 活動，並自動決定最合適的感測器型號。這是預設值，適用於大多數感測器。"
          },
          "doorContact": {
            "label": "門／接點感測器",
            "description": "用於開／關式的感測器，例如門、窗、柵門、抽屜或接點感測器。RUBISE 在將它儲存為受信任的門感測器之前，會要求兩種狀態的證據。"
          },
          "pirMotion": {
            "label": "PIR／移動感測器",
            "description": "用於移動感測器。RUBISE 預期的是重複的移動式啟動，而沒有持續的開／關狀態。"
          },
          "remoteOther": {
            "label": "遙控器／按鈕／其他",
            "description": "用於遙控器、緊急求助按鈕、門鈴、單次性感測器或未知的 RF 裝置。除非你之後檢查它，否則 RUBISE 會避免將它視為門／接點感測器。"
          }
        },
        "instructions": {
          "auto": "使用現有的自動配對邏輯。當你不確定，或感測器有不尋常的 RF 行為時，最為合適。",
          "doorContact": "對於門／接點感測器，請在配對期間完成 3 次完整的開／關循環。每次動作之間請等待 2 到 3 秒，讓 RUBISE 可以清楚地區分狀態。\n\n範例：\n開啟 -> 等待 2-3 秒 -> 關閉 -> 等待 2-3 秒 -> 開啟 -> 等待 2-3 秒 -> 關閉 -> 等待 2-3 秒 -> 開啟 -> 等待 2-3 秒 -> 關閉\n\n請不要只用一次動作來配對門感測器。RUBISE 需要兩種狀態，才能安全地將它作為門／接點感測器使用。",
          "pirMotion": "在配對期間，請多次觸發移動感測器。如果感測器有冷卻時間，請在觸發之間等待幾秒。",
          "remoteOther": "用於遙控器、按鈕、門鈴、緊急求助按鈕，或不代表持續開／關狀態的 RF 裝置。"
        },
        "lastNeedsReview": "上次配對需要檢查：{{reason}}",
        "confirm": {
          "title": "發現新的 RF 感測器",
          "detectedType": "偵測到的類型",
          "expectedProfile": "預期的設定檔",
          "triggerCapableCodes": "具備觸發能力的代碼",
          "nonTriggeringCodes": "僅關聯／非觸發的代碼",
          "stateMapping": "開／關狀態的對應",
          "warnings": "警告"
        },
        "review": {
          "title": "配對需要檢查"
        },
        "validation": {
          "autoMode": "自動模式保持了現有的配對行為。",
          "guidedConfirmRequired": "在儲存之前，請檢查偵測到的 RF 感測器。",
          "doorTwoStateConfirmed": "門／接點的配對，找到了兩種狀態的受信任證據。",
          "pirStatelessTriggerConfirmed": "移動式的配對，找到了可靠的觸發證據。",
          "remoteStatelessTriggerConfirmed": "遙控器／按鈕的配對，找到了可靠的觸發證據。",
          "doorMissingSecondState": "門的配對未完成。RUBISE 只偵測到一種可靠的門狀態，因此沒有將它儲存為受信任的門／接點感測器。",
          "doorSemanticMappingAmbiguous": "門狀態的對應含糊不清。在將它信任為門／接點感測器之前，請確認開啟和關閉的兩側。",
          "doorSecondSideOnlyAnomaly": "門的第二側，只以異常或非觸發證據的形式出現。",
          "doorNoTriggerAnchor": "門的配對沒有找到具備觸發能力的錨點代碼。",
          "pirLooksTwoState": "這看起來更像是門／接點感測器，而不是 PIR 移動感測器。",
          "pirNoReliableTrigger": "PIR 的配對沒有找到可靠的觸發代碼。",
          "remoteLooksTwoState": "這看起來更像是門／接點感測器，而不是遙控器／按鈕裝置。",
          "ownerConflict": "配對找到了似乎屬於另一個感測器的代碼。",
          "duplicateSensor": "配對符合了現有的感測器。",
          "notEnoughEvidence": "配對沒有收集到足夠可靠的 RF 證據。"
        },
        "actions": {
          "tryAgain": "嘗試重新配對",
          "saveAsUnknown": "儲存為未知／無狀態的感測器",
          "saveForReview": "僅儲存以供檢查",
          "confirmSave": "確認儲存",
          "saveAsPirAnyway": "仍儲存為 PIR",
          "saveAsRemoteAnyway": "仍儲存為遙控器／按鈕"
        },
        "lastPendingConfirmation": "上次配對已可確認：{{reason}}",
        "sharedCodesWarning": "也被另一個感測器使用：{{codes}}。這些代碼絕不會觸發此感測器。",
        "openSettings": "開啟 RF 設定",
        "signalsHeard": "收到的訊號：{{count}}",
        "failure": {
          "noSignal": "RUBISE 沒有收到訊號。請檢查 RF 模組是否在線，將感測器移近後再試一次。",
          "tooFew": "RUBISE 沒有收到足夠清楚的訊號。請每隔幾秒觸發感測器一次，共 3 或 4 次，然後再試一次。"
        },
        "doorNow": {
          "question": "門現在是開著還是關著？",
          "help": "這樣 RUBISE 就知道哪個訊號表示開啟，關門就不會被當成開門。",
          "notSure": "不確定",
          "savedOpen": "已儲存：門開著。",
          "savedClosed": "已儲存：門關著。"
        }
      },
      "actions": {
        "startPairing": "開始配對",
        "openSensors": "開啟感測器",
        "openImportExport": "開啟匯入／匯出",
        "openDiagnostics": "開啟診斷",
        "openLiveView": "開啟即時檢視",
        "openSystemSettings": "開啟 RF Bridge 設定",
        "openDiagnosticsFiltered": "開啟診斷",
        "openSensorsFiltered": "開啟感測器",
        "openSensor": "開啟感測器",
        "dismissAllAnomalies": "忽略所有異常",
        "openSettings": "開啟設定"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "對外提供 RF Bridge 二元感測器",
          "description": "為整合式 RF Bridge 感測器，建立 Home Assistant 的 binary_sensor 實體。如果你只希望由 RUBISE 在內部管理 RF 感測器，請將此項關閉。",
          "warningDuplicateAvoidance": "無論如何，RF Bridge 感測器仍在「RF Bridge」分頁中管理。停用對外提供，可避免出現重複的 Home Assistant binary_sensor 列。"
        },
        "title": "RF Bridge 設定",
        "status": {
          "title": "執行階段狀態",
          "description": "整合式執行階段、外部相容性事件的發出、已配對的感測器，以及保留的突發訊號的唯讀狀態。"
        },
        "pairing": {
          "title": "配對與保留",
          "description": "調整學習時間窗口、延遲突發訊號的安全期間，以及診斷突發訊號的容量。"
        },
        "runtime": {
          "title": "執行階段與外部整合",
          "description": "控制整合式輸入、外部相容性事件的發出，以及選用的 Home Assistant 實體。"
        },
        "description": "設定整合式 RF 輸入、外部相容性事件的發出、配對時間窗口，以及保留的診斷容量。"
      },
      "disabled": {
        "title": "RF Bridge 已停用",
        "description": "已儲存的 RF 感測器和診斷資訊仍然可用。配對和即時擷取，需要啟用整合式 RF Bridge 的執行階段。"
      },
      "codeKinds": {
        "batteryLow": "電量不足",
        "tamper": "防拆",
        "supervision": "監督",
        "status": "狀態代碼",
        "unknownSecondary": "未知的次要代碼",
        "other": "其他代碼",
        "associated": "關聯的代碼",
        "trigger": "觸發代碼",
        "unknownCompanion": "未知的伴隨代碼",
        "possibleCompanion": "可能的伴隨代碼",
        "possibleStatusCompanion": "可能的狀態／伴隨代碼",
        "possibleBatteryStatusCompanion": "可能的電池／狀態伴隨",
        "possibleTamperStatusCompanion": "可能的防拆／狀態伴隨"
      },
      "help": {
        "actions": {
          "openPairing": "開啟配對",
          "openSensors": "開啟感測器",
          "openDiagnostics": "開啟診斷",
          "openSystem": "開啟系統設定",
          "openImportExport": "開啟匯入／匯出"
        },
        "registry": {
          "services": "RF Bridge 服務",
          "sensorTypes": "受管的 RF 感測器類型",
          "warningCategories": "診斷警告類別",
          "compatibilityEvents": "選用的相容性事件",
          "anomalyActions": "可用的異常檢查動作",
          "pairingProfiles": "此版本支援的配對設定檔"
        },
        "sections": {
          "setup": {
            "title": "初始設定",
            "points": {
              "1": "在 Home Assistant 中連接並驗證接收器或 ESPHome 橋接。",
              "2": "在系統設定中啟用整合式 RF Bridge。",
              "3": "選擇在移轉期間是否應處理獨立的相容性事件。",
              "4": "避免執行會將同一個訊框擷取兩次的重複權威管道。",
              "5": "開啟診斷，並在開始配對之前，確認觀察資料有送達。"
            },
            "summary": "啟用一個權威的執行階段，並確認 RF 接收乾淨。",
            "intro": "先從硬體接收開始，然後啟用整合式管理器，之後才配對警報感測器。"
          },
          "pairing": {
            "title": "配對指南",
            "points": {
              "1": "門接點：從關閉狀態開始，開始門接點配對，然後開啟和關閉它數次。",
              "2": "PIR：讓它穩定下來，開始 PIR 移動配對，然後製造數次分開的移動啟動。",
              "3": "遙控器：開始遙控器／其他配對，並只重複按下想要的按鈕。",
              "4": "確認之前，請檢查主要的觸發代碼和次要的／狀態證據。",
              "5": "重複的簽章會被拒絕，因為一個 RF 身分無法安全地屬於兩筆記錄。",
              "6": "如果擷取的雜訊太多或含糊不清，請取消並重做，而不要強行對應。"
            },
            "summary": "在有界限的配對時間窗口內，擷取刻意、重複的實體動作。",
            "intro": "在安靜的 RF 環境中，一次配對一個裝置，並使用相符的設定檔。"
          },
          "anomalies": {
            "title": "異常檢查",
            "points": {
              "1": "只關聯已充分了解的防拆、監督或狀態證據。",
              "2": "忽略會隱藏已檢查的異常；它不會讓該代碼具備觸發能力。",
              "3": "當之後的證據顯示某個代碼不屬於該感測器時，請取消關聯該代碼。",
              "4": "在任何模型變更之後，重複進行受控測試。"
            },
            "intro": "異常是尚無法確定地符合所學模型的觀察資料。",
            "summary": "將證據分類或忽略，而不會意外地將它提升為警報觸發。"
          },
          "troubleshooting": {
            "title": "疑難排解",
            "summary": "依序檢查傳輸、所有權、學習和原則，以找出失敗之處。",
            "points": {
              "1": "沒有活動：請驗證接收器的電源、記錄、頻率、通訊協定支援、天線和擷取設定。",
              "2": "配對找不到任何東西：請靠近一點、增加刻意重複的次數，並減少附近的 RF 流量。",
              "3": "重複項目被拒絕：請找出現有的擁有者，而不是建立第二筆記錄。",
              "4": "已辨識但沒有警報：請檢查觸發權限、感測器的啟用狀態、區域、模式和目前的警報狀態。",
              "5": "開啟／關閉狀態錯誤：請重複進行乾淨的方向性測試，並檢查對應的證據。",
              "6": "異常太多：在手動分類代碼之前，請先檢查接收器的雜訊和硬體的擺放位置。"
            },
            "intro": "請從接收器開始，沿著管道向前推進，而不要一次變更多項設定。"
          },
          "esphome": {
            "title": "與 ESPHome 的關係",
            "points": {
              "1": "請使用文件中記載的 RUBISE RF 擷取服務，或支援的事件橋接。",
              "2": "請將機密資料保存在 ESPHome／Home Assistant 的設定中，絕不要放在 RF 診斷資訊或匯出檔中。",
              "3": "燒錄之前，請先驗證產生的 ESPHome YAML，並在啟用警報區域之前測試接收。"
            },
            "summary": "ESPHome 可以傳輸 RF 觀察資料；RUBISE 仍是辨識的權威。",
            "intro": "ESPHome 接收器可以將擷取的資料提供給 Home Assistant 和 RUBISE，而不需要擁有警報決策權。"
          },
          "what": {
            "title": "RF Bridge 的作用",
            "summary": "將常見的 433 MHz 感測器，連接到 RUBISE 受管的警報管道。",
            "points": {
              "1": "可用於相容的門接點、PIR 移動感測器、遙控器，以及類似的單向 RF 裝置。",
              "2": "RF 通常沒有驗證，而且是單向的。請將它視為警報輸入，而不是身分的證明。",
              "3": "RF Bridge 不會取代使用者、區域、模式、感測器管理器或警報狀態機。"
            },
            "intro": "整合式 RF Bridge 會接收無線電觀察資料、將突發訊號分組、辨識已配對的裝置，並發出標準化的感測器活動。"
          },
          "sensorManagement": {
            "title": "管理 RF 感測器",
            "points": {
              "1": "已配對的 RF 感測器記錄，儲存辨識和學習的中繼資料。",
              "2": "感測器管理器的記錄，控制名稱、類型、啟用狀態、區域和警報行為。",
              "3": "選用的 Home Assistant binary_sensor 只是為了方便而投射的結果，而不是 RF 的唯一真實來源。",
              "4": "刪除或停用其中一層，並不表示其他每一層也已被移除。"
            },
            "summary": "了解已配對的 RF 記錄、受管的感測器和 HA 實體之間的差異。",
            "intro": "RF Bridge 註冊表擁有無線電身分；感測器管理器擁有面向警報的設定。"
          },
          "edgeCases": {
            "title": "重要的邊緣情況",
            "points": {
              "1": "一個實體動作通常會產生許多重複的訊框；突發訊號的抑制是預期之中的。",
              "2": "電池或監督的訊框，可能在沒有使用者動作的情況下抵達。",
              "3": "遺失的關閉訊框，可能讓投射的接點狀態過時，直到下一次觀察為止。",
              "4": "識別碼重疊的兩個裝置，不得被指派衝突的所有權。",
              "5": "干擾、重放、干擾訊號或電池耗盡，可能會妨礙可靠的接收。"
            },
            "intro": "簡單的 RF 裝置有真實的限制，設定無法完全消除。",
            "summary": "請為重複的訊框、電池訊息、干擾和單向的狀態不確定性預做準備。"
          },
          "security": {
            "title": "安全與隱私",
            "points": {
              "1": "請不要將 RF 遙控器或感測器，作為敏感的撤防授權的唯一身分因素。",
              "2": "請透過 RUBISE 一般的授權管道，使用 PIN、標籤或其他受管的憑證。",
              "3": "絕不要在螢幕截圖或公開的記錄中，發布原始的 RF 代碼、憑證、PIN 或家庭的簽章。",
              "4": "限制相容性事件的暴露，並保護 Home Assistant、MQTT、ESPHome 和網路的存取。",
              "5": "請保留一份經過測試的備份，並在信任新的對應之前，檢查不尋常的 RF 活動。"
            },
            "intro": "大多數低成本的 433 MHz 感測器，並不提供強大的驗證或機密性。",
            "summary": "請將 RF 視為可被觀察、可被重放的輸入，並將敏感的證據排除在日常介面之外。"
          },
          "frequency": {
            "title": "433 MHz 相容性",
            "summary": "僅憑頻率，並不保證通訊協定相容。",
            "points": {
              "1": "購買硬體之前，請先確認裝置的頻率和當地的無線電法規。",
              "2": "加密、滾動碼、雙向或專有的產品，可能無法被學習。",
              "3": "範圍取決於天線、牆壁、干擾、電池和接收器的擺放位置。"
            },
            "intro": "接收器必須支援實體感測器所產生的調變和通訊協定。"
          },
          "zonesModes": {
            "title": "區域與設防模式",
            "points": {
              "1": "配對之後，請將受管的感測器指派到預期的區域。",
              "2": "請有意識地決定，在每個設防模式中包含或排除該區域。",
              "3": "使用即時活動和受控的設防測試，驗證完整的路徑。"
            },
            "summary": "先進行辨識；目前的警報原則決定後果。",
            "intro": "有效的 RF 啟動，可能被區域和模式的設定刻意封鎖。"
          },
          "architecture": {
            "title": "資料如何抵達 RUBISE",
            "intro": "RUBISE 將無線電傳輸與辨識和警報授權分開。",
            "points": {
              "1": "接收器擷取一個訊框，而受信任的整合會轉送標準化的觀察資料。",
              "2": "RF Bridge 將重複的訊框分組為突發訊號，並將它們與已擁有的已配對感測器比對。",
              "3": "已辨識的事件會進入感測器管理器，並在那裡套用區域和模式原則。",
              "4": "原始 RF 訊框不得直接呼叫警報轉換，也不得繞過受管的感測器管道。"
            },
            "summary": "接收器到 ESPHome 或整合，然後是辨識、感測器管理器和警報邏輯。"
          },
          "testing": {
            "title": "安全測試檢查清單",
            "points": {
              "1": "讓警報保持已撤防，並確認接收器看得到實體裝置。",
              "2": "配對一個裝置，並驗證其名稱、類型和簽章所有權。",
              "3": "使用即時活動，測試每個預期的狀態或移動啟動。",
              "4": "確認伴隨／狀態的流量沒有被標記為具備觸發能力。",
              "5": "指派正確的區域，並驗證它已包含在預期的設防模式中。",
              "6": "在準備好授權的撤防方式下，執行受控的設防測試。"
            },
            "intro": "成功的無線電擷取本身，並不是端對端的警報測試。",
            "summary": "逐層驗證接收、辨識、原則和警報行為。"
          },
          "diagnostics": {
            "title": "診斷與警告",
            "points": {
              "1": "「尚不清楚開/關」和「沒有觸發錨點」，表示學習尚未完成。",
              "2": "「模式已封鎖」表示辨識成功，但警報原則阻止了觸發。",
              "3": "「已抑制」通常表示重複的突發訊號，或不會觸發的伴隨流量。",
              "4": "「需要檢查」、異常和代碼證據，需要由人刻意去解讀。",
              "5": "可以為了支援而下載診斷資訊，但請將該檔案視為敏感的家庭中繼資料。"
            },
            "summary": "在不暴露家中原始訊號的情況下，檢視證據、抑制和原則的阻擋原因。",
            "intro": "診斷會說明辨識的品質，以及觀察資料為什麼成為或沒有成為啟動。"
          },
          "sensorBehavior": {
            "title": "感測器行為與學習",
            "points": {
              "1": "主要代碼辨識在刻意配對期間所學到的啟動證據。",
              "2": "次要代碼可以代表電池、防拆、監督、狀態或未知的伴隨流量。",
              "3": "學習會隨著乾淨、重複的真實世界觀察而改善。",
              "4": "只有在證據過時，或刻意的硬體變更有需要時，才重設學習。"
            },
            "summary": "重複的觀察，會將觸發證據與電池、防拆和監督的流量區分開來。",
            "intro": "許多 RF 感測器會傳送數個相關的代碼；並非每個已擁有的代碼都應該啟動警報。"
          },
          "doorMapping": {
            "title": "門的開啟與關閉對應",
            "summary": "門的狀態需要可信的方向性證據。",
            "points": {
              "1": "在配對期間，請進行刻意的開啟和關閉週期，並避免移動其他 RF 裝置。",
              "2": "「尚不清楚開/關」表示 RUBISE 能辨識此感測器，但不知道哪個訊號表示開啟。",
              "3": "請不要憑單一觀察，就手動強制設定狀態對應。",
              "4": "在依賴開啟／關閉歷程記錄之前，請在即時活動中測試兩種轉換。"
            },
            "intro": "已配對的接點可能在 RUBISE 還不確定哪個觀察代表開啟或關閉之前，就被辨識出來。"
          },
          "importExport": {
            "title": "匯入、匯出和還原",
            "summary": "在套用 registry 變更之前先驗證。",
            "points": {
              "1": "在重大的 RF 註冊表維護之前先匯出。",
              "2": "驗證匯入，並檢查安全的、重複的和衝突的簽章。",
              "3": "「僅新增安全項目」是保守的預設；「取代衝突項目」和「完整取代」需要刻意檢查。",
              "4": "匯入並不能取代還原之後受控的實體測試。"
            },
            "intro": "匯出會保留已配對感測器的設定，以供移轉和還原；匯入可能與目前的所有權衝突。"
          },
          "binarySensors": {
            "title": "選用的 Home Assistant 二元感測器",
            "points": {
              "1": "這些實體會鏡像受管的 RF 狀態，而且是選用的。",
              "2": "將它們關閉，並不會停用 RUBISE 內部的 RF 辨識。",
              "3": "請不要將投射出來的實體，作為重複的警報來源回饋到 RUBISE。"
            },
            "intro": "RUBISE 可以為整合式 RF 感測器建立 HA 的 binary_sensor 實體。",
            "summary": "為儀表板和自動化提供已辨識的狀態，而不建立第二條警報路徑。"
          },
          "triggerAuthority": {
            "title": "所有權與觸發權限",
            "points": {
              "1": "配對證明這些代碼屬於同一筆 RF 感測器記錄。",
              "2": "能夠觸發的代碼，是受啟動證據支持的較小子集。",
              "3": "不會觸發的伴隨代碼，可能會更新診斷資訊，而不發出啟動。",
              "4": "感測器的啟用狀態、區域包含、設防模式、略過和警報狀態仍然適用。"
            },
            "summary": "已辨識的代碼，不會自動被允許觸發。",
            "intro": "關聯並不授予觸發權限。RUBISE 需要明確學到的觸發證據，以及一般的警報原則。"
          },
          "compatibility": {
            "title": "外部相容性事件",
            "summary": "為自動化和其他整合，發布經過驗證的整合式 RF 活動。",
            "points": {
              "1": "只有在受信任的自動化或整合需要公開的事件規範時，才啟用發出。",
              "2": "事件名稱保持穩定：rf_bridge_burst、rf_bridge_frame、sensor、battery 和配對結果。",
              "3": "每個發出的事件，都帶有整合式來源的標記和標準化的欄位。",
              "4": "請將 RF 的值和感測器識別碼，視為私人的家庭遙測資料。"
            },
            "intro": "外部相容性事件是選用的、僅輸出的事件。RUBISE 絕不會將外部觸發的 rf_bridge_* 事件，視為 RF 的輸入。"
          },
          "advanced": {
            "title": "進階模式和服務參考",
            "points": {
              "1": "請使用服務進行受控的擷取、配對、匯出／匯入、開機公告和學習重設。",
              "2": "服務呼叫仍會驗證酬載，並通過 RF Bridge 管理器。",
              "3": "除非你已擷取並驗證實體的行為，否則請避免手動編輯簽章。"
            },
            "summary": "只有在一般的引導式工作流程不足時，才使用低階工具。",
            "intro": "進階模式會顯示證據和維護控制項；它不會放寬警報的安全規則。"
          }
        },
        "backToOverview": "返回總覽",
        "context": {
          "what": {
            "title": "剛開始使用 RF Bridge？",
            "description": "在配對之前，請先檢視架構、初始設定和安全界線。"
          },
          "openGuide": "開啟相關指南",
          "diagnostics": {
            "title": "將警告轉化為安全的動作",
            "description": "使用證據和異常檢查，而不提升不確定的 RF 代碼。"
          },
          "pairing": {
            "title": "以刻意的測試順序來配對",
            "description": "查看各種感測器專屬的配對步驟、預期的擷取，以及重複項目的處理。"
          },
          "sensorManagement": {
            "title": "了解所有權和觸發權限",
            "description": "了解已配對的記錄、受管的感測器、區域、模式和選用的 HA 實體有何不同。"
          },
          "importExport": {
            "title": "備份，而不匯入不安全的衝突",
            "description": "檢視驗證、合併策略，以及 RF 匯出包含的內容。"
          },
          "settings": {
            "title": "設定整合式執行階段",
            "description": "從這個專屬的設定檢視中，啟用 RF 處理、相容性事件、Home Assistant 實體和配對保留。"
          }
        },
        "safetyTitle": "安全界線",
        "snapshot": {
          "paired": "已配對的 RF 感測器",
          "binarySensors": "HA 二元感測器",
          "runtime": "整合式執行階段",
          "compatEvents": "舊版事件的發出",
          "bursts": "已儲存的診斷突發訊號",
          "externalEvents": "獨立事件的相容性"
        },
        "loading": "正在載入 RF Bridge 指南⋯",
        "jumpLabel": "跳到 RF Bridge 說明區段",
        "title": "RF Bridge 設定與安全指南",
        "snapshotTitle": "目前的安裝快照",
        "snapshotUnavailable": "即時的 RF Bridge 快照無法使用",
        "loadFailed": "無法載入說明檢視。",
        "snapshotUnavailableHelp": "指南仍然可用。無法載入執行階段的中繼資料，而且沒有變更任何 RF 行為。",
        "snapshotDescription": "來自目前 RF Bridge 註冊表、保護隱私的計數和開關。這裡絕不會顯示原始的 RF 代碼。",
        "failureIsolation": "RF Bridge 的配對、辨識和警報運作不受影響。請重試指南，或繼續使用其他分頁。",
        "description": "了解 433 MHz 裝置如何連到 RUBISE、如何安全地配對感測器、如何解讀診斷資訊，以及如何在不削弱警報保護的情況下進行測試。",
        "safetySummary": "原始 RF 訊框不得繞過 RF Bridge 的配對和辨識管理器。配對辨識的是所有權；一般的感測器管理器、區域、模式和警報檢查，仍會決定事件是否可以觸發。",
        "eventsOutputOnly": "這些事件僅供送出。RUBISE 不會回應其他系統觸發的 rf_bridge_* 事件。",
        "eventField": "欄位",
        "eventFieldType": "類型",
        "eventFieldRequired": "必填"
      },
      "errors": {
        "codeOwnedByOtherSensor": "這些 RF 代碼中有一個已屬於另一個感測器，因此沒有儲存。請開啟該感測器，或重新配對。"
      }
    },
    "esphome": {
      "title": "ESPHome 管理器",
      "yamlBuilder": "YAML 建構器",
      "devices": "受管的裝置",
      "managedDevices": "受管的 ESPHome 裝置",
      "discoveryResults": "探索結果",
      "relay": "繼電器",
      "stateChecker": "狀態檢查器",
      "alarmPanel": "警報面板",
      "manager": {
        "intro": "新增已連接到 Home Assistant 的 ESPHome 裝置，指派其 RUBISE Home Alarm 的角色，並檢視為它們產生的、角色專屬的服務。",
        "discoveryHint": "探索是選擇加入的。偵測到的裝置，在你新增它們之前絕不會被管理。",
        "discovering": "探索中⋯",
        "discover": "探索 ESPHome",
        "reloadBridge": "重新載入橋接",
        "addManually": "手動新增",
        "noManagedDevices": "尚無受管的 ESPHome 裝置。請使用探索，或手動新增裝置。",
        "discoveryIntro": "ESPHome 裝置是從 Home Assistant 的裝置／實體註冊表中偵測到的。角色的推斷很保守；儲存之前，請檢查或覆寫角色。",
        "noDiscoveryResults": "找不到 ESPHome 裝置。你仍然可以使用其 ESPHome 節點／服務前綴，手動新增裝置。",
        "availableEntities": "可用的實體",
        "alreadyManaged": "已受管",
        "addDevice": "新增受管的 ESPHome 裝置",
        "editDevice": "編輯受管的 ESPHome 裝置",
        "fingerprint": {
          "actions": {
            "diagnostics": "診斷",
            "refresh": "重新整理狀態",
            "openBuilder": "開啟韌體建構器",
            "openStage2": "開啟第 2 階段韌體",
            "reviewUnprotected": "檢查未受保護的模式"
          },
          "permission": {
            "enabled": "已啟用",
            "disabled": "已停用",
            "unknown": "未驗證"
          },
          "registration": {
            "ready": "已註冊",
            "unknown": "未驗證",
            "pending": "註冊待處理"
          },
          "labels": {
            "readinessReason": "就緒狀態",
            "actionRegistration": "必要的動作",
            "haPermission": "HA 動作權限",
            "lastManifest": "上次韌體資訊清單"
          },
          "stage": "第 {{stage}} 階段",
          "grow": {
            "ready": "已初始化",
            "unknown": "未驗證",
            "failed": "初始化失敗"
          },
          "methods": {
            "unknown": "未回報",
            "enhanced_github": "增強版 GitHub",
            "native_two_flash": "原生兩次燒錄",
            "unprotected_native": "未受保護的原生",
            "enhanced_local_copy": "增強版本機副本"
          },
          "notObserved": "未觀察到",
          "readiness": {
            "unknown": "就緒狀態未知"
          },
          "refreshing": "正在重新整理指紋狀態…",
          "statusRefreshed": "指紋就緒狀態已重新整理。",
          "title": "指紋的安全性和就緒狀態",
          "openingBuilder": "正在開啟已連結的韌體定義…",
          "statusRefreshFailed": "無法重新整理指紋就緒狀態。",
          "builderUnavailable": "沒有確切的 YAML 建構器定義，連結到此讀卡機。",
          "help": "ESPHome 管理器負責韌體和實體模組的安全性。憑證管理負責使用者綁定和錄入。"
        },
        "modern": {
          "notLinked": "未連結",
          "relayTransport": {
            "healthy": "健康",
            "disconnected": "已中斷連線",
            "unknown": "未觀察到探測",
            "transport_unconfirmed": "傳輸未確認",
            "application_error": "Home Alarm 路由無法使用"
          },
          "groups": {
            "credential_reader": "憑證讀卡機",
            "relay": "繼電器",
            "alarm_panel": "警報面板",
            "other": "其他裝置",
            "state_checker": "狀態檢查器"
          },
          "availability": {
            "online": "在線上",
            "unavailable": "無法使用",
            "waiting": "等待中"
          },
          "actions": {
            "details": "詳細資料",
            "copy": "複製",
            "testReader": "測試讀卡機",
            "more": "更多動作",
            "toggle": "啟用或停用{{name}}"
          },
          "sections": {
            "removed": "已移除的裝置",
            "suppressed": "已抑制的探索"
          },
          "discovery": {
            "reachable": "可連線",
            "unknownRole": "角色未知",
            "prefixConflict": "前綴衝突",
            "noLiveEntities": "沒有即時實體",
            "addressConflict": "HA 位址衝突",
            "resolveFirst": "請先在 HA 中解決",
            "cleanupCandidate": "HA 清理候選項",
            "identityChanged": "節點身分已變更",
            "conflictHelp": "RUBISE 不會自動重新連結它。請先在 Home Assistant 中，解決衝突的 ESPHome 項目。"
          },
          "drawer": {
            "overview": "總覽",
            "diagnostics": "診斷",
            "entities": "實體",
            "services": "服務",
            "navigation": "裝置詳細資料"
          },
          "labels": {
            "role": "角色",
            "state": "狀態",
            "origin": "來源",
            "availability": "可用狀態",
            "entities": "實體",
            "services": "服務",
            "node": "ESPHome 節點",
            "lastEvent": "上次事件",
            "lastProbe": "上次探測",
            "haDevice": "Home Assistant 裝置",
            "capabilities": "功能",
            "profile": "角色設定檔",
            "probeResult": "探測結果",
            "readerChannel": "讀卡機通道",
            "relayTransport": "繼電器傳輸",
            "credentialClass": "憑證類別",
            "inputs": "憑證輸入",
            "lastActivity": "上次安全活動",
            "lastProbeSuccess": "上次成功的探測",
            "bootAnnouncement": "開機公告",
            "transport": "原生 API 傳輸",
            "synchronization": "狀態同步",
            "pendingReboot": "待處理的重新啟動原因",
            "recoveryLevel": "還原退避層級"
          },
          "manual": "手動",
          "deviceCountOne": "1 個裝置",
          "deviceCount": "{{count}}個裝置",
          "unknownNode": "未知的節點",
          "outgoingServices": "Home Assistant 到 ESPHome",
          "navigation": "ESPHome 管理器檢視",
          "incomingServices": "ESPHome 到 Home Alarm",
          "health": {
            "online": "已連接到 Home Assistant。",
            "fingerprintReady": "指紋讀卡機已就緒。",
            "disabled": "裝置在 RUBISE 中已停用。",
            "waiting": "正在等待已連結實體的狀態。",
            "fingerprintAction": "指紋安全性需要注意。",
            "firmwareAction": "指紋韌體需要注意。",
            "unavailable": "目前沒有可用的已連結實體。"
          },
          "subtitle": "{{count}}個受管裝置",
          "copied": "已複製到剪貼簿。",
          "sectionHelp": {
            "removed": "已從探索中排除。",
            "discovered": "在 Home Assistant 中找到的候選項。",
            "suppressed": "自動重新探索已被封鎖。"
          },
          "entitySummary": "{{count}}個已連結的 Home Assistant 實體",
          "notObserved": "重新啟動後尚未觀察到",
          "noEntities": "沒有連結任何 Home Assistant 實體。",
          "serviceCount": "{{incoming}} 個傳入 · {{outgoing}} 個傳出",
          "copyFailed": "無法複製到剪貼簿。",
          "noOutgoingServices": "此角色沒有傳出的服務。",
          "noIncomingServices": "此角色沒有傳入的服務。",
          "noFingerprint": "此讀卡機未宣告指紋功能。",
          "noReaderDiagnostics": "此裝置角色沒有讀卡機專屬的診斷資訊。",
          "bootAnnouncement": {
            "pending": "待處理",
            "received": "已接收"
          },
          "synchronization": {
            "pending": "待處理",
            "ready": "就緒",
            "unavailable": "無法使用",
            "unknown": "未觀察到"
          },
          "transportHealthySyncUnavailable": "傳輸健康，但狀態同步無法使用。",
          "form": {
            "role": "角色",
            "chooseRole": "選擇角色",
            "deviceLabel": "裝置標籤",
            "haDeviceId": "HA 裝置 ID",
            "noBuilderLink": "沒有建構器連結",
            "bridgeBehavior": "橋接行為",
            "credentialReader": "憑證讀卡機",
            "entityIds": "已連結的實體 ID",
            "suggestedRole": "建議的角色：{{role}}。",
            "node": "ESPHome 節點／服務前綴",
            "builderModule": "已連結的 YAML 建構器模組",
            "deviceLabelHelp": "僅顯示在 Home Alarm 中的易記名稱。",
            "roleRequired": "儲存之前，請選擇受管裝置的角色。",
            "nodeHelp": "用於建立服務名稱，例如 node_alarm_state_update。",
            "roleHelp": "控制產生的傳入和傳出服務設定檔。",
            "haDeviceIdHelp": "選用的註冊表裝置 ID。可用時，探索會自動填入。",
            "entityIdsHelp": "選用的、以逗號分隔的實體，用於情境和未來的功能推斷。",
            "builderModuleHelp": "僅為選用的關聯。建構器的 YAML 和即時裝置的管理，仍保持獨立。",
            "bridgeBehaviorHelp": "傳入的 ESPHome 設防和撤防服務，使用一般的 Home Assistant 警報路徑，並搭配提供的密碼或 PIN。它們絕不會繞過 PIN 或鎖定的檢查。"
          },
          "purge": {
            "title": "清除{{name}}",
            "resetSecurity": "重設模組安全性",
            "keepSecurityHelp": "若不重設，模組會保持鎖定。RUBISE 會保留其密碼，以便重新加入該模組。",
            "deleteSlot": "刪除單一範本插槽",
            "deleteAll": "刪除所有指紋範本",
            "warning": "永久刪除此 ESPHome 設定。此化身的指紋憑證會被立即撤銷。硬體清理會在可能時立即執行，而如果該裝置離線，則會針對確切的已除役裝置保持待處理。"
          },
          "confirm": {
            "restore": "要還原{{name}}嗎？",
            "rediscovery": "要允許重新探索{{name}}嗎？",
            "remove": "要將{{name}}從 ESPHome 管理器移除嗎？其 RUBISE 服務和衍生的憑證權限會被撤銷，但歷程記錄會被保留，而且裝置可以以停用狀態還原。"
          },
          "feedback": {
            "reloaded": "ESPHome 橋接已重新載入。",
            "purged": "受管的 ESPHome 裝置已清除。",
            "enabled": "裝置已啟用，並已重新載入橋接。",
            "disabled": "裝置已停用，並已重新載入橋接。",
            "rediscoveryAllowed": "再次允許自動重新探索。",
            "saved": "受管的 ESPHome 裝置已儲存，並已重新載入橋接。",
            "discoveryFound": "探索找到{{count}}個 ESPHome 裝置候選項。",
            "excluded": "受管的 ESPHome 裝置已排除，並已重新載入橋接。",
            "restored": "受管的 ESPHome 裝置已以停用狀態還原。",
            "operationFailed": "ESPHome 管理器的操作沒有完成。重試之前，請重新整理裝置狀態。",
            "partialFailure": "設定已儲存，但後續的操作仍在待處理或已失敗。請檢查裝置狀態並重試。"
          },
          "deviceCount_one": "{{count}}個裝置",
          "subtitle_one": "{{count}}個受管裝置"
        },
        "relay": {
          "labels": {
            "actionPermission": "HA 動作權限",
            "expectedFirmware": "預期的韌體",
            "observedFirmware": "觀察到的韌體",
            "connection": "解析出的連線",
            "connectionEvidence": "連線證據",
            "lastIngressResult": "上次輸入的結果",
            "actionRegistered": "RF 動作已註冊",
            "lastIngress": "上次接受的 RF 輸入",
            "ingressCounts": "輸入已接收／已接受／已拒絕"
          },
          "actions": {
            "regenerateV3": "產生新韌體",
            "openBuilder": "開啟繼電器韌體建構器"
          },
          "health": {
            "applicationError": "原生 API 的往返運作正常，但整合式 RF 路由無法使用。",
            "firmwareUpdateRequired": "此裝置的韌體對目前版本的 RUBISE 來說太舊，因此它傳送的內容都無法送達。"
          }
        }
      },
      "help": {
        "title": "說明",
        "required": "必要",
        "optional": "選用",
        "sensitive": "敏感",
        "roles": {
          "alarm_panel": {
            "title": "警報面板",
            "description": "接收即時狀態和原則更新，並透過 RUBISE 一般的安全管道，要求設防、撤防、憑證、配對和緊急意圖的鍵盤／顯示器裝置。"
          },
          "title": "受管的角色",
          "state_checker": {
            "title": "狀態檢查器",
            "description": "接收警報狀態、觸發、感測器、配對和 SOS 更新的顯示器或 LED 狀態裝置。Home Assistant 仍是權威。"
          },
          "relay": {
            "title": "RF 接收器橋接",
            "description": "接收原始或標準化的 RF 感測器活動，並轉送到 RUBISE。此角色不是通用的實體警報器、閃光燈或輸出繼電器控制器。"
          }
        },
        "copyExample": "複製範例",
        "builder": {
          "title": "YAML 建構器",
          "description": "YAML 建構器會為所選的開發板、顯示器和 RUBISE 角色，建立受支援的起始設定和服務規範。",
          "limit": "它不是 ESPHome Dashboard、編譯器或燒錄工具。請在你的 ESPHome 安裝中驗證產生的 YAML，將機密資料保存在 ESPHome 的 secrets 中，編譯它，並在依賴它之前測試真實的硬體。",
          "supportedRoles": "支援的角色",
          "supportedBoards": "支援的開發板預設",
          "generatorVersion": "產生器規範版本",
          "guideline": "請將產生的 YAML 視為可運作的範例，而不是唯一受支援的設計。ESPHome 管理器的價值在於其通訊協定：透過原生 API 的、以角色為基礎的服務、依服務簽章探索、狀態與原則同步、連線檢查，以及 RUBISE 的指令安全性。實作相同服務的、經過調整或手寫的 YAML，同樣受到支援。"
        },
        "copySuccess": "範例已複製。",
        "direction": {
          "deviceToRubise": "裝置到 RUBISE",
          "rubiseToDevice": "RUBISE 到裝置"
        },
        "manager": {
          "title": "受管的裝置",
          "description": "「受管的裝置」將已在 Home Assistant 中註冊的 ESPHome 節點，連接到 RUBISE 的角色。角色控制 RUBISE 註冊和呼叫哪些節點範圍的服務。",
          "discovery": "探索只會提出候選項。新增裝置之前，請檢查節點前綴和角色；角色的推斷刻意保持保守。變更自訂 YAML 服務之後，請重新載入橋接。"
        },
        "troubleshooting": {
          "title": "疑難排解",
          "item2": "沒有狀態更新：請傳送 status_ping、確認裝置已啟用且在線上，然後檢查 ESPHome 和 Home Assistant 的記錄。",
          "item3": "指令被拒絕：請閱讀 command_result；檢查警報狀態、模式可用性、PIN 原則、權限和鎖定。",
          "item1": "缺少服務：請驗證節點前綴、角色、產生的 API 服務、橋接的重新載入，以及 Home Assistant 的動作權限。",
          "item4": "RF 活動被忽略：請確認 RF 接收器的角色，並傳送有效的原始訊框，或完整的標準化感測器事件。",
          "item7": "說明中的範例已過時：請使用此處顯示的確切執行階段服務清單，並附上安全診斷資訊，回報結構描述的版本。",
          "item6": "產生的 YAML 不再通過驗證：請比對 ESPHome 版本的變更並重新產生，然後再次執行 ESPHome 的驗證和編譯。",
          "item5": "顯示器或鍵盤的行為不正確：請將產生的開發板、顯示器、旋轉、尺寸、腳位和觸控／按鍵矩陣設定，與真實的硬體比對。"
        },
        "openBuilder": "開啟 YAML 建構器",
        "availableRoles": "適用的角色",
        "limitations": {
          "title": "目前的限制",
          "item1": "ESPHome 管理器不會編譯、燒錄、更新或還原 ESPHome 韌體。",
          "item3": "RF 接收器角色，並不提供通用的實體警報輸出繼電器規範。",
          "item2": "角色探索和硬體推斷只是建議，不是接線或功能的證明。",
          "item4": "自訂 YAML 和第三方元件仍由管理員負責，並且可能隨 ESPHome 的版本而改變。",
          "item5": "服務被接受，只確認 RUBISE 處理了某項要求；它不能證明實體的顯示器、蜂鳴器、讀卡機或繼電器動作正確。",
          "item6": "fingerprint_delete_all 可能被產生的警報面板 YAML 宣告為本機的相容性掛鉤，但 RUBISE 目前不會透過受管的執行階段規範呼叫它。"
        },
        "testing": {
          "title": "安全測試流程",
          "step1": "保留一條可運作的還原路徑，並備份已部署的 YAML。",
          "step4": "在測試控制項之前，請使用 status_ping 並檢查回傳的狀態。",
          "step2": "燒錄之前先驗證並編譯；警告並不是硬體的證明。",
          "step3": "確認 Wi-Fi、原生 API、加密、OTA 和時間同步。",
          "step5": "在警報已撤防、且沒有進行中的事件時，一次測試一個授權的動作。",
          "step6": "在實際的裝置上，驗證 command_result、歷程記錄、PIN 鎖定行為、重新連線行為和實體輸入。"
        },
        "filterRole": "依角色篩選服務",
        "setup": {
          "title": "完整的設定教學",
          "step1": "安裝 ESPHome，並將 ESPHome 整合新增到 Home Assistant。",
          "step4": "在燒錄裝置之前，請在你的 ESPHome 安裝中驗證並編譯 YAML。",
          "step2": "建立 YAML 建構器模組，選擇角色和支援的硬體，然後產生 YAML。",
          "step3": "檢查替換項、腳位、顯示器接線、API 加密、OTA 驗證和 Wi-Fi 機密資料。",
          "step7": "重新載入 ESPHome 橋接，並確認預期的節點範圍服務存在於 Home Assistant 的開發者工具中。",
          "step5": "將裝置新增到 Home Assistant，並在它呼叫 RUBISE 服務時，啟用「允許裝置執行 Home Assistant 動作」。",
          "step6": "開啟「受管的裝置」，探索或新增節點，驗證其服務前綴，並指派相符的角色。",
          "step8": "請先測試狀態同步，然後在警報已撤防、並使用一般的授權憑證下，測試指令。"
        },
        "serviceReference": {
          "title": "完整的服務參考",
          "description": "服務的範圍限於 ESPHome 節點。請將 <NODE> 替換為已設定的服務前綴。裝置到 RUBISE 的服務由 RUBISE 註冊；RUBISE 到裝置的服務，則必須由裝置的 YAML 宣告。"
        },
        "filterDirection": "依方向篩選服務",
        "pinPolicies": "外部平台的 PIN 原則",
        "copyError": "無法複製範例。",
        "custom": {
          "title": "變更產生的或自訂的 YAML",
          "warning": "請重新產生到另一個獨立的檔案，並在取代已部署的 YAML 之前比對變更。每次 ESPHome 版本、開發板、框架、腳位、元件或服務結構描述變更之後，請重新驗證並編譯。",
          "description": "我們鼓勵你調整產生的 YAML，或為其他開發板、顯示器、鍵盤、版面配置或額外的感測器，編寫你自己的 YAML。請讓節點前綴、服務金鑰、欄位名稱和欄位類型，與此執行階段參考保持一致：這是 RUBISE 所依賴的。重寫時，請保留或重新實作產生的還原和指紋保護邏輯。"
        },
        "noFields": "此服務沒有酬載欄位。",
        "sync": {
          "title": "狀態、原則和結果的同步",
          "authority": "設防和撤防的要求，會進入一般的 RUBISE 指令路徑。在裝置收到指令結果之前，PIN 權限、鎖定、模式可用性、觸發狀態規則和全域設防狀態保護，都會被強制執行。",
          "description": "裝置的狀態探測，會要求 RUBISE 回傳目前的警報狀態，而對警報面板而言，還包括目前的指令／PIN 原則。狀態檢查器和警報面板的更新，攜帶的是後端的快照，而不是建立第二個警報狀態機。"
        },
        "contract": {
          "device_policy_sync": "將目前的 PIN 要求和外部平台的原則，傳送到警報面板。",
          "state_sync": "要求即時的後端狀態快照；警報面板也會接收指令原則的同步。",
          "intent_pipeline": "將鍵盤、憑證、配對、SOS 或脅迫的意圖，導向對應的 RUBISE 工作流程。",
          "sensor_pipeline": "將有效的原始 RF 訊框或標準化的感測器活動，透過適當的 RUBISE 感測器管道處理。",
          "device_feedback": "回傳後端的指令結果，讓裝置可以顯示已接受、已拒絕、已鎖定或錯誤的回饋。",
          "event_or_state_update": "將後端權威的事件或狀態快照，傳送到裝置。送達失敗不會改變警報狀態。",
          "pairing_event": "為已設定的 RUBISE 配對工作流程，發布配對訊號；它不會直接建立警報感測器。",
          "command_result": "執行一般的 RUBISE 警報指令管道，並在支援時，將結構化的指令結果回傳給發起的受管裝置。"
        },
        "unavailable": "ESPHome 說明暫時無法使用。受管的裝置和 YAML 建構器仍然可用。",
        "nativeApiNotice": "RUBISE 的 ESPHome 模組使用 Home Assistant 的原生 ESPHome API。這些受管的服務規範不需要 MQTT。",
        "description": "為 RUBISE 設定 ESPHome 裝置、了解每個受管的角色，並使用完整的原生 API 服務參考。",
        "acceptedValues": "接受的值"
      },
      "gpioPlanner": {
        "resolve": "解決衝突／重新套用建議",
        "planning": "規劃中…",
        "applied": "已套用無衝突的 GPIO 規劃。",
        "insufficient": "所選的模組需要更多的 GPIO；請檢查回報的指派。",
        "capacity": "{roles} 已沒有安全的 GPIO。請停用某個模組、減少鍵盤的大小，或在下方設定較大的開發板。",
        "risky": "有風險的腳位：{details}。",
        "unverified": "未經驗證的開發板腳位：{details}。",
        "extendedTitle": "我使用的開發板有額外的 GPIO",
        "extendedHelp": "允許在所選的傳統 ESP32 設定檔之外，手動輸入 GPIO0–GPIO99。這不允許重複的非匯流排接線，或已知電氣上無效的指派。",
        "auto": "自動選擇",
        "custom": "自訂指派",
        "shared": "{source}；共用的 {bus} 匯流排線。",
        "displayEnable": "啟用顯示器",
        "displayHelp": "對於僅有按鈕、僅有憑證，或無顯示器的面板，請停用此項。",
        "ledEnable": "啟用狀態 LED",
        "ledHelp": "當面板沒有獨立或 RGB 的狀態指示燈時，請停用此項。",
        "addButton": "新增實體按鈕",
        "buttonLimit": "最多八個按鈕。每一次完成的長按，在放開時只會執行一個持續時間的動作。",
        "press": "按下（少於 3 秒）",
        "hold3": "按住 3–5 秒",
        "hold5": "按住 5–10 秒",
        "hold10": "按住 10 秒或更久",
        "moveUp": "上移按鈕",
        "moveDown": "下移按鈕",
        "removeButton": "移除按鈕"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "時脈／SCK",
          "reset": "重設／RST",
          "cs": "晶片選擇／SDA",
          "clockHelp": "必要的 RC522 SPI 時脈。",
          "mosiHelp": "控制器輸出到讀卡機。",
          "misoHelp": "讀卡機輸出到控制器。",
          "resetHelp": "選用。IRQ 通常保持不連接。",
          "csHelp": "RC522 上標示為 SDA 的腳位，是 SPI 晶片選擇，而不是 I²C 的 SDA。"
        },
        "spi": {
          "title": "RC522 SPI 匯流排",
          "useBoardDefaults": "使用此開發板建議的 SPI 腳位",
          "custom": "自訂 SPI 模式：必須選擇時脈、MOSI 和 MISO。",
          "resolved": "依所選的開發板解析：時脈 {clk}、MOSI {mosi}、MISO {miso}。",
          "unknownBoard": "此自訂開發板沒有已知的 SPI 預設值。請關閉開發板預設值，並選擇全部三個 SPI 腳位。"
        },
        "enable": "啟用 RC522 RFID/NFC 讀卡機",
        "powerWarning": "RC522 只能使用 3.3 V 供電。接到 5 V 可能會損壞讀卡機。",
        "description": "RC522 需要完整的 SPI 匯流排。時脈、MOSI 和 MISO 預設來自所選的開發板設定檔。"
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "已複製",
          "copyYaml": "複製 YAML",
          "copyKey": "複製金鑰",
          "download": "下載",
          "title": "產生的 YAML",
          "downloadStageOne": "下載第 1 階段",
          "downloadStageTwo": "下載第 2 階段",
          "copyStageOne": "複製第 1 階段 YAML",
          "copyStageTwo": "複製第 2 階段 YAML",
          "stageOneTitle": "第 1 階段：輪替模組密碼",
          "savedApiKey": "此 YAML 已儲存的 API 加密金鑰",
          "stageTwoTitle": "第 2 階段：以新密碼重新連線",
          "stageTwoLocked": "請確認第 1 階段已完成，以顯示並啟用第 2 階段。",
          "stageOneAck": "我已成功燒錄第 1 階段，並保留了產生的密碼。",
          "savedApiKeyHelp": "此金鑰與此建構器模組一起儲存，並在重新產生此 YAML 時重複使用。",
          "stageTwoHelp": "請第二個燒錄此檔案。它使用相同產生的密碼，不會嘗試再次輪替。",
          "stageOneHelp": "請先燒錄此檔案。它會以目前或出廠的密碼連線，並寫入新產生的密碼。"
        },
        "localTo": "到",
        "consider": "請考慮：",
        "meta": {
          "noManualFiles": "沒有手動檔案",
          "oneFlash": "1 次韌體燒錄",
          "passwordBinding": "密碼綁定",
          "twoFlashes": "2 次韌體燒錄",
          "stockEsphome": "原版 ESPHome 元件",
          "manualCopy": "手動複製元件",
          "offlineCompile": "本機複製之後可離線",
          "noModuleIdentity": "沒有模組身分檢查",
          "firstCompileInternet": "首次編譯需要網際網路",
          "enhanced": "密碼與位址綁定"
        },
        "default": "建議的預設值",
        "title": "指紋模組的安全性",
        "methods": {
          "native": {
            "title": "原生 ESPHome 的兩次燒錄保護",
            "risk": "兩次燒錄都是必要的。遺失產生的密碼，或略過第 2 階段，可能會使模組無法存取。",
            "body": "使用原版 ESPHome。第 1 階段會變更模組密碼；第 2 階段以相同的密碼重新連線，並移除變更密碼的指令。"
          },
          "unprotected": {
            "title": "未受保護的原生相容模式",
            "body": "使用原版、以插槽為基礎的指紋操作，只需一次燒錄，且不需要外部元件。",
            "risk": "通訊成功並不代表能辨識原本的實體模組。具有相符已錄入插槽的相容替代品，可能會被接受。"
          },
          "github": {
            "title": "來自固定 GitHub 版本的增強保護",
            "risk": "首次編譯需要存取 GitHub。該版本是固定的，只有在你刻意選擇較新的版本時才會改變。",
            "body": "貼上一份 YAML，燒錄一次。ESPHome 會從不可變的版本下載 RUBISE 獨立的指紋元件。連線之後，RUBISE 會佈建並驗證隨機的模組密碼和位址。"
          },
          "local": {
            "title": "來自本機元件副本的增強保護",
            "risk": "你必須保持本機副本的完整，並在選擇較新的元件通訊協定時手動更新它。",
            "body": "使用相同的增強元件，在你手動將五個元件檔案複製到 ESPHome 的 components 資料夾之後，不需要線上編譯的相依性。"
          }
        },
        "localFiles": "目的地必須完全包含：",
        "localIntro": "複製僅含元件的版本，或複製",
        "nativeWarning": "請在第 2 階段之前完成第 1 階段。兩個產生的檔案共用同一個密碼。請妥善保存；RUBISE 絕不會在診斷資訊中印出它。"
      },
      "builder": {
        "addModule": "新增模組／裝置",
        "addModuleHeading": "新增 ESPHome 模組",
        "cancel": "取消",
        "close": "關閉",
        "configureRc522": "設定 RC522",
        "copied": "已複製！",
        "copySecrets": "複製 secrets.yaml",
        "currentGenerator": "目前的產生器",
        "definitionValid": "定義有效",
        "definitionValidWarnings": "定義有效，但有警告",
        "delete": "刪除",
        "deleteConfirm": "要刪除{{name}}嗎？",
        "downloadSecrets": "下載 secrets.yaml",
        "duplicate": "複製",
        "edit": "編輯",
        "editModule": "編輯 ESPHome 模組",
        "empty": "尚無硬體模組。新增繼電器、狀態檢查器、警報面板或憑證讀卡機模組，以產生第一份 ESPHome YAML。",
        "expandedHint": "目前接線預覽的展開檢視。",
        "generate": "產生",
        "generatedSecrets": "產生的 secrets.yaml",
        "generatedSecretsHelp": "此檔案包含主要 YAML 所引用的機密名稱的明文值。請將這些項目放入 ESPHome 的 secrets.yaml，或將它們合併到現有的檔案中。",
        "intro": "從已儲存的模組定義，建構 Home Alarm 的硬體 YAML。繼電器、狀態檢查器、警報面板和憑證讀卡機的產生，共用此建構器流程。",
        "moduleDeleted": "模組已刪除。",
        "moduleLabel": "模組標籤",
        "moduleLabelHelp": "顯示在此面板中、已儲存的建構器名稱；它同時也會作為易記名稱、slug 和機密名稱預設值的來源。",
        "moduleType": "模組類型",
        "moduleTypeHelp": "選擇硬體的角色。繼電器、狀態檢查器、警報面板和憑證讀卡機，重複使用相同的建構器流程，但只顯示相符的控制項。",
        "needsConfiguration": "需要設定",
        "noYamlUntilValid": "在驗證通過之前，不會顯示任何 YAML。ESPHome 的編譯仍在 Home Assistant 之外進行。",
        "notValidated": "尚未驗證",
        "save": "儲存",
        "saving": "儲存中…",
        "scaffold": "骨架",
        "scaffoldOnly": "在 v1 中，此類型的 YAML 產生僅為骨架。",
        "toolbarHint": "此建構器會驗證設定和產生的結構，但不會在 Home Assistant 內編譯 ESPHome。",
        "validate": "驗證",
        "validationBlocked": "定義驗證阻擋了產生。",
        "validationPassed": "定義驗證已通過。ESPHome CLI 的驗證和編譯是分開的檢查。",
        "validationWarnings": "定義驗證已通過，但有警告。ESPHome CLI 的驗證和編譯是分開的檢查。",
        "wiringPreview": "接線預覽",
        "zoomTip": "提示：在這裡使用瀏覽器縮放或雙指縮放，可以很好地檢查緊密的走線細節。",
        "guidelineTitle": "產生的 YAML 只是起點",
        "guidelineNotice": "它依產生的樣子就能運作，但請將它視為參考指引，並依你自己的硬體和需求加以調整。真正的價值在於 ESPHome 管理器的通訊協定：它能找到任何保留節點前綴及其角色之服務名稱和欄位的 ESPHome 裝置，讓它與警報保持同步、檢查其連線，並讓其指令通過 RUBISE 一般的安全檢查。「說明」列出了每項服務。"
      },
      "ui": {
        "actionButtons": "動作按鈕",
        "activeBuzzer": "有源蜂鳴器",
        "activeBuzzerSounder": "有源蜂鳴器／聲音提示",
        "advanced": "進階",
        "advancedPathBoardsNotListed": "適用於上方未列出之開發板的進階路徑。請輸入確切的 ESPHome 開發板 ID。",
        "alarmPanelWiringGuide": "警報面板接線指南",
        "alarmPanelWiringPreview": "警報面板接線預覽",
        "allListedLevelsEmittedExactly": "列出的每個等級都會依所選原樣輸出。NONE 會關閉韌體記錄；DEBUG、VERBOSE 與 VERY_VERBOSE 另外會以 115200 鮑率開啟 UART 序列記錄。",
        "allowedControlledBenchSetupBut": "可用於受控測試，但強烈不建議，因為備用存取點開啟期間，範圍內的任何人都可以連線。",
        "allowedControlledBenchSetupBut2": "可用於受控測試，但強烈不建議。",
        "alwaysRequirePinLocally": "一律要求在本機輸入 PIN",
        "anyInputCapableGpioChoose": "可自選任何支援輸入的 GPIO。將此 ESP32 腳位連接到指紋模組的 TX 接點。",
        "anyOutputCapableGpioChoose": "可自選任何支援輸出的 GPIO。將此 ESP32 腳位連接到指紋模組的 RX 接點。",
        "apiEncryptionKeyCopied": "API 加密金鑰已複製。",
        "apiEncryptionKeyGeneratedSave": "API 加密金鑰已產生。請儲存模組，讓它保留在此 YAML 中。",
        "apiEncryptionKeyValue": "API 加密金鑰值",
        "apiSecretName": "API 機密名稱",
        "arduinoDefaultAlarmPanelCredential": "警報面板、憑證讀取器與健康檢查的建置預設使用 Arduino，但若需要嘗試其他框架，可以變更。",
        "armingRepeatInterval": "設防重複間隔",
        "assignManagedSensor": "分配受管理的感測器",
        "backendStillValidatesEveryCommand": "後端仍會驗證每個指令；此選項只決定實體面板何時在本機要求確認。",
        "backlightGpio": "背光 GPIO",
        "base64Hint": "ESPHome 需要由 32 個隨機位元組產生的 base64 值。",
        "beepDuringArmingCountdown": "設防倒數期間嗶聲",
        "beepDuringTrigger": "警報觸發時嗶聲",
        "beepSensorEvents": "感測器事件時嗶聲",
        "beepStateChanges": "狀態變更時嗶聲",
        "bindEachLed": "將每個 LED 輸出分配給一個受管理的 RUBISE 感測器。這會取代先前固定的 {{first}}、{{second}} 等命名。",
        "blueLed": "藍色 LED",
        "boardIdHint": "請將 ESPHome 開發板 ID 與框架分開選擇。繼電器預設使用 ESP-IDF；警報面板、憑證讀取器與健康檢查使用 Arduino。",
        "boardPreset": "開發板預設",
        "boardSpiDefaults": "使用開發板預設的 SPI 值",
        "builderGeneratesEsphomeMatrixKeypad": "產生器以 ESPHome 的 matrix_keypad 與 key_collector 建置。若按下 2 回傳 4，或按下 A 回傳 *，表示行與列接反了。",
        "buzzerBeepDuration": "蜂鳴器嗶聲長度",
        "buzzerSignalGpio": "蜂鳴器訊號 GPIO",
        "buzzerVoltage": "蜂鳴器電壓",
        "chooseHomeAlarmManagedSensor": "選擇應點亮此 LED 的受管理 RUBISE 感測器。",
        "clearGpios": "清除 GPIO",
        "clockFormat": "時鐘格式",
        "colorTag": "顏色標籤",
        "columnsFirst": "先列後行",
        "columnsFirst2": "先列後行",
        "commandFeedbackWakeDuration": "指令後的喚醒時間",
        "commonAnodeShownFourthLed": "共陽極僅顯示為 LED 的第四個腳位。電源接線與共用線路刻意不繪製。",
        "commonCathodeShownFourthLed": "共陰極僅顯示為 LED 的第四個腳位。接地接線與共用線路刻意不繪製。",
        "compactDashboardLayoutEnabledLarger": "感測器群組較多時，面板會啟用精簡版面。",
        "connectPn532Sck": "連接到 PN532 模組的 SCK。",
        "connectorOrder": "接頭順序",
        "connectorOrderCurrently": "目前的接頭順序為 {{order}}。",
        "connectorOrderPreviewNote": "接頭順序：{{order}} · 預覽使用產生器中目前選擇的 GPIO。",
        "connectorShort": "接頭：{{order}}",
        "controlsSmallClockShownGenerated": "控制產生之警報面板螢幕上顯示的小時鐘。",
        "copied": "已複製！",
        "copy": "複製",
        "copyFailedSelectTextCopy": "複製失敗。請選取文字後手動複製。",
        "credentialOutput": "憑證輸出",
        "credentials": "憑證",
        "currentlyDisabled": "目前已停用",
        "customBoardHasNoKnown": "此自訂開發板沒有已知的預設 SPI 值。請選擇全部三個匯流排腳位。",
        "customSpiStored": "自訂 SPI 匯流排腳位會儲存在此面板的定義中。",
        "dedicatedPn532ChipSelectPin": "PN532 專用的晶片選擇（chip select）腳位。",
        "defaultBackendBehaviorRequiresPin": "除非 RUBISE 另有設定，否則後端預設要求輸入 PIN 才能撤防。",
        "defaultOneBeepPerSecond": "預設情況下，面板等待或設防期間每秒嗶一聲。",
        "defaultPathLowCurrentActive": "適用於低耗電有源蜂鳴器的預設路徑，可直接由 3.3 V GPIO 驅動。",
        "definitionValidationFoundIssues": "定義驗證發現了問題。",
        "definitionValidationPassed": "定義驗證通過。",
        "deviceSlug": "裝置簡稱",
        "disabled": "已停用",
        "disabledBecauseSetupApOpen": "已停用，因為設定存取點處於開放狀態。",
        "discreteLedCount": "個別 LED 數量",
        "display": "顯示螢幕",
        "displayBacklight": "顯示螢幕背光",
        "displayDisabled": "顯示螢幕已停用",
        "displayI2cAddress": "顯示螢幕 I2C 位址",
        "displayPreset": "顯示螢幕預設",
        "displayReset": "顯示螢幕重設",
        "displayUpdateInterval": "顯示螢幕重新整理間隔",
        "displayedHomeAssistantUsedFallback": "顯示在 Home Assistant 中，並用於備用設定存取點的名稱。",
        "displayedHomeAssistantUsedSetup": "顯示在 Home Assistant 中，並用於設定存取點的標籤。",
        "eachLedSlotBindsOne": "每個 LED 位置分配給一個受管理的感測器。可以同時點亮多個 LED。",
        "editMs": "以毫秒編輯",
        "editSeconds": "以秒編輯",
        "effectiveMatrixMapping": "實際矩陣對應",
        "enableActiveBuzzerSounder": "啟用有源蜂鳴器／聲音提示",
        "enableAs608GrowFingerprintReader": "啟用 AS608 / Grow 指紋讀取器",
        "enableMatrixKeypad": "啟用矩陣鍵盤",
        "enablePhysicalActionButtons": "啟用實體動作按鈕",
        "enablePn532NfcReaderSpi": "啟用 PN532 NFC 讀取器（SPI）",
        "enabledDefaultPanelSoundsAlive": "預設啟用，讓面板在警報觸發時能被聽見。",
        "enabledLedChannels": "已啟用的 LED 通道",
        "enablesDetailedFingerprintComponentMessages": "當記錄等級為 DEBUG 或更詳細時，開啟指紋元件的詳細訊息。所選記錄等級仍具決定性；若讀取器使用 GPIO1/GPIO3，這兩個腳位仍會保留。",
        "encryptedApiKeyEsphome2026": "以 API 金鑰加密（ESPHome 2026.9 或更新版本）",
        "esp32ControllerOutputPn532Mosi": "ESP32 控制器到 PN532 模組 MOSI 的輸出。",
        "espIdfDefaultRelayBuilds": "繼電器建置預設使用 ESP-IDF。",
        "espIdfDefaultsCanVery": "ESP-IDF 預設值對於臨界的 OLED 接線可能太短。當顯示螢幕回應 NACK 或偶爾回報錯誤時，請使用 10 ms 或 13 ms。",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API 加密需要由恰好 32 個隨機位元組產生的 base64。",
        "esphomeDefault50khz": "ESPHome 預設值（50 kHz）",
        "esphomeDeviceBuilderOlderThan": "僅在你的 ESPHome Device Builder 低於 2026.9 且不支援 OTA 加密時使用。密碼可驗證更新，但韌體會以未加密方式傳送，且 ESPHome 2026.9+ 會警告這會浪費快閃記憶體與 RAM。已執行加密韌體的裝置在此模式下，需要先從 2026.9+ 的建置器安裝（或透過 USB 燒錄），舊版建置器才能更新它。",
        "esphomeFrameworkDefault": "ESPHome／框架預設值",
        "esphomeManagerCompatibility": "ESPHome Manager 相容性",
        "esphomeNodeNameHaService": "ESPHome 節點名稱。HA 服務前置詞使用底線而非連字號。",
        "esphomeNodeNameKeepLowercase": "ESPHome 節點名稱。請使用小寫字母與連字號。",
        "esphomeNodeNameLowercaseLetters": "ESPHome 節點名稱。請使用小寫字母、數字與連字號。",
        "esphomeReportsDisplayCommunicationFailed": "若 ESPHome 回報與顯示螢幕通訊失敗，請先使用預設值或 50 kHz，在 I2C 掃描記錄中確認位址，然後檢查 SDA/SCL 接線與上拉電阻。",
        "esphomeSecretsYamlReferences": "使用 ESPHome 的 secrets.yaml 參照",
        "expandPreview": "展開預覽",
        "expandTimingLedBehaviorControls": "展開以查看 LED 時序與行為控制。預設為隱藏，讓常見接線保持清楚。",
        "expandedViewDisplayBusPer": "顯示螢幕匯流排與各感測器 LED 輸出的展開檢視。",
        "expandedViewEsp32RelayBoard": "ESP32 繼電器與射頻接收器接線的展開檢視。",
        "expandedViewKeypadDisplayLeds": "鍵盤、顯示螢幕、LED、蜂鳴器與選用模組走線的展開檢視。",
        "fingerprintReader": "指紋讀取器",
        "fingerprintSensing": "指紋偵測",
        "fingerprintStartupDiagnostics": "啟動時指紋診斷",
        "fingerprintUartBaudRate": "指紋讀取器 UART 鮑率",
        "fingerprintWorkflow": "已開啟指紋流程「{{action}}」。安裝前請檢查產生的韌體。",
        "fingerprintWorkflowStage": "已開啟階段 {{stage}} 的指紋流程「{{action}}」。請檢查、下載並安裝醒目標示的韌體階段。",
        "firmwareUpdatesApiEncryptionKey": "韌體更新使用 API 加密金鑰，因此傳輸是加密的，不需要另外的 OTA 密碼。需要 ESPHome Device Builder 2026.9 或更新版本。若裝置仍執行由低於 2026.9 的 ESPHome 建置的韌體，建置器不會向它傳送加密更新：請先以 2026.9+ 的建置器用舊模式安裝一次，然後切換回一般模式。",
        "firstKeypadWiresInterpretedColumns": "鍵盤前面的導線以列讀取，其餘以行讀取。",
        "firstKeypadWiresInterpretedRows": "鍵盤前面的導線以行讀取，其餘以列讀取。",
        "followRubiseBackendPolicy": "遵循 RUBISE 後端原則",
        "framework": "框架",
        "friendlyDeviceName": "裝置顯示名稱",
        "future": "未來",
        "generatedPanelServicesMatchAlarm": "產生的面板服務對應 alarm_panel 角色：alarm_state_update、alarm_triggered、sensor_activity、pairing、command_result、live command_policy_update，以及送出的 arm/disarm/keypad_intent 呼叫。警報面板使用 Home Assistant 中的 ESPHome API 服務，而非 MQTT。",
        "generatedServicesMatchCredentialReader": "產生的服務對應 credential_reader 角色：標準輸入 credential_scan，以及相關的讀取器回饋、登錄、辨識與狀態服務。此裝置絕不發布設防或撤防指令，也絕不在本機授權憑證。",
        "generationBlockedValidation": "產生被驗證阻擋。",
        "genericSensorType": "一般",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 是常見 ESP32 繼電器建置的建議預設值。高於 GPIO39 的腳位會顯示以供規劃，但 ESP32 的驗證會將其阻擋。",
        "gpioAssignments": "GPIO 分配",
        "gpioNumber": "GPIO 編號",
        "greenLed": "綠色 LED",
        "ground3v3OtherCommonReturn": "接地、3V3 與其他共用回路刻意省略，讓接線保持易讀。",
        "groundReturnShownPinoutRouted": "接地／回路僅顯示在腳位配置中。接線預覽只繪製訊號路徑。",
        "howLongDisplayStaysAwake": "狀態變更或重新連線後，顯示螢幕保持喚醒的時間。",
        "howLongEachSensorLed": "活動後每個感測器 LED 亮起的時間。",
        "howLongPairingSuccessDuplicate": "配對成功、重複或失敗的訊息保持可見的時間。",
        "howLongSensorActivityStays": "感測器活動在螢幕上保持可見的時間。",
        "howLongStartupScreenStays": "通電後歡迎畫面保持可見的時間。",
        "howLongStartupStatusLed": "通電後歡迎狀態與 LED 自我測試保持作用的時間。",
        "howManyPerSensorLeds": "此面板應為每個感測器控制幾個 LED。",
        "i2cAddress": "I2C 位址",
        "i2cBusSpeed": "I2C 匯流排速度",
        "i2cDisplayHeader": "I2C 顯示螢幕標頭",
        "i2cTimeout": "I2C 逾時",
        "inputFeedbackWakeDuration": "輸入後的喚醒時間",
        "integratedHomeAlarmRfBridge": "內建 RUBISE RF Bridge",
        "keep0DoNotWant": "若心跳流量不應喚醒面板的顯示螢幕，請保持為 0。",
        "keypad": "鍵盤",
        "keypadConnectorStatus": "鍵盤接頭順序已設為 {{order}}。實際列：{{rows}}。實際行：{{columns}}。",
        "keypadDisabled": "鍵盤已停用",
        "keypadRecommendedDefaults": "建議預設值：A = 設防（在家）、B = 設防（離家）、C = 清除輸入、D = 撤防。# 鍵可確認撤防，* 鍵可清除已輸入的 PIN。",
        "keypadSize": "鍵盤尺寸",
        "keypadTransposedHint": "若按鍵看起來接反了，請變更上方的接頭順序開關，而不是手動重寫每個腳位。",
        "keypadWithSize": "{{size}} 鍵盤",
        "label": "標籤",
        "ledCommandDuration": "指令時 LED 亮起時間",
        "ledCommandFeedback": "指令確認 LED",
        "ledDuringPairing": "配對 LED",
        "ledHeartbeatDuration": "心跳時 LED 亮起時間",
        "ledHoldDuration": "LED 保持時間",
        "ledPairingResult": "配對結果 LED",
        "ledSelfTestDuration": "LED 自我測試時間",
        "ledSensorEventDuration": "感測器事件時 LED 亮起時間",
        "ledSensorEvents": "感測器事件 LED",
        "ledSlotCount": "LED 位置數量",
        "ledStartupSelfTest": "啟動時 LED 自我測試",
        "ledStateHeartbeat": "狀態心跳 LED",
        "ledStateUpdates": "狀態更新 LED",
        "ledTriggeredAlarm": "警報觸發 LED",
        "ledType": "LED 類型",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "舊版 OTA 密碼（低於 2026.9 的 ESPHome Device Builder）",
        "lengthEachOffBeepPulse": "每次嗶聲的長度。",
        "loggerLevel": "記錄等級",
        "lowCurrent33vActive": "3.3 V 低耗電有源蜂鳴器通常可直接由 ESP32 GPIO 驅動，但請先檢查電流消耗。",
        "lowerValuesMakeKeypadPresses": "較低的值會讓按鍵更快出現在螢幕上，代價是更頻繁的重繪。",
        "lowerValuesRedrawOledMore": "較低的值會更頻繁地重繪 OLED，更快反映變更。",
        "managedSensor": "受管理的感測器",
        "managedSensorLabelsComeHome": "受管理感測器的標籤來自 RUBISE。電源與接地已省略，讓訊號路徑保持易讀。",
        "managedSensorLedMap": "受管理感測器 LED 對應",
        "manualBoardId": "手動開發板 ID",
        "mapsOneGpioOutputOne": "將 GPIO 輸出分配給受管理感測器的活動指示。",
        "matrixColumns": "行：{{pins}}",
        "matrixRows": "列：{{pins}}",
        "milliseconds": "毫秒",
        "moduleDuplicated": "模組已複製一份。",
        "moduleSaved": "模組已儲存。",
        "mostGrowCompatibleReaders57600": "大多數相容 Grow 的讀取器使用 57600。僅在讀取器文件指明其他速率時才變更。",
        "mostSmallOleds0x3cTry": "大多數小型 OLED 使用 0x3C；若面板沒有回應，請嘗試 0x3D。",
        "mustLeast8CharactersUsed": "若使用，至少需要 8 個字元。",
        "n100khzStandardMode": "100 kHz – 標準模式",
        "n10khzConservativeOledDefault": "10 kHz – 適用於 OLED 的保守值",
        "n10khzTroubleshootingLongWires": "10 kHz – 疑難排解／長導線",
        "n10msRecommendedEspIdfOled": "10 ms – 建議用於 ESP-IDF 的 OLED 疑難排解",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF 最大值",
        "n1Led": "1 個 LED",
        "n2Leds": "2 個 LED",
        "n33vActiveBuzzer": "3.3 V 有源蜂鳴器",
        "n33vActiveBuzzerDirect": "3.3 V 有源蜂鳴器 · 小電流時可直接用 GPIO",
        "n3Leds": "3 個 LED",
        "n3x3KeypadsCanCollectDigits": "3x3 鍵盤只能擷取數字 1–9。請新增動作按鈕以進行設防與撤防指令。",
        "n433MhzRfReceiver": "433 MHz 射頻接收器",
        "n50khzConservative": "50 kHz – 保守",
        "n50khzModerate": "50 kHz – 中等",
        "n50msArduinoStyleForgivingTimeout": "50 ms – 寬鬆的 Arduino 式逾時",
        "n5vActiveBuzzer": "5 V 有源蜂鳴器",
        "n5vActiveBuzzerDriverTransistor": "5 V 有源蜂鳴器 · 需要驅動器或電晶體",
        "n5vActiveBuzzersShouldDriven": "5 V 有源蜂鳴器應透過電晶體或驅動級驅動，而不是直接連接 ESP32 腳位。",
        "noBoardSelected": "未選擇開發板",
        "noManagedSensorsAvailableYet": "尚無可用的受管理感測器。請先在「感測器／裝置」區域新增，然後回到這裡將它們分配給 LED 位置。",
        "noOutgoingServices": "無送出服務",
        "noTagGeneric": "無標籤／一般",
        "none": "無",
        "normalizedEsphome": "已在 ESPHome 中標準化",
        "notUsed": "未使用",
        "offDefaultBecauseStateChanges": "預設關閉，因為狀態變更通常已在螢幕上可見。",
        "offDefaultKeepNormalActivity": "預設關閉，讓日常活動保持安靜。",
        "oledDisplay": "OLED 顯示螢幕",
        "oneTwoThreeChannelsDepending": "依你實際接線的 LED 顏色數量，使用一個、兩個或三個通道。",
        "openSectionTuneDisplayWording": "開啟此區段，可編輯啟動、感測器事件、警報疊加層與配對時的顯示文字。",
        "openSectionTuneTextPrinted": "開啟此區段，可編輯面板螢幕上顯示的文字。下方每個群組控制面板運作中的不同時刻。",
        "openSetupApWithoutPassword": "無密碼開放設定存取點",
        "optionalBacklightControlTftPresets": "TFT 預設的選用背光控制。",
        "optionalConnectReaderPinExplicitly": "選用。僅連接到讀取器上明確標示 WAKEUP、TOUCH 或手指偵測的腳位；否則請留空。",
        "optionalModules": "選用模組",
        "optionalOledsRequiredSomeTft": "OLED 可選用；某些 TFT 預設需要。",
        "optionalResetLineDisplaysExpose": "具有重設線之顯示螢幕的選用重設線。",
        "optionalTftBacklightControl": "選用的 TFT 背光控制。",
        "otaPasswordValue": "OTA 密碼值",
        "otaSecretName": "OTA 機密名稱",
        "otaUpdateSecurity": "OTA 更新安全性",
        "outputStaysConfiguredHoldTime": "當分配的感測器回報活動時，此輸出會維持作用，時間為設定的保持時間。",
        "pairingResultWakeDuration": "配對結果後的喚醒時間",
        "pathDesignedActiveBuzzersBuilt": "此路徑適用於內建振盪器的有源蜂鳴器。ESP32 只負責開關蜂鳴器，以產生警報嗶聲。",
        "pinMaxLength": "PIN 最大長度",
        "pinPolicyArming": "設防 PIN 原則",
        "pinPolicyDisarming": "撤防 PIN 原則",
        "pinoutPreview13Discrete": "1–3 個個別 LED 的腳位配置預覽",
        "pinsColumnsThenRows": "腳位 1–{{count}} 以行讀取，然後腳位 {{start}}–{{end}} 以列讀取。",
        "pinsRowsThenColumns": "腳位 1–{{count}} 以列讀取，然後腳位 {{start}}–{{end}} 以行讀取。",
        "pn532Cs": "PN532 模組 CS",
        "pn532GndGround": "PN532 模組 GND -> 接地",
        "pn532OutputEsp32ControllerInput": "PN532 輸出到 ESP32 控制器輸入。",
        "pn532SpiClock": "PN532 模組 SPI 時脈",
        "pn532SpiWiring": "PN532 模組 SPI 接線",
        "pn532Vcc3v3VerifyBoard": "PN532 模組 VCC -> 3V3（請核對你的開發板）",
        "presetsLimitedVerifiedEsphomeDriver": "預設僅限於經驗證的 ESPHome 驅動與匯流排組合，而不是通用商品名稱。",
        "previewShowsCurrentDisplayBus": "預覽顯示目前的顯示螢幕匯流排接線，以及分配給受管理 RUBISE 感測器的 LED 位置對應。",
        "previewShowsPhysicalReceiverWiring": "預覽只顯示接收器的實體接線。",
        "quickVisualCheckBeforeSaving": "儲存或燒錄前的快速視覺檢查。顯示目前的腳位規劃、接頭順序與選用模組。",
        "rc522GndGround": "RC522 模組 GND -> 接地",
        "rc522ResetNotConnected": "RC522 模組 RESET -> 不連接",
        "rc522Vcc3v3": "RC522 模組 VCC -> 僅限 3V3",
        "readsIso14443NfcTags": "讀取 ISO 14443-A NFC 標籤，並將每個 UID 傳送給 RUBISE 憑證管理員。",
        "recommendedAlternativeRc522Rc522Pn532": "RC522 的建議替代方案。同一個面板定義中，RC522 與 PN532 互斥。",
        "recommendedDefaultGpio4DataCommon": "建議預設值：常見 ESP32 繼電器建置中，DATA 使用 GPIO4。預覽會跟隨產生器中目前的選擇。",
        "recommendedGpios": "使用建議的 GPIO",
        "recommendedGpiosMirrorKnownGood": "建議的 GPIO 與前一代控制器的已驗證配置一致。若你的接線不同，請自行調整。",
        "recommendedGpiosPreselectedWorkingBaseline": "建議的 GPIO 已預先選取，作為可用的基礎。可依你的接線變更其中任何一個。",
        "recommendedHomeAssistantAllowsAction": "建議。當 Home Assistant 允許無 PIN 動作時，傳送前要求按下 #，以避免誤觸發。",
        "redLed": "紅色 LED",
        "relayConnectionCaption": "預覽只顯示接收器的實體連接：DATA -> {{pin}}，以及 3V3 與 GND。",
        "relayManagerCompat": "產生的繼電器突發資料會透過 {{burst}} 傳送，節點透過 {{ping}} 回報，繼電器提供 {{outgoing}} 以進行由管理員驅動的同步。目前繼電器角色設定檔：傳入 {{incoming}}。",
        "relayV3SendsRawRf": "繼電器透過內建 RF Bridge 的受管理路徑傳送原始射頻突發資料。",
        "relayV3WorkflowOpenedRegenerate": "裝置的檔案已開啟。請重新產生、檢查，然後自行燒錄裝置。",
        "relayWiringGuide": "繼電器接線指南",
        "relayWiringPreview": "繼電器接線預覽",
        "requireConfirmationPinFreeActions": "無 PIN 動作需要確認",
        "resolvedSpiBus": "SPI 匯流排已解析：CLK {{clk}}，MOSI {{mosi}}，MISO {{miso}}。",
        "rfBurstReceived": "收到的射頻突發資料",
        "rfBurstTarget": "射頻突發資料目標",
        "rfReceiverGpio": "射頻接收器 GPIO",
        "routingLegend": "接線圖例",
        "rowsFirst": "先列後行",
        "rowsFirst2": "先列後行",
        "rubisePanelSetting": "使用 RUBISE 面板設定",
        "saveBeforeGenerating": "產生 YAML 前請先儲存模組，以匯出對調後的對應。",
        "savedModuleUsedOptionalSecrets": "隨此模組一併儲存，並用於選用的 secrets.yaml 預覽。",
        "savedModuleWrittenDirectlyMain": "隨此模組一併儲存，並直接寫入主要 YAML。",
        "screenText": "螢幕文字",
        "seconds": "秒",
        "secretsModeExplainer": "secrets.yaml 模式讓裝置的主要 YAML 保持整潔，並參照儲存在 ESPHome secrets.yaml 中的名稱。簡易模式則把實際的金鑰與密碼值直接寫入產生的 YAML。",
        "secretsModeKeepsMainYaml": "機密模式讓主要 YAML 保持整潔，並可產生對應的 secrets.yaml 預覽。簡易模式則把敏感值直接寫入裝置 YAML。",
        "secretsYamlKeyFallbackProvisioning": "備用設定存取點密碼所用的 secrets.yaml 鍵。ESPHome/WPA 密碼至少需要 8 個字元。",
        "secretsYamlKeyUsedEsphome": "ESPHome 用於 API 加密的 secrets.yaml 鍵。",
        "secretsYamlKeyUsedLegacy": "用於舊版 ESPHome OTA 密碼的 secrets.yaml 鍵。",
        "selectGpio": "選擇 GPIO",
        "selectManagedSensor": "選擇受管理的感測器",
        "sendWithoutPin": "無 PIN 傳送",
        "sensorEventRepeatInterval": "感測器事件重複間隔",
        "sensorEventWakeDuration": "每次感測器事件的喚醒時間",
        "sensorLeds": "感測器 LED",
        "sensorOfType": "{{type}} 類型感測器",
        "sensorWakeDuration": "每個感測器的喚醒時間",
        "sentUpstreamHomeAlarm": "已傳送到 RUBISE",
        "setHardwareSwitchesJumpersSpi": "通電前，請將硬體開關／跳線切換到 SPI 模式",
        "setPn532BoardSwitchesJumpers": "通電前，請將 PN532 板上的開關或跳線切換到 SPI 模式。請遵守你的特定模組上印刷的電壓需求。",
        "setupApPasswordValue": "設定存取點密碼值",
        "setupApSecretName": "設定存取點機密名稱",
        "setupApSecurity": "設定存取點安全性",
        "shownHomeAssistantUsedSetup": "顯示在 Home Assistant 中，並用於設定存取點的名稱。",
        "showsTimeAlarmStateMost": "顯示時間、警報狀態與受管理感測器的最近活動。",
        "signalFlow": "訊號流向",
        "singleColumnLayoutShownSmaller": "感測器群組較少時，顯示單欄版面。",
        "singleLedsShownStandardTwo": "個別 LED 顯示為標準雙腳位元件。電源與共用回路只出現在腳位配置中，不繪製。",
        "spiDisplayHeader": "SPI 顯示螢幕標頭",
        "startupMessageDuration": "歡迎訊息時間",
        "startupScreenDuration": "歡迎畫面時間",
        "stateChangeRepeatInterval": "狀態變更重複間隔",
        "stateCheckerCaption": "健康檢查將每個 LED 位置分配給一個受管理的 RUBISE 感測器，讓裝置上的面板反映真實的感測器管理員 ID，而不是固定名稱。",
        "stateCheckerReusesVerifiedDisplay": "健康檢查重用警報面板已驗證的顯示螢幕預設清單，但這裡只產生顯示螢幕與輸出功能。",
        "stateCheckerUsesManagedSensor": "健康檢查使用 RUBISE 受管理感測器 ID。請在此產生器中分配感測器，而不是寫死 sensor_1、sensor_2 等。",
        "stateCheckerWiringGuide": "健康檢查接線指南",
        "stateCheckerWiringPreview": "健康檢查接線預覽",
        "stateHeartbeatWakeDuration": "每次狀態心跳的喚醒時間",
        "stateUpdateWakeDuration": "每次狀態更新的喚醒時間",
        "stateWakeDuration": "每次狀態的喚醒時間",
        "switchBetweenSecondsMillisecondsEditing": "編輯顯示螢幕與 LED 時序時，可在秒與毫秒之間切換。",
        "taggedBlue": "標示為藍色",
        "taggedGreen": "標示為綠色",
        "taggedRed": "標示為紅色",
        "theseLabelsFeedStraightGenerated": "這些標籤直接輸入產生的顯示螢幕 lambda，因此匯出後無需手動編輯 YAML 即可變更面板文字。",
        "theseLabelsFeedStraightGenerated2": "這些標籤直接輸入產生的健康檢查顯示螢幕 lambda，因此匯出後無需手動編輯 YAML 即可自訂面板文字。",
        "timingEditorUnits": "時序編輯器單位",
        "timingValuesStoredMillisecondsCan": "時序以毫秒儲存。你可以在這裡以秒或原始毫秒編輯。",
        "timingsOptionalDisplayWordingState": "健康檢查面板的選用顯示螢幕時序與文字。",
        "transistorDriverStage5vActive": "5 V 有源蜂鳴器請使用電晶體或驅動級。產生器維持相同的 GPIO 邏輯，但硬體路徑必須分開。",
        "triggerRepeatInterval": "警報觸發重複間隔",
        "triggeredWakeDuration": "警報觸發喚醒時間",
        "uartLinesCrossEsp32Tx": "UART 線需交叉：ESP32 TX → 讀取器 RX，讀取器 TX → ESP32 RX。請共用接地，並使用特定讀取器型號所需的電壓。",
        "unassigned": "未分配",
        "upThreeSeparateSingleColor": "最多可使用三個獨立的單色 LED。將它們標示為紅、綠、藍後，行為類似一個獨立的 RGB 指示燈。",
        "usedGenerateOptionalSecretsYaml": "用於產生選用的 secrets.yaml 預覽。若填寫，至少需要 8 個字元。",
        "usedGenerateOptionalSecretsYaml2": "用於產生選用的 secrets.yaml 預覽。",
        "usedOledDisplayBus": "用於 OLED 顯示螢幕匯流排。",
        "useful3x3KeypadsPanelsDedicated": "適用於 3x3 鍵盤，或具有專用「在家／離家／撤防」按鈕的面板。",
        "usesEsphomeFingerprintGrowOver": "透過 UART 使用 ESPHome 的 fingerprint_grow。登錄與驗證由憑證管理員集中處理。",
        "vcc3v3GndGroundIrq": "VCC：僅限 3V3 · GND：接地 · IRQ：不連接",
        "visualGuideDisplayBusSensor": "顯示螢幕匯流排與目前在產生器中分配的感測器 LED 輸出的視覺化指南。",
        "visualGuideEsp32RelayBoard": "ESP32 繼電器與射頻接收器接線的視覺化指南。",
        "wakeDisplayShowState": "喚醒顯示螢幕／顯示狀態",
        "wiringBoardPins": "開發板上的腳位",
        "wiringBoardPinsHelp": "數一數開發板兩側的腳位，然後在這裡選擇相同的數量。",
        "wiringBuiltInScreen": "已內建在開發板上，無需連接。",
        "wiringChoiceCaution": "{{net}}，ESP32本身也在使用",
        "wiringChoiceSwap": "{{net}}，與{{pin}}互換",
        "wiringChoosePin": "選擇腳位",
        "wiringClear": "清除勾選",
        "wiringFit": "符合視窗大小",
        "wiringFixAll": "全部修正",
        "wiringFixMove": "移動到{{pins}}",
        "wiringFixScreen": "使用這些腳位",
        "wiringFixUse": "使用{{pins}}",
        "wiringGenericBoard": "RUBISE不知道這塊開發板的腳位位置，因此只列出使用中的腳位。請以開發板上印刷的名稱為準。",
        "wiringIntro": "指向導線、腳位或零件即可查看它的連接。每接好一條就打一個勾。",
        "wiringIssueBoot": "ESP32啟動時還會檢查這些腳位：{{pins}}。如果全部接好後開發板無法啟動，請把其中一個移到別的腳位。",
        "wiringIssueBuiltIn": "這塊開發板的螢幕接在固定腳位上，因此設定必須一致：{{pins}}。",
        "wiringIssueConflict": "{{pin}}被重複使用：{{parts}}。",
        "wiringIssueConsole": "USB連線也會使用這些腳位：{{pins}}。如果上面接有東西，透過USB上傳可能會失敗。",
        "wiringIssueFlash": "{{pin}}由ESP32本身的記憶體占用，無法使用。",
        "wiringIssueInputOnly": "{{pin}}只能讀取訊號，無法驅動{{parts}}。",
        "wiringIssueMissing": "{{pin}}還沒有腳位。",
        "wiringIssueNoPull": "{{pin}}在ESP32內部沒有上拉或下拉電阻，因此{{parts}}需要手動加一個。",
        "wiringIssueNotOnBoard": "{{pin}}不在這塊開發板的腳位之中。",
        "wiringIssueOctal": "具有擴充記憶體的開發板（模組名稱以R8或R16結尾）會占用這些腳位：{{pins}}。在這些腳位上接線之前，請先核對開發板。",
        "wiringMove": "{{pin}}目前接在{{net}}。選擇一個亮起的腳位即可移動。綠色腳位可用。橘色腳位已被另一條導線占用，選擇後兩者互換位置；或者在ESP32上另有用途。",
        "wiringMoveMissing": "{{pin}}還沒有腳位。請選擇一個亮起的腳位。",
        "wiringMoveNone": "這塊開發板上沒有其他適合{{pin}}的腳位。",
        "wiringMoveTo": "移動到",
        "wiringNeedBaseResistor": "1 kΩ電阻，用於電晶體",
        "wiringNeedBreadboard": "麵包板，或用於焊接的電路板",
        "wiringNeedButton": "按鈕",
        "wiringNeedBuzzer3": "有源蜂鳴器，3.3 V",
        "wiringNeedBuzzer5": "有源蜂鳴器，5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω電阻，用於LED",
        "wiringNeedPullResistor": "10 kΩ電阻，用於沒有內部電阻的腳位",
        "wiringNeedRgbAnode": "RGB LED，共陽極",
        "wiringNeedRgbCathode": "RGB LED，共陰極",
        "wiringNeedTransistor": "NPN電晶體，例如BC547或2N2222",
        "wiringNeedUsb": "能傳輸資料而不只是供電的USB線",
        "wiringNeedWires": "跳線，最好多準備幾條",
        "wiringNeeds": "需要準備",
        "wiringNoFreePin": "沒有可用的腳位了。請關閉一個零件，或使用腳位更多的開發板。",
        "wiringNotConnected": "未連接",
        "wiringPinCount": "{{count}}個腳位",
        "wiringPlaceLeft": "開發板左側，從天線端數第{{hole}}個腳位",
        "wiringPlaceLeftInner": "左側內排，從天線端數第{{hole}}個腳位",
        "wiringPlaceRight": "開發板右側，從天線端數第{{hole}}個腳位",
        "wiringPlaceRightInner": "右側內排，從天線端數第{{hole}}個腳位",
        "wiringPreview": "接線預覽",
        "wiringPrint": "列印",
        "wiringPrintCheck": "連接之前請先檢查",
        "wiringPrintPart": "零件",
        "wiringPrintPin": "零件上的腳位",
        "wiringPrintPlace": "位置",
        "wiringPrintProblems": "連接之前請先解決這些問題",
        "wiringPrintTarget": "連接到",
        "wiringPrintWires": "連接",
        "wiringProgress": "已連接{{done}}/{{total}}",
        "wiringRail": "{{net}}電源軌",
        "wiringRailHint": "電源軌是麵包板上的一整條長排，或一個小型接線端子台。由開發板接出一條導線為它供電，所有需要{{net}}的零件都接到這裡。",
        "wiringRails": "電源軌",
        "wiringResistor": "每種顏色串聯一個220–330 Ω電阻",
        "wiringSave": "儲存圖片",
        "wiringStepBack": "返回",
        "wiringStepCount": "第{{step}}條導線，共{{total}}條",
        "wiringStepDone": "完成，下一條",
        "wiringStepPower": "連接導線時，請讓開發板保持斷電。",
        "wiringStepSkip": "略過",
        "wiringSteps": "逐步接線",
        "wiringStepsFinished": "全部連接完成",
        "wiringStepsFinishedHelp": "開發板通電前，請再次確認沒有任何3V3或5V導線碰到GND。",
        "wiringStepsLeave": "顯示全部",
        "wiringTick": "{{part}}：{{pin}}接到{{target}}",
        "wiringTransistor": "使用NPN電晶體，例如BC547或2N2222。不同型號的接腳順序（C、B、E）不同，請核對手邊的型號。",
        "wiringUartCross": "模組與開發板之間的TX和RX需要交叉連接",
        "wiringVoltageChoice": "請檢查模組：有些需要3.3 V，有些需要5 V。",
        "wiringWhichBoard": "你的開發板",
        "wiringWhichBoardHelp": "使用此ID的開發板有多種外形。請選擇與手邊開發板相似的一種。",
        "wiringZoomIn": "放大",
        "wiringZoomOut": "縮小",
        "writePlainValuesYaml": "將簡易值寫入 YAML",
        "writtenDirectlyMainYaml": "直接寫入主要 YAML。",
        "writtenDirectlyMainYamlMust": "直接寫入主要 YAML。至少需要 8 個字元。",
        "yamlCopied": "YAML 已複製。",
        "yamlGenerated": "YAML 已產生。",
        "messages": {
          "state_checker_startup": {
            "title": "啟動與閒置",
            "description": "開啟顯示螢幕啟動、等待時間或與 Home Assistant 中斷連線期間顯示的文字。",
            "fields": {
              "startup_title": {
                "label": "歡迎標題",
                "help": "啟動期間顯示的頂部標題。"
              },
              "startup_line1": {
                "label": "歡迎第 1 行",
                "help": "健康檢查連線期間的主要歡迎行。"
              },
              "startup_line2": {
                "label": "歡迎第 2 行",
                "help": "標題下方的次要歡迎行。"
              },
              "no_time": {
                "label": "無時間標籤",
                "help": "健康檢查尚無有效時鐘時顯示。"
              },
              "ha_off": {
                "label": "HA 離線標籤",
                "help": "Wi-Fi 正常但 HA API 離線時顯示。"
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "感測器與警報疊加層",
            "description": "開啟目前感測器活動、備用感測器名稱，以及設防與倒數訊息的標籤。",
            "fields": {
              "sensor_title": {
                "label": "感測器事件標題",
                "help": "LED 或感測器事件疊加層處於作用中時顯示。"
              },
              "sensor_fallback": {
                "label": "備用感測器名稱",
                "help": "Home Assistant 未提供感測器名稱時使用。"
              },
              "alarm_fallback": {
                "label": "備用警報標籤",
                "help": "已觸發的警報沒有感測器標籤時使用的備用文字。"
              },
              "pending_title": {
                "label": "設防標題",
                "help": "系統倒數進入設防狀態期間顯示。"
              },
              "entry_title": {
                "label": "進入延遲標題",
                "help": "進入延遲倒數、仍可撤防期間顯示。"
              },
              "pending_default_mode": {
                "label": "備用設防模式",
                "help": "缺少設防模式文字時使用。"
              }
            }
          },
          "state_checker_pairing": {
            "title": "配對訊息",
            "description": "開啟配對期間以及成功、重複或失敗結果使用的標籤。",
            "fields": {
              "pairing_title": {
                "label": "配對標題",
                "help": "配對模式處於作用中時顯示的標題。"
              },
              "pairing_result_title": {
                "label": "配對結果標題",
                "help": "配對完成後顯示的標題。"
              },
              "pairing_success": {
                "label": "配對成功文字",
                "help": "配對成功時顯示的主要文字。"
              },
              "pairing_duplicate": {
                "label": "重複配對文字",
                "help": "感測器已知時顯示的主要文字。"
              },
              "pairing_fail": {
                "label": "配對失敗文字",
                "help": "配對失敗時顯示的主要文字。"
              }
            }
          },
          "startup_idle": {
            "title": "啟動與閒置",
            "description": "開啟面板啟動、等待時間或閒置但尚未完全連線期間顯示的文字。",
            "fields": {
              "startup_title": {
                "label": "歡迎標題",
                "help": "歡迎畫面期間顯示的頂部標題。"
              },
              "startup_line1": {
                "label": "歡迎第 1 行",
                "help": "面板連線期間的第一條主要行。"
              },
              "startup_line2": {
                "label": "歡迎第 2 行",
                "help": "歡迎訊息下方的次要行。"
              },
              "no_time": {
                "label": "無時間標籤",
                "help": "面板尚無有效時鐘時顯示。"
              },
              "ha_off": {
                "label": "HA 離線標籤",
                "help": "面板已通電但 Home Assistant 未連線時顯示。"
              }
            }
          },
          "arming_pin": {
            "title": "設防與 PIN 提示",
            "description": "開啟用於倒數、PIN 輸入就緒與本機鍵盤流程的文字。",
            "fields": {
              "pending_title": {
                "label": "設防標題",
                "help": "系統倒數進入設防模式期間顯示的標題。"
              },
              "entry_title": {
                "label": "進入延遲標題",
                "help": "進入延遲倒數、仍可撤防期間顯示。"
              },
              "pending_default_mode": {
                "label": "備用設防模式",
                "help": "特定設防模式不可用時顯示的備用模式文字。"
              },
              "pin_ready_title": {
                "label": "「PIN 已就緒」標題",
                "help": "輸入數字後、面板等待動作期間顯示的標題。"
              },
              "pin_ready_detail": {
                "label": "「PIN 已就緒」詳細資料",
                "help": "「PIN 已就緒」標題下方顯示的較小提示行。"
              },
              "action_selected_title": {
                "label": "所選動作標題",
                "help": "選擇設防或撤防動作後、面板等待確認期間顯示的小標題。"
              },
              "pin_confirm_detail": {
                "label": "確認詳細資料",
                "help": "選擇動作後顯示的較小提示行，通常提示使用者輸入 PIN 並按 # 確認。"
              },
              "pinless_confirm_detail": {
                "label": "無 PIN 確認詳細資料",
                "help": "無 PIN 動作等待確認期間顯示的提示行。"
              },
              "cmd_pin_entry": {
                "label": "PIN 輸入標籤",
                "help": "輸入數字時顯示的指令疊加文字。"
              },
              "cmd_pin_ready": {
                "label": "「PIN 已就緒」標籤",
                "help": "鍵盤流程回報 PIN 已就緒時使用的指令疊加文字。"
              }
            }
          },
          "sensor_alarm": {
            "title": "感測器與警報疊加層",
            "description": "開啟螢幕上出現感測器活動、備用警報狀態或一般指令疊加層時使用的標籤。",
            "fields": {
              "sensor_title": {
                "label": "感測器事件標題",
                "help": "顯示在目前感測器或事件疊加層上方的標題。"
              },
              "sensor_fallback": {
                "label": "備用感測器名稱",
                "help": "Home Assistant 未提供感測器名稱時使用。"
              },
              "alarm_fallback": {
                "label": "備用警報標籤",
                "help": "面板需要一般警報名稱時使用的備用標籤。"
              },
              "command_title": {
                "label": "指令標題",
                "help": "顯示在暫時性指令或動作訊息上方的標題。"
              }
            }
          },
          "pairing": {
            "title": "配對訊息",
            "description": "開啟配對模式期間以及成功、重複或失敗結果使用的文字。",
            "fields": {
              "pairing_title": {
                "label": "配對標題",
                "help": "配對模式處於作用中時顯示的標題。"
              },
              "pairing_result_title": {
                "label": "配對結果標題",
                "help": "呈現配對結果時顯示的標題。"
              },
              "pairing_success": {
                "label": "配對成功文字",
                "help": "配對成功時的主要結果文字。"
              },
              "pairing_duplicate": {
                "label": "重複配對文字",
                "help": "感測器已知時的主要結果文字。"
              },
              "pairing_fail": {
                "label": "配對失敗文字",
                "help": "配對失敗時的主要結果文字。"
              }
            }
          },
          "commands": {
            "title": "指令與動作標籤",
            "description": "開啟面板喚醒、連線、遺失 Wi-Fi、執行動作或讀取 RFID／指紋事件時的簡短本機回饋標籤。",
            "fields": {
              "cmd_panel_ready": {
                "label": "面板就緒",
                "help": "面板啟動完成並就緒時顯示。"
              },
              "cmd_waiting_for_ha": {
                "label": "等待 HA",
                "help": "指令正在等待 Home Assistant，或 API 連線不可用時顯示。"
              },
              "cmd_ha_connected": {
                "label": "HA 已連線",
                "help": "HA API 連線恢復時顯示。"
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi 已中斷",
                "help": "面板遺失 Wi-Fi 連線時顯示。"
              },
              "cmd_cleared": {
                "label": "輸入已清除",
                "help": "清除輸入動作清除已輸入的 PIN 後顯示。"
              },
              "cmd_disarm_first": {
                "label": "注意：請先撤防",
                "help": "警報已觸發期間嘗試設防時顯示。"
              },
              "cmd_arm_home": {
                "label": "設防（在家）",
                "help": "面板要求「設防（在家）」時顯示的動作標籤。"
              },
              "cmd_arm_away": {
                "label": "設防（離家）",
                "help": "面板要求「設防（離家）」時顯示的動作標籤。"
              },
              "cmd_arm_night": {
                "label": "設防（夜間）",
                "help": "面板要求「設防（夜間）」時顯示的動作標籤。"
              },
              "cmd_arm_vacation": {
                "label": "設防（度假）",
                "help": "面板要求「設防（度假）」時顯示的動作標籤。"
              },
              "cmd_arm_custom_bypass": {
                "label": "自訂略過",
                "help": "面板要求自訂略過時顯示的動作標籤。"
              },
              "cmd_disarm": {
                "label": "撤防",
                "help": "面板要求「撤防」時顯示的動作標籤。"
              },
              "cmd_pairing": {
                "label": "配對動作",
                "help": "面板開始配對時顯示的動作標籤。"
              },
              "cmd_no_action": {
                "label": "無動作",
                "help": "按鍵或按鈕被刻意對應為不執行任何動作時顯示。"
              },
              "cmd_rfid_tag": {
                "label": "RFID 標籤",
                "help": "讀取到 RFID/NFC 標籤時顯示。"
              },
              "cmd_finger": {
                "label": "掃描手指",
                "help": "指紋讀取器等待手指期間顯示。"
              },
              "cmd_finger_ok": {
                "label": "已辨識手指",
                "help": "指紋讀取器回報比對成功時顯示。"
              },
              "cmd_finger_fail": {
                "label": "未辨識手指",
                "help": "指紋讀取器回報找不到相符項目時顯示。"
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 上的射頻接收器橋接，將緩衝的 433 MHz 突發資料轉送到 Home Assistant。",
          "state_checker": "ESP32 上的警報活動面板，每個感測器一個 LED，並附共用的狀態顯示螢幕。",
          "alarm_panel": "ESP32 上附鍵盤與顯示螢幕的警報面板，可選用按鈕、RC522 與指紋讀取器。",
          "credential_reader": "ESP32 上的獨立 NFC／指紋讀取器，可選用本機狀態回饋。"
        }
      }
    },
    "validation": {
      "required": "必要",
      "invalid": "無效"
    },
    "dialogs": {
      "confirmDelete": "確認刪除",
      "confirm": "確認"
    },
    "notifications": {
      "title": "通知",
      "general": {
        "label": "一般",
        "shortcuts": {
          "title": "捷徑",
          "devices": {
            "title": "裝置",
            "description": "檢視通知裝置和音量覆寫的行為。",
            "action": "開啟裝置"
          },
          "groups": {
            "title": "群組",
            "description": "建立並維護通知群組。",
            "action": "開啟群組"
          },
          "rules": {
            "title": "規則",
            "description": "選擇誰會收到每個警報事件。",
            "action": "開啟規則"
          },
          "escalation": {
            "title": "升級",
            "description": "如果警報或 SOS 事件仍未解決，則聯絡額外的目標。",
            "action": "開啟升級"
          },
          "reminder": {
            "title": "提醒",
            "description": "設定仍在觸發中的提醒通知。",
            "action": "開啟提醒"
          },
          "messageEditor": {
            "title": "訊息編輯器",
            "description": "依語言和事件，自訂通知文字。",
            "action": "開啟訊息編輯器"
          },
          "actionable": {
            "title": "可操作的通知",
            "description": "允許受信任的行動通知，提供安全的警報和 SOS 動作。",
            "action": "開啟可操作的通知"
          }
        }
      },
      "devices": {
        "label": "裝置",
        "defaultMode": "預設的通知模式",
        "defaultModeHelp": "用於此裝置上、沒有自己模式的每一種通知類型，包括「警報已觸發」和「仍在觸發中的提醒」。你從未變更過的嚴重程度行為會跟隨此模式，而且絕不會更大聲。",
        "severity": {
          "warning": "警告",
          "info": "資訊",
          "critical": "嚴重",
          "emergency": "緊急"
        },
        "severityBehavior": {
          "title": "嚴重程度行為",
          "description": "選擇每個嚴重程度要傳送靜音、震動還是有聲音的通知。",
          "osWarning": "除非啟用音量覆寫，否則手機作業系統仍可能套用自己的聲音和專注模式規則。",
          "resetDefaults": "重設預設值"
        },
        "volumeOverride": {
          "title": "音量覆寫",
          "description": "當有效模式為「聲音」時，對所選的嚴重程度使用重要通知酬載。",
          "allow": "允許音量／裝置覆寫",
          "severities": "覆寫的嚴重程度",
          "profile": "覆寫設定檔",
          "profileCritical": "重要通知",
          "profileAndroidAlarmStream": "Android 警報串流",
          "profileIosCritical": "iOS 重要警示",
          "warning": "請只對應該突破一般裝置音量行為的警報嚴重程度，啟用此項。",
          "test": "傳送測試用的重要通知",
          "testSent": "測試通知已傳送。",
          "testFailed": "測試通知失敗。",
          "lastTest": "上次測試的詳細資料",
          "effectiveMode": "有效模式",
          "overrideActive": "覆寫已啟動",
          "service": "服務",
          "payloadPreview": "酬載預覽",
          "platformUnknownChooseProfile": "未偵測到平台。為了可靠的覆寫行為，請手動選擇 Android 警報串流或 iOS 重要警示。"
        },
        "platform": {
          "title": "平台",
          "detected": "偵測到的平台",
          "effective": "有效的平台",
          "source": "來源",
          "confidence": {
            "label": "信賴度",
            "high": "高",
            "medium": "中",
            "low": "低",
            "unknown": "未知"
          },
          "override": "平台覆寫",
          "auto": "自動偵測",
          "android": "Android",
          "ios": "iOS",
          "unknown": "未知／保守",
          "help": "自動偵測會在可用時，使用 Home Assistant 行動應用程式的中繼資料。如果偵測有誤，請手動選擇 Android 或 iOS。",
          "detectedAndroidRecommendation": "建議的覆寫設定檔：Android 警報串流。",
          "detectedIosRecommendation": "建議的覆寫設定檔：iOS 重要警示。",
          "unknownWarning": "未偵測到平台。為了可靠的覆寫行為，請手動選擇 Android 警報串流或 iOS 重要警示。",
          "profileMismatchWarning": "所選的設定檔與偵測到的平台不符。RUBISE 仍會遵循你明確選擇的設定檔。",
          "sources": {
            "mobile_app_device_info": "行動應用程式的裝置資訊",
            "mobile_app_entities": "行動應用程式的實體",
            "service_name": "Notify 服務名稱",
            "device_id": "裝置 ID",
            "manual": "手動覆寫",
            "auto": "自動偵測",
            "unknown": "未知"
          }
        },
        "defaultModeClarification": "為某種通知類型選擇的模式永遠優先。否則，警報、進入延遲、設防和提醒的通知，會使用此預設模式，無論設防模式或訊息編輯器設定了什麼嚴重程度。SOS 和感測器提醒規則，則使用下方的嚴重程度行為。",
        "receipts": {
          "title": "Companion 回條追蹤",
          "description": "在支援時，要求 Home Assistant Companion 應用程式確認手機已收到此通知。這並不能證明使用者已閱讀它。",
          "automatic": "自動",
          "request": "一律要求",
          "disabled": "已停用"
        },
        "setupMoved": {
          "open": "開啟通知裝置",
          "enabled": "{{count}}個已啟用",
          "removed": "{{count}}個已移除",
          "total": "{{count}}個啟動中的目標",
          "title": "通知裝置的設定已搬移",
          "help": "群組、事件規則、升級原則、訊息編輯器範本和通知歷程記錄，仍留在「通知」中。",
          "description": "裝置探索、送達偏好設定、測試、修復、Companion 安全性和移除，現在都集中在「裝置」中管理。",
          "total_one": "{{count}}個啟動中的目標"
        },
        "lockScreenPrivacy": {
          "full": "顯示完整內容",
          "title": "鎖定畫面的隱私",
          "hide_sensitive": "隱藏敏感的詳細資料",
          "generic": "顯示通用的警報提醒",
          "hide_names": "隱藏使用者和感測器名稱",
          "duress": "脅迫通知一律使用低調的通用提醒，絕不會顯示動作或媒體。",
          "companionNote": "在 Companion 應用程式上，此文字會取代整個提醒，而不只是鎖定畫面的檢視，而且被隱藏的提醒沒有按鈕或圖片。已改用 RUBISE 的手機，其 Companion 副本也會遵循較嚴格的 RUBISE 設定。",
          "description": "選擇 RUBISE 應用程式在手機解鎖之前，可以顯示什麼。具有權威的通知收件匣不變。"
        },
        "alarmPresentation": {
          "title": "警報觸發的提醒",
          "description": "此裝置如何顯示已觸發的警報或 SOS。脅迫提醒永遠保持低調。",
          "defaultsPanel": "警報面板會以全螢幕提醒和警報器開始。",
          "defaultsPersonal": "個人手機會以一般的通知開始。",
          "style": "提醒樣式",
          "styles": {
            "notification": "通知",
            "full_screen": "全螢幕，顯示在鎖定畫面之上"
          },
          "sound": "聲音",
          "sounds": {
            "default": "與通知設定相同",
            "alarm": "警報器",
            "notification": "通知聲音",
            "vibrate": "僅震動",
            "silent": "靜音"
          },
          "persistent": "保持到處理為止",
          "repeatSound": "重複播放聲音，直到被開啟",
          "reset": "使用預設值"
        },
        "actionInput": {
          "title": "警報按鈕",
          "description": "此手機如何從通知中，確認「撤防」、「靜音警報器」和「誤報」。即使在鎖定畫面上，也只需要警報 PIN 就夠了。",
          "noScreenLock": "此手機沒有螢幕鎖定，因此在你設定之前，會使用 PIN 鍵盤。",
          "methods": {
            "device_unlock": "解鎖此手機（免 PIN）",
            "pin_keypad": "PIN 鍵盤彈出視窗",
            "pin_reply": "在通知中輸入 PIN"
          }
        },
        "receives": {
          "title": "此裝置會收到什麼",
          "description": "每支手機的擁有者，都可以在 RUBISE 應用程式中變更這些項目。安全提醒，以及你標記為「始終啟動」的提醒，無法被關閉。",
          "loadFailed": "無法載入此清單。請再試一次。",
          "skipOwnActions": "略過我自己的動作",
          "skipOwnActionsHelp": "當此裝置自己設防或撤防了警報時，不通知此裝置。警報、SOS 和失敗，一律都會送達。",
          "reasons": {
            "groups": "來自{groups}",
            "direct": "在規則中被指名",
            "sensorRules": "來自規則{rules}",
            "safety": "為了安全而始終啟動",
            "admin": "始終啟動（由你設定）",
            "opt_in": "未傳送給其群組；擁有者可以將它開啟",
            "rule_off": "在規則中已關閉",
            "admins_only": "只有管理員可以將它開啟",
            "not_offered": "未提供給此裝置"
          },
          "viaPerson": "以 {{name}} 的身分"
        },
        "phoneSettings": {
          "title": "此手機套用自己的通知設定",
          "upToDate": "與 Home Assistant 同步",
          "waiting": "正在等待手機同步最新的變更"
        }
      },
      "groupTab": "群組",
      "rules": "規則",
      "reminder": "提醒",
      "enableNotifications": "啟用通知",
      "enableNotificationsHelp": "允許 RUBISE Home Alarm 向已設定的目標傳送通知。",
      "noTargets": "尚未設定通知目標。",
      "silent": "靜音",
      "vibrate": "震動",
      "sound": "聲音",
      "sameAsNotificationMode": "與通知模式相同",
      "customEventMeta": "自訂事件：{{event}}",
      "notificationLanguage": "通知語言",
      "delivery": "送達",
      "deliveryHelp": "此目標傳送的是自訂事件，而不是行動通知。",
      "notificationMode": "通知模式",
      "notificationModeHelp": "控制此裝置如何接收通知。",
      "escalation": "升級",
      "escalationHelp": "在警報仍處於啟動狀態時，重複通知。",
      "repeatInterval": "重複間隔（秒）",
      "maxRepeats": "最大重複次數",
      "maxRepeatsHelp": "0 = 一直重複，直到警報不再處於啟動狀態。",
      "escalationOverride": "升級模式",
      "virtualAllHelp": "包含每個已啟用通知裝置的虛擬群組。",
      "builtInGroupHelp": "由 RUBISE Home Alarm 管理的內建群組。",
      "customGroupHelp": "自訂的通知目標群組。",
      "noDevices": "沒有裝置。",
      "noEnabledDevices": "沒有已啟用的裝置。",
      "customGroups": "自訂群組",
      "customGroupsHelp": "建立可重複使用的通知群組，供規則使用。",
      "addGroup": "新增群組",
      "editGroup": "編輯群組",
      "addNotificationGroup": "新增通知群組",
      "groupName": "群組名稱",
      "groupNameRequired": "必須填寫群組名稱。",
      "internalKey": "內部金鑰",
      "builtInFixedKey": "此內建群組使用固定的金鑰。",
      "members": "成員",
      "noTargetsConfigured": "尚未設定目標。",
      "nobody": "沒有人",
      "ruleHelp": "選擇哪些群組或裝置，會收到每種事件類型。",
      "disabled": "已停用",
      "enabled": "已啟用",
      "notifyGroups": "通知群組",
      "stillTriggeredReminder": "仍在觸發中的活動提醒",
      "stillTriggeredReminderHelp": "在冷卻時間之後，當警報仍處於觸發狀態時傳送提醒。對於活動閘控的提醒，請保持要求新的感測器活動；若是計時器提醒，請將它關閉。",
      "requireNewSensorEvent": "需要新的感測器活動",
      "requireNewSensorEventHelp": "啟用時，只有在冷卻時間之後出現新的感測器活動，才會傳送提醒。將它關閉，則會在警報仍處於觸發狀態時，傳送以計時器為基礎的提醒。",
      "useWatchdogDelay": "使用觸發逾時作為冷卻時間",
      "useWatchdogDelayHelp": "使用設防模式的觸發逾時，作為活動提醒的冷卻時間。",
      "customDelay": "活動提醒冷卻時間（秒）",
      "eventTypes": {
        "alarm_triggered": "警報已觸發",
        "alarm_armed": "警報已設防",
        "alarm_disarmed": "警報已撤防",
        "failed_pin": "PIN 錯誤",
        "locked_out": "帳號已被鎖定",
        "sensor_anomaly": "感測器異常",
        "sos_triggered": "SOS／脅迫",
        "entry_delay_started": "進入延遲已開始",
        "alarm_still_triggered_reminder": "警報仍在觸發中（提醒）",
        "sensor_offline": "感測器離線",
        "sensor_battery_low": "感測器電量不足",
        "sensor_tamper": "感測器被防拆",
        "sensor_alert": "感測器提醒",
        "armed_with_open_sensors": "在感測器開啟的情況下設防"
      },
      "groups": {
        "builtin": {
          "all": "所有裝置",
          "securityAdmin": "安全管理員"
        }
      },
      "notifyGroupsLabel": "通知群組",
      "modes": {
        "silent": "靜音",
        "vibrate": "震動",
        "sound": "聲音"
      },
      "messageEditor": {
        "title": "訊息編輯器",
        "description": "自訂通知的標題和訊息。範本可以依語言全域覆寫，或針對特定的通知裝置覆寫。如果自訂範本無效，RUBISE 會退回到安全的預設值，因此通知絕不會被阻擋。",
        "enableCustomTemplates": "啟用自訂訊息範本",
        "enableCustomTemplatesHelp": "停用時，RUBISE 對每則通知都使用內建的語言預設值。",
        "language": {
          "label": "語言",
          "devicesUsing": "有{count}個裝置使用此通知語言。",
          "impact": "除非裝置有自己的裝置覆寫，否則此處的變更會影響{count}個裝置。"
        },
        "eventType": {
          "label": "事件類型",
          "defaultDescription": "此通知事件的範本。"
        },
        "editor": "範本",
        "titleField": "標題",
        "messageField": "訊息",
        "subtitleField": "副標題",
        "imageField": "通知圖片",
        "imageHelp": "選用的 Home Assistant 路徑，以 /api/ 或 /local/ 開頭。RUBISE 會使用已登入的帳號，直接下載一張圖片；重新導向、不支援的類型，以及超過 2 MB 的檔案都會被拒絕。",
        "imagePreview": "圖片：{path}",
        "advancedActions": "選用的動作標籤",
        "primaryAction": "主要動作標籤",
        "secondaryAction": "次要動作標籤",
        "actionLabelsHelp": "動作標籤會為支援的通知平台儲存。留空則繼承預設值。",
        "placeholders": {
          "title": "可用的預留位置",
          "description": "點擊預留位置即可複製。只允許列出的預留位置；未知或不安全的預留位置，會在驗證時被拒絕。請使用已翻譯的標籤預留位置，例如 {mode_label}、{alarm_state_label} 和 {severity_label}，讓收件人更容易理解。",
          "translatedLabels": "已翻譯的標籤",
          "translatedLabelsHelp": "用於以所選通知語言顯示警報狀態、模式、嚴重程度、感測器類型、來源、動作、結果和原因。",
          "namesAndIds": "名稱和 ID",
          "namesAndIdsHelp": "來自事件的名稱和識別碼，例如感測器、區域、使用者、事件、規則或排程的詳細資料。",
          "timing": "時間",
          "timingHelp": "易讀的時間預留位置，例如 {duration_text} 和 {remaining_text}，會依所選的通知語言在地化。",
          "rawAdvanced": "原始的進階值",
          "rawAdvancedHelp": "原始預留位置對診斷或外部自動化可能很有用，但可能顯示儲存的 ID，例如 armed_home。",
          "other": "其他預留位置",
          "otherHelp": "此通知事件支援的其他安全值。"
        },
        "preview": {
          "title": "預覽",
          "action": "預覽訊息",
          "ok": "預覽正常",
          "invalid": "範本無效"
        },
        "defaultPreview": "語言預設值",
        "customPreview": "自訂預覽",
        "resetEvent": "重設事件",
        "resetLanguage": "重設語言",
        "resetAll": "重設所有範本",
        "sendTest": "傳送測試",
        "testTarget": "測試目標",
        "selectTarget": "選擇裝置或群組",
        "testHelp": "使用範例事件資料傳送測試通知。路由和嚴重程度的行為維持不變。",
        "testSent": "測試通知已傳送。",
        "saved": "通知範本已儲存。",
        "futureReady": "此事件類型可用於範本，但目前的管道可能還不會發出它。",
        "emergencyWarning": "SOS、脅迫和警報觸發的訊息，是緊急訊息。請讓它們保持清楚且易於辨認。",
        "fallback": {
          "custom": "使用自訂範本",
          "languageDefault": "使用語言預設值",
          "englishDefault": "使用英文預設值",
          "hardcoded": "使用緊急備援"
        },
        "validation": {
          "empty_required": "此緊急事件必須填寫此欄位",
          "unsupported_syntax": "僅支援簡單的 {name} 預留位置。不允許括號、方括號、| 和 ;。",
          "invalid_media_path": "請使用安全的 Home Assistant /api/ 或 /local/ 圖片路徑",
          "media_placeholders_not_supported": "圖片路徑不能包含預留位置",
          "unknown_placeholder": "未知的預留位置",
          "sensitive_placeholder": "不允許敏感的預留位置",
          "too_long": "文字太長",
          "missing_recommended_placeholder": "缺少建議的預留位置",
          "critical_terms_missing": "緊急範本必須清楚提到緊急的類型",
          "target_required": "請選擇測試目標",
          "save_failed": "儲存失敗",
          "preview_failed": "預覽失敗",
          "test_failed": "測試失敗",
          "invalid": "範本無效",
          "errorTitle": "範本錯誤",
          "raw_duration_seconds": "這使用的是原始秒數。請使用 {duration_text} 或 {remaining_text}，讓通知更自然。",
          "raw_enum_placeholder": "此預留位置會插入內部值。請使用相符的 *_label 預留位置，以取得已翻譯的通知文字。"
        },
        "importExport": "匯入／匯出",
        "importExportHelp": "只匯出自訂的覆寫。匯入內容在取代目前的覆寫之前會先被驗證。",
        "exportTemplates": "匯出範本",
        "importTemplates": "匯入範本",
        "importJson": "範本 JSON",
        "importInvalidJson": "範本匯入必須是有效的 JSON。",
        "importFailed": "範本匯入失敗。",
        "importSucceeded": "範本匯入完成。",
        "loadFailed": "載入通知範本失敗。",
        "updateFailed": "更新通知範本失敗。",
        "resetFailed": "重設通知範本失敗。",
        "exportFailed": "範本匯出失敗。",
        "scope": {
          "label": "編輯範圍",
          "language": "語言",
          "device": "裝置"
        },
        "device": {
          "label": "裝置",
          "fallback": "裝置語言：{language}。備援順序：裝置覆寫，然後是語言覆寫，然後是語言預設值，最後是英文預設值。",
          "inheritsLanguage": "在你儲存裝置覆寫之前，此裝置目前會繼承自訂的{language}範本。"
        },
        "titleTemplate": {
          "label": "標題範本"
        },
        "bodyTemplate": {
          "label": "訊息範本"
        },
        "resetDevice": "重設裝置",
        "fallbackChain": "裝置覆寫 -> 語言覆寫 -> 語言預設值 -> 英文預設值 -> 緊急備援",
        "statusHelp": "所選的範本會自動依循備援鏈。無效的自訂文字，在送達時會被忽略。",
        "actions": {
          "save": "儲存覆寫",
          "reset": "重設為預設值",
          "test": "傳送測試通知",
          "import": "匯入範本",
          "export": "匯出範本",
          "saveLanguageOverride": "儲存語言覆寫",
          "saveDeviceOverride": "儲存裝置覆寫",
          "resetThisEvent": "重設此事件",
          "resetSelectedLanguage": "重設所選的語言",
          "resetSelectedDevice": "重設所選的裝置",
          "resetAllCustomTemplates": "重設所有自訂範本"
        },
        "status": {
          "usingDefault": "使用預設值",
          "languageOverride": "自訂語言覆寫啟動中",
          "deviceOverride": "自訂裝置覆寫啟動中",
          "deviceAndLanguageOverride": "裝置覆寫啟動中；同時也有語言覆寫",
          "inheritsLanguageOverride": "繼承語言覆寫",
          "invalidIgnored": "無效的覆寫已被忽略",
          "unsavedChanges": "未儲存的變更",
          "languageOverrideActive": "自訂語言覆寫啟動中",
          "deviceOverrideActive": "自訂裝置覆寫啟動中",
          "languageOverrideAvailable": "有可用的語言覆寫"
        },
        "errors": {
          "unknownPlaceholder": "未知的預留位置",
          "noDevices": "尚未設定通知裝置。在建立裝置專屬的訊息覆寫之前，請先新增通知裝置。",
          "saveFailed": "儲存失敗",
          "previewFailed": "預覽失敗"
        },
        "confirmReset": {
          "title": "要重設通知範本嗎？",
          "body": "要將此覆寫重設為繼承的預設值嗎？送達會繼續使用備援鏈。",
          "allBody": "要重設所有自訂的通知範本嗎？內建的語言預設值會被保留。"
        },
        "mode": {
          "languageTemplates": "語言範本",
          "deviceTemplates": "裝置範本"
        },
        "languageList": {
          "title": "語言範本",
          "deviceCount": "{count}個裝置",
          "customCount": "{count}個自訂範本",
          "usingDefaults": "使用預設值"
        },
        "deviceList": {
          "title": "裝置範本",
          "customCount": "{count}個裝置覆寫",
          "usingInherited": "使用語言／預設範本"
        },
        "inheritedPreview": "繼承的備援",
        "devicePreview": "裝置自訂預覽",
        "resetOptions": "重設選項",
        "resetOptionsHelp": "重設動作只會移除自訂的覆寫。內建的預設值和稽核安全的備援行為仍然可用。",
        "fallbackOrder": {
          "title": "備援順序",
          "view": "檢視備援順序",
          "deviceOverride": "裝置覆寫",
          "languageOverride": "語言覆寫",
          "languageDefault": "語言預設值",
          "englishDefault": "英文預設值",
          "emergencyFallback": "緊急備援"
        },
        "warnings": {
          "title": "範本警告",
          "saveAnyway": "仍要儲存",
          "ignoreForTemplate": "對此範本忽略",
          "insertPlaceholder": "插入 {placeholder}",
          "missingPlaceholder": {
            "title": "缺少建議的預留位置：{placeholder}",
            "description": "此預留位置會插入 RUBISE 已翻譯的警報狀態或事件值，例如「已觸發」、「在家設防」或「已撤防」。它可以幫助收件人了解通知的起因，但如果你的自訂措辭更清楚，也可以省略它。"
          },
          "emergencyClarity": {
            "title": "緊急情況的清晰度警告",
            "description": "此通知用於 SOS、脅迫、緊急求助或緊急情況。請讓收件人清楚知道緊急的類型。你可以使用 {incident_type}、{source}、{time}，或以此語言寫出你自己清楚的措辭。"
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} 顯示的是儲存的值，而不是翻譯後的文字",
            "description": "這會插入內部值，例如 armed_home。當收件人應該看到其通知語言的措辭時，請使用 {replacement}。"
          }
        },
        "stateLabels": {
          "title": "狀態標籤",
          "description": "{alarm_state_label}、{mode_label} 和 {severity_label} 會使用 RUBISE 為所選通知語言翻譯的標籤。像 {mode} 這樣的原始預留位置，仍可用於進階或診斷的範本。",
          "triggered": "已觸發",
          "armedHome": "在家設防",
          "armedAway": "離家設防",
          "disarmed": "已撤防",
          "pending": "等待中",
          "sosTriggered": "SOS／脅迫已觸發",
          "sosCleared": "SOS／脅迫已解除"
        },
        "unsaved": {
          "title": "未儲存的範本變更",
          "body": "你有未儲存的範本變更。請儲存、捨棄，或取消以繼續編輯。",
          "save": "儲存",
          "discard": "捨棄",
          "cancel": "取消"
        },
        "actionLabels": {
          "acknowledge": "確認",
          "arm": "設防",
          "arm_now": "立即設防",
          "clear": "解除",
          "clear_with_pin": "以 PIN 解除",
          "disarm": "撤防",
          "disarm_with_pin": "以 PIN 撤防",
          "false_alarm": "誤報",
          "false_alarm_with_pin": "誤報 (PIN)",
          "open": "開啟動作",
          "open_rubise": "開啟 RUBISE",
          "silence": "靜音動作",
          "silence_siren": "靜音警報器",
          "silence_siren_with_pin": "靜音警報器 (PIN)"
        },
        "delivery": {
          "title": "送達行為",
          "description": "選擇此事件如何送達。這控制靜音、震動、聲音和音量覆寫的行為，而不是訊息的文字。",
          "resolved": "解析出的送達：{behavior}，來自{source}。",
          "preview": "送達：{behavior}，來自{source}。",
          "guideTitle": "送達行為指南",
          "guide": "「事件預設值」會對所選的通知類型，保持 RUBISE 建議的行為。「裝置預設值」使用每個目標裝置預設的靜音、震動或聲音模式。嚴重程度的選項，使用該裝置的嚴重程度行為表，而且如果裝置允許，可能會使用音量覆寫。",
          "options": {
            "inherit": "使用事件預設值",
            "device_default": "使用裝置預設模式",
            "info": "資訊",
            "warning": "警告",
            "critical": "嚴重",
            "emergency": "緊急",
            "rule_severity": "使用規則嚴重程度"
          },
          "optionDescriptions": {
            "inherit": "對此事件類型，使用 RUBISE 預設的送達行為。",
            "device_default": "使用每個目標裝置的預設通知模式。這是一般的警報生命週期路徑。",
            "info": "依每個裝置的「資訊」嚴重程度行為，以「資訊」送達。",
            "warning": "依每個裝置的「警告」嚴重程度行為，以「警告」送達。",
            "critical": "依每個裝置的「嚴重」嚴重程度行為，以「嚴重」送達。",
            "emergency": "依每個裝置的「緊急」嚴重程度行為，以「緊急」送達。",
            "rule_severity": "使用感測器提醒規則或事件情境所帶有的嚴重程度。"
          },
          "sources": {
            "runtime_override": "預覽覆寫",
            "device_override": "裝置覆寫",
            "language_override": "語言覆寫",
            "event_default": "事件預設值",
            "safe_fallback": "安全備援"
          },
          "testResult": "上次測試使用了來自{source}的{behavior}。有效模式：{mode}。音量覆寫：{override}。",
          "ruleSeverityUnavailable": "只有對帶有規則或事件嚴重程度的通知類型（例如感測器提醒），才會顯示規則嚴重程度。",
          "recommendations": {
            "general": "除非此事件需要刻意的送達覆寫，否則請使用事件預設值。",
            "alarm": "警報生命週期事件的建議：使用裝置預設模式，讓警報相關的通知，跟隨每個裝置的預設通知模式。",
            "sos": "SOS／脅迫事件的建議：緊急嚴重程度，除非靜默脅迫的原則刻意讓送達保持安靜。",
            "sensorAlert": "感測器提醒的建議：使用規則嚴重程度，讓每條提醒規則自行決定通知是資訊、警告、嚴重還是緊急。"
          },
          "selected": "已選擇：{behavior}",
          "useEventDefaultWithValue": "使用事件預設值 · {behavior}",
          "useInheritedWithValue": "使用繼承的行為 · {behavior}，來自{source}",
          "fromSource": "{behavior}，來自{source}",
          "effective": "有效：{behavior}",
          "sourceLabel": "來源：{source}",
          "behavior": {
            "inherit": "繼承的行為",
            "device_default": "裝置預設模式",
            "info": "資訊",
            "warning": "警告",
            "critical": "嚴重",
            "emergency": "緊急",
            "rule_severity": "規則嚴重程度"
          },
          "source": {
            "runtime_override": "預覽覆寫",
            "device_override": "裝置覆寫",
            "language_override": "語言覆寫",
            "event_default": "事件預設值",
            "rule_severity": "感測器提醒規則",
            "safe_fallback": "安全備援",
            "invalid_fallback": "無效的備援",
            "languageOverrideNamed": "{language}語言覆寫",
            "deviceOverrideNamed": "{device}裝置覆寫"
          },
          "receipts": {
            "title": "Companion 回條確認",
            "description": "要求 Home Assistant Companion 應用程式確認此通知已送達行動裝置。不支援的目標，仍只會顯示為已被 Home Assistant 接受。",
            "inherit": "使用裝置和歷程記錄設定",
            "request": "要求回條確認",
            "disabled": "不要求回條"
          },
          "modeSeverityInheritance": "對於「警報已觸發」和「仍在觸發中的提醒」，「繼承」會使用事件開始時所擷取的設防模式嚴重程度。訊息編輯器中明確的選擇優先；明確選擇「裝置預設值」，則會繞過設防模式的嚴重程度。"
        },
        "testFailed": "無法傳送測試通知。",
        "rubise": {
          "deviceDeliveryNote": "此手機使用 RUBISE 應用程式。標題、內文與按鈕標籤會依你輸入的內容原樣顯示。嚴重程度只能在嚴重與緊急之間選擇；聲音、震動與音量覆寫僅適用於使用 Companion 應用程式的手機。",
          "companionBehavior": "遵循所選行為：聲音、震動、通知頻道，以及裝置允許時的音量覆寫。",
          "appBehavior": "顯示你的標題、內文與按鈕。警報、SOS 與脅迫通知一律使用警報頻道，嚴重程度在嚴重與緊急之間選擇，脅迫則保持靜默。手機上的自訂通知設定可能會讓提醒更低調。",
          "lengthHint": "透過雲端傳送時，使用 RUBISE 應用程式的手機最多顯示 128 位元組的標題與 512 位元組的內文。",
          "actionLengthHint": "透過雲端傳送時，使用 RUBISE 應用程式的手機每個按鈕標籤最多顯示 40 個字元。",
          "titleCut": "此標題超過 128 位元組，透過雲端傳送時將被截斷。",
          "bodyCut": "此內文超過 512 位元組，透過雲端傳送時將被截斷。",
          "speechNote": "不應唸出姓名的語音提醒，僅在你的文字不含人員、感測器或區域佔位符時才使用你的文字，否則使用預設措辭。",
          "lockScreenNote": "若手機在鎖定畫面上隱藏通知詳細資料，RUBISE 應用程式會在那裡顯示其一般文字，而不是此訊息。",
          "previewTitle": "RUBISE 應用程式預覽：{{device}}",
          "previewSeverity": "顯示為：{{severity}}",
          "severity": {
            "emergency": "緊急（警報頻道）",
            "critical": "嚴重（警報頻道）",
            "high": "高優先順序",
            "app_default": "應用程式預設"
          }
        },
        "textFallback": "如果此事件沒有自己的文字，則會使用你為「{{event}}」撰寫的文字。"
      },
      "messageEvents": {
        "alarmTriggered": "警報已觸發",
        "alarmDisarmed": "警報已撤防",
        "alarmArmed": "警報已設防",
        "alarmArmedHome": "在家設防",
        "alarmArmedAway": "離家設防",
        "alarmArmedNight": "夜間設防",
        "alarmArmedVacation": "度假設防",
        "alarmArmedCustomBypass": "自訂略過設防",
        "alarmPending": "警報等待中",
        "entryDelay": "進入延遲",
        "exitDelay": "離開延遲",
        "invalidPin": "無效的 PIN",
        "failedPin": "PIN 錯誤",
        "pinLockout": "PIN 鎖定",
        "lockedOut": "系統鎖定",
        "sensorAlert": "感測器提醒",
        "zoneAlert": "區域提醒",
        "sosIncidentCreated": "已建立 SOS 事件",
        "sosIncidentCleared": "SOS 事件已解除",
        "duressIncidentCreated": "已建立脅迫事件",
        "duressIncidentCleared": "脅迫事件已解除",
        "sosTriggered": "SOS／脅迫已觸發",
        "reminderAlarmActive": "警報仍在進行中的提醒",
        "alarmStillActive": "警報仍在進行中",
        "reminderSensorOpen": "感測器仍開啟的提醒",
        "sensorAnomaly": "感測器異常",
        "rfBridgeSensorEvent": "RF Bridge 感測器事件",
        "rfBridgeWarning": "RF Bridge 警告",
        "esphomePanelCommandResult": "ESPHome 面板指令結果",
        "vacationScheduleRun": "度假排程執行",
        "alarmSchedulerRun": "警報排程器執行",
        "actionScheduleRun": "動作排程執行",
        "alarmEscalation": "警報升級",
        "sosEscalation": "SOS 升級",
        "duressEscalation": "脅迫升級",
        "alarmTriggeredActionable": "警報已觸發（含動作）",
        "sosIncidentCreatedActionable": "已建立 SOS 事件（含動作）",
        "duressIncidentCreatedActionable": "已建立脅迫事件（含動作）",
        "notificationActionResult": "通知動作結果",
        "alarmActionDisarmAccepted": "警報撤防已被接受",
        "alarmActionDisarmRejected": "警報撤防被拒絕",
        "sosActionClearAccepted": "SOS 解除已被接受",
        "sosActionClearRejected": "SOS 解除被拒絕",
        "sosActionAcknowledgeAccepted": "SOS 確認已被接受",
        "sosActionAcknowledgeRejected": "SOS 確認被拒絕",
        "notificationActionExpired": "通知動作已過期",
        "notificationActionNoLongerApplies": "通知動作已不適用",
        "alarmStillTriggeredReminder": "警報仍在觸發中的提醒",
        "alarmStillTriggeredReminderActionable": "警報仍在觸發中的提醒（含動作）",
        "sosStillActiveReminder": "SOS 仍在進行中的提醒",
        "sosStillActiveReminderActionable": "SOS 仍在進行中的提醒（含動作）",
        "duressStillActiveReminder": "脅迫仍在進行中的提醒",
        "duressStillActiveReminderActionable": "脅迫仍在進行中的提醒（含動作）",
        "entryDelayStarted": "進入延遲已開始",
        "entryDelayStartedActionable": "進入延遲已開始（含動作）",
        "entryDelayActionDisarmAccepted": "進入延遲撤防已被接受",
        "entryDelayActionDisarmRejected": "進入延遲撤防被拒絕",
        "phoneDepartureQuickArmPrompt": "手機離開快速設防提示",
        "smartArmConfirmation": "智慧設防確認",
        "phoneDepartureArmSuccess": "手機離開設防成功",
        "phoneDepartureArmBlocked": "手機離開設防被封鎖",
        "phoneDepartureArmFailed": "手機離開設防失敗",
        "phoneDepartureArmSkipped": "手機離開設防已略過",
        "armRequestAlreadyArmed": "設防要求時已設防",
        "sensorTamper": "感測器防拆",
        "sensorOffline": "感測器離線",
        "sensorBatteryLow": "感測器電量不足",
        "alarmActionSilenceAccepted": "警報器靜音已被接受",
        "alarmActionSilenceRejected": "警報器靜音被拒絕",
        "armedWithOpenSensors": "在感測器開啟的情況下設防",
        "userAbsenceStarted": "缺席已開始",
        "userAbsenceEnded": "缺席已結束",
        "tagUsed": "標籤已使用"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "當警報進入已觸發狀態時傳送。",
        "alarm_disarmed": "當警報被撤防時傳送。",
        "alarm_armed": "當警報被設防時傳送。",
        "alarm_armed_home": "當居家模式被設防時傳送。",
        "alarm_armed_away": "當離家模式被設防時傳送。",
        "alarm_armed_night": "當夜間模式被設防時傳送。",
        "alarm_armed_vacation": "當度假模式被設防時傳送。",
        "alarm_armed_custom_bypass": "當自訂略過模式被設防時傳送。",
        "alarm_pending": "在進入或離開延遲期間傳送。",
        "entry_delay": "當進入延遲開始時傳送。",
        "exit_delay": "當離開延遲開始時傳送。",
        "invalid_pin": "當輸入無效的 PIN 時傳送。",
        "failed_pin": "當 PIN 嘗試失敗時傳送。",
        "pin_lockout": "當 PIN 鎖定啟動時傳送。",
        "locked_out": "當系統被鎖定時傳送。",
        "sensor_alert": "當感測器提醒規則觸發時傳送。",
        "zone_alert": "當區域提醒規則觸發時傳送。",
        "sos_incident_created": "當建立 SOS 緊急事件時傳送。",
        "sos_incident_cleared": "當 SOS 事件被解除時傳送。",
        "duress_incident_created": "當使用脅迫 PIN 或脅迫來源時傳送。",
        "duress_incident_cleared": "當脅迫事件被解除時傳送。",
        "sos_triggered": "當 SOS 或脅迫被觸發時傳送。",
        "reminder_alarm_active": "當警報仍處於啟動狀態，且啟用了提醒時傳送。",
        "alarm_still_active": "在警報仍處於啟動狀態時傳送。",
        "reminder_sensor_open": "當受監看的感測器保持開啟時傳送。",
        "sensor_anomaly": "當 RUBISE 回報感測器異常時傳送。",
        "rf_bridge_sensor_event": "針對 RF Bridge 感測器活動通知傳送。",
        "rf_bridge_warning": "針對 RF Bridge 警告通知傳送。",
        "esphome_panel_command_result": "當 ESPHome 面板指令回報結果時傳送。",
        "vacation_schedule_run": "當度假排程執行時傳送。",
        "alarm_scheduler_run": "當警報排程執行時傳送。",
        "action_schedule_run": "當動作排程執行時傳送。",
        "alarm_escalation": "在警報仍處於觸發狀態之後，警報升級觸發時傳送。",
        "sos_escalation": "在事件仍處於啟動狀態之後，SOS 升級觸發時傳送。",
        "duress_escalation": "在脅迫事件仍處於啟動狀態之後，脅迫升級觸發時傳送。",
        "alarm_triggered_actionable": "當警報進入已觸發狀態，且啟用了可操作的按鈕時傳送。",
        "sos_incident_created_actionable": "當建立 SOS 緊急事件，且啟用了可操作的按鈕時傳送。",
        "duress_incident_created_actionable": "當建立脅迫事件，且啟用了可操作的按鈕時傳送。",
        "notification_action_result": "在通知動作被接受或拒絕之後傳送。",
        "alarm_action_disarm_accepted": "當通知撤防成功時，傳送到執行動作的裝置。",
        "alarm_action_disarm_rejected": "當通知撤防被拒絕時，傳送到執行動作的裝置。",
        "sos_action_clear_accepted": "當 SOS 解除成功時，傳送到執行動作的裝置。",
        "sos_action_clear_rejected": "當 SOS 解除被拒絕時，傳送到執行動作的裝置。",
        "sos_action_acknowledge_accepted": "當 SOS 確認成功時，傳送到執行動作的裝置。",
        "sos_action_acknowledge_rejected": "當 SOS 確認被拒絕時，傳送到執行動作的裝置。",
        "notification_action_expired": "當免 PIN 的通知動作已過期時傳送。",
        "notification_action_no_longer_applies": "當通知動作已不符合目前的警報或事件狀態時傳送。",
        "alarm_still_triggered_reminder": "當警報仍處於觸發狀態，且啟用了提醒通知時傳送。",
        "alarm_still_triggered_reminder_actionable": "當警報仍處於觸發狀態，且提醒通知包含動作按鈕時傳送。",
        "sos_still_active_reminder": "當 SOS 事件仍處於啟動狀態，且啟用了提醒通知時傳送。",
        "sos_still_active_reminder_actionable": "當 SOS 事件仍處於啟動狀態，且提醒通知包含動作按鈕時傳送。",
        "duress_still_active_reminder": "當脅迫事件仍處於啟動狀態，且啟用了提醒通知時傳送。",
        "duress_still_active_reminder_actionable": "當脅迫事件仍處於啟動狀態，且提醒通知包含動作按鈕時傳送。",
        "entry_delay_started": "當受保護的感測器在警報完全觸發之前，啟動進入延遲時傳送。",
        "entry_delay_started_actionable": "當進入延遲開始，且啟用了可操作的按鈕時傳送。",
        "entry_delay_action_disarm_accepted": "當進入延遲撤防成功時，傳送到執行動作的裝置。",
        "entry_delay_action_disarm_rejected": "當進入延遲撤防被拒絕時，傳送到執行動作的裝置。",
        "phone_departure_quick_arm_prompt": "當設定檔要求快速設防核准時，傳送到已設定的離開裝置。",
        "smart_arm_confirmation": "當智慧設防觸發需要確認時，傳送到可以設防的手機。",
        "phone_departure_arm_success": "當手機離開設防的要求成功時傳送。",
        "phone_departure_arm_blocked": "當手機離開設防的要求被封鎖（例如警報已設防）時傳送。",
        "phone_departure_arm_failed": "當手機離開設防的要求，未通過一般驗證時傳送。",
        "phone_departure_arm_skipped": "當手機離開設定檔刻意略過設防或提示時傳送。",
        "arm_request_already_armed": "當設防要求因警報已設防而被拒絕時傳送。",
        "sensor_tamper": "當 MQTT 感測器回報被防拆時傳送。",
        "sensor_battery_low": "當 MQTT 感測器回報電量不足時傳送。",
        "sensor_offline": "當 MQTT 感測器回報離線，或停止傳送訊息的時間超過其監督時間時傳送。",
        "alarm_action_silence_accepted": "當從通知將警報器靜音成功時，傳送到執行動作的裝置。",
        "alarm_action_silence_rejected": "當從通知將警報器靜音失敗時，傳送到執行動作的裝置。",
        "armed_with_open_sensors": "當警報在門、窗或接點仍開啟時被設防時傳送。",
        "user_absence_started": "在缺席者自己的手機上，於其缺席開始或結束時間變更時傳送。「直到」的文字預留位置，會顯示「直到」加上結束時間，或「直到有人結束你的缺席」。",
        "user_absence_ended": "在此人自己的手機上，於其缺席結束或到期時傳送。",
        "tag_used": "有人使用設定為通知管理員的標籤時，傳送給管理員。"
      },
      "actionable": {
        "title": "可操作",
        "description": "為警報和 SOS／脅迫事件，新增選用的行動通知按鈕。停用此項時，現有的通知保持不變。",
        "defaultOff": "預設為停用。請只對受信任的行動應用程式裝置啟用。受 PIN 保護的動作仍然有效，並會在被點擊時，對照目前的警報或 SOS 狀態進行檢查。",
        "enable": "啟用可操作的通知",
        "enableHelp": "允許 RUBISE 為所選的行動通知，附加安全的動作按鈕。",
        "openUri": "開啟 RUBISE URI",
        "openUriHelp": "「開啟 RUBISE」動作所使用的 URI，例如 /lovelace 或儀表板路徑。",
        "openRubise": "顯示「開啟 RUBISE」動作",
        "requireUnlock": "在支援時要求裝置解鎖",
        "expiration": "動作的最長期限（秒）",
        "expirationHelp": "使用 0 表示沒有時間限制，或使用 60 到 604800 秒。按鈕仍是一次性的，而且只在同一個事件、警報狀態、裝置指派和使用者權限仍然適用時才有效。",
        "display": {
          "title": "可操作通知的顯示",
          "description": "控制可操作的警報和 SOS 通知在行動裝置上的顯示方式。取代模式只影響可見的通知；它們不會撤銷較舊的、受 PIN 保護的動作。",
          "mode": "可操作通知的顯示模式",
          "compatibility": "相容模式",
          "compatibilityDescription": "保持目前的通知行為。相容性最佳，也是現有系統的預設值。",
          "replace_per_incident": "依事件取代",
          "replace_per_incidentDescription": "每個警報或 SOS 事件，只使用一則可見的可操作通知。在支援的行動應用程式上，進入延遲、已觸發、提醒和升級的更新，會取代先前的事件通知。",
          "clear_then_replace": "先清除再取代",
          "clear_then_replaceDescription": "在傳送更新的通知之前，先清除先前可見的事件通知。僅在「依事件取代」在你的 Android 裝置上不可靠時才使用。",
          "warning": "這只影響通知的呈現。來自較舊通知、受 PIN 保護的動作，仍然需要有效的 PIN，並會對照目前的警報或 SOS 狀態進行評估。"
        },
        "alarm": {
          "title": "警報觸發的動作",
          "description": "為警報觸發的通知，新增安全的動作。撤防一律會要求 PIN，並通過一般的警報管道。",
          "enable": "啟用警報動作",
          "enableHelp": "將動作附加到警報觸發的通知。",
          "disarmWithPin": "顯示「以 PIN 撤防」",
          "pinSafety": "從通知撤防，絕不會繞過 PIN 驗證或鎖定。受 PIN 保護的動作，仍可從較舊的通知使用，但它們一律會對照目前的警報狀態執行。",
          "reminderActions": "在警報提醒上顯示動作",
          "silenceSiren": "警報器靜音（警報仍處於觸發狀態；每個 RUBISE 面板都會安靜下來，自動化會收到一個事件）",
          "falseAlarm": "標記為誤報（撤防，並將事件記錄為誤報）"
        },
        "sos": {
          "title": "SOS／脅迫的動作",
          "description": "為 SOS／脅迫通知，新增確認、解除和開啟的動作。解除仍受已設定的原則保護。",
          "enable": "啟用 SOS／脅迫的動作",
          "enableHelp": "將動作附加到 SOS／脅迫的事件通知。",
          "acknowledge": "顯示「確認」動作",
          "acknowledgePolicy": "確認原則",
          "acknowledgePolicyHelp": "選擇從通知確認，是否需要管理員 PIN。",
          "clear": "顯示「解除」動作",
          "clearPolicy": "解除原則",
          "clearPolicyHelp": "選擇通知可以如何解除進行中的事件。",
          "trustedDevices": "受信任的解除裝置",
          "trustedDevicesHelp": "只有所選的行動裝置，才能在沒有管理員 PIN 的情況下解除。請謹慎使用。",
          "noMobileDevices": "尚未設定行動應用程式通知裝置。",
          "safety": "靜默脅迫在一般的介面上保持平靜。以管理員 PIN 進行的 SOS 動作會持久保留，並適用於目前的事件；受信任的免 PIN 動作，則僅限於其原本的事件。",
          "reminderActions": "在 SOS／脅迫的提醒上顯示動作"
        },
        "policies": {
          "no_pin": "不需 PIN",
          "admin_pin": "需要管理員 PIN",
          "trusted_device_no_pin": "受信任的裝置，免 PIN",
          "disabled": "已停用"
        },
        "confirmations": {
          "title": "動作結果確認",
          "description": "在通知動作處理完畢之後，RUBISE 可以盡力將確認傳回給點擊該動作的裝置。",
          "enable": "啟用動作結果確認",
          "enableHelp": "確認只會傳送到執行動作的裝置，而且絕不包含提交的 PIN 文字。",
          "accepted": "傳送已接受的確認",
          "rejected": "傳送已拒絕的確認",
          "expired": "傳送已過期或已不適用的確認",
          "silentDuressStyle": "靜默脅迫的確認樣式",
          "silentDuressStyleHelp": "選擇靜默脅迫的動作成功時，要傳送多少詳細資料。",
          "bestEffort": "確認的送達是盡力而為。即使確認通知失敗，也絕不會撤銷已完成的動作。",
          "styles": {
            "none": "不確認",
            "generic": "通用的確認",
            "full": "完整的緊急詳細資料"
          }
        },
        "entryDelay": {
          "title": "進入延遲的動作",
          "description": "為警報前的進入延遲警告，新增安全的動作。這些會在警報完全觸發之前傳送。",
          "enable": "啟用進入延遲的動作",
          "enableHelp": "將動作附加到進入延遲的警告通知。",
          "disarmWithPin": "顯示「以 PIN 撤防」",
          "pinSafety": "進入延遲的撤防，一律會要求 PIN，並使用一般的警報管道。較舊的 PIN 動作，只有在目前的狀態和 PIN 驗證允許時才會被接受。"
        },
        "secureDevice": {
          "unassigned": "未指派",
          "profiles": {
            "personal": "個人",
            "notification_only": "僅通知",
            "shared_alarm_interface": "警報面板"
          },
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "安全裝置核准",
            "secure_device_with_pin_fallback": "安全裝置，PIN 為備援"
          },
          "notConfigured": "PIN 或僅通知",
          "openCredentialManager": "管理裝置指派",
          "configured": "已設定安全核准",
          "title": "受保護動作的授權",
          "globalPolicy": "全域受保護動作原則",
          "policyHelp": {
            "rubise_pin": "保留現有的內嵌 RUBISE PIN 工作流程。",
            "secure_device": "只對已就緒的、已指派的個人裝置，提供一次性的安全核准按鈕。",
            "secure_device_with_pin_fallback": "優先使用安全裝置核准；當功能或就緒狀態無法使用時，產生現有的 PIN 工作流程。"
          },
          "sosUnchanged": "SOS 的確認和解除，仍使用其現有的 PIN 或明確受信任裝置的原則。",
          "description": "選擇警報動作全系統的預設值。裝置指派、使用設定檔、功能和各動作的覆寫，在憑證管理中管理。"
        }
      },
      "rulesPanel": {
        "title": "通知規則",
        "description": "選擇誰會收到警報、SOS、感測器和系統的通知事件。為未解決的事件設定重複提醒。",
        "eventRouting": "事件路由",
        "repeatPolicies": "重複／提醒原則",
        "reminderPolicy": "仍在觸發中的提醒原則",
        "reminderPolicyDescription": "當警報或 SOS 狀態仍未解決時，傳送後續通知。",
        "remindersAreFollowUps": "提醒不是新的警報事件。它們是針對未解決的警報或 SOS 狀態的後續通知。",
        "diagnostics": "規則診斷",
        "diagnosticsDescription": "目前路由設定的快速計數。",
        "routingCount": "{count}條事件路由",
        "enabledDevicesCount": "{count}個已啟用的裝置",
        "followsRule": "跟隨「{rule}」，直到你變更它為止。",
        "phoneChoices": "在人們的手機上",
        "safetyLocked": "安全提醒：始終啟動。手機只能停止所有提醒。",
        "alwaysOn": "始終啟動（人們無法將它關閉）",
        "whoCanTurnOn": "還有誰可以將它開啟",
        "optIn": {
          "anyone": "任何人",
          "admins": "僅限管理員",
          "none": "沒有人"
        },
        "ringThrough": "透過靜音和勿擾模式提醒",
        "ringThroughHelp": "可穿透手機的靜音和勿擾模式。每支 RUBISE 手機仍遵循自己的設定：震動仍是震動。"
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "仍在觸發中的活動提醒",
          "description": "在冷卻時間之後，當警報仍處於觸發狀態時傳送提醒。"
        },
        "activityGateDescription": "活動閘控模式，會在冷卻時間之後等待新的感測器活動。計時器模式，則在冷卻時間到期、而警報仍處於觸發狀態時傳送。若要通知額外的目標或觸發自動化，請使用「升級」。",
        "requireNewSensorEvent": "需要新的感測器活動",
        "requireNewSensorEventDescription": "啟用時，只有在冷卻時間之後出現新的感測器活動，才會傳送提醒。將它關閉，則會在警報仍處於觸發狀態時，傳送以計時器為基礎的提醒。",
        "useWatchdogDelay": "使用觸發逾時作為冷卻時間",
        "useWatchdogDelayDescription": "使用設防模式的觸發逾時，作為活動提醒的冷卻時間。",
        "customDelay": "活動提醒冷卻時間",
        "customDelayDescription": "自警報觸發之後，或自上一次活動提醒之後，必須在經過這段時間後，才出現新的感測器活動。",
        "actionableReminder": "可操作的提醒",
        "actionableReminderDescription": "啟用可操作的通知時，提醒可以包含支援的動作。提醒本身仍由此分頁控制。",
        "actionableReminderActive": "當傳送到支援的行動裝置時，提醒通知會包含最新的動作按鈕。"
      },
      "individualDevices": "個別裝置",
      "history": {
        "title": "歷程記錄",
        "heading": "通知歷程記錄",
        "description": "RUBISE Home Alarm 最近的通知送達嘗試。記錄最多保留 7 天，並會自動清理。",
        "retention": "保留時間",
        "retentionDays": "{days} 天",
        "retentionHelp": "通知歷程記錄是短期的送達疑難排解歷程記錄，而不是永久的事件儲存。",
        "storeMessagePreview": "在歷程記錄中儲存通知訊息預覽",
        "storeMessagePreviewWarning": "訊息預覽可能包含警報和家庭的資訊。除非你需要送達疑難排解，否則請保持停用。",
        "retry": "重試",
        "clearHistory": "清除通知歷程記錄",
        "clearHistoryConfirm": "要清除通知歷程記錄嗎？警報歷程記錄、SOS 歷程記錄、事件和通知設定不受影響。",
        "clearHistoryDone": "通知歷程記錄已清除。",
        "clearHistoryFailed": "清除通知歷程記錄失敗。",
        "settingsSaved": "通知歷程記錄設定已儲存。",
        "settingsFailed": "儲存通知歷程記錄設定失敗。",
        "last24Hours": "過去 24 小時",
        "last2Days": "過去 2 天",
        "last3Days": "過去 3 天",
        "last7Days": "過去 7 天",
        "customRange": "自訂範圍",
        "timeRange": "時間範圍",
        "destinationDevice": "目的地裝置",
        "destinationGroup": "目的地群組",
        "result": "結果",
        "categoryFilter": "類別",
        "allDevices": "所有裝置",
        "allGroups": "所有群組",
        "allResults": "所有結果",
        "allCategories": "所有類別",
        "clearFilters": "清除篩選條件",
        "loadMore": "載入更多",
        "noRecords": "此時間範圍內沒有通知嘗試。請傳送測試通知，或等待下一個 RUBISE 事件。",
        "noMatches": "沒有符合這些篩選條件的通知。",
        "historyUnavailable": "通知歷程記錄暫時無法使用。RUBISE 仍可正常傳送通知。",
        "unknownDestination": "未知的目的地",
        "viaGroup": "經由 {group}",
        "viewDetails": "檢視",
        "directDevice": "直接裝置",
        "defaultSeverity": "裝置預設值",
        "detailTitle": "通知{status}",
        "messagePreview": "訊息預覽",
        "column": {
          "time": "時間",
          "result": "結果",
          "destination": "目的地",
          "reason": "原因",
          "category": "類別",
          "delivery": "送達",
          "details": "詳細資料"
        },
        "status": {
          "accepted": "已接受",
          "failed": "失敗",
          "skipped": "已略過",
          "pending": "待處理",
          "interrupted": "已中斷"
        },
        "resultHelp": {
          "accepted": "Home Assistant 已接受通知服務的要求。",
          "failed": "RUBISE 無法成功提交通知要求。",
          "skipped": "RUBISE 刻意沒有提交此通知。",
          "pending": "通知要求尚未得到最終結果。",
          "interrupted": "RUBISE 在得知最終結果之前，已重新啟動或重新載入。"
        },
        "category": {
          "alarm_lifecycle": "警報生命週期",
          "actionable_alarm": "可操作的警報",
          "sos_duress": "SOS／脅迫",
          "sensor_alerts": "感測器提醒",
          "temporary_access": "臨時存取",
          "phone_departure": "手機離開設防",
          "system": "系統",
          "test": "測試"
        },
        "detail": {
          "result": "結果",
          "time": "時間",
          "destination": "目的地",
          "originalRoute": "原始路由",
          "category": "類別",
          "reason": "原因",
          "severity": "嚴重程度",
          "deliveryBehavior": "送達行為",
          "language": "語言",
          "actionable": "可操作",
          "availableActions": "可用的動作",
          "sourceEvent": "來源事件",
          "failureReason": "失敗原因",
          "messagePreview": "訊息預覽",
          "sendAttemptedAt": "傳送嘗試",
          "haAcceptedAt": "Home Assistant 已接受",
          "deviceDelivery": "裝置送達確認",
          "receipt": "Companion 回條",
          "interaction": "互動",
          "deliveryResolutionSource": "解析自",
          "messageEditorScope": "訊息編輯器範圍",
          "effectiveNotificationMode": "有效的裝置模式",
          "alarmMode": "設防模式快照",
          "modeNotificationSeverity": "模式通知嚴重程度",
          "requestedDeliveryBehavior": "要求的送達行為",
          "effectiveDeliveryBehavior": "有效的送達行為",
          "authorizationMethod": "授權方式",
          "assignedUser": "指派的使用者",
          "authorizationResult": "授權結果",
          "authorizationReason": "授權原因"
        },
        "reason": {
          "alarmTriggered": "警報由 {sensor_name} 觸發",
          "entryDelay": "{sensor_name} 的進入延遲已開始",
          "stillTriggeredActivity": "警報已觸發 {minutes} 分鐘",
          "alarmEscalation": "未解決的已觸發警報的警報升級",
          "sos": "SOS／脅迫事件通知",
          "sensorAlert": "感測器提醒規則 {rule_name}",
          "temporaryAccess": "{user_name} 的臨時存取通知",
          "locationAutoArm": "{profile_name} 的手機離開設防通知",
          "test": "測試通知",
          "system": "系統通知"
        },
        "sentAt": "已於 {time} 傳送到 Home Assistant",
        "acceptedAt": "Home Assistant 已於 {time} 接受",
        "notSent": "未傳送",
        "notAccepted": "尚未被接受",
        "deviceDelivery": {
          "not_available": "此目標沒有可用的裝置送達回條。Home Assistant 已接受該要求，但 RUBISE 無法證明手機已顯示它。",
          "not_confirmed": "未經裝置確認。",
          "confirmed": "已由裝置確認。",
          "failed": "裝置送達失敗。"
        },
        "receiptThreshold": "回條逾時（分鐘）",
        "receiptThresholdHelp": "超過這段時間後，已被接受但沒有 Companion 回條的行動通知，會顯示為未觀察到回條。允許範圍：5–60 分鐘。",
        "receiptUntil": "等待到 {time}",
        "receiptState": {
          "not_requested": "未要求回條。",
          "awaiting_receipt": "正在等待 Companion 回條。",
          "receipt_confirmed": "Companion 回條已確認。",
          "receipt_confirmed_late": "Companion 回條已在逾時之後確認。",
          "receipt_event_unmatched": "看到了 Companion 的回條事件，但沒有對應到。",
          "no_receipt_observed": "未觀察到 Companion 回條。",
          "unsupported": "此目標不支援回條追蹤。"
        },
        "receiptMatch": {
          "device_alias": "已對應到裝置",
          "no_device_id": "已在沒有裝置 ID 的情況下對應",
          "token_only": "已依回條權杖對應",
          "fallback_correlation": "已依通知中繼資料對應",
          "fallback_content": "已依通知內容對應",
          "fallback_message": "已依通知訊息對應"
        },
        "receiptDiagnosticsTitle": "最近的 Companion 回條事件無法對應。",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "手機發出了回條事件，但 RUBISE 無法將它對應到單一的通知記錄。",
          "unmatched_cleared_event": "手機發出了已清除的事件，但 RUBISE 無法將它對應到單一的通知記錄。",
          "ambiguous_tokenless_receipt": "該回條事件不含送達權杖，並對應到多個待處理的通知。",
          "receipt_not_requested": "該事件對應到的通知，並未要求 Companion 回條。"
        },
        "interactionState": {
          "none": "沒有使用通知動作。",
          "action_used": "已使用通知動作。",
          "notification_cleared": "通知已清除。"
        },
        "deliveryBehavior": {
          "device_default": "裝置預設值",
          "info": "資訊",
          "warning": "警告",
          "critical": "嚴重",
          "emergency": "緊急",
          "rule_severity": "規則嚴重程度"
        },
        "notificationMode": {
          "silent": "靜音",
          "vibrate": "震動",
          "sound": "聲音"
        },
        "messageEditorScope": {
          "device": "裝置",
          "language": "語言",
          "event": "事件"
        },
        "resolutionSource": {
          "device_default": "通知裝置預設值",
          "message_editor_rule_severity": "訊息編輯器的規則嚴重程度",
          "fallback_device_default": "安全的裝置預設備援",
          "message_editor_event": "訊息編輯器的事件覆寫",
          "message_editor_device": "訊息編輯器的裝置覆寫",
          "message_editor_language": "訊息編輯器的語言覆寫",
          "arm_mode": "設防模式的事件快照",
          "message_editor_device_default": "明確的訊息編輯器裝置預設值",
          "arm_mode_device_default": "設防模式的裝置預設原則"
        },
        "authorizationResults": {
          "accepted": "已接受",
          "rejected": "已拒絕"
        },
        "authorizationMethods": {
          "rubise_pin": "RUBISE PIN",
          "secure_device": "安全裝置核准",
          "trusted_device": "明確受信任的裝置"
        }
      },
      "compatibility": {
        "targetType": "目標類型",
        "targetTypes": {
          "generic": "通知目標",
          "mobileApp": "行動應用程式",
          "eventOutput": "事件輸出",
          "notifyEntity": "Notify 實體",
          "html5Push": "瀏覽器推播（HTML5）",
          "legacyNotifyService": "舊版 notify 服務"
        },
        "outputMode": "輸出模式",
        "payloadPreset": "酬載預設",
        "payloadProfile": "酬載設定檔",
        "addEventOutput": "新增事件輸出",
        "capabilityCount": "{{count}}項功能",
        "capabilitiesTitle": "傳輸功能",
        "addTarget": "新增通知目標",
        "eventOutputSummary": "使用{{preset}}酬載預設，在{{mode}}模式下觸發一個保護隱私的 Home Assistant 事件。",
        "capabilitiesHelp": "設定僅限於此目標可以表示的功能。不支援的行動裝置聲音、重要音量和動作控制，不會被套用。",
        "eventOutputPrivacy": "事件輸出會提供一個有界限的、保護隱私的封包。它們絕不包含 PIN、動作權杖、憑證或原始的通知服務設定。",
        "capabilityCount_one": "{{count}}項功能"
      },
      "targets": {
        "status": {
          "ready": "就緒",
          "disabled": "已停用",
          "needs_attention": "需要注意"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "指派給{{user}}",
        "companionApp": "Companion 應用程式"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant 實體",
          "manual": "手動",
          "keypad": "鍵盤",
          "card_gesture": "卡片手勢",
          "esphome_panel": "ESPHome 面板",
          "pin": "PIN",
          "service": "服務",
          "test": "測試",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "智慧警報卡片",
          "esphome": "ESPHome",
          "manual_test": "設定面板測試"
        },
        "results": {
          "success": "成功",
          "failure": "失敗",
          "failed": "失敗",
          "error": "錯誤",
          "accepted": "已接受",
          "rejected": "已拒絕",
          "expired": "已過期",
          "cancelled": "已取消",
          "canceled": "已取消",
          "no_longer_applies": "已不適用",
          "ok": "確定"
        },
        "reasons": {
          "invalid_pin": "無效的 PIN",
          "pin_required": "需要 PIN",
          "code_required": "需要密碼",
          "locked_out": "已鎖定",
          "lockout": "已鎖定",
          "permission_denied": "權限被拒",
          "not_allowed": "不允許",
          "already_disarmed": "已撤防",
          "already_armed": "已設防",
          "backend_error": "後端錯誤",
          "ha_unavailable": "Home Assistant 無法使用",
          "open_sensors": "開啟的感測器",
          "location_fix_unconfirmed": "無法確認位置"
        },
        "incident_types": {
          "duress": "脅迫",
          "emergency": "緊急",
          "sos_incident": "SOS 事件",
          "duress_incident": "脅迫事件",
          "alarm_notification": "警報通知",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT 橋接",
      "description": "透過 Home Assistant 的 MQTT，橋接 RUBISE Home Alarm 的狀態、事件、指令，以及選用的感測器事件。",
      "general": {
        "enable": "啟用 MQTT 橋接",
        "status": "MQTT 狀態",
        "baseTopic": "基礎主題",
        "baseTopicHelp": "用作預設的主題前綴。現有的自訂主題不會被覆寫。",
        "qos": "QoS",
        "qosHelp": "MQTT 服務品質：0、1 或 2。"
      },
      "publishing": {
        "title": "發布",
        "availability": "發布可用狀態",
        "availabilityTopic": "可用狀態主題",
        "state": "發布狀態",
        "stateTopic": "狀態主題",
        "status": "發布詳細狀態",
        "statusTopic": "詳細狀態主題",
        "events": "發布事件",
        "eventTopic": "事件主題",
        "sensorActivity": "發布感測器活動",
        "sensorActivityHelp": "只有在啟用時，才會發布標準化的感測器活動。",
        "retainState": "保留狀態",
        "retainStateHelp": "為新的訂閱者保留最新的簡單警報狀態。",
        "retainStatus": "保留詳細狀態",
        "retainStatusHelp": "為新的訂閱者保留最新的詳細狀態 JSON。",
        "retainEvents": "保留事件"
      },
      "commands": {
        "title": "指令",
        "enable": "啟用指令主題",
        "enableHelp": "允許 MQTT 酬載，透過現有的 PIN 驗證，要求設防／撤防／狀態的動作。",
        "commandTopic": "指令主題",
        "requireCode": "指令需要 PIN",
        "requireCodeHelp": "建議使用。PIN 絕不會被記錄或發布。",
        "allowArmWithoutCode": "允許免 PIN 設防",
        "allowArmWithoutCodeHelp": "僅在停用 PIN 要求時才適用。",
        "allowDisarmWithoutCode": "允許免 PIN 撤防",
        "allowDisarmWithoutCodeHelp": "強烈不建議，除非你的 broker 和網路完全受信任。",
        "publishResults": "發布指令結果",
        "publishResultsHelp": "發布已接受／被拒絕的結果，而不暴露 PIN 值。",
        "commandResultTopic": "指令結果主題",
        "allowedSources": "允許的來源",
        "allowedSourcesHelp": "以逗號分隔的來源名稱。留空則允許任何來源。"
      },
      "sensors": {
        "title": "MQTT 感測器",
        "enableGeneric": "啟用通用的感測器事件主題",
        "enableGenericHelp": "在已設定的主題上，接受標準化的 JSON 感測器事件。",
        "sensorEventTopic": "感測器事件主題",
        "allowUnknown": "允許未知的感測器",
        "allowUnknownHelp": "只有在啟用此項或啟用自動提升時，未知的 MQTT 感測器才能記錄活動。",
        "autoPromote": "自動提升未知的感測器",
        "autoPromoteHelp": "為新的 MQTT 感測器 ID，建立感測器管理器的記錄。",
        "ignoreRetained": "忽略保留的感測器事件",
        "ignoreRetainedHelp": "建議使用。保留的 MQTT 感測器訊息，通常不應觸發警報。",
        "enableBindings": "啟用 MQTT 感測器綁定",
        "enableBindingsHelp": "為受管的感測器，訂閱感測器管理器的 MQTT 狀態主題綁定。"
      },
      "discovery": {
        "title": "探索／進階",
        "enable": "啟用 MQTT 探索",
        "enableHelp": "為外部的取用者或次要的 Home Assistant 實例，發布選用的 MQTT 探索設定。",
        "prefix": "探索前綴",
        "publishAlarmPanel": "發布警報控制面板的探索",
        "publishBinarySensors": "發布已知感測器的二元探索",
        "managedSensorSources": "受管的感測器來源",
        "managedSensorSourcesHelp": "MQTT 探索會對外提供 RUBISE Home Alarm 的受管感測器，包括 RF Bridge、MQTT、ESPHome、綁定 HA 實體，以及手動新增的感測器。",
        "sourceMqtt": "MQTT 感測器",
        "sourceRfBridge": "RF Bridge 感測器",
        "sourceEsphome": "ESPHome 感測器",
        "sourceHaEntity": "綁定 HA 實體的感測器",
        "sourceManual": "自訂／手動感測器",
        "warning": "MQTT 探索是為外部的 MQTT 取用者，或次要的 Home Assistant 實例而設計的。如果在同一個 Home Assistant 實例中啟用，可能會建立重複的實體。",
        "publishSensorActivity": "發布每個感測器的狀態主題",
        "publishSensorActivityHelp": "MQTT 探索的二元感測器，需要這項才能接收 ON/OFF 的狀態更新。",
        "retainDiscovery": "保留探索設定",
        "retainDiscoveryHelp": "建議使用，讓外部的取用者在重新連線之後，仍保有其探索設定。",
        "alarmPanelUnavailable": "當指令處理仍需要具備 PIN 感知的安全行為時，警報探索無法使用。只有在啟用 MQTT 指令，且明確允許設防和撤防都免 PIN 時，它才會變得安全。",
        "statusWarning": "探索警告：{{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "警報面板的探索已被略過（{{value}}）。",
          "binary_sensor_state_topics_disabled": "感測器探索已開啟，但每個感測器的狀態主題已關閉，因此被探索到的感測器不會更新。",
          "skipped_rf_bridge_duplicates": "為避免重複的實體，已略過 RF Bridge 感測器：{{value}}。",
          "stale_discovery_clear_failed": "無法清除舊的探索設定。",
          "discovery_publish_failed": "發布失敗的探索設定：{{value}}。"
        }
      },
      "actions": {
        "testPublish": "測試發布",
        "reload": "重新載入 MQTT 橋接",
        "publishDiscovery": "立即發布探索",
        "clearDiscovery": "清除探索設定"
      },
      "warnings": {
        "security": "MQTT 指令可以控制警報。請只在受信任的 broker 和網路上，啟用指令主題。",
        "commands": "撤防的指令應該要求 PIN。絕不要發布保留的指令訊息。",
        "retainedEvents": "保留的事件可能會讓訂閱者混淆。除非你知道你需要它，否則請保持關閉。"
      },
      "status": {
        "available": "可用",
        "unavailable": "MQTT 無法使用",
        "disabled": "已停用",
        "subscriptions": "{{count}}個啟動中的訂閱",
        "lastError": "上次錯誤：{{error}}"
      },
      "errors": {
        "reloadFailed": "重新載入 MQTT 橋接失敗。",
        "testPublishFailed": "MQTT 測試發布失敗。",
        "discoveryPublishFailed": "MQTT 探索發布失敗。",
        "discoveryClearFailed": "MQTT 探索清除失敗。"
      },
      "tagReaders": {
        "help": "MQTT 標籤讀卡機會接受來自已設定之 MQTT 主題的掃描。讀卡機會先辨識使用者；任何警報動作，仍使用一般的 RUBISE 警報管道。",
        "safety": "未知的讀卡機和未知的憑證會被忽略。保留的 MQTT 掃描訊息會被拒絕，且不計入失敗的 PIN 嘗試。",
        "saved": "MQTT 標籤讀卡機已儲存。",
        "deleted": "MQTT 標籤讀卡機已刪除。",
        "saveFailed": "儲存 MQTT 標籤讀卡機失敗。",
        "deleteFailed": "刪除 MQTT 標籤讀卡機失敗。",
        "noTopic": "尚未設定主題",
        "lastScan": "上次掃描：{{time}}",
        "name": "讀卡機名稱",
        "topic": "MQTT 主題",
        "payloadFormat": "酬載格式",
        "payloadFormats": {
          "plain": "純文字",
          "json": "JSON"
        },
        "jsonPath": "JSON 路徑",
        "format": "憑證格式",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "外部 UID"
        },
        "normalization": {
          "label": "UID 正規化",
          "raw": "原始",
          "upperHex": "大寫十六進位",
          "lower": "小寫文字",
          "stripSeparators": "移除分隔符號",
          "help": "在比對已知的別名之前，先將掃描到的憑證值正規化。"
        },
        "operationMode": "讀卡機模式",
        "modes": {
          "authenticatePending": "驗證待處理的動作",
          "identityOnly": "僅辨識",
          "directAction": "直接動作"
        },
        "authenticationPolicy": "驗證原則",
        "authPolicies": {
          "tagOnly": "僅標籤",
          "tagThenPin": "先標籤再 PIN"
        },
        "directAction": "直接動作",
        "directActions": {
          "none": "沒有直接動作",
          "armHome": "在家設防",
          "armAway": "離家設防",
          "armNight": "夜間設防",
          "disarm": "撤防"
        },
        "cooldown": "掃描冷卻秒數",
        "empty": "尚未設定 MQTT 標籤讀卡機。",
        "add": "新增 MQTT 標籤讀卡機",
        "subscriptionCount": "{{count}}個標籤讀卡機訂閱",
        "defaultName": "MQTT 標籤讀卡機",
        "readerIdentity": "讀卡機身分",
        "scanFormat": "傳入的掃描格式",
        "authenticationBehavior": "驗證行為",
        "safetyTiming": "安全與時間",
        "nameHelp": "顯示在 RUBISE Home Alarm 中的易記名稱。",
        "topicHelp": "此讀卡機發布標籤掃描所使用的確切主題。",
        "payloadFormatHelp": "選擇讀卡機是以純文字傳送憑證，還是放在 JSON 酬載中。純文字會使用整個酬載作為憑證的值。",
        "jsonPathHelp": "包含所掃描標籤或 UID 的 JSON 欄位。",
        "formatHelp": "RUBISE 應如何解讀此讀卡機傳來的憑證值。",
        "pendingActionHelp": "一次成功的掃描，會授權一個被允許的智慧警報卡片動作，有效 30 秒。受管的面板也可以先顯示動作，然後再要求掃描。",
        "identityOnlyHelp": "掃描會辨識已知的憑證，但不會改變警報狀態。",
        "directActionHelp": "掃描可以透過一般的警報管道，要求所選的動作。",
        "authenticationPolicyHelp": "選擇僅憑標籤是否足夠，或此讀卡機是否還需要 PIN。",
        "modeReview": "此讀卡機先前在這裡設為「{{chosen}}」，但仍以「{{current}}」方式運作。您想使用哪一個？",
        "useMode": "使用：{{mode}}",
        "trustLimit": "讀卡機信任對此模式來說太低。掃描會遭拒絕，或僅辨識人員。",
        "directActionSelectHelp": "當此讀卡機處於「直接動作」模式時，要要求的動作。",
        "cooldownHelp": "在這段時間內，忽略此讀卡機對同一憑證的重複掃描。",
        "trust": {
          "trusted": "受信任",
          "untrusted": "不受信任",
          "enrollmentOnly": "僅限錄入"
        },
        "deleteReader": "刪除讀卡機"
      },
      "diagnostics": {
        "title": "MQTT 診斷",
        "description": "在不改變警報狀態的情況下，檢查橋接的健康狀態、訂閱、收到的酬載位元組、綁定的決策，以及感測器管道。",
        "bridgeHealth": "橋接健康狀態",
        "bridge": "MQTT 橋接",
        "bridgeEnabled": "橋接已啟用",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "所有訂閱",
        "bindingSubscriptions": "感測器綁定主題",
        "tagSubscriptions": "標籤讀卡機主題",
        "commandSubscription": "指令訂閱",
        "lastMessage": "最後一則 MQTT 訊息",
        "activeBindings": "MQTT 感測器綁定",
        "topic": "主題",
        "expectedActive": "預期的啟動／開啟",
        "expectedInactive": "預期的未啟動／關閉",
        "lastResult": "上次結果",
        "inspect": "檢查",
        "listenNext": "監聽附近",
        "testPayload": "測試酬載",
        "openSensor": "開啟感測器",
        "noBindings": "尚未設定 MQTT 狀態綁定。",
        "liveInspector": "即時訊息檢查器",
        "listening": "監聽中",
        "notListening": "未監聽",
        "scope": "監聽範圍",
        "scopeConfigured": "已設定的綁定流量",
        "scopeBinding": "所選的綁定和附近的主題",
        "scopeAllRubise": "所有 RUBISE 基礎主題的流量",
        "binding": "感測器綁定",
        "duration": "持續時間",
        "startListening": "開始監聽",
        "stopListening": "停止監聽",
        "clear": "清除診斷資訊",
        "listeningUntil": "臨時的監聽器會在{{time}}停止。",
        "noEvents": "在此診斷緩衝區中，尚未觀察到任何 MQTT 訊息。",
        "dryRun": "模擬執行",
        "simulateRetained": "以保留的訊息來評估",
        "evaluate": "評估",
        "wouldAccept": "此酬載會被接受。",
        "wouldReject": "此酬載會被拒絕。",
        "noPublishNoAlarm": "此測試不會發布 MQTT、不會更新感測器，也不會影響警報。",
        "rawPayload": "原始酬載",
        "escapedPayload": "跳脫後的酬載",
        "hexPreview": "十六進位位元組",
        "payloadLength": "酬載長度",
        "normalizedPayload": "標準化的酬載",
        "expectedValues": "預期的值",
        "mappingResult": "對應結果",
        "generatedCommands": "可直接複製的測試指令",
        "windowsCmd": "Windows 命令提示字元",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows 命令提示字元不會移除單引號。請使用 -m OPEN，而不是 -m 'OPEN'，否則撇號會成為 MQTT 酬載的一部分。",
        "retained": "已保留",
        "notRetained": "未保留",
        "bindingMatched": "符合綁定 {{id}}",
        "noBindingMatched": "沒有綁定符合此主題",
        "closestTopic": "最接近的已設定主題：{{topic}}",
        "sensitivePayloadHidden": "敏感的酬載已隱藏",
        "loadFailed": "載入 MQTT 診斷資訊失敗。",
        "listenFailed": "啟動 MQTT 診斷監聽器失敗。",
        "stopFailed": "停止 MQTT 診斷監聽器失敗。",
        "evaluateFailed": "評估此 MQTT 酬載失敗。",
        "clearFailed": "清除 MQTT 診斷資訊失敗。",
        "health": {
          "healthy": "健康",
          "never_received": "等待第一則訊息",
          "repeated_unmapped_payloads": "酬載未被對應",
          "subscription_missing": "未訂閱",
          "binding_conflict": "主題衝突",
          "sensor_disabled": "感測器已停用",
          "binding_disabled": "綁定已停用"
        },
        "results": {
          "observed": "已觀察到",
          "accepted": "已接受",
          "rejected": "已拒絕",
          "passed": "已通過",
          "failed": "失敗",
          "changed": "已變更",
          "unchanged": "未變更",
          "submitted": "已提交",
          "presentation_only": "僅供呈現",
          "not_reached": "未到達",
          "not_run_dry_test": "未在模擬測試中執行",
          "absent": "缺席",
          "ignored": "已忽略"
        },
        "reasons": {
          "invalid_payload": "無法解碼或解析酬載。",
          "payload_not_mapped": "標準化的值，不符合此綁定所設定的任何值。",
          "sensor_id_mismatch": "共用主題的感測器 ID，屬於另一個綁定。",
          "retained_message_ignored": "保留訊息的安全原則，拒絕了此訊息。",
          "topic_not_matched": "此主題與已設定的綁定不完全相符。",
          "internal_error": "感測器處理管道已安全地失敗。",
          "duplicate_state": "感測器重複了它已回報過的狀態。",
          "auto_clear": "感測器在其恢復延遲之後，回到了正常狀態。",
          "retrigger_suppressed": "在重複時間窗口內，同一個事件的重複。",
          "retained_state_only": "一則保留的訊息設定了目前的狀態，而沒有觸發。",
          "state_field_absent": "此訊息沒有狀態欄位（例如只含電池的更新），因此感測器狀態不變。"
        },
        "stages": {
          "message_received": "已收到訊息",
          "binding_match": "主題符合綁定",
          "binding_enabled": "綁定已啟用",
          "payload_decode": "UTF-8 解碼",
          "retained_policy": "保留訊息原則",
          "payload_parse": "酬載解析",
          "sensor_id_match": "共用主題的感測器 ID",
          "normalization": "正規化",
          "payload_mapping": "酬載對應",
          "activity_coalescing": "活動歷程記錄的合併",
          "sensor_pipeline": "標準感測器管道",
          "state_field": "狀態欄位",
          "payload_size": "酬載大小"
        },
        "pipelineResult": "感測器管道",
        "submittedToPipeline": "已提交到一般的警報感測器管道",
        "notSubmittedToPipeline": "未提交",
        "overviewHelp": "檢查感測器綁定的訂閱、最近的對應結果，以及安全的酬載診斷資訊。",
        "openDiagnostics": "開啟診斷",
        "identicalRepeated": "觀察到{{count}}則相同的被拒絕訊息；顯示為一筆有界限的診斷記錄。",
        "qos": "QoS",
        "scopeTopic": "單一主題",
        "durationMinutes": "{{count}} 分鐘"
      }
    },
    "mqttManager": {
      "title": "MQTT 管理器",
      "subtitle": "設定選用的 MQTT 橋接，用於狀態發布、安全指令、感測器事件的接收、每個感測器的綁定，以及探索。",
      "sections": {
        "overview": "總覽",
        "publishing": "發布",
        "commands": "指令",
        "sensors": "感測器",
        "discovery": "探索",
        "advanced": "進階",
        "tagReaders": "標籤讀卡機",
        "help": "說明",
        "diagnostics": "診斷"
      },
      "fields": {
        "securityEvents": "發布安全事件",
        "integrationEvents": "發布整合事件",
        "schema": "MQTT 結構描述",
        "topicSummary": "主題摘要",
        "commandExample": "指令範例",
        "sensorEventExample": "感測器事件範例"
      },
      "warnings": {
        "mqttUnavailable": "若要讓 MQTT 可用，請在 Home Assistant 的 MQTT 整合中設定 broker，然後在這裡使用「重新載入 MQTT 橋接」。",
        "commandTopicEnabled": "MQTT 指令可以控制警報。請只搭配受信任的 broker 和網路使用。",
        "commandsWithoutPin": "免 PIN 的指令較不安全。除非來源完全受信任，否則請要求 PIN。",
        "disarmWithoutPin": "除非你的 broker 和網路受到嚴格的信任，否則免 PIN 撤防並不安全。",
        "genericSensorEvents": "通用的 MQTT 感測器事件，會進入一般的警報感測器管道。",
        "unknownSensors": "允許未知的 MQTT 感測器。請仔細檢查來源名稱和 ID。",
        "autoPromoteSensors": "自動提升可以從新的 MQTT ID 建立受管的感測器。",
        "retainEvents": "保留的事件訊息可能會讓訂閱者混淆，通常應保持停用。",
        "discoveryEnabled": "MQTT 探索屬於進階功能，可能會在此 Home Assistant 實例中建立重複的實體。"
      },
      "actions": {
        "openMqttManager": "開啟 MQTT 管理器",
        "openSensors": "在「感測器」中設定感測器綁定"
      },
      "status": {
        "bridge": "MQTT 橋接",
        "baseTopic": "基礎主題",
        "stateTopic": "狀態主題",
        "commandTopic": "指令主題",
        "genericSensorTopic": "通用的感測器主題",
        "sensorBindings": "感測器綁定",
        "discovery": "探索",
        "reloaded": "已要求重新載入 MQTT 橋接。",
        "testPublished": "已要求 MQTT 測試發布。",
        "discoveryPublished": "已要求 MQTT 探索發布。",
        "discoveryCleared": "已要求 MQTT 探索清除。"
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm 絕不會將 PIN 值發布回去。指令酬載由現有的警報邏輯驗證。",
          "title": "指令與指令結果",
          "description": "請先訂閱結果主題，然後再發布要求。支援的指令有 PING、STATUS、ARM_HOME、ARM_AWAY、ARM_NIGHT、ARM_VACATION、ARM_CUSTOM_BYPASS 和 DISARM。",
          "choose": "指令範例",
          "code": "RUBISE 使用者的 PIN，以帶引號的字串保留，以便保留開頭的零。PING 和 STATUS 不需要它。",
          "requestId": "由用戶端產生的關聯值，會被複製到指令結果中。",
          "source": "用於稽核情境和選用的「允許的來源」篩選的穩定用戶端名稱。",
          "resultsTitle": "結果處理",
          "results": "accepted 回報 RUBISE 是否套用了該要求。被拒絕的結果，包含安全的原因和目前的鎖定狀態。",
          "enabled": "指令訂閱目前已啟用。",
          "disabled": "指令訂閱目前已停用。測試之前，請在「指令」下啟用它。",
          "denials": "常見的拒絕原因包括 invalid_payload、unknown_command、missing_code、invalid_code、lockout_active、mode_disabled、not_allowed、source_not_allowed 和 retained_message_ignored。"
        },
        "sensors": "通用的 sensor_event 接受標準化的 JSON。每個感測器的 MQTT 綁定，是在「感測器」分頁的每個受管感測器上設定的。",
        "advanced": "這些值是顯示給 MQTT 用戶端和診斷用的。資料值、模式金鑰、事件名稱和主題名稱，仍保持技術性的寫法。",
        "securityEvents": "在可用時，發布警報／安全的生命週期事件，例如鎖定、SOS 和指令被拒絕。",
        "integrationEvents": "在啟用時，發布所選的橋接／整合事件，例如 RF Bridge 或 ESPHome 的活動。",
        "intro": "了解如何將 MQTT 用戶端連接到 Home Assistant 所使用的 broker、了解 RUBISE 的主題，並建構安全的指令、感測器事件、綁定和標籤掃描。",
        "platform": "範例格式",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS shell",
          "raw": "原始酬載或主題"
        },
        "bridgeAvailable": "MQTT 可用 · {{count}}個啟動中的訂閱",
        "bridgeUnavailable": "MQTT 無法使用或已中斷連線",
        "copy": "複製",
        "copied": "已複製",
        "copyLabel": "複製{{label}}",
        "copySuccess": "MQTT 範例已複製。",
        "copyFailed": "瀏覽器無法複製此 MQTT 範例。",
        "broker": {
          "title": "broker 與連線設定",
          "description": "MQTT broker 是由 Home Assistant、RUBISE 和 MQTT 用戶端共用的訊息伺服器。RUBISE 使用 Home Assistant 的 MQTT 整合；它不會直接連線到 broker，也不會儲存 broker 的憑證。",
          "whereTitle": "broker 在哪裡執行",
          "whereBody": "請使用 Home Assistant OS 上的 Mosquitto Broker 附加元件、區域網路上另一台受信任的機器，或已為 Home Assistant 設定好的另一個 broker。",
          "addressTitle": "該使用哪個位址",
          "addressBody": "127.0.0.1 表示執行 mosquitto_pub 的那台機器。若要從另一台電腦使用，請使用 broker 機器的區域網路主機名稱或 IP 位址。",
          "integrationTitle": "Home Assistant 連線",
          "integrationBody": "請在「設定」→「裝置與服務」→「MQTT」中，設定 broker 的主機、連接埠、驗證和 TLS。Home Assistant 連線之後，MQTT 管理器就會變為可用。",
          "securityTitle": "連接埠與安全性",
          "securityBody": "連接埠 1883 通常表示未加密的 MQTT，8883 通常表示透過 TLS 的 MQTT，但請使用你的 broker 所設定的值。請將指令主題保持在受信任的網路上。",
          "stepInstall": "請依照 broker 的文件，安裝或確認 MQTT broker，並建立憑證。",
          "stepIntegration": "將 Home Assistant 的 MQTT 整合連接到該 broker，並確認它可用。",
          "stepEnable": "啟用 RUBISE 的 MQTT 橋接，然後只啟用你打算使用的對內功能。",
          "stepSubscribe": "在發布測試要求之前，請先訂閱狀態或結果主題。",
          "authNote": "已驗證的用戶端，可能需要 -u <USERNAME> 以及其用戶端的安全密碼選項。只有在 broker 需要時，才加入像 --cafile 這樣的 TLS 選項。RUBISE 絕不會儲存這些用戶端引數。"
        },
        "topics": {
          "title": "主題與訊息方向",
          "description": "主題是發布者和訂閱者所使用的具名通道。這些值依循目前的 RUBISE 設定。",
          "purpose": "用途",
          "topic": "目前的主題",
          "direction": "方向",
          "behavior": "行為",
          "availability": "可用狀態",
          "availabilityDescription": "保留的上線／離線橋接狀態。",
          "state": "簡單狀態",
          "stateDescription": "保留的、機器可讀的警報狀態。",
          "status": "詳細狀態",
          "statusDescription": "保留的 JSON 狀態，供儀表板和面板使用。",
          "events": "事件串流",
          "eventsDescription": "不保留的警報、安全、整合和選用的感測器事件。",
          "commands": "指令",
          "commandsDescription": "RUBISE 收到並驗證的、不保留的要求。",
          "commandResults": "指令結果",
          "commandResultsDescription": "與 request_id 相關聯的、不保留的已接受或被拒絕的結果。",
          "sensorEvents": "通用的感測器事件",
          "sensorEventsDescription": "RUBISE 收到的、不保留的標準化感測器 JSON。",
          "retainWarning": "當有目前的快照會有用時，請保留可用狀態、狀態和詳細狀態。絕不要保留指令、通用的感測器事件或標籤掃描。"
        },
        "direction": {
          "inbound": "用戶端 → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "通用的感測器事件",
          "description": "當發布者可以傳送包含 ID、類型、事件和狀態的完整標準化感測器物件時，請使用 sensor_event。",
          "enabled": "通用的感測器事件接收目前已啟用。",
          "disabled": "通用的感測器事件接收目前已停用。測試之前，請在「感測器」下啟用它。",
          "distinction": "通用的感測器事件，已經描述了標準化的 RUBISE 事件。每個感測器的綁定，則是將裝置現有的簡單狀態酬載，轉換成該標準化的格式。"
        },
        "bindings": {
          "title": "每個感測器的 MQTT 綁定",
          "description": "MQTT 狀態綁定，是在「感測器」分頁的受管感測器上設定的。它們訂閱現有的裝置主題，並將其文字或 JSON 狀態，轉換成 RUBISE 的感測器事件。",
          "openSensors": "開啟感測器",
          "stepNew": "若是新的 MQTT 感測器，請開啟「感測器」→「MQTT 感測器」→「新增 MQTT 感測器」。",
          "stepExisting": "若是現有的受管感測器，請編輯它並新增 MQTT 狀態主題綁定。",
          "stepConfigure": "設定確切的主題、酬載格式、QoS、接受的值、JSON 路徑，以及保留訊息的原則。",
          "stepReload": "當變更的訂閱尚未啟動時，請儲存感測器並重新載入 MQTT 橋接。",
          "choose": "已設定的綁定",
          "topic": "確切的主題",
          "format": "格式與 QoS",
          "acceptedActive": "開啟／啟動的值",
          "acceptedInactive": "關閉／未啟動的值",
          "paths": "JSON 路徑：state={{state}}，感測器 ID={{id}}，必要的 ID={{match}}。這些是簡單的點號路徑，不是完整的 JSONPath。",
          "mapping": "文字酬載清單必須完全相符，且區分大小寫。接點感測器會將開啟／關閉的值，對應到接點狀態；移動和其他感測器，則使用受管感測器的類型，來對應已設定的啟動／未啟動的值。",
          "observability": "被拒絕的綁定酬載，絕不會觸發警報。在可使用事件發布時，安全的原因會被記錄，並在事件串流上發出 MQTT_SENSOR_EVENT_REJECTED；其中不包含 PIN 和憑證機密。",
          "noBindings": "尚未設定 MQTT 狀態綁定。請使用「開啟感測器」來建立一個，然後回到這裡取得量身訂做的範例。",
          "bridgeDisabled": "MQTT 橋接已停用。",
          "globalDisabled": "全域的 MQTT 感測器綁定已停用。",
          "sensorDisabled": "受管的感測器已停用。",
          "bindingDisabled": "此綁定已停用。",
          "topicMissing": "此綁定沒有主題。",
          "wildcardTopic": "感測器綁定不允許使用萬用字元主題。",
          "reservedTopic": "此主題與 RUBISE 保留的主題衝突。",
          "ready": "此綁定符合訂閱的資格。",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT 標籤讀卡機",
          "description": "標籤讀卡機會訂閱一個確切的主題，並向統一的身分系統提出憑證。它與警報指令主題不同。",
          "choose": "已設定的讀卡機",
          "topic": "確切的掃描主題",
          "payload": "酬載格式與 JSON 路徑",
          "mode": "讀卡機模式",
          "policy": "驗證與正規化",
          "noReaders": "尚未設定 MQTT 標籤讀卡機。請在「標籤讀卡機」下新增一個，以產生量身訂做的範例。",
          "safety": "未知的憑證預設不會有任何作用。保留的掃描會被拒絕，重複的事件 ID 和冷卻時間會防止重複，而任何警報動作，仍使用一般的授權管道。"
        },
        "examples": {
          "subscribeStatus": "訂閱詳細狀態",
          "subscribeResults": "訂閱指令結果",
          "publishCommand": "發布所選的指令",
          "publishSensorEvent": "發布通用的感測器事件",
          "publishBindingActive": "發布開啟或啟動的綁定狀態",
          "publishBindingInactive": "發布關閉或未啟動的綁定狀態",
          "publishTagScan": "發布標籤讀卡機的掃描"
        },
        "rejections": {
          "reason": "原因",
          "meaning": "含義",
          "action": "要檢查什麼",
          "effect": "警報影響",
          "invalidPayload": "JSON 或酬載解析失敗。",
          "notMapped": "觀察到的狀態，不符合任何已設定的酬載清單。",
          "idMismatch": "共用主題的 JSON 訊息，屬於不同的感測器 ID。",
          "retained": "broker 將該訊息標記為保留，而安全原則拒絕了它。",
          "internal": "標準化的感測器管道無法使用，或處理失敗。",
          "noSubscription": "沒有訂閱",
          "noSubscriptionMeaning": "RUBISE 從未收到該訊息，因為橋接、全域綁定、感測器、綁定或主題未啟動。",
          "checkJson": "請驗證 JSON 和已設定的點號路徑。",
          "checkLists": "請讓拼寫和大小寫，與接受的值完全相符。",
          "checkId": "請檢查 json_sensor_id_path 和 match_sensor_id。",
          "publishWithoutRetain": "請在不帶保留旗標的情況下發布。",
          "checkLogs": "請檢查安全的 Home Assistant 記錄和橋接的可用狀態。",
          "reload": "請啟用所有閘門、使用確切且非保留的主題，並重新載入橋接。",
          "noTrigger": "已拒絕；不會觸發警報。",
          "intentionalIgnore": "此綁定已忽略。",
          "notReceived": "沒有事件到達感測器管道。"
        },
        "troubleshooting": {
          "title": "疑難排解與安全",
          "unavailable": "MQTT 無法使用，表示 Home Assistant 沒有連線到 broker，或沒有載入 MQTT 整合。",
          "noResult": "如果指令沒有產生結果，請先訂閱、驗證確切的目前主題、啟用指令結果，並確認該來源是被允許的。",
          "invalidPayload": "正式使用時，請使用真正的 JSON。PowerShell 的使用者應優先使用 ConvertTo-Json，以避免引號被移除。",
          "retained": "在重新連線用戶端之前，請先從 broker 移除保留的指令、感測器或掃描訊息。",
          "reload": "當訂閱沒有更新時，請在變更主題、綁定、讀卡機或探索設定之後，重新載入 MQTT 橋接。",
          "privacy": "RUBISE 不會在發布的結果或一般的診斷資訊中，包含 PIN 值、原始憑證或 broker 密碼。"
        }
      },
      "errors": {
        "actionFailed": "MQTT 動作失敗。"
      },
      "modern": {
        "attention": "需要注意",
        "bridgeHealth": "橋接健康狀態",
        "editReader": "編輯讀卡機",
        "section": "MQTT 管理器區段",
        "subscriptions": "訂閱",
        "inbound": "對內功能",
        "security": "安全狀況",
        "outbound": "對外發布",
        "summary": "MQTT 運作摘要",
        "collapseReader": "收合讀卡機設定",
        "outboundHelp": "RUBISE 發布的狀態和事件通道。",
        "noAttention": "沒有需要注意的 MQTT 設定警告。",
        "attentionHelp": "值得檢查的設定或執行階段狀況。",
        "securityHelp": "高影響的保護措施，以及選用的探索行為。",
        "schemaHelp": "目前的 RUBISE MQTT 結構描述，以及已設定的主題註冊表。",
        "bridgeHealthHelp": "Home Assistant 的 MQTT 可用狀態，以及目前的 RUBISE 連線摘要。",
        "advancedDescription": "檢查目前的結構描述、主題註冊表，以及安全的酬載範例。",
        "tagReadersDescription": "在不暴露憑證值的情況下，管理受信任的 MQTT 憑證讀卡機。",
        "sensorsDescription": "接收標準化的感測器事件，並管理每個感測器的 MQTT 狀態綁定。",
        "inboundHelp": "RUBISE 接受的指令、感測器事件、綁定和憑證讀卡機。",
        "discoveryDescription": "發布選用的 Home Assistant MQTT 探索實體，並選擇符合資格的受管感測器來源。",
        "publishingDescription": "選擇要發布哪些 RUBISE 的狀態和事件串流，以及如何處理保留的狀態。",
        "overviewDescription": "一目了然地檢視橋接健康狀態、對外發布、對內控制和安全設定。",
        "commandsDescription": "透過受信任的 MQTT 指令主題，使用現有的授權管道控制警報。"
      },
      "sensorsTab": {
        "add": "新增 MQTT 感測器",
        "turnOn": "開啟",
        "listTitle": "MQTT 感測器",
        "online": "在線上",
        "offline": "離線",
        "silent": "靜默",
        "tamper": "防拆",
        "healthSensors": "MQTT 感測器",
        "listen": "監聽",
        "lowBatteryCount": "電量不足",
        "healthTitle": "感測器健康狀態",
        "state": "狀態：{{value}}",
        "edit": "在「感測器」中編輯",
        "battery": "電池 {{value}}%",
        "batteryLow": "電量不足 {{value}}%",
        "open": "開啟 MQTT 感測器",
        "lastMessage": "最後一則訊息：{{value}}",
        "importZigbee2mqtt": "從 Zigbee2MQTT 匯入",
        "genericTitle": "進階：共用的感測器事件主題",
        "empty": "尚無 MQTT 感測器。請使用「新增 MQTT 感測器」。",
        "healthHelp": "MQTT 感測器的上線狀態、電池和靜默情況。",
        "inputOff": "MQTT 感測器輸入已關閉，因此 MQTT 感測器會被忽略。",
        "summary": "感測器：{{sensors}} · 在線上：{{online}} · 離線：{{offline}} · 需要注意：{{attention}}",
        "description": "透過 MQTT 回報的感測器，以及它們的健康狀態。可在這裡或在「感測器」中新增感測器。"
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "離家設防",
          "arm_home": "在家設防",
          "arm_night": "夜間設防",
          "arm_vacation": "度假設防",
          "arm_custom_bypass": "自訂略過設防",
          "disarm": "撤防"
        },
        "compatible": "相容",
        "title": "指令格式",
        "strict": "嚴格（RUBISE）",
        "shellExample": "命令列測試",
        "haExample": "Home Assistant MQTT 警報面板",
        "stateNames": "狀態主題上的狀態名稱",
        "help": "選擇指令主題接受什麼。",
        "payloadNames": "指令名稱（留空則使用標準名稱）",
        "disarmNeedsCode": "在相容模式下，撤防一律需要密碼。",
        "stateNamesHelp": "留空則發布 Home Assistant 的狀態名稱（armed_away、disarmed…）。只有在你的鍵盤預期另一個名稱時，才設定名稱。",
        "strictHelp": "每一次設防或撤防，都必須包含要求 ID 和到期時間。重複的或太晚的訊息會被拒絕。請用於你自己的自動化和 RUBISE 裝置。",
        "compatibleHelp": "接受標準 MQTT 警報鍵盤所傳送的內容：純文字的 ARM_AWAY 或 DISARM，或包含 command 和 code 的 JSON。請用於 Home Assistant 的 MQTT 警報面板、Alarmo 風格的鍵盤，以及壁掛平板。",
        "compatibleRisk": "任何能發布到此主題的人，都可以嘗試下指令。在此模式下，撤防一律需要密碼，而錯誤的密碼會計入 PIN 鎖定。請用使用者名稱和密碼保護你的 broker。"
      },
      "getStarted": {
        "fix": {
          "zones": "開啟區域",
          "haMqtt": "設定 MQTT",
          "broker": "開啟 MQTT 設定"
        },
        "status": {
          "broker": "broker 已中斷連線",
          "haMqtt": "Home Assistant 的 MQTT 整合尚未設定"
        },
        "steps": {
          "input": "MQTT 感測器輸入已開啟",
          "haMqtt": "Home Assistant 的 MQTT 整合",
          "sensors": "已新增的 MQTT 感測器：{{count}}",
          "broker": "已連線到 MQTT broker",
          "zones": "在區域中的感測器：{{count}}／{{total}}"
        },
        "title": "開始使用 MQTT 感測器",
        "help": {
          "input": "開啟 MQTT 橋接和每個感測器的綁定。",
          "sensors": "在你觸發每個感測器時，引導式設定會進行監聽。",
          "haMqtt": "請在「設定」→「裝置與服務」中，新增 MQTT 整合。",
          "broker": "請檢查 broker 是否正在執行，以及 MQTT 整合是否能登入。",
          "zones": "沒有區域的感測器，在每個設防模式下都會計入。"
        },
        "description": "從沒有 MQTT，到能保護你家的感測器，只需幾個步驟。"
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge 內部",
      "externalRfBridge": "RF Bridge 外部",
      "mqtt": "MQTT",
      "haEntity": "HA 實體",
      "custom": "自訂",
      "unknown": "未知",
      "unmanaged": "未託管",
      "camera": "攝影機"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "已撤防",
        "arming": "正在設防",
        "arming_home": "正在設防（在家）",
        "arming_away": "正在設防（離家）",
        "armed_home": "在家設防",
        "armed_away": "離家設防",
        "armed_night": "夜間設防",
        "armed_vacation": "度假設防",
        "armed_custom_bypass": "自訂略過設防",
        "pending": "進入延遲",
        "triggered": "已觸發",
        "unavailable": "無法使用",
        "unknown": "未知",
        "lockedOut": "已鎖定"
      },
      "actions": {
        "armHome": "在家設防",
        "armAway": "離家設防",
        "armNight": "夜間設防",
        "armVacation": "度假設防",
        "armCustomBypass": "自訂設防",
        "disarm": "撤防",
        "clear": "清除",
        "enter": "輸入",
        "backspace": "退格",
        "history": "歷程記錄",
        "guidedTest": "執行引導式警報測試"
      },
      "timers": {
        "exit_delay": "離開延遲",
        "entry_delay": "進入延遲",
        "trigger_timeout": "觸發逾時",
        "lockout": "PIN 鎖定"
      },
      "messages": {
        "ready": "就緒",
        "readyToArm": "可設防",
        "sensorsActive": "{{count}}個感測器啟動中",
        "noModesEnabled": "沒有啟用任何設防模式。請在 RUBISE Home Alarm 中設定模式。",
        "enterPin": "輸入 PIN",
        "pinRequired": "需要 PIN",
        "wrongPin": "PIN 錯誤",
        "pinLocked": "PIN 已鎖定",
        "commandAccepted": "指令已接受",
        "commandUnavailable": "指令無法使用",
        "commandNotAllowed": "不允許此指令",
        "missingCode": "需要 PIN",
        "invalidPayload": "無效的指令酬載",
        "triggeredBy": "由{{sensor}}觸發",
        "recentActivity": "最近活動",
        "activeSensors": "啟動中的感測器",
        "lastAction": "最後動作",
        "sourceHealth": "來源健康狀態",
        "configError": "請為此卡片設定一個 alarm_control_panel 實體。",
        "eventsUnavailable": "即時更新無法使用；可能需要輪詢備援。",
        "safetyGestureEnabled": "已啟用安全手勢",
        "sensorsActive_one": "{{count}}個感測器啟動中"
      },
      "editor": {
        "layout": "版面配置",
        "autoProfile": "自動設定檔",
        "updateMode": "更新模式",
        "pinEntryMode": "PIN 輸入模式",
        "showRecentSensors": "顯示最近的感測器",
        "showActiveSensors": "顯示啟動中的感測器",
        "showZones": "顯示區域",
        "showSourceHealth": "顯示來源健康狀態",
        "sosEnabled": "安全手勢",
        "sosGesture": "手勢",
        "sosHoldSeconds": "長按秒數",
        "activityTimeFormat": {
          "label": "活動時間",
          "elapsed": "多久之前",
          "clock": "時鐘時間",
          "both": "兩者"
        },
        "moreViewMode": {
          "label": "更多詳細資料檢視",
          "takeover": "卡片畫面",
          "dialog": "彈出視窗"
        },
        "iconUrl": {
          "label": "自訂圖示 URL",
          "description": "圖片 URL（選填）。如果無法使用，則使用 RUBISE 標誌。"
        },
        "hiddenAction": {
          "title": "隱藏動作",
          "enabled": "啟用隱藏動作",
          "description": "可選的隱藏手勢，用於緊急／SOS 動作，而無需顯示可見的 SOS 按鈕。",
          "gesture": "手勢",
          "gestures": {
            "disabled": "已停用",
            "cornerTopLeft": "長按左上角",
            "cornerTopRight": "長按右上角",
            "cornerBottomLeft": "長按左下角",
            "cornerBottomRight": "長按右下角",
            "holdDisarm": "長按「撤防」",
            "holdPinButton": "長按鍵盤按鈕"
          },
          "holdSeconds": "長按時間",
          "pinButton": "鍵盤按鈕",
          "confirm": "需要確認",
          "disarmWarning": "如果「撤防」會開啟 PIN 確認，請將鍵盤按鈕手勢設定為備用方式。"
        },
        "language": {
          "label": "語言",
          "auto": "自動",
          "description": "「自動」會在可用時跟隨 RUBISE 面板的語言，其次是 Home Assistant 的語言，並以英文作為備援。"
        }
      },
      "pin": {
        "code": "代碼",
        "enterCode": "輸入代碼",
        "enterCodeForAction": "輸入代碼以{{action}}"
      },
      "status": {
        "ready": "就緒",
        "readyToArm": "可設防",
        "protected": "受保護",
        "stateUnavailable": "狀態無法使用",
        "alarmTriggered": "警報已觸發",
        "triggeredBy": "由{{sensor}}觸發",
        "entryDelay": "進入延遲 · {{time}}",
        "exitDelay": "離開延遲 · {{time}}",
        "lockedOutRemaining": "已鎖定 · {{time}}",
        "activeSensors": "{{count}}個啟動中的感測器",
        "lastSensor": "最後的感測器：{{sensor}}",
        "lastActivity": "最近活動：{{sensor}}",
        "activeSensors_one": "{{count}}個啟動中的感測器"
      },
      "sections": {
        "activeSensors": "啟動中的感測器",
        "recentActivity": "最近活動"
      },
      "sensors": {
        "more": "另外 {{count}} 個",
        "noneActive": "沒有啟動中的感測器",
        "noRecentActivity": "沒有最近活動"
      },
      "more": {
        "showAll": "顯示全部",
        "back": "返回",
        "close": "關閉",
        "recentActivityTitle": "最近活動",
        "activeSensorsTitle": "啟動中的感測器",
        "count": "{{count}}個項目",
        "count_one": "{{count}}個項目"
      },
      "hiddenAction": {
        "ready": "動作已就緒",
        "confirm": "確認",
        "cancel": "取消",
        "sent": "動作已送出",
        "failed": "動作失敗",
        "prompt": "請確認此動作，或取消。"
      },
      "sensorStates": {
        "open": "開啟",
        "closed": "已關閉",
        "detected": "已偵測到",
        "clear": "正常",
        "active": "啟動中",
        "inactive": "未啟動",
        "wet": "潮濕",
        "dry": "乾燥",
        "on": "開",
        "off": "關",
        "cleared": "已清除",
        "alarm": "警報",
        "triggered": "已觸發",
        "motion": "移動",
        "no_motion": "無移動",
        "normal": "正常",
        "idle": "閒置",
        "activity": "活動"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "自訂感測器"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "已接受",
        "armingHome": "正在設防（在家）",
        "armingAway": "正在設防（離家）",
        "armingNight": "夜間正在設防",
        "armingVacation": "度假正在設防",
        "armingCustom": "自訂正在設防",
        "disarmed": "已撤防",
        "sending": "傳送中⋯",
        "confirming": "確認中⋯",
        "triggering": "觸發中⋯",
        "codeRequired": "需要代碼",
        "invalidCode": "無效的代碼",
        "lockedOut": "已鎖定 - {{time}}",
        "commandNotAllowed": "不允許此指令",
        "cannotArmOpenSensors": "無法設防 - 有感測器開啟",
        "alarmUnavailable": "警報無法使用",
        "commandRejected": "指令被拒絕",
        "sosAcknowledged": "SOS 已確認",
        "sosCleared": "SOS 已解除"
      },
      "settings": {
        "title": "總覽卡片",
        "description": "設定「總覽」分頁上顯示的精簡警報卡片。",
        "theme": {
          "label": "卡片主題",
          "description": "選擇「總覽」警報卡片使用的色彩風格。",
          "options": {
            "merlot": "梅洛紅",
            "rubise": "RUBISE",
            "blue": "藍色",
            "noir": "黑夜",
            "red": "紅色",
            "gold": "金色",
            "green": "綠色",
            "pink": "粉紅色",
            "auto": "自動"
          }
        },
        "matchThemeElements": {
          "label": "讓卡片控制項配合主題",
          "description": "將所選的主題色彩套用到動作按鈕、鍵盤強調色、活動面板、邊框和光暈。嚴重的警報狀態仍使用警告色。"
        },
        "themeGlow": {
          "label": "主題光暈",
          "description": "為卡片加上柔和的光暈和一層主題色彩。關閉則為單純的卡片。",
          "options": {
            "off": "關",
            "soft": "柔和",
            "full": "完整"
          }
        },
        "showHeaderIcon": {
          "label": "顯示標頭圖示",
          "description": "在卡片標題旁顯示 RUBISE 標誌，或你自己的圖片。"
        },
        "activeSensorLimit": {
          "label": "顯示的啟動中感測器數",
          "description": "設為 0 即可隱藏「啟動中的感測器」。對於監控或壁掛面板的版面配置，請使用較大的數值。"
        },
        "recentActivityLimit": {
          "label": "顯示的最近活動數",
          "description": "設為 0 即可隱藏「最近活動」。"
        },
        "keypadMode": {
          "label": "鍵盤行為",
          "description": "「一律顯示」適用於壁掛面板。",
          "options": {
            "auto": "需要時顯示",
            "always": "一律顯示鍵盤",
            "hidden": "隱藏鍵盤"
          }
        },
        "pinPromptArm": {
          "label": "設防時的 PIN 提示",
          "description": "控制卡片在設防之前何時要求輸入 PIN。後端的 PIN 檢查仍然適用。"
        },
        "pinPromptDisarm": {
          "label": "撤防時的 PIN 提示",
          "description": "控制卡片在撤防之前何時要求輸入 PIN。後端的 PIN 檢查仍然適用。"
        },
        "pinPrompt": {
          "options": {
            "system": "使用警報設定",
            "always": "一律先詢問",
            "onReject": "僅在需要時詢問"
          }
        },
        "fastFeedback": {
          "label": "快速視覺回饋",
          "description": "在等待 Home Assistant 確認警報狀態時，立即更新卡片。"
        },
        "showSensorSource": {
          "label": "顯示感測器來源"
        },
        "showSensorDuration": {
          "label": "顯示感測器持續時間"
        },
        "layout": {
          "label": "卡片版面配置",
          "description": "選擇「總覽」警報卡片顯示多少資訊。",
          "options": {
            "auto": "自動",
            "compact": "緊湊",
            "standard": "標準",
            "monitor": "監控",
            "wallPanel": "壁掛面板"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN 確認畫面",
          "description": "在傳送受保護的警報指令之前，顯示專注的 PIN 確認畫面。"
        },
        "pinTakeoverTimeout": {
          "label": "PIN 確認逾時",
          "description": "確認畫面保持開啟多久，之後會自動取消。"
        },
        "keypadButtonSize": {
          "label": "鍵盤按鈕大小",
          "description": "選擇「總覽」警報卡片使用的鍵盤按鈕大小。"
        },
        "keypadDensity": {
          "label": "鍵盤間距",
          "description": "選擇鍵盤的間距有多緊密。"
        },
        "unavailableGrace": {
          "label": "無法使用的寬限時間",
          "description": "在 Home Assistant 重新連線期間，保持顯示最後已知的卡片狀態這麼多秒。設為 0 則立即顯示無法使用。"
        },
        "sos": {
          "title": "SOS／脅迫顯示",
          "description": "控制智慧警報卡片如何顯示使用中的緊急事件。除非明確啟用，否則靜默脅迫保持隱藏。",
          "showSosIncidents": {
            "label": "顯示 SOS 事件",
            "description": "在卡片上顯示可見的 SOS 或大聲緊急求助事件。"
          },
          "showDuressIncidents": {
            "label": "顯示脅迫事件",
            "description": "在此卡片上顯示靜默脅迫事件。共用或公開的儀表板請保持關閉。"
          },
          "showButton": {
            "label": "顯示可見的 SOS 按鈕",
            "description": "新增一個長按確認的 SOS 按鈕。預設為停用，以避免意外的緊急動作。"
          },
          "holdSeconds": {
            "label": "SOS 按鈕長按時間",
            "description": "在確認出現之前，必須長按可見的 SOS 按鈕多久。"
          },
          "showAcknowledge": {
            "label": "顯示確認動作",
            "description": "在後端原則允許時，讓卡片可以確認使用中的事件。"
          },
          "showClear": {
            "label": "顯示解除動作",
            "description": "在後端原則允許時，讓卡片可以解除使用中的事件。"
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN 確認畫面",
        "pinTakeoverTimeout": "PIN 確認逾時",
        "keypadButtonSize": "鍵盤按鈕大小",
        "keypadDensity": "鍵盤間距",
        "advancedKeypad": "鍵盤選項",
        "keypadMode": "鍵盤行為",
        "activeSensorLimit": "顯示的啟動中感測器數",
        "recentActivityLimit": "顯示的最近活動數"
      },
      "keypad": {
        "size": {
          "auto": "自動",
          "small": "小",
          "medium": "中",
          "large": "大",
          "xl": "特大",
          "custom": "自訂"
        },
        "density": {
          "compact": "緊湊",
          "balanced": "均衡",
          "comfortable": "寬鬆"
        }
      },
      "takeover": {
        "title": "確認指令",
        "prompt": "請輸入有效的 PIN，以確認{{action}}。",
        "cancel": "取消",
        "ok": "確定",
        "timeout": "{{seconds}}秒後取消",
        "accepted": "指令已接受",
        "cancelled": "PIN 輸入已取消",
        "expired": "PIN 輸入已逾時",
        "invalidPin": "無效的 PIN",
        "lockedOut": "已鎖定",
        "commandRejected": "指令被拒絕"
      },
      "layouts": {
        "monitorLabel": "感測器監控",
        "recentCount": "{{count}}個最近"
      },
      "pin": {
        "sosControlGeneric": "可執行動作 - 請輸入控制 PIN",
        "sosControlAcknowledge": "SOS 進行中 - 請輸入 SOS 控制 PIN 以確認",
        "sosControlClear": "SOS 進行中 - 請輸入 SOS 控制 PIN 以解除",
        "sosControlAcknowledgeThenClear": "SOS 進行中 - 請輸入 SOS 控制 PIN 以確認。再輸入一次即可解除。"
      },
      "unavailable": {
        "stateUnavailable": "狀態無法使用",
        "reconnecting": "重新連線中⋯",
        "lastKnown": "最後已知",
        "reconnectingLastKnown": "重新連線中⋯ 顯示最後已知的狀態。",
        "commandNotSent": "無法傳送指令。Home Assistant 正在重新連線。"
      },
      "sos": {
        "title": "SOS 事件進行中",
        "duressTitle": "緊急事件進行中",
        "active": "進行中",
        "acknowledged": "已確認",
        "activeFor": "已持續{{time}}",
        "source": "來源：{{source}}",
        "acknowledge": "確認",
        "acknowledgeWithPin": "以 PIN 確認",
        "clear": "解除",
        "clearWithPin": "以 PIN 解除",
        "acknowledgeCommand": "確認 SOS 事件",
        "clearCommand": "解除 SOS 事件",
        "noActiveIncident": "沒有進行中的 SOS 事件",
        "button": "SOS",
        "buttonAria": "長按以啟動 SOS 緊急求助",
        "buttonHold": "長按{{seconds}}秒",
        "behaviors": {
          "silent_duress": "靜默脅迫",
          "silent_disarm": "靜默脅迫",
          "loud_panic": "大聲緊急求助",
          "incident_only": "僅事件",
          "trigger_alarm": "觸發警報",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "仍開啟",
        "consequenceBypass": "如果在警報設防時仍是開啟的，它們會被略過，直到關閉。",
        "consequenceViolation": "如果在警報設防時仍是開啟的，它們會觸發警報。",
        "armAnyway": "仍要設防",
        "cancel": "取消",
        "cancelled": "設防已取消。",
        "armingWithOpen": "正在設防。仍開啟：{{sensors}}",
        "bypassed": "已略過直到關閉：{{sensors}}",
        "verificationFailed": "無法確認門窗的狀態。",
        "unavailableSensor": "{{name}}（無法使用）"
      }
    },
    "alarmCard": {
      "title": "警報卡片",
      "description": "註冊 RUBISE 卡片資源、複製儀表板範本，並管理最低限度設定之卡片的備援預設值。",
      "sections": {
        "appearance": {
          "title": "備援卡片外觀",
          "description": "控制 RUBISE 自訂警報卡片在儀表板上的外觀。"
        },
        "content": {
          "title": "備援儀表板內容",
          "description": "選擇卡片中顯示多少感測器資訊。"
        },
        "keypad": {
          "title": "備援鍵盤和 PIN",
          "description": "設定卡片如何要求並顯示 PIN 輸入。"
        },
        "setup": {
          "title": "智慧卡片設定",
          "description": "註冊自訂卡片資源，並查看手動設定指引。"
        },
        "manual": {
          "title": "手動設定",
          "description": "如果你想自己設定卡片，請複製資源 URL 或卡片 YAML。"
        }
      },
      "setupGuidance": {
        "title": "設定指引",
        "description": "註冊資源，重新啟動或重新載入 Home Assistant，然後從儀表板卡片編輯器新增並設定每張 RUBISE 卡片。",
        "perCard": "每張儀表板卡片都可以有自己的版面配置、大小、主題、鍵盤行為和感測器顯示。",
        "globalFallback": "全域設定僅為備援預設值。每張卡片各自的設定優先。"
      },
      "templates": {
        "title": "卡片範本",
        "description": "為不同類型的儀表板，複製一份起始的 YAML 設定。",
        "standard": "標準儀表板卡片",
        "mobile": "行動裝置緊湊卡片",
        "wall": "平板電腦／壁掛面板卡片",
        "monitor": "感測器監控卡片",
        "compatibility": "相容性卡片",
        "copy": "複製 YAML",
        "copied": "已複製"
      },
      "everyday": {
        "description": "每張 RUBISE 卡片的預設值。卡片可以在其儀表板編輯器中覆寫它們。"
      },
      "globalFallback": {
        "title": "全域備援預設值",
        "description": "僅在個別 RUBISE 卡片沒有定義自己的設定時才使用。請從儀表板編輯器設定每張卡片，以取得各裝置專屬的版面配置。",
        "advanced": "進階備援預設值"
      },
      "smartSetup": {
        "title": "智慧 RUBISE Home Alarm 卡片",
        "description": "請先註冊 RUBISE 自訂卡片資源，然後重新啟動或重新載入 Home Assistant，再將卡片新增到儀表板。",
        "resource": {
          "title": "卡片資源",
          "register": "註冊智慧卡片資源",
          "check": "檢查資源",
          "installed": "已安裝",
          "missing": "缺少",
          "reloadRequired": "已註冊",
          "manualRequired": "需要手動設定",
          "unknown": "未知",
          "registered": "已註冊",
          "refreshNotice": "資源已註冊。請在儀表板編輯器中新增 RUBISE 卡片之前，重新啟動或重新載入 Home Assistant。",
          "reloadNotice": "請在儀表板編輯器中新增 RUBISE 卡片之前，重新啟動或重新載入 Home Assistant。",
          "refreshHelp": "如果卡片沒有出現在卡片選擇器中，請重新啟動或重新載入 Home Assistant，然後重新開啟儀表板編輯器。",
          "refreshButton": "重新載入 Home Assistant",
          "refreshConfirm": "現在要重新載入 Home Assistant 嗎？尚未儲存的儀表板編輯內容可能會遺失。"
        },
        "suggestions": {
          "title": "設定建議",
          "expert": {
            "title": "進階",
            "description": "註冊卡片資源，然後手動將卡片新增到任何儀表板。"
          },
          "recommended": {
            "title": "建議",
            "description": "將 RUBISE 智慧卡片當作你的主要警報卡片。註冊資源之後，請手動將它新增到「總覽」。如果你只想要一張可見的卡片，可以自行移除或隱藏預設的 Home Assistant 警報卡片。"
          },
          "compatibility": {
            "title": "相容性",
            "description": "兩張卡片都使用。保持預設的 Home Assistant 警報卡片可見，並在它旁邊新增 RUBISE 智慧卡片。"
          }
        },
        "manual": {
          "title": "手動卡片設定",
          "subtitle": "供進階／手動設定使用的資源 URL 和 YAML 範例。",
          "resourceUrl": "資源 URL",
          "resourceType": "資源類型",
          "module": "JavaScript 模組",
          "cardYaml": "卡片 YAML",
          "copyResource": "複製資源 URL",
          "copyYaml": "複製卡片 YAML",
          "copied": "已複製"
        }
      },
      "header": {
        "title": "警報卡片",
        "description": "請註冊 RUBISE 卡片資源，重新啟動或重新載入 Home Assistant，然後從儀表板卡片編輯器新增並設定每張 RUBISE 卡片。",
        "guidance": "每張儀表板卡片都可以有自己的版面配置、大小、主題、鍵盤行為和感測器顯示。每張卡片各自的設定優先。"
      }
    },
    "severity": {
      "info": "資訊",
      "warning": "警告",
      "critical": "嚴重",
      "emergency": "緊急"
    },
    "sos": {
      "title": "SOS／脅迫",
      "description": "設定靜默脅迫、緊急求助動作、僅限緊急的來源、事件通知，以及外部的 SOS 自動化事件。",
      "status": {
        "disabled": "已停用",
        "ready": "已就緒",
        "active": "進行中的事件",
        "acknowledged": "已確認"
      },
      "profiles": {
        "duress": "脅迫",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "靜默脅迫",
        "loudPanic": "大聲緊急求助",
        "incidentOnly": "僅事件",
        "triggerAlarm": "觸發警報",
        "silentDuressDescription": "在建立隱藏的緊急事件並通知受信任目標的同時，讓一般的警報介面保持平靜。",
        "loudPanicDescription": "建立可見的緊急事件並傳送緊急通知。可以搭配警報器或緊急動作。",
        "incidentOnlyDescription": "建立並通知 SOS／脅迫事件，而不改變警報狀態。",
        "triggerAlarmDescription": "建立 SOS／脅迫事件，並透過一般的警報管道觸發警報。",
        "silent_duress": {
          "label": "靜默脅迫",
          "description": "在建立隱藏的緊急事件並通知受信任目標的同時，讓一般的警報介面保持平靜。"
        },
        "loud_panic": {
          "label": "大聲緊急求助",
          "description": "建立可見的緊急事件並傳送緊急通知。可以搭配警報器或緊急動作。"
        },
        "incident_only": {
          "label": "僅事件",
          "description": "建立並通知 SOS／脅迫事件，而不改變警報狀態。"
        },
        "trigger_alarm": {
          "label": "觸發警報",
          "description": "建立 SOS／脅迫事件，並透過一般的警報管道觸發警報。"
        }
      },
      "behavior": {
        "title": "行為",
        "guideTitle": "行為指南"
      },
      "fields": {
        "clearAtPanelHelp": "脅迫或 SOS PIN 會開始一個事件，而在實體面板上輸入一般的 PIN 則會結束它，無論此設定為何。",
        "enabled": "啟用 SOS／脅迫",
        "enabledHelp": "允許緊急 PIN、已設定的來源、卡片手勢和硬體面板建立 SOS／脅迫事件。",
        "defaultDuressBehavior": "預設的脅迫行為",
        "defaultDuressBehaviorHelp": "靜默脅迫會在通知受信任目標的同時，讓一般的警報介面保持平靜。",
        "defaultSosBehavior": "預設的 SOS 行為",
        "defaultSosBehaviorHelp": "大聲緊急求助用於明確的緊急訊號，並且可以設定為觸發警報。",
        "blockAudibleDuringDuress": "在脅迫期間讓自動化保持安靜",
        "blockAudibleDuringDuressHelp": "當脅迫事件進行中時，自動化會略過會發出聲音的步驟，例如警報器、喇叭和語音訊息。燈光、webhook 和通知仍會執行。如果你關閉此項目，自動化可能會讓警報器響起，並洩漏有人求助的事實。",
        "unknownSoundTitle": "RUBISE 無法判斷這些步驟是否會發出聲音",
        "unknownSoundBody": "這些自動化步驟在脅迫期間仍會繼續執行。如果其中一個會驅動警報器或喇叭，可能會洩漏有人求助的事實。請檢查每一個，並移除任何會發出聲音的步驟。",
        "unknownSoundMore": "另外還有{{count}}個。",
        "includeDuressDetailsInEvents": "在事件中包含脅迫詳細資料",
        "includeDuressDetailsInEventsHelp": "預設為關閉，因此 Home Assistant 事件、MQTT 和 ESPHome 節點，會將脅迫事件顯示為一般的靜默 SOS。僅在私人監控時才開啟：否則任何訂閱 Home Assistant 事件或 MQTT 的對象，都可能看到使用了脅迫。即使開啟此項目，脅迫事件也絕不會執行「SOS 已解除」的反應。"
      },
      "incident": {
        "title": "目前的事件狀態",
        "none": "沒有進行中的 SOS 事件。",
        "activeTitle": "緊急事件進行中",
        "acknowledgedTitle": "緊急事件已確認",
        "started": "開始於{{time}}",
        "source": "來源：{{source}}",
        "clearHelp": "解除會停止重複通知，並記錄是誰解決了緊急情況。",
        "acknowledgedBy": "已由{{actor}}於{{time}}確認",
        "acknowledgeHelp": "確認是記錄管理員已看到該事件。在解除之前，事件仍保持進行中。",
        "acknowledgeDialogHelp": "請輸入管理員 PIN，或已啟用的 SOS 事件控制 PIN，以確認此事件。",
        "acknowledgeAdminPinHelp": "請輸入管理員 PIN，或允許確認事件的有效 SOS 事件控制 PIN。",
        "clearAdminPinHelp": "請輸入管理員 PIN，或允許解除事件的有效 SOS 事件控制 PIN。"
      },
      "pins": {
        "title": "PIN 設定",
        "duressTitle": "脅迫 PIN",
        "duressDescription": "當有人被迫解除警報時使用。系統看起來可以正常撤防，同時會靜默通知受信任的聯絡人，並記錄一個脅迫事件。",
        "sosTitle": "SOS PIN",
        "sosDescription": "用於明確的緊急求助或緊急啟動。視所選的行為而定，它可以建立大聲緊急求助、觸發警報，或建立僅事件的緊急情況。",
        "defaultWarning": "預設的緊急 PIN 很容易被猜到。在依賴 SOS／脅迫模式之前，請變更脅迫 PIN、SOS PIN 和 SOS 事件控制 PIN，或勾選「我了解」以允許在測試時使用預設 PIN。",
        "newDuressPin": "新的脅迫 PIN",
        "newSosPin": "新的 SOS PIN",
        "duressDefaultPin": "預設的脅迫 PIN：{{pin}}",
        "sosDefaultPin": "預設的 SOS PIN：{{pin}}",
        "defaultPinHelp": "在依賴緊急模式之前，請先變更此 PIN。預設的緊急 PIN 必須在啟用之前變更或明確確認。",
        "confirmDefaultPin": "我了解並允許使用預設的緊急 PIN",
        "incidentControlSection": "事件控制",
        "incidentControlTitle": "SOS 事件控制 PIN",
        "incidentControlDescription": "選用的 PIN，用於從一般的警報鍵盤確認或解除進行中的 SOS／脅迫事件。此 PIN 不會觸發 SOS。它只在 SOS／脅迫事件進行中時有效。",
        "incidentControlDefaultPin": "預設的 SOS 事件控制 PIN：{{pin}}",
        "incidentControlMode": "輸入此 PIN 時",
        "incidentControlModeHelp": "選擇在 SOS／脅迫事件進行中時，此 PIN 的作用。",
        "incidentControlModeHelpAcknowledgeThenClear": "第一次有效的輸入會確認進行中的事件並暫停提醒。第二次有效的輸入會解除它。",
        "incidentControlModes": {
          "disabled": "不執行任何動作／已停用",
          "acknowledge": "確認事件",
          "clear": "解除事件",
          "acknowledgeThenClear": "先確認，第二次輸入時解除"
        },
        "newIncidentControlPin": "新的 SOS 事件控制 PIN",
        "adminPinDialogHelp": "請輸入現有的管理員 PIN，以授權此次緊急 PIN 的變更。",
        "defaultPinChanged": "預設 PIN 已變更。",
        "offWarning": "SOS／脅迫已關閉，因此這些 PIN 目前不會有作用。"
      },
      "notifications": {
        "title": "通知和升級",
        "severity": "嚴重程度",
        "severityHelp": "控制現有通知引擎如何送達 SOS／脅迫通知，包括每個裝置的聲音、震動和音量覆寫規則。",
        "repeatUntil": "重複通知",
        "repeatUntilHelp": "控制緊急提醒何時停止。",
        "repeatInterval": "重複間隔（秒）",
        "repeatIntervalHelp": "最少 30 秒。預設為 300 秒。",
        "groupsHelp": "接收 SOS／脅迫事件的通知群組。",
        "devicesHelp": "接收 SOS／脅迫事件的直接通知裝置。",
        "volumeOverrideTitle": "音量覆寫",
        "volumeOverrideHint": "音量覆寫在「通知」>「裝置」中，依各裝置分別控制。",
        "openDevices": "開啟通知裝置",
        "peopleLabel": "通知對象",
        "peopleHelp": "每位人員都會在分配給他們的所有手機上收到通知。同時安裝兩個應用程式的手機只會收到一次通知，並透過 RUBISE 應用程式送達。",
        "personNoPhone": "尚未分配手機。請在「使用者」區段分配。",
        "noPeople": "尚無已啟用的使用者。請在「使用者」區段新增人員。",
        "moreTargets": "其他目標",
        "moreTargetsCount": "其他目標（已選：{{count}}）",
        "moreTargetsHelp": "適用於不以人員為基礎之安裝的通知群組與個別手機。",
        "volumeOverrideCompanionHint": "僅適用於使用 Companion 應用程式的手機，須在「通知 > 裝置」中逐一裝置設定。使用 RUBISE 應用程式的手機會採用應用程式內設定的警報音效。"
      },
      "repeat": {
        "never": "不重複",
        "acknowledged": "直到確認",
        "cleared": "直到解除"
      },
      "sources": {
        "title": "緊急來源",
        "description": "專用的感測器和硬體輸入可以建立 SOS／脅迫事件，而不會變成一般的警報控制。",
        "addTitle": "新增緊急來源",
        "editTitle": "編輯緊急來源",
        "profile": "設定檔",
        "behavior": "行為",
        "participation": "警報參與",
        "emergencyOnly": "僅限緊急的來源",
        "alsoAlarmSensor": "同時作為警報感測器",
        "emergencyOnlyHelp": "僅限緊急的來源會被移到隱藏的、不會觸發的 SOS 區域。只有在此同一個輸入也應參與一般警報模式時，才使用「同時作為警報感測器」。"
      },
      "actions": {
        "acknowledge": "確認",
        "clearIncident": "解除事件",
        "setDuressPin": "設定脅迫 PIN",
        "setSosPin": "設定 SOS PIN",
        "addSource": "新增來源",
        "testDuress": "測試脅迫事件",
        "testSos": "測試 SOS 事件",
        "setIncidentControlPin": "設定 SOS 控制 PIN"
      },
      "recent": {
        "title": "最近的事件",
        "empty": "沒有可顯示的最近事件。",
        "description": "顯示最近的 SOS／脅迫活動，以供快速檢查。即使清除此清單，稽核記錄仍會保留。",
        "displayWindow": "最近事件的顯示期間",
        "displayWindowHelp": "控制已解除的事件在此清單中保持可見多久。這不會刪除稽核記錄。",
        "displayWindow7": "7 天",
        "displayWindow14": "14 天",
        "displayWindow30": "30 天",
        "displayWindowAll": "全部",
        "clear": "清除最近的事件",
        "clearConfirmTitle": "要清除最近的事件嗎？",
        "clearConfirmBody": "這只會從 SOS／脅迫的最近清單中，隱藏已解除的事件。稽核記錄和警報歷程記錄會保留。",
        "emptyAfterClear": "已解除的事件仍保留在稽核歷程記錄中。"
      },
      "audit": {
        "sos_triggered": "事件已建立",
        "sos_cleared": "事件已解除",
        "sos_acknowledged": "事件已確認",
        "sos_pin_changed": "SOS PIN 已變更",
        "duress_pin_changed": "脅迫 PIN 已變更",
        "sos_clear_policy_changed": "解除原則已變更",
        "ack_clear_pin_changed": "SOS 事件控制 PIN 已變更",
        "sos_acknowledged_by_incident_control_pin": "已使用 SOS 事件控制 PIN 確認事件",
        "sos_cleared_by_incident_control_pin": "已使用 SOS 事件控制 PIN 解除事件",
        "sos_incident_control_pin_rejected": "SOS 事件控制 PIN 被拒絕",
        "sos_notification_action_rejected": "SOS 通知動作被拒絕",
        "sos_audible_action_blocked": "自動化步驟在脅迫期間保持安靜"
      },
      "errors": {
        "pinMin6": "緊急 PIN 至少要有 6 位數字",
        "pickSource": "請先選擇一個受管的緊急來源",
        "confirmDefaultDuressPin": "啟用脅迫 PIN 之前，請先變更脅迫 PIN，或勾選「我了解」。",
        "confirmDefaultSosPin": "啟用 SOS PIN 之前，請先變更 SOS PIN，或勾選「我了解」。",
        "confirmDefaultIncidentControlPin": "啟用 SOS 事件控制 PIN 之前，請先變更它，或勾選「我了解」。"
      },
      "haEvents": {
        "title": "Home Assistant 事件",
        "description": "SOS／脅迫事件也會發出 Home Assistant 事件，讓進階使用者可以在 RUBISE Home Alarm 之外建立自動化。",
        "expand": "顯示事件名稱"
      },
      "incidents": {
        "duressCreated": "已建立脅迫事件",
        "sosCreated": "已建立 SOS 事件",
        "cleared": "SOS 事件已解除",
        "acknowledged": "SOS 事件已確認",
        "event": "SOS／脅迫事件",
        "testIncident": "測試事件",
        "sourceLine": "來源：{{source}}",
        "actorLine": "來源：{{source}} · 操作者：{{actor}}",
        "statusCreated": "進行中",
        "statusAcknowledged": "已確認",
        "statusCleared": "已解除",
        "acknowledgeAdminPinHelp": "請輸入管理員 PIN，或允許確認事件的有效 SOS 事件控制 PIN。",
        "clearAdminPinHelp": "請輸入管理員 PIN，或允許解除事件的有效 SOS 事件控制 PIN。",
        "statusHeldBack": "已保持安靜"
      },
      "readiness": {
        "title": "緊急就緒狀態",
        "description": "在真正的緊急情況中依賴 SOS／脅迫之前，請使用此檢查清單。它只是指引；後端仍會強制執行所有安全規則。",
        "readyBadge": "已就緒",
        "summaryReady": "SOS／脅迫的核心設定看起來已就緒。",
        "summaryWarnings": "有{{count}}個項目在依賴之前可能需要檢查。",
        "privacyTitle": "靜默脅迫的隱私",
        "privacyDesc": "靜默脅迫會讓一般的警報介面保持平靜。管理員／設定介面仍可顯示事件，以供安全和稽核檢查。",
        "systemEnabledTitle": "SOS／脅迫已啟用",
        "systemEnabledDesc": "緊急 PIN、來源、手勢和面板意圖可以建立事件。",
        "systemDisabledTitle": "SOS／脅迫已停用",
        "systemDisabledDesc": "在啟用此功能之前，緊急訊號不會建立 SOS／脅迫事件。",
        "duressReadyTitle": "脅迫 PIN 已就緒",
        "duressReadyDesc": "脅迫 PIN 已啟用，且沒有使用預設的緊急 PIN。",
        "duressDefaultTitle": "脅迫 PIN 仍是預設值",
        "duressDefaultDesc": "在實際使用之前，請變更脅迫 PIN，或明確確認預設值。",
        "duressDisabledTitle": "脅迫 PIN 已停用",
        "duressDisabledDesc": "以 PIN 進行的被迫撤防脅迫已關閉。如果已啟用，仍可使用其他緊急來源。",
        "sosReadyTitle": "SOS PIN 已就緒",
        "sosReadyDesc": "SOS PIN 已啟用，且沒有使用預設的緊急 PIN。",
        "sosDefaultTitle": "SOS PIN 仍是預設值",
        "sosDefaultDesc": "在實際使用之前，請變更 SOS PIN，或明確確認預設值。",
        "sosDisabledTitle": "SOS PIN 已停用",
        "sosDisabledDesc": "以 SOS PIN 進行的明確緊急啟動已關閉。如果已啟用，仍可使用其他緊急來源。",
        "notificationsReadyTitle": "通知可用",
        "notificationsReadyDesc": "SOS／脅迫可以使用現有的通知引擎和裝置送達規則。",
        "notificationsDisabledTitle": "通知已停用",
        "notificationsDisabledDesc": "緊急事件仍可被記錄，但通知可能無法傳達給任何人。",
        "targetsReadyTitle": "已選擇通知目標",
        "targetsReadyDesc": "已設定的群組或裝置會收到 SOS／脅迫通知。",
        "targetsMissingTitle": "未選擇 SOS／脅迫目標",
        "targetsMissingDesc": "請至少選擇一個通知群組或裝置，讓受信任的聯絡人收到警示。",
        "testReadyTitle": "最近已傳送測試",
        "testReadyDesc": "稽核日誌中有一筆設定面板的 SOS／脅迫測試。",
        "testMissingTitle": "找不到最近的測試",
        "testMissingDesc": "設定目標和裝置送達行為之後，請傳送一個測試事件。",
        "repeatReadyTitle": "重複提醒已啟用",
        "repeatReadyDesc": "進行中的事件會重複，直到所設定的停止條件。",
        "repeatOffTitle": "重複提醒已關閉",
        "repeatOffDesc": "除非發生其他事件動作，否則緊急通知只會傳送一次。",
        "clearProtectedTitle": "解除需要管理員 PIN",
        "clearProtectedDesc": "解除進行中的事件需要管理員確認。",
        "clearUnprotectedTitle": "解除不需要管理員 PIN",
        "clearUnprotectedDesc": "可以從此面板解除事件，而無需輸入管理員 PIN。",
        "sourcesReadyTitle": "已設定緊急來源",
        "sourcesReadyDesc": "至少有一個專用的感測器或硬體來源可以建立事件。",
        "sourcesMissingTitle": "尚未設定緊急來源",
        "sourcesMissingDesc": "如果你只使用緊急 PIN 或卡片手勢，這樣也沒問題。",
        "warningBadgeOne": "1 個項目",
        "warningBadgeMany": "{{count}}個項目",
        "summaryWarningOne": "有 1 個項目在依賴之前可能需要檢查。",
        "warningBadgeMany_one": "{{count}}個項目",
        "summaryWarnings_one": "{{count}}個項目在依賴之前可能需要檢查。"
      },
      "testing": {
        "title": "測試和送達預覽",
        "summary": "預覽誰會收到通知，並傳送有意的測試事件。",
        "description": "在依賴 SOS／脅迫之前，請使用此功能。測試會建立稽核項目，但會標記為設定面板的測試。",
        "severity": "嚴重程度",
        "targets": "將通知",
        "repeat": "重複原則",
        "lastTest": "上次測試",
        "noLastTest": "尚未傳送測試事件",
        "lastTestBadge": "已測試",
        "noTestBadge": "未測試",
        "noTargets": "未選擇目標",
        "moreTargets": "另外 {{count}} 個",
        "deliveryTitle": "裝置送達行為",
        "deliveryDesc": "SOS／脅迫使用現有的通知引擎，包括每個裝置的聲音、震動、語言和音量覆寫設定。",
        "confirm": "這會向每位接收 SOS／脅迫事件的人傳送真實的通知，並建立一個測試事件。完成後請將它解除。",
        "send": "傳送測試"
      },
      "escalation": {
        "summary": "SOS／脅迫的升級在「通知」中設定。只有在升級延遲之後事件仍在進行時，它才會執行。",
        "openSettings": "開啟升級設定"
      },
      "acknowledgement": {
        "title": "確認行為",
        "description": "確認表示已看到該事件。它本身不會解除緊急情況。",
        "stopReminders": "確認會停止重複提醒",
        "stopRemindersHelp": "預設為開啟。事件仍保持進行中，但確認之後會停止提醒通知。",
        "stopEscalation": "確認會停止升級",
        "stopEscalationHelp": "預設為關閉。除非你的工作流程將確認視為足以停止升級，否則請讓升級保持啟動。",
        "sendConfirmation": "傳送確認回條",
        "sendConfirmationHelp": "當啟用可操作的確認時，將結果確認傳回給確認該事件的裝置。",
        "requirePin": "確認時需要 PIN",
        "requirePinHelp": "啟用時，從此面板確認需要管理員 PIN 或已啟用的 SOS 事件控制 PIN。"
      },
      "recipients": {
        "title": "誰會收到通知",
        "noOneElse": "沒有其他人會收到通知。請新增另一支手機或另一個人。",
        "noOneElseHelp": "你仍然可以儲存。單人家庭可以依靠警報器或自動化。",
        "affected": "影響：{{ways}}",
        "checking": "正在檢查誰會收到通知⋯",
        "unavailable": "無法檢查誰會收到通知。",
        "unavailableHelp": "這並不能確認任何人會收到通知。",
        "nobodyElse": "沒有其他人",
        "viaEscalation": "{{name}}（稍後，若未解除）",
        "noWays": "目前尚未開啟任何啟動 SOS 的方式。",
        "phoneWay": "{{name}}上的 SOS 按鈕",
        "pill": "檢查誰會收到通知",
        "personNoPhone": "{{name}} 沒有可接收警報通知的手機。",
        "personDisabled": "{{name}} 已停用或已不存在。"
      },
      "guide": {
        "howItEnds": "若要結束事件，請在壁掛面板或鍵盤上輸入一般的 PIN，即使警報已顯示為已撤防也一樣。",
        "open": "引導式設定",
        "stepOf": "第{{step}}／{{total}}步：{{title}}",
        "stepStart": "如何啟動",
        "stepAction": "它會做什麼",
        "stepWho": "誰會收到通知",
        "stepTest": "安全測試",
        "testHelp": "這會向這些手機傳送測試通知。不會有警報器、警報或事件。",
        "testSend": "傳送測試",
        "checkReceipts": "檢查回條",
        "sent": "已傳送",
        "received": "已接收",
        "unknown": "未確認",
        "failed": "未接收",
        "cooldown": "請稍候幾秒，然後再試一次。",
        "testFailed": "無法傳送測試。"
      }
    },
    "setupWizard": {
      "title": "引導式警報設定",
      "description": "設定使用者、區域、模式、通知目標、RUBISE App 手機、SOS、裝置／攝影機，以及感測器地圖 — 完整的分頁只需點一下即可開啟。",
      "loading": "正在載入設定狀態⋯",
      "exit": "關閉",
      "back": "返回",
      "next": "下一步",
      "skip": "暫時略過",
      "finish": "完成設定檢查",
      "notCompleted": "尚未完成設定精靈。",
      "lastCompleted": "上次完成：{{time}}",
      "stepProgress": "第{{current}}／{{total}}步",
      "testResult": "{{status}}，時間：{{time}}",
      "overviewPrompt": {
        "title": "完成引導式警報設定",
        "description": "簡短的精靈會檢查使用者、區域、設防模式、通知、RUBISE App 手機、SOS／脅迫、歷程記錄、裝置／攝影機，以及新增感測器的方式。",
        "start": "開始引導式設定",
        "dismiss": "忽略"
      },
      "status": {
        "ready": "已就緒",
        "warning": "需要檢查",
        "missing": "缺少",
        "optional": "選用",
        "skipped": "已略過"
      },
      "overall": {
        "ready": {
          "title": "設定看起來已就緒",
          "description": "必要的警報設定檢查已通過。選用項目之後仍可再調整。"
        },
        "warning": {
          "title": "設定可以使用，但有需要檢查的項目",
          "description": "沒有缺少必要的設定項目，但在依賴系統之前，應該測試或檢查一個或多個區域。"
        },
        "missing": {
          "title": "設定仍缺少必要的項目",
          "description": "在依賴 RUBISE Home Alarm 提供保護之前，請先完成缺少的項目。"
        }
      },
      "steps": {
        "users": {
          "short": "使用者",
          "title": "使用者和 PIN",
          "description": "確保至少有一位已啟用的管理員可以管理並還原警報。",
          "helper": "使用 PIN 或受支援的憑證建立一位管理員使用者。PIN 值透過與「使用者」分頁相同的安全使用者 API 寫入。"
        },
        "zones": {
          "short": "區域",
          "title": "警報區域",
          "description": "建立感測器所屬的一般警報區域。",
          "helper": "請將區域用於真正的警報涵蓋範圍。僅提醒和僅 SOS 的區域，與一般的警報觸發保持分開。"
        },
        "sensors": {
          "short": "感測器",
          "title": "感測器",
          "description": "檢查受管的感測器，並將已啟用的感測器分配到一般警報區域。",
          "helper": "感測器在完整的「感測器」分頁中設定，讓配對、綁定和檢查佇列保持可見。"
        },
        "modes": {
          "short": "模式",
          "title": "設防模式",
          "description": "確認「在家設防」或「離家設防」至少保護一個一般區域。",
          "helper": "檢查每個設防模式有哪些區域參與。精靈只會檢查就緒狀態；它不會讓警報設防。"
        },
        "notifications": {
          "short": "目標",
          "title": "通知目標",
          "description": "至少設定一個已啟用的通知裝置或群組（Home Assistant notify 服務、HTML5 或其他目標）。",
          "helper": "請將此步驟用於通用的 notify 服務和群組。RUBISE App 手機會在下一步的「裝置」之下設定。"
        },
        "notification_test": {
          "short": "測試通知",
          "title": "通知送達測試",
          "description": "傳送一則安全的設定測試通知，以確認送達正常運作。",
          "helper": "這只會傳送一則測試訊息。它不會觸發警報、SOS／脅迫、感測器提醒或配方。"
        },
        "history_card": {
          "short": "歷程記錄／卡片",
          "title": "歷程記錄和智慧警報卡片",
          "description": "確認你有一個清楚的日常控制介面，以及檢視歷程記錄的方式。",
          "helper": "「總覽」是健康狀態儀表板。智慧警報卡片是控制介面，「歷程記錄」則是詳細的事件記錄。"
        },
        "review": {
          "short": "檢查",
          "title": "就緒檢查",
          "description": "檢查設定摘要並完成精靈。",
          "helper": "完成精靈會儲存一份供介面使用的就緒快照。它不會改變警報狀態或行為。"
        },
        "welcome": {
          "short": "歡迎",
          "title": "歡迎",
          "description": "從基本項目開始，進階設定只需點一下即可開啟。",
          "helper": "請在首次設定時使用此精靈。需要詳細調整時，隨時開啟完整的分頁。"
        },
        "sos": {
          "short": "SOS",
          "title": "SOS／脅迫",
          "description": "檢查緊急 PIN、靜默脅迫、緊急求助的行為，以及通知目標。",
          "helper": "SOS／脅迫是選用的，但在任何人依賴它之前，應有意設定緊急行為。"
        },
        "mobile": {
          "short": "手機",
          "title": "RUBISE App／行動手機",
          "description": "註冊 Companion 手機，使它們成為通知目標，並可在之後解鎖安全的手機動作。",
          "helper": "手機在「裝置」→「通知裝置」下註冊。此步驟不會設定雲端 App Check。"
        },
        "devices": {
          "short": "裝置",
          "title": "裝置和攝影機",
          "description": "使用「裝置」中樞來管理手機、攝影機、警報動作、事件來源和生命週期工具。",
          "helper": "在此錄入的攝影機會建立受管的攝影機感測器，你之後可以在「感測器」或「區域」中分配它們。"
        },
        "sensors_guide": {
          "short": "感測器地圖",
          "title": "感測器如何進入 RUBISE",
          "description": "感測器位於「感測器」分頁中。RF Bridge、MQTT 管理器、ESPHome 管理器和攝影機，各以不同的方式饋入該登錄表。",
          "helper": "此步驟只說明地圖。它不會配對硬體，也不會編輯感測器記錄。"
        }
      },
      "actions": {
        "openUsers": "開啟使用者",
        "openZones": "開啟區域",
        "openSensors": "開啟感測器",
        "openRfBridge": "開啟 RF Bridge",
        "openModes": "開啟模式",
        "openNotifications": "開啟通知",
        "sendTestNotification": "傳送測試通知",
        "openRecipes": "開啟配方",
        "openAlarmCard": "開啟警報卡片",
        "openHistory": "開啟歷程記錄",
        "openOverview": "開啟總覽",
        "openDevices": "開啟裝置",
        "saveUser": "儲存使用者",
        "updateUser": "更新使用者",
        "saveZone": "儲存區域",
        "saveMode": "儲存模式",
        "saveNotifyTarget": "儲存目標",
        "saveNotificationGroup": "儲存群組",
        "saveHistoryCard": "儲存歷程記錄和卡片設定",
        "openSos": "開啟 SOS／脅迫",
        "saveSos": "儲存 SOS／脅迫的基本設定",
        "openTab": "開啟分頁",
        "markReviewed": "標記為已檢查",
        "openMqttManager": "開啟 MQTT 管理器",
        "openEsphomeManager": "開啟 ESPHome 管理器",
        "openMobileDevices": "開啟裝置（手機）",
        "openCameras": "開啟攝影機",
        "openAlarmActions": "開啟警報動作"
      },
      "fields": {
        "testTarget": "測試目標",
        "severity": "測試嚴重程度",
        "userToEdit": "要編輯的使用者",
        "createNewUser": "建立新使用者",
        "userName": "使用者名稱",
        "role": "角色",
        "userEnabled": "使用者已啟用",
        "pin": "PIN",
        "confirmPin": "確認 PIN",
        "adminPin": "管理員 PIN",
        "zoneToEdit": "要編輯的區域",
        "createNewZone": "建立新區域",
        "zoneName": "區域名稱",
        "zoneSensors": "此區域中的感測器",
        "sensorToEdit": "要編輯的感測器",
        "createNewSensor": "建立新感測器",
        "sensorSource": "感測器來源",
        "sensorId": "感測器 ID",
        "sensorIdHelper": "請使用穩定的小寫 ID，例如 entry_door。",
        "sensorName": "感測器名稱",
        "sensorType": "感測器類型",
        "zone": "區域",
        "noZone": "尚無區域",
        "recommendedHaSensor": "建議的 Home Assistant 感測器",
        "chooseHaSensor": "選擇 Home Assistant 感測器",
        "entityId": "實體 ID",
        "mqttTopic": "MQTT 主題",
        "mqttTopicHelper": "請使用發布此感測器狀態的每個感測器專屬主題。",
        "sensorEnabled": "感測器已啟用",
        "armMode": "設防模式",
        "modeLabel": "模式標籤",
        "triggerType": "觸發類型",
        "exitDelay": "離開延遲",
        "entryDelay": "進入延遲",
        "modeEnabled": "模式已啟用",
        "activeZones": "使用中的區域",
        "notificationsEnabled": "通知已啟用",
        "notifyService": "Notify 服務",
        "notifyServiceHelper": "範例：notify.mobile_app_pixel_9",
        "notifyName": "目標名稱",
        "notificationLanguage": "通知語言",
        "targetEnabled": "目標已啟用",
        "groupName": "群組名稱",
        "actionType": "動作類型",
        "actionName": "動作目標名稱",
        "actionEntityId": "動作實體 ID",
        "eventType": "事件類型",
        "eventDataJson": "事件資料 JSON",
        "actionTarget": "動作目標",
        "testAction": "測試動作",
        "historyPanel": "啟用歷程記錄面板",
        "cardResourceUrl": "智慧警報卡片的資源 URL",
        "sosEnabled": "啟用 SOS／脅迫",
        "defaultDuressBehavior": "預設的脅迫行為",
        "defaultSosBehavior": "預設的 SOS 行為"
      },
      "empty": {
        "noNotificationTargets": "沒有已啟用的通知目標",
        "noneYet": "尚無",
        "noSensors": "尚無受管的感測器",
        "noZones": "尚無一般區域",
        "noActionTargets": "尚無動作目標"
      },
      "errors": {
        "loadFailed": "載入引導式設定狀態失敗。",
        "saveFailed": "儲存引導式設定進度失敗。",
        "testFailed": "傳送設定測試失敗。",
        "nameRequired": "必須填寫名稱。",
        "pinRequired": "必須填寫 PIN。",
        "pinMismatch": "PIN 值不相符。",
        "adminPinRequired": "必須填寫管理員 PIN。",
        "userRequired": "請先選擇一位使用者。",
        "zoneNameRequired": "必須填寫區域名稱。",
        "sensorIdRequired": "必須填寫感測器 ID。",
        "sensorIdFormat": "感測器 ID 可以使用字母、數字、底線和連字號。",
        "sensorNameRequired": "必須填寫感測器名稱。",
        "entityRequired": "必須填寫實體 ID。",
        "topicRequired": "必須填寫 MQTT 主題。",
        "notifyServiceRequired": "必須填寫 Notify 服務。",
        "groupNameRequired": "必須填寫群組名稱。",
        "eventTypeRequired": "必須填寫事件類型。",
        "jsonRequired": "事件資料必須是有效的 JSON。如果不需要資料，請使用 {}。",
        "actionTargetRequired": "請先選擇一個動作目標。"
      },
      "metrics": {
        "users": "使用者",
        "admins": "管理員",
        "admin_credentials": "管理員憑證",
        "normal_zones": "一般區域",
        "managed": "受管",
        "enabled": "已啟用",
        "assigned_enabled": "已分配且已啟用",
        "unassigned_enabled": "未分配且已啟用",
        "rf_bridge_paired": "RF 已配對",
        "armed_home_sensors": "在家設防感測器",
        "armed_away_sensors": "離家設防感測器",
        "notifications_enabled": "通知已啟用",
        "enabled_devices": "已啟用的裝置",
        "groups": "群組",
        "unavailable": "無法使用",
        "ok": "結果",
        "target_type": "目標類型",
        "target_id": "目標",
        "sent_devices": "已傳送的裝置",
        "tested_at": "測試時間",
        "alarm_reactions": "警報反應",
        "action_targets": "動作目標",
        "last_test": "上次測試",
        "history_enabled": "歷程記錄已啟用",
        "smart_card_ready": "智慧卡片已就緒",
        "skipped": "已略過",
        "execution": "執行",
        "message": "訊息",
        "enabled_modes": "已啟用的模式",
        "armed_home_zones": "在家設防區域",
        "armed_away_zones": "離家設防區域",
        "sos_enabled": "SOS 已啟用",
        "duress_pin_enabled": "脅迫 PIN",
        "sos_pin_enabled": "SOS PIN",
        "companion_devices": "Companion 手機",
        "pending_registrations": "待處理的註冊",
        "active_registrations": "啟動中的註冊",
        "managed_cameras": "受管的攝影機",
        "cameras": "攝影機",
        "devices_reviewed": "已檢查的裝置",
        "enabled_managed": "已啟用的感測器"
      },
      "readiness": {
        "ready": "目前的設定通過此項檢查。",
        "warning": "此區域可以使用，但應該檢查或測試。",
        "missing": "在你依賴警報之前，此必要的區域仍需要設定。",
        "optional": "對於僅通知或手動的設定，此步驟是選用的。",
        "skipped": "你選擇暫時略過此步驟。"
      },
      "saved": "已儲存。引導式設定已重新整理就緒檢查。",
      "welcome": {
        "title": "不必離開精靈即可設定 RUBISE Home Alarm",
        "description": "此助手會建立必要的使用者、區域、模式、通知目標、RUBISE App 手機路徑、SOS／脅迫檢查、歷程記錄設定、裝置／攝影機指引，以及面板其餘部分所使用的感測器導覽。",
        "principle": "精靈寫入的設定與一般分頁相同。它只會另外儲存設定進度。"
      },
      "lists": {
        "users": "使用者",
        "zones": "區域",
        "sensors": "感測器",
        "notificationTargets": "通知目標",
        "actionTargets": "動作目標",
        "credentials": "憑證重新連結中繼資料",
        "companionTargets": "RUBISE App 的 Companion 目標",
        "cameras": "受管的攝影機"
      },
      "direct": {
        "users": {
          "title": "建立或編輯使用者",
          "enabledHelp": "已停用的使用者會保留，但無法操作警報。",
          "adminPinHelp": "當現有的受保護設定需要管理員確認時為必填。",
          "firstAdminHelp": "目前還沒有 RUBISE 管理員，因此你可以在沒有現有管理員 PIN 的情況下，建立第一位管理員。管理員設定檔可以變更所有設定，並從應用程式中開啟設定。日常使用請指派使用者設定檔。"
        },
        "zones": {
          "title": "建立或編輯一般警報區域",
          "templates": {
            "entrance": "入口",
            "garage": "車庫",
            "interior": "室內",
            "outdoor": "戶外",
            "perimeter": "周界"
          }
        },
        "sensors": {
          "title": "建立或編輯受管的感測器",
          "enabledHelp": "已停用的感測器會保留，但不會參與設防模式。",
          "rfHelp": "RF 配對由「RF Bridge」分頁處理，因此在檢查期間不會遺失配對詳細資料。"
        },
        "modes": {
          "title": "設定一般的設防模式",
          "enabledHelp": "已停用的模式會保留，但無法作為一般設防動作使用。",
          "advancedTitle": "模式涵蓋範圍",
          "advancedHelp": "選擇此模式保護哪些區域。進入和離開延遲的單位是秒。"
        },
        "notifications": {
          "explanation": "建立已啟用的通知目標或群組，讓警報事件能夠傳達給人。",
          "enabledHelp": "關閉通知會保留目標，但停止一般的送達。",
          "targetTitle": "新增 notify 服務或通用目標",
          "targetEnabledHelp": "已停用的目標會保留，但不會用於送達。",
          "groupTitle": "新增通知群組",
          "groupsExisting": "現有的群組列在「通知」>「群組」中。",
          "groupsEmpty": "尚未設定任何通知群組。"
        },
        "actions": {
          "title": "新增安全的動作目標",
          "entityHelp": "請使用可控制的 Home Assistant 實體，例如 light.hall、switch.siren、scene.night 或 script.alert。"
        },
        "history": {
          "explanation": "啟用歷程記錄，並確保儀表板可以使用智慧警報卡片資源。",
          "historyHelp": "歷程記錄會儲存用於檢查和疑難排解的詳細事件記錄。",
          "cardHelp": "除非你把卡片託管在其他地方，否則請使用已安裝的智慧警報卡片資源 URL。"
        },
        "mobile": {
          "explanation": "RUBISE App 在「裝置」→「通知裝置」下註冊。連結之後，手機會成為通知目標，並可在設定就緒檢查之後，解鎖安全的手機動作。",
          "statusTitle": "手機註冊狀態",
          "empty": "尚未連結任何 RUBISE App 的 Companion 通知目標。",
          "pendingHelp": "有{{count}}個待處理的註冊，正在等待在「裝置」中由管理員設定。",
          "helper": "如有需要，請在使用者上允許註冊個人手機，然後在「裝置」→「通知裝置」中完成待處理的註冊。"
        },
        "devices": {
          "explanation": "「裝置」是手機、攝影機、警報動作、事件來源和生命週期工具的中樞。繁複的錄入留在該分頁中進行。",
          "hubTitle": "裝置中樞",
          "hubBody": "請將「通知裝置」用於 RUBISE App 手機，「攝影機」用於偵測來源，「警報動作」用於警報器／燈光／腳本，「事件來源」用於自訂的輸入。",
          "camerasTitle": "攝影機",
          "camerasBody": "錄入 Home Assistant 或 ONVIF 攝影機，啟用偵測通道（例如「人員」），然後在「感測器」或「區域」中分配產生的攝影機感測器。",
          "camerasEmpty": "尚無受管的攝影機。"
        },
        "sensorsGuide": {
          "title": "新增您的感測器",
          "description": "警報只對您新增的感測器作出反應。請選擇您的感測器來自哪裡。",
          "pathsTitle": "感測器的來源",
          "assignReminder": "感測器存在之後，請將它們分配到區域，並確認「在家設防」／「離家設防」涵蓋這些區域。",
          "paths": {
            "sensors": {
              "title": "感測器分頁",
              "body": "新增 Home Assistant 二元感測器和其他實體、檢查未託管的候選項，並編輯受管感測器的詳細資料。"
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "在此配對 RF 感測器。配對的裝置會在「感測器」分頁中顯示為受管的 RF 感測器。"
            },
            "mqtt_manager": {
              "title": "MQTT 管理器",
              "body": "啟用 MQTT 綁定和探索。已綁定的主題會成為受管的 MQTT 感測器。"
            },
            "esphome_manager": {
              "title": "ESPHome 管理器",
              "body": "建構並管理鍵盤、面板和憑證讀卡機。此路徑偏向硬體／控制，而不是門窗感測器。"
            },
            "cameras": {
              "title": "裝置 → 攝影機",
              "body": "攝影機的偵測通道會建立受管的攝影機感測器，在分配之後可以觸發警報或發出提醒。"
            }
          }
        }
      },
      "sensorSources": {
        "custom": "手動／自訂感測器",
        "mqtt": "MQTT 狀態主題",
        "ha_entity": "Home Assistant 二元感測器"
      },
      "actionTypes": {
        "light": "燈",
        "switch": "開關",
        "siren": "警報器",
        "scene": "場景",
        "script": "腳本",
        "helper": "輔助工具",
        "custom_event": "自訂事件"
      },
      "testActions": {
        "turnOn": "開啟",
        "turnOff": "關閉",
        "toggle": "切換"
      },
      "sos": {
        "explanation": "SOS／脅迫處理僅限緊急的訊號。脅迫用於隱蔽的被迫撤防情況；SOS 則用於明確的緊急求助或需要立即協助的工作流程。",
        "enabledHelp": "允許緊急 PIN、已設定的來源、卡片手勢和硬體面板建立 SOS／脅迫事件。",
        "duressPinHelp": "預設的脅迫 PIN：{{pin}}。當有人強迫你撤防時使用；可以靜默通知受信任的聯絡人。",
        "sosPinHelp": "預設的 SOS PIN：{{pin}}。用於明確的緊急啟動、大聲緊急求助、僅記錄事件，或視行為而定觸發警報。",
        "defaultPinWarning": "預設的緊急 PIN 很容易被猜到。在依賴 SOS／脅迫模式之前，請變更這兩個 PIN，或明確允許在測試時使用預設值。",
        "adminPinHelp": "必填，因為 SOS／脅迫設定與安全性相關。",
        "behaviorGuide": "行為指南",
        "targetsConfigured": "SOS／脅迫已選擇{{groups}}個通知群組和{{devices}}個直接裝置。",
        "inheritsNotificationTargets": "尚未選擇專用的 SOS／脅迫目標。它仍可使用現有的通知送達設定；目前有{{count}}個已啟用的通知目標可用。",
        "noNotificationTargets": "尚未設定任何已啟用的通知目標。在依賴 SOS／脅迫提醒之前，請先新增通知目標。"
      },
      "review": {
        "coreTitle": "核心設定摘要",
        "optionalTitle": "選用的進階區域",
        "optionalDescription": "這些分頁很有用，但完成首次設定並不需要它們。當你的設定需要更深入的調整時，再開啟它們。",
        "tabGuideTitle": "每個分頁的用途",
        "tabGuideDescription": "當你需要知道某個設定屬於哪裡時，請使用這份快速地圖。",
        "status": {
          "configured": "已設定",
          "reviewed": "已檢查",
          "notReviewed": "未檢查",
          "available": "可用",
          "disabled": "已停用"
        },
        "optionalDetails": {
          "configured": "此區域已有設定。",
          "notConfigured": "尚未找到任何設定；只有在你需要此功能時才需檢查。",
          "available": "可供日後設定。",
          "disabled": "功能已停用或無法使用。"
        },
        "tabs": {
          "overview": {
            "title": "總覽",
            "description": "健康狀態儀表板、就緒摘要、需要注意的項目、最近活動和捷徑。"
          },
          "users": {
            "title": "使用者",
            "description": "人員、管理員 PIN、憑證、PIN 鎖定和帳號存取。"
          },
          "modes": {
            "title": "模式",
            "description": "在家設防、離家設防、夜間、度假、延遲和區域參與。"
          },
          "zones": {
            "title": "區域",
            "description": "已命名的警報區域，例如入口、周界、室內、車庫或戶外。"
          },
          "sensors": {
            "title": "感測器",
            "description": "受管的警報感測器登錄表。可以在此新增 HA 實體；RF、MQTT、ESPHome 和攝影機各自饋入此清單。"
          },
          "sensor_alerts": {
            "title": "感測器提醒",
            "description": "不會改變主要警報狀態、僅用於通知的提醒規則。"
          },
          "sos": {
            "title": "SOS／脅迫",
            "description": "靜默脅迫、緊急求助的行為、緊急 PIN、來源、事件和測試。"
          },
          "notifications": {
            "title": "通知",
            "description": "通知裝置、群組、規則、升級、提醒和訊息範本。"
          },
          "recipes": {
            "title": "配方",
            "description": "警報反應、排程動作、度假排程和警報排程器的捷徑。"
          },
          "devices": {
            "title": "裝置",
            "description": "通知裝置（RUBISE App 手機）、攝影機、警報感測器、警報動作、事件來源和生命週期工具。"
          },
          "mqtt_manager": {
            "title": "MQTT 管理器",
            "description": "選用的 MQTT 發布、指令、探索，以及由 MQTT 驅動的感測器。"
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "整合式 RF 配對、感測器辨識、檢查佇列、診斷，以及匯入／匯出。"
          },
          "esphome_manager": {
            "title": "ESPHome 管理器",
            "description": "產生的 ESPHome 警報面板、鍵盤意圖、面板和裝置狀態。"
          },
          "alarm_card": {
            "title": "警報卡片",
            "description": "智慧警報卡片的設定、資源、儀表板行為，以及視覺上的卡片選項。"
          },
          "system": {
            "title": "系統",
            "description": "全域設定、備份／還原、稽核日誌、引導式設定和維護工具。"
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "已啟用",
        "disabled": "已停用",
        "passwordSet": "管理員 PIN 或設定密碼",
        "adminPinOnly": "僅限管理員 PIN"
      },
      "dialog": {
        "title": "授權設定變更",
        "description": "設定鎖定已啟用。請輸入管理員 PIN 或設定鎖定密碼，以套用這一次的變更。",
        "placeholder": "管理員 PIN 或設定鎖定密碼",
        "authorize": "授權變更",
        "invalidSecret": "該管理員 PIN 或設定鎖定密碼未被接受。",
        "lockedOut": "在失敗的嘗試之後，設定變更被鎖定 {{seconds}} 秒。"
      },
      "system": {
        "title": "設定鎖定",
        "heading": "要求對每一次設定變更進行授權",
        "description": "啟用時，面板仍可檢視，但每一次的儲存、刪除、配對核准、匯入、重設或設定變更，都需要管理員 PIN 或設定鎖定密碼。這不會解鎖工作階段。",
        "passwordStatus": "授權方式",
        "lastAuthorized": "上次授權的變更",
        "lockoutUntil": "在授權嘗試失敗之後，設定變更被鎖定到{{time}}。",
        "noAuthorizer": "啟用之前，請先建立已啟用的管理員 PIN，或設定設定鎖定密碼。",
        "enable": "啟用設定鎖定",
        "disable": "停用設定鎖定",
        "setPassword": "設定設定密碼",
        "changePassword": "變更設定密碼",
        "adminPin": "管理員 PIN",
        "password": "設定密碼",
        "confirmPassword": "確認密碼",
        "editor": {
          "enable": "請輸入管理員 PIN。你也可以為之後的變更設定設定鎖定密碼。",
          "disable": "請輸入管理員 PIN 以停用設定鎖定。僅憑選用的設定密碼，無法將它停用。",
          "change_password": "請輸入管理員 PIN，然後設定新的設定鎖定密碼。將密碼留空，則僅使用管理員 PIN。"
        },
        "errors": {
          "adminPinRequired": "請輸入管理員 PIN。",
          "passwordMismatch": "密碼確認不相符。"
        }
      },
      "lockNow": "立即鎖定",
      "applyMine": "套用我的",
      "useCurrent": "使用目前的",
      "editHistory": "最近的變更",
      "editingUntil": "編輯已解鎖，直到{{time}}",
      "runtimeDegraded": "已儲存；但執行階段套用失敗。",
      "auditPending": "變更已提交；活動記錄正在等待還原。請不要重複此操作。",
      "setupCodeUnavailable": "重設已經提交。其設定碼無法再次顯示；如有需要，請開始新的重設。",
      "saving": "儲存中⋯"
    },
    "backup": {
      "title": "備份／還原",
      "heading": "備份／還原助理",
      "description": "匯出安全的 RUBISE Home Alarm 備份、驗證匯入的備份、與此系統比較，並有意識地還原所選的區段。",
      "safety": {
        "title": "安全",
        "summary": "預設會排除機密資料。啟用設定鎖定時，還原需要設定鎖定的授權。",
        "blocked": "已封鎖：{{blockers}}。",
        "ready": "就緒：警報和安全工作流程皆處於閒置狀態。"
      },
      "actions": {
        "createBackup": "建立備份",
        "importBackup": "匯入／比較備份",
        "download": "下載備份",
        "validate": "驗證備份",
        "compare": "與目前的設定比較",
        "previewRestore": "預覽還原",
        "applyRestore": "套用還原"
      },
      "export": {
        "scope": "備份範圍",
        "customSectionsHelp": "請明確選擇要包含哪些設定區段。",
        "name": "備份名稱",
        "note": "選用備註",
        "namePlaceholder": "重大設定變更之前",
        "notePlaceholder": "說明為什麼建立此備份"
      },
      "exportScope": {
        "full": "完整備份",
        "core": "核心警報設定",
        "rfBridge": "僅限 RF Bridge",
        "notifications": "通知",
        "recipes": "配方",
        "sosDuress": "SOS／脅迫",
        "esphomeManager": "ESPHome 管理器",
        "mqtt": "MQTT",
        "ui": "面板和卡片介面",
        "custom": "自訂區段",
        "auditLog": "設定稽核日誌"
      },
      "exportScopeDescriptions": {
        "full": "包含所有支援的設定區段，並已移除敏感的機密資料。",
        "core": "使用者、憑證重新連結的中繼資料、區域、模式和受管的感測器。",
        "rfBridge": "已配對的 RF 感測器、配對中繼資料和 RF Bridge 設定。",
        "notifications": "通知裝置、群組、規則、感測器提醒和訊息範本。",
        "recipes": "警報反應、排程、動作目標和智慧設防觸發。",
        "sosDuress": "SOS／脅迫的設定和來源。",
        "esphomeManager": "ESPHome 管理器和建構器的設定。",
        "mqtt": "不含機密資料的 MQTT 橋接設定。",
        "ui": "警報卡片、歷程記錄面板、語言、時鐘和相容性的介面設定。",
        "custom": "僅包含下方所選的區段。",
        "auditLog": "已封存的設定稽核項目。除非特別選擇，否則一般備份不會包含此項。"
      },
      "sections": {
        "users": "使用者",
        "zones": "區域",
        "modes": "模式",
        "sensors": "感測器",
        "sensorAlerts": "感測器提醒",
        "notifications": "通知",
        "notificationTemplates": "通知範本",
        "recipes": "配方",
        "smartArmTriggers": "智慧設防觸發",
        "sosDuress": "SOS／脅迫",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 管理器",
        "mqtt": "MQTT",
        "alarmCard": "警報卡片",
        "history": "歷程記錄",
        "system": "系統",
        "auditLog": "設定稽核日誌",
        "deviceCapabilities": "裝置功能",
        "mobileApp": "行動應用程式的中繼資料（需要重新錄入）",
        "credentials": "憑證重新連結的中繼資料",
        "guidedTest": "執行引導式警報測試",
        "escalation": "升級",
        "resourceLifecycle": "資源生命週期（已移除和已還原的項目）"
      },
      "options": {
        "includeHistory": "包含活動／歷程記錄",
        "includeSosIncidents": "包含 SOS 事件的介面記錄",
        "includeRfEvidence": "包含 RF Bridge 的證據和配對檢查",
        "includeHashedCredentials": "包含安全的雜湊使用者 PIN 憑證",
        "hashedCredentialsWarning": "只有在於你信任的系統之間移轉時，才包含雜湊的使用者 PIN。明文 PIN、設定鎖定密碼、權杖和原始憑證絕不會被匯出。",
        "secretSafety": "可攜式備份不包含 PIN 雜湊、設定鎖定機密、憑證雜湊、權杖、執行階段狀態、事件和位置資料。憑證的中繼資料會以停用狀態還原，且必須重新連結。",
        "includeAuditLog": "包含設定稽核日誌",
        "includeRfDetail": "加入已保留的配對檢查和 RF 突發訊號。",
        "includeAuditDetail": "加入經過遮蔽的管理員設定稽核區段。",
        "includeSosDetail": "在可攜式機密資料過濾之後，加入已保留的事件記錄。",
        "includeHistoryDetail": "加入已保留的活動、警報事件、通知送達，以及不含座標的離開歷程記錄。"
      },
      "import": {
        "file": "可攜式備份檔案",
        "fileHelp": "請選擇 RUBISE 的 .rubisebackup 封存檔。其資訊清單、區段、檢查碼和安全限制，會在比較之前先被驗證。",
        "pasteJson": "貼上備份 JSON",
        "placeholder": "在此貼上備份 JSON⋯"
      },
      "summary": {
        "valid": "備份封存檔有效",
        "invalid": "備份封存檔需要注意",
        "created": "建立時間：{{time}}",
        "warnings": "警告",
        "errors": "錯誤",
        "counts": {
          "users": "使用者",
          "zones": "區域",
          "managedSensors": "受管的感測器",
          "rfBridgeSensors": "RF Bridge 感測器",
          "notificationDevices": "通知裝置",
          "notificationRules": "通知規則",
          "notificationTemplates": "通知範本",
          "recipes": "配方",
          "sosSources": "SOS 來源",
          "esphomeDevices": "ESPHome 裝置",
          "auditEntries": "稽核項目",
          "registeredActionTargets": "已註冊的動作目標"
        }
      },
      "compare": {
        "ready": "還原預覽已就緒",
        "blocked": "還原預覽發現了會阻擋的衝突",
        "description": "在套用還原之前，請先檢查有變更的區段。",
        "diff": "新增{{added}}項 · 變更{{changed}}項 · 移除{{removed}}項",
        "status": {
          "missing": "缺少",
          "unchanged": "未變更",
          "changed": "已變更",
          "added": "已新增"
        },
        "revisionBound": "此還原計畫綁定於目前的設定，並在 15 分鐘後到期。"
      },
      "restore": {
        "title": "還原備份",
        "description": "請選擇區段、預覽變更，並在套用之前輸入 RESTORE。只有在這項明確的確認之後，還原才會更新設定。",
        "sectionsHelp": "選擇要還原的區段。如果你只需要備份的一部分，請讓有風險的區段保持未勾選。",
        "confirmationRequired": "套用此備份之前，請輸入 RESTORE。",
        "mode": {
          "label": "還原模式",
          "selective": "選擇性取代",
          "mergeSafe": "安全合併",
          "fullReplace": "完整取代"
        },
        "modeDescriptions": {
          "selective": "只取代備份中所選的區段。",
          "mergeSafe": "新增缺少的相容項目，並封鎖已知的衝突。",
          "fullReplace": "依備份中儲存的樣子，完整取代所選的區段。"
        },
        "confirm": {
          "label": "確認",
          "placeholder": "輸入 RESTORE",
          "description": "這可防止意外還原。備份助理不會直接改變啟動中的警報行為。"
        }
      },
      "results": {
        "exportReady": "備份下載已就緒。",
        "fileLoaded": "已載入{{name}}。",
        "restoreComplete": "已為{{count}}個區段完成還原。",
        "restoreCleanupWarning": "還原已完成。部分後續的儲存工作需要注意。"
      },
      "errors": {
        "requestFailed": "備份要求失敗。",
        "exportMissingBackup": "匯出回應不包含備份。",
        "fileReadFailed": "無法讀取所選的備份檔案。",
        "backupJsonRequired": "請選擇或貼上備份 JSON 檔案。",
        "invalidJson": "備份 JSON 無效。",
        "noRestoreSections": "請至少選擇一個要還原的區段。",
        "archiveRequired": "請先選擇 .rubisebackup 檔案。",
        "archiveTooLarge": "所選的備份超過 10 MB 的限制。",
        "previewRequired": "套用之前，請再次預覽還原。"
      },
      "recovery": {
        "create": "建立本機快照",
        "title": "本機還原快照",
        "restore": "還原所選的快照",
        "created": "本機還原快照已建立。",
        "restored": "本機還原快照已還原。",
        "empty": "沒有可用的本機還原快照。",
        "createConfirmation": "輸入 CREATE 以建立本機還原快照。",
        "restoreConfirmation": "請選擇快照並輸入 RESTORE，以將其還原。",
        "confirmation": "輸入 CREATE 以建立新的快照，或輸入 RESTORE 以還原所選的快照",
        "description": "私人的、完全相同安裝的快照。它們絕不會離開 Home Assistant，也無法下載。"
      }
    },
    "auditLog": {
      "title": "設定稽核日誌",
      "heading": "追蹤設定變更",
      "description": "檢視是誰變更了 RUBISE Home Alarm 的設定、何時發生，以及哪些欄位有變更。機密資料一律會被遮蔽。",
      "open": "開啟稽核日誌",
      "close": "關閉稽核日誌",
      "empty": "沒有符合目前篩選條件的設定稽核項目。",
      "loaded": "已載入{{count}}筆稽核項目。",
      "exported": "稽核日誌匯出已就緒。",
      "confirmPurge": "要清除早於所選保留期間的稽核項目嗎？此操作會建立新的稽核項目。",
      "purged": "已清除{{count}}筆稽核項目。",
      "filters": {
        "category": "類別",
        "actor": "操作者",
        "dateRange": "日期範圍",
        "search": "搜尋"
      },
      "actions": {
        "refresh": "重新整理",
        "export": "匯出",
        "exportJson": "匯出 JSON",
        "exportCsv": "匯出 CSV",
        "purge": "清除舊項目",
        "viewDetails": "檢視詳細資料",
        "hideDetails": "隱藏詳細資料"
      },
      "settings": {
        "title": "稽核設定",
        "enabled": "稽核日誌已啟用",
        "retentionDays": "保留期間",
        "maxEntries": "項目數量上限",
        "saved": "稽核設定已儲存。"
      },
      "retention": {
        "days": "{{days}} 天",
        "forever": "永久"
      },
      "categories": {
        "users": "使用者",
        "modes": "模式",
        "zones": "區域",
        "sensors": "感測器",
        "sensorAlerts": "感測器提醒",
        "notifications": "通知",
        "notificationTemplates": "通知範本",
        "recipes": "配方",
        "smartArmTriggers": "智慧設防觸發",
        "sosDuress": "SOS／脅迫",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome 管理器",
        "mqtt": "MQTT",
        "alarmCard": "警報卡片",
        "system": "系統",
        "configLock": "設定鎖定",
        "backupRestore": "備份／還原",
        "guidedSetup": "引導式設定",
        "history": "歷程記錄",
        "auditLog": "設定稽核日誌",
        "deviceCapabilityRegistry": "裝置功能註冊表",
        "guidedTest": "執行引導式警報測試"
      },
      "actor": {
        "system": "系統"
      },
      "details": {
        "action": "動作",
        "method": "方式",
        "noFieldChanges": "此項目沒有記錄欄位層級的變更。"
      },
      "sensitive": {
        "changed": "已變更",
        "set": "已設定",
        "notSet": "未設定"
      },
      "summary": {
        "updated": "設定已更新",
        "created": "設定已建立",
        "deleted": "設定已刪除",
        "enabled": "設定已啟用",
        "disabled": "設定已停用",
        "restored": "設定已還原",
        "exported": "設定已匯出"
      },
      "errors": {
        "loadFailed": "載入稽核日誌失敗。",
        "exportFailed": "匯出稽核日誌失敗。",
        "purgeFailed": "清除稽核日誌失敗。",
        "settingsFailed": "儲存稽核設定失敗。"
      },
      "loaded_one": "已載入{{count}}筆稽核項目。",
      "purged_one": "已清除{{count}}筆稽核項目。"
    },
    "deviceCapabilities": {
      "title": "裝置功能註冊表",
      "description": "檢視可控制的 Home Assistant 實體、註冊受信任的動作目標，並測試警報配方所使用的動作。",
      "open": "開啟註冊表",
      "refresh": "重新整理功能",
      "system": {
        "heading": "檢查動作目標",
        "summary": "已註冊 {{registered}} · 可用 {{available}} · 未測試 {{untested}} · 無法使用 {{unavailable}}"
      },
      "summary": {
        "availableEntities": "可用的實體",
        "registeredTargets": "已註冊的目標",
        "untestedTargets": "未測試的目標",
        "unavailableTargets": "無法使用的目標"
      },
      "sections": {
        "registered": "已註冊的動作目標",
        "registeredDescription": "RUBISE 可以在配方、排程和警報反應編輯器中提供的受信任目標。",
        "available": "可用的可控制實體",
        "availableDescription": "具有已知安全動作的 Home Assistant 實體。未知的網域仍可透過手動服務呼叫來使用。",
        "manual": "手動備援",
        "manualDescription": "手動註冊 Home Assistant 實體，或繼續使用自訂事件和進階服務呼叫。"
      },
      "filters": {
        "search": "搜尋",
        "domain": "網域",
        "area": "區域",
        "availableOnly": "僅限可用的",
        "registeredOnly": "僅限已註冊的"
      },
      "actions": {
        "registerTarget": "註冊目標",
        "editTarget": "編輯目標",
        "deleteTarget": "刪除目標",
        "test": "測試",
        "refresh": "重新整理"
      },
      "fields": {
        "entity": "實體",
        "friendlyName": "易記名稱",
        "category": "類別",
        "preferredAction": "偏好的動作",
        "defaultParameters": "預設參數",
        "notes": "備註",
        "lastTested": "上次測試"
      },
      "capabilities": {
        "turnOn": "開啟",
        "turnOff": "關閉",
        "toggle": "切換",
        "activate": "啟用",
        "run": "執行",
        "lock": "鎖定",
        "unlock": "解鎖",
        "openCover": "開啟",
        "closeCover": "關閉",
        "stopCover": "停止",
        "press": "按下",
        "volumeSet": "設定音量",
        "manualService": "手動服務呼叫"
      },
      "capabilityDescriptions": {
        "turn_on": "開啟實體。",
        "turn_off": "關閉實體。",
        "toggle": "切換實體狀態。",
        "activate_scene": "啟用場景。",
        "run_script": "執行腳本。",
        "lock": "鎖定鎖具實體。",
        "unlock": "解鎖鎖具實體。",
        "open_cover": "開啟窗簾或捲門。",
        "close_cover": "關閉窗簾或捲門。",
        "stop_cover": "停止窗簾或捲門的移動。",
        "press_button": "按下按鈕實體。",
        "volume_set": "設定媒體播放器的音量。",
        "manual_service": "使用進階的 Home Assistant 服務呼叫。"
      },
      "parameters": {
        "brightness": "亮度",
        "brightnessPct": "亮度",
        "transition": "過渡",
        "duration": "持續時間",
        "tone": "音調",
        "volume": "音量"
      },
      "status": {
        "available": "可用",
        "unavailable": "無法使用",
        "unknown": "未知"
      },
      "warnings": {
        "entityUnavailable": "實體無法使用",
        "entityMissing": "缺少實體",
        "unsupportedAction": "不支援的動作",
        "unknownCapability": "未知的功能",
        "untestedTarget": "未測試的目標",
        "securitySensitiveAction": "與安全相關的動作",
        "loudActionRequiresConfirmation": "大聲的動作",
        "manualServiceUsed": "手動服務"
      },
      "test": {
        "title": "測試動作目標",
        "warningSiren": "這可能會啟動警報器或發出大聲響的裝置。要繼續嗎？",
        "warningUnlock": "解鎖與安全相關，不建議用於警報自動化。",
        "confirmRisky": "此動作可能會發出大聲響，或與安全相關。要繼續嗎？",
        "testing": "測試中⋯",
        "success": "測試成功",
        "failed": "測試失敗"
      }
    },
    "escalation": {
      "title": "升級",
      "description": "設定在警報或 SOS 事件仍未解決時的額外通知。預設的目標會像以前一樣立即收到通知；升級目標只會在延遲之後才被聯絡。",
      "enabled": "啟用升級",
      "delayValue": "延遲{{seconds}}秒",
      "delay": {
        "label": "升級時間",
        "default": "預設為 600 秒（10 分鐘）。最少 60 秒。"
      },
      "targets": "升級目標",
      "targetsHelp": "選擇僅在升級期間才聯絡的額外通知群組或個別裝置。",
      "targetCount": "{{count}}個目標",
      "groups": "通知群組",
      "devices": "個別裝置",
      "severity": "嚴重程度",
      "fireEvent": "觸發 Home Assistant 事件",
      "eventName": "事件名稱",
      "eventHelp": "進階自動化可以接聽此 Home Assistant 事件。",
      "stopWhenAcknowledged": "確認後停止",
      "alarm": {
        "title": "警報升級",
        "description": "在延遲之後警報仍處於觸發狀態時升級。",
        "flowHelp": "一般的警報目標會立即收到通知。升級目標只有在延遲之後警報仍在進行時，才會收到通知。"
      },
      "sos": {
        "title": "SOS／脅迫升級",
        "description": "在延遲之後 SOS 或脅迫事件仍在進行時升級。",
        "flowHelp": "一般的 SOS 目標會立即收到通知。升級目標只有在延遲之後事件仍在進行時，才會收到通知。"
      },
      "repeat": {
        "enabled": "重複升級",
        "interval": "每隔以下時間重複",
        "maxRepeats": "最大重複次數",
        "maxRepeatsHelp": "0 表示一直重複，直到警報或事件解決為止。"
      },
      "warning": {
        "title": "請謹慎使用升級",
        "body": "當警報或 SOS 事件仍未解決時，升級可以通知更多的人，或觸發外部自動化。請測試工作流程，並確保收件人了解訊息的含義。",
        "silentDuress": "升級靜默脅迫，可能會向更多收件人或自動化洩漏緊急狀態。請只升級給受信任的目標。",
        "autoReset": "以下模式會在延遲結束前重設警報，因此永遠不會升級：{modes}。請縮短延遲，或為這些模式關閉「逾時後自動重設」。"
      },
      "test": {
        "alarmNotification": "測試警報升級通知",
        "sosNotification": "測試 SOS 升級通知",
        "event": "觸發測試升級事件",
        "success": "升級測試已傳送。",
        "failed": "升級測試失敗。"
      },
      "history": {
        "alarmScheduled": "警報升級已排程",
        "alarmCancelled": "警報升級已取消",
        "alarmSent": "警報升級已傳送",
        "sosScheduled": "SOS 升級已排程",
        "sosCancelled": "SOS 升級已取消",
        "sosSent": "SOS 升級已傳送"
      },
      "events": {
        "alarmEscalated": "警報已升級",
        "sosEscalated": "SOS 已升級"
      },
      "errors": {
        "noTargets": "請選擇升級目標，或啟用 Home Assistant 事件。",
        "invalidDelay": "升級延遲至少要有 60 秒。",
        "targetMissing": "有一個或多個升級目標已不存在。"
      },
      "targetCount_one": "{{count}}個目標",
      "people": "人員"
    },
    "settingsSave": {
      "saved": "已儲存",
      "unsaved": "{{count}}項未儲存的變更",
      "saving": "儲存中⋯",
      "discard": "捨棄",
      "retry": "重試",
      "failed": "儲存失敗",
      "failedWithReason": "儲存失敗：{{reason}}",
      "configLockRequired": "需要解鎖",
      "conflict": "設定已在其他地方變更。請在儲存前重新整理並檢查。",
      "partialFailure": "部分設定無法儲存。",
      "reloaded": "設定已儲存並重新整理。",
      "noPendingChanges": "沒有待處理的變更",
      "discardConfirm": "要捨棄{{count}}項未儲存的變更嗎？",
      "leaveConfirm": "部分變更尚未確認已儲存。仍要離開嗎？"
    },
    "activityCoalescing": {
      "system": {
        "title": "活動和歷程記錄",
        "description": "將重複的 PIR 或移動突發，壓縮成「總覽」、「歷程記錄」和智慧警報卡片中一個易讀的活動工作階段。原始的 RF Bridge 診斷和警報觸發評估不受影響。",
        "enabled": {
          "label": "壓縮重複的移動活動",
          "description": "啟用時，來自同一個感測器的重複移動事件，會顯示為一個簡短的工作階段，而不是許多重複的列。"
        },
        "viewMode": {
          "label": "預設的活動檢視",
          "description": "分組檢視可讓一般歷程記錄保持易讀。原始檢視仍可透過 view=raw 的活動 API 使用。"
        }
      },
      "viewModes": {
        "grouped": "分組的工作階段",
        "raw": "原始事件"
      },
      "types": {
        "pir": "PIR 移動",
        "motion": "移動",
        "door": "門",
        "contact": "接點",
        "window": "窗",
        "generic": "一般活動"
      },
      "typeHelp": {
        "pir": "預設為對常見的 PIR 突發啟用。",
        "motion": "預設為對移動類型的事件啟用。",
        "door": "預設為停用，以保持開啟／關閉歷程記錄的精確。",
        "contact": "預設為停用，以保持接點轉換的精確。",
        "window": "預設為停用，以保持窗戶開啟／關閉歷程記錄的精確。",
        "generic": "預設為對未知或混合的活動停用。"
      },
      "fields": {
        "gapSeconds": "在此時間後開始新的工作階段",
        "gapSecondsHelp": "如果同一個感測器在這麼多秒之後再次回報，則顯示為新的活動列。",
        "maxSessionSeconds": "最長的分組工作階段",
        "maxSessionSecondsHelp": "一個壓縮的工作階段，在之後的事件開始新的工作階段之前，最長可以涵蓋的時間。"
      },
      "sensor": {
        "title": "活動合併",
        "description": "僅為此感測器覆寫活動分組。警報觸發仍會立即使用第一個事件。",
        "modes": {
          "default": "使用系統預設值",
          "enabled": "一律將此感測器分組",
          "disabled": "絕不將此感測器分組"
        }
      },
      "card": {
        "repeatCount": "{{count}}個事件",
        "repeatCount_one": "{{count}}個事件"
      },
      "history": {
        "session": "活動工作階段",
        "sessionSummary": "{{seconds}} 秒內共 {{count}} 個原始事件",
        "started": "開始",
        "ended": "結束"
      },
      "defaults": {
        "title": "預設的分組原則",
        "description": "所有設為使用預設原則的活動類型，都會使用這些時間設定。"
      },
      "overrides": {
        "title": "感測器類型原則",
        "description": "選擇要分組的活動類型。只有在該類型需要自訂時間時，才開啟該列。",
        "effectiveTiming": "間隔 {{gap}} 秒 · 最長 {{max}} 秒"
      },
      "status": {
        "enabled": "已啟用",
        "disabled": "已停用",
        "default": "使用預設值",
        "custom": "自訂時間"
      },
      "override": {
        "edit": "編輯",
        "close": "關閉",
        "done": "完成",
        "reset": "重設為預設值",
        "policy": "原則",
        "defaultDescription": "此類型使用全域預設值：{{gap}} 秒後開始新的工作階段，工作階段最長持續 {{max}} 秒。",
        "disabledDescription": "此活動類型保持精確，不會被分組。",
        "modes": {
          "default": "使用預設值",
          "custom": "自訂",
          "disabled": "已停用"
        }
      }
    },
    "help": {
      "shared": {
        "on": "開",
        "off": "關",
        "action": "? 說明",
        "open": {
          "sos": "開啟 SOS／脅迫",
          "mqtt_manager": "開啟 MQTT 管理器",
          "zones": "開啟區域",
          "modes": "開啟模式",
          "system": "開啟系統",
          "devices": "開啟裝置",
          "sensors": "開啟感測器",
          "alarm_card": "開啟警報卡片",
          "esphome_manager": "開啟 ESPHome 管理器",
          "notifications": "開啟通知"
        },
        "close": "關閉說明",
        "contents": "說明目錄",
        "related": "相關設定",
        "currentSnapshot": "目前的設定摘要",
        "readOnly": "本指南為唯讀。開啟它不會提交或延遲設定的編輯。"
      },
      "users": {
        "snapshot": {
          "total": "使用者",
          "lockout": "PIN 鎖定",
          "enabled": "已啟用的使用者",
          "temporary": "臨時存取排程"
        },
        "title": "使用者說明",
        "sections": {
          "troubleshooting": {
            "title": "疑難排解",
            "bullet1": "PIN 被拒絕：請確認正確的使用者 PIN、臨時時間窗口，以及目前的鎖定狀態。",
            "bullet3": "指紋或 RFID 遺失：請確認受管的 ESPHome 裝置和錄入服務可用。",
            "body": "當存取被拒絕時，請依序檢查帳號、排程、角色、憑證、讀卡機和鎖定狀態。",
            "bullet5": "意外的存取：請先停用該使用者，然後在重新啟用任何東西之前，檢查每個憑證和最近的活動。",
            "bullet2": "標籤被忽略：請確認錄入已完成、別名已啟用，且已設定的讀卡機收到了不保留的掃描。",
            "bullet4": "辨識之後動作被拒絕：憑證有效，但使用者的角色或允許動作的原則，不允許所要求的動作。"
          },
          "testing": {
            "title": "安全地測試存取",
            "bullet1": "確認使用者已啟用，且臨時存取的狀態為「啟動中」或「無限制」。",
            "bullet4": "驗證之後，如果該測試憑證不打算持續使用，請將它撤銷。",
            "bullet2": "設防一個低風險的測試模式，然後在其角色允許時，驗證預期的使用者可以撤防。",
            "bullet3": "一次測試一個憑證，並檢查使用者活動或診斷資訊中解析出的身分。",
            "warning": "在沒有警告其他可能收到緊急通知的人之前，請不要測試鎖定、脅迫或 SOS 的行為。",
            "body": "請在警報已撤防，且有另一種由管理員控制的撤防方式可用時，測試新的使用者和憑證。"
          },
          "roles": {
            "title": "角色與權限",
            "bullet2": "使用者：透過核准的 RUBISE 控制路徑，設防和撤防。",
            "body": "管理員、使用者和訪客的角色，刻意擁有不同的權限。管理員設定檔可以變更每一項設定，並從應用程式開啟設定。日常使用請指派使用者設定檔。",
            "warning": "請選擇仍能支援此人日常作息的、權限最小的角色。",
            "bullet1": "管理員：設防、撤防、變更 PIN，並設定受保護的時間設定。",
            "bullet3": "訪客：只能設防。除非角色或實作被未來明確的原則變更，否則訪客無法撤防。",
            "example": "範例：正常操作警報的家庭成員，使用「使用者」。只需要保全住所的短期訪客，可以使用「訪客」。"
          },
          "examples": {
            "title": "常見的設定模式",
            "bullet3": "短期拜訪：訪客角色，並搭配有界限的臨時存取時間窗口。",
            "body": "圍繞著人員和責任來建立存取，而不是圍繞著裝置。",
            "bullet1": "主要的住戶：使用者角色、唯一的 PIN，以及選用的個人標籤或指紋。",
            "bullet2": "系統維護者：管理員角色，其強力的 PIN 僅用於受保護的設定。",
            "bullet4": "遺失的標籤：撤銷或刪除該別名，然後在不變更使用者 PIN 的情況下，錄入替代的標籤。",
            "example": "當一個憑證遺失時，除非該人的所有存取都應該停止，否則請只移除該憑證。"
          },
          "temporary": {
            "title": "臨時與到期的存取",
            "bullet2": "啟用臨時存取時，必須有結束時間。",
            "bullet3": "選用的開始、到期前和到期的通知，使用一般的通知路由。",
            "bullet1": "時間會被安全地儲存，並使用設定的 Home Assistant 時區和 RUBISE 的時鐘格式顯示。",
            "example": "範例：建立一位訪客，其存取在預定的拜訪之前開始，並在之後不久到期。在時間窗口啟動期間，測試其憑證。",
            "body": "臨時存取會為使用者加上開始和結束的時間窗口，而不需要建立獨立的警報引擎。在時間窗口之前，存取是已排程的；在其期間，憑證正常運作；在其之後，授權會被拒絕。"
          },
          "overview": {
            "title": "使用者與授權如何運作",
            "bullet1": "每個人使用一位使用者，讓活動和存取決策保持易於理解。",
            "bullet3": "對受保護使用者設定的變更，依循現有的設定鎖定原則。",
            "bullet2": "請使用具描述性的名稱，但絕不要將 PIN 或原始憑證值，放在名稱或標籤中。",
            "body2": "停用使用者，會拒絕與該使用者關聯的每一個憑證。憑證授予的權限，絕不會超過其擁有者。",
            "body": "RUBISE 的使用者代表一個人或一個存取身分。角色定義了允許哪些警報動作，而每個 PIN、標籤、RFID 憑證或指紋，則證明是哪位使用者在要求該動作。"
          },
          "lockout": {
            "title": "PIN 鎖定與失敗的嘗試",
            "bullet3": "憑證讀卡機的拒絕，與 PIN 失敗的計算是分開的。",
            "bullet1": "一次成功的 PIN 驗證，會重設累積的鎖定升級狀態。",
            "bullet2": "空白或無效的數值設定會被拒絕，而不是悄悄地取代已儲存的值。",
            "warning": "請不要只為了讓測試更容易，而停用鎖定。請改用專用的測試使用者，並確認已儲存的 PIN。",
            "body": "PIN 鎖定會減緩重複的錯誤 PIN 嘗試。在達到設定的失敗門檻之後，RUBISE 會在初始期間內，封鎖 PIN 驗證；之後的鎖定，會依升級倍數變得更長。"
          },
          "credentials": {
            "title": "PIN、標籤、RFID 與指紋",
            "bullet2": "在支援時，RFID 和指紋的錄入，使用所選的受管 ESPHome 面板。",
            "warning": "在接受新的憑證之前，請確認錄入面板中顯示的讀卡機和使用者。",
            "bullet1": "標籤的錄入，需要預期的讀卡機，以及確認前相符的驗證掃描。",
            "bullet3": "停用或撤銷一個憑證，並不會自動停用使用者或其其他憑證。",
            "bullet4": "未知的讀卡機、未知的憑證，以及被拒絕的保留 MQTT 掃描，不計入失敗的 PIN 嘗試。",
            "example": "範例：一位使用者可能有一個用於鍵盤的 PIN，和一個用於壁掛讀卡機的標籤別名。兩者都解析到相同的權限和使用者活動身分。",
            "body": "PIN 由 RUBISE 驗證，儲存之後永遠不會顯示。標籤和硬體憑證，是以受保護的身分或遮蔽的別名來儲存，而不是暴露原始值。"
          }
        },
        "intro": "了解角色、PIN、臨時存取，以及向 RUBISE Home Alarm 辨識人員的憑證。",
        "safetyNote": "憑證會授權警報動作。當應該停止存取時，請立即停用帳號或憑證；請不要分享管理員 PIN。"
      },
      "modes": {
        "title": "模式說明",
        "snapshot": {
          "zones": "已命名的區域",
          "enabled": "已啟用的模式",
          "sensors": "已知的感測器",
          "total": "支援的模式"
        },
        "sections": {
          "troubleshooting": {
            "title": "疑難排解",
            "bullet3": "延遲錯誤：請先檢查每個區域的覆寫，再檢查整個模式的進入延遲。",
            "bullet5": "新區域意外啟用：請在每個受影響的模式中，儲存明確的區域設定。",
            "body": "當模式的行為出乎意料時，請比較感測器、區域、排除和時間這幾個層級。",
            "bullet4": "警報意外重設：請檢查是否啟用了自動觸發重設，及其逾時。",
            "bullet1": "模式遺失：請確認它已啟用；隱藏的已停用模式，也可能被介面設定排除。",
            "bullet2": "感測器沒有觸發：請確認感測器已啟用、不是僅提醒、沒有被排除，且位於啟用的區域中。"
          },
          "testing": {
            "title": "安全地測試模式",
            "bullet4": "在進入延遲期間撤防，並確認之後沒有「已觸發」事件。",
            "bullet1": "確認該模式已啟用，並記下其離開、進入和每個區域的延遲。",
            "warning": "當需要靜音測試時，請警告家庭成員，並停用警報器動作。",
            "body": "請使用受控的逐步演練，並備妥通知和已知的撤防憑證。",
            "bullet2": "設防該模式，並驗證「正在設防」的倒數計時，在受保護的狀態出現之前結束。",
            "bullet3": "啟動每個啟用區域中的一個感測器，並確認預期的「等待中」或「已觸發」行為。",
            "bullet5": "請在警報歷程記錄和通知歷程記錄中，檢查獨立的進入延遲和觸發生命週期事件。"
          },
          "overview": {
            "title": "設防模式控制什麼",
            "bullet1": "已停用的模式仍保留設定，但無法開始新的設防轉換。",
            "bullet3": "已設防的警報，必須先撤防，才能選擇另一個模式。",
            "bullet2": "離開延遲為零時會立即設防；為正值時，會先進入「正在設防」狀態。",
            "body2": "當你自訂顯示標籤時，穩定的技術模式鍵不會改變，因此自動化和已儲存的引用，仍保持相容。",
            "body": "設防模式是已儲存的保護原則。它控制該模式是否可用、其顯示標籤、哪些區域參與、哪些感測器被排除，以及離開、進入和觸發的時間行為。"
          },
          "zones": {
            "title": "區域與感測器排除",
            "bullet4": "排除感測器，會在該模式中，覆寫其啟用的區域。",
            "bullet3": "停用區域，會使其成員感測器，無法觸發該模式。",
            "bullet2": "「未分配」是真實的原則群組，適用於不在具名區域中的感測器。",
            "bullet1": "尚未儲存在較舊模式設定中的區域，預設會被視為啟用。",
            "warning": "在新增、移動、重新命名或刪除區域之後，請開啟每個已啟用的模式，並驗證區域成員資格和延遲。",
            "body": "區域是廣泛的保護群組。感測器排除，則是單一模式內的狹窄例外。請將區域用於一般的結構，並只在刻意的個別感測器差異時，才使用排除。"
          },
          "examples": {
            "title": "模式範例與邊緣情況",
            "bullet3": "夜間：排除選定的樓下移動感測器，同時外部的開口保持啟用。",
            "bullet1": "居家：入口和周界啟用，室內移動未啟用，入口門有延遲。",
            "bullet2": "離家：入口、周界和室內皆啟用，並有足夠的離開時間，可安全離開。",
            "body": "請將每個模式，視為獨立的檢查清單，而不要假設一個模式會繼承另一個。",
            "bullet4": "設防時感測器為開啟：一般的設防驗證，可能依目前的原則，阻擋或回報該狀況。",
            "example": "移入新區域的感測器，在該區域尚未有已儲存設定的模式中，可能會變成啟用。請檢查該模式，而不要依賴舊的區域指派。"
          },
          "evaluation": {
            "title": "感測器事件如何被評估",
            "bullet2": "列在該模式排除清單中的感測器，在該模式中會被忽略。",
            "bullet1": "受管的感測器必須已啟用，並符合觸發警報的資格。",
            "bullet5": "重複或較晚的事件，無法繞過標準的警報狀態規則。",
            "bullet3": "感測器所屬的具名區域，或在它沒有區域時的「未分配」，必須在該模式中處於啟用狀態。",
            "bullet4": "會套用區域的時間覆寫；否則，會使用模式的觸發類型和進入延遲。",
            "body": "在開始進入延遲或觸發之前，RUBISE 會依固定的順序，評估受管的感測器事件。",
            "example": "範例：位於啟用的「入口」區域中、已啟用的門感測器，若有 30 秒的自訂區域延遲，即使模式預設為立即，它也會進入 30 秒的「等待中」。"
          },
          "settings": {
            "title": "標籤、延遲與觸發行為",
            "bullet1": "立即觸發的行為，對受影響的區域不使用進入警告。",
            "bullet3": "在自動重設關閉的情況下，「已觸發」會保持啟動，直到經授權的撤防為止。",
            "bullet4": "每個區域的時間，可以使用模式預設值、強制立即行為，或定義自訂的延遲。",
            "bullet2": "進入延遲的行為，會先進入「等待中」，然後只有在警報沒有及時撤防時才會觸發。",
            "warning": "較短的進入延遲，會縮短反應時間。較長的延遲，則在警報完全觸發之前，留下更多時間。",
            "body": "離開延遲控制設防要等待多久。進入延遲控制受保護的事件變成觸發之前的警告期間。只有在啟用自動觸發重設時，觸發逾時才會適用。"
          },
          "types": {
            "title": "居家、離家、夜間、度假與自訂略過",
            "bullet3": "夜間設防，可以針對睡眠區域和夜間的進入行為量身調整。",
            "warning": "模式名稱僅供參考。請檢查每張模式卡片中顯示的啟用區域。",
            "bullet4": "度假設防，可以對無人的房產，使用更嚴格或持續時間更長的保護。",
            "bullet1": "在家設防，通常在人們留在室內時，保護入口和周界的感測器。",
            "bullet5": "自訂略過設防是額外的明確原則，不是自動的暫時例外。",
            "bullet2": "離家設防，通常除了入口和周界的感測器，還包括室內的移動感測器。",
            "body": "RUBISE 支援五種穩定的模式：在家設防、離家設防、夜間設防、度假設防和自訂略過設防。它們的名稱描述了預期的用途，但實際的保護，來自你已儲存的區域和時間設定。"
          }
        },
        "intro": "了解每個設防模式，在警報可以觸發之前，如何選擇區域、延遲和感測器例外。",
        "safetyNote": "模式的變更，會影響未來的設防和觸發決策。請在系統已撤防時測試變更，並在依賴它們之前，驗證每個受保護的入口。"
      },
      "zones": {
        "title": "區域說明",
        "snapshot": {
          "named": "具名的區域",
          "empty": "空的區域",
          "assigned": "已指派的感測器",
          "unassigned": "未指派的感測器"
        },
        "sections": {
          "overview": {
            "title": "區域的作用",
            "bullet2": "在規劃或更換裝置期間，區域可以是空的。",
            "bullet3": "感測器提醒和僅提醒的來源，與一般的區域觸發評估是分開的。",
            "body2": "區域名稱是給人看的；當你重新命名現有的區域時，RUBISE 會保留穩定的內部區域鍵。",
            "bullet1": "請使用符合保護行為的區域，例如入口、周界、室內，或某個樓層或區域。",
            "body": "區域會將受管的警報感測器分組，讓每個模式可以啟用該群組，並套用一種時間原則。一個感測器可以屬於多個具名的區域。"
          },
          "troubleshooting": {
            "title": "疑難排解",
            "bullet1": "感測器遺失：在指派之前，請確認它存在於「感測器」中，且已啟用。",
            "bullet5": "名稱看起來重複：在變更成員資格之前，請在「感測器」中，比較受管的感測器 ID。",
            "bullet3": "已刪除的區域仍影響模式摘要：請開啟並儲存該模式，以移除或取代過時的時間引用。",
            "bullet4": "感測器在被認為沒有保護時觸發：請檢查目的地區域或「未分配」的原則，以及模式的排除。",
            "bullet2": "感測器出現在多個原則中：請檢查它所有的一般區域成員資格，以及目前模式中的啟用區域。",
            "body": "當感測器出現在錯誤的原則中時，請從其受管的感測器 ID 開始，檢查包含它的每個一般區域，然後檢查那些區域中，哪些在該模式中是啟用的。"
          },
          "unassigned": {
            "title": "未指派的感測器",
            "bullet1": "每個模式，都可以獨立地保護或忽略「未分配」。",
            "bullet2": "刪除具名的區域後，其中沒有其他區域的感測器會自動移到「未分配」。",
            "bullet3": "新的感測器會保持在「未分配」，直到你刻意將它們放入具名的區域。",
            "warning": "請不要假設未分配的感測器會被忽略。預設的模式原則，可能會保護「未分配」。",
            "body": "「未分配」是計算出的、不屬於任何具名區域的受管感測器群組。它不是可以重新命名或刪除的已儲存區域。"
          },
          "testing": {
            "title": "安全地測試區域的變更",
            "bullet1": "展開每個區域，並確認其中包含您預期的感測器。",
            "bullet3": "開啟每個已啟用的模式，並確認啟用的區域和每個區域的延遲。",
            "bullet2": "檢查「未分配」清單，看是否有因刪除或不完整的編輯，而被移動的感測器。",
            "bullet4": "設防一個受控的測試模式，並為每個已變更的區域，啟動一個有代表性的感測器。",
            "bullet5": "確認預期的進入延遲或立即觸發，然後使用經授權的憑證撤防。",
            "body": "編輯區域之後，在正常設防之前，請從「區域」和「模式」兩個頁面，驗證產生的原則。"
          },
          "membership": {
            "title": "新增、重新命名、移動與刪除",
            "bullet3": "刪除會移除具名的區域。沒有其他區域的感測器會變成「未分配」。",
            "bullet1": "重新命名會保留現有的內部區域鍵和感測器成員資格。",
            "bullet4": "刪除區域，不會刪除其感測器或其活動歷程記錄。",
            "bullet2": "移動感測器，會改變適用於未來事件的區域原則和每個區域的延遲。",
            "warning": "目前的刪除，不會自動改寫每一個已儲存的模式延遲引用。刪除之後，請檢查並儲存受影響的模式。",
            "body": "新增或編輯區域時，您可以決定它包含哪些感測器。選定的感測器也會繼續留在其所屬的其他具名區域中。"
          },
          "modeImpact": {
            "title": "區域的變更，如何影響模式",
            "bullet3": "重新命名的區域，會保留其原則，因為內部的鍵沒有改變。",
            "bullet2": "在較舊的模式中，沒有明確設定的新建立區域，會被視為啟用。",
            "bullet4": "已刪除的區域會從「區域」介面中消失；其中沒有其他區域的感測器依循「未分配」的原則。",
            "bullet1": "移到另一個區域的感測器，會立即依循目的地區域的模式原則。",
            "example": "範例：如果「入口」有延遲的覆寫，將室內的移動感測器移到「入口」，可以讓它在離家模式中，具有進入延遲。",
            "body": "模式依穩定的區域鍵，儲存啟用區域的選擇和選用的延遲。因此，變更成員資格，可以在不改變模式卡片本身的情況下，改變保護。"
          },
          "behavior": {
            "title": "始終啟動與雙感測器確認",
            "body": "每個區域，在區域對話框的「區域行為」下，有兩種選用的行為。",
            "bullet1": "始終啟動（24 小時）：該區域的感測器，在每種狀態下都會立即觸發警報，包括「已撤防」，以及離開或進入延遲期間。任何模式、例外或開啟感測器的略過，都無法讓它們靜音。",
            "bullet2": "對於必須讓警報器響起的瓦斯、水或防拆感測器，請使用「始終啟動」。沒有它的話，這些感測器在警報已撤防時，只會傳送其感測器提醒。",
            "bullet3": "需要第二個感測器：單一次觸發不會觸發警報。同一區域中不同的感測器，也必須在時間窗口內（10 到 600 秒）觸發。未經確認的觸發，只會被記錄在歷程記錄中。",
            "bullet4": "確認至少需要兩個感測器，且不能與「始終啟動」合併使用。同時也在沒有確認的區域中的感測器，仍會自行觸發。",
            "warning": "「始終啟動」的區域，不分日夜都會響起，包括你在家且已撤防的時候。確認區域中單獨的門接點，絕不會單獨觸發警報。"
          },
          "examples": {
            "title": "實用的配置與邊緣情況",
            "bullet1": "入口：用於一般進入的門，通常有進入延遲。",
            "bullet2": "周界：可能立即觸發的窗戶和外部開口。",
            "bullet3": "室內：移動感測器，通常在離家時啟用，在居家時未啟用。",
            "bullet4": "未分配：臨時的存放區，仍必須在每個模式中檢查。",
            "body": "與其使用許多原則相同的房間，不如偏好少量以行為為重點的區域。",
            "example": "如果某一扇窗，需要與其餘的「周界」不同的行為，只有在差異是刻意的且有維護時，才使用模式的感測器排除，或獨立的區域。"
          }
        },
        "intro": "將受管的感測器，組織成具名的保護群組，並了解區域的變更，如何影響設防模式。",
        "safetyNote": "區域整理警報的決策；它們不會取代感測器的啟用、模式的排除，或每個模式的時間。",
        "modeReviewWarning": "重要：在任何區域成員資格、重新命名或刪除的變更之後，請檢查每個已啟用的模式。新的或未分配的區域原則，預設可能是啟用的，而且已刪除區域的時間引用，可能會保留在已儲存的模式資料中，直到更新該模式為止。"
      },
      "sensorAlerts": {
        "severity": {
          "info": "資訊",
          "warning": "警告",
          "critical": "嚴重",
          "emergency": "緊急"
        },
        "snapshot": {
          "total": "規則",
          "enabled": "已啟用的規則",
          "recent": "最近的提醒",
          "disabled": "已停用的規則",
          "scheduled": "已排程的規則",
          "severity": "預設嚴重程度"
        },
        "related": {
          "rules": "開啟規則",
          "zones": "開啟區域",
          "sensors": "開啟感測器",
          "recent": "開啟最近的提醒",
          "notifications": "開啟通知",
          "messageEditor": "開啟訊息編輯器",
          "history": "開啟通知歷程記錄",
          "settings": "開啟感測器提醒設定"
        },
        "sections": {
          "tutorials": {
            "title": "12. 教學",
            "bullet1": "確認「測試」出現在通知歷程記錄中。",
            "bullet3": "在冷卻時間內重複，並驗證沒有傳送第二則提醒。",
            "bullet4": "請使用簡短的臨時排程時間窗口，驗證窗口內和窗口外的行為。",
            "bullet2": "確認真實的啟動，同時出現在通知歷程記錄和「最近的提醒」中。",
            "example": "對於信箱的接點，請選擇該接點來源、「資訊」嚴重程度、「始終」、一個個人裝置，並關閉清除通知。",
            "body": "從一個低風險的來源和一個已知的裝置開始。儲存一條始終啟動、冷卻時間較短的「資訊」規則，使用「測試」，然後在警報已撤防時，進行一次真實的啟動。"
          },
          "edgeCases": {
            "title": "14. 邊緣情況",
            "bullet1": "已停用或無法使用的來源，不會產生提醒，也不會改變警報狀態。",
            "bullet2": "區域成員資格的變更，會在執行時生效；空的或已刪除的區域，無法觸發。",
            "bullet3": "已刪除的目標或空的群組，可能沒有留下已啟用的目的地，因此不會宣稱已傳送。",
            "warning": "已設防的警報，可能會依其一般的模式原則，獨立處理同一個來源。",
            "bullet4": "通知失敗，絕不會改變警報狀態，而其他已解析的裝置，仍會依序被嘗試。",
            "bullet5": "規則、設定、「最近的提醒」和冷卻時間戳記，會保存在感測器提醒的儲存中；保留的清理仍然適用。",
            "body": "受管的事件，會被當作活動評估；明確的未啟動事件和未啟動狀態，會被忽略。Home Assistant 二元感測器，只有在從未啟動的值，真實轉換為已設定的啟動值時才會觸發，而不是在啟動期間持續觸發。"
          },
          "events": {
            "title": "11. Home Assistant 事件",
            "warning": "請避免重複改變同一個來源的自動化迴圈。請加入條件和合適的冷卻時間。",
            "bullet2": "它是為進階的 Home Assistant 自動化而設計的。若要從 RUBISE 本身執行動作，請將規則連結到警報反應；感測器提醒不會執行任何其他動作。",
            "bullet1": "該事件包含已清理的規則、來源、感測器、區域、嚴重程度、排程和目標的中繼資料（若有的話）。",
            "body": "當全域事件發布，與規則的事件選項都已啟用時，RUBISE 會在記錄符合資格的提醒之後，觸發 rubise_home_alarm_sensor_alert。"
          },
          "uses": {
            "title": "13. 常見用途",
            "bullet4": "大門：接點、始終、30 秒冷卻時間。",
            "bullet3": "藥櫃：接點、始終、照護者的裝置、警告。",
            "bullet1": "後方棚屋：移動、始終、擁有者的裝置、警告、5 分鐘冷卻時間。",
            "bullet2": "獨立車庫：區域、22:00-07:00、保全群組、警告、2 分鐘冷卻時間。",
            "bullet5": "冷凍櫃的門：僅在達到所需的開啟時間之後才會啟動的範本二元感測器。",
            "body": "請選擇符合重複活動成本的嚴重程度和冷卻時間，而不是符合房間名稱的重要性。"
          },
          "recent": {
            "title": "9. 最近的提醒",
            "bullet1": "它不是警報歷程記錄、通知歷程記錄，也不是永久的稽核儲存。",
            "bullet2": "保留天數和最大項目數，在「設定」中控制，並會自動清理。",
            "bullet3": "清除「最近的提醒」，只會移除這個動態，而不會移除規則、感測器、冷卻時間戳記、警報歷程記錄或通知歷程記錄。",
            "body": "「最近的提醒」是通過來源比對、排程、冷卻時間和目標解析的真實感測器提醒觸發的簡短執行階段動態。它可能顯示規則、來源、區域、嚴重程度、目的地摘要和時間。"
          },
          "testing": {
            "title": "15. 安全測試",
            "bullet1": "請使用一個測試裝置，以及「資訊」或「警告」的嚴重程度。",
            "bullet4": "請在跨夜排程的開始、午夜和結束附近，進行測試。",
            "bullet3": "在冷卻時間內和超過冷卻時間之後重複，以驗證抑制的界線。",
            "bullet2": "在已撤防時，啟動來源，並確認主要警報仍為「已撤防」。",
            "bullet5": "只有在檢查警報器、升級、反應和可靠的撤防方式之後，才測試設防時的互動。",
            "warning": "在測試「嚴重」、「緊急」或設防中警報的行為之前，請警告可能收到安全通知的人。",
            "body": "請先測試路由，然後測試真實啟動、冷卻時間、排程，最後在受控的環境中，測試與警報的互動。"
          },
          "creating": {
            "title": "4. 建立規則",
            "bullet2": "選擇「資訊」、「警告」、「嚴重」或「緊急」的嚴重程度。",
            "bullet1": "選擇一個或多個已啟用的通知裝置或群組。",
            "bullet3": "選擇「始終」、「已排程」或「已停用」，並設定冷卻時間。",
            "bullet4": "選用的控制項，包括 Home Assistant 事件，以及來源類型支援時的僅提醒位置。",
            "bullet5": "儲存，然後使用「測試」，在不模擬感測器狀態變化的情況下，驗證路由和訊息的轉譯。",
            "example": "像「後方棚屋活動」這樣清楚的名稱，比裝置型號或內部的實體 ID，更容易診斷。",
            "body": "開啟「規則」，選擇「新增提醒規則」，為它取一個依用途命名的名稱，然後選擇「受管感測器」、「Home Assistant 二元感測器」或「區域」，並選擇確切的來源。"
          },
          "troubleshooting": {
            "title": "16. 疑難排解",
            "bullet4": "時間錯誤：請驗證 Home Assistant 的時區、其 12／24 小時的偏好，以及跨夜的開始日。",
            "bullet5": "區域規則停止了：請確認該區域仍然存在，並包含已啟用的感測器。",
            "bullet2": "沒有「最近」項目：事件在比對、排程、冷卻時間或目標解析時失敗了。",
            "bullet6": "HA 事件遺失：請同時啟用全域的感測器提醒事件，與規則的事件選項。",
            "bullet1": "有「最近」項目，但手機沒有通知：請檢查通知歷程記錄和裝置的送達行為。",
            "bullet3": "提醒太多：請延長冷卻時間、縮小排程，或使用能感知持續時間的範本二元感測器。",
            "body": "如果「測試」可行，但真實活動不行，請依序檢查全域啟用、規則、來源的狀態轉換、排程、冷卻時間、來源啟用、目前的區域成員資格，以及目標的可用狀態。"
          },
          "alertOnly": {
            "title": "8. 僅提醒的感測器",
            "bullet3": "移動感測器，會改變其一般的模式和區域行為。",
            "bullet1": "僅提醒是感測器的組織選擇，不是通知的開關。",
            "warning": "在確認移到僅提醒之前，請檢查「模式」和區域成員資格。",
            "bullet2": "它不適用於 Home Assistant 二元感測器的規則，也不直接適用於區域規則。",
            "body": "支援的受管感測器規則，可以將感測器移到專用的僅提醒區域。感測器仍為感測器提醒保持啟用，但不會透過該區域的指派，觸發主要警報。"
          },
          "targets": {
            "title": "5. 目標與嚴重程度",
            "bullet1": "「資訊」適用於例行的活動。",
            "bullet2": "「警告」適用於需要注意的活動。",
            "bullet3": "「嚴重」和「緊急」可以選擇更強的裝置行為，應刻意使用。",
            "bullet4": "通知歷程記錄記錄實際的每個裝置的送達嘗試；「最近的提醒」只是感測器提醒的觸發動態。",
            "warning": "以「嚴重」或「緊急」的嚴重程度處理例行的移動，可能會產生該裝置所設定的聲音或音量覆寫行為。",
            "body": "規則會將其選定的群組和裝置，解析為目前已啟用的通知裝置。群組使用其目前的成員。如果沒有解析出已啟用的目的地，RUBISE 就不會傳送，也不會建立成功的「最近的提醒」觸發。"
          },
          "overview": {
            "title": "1. 感測器提醒的作用",
            "bullet1": "它們不會設防或撤防。",
            "bullet2": "它們不會進入進入延遲或「已觸發」。",
            "bullet3": "它們不會啟動警報器、警報反應或配方。",
            "bullet4": "通知裝置的送達設定，以及訊息編輯器的行為，仍然適用。",
            "body2": "在嘗試真實傳送之後，RUBISE 會儲存一筆已清理的「最近的提醒」項目，並可能觸發選用的 Home Assistant 事件。",
            "example": "請將感測器提醒，用於棚屋、大門、信箱、櫃子、冷凍櫃的門、工作室、儲藏室，或其他值得知道、但不應被視為入侵的活動。",
            "body": "當選定的二元活動來源變為啟動時，即使 RUBISE Home Alarm 已撤防，感測器提醒也會通知你。相符的規則，在傳送之前，會檢查其排程、每個來源的冷卻時間，以及已啟用的通知目標。"
          },
          "sources": {
            "title": "3. 來源與規則類型",
            "bullet2": "區域規則會儲存區域 ID，並在執行時解析目前的成員資格。",
            "bullet3": "將感測器移入或移出選定的區域，會改變其區域規則所監看的內容。",
            "bullet4": "空的、已刪除的或無效的區域，無法產生提醒，需要檢查設定。",
            "bullet1": "數值實體不會被直接監看；請先建立 Home Assistant 的臨界值或範本二元感測器。",
            "example": "冷凍櫃溫度高於限制：數值感測器 -> Home Assistant 臨界值二元感測器 -> 感測器提醒規則。",
            "body": "受管感測器的規則，會監看 RUBISE 受管的來源，包括支援的 RF Bridge、MQTT、ESPHome、Home Assistant 和自訂感測器。Home Assistant 二元感測器的規則，會監看選定的 binary_sensor 實體。區域規則，會監看選定 RUBISE 區域的目前成員。"
          },
          "settings": {
            "title": "10. 感測器提醒設定",
            "bullet2": "預設值會填入新的或不完整的規則值；它們不會改變主要的警報模式。",
            "bullet3": "這些設定不會改變進入延遲、觸發提醒、警報器或警報通知規則。",
            "bullet1": "在有儲存的地方，規則專屬的目標、嚴重程度、冷卻時間、排程和事件設定，優先於預設值。",
            "body": "「設定」包含感測器提醒的預設值和執行階段動態的限制：預設群組、嚴重程度、冷卻時間、自動 Home Assistant 時間、Home Assistant 事件原則，以及「最近的提醒」的保留和最大項目數。"
          },
          "schedules": {
            "title": "6. 排程與時間窗口",
            "example": "獨立車庫：平日 22:00-06:00，週末 23:00-08:00。",
            "bullet1": "多個時間窗口，可以涵蓋不同的平日和週末時段。",
            "bullet3": "日光節約時間的變更，依循 Home Assistant 提供的時區資料。",
            "bullet2": "會自動使用 Home Assistant 目前的時區；無效的平台時區，在執行時會安全地退回 UTC。",
            "body2": "像星期一 22:00 到 06:00 這樣的跨夜時間窗口，從星期一晚上開始，並持續到星期二早上。所選的日子是開始的日子。",
            "body": "「始終」允許任何時間的活動。「已排程」只允許在其中一個已儲存的時間窗口內的活動。「已停用」會保留規則，但絕不讓它觸發。"
          },
          "limits": {
            "title": "17. 限制與 Home Assistant 自動化",
            "bullet2": "對於任意的服務、腳本、重試、分支或裝置控制，請使用 Home Assistant 的自動化。",
            "bullet3": "對於入侵狀態、進入延遲、警報器、反應、提醒和升級，請使用主要警報。",
            "bullet1": "對於數值、持續時間或複合條件，請使用 Home Assistant 的臨界值或範本二元感測器。",
            "bullet4": "請將感測器提醒，用於簡潔的活動察覺，並具有可預測的排程、冷卻時間、目標和嚴重程度。",
            "body": "感測器提醒刻意監看二元活動，並提供僅通知的路由。它們不是通用的自動化引擎。"
          },
          "cooldown": {
            "title": "7. 冷卻時間與重複的活動",
            "bullet4": "清除「最近的提醒」，不會重設規則的冷卻時間戳記。",
            "bullet1": "冷卻時間內的活動會被捨棄，而不是排入佇列，稍後再送達。",
            "bullet2": "當經過的時間等於或大於冷卻時間時，啟動才符合資格。",
            "bullet3": "冷卻時間的時間戳記，在目的地解析並完成通知嘗試之後更新。",
            "example": "冷卻時間為 60 秒時，在 12:00:00 的提醒之後，12:00:20 的活動會被抑制；12:01:00 的活動，則可能符合資格。",
            "body": "冷卻時間是依每條規則和每個觸發來源檢查的。在區域規則中，一個感測器的冷卻時間，不會自動抑制同一區域中的另一個感測器。"
          },
          "comparison": {
            "title": "2. 感測器提醒與主要警報的比較",
            "bullet1": "同一個實體感測器，可以同時參與兩個系統。",
            "bullet2": "當該感測器在設防模式中符合資格時，感測器提醒絕不會抑制一般的警報觸發。",
            "bullet3": "將感測器加入每個模式，會讓它成為入侵偵測；新增提醒規則，則只會回報符合資格的活動。",
            "warning": "測試同時屬於啟用警報區域的感測器時，預期會有兩種結果，並為警報器、升級和警報通知做好準備。",
            "body": "主要警報會依目前的設防模式，保護啟用的區域，並可以進入進入延遲或「已觸發」。感測器提醒則是獨立的、僅通知的規則，具有自己的來源、排程、目標、嚴重程度和冷卻時間。"
          }
        },
        "title": "感測器提醒說明",
        "openAria": "開啟感測器提醒說明",
        "intro": "了解僅通知的感測器和區域監控如何運作，而不改變主要的警報狀態。",
        "safetyNote": "感測器提醒可以在警報已撤防時發出通知，但它們絕不會設防、撤防、啟動進入延遲、觸發警報器或執行警報反應。"
      },
      "sosDuress": {
        "title": "SOS／脅迫說明",
        "intro": "了解緊急設定檔、PIN、事件、通知、智慧警報卡片的控制項、硬體來源和安全測試。",
        "openAria": "開啟 SOS 與脅迫說明",
        "safetyNote": "SOS 和脅迫可以聯絡受信任的人、建立持續性的緊急事件，或觸發一般的警報。在任何人依賴它之前，請檢查每個行為和送達目標。",
        "snapshot": {
          "enabled": "緊急工作流程",
          "incident": "目前的事件",
          "targets": "直接路由",
          "sources": "已啟用的來源",
          "repeat": "重複原則",
          "escalation": "升級"
        },
        "related": {
          "devices": "開啟通知裝置",
          "messageEditor": "開啟訊息編輯器",
          "history": "開啟通知歷程記錄",
          "alarmCard": "開啟警報卡片設定",
          "esphome": "開啟 ESPHome 管理器",
          "users": "開啟使用者與憑證",
          "system": "開啟系統設定",
          "alarmHistory": "開啟警報歷程記錄"
        },
        "sections": {
          "overview": {
            "title": "1. 什麼是 SOS／脅迫",
            "body": "SOS／脅迫是 RUBISE 僅限緊急使用的工作流程。它會建立獨立的、持續性的事件，並具有緊急設定檔、行為、來源、通知路由和事件的生命週期。",
            "body2": "它可以獨立於一般的警報，也可以刻意進入一般的「已觸發」路徑。所選的行為，決定會發生哪種效果。",
            "bullet1": "脅迫適用於被迫撤防、需要隱密的情況。",
            "bullet2": "SOS 適用於明確的恐慌或需要立即求助的情況。",
            "bullet3": "即使一般的警報看起來平靜，或之後改變了狀態，啟動中的事件仍可被單獨檢視。",
            "example": "專用的緊急按鈕，可以建立可見的 SOS 事件，而脅迫 PIN，則可以在看似一般的撤防期間，建立隱密的事件。"
          },
          "separation": {
            "title": "2. 為什麼它與警報分開",
            "body": "一般的警報狀態，回答的是房產是「已撤防」、「正在設防」、「等待中」、「已設防」還是「已觸發」。緊急事件回答的是，是否有人回報了 SOS 或脅迫，以及應變人員是否已確認或解除。",
            "bullet1": "「僅事件」可以通知並稽核，而不改變警報狀態。",
            "bullet2": "「靜默脅迫」可以在事件保持啟動期間，套用其隱密的效果。",
            "bullet3": "「觸發警報」會刻意同時建立緊急事件和一般的警報觸發。",
            "warning": "請不要把平靜的或「已撤防」的警報介面，當作不存在脅迫事件的證明。"
          },
          "comparison": {
            "title": "3. 脅迫與 SOS 的比較",
            "body": "設定檔表達了啟動的含義。脅迫優先考慮隱密；SOS 優先考慮可見的緊急應變。任一設定檔，都可以搭配相容的行為，但搭配應符合真實的使用情境。",
            "bullet1": "脅迫設定檔：被迫的互動、隱密的回報、受信任的收件人、預設為隱蔽的介面。",
            "bullet2": "SOS 設定檔：明確的恐慌、可見的事件、緊急通知、選用的警報觸發。",
            "bullet3": "請為兩種設定檔，使用不同的 PIN 和標示清楚的硬體來源。",
            "warning": "請不要將隱密的脅迫工作流程，設定為廣播可能讓人陷入更大風險的可見指示。"
          },
          "behaviors": {
            "title": "4. 行為模式",
            "body": "每次啟動，都使用四種由後端擁有的行為模式之一。",
            "bullet1": "靜默脅迫：建立隱密的事件，傳送受信任的通知，並套用已設定的、看似平靜的效果。",
            "bullet2": "大聲緊急求助：建立可見的緊急事件，並可搭配警報器或緊急動作。",
            "bullet3": "僅事件：建立事件並發出通知，而不改變一般的警報狀態。",
            "bullet4": "觸發警報：建立事件，並進入一般的警報觸發管道，包括其反應和警報通知。",
            "warning": "「觸發警報」可以同時產生 SOS／脅迫通知，和一般的「警報已觸發」通知。請測試兩條路由。"
          },
          "pins": {
            "title": "5. PIN、預設值與鎖定",
            "body": "脅迫的啟動、SOS 的啟動和事件控制，使用獨立的 PIN 設定。本指南絕不會顯示原始的 PIN 值，設定 API 不會傳回它們，通知和事件中也不會包含它們。",
            "bullet1": "出廠的脅迫 PIN 是 000000。請在真正使用之前更改它；在預設設定中，脅迫 PIN 的支援一開始是啟用的。",
            "bullet2": "出廠的 SOS PIN 是 111111。SOS PIN 的支援一開始是停用的。",
            "bullet3": "出廠的事件控制 PIN 是 222222。事件控制一開始是停用的，且無法啟動 SOS。",
            "bullet4": "預設的緊急 PIN 在保留時，需要明確的測試確認。",
            "bullet5": "依原則，緊急啟動可以在一般的 PIN 鎖定期間被允許。事件控制的鎖定存取，是獨立的設定，預設為關閉。",
            "bullet6": "設定的變更，以及受管理員保護的清除，仍依循設定鎖定和後端的授權。",
            "warning": "絕不要重複使用一般的使用者 PIN、脅迫 PIN、SOS PIN 或事件控制 PIN。"
          },
          "lifecycle": {
            "title": "6. 事件生命週期",
            "body": "事件會經過「啟動中」、「已確認」和「已解除」的狀態。這些狀態與一般的警報狀態無關。",
            "bullet1": "啟動中：緊急狀況尚未解決，重複或升級可能會持續。",
            "bullet2": "已確認：經授權的人記錄了已看到該事件；事件並未解決。",
            "bullet3": "已解除：事件已解決，重複的通知會停止，並安全地記錄解決者。",
            "bullet4": "事件啟動期間的重複啟動，會更新啟動中的事件，而不是建立不相關的一般警報狀態。",
            "bullet5": "最近的事件清單是檢視介面；稽核和警報歷程記錄，仍是持久的證據介面。",
            "warning": "「已確認」不代表安全，也不會自動代表「已解除」。"
          },
          "notifications": {
            "title": "7. 通知、重複與升級",
            "body": "SOS／脅迫使用一般的通知引擎，包括每個裝置的語言、嚴重程度的行為、送達行為、直接裝置、群組、訊息編輯器的範本，以及通知歷程記錄。",
            "bullet1": "重複可以停用、持續到確認為止，或持續到解除為止。",
            "bullet2": "預設的重複間隔是五分鐘；執行階段的驗證，會強制最少 30 秒。",
            "bullet3": "啟用該原則時，確認會停止提醒。解除，一律會停止啟動中事件的重複。",
            "bullet4": "升級是選用的，預設為停用。只有在事件於設定的延遲之後仍未解決時，它才會執行。",
            "bullet5": "只有在升級原則明確指定時，確認才會停止升級；解除則會停止它。",
            "bullet6": "通知歷程記錄，將每個裝置的嘗試記錄為「已接受」、「失敗」、「已略過」、「待處理」或「已中斷」，而不宣稱有人收到。",
            "warning": "請只選擇受信任的收件人。緊急訊息，可能洩漏發生過事件或隱密的脅迫事件。"
          },
          "incidentControl": {
            "title": "8. 確認與解除",
            "body": "面板和智慧警報卡片的控制項，使用後端的授權旗標。依原則而定，某個操作可能可以直接使用、需要事件控制 PIN，或需要管理員 PIN。",
            "bullet1": "「確認」記錄有人看到了該事件，並在設定時可以停止提醒。",
            "bullet2": "「解除」會解決事件，停止重複的通知，並記錄是誰解決的。",
            "bullet3": "「解除需要管理員」預設為啟用。",
            "bullet4": "選用的事件控制 PIN，可以設定用於確認、解除，或先確認再解除。",
            "bullet5": "事件控制 PIN 的輸入，只有在 SOS／脅迫事件啟動期間才有效，而且本身不會觸發 SOS。",
            "warning": "請不要只為了讓通知安靜，而解除事件。請先確認緊急狀況已解決。"
          },
          "sources": {
            "title": "9. 緊急來源",
            "body": "專用的來源記錄，可以將受管的感測器或硬體訊號，辨識為脅迫或 SOS，並選擇其行為。來源可以由支援的 RF Bridge、MQTT、Home Assistant、ESPHome 或受管感測器的路徑提供。",
            "bullet1": "「僅緊急」會讓該來源，不參與一般的警報。",
            "bullet2": "「同時作為警報感測器」，讓來源除了緊急啟動之外，仍可繼續符合一般模式評估的資格。",
            "bullet3": "已停用、遺失、未知或無效的來源，不會取得緊急的權限。",
            "bullet4": "保留的 MQTT 掃描或未知的憑證，會被其自己的安全路徑拒絕，不會變成緊急 PIN 的嘗試。",
            "warning": "對於專用的緊急或隱密輸入，請使用「僅緊急」，除非刻意需要一般的入侵行為。"
          },
          "smartCard": {
            "title": "10. 智慧警報卡片設定",
            "body": "警報卡片的設定，控制事件的可見性、選用的動作、可見的 SOS 長按按鈕，以及隱藏的手勢。這些是呈現和輸入的控制項；後端仍會驗證每個要求。",
            "bullet1": "可見的 SOS 事件預設為開啟；隱蔽的脅迫事件預設為隱藏。",
            "bullet2": "「確認」和「解除」的控制項預設為開啟，但只有在事件和後端原則允許時才會出現。",
            "bullet3": "可見的 SOS 按鈕預設為關閉。啟用時，它使用需確認的長按，預設為三秒。",
            "bullet4": "隱藏的緊急動作預設為關閉，可以使用左上、右上、左下或右下角的長按、長按「撤防」，或長按選定的 PIN 按鈕。",
            "bullet5": "隱藏的長按預設為三秒，並可以要求確認步驟。",
            "bullet6": "受 PIN 保護的可操作控制項，之後使用時，仍受目前的事件狀態和授權所約束。",
            "warning": "隱藏的手勢，不是靠隱匿來取得安全。請在每個手機和平板的版面配置上，測試意外啟動的風險。"
          },
          "hardware": {
            "title": "11. ESPHome 與硬體面板",
            "body": "受管的 ESPHome 面板，和其他已設定的整合，可以透過 RUBISE 一般的緊急管道，提交 SOS／脅迫的意圖。面板提供意圖；RUBISE 擁有身分、授權、行為、事件建立和通知路由。",
            "bullet1": "請不要將真實的 PIN、標籤或憑證機密，放在產生的 YAML、MQTT 主題、記錄或按鈕標籤中。",
            "bullet2": "對於 SOS、脅迫、確認和解除的操作，請使用不同的控制項，和刻意的長按行為。",
            "bullet3": "在依賴硬體之前，請確認離線、重新連線、重複按壓和服務無法使用時的行為。",
            "bullet4": "硬體的成功指示，必須反映後端的結果，而不只是本機的按鈕按壓。",
            "example": "牆上的緊急按鈕，會提交 SOS 的意圖。RUBISE 建立事件，並透過受管的面板路徑，傳回接受或拒絕的結果。"
          },
          "events": {
            "title": "12. Home Assistant 事件",
            "body": "進階的自動化，可以監聽已清理的生命週期事件，而不會收到 PIN 或憑證機密。",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "自動化不得假設事件已經過人工檢查。請加入明確的條件，避免迴圈，並保留「已確認」與「已解除」的區別。"
          },
          "uses": {
            "title": "13. 建議的用途",
            "body": "請只在持續性的事件和刻意的回應路徑有價值的情況下，使用緊急設定檔。",
            "bullet1": "以唯一的脅迫 PIN 和受信任的私人收件人，回報隱密的被迫撤防。",
            "bullet2": "建立可見 SOS 事件的刻意緊急按鈕。",
            "bullet3": "當一般的警報觸發不適當時，使用「僅事件」的醫療或協助按鈕。",
            "bullet4": "透過「觸發警報」，刻意觸發警報器和一般警報的緊急輸入。",
            "bullet5": "為經授權的應變人員，提供明確的確認和解除控制項的受管牆面面板。"
          },
          "unsafeUses": {
            "title": "14. 應避免的不安全用法",
            "body": "不應將緊急行為，附加到例行的、嘈雜的或含糊的控制項上。",
            "bullet1": "除了受控的測試之外，請不要使用容易猜到的預設 PIN。",
            "bullet2": "請不要將隱密的脅迫通知，傳送到不受信任的、共用的，或顯眼展示的裝置。",
            "bullet3": "如果沒有強力的篩選和明確的理由，請不要將一般的移動感測器，用作緊急輸入。",
            "bullet4": "請不要讓單一次意外的點選，就建立緊急狀況；請使用刻意的長按，或受保護的硬體。",
            "bullet5": "請不要假設確認就解決了危險，或通知被接受就證明有人看到。",
            "bullet6": "在沒有經過驗證的安全流程之前，請不要建立自動解除事件的 Home Assistant 自動化。"
          },
          "setup": {
            "title": "15. 完整的設定教學",
            "body": "請從通知送達往內建立緊急工作流程，然後在所有受影響的人，都知道這是測試時，測試每一層。",
            "bullet1": "新增並測試受信任的通知裝置、群組、語言和送達行為。",
            "bullet2": "啟用 SOS／脅迫，並為脅迫和 SOS，分別選擇預設的行為。",
            "bullet3": "更改你打算使用的每個緊急 PIN；讓未使用的 PIN 類型保持停用。",
            "bullet4": "選擇重複和升級的停止原則，並驗證其目標。",
            "bullet5": "刻意地設定事件控制和管理員解除的原則。",
            "bullet6": "新增專用的緊急來源，並決定是「僅緊急」，還是「同時作為警報感測器」。",
            "bullet7": "如有需要，請設定智慧警報卡片的可見性、控制項、長按和隱藏的手勢。",
            "bullet8": "設定並驗證 ESPHome 或硬體的意圖，而不嵌入機密。",
            "bullet9": "傳送送達測試，然後建立、確認並解除一個標記好的測試事件。",
            "bullet10": "在宣告工作流程就緒之前，請檢查通知歷程記錄、警報歷程記錄和設定稽核記錄。",
            "warning": "測試之前，請告知每位收件人。「大聲緊急求助」和「觸發警報」，可以啟動真實的家庭反應。"
          },
          "testing": {
            "title": "16. 安全測試教學",
            "body": "在測試可見的緊急求助或一般的警報觸發之前，請先從通知和「僅事件」開始。",
            "bullet1": "確認警報已撤防，且有可靠的管理員憑證可用。",
            "bullet2": "使用面板的送達測試，並在通知歷程記錄中，驗證每個預期的裝置。",
            "bullet3": "建立一個「僅事件」的測試，驗證為「啟動中」，確認它，驗證為「已確認」，然後解除它。",
            "bullet4": "以簡短而安全的間隔，測試重複到確認為止和重複到解除為止，然後恢復預期的間隔。",
            "bullet5": "一次測試一個硬體或卡片的來源，並驗證其設定檔、行為、來源標籤和事件的可見性。",
            "bullet6": "只有這樣之後，才在控制好警報器和反應的情況下，測試「靜默脅迫」、「大聲緊急求助」或「觸發警報」。",
            "warning": "絕不要進行未事先通知的脅迫或緊急求助測試。緊急收件人，可能會把事件當成真的來回應。"
          },
          "edgeCases": {
            "title": "17. 邊緣情況",
            "body": "當設定、身分、狀態或送達不完整時，緊急處理仍保持保守。",
            "bullet1": "確認可以停止提醒，但事件仍未解決。",
            "bullet2": "除非啟用其「確認時停止」的選項，否則升級在確認之後可以繼續。",
            "bullet3": "通知服務的失敗，不會抹除或解除事件。",
            "bullet4": "「觸發警報」可以同時產生緊急和一般「警報已觸發」的通知串流。",
            "bullet5": "除非明確啟用，否則隱蔽的脅迫事件會被卡片隱藏，但在後端仍保持啟動。",
            "bullet6": "已停用的事件控制 PIN，無法從一般的鍵盤確認或解除。",
            "bullet7": "除非另外啟用，否則在一般鎖定期間的事件控制存取，會被拒絕。",
            "bullet8": "清除最近的介面項目，不會刪除稽核或警報歷程記錄的證據。",
            "bullet9": "重複或再次的啟動，會更新啟動中的緊急情境，而不是授權不相關的動作。",
            "bullet10": "設定鎖定保護設定的變更，但不取代執行階段的緊急授權。"
          },
          "troubleshooting": {
            "title": "18. 疑難排解",
            "body": "請依序追蹤工作流程：全域啟用、來源或 PIN、所選的行為、啟動中的事件、目標解析、每個裝置的送達，以及事件控制的授權。",
            "bullet1": "沒有事件：請確認 SOS／脅迫、PIN 或來源，及其設定檔已啟用。",
            "bullet2": "有事件但沒有手機訊息：請檢查已設定的目標、通知裝置和通知歷程記錄。",
            "bullet3": "卡片上看不到脅迫：隱蔽的事件預設為隱藏；請安全地檢查卡片的顯示設定。",
            "bullet4": "遺失確認或解除：請檢查卡片的可見性，以及後端的 can_acknowledge 和 can_clear 原則。",
            "bullet5": "要求管理員 PIN：解除預設受管理員保護。",
            "bullet6": "確認之後仍持續重複：重複可能設定為持續到解除為止，或「確認時停止」可能為關閉。",
            "bullet7": "升級事件遺失：請驗證升級已啟用、延遲已經過、事件仍未解決，且事件發送已啟用。",
            "bullet8": "硬體的按壓被拒絕：請檢查受管面板的結果和後端記錄；請不要只相信本機的 LED。"
          },
          "security": {
            "title": "19. 安全與隱私的界線",
            "body": "RUBISE 將緊急授權和事件狀態，保留在後端。本指南及其即時摘要為唯讀，絕不會顯示已設定的 PIN、原始標籤、憑證別名、動作權杖或通知憑證。",
            "bullet1": "PIN 透過受保護的後端路徑驗證，不會傳回面板。",
            "bullet2": "通知和事件包含已清理的情境，而不是原始憑證。",
            "bullet3": "事件和稽核記錄，在可行的情況下，會辨識安全的行為者和來源，而不暴露機密。",
            "bullet4": "只有經授權的設定使用者，才應能存取緊急設定、即時的事件詳細資料和送達目標。",
            "bullet5": "在將備份、診斷、MQTT、ESPHome 和自動化的輸出，分享給家庭以外的人之前，請先檢查它們。",
            "warning": "SOS／脅迫是本機的安全輔助工具，不是受監控的緊急服務。請確認在你所在的地點，如何聯絡真正的救援。"
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "開啟模式",
          "sensors": "開啟感測器",
          "alarmHistory": "開啟警報歷程記錄",
          "alarmScheduler": "開啟警報排程器",
          "alarmReactions": "開啟警報反應",
          "actionSchedules": "開啟動作排程",
          "smartArm": "開啟智慧設防觸發",
          "vacationSchedules": "開啟度假排程",
          "notificationHistory": "開啟通知歷程記錄",
          "phoneDeparture": "開啟手機離開設定",
          "tags": "開啟標籤"
        },
        "title": "配方說明",
        "snapshot": {
          "current": "目前的檢視",
          "reactions": "已啟用的反應",
          "alarmSchedules": "已啟用的警報排程",
          "smartArm": "已啟用的智慧設防規則",
          "actionSchedules": "已啟用的動作排程",
          "vacationSchedules": "已啟用的度假排程"
        },
        "sections": {
          "edgeCases": {
            "title": "15. 邊緣情況",
            "bullet3": "重新啟動不會補執行錯過的時間回呼。",
            "bullet1": "已刪除或無法使用的實體，會阻擋其動作或使其失敗，而不是被猜測。",
            "bullet2": "除非模式的限制或時間加以避免，否則重疊的排程可能都會執行。",
            "bullet5": "在可能的地方，重複的回呼會受到保護，但獨立的配方仍然保持獨立。",
            "body": "當設定或 Home Assistant 的狀態意外改變時，執行階段的檢查會刻意保持保守。",
            "bullet4": "除非目前的警報狀態是「已撤防」，否則全域的設防防護，會拒絕每個設防要求。"
          },
          "overview": {
            "title": "1. 配方的作用",
            "bullet3": "警報反應，會在選定的警報生命週期狀態發生時，執行動作。",
            "bullet1": "警報排程器會在設定的時間，要求設防或選用的撤防動作。",
            "bullet4": "動作排程和度假排程，會執行已註冊的 Home Assistant 動作，或安全的相容性事件。",
            "bullet2": "智慧設防觸發，會在感測器或在家狀態的規則，通過其保護措施之後，要求設防。",
            "body": "配方提供常見的、以警報為重點的編排，而不需要為每個例行事務，建立獨立的 Home Assistant 自動化。"
          },
          "alarmScheduler": {
            "title": "5. 警報排程器",
            "warning": "測試警報排程器的項目，可能會設防或撤防真實的警報。",
            "bullet2": "排程的撤防，刻意採取選擇加入，因為它會降低安全性。",
            "bullet3": "一般的模式可用狀態、感測器檢查、授權和目前狀態的防護，仍然適用。",
            "bullet1": "名稱、啟用狀態、動作、時間、星期、PIN 原則、冷卻時間和選用的成功動作，定義了每個項目。",
            "body": "警報排程器會透過一般的警報管道，傳送居家、離家、夜間、度假、自訂略過設防，或明確允許的撤防要求。"
          },
          "alarmReactions": {
            "title": "8. 警報反應",
            "bullet2": "動作會透過共用的動作執行器，依序執行。",
            "bullet1": "標籤說明這個例行事務；選定的狀態標籤，則定義它何時執行。",
            "warning": "當反應的動作，可能產生另一個選定的生命週期事件時，請防止迴圈。",
            "bullet3": "除非其設定的動作，明確呼叫警報服務，否則反應不會直接改變警報狀態。",
            "body": "當警報進入選定的生命週期狀態之一時，警報反應會執行其動作清單，包括已設防、已撤防、已觸發、等待中，或已設定的 SOS 狀態。"
          },
          "actionSchedules": {
            "title": "9. 動作排程",
            "bullet2": "跨夜的結束動作，會在隔天執行。",
            "warning": "「測試」會對真實的 Home Assistant 目標，執行已設定的動作。",
            "bullet3": "只有已設定的結束動作會執行；RUBISE 不會推斷如何反轉每一次服務呼叫。",
            "bullet1": "名稱、啟用狀態、星期、開始和結束時間，以及選用的警報模式限制，控制是否符合資格。",
            "body": "動作排程會在固定的時間，執行開始的動作清單，並可以在時間範圍結束時，執行結束的動作。"
          },
          "troubleshooting": {
            "title": "17. 疑難排解",
            "bullet5": "重複的動作：請尋找重疊的配方和 Home Assistant 自動化。",
            "bullet1": "沒有下次執行：請檢查啟用狀態、星期、時間和排程器的狀態。",
            "bullet4": "本地時間錯誤：請檢查 Home Assistant 的時區，以及面板的時鐘顯示設定。",
            "bullet3": "動作失敗：請確認目標仍然存在，且服務或事件的資料有效。",
            "bullet2": "設防被阻擋：請檢查目前的警報狀態、模式的可用狀態、PIN 原則、感測器和條件。",
            "body": "當配方沒有執行時，請依序追蹤其已儲存的啟用狀態、排程或觸發、執行階段的保護、目標解析，以及上次的結果。"
          },
          "scheduleConcepts": {
            "title": "4. 排程的概念",
            "bullet3": "模式的限制，在執行時檢查。",
            "bullet1": "「已啟用」和星期的設定，必須同時允許執行。",
            "warning": "在依賴無人看管的排程之前，請檢查 Home Assistant 的時區。",
            "bullet4": "重新啟動或中斷期間錯過的執行，不會自動補執行。",
            "bullet2": "跨夜的範圍，從選定的日子開始，並在隔天早上結束。",
            "body": "排程使用 Home Assistant 的本地時間。即使面板顯示 12 小時制的時鐘，儲存的時間仍保持 24 小時制。"
          },
          "smartArm": {
            "title": "6. 智慧設防觸發",
            "bullet2": "智慧設防僅限設防，絕不會撤防。",
            "bullet1": "範本只是起點；請檢查每個產生的欄位。",
            "bullet3": "當規則不再符合資格時，等待中的延遲會被取消。",
            "warning": "請使用穩定的、刻意選擇的來源，而不是經常抖動或意外啟動的感測器。",
            "bullet4": "測試評估器是模擬執行，並回報規則是否會要求設防。",
            "body": "智慧設防會觀察已設定的受管感測器，並在其觸發、延遲、排程、PIN 原則、條件和冷卻時間通過之後，要求一種設防模式。"
          },
          "vacationSchedules": {
            "title": "10. 度假排程",
            "bullet3": "開始和結束的動作，仍保持明確，包括跨夜的時間窗口。",
            "warning": "當臨時的覆寫不再需要時，請停用或清除「手動開啟」。",
            "bullet2": "當例行事務不得在其他警報模式中執行時，可以要求僅限度假模式。",
            "bullet1": "「手動開啟」是刻意的覆寫，與計算出的排程時間窗口是分開的。",
            "body": "度假排程提供類似日期的重複時間窗口，供只應在選定的日子和時間執行的例行事務使用。"
          },
          "examples": {
            "title": "13. 實用範例",
            "bullet1": "使用警報排程器的項目，在每個平日傍晚，執行離家設防。",
            "bullet2": "使用智慧設防，在穩定的最後離開感測器關閉之後，要求離家設防。",
            "bullet4": "使用動作排程，在類似日落的固定時間，執行燈光場景。",
            "bullet3": "使用警報反應，在警報變成「已觸發」時，開啟選定的燈。",
            "bullet5": "在度假模式啟用期間，使用度假排程，執行看起來有人在家的例行事務。",
            "body": "從一個狹窄的例行事務開始，驗證它，然後才加入更多條件或收件人。"
          },
          "statusResults": {
            "title": "12. 狀態與結果",
            "bullet1": "「已停用」表示已儲存的規則仍然可用，但無法執行。",
            "bullet2": "「已阻擋」或「已略過」，說明為什麼沒有套用所要求的動作。",
            "bullet4": "請使用警報歷程記錄和通知歷程記錄，取得相關的生命週期和送達證據。",
            "bullet3": "動作的結果成功，表示已設定的管道接受了該要求；請檢查目標的 Home Assistant 狀態，以得知其最終的狀況。",
            "body": "配方的列，顯示已儲存的啟用狀態，和執行階段的事實，例如下次執行、上次執行、上次結果、等待中的延遲、就緒、已阻擋、已略過或已停用。"
          },
          "safeTesting": {
            "title": "16. 安全測試流程",
            "bullet2": "在可用的地方，請使用模擬執行的測試，並閱讀每一個阻擋原因。",
            "bullet1": "在檢查欄位和目標時，請讓配方保持停用。",
            "bullet4": "請驗證跨夜的時間、時區、模式的限制和重新啟動的行為。",
            "bullet5": "只有在其結果和歷程記錄都能理解之後，才啟用最終的配方。",
            "bullet3": "對於真實動作的測試，請選擇無害的目標，並觀察 Home Assistant 的狀態和記錄。",
            "body": "在啟用無人看管的執行之前，請在受控的時間窗口中，以一個可觀察的目標，測試新的例行事務。"
          },
          "actions": {
            "title": "3. 動作類型與安全",
            "bullet1": "請優先使用已註冊的目標，因為 RUBISE 可以清楚地驗證並描述它們。",
            "bullet2": "手動的實體 ID，適用於未列出的目標，而且必須與 Home Assistant 完全相符。",
            "warning": "手動的動作測試，可能會切換真實的裝置、執行腳本，或發出真實的事件。",
            "bullet3": "自訂的事件資料，必須是有效的 JSON，且不應包含 PIN、權杖或憑證。",
            "body": "配方的動作，可以控制已註冊的 Home Assistant 目標、呼叫支援的服務、啟動場景或腳本，或發出自訂的事件。"
          },
          "phoneDeparture": {
            "title": "7. 手機離開設防",
            "bullet3": "即時地圖僅供診斷，絕不會決定警報是否可以設防。",
            "bullet2": "通知路由、新鮮度、「家」區域的就緒狀態，以及「不要設防」的條件，都必須通過。",
            "warning": "Companion 的位置重新整理，是盡力而為。過時或無法使用的在家資料，會被安全地阻擋。",
            "body": "手機離開的設定檔，使用 Home Assistant 的人員或裝置追蹤器狀態，作為在家和外出轉換的依據。",
            "bullet1": "設定檔可以監控、傳送「快速設防」提示，或在寬限時間之後，要求自動設防。",
            "bullet4": "手機離開絕不會撤防，也無法改變已設防、等待中、正在設防、已觸發、未知或無法使用的警報。"
          },
          "haAutomations": {
            "title": "2. 配方與 Home Assistant 自動化",
            "bullet1": "當可見的欄位，就能描述整個例行事務時，請使用配方。",
            "warning": "除非刻意要重複執行，否則請避免在兩個系統中，執行同一個例行事務。",
            "body": "配方是為常見警報例行事務維護的捷徑。它們不會取代 Home Assistant 的自動化。",
            "bullet2": "對於複雜的分支、範本、數值臨界值、重試、長的動作鏈，或這裡沒有呈現的整合，請使用 Home Assistant 的自動化。"
          },
          "tests": {
            "title": "11. 測試與手動執行的行為",
            "body": "「測試」在配方的每個區域，意義並不相同。",
            "bullet2": "警報排程器的測試，依循一般的警報管道，可以改變警報狀態。",
            "bullet3": "警報反應、動作排程和度假排程的測試，會執行真實的、已設定的動作。",
            "bullet1": "智慧設防規則的測試，以及手機離開的就緒或模擬，都是模擬執行，不會設防。",
            "warning": "測試之前，請辨識每個目標，並確保警報器、鎖、門、照明和家庭成員都已做好準備。"
          },
          "limits": {
            "title": "18. 限制與進階指引",
            "bullet2": "它們不會在停機之後，補執行錯過的排程。",
            "bullet4": "請將進階的邏輯，移到 Home Assistant 的自動化，並讓每個例行事務，都有一個清楚的擁有者。",
            "body": "配方偏重可見的、可預測的例行事務，而不是通用的自動化語言。",
            "bullet1": "它們不提供任意的範本、迴圈、分支圖或保證的重試。",
            "bullet3": "它們不會推斷所有權、反轉動作，或繞過警報的授權和安全檢查。"
          },
          "connections": {
            "title": "14. 與 RUBISE 其他部分的連結",
            "bullet1": "模式的標籤和可用狀態，來自「模式」。",
            "bullet2": "智慧設防的來源，來自受管的感測器及其目前的狀態。",
            "bullet3": "手機離開的結果和提示，使用已設定的通知裝置和群組。",
            "bullet4": "警報歷程記錄說明狀態的轉換；通知歷程記錄說明傳送的嘗試和回條。",
            "body": "配方會重複使用現有的模式、感測器、使用者、通知、動作目標、歷程記錄，以及標準的警報管道。"
          },
          "tags": {
            "title": "19. 標籤",
            "body": "標籤是貼紙或列印的代碼。有人用手機或警報面板掃描時，它會設防、撤防或執行動作。",
            "bullet1": "標籤無法證明是誰掃描的。設防和撤防仍然需要 PIN、個人標籤或本人的手機。",
            "bullet2": "請為每個標籤選擇：在警報面板上任何人都可以執行其動作，還是面板先詢問是誰。",
            "bullet3": "如果警報拒絕請求，標籤的其他動作也不會執行。",
            "bullet4": "如果標籤遺失，請在此更換。儲存後，舊貼紙或列印代碼將失效。",
            "warning": "任何看到列印代碼的人都可以複製它。對於門鎖、車庫門和大門，請讓面板詢問是誰。"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "警報排程器",
          "reactions": "警報反應",
          "action_schedules": "動作排程",
          "smart_arm": "智慧設防觸發",
          "vacation_schedules": "度假排程",
          "tags": "標籤"
        },
        "openAria": "開啟配方說明",
        "intro": "了解 RUBISE 以警報為重點的排程和動作，選擇合適的工具，並在沒有意外的情況下測試變更。",
        "safetyNote": "部分配方的測試，會執行真實的動作，而警報排程器的測試，可以改變警報狀態。使用「測試」之前，請先閱讀測試的區段。"
      },
      "devices": {
        "related": {
          "mqtt": "開啟 MQTT 管理器",
          "rfBridge": "開啟 RF Bridge",
          "sensors": "開啟感測器",
          "recipes": "開啟配方",
          "esphome": "開啟 ESPHome 管理器",
          "alarmSensors": "開啟警報感測器",
          "alarmActions": "開啟警報動作",
          "eventSources": "開啟事件來源",
          "sensorAlerts": "開啟感測器提醒",
          "notifications": "開啟通知",
          "notificationDevices": "開啟通知裝置"
        },
        "title": "裝置說明",
        "snapshotTabs": {
          "inputs": "警報感測器",
          "outputs": "警報動作",
          "events": "事件來源",
          "mobile": "通知裝置"
        },
        "sections": {
          "edgeCases": {
            "title": "13. 邊緣情況",
            "bullet3": "重複的來源：同一個實體感測器的兩個綁定，可能造成重複的活動。",
            "bullet5": "自訂事件的結構描述變更：請在啟用警報後果之前，更新欄位對應並重新測試。",
            "warning": "刪除 Home Assistant 的實體，並不會自動移除 RUBISE 對其受管感測器或動作目標的每一個引用。",
            "bullet4": "已還原的實體：在重新連接之前，請先驗證來源所有權，以免將內部的鏡像，誤認為外部來源。",
            "bullet2": "裝置已移除：在確認沒有「配方」、區域或規則仍引用它之後，再停用或刪除其受管的 RUBISE 記錄。",
            "bullet1": "實體已重新命名：請更新或重新建立綁定；舊的實體 ID，不會在每一筆已儲存的記錄中，自動變成新的。",
            "body": "實體註冊表和實體整合會隨時間改變。RUBISE 會保留已儲存的設定，因此過時的引用需要刻意檢查。"
          },
          "alarmSensors": {
            "title": "4. 警報感測器",
            "bullet1": "「建立新感測器」會為實體指定新的受管感測器 ID 和顯示名稱。",
            "bullet3": "請依據實體的行為來選擇感測器類型，而不只是依據實體名稱。",
            "bullet5": "連接之後，請在「感測器」中，驗證啟用狀態、綁定和來源所有權。",
            "bullet4": "當活動應支援感測器提醒，但不應觸發已設防的警報時，請使用僅提醒。",
            "example": "對於 binary_sensor.front_door，請建立「門」感測器，將它指派到「入口」，並在警報已撤防時，測試從關閉到開啟的轉換。",
            "bullet2": "「連結到現有感測器」會將實體，附加到已代表同一個實體來源的受管記錄。",
            "warning": "除非刻意處理重複的事件，否則請不要透過多個即時來源，連接同一個實體接點。",
            "body": "連接外部的 binary_sensor，會建立或連結一個具有 ha_entity_state 綁定的受管 RUBISE 感測器。該綁定會將 Home Assistant 的狀態變化，轉換為標準化的活動，供區域、模式、歷程記錄和感測器提醒使用。"
          },
          "alarmActions": {
            "title": "5. 警報動作",
            "bullet1": "燈和開關，通常支援開啟、關閉和切換。",
            "bullet4": "解鎖和警報器的動作，被標記為有風險，可能需要確認。",
            "bullet3": "警報器可能提供音調、持續時間和音量；啟動它是真實的、影響很大的測試。",
            "example": "註冊一盞走廊燈，然後使用「配方」中的警報反應，讓它只在「已觸發」發生時開啟。",
            "warning": "「測試」動作，可以呼叫真實的 Home Assistant 服務。測試之前，請先警告住戶，並選擇無害的狀態。",
            "bullet5": "手動服務的備援屬於進階功能，可能無法測試，而且必須使用確切的網域、服務和實體 ID。",
            "bullet2": "腳本會執行、場景會啟動、按鈕會按下、鎖會鎖定或解鎖，而窗簾和捲門，在支援時會開啟、關閉或停止。",
            "body": "「警報動作」會註冊「配方」在警報事件或排程之後，可以控制的目標。功能偵測，會將每個目標，限制為其 Home Assistant 網域和功能旗標所支援的動作。"
          },
          "eventSources": {
            "title": "6. 事件來源",
            "example": "將 event.doorbell 對應到受管的「門鈴」感測器，並且只接受按壓的事件類型。",
            "bullet1": "將每個來源，連結到現有的受管感測器，或建立一個命名清楚的目標感測器。",
            "bullet4": "當來源提供時，未啟動的對應，可以建立獨立的標準化未啟動事件。",
            "bullet3": "對於匯流排事件，對應的感測器 ID 是必要的；缺少或未知的目標，會被安全地捨棄。",
            "bullet2": "對於事件實體，當只有部分按壓或手勢應被計入時，請選擇接受的事件類型。",
            "warning": "事件酬載的版面，屬於來源整合，而且可能改變。更新該整合之後，請進行測試。",
            "body2": "手動的外部事件來源，會監聽一個確切的 Home Assistant 匯流排事件名稱，並將所選的酬載欄位，對應到感測器 ID、名稱、類型、狀態和時間戳記。",
            "body": "Home Assistant 的事件實體，代表一次性的事件，例如按鈕按下或門鈴事件。RUBISE 會偵測其時間戳記的變化，並可以在建立標準化的感測器活動之前，選擇性地篩選 event_type 屬性。"
          },
          "troubleshooting": {
            "title": "15. 疑難排解",
            "bullet7": "檢視已過時：請檢查同步狀態，並解決任何可見的未儲存變更或衝突。",
            "bullet3": "輸入未啟動：請確認實體會改變狀態，且受管的感測器和綁定已啟用。",
            "bullet2": "來源群組錯誤：請在「感測器」或其來源管理器中，檢查受管感測器的來源和綁定。",
            "bullet5": "事件被忽略：請確認確切的事件名稱、事件類型的篩選、感測器 ID 的對應，以及酬載欄位。",
            "bullet4": "動作無法使用：請檢查功能註冊表、功能旗標、實體的可用狀態，以及確切的服務。",
            "body": "請依循這條鏈：從擁有它的整合，到 Home Assistant 狀態、RUBISE 探索、已儲存的綁定、原則，以及最終的動作。",
            "bullet1": "實體遺失：請重新整理，確認它存在於 Home Assistant 中，並檢查其網域，是否被相關的探索檢視支援。",
            "bullet6": "通知遺失：請在「通知」中測試最終的裝置，並在通知歷程記錄中，檢查是「已接受」、「失敗」還是「已略過」。"
          },
          "overview": {
            "title": "1. 「裝置」的作用",
            "bullet2": "警報動作會為「配方」，註冊可控制的 Home Assistant 實體。",
            "bullet1": "警報感測器會將活動輸入，連接到受管的感測器管道。",
            "bullet3": "事件來源會將 Home Assistant 的一次性事件，轉換為受管的感測器活動。",
            "bullet4": "通知裝置會註冊行動應用程式的 notify 服務、手動的 notify 服務，或自訂的 Home Assistant 事件目標。",
            "example": "門接點可以在這裡被探索，連接為警報感測器，指派到區域，然後由已啟用的設防模式進行評估。",
            "body": "「裝置」會探索 Home Assistant 中已存在的相容實體，並協助將它們連接到 RUBISE。它不會取代擁有該實體裝置的整合。",
            "body2": "完成導入之後，請在「感測器」中管理警報感測器記錄，在「配方」中管理動作，在「通知」中管理通知路由，並在 MQTT 管理器、RF Bridge 或 ESPHome 管理器中，管理各來源專屬的硬體。"
          },
          "notificationDevices": {
            "title": "7. 通知裝置",
            "bullet3": "notify 實體的目標，會透過支援的 notify 動作路徑，呼叫已探索到的 notify.* 實體。對於提供實體而非個別服務的整合，它們很有用。",
            "bullet5": "事件輸出會觸發已設定的 Home Assistant 事件，並附上有界限、有版本的封裝，供自動化和外部橋接使用；它們不是推播裝置。",
            "warning": "Home Assistant 接受 notify 服務呼叫，並不能證明手機有顯示，或有人讀過該訊息。對於其他的目標類型，接受同樣只能確認 Home Assistant 接受了服務、動作或事件的要求。",
            "bullet1": "行動應用程式的目標，使用 notify.mobile_app_* 服務，可以支援動作、平台的送達行為，以及 Companion 回條事件。",
            "bullet4": "舊版 notify 服務的目標，會與無法表示為 notify 實體的、已安裝的 notify 服務，保持相容。",
            "bullet2": "HTML5 瀏覽器推播的目標，使用 Home Assistant 的 HTML5 notify 服務。瀏覽器和權限的狀態，會影響送達；僅限 Companion 的回條和行動動作則無法使用。",
            "example": "請在這裡探索 Companion 手機、HTML5 瀏覽器目標或 notify 實體；設定並測試目的地，然後只有在需要群組、事件路由、範本或歷程記錄時，才開啟「通知」。",
            "body": "「通知裝置」使用一個共用的 RUBISE 模型，註冊送達目標。支援的目標包括 Companion App 的行動應用程式服務、HTML5 瀏覽器推播、notify 實體、舊版 notify 服務，以及 Home Assistant 事件輸出。註冊並不會自動將目標，加入每一條通知規則。",
            "bullet8": "在依賴警報、SOS 或感測器提醒的路由之前，請使用目標的「測試」流程，並檢查其傳輸、有效的原則和回條結果。",
            "bullet7": "請在這裡設定每個目標：啟用、語言、預設和嚴重程度的行為、音量覆寫、回條、升級和平台診斷，全都使用標準的「通知」設定。",
            "bullet6": "自動探索會記錄 Home Assistant 的所有權中繼資料，並避免悄悄地合併只是名稱碰巧相似的目標。",
            "body2": "每個目標都會宣告其功能。RUBISE 讓路由、語言、範本、群組和歷程記錄保持一致，同時只啟用所選傳輸能夠安全支援的功能。",
            "bullet12": "群組、事件路由、範本、升級原則的所有權和送達歷程記錄，仍留在「通知」中。此頁面編輯目標記錄，而不重複這些儲存。",
            "bullet10": "HTML5 瀏覽器的目標，包含修復、重新檢查、整合重新載入、測試，以及明確的取代指引。服務接受，並不能證明瀏覽器已顯示該通知。",
            "bullet9": "對於個人的 Companion 裝置，請指派一位 RUBISE 使用者，並檢查安全核准、PIN 備援、預設的受保護動作原則、每個動作的覆寫，以及就緒狀態。共用的或僅用於通知的裝置，無法冒充使用者。",
            "bullet11": "「從 RUBISE 移除」是可還原的，並會抑制重新探索。「還原」會讓目標以停用的狀態回來；請在檢查已復原的路由之後，再刻意啟用它。永久刪除，會保留 RUBISE 所記載的生命週期抑制規則。"
          },
          "examples": {
            "title": "12. 常見的設定範例",
            "bullet4": "警報燈：註冊一盞燈，並在「配方」中新增「已觸發」的反應。",
            "bullet1": "門接點：連接 binary_sensor.entry_door，選擇「門」，指派「入口」，並設定進入延遲。",
            "bullet5": "門鈴事件：將事件實體對應到受管的來源，並使用僅通知的工作流程。",
            "body": "從一個輸入和一個無害的輸出開始，驗證完整的路徑，然後再新增更多裝置。",
            "bullet2": "移動：連接移動的二元感測器，指派「室內」，並只在合適的模式中，啟用該區域。",
            "example": "請在 Home Assistant 中測試來源，在「裝置」中連接它，在「感測器」中驗證它，指派其原則，最後再執行受控的端對端測試。",
            "bullet3": "漏水警告：連接濕氣二元感測器，當它絕不應觸發防盜警報時，請使用感測器提醒或僅提醒的行為。"
          },
          "discovery": {
            "title": "2. 探索與所有權",
            "bullet1": "MQTT 擁有的感測器，在 MQTT 管理器中管理。",
            "bullet2": "整合式或外部的 RF Bridge 感測器，在 RF Bridge 中管理。",
            "bullet3": "Home Assistant 實體的綁定和自訂的受管記錄，在「感測器」中管理。",
            "bullet4": "RUBISE 建立的鏡像會被分開分組，避免它們被第二次連接。",
            "bullet5": "探索不會從建立實體的 Home Assistant 整合手中，奪走所有權。",
            "warning": "請不要將 RUBISE 的鏡像綁定回 RUBISE。請使用該列旁邊顯示的來源管理動作。",
            "example": "整合式的 RF Bridge 二元感測器，在「裝置」中僅供參考，因為其已配對的受管感測器，已存在於 RF Bridge 和「感測器」中。",
            "body": "「重新整理」會讀取即時的 Home Assistant 狀態和註冊表中繼資料。RUBISE 會先依據已儲存的來源和綁定資料，將受管的來源分類，然後才使用可信度較低的實體中繼資料。"
          },
          "safeTesting": {
            "title": "14. 安全測試檢查清單",
            "bullet1": "請先在 Home Assistant 中，驗證來源實體的狀態或事件。",
            "bullet4": "對於通知，請在測試群組之前，先傳送到一個測試裝置。",
            "bullet2": "連接一個裝置，並確認其受管記錄和來源所有權。",
            "bullet6": "事後請檢查警報歷程記錄、通知歷程記錄和來源診斷。",
            "bullet3": "對於動作，請選擇無害的目標狀態，並避免解鎖、警報器或具破壞性的腳本。",
            "body": "請在警報已撤防、人員已被告知，且有已知的撤防方式可用時進行測試。",
            "warning": "「裝置」的說明對話框是唯讀的，但其他地方的「測試」控制項，可以執行真實的服務呼叫。",
            "bullet5": "對於警報輸入，請設防一個受控的模式，進行預期的延遲，並在升級之前先撤防。"
          },
          "compatibility": {
            "title": "3. 相容的 Home Assistant 實體",
            "bullet2": "事件來源使用 event.* 實體；外部事件來源，也可以監聽具名的 Home Assistant 匯流排事件。",
            "bullet1": "Home Assistant 的裝置類別，會改變含義和顯示，但並不能證明感測器可安全地用於警報。",
            "bullet3": "無法使用和未知的實體，仍會顯示以供診斷，但在其擁有的整合恢復健康之前，不應依賴它們。",
            "example": "數值的溫度感測器本身，並不是警報輸入。請在 Home Assistant 中，建立臨界值輔助工具或範本二元感測器，然後連接該二元感測器。",
            "body2": "自動的動作探索，會列出 light、switch、button、select、number、script、scene 和 siren 實體。透過支援的或手動的流程註冊時，功能註冊表還可以額外為 lock、cover、fan、input_boolean 和 media_player 目標建模。",
            "body": "警報輸入的探索，接受 binary_sensor 實體。它能辨識門、開口、移動、窗、車庫門、有人、煙霧、濕氣、振動、瓦斯、一氧化碳、防拆、鎖、聲音、問題、安全和電池的裝置類別，而其他二元感測器，仍可供刻意的手動檢查。"
          },
          "manualFallbacks": {
            "title": "8. 手動新增與備援",
            "bullet1": "「新增手動警報感測器」接受確切的 binary_sensor 實體 ID。",
            "bullet4": "手動的事件來源，需要確切的事件名稱和明確的欄位對應。",
            "bullet2": "手動的動作目標，需要確切的實體或服務路徑，並應保守地測試。",
            "bullet3": "當表單以此方式描述服務 ID 時，手動的 notify 服務，會省略 notify. 前綴。",
            "warning": "絕不要將存取權杖、密碼、PIN、標籤值、webhook 機密或 broker 憑證，貼到名稱或事件資料中。",
            "bullet5": "手動項目仍依賴擁有它的 Home Assistant 整合，而且如果該實體或服務被重新命名，它可能會變得無法使用。",
            "example": "如果支援的 notify 服務已安裝但未被探索到，請新增其確切的 notify 服務，並在「通知」中傳送低風險的測試。",
            "body": "手動新增，適用於安全的探索無法分類的實體或服務。它們需要確切的識別碼，而且不會繞過一般的驗證。"
          },
          "statesTesting": {
            "title": "11. 狀態、可用性與測試",
            "bullet2": "請確認事件實體，會在每一次預期的按壓或手勢時更新。",
            "bullet4": "請確認通知服務已啟用，並測試每個最終解析出的裝置。",
            "bullet5": "在實體重新命名、整合重新載入、韌體更新或註冊表變更之後，請重複測試。",
            "bullet1": "在連接二元感測器之前，請在 Home Assistant 的開發者工具中，確認它們會在關和開之間切換。",
            "bullet3": "請確認動作目標提供預期的、支援的動作，並在測試之前檢查警告。",
            "example": "顯示為無法使用的門，應先在其擁有的整合中修復，再進行設防模式的測試。",
            "body": "Home Assistant 的實體狀態，是即時的操作資料。註冊無法讓無法使用的實體變得可靠。"
          },
          "limits": {
            "title": "16. 限制與進階的 Home Assistant 指引",
            "bullet1": "在此「裝置」流程中，只有 binary_sensor 實體是直接的警報輸入。",
            "bullet3": "自訂事件和手動服務的備援，需要進階的 Home Assistant 知識。",
            "bullet4": "請在 RUBISE 之前，使用 Home Assistant 的臨界值或範本輔助工具，將不支援的資料正規化。",
            "bullet5": "對於來源專屬的設定和診斷，請使用 MQTT 管理器、RF Bridge 或 ESPHome 管理器。",
            "bullet2": "探索是以網域為基礎，並不保證實體裝置適合用於安全用途。",
            "bullet6": "RUBISE 不會修復無線電涵蓋範圍、行動推播的送達、裝置韌體，或無法使用的 Home Assistant 整合。",
            "example": "請將複雜的轉換，保留在 Home Assistant 的輔助工具或自動化中，然後向 RUBISE 公開一個小而穩定的二元感測器、事件或服務約定。",
            "body": "「裝置」刻意提供安全的導入，而不是通用的實體編輯器或自動化建立器。Home Assistant 仍負責整合、輔助工具、範本、實體註冊表的變更和服務的可用性。"
          },
          "unsupportedData": {
            "title": "10. 讓不支援的資料變得相容",
            "bullet3": "請指派合適的二元感測器裝置類別，讓 Home Assistant 能有意義地呈現開和關。",
            "bullet1": "當數值感測器應在高於或低於某個限制時變為啟動，請使用臨界值輔助工具。",
            "bullet2": "對於涉及多個實體或非標準狀態的條件，請使用範本二元感測器。",
            "bullet4": "當來源的雜訊需要刻意穩定時，請在範本二元感測器中使用 delay_on 或 delay_off。",
            "warning": "RUBISE 使用它收到的二元感測器狀態。錯誤的臨界值或範本，可能造成誤報，或隱藏真實的狀況。",
            "body": "RUBISE 的警報輸入是二元的活動來源。連接之前，請先將數值、文字或複合的資料，轉換為有意義的 Home Assistant 二元感測器。",
            "example": "目前的 Home Assistant YAML 模式：template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem。當單一的數值臨界值就足夠時，請優先使用臨界值輔助工具。"
          },
          "customEvents": {
            "title": "9. 事件輸出與相容性自動化",
            "bullet1": "請使用符合專案驗證規則的、穩定的小寫事件名稱，並記載擁有它的監聽者。",
            "bullet3": "對於只需要路由和結果情境的整合，最小輸出會省略選用的細節；標準輸出則提供一般的安全疑難排解欄位。",
            "bullet4": "事件的消費者，必須在動作之前驗證結構描述的版本和欄位，並應忽略它們不理解的欄位。",
            "example": "建立事件輸出的目標，在 Home Assistant 自動化中監聽其事件，驗證封裝的版本，並只轉送目的地所需的欄位。",
            "warning": "請不要將完整的事件封裝，轉送到不受信任的系統。即使是已遮蔽的通知情境，也可能洩漏家庭、警報、事件或收件人的資訊。",
            "bullet2": "標準的封裝有版本且有界限。它會辨識事件、類別、目標快照、轉譯的內容、原則、安全的情境和時間戳記，而不暴露可執行的動作機密。",
            "body": "事件輸出讓 RUBISE 發出 Home Assistant 匯流排事件，供自動化或相容性橋接使用。它們使用相同的通知路由模型，但不會呼叫手機、瀏覽器或 notify 服務。",
            "bullet5": "請讓消費者保持等冪，因為重新啟動、重試或重複的上游事件，可能影響外部的工作流程。",
            "body2": "請為已設定的事件名稱，選擇直接模式，或為共用的 RUBISE 輸出事件，選擇共用模式。標準和最小的預設集，控制包含多少安全的情境。"
          }
        },
        "openAria": "開啟裝置說明",
        "snapshot": {
          "notifications": "通知目標",
          "current": "目前的裝置檢視",
          "inputs": "已探索到的二元感測器",
          "events": "已探索到的事件實體",
          "outputs": "已探索到的動作實體"
        },
        "intro": "了解 RUBISE 如何探索 Home Assistant 的實體，並連接警報感測器、動作目標、事件來源和通知目的地。",
        "safetyNote": "「裝置」是一個導入中心。連接實體會變更 RUBISE 的設定，但這份唯讀的指南，絕不會儲存、測試或控制任何裝置。"
      },
      "sensors": {
        "related": {
          "rfBridge": "開啟 RF Bridge",
          "sos": "開啟 SOS／脅迫",
          "zones": "開啟區域",
          "modes": "開啟模式",
          "sensorAlerts": "開啟感測器提醒",
          "history": "開啟警報歷程記錄",
          "mqttDiagnostics": "開啟 MQTT 診斷",
          "recipes": "開啟智慧設防觸發",
          "mqtt": "開啟 MQTT 感測器設定",
          "devices": "開啟「裝置」的警報感測器"
        },
        "title": "感測器說明",
        "sections": {
          "bestPractices": {
            "title": "最佳實務",
            "body": "優先採用明確的身分、單一的真實來源，以及保守的預設值。",
            "bullet2": "避免將相容性鏡像，回饋到其來源的管道。",
            "bullet4": "在驗證之前，請讓未知或無法使用的來源，保持在受保護的模式之外。",
            "bullet5": "刪除感測器之前，請記錄區域、模式、提醒、SOS 和配方的相依性。",
            "bullet1": "請使用穩定的 ID，以及能辨識實體位置和用途的描述性名稱。",
            "bullet3": "拒絕保留的警報輸入，並在受信任的網路上驗證 MQTT 或事件來源。"
          },
          "troubleshooting": {
            "title": "疑難排解",
            "body": "從來源傳輸，一路追蹤失敗到身分、對應、原則和最終的警報結果。",
            "bullet6": "意外的重複：請檢查多個綁定、相容性事件的轉送，以及鏡像的實體。",
            "bullet5": "RF 不相符：請檢查已配對的通訊協定／代碼，以及任何整合式與外部相容性的衝突。",
            "bullet4": "HA 實體被忽略：請確認該實體仍然存在、可用，且進入了已設定的啟動狀態。",
            "bullet2": "出現了列，但沒有警報：請檢查啟用狀態、僅提醒的位置、區域、目前的模式、事件對應和警報狀態。",
            "bullet3": "MQTT 被忽略：請檢查訂閱的就緒狀態、保留旗標、確切的文字對應、JSON 路徑、共用的感測器 ID，以及診斷的原因。",
            "bullet1": "沒有出現任何列：請確認來源管理器已啟用、已訂閱或正在監聽，並使用預期的主題、實體、代碼或事件類型。"
          },
          "sources": {
            "title": "來源所有權",
            "bullet3": "HA 實體：Home Assistant 擁有來源實體；RUBISE 透過綁定觀察其狀態。",
            "bullet4": "自訂：RUBISE 或外部整合，擁有手動建立之身分的事件送達。",
            "bullet5": "未受管：活動存在，但沒有標準的受管記錄，並且不會被自動信任。",
            "bullet1": "整合式 RF Bridge：RF Bridge 擁有配對和無線電中繼資料；感測器管理器鏡像受管的身分。",
            "bullet6": "外部事件的正規化：對應會將所選的 Home Assistant 事件，轉換為受管的感測器事件。",
            "bullet2": "MQTT：MQTT 管理器擁有訂閱和酬載傳輸；「感測器」的綁定，會將酬載對應到標準化的事件。",
            "body": "來源標籤告訴你，哪個子系統擁有探索和傳輸。感測器管理器擁有共用的身分和警報原則。"
          },
          "ha": {
            "title": "Home Assistant 實體感測器",
            "bullet3": "請選擇與實體真實的網域和裝置類別相符的啟動狀態。",
            "bullet1": "請使用「裝置」->「警報感測器」，來探索並連接支援的 binary_sensor 實體。",
            "bullet4": "請不要將 RUBISE 建立的相容性鏡像，綁定回同一條感測器管道。",
            "body": "Home Assistant 實體的綁定，會觀察現有的實體，並將已設定的啟動狀態，轉換為 RUBISE 事件。",
            "bullet2": "來源實體仍由 Home Assistant 擁有；在那裡刪除它，會讓 RUBISE 的綁定處於無法使用的狀態，直到修復或移除為止。"
          },
          "zonesModes": {
            "title": "區域與設防模式",
            "bullet2": "移動感測器，會改變適用於它的區域層級模式規則。",
            "bullet3": "模式專屬的感測器例外，可以覆寫較廣泛的區域行為。",
            "bullet1": "新的感測器可能從「未分配」開始，直到你刻意安排它們。",
            "body": "區域依地點或用途，將感測器分組。設防模式決定哪些區域和感測器例外會受到保護。",
            "bullet4": "在變更門、周界或室內感測器的區域之後，請檢查進入延遲和立即觸發的原則。"
          },
          "edgeCases": {
            "title": "重要的邊緣情況",
            "bullet2": "無法使用的 Home Assistant 實體，無法提供新的轉換。",
            "bullet3": "保留的 MQTT 訊息可能被收到，但被刻意拒絕。",
            "bullet1": "已停用的感測器，可能仍有舊的歷程記錄，但不會正常參與。",
            "bullet5": "刪除並重新建立 ID，代表一個新的感測器實例，即使可見的 ID 被重複使用也一樣。",
            "body": "來源可能很健康，但其綁定或原則阻止了警報結果；反過來也可能發生。",
            "bullet4": "除非來源提供穩定的事件 ID 或冷卻行為，否則同一個身分的兩個綁定，可能產生重複的活動。"
          },
          "security": {
            "title": "安全與隱私",
            "bullet1": "請使用經過驗證的 MQTT、有範圍的網路存取、確切的主題，以及不保留的安全訊息。",
            "bullet4": "對外部整合使用最小權限，並在調查之前，先停用遭到入侵的來源。",
            "bullet2": "請用現有的設定鎖定原則，保護感測器的編輯、刪除、外部事件對應和來源設定。",
            "bullet3": "一般的診斷資訊，不應暴露原始酬載、憑證、PIN、標籤、webhook 機密或座標。",
            "body": "感測器輸入可以啟動安全動作，因此傳輸和設定的存取權，必須被視為受信任的控制介面。",
            "warning": "受信任的傳輸，並不會讓每個傳入的感測器 ID 都值得信任。身分和原則，仍必須被刻意設定。"
          },
          "useCases": {
            "title": "常見的設定模式",
            "body": "為每個實體來源，選擇一條清楚的所有權路徑。",
            "bullet5": "第三方事件整合：將外部事件對應到穩定的受管 ID。",
            "bullet2": "室內 PIR：啟動／未啟動的移動對應，並進行活動分組，讓歷程記錄易讀。",
            "bullet4": "現有的 MQTT 裝置：每個感測器的確切主題綁定，並停用保留的訊息。",
            "bullet1": "門接點：有狀態的開／關對應、入口或周界區域，以及選用的進入延遲。",
            "bullet3": "煙霧或水感測器：明確的偵測到／恢復正常對應、以安全為重點的提醒，以及謹慎選擇的警報參與。"
          },
          "custom": {
            "title": "自訂的受管感測器",
            "bullet3": "外部整合仍負責可靠的送達和去除重複。",
            "bullet1": "沒有綁定的自訂感測器是無作用的，直到注入或整合提交活動為止。",
            "warning": "手動注入是操作性的測試，而且在目前的原則允許時，可以觸發警報。",
            "bullet2": "請讓同一個實體來源，在整個生命週期內保持相同的感測器 ID，讓區域、歷程記錄和規則保持一致。",
            "body": "自訂感測器是穩定的受管身分，供手動測試，或不使用內建來源管理器的外部整合使用。"
          },
          "overview": {
            "title": "感測器管理器的作用",
            "bullet3": "僅憑活動歷程記錄，並不會自動讓未知的來源變得受信任或具備警報能力。",
            "bullet2": "RF Bridge、MQTT、Home Assistant 實體、自訂整合和外部事件，都進入同一條標準化的感測器管道。",
            "bullet1": "受管的感測器，具有穩定的感測器 ID、顯示名稱、類型、啟用狀態、來源中繼資料、綁定和原則情境。",
            "body": "感測器管理器是感測器身分和警報原則的標準註冊表。各來源的區段，是對同一批受管記錄的檢視，而不是獨立的感測器資料庫。"
          },
          "controls": {
            "title": "控制項會改變什麼",
            "warning": "注入活動使用真實的感測器管道。請只在刻意測試時使用。",
            "bullet2": "重設統計資料，會清除衍生的計數器，而不是受管的感測器或其設定。",
            "bullet4": "刪除會感知來源，並在確認之後，移除受管的記錄和已擁有的引用。",
            "body": "「編輯」會變更身分和原則的欄位。綁定控制項，則會變更來源如何到達該身分。",
            "bullet3": "清除歷程記錄，會依維護的保護措施，移除已記錄的活動，而不是感測器的定義。",
            "bullet1": "啟用或停用，控制感測器是否參與一般處理；它不會刪除歷程記錄。"
          },
          "mqtt": {
            "title": "MQTT 感測器與綁定",
            "bullet4": "預設會拒絕保留的安全訊息，以防止重新啟動後的重放。",
            "bullet3": "共用的主題，可以要求相符的感測器 ID，讓一則訊息只到達它預期的綁定。",
            "warning": "絕不要以 MQTT 的保留旗標，發布指令、憑證、標籤掃描或啟動中的警報感測器事件。",
            "bullet1": "每個感測器的綁定，會訂閱一個確切的、非保留的主題，並對應已設定的文字或 JSON 值。",
            "bullet2": "文字的對應，預設必須完全相符，且區分大小寫。JSON 路徑是簡單的以點號分隔的屬性路徑，而不是完整的 JSONPath 運算式。",
            "bullet5": "格式錯誤、未對應、不相符、保留的或未訂閱的酬載，不會觸發警報；請檢查 MQTT 診斷，以取得安全的原因。",
            "body": "MQTT 可以傳送標準化的通用感測器事件，或簡單的每個感測器的狀態酬載。兩條路徑，都進入一般的受管感測器管道。"
          },
          "unmanaged": {
            "title": "未受管的活動來源",
            "bullet2": "只有在確認其來源、類型和預期的區域之後，才提升來源。",
            "bullet1": "它們可供檢查和診斷，但不會被自動信任為一般的警報感測器。",
            "bullet3": "自動提升的原則，應僅限於受信任的傳輸，以及格式正確的標準化事件。",
            "body": "未受管的列，已出現在活動或統計資料中，但還沒有標準的受管感測器記錄。",
            "warning": "不熟悉的 ID 可能是雜訊、過時的整合，或不受信任的事件來源。提升之前請先調查。"
          },
          "externalEvents": {
            "title": "外部事件的正規化",
            "bullet3": "預覽會驗證對應，而不提交警報事件。",
            "bullet4": "未知感測器的處理方式，決定新的身分是被忽略、被檢查，還是被提升。",
            "warning": "只對來自受信任整合的事件進行正規化。否則，Home Assistant 事件可能會成為警報的輸入。",
            "bullet2": "對單一專用的來源，使用靜態的感測器 ID；對受信任的多感測器事件串流，使用動態的路徑。",
            "body": "外部事件對應，會監聽一種 Home Assistant 事件類型，並將其欄位，轉換為標準化的 RUBISE 感測器事件。",
            "bullet1": "設定事件類型，以及感測器 ID 和事件的屬性路徑；名稱、類型、狀態和時間戳記是選用的。"
          },
          "testing": {
            "title": "安全地新增並測試感測器",
            "bullet4": "在每次即時警報測試期間，請保持一種授權的撤防方式可用。",
            "warning": "預覽工具不會改變任何東西；「注入活動」和真實的來源事件則會。",
            "bullet1": "請先使用 RF 配對、MQTT 診斷、Home Assistant 實體狀態，或來源整合自己的測試。",
            "bullet2": "確認受管的 ID、類型、啟用狀態、區域、模式參與，以及預期的啟動／恢復正常的對應。",
            "bullet3": "請在警報已撤防時，進行第一次實體活動測試，並在測試受控的設防模式之前，驗證歷程記錄。",
            "body": "從來源的擁有者開始，建立或探索身分，驗證其綁定，然後在設防測試之前確認原則。"
          },
          "pipeline": {
            "title": "標準化的事件管道",
            "bullet4": "標準化的事件可能會更新狀態和歷程記錄，而不觸發警報。",
            "bullet1": "來源傳輸收到事件，然後將它解析為受管的感測器身分。",
            "bullet2": "感測器的類型和對應的事件，決定啟動、未啟動、開啟、關閉、偵測到或恢復正常的行為。",
            "bullet3": "啟用狀態、僅提醒的位置、區域成員資格、模式原則、進入延遲和其他保護措施，決定結果。",
            "body": "在套用感測器、區域、模式和警報規則之前，RUBISE 會將每個支援的來源，轉換成標準化的感測器事件。"
          },
          "identity": {
            "title": "感測器身分與穩定的 ID",
            "bullet1": "變更顯示名稱，不會改變感測器 ID。",
            "bullet3": "真正的受管刪除，會移除已擁有的引用，並釋放該 ID，以供刻意重複使用。",
            "warning": "請不要將 PIN、標籤、憑證、座標或其他機密資料，編碼在感測器 ID 或名稱中。",
            "bullet2": "當多個綁定代表同一個實體感測器時，它們可以餵入同一個受管身分。",
            "body": "感測器 ID 是 RUBISE 在綁定、區域、模式、歷程記錄、提醒、配方和整合之間的內部約定。"
          },
          "states": {
            "title": "感測器類型、狀態和事件",
            "bullet1": "門、接點和窗的來源，通常對應到開啟和關閉。",
            "bullet4": "在設定其含義之前，未知的類型會被保守地處理。",
            "bullet3": "煙霧、一氧化碳、水和振動，應使用明確的偵測到／恢復正常，或潮濕／乾燥的對應。",
            "bullet5": "遙控器和按鈕事件，需要明確的原則，才應要求警報、SOS 或配方的動作。",
            "bullet2": "移動和 PIR 的來源，通常對應到啟動和未啟動；重複的活動，可以為了顯示而分組，而不延遲第一個警報事件。",
            "body": "感測器類型賦予事件意義。門和接點是有狀態的；移動、振動、煙霧、水和遙控輸入，可能使用不同的啟動和恢復正常的語意。"
          },
          "sosRecipes": {
            "title": "SOS、配方與遠端輸入",
            "bullet3": "遙控器和按鈕感測器，應只指派一個明確的用途，以避免重複的動作。",
            "body": "緊急來源和自動化觸發，在受管的感測器身分之上，使用明確的原則。",
            "bullet1": "SOS／脅迫的來源是分開設定的，可以僅限緊急使用，也可以同時參與警報。",
            "warning": "在警告每個可能收到通知或硬體動作的人之後，才測試緊急和自動化的輸入。",
            "bullet2": "智慧設防觸發可以透過一般的警報管道，要求設防；它們絕不會繞過其狀態和授權規則。"
          },
          "history": {
            "title": "歷程記錄、統計資料與熱度圖",
            "bullet4": "警報歷程記錄記錄的是警報的結果，而不是每一則傳輸層級的訊息。",
            "bullet3": "RF 診斷和來源記錄，可能與一般的感測器歷程記錄分開，保留傳輸的情境。",
            "bullet2": "重設統計資料、清除活動歷程記錄、熱度圖清理和受管的刪除，是不同的操作。",
            "bullet1": "活動分組只改變呈現方式；第一個標準化的事件，仍會立即進入警報評估。",
            "body": "感測器活動支援最近的活動、感測器歷程記錄、統計資料、熱度圖分析和警報事件的情境。"
          },
          "rf": {
            "title": "整合式與外部的 RF 感測器",
            "warning": "在設防時測試 RF 來源之前，請確認通訊協定、代碼、感測器類型和區域。",
            "bullet3": "外部相容性事件僅供輸出，絕不會被當作 RF 觀察資料，接受回 RUBISE。",
            "bullet4": "刪除整合式的 RF 感測器，會透過擁有它的管理器，移除其已配對的 RF Bridge 記錄。",
            "bullet1": "請在這裡編輯受管的名稱或類型；整合式的 RF 中繼資料，會同步回已配對的記錄。",
            "bullet2": "選用的 Home Assistant RF 二元感測器是相容性鏡像，而不是應該回饋到 RUBISE 的第二個來源。",
            "body": "請在 RF Bridge 中，配對並診斷整合式的 433 MHz 感測器。已配對的記錄，會以相同穩定的感測器 ID，鏡像到感測器管理器中。"
          },
          "alerts": {
            "title": "感測器提醒與僅提醒的感測器",
            "bullet2": "僅提醒的活動，仍可出現在感測器歷程記錄和診斷中。",
            "bullet3": "排程、冷卻時間、目標和送達行為，屬於感測器提醒規則。",
            "warning": "將受保護的感測器移到僅提醒，會讓它在每個模式下，都不再觸發警報。",
            "body": "感測器提醒可以獨立於主要的警報生命週期，針對感測器的活動發出通知。",
            "bullet1": "隱藏的僅提醒區域，讓感測器可供感測器提醒使用，同時將它排除在一般的警報觸發之外。"
          }
        },
        "snapshot": {
          "managed": "受管的感測器",
          "enabled": "已啟用的感測器",
          "alertOnly": "僅提醒的感測器",
          "unassigned": "未指派的感測器",
          "externalMappings": "外部事件對應",
          "unmanaged": "未受管的活動來源"
        },
        "intro": "了解 RUBISE Home Alarm 中的感測器身分、來源所有權、綁定、警報參與、測試和安全移除。",
        "safetyNote": "感測器的變更，可能會改變觸發警報的條件。依賴它之前，請檢查感測器的區域、啟用狀態、綁定和模式參與。"
      },
      "cameras": {
        "snapshot": {
          "managed": "受管的攝影機",
          "alerts": "已啟用提醒的通道",
          "alarm": "已啟用警報的通道"
        },
        "related": {
          "sensors": "開啟感測器",
          "zones": "開啟區域",
          "modes": "開啟模式",
          "alerts": "開啟感測器提醒",
          "cameras": "開啟攝影機"
        },
        "sections": {
          "testing": {
            "title": "測試",
            "bullet1": "此測試不會抑制正式的警報處理。在設防時請謹慎測試。",
            "bullet2": "檢查上次偵測、來源的可用狀態、佇列深度和 ONVIF 的重新連線狀態。",
            "body": "執行被動的攝影機偵測測試，分別觸發「人員」和一般的「移動」，並確認只有已設定的「人員」感測器，進入警報路徑。"
          },
          "privacy": {
            "title": "隱私",
            "warning": "請不要將含有密碼的串流 URL，放在攝影機名稱、主題或手動來源的標籤中。",
            "body": "RUBISE 儲存攝影機的身分、偵測類型、時間戳記和警報情境。它不會錄製影像、聲音、臉孔或設定快照。"
          },
          "onvif": {
            "title": "直接 ONVIF",
            "bullet1": "探索本機裝置，或輸入其私人 IP 位址和連接埠，測試憑證，然後檢查設定檔和主題。",
            "bullet3": "憑證由 HA 的設定項目保存，而不是 RUBISE 的攝影機註冊表或可攜式的感測器備份。",
            "bullet2": "直接主題一開始只作為診斷。在提升為「人員」通道之前，請先觀察真實的主題和確切的布林項目。",
            "warning": "ONVIF 連線失敗，只會影響該直接連線的攝影機；還原到另一個 HA 安裝之後，請重新連結憑證。",
            "body": "當攝影機已在 Home Assistant 中設定時，請使用 HA 的 ONVIF 實體。直接 ONVIF 適用於需要獨立事件路徑的本機攝影機。"
          },
          "sources": {
            "title": "攝影機來源",
            "bullet2": "RTSP、MJPEG、HLS、WebRTC 和快照是媒體路徑，不是偵測來源。",
            "bullet1": "對於 NVR、範本實體，以及攝影機裝置之外的分析，請使用手動綁定。當通道需要不同的區域時，請在感測器管理器中將它分開。",
            "body": "Home Assistant 的攝影機裝置，會自動提供同一裝置上的二元感測器和事件實體，包括有多個 ONVIF 影像設定檔的裝置。"
          },
          "overview": {
            "title": "攝影機的所有權",
            "body": "攝影機是具有獨立的媒體和偵測功能的裝置。RUBISE 使用偵測的中繼資料；影像、編解碼器、串流和廠商的控制，則由 Home Assistant 和攝影機整合所擁有。"
          },
          "alerts": {
            "title": "提醒與健康狀態",
            "bullet1": "當已啟用且正在使用的攝影機偵測來源遺失或無法使用時，系統健康狀態會發出警告。",
            "body": "「提醒」和「警報觸發」是獨立的通道控制項。感測器提醒規則，可以將目標指定為單一攝影機感測器上的確切通道。僅憑媒體離線，並不會撤銷健康的偵測實體。"
          },
          "media": {
            "title": "媒體與控制",
            "bullet2": "對於廠商的控制和串流設定，請使用擁有它的 HA 整合。",
            "bullet1": "沒有偵測實體時，僅有影像的來源無法觸發警報。",
            "body": "「開啟攝影機」使用 Home Assistant 的攝影機檢視。「拍攝快照」會要求一張單次的 HA 代理影像，供設定使用，而且不會儲存在 RUBISE 中。"
          },
          "recovery": {
            "title": "修復與還原",
            "bullet2": "可攜式的感測器備份，包含攝影機的中繼資料和通道，但不包含直接 ONVIF 的密碼。",
            "bullet1": "已停用的攝影機會保留其記錄，但不處理事件。已排除的攝影機，不會出現在啟動中的探索裡。",
            "body": "重新整理功能，可以新增新的 HA 偵測實體，而不取代現有的對應。重新綁定現有的通道，可保留其感測器管理器 ID。"
          },
          "personOnly": {
            "title": "僅限人員的警報設定",
            "warning": "新的通道會被被動地觀察；提醒和警報的路由，一開始是關閉的。",
            "bullet1": "讓一般的「移動」只被觀察，或啟用感測器提醒，而不啟用警報觸發。",
            "bullet2": "通道名稱可以暗示人員偵測，但並不能證明事件有被送達。請先驗證一次即時的轉換。",
            "body": "錄入攝影機，在其觀察到的「人員」通道上啟用「警報觸發」，然後在「感測器」或「區域」中，將其受管的攝影機感測器，指派到入口區域。請在那裡選擇設防模式的參與。"
          }
        },
        "title": "攝影機說明",
        "intro": "將攝影機的偵測連接到 RUBISE，而不將影像傳輸和分析搬進警報整合中。",
        "safetyNote": "攝影機偵測的變更，可能會影響警報的涵蓋範圍。依賴它之前，請驗證確切的「人員」來源及其區域。"
      }
    },
    "notificationDependencyHealth": {
      "action": "檢查已移除的裝置",
      "notifications": "有{{count}}條通知路由，受到已移除裝置的影響。請檢查還原，或取代這些路由。",
      "recipes": "有{{count}}個智慧設防通知或快速設防的相依項目，受到已移除裝置的影響。",
      "sos": "有{{count}}個 SOS 送達或受信任裝置的相依項目，受到已移除裝置的影響。安全權限需要手動重新核准。",
      "sos_one": "有{{count}}個 SOS 送達或受信任裝置的相依項目，受到已移除裝置的影響。安全權限需要手動重新核准。"
    },
    "fingerprintVault": {
      "actions": {
        "preview": "預覽還原",
        "package": "匯入加密套件",
        "export": "匯出加密套件",
        "apply": "還原相符的項目",
        "raw": "還原原始保管庫和金鑰",
        "download": "下載加密套件"
      },
      "title": "指紋保管庫還原",
      "raw": {
        "vault": "原始指紋保管庫檔案",
        "key": "原始指紋保管庫金鑰檔案"
      },
      "package": {
        "file": "加密的還原套件",
        "passphrase": "還原套件的通關密語",
        "newPassphrase": "新的還原套件通關密語"
      },
      "errors": {
        "fileRequired": "請選擇每一個必要的還原檔案。",
        "fileTooLarge": "指紋還原檔案必須在 4 MB 以內。"
      },
      "preview": "相符 {{matched}} 項，衝突 {{conflicts}} 項，已忽略 {{ignored}} 項。",
      "exported": "已下載加密的指紋還原套件。",
      "acknowledgement": "我了解此操作會處理可重複使用的模組授權資料。",
      "description": "將可重複使用的 Grow 模組授權資料，與一般的可攜式備份分開還原。",
      "restored": "缺少的相符保管庫項目已還原。現在每個受影響的讀卡機都需要重新進行即時驗證。",
      "warning": "這份資料可以授權受保護的指紋模組。請將匯出的套件離線保存，絕不要將它們包含在診斷資訊或一般備份中。"
    },
    "mqttWizard": {
      "title": "新增 MQTT 感測器",
      "steps": {
        "confirm": "確認",
        "details": "名稱",
        "done": "完成",
        "listen": "監聽",
        "ecosystem": "裝置類型",
        "import": "選擇裝置",
        "test": "測試",
        "protect": "保護"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "由 rtl_433 無線電接收器接收的感測器。"
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly 的門、窗和移動感測器，以及 Shelly 的輸入。"
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "接在門、窗或移動接點上的 Tasmota 開關和輸入。"
        },
        "generic": {
          "name": "其他裝置",
          "description": "任何其他裝置：請輸入要監聽的主題。"
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "透過 Zigbee2MQTT 的 Zigbee 感測器。你也可以一次全部匯入。"
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "由執行 Tasmota 的 Sonoff RF Bridge 接收的 433 MHz 感測器。"
        },
        "esphome": {
          "name": "ESPHome（MQTT）",
          "description": "發布到 MQTT 的 ESPHome 二元感測器。"
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "由 OpenMQTTGateway 接收的 433 MHz 感測器。"
        }
      },
      "fields": {
        "device": "裝置",
        "topic": "主題",
        "code": "代碼",
        "sensorType": "感測器類型",
        "name": "名稱",
        "sensorId": "感測器 ID",
        "stateField": "狀態欄位",
        "health": "健康狀態回報",
        "learnTopic": "要監聽的主題",
        "baseTopicHelp": "通常是 zigbee2mqtt。",
        "baseTopic": "Zigbee2MQTT 基礎主題",
        "sensorIdHelp": "小寫字母、數字和底線。",
        "learnTopicHelp": "例如 home/garage/#。不允許整個 broker 的萬用字元。",
        "protection": "保護",
        "advanced": "進階"
      },
      "actions": {
        "listen": "開始監聽",
        "stop": "停止",
        "back": "上一步",
        "next": "下一步",
        "add": "新增感測器",
        "refresh": "重新整理",
        "useSecondCode": "使用它",
        "finish": "完成",
        "saving": "儲存中…",
        "addAnother": "再新增一個",
        "listenAgain": "再次監聽",
        "importDevices": "匯入裝置",
        "importSelected": "匯入 {{count}}",
        "swap": "對調這兩個值",
        "advanced": "改為手動設定",
        "turnOnInput": "開啟 MQTT 感測器輸入",
        "walkTest": "執行完整的走動測試"
      },
      "values": {
        "open": "開啟",
        "closed": "關閉",
        "detected": "已偵測到",
        "clear": "正常",
        "active": "啟動",
        "inactive": "未啟動",
        "wet": "潮濕",
        "dry": "乾燥"
      },
      "healthParts": {
        "availability": "上線／離線",
        "none": "無",
        "tamper": "防拆",
        "signal": "訊號",
        "battery": "電池"
      },
      "badges": {
        "likely": "最有可能",
        "alreadyAdded": "已新增",
        "bothStates": "已看到兩種狀態",
        "messages": "{{count}}則訊息",
        "messages_one": "{{count}}則訊息"
      },
      "codeLabel": "代碼 {{code}}",
      "errors": {
        "nameRequired": "請輸入名稱。",
        "unknown_preset": "未知的裝置類型。",
        "invalid_topic": "該主題無效。",
        "nothingSelected": "請至少選擇一個裝置。",
        "topic_required": "請輸入要監聽的主題。",
        "invalid_base_topic": "基礎主題無效。",
        "sensor_id_exists": "已存在使用此 ID 的感測器。",
        "generic": "無法設定 MQTT 感測器。",
        "noActiveValue": "沒有為觸發的狀態擷取到任何值。",
        "binding_overlap": "另一個感測器已使用此主題和值。",
        "idFormat": "感測器 ID 請使用小寫字母、數字和底線。",
        "topic_too_broad": "該主題會監聽整個 broker。請使用範圍較窄的主題。",
        "mqtt_unavailable": "MQTT 橋接尚未執行。請先在 MQTT 管理器中，開啟 MQTT 橋接。",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT 沒有回應。請檢查基礎主題，以及 Zigbee2MQTT 是否正在執行。",
        "mqtt_bridge_off": "MQTT 感測器輸入已關閉。請先開啟它。",
        "unknown_zone": "該區域已不存在。請選擇另一個。",
        "invalid_protection": "請選擇感測器應如何保護你的家。",
        "ha_mqtt_not_set_up": "Home Assistant 的 MQTT 整合尚未設定。請先在「設定」→「裝置與服務」中新增它。",
        "broker_disconnected": "Home Assistant 沒有連線到 MQTT broker。請檢查 broker 和 MQTT 整合。"
      },
      "listenEnded": "監聽已停止",
      "confirmed": "兩種狀態都已確認。",
      "waiting": "正在等待感測器…",
      "done": "已新增{{count}}個感測器。",
      "listening": "監聽中… 剩餘 {{seconds}} 秒",
      "autoClears": "{{seconds}} 秒後會自行恢復正常",
      "loadingDevices": "正在讀取 Zigbee2MQTT 的裝置清單…",
      "noDevices": "找不到支援的 Zigbee2MQTT 感測器。",
      "willTurnOnInput": "儲存時，會開啟 MQTT 感測器輸入。",
      "nothingHeard": "沒有聽到任何東西。請檢查裝置類型，然後再次監聽。",
      "triggerNow": {
        "openmqttgateway": "現在請觸發感測器：開啟門或按下遙控器按鈕。",
        "rtl_433": "現在請觸發感測器：開啟門或按下遙控器按鈕。",
        "generic": "現在請觸發感測器。傳送訊息的裝置會顯示在下方。",
        "tasmota": "現在請觸發感測器：開啟門或窗，或按下按鈕。",
        "esphome": "現在請觸發感測器：開啟門或窗，或走過移動感測器。",
        "shelly": "現在請觸發感測器：開啟門或窗，或走過移動感測器。",
        "zigbee2mqtt": "現在請觸發感測器：開啟門或窗、走過移動感測器前方，或按下按鈕。",
        "tasmota_rf": "現在請觸發感測器：開啟門或按下遙控器按鈕。RF 感測器會重複傳送其代碼數次；這是正常的。"
      },
      "unconfirmedNote": "只看到一種狀態。你可以繼續，但請先檢查這些值。",
      "inputOff": "MQTT 感測器輸入已關閉，因此 MQTT 感測器目前還無法連到警報。",
      "doOpposite": "現在請做相反的動作（關上門或窗），讓 RUBISE 可以確認兩種狀態。",
      "ecosystemIntro": "感測器從哪裡傳送它的 MQTT 訊息？RUBISE 會為你填入主題和值。",
      "importIntro": "選擇要新增的感測器。每個感測器都會為你設定好狀態欄位、開／關的值、可用狀態和電池。",
      "secondCode": "緊接在這個代碼之後，又收到另一個代碼（{{code}}）。如果這是有各別開啟和關閉代碼的門感測器，請將它用作關閉的代碼。",
      "readiness": {
        "blocked": {
          "input": "MQTT 感測器輸入已關閉，因此 MQTT 感測器目前還無法連到警報。",
          "broker": "Home Assistant 目前無法連到你的 MQTT broker。",
          "haMqtt": "Home Assistant 的 MQTT 整合尚未設定，因此 RUBISE 無法聽到任何 MQTT 裝置。"
        },
        "haMqtt": {
          "fix": "設定 MQTT",
          "label": "Home Assistant 的 MQTT 整合",
          "help": "請在「設定」→「裝置與服務」中，新增 MQTT 整合（例如搭配 Mosquitto broker 附加元件）。"
        },
        "title": "開始之前",
        "broker": {
          "fix": "開啟 MQTT 設定",
          "label": "已連線到 MQTT broker",
          "help": "請檢查 broker 是否正在執行，以及 MQTT 整合的位址、使用者名稱和密碼是否正確。"
        },
        "input": {
          "label": "RUBISE MQTT 感測器輸入",
          "help": "開啟 MQTT 橋接和每個感測器的綁定。"
        },
        "allReady": "MQTT 已連線，且感測器輸入已開啟。"
      },
      "test": {
        "waiting": "正在等待感測器…",
        "message": "一則訊息",
        "received": "已收到：{{state}}",
        "policyOff": "在以下設防模式下會被忽略：{{modes}}。",
        "policyInstant": "{{mode}}：警報會立即響起。",
        "trigger": {
          "moment": "現在請觸發它一次。RUBISE 聽到時，會顯示在這裡。",
          "stateful": "現在請開啟並關閉它一次。RUBISE 聽到時，會顯示在這裡。"
        },
        "policyNotify": "它會隨時通知{{group}}，而且絕不響起警報。",
        "policyDelay": "{{mode}}：你有 {{seconds}} 秒可以在警報響起之前撤防。",
        "triggerMany": "請各觸發每個感測器一次。RUBISE 聽到時，每個感測器都會打上勾。",
        "sensorAlertsOn": "感測器提醒原本是關閉的，現在已開啟，因此可以傳送危險通知。"
      },
      "protect": {
        "none": "沒有區域",
        "suggested": "建議",
        "notify": "隨時通知我",
        "noAlarmType": "按鈕和遙控器絕不會響起警報；請在「配方」中使用它們。",
        "noneHelp": "不建議：此感測器在每個設防模式下都會計入，並使用各模式自己的進入延遲。",
        "noneWarning": "沒有區域時，此感測器在每個設防模式下都是啟動的：{{summary}}。",
        "noTargets": "{{group}}中還沒有任何人，因此通知不會送到任何地方。請在「通知」中新增手機。",
        "notifyHelp": "絕不響起警報。每當它觸發時，無論是否設防，都會傳送通知給{{group}}。",
        "introHazard": "煙霧、漏水和 CO 感測器，通常會在任何時候通知你，而不是響起防盜警報。",
        "intro": "此感測器應如何保護你的家？每個選項下方的那一行，顯示它在每個設防模式下的作用。"
      }
    },
    "zonePolicy": {
      "off": "關",
      "instant": "立即",
      "delay": "{{seconds}} 秒後撤防",
      "unassignedWarning": "沒有區域：在每個設防模式下都啟動，並使用各模式自己的延遲。請在「區域」中選擇一個區域。",
      "autoZone": "{{sensor}} 首次回報時，RUBISE 將其放入了「{{zone}}」區域。",
      "changeZone": "變更區域"
    }
  },
  "history": {
    "title": "警報歷程記錄",
    "subtitle": "事件記錄 · 感測器活動 · 重播",
    "panelFailed": "警報歷程記錄面板載入失敗",
    "loading": "載入中...",
    "failedToLoad": "載入失敗",
    "failedToLoadData": "載入資料失敗",
    "retry": "重試",
    "refresh": "重新整理",
    "csvLabel": "CSV",
    "exportCsv": "匯出 CSV",
    "print": "列印",
    "choosePrint": "選擇要列印的內容",
    "theme": "主題",
    "noDataTitle": "尚無資料",
    "noDataDetail": "隨著警報系統的使用，事件會顯示在這裡。",
    "newActivity": "偵測到新的警報活動",
    "dismiss": "忽略",
    "tabs": {
      "timeline": "時間軸",
      "timelineShort": "時間",
      "alarms": "警報",
      "alarmsShort": "警報",
      "sensors": "感測器",
      "sensorsShort": "感測",
      "users": "使用者",
      "usersShort": "使用者",
      "heatmap": "熱度圖",
      "heatmapShort": "熱度",
      "maintenance": "維護",
      "maintenanceShort": "維護"
    },
    "date": {
      "today": "今天"
    },
    "common": {
      "unknown": "未知",
      "unknownMode": "未知的模式",
      "unknownSensor": "未知的感測器",
      "unknownAction": "未知的動作",
      "eventSingular": "{{count}}個事件",
      "eventPlural": "{{count}}個事件",
      "triggerSingular": "{{count}}次觸發",
      "triggerPlural": "{{count}}次觸發",
      "itemSingular": "{{count}}個相符的項目",
      "itemPlural": "{{count}}個相符的項目",
      "itemForDaySingular": "這一天有{{count}}個相符的項目",
      "itemForDayPlural": "這一天有{{count}}個相符的項目",
      "noEvents": "沒有事件"
    },
    "themes": {
      "light": "淺色",
      "dark": "深色",
      "system": "系統"
    },
    "themeFamilies": {
      "current": "目前的主題",
      "blue": "藍色／預設",
      "noir": "黑夜",
      "red": "紅色",
      "gold": "金色",
      "green": "綠色",
      "pink": "粉紅色",
      "barebones": "極簡"
    },
    "modes": {
      "disarmed": "已撤防",
      "armed_home": "居家",
      "armed_away": "離家",
      "armed_night": "夜間",
      "armed_vacation": "度假",
      "armed_custom_bypass": "自訂略過",
      "triggered": "已觸發",
      "pending": "等待中",
      "arming": "正在設防"
    },
    "contexts": {
      "instant": "立即",
      "triggered": "已觸發"
    },
    "results": {
      "success": "成功",
      "failure": "失敗",
      "blocked": "已封鎖",
      "warn": "警告",
      "cancelled": "已取消"
    },
    "actions": {
      "arm_home": "在家設防",
      "arm_away": "離家設防",
      "arm_night": "夜間設防",
      "arm_vacation": "度假設防",
      "arm_custom_bypass": "自訂略過設防",
      "disarm": "撤防",
      "set_pin": "設定 PIN",
      "set_delays": "設定延遲",
      "failed_pin": "PIN 錯誤",
      "locked_out": "系統鎖定",
      "locked": "已拒絕（系統已鎖定）",
      "command_pin_cancelled": "PIN 輸入已取消",
      "history_purge_recoverable": "歷程記錄已清除",
      "history_cleanup": "歷程記錄清理",
      "history_restore": "歷程記錄已還原",
      "history_recovery_deleted": "還原快照已刪除",
      "history_settings_update": "歷程記錄設定已更新",
      "armed_with_open_sensors": "在感測器開啟的情況下設防",
      "entry_delay_started": "進入延遲已開始",
      "configuration_updated": "設定已更新",
      "configuration_auto_configured": "感測器已自動設定",
      "configuration_created": "設定項目已建立",
      "configuration_deleted": "設定項目已刪除",
      "tag_run": "已使用標籤"
    },
    "timeline": {
      "filters": {
        "trigger": "警報觸發",
        "trigger_event": "已觸發的感測器",
        "sensor": "感測器事件",
        "user": "設防／撤防",
        "system": "系統"
      },
      "types": {
        "trigger": "警報觸發",
        "trigger_event": "已觸發的感測器",
        "sensor": "感測器事件",
        "user": "使用者動作",
        "system": "系統事件"
      },
      "openCalendar": "開啟日曆",
      "calendar": "日曆",
      "noMatchingEvents": "沒有符合目前篩選條件的事件。",
      "replay": "重播",
      "session": "工作階段",
      "details": {
        "mode": "模式",
        "sensor": "感測器",
        "events": "事件",
        "closed": "已關閉",
        "zone": "區域",
        "context": "情境",
        "id": "ID",
        "type": "類型",
        "event": "事件",
        "state": "狀態",
        "time": "時間",
        "user": "使用者",
        "action": "動作",
        "result": "結果",
        "details": "詳細資料"
      }
    },
    "alarms": {
      "noTriggers": "尚未記錄到警報觸發。",
      "noSubEvents": "沒有記錄到子事件。"
    },
    "sensors": {
      "noActivity": "尚未記錄到感測器活動。"
    },
    "users": {
      "noActivity": "尚未記錄到使用者活動。",
      "correctPinLockout": "PIN 正確 - 已執行鎖定",
      "failedAttemptBefore": "輸入正確密碼之前，失敗了{{count}}次",
      "failedAttemptsBefore": "輸入正確密碼之前，失敗了{{count}}次",
      "timestamp": "時間戳記",
      "userId": "使用者 ID",
      "details": "詳細資料",
      "pinEntered": "已輸入 PIN",
      "digits": "{{count}} 位數字",
      "note": "備註",
      "validPinRejected": "有效的 PIN 被拒絕 - 系統鎖定啟動中",
      "unknown": "未知",
      "pinFailures": "PIN 失敗",
      "episode": "第{{number}}次",
      "attemptSingular": "{{count}}次嘗試",
      "attemptPlural": "{{count}}次嘗試",
      "lockedDuration": "已鎖定{{duration}}",
      "noLockout": "沒有鎖定",
      "failedAttempts": "失敗的嘗試",
      "systemLocked": "系統已鎖定",
      "duringLockout": "鎖定期間",
      "correctPin": "PIN 正確",
      "accessRejected": "存取被拒絕",
      "correctPinBadge": "PIN 正確"
    },
    "heatmap": {
      "noData": "沒有可用於熱度圖的感測器資料。",
      "activeSensors": "啟動中的感測器",
      "events": "事件",
      "anomalies": "異常",
      "days": "{{count}} 天",
      "sensor": "感測器",
      "eventSingular": "{{count}}個事件",
      "eventPlural": "{{count}}個事件",
      "noEvents": "沒有事件",
      "anomaly": "異常",
      "lastSeen": "上次出現",
      "avgInterval": "平均間隔",
      "samples": "樣本",
      "pattern": "模式",
      "activeDays": "啟動的天數",
      "totalEvents": "事件總數",
      "stateBreakdown": "狀態細項",
      "lessThanOneDay": "< 1 天",
      "avgDays": "{{count}} 天",
      "inRange": "範圍內 {{count}} 個",
      "activeInRange": "範圍內啟動過的",
      "trackedAnalytics": "已追蹤的分析",
      "hiddenRows": "已隱藏的列",
      "showAllAnalytics": "顯示所有分析列",
      "showAllAnalyticsHelp": "即使感測器在所選範圍內沒有活動，也包含已追蹤的分析列。",
      "hide": "隱藏",
      "hideFromHeatmap": "從熱度圖中隱藏",
      "noActivityInRange": "在所選的 {{days}} 天範圍內，沒有感測器有活動。請使用「顯示所有分析列」，來檢視較舊的已追蹤感測器。",
      "status": {
        "current": "目前",
        "inactive": "未啟動",
        "removed": "已移除",
        "history_only": "僅有歷程記錄",
        "analytics_only": "僅有分析",
        "hidden": "已隱藏"
      }
    },
    "calendar": {
      "previousMonth": "上個月",
      "nextMonth": "下個月",
      "close": "關閉",
      "latest": "最新",
      "activeDaySingular": "本月有{{count}}個啟動的日子",
      "activeDayPlural": "本月有{{count}}個啟動的日子",
      "noActivityThisMonth": "本月沒有活動",
      "jumpHere": "{{date}} - 跳到這裡",
      "weekdays": {
        "su": "日",
        "mo": "一",
        "tu": "二",
        "we": "三",
        "th": "四",
        "fr": "五",
        "sa": "六",
        "mon": "週一",
        "tue": "週二",
        "wed": "週三",
        "thu": "週四",
        "fri": "週五",
        "sat": "週六",
        "sun": "週日"
      }
    },
    "replay": {
      "title": "重播模式",
      "stop": "停止",
      "noEvents": "沒有可重播的事件。"
    },
    "printDialog": {
      "title": "列印{{title}}",
      "description": "在產生列印預覽之前，請選擇要包含的日期和項目類型。",
      "allDays": "所有日期",
      "latest7": "最近 7 天",
      "latest30": "最近 30 天",
      "clearDays": "清除日期",
      "allTypes": "所有{{type}}",
      "clearTypes": "清除{{type}}",
      "daysHelp": "將封存裁剪為你真正想要印在紙上的日期。",
      "typesHelp": "只保留對此報告重要的列類別。",
      "noFilters": "此分頁目前沒有提供額外的列印篩選條件，因此會列印整個檢視。",
      "cancel": "取消",
      "print": "列印",
      "defaultRecentNote": "預設為最近 7 天，讓列印預覽保持輕量。需要完整封存時，請隨時切換為所有日期。",
      "allRowsSummary": "目前分頁的所有列",
      "allDaysSummary": "所有日期",
      "allTypesSummary": "所有項目類型",
      "unableToPrepare": "無法準備列印篩選條件",
      "printFailed": "列印失敗",
      "noDataForView": "此檢視沒有資料。",
      "documentTitle": "警報歷程記錄 - {{title}}",
      "eventLog": "RUBISE Home Alarm 事件記錄",
      "printed": "列印時間 {{time}}",
      "rows": "列數：{{count}}",
      "footer": "由 RUBISE Home Alarm 歷程記錄面板產生。"
    },
    "printDatasets": {
      "timeline": "時間軸",
      "alarms": "警報",
      "sensors": "感測器",
      "users": "使用者",
      "heatmap": "熱度圖（{{days}} 天）",
      "days": "天數",
      "itemTypes": "項目類型",
      "timelineItemTypes": "時間軸項目類型",
      "alarmItemTypes": "警報項目類型",
      "sensorEventTypes": "感測器事件類型",
      "userActionTypes": "使用者動作類型",
      "daysColumns": "天數／欄",
      "sensorStatus": "感測器狀態",
      "triggerSummary": "觸發摘要",
      "anomalySensors": "異常的感測器",
      "activeSensors": "啟動中的感測器",
      "idleSensors": "閒置的感測器",
      "statusAnomaly": "異常",
      "statusActive": "啟動中",
      "statusIdle": "閒置"
    },
    "csv": {
      "ts": "時間戳記",
      "type": "類型",
      "title": "標題",
      "start": "開始",
      "mode": "模式",
      "initialSensor": "最初的感測器",
      "eventTs": "事件時間戳記",
      "eventSensor": "事件感測器",
      "zone": "區域",
      "context": "情境",
      "day": "日",
      "sensorId": "感測器 ID",
      "sensorName": "感測器名稱",
      "sensorType": "感測器類型",
      "event": "事件",
      "state": "狀態",
      "userId": "使用者 ID",
      "userName": "使用者名稱",
      "action": "動作",
      "result": "結果",
      "details": "詳細資料",
      "time": "時間",
      "sensor": "感測器",
      "id": "ID",
      "total": "總計",
      "lastSeen": "上次出現",
      "status": "狀態"
    },
    "maintenance": {
      "title": "歷程記錄維護",
      "description": "清理舊的活動、管理保留期間，並還原最近的維護變更。時間軸仍是主要的歷程記錄檢視。",
      "adminPin": "管理員 PIN",
      "retention": {
        "title": "保留原則",
        "description": "選擇 RUBISE 將可見的歷程記錄和還原快照保留多久。保留期間鎖定為 30 天以上，但安全事件可以用 -1 永久保留。",
        "security": "安全事件的保留天數",
        "foreverHint": "使用 -1 可永久保留安全事件。任何其他的值，都會保留 30 天以上。",
        "sensorActivity": "感測器活動的保留天數",
        "heatmap": "熱度圖分析的保留天數",
        "recovery": "可還原的清除天數",
        "minimumHelp": "最少 30 天。",
        "recoveryHelp": "最少 30 天。還原快照依此保留原則到期，無法在這裡手動刪除。",
        "flushInterval": "每隔（秒）儲存歷程記錄",
        "flushIntervalHelp": "2-60 秒；預設為 10。斷電可能會遺失未儲存的資訊性歷程記錄。安全計數器和回條會立即儲存。",
        "mergeInterval": "每隔（分鐘）合併歷程記錄",
        "mergeIntervalHelp": "1-1440 分鐘；預設為 15。合併期間，日誌的儲存會持續進行。",
        "rfLearningHelp": "這些間隔也適用於 RF 的學習。歷程記錄的保留，不會刪除 RF 的訓練資料。"
      },
      "counts": {
        "visibleEvents": "可見的事件",
        "alarmTriggers": "警報觸發",
        "sensorActivity": "感測器活動",
        "sensorProfiles": "感測器設定檔",
        "visible_events": "可見的事件",
        "activity_days": "活動的天數",
        "activity_events": "活動事件",
        "user_activity_days": "使用者活動的天數",
        "user_events": "使用者事件",
        "alarm_triggers": "警報觸發",
        "alarm_trigger_events": "觸發事件",
        "sensor_stats": "感測器設定檔",
        "activity_sessions": "活動工作階段",
        "heatmap_analytics": "熱度圖分析",
        "security_events": "安全事件",
        "internalDiagnostics": "內部診斷"
      },
      "scopes": {
        "sensorActivity": "感測器活動",
        "sensorActivityHelp": "從時間軸和感測器中，移除舊的感測器活動列。",
        "heatmapAnalytics": "熱度圖分析",
        "heatmapAnalyticsHelp": "從熱度圖中，移除舊的感測器設定檔分析。",
        "securityEvents": "安全事件",
        "securityEventsHelp": "包含警報觸發和使用者／管理員的稽核列。請只在刻意進行維護時使用。"
      },
      "cleanup": {
        "title": "清理助理",
        "description": "清理之前，先預覽舊的記錄。在移除任何東西之前，會先建立還原快照。",
        "olderThan": "移除早於幾天的記錄",
        "securityWarning": "安全歷程記錄對稽核很敏感。只有在你有意清理舊的警報和使用者記錄時，才包含它。",
        "confirmSecurity": "我了解此清理包含安全事件。",
        "olderThanHelp": "最少 14 天。請先預覽，以確認確切會移除什麼。",
        "fullWarning": "此清理會移除目前所有可見的歷程記錄。請只在你刻意想要類似清除的清理時使用。",
        "confirmFull": "我了解此清理會移除目前所有可見的歷程記錄。"
      },
      "purge": {
        "title": "可還原的清除",
        "description": "立即清除可見的歷程記錄，同時在設定的還原期間內保留還原快照。",
        "warning": "這會立即隱藏目前歷程記錄面板的資料。還原快照會被暫時保留，讓你可以從此分頁還原它。",
        "confirm": "我了解這會立即清除可見的歷程記錄。",
        "confirmHelp": "還原快照會一直保持可用，直到保留原則使其到期。",
        "quotaTitle": "每月清除限額",
        "quotaHelp": "{{month}}還剩下{{remaining}}／{{limit}}次可還原的清除。",
        "quotaBlocked": "已達到每月可還原清除的限額。新的清除快照會被封鎖，直到下個月。"
      },
      "preview": {
        "title": "預覽",
        "cutoff": "早於 {{days}} 天的記錄，會影響 {{total}} 個項目。",
        "total": "會影響 {{total}} 個項目。"
      },
      "recovery": {
        "title": "還原快照",
        "description": "快照會在可還原的清除或清理之前建立，並自動到期。",
        "snapshotTitle": "快照 {{id}}",
        "created": "建立於 {{time}}",
        "expires": "到期於 {{time}}",
        "empty": "沒有可用的還原快照。",
        "additiveHelp": "還原是累加式的：它會將還原的列合併回目前的歷程記錄，而不會取代較新的項目。",
        "retentionManagedHelp": "快照只會由保留原則移除，無法從這個維護介面移除。"
      },
      "actions": {
        "saveSettings": "儲存保留設定",
        "previewCleanup": "預覽清理",
        "runCleanup": "執行清理",
        "previewPurge": "預覽清除",
        "purgeVisible": "清除可見的歷程記錄",
        "restoreMerge": "還原並合併",
        "restoreReplace": "還原並取代",
        "deleteSnapshot": "刪除快照",
        "restoreSnapshot": "還原快照"
      },
      "messages": {
        "settingsSaved": "歷程記錄設定已儲存。",
        "purgeComplete": "可見的歷程記錄已清除，且可以還原。",
        "cleanupComplete": "歷程記錄清理已完成。",
        "restoreComplete": "還原快照已還原。",
        "snapshotDeleted": "還原快照已刪除。",
        "heatmapSensorUnhidden": "熱度圖列已還原。"
      },
      "errors": {
        "noHass": "Home Assistant API 尚未就緒。",
        "loadFailed": "載入歷程記錄維護資料失敗。",
        "saveFailed": "儲存歷程記錄設定失敗。",
        "previewFailed": "預覽維護動作失敗。",
        "purgeFailed": "清除可見的歷程記錄失敗。",
        "cleanupFailed": "執行清理失敗。",
        "restoreFailed": "還原還原快照失敗。",
        "deleteFailed": "刪除還原快照失敗。",
        "heatmapDisplayFailed": "更新熱度圖顯示設定失敗。"
      },
      "adminPinAction": "受保護動作的管理員 PIN",
      "adminPinActionHelp": "儲存設定、執行清理、清除可見的歷程記錄，或還原快照時需要。預覽動作不需要 PIN。",
      "pinRequired": "請輸入管理員 PIN，以執行此受保護的動作。",
      "heatmapDisplay": {
        "title": "熱度圖顯示",
        "description": "管理哪些分析列會顯示在熱度圖中，而不刪除歷程記錄或感測器分析。",
        "explanation": "熱度圖現在預設只顯示在所選範圍內有活動的感測器。已隱藏的列只是不顯示；在保留清理將它們移除之前，警報歷程記錄和熱度圖分析仍可使用。",
        "analyticsRetentionHelp": "熱度圖分析的保留，由上方的保留原則控制，與 7／14／30 天的熱度圖檢視範圍無關。",
        "hiddenTitle": "已隱藏的熱度圖列",
        "hiddenEmpty": "沒有隱藏的熱度圖列。",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "取消隱藏"
      }
    },
    "appearancePreview": {
      "alarm": "警報觸發",
      "sensor": "感測器活動",
      "user": "使用者動作",
      "title": "外觀預覽"
    },
    "eventColorModes": {
      "themed": "配合所選的主題",
      "semantic": "保留類別顏色"
    },
    "appearance": "外觀",
    "themeFamily": "色彩主題",
    "navigation": "歷程記錄檢視",
    "eventColors": "事件顏色",
    "search": "搜尋歷程記錄",
    "colorMode": "淺色和深色模式",
    "appearanceDescriptions": {
      "semantic": "保持警報、感測器和使用者各自不同的顏色，讓事件類別能被立即辨識。",
      "themed": "對事件的強調色使用所選的色彩主題，同時保留標籤、圖示和無障礙文字。",
      "family": "變更面板表面、邊框、強調色、圖表和所選的控制項，而不改變事件的含義。"
    },
    "searchPlaceholder": "搜尋名稱、動作、感測器、模式和結果"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 警報已觸發",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 警報已設防",
      "message": "模式：{{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 警報已設防",
      "message": "{{user_name}}已設防 · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 警報已撤防",
      "message": "系統已撤防"
    },
    "alarm_disarmed_by": {
      "title": "🔓 警報已撤防",
      "message": "{{user_name}}已將警報撤防"
    },
    "failed_pin": {
      "title": "⚠️ PIN 嘗試失敗",
      "message": "可能有未經授權的存取"
    },
    "locked_out": {
      "title": "🔒 系統已鎖定",
      "message": "嘗試次數過多。已鎖定{{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS／脅迫警示",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 感測器靜默",
      "message": "{{sensor}}已閒置{{days}}天"
    },
    "sensor_alert": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor}}偵測到活動"
    },
    "sensor_alert_open": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor_name}}被開啟"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor_name}}偵測到移動"
    },
    "sensor_alert_water": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor_name}}偵測到水"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor_name}}偵測到煙霧"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 感測器提醒",
      "message": "{{sensor_name}}偵測到瓦斯"
    },
    "sensor_alert_test": {
      "title": "🧪 測試提醒",
      "message": "{{rule_name}}的測試。警報沒有被觸發。"
    },
    "alarm_still_active": {
      "title": "🚨 警報仍在進行中",
      "message": "警報已持續{{duration_text}}。"
    },
    "alarm_escalation": {
      "title": "警報升級",
      "message": "{{duration_text}}之後，警報仍在進行中。"
    },
    "sos_escalation": {
      "title": "SOS 升級",
      "message": "{{duration_text}}之後，SOS／脅迫事件仍在進行中。"
    },
    "duress_escalation": {
      "title": "SOS 升級",
      "message": "{{duration_text}}之後，SOS／脅迫事件仍在進行中。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 警報已觸發",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 緊急狀況進行中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 緊急狀況進行中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "撤防已被接受",
      "message": "警報已透過通知動作撤防。"
    },
    "alarm_action_disarm_rejected": {
      "title": "撤防被拒絕",
      "message": "無法透過通知動作將警報撤防。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS 已解除",
      "message": "SOS 事件已解除。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS 解除被拒絕",
      "message": "無法解除 SOS 事件。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 已確認",
      "message": "SOS 事件已確認。緊急狀況解決之後，請將它解除。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 確認被拒絕",
      "message": "無法確認 SOS 事件。"
    },
    "notification_action_expired": {
      "title": "動作已過期",
      "message": "此免 PIN 的通知動作已過期。請開啟 RUBISE Home Alarm 查看目前的狀態。"
    },
    "notification_action_no_longer_applies": {
      "title": "動作已不適用",
      "message": "此通知動作已不符合目前的警報或事件狀態。"
    },
    "alarm_still_triggered_reminder": {
      "title": "警報仍在觸發中",
      "message": "警報已被觸發{{duration_text}}。最近的感測器：{{sensor}}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "警報仍在觸發中",
      "message": "警報已被觸發{{duration_text}}。最近的感測器：{{sensor}}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{{incident_id}}已持續{{duration_text}}。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{{incident_id}}已持續{{duration_text}}。"
    },
    "duress_still_active_reminder": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{{incident_id}}已持續{{duration_text}}。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{{incident_id}}已持續{{duration_text}}。"
    },
    "entry_delay_started": {
      "title": "進入延遲已開始",
      "message": "{{alarm_state_label}}期間，{{sensor_name}}被開啟。請在{{remaining_text}}內撤防，以避免警報響起。"
    },
    "entry_delay_started_actionable": {
      "title": "進入延遲已開始",
      "message": "{{alarm_state_label}}期間，{{sensor_name}}被開啟。請在{{remaining_text}}內撤防，以避免警報響起。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "已在進入延遲期間撤防",
      "message": "警報已在進入延遲期間撤防。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "進入延遲的撤防被拒絕",
      "message": "無法在進入延遲期間透過通知動作撤防。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "可使用快速設防",
      "message": "{{departure_entity_name}}已離開家。點擊即可設防：{{mode_label}}。"
    },
    "smart_arm_confirmation": {
      "title": "要設防嗎？",
      "message": "{{rule_name}}要求設防：{{mode_label}}。"
    },
    "phone_departure_arm_success": {
      "title": "警報已設防：{{mode_label}}",
      "message": "在{{departure_subjects}}離開之後，於{{time}}由手機離開完成設防。"
    },
    "phone_departure_arm_blocked": {
      "title": "設防要求未套用",
      "message": "警報已處於設防狀態：{{current_mode}}。請先撤防再重新設防，以變更模式。"
    },
    "phone_departure_arm_failed": {
      "title": "離開設防失敗",
      "message": "離開之後無法要求{{mode_label}}。原因：{{reason_label}}。"
    },
    "phone_departure_arm_skipped": {
      "title": "離開設防已略過",
      "message": "{{profile_name}}沒有要求設防。原因：{{reason_label}}。"
    },
    "arm_request_already_armed": {
      "title": "設防要求未套用",
      "message": "警報已處於設防狀態：{{current_mode}}。請先撤防再重新設防，以變更模式。"
    },
    "sensor_battery_low": {
      "title": "🪫 電量不足",
      "message": "{{sensor}}電量不足"
    },
    "sensor_offline": {
      "title": "📴 感測器離線",
      "message": "{{sensor}}已停止回報"
    },
    "sensor_tamper": {
      "title": "⚠️ 感測器被防拆",
      "message": "{{sensor}}回報被防拆"
    },
    "alarm_action_silence_accepted": {
      "title": "警報器已靜音",
      "message": "警報器已靜音。警報仍處於觸發狀態。"
    },
    "alarm_action_silence_rejected": {
      "title": "警報器未靜音",
      "message": "無法透過通知動作將警報器靜音。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 在感測器開啟的情況下設防",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "卡片大小",
        "description": "為儀表板、平板電腦或壁掛面板，縮放「總覽」警報卡片。",
        "custom": "自訂大小",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS／脅迫顯示",
        "description": "控制智慧警報卡片如何顯示使用中的緊急事件。除非明確啟用，否則靜默脅迫保持隱藏。",
        "showSosIncidents": {
          "label": "顯示 SOS 事件",
          "description": "在卡片上顯示可見的 SOS 或大聲緊急求助事件。"
        },
        "showDuressIncidents": {
          "label": "顯示脅迫事件",
          "description": "在此卡片上顯示靜默脅迫事件。共用或公開的儀表板請保持關閉。"
        },
        "showButton": {
          "label": "顯示可見的 SOS 按鈕",
          "description": "新增一個長按確認的 SOS 按鈕。預設為停用，以避免意外的緊急動作。"
        },
        "holdSeconds": {
          "label": "SOS 按鈕長按時間",
          "description": "在確認出現之前，必須長按可見的 SOS 按鈕多久。"
        },
        "showAcknowledge": {
          "label": "顯示確認動作",
          "description": "在後端原則允許時，讓卡片可以確認使用中的事件。"
        },
        "showClear": {
          "label": "顯示解除動作",
          "description": "在後端原則允許時，讓卡片可以解除使用中的事件。"
        }
      }
    },
    "editor": {
      "size": "卡片大小",
      "custom": "自訂",
      "customSize": "自訂大小",
      "theme": "主題",
      "matchThemeElements": "讓控制項配合主題",
      "themeGlow": "主題光暈",
      "everyday": "日常",
      "appearance": "外觀",
      "changed": "已變更",
      "showHeaderIcon": "顯示標頭圖示",
      "pinTakeoverEnabled": "PIN 確認畫面",
      "pinTakeoverTimeout": "PIN 確認逾時",
      "keypadButtonSize": "鍵盤按鈕大小",
      "keypadDensity": "鍵盤間距",
      "advancedKeypad": "鍵盤選項",
      "keypadMode": "鍵盤行為",
      "activeSensorLimit": "顯示的啟動中感測器數",
      "recentActivityLimit": "顯示的最近活動數",
      "general": "一般",
      "entity": "實體",
      "name": "名稱",
      "content": "內容",
      "keypadPin": "鍵盤和 PIN",
      "feedback": "回饋"
    },
    "keypad": {
      "size": {
        "auto": "自動",
        "small": "小",
        "medium": "中",
        "large": "大",
        "xl": "特大",
        "custom": "自訂"
      },
      "density": {
        "compact": "緊湊",
        "balanced": "均衡",
        "comfortable": "寬鬆"
      }
    },
    "takeover": {
      "title": "確認指令",
      "prompt": "請輸入有效的 PIN，以確認{{action}}。",
      "cancel": "取消",
      "ok": "確定",
      "timeout": "{{seconds}}秒後取消",
      "accepted": "指令已接受",
      "cancelled": "PIN 輸入已取消",
      "expired": "PIN 輸入已逾時",
      "invalidPin": "無效的 PIN",
      "lockedOut": "已鎖定",
      "commandRejected": "指令被拒絕"
    },
    "layouts": {
      "monitorLabel": "感測器監控",
      "recentCount": "{{count}}個最近"
    },
    "sos": {
      "title": "SOS 事件進行中",
      "duressTitle": "緊急事件進行中",
      "active": "進行中",
      "acknowledged": "已確認",
      "activeFor": "已持續{{time}}",
      "source": "來源：{{source}}",
      "acknowledge": "確認",
      "acknowledgeWithPin": "以 PIN 確認",
      "clear": "解除",
      "clearWithPin": "以 PIN 解除",
      "acknowledgeCommand": "確認 SOS 事件",
      "clearCommand": "解除 SOS 事件",
      "noActiveIncident": "沒有進行中的 SOS 事件",
      "button": "SOS",
      "buttonAria": "長按以啟動 SOS 緊急求助",
      "buttonHold": "長按{{seconds}}秒",
      "behaviors": {
        "silent_duress": "靜默脅迫",
        "silent_disarm": "靜默脅迫",
        "loud_panic": "大聲緊急求助",
        "incident_only": "僅事件",
        "trigger_alarm": "觸發警報",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "最近活動：",
      "lastActivityShortLabel": "最近："
    },
    "more": {
      "showAll": "顯示全部",
      "back": "返回",
      "close": "關閉",
      "recentActivityTitle": "最近活動",
      "activeSensorsTitle": "啟動中的感測器",
      "count": "{{count}}個項目"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "活動時間",
        "elapsed": "多久之前",
        "clock": "時鐘時間",
        "both": "兩者"
      },
      "moreViewMode": {
        "label": "更多詳細資料檢視",
        "takeover": "卡片畫面",
        "dialog": "彈出視窗"
      },
      "iconUrl": {
        "label": "自訂圖示 URL",
        "description": "圖片 URL（選填）。如果無法使用，則使用 RUBISE 標誌。"
      },
      "hiddenAction": {
        "title": "隱藏動作",
        "enabled": "啟用隱藏動作",
        "description": "可選的隱藏手勢，用於緊急／SOS 動作，而無需顯示可見的 SOS 按鈕。",
        "gesture": "手勢",
        "gestures": {
          "disabled": "已停用",
          "cornerTopLeft": "長按左上角",
          "cornerTopRight": "長按右上角",
          "cornerBottomLeft": "長按左下角",
          "cornerBottomRight": "長按右下角",
          "holdDisarm": "長按「撤防」",
          "holdPinButton": "長按鍵盤按鈕"
        },
        "holdSeconds": "長按時間",
        "pinButton": "鍵盤按鈕",
        "confirm": "需要確認",
        "disarmWarning": "如果「撤防」會開啟 PIN 確認，請將鍵盤按鈕手勢設定為備用方式。"
      }
    },
    "hiddenAction": {
      "ready": "動作已就緒",
      "confirm": "確認",
      "cancel": "取消",
      "sent": "動作已送出",
      "failed": "動作失敗",
      "prompt": "請確認此動作，或取消。"
    },
    "credentialAuth": {
      "ready": "{{user}}已通過驗證",
      "nextAction": "下一次允許的設防或撤防動作，會使用此憑證。"
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "智慧 RUBISE Home Alarm 卡片",
      "description": "請先註冊 RUBISE 自訂卡片資源，然後重新啟動或重新載入 Home Assistant，再將卡片新增到儀表板。",
      "resource": {
        "title": "卡片資源",
        "register": "註冊智慧卡片資源",
        "check": "檢查資源",
        "installed": "已安裝",
        "missing": "缺少",
        "reloadRequired": "已註冊",
        "manualRequired": "需要手動設定",
        "unknown": "未知",
        "registered": "已註冊",
        "refreshNotice": "資源已註冊。請在儀表板編輯器中新增 RUBISE 卡片之前，重新啟動或重新載入 Home Assistant。",
        "reloadNotice": "請在儀表板編輯器中新增 RUBISE 卡片之前，重新啟動或重新載入 Home Assistant。",
        "refreshHelp": "如果卡片沒有出現在卡片選擇器中，請重新啟動或重新載入 Home Assistant，然後重新開啟儀表板編輯器。",
        "refreshButton": "重新載入 Home Assistant",
        "refreshConfirm": "現在要重新載入 Home Assistant 嗎？尚未儲存的儀表板編輯內容可能會遺失。"
      },
      "suggestions": {
        "title": "設定建議",
        "expert": {
          "title": "進階",
          "description": "註冊卡片資源，然後手動將卡片新增到任何儀表板。"
        },
        "recommended": {
          "title": "建議",
          "description": "將 RUBISE 智慧卡片當作你的主要警報卡片。註冊資源之後，請手動將它新增到「總覽」。如果你只想要一張可見的卡片，可以自行移除或隱藏預設的 Home Assistant 警報卡片。"
        },
        "compatibility": {
          "title": "相容性",
          "description": "兩張卡片都使用。保持預設的 Home Assistant 警報卡片可見，並在它旁邊新增 RUBISE 智慧卡片。"
        }
      },
      "manual": {
        "title": "手動卡片設定",
        "subtitle": "供進階／手動設定使用的資源 URL 和 YAML 範例。",
        "resourceUrl": "資源 URL",
        "resourceType": "資源類型",
        "module": "JavaScript 模組",
        "cardYaml": "卡片 YAML",
        "copyResource": "複製資源 URL",
        "copyYaml": "複製卡片 YAML",
        "copied": "已複製"
      }
    },
    "header": {
      "title": "警報卡片",
      "description": "請註冊 RUBISE 卡片資源，重新啟動或重新載入 Home Assistant，然後從儀表板卡片編輯器新增並設定每張 RUBISE 卡片。",
      "guidance": "每張儀表板卡片都可以有自己的版面配置、大小、主題、鍵盤行為和感測器顯示。每張卡片各自的設定優先。"
    }
  },
  "notificationsHelp": {
    "tab": "說明",
    "copy": "複製",
    "sections": {
      "rules": "規則",
      "groups": "群組",
      "general": "一般",
      "devices": "裝置",
      "escalation": "升級",
      "quickSetup": "完整設定",
      "editor": "訊息編輯器",
      "testing": "測試檢查清單",
      "troubleshooting": "疑難排解",
      "history": "通知歷程記錄",
      "security": "隱私與安全",
      "overview": "通知如何運作",
      "actionable": "可操作的通知",
      "reminders": "仍在觸發中的提醒",
      "transports": "目標類型與相容性"
    },
    "copied": "已複製",
    "historyResults": {
      "failed": {
        "title": "失敗",
        "description": "RUBISE 嘗試了該要求，但它失敗或逾時。說明內容已經過清理。"
      },
      "skipped": {
        "title": "已略過",
        "description": "RUBISE 刻意沒有提交此目的地，因為它已被停用、為空、被篩選、被去除重複，或被取代。"
      },
      "pending": {
        "title": "待處理",
        "description": "要求已開始，但尚無最終的服務結果。"
      },
      "accepted": {
        "title": "已接受",
        "description": "Home Assistant 完成了 notify 服務的呼叫。這並不能證明手機有顯示，或有人閱讀。"
      },
      "interrupted": {
        "title": "已中斷",
        "description": "RUBISE 在得知結果之前，已重新啟動或重新載入。"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant 事件",
      "openRubiseTitle": "開啟 RUBISE",
      "placeholderTitle": "預留位置",
      "groupsPurposeTitle": "為什麼使用群組",
      "ruleSeverityTitle": "事件嚴重程度",
      "timerModeTitle": "計時器提醒",
      "alarmEscalationTitle": "警報升級",
      "severityTitle": "嚴重程度行為",
      "escalationTargetsTitle": "額外的目標",
      "actionableOptionalTitle": "設計上為選用",
      "compatibilityTitle": "相容模式",
      "clearReplaceTitle": "先清除再取代",
      "languageTemplatesTitle": "語言範本",
      "rulesPurposeTitle": "事件路由規則",
      "generalEnableTitle": "啟用通知",
      "groupResolutionTitle": "每個裝置的展開",
      "activityGatedTitle": "需要新的活動",
      "replaceIncidentTitle": "依事件取代",
      "deviceLanguageTitle": "通知語言",
      "platformTitle": "平台功能",
      "sosActionsTitle": "SOS 事件動作",
      "currentRegistryTitle": "目前的事件註冊表",
      "noPinActionsTitle": "免 PIN 的動作",
      "validationTitle": "預覽與驗證",
      "historyRetentionTitle": "保留與清除",
      "generalShortcutsTitle": "設定捷徑",
      "writingTitle": "撰寫有用的訊息",
      "emptyGroupTitle": "空的或已停用的群組",
      "reminderRepeatTitle": "重複與最大次數",
      "defaultModeTitle": "預設的通知模式",
      "deliveryOrderTitle": "行為解析順序",
      "deviceTemplatesTitle": "裝置專屬的範本",
      "sharedEngineTitle": "一個共用的送達引擎",
      "volumeOverrideTitle": "音量與裝置覆寫",
      "reminderEscalationTitle": "提醒與升級的比較",
      "sosEscalationTitle": "SOS 與脅迫升級",
      "editorDeliveryTitle": "送達行為覆寫",
      "historyGroupsTitle": "群組與解析出的裝置",
      "historyDismissedTitle": "已接收與已清除的事件",
      "historyPrivacyTitle": "訊息預覽與隱私",
      "earlyActivityTitle": "間隔之前的活動",
      "disarmActionTitle": "撤防與 PIN 驗證",
      "receiptTitle": "Companion 回條原則",
      "ruleTemplateDifferenceTitle": "路由規則與範本的比較",
      "durableActionsTitle": "持久的、受 PIN 保護的動作",
      "deliveryKeysTitle": "可用的送達行為金鑰",
      "ruleTargetsTitle": "目標與重複保護",
      "deviceIdentityTitle": "目標身分與傳輸",
      "editorReceiptTitle": "回條原則覆寫",
      "groupHistoryTitle": "設定變更之後的歷程記錄",
      "receiptKeysTitle": "可用的回條原則金鑰",
      "historyReceiptsTitle": "服務接受與回條的比較",
      "deviceLanguageBody": "每個裝置都可以獨立於面板語言，接收自己的語言。",
      "compatibilityBody": "對取代支援有限的裝置，分別傳送生命週期的訊息。",
      "groupsPurposeBody": "群組提供可重複使用的收件人集合，例如管理員或緊急聯絡人。",
      "historyGroupsBody": "群組傳送會為每個解析出的裝置，建立一筆記錄，並保留原始的路由。",
      "escalationTargetsBody": "升級目標會在延遲之後被聯絡，而且不會取代立即的事件目標。",
      "openRubiseBody": "「開啟 RUBISE」會導覽到相關的面板。它本身不會改變警報或事件的狀態。",
      "activityGatedBody": "只有在警報仍處於觸發狀態，且出現符合條件的新感測器活動之後，才會傳送提醒。",
      "ruleSeverityBody": "除非存在更具體的事件或訊息編輯器覆寫，否則嚴重程度會影響裝置的行為。",
      "actionableOptionalBody": "通知可以只保持資訊性。請只在適合遠端控制的地方，啟用動作。",
      "templateFallbackDiagram": "裝置覆寫\n  -> 語言事件覆寫\n  -> 基礎事件範本\n  -> 安全的內建備援",
      "escalationEventBody": "選用的事件，讓進階的自動化可以作出反應。請使用穩定的名稱，並避免在酬載中放入機密資料。",
      "sosActionsBody": "SOS 的確認或解除動作，使用事件控制原則和已設定的授權路徑。",
      "clearReplaceBody": "在傳送較新的階段之前，先清除先前的顯示，而不使持久的動作或歷程記錄失效。",
      "deviceTemplatesBody": "裝置覆寫可以讓單一端點專用化。請讓覆寫保持少量，使共用的措辭易於維護。",
      "ruleTemplateDifferenceBody": "規則回答誰會收到事件。訊息編輯器回答他們會看到什麼，並可以覆寫送達行為。",
      "rulesPurposeBody": "規則決定哪些裝置或群組會收到每個結構化的事件。它們不會比對轉譯後的訊息標題。",
      "disarmActionBody": "受 PIN 保護的「撤防」會開啟安全的 RUBISE 流程。PIN 絕不會儲存在範本或通知歷程記錄中。",
      "validationBody": "預覽每種語言，並測試預期的裝置、長名稱、動作標籤、嚴重程度、行為和回條。",
      "historyRetentionBody": "清除只會移除通知的送達記錄，不會移除警報歷程記錄、SOS 歷程記錄、設定或事件。",
      "noPinActionsBody": "免 PIN 的動作，需要明確的設定和有限的範圍；它們不得成為可重複使用的永久控制項。",
      "replaceIncidentBody": "較高的生命週期階段，可以在視覺上取代較早的階段。「警報已觸發」必須比「進入延遲」更新。",
      "escalationSafety": "升級可以通知額外的人，或洩漏 SOS 狀態。請測試延遲、重複限制、收件人和監聽者。",
      "historyDismissedBody": "支援的已接收和已清除時間戳記，是裝置互動的證據。「已清除」可能表示被忽略或被取代。",
      "groupHistoryBody": "歷程記錄會在其保留期間內，保存安全的目的地和群組名稱快照，而不保留服務憑證。",
      "placeholderBody": "只使用為該事件列出的預留位置。請測試缺少的選用情境，而不是悄悄地插入不相關的資料。",
      "quickSetupIntro": "請依序完成這些步驟，以獲得可預期的首次設定。在加入升級或裝置覆寫之前，先測試每一層。",
      "alarmEscalationBody": "為未解決的警報，設定延遲、嚴重程度、額外的目標、選用的事件、重複間隔和最大重複次數。",
      "sosEscalationBody": "SOS 升級是獨立的。靜默脅迫可能會洩漏緊急狀態，因此請選擇受信任的目標，並測試工作流程。",
      "editorDeliveryBody": "「繼承」保持一般的行為。明確的「靜音」、「震動」或「聲音」會覆寫該事件範本，並記錄在歷程記錄中。",
      "escalationIntro": "只有在警報或 SOS 事件於其延遲之後仍未解決時，升級才會執行。立即的目標會先收到通知。",
      "testingIntro": "從簡單的送達，一路測試到生命週期的行為。基本的測試，並不能證明警報的路由、覆寫、動作或回條。",
      "emptyGroupBody": "沒有已啟用目的地的群組，無法送達。RUBISE 會記錄安全的略過結果，不會自創備援收件人。",
      "historyIntro": "通知歷程記錄是短期保留的操作記錄，說明 RUBISE 為什麼選擇某個目的地，以及它能驗證什麼。",
      "deviceIdentityBody": "請為端點選擇確切被探索到的目標或識別碼。易記的 RUBISE 名稱只是標籤；送達使用的是已儲存的目標類型和傳輸識別碼。",
      "severityBody": "資訊、警告、嚴重和緊急，可以解析為靜音、震動或聲音。明確的訊息編輯器覆寫優先。",
      "generalShortcutsBody": "使用「一般」的捷徑，直接前往相關的設定。切換分頁會保留「通知」已持有的草稿值。",
      "reminderRepeatBody": "重複的時間控制之後的提醒。最大次數會限制傳送；在介面有說明該行為的地方，設為零可以持續到問題解決。",
      "actionableIntro": "可操作的通知，會新增「撤防」或「開啟 RUBISE」這類指令。要求仍會通過 RUBISE 的授權和狀態檢查。",
      "timerModeBody": "當不需要新的活動時，會依設定的間隔提醒。訊息的重點仍是警報已被觸發多久。",
      "actionSecurityWarning": "請將可操作的通知，視為遙控器。請優先使用 PIN 保護、受信任的裝置，以及所需的最小權限動作集合。",
      "languageTemplatesBody": "一次編輯一個事件和一種語言。裝置語言會選擇轉譯所用的目錄，而缺少的自訂文字，會依循備援鏈。",
      "reminderEscalationBody": "提醒讓目前的收件人保持知情。升級可以在另一段延遲之後，聯絡額外的收件人，或觸發自動化事件。",
      "writingBody": "以生命週期的事實開頭，然後是來源和時間。對於提醒，警報的持續時間是主要資訊，而感測器活動是輔助的情境。",
      "historyReceiptsBody": "「已接受」表示 Home Assistant 完成了服務呼叫。「Companion 已確認」表示收到了關聯的應用程式事件。兩者都不能證明有人閱讀。",
      "platformBody": "Android 和 iOS 在通道、取代、回條和動作方面有所不同。RUBISE 會套用支援的安全欄位，同時保持路由一致。",
      "editorIntro": "訊息編輯器可以自訂已註冊事件的標題、內文、行為、回條原則和動作，而不改變路由規則。",
      "earlyActivityBody": "活動可能在提醒到期之前被觀察到。引擎會等待設定的時間閘門，而不是傳送失控的重複訊息。",
      "editorReceiptBody": "「繼承」使用裝置的原則。「要求回條」會向支援的 Companion 應用程式，索取關聯事件。「不要求」則避免等待。",
      "globalDisableWarning": "停用通知可能會移除遠端的警告和控制路徑。依賴此設定之前，請獨立驗證本機的警報器和面板。",
      "overrideWarning": "聲音或音量覆寫，可能會繞過手機通常的音量或專注模式的預期。請將它保留給刻意設定的緊急路徑，並測試每個裝置。",
      "durableActionsBody": "較新的通知或視覺上的取代，不會使較舊的、受 PIN 保護的動作失效。由有效的 PIN 和目前的狀態，決定結果。",
      "volumeOverrideBody": "平台覆寫酬載，可以針對所選的嚴重程度，繞過手機一般的聲音行為。支援情況依作業系統和應用程式版本而不同。",
      "securityIntro": "通知可能暴露家庭的狀態，並提供遠端控制。請對收件人、動作、預覽和緊急覆寫，套用最小權限原則。",
      "historyPrivacyBody": "預覽的儲存預設為關閉。PIN、動作權杖、憑證、標籤 ID、座標、服務機密和原始酬載，絕不能被儲存。",
      "deliveryOrderBody": "RUBISE 先解析明確的訊息編輯器覆寫，然後是事件和警報串流的原則，接著是嚴重程度行為，最後是裝置的預設值。",
      "remindersIntro": "「仍在觸發中的提醒」回報警報仍處於「已觸發」。它們與最初的「警報已觸發」通知，以及僅限感測器的提醒是分開的。",
      "ruleTargetsBody": "只選擇需要該事件的收件人。直接的裝置和群組可能會解析到同一個端點；路由會依事件和目的地套用重複保護。",
      "groupResolutionBody": "在傳送時，群組會展開為已啟用的裝置。每個目的地都會收到自己的語言、行為、服務呼叫和歷程記錄，同時保留群組的路由。",
      "defaultModeBody": "警報觸發的事件，以及沒有更具體行為的事件，使用裝置的預設值。嚴重程度標籤用於分類其他事件，不會取代警報串流的預設值。",
      "currentRegistryBody": "執行中的系統回報，已註冊{{count}}個通知事件定義。顯示技術 ID，是為了自動化和疑難排解；一般訊息使用已翻譯的標籤。",
      "receiptBody": "Home Assistant 接受，只證明 notify 呼叫已完成。支援的 Companion 應用程式，之後可能會發出已接收或已清除的事件。這些是應用程式的訊號，不能證明有人讀了訊息。",
      "devicesIntro": "通知裝置是由具類型的 Home Assistant 傳輸通道支援的 RUBISE 目的地。它獨立於其易記標籤，儲存語言、預設行為、嚴重程度行為、回條原則、平台中繼資料和功能。",
      "entryTriggeredBoundary": "進入延遲只是觸發前的警告。如果警報轉換為「已觸發」，RUBISE 會獨立建立並路由「警報已觸發」。進入延遲絕不能抑制它或取代它。",
      "generalEnableBody": "全域開關控制 RUBISE 的通知派送。將它關閉會暫停一般的傳送，但不會變更警報狀態、事件、規則、裝置記錄，或在其他地方建立的 Home Assistant 通知。",
      "overviewIntro": "RUBISE 會建立結構化的事件、解析規則和目標、轉譯出正確的語言和範本、套用送達行為、要求 Home Assistant 呼叫每個 notify 服務，並為每個解析出的裝置，記錄一筆送達結果。",
      "pipelineDiagram": "RUBISE 事件\n  -> 事件設定與路由規則\n  -> 群組與裝置的解析\n  -> 語言與訊息範本\n  -> 嚴重程度與送達行為\n  -> Home Assistant notify 服務\n  -> 選用的 Companion 回條\n  -> 通知歷程記錄",
      "sharedEngineBody": "警報生命週期、SOS、感測器提醒、提醒、升級、臨時存取、手機離開、系統訊息和測試傳送，都使用相同的裝置、群組、行為、語言和歷程記錄模型。歷程記錄寫入失敗，絕不能阻擋警報或 SOS 通知。",
      "mobileAppTransportTitle": "行動應用程式",
      "html5TransportTitle": "瀏覽器推播（HTML5）",
      "notifyEntityTransportTitle": "Notify 實體",
      "legacyTransportTitle": "舊版 notify 服務",
      "eventOutputTransportTitle": "事件輸出",
      "transportDiscoveryTitle": "探索與所有權",
      "capabilityNegotiationTitle": "具備功能感知的送達",
      "transportReceiptTitle": "接受與回條的限制",
      "legacyTransportBody": "為不提供 notify 實體的整合，呼叫明確設定的 notify 服務。這保持了相容性，但服務專屬的選項，不會被視為可攜的功能。",
      "transportsIntro": "RUBISE 將多種 Home Assistant 通知傳輸通道，標準化為一個路由模型。目標類型決定有哪些送達功能可用；不支援的功能會被省略，而不是被猜測。",
      "mobileAppTransportBody": "呼叫由 Companion 應用程式註冊所擁有的 notify.mobile_app_* 服務。這是功能最豐富的目標類型，可能支援可操作的按鈕、Android 或 iOS 的送達選項、取代行為，以及 Companion 的回條事件。",
      "transportDiscoveryBody": "探索在可用時，使用 Home Assistant 的註冊表和服務中繼資料。請手動檢查含糊的候選項；RUBISE 不得依模糊的名稱比對來指派所有權，也不得悄悄地將目標重新導向到另一個家庭裝置。",
      "notifyEntityTransportBody": "透過 Home Assistant 支援的 notify 動作，呼叫被探索到的 notify.* 實體。功能取決於擁有該實體的整合，因此除非宣告了更豐富的支援，否則 RUBISE 會傳送可攜的標題和訊息封包。",
      "html5TransportBody": "對已註冊的瀏覽器，使用 Home Assistant 的 HTML5 推播。瀏覽器的權限、背景的限制和訂閱的健康狀態，都會影響送達。如果註冊已過期，請再次註冊該瀏覽器、重新載入 HTML5 Push Notifications、重新檢查，並在出現新的端點時取代已儲存的端點。RUBISE 會保留穩定的目標及其路由。不會假設有僅限行動裝置的動作、平台通道和 Companion 回條確認。",
      "capabilityNegotiationBody": "只有在目標宣告支援時，才會套用動作、回條要求、聲音覆寫、平台酬載和取代的中繼資料。語言、範本、群組、規則和歷程記錄，對每種目標類型都是共通的。",
      "eventOutputTransportBody": "觸發帶有有界限、有版本的通知封包的 Home Assistant 事件。它是為自動化和相容性橋接而設計的，不是裝置送達的證明。直接和共用的事件模式，加上標準或最簡的預設，控制路由和詳細程度。",
      "eventOutputPrivacyHelp": "事件輸出可以將轉譯後的通知和警報情境，提供給自動化。請盡可能使用最簡輸出、驗證結構描述的版本，並只轉送必要的欄位。RUBISE 絕不會在標準封包中，包含 PIN、動作權杖、憑證機密或原始的位置座標。",
      "transportReceiptBody": "「已接受」表示 Home Assistant 完成了服務或動作呼叫。支援的 Companion 目標，之後可能會確認應用程式的回條，而支援的 HTML5 瀏覽器，可能會發出已接收、已點擊或已關閉的回呼。其他 notify 實體、舊版服務和事件輸出，可能沒有可比的裝置端回條，因此歷程記錄不得將它們稱為已送達或已閱讀。"
    },
    "context": {
      "open": "開啟{{section}}說明",
      "description": "需要此區段的指引嗎？無需離開「通知」，即可開啟相符的主題。"
    },
    "tests": {
      "group": {
        "title": "群組展開",
        "description": "確認每個解析出的裝置，都有一筆歷程記錄結果。"
      },
      "severity": {
        "title": "嚴重程度行為",
        "description": "測試資訊、警告、嚴重和緊急的對應。"
      },
      "editor": {
        "title": "範本備援",
        "description": "測試語言、長標籤、缺少的情境和行為覆寫。"
      },
      "actionable": {
        "title": "動作授權",
        "description": "測試有效和無效的 PIN、狀態拒絕、持久的較舊動作，以及事件控制。"
      },
      "basic": {
        "title": "基本的裝置送達",
        "description": "向每個已設定的裝置，傳送一則一般的測試。"
      },
      "reminder": {
        "title": "仍在觸發中的提醒",
        "description": "驗證時間、活動閘控、以警報為重點的措辭，以及停止的行為。"
      },
      "override": {
        "title": "聲音與音量覆寫",
        "description": "在真實的手機上，搭配其專注模式和音量設定，驗證緊急事件。"
      },
      "escalation": {
        "title": "升級延遲與重複",
        "description": "驗證額外的目標、事件觸發、間隔和最大次數。"
      },
      "lifecycle": {
        "title": "進入延遲到警報已觸發",
        "description": "讓進入延遲到期，並驗證有一則獨立的「警報已觸發」通知和歷程記錄。"
      },
      "receipt": {
        "title": "回條關聯",
        "description": "驗證支援的已接收或已清除事件，是否對應到正確的列；缺少的回條仍然是未知。"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "沒有傳送任何東西",
        "description": "請檢查全域開關、事件規則、裝置、notify 服務、群組成員，以及略過的歷程記錄。"
      },
      "actionRejected": {
        "title": "動作被拒絕",
        "description": "請檢查 PIN 授權、鎖定、目前的狀態、權限和免 PIN 的範圍。"
      },
      "noSound": {
        "title": "手機保持靜音",
        "description": "請檢查解析出的行為、嚴重程度的對應、通道、專注模式、音量和平台的限制。"
      },
      "olderAction": {
        "title": "較舊的動作仍然有效",
        "description": "對於持久的、受 PIN 保護的動作，這是預期的；由有效的 PIN 和目前的狀態決定結果。"
      },
      "overrideMissing": {
        "title": "音量覆寫沒有套用",
        "description": "請驗證所選的嚴重程度、有效的「聲音」行為、平台支援，以及歷程記錄的詳細資料。"
      },
      "editorOverride": {
        "title": "訊息編輯器的行為不同",
        "description": "明確的事件覆寫優先於裝置預設值。選擇「繼承」可恢復一般的解析。"
      },
      "partialGroup": {
        "title": "只有部分的群組成員收到",
        "description": "依群組篩選，並比較每個裝置是否已停用、已略過、失敗或不支援。"
      },
      "actionsMissing": {
        "title": "通知動作遺失",
        "description": "請確認該事件和裝置支援動作，且傳送使用的是可操作的路徑。"
      },
      "receiptMissing": {
        "title": "沒有出現 Companion 回條",
        "description": "支援情況各異。請確認已要求回條，並檢查未對應的診斷資訊。沒有出現是未知，而不是失敗的證明。"
      },
      "triggerMissing": {
        "title": "進入延遲出現了，但警報已觸發沒有",
        "description": "請確認警報已進入「已觸發」，且「警報已觸發」已啟用並已設定路由。進入延遲絕不是替代品。"
      },
      "acceptedNotReceived": {
        "title": "歷程記錄顯示「已接受」，但手機沒有顯示",
        "description": "「已接受」只表示 Home Assistant 接受了該呼叫。請檢查網路、應用程式註冊、作業系統的限制、通道和權限。"
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "傳送基本測試",
        "description": "確認 Home Assistant 接受服務呼叫，且預期的端點有收到。"
      },
      "rules": {
        "title": "指派事件規則",
        "description": "為已註冊的事件，選擇收件人和嚴重程度。"
      },
      "editor": {
        "title": "自訂訊息",
        "description": "預覽翻譯、預留位置、行為、回條原則和動作。"
      },
      "reminders": {
        "title": "設定提醒",
        "description": "選擇僅計時器，或活動閘控、重複時間和限制。"
      },
      "configureDevice": {
        "title": "設定每個裝置",
        "description": "設定語言、預設模式、嚴重程度行為、回條原則，以及必要的平台覆寫。"
      },
      "groups": {
        "title": "建立收件人群組",
        "description": "建立可重複使用的群組，並確認每個成員都已啟用。"
      },
      "discover": {
        "title": "探索或新增裝置",
        "description": "註冊每個預期的 notify 服務，並為它取一個清楚的名稱。"
      },
      "actionable": {
        "title": "啟用必要的動作",
        "description": "優先使用受 PIN 保護的動作，並同時測試被拒絕和成功的情況。"
      },
      "escalation": {
        "title": "謹慎地新增升級",
        "description": "選擇延遲的額外目標、選用的事件，以及有界限的重複。"
      },
      "history": {
        "title": "驗證通知歷程記錄",
        "description": "檢查每個裝置的嘗試、路由、接受、回條、失敗和略過。"
      },
      "enable": {
        "title": "啟用通知送達",
        "description": "開啟「通知」，並確認 Home Assistant 的 notify 服務可用。"
      }
    },
    "title": "通知說明",
    "tableOfContents": "通知說明主題",
    "copyAria": "將範例複製到剪貼簿",
    "unavailable": "通知說明暫時無法使用。",
    "deliveryUnaffected": "通知的設定和送達仍然可用。",
    "security": {
      "coordinates": "通知及其歷程記錄，不得儲存 GPS 座標或追蹤器酬載。",
      "receipts": "Companion 回條確認的是一個相關聯的應用程式事件，而不是有人讀過或理解了訊息。",
      "tokens": "動作簽章、webhook URL、服務憑證和原始酬載，不會出現在面向使用者的歷程記錄和說明中繼資料中。",
      "sharedDevices": "請檢查共用的平板、群組、升級目標和預覽，因為訊息可能洩漏家庭和安全資訊。",
      "pin": "PIN 只會透過安全的警報或事件流程進行驗證，絕不屬於範本、預覽、歷程記錄或診斷資訊。"
    },
    "readOnly": "本指南為唯讀。開啟它不會儲存設定、捨棄草稿或傳送通知。",
    "metadataUnavailable": "無法載入即時的通知註冊表。設定指南仍然可用，但技術清單可能不完整。",
    "introduction": "從路由到裝置的回條，設定、測試並疑難排解 RUBISE 的通知。本指南依循目前的通知引擎。"
  },
  "credentialManager": {
    "title": "憑證管理",
    "tabs": {
      "credentials": "憑證",
      "help": "說明",
      "readers": "讀卡機"
    },
    "actions": {
      "activity": "活動",
      "test": "測試",
      "add": "新增憑證",
      "close": "關閉",
      "next": "下一個",
      "previous": "上一個",
      "addOverride": "新增覆寫",
      "removeSource": "移除來源",
      "applyFilters": "套用篩選條件",
      "runSafeTest": "執行安全測試",
      "removeOverride": "移除覆寫",
      "enroll": "錄入憑證",
      "forgetReader": "忘記過期的讀卡機",
      "configureBehavior": "設定讀卡機行為",
      "configureSource": "設定或移除來源",
      "clearAll": "全部清除",
      "cleanupNow": "立即清理",
      "deleteFiltered": "刪除已篩選的項目",
      "enableReader": "啟用讀卡機",
      "disableReader": "停用讀卡機",
      "restoreReader": "還原讀卡機",
      "configureDefault": "設定預設值",
      "addTag": "新增標籤或指紋"
    },
    "labels": {
      "active": "啟動中",
      "signed_out": "已登出",
      "disabled": "已停用",
      "removed": "已移除",
      "unavailable": "無法使用",
      "event": "事件",
      "result": "結果",
      "allUsers": "所有使用者",
      "allCredentials": "所有憑證",
      "allReaders": "所有讀卡機",
      "chooseCredential": "選擇憑證",
      "chooseReader": "選擇讀卡機",
      "unknownReader": "未知的讀卡機",
      "reader": "讀卡機",
      "orphaned": "孤立",
      "replaced": "已取代",
      "credential": "憑證",
      "unknownUser": "未知的使用者",
      "securityCapability": "安全能力",
      "additionalVerification": "額外驗證",
      "review": "檢查",
      "user": "使用者",
      "label": "標籤"
    },
    "behavior": {
      "identifyOnly": "僅辨識",
      "directAction": "直接動作",
      "singleAction": "單一動作",
      "inheritReader": "沿用讀卡機",
      "credentialOnly": "僅憑證",
      "authorizeNextAction": "驗證",
      "credentialThenPin": "憑證，然後 PIN",
      "stateAware": "狀態感知的設防／撤防"
    },
    "readers": {
      "overrides": "憑證和讀卡機覆寫",
      "sources": {
        "homeAssistant": "Home Assistant 標籤",
        "esphome": "ESPHome 讀卡機",
        "mqtt": "MQTT 讀卡機",
        "rfBridge": "RF Bridge 讀卡機",
        "external": "外部讀卡機",
        "companion": "Home Assistant／Companion 讀卡機"
      },
      "safeFallback": "安全的系統備援",
      "inactiveGroup": "無法使用、已移除和孤立",
      "safeFallbackHelp": "僅在「憑證加讀卡機」覆寫和讀卡機預設值都沒有選擇行為時使用。",
      "overridesHelp": "只有在某個憑證在某個讀卡機上應有不同行為時，才使用這些設定。成對的覆寫優先於憑證預設值；孤立的覆寫仍然可見，但無法授予權限。",
      "retiredHelp": "保留此讀卡機是為了稽核和孤立原則的可見性。它無法辨識、授權、錄入或執行動作。",
      "pairHelp": "此例外僅適用於上方列出的憑證和讀卡機。移除它即可回到憑證預設值。",
      "openEsphomeManager": "開啟 ESPHome 管理器",
      "labels": {
        "growStatus": "Grow 模組",
        "desiredMethod": "期望的方式",
        "expectedFirmware": "預期的韌體",
        "observedFirmware": "觀察到的韌體"
      },
      "readiness": {
        "ready": "已可錄入",
        "notReady": "尚未可錄入"
      },
      "chooseExactBinding": "選擇確切的讀卡機綁定",
      "availableUnlinked": "可用／未連結的 ESPHome 讀卡機",
      "physicalManagedByEsphome": "由 ESPHome 管理器管理的實體讀卡機",
      "exactBindingRequired": "開始指紋錄入之前，請先選擇已驗證讀卡機身分的目前讀卡機綁定。",
      "availableUnlinkedHelp": "檢查未連結到目前讀卡機綁定、需要生命週期修復，或處於離線狀態的受管 ESPHome 讀卡機。",
      "physicalManagedByEsphomeHelp": "韌體、模組安全性、還原、更換和硬體診斷，都在 ESPHome 管理器中控制。憑證管理只管理邏輯綁定和錄入。",
      "templatePolicy": "現有的範本",
      "chooseAdoptUser": "選擇擁有此指紋的使用者",
      "templatePolicyAdoptConfirm": "採用相符的範本",
      "templatePolicyFresh": "錄入到下一個空的插槽",
      "templatePolicyErase": "清除範本並重新錄入",
      "templatePolicyAdopt": "保留並採用現有的範本（即時比對）",
      "templatePolicyAdoptMatched": "相符的插槽{{slot}}。請選擇使用者和標籤。僅憑插槽編號不會指派擁有權。",
      "templatePolicyHelp": "只有在顯示出相符的插槽之後，才採用即時比對；插槽編號絕不會指派擁有權。清除會刪除模組上的每個範本，包括已指派給使用者的指紋。",
      "templateInventory": "實體模組清單：{{capacity}}個插槽中有{{occupied}}個已佔用。",
      "policySummary": "行為：{{behavior}} · 驗證：{{verification}} · 最大權限：{{capability}}"
    },
    "test": {
      "ready": "已就緒",
      "needsAttention": "需要注意",
      "testing": "測試中…",
      "title": "測試標籤和指紋",
      "help": "此測試會解析辨識的就緒狀態和有效的原則。它絕不會錄入憑證或操作警報。",
      "scanHelp": "刷一下標籤或按一下手指，看看能否辨識。測試期間，在此讀卡機上的掃描只會在這裡顯示結果，不會控制警報。其他讀卡機照常運作。",
      "start": "開始測試",
      "stop": "停止測試",
      "waiting": "正在等待掃描。剩餘時間：{{time}}",
      "ended": "測試已結束。",
      "endedArmed": "警報已不再處於撤防狀態，因此測試已結束。掃描已恢復正常。",
      "withoutScan": "不掃描直接檢查",
      "recognized": "已辨識",
      "notRecognized": "無法辨識",
      "refused": "已辨識，但遭拒絕",
      "outcome": "正常使用時：{{result}}",
      "failed": "無法開始或更新掃描測試。",
      "reasons": {
        "credentialDisabled": "此憑證已停用。",
        "userDisabled": "此人的帳號已停用。",
        "access": "此人的存取權目前無效。",
        "credentialKind": "此讀卡機不接受這種類型的憑證。",
        "role": "此人的角色不允許使用此讀卡機。",
        "credentialReader": "此憑證不允許在此讀卡機上使用。",
        "reader": "此讀卡機已停用或信任等級不足。",
        "action": "此動作不被允許或尚未設定。",
        "tagContent": "標籤內容已變更或無法核對。",
        "fingerprintModule": "指紋模組無法驗證這次掃描。",
        "tagReader": "此標籤未設定為在此讀卡機上使用。",
        "tagLimits": "此標籤目前無法使用。請在「配方」中檢查其日期、時間和最後一天。"
      }
    },
    "help": {
      "policy": "原則",
      "troubleshooting": "疑難排解",
      "verify": "驗證",
      "present": "出示",
      "security": "安全性",
      "ownership": "擁有權",
      "flow": "運作方式",
      "applyPolicy": "套用原則",
      "flowTitle": "憑證流程",
      "topics": "憑證管理說明主題",
      "presentHelp": "讀卡機回報憑證別名。",
      "verifyHelp": "RUBISE 解析其使用者並檢查存取權。",
      "applyPolicyHelp": "覆寫，其次是讀卡機預設值，最後是安全備援。",
      "troubleshootingHelp": "使用「測試」來確認辨識和有效的原則，而不會設防或撤防。請從 ESPHome 和 MQTT 各自所屬的面板設定其傳輸。已移除的讀卡機會保持可見以供稽核，直到被明確忘記為止。"
    },
    "activity": {
      "loading": "載入中…",
      "title": "憑證活動",
      "records": "{{count}}筆記錄 · 第{{page}}／{{pages}}頁",
      "cleanupHelp": "清理動作需要管理員 PIN 和設定鎖定授權。「刪除已篩選的項目」至少需要一個啟動中的篩選條件。",
      "entry": "憑證活動",
      "actions": {
        "credential_authenticated": "憑證已接受",
        "credential_denied": "憑證被拒絕",
        "credential_identity_denied": "憑證被拒絕",
        "credential_identity_seen": "憑證已辨識",
        "credential_identity_missing": "未知的憑證",
        "credential_identity_unknown_reader": "來自未知讀卡機的掃描",
        "credential_identity_created": "憑證已建立",
        "credential_identity_deleted": "憑證已刪除",
        "credential_alias_added": "別名已新增",
        "credential_alias_deleted": "別名已刪除",
        "credential_alias_revoked": "別名已撤銷",
        "credential_removed": "憑證已移除",
        "credential_authorization_defaults_changed": "授權預設值已變更",
        "credential_enrollment_started": "錄入已開始",
        "credential_enrollment_scan_captured": "已擷取錄入掃描",
        "credential_enrollment_verified": "錄入已驗證",
        "credential_enrollment_completed": "錄入已完成",
        "credential_enrollment_cancelled": "錄入已取消",
        "credential_enrollment_failed": "錄入失敗",
        "credential_enrollment_confirmation_failed": "錄入確認失敗",
        "credential_enrollment_duplicate": "憑證已錄入過",
        "credential_enrollment_mismatch": "錄入的掃描不相符",
        "credential_enrollment_wrong_device": "來自錯誤讀卡機的掃描",
        "credential_enrollment_inventory_rejected": "讀卡機清單被拒絕",
        "credential_enrollment_event_ignored": "已忽略錄入事件",
        "credential_enrollment_changed": "錄入已變更",
        "credential_enrollment_update": "錄入已更新",
        "credential_session_started": "授權已開始",
        "credential_session_consumed": "授權已使用",
        "credential_session_denied": "授權被拒絕",
        "credential_session_expired": "授權已到期",
        "credential_session_invalidated": "授權已取消",
        "credential_session_absent": "沒有啟動中的授權",
        "credential_issuance_prepared": "憑證發行已準備",
        "credential_issuance_cancelled": "憑證發行已取消",
        "credential_issued": "憑證已發行",
        "fingerprint_backend_mapping_removed": "指紋對應已移除",
        "fingerprint_delete_requested": "已請求刪除指紋",
        "credential_scan_test_started": "掃描測試已開始",
        "credential_scan_test_ended": "掃描測試已結束",
        "tag_run": "已使用標籤"
      },
      "results": {
        "success": "成功",
        "failure": "失敗",
        "denied": "已拒絕",
        "accepted": "已接受",
        "failed": "失敗",
        "info": "資訊",
        "pending": "等待中",
        "cancelled": "已取消"
      }
    },
    "add": {
      "failed": "無法建立憑證。",
      "help": "請先建立邏輯憑證。在你錄入或連結讀卡機別名之前，它會保持未啟動。"
    },
    "discovery": {
      "notAdded": "尚未新增",
      "added": "已新增",
      "add": "以停用狀態新增",
      "deviceId": "Home Assistant 裝置 ID",
      "title": "尋找讀卡機",
      "scanning": "正在尋找讀卡機…",
      "scan": "尋找可能的讀卡機",
      "showAll": "顯示所有 HA 裝置",
      "unknownIntegration": "未知的整合",
      "manual": "進階：以 Home Assistant 裝置 ID 新增",
      "help": "尋找會發出 tag_scanned 事件的 Home Assistant 裝置，以及受管的 ESPHome 讀卡機。新的讀卡機起初為停用且「僅辨識」。Home Assistant 讀卡機也可以在其第一次掃描到達時安全地學習。",
      "working": "處理中…",
      "actions": {
        "enable": "啟用讀卡機",
        "restore": "還原讀卡機",
        "open": "開啟讀卡機",
        "diagnose": "診斷讀卡機",
        "add_to_reader_bindings": "新增到讀卡機綁定",
        "forget_and_add": "忘記抑制並新增",
        "retire_and_add": "淘汰過期的綁定並新增"
      },
      "states": {
        "not_registered": "未註冊",
        "active_current": "目前的綁定",
        "offline": "讀卡機離線",
        "stale_incarnation": "讀卡機的過期實例",
        "suppressed": "重新探索已被抑制",
        "disabled_current": "目前的綁定已停用",
        "excluded_current": "目前的綁定已被排除"
      },
      "actionFailed": "無法完成讀卡機的生命週期動作。",
      "noEsphomeReaders": "找不到可用或未連結的 ESPHome 憑證讀卡機。"
    },
    "defaults": {
      "title": "憑證預設值",
      "help": "選擇每個憑證在每個相容的讀卡機上通常的作用。特定的「憑證加讀卡機」覆寫仍然優先。"
    },
    "scope": {
      "manualCompatibility": "進階：舊版或外部的控制 ID",
      "selectedHelp": "只有已勾選的 RUBISE 或 Home Assistant 控制，才能使用此授權。",
      "anyHelp": "任何受支援的互動式 RUBISE 或 Home Assistant 警報控制，都可以使用它。背景自動化和管理作業仍被排除在外。",
      "linkedHelp": "只有實體上或邏輯上連結到此讀卡機的控制，才能使用此授權。專用的受管讀卡機會連結到 RUBISE 內建的互動式警報控制；受管的警報面板則連結到它自己。對於其他未連結的讀卡機，請使用「所選的控制」。"
    },
    "policy": {
      "inheritHelp": "使用優先順序鏈中的下一個已設定原則。",
      "identifyHelp": "記錄是誰出示了憑證，但不授權或操作警報。",
      "authenticateHelp": "為下一個符合條件的互動式警報動作，建立短暫的一次性授權。",
      "directHelp": "在所有存取和讀卡機檢查都通過之後，立即請求已設定的警報動作。"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "此韌體使用受保護的重新刷寫流程。請開啟連結的 ESPHome Builder 定義，完成指示的刷寫階段，然後在讀卡機重新連線之後回到這裡。",
      "shortStates": {
        "offline": "離線",
        "action_registration_pending": "動作待處理",
        "component_failed": "元件失敗",
        "firmware_manifest_unavailable": "缺少資訊清單",
        "firmware_mismatch": "韌體不符",
        "native_stage2_required": "需要第 2 階段",
        "native_stage2_ready": "原生保護",
        "protected_verified": "已保護",
        "unprotected": "未保護",
        "provisioning": "佈建中",
        "provisioning_required": "需要設定",
        "recovery_required": "需要還原",
        "verification_unavailable": "無法驗證",
        "inventory_mismatch": "清單不符",
        "replacement_suspected": "疑似已更換",
        "disabling": "停用中",
        "revision_stale": "重試還原",
        "preview_required": "重新開啟還原",
        "service_rejected": "動作被拒絕"
      },
      "actions": {
        "recover": "還原",
        "verify": "立即驗證",
        "provision": "設定讀卡機",
        "replace": "更換模組",
        "disable": "停用保護",
        "refreshStatus": "重新整理韌體狀態",
        "setup_new": "設定此模組",
        "verifyCredentials": "驗證憑證",
        "restore_credentials": "還原憑證",
        "enterCredentials": "輸入模組授權憑證",
        "useFactoryProfile": "使用標準的 Grow 出廠設定檔",
        "recoverExisting": "還原現有的模組",
        "reconnectExisting": "重新連接現有的模組",
        "delete_slot": "刪除插槽",
        "manageSlots": "管理已儲存的插槽",
        "reviewSlots": "檢查已儲存的指紋",
        "setup_with_templates": "設定並檢查範本",
        "reconnect_existing": "重新連接已註冊的模組"
      },
      "working": "處理中…",
      "dialogTitles": {
        "provision": "保護指紋模組",
        "verify": "驗證指紋模組",
        "replace": "更換指紋模組",
        "recover": "設定或修復指紋讀卡機",
        "disable": "停用指紋保護",
        "setup_new": "保護並設定模組",
        "restore_credentials": "還原已驗證的模組憑證",
        "restore_credentials_input": "輸入模組授權憑證",
        "slots": "已儲存的指紋插槽",
        "delete_slot": "刪除已儲存的指紋插槽",
        "setup_with_templates": "設定並檢查已儲存的指紋",
        "reconnect_existing": "重新連接已註冊的指紋模組"
      },
      "title": "指紋模組保護",
      "failure": "保護檢查失敗：{{reason}}",
      "states": {
        "offline": "指紋讀卡機已離線。",
        "action_registration_pending": "讀卡機已上線，但所需的 Home Assistant 動作仍在註冊中。請稍候，然後重新整理韌體狀態。",
        "component_failed": "指紋模組沒有透過 UART 回應。請將 ESP32 TX 接到模組 RX、ESP32 RX 接到模組 TX，共用接地，並使用 57,600 baud。UART 訊號使用 3.3 V 邏輯，但這不一定是模組的供電電壓：請將模組 V+ 接到其資料表要求的電壓（光學 300 插槽的 Grow 模組通常為 5 V）。請勿將 TX 接到 TX。",
        "firmware_manifest_unavailable": "讀卡機尚未發布相容的韌體資訊清單。",
        "firmware_mismatch": "即時韌體與所設定的指紋安全方式不相符。",
        "native_stage2_required": "已安裝原生保護的第 1 階段。錄入或驗證之前，請先刷寫第 2 階段。",
        "native_stage2_ready": "原生雙次刷寫保護的第 2 階段已啟動。",
        "protected_verified": "此讀卡機已綁定到其經過驗證的實體指紋模組。",
        "provisioning": "正在佈建模組的安全性。指紋授權仍被封鎖。",
        "unprotected": "模組綁定已停用。另一個已佔用插槽相符的模組，可能會被接受。",
        "replacement_suspected": "已連線的模組沒有證明預期的身分。指紋授權已被隔離。",
        "recovery_required": "本機保護機密無法使用，或中斷的作業需要管理員還原。若沒有有效的目前密碼，Grow 模組無法透過軟體重設；如果沒有任何保險庫中的候選項可通過驗證，請使用文件所載的原廠還原方式，或更換模組。",
        "inventory_mismatch": "模組的插槽清單發生了非預期的變更。還原指紋存取之前，請先檢查模組。",
        "provisioning_required": "已啟用保護，但必須先保護實體模組，指紋才能授權動作。",
        "verification_unavailable": "上次的模組驗證無法完成。使用指紋之前，請先使用「還原」。",
        "disabling": "模組正在重設為出廠安全值。在變更被持久儲存之前，指紋授權仍被封鎖。",
        "esphome_entry_unavailable": "讀卡機的 ESPHome 整合項目尚未載入。請重新載入它，並確認節點重新連線。",
        "firmware_update_required": "已安裝的韌體無法回應隨需的指紋狀態請求。請使用目前的 RUBISE 定義重新刷寫。",
        "firmware_response_timeout": "RUBISE 請求了最新的韌體資訊清單，但讀卡機沒有及時回應。請檢查 HA 動作權限、連線和產生的狀態動作。",
        "ha_actions_disabled": "Home Assistant 正在封鎖此 ESPHome 裝置所傳送的動作。請開啟「設定」>「裝置與服務」>「ESPHome」，開啟此裝置的設定，並啟用「允許裝置執行 Home Assistant 動作」。",
        "ha_actions_unknown": "RUBISE 無法驗證此 ESPHome 裝置的 Home Assistant 動作權限。請確認其 ESPHome 整合項目仍擁有該受管裝置、已載入，並且允許 Home Assistant 動作。",
        "unknown": "尚未確認指紋的就緒狀態。請在 ESPHome 管理器中重新整理或診斷讀卡機。",
        "preview_required": "此確認已過期，或不再與讀卡機相符。請從目前的讀卡機卡片重新開始該動作。",
        "service_rejected": "Home Assistant 拒絕了指紋動作的酬載。請重新載入 RUBISE 並重試「還原」。如果仍然發生，請重新刷寫讀卡機的 YAML。",
        "revision_stale": "在此確認開啟之後，讀卡機的設定已變更。請檢查目前的狀態，然後重新開始該動作。",
        "verification_required": "韌體已連線，但保險庫中的模組憑證在本次開機工作階段中尚未驗證。請使用「還原」。"
      },
      "freshEnrollmentRequired": "更換模組後，每個指紋都必須重新錄入。現有的插槽編號不受信任。",
      "previews": {
        "replace": "RUBISE 會建立新的模組綁定世代。所有先前的指紋憑證都會被暫停，並需要重新錄入。",
        "verify": "RUBISE 會驗證目前的模組，並將其容量、安全等級和完整的插槽清單，與受保護的記錄進行比較。",
        "recover": "RUBISE 會先嘗試目前的機密、已保存的部分階段組，以及中斷作業所遺留的、未被隔離的本機還原項目。這些檢查是唯讀的；只有在其中一個通過驗證之後，才會變更模組的 NVM。在最終驗證成功之前，指紋仍被封鎖。",
        "provision": "RUBISE 會保留實體上已存在的範本，設定私有的模組密碼和位址，驗證插槽清單，並將憑證綁定到此模組。",
        "disable": "RUBISE 會驗證目前的模組，將其密碼和位址重設為出廠預設值，然後允許僅憑插槽的舊式比對。這會降低更換保護。",
        "restore_credentials_input": "請輸入已知的目前密碼和位址。在提供儲存任何內容之前，RUBISE 會先進行唯讀的驗證和清單核對。",
        "setup_new": "此空模組以已知的出廠設定檔通過了驗證。在 RUBISE 建立新的綁定世代並安裝隨機的保護憑證之前，請先確認。",
        "restore_credentials": "所提交的授權組在目前的開機工作階段中通過了驗證。在還原加密的保險庫項目，或保護空模組之前，請確認已遮蔽的結果。",
        "delete_slot": "刪除此未綁定的實體範本之前，請先檢查。已綁定的憑證必須在憑證管理中移除。",
        "slots": "RUBISE 會驗證受保護的模組，並讀取其完整的插槽清單。這不會變更模組。",
        "setup_with_templates": "此首次看到的模組以已知的出廠設定檔通過了驗證，並且包含已儲存的指紋。RUBISE 會在不清除範本的情況下保護它，然後開啟已儲存指紋的檢查。",
        "reconnect_existing": "經出廠驗證的模組清單，與此已註冊的讀卡機完全相符。RUBISE 會還原現有的受保護組，並保留其綁定、世代和憑證指派。"
      },
      "refreshingStatus": "正在重新整理韌體狀態…",
      "statusReady": "指紋讀卡機的韌體和 Grow 模組已可錄入。",
      "credentials": {
        "address": "目前的模組位址",
        "password": "目前的模組密碼",
        "addressHelp": "必須是八位十六進位數字。標準的出廠位址：FFFFFFFF。",
        "passwordHelp": "必須是八位十六進位數字。只驗證一次，且絕不會傳回瀏覽器。"
      },
      "appearsFactoryDefault": "看起來是出廠預設值",
      "inventoryCount": "已驗證的範本數：{{count}}",
      "detection": {
        "unsupported": "此韌體無法執行受保護的模組設定。",
        "factory_empty": "看起來是出廠預設值且為空。已可進行受保護的設定。",
        "unreachable": "模組沒有回應有限範圍的唯讀偵測探測。",
        "known_protected": "現有的保險庫授權組可通過此模組的驗證。",
        "ambiguous": "模組的回應前後不一致。變更安全性之前，請先檢查診斷資訊。",
        "credentials_required": "模組可以通訊，但 RUBISE 已知的授權組都無法通過它的驗證。",
        "factory_with_templates": "出廠憑證可通過驗證，但已存在範本。在更換或採用審查完成之前，設定會被封鎖。",
        "known_recoverable": "此相同模組綁定中已保存的授權組可通過驗證。還原會保留其範本、插槽、世代和憑證綁定。"
      },
      "credentialResults": {
        "restore_known_binding": "憑證與此讀卡機受信任的模組綁定相符。",
        "setup_empty": "憑證可通過空模組的驗證。RUBISE 會用新的受保護憑證取代它們。",
        "inventory_review_required": "憑證可通過驗證，但清單無法沿用此綁定。請使用更換或採用審查。"
      },
      "credentialsAcknowledgement": "只有在即時驗證和清單驗證成功之後，才儲存這些憑證。",
      "credentialsRestored": "模組的授權憑證已驗證並還原。錄入之前，請重新整理就緒狀態。",
      "setupAcknowledgement": "我了解在線上停用保護之前，此模組會被鎖定在此 RUBISE 安裝上。",
      "freshEnrollmentAcknowledgement": "我了解先前的指紋綁定會被暫停，並且每個指紋都必須重新錄入。",
      "setupWarnings": "Grow 硬體無法證明它確實是全新的。RUBISE 會永久變更此模組的密碼和位址，而新的憑證只會存在於加密的本機保險庫中。啟用保護期間，原廠或出廠預設的設定無法使用它。在將模組移到另一個控制器之前，請在模組連線時停用保護。若同時遺失保險庫和模組憑證，可能需要原廠恢復或更換模組。設定過程不會錄入或清除指紋範本。",
      "slots": {
        "delete": "刪除",
        "slot": "插槽{{slot}}",
        "empty": "{{count}}個空插槽",
        "identifyAssign": "辨識並指派",
        "bindingSummary": "{{bound}}個已綁定 · {{unbound}}個未綁定",
        "unbound": "未綁定的實體範本",
        "summary": "{{capacity}}個插槽中有{{occupied}}個已佔用",
        "none": "此模組沒有已儲存的指紋範本。",
        "bound": "已綁定到{{name}}。請在憑證管理中移除。",
        "deleted": "已刪除已儲存的指紋插槽，並已更新已驗證的清單。",
        "deleteWarning": "要刪除儲存在實體插槽{{slot}}中的指紋範本嗎？此操作無法復原。"
      },
      "uiStates": {
        "ready": "已就緒",
        "checking": "正在檢查模組",
        "reviewTemplates": "檢查已儲存的指紋",
        "reconnecting": "正在自動重新連接",
        "replacementRequired": "需要更換檢查",
        "reconnectRequired": "需要重新連接確認"
      },
      "reconciliation": {
        "ready": "模組已自動驗證。",
        "recovered": "中斷的模組保護已自動還原。",
        "factory_empty": "此模組看起來是出廠預設值，已可進行設定。",
        "unreachable": "模組沒有回應有限範圍的授權檢查。",
        "ambiguous": "模組有回應，但無法安全地分類其狀態。",
        "disable_completed": "中斷的停用保護作業已自動完成。",
        "inventory_mismatch": "已儲存的指紋清單與此已註冊的模組不相符。",
        "credentials_required": "模組可以通訊，但沒有任何已知的授權組通過驗證。",
        "factory_with_templates": "此模組看起來是出廠預設值，並且包含需要檢查的已儲存指紋。",
        "factory_reconnect_required": "已註冊的模組正在使用出廠授權，需要重新連接確認。",
        "known_protected": "已註冊的 RUBISE 授權組已通過驗證。",
        "unsupported": "已安裝的韌體不支援此協調流程。",
        "known_recoverable": "已儲存的還原憑證通過了驗證。在使用此讀卡機之前，請確認還原。"
      }
    },
    "companion": {
      "unassigned": "未指派",
      "assignedUser": "已指派的 RUBISE 使用者",
      "chooseUser": "選擇使用者",
      "status": {
        "ready": "已就緒",
        "notReady": "尚未就緒"
      },
      "actions": {
        "disarm": "撤防",
        "arm_home": "在家設防",
        "arm_away": "離家設防",
        "arm_night": "夜間設防",
        "arm_vacation": "度假設防",
        "arm_custom_bypass": "自訂略過設防"
      },
      "profiles": {
        "personal": "個人",
        "notification_only": "僅通知",
        "shared_alarm_interface": "警報面板"
      },
      "capabilities": {
        "supported": "支援",
        "unsupported": "不支援",
        "unknown": "能力未知"
      },
      "policies": {
        "rubise_pin": "RUBISE PIN",
        "inherit": "沿用全域原則",
        "secure_device": "安全的裝置核准",
        "secure_device_with_pin_fallback": "安全的裝置，並以 PIN 作為備援"
      },
      "check": "檢查就緒狀態",
      "reason": "就緒狀態：{{reason}}",
      "unassign": "取消指派裝置",
      "configure": "設定安全性",
      "usageProfile": "裝置使用設定檔",
      "actionOverrides": "逐項動作的覆寫",
      "dialogTitle": "安全動作 — {{name}}",
      "secureApproval": "安全的裝置核准",
      "title": "個人的 Companion 裝置",
      "pinFallback": "允許 RUBISE PIN 備援",
      "defaultPolicy": "預設的受保護動作原則",
      "ready": "安全的裝置核准已就緒。",
      "userSummary": "{{count}}個已指派的 Companion 裝置",
      "saved": "Companion 裝置的安全設定已儲存。",
      "notReady": "安全的裝置核准尚未就緒：{{reason}}。",
      "profileHelp": {
        "notification_only": "僅接收通知，無法核准受保護的動作。",
        "personal": "由一位已指派使用者控制的裝置。符合安全裝置核准的條件。",
        "shared_alarm_interface": "共用的警報控制。它可以接收通知，但無法為了安全核准而冒充單一使用者。"
      },
      "empty": "尚未註冊任何 Companion 應用程式通知目標。請先從「裝置」探索一個。",
      "sosUnchanged": "SOS 的確認和解除，維持其現有的 RUBISE PIN 和受信任裝置原則；此設定不會擴大 SOS 的權限。",
      "securityWarning": "只指派由此使用者控制的個人裝置。共用的警報平板電腦和僅供通知的裝置，無法核准受保護的動作。",
      "pinFallbackHelp": "當無法安全地提供安全核准時，產生現有的 PIN 動作。按下按鈕之後，出現安全性不符或重播的情況時，絕不會退回到備援方式。",
      "secureApprovalHelp": "允許此個人裝置在裝置驗證之後，核准符合條件的通知動作。此授權只能使用一次、有效期間很短，並且綁定到此裝置、使用者、動作和事件。",
      "description": "將受信任的 Companion 應用程式通知目標指派給 RUBISE 使用者，並選擇如何核准受保護的警報動作。憑證管理是這種安全關係的唯一依據。"
    },
    "errors": {
      "haReaderAddFailed": "無法新增 Home Assistant 讀卡機。",
      "defaultsSaveFailed": "無法儲存憑證預設值。",
      "activityLoadFailed": "無法載入憑證活動。",
      "readerPolicySaveFailed": "無法儲存憑證讀卡機原則。",
      "readerRestoreFailed": "無法還原憑證讀卡機。",
      "enrollmentFailed": "無法完成憑證錄入。",
      "bindingSaveFailed": "無法儲存憑證讀卡機綁定。",
      "haDiscoveryFailed": "無法完成 Home Assistant 讀卡機的探索。",
      "esphomeDiscoveryFailed": "無法完成 ESPHome 讀卡機的探索。",
      "policyTestFailed": "無法完成憑證原則測試。",
      "bindingRemoveFailed": "無法移除憑證讀卡機綁定。",
      "activityCleanupFailed": "無法完成憑證活動的清理。",
      "fingerprintPreviewFailed": "無法載入指紋保護預覽。",
      "enrollmentStatusFailed": "無法重新整理憑證錄入狀態。",
      "fingerprintOperationFailed": "無法完成指紋保護操作。",
      "readerLifecycleFailed": "無法完成憑證讀卡機的生命週期變更。",
      "alarm_not_disarmed": "請先撤防警報，再開始測試。",
      "test_busy": "另一項測試或錄入正在進行。請等它結束後再試。"
    },
    "capability": {
      "untrusted": "不受信任",
      "identity_only": "僅辨識",
      "authentication": "驗證",
      "direct_action": "直接動作"
    },
    "actionTags": {
      "title": "執行動作的標籤",
      "count_one": "{{count}} 個標籤",
      "count": "{{count}} 個標籤",
      "edit": "在「配方」中編輯",
      "purpose": "它用來做什麼？",
      "person": "表明是誰",
      "personHelp": "以此人的身分設防和解除的標籤、卡片或手指。",
      "actions": "執行動作",
      "actionsHelp": "用來關燈、夜間設防等的貼紙或條碼。在「配方」中設定。",
      "homeAssistantTitle": "Home Assistant 標籤",
      "homeAssistantHelp": "RUBISE 沒有這些標籤的設定。Home Assistant 可能已在自動化中使用它們。",
      "giveActions": "為其設定動作",
      "makePersonal": "設為個人標籤",
      "open": "顯示此標籤",
      "loadFailed": "無法載入 Home Assistant 的標籤。",
      "labelFailed": "無法開啟可列印的標籤。"
    }
  },
  "mqttReliability": {
    "queueDepth": "已排入佇列的訊息",
    "overflow": "已丟棄的訊息",
    "expired": "已過期的指令",
    "duplicates": "重複的指令",
    "retainedState": "已儲存的 broker 狀態",
    "retainedPolicy": "已儲存的 broker 讀數",
    "ignore": "忽略已儲存的讀數",
    "cleanup": "待清理的主題",
    "state_only": "僅顯示已儲存的狀態",
    "trigger": "允許已儲存的讀數觸發動作"
  },
  "cameras": {
    "previewOff": "自動預覽已關閉",
    "genericMediaOnly": "通用攝影機只發布影像，不發布偵測事件。攝影機狀態「idle」並不表示有移動或有人。請新增廠商或 ONVIF 的偵測來源，或在下方選擇現有的 HA 實體。",
    "availableDetectionSources": "Home Assistant 偵測來源",
    "chooseDetectionSource": "選擇偵測來源",
    "sameDevice": "相同裝置",
    "sameDeviceSources": "此 HA 裝置上未對應的來源",
    "noPublishedSources": "Home Assistant 尚未發布任何偵測實體。僅憑攝影機影像無法提供人員偵測。",
    "catalogSafety": "新來源起初僅用於診斷。啟用警報用途之前，請先選擇確切的人員來源和警報區域。",
    "refreshPartial": "變更可能已儲存，但無法重新整理攝影機狀態。再次嘗試之前，請先重新整理頁面。",
    "snapshotSourceFailed": "Home Assistant 無法取得靜態影像。請在 Home Assistant 中檢查攝影機的靜態影像 URL 或串流來源。",
    "snapshotNotSupported": "此攝影機沒有可用的快照來源。請在 Home Assistant 中設定靜態影像提供者，或使用 ONVIF 快照。",
    "attention": "需要注意",
    "available": "可用",
    "unavailable": "無法使用",
    "configure": "設定",
    "save": "儲存",
    "close": "關閉",
    "onvif": {
      "password": "密碼",
      "up": "向上傾斜",
      "zoom_in": "放大",
      "username": "使用者名稱",
      "left": "向左轉動",
      "zoom_out": "縮小",
      "right": "向右轉動",
      "down": "向下傾斜",
      "port": "ONVIF 連接埠",
      "add": "新增攝影機",
      "topics": "個事件主題",
      "ptzAvailable": "支援 PTZ",
      "profiles": "個媒體設定檔",
      "test": "測試連線",
      "select": "使用此攝影機",
      "ptzUnavailable": "沒有 PTZ 功能",
      "probeReady": "連線已驗證",
      "relink": "重新連結 ONVIF 攝影機",
      "discover": "探索本地攝影機",
      "title": "新增直接連線的 ONVIF 攝影機",
      "host": "本地攝影機的 IP 位址",
      "name": "顯示名稱（選填）",
      "ptzControls": "攝影機水平轉動、垂直轉動和變焦",
      "safeDefaults": "事件主題起初僅用於診斷。錄入之後，請明確選擇警報輸入。",
      "clockProblem": "攝影機的時鐘不正確或無法讀取，因此 RUBISE 會忽略它的偵測。請設定攝影機的日期和時間，然後檢查一次即時偵測。",
      "haTransportGuidance": "在 Home Assistant 中，開啟「設定」>「裝置與服務」>「ONVIF」>「設定」。對於 Tapo C200，請先嘗試 RTSP 傳輸 UDP；在一次測試中，UDP 多點傳播也送達了人員事件，而 TCP/HTTP 則沒有。RTSP 傳輸控制的是影像，因此在用於警報之前，請為每台攝影機驗證一次即時的人員事件。"
    },
    "enable": "啟用",
    "disable": "停用",
    "exclude": "排除",
    "restore": "還原",
    "forget": "忘記",
    "reconcile": "重新整理功能",
    "lifecycle": {
      "managed": "受管",
      "disabled": "已停用",
      "excluded": "已排除"
    },
    "zone": "區域",
    "destination": {
      "diagnostics": "僅診斷",
      "ignore": "忽略",
      "alert_only": "僅提醒",
      "alarm_sensor": "警報感測器"
    },
    "type": {
      "motion": "移動",
      "occupancy": "有人佔用",
      "sound": "聲音",
      "tamper": "防拆",
      "custom": "自訂",
      "pet": "寵物",
      "person": "人員",
      "vehicle": "車輛",
      "package": "包裹",
      "doorbell": "門鈴",
      "intrusion": "入侵",
      "crying": "嬰兒哭聲",
      "glass_break": "玻璃破碎",
      "scene_change": "場景變化",
      "line_crossing": "越線",
      "health_problem": "攝影機問題"
    },
    "title": "攝影機",
    "stopTest": "停止測試",
    "alertOnly": "僅提醒",
    "working": "處理中⋯",
    "openCamera": "開啟攝影機",
    "name": "攝影機名稱",
    "destinationLabel": "RUBISE 用途",
    "add": "管理攝影機",
    "takeSnapshot": "拍攝快照",
    "alarmSensors": "攝影機感測器",
    "lastDetection": "最後偵測",
    "detectionType": "偵測類型",
    "managed": "受管的攝影機",
    "candidates": "Home Assistant 攝影機",
    "test": "測試偵測",
    "group": {
      "home_assistant": "Home Assistant 攝影機",
      "onvif": "直接連線的 ONVIF 攝影機",
      "manual": "通用／手動攝影機",
      "unavailable": "無法使用／需要修復"
    },
    "discover": "探索攝影機",
    "noMedia": "沒有攝影機實體",
    "detectionSource": "偵測實體",
    "snapshotLoading": "正在載入快照",
    "addManual": "新增攝影機來源",
    "sourceEventType": "來源事件類型",
    "onvifTopic": "ONVIF 事件主題",
    "keepZone": "保持目前的區域",
    "detections": "偵測通道",
    "mapTopic": "新增為診斷",
    "testObserved": "已觀察到的偵測",
    "addDetection": "新增偵測來源",
    "unknownTopics": "未對應的 ONVIF 主題",
    "snapshotAlt": "攝影機設定快照",
    "saved": "攝影機設定已儲存。",
    "identity": "穩定的來源識別",
    "empty": "尚未管理任何攝影機。",
    "cameraEntity": "Home Assistant 攝影機實體（選填）",
    "errors": {
      "onvif_ptz_busy": "另一個 PTZ 移動正在進行中。",
      "onvif_credentials_invalid": "請輸入攝影機的使用者名稱和密碼。",
      "onvif_endpoint_invalid": "請輸入有效的本地 ONVIF 主機和連接埠。",
      "onvif_connect_timeout": "ONVIF 攝影機沒有及時回應。",
      "onvif_ptz_failed": "PTZ 指令失敗。偵測不受影響。",
      "onvif_endpoint_already_managed": "此 ONVIF 端點已由 RUBISE 管理。",
      "sensor_binding_conflict": "此實體已綁定到另一個受管感測器。",
      "camera_zone_required": "在將此偵測用於警報之前，請先選擇區域。",
      "camera_test_already_active": "攝影機偵測測試已在執行中。請先停止它。",
      "onvif_discovery_failed": "ONVIF 探索失敗；請手動輸入攝影機位址。",
      "camera_detection_entity_missing": "偵測實體目前在 Home Assistant 中無法使用。",
      "onvif_probe_busy": "正在執行的攝影機連線測試太多。請稍後再試。",
      "onvif_ptz_unsupported": "此攝影機設定檔不支援安全的連續 PTZ 移動。",
      "camera_detection_source_conflict": "此偵測來源已指派給另一個攝影機通道。",
      "camera_save_failed": "無法儲存攝影機設定。沒有套用任何變更。",
      "onvif_discovery_unavailable": "本地 ONVIF 探索無法使用；請手動輸入攝影機位址。",
      "onvif_connect_failed": "無法連線到 ONVIF 攝影機。請檢查其位址和憑證。",
      "camera_event_type_required": "在將此事件用於提醒或警報之前，請輸入確切的來源事件類型。",
      "onvif_already_in_home_assistant": "此 ONVIF 攝影機已在 Home Assistant 中設定。請改用其 HA 實體。",
      "onvif_dependency_unavailable": "無法安裝選用的 ONVIF 程式庫。Home Assistant 攝影機的偵測不受影響。",
      "onvif_ptz_stop_failed": "PTZ 停止指令失敗。請檢查攝影機的位置；裝置端的逾時機制應會停止移動。"
    },
    "onvifItem": "ONVIF 事件項目（精確輸入，例如 ishuman）",
    "snapshotPrivacy": "此設定預覽不會由 RUBISE 儲存。",
    "error": "無法完成攝影機操作。",
    "snapshotUnavailable": "Home Assistant 沒有為此攝影機提供快照代理。",
    "forgetConfirm": "要忘記這台攝影機以及所有已儲存的直接 ONVIF 憑證嗎？",
    "snapshotFailed": "快照請求失敗；攝影機偵測不受影響。",
    "noDetections": "尚未設定任何偵測來源。請新增受支援的 Home Assistant 實體。",
    "discoveryUnavailable": "無法使用攝影機探索。受管攝影機的偵測仍保持啟動。",
    "intro": "將攝影機的偵測用作警報感測器和提醒。即時影像由 Home Assistant 處理。",
    "manualMediaNote": "僅影像的來源不提供偵測。請為警報用途，綁定二元感測器或事件實體。",
    "monitor": "監控",
    "manage": "管理",
    "previous": "上一個",
    "next": "下一個",
    "seconds": "秒",
    "off": "關",
    "detectedAt": "偵測時間",
    "capturedAt": "擷取時間",
    "refreshPreview": "重新整理靜態影像",
    "noPreview": "尚無預覽",
    "captureFailed": "擷取失敗",
    "eventStills": "偵測靜態影像",
    "captureInterval": "自動預覽",
    "noEventStills": "沒有偵測靜態影像",
    "captureQueued": "靜態影像擷取已排入佇列。",
    "eventStillAlt": "攝影機偵測靜態影像",
    "captureOnDetection": "在此偵測時擷取靜態影像",
    "actionsMore": "更多動作",
    "overview": "總覽",
    "diagnostics": "診斷",
    "useForAlerts": "感測器提醒",
    "useForAlarm": "警報觸發",
    "observedLive": "已觀察到即時活動",
    "inferredType": "類型由名稱推斷",
    "advertisedOnly": "可用，但尚未觀察到",
    "addOrRepairSource": "新增或修復偵測來源",
    "advancedSource": "來源詳細資料和手動對應",
    "neverObserved": "尚未記錄任何偵測活動",
    "motionWarning": "一般的移動偵測，可能被昆蟲、寵物或攝影機的靈敏度觸發。在用於警報之前，請先驗證真實的事件。",
    "access": "行動裝置存取",
    "mobileControls": "行動裝置攝影機控制",
    "mobileAccess": "誰可以檢視此攝影機",
    "mobileAccessModes": {
      "admin_only": "僅限管理員",
      "all": "所有行動裝置設定檔",
      "restricted": "僅限所選的使用者"
    },
    "mobileAccessAllow": "允許的使用者",
    "mobileAccessMode": "檢視原則",
    "mobileAccessDeny": "排除的使用者",
    "addCatalogDetection": "從目錄新增",
    "addManualDetection": "手動新增"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "儲存空間 {used}；還原 {recovery}；可用 {free}",
      "capacityForecast": "日誌成長 {daily}／天；保留空間可用 {days} 天（不回收）",
      "capacityWarning": "儲存空間可能在 7 天內達到其日誌保留量。",
      "pendingMutations": "待處理 {count}；預估大小 {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "匯出符合匯入器的限制。",
      "importWarning": "匯出接近或超出匯入器的限制，或相容性未知。",
      "importNearLimit": "匯出符合，但接近匯入器的大小限制。",
      "importIncompatible": "匯出不符合目前匯入器的限制或結構描述。",
      "importUnknown": "由於 HTTP 限制無法取得，匯出的相容性未知。"
    }
  }
};
