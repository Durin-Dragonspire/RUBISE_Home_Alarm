export default {
  "meta": {
    "id": "ja",
    "label": "Japanese",
    "nativeLabel": "日本語",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm のパネルを読み込めませんでした。"
    },
    "tabs": {
      "overview": "概要",
      "users": "ユーザー",
      "modes": "モード",
      "zones": "ゾーン",
      "sensors": "センサー",
      "rfBridge": "RF Bridge",
      "devices": "デバイス",
      "recipes": "レシピ",
      "esphomeManager": "ESPHomeマネージャー",
      "notifications": "通知",
      "sensorAlerts": "センサーアラート",
      "system": "システム",
      "mqttManager": "MQTTマネージャー",
      "help": {
        "overview": "現在のアラームの状態とセットアップの概要。",
        "users": "PINコード、ロール、認証情報。",
        "modes": "警戒モードの動作。",
        "zones": "センサーのグループとエリア。",
        "sensors": "管理対象のアラームセンサー。",
        "sensorAlerts": "センサーごとのアラートルール。",
        "notifications": "通知デバイス、グループ、ルール。",
        "recipes": "アラームで作動するアクションとスケジュール。",
        "devices": "Home Assistant のエンティティを検出。",
        "mqttManager": "MQTTブリッジと検出。",
        "rfBridge": "内蔵 RF センサーのペアリングと診断。",
        "esphomeManager": "ESPHome デバイスと YAML ビルダー。",
        "system": "全体の設定。",
        "alarmCard": "ダッシュボードのアラームカードとセットアップ補助をカスタマイズ。",
        "sos": "サイレント強迫、パニックのソース、緊急インシデント。"
      },
      "alarmCard": "アラームカード",
      "sos": "SOS / 強迫"
    },
    "common": {
      "actions": "アクション",
      "add": "追加",
      "adding": "追加中...",
      "advancedMode": "詳細モード",
      "alarm": "アラーム",
      "all": "すべて",
      "apply": "適用",
      "available": "利用可能",
      "bindings": "件のバインディング",
      "cancel": "キャンセル",
      "close": "閉じる",
      "change": "変更",
      "clear": "消去",
      "confirm": "確認",
      "conflict": "設定が別の場所で変更されました。更新して内容を確認してから保存してください。",
      "continue": "続行",
      "copy": "コピー",
      "copied": "コピーしました",
      "delete": "削除",
      "disable": "無効にする",
      "diagnostics": "診断",
      "disabled": "無効",
      "duplicate": "複製",
      "edit": "編集",
      "enable": "有効にする",
      "enabled": "有効",
      "error": "エラー",
      "export": "エクスポート",
      "import": "インポート",
      "inactive": "非アクティブ",
      "active": "アクティブ",
      "id": "ID",
      "language": "言語",
      "loading": "読み込み中",
      "managed": "管理対象",
      "no": "いいえ",
      "never": "なし",
      "none": "なし",
      "refresh": "更新",
      "reload": "再読み込み",
      "remove": "取り除く",
      "replace": "置き換え",
      "retry": "再試行",
      "reset": "リセット",
      "resetStats": "統計をリセット",
      "save": "保存",
      "saved": "保存しました",
      "saving": "保存中...",
      "search": "検索",
      "settings": "設定",
      "showAll": "すべて表示({{count}})",
      "showLess": "表示を減らす",
      "unavailable": "利用不可",
      "unknown": "不明",
      "unsaved": "未保存",
      "validate": "検証",
      "yes": "はい",
      "states": {
        "disarmed": "解除",
        "armed_home": "在宅警戒",
        "armed_away": "外出警戒",
        "armed_night": "夜間警戒",
        "armed_vacation": "休暇警戒",
        "armed_custom_bypass": "カスタムバイパス警戒",
        "arming_home": "在宅警戒開始中",
        "arming_away": "外出警戒開始中",
        "arming": "警戒開始中",
        "pending": "保留中",
        "triggered": "作動",
        "sos_triggered": "SOS / 強迫を検知",
        "sos_cleared": "SOS / 強迫を解決"
      },
      "print": "印刷",
      "deleteConfirm": "{{name}}を削除しますか?",
      "help": "ヘルプ",
      "enabledLabel": "有効",
      "disabledLabel": "無効",
      "typeToConfirm": "確認のため、指定の文言を入力してください",
      "ok": "OK",
      "hide": "非表示"
    },
    "errors": {
      "unexpected": "予期しないエラーが発生しました",
      "loadConfig": "設定を読み込めませんでした",
      "panelSectionFailed": "パネルのセクションを読み込めませんでした",
      "saveFailed": "保存に失敗しました",
      "adminPinRequired": "この変更には管理者のPINコードが必要です",
      "reloadFailed": "再読み込みに失敗しました",
      "actionFailed": "アクションに失敗しました",
      "sectionFailedToLoad": "パネルのセクションを読み込めませんでした",
      "sectionFailedToRender": "パネルのセクションを表示できませんでした",
      "configReloadFailed": "設定の再読み込みに失敗しました",
      "retry": "再試行",
      "reloadPanel": "パネルを再読み込み",
      "resumeRecovered": "ブラウザーの再開後に、パネルが復旧しました",
      "activeTabUnavailable": "現在のセクションは利用できなくなりました",
      "adminPinTitle": "管理者のPINコードで確認",
      "admin_pin_required": "この変更には管理者のPINコードが必要です",
      "transitionRecovered": {
        "title": "アラームの遷移を復旧しました",
        "message": "前回の警戒操作が完了せず、アラームは「解除」に戻りました。"
      },
      "adminPinNotEntered": "保存されていません。この変更には管理者PINが必要です。",
      "adminPinWrong": "保存されていません。管理者PINが違います。",
      "door_side_unknown": "RUBISEはドアの信号をはっきり受信できませんでした。ドアを1回開けるか閉めてから、もう一度答えてください。",
      "integrated_rf_bridge_disabled": "RF Bridgeはオフです。RF Bridgeの設定でオンにしてください。",
      "notifications_disabled": "通知はオフです。「通知」でオンにしてください。",
      "notification_device_disabled": "このデバイスはまだRUBISEの通知を受け取りません。先に有効にしてください。",
      "no_enabled_notification_targets": "通知が有効なデバイスはまだありません。",
      "pin_already_in_use": "このPINはすでに使われています。別のPINを選んでください。",
      "invalid_pin_format": "PINは4〜10桁です。"
    },
    "overview": {
      "currentState": "現在の状態",
      "armDisarm": "警戒 / 解除",
      "dashboards": "ダッシュボード",
      "enterPin": "PINコードを入力",
      "pinRequired": "PINコードが必要です",
      "submit": "送信",
      "cancelAction": "キャンセル",
      "noActiveZones": "アクティブなゾーンはありません",
      "sensorsOnline": "オンラインのセンサー",
      "zonesCovered": "保護されているゾーン",
      "recentActivity": "最近のアクティビティ",
      "cards": {
        "notificationTargets": "通知先",
        "sensorSummary": "センサーの概要",
        "systemSetup": "システムのセットアップ",
        "automationSummary": "オートメーションの概要",
        "companionTargets": "コンパニオンアプリの通知先",
        "cameras": "管理対象のカメラ"
      },
      "metrics": {
        "enabled": "有効",
        "available": "利用可能",
        "unavailable": "利用不可",
        "total": "合計",
        "managed": "管理対象",
        "known": "既知",
        "alerts": "アラート",
        "armModes": "警戒モード",
        "visibleZones": "表示中のゾーン",
        "admins": "管理者",
        "otherUsers": "その他のユーザー",
        "alarmActions": "アラームアクション",
        "inputAdapters": "入力アダプター",
        "schedules": "スケジュール",
        "targets": "ターゲット",
        "alertRules": "アラートルール",
        "users": "ユーザー",
        "reactions": "リアクション",
        "actionSchedules": "アクションのスケジュール",
        "vacationSchedules": "休暇のスケジュール",
        "alarmSchedules": "アラームのスケジュール",
        "paired": "ペアリング済み",
        "warnings": "警告",
        "bursts": "バースト",
        "runtime": "ランタイム",
        "devices": "デバイス",
        "panels": "パネル"
      },
      "status": {
        "allTargetsReachable": "有効な通知先にすべて接続できます",
        "noEnabledTargets": "有効な通知先がありません",
        "noActiveSensorAlerts": "アクティブなセンサーアラートはありません",
        "historyPanelEnabled": "履歴パネルは有効です",
        "historyPanelDisabled": "履歴パネルは無効です",
        "noAutomationRecipes": "設定済みのオートメーションレシピはありません",
        "moreUnavailable": "他に利用不可 {{count}}件",
        "armModesEnabled": "有効な警戒モード {{count}}件",
        "usersGuests": "ユーザー {{users}}人、ゲスト {{guests}}人",
        "reactionsSchedules": "リアクション {{reactions}}件、スケジュール {{schedules}}件",
        "targetsCount": "ターゲット {{count}}件",
        "knownSensorsCount": "既知のセンサー {{count}}件",
        "sensorAlertsCount": "センサーアラート {{count}}件",
        "actionTargetsCount": "アクションのターゲット {{count}}件",
        "armModesEnabled_one": "有効な警戒モード {{count}}件"
      },
      "hero": {
        "title": "現在のアラーム状態",
        "description": "概要は、システムの状態確認と移動のためのダッシュボードです。警戒・解除の操作にはスマートアラームカードを使ってください。",
        "ready": "準備完了",
        "protected": "保護中",
        "pending": "警戒開始中または待機中",
        "triggered": "アラーム作動",
        "triggeredBy": "{{sensor}}で作動",
        "exitDelay": "退場遅延: {{seconds}}秒",
        "entryDelay": "入場遅延: {{seconds}}秒",
        "waiting": "更新を待機中",
        "lastActivity": "最後のアクティビティ: {{sensor}} · {{time}}",
        "noActivity": "最近のセンサーアクティビティはありません"
      },
      "actions": {
        "openAlarmCard": "アラームカードを開く",
        "openHistory": "履歴を開く",
        "enableHistory": "履歴を有効にする",
        "openNotifications": "通知を開く",
        "openSensors": "センサーを開く",
        "openSensorAlerts": "センサーアラートを開く",
        "openSystem": "システムを開く",
        "openUsers": "ユーザーを開く",
        "openRecipes": "レシピを開く",
        "openRfBridge": "RF Bridge を開く",
        "openEspHome": "ESPHome マネージャーを開く"
      },
      "tones": {
        "ok": "OK",
        "info": "情報",
        "warn": "要確認",
        "critical": "重大",
        "neutral": "状態"
      },
      "health": {
        "title": "システムの状態",
        "description": "RUBISE Home Alarm の主要なサブシステムの状態を、コンパクトなカードで表示します。",
        "notifications": {
          "title": "通知先",
          "ok": "有効な通知先にすべて接続できます",
          "unavailable": "利用不可の通知先 {{count}}件",
          "disabled": "通知は無効です"
        },
        "sensors": {
          "title": "センサーの概要",
          "ok": "アクティブなセンサーはありません",
          "active": "アクティブなセンサー {{count}}件"
        },
        "system": {
          "title": "システムのセットアップ",
          "ok": "基本のセットアップは完了しているようです",
          "historyOff": "履歴パネルは無効です"
        },
        "automation": {
          "title": "オートメーションの概要",
          "summary": "リアクション {{reactions}}件 · スケジュール {{schedules}}件",
          "invalid": "無効なスケジュール {{count}}件"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "ランタイム稼働中",
          "enabled": "有効です。アクティビティを待機中",
          "disabled": "内蔵 RF Bridge は無効です"
        },
        "esphome": {
          "title": "ESPHome マネージャー",
          "summary": "管理対象デバイス {{count}}台",
          "empty": "管理対象のデバイスはありません"
        }
      },
      "attention": {
        "title": "要確認",
        "description": "理由と影響が明確な、対応が必要な項目です。",
        "notificationsDisabled": {
          "title": "通知が無効です",
          "description": "RUBISE は通知を送信しない設定になっています。",
          "reason": "全体の「通知」スイッチがオフです。",
          "impact": "アラーム、SOS、センサーアラートのイベントは記録される場合がありますが、設定された通知先を通じて誰にも通知されません。"
        },
        "noNotificationTargets": {
          "title": "通知先が設定されていません",
          "description": "アラートの送信先がありません。",
          "reason": "モバイルアプリ、notifyサービス、カスタムイベントの通知先がいずれも設定されていません。",
          "impact": "通知が有効でも、RUBISE にはアラームやセンサーアラートのメッセージの送信先がありません。"
        },
        "notificationUnavailable": {
          "title": "利用不可の通知先 {{count}}件",
          "description": "有効な通知先のうち、1つ以上に現在接続できません。",
          "reason": "有効な通知先 {{count}}件が、利用不可または可用性の欠落を報告しています。",
          "impact": "重要なアラームやセンサーアラートの通知が、想定したすべてのデバイスやサービスに届かない可能性があります。"
        },
        "noManagedSensors": {
          "title": "管理対象のアラームセンサーがありません",
          "description": "評価対象となる、管理対象のセンサーがアラームにありません。",
          "reason": "RUBISE の管理対象センサーが設定されていません。",
          "impact": "センサーを追加して割り当てるまで、ゾーンと警戒モードでは住まいを保護できません。"
        },
        "activeSensors": {
          "title": "アクティブなセンサー {{count}}件",
          "description": "アラームの状態によって関連するセンサーが、アクティブになっています。",
          "reason": "アラームが警戒中、警戒開始中、保留中、または作動中で、{{count}}件のセンサーがアクティブです。",
          "impact": "開いている、またはアクティブなセンサーは、準備状況、入場/退場遅延、現在の作動状況に影響する場合があります。"
        },
        "sensorAlertsDisabled": {
          "title": "センサーアラートは設定済みですが無効です",
          "description": "無音の在室アラートは設定されていますが、発報しません。",
          "reason": "センサーアラート機能が無効なまま、{{count}}件のセンサーアラートルールがあります。",
          "impact": "メインのアラームには影響しませんが、通知のみのこれらのルールは、一致するセンサーやゾーンがアクティブになっても通知しません。"
        },
        "historyDisabled": {
          "title": "履歴パネルは無効です",
          "description": "詳細なネイティブの履歴パネルが登録されていません。",
          "reason": "「アラーム履歴」パネルの設定がオフです。",
          "impact": "概要には引き続き最近のアクティビティの簡易的な要約を表示できますが、詳細なタイムライン、リプレイ、ヒートマップ、エクスポートはサイドバーから利用できません。"
        },
        "noAdmins": {
          "title": "管理者ユーザーが設定されていません",
          "description": "現在、管理者ロールを持つ RUBISE ユーザーがいません。",
          "reason": "ユーザー一覧に、管理者ロールのユーザーが1人もいません。",
          "impact": "管理者専用の操作には管理者アカウントが必要なため、管理や復旧の手順が分かりにくくなる場合があります。"
        },
        "invalidSchedules": {
          "title": "無効なスケジュール {{count}}件",
          "description": "一部のレシピのスケジュールを、スケジューラーに登録できませんでした。",
          "reason": "{{count}}件のスケジュールで、時刻、曜日、アクション、または安全に関する設定が無効です。",
          "impact": "これらのスケジュールは、設定が修正されるまで実行されません。"
        },
        "noNextRun": {
          "title": "次回実行がないスケジュール {{count}}件",
          "description": "一部の有効なスケジュールで、今後の実行予定がありません。",
          "reason": "{{count}}件のスケジュールは有効ですが、今後の実行時刻がありません。",
          "impact": "意図的に対象外にしている場合もありますが、曜日、時刻、アクション、モードの制限の調整が必要な場合もあります。"
        },
        "rfBridgeDisabled": {
          "title": "ペアリング済みセンサーがあるのに RF Bridge が無効です",
          "description": "ペアリング済みの RF センサーがありますが、内蔵 RF Bridge のランタイムがオフです。",
          "reason": "内蔵の RF 受信が無効のまま、RF Bridge にペアリング済みのセンサーが保存されています。",
          "impact": "保存済みの RF センサーの定義は残りますが、リアルタイムの RF アクティビティは内蔵ブリッジでは処理されません。"
        },
        "rfWarnings": {
          "title": "RF Bridge の警告 {{count}}件",
          "description": "RF Bridge の診断で、確認が必要な可能性のある警告グループが見つかりました。",
          "reason": "現在、RF Bridge の警告グループが{{count}}件報告されています。",
          "impact": "一部の RF センサーに、マッピング、認識、抑制、作動可否の問題がある可能性があります。"
        },
        "esphomeWarnings": {
          "title": "ESPHome の警告 {{count}}件",
          "description": "ESPHome マネージャーに、生成時またはデバイスレベルの警告があります。",
          "reason": "現在、ESPHome の警告が{{count}}件報告されています。",
          "impact": "生成されたパネルや管理対象モジュールは動作する場合もありますが、使用前に設定を確認してください。"
        },
        "labels": {
          "reason": "理由:",
          "impact": "重要な理由:"
        },
        "dismiss": "非表示にする",
        "dismissAria": "{{title}}を非表示にする",
        "showDismissed": "非表示の項目を表示({{count}})",
        "dismissedDescription": "現在の通知は非表示になっています。関連する状態が変化すると、再び表示されます。",
        "notificationRuleNoRecipients": {
          "title": "「{{rule}}」は誰にも通知しません",
          "description": "この通知はオンですが、どのグループにも有効なスマートフォンや通知先がありません。",
          "reason": "このルールのグループがすべて空であるか、そのデバイスが無効、または管理者に割り当てられていません。",
          "impact": "この状態では RUBISE は記録するだけで、誰にも通知が届きません。グループにデバイスを追加するか、別のグループを選んでください。"
        }
      },
      "registry": {
        "description": "共有のバックエンドチェックに基づく、現在の運用状態です。問題のないオプションのシステムはコンパクトに表示されます。",
        "openConfiguration": "設定を確認",
        "healthySystems": "正常なシステム({{count}})",
        "loading": "システムの状態を読み込み中です。",
        "states": {
          "healthy": "OK",
          "informational": "情報",
          "degraded": "要確認",
          "critical": "重大",
          "unknown": "不明",
          "disabled": "無効",
          "not_configured": "未設定"
        },
        "categories": {
          "core_protection": "コア保護",
          "communications": "通信",
          "automation": "オートメーション",
          "integrity": "整合性とメンテナンス"
        },
        "providers": {
          "alarm_runtime": "アラームランタイム",
          "protection_coverage": "保護の範囲",
          "sensors": "センサー",
          "credentials_access": "認証情報とアクセス",
          "notifications": "通知の送信",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "レシピとスケジュール",
          "sensor_alerts": "センサーアラート",
          "storage": "ストレージの状態",
          "backup_recovery": "バックアップと復旧",
          "sos_duress": "SOS / 強迫",
          "capability_registry": "アラームアクション",
          "guided_test": "アラームのガイド付きテスト",
          "phone_departure": "スマートフォンの外出検知",
          "history_retention": "履歴の保持",
          "configuration_sync": "設定の同期",
          "cameras": "カメラ"
        },
        "summary": {
          "sos": "SOSインシデント発生中: {{active}}",
          "phoneDeparture": "スマートアームのルール {{rules}}件、位置情報プロファイル {{profiles}}件",
          "capabilities": "登録済みターゲット {{targets}}件、利用不可 {{unavailable}}件",
          "sync": "設定リビジョン {{revision}} は同期済みです",
          "history": "履歴の保持期間: {{days}}日",
          "guidedTest": "ガイド付きテストの状態: {{status}}",
          "alarmRuntime": "現在の状態: {{state}}",
          "protection": "有効なモード {{modes}}件が、センサー {{sensors}}件を保護しています",
          "sensors": "有効 {{enabled}}件、利用不可 {{unavailable}}件",
          "notifications": "有効な通知先 {{eligible}}件のうち {{available}}件に接続できます",
          "mqtt": "有効なサブスクリプション {{subscriptions}}件",
          "rfBridge": "ペアリング済みセンサー {{paired}}件、ランタイム稼働中: {{runtime}}",
          "esphome": "有効なデバイス {{enabled}}台、利用不可 {{unavailable}}台、ライブ状態の取得待ち {{unknown}}台",
          "recipes": "有効なオートメーション {{active}}件、無効 {{invalid}}件",
          "sensorAlerts": "ルール {{rules}}件、一時停止 {{suspended}}件",
          "storage": "正規のストレージへの書き込みを監視しています",
          "backup": "利用可能な復旧スナップショット {{snapshots}}件",
          "checkFailed": "この状態チェックを完了できませんでした",
          "unknown": "現在、状態は不明です",
          "access": "ユーザー {{users}}人、管理者 {{admins}}人",
          "cameras": "使用中のカメラ検出 {{enabled}}件、利用不可 {{unavailable}}件",
          "sosClear": "アクティブなSOSインシデントはありません · 送信先: {{targets}}",
          "sosActive": "SOSインシデント発生中 · 送信先: {{targets}}",
          "rfBridgeRunning": "受信機は稼働中 · ペアリング済みセンサー: {{paired}}",
          "rfBridgeStopped": "受信機は停止中 · ペアリング済みセンサー: {{paired}}"
        },
        "metrics": {
          "needs_review": "要確認",
          "active_incident": "アクティブなインシデント",
          "delivery_targets": "送信先",
          "profiles": "プロファイル",
          "targets": "ターゲット",
          "revision": "リビジョン",
          "retention_days": "保持日数",
          "active_session": "アクティブなセッション",
          "state": "状態",
          "transition": "遷移",
          "enabled_modes": "有効なモード",
          "protected_sensors": "保護対象のセンサー",
          "zones": "ゾーン",
          "enabled": "有効",
          "unavailable": "利用不可",
          "active": "アクティブ",
          "users": "ユーザー",
          "admins": "管理者",
          "reachable": "接続可能",
          "needs_attention": "要確認",
          "unknown": "不明",
          "subscriptions": "サブスクリプション",
          "available": "利用可能",
          "paired": "ペアリング済み",
          "runtime": "ランタイム",
          "warnings": "警告",
          "invalid": "無効",
          "rules": "ルール",
          "suspended": "一時停止中",
          "write_failures": "書き込みの失敗",
          "blocked": "書き込みのブロック",
          "recovery_snapshots": "復旧スナップショット",
          "history_pending": "保存待ちの履歴",
          "oldest_unsaved_seconds": "最も古い未保存の変更",
          "unmerged_bytes": "未統合の履歴",
          "merge_failures": "統合の失敗",
          "cleanup_backlog": "クリーンアップの滞留",
          "rf_pending": "保存待ちの RF 学習",
          "rf_unmerged_bytes": "未統合の RF 学習",
          "rf_commit_ms": "RF の前回の保存時間",
          "rf_cleanup_backlog": "RF クリーンアップの滞留",
          "pending_mutation_estimated_bytes": "未保存の変更のサイズ",
          "pending_mutation_count": "未保存の変更",
          "capacity_warning": "ディスク空き容量が少なくなっています",
          "capacity_available": "ディスク確認は正常です",
          "recovery_archive_bytes": "復旧アーカイブのサイズ"
        },
        "issues": {
          "guidedTest": {
            "title": "最新のガイド付きテストの確認が必要です",
            "description": "{{count}}件のテスト項目が失敗したか、管理者の確認が必要です。",
            "impact": "これらのテスト項目が解決されるまで、保護が完全に検証されたとは見なさないでください。",
            "description_one": "{{count}}件のテスト項目が失敗したか、管理者の確認が必要です。"
          },
          "alarmUnavailable": {
            "title": "アラームランタイムを利用できません",
            "description": "メインのアラームエンティティが現在読み込まれていません。",
            "impact": "ランタイムが回復するまで、アラームの状態と安全に関する操作は信頼できません。"
          },
          "transition": {
            "title": "アラームの遷移の確認が必要です",
            "description": "遷移の診断で、ウォッチドッグの状態に不整合または失敗が報告されました。",
            "impact": "入場遅延または退場遅延が、想定どおりに完了しない場合があります。"
          },
          "noModes": {
            "title": "有効なアラームモードがありません",
            "description": "すべてのアラームモードが無効のため、警戒できません。",
            "impact": "住まいに、使用可能な警戒モードがありません。"
          },
          "sensorsUnavailable": {
            "title": "利用不可の有効なセンサー {{count}}件",
            "description": "設定済みの保護センサーが、Home Assistant で見つからないか、利用できません。",
            "impact": "影響を受ける場所で、侵入のアクティビティが報告されない場合があります。",
            "title_one": "利用不可の有効なセンサー {{count}}件"
          },
          "notificationTarget": {
            "title": "通知先の確認が必要です",
            "description": "有効な通知先が現在利用できません({{reason}})。",
            "impact": "この通知先に送られるアラームやSOSのメッセージが届かない可能性があります。"
          },
          "mqtt": {
            "title": "MQTT は有効ですが利用できません",
            "description": "MQTT ブリッジが、Home Assistant の MQTT インテグレーションを現在使用できません。",
            "impact": "設定済みの MQTT の入力と出力が更新されなくなる場合があります。"
          },
          "rfRuntime": {
            "title": "RF Bridge のランタイムが非アクティブです",
            "description": "内蔵 RF Bridge は有効ですが、稼働中のランタイムがありません。",
            "impact": "ペアリング済みの RF センサーのアクティビティが、アラームに届かない可能性があります。"
          },
          "esphome": {
            "title": "{{name}}は利用できません",
            "description": "RUBISE は、このデバイスが動作していることを確認できません。動作中のデバイスは少なくとも 1 分に 1 回 RUBISE を呼び出しますが、最近は届いていません。Home Assistant では利用可能と表示されることがあります。",
            "impact": "このパネルまたはモジュールは、アラームの更新を受信または送信できない可能性があります。"
          },
          "sensorAlerts": {
            "title": "センサーアラートのルールを手動で修復する必要があります",
            "description": "{{count}}件のルールで通知の依存関係が失われ、自動では復元できません。",
            "impact": "これらのルールは、通知先が確認されるまでアラートを送信しません。",
            "description_one": "{{count}}件のルールで通知の依存関係が失われ、自動では復元できません。"
          },
          "sensorAlertsSuspended": {
            "title": "センサーアラートのルールが一時停止中です",
            "description": "{{count}}件のルールが、削除された通知デバイスの復帰を待っています。",
            "impact": "これらのルールは安全に保たれていますが、利用可能な経路が戻るまで送信できません。",
            "description_one": "{{count}}件のルールが、削除された通知デバイスの復帰を待っています。"
          },
          "storage": {
            "title": "正規のストレージへの書き込みに失敗しています",
            "description": "RUBISE は、ストレージへの書き込みの連続失敗を{{count}}回検出しました。",
            "impact": "設定の変更が再起動後に残らない可能性があります。ストレージの状態をすぐに確認してください。"
          },
          "backup": {
            "title": "バックアップからの復旧に失敗しました",
            "description": "最新の復元ジャーナルで、復旧またはロールバックの失敗が報告されています。",
            "impact": "次に復元する前に、設定の整合性を確認する必要があります。"
          },
          "checkFailed": {
            "title": "システムの状態チェックに失敗しました",
            "description": "1つのサブシステムが、現在の状態を算出できませんでした。",
            "impact": "他の状態の結果は有効ですが、このサブシステムの状態は不明です。"
          },
          "history": {
            "title": "履歴の保持設定が無効です",
            "description": "アラーム履歴は有効ですが、保持期間が正しくありません。",
            "impact": "設定が修正されるまで、履歴のクリーンアップや保持が想定どおりに動作しません。"
          },
          "sos": {
            "title": "SOS の通知経路がありません",
            "impact": "通知経路が復旧するまで、緊急メッセージを送信できません。",
            "description": "SOS または強迫のインシデントが発生中ですが、利用可能な有効な通知先がありません。"
          },
          "capabilities": {
            "title": "アラームアクションのターゲットの確認が必要です",
            "description": "有効なアクションのターゲット {{count}}件が、明示的に利用不可になっています。",
            "impact": "これらのターゲットを使うレシピや操作が、完了しない場合があります。"
          },
          "phoneDeparture": {
            "title": "スマートフォンの外出検知プロファイルの確認が必要です",
            "description": "スマートアームまたは位置情報のプロファイル {{count}}件で、依存関係が無効です。",
            "impact": "これらのプロファイルが修復されるまで、外出検知による警戒が実行されない場合があります。"
          },
          "cameraDetection": {
            "title": "利用不可のカメラ検出入力 {{count}}件",
            "impact": "影響を受けるカメラのアラームまたはアラートのチャンネルで、新しい検出を報告できません。",
            "description": "設定済みのカメラ検出エンティティが、Home Assistant で見つからないか、利用できません。"
          },
          "noProtectingSensors": {
            "title": "家を守るセンサーがありません",
            "description": "センサーはありますが、有効な警戒モードで使われていません。",
            "impact": "センサーのあるゾーンをいずれかのモードが監視するまで、警戒しても何も検知されません。"
          },
          "sensorAlertsNoPhone": {
            "description": "通知する相手がいないアラートルール: {{count}}件"
          },
          "esphomeFirmware": {
            "title": "{{name}}には新しいファームウェアが必要です",
            "description": "このデバイスのファームウェアは、このバージョンの RUBISE には古すぎるため、送信した内容がまったく届きません。RUBISE パネルで「ESPHome マネージャー」を開き、デバイスのファイルを再生成して書き込んでください。",
            "impact": "それまでは、キーパッドやリーダーで警戒の開始や解除ができず、リレーは 433 MHz センサーの信号を伝えません。"
          },
          "esphomeRfSensors": {
            "title": "433 MHz センサーが古い状態を表示している可能性があります",
            "description": "動作を確認できたリレーがないため、RUBISE は 433 MHz センサー（{{count}}）から何も受信していません。各センサーは最後の状態を表示し続けます。",
            "impact": "開いているドアが閉まっていると表示されることがあり、これらのセンサーはアラームを作動させられません。"
          }
        },
        "details": "詳細({{count}})",
        "noConfigured": "設定済みのシステムはありません"
      },
      "activity": {
        "title": "最近のアクティビティ",
        "description": "最近のセンサーアクティビティの簡易ビューです。完全なイベントログは履歴で確認できます。",
        "empty": "最近のアクティビティはまだありません。",
        "unknownTime": "時刻不明",
        "justNow": "たった今",
        "minutesAgo": "{{count}}分前",
        "hoursAgo": "{{count}}時間前"
      },
      "quickActions": {
        "title": "クイックアクション",
        "description": "適切なセットアップや管理の画面に移動します。",
        "sensors": "センサー",
        "sensorAlerts": "センサーアラート",
        "notifications": "通知",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome マネージャー",
        "recipes": "レシピ",
        "alarmCard": "アラームカード",
        "history": "履歴",
        "guidedTest": "アラームのガイド付きテストを実行"
      }
    },
    "users": {
      "title": "ユーザー",
      "addUser": "ユーザーを追加",
      "editUser": "ユーザーを編集",
      "name": "名前",
      "role": "ロール",
      "pin": "PINコード",
      "adminPin": "管理者のPINコード",
      "adminPinAddHelp": "ユーザーの追加を承認するために必要です",
      "accountEnabled": "アカウントを有効にする",
      "noUsers": "ユーザーが設定されていません",
      "credentials": "認証情報",
      "credentialEnrollment": "認証情報の登録",
      "pinLockout": "PINコードのロックアウト",
      "sosDuressMode": "SOS / 強迫モード",
      "sosSources": "SOSのソース",
      "rfidTags": "RFIDタグ",
      "fingerprints": "指紋",
      "roles": {
        "admin": "管理者",
        "user": "ユーザー",
        "guest": "ゲスト"
      },
      "errors": {
        "adminPinRequiredAdd": "ユーザーを追加するには管理者のPINコードが必要です",
        "nameRequired": "名前は必須です",
        "pinRequired": "PINコードは必須です",
        "pinMin4": "PINコードは4桁以上にしてください",
        "addFailed": "ユーザーを追加できませんでした",
        "saveFailed": "ユーザーを保存できませんでした",
        "currentAdminPinRequired": "現在の管理者のPINコードは必須です",
        "newPinRequired": "新しいPINコードは必須です",
        "pinsDoNotMatch": "PINコードが一致しません",
        "changePinFailed": "PINコードを変更できませんでした",
        "adminPinRequiredRemove": "ユーザーを削除するには管理者のPINコードが必要です",
        "removeFailed": "ユーザーを削除できませんでした",
        "lockoutMaxFailures": "最大失敗回数は1から50の間にしてください",
        "lockoutInitial": "最初のロックアウト時間は1秒から86400秒の間にしてください",
        "lockoutMultiplier": "倍率は1から100の間にしてください",
        "confirmDefaultSosPin": "SOSを有効にする前に、既定のSOS用PINコードを確認してください",
        "adminPinRequired": "管理者のPINコードは必須です",
        "sosPinMin6": "SOS用PINコードは6桁以上にしてください",
        "pickManagedSensor": "先に管理対象のセンサーを選んでください",
        "managedSensorNotFound": "管理対象のセンサーが見つかりません",
        "selectManagedPanel": "管理対象のアラームパネルを選んでください",
        "credentialStartFailed": "登録を開始できませんでした",
        "credentialUpdateFailed": "認証情報を更新できませんでした",
        "credentialRemoveFailed": "認証情報を削除できませんでした",
        "credentialCancelFailed": "登録をキャンセルできませんでした",
        "fingerprint_slot_in_use": "このスロットは現在、別の指紋が使用しています。この指紋を削除して、指を登録し直してください。",
        "enrollment_active": "別の登録がまだ進行中です。先にキャンセルするか、終わるまでお待ちください。"
      },
      "lockout": {
        "enable": "ロックアウトを有効にする",
        "enableHelp": "PINコードの入力に連続して失敗すると、アクセスをロックします",
        "logFailedAttempts": "失敗した試行を記録",
        "logFailedAttemptsHelp": "失敗したPINコードを、アクティビティ履歴に記録します",
        "maxFailures": "ロックアウトまでの最大失敗回数",
        "maxFailuresHelp": "最初のロックアウトが発生する、連続した誤入力の回数です",
        "initialDuration": "最初のロックアウト時間",
        "initialDurationHelp": "最初のロックアウトが続く時間です",
        "escalationMultiplier": "増加倍率",
        "escalationMultiplierHelp": "以降のロックアウトは、この倍数だけ長くなります",
        "units": {
          "failures": "回",
          "seconds": "秒",
          "multiplier": "倍"
        }
      },
      "sos": {
        "warning": "SOSのソースは、緊急専用の入力にしてください。管理対象のセンサーをここで使うと、非表示のSOSゾーンに移され、通常のすべてのアラームモードから除外されます。",
        "activeIncident": "発生中のインシデント: {{type}}({{time}})",
        "noActiveIncident": "アクティブなSOSインシデントはありません",
        "enable": "SOS / 強迫モードを有効にする",
        "enableHelp": "強迫用のPINコードと設定済みのソースで、SOSインシデントを作成できるようにします",
        "confirmDefaultPin": "既定のSOS用PINコードを確認",
        "confirmDefaultPinHelp": "緊急用PINコードが既定値のままの場合、有効にする前に必要です。",
        "enablePin": "SOS用PINコードを有効にする",
        "enablePinHelp": "警戒と解除の操作で、専用のSOS用PINコードを認識します",
        "allowDuringLockout": "ロックアウト中も許可",
        "allowDuringLockoutHelp": "PINコードのロックアウト中も、SOS用と強迫用のPINコードを使えるようにします。PINコードを3回間違えると、ロックアウトが終わるまですべてのPINコードが使えなくなります。",
        "pinBehavior": "PINコードの動作",
        "pinBehaviorHelp": "サイレント解除は、強制的に解除させられる状況を想定しています",
        "sourceBehavior": "ソースの動作",
        "sourceBehaviorHelp": "「単独SOS」では、アラームの状態は変わりません",
        "silentDisarm": "サイレント解除",
        "standaloneSos": "単独SOS",
        "logIncidents": "SOSインシデントを記録",
        "logIncidentsHelp": "管理者専用のSOS監査ログにエントリーを保存します",
        "requireAdminClear": "解決に管理者のPINコードを必須にする",
        "requireAdminClearHelp": "有効にすると、インシデントの解決に管理者のPINコードが必要になります",
        "notifyGroupsHelp": "sos_triggered 通知ルールの通知先です",
        "notifyDevices": "デバイスに通知",
        "notifyDevicesHelp": "sos_triggered 通知ルールの、デバイスを直接指定した通知先です",
        "noEnabledDevices": "有効なデバイスがありません",
        "noSources": "SOSのソースが設定されていません",
        "sourceMetaManaged": "管理対象のセンサー {{id}} - {{summary}}",
        "sourceMetaLegacy": "従来のソース",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "SOS用PINコードを変更",
        "addSource": "ソースを追加",
        "changePinTitle": "SOS用PINコードを変更",
        "newPin": "新しいSOS用PINコード",
        "confirmPin": "SOS用PINコードを確認",
        "pinMinHelp": "6桁以上",
        "clearIncidentTitle": "SOSインシデントを解決",
        "clearWarning": "SOSを解決すると、進行中のインシデントが確認されます。",
        "clearAdminDisabled": "解決操作に管理者のPINコードを必須とする設定は無効です。",
        "clearPolicyTitle": "解決のポリシー",
        "clearPolicyWarning": "この設定を変更するには、管理者のPINコードが必要です。",
        "addSourceTitle": "SOSのソースを追加",
        "editSourceTitle": "SOSのソースを編集",
        "sourceDialogWarning": "SOSのソースは、先に「センサー」または「デバイス」タブで管理対象のセンサーとして追加する必要があります。ここでは緊急専用のセンサーを選んでください。通常のゾーンから外され、非表示のSOSゾーンに移されます。",
        "sourceDialogHelp": "選択したセンサーが、RF Bridge イベント、HAエンティティのバインディング、外部イベントのソース、または手動/カスタムセンサーのインジェクトのいずれかから、この管理対象のセンサーに解決される入力であれば、SOSを作動させることができます。",
        "pickManagedSensor": "管理対象のセンサーのソースを選択...",
        "noManagedSensors": "利用できる管理対象のセンサーがありません。先に「センサー」または「デバイス」で緊急用の入力を追加してから、ここに戻ってください。",
        "supportedThrough": "対応する経路: {{summary}}",
        "movedToTab": "SOSと強迫の動作は、SOS / 強迫タブで設定するようになりました。ユーザーの認証情報はここに残り、緊急時の動作、ソース、インシデントのツールは専用のワークフローにあります。",
        "openSosTab": "SOS / 強迫を開く"
      },
      "dialogs": {
        "changePinTitle": "PINコードを変更 - {{name}}",
        "currentAdminPin": "現在の管理者のPINコード",
        "newPin": "新しいPINコード",
        "confirmNewPin": "新しいPINコードを確認",
        "removeUserTitle": "ユーザーを削除 - {{name}}",
        "removeUserWarning": "{{name}}をシステムから完全に削除します。今後のアクティビティログには、その名前が表示されなくなります。履歴を保ったままアクセスを防ぐには、代わりに「編集」からアカウントを無効にしてください。",
        "removalAuthHelp": "削除を承認するために必要です",
        "removeUser": "ユーザーを削除"
      },
      "credentialsPanel": {
        "help": "ハードウェア認証情報は、このユーザーの既存のロールの権限に従います。",
        "addTag": "タグを追加",
        "addRfid": "RFIDを追加",
        "addFingerprint": "指紋を追加",
        "rfidTags": "RFIDタグ",
        "fingerprints": "指紋",
        "tagIdentities": "タグの識別情報",
        "noRfid": "割り当てられたRFID認証情報はありません。",
        "noFingerprints": "割り当てられた指紋認証情報はありません。",
        "noTagIdentities": "割り当てられた統合タグの識別情報はありません。",
        "rfidTag": "RFIDタグ",
        "fingerprint": "指紋",
        "tagIdentity": "タグの識別情報",
        "noTagAliases": "エイリアスなし",
        "linkAlias": "エイリアスをリンク",
        "revokeAlias": "エイリアスを取り消し",
        "deleteAlias": "エイリアスを削除",
        "revoked": "取り消し済み",
        "unverified": "未検証",
        "finger": "指 {{id}}",
        "maskedUidUnavailable": "マスクされたUIDは利用できません",
        "panel": "パネル {{id}}",
        "confidence": "信頼度 {{value}}",
        "created": "作成日 {{value}}",
        "lastUsed": "最終使用 {{value}}",
        "noActiveEnrollment": "進行中の認証情報の登録はありません。",
        "fingerprintEnrollmentActive": "指紋の登録中",
        "rfidEnrollmentActive": "RFIDの登録中",
        "tagEnrollmentActive": "タグの登録中",
        "enrollmentUser": "ユーザー: {{user}}",
        "enrollmentPanel": "パネル: {{panel}}",
        "enrollmentReader": "リーダー: {{reader}}",
        "enrollmentStarted": "開始: {{time}}",
        "enrollmentExpires": "有効期限: {{time}}",
        "fingerSlot": "指のスロット: {{id}}",
        "tagScanProgress": "読み取ったタグのスキャン: 2回中{{count}}回。確認のため、同じタグをもう一度スキャンしてください。",
        "capturedAlias": "読み取ったエイリアス: {{value}}",
        "cancelEnrollment": "登録をキャンセル",
        "addCredentialTitle": "{{type}}を追加 - {{user}}",
        "addTagTitle": "タグを追加 - {{user}}",
        "linkAliasTitle": "エイリアスをリンク - {{name}}",
        "enrollHelp": "選択した管理対象のアラームパネルで、3分間の登録ウィンドウを開始します。次の{{event}}が、このユーザーに紐づけられます。",
        "tagEnrollHelp": "ガイド付きのタグ登録ウィンドウを開始します。登録中のスキャンはセットアップ専用に読み取られ、アラームの警戒や解除は行われません。同じタグを2回スキャンしてから、確認してください。",
        "linkAliasHelp": "選択したタグの識別情報に、新しいリーダー固有のエイリアスをリンクします。既存の識別情報と権限は変わりません。",
        "fingerprintCompletion": "指紋の登録の完了",
        "rfidScan": "RFIDタグのスキャン",
        "selectPanel": "管理対象のアラームパネルを選択...",
        "defaultHaTagReader": "Home Assistant の既定のタグリーダー",
        "labelOptional": "ラベル(任意)",
        "fingerprintLabelHelp": "保存された指紋の分かりやすい名前",
        "rfidLabelHelp": "保存されたタグの分かりやすい名前",
        "tagIdentityLabelHelp": "この統合タグの識別情報の分かりやすい名前",
        "startEnrollment": "登録を開始",
        "startTagEnrollment": "タグの登録を開始",
        "starting": "開始中...",
        "confirmTagTitle": "タグの登録を確認",
        "confirmTagHelp": "確認済みのタグエイリアス{{value}}を確定します。タグの生IDは、このパネルには表示も保存もされません。",
        "confirmTag": "タグを確定",
        "confirming": "確定中...",
        "confirmTagFailed": "タグの登録を確定できませんでした。",
        "tagProtection": "タグの保護",
        "compositeProtected": "UID + NDEF で保護",
        "compositeProtectedHelp": "厳密な複合検証には、PN532 リーダーで同じハードウェアUIDと、順序どおりの完全なNDEFコンテンツが必要です。",
        "uidOnlyLegacy": "UIDのみ · 保護が弱い",
        "uidOnlyLegacyHelp": "この従来の認証情報はハードウェアUIDのみを検証するため、複製される可能性があります。PN532 リーダーで2回スキャンし直すと、アップグレードされます。",
        "compositeEnrollmentHelp": "この PN532 リーダーは、2回の一致するスキャンの後、厳密な UID + 完全な NDEF のフィンガープリントを保存します。",
        "uidOnlyEnrollmentWarning": "このリーダーはNDEFを検証できません。登録はUIDのみになり、複製への保護が弱くなります。",
        "tagDetails": "安全なタグの詳細",
        "haUuidPresent": "Home Assistant のタグUUIDあり",
        "haUuidAbsent": "Home Assistant のタグUUIDなし",
        "uidStage": "ハードウェアUID",
        "ndefStage": "NDEFコンテンツ",
        "haUuidStage": "Home Assistant のUUID",
        "notRequired": "不要",
        "revokeAliasTitle": "タグのエイリアスを取り消し",
        "revokeAliasHelp": "{{value}}を取り消すと、このエイリアスは無効になりますが、監査証跡とタグの識別情報の記録は保持されます。",
        "deleteAliasTitle": "タグのエイリアスを削除",
        "deleteAliasHelp": "{{value}}を削除すると、この識別情報からエイリアスが取り除かれます。無効になった記録を残したい場合は、取り消しを使ってください。",
        "removeRfidTitle": "RFIDタグを削除",
        "removeFingerprintTitle": "指紋を削除",
        "removeHelp": "{{name}}を削除します。指紋の削除では、バックエンドのマッピングを削除する前に、物理リーダーからもスロットが削除されます。",
        "removing": "削除中...",
        "cancelTitle": "認証情報の登録をキャンセル",
        "cancelHelp": "同じセッションからのキャンセルでは、通常は管理者のPINコードは不要です。バックエンドが要求する場合は、ここに入力してもう一度お試しください。",
        "adminPinOptional": "管理者のPINコード(任意)",
        "cancelling": "キャンセル中...",
        "enrollmentErrors": {
          "wrong_reader": "選択したリーダーでスキャンしてください。",
          "wrong_source": "選択したソースの種類でスキャンしてください。",
          "reader_enrollment_disabled": "このリーダーでは登録が無効です。",
          "credential_value_missing": "スキャンに、使用できるタグの値が含まれていませんでした。",
          "enrollment_mismatch": "2回目のスキャンが1回目と一致しませんでした。同じタグをもう一度スキャンしてください。",
          "ndef_unavailable": "リーダーが、この認証情報に必要なNDEFメッセージを読み取れませんでした。",
          "ndef_malformed": "タグから返されたNDEFコンテンツが不正です。",
          "ndef_too_large": "NDEFメッセージが、2 KiB の安全上限を超えています。",
          "reader_cannot_verify_composite": "選択したリーダーは、複合タグ認証情報を検証できません。最新の RUBISE ファームウェアを搭載した PN532 リーダーを使ってください。",
          "ha_tag_uuid_invalid": "NDEFメッセージに、無効な Home Assistant のタグUUIDが含まれています。",
          "device_failed": "指紋モジュールが登録を完了できませんでした。",
          "fingerprint_slot_owned": "この指紋は、すでに RUBISE ユーザーに登録されています。何も変更されていません。",
          "storage_write_failed": "モジュールが指紋テンプレートを保存できませんでした。モジュールを確認して、再試行してください。",
          "features_not_found": "センサーが十分な指紋の特徴を抽出できませんでした。指を置き直して、もう一度お試しください。",
          "sensor_error": "指紋センサーが登録操作を拒否しました。接続を確認して、もう一度お試しください。",
          "image_too_messy": "指紋の画像が不鮮明すぎました。センサーを掃除し、指を置き直して、もう一度お試しください。",
          "invalid_slot": "モジュールが、選択した指紋スロットを拒否しました。保存済みスロットの一覧を更新して、もう一度お試しください。",
          "scans_do_not_match": "2回の指紋スキャンが一致しませんでした。何も登録されていません。同じ指で、スキャンの間に置き直して、もう一度お試しください。",
          "wrong_reader_named": "このスキャンは「{{reader}}」からのものです。選択したリーダーでスキャンするか、キャンセルして「{{reader}}」を選んでください。",
          "wrong_reader_disabled": "このスキャンは、無効になっている「{{reader}}」からのものです。キャンセルし、「リーダーのバインディング」で「{{reader}}」を有効にしてから、もう一度登録して選択してください。",
          "credential_used_by_action_tag": "このタグはすでにアクションを実行するため、個人用タグにはできません。"
        },
        "tagVerified": "タグを確認しました - 一致するスキャンを2回中2回読み取りました。",
        "waitingForConfirmation": "管理者の確認を待っています。",
        "confirmationExpiresIn": "確認の有効期限まで: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "管理者のPINコードが受け付けられませんでした。確認済みのタグは、引き続き確定を待っています。",
          "config_lock_required": "設定ロックの認可が必要です。",
          "enrollment_not_found": "この登録セッションは存在しなくなりました。登録をやり直してください。",
          "enrollment_not_verified": "確定する前に、同じタグを2回スキャンしてください。",
          "enrollment_expired": "タグのスキャン時間が切れました。登録をやり直してください。",
          "confirmation_expired": "確認の有効時間が切れました。登録をやり直してください。",
          "credential_missing": "確認済みの認証情報が利用できなくなりました。登録をやり直してください。",
          "credential_already_assigned_same_user": "このタグは、すでにこのユーザーに割り当てられています。",
          "credential_already_assigned_other_user": "このタグは、すでに別の RUBISE ユーザーに割り当てられています。再登録する前に、削除または移管してください。",
          "user_not_found": "選択したユーザーは存在しなくなりました。",
          "reader_not_found": "選択したタグリーダーは存在しなくなりました。",
          "reader_disabled": "選択したタグリーダーは無効です。",
          "storage_failed": "認証情報を保存できませんでした。確認済みのタグは引き続き利用できます。もう一度お試しください。",
          "instance_reloaded": "RUBISE Home Alarm が再読み込みされたため、登録はキャンセルされました。登録をやり直してください。"
        },
        "fingerprintSavedAs": "{{label}}として保存しました。",
        "enrollmentExpiresIn": "登録の有効期限まで: {{time}}",
        "fingerprintSuccess": "指紋を登録しました。",
        "fingerprintFailed": "指紋の登録が終了しました: {{reason}}",
        "fingerprintProgress": "指紋の読み取り {{current}}/{{total}} を受け付けました。",
        "fingerprintReposition": "指を離し、置き直して、もう一度スキャンしてください。",
        "fingerprintReady": "同じ指をセンサーに{{total}}回置いてください。読み取りが受け付けられるたびに、指を離して置き直してください。",
        "fingerprintFinalizing": "2回のスキャンが受け付けられました。保存されたテンプレートを検証し、保護されたバインディングを確定しています...",
        "tagReaderChoiceHelp": "タグをスキャンするリーダーを選んでください。登録を開始したら、タグを2回スキャンします。",
        "tagScanFirst": "選択したリーダーでタグをスキャンしてください。",
        "tagReviewHelp": "詳細を確認してから登録を開始し、このリーダーでタグを2回スキャンしてください。",
        "tagEnrolled": "タグを登録しました",
        "rfidEnrolled": "RFID認証情報を登録しました",
        "fingerprintEnrolled": "指紋を登録しました",
        "enrollmentFailed": "登録が完了しませんでした",
        "enrollmentEnded": "登録が終了しました: {{reason}}",
        "panelScannerGroup": "アラームパネルのスキャナー",
        "panelScannerBusy": "{{panel}}(使用中)",
        "panelScannerHelp": "パネルに本人の名前が表示され、次に読み取ったQRコード、バーコード、NFCタグが登録されます。スキャンは1回で十分です。",
        "copyNote": "印刷されたQRコードやバーコードはコピーされる可能性があります。コピーされても許容できるリスクの場面で使ってください。",
        "panelScanTitle": "アラームパネルでスキャン",
        "panelScanWaiting": "{{panel}}でのスキャンを待っています。",
        "panelScanRegistered": "登録しました: {{value}}",
        "panelScanSameUser": "この人は、すでにこのコードまたはタグを持っています。",
        "panelScanOtherUser": "このコードまたはタグは、すでに別の人のものです。何も変更されていません。",
        "panelScanExpired": "時間内にスキャンされませんでした。",
        "panelScanCancelled": "スキャンのリクエストはキャンセルされました。",
        "panelScanAction": "アラームパネルでスキャン",
        "panelScannerChoose": "または、アラームパネルのタブレットでスキャンします:",
        "panelScanHold": "{{panel}}が、{{user}}のスキャンを待っています。QRコード、バーコード、NFCタグを、カメラまたはNFCリーダーにかざしてください。",
        "panelScanHelp": "アラームパネルとして RUBISE アプリを実行しているタブレットのカメラまたはNFCリーダーで、QRコード、バーコード、NFCタグを登録します。スキャンは1回で十分です。管理者は RUBISE アプリの「ツール」→「タグ」からも登録できます。",
        "panelScanNoPanels": "アラームパネルがまだ接続されていません。ここでスキャンに使うには、RUBISE アプリでタブレットに「アラームパネル」のロールを設定してください。"
      },
      "temporaryAccess": {
        "title": "一時的なアクセス",
        "addGuest": "一時的なゲストを追加",
        "enable": "一時的なアクセスを有効にする",
        "help": "このユーザーとそのすべての認証情報を、指定した期間に限定します。期限が切れるとアクセスは拒否されますが、ユーザーは無効化も削除もされません。",
        "starts": "開始",
        "ends": "終了",
        "timezone": "タイムゾーン",
        "quickDuration": "期間のクイック設定",
        "sharedGuestWarning": "共有のゲストアカウントでは、複数の人が同じPINコードやタグを使う可能性があるため、監査の正確さが低下します。",
        "quick2h": "2時間",
        "quick4h": "4時間",
        "quick1d": "1日",
        "quickWeekend": "週末",
        "quick1w": "1週間",
        "credentialsFollow": "このユーザーの認証情報も、同じ一時的なアクセス期間に従います。",
        "unlimited": "無期限のアクセス",
        "activeUntil": "{{time}}までアクティブ",
        "startsAt": "{{time}}に開始",
        "expiredAt": "{{time}}に期限切れ",
        "status": {
          "unlimited": "無期限",
          "active": "一時的・アクティブ",
          "scheduled": "予定",
          "expired": "期限切れ",
          "disabled": "無効"
        },
        "errors": {
          "endRequired": "一時的なアクセスの終了時刻を選んでください",
          "invalidRange": "一時的なアクセスの終了時刻は、開始時刻より後にしてください"
        },
        "filters": {
          "all": "すべて",
          "active": "アクティブ",
          "scheduled": "予定",
          "expired": "期限切れ",
          "disabled": "無効",
          "temporary": "一時的のみ"
        },
        "noFilterMatches": "このフィルターに一致するユーザーはいません"
      },
      "modern": {
        "summary": {
          "total": "ユーザー",
          "active": "アクティブ",
          "expired": "期限切れ",
          "disabled": "無効",
          "scheduled": "予定",
          "temporary": "一時的"
        },
        "status": {
          "active": "アクティブ",
          "expired": "期限切れ",
          "disabled": "無効",
          "scheduled": "予定"
        },
        "noPin": "PINコードなし",
        "setPin": "PINコードを設定",
        "temporary": "一時的",
        "editUser": "ユーザーを編集",
        "configured": "設定済み",
        "managePin": "PINコードを管理",
        "expandUser": "{{name}}を展開",
        "changePin": "PINコードを変更",
        "filterLabel": "ユーザーを絞り込み",
        "search": "ユーザーを検索",
        "userEnabled": "ユーザーを有効にする",
        "collapseUser": "{{name}}を折りたたむ",
        "accessWindow": "アクセス期間",
        "userId": "ユーザーID: {{id}}",
        "currentAccess": "現在のアクセス",
        "authentication": "認証",
        "notConfigured": "未設定",
        "lockoutPolicy": "ロックアウトのポリシー",
        "pinConfigured": "PINコード設定済み",
        "securityStatus": "セキュリティの状態",
        "credentialSummary": "認証情報 {{count}}件",
        "credentialAccess": "認証情報によるアクセス",
        "summaryLabel": "ユーザーのアクセス概要",
        "accessPermissions": "アクセスと権限",
        "noCredentials": "認証情報が割り当てられていません",
        "sharedLockoutPolicy": "システムのPINコードロックアウトのポリシーを使用",
        "removalImpact": "ユーザーの削除で影響を受ける認証情報",
        "noMatches": "これらのフィルターまたは検索に一致するユーザーはいません。",
        "roleDescriptions": {
          "guest": "設定されたロールとアクセス期間に従って、アラームへの限定的なアクセスができます。",
          "user": "設定されたロールの権限に従って、標準的なアラーム操作にアクセスできます。",
          "admin": "PINコードと設定ロックの要件を満たすことを条件に、設定とアラーム操作のすべてにアクセスできます。管理者プロフィールは、すべての設定を変更でき、アプリから設定を開けます。日常的な利用には、ユーザープロフィールを割り当ててください。"
        },
        "roleChangeWarning": "ロールを{{from}}から{{to}}に変更すると、このユーザーが承認できる操作が変わります。",
        "pinInactiveHelp": "このPINコードは保存されたままですが、ユーザーが非アクティブの間は操作を承認できません。",
        "securitySummary": "現在のアクセスは{{status}}です。ハードウェア認証情報 {{count}}件は、このユーザーのロールとアクセス期間を引き継ぎます。",
        "noCredentialsHelp": "タグ、RFID認証情報、または指紋を追加すると、互換性のある信頼できるリーダーがこのユーザーを識別できるようになります。",
        "disableWarning": "このユーザーを無効にすると、そのPINコードと認証情報では、すぐにアラーム操作を承認できなくなります。",
        "subtitle": "ユーザーの権限、PINコード、一時的なアクセス、タグ・RFID・指紋などの認証情報を管理します。",
        "pinSecurityHelp": "PINコードは、対応するアラーム操作を承認します。PINコードのロックアウトと、このユーザーのアクセス状態が引き続き適用されます。",
        "adminManagementNote": "管理者プロフィールは、すべての設定を変更でき、アプリから設定を開けます。日常的な利用には、ユーザープロフィールを割り当ててください。",
        "credentialSummary_one": "認証情報 {{count}}件"
      },
      "credentialsManager": {
        "usersTab": "ユーザー",
        "credentialsTab": "認証情報",
        "summary": {
          "total": "合計",
          "enabled": "アクティブ",
          "disabled": "無効",
          "fingerprint": "指紋",
          "tag": "タグ",
          "rfid": "RFID",
          "action_tag": "アクション用タグ"
        },
        "filterBySource": "ソースで絞り込み",
        "filters": {
          "fingerprint": "指紋",
          "active": "アクティブ",
          "signed_out": "サインアウト中",
          "disabled": "無効",
          "expired": "期限切れ",
          "needs_attention": "要確認",
          "tag": "タグ",
          "rfid": "RFID",
          "all": "すべての認証情報",
          "action_tag": "アクションを実行"
        },
        "types": {
          "fingerprint": "指紋",
          "tag": "タグ",
          "rfid": "RFID",
          "action_tag": "アクションを実行"
        },
        "status": {
          "active": "アクティブ",
          "signed_out": "サインアウト中",
          "disabled": "無効",
          "revoked": "取り消し済み",
          "expired": "期限切れ",
          "scheduled": "予定",
          "needs_attention": "要確認",
          "confirmed": "確認済み",
          "offline": "リーダーがオフライン",
          "pending_cleanup": "クリーンアップ待ち"
        },
        "continue": "続行",
        "created": "作成日",
        "confirmAction": "確認",
        "owner": "所有者",
        "aliases": "エイリアス",
        "allUsers": "すべてのユーザー",
        "lastUsed": "最終使用",
        "allReaders": "すべてのリーダー",
        "allSources": "すべてのソース",
        "lastReader": "最後のリーダー",
        "neverUsed": "未使用",
        "chooseUser": "ユーザーを選択",
        "addCredential": "認証情報を追加",
        "filterByUser": "ユーザーで絞り込み",
        "readerBinding": "リーダーのバインディング",
        "testCredential": "準備状況をテスト",
        "credentialType": "認証情報の種類",
        "allowedActions": "許可される操作",
        "readerBindings": "リーダーのバインディング",
        "filterByReader": "リーダーで絞り込み",
        "effectiveStatus": "有効な状態",
        "actionTitles": {
          "enable": "認証情報を有効にする",
          "delete": "認証情報を削除",
          "disable": "認証情報を無効にする",
          "binding_enable": "リーダーのバインディングを有効にする",
          "binding_disable": "リーダーのバインディングを無効にする",
          "policy": "認可ポリシーを編集"
        },
        "title": "認証情報マネージャー",
        "manageUser": "認証情報を管理",
        "summaryLabel": "認証情報の概要",
        "search": "認証情報を検索",
        "userAccess": "ユーザーのアクセス期間",
        "hardwareAuthority": "ハードウェアの所有",
        "identityDetails": "識別情報とアクセス",
        "attentionOnly": "要確認のみ",
        "fingerprintBinding": "{{reader}} · テンプレート {{slot}}",
        "navigationLabel": "ユーザーと認証情報",
        "anyReader": "互換性のあるすべてのリーダー",
        "filterByTypeStatus": "種類または状態で絞り込み",
        "activity": "最近のアクティビティとテスト",
        "expandCredential": "認証情報の詳細を展開",
        "collapseCredential": "認証情報の詳細を折りたたむ",
        "inheritRole": "ユーザーのロールの権限を継承",
        "noActivity": "最近の認証情報のアクティビティはありません。",
        "security": "セキュリティとハードウェアの管理権限",
        "testing": "認証情報の準備状況を確認中...",
        "testFailed": "認証情報の準備状況テストに失敗しました。",
        "empty": "これらのフィルターに一致する認証情報はありません。",
        "actionHelp": {
          "binding_enable": "{{name}}のこのハードウェアバインディングを有効にします。",
          "disable": "エイリアスやハードウェアのバインディングを削除せずに、{{name}}を無効にします。",
          "delete": "{{name}}を完全に削除します。先にハードウェアのバインディングを削除する必要があります。",
          "binding_disable": "デバイスのテンプレートは削除せずに、このハードウェアバインディングを無効にします。",
          "enable": "{{name}}を有効にし、所有者の現在のアクセスポリシーに従えるようにします。",
          "policy": "スキャンに成功した後の{{name}}の動作を選びます。この上書きは、リーダー固有のバインディングで上書きされない限り、システムの既定より優先されます。"
        },
        "noAliases": "この識別情報にリンクされたエイリアスはありません。",
        "noBindings": "リンクされたハードウェアリーダーのバインディングはありません。",
        "chooseUserError": "この認証情報を所有するユーザーを選んでください。",
        "emptyHelp": "フィルターを解除するか、PINコード以外の認証情報を追加してください。",
        "testNeedsAttention": "準備できていません: {{status}}。アラームの操作は行われていません。",
        "userSummary": "合計 {{total}}件 · タグ {{tag}}件 · RFID {{rfid}}件 · 指紋 {{fingerprint}}件",
        "testReady": "準備完了です。このテストでは、警戒、解除、操作の認証は行われませんでした。",
        "userSummaryHelp": "PINコードは別管理です。タグ、RFID認証情報、指紋は一括して管理されます。",
        "subtitle": "PINコード以外のID、エイリアス、リーダーのバインディング、アクセス、登録、最近の認証情報アクティビティを1か所で管理します。",
        "hardwareAuthorityHelp": "論理的な認証情報とアクセスポリシーは RUBISE が管理します。物理的な指紋/RFIDのテンプレートは、引き続きリーダーまたは ESPHome デバイスが管理します。",
        "aliasBindingSummary": "エイリアス: {{aliases}} · リーダーのバインディング: {{bindings}}",
        "authorization": {
          "behavior": "動作",
          "authenticationPolicy": "認証ポリシー",
          "directAction": "直接実行する操作",
          "addBinding": "バインディングを追加",
          "scope": "付与の範囲",
          "readerTrust": "リーダーの信頼度",
          "chooseReader": "リーダーを選択",
          "chooseCredential": "認証情報を選択",
          "directActionType": "直接実行する操作の種類",
          "systemDefaults": "システムの安全な既定値",
          "editPolicy": "認可ポリシー",
          "disarmedAction": "解除中の操作",
          "controlSurfaces": "許可する操作画面",
          "window": "認可の有効時間(秒)",
          "readerOverrides": "認証情報とリーダーの上書き",
          "noOverrides": "認証情報固有のリーダーの上書きはありません。",
          "systemDefaultsHelp": "認証情報にもリーダーのバインディングにも動作が選ばれていない場合にのみ使われます。"
        },
        "help": {
          "precedenceTitle": "ポリシーの優先順位",
          "privacyTitle": "プライバシーと安全",
          "trustTitle": "リーダーの信頼度は上限です",
          "title": "認証情報の認可ガイド",
          "directActionTitle": "直接実行と状態に応じた操作",
          "ownershipTitle": "識別情報とハードウェアの所有",
          "nextActionTitle": "1回限りの「次の操作」の許可",
          "intro": "認証情報マネージャーは、PINコード以外の認証情報を RUBISE が割り当て、認証に成功したときに何ができるかを決める、唯一の場所です。",
          "trustBody": "信頼度は、リーダーが行使できる権限の上限を定めます。「識別のみ」「次の操作を許可」「直接実行」を、信頼度だけで選ぶことはありません。",
          "precedenceBody": "有効な「認証情報とリーダーの上書き」が最優先で、次に認証情報の既定値、最後にシステムの既定値が適用されます。継承されたフィールドは、次のレベルに引き継がれます。",
          "ownershipBody": "論理的な識別情報、エイリアス、アクセス、認可は RUBISE が管理します。MQTT、ESPHome、Home Assistant のページが管理するのは、リーダーの通信方式や物理ハードウェアの設定のみです。",
          "directActionBody": "「直接実行」は、通常のアラームのパイプラインをすぐに使います。状態に応じたモードでは、解除中にのみ警戒し、保留中、作動中、警戒中には解除を要求します。アラームの状態が不明な場合は、何も実行しません。",
          "nextActionBody": "「次の操作を許可」は、設定された操作画面と有効時間に対して、メモリ上に1回限りの承認を作成します。最初に一致した許可済みの試行で消費されます。再読み込みで消去され、バックアップには保存されません。",
          "privacyBody": "公開されるデータは、マスクされたエイリアスと安全なアクティビティのみです。PINコード、生のUID、指紋テンプレート、シークレット、ランタイムの承認が、ここに表示されることはありません。すべての操作で、引き続きユーザーのアクセス、権限、アラームの状態、センサーのチェックが適用されます。"
        },
        "enrollmentHelp": "ガイド付きの登録を開始し、選択したリーダーに認証情報をかざして、ライブのカウントダウンと確認の手順に従ってください。",
        "userGroupSummary": "認証情報 {{count}}件 · アクティブ {{active}}件",
        "userGroupSummary_one": "認証情報 {{count}}件 · アクティブ {{active}}件",
        "userGroupAttention": "要確認 {{count}}件",
        "userGroupAttention_one": "要確認 {{count}}件"
      },
      "profileAuth": {
        "setupRequired": "セットアップが必要",
        "configured": "設定済み",
        "allowed": "許可",
        "unlink": "リンクを解除",
        "password": "パスワード",
        "haUser": "Home Assistant ユーザー",
        "linkHaUser": "HAユーザーをリンク",
        "pinLogin": "PINコードでのログイン",
        "resetPassword": "パスワードをリセット",
        "heading": "プロフィールのログイン - {{name}}",
        "personalActivation": "個人のスマートフォンの有効化",
        "setupCodeTitle": "1回限りのパスワードセットアップコード",
        "noLinks": "リンクされた Home Assistant ユーザーはいません。",
        "adminApprovalRequired": "管理者の承認が必要",
        "personalRegistration": "個人のスマートフォンの登録を許可",
        "setupCodeHelp": "このコードは一度だけ表示され、15分で期限切れになります。",
        "personalRegistrationHelp": "ユーザーは、新しい個人のスマートフォンを有効にできます。これを無効にしても、既存のスマートフォンは取り消されません。",
        "haLinkWarning": "共有の Home Assistant アカウントにサインインできる人は、承認済みの個人デバイスから、この RUBISE プロフィールに自動的にアクセスできます。",
        "passwordRequired": "アプリのパスワードが必要です。管理者は、アラームのPINコードではアプリにサインインできません。パスワードをリセットすると、1回限りのセットアップコードが発行されます。",
        "open": "プロフィールのログイン"
      },
      "absence": {
        "open": "不在にする…",
        "manage": "不在設定…",
        "badge": "不在",
        "badgeUntil": "{until}まで不在",
        "dialogTitle": "{name}は不在です",
        "explain": "旅行などで外出している間、その人を「不在」に設定します。不在が終わると、すべて自動的に元に戻ります。",
        "effectAlerts": "その人のスマートフォンには、アラーム通知が届きません。",
        "effectDeparture": "スマートフォンの外出検知はその人を対象外にします。その人自身の外出検知ルールは一時停止し、他の人の警戒を妨げたり遅らせたりすることもありません。",
        "effectSos": "SOSの受信者である場合、SOSと強迫のアラートは引き続きその人に届きます。",
        "effectApp": "アプリは引き続き開け、アラームを確認し、PINコードを使えます。",
        "untilDate": "日時を指定",
        "until": "不在の終了日時",
        "untilTurnedOff": "誰かが終了するまで",
        "pinHelp": "不在の開始、変更、終了には、管理者のPINコードが必要です。",
        "pinRequired": "管理者のPINコードを入力してください。",
        "untilInvalid": "有効な日時を選んでください。",
        "untilPast": "終了は未来の日時にしてください。",
        "noAdminWarning": "すべての管理者が不在になるため、PINコードの入力失敗などのセキュリティアラートが誰にも届かなくなります。",
        "start": "不在にする",
        "update": "変更を保存",
        "end": "不在を終了",
        "saveFailed": "不在を保存できませんでした。",
        "badgeOnHold": "不在 · 保留中",
        "householdOnHold": "世帯全員が「不在」になるため、「不在」は保留になります。ひとりの不在が終わるまで、アラームのアラートは本人を含む全員に届き続けます。全員で出かける旅行では、代わりに「外出警戒」または「休暇警戒」を使ってください。",
        "householdUncovered": "世帯全員が「不在」になり、世帯のセーフガードもオフのため、アラームが鳴っても誰にも通知されません。全員で出かける旅行では、代わりに「外出警戒」または「休暇警戒」を使ってください。",
        "onHoldNow": "世帯全員が「不在」になっているため、「不在」は保留になっています。ひとりの不在が終わるまで、アラームのアラートは全員に届きます。",
        "householdUncoveredNow": "世帯全員が「不在」になっており、世帯のセーフガードもオフです。アラームが鳴っても誰にも通知されません。",
        "safeguardTitle": "不在の世帯メンバー",
        "safeguardExplain": "「不在」は手動でのみ設定されます。世帯のセーフガード: RUBISE でスマートフォンまたは通知先を持つ全員が「不在」になると、「不在」は保留になり、アラームのアラートは引き続き全員に届きます。この変更には管理者のPINコードが必要です。",
        "safeguardOn": "世帯のセーフガード: オン",
        "safeguardOff": "世帯のセーフガード: オフ",
        "safeguardTurnOn": "世帯のセーフガードをオンにする",
        "safeguardTurnOff": "世帯のセーフガードをオフにする",
        "safeguardOffWarning": "セーフガードがオフの状態で全員を「不在」にすると、アラームが鳴っても誰にも通知されません。"
      },
      "pinRule": "PINは4〜10桁です。",
      "guestCannotDisarm": "ゲストは警戒を開始できますが、解除はできません。警戒中に入る必要がある場合は「ユーザー」を選んでください。"
    },
    "modes": {
      "title": "モード",
      "labels": {
        "disarmed": "解除",
        "armed_home": "在宅警戒",
        "armed_away": "外出警戒",
        "armed_night": "夜間警戒",
        "armed_vacation": "休暇警戒",
        "armed_custom_bypass": "カスタムバイパス",
        "triggered": "作動",
        "pending": "保留中",
        "arming": "警戒開始中",
        "arming_home": "在宅警戒開始中",
        "arming_away": "外出警戒開始中",
        "sos_triggered": "SOS / 強迫を検知",
        "sos_cleared": "SOS / 強迫を解決"
      },
      "exitDelay": "退場遅延",
      "entryDelay": "入場遅延",
      "triggerDelay": "作動遅延",
      "enabled": "モードを有効にする",
      "fields": {
        "modeLabel": "モード名",
        "modeLabelDescription": "パネルとスマートアラームカードに表示される任意の名前です。空欄にすると、選択した言語の既定の名前が使われます。",
        "triggerType": "作動の種類",
        "triggerTypeDescription": "「即時」はすぐに作動します。「入場遅延」では、アラームが鳴る前に解除する時間が与えられます。",
        "exitDelaySeconds": "退場遅延(秒)",
        "exitDelayDescription": "このモードの警戒が有効になるまでに外出できる時間です。",
        "entryDelaySeconds": "入場遅延ゾーンが作動してから解除するまでの時間です。",
        "triggerTimeoutSeconds": "作動時間(秒)",
        "triggerTimeoutDescription": "自動リセットされるまで、アラームが作動したままでいられる時間です。",
        "autoResetAfterTimeout": "時間経過後に自動リセット",
        "autoResetDescription": "オフの場合、解除するまでアラームは作動したままです。",
        "activeZonesAndDelays": "有効なゾーン",
        "excludedSensors": "センサー除外",
        "excludedSensorsDescription": "ゾーンの選択だけでは足りない場合にのみ、このモードから個別のセンサーを除外します。",
        "delay": "遅延",
        "delayMinusOne": "モードの遅延を使う",
        "zoneDelayDescription": "このモードで保護するゾーンを選びます。",
        "useTranslatedDefault": "既定の名前を使う"
      },
      "triggerTypes": {
        "instant": "即時",
        "entry": "入場遅延"
      },
      "delays": {
        "title": "タイミング",
        "edit": "退場時間、入場時間、アラームの継続時間を設定します。",
        "exitDelay": "退場遅延",
        "entryDelay": "入場遅延",
        "triggerTimeout": "作動時間",
        "autoReset": "時間経過後に自動リセット",
        "summary": "退場: {exit}秒 · 入場: {entry}秒 · 作動時間: {timeout}",
        "stayTriggeredUntilDisarmed": "解除するまでアラームは作動したままです。",
        "untilDisarmed": "解除するまで"
      },
      "zoneDelays": {
        "title": "ゾーン遅延",
        "description": "ゾーンごとに異なる入場遅延を設定します。",
        "edit": "ゾーン遅延を編集",
        "useModeDefault": "モードの遅延を使う",
        "instant": "即時",
        "custom": "カスタム遅延",
        "customSeconds": "カスタム遅延(秒)",
        "inactive": "無効",
        "summary": {
          "default": "モードの遅延を使用",
          "instant": "即時",
          "custom": "カスタム遅延: {seconds}秒"
        },
        "validation": {
          "invalid": "カスタム遅延を秒数で入力してください。"
        },
        "sharedSensorHelp": "センサーが複数の有効なゾーンに属している場合、それらのゾーンはすべて同じ有効遅延をそのセンサーに設定する必要があります。モードを保存する前に、各ゾーンの遅延をそろえてください。"
      },
      "summary": {
        "modes": "モード",
        "zonesUsed": "使用中のゾーン",
        "enabled": "有効なモード",
        "customDelays": "カスタム遅延",
        "exceptions": "センサー除外",
        "label": "モード設定の概要"
      },
      "sections": {
        "timing": "タイミング",
        "protection": "保護",
        "zoneDelays": "ゾーン遅延",
        "identity": "モードの名前",
        "exceptions": "センサー除外",
        "impact": "設定の影響",
        "identityHelp": "表示名を設定し、保護対象のセンサーが反応したときに即時に作動させるか、入場遅延を開始するかを選びます。",
        "impactHelp": "この数値は、現在の設定で保護対象となり得るセンサーを示します。実際の利用可否とアラームの状態は、モードの使用時に評価されます。",
        "notifications": "アラーム通知",
        "notificationsHelp": "このモードが作動したときと、作動が続いている間の再通知に使う重要度を選びます。入場遅延や無関係な通知は、それぞれ独自のポリシーのままです。"
      },
      "card": {
        "emptyZone": "空のゾーン",
        "sensorCount": "センサー {{count}}件",
        "exceptionCount": "除外 {{count}}件",
        "zoneCount": "有効なゾーン {{count}}件",
        "customDelayCount": "カスタム遅延 {{count}}件",
        "noProtectedZones": "保護ゾーンなし",
        "activeExceptions": "有効なゾーン内の除外",
        "includesUnassigned": "未割り当てのセンサーを含む",
        "potentiallyProtected": "保護対象となり得るセンサー",
        "noSensorsConfigured": "モード別の除外に使えるセンサーがありません。",
        "redundantException": "現在は有効なゾーンに属していません。今後の設定用に保持されています",
        "alwaysOnSensor": "常時ゾーンに属しています。常に有効です",
        "activateZoneForDelay": "ゾーン個別の遅延を設定する前に、「保護」でゾーンを有効にしてください。",
        "noZonesConfigured": "保護ゾーンがまだ設定されていません。このモードを使う前にゾーンを作成してください。",
        "noProtectedZonesHelp": "このモードには、現在有効な保護ゾーンがありません。警戒は可能ですが、通常のゾーンのセンサーでは作動しません。",
        "unassignedWarning": "未割り当てのセンサーが含まれています。新しいセンサーや未整理のセンサーは、通常のゾーンに割り当てるまでこのモードに影響する場合があります。",
        "sensorCount_one": "センサー {{count}}件",
        "exceptionCount_one": "除外 {{count}}件",
        "zoneCount_one": "有効なゾーン {{count}}件"
      },
      "expand": "モードの詳細を展開",
      "collapse": "モードの詳細を折りたたむ",
      "subtitle": "警戒モードごとに、ゾーンの保護、タイミング、個別センサーの除外を比較・設定します。",
      "notificationSeverity": {
        "options": {
          "info": "情報",
          "warning": "警告",
          "critical": "重大",
          "emergency": "緊急",
          "device_default": "通知デバイスの既定を使う"
        },
        "cardSummary": "通知: {{severity}}",
        "label": "アラーム通知の重要度",
        "help": {
          "info": "各通知先に設定された「情報」の動作を使います。",
          "warning": "各通知先に設定された「警告」の動作を使います。",
          "device_default": "メッセージエディターで明示的に上書きしない限り、各通知先は自身の既定の通知モードを使います。",
          "emergency": "各通知先に設定された「緊急」の動作を使います。設定されている中で最も強い送信方法が使われる場合があります。",
          "critical": "各通知先に設定された「重大」の動作を使います。使用前に、サウンドと音量の上書き設定を確認してください。"
        },
        "description": "このモードで開始されたインシデントの「アラーム作動」通知と「作動継続リマインダー」通知に適用されます。メッセージエディターで明示した送信動作が優先されます。"
      },
      "sharedZones": "ゾーン間で共有",
      "openSensors": {
        "title": "開いているドアと窓",
        "description": "警戒開始時にドア、窓、その他の接点センサーが開いている場合の RUBISE の動作です。モーションセンサーは確認されません。",
        "promptLabel": "スマートアラームカードから警戒するとき",
        "prompt": {
          "confirm": "確認を求める",
          "confirmHelp": "開いているセンサーを一覧表示し、「このまま警戒」を選んだ場合にのみ警戒します。",
          "warn": "警戒してから警告",
          "warnHelp": "すぐに警戒し、開いているセンサーを表示します。"
        },
        "armedLabel": "警戒開始時にセンサーがまだ開いている場合",
        "armed": {
          "bypass": "閉じるまでバイパス",
          "bypassHelp": "アラームは警戒され、「開いたセンサーありで警戒」通知が送信されます。そのセンサーは閉じるまで無視され、閉じた後は通常どおり保護されます。",
          "violation": "開いたものとして扱う",
          "violationHelp": "開いている入場センサーは入場遅延を開始し、開いている即時センサーは、ちょうど開いたときと同じようにアラームを作動させます。"
        },
        "unattendedNote": "スケジュール、スマートフォンの外出検知、MQTT、NFCタグ、HomeKitやGoogleからは確認できないため、警戒して警告します。アプリのウィジェットや通知ボタンも、警戒して警告します。",
        "allowedTitle": "開放を許可",
        "allowedDescription": "このモードで開いたままでもよい接点センサーです(夜の寝室のドアなど)。報告されることはなく、開いている間は閉じるまでバイパスされます。",
        "notProtectedInMode": "このモードでは保護されません",
        "noContacts": "ドア、窓、接点センサーが設定されていません。"
      }
    },
    "zones": {
      "title": "ゾーン",
      "addZone": "ゾーンを追加",
      "editZone": "ゾーンを編集",
      "noZones": "ゾーンが設定されていません",
      "zoneName": "ゾーン名",
      "zoneNameRequired": "ゾーン名は必須です",
      "options": {
        "title": "ゾーンの動作"
      },
      "alwaysOn": {
        "label": "常時有効(24時間)",
        "help": "このゾーンのセンサーは、解除中や退場・入場遅延中を含むあらゆる状態で、即座にアラームを作動させます。どのモードでも無効にできません。ガス、水漏れ、改ざんのセンサーなど、必ずサイレンを鳴らす必要があるものに使ってください。",
        "warning": "在宅で解除している間も含め、昼夜を問わずアラーム、サイレン、アラームリアクションが作動します。常にアラームを発報させる必要があるセンサーだけを追加してください。",
        "badge": "常時有効",
        "impact": "解除中を含むあらゆる状態で即時作動"
      },
      "confirmation": {
        "label": "2つ目のセンサーが必要",
        "help": "センサー1つだけでは、アラームは作動しません。このゾーンの別のセンサーも、設定した時間内に反応する必要があります。故障や過敏なセンサー1つによる誤報を減らします。",
        "notWithAlwaysOn": "即座に作動する「常時有効」ゾーンでは利用できません。",
        "window": "確認時間",
        "note": "単独の1回の反応は、履歴に記録されるだけです。このゾーンのドア接点センサー1つだけでは、アラームは作動しません。",
        "needsTwo": "2センサーによる確認には、ゾーン内に2つ以上のセンサーが必要です。",
        "windowRange": "確認時間は10秒から600秒の間で指定してください。",
        "badge": "{seconds}秒以内に2つ目のセンサー"
      },
      "deleteZone": "ゾーンを削除",
      "sensorsInZone": "このゾーンのセンサー",
      "noSensorsDiscovered": "検出されたセンサーはまだありません",
      "assignedSensors": "割り当て済みのセンサー",
      "sensorCount": "センサー {{count}}件",
      "unassignedDescription": "どのゾーンにも属さないセンサー {{count}}件",
      "builtin": {
        "entrance": "玄関",
        "perimeter": "外周",
        "interior": "室内",
        "unassigned": "未割り当て"
      },
      "summary": {
        "zones": "ゾーン",
        "empty": "空のゾーン",
        "assigned": "割り当て済みのセンサー",
        "unassigned": "未割り当てのセンサー",
        "label": "ゾーン設定の概要"
      },
      "instant": "即時",
      "modeImpact": "モードへの影響",
      "entryDelay": "入場遅延",
      "deleteDialog": {
        "title": "ゾーンを削除",
        "confirm": "ゾーンを削除",
        "delays": "カスタム遅延の参照",
        "sensors": "他のゾーンに属さないセンサーは未割り当てになります",
        "modes": "このゾーンを使用している有効なモード",
        "question": "{{zone}}を削除しますか?続行する前に影響を確認してください。",
        "result": "センサー自体は保持されます。他の通常ゾーンに所属していない場合にのみ、センサーは未割り当てになります。アラームモードとタイミング設定は、それ以外は変更されません。"
      },
      "reviewModes": "モードを確認",
      "customDelay": "カスタム {{seconds}}秒",
      "zoneIdentity": "ゾーンの名前",
      "manageSensors": "センサーを管理",
      "assignSensors": "センサーを割り当て",
      "modeCount": "有効なモード {{count}}件",
      "notUsedByModesShort": "モードで未使用",
      "noSensors": "センサーが割り当てられていません",
      "expand": "ゾーンの詳細を展開",
      "entryDelayCount": "入場遅延あり {{count}}件",
      "collapse": "ゾーンの詳細を折りたたむ",
      "emptyState": {
        "title": "最初の保護ゾーンを作成",
        "body": "ゾーンは、警戒モードが保護できるエリアにセンサーをまとめます。まずゾーンを追加し、検出されたセンサーを割り当ててください。"
      },
      "unassignedEmpty": "検出されたセンサーはすべて割り当て済みです",
      "notUsedByModes": "このゾーンは、有効などの警戒モードでも使われていません。",
      "unassignedHelp": "まだ割り当てられていない新しいセンサーは、ここに表示されます。",
      "emptyZoneHelp": "今すぐセンサーを割り当てるか、将来のデバイスのためにこのゾーンを空のまま残してください。",
      "modeImpactHelp": "ゾーンの所属を変更すると、このゾーンを保護するすべての有効なモードに影響します。",
      "sensorPickerHelp": "このゾーンで保護するセンサーを選びます。センサーは複数の通常ゾーンに所属できます。",
      "subtitle": "アラームセンサーを分かりやすい保護エリアに整理し、各ゾーンが警戒モードでどのように使われているかを確認します。",
      "membershipWarning": "所属を変更すると、このゾーンを使う有効なモード {{count}}件に影響します。保存後に、それらの保護内容を確認してください。",
      "unassignedWarning": "これらのセンサーにはゾーンがないため、すべての警戒モードで有効になります。それぞれにゾーンを選択してください。",
      "overlapReview": {
        "back": "戻る",
        "memberships": "ゾーン: {{zones}}",
        "confirm": "共有の所属を確認",
        "delayConflictTitle": "保存前にゾーン遅延をそろえてください",
        "title": "共有センサーの所属を確認",
        "modes": "影響を受ける可能性のあるモード: {{modes}}",
        "delayConflict": "{{mode}}で、{{sensor}}の有効遅延が競合しています: {{zones}}。",
        "body": "これらのセンサーはすでに別の通常ゾーンに所属しています。保存する前に、共有される保護内容を確認してください。",
        "warning": "共有センサーを含むゾーンをいずれか有効にすると、その物理センサーが保護されます。1つのイベントは1回だけ評価されます。"
      },
      "alsoBelongsTo": "{{zones}}にも所属",
      "sensorCount_one": "センサー {{count}}件",
      "unassignedDescription_one": "どのゾーンにも属さないセンサー {{count}}件",
      "modeCount_one": "有効なモード {{count}}件",
      "chooseZone": "ゾーンを選択",
      "elsewhere": {
        "updated": "このゾーンは別の場所で変更されました。その変更はここにも反映されています。",
        "conflict": "次の項目は別の場所でも変更されました：{{changes}}。保存すると、あなたの内容が残ります。",
        "deleted": "このゾーンは別の場所で削除されました。続けるには、このウィンドウを閉じてください。"
      },
      "alertOnlyMember": "現在はアラートのみです。通知はしますが、警報は鳴りません。チェックを入れると、このゾーンに移動します。",
      "zoneNameTaken": "「{{name}}」という名前のゾーンはすでにあります。別の名前を選んでください。"
    },
    "sensorTypes": {
      "door": "ドア",
      "contact": "接点",
      "window": "窓",
      "pir": "モーション(PIR)",
      "motion": "モーション",
      "rf": "RF信号",
      "remote": "リモコン / ボタン",
      "vibration": "振動",
      "smoke": "煙",
      "co": "一酸化炭素",
      "water": "水",
      "unknown": "不明",
      "camera": "カメラ",
      "garage_door": "ガレージドア",
      "garage": "ガレージドア",
      "opening": "開口部",
      "laser": "レーザービーム",
      "glass_break": "ガラス破損",
      "tamper": "改ざん",
      "gas": "ガス",
      "moisture": "水漏れ",
      "leak": "水漏れ",
      "occupancy": "在室",
      "presence": "プレゼンス",
      "heat": "熱",
      "sound": "音",
      "safety": "安全"
    },
    "sensors": {
      "title": "センサー",
      "managed": "管理対象のセンサー",
      "unmanaged": "未管理のセンサー",
      "integratedRfBridge": "内蔵 RF Bridge のセンサー",
      "externalRfBridge": "外部 RF Bridge の互換センサー",
      "external": "外部センサー",
      "custom": "カスタムセンサー",
      "externalEventNormalization": "外部イベントの正規化",
      "addSensor": "センサーを追加",
      "promoteToManaged": "管理対象に昇格",
      "resetStats": "統計をリセット",
      "clearHistory": "履歴を消去",
      "inject": "インジェクト",
      "reportStatistics": "統計をレポート",
      "noCustomSensors": "カスタムセンサーはまだありません。下から追加するか、昇格するとここに表示されます。",
      "unmanagedDescription": "アクティビティ履歴はあるものの管理対象の記録がないもの: {{count}}件",
      "unmanagedHelp": "アクティビティ履歴はあるものの管理対象の記録がないもの",
      "unmanagedBadge": "未管理",
      "lastSeen": "最終検出",
      "origins": {
        "integratedRfBridge": "RF Bridge 内蔵",
        "externalRfBridge": "RF Bridge 外部互換",
        "external": "外部"
      },
      "fields": {
        "sensorId": "センサーID",
        "sensorIdHelp": "小文字の英字、数字、アンダースコアのみ",
        "sensorName": "センサー名",
        "displayName": "表示名",
        "stateOverride": "状態の上書き(任意)",
        "stateOverrideHelp": "例: 「open」。空欄にすると自動検出します",
        "alarmStateOverride": "アラーム状態の上書き(任意)",
        "alarmStateOverrideHelp": "空欄にすると現在のアラーム状態を使います",
        "removeFromZones": "ゾーンから削除",
        "removeFromZonesHelp": "このセンサーを、設定済みのアラームゾーンからすべて削除します。",
        "removeFromHeatmap": "ヒートマップから削除",
        "removeFromHeatmapHelp": "通常のアクティビティ履歴は残したまま、このセンサーをヒートマップに表示しません。",
        "clearHistoryHelp": "このセンサーのアクティビティ履歴とヒートマップ/統計データを完全に削除します。",
        "eventType": "イベントの種類",
        "maps": "マッピング先",
        "label": "ラベル",
        "haEventType": "HAイベントの種類",
        "mqttPerSensorTopic": "センサーごとのステートトピック",
        "mqttGenericSensorEvent": "汎用 MQTT sensor_event トピック",
        "mqttGenericSensorEventHelp": "このセンサーは、共有の MQTT sensor_event トピックで受信します。ペイロードにこのセンサーIDを含める必要があります。",
        "activeOpenPayloads": "アクティブ/開のペイロード",
        "inactiveClosedPayloads": "非アクティブ/閉のペイロード",
        "binarySensorEntityHelp": "このバージョンでは、アラームの入力として使えるのは binary_sensor エンティティのみです。",
        "sensorType": "センサーの種類"
      },
      "bindings": {
        "entityBindings": "エンティティのバインディング",
        "noBindings": "バインディングなし - このセンサーは RF イベントのみを受信します",
        "addBinding": "バインディングを追加",
        "addEntityBinding": "エンティティのバインディングを追加",
        "entityBinding": "エンティティのバインディング",
        "rfBridgeEvent": "RF Bridge イベント",
        "manualOnly": "手動のみ",
        "entityId": "エンティティID",
        "activeStates": "アクティブな状態(カンマ区切り)",
        "activeStatesHelp": "既定値: 「on」",
        "kinds": {
          "ha_entity_state": "エンティティのバインディング",
          "rf_bridge_event": "RF Bridge イベント",
          "manual": "手動のみ",
          "mqtt_state": "MQTTステートトピック",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTTステートトピック",
        "enableBinding": "バインディングを有効にする",
        "mqttHelp": "MQTTバインディングは、既存の MQTT デバイスのメッセージを Home Alarm のセンサーイベントに変換します。",
        "topic": "トピック",
        "topicHelp": "v1.1 ではワイルドカードはサポートされていません。",
        "payloadFormatText": "テキストペイロード",
        "payloadFormatJson": "JSONペイロード",
        "qos": "QoS",
        "ignoreRetained": "保持メッセージを無視",
        "ignoreRetainedHelp": "推奨です。MQTT の保持メッセージは、通常はアラームを作動させないようにしてください。",
        "retainedCanTriggerAlarm": "保持メッセージでアラームが作動する",
        "retainedCanTriggerAlarmHelp": "保持された状態が再生されるリスクを理解している場合にのみ、有効にしてください。",
        "openPayloads": "開のペイロード",
        "closedPayloads": "閉のペイロード",
        "activePayloads": "アクティブのペイロード",
        "inactivePayloads": "非アクティブのペイロード",
        "wetPayloads": "濡れのペイロード",
        "dryPayloads": "乾燥のペイロード",
        "detectedPayloads": "検知のペイロード",
        "clearPayloads": "正常のペイロード",
        "jsonSensorIdPath": "JSONのセンサーIDパス",
        "jsonSensorIdPathHelp": "共有トピックで使うドット区切りのパスです(例: payload.id)",
        "jsonStatePath": "JSONの状態パス",
        "jsonStatePathHelp": "JSONモードでは必須です(例: state または payload.state)",
        "jsonEventPath": "JSONのイベントパス",
        "jsonEventPathHelp": "任意です。指定すると、導出されたイベントより優先されます。",
        "jsonNamePath": "JSONの名前パス",
        "jsonNamePathHelp": "任意です。履歴/ログ専用の表示名の上書きです。",
        "matchSensorId": "センサーIDを照合",
        "matchSensorIdHelp": "1つのトピックで複数の管理対象センサーを扱えるよう、共有のJSONトピックでは推奨です。",
        "retainedWarning": "保持された状態の再生をアラームのパイプラインに入れたい場合を除き、保持メッセージでアラームを作動させないでください。",
        "validation": {
          "entityIdRequired": "エンティティIDは必須です",
          "topicRequired": "トピックは必須です",
          "wildcardsNotSupported": "MQTTのワイルドカードは、まだここでは使えません",
          "invalidQos": "QoSは0、1、2のいずれかにしてください",
          "payloadMappingRequired": "テキストモードでは、ペイロードのマッピングを1つ以上追加してください",
          "jsonStatePathRequired": "JSONの状態パスは必須です",
          "payloadMappingOverlap": "正規化した同じ値が、アクティブと非アクティブの両方を意味することはできません: {{values}}",
          "invalidNumber": "0から{{max}}までの整数を入力してください。"
        },
        "editBinding": "バインディングを編集",
        "normalization": "ペイロードの正規化",
        "trimWhitespace": "前後の空白を除去",
        "trimWhitespaceHelp": "照合の前に、スペース、タブ、改行を取り除きます。",
        "normalizeLineEndings": "改行コードを正規化",
        "normalizeLineEndingsHelp": "Windows と Unix の改行コードを同じように扱います。",
        "caseSensitive": "大文字と小文字を区別して照合",
        "caseSensitiveHelp": "有効にすると、ON と on は別のペイロードになります。",
        "stripSurroundingQuotes": "前後の引用符を取り除く",
        "stripSurroundingQuotesHelp": "引用符の文字をそのまま含むデバイス向けの、上級者用の互換オプションです。",
        "unknownPayloadPolicy": "不明なペイロードの動作",
        "rejectKeepState": "拒否して現在のセンサー状態を維持",
        "removeKeepsSensor": "バインディングを削除しても、管理対象のセンサーは残り、そのセンサーIDも予約されたままです。センサーを削除してIDを解放するには、「センサーを削除」を使ってください。",
        "autoClearSeconds": "正常に戻るまでの時間(秒)",
        "burstAndHealth": "繰り返しと監視",
        "retriggerSeconds": "繰り返しの判定時間(秒)",
        "supervisionHours": "未受信と見なすまでの時間(時間)",
        "presetHealth": "ガイド付きセットアップでも設定される項目: {{fields}}。",
        "supervisionHoursHelp": "この時間何も届かないと、センサーを無応答とし、通知します。0または空欄でオフになります。",
        "autoClearSecondsHelp": "作動時にのみ報告するセンサー向けです。この時間が経過すると正常に戻ります。センサーが自身で正常値を報告する場合は無視されます。",
        "retriggerSecondsHelp": "この時間内に届いた同じアクティブメッセージの繰り返しは、1つのイベントとして数えます。コードを複数回送信する RF センサーに便利です。",
        "entityMissing": "Home Assistant に {{entity}} というエンティティはありません。つづりを確認してください。エンティティが存在するまで、このセンサーは何も保護しません。"
      },
      "dialogs": {
        "injectEvent": "イベントをインジェクト",
        "injectHelp": "センサーが作動したかのように、センサーイベントを手動でアラームのパイプラインに送ります。",
        "resetStatsHelp": "{{name}}の分析データをゼロにします。アクティビティ履歴はそのまま残り、閲覧できます。",
        "clearHistoryWarning": "このセンサーのすべての日付のアクティビティログを完全に削除します。この操作は元に戻せません。統計もゼロになります。",
        "clearHistoryCannotUndo": "このセンサーのすべての日付のアクティビティログを完全に削除します。この操作は元に戻せません。",
        "typeSensorNameToConfirm": "確認のため、センサー名を入力してください",
        "deleteSensor": "センサーを削除",
        "deleteWarning": "{{name}}の管理対象の記録を削除します。アクティビティ履歴は、下で明示的に消去しない限り保持されます。"
      },
      "actions": {
        "injecting": "インジェクト中...",
        "clearAllHistory": "すべての履歴を消去",
        "addMqttSensor": "MQTTセンサーを追加",
        "addCustomSensor": "カスタムセンサーを追加",
        "addHaEntitySensor": "HAエンティティセンサーを追加",
        "addFromDevices": "デバイスから追加",
        "openRfBridge": "RF Bridge を開く",
        "promoteToMqtt": "MQTTに昇格",
        "promoteToCustom": "カスタムに昇格",
        "promoteToHaEntity": "HAエンティティに昇格",
        "configureMqttBinding": "MQTTバインディングを設定",
        "configureEntityBinding": "エンティティのバインディングを設定",
        "injectAccepted": "センサーイベントを受け付け、処理します。"
      },
      "validation": {
        "sensorIdRequired": "センサーIDは必須です",
        "sensorIdFormat": "IDは小文字の英字、数字、アンダースコアのみにしてください",
        "sensorNameRequired": "センサー名は必須です",
        "sensorIdExists": "このIDのセンサーはすでに存在します",
        "injectFailed": "インジェクトに失敗しました",
        "nameDoesNotMatch": "名前が一致しません - 確認のため、センサー名を正確に入力してください",
        "nameDoesNotMatchClearHistory": "名前が一致しません - 履歴を消去するには、センサー名を正確に入力してください",
        "labelRequired": "ラベルは必須です",
        "eventTypeRequired": "イベントの種類は必須です",
        "sensorIdMappingRequired": "sensor_id のフィールドマッピングは必須です - システムがセンサーを識別する必要があります",
        "binarySensorRequired": "アラームの入力には binary_sensor エンティティを使ってください"
      },
      "externalEventHelp": "受信イベントのどのフィールドが sensor_id、名前、種類、状態に対応するかを定義して、Home Assistant のカスタムイベントの種類をアラームのパイプラインにマッピングします。マッピングされていないフィールドには、安全な代替値が使われます。",
      "noExternalEventSources": "外部イベントのソースが設定されていません。",
      "externalSources": {
        "notes": {
          "sensorId": "センサーを識別します",
          "sensorName": "空欄の場合はセンサー ID を使用します",
          "state": "例: motion、open。空欄でもかまいません",
          "time": "空欄の場合は現在時刻を使用します",
          "unused": "イベントと一緒に保存されますが、アラームでは使用されません"
        },
        "add": "外部イベントのソースを追加",
        "edit": "外部イベントのソースを編集"
      },
      "sections": {
        "integratedRfBridge": "内蔵 RF Bridge のセンサー",
        "integratedRfBridgeDesc": "内蔵 RF Bridge のペアリングとインポートの流れで管理されるセンサーです。",
        "mqtt": "MQTTセンサー",
        "mqttDesc": "MQTT の汎用 sensor_event ペイロード、またはセンサーごとの MQTT ステートトピックのバインディングで動作するセンサーです。",
        "haEntity": "HAエンティティセンサー",
        "haEntityDesc": "アラームの入力としてバインドされた Home Assistant の binary_sensor エンティティです。",
        "custom": "カスタムセンサー",
        "customDesc": "専用のソースマネージャーに属さない、手動、プレースホルダー、テスト用、または外部インテグレーションのセンサーです。",
        "unmanaged": "未管理のセンサー",
        "unmanagedDesc": "アクティビティ履歴はあるものの、管理対象の記録がないセンサーです。",
        "externalNormalization": "外部イベントの正規化",
        "externalNormalizationDesc": "受信イベントのどのフィールドが、センサーID、名前、種類、状態、イベントに対応するかを定義して、Home Assistant のカスタムイベントの種類をアラームのパイプラインにマッピングします。"
      },
      "empty": {
        "noRfBridgeSensors": "内蔵 RF Bridge のセンサーがありません。RF Bridge タブからセンサーをペアリングまたはインポートしてください。",
        "noMqttSensors": "MQTTセンサーはまだありません。",
        "noHaEntitySensors": "HAエンティティセンサーがありません。「デバイス」→「アラーム入力」から追加してください。",
        "noCustomSensors": "カスタムセンサーはまだありません。"
      },
      "warnings": {
        "rfBridgeDisabled": "内蔵 RF Bridge は無効です。既存の RF センサーは履歴、ゾーン、設定で引き続き利用できますが、リアルタイムの RF 取り込みは無効です。",
        "mqttDisabled": "MQTT ブリッジは無効です。既存の MQTT センサーは保存されていますが、MQTT の更新を受信しません。"
      },
      "details": {
        "genericMqttSensorEvent": "汎用 MQTT sensor_event ソース",
        "entity": "エンティティ",
        "rfBridgeBinding": "RF Bridge のバインディング",
        "sourceHint": "ソース",
        "format": "フォーマット"
      },
      "badges": {
        "haEntityExposed": "HAエンティティとして公開",
        "internalOnly": "内部のみ"
      },
      "delete": {
        "title": "センサーを削除",
        "description": "{{name}}({{id}})と、そのすべての有効なバインディングを完全に削除します。",
        "dependencies": "影響を受ける有効な設定",
        "bindingsRemoved": "バインディング {{count}}件が削除されます。",
        "membershipsRemoved": "ゾーンまたはモードへの所属 {{count}}件が削除されます。",
        "rulesDisabled": "センサーアラートまたはレシピのルール {{count}}件が無効になります。",
        "historyPreserved": "過去のアクティビティと分析データは引き続き閲覧できます。",
        "releaseId": "センサーID {{id}} はすぐに再利用できるようになります。",
        "confirm": "センサーを削除",
        "success": "{{name}}を削除しました。ID {{id}} が利用可能になりました。",
        "failed": "センサーを削除できませんでした。",
        "instanceMismatch": "ダイアログを開いた後で、このセンサーが変更されました。削除する前に更新してください。",
        "idNowAvailable": "ID {{id}} が利用可能になりました。"
      },
      "help": {
        "openAria": "センサーのヘルプを開く",
        "links": {
          "custom": "カスタムセンサーの仕組み",
          "ha": "Home Assistant エンティティセンサーの仕組み",
          "rf": "RFセンサーの所有の仕組み",
          "mqtt": "MQTTセンサーのバインディングの仕組み",
          "unmanaged": "未管理のアクティビティソースを確認",
          "externalEvents": "外部イベントの正規化の仕組み"
        },
        "panelDescription": "RF、MQTT、Home Assistant、カスタムインテグレーションにわたって、センサーの名前、ソースのバインディング、アラームへの参加、診断を管理します。"
      },
      "modern": {
        "filters": {
          "all": "すべて",
          "custom": "カスタム",
          "unmanaged": "未管理",
          "event_mappings": "イベントマッピング",
          "source": "ソースで絞り込み",
          "status": "状態で絞り込み",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "カメラ"
        },
        "details": {
          "zone": "ゾーン",
          "origin": "由来",
          "policy": "ポリシー",
          "bindings": "バインディング",
          "currentState": "現在の状態",
          "bindingHealth": "バインディングの状態",
          "activeModes": "有効なモード",
          "sourceBinding": "ソースとバインディング",
          "participation": "アラームへの参加",
          "zoneModes": "ゾーンとモードへの影響",
          "identity": "識別情報と参加",
          "normalPolicy": "通常のアラーム参加"
        },
        "title": "センサー",
        "summary": {
          "enabled": "有効",
          "disabled": "無効",
          "unassigned": "未割り当て",
          "alertOnly": "アラートのみ",
          "label": "センサーの概要",
          "attention": "要確認",
          "total": "管理対象のセンサー"
        },
        "status": {
          "enabled": "有効",
          "disabled": "無効",
          "alert_only": "アラートのみ",
          "unassigned": "未割り当て",
          "all": "すべての状態",
          "needs_attention": "要確認"
        },
        "actions": {
          "configure": "設定",
          "openRf": "RF Bridge を開く",
          "openMqtt": "MQTTマネージャーを開く",
          "openZones": "ゾーンを開く",
          "openModes": "モードを開く",
          "addMapping": "マッピングを追加",
          "openAlerts": "センサーアラートを開く",
          "more": "その他のセンサー操作",
          "expand": "センサーの詳細を展開",
          "collapse": "センサーの詳細を折りたたむ",
          "splitCameraChannel": "センサーを分離",
          "channelSplit": "検出を専用のセンサーに移しました。ゾーンは「ゾーン」で割り当ててください。"
        },
        "addSensor": "センサーを追加",
        "badges": {
          "alertOnly": "アラートのみ",
          "unassigned": "未割り当て"
        },
        "groups": {
          "count": "{{count}}件",
          "mqtt": {
            "title": "MQTTセンサー",
            "description": "汎用の MQTT イベントまたはステートトピックのバインディングで動作するセンサーです。"
          },
          "custom": {
            "title": "カスタムセンサー",
            "description": "RUBISE が直接管理する、手動および外部インテグレーションのセンサーです。"
          },
          "unmanaged": {
            "title": "未管理のセンサー",
            "description": "管理対象のセンサーIDをまだ持たないアクティビティ記録です。"
          },
          "attention": "要確認 {{count}}件",
          "ha_entity": {
            "title": "Home Assistant エンティティセンサー",
            "description": "アラームの入力としてバインドされた Home Assistant のエンティティです。"
          },
          "integrated_rf_bridge": {
            "title": "内蔵 RF Bridge のセンサー",
            "description": "内蔵 RF Bridge が管理するペアリング済みのセンサーです。"
          },
          "event_mappings": {
            "title": "外部イベントの正規化",
            "description": "Home Assistant のカスタムイベントを、正規化されたセンサーアクティビティに変換するマッピングです。"
          },
          "camera": {
            "title": "カメラセンサー",
            "description": "中央のセンサーパイプラインで管理されるカメラ検出です。"
          },
          "count_one": "{{count}}件"
        },
        "addFromHa": "Home Assistant から追加",
        "pairRf": "RFセンサーをペアリング",
        "search": "センサーを検索",
        "addMqtt": "MQTTセンサーを追加",
        "health": {
          "healthy": "バインディング正常",
          "available": "エンティティ利用可能",
          "sourceUnavailable": "ソースを利用できません",
          "manual": "自動バインディングなし",
          "missingBinding": "必要なバインディングがありません",
          "deviceIssue": "デバイスの確認が必要です"
        },
        "addCustom": "カスタムセンサーを追加",
        "lastActivity": "最後のアクティビティ: {{value}}",
        "empty": {
          "noMatchesTitle": "一致するセンサーがありません",
          "noMappings": "現在のフィルターに一致する外部イベントのマッピングはありません。",
          "noUnmanaged": "現在のフィルターに一致する未管理のアクティビティ記録はありません。",
          "noMatches": "検索条件やフィルターを変更するか、このソースのセンサーを追加してください。"
        },
        "subtitle": "センサーの名前、ソースのバインディング、アラームへの参加、ゾーン、アクティビティ、診断を管理します。"
      },
      "guidedTest": {
        "setup": {
          "zones": "ゾーン",
          "sensors": "センサー",
          "phases": "テストのフェーズ",
          "name": "セッション名",
          "duration": "セッションの長さ",
          "namePlaceholder": "設置テスト",
          "noMode": "基準モードなし",
          "session": "テストセッションの設定",
          "mode": "基準の警戒モード",
          "acknowledge": "これがシャドウテストであり、実際のアラームは解除のままであることを理解しました。",
          "readers": "認証情報リーダー",
          "notificationTarget": "通知先",
          "credentials": "認証情報とリーダー",
          "actionTargets": "アクションとサイレンのターゲット",
          "outputs": "通知と出力",
          "credentialsHelp": "シャドウセッション中に使用する実際の認証情報とリーダーを選びます。",
          "outputsHelp": "任意の通知先と出力先を選びます。通知は通常の送信経路を使います。選択した出力は、明示的な確認と管理者のPINコードによる認証の後にのみ実行されます。",
          "sessionType": "セッションの種類",
          "presets": "クイックテストのプリセット"
        },
        "metrics": {
          "passed": "合格",
          "attention": "要確認",
          "total": "選択済み",
          "progress": "進捗",
          "credentials": "観測された認証情報"
        },
        "actions": {
          "pause": "一時停止",
          "resume": "再開",
          "start": "テストを開始",
          "finish": "テストを終了",
          "sessions": "テストセッション",
          "run": "ガイド付きテストを実行",
          "inaccessible": "アクセス不可にする",
          "needsReview": "要確認",
          "skip": "スキップ",
          "retest": "再テスト",
          "sendNotification": "テスト通知を送信",
          "testOutput": "限定テストを実行",
          "adminPin": "管理者のPINコード",
          "liveTitle": "限定的な実機出力テスト",
          "rehearseDelays": "シャドウの遅延リハーサルを実行",
          "none": "このセッションでは、アクションまたはサイレンのターゲットが選択されていません。",
          "confirmOutput": "{target}の限定的な実機テストを実行しますか?選択したデバイスが切り替わったり、鳴ったり、動いたりする場合があります。アラームの状態は変わりません。",
          "liveWarning": "この任意のテストは、選択したデバイスを作動させる場合があります。明示的な確認と管理者のPINコードが必要です。RUBISE が警戒または解除されることはありません。"
        },
        "tabs": {
          "reports": "レポート",
          "session": "テストセッション"
        },
        "phases": {
          "delays": "遅延の確認",
          "review": "最終確認",
          "credentials": "認証情報のテスト",
          "walk_test": "センサーのウォークテスト",
          "notifications": "通知の確認",
          "actions": "アクションと出力の確認"
        },
        "events": "観測されたイベント",
        "title": "ガイド付きアラームテスト",
        "session": {
          "expires": "セッションの有効期限: {{value}}"
        },
        "phaseResult": {
          "reviewed": "シャドウモードで確認済みです。管理された実機での確認が、引き続き必要な場合があります。",
          "inaccessible": "このセッション中は、安全に到達できませんでした。"
        },
        "waiting": "物理センサーの反応を待機中...",
        "reports": {
          "empty": "ガイド付きテストのレポートはまだありません。",
          "json": "JSONをダウンロード",
          "csv": "CSVをダウンロード"
        },
        "shadow": {
          "title": "シャドウテスト: 実際のアラームは解除のままです",
          "body": "選択した物理センサーと認証情報のイベントは観測されるだけで、入場遅延の開始、アラームの作動、レシピの実行、ハードウェアの制御は行われません。"
        },
        "notReady": "準備状況の確認に合格するまで、テストは開始できません。",
        "errors": {
          "acknowledge": "開始する前に、シャドウテストの安全上の制限を確認してください。",
          "popupBlocked": "ブラウザーが印刷ウィンドウをブロックしました。Home Assistant のポップアップを許可して、もう一度お試しください。"
        },
        "phaseHelp": {
          "review": "レポートを完了する前に、結果、制限事項、フォローアップ作業を確認してください。",
          "delays": "実際のカウントダウンを開始せずに、選択したモードの入場・退場のタイミングを確認します。",
          "actions": "サイレン、リレー、MQTT、ESPHome、レシピの出力を確認します。このシャドウセッションでは、これらは作動しません。",
          "notifications": "経路を確認し、送信の検証が必要な場合は、既存の管理されたテスト通知を使ってください。",
          "credentials": "承認済みの認証情報を、通常のリーダーにかざします。読み取りは観測されますが、アラームのアクションは実行されません。",
          "walk_test": "選択した物理センサーを1つずつ作動させます。接点センサーは開閉する必要があり、モーションセンサーは1回の作動が必要です。"
        },
        "subtitle": "管理された「シャドウ」セッションで、センサー、認証情報、遅延、通知、出力を確認します。",
        "status": {
          "passed": "合格",
          "needs_review": "要確認",
          "skipped": "スキップ済み",
          "active": "アクティブ",
          "paused": "一時停止中",
          "cancelled": "キャンセル済み",
          "expired": "期限切れ",
          "failed": "失敗",
          "unavailable": "利用不可",
          "denied": "拒否",
          "waiting": "待機中",
          "starting": "開始中",
          "completed": "完了",
          "recognized": "認識済み",
          "in_progress": "進行中",
          "inaccessible": "アクセス不可",
          "idle": "未実行"
        },
        "event": {
          "pause": "テストを一時停止しました",
          "start": "テストを開始しました",
          "resume": "テストを再開しました",
          "finish": "テストを終了しました",
          "cancel": "テストをキャンセルしました",
          "skip": "センサーをスキップしました",
          "credential_observed": "認証情報を観測しました",
          "phase_result": "フェーズの結果を記録しました",
          "retest_sensor": "センサーの再テストを開始しました",
          "sensor_observed": "物理センサーを観測しました",
          "needs_review": "センサーを要確認にしました",
          "observation_ignored": "安全でない観測を無視しました",
          "inaccessible": "センサーをアクセス不可にしました",
          "out_of_scope_sensor_observed": "範囲外のセンサーを安全に観測しました"
        },
        "unknownReader": "不明なリーダー",
        "confirm": {
          "finish": "このガイド付きテストを終了し、レポートを作成しますか?",
          "cancel": "このガイド付きテストをキャンセルしますか?すでに収集された観測結果は、レポートに残ります。",
          "finishIncomplete": "選択したセンサー{{count}}件がまだ未完了です。テストを終了し、要確認として記録しますか?"
        },
        "credentials": {
          "waiting": "設定済みのリーダーに実際の認証情報をかざしてください。認識は記録されますが、アラームのアクションは実行されません。"
        },
        "presets": {
          "credentials": "認証情報とリーダー",
          "full_installation": "システム全体",
          "sensors": "すべてのアラームセンサー",
          "notifications": "通知のみ",
          "actions": "サイレンとアクションのみ"
        },
        "sessionTypes": {
          "selected_sensors": "選択したセンサー",
          "selected_zones": "選択したゾーン",
          "full_installation": "システム全体",
          "failed_items_retest": "失敗した項目の再テスト",
          "post_maintenance": "メンテナンス後の確認"
        },
        "delays": {
          "exit": "退場遅延",
          "entry": "入場遅延",
          "trigger": "作動遅延",
          "mode": "基準モード",
          "noMode": "タイミング設定をリハーサルするには、セッションの作成時に基準モードを選択してください。"
        },
        "readiness": {
          "warningTitle": "準備状況の警告",
          "session_already_active": "ガイド付きテストのセッションがすでに進行中です。",
          "alarm_not_disarmed": "ガイド付きテストを開始する前に、アラームを解除してください。",
          "system_restore_active": "システムの復元処理が終了するまで待ってください。",
          "rf_pairing_active": "RFのペアリングが進行中で、センサーの観測に影響する場合があります。",
          "sos_incident_active": "テストの前に、進行中のSOSまたは強迫のインシデントを解決してください。",
          "alarm_transition_or_incident_active": "進行中のアラームの遷移またはインシデントが終了するまで待ってください。",
          "credential_enrollment_active": "認証情報の登録が進行中で、認証情報の観測に影響する場合があります。"
        },
        "notifications": {
          "none": "このセッションでは、通知先が選択されていません。"
        }
      },
      "mqttHealth": {
        "turnOn": "オンにする",
        "online": "オンライン",
        "offline": "オフライン",
        "silent": "無応答",
        "tamper": "改ざん",
        "connection": "接続",
        "unknown": "不明",
        "batteryLabel": "バッテリー",
        "refresh": "更新",
        "signal": "信号",
        "lastMessage": "最後のメッセージ",
        "state": "状態: {{value}}",
        "title": "MQTTデバイス",
        "recent": "最近のメッセージ",
        "battery": "バッテリー {{value}}%",
        "subscribed": "購読中のトピック",
        "batteryLow": "バッテリー残量低下 {{value}}%",
        "importZigbee2mqtt": "Zigbee2MQTT からインポート",
        "notReported": "デバイスから報告されていません",
        "listenFailed": "待ち受けを開始できませんでした。",
        "listen": "次のメッセージを待ち受ける",
        "listening": "2分間待ち受けています。今すぐセンサーを作動させてください。",
        "noRecent": "最近のメッセージはありません。「待ち受け」を使ってから、センサーを作動させてください。",
        "inputOff": "MQTTセンサーの入力がオフです。オンにするまで、MQTT センサーは無視されます。"
      }
    },
    "sensorAlerts": {
      "title": "センサーアラート",
      "rules": "ルール",
      "addRule": "ルールを追加",
      "enable": "センサーアラートを有効にする",
      "enableDescription": "アラームとは無関係に、個々のセンサーが作動したときに通知を送信します",
      "noRules": "ルールが設定されていません。個々のセンサーからのアラートを受け取るには、ルールを追加してください。",
      "addRuleDialog": "センサーアラートのルールを追加",
      "editRuleDialog": "センサーアラートのルールを編集",
      "deleteRule": "ルールを削除",
      "monitoring": {
        "title": "Home Assistant バイナリセンサーのアラート",
        "description": "Home Assistant バイナリセンサーのアラートは、アラームが解除されている間も含め、選択したセンサーがアクティビティを検出したときに通知します。アラームを作動させたり、アラームの状態を変えたりすることはありません。",
        "notAlarm": "Home Assistant バイナリセンサーのアラートは、アラームの警戒とは独立しています。通知とイベントを送信しますが、アラームは作動させません。"
      },
      "tabs": {
        "rules": "ルール",
        "active": "最近のアラート",
        "settings": "設定"
      },
      "actions": {
        "addRule": "アラートルールを追加",
        "addMonitoringAlert": "Home Assistant バイナリセンサーのアラートを追加",
        "addRuleShort": "ルールを追加",
        "test": "テスト",
        "edit": "編集",
        "delete": "削除",
        "acknowledge": "確認",
        "mute": "1時間ミュート",
        "muteUntilCleared": "正常に戻るまでミュート",
        "save": "保存",
        "cancel": "キャンセル",
        "createAlert": "アラートを作成",
        "selectSensors": "センサーを選択",
        "selectZones": "ゾーンを選択",
        "selectTargets": "通知先を選択",
        "advancedSettings": "詳細設定",
        "saveSelection": "選択を保存",
        "saveTargets": "通知先を保存",
        "saveAdvanced": "詳細設定を保存",
        "addSensorAlert": "アラートルールを追加",
        "refreshHelp": "センサーアラートのルールと最近のアラートの状態を再読み込み"
      },
      "dialog": {
        "addTitle": "センサーアラートを追加",
        "editTitle": "センサーアラートを編集",
        "subtitle": "選択したセンサーまたはゾーンがアクティブになったときに、通知を送信します。アラームは作動しません。",
        "selectSensorsTitle": "センサーを選択",
        "selectTargetsTitle": "通知先を選択",
        "advancedTitle": "詳細設定",
        "selectMonitoringSensorsTitle": "監視センサーを選択"
      },
      "alertTypes": {
        "default": {
          "title": "既定 - あらゆるセンサーのアクティビティ",
          "description": "選択したセンサーが変化またはアクティブになったときに通知します。"
        },
        "activity": {
          "title": "アクティビティを検出",
          "description": "モーション、在室、振動、プレゼンス、音のセンサー向けです。"
        },
        "opened": {
          "title": "ドア/窓が開いた",
          "description": "ドア、窓、ゲート、ガレージドア、郵便受けのセンサー向けです。"
        },
        "leftOpen": {
          "title": "開いたまま",
          "description": "ドア、窓、ゲート、ガレージドアが、長時間開いたままの場合に通知します。"
        },
        "safety": {
          "title": "安全上の検出",
          "description": "水漏れ、煙、CO、ガス、熱、安全のセンサー向けです。"
        },
        "deviceHealth": {
          "title": "デバイスの確認が必要",
          "description": "バッテリー低下、改ざん、問題、利用不可、古いデータのセンサー向けです。"
        },
        "unavailable": {
          "title": "センサーが利用不可",
          "description": "選択したセンサーが利用不可のままの場合に通知します。"
        },
        "silent": {
          "title": "センサーが長時間無応答",
          "description": "選択したセンサーから、長時間報告がない場合に通知します。"
        },
        "custom": {
          "title": "カスタムのバイナリアラート",
          "description": "作動時の動作を手動で選びます。"
        }
      },
      "steps": {
        "template": "テンプレートを選択"
      },
      "fields": {
        "ruleName": "ルール名",
        "sensors": "センサー",
        "targets": "通知先",
        "zones": "ゾーン",
        "eventTypes": "イベントの種類",
        "onlySpecificModes": "特定のモードのみ",
        "notifyGroups": "グループに通知",
        "notifySpecificDevices": "特定のデバイスに通知",
        "cooldown": "再通知間隔",
        "cooldownSeconds": "再通知間隔(秒)",
        "ruleEnabled": "ルールを有効にする",
        "sensor": "センサー",
        "trigger": "トリガー",
        "duration": "継続時間(秒)",
        "noActivityDuration": "無反応の継続時間(秒)",
        "notificationGroups": "通知グループ",
        "repeat": "通知を繰り返す",
        "repeatInterval": "繰り返しの間隔",
        "notifyOnClear": "正常に戻ったときに通知",
        "title": "アラート名",
        "message": "カスタムメッセージ",
        "messagePreview": "メッセージのプレビュー",
        "fireEvents": "Home Assistant のイベントを発行",
        "defaultGroup": "既定の通知グループ",
        "showAcknowledged": "確認済みのアラートを表示",
        "severity": "重要度",
        "category": "カテゴリ",
        "alertType": "アラートの種類",
        "searchSensors": "センサーを検索...",
        "notify": "通知",
        "summary": "概要",
        "advancedOptions": "詳細オプション",
        "notifyWhen": "通知するタイミング",
        "waitBeforeNotifying": "通知するまでの待機時間",
        "activeStates": "アクティブな状態",
        "clearStates": "正常な状態",
        "alarmStateCondition": "次のアラームの状態の場合のみ",
        "groups": "グループ",
        "mobileDevices": "モバイルデバイス",
        "customEventTargets": "カスタムイベントの通知先",
        "sendTo": "送信先",
        "off": "オフ",
        "source": "ソース",
        "schedule": "スケジュール",
        "searchZones": "ゾーンを検索",
        "devices": "デバイス",
        "modeFilter": "モードのフィルター",
        "searchMonitoringSensors": "監視センサーを検索",
        "unknownBinaryClass": "不明なバイナリクラス"
      },
      "types": {
        "specificSensors": "特定のセンサー",
        "zone": "ゾーン"
      },
      "eventTypes": {
        "any": "すべてのイベント",
        "motion": "モーション",
        "contact": "接点(開閉)",
        "signal": "信号の喪失",
        "vibration": "振動",
        "smoke": "煙",
        "co": "CO",
        "water": "水",
        "activity": "アクティビティ"
      },
      "categories": {
        "activity": "アクティビティ",
        "safety": "安全",
        "maintenance": "メンテナンス",
        "perimeter": "外周",
        "deviceHealth": "デバイスの状態",
        "custom": "カスタム"
      },
      "severity": {
        "info": "情報",
        "warning": "警告",
        "critical": "重大",
        "emergency": "緊急"
      },
      "templates": {
        "activityDetected": {
          "title": "アクティビティを検出",
          "description": "モーション、在室、振動、音、プレゼンスのアクティビティに使います。"
        },
        "opened": {
          "title": "ドア/窓が開いた",
          "description": "ドア、窓、開口部、ガレージドアに使います。"
        },
        "leftOpen": {
          "title": "開いたまま",
          "description": "ドア、窓、開口部が一定時間アクティブなままの場合に通知します。"
        },
        "waterLeak": {
          "title": "水漏れ",
          "description": "水漏れまたは湿気のセンサー向けの重大アラートです。"
        },
        "smokeFire": {
          "title": "煙 / 火災",
          "description": "煙または熱のセンサー向けの緊急アラートです。"
        },
        "coGas": {
          "title": "CO / ガス",
          "description": "一酸化炭素またはガスのセンサー向けの緊急アラートです。"
        },
        "tamperDetected": {
          "title": "改ざんを検出",
          "description": "改ざんまたは問題のセンサー向けの重大アラートです。"
        },
        "batteryLow": {
          "title": "バッテリー低下",
          "description": "バッテリーまたは問題のセンサー向けのメンテナンスアラートです。"
        },
        "sensorUnavailable": {
          "title": "センサーが利用不可",
          "description": "Home Assistant のバイナリセンサーが利用不可のままの場合に警告します。"
        },
        "sensorSilent": {
          "title": "センサーが長時間無応答",
          "description": "管理対象のセンサーまたはバイナリセンサーから、長時間報告がない場合に警告します。"
        },
        "customBinary": {
          "title": "カスタムの Home Assistant バイナリセンサーのアラート",
          "description": "管理対象のセンサーまたは binary_sensor エンティティ向けに、カスタムのアラートを作成します。"
        }
      },
      "triggers": {
        "becomesActive": "センサーがアクティブになったとき",
        "staysActive": "センサーがしばらくアクティブなままのとき",
        "becomesInactive": "センサーが非アクティブになったとき",
        "anyChange": "センサーの状態が変化したとき",
        "unavailableFor": "センサーが利用不可のとき",
        "noActivityFor": "センサーがしばらく報告していないとき"
      },
      "durations": {
        "immediately": "すぐに",
        "seconds30": "30秒",
        "minute1": "1分",
        "minutes5": "5分",
        "minutes10": "10分",
        "minutes30": "30分",
        "hour1": "1時間",
        "hours24": "24時間",
        "custom": "カスタム"
      },
      "summary": {
        "selectedSensor": "選択したセンサー",
        "selectedSensors": "選択したセンサー",
        "noSensorsSelected": "0件選択",
        "noTargetsSelected": "通知先が選択されていません",
        "oneSensor": "センサー1件",
        "sensorCount": "センサー {{count}}件",
        "targetCount": "通知先 {{count}}件",
        "zoneCount": "ゾーン {{count}}件",
        "default": "アクティビティが検出されると、{{sensor}}が{{targets}}に通知します。",
        "activity": "アクティビティが検出されると、{{sensor}}が{{targets}}に通知します。",
        "opened": "{{sensor}}が開くと、{{targets}}に通知します。",
        "leftOpen": "{{sensor}}が{{duration}}開いたままの場合、{{targets}}に通知します。",
        "safety": "安全上の状態が検出されると、{{sensor}}が{{targets}}に通知します。",
        "deviceHealth": "デバイスの確認が必要になると、{{sensor}}が{{targets}}に通知します。",
        "unavailable": "{{sensor}}が利用不可のままの場合、{{targets}}に通知します。",
        "silent": "{{sensor}}が{{duration}}報告していない場合、{{targets}}に通知します。",
        "custom": "選択したトリガーを使って、{{sensor}}が{{targets}}に通知します。",
        "binarySensorWithSeverity": "バイナリセンサー {{sensors}}件 → 通知先 {{targets}}件 · {{severity}}",
        "managedSensorWithSeverity": "管理対象のセンサー {{sensors}}件 → 通知先 {{targets}}件 · {{severity}}",
        "zoneWithSeverity": "ゾーン {{sensors}}件 → 通知先 {{targets}}件 · {{severity}}",
        "sensorCount_one": "センサー {{count}}件",
        "targetCount_one": "通知先 {{count}}件",
        "zoneCount_one": "ゾーン {{count}}件"
      },
      "conditions": {
        "always": "常時",
        "disarmedOnly": "解除中のみ",
        "armedOnly": "警戒中のみ",
        "selectedStates": "選択したアラーム状態"
      },
      "discovery": {
        "recommended": "おすすめの Home Assistant センサー",
        "rubiseManaged": "RUBISE の管理対象センサー",
        "sourceManaged": "RF Bridge / MQTT センサー",
        "otherBinary": "その他の Home Assistant バイナリセンサー",
        "usesDevicesDiscovery": "候補の検出には、「デバイス」ビューのデータモデルを再利用します。",
        "custom": "カスタム",
        "recommendedManaged": "おすすめの管理対象センサー",
        "recommendedBinary": "おすすめのバイナリセンサー",
        "securityBinary": "セキュリティのバイナリセンサー",
        "deviceHealthBinary": "デバイスの状態のバイナリセンサー",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HAエンティティ"
      },
      "help": {
        "numericThresholds": "温度、湿度、CO2などの数値のしきい値には、先に Home Assistant のしきい値または template の binary_sensor を作成してから、ここに追加してください。",
        "binaryOnly": "今回は、Home Assistant のエンティティのターゲットは binary_sensor に限られますが、Home Assistant バイナリセンサーのアラートは、RUBISE の管理対象センサーも直接監視できます。",
        "canAlsoTriggerAlarm": "通知が追加されるだけです。管理対象のセンサーを「ゾーン」でも使っている場合は、警戒中にアラームを作動させることができます。",
        "numericSensorsUnsupported": "数値センサーは、Home Assistant バイナリセンサーのアラートでは、まだサポートされていません。",
        "safetyBinarySensor": "安全センサーには、通常は「重大」または「緊急」の重要度を使ってください。",
        "severityBehavior": "重要度は、選択した通知先が使う通知の動作を制御します。",
        "notificationOnly": "センサーアラートは、通知とイベントのみを送信します。アラームは作動させません。",
        "rulesIntro": "センサーアラートは、センサーまたはゾーンがアクティブになったときに、選択した通知先に通知します。アラームが解除されていても機能し、アラームを作動させることはありません。",
        "recentAlerts": "最近のセンサーアラートの発報が、ここに表示されます。このタブから、アラートを手動で追加することはありません。"
      },
      "sourceTypes": {
        "sensorRule": "センサーのルール",
        "zoneRule": "ゾーンのルール",
        "binaryRule": "バイナリセンサーのルール",
        "managedSensors": "管理対象のセンサー",
        "zones": "ゾーン",
        "homeAssistantBinarySensors": "Home Assistant バイナリセンサー"
      },
      "schedule": {
        "always": "常に有効",
        "scheduled": "スケジュール",
        "disabled": "無効",
        "from": "有効にする開始時刻",
        "to": "有効にする終了時刻",
        "timezone": "スケジュールの時刻",
        "scheduledRange": "スケジュール {{start}}〜{{end}}",
        "overnightHelp": "夜をまたぐ時間帯に対応しています。たとえば22:00から06:00は、選択した日に始まり、翌朝まで続きます。"
      },
      "zonePicker": {
        "title": "ゾーンを選択",
        "subtitle": "ゾーンのルールは、選択した各ゾーンに現在割り当てられているセンサーを自動的に対象にします。",
        "sensorCount": "センサー {{count}}件",
        "emptyWarning": "このゾーンには、センサーが割り当てられていません。",
        "emptyBadge": "空のゾーン",
        "sensorCount_one": "センサー {{count}}件"
      },
      "preview": {
        "willNotify": "通知する先:"
      },
      "empty": {
        "noSensors": "センサーが検出されていません",
        "noRulesTitle": "センサーアラートのルールはまだありません",
        "noRulesBody": "モーション、ドア、水漏れ、煙、バッテリー、改ざん、利用不可のセンサーのアラートを作成します。センサーアラートは、アラームが解除されていても通知を送信します。",
        "noRules": "Home Assistant バイナリセンサーのアラートルールが設定されていません。アラームが解除されていても、選択したセンサーから通知を受け取るには、ルールを追加してください。",
        "noActiveAlerts": "最近のセンサーアラートはありません。",
        "noRecentAlertsTitle": "最近のセンサーアラートはありません。",
        "noRecentAlertsBody": "センサーアラートのルールが発報すると、ルール、センサー、重要度、通知先、時刻とともにここに表示されます。"
      },
      "status": {
        "active": "アクティブ",
        "critical": "重大",
        "acknowledged": "確認済み"
      },
      "validation": {
        "ruleNameRequired": "ルール名は必須です",
        "selectSensor": "センサーを1つ以上選択してください",
        "selectZone": "ゾーンを1つ以上選択してください",
        "selectEventType": "イベントの種類を1つ以上選択してください",
        "selectTarget": "通知先を1つ以上選択してください",
        "invalidSchedule": "スケジュールの時間帯を修正してください。",
        "invalidCooldown": "再通知間隔は0〜86400秒の範囲で入力してください。"
      },
      "description": "アラームが解除されていても、選択したセンサーから通知を送信します。",
      "saved": "センサーアラートを保存しました。",
      "alertSent": "テストアラートを送信しました。",
      "confirmDelete": "このセンサーアラートのルールを削除しますか?",
      "sections": {
        "managed": "管理対象のセンサー",
        "binary": "Home Assistant バイナリセンサー"
      },
      "sources": {
        "managed": "管理対象のセンサー",
        "managedShort": "管理対象",
        "binary": "Home Assistant バイナリセンサー",
        "binaryShort": "HAバイナリ",
        "zone": "ゾーン",
        "zoneShort": "ゾーン"
      },
      "cooldowns": {
        "none": "再通知間隔なし"
      },
      "alertOnly": {
        "label": "アラートのみモード",
        "badge": "アラートのみ",
        "help": "選択した管理対象のセンサーを、作動しない「アラートのみ」ゾーンに移します。センサーアラートの通知は送信できますが、そのゾーンからメインのアラームを作動させることはありません。",
        "zoneName": "アラートのみのセンサー",
        "unassignWhenUnchecked": "チェックを外すと、RUBISE は選択した管理対象のセンサーを「アラートのみ」ゾーンから外し、未割り当てにできます。",
        "confirmTitle": "センサーを「アラートのみ」に移しますか?",
        "confirmMessage": "選択したセンサーの一部は、アラームゾーンに割り当てられています。「アラートのみ」に移すと、それらのゾーンから外されます。",
        "confirmMove": "「アラートのみ」に移す",
        "secondaryHelp": "アラームの作動要因にせずに監視したいセンサーに使います。"
      },
      "settings": {
        "description": "新しいセンサーアラートのルールに、独自の通知先、重要度、再通知間隔が指定されていない場合に、この既定値が使われます。スケジュールは、自動的に Home Assistant の時刻を使います。メインのアラームには影響しません。",
        "defaultGroupHelp": "新しいセンサーアラートのルールが、独自の通知先を選んでいない場合に使われます。",
        "defaultSeverity": "既定の重要度",
        "defaultSeverityHelp": "新規または未指定のセンサーアラートのルールで使われます。重要度は、既存の通知エンジンがアラートをどのように送信するかを制御します。",
        "defaultCooldown": "既定の再通知間隔",
        "defaultCooldownHelp": "同じルールとセンサーが、再び通知するまでに待つ時間です。",
        "scheduleTimezoneHelp": "スケジュールされたセンサーアラートの時間帯に使われます。22:00から06:00のような、夜をまたぐ範囲も含みます。",
        "fireEventsHelp": "センサーアラートが発報したときに、rubise_home_alarm_sensor_alert イベントも発行します。これは Home Assistant のオートメーションとログ専用で、アラームは作動させません。ルールにリンクされたアラームリアクションは、これがオンかどうかにかかわらず実行されます。"
      },
      "sourceDescriptions": {
        "managed": "アラームシステムが管理する RUBISE のセンサーです。ドア、モーションセンサー、RF Bridge のセンサー、その他の設定済みのアラームセンサーに最適です。",
        "zone": "選択したゾーンに割り当てられた、すべての管理対象センサーを監視します。後からゾーンに追加したセンサーも、自動的に含まれます。",
        "binary": "煙、ガス、水漏れ、ドア、モーション、振動、在室のセンサーなど、Home Assistant の安全またはプレゼンスのセンサーです。"
      },
      "selection": {
        "managedHelp": "監視する RUBISE の管理対象センサーを、1つ以上選んでください。",
        "zoneHelp": "1つ以上のゾーンを選んでください。このルールは、現在それらのゾーンに割り当てられているセンサーを監視します。",
        "zonesHelp": "1つ以上のゾーンを選んでください。このルールは、現在それらのゾーンに割り当てられているセンサーを監視します。",
        "binaryHelp": "監視する Home Assistant バイナリセンサーを、1つ以上選んでください。",
        "missingSaved": "確認が必要な保存済みのセンサー",
        "missingSavedHelp": "この保存済みのセンサーは、現在の候補カタログに存在しません。チェックを外すと、参照が削除されます。"
      },
      "scheduleDescriptions": {
        "always": "このルールは、いつでも通知できます。",
        "scheduled": "このルールは、選択した時間帯にのみ通知します。",
        "disabled": "ルールは保存されていますが、再び有効にするまで通知しません。"
      },
      "errors": {
        "invalid_source": "このルールが監視する対象を選んでください。",
        "notification_target_required": "通知先を選んでください。",
        "unknown_notification_groups": "選択した通知グループの1つが、存在しなくなりました。",
        "unknown_notification_devices": "選択した通知デバイスの1つが、存在しなくなりました。",
        "invalid_severity": "有効な重要度を選んでください。",
        "invalid_sensor_alert_severity": "有効な既定の重要度を選んでください。",
        "invalid_schedule_mode": "有効なスケジュールモードを選んでください。",
        "invalid_schedule_window": "スケジュールの時間帯を修正してください。",
        "scheduled_windows_required": "スケジュールの時間帯を追加するか、「常に有効」を選んでください。",
        "invalid_schedule_time": "スケジュールの時刻は、有効な HH:MM 形式で指定してください。",
        "invalid_schedule_day": "有効なスケジュールの曜日を選んでください。",
        "invalid_cooldown": "再通知間隔は0〜86400秒の範囲で入力してください。",
        "zones_required": "ゾーンを1つ以上選択してください。",
        "sensors_required": "センサーを1つ以上選択してください。",
        "entities_required": "Home Assistant バイナリセンサーを1つ以上選択してください。",
        "only_binary_sensor_supported": "ここでは、Home Assistant の binary_sensor エンティティのみ使用できます。",
        "unknown_managed_sensors": "選択した管理対象のセンサーの1つが、存在しなくなりました。",
        "rule_not_found": "このセンサーアラートのルールが見つかりませんでした。",
        "duplicate_rule_id": "このIDのセンサーアラートのルールが、すでに存在します。",
        "no_enabled_notification_targets": "現在、有効で準備ができている通知先が、選択されていません。",
        "notification_delivery_failed": "テストを、選択したどの通知先にも送信できませんでした。",
        "unknown_notification_users": "選択したユーザーの中に、存在しなくなったユーザーがいます。"
      },
      "badges": {
        "info": "情報",
        "warning": "警告",
        "critical": "重大",
        "emergency": "緊急"
      },
      "recent": {
        "clear": "最近のアラートを消去",
        "clearConfirmTitle": "最近のアラートを消去しますか?",
        "clearConfirmBody": "「最近のアラート」のフィードを消去しますか?消去されるのはセンサーアラートのフィードのみで、アラーム履歴やアラートルールは削除されません。",
        "clearSuccess": "最近のアラートを消去しました。",
        "retentionTitle": "最近のアラートのフィード",
        "retentionDescription": "「最近のアラート」は、センサーアラートの発報を軽量にまとめたフィードです。最近どのルールが発報したかを確認するのに役立ちます。",
        "retentionDays": "最近のアラートの保持期間",
        "retentionDaysHelp": "センサーアラートのフィードのエントリーを保持する日数です。指定できる範囲: 1〜365。",
        "maxEntries": "最近のアラートの最大件数",
        "maxEntriesHelp": "保持するセンサーアラートのフィードのエントリーの最大数です。指定できる範囲: 10〜1000。",
        "notAlarmHistory": "このフィードは、アラーム履歴や監査ログではありません。",
        "invalidSettings": "最近のアラートの保持設定を、許可された範囲内で入力してください。",
        "timeToday": "今日 {{time}}",
        "timeYesterday": "昨日 {{time}}",
        "timeDate": "{{date}} {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "有効なルール",
          "user_disabled": "ユーザーにより無効化",
          "needs_attention": "要確認 / 手動での修復が必要",
          "temporarily_suspended": "一時停止中"
        },
        "badges": {
          "needsAttention": "要確認",
          "suspended": "一時停止中"
        },
        "openDevices": "デバイスを開く",
        "unknownDevice": "削除または無効化された通知先",
        "blockedBy": "通知デバイスへの依存により停止: {{devices}}",
        "descriptions": {
          "enabled": "これらのルールは実行される想定で、削除されたデバイスへの依存による障害もありません。",
          "user_disabled": "これらのルールは管理者によって無効化されており、自動的に有効になることはありません。",
          "needs_attention": "復旧は、もはや安全でないか不可能です。ルールを有効にする前に、有効な代わりの通知先を確認して保存してください。",
          "temporarily_suspended": "これらのルールはオンですが、現在は何も送信できません。何を待っているかは各ルールに表示されます。"
        },
        "noPhone": "誰にも通知されません。「デバイス」でスマートフォンをオンにするか、ルールを編集して通知する相手を選んでください。"
      },
      "alertSentCount": "テストアラートを通知先 {{count}}件が受け付けました。",
      "testPartial": "テストアラートを通知先 {{accepted}}件が受け付け、{{failed}}件が失敗しました。",
      "testOutcomeUnknown": "通知のリクエストが、送信後にタイムアウトしました。送信されている可能性があります。",
      "testNotSent": "テストは送信されませんでした。このルールは現在アラートを送信できません。ルールとセンサーアラートがオンになっていることを確認してください。",
      "testWouldNotFireNow": "テストを送信しました。このルールのスケジュールまたはモードのフィルターにより、実際のアラートは現在は発報しません。",
      "cameraChannels": "このアラートの検出チャンネル",
      "deviceRules": {
        "help": "ESPHome のアラームパネルなど、管理対象のデバイスが作成したルールです。ここで、またはデバイス側で編集できます。",
        "status": "状態",
        "empty": "デバイスのルールはまだありません。独自のアラートルールを作成する管理対象のデバイスは、ここに表示されます。"
      },
      "reactions": {
        "runs": "実行: {{reactions}}"
      }
    },
    "devices": {
      "title": "デバイス",
      "mobileDevices": "モバイルデバイス",
      "manualAddedDevices": "手動で追加したデバイス",
      "customEventTargets": "カスタムイベントの通知先",
      "alarmInputs": "アラーム入力 - バイナリセンサー",
      "alarmInputsTab": "アラーム入力",
      "actionTargets": {
        "title": "アラームアクション",
        "description": "ライト、スイッチ、ボタン、スクリプト、シーン、サイレン、その他の操作可能なエンティティを接続して、アラームの状態が変わったときにレシピが反応できるようにします。",
        "sections": {
          "connected": "接続済みのアクションデバイス",
          "available": "利用可能なアクションデバイス",
          "manual": "手動のアクションデバイス"
        },
        "actions": {
          "addAsActionDevice": "アクションデバイスとして追加",
          "useInRecipes": "レシピで使う",
          "addManualActionDevice": "手動のアクションデバイスを追加"
        }
      },
      "rfBridgeBinarySensors": "RF Bridge バイナリセンサー",
      "manualInput": "手動入力",
      "registeredTargets": "登録済みのターゲット",
      "discoveredOutputEntities": "検出された出力エンティティ",
      "eventEntities": "イベントエンティティ",
      "managedDevices": "管理対象のデバイス",
      "notes": {
        "mobileDevices": "Android と iPhone のターゲットは、Home Assistant の mobile_app の notify サービスから検出されます。「デバイス」または「通知」のどちらを開いても、このリストが更新されます。利用可否は参考情報のみです。",
        "manualNotify": "自動検出されない notify サービスを追加します。HA に表示されるサービス名を使ってください。例: notify.mobile_app_phone または mobile_app_phone。",
        "customEventTargets": "カスタムイベントの通知先は、スマートフォンの通知先を選べる場所ならどこでも選べますが、送信ではプッシュ通知ではなく Home Assistant のイベントが発行されます。",
        "rfBridgeBinarySensors": "これらのセンサーは RF Bridge が管理し、自動的に追跡されます。リアルタイムの状態変化のためにエンティティのバインディングを追加するには、「入力としてバインド」を使ってください。",
        "manualInput": "任意の HA エンティティをアラーム入力として追加します。自動検出されないエンティティ、仮想センサー、カスタムインテグレーションに便利です。",
        "registeredTargets": "これらのターゲットは、「アラームアクション」と「スケジュール」で使えます。自動検出されないエンティティには、カスタムのターゲットを追加してください。",
        "discoveredOutputs": "自動検出された、ライト、スイッチ、その他の操作可能なエンティティです。",
        "eventEntities": "イベントエンティティは、ボタンの押下やドアベルの呼び出しなど、物理的な操作で発火します。状態は常にタイムスタンプで、状態が変化したら、イベントが発生したことを意味します。アラームのパイプラインにイベントを流すには、下の「センサーのソース」として追加してください。"
      },
      "empty": {
        "noMobileDevices": "検出されたモバイルアプリの通知デバイスは、まだありません。",
        "noManualDevices": "追加された手動の通知デバイスはありません。",
        "noCustomEventTargets": "追加されたカスタムイベントの通知先はありません。",
        "noBinarySensors": "対応するバイナリセンサーが見つかりません。",
        "noRegisteredTargets": "登録済みの通知先はまだありません。下のエンティティを登録するか、カスタムのものを追加してください。",
        "noOutputEntities": "出力エンティティが見つかりません。",
        "noEventEntities": "検出でイベントエンティティが見つかりません。",
        "noConnectedEventSources": "接続済みのイベントソースはまだありません。下のリストから追加してください。"
      },
      "actions": {
        "bindAsInput": "入力としてバインド",
        "scanning": "スキャン中…",
        "refreshMobileDevices": "通知先を検出",
        "manualNotifyDevice": "手動の通知デバイス",
        "customEventTarget": "カスタムイベントの通知先",
        "addAlarmInput": "アラーム入力を追加",
        "customTarget": "カスタム通知先",
        "customEvent": "カスタムイベント",
        "registerAsTarget": "通知先として登録",
        "addAsSensorSource": "センサーソースとして追加",
        "addCustomEventEntity": "カスタムイベントエンティティを追加"
      },
      "labels": {
        "customEvent": "カスタムイベント",
        "registered": "登録済み",
        "sensorSourceActive": "センサーソースが有効"
      },
      "intro": {
        "title": "デバイスを接続",
        "body": "Home Assistant のエンティティを RUBISE Home Alarm に接続します。「デバイス」は、エンティティの検出と追加を支援します。長期的な管理は、「センサー」「レシピ」「通知」で行います。"
      },
      "tabs": {
        "alarmSensors": "アラームセンサー",
        "alarmActions": "アラームアクション",
        "eventSources": "イベントソース",
        "notificationDevices": "通知デバイス",
        "lifecycle": "ライフサイクル"
      },
      "alarmSensors": {
        "title": "アラームセンサー",
        "description": "ドア、窓、モーションセンサー、煙センサー、水漏れセンサーなどの Home Assistant バイナリセンサーを接続して、アラームを作動させられるようにします。",
        "recommendedDescription": "外部の Home Assistant バイナリセンサーのうち、おすすめのものが、通常はアラームセンサーとして追加するのに最適です。",
        "rubiseEntitiesDescription": "これらのバイナリセンサーは、Home Assistant での可視化のために RUBISE Home Alarm が作成したものです。通常は、元のシステム経由ですでに接続されているため、アラームセンサーとして追加し直す必要はありません。",
        "sourceManagedDescription": "これらのエンティティは MQTT または RF Bridge のソース由来で、RUBISE Home Alarm が「センサー」「MQTTマネージャー」「RF Bridge」タブですでに管理できます。バインディングの重複を避けるため、既定ではここに表示されません。",
        "otherDescription": "その他のバイナリセンサーも使える場合がありますが、デバイスクラスが、一般的なアラームセンサーの種類ではありません。追加する前に、エンティティの状態を確認してください。",
        "manualDescription": "自動検出されなかった場合に、任意の Home Assistant の binary_sensor をアラーム入力として追加します。エンティティIDは、Home Assistant に表示されているとおりに使ってください。",
        "sections": {
          "connected": "接続済みのアラームセンサー",
          "recommended": "おすすめの Home Assistant センサー",
          "rubiseEntities": "RUBISE Home Alarm のエンティティ",
          "sourceManaged": "ソースが管理するバイナリセンサー",
          "mqttBinary": "MQTTバイナリセンサー",
          "rfBridgeBinary": "RF Bridge バイナリセンサー",
          "other": "その他のバイナリセンサー",
          "manual": "手動のアラームセンサー"
        },
        "empty": {
          "noConnected": "接続済みの Home Assistant アラームセンサーはまだありません。",
          "noRecommended": "おすすめの外部バイナリセンサーが見つかりません。",
          "noOther": "その他のバイナリセンサーが見つかりません。"
        },
        "actions": {
          "addAsAlarmSensor": "アラームセンサーとして追加",
          "manageInSensors": "「センサー」で管理",
          "viewInSensors": "「センサー」で表示",
          "alreadyRepresented": "すでに登録済み",
          "addManualAlarmSensor": "手動のアラームセンサーを追加",
          "manageInMqttManager": "MQTTマネージャーで管理",
          "manageInRfBridge": "RF Bridge で管理"
        },
        "typesHelp": "これらの種類の意味"
      },
      "eventSources": {
        "title": "イベントソース",
        "description": "ボタン、ドアベル、リモコン、1回限りの操作などの Home Assistant のイベントエンティティを接続して、そのイベントをアラームセンサーのアクティビティに変換できるようにします。",
        "help": "イベントソースは、通常の開/閉センサーのようには動作しません。イベントが発生すると発火し、その後、次のイベントを待つ状態に戻ります。",
        "sections": {
          "connected": "接続済みのイベントソース",
          "available": "利用可能なイベントソース",
          "manual": "手動のイベントソース"
        },
        "actions": {
          "addEventSource": "イベントソースを追加",
          "manageNormalization": "正規化を管理",
          "addManualEventSource": "手動のイベントソースを追加"
        },
        "lastLabel": "最終",
        "typesLabel": "種類"
      },
      "notificationDevices": {
        "title": "通知デバイス",
        "description": "Companion アプリ、HTML5 ブラウザープッシュ、通知エンティティ、従来のサービス、イベント出力の通知先を管理します。",
        "help": "Home Assistant から通知先を検出し、RUBISE で確認して有効にします。検出できない連携用に、手動のサービスとイベント出力も引き続き利用できます。",
        "sections": {
          "mobile": "検出された通知先",
          "manual": "手動の通知サービス",
          "customEvents": "カスタムイベントの通知先"
        },
        "actions": {
          "configureInNotifications": "通知で設定",
          "addManualNotifyService": "手動の通知サービスを追加",
          "addCustomEventTarget": "カスタムイベントの通知先を追加",
          "removeFromRubise": "RUBISE から削除",
          "restore": "復元",
          "deletePermanently": "完全に削除",
          "completeSetup": "セットアップを完了",
          "manage": "管理",
          "editEventTarget": "イベントを編集"
        },
        "lifecycle": {
          "removedTitle": "削除済みのデバイス",
          "removedDescription": "除外された通知先は、検出によって再追加されないよう、保存されたままになります。無効になり、すべての RUBISE ルートから切り離されます。",
          "empty": "削除された通知デバイスはありません。",
          "removedAt": "削除日時: {{time}}",
          "stableId": "固定ID: {{id}}",
          "notAvailable": "利用不可",
          "feedback": {
            "removed": "デバイスを RUBISE から削除し、有効な参照 {{count}} 件を切り離しました。復旧用に、安全なルートを保存しました。",
            "restored": "デバイスを無効の状態で復元しました。安全なルート {{restored}} 件を復旧しました。競合 {{conflicts}} 件と手動の依存関係 {{manual}} 件は、引き続き確認が必要です。",
            "purged": "デバイスの設定を完全に削除しました。送信履歴は引き続き利用できます。このデバイスに依存していた停止中のルールは、手動での修復が必要になります。",
            "restoredStillOff": "デバイスは復元されましたが、まだオフのため、何も受信しません。準備ができたらオンにしてください。",
            "turnOn": "オンにする"
          },
          "dialog": {
            "title": "通知デバイスを RUBISE から削除しますか?",
            "detach": "この通知先は無効になり、すべての RUBISE の通知ルートから切り離されます。",
            "discovery": "検出機能は除外を記憶し、この通知先を再追加したり有効にしたりしません。",
            "homeAssistant": "元になっている Home Assistant のエンティティ、デバイス、サービス、HTML5 ブラウザー登録は削除されません。",
            "restore": "後で復元できますが、無効でルートのない状態で戻ります。"
          },
          "purgeDialog": {
            "title": "削除済みのこのデバイスを完全に削除しますか?",
            "warning": "RUBISE のデバイス設定、保存された設定内容、デバイス固有のメッセージテンプレートの上書きが完全に削除されます。元に戻すことはできません。",
            "history": "既存の通知の送信履歴は保持されます。",
            "homeAssistant": "元になっている Home Assistant のエンティティ、デバイス、サービス、HTML5 ブラウザー登録は削除されません。",
            "suppression": "Home Assistant で検出された通知先については、検出によってデバイスが再作成されないよう、RUBISE は非表示の抑制マーカーだけを保持します。"
          },
          "preview": {
            "automatic": "依存関係に影響しないルートの変更",
            "manual": "手動での再承認が必要、または完全に失効した状態",
            "routeCount": "安全なルートのバインド {{count}} 件を、自動的に切り離したり復元したりできます。",
            "sensorAlerts": "使用可能な有効な通知先の状況に応じて、センサーアラートのルール {{count}} 件が停止または再開する場合があります。",
            "conflicts": "所有者が編集または削除されたため、ルート {{count}} 件を自動的に復元できません。",
            "conflicts_one": "所有者が編集または削除されたため、ルート {{count}} 件を自動的に復元できません。"
          },
          "restoreDialog": {
            "title": "この通知デバイスを RUBISE に復元しますか?",
            "manual": "信頼された PINコードなしの権限、クイック警戒の権限、失効したランタイムアクションは、自動的に復元されることはありません。",
            "disabled": "デバイスは無効の状態で戻ります。ルートは復旧される場合がありますが、管理者がデバイスを有効にするまで送信は再開されません。"
          }
        },
        "html5": {
          "status": {
            "available": "利用可能",
            "entityMissing": "エンティティがありません",
            "disabled": "無効",
            "unknown": "状態不明",
            "pendingReload": "再読み込み中",
            "subscriptionExpired": "サブスクリプションの期限切れ",
            "registrationRemoved": "登録を削除済み",
            "replacementAvailable": "置き換え可能",
            "temporarilyUnavailable": "一時的に利用不可"
          },
          "actions": {
            "sendTest": "テストを送信",
            "repair": "修復",
            "recheck": "再確認",
            "addTarget": "通知先を追加",
            "useReplacement": "置き換えを使用",
            "reload": "インテグレーションを再読み込み",
            "registrationReady": "このブラウザーを登録しました"
          },
          "repair": {
            "stepsTitle": "復旧の手順",
            "manualPath": "手動の場所: {{path}}。",
            "chooseReplacement": "置き換え先を選択",
            "title": "ブラウザープッシュの通知先を修復",
            "endpoint": "新しく検出された HTML5 エンドポイント",
            "stepRegister": "通知を許可し、HTML5 ブラウザープッシュをもう一度登録します。",
            "stepOpen": "通知を受け取るブラウザーで Home Assistant を開きます。",
            "stepRecheck": "ここに戻って「再確認」を選択します。新しいエンドポイントが表示されたら、下の保存済みエンドポイントを置き換えます。",
            "preserveReferences": "置き換えで変わるのは Home Assistant のエンドポイントだけです。RUBISE の固定の通知先IDと、既存の参照はすべて保持されます。"
          },
          "candidates": {
            "available": "追加可能",
            "title": "新しいブラウザー登録",
            "description": "これらの HTML5 エンドポイントは Home Assistant で確認できますが、RUBISE には設定されていません。追加する前にブラウザー名を確認してください。RUBISE は名前から所有者を推測することはありません。"
          },
          "lastFailure": "最後の送信失敗: {{time}}",
          "feedback": {
            "rechecked": "稼働状態を再確認しました。",
            "reloaded": "HTML5 Push Notifications を再読み込みし、稼働状態を再確認しました。",
            "reloadUnavailable": "自動再読み込みは利用できませんでした。{{path}} を開いて再読み込みし、もう一度確認してください。",
            "testAccepted": "Home Assistant がテストのリクエストを受け付けました。ブラウザーに表示されたことまでは確認できていません。",
            "testConfirmed": "ブラウザーがテスト通知の受信を確認しました。",
            "testUnconfirmed": "Home Assistant のプッシュプロバイダーはテストを受け付けましたが、RUBISE は 3 秒以内にブラウザーからの確認を受信しませんでした。ブラウザーと OS の通知権限、サイトデータとサービスワーカー、リバースプロキシの HTTPS と WebSocket の処理を確認してください。",
            "registrationReady": "ブラウザー登録を記録しました。HTML5 Push Notifications を再読み込みしてから、新しいエンドポイントを再確認してください。",
            "replaced": "置き換えを保存しました。既存のグループ、ルール、テンプレートは、引き続き同じ RUBISE の通知先を参照します。"
          },
          "reason": {
            "available": "Home Assistant は現在、このブラウザープッシュの通知先を公開しています。",
            "entityMissing": "保存されている Home Assistant の通知エンティティは、現在読み込まれていません。",
            "registrationRemoved": "以前のブラウザー登録は、Home Assistant にもう存在しません。",
            "disabled": "この通知エンティティは、Home Assistant のエンティティレジストリで無効になっています。",
            "unknown": "RUBISE は、この通知先の現在の稼働状態を判定できませんでした。",
            "pendingReload": "RUBISE は Home Assistant に HTML5 Push Notifications の再読み込みを要求し、照合を待っています。",
            "temporarilyUnavailable": "保存された通知先は一時的に利用できません。設定と参照は保持されます。",
            "replacementAvailable": "未設定の新しいブラウザー登録があります。保存済みのエンドポイントを置き換える前に確認してください。",
            "subscriptionExpired": "ブラウザーのサブスクリプションが、送信を期限切れとして拒否しました。ブラウザープッシュを再登録してから、この通知先を新しいエンドポイントに置き換えてください。"
          },
          "manualPath": "設定 > デバイスとサービス > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "個人用",
            "notification_only": "通知のみ",
            "shared_alarm_interface": "アラームパネル"
          },
          "configured": "設定済み",
          "notConfigured": "未設定",
          "summary": "{{profile}} · セキュアアクション: {{status}}",
          "configure": "Credential Manager で設定"
        },
        "setup": {
          "assignedUser": "割り当てる RUBISE ユーザー",
          "usageProfile": "デバイスの使用プロファイル",
          "pinFallback": "RUBISE の PINコードによるフォールバックを許可",
          "testSeverity": "テストの重要度",
          "sendTest": "テストを送信",
          "browserPush": "ブラウザープッシュ",
          "unassigned": "未割り当て",
          "total": "通知先の合計",
          "delivery": "このデバイスで RUBISE のアラートを受信",
          "companionDevices": "Companion アプリのデバイス",
          "testTitle": "通知先をテスト",
          "otherServices": "その他の通知サービス",
          "companionSecurity": "個人用 Companion のセキュリティ",
          "secureApproval": "セキュアなデバイス承認を許可",
          "title": "通知先を設定",
          "noBrowserPush": "ブラウザープッシュの通知先は設定されていません。",
          "deliveryHelp": "有効にすると、RUBISE はこのデバイスにアラームとシステムのメッセージを送信します。オフにすると、セットアップを削除せずにアラートが一時停止されます。",
          "securityHelp": "保護されたアクションの承認はセキュリティ上重要な設定であり、管理者と設定ロックの確認を経て、認証情報マネージャー(Credential Manager)で即座に保存されます。",
          "effectiveMode": "有効なモード",
          "addTarget": "通知先を追加",
          "transport": "トランスポート",
          "useDeviceDefault": "デバイスの既定を使用",
          "readiness": "セットアップの準備状況",
          "overrideApplied": "音量の上書きを適用済み",
          "receipt": "受信確認の状況",
          "testConfirmed": "通知先がテスト通知の受信を確認しました。",
          "testAccepted": "Home Assistant がテストを受け付けました。表示されたかどうかは、通知先で確認してください。",
          "testKind": "テストの種類",
          "testActionable": "アクションボタン",
          "testPlain": "通常の通知",
          "testPlainHelp": "アクションボタンなしで、基本的な送信をテストします。",
          "testActionableHelp": "無害な「RUBISE を開く」ボタンを送信します。警戒、解除、確認、解決などの操作は一切行いません。",
          "testUnconfirmed": "Home Assistant は送信リクエストを完了しましたが、RUBISE はデバイスからの確認を受信しませんでした。Companion アプリの通知登録、権限、プッシュ診断を確認してください。",
          "essentials": "基本",
          "appRegistration": "アプリ登録",
          "appRegistrationHelp": "セットアップ中のスマートフォンに表示されている、保留中の RUBISE App の登録を選択してください。",
          "selectAppRegistration": "アプリ登録を選択",
          "appRegistrationRequired": "この通知先に対応する、保留中の RUBISE App の登録を選択してください。",
          "saveAndVerify": "保存して検証",
          "appTitle": "RUBISE App をセットアップ",
          "savingAndVerifying": "保存して検証しています…",
          "advancedSecurity": "保護されたアクションのポリシー",
          "readinessNotChecked": "保存して検証すると、このデバイスを確認できます。",
          "saveFailed": "Companion アプリのセットアップを保存できませんでした。",
          "verifiedReady": "セットアップを保存しました。このデバイスは使用できます。",
          "advanced": "通知とセキュリティの詳細設定",
          "verifiedAttention": "セットアップを保存しましたが、一部の準備状況の確認で対応が必要です。",
          "userRequired": "個人用または共有のアラームインターフェースプロファイルには、割り当てる RUBISE ユーザーを選択してください。",
          "deliveryReadinessHelp": "検証では、送信と、選択した使用プロファイルの要件を確認します。",
          "readinessHelp": "この個人用デバイスで保護されたアラーム操作を安全に承認するには、すべての確認に合格する必要があります。",
          "savedVerificationFailed": "セットアップを保存しましたが、準備状況を確認できませんでした。接続を確認して、もう一度検証してください。",
          "partialSave": "Companion のセキュリティは保存されましたが、通知設定は保存されませんでした。保存されたセキュリティ状態を更新しました。エラーを確認して、もう一度保存してください。",
          "reviewStep": "確認",
          "previous": "戻る",
          "next": "次へ",
          "identityStep": "識別",
          "alertsStep": "アラートとセキュリティ",
          "progressLabel": "デバイスのセットアップの進捗",
          "staleConflict": "編集中に、このセットアップが別の場所で変更されました。下書きは保持されています。もう一度保存する前に、次の項目を確認してください: {{fields}}"
        },
        "status": {
          "ready": "準備完了",
          "setupRequired": "セットアップが必要",
          "needsAttention": "要確認"
        },
        "summary": {
          "user": "ユーザー: {{user}}",
          "profile": "プロファイル: {{profile}}",
          "delivery": "送信: {{status}}",
          "secureActions": "セキュアアクション: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "アプリ登録",
          "description": "この Home Assistant インスタンスに接続した RUBISE App のインストールを管理します。登録の権限は、通知先への送信とは別です。",
          "status": {
            "pending": "セットアップ待ち",
            "active": "有効",
            "signed_out": "サインアウト済み",
            "disabled": "無効",
            "revoked": "失効"
          },
          "select": "{{name}} を選択",
          "reportedName": "報告されたデバイス名: {{name}}",
          "platformVersion": "{{platform}} · アプリ {{version}}",
          "lastSeen": "最終確認: {{time}}",
          "stableId": "登録ID: {{id}}",
          "assignedUser": "割り当てユーザー: {{user}}",
          "linkedTarget": "通知先: {{target}}",
          "notLinked": "未リンク",
          "revokedAt": "失効日時: {{time}}",
          "manageTarget": "通知先を管理",
          "rename": "名前を変更",
          "enable": "再度有効にする",
          "disable": "無効にする",
          "revoke": "失効させる",
          "selected": "保留中の登録を {{count}} 件選択中",
          "revokeSelected": "選択したものを失効させる",
          "empty": "接続済みの RUBISE App の登録はまだありません。",
          "revokedTitle": "詳細設定 · 登録履歴",
          "revokedDescription": "失効した記録はメインのデバイスリストには表示されず、設定した保持期間が過ぎると自動的に削除されます。",
          "noRevoked": "失効した登録はありません。",
          "feedback": {
            "set_alias": "登録名を保存しました。",
            "disable": "{{count}} 件の登録を無効にしました。",
            "enable": "{{count}} 件の登録を再度有効にしました。",
            "revoke": "{{count}} 件の登録を失効させ、RUBISE とのリンクを解除しました。",
            "reject_takeover": "アカウント変更の要求を却下しました。",
            "approve_takeover": "アカウントの変更を承認しました。デバイスで再度セットアップを完了する必要があります。",
            "deny_role_request": "役割の要求を拒否しました。承認済みの既存の役割は変更されません。",
            "approve_targetless_panel": "アラームパネルを承認しました。通知の送信は未リンクのままです。",
            "disable_one": "{{count}} 件の登録を無効にしました。",
            "enable_one": "{{count}} 件の登録を再度有効にしました。",
            "revoke_one": "{{count}} 件の登録を失効させ、RUBISE とのリンクを解除しました。",
            "sos_button_on": "このスマートフォンの SOS ボタンをオンにしました。",
            "sos_button_off": "このスマートフォンの SOS ボタンをオフにしました。"
          },
          "manageFailed": "アプリ登録の変更を保存できませんでした。",
          "noTarget": "RUBISE はこのアプリ登録用のセットアップ先をまだ作成できませんでした。アプリを接続したままにして、もう一度「セットアップを完了」を試してください。",
          "renameTitle": "アプリ登録の名前を変更",
          "selectTargetTitle": "通知先を選択",
          "revokeTitle": "アプリ登録 {{count}} 件を失効させますか?",
          "alias": "管理者のエイリアス",
          "aliasHelp": "この名前は RUBISE にのみ保存され、アプリが再接続しても上書きされません。空欄にすると、報告されたデバイス名が使われます。",
          "selectTargetHelp": "{{name}} の Home Assistant 通知先を選択してください。",
          "notificationTarget": "通知先",
          "revokeWarning": "失効は取り消せません。選択した登録の RUBISE へのアクセス、登録済みキー、割り当て、保留中のセキュア承認が削除されます。",
          "haRegistrationRemains": "RUBISE は、このスマートフォンのデバイスとそのセンサーも Home Assistant から削除します。Home Assistant Companion のデバイスには影響しません。",
          "confirmRevoke": "登録を失効させる",
          "ready": "準備完了",
          "setupRequired": "セットアップが必要",
          "offline": "オフライン",
          "needsAttention": "要確認",
          "advancedDiagnostics": "詳細診断",
          "saveRetention": "保持設定を保存",
          "haCleanup": "Home Assistant のアプリデバイスを整理",
          "haCleanupHelp": "古い RUBISE アプリのログインや置き換えられたログインが Home Assistant に残したデバイスとセンサーを削除します。Home Assistant Companion のデバイスには一切影響しません。",
          "haCleanupConfirm": "古い RUBISE アプリのデバイス {count} 件を Home Assistant から削除しますか?{names}",
          "haCleanupNone": "Home Assistant に古い RUBISE アプリのデバイスはありません。",
          "haCleanupDone": "古い RUBISE アプリのデバイス {count} 件を Home Assistant から削除しました。",
          "signedOut": "サインアウト済み",
          "revocationReason": "理由: {{reason}}",
          "rejectTakeover": "要求を却下",
          "historyPage": "{{page}} / {{pages}} ページ",
          "notificationReady": "RUBISE のアラートは有効です",
          "registrationHistory": "登録履歴",
          "notificationPaused": "RUBISE のアラートは一時停止中です",
          "approveTakeover": "アカウントの変更を承認",
          "rejectTakeoverTitle": "このアカウントの変更を却下しますか?",
          "lastTrustedActivity": "最後に信頼された操作: {{time}}",
          "approveTakeoverTitle": "このアカウントの変更を承認しますか?",
          "revokedRetention": "失効した記録の保持期間(日)",
          "inactiveExpiry": "非アクティブな登録の有効期限(日)",
          "rejectTakeoverWarning": "要求したアカウントには権限が付与されません。現在の登録と割り当ては変更されません。",
          "retentionConfirm": "{{count}} 件の登録が、すでに {{days}} 日間の非アクティブ期間を超えており、直ちに失効します。この短い有効期限を適用しますか?",
          "retentionHelp": "保留中、有効、サインアウト済みのデバイスは、1〜365日間非アクティブだと失効します。無効なデバイスは対象外です。失効した記録の詳細は 7〜365日間保持されます。",
          "approveTakeoverWarning": "以前の割り当てと、すべての運用用デバイスキーが削除されます。新しい Home Assistant アカウントは、RUBISE の権限を受け取る前にセットアップを完了する必要があります。",
          "orphanedTransport": "置き換えられた Home Assistant モバイルアプリのトランスポートを自動的に削除できませんでした。このトランスポートには RUBISE の権限はありません。メンテナンス時に、古い Home Assistant のデバイスエントリーを削除してください。",
          "takeoverPending": "別の Home Assistant ユーザーからの再接続が、{{time}} にこのデバイスで確認されました。権限は移譲されていません。アカウントを確認し、この変更に心当たりがない場合は、この登録を失効させてください。",
          "denyRoleRequest": "役割の要求を拒否",
          "effectiveRole": "承認済みの役割: {{role}}",
          "approveWithoutNotifications": "通知なしで承認",
          "roleRequestPending": "要求された役割: {{role}}。この要求がデバイスのセットアップで解決されるまで、アラームの操作は一時停止されます。",
          "denyRoleConfirm": "{{role}} の要求を拒否しますか?現在承認済みの役割とデバイス登録は保持されます。",
          "disabled": "無効",
          "manageRegistration": "登録を管理",
          "sosButton": {
            "title": "SOS ボタン",
            "confirm": "このスマートフォンに SOS ボタンが表示されます。長押しすると緊急事態を発報します。PINコードは不要です。",
            "limit": "このリリースでは個人用スマートフォンのみ対象です。",
            "hiddenUntilOn": "SOS をオンにするまで、ボタンは非表示のままです。"
          },
          "notifyNameConflict": "この RUBISE の登録と、同じスマートフォン上の別のアプリ(通常は Home Assistant Companion)が、Home Assistant の通知名 {{service}} を共有しています。これを使うオートメーションが、別のアプリに届いてしまう可能性があります。RUBISE アプリをもうインストールしていない場合は、この登録を失効させてください。そうでない場合は、RUBISE アプリを開いて、独自の名前で登録されるようにしてください。",
          "replacedTargetOff": "このスマートフォンが通知を引き継いだ {{name}} は、現在もアラートを受信していません。",
          "bringBackReplaced": "{{name}} を元に戻す"
        },
        "readinessChecks": {
          "target_active": {
            "label": "デバイスが有効",
            "help": "RUBISE から削除されている場合は、このデバイスを復元してください。"
          },
          "target_available": {
            "label": "Home Assistant からアプリに到達できる",
            "help": "アプリを開き、Home Assistant の通知登録と権限を確認してください。"
          },
          "user_assigned": {
            "label": "RUBISE ユーザーが割り当てられている",
            "help": "このデバイスを所有または使用する人を選択してください。"
          },
          "personal_profile": {
            "label": "個人用プロファイルが選択されている",
            "help": "セキュアなデバイス承認には、個人用プロファイルが必要です。"
          },
          "target_enabled": {
            "label": "RUBISE のアラートが有効",
            "help": "このデバイスで「RUBISE のアラートを受信」をオンにして、もう一度保存してください。"
          },
          "secure_action_enabled": {
            "label": "セキュアなデバイス承認が有効",
            "help": "保護されたアラーム操作のために、セキュアなデバイス承認を有効にしてください。"
          },
          "capability_supported": {
            "label": "認証済みアクションに対応している",
            "help": "Home Assistant が認証済みアクションへの対応を報告するように、RUBISE アプリを更新するか再登録してください。"
          },
          "restore_reconciled": {
            "label": "復元されたセキュリティ状態が照合済み",
            "help": "バックアップの復元後は、デバイスの割り当てを確認して保存してください。"
          },
          "user_access": {
            "label": "割り当てられたユーザーに現在アクセス権がある",
            "help": "ユーザーのアクセススケジュールと権限を確認してください。"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "ドア / ゲート",
          "description": "ドア、ゲートなどの接点センサーが開いているか閉じているかを報告します。通常は、開いた状態になるとアラームが作動します。"
        },
        "window": {
          "label": "窓",
          "description": "窓の接点センサーが開いているか閉じているかを報告します。通常は、開いた状態になるとアラームが作動します。"
        },
        "opening": {
          "label": "開口部",
          "description": "ドア、窓、ハッチなどの開口部が開いているか閉じているかを報告します。"
        },
        "motion": {
          "label": "モーション",
          "description": "動きを報告します。通常は、モーションがアクティブになるとアラームが作動します。"
        },
        "occupancy": {
          "label": "在室",
          "description": "人の存在や在室を報告します。通常は、存在がアクティブになるとアラームが作動します。"
        },
        "vibration": {
          "label": "振動",
          "description": "保護対象の物の揺れ、改ざん、衝撃、動きを報告します。"
        },
        "smoke": {
          "label": "煙",
          "description": "煙の検知を報告します。通常は、安全に関するアラートや緊急通知に使われます。"
        },
        "moisture": {
          "label": "水分 / 水漏れ",
          "description": "水や水分の検知を報告します。通常は、安全に関するアラートやオートメーションの反応に使われます。"
        },
        "gas": {
          "label": "ガス",
          "description": "危険なガスの検知を報告します。通常は、安全に関するアラートや緊急通知に使われます。"
        },
        "carbonMonoxide": {
          "label": "一酸化炭素",
          "description": "一酸化炭素の検知を報告します。通常は、安全に関するアラートや緊急通知に使われます。"
        },
        "tamper": {
          "label": "改ざん",
          "description": "センサーやデバイスが開けられた、動かされた、または改ざんされた可能性を報告します。"
        },
        "battery": {
          "label": "バッテリー",
          "description": "バッテリー残量が少ない状態を報告します。通常はメンテナンスの通知に便利で、侵入アラームのトリガーには向きません。"
        },
        "unknown": {
          "label": "不明",
          "description": "このエンティティは、認識できるデバイスクラスを公開していません。手動で追加することはできますが、どの状態をアクティブとみなすか確認してください。"
        }
      },
      "actionDomains": {
        "light": {
          "label": "照明",
          "description": "オン/オフでき、明るさ、色、エフェクトに対応する場合があります。"
        },
        "switch": {
          "label": "スイッチ",
          "description": "サイレンのリレー、プラグ、電源スイッチなどの、単純なオン/オフのデバイスです。"
        },
        "button": {
          "label": "ボタン",
          "description": "再起動、パルス、テスト、トリガーなどの瞬間的な操作です。ボタンはオンやオフのままにはなりません。"
        },
        "script": {
          "label": "スクリプト",
          "description": "Home Assistant のスクリプトを実行します。複雑なアラームの反応に便利です。"
        },
        "scene": {
          "label": "シーン",
          "description": "保存済みの Home Assistant のシーンを有効にします。"
        },
        "siren": {
          "label": "サイレン",
          "description": "サイレンのエンティティがあれば制御します。アラームが作動したときの反応に便利です。"
        },
        "select": {
          "label": "選択",
          "description": "選択肢から選べる、上級者向けの操作可能なエンティティです。デバイスの動作を理解している場合にのみ使用してください。"
        },
        "number": {
          "label": "数値",
          "description": "数値を扱う、上級者向けの操作可能なエンティティです。デバイスの動作を理解している場合にのみ使用してください。"
        }
      },
      "badges": {
        "connected": "接続済み",
        "available": "利用可能",
        "unavailable": "利用不可",
        "unknown": "不明",
        "rubiseEntity": "RUBISE エンティティ",
        "sourceManaged": "ソース管理",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "統合 RF Bridge",
        "externalRfBridge": "外部 RF Bridge",
        "autoDiscovered": "自動"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge バイナリセンサー"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "統合 RF Bridge が公開するバイナリセンサーです。RF Bridge のバイナリセンサーの公開が有効な場合にのみ表示されます。"
      },
      "sourceManaged": {
        "title": "ソース管理のバイナリセンサー",
        "description": "これらのエンティティは、MQTT や RF Bridge などの RUBISE Home Alarm のソースが生成または管理しています。バインドの重複を避けるため、ここでは既定で非表示になっています。",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "外部 RF Bridge",
          "haEntity": "HA エンティティ",
          "rubiseInternal": "RUBISE",
          "unknown": "不明"
        },
        "actions": {
          "manageMqtt": "MQTT マネージャーで管理",
          "manageRfBridge": "RF Bridge で管理",
          "manageSensors": "センサーで管理",
          "internalSource": "内部ソース",
          "unknownSource": "不明なソース"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "削除済みのこのエンティティを RUBISE から完全に削除しますか?",
        "homeAssistantUnchanged": "元になっている Home Assistant のエンティティやデバイスは削除されません。",
        "purgedFeedback": "削除済みのエンティティを RUBISE のストレージから完全に削除しました。Home Assistant にまだ存在する場合は、再び検出されることがあります。",
        "excludeWarning": "このエンティティを RUBISE から削除しますか?有効な RUBISE のリンクは切り離され、復元できるよう「削除済みのデバイス」に残ります。",
        "purgeWarning": "保存された除外が削除され、元に戻せません。エンティティが Home Assistant にまだ存在する場合、検出によって新しい候補として再び提案されることがあります。",
        "excludedFeedback": "エンティティを RUBISE から削除しました。有効なリンク {{count}} 件を切り離しました。",
        "restoredFeedback": "エンティティを検出対象に復元しました。アラームのルートを作動させる前に、確認して再度有効にしてください。"
      },
      "lifecycle": {
        "sosUse": "このセンサーを使用するSOSトリガーソース: {{count}}。センサーが削除されている間はSOSを開始できません。完全削除すると、これらも削除されます。",
        "recoveryUnavailable": "この項目の保存済み設定が見つからないため、復元できません。「{{purge}}」を選び、「{{suppressed}}」で「{{forget}}」を選んでから、もう一度追加してください。",
        "views": {
          "active": "アクティブ",
          "suppressed": "抑制",
          "needs_attention": "要確認",
          "excluded": "除外"
        },
        "types": {
          "action_target": "アラームアクション",
          "notification_target": "通知先",
          "alarm_sensor": "アラームセンサー",
          "event_source": "イベントソース",
          "credential_reader": "認証情報リーダー"
        },
        "actions": {
          "enable": "有効にする",
          "disable": "無効にする",
          "restore": "復元",
          "purge": "完全削除",
          "forget": "破棄",
          "exclude": "除外"
        },
        "selectResource": "{{name}}を選択",
        "selected": "{{count}}件を選択",
        "viewsLabel": "ライフサイクルのビュー",
        "title": "ライフサイクルセンター",
        "previewTitle": "ライフサイクルの変更を確認",
        "empty": "このライフサイクルのビューに一致するリソースはありません。",
        "confirm": {
          "enable": "ランタイムでの使用が再開されます。変更のない依存関係は、必要なすべてのリソースがアクティブで有効な場合にのみ再開されます。",
          "disable": "ランタイムでの使用は一時停止されますが、保存された依存関係は維持されます。",
          "forget": "抑制のトゥームストーンが完全に削除されます。検出で、このリソースが再び提案される場合があります。",
          "restore": "リソースは無効の状態で復元されます。これに依存するルールは、「有効にする」を押すまで一時停止のままです。変更のない安全な関係は今すぐ復元されますが、セキュリティ上の権限には、引き続き手動での承認が必要です。",
          "purge": "設定と復旧用のデータが、完全に削除されます。最小限のトゥームストーンが残るため、検出でリソースが再作成されることはありません。",
          "exclude": "リソースは無効になり、ライブでの使用から切り離され、検出から抑制されます。安全な関係は、競合チェック付きの復元のために保持されます。"
        },
        "previewDescription": "{{count}}件のリソースに対する{{action}}を確認してください。バッチ全体が成功するか、何も保存されないかのどちらかです。",
        "description": "RUBISE の一般的なリソースを、1か所で管理します。ESPHomeマネージャーと RF Bridge のリソースは、それぞれのパネルに残ります。",
        "providers": {
          "manual": "手動",
          "home_assistant": "Home Assistant",
          "companion_app": "コンパニオンアプリ",
          "mobile_app": "モバイルアプリ",
          "ha_entity": "Home Assistant エンティティ",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant のタグ",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "カメラ"
        },
        "availability": {
          "unknown": "状態不明",
          "runtime": "ランタイム",
          "available": "利用可能",
          "unavailable": "利用不可"
        }
      },
      "dialogs": {
        "activeStates": "アクティブな状態(カンマ区切り)",
        "activeStatesHelp": "既定: on",
        "addAlarmInput": "アラーム入力を追加",
        "addCustomEvent": "カスタムイベントを追加",
        "addCustomTarget": "カスタム通知先を追加",
        "addEvent": "イベントを追加",
        "addSensorSource": "センサーソースとして追加",
        "addTarget": "通知先を追加",
        "bind": "バインド",
        "bindHeading": "バインド — {{name}}",
        "createNewSensor": "新しいセンサーを作成",
        "customEventIntro": "カスタムイベントは、レシピのアクションビルダーに表示され、Home Assistant のイベントバス経由で発火します。デバイスを直接制御せず、独自のオートメーションを起動したい場合に使用します。",
        "customEventNameHelp": "レシピのアクション選択に表示される、わかりやすいラベル",
        "customEventTypeHelp": "発火する Home Assistant のイベントタイプ文字列",
        "customEventTypes": "カスタムタイプ(カンマ区切り、任意)",
        "customTargetEntityHelp": "デバイスの完全な Home Assistant エンティティID",
        "customTargetNameHelp": "未指定の場合、エンティティの表示名またはエンティティIDになります",
        "displayNameHelp": "既定ではサービス名を読みやすくしたものになります",
        "displayNameOptional": "表示名(任意)",
        "displayNamePickerHelp": "通知先の選択画面に表示されます",
        "enableTargetNow": "今すぐ通知先として有効にする",
        "entityFound": "見つかりました: {{name}} — 状態: {{state}}",
        "entityFoundName": "見つかりました: {{name}}",
        "entityId": "エンティティID",
        "entityIdHelp": "アラーム入力のトリガーとして使う、Home Assistant の完全なエンティティID",
        "entityLabel": "エンティティ",
        "entityNotFound": "Home Assistant で見つかりません — このまま保存されます。",
        "eventType": "イベントの種類",
        "eventTypeHelp": "この通知先が通知を受信したときに発行する、Home Assistant のイベントの種類",
        "eventTypesFilter": "イベントタイプのフィルター(任意。何も選択しない場合は、すべてのイベントが作動します)",
        "label": "ラベル",
        "linkExistingSensor": "既存のセンサーにリンク",
        "missingEventType": "イベントタイプがありません",
        "notifyEntityHelp": "Home Assistant の notify エンティティを選択または入力してください。ブラウザープッシュの通知先は、利用可能な場合は HTML5 のコールバックを使います。",
        "notifyService": "notifyサービス",
        "notifyServiceHelp": "Home Assistant の notify サービス名を使ってください。notify. のプレフィックスは省略できます。",
        "outputModes": {
          "notificationMirror": "一致するすべての通知をミラーリング",
          "routedTarget": "ルーティングされた通知先"
        },
        "payloadPresets": {
          "compact": "コンパクト",
          "custom_fields": "カスタムフィールド",
          "custom_payload": "カスタムペイロード",
          "full_safe": "フルセーフ",
          "standard": "標準"
        },
        "payloadProfiles": {
          "basicMessage": "基本メッセージ",
          "customData": "カスタムデータ",
          "mobileApp": "Mobile App互換",
          "titleMessage": "タイトル + メッセージ"
        },
        "selectSensor": "センサーを選択",
        "sensorIdExtHelp": "エンティティにバインドされるセンサーのIDは、末尾を _ext にする必要があります",
        "sensorIdPatternHelp": "[a-z0-9_]+ に一致する必要があります。末尾を _ext にすることを推奨します",
        "staticEventData": "静的なイベントデータ(JSON)",
        "staticEventDataHelp": "発行される Home Assistant のイベントにマージされる任意のオブジェクトです。例: {\"route\":\"security\"}",
        "targetExists": "この通知先はすでに存在します。保存すると、名前と有効状態が更新されます。",
        "targetSensor": "対象センサー"
      },
      "errors": {
        "eventTypeFormat": "イベントタイプに使えるのは英数字とアンダースコアだけです",
        "alreadyRegistered": "この送信先はすでに登録されています",
        "bindingFailed": "センサーのバインドに失敗しました",
        "entityIdRequired": "エンティティIDが必要です",
        "eventTypeRequired": "イベントタイプが必要です",
        "lifecycleFailed": "通知デバイスのライフサイクルの変更に失敗しました",
        "notifyEntityRequired": "通知エンティティが必要です",
        "notifyServiceRequired": "通知サービスが必要です",
        "selectExistingSensor": "既存のセンサーを選択してください",
        "sensorIdExists": "このセンサーIDはすでに存在します",
        "sensorIdFormat": "センサーIDは [a-z0-9_]+ に一致する必要があります",
        "sensorIdRequired": "センサーIDが必要です",
        "sensorNameRequired": "センサー名が必要です",
        "sensorNotFound": "センサーが見つかりません"
      }
    },
    "recipes": {
      "title": "レシピ",
      "alarmReactions": "アラームリアクション",
      "inputAdapters": "入力アダプター",
      "vacationSchedules": "休暇スケジュール",
      "addAlarmAction": "アラームアクションを追加",
      "editAlarmAction": "アラームアクションを編集",
      "addSchedule": "スケジュールを追加",
      "editSchedule": "スケジュールを編集",
      "noAlarmActions": "設定されたアラームアクションはありません。",
      "noSchedules": "設定されたスケジュールはありません。",
      "noActions": "アクションなし",
      "test": "テスト",
      "testing": "テスト中…",
      "fired": "発動しました",
      "vacation": {
        "title": "休暇スケジュール",
        "haTime": "HA の時刻",
        "schedulerStatus": "スケジューラー",
        "schedulerActive": "有効",
        "schedulerDisabled": "無効",
        "registeredSchedules": "件の登録済みスケジュール",
        "invalidSchedulesWarning": "無効なスケジュール {{count}} 件は登録されていません。",
        "addSchedule": "休暇スケジュールを追加",
        "editSchedule": "スケジュールを編集",
        "empty": {
          "title": "休暇スケジュールはまだありません。",
          "description": "簡単なスケジュールを作成すると、外出中に照明やスイッチをオンにできます。"
        },
        "name": "スケジュール名",
        "enabled": "有効",
        "manualOn": "手動でオン",
        "manualOnHelp": "このスケジュールの手動の休暇モードです。スケジュールされた実行は無効になりません。",
        "days": "曜日",
        "everyDay": "毎日",
        "startTime": "開始時刻",
        "endTime": "終了時刻",
        "startAction": "開始アクション",
        "endActionHelp": "終了アクションは、スケジュールに明示的な終了アクションがある場合にのみ実行されます。",
        "test": "テスト",
        "nextRun": "次回",
        "nextRunNone": "次回の実行なし",
        "lastRun": "前回",
        "neverRun": "未実行",
        "lastResult": "前回の結果",
        "errors": {
          "scheduleFailed": "スケジュールが失敗しました。"
        },
        "validation": {
          "nameRequired": "スケジュール名が必要です",
          "daysRequired": "曜日を一つ以上選択してください",
          "invalidTime": "有効な時刻を入力してください",
          "actionRequired": "アクションの対象とサービスを選択してください"
        },
        "requireVacationMode": "休暇モードを必須にする",
        "requireVacationModeHelp": "有効にすると、このスケジュールは、アラームが休暇警戒されている間だけ実行されます。",
        "status": {
          "disabled": "無効",
          "invalid": "無効",
          "no_action": "アクションなし",
          "scheduled": "スケジュール済み",
          "completed": "完了"
        },
        "scope": "対象",
        "manualSimulation": {
          "label": "手動の休暇シミュレーション",
          "description": "在宅を装うシミュレーションやテストのために、このスケジュールをすぐにオンにします。スケジュールされた開始時刻と終了時刻は、通常どおり動作します。",
          "badge": "手動シミュレーション",
          "help": "この休暇スケジュールを、現在有効であるかのように実行します。在宅を装うシミュレーションやテストに便利です。スケジュールされた開始時刻と終了時刻は、通常どおり動作します。",
          "on": "手動シミュレーションがオン",
          "off": "手動シミュレーションがオフ"
        },
        "onlyVacationMode": {
          "label": "休暇モードのときのみ実行",
          "description": "有効にすると、このスケジュールは、アラームが休暇警戒されている間だけ実行されます。休暇モードでないときにも同じ在宅を装う動作を実行したい場合は、オフにしてください。",
          "badge": "休暇モードのみ"
        },
        "startActions": "開始アクション",
        "endActions": "終了アクション",
        "actionsHelp": "開始アクションは開始時刻に実行されます。終了アクションは、終了時刻が設定されている場合にのみ実行されます。",
        "endActionsHelp": "終了アクションは終了時刻に実行されます。空欄にすると、可能な場合に RUBISE が安全な逆のアクションを導き出します。",
        "enabledHelp": "この休暇スケジュールを、予定の時刻に実行できるようにします。",
        "enabledBadge": "有効",
        "disabledBadge": "無効",
        "controls": "操作",
        "scheduleControls": "スケジュールの操作",
        "scopeAndControl": "対象と操作",
        "browserTime": "ブラウザーの時刻",
        "timezoneMismatch": "タイムゾーンが異なります。スケジュールの時刻は、Home Assistant の時刻として解釈されます。"
      },
      "manualOn": "手動でオン",
      "fields": {
        "label": "ラベル",
        "triggerWhenAlarmStateIs": "アラームの状態が次のときに作動:",
        "offTime": "オフの時刻",
        "activeDays": "有効な曜日",
        "onlyVacationMode": "休暇モードのときのみ有効",
        "manualOverrideActive": "手動の上書きが有効",
        "manualOverrideHelp": "アラームの状態に関係なく、オンのアクションをすぐに発火させます。テストに便利です。",
        "onTimeActions": "オン時刻のアクション(オフ時刻には、turn_on が turn_off に自動で反転されます):",
        "triggerWhenSensorAlertFires": "センサーアラートが発動したとき:"
      },
      "description": "レシピは、アラームの状態が変わったときやスケジュールの時刻になったときに、簡単なアクションを実行します。照明、スイッチ、シーン、スクリプトを制御したり、互換用のイベントを出力したりできます。レシピは Home Assistant のオートメーションの代わりではなく、アラームに特化した一般的なショートカットを提供します。",
      "tabs": {
        "alarmReactions": "アラームリアクション",
        "actionSchedules": "アクションスケジュール",
        "vacationSchedules": "休暇スケジュール",
        "alarmScheduler": "アラームスケジューラー",
        "smartArmTriggers": "スマートアームトリガー",
        "tags": "タグ"
      },
      "help": {
        "alarmReactions": "アラームが作動、外出警戒、解除などの選択した状態になったとき、またはリンクされたセンサーアラートのルールが発動したときに、アクションを実行します。",
        "actionSchedules": "決まった時刻にアクションを実行します。必要に応じて、スケジュールを一つのアラームモードに限定できます。",
        "vacationSchedules": "外出中、または休暇モードが有効な間、在宅を装うアクションを実行します。",
        "alarmScheduler": "決まった時刻にアラームを自動で警戒します。スケジュールによる解除は任意で、慎重に使用してください。",
        "smartArmTriggers": "選択したセンサーが、通常のアラームの処理を通じて警戒を要求できるようにします。スマートアームは警戒のみ可能で、アラームを解除することはありません。"
      },
      "actions": {
        "title": "アクション",
        "add": "アクションを追加",
        "addReaction": "リアクションを追加",
        "deviceAction": "デバイスアクション",
        "deviceActionHelp": "照明、スイッチ、シーン、スクリプト、ヘルパーなど、RUBISE が直接扱える既知の Home Assistant エンティティを制御します。",
        "customEvent": "カスタムイベント",
        "customEventHelp": "カスタムイベントは、RUBISE が直接制御しないオートメーションやインテグレーションとの互換性のために、Home Assistant のイベントを発火します。",
        "editorHelp": "登録済みの通知先がある場合は、それを選択してください。リストにない場合にのみ、手動のエンティティIDを使用します。",
        "eventType": "イベントタイプ",
        "eventData": "イベントデータ(JSON)",
        "eventDataHelp": "有効な JSON を使用してください。データが不要な場合は {} を使用します。",
        "customEvents": "カスタムイベント",
        "noTargets": "登録済みの通知先はまだありません。デバイスを開いて通知先を登録するか、エンティティIDを手動で入力してください。",
        "entityId": "エンティティID",
        "state": "状態",
        "entityNotFound": "Home Assistant にエンティティが見つかりません",
        "selectAction": "アクションを選択…",
        "service": "サービス(例: turn_on)",
        "types": {
          "device": "デバイスアクション",
          "homeAssistantService": "Home Assistant のサービス",
          "sceneScript": "シーンまたはスクリプト",
          "customEvent": "カスタムイベント"
        },
        "helpers": {
          "device": "照明、スイッチ、シーン、スクリプト、ヘルパーなど、RUBISE が直接扱える既知の Home Assistant エンティティを制御します。",
          "homeAssistantService": "light.turn_on、switch.turn_off、script.turn_on などの Home Assistant のサービスを呼び出します。",
          "sceneScript": "シーンを有効にするか、スクリプトを実行します。",
          "customEvent": "他のオートメーションやインテグレーションとの互換性のために、Home Assistant のイベントを発火します。",
          "eventData": "イベントデータは有効な JSON にしてください。データが不要な場合は {} を使用します。",
          "serviceData": "JSON 形式の、任意の Home Assistant サービスデータです。データが不要な場合は {} を使用します。"
        },
        "editor": {
          "type": "アクションの種類",
          "chooseRegisteredTarget": "登録済みの通知先を選択",
          "manualEntityHelp": "対象がリストにない場合にのみ使用してください。",
          "noTargets": "登録済みの通知先が見つかりません。Home Assistant のエンティティIDを手動で入力してください。",
          "serviceName": "サービス名",
          "serviceData": "サービスデータ(JSON)",
          "addSuccessAction": "成功時のアクションを追加",
          "addReactionAction": "リアクションのアクションを追加",
          "addScheduledAction": "スケジュールされたアクションを追加",
          "addStartAction": "開始アクションを追加",
          "addEndAction": "終了アクションを追加",
          "target": "対象",
          "manualEntityId": "手動のエンティティID",
          "remove": "アクションを削除"
        },
        "validation": {
          "invalidJson": "イベントデータは有効な JSON にしてください。データが不要な場合は {} を使用します。"
        },
        "compatibilityAcknowledge": "この互換用アクションが、選択した Home Assistant のエンティティを操作する可能性があることを理解しました。",
        "compatibilityWarning": "高度な手動サービス呼び出しは、登録済みのアクションエディターを経由しません。RUBISE は実行時に、そのドメイン、サービス、エンティティ、データを引き続き検証します。",
        "devicesGroup": "デバイス",
        "eventOptionPrefix": "[イベント] {{name}}"
      },
      "dialogs": {
        "addReaction": "アラームリアクションを追加",
        "editReaction": "アラームリアクションを編集",
        "reactionSubtitle": "選択したアラームの状態になったとき、またはリンクされたセンサーアラートが発動したときに、Home Assistant のアクションを送信します。",
        "triggerHelp": "このリアクションを実行するアラームの状態を選択します。例: 作動を選ぶと、アラームが作動したときに照明がオンになります。",
        "actionScheduleSubtitle": "決まった時刻にアクションを実行します。必要に応じて、スケジュールを一つのアラームモードに限定できます。",
        "vacationSubtitle": "外出中、または休暇モードが有効な間、在宅を装うアクションを実行します。",
        "alarmScheduleSubtitle": "既存のアラームの処理を通じて、アラームの警戒、または任意で解除を要求します。",
        "overnightHelp": "日付をまたぐ時間帯も使用できます。例えば 22:00〜06:00 は、選択した日に始まり、翌朝まで続きます。",
        "sensorAlertTriggerHelp": "発動したときにこのリアクションを実行するセンサーアラートのルールを選択します。スマートフォンがアラートを受信しなくても実行されます。アラームの状態、センサーアラートのルール、またはその両方を使用できます。",
        "noSensorAlertRules": "センサーアラートのルールはまだありません。センサーアラートのタブで追加してください。"
      },
      "validation": {
        "nameRequired": "名前が必要です",
        "daysRequired": "曜日を一つ以上選択してください",
        "invalidTime": "有効な時刻を入力してください",
        "invalidJson": "イベントデータは有効な JSON にしてください。データが不要な場合は {} を使用します。",
        "triggerRequired": "アラームの状態またはセンサーアラートのルールを一つ以上選択してください"
      },
      "modeFilters": {
        "always": "常時",
        "disarmed": "解除時のみ",
        "armedHome": "在宅警戒時のみ",
        "armedAway": "外出警戒時のみ",
        "armedNight": "夜間警戒時のみ",
        "armedVacation": "休暇警戒時のみ",
        "armedCustomBypass": "カスタムバイパス警戒時のみ"
      },
      "actionSchedules": {
        "add": "アクションスケジュールを追加",
        "edit": "アクションスケジュールを編集",
        "modeFilter": "アラームモードの制限",
        "empty": {
          "title": "アクションスケジュールはまだありません。",
          "description": "スケジュールを追加すると、決まった時刻に簡単な Home Assistant のアクションを実行できます。"
        },
        "startActions": "開始アクション",
        "endActions": "終了アクション",
        "regenerateEndActions": "終了アクションを再生成",
        "regenerateConfirm": "現在の終了アクションを、開始アクションから導き出した安全な逆のアクションに置き換えますか?",
        "endActionsHelp": "終了アクションは、終了時刻に表示された順序で実行されます。開始フェーズとは別に保存されます。"
      },
      "scheduler": {
        "add": "アラームスケジュールを追加",
        "edit": "アラームスケジュールを編集",
        "alarmAction": "アラームアクション",
        "time": "時刻",
        "timezone": "タイムゾーン",
        "allowDisarm": "このスケジュールによるアラームの解除を許可",
        "allowDisarmHelp": "スケジュールによる解除は、セキュリティを低下させる可能性があります。信頼できる定型の操作に限って有効にしてください。",
        "disarmWarning": "スケジュールによる解除は、セキュリティを低下させる可能性があります。信頼できる定型の操作にのみ使用してください。",
        "disarmBadge": "スケジュールによる解除",
        "successActions": "成功後のアクション",
        "successActionsHelp": "スケジュールされたアラームアクションが成功した後にのみ実行する、任意のアクションです。",
        "empty": {
          "title": "アラームスケジュールはまだありません。",
          "description": "スケジュールを追加すると、アラームを自動で警戒できます。"
        },
        "actions": {
          "armHome": "在宅警戒",
          "armAway": "外出警戒",
          "armNight": "夜間警戒",
          "armVacation": "休暇警戒",
          "armCustomBypass": "カスタムバイパス警戒",
          "disarm": "解除"
        },
        "pinPolicies": {
          "backend": "アラームの設定を使用",
          "always": "常に PINコード を要求",
          "never": "PINコードなし(バックエンドが許可する場合のみ)"
        },
        "validation": {
          "disarmRequiresConfirmation": "解除スケジュールを保存する前に、スケジュールによる解除の確認を有効にしてください。"
        },
        "approved": "承認済み",
        "approvalRequired": "承認が必要",
        "reviewApprove": "確認して承認",
        "approvalConfirm": "このスケジュールをそのまま承認しますか?あとからアクション、タイミング、繰り返し、成功時のアクションを変更すると、承認は取り消されます。時刻は Home Assistant に自動的に従います。",
        "scopedApprovalHelp": "変更を保存すると、以前の承認は取り消されます。有効にするには、管理者がこのアクション、タイミング、繰り返し、成功時のアクションの定義を、そのまま確認して承認する必要があります。スケジュールの時刻は Home Assistant に自動的に従います。"
      },
      "reactions": {
        "add": "リアクションを追加",
        "edit": "リアクションを編集",
        "sensorAlertBadge": "センサーアラート: {{name}}",
        "ruleRemoved": "ルールが削除されました"
      },
      "schedules": {
        "addActionSchedule": "アクションスケジュールを追加",
        "addVacationSchedule": "休暇スケジュールを追加"
      },
      "smartArm": {
        "add": "スマートアームトリガーを追加",
        "enableFeature": "スマートアームトリガーを有効にする",
        "globalStatus": "スマートアーム",
        "enabled": "有効",
        "disabled": "無効",
        "invalid": "無効",
        "rulesConfigured": "件のルールが設定済み",
        "conditions": "条件",
        "cooldown": "再実行間隔 {{seconds}} 秒",
        "oncePerWindow": "スケジュールの時間帯ごとに一度",
        "delay": "保留の遅延",
        "lastResult": "前回の結果",
        "lastOk": "警戒の準備完了",
        "test": "テスト",
        "testWouldRun": "テストでは警戒が要求されます",
        "testWouldNotRun": "テストでは実行されません",
        "sourceUnknown": "不明なソース",
        "safetyNote": "スマートアームトリガーは、既存のアラームの処理を通じて警戒を要求するだけです。解除、PINコードのルールの回避、アラームの状態の直接変更はできません。",
        "armOnlyWarning": "スマートアームは警戒専用です。時刻に基づく解除にはアラームスケジューラーを使用し、解除は引き続きそちらで明示的に有効にしてください。",
        "empty": {
          "title": "スマートアームトリガーはまだありません。",
          "description": "トリガーを追加すると、適切な条件が満たされたときに、信頼できるセンサーが警戒を要求できるようになります。"
        },
        "pending": {
          "title": "スマートアーム保留中",
          "runsAt": "実行時刻",
          "cancel": "保留中の警戒をキャンセル"
        },
        "dialog": {
          "add": "スマートアームトリガーを追加",
          "edit": "スマートアームトリガーを編集",
          "subtitle": "センサー、トリガー、警戒アクション、スケジュール、安全策を選択します。この機能は警戒の要求のみを行います。"
        },
        "templates": {
          "title": "スターターテンプレート",
          "leave_house": {
            "title": "外出する",
            "description": "最後の出口、ゲート、または屋外のドアを使って、外出警戒を要求します。"
          },
          "bedtime": {
            "title": "就寝",
            "description": "廊下や寝室のセンサーを使って、夜間に夜間警戒を要求します。"
          },
          "manual_sensor": {
            "title": "カスタムセンサー",
            "description": "単純なセンサーベースの警戒要求から始めます。"
          },
          "area_protection": {
            "title": "エリア保護",
            "description": "エリアのセンサーを使って、保留の遅延後に選択したモードでの警戒を要求します。"
          }
        },
        "sections": {
          "source": "ソース",
          "trigger": "トリガー",
          "action": "警戒要求",
          "schedule": "スケジュール",
          "conditions": "安全策"
        },
        "fields": {
          "name": "トリガー名",
          "enabledHelp": "無効なスマートアームトリガーは保存されたままですが、警戒を要求しません。",
          "manualEntity": "手動の Home Assistant エンティティID",
          "durationSeconds": "継続時間(秒)",
          "windowSeconds": "閉じるまでの猶予(秒)",
          "delaySeconds": "保留の遅延(秒)",
          "pinPolicy": "PINコードのポリシー",
          "allowCancel": "保留の遅延中のキャンセルを許可",
          "allowCancelHelp": "遅延中にセンサーが元の状態に戻ると、保留中の警戒はキャンセルされます。ボタンやモーションセンサーは自然に元に戻るため、「アクティブになる」と「開く」には適用されません。",
          "from": "開始",
          "to": "終了",
          "timezone": "タイムゾーン",
          "blockTriggered": "アラーム作動中はブロック",
          "blockTriggeredHelp": "アラームが作動している間に、新しい警戒要求が開始されるのを防ぎます。",
          "blockPending": "アラーム保留中はブロック",
          "blockPendingHelp": "入場遅延や退場遅延の上に、スマートアームの要求が重なるのを防ぎます。",
          "blockSos": "SOS / 強迫の間はブロック",
          "blockSosHelp": "緊急のインシデントがあると、自動の警戒要求は行われません。",
          "cooldownSeconds": "再実行間隔(秒)",
          "disarmBlockSeconds": "解除後の待ち時間(秒)",
          "disarmBlockHelp": "解除の直後はセンサーで警戒できないため、帰宅時にアラームが再び警戒されることはありません。0でオフになります。",
          "oncePerWindow": "スケジュールの時間帯ごとに一度",
          "oncePerWindowHelp": "一度のスケジュールの時間帯内で、同じトリガーが繰り返し警戒するのを防ぎます。"
        },
        "sources": {
          "choose": "センサーソースを選択",
          "managed": "管理対象のセンサー",
          "rfBridge": "RF Bridge センサー",
          "binarySensors": "Home Assistant バイナリセンサー",
          "sensor": "管理対象のセンサー",
          "rf_bridge_sensor": "RF Bridge センサー",
          "ha_binary_sensor": "Home Assistant バイナリセンサー",
          "service": "サービスソース"
        },
        "sourceHelp": "意図的な在宅や外出の動作を表す、信頼できるセンサーを使用してください。スマートアームのソースには、頻繁にばたついたり、誤って作動したりするセンサーを使用しないでください。",
        "triggers": {
          "becomesActive": "アクティブになる",
          "becomesInactive": "非アクティブになる",
          "opens": "開く",
          "closes": "閉じる",
          "activeFor": "アクティブが続く",
          "inactiveFor": "非アクティブが続く",
          "opensThenCloses": "開いてから閉じる"
        },
        "triggerHelp": "警戒を要求するセンサーの状態の変化を選択します。継続時間のトリガーは、条件を評価する前に待機します。",
        "pinPolicies": {
          "useAlarmSettings": "アラームの設定を使用",
          "neverRequirePin": "PINコードなし(バックエンドが許可する場合のみ)",
          "requireConfirmation": "確認を要求"
        },
        "schedule": {
          "always": "常に有効",
          "scheduled": "スケジュール",
          "disabled": "無効"
        },
        "scheduleHelp": {
          "always": "このトリガーは、いつでも警戒を要求できます。",
          "scheduled": "このトリガーは、選択した時間帯にのみ警戒を要求します。日付をまたぐ時間帯も使用できます。",
          "disabled": "トリガーは保存されていますが、再び有効にするまで警戒を要求しません。"
        },
        "validation": {
          "sourceRequired": "ソースセンサーを選択するか、Home Assistant のバイナリセンサーのエンティティを入力してください。"
        },
        "blockReasons": {
          "none": "ブロックの理由はありません",
          "disabled": "無効",
          "global_disabled": "スマートアームが無効",
          "validation_failed": "検証に失敗しました",
          "schedule_disabled": "スケジュールが無効",
          "outside_schedule": "スケジュール外",
          "alarm_state_not_allowed": "アラームの状態が許可されていません",
          "alarm_triggered": "アラームが作動中です",
          "alarm_pending": "アラームが保留中です",
          "sos_active": "SOS / 強迫が有効です",
          "pending_exists": "別のスマートアームの要求が保留中です",
          "cooldown_active": "再実行間隔の待機中",
          "already_ran_this_window": "このスケジュールの時間帯にすでに実行されました",
          "clear_zone_active": "正常であるべきゾーンが有効です",
          "clear_sensor_active": "正常であるべきセンサーが有効です",
          "required_entity_inactive": "必須のエンティティが非アクティブです",
          "required_entity_active": "非アクティブであるべきエンティティがアクティブです",
          "no_motion_window": "モーションなしの条件が満たされていません",
          "presence_home": "在宅の条件により、誰かが在宅しています",
          "presence_away": "在宅の条件により、全員が外出中です",
          "requires_confirmation": "確認が必要です",
          "pending_expired": "Home Assistantの停止中に遅延が終了しました",
          "confirmation_not_sent": "確認を依頼できるスマートフォンがありませんでした",
          "dependency_suspended": "一時停止中: 使用しているセンサーが無効化または削除されました",
          "no_matching_rule": "一致するルールがありません",
          "source_inactive": "ソースが非アクティブです",
          "rule_not_found": "ルールが見つかりません",
          "disarm_not_supported": "スマートアームでは解除できません",
          "invalid_alarm_action": "警戒アクションが無効です",
          "source_required": "ソースが必要です",
          "invalid_schedule": "スケジュールが無効です",
          "days_required": "曜日を一つ以上選択してください",
          "allowed": "許可",
          "feature_disabled": "スマートアームが無効",
          "rule_disabled": "ルールが無効",
          "schedule_inactive": "スケジュール外",
          "pending_rule_exists": "別のスマートアームの要求が保留中です",
          "already_fired_this_window": "このスケジュールの時間帯にすでに実行されました",
          "zone_not_clear": "正常であるべきゾーンが有効です",
          "sensor_not_clear": "正常であるべきセンサーが有効です",
          "entity_condition_failed": "エンティティの条件が満たされていません",
          "motion_recently_detected": "最近のモーションの条件が満たされていません",
          "manual_disarm_block": "手動での解除後のため、ブロックされました",
          "unknown_source": "不明なソース",
          "trigger_not_matched": "トリガーの条件が一致しませんでした",
          "waiting_for_close": "閉じるイベントを待っています",
          "location_profile_disabled": "スマートフォンの外出検知プロファイルが無効です",
          "location_safety_ack_required": "安全に関する確認が必要です",
          "location_entity_required": "在宅状況のエンティティが必要です",
          "location_invalid_entity": "在宅状況のエンティティが無効です",
          "location_state_unsafe": "在宅状況が不明または利用できません",
          "location_not_home_before_departure": "外出前に、エンティティが在宅ではありませんでした",
          "location_not_away": "エンティティが在宅から離れていません",
          "location_not_everyone_away": "選択した全員が外出中ではありません",
          "location_stale": "在宅状況の更新が古すぎます",
          "location_condition_failed": "警戒しない条件が有効です",
          "location_episode_active": "外出のエピソードがすでに保留中です",
          "location_episode_completed": "この外出のエピソードはすでに実行されました",
          "location_alarm_not_disarmed": "アラームが解除されていません",
          "household_home": "誰かが在宅しています",
          "household_unavailable": "世帯の在宅状況を取得できません",
          "household_unknown": "世帯メンバーの所在が不明です",
          "user_absent": "本人が不在に設定されています"
        }
      },
      "locationAware": {
        "title": "スマートフォンの外出による警戒",
        "description": "選択した Home Assistant の在宅状況エンティティが自宅を離れたときに、任意でアラームを警戒します。Home Assistant の自宅ゾーンのみを使用します。",
        "globalEnabled": "スマートフォンの外出による警戒を有効にする",
        "add": "スマートフォンの警戒プロファイルを追加",
        "minutes": "分の猶予",
        "episode": "エピソード",
        "resetEpisode": "エピソードをリセット",
        "testWouldArm": "テストでは警戒が要求されます",
        "testWouldNotArm": "テストでは警戒されません",
        "testArmAccepted": "テストの警戒が受理されました",
        "testArmFailed": "テストの警戒に失敗しました",
        "safetyNote": "スマートフォンの外出による警戒は任意で、慎重に動作します。解除は行わず、GPS の位置情報は有効にした場合にのみ保存し、警戒を要求する前にアラームがまだ解除されていることを確認します。",
        "armOnlyWarning": "この機能は警戒のみ可能です。アラームを解除することはなく、通常のアラームの処理を回避することもありません。",
        "policyHelp": "「特定の人」は、選択した一人を監視します。「選択した誰か」は、最初に自宅を離れた選択済みのエンティティを監視します。「選択した全員」は、選択したすべてのエンティティが外出中になるまで待ちます。",
        "noPresenceEntities": "person や device_tracker のエンティティが見つかりません。先に Home Assistant の人物またはデバイストラッカーを作成してください。",
        "safetyAckText": "有効にする前に、よく確認してください。位置情報の状態が不明または利用できない場合は、安全側に倒れて警戒されません。また、再起動後にすでに外出中のスマートフォンは、いったん自宅に戻ってから再び外出するまで警戒されません。",
        "empty": {
          "title": "スマートフォンの外出のプロファイルはまだありません。",
          "description": "プロファイルを追加すると、選択したスマートフォンまたは人物が自宅を離れた後に、警戒を要求できます。"
        },
        "dialog": {
          "add": "スマートフォンの外出による警戒を追加",
          "edit": "スマートフォンの外出による警戒を編集",
          "subtitle": "Home Assistant の person または device_tracker のエンティティを使って、外出後の警戒を要求します。位置情報の値は RUBISE には保存されません。"
        },
        "sections": {
          "departure": "外出のトリガー",
          "armRequest": "警戒要求",
          "conditions": "警戒しない条件",
          "notificationRouting": "通知のルーティング"
        },
        "fields": {
          "name": "プロファイル名",
          "enabledHelp": "無効なプロファイルは保存されたままですが、警戒を要求しません。",
          "triggerPolicy": "トリガーのポリシー",
          "entities": "在宅状況のエンティティ",
          "primaryEntity": "特定の人",
          "graceMinutes": "猶予時間(分)",
          "recentUpdateHours": "最近の更新とみなす時間(時間)",
          "requireRecentUpdate": "最近の在宅状況の更新を必須にする",
          "requireRecentUpdateHelp": "選択した在宅状況のエンティティが最近更新されていない場合、警戒をブロックします。",
          "requireConfirmedLocation": "警戒の前に、位置情報の確認を待つ",
          "requireConfirmedLocationHelp": "オフの場合、このスマートフォンが新しい位置情報を送信できなくても、カウントダウンが終了すると RUBISE が警戒します。在宅の報告があれば、警戒はキャンセルされます。",
          "manualDisarmSuppression": "手動での解除の後は抑制",
          "manualDisarmSuppressionHelp": "このプロファイルが警戒した後は、外出のエンティティが自宅に戻って再び外出するまで、再度警戒しません。",
          "safetyAcknowledged": "選択したスマートフォンが自宅を離れたときに、アラームが警戒される可能性があることを理解しました。",
          "graceRadiusEnabled": "診断用の地図の余白を表示",
          "graceRadiusDistance": "地図の表示余白",
          "graceRadiusUnit": "単位",
          "graceRadiusHelp": "視覚的な補助にすぎません。在宅か外出かは、引き続き Home Assistant の状態が決定します。この余白によって警戒が許可されることはありません。",
          "behavior": "外出の猶予時間の後",
          "targetArmMode": "対象の警戒モード",
          "quickArmDevice": "クイック警戒の通知デバイス",
          "chooseNotificationDevice": "通知デバイスを選択",
          "quickArmDeviceHelp": "外出のプロンプトは、この設定済みの通知デバイスにのみ送信されます。",
          "quickArmAuthentication": "クイック警戒の認証",
          "assignedUser": "割り当てる RUBISE ユーザー",
          "chooseUser": "ユーザーを選択",
          "assignedUserHelp": "PINコードなしのクイック警戒では、推測に頼らず権限を確認できるように、これが必要です。",
          "blockedResultRoute": "警戒要求がブロックされたときに通知",
          "primaryNotificationTarget": "メインの通知先",
          "notificationGroups": "通知グループ"
        },
        "policies": {
          "specificPerson": "特定の人が外出",
          "anySelected": "選択した誰かが外出",
          "everyoneSelected": "選択した全員が外出中"
        },
        "conditions": {
          "help": "これらの任意の安全策は、外出のトリガーとは別です。条件を評価できない場合、プロファイルは警戒しません。",
          "add": "条件を追加",
          "entity": "エンティティID",
          "operator": "演算子",
          "value": "値",
          "operators": {
            "stateEquals": "状態が次と等しい",
            "stateNotEquals": "状態が次と等しくない",
            "stateIn": "状態が次のいずれか",
            "numericAbove": "数値の状態が次より大きい",
            "numericBelow": "数値の状態が次より小さい",
            "isUnknown": "不明である",
            "isUnavailable": "利用できない"
          }
        },
        "validation": {
          "entityRequired": "人物またはデバイストラッカーを一つ以上選択してください。",
          "primaryRequired": "監視する特定の人を選択してください。",
          "safetyAckRequired": "このプロファイルを有効にする前に、安全に関する注意事項を確認してください。",
          "quickArmDeviceRequired": "クイック警戒のプロンプトを受信する通知デバイスを選択してください。",
          "quickArmUserRequired": "PINコードなしのクイック警戒に使用する RUBISE ユーザーを選択してください。",
          "quickArmNoPinAckRequired": "保存する前に、PINコードなしのクイック警戒に関する警告を確認してください。",
          "notificationTargetRequired": "この外出プロファイルの通知デバイスまたはグループを一つ以上選択してください。"
        },
        "setupAndTest": "セットアップとテスト",
        "setupPrimary": "スマートフォンの外出による警戒を設定",
        "onboardingAction": "プロファイルを追加",
        "viewSetupSteps": "セットアップ手順を表示",
        "status": {
          "noProfiles": "オフ - プロファイルなし",
          "paused": "一時停止中",
          "monitoring": "{count} 件のプロファイルを監視中"
        },
        "master": {
          "title": "スマートフォンの外出の自動化",
          "description": "オフにすると、すべてのスマートフォンの外出プロファイルが一時停止されます。手動のアラーム操作と、保存されたプロファイルの設定は変わりません。"
        },
        "readiness": {
          "ready": "準備完了",
          "paused": "一時停止中",
          "needs_home_zone": "要確認",
          "needs_presence_entity": "要確認",
          "entity_unavailable": "要確認",
          "presence_stale": "要確認",
          "coordinates_unavailable": "地図のマーカーを利用できません",
          "invalid_profile": "要確認",
          "condition_error": "ブロック中",
          "blocked": "ブロック中",
          "waiting_for_departure": "外出待ち",
          "grace_active": "猶予時間",
          "already_armed": "スキップ",
          "suppressed": "抑制",
          "needs_notification_target": "通知先が必要"
        },
        "readinessDescriptions": {
          "ready": "このプロファイルには、安全な外出のエピソードに必要な情報があります。",
          "feature_disabled": "スマートフォンの外出の自動化、またはスマートアームが一時停止されています。",
          "location_profile_disabled": "このプロファイルは保存されていますが、無効です。",
          "needs_home_zone": "Home Assistant の自宅ゾーンの位置または半径を利用できません。",
          "needs_presence_entity": "有効な person または device_tracker のエンティティを選択してください。",
          "entity_unavailable": "選択した在宅状況のエンティティが、不明または利用できません。",
          "presence_stale": "選択したスマートフォンまたは人物から、最近の更新がありません。",
          "coordinates_unavailable": "このトラッカーはゾーンの状態のみを共有します。外出による警戒は動作する場合がありますが、マーカーは表示できません。",
          "invalid_profile": "プロファイルに、設定の不足または無効な設定があります。",
          "condition_error": "「警戒しない」条件を評価できませんでした。",
          "location_condition_failed": "「警戒しない」条件が有効です。",
          "already_armed": "アラームが解除されていないため、自動の警戒要求は行われません。",
          "waiting_for_departure": "プロファイルは、実際の在宅から外出への移行を待っています。",
          "already_away_no_episode": "選択したエンティティは、すでに外出中です。いったん自宅に戻ってから再び外出すると、新しい外出のエピソードが始まります。",
          "grace_active": "外出が検出され、猶予時間が進行中です。",
          "suppressed": "手動での解除の保護により、この外出に対する別の自動警戒要求が抑制されています。",
          "allowed": "現在の確認に合格しました。",
          "location_not_away": "選択したエンティティは、自宅から離れていません。",
          "location_not_everyone_away": "選択した全員は、まだ外出中ではありません。",
          "location_stale": "在宅状況のデータが古すぎます。",
          "location_alarm_not_disarmed": "アラームが解除されていません。",
          "paused_alarm_not_disarmed": "アラームが解除されていないため、位置情報の更新は一時停止されています。アラームが解除されると、確認が再開されます。",
          "location_grace_radius_unavailable": "地図の余白のプレビューには、選択したトラッカーのライブの座標が必要です。",
          "location_within_grace_radius": "選択したトラッカーは、視覚的に自宅ゾーンと診断用の地図の余白の内側にあります。",
          "quick_arm_device_required": "クイック警戒のプロンプトを受信する通知デバイスを選択してください。",
          "quick_arm_user_required": "この PINコードなしのクイック警戒プロファイルで許可する RUBISE ユーザーを選択してください。",
          "quick_arm_no_pin_ack_required": "このプロファイルを有効にする前に、PINコードなしのクイック警戒に関する警告を確認してください。",
          "quick_arm_prompt_failed": "RUBISE は、クイック警戒のプロンプトを送信できませんでした。",
          "monitor_only": "このプロファイルは外出の結果を記録しますが、警戒やアクションのプロンプトの送信は行いません。",
          "stale_departure_episode": "このクイック警戒のアクションは、現在の外出のエピソードと一致しなくなっています。",
          "notification_target_required": "このプロファイルを有効にする前に、通知デバイスまたはグループを一つ以上選択してください。",
          "notification_target_unavailable": "設定された外出の通知先に、有効なデバイスがありません。",
          "diagnostic_map_margin_only": "表示の余白は視覚的なものにすぎません。在宅/外出の状態は、引き続き Home Assistant が優先されます。",
          "stale_home_verification_disabled": "このプロファイルでは、「在宅のまま更新されない」状態の確認が無効です。",
          "fresh_home": "選択したスマートフォンまたは人物は在宅で、更新も新しいままです。",
          "stale_home": "選択したスマートフォンまたは人物は在宅のままですが、最近更新されていません。",
          "no_companion_refresh_target": "このプロファイルには、対応する Companion アプリの通知デバイスが設定されていません。",
          "multiple_companion_refresh_targets": "対応する Companion アプリの通知先が複数見つかりました。通知先を一つ選択してください。",
          "stale_home_no_refresh_target": "在宅の更新が古くなっていますが、RUBISE には、新しい更新を要求できる対応する Companion アプリのデバイスがありません。",
          "location_refresh_pending": "位置情報の更新の要求は、すでに応答を待っています。",
          "location_refresh_cooldown": "最近、位置情報の更新がすでに要求されています。RUBISE は、再度要求する前に待機しています。",
          "location_refresh_no_timely_response": "Home Assistant は更新コマンドを受け付けましたが、応答の制限時間内にトラッカーの更新は確認されませんでした。",
          "location_refresh_command_received_no_tracker_yet": "スマートフォンは更新コマンドを受信したようですが、Home Assistant はまだトラッカーの新しい更新を受信していません。",
          "location_refresh_phone_ack_no_tracker_update": "スマートフォンは更新コマンドを受信したようですが、遅れた応答の受付期間が終了するまでに、Home Assistant はトラッカーの新しい更新を受信しませんでした。",
          "location_refresh_no_phone_ack": "RUBISE は、スマートフォンが位置情報の更新コマンドを受信したことを確認できず、トラッカーの新しい更新も確認されませんでした。",
          "location_refresh_no_response": "遅れた応答の受付期間が終了するまでに、Home Assistant の新しい位置情報の更新は確認されませんでした。",
          "location_refresh_no_response_final": "遅れた応答の受付期間が終了するまでに、トラッカーの更新は確認されませんでした。",
          "location_refresh_request_failed": "Home Assistant が、Companion の位置情報の更新の要求を拒否しました。",
          "tracker_updated_after_refresh": "更新の要求の後で、Home Assistant がこのトラッカーを更新しました。",
          "tracker_updated_still_home": "更新の要求の後でトラッカーが更新され、まだ在宅です。",
          "tracker_updated_away": "更新の要求の後でトラッカーが更新され、外出中です。警戒には、通常の在宅から外出への状態の変化が引き続き必要です。",
          "tracker_updated_unavailable": "更新の要求の後でトラッカーが更新されましたが、不明または利用できない状態です。",
          "home_update_not_stale": "選択した在宅の更新は、「在宅のまま更新されない」状態の確認を要求できるほど古くありません。",
          "not_home": "選択したスマートフォンまたは人物は、現在在宅ではありません。",
          "companion_location_refresh_unavailable": "Companion の位置情報の更新アダプターを利用できません。",
          "last_update_trigger_push_notification": "Companion アプリが、プッシュ通知による位置情報の更新トリガーを報告しました。",
          "last_update_trigger_observed": "更新の要求の後で、Companion アプリの最終更新トリガーのセンサーが変化しました。",
          "user_absent": "この人が不在に設定されている間は一時停止されます。不在が終わると自動的に再開します。"
        },
        "map": {
          "title": "自宅ゾーンのプレビュー",
          "currentHomeZone": "現在の自宅ゾーン",
          "radius": "半径: {radius} m",
          "homeZoneNeedsAttention": "自宅ゾーンの確認が必要です。Home Assistant に有効な自宅の位置と半径が設定されるまで、RUBISE はスマートフォンの外出による警戒を安全に使用できません。",
          "liveLocationNote": "ライブの位置情報は、このセットアップのプレビューにのみ表示され、RUBISE は保存しません。",
          "coordinatesUnavailable": "座標がありません。このトラッカーは現在、ゾーンの状態のみを提供しています。",
          "coordinatesUnavailableShort": "地図のマーカーを利用できません。このトラッカーは、ゾーンの状態のみを提供しています。",
          "lastUpdated": "最終更新",
          "updatedSeconds": "{seconds} 秒前に更新",
          "accuracy": "精度 ±{meters} m",
          "diagnosticOnly": "地図は診断専用です。オートメーションでは、引き続き Home Assistant のエンティティの状態が優先されます。",
          "markerAvailable": "地図のプレビューを利用できます",
          "noSelectedTrackers": "選択されたトラッカーはまだありません。"
        },
        "test": {
          "safeReadiness": "安全な準備状況テストを実行",
          "simulateDeparture": "外出をシミュレート",
          "noAlarmActionPerformed": "アラームのアクションは実行されませんでした。",
          "wouldRequest": "テストでは警戒が要求されます",
          "wouldNotRequest": "テストでは警戒されません",
          "simulationComplete": "シミュレーションが完了しました",
          "simulationWouldArm": "RUBISE は {action} を要求します"
        },
        "setup": {
          "title": "スマートフォンの外出による警戒を設定",
          "subtitle": "RUBISE は、Home Assistant の自宅ゾーンと在宅状況のエンティティを使用します。外部の地図プロバイダーは使用せず、自動で解除することもありません。",
          "homeBoundary": "1. 自宅の境界",
          "homeBoundaryIntro": "RUBISE は独自の地図の境界を作成しません。Home Assistant の自宅ゾーンの中心と半径を使用し、設定された人物またはスマートフォンが在宅から外出に変わるかどうかを監視します。",
          "openZoneSettings": "Home Assistant のゾーン設定を開く",
          "zoneSteps": {
            "openSettings": "Home Assistant の設定を開きます。",
            "openZones": "「エリア、ラベル、ゾーン」を開きます。",
            "selectHome": "自宅ゾーンを選択します。",
            "adjust": "必要に応じて、地図上の位置、GPS の座標、半径を編集します。",
            "save": "保存してから RUBISE に戻り、このチェックリストを更新します。"
          },
          "phoneTracking": "2. スマートフォンの位置情報の追跡を設定",
          "phoneTrackingIntro": "外出を確実に検出するには、Home Assistant がスマートフォンからバックグラウンドの位置情報の更新を受信できる必要があります。",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Home Assistant Companion アプリをインストールしてサインインします。",
          "iphoneAlways": "iOS の設定で、位置情報へのアクセスを「常に」に設定します。",
          "iphonePrecise": "「正確な位置情報」を有効のままにします。",
          "androidTitle": "Android",
          "androidInstall": "Home Assistant Companion アプリをインストールしてサインインします。",
          "androidAlways": "位置情報を常に許可し、位置情報サービスを有効のままにします。",
          "androidBackground": "Companion アプリで、バックグラウンドの位置情報とゾーンベースの追跡を有効にします。",
          "confirmTracker": "スマートフォンが Home Assistant に表示されることを確認します。",
          "mapPrivacy": "外出による警戒は、在宅/外出のゾーンの状態を使用できます。正確な座標が必要なのは、セットアップのライブ地図のマーカーを表示する場合だけです。",
          "personSetup": "3. Home Assistant の人物を作成または確認",
          "personIntro": "世帯の一人が複数のトラッカーを持っている場合は、Home Assistant の人物の使用をお勧めします。スマートフォンの外出の動作を直接使う場合は、特定の device_tracker を選択することもできます。",
          "openPeopleSettings": "Home Assistant の人物の設定を開く",
          "personCaution": "注意: 人物に、Wi-Fi やルーターによる在宅検知のような固定のトラッカーが含まれていると、Home Assistant は、スマートフォンの GPS トラッカーよりも長く、その人物を在宅のままにすることがあります。",
          "createProfile": "4. RUBISE が警戒を要求するタイミングを選択",
          "createProfileIntro": "世帯の日課に合ったトリガーの方式を選択します。",
          "specificExample": "選択した人物が自宅を離れ、猶予時間が完了すると、RUBISE が外出警戒を要求します。「警戒しない」条件として追加しない限り、世帯の他のメンバーはこれを妨げません。",
          "anyExample": "選択した人物またはスマートフォンのうち、最初に自宅を離れたものが、プロファイルを開始できます。",
          "everyoneExample": "RUBISE は、選択した全員が外出中になるまで待ってから、猶予時間を開始します。",
          "anyWarning": "選択した誰か一人でも警戒でき、他の誰かがまだ在宅していても警戒されます。慎重に使用してください。",
          "safetyBehavior": "5. スマートフォンが外出した後の動作",
          "lifecycle": "スマートフォンが在宅 → スマートフォンが Home Assistant の自宅ゾーンから外出 → 猶予時間が開始 → RUBISE が安全条件を確認 → RUBISE が通常の警戒を一度だけ要求します。",
          "graceExplanation": "猶予時間: 警戒の前に待機し、ゾーンの外への短い外出や、すぐに戻った場合に、アラームが警戒されないようにします。任意の「在宅のまま更新されない」状態の確認では、対応する Companion アプリのスマートフォンに新しい更新を一度要求できますが、警戒を開始できるのは、実際の在宅から外出への状態の変化だけです。",
          "alreadyArmedProtection": "警戒済みの保護: RUBISE が自動の警戒を要求するのは、アラームが解除されている間だけです。",
          "manualDisarmProtection": "手動での解除の保護: 自動の外出による警戒の後に手動で解除すると、その人が自宅に戻って再び外出するまで、再度の警戒は行われません。",
          "safeTest": "6. 実際の警戒を有効にする前にテスト",
          "realWorldTest": "管理された実環境でのテスト",
          "realSteps": {
            "enableAfterSafe": "安全なテストに合格してから、機能を有効にしてください。",
            "shortGrace": "一時的に短い猶予時間(1分など)を設定します。",
            "disarmed": "アラームが解除されていて、通常どおり解除できる状態であることを確認します。",
            "leave": "選択したスマートフォンを持って自宅ゾーンを離れます。",
            "confirm": "猶予時間が完了するまで自宅ゾーンの外で待ち、RUBISE が選択した警戒モードを要求することを確認します。",
            "disarm": "戻るか、許可された手動の認証情報を使って解除します。",
            "noSecondArm": "スマートフォンが外出中のままの間に、二度目の自動警戒要求が行われないことを確認します。"
          },
          "realCaution": "アラームの警戒に誰かが驚く可能性がある状況では、実際の外出テストを行わないでください。",
          "troubleshooting": "7. よくある問題",
          "reliabilityRefresh": "任意の「在宅のまま更新されない」状態の確認では、対応する Companion アプリのスマートフォンが在宅のまま止まっているように見えるときに、新しい更新を一度要求できます。更新への応答だけで、アラームが警戒されることはありません。",
          "androidPrecise": "正確な位置情報を有効のままにします。",
          "androidSingleAccurate": "Single Accurate Location センサーを有効にし、精度の要件を厳しくしすぎないようにします。",
          "androidNotifications": "サイレントの位置情報更新コマンドがアプリに届くように、通知を許可します。",
          "androidBattery": "Home Assistant アプリのバッテリー最適化を無効にするか、制限なしに設定します。",
          "androidBackgroundData": "Home Assistant アプリのバックグラウンドでのモバイルデータ通信を許可します。",
          "androidChecklist": "Android のチェックリスト",
          "iosChecklist": "iPhone / iPad のチェックリスト",
          "iosBackgroundRefresh": "可能な場合は、Appのバックグラウンド更新を有効のままにします。",
          "iosNotifications": "Home Assistant アプリからの通知を許可します。",
          "remoteAccess": "Wi-Fi の外でも、Home Assistant にリモートでアクセスできることを確認します。",
          "remoteAccessWarning": "Wi-Fi 接続中は更新されるのに、Wi-Fi の外では更新されない場合は、Companion アプリの外部URL、Home Assistant Cloud またはリモートアクセス、モバイルデータの権限、TLS/SSL の接続を確認してください。",
          "refreshTroubleshooting": "更新が動作しない場合の理由",
          "refreshTroubleshootingIntro": "RUBISE は、Companion アプリに位置情報の更新を要求させることができます。ただし、スマートフォン、OS、ネットワーク、アプリの権限により、更新が拒否されたり、遅れたり、スキップされたりすることがあります。RUBISE は、Home Assistant がトラッカーの新しい状態を受信した後にのみ動作します。",
          "refreshTarget": "更新コマンドの送信先",
          "refreshTargetUnavailable": "このプロファイルに対応する Companion アプリの通知先が、現在解決されていません。",
          "refreshWatchedEntities": "応答を監視しているトラッカー",
          "refreshWatchedUnavailable": "更新に対応するトラッカーは、まだ解決されていません。",
          "directServiceIntro": "Home Assistant Companion 自体が応答するかを確認するには、Home Assistant の開発者ツール → アクションで、次を実行します。",
          "directServiceAfter": "実行後、デバイストラッカーが更新されるか、Companion の最終更新トリガーが Push Notification に変わるか、スマートフォンが Wi-Fi の外でも Home Assistant に接続できるかを確認します。",
          "directServiceNeedsProfile": "モバイルの通知先に対する正確な Home Assistant のサービス呼び出しを生成するには、プロファイルを作成するか選択してください。"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "スマートフォンが在宅のまま変わらない",
            "body": "バックグラウンドの位置情報の権限、Companion アプリの位置情報の追跡、Android のゾーンベースの追跡、iPhone の「常に」と「正確な位置情報」、選択したエンティティ、スマートフォンが外出中に Home Assistant が更新を受信しているかを確認してください。"
          },
          "markerMissing": {
            "title": "スマートフォンのマーカーが地図に表示されない",
            "body": "トラッカーが、正確な座標ではなくゾーン名だけを送信している可能性があります。外出による警戒は、引き続き在宅/外出の状態を使用できます。"
          },
          "personStaysHome": {
            "title": "スマートフォンが外出しても人物が在宅のまま",
            "body": "人物が、Wi-Fi、Bluetooth、ルーターによる在宅検知のような固定のトラッカーを使用している可能性があります。スマートフォンに固有の外出の動作が必要な場合は、スマートフォンの device_tracker を直接選択してください。"
          },
          "needsAttention": {
            "title": "プロファイルに「要確認」と表示される",
            "body": "プロファイルのステータスの詳細を開いてください。エンティティがない、エンティティが利用できない、更新が古い、自宅ゾーンがない、条件が無効、アラームの状態が対象外など、RUBISE が具体的な問題を表示します。"
          },
          "didNotArm": {
            "title": "警戒されなかった",
            "body": "RUBISE の開始後に、実際の在宅から外出への移行があったこと、猶予時間が完了したこと、アラームが解除されていたこと、「警戒しない」条件に一致しなかったこと、位置情報のデータが新しかったこと、選択したモードが通常の警戒の確認に合格したことを確認してください。"
          }
        },
        "liveMap": {
          "action": "位置情報のライブテスト",
          "actionShort": "ライブテスト",
          "openForProfile": "このプロファイルの位置情報のライブテストを開く",
          "title": "自宅ゾーンのライブテスト",
          "description": "スマートフォンの外出による警戒が使用する、Home Assistant の自宅ゾーンと、デバイスのライブの位置情報を確認します。",
          "safetyNote": "これはライブの診断表示のみです。アラームの状態は変更されず、RUBISE は位置情報の履歴を保存しません。",
          "trackedOnly": "追跡対象のデバイスのみ",
          "allLocationDevices": "位置情報に対応するすべての HA デバイス",
          "deviceScope": "位置情報デバイスの範囲",
          "homeZone": "自宅ゾーン",
          "devices": "デバイスと追跡状況",
          "available": "利用可能",
          "unavailable": "利用不可",
          "needsAttention": "要確認",
          "radius": "半径",
          "sourceHomeAssistant": "ソース: Home Assistant",
          "centerConfigured": "中心を設定済み",
          "coordinatesHidden": "座標は RUBISE の診断では非表示です。",
          "homeZoneNeedsAttention": "Home Assistant から、使用できる自宅ゾーンの位置と半径が提供されていません。",
          "liveDiagnosticOnly": "ライブ診断のみ",
          "diagnosticOnly": "視覚的な診断のみです。外出による警戒では、引き続き Home Assistant のエンティティの状態が優先されます。",
          "coordinatesAvailable": "座標あり",
          "coordinatesUnavailable": "座標なし",
          "mapPreviewLimited": "地図のプレビューは限定的です",
          "nativeRendererUnavailable": "ネイティブの地図レンダラーを利用できません",
          "fallbackDiagram": "自宅ゾーン位置の図",
          "retryRenderer": "地図レンダラーを再試行",
          "copySafeDiagnostics": "安全な診断情報をコピー",
          "copied": "コピーしました",
          "refreshState": "ライブの状態を更新",
          "profileSelector": "テストするプロファイル",
          "allProfiles": "すべてのプロファイル",
          "trackedByRubise": "RUBISE が追跡中",
          "trackedByProfile": "{profile} が追跡中",
          "diagnosticsOnly": "診断のみ",
          "lastUpdated": "最終更新",
          "updatedSeconds": "{seconds} 秒前に更新",
          "updatedMinutes": "{minutes} 分前に更新",
          "updatedHours": "{hours} 時間前に更新",
          "updatedDays": "{days} 日前に更新",
          "unknownAge": "最終更新は不明",
          "accuracy": "精度 ±{meters} m",
          "notStored": "ライブの位置情報は、このセットアップのプレビューにのみ表示され、RUBISE は保存しません。",
          "noProfiles": "有効なスマートフォンの外出プロファイルは、まだ設定されていません。",
          "noEntities": "この選択では、位置情報に対応するエンティティが表示されません。",
          "noMarkerExplanation": "外出による警戒は引き続き在宅/外出の状態を使用できますが、ライブのマーカーはありません。",
          "visualOnly": "診断図",
          "insideVisual": "視覚的に自宅ゾーンの内側",
          "outsideVisual": "視覚的に自宅ゾーンの外側",
          "mapUnavailable": "地図のプレビューを利用できません。スマートフォンの外出による警戒には影響しません。",
          "diagnosticListAvailable": "ライブの診断リストは引き続き利用でき、アラームのアクションは実行されません。",
          "readinessResult": "準備状況の結果",
          "simulationResult": "外出のシミュレーション",
          "unnamedProfile": "名前のないプロファイル",
          "stale": "古い",
          "states": {
            "home": "在宅",
            "not_home": "外出中",
            "away": "外出中",
            "unknown": "不明",
            "unavailable": "利用不可",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "過去のスナップショット",
          "historicalDiagnosticSnapshot": "過去の診断スナップショットです。ライブの状態は、引き続き Home Assistant が優先されます。",
          "takeoverPending": "別の Home Assistant ユーザーからの再接続が、{{time}} にこのデバイスで確認されました。権限は移譲されていません。アカウントを確認し、この変更に心当たりがない場合は、この登録を失効させてください。",
          "orphanedTransport": "置き換えられた Home Assistant モバイルアプリのトランスポートを自動的に削除できませんでした。このトランスポートには RUBISE の権限はありません。メンテナンス時に、古い Home Assistant のデバイスエントリーを削除してください。",
          "denyRoleRequest": "役割の要求を拒否",
          "roleRequestPending": "要求された役割: {{role}}。この要求がデバイスのセットアップで解決されるまで、アラームの操作は一時停止されます。",
          "denyRoleConfirm": "{{role}} の要求を拒否しますか?現在承認済みの役割とデバイス登録は保持されます。"
        },
        "graceRadiusSummary": "+ 地図の余白 {distance} {unit}",
        "units": {
          "meters": "メートル",
          "feet": "フィート",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "自動で警戒",
          "quickArmPrompt": "クイック警戒の通知を送信",
          "monitorOnly": "監視のみ",
          "help": "外出の猶予時間が終了し、すべての安全確認に合格した後の動作を選択します。"
        },
        "noNotificationDestination": "通知デバイスはまだ設定されていません。",
        "quickArm": {
          "title": "クイック警戒の通知",
          "description": "自動で警戒する代わりに、外出する人に通知のボタンを送信します。",
          "requirePin": "PINコードを要求",
          "noPin": "PINコードを要求しない",
          "noPinWarning": "PINコードなしのクイック警戒では、このデバイスが PINコードを入力せずに、選択した警戒モードを要求できます。信頼できる個人用デバイスでのみ使用してください。",
          "noPinAck": "この信頼できるデバイスが、今回の外出のエピソード中に、PINコードなしでこの警戒モードを要求できることを理解しました。"
        },
        "confirmation": {
          "title": "警戒の確認",
          "description": "外出による警戒要求が成功した場合、またはブロックされた場合の結果を、誰が受け取るかを選択します。",
          "phoneArmingDevices": "スマートフォンによる警戒を設定したすべてのスマートフォン",
          "initiatorOnly": "外出したデバイスまたは要求したデバイスのみ",
          "initiatorPlusSelected": "外出したデバイスまたは要求したデバイスと、選択した受信者",
          "selectedRecipients": "選択した受信者のみ",
          "allEnabledDevices": "有効なすべての通知デバイス"
        },
        "blockedRoute": {
          "off": "オフ",
          "initiatorOnly": "外出したデバイスまたは要求したデバイスのみ",
          "fallback": "選択した代替の受信者"
        },
        "notificationRouting": {
          "title": "通知のルーティング",
          "description": "このプロファイルの、クイック警戒のプロンプトと外出による警戒の結果を、RUBISE が送信する場所を選択します。",
          "required": "このプロファイルを有効にするには、通知先が必要です。",
          "help": "自動警戒とクイック警戒のプロファイルは、該当する外出デバイスまたは選択したルートに、必ず通知します。監視のみのプロファイルは、通知しないようにできます。",
          "enabledDevices": "有効なデバイス"
        },
        "reliability": {
          "title": "位置情報の信頼性",
          "description": "Home Assistant が最近の更新を受信していないために、在宅のまま止まっているように見えるスマートフォンに対する、任意の確認です。この確認だけで警戒することはありません。",
          "summary": "古い状態の確認 {minutes} 分",
          "staleHomeVerification": "在宅の更新の古さを確認",
          "staleHomeHelp": "選択したスマートフォンが在宅のまま、最近更新されていない場合、RUBISE は、対応する Companion アプリのデバイス一つに、新しい位置情報の更新を要求できます。",
          "maxHomeAgeMinutes": "在宅の更新の最大経過時間(分)",
          "minRefreshIntervalMinutes": "更新の最小間隔(分)",
          "responseWindowSeconds": "応答の制限時間(秒)",
          "lateWindowMinutes": "遅れた応答の受付時間(分)",
          "wifiHint": "Wi-Fi の切断を更新のヒントとして使用",
          "wifiHintHelp": "任意のヒントにすぎません。Wi-Fi の状態の変化によって、スマートフォンの新しい更新を要求することはありますが、外出とはみなされません。",
          "wifiStatusEntity": "Wi-Fi ステータスのエンティティ",
          "wifiHintNotice": "Wi-Fi の接続状態を表すバイナリセンサーまたはヘルパーを使用してください。これが警戒のトリガーになることはありません。",
          "notifyOnStale": "在宅の更新が古くなったときに通知",
          "notifyOnRefreshFailure": "更新の要求に失敗したときに通知",
          "notifyOnRecovery": "古いトラッカーが回復したときに通知",
          "requestLocationUpdate": "スマートフォンの位置情報の更新を要求",
          "testAction": "信頼性をテスト",
          "testResult": "信頼性テスト",
          "refreshResult": "位置情報の更新の要求",
          "refreshRequested": "Companion の位置情報の更新を要求しました。トラッカーの時間内の更新を最大 {seconds} 秒待ちます。遅れた応答も、その後に引き続き関連付けられます。",
          "diagnosticOnly": "更新の結果は診断専用です。警戒には、通常の在宅から外出への状態の変化が引き続き必要です。",
          "fullTestAction": "Companion の位置情報の更新の完全なテストを実行",
          "fullTestRunning": "更新の完全なテストを実行中です。トラッカーの時間内の応答を、最大 {seconds} 秒待つことがあります。",
          "target": "対象: {target}",
          "commandLabel": "コマンド: {command}",
          "stagePreflight": "事前確認",
          "stageNotify": "通知サービスの呼び出し",
          "stageReceipt": "Companion の受信確認",
          "stageUpdateTrigger": "最終更新トリガー",
          "stageTracker": "トラッカーの更新",
          "stageResult": "結果",
          "stagePassed": "合格",
          "notifyAccepted": "{service} を通じて Home Assistant が受け付けました。",
          "receiptRequested": "受信確認を要求しました。このコマンドに一致する Companion の受信確認イベントがあったかどうかは、通知履歴に表示されます。",
          "receiptNotRequested": "この通知先には、受信確認を要求しませんでした。",
          "triggerEntitiesWatched": "最終更新トリガーのセンサー候補 {count} 件を監視中です。",
          "triggerUnavailable": "このプロファイルに安全に関連付けられた、Companion の最終更新トリガーのセンサーはありません。",
          "trackerTimely": "{seconds} 秒後に、時間内にトラッカーが更新されました。",
          "trackerLate": "{seconds} 秒後に、トラッカーが遅れて更新されました。",
          "noTimelyResponse": "{seconds} 秒以内に、トラッカーの更新は確認されませんでした。遅れた応答は引き続き監視されます。",
          "noResponse": "遅れた応答の受付時間 {minutes} 分が終了するまでに、トラッカーの更新は確認されませんでした。",
          "waitingForTracker": "トラッカーの時間内の更新を、最大 {seconds} 秒待っています。",
          "watchedTrackers": "応答を監視しているトラッカーのエンティティ: {entities}"
        },
        "history": {
          "title": "スマートフォンの外出のアクティビティ履歴",
          "description": "スマートフォンの外出による警戒の最近の判断、トラッカーの更新、更新の要求、猶予時間、警戒の結果です。このログは診断専用で、警戒を制御することはありません。",
          "unavailable": "スマートフォンの外出のアクティビティ履歴は、一時的に利用できません。",
          "capacityWarning": "安全のための上限に達したため、古いスマートフォンの外出のアクティビティの記録が整理されました。",
          "retention": "保持期間",
          "retentionHelp": "記録は、選択した保持期間が過ぎると自動的に整理されます。",
          "days": "{count} 日",
          "coordinatePolicy": "座標のスナップショット",
          "coordinatePolicyHelp": "既定は「なし」です。おおよそのスナップショットと正確なスナップショットは、トラブルシューティング用の任意のデータで、一括の履歴、通知、ログには表示されません。",
          "detailedUpdates": "トラッカーの詳細な更新を記録",
          "detailedUpdatesHelp": "有効にすると、要約のアクティビティに加えて、意味のあるトラッカーの更新の観測内容も保持されます。",
          "coordinateScope": "座標の取得範囲",
          "profileSection": "アクティビティ履歴",
          "profileSectionHelp": "このプロファイルで追加のトラッカーの更新を記録するか、全体の座標スナップショットのポリシーを上書きするかを選択します。",
          "profileDetailedUpdates": "このプロファイルの詳細な更新を記録",
          "profileDetailedUpdatesHelp": "すべてのプロファイルで詳細な取得を有効にせずに、一つのスマートフォンや人物を診断する場合に使用します。",
          "profileCoordinatePolicy": "プロファイルの座標スナップショットのポリシー",
          "profileCoordinatePolicyHelp": "「全体設定」は、システム全体のスマートフォンの外出のアクティビティ履歴の設定を使用します。",
          "clearConfirm": "スマートフォンの外出のアクティビティ履歴を消去しますか?アラーム履歴、通知の履歴、プロファイルの設定には影響しません。",
          "retry": "再試行",
          "downloadSnapshot": "履歴のスナップショットをダウンロード",
          "downloadSnapshotFailed": "スマートフォンの外出のアクティビティ履歴のスナップショットをダウンロードできませんでした。",
          "downloadSnapshotPrivacy": "この診断スナップショットには、安全な一括の履歴表示のみが含まれます。正確な座標、PINコード、タグ、認証情報、通知トークン、トラッカーの生のペイロードは含まれません。",
          "clear": "アクティビティ履歴を消去",
          "loadMore": "さらに読み込む",
          "noRecords": "この表示に一致するスマートフォンの外出のアクティビティの記録はありません。",
          "unknownProfile": "不明なプロファイル",
          "noReason": "追加の理由は記録されていません。",
          "coordinatesStored": "座標のスナップショットを保存済み",
          "coordinatesHidden": "座標のスナップショットなし",
          "coordinatesHiddenHelp": "この記録では座標が無効、Home Assistant から利用できない、またはポリシーにより非表示になっています。",
          "coordinateSnapshotVisible": "明示的に有効にされているため、座標のスナップショットはこの詳細表示にのみ表示されます。",
          "ranges": {
            "1": "過去24時間",
            "7": "過去7日間",
            "30": "過去30日間",
            "90": "過去90日間"
          },
          "filters": {
            "timeRange": "期間",
            "profile": "プロファイル",
            "entity": "人物またはトラッカー",
            "category": "カテゴリ",
            "outcome": "結果",
            "detailLevel": "詳細度",
            "coordinates": "座標",
            "allProfiles": "すべてのプロファイル",
            "allEntities": "すべての人物とトラッカー",
            "allCategories": "すべてのカテゴリ",
            "allOutcomes": "すべての結果",
            "allDetails": "要約と詳細",
            "allCoordinates": "すべての座標の状態",
            "withCoordinates": "座標のスナップショットあり",
            "withoutCoordinates": "座標のスナップショットなし",
            "clear": "フィルターを解除"
          },
          "summary": {
            "total": "合計 {count} 件",
            "success": "成功 {count} 件",
            "failure": "失敗 {count} 件",
            "blocked": "ブロック {count} 件",
            "cancelled": "キャンセル {count} 件",
            "with_coordinates": "座標あり {count} 件"
          },
          "categories": {
            "tracker": "トラッカー",
            "refresh": "位置情報の更新",
            "episode": "外出のエピソード",
            "grace": "猶予時間",
            "arm": "警戒要求",
            "quick_arm": "クイック警戒",
            "profile": "プロファイル",
            "system": "システム"
          },
          "outcomes": {
            "success": "成功",
            "failure": "失敗",
            "blocked": "ブロック",
            "skipped": "スキップ",
            "cancelled": "キャンセル",
            "info": "情報",
            "pending": "保留中",
            "no_timely_response": "時間内に応答なし",
            "no_response": "応答なし"
          },
          "detailLevels": {
            "summary": "要約",
            "detailed": "詳細"
          },
          "coordinatePolicies": {
            "global": "全体設定を使用",
            "none": "座標を保存しない",
            "approximate": "おおよそのスナップショットを保存",
            "exact": "正確なスナップショットを保存"
          },
          "coordinateScopes": {
            "significant": "重要なイベントのみ",
            "detailed": "要約と詳細な更新"
          },
          "events": {
            "tracker_state_changed": "トラッカーの状態が変化",
            "tracker_update_observed": "トラッカーの更新を確認",
            "tracker_stale_detected": "トラッカーが古い状態に",
            "tracker_recovered": "トラッカーが回復",
            "wifi_hint_detected": "Wi-Fi の外出ヒントを検出",
            "wifi_hint_ignored": "Wi-Fi の外出ヒントを無視",
            "location_refresh_planned": "位置情報の更新を計画",
            "location_refresh_preflight_blocked": "位置情報の更新の事前確認でブロック",
            "location_refresh_requested": "位置情報の更新を要求",
            "location_refresh_accepted": "位置情報の更新を受け付け",
            "location_refresh_failed": "位置情報の更新に失敗",
            "location_refresh_receipt_confirmed": "位置情報の更新の受信を確認",
            "location_refresh_command_accepted": "位置情報の更新コマンドを受け付け",
            "location_refresh_command_failed": "位置情報の更新コマンドに失敗",
            "location_refresh_update_trigger_observed": "位置情報の更新トリガーを確認",
            "location_refresh_tracker_response_timely": "トラッカーの応答を時間内に確認",
            "location_refresh_tracker_response_late": "トラッカーの遅れた応答を確認",
            "location_refresh_no_timely_response": "時間内に応答なし",
            "location_refresh_command_received_no_tracker_yet": "コマンドを受信、トラッカーを待機中",
            "location_refresh_phone_ack_no_tracker_update": "スマートフォンは受信したが、トラッカーが更新されず",
            "location_refresh_no_phone_ack": "スマートフォンからの受信確認なし",
            "location_refresh_no_response_final": "受付期間の終了までに応答なし",
            "location_refresh_paused_alarm_not_disarmed": "アラームが解除されていないため、位置情報の更新を一時停止",
            "location_refresh_response_fresh": "新しい位置情報の更新を確認",
            "location_refresh_response_late": "遅れた位置情報の更新を確認",
            "location_refresh_no_response": "位置情報の更新への応答なし",
            "departure_episode_started": "外出のエピソードを開始",
            "departure_grace_started": "外出の猶予時間を開始",
            "departure_grace_cancelled": "外出の猶予時間をキャンセル",
            "departure_grace_completed": "外出の猶予時間が完了",
            "quick_arm_prompt_sent": "クイック警戒のプロンプトを送信",
            "quick_arm_action_used": "クイック警戒のアクションを使用",
            "auto_arm_requested": "自動の警戒を要求",
            "arm_request_accepted": "警戒要求が受理されました",
            "arm_request_blocked": "警戒要求がブロックされました",
            "arm_request_failed": "警戒要求に失敗しました",
            "arm_request_skipped_already_armed": "アラームがすでに警戒中のため、警戒要求をスキップ",
            "profile_paused": "プロファイルを一時停止",
            "profile_resumed": "プロファイルを再開",
            "profile_needs_attention": "プロファイルの確認が必要",
            "history_capacity_cleanup": "履歴の容量の整理"
          },
          "detailTitle": "スマートフォンの外出のアクティビティの詳細",
          "detail": {
            "event": "イベント",
            "time": "時刻",
            "outcome": "結果",
            "profile": "プロファイル",
            "entity": "人物またはトラッカー",
            "state": "状態の変化",
            "category": "カテゴリ",
            "detailLevel": "詳細度",
            "reason": "理由",
            "coordinates": "座標のスナップショット",
            "safeSummaryParams": "安全な要約データ",
            "safeDiagnostics": "安全な診断情報",
            "privacyNote": "この詳細表示では、PINコード、タグ、認証情報、通知トークン、トラッカーの生のペイロードは保存されません。座標のスナップショットは、明示的に有効にした場合にのみ表示されます。"
          },
          "disabledNotice": "スマートフォンの外出のアクティビティ履歴は一時停止されています。スマートフォンの外出による警戒は通常どおり動作しますが、新しい診断アクティビティは記録されません。",
          "enabled": "スマートフォンの外出のアクティビティ履歴を記録",
          "enabledHelp": "在宅状況の変化、更新の要求、猶予時間、外出による警戒の結果について、短い診断履歴を保持します。",
          "longRetentionConfirm": "長い保持期間では、世帯の生活パターンが明らかになったり、ストレージが急速に増えたりする場合があります。この保持期間で続行しますか?",
          "exactCoordinatesConfirm": "正確な位置情報のスナップショットは、世帯の移動パターンが明らかになる可能性があり、整理されるまでローカルに保存されます。正確な座標の保存を有効にしますか?",
          "viewOnMap": "自宅ゾーンのテスト地図で表示",
          "open": "アクティビティ履歴を開く",
          "modalTitle": "スマートフォンの外出のアクティビティ履歴",
          "modalDescription": "メインのページにログ全体を読み込まずに、最近のトラッカーの更新、更新の要求、猶予時間、外出による警戒の結果を確認します。",
          "settings": "履歴の設定",
          "advancedFilters": "フィルター",
          "calendarView": "カレンダー表示",
          "monthPrevious": "前の月",
          "monthNext": "次の月",
          "calendarUnavailable": "カレンダー表示は一時的に利用できません。",
          "coordinateMarker": "位置情報 {count} 件",
          "selectedDay": "選択した日: {day}",
          "noActivityForDay": "この日のスマートフォンの外出のアクティビティは記録されていません。",
          "lastActivity": "最後のアクティビティ",
          "noRecentActivity": "最近のアクティビティなし",
          "viewActivity": "アクティビティを表示",
          "closeDetail": "詳細を閉じる",
          "weekdays": {
            "sun": "日",
            "mon": "月",
            "tue": "火",
            "wed": "水",
            "thu": "木",
            "fri": "金",
            "sat": "土"
          }
        },
        "warning": {
          "title": "スマートフォンの位置情報は遅れることがあります",
          "body": "スマートフォンの外出による警戒は、Home Assistant の在宅状況の更新に依存します。バッテリー、モバイルデータ、OS、Companion アプリの制限により、スマートフォンのバックグラウンドでの GPS の更新が遅れることがあります。頼りにする前に、お使いのスマートフォンでこの機能をテストしてください。",
          "learnMore": "セットアップとテストのガイドを開く",
          "dismissForever": "今後表示しない",
          "dismissConfirmBody": "スマートフォンの外出による警戒の信頼性に関するこの警告を非表示にしますか?システム > UI設定から、再び表示できます。"
        },
        "departureSystem": {
          "peerRefresh": "誰かが外出したら、他のスマートフォンに最新の位置情報を問い合わせる",
          "peerRefreshHelp": "警戒は、猶予時間の経過後、最大60秒間、その応答を待ちます。位置情報の更新をオフにしているスマートフォンには問い合わせません。",
          "state": {
            "home": "在宅",
            "away": "外出中",
            "unknown": "不明",
            "absent": "不在"
          },
          "unknownPhone": "スマートフォン",
          "wifiModes": {
            "wifi_only": "Wi-Fi のみ",
            "wifi_or_location": "Wi-Fi または位置情報",
            "wifi_and_location": "Wi-Fi と位置情報(最も安全)"
          },
          "householdTitle": "世帯の確認",
          "reportingZones": "ゾーンの更新のみ",
          "createdOn": "{name} で作成",
          "reportingOff": "位置情報の更新はオフ",
          "exempt": "世帯の確認を無視",
          "extraPeople": "次の人も対象にする:",
          "reportingInterval": "{minutes} 分ごとに更新",
          "homeNetworks": "自宅の Wi-Fi ネットワーク {count} 件",
          "departureGrace": "外出の範囲: {meters} m",
          "wifiArming": "自宅の Wi-Fi での警戒",
          "exemptLabel": "他の人が在宅していても警戒する",
          "wifiGrace": "自宅の Wi-Fi から離れている分数",
          "unknownAsHome": "所在が不明なメンバーを在宅として数える",
          "wifiOnlyAckRequired": "保存する前に、Wi-Fi のみに関する警告を確認してください。",
          "exemptAckRequired": "保存する前に、世帯の確認に関する警告を確認してください。",
          "wifiOnlyAck": "Wi-Fi のみで警戒するリスクを理解しました",
          "exemptAck": "このルールが、室内に人がいる状態でアラームを警戒する可能性があることを理解しました",
          "unknownAsHomeWarning": "オンにすると、電源が切れている、またはオフラインのスマートフォンがあるだけで、すべての外出のルールがブロックされます。",
          "exemptHelp": "このルールでは、世帯の確認を省略します。在宅警戒または夜間警戒のモードにのみ使用してください。",
          "householdOffWarning": "世帯の確認がオフです。他の誰かがまだ在宅していても、各ルールは単独で警戒します。",
          "wifiArmingHelp": "{name} は、自宅の Wi-Fi から離れたときに報告します。RUBISE が、世帯のすべての確認を行って判断し、適用します。",
          "wifiOnlyWarning": "Wi-Fi は、ルーターの再起動や電波の弱さなど、さまざまな理由で切れることがあります。Wi-Fi のみの場合、猶予時間が唯一の保護になります。",
          "householdHelp": "RUBISE が追跡している他の誰かが在宅している間は、外出のルールでは警戒しません。ルールで監視しているすべての人と、ここでチェックを入れた人が対象になります。"
        },
        "pausedAbsent": "一時停止中: 不在"
      },
      "operationalStates": {
        "active": "準備完了",
        "suspended": "停止中",
        "needs_attention": "要確認",
        "invalid": "無効"
      },
      "issues": {
        "invalid_name": "名前が無効です",
        "invalid_alarm_action": "アラームアクションが無効です",
        "days_required": "曜日を一つ以上選択してください",
        "action_target_removed": "アクションの対象が削除されました",
        "invalid_time": "スケジュールされた時刻が無効です",
        "approval_schedule_changed": "スケジュールの変更により承認が取り消されました",
        "recipe_changed_while_suspended": "停止中にレシピが変更されました",
        "approval_required": "管理者の承認が必要です",
        "approval_revoked": "管理者の承認が取り消されました",
        "action_target_purged": "アクションの対象が完全に削除されました",
        "invalid_timezone": "タイムゾーンが有効な IANA タイムゾーンではありません",
        "scheduled_disarm_not_allowed": "スケジュールによる解除は、明示的に許可されていません",
        "legacy_pin_migration_review_required": "以前に保存された PINコードの権限を削除したため、確認が必要です",
        "action_required": "アクションを一つ以上追加してください",
        "invalid_start_time": "開始時刻が無効です",
        "action_target_disabled": "アクションの対象が無効です",
        "invalid_mode_filter": "アラームモードの制限が無効です",
        "id_required": "レシピの識別子がありません",
        "invalid_trigger_state": "トリガー状態の 1 つが対応していません",
        "invalid_action": "アクションの定義が無効です",
        "trigger_states_required": "アラームの状態またはセンサーアラートのルールを一つ以上選択してください",
        "invalid_json_payload": "アクションのデータが有効な JSON ではありません",
        "json_payload_must_be_object": "アクションのデータは JSON オブジェクトにしてください",
        "invalid_event_action": "カスタムイベントのアクションが無効です",
        "invalid_service_action": "Home Assistant のサービスアクションが無効です",
        "too_many_actions": "レシピに含まれるアクションが多すぎます",
        "action_payload_too_large": "アクションのデータがサイズの上限を超えています",
        "no_end_action": "終了時刻には、明示的な終了アクションが必要です",
        "missing_event_type": "カスタムイベント名がないか、無効です",
        "manual_action_acknowledgement_required": "互換用のアクションには、管理者の確認が必要です",
        "invalid_days": "曜日が無効",
        "invalid_delay_seconds": "遅延が無効",
        "invalid_cooldown_seconds": "再実行間隔が無効",
        "invalid_date_range": "日付の範囲が無効",
        "invalid_time_window": "時間帯が無効",
        "invalid_random_offset": "ランダムなずれが無効",
        "invalid_recurrence": "繰り返し設定が無効",
        "nobody_home_requires_arm": "全員不在の確認は警戒専用です",
        "invalid_sensor_alert_rule_ids": "リンクされたセンサーアラートのルールが無効です",
        "too_many_sensor_alert_rules": "センサーアラートのルールは最大 16 件までリンクできます"
      },
      "confirmDelete": "{{name}} を削除しますか?実行時の状態も削除されます。",
      "testUnnamedRecipe": "このレシピ",
      "testLiveConfirm": "これは {{name}} のライブテストで、実際のアクション {{count}} 件を実行します。接続された機器が動作したり、アラームの状態が変わったりする場合があります。続行しますか?",
      "time": {
        "automaticTimezone": "Home Assistant の時刻を自動的に使用します({{timezone}})。タイムゾーンや12時間/24時間表示の変更は、このスケジュールを編集しなくても反映されます。"
      },
      "dateRange": {
        "from": "開始",
        "to": "終了",
        "label": "期間を限定",
        "badge": "{{start}} – {{end}}",
        "help": "この期間内でのみ実行され、その後は自動的にオフになります。"
      },
      "results": {
        "skipped_by_user": "スキップ",
        "cooldown_active": "再実行間隔",
        "household_home": "誰かが在宅でした",
        "householdHomeNamed": "{{name}} が在宅でした",
        "outside_schedule": "曜日または時間の範囲外",
        "mode_filter_inactive": "アラームのモードが一致しませんでした",
        "missed_while_offline": "Home Assistant がオフラインの間に実行されませんでした",
        "household_unavailable": "世帯の在宅状況を取得できませんでした",
        "state_changed_during_delay": "遅延中にアラームの状態が変わりました",
        "household_unknown": "世帯メンバーの所在が不明でした",
        "action_target_not_registered": "デバイスが「デバイス → アラームアクション」に追加されていません",
        "action_target_unavailable": "デバイスが利用できません",
        "action_capability_changed": "デバイスがこのアクションにもう対応していません",
        "action_confirmation_required": "このアクションはレシピで確認が必要です",
        "action_target_excluded": "デバイスがアラームアクションから削除されました",
        "action_validation_failed": "アクションの設定がデバイスに適していません",
        "incomplete_action": "アクションが未完成です",
        "service_call_timeout": "Home Assistant が時間内にアクションを確認しませんでした"
      },
      "repeat": {
        "once": "一度のみ",
        "date": "日付",
        "label": "繰り返し",
        "weekly": "毎週",
        "onceOn": "{{date}} に一度",
        "dateRequired": "実行する日付を選択してください。",
        "onceHelp": "この日付に一度実行され、その後は自動的にオフになります。あとでもう一度有効にできます。"
      },
      "runOnce": {
        "rearm": "もう一度オンにする",
        "badge": "一度のみ実行",
        "label": "一度実行したらオフにする",
        "help": "次回の実行が成功すると、自動的にオフになります。もう一度使うには、再度有効にしてください。"
      },
      "skip": {
        "undo": "スキップを取り消す",
        "skipNext": "次回の実行をスキップ",
        "skipping": "{{date}} をスキップ中"
      },
      "nobodyHome": {
        "badge": "全員不在",
        "label": "誰も在宅していないときのみ",
        "help": "スマートフォンの外出検知の世帯を使います。設定がない場合は、Home Assistant のすべての人物が対象です。誰かが在宅している場合や、在宅状況を確認できない場合は、警戒しません。"
      },
      "randomOffset": {
        "badge": "ランダム ±{{minutes}} 分",
        "label": "ランダムなずれ(分)",
        "help": "開始と終了の時刻を、毎日異なる分数で最大この分数だけずらし、自動化されているように見えないようにします。0 でオフになります。"
      },
      "reactionLimits": {
        "title": "反応するタイミング",
        "delay": "遅延(秒)",
        "delayBadge": "{{seconds}} 秒後",
        "cooldown": "再実行間隔(分)",
        "mode": "次の警戒モードのときのみ",
        "cooldownBadge": "再実行間隔 {{minutes}} 分",
        "window": "この時間帯のみ",
        "windowHelp": "範囲は日付をまたいでもかまいません。",
        "modeHelp": "アラームが警戒されたモードを確認します。",
        "delayHelp": "遅延を設定すると、遅延の終了時にアラームがまだ同じ状態の場合にのみ、アクションが実行されます。",
        "sensorAlertNote": "センサーアラートの場合、モードはアラームの現在のモードを指し、「解除時のみ」はアラームが解除されている間に一致します。遅延後、反応がまだオンで、ルールにリンクされたままであれば、アクションが実行されます。"
      },
      "errors": {
        "invalid_recurrence": "有効な繰り返し設定を選択してください。",
        "no_next_run": "スキップできる今後の実行はありません。",
        "date_range_in_past": "その日付の範囲はすでに終了しています。",
        "invalid_delay_seconds": "遅延は 0〜3600 秒にしてください。",
        "invalid_time_window": "開始時刻と終了時刻は異なる時刻を選択してください。",
        "once_date_in_past": "その日時はすでに過ぎています。",
        "invalid_cooldown_seconds": "再実行間隔は 0〜1440 分にしてください。",
        "invalid_random_offset": "ランダムなずれは 0〜60 分にしてください。",
        "invalid_date_range": "開始日は終了日以前の日付を選択してください。",
        "scheduler_unavailable": "スケジューラーはまだ起動していません。しばらくしてからもう一度お試しください。",
        "nobody_home_requires_arm": "「誰も在宅していないときのみ」は、警戒専用です。",
        "smart_arm_rule_revision_conflict": "このルールは、RUBISE アプリなど別の場所で変更されました。再読み込みして、もう一度お試しください。",
        "tag_is_personal": "これは誰かの個人用タグなので、アクションは実行できません。",
        "tag_already_used": "この一覧の別のタグがすでに使用しています。",
        "tag_not_in_home_assistant": "このタグはHome Assistantにもうありません。",
        "alarm_step_not_allowed": "アラームの動作は、アクションではなく「アラーム」で選んでください。"
      },
      "tags": {
        "help": "スマートフォンかアラームパネルでタグをスキャンして使います。タグでは誰がスキャンしたかを証明できないため、警戒解除のときは「警戒解除」ボタンと同じ確認を行います。",
        "empty": "タグはまだありません。玄関、ベッドサイド、ガレージ用に追加してみましょう。",
        "add": "新しいタグ",
        "neverUsed": "未使用",
        "lastUsed": "最終使用：{{details}}",
        "alarmNone": "そのままにする",
        "alarmSwitch": "オフなら警戒、オンなら警戒解除",
        "alarmMode": "このモードで警戒",
        "actionsAfterAlarm": "アラームがリクエストを受け付けた後に実行される、任意のアクションです。",
        "homeAssistant": "Home Assistantのオートメーションも開始",
        "homeAssistantHelp": "オートメーションで使えるように、この名前のタグがHome Assistantに追加されます。",
        "who": "使える人",
        "onPanel": "アラームパネルでは",
        "ask": "誰かを確認する",
        "anyone": "誰でも",
        "onPanelHelp": "警戒と警戒解除には、必ずPINか個人用タグが必要です。",
        "anyoneWarning": "パネルの前にいる人なら誰でもこれらのアクションを実行できます。その中には、何かを開けるものやスクリプトを実行するものがあります。",
        "people": "この人のみ",
        "devices": "このデバイスのみ",
        "noneIsAll": "何も選ばなければ、すべて許可されます。",
        "when": "使える時間",
        "onlyBetween": "この時間帯のみ",
        "ends": "指定日の後に停止",
        "lastDay": "最終日",
        "pause": "スキャンの間隔（秒）",
        "link": "タグ",
        "linkRubise": "RUBISEのシールまたはラベル",
        "linkScanned": "すでに持っていたシールまたはコード",
        "linkHomeAssistant": "Home Assistantのタグ「{{name}}」",
        "replace": "なくしたタグを交換",
        "replaceBody": "保存すると、古いシールやラベルは使えなくなります。その後、新しいものを書き込むか印刷してください。",
        "label": "シールとラベル",
        "nothing": "アクションを追加するか、アラームの動作を選んでください。",
        "start": {
          "title": "ひな形から始める",
          "good_night": "おやすみ",
          "leaving": "外出",
          "home": "ただいま",
          "lights": "照明",
          "garage": "ガレージ"
        },
        "nextScan": "次のスキャン",
        "nextScanHelp": "ここにアクションを追加すると、タグの動作が交互に切り替わります。1回目のスキャンで上のアクション、次のスキャンでこちらを実行します。",
        "whenDisarming": "警戒解除のとき",
        "whenDisarmingHelp": "空のままにすると、警戒するときと同じアクションを実行します。",
        "notify": "使用時に管理者へ知らせる",
        "notifyHelp": "タグの名前、使った人、場所が管理者のスマートフォンに通知されます。",
        "readers": "次のリーダーでも使う",
        "readersHelp": "警戒、警戒解除、何かを開ける操作、または本人確認を行うタグの場合は、続けて同じリーダーで本人のタグまたは指をスキャンします。",
        "labelHelp": "このコードを印刷して、使う場所に貼ってください。NFCシールに書き込む場合は、アプリの「ツール」>「タグ」でタグを開いてください。",
        "personalNote": "誰なのかを示すタグは、認証情報マネージャーにあります。",
        "openCredentialManager": "認証情報マネージャーを開く"
      }
    },
    "system": {
      "statistics": "統計",
      "sensors": "センサー",
      "zones": "ゾーン",
      "alertRules": "アラートルール",
      "users": "ユーザー",
      "uiSettings": "UI設定",
      "panelLanguage": "パネルの言語",
      "panelLanguageHelp": "RUBISE Home Alarm とアラーム履歴のパネルに適用されます。通知デバイスは、それぞれの言語のままです。",
      "ui": {
        "clockFormat": {
          "label": "時計の形式",
          "description": "RUBISE Home Alarm のパネルでの時刻の表示方法を設定します。スケジュールの実行は、引き続き Home Assistant のローカル時刻を使用します。",
          "options": {
            "auto": "自動",
            "24h": "24時間",
            "12h": "12時間"
          }
        }
      },
      "historyAppearance": {
        "title": "アラーム履歴の外観",
        "description": "ネイティブのアラーム履歴パネルで使用するカラーテーマを選択します。ライトモードとダークモードは、アラーム履歴の中で引き続き動的に切り替わります。",
        "theme": {
          "label": "アラーム履歴のテーマ",
          "description": "ネイティブのアラーム履歴パネルの色と視覚効果のみを設定します。",
          "options": {
            "blue": "ブルー / 既定",
            "noir": "ノワール",
            "red": "レッド",
            "gold": "ゴールド",
            "green": "グリーン",
            "pink": "ピンク",
            "barebones": "ベアボーン"
          },
          "optionDescriptions": {
            "blue": "ブルーとインディゴのダークパレットと、シアンのライトパレットを使った、RUBISE の既定のブルーのテーマです。",
            "noir": "色味を最小限に抑えた、ブラックとグレースケールのパレットです。",
            "red": "ワインレッドのダークパレットと、スカーレットレッドのライトパレットです。",
            "gold": "ハニーゴールドのダークパレットと、ゴールデンイエローのライトパレットです。",
            "green": "エメラルドの森のダークパレットと、ライムグリーンのライトパレットです。",
            "pink": "ラズベリーピンクのダークパレットと、ストロベリーピンクのライトパレットです。",
            "barebones": "ライトとダークのパレットをそろえつつ、影、光彩、ぼかし、グラデーション、アニメーションを抑えた高速モードです。動作の遅いブラウザーや壁掛けパネル向けです。"
          }
        },
        "themeUiElements": {
          "label": "テーマのイベントの色",
          "description": "イベントカテゴリの操作に、おなじみの色を使うか、選択した履歴のテーマに合わせるかを選択します。",
          "options": {
            "semantic": "イベントの色を維持",
            "themed": "選択したテーマに合わせる"
          },
          "optionDescriptions": {
            "semantic": "アラームの作動、作動したセンサー、センサーのイベント、警戒/解除の操作は、おなじみのカテゴリの色を維持します。",
            "themed": "イベントの操作が、選択したテーマに合わせて変わり、統一感のある見た目になります。"
          }
        },
        "note": "これはアラーム履歴パネルのみを変更します。メインの設定パネルや Home Assistant のテーマは変更されません。"
      },
      "hideDisabledArmModes": "無効な警戒モードを非表示",
      "hideDisabledArmModesHelp": "概要パネルには、有効なモードのみを表示します",
      "sidebarPanels": "サイドバーのパネル",
      "configurationPanel": "RUBISE Home Alarm の設定パネル",
      "configurationPanelHelp": "設定 > デバイスとサービス > RUBISE Home Alarm > 設定 から切り替えます",
      "alarmHistoryPanel": "アラーム履歴パネル",
      "reloadIntegrationHelp": "変更を適用するには、インテグレーションを再読み込みしてください",
      "reloadIntegration": "インテグレーションを再読み込み",
      "reloadPanelVisibility": "パネルの表示の変更を適用(ページが更新されます)",
      "integratedRfBridge": "統合 RF Bridge",
      "integratedRfBridgeEnabled": "統合 RF Bridge を有効にする",
      "integratedRfBridgeEnabledHelp": "内部のペアリング、取り込み、RF レジストリのランタイムをオンにします。",
      "consumeExternalRfBridgeEvents": "外部 RF イベントの取り込みは終了しました",
      "consumeExternalRfBridgeEventsHelp": "RUBISE は、外部から発火された rf_bridge_* イベントを、もう処理しません。",
      "emitCompatRfBridgeEvents": "外部互換イベントを出力",
      "emitCompatRfBridgeEventsHelp": "検証済みの統合 RF のアクティビティを、オートメーションや他のインテグレーション向けに、ドキュメント化された rf_bridge_* イベントとして公開します。",
      "createRfBinarySensors": "RF バイナリセンサーのエンティティを作成",
      "createRfBinarySensorsHelp": "統合 RF センサーを、Home Assistant の binary_sensor エンティティとして公開します。",
      "pairingWindowSeconds": "ペアリングの受付時間(秒)",
      "pairingWindowSecondsHelp": "猶予時間に入る前に、学習の受付が開いている時間です。",
      "pairingSafetyEnabled": "ペアリングの安全ウィンドウを有効にする",
      "pairingSafetyEnabledHelp": "メインのペアリングの受付が閉じた後に、遅れて届くバーストを短い猶予時間で受け付けます。",
      "pairingSafetySeconds": "ペアリングの安全ウィンドウ(秒)",
      "pairingSafetySecondsHelp": "メインの学習の受付の後に、遅れて届くバーストを受け付ける猶予時間の長さです。",
      "maxStoredBursts": "保存するバーストの最大数",
      "maxStoredBurstsHelp": "診断とインポートの文脈のために保持するバーストのバッファーの上限を設定します。",
      "integratedRuntime": "統合ランタイム",
      "standaloneCompatRuntime": "終了した外部取り込みのランタイム",
      "pairedRfSensors": "ペアリング済みの RF センサー",
      "storedBursts": "保存済みのバースト",
      "externalPlatforms": {
        "title": "外部プラットフォーム",
        "alarmEntity": "アラームエンティティ",
        "pinPolicy": "外部プラットフォームの PINコードのポリシー",
        "pinPolicyHelp": "HomeKit、Google Home、その他の外部プラットフォームでの、Home Assistant の alarm_control_panel サービス呼び出しの動作を設定します。",
        "codeRequiredForArming": "警戒にコードが必要",
        "enabledModes": "有効なモード",
        "configureInHomeAssistant": "HomeKit と Google Home は、ここではなく Home Assistant で設定してください。",
        "noPinWarning": "外部プラットフォームで、PINコードなしの解除が有効になっています。Home Assistant、音声アシスタント、ネットワークが完全に信頼できる場合にのみ使用してください。",
        "policies": {
          "armWithoutPin": "PINコードなしで警戒、PINコードで解除",
          "alwaysRequirePin": "常に PINコードを要求",
          "noPinRequired": "PINコードなしでの警戒と解除を許可"
        }
      },
      "systemInfo": "システム情報",
      "haVersion": "Home Assistant のバージョン",
      "alarmState": "アラームの状態",
      "integration": "インテグレーション",
      "alwaysOn": "オン",
      "officialLanguages": "公式の言語",
      "funStyles": "お遊びスタイル",
      "selectedLanguage": "選択中の言語: {{language}}",
      "description": "説明: {{description}}",
      "panelTabs": {
        "title": "パネルのタブ",
        "description": "上部のナビゲーションに表示する設定のタブを選択します。タブを非表示にしても、その機能が無効になったり、設定が削除されたりすることはありません。",
        "alwaysVisible": "常に表示",
        "showAll": "すべて表示",
        "hideIntegrationManagers": "インテグレーションのマネージャーを非表示",
        "errorCannotHideAll": "設定可能なタブを、少なくとも一つは表示したままにする必要があります。",
        "errorInvalidTabs": "一つ以上のタブIDが無効です。"
      },
      "smartCardSetup": {
        "title": "スマート RUBISE Home Alarm カード",
        "description": "Home Assistant のダッシュボードに、新しい RUBISE のアラームカードを設定します。Home Assistant の既定のアラームエンティティは、バックグラウンドで引き続き動作します。",
        "profile": {
          "expert": {
            "title": "エキスパート",
            "description": "カードの登録のみを行います。ダッシュボードを自分で編集したい場合に最適です。",
            "action": "エキスパートのセットアップを適用"
          },
          "recommended": {
            "title": "推奨",
            "description": "RUBISE のカードを概要に追加し、対応している場合は Home Assistant の既定のアラームカードを非表示にします。",
            "action": "推奨のセットアップを適用"
          },
          "compatibility": {
            "title": "互換性",
            "description": "RUBISE のカードを追加しつつ、Home Assistant の既定のアラームカードも表示したままにします。",
            "action": "互換性のセットアップを適用"
          }
        },
        "resource": {
          "title": "カードのリソース",
          "register": "スマートカードのリソースを登録",
          "installed": "インストール済み",
          "missing": "なし",
          "needsReload": "再読み込みが必要",
          "manualRequired": "手動のセットアップが必要",
          "unknown": "不明"
        },
        "dashboard": {
          "title": "ダッシュボードのカード",
          "add": "RUBISE スマートカードを概要に追加",
          "remove": "RUBISE が作成したカードを削除",
          "added": "追加済み",
          "notAdded": "未追加",
          "alreadyExists": "すでに存在します",
          "manualRequired": "手動のセットアップが必要",
          "target": "対象のダッシュボード",
          "unknown": "不明"
        },
        "defaultCard": {
          "title": "Home Assistant の既定のアラームカード",
          "hide": "Home Assistant の既定のアラームカードを非表示",
          "show": "Home Assistant の既定のアラームカードを表示",
          "visible": "表示中",
          "hidden": "非表示",
          "notSupported": "未対応",
          "manualRequired": "手動のセットアップが必要",
          "unknown": "不明",
          "description": "アラームのエンティティ、オートメーション、サービス、履歴は引き続き動作しますが、対応している場合は、自動生成の概要ダッシュボードから既定のカードを非表示にします。"
        },
        "actions": {
          "check": "セットアップを確認",
          "copyYaml": "手動用のカードの YAML をコピー",
          "copyResource": "リソースのURLをコピー",
          "copied": "コピーしました",
          "openHelp": "セットアップのヘルプを開く"
        },
        "manual": {
          "title": "手動セットアップ",
          "description": "Home Assistant がダッシュボードを安全に自動更新できない場合は、これらの詳細を使用してください。"
        },
        "result": {
          "applied": "スマートカードのセットアップを適用しました。",
          "expertApplied": "エキスパートのスマートカードのセットアップを適用しました。",
          "recommendedApplied": "推奨のスマートカードのセットアップを適用しました。",
          "compatibilityApplied": "互換性のスマートカードのセットアップを適用しました。",
          "resourceRegistered": "スマートカードのリソースを登録しました。",
          "cardAdded": "RUBISE のカードを概要に追加しました。",
          "cardRemoved": "RUBISE が作成したカードを削除しました。",
          "defaultHidden": "Home Assistant の既定のアラームカードを非表示にしました。",
          "defaultShown": "Home Assistant の既定のアラームカードを表示しました。",
          "noDuplicate": "RUBISE Home Alarm のカードは、このダッシュボードにすでに存在します。",
          "notManaged": "このカードは RUBISE が作成したものではないため、自動的には削除されません。",
          "manualFallback": "自動のセットアップはできませんでした。カードは手動で追加できます。",
          "notSafe": "このダッシュボードを安全に変更できなかったため、自動の変更は行われませんでした。",
          "reloadRequired": "登録済み",
          "copied": "コピーしました",
          "copyFailed": "コピーに失敗しました。",
          "statusFailed": "セットアップの状態を確認できませんでした。",
          "actionFailed": "スマートカードのセットアップ操作に失敗しました。",
          "ok": "完了しました。",
          "registered": "スマートカードのリソースを登録しました。",
          "updated": "スマートカードのリソースを更新しました。",
          "removed": "RUBISE が作成したカードを削除しました。",
          "hidden": "Home Assistant の既定のアラームカードを非表示にしました。",
          "visible": "Home Assistant の既定のアラームカードを表示しました。",
          "notFound": "RUBISE が作成したカードは見つかりませんでした。",
          "addFailed": "RUBISE のカードを自動で追加できませんでした。",
          "manualRequired": "手動のセットアップが必要です。",
          "targetViewMissing": "対象のダッシュボードのビューが見つかりませんでした。",
          "entityNotFound": "エンティティレジストリに、アラームエンティティが見つかりませんでした。",
          "notManagedOrEdited": "RUBISE が作成したカードは、編集されたか確認できなかったため、自動では削除されませんでした。",
          "defaultNotHiddenCardMissing": "先に RUBISE のカードを確認できなかったため、既定のカードは非表示になりませんでした。",
          "invalidProfile": "不明なスマートカードのセットアッププロファイルです。"
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "アラームカード",
          "description": "専用のアラームカードタブから、RUBISE のアラームカードとダッシュボードのセットアップをカスタマイズします。",
          "open": "アラームカードを開く"
        }
      },
      "guidedSetup": {
        "title": "ガイド付きセットアップ",
        "heading": "ガイド付きアラームセットアップを実行",
        "description": "アラームの基本セットアップのチェックリスト(ユーザー、ゾーン、センサー、警戒モード、通知、アクションの対象、履歴、スマートアラームカード)を、いつでも確認できます。",
        "run": "ガイド付きセットアップを実行",
        "lastCompleted": "最終完了: {{time}}",
        "never": "なし"
      },
      "warnings": {
        "title": "警告",
        "phoneDepartureReliability": "スマートフォンの外出による警戒の信頼性に関する警告",
        "phoneDepartureReliabilityHelp": "スマートフォンの外出による警戒のページで非表示にした黄色のセットアップ警告を、再び表示します。",
        "showPhoneDepartureReliabilityAgain": "警告を再表示"
      },
      "storageHealth": {
        "status": "ステータス",
        "needsAttention": "要確認",
        "valid": "有効",
        "schema": "スキーマ",
        "issues": "問題",
        "validate": "今すぐ検証",
        "notCommitted": "未確定",
        "title": "ストレージの状態",
        "classification": "分類",
        "lastMigration": "最後のレガシーブリッジ",
        "committed": "確定および検証済み",
        "openRecovery": "バックアップと復旧を開く",
        "downloadDiagnostics": "安全な診断情報をダウンロード",
        "loadFailed": "ストレージの状態は一時的に利用できません。",
        "description": "RUBISE のライブストレージの読み取り専用の検証です。検証によって、データが書き換えられたり、リセットされたり、移行されたりすることはありません。",
        "recommended": "推奨",
        "categories": {
          "access": "ストレージへのアクセス",
          "integrity": "ストレージの整合性",
          "general": "ストレージの検証",
          "schema": "スキーマまたは移行",
          "orphaned": "孤立した、またはレガシーのデータ"
        },
        "unknownIssue": "RUBISE が、確認が必要なストレージの状態を検出しました。",
        "guidance": {
          "access": "Home Assistant のストレージの権限と空きディスク容量を確認してから、もう一度検証してください。",
          "orphaned": "廃止する前に、その項目を確認してください。名前だけを根拠に、ライブストレージを削除しないでください。",
          "schema": "バックアップを作成してから、ストレージを変更または廃止する前に、移行の診断を確認してください。",
          "integrity": "安全な診断情報をダウンロードし、検証が失敗し続ける場合は、問題のないバックアップを復元してください。",
          "general": "ストレージを変更する前に、安全な診断情報をダウンロードし、検証の詳細を確認してください。"
        },
        "retained": "保持中",
        "notPresent": "なし",
        "layout": "ストレージのレイアウト",
        "migrationRecovery": "移行前の復旧",
        "removeMigrationRecovery": "移行の復旧データを削除",
        "removeRecoveryFailed": "移行の復旧コピーを削除できませんでした。",
        "removeRecoveryPrompt": "保持されている移行前の復旧コピーを完全に削除するには、REMOVE MIGRATION RECOVERY と入力してください。",
        "recoverAlarmState": "アラームの状態を復旧",
        "recoverAlarmStateHelp": "アラームは警戒への移行中です。これにより、タイマーが再開されるか、期限切れの移行が完了します。期限より前に警戒されることはありません。",
        "transitionRecoveryFailed": "アラームの状態を復旧できませんでした。"
      },
      "navigation": {
        "interface": "インターフェース",
        "label": "システムのセクション",
        "activitySaving": "アクティビティと保存",
        "securityRecovery": "セキュリティと復旧",
        "systemDiagnostics": "システムと診断"
      },
      "help": {
        "title": "システム設定のガイド",
        "description": "インターフェースの操作は、表示のみを変更します。保存とプラットフォームの操作は、バックグラウンドの動作に影響します。セキュリティと復旧には、保護された管理、バックアップ、ストレージの検証、監査記録が含まれます。診断には、セットアップと実行時の情報が含まれます。RF Bridge の設定は、RF Bridge タブに移動しました。"
      },
      "subtitle": "インターフェースの設定、アクティビティと保存、セキュリティと復旧、診断ツールを整理します。",
      "sync": {
        "status": "ステータス",
        "copyDiagnostics": "安全な診断情報をコピー",
        "copied": "コピーしました",
        "online": "オンライン",
        "offline": "オフライン",
        "states": {
          "offline": "オフライン",
          "synchronized": "同期済み",
          "reconciling": "同期中",
          "conflict": "確認が必要",
          "stale": "リビジョンの確認が必要",
          "error": "同期エラー"
        },
        "connection": "接続",
        "notAvailable": "利用不可",
        "reconcileNow": "今すぐ同期",
        "keepLocal": "ローカルの編集内容を保持",
        "lastChecked": "最後のリビジョン確認",
        "lastReconciled": "最後の照合",
        "title": "パネルの同期",
        "revision": "設定のリビジョン",
        "conflictTitle": "外部での変更を検出しました",
        "discardLocal": "ローカルの編集内容を破棄して同期",
        "copyFailed": "同期の診断情報をコピーできませんでした。",
        "conflictDescription": "このパネルには、保存されていない編集内容があります。「ローカルの編集内容を保持」を選ぶと、それらが新しいサーバーの設定に適用し直されます。「破棄」を選ぶと、削除されます。",
        "description": "パネルを再読み込みしたり、ローカルの編集内容を破棄したりせずに、設定とライブのアラームの状態を最新に保ちます。"
      },
      "appAccess": {
        "label": "RUBISE アプリからのアクセス",
        "help": "有効な個人用スマートフォンの RUBISE 管理者プロファイルのみが、設定とアラーム履歴を開けます。",
        "allowUsers": "ユーザープロファイルが設定を開くことを許可",
        "usersHelp": "管理者は両方のパネルを開けます。有効な個人用スマートフォンのユーザーは、設定を開けます。ゲストは一切アクセスできません。",
        "configLockRecommendation": "これにより、設定へのフルアクセスが許可されます。変更を保護するため、設定ロックの使用をお勧めします。ゲストは一切アクセスできません。",
        "allowUsersHistory": "ユーザープロファイルがアラーム履歴を開くことを許可",
        "historyUsersHelp": "アラーム履歴が有効である必要があります。設定へのアクセスとは別です。ゲストはアクセスできません。",
        "options": {
          "all": "直接アクセス",
          "elevation": "確認が必要",
          "disabled": "許可しない"
        },
        "optionDescriptions": {
          "all": "許可されたプロファイルは、直接開けます。",
          "elevation": "スマートフォンのロック解除または管理者のPINコードで確認します。",
          "disabled": "許可しない"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "復元の前",
          "manual": "手動のスナップショット",
          "recovery": "復旧スナップショット",
          "pre_import": "インポートの前",
          "scheduled": "スケジュールされたスナップショット"
        }
      },
      "pushServices": {
        "title": "プッシュサービス",
        "description": "RUBISE が Home Assistant に接続されていないときに、クラウドのアラートがスマートフォンに届く方法です。各スマートフォンが、設定 > 詳細設定 > 送信の準備状況 > プッシュサービスで選択します。アラートは、どのサービスを経由しても、エンドツーエンドで暗号化されます。",
        "saved": "保存しました。スマートフォンで、このホームの Firebase プロジェクトを選択できるようになりました。",
        "removed": "削除しました。これを使用しているスマートフォンは、別のサービスを選択するまで「ローカルのみ」に切り替わります。",
        "updated": "更新しました。",
        "service": {
          "rubiseCloud": "RUBISE クラウド",
          "homeFirebase": "このホームの Firebase プロジェクト",
          "unifiedpush": "UnifiedPush",
          "localOnly": "ローカルのみ"
        },
        "homeFirebase": {
          "title": "このホームの Firebase プロジェクト",
          "description": "Home Assistant は、RUBISE のゲートウェイを介さず、ご自身の Firebase プロジェクトを通じてアラートを送信します。経路には引き続き Google が含まれます。",
          "project": "プロジェクト",
          "sender": "送信者",
          "remove": "削除",
          "keyWarning": "サービスアカウントのキーは、お使いのプロジェクトとして通知を送信できます。Home Assistant は非公開で保持し、再表示したり、バックアップに含めたりすることはありません。",
          "keyFile": "サービスアカウントのキー(JSON)",
          "clientFile": "google-services.json",
          "save": "このプロジェクトを使用"
        },
        "unifiedpush": {
          "title": "UnifiedPush を許可",
          "description": "スマートフォンで ntfy などの UnifiedPush ディストリビューターを使用でき、アラートが Google のサービスを経由しなくなります。そのアドレスは https を使用する必要があります。"
        },
        "phones": {
          "title": "スマートフォン",
          "unavailable": "このホームでは利用できません"
        },
        "errors": {
          "projectMismatch": "二つのファイルは、異なる Firebase プロジェクトのものです。",
          "keyInvalid": "これは Firebase のサービスアカウントのキーファイルではありません。",
          "clientInvalid": "その google-services.json には、eu.rubise.homealarm の Android アプリがありません。",
          "keyRefused": "Google がこのキーを拒否しました。キーがまだ有効で、Firebase Cloud Messaging で送信できることを確認してください。",
          "googleUnreachable": "Google でこのキーを確認できなかったため、何も変更されていません。Home Assistant のインターネット接続を確認して、もう一度お試しください。",
          "failed": "プッシュサービスを変更できませんでした。もう一度お試しください。",
          "filesRequired": "両方のファイルを選択してください。",
          "fileTooLarge": "これらのファイルが 64 KB を超えることはありません。",
          "notJson": "いずれかのファイルが有効な JSON ではありません。"
        }
      },
      "safetyDisclaimer": "安全に関する注意事項",
      "disclaimerAccepted": "{{date}} に同意済み（バージョン {{version}}）",
      "disclaimerNotAccepted": "未同意です。設定 › 修復 で確認してください"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "統合 RF センサー、ペアリング、診断",
      "disabledNotice": "統合 RF Bridge は無効です。ここでレジストリのデータと診断は確認できますが、RF Bridge の設定で有効にするまで、ペアリングとライブの取り込みの操作はブロックされます。",
      "refreshed": "RF Bridge のデータを更新しました。",
      "views": {
        "overview": "概要",
        "pairing": "ペアリング",
        "sensors": "センサー",
        "importExport": "インポート / エクスポート",
        "diagnostics": "診断",
        "help": "ヘルプ",
        "settings": "設定"
      },
      "navSections": "RF Bridge のセクション",
      "startPairing": "ペアリングを開始",
      "refreshSensors": "センサーを更新",
      "exportSensors": "センサーをエクスポート",
      "downloadDiagnostics": "診断情報をダウンロード",
      "openLiveView": "ライブ表示を開く",
      "notices": {
        "liveOpened": "ライブのセンサーアクティビティを開きました。",
        "liveEnabled": "ライブのセンサーアクティビティを有効にしました。",
        "livePaused": "ライブのセンサーアクティビティを一時停止しました。",
        "liveClosed": "ライブのセンサーアクティビティを閉じました。",
        "liveRefreshed": "ライブのセンサーアクティビティを更新しました。",
        "pairingStarted": "ペアリングの受付を開始しました{{suffix}}。",
        "manualCreated": "手動のセンサーを {{sensorId}} として作成しました。",
        "metadataUpdated": "センサーのメタデータを更新しました。",
        "resetDone": "{{name}} をモード {{mode}} でリセットしました。",
        "codesUpdated": "コードを更新しました。",
        "codesUpdatedResetRecommended": "コードを更新しました。シグネチャが大きく変わる場合は、学習のリセットをお勧めします。",
        "importFileLoaded": "インポートファイル {{name}} を読み込みました。適用する前に検証してください。",
        "invalidJson": "選択したファイルは有効な JSON ではありません。",
        "chooseImportFile": "先にインポートファイルを選択してください。",
        "importPreviewUpdated": "インポートのプレビューを更新しました。",
        "importComplete": "インポートが完了しました。追加: {{added}} 件、置き換え: {{replaced}} 件、スキップ: {{skipped}} 件。",
        "noExistingSignatureMatch": "一致する既存のシグネチャはありません",
        "exactSignatureMatch": "完全に同じシグネチャがすでに存在します{{suffix}}",
        "overlappingSignatureMatch": "一部が重なるシグネチャが存在します{{suffix}}",
        "onSensor": " ({{name}})",
        "anomalyUpdated": "異常を更新しました。",
        "anomaliesDismissed": "異常を却下しました。",
        "guidedPairingSaved": "ガイド付きペアリングで {{sensorId}} を保存しました。"
      },
      "confirm": {
        "deletedNotice": "{{name}} を RF Bridge から削除しました。後で復元できます。",
        "resetLearningTitle": "学習をリセット",
        "resetLearningAndOverrideTitle": "学習をリセットして上書きを解除",
        "resetLearningMessage": "所有者とユーザーの種類は保持されますが、学習した実行時の状態は消去されます。",
        "resetLearningAndOverrideMessage": "所有者は保持されますが、学習した実行時の状態とユーザーの種類の上書きは消去されます。",
        "deleteSensorTitle": "センサーを削除",
        "deleteSensorMessage": "{{name}} を削除しますか?ペアリング済みのセンサーと、学習したモデルが削除されます。",
        "editCodesTitle": "ペアリング済みのコードを編集",
        "editCodesMessage": "ペアリング済みのコードを変更すると、認識が壊れたり、学習した動作が無効になったりすることがあり、学習のリセットが必要になる場合があります。",
        "editCodesAcknowledge": "認識が壊れる可能性があることを理解しました",
        "fullReplaceTitle": "すべて置き換えるインポート",
        "fullReplaceMessage": "現在のセンサーのセットが、インポートしたセンサーに置き換えられます。",
        "replaceAll": "すべて置き換え",
        "replaceAllTyped": "すべて置き換え",
        "currentSensors": "現在のセンサー: {{count}} 件",
        "incomingSensors": "受信するセンサー: {{count}} 件",
        "replaceConflictsTitle": "競合するセンサーを置き換え",
        "replaceConflictsMessage": "インポート内容と一部が重なるシグネチャを持つ既存のセンサーを、上書きする可能性があります。",
        "applyImport": "インポートを適用",
        "sensorId": "センサーID: {{id}}",
        "type": "種類: {{type}}",
        "signature": "シグネチャ: {{signature}}",
        "currentSignature": "現在のシグネチャ: {{signature}}",
        "typeToContinue": "続行するには {{value}} と入力してください",
        "lifecycleDone": "RF センサーのライフサイクルの操作が完了しました: {{action}}。",
        "lifecycleForget": "抑制を解除",
        "lifecycleIrreversibleMessage": "この操作では、以前の RF の設定を自動的に復元することはできません。",
        "lifecyclePreviewFailed": "RF Bridge のライフサイクルのプレビューに失敗しました",
        "lifecyclePurge": "設定を完全に削除",
        "lifecycleRestore": "無効の状態で復元",
        "lifecycleRestoreMessage": "派生した RUBISE のレコードは、トリガーの権限なしで再作成されます。",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "システムの概要",
        "systemSummaryDescription": "現在の RF Bridge のインベントリと、認識のカバー範囲です。",
        "pairedSensors": "ペアリング済みのセンサー",
        "manualOverrides": "手動の上書き",
        "sensorsWithWarnings": "警告のあるセンサー",
        "pairingStatus": "ペアリングの状態",
        "pairingStatusDescription": "現在のペアリングの状態と、直近の結果です。",
        "pairingIdle": "ペアリングは待機中",
        "recentActivitySnapshot": "最近のアクティビティのスナップショット",
        "recentActivityDescription": "最新の更新で、直近に確認されたセンサーです。",
        "noRecentActivity": "最近のアクティビティのスナップショットはありません",
        "liveViewHint": "センサーのアクティビティをリアルタイムで監視するには、センサー > ライブ表示を使用してください。",
        "sensorHealth": "センサーの状態 / 警告",
        "sensorHealthDescription": "確認が必要な警告のグループとセンサーを開きます。",
        "diagnosticsHint": "高度な異常と学習の詳細は、診断で確認できます。",
        "quickActions": {
          "title": "クイックアクション",
          "description": "RF Bridge の一般的なメンテナンス操作です。",
          "pair": {
            "title": "センサーをペアリング",
            "description": "ペアリングの受付を開き、新しい RF センサーを学習します。"
          },
          "sensors": {
            "title": "センサーを確認",
            "description": "ペアリング済みの RF センサーを検索、確認、管理します。"
          },
          "importExport": {
            "title": "バックアップまたは復元",
            "description": "ペアリング済みの RF センサーをエクスポートするか、インポートファイルを検証します。"
          },
          "diagnostics": {
            "title": "診断",
            "description": "警告を確認し、RF Bridge の診断情報をダウンロードします。"
          }
        },
        "quickActionsDescription": "RF Bridge の一般的なメンテナンス操作です。",
        "remaining": "残り {{seconds}} 秒",
        "status": {
          "title": "RF Bridge の状態",
          "description": "現在の RF Bridge のインベントリと、認識のカバー範囲です。"
        },
        "runtime": "ランタイム",
        "recentActivityCount": "最近のアクティビティ",
        "warnings": {
          "title": "警告"
        },
        "recentActivity": {
          "title": "最近のアクティビティのスナップショット",
          "description": "最新の更新で、直近に確認されたセンサーです。",
          "emptyTitle": "最近のアクティビティのスナップショットはありません",
          "emptyDescription": "センサーのアクティビティをリアルタイムで監視するには、センサー > ライブ表示を使用してください。"
        },
        "noWarnings": "RF Bridge のセンサーの警告はありません。",
        "warningGroups": {
          "mappingPending": "開閉の向きがまだ不明",
          "modeBlocked": "モードでブロック",
          "suppressed": "抑制",
          "needsReview": "要レビュー",
          "noTriggerAnchor": "トリガーのアンカーなし",
          "anomaly": "異常",
          "override": "上書き",
          "sliceEmpty": "スライスが空",
          "codeEvidence": "コードのエビデンス"
        }
      },
      "live": {
        "title": "ライブのセンサーアクティビティ",
        "description": "このドロワーを開いている間の、リアルタイムのセンサーの検知です。",
        "emptyTitle": "ライブのセンサーアクティビティはまだありません",
        "emptyDescription": "このドロワーを開いたままセンサーを作動させると、ここにアクティビティが表示されます。"
      },
      "importExport": {
        "exportTitle": "エクスポート",
        "exportDescription": "現在のペアリング済みのセンサー、または診断のスナップショットをダウンロードします。",
        "exportSensors": "センサーをエクスポート",
        "downloadDiagnostics": "診断情報をダウンロード",
        "importTitle": "インポート",
        "importDescription": "センサーの JSON ファイルを選択し、適用する前に検証してください。",
        "chooseJson": "センサーの JSON を選択",
        "validateImport": "インポートを検証",
        "previewTitle": "プレビュー / 適用",
        "previewDescription": "受信する変更を確認し、適用の方法を選択します。",
        "safe": "安全",
        "duplicates": "重複",
        "conflicts": "競合",
        "addSafe": "安全なものを追加",
        "replaceConflicts": "競合を置き換え",
        "fullReplace": "すべて置き換え",
        "fullReplaceWarning": "すべて置き換えると、既存のセンサーが削除され、置き換えられます。",
        "applyImport": "インポートを適用",
        "noPreviewTitle": "インポートのプレビューはまだありません",
        "noPreviewDescription": "ファイルを選択して検証すると、変更をプレビューできます。",
        "table": {
          "nameId": "名前 / ID",
          "type": "種類",
          "action": "アクション",
          "reason": "理由"
        },
        "backup": {
          "title": "バックアップ",
          "description": "ペアリング済みの RF センサーをエクスポートするか、診断のスナップショットをダウンロードします。"
        },
        "restore": {
          "title": "復元",
          "description": "センサーの JSON ファイルを選択し、変更を適用する前に検証してください。"
        },
        "noPreview": "インポートのプレビューはまだありません。"
      },
      "diagnostics": {
        "emptyTitle": "診断が読み込まれていません",
        "emptyDescription": "更新またはダウンロードで、最新の診断スナップショットを読み込みます。",
        "snapshotSummary": "スナップショットの要約",
        "snapshotDescription": "Home Assistant の環境と、RF Bridge のスナップショットの合計です。",
        "generated": "生成日時",
        "haVersion": "HA バージョン",
        "python": "Python",
        "timeZone": "タイムゾーン",
        "totalSensors": "センサーの合計",
        "uniqueCodes": "一意の RF コード",
        "dominantCodes": {
          "title": "主要な RF コード"
        },
        "sensorSummary": "センサー診断の要約",
        "sensorSummaryDescription": "現在の警告グループを持つ、ペアリング済みのセンサーです。",
        "anomalies": "異常",
        "codeEvidence": "コードのエビデンス",
        "sliceEmpty": "スライスが空",
        "downloadTitle": "ダウンロード / 生の診断情報",
        "downloadDescription": "スナップショットをダウンロードするか、生の診断ペイロードを確認します。",
        "downloadJson": "診断の JSON をダウンロード",
        "rawJson": "生の診断の JSON",
        "snapshot": {
          "title": "スナップショットの要約"
        },
        "warnings": {
          "title": "センサーの警告"
        },
        "dominantCodesDescription": "現在の診断スナップショットで、最も頻繁に観測された RF コードです。",
        "noDominantCodes": "このスナップショットには、主要な RF コードがありません。",
        "showingTopCodes": "上位の RF コードを表示しています。",
        "anomalyReview": {
          "title": "異常のレビュー",
          "description": "ペアリング済みのセンサーに関連しているように見えるものの、信頼できるトリガーコードではない RF コードを確認します。",
          "empty": "未解決の RF の異常はありません。",
          "unresolved": "未解決",
          "associated": "関連付け済み",
          "dismissed": "却下済み",
          "doesNotTrigger": "アラームを作動させません",
          "associateNonTriggering": "作動しないものとして関連付け",
          "dismiss": "却下",
          "restore": "復元",
          "unassociate": "関連付けを解除",
          "markAsBattery": "バッテリーとしてマーク",
          "markAsTamper": "改ざんとしてマーク",
          "autoEvidenceNote": "自動のエビデンスは、付随するコードやステータスのコードの可能性を示すだけです。改ざんやステータスの種類は、手動で、または明示的なデバイスのエビデンスで確認する必要があります。RF Bridge は、バッテリー残量の低下を検出できません。",
          "seenInLastActivations": "直近に受理された {{total}} 回の作動のうち、{{count}} 回で確認"
        }
      },
      "detail": {
        "selectTitle": "センサーを選択",
        "selectDescription": "リストからセンサーを選ぶと、ここで確認できます。",
        "summary": "要約",
        "summaryDescription": "センサーのIDと、上書きのメタデータを管理します。",
        "name": "名前",
        "nameHelp": "パネルに表示される名前",
        "userTypeOverride": "ユーザーの種類の上書き",
        "userTypeOverrideHelp": "任意の手動の上書きです。推定された動作を維持するには、未設定のままにします。",
        "useInferredType": "推定された種類を使用",
        "sensorId": "センサーID",
        "effectiveType": "有効な種類",
        "userType": "ユーザーの種類",
        "inherited": "継承",
        "inferredType": "推定された種類",
        "managedZone": "管理対象のゾーン",
        "managedOrigin": "管理元",
        "confidence": "信頼度",
        "created": "作成日時",
        "saveChanges": "変更を保存",
        "resetChanges": "変更をリセット",
        "alarmRouting": "アラームのルーティング",
        "alarmRoutingDescription": "このセンサーが、現在アラームの処理でどのように評価されているかを示します。",
        "alarmState": "アラームの状態",
        "currentArmMode": "現在の警戒モード",
        "triggerPathNow": "現在のトリガー経路",
        "blockReason": "ブロックの理由",
        "noTriggerContext": "有効なトリガーの状況はありません",
        "blocked": "ブロック中",
        "notBlocked": "ブロックなし",
        "recognition": "認識",
        "recognitionDescription": "現在のトリガーの権限と、認識の状態です。",
        "recognitionMode": "認識モード",
        "triggerGate": "トリガーゲート",
        "totalAttempts": "試行の合計",
        "recognizedBursts": "認識したバースト",
        "suppressionRatio": "抑制率",
        "lastSuppressedReason": "最後の抑制の理由",
        "triggerCapableCodes": "トリガーできるコード",
        "triggerCapableHelp": "このセンサーを作動させることが許可されたコード",
        "associatedOnlyCodes": "関連付けのみのコード",
        "associatedOnlyHelp": "所有しているが、最初のトリガーのアンカーではないコード",
        "stateLearning": "状態の学習",
        "stateLearningDescription": "ドアの状態のバケット、意味づけ、遷移のエビデンスです。",
        "stateKind": "状態の種類",
        "learningStatus": "学習の状況",
        "semanticMapping": "意味のマッピング",
        "mappingReady": "マッピングの準備完了",
        "mappingSource": "マッピングのソース",
        "transitions": "遷移",
        "longIdleResolutions": "長時間アイドルの解決",
        "bucketA": "信号A",
        "bucketAHelp": "現在の状態のバケット A",
        "bucketB": "信号B",
        "bucketBHelp": "現在の状態のバケット B",
        "seedBucketA": "シードのバケット A",
        "seedBucketAHelp": "A 側の最初のペアリングのシード",
        "seedBucketB": "シードのバケット B",
        "seedBucketBHelp": "B 側の最初のペアリングのシード",
        "noStateTitle": "永続的な状態モデルなし",
        "noStateDescription": "このセンサーは、現在、永続的な状態モデルを公開していません。",
        "diagnosticsSummary": "診断の要約",
        "diagnosticsSummaryDescription": "より詳細な実行時のシグナルの簡易な要約です。詳しい内訳は診断にあります。",
        "anomaliesDetected": "検出された異常",
        "recognitionSuppressions": "認識の抑制",
        "sliceEmptyCount": "スライスが空の件数",
        "advancedDiagnostics": "高度な診断",
        "availableInDiagnostics": "診断で確認できます",
        "viewDiagnostics": "診断を表示",
        "codes": "コード",
        "codesDescription": "所有者とトリガーのコードのグループです(読み取り専用)。",
        "primarySignatureCodes": "主要 / シグネチャのコード",
        "primarySignatureHelp": "主要な所有者のアンカー",
        "baseline": "ベースライン",
        "baselineHelp": "所有しているベースラインのコード",
        "triggerCapable": "トリガー可能",
        "triggerCapableInitialHelp": "最初のトリガーのアンカー",
        "secondaryAssociated": "二次的 / 関連付け済み",
        "secondaryAssociatedHelp": "所有しているトリガー以外のコード",
        "editPairedCodes": "ペアリング済みのコードを編集",
        "actionsDescription": "安全、慎重を要する、危険なメンテナンスの操作です。",
        "safe": "安全",
        "sensitive": "慎重を要する操作",
        "dangerous": "危険",
        "saveNameType": "名前と種類を保存",
        "resetLearning": "学習をリセット",
        "resetLearningAndOverride": "学習をリセットして上書きを解除",
        "deleteSensor": "センサーを削除",
        "openClosedOverride": "開 / 閉の上書き",
        "needsBothSides": "先にドアの A 側と B 側の両方が必要です",
        "mappingConfidence": "信頼度 {{confidence}} - {{reason}}",
        "unmapped": "未マッピング",
        "swap": "入れ替え",
        "automatic": "自動",
        "lastSeen": "最終確認",
        "primaryCodes": "主要なコード",
        "secondaryCodes": "二次的なコード",
        "acceptedValues": "受け付ける値"
      },
      "codeList": {
        "none": "なし",
        "codes": "コード",
        "copied": "{{title}} をコピーしました"
      },
      "signature": {
        "title": "ペアリング済みのコードを編集",
        "warning": "シグネチャを変更すると、認識が壊れたり、学習した動作が無効になったりすることがあり、その後に学習のリセットが必要になる場合があります。",
        "currentSignature": "現在のシグネチャ",
        "currentBaseline": "現在のベースライン",
        "currentTriggerCodes": "現在のトリガーできるコード",
        "proposedSignature": "変更後のシグネチャ",
        "added": "追加",
        "removed": "削除",
        "validation": "検証",
        "valid": "シグネチャは有効なようです",
        "invalid": "シグネチャは空にできません",
        "likelyConflicts": "競合の可能性",
        "exact": "完全一致",
        "overlap": "一部重複",
        "acknowledge": "認識が壊れる可能性があることを理解しました",
        "typeUpdate": "続行するには UPDATE と入力してください",
        "saveCodes": "コードを保存",
        "discardConfirm": "保存されていないシグネチャの変更を破棄しますか?"
      },
      "time": {
        "never": "なし",
        "none": "なし",
        "noRecentActivity": "最近のアクティビティなし",
        "justNow": "たった今",
        "secondsAgo": "{{count}} 秒前",
        "minutesAgo": "{{count}} 分前",
        "hoursAgo": "{{count}} 時間前"
      },
      "warnings": {
        "mappingPending": {
          "label": "開閉の向きがまだ不明",
          "description": "このセンサーは、RUBISE が RF のアクティビティを完全に分類できるようになる前に、確認が必要です。",
          "effect": "センサーは認識される場合がありますが、一部の動作はまだ信頼できない可能性があります。",
          "recommendedAction": "センサーを開き、センサーのマッピングを確認してください。"
        },
        "modeBlocked": {
          "label": "モードでブロック",
          "description": "このセンサーには、一つ以上のアラームモードでブロックされるアクティビティがあります。",
          "effect": "センサーの作動が許可されていないモードでは、アクティビティが無視されることがあります。",
          "recommendedAction": "センサーのモード設定とゾーンの割り当てを確認してください。"
        },
        "suppressed": {
          "label": "抑制",
          "description": "このセンサーには、RF Bridge の安全ルールによって現在抑制されているアクティビティがあります。",
          "effect": "抑制されたアクティビティは、信頼できるトリガーとして扱われません。",
          "recommendedAction": "動作を変更する前に、診断を開いて、最近の RF のアクティビティを確認してください。"
        },
        "needsReview": {
          "label": "要レビュー",
          "description": "このセンサーには、確認が必要な学習済みの動作またはメタデータがあります。",
          "effect": "RUBISE は引き続き動作する可能性がありますが、センサーが最適に分類されていない場合があります。",
          "recommendedAction": "センサーを開き、センサーの種類、部屋、トリガーの動作を確認してください。"
        },
        "noTriggerAnchor": {
          "label": "トリガーのアンカーなし",
          "description": "RUBISE は、このセンサーについて、信頼できるトリガー可能な RF コードを特定していません。",
          "effect": "信頼できるコードが学習されるまで、センサーがアラームを作動させられない可能性があります。",
          "recommendedAction": "センサーを通常どおり作動させるか、再度ペアリングして、RUBISE が正しいコードを学習できるようにしてください。"
        },
        "common": {
          "whatItMeans": "意味:",
          "effect": "影響:",
          "recommendedAction": "対処:"
        },
        "anomaly": {
          "label": "異常",
          "description": "このセンサーは、通常の学習済みの動作に一致しない RF コードを発信しています。",
          "effect": "一部のコードは、改ざん、復帰、ステータス、またはデバイス固有のシグナルを表している可能性があります。",
          "recommendedAction": "診断を確認し、追加のコードを関連付けのみのままにするか、繰り返しのエビデンスの後に昇格させるかを判断してください。"
        },
        "override": {
          "label": "上書き",
          "description": "このセンサーには、学習済みの RF Bridge の動作を上書きする手動の設定があります。",
          "effect": "手動の選択は、自動学習より優先されます。",
          "recommendedAction": "上書きがもう不要な場合は、センサーを確認してください。"
        },
        "sliceEmpty": {
          "label": "スライスが空",
          "description": "RUBISE は、最近の RF のアクティビティから、有用な作動スライスを導き出せませんでした。",
          "effect": "このセンサーについて、学習と診断のエビデンスが少なくなる可能性があります。",
          "recommendedAction": "センサーをもう一度作動させ、警告が続く場合は診断を確認してください。"
        },
        "codeEvidence": {
          "label": "コードのエビデンス",
          "description": "このセンサーには、自動で昇格させるにはまだ十分に強くない、RF コードのエビデンスがあります。",
          "effect": "繰り返しのアクティビティでそのコードの役割が確認されるまで、RUBISE はそのコードを慎重に扱います。",
          "recommendedAction": "センサーを通常どおり使用し、そのコードを関連付けのみのままにするかどうかを確認してください。"
        }
      },
      "status": {
        "idle": "待機中",
        "success": "成功",
        "failed": "失敗",
        "duplicate": "重複",
        "latestOutcome": "最新のペアリングの結果",
        "warning": "警告",
        "review": "要レビュー",
        "confirm": "確認"
      },
      "warningFilters": {
        "override": "上書き",
        "mapping_pending": "開閉の向きがまだ不明",
        "suppressed": "抑制",
        "mode_blocked": "モードでブロック",
        "unresolved": "未解決",
        "no_trigger_anchor": "トリガーのアンカーなし",
        "anomaly": "異常",
        "needs_review": "要レビュー",
        "slice_empty": "スライスが空",
        "code_evidence": "コードのエビデンス"
      },
      "sort": {
        "name": "名前",
        "activity": "アクティビティ",
        "type": "種類",
        "created": "作成日時"
      },
      "sensors": {
        "description": "ペアリング済みのセンサーを検索、絞り込み、確認します。",
        "searchPlaceholder": "名前、ID、コードで検索",
        "type": "種類",
        "warning": "警告",
        "sort": "並べ替え",
        "liveViewOpen": "ライブ表示を開いています",
        "resetFilters": "フィルターをリセット",
        "filtersActive": "フィルター適用中",
        "clearFilters": "フィルターを解除",
        "activeSearch": "検索: {{value}}",
        "activeType": "種類: {{value}}",
        "activeWarning": "警告: {{value}}",
        "noMatch": "現在のフィルターに一致するセンサーはありません",
        "noMatchDescription": "検索または警告のフィルターを解除してみてください。",
        "backToSensors": "センサーに戻る",
        "empty": {
          "title": "ペアリング済みの RF センサーはまだありません",
          "description": "ペアリングを開始して、新しい RF のドア、PIR、リモコン、または不明なセンサーを学習します。"
        },
        "details": {
          "triggerCapableCodes": "トリガーできるコード",
          "triggerCapableDescription": "この RF センサーを作動させることが信頼されているコードです。",
          "associatedCodes": "関連付けられた、作動しないコード",
          "associatedDescription": "改ざん、監視、ステータス、不明な二次的シグナルなど、このセンサーに関連するコードです。これらはアラームを作動させません。",
          "unresolvedAnomalies": "未解決の異常",
          "noAssociatedCodes": "関連付けられた、作動しないコードはありません。",
          "noUnresolvedAnomalies": "未解決の異常はありません。"
        },
        "lifecycleRemovedTitle": "削除された RF センサー",
        "lifecycleRemovedBody": "RF Bridge はこれらの記録を保持しているため、安全に復元できます。復元されたセンサーは無効のままです。",
        "lifecycleSuppressedTitle": "抑止された RF シグネチャ",
        "lifecycleSuppressedBody": "抑止されたシグネチャを削除すると、同じ RF デバイスを再度ペアリングできるようになります。"
      },
      "pairing": {
        "control": "ペアリングの操作",
        "controlDescription": "ペアリングの受付を開始し、その現在の状態を監視します。",
        "window": "ペアリングの受付時間",
        "windowHelp": "既定は {{defaultSeconds}} 秒です。セッションごとに、{{minSeconds}} 秒から {{maxSeconds}} 秒の間で受付時間を選択できます。",
        "finalizing": "最終処理中 - 遅れて届くバーストを {{seconds}} 秒間受け付けます",
        "active": "ペアリング中 - {{window}} 秒の受付時間のうち、残り {{remaining}} 秒",
        "notRunYet": "まだペアリングは実行されていません。",
        "manualAdd": "センサーを手動で追加",
        "manualAddDescription": "既知のコードから直接センサーを追加する、上級者向けの代替手段です。",
        "optionalDisplayName": "表示名(任意)",
        "typeOverride": "種類の上書き",
        "unknownUnset": "不明 / 未設定",
        "signatureCodes": "シグネチャのコード",
        "signaturePlaceholder": "一行に一つのコード、またはカンマ区切り",
        "signatureHelp": "所有するシグネチャのコードだけを追加してください。センサーIDは自動で生成されます。",
        "result": "ペアリングの結果",
        "resultDescription": "最新のペアリングの結果と、所有するコードのグループです。",
        "diagnostics": "ペアリングの診断",
        "diagnosticsDescription": "勝者の選択と、ペアリングプロファイルの要約です。",
        "summaryMode": "モード",
        "summaryWinnerReject": "勝者 / 却下",
        "summaryCoverage": "カバー率",
        "summaryMargin": "マージン",
        "stateAnchorPrimaryCodes": "状態のアンカーとなる主要コード",
        "familyAuxiliaryCodes": "ファミリーの補助コード",
        "companionOnlyCodes": "付随コードのみ",
        "rawPairingProfile": "生のペアリングプロファイル",
        "lastCreated": "前回のペアリングで {{sensor}} を作成しました",
        "lastDuplicate": "前回のペアリングは、既存のセンサーに一致しました。",
        "lastFailed": "前回のペアリングに失敗しました: {{reason}}",
        "pairedWithAuxiliary": "補助コードとともにペアリングしました",
        "pairedAsDoorFamilySensor": "ドア系センサーとしてペアリングしました",
        "pairedAsSimpleSensor": "単純なセンサーとしてペアリングしました",
        "matchedExistingSensor": "既存のセンサー {{sensor}} に一致しました",
        "failedGeneric": "ペアリングに失敗しました。",
        "openSensor": "センサーを開く",
        "openExistingSensor": "既存のセンサーを開く",
        "pairAnother": "別のものをペアリング",
        "openDiagnostics": "診断を開く",
        "title": "RF センサーをペアリング",
        "description": "一時的な学習の受付を開き、RF センサーを一つ作動させます。",
        "disabled": "RF Bridge が無効の間は、ペアリングを利用できません。",
        "status": {
          "idle": "待機中",
          "listening": "待ち受け中",
          "success": "成功",
          "failed": "失敗",
          "duplicate": "重複"
        },
        "profile": {
          "title": "何をペアリングしますか?",
          "auto": {
            "label": "自動 / スマート検出",
            "description": "RUBISE が RF のアクティビティを分析し、最適なセンサーモデルを自動で判断します。これが既定で、ほとんどのセンサーでうまく動作します。"
          },
          "doorContact": {
            "label": "ドア / 接点センサー",
            "description": "ドア、窓、ゲート、引き出し、接点センサーなどの、開閉センサーに使用します。信頼できるドアセンサーとして保存する前に、RUBISE は両方の状態のエビデンスを必要とします。"
          },
          "pirMotion": {
            "label": "PIR / モーションセンサー",
            "description": "モーションセンサーに使用します。RUBISE は、開閉の状態が持続しない、モーション型の作動の繰り返しを想定します。"
          },
          "remoteOther": {
            "label": "リモコン / ボタン / その他",
            "description": "リモコン、パニックボタン、ドアベル、単発のセンサー、不明な RF デバイスに使用します。あとで確認しない限り、RUBISE はこれをドア/接点センサーとして扱いません。"
          }
        },
        "instructions": {
          "auto": "既存の自動ペアリングのロジックを使用します。迷う場合や、センサーの RF の動作が特殊な場合に最適です。",
          "doorContact": "ドア/接点センサーでは、ペアリング中に、開閉のサイクルを 3 回完全に行ってください。RUBISE が状態をはっきり区別できるよう、各動作の間に 2〜3 秒待ってください。\n\n例:\n開く → 2〜3秒待つ → 閉じる → 2〜3秒待つ → 開く → 2〜3秒待つ → 閉じる → 2〜3秒待つ → 開く → 2〜3秒待つ → 閉じる\n\n一度の動作だけで、ドアセンサーをペアリングしないでください。RUBISE がドア/接点センサーとして安全に使用するには、両方の状態が必要です。",
          "pirMotion": "ペアリング中に、モーションセンサーを何度か作動させてください。センサーに再作動までの待ち時間がある場合は、作動の間に数秒待ってください。",
          "remoteOther": "リモコン、ボタン、ドアベル、パニックボタン、または持続する開閉の状態を表さない RF デバイスに使用します。"
        },
        "lastNeedsReview": "前回のペアリングは確認が必要です: {{reason}}",
        "confirm": {
          "title": "新しい RF センサーが見つかりました",
          "detectedType": "検出された種類",
          "expectedProfile": "想定されるプロファイル",
          "triggerCapableCodes": "トリガーできるコード",
          "nonTriggeringCodes": "関連付けのみ / 作動しないコード",
          "stateMapping": "開 / 閉の状態のマッピング",
          "warnings": "警告"
        },
        "review": {
          "title": "ペアリングの確認が必要です"
        },
        "validation": {
          "autoMode": "自動モードは、既存のペアリングの動作を維持しました。",
          "guidedConfirmRequired": "保存する前に、検出された RF センサーを確認してください。",
          "doorTwoStateConfirmed": "ドア/接点のペアリングで、両方の状態について信頼できるエビデンスが見つかりました。",
          "pirStatelessTriggerConfirmed": "モーション型のペアリングで、信頼できるトリガーのエビデンスが見つかりました。",
          "remoteStatelessTriggerConfirmed": "リモコン/ボタンのペアリングで、信頼できるトリガーのエビデンスが見つかりました。",
          "doorMissingSecondState": "ドアのペアリングが未完了です。RUBISE は、信頼できるドアの状態を一つしか検出しなかったため、信頼できるドア/接点センサーとしては保存されませんでした。",
          "doorSemanticMappingAmbiguous": "ドアの状態のマッピングがあいまいです。ドア/接点センサーとして信頼する前に、開と閉の側を確認してください。",
          "doorSecondSideOnlyAnomaly": "ドアのもう一方の側は、異常、または作動しないエビデンスとしてのみ現れました。",
          "doorNoTriggerAnchor": "ドアのペアリングで、トリガーできるアンカーコードが見つかりませんでした。",
          "pirLooksTwoState": "これは、PIR モーションセンサーよりも、ドア/接点センサーに近いようです。",
          "pirNoReliableTrigger": "PIR のペアリングで、信頼できるトリガーコードが見つかりませんでした。",
          "remoteLooksTwoState": "これは、リモコン/ボタンのデバイスよりも、ドア/接点センサーに近いようです。",
          "ownerConflict": "ペアリングで、別のセンサーが所有していると思われるコードが見つかりました。",
          "duplicateSensor": "ペアリングが、既存のセンサーに一致しました。",
          "notEnoughEvidence": "ペアリングで、十分に信頼できる RF のエビデンスを収集できませんでした。"
        },
        "actions": {
          "tryAgain": "もう一度ペアリングする",
          "saveAsUnknown": "不明 / 状態なしのセンサーとして保存",
          "saveForReview": "確認用としてのみ保存",
          "confirmSave": "保存を確定",
          "saveAsPirAnyway": "それでも PIR として保存",
          "saveAsRemoteAnyway": "それでもリモコン/ボタンとして保存"
        },
        "lastPendingConfirmation": "前回のペアリングは確認の準備ができています: {{reason}}",
        "sharedCodesWarning": "別のセンサーでも使用されています: {{codes}}。これらのコードが、このセンサーを作動させることはありません。",
        "openSettings": "RF設定を開く",
        "signalsHeard": "受信した信号: {{count}}",
        "failure": {
          "noSignal": "RUBISEは信号を受信しませんでした。RFモジュールがオンラインか確認し、センサーを近づけてもう一度お試しください。",
          "tooFew": "RUBISEははっきりした信号を十分に受信できませんでした。数秒おきに3〜4回センサーを反応させて、もう一度お試しください。"
        },
        "doorNow": {
          "question": "ドアは今、開いていますか、閉まっていますか？",
          "help": "どの信号が「開」なのかをRUBISEに伝えます。これで、ドアを閉めても開いたと判断されることはありません。",
          "notSure": "わからない",
          "savedOpen": "保存しました: ドアは開いています。",
          "savedClosed": "保存しました: ドアは閉まっています。"
        }
      },
      "actions": {
        "startPairing": "ペアリングを開始",
        "openSensors": "センサーを開く",
        "openImportExport": "インポート / エクスポートを開く",
        "openDiagnostics": "診断を開く",
        "openLiveView": "ライブ表示を開く",
        "openSystemSettings": "RF Bridge の設定を開く",
        "openDiagnosticsFiltered": "診断を開く",
        "openSensorsFiltered": "センサーを開く",
        "openSensor": "センサーを開く",
        "dismissAllAnomalies": "すべての異常を却下",
        "openSettings": "設定を開く"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "RF Bridge のバイナリセンサーを公開",
          "description": "統合 RF Bridge のセンサー用に、Home Assistant の binary_sensor エンティティを作成します。RUBISE だけで RF センサーを内部管理したい場合は、オフにしてください。",
          "warningDuplicateAvoidance": "RF Bridge のセンサーは、どちらの場合も RF Bridge タブで管理されます。Home Assistant の binary_sensor の行が重複しないよう、公開を無効にしてください。"
        },
        "title": "RF Bridge の設定",
        "status": {
          "title": "ランタイムの状態",
          "description": "統合ランタイム、外部互換イベントの出力、ペアリング済みのセンサー、保持しているバーストの、読み取り専用の状態です。"
        },
        "pairing": {
          "title": "ペアリングと保持",
          "description": "学習の受付時間、遅れて届くバーストの安全期間、診断用のバーストの容量を調整します。"
        },
        "runtime": {
          "title": "ランタイムと外部インテグレーション",
          "description": "統合された取り込み、外部互換イベントの出力、任意の Home Assistant のエンティティを制御します。"
        },
        "description": "統合 RF の取り込み、外部互換イベントの出力、ペアリングの受付時間、保持する診断の容量を設定します。"
      },
      "disabled": {
        "title": "RF Bridge は無効です",
        "description": "保存済みの RF センサーと診断は、引き続き利用できます。ペアリングとライブの取り込みには、統合 RF Bridge のランタイムを有効にする必要があります。"
      },
      "codeKinds": {
        "batteryLow": "バッテリー残量低下",
        "tamper": "改ざん",
        "supervision": "監視",
        "status": "ステータスコード",
        "unknownSecondary": "不明な二次的コード",
        "other": "その他のコード",
        "associated": "関連付け済みのコード",
        "trigger": "トリガーコード",
        "unknownCompanion": "不明な付随コード",
        "possibleCompanion": "付随コードの可能性",
        "possibleStatusCompanion": "ステータス / 付随コードの可能性",
        "possibleBatteryStatusCompanion": "バッテリー/ステータスの付随コードの可能性",
        "possibleTamperStatusCompanion": "改ざん/ステータスの付随コードの可能性"
      },
      "help": {
        "actions": {
          "openPairing": "ペアリングを開く",
          "openSensors": "センサーを開く",
          "openDiagnostics": "診断を開く",
          "openSystem": "システム設定を開く",
          "openImportExport": "インポート / エクスポートを開く"
        },
        "registry": {
          "services": "RF Bridge のサービス",
          "sensorTypes": "管理対象の RF センサーの種類",
          "warningCategories": "診断の警告カテゴリ",
          "compatibilityEvents": "任意の互換イベント",
          "anomalyActions": "利用可能な異常レビューのアクション",
          "pairingProfiles": "このバージョンが対応するペアリングプロファイル"
        },
        "sections": {
          "setup": {
            "title": "初期セットアップ",
            "points": {
              "1": "Home Assistant で、受信機または ESPHome ブリッジを接続して検証します。",
              "2": "システム設定で、統合 RF Bridge を有効にします。",
              "3": "移行中に、スタンドアロンの互換イベントを処理するかどうかを選択します。",
              "4": "同じフレームを二重に取り込む、権威あるパイプラインの重複した実行を避けてください。",
              "5": "ペアリングを始める前に、診断を開き、観測データが届いていることを確認します。"
            },
            "summary": "権威あるランタイムを一つだけ有効にし、RF の受信がクリーンであることを確認します。",
            "intro": "ハードウェアの受信から始め、統合マネージャーを有効にしてから、アラームのセンサーをペアリングします。"
          },
          "pairing": {
            "title": "ペアリングのガイド",
            "points": {
              "1": "ドアの接点センサー: 閉じた状態で開始し、ドア接点のペアリングを開始してから、何度か開閉します。",
              "2": "PIR: 安定するまで待ち、PIR モーションのペアリングを開始して、間隔をあけて何度かモーションを発生させます。",
              "3": "リモコン: リモコン / その他のペアリングを開始し、目的のボタンだけを繰り返し押します。",
              "4": "確定する前に、主要なトリガーコードと、二次的/ステータスのエビデンスを確認します。",
              "5": "一つの RF ID を二つのレコードに安全に割り当てることはできないため、重複するシグネチャは拒否されます。",
              "6": "キャプチャにノイズが多い、またはあいまいな場合は、マッピングを強制せず、キャンセルしてやり直してください。"
            },
            "summary": "制限時間のあるペアリングの受付時間内に、意図的な物理的操作を繰り返してキャプチャします。",
            "intro": "RF の環境が静かな場所で、一度に一つのデバイスをペアリングし、対応するプロファイルを使用してください。"
          },
          "anomalies": {
            "title": "異常のレビュー",
            "points": {
              "1": "十分に理解された改ざん、監視、ステータスのエビデンスだけを関連付けてください。",
              "2": "却下は、レビュー済みの異常を非表示にするだけで、そのコードがトリガーできるようになるわけではありません。",
              "3": "あとのエビデンスで、そのコードがセンサーに属していないとわかった場合は、関連付けを解除します。",
              "4": "モデルを変更した後は、管理されたテストを繰り返してください。"
            },
            "intro": "異常とは、学習したモデルにまだ確実には当てはまらない観測のことです。",
            "summary": "エビデンスを、誤ってアラームのトリガーに昇格させずに、分類または却下します。"
          },
          "troubleshooting": {
            "title": "トラブルシューティング",
            "summary": "伝送、所有者、学習、ポリシーの順に確認して、障害の場所を特定します。",
            "points": {
              "1": "アクティビティがない: 受信機の電源、ログ、周波数、プロトコルへの対応、アンテナ、取り込みの設定を確認します。",
              "2": "ペアリングで何も見つからない: 近づいて、意図的な繰り返しの回数を増やし、周囲の RF の通信を減らします。",
              "3": "重複で拒否された: 別のレコードを作成せず、既存の所有者を探します。",
              "4": "認識されたがアラームにならない: トリガーの権限、センサーの有効状態、ゾーン、モード、現在のアラームの状態を確認します。",
              "5": "開/閉の状態が違う: クリーンな方向のテストを繰り返し、マッピングのエビデンスを確認します。",
              "6": "異常が多すぎる: コードを手動で分類する前に、受信機のノイズとハードウェアの設置場所を確認します。"
            },
            "intro": "複数の設定を一度に変更せず、受信機から始めて、パイプラインを順に進んでください。"
          },
          "esphome": {
            "title": "ESPHome との関係",
            "points": {
              "1": "ドキュメント化された RUBISE の RF 取り込みサービス、または対応するイベントブリッジを使用します。",
              "2": "シークレットは ESPHome / Home Assistant の設定に保管し、RF の診断情報やエクスポートには決して含めないでください。",
              "3": "書き込む前に、生成された ESPHome の YAML を検証し、アラームのゾーンを有効にする前に受信をテストしてください。"
            },
            "summary": "ESPHome は RF の観測データを転送できますが、認識の権限は RUBISE が持ち続けます。",
            "intro": "ESPHome の受信機は、アラームの判断を持たずに、キャプチャしたデータを Home Assistant と RUBISE に公開できます。"
          },
          "what": {
            "title": "RF Bridge の役割",
            "summary": "一般的な 433 MHz センサーを、RUBISE の管理されたアラームの処理に接続します。",
            "points": {
              "1": "対応するドアの接点センサー、PIR モーションセンサー、リモコン、同様の一方向の RF デバイスに使用します。",
              "2": "RF は、認証がなく一方向であることが多くあります。本人確認の証拠ではなく、アラームの入力として扱ってください。",
              "3": "RF Bridge は、ユーザー、ゾーン、モード、センサーマネージャー、アラームのステートマシンの代わりにはなりません。"
            },
            "intro": "統合 RF Bridge は、無線の観測を受信し、バーストをグループ化し、ペアリング済みのデバイスを認識して、正規化されたセンサーのアクティビティを出力します。"
          },
          "sensorManagement": {
            "title": "RF センサーの管理",
            "points": {
              "1": "ペアリング済みの RF センサーのレコードには、認識と学習のメタデータが保存されます。",
              "2": "センサーマネージャーのレコードは、名前、種類、有効状態、ゾーン、アラームの動作を制御します。",
              "3": "任意の Home Assistant の binary_sensor は、利便性のための投影であり、RF の唯一の正しい情報源ではありません。",
              "4": "一つの層を削除または無効にしても、他のすべての層が削除されたことにはなりません。"
            },
            "summary": "ペアリング済みの RF レコード、管理対象のセンサー、HA エンティティの違いを理解します。",
            "intro": "RF Bridge のレジストリは無線のIDを管理し、センサーマネージャーはアラームに関わる設定を管理します。"
          },
          "edgeCases": {
            "title": "重要なエッジケース",
            "points": {
              "1": "一つの物理的な操作で、多くの重複したフレームが生成されるのが一般的です。バーストの抑制は想定された動作です。",
              "2": "バッテリーや監視のフレームは、ユーザーの操作なしに届くことがあります。",
              "3": "閉じたフレームが失われると、次の観測まで、投影された接点の状態が古いままになることがあります。",
              "4": "識別子が重複する二つのデバイスに、競合する所有者を割り当てないでください。",
              "5": "ジャミング、リプレイ、干渉、バッテリー切れにより、確実な受信ができなくなることがあります。"
            },
            "intro": "単純な RF デバイスには、設定では完全に取り除けない実際の制約があります。",
            "summary": "重複したフレーム、バッテリーのメッセージ、干渉、一方向の状態の不確かさに備えてください。"
          },
          "security": {
            "title": "セキュリティとプライバシー",
            "points": {
              "1": "機密性の高い解除の承認で、RF のリモコンやセンサーを、唯一の本人確認の要素として使用しないでください。",
              "2": "PINコード、タグ、その他の管理対象の認証情報は、RUBISE の通常の承認の処理で使用してください。",
              "3": "生の RF コード、認証情報、PINコード、世帯のシグネチャを、スクリーンショットや公開ログに載せないでください。",
              "4": "互換イベントの公開範囲を制限し、Home Assistant、MQTT、ESPHome、ネットワークへのアクセスを保護してください。",
              "5": "テスト済みのバックアップを保持し、新しいマッピングを信頼する前に、普段と違う RF のアクティビティを確認してください。"
            },
            "intro": "低価格の 433 MHz センサーの多くは、強力な認証や機密性を備えていません。",
            "summary": "RF は、観測やリプレイが可能な入力として扱い、機密性の高いエビデンスを日常のUIに出さないようにします。"
          },
          "frequency": {
            "title": "433 MHz の互換性",
            "summary": "周波数だけでは、プロトコルの互換性は保証されません。",
            "points": {
              "1": "ハードウェアを購入する前に、デバイスの周波数と、地域の電波に関する規制を確認してください。",
              "2": "暗号化、ローリングコード、双方向、または独自仕様の製品は、学習できない場合があります。",
              "3": "到達距離は、アンテナ、壁、干渉、バッテリー、受信機の設置場所によって変わります。"
            },
            "intro": "受信機は、物理的なセンサーが出力する変調方式とプロトコルに対応している必要があります。"
          },
          "zonesModes": {
            "title": "ゾーンと警戒モード",
            "points": {
              "1": "ペアリングの後で、管理対象のセンサーを目的のゾーンに割り当てます。",
              "2": "各警戒モードで、そのゾーンを含めるか除外するかを、意図的に選択します。",
              "3": "ライブのアクティビティと、管理された警戒テストで、経路全体を確認します。"
            },
            "summary": "認識が先に行われ、その結果は、現在のアラームのポリシーが決定します。",
            "intro": "有効な RF のアクティベーションが、ゾーンとモードの設定によって、意図的にブロックされることがあります。"
          },
          "architecture": {
            "title": "データが RUBISE に届く仕組み",
            "intro": "RUBISE は、無線の伝送を、認識とアラームの承認から切り離しています。",
            "points": {
              "1": "受信機がフレームをキャプチャし、信頼できるインテグレーションが正規化された観測データを転送します。",
              "2": "RF Bridge は、繰り返されるフレームをバーストにまとめ、所有しているペアリング済みのセンサーに対応付けます。",
              "3": "認識されたイベントはセンサーマネージャーに入り、そこでゾーンとモードのポリシーが適用されます。",
              "4": "生の RF フレームが、アラームの状態遷移を直接呼び出したり、管理対象のセンサーの処理を迂回したりしてはいけません。"
            },
            "summary": "受信機から ESPHome またはインテグレーションへ、そして認識、センサーマネージャー、アラームのロジックへと進みます。"
          },
          "testing": {
            "title": "安全なテストのチェックリスト",
            "points": {
              "1": "アラームを解除したままにして、受信機が物理的なデバイスを認識していることを確認します。",
              "2": "一つのデバイスをペアリングし、その名前、種類、シグネチャの所有者を確認します。",
              "3": "ライブのアクティビティで、想定する各状態やモーションの作動をテストします。",
              "4": "付随/ステータスの通信が、トリガーできるものとして記録されていないことを確認します。",
              "5": "正しいゾーンを割り当て、想定する警戒モードに含まれていることを確認します。",
              "6": "許可された解除の方法を準備した状態で、管理された警戒テストを実行します。"
            },
            "intro": "無線のキャプチャに成功しただけでは、エンドツーエンドのアラームテストにはなりません。",
            "summary": "受信、認識、ポリシー、アラームの動作を、一つの層ずつ確認します。"
          },
          "diagnostics": {
            "title": "診断と警告",
            "points": {
              "1": "「開閉の向きがまだ不明」と「トリガーのアンカーなし」は、学習が不完全であることを示します。",
              "2": "「モードでブロック」は、認識は成功したものの、アラームのポリシーによってトリガーが妨げられたことを意味します。",
              "3": "「抑制」は、通常、重複したバーストか、作動しない付随の通信を示します。",
              "4": "「要レビュー」、異常、コードのエビデンスは、人間による意図的な解釈が必要です。",
              "5": "サポート用に診断情報をダウンロードできますが、そのファイルは、世帯に関する機密性の高いメタデータとして扱ってください。"
            },
            "summary": "家庭内の生の信号を公開せずに、エビデンス、抑制、ポリシーによるブロックを読み取ります。",
            "intro": "診断は、認識の品質と、観測がアクティベーションになった理由、またはならなかった理由を説明します。"
          },
          "sensorBehavior": {
            "title": "センサーの動作と学習",
            "points": {
              "1": "主要なコードは、意図的なペアリング中に学習した、作動のエビデンスを特定します。",
              "2": "二次的なコードは、バッテリー、改ざん、監視、ステータス、または不明な付随する通信を表すことがあります。",
              "3": "学習は、クリーンで繰り返された実環境での観測により向上します。",
              "4": "学習のリセットは、エビデンスが古い場合や、意図的なハードウェアの変更で必要な場合にのみ行ってください。"
            },
            "summary": "繰り返しの観測により、トリガーのエビデンスを、バッテリー、改ざん、監視の通信から区別します。",
            "intro": "多くの RF センサーは、関連する複数のコードを送信します。所有しているコードのすべてがアラームを作動させるわけではありません。"
          },
          "doorMapping": {
            "title": "ドアの開閉のマッピング",
            "summary": "ドアの状態には、信頼できる方向のエビデンスが必要です。",
            "points": {
              "1": "ペアリング中は、意図的に開閉のサイクルを行い、他の RF デバイスを動かさないようにします。",
              "2": "「開閉の向きがまだ不明」は、RUBISEがセンサーを認識しているものの、どの信号が「開」なのかまだ分からないことを意味します。",
              "3": "一度の観測だけで、状態のマッピングを手動で強制しないでください。",
              "4": "開/閉の履歴を頼りにする前に、ライブのアクティビティで両方の遷移をテストしてください。"
            },
            "intro": "ペアリング済みの接点センサーは、どの観測が開または閉を意味するかを RUBISE が確実に把握する前に、認識されることがあります。"
          },
          "importExport": {
            "title": "インポート、エクスポート、復旧",
            "summary": "レジストリの変更は、適用する前に検証します。",
            "points": {
              "1": "RF レジストリの大きなメンテナンスの前に、エクスポートしてください。",
              "2": "インポートを検証し、安全なシグネチャ、重複するシグネチャ、競合するシグネチャを確認します。",
              "3": "「安全な追加」が慎重な既定です。「競合を置き換え」と「すべて置き換え」は、意図的なレビューが必要です。",
              "4": "インポートは、復元後の、管理された物理的なテストの代わりにはなりません。"
            },
            "intro": "エクスポートは、移行と復旧のために、ペアリング済みのセンサーの設定を保持します。インポートは、現在の所有者と競合することがあります。"
          },
          "binarySensors": {
            "title": "任意の Home Assistant バイナリセンサー",
            "points": {
              "1": "これらのエンティティは、管理対象の RF の状態を反映するもので、任意です。",
              "2": "オフにしても、RUBISE の内部での RF の認識は無効になりません。",
              "3": "投影されたエンティティを、重複したアラームのソースとして RUBISE に戻さないでください。"
            },
            "intro": "RUBISE は、統合 RF センサーの HA binary_sensor エンティティを作成できます。",
            "summary": "別のアラーム経路を作らずに、認識した状態をダッシュボードやオートメーションに公開します。"
          },
          "triggerAuthority": {
            "title": "所有者とトリガーの権限の違い",
            "points": {
              "1": "ペアリングは、コードが一つの RF センサーのレコードに属していることを証明します。",
              "2": "トリガーできるコードは、作動のエビデンスに裏付けられた、より狭いサブセットです。",
              "3": "作動しない付随コードは、アクティベーションを発生させずに、診断情報を更新することがあります。",
              "4": "センサーの有効状態、ゾーンへの組み込み、警戒モード、バイパス、アラームの状態は、引き続き適用されます。"
            },
            "summary": "認識されたコードが、自動的に作動を許可されるわけではありません。",
            "intro": "関連付けだけでは、トリガーの権限は付与されません。RUBISE は、明示的に学習したトリガーのエビデンスと、通常のアラームのポリシーを必要とします。"
          },
          "compatibility": {
            "title": "外部互換イベント",
            "summary": "検証済みの統合 RF のアクティビティを、オートメーションや他のインテグレーション向けに公開します。",
            "points": {
              "1": "信頼できるオートメーションやインテグレーションが、公開されたイベントの仕様を必要とする場合にのみ、出力を有効にしてください。",
              "2": "イベント名は変わりません: rf_bridge_burst、rf_bridge_frame、sensor、battery、ペアリングの結果です。",
              "3": "出力されるすべてのイベントには、統合由来のマーカーと、正規化されたフィールドが含まれます。",
              "4": "RF の値とセンサーの識別子は、世帯の非公開のテレメトリとして扱ってください。"
            },
            "intro": "外部互換イベントは、出力専用の任意のイベントです。RUBISE は、外部から発火された rf_bridge_* イベントを、RF の取り込みとして扱うことはありません。"
          },
          "advanced": {
            "title": "高度なモードとサービスのリファレンス",
            "points": {
              "1": "管理された取り込み、ペアリング、エクスポート/インポート、起動通知、学習のリセットには、サービスを使用します。",
              "2": "サービス呼び出しでも、ペイロードは検証され、RF Bridge マネージャーを通過します。",
              "3": "物理的な動作をキャプチャして検証していない限り、シグネチャを手動で編集しないでください。"
            },
            "summary": "通常のガイド付きの手順では不十分な場合にのみ、低レベルのツールを使用してください。",
            "intro": "高度なモードでは、エビデンスとメンテナンスの操作が表示されますが、アラームの安全のルールが緩和されることはありません。"
          }
        },
        "backToOverview": "概要に戻る",
        "context": {
          "what": {
            "title": "RF Bridge は初めてですか?",
            "description": "ペアリングの前に、アーキテクチャ、初期セットアップ、安全の境界を確認してください。"
          },
          "openGuide": "関連するガイドを開く",
          "diagnostics": {
            "title": "警告を安全な対応に変える",
            "description": "不確かな RF コードを昇格させずに、エビデンスと異常のレビューを使用します。"
          },
          "pairing": {
            "title": "意図的なテスト手順でペアリング",
            "description": "センサーごとのペアリング手順、想定されるキャプチャ、重複の扱いを確認します。"
          },
          "sensorManagement": {
            "title": "所有者とトリガーの権限を理解する",
            "description": "ペアリング済みのレコード、管理対象のセンサー、ゾーン、モード、任意の HA エンティティの違いを学びます。"
          },
          "importExport": {
            "title": "安全でない競合をインポートせずにバックアップ",
            "description": "検証、マージの戦略、RF エクスポートに含まれる内容を確認します。"
          },
          "settings": {
            "title": "統合ランタイムを設定",
            "description": "この専用の設定画面から、RF 処理、互換イベント、Home Assistant のエンティティ、ペアリングの保持を有効にします。"
          }
        },
        "safetyTitle": "セキュリティの境界",
        "snapshot": {
          "paired": "ペアリング済みの RF センサー",
          "binarySensors": "HA バイナリセンサー",
          "runtime": "統合ランタイム",
          "compatEvents": "レガシーイベントの出力",
          "bursts": "保存済みの診断用バースト",
          "externalEvents": "スタンドアロンイベントの互換性"
        },
        "jumpLabel": "RF Bridge のヘルプのセクションに移動",
        "title": "RF Bridge のセットアップと安全のガイド",
        "snapshotTitle": "現在のインストールのスナップショット",
        "snapshotUnavailable": "RF Bridge のライブスナップショットを利用できません",
        "loadFailed": "ヘルプの表示を読み込めませんでした。",
        "snapshotUnavailableHelp": "ガイドは引き続き利用できます。実行時のメタデータを読み込めませんでしたが、RF の動作は変更されていません。",
        "snapshotDescription": "現在の RF Bridge レジストリの、プライバシーに配慮した件数とスイッチです。生の RF コードは、ここには決して表示されません。",
        "failureIsolation": "RF Bridge のペアリング、認識、アラームの動作には影響しません。ガイドを再試行するか、他のタブを引き続き使用してください。",
        "description": "433 MHz のデバイスが RUBISE に届く仕組み、センサーを安全にペアリングする方法、診断の読み方、アラームの保護を弱めずにテストする方法を学びます。",
        "safetySummary": "生の RF フレームが、RF Bridge のペアリングと認識のマネージャーを迂回してはいけません。ペアリングは所有者を特定します。イベントが作動できるかどうかは、通常のセンサーマネージャー、ゾーン、モード、アラームの確認が引き続き決定します。",
        "loading": "RF Bridge のガイドを読み込み中…",
        "eventsOutputOnly": "これらのイベントは出力専用です。RUBISE は、他のシステムが発行した rf_bridge_* イベントには反応しません。",
        "eventField": "フィールド",
        "eventFieldType": "型",
        "eventFieldRequired": "必須"
      },
      "errors": {
        "codeOwnedByOtherSensor": "これらの RF コードのうち一つは、すでに別のセンサーに属しているため、保存されませんでした。そのセンサーを開くか、もう一度ペアリングしてください。"
      }
    },
    "esphome": {
      "title": "ESPHome マネージャー",
      "yamlBuilder": "YAMLビルダー",
      "devices": "管理対象のデバイス",
      "managedDevices": "管理対象の ESPHome デバイス",
      "discoveryResults": "検出結果",
      "relay": "リレー",
      "stateChecker": "ステートチェッカー",
      "alarmPanel": "アラームパネル",
      "manager": {
        "intro": "すでに Home Assistant に接続されている ESPHome デバイスを追加し、RUBISE Home Alarm のロールを割り当て、それ用に生成された、ロールごとのサービスを確認します。",
        "discoveryHint": "検出はオプトインです。検出されたデバイスは、追加するまで管理されません。",
        "discovering": "検出中…",
        "discover": "ESPHome を検出",
        "reloadBridge": "ブリッジを再読み込み",
        "addManually": "手動で追加",
        "noManagedDevices": "管理対象の ESPHome デバイスはまだありません。検出を使用するか、デバイスを手動で追加してください。",
        "discoveryIntro": "ESPHome デバイスは、Home Assistant のデバイス/エンティティのレジストリから検出されます。ロールの推定は慎重に行われます。保存する前に、ロールを確認するか、上書きしてください。",
        "noDiscoveryResults": "ESPHome デバイスが見つかりませんでした。ESPHome のノード/サービスのプレフィックスを使って、デバイスを手動で追加することもできます。",
        "availableEntities": "利用可能なエンティティ",
        "alreadyManaged": "すでに管理中",
        "addDevice": "管理対象の ESPHome デバイスを追加",
        "editDevice": "管理対象の ESPHome デバイスを編集",
        "fingerprint": {
          "actions": {
            "diagnostics": "診断",
            "refresh": "状態を更新",
            "openBuilder": "ファームウェアビルダーを開く",
            "openStage2": "ステージ 2 のファームウェアを開く",
            "reviewUnprotected": "保護なしのモードを確認"
          },
          "permission": {
            "enabled": "有効",
            "disabled": "無効",
            "unknown": "未検証"
          },
          "registration": {
            "ready": "登録済み",
            "unknown": "未検証",
            "pending": "登録待ち"
          },
          "labels": {
            "readinessReason": "準備状況",
            "actionRegistration": "必要なアクション",
            "haPermission": "HA のアクション権限",
            "lastManifest": "最後のファームウェアのマニフェスト"
          },
          "stage": "ステージ {{stage}}",
          "grow": {
            "ready": "初期化済み",
            "unknown": "未検証",
            "failed": "初期化に失敗しました"
          },
          "methods": {
            "unknown": "未報告",
            "enhanced_github": "強化 GitHub",
            "native_two_flash": "ネイティブ二回書き込み",
            "unprotected_native": "保護なしのネイティブ",
            "enhanced_local_copy": "強化ローカルコピー"
          },
          "notObserved": "未確認",
          "readiness": {
            "unknown": "準備状況は不明"
          },
          "refreshing": "指紋の状態を更新中…",
          "statusRefreshed": "指紋の準備状況を更新しました。",
          "title": "指紋のセキュリティと準備状況",
          "openingBuilder": "リンクされたファームウェアの定義を開いています…",
          "statusRefreshFailed": "指紋の準備状況を更新できませんでした。",
          "builderUnavailable": "このリーダーには、完全に一致する YAML ビルダーの定義がリンクされていません。",
          "help": "ファームウェアと物理モジュールのセキュリティは、ESPHome マネージャーが管理します。ユーザーのバインドと登録は、Credential Manager が管理します。"
        },
        "modern": {
          "notLinked": "未リンク",
          "relayTransport": {
            "healthy": "正常",
            "disconnected": "切断",
            "unknown": "プローブ未確認",
            "transport_unconfirmed": "トランスポートが未確認",
            "application_error": "Home Alarm のルートを利用できません"
          },
          "groups": {
            "credential_reader": "認証情報リーダー",
            "relay": "リレー",
            "alarm_panel": "アラームパネル",
            "other": "その他のデバイス",
            "state_checker": "ステートチェッカー"
          },
          "availability": {
            "online": "オンライン",
            "unavailable": "利用不可",
            "waiting": "待機中"
          },
          "actions": {
            "details": "詳細",
            "copy": "コピー",
            "testReader": "リーダーをテスト",
            "more": "その他の操作",
            "toggle": "{{name}} を有効または無効にする"
          },
          "sections": {
            "removed": "削除済みのデバイス",
            "suppressed": "抑制された検出"
          },
          "discovery": {
            "reachable": "到達可能",
            "unknownRole": "ロール不明",
            "prefixConflict": "プレフィックスの競合",
            "noLiveEntities": "ライブのエンティティなし",
            "addressConflict": "HA アドレスの競合",
            "resolveFirst": "先に HA で解決してください",
            "cleanupCandidate": "HA の整理の候補",
            "identityChanged": "ノードのIDが変更されました",
            "conflictHelp": "RUBISE は、自動では再リンクしません。先に、Home Assistant で、競合している ESPHome のエントリーを解決してください。"
          },
          "drawer": {
            "overview": "概要",
            "diagnostics": "診断",
            "entities": "エンティティ",
            "services": "サービス",
            "navigation": "デバイスの詳細"
          },
          "labels": {
            "role": "ロール",
            "state": "状態",
            "origin": "由来",
            "availability": "可用性",
            "entities": "エンティティ",
            "services": "サービス",
            "node": "ESPHome ノード",
            "lastEvent": "最後のイベント",
            "lastProbe": "最後のプローブ",
            "haDevice": "Home Assistant デバイス",
            "capabilities": "機能",
            "profile": "ロールのプロファイル",
            "probeResult": "プローブの結果",
            "readerChannel": "リーダーのチャンネル",
            "relayTransport": "リレーのトランスポート",
            "credentialClass": "認証情報のクラス",
            "inputs": "認証情報の入力",
            "lastActivity": "最後の安全なアクティビティ",
            "lastProbeSuccess": "最後に成功したプローブ",
            "bootAnnouncement": "起動通知",
            "transport": "Native API のトランスポート",
            "synchronization": "状態の同期",
            "pendingReboot": "保留中の再起動の理由",
            "recoveryLevel": "復旧のバックオフレベル"
          },
          "manual": "手動",
          "deviceCountOne": "デバイス 1 件",
          "deviceCount": "デバイス {{count}} 件",
          "unknownNode": "不明なノード",
          "outgoingServices": "Home Assistant から ESPHome へ",
          "navigation": "ESPHome マネージャーのビュー",
          "incomingServices": "ESPHome から Home Alarm へ",
          "health": {
            "online": "Home Assistant に接続しています。",
            "fingerprintReady": "指紋リーダーの準備ができています。",
            "disabled": "このデバイスは RUBISE で無効になっています。",
            "waiting": "リンクされたエンティティの状態を待っています。",
            "fingerprintAction": "指紋のセキュリティに確認が必要です。",
            "firmwareAction": "指紋のファームウェアに確認が必要です。",
            "unavailable": "現在利用できるリンク済みのエンティティはありません。"
          },
          "subtitle": "管理対象のデバイス {{count}} 件",
          "copied": "クリップボードにコピーしました。",
          "sectionHelp": {
            "removed": "検出から除外されています。",
            "discovered": "Home Assistant で見つかった候補です。",
            "suppressed": "自動の再検出はブロックされています。"
          },
          "entitySummary": "リンクされた Home Assistant エンティティ {{count}} 件",
          "notObserved": "再起動後は未確認",
          "noEntities": "リンクされた Home Assistant エンティティはありません。",
          "serviceCount": "受信 {{incoming}} 件 · 送信 {{outgoing}} 件",
          "copyFailed": "クリップボードにコピーできませんでした。",
          "noOutgoingServices": "このロールには、送信方向のサービスはありません。",
          "noIncomingServices": "このロールには、受信方向のサービスはありません。",
          "noFingerprint": "このリーダーは、指紋の機能を通知していません。",
          "noReaderDiagnostics": "このデバイスのロールには、リーダー固有の診断情報はありません。",
          "bootAnnouncement": {
            "pending": "保留中",
            "received": "受信済み"
          },
          "synchronization": {
            "pending": "保留中",
            "ready": "準備完了",
            "unavailable": "利用不可",
            "unknown": "未確認"
          },
          "transportHealthySyncUnavailable": "トランスポートは正常ですが、状態の同期を利用できません。",
          "form": {
            "role": "ロール",
            "chooseRole": "ロールを選択",
            "deviceLabel": "デバイスのラベル",
            "haDeviceId": "HA デバイスID",
            "noBuilderLink": "ビルダーとのリンクなし",
            "bridgeBehavior": "ブリッジの動作",
            "credentialReader": "認証情報リーダー",
            "entityIds": "リンクされたエンティティID",
            "suggestedRole": "推奨されるロール: {{role}}。",
            "node": "ESPHome のノード / サービスのプレフィックス",
            "builderModule": "リンクされた YAML ビルダーのモジュール",
            "deviceLabelHelp": "Home Alarm にのみ表示される表示名です。",
            "roleRequired": "保存する前に、管理対象デバイスのロールを選択してください。",
            "nodeHelp": "node_alarm_state_update のようなサービス名を作るために使用されます。",
            "roleHelp": "生成される受信と送信のサービスのプロファイルを制御します。",
            "haDeviceIdHelp": "任意のレジストリのデバイスIDです。利用できる場合は、検出によって自動で入力されます。",
            "entityIdsHelp": "文脈と、今後の機能の推定に使用される、任意のカンマ区切りのエンティティです。",
            "builderModuleHelp": "任意の関連付けです。ビルダーの YAML と、ライブのデバイス管理は、互いに独立しています。",
            "bridgeBehaviorHelp": "受信した ESPHome の警戒と解除のサービスは、渡されたコードまたは PINコードを使って、通常の Home Assistant のアラーム経路を使用します。PINコードやロックアウトの確認を迂回することはありません。"
          },
          "purge": {
            "title": "{{name}} を完全に削除",
            "resetSecurity": "モジュールのセキュリティをリセット",
            "keepSecurityHelp": "このリセットを行わない場合、モジュールはロックされたままです。RUBISE がパスワードを保持するため、モジュールは再び追加できます。",
            "deleteSlot": "テンプレートのスロットを一つ削除",
            "deleteAll": "すべての指紋テンプレートを削除",
            "warning": "この ESPHome の設定を完全に削除します。この世代の指紋の認証情報は、直ちに取り消されます。ハードウェアのクリーンアップは、可能な場合は今すぐ実行され、デバイスがオフラインの場合は、その廃止されたデバイスに対して保留のままになります。"
          },
          "confirm": {
            "restore": "{{name}} を復元しますか?",
            "rediscovery": "{{name}} の再検出を許可しますか?",
            "remove": "{{name}} を ESPHome マネージャーから削除しますか?その RUBISE のサービスと、派生した認証情報の権限は取り消されますが、履歴は保持され、デバイスは無効の状態で復元できます。"
          },
          "feedback": {
            "reloaded": "ESPHome ブリッジを再読み込みしました。",
            "purged": "管理対象の ESPHome デバイスを完全に削除しました。",
            "enabled": "デバイスを有効にし、ブリッジを再読み込みしました。",
            "disabled": "デバイスを無効にし、ブリッジを再読み込みしました。",
            "rediscoveryAllowed": "自動の再検出が、再び許可されました。",
            "saved": "管理対象の ESPHome デバイスを保存し、ブリッジを再読み込みしました。",
            "discoveryFound": "検出で、ESPHome デバイスの候補が {{count}} 件見つかりました。",
            "excluded": "管理対象の ESPHome デバイスを除外し、ブリッジを再読み込みしました。",
            "restored": "管理対象の ESPHome デバイスを、無効の状態で復元しました。",
            "operationFailed": "ESPHome マネージャーの操作が完了しませんでした。再試行する前に、デバイスの状態を更新してください。",
            "partialFailure": "設定は保存されましたが、後続の操作が保留中か、失敗しています。デバイスの状態を確認して、再試行してください。"
          },
          "deviceCount_one": "デバイス {{count}} 件",
          "subtitle_one": "管理対象のデバイス {{count}} 件"
        },
        "relay": {
          "labels": {
            "actionPermission": "HA のアクション権限",
            "expectedFirmware": "期待されるファームウェア",
            "observedFirmware": "観測されたファームウェア",
            "connection": "解決された接続",
            "connectionEvidence": "接続のエビデンス",
            "lastIngressResult": "最後の取り込みの結果",
            "actionRegistered": "RF アクションを登録済み",
            "lastIngress": "最後に受理された RF の取り込み",
            "ingressCounts": "取り込み 受信 / 受理 / 拒否"
          },
          "actions": {
            "regenerateV3": "新しいファームウェアを生成",
            "openBuilder": "リレーのファームウェアビルダーを開く"
          },
          "health": {
            "applicationError": "Native API の往復は動作していますが、統合 RF のルートを利用できません。",
            "firmwareUpdateRequired": "このデバイスのファームウェアは、このバージョンの RUBISE には古すぎるため、送信した内容がまったく届きません。"
          }
        }
      },
      "help": {
        "title": "ヘルプ",
        "required": "必須",
        "optional": "任意",
        "sensitive": "機密",
        "roles": {
          "alarm_panel": {
            "title": "アラームパネル",
            "description": "ライブの状態とポリシーの更新を受信し、警戒、解除、認証情報、ペアリング、緊急の意図を、RUBISE の通常のセキュリティの処理を通じて要求する、キーパッド/ディスプレイのデバイスです。"
          },
          "title": "管理対象のロール",
          "state_checker": {
            "title": "ステートチェッカー",
            "description": "アラームの状態、作動、センサー、ペアリング、SOS の更新を受信する、ディスプレイまたは LED のステータスデバイスです。引き続き Home Assistant が正となります。"
          },
          "relay": {
            "title": "RF 受信ブリッジ",
            "description": "生または正規化された RF センサーのアクティビティを受信し、RUBISE に転送します。このロールは、汎用の物理サイレン、ストロボ、出力リレーのコントローラーではありません。"
          }
        },
        "copyExample": "例をコピー",
        "builder": {
          "title": "YAML ビルダー",
          "description": "YAML ビルダーは、選択したボード、ディスプレイ、RUBISE のロールに対応した、サポート対象の初期設定とサービス契約を作成します。",
          "limit": "ESPHome ダッシュボード、コンパイラー、書き込みツールではありません。生成された YAML は、お使いの ESPHome 環境で検証し、シークレットは ESPHome のシークレットに保管し、コンパイルして、実際のハードウェアでテストしてから、頼りにしてください。",
          "supportedRoles": "対応するロール",
          "supportedBoards": "対応するボードのプリセット",
          "generatorVersion": "ジェネレーターの契約バージョン",
          "guideline": "生成された YAML は、唯一のサポート対象の設計ではなく、動作する例として扱ってください。ESPHome マネージャーの価値は、そのプロトコルにあります。Native API 上のロールベースのサービス、サービスのシグネチャによる検出、状態とポリシーの同期、接続の確認、RUBISE のコマンドのセキュリティです。同じサービスを実装した、調整済みまたは手書きの YAML も、同じようにサポートされます。"
        },
        "copySuccess": "例をコピーしました。",
        "direction": {
          "deviceToRubise": "デバイスから RUBISE へ",
          "rubiseToDevice": "RUBISE からデバイスへ"
        },
        "manager": {
          "title": "管理対象のデバイス",
          "description": "管理対象のデバイスは、Home Assistant に登録済みの ESPHome ノードを、RUBISE のロールに接続します。ロールによって、RUBISE が登録して呼び出す、ノード単位のサービスが決まります。",
          "discovery": "検出は候補を提案するだけです。デバイスを追加する前に、ノードのプレフィックスとロールを確認してください。ロールの推定は、意図的に慎重に行われます。カスタムの YAML サービスを変更した後は、ブリッジを再読み込みしてください。"
        },
        "troubleshooting": {
          "title": "トラブルシューティング",
          "item2": "状態が更新されない: status_ping を送信し、デバイスが有効でオンラインであることを確認してから、ESPHome と Home Assistant のログを確認します。",
          "item3": "コマンドが拒否された: command_result を読み、アラームの状態、モードの利用可否、PINコードのポリシー、権限、ロックアウトを確認します。",
          "item1": "サービスが見つからない: ノードのプレフィックス、ロール、生成された API サービス、ブリッジの再読み込み、Home Assistant のアクション権限を確認します。",
          "item4": "RF のアクティビティが無視される: RF 受信機のロールを確認し、有効な生のフレーム、または完全な正規化されたセンサーイベントのいずれかを送信します。",
          "item7": "ヘルプの例が古い: ここに表示されている実際のランタイムのサービス一覧を使用し、安全な診断情報とともに、スキーマのバージョンを報告してください。",
          "item6": "生成された YAML が検証に通らなくなった: ESPHome のリリースの変更点を比較して再生成し、ESPHome の検証とコンパイルをもう一度実行します。",
          "item5": "ディスプレイやキーパッドが正しく動作しない: 生成されたボード、ディスプレイ、回転、寸法、ピン、タッチ/キーマトリクスの設定を、実際のハードウェアと比較します。"
        },
        "openBuilder": "YAML ビルダーを開く",
        "availableRoles": "利用可能なロール",
        "limitations": {
          "title": "現在の制限事項",
          "item1": "ESPHome マネージャーは、ESPHome のファームウェアのコンパイル、書き込み、更新、復旧を行いません。",
          "item3": "RF 受信機のロールは、汎用の物理的なアラーム出力リレーの契約を提供しません。",
          "item2": "ロールの検出とハードウェアの推定は、提案であり、配線や機能の証明ではありません。",
          "item4": "カスタムの YAML とサードパーティのコンポーネントは、管理者の責任であり、ESPHome のリリースによって変わる場合があります。",
          "item5": "サービスが受け付けられたことは、RUBISE がリクエストを処理したことを確認するもので、物理的なディスプレイ、ブザー、リーダー、リレーが正しく動作したことの証明にはなりません。",
          "item6": "fingerprint_delete_all は、生成されたアラームパネルの YAML で、ローカルの互換用フックとして宣言されることがありますが、RUBISE は、現在、管理対象のランタイム契約を通じてこれを呼び出しません。"
        },
        "testing": {
          "title": "安全なテストの手順",
          "step1": "動作する復旧経路を確保し、展開済みの YAML をバックアップします。",
          "step4": "操作をテストする前に、status_ping を使用して、返された状態を確認します。",
          "step2": "書き込む前に、検証してコンパイルします。警告は、ハードウェアでの動作の証明にはなりません。",
          "step3": "Wi-Fi、Native API、暗号化、OTA、時刻の同期を確認します。",
          "step5": "アラームが解除され、有効なインシデントがない状態で、許可されたアクションを一度に一つずつテストします。",
          "step6": "実際のデバイスで、command_result、履歴、PINコードのロックアウトの動作、再接続の動作、物理的な入力を確認します。"
        },
        "filterRole": "ロールでサービスを絞り込み",
        "setup": {
          "title": "完全なセットアップのチュートリアル",
          "step1": "ESPHome をインストールし、Home Assistant に ESPHome インテグレーションを追加します。",
          "step4": "デバイスに書き込む前に、お使いの ESPHome 環境で、YAML を検証してコンパイルします。",
          "step2": "YAML ビルダーのモジュールを作成し、ロールと対応するハードウェアを選択して、YAML を生成します。",
          "step3": "置換設定、ピン、ディスプレイの配線、API の暗号化、OTA の認証、Wi-Fi のシークレットを確認します。",
          "step7": "ESPHome ブリッジを再読み込みし、Home Assistant の開発者ツールに、想定されるノード単位のサービスがあることを確認します。",
          "step5": "デバイスを Home Assistant に追加し、RUBISE のサービスを呼び出す場合は、「デバイスに Home Assistant のアクションの実行を許可する」を有効にします。",
          "step6": "管理対象のデバイスを開き、ノードを検出または追加して、そのサービスのプレフィックスを確認し、対応するロールを割り当てます。",
          "step8": "まず状態の同期をテストし、次に、アラームを解除した状態で、通常の許可された認証情報を使って、コマンドをテストします。"
        },
        "serviceReference": {
          "title": "サービスリファレンスの全体",
          "description": "サービスは、ESPHome のノードの範囲に限定されます。<NODE> を、設定したサービスのプレフィックスに置き換えてください。デバイスから RUBISE へのサービスは RUBISE が登録します。RUBISE からデバイスへのサービスは、デバイスの YAML で宣言する必要があります。"
        },
        "filterDirection": "方向でサービスを絞り込み",
        "pinPolicies": "外部プラットフォームの PINコードのポリシー",
        "copyError": "例をコピーできませんでした。",
        "custom": {
          "title": "生成された YAML またはカスタム YAML の変更",
          "warning": "展開済みの YAML を置き換える前に、別のファイルに再生成して、変更点を比較してください。ESPHome のバージョン、ボード、フレームワーク、ピン、コンポーネント、サービスのスキーマを変更するたびに、再検証してコンパイルしてください。",
          "description": "生成された YAML を、他のボード、ディスプレイ、キーパッド、レイアウト、追加のセンサーに合わせて調整したり、独自に書いたりすることを推奨します。ノードのプレフィックス、サービスのキー、フィールド名、フィールドの型は、このランタイムのリファレンスに合わせたままにしてください。RUBISE が依存しているのは、これだからです。書き直す場合は、生成された復旧と指紋保護のロジックを、維持するか再実装してください。"
        },
        "noFields": "このサービスには、ペイロードのフィールドがありません。",
        "sync": {
          "title": "状態、ポリシー、結果の同期",
          "authority": "警戒と解除の要求は、通常の RUBISE のコマンド経路に入ります。デバイスがコマンドの結果を受け取る前に、PINコードの権限、ロックアウト、モードの利用可否、作動状態のルール、グローバルな警戒状態のガードが適用されます。",
          "description": "デバイスのステータス ping は、RUBISE に、現在のアラームの状態と、アラームパネルの場合は、現在のコマンド/PINコードのポリシーを返すよう求めます。ステートチェッカーとアラームパネルの更新は、別のアラームのステートマシンを作るのではなく、バックエンドのスナップショットを運びます。"
        },
        "contract": {
          "device_policy_sync": "現在の PINコードの要件と、外部プラットフォームのポリシーを、アラームパネルに送信します。",
          "state_sync": "バックエンドのライブの状態のスナップショットを要求します。アラームパネルは、コマンドのポリシーの同期も受信します。",
          "intent_pipeline": "キーパッド、認証情報、ペアリング、SOS、強迫の意図を、対応する RUBISE のワークフローに渡します。",
          "sensor_pipeline": "有効な生の RF フレーム、または正規化されたセンサーのアクティビティを、適切な RUBISE のセンサー処理に渡します。",
          "device_feedback": "バックエンドのコマンドの結果を返し、デバイスが、受理、拒否、ロックアウト、エラーのフィードバックを表示できるようにします。",
          "event_or_state_update": "バックエンドが正とするイベントまたは状態のスナップショットを、デバイスに送信します。送信に失敗しても、アラームの状態は変わりません。",
          "pairing_event": "設定された RUBISE のペアリングのワークフロー向けに、ペアリングのシグナルを発行します。アラームのセンサーを直接作成することはありません。",
          "command_result": "RUBISE の通常のアラームのコマンド処理を実行し、対応している場合は、構造化されたコマンドの結果を、要求元の管理対象デバイスに返します。"
        },
        "unavailable": "ESPHome のヘルプは一時的に利用できません。管理対象のデバイスと YAML ビルダーは引き続き利用できます。",
        "nativeApiNotice": "RUBISE の ESPHome モジュールは、Home Assistant のネイティブ ESPHome API を使用します。これらの管理対象のサービス契約には、MQTT は必要ありません。",
        "description": "RUBISE 用に ESPHome デバイスをセットアップし、管理対象の各ロールを理解して、Native API のサービスリファレンスの全体を利用します。",
        "acceptedValues": "受け付ける値"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "クロック / SCK",
          "reset": "リセット / RST",
          "cs": "チップセレクト / SDA",
          "clockHelp": "RC522 の SPI クロックが必要です。",
          "mosiHelp": "コントローラーからリーダーへの出力です。",
          "misoHelp": "リーダーからコントローラーへの出力です。",
          "resetHelp": "任意です。IRQ は、通常、未接続のままにします。",
          "csHelp": "SDA と表記された RC522 のピンは、SPI のチップセレクトであり、I²C の SDA ではありません。"
        },
        "spi": {
          "title": "RC522 の SPI バス",
          "useBoardDefaults": "このボードの推奨 SPI ピンを使用",
          "custom": "カスタム SPI モード: クロック、MOSI、MISO をすべて選択する必要があります。",
          "resolved": "選択したボードから解決: クロック {clk}、MOSI {mosi}、MISO {miso}。",
          "unknownBoard": "このカスタムボードには、既知の SPI の既定値がありません。ボードの既定値をオフにして、三つの SPI ピンをすべて選択してください。"
        },
        "enable": "RC522 RFID/NFC リーダーを有効にする",
        "powerWarning": "RC522 には、3.3 V のみで給電してください。5 V に接続すると、リーダーが損傷する可能性があります。",
        "description": "RC522 には、完全な SPI バスが必要です。クロック、MOSI、MISO は、既定で、選択したボードのプロファイルから取得されます。"
      },
      "gpioPlanner": {
        "planning": "計画中…",
        "auto": "自動選択",
        "removeButton": "ボタンを削除",
        "displayEnable": "ディスプレイを有効にする",
        "moveUp": "ボタンを上に移動",
        "hold3": "3〜5 秒長押し",
        "moveDown": "ボタンを下に移動",
        "risky": "リスクのあるピン: {details}。",
        "custom": "カスタムの割り当て",
        "hold5": "5〜10 秒長押し",
        "ledEnable": "ステータス LED を有効にする",
        "addButton": "物理ボタンを追加",
        "press": "押す(3 秒未満)",
        "hold10": "10 秒以上長押し",
        "shared": "{source}、共有された {bus} バスのライン。",
        "unverified": "未検証のボードのピン: {details}。",
        "applied": "競合のない GPIO プランを適用しました。",
        "extendedTitle": "追加の GPIO を持つボードを使用しています",
        "resolve": "競合を解決 / 推奨設定を再適用",
        "displayHelp": "ボタンのみ、認証情報のみ、またはディスプレイのないパネルでは、無効にしてください。",
        "ledHelp": "パネルに、個別または RGB のステータス表示がない場合は、無効にしてください。",
        "insufficient": "選択したモジュールには、より多くの GPIO が必要です。報告された割り当てを確認してください。",
        "buttonLimit": "ボタンは最大八つです。完了した各長押しでは、離したときに、継続時間のアクションが一つだけ実行されます。",
        "capacity": "{roles} に使用できる安全な GPIO が残っていません。モジュールを無効にするか、キーパッドのサイズを小さくするか、下でより大きなボードを設定してください。",
        "extendedHelp": "選択した標準の ESP32 プロファイルの範囲外で、GPIO0〜GPIO99 を手動で入力できるようにします。バス以外の配線の重複や、電気的に無効とわかっている割り当ては許可されません。"
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "コピーしました",
          "copyYaml": "YAML をコピー",
          "copyKey": "キーをコピー",
          "download": "ダウンロード",
          "title": "生成された YAML",
          "downloadStageOne": "ステージ 1 をダウンロード",
          "downloadStageTwo": "ステージ 2 をダウンロード",
          "copyStageOne": "ステージ 1 の YAML をコピー",
          "copyStageTwo": "ステージ 2 の YAML をコピー",
          "stageOneTitle": "ステージ 1: モジュールのパスワードを更新",
          "savedApiKey": "この YAML 用に保存された API 暗号化キー",
          "stageTwoTitle": "ステージ 2: 新しいパスワードで再接続",
          "stageTwoLocked": "ステージ 1 の完了を確認すると、ステージ 2 が表示され、有効になります。",
          "stageOneAck": "ステージ 1 の書き込みに成功し、生成されたパスワードを手元に保管しました。",
          "savedApiKeyHelp": "このキーは、このビルダーモジュールに保存され、この YAML を再生成するときに再利用されます。",
          "stageTwoHelp": "このファイルを 二番目に書き込みます。同じ生成済みのパスワードを使用し、再度の更新は行いません。",
          "stageOneHelp": "このファイルを最初に書き込みます。現在のパスワードまたは工場出荷時のパスワードで接続し、新しく生成されたパスワードを書き込みます。"
        },
        "localTo": "を次の場所にコピーします:",
        "consider": "考慮する点:",
        "meta": {
          "noManualFiles": "手動のファイルは不要",
          "oneFlash": "ファームウェアの書き込み 1 回",
          "passwordBinding": "パスワードのバインド",
          "twoFlashes": "ファームウェアの書き込み 2 回",
          "stockEsphome": "標準の ESPHome コンポーネント",
          "manualCopy": "コンポーネントを手動でコピー",
          "offlineCompile": "ローカルコピーの後はオフラインで可能",
          "noModuleIdentity": "モジュールのIDの確認なし",
          "firstCompileInternet": "最初のコンパイルにインターネットが必要",
          "enhanced": "パスワードとアドレスのバインド"
        },
        "default": "推奨の既定",
        "title": "指紋モジュールのセキュリティ",
        "methods": {
          "native": {
            "title": "ネイティブ ESPHome の 二回書き込みによる保護",
            "risk": "二回の書き込みがどちらも必要です。生成されたパスワードを紛失したり、ステージ 2 を省略したりすると、モジュールにアクセスできなくなる可能性があります。",
            "body": "標準の ESPHome を使用します。ステージ 1 でモジュールのパスワードを変更し、ステージ 2 で同じパスワードで再接続して、パスワード変更の指示を削除します。"
          },
          "unprotected": {
            "title": "保護なしのネイティブ互換モード",
            "body": "標準のスロットベースの指紋の動作を、一回の書き込みで、外部コンポーネントなしで使用します。",
            "risk": "通信に成功しても、元の物理モジュールが特定されるわけではありません。登録済みのスロットが一致する互換品に置き換えられても、受け付けられる可能性があります。"
          },
          "github": {
            "title": "固定された GitHub リリースによる強化された保護",
            "risk": "最初のコンパイルには、GitHub へのアクセスが必要です。リリースは固定されており、意図的に新しいバージョンを選択したときにのみ変わります。",
            "body": "YAML を一つ貼り付けて、一度書き込むだけです。ESPHome は、変更できないリリースから、RUBISE のスタンドアロンの指紋コンポーネントをダウンロードします。接続後、RUBISE がランダムなモジュールのパスワードとアドレスをプロビジョニングして検証します。"
          },
          "local": {
            "title": "ローカルのコンポーネントコピーによる強化された保護",
            "risk": "ローカルのコピーを完全な状態に保ち、新しいコンポーネントのプロトコルを選択するときは、手動で更新する必要があります。",
            "body": "五つのコンポーネントファイルを ESPHome の components フォルダーに手動でコピーした後は、オンラインのコンパイルへの依存なしに、同じ強化されたコンポーネントを使用します。"
          }
        },
        "localFiles": "コピー先には、次のファイルだけが含まれている必要があります:",
        "localIntro": "コンポーネントのみのリリースをコピーするか、次をコピーします:",
        "nativeWarning": "ステージ 2 の前に、ステージ 1 を完了してください。生成された二つのファイルは、同じパスワードを共有します。安全に保管してください。RUBISE が診断情報にパスワードを出力することはありません。"
      },
      "builder": {
        "addModule": "モジュール/デバイスを追加",
        "addModuleHeading": "ESPHome モジュールを追加",
        "cancel": "キャンセル",
        "close": "閉じる",
        "configureRc522": "RC522 を設定",
        "copied": "コピーしました",
        "copySecrets": "secrets.yaml をコピー",
        "currentGenerator": "現在のジェネレーター",
        "definitionValid": "定義は有効です",
        "definitionValidWarnings": "定義は有効です(警告あり)",
        "delete": "削除",
        "deleteConfirm": "{{name}} を削除しますか?",
        "downloadSecrets": "secrets.yaml をダウンロード",
        "duplicate": "複製",
        "edit": "編集",
        "editModule": "ESPHome モジュールを編集",
        "empty": "ハードウェアモジュールはまだありません。リレー、ステートチェッカー、アラームパネル、認証情報リーダーのモジュールを追加すると、最初の ESPHome の YAML を生成できます。",
        "expandedHint": "現在の配線プレビューの拡大表示です。",
        "generate": "生成",
        "generatedSecrets": "生成された secrets.yaml",
        "generatedSecretsHelp": "このファイルには、メインの YAML が参照するシークレット名の、平文の値が含まれています。これらのエントリーを ESPHome の secrets.yaml に追加するか、既存のファイルにマージしてください。",
        "intro": "保存されたモジュールの定義から、Home Alarm のハードウェア用の YAML を作成します。リレー、ステートチェッカー、アラームパネル、認証情報リーダーの生成は、このビルダーの手順を共有します。",
        "moduleDeleted": "モジュールを削除しました。",
        "moduleLabel": "モジュールのラベル",
        "moduleLabelHelp": "このパネルに表示される、保存されたビルダーの名前です。表示名、スラッグ、シークレット名の既定値のもとにもなります。",
        "moduleType": "モジュールの種類",
        "moduleTypeHelp": "ハードウェアの役割を選択します。リレー、ステートチェッカー、アラームパネル、認証情報リーダーは、同じビルダーの手順を使用しますが、対応する操作のみが表示されます。",
        "needsConfiguration": "設定が必要",
        "noYamlUntilValid": "検証に合格するまで、YAML は表示されません。ESPHome のコンパイルは、引き続き Home Assistant の外で行われます。",
        "notValidated": "未検証",
        "save": "保存",
        "saving": "保存中…",
        "scaffold": "ひな形",
        "scaffoldOnly": "この種類の YAML 生成は、v1 ではひな形のみです。",
        "toolbarHint": "このビルダーは、設定と生成された構造を検証しますが、Home Assistant 内で ESPHome のコンパイルは行いません。",
        "validate": "検証",
        "validationBlocked": "定義の検証により、生成がブロックされました。",
        "validationPassed": "定義の検証に合格しました。ESPHome の CLI による検証とコンパイルは、別の確認です。",
        "validationWarnings": "定義の検証に合格しましたが、警告があります。ESPHome の CLI による検証とコンパイルは、別の確認です。",
        "wiringPreview": "配線のプレビュー",
        "zoomTip": "ヒント: 細かい配線の確認には、ブラウザーのズームやピンチズームが便利です。",
        "guidelineTitle": "生成された YAML は出発点です",
        "guidelineNotice": "生成されたままでも動作しますが、目安として扱い、ご自身のハードウェアや用途に合わせて調整してください。本当の価値は、ESPHome マネージャーのプロトコルにあります。ノードのプレフィックスと、役割ごとのサービス名とフィールドを維持している ESPHome デバイスであれば、どれでも検出し、アラームと同期し、接続を確認して、そのコマンドを RUBISE の通常のセキュリティチェックに通します。サービスの一覧は、ヘルプにあります。"
      },
      "ui": {
        "actionButtons": "アクションボタン",
        "activeBuzzer": "アクティブブザー",
        "activeBuzzerSounder": "アクティブブザー / サウンダー",
        "advanced": "詳細設定",
        "advancedPathBoardsNotListed": "上記にないボード向けの詳細設定です。ESPHome のボード ID を正確に入力してください。",
        "alarmPanelWiringGuide": "アラームパネルの配線ガイド",
        "alarmPanelWiringPreview": "アラームパネルの配線プレビュー",
        "allListedLevelsEmittedExactly": "表示されているレベルは選択したとおりに出力されます。NONE ではファームウェアログが無効になり、DEBUG、VERBOSE、VERY_VERBOSE ではシリアル UART ログ（115200 ボー）も有効になります。",
        "allowedControlledBenchSetupBut": "管理された環境での検証用セットアップでは許可されますが、有効な間は近くにいる誰でもフォールバック AP に接続できるため、強くお勧めしません。",
        "allowedControlledBenchSetupBut2": "管理された環境での検証用セットアップでは許可されますが、強くお勧めしません。",
        "alwaysRequirePinLocally": "常にローカルで PIN を要求する",
        "anyInputCapableGpioChoose": "入力に対応した任意の GPIO を選択します。この ESP32 ピンを指紋モジュールの TX パッドに配線してください。",
        "anyOutputCapableGpioChoose": "出力に対応した任意の GPIO を選択します。この ESP32 ピンを指紋モジュールの RX パッドに配線してください。",
        "apiEncryptionKeyCopied": "API 暗号化キーをコピーしました。",
        "apiEncryptionKeyGeneratedSave": "API 暗号化キーを生成しました。この YAML で使用するには、モジュールを保存してください。",
        "apiEncryptionKeyValue": "API 暗号化キーの値",
        "apiSecretName": "API シークレット名",
        "arduinoDefaultAlarmPanelCredential": "アラームパネル、認証リーダー、状態チェッカーのビルドでは Arduino が既定ですが、別のフレームワークを試す場合は切り替えられます。",
        "armingRepeatInterval": "警戒開始中の繰り返し間隔",
        "assignManagedSensor": "管理対象センサーを割り当ててください",
        "backendStillValidatesEveryCommand": "バックエンドは引き続きすべてのコマンドを検証します。この設定は、ハードウェアパネルがローカルで確認を求めるタイミングのみを制御します。",
        "backlightGpio": "バックライト GPIO",
        "base64Hint": "ESPHome には、32 バイトのランダムなデータから生成した base64 の値が必要です。",
        "beepDuringArmingCountdown": "警戒開始のカウントダウン中にビープ音を鳴らす",
        "beepDuringTrigger": "アラーム作動中にビープ音を鳴らす",
        "beepSensorEvents": "センサーイベント時にビープ音を鳴らす",
        "beepStateChanges": "状態変化時にビープ音を鳴らす",
        "bindEachLed": "各 LED 出力を RUBISE の管理対象センサーに紐付けます。これにより、従来固定されていた {{first}}、{{second}} などの名前が置き換えられます。",
        "blueLed": "青 LED",
        "boardIdHint": "ESPHome のボード ID はフレームワークとは別に選択します。リレーは既定で ESP-IDF、アラームパネル、認証リーダー、状態チェッカーは既定で Arduino です。",
        "boardPreset": "ボードのプリセット",
        "boardSpiDefaults": "ボードの SPI 既定値を使用",
        "builderGeneratesEsphomeMatrixKeypad": "ビルダーは ESPHome の matrix_keypad と key_collector を生成します。2 を押して 4 と読み取られる、または A が * と読み取られる場合は、行と列の配線が入れ替わっています。",
        "buzzerBeepDuration": "ブザーのビープ時間",
        "buzzerSignalGpio": "ブザー信号 GPIO",
        "buzzerVoltage": "ブザーの電圧",
        "chooseHomeAlarmManagedSensor": "この LED を点灯させる RUBISE の管理対象センサーを選択します。",
        "clearGpios": "GPIO をクリア",
        "clockFormat": "時計の形式",
        "colorTag": "カラータグ",
        "columnsFirst": "列が先",
        "columnsFirst2": "列が先",
        "commandFeedbackWakeDuration": "コマンドフィードバック時の画面点灯時間",
        "commonAnodeShownFourthLed": "コモンアノードは 4 本目の LED ピンとしてのみ表示されます。電源/コモンの配線は意図的に描画していません。",
        "commonCathodeShownFourthLed": "コモンカソードは 4 本目の LED ピンとしてのみ表示されます。グランド/コモンの配線は意図的に描画していません。",
        "compactDashboardLayoutEnabledLarger": "センサー数が多い場合は、コンパクトなダッシュボードレイアウトが有効になります。",
        "connectPn532Sck": "PN532 の SCK に接続します。",
        "connectorOrder": "コネクターの順序",
        "connectorOrderCurrently": "現在のコネクターの順序は {{order}} です。",
        "connectorOrderPreviewNote": "コネクターの順序: {{order}} · プレビューにはビルダーで現在選択されている GPIO が使用されます。",
        "connectorShort": "コネクター: {{order}}",
        "controlsSmallClockShownGenerated": "生成されるアラームパネルのディスプレイに表示される小さな時計を設定します。",
        "copied": "コピーしました！",
        "copy": "コピー",
        "copyFailedSelectTextCopy": "コピーに失敗しました。テキストを選択して手動でコピーしてください。",
        "credentialOutput": "認証情報の出力",
        "credentials": "認証情報",
        "currentlyDisabled": "現在は無効です",
        "customBoardHasNoKnown": "このカスタムボードには既知の SPI 既定値がありません。バスの 3 本のピンをすべて選択してください。",
        "customSpiStored": "カスタム SPI バスのピンは、このパネルの定義に保存されます。",
        "dedicatedPn532ChipSelectPin": "PN532 専用のチップセレクトピンです。",
        "defaultBackendBehaviorRequiresPin": "RUBISE で別途設定しない限り、バックエンドの既定の動作では警戒解除に PIN が必要です。",
        "defaultOneBeepPerSecond": "既定では、パネルが保留中/警戒開始中のモードの間、1 秒に 1 回ビープ音が鳴ります。",
        "defaultPathLowCurrentActive": "3.3V の GPIO から直接駆動できる、低電流のアクティブブザー向けの既定の接続方法です。",
        "definitionValidationFoundIssues": "定義の検証で問題が見つかりました。",
        "definitionValidationPassed": "定義の検証に合格しました。",
        "deviceSlug": "デバイスのスラッグ",
        "disabled": "無効",
        "disabledBecauseSetupApOpen": "セットアップ AP が開放されているため無効です。",
        "discreteLedCount": "単体 LED の数",
        "display": "ディスプレイ",
        "displayBacklight": "ディスプレイのバックライト",
        "displayDisabled": "ディスプレイ無効",
        "displayI2cAddress": "ディスプレイの I2C アドレス",
        "displayPreset": "ディスプレイのプリセット",
        "displayReset": "ディスプレイのリセット",
        "displayUpdateInterval": "ディスプレイの更新間隔",
        "displayedHomeAssistantUsedFallback": "Home Assistant に表示され、フォールバック用セットアップアクセスポイントの名前にも使われます。",
        "displayedHomeAssistantUsedSetup": "Home Assistant に表示され、セットアップ AP のラベルにも使われます。",
        "eachLedSlotBindsOne": "各 LED スロットは 1 つの管理対象センサーに紐付けられます。複数の LED を同時に点灯したままにできます。",
        "editMs": "ミリ秒で編集",
        "editSeconds": "秒で編集",
        "effectiveMatrixMapping": "有効なマトリクスのマッピング",
        "enableActiveBuzzerSounder": "アクティブブザー / サウンダーを有効にする",
        "enableAs608GrowFingerprintReader": "AS608 / Grow 指紋リーダーを有効にする",
        "enableMatrixKeypad": "マトリクスキーパッドを有効にする",
        "enablePhysicalActionButtons": "物理アクションボタンを有効にする",
        "enablePn532NfcReaderSpi": "PN532 NFC リーダー（SPI）を有効にする",
        "enabledDefaultPanelSoundsAlive": "アラーム作動中にパネルが動作していることが分かるよう、既定で有効になっています。",
        "enabledLedChannels": "有効な LED チャンネル",
        "enablesDetailedFingerprintComponentMessages": "ロガーレベルが DEBUG 以上の詳細度のときに、指紋コンポーネントの詳細なメッセージを有効にします。選択したロガーレベルが優先され、リーダーが使用する場合は GPIO1/GPIO3 が引き続き予約されます。",
        "encryptedApiKeyEsphome2026": "API キーで暗号化（ESPHome 2026.9 以降）",
        "esp32ControllerOutputPn532Mosi": "ESP32 コントローラーの出力から PN532 の MOSI へ。",
        "espIdfDefaultRelayBuilds": "リレーのビルドでは ESP-IDF が既定です。",
        "espIdfDefaultsCanVery": "ESP-IDF の既定値は、配線に余裕のない OLED には短すぎる場合があります。ディスプレイが NACK を返す、または断続的に失敗する場合は 10ms または 13ms を使用してください。",
        "esphomeApiEncryptionExpectsBase64": "ESPHome の API 暗号化には、ちょうど 32 バイトのランダムなデータから生成した base64 が必要です。",
        "esphomeDefault50khz": "ESPHome の既定値（50kHz）",
        "esphomeDeviceBuilderOlderThan": "ESPHome Device Builder が 2026.9 より古く、OTA 暗号化を認識しない場合にのみ使用してください。パスワードで更新は認証されますが、ファームウェアは暗号化されずに送信され、ESPHome 2026.9 以降ではフラッシュと RAM の無駄になるという警告が表示されます。すでに暗号化ファームウェアで動作しているデバイスは、古いビルダーで更新する前に、2026.9 以降のビルダーからこのモードで 1 回インストールする（または USB で書き込む）必要があります。",
        "esphomeFrameworkDefault": "ESPHome/フレームワークの既定値",
        "esphomeManagerCompatibility": "ESPHome Manager との互換性",
        "esphomeNodeNameHaService": "ESPHome のノード名です。HA サービスのプレフィックスでは、ダッシュがアンダースコアになります。",
        "esphomeNodeNameKeepLowercase": "ESPHome のノード名です。小文字とダッシュで入力してください。",
        "esphomeNodeNameLowercaseLetters": "ESPHome のノード名です。小文字、数字、ダッシュを使用してください。",
        "esphomeReportsDisplayCommunicationFailed": "ESPHome がディスプレイとの通信失敗を報告する場合は、まず既定値または 50kHz を試し、I2C スキャンのログでアドレスを確認してから、SDA/SCL の配線とプルアップを確認してください。",
        "esphomeSecretsYamlReferences": "ESPHome の secrets.yaml 参照を使用",
        "expandPreview": "プレビューを拡大",
        "expandTimingLedBehaviorControls": "展開すると、タイミングと LED の動作の設定が表示されます。一般的な配線の画面をすっきりさせるため、既定では非表示です。",
        "expandedViewDisplayBusPer": "ディスプレイバスとセンサーごとの LED 出力の拡大表示です。",
        "expandedViewEsp32RelayBoard": "ESP32 リレーボードと RF 受信機の配線経路の拡大表示です。",
        "expandedViewKeypadDisplayLeds": "キーパッド、ディスプレイ、LED、ブザー、オプションモジュールの配線の拡大表示です。",
        "fingerprintReader": "指紋リーダー",
        "fingerprintSensing": "指紋検出",
        "fingerprintStartupDiagnostics": "指紋の起動時診断",
        "fingerprintUartBaudRate": "指紋 UART のボーレート",
        "fingerprintWorkflow": "指紋の {{action}} ワークフローを開きました。書き込む前に、生成されたファームウェアを確認してください。",
        "fingerprintWorkflowStage": "指紋の {{action}} ワークフローをステージ {{stage}} で開きました。強調表示されたファームウェアのステージを確認、ダウンロードし、書き込んでください。",
        "firmwareUpdatesApiEncryptionKey": "ファームウェアの更新には API 暗号化キーが使われるため、アップロードは暗号化され、別途 OTA パスワードは不要です。ESPHome Device Builder 2026.9 以降が必要です。デバイスが 2026.9 より古い ESPHome でビルドされたファームウェアで動作している場合、ビルダーは暗号化された更新を送信しません。2026.9 以降のビルダーからレガシーモードで 1 回インストールし、その後で元に戻してください。",
        "firstKeypadWiresInterpretedColumns": "キーパッドの先頭のワイヤーが列、残りのワイヤーが行として扱われます。",
        "firstKeypadWiresInterpretedRows": "キーパッドの先頭のワイヤーが行、残りのワイヤーが列として扱われます。",
        "followRubiseBackendPolicy": "RUBISE バックエンドのポリシーに従う",
        "framework": "フレームワーク",
        "friendlyDeviceName": "デバイスの表示名",
        "future": "今後対応予定",
        "generatedPanelServicesMatchAlarm": "生成されるパネルのサービスは alarm_panel ロールに対応します: alarm_state_update、alarm_triggered、sensor_activity、pairing、command_result、ライブの command_policy_update、および送信側の arm/disarm/keypad_intent 呼び出しです。アラームパネルは MQTT ではなく、Home Assistant の ESPHome API サービスを使用します。",
        "generatedServicesMatchCredentialReader": "生成されるサービスは credential_reader ロールに対応します: 標準の credential_scan 入力に加え、対応するリーダーのフィードバック、登録、識別、ステータスのサービスです。このデバイスは警戒/警戒解除の操作を公開せず、認証情報をローカルで承認することもありません。",
        "generationBlockedValidation": "検証により生成がブロックされました。",
        "genericSensorType": "汎用",
        "gpio4RecommendedDefaultCommonEsp32": "一般的な ESP32 リレーのビルドでは GPIO4 が推奨の既定値です。GPIO39 を超えるピンは計画用に表示されますが、ESP32 では検証によりブロックされます。",
        "gpioAssignments": "GPIO の割り当て",
        "gpioNumber": "GPIO 番号",
        "greenLed": "緑 LED",
        "ground3v3OtherCommonReturn": "配線を見やすくするため、グランド、3V3、その他の共通リターン経路は意図的に省略しています。",
        "groundReturnShownPinoutRouted": "グランド/リターンはピン配置としてのみ表示されます。配線プレビューには信号経路のみが描画されます。",
        "howLongDisplayStaysAwake": "状態の変化または再接続の後、ディスプレイが点灯したままになる時間です。",
        "howLongEachSensorLed": "動作の検知後、各センサー LED が点灯したままになる時間です。",
        "howLongPairingSuccessDuplicate": "ペアリングの成功/重複/失敗のメッセージが表示される時間です。",
        "howLongSensorActivityStays": "センサーの動作がディスプレイに表示される時間です。",
        "howLongStartupScreenStays": "起動後に起動画面が表示される時間です。",
        "howLongStartupStatusLed": "起動後に、起動ステータスと LED のセルフテストが有効な時間です。",
        "howManyPerSensorLeds": "このダッシュボードが駆動する、センサーごとの LED の数です。",
        "i2cAddress": "I2C アドレス",
        "i2cBusSpeed": "I2C バス速度",
        "i2cDisplayHeader": "I2C ディスプレイのヘッダー",
        "i2cTimeout": "I2C タイムアウト",
        "inputFeedbackWakeDuration": "入力フィードバック時の画面点灯時間",
        "integratedHomeAlarmRfBridge": "統合型 RUBISE RF Bridge",
        "keep0DoNotWant": "ハートビート通信でパネルのディスプレイを点灯させたくない場合は、0 のままにしてください。",
        "keypad": "キーパッド",
        "keypadConnectorStatus": "キーパッドのコネクター順序を {{order}} に設定しました。有効な行: {{rows}}。有効な列: {{columns}}。",
        "keypadDisabled": "キーパッド無効",
        "keypadRecommendedDefaults": "推奨の既定値: A = 警戒（在宅）、B = 警戒（外出）、C = 入力をクリア、D = 警戒解除。# キーで警戒解除を確定でき、* キーで入力した PIN をクリアできます。",
        "keypadSize": "キーパッドのサイズ",
        "keypadTransposedHint": "キーパッドの押下が入れ替わって見える場合は、すべてのピンを手作業で書き換えるのではなく、上のコネクター順序の切り替えを使用してください。",
        "keypadWithSize": "キーパッド {{size}}",
        "label": "ラベル",
        "ledCommandDuration": "LED のコマンド表示時間",
        "ledCommandFeedback": "コマンドフィードバック時の LED",
        "ledDuringPairing": "ペアリング中の LED",
        "ledHeartbeatDuration": "LED のハートビート表示時間",
        "ledHoldDuration": "LED の保持時間",
        "ledPairingResult": "ペアリング結果時の LED",
        "ledSelfTestDuration": "LED のセルフテスト時間",
        "ledSensorEventDuration": "LED のセンサーイベント表示時間",
        "ledSensorEvents": "センサーイベント時の LED",
        "ledSlotCount": "LED スロット数",
        "ledStartupSelfTest": "LED の起動時セルフテスト",
        "ledStateHeartbeat": "状態ハートビート時の LED",
        "ledStateUpdates": "状態更新時の LED",
        "ledTriggeredAlarm": "アラーム作動時の LED",
        "ledType": "LED の種類",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "レガシー OTA パスワード（2026.9 より古い ESPHome Device Builder 用）",
        "lengthEachOffBeepPulse": "ビープ音の各オン/オフパルスの長さです。",
        "loggerLevel": "ロガーレベル",
        "lowCurrent33vActive": "低電流の 3.3V アクティブブザーは ESP32 の GPIO から直接駆動できることが多いですが、事前に消費電流を確認してください。",
        "lowerValuesMakeKeypadPresses": "値を小さくすると、キーパッドの入力が画面に速く反映されますが、再描画の回数が増えます。",
        "lowerValuesRedrawOledMore": "値を小さくすると、OLED の再描画が頻繁になり、変更がより速く反映されます。",
        "managedSensor": "管理対象センサー",
        "managedSensorLabelsComeHome": "管理対象センサーのラベルは RUBISE から取得されます。信号経路を見やすくするため、電源とグランドは省略しています。",
        "managedSensorLedMap": "管理対象センサーの LED マップ",
        "manualBoardId": "ボード ID を手動入力",
        "mapsOneGpioOutputOne": "1 つの GPIO 出力を、1 つの管理対象センサーの動作インジケーターに割り当てます。",
        "matrixColumns": "列: {{pins}}",
        "matrixRows": "行: {{pins}}",
        "milliseconds": "ミリ秒",
        "moduleDuplicated": "モジュールを複製しました。",
        "moduleSaved": "モジュールを保存しました。",
        "mostGrowCompatibleReaders57600": "Grow 互換のリーダーのほとんどは 57600 を使用します。リーダーのドキュメントで別の速度が指定されている場合にのみ変更してください。",
        "mostSmallOleds0x3cTry": "小型の OLED のほとんどは 0x3C を使用します。パネルが応答しない場合は 0x3D を試してください。",
        "mustLeast8CharactersUsed": "使用する場合は 8 文字以上である必要があります。",
        "n100khzStandardMode": "100kHz - 標準モード",
        "n10khzConservativeOledDefault": "10kHz - 安全寄りの OLED 既定値",
        "n10khzTroubleshootingLongWires": "10kHz - トラブルシューティング / 長い配線",
        "n10msRecommendedEspIdfOled": "10ms - ESP-IDF の OLED トラブルシューティングに推奨",
        "n13msEspIdfMaximum": "13ms - ESP-IDF の最大値",
        "n1Led": "LED 1 個",
        "n2Leds": "LED 2 個",
        "n33vActiveBuzzer": "3.3V アクティブブザー",
        "n33vActiveBuzzerDirect": "3.3V アクティブブザー · 電流が小さければ GPIO で直接駆動可能",
        "n3Leds": "LED 3 個",
        "n3x3KeypadsCanCollectDigits": "3x3 キーパッドでは数字の 1～9 のみを入力できます。警戒/警戒解除のコマンドにはアクションボタンを追加してください。",
        "n433MhzRfReceiver": "433 MHz RF 受信機",
        "n50khzConservative": "50kHz - 安全寄り",
        "n50khzModerate": "50kHz - 標準的",
        "n50msArduinoStyleForgivingTimeout": "50ms - Arduino 方式の余裕あるタイムアウト",
        "n5vActiveBuzzer": "5V アクティブブザー",
        "n5vActiveBuzzerDriverTransistor": "5V アクティブブザー · ドライバー/トランジスタが必要",
        "n5vActiveBuzzersShouldDriven": "5V のアクティブブザーは、ESP32 のピンから直接ではなく、トランジスタまたはドライバー段を介して駆動してください。",
        "noBoardSelected": "ボードが選択されていません",
        "noManagedSensorsAvailableYet": "利用できる管理対象センサーがまだありません。先にセンサー/デバイスの画面で追加し、その後ここに戻って LED スロットに割り当ててください。",
        "noOutgoingServices": "送信サービスなし",
        "noTagGeneric": "タグなし / 汎用",
        "none": "なし",
        "normalizedEsphome": "ESPHome で正規化済み",
        "notUsed": "使用しない",
        "offDefaultBecauseStateChanges": "状態の変化は通常すでに画面に表示されるため、既定ではオフです。",
        "offDefaultKeepNormalActivity": "通常の動作時に静かに保つため、既定ではオフです。",
        "oledDisplay": "OLED ディスプレイ",
        "oneTwoThreeChannelsDepending": "実際に配線した LED の色の数に応じて、1 つ、2 つ、または 3 つのチャンネルを使用します。",
        "openSectionTuneDisplayWording": "このセクションを開くと、起動、センサーイベント、アラームのオーバーレイ、ペアリング時のディスプレイの文言を調整できます。",
        "openSectionTuneTextPrinted": "このセクションを開くと、パネルの画面に表示されるテキストを調整できます。下の各グループは、パネル操作中の異なる場面に対応します。",
        "openSetupApWithoutPassword": "パスワードなしの開放型セットアップ AP",
        "optionalBacklightControlTftPresets": "TFT プリセット用の任意のバックライト制御です。",
        "optionalConnectReaderPinExplicitly": "任意です。リーダーの WAKEUP、TOUCH、または指検出と明記されたピンにのみ接続し、それ以外は空のままにしてください。",
        "optionalModules": "オプションモジュール",
        "optionalOledsRequiredSomeTft": "OLED では任意ですが、一部の TFT プリセットでは必須です。",
        "optionalResetLineDisplaysExpose": "リセットラインを備えたディスプレイ向けの任意のリセットラインです。",
        "optionalTftBacklightControl": "任意の TFT バックライト制御です。",
        "otaPasswordValue": "OTA パスワードの値",
        "otaSecretName": "OTA シークレット名",
        "otaUpdateSecurity": "OTA 更新のセキュリティ",
        "outputStaysConfiguredHoldTime": "紐付けたセンサーが動作を報告すると、この出力は設定した保持時間の間オンのままになります。",
        "pairingResultWakeDuration": "ペアリング結果時の画面点灯時間",
        "pathDesignedActiveBuzzersBuilt": "この接続方法は、発振回路を内蔵したアクティブブザー向けです。ESP32 がブザーをオン/オフするだけでアラームのビープ音が鳴ります。",
        "pinMaxLength": "PIN の最大桁数",
        "pinPolicyArming": "警戒時の PIN ポリシー",
        "pinPolicyDisarming": "警戒解除時の PIN ポリシー",
        "pinoutPreview13Discrete": "単体 LED 1～3 個のピン配置プレビュー",
        "pinsColumnsThenRows": "ピン 1～{{count}} は列、ピン {{start}}～{{end}} は行として扱われます。",
        "pinsRowsThenColumns": "ピン 1～{{count}} は行、ピン {{start}}～{{end}} は列として扱われます。",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> グランド",
        "pn532OutputEsp32ControllerInput": "PN532 の出力から ESP32 コントローラーの入力へ。",
        "pn532SpiClock": "PN532 SPI クロック",
        "pn532SpiWiring": "PN532 SPI の配線",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3（お使いのボードを確認してください）",
        "presetsLimitedVerifiedEsphomeDriver": "プリセットは、広く流通する名称ではなく、検証済みの ESPHome ドライバーとバスの組み合わせに限定されています。",
        "previewShowsCurrentDisplayBus": "プレビューには、現在のディスプレイバスの配線と、RUBISE の管理対象センサーに紐付けた LED スロットのマップが表示されます。",
        "previewShowsPhysicalReceiverWiring": "プレビューには、受信機の物理的な配線のみが表示されます。",
        "quickVisualCheckBeforeSaving": "保存または書き込みの前に行う簡単な目視確認です。現在のピン計画、コネクターの順序、オプションモジュールが表示されます。",
        "rc522GndGround": "RC522 GND -> グランド",
        "rc522ResetNotConnected": "RC522 RESET -> 未接続",
        "rc522Vcc3v3": "RC522 VCC -> 3V3 のみ",
        "readsIso14443NfcTags": "ISO 14443-A の NFC タグを読み取り、すべての UID を RUBISE の認証情報マネージャーに送信します。",
        "recommendedAlternativeRc522Rc522Pn532": "RC522 の代替として推奨されます。RC522 と PN532 は、1 つのパネル定義で同時に使用できません。",
        "recommendedDefaultGpio4DataCommon": "推奨の既定値: 一般的な ESP32 リレーのビルドでは、DATA に GPIO4 を使用します。プレビューはビルダーで現在選択されている内容に従います。",
        "recommendedGpios": "推奨の GPIO を使用",
        "recommendedGpiosMirrorKnownGood": "推奨の GPIO は、動作実績のある従来のコントローラーのレイアウトに合わせています。配線が異なる場合は調整してください。",
        "recommendedGpiosPreselectedWorkingBaseline": "推奨の GPIO は、動作する基本構成として事前に選択されています。配線に合わせて変更してください。",
        "recommendedHomeAssistantAllowsAction": "推奨。Home Assistant が PIN なしでの操作を許可している場合でも、誤作動を防ぐため、送信前に # を 1 回押すことを必須にします。",
        "redLed": "赤 LED",
        "relayConnectionCaption": "プレビューには、受信機の物理的な接続のみが表示されます: DATA -> {{pin}}、および 3V3 と GND。",
        "relayManagerCompat": "生成されたリレーのバーストは {{burst}} 経由で送信され、ノードは {{ping}} で自身を通知し、リレーはマネージャー主導の同期用に {{outgoing}} を公開します。現在のリレーのロールプロファイル: 受信 {{incoming}}。",
        "relayV3SendsRawRf": "リレーは、管理対象の統合 RF Bridge 経路を通じて、未加工の RF バーストを送信します。",
        "relayV3WorkflowOpenedRegenerate": "デバイスのファイルを開きました。再生成して内容を確認し、ご自身でデバイスに書き込んでください。",
        "relayWiringGuide": "リレーの配線ガイド",
        "relayWiringPreview": "リレーの配線プレビュー",
        "requireConfirmationPinFreeActions": "PIN なしの操作に確認を要求する",
        "resolvedSpiBus": "解決された SPI バス: CLK {{clk}}、MOSI {{mosi}}、MISO {{miso}}。",
        "rfBurstReceived": "RF バーストを受信しました",
        "rfBurstTarget": "RF バーストの送信先",
        "rfReceiverGpio": "RF 受信機の GPIO",
        "routingLegend": "配線の凡例",
        "rowsFirst": "行が先",
        "rowsFirst2": "行が先",
        "rubisePanelSetting": "RUBISE パネルの設定を使用",
        "saveBeforeGenerating": "入れ替えたマッピングがエクスポートされるよう、YAML を生成する前にモジュールを保存してください。",
        "savedModuleUsedOptionalSecrets": "このモジュールと一緒に保存され、任意の secrets.yaml プレビューで使用されます。",
        "savedModuleWrittenDirectlyMain": "このモジュールと一緒に保存され、メインの YAML に直接書き込まれます。",
        "screenText": "画面表示テキスト",
        "seconds": "秒",
        "secretsModeExplainer": "secrets.yaml モードでは、メインのデバイス YAML をすっきり保ち、ESPHome の secrets.yaml に保存された名前を参照します。プレーンモードでは、実際のキーやパスワードの値が生成される YAML に直接書き込まれます。",
        "secretsModeKeepsMainYaml": "シークレットモードではメインの YAML をすっきり保ち、対応する secrets.yaml のプレビューを生成できます。プレーンモードでは、機密性の高い値がデバイスの YAML に直接書き込まれます。",
        "secretsYamlKeyFallbackProvisioning": "フォールバック用プロビジョニングアクセスポイントのパスワードに使用する secrets.yaml のキーです。ESPHome/WPA のパスワードは 8 文字以上である必要があります。",
        "secretsYamlKeyUsedEsphome": "ESPHome が API 暗号化に使用する secrets.yaml のキーです。",
        "secretsYamlKeyUsedLegacy": "レガシーの ESPHome OTA パスワードに使用する secrets.yaml のキーです。",
        "selectGpio": "GPIO を選択",
        "selectManagedSensor": "管理対象センサーを選択",
        "sendWithoutPin": "PIN なしで送信",
        "sensorEventRepeatInterval": "センサーイベントの繰り返し間隔",
        "sensorEventWakeDuration": "センサーイベント時の画面点灯時間",
        "sensorLeds": "センサー LED",
        "sensorOfType": "{{type}} センサー",
        "sensorWakeDuration": "センサー検知時の画面点灯時間",
        "sentUpstreamHomeAlarm": "RUBISE に送信済み",
        "setHardwareSwitchesJumpersSpi": "電源を入れる前に、ハードウェアのスイッチ/ジャンパーを SPI モードに設定してください",
        "setPn532BoardSwitchesJumpers": "電源を入れる前に、PN532 ボードのスイッチまたはジャンパーを SPI モードに設定してください。お使いのモジュールに印刷されている電圧の要件に従ってください。",
        "setupApPasswordValue": "セットアップ AP パスワードの値",
        "setupApSecretName": "セットアップ AP のシークレット名",
        "setupApSecurity": "セットアップ AP のセキュリティ",
        "shownHomeAssistantUsedSetup": "Home Assistant に表示され、セットアップ AP の名前にも使われます。",
        "showsTimeAlarmStateMost": "時刻、アラームの状態、および直近の管理対象センサーの動作を表示します。",
        "signalFlow": "信号の流れ",
        "singleColumnLayoutShownSmaller": "センサー数が少ない場合は、1 列のレイアウトで表示されます。",
        "singleLedsShownStandardTwo": "単体 LED は標準的な 2 ピンのパッケージとして表示されます。電源/コモンのリターンはピン配置としてのみ表示され、配線は描画されません。",
        "spiDisplayHeader": "SPI ディスプレイのヘッダー",
        "startupMessageDuration": "起動メッセージの表示時間",
        "startupScreenDuration": "起動画面の表示時間",
        "stateChangeRepeatInterval": "状態変化の繰り返し間隔",
        "stateCheckerCaption": "状態チェッカーは、各 LED スロットを RUBISE の管理対象センサーに割り当てるため、デバイス上のダッシュボードには固定の名前ではなく、実際のセンサーマネージャーの ID が反映されます。",
        "stateCheckerReusesVerifiedDisplay": "状態チェッカーは、アラームパネルの検証済みディスプレイのプリセット一覧を再利用しますが、ここではディスプレイ/出力の機能のみが生成されます。",
        "stateCheckerUsesManagedSensor": "状態チェッカーは RUBISE の管理対象センサー ID を使用します。sensor_1、sensor_2 などを固定で指定する代わりに、このビルダーでセンサーを割り当ててください。",
        "stateCheckerWiringGuide": "状態チェッカーの配線ガイド",
        "stateCheckerWiringPreview": "状態チェッカーの配線プレビュー",
        "stateHeartbeatWakeDuration": "状態ハートビート時の画面点灯時間",
        "stateUpdateWakeDuration": "状態更新時の画面点灯時間",
        "stateWakeDuration": "状態変化時の画面点灯時間",
        "switchBetweenSecondsMillisecondsEditing": "ディスプレイと LED のタイミング値を編集する際に、秒とミリ秒を切り替えます。",
        "taggedBlue": "青のタグ付き",
        "taggedGreen": "緑のタグ付き",
        "taggedRed": "赤のタグ付き",
        "theseLabelsFeedStraightGenerated": "これらのラベルは生成されるディスプレイのラムダにそのまま反映されるため、エクスポート後に YAML を手作業で編集しなくても、パネルの文言を変更できます。",
        "theseLabelsFeedStraightGenerated2": "これらのラベルは生成される状態チェッカーのディスプレイのラムダにそのまま反映されるため、エクスポート後に YAML を手作業で編集しなくても、ダッシュボードの文言をカスタマイズできます。",
        "timingEditorUnits": "タイミング編集の単位",
        "timingValuesStoredMillisecondsCan": "タイミングの値はミリ秒で保存されます。ここでは秒または生のミリ秒で編集できます。",
        "timingsOptionalDisplayWordingState": "状態チェッカーのダッシュボードのタイミングと、任意のディスプレイの文言です。",
        "transistorDriverStage5vActive": "5V のアクティブブザーには、トランジスタまたはドライバー段を使用してください。ビルダーは同じ GPIO ロジックを維持しますが、ハードウェア側の経路にはバッファが必要です。",
        "triggerRepeatInterval": "アラーム作動時の繰り返し間隔",
        "triggeredWakeDuration": "アラーム作動時の画面点灯時間",
        "uartLinesCrossEsp32Tx": "UART のラインはクロス接続します: ESP32 の TX → リーダーの RX、リーダーの TX → ESP32 の RX。グランドは共通にし、電圧は使用するリーダーの機種が要求する値にしてください。",
        "unassigned": "未割り当て",
        "upThreeSeparateSingleColor": "単色の LED を最大 3 個まで個別に使用できます。赤、緑、青のタグを付けると、単体の RGB インジケーターのように動作します。",
        "usedGenerateOptionalSecretsYaml": "任意の secrets.yaml プレビューの生成に使用されます。入力する場合は 8 文字以上である必要があります。",
        "usedGenerateOptionalSecretsYaml2": "任意の secrets.yaml プレビューの生成に使用されます。",
        "usedOledDisplayBus": "OLED/ディスプレイのバスに使用されます。",
        "useful3x3KeypadsPanelsDedicated": "「警戒（在宅）」「警戒（外出）」「警戒解除」の専用ボタンを備えた3x3キーパッドやパネルに便利です。",
        "usesEsphomeFingerprintGrowOver": "UART 経由で ESPHome の fingerprint_grow を使用します。登録と認証は認証情報マネージャーが一元的に処理します。",
        "vcc3v3GndGroundIrq": "VCC: 3V3 のみ · GND: グランド · IRQ: 未接続",
        "visualGuideDisplayBusSensor": "ビルダーで現在割り当てられているディスプレイバスとセンサー LED 出力の図解です。",
        "visualGuideEsp32RelayBoard": "ESP32 リレーボードと RF 受信機の配線経路の図解です。",
        "wakeDisplayShowState": "ディスプレイを点灯 / 状態を表示",
        "wiringBoardPins": "お使いのボードのピン",
        "wiringBoardPinsHelp": "ボードの両端に並ぶピンを数えて、同じ本数をここで選択してください。",
        "wiringBuiltInScreen": "ボードに内蔵されているため、接続は不要です。",
        "wiringChoiceCaution": "{{net}}、ESP32 自体も使用",
        "wiringChoiceSwap": "{{net}}、{{pin}} と入れ替え",
        "wiringChoosePin": "ピンを選択",
        "wiringClear": "チェックを消去",
        "wiringFit": "ウィンドウに合わせる",
        "wiringFixAll": "すべて修正",
        "wiringFixMove": "{{pins}} に移動",
        "wiringFixScreen": "これらのピンを使用",
        "wiringFixUse": "{{pins}} を使用",
        "wiringGenericBoard": "RUBISE はこのボードのピンの位置を把握していないため、使用中のピンだけを一覧にします。ボードに印刷された名前を目印にしてください。",
        "wiringIntro": "配線、ピン、部品を指すと、つながりをたどれます。接続できたものから順にチェックを付けてください。",
        "wiringIssueBoot": "ESP32 は起動時に次のピンも確認します: {{pins}}。すべて接続した状態でボードが起動しない場合は、いずれかを別のピンに移動してください。",
        "wiringIssueBuiltIn": "このボードの画面は決まったピンに配線されているため、設定を合わせる必要があります: {{pins}}。",
        "wiringIssueConflict": "{{pin}} が重複して使用されています: {{parts}}。",
        "wiringIssueConsole": "USB 接続でも次のピンを使用します: {{pins}}。何かが接続されていると、USB での書き込みに失敗することがあります。",
        "wiringIssueFlash": "{{pin}} は ESP32 自体のメモリが使用しているため、使えません。",
        "wiringIssueInputOnly": "{{pin}} は信号の読み取り専用のため、{{parts}} を駆動できません。",
        "wiringIssueMissing": "{{pin}} のピンはまだ決まっていません。",
        "wiringIssueNoPull": "{{pin}} には ESP32 内部のプル抵抗がないため、{{parts}} には抵抗を自分で追加する必要があります。",
        "wiringIssueNotOnBoard": "{{pin}} はこのボードのピンにありません。",
        "wiringIssueOctal": "追加メモリ付きのボード（モジュール名の末尾が R8 または R16）は、次のピンをメモリに使用します: {{pins}}。接続する前に、お使いのボードを確認してください。",
        "wiringMove": "{{pin}} は {{net}} に接続されています。移動するには、点灯しているピンを選択してください。緑のピンは空いています。オレンジのピンは別の配線が使用中で、選ぶと入れ替わるか、ESP32 で別の役割を持っています。",
        "wiringMoveMissing": "{{pin}} のピンはまだ決まっていません。点灯しているピンから選択してください。",
        "wiringMoveNone": "このボードには、{{pin}} に使えるピンがほかにありません。",
        "wiringMoveTo": "移動先",
        "wiringNeedBaseResistor": "1 kΩ の抵抗（トランジスタ用）",
        "wiringNeedBreadboard": "ブレッドボード、またははんだ付け用の基板",
        "wiringNeedButton": "押しボタン",
        "wiringNeedBuzzer3": "アクティブブザー、3.3 V",
        "wiringNeedBuzzer5": "アクティブブザー、5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω の抵抗（LED 用）",
        "wiringNeedPullResistor": "10 kΩ の抵抗（内蔵抵抗のないピン用）",
        "wiringNeedRgbAnode": "RGB LED、アノードコモン",
        "wiringNeedRgbCathode": "RGB LED、カソードコモン",
        "wiringNeedTransistor": "NPN トランジスタ（BC547 や 2N2222 など）",
        "wiringNeedUsb": "電源だけでなくデータも通せる USB ケーブル",
        "wiringNeedWires": "ジャンパー線（数本多めに）",
        "wiringNeeds": "必要なもの",
        "wiringNoFreePin": "空いているピンがありません。いずれかの部品を無効にするか、ピンの多いボードを使用してください。",
        "wiringNotConnected": "未接続",
        "wiringPinCount": "{{count}} ピン",
        "wiringPlaceLeft": "ボードの左端、アンテナ側から {{hole}} 番目のピン",
        "wiringPlaceLeftInner": "左側の内側の列、アンテナ側から {{hole}} 番目のピン",
        "wiringPlaceRight": "ボードの右端、アンテナ側から {{hole}} 番目のピン",
        "wiringPlaceRightInner": "右側の内側の列、アンテナ側から {{hole}} 番目のピン",
        "wiringPreview": "配線プレビュー",
        "wiringPrint": "印刷",
        "wiringPrintCheck": "接続する前に確認すること",
        "wiringPrintPart": "部品",
        "wiringPrintPin": "部品側のピン",
        "wiringPrintPlace": "場所",
        "wiringPrintProblems": "接続する前に、次の問題を解決してください",
        "wiringPrintTarget": "接続先",
        "wiringPrintWires": "接続一覧",
        "wiringProgress": "{{total}} 本中 {{done}} 本を接続済み",
        "wiringRail": "{{net}} ライン",
        "wiringRailHint": "電源ラインは、ブレッドボードの長い一列、または小さな端子台のことです。ボードからの一本の配線で給電し、{{net}} が必要な部品はすべてここに接続します。",
        "wiringRails": "電源ライン",
        "wiringResistor": "各色に 220–330 Ω の抵抗を直列に接続",
        "wiringSave": "画像を保存",
        "wiringStepBack": "戻る",
        "wiringStepCount": "配線 {{step}} / {{total}}",
        "wiringStepDone": "完了、次へ",
        "wiringStepPower": "配線を接続している間は、ボードの電源を外しておいてください。",
        "wiringStepSkip": "スキップ",
        "wiringSteps": "手順に沿って配線",
        "wiringStepsFinished": "すべて接続されました",
        "wiringStepsFinishedHelp": "ボードの電源を入れる前に、3V3 や 5V の配線が GND に触れていないことをもう一度確認してください。",
        "wiringStepsLeave": "すべて表示",
        "wiringTick": "{{part}}: {{pin}} を {{target}} へ",
        "wiringTransistor": "BC547 や 2N2222 などの NPN トランジスタを使用してください。足の並び（C、B、E）は種類によって異なるため、お使いのものを確認してください。",
        "wiringUartCross": "TX と RX はモジュールとボードの間で交差させます",
        "wiringVoltageChoice": "モジュールを確認してください。3.3 V のものと 5 V のものがあります。",
        "wiringWhichBoard": "お使いのボード",
        "wiringWhichBoardHelp": "この ID のボードには複数の形状があります。お使いのものに似ているものを選択してください。",
        "wiringZoomIn": "拡大",
        "wiringZoomOut": "縮小",
        "writePlainValuesYaml": "プレーンな値を YAML に書き込む",
        "writtenDirectlyMainYaml": "メインの YAML に直接書き込まれます。",
        "writtenDirectlyMainYamlMust": "メインの YAML に直接書き込まれます。8 文字以上である必要があります。",
        "yamlCopied": "YAML をコピーしました。",
        "yamlGenerated": "YAML を生成しました。",
        "messages": {
          "state_checker_startup": {
            "title": "起動とアイドル",
            "description": "ディスプレイの起動中、時刻の待機中、または Home Assistant から切断されているときに表示されるテキストを開きます。",
            "fields": {
              "startup_title": {
                "label": "起動時のタイトル",
                "help": "起動中に表示される最上部の見出しです。"
              },
              "startup_line1": {
                "label": "起動時の 1 行目",
                "help": "チェッカーがオンラインになるまでの間に表示されるメインの起動行です。"
              },
              "startup_line2": {
                "label": "起動時の 2 行目",
                "help": "見出しの下に表示される 2 番目の起動行です。"
              },
              "no_time": {
                "label": "時刻なしのラベル",
                "help": "チェッカーにまだ有効な時刻がないときに表示されます。"
              },
              "ha_off": {
                "label": "HA オフラインのラベル",
                "help": "Wi-Fi は接続されているが HA API がオフラインのときに表示されます。"
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "センサーとアラームのオーバーレイ",
            "description": "現在のセンサーの動作、センサー名の代替表示、警戒開始/カウントダウンのメッセージに使用されるラベルを開きます。",
            "fields": {
              "sensor_title": {
                "label": "センサーイベントのタイトル",
                "help": "センサー LED/イベントのオーバーレイが有効な間に表示されます。"
              },
              "sensor_fallback": {
                "label": "センサー名の代替表示",
                "help": "Home Assistant からセンサー名が提供されない場合に使用されます。"
              },
              "alarm_fallback": {
                "label": "アラームの代替ラベル",
                "help": "作動したアラームにセンサーのラベルがない場合の代替テキストです。"
              },
              "pending_title": {
                "label": "警戒開始中のタイトル",
                "help": "システムが警戒状態に向けてカウントダウンしている間に表示されます。"
              },
              "entry_title": {
                "label": "入場遅延のタイトル",
                "help": "入場遅延のカウントダウン中、まだ警戒を解除できる間に表示されます。"
              },
              "pending_default_mode": {
                "label": "警戒開始中の代替モード",
                "help": "警戒モードのテキストがない場合に使用されます。"
              }
            }
          },
          "state_checker_pairing": {
            "title": "ペアリングのメッセージ",
            "description": "ペアリング中、およびペアリングの成功、重複、失敗の結果に使用されるラベルを開きます。",
            "fields": {
              "pairing_title": {
                "label": "ペアリングのタイトル",
                "help": "ペアリングモードが有効な間に表示される見出しです。"
              },
              "pairing_result_title": {
                "label": "ペアリング結果のタイトル",
                "help": "ペアリングが完了したときに表示される見出しです。"
              },
              "pairing_success": {
                "label": "ペアリング成功のテキスト",
                "help": "ペアリングが成功したときに表示されるメインのテキストです。"
              },
              "pairing_duplicate": {
                "label": "ペアリング重複のテキスト",
                "help": "センサーがすでに登録されているときに表示されるメインのテキストです。"
              },
              "pairing_fail": {
                "label": "ペアリング失敗のテキスト",
                "help": "ペアリングが失敗したときに表示されるメインのテキストです。"
              }
            }
          },
          "startup_idle": {
            "title": "起動とアイドル",
            "description": "パネルの起動中、時刻の待機中、またはアイドル状態でまだ完全に接続されていないときに表示されるテキストを開きます。",
            "fields": {
              "startup_title": {
                "label": "起動時のタイトル",
                "help": "起動画面に表示される最上部の見出しです。"
              },
              "startup_line1": {
                "label": "起動時の 1 行目",
                "help": "パネルがオンラインになるまでの間に表示されるメインの 1 行目です。"
              },
              "startup_line2": {
                "label": "起動時の 2 行目",
                "help": "起動メッセージの下に表示される 2 行目です。"
              },
              "no_time": {
                "label": "時刻なしのラベル",
                "help": "パネルにまだ有効な時刻がないときに表示されます。"
              },
              "ha_off": {
                "label": "HA オフラインのラベル",
                "help": "パネルに電源は入っているが Home Assistant に接続されていないときに表示されます。"
              }
            }
          },
          "arming_pin": {
            "title": "警戒開始と PIN のプロンプト",
            "description": "カウントダウン、PIN 入力の準備完了、ローカルのキーパッド操作に使用されるテキストを開きます。",
            "fields": {
              "pending_title": {
                "label": "警戒開始中のタイトル",
                "help": "システムが警戒モードに向けてカウントダウンしている間に表示される見出しです。"
              },
              "entry_title": {
                "label": "入場遅延のタイトル",
                "help": "入場遅延のカウントダウン中、まだ警戒を解除できる間に表示されます。"
              },
              "pending_default_mode": {
                "label": "警戒開始中の代替モード",
                "help": "特定の警戒モードが取得できない場合に表示される代替のモードテキストです。"
              },
              "pin_ready_title": {
                "label": "PIN 入力完了のタイトル",
                "help": "数字が入力され、パネルが操作を待っているときに表示される見出しです。"
              },
              "pin_ready_detail": {
                "label": "PIN 入力完了の詳細",
                "help": "PIN 入力完了の見出しの下に表示される小さな補助行です。"
              },
              "action_selected_title": {
                "label": "操作選択時のタイトル",
                "help": "警戒/警戒解除の操作が選択され、パネルが認証を待っているときに表示される小さな見出しです。"
              },
              "pin_confirm_detail": {
                "label": "確認の詳細",
                "help": "操作が選択された後に表示される小さな補助行で、通常は PIN を入力して # で確定するよう案内します。"
              },
              "pinless_confirm_detail": {
                "label": "PIN なし確認の詳細",
                "help": "PIN なしの操作が確認待ちになっているときに表示される補助行です。"
              },
              "cmd_pin_entry": {
                "label": "PIN 入力のラベル",
                "help": "数字を入力している間に表示されるコマンドオーバーレイのテキストです。"
              },
              "cmd_pin_ready": {
                "label": "PIN 入力完了のラベル",
                "help": "キーパッド操作で PIN の入力完了が通知されたときに使用されるコマンドオーバーレイのテキストです。"
              }
            }
          },
          "sensor_alarm": {
            "title": "センサーとアラームのオーバーレイ",
            "description": "センサーの動作、アラームの代替状態、または汎用のコマンドオーバーレイが画面に表示されるときに使用されるラベルを開きます。",
            "fields": {
              "sensor_title": {
                "label": "センサーイベントのタイトル",
                "help": "現在のセンサー/イベントのオーバーレイの上に表示される見出しです。"
              },
              "sensor_fallback": {
                "label": "センサー名の代替表示",
                "help": "Home Assistant からセンサー名が取得できない場合に使用されます。"
              },
              "alarm_fallback": {
                "label": "アラームの代替ラベル",
                "help": "パネルが汎用のアラーム名を必要とするときに使用される代替ラベルです。"
              },
              "command_title": {
                "label": "コマンドのタイトル",
                "help": "一時的なコマンド/操作のメッセージの上に表示される見出しです。"
              }
            }
          },
          "pairing": {
            "title": "ペアリングのメッセージ",
            "description": "ペアリングモード中、およびペアリングの成功、重複、失敗の結果に使用されるテキストを開きます。",
            "fields": {
              "pairing_title": {
                "label": "ペアリングのタイトル",
                "help": "ペアリングモードが有効な間に表示される見出しです。"
              },
              "pairing_result_title": {
                "label": "ペアリング結果のタイトル",
                "help": "ペアリングの結果が表示されるときの見出しです。"
              },
              "pairing_success": {
                "label": "ペアリング成功のテキスト",
                "help": "ペアリングが成功したときに表示されるメインの結果テキストです。"
              },
              "pairing_duplicate": {
                "label": "ペアリング重複のテキスト",
                "help": "センサーがすでに登録されているときに表示されるメインの結果テキストです。"
              },
              "pairing_fail": {
                "label": "ペアリング失敗のテキスト",
                "help": "ペアリングが失敗したときに表示されるメインの結果テキストです。"
              }
            }
          },
          "commands": {
            "title": "コマンドと操作のラベル",
            "description": "パネルのウェイク、接続、Wi-Fi の切断、操作の実行、RFID/指紋イベントの読み取りの際に、ローカルのフィードバックとして使用される短いラベルを開きます。",
            "fields": {
              "cmd_panel_ready": {
                "label": "パネル準備完了",
                "help": "パネルが起動し、準備ができたときに表示されます。"
              },
              "cmd_waiting_for_ha": {
                "label": "HA を待機中",
                "help": "コマンドが Home Assistant を待っている間、または API 接続が利用できないときに表示されます。"
              },
              "cmd_ha_connected": {
                "label": "HA に接続済み",
                "help": "HA API の接続が復旧したときに表示されます。"
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi 切断",
                "help": "パネルが Wi-Fi 接続を失ったときに表示されます。"
              },
              "cmd_cleared": {
                "label": "入力をクリアしました",
                "help": "入力クリア操作で入力済みの PIN が消去された後に表示されます。"
              },
              "cmd_disarm_first": {
                "label": "先に警戒解除する警告",
                "help": "アラームが作動している間に警戒操作を試みたときに表示されます。"
              },
              "cmd_arm_home": {
                "label": "警戒（在宅）",
                "help": "パネルが「警戒（在宅）」を要求するときに表示される操作ラベルです。"
              },
              "cmd_arm_away": {
                "label": "警戒（外出）",
                "help": "パネルが「警戒（外出）」を要求するときに表示される操作ラベルです。"
              },
              "cmd_arm_night": {
                "label": "夜間警戒",
                "help": "パネルが「夜間警戒」を要求するときに表示される操作ラベルです。"
              },
              "cmd_arm_vacation": {
                "label": "休暇警戒",
                "help": "パネルが「休暇警戒」を要求するときに表示される操作ラベルです。"
              },
              "cmd_arm_custom_bypass": {
                "label": "カスタムバイパス",
                "help": "パネルが「カスタムバイパス」を要求するときに表示される操作ラベルです。"
              },
              "cmd_disarm": {
                "label": "警戒解除",
                "help": "パネルが「警戒解除」を要求するときに表示される操作ラベルです。"
              },
              "cmd_pairing": {
                "label": "ペアリング操作",
                "help": "パネルがペアリングを開始するときに表示される操作ラベルです。"
              },
              "cmd_no_action": {
                "label": "操作なし",
                "help": "キー/ボタンが意図的に何も実行しないよう割り当てられているときに表示されます。"
              },
              "cmd_rfid_tag": {
                "label": "RFID タグ",
                "help": "RFID/NFC タグがスキャンされたときに表示されます。"
              },
              "cmd_finger": {
                "label": "指紋スキャン",
                "help": "指紋リーダーが指を待っている間に表示されます。"
              },
              "cmd_finger_ok": {
                "label": "指紋一致",
                "help": "指紋リーダーが照合の成功を報告したときに表示されます。"
              },
              "cmd_finger_fail": {
                "label": "指紋不一致",
                "help": "指紋リーダーが不一致を報告したときに表示されます。"
              }
            }
          }
        },
        "types": {
          "relay": "バッファリングした 433 MHz のバーストを Home Assistant に送信する ESP32 RF 受信ブリッジです。",
          "state_checker": "センサーごとの LED と共有のステータスディスプレイを備えた、ESP32 のアラーム動作ダッシュボードです。",
          "alarm_panel": "オプションのボタン、RC522、指紋リーダーに対応した、ESP32 のキーパッド/ディスプレイ付きアラームパネルです。",
          "credential_reader": "ローカルのステータス表示を任意で備えた、ESP32 の NFC/指紋リーダー専用デバイスです。"
        }
      }
    },
    "validation": {
      "required": "必須",
      "invalid": "無効"
    },
    "dialogs": {
      "confirmDelete": "削除を確認",
      "confirm": "確認"
    },
    "notifications": {
      "title": "通知",
      "general": {
        "label": "一般",
        "shortcuts": {
          "title": "ショートカット",
          "devices": {
            "title": "デバイス",
            "description": "通知デバイスと、音量の上書きの動作を確認します。",
            "action": "デバイスを開く"
          },
          "groups": {
            "title": "グループ",
            "description": "通知グループを作成して管理します。",
            "action": "グループを開く"
          },
          "rules": {
            "title": "ルール",
            "description": "各アラームイベントを、誰が受け取るかを選択します。",
            "action": "ルールを開く"
          },
          "escalation": {
            "title": "エスカレーション",
            "description": "アラームまたは SOS のインシデントが未解決のままの場合に、追加の通知先に連絡します。",
            "action": "エスカレーションを開く"
          },
          "reminder": {
            "title": "リマインダー",
            "description": "作動が続いている場合のリマインダー通知を設定します。",
            "action": "リマインダーを開く"
          },
          "messageEditor": {
            "title": "メッセージエディター",
            "description": "言語とイベントごとに、通知の文面をカスタマイズします。",
            "action": "メッセージエディターを開く"
          },
          "actionable": {
            "title": "アクション付き通知",
            "description": "信頼できるモバイル通知で、安全なアラームと SOS のアクションを提供できるようにします。",
            "action": "アクション付き通知を開く"
          }
        }
      },
      "devices": {
        "label": "デバイス",
        "defaultMode": "既定の通知モード",
        "defaultModeHelp": "このデバイスで、独自のモードがないすべての通知の種類に使用されます(アラーム作動と、作動継続のリマインダーを含みます)。変更したことのない重要度の動作は、このモードに従い、これより大きな音になることはありません。",
        "severity": {
          "warning": "警告",
          "info": "情報",
          "critical": "重大",
          "emergency": "緊急"
        },
        "severityBehavior": {
          "title": "重要度の動作",
          "description": "各重要度で、サイレント、バイブレーション、サウンドのどの通知を送信するかを選択します。",
          "osWarning": "音量の上書きを有効にしない限り、スマートフォンの OS が、独自のサウンドとフォーカスのルールを適用する場合があります。",
          "resetDefaults": "既定に戻す"
        },
        "volumeOverride": {
          "title": "音量の上書き",
          "description": "有効なモードがサウンドの場合、選択した重要度に対して、重大通知のペイロードを使用します。",
          "allow": "音量/デバイスの上書きを許可",
          "severities": "上書きする重要度",
          "profile": "上書きのプロファイル",
          "profileCritical": "重大な通知",
          "profileAndroidAlarmStream": "Android のアラームストリーム",
          "profileIosCritical": "iOS の重要な通知",
          "warning": "通常のデバイスの音量の動作を突き破るべき、アラームの重要度に対してのみ、有効にしてください。",
          "test": "テスト用の重大な通知を送信",
          "testSent": "テスト通知を送信しました。",
          "testFailed": "テスト通知に失敗しました。",
          "lastTest": "最後のテストの詳細",
          "effectiveMode": "有効なモード",
          "overrideActive": "上書きが有効",
          "service": "サービス",
          "payloadPreview": "ペイロードのプレビュー",
          "platformUnknownChooseProfile": "プラットフォームを検出できませんでした。確実な上書きの動作のために、Android のアラームストリームまたは iOS の重要な通知を、手動で選択してください。"
        },
        "platform": {
          "title": "プラットフォーム",
          "detected": "検出されたプラットフォーム",
          "effective": "有効なプラットフォーム",
          "source": "ソース",
          "confidence": {
            "label": "信頼度",
            "high": "高",
            "medium": "中",
            "low": "低",
            "unknown": "不明"
          },
          "override": "プラットフォームの上書き",
          "auto": "自動検出",
          "android": "Android",
          "ios": "iOS",
          "unknown": "不明 / 保守的",
          "help": "自動検出は、可能な場合に、Home Assistant のモバイルアプリのメタデータを使用します。検出が間違っている場合は、Android または iOS を手動で選択してください。",
          "detectedAndroidRecommendation": "推奨される上書きのプロファイル: Android のアラームストリーム。",
          "detectedIosRecommendation": "推奨される上書きのプロファイル: iOS の重要な通知。",
          "unknownWarning": "プラットフォームを検出できませんでした。確実な上書きの動作のために、Android のアラームストリームまたは iOS の重要な通知を、手動で選択してください。",
          "profileMismatchWarning": "選択したプロファイルが、検出されたプラットフォームと一致しません。RUBISE は、明示的に選択されたプロファイルを、そのまま尊重します。",
          "sources": {
            "mobile_app_device_info": "モバイルアプリのデバイス情報",
            "mobile_app_entities": "モバイルアプリのエンティティ",
            "service_name": "通知サービス名",
            "device_id": "デバイスID",
            "manual": "手動の上書き",
            "auto": "自動検出",
            "unknown": "不明"
          }
        },
        "defaultModeClarification": "通知の種類に対して選択したモードが、常に優先されます。それ以外の場合、アラーム、入場遅延、警戒、リマインダーの通知は、警戒モードやメッセージエディターが設定する重要度に関係なく、この既定のモードを使用します。SOS とセンサーアラートのルールは、下の重要度の動作を使用します。",
        "receipts": {
          "title": "Companion の受信確認の追跡",
          "description": "対応している場合、Home Assistant Companion アプリに、スマートフォンがこの通知を受信したことの確認を求めます。ユーザーが読んだことの証明にはなりません。",
          "automatic": "自動",
          "request": "常に要求",
          "disabled": "無効"
        },
        "setupMoved": {
          "open": "通知デバイスを開く",
          "enabled": "有効 {{count}} 件",
          "removed": "削除済み {{count}} 件",
          "total": "有効な通知先 {{count}} 件",
          "title": "通知デバイスのセットアップは移動しました",
          "help": "グループ、イベントのルール、エスカレーションのポリシー、メッセージエディターのテンプレート、通知履歴は、引き続き通知にあります。",
          "description": "デバイスの検出、送信の設定、テスト、修復、Companion のセキュリティ、削除は、現在はデバイスでまとめて管理します。",
          "total_one": "有効な通知先 {{count}} 件"
        },
        "lockScreenPrivacy": {
          "full": "すべての内容を表示",
          "title": "ロック画面のプライバシー",
          "hide_sensitive": "機密性の高い詳細を非表示",
          "generic": "汎用のアラーム通知を表示",
          "hide_names": "ユーザー名とセンサー名を非表示",
          "duress": "強迫の通知は、常に目立たない汎用の通知を使用し、アクションやメディアを表示することはありません。",
          "companionNote": "Companion アプリでは、このテキストが、ロック画面の表示だけでなく、通知全体に置き換わり、非表示の通知には、ボタンや画像がありません。RUBISE に移行したスマートフォンの Companion のコピーも、より厳しい RUBISE の設定に従います。",
          "description": "スマートフォンのロックが解除される前に、RUBISE アプリが表示してよい内容を選択します。正となる通知の受信トレイは変わりません。"
        },
        "alarmPresentation": {
          "title": "作動したアラームの通知",
          "description": "このデバイスで、作動したアラームまたは SOS をどのように表示するかを設定します。強迫の通知は、常に目立たない形のままです。",
          "defaultsPanel": "アラームパネルは、全画面の通知とアラームのサイレンから始まります。",
          "defaultsPersonal": "個人用スマートフォンは、通常の通知から始まります。",
          "style": "通知のスタイル",
          "styles": {
            "notification": "通知",
            "full_screen": "全画面(ロック画面の上に表示)"
          },
          "sound": "サウンド",
          "sounds": {
            "default": "通知の設定と同じ",
            "alarm": "アラームのサイレン",
            "notification": "通知音",
            "vibrate": "バイブレーションのみ",
            "silent": "サイレント"
          },
          "persistent": "対応するまで保持",
          "repeatSound": "開くまでサウンドを繰り返す",
          "reset": "既定を使用"
        },
        "actionInput": {
          "title": "アラームのボタン",
          "description": "このスマートフォンが、通知からの「解除」、「サイレンを停止」、「誤報」を、どのように確認するかを設定します。ロック画面からでも、アラームの PINコードがあれば十分です。",
          "noScreenLock": "このスマートフォンには画面ロックがないため、設定するまで、PINコードのキーパッドが使用されます。",
          "methods": {
            "device_unlock": "このスマートフォンのロックを解除(PINコードなし)",
            "pin_keypad": "PINコードのキーパッドのポップアップ",
            "pin_reply": "通知の中で PINコードを入力"
          }
        },
        "receives": {
          "title": "このデバイスが受信する内容",
          "description": "各スマートフォンの所有者が、RUBISE アプリで変更できます。安全に関するアラートと、常にオンに設定したアラートは、オフにできません。",
          "loadFailed": "このリストを読み込めませんでした。もう一度お試しください。",
          "skipOwnActions": "自分自身の操作をスキップ",
          "skipOwnActionsHelp": "このデバイスが、自分でアラームを警戒または解除したときは、通知しません。アラーム、SOS、失敗は、常に通知されます。",
          "reasons": {
            "groups": "{groups} から",
            "direct": "ルールで指定",
            "sensorRules": "ルール {rules} から",
            "safety": "安全のため常にオン",
            "admin": "常にオン(管理者が設定)",
            "opt_in": "グループには送信されません。所有者がオンにできます",
            "rule_off": "ルールでオフ",
            "admins_only": "管理者のみがオンにできます",
            "not_offered": "このデバイスには提供されません"
          },
          "viaPerson": "{{name}}として"
        },
        "phoneSettings": {
          "title": "このスマートフォンは、独自の通知設定を適用します",
          "upToDate": "Home Assistant と同期済み",
          "waiting": "スマートフォンが最新の変更を同期するのを待っています"
        }
      },
      "groupTab": "グループ",
      "rules": "ルール",
      "reminder": "リマインダー",
      "enableNotifications": "通知を有効にする",
      "enableNotificationsHelp": "RUBISE Home Alarm が、設定済みの通知先に通知を送信できるようにします。",
      "noTargets": "通知先は設定されていません。",
      "silent": "サイレント",
      "vibrate": "バイブレーション",
      "sound": "サウンド",
      "sameAsNotificationMode": "通知モードと同じ",
      "customEventMeta": "カスタムイベント: {{event}}",
      "notificationLanguage": "通知の言語",
      "delivery": "送信",
      "deliveryHelp": "この通知先は、モバイル通知の代わりに、カスタムイベントを送信します。",
      "notificationMode": "通知モード",
      "notificationModeHelp": "このデバイスが通知を受け取る方法を設定します。",
      "escalation": "エスカレーション",
      "escalationHelp": "アラームが有効な間、通知を繰り返します。",
      "repeatInterval": "繰り返しの間隔(秒)",
      "maxRepeats": "最大繰り返し回数",
      "maxRepeatsHelp": "0 = アラームが有効でなくなるまで繰り返します。",
      "escalationOverride": "エスカレーションのモード",
      "virtualAllHelp": "有効なすべての通知デバイスを含む、仮想グループです。",
      "builtInGroupHelp": "RUBISE Home Alarm が管理する、組み込みのグループです。",
      "customGroupHelp": "カスタムの通知先グループです。",
      "noDevices": "デバイスはありません。",
      "noEnabledDevices": "有効なデバイスはありません。",
      "customGroups": "カスタムグループ",
      "customGroupsHelp": "ルールで使用できる、再利用可能な通知グループを作成します。",
      "addGroup": "グループを追加",
      "editGroup": "グループを編集",
      "addNotificationGroup": "通知グループを追加",
      "groupName": "グループ名",
      "groupNameRequired": "グループ名が必要です。",
      "internalKey": "内部キー",
      "builtInFixedKey": "この組み込みグループは、固定のキーを使用します。",
      "members": "メンバー",
      "noTargetsConfigured": "設定された通知先はありません。",
      "nobody": "なし",
      "ruleHelp": "各イベントの種類を受け取るグループまたはデバイスを選択します。",
      "disabled": "無効",
      "enabled": "有効",
      "notifyGroups": "通知するグループ",
      "stillTriggeredReminder": "作動継続のアクティビティのリマインダー",
      "stillTriggeredReminderHelp": "再通知間隔の後も、アラームが作動したままの間、リマインダーを送信します。アクティビティ連動のリマインダーでは、新しいセンサーのアクティビティを必須のままにするか、タイマーのリマインダーではオフにしてください。",
      "requireNewSensorEvent": "新しいセンサーのアクティビティを必須にする",
      "requireNewSensorEventHelp": "有効にすると、リマインダーは、再通知間隔の後に新しいセンサーのアクティビティがあった場合にのみ送信されます。アラームが作動したままの間、タイマーに基づくリマインダーを送信するには、オフにしてください。",
      "useWatchdogDelay": "作動時間を再通知間隔として使用",
      "useWatchdogDelayHelp": "警戒モードの作動時間を、アクティビティのリマインダーの再通知間隔として使用します。",
      "customDelay": "アクティビティのリマインダーの再通知間隔(秒)",
      "eventTypes": {
        "alarm_triggered": "アラームが作動",
        "alarm_armed": "アラームを警戒",
        "alarm_disarmed": "アラームを解除",
        "failed_pin": "PINコードの入力失敗",
        "locked_out": "アカウントがロックアウト",
        "sensor_anomaly": "センサーの異常",
        "sos_triggered": "SOS / 強迫",
        "entry_delay_started": "入場遅延が開始",
        "alarm_still_triggered_reminder": "アラームが作動したまま(リマインダー)",
        "sensor_offline": "センサーがオフライン",
        "sensor_battery_low": "センサーのバッテリー残量が低下",
        "sensor_tamper": "センサーが改ざんされました",
        "sensor_alert": "センサーアラート",
        "armed_with_open_sensors": "開いているセンサーがある状態で警戒"
      },
      "groups": {
        "builtin": {
          "all": "すべてのデバイス",
          "securityAdmin": "セキュリティ管理者"
        }
      },
      "notifyGroupsLabel": "通知するグループ",
      "modes": {
        "silent": "サイレント",
        "vibrate": "バイブレーション",
        "sound": "サウンド"
      },
      "messageEditor": {
        "title": "メッセージエディター",
        "description": "通知のタイトルとメッセージをカスタマイズします。テンプレートは、言語ごとに全体で、または特定の通知デバイスごとに上書きできます。カスタムテンプレートが無効な場合、RUBISE は安全な既定にフォールバックするため、通知がブロックされることはありません。",
        "enableCustomTemplates": "カスタムのメッセージテンプレートを有効にする",
        "enableCustomTemplatesHelp": "無効にすると、RUBISE は、すべての通知に、組み込みの言語ごとの既定を使用します。",
        "language": {
          "label": "言語",
          "devicesUsing": "この通知の言語を使用するデバイス: {count} 件。",
          "impact": "ここでの変更は、独自のデバイスの上書きがない限り、{count} 件のデバイスに影響します。"
        },
        "eventType": {
          "label": "イベントの種類",
          "defaultDescription": "この通知イベントのテンプレートです。"
        },
        "editor": "テンプレート",
        "titleField": "タイトル",
        "messageField": "メッセージ",
        "subtitleField": "サブタイトル",
        "imageField": "通知の画像",
        "imageHelp": "/api/ または /local/ で始まる、Home Assistant の任意のパスです。RUBISE は、サインイン中のアカウントで画像を一つ直接ダウンロードします。リダイレクト、未対応の形式、2 MB を超えるファイルは拒否されます。",
        "imagePreview": "画像: {path}",
        "advancedActions": "アクションのラベル(任意)",
        "primaryAction": "メインのアクションのラベル",
        "secondaryAction": "サブのアクションのラベル",
        "actionLabelsHelp": "アクションのラベルは、対応する通知プラットフォーム向けに保存されます。空欄にすると、既定が継承されます。",
        "placeholders": {
          "title": "使用できるプレースホルダー",
          "description": "プレースホルダーをクリックするとコピーされます。リストにあるプレースホルダーのみが許可され、不明または安全でないものは、検証で拒否されます。受信者にわかりやすい文面にするには、{mode_label}、{alarm_state_label}、{severity_label} などの、翻訳されたラベルのプレースホルダーを使用してください。",
          "translatedLabels": "翻訳されたラベル",
          "translatedLabelsHelp": "選択した通知の言語で、アラームの状態、モード、重要度、センサーの種類、ソース、アクション、結果、理由を表示するために使用します。",
          "namesAndIds": "名前とID",
          "namesAndIdsHelp": "センサー、ゾーン、ユーザー、インシデント、ルール、スケジュールの詳細など、イベントに含まれる名前と識別子です。",
          "timing": "時間",
          "timingHelp": "{duration_text} や {remaining_text} などの読みやすい時間のプレースホルダーは、選択した通知の言語にローカライズされます。",
          "rawAdvanced": "生の高度な値",
          "rawAdvancedHelp": "生のプレースホルダーは、診断や外部のオートメーションに便利ですが、armed_home などの保存されたIDが表示されることがあります。",
          "other": "その他のプレースホルダー",
          "otherHelp": "この通知イベントが対応する、追加の安全な値です。"
        },
        "preview": {
          "title": "プレビュー",
          "action": "メッセージをプレビュー",
          "ok": "プレビュー OK",
          "invalid": "無効なテンプレート"
        },
        "defaultPreview": "言語の既定",
        "customPreview": "カスタムのプレビュー",
        "resetEvent": "イベントをリセット",
        "resetLanguage": "言語をリセット",
        "resetAll": "すべてのテンプレートをリセット",
        "sendTest": "テストを送信",
        "testTarget": "テストの送信先",
        "selectTarget": "デバイスまたはグループを選択",
        "testHelp": "サンプルのイベントデータで、テスト通知を送信します。ルーティングと重要度の動作は変わりません。",
        "testSent": "テスト通知を送信しました。",
        "saved": "通知テンプレートを保存しました。",
        "futureReady": "このイベントの種類は、テンプレートに使用できますが、現在の処理では、まだ出力されない場合があります。",
        "emergencyWarning": "SOS、強迫、アラーム作動のメッセージは、緊急のメッセージです。わかりやすく、見分けがつくようにしてください。",
        "fallback": {
          "custom": "カスタムテンプレートを使用中",
          "languageDefault": "言語の既定を使用中",
          "englishDefault": "英語の既定を使用中",
          "hardcoded": "緊急のフォールバックを使用中"
        },
        "validation": {
          "empty_required": "この緊急イベントでは、この項目が必須です",
          "unsupported_syntax": "使用できるのは、{name} のような単純なプレースホルダーだけです。括弧、角括弧、| 、; は使用できません。",
          "invalid_media_path": "安全な Home Assistant の /api/ または /local/ の画像パスを使用してください",
          "media_placeholders_not_supported": "画像パスにプレースホルダーを含めることはできません",
          "unknown_placeholder": "不明なプレースホルダー",
          "sensitive_placeholder": "機密性の高いプレースホルダーは使用できません",
          "too_long": "テキストが長すぎます",
          "missing_recommended_placeholder": "推奨されるプレースホルダーがありません",
          "critical_terms_missing": "緊急のテンプレートには、緊急の種類を明確に記載する必要があります",
          "target_required": "テストの送信先を選択してください",
          "save_failed": "保存に失敗しました",
          "preview_failed": "プレビューに失敗しました",
          "test_failed": "テストに失敗しました",
          "invalid": "無効なテンプレート",
          "errorTitle": "テンプレートのエラー",
          "raw_duration_seconds": "生の秒数が使われています。より自然な通知にするには、{duration_text} または {remaining_text} を使用してください。",
          "raw_enum_placeholder": "このプレースホルダーは内部の値を挿入します。翻訳された通知テキストにするには、対応する *_label のプレースホルダーを使用してください。"
        },
        "importExport": "インポート / エクスポート",
        "importExportHelp": "カスタムの上書きのみをエクスポートします。インポートは、現在の上書きを置き換える前に検証されます。",
        "exportTemplates": "テンプレートをエクスポート",
        "importTemplates": "テンプレートをインポート",
        "importJson": "テンプレートの JSON",
        "importInvalidJson": "テンプレートのインポートは、有効な JSON である必要があります。",
        "importFailed": "テンプレートのインポートに失敗しました。",
        "importSucceeded": "テンプレートのインポートが完了しました。",
        "loadFailed": "通知テンプレートを読み込めませんでした。",
        "updateFailed": "通知テンプレートを更新できませんでした。",
        "resetFailed": "通知テンプレートをリセットできませんでした。",
        "exportFailed": "テンプレートのエクスポートに失敗しました。",
        "scope": {
          "label": "編集の範囲",
          "language": "言語",
          "device": "デバイス"
        },
        "device": {
          "label": "デバイス",
          "fallback": "デバイスの言語: {language}。フォールバックの順序: デバイスの上書き、言語の上書き、言語の既定、英語の既定。",
          "inheritsLanguage": "このデバイスは、デバイスの上書きを保存するまで、現在、カスタムの {language} テンプレートを継承しています。"
        },
        "titleTemplate": {
          "label": "タイトルのテンプレート"
        },
        "bodyTemplate": {
          "label": "メッセージのテンプレート"
        },
        "resetDevice": "デバイスをリセット",
        "fallbackChain": "デバイスの上書き → 言語の上書き → 言語の既定 → 英語の既定 → 緊急のフォールバック",
        "statusHelp": "選択したテンプレートは、フォールバックの順序に自動的に従います。無効なカスタムテキストは、送信時に無視されます。",
        "actions": {
          "save": "上書きを保存",
          "reset": "既定にリセット",
          "test": "テスト通知を送信",
          "import": "テンプレートをインポート",
          "export": "テンプレートをエクスポート",
          "saveLanguageOverride": "言語の上書きを保存",
          "saveDeviceOverride": "デバイスの上書きを保存",
          "resetThisEvent": "このイベントをリセット",
          "resetSelectedLanguage": "選択した言語をリセット",
          "resetSelectedDevice": "選択したデバイスをリセット",
          "resetAllCustomTemplates": "すべてのカスタムテンプレートをリセット"
        },
        "status": {
          "usingDefault": "既定を使用中",
          "languageOverride": "カスタムの言語の上書きが有効",
          "deviceOverride": "カスタムのデバイスの上書きが有効",
          "deviceAndLanguageOverride": "デバイスの上書きが有効です。言語の上書きも存在します",
          "inheritsLanguageOverride": "言語の上書きを継承中",
          "invalidIgnored": "無効な上書きは無視されました",
          "unsavedChanges": "未保存の変更",
          "languageOverrideActive": "カスタムの言語の上書きが有効",
          "deviceOverrideActive": "カスタムのデバイスの上書きが有効",
          "languageOverrideAvailable": "言語の上書きを利用できます"
        },
        "errors": {
          "unknownPlaceholder": "不明なプレースホルダー",
          "noDevices": "通知デバイスはまだ設定されていません。デバイス固有のメッセージの上書きを作成する前に、通知デバイスを追加してください。",
          "saveFailed": "保存に失敗しました",
          "previewFailed": "プレビューに失敗しました"
        },
        "confirmReset": {
          "title": "通知テンプレートをリセットしますか?",
          "body": "この上書きを、継承された既定にリセットしますか?送信は、引き続きフォールバックの順序を使用します。",
          "allBody": "すべてのカスタムの通知テンプレートをリセットしますか?組み込みの言語の既定は保持されます。"
        },
        "mode": {
          "languageTemplates": "言語のテンプレート",
          "deviceTemplates": "デバイスのテンプレート"
        },
        "languageList": {
          "title": "言語のテンプレート",
          "deviceCount": "デバイス {count} 件",
          "customCount": "カスタムテンプレート {count} 件",
          "usingDefaults": "既定を使用中"
        },
        "deviceList": {
          "title": "デバイスのテンプレート",
          "customCount": "デバイスの上書き {count} 件",
          "usingInherited": "言語/既定のテンプレートを使用中"
        },
        "inheritedPreview": "継承されたフォールバック",
        "devicePreview": "デバイスのカスタムのプレビュー",
        "resetOptions": "リセットのオプション",
        "resetOptionsHelp": "リセットの操作で削除されるのは、カスタムの上書きのみです。組み込みの既定と、監査上安全なフォールバックの動作は、引き続き利用できます。",
        "fallbackOrder": {
          "title": "フォールバックの順序",
          "view": "フォールバックの順序を表示",
          "deviceOverride": "デバイスの上書き",
          "languageOverride": "言語の上書き",
          "languageDefault": "言語の既定",
          "englishDefault": "英語の既定",
          "emergencyFallback": "緊急のフォールバック"
        },
        "warnings": {
          "title": "テンプレートの警告",
          "saveAnyway": "このまま保存",
          "ignoreForTemplate": "このテンプレートでは無視",
          "insertPlaceholder": "{placeholder} を挿入",
          "missingPlaceholder": {
            "title": "推奨されるプレースホルダーがありません: {placeholder}",
            "description": "このプレースホルダーは、「作動」「在宅警戒」「解除」など、RUBISE が翻訳したアラームの状態やイベントの値を挿入します。通知の原因を受信者が理解する助けになりますが、カスタムの文面のほうがわかりやすい場合は、省略してもかまいません。"
          },
          "emergencyClarity": {
            "title": "緊急時のわかりやすさに関する警告",
            "description": "この通知は、SOS、強迫、パニック、緊急の状況で使用されます。緊急の種類が受信者にわかるようにしてください。{incident_type}、{source}、{time}、またはこの言語での独自のわかりやすい文面を使用できます。"
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} は翻訳された文ではなく、保存された値を表示します",
            "description": "これは、armed_home などの内部の値を挿入します。受信者に、通知の言語で文面を見せたい場合は、{replacement} を使用してください。"
          }
        },
        "stateLabels": {
          "title": "状態のラベル",
          "description": "{alarm_state_label}、{mode_label}、{severity_label} は、選択した通知の言語に対する、RUBISE の翻訳されたラベルを使用します。{mode} などの生のプレースホルダーは、高度なテンプレートや診断用のテンプレートで引き続き利用できます。",
          "triggered": "作動",
          "armedHome": "在宅警戒",
          "armedAway": "外出警戒",
          "disarmed": "解除",
          "pending": "保留中",
          "sosTriggered": "SOS / 強迫が作動",
          "sosCleared": "SOS / 強迫が解決"
        },
        "unsaved": {
          "title": "未保存のテンプレートの変更",
          "body": "未保存のテンプレートの変更があります。保存するか、破棄するか、キャンセルして編集を続けてください。",
          "save": "保存",
          "discard": "破棄",
          "cancel": "キャンセル"
        },
        "actionLabels": {
          "acknowledge": "確認",
          "arm": "警戒",
          "arm_now": "今すぐ警戒",
          "clear": "解決",
          "clear_with_pin": "PINコードで解決",
          "disarm": "解除",
          "disarm_with_pin": "PINコードで解除",
          "false_alarm": "誤報",
          "false_alarm_with_pin": "誤報 (PIN)",
          "open": "開くアクション",
          "open_rubise": "RUBISE を開く",
          "silence": "サイレンを停止するアクション",
          "silence_siren": "サイレンを停止",
          "silence_siren_with_pin": "サイレンを停止 (PIN)"
        },
        "delivery": {
          "title": "配信動作",
          "description": "このイベントの配信方法を選択します。メッセージの文面ではなく、サイレント、バイブレーション、サウンド、音量の上書きの動作を制御します。",
          "resolved": "解決された送信: {source} の {behavior}。",
          "preview": "送信: {source} の {behavior}。",
          "guideTitle": "配信動作のガイド",
          "guide": "「イベントの既定」は、選択した通知の種類について、RUBISE が推奨する動作を維持します。「デバイスの既定」は、各通知先デバイスの既定のサイレント、バイブレーション、サウンドのモードを使用します。重要度のオプションは、そのデバイスの重要度の動作の表を使用し、デバイスが許可する場合は、音量の上書きを使用することがあります。",
          "options": {
            "inherit": "イベントの既定を使用",
            "device_default": "デバイスの既定モードを使用",
            "info": "情報",
            "warning": "警告",
            "critical": "重大",
            "emergency": "緊急",
            "rule_severity": "ルールの重要度を使用"
          },
          "optionDescriptions": {
            "inherit": "このイベントの種類に、RUBISE の既定の配信動作を使用します。",
            "device_default": "各通知先デバイスの既定の通知モードを使用します。これが、通常のアラームのライフサイクルの経路です。",
            "info": "各デバイスの「情報」の重要度の動作を使用して、「情報」として送信します。",
            "warning": "各デバイスの「警告」の重要度の動作を使用して、「警告」として送信します。",
            "critical": "各デバイスの「重大」の重要度の動作を使用して、「重大」として送信します。",
            "emergency": "各デバイスの「緊急」の重要度の動作を使用して、「緊急」として送信します。",
            "rule_severity": "センサーアラートのルールまたはイベントの文脈が持つ重要度を使用します。"
          },
          "sources": {
            "runtime_override": "プレビューの上書き",
            "device_override": "デバイスの上書き",
            "language_override": "言語の上書き",
            "event_default": "イベントの既定",
            "safe_fallback": "安全なフォールバック"
          },
          "testResult": "前回のテストでは、{source} の {behavior} を使用しました。有効なモード: {mode}。音量の上書き: {override}。",
          "ruleSeverityUnavailable": "ルールの重要度は、センサーアラートなど、ルールまたはイベントの重要度を持つ通知の種類でのみ表示されます。",
          "recommendations": {
            "general": "このイベントで意図的な配信の上書きが必要な場合を除き、イベントの既定を使用してください。",
            "alarm": "アラームのライフサイクルのイベントでの推奨: 「デバイスの既定モードを使用」。アラーム関連の通知が、各デバイスの既定の通知モードに従います。",
            "sos": "SOS / 強迫のイベントでの推奨: 緊急の重要度。ただし、サイレント強迫のポリシーで、意図的に送信を静かにする場合は除きます。",
            "sensorAlert": "センサーアラートでの推奨: 「ルールの重要度を使用」。各アラートのルールが、通知を情報、警告、重大、緊急のどれにするかを決定します。"
          },
          "selected": "選択中: {behavior}",
          "useEventDefaultWithValue": "イベントの既定を使用 · {behavior}",
          "useInheritedWithValue": "継承された動作を使用 · {source} の {behavior}",
          "fromSource": "{source} の {behavior}",
          "effective": "有効: {behavior}",
          "sourceLabel": "ソース: {source}",
          "behavior": {
            "inherit": "継承された動作",
            "device_default": "デバイスの既定モード",
            "info": "情報",
            "warning": "警告",
            "critical": "重大",
            "emergency": "緊急",
            "rule_severity": "ルールの重要度"
          },
          "source": {
            "runtime_override": "プレビューの上書き",
            "device_override": "デバイスの上書き",
            "language_override": "言語の上書き",
            "event_default": "イベントの既定",
            "rule_severity": "センサーアラートのルール",
            "safe_fallback": "安全なフォールバック",
            "invalid_fallback": "無効なフォールバック",
            "languageOverrideNamed": "{language} の言語の上書き",
            "deviceOverrideNamed": "{device} のデバイスの上書き"
          },
          "receipts": {
            "title": "Companion の受信確認",
            "description": "Home Assistant Companion アプリに、この通知がモバイルデバイスに届いたことの確認を求めます。未対応の通知先は、引き続き Home Assistant が受け付けたことのみが表示されます。",
            "inherit": "デバイスと履歴の設定を使用",
            "request": "受信確認を要求",
            "disabled": "受信確認を要求しない"
          },
          "modeSeverityInheritance": "アラーム作動と作動継続のリマインダーでは、「継承」は、インシデントの開始時に記録された警戒モードの重要度を使用します。メッセージエディターでの明示的な選択が優先されます。「デバイスの既定」を明示的に選択すると、モードの重要度は無視されます。"
        },
        "testFailed": "テスト通知を送信できませんでした。",
        "rubise": {
          "deviceDeliveryNote": "このスマートフォンはRUBISEアプリを使用します。タイトル、本文、ボタンのラベルは入力したとおりに表示されます。重要度で選べるのは重大か緊急かだけです。サウンド、バイブレーション、音量の上書きはCompanionアプリのスマートフォンにのみ適用されます。",
          "companionBehavior": "選択した動作に従います。サウンド、バイブレーション、通知チャンネル、およびデバイスが許可する場合は音量の上書きが適用されます。",
          "appBehavior": "タイトル、本文、ボタンを表示します。アラーム、SOS、強迫の通知は常にアラームチャンネルを使用し、重要度で重大か緊急かを選びます。強迫の通知は音を出しません。スマートフォン本体の通知設定によっては、通知が控えめになることがあります。",
          "lengthHint": "クラウド経由の送信では、RUBISEアプリのスマートフォンにはタイトルが最大128バイト、本文が最大512バイトまで表示されます。",
          "actionLengthHint": "クラウド経由の送信では、RUBISEアプリのスマートフォンにはボタンのラベルごとに最大40文字まで表示されます。",
          "titleCut": "このタイトルは128バイトを超えているため、クラウド経由の送信では短縮されます。",
          "bodyCut": "この本文は512バイトを超えているため、クラウド経由の送信では短縮されます。",
          "speechNote": "名前を読み上げてはならない音声通知では、人、センサー、ゾーンのプレースホルダーが含まれていない場合にのみ、入力した本文を使用します。それ以外の場合は標準の文言を使用します。",
          "lockScreenNote": "ロック画面で通知の詳細を非表示にしているスマートフォンでは、RUBISEアプリはこのメッセージの代わりに汎用のテキストを表示します。",
          "previewTitle": "RUBISEアプリのプレビュー: {{device}}",
          "previewSeverity": "表示: {{severity}}",
          "severity": {
            "emergency": "緊急（アラームチャンネル）",
            "critical": "重大（アラームチャンネル）",
            "high": "高優先度",
            "app_default": "アプリのデフォルト"
          }
        },
        "textFallback": "専用の文面がない場合、このイベントには「{{event}}」用に設定した文面が使われます。"
      },
      "messageEvents": {
        "alarmTriggered": "アラームが作動",
        "alarmDisarmed": "アラームを解除",
        "alarmArmed": "アラームを警戒",
        "alarmArmedHome": "在宅警戒",
        "alarmArmedAway": "外出警戒",
        "alarmArmedNight": "夜間警戒",
        "alarmArmedVacation": "休暇警戒",
        "alarmArmedCustomBypass": "カスタムバイパス警戒",
        "alarmPending": "アラームが保留中",
        "entryDelay": "入場遅延",
        "exitDelay": "退場遅延",
        "invalidPin": "無効な PINコード",
        "failedPin": "PINコードの入力失敗",
        "pinLockout": "PINコードのロックアウト",
        "lockedOut": "システムのロックアウト",
        "sensorAlert": "センサーアラート",
        "zoneAlert": "ゾーンアラート",
        "sosIncidentCreated": "SOS インシデントを作成",
        "sosIncidentCleared": "SOS インシデントを解決",
        "duressIncidentCreated": "強迫インシデントを作成",
        "duressIncidentCleared": "強迫インシデントを解決",
        "sosTriggered": "SOS / 強迫が作動",
        "reminderAlarmActive": "アラームが有効なままのリマインダー",
        "alarmStillActive": "アラームが有効なまま",
        "reminderSensorOpen": "センサーが開いたままのリマインダー",
        "sensorAnomaly": "センサーの異常",
        "rfBridgeSensorEvent": "RF Bridge のセンサーイベント",
        "rfBridgeWarning": "RF Bridge の警告",
        "esphomePanelCommandResult": "ESPHome パネルのコマンドの結果",
        "vacationScheduleRun": "休暇スケジュールの実行",
        "alarmSchedulerRun": "アラームスケジューラーの実行",
        "actionScheduleRun": "アクションスケジュールの実行",
        "alarmEscalation": "アラームのエスカレーション",
        "sosEscalation": "SOS のエスカレーション",
        "duressEscalation": "強迫のエスカレーション",
        "alarmTriggeredActionable": "アクション付きのアラーム作動",
        "sosIncidentCreatedActionable": "アクション付きの SOS インシデントの作成",
        "duressIncidentCreatedActionable": "アクション付きの強迫インシデントの作成",
        "notificationActionResult": "通知アクションの結果",
        "alarmActionDisarmAccepted": "アラームの解除を受理",
        "alarmActionDisarmRejected": "アラームの解除を拒否",
        "sosActionClearAccepted": "SOS の解決を受理",
        "sosActionClearRejected": "SOS の解決を拒否",
        "sosActionAcknowledgeAccepted": "SOS の確認を受理",
        "sosActionAcknowledgeRejected": "SOS の確認を拒否",
        "notificationActionExpired": "通知アクションの期限切れ",
        "notificationActionNoLongerApplies": "通知アクションが適用されなくなりました",
        "alarmStillTriggeredReminder": "アラームが作動したままのリマインダー",
        "alarmStillTriggeredReminderActionable": "アクション付きの、アラームが作動したままのリマインダー",
        "sosStillActiveReminder": "SOS が有効なままのリマインダー",
        "sosStillActiveReminderActionable": "アクション付きの、SOS が有効なままのリマインダー",
        "duressStillActiveReminder": "強迫が有効なままのリマインダー",
        "duressStillActiveReminderActionable": "アクション付きの、強迫が有効なままのリマインダー",
        "entryDelayStarted": "入場遅延が開始",
        "entryDelayStartedActionable": "アクション付きの入場遅延の開始",
        "entryDelayActionDisarmAccepted": "入場遅延中の解除を受理",
        "entryDelayActionDisarmRejected": "入場遅延中の解除を拒否",
        "phoneDepartureQuickArmPrompt": "スマートフォンの外出によるクイック警戒のプロンプト",
        "smartArmConfirmation": "スマートアームの確認",
        "phoneDepartureArmSuccess": "スマートフォンの外出による警戒の成功",
        "phoneDepartureArmBlocked": "スマートフォンの外出による警戒のブロック",
        "phoneDepartureArmFailed": "スマートフォンの外出による警戒の失敗",
        "phoneDepartureArmSkipped": "スマートフォンの外出による警戒のスキップ",
        "armRequestAlreadyArmed": "警戒要求でアラームがすでに警戒中",
        "sensorTamper": "センサーの改ざん",
        "sensorOffline": "センサーがオフライン",
        "sensorBatteryLow": "センサーのバッテリー残量が低下",
        "alarmActionSilenceAccepted": "サイレンの停止を受理",
        "alarmActionSilenceRejected": "サイレンの停止を拒否",
        "armedWithOpenSensors": "開いているセンサーがある状態で警戒",
        "userAbsenceStarted": "不在の開始",
        "userAbsenceEnded": "不在の終了",
        "tagUsed": "タグの使用"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "アラームが作動状態になったときに送信されます。",
        "alarm_disarmed": "アラームが解除されたときに送信されます。",
        "alarm_armed": "アラームが警戒されたときに送信されます。",
        "alarm_armed_home": "在宅モードで警戒されたときに送信されます。",
        "alarm_armed_away": "外出モードで警戒されたときに送信されます。",
        "alarm_armed_night": "夜間モードで警戒されたときに送信されます。",
        "alarm_armed_vacation": "休暇モードで警戒されたときに送信されます。",
        "alarm_armed_custom_bypass": "カスタムバイパスモードで警戒されたときに送信されます。",
        "alarm_pending": "入場遅延または退場遅延の間に送信されます。",
        "entry_delay": "入場遅延が開始したときに送信されます。",
        "exit_delay": "退場遅延が開始したときに送信されます。",
        "invalid_pin": "無効な PINコードが入力されたときに送信されます。",
        "failed_pin": "PINコードの入力に失敗したときに送信されます。",
        "pin_lockout": "PINコードのロックアウトが有効なときに送信されます。",
        "locked_out": "システムがロックアウトされたときに送信されます。",
        "sensor_alert": "センサーアラートのルールが発動したときに送信されます。",
        "zone_alert": "ゾーンアラートのルールが発動したときに送信されます。",
        "sos_incident_created": "SOS の緊急インシデントが作成されたときに送信されます。",
        "sos_incident_cleared": "SOS インシデントが解決されたときに送信されます。",
        "duress_incident_created": "強迫用PINコードまたは強迫のソースが使用されたときに送信されます。",
        "duress_incident_cleared": "強迫インシデントが解決されたときに送信されます。",
        "sos_triggered": "SOS または強迫が作動したときに送信されます。",
        "reminder_alarm_active": "アラームが有効なままで、リマインダーが有効なときに送信されます。",
        "alarm_still_active": "アラームが有効な間、送信されます。",
        "reminder_sensor_open": "監視中のセンサーが開いたままのときに送信されます。",
        "sensor_anomaly": "RUBISE がセンサーの異常を報告したときに送信されます。",
        "rf_bridge_sensor_event": "RF Bridge のセンサーのアクティビティの通知として送信されます。",
        "rf_bridge_warning": "RF Bridge の警告の通知として送信されます。",
        "esphome_panel_command_result": "ESPHome パネルのコマンドが結果を報告したときに送信されます。",
        "vacation_schedule_run": "休暇スケジュールが実行されたときに送信されます。",
        "alarm_scheduler_run": "アラームスケジュールが実行されたときに送信されます。",
        "action_schedule_run": "アクションスケジュールが実行されたときに送信されます。",
        "alarm_escalation": "アラームが作動したままになった後、アラームのエスカレーションが発火したときに送信されます。",
        "sos_escalation": "インシデントが有効なままになった後、SOS のエスカレーションが発火したときに送信されます。",
        "duress_escalation": "強迫インシデントが有効なままになった後、強迫のエスカレーションが発火したときに送信されます。",
        "alarm_triggered_actionable": "アラームが作動状態になり、アクションボタンが有効なときに送信されます。",
        "sos_incident_created_actionable": "SOS の緊急インシデントが作成され、アクションボタンが有効なときに送信されます。",
        "duress_incident_created_actionable": "強迫インシデントが作成され、アクションボタンが有効なときに送信されます。",
        "notification_action_result": "通知アクションが受理または拒否された後に送信されます。",
        "alarm_action_disarm_accepted": "通知からの解除が成功したときに、操作したデバイスに送信されます。",
        "alarm_action_disarm_rejected": "通知からの解除が拒否されたときに、操作したデバイスに送信されます。",
        "sos_action_clear_accepted": "SOS の解決が成功したときに、操作したデバイスに送信されます。",
        "sos_action_clear_rejected": "SOS の解決が拒否されたときに、操作したデバイスに送信されます。",
        "sos_action_acknowledge_accepted": "SOS の確認が成功したときに、操作したデバイスに送信されます。",
        "sos_action_acknowledge_rejected": "SOS の確認が拒否されたときに、操作したデバイスに送信されます。",
        "notification_action_expired": "PINコードなしの通知アクションの期限が切れたときに送信されます。",
        "notification_action_no_longer_applies": "通知アクションが、現在のアラームまたはインシデントの状態と一致しなくなったときに送信されます。",
        "alarm_still_triggered_reminder": "アラームが作動したままで、リマインダー通知が有効なときに送信されます。",
        "alarm_still_triggered_reminder_actionable": "アラームが作動したままで、リマインダー通知にアクションボタンが含まれるときに送信されます。",
        "sos_still_active_reminder": "SOS インシデントが有効なままで、リマインダー通知が有効なときに送信されます。",
        "sos_still_active_reminder_actionable": "SOS インシデントが有効なままで、リマインダー通知にアクションボタンが含まれるときに送信されます。",
        "duress_still_active_reminder": "強迫インシデントが有効なままで、リマインダー通知が有効なときに送信されます。",
        "duress_still_active_reminder_actionable": "強迫インシデントが有効なままで、リマインダー通知にアクションボタンが含まれるときに送信されます。",
        "entry_delay_started": "保護対象のセンサーが、アラームが完全に作動する前の入場遅延を開始したときに送信されます。",
        "entry_delay_started_actionable": "入場遅延が開始し、アクションボタンが有効なときに送信されます。",
        "entry_delay_action_disarm_accepted": "入場遅延中の解除が成功したときに、操作したデバイスに送信されます。",
        "entry_delay_action_disarm_rejected": "入場遅延中の解除が拒否されたときに、操作したデバイスに送信されます。",
        "phone_departure_quick_arm_prompt": "プロファイルがクイック警戒の承認を求めたときに、設定された外出デバイスに送信されます。",
        "smart_arm_confirmation": "スマートアームトリガーが確認を要求したときに、警戒できるスマートフォンに送信されます。",
        "phone_departure_arm_success": "スマートフォンの外出による警戒要求が成功したときに送信されます。",
        "phone_departure_arm_blocked": "アラームがすでに警戒中の場合など、スマートフォンの外出による警戒要求がブロックされたときに送信されます。",
        "phone_departure_arm_failed": "スマートフォンの外出による警戒要求が、通常の検証に失敗したときに送信されます。",
        "phone_departure_arm_skipped": "スマートフォンの外出プロファイルが、意図的に警戒またはプロンプトをスキップしたときに送信されます。",
        "arm_request_already_armed": "アラームがすでに警戒中のため、警戒要求が拒否されたときに送信されます。",
        "sensor_tamper": "MQTT センサーが改ざんを報告したときに送信されます。",
        "sensor_battery_low": "MQTT センサーがバッテリー残量の低下を報告したときに送信されます。",
        "sensor_offline": "MQTT センサーがオフラインを報告したとき、または監視時間を超えてメッセージの送信が止まったときに送信されます。",
        "alarm_action_silence_accepted": "通知からのサイレンの停止が成功したときに、操作したデバイスに送信されます。",
        "alarm_action_silence_rejected": "通知からのサイレンの停止が失敗したときに、操作したデバイスに送信されます。",
        "armed_with_open_sensors": "ドア、窓、接点がまだ開いている状態で、アラームが警戒されたときに送信されます。",
        "user_absence_started": "不在の人本人のスマートフォンに、不在が始まったとき、または終了時刻が変更されたときに送信されます。「まで」のプレースホルダーには、「まで」と終了時刻、または「誰かがあなたの不在を終了するまで」が入ります。",
        "user_absence_ended": "その人本人のスマートフォンに、不在が終了したとき、または期限が切れたときに送信されます。",
        "tag_used": "通知するよう設定されたタグを誰かが使ったときに、管理者へ送信されます。"
      },
      "actionable": {
        "title": "アクション付き",
        "description": "アラームと SOS/強迫のイベントに、任意のモバイル通知ボタンを追加します。これが無効の間、既存の通知は変わりません。",
        "defaultOff": "既定では無効です。信頼できるモバイルアプリのデバイスにのみ、有効にしてください。PINコードで保護されたアクションは引き続き有効で、タップされたときに、現在のアラームまたは SOS の状態に照らして確認されます。",
        "enable": "アクション付き通知を有効にする",
        "enableHelp": "選択したモバイル通知に、安全なアクションボタンを付けられるようにします。",
        "openUri": "RUBISE の URI を開く",
        "openUriHelp": "「RUBISE を開く」アクションで使用される URI です。例: /lovelace またはダッシュボードのパス。",
        "openRubise": "「RUBISE を開く」アクションを表示",
        "requireUnlock": "対応している場合、デバイスのロック解除を必須にする",
        "expiration": "アクションの最大有効時間(秒)",
        "expirationHelp": "制限なしにするには 0 を、制限する場合は 60〜604800 秒を指定します。ボタンは一度しか使えず、同じインシデント、アラームの状態、デバイスの割り当て、ユーザーの権限が引き続き当てはまる間だけ機能します。",
        "display": {
          "title": "アクション付き通知の表示",
          "description": "モバイルデバイスで、アクション付きのアラームと SOS の通知を、どのように表示するかを設定します。置き換えのモードは、表示される通知にのみ影響し、以前の PINコードで保護されたアクションを取り消すことはありません。",
          "mode": "アクション付き通知の表示モード",
          "compatibility": "互換モード",
          "compatibilityDescription": "現在の通知の動作を維持します。互換性が最も高く、既存のシステムの既定です。",
          "replace_per_incident": "インシデントごとに置き換え",
          "replace_per_incidentDescription": "アラームまたは SOS のインシデントごとに、表示されるアクション付き通知を一つにします。入場遅延、作動、リマインダー、エスカレーションの更新が、対応するモバイルアプリで、以前のインシデントの通知を置き換えます。",
          "clear_then_replace": "消去してから置き換え",
          "clear_then_replaceDescription": "更新された通知を送信する前に、以前に表示されたインシデントの通知を消去します。お使いの Android デバイスで、「インシデントごとに置き換え」が確実に動作しない場合にのみ使用してください。",
          "warning": "これは、通知の見せ方にのみ影響します。以前の通知の PINコードで保護されたアクションには、引き続き有効な PINコードが必要で、現在のアラームまたは SOS の状態に照らして評価されます。"
        },
        "alarm": {
          "title": "アラーム作動のアクション",
          "description": "アラーム作動の通知に、安全なアクションを追加します。解除では、常に PINコードが求められ、通常のアラームの処理を通ります。",
          "enable": "アラームのアクションを有効にする",
          "enableHelp": "アラーム作動の通知に、アクションを付けます。",
          "disarmWithPin": "「PINコードで解除」を表示",
          "pinSafety": "通知からの解除が、PINコードの検証やロックアウトを迂回することはありません。PINコードで保護されたアクションは、以前の通知からも使用できますが、常に現在のアラームの状態に対して実行されます。",
          "reminderActions": "アラームのリマインダーにアクションを表示",
          "silenceSiren": "サイレンを停止(アラームは作動したままで、すべての RUBISE パネルが静かになり、オートメーションにイベントが送られます)",
          "falseAlarm": "誤報としてマーク(解除し、インシデントを誤報として記録します)"
        },
        "sos": {
          "title": "SOS / 強迫のアクション",
          "description": "SOS/強迫の通知に、確認、解決、開くアクションを追加します。解決は、設定されたポリシーで引き続き保護されます。",
          "enable": "SOS / 強迫のアクションを有効にする",
          "enableHelp": "SOS/強迫のインシデントの通知に、アクションを付けます。",
          "acknowledge": "「確認」アクションを表示",
          "acknowledgePolicy": "確認のポリシー",
          "acknowledgePolicyHelp": "通知からの確認に、管理者のPINコードが必要かどうかを選択します。",
          "clear": "「解決」アクションを表示",
          "clearPolicy": "解決のポリシー",
          "clearPolicyHelp": "通知から有効なインシデントを解決できる方法を選択します。",
          "trustedDevices": "解決を許可する信頼済みデバイス",
          "trustedDevicesHelp": "選択したモバイルデバイスだけが、管理者のPINコードなしで解決できます。使用は控えめにしてください。",
          "noMobileDevices": "モバイルアプリの通知デバイスは設定されていません。",
          "safety": "サイレント強迫は、通常の画面では静かなままです。管理者のPINコードによる SOS のアクションは持続し、現在のインシデントに適用されます。PINコードなしの信頼済みのアクションは、元のインシデントに限定されます。",
          "reminderActions": "SOS / 強迫のリマインダーにアクションを表示"
        },
        "policies": {
          "no_pin": "PINコードなし",
          "admin_pin": "管理者のPINコードが必要",
          "trusted_device_no_pin": "信頼済みデバイス(PINコードなし)",
          "disabled": "無効"
        },
        "confirmations": {
          "title": "アクション結果の確認",
          "description": "通知アクションが処理された後、RUBISE は、それをタップしたデバイスに、ベストエフォートで確認を送り返すことができます。",
          "enable": "アクション結果の確認を有効にする",
          "enableHelp": "確認は、操作したデバイスにのみ送信され、入力された PINコードのテキストが含まれることはありません。",
          "accepted": "受理の確認を送信",
          "rejected": "拒否の確認を送信",
          "expired": "期限切れ、または適用されなくなった確認を送信",
          "silentDuressStyle": "サイレント強迫の確認のスタイル",
          "silentDuressStyleHelp": "サイレント強迫のアクションが成功したときに、どの程度の詳細を送信するかを選択します。",
          "bestEffort": "確認の送信はベストエフォートです。確認の通知が失敗しても、完了したアクションが取り消されることはありません。",
          "styles": {
            "none": "確認なし",
            "generic": "汎用の確認",
            "full": "緊急の詳細をすべて含める"
          }
        },
        "entryDelay": {
          "title": "入場遅延のアクション",
          "description": "アラームの前の、入場遅延の警告に、安全なアクションを追加します。これらは、アラームが完全に作動する前に送信されます。",
          "enable": "入場遅延のアクションを有効にする",
          "enableHelp": "入場遅延の警告の通知に、アクションを付けます。",
          "disarmWithPin": "「PINコードで解除」を表示",
          "pinSafety": "入場遅延中の解除では、常に PINコードが求められ、通常のアラームの処理が使用されます。以前の PINコードのアクションは、現在の状態と PINコードの検証が許可する場合にのみ受け付けられます。"
        },
        "secureDevice": {
          "unassigned": "未割り当て",
          "profiles": {
            "personal": "個人用",
            "notification_only": "通知のみ",
            "shared_alarm_interface": "アラームパネル"
          },
          "policies": {
            "secure_device": "セキュアなデバイス承認",
            "secure_device_with_pin_fallback": "セキュアなデバイス(PINコードにフォールバック)",
            "rubise_pin": "RUBISE の PINコード"
          },
          "notConfigured": "PINコードまたは通知のみ",
          "openCredentialManager": "デバイスの割り当てを管理",
          "configured": "セキュアな承認を設定済み",
          "title": "保護されたアクションの承認",
          "globalPolicy": "保護されたアクションの全体ポリシー",
          "policyHelp": {
            "rubise_pin": "既存のインラインの RUBISE の PINコードのワークフローを維持します。",
            "secure_device": "準備ができている割り当て済みの個人用デバイスにのみ、一度だけ使えるセキュアな承認ボタンを提供します。",
            "secure_device_with_pin_fallback": "セキュアなデバイス承認を優先します。機能や準備状況が利用できない場合は、既存の PINコードのワークフローを生成します。"
          },
          "sosUnchanged": "SOS の確認と解決は、引き続き既存の PINコード、または明示的に信頼されたデバイスのポリシーを使用します。",
          "description": "アラームのアクションに対する、システム全体の既定を選択します。デバイスの割り当て、使用プロファイル、機能、アクションごとの上書きは、Credential Manager で管理します。"
        }
      },
      "rulesPanel": {
        "title": "通知ルール",
        "description": "アラーム、SOS、センサー、システムの通知イベントを、誰が受け取るかを選択します。未解決のイベントの繰り返しリマインダーを設定します。",
        "eventRouting": "イベントのルーティング",
        "repeatPolicies": "繰り返し / リマインダーのポリシー",
        "reminderPolicy": "作動継続のリマインダーのポリシー",
        "reminderPolicyDescription": "アラームまたは SOS の状態が未解決のままの場合に、フォローアップの通知を送信します。",
        "remindersAreFollowUps": "リマインダーは、新しいアラームイベントではありません。未解決のアラームまたは SOS の状態に対する、フォローアップの通知です。",
        "diagnostics": "ルールの診断",
        "diagnosticsDescription": "現在のルーティング設定の簡易な件数です。",
        "routingCount": "イベントルート {count} 件",
        "enabledDevicesCount": "有効なデバイス {count} 件",
        "followsRule": "変更するまで「{rule}」に従います。",
        "phoneChoices": "各自のスマートフォン",
        "safetyLocked": "安全に関するアラート: 常にオンです。スマートフォンでは、すべてのアラートを停止することしかできません。",
        "alwaysOn": "常にオン(オフにできません)",
        "whoCanTurnOn": "他にオンにできる人",
        "optIn": {
          "anyone": "誰でも",
          "admins": "管理者のみ",
          "none": "誰も不可"
        },
        "ringThrough": "サイレントとおやすみモードを貫通して通知",
        "ringThroughHelp": "スマートフォンのサイレントとおやすみモードを突破します。各 RUBISE のスマートフォンは、それぞれの設定に引き続き従います。バイブレーションのままの設定は、バイブレーションのままです。"
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "作動継続のアクティビティのリマインダー",
          "description": "再通知間隔の後も、アラームが作動したままの間、リマインダーを送信します。"
        },
        "activityGateDescription": "アクティビティ連動のモードは、再通知間隔の後の、新しいセンサーのアクティビティを待ちます。タイマーモードは、アラームが作動したままで、再通知間隔が経過したときに送信します。追加の通知先への通知や、オートメーションの発火には、エスカレーションを使用してください。",
        "requireNewSensorEvent": "新しいセンサーのアクティビティを必須にする",
        "requireNewSensorEventDescription": "有効にすると、リマインダーは、再通知間隔の後に新しいセンサーのアクティビティがあった場合にのみ送信されます。アラームが作動したままの間、タイマーに基づくリマインダーを送信するには、オフにしてください。",
        "useWatchdogDelay": "作動時間を再通知間隔として使用",
        "useWatchdogDelayDescription": "警戒モードの作動時間を、アクティビティのリマインダーの再通知間隔として使用します。",
        "customDelay": "アクティビティのリマインダーの再通知間隔",
        "customDelayDescription": "アラームが作動してから、または前回のアクティビティのリマインダーから、この時間が経過した後に、新しいセンサーのアクティビティが発生する必要があります。",
        "actionableReminder": "アクション付きのリマインダー",
        "actionableReminderDescription": "アクション付き通知が有効な場合、リマインダーに、対応するアクションを含めることができます。リマインダー自体は、引き続きこのタブで制御されます。",
        "actionableReminderActive": "対応するモバイルデバイスに送信するリマインダー通知には、新しいアクションボタンが含まれます。"
      },
      "individualDevices": "個別のデバイス",
      "history": {
        "title": "履歴",
        "heading": "通知履歴",
        "description": "RUBISE Home Alarm の最近の通知の送信の試行です。記録は最長 7 日間保持され、自動的に整理されます。",
        "retention": "保持期間",
        "retentionDays": "{days} 日",
        "retentionHelp": "通知履歴は、送信のトラブルシューティングのための短期の履歴であり、恒久的なインシデントの保存先ではありません。",
        "storeMessagePreview": "通知メッセージのプレビューを履歴に保存",
        "storeMessagePreviewWarning": "メッセージのプレビューには、アラームや世帯の情報が含まれる場合があります。送信のトラブルシューティングが必要な場合を除き、無効のままにしてください。",
        "retry": "再試行",
        "clearHistory": "通知履歴を消去",
        "clearHistoryConfirm": "通知履歴を消去しますか?アラーム履歴、SOS 履歴、インシデント、通知の設定には影響しません。",
        "clearHistoryDone": "通知履歴を消去しました。",
        "clearHistoryFailed": "通知履歴を消去できませんでした。",
        "settingsSaved": "通知履歴の設定を保存しました。",
        "settingsFailed": "通知履歴の設定を保存できませんでした。",
        "last24Hours": "過去 24 時間",
        "last2Days": "過去 2 日間",
        "last3Days": "過去 3 日間",
        "last7Days": "過去 7 日間",
        "customRange": "期間を指定",
        "timeRange": "期間",
        "destinationDevice": "送信先のデバイス",
        "destinationGroup": "送信先のグループ",
        "result": "結果",
        "categoryFilter": "カテゴリ",
        "allDevices": "すべてのデバイス",
        "allGroups": "すべてのグループ",
        "allResults": "すべての結果",
        "allCategories": "すべてのカテゴリ",
        "clearFilters": "フィルターを解除",
        "loadMore": "さらに読み込む",
        "noRecords": "この期間に、通知の試行はありません。テスト通知を送信するか、次の RUBISE のイベントをお待ちください。",
        "noMatches": "これらのフィルターに一致する通知はありません。",
        "historyUnavailable": "通知履歴は一時的に利用できません。RUBISE は、引き続き通常どおり通知を送信できます。",
        "unknownDestination": "不明な送信先",
        "viaGroup": "{group} 経由",
        "viewDetails": "表示",
        "directDevice": "デバイスへ直接",
        "defaultSeverity": "デバイスの既定",
        "detailTitle": "通知: {status}",
        "messagePreview": "メッセージのプレビュー",
        "column": {
          "time": "時刻",
          "result": "結果",
          "destination": "送信先",
          "reason": "理由",
          "category": "カテゴリ",
          "delivery": "送信",
          "details": "詳細"
        },
        "status": {
          "accepted": "受け付け済み",
          "failed": "失敗",
          "skipped": "スキップ",
          "pending": "保留中",
          "interrupted": "中断"
        },
        "resultHelp": {
          "accepted": "Home Assistant が、通知サービスのリクエストを受け付けました。",
          "failed": "RUBISE は、通知のリクエストを正常に送信できませんでした。",
          "skipped": "RUBISE は、この通知を意図的に送信しませんでした。",
          "pending": "通知のリクエストは、まだ最終的な結果に達していません。",
          "interrupted": "最終的な結果がわかる前に、RUBISE が再起動または再読み込みされました。"
        },
        "category": {
          "alarm_lifecycle": "アラームのライフサイクル",
          "actionable_alarm": "アクション付きのアラーム",
          "sos_duress": "SOS / 強迫",
          "sensor_alerts": "センサーアラート",
          "temporary_access": "一時的なアクセス",
          "phone_departure": "スマートフォンの外出による警戒",
          "system": "システム",
          "test": "テスト"
        },
        "detail": {
          "result": "結果",
          "time": "時刻",
          "destination": "送信先",
          "originalRoute": "元のルート",
          "category": "カテゴリ",
          "reason": "理由",
          "severity": "重要度",
          "deliveryBehavior": "配信動作",
          "language": "言語",
          "actionable": "アクション付き",
          "availableActions": "利用可能なアクション",
          "sourceEvent": "元のイベント",
          "failureReason": "失敗の理由",
          "messagePreview": "メッセージのプレビュー",
          "sendAttemptedAt": "送信の試行",
          "haAcceptedAt": "Home Assistant が受け付け",
          "deviceDelivery": "デバイスへの送信の確認",
          "receipt": "Companion の受信確認",
          "interaction": "操作",
          "deliveryResolutionSource": "解決元",
          "messageEditorScope": "メッセージエディターの範囲",
          "effectiveNotificationMode": "有効なデバイスのモード",
          "alarmMode": "警戒モードのスナップショット",
          "modeNotificationSeverity": "モードの通知の重要度",
          "requestedDeliveryBehavior": "要求された配信動作",
          "effectiveDeliveryBehavior": "有効な配信動作",
          "authorizationMethod": "承認の方法",
          "assignedUser": "割り当てユーザー",
          "authorizationResult": "承認の結果",
          "authorizationReason": "承認の理由"
        },
        "reason": {
          "alarmTriggered": "{sensor_name} によりアラームが作動",
          "entryDelay": "{sensor_name} の入場遅延が開始",
          "stillTriggeredActivity": "アラームが {minutes} 分間作動しています",
          "alarmEscalation": "未解決の作動中のアラームのエスカレーション",
          "sos": "SOS / 強迫のインシデント通知",
          "sensorAlert": "センサーアラートのルール {rule_name}",
          "temporaryAccess": "{user_name} の一時的なアクセスの通知",
          "locationAutoArm": "{profile_name} のスマートフォンの外出による警戒の通知",
          "test": "テスト通知",
          "system": "システム通知"
        },
        "sentAt": "{time} に Home Assistant へ送信",
        "acceptedAt": "{time} に Home Assistant が受け付け",
        "notSent": "未送信",
        "notAccepted": "まだ受け付けられていません",
        "deviceDelivery": {
          "not_available": "この通知先には、デバイスへの送信の受信確認がありません。Home Assistant はリクエストを受け付けましたが、スマートフォンに表示されたことを RUBISE は証明できません。",
          "not_confirmed": "デバイスによる確認はありません。",
          "confirmed": "デバイスが確認しました。",
          "failed": "デバイスへの送信に失敗しました。"
        },
        "receiptThreshold": "受信確認のタイムアウト(分)",
        "receiptThresholdHelp": "この時間が経過すると、Companion の受信確認がない、受け付け済みのモバイル通知は、「受信確認なし」と表示されます。指定できる範囲: 5〜60 分。",
        "receiptUntil": "{time} まで待機中",
        "receiptState": {
          "not_requested": "受信確認は要求されていません。",
          "awaiting_receipt": "Companion の受信確認を待っています。",
          "receipt_confirmed": "Companion の受信確認を確認しました。",
          "receipt_confirmed_late": "タイムアウト後に、Companion の受信確認を確認しました。",
          "receipt_event_unmatched": "Companion の受信確認イベントを確認しましたが、一致しませんでした。",
          "no_receipt_observed": "Companion の受信確認は確認されませんでした。",
          "unsupported": "この通知先では、受信確認の追跡に対応していません。"
        },
        "receiptMatch": {
          "device_alias": "一致したデバイス",
          "no_device_id": "デバイスIDなしで一致",
          "token_only": "受信確認トークンで一致",
          "fallback_correlation": "通知のメタデータで一致",
          "fallback_content": "通知の内容で一致",
          "fallback_message": "通知のメッセージで一致"
        },
        "receiptDiagnosticsTitle": "最近の Companion の受信確認イベントを、一致させることができませんでした。",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "スマートフォンが受信確認イベントを発行しましたが、RUBISE は、それを一つの通知の記録に一致させることができませんでした。",
          "unmatched_cleared_event": "スマートフォンが消去イベントを発行しましたが、RUBISE は、それを一つの通知の記録に一致させることができませんでした。",
          "ambiguous_tokenless_receipt": "受信確認イベントに送信トークンが含まれておらず、保留中の複数の通知に一致しました。",
          "receipt_not_requested": "このイベントは、Companion の受信確認を要求していなかった通知に一致しました。"
        },
        "interactionState": {
          "none": "通知のアクションは使用されていません。",
          "action_used": "通知のアクションが使用されました。",
          "notification_cleared": "通知が消去されました。"
        },
        "deliveryBehavior": {
          "device_default": "デバイスの既定",
          "info": "情報",
          "warning": "警告",
          "critical": "重大",
          "emergency": "緊急",
          "rule_severity": "ルールの重要度"
        },
        "notificationMode": {
          "silent": "サイレント",
          "vibrate": "バイブレーション",
          "sound": "サウンド"
        },
        "messageEditorScope": {
          "device": "デバイス",
          "language": "言語",
          "event": "イベント"
        },
        "resolutionSource": {
          "device_default": "通知デバイスの既定",
          "message_editor_rule_severity": "メッセージエディターのルールの重要度",
          "fallback_device_default": "安全なデバイスの既定のフォールバック",
          "message_editor_event": "メッセージエディターのイベントの上書き",
          "message_editor_device": "メッセージエディターのデバイスの上書き",
          "message_editor_language": "メッセージエディターの言語の上書き",
          "arm_mode": "警戒モードのインシデントのスナップショット",
          "message_editor_device_default": "メッセージエディターで明示した、デバイスの既定",
          "arm_mode_device_default": "警戒モードのデバイスの既定のポリシー"
        },
        "authorizationResults": {
          "accepted": "受理",
          "rejected": "拒否"
        },
        "authorizationMethods": {
          "secure_device": "セキュアなデバイス承認",
          "trusted_device": "明示的に信頼されたデバイス",
          "rubise_pin": "RUBISE の PINコード"
        }
      },
      "compatibility": {
        "targetType": "通知先の種類",
        "targetTypes": {
          "generic": "通知先",
          "mobileApp": "モバイルアプリ",
          "eventOutput": "イベント出力",
          "notifyEntity": "通知エンティティ",
          "html5Push": "ブラウザープッシュ(HTML5)",
          "legacyNotifyService": "従来の通知サービス"
        },
        "outputMode": "出力モード",
        "payloadPreset": "ペイロードのプリセット",
        "payloadProfile": "ペイロードのプロファイル",
        "addEventOutput": "イベント出力を追加",
        "capabilityCount": "機能 {{count}} 件",
        "capabilitiesTitle": "トランスポートの機能",
        "addTarget": "通知先を追加",
        "eventOutputSummary": "{{preset}} のペイロードのプリセットを使って、プライバシーに配慮した Home Assistant のイベントを、{{mode}} モードで発火します。",
        "capabilitiesHelp": "設定は、この通知先が表現できる機能に限定されます。未対応のモバイルのサウンド、重大通知の音量、アクションの操作は適用されません。",
        "eventOutputPrivacy": "イベント出力は、範囲を限定した、プライバシーに配慮したエンベロープを公開します。PINコード、アクショントークン、認証情報、生の通知サービスの設定が含まれることはありません。",
        "capabilityCount_one": "機能 {{count}} 件"
      },
      "targets": {
        "status": {
          "ready": "準備完了",
          "disabled": "無効",
          "needs_attention": "要確認"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "{{user}} に割り当て済み",
        "companionApp": "Companion アプリ"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant エンティティ",
          "manual": "手動",
          "keypad": "キーパッド",
          "card_gesture": "カードのジェスチャー",
          "esphome_panel": "ESPHome パネル",
          "pin": "PINコード",
          "service": "サービス",
          "test": "テスト",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "スマートアラームカード",
          "esphome": "ESPHome",
          "manual_test": "設定パネルのテスト"
        },
        "results": {
          "success": "成功",
          "failure": "失敗",
          "failed": "失敗",
          "error": "エラー",
          "accepted": "受理",
          "rejected": "拒否",
          "expired": "期限切れ",
          "cancelled": "キャンセル",
          "canceled": "キャンセル",
          "no_longer_applies": "適用されなくなりました",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "無効な PINコード",
          "pin_required": "PINコードが必要です",
          "code_required": "コードが必要です",
          "locked_out": "ロックアウト中",
          "lockout": "ロックアウト中",
          "permission_denied": "権限がありません",
          "not_allowed": "許可されていません",
          "already_disarmed": "すでに解除されています",
          "already_armed": "すでに警戒中です",
          "backend_error": "バックエンドのエラー",
          "ha_unavailable": "Home Assistant が利用できません",
          "open_sensors": "開いているセンサー",
          "location_fix_unconfirmed": "位置情報を確認できませんでした"
        },
        "incident_types": {
          "duress": "強迫",
          "emergency": "緊急",
          "sos_incident": "SOS インシデント",
          "duress_incident": "強迫インシデント",
          "alarm_notification": "アラーム通知",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT ブリッジ",
      "description": "Home Assistant の MQTT を通じて、RUBISE Home Alarm の状態、イベント、コマンド、および任意のセンサーイベントをブリッジします。",
      "general": {
        "enable": "MQTT ブリッジを有効にする",
        "status": "MQTT の状態",
        "baseTopic": "ベーストピック",
        "baseTopicHelp": "既定のトピックのプレフィックスとして使用されます。既存のカスタムトピックは上書きされません。",
        "qos": "QoS",
        "qosHelp": "MQTT のサービス品質: 0、1、または 2。"
      },
      "publishing": {
        "title": "パブリッシュ",
        "availability": "可用性をパブリッシュ",
        "availabilityTopic": "可用性のトピック",
        "state": "状態をパブリッシュ",
        "stateTopic": "状態のトピック",
        "status": "詳細なステータスをパブリッシュ",
        "statusTopic": "ステータスのトピック",
        "events": "イベントをパブリッシュ",
        "eventTopic": "イベントのトピック",
        "sensorActivity": "センサーのアクティビティをパブリッシュ",
        "sensorActivityHelp": "有効な場合にのみ、正規化されたセンサーのアクティビティをパブリッシュします。",
        "retainState": "状態を保持",
        "retainStateHelp": "新しいサブスクライバー向けに、最新の簡易なアラームの状態を保持します。",
        "retainStatus": "ステータスを保持",
        "retainStatusHelp": "新しいサブスクライバー向けに、最新の詳細なステータスの JSON を保持します。",
        "retainEvents": "イベントを保持"
      },
      "commands": {
        "title": "コマンド",
        "enable": "コマンドのトピックを有効にする",
        "enableHelp": "MQTT のペイロードで、既存の PINコードの検証を経て、警戒/解除/ステータスのアクションを要求できるようにします。",
        "commandTopic": "コマンドのトピック",
        "requireCode": "コマンドに PINコードを必須にする",
        "requireCodeHelp": "推奨です。PINコードがログに記録されたり、パブリッシュされたりすることはありません。",
        "allowArmWithoutCode": "PINコードなしの警戒を許可",
        "allowArmWithoutCodeHelp": "PINコードの必須が無効な場合にのみ適用されます。",
        "allowDisarmWithoutCode": "PINコードなしの解除を許可",
        "allowDisarmWithoutCodeHelp": "ブローカーとネットワークが完全に信頼できる場合を除き、強く非推奨です。",
        "publishResults": "コマンドの結果をパブリッシュ",
        "publishResultsHelp": "PINコードの値を公開せずに、受理/拒否の結果をパブリッシュします。",
        "commandResultTopic": "コマンド結果のトピック",
        "allowedSources": "許可するソース",
        "allowedSourcesHelp": "カンマ区切りのソース名です。空欄にすると、すべてのソースを許可します。"
      },
      "sensors": {
        "title": "MQTT センサー",
        "enableGeneric": "汎用のセンサーイベントのトピックを有効にする",
        "enableGenericHelp": "設定したトピックで、正規化された JSON のセンサーイベントを受け付けます。",
        "sensorEventTopic": "センサーイベントのトピック",
        "allowUnknown": "不明なセンサーを許可",
        "allowUnknownHelp": "不明な MQTT センサーが、アクティビティをログに記録できるのは、これが有効な場合、または自動昇格が有効な場合のみです。",
        "autoPromote": "不明なセンサーを自動で昇格",
        "autoPromoteHelp": "新しい MQTT のセンサーIDに対して、センサーマネージャーのレコードを作成します。",
        "ignoreRetained": "保持されたセンサーイベントを無視",
        "ignoreRetainedHelp": "推奨です。保持された MQTT センサーのメッセージは、通常、アラームを作動させないようにします。",
        "enableBindings": "MQTT センサーのバインドを有効にする",
        "enableBindingsHelp": "管理対象のセンサーについて、センサーマネージャーの MQTT 状態トピックのバインドをサブスクライブします。"
      },
      "discovery": {
        "title": "検出 / 詳細設定",
        "enable": "MQTT ディスカバリーを有効にする",
        "enableHelp": "外部のコンシューマーや、別の Home Assistant インスタンス向けに、任意の MQTT ディスカバリー設定をパブリッシュします。",
        "prefix": "ディスカバリーのプレフィックス",
        "publishAlarmPanel": "アラームコントロールパネルのディスカバリーをパブリッシュ",
        "publishBinarySensors": "既知のセンサーのバイナリディスカバリーをパブリッシュ",
        "managedSensorSources": "管理対象のセンサーのソース",
        "managedSensorSourcesHelp": "MQTT ディスカバリーは、RF Bridge、MQTT、ESPHome、HA エンティティにバインドされたもの、手動で追加したものを含む、RUBISE Home Alarm の管理対象のセンサーを公開します。",
        "sourceMqtt": "MQTT センサー",
        "sourceRfBridge": "RF Bridge センサー",
        "sourceEsphome": "ESPHome センサー",
        "sourceHaEntity": "HA エンティティにバインドされたセンサー",
        "sourceManual": "カスタム / 手動のセンサー",
        "warning": "MQTT ディスカバリーは、外部の MQTT コンシューマーや、別の Home Assistant インスタンス向けです。同じ Home Assistant インスタンスで有効にすると、エンティティが重複する場合があります。",
        "publishSensorActivity": "センサーごとの状態トピックをパブリッシュ",
        "publishSensorActivityHelp": "MQTT ディスカバリーのバイナリセンサーが、ON/OFF の状態の更新を受信するために必要です。",
        "retainDiscovery": "ディスカバリー設定を保持",
        "retainDiscoveryHelp": "外部のコンシューマーが、再接続後もディスカバリーの設定を保持できるように、推奨されます。",
        "alarmPanelUnavailable": "コマンドの処理に、PINコードに対応した安全な動作が必要な間は、アラームのディスカバリーを利用できません。MQTT コマンドが有効で、警戒と解除の両方が PINコードなしで明示的に許可されている場合にのみ、安全になります。",
        "statusWarning": "ディスカバリーの警告: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "アラームコントロールパネルのディスカバリーをスキップしました({{value}})。",
          "binary_sensor_state_topics_disabled": "センサーのディスカバリーはオンですが、センサーごとの状態トピックがオフのため、検出されたセンサーは更新されません。",
          "skipped_rf_bridge_duplicates": "エンティティの重複を避けるため、スキップされた RF Bridge センサー: {{value}}。",
          "stale_discovery_clear_failed": "古いディスカバリー設定を消去できませんでした。",
          "discovery_publish_failed": "パブリッシュに失敗したディスカバリー設定: {{value}}。"
        }
      },
      "actions": {
        "testPublish": "テストのパブリッシュ",
        "reload": "MQTT ブリッジを再読み込み",
        "publishDiscovery": "今すぐディスカバリーをパブリッシュ",
        "clearDiscovery": "ディスカバリー設定を消去"
      },
      "warnings": {
        "security": "MQTT コマンドは、アラームを制御できます。信頼できるブローカーとネットワークでのみ、コマンドのトピックを有効にしてください。",
        "commands": "解除のコマンドには、PINコードを必須にしてください。保持されたコマンドメッセージは、決してパブリッシュしないでください。",
        "retainedEvents": "保持されたイベントは、サブスクライバーを混乱させることがあります。必要だとわかっている場合を除き、オフのままにしてください。"
      },
      "status": {
        "available": "利用可能",
        "unavailable": "MQTT が利用できません",
        "disabled": "無効",
        "subscriptions": "有効なサブスクリプション {{count}} 件",
        "lastError": "最後のエラー: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT ブリッジの再読み込みに失敗しました。",
        "testPublishFailed": "MQTT のテストのパブリッシュに失敗しました。",
        "discoveryPublishFailed": "MQTT ディスカバリーのパブリッシュに失敗しました。",
        "discoveryClearFailed": "MQTT ディスカバリーの消去に失敗しました。"
      },
      "tagReaders": {
        "help": "MQTT タグリーダーは、設定された MQTT トピックからのスキャンを受け付けます。リーダーはまずユーザーを特定し、アラームのアクションは、引き続き RUBISE の通常のアラームの処理を使用します。",
        "safety": "不明なリーダーと不明な認証情報は無視されます。保持された MQTT スキャンのメッセージは拒否され、PINコードの入力失敗の回数には数えられません。",
        "saved": "MQTT タグリーダーを保存しました。",
        "deleted": "MQTT タグリーダーを削除しました。",
        "saveFailed": "MQTT タグリーダーを保存できませんでした。",
        "deleteFailed": "MQTT タグリーダーを削除できませんでした。",
        "noTopic": "トピックが設定されていません",
        "lastScan": "最終スキャン: {{time}}",
        "name": "リーダー名",
        "topic": "MQTT トピック",
        "payloadFormat": "ペイロードの形式",
        "payloadFormats": {
          "plain": "プレーンテキスト",
          "json": "JSON"
        },
        "jsonPath": "JSON パス",
        "format": "認証情報の形式",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "外部 UID"
        },
        "normalization": {
          "label": "UID の正規化",
          "raw": "そのまま",
          "upperHex": "大文字の hex",
          "lower": "小文字のテキスト",
          "stripSeparators": "区切り文字を除去",
          "help": "既知のエイリアスと照合する前に、スキャンされた認証情報の値を正規化します。"
        },
        "operationMode": "リーダーのモード",
        "modes": {
          "authenticatePending": "保留中のアクションを認証",
          "identityOnly": "識別のみ",
          "directAction": "直接アクション"
        },
        "authenticationPolicy": "認証のポリシー",
        "authPolicies": {
          "tagOnly": "タグのみ",
          "tagThenPin": "タグの後に PINコード"
        },
        "directAction": "直接アクション",
        "directActions": {
          "none": "直接アクションなし",
          "armHome": "在宅警戒",
          "armAway": "外出警戒",
          "armNight": "夜間警戒",
          "disarm": "解除"
        },
        "cooldown": "スキャンの再受付間隔(秒)",
        "empty": "MQTT タグリーダーはまだ設定されていません。",
        "add": "MQTT タグリーダーを追加",
        "subscriptionCount": "タグリーダーのサブスクリプション {{count}} 件",
        "defaultName": "MQTT タグリーダー",
        "readerIdentity": "リーダーのID",
        "scanFormat": "受信するスキャンの形式",
        "authenticationBehavior": "認証の動作",
        "safetyTiming": "安全性とタイミング",
        "nameHelp": "RUBISE Home Alarm に表示される名前です。",
        "topicHelp": "このリーダーがタグのスキャンをパブリッシュする、正確なトピックです。",
        "payloadFormatHelp": "リーダーが認証情報を、プレーンテキストで送るか、JSON のペイロード内で送るかを選択します。プレーンテキストでは、ペイロード全体が認証情報の値として使用されます。",
        "jsonPathHelp": "スキャンされたタグまたは UID を含む JSON のフィールドです。",
        "formatHelp": "このリーダーの認証情報の値を、RUBISE がどのように解釈するかを設定します。",
        "pendingActionHelp": "スキャンに成功すると、許可されたスマートアラームカードのアクションを一つ、30 秒間承認します。管理対象のパネルは、先にアクションを提示してから、スキャンを要求することもあります。",
        "identityOnlyHelp": "スキャンは、既知の認証情報を識別しますが、アラームの状態は変更しません。",
        "directActionHelp": "スキャンで、通常のアラームの処理を通じて、選択したアクションを要求できます。",
        "authenticationPolicyHelp": "タグだけで十分か、このリーダーで PINコードも必要かを選択します。",
        "modeReview": "このリーダーは以前ここで「{{chosen}}」に設定されましたが、現在も「{{current}}」として動作しています。どちらを使用しますか？",
        "useMode": "使用: {{mode}}",
        "trustLimit": "このモードにはリーダーの信頼度が低すぎます。スキャンは拒否されるか、人物の識別だけを行います。",
        "directActionSelectHelp": "このリーダーが「直接アクション」モードのときに要求するアクションです。",
        "cooldownHelp": "この時間の間は、このリーダーからの同じ認証情報の繰り返しのスキャンを無視します。",
        "trust": {
          "trusted": "信頼済み",
          "untrusted": "未信頼",
          "enrollmentOnly": "登録のみ"
        },
        "deleteReader": "リーダーを削除"
      },
      "diagnostics": {
        "title": "MQTT 診断",
        "description": "アラームの状態を変更せずに、ブリッジの状態、サブスクリプション、受信したペイロードのバイト数、バインドの判定、センサーの処理を確認します。",
        "bridgeHealth": "ブリッジの状態",
        "bridge": "MQTT ブリッジ",
        "bridgeEnabled": "ブリッジが有効",
        "haMqtt": "Home Assistant の MQTT",
        "subscriptions": "すべてのサブスクリプション",
        "bindingSubscriptions": "センサーのバインドのトピック",
        "tagSubscriptions": "タグリーダーのトピック",
        "commandSubscription": "コマンドのサブスクリプション",
        "lastMessage": "最後の MQTT メッセージ",
        "activeBindings": "MQTT センサーのバインド",
        "topic": "トピック",
        "expectedActive": "想定されるアクティブ/開",
        "expectedInactive": "想定される非アクティブ/閉",
        "lastResult": "最後の結果",
        "inspect": "確認",
        "listenNext": "近くのものを待ち受け",
        "testPayload": "テストペイロード",
        "openSensor": "センサーを開く",
        "noBindings": "MQTT の状態のバインドは設定されていません。",
        "liveInspector": "ライブのメッセージインスペクター",
        "listening": "待ち受け中",
        "notListening": "待ち受けていません",
        "scope": "待ち受けの範囲",
        "scopeConfigured": "設定済みのバインドのトラフィック",
        "scopeBinding": "選択したバインドと近くのトピック",
        "scopeAllRubise": "RUBISE のベーストピックのすべてのトラフィック",
        "binding": "センサーのバインド",
        "duration": "継続時間",
        "startListening": "待ち受けを開始",
        "stopListening": "待ち受けを停止",
        "clear": "診断を消去",
        "listeningUntil": "一時的なリスナーは {{time}} に停止します。",
        "noEvents": "この診断バッファーでは、MQTT メッセージが確認されていません。",
        "dryRun": "ドライラン",
        "simulateRetained": "保持されたメッセージとして評価",
        "evaluate": "評価",
        "wouldAccept": "このペイロードは受け付けられます。",
        "wouldReject": "このペイロードは拒否されます。",
        "noPublishNoAlarm": "このテストは、MQTT のパブリッシュ、センサーの更新、アラームへの影響を一切行いません。",
        "rawPayload": "生のペイロード",
        "escapedPayload": "エスケープされたペイロード",
        "hexPreview": "hex バイト",
        "payloadLength": "ペイロードの長さ",
        "normalizedPayload": "正規化されたペイロード",
        "expectedValues": "想定される値",
        "mappingResult": "マッピングの結果",
        "generatedCommands": "コピーしてそのまま使えるテストコマンド",
        "windowsCmd": "Windows コマンドプロンプト",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows のコマンドプロンプトは、シングルクォートを取り除きません。-m 'OPEN' ではなく -m OPEN を使用してください。そうしないと、アポストロフィーが MQTT のペイロードの一部になります。",
        "retained": "保持あり",
        "notRetained": "保持なし",
        "bindingMatched": "バインド {{id}} に一致しました",
        "noBindingMatched": "このトピックに一致するバインドはありません",
        "closestTopic": "設定済みの最も近いトピック: {{topic}}",
        "sensitivePayloadHidden": "機密性の高いペイロードは非表示です",
        "loadFailed": "MQTT 診断を読み込めませんでした。",
        "listenFailed": "MQTT 診断のリスナーを開始できませんでした。",
        "stopFailed": "MQTT 診断のリスナーを停止できませんでした。",
        "evaluateFailed": "この MQTT ペイロードを評価できませんでした。",
        "clearFailed": "MQTT 診断を消去できませんでした。",
        "health": {
          "healthy": "正常",
          "never_received": "最初のメッセージを待機中",
          "repeated_unmapped_payloads": "ペイロードがマッピングされていません",
          "subscription_missing": "サブスクライブされていません",
          "binding_conflict": "トピックの競合",
          "sensor_disabled": "センサーが無効",
          "binding_disabled": "バインドが無効"
        },
        "results": {
          "observed": "確認済み",
          "accepted": "受理",
          "rejected": "拒否",
          "passed": "合格",
          "failed": "失敗",
          "changed": "変更あり",
          "unchanged": "変更なし",
          "submitted": "送信済み",
          "presentation_only": "表示のみ",
          "not_reached": "到達せず",
          "not_run_dry_test": "ドライテストでは実行されません",
          "absent": "なし",
          "ignored": "無視"
        },
        "reasons": {
          "invalid_payload": "ペイロードをデコードまたは解析できませんでした。",
          "payload_not_mapped": "正規化された値が、このバインドに設定された値のどれにも一致しません。",
          "sensor_id_mismatch": "共有トピックのセンサーIDが、別のバインドに属しています。",
          "retained_message_ignored": "保持されたメッセージの安全ポリシーにより、このメッセージは拒否されました。",
          "topic_not_matched": "トピックが、設定済みのバインドと正確には一致しません。",
          "internal_error": "センサーの処理が、安全に失敗しました。",
          "duplicate_state": "センサーが、すでに報告した状態を繰り返しました。",
          "auto_clear": "センサーが、正常に戻る遅延の後に、正常に戻りました。",
          "retrigger_suppressed": "繰り返しの受付時間内に、同じイベントが繰り返されました。",
          "retained_state_only": "保持されたメッセージが、作動させずに、現在の状態を設定しました。",
          "state_field_absent": "メッセージに状態フィールドがない(バッテリーのみの更新など)ため、センサーの状態は変わりません。"
        },
        "stages": {
          "message_received": "メッセージを受信",
          "binding_match": "トピックがバインドに一致",
          "binding_enabled": "バインドが有効",
          "payload_decode": "UTF-8 デコード",
          "retained_policy": "保持されたメッセージのポリシー",
          "payload_parse": "ペイロードの解析",
          "sensor_id_match": "共有トピックのセンサーID",
          "normalization": "正規化",
          "payload_mapping": "ペイロードのマッピング",
          "activity_coalescing": "アクティビティ履歴の統合",
          "sensor_pipeline": "正規のセンサー処理",
          "state_field": "状態フィールド",
          "payload_size": "ペイロードのサイズ"
        },
        "pipelineResult": "センサーの処理",
        "submittedToPipeline": "通常のアラームのセンサー処理に送信されました",
        "notSubmittedToPipeline": "未送信",
        "overviewHelp": "センサーバインドのサブスクリプション、最近のマッピング結果、安全なペイロード診断を確認します。",
        "openDiagnostics": "診断を開く",
        "identicalRepeated": "同一の拒否されたメッセージを {{count}} 件確認しました。範囲を限定した診断レコード一つとして表示します。",
        "qos": "QoS",
        "scopeTopic": "一つのトピック",
        "durationMinutes": "{{count}} 分"
      }
    },
    "mqttManager": {
      "title": "MQTT マネージャー",
      "subtitle": "状態のパブリッシュ、セキュアなコマンド、センサーイベントの受信、センサーごとのバインド、ディスカバリーのための、任意の MQTT ブリッジを設定します。",
      "sections": {
        "overview": "概要",
        "publishing": "パブリッシュ",
        "commands": "コマンド",
        "sensors": "センサー",
        "discovery": "ディスカバリー",
        "advanced": "詳細設定",
        "tagReaders": "タグリーダー",
        "help": "ヘルプ",
        "diagnostics": "診断"
      },
      "fields": {
        "securityEvents": "セキュリティイベントをパブリッシュ",
        "integrationEvents": "インテグレーションのイベントをパブリッシュ",
        "schema": "MQTT スキーマ",
        "topicSummary": "トピックの要約",
        "commandExample": "コマンドの例",
        "sensorEventExample": "センサーイベントの例"
      },
      "warnings": {
        "mqttUnavailable": "MQTT を利用できるようにするには、Home Assistant の MQTT インテグレーションをブローカーで設定してから、ここで「MQTT ブリッジを再読み込み」を使用してください。",
        "commandTopicEnabled": "MQTT コマンドは、アラームを制御できます。信頼できるブローカーとネットワークでのみ使用してください。",
        "commandsWithoutPin": "PINコードなしのコマンドは、安全性が低くなります。ソースが完全に信頼できる場合を除き、PINコードを必須にしてください。",
        "disarmWithoutPin": "ブローカーとネットワークが厳密に信頼できる場合を除き、PINコードなしの解除は安全ではありません。",
        "genericSensorEvents": "汎用の MQTT センサーイベントは、通常のアラームのセンサー処理に入ります。",
        "unknownSensors": "不明な MQTT センサーが許可されています。ソース名とIDを慎重に確認してください。",
        "autoPromoteSensors": "自動昇格は、新しい MQTT のIDから、管理対象のセンサーを作成することがあります。",
        "retainEvents": "保持されたイベントメッセージは、サブスクライバーを混乱させることがあるため、通常は無効のままにしてください。",
        "discoveryEnabled": "MQTT ディスカバリーは高度な機能で、この Home Assistant インスタンスで、エンティティが重複する場合があります。"
      },
      "actions": {
        "openMqttManager": "MQTT マネージャーを開く",
        "openSensors": "センサーのバインドは、センサーで設定してください"
      },
      "status": {
        "bridge": "MQTT ブリッジ",
        "baseTopic": "ベーストピック",
        "stateTopic": "状態のトピック",
        "commandTopic": "コマンドのトピック",
        "genericSensorTopic": "汎用のセンサートピック",
        "sensorBindings": "センサーのバインド",
        "discovery": "ディスカバリー",
        "reloaded": "MQTT ブリッジの再読み込みを要求しました。",
        "testPublished": "MQTT のテストのパブリッシュを要求しました。",
        "discoveryPublished": "MQTT ディスカバリーのパブリッシュを要求しました。",
        "discoveryCleared": "MQTT ディスカバリーの消去を要求しました。"
      },
      "help": {
        "commands": {
          "summary": "PINコードの値が、RUBISE Home Alarm によって再びパブリッシュされることはありません。コマンドのペイロードは、既存のアラームのロジックで検証されます。",
          "title": "コマンドとコマンドの結果",
          "description": "先に結果のトピックをサブスクライブしてから、リクエストをパブリッシュします。対応するコマンドは、PING、STATUS、ARM_HOME、ARM_AWAY、ARM_NIGHT、ARM_VACATION、ARM_CUSTOM_BYPASS、DISARM です。",
          "choose": "コマンドの例",
          "code": "RUBISE ユーザーの PINコードで、先頭のゼロが保持されるよう、引用符付きの文字列にします。PING と STATUS では不要です。",
          "requestId": "クライアントが生成する対応付けの値で、コマンドの結果にコピーされます。",
          "source": "監査の文脈と、任意の「許可するソース」のフィルターで使用される、固定のクライアント名です。",
          "resultsTitle": "結果の扱い",
          "results": "accepted は、RUBISE がリクエストを適用したかどうかを報告します。rejected の結果には、安全な理由と、現在のロックアウトの状況が含まれます。",
          "enabled": "コマンドのサブスクリプションは、現在有効です。",
          "disabled": "コマンドのサブスクリプションは、現在無効です。テストする前に、コマンドで有効にしてください。",
          "denials": "一般的な拒否の理由には、invalid_payload、unknown_command、missing_code、invalid_code、lockout_active、mode_disabled、not_allowed、source_not_allowed、retained_message_ignored があります。"
        },
        "sensors": "汎用の sensor_event は、正規化された JSON を受け付けます。センサーごとの MQTT バインドは、センサータブの各管理対象のセンサーで設定します。",
        "advanced": "これらの値は、MQTT クライアントと診断用に表示されています。データの値、モードのキー、イベント名、トピック名は、技術的な表記のままです。",
        "securityEvents": "ロックアウト、SOS、コマンドの拒否など、アラーム/セキュリティのライフサイクルのイベントを、可能な場合にパブリッシュします。",
        "integrationEvents": "有効な場合、RF Bridge や ESPHome のアクティビティなど、選択したブリッジ/インテグレーションのイベントをパブリッシュします。",
        "intro": "MQTT クライアントを、Home Assistant が使用するブローカーに接続する方法、RUBISE のトピック、安全なコマンド、センサーイベント、バインド、タグのスキャンの作り方を学びます。",
        "platform": "例の形式",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS のシェル",
          "raw": "生のペイロードまたはトピック"
        },
        "bridgeAvailable": "MQTT 利用可能 · 有効なサブスクリプション {{count}} 件",
        "bridgeUnavailable": "MQTT は利用できないか、切断されています",
        "copy": "コピー",
        "copied": "コピーしました",
        "copyLabel": "{{label}} をコピー",
        "copySuccess": "MQTT の例をコピーしました。",
        "copyFailed": "ブラウザーが、この MQTT の例をコピーできませんでした。",
        "broker": {
          "title": "ブローカーと接続のセットアップ",
          "description": "MQTT ブローカーは、Home Assistant、RUBISE、MQTT クライアントが共有する、メッセージサーバーです。RUBISE は Home Assistant の MQTT インテグレーションを使用します。ブローカーに直接接続したり、ブローカーの認証情報を保存したりすることはありません。",
          "whereTitle": "ブローカーを実行する場所",
          "whereBody": "Home Assistant OS の Mosquitto Broker アドオン、ローカルネットワーク上の信頼できる別のマシン、または Home Assistant 用にすでに設定されている別のブローカーを使用します。",
          "addressTitle": "使用するアドレス",
          "addressBody": "127.0.0.1 は、mosquitto_pub を実行しているマシン自身を指します。別のコンピューターからは、ブローカーのマシンの LAN のホスト名または IP アドレスを使用してください。",
          "integrationTitle": "Home Assistant の接続",
          "integrationBody": "設定 → デバイスとサービス → MQTT で、ブローカーのホスト、ポート、認証、TLS の設定を行います。Home Assistant が接続すると、MQTT マネージャーが利用できるようになります。",
          "securityTitle": "ポートとセキュリティ",
          "securityBody": "一般に、ポート 1883 は暗号化されない MQTT、8883 は TLS 上の MQTT を意味しますが、ブローカーに設定された値を使用してください。コマンドのトピックは、信頼できるネットワーク上に置いてください。",
          "stepInstall": "MQTT ブローカーをインストールまたは特定し、ブローカーのドキュメントに従って認証情報を作成します。",
          "stepIntegration": "Home Assistant の MQTT インテグレーションをそのブローカーに接続し、利用できることを確認します。",
          "stepEnable": "RUBISE の MQTT ブリッジを有効にし、使用するつもりの受信方向の機能だけを有効にします。",
          "stepSubscribe": "テストのリクエストをパブリッシュする前に、ステータスまたは結果のトピックをサブスクライブします。",
          "authNote": "認証付きのクライアントでは、-u <USERNAME> と、そのクライアントの安全なパスワードのオプションが必要な場合があります。TLS のオプション(--cafile など)は、ブローカーが必要とする場合にのみ追加してください。RUBISE が、これらのクライアントの引数を保存することはありません。"
        },
        "topics": {
          "title": "トピックとメッセージの方向",
          "description": "トピックは、パブリッシャーとサブスクライバーが使用する、名前付きのチャンネルです。これらの値は、現在の RUBISE の設定に従います。",
          "purpose": "用途",
          "topic": "現在のトピック",
          "direction": "方向",
          "behavior": "動作",
          "availability": "可用性",
          "availabilityDescription": "保持された、ブリッジのオンライン/オフラインの状態です。",
          "state": "簡易な状態",
          "stateDescription": "保持された、機械可読なアラームの状態です。",
          "status": "詳細なステータス",
          "statusDescription": "ダッシュボードとパネル向けの、保持された JSON のステータスです。",
          "events": "イベントストリーム",
          "eventsDescription": "保持されない、アラーム、セキュリティ、インテグレーション、および任意のセンサーイベントです。",
          "commands": "コマンド",
          "commandsDescription": "RUBISE が受信して検証する、保持されないリクエストです。",
          "commandResults": "コマンドの結果",
          "commandResultsDescription": "request_id で対応付けられた、保持されない受理または拒否の結果です。",
          "sensorEvents": "汎用のセンサーイベント",
          "sensorEventsDescription": "RUBISE が受信する、保持されない正規化されたセンサーの JSON です。",
          "retainWarning": "最新のスナップショットが役立つ場合は、可用性、状態、ステータスを保持します。コマンド、汎用のセンサーイベント、タグのスキャンは、決して保持しないでください。"
        },
        "direction": {
          "inbound": "クライアント → RUBISE",
          "outbound": "RUBISE → ブローカー"
        },
        "genericSensors": {
          "title": "汎用のセンサーイベント",
          "description": "パブリッシャーが、ID、種類、イベント、状態を含む、完全な正規化されたセンサーのオブジェクトを送信できる場合は、sensor_event を使用します。",
          "enabled": "汎用のセンサーイベントの受信は、現在有効です。",
          "disabled": "汎用のセンサーイベントの受信は、現在無効です。テストする前に、センサーで有効にしてください。",
          "distinction": "汎用のセンサーイベントは、すでに正規化された RUBISE のイベントを表します。一方、センサーごとのバインドは、デバイスの既存の簡易な状態のペイロードを、その正規化された形式に変換します。"
        },
        "bindings": {
          "title": "センサーごとの MQTT バインド",
          "description": "MQTT の状態バインドは、センサータブの管理対象のセンサーで設定します。既存のデバイスのトピックをサブスクライブし、そのテキストまたは JSON の状態を、RUBISE のセンサーイベントに変換します。",
          "openSensors": "センサーを開く",
          "stepNew": "新しい MQTT センサーの場合は、センサー → MQTT センサー → MQTT センサーを追加 を開きます。",
          "stepExisting": "既存の管理対象のセンサーの場合は、編集して、MQTT の状態トピックのバインドを追加します。",
          "stepConfigure": "正確なトピック、ペイロードの形式、QoS、受け付ける値、JSON パス、保持されたメッセージのポリシーを設定します。",
          "stepReload": "サブスクリプションを変更してもまだ有効にならない場合は、センサーを保存して、MQTT ブリッジを再読み込みします。",
          "choose": "設定済みのバインド",
          "topic": "正確なトピック",
          "format": "形式と QoS",
          "acceptedActive": "開 / アクティブの値",
          "acceptedInactive": "閉 / 非アクティブの値",
          "paths": "JSON パス: 状態={{state}}、センサーID={{id}}、必須のID={{match}}。これらは単純なドットパスで、完全な JSONPath ではありません。",
          "mapping": "テキストのペイロードのリストは、完全一致で、大文字と小文字を区別します。接点センサーは、開/閉の値を接点の状態にマッピングします。モーションなどのセンサーは、管理対象のセンサーの種類に基づいて、設定されたアクティブ/非アクティブの値をマッピングします。",
          "observability": "拒否されたバインドのペイロードが、アラームを作動させることはありません。安全な理由がログに記録され、イベントのパブリッシュが利用できる場合は、MQTT_SENSOR_EVENT_REJECTED がイベントストリームに出力されます。PINコードや認証情報のシークレットは含まれません。",
          "noBindings": "MQTT の状態バインドは設定されていません。「センサーを開く」で作成してから、ここに戻ると、それに合わせた例が表示されます。",
          "bridgeDisabled": "MQTT ブリッジが無効です。",
          "globalDisabled": "全体の MQTT センサーのバインドが無効です。",
          "sensorDisabled": "管理対象のセンサーが無効です。",
          "bindingDisabled": "このバインドは無効です。",
          "topicMissing": "このバインドには、トピックがありません。",
          "wildcardTopic": "センサーのバインドでは、ワイルドカードのトピックは使用できません。",
          "reservedTopic": "このトピックは、RUBISE の予約済みのトピックと競合しています。",
          "ready": "このバインドは、サブスクライブの対象になります。",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT タグリーダー",
          "description": "タグリーダーは、一つの正確なトピックをサブスクライブし、統合されたID システムに認証情報を提示します。アラームのコマンドのトピックとは別のものです。",
          "choose": "設定済みのリーダー",
          "topic": "正確なスキャンのトピック",
          "payload": "ペイロードの形式と JSON パス",
          "mode": "リーダーのモード",
          "policy": "認証と正規化",
          "noReaders": "MQTT タグリーダーは設定されていません。タグリーダーで追加すると、それに合わせた例が生成されます。",
          "safety": "不明な認証情報は、既定では何も行いません。保持されたスキャンは拒否され、繰り返されたイベントIDと再受付間隔が重複を防ぎ、アラームのアクションは、引き続き通常の承認の処理を使用します。"
        },
        "examples": {
          "subscribeStatus": "詳細なステータスをサブスクライブ",
          "subscribeResults": "コマンドの結果をサブスクライブ",
          "publishCommand": "選択したコマンドをパブリッシュ",
          "publishSensorEvent": "汎用のセンサーイベントをパブリッシュ",
          "publishBindingActive": "開またはアクティブのバインド状態をパブリッシュ",
          "publishBindingInactive": "閉または非アクティブのバインド状態をパブリッシュ",
          "publishTagScan": "タグリーダーのスキャンをパブリッシュ"
        },
        "rejections": {
          "reason": "理由",
          "meaning": "意味",
          "action": "確認すること",
          "effect": "アラームへの影響",
          "invalidPayload": "JSON またはペイロードの解析に失敗しました。",
          "notMapped": "確認された状態が、設定されたペイロードのリストのどれにも一致しませんでした。",
          "idMismatch": "共有トピックの JSON メッセージが、別のセンサーIDに属しています。",
          "retained": "ブローカーがメッセージを保持済みとマークし、安全ポリシーが拒否しました。",
          "internal": "正規化されたセンサーの処理が利用できないか、処理に失敗しました。",
          "noSubscription": "サブスクリプションなし",
          "noSubscriptionMeaning": "ブリッジ、全体のバインド、センサー、バインド、またはトピックが無効なため、RUBISE がメッセージを受信しませんでした。",
          "checkJson": "JSON と、設定したドットパスを検証します。",
          "checkLists": "受け付ける値と、スペルと大文字小文字を完全に一致させます。",
          "checkId": "json_sensor_id_path と match_sensor_id を確認します。",
          "publishWithoutRetain": "retain フラグなしでパブリッシュします。",
          "checkLogs": "Home Assistant の安全なログと、ブリッジの可用性を確認します。",
          "reload": "すべてのゲートを有効にし、予約されていない正確なトピックを使用して、ブリッジを再読み込みします。",
          "noTrigger": "拒否されました。アラームは作動しません。",
          "intentionalIgnore": "このバインドでは無視されました。",
          "notReceived": "センサーの処理には、イベントが届きません。"
        },
        "troubleshooting": {
          "title": "トラブルシューティングと安全性",
          "unavailable": "「MQTT が利用できません」は、Home Assistant がブローカーに接続されていないか、MQTT インテグレーションが読み込まれていないことを意味します。",
          "noResult": "コマンドで結果が出ない場合は、先にサブスクライブし、現在の正確なトピックを確認し、コマンドの結果を有効にして、ソースが許可されていることを確認してください。",
          "invalidPayload": "本番では、本物の JSON を使用してください。PowerShell を使う場合は、引用符が取り除かれるのを避けるため、ConvertTo-Json の使用をお勧めします。",
          "retained": "クライアントを再接続する前に、ブローカーから、保持されたコマンド、センサー、スキャンのメッセージを削除してください。",
          "reload": "サブスクリプションが更新されない場合は、トピック、バインド、リーダー、ディスカバリーの設定を変更した後に、MQTT ブリッジを再読み込みしてください。",
          "privacy": "RUBISE は、パブリッシュされる結果や通常の診断に、PINコードの値、生の認証情報、ブローカーのパスワードを含めません。"
        }
      },
      "errors": {
        "actionFailed": "MQTT の操作に失敗しました。"
      },
      "modern": {
        "attention": "要確認",
        "bridgeHealth": "ブリッジの状態",
        "editReader": "リーダーを編集",
        "section": "MQTT マネージャーのセクション",
        "subscriptions": "サブスクリプション",
        "inbound": "受信方向の機能",
        "security": "セキュリティの状況",
        "outbound": "送信方向のパブリッシュ",
        "summary": "MQTT の運用の概要",
        "collapseReader": "リーダーの設定を折りたたむ",
        "outboundHelp": "RUBISE がパブリッシュする、状態とイベントのチャンネルです。",
        "noAttention": "確認が必要な MQTT の設定の警告はありません。",
        "attentionHelp": "確認する価値のある、設定や実行時の状態です。",
        "securityHelp": "影響の大きい保護と、任意のディスカバリーの動作です。",
        "schemaHelp": "現在の RUBISE の MQTT スキーマと、設定済みのトピックのレジストリです。",
        "bridgeHealthHelp": "Home Assistant の MQTT の可用性と、現在の RUBISE の接続の概要です。",
        "advancedDescription": "有効なスキーマ、トピックのレジストリ、安全なペイロードの例を確認します。",
        "tagReadersDescription": "認証情報の値を公開せずに、信頼できる MQTT の認証情報リーダーを管理します。",
        "sensorsDescription": "正規化されたセンサーイベントを受信し、センサーごとの MQTT 状態バインドを管理します。",
        "inboundHelp": "RUBISE が受け付ける、コマンド、センサーイベント、バインド、認証情報リーダーです。",
        "discoveryDescription": "任意の Home Assistant の MQTT ディスカバリーのエンティティをパブリッシュし、対象となる管理対象のセンサーのソースを選択します。",
        "publishingDescription": "パブリッシュする RUBISE の状態とイベントのストリームと、保持された状態の扱いを選択します。",
        "overviewDescription": "ブリッジの状態、送信方向のパブリッシュ、受信方向の制御、安全設定を、ひと目で確認します。",
        "commandsDescription": "既存の承認の処理を使用して、信頼できる MQTT のコマンドトピックからアラームを制御します。"
      },
      "sensorsTab": {
        "add": "MQTT センサーを追加",
        "turnOn": "オンにする",
        "listTitle": "MQTT センサー",
        "online": "オンライン",
        "offline": "オフライン",
        "silent": "無通信",
        "tamper": "改ざん",
        "healthSensors": "MQTT センサー",
        "listen": "待ち受け",
        "lowBatteryCount": "バッテリー残量低下",
        "healthTitle": "センサーの状態",
        "state": "状態: {{value}}",
        "edit": "センサーで編集",
        "battery": "バッテリー {{value}}%",
        "batteryLow": "バッテリー残量低下 {{value}}%",
        "open": "MQTT センサーを開く",
        "lastMessage": "最後のメッセージ: {{value}}",
        "importZigbee2mqtt": "Zigbee2MQTT からインポート",
        "genericTitle": "詳細設定: 共有のセンサーイベントのトピック",
        "empty": "MQTT センサーはまだありません。「MQTT センサーを追加」を使用してください。",
        "healthHelp": "MQTT センサーのオンライン状態、バッテリー、無通信です。",
        "inputOff": "MQTT センサーの入力がオフのため、MQTT センサーは無視されます。",
        "summary": "センサー: {{sensors}} · オンライン: {{online}} · オフライン: {{offline}} · 要確認: {{attention}}",
        "description": "MQTT 経由で報告するセンサーと、その状態です。センサーは、ここまたはセンサーで追加できます。"
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "外出警戒",
          "arm_home": "在宅警戒",
          "arm_night": "夜間警戒",
          "arm_vacation": "休暇警戒",
          "arm_custom_bypass": "カスタムバイパス警戒",
          "disarm": "解除"
        },
        "compatible": "互換",
        "title": "コマンドの形式",
        "strict": "厳格(RUBISE)",
        "shellExample": "コマンドラインのテスト",
        "haExample": "Home Assistant の MQTT アラームパネル",
        "stateNames": "状態トピックの状態名",
        "help": "コマンドのトピックが受け付ける内容を選択します。",
        "payloadNames": "コマンド名(標準の名前を使う場合は空欄)",
        "disarmNeedsCode": "互換モードでは、解除には常にコードが必要です。",
        "stateNamesHelp": "空欄にすると、Home Assistant の状態名(armed_away、disarmed など)をパブリッシュします。キーパッドが別の名前を想定している場合にのみ、名前を設定してください。",
        "strictHelp": "警戒と解除のたびに、リクエストIDと有効期限を含める必要があります。繰り返されたメッセージや、遅れたメッセージは拒否されます。独自のオートメーションと、RUBISE のデバイスに使用します。",
        "compatibleHelp": "標準的な MQTT アラームキーパッドが送信する内容を受け付けます。プレーンな ARM_AWAY や DISARM、または command と code を含む JSON です。Home Assistant の MQTT アラームパネル、Alarmo 型のキーパッド、壁掛けタブレットに使用します。",
        "compatibleRisk": "このトピックにパブリッシュできる人は誰でも、コマンドを試せます。このモードでは、解除には常にコードが必要で、間違ったコードは PINコードのロックアウトにカウントされます。ブローカーを、ユーザー名とパスワードで保護してください。"
      },
      "getStarted": {
        "fix": {
          "zones": "ゾーンを開く",
          "haMqtt": "MQTT をセットアップ",
          "broker": "MQTT の設定を開く"
        },
        "status": {
          "broker": "ブローカーが切断されています",
          "haMqtt": "Home Assistant の MQTT インテグレーションがセットアップされていません"
        },
        "steps": {
          "input": "MQTT センサーの入力がオン",
          "haMqtt": "Home Assistant の MQTT インテグレーション",
          "sensors": "追加した MQTT センサー: {{count}} 件",
          "broker": "MQTT ブローカーに接続済み",
          "zones": "ゾーンに割り当てたセンサー: {{total}} 件中 {{count}} 件"
        },
        "title": "MQTT センサーを始める",
        "help": {
          "input": "MQTT ブリッジと、センサーごとのバインドをオンにします。",
          "sensors": "ガイド付きセットアップは、各センサーを作動させる間、待ち受けます。",
          "haMqtt": "設定 → デバイスとサービスで、MQTT インテグレーションを追加します。",
          "broker": "ブローカーが実行されていること、MQTT インテグレーションがログインできることを確認してください。",
          "zones": "ゾーンのないセンサーは、すべての警戒モードで有効になります。"
        },
        "description": "MQTT がない状態から、家を守るセンサーまで、数ステップです。"
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge 内蔵",
      "externalRfBridge": "RF Bridge 外部",
      "mqtt": "MQTT",
      "haEntity": "HAエンティティ",
      "custom": "カスタム",
      "unknown": "不明",
      "unmanaged": "未管理",
      "camera": "カメラ"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "解除",
        "arming": "警戒開始中",
        "arming_home": "在宅警戒開始中",
        "arming_away": "外出警戒開始中",
        "armed_home": "在宅警戒",
        "armed_away": "外出警戒",
        "armed_night": "夜間警戒",
        "armed_vacation": "休暇警戒",
        "armed_custom_bypass": "カスタムバイパス警戒",
        "pending": "入場遅延",
        "triggered": "作動",
        "unavailable": "利用不可",
        "unknown": "不明",
        "lockedOut": "ロックアウト中"
      },
      "actions": {
        "armHome": "在宅警戒",
        "armAway": "外出警戒",
        "armNight": "夜間警戒",
        "armVacation": "休暇警戒",
        "armCustomBypass": "カスタム警戒",
        "disarm": "解除",
        "clear": "消去",
        "enter": "決定",
        "backspace": "1文字削除",
        "history": "履歴",
        "guidedTest": "アラームのガイド付きテストを実行"
      },
      "timers": {
        "exit_delay": "退場遅延",
        "entry_delay": "入場遅延",
        "trigger_timeout": "作動時間",
        "lockout": "PINコードのロックアウト"
      },
      "messages": {
        "ready": "準備完了",
        "readyToArm": "警戒可能",
        "sensorsActive": "{{count}}件のセンサーが反応中",
        "noModesEnabled": "有効な警戒モードがありません。RUBISE Home Alarm でモードを設定してください。",
        "enterPin": "PINコードを入力",
        "pinRequired": "PINコードが必要です",
        "wrongPin": "PINコードが正しくありません",
        "pinLocked": "PINコードがロックされています",
        "commandAccepted": "コマンドを受け付けました",
        "commandUnavailable": "コマンドを利用できません",
        "commandNotAllowed": "このコマンドは許可されていません",
        "missingCode": "PINコードが必要です",
        "invalidPayload": "コマンドのペイロードが無効です",
        "triggeredBy": "{{sensor}}で作動",
        "recentActivity": "最近のアクティビティ",
        "activeSensors": "アクティブなセンサー",
        "lastAction": "最後の操作",
        "sourceHealth": "ソースの状態",
        "configError": "このカードには alarm_control_panel エンティティを設定してください。",
        "eventsUnavailable": "ライブ更新を利用できません。ポーリングへの切り替えが必要な場合があります。",
        "safetyGestureEnabled": "安全ジェスチャーが有効です",
        "sensorsActive_one": "{{count}}件のセンサーが反応中"
      },
      "editor": {
        "layout": "レイアウト",
        "autoProfile": "自動プロファイル",
        "updateMode": "更新モード",
        "pinEntryMode": "PINコード入力モード",
        "showRecentSensors": "最近のセンサーを表示",
        "showActiveSensors": "アクティブなセンサーを表示",
        "showZones": "ゾーンを表示",
        "showSourceHealth": "ソースの状態を表示",
        "sosEnabled": "安全ジェスチャー",
        "sosGesture": "ジェスチャー",
        "sosHoldSeconds": "長押しの秒数",
        "activityTimeFormat": {
          "label": "アクティビティの時刻",
          "elapsed": "経過時間",
          "clock": "時刻",
          "both": "両方"
        },
        "moreViewMode": {
          "label": "詳細の表示方法",
          "takeover": "カード画面",
          "dialog": "ポップアップ"
        },
        "iconUrl": {
          "label": "カスタムアイコンのURL",
          "description": "任意の画像URLです。利用できない場合は RUBISE のエンブレムが使われます。"
        },
        "hiddenAction": {
          "title": "非表示アクション",
          "enabled": "非表示アクションを有効にする",
          "description": "SOS ボタンを表示せずに緊急/SOS操作を行うための、任意の非表示ジェスチャーです。",
          "gesture": "ジェスチャー",
          "gestures": {
            "disabled": "無効",
            "cornerTopLeft": "左上隅を長押し",
            "cornerTopRight": "右上隅を長押し",
            "cornerBottomLeft": "左下隅を長押し",
            "cornerBottomRight": "右下隅を長押し",
            "holdDisarm": "「解除」を長押し",
            "holdPinButton": "キーパッドのボタンを長押し"
          },
          "holdSeconds": "長押しの時間",
          "pinButton": "キーパッドのボタン",
          "confirm": "確認を必須にする",
          "disarmWarning": "「解除」でPINコードの確認が開く場合は、バックアップとしてキーパッドボタンのジェスチャーを設定してください。"
        },
        "language": {
          "label": "言語",
          "auto": "自動",
          "description": "「自動」は、利用可能な場合は RUBISE パネルの言語に従い、次に Home Assistant の言語に従います。どちらもない場合は英語が使われます。"
        }
      },
      "pin": {
        "code": "コード",
        "enterCode": "コードを入力",
        "enterCodeForAction": "{{action}}するコードを入力"
      },
      "status": {
        "ready": "準備完了",
        "readyToArm": "警戒可能",
        "protected": "保護中",
        "stateUnavailable": "状態を取得できません",
        "alarmTriggered": "アラーム作動",
        "triggeredBy": "{{sensor}}で作動",
        "entryDelay": "入場遅延 · {{time}}",
        "exitDelay": "退場遅延 · {{time}}",
        "lockedOutRemaining": "ロックアウト中 · {{time}}",
        "activeSensors": "アクティブなセンサー {{count}}件",
        "lastSensor": "最後のセンサー: {{sensor}}",
        "lastActivity": "最後のアクティビティ: {{sensor}}",
        "activeSensors_one": "アクティブなセンサー {{count}}件"
      },
      "sections": {
        "activeSensors": "アクティブなセンサー",
        "recentActivity": "最近のアクティビティ"
      },
      "sensors": {
        "more": "他 {{count}}件",
        "noneActive": "アクティブなセンサーはありません",
        "noRecentActivity": "最近のアクティビティはありません"
      },
      "more": {
        "showAll": "すべて表示",
        "back": "戻る",
        "close": "閉じる",
        "recentActivityTitle": "最近のアクティビティ",
        "activeSensorsTitle": "アクティブなセンサー",
        "count": "{{count}}件",
        "count_one": "{{count}}件"
      },
      "hiddenAction": {
        "ready": "アクション準備完了",
        "confirm": "確認",
        "cancel": "キャンセル",
        "sent": "アクションを送信しました",
        "failed": "アクションに失敗しました",
        "prompt": "このアクションを確認するか、キャンセルしてください。"
      },
      "sensorStates": {
        "open": "開",
        "closed": "閉",
        "detected": "検知",
        "clear": "正常",
        "active": "アクティブ",
        "inactive": "非アクティブ",
        "wet": "濡れ",
        "dry": "乾燥",
        "on": "オン",
        "off": "オフ",
        "cleared": "正常に復帰",
        "alarm": "アラーム",
        "triggered": "作動",
        "motion": "モーション",
        "no_motion": "モーションなし",
        "normal": "正常",
        "idle": "待機中",
        "activity": "アクティビティ"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "カスタムセンサー"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "受け付けました",
        "armingHome": "在宅警戒開始中",
        "armingAway": "外出警戒開始中",
        "armingNight": "夜間警戒開始中",
        "armingVacation": "休暇警戒開始中",
        "armingCustom": "カスタム警戒開始中",
        "disarmed": "解除しました",
        "sending": "送信中...",
        "confirming": "確認中...",
        "triggering": "作動中...",
        "codeRequired": "コードが必要です",
        "invalidCode": "コードが正しくありません",
        "lockedOut": "ロックアウト中 - {{time}}",
        "commandNotAllowed": "このコマンドは許可されていません",
        "cannotArmOpenSensors": "警戒できません - 開いているセンサーがあります",
        "alarmUnavailable": "アラームを利用できません",
        "commandRejected": "コマンドが拒否されました",
        "sosAcknowledged": "SOSを確認しました",
        "sosCleared": "SOSを解決しました"
      },
      "settings": {
        "title": "概要カード",
        "description": "概要タブに表示されるコンパクトなアラームカードを設定します。",
        "theme": {
          "label": "カードのテーマ",
          "description": "概要のアラームカードで使う配色スタイルを選びます。",
          "options": {
            "merlot": "メルロー",
            "rubise": "RUBISE",
            "blue": "ブルー",
            "noir": "ノワール",
            "red": "レッド",
            "gold": "ゴールド",
            "green": "グリーン",
            "pink": "ピンク",
            "auto": "自動"
          }
        },
        "matchThemeElements": {
          "label": "カードの操作部をテーマに合わせる",
          "description": "選択したテーマの色を、操作ボタン、キーパッドのアクセント、アクティビティパネル、枠線、発光に適用します。重大なアラーム状態では、引き続き警告色が使われます。"
        },
        "themeGlow": {
          "label": "テーマの発光",
          "description": "カードにやわらかな発光と、テーマカラーの淡い色づけを加えます。シンプルなカードにするにはオフにしてください。",
          "options": {
            "off": "オフ",
            "soft": "ソフト",
            "full": "フル"
          }
        },
        "showHeaderIcon": {
          "label": "ヘッダーアイコンを表示",
          "description": "カードのタイトルの横に、RUBISE のエンブレムまたは独自の画像を表示します。"
        },
        "activeSensorLimit": {
          "label": "表示するアクティブセンサー数",
          "description": "0にすると「アクティブなセンサー」を非表示にします。モニターや壁掛けパネルのレイアウトでは、大きい値にしてください。"
        },
        "recentActivityLimit": {
          "label": "表示する最近のアクティビティ数",
          "description": "0にすると「最近のアクティビティ」を非表示にします。"
        },
        "keypadMode": {
          "label": "キーパッドの動作",
          "description": "「常に表示」は壁掛けパネルに便利です。",
          "options": {
            "auto": "必要なときに表示",
            "always": "キーパッドを常に表示",
            "hidden": "キーパッドを非表示"
          }
        },
        "pinPromptArm": {
          "label": "警戒時のPINコード入力",
          "description": "警戒の前に、カードがPINコードを求めるタイミングを指定します。バックエンドのPINコード確認は引き続き適用されます。"
        },
        "pinPromptDisarm": {
          "label": "解除時のPINコード入力",
          "description": "解除の前に、カードがPINコードを求めるタイミングを指定します。バックエンドのPINコード確認は引き続き適用されます。"
        },
        "pinPrompt": {
          "options": {
            "system": "アラームの設定に従う",
            "always": "常に先に確認する",
            "onReject": "必要な場合のみ確認する"
          }
        },
        "fastFeedback": {
          "label": "高速な視覚フィードバック",
          "description": "Home Assistant がアラームの状態を確認するまでの間、カードを即座に更新します。"
        },
        "showSensorSource": {
          "label": "センサーのソースを表示"
        },
        "showSensorDuration": {
          "label": "センサーの継続時間を表示"
        },
        "layout": {
          "label": "カードのレイアウト",
          "description": "概要のアラームカードに表示する情報の量を選びます。",
          "options": {
            "auto": "自動",
            "compact": "コンパクト",
            "standard": "標準",
            "monitor": "モニター",
            "wallPanel": "壁掛けパネル"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PINコード確認画面",
          "description": "保護されたアラームコマンドを送信する前に、PINコードの確認に集中できる画面を表示します。"
        },
        "pinTakeoverTimeout": {
          "label": "PINコード確認のタイムアウト",
          "description": "確認画面が開いたままになり、自動的にキャンセルされるまでの時間です。"
        },
        "keypadButtonSize": {
          "label": "キーパッドのボタンサイズ",
          "description": "概要のアラームカードで使うキーパッドのボタンサイズを選びます。"
        },
        "keypadDensity": {
          "label": "キーパッドの間隔",
          "description": "キーパッドの配置の詰まり具合を選びます。"
        },
        "unavailableGrace": {
          "label": "利用不可の猶予時間",
          "description": "Home Assistant の再接続中に、最後に確認できたカードの状態をこの秒数だけ表示し続けます。0にすると、すぐに「利用不可」を表示します。"
        },
        "sos": {
          "title": "SOS / 強迫の表示",
          "description": "スマートアラームカードでの、進行中の緊急インシデントの表示方法を設定します。サイレント強迫は、明示的に有効にしない限り表示されません。",
          "showSosIncidents": {
            "label": "SOSインシデントを表示",
            "description": "目に見えるSOSや大音量のパニックインシデントをカードに表示します。"
          },
          "showDuressIncidents": {
            "label": "強迫インシデントを表示",
            "description": "サイレント強迫のインシデントをこのカードに表示します。共有または公開のダッシュボードではオフのままにしてください。"
          },
          "showButton": {
            "label": "SOSボタンを表示",
            "description": "長押しで確定するSOSボタンを追加します。誤ってパニック操作をしないよう、既定では無効です。"
          },
          "holdSeconds": {
            "label": "SOSボタンの長押し時間",
            "description": "確認が表示されるまでに、SOSボタンを長押しする必要がある時間です。"
          },
          "showAcknowledge": {
            "label": "確認操作を表示",
            "description": "バックエンドのポリシーで許可されている場合、カードから進行中のインシデントを確認できるようにします。"
          },
          "showClear": {
            "label": "解決操作を表示",
            "description": "バックエンドのポリシーで許可されている場合、カードから進行中のインシデントを解決できるようにします。"
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PINコード確認画面",
        "pinTakeoverTimeout": "PINコード確認のタイムアウト",
        "keypadButtonSize": "キーパッドのボタンサイズ",
        "keypadDensity": "キーパッドの間隔",
        "advancedKeypad": "キーパッドのオプション",
        "keypadMode": "キーパッドの動作",
        "activeSensorLimit": "表示するアクティブセンサー数",
        "recentActivityLimit": "表示する最近のアクティビティ数"
      },
      "keypad": {
        "size": {
          "auto": "自動",
          "small": "小",
          "medium": "中",
          "large": "大",
          "xl": "特大",
          "custom": "カスタム"
        },
        "density": {
          "compact": "コンパクト",
          "balanced": "標準",
          "comfortable": "ゆったり"
        }
      },
      "takeover": {
        "title": "コマンドの確認",
        "prompt": "{{action}}を確認するには、有効なPINコードを入力してください。",
        "cancel": "キャンセル",
        "ok": "OK",
        "timeout": "{{seconds}}秒後にキャンセル",
        "accepted": "コマンドを受け付けました",
        "cancelled": "PINコードの入力をキャンセルしました",
        "expired": "PINコードの入力がタイムアウトしました",
        "invalidPin": "PINコードが正しくありません",
        "lockedOut": "ロックアウト中",
        "commandRejected": "コマンドが拒否されました"
      },
      "layouts": {
        "monitorLabel": "センサーモニター",
        "recentCount": "最近 {{count}}件"
      },
      "pin": {
        "sosControlGeneric": "操作が可能です - 管理用PINコードを入力してください",
        "sosControlAcknowledge": "SOS発生中 - 確認するにはSOS管理用PINコードを入力してください",
        "sosControlClear": "SOS発生中 - 解決するにはSOS管理用PINコードを入力してください",
        "sosControlAcknowledgeThenClear": "SOS発生中 - 確認するにはSOS管理用PINコードを入力してください。解決するには、もう一度入力してください。"
      },
      "unavailable": {
        "stateUnavailable": "状態を取得できません",
        "reconnecting": "再接続中...",
        "lastKnown": "最後の既知の状態",
        "reconnectingLastKnown": "再接続中...最後に確認できた状態を表示しています。",
        "commandNotSent": "コマンドを送信できませんでした。Home Assistant が再接続中です。"
      },
      "sos": {
        "title": "SOSインシデント発生中",
        "duressTitle": "緊急インシデント発生中",
        "active": "アクティブ",
        "acknowledged": "確認済み",
        "activeFor": "{{time}}継続中",
        "source": "発生源: {{source}}",
        "acknowledge": "確認",
        "acknowledgeWithPin": "PINコードで確認",
        "clear": "解決",
        "clearWithPin": "PINコードで解決",
        "acknowledgeCommand": "SOSインシデントを確認",
        "clearCommand": "SOSインシデントを解決",
        "noActiveIncident": "アクティブなSOSインシデントはありません",
        "button": "SOS",
        "buttonAria": "長押しでSOS緊急通報を開始",
        "buttonHold": "{{seconds}}秒長押し",
        "behaviors": {
          "silent_duress": "サイレント強迫",
          "silent_disarm": "サイレント強迫",
          "loud_panic": "大音量パニック",
          "incident_only": "インシデントのみ",
          "trigger_alarm": "アラームを作動",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "開いたまま",
        "consequenceBypass": "警戒開始時にまだ開いている場合は、閉じるまでバイパスされます。",
        "consequenceViolation": "警戒開始時にまだ開いている場合は、アラームが作動します。",
        "armAnyway": "このまま警戒",
        "cancel": "キャンセル",
        "cancelled": "警戒をキャンセルしました。",
        "armingWithOpen": "警戒開始中。開いたまま: {{sensors}}",
        "bypassed": "閉じるまでバイパス: {{sensors}}",
        "verificationFailed": "ドアと窓の状態を確認できませんでした。",
        "unavailableSensor": "{{name}}(利用不可)"
      }
    },
    "alarmCard": {
      "title": "アラームカード",
      "description": "RUBISE のカードのリソースを登録し、ダッシュボードのテンプレートをコピーし、最小限の設定のカード向けのフォールバック既定値を管理します。",
      "sections": {
        "appearance": {
          "title": "フォールバックのカードの外観",
          "description": "ダッシュボードでの RUBISE カスタムアラームカードの見た目を設定します。"
        },
        "content": {
          "title": "フォールバックのダッシュボードの内容",
          "description": "カードに表示するセンサー情報の量を選びます。"
        },
        "keypad": {
          "title": "フォールバックのキーパッドとPINコード",
          "description": "カードがPINコードの入力を求める方法と表示方法を設定します。"
        },
        "setup": {
          "title": "スマートカードのセットアップ",
          "description": "カスタムカードのリソースを登録し、手動セットアップの手順を確認します。"
        },
        "manual": {
          "title": "手動セットアップ",
          "description": "カードを自分でセットアップする場合は、リソースURLまたはカードのYAMLをコピーしてください。"
        }
      },
      "setupGuidance": {
        "title": "セットアップガイド",
        "description": "リソースを登録し、Home Assistant を再起動または再読み込みしてから、ダッシュボードのカードエディターで各 RUBISE カードを追加・設定してください。",
        "perCard": "ダッシュボードのカードごとに、レイアウト、サイズ、テーマ、キーパッドの動作、センサー表示を個別に設定できます。",
        "globalFallback": "グローバル設定はフォールバックの既定値にすぎません。カードごとの設定が優先されます。"
      },
      "templates": {
        "title": "カードのテンプレート",
        "description": "ダッシュボードの種類ごとに、YAML設定の雛形をコピーします。",
        "standard": "標準のダッシュボードカード",
        "mobile": "モバイル向けコンパクトカード",
        "wall": "タブレット / 壁掛けパネル用カード",
        "monitor": "センサーモニターカード",
        "compatibility": "互換性カード",
        "copy": "YAMLをコピー",
        "copied": "コピーしました"
      },
      "everyday": {
        "description": "すべての RUBISE カードの既定値です。カードごとにダッシュボードエディターで上書きできます。"
      },
      "globalFallback": {
        "title": "グローバルのフォールバック既定値",
        "description": "個々の RUBISE カードに独自の設定がない場合にのみ使われます。デバイスごとのレイアウトにするには、ダッシュボードエディターで各カードを設定してください。",
        "advanced": "詳細なフォールバック既定値"
      },
      "smartSetup": {
        "title": "スマート RUBISE Home Alarm カード",
        "description": "RUBISE のカスタムカードのリソースを登録し、ダッシュボードにカードを追加する前に Home Assistant を再起動または再読み込みしてください。",
        "resource": {
          "title": "カードのリソース",
          "register": "スマートカードのリソースを登録",
          "check": "リソースを確認",
          "installed": "インストール済み",
          "missing": "未登録",
          "reloadRequired": "登録済み",
          "manualRequired": "手動設定が必要",
          "unknown": "不明",
          "registered": "登録済み",
          "refreshNotice": "リソースを登録しました。ダッシュボードエディターに RUBISE カードを追加する前に、Home Assistant を再起動または再読み込みしてください。",
          "reloadNotice": "ダッシュボードエディターに RUBISE カードを追加する前に、Home Assistant を再起動または再読み込みしてください。",
          "refreshHelp": "カード選択にカードが表示されない場合は、Home Assistant を再起動または再読み込みしてから、ダッシュボードエディターを開き直してください。",
          "refreshButton": "Home Assistant を再読み込み",
          "refreshConfirm": "今すぐ Home Assistant を再読み込みしますか?保存していないダッシュボードの編集内容は失われる場合があります。"
        },
        "suggestions": {
          "title": "セットアップの提案",
          "expert": {
            "title": "上級者向け",
            "description": "カードのリソースを登録し、任意のダッシュボードにカードを手動で追加します。"
          },
          "recommended": {
            "title": "おすすめ",
            "description": "RUBISE のスマートカードをメインのアラームカードとして使います。リソースの登録後、概要に手動で追加してください。表示するカードをひとつだけにしたい場合は、Home Assistant 標準のアラームカードを自分で削除または非表示にできます。"
          },
          "compatibility": {
            "title": "互換性重視",
            "description": "両方のカードを使います。Home Assistant 標準のアラームカードを表示したまま、その横に RUBISE のスマートカードを追加します。"
          }
        },
        "manual": {
          "title": "カードの手動設定",
          "subtitle": "上級者・手動設定向けのリソースURLとYAMLの例です。",
          "resourceUrl": "リソースURL",
          "resourceType": "リソースの種類",
          "module": "JavaScriptモジュール",
          "cardYaml": "カードのYAML",
          "copyResource": "リソースURLをコピー",
          "copyYaml": "カードのYAMLをコピー",
          "copied": "コピーしました"
        }
      },
      "header": {
        "title": "アラームカード",
        "description": "RUBISE のカードのリソースを登録し、Home Assistant を再起動または再読み込みしてから、ダッシュボードのカードエディターで各 RUBISE カードを追加・設定してください。",
        "guidance": "ダッシュボードのカードごとに、レイアウト、サイズ、テーマ、キーパッドの動作、センサー表示を個別に設定できます。カードごとの設定が優先されます。"
      }
    },
    "severity": {
      "info": "情報",
      "warning": "警告",
      "critical": "重大",
      "emergency": "緊急"
    },
    "sos": {
      "title": "SOS / 強迫",
      "description": "サイレント強迫、パニックのアクション、緊急専用のソース、インシデントの通知、外部SOSのオートメーションイベントを設定します。",
      "status": {
        "disabled": "無効",
        "ready": "準備完了",
        "active": "インシデント発生中",
        "acknowledged": "確認済み"
      },
      "profiles": {
        "duress": "強迫",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "サイレント強迫",
        "loudPanic": "大音量パニック",
        "incidentOnly": "インシデントのみ",
        "triggerAlarm": "アラームを作動",
        "silentDuressDescription": "通常のアラーム画面は静かなままで、非表示の緊急インシデントを作成し、信頼できる通知先に通知します。",
        "loudPanicDescription": "目に見える緊急インシデントを作成し、緊急通知を送信します。サイレンや緊急用アクションと組み合わせることもできます。",
        "incidentOnlyDescription": "アラームの状態を変えずに、SOS/強迫のインシデントを作成して通知します。",
        "triggerAlarmDescription": "SOS/強迫のインシデントを作成し、通常のアラームのパイプラインでアラームを作動させます。",
        "silent_duress": {
          "label": "サイレント強迫",
          "description": "通常のアラーム画面は静かなままで、非表示の緊急インシデントを作成し、信頼できる通知先に通知します。"
        },
        "loud_panic": {
          "label": "大音量パニック",
          "description": "目に見える緊急インシデントを作成し、緊急通知を送信します。サイレンや緊急用アクションと組み合わせることもできます。"
        },
        "incident_only": {
          "label": "インシデントのみ",
          "description": "アラームの状態を変えずに、SOS/強迫のインシデントを作成して通知します。"
        },
        "trigger_alarm": {
          "label": "アラームを作動",
          "description": "SOS/強迫のインシデントを作成し、通常のアラームのパイプラインでアラームを作動させます。"
        }
      },
      "behavior": {
        "title": "動作",
        "guideTitle": "動作ガイド"
      },
      "fields": {
        "clearAtPanelHelp": "強迫用またはSOS用のPINコードでインシデントが始まり、物理パネルで通常のPINコードを入力すると、この設定に関係なくインシデントが終了します。",
        "enabled": "SOS / 強迫を有効にする",
        "enabledHelp": "緊急用のPINコード、設定済みのソース、カードのジェスチャー、ハードウェアパネルから、SOS / 強迫のインシデントを作成できるようにします。",
        "defaultDuressBehavior": "強迫の既定の動作",
        "defaultDuressBehaviorHelp": "サイレント強迫では、通常のアラーム画面は静かなままで、信頼できる通知先に通知します。",
        "defaultSosBehavior": "SOSの既定の動作",
        "defaultSosBehaviorHelp": "大音量パニックは明示的な緊急信号用で、アラームを作動させるように設定することもできます。",
        "blockAudibleDuringDuress": "強迫中はオートメーションを静かに保つ",
        "blockAudibleDuringDuressHelp": "強迫インシデントの発生中は、サイレン、スピーカー、音声メッセージなど、音の出る手順をオートメーションがスキップします。ライト、Webhook、通知は引き続き実行されます。これをオフにすると、オートメーションがサイレンを鳴らし、助けを求めたことが知られてしまう可能性があります。",
        "unknownSoundTitle": "これらの手順が音を出すかどうか、RUBISE では判別できません",
        "unknownSoundBody": "これらのオートメーションの手順は、強迫中も実行され続けます。サイレンやスピーカーを動かすものがあると、助けを求めたことが知られてしまう可能性があります。それぞれを確認し、音の出る手順は削除してください。",
        "unknownSoundMore": "他に{{count}}件あります。",
        "includeDuressDetailsInEvents": "イベントに強迫の詳細を含める",
        "includeDuressDetailsInEventsHelp": "既定ではオフで、Home Assistant のイベント、MQTT、ESPHome ノードには、強迫インシデントが通常のサイレントSOSとして表示されます。非公開の監視用にのみオンにしてください。Home Assistant のイベントや MQTT を購読しているものはすべて、強迫が使われたことを知ることができます。「SOS / 強迫を解決」リアクションは、オンにしていても、強迫インシデントでは実行されません。"
      },
      "incident": {
        "title": "現在のインシデントの状態",
        "none": "アクティブなSOSインシデントはありません。",
        "activeTitle": "緊急インシデント発生中",
        "acknowledgedTitle": "緊急インシデントを確認済み",
        "started": "開始: {{time}}",
        "source": "発生源: {{source}}",
        "clearHelp": "解決すると、繰り返しの通知が止まり、緊急事態を解決した人が記録されます。",
        "acknowledgedBy": "{{time}}に{{actor}}が確認",
        "acknowledgeHelp": "確認は、管理者がインシデントを見たことを記録するものです。解決されるまで、インシデントは継続します。",
        "acknowledgeDialogHelp": "このインシデントを確認するには、管理者のPINコード、または有効なSOSインシデント管理用PINコードを入力してください。",
        "acknowledgeAdminPinHelp": "管理者のPINコード、またはインシデントの確認が許可された有効なSOSインシデント管理用PINコードを入力してください。",
        "clearAdminPinHelp": "管理者のPINコード、またはインシデントの解決が許可された有効なSOSインシデント管理用PINコードを入力してください。"
      },
      "pins": {
        "title": "PINコードの設定",
        "duressTitle": "強迫用PINコード",
        "duressDescription": "誰かにアラームを解除するよう強要されたときに使います。システムは通常どおり解除されたように見せかけたまま、信頼できる連絡先に無音で通知し、強迫インシデントを記録します。",
        "sosTitle": "SOS用PINコード",
        "sosDescription": "明示的なパニックや緊急の起動に使います。選択した動作に応じて、大音量パニック、アラームの作動、またはインシデントのみの緊急事態を作成できます。",
        "defaultWarning": "既定の緊急用PINコードは推測されやすいものです。SOS / 強迫モードを頼りにする前に、強迫用PINコード、SOS用PINコード、SOSインシデント管理用PINコードを変更するか、テスト用に既定のPINコードを許可するには「理解しました」にチェックを入れてください。",
        "newDuressPin": "新しい強迫用PINコード",
        "newSosPin": "新しいSOS用PINコード",
        "duressDefaultPin": "既定の強迫用PINコード: {{pin}}",
        "sosDefaultPin": "既定のSOS用PINコード: {{pin}}",
        "defaultPinHelp": "緊急モードを頼りにする前に、このPINコードを変更してください。既定の緊急用PINコードは、有効にする前に変更するか、明示的に確認する必要があります。",
        "confirmDefaultPin": "理解しました。既定の緊急用PINコードを許可する",
        "incidentControlSection": "インシデントの管理",
        "incidentControlTitle": "SOSインシデント管理用PINコード",
        "incidentControlDescription": "通常のアラームキーパッドから、進行中のSOS/強迫インシデントを確認または解決するために使う、任意のPINコードです。このPINコードではSOSは作動せず、SOS/強迫インシデントの発生中にのみ機能します。",
        "incidentControlDefaultPin": "既定のSOSインシデント管理用PINコード: {{pin}}",
        "incidentControlMode": "このPINコードを入力したとき",
        "incidentControlModeHelp": "SOS/強迫インシデントの発生中に、このPINコードが何をするかを選びます。",
        "incidentControlModeHelpAcknowledgeThenClear": "最初の有効な入力で、進行中のインシデントを確認し、リマインダーを一時停止します。2回目の有効な入力で解決します。",
        "incidentControlModes": {
          "disabled": "何もしない / 無効",
          "acknowledge": "インシデントを確認",
          "clear": "インシデントを解決",
          "acknowledgeThenClear": "最初は確認し、2回目の入力で解決"
        },
        "newIncidentControlPin": "新しいSOSインシデント管理用PINコード",
        "adminPinDialogHelp": "この緊急用PINコードの変更を承認するため、既存の管理者のPINコードを入力してください。",
        "defaultPinChanged": "既定のPINコードは変更済みです。",
        "offWarning": "SOS / 強迫が無効なため、これらのPINコードはまだ機能しません。"
      },
      "notifications": {
        "title": "通知とエスカレーション",
        "severity": "重要度",
        "severityHelp": "SOS/強迫の通知を、既存の通知エンジンがどのように送信するかを制御します。デバイスごとのサウンド、バイブレーション、音量の上書きルールも含まれます。",
        "repeatUntil": "通知を繰り返す",
        "repeatUntilHelp": "緊急のリマインダーをいつ止めるかを設定します。",
        "repeatInterval": "繰り返しの間隔(秒)",
        "repeatIntervalHelp": "最短30秒。既定は300秒です。",
        "groupsHelp": "SOS / 強迫のインシデントを受信する通知グループです。",
        "devicesHelp": "SOS / 強迫のインシデントを受信する、直接指定した通知デバイスです。",
        "volumeOverrideTitle": "音量の上書き",
        "volumeOverrideHint": "音量の上書きは、「通知」>「デバイス」でデバイスごとに設定します。",
        "openDevices": "通知デバイスを開く",
        "peopleLabel": "通知するユーザー",
        "peopleHelp": "各ユーザーには、割り当てられたすべてのスマートフォンで通知されます。両方のアプリが入っているスマートフォンには、RUBISEアプリから一度だけ通知されます。",
        "personNoPhone": "スマートフォンが割り当てられていません。「ユーザー」で割り当ててください。",
        "noPeople": "有効なユーザーがまだいません。「ユーザー」でユーザーを追加してください。",
        "moreTargets": "その他の通知先",
        "moreTargetsCount": "その他の通知先（{{count}}件選択）",
        "moreTargetsHelp": "通知グループと個別のスマートフォンです。ユーザー単位で通知しない構成向けです。",
        "volumeOverrideCompanionHint": "Companionアプリのスマートフォンにのみ適用され、「通知」>「デバイス」でデバイスごとに設定します。RUBISEアプリのスマートフォンは、アプリで設定したアラーム音を使用します。"
      },
      "repeat": {
        "never": "繰り返さない",
        "acknowledged": "確認されるまで",
        "cleared": "解決されるまで"
      },
      "sources": {
        "title": "緊急ソース",
        "description": "専用のセンサーやハードウェア入力は、通常のアラーム操作にならずに、SOS / 強迫のインシデントを作成できます。",
        "addTitle": "緊急ソースを追加",
        "editTitle": "緊急ソースを編集",
        "profile": "プロファイル",
        "behavior": "動作",
        "participation": "アラームへの参加",
        "emergencyOnly": "緊急専用ソース",
        "alsoAlarmSensor": "アラームセンサーを兼ねる",
        "emergencyOnlyHelp": "緊急専用ソースは、作動しない非表示のSOSゾーンに移されます。この同じ入力を通常のアラームモードにも参加させたい場合にのみ、「アラームセンサーを兼ねる」を使ってください。"
      },
      "actions": {
        "acknowledge": "確認",
        "clearIncident": "インシデントを解決",
        "setDuressPin": "強迫用PINコードを設定",
        "setSosPin": "SOS用PINコードを設定",
        "addSource": "ソースを追加",
        "testDuress": "強迫インシデントをテスト",
        "testSos": "SOSインシデントをテスト",
        "setIncidentControlPin": "SOS管理用PINコードを設定"
      },
      "recent": {
        "title": "最近のインシデント",
        "empty": "表示する最近のインシデントはありません。",
        "description": "最近のSOS/強迫のアクティビティを、すばやく確認できるように表示します。このリストを消去しても、監査記録は保持されます。",
        "displayWindow": "最近のインシデントの表示期間",
        "displayWindowHelp": "解決済みのインシデントを、このリストにどのくらい表示するかを設定します。監査記録は削除されません。",
        "displayWindow7": "7日間",
        "displayWindow14": "14日間",
        "displayWindow30": "30日間",
        "displayWindowAll": "すべて",
        "clear": "最近のインシデントを消去",
        "clearConfirmTitle": "最近のインシデントを消去しますか?",
        "clearConfirmBody": "SOS / 強迫の最近のリストから、解決済みのインシデントが非表示になるだけです。監査記録とアラーム履歴は保持されます。",
        "emptyAfterClear": "解決済みのインシデントは、監査履歴に引き続き保持されています。"
      },
      "audit": {
        "sos_triggered": "インシデントを作成しました",
        "sos_cleared": "インシデントを解決しました",
        "sos_acknowledged": "インシデントを確認しました",
        "sos_pin_changed": "SOS用PINコードを変更しました",
        "duress_pin_changed": "強迫用PINコードを変更しました",
        "sos_clear_policy_changed": "解決のポリシーを変更しました",
        "ack_clear_pin_changed": "SOSインシデント管理用PINコードを変更しました",
        "sos_acknowledged_by_incident_control_pin": "SOSインシデント管理用PINコードでインシデントを確認しました",
        "sos_cleared_by_incident_control_pin": "SOSインシデント管理用PINコードでインシデントを解決しました",
        "sos_incident_control_pin_rejected": "SOSインシデント管理用PINコードを拒否しました",
        "sos_notification_action_rejected": "SOS通知のアクションを拒否しました",
        "sos_audible_action_blocked": "強迫中、オートメーションの手順を静かに保ちました"
      },
      "errors": {
        "pinMin6": "緊急用PINコードは6桁以上にしてください",
        "pickSource": "先に、管理対象の緊急ソースを選んでください",
        "confirmDefaultDuressPin": "強迫用PINコードを有効にする前に、強迫用PINコードを変更するか、「理解しました」にチェックを入れてください。",
        "confirmDefaultSosPin": "SOS用PINコードを有効にする前に、SOS用PINコードを変更するか、「理解しました」にチェックを入れてください。",
        "confirmDefaultIncidentControlPin": "有効にする前に、SOSインシデント管理用PINコードを変更するか、「理解しました」にチェックを入れてください。"
      },
      "haEvents": {
        "title": "Home Assistant のイベント",
        "description": "SOS/強迫のインシデントは Home Assistant のイベントも発行するため、上級ユーザーは RUBISE Home Alarm の外でオートメーションを構築できます。",
        "expand": "イベント名を表示"
      },
      "incidents": {
        "duressCreated": "強迫インシデントを作成しました",
        "sosCreated": "SOSインシデントを作成しました",
        "cleared": "SOSインシデントを解決しました",
        "acknowledged": "SOSインシデントを確認しました",
        "event": "SOS / 強迫イベント",
        "testIncident": "テストインシデント",
        "sourceLine": "発生源: {{source}}",
        "actorLine": "発生源: {{source}} · 実行者: {{actor}}",
        "statusCreated": "アクティブ",
        "statusAcknowledged": "確認済み",
        "statusCleared": "解決済み",
        "acknowledgeAdminPinHelp": "管理者のPINコード、またはインシデントの確認が許可された有効なSOSインシデント管理用PINコードを入力してください。",
        "clearAdminPinHelp": "管理者のPINコード、またはインシデントの解決が許可された有効なSOSインシデント管理用PINコードを入力してください。",
        "statusHeldBack": "静音で保留"
      },
      "readiness": {
        "title": "緊急時の準備状況",
        "description": "実際の緊急事態でSOS / 強迫を頼りにする前に、このチェックリストを使ってください。あくまで目安であり、すべてのセキュリティルールは引き続きバックエンドが適用します。",
        "readyBadge": "準備完了",
        "summaryReady": "SOS / 強迫の基本設定は、準備できているようです。",
        "summaryWarnings": "頼りにする前に、{{count}}件の確認が必要な場合があります。",
        "privacyTitle": "サイレント強迫のプライバシー",
        "privacyDesc": "サイレント強迫では、通常のアラーム画面は静かなままです。管理/設定のUIには、安全と監査の確認のために、インシデントが引き続き表示される場合があります。",
        "systemEnabledTitle": "SOS / 強迫は有効です",
        "systemEnabledDesc": "緊急用のPINコード、ソース、ジェスチャー、パネルのインテントで、インシデントを作成できます。",
        "systemDisabledTitle": "SOS / 強迫は無効です",
        "systemDisabledDesc": "この機能を有効にするまで、緊急信号ではSOS / 強迫のインシデントは作成されません。",
        "duressReadyTitle": "強迫用PINコードは準備完了です",
        "duressReadyDesc": "強迫用PINコードは有効で、既定の緊急用PINコードではありません。",
        "duressDefaultTitle": "強迫用PINコードが既定のままです",
        "duressDefaultDesc": "実際に使う前に、強迫用PINコードを変更するか、既定のまま使うことを明示的に確認してください。",
        "duressDisabledTitle": "強迫用PINコードは無効です",
        "duressDisabledDesc": "PINコードによる強制解除の強迫はオフです。他の緊急ソースは、有効であれば引き続き使えます。",
        "sosReadyTitle": "SOS用PINコードは準備完了です",
        "sosReadyDesc": "SOS用PINコードは有効で、既定の緊急用PINコードではありません。",
        "sosDefaultTitle": "SOS用PINコードが既定のままです",
        "sosDefaultDesc": "実際に使う前に、SOS用PINコードを変更するか、既定のまま使うことを明示的に確認してください。",
        "sosDisabledTitle": "SOS用PINコードは無効です",
        "sosDisabledDesc": "SOS用PINコードによる明示的な緊急起動はオフです。他の緊急ソースは、有効であれば引き続き使えます。",
        "notificationsReadyTitle": "通知を利用できます",
        "notificationsReadyDesc": "SOS / 強迫は、既存の通知エンジンとデバイスの送信ルールを使えます。",
        "notificationsDisabledTitle": "通知は無効です",
        "notificationsDisabledDesc": "緊急インシデントは記録されますが、通知が誰にも届かない場合があります。",
        "targetsReadyTitle": "通知先を選択済み",
        "targetsReadyDesc": "設定されたグループまたはデバイスが、SOS / 強迫の通知を受信します。",
        "targetsMissingTitle": "SOS / 強迫の通知先が選択されていません",
        "targetsMissingDesc": "信頼できる連絡先に通知するため、通知グループまたはデバイスを1つ以上選んでください。",
        "testReadyTitle": "最近のテストを送信済み",
        "testReadyDesc": "設定パネルからのSOS / 強迫のテストが、監査ログにあります。",
        "testMissingTitle": "最近のテストが見つかりません",
        "testMissingDesc": "通知先とデバイスの送信動作を設定した後に、テストインシデントを送信してください。",
        "repeatReadyTitle": "繰り返しのリマインダーは有効です",
        "repeatReadyDesc": "発生中のインシデントは、設定された停止条件まで繰り返されます。",
        "repeatOffTitle": "繰り返しのリマインダーはオフです",
        "repeatOffDesc": "別のインシデント操作がない限り、緊急通知は1回だけ送信されます。",
        "clearProtectedTitle": "解決には管理者のPINコードが必要です",
        "clearProtectedDesc": "進行中のインシデントを解決するには、管理者の確認が必要です。",
        "clearUnprotectedTitle": "解決に管理者のPINコードは不要です",
        "clearUnprotectedDesc": "管理者のPINコードを入力せずに、このパネルからインシデントを解決できます。",
        "sourcesReadyTitle": "緊急ソースを設定済み",
        "sourcesReadyDesc": "専用のセンサーまたはハードウェアソースが1つ以上、インシデントを作成できます。",
        "sourcesMissingTitle": "緊急ソースが設定されていません",
        "sourcesMissingDesc": "緊急用PINコードやカードのジェスチャーだけを使う場合は、このままで問題ありません。",
        "warningBadgeOne": "1件",
        "warningBadgeMany": "{{count}}件",
        "summaryWarningOne": "頼りにする前に、1件の確認が必要な場合があります。",
        "warningBadgeMany_one": "{{count}}件",
        "summaryWarnings_one": "頼りにする前に、{{count}}件の確認が必要な場合があります。"
      },
      "testing": {
        "title": "テストと送信のプレビュー",
        "summary": "通知される人を確認し、意図的なテストインシデントを送信します。",
        "description": "SOS / 強迫を頼りにする前に使ってください。テストでも監査エントリーは作成されますが、設定パネルからのテストとして印が付きます。",
        "severity": "重要度",
        "targets": "通知先",
        "repeat": "繰り返しのポリシー",
        "lastTest": "最後のテスト",
        "noLastTest": "テストインシデントはまだ送信されていません",
        "lastTestBadge": "テスト済み",
        "noTestBadge": "未テスト",
        "noTargets": "通知先が選択されていません",
        "moreTargets": "他 {{count}}件",
        "deliveryTitle": "デバイスの送信動作",
        "deliveryDesc": "SOS / 強迫は、デバイスごとのサウンド、バイブレーション、言語、音量の上書き設定を含め、既存の通知エンジンを使います。",
        "confirm": "SOS / 強迫のインシデントを受信するすべての人に、実際の通知を送信し、テストインシデントを作成します。完了したら解決してください。",
        "send": "テストを送信"
      },
      "escalation": {
        "summary": "SOS / 強迫のエスカレーションは、「通知」で設定します。エスカレーションの遅延後もインシデントが継続している場合にのみ実行されます。",
        "openSettings": "エスカレーション設定を開く"
      },
      "acknowledgement": {
        "title": "確認の動作",
        "description": "確認は、インシデントを見たことを知らせるものです。それだけでは緊急事態は解決されません。",
        "stopReminders": "確認で繰り返しのリマインダーを止める",
        "stopRemindersHelp": "既定でオンです。インシデントは継続しますが、確認後はリマインダー通知が止まります。",
        "stopEscalation": "確認でエスカレーションを止める",
        "stopEscalationHelp": "既定でオフです。確認だけでエスカレーションを止める運用でない限り、エスカレーションは有効のままにしてください。",
        "sendConfirmation": "確認の完了通知を送信",
        "sendConfirmationHelp": "アクション付きの確認通知が有効な場合、インシデントを確認したデバイスに、結果の確認通知を返信します。",
        "requirePin": "確認にPINコードを必須にする",
        "requirePinHelp": "有効にすると、このパネルからの確認には、管理者のPINコードまたは有効なSOSインシデント管理用PINコードが必要になります。"
      },
      "recipients": {
        "title": "通知される人",
        "noOneElse": "他に通知される人はいません。別のスマートフォンまたは人を追加してください。",
        "noOneElseHelp": "そのまま保存できます。ひとり暮らしの家では、サイレンやオートメーションを頼りにすることもできます。",
        "affected": "対象: {{ways}}",
        "checking": "通知される人を確認中...",
        "unavailable": "通知される人を確認できませんでした。",
        "unavailableHelp": "これは、誰かに通知されることを保証するものではありません。",
        "nobodyElse": "他にいません",
        "viaEscalation": "{{name}}(解決されない場合、後から)",
        "noWays": "SOSを開始する方法が、まだオンになっていません。",
        "phoneWay": "{{name}}のSOSボタン",
        "pill": "通知先を確認",
        "personNoPhone": "{{name}}には通知を受け取れるスマートフォンがありません。",
        "personDisabled": "{{name}}は無効になっているか、存在しません。"
      },
      "guide": {
        "howItEnds": "インシデントを終了するには、壁掛けパネルまたはキーパッドで通常のPINコードを入力してください。アラームがすでに「解除」と表示していても同様です。",
        "open": "ガイド付きセットアップ",
        "stepOf": "ステップ {{step}}/{{total}}: {{title}}",
        "stepStart": "開始方法",
        "stepAction": "動作",
        "stepWho": "通知される人",
        "stepTest": "安全なテスト",
        "testHelp": "これらのスマートフォンにテスト通知を送信します。サイレン、アラーム、インシデントは発生しません。",
        "testSend": "テストを送信",
        "checkReceipts": "受信確認を確認",
        "sent": "送信済み",
        "received": "受信済み",
        "unknown": "未確認",
        "failed": "未受信",
        "cooldown": "数秒待ってから、もう一度お試しください。",
        "testFailed": "テストを送信できませんでした。"
      }
    },
    "setupWizard": {
      "title": "アラームのガイド付きセットアップ",
      "description": "ユーザー、ゾーン、モード、通知先、RUBISE App のスマートフォン、SOS、デバイス/カメラ、センサーの全体像を設定できます。詳細なタブにも、ワンクリックで移動できます。",
      "loading": "セットアップの状況を読み込み中...",
      "exit": "閉じる",
      "back": "戻る",
      "next": "次へ",
      "skip": "今はスキップ",
      "finish": "セットアップの確認を完了",
      "notCompleted": "セットアップウィザードは、まだ完了していません。",
      "lastCompleted": "最終完了: {{time}}",
      "stepProgress": "ステップ {{current}}/{{total}}",
      "testResult": "{{time}}に{{status}}",
      "overviewPrompt": {
        "title": "アラームのガイド付きセットアップを完了",
        "description": "短いウィザードで、ユーザー、ゾーン、警戒モード、通知、RUBISE App のスマートフォン、SOS / 強迫、履歴、デバイス/カメラ、センサーの追加方法を確認します。",
        "start": "ガイド付きセットアップを開始",
        "dismiss": "閉じる"
      },
      "status": {
        "ready": "準備完了",
        "warning": "要確認",
        "missing": "未設定",
        "optional": "任意",
        "skipped": "スキップ済み"
      },
      "overall": {
        "ready": {
          "title": "セットアップの準備ができています",
          "description": "必須のアラームセットアップのチェックに合格しました。任意の項目は、後から調整できます。"
        },
        "warning": {
          "title": "確認項目はありますが、セットアップは使用できます",
          "description": "必須のセットアップ項目に不足はありませんが、システムを頼りにする前に、1つ以上の項目をテストまたは確認してください。"
        },
        "missing": {
          "title": "必須のセットアップ項目が残っています",
          "description": "RUBISE Home Alarm による保護を頼りにする前に、不足している項目を完了してください。"
        }
      },
      "steps": {
        "users": {
          "short": "ユーザー",
          "title": "ユーザーとPINコード",
          "description": "アラームを管理・復旧できる、有効な管理者を1人以上確保してください。",
          "helper": "PINコードまたは対応する認証情報を持つ管理者ユーザーを作成します。PINコードの値は、「ユーザー」タブと同じ安全なユーザーAPIで書き込まれます。"
        },
        "zones": {
          "short": "ゾーン",
          "title": "アラームゾーン",
          "description": "センサーが属する、通常のアラームエリアを作成します。",
          "helper": "実際のアラームの保護範囲にゾーンを使います。アラートのみのエリアとSOS専用のエリアは、通常のアラーム作動とは別に管理されます。"
        },
        "sensors": {
          "short": "センサー",
          "title": "センサー",
          "description": "管理対象のセンサーを確認し、有効なセンサーを通常のアラームゾーンに割り当てます。",
          "helper": "ペアリング、バインディング、確認待ちの一覧が見えるよう、センサーは「センサー」タブで設定します。"
        },
        "modes": {
          "short": "モード",
          "title": "警戒モード",
          "description": "「在宅警戒」または「外出警戒」が、通常のゾーンを1つ以上保護していることを確認します。",
          "helper": "各警戒モードに参加するゾーンを確認します。ウィザードは準備状況を確認するだけで、アラームの警戒は行いません。"
        },
        "notifications": {
          "short": "通知先",
          "title": "通知先",
          "description": "有効な通知デバイスまたはグループ(Home Assistant の notify サービス、HTML5、その他の通知先)を1つ以上設定します。",
          "helper": "この手順は、汎用の notify サービスとグループ向けです。RUBISE App のスマートフォンは、次の手順で「デバイス」から設定します。"
        },
        "notification_test": {
          "short": "通知テスト",
          "title": "通知の送信テスト",
          "description": "安全なセットアップ用のテスト通知を送信して、通知が届くことを確認します。",
          "helper": "テストメッセージを送信するだけです。アラーム、SOS / 強迫、センサーアラート、レシピは作動しません。"
        },
        "history_card": {
          "short": "履歴/カード",
          "title": "履歴とスマートアラームカード",
          "description": "日常的に使える操作画面と、履歴を確認する方法があることを確認します。",
          "helper": "概要は状態を確認するダッシュボードです。スマートアラームカードは操作画面で、履歴は詳細なイベントログです。"
        },
        "review": {
          "short": "確認",
          "title": "準備状況の確認",
          "description": "セットアップの概要を確認し、ウィザードを完了します。",
          "helper": "ウィザードを完了すると、UI用の準備状況のスナップショットが保存されます。アラームの状態や動作は変わりません。"
        },
        "welcome": {
          "short": "ようこそ",
          "title": "ようこそ",
          "description": "基本から始めて、詳細設定にはワンクリックで移動できます。",
          "helper": "このウィザードは初回セットアップ用です。詳細な調整が必要なときは、いつでも各タブを開けます。"
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / 強迫",
          "description": "緊急用のPINコード、サイレント強迫、パニックの動作、通知先を確認します。",
          "helper": "SOS / 強迫は任意ですが、誰かが頼りにする前に、緊急時の動作を慎重に決めておいてください。"
        },
        "mobile": {
          "short": "スマホ",
          "title": "RUBISE App / モバイルのスマートフォン",
          "description": "コンパニオンのスマートフォンを登録すると、通知先になり、後で安全なスマートフォン操作を利用できるようになります。",
          "helper": "スマートフォンは、「デバイス」→「通知デバイス」で登録します。この手順では、クラウドの App Check は設定されません。"
        },
        "devices": {
          "short": "デバイス",
          "title": "デバイスとカメラ",
          "description": "スマートフォン、カメラ、アラームアクション、イベントソース、ライフサイクルのツールには、「デバイス」ハブを使います。",
          "helper": "ここで登録したカメラは、管理対象のカメラセンサーになり、後で「センサー」または「ゾーン」で割り当てます。"
        },
        "sensors_guide": {
          "short": "センサー全体像",
          "title": "センサーが RUBISE に入る仕組み",
          "description": "センサーは「センサー」タブにあります。RF Bridge、MQTTマネージャー、ESPHomeマネージャー、カメラは、それぞれ異なる方法でその一覧に登録します。",
          "helper": "この手順は全体像の説明です。ハードウェアのペアリングやセンサーの記録の編集は行いません。"
        }
      },
      "actions": {
        "openUsers": "ユーザーを開く",
        "openZones": "ゾーンを開く",
        "openSensors": "センサーを開く",
        "openRfBridge": "RF Bridge を開く",
        "openModes": "モードを開く",
        "openNotifications": "通知を開く",
        "sendTestNotification": "テスト通知を送信",
        "openRecipes": "レシピを開く",
        "openAlarmCard": "アラームカードを開く",
        "openHistory": "履歴を開く",
        "openOverview": "概要を開く",
        "openDevices": "デバイスを開く",
        "saveUser": "ユーザーを保存",
        "updateUser": "ユーザーを更新",
        "saveZone": "ゾーンを保存",
        "saveMode": "モードを保存",
        "saveNotifyTarget": "通知先を保存",
        "saveNotificationGroup": "グループを保存",
        "saveHistoryCard": "履歴とカードの設定を保存",
        "openSos": "SOS / 強迫を開く",
        "saveSos": "SOS / 強迫の基本設定を保存",
        "openTab": "タブを開く",
        "markReviewed": "確認済みにする",
        "openMqttManager": "MQTTマネージャーを開く",
        "openEsphomeManager": "ESPHomeマネージャーを開く",
        "openMobileDevices": "デバイスを開く(スマートフォン)",
        "openCameras": "カメラを開く",
        "openAlarmActions": "アラームアクションを開く"
      },
      "fields": {
        "testTarget": "テストの通知先",
        "severity": "テストの重要度",
        "userToEdit": "編集するユーザー",
        "createNewUser": "新しいユーザーを作成",
        "userName": "ユーザー名",
        "role": "ロール",
        "userEnabled": "ユーザーを有効にする",
        "pin": "PINコード",
        "confirmPin": "PINコードを確認",
        "adminPin": "管理者のPINコード",
        "zoneToEdit": "編集するゾーン",
        "createNewZone": "新しいゾーンを作成",
        "zoneName": "ゾーン名",
        "zoneSensors": "このゾーンのセンサー",
        "sensorToEdit": "編集するセンサー",
        "createNewSensor": "新しいセンサーを作成",
        "sensorSource": "センサーのソース",
        "sensorId": "センサーID",
        "sensorIdHelper": "センサーIDで使う、安定した小文字のID(例: entry_door)",
        "sensorName": "センサー名",
        "sensorType": "センサーの種類",
        "zone": "ゾーン",
        "noZone": "ゾーンはまだありません",
        "recommendedHaSensor": "おすすめの Home Assistant センサー",
        "chooseHaSensor": "Home Assistant のセンサーを選択",
        "entityId": "エンティティID",
        "mqttTopic": "MQTTトピック",
        "mqttTopicHelper": "このセンサーの状態を公開する、センサーごとのトピックを使ってください。",
        "sensorEnabled": "センサーを有効にする",
        "armMode": "警戒モード",
        "modeLabel": "モード名",
        "triggerType": "作動の種類",
        "exitDelay": "退場遅延",
        "entryDelay": "入場遅延",
        "modeEnabled": "モードを有効にする",
        "activeZones": "有効なゾーン",
        "notificationsEnabled": "通知を有効にする",
        "notifyService": "notifyサービス",
        "notifyServiceHelper": "例: notify.mobile_app_pixel_9",
        "notifyName": "通知先の名前",
        "notificationLanguage": "通知の言語",
        "targetEnabled": "通知先を有効にする",
        "groupName": "グループ名",
        "actionType": "アクションの種類",
        "actionName": "アクションのターゲット名",
        "actionEntityId": "アクションのエンティティID",
        "eventType": "イベントの種類",
        "eventDataJson": "イベントデータ(JSON)",
        "actionTarget": "アクションのターゲット",
        "testAction": "アクションをテスト",
        "historyPanel": "履歴パネルを有効にする",
        "cardResourceUrl": "スマートアラームカードのリソースURL",
        "sosEnabled": "SOS / 強迫を有効にする",
        "defaultDuressBehavior": "強迫の既定の動作",
        "defaultSosBehavior": "SOSの既定の動作"
      },
      "empty": {
        "noNotificationTargets": "有効な通知先がありません",
        "noneYet": "まだありません",
        "noSensors": "管理対象のセンサーはまだありません",
        "noZones": "通常のゾーンはまだありません",
        "noActionTargets": "アクションのターゲットはまだありません"
      },
      "errors": {
        "loadFailed": "ガイド付きセットアップの状況を読み込めませんでした。",
        "saveFailed": "ガイド付きセットアップの進捗を保存できませんでした。",
        "testFailed": "セットアップのテストを送信できませんでした。",
        "nameRequired": "名前は必須です。",
        "pinRequired": "PINコードは必須です。",
        "pinMismatch": "PINコードが一致しません。",
        "adminPinRequired": "管理者のPINコードは必須です。",
        "userRequired": "先にユーザーを選んでください。",
        "zoneNameRequired": "ゾーン名は必須です。",
        "sensorIdRequired": "センサーIDは必須です。",
        "sensorIdFormat": "センサーIDには、英字、数字、アンダースコア、ハイフンを使えます。",
        "sensorNameRequired": "センサー名は必須です。",
        "entityRequired": "エンティティIDは必須です。",
        "topicRequired": "MQTTトピックは必須です。",
        "notifyServiceRequired": "notifyサービスは必須です。",
        "groupNameRequired": "グループ名は必須です。",
        "eventTypeRequired": "イベントの種類は必須です。",
        "jsonRequired": "イベントデータは有効なJSONにしてください。データが不要な場合は {} を使ってください。",
        "actionTargetRequired": "先にアクションのターゲットを選んでください。"
      },
      "metrics": {
        "users": "ユーザー",
        "admins": "管理者",
        "admin_credentials": "管理者の認証情報",
        "normal_zones": "通常のゾーン",
        "managed": "管理対象",
        "enabled": "有効",
        "assigned_enabled": "割り当て済みで有効",
        "unassigned_enabled": "未割り当てで有効",
        "rf_bridge_paired": "RFペアリング済み",
        "armed_home_sensors": "在宅警戒のセンサー",
        "armed_away_sensors": "外出警戒のセンサー",
        "notifications_enabled": "有効な通知",
        "enabled_devices": "有効なデバイス",
        "groups": "グループ",
        "unavailable": "利用不可",
        "ok": "結果",
        "target_type": "ターゲットの種類",
        "target_id": "ターゲット",
        "sent_devices": "送信したデバイス",
        "tested_at": "テスト日時",
        "alarm_reactions": "アラームのリアクション",
        "action_targets": "アクションのターゲット",
        "last_test": "最後のテスト",
        "history_enabled": "履歴は有効",
        "smart_card_ready": "スマートカード準備完了",
        "skipped": "スキップ済み",
        "execution": "実行",
        "message": "メッセージ",
        "enabled_modes": "有効なモード",
        "armed_home_zones": "在宅警戒のゾーン",
        "armed_away_zones": "外出警戒のゾーン",
        "sos_enabled": "SOSは有効",
        "duress_pin_enabled": "強迫用PINコード",
        "sos_pin_enabled": "SOS用PINコード",
        "companion_devices": "コンパニオンのスマートフォン",
        "pending_registrations": "保留中の登録",
        "active_registrations": "有効な登録",
        "managed_cameras": "管理対象のカメラ",
        "cameras": "カメラ",
        "devices_reviewed": "確認済みのデバイス",
        "enabled_managed": "有効なセンサー"
      },
      "readiness": {
        "ready": "現在の設定は、このチェックに合格しています。",
        "warning": "この項目は使用できますが、確認またはテストをおすすめします。",
        "missing": "アラームを頼りにする前に、この必須項目のセットアップが必要です。",
        "optional": "この手順は、通知のみや手動のセットアップでは任意です。",
        "skipped": "この手順は、今はスキップすることにしました。"
      },
      "saved": "保存しました。ガイド付きセットアップが、準備状況のチェックを更新しました。",
      "welcome": {
        "title": "ウィザードから離れずに RUBISE Home Alarm をセットアップ",
        "description": "このアシスタントは、パネルの他の部分で使われる、基本のユーザー、ゾーン、モード、通知先、RUBISE App のスマートフォンの経路、SOS / 強迫の確認、履歴の設定、デバイス/カメラのガイド、センサーの全体像を作成します。",
        "principle": "ウィザードは、通常のタブと同じ設定に書き込みます。セットアップの進捗だけが、別に保存されます。"
      },
      "lists": {
        "users": "ユーザー",
        "zones": "ゾーン",
        "sensors": "センサー",
        "notificationTargets": "通知先",
        "actionTargets": "アクションのターゲット",
        "credentials": "認証情報の再リンクメタデータ",
        "companionTargets": "RUBISE App のコンパニオン通知先",
        "cameras": "管理対象のカメラ"
      },
      "direct": {
        "users": {
          "title": "ユーザーの作成または編集",
          "enabledHelp": "無効なユーザーは保存されたままですが、アラームを操作できません。",
          "adminPinHelp": "既存の保護された設定で管理者の確認が必要な場合に必要です。",
          "firstAdminHelp": "RUBISE の管理者がまだいないため、既存の管理者のPINコードなしで、最初の管理者を作成できます。管理者プロフィールは、すべての設定を変更でき、アプリから設定を開けます。日常的な利用には、ユーザープロフィールを割り当ててください。"
        },
        "zones": {
          "title": "通常のアラームゾーンの作成または編集",
          "templates": {
            "entrance": "玄関",
            "garage": "ガレージ",
            "interior": "室内",
            "outdoor": "屋外",
            "perimeter": "外周"
          }
        },
        "sensors": {
          "title": "管理対象のセンサーの作成または編集",
          "enabledHelp": "無効なセンサーは保存されたままですが、警戒モードには参加しません。",
          "rfHelp": "RFのペアリングは RF Bridge タブで行うため、確認中にペアリングの詳細が失われることはありません。"
        },
        "modes": {
          "title": "通常の警戒モードを設定",
          "enabledHelp": "無効なモードは保存されたままですが、通常の警戒操作としては利用できません。",
          "advancedTitle": "モードの保護範囲",
          "advancedHelp": "このモードが保護するゾーンを選びます。入場遅延と退場遅延は秒単位です。"
        },
        "notifications": {
          "explanation": "アラームのイベントが人に届くよう、有効な通知先またはグループを作成してください。",
          "enabledHelp": "通知をオフにすると、通知先は保存されたままですが、通常の送信は停止します。",
          "targetTitle": "notify サービスまたは汎用の通知先を追加",
          "targetEnabledHelp": "無効な通知先は保存されたままですが、送信には使われません。",
          "groupTitle": "通知グループを追加",
          "groupsExisting": "既存のグループは、「通知」>「グループ」に表示されます。",
          "groupsEmpty": "通知グループはまだ設定されていません。"
        },
        "actions": {
          "title": "安全なアクションのターゲットを追加",
          "entityHelp": "light.hall、switch.siren、scene.night、script.alert など、操作可能な Home Assistant のエンティティを使ってください。"
        },
        "history": {
          "explanation": "履歴を有効にし、ダッシュボードでスマートアラームカードのリソースを使えるようにしてください。",
          "historyHelp": "履歴には、確認やトラブルシューティングに使う詳細なイベントログが保存されます。",
          "cardHelp": "カードを別の場所でホストしていない限り、インストール済みのスマートアラームカードのリソースURLを使ってください。"
        },
        "mobile": {
          "explanation": "RUBISE App は、「デバイス」→「通知デバイス」で登録します。リンクされると、スマートフォンは通知先になり、セットアップの準備状況のチェック後に、安全なスマートフォン操作を利用できるようになります。",
          "statusTitle": "スマートフォンの登録状況",
          "empty": "RUBISE App のコンパニオン通知先は、まだリンクされていません。",
          "pendingHelp": "保留中の登録 {{count}}件が、「デバイス」での管理者によるセットアップを待っています。",
          "helper": "必要に応じて、ユーザーに個人のスマートフォンの登録を許可してから、「デバイス」→「通知デバイス」で保留中の登録を完了してください。"
        },
        "devices": {
          "explanation": "「デバイス」は、スマートフォン、カメラ、アラームアクション、イベントソース、ライフサイクルのツールのハブです。本格的な登録は、そのタブで行います。",
          "hubTitle": "デバイスハブ",
          "hubBody": "RUBISE App のスマートフォンには「通知デバイス」、検出ソースには「カメラ」、サイレン/ライト/スクリプトには「アラームアクション」、カスタムの入力には「イベントソース」を使います。",
          "camerasTitle": "カメラ",
          "camerasBody": "Home Assistant または ONVIF のカメラを登録し、検出チャンネル(例: 人物)を有効にしてから、できあがったカメラセンサーを「センサー」または「ゾーン」で割り当てます。",
          "camerasEmpty": "管理対象のカメラはまだありません。"
        },
        "sensorsGuide": {
          "title": "センサーを追加",
          "description": "アラームは追加したセンサーにだけ反応します。センサーの追加元を選んでください。",
          "pathsTitle": "センサーの入手元",
          "assignReminder": "センサーを作成したら、ゾーンに割り当て、「在宅警戒」/「外出警戒」がそのゾーンを保護していることを確認してください。",
          "paths": {
            "sensors": {
              "title": "「センサー」タブ",
              "body": "Home Assistant のバイナリセンサーやその他のエンティティを追加し、未管理の候補を確認し、管理対象のセンサーの詳細を編集します。"
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "ここで RF センサーをペアリングします。ペアリングしたデバイスは、「センサー」タブに管理対象の RF センサーとして表示されます。"
            },
            "mqtt_manager": {
              "title": "MQTTマネージャー",
              "body": "MQTTのバインディングと検出を有効にします。バインドされたトピックは、管理対象の MQTT センサーになります。"
            },
            "esphome_manager": {
              "title": "ESPHomeマネージャー",
              "body": "キーパッド、パネル、認証情報リーダーを構築・管理します。この経路は、ドア/窓のセンサーよりも、ハードウェアや操作用です。"
            },
            "cameras": {
              "title": "デバイス → カメラ",
              "body": "カメラの検出チャンネルは、管理対象のカメラセンサーを作成します。割り当てると、アラームを作動させたり、通知したりできます。"
            }
          }
        }
      },
      "sensorSources": {
        "custom": "手動/カスタムのセンサー",
        "mqtt": "MQTTステートトピック",
        "ha_entity": "Home Assistant のバイナリセンサー"
      },
      "actionTypes": {
        "light": "ライト",
        "switch": "スイッチ",
        "siren": "サイレン",
        "scene": "シーン",
        "script": "スクリプト",
        "helper": "ヘルパー",
        "custom_event": "カスタムイベント"
      },
      "testActions": {
        "turnOn": "オンにする",
        "turnOff": "オフにする",
        "toggle": "切り替える"
      },
      "sos": {
        "explanation": "SOS / 強迫は、緊急専用の信号を扱います。強迫は、強制的に解除させられる状況で密かに使うもので、SOSは、明示的なパニックや今すぐ助けが必要な場合の操作です。",
        "enabledHelp": "緊急用のPINコード、設定済みのソース、カードのジェスチャー、ハードウェアパネルから、SOS / 強迫のインシデントを作成できるようにします。",
        "duressPinHelp": "既定の強迫用PINコード: {{pin}}。誰かに解除を強要されたときに使います。信頼できる連絡先に、無音で通知できます。",
        "sosPinHelp": "既定のSOS用PINコード: {{pin}}。明示的な緊急起動、大音量パニック、インシデントのみの記録、またはアラームの作動に使います。動作によって異なります。",
        "defaultPinWarning": "既定の緊急用PINコードは推測されやすいものです。SOS / 強迫モードを頼りにする前に、両方のPINコードを変更するか、テスト用に既定値を明示的に許可してください。",
        "adminPinHelp": "SOS / 強迫の設定はセキュリティ上重要なため、必要です。",
        "behaviorGuide": "動作ガイド",
        "targetsConfigured": "SOS / 強迫には、通知グループ {{groups}}件と、直接指定したデバイス {{devices}}件が選択されています。",
        "inheritsNotificationTargets": "SOS / 強迫専用の通知先は、まだ選択されていません。既存の通知の送信設定を使うこともできます。利用できる有効な通知先は{{count}}件です。",
        "noNotificationTargets": "有効な通知先がまだ設定されていません。SOS / 強迫のアラートを頼りにする前に、通知先を追加してください。"
      },
      "review": {
        "coreTitle": "基本設定の概要",
        "optionalTitle": "任意の詳細設定",
        "optionalDescription": "これらのタブは便利ですが、初回セットアップを完了するのに必須ではありません。より詳しい調整が必要なときに開いてください。",
        "tabGuideTitle": "各タブの役割",
        "tabGuideDescription": "設定がどのタブに属するか知りたいときに、この簡単な一覧を使ってください。",
        "status": {
          "configured": "設定済み",
          "reviewed": "確認済み",
          "notReviewed": "未確認",
          "available": "利用可能",
          "disabled": "無効"
        },
        "optionalDetails": {
          "configured": "この領域に設定があります。",
          "notConfigured": "まだセットアップは見つかりません。この機能が必要な場合にのみ確認してください。",
          "available": "後で設定できます。",
          "disabled": "機能が無効か、利用できません。"
        },
        "tabs": {
          "overview": {
            "title": "概要",
            "description": "状態ダッシュボード、準備状況の概要、要対応の項目、最近のアクティビティ、ショートカット。"
          },
          "users": {
            "title": "ユーザー",
            "description": "ユーザー、管理者のPINコード、認証情報、PINコードのロックアウト、アカウントのアクセス。"
          },
          "modes": {
            "title": "モード",
            "description": "在宅警戒、外出警戒、夜間、休暇、遅延、ゾーンへの参加。"
          },
          "zones": {
            "title": "ゾーン",
            "description": "玄関、外周、室内、ガレージ、屋外など、名前を付けたアラームエリア。"
          },
          "sensors": {
            "title": "センサー",
            "description": "管理対象のアラームセンサーの一覧。ここでHAエンティティを追加できます。RF、MQTT、ESPHome、カメラは、それぞれこの一覧に登録します。"
          },
          "sensor_alerts": {
            "title": "センサーアラート",
            "description": "メインのアラームの状態を変えずに通知する、アラートのみのルール。"
          },
          "sos": {
            "title": "SOS / 強迫",
            "description": "サイレント強迫、パニックの動作、緊急用PINコード、ソース、インシデント、テスト。"
          },
          "notifications": {
            "title": "通知",
            "description": "通知デバイス、グループ、ルール、エスカレーション、リマインダー、メッセージテンプレート。"
          },
          "recipes": {
            "title": "レシピ",
            "description": "アラームのリアクション、スケジュールされたアクション、休暇のスケジュール、アラームスケジューラーのショートカット。"
          },
          "devices": {
            "title": "デバイス",
            "description": "通知デバイス(RUBISE App のスマートフォン)、カメラ、アラームセンサー、アラームアクション、イベントソース、ライフサイクルのツール。"
          },
          "mqtt_manager": {
            "title": "MQTTマネージャー",
            "description": "任意の MQTT の公開、コマンド、検出、MQTT で動作するセンサー。"
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "内蔵の RF ペアリング、センサーの認識、確認待ちの一覧、診断、インポート/エクスポート。"
          },
          "esphome_manager": {
            "title": "ESPHomeマネージャー",
            "description": "生成された ESPHome のアラームパネル、キーパッドのインテント、パネル、デバイスの状態。"
          },
          "alarm_card": {
            "title": "アラームカード",
            "description": "スマートアラームカードのセットアップ、リソース、ダッシュボードでの動作、カードの見た目のオプション。"
          },
          "system": {
            "title": "システム",
            "description": "全体の設定、バックアップ/復元、監査ログ、ガイド付きセットアップ、メンテナンスのツール。"
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "有効",
        "disabled": "無効",
        "passwordSet": "管理者のPINコードまたは設定のパスワード",
        "adminPinOnly": "管理者のPINコードのみ"
      },
      "dialog": {
        "title": "設定の変更を承認",
        "description": "設定ロックが有効です。この変更を一度だけ適用するには、管理者のPINコードまたは設定ロックのパスワードを入力してください。",
        "placeholder": "管理者のPINコードまたは設定ロックのパスワード",
        "authorize": "変更を承認",
        "invalidSecret": "その管理者のPINコードまたは設定ロックのパスワードは受け付けられませんでした。",
        "lockedOut": "認証の失敗により、設定の変更は {{seconds}} 秒間ロックされています。"
      },
      "system": {
        "title": "設定ロック",
        "heading": "すべての設定の変更に承認を必須にする",
        "description": "有効にすると、パネルは表示されたままですが、保存、削除、ペアリングの承認、インポート、リセット、セットアップの変更のたびに、管理者のPINコードまたは設定ロックのパスワードが必要になります。これでセッションのロックが解除されることはありません。",
        "passwordStatus": "承認の方法",
        "lastAuthorized": "最後に承認された変更",
        "lockoutUntil": "承認の失敗により、設定の変更は {{time}} までロックされています。",
        "noAuthorizer": "有効にする前に、有効な管理者のPINコードを作成するか、設定ロックのパスワードを設定してください。",
        "enable": "設定ロックを有効にする",
        "disable": "設定ロックを無効にする",
        "setPassword": "設定のパスワードを設定",
        "changePassword": "設定のパスワードを変更",
        "adminPin": "管理者のPINコード",
        "password": "設定のパスワード",
        "confirmPassword": "パスワードの確認",
        "editor": {
          "enable": "管理者のPINコードを入力してください。今後の変更に備えて、設定ロックのパスワードも設定できます。",
          "disable": "設定ロックを無効にするには、管理者のPINコードを入力してください。任意の設定のパスワードだけでは、無効にできません。",
          "change_password": "管理者のPINコードを入力し、新しい設定ロックのパスワードを設定してください。パスワードを空欄にすると、管理者のPINコードのみになります。"
        },
        "errors": {
          "adminPinRequired": "管理者のPINコードを入力してください。",
          "passwordMismatch": "パスワードの確認が一致しません。"
        }
      },
      "lockNow": "今すぐロック",
      "applyMine": "自分の内容を適用",
      "useCurrent": "現在の内容を使用",
      "editHistory": "最近の変更",
      "editingUntil": "{{time}} まで編集のロックが解除されています",
      "runtimeDegraded": "保存しましたが、実行時への適用に失敗しました。",
      "auditPending": "変更は確定されましたが、アクティビティの記録は復旧待ちです。この操作を繰り返さないでください。",
      "setupCodeUnavailable": "リセットはすでに確定されています。そのセットアップコードは再表示できません。必要な場合は、新しいリセットを開始してください。",
      "saving": "保存中…"
    },
    "backup": {
      "title": "バックアップ / 復元",
      "heading": "バックアップ / 復元アシスタント",
      "description": "安全な RUBISE Home Alarm のバックアップをエクスポートし、インポートしたバックアップを検証し、このシステムと比較して、選択したセクションを慎重に復元します。",
      "safety": {
        "title": "安全性",
        "summary": "シークレットは既定で除外されます。設定ロックが有効な場合、復元には設定ロックの承認が必要です。",
        "blocked": "ブロック中: {{blockers}}。",
        "ready": "準備完了: アラームとセキュリティのワークフローはアイドル状態です。"
      },
      "actions": {
        "createBackup": "バックアップを作成",
        "importBackup": "バックアップのインポート / 比較",
        "download": "バックアップをダウンロード",
        "validate": "バックアップを検証",
        "compare": "現在のセットアップと比較",
        "previewRestore": "復元をプレビュー",
        "applyRestore": "復元を適用"
      },
      "export": {
        "scope": "バックアップの範囲",
        "customSectionsHelp": "含める設定のセクションを、正確に選択します。",
        "name": "バックアップ名",
        "note": "メモ(任意)",
        "namePlaceholder": "大きな設定変更の前",
        "notePlaceholder": "このバックアップを作成する理由を入力してください"
      },
      "exportScope": {
        "full": "フルバックアップ",
        "core": "アラームの基本設定",
        "rfBridge": "RF Bridge のみ",
        "notifications": "通知",
        "recipes": "レシピ",
        "sosDuress": "SOS / 強迫",
        "esphomeManager": "ESPHome マネージャー",
        "mqtt": "MQTT",
        "ui": "パネルとカードのUI",
        "custom": "カスタムセクション",
        "auditLog": "設定の監査ログ"
      },
      "exportScopeDescriptions": {
        "full": "機密性の高いシークレットを除いた、対応するすべての設定のセクションを含みます。",
        "core": "ユーザー、認証情報の再リンクのメタデータ、ゾーン、モード、管理対象のセンサー。",
        "rfBridge": "ペアリング済みの RF センサー、ペアリングのメタデータ、RF Bridge の設定。",
        "notifications": "通知デバイス、グループ、ルール、センサーアラート、メッセージテンプレート。",
        "recipes": "アラームリアクション、スケジュール、アクションの対象、スマートアームトリガー。",
        "sosDuress": "SOS / 強迫の設定とソース。",
        "esphomeManager": "ESPHome マネージャーとビルダーの設定。",
        "mqtt": "シークレットを除いた MQTT ブリッジの設定。",
        "ui": "アラームカード、履歴パネル、言語、時計、互換用のUIの設定。",
        "custom": "以下で選択したセクションのみ。",
        "auditLog": "アーカイブされた設定の監査エントリー。選択しない限り、通常のバックアップには含まれません。"
      },
      "sections": {
        "users": "ユーザー",
        "zones": "ゾーン",
        "modes": "モード",
        "sensors": "センサー",
        "sensorAlerts": "センサーアラート",
        "notifications": "通知",
        "notificationTemplates": "通知テンプレート",
        "recipes": "レシピ",
        "smartArmTriggers": "スマートアームトリガー",
        "sosDuress": "SOS / 強迫",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome マネージャー",
        "mqtt": "MQTT",
        "alarmCard": "アラームカード",
        "history": "履歴",
        "system": "システム",
        "auditLog": "設定の監査ログ",
        "deviceCapabilities": "デバイスの機能",
        "mobileApp": "モバイルアプリのメタデータ(再登録が必要)",
        "credentials": "認証情報の再リンクのメタデータ",
        "guidedTest": "ガイド付きアラームテストを実行",
        "escalation": "エスカレーション",
        "resourceLifecycle": "リソースのライフサイクル(削除および復元された項目)"
      },
      "options": {
        "includeHistory": "アクティビティ/履歴の記録を含める",
        "includeSosIncidents": "SOS インシデントのUIの記録を含める",
        "includeRfEvidence": "RF Bridge のエビデンスとペアリングのレビューを含める",
        "includeHashedCredentials": "安全にハッシュ化されたユーザーの PINコードの認証情報を含める",
        "hashedCredentialsWarning": "ハッシュ化されたユーザーの PINコードは、信頼できるシステム間で移行する場合にのみ含めてください。平文の PINコード、設定ロックのパスワード、トークン、生の認証情報は、エクスポートされません。",
        "secretSafety": "ポータブルなバックアップには、PINコードのハッシュ、設定ロックのシークレット、認証情報のハッシュ、トークン、実行時の状態、インシデント、位置情報データは含まれません。認証情報のメタデータは無効の状態で復元され、再リンクが必要です。",
        "includeAuditLog": "設定の監査ログを含める",
        "includeRfDetail": "保持されているペアリングのレビューと RF バーストを追加します。",
        "includeAuditDetail": "伏せ字処理された管理者の設定の監査セクションを追加します。",
        "includeSosDetail": "ポータブルなシークレットのフィルター処理後に、保持されているインシデントの記録を追加します。",
        "includeHistoryDetail": "保持されているアクティビティ、アラームのインシデント、通知の送信、座標を含まない外出の履歴を追加します。"
      },
      "import": {
        "file": "ポータブルなバックアップファイル",
        "fileHelp": "RUBISE の .rubisebackup アーカイブを選択してください。比較の前に、そのマニフェスト、セクション、チェックサム、安全のための上限が検証されます。",
        "pasteJson": "バックアップの JSON を貼り付け",
        "placeholder": "ここにバックアップの JSON を貼り付けてください…"
      },
      "summary": {
        "valid": "バックアップのアーカイブは有効です",
        "invalid": "バックアップのアーカイブに確認が必要です",
        "created": "作成日時: {{time}}",
        "warnings": "警告",
        "errors": "エラー",
        "counts": {
          "users": "ユーザー",
          "zones": "ゾーン",
          "managedSensors": "管理対象のセンサー",
          "rfBridgeSensors": "RF Bridge センサー",
          "notificationDevices": "通知デバイス",
          "notificationRules": "通知ルール",
          "notificationTemplates": "通知テンプレート",
          "recipes": "レシピ",
          "sosSources": "SOS ソース",
          "esphomeDevices": "ESPHome デバイス",
          "auditEntries": "監査エントリー",
          "registeredActionTargets": "登録済みのアクションの対象"
        }
      },
      "compare": {
        "ready": "復元のプレビューの準備ができました",
        "blocked": "復元のプレビューで、ブロックとなる競合が見つかりました",
        "description": "復元を適用する前に、変更されたセクションを確認してください。",
        "diff": "追加 {{added}} · 変更 {{changed}} · 削除 {{removed}}",
        "status": {
          "missing": "欠落",
          "unchanged": "変更なし",
          "changed": "変更あり",
          "added": "追加"
        },
        "revisionBound": "この復元プランは現在の設定に紐づいており、15分後に期限切れになります。"
      },
      "restore": {
        "title": "バックアップを復元",
        "description": "セクションを選択し、変更をプレビューして、適用する前に RESTORE と入力してください。この明示的な確認の後にのみ、復元によって設定が更新されます。",
        "sectionsHelp": "復元するセクションを選択します。バックアップの一部だけが必要な場合は、リスクのあるセクションのチェックを外したままにしてください。",
        "confirmationRequired": "このバックアップを適用する前に、RESTORE と入力してください。",
        "mode": {
          "label": "復元モード",
          "selective": "選択して置き換え",
          "mergeSafe": "安全にマージ",
          "fullReplace": "すべて置き換え"
        },
        "modeDescriptions": {
          "selective": "バックアップから、選択したセクションのみを置き換えます。",
          "mergeSafe": "不足している互換性のある項目を追加し、既知の競合をブロックします。",
          "fullReplace": "選択したセクションを、バックアップに保存されているとおりに置き換えます。"
        },
        "confirm": {
          "label": "確認",
          "placeholder": "RESTORE と入力",
          "description": "誤って復元してしまうのを防ぎます。バックアップアシスタントが、稼働中のアラームの動作を直接変更することはありません。"
        }
      },
      "results": {
        "exportReady": "バックアップのダウンロードの準備ができました。",
        "fileLoaded": "{{name}} を読み込みました。",
        "restoreComplete": "{{count}} 件のセクションの復元が完了しました。",
        "restoreCleanupWarning": "復元は完了しました。一部のフォローアップのストレージ作業に確認が必要です。"
      },
      "errors": {
        "requestFailed": "バックアップのリクエストに失敗しました。",
        "exportMissingBackup": "エクスポートの応答にバックアップが含まれていませんでした。",
        "fileReadFailed": "選択したバックアップファイルを読み取れませんでした。",
        "backupJsonRequired": "バックアップの JSON ファイルを選択するか、貼り付けてください。",
        "invalidJson": "バックアップの JSON が無効です。",
        "noRestoreSections": "復元するセクションを一つ以上選択してください。",
        "archiveRequired": "先に .rubisebackup ファイルを選択してください。",
        "archiveTooLarge": "選択したバックアップが 10 MB の上限を超えています。",
        "previewRequired": "適用する前に、もう一度復元をプレビューしてください。"
      },
      "recovery": {
        "create": "ローカルスナップショットを作成",
        "title": "ローカルの復旧スナップショット",
        "restore": "選択したスナップショットを復元",
        "created": "ローカルの復旧スナップショットを作成しました。",
        "restored": "ローカルの復旧スナップショットを復元しました。",
        "empty": "利用できるローカルの復旧スナップショットはありません。",
        "createConfirmation": "ローカルの復旧スナップショットを作成するには、CREATE と入力してください。",
        "restoreConfirmation": "スナップショットを選択し、RESTORE と入力して復旧してください。",
        "confirmation": "新しいスナップショットには CREATE、選択したスナップショットには RESTORE と入力してください",
        "description": "非公開で、同じインストールのみのスナップショットです。Home Assistant の外に出ることはなく、ダウンロードもできません。"
      }
    },
    "auditLog": {
      "title": "設定の監査ログ",
      "heading": "設定の変更を追跡",
      "description": "RUBISE Home Alarm の設定を誰が、いつ、どの項目について変更したかを確認します。シークレットは常に伏せ字になります。",
      "open": "監査ログを開く",
      "close": "監査ログを閉じる",
      "empty": "現在のフィルターに一致する設定の監査エントリーはありません。",
      "loaded": "監査エントリー {{count}} 件を読み込みました。",
      "exported": "監査ログのエクスポートの準備ができました。",
      "confirmPurge": "選択した保持期間より古い監査エントリーを削除しますか?この操作により、新しい監査エントリーが作成されます。",
      "purged": "監査エントリー {{count}} 件を削除しました。",
      "filters": {
        "category": "カテゴリ",
        "actor": "実行者",
        "dateRange": "期間",
        "search": "検索"
      },
      "actions": {
        "refresh": "更新",
        "export": "エクスポート",
        "exportJson": "JSON をエクスポート",
        "exportCsv": "CSV をエクスポート",
        "purge": "古いエントリーを削除",
        "viewDetails": "詳細を表示",
        "hideDetails": "詳細を非表示"
      },
      "settings": {
        "title": "監査の設定",
        "enabled": "監査ログを有効にする",
        "retentionDays": "保持期間",
        "maxEntries": "最大エントリー数",
        "saved": "監査の設定を保存しました。"
      },
      "retention": {
        "days": "{{days}} 日",
        "forever": "無期限"
      },
      "categories": {
        "users": "ユーザー",
        "modes": "モード",
        "zones": "ゾーン",
        "sensors": "センサー",
        "sensorAlerts": "センサーアラート",
        "notifications": "通知",
        "notificationTemplates": "通知テンプレート",
        "recipes": "レシピ",
        "smartArmTriggers": "スマートアームトリガー",
        "sosDuress": "SOS / 強迫",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome マネージャー",
        "mqtt": "MQTT",
        "alarmCard": "アラームカード",
        "system": "システム",
        "configLock": "設定ロック",
        "backupRestore": "バックアップ / 復元",
        "guidedSetup": "ガイド付きセットアップ",
        "history": "履歴",
        "auditLog": "設定の監査ログ",
        "deviceCapabilityRegistry": "デバイス機能レジストリ",
        "guidedTest": "ガイド付きアラームテストを実行"
      },
      "actor": {
        "system": "システム"
      },
      "details": {
        "action": "アクション",
        "method": "方法",
        "noFieldChanges": "このエントリーには、項目単位の変更が記録されていません。"
      },
      "sensitive": {
        "changed": "変更あり",
        "set": "設定済み",
        "notSet": "未設定"
      },
      "summary": {
        "updated": "設定を更新しました",
        "created": "設定を作成しました",
        "deleted": "設定を削除しました",
        "enabled": "設定を有効にしました",
        "disabled": "設定を無効にしました",
        "restored": "設定を復元しました",
        "exported": "設定をエクスポートしました"
      },
      "errors": {
        "loadFailed": "監査ログを読み込めませんでした。",
        "exportFailed": "監査ログをエクスポートできませんでした。",
        "purgeFailed": "監査ログを削除できませんでした。",
        "settingsFailed": "監査の設定を保存できませんでした。"
      },
      "loaded_one": "監査エントリー {{count}} 件を読み込みました。",
      "purged_one": "監査エントリー {{count}} 件を削除しました。"
    },
    "deviceCapabilities": {
      "title": "デバイス機能レジストリ",
      "description": "制御可能な Home Assistant エンティティを確認し、信頼できるアクションの対象を登録して、アラームのレシピで使うアクションをテストします。",
      "open": "レジストリを開く",
      "refresh": "機能を更新",
      "system": {
        "heading": "アクションの対象を確認",
        "summary": "登録済み {{registered}} 件 · 利用可能 {{available}} 件 · 未テスト {{untested}} 件 · 利用不可 {{unavailable}} 件"
      },
      "summary": {
        "availableEntities": "利用可能なエンティティ",
        "registeredTargets": "登録済みの対象",
        "untestedTargets": "未テストの対象",
        "unavailableTargets": "利用できない対象"
      },
      "sections": {
        "registered": "登録済みのアクションの対象",
        "registeredDescription": "レシピ、スケジュール、アラームリアクションのエディターで RUBISE が提示できる、信頼できる対象です。",
        "available": "利用可能な制御可能エンティティ",
        "availableDescription": "安全なアクションが判明している Home Assistant のエンティティです。不明なドメインでも、手動のサービス呼び出しで使用できます。",
        "manual": "手動の代替手段",
        "manualDescription": "Home Assistant のエンティティを手動で登録するか、カスタムイベントや高度なサービス呼び出しを引き続き使用します。"
      },
      "filters": {
        "search": "検索",
        "domain": "ドメイン",
        "area": "エリア",
        "availableOnly": "利用可能のみ",
        "registeredOnly": "登録済みのみ"
      },
      "actions": {
        "registerTarget": "対象を登録",
        "editTarget": "対象を編集",
        "deleteTarget": "対象を削除",
        "test": "テスト",
        "refresh": "更新"
      },
      "fields": {
        "entity": "エンティティ",
        "friendlyName": "表示名",
        "category": "カテゴリ",
        "preferredAction": "優先するアクション",
        "defaultParameters": "既定のパラメーター",
        "notes": "メモ",
        "lastTested": "最終テスト"
      },
      "capabilities": {
        "turnOn": "オンにする",
        "turnOff": "オフにする",
        "toggle": "切り替え",
        "activate": "有効にする",
        "run": "実行",
        "lock": "施錠",
        "unlock": "解錠",
        "openCover": "開く",
        "closeCover": "閉じる",
        "stopCover": "停止",
        "press": "押す",
        "volumeSet": "音量を設定",
        "manualService": "手動のサービス呼び出し"
      },
      "capabilityDescriptions": {
        "turn_on": "エンティティをオンにします。",
        "turn_off": "エンティティをオフにします。",
        "toggle": "エンティティの状態を切り替えます。",
        "activate_scene": "シーンを有効にします。",
        "run_script": "スクリプトを実行します。",
        "lock": "ロックのエンティティを施錠します。",
        "unlock": "ロックのエンティティを解錠します。",
        "open_cover": "カバーを開きます。",
        "close_cover": "カバーを閉じます。",
        "stop_cover": "カバーの動きを停止します。",
        "press_button": "ボタンのエンティティを押します。",
        "volume_set": "メディアプレーヤーの音量を設定します。",
        "manual_service": "高度な Home Assistant のサービス呼び出しを使用します。"
      },
      "parameters": {
        "brightness": "明るさ",
        "brightnessPct": "明るさ",
        "transition": "トランジション",
        "duration": "継続時間",
        "tone": "音",
        "volume": "音量"
      },
      "status": {
        "available": "利用可能",
        "unavailable": "利用不可",
        "unknown": "不明"
      },
      "warnings": {
        "entityUnavailable": "エンティティが利用できません",
        "entityMissing": "エンティティがありません",
        "unsupportedAction": "未対応のアクション",
        "unknownCapability": "不明な機能",
        "untestedTarget": "未テストの対象",
        "securitySensitiveAction": "セキュリティ上重要なアクション",
        "loudActionRequiresConfirmation": "大きな音が出るアクション",
        "manualServiceUsed": "手動のサービス"
      },
      "test": {
        "title": "アクションの対象をテスト",
        "warningSiren": "サイレンや大きな音の出るデバイスが作動する可能性があります。続行しますか?",
        "warningUnlock": "解錠はセキュリティ上重要な操作であり、アラームのオートメーションには推奨されません。",
        "confirmRisky": "このアクションは、大きな音が出たり、セキュリティ上重要だったりする可能性があります。続行しますか?",
        "testing": "テスト中…",
        "success": "テストに成功しました",
        "failed": "テストに失敗しました"
      }
    },
    "escalation": {
      "title": "エスカレーション",
      "description": "アラームまたはSOSのインシデントが未解決のままの場合に、追加の通知を設定します。既定の通知先には、従来どおりすぐに通知されます。エスカレーションの通知先には、遅延の後にのみ連絡されます。",
      "enabled": "エスカレーションを有効にする",
      "delayValue": "遅延 {{seconds}}秒",
      "delay": {
        "label": "エスカレーションまでの時間",
        "default": "既定は600秒(10分)です。最小は60秒です。"
      },
      "targets": "エスカレーションの通知先",
      "targetsHelp": "エスカレーション時にのみ連絡する、追加の通知グループまたは個別のデバイスを選びます。",
      "targetCount": "通知先 {{count}}件",
      "groups": "通知グループ",
      "devices": "個別のデバイス",
      "severity": "重要度",
      "fireEvent": "Home Assistant のイベントを発行",
      "eventName": "イベント名",
      "eventHelp": "上級のオートメーションは、この Home Assistant のイベントを待ち受けられます。",
      "stopWhenAcknowledged": "確認されたら停止",
      "alarm": {
        "title": "アラームのエスカレーション",
        "description": "遅延の後もアラームが作動したままの場合に、エスカレーションします。",
        "flowHelp": "通常のアラームの通知先には、すぐに通知されます。エスカレーションの通知先には、遅延の後もアラームが継続している場合にのみ通知されます。"
      },
      "sos": {
        "title": "SOS / 強迫のエスカレーション",
        "description": "遅延の後もSOSまたは強迫のインシデントが継続している場合に、エスカレーションします。",
        "flowHelp": "通常のSOSの通知先には、すぐに通知されます。エスカレーションの通知先には、遅延の後もインシデントが継続している場合にのみ通知されます。"
      },
      "repeat": {
        "enabled": "エスカレーションを繰り返す",
        "interval": "繰り返しの間隔",
        "maxRepeats": "最大繰り返し回数",
        "maxRepeatsHelp": "0は、アラームまたはインシデントが解決されるまで繰り返すことを意味します。"
      },
      "warning": {
        "title": "エスカレーションは慎重に使ってください",
        "body": "アラームまたはSOSのインシデントが未解決のままの場合、エスカレーションによって、追加の人への通知や外部のオートメーションの作動が行われることがあります。ワークフローをテストし、受信者がメッセージの意味を理解していることを確認してください。",
        "silentDuress": "サイレント強迫をエスカレーションすると、緊急状態がより多くの受信者やオートメーションに知られる可能性があります。信頼できる通知先にのみエスカレーションしてください。",
        "autoReset": "次のモードでは遅延が終わる前にアラームがリセットされるため、エスカレーションされません: {modes}。遅延を短くするか、これらのモードで「時間経過後に自動リセット」をオフにしてください。"
      },
      "test": {
        "alarmNotification": "アラームのエスカレーション通知をテスト",
        "sosNotification": "SOSのエスカレーション通知をテスト",
        "event": "テスト用のエスカレーションイベントを発行",
        "success": "エスカレーションのテストを送信しました。",
        "failed": "エスカレーションのテストに失敗しました。"
      },
      "history": {
        "alarmScheduled": "アラームのエスカレーションを予約しました",
        "alarmCancelled": "アラームのエスカレーションをキャンセルしました",
        "alarmSent": "アラームのエスカレーションを送信しました",
        "sosScheduled": "SOSのエスカレーションを予約しました",
        "sosCancelled": "SOSのエスカレーションをキャンセルしました",
        "sosSent": "SOSのエスカレーションを送信しました"
      },
      "events": {
        "alarmEscalated": "アラームがエスカレーションされました",
        "sosEscalated": "SOSがエスカレーションされました"
      },
      "errors": {
        "noTargets": "エスカレーションの通知先を選ぶか、Home Assistant のイベントを有効にしてください。",
        "invalidDelay": "エスカレーションの遅延は60秒以上にしてください。",
        "targetMissing": "エスカレーションの通知先が1つ以上存在しなくなりました。"
      },
      "targetCount_one": "通知先 {{count}}件",
      "people": "ユーザー"
    },
    "settingsSave": {
      "saved": "保存しました",
      "unsaved": "未保存の変更 {{count}}件",
      "saving": "保存中...",
      "discard": "破棄",
      "retry": "再試行",
      "failed": "保存に失敗しました",
      "failedWithReason": "保存に失敗しました: {{reason}}",
      "configLockRequired": "ロック解除が必要",
      "conflict": "設定が別の場所で変更されました。更新して内容を確認してから保存してください。",
      "partialFailure": "一部の設定を保存できませんでした。",
      "reloaded": "設定を保存し、更新しました。",
      "noPendingChanges": "保留中の変更はありません",
      "discardConfirm": "未保存の変更 {{count}}件を破棄しますか?",
      "leaveConfirm": "保存済みと確認されていない変更があります。このまま離れますか?"
    },
    "activityCoalescing": {
      "system": {
        "title": "アクティビティと履歴",
        "description": "繰り返される PIR またはモーションのバーストを、概要、履歴、スマートアラームカードで、読みやすい1つのアクティビティセッションにまとめます。RF Bridge の生の診断と、アラーム作動の判定には影響しません。",
        "enabled": {
          "label": "繰り返しのモーションアクティビティをまとめる",
          "description": "有効にすると、同じセンサーからの繰り返しのモーションイベントが、重複した多数の行ではなく、1つの短いセッションとして表示されます。"
        },
        "viewMode": {
          "label": "既定のアクティビティ表示",
          "description": "グループ表示では、通常の履歴が読みやすく保たれます。生の表示は、アクティビティAPIで view=raw を指定すれば引き続き利用できます。"
        }
      },
      "viewModes": {
        "grouped": "グループ化したセッション",
        "raw": "生のイベント"
      },
      "types": {
        "pir": "PIRモーション",
        "motion": "モーション",
        "door": "ドア",
        "contact": "接点",
        "window": "窓",
        "generic": "一般的なアクティビティ"
      },
      "typeHelp": {
        "pir": "一般的な PIR バースト向けに、既定で有効です。",
        "motion": "モーション系のイベント向けに、既定で有効です。",
        "door": "開閉の履歴を正確に保つため、既定で無効です。",
        "contact": "接点の遷移を正確に保つため、既定で無効です。",
        "window": "窓の開閉の履歴を正確に保つため、既定で無効です。",
        "generic": "不明または混在したアクティビティ向けに、既定で無効です。"
      },
      "fields": {
        "gapSeconds": "新しいセッションを開始するまでの時間",
        "gapSecondsHelp": "同じセンサーがこの秒数の後にもう一度報告した場合、新しいアクティビティの行として表示します。",
        "maxSessionSeconds": "グループ化するセッションの最大時間",
        "maxSessionSecondsHelp": "1つにまとめたセッションが対象にできる最長の時間です。これを超えると、以降のイベントで新しいセッションが始まります。"
      },
      "sensor": {
        "title": "アクティビティのまとめ",
        "description": "このセンサーのみ、アクティビティのグループ化を上書きします。アラームの作動には、引き続き最初のイベントがすぐに使われます。",
        "modes": {
          "default": "システムの既定を使う",
          "enabled": "このセンサーを常にグループ化",
          "disabled": "このセンサーを一切グループ化しない"
        }
      },
      "card": {
        "repeatCount": "{{count}}件のイベント",
        "repeatCount_one": "{{count}}件のイベント"
      },
      "history": {
        "session": "アクティビティセッション",
        "sessionSummary": "{{seconds}}秒間の生のイベント {{count}}件",
        "started": "開始",
        "ended": "終了"
      },
      "defaults": {
        "title": "既定のグループ化ポリシー",
        "description": "このタイミングは、既定のポリシーを使うように設定されたすべてのアクティビティの種類に使われます。"
      },
      "overrides": {
        "title": "センサーの種類ごとのポリシー",
        "description": "グループ化するアクティビティの種類を選びます。タイミングを個別に設定する必要がある種類のみ、行を開いてください。",
        "effectiveTiming": "間隔 {{gap}}秒 · 最大 {{max}}秒"
      },
      "status": {
        "enabled": "有効",
        "disabled": "無効",
        "default": "既定を使用",
        "custom": "カスタムのタイミング"
      },
      "override": {
        "edit": "編集",
        "close": "閉じる",
        "done": "完了",
        "reset": "既定にリセット",
        "policy": "ポリシー",
        "defaultDescription": "この種類は、全体の既定を使います: 新しいセッションの開始まで{{gap}}秒、セッションの最大継続時間は{{max}}秒です。",
        "disabledDescription": "このアクティビティの種類は、そのまま記録され、グループ化されません。",
        "modes": {
          "default": "既定を使用",
          "custom": "カスタム",
          "disabled": "無効"
        }
      }
    },
    "help": {
      "shared": {
        "on": "オン",
        "off": "オフ",
        "action": "? ヘルプ",
        "open": {
          "sos": "SOS / 強迫を開く",
          "mqtt_manager": "MQTTマネージャーを開く",
          "zones": "ゾーンを開く",
          "modes": "モードを開く",
          "system": "システムを開く",
          "devices": "デバイスを開く",
          "sensors": "センサーを開く",
          "alarm_card": "アラームカードを開く",
          "esphome_manager": "ESPHomeマネージャーを開く",
          "notifications": "通知を開く"
        },
        "close": "ヘルプを閉じる",
        "contents": "ヘルプの目次",
        "related": "関連する設定",
        "currentSnapshot": "現在の設定の概要",
        "readOnly": "このガイドは読み取り専用です。開いても設定の変更が送信されたり遅れたりすることはありません。"
      },
      "users": {
        "snapshot": {
          "total": "ユーザー",
          "lockout": "PINコードのロックアウト",
          "enabled": "有効なユーザー",
          "temporary": "一時アクセスのスケジュール"
        },
        "title": "ユーザーのヘルプ",
        "sections": {
          "troubleshooting": {
            "title": "トラブルシューティング",
            "bullet1": "PINコードが拒否される:正しいユーザーのPINコード、一時アクセスの期間、現在のロックアウトの状態を確認します。",
            "bullet3": "指紋または RFID が見つからない:管理対象の ESPHome デバイスと登録サービスが利用できることを確認します。",
            "body": "アクセスが拒否されたら、アカウント、スケジュール、ロール、認証情報、リーダー、ロックアウトの状態の順に確認してください。",
            "bullet5": "予期しないアクセス:まずそのユーザーを無効にし、再度有効にする前に、各認証情報と最近のアクティビティを確認します。",
            "bullet2": "タグが無視される:登録が完了していて、エイリアスが有効で、設定したリーダーが保持されていないスキャンを受信したことを確認します。",
            "bullet4": "識別後に操作が拒否される:認証情報は有効でしたが、ユーザーのロールまたは許可操作のポリシーで、要求された操作が許可されていません。"
          },
          "testing": {
            "title": "アクセスを安全にテストする",
            "bullet1": "ユーザーが有効で、一時アクセスの状態が「有効」または「無制限」であることを確認します。",
            "bullet4": "継続して使う予定のないテスト用の認証情報は、検証後に取り消してください。",
            "bullet2": "リスクの低いテスト用モードで警戒し、ロールで許可されている場合に、想定のユーザーが解除できることを確認します。",
            "bullet3": "認証情報は1つずつテストし、解決された識別をユーザーのアクティビティまたは診断で確認します。",
            "warning": "ロックアウト、強迫、SOS の動作は、緊急通知を受け取る可能性のある他の人に知らせずにテストしないでください。",
            "body": "新しいユーザーと認証情報のテストは、アラームが解除されていて、管理者が制御できる別の解除手段が使える状態で行ってください。"
          },
          "roles": {
            "title": "ロールと権限",
            "bullet2": "ユーザー:承認された RUBISE の操作経路から、警戒と解除ができます。",
            "body": "管理者、ユーザー、ゲストのロールは、意図的に異なる権限を持ちます。管理者プロファイルはすべての設定を変更でき、アプリから設定を開けます。日常の利用には、ユーザープロファイルを割り当ててください。",
            "warning": "その人の通常の使い方を満たす中で、最も権限の低いロールを選んでください。",
            "bullet1": "管理者:警戒、解除、PINコードの変更、保護されたタイミング設定の構成ができます。",
            "bullet3": "ゲスト:警戒のみ可能です。今後、明示的なポリシーでロールや実装が変更されない限り、ゲストは解除できません。",
            "example": "例:通常アラームを操作する世帯のメンバーには「ユーザー」を使います。物件の施錠だけを行う短期の訪問者には「ゲスト」を使えます。"
          },
          "examples": {
            "title": "一般的な設定パターン",
            "bullet3": "短期の訪問:ゲストロールと、期間を区切った一時アクセス。",
            "body": "アクセスは、デバイスではなく、人と責任を中心に組み立ててください。",
            "bullet1": "主な居住者:ユーザーロール、固有のPINコード、必要に応じて個人用のタグまたは指紋。",
            "bullet2": "システムの管理担当者:管理者ロールで、強力なPINコードは保護された設定にのみ使います。",
            "bullet4": "タグの紛失:そのエイリアスを取り消すか削除し、ユーザーのPINコードを変えずに代わりを登録します。",
            "example": "認証情報を1つ紛失した場合は、その人のすべてのアクセスを止める必要がない限り、その認証情報だけを削除してください。"
          },
          "temporary": {
            "title": "一時的・期限付きのアクセス",
            "bullet2": "一時アクセスを有効にする場合は、終了時刻が必須です。",
            "bullet3": "開始、期限前、期限切れの各通知は任意で、通常の通知ルーティングを使います。",
            "bullet1": "時刻は安全に保存され、設定された Home Assistant のタイムゾーンと RUBISE の時計形式で表示されます。",
            "example": "例:訪問の予定の前にアクセスが始まり、その直後に期限が切れるゲストを作成します。期間中に認証情報をテストしてください。",
            "body": "一時アクセスは、別のアラームエンジンを作らずに、ユーザーに開始と終了の期間を加えます。期間前はアクセスがスケジュール済みの状態、期間中は認証情報が通常どおり使え、期間後は認可が拒否されます。"
          },
          "overview": {
            "title": "ユーザーと認可の仕組み",
            "bullet1": "活動記録とアクセスの判断が分かりやすいよう、1人につき1ユーザーを作成してください。",
            "bullet3": "保護されたユーザー設定の変更には、既存の設定ロックのポリシーが適用されます。",
            "bullet2": "分かりやすい名前を付けてかまいませんが、PINコードや生の認証情報の値を名前やラベルに入れないでください。",
            "body2": "ユーザーを無効にすると、そのユーザーに関連付けられたすべての認証情報が拒否されます。認証情報が、所有者より多くの権限を与えることはありません。",
            "body": "RUBISE のユーザーは、1人の人物またはアクセスの識別を表します。ロールが許可されるアラーム操作を定め、PINコード、タグ、RFID 認証情報、指紋のそれぞれが、どのユーザーが操作を要求しているかを証明します。"
          },
          "lockout": {
            "title": "PINコードのロックアウトと失敗回数",
            "bullet3": "認証情報リーダーによる拒否は、PINコードの失敗の集計とは別に扱われます。",
            "bullet1": "PINコード認証に成功すると、蓄積されたロックアウトのエスカレーション状態がリセットされます。",
            "bullet2": "空欄や無効な数値の設定は、保存済みの値を黙って置き換えるのではなく、拒否されます。",
            "warning": "テストを楽にするためだけに、ロックアウトを無効にしないでください。専用のテストユーザーを使い、保存したPINコードを確認してください。",
            "body": "PINコードのロックアウトは、誤ったPINコードの繰り返しを遅らせます。設定した失敗回数のしきい値を超えると、RUBISE は最初の期間だけPINコード認証をブロックします。以降のロックアウトは、エスカレーションの倍率に従って長くなります。"
          },
          "credentials": {
            "title": "PINコード、タグ、RFID、指紋",
            "bullet2": "RFID と指紋の登録は、対応している場合、選択した管理対象の ESPHome パネルを使います。",
            "warning": "新しい認証情報を受け入れる前に、登録パネルに表示されているリーダーとユーザーを確認してください。",
            "bullet1": "タグの登録には、想定されたリーダーと、確認前の一致する検証スキャンが必要です。",
            "bullet3": "認証情報を1つ無効にしたり取り消したりしても、ユーザーや他の認証情報が自動的に無効になることはありません。",
            "bullet4": "不明なリーダー、不明な認証情報、拒否された保持 MQTT スキャンは、PINコードの失敗回数に数えられません。",
            "example": "例:1人のユーザーが、キーパッド用のPINコードと、壁面リーダー用のタグのエイリアスを持てます。どちらも同じ権限とユーザーのアクティビティ識別に解決されます。",
            "body": "PINコードは RUBISE が検証し、保存後は表示されません。タグとハードウェアの認証情報は、生の値を公開せず、保護された識別またはマスクされたエイリアスとして保存されます。"
          }
        },
        "intro": "ロール、PINコード、一時的なアクセス、人を RUBISE Home Alarm に識別させる認証情報について説明します。",
        "safetyNote": "認証情報はアラームの操作を許可します。アクセスを止めたいときは、アカウントまたは認証情報を直ちに無効にしてください。管理者のPINコードを共有しないでください。"
      },
      "modes": {
        "title": "モードのヘルプ",
        "snapshot": {
          "zones": "名前付きゾーン",
          "enabled": "有効なモード",
          "sensors": "既知のセンサー",
          "total": "対応モード"
        },
        "sections": {
          "troubleshooting": {
            "title": "トラブルシューティング",
            "bullet3": "遅延が想定と違う:モード全体の入場遅延より先に、ゾーンごとの上書きを確認します。",
            "bullet5": "新しいゾーンが予期せずアクティブになった:影響を受ける各モードで、明示的なゾーン設定を保存します。",
            "body": "モードの動作が想定と違う場合は、センサー、ゾーン、除外、タイミングの各層を比べてください。",
            "bullet4": "アラームが予期せずリセットされた:自動トリガーリセットが有効かどうか、およびその作動時間を確認します。",
            "bullet1": "モードが表示されない:有効であることを確認してください。非表示の無効なモードは、UI の設定で除外されている場合もあります。",
            "bullet2": "センサーが作動しなかった:センサーが有効で、アラートのみではなく、除外されておらず、アクティブなゾーンにあることを確認します。"
          },
          "testing": {
            "title": "モードを安全にテストする",
            "bullet4": "入場遅延中に解除し、その後に「作動中」のイベントが続かないことを確認します。",
            "bullet1": "モードが有効であることを確認し、その退場、入場、ゾーンごとの遅延を控えておきます。",
            "warning": "音を出さないテストが必要な場合は、世帯のメンバーに知らせ、サイレンのアクションを無効にしてください。",
            "body": "通知と既知の解除用の認証情報を使える状態で、管理されたウォークスルーを行ってください。",
            "bullet2": "モードで警戒し、保護状態が表示される前に、「警戒開始中」のカウントダウンが終わることを確認します。",
            "bullet3": "アクティブな各ゾーンのセンサーを1つずつ作動させ、想定どおりの「保留中」または「作動中」になることを確認します。",
            "bullet5": "アラーム履歴と通知履歴で、入場遅延とトリガーのライフサイクルのイベントが別々になっていることを確認します。"
          },
          "overview": {
            "title": "警戒モードで制御されること",
            "bullet1": "無効なモードは設定が残りますが、新しい警戒への移行は開始できません。",
            "bullet3": "すでに警戒中のアラームは、別のモードを選ぶ前に解除する必要があります。",
            "bullet2": "退場遅延が0なら即座に警戒します。正の値なら、まず「警戒開始中」の状態になります。",
            "body2": "表示ラベルをカスタマイズしても、固定の技術的なモードキーは変わらないため、自動化や保存済みの参照との互換性は保たれます。",
            "body": "警戒モードは、保存された保護ポリシーです。モードを使えるかどうか、表示ラベル、参加するゾーン、除外するセンサー、退場、入場、トリガーのタイミングの動作を制御します。"
          },
          "zones": {
            "title": "ゾーンとセンサー除外",
            "bullet4": "センサーを除外すると、そのモードでは、アクティブなゾーンよりも除外が優先されます。",
            "bullet3": "ゾーンを無効にすると、そのメンバーのセンサーは、そのモードで作動しなくなります。",
            "bullet2": "「未割り当て」は、名前付きゾーンに属さないセンサー用の、実際のポリシーグループです。",
            "bullet1": "古いモード設定にまだ保存されていないゾーンは、既定でアクティブとして扱われます。",
            "warning": "ゾーンの追加、移動、名前変更、削除の後は、有効なすべてのモードを開き、ゾーンのメンバーと遅延を確認してください。",
            "body": "ゾーンは広い保護グループです。センサー除外は、1つのモード内の限定的な例外です。通常の構成にはゾーンを使い、センサーごとの意図した違いにのみ除外を使ってください。"
          },
          "examples": {
            "title": "モードの例とエッジケース",
            "bullet3": "夜間:選択した1階のモーションセンサーを除外し、外部の開口部はアクティブのままにします。",
            "bullet1": "在宅:出入口と外周がアクティブ、屋内のモーションは非アクティブ、玄関ドアは遅延あり。",
            "bullet2": "外出:出入口、外周、屋内がアクティブで、安全に外出できる十分な退場時間を確保します。",
            "body": "モードが別のモードを継承すると考えず、それぞれ独立したチェックリストとして扱ってください。",
            "bullet4": "警戒時にセンサーが開いている:通常の警戒時の検証により、現在のポリシーに従って、警戒がブロックされるか、状況が報告される場合があります。",
            "example": "新しいゾーンに移したセンサーは、そのゾーンの保存済み設定がまだないモードで、アクティブになることがあります。以前のゾーンの割り当てに頼らず、モードを見直してください。"
          },
          "evaluation": {
            "title": "センサーイベントの評価方法",
            "bullet2": "モードの除外に登録されたセンサーは、そのモードでは無視されます。",
            "bullet1": "管理対象センサーが有効で、アラーム作動の対象になっている必要があります。",
            "bullet5": "重複したイベントや後から来たイベントが、正規のアラーム状態のルールを回避することはできません。",
            "bullet3": "センサーの名前付きゾーン(ない場合は「未割り当て」)が、そのモードでアクティブである必要があります。",
            "bullet4": "ゾーンのタイミングの上書きが適用されます。ない場合は、モードのトリガータイプと入場遅延が使われます。",
            "body": "RUBISE は、入場遅延またはトリガーを開始する前に、管理対象センサーのイベントを決まった順序で評価します。",
            "example": "例:有効な「玄関」ゾーンがアクティブで、30秒のカスタムゾーン遅延が設定されている場合、モードの既定が即時であっても、有効なドアセンサーは30秒間「保留中」になります。"
          },
          "settings": {
            "title": "ラベル、遅延、トリガーの動作",
            "bullet1": "即時トリガーの動作では、対象のゾーンに入場の警告がありません。",
            "bullet3": "自動リセットがオフの場合、「作動中」は、認可された解除があるまで続きます。",
            "bullet4": "ゾーンごとのタイミングには、モードの既定値、強制的な即時動作、カスタムの遅延を使えます。",
            "bullet2": "入場遅延の動作では、まず「保留中」になり、時間内に解除されなかった場合のみ作動します。",
            "warning": "入場遅延が短いと、対応する時間が減ります。遅延が長いと、アラームが完全に作動するまでの猶予が増えます。",
            "body": "退場遅延は、警戒が待機する時間を制御します。入場遅延は、保護対象のイベントがトリガーになるまでの警告期間を制御します。作動時間は、自動トリガーリセットが有効な場合にのみ適用されます。"
          },
          "types": {
            "title": "在宅、外出、夜間、休暇、カスタムバイパス",
            "bullet3": "夜間警戒は、就寝エリアと夜間の入場の動作に合わせて調整できます。",
            "warning": "モード名はあくまで目安です。各モードカードに表示されるアクティブなゾーンを確認してください。",
            "bullet4": "休暇警戒は、無人の物件に対して、より厳格または長時間の保護を使えます。",
            "bullet1": "在宅警戒は、人が屋内にいる間、通常は出入口と外周のセンサーを保護します。",
            "bullet5": "カスタムバイパス警戒は、追加の明示的なポリシーであり、自動的な一時的例外ではありません。",
            "bullet2": "外出警戒は、通常は出入口と外周のセンサーに加え、屋内のモーションセンサーも含みます。",
            "body": "RUBISE は、在宅警戒、外出警戒、夜間警戒、休暇警戒、カスタムバイパス警戒の5つの固定モードに対応します。名前は想定される用途を表しますが、実際の保護内容は、保存したゾーンとタイミングの設定で決まります。"
          }
        },
        "intro": "警戒モードごとに、アラームが作動する前に、ゾーン、遅延、センサー除外がどう選ばれるかを説明します。",
        "safetyNote": "モードを変更すると、今後の警戒とトリガーの判断に影響します。解除中に変更をテストし、保護対象のすべての出入口を確認してから頼りにしてください。"
      },
      "zones": {
        "title": "ゾーンのヘルプ",
        "snapshot": {
          "named": "名前付きゾーン",
          "empty": "空のゾーン",
          "assigned": "割り当て済みのセンサー",
          "unassigned": "未割り当てのセンサー"
        },
        "sections": {
          "overview": {
            "title": "ゾーンでできること",
            "bullet2": "デバイスの計画中や交換中は、ゾーンを空にしておくことができます。",
            "bullet3": "センサーアラートとアラート専用ソースは、通常のゾーンの作動の評価とは別です。",
            "body2": "ゾーン名は人のためのものです。既存のゾーンの名前を変更しても、RUBISEは安定した内部のゾーンキーを保持します。",
            "bullet1": "「玄関」、「外周」、「室内」、フロアやエリアなど、保護の動作に合ったゾーンを使ってください。",
            "body": "ゾーンは管理対象のアラームセンサーをまとめ、各モードがそのグループを有効にして、1つのタイミングポリシーを適用できるようにします。センサーは複数の名前付きゾーンに所属できます。"
          },
          "troubleshooting": {
            "title": "トラブルシューティング",
            "bullet1": "センサーが見つからない場合: 割り当てる前に、センサーに登録されていて有効であることを確認します。",
            "bullet5": "名前が重複して見える場合: メンバーを変更する前に、センサーで管理対象センサーのIDを比較します。",
            "bullet3": "削除したゾーンがモードの概要にまだ影響している場合: モードを開いて保存し、古いタイミングの参照を削除または置き換えます。",
            "bullet4": "保護されていないはずのときにセンサーが作動する場合: 移動先のゾーンまたは「未割り当て」のポリシーと、モードの除外を確認します。",
            "bullet2": "センサーが複数のポリシーに現れる場合: 通常ゾーンのメンバーをすべてと、現在のモードで有効なゾーンを確認します。",
            "body": "センサーが誤ったポリシーになっている場合は、まず管理対象センサーのIDを確認し、それを含むすべての通常ゾーンを見直してから、そのうちどのゾーンがモードで有効かを確認してください。"
          },
          "unassigned": {
            "title": "未割り当てのセンサー",
            "bullet1": "各モードで、「未割り当て」を保護するか無視するかを個別に設定できます。",
            "bullet2": "名前付きゾーンを削除すると、他のゾーンに属さないセンサーは自動的に「未割り当て」に移ります。",
            "bullet3": "新しいセンサーは、名前付きゾーンに意図的に配置するまで「未割り当て」のままです。",
            "warning": "未割り当てのセンサーが無視されると決めつけないでください。デフォルトのモードポリシーでは、「未割り当て」が保護される場合があります。",
            "body": "「未割り当て」は、どの名前付きゾーンにも属さない管理対象センサーを計算してまとめたグループです。名前の変更や削除ができる、保存されたゾーンではありません。"
          },
          "testing": {
            "title": "ゾーンの変更を安全にテストする",
            "bullet1": "各ゾーンを展開し、想定どおりのセンサーが含まれていることを確認します。",
            "bullet3": "有効なすべてのモードを開き、有効なゾーンとゾーンごとの遅延を確認します。",
            "bullet2": "削除や不完全な編集で移動したセンサーがないか、「未割り当て」の一覧を確認します。",
            "bullet4": "管理されたテスト用のモードで警戒し、変更した各ゾーンの代表的なセンサーを1つずつ動作させます。",
            "bullet5": "想定どおりの入場遅延または即時作動を確認してから、権限のある認証情報で解除します。",
            "body": "ゾーンを編集した後は、通常どおり警戒する前に、ゾーンのページとモードのページの両方で、結果のポリシーを確認してください。"
          },
          "membership": {
            "title": "追加、名前の変更、移動、削除",
            "bullet3": "削除すると名前付きゾーンがなくなります。他のゾーンに属さないセンサーは「未割り当て」になります。",
            "bullet1": "名前を変更しても、既存の内部のゾーンキーとセンサーのメンバーは保たれます。",
            "bullet4": "ゾーンを削除しても、そのセンサーやアクティビティ履歴は削除されません。",
            "bullet2": "センサーを移動すると、今後のイベントに適用されるゾーンのポリシーとゾーンごとの遅延が変わります。",
            "warning": "現在の削除では、保存されているすべてのモードの遅延の参照が自動的には書き換えられません。削除後に、影響を受けるモードを確認して保存してください。",
            "body": "ゾーンの追加や編集では、そのゾーンに含めるセンサーを決めます。選択したセンサーは、所属している他の名前付きゾーンにもそのまま残ります。"
          },
          "modeImpact": {
            "title": "ゾーンの変更がモードに与える影響",
            "bullet3": "名前を変更したゾーンは、内部キーが変わらないため、ポリシーを保ちます。",
            "bullet2": "古いモード設定に明示的な指定がない新規作成のゾーンは、有効として扱われます。",
            "bullet4": "削除したゾーンはゾーンのUIから消え、他のゾーンに属さないセンサーは「未割り当て」のポリシーに従います。",
            "bullet1": "別のゾーンに移動したセンサーは、すぐに移動先のゾーンのモードポリシーに従います。",
            "example": "例: 室内のモーションセンサーを「玄関」に移すと、「玄関」に遅延付きの上書きがある場合、外出中モードでそのセンサーに入場遅延が適用されることがあります。",
            "body": "モードは、有効なゾーンの選択と任意の遅延を、安定したゾーンキーで保存します。そのため、メンバーを変更すると、モードのカード自体を変えなくても保護が変わることがあります。"
          },
          "behavior": {
            "title": "常時有効と2センサーによる確認",
            "body": "各ゾーンには、ゾーンのダイアログの「ゾーンの動作」に、2つの任意の動作があります。",
            "bullet1": "常時有効(24時間): そのゾーンのセンサーは、解除中や退場遅延・入場遅延の間を含むすべての状態で、即座にアラームを作動させます。モード、除外、開いているセンサーのバイパスでは、これを止められません。",
            "bullet2": "サイレンを鳴らす必要があるガス、水、改ざんのセンサーには、「常時有効」を使ってください。使わない場合、これらのセンサーは、アラームが解除されている間はセンサーアラートを送るだけです。",
            "bullet3": "2つ目のセンサーが必要: 1回の検知だけでは作動しません。同じゾーンの別のセンサーも、時間枠(10〜600秒)内に検知する必要があります。確認されなかった検知は、履歴に記録されるだけです。",
            "bullet4": "確認には2つ以上のセンサーが必要で、「常時有効」とは併用できません。確認のないゾーンにも属しているセンサーは、引き続き単独で作動します。",
            "warning": "「常時有効」のゾーンは、在宅中や解除中でも、昼夜を問わず作動します。確認ゾーンにあるドアの開閉センサー1つだけで、アラームが作動することはありません。"
          },
          "examples": {
            "title": "実用的な構成と特殊なケース",
            "bullet1": "玄関: 通常の出入りに使うドア。多くの場合、入場遅延があります。",
            "bullet2": "外周: 即時に作動してよい窓や外部の開口部。",
            "bullet3": "室内: 外出中は有効、在宅中は無効にすることが多いモーションセンサー。",
            "bullet4": "未割り当て: 一時的な置き場です。すべてのモードで確認する必要があります。",
            "body": "同じポリシーの多数の部屋よりも、動作に着目した少数のゾーンを優先してください。",
            "example": "1つの窓だけ外周の他と動作を変えたい場合は、モードのセンサー除外を使うか、その違いが意図的で、維持されるときにだけ、別のゾーンを使ってください。"
          }
        },
        "intro": "管理対象のセンサーを名前付きの保護グループに整理し、ゾーンの変更が警戒モードにどう影響するかを理解します。",
        "safetyNote": "ゾーンはアラームの判断を整理するものです。センサーの有効化、モードの除外、モードごとのタイミングの代わりにはなりません。",
        "modeReviewWarning": "重要: ゾーンのメンバー、名前、削除を変更した後は、有効なすべてのモードを確認してください。新規または未割り当てのゾーンのポリシーはデフォルトで有効な場合があり、削除したゾーンのタイミング参照は、モードを更新するまで保存されたモードデータに残ることがあります。"
      },
      "sensorAlerts": {
        "severity": {
          "info": "情報",
          "warning": "警告",
          "critical": "重大",
          "emergency": "緊急"
        },
        "snapshot": {
          "total": "ルール",
          "enabled": "有効なルール",
          "recent": "最近のアラート",
          "disabled": "無効なルール",
          "scheduled": "スケジュール済みのルール",
          "severity": "既定の重要度"
        },
        "related": {
          "rules": "ルールを開く",
          "zones": "ゾーンを開く",
          "sensors": "センサーを開く",
          "recent": "最近のアラートを開く",
          "notifications": "通知を開く",
          "messageEditor": "メッセージエディターを開く",
          "history": "通知履歴を開く",
          "settings": "センサーアラートの設定を開く"
        },
        "sections": {
          "tutorials": {
            "title": "12. チュートリアル",
            "bullet1": "テストが通知履歴に表示されることを確認します。",
            "bullet3": "再通知間隔内にもう一度動作させ、2回目のアラートが送信されないことを確認します。",
            "bullet4": "短い一時的なスケジュールの時間帯を使って、内側と外側の動作を確認します。",
            "bullet2": "実際の動作が、通知履歴と最近のアラートの両方に表示されることを確認します。",
            "example": "郵便受けの開閉センサーの場合は、そのセンサーをソースに選び、重要度は情報、「常時」、個人用デバイス1台を選び、通知の消去はオフにします。",
            "body": "まず、リスクの低いソース1つと、既知のデバイス1つから始めます。再通知間隔を短くした「常時」の情報ルールを保存し、「テスト」を使ってから、アラームが解除されている状態で実際に1回動作させてください。"
          },
          "edgeCases": {
            "title": "14. 特殊なケース",
            "bullet1": "無効なソースや利用できないソースは、アラートを発生させず、アラームの状態も変更しません。",
            "bullet2": "ゾーンのメンバーの変更は実行時に反映されます。空のゾーンや削除されたゾーンは発動できません。",
            "bullet3": "通知先が削除された場合やグループが空の場合、有効な送信先が残らないことがあり、その場合は送信したことにはなりません。",
            "warning": "警戒中のアラームは、同じソースを通常のモードのポリシーで別に処理することがあります。",
            "bullet4": "通知の失敗がアラームの状態を変えることはなく、解決された他のデバイスには順番に送信が試行されます。",
            "bullet5": "ルール、設定、最近のアラート、再通知間隔のタイムスタンプは、センサーアラートのストレージに保存されます。保持期間による整理も引き続き適用されます。",
            "body": "管理対象のイベントは動作として評価され、明示的な非アクティブイベントと非アクティブ状態は無視されます。Home Assistantバイナリセンサーは、非アクティブな値から設定されたアクティブな値への実際の遷移でのみ発動し、アクティブな間は継続して発動しません。"
          },
          "events": {
            "title": "11. Home Assistantイベント",
            "warning": "同じソースを繰り返し変更するオートメーションのループを避けてください。条件と適切な再通知間隔を追加してください。",
            "bullet2": "高度なHome Assistantオートメーション向けです。RUBISE自体からアクションを実行するには、ルールをアラームリアクションにリンクしてください。センサーアラートは、それ以外のアクションを実行しません。",
            "bullet1": "イベントには、サニタイズされたルール、ソース、センサー、ゾーン、重要度、スケジュール、通知先のメタデータが、利用できる範囲で含まれます。",
            "body": "グローバルのイベント発行とルールのイベントオプションが両方とも有効な場合、RUBISEは対象のアラートを記録した後に rubise_home_alarm_sensor_alert を発行します。"
          },
          "uses": {
            "title": "13. よくある使い方",
            "bullet4": "ゲート: 開閉センサー、常時、再通知間隔30秒。",
            "bullet3": "薬箱: 開閉センサー、常時、介護者のデバイス、警告。",
            "bullet1": "裏の物置: モーション、常時、オーナーのデバイス、警告、再通知間隔5分。",
            "bullet2": "離れのガレージ: ゾーン、22:00-07:00、セキュリティグループ、警告、再通知間隔2分。",
            "bullet5": "冷凍庫のドア: 必要な開放時間が経過した後にだけ作動するテンプレートバイナリセンサー。",
            "body": "重要度と再通知間隔は、部屋の名前の重要さではなく、繰り返される動作のコストに合わせて選びます。"
          },
          "recent": {
            "title": "9. 最近のアラート",
            "bullet1": "アラーム履歴でも通知履歴でもなく、恒久的な監査用の保存先でもありません。",
            "bullet2": "保持日数と最大件数は設定で管理され、自動的に整理されます。",
            "bullet3": "「最近のアラートを消去」で削除されるのはこのフィードだけです。ルール、センサー、再通知間隔のタイムスタンプ、アラーム履歴、通知履歴は削除されません。",
            "body": "最近のアラートは、ソースの一致、スケジュール、再通知間隔、通知先の解決を通過した、実際のセンサーアラートの発動を表示する短期間のランタイムフィードです。ルール、ソース、ゾーン、重要度、送信先の概要、時刻が表示される場合があります。"
          },
          "testing": {
            "title": "15. 安全なテスト",
            "bullet1": "テスト用デバイス1台と、情報または警告の重要度を使います。",
            "bullet4": "夜をまたぐスケジュールを、開始付近、深夜0時、終了付近でテストします。",
            "bullet3": "再通知間隔の内側と外側で繰り返し、抑制の境界を確認します。",
            "bullet2": "解除中にソースを動作させ、メインのアラームが解除のままであることを確認します。",
            "bullet5": "警戒中の連動をテストするのは、サイレン、エスカレーション、リアクション、確実な解除方法を確認した後だけにしてください。",
            "warning": "重大、緊急、または警戒中のアラームの動作をテストする前に、セキュリティ通知を受け取る可能性のある人に知らせてください。",
            "body": "まず通知先をテストし、次に実際の動作、再通知間隔、スケジュール、最後にアラームとの連動を、管理された環境で確認してください。"
          },
          "creating": {
            "title": "4. ルールの作成",
            "bullet2": "重要度として情報、警告、重大、緊急のいずれかを選びます。",
            "bullet1": "有効な通知デバイスまたはグループを1つ以上選択します。",
            "bullet3": "「常時」、「予定」、「無効」のいずれかを選び、再通知間隔を設定します。",
            "bullet4": "任意の設定として、Home Assistantイベントや、ソースの種類が対応している場合のアラート専用への配置があります。",
            "bullet5": "保存してから「テスト」を使うと、センサーの状態変化を再現せずに、通知先とメッセージの表示を確認できます。",
            "example": "「裏の物置の動き」のようなわかりやすい名前は、デバイスの型番や内部のエンティティIDよりも原因を調べやすくなります。",
            "body": "ルールを開き、「アラートルールを追加」を選び、用途がわかる名前を付けてから、「管理対象のセンサー」、「Home Assistant バイナリセンサー」、「ゾーン」のいずれかを選んで、対象のソースを正確に選択します。"
          },
          "troubleshooting": {
            "title": "16. トラブルシューティング",
            "bullet4": "時刻が違う場合: Home Assistantのタイムゾーン、12時間/24時間表示の設定、夜をまたぐ時間帯の開始日を確認します。",
            "bullet5": "ゾーンルールが動かなくなった場合: ゾーンがまだ存在し、有効なセンサーを含んでいることを確認します。",
            "bullet2": "最近のアラートに記録がない場合: そのイベントがソースの一致、スケジュール、再通知間隔、通知先の解決のいずれかで通過できませんでした。",
            "bullet6": "HAイベントが届かない場合: グローバルのセンサーアラートイベントと、ルールのイベントオプションの両方を有効にします。",
            "bullet1": "最近のアラートに記録はあるのにスマートフォンに通知が届かない場合: 通知履歴とデバイスの配信動作を確認してください。",
            "bullet3": "アラートが多すぎる場合: 再通知間隔を長くする、スケジュールを絞る、または継続時間を考慮するテンプレートバイナリセンサーを使います。",
            "body": "テストは動作するのに実際の動作では通知されない場合は、グローバルの有効化、ルール、ソースの状態遷移、スケジュール、再通知間隔、ソースの有効化、現在のゾーンのメンバー、通知先の利用可否を、この順に確認してください。"
          },
          "alertOnly": {
            "title": "8. アラート専用センサー",
            "bullet3": "センサーを移動すると、通常のモードとゾーンの動作が変わります。",
            "bullet1": "アラート専用はセンサーの整理方法の選択であり、通知のスイッチではありません。",
            "warning": "アラート専用への移動を確定する前に、モードとゾーンのメンバーを確認してください。",
            "bullet2": "Home Assistantバイナリセンサールールには適用されず、ゾーンルールにも直接は適用されません。",
            "body": "対応する管理対象センサールールでは、センサーを専用のアラート専用エリアへ移動できます。そのセンサーはセンサーアラート用に有効なままですが、そのゾーン割り当てを通じてメインのアラームを作動させることはありません。"
          },
          "targets": {
            "title": "5. 通知先と重要度",
            "bullet1": "情報は、日常的な動作に適しています。",
            "bullet2": "警告は、注意が必要な動作に使います。",
            "bullet3": "重大と緊急は、より強いデバイス動作を選択できるため、慎重に使ってください。",
            "bullet4": "通知履歴には、デバイスごとの実際の送信試行が記録されます。最近のアラートは、センサーアラートの発動フィードにすぎません。",
            "warning": "通常のモーションを重大または緊急の重要度にすると、そのデバイスに設定された音量や音の上書き動作が発生する場合があります。",
            "body": "ルールは、選択したグループとデバイスを、現在有効な通知デバイスに解決します。グループは現在のメンバーを使います。有効な送信先が1つも解決されない場合、RUBISEは送信せず、最近のアラートにも成功した発動を作成しません。"
          },
          "overview": {
            "title": "1. センサーアラートの役割",
            "bullet1": "アラームの警戒や解除は行いません。",
            "bullet2": "入場遅延や「作動中」には移行しません。",
            "bullet3": "サイレン、アラームリアクション、レシピは作動させません。",
            "bullet4": "通知デバイスの送信設定とメッセージエディターの動作は、引き続き適用されます。",
            "body2": "実際の送信が試みられた後、RUBISE は無害化した「最近のアラート」のエントリを保存し、任意の Home Assistant イベントを発行する場合があります。",
            "example": "物置、門、郵便受け、キャビネット、冷凍庫の扉、作業場、収納室など、侵入とは見なさなくても知っておきたいアクティビティに、センサーアラートを使います。",
            "body": "センサーアラートは、選択したバイナリのアクティビティソースがアクティブになると、RUBISE Home Alarm が解除されている間でも通知します。一致するルールは、送信前に、スケジュール、ソースごとの再通知間隔、有効な通知先を確認します。"
          },
          "sources": {
            "title": "3. ソースとルールの種類",
            "bullet2": "ゾーンルールはゾーンIDを保存し、実行時に現在のメンバーを解決します。",
            "bullet3": "センサーを選択したゾーンに出し入れすると、そのゾーンルールの監視対象が変わります。",
            "bullet4": "空のゾーン、削除されたゾーン、無効なゾーンはアラートを発生させられないため、設定の見直しが必要です。",
            "bullet1": "数値エンティティは直接監視できません。先にHome Assistantのしきい値バイナリセンサーまたはテンプレートバイナリセンサーを作成してください。",
            "example": "冷凍庫の温度が上限を超えた場合: 数値センサー → Home Assistantしきい値バイナリセンサー → センサーアラートルール。",
            "body": "管理対象センサールールは、対応するRF Bridge、MQTT、ESPHome、Home Assistant、カスタムセンサーなど、RUBISEが管理するソースを監視します。Home Assistantバイナリセンサールールは、選択したbinary_sensorエンティティを監視します。ゾーンルールは、選択したRUBISEゾーンの現在のメンバーを監視します。"
          },
          "settings": {
            "title": "10. センサーアラートの設定",
            "bullet2": "デフォルトは、新規または未完成のルールの値を補うもので、メインのアラームモードは変更しません。",
            "bullet3": "これらの設定は、入場遅延、トリガーのリマインダー、サイレン、アラーム通知ルールを変更しません。",
            "bullet1": "ルール固有の通知先、重要度、再通知間隔、スケジュール、イベントの設定が保存されている場合は、そちらが優先されます。",
            "body": "設定には、センサーアラートのデフォルトとランタイムフィードの上限が含まれます。デフォルトのグループ、重要度、再通知間隔、Home Assistantの自動時刻、Home Assistantイベントのポリシー、最近のアラートの保持期間と最大件数です。"
          },
          "schedules": {
            "title": "6. スケジュールと時間帯",
            "example": "離れのガレージ: 平日22:00-06:00、週末23:00-08:00。",
            "bullet1": "複数の時間帯を設定して、平日と週末で異なる期間をカバーできます。",
            "bullet3": "夏時間の切り替えは、Home Assistantが提供するタイムゾーンデータに従います。",
            "bullet2": "Home Assistantの現在のタイムゾーンが自動的に使われます。プラットフォームのタイムゾーンが無効な場合、実行時に安全にUTCへフォールバックします。",
            "body2": "月曜日の22:00から06:00のような夜をまたぐ時間帯は、月曜の夜に始まり、火曜の朝まで続きます。選択した曜日が開始日です。",
            "body": "「常時」は、いつでも動作を許可します。「予定」は、保存した時間帯のいずれかの内側でのみ動作を許可します。「無効」はルールを残したまま、発動させません。"
          },
          "limits": {
            "title": "17. 制限とHome Assistantオートメーション",
            "bullet2": "任意のサービス、スクリプト、再試行、分岐、デバイス制御には、Home Assistantオートメーションを使います。",
            "bullet3": "侵入の状態、入場遅延、サイレン、リアクション、リマインダー、エスカレーションには、メインのアラームを使います。",
            "bullet1": "数値、継続時間、複合条件には、Home Assistantのしきい値バイナリセンサーまたはテンプレートバイナリセンサーを使います。",
            "bullet4": "センサーアラートは、予測しやすいスケジュール、再通知間隔、通知先、重要度による、簡潔な動作の把握に使ってください。",
            "body": "センサーアラートは、意図的にバイナリの動作を監視し、通知専用のルーティングを提供します。汎用のオートメーションエンジンではありません。"
          },
          "cooldown": {
            "title": "7. 再通知間隔と繰り返される動作",
            "bullet4": "最近のアラートを消去しても、ルールの再通知間隔のタイムスタンプはリセットされません。",
            "bullet1": "再通知間隔内の動作は破棄され、後で送信するためにキューへ入れられることはありません。",
            "bullet2": "経過時間が再通知間隔以上になると、その動作は対象になります。",
            "bullet3": "再通知間隔のタイムスタンプは、送信先の解決と通知の試行が完了した後に更新されます。",
            "example": "再通知間隔が60秒の場合、12:00:00のアラートの後、12:00:20の動作は抑えられます。12:01:00の動作は対象になる場合があります。",
            "body": "再通知間隔は、ルールごと、かつ作動したソースごとに確認されます。ゾーンルールでは、1つのセンサーの再通知間隔が、同じゾーンの別のセンサーを自動的に抑えることはありません。"
          },
          "comparison": {
            "title": "2. センサーアラートとメインのアラームの違い",
            "bullet1": "同じ物理センサーを両方のシステムで使うこともできます。",
            "bullet2": "そのセンサーが警戒中のモードで対象になっている場合、センサーアラートが通常のアラーム作動を抑えることはありません。",
            "bullet3": "センサーをすべてのモードに追加すると侵入検知になります。アラートルールを追加しても、対象となる動作を通知するだけです。",
            "warning": "有効なアラームゾーンにも属しているセンサーをテストするときは、両方の結果が起きることを想定し、サイレン、エスカレーション、アラーム通知に備えてください。",
            "body": "メインのアラームは、現在の警戒モードに従ってアクティブなゾーンを保護し、入場遅延や「作動中」に移行できます。センサーアラートは独立した通知専用のルールで、独自のソース、スケジュール、通知先、重要度、再通知間隔を持ちます。"
          }
        },
        "title": "センサーアラートのヘルプ",
        "openAria": "センサーアラートのヘルプを開く",
        "intro": "メインのアラーム状態を変えずに、通知のみのセンサーとゾーンの監視がどう動作するかを説明します。",
        "safetyNote": "センサーアラートは、アラームが解除されている間も通知できますが、警戒、解除、入場遅延の開始、サイレンの作動、アラームリアクションの実行は決して行いません。"
      },
      "sosDuress": {
        "title": "SOS / 強迫ヘルプ",
        "intro": "緊急プロファイル、PINコード、インシデント、通知、スマートアラームカードの操作、ハードウェアソース、安全なテストについて理解します。",
        "openAria": "SOSと強迫のヘルプを開く",
        "safetyNote": "SOSと強迫は、信頼できる人に連絡したり、永続的な緊急インシデントを作成したり、通常のアラームを作動させたりすることがあります。誰かが頼る前に、すべての動作と送信先を確認してください。",
        "snapshot": {
          "enabled": "緊急ワークフロー",
          "incident": "現在のインシデント",
          "targets": "直接のルート",
          "sources": "有効なソース",
          "repeat": "繰り返しポリシー",
          "escalation": "エスカレーション"
        },
        "related": {
          "devices": "通知デバイスを開く",
          "messageEditor": "メッセージエディターを開く",
          "history": "通知履歴を開く",
          "alarmCard": "アラームカードの設定を開く",
          "esphome": "ESPHomeマネージャーを開く",
          "users": "ユーザーと認証情報を開く",
          "system": "システム設定を開く",
          "alarmHistory": "アラーム履歴を開く"
        },
        "sections": {
          "overview": {
            "title": "1. SOS / 強迫とは",
            "body": "SOS / 強迫は、RUBISEの緊急専用ワークフローです。緊急プロファイル、動作、ソース、通知ルート、インシデントのライフサイクルを持つ、独立した永続的なインシデントを作成します。",
            "body2": "通常のアラームから独立したままにすることも、意図的に通常の作動の経路に入ることもできます。どちらになるかは、選択した動作で決まります。",
            "bullet1": "強迫は、強制的に解除させられる状況で、気づかれずに通報するためのものです。",
            "bullet2": "SOSは、明確なパニックや今すぐ助けが必要な状況のためのものです。",
            "bullet3": "通常のアラームが平穏に見える場合や、その後に状態が変わった場合でも、アクティブなインシデントは別途確認できます。",
            "example": "専用のパニックボタンは目に見えるSOSインシデントを作成でき、強迫PINコードは、一見通常どおりの解除の最中に、気づかれないインシデントを作成できます。"
          },
          "separation": {
            "title": "2. アラームと分けられている理由",
            "body": "通常のアラームの状態は、物件が解除、警戒開始中、保留中、警戒中、作動のどれかを示します。緊急インシデントは、誰かがSOSまたは強迫を通報したかどうか、対応者が確認または解決したかどうかを示します。",
            "bullet1": "「インシデントのみ」は、アラームの状態を変えずに通知と監査を行えます。",
            "bullet2": "サイレント強迫は、インシデントがアクティブな間も、目立たない効果を適用できます。",
            "bullet3": "「アラームを作動」は、緊急インシデントと通常のアラーム作動の両方を意図的に作成します。",
            "warning": "アラームの画面が平穏だったり解除だったりしても、強迫インシデントが存在しない証拠とは考えないでください。"
          },
          "comparison": {
            "title": "3. 強迫とSOSの違い",
            "body": "プロファイルは、その操作の意味を表します。強迫は目立たないことを優先し、SOSは目に見える緊急対応を優先します。どちらのプロファイルも対応する動作と組み合わせられますが、組み合わせは実際の用途に合わせてください。",
            "bullet1": "強迫プロファイル: 強制された操作、気づかれない通報、信頼できる受信者、デフォルトで目立たないUI。",
            "bullet2": "SOSプロファイル: 明確なパニック、目に見えるインシデント、緊急通知、任意のアラーム作動。",
            "bullet3": "2つのプロファイルには、異なるPINコードと、用途がはっきりわかるラベルのハードウェアソースを使ってください。",
            "warning": "秘匿が必要な強迫のワークフローで、誰かをより大きな危険にさらしかねない目に見える表示を出さないでください。"
          },
          "behaviors": {
            "title": "4. 動作モード",
            "body": "操作のたびに、バックエンドが管理する4つの動作モードのいずれかが使われます。",
            "bullet1": "サイレント強迫: 気づかれないインシデントを作成し、信頼できる相手に通知して、設定した平穏に見える効果を適用します。",
            "bullet2": "大音量パニック: 目に見える緊急インシデントを作成し、サイレンや緊急アクションと組み合わせられます。",
            "bullet3": "インシデントのみ: 通常のアラームの状態を変えずに、インシデントを作成して通知します。",
            "bullet4": "アラームを作動: インシデントを作成し、リアクションやアラーム通知を含む通常のアラーム作動の流れに入ります。",
            "warning": "「アラームを作動」では、SOS / 強迫の通知と通常のアラーム作動の通知の両方が送られる場合があります。両方のルートをテストしてください。"
          },
          "pins": {
            "title": "5. PINコード、デフォルト、ロックアウト",
            "body": "強迫の操作、SOSの操作、インシデント管理には、それぞれ別のPINコード設定が使われます。PINコードの実際の値は、このガイドには表示されず、設定APIからも返されず、通知やイベントにも含まれません。",
            "bullet1": "出荷時の強迫用PINコードは000000です。実際に使う前に変更してください。強迫用PINコードのサポートは、デフォルト設定では有効で始まります。",
            "bullet2": "出荷時のSOS用PINコードは111111です。SOS用PINコードのサポートは無効で始まります。",
            "bullet3": "出荷時のインシデント管理用PINコードは222222です。インシデント管理は無効で始まり、SOSを作動させることはできません。",
            "bullet4": "デフォルトの緊急用PINコードを残したままにする場合は、テスト用であることを明示的に承認する必要があります。",
            "bullet5": "ポリシーによっては、通常のPINコードのロックアウト中でも緊急操作が許可される場合があります。インシデント管理のロックアウト中のアクセスは別の設定で、デフォルトではオフです。",
            "bullet6": "設定の変更と管理者保護された消去には、引き続き設定ロックとバックエンドの認可が適用されます。",
            "warning": "通常のユーザーのPINコード、強迫用PINコード、SOS用PINコード、インシデント管理用PINコードを使い回さないでください。"
          },
          "lifecycle": {
            "title": "6. インシデントのライフサイクル",
            "body": "インシデントは、アクティブ、確認済み、解決済みの状態を順に移ります。これらの状態は、通常のアラームの状態とは独立しています。",
            "bullet1": "アクティブ: 緊急事態は未解決のままで、繰り返しやエスカレーションが続く場合があります。",
            "bullet2": "確認済み: 権限のある人が、インシデントを見たことを記録します。インシデントは解決されていません。",
            "bullet3": "解決済み: インシデントが解決され、繰り返しの通知が止まり、解決した人が安全に記録されます。",
            "bullet4": "インシデントがアクティブな間の繰り返しの操作は、無関係な通常のアラームの状態を作らず、アクティブなインシデントを更新します。",
            "bullet5": "最近のインシデントの一覧は確認用の画面です。監査とアラーム履歴が、耐久性のある証拠の保存先です。",
            "warning": "確認済みは、安全であるという意味ではなく、自動的に解決済みを意味するものでもありません。"
          },
          "notifications": {
            "title": "7. 通知、繰り返し、エスカレーション",
            "body": "SOS / 強迫は、デバイスごとの言語、重要度の動作、配信動作、直接のデバイス、グループ、メッセージエディターのテンプレート、通知履歴を含む、通常の通知エンジンを使います。",
            "bullet1": "繰り返しは、無効にすることも、確認まで続けることも、解決まで続けることもできます。",
            "bullet2": "デフォルトの繰り返し間隔は5分です。実行時の検証で、最小30秒が強制されます。",
            "bullet3": "そのポリシーが有効な場合、確認するとリマインダーが止まります。解決すると、アクティブなインシデントの繰り返しは必ず止まります。",
            "bullet4": "エスカレーションは任意で、デフォルトでは無効です。設定した遅延の後もインシデントが未解決のままの間だけ実行されます。",
            "bullet5": "確認でエスカレーションが止まるのは、エスカレーションのポリシーで明示されている場合だけです。解決すると止まります。",
            "bullet6": "通知履歴には、デバイスごとの試行が、受け付け、失敗、スキップ済み、保留中、中断として記録されます。人が受け取ったことは示しません。",
            "warning": "信頼できる受信者だけを選んでください。緊急メッセージによって、インシデントや秘匿された強迫の出来事があったことが知られてしまう可能性があります。"
          },
          "incidentControl": {
            "title": "8. 確認と解決",
            "body": "パネルとスマートアラームカードの操作は、バックエンドの認可フラグを使います。ポリシーによって、操作が直接利用できる場合、インシデント管理用PINコードが必要な場合、管理者のPINコードが必要な場合があります。",
            "bullet1": "「確認」は、誰かがインシデントを見たことを記録し、設定されていればリマインダーを止めることがあります。",
            "bullet2": "「解決」はインシデントを解決し、繰り返しの通知を止めて、誰が解決したかを記録します。",
            "bullet3": "「解決に管理者のPINコードを必須にする」は、デフォルトで有効です。",
            "bullet4": "任意のインシデント管理用PINコードは、確認、解決、または確認してから解決のために設定できます。",
            "bullet5": "インシデント管理用PINコードの入力は、SOS / 強迫のインシデントがアクティブな間だけ機能し、それ自体でSOSを作動させることはありません。",
            "warning": "通知を止めるためだけにインシデントを解決しないでください。先に緊急事態が解決したことを確認してください。"
          },
          "sources": {
            "title": "9. 緊急ソース",
            "body": "専用のソースレコードで、管理対象のセンサーやハードウェア信号を強迫またはSOSとして識別し、その動作を選択できます。ソースには、対応するRF Bridge、MQTT、Home Assistant、ESPHome、または管理対象センサーの経路から入力できます。",
            "bullet1": "「緊急専用」にすると、そのソースは通常のアラームの対象から除外されます。",
            "bullet2": "「アラームセンサーを兼ねる」にすると、そのソースは緊急操作に加えて、通常のモード評価の対象にもなります。",
            "bullet3": "無効、見つからない、不明、または無効な形式のソースには、緊急の権限は与えられません。",
            "bullet4": "保持されたMQTTのスキャンや不明な認証情報は、それ自身の安全経路で拒否され、緊急のPINコード入力としては扱われません。",
            "warning": "通常の侵入時の動作が意図的に必要な場合を除き、専用のパニック入力や秘匿入力には「緊急専用」を使ってください。"
          },
          "smartCard": {
            "title": "10. スマートアラームカードの設定",
            "body": "アラームカードの設定では、インシデントの表示、任意のアクション、目に見えるSOS長押しボタン、隠しジェスチャーを制御します。これらは表示と入力の制御です。バックエンドは引き続きすべてのリクエストを検証します。",
            "bullet1": "目に見えるSOSインシデントはデフォルトで有効、目立たない強迫インシデントはデフォルトで非表示です。",
            "bullet2": "確認と解決の操作はデフォルトで有効ですが、インシデントとバックエンドのポリシーが許可する場合にだけ表示されます。",
            "bullet3": "目に見えるSOSボタンはデフォルトでオフです。有効にすると、デフォルト3秒の確認付き長押しを使います。",
            "bullet4": "隠しの緊急アクションはデフォルトでオフです。左上、右上、左下、右下のいずれかの角の長押し、「解除」の長押し、または選択したPINコードボタンの長押しを使えます。",
            "bullet5": "隠しの長押しはデフォルトで3秒で、確認の手順を必須にできます。",
            "bullet6": "PINコードで保護されたアクション可能な操作は、後で使われるときにも、そのときのインシデントの状態と認可に従います。",
            "warning": "隠しジェスチャーは、隠すことによる安全性ではありません。すべてのスマートフォンとタブレットのレイアウトで、誤操作のリスクをテストしてください。"
          },
          "hardware": {
            "title": "11. ESPHomeとハードウェアパネル",
            "body": "管理対象のESPHomeパネルやその他の設定済みインテグレーションは、RUBISEの通常の緊急処理の流れにSOS / 強迫の意図を送信できます。パネルが意図を渡し、RUBISEが識別、認可、動作、インシデントの作成、通知ルーティングを管理します。",
            "bullet1": "実際のPINコード、タグ、認証情報のシークレットを、生成されるYAML、MQTTトピック、ログ、ボタンのラベルに入れないでください。",
            "bullet2": "SOS、強迫、確認、解決の操作には、それぞれ別の操作部と、意図的な長押しの動作を使ってください。",
            "bullet3": "ハードウェアを頼りにする前に、オフライン、再接続、重複した押下、サービスが利用できない場合の動作を確認してください。",
            "bullet4": "ハードウェアの成功表示は、ボタンがローカルで押されただけでなく、バックエンドの結果を反映したものにしてください。",
            "example": "壁のパニックボタンがSOSの意図を送信します。RUBISEがインシデントを作成し、管理対象パネルの経路を通じて、受け付けまたは拒否の結果を返します。"
          },
          "events": {
            "title": "12. Home Assistantイベント",
            "body": "高度なオートメーションは、PINコードや認証情報のシークレットを受け取ることなく、サニタイズされたライフサイクルイベントをリッスンできます。",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "オートメーションは、イベントが人によって確認されたと決めつけてはいけません。明示的な条件を追加し、ループを避け、確認済みと解決済みの区別を保ってください。"
          },
          "uses": {
            "title": "13. 推奨される使い方",
            "body": "緊急プロファイルは、永続的なインシデントと意図的な対応経路が役立つ状況でだけ使ってください。",
            "bullet1": "固有の強迫用PINコードと、信頼できる非公開の受信者による、秘匿された強制解除の通報。",
            "bullet2": "目に見えるSOSインシデントを作成する、意図的なパニックボタン。",
            "bullet3": "通常のアラームの作動が適切でない場合に「インシデントのみ」を使う、医療または支援のボタン。",
            "bullet4": "「アラームを作動」により、意図的にサイレンと通常のアラームを作動させる緊急入力。",
            "bullet5": "権限のある対応者のための、確認と解決の操作を備えた管理対象の壁パネル。"
          },
          "unsafeUses": {
            "title": "14. 避けるべき危険な使い方",
            "body": "緊急時の動作を、日常的なもの、ノイズの多いもの、曖昧な操作部に結び付けないでください。",
            "bullet1": "管理されたテスト以外で、推測されやすいデフォルトのPINコードを使わないでください。",
            "bullet2": "秘匿の強迫通知を、信頼できないデバイス、共有デバイス、目立つ場所に表示されるデバイスに送らないでください。",
            "bullet3": "強力なフィルタリングと明確な理由なしに、通常のモーションセンサーをパニック入力として使わないでください。",
            "bullet4": "1回の誤タップで緊急事態が作成されないようにしてください。意図的な長押しや、保護されたハードウェアを使ってください。",
            "bullet5": "確認が危険を解消するとも、通知が受け付けられたことで人が見たことが証明されるとも考えないでください。",
            "bullet6": "検証された安全手順なしに、インシデントを自動的に解決するHome Assistantオートメーションを作成しないでください。"
          },
          "setup": {
            "title": "15. 完全なセットアップチュートリアル",
            "body": "緊急ワークフローは、通知の送信から順に組み立て、影響を受ける全員がテストだと知っている状態で、各層をテストしてください。",
            "bullet1": "信頼できる通知デバイス、グループ、言語、配信動作を追加してテストします。",
            "bullet2": "SOS / 強迫を有効にし、強迫とSOSそれぞれに別のデフォルトの動作を選びます。",
            "bullet3": "使う予定の緊急用PINコードはすべて変更し、使わない種類のPINコードは無効のままにします。",
            "bullet4": "繰り返しとエスカレーションの停止ポリシーを選び、その通知先を確認します。",
            "bullet5": "インシデント管理と管理者による解決のポリシーを、慎重に設定します。",
            "bullet6": "専用の緊急ソースを追加し、「緊急専用」と「アラームセンサーを兼ねる」のどちらにするか決めます。",
            "bullet7": "必要に応じて、スマートアラームカードの表示、操作、長押し、隠しジェスチャーを設定します。",
            "bullet8": "シークレットを埋め込まずに、ESPHomeまたはハードウェアの意図を設定して検証します。",
            "bullet9": "送信テストを行い、印を付けたテスト用インシデントを1件作成し、確認し、解決します。",
            "bullet10": "ワークフローの準備ができたと判断する前に、通知履歴、アラーム履歴、設定の監査ログを確認します。",
            "warning": "テストの前に、すべての受信者に知らせてください。大音量パニックと「アラームを作動」は、実際の世帯のリアクションを作動させることがあります。"
          },
          "testing": {
            "title": "16. 安全なテストのチュートリアル",
            "body": "目に見えるパニックや通常のアラーム作動をテストする前に、まず通知と「インシデントのみ」から始めてください。",
            "bullet1": "アラームが解除されていて、信頼できる管理者の認証情報が使えることを確認します。",
            "bullet2": "パネルの送信テストを使い、意図したすべてのデバイスを通知履歴で確認します。",
            "bullet3": "「インシデントのみ」のテストを作成し、アクティブであることを確認して、確認操作を行い、確認済みであることを確認してから解決します。",
            "bullet4": "確認まで繰り返す設定と解決まで繰り返す設定を、短く安全な間隔でテストし、その後で意図した間隔に戻します。",
            "bullet5": "ハードウェアまたはカードのソースを1つずつテストし、そのプロファイル、動作、ソースのラベル、インシデントの表示を確認します。",
            "bullet6": "その後で初めて、サイレンとリアクションを管理した状態で、サイレント強迫、大音量パニック、または「アラームを作動」をテストします。",
            "warning": "事前の告知なしに強迫やパニックのテストを行わないでください。緊急時の受信者は、実際のインシデントであるかのように対応する可能性があります。"
          },
          "edgeCases": {
            "title": "17. 特殊なケース",
            "body": "設定、識別、状態、送信のいずれかが不完全な場合、緊急時の処理は慎重な側に倒れます。",
            "bullet1": "確認するとリマインダーは止まることがありますが、インシデントは未解決のままです。",
            "bullet2": "確認時に停止するオプションが有効でない限り、エスカレーションは確認後も続くことがあります。",
            "bullet3": "通知サービスの失敗は、インシデントを消したり解決したりしません。",
            "bullet4": "「アラームを作動」は、緊急と通常のアラーム作動の両方の通知を生成することがあります。",
            "bullet5": "目立たない強迫インシデントは、明示的に有効にしない限りカードでは非表示ですが、バックエンドではアクティブなままです。",
            "bullet6": "無効になっているインシデント管理用PINコードでは、通常のキーパッドから確認も解決もできません。",
            "bullet7": "通常のロックアウト中のインシデント管理へのアクセスは、別途有効にしない限り拒否されます。",
            "bullet8": "最近のUIの項目を消去しても、監査やアラーム履歴の証拠は削除されません。",
            "bullet9": "重複した、または繰り返された操作は、アクティブな緊急の状況を更新するだけで、無関係な操作を許可することはありません。",
            "bullet10": "設定ロックは設定の変更を保護しますが、実行時の緊急の認可の代わりにはなりません。"
          },
          "troubleshooting": {
            "title": "18. トラブルシューティング",
            "body": "ワークフローを順にたどってください。グローバルの有効化、ソースまたはPINコード、選択した動作、アクティブなインシデント、通知先の解決、デバイスごとの送信、インシデント管理の認可の順です。",
            "bullet1": "インシデントがない場合: SOS / 強迫、PINコードまたはソース、そのプロファイルが有効であることを確認します。",
            "bullet2": "インシデントはあるのにスマートフォンにメッセージが届かない場合: 設定された通知先、通知デバイス、通知履歴を確認します。",
            "bullet3": "カードに強迫が表示されない場合: 目立たないインシデントはデフォルトで非表示です。カードの表示設定を安全に確認してください。",
            "bullet4": "確認または解決が表示されない場合: カードの表示設定と、バックエンドの can_acknowledge と can_clear のポリシーを確認します。",
            "bullet5": "管理者のPINコードを求められる場合: 解決は、デフォルトで管理者に保護されています。",
            "bullet6": "確認後も繰り返しが続く場合: 解決まで繰り返す設定になっているか、確認時に停止する設定がオフになっている可能性があります。",
            "bullet7": "エスカレーションのイベントが届かない場合: エスカレーションが有効で、遅延が経過し、インシデントが未解決のままで、イベントの発行が有効であることを確認します。",
            "bullet8": "ハードウェアの押下が拒否された場合: 管理対象パネルの結果とバックエンドのログを確認してください。ローカルのLEDだけを信用しないでください。"
          },
          "security": {
            "title": "19. セキュリティとプライバシーの境界",
            "body": "RUBISEは、緊急の認可とインシデントの状態をバックエンドで保持します。このガイドとライブサマリーは読み取り専用で、設定されたPINコード、生のタグ、認証情報のエイリアス、アクショントークン、通知の認証情報を表示することはありません。",
            "bullet1": "PINコードは保護されたバックエンドの経路で検証され、パネルには返されません。",
            "bullet2": "通知とイベントには、生の認証情報ではなく、サニタイズされたコンテキストが含まれます。",
            "bullet3": "インシデントと監査の記録では、利用できる範囲で、シークレットを公開せずに安全な形で実行者とソースを識別します。",
            "bullet4": "緊急設定、ライブのインシデントの詳細、送信先にアクセスできるのは、権限のある設定ユーザーだけにしてください。",
            "bullet5": "バックアップ、診断、MQTT、ESPHome、オートメーションの出力は、世帯の外へ共有する前に確認してください。",
            "warning": "SOS / 強迫は、ローカルの安全補助であり、監視付きの緊急通報サービスではありません。お住まいの地域で、実際の救助にどう連絡するかを確認しておいてください。"
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "モードを開く",
          "sensors": "センサーを開く",
          "alarmHistory": "アラーム履歴を開く",
          "alarmScheduler": "アラームスケジューラーを開く",
          "alarmReactions": "アラームリアクションを開く",
          "actionSchedules": "アクションスケジュールを開く",
          "smartArm": "スマートアームトリガーを開く",
          "vacationSchedules": "休暇スケジュールを開く",
          "notificationHistory": "通知履歴を開く",
          "phoneDeparture": "スマートフォンの外出検知の設定を開く",
          "tags": "タグを開く"
        },
        "title": "レシピのヘルプ",
        "snapshot": {
          "current": "現在のビュー",
          "reactions": "有効なリアクション",
          "alarmSchedules": "有効なアラームスケジュール",
          "smartArm": "有効なスマートアームルール",
          "actionSchedules": "有効なアクションスケジュール",
          "vacationSchedules": "有効な休暇スケジュール"
        },
        "sections": {
          "edgeCases": {
            "title": "15. 特殊なケース",
            "bullet3": "再起動しても、実行されなかった時刻のコールバックは再実行されません。",
            "bullet1": "削除された、または利用できないエンティティは、推測されず、そのアクションをブロックするか失敗させます。",
            "bullet2": "重複するスケジュールは、モードの制限や時刻で防がれない限り、どちらも実行されることがあります。",
            "bullet5": "重複したコールバックは可能な限り保護されますが、独立したレシピは独立したままです。",
            "body": "設定やHome Assistantの状態が予期せず変わった場合、ランタイムの確認は意図的に慎重になります。",
            "bullet4": "グローバルな警戒ガードは、現在のアラームの状態が解除でない限り、すべての警戒要求を拒否します。"
          },
          "overview": {
            "title": "1. レシピでできること",
            "bullet3": "アラームリアクションは、選択したアラームのライフサイクルの状態になったときにアクションを実行します。",
            "bullet1": "アラームスケジューラーは、設定した時刻に警戒、または任意で解除のアクションを要求します。",
            "bullet4": "アクションスケジュールと休暇スケジュールは、登録済みのHome Assistantアクションや、安全な互換イベントを実行します。",
            "bullet2": "スマートアームトリガーは、センサーまたは在宅状況のルールが安全確認を通過した後に、警戒を要求します。",
            "body": "レシピは、日常的なルーティンごとにHome Assistantのオートメーションを別途作らなくても、一般的なアラーム向けの連携を提供します。"
          },
          "alarmScheduler": {
            "title": "5. アラームスケジューラー",
            "warning": "アラームスケジューラーのエントリをテストすると、実際のアラームの警戒や解除が行われることがあります。",
            "bullet2": "スケジュールによる解除は、セキュリティを下げるため、意図的に明示的な有効化が必要です。",
            "bullet3": "通常のモードの利用可否、センサーの確認、認可、現在の状態のガードは、引き続き適用されます。",
            "bullet1": "名前、有効状態、アクション、時刻、曜日、PINコードのポリシー、再実行間隔、任意の成功時アクションで、各エントリが定義されます。",
            "body": "アラームスケジューラーは、在宅警戒、外出警戒、夜間警戒、休暇警戒、カスタムバイパス警戒、または明示的に許可された解除の要求を、通常のアラームの処理経路で送信します。"
          },
          "alarmReactions": {
            "title": "8. アラームリアクション",
            "bullet2": "アクションは、共有のアクション実行部を通じて、順番に実行されます。",
            "bullet1": "ラベルがルーティンを説明し、選択した状態のチップが実行されるタイミングを定義します。",
            "warning": "リアクションのアクションが、選択された別のライフサイクルイベントを発生させる可能性がある場合は、ループを防いでください。",
            "bullet3": "設定されたアクションが明示的にアラームのサービスを呼び出さない限り、リアクションがアラームの状態を直接変更することはありません。",
            "body": "アラームリアクションは、警戒中、解除、作動、保留中、設定されたSOSの状態など、選択したライフサイクルの状態にアラームが入ったときに、アクションのリストを実行します。"
          },
          "actionSchedules": {
            "title": "9. アクションスケジュール",
            "bullet2": "夜をまたぐ終了アクションは、翌日に実行されます。",
            "warning": "「テスト」は、設定されたアクションを、実際のHome Assistantの対象に対して実行します。",
            "bullet3": "設定された終了アクションだけが実行されます。RUBISEが、すべてのサービス呼び出しの取り消し方を推測することはありません。",
            "bullet1": "名前、有効状態、曜日、開始時刻と終了時刻、任意のアラームモードの制限が、実行の対象かどうかを制御します。",
            "body": "アクションスケジュールは、決まった時刻に開始アクションのリストを実行し、時間範囲の終わりに終了アクションを実行することもできます。"
          },
          "troubleshooting": {
            "title": "17. トラブルシューティング",
            "bullet5": "アクションが重複する場合: 重複しているレシピとHome Assistantオートメーションを探します。",
            "bullet1": "次回の実行がない場合: 有効状態、曜日、時刻、スケジューラーのステータスを確認します。",
            "bullet4": "ローカルの時刻が違う場合: Home Assistantのタイムゾーンと、パネルの時計表示の設定を確認します。",
            "bullet3": "アクションが失敗した場合: 対象がまだ存在し、サービスまたはイベントのデータが有効であることを確認します。",
            "bullet2": "警戒がブロックされる場合: 現在のアラームの状態、モードの利用可否、PINコードのポリシー、センサー、条件を確認します。",
            "body": "レシピが実行されない場合は、保存された有効状態、スケジュールまたはトリガー、ランタイムの安全対策、対象の解決、前回の結果を、この順にたどってください。"
          },
          "scheduleConcepts": {
            "title": "4. スケジュールの考え方",
            "bullet3": "モードの制限は、実行時に確認されます。",
            "bullet1": "実行するには、有効の設定と曜日の設定の両方が許可している必要があります。",
            "warning": "無人のスケジュールに頼る前に、Home Assistantのタイムゾーンを確認してください。",
            "bullet4": "再起動や停止中に実行されなかったものは、自動的には再実行されません。",
            "bullet2": "夜をまたぐ範囲は、選択した日に始まり、翌朝に終わります。",
            "body": "スケジュールはHome Assistantのローカル時間を使います。パネルが12時間表示でも、保存される時刻は24時間形式のままです。"
          },
          "smartArm": {
            "title": "6. スマートアームトリガー",
            "bullet2": "スマートアームは警戒専用で、解除は行いません。",
            "bullet1": "テンプレートは出発点です。生成されたすべてのフィールドを確認してください。",
            "bullet3": "ルールが条件を満たさなくなると、保留中の遅延は取り消されます。",
            "warning": "頻繁にばたついたり、誤って作動したりするセンサーではなく、安定した意図的なソースを使ってください。",
            "bullet4": "テスト用の評価はドライランで、ルールが警戒を要求するかどうかを報告します。",
            "body": "スマートアームは、設定された管理対象センサーを監視し、トリガー、遅延、スケジュール、PINコードのポリシー、条件、再実行間隔を通過すると、1つの警戒モードを要求できます。"
          },
          "vacationSchedules": {
            "title": "10. 休暇スケジュール",
            "bullet3": "開始アクションと終了アクションは、夜をまたぐ時間帯も含めて、明示的なままです。",
            "warning": "一時的な上書きが不要になったら、「手動でオン」を無効にするか消去してください。",
            "bullet2": "ルーティンを他のアラームモードで実行してはならない場合は、休暇モードのみを必須にできます。",
            "bullet1": "「手動でオン」は意図的な上書きで、計算されたスケジュールの時間帯とは別です。",
            "body": "休暇スケジュールは、選択した日と時刻にだけ実行したいルーティン向けに、日付に近い繰り返しの時間帯を提供します。"
          },
          "examples": {
            "title": "13. 実用的な例",
            "bullet1": "アラームスケジューラーのエントリで、平日の夜ごとに外出警戒を行います。",
            "bullet2": "スマートアームで、安定した最終退出のセンサーが閉じた後に、外出警戒を要求します。",
            "bullet4": "アクションスケジュールで、日没のような決まった時刻に照明のシーンを実行します。",
            "bullet3": "アラームリアクションで、アラームが作動になったときに、選択した照明をオンにします。",
            "bullet5": "休暇モードが有効な間、在宅に見せるルーティンに休暇スケジュールを使います。",
            "body": "まず範囲の狭いルーティンを1つ作って確認し、その後で条件や受信者を追加してください。"
          },
          "statusResults": {
            "title": "12. ステータスと結果",
            "bullet1": "無効は、保存されたルールは残っているものの、実行できない状態を意味します。",
            "bullet2": "ブロックまたはスキップは、要求されたアクションが適用されなかった理由を説明します。",
            "bullet4": "関連するライフサイクルと送信の証拠には、アラーム履歴と通知履歴を使います。",
            "bullet3": "アクションの成功結果は、設定された処理経路がリクエストを受け付けたことを意味します。最終的な状態は、対象のHome Assistantの状態で確認してください。",
            "body": "レシピの行には、保存された有効状態と、次回の実行、前回の実行、前回の結果、保留中の遅延、準備完了、ブロック、スキップ、無効などのランタイム情報が表示されます。"
          },
          "safeTesting": {
            "title": "16. 安全なテストの手順",
            "bullet2": "利用できる場合はドライランのテストを使い、すべてのブロック理由を読みます。",
            "bullet1": "フィールドと対象を確認している間は、レシピを無効のままにします。",
            "bullet4": "夜をまたぐタイミング、タイムゾーン、モードの制限、再起動時の動作を確認します。",
            "bullet5": "最終的なレシピを有効にするのは、その結果と履歴が理解できてからにします。",
            "bullet3": "実際のアクションのテストでは、害のない対象を選び、Home Assistantの状態とログを確認します。",
            "body": "新しいルーティンは、無人で実行する前に、管理された時間帯に、確認できる対象を1つ使ってテストしてください。"
          },
          "actions": {
            "title": "3. アクションの種類と安全性",
            "bullet1": "RUBISEが検証して明確に説明できるため、登録済みの対象を優先してください。",
            "bullet2": "手動のエンティティIDは、一覧にない対象向けで、Home Assistantと完全に一致している必要があります。",
            "warning": "手動のアクションのテストは、実際のデバイスの切り替え、スクリプトの実行、実際のイベントの発行を行うことがあります。",
            "bullet3": "カスタムイベントのデータは有効なJSONである必要があり、PINコード、トークン、認証情報を含めないでください。",
            "body": "レシピのアクションでは、登録済みのHome Assistantの対象を制御する、対応するサービスを呼び出す、シーンやスクリプトを有効にする、カスタムイベントを発行する、といったことができます。"
          },
          "phoneDeparture": {
            "title": "7. スマートフォンの外出による警戒",
            "bullet3": "ライブマップは診断専用で、アラームを警戒できるかどうかを決めることはありません。",
            "bullet2": "通知ルーティング、情報の新しさ、自宅ゾーンの準備状況、「警戒しない」条件が、すべて通過している必要があります。",
            "warning": "コンパニオンアプリの位置情報の更新は、ベストエフォートです。古い在宅情報や利用できない在宅情報は、安全のためブロックされます。",
            "body": "スマートフォンの外出検知のプロファイルは、在宅と外出の遷移の判断元として、Home Assistantの人物またはデバイストラッカーの状態を使います。",
            "bullet1": "プロファイルは、監視のみ、クイック警戒のプロンプトの送信、または猶予時間の後の自動警戒の要求ができます。",
            "bullet4": "スマートフォンの外出検知は解除を行わず、すでに警戒中、保留中、警戒開始中、作動中、不明、利用不可の状態のアラームを変更することもできません。"
          },
          "haAutomations": {
            "title": "2. レシピとHome Assistantオートメーション",
            "bullet1": "表示されているフィールドでルーティン全体を表せる場合は、レシピを使います。",
            "warning": "重複した実行が意図したものでない限り、同じルーティンを両方のシステムで実行しないでください。",
            "body": "レシピは、一般的なアラームのルーティン向けに保守されているショートカットです。Home Assistantオートメーションの代わりにはなりません。",
            "bullet2": "複雑な分岐、テンプレート、数値のしきい値、再試行、長いアクションの連鎖、ここにないインテグレーションには、Home Assistantオートメーションを使います。"
          },
          "tests": {
            "title": "11. テストと手動実行の動作",
            "body": "「テスト」の意味は、レシピのすべての領域で同じではありません。",
            "bullet2": "アラームスケジューラーのテストは、通常のアラームの処理経路に従い、アラームの状態を変えることがあります。",
            "bullet3": "アラームリアクション、アクションスケジュール、休暇スケジュールのテストは、設定された実際のアクションを実行します。",
            "bullet1": "スマートアームのルールのテストと、スマートフォンの外出検知の準備確認やシミュレーションはドライランで、警戒は行われません。",
            "warning": "テストの前に、すべての対象を確認し、サイレン、ロック、ドア、照明、世帯のメンバーの準備ができていることを確かめてください。"
          },
          "limits": {
            "title": "18. 制限と高度なガイダンス",
            "bullet2": "停止後に、実行されなかったスケジュールを再実行することはありません。",
            "bullet4": "高度なロジックはHome Assistantオートメーションに移し、各ルーティンの担当を1か所に明確にしておいてください。",
            "body": "レシピは、汎用のオートメーション言語よりも、見通しがよく予測しやすいルーティンを重視しています。",
            "bullet1": "任意のテンプレート、ループ、分岐グラフ、保証された再試行は提供されません。",
            "bullet3": "所有者の推測、アクションの取り消し、アラームの認可や安全確認の回避は行いません。"
          },
          "connections": {
            "title": "14. RUBISEの他の機能との連携",
            "bullet1": "モードのラベルと利用可否は、モードから取得されます。",
            "bullet2": "スマートアームのソースは、管理対象のセンサーとその現在の状態から取得されます。",
            "bullet3": "スマートフォンの外出検知の結果とプロンプトは、設定された通知デバイスとグループを使います。",
            "bullet4": "アラーム履歴は状態の遷移を説明し、通知履歴は送信の試行と受信確認を説明します。",
            "body": "レシピは、既存のモード、センサー、ユーザー、通知、アクションの対象、履歴、そして標準のアラームの処理経路を再利用します。"
          },
          "tags": {
            "title": "19. タグ",
            "body": "タグは、シールや印刷したコードです。誰かがスマートフォンかアラームパネルでスキャンすると、警戒、警戒解除、アクションの実行ができます。",
            "bullet1": "タグでは誰がスキャンしたかを証明できません。警戒と警戒解除には、これまでどおりPIN、個人用タグ、または本人のスマートフォンが必要です。",
            "bullet2": "アラームパネルで誰でもアクションを実行できるか、パネルが先に誰かを確認するかを、タグごとに選んでください。",
            "bullet3": "アラームがリクエストを拒否した場合、タグのほかのアクションも実行されません。",
            "bullet4": "タグをなくしたら、ここで交換してください。保存すると、古いシールやラベルは使えなくなります。",
            "warning": "印刷したコードは、見た人なら誰でもコピーできます。鍵、ガレージのドア、門には、パネルで誰かを確認するようにしてください。"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "アラームスケジューラー",
          "reactions": "アラームリアクション",
          "action_schedules": "アクションスケジュール",
          "smart_arm": "スマートアームトリガー",
          "vacation_schedules": "休暇スケジュール",
          "tags": "タグ"
        },
        "openAria": "レシピのヘルプを開く",
        "intro": "RUBISEのアラーム向けスケジュールとアクションを理解し、適切なツールを選んで、思わぬ動作なしに変更をテストします。",
        "safetyNote": "一部のレシピのテストは実際のアクションを実行し、アラームスケジューラーのテストはアラームの状態を変えることがあります。「テスト」を使う前に、テストの節をお読みください。"
      },
      "devices": {
        "related": {
          "mqtt": "MQTTマネージャーを開く",
          "rfBridge": "RF Bridge を開く",
          "sensors": "センサーを開く",
          "recipes": "レシピを開く",
          "esphome": "ESPHomeマネージャーを開く",
          "alarmSensors": "アラームセンサーを開く",
          "alarmActions": "アラームアクションを開く",
          "eventSources": "イベントソースを開く",
          "sensorAlerts": "センサーアラートを開く",
          "notifications": "通知を開く",
          "notificationDevices": "通知デバイスを開く"
        },
        "title": "デバイスのヘルプ",
        "snapshotTabs": {
          "inputs": "アラームセンサー",
          "outputs": "アラームアクション",
          "events": "イベントソース",
          "mobile": "通知デバイス"
        },
        "sections": {
          "edgeCases": {
            "title": "13. エッジケース",
            "bullet3": "重複したソース:1つの物理センサーに2つのバインドがあると、アクティビティが繰り返されることがあります。",
            "bullet5": "カスタムイベントのスキーマ変更:アラームに影響する設定を有効にする前に、フィールドのマッピングを更新して再テストしてください。",
            "warning": "Home Assistant のエンティティを削除しても、その管理対象センサーやアクション対象に対する RUBISE のすべての参照が自動的に削除されるわけではありません。",
            "bullet4": "復元されたエンティティ:内部のミラーを外部ソースと誤認しないよう、再接続の前にソースの管理元を確認してください。",
            "bullet2": "削除されたデバイス:レシピ、ゾーン、ルールがまだ参照していないことを確認してから、管理対象の RUBISE レコードを無効にするか削除します。",
            "bullet1": "名前が変更されたエンティティ:バインドを更新または再作成してください。古いエンティティIDが、保存済みのすべてのレコードで自動的に新しいものになるわけではありません。",
            "body": "エンティティレジストリと物理的なインテグレーションは、時間とともに変化します。RUBISE は保存済みの設定を維持するため、古い参照は意図して見直す必要があります。"
          },
          "alarmSensors": {
            "title": "4. アラームセンサー",
            "bullet1": "「新しいセンサーを作成」は、エンティティに新しい管理対象センサーIDと表示名を付けます。",
            "bullet3": "センサーの種類は、エンティティ名だけでなく、物理的な動作から選んでください。",
            "bullet5": "接続後は、センサーで有効状態、バインド、ソースの管理元を確認してください。",
            "bullet4": "警戒中のアラームを作動させずに、アクティビティをセンサーアラートに使いたい場合は、アラートのみを使います。",
            "example": "binary_sensor.front_door の場合は、ドアセンサーを作成して玄関に割り当て、解除中に閉から開への遷移をテストします。",
            "bullet2": "「既存のセンサーにリンク」は、同じ物理ソースをすでに表している管理対象レコードにエンティティを紐付けます。",
            "warning": "重複したイベントを意図して処理する場合を除き、同じ物理接点を複数のライブソースで接続しないでください。",
            "body": "外部の binary_sensor を接続すると、ha_entity_state バインド付きの RUBISE 管理センサーが作成またはリンクされます。バインドは、Home Assistant の状態変化を、ゾーン、モード、履歴、センサーアラート向けの正規化されたアクティビティに変換します。"
          },
          "alarmActions": {
            "title": "5. アラームアクション",
            "bullet1": "ライトとスイッチは、通常、オン、オフ、切り替えに対応します。",
            "bullet4": "解錠とサイレンのアクションは危険とマークされ、確認が必要になる場合があります。",
            "bullet3": "サイレンは、音色、長さ、音量を公開する場合があります。作動させると実際に影響の大きいテストになります。",
            "example": "廊下のライトを登録し、レシピのアラームリアクションを使って、作動が発生したときだけ点灯させます。",
            "warning": "テストアクションは、実際の Home Assistant サービスを呼び出す場合があります。テストの前に居住者に知らせ、無害な状態を選んでください。",
            "bullet5": "手動サービスのフォールバックは上級者向けで、テストできない場合があり、正確なドメイン、サービス、エンティティIDを使う必要があります。",
            "bullet2": "対応している場合、スクリプトは実行、シーンは有効化、ボタンは押下、ロックは施錠または解錠、カバーは開、閉、または停止します。",
            "body": "アラームアクションは、アラームイベントやスケジュールの後にレシピが制御できる対象を登録します。機能検出により、各対象は Home Assistant のドメインと機能フラグで対応する操作のみに制限されます。"
          },
          "eventSources": {
            "title": "6. イベントソース",
            "example": "event.doorbell を、管理対象のドアベルセンサーにマッピングし、押下のイベントタイプのみを受け付けます。",
            "bullet1": "各ソースを既存の管理対象センサーにリンクするか、分かりやすい名前の対象センサーを作成してください。",
            "bullet4": "ソースが非アクティブのイベントを提供する場合、非アクティブのマッピングで、別の正規化された非アクティブイベントを作成できます。",
            "bullet3": "バスイベントでは、マッピングされたセンサーIDが必須です。見つからない、または不明な対象は安全に破棄されます。",
            "bullet2": "イベントエンティティでは、一部の押し方やジェスチャーだけを対象にしたい場合、受け付けるイベントタイプを選択します。",
            "warning": "イベントのペイロード構造はソースのインテグレーションに属し、変更される場合があります。そのインテグレーションを更新した後はテストしてください。",
            "body2": "手動の外部イベントソースは、正確な Home Assistant のバスイベント名を1つ待ち受け、選択したペイロードのフィールドをセンサーID、名前、種類、状態、タイムスタンプにマッピングします。",
            "body": "Home Assistant のイベントエンティティは、ボタンを押す、ドアベルが鳴るといった単発の出来事を表します。RUBISE はそのタイムスタンプの変化を検出し、正規化されたセンサーアクティビティを作成する前に、event_type 属性を任意でフィルタリングできます。"
          },
          "troubleshooting": {
            "title": "15. トラブルシューティング",
            "bullet7": "画面が古い:同期の状態を確認し、表示されている未保存の変更や競合を解決します。",
            "bullet3": "入力が非アクティブ:エンティティの状態が変化し、管理対象センサーとバインドが有効であることを確認します。",
            "bullet2": "ソースのグループが違う:センサー、またはそのソースマネージャーで、管理対象センサーの出所とバインドを確認します。",
            "bullet5": "イベントが無視される:正確なイベント名、イベントタイプのフィルター、センサーIDのマッピング、ペイロードのフィールドを確認します。",
            "bullet4": "アクションが利用できない:機能レジストリ、機能フラグ、エンティティの可用性、正確なサービスを確認します。",
            "body": "管理元のインテグレーションから、Home Assistant の状態、RUBISE の検出、保存済みのバインド、ポリシー、最終的なアクションの順に、流れをたどってください。",
            "bullet1": "エンティティが見つからない:更新し、Home Assistant に存在することを確認して、そのドメインが該当する検出ビューで対応していることを確認します。",
            "bullet6": "通知が届かない:通知で最終的なデバイスをテストし、通知履歴で「受理」「失敗」「スキップ」を確認します。"
          },
          "overview": {
            "title": "1. デバイスの役割",
            "bullet2": "アラームアクションは、レシピで制御できる Home Assistant のエンティティを登録します。",
            "bullet1": "アラームセンサーは、アクティビティの入力を管理対象のセンサーパイプラインに接続します。",
            "bullet3": "イベントソースは、Home Assistant の単発のイベントを、管理対象のセンサーアクティビティに変換します。",
            "bullet4": "通知デバイスは、モバイルの通知サービス、手動の通知サービス、またはカスタムの Home Assistant イベントの宛先を登録します。",
            "example": "ドア接点をここで検出し、アラームセンサーとして接続してゾーンに割り当てると、有効な警戒モードで評価されます。",
            "body": "「デバイス」は、Home Assistant にすでに存在する対応エンティティを検出し、RUBISE への接続を支援します。物理デバイスを管理するインテグレーションの代わりにはなりません。",
            "body2": "オンボーディング後は、アラームセンサーのレコードはセンサーで、アクションはレシピで、通知のルーティングは通知で、ソース固有のハードウェアは MQTTマネージャー、RF Bridge、ESPHomeマネージャーで管理します。"
          },
          "notificationDevices": {
            "title": "7. 通知デバイス",
            "bullet3": "通知エンティティの宛先は、検出された notify.* エンティティを、対応する通知アクションの経路で呼び出します。個別のサービスではなくエンティティを公開するインテグレーションに便利です。",
            "bullet5": "イベント出力は、自動化や外部ブリッジ向けに、バージョン付きで上限のあるエンベロープを持つ、設定済みの Home Assistant イベントを発行します。プッシュデバイスではありません。",
            "warning": "Home Assistant が通知サービスの呼び出しを受け付けても、スマートフォンに表示された、または人が読んだことの証明にはなりません。他の種類の宛先でも同様に、受け付けられたのは Home Assistant がサービス、アクション、イベントの要求を受け付けたことだけです。",
            "bullet1": "モバイルアプリの宛先は notify.mobile_app_* サービスを使い、アクション、プラットフォームごとの配信動作、Companion の受信確認イベントに対応できます。",
            "bullet4": "従来の通知サービスの宛先は、通知エンティティとして表現できない、インストール済みの通知サービスとの互換性を保ちます。",
            "bullet2": "HTML5 ブラウザープッシュの宛先は、Home Assistant の HTML5 通知サービスを使います。ブラウザーと権限の状態が送信に影響します。Companion 専用の受信確認とモバイルのアクションは利用できません。",
            "example": "Companion のスマートフォン、HTML5 ブラウザーの宛先、通知エンティティをここで検出し、宛先を設定してテストします。グループ、イベントのルート、テンプレート、履歴が必要な場合にのみ、通知を開いてください。",
            "body": "通知デバイスは、RUBISE の共通モデルで送信先を登録します。対応する宛先には、Companion アプリ(モバイルアプリ)のサービス、HTML5 ブラウザープッシュ、通知エンティティ、従来の通知サービス、Home Assistant のイベント出力があります。登録しても、宛先がすべての通知ルールに自動的に追加されることはありません。",
            "bullet8": "アラーム、SOS、センサーアラートのルーティングを当てにする前に、宛先のテストワークフローを使い、その伝送方式、有効なポリシー、受信確認の結果を確認してください。",
            "bullet7": "各宛先の設定はここで行います。有効化、言語、既定と重要度の動作、音量の上書き、受信確認、エスカレーション、プラットフォームの診断は、すべて正規の通知設定を使います。",
            "bullet6": "自動検出では Home Assistant の管理情報のメタデータが記録され、名前が似ているだけの宛先が黙って統合されることはありません。",
            "body2": "各宛先は機能を宣言します。RUBISE はルーティング、言語、テンプレート、グループ、履歴の一貫性を保ち、選択した伝送方式が安全に対応できる機能のみを有効にします。",
            "bullet12": "グループ、イベントのルーティング、テンプレート、エスカレーションポリシーの管理、送信履歴は、引き続き通知にあります。このページは、それらのデータを複製せずに、宛先のレコードを編集します。",
            "bullet10": "HTML5 ブラウザーの宛先には、修復、再確認、インテグレーションの再読み込み、テスト、明示的な置き換えの案内があります。サービスが受け付けたことは、ブラウザーが通知を表示した証拠にはなりません。",
            "bullet9": "個人用の Companion デバイスには、RUBISE ユーザーを1人割り当て、セキュアな承認、PINコードへのフォールバック、保護された操作の既定ポリシー、アクションごとの上書き、準備状況を確認してください。共有デバイスや通知専用のデバイスは、ユーザーになりすませません。",
            "bullet11": "「RUBISE から削除」は元に戻せ、再検出を抑制します。「復元」すると宛先は無効のまま戻ります。復旧したルートを確認してから、意図して有効にしてください。完全に削除しても、RUBISE が定めるライフサイクル上の抑制ルールは保持されます。"
          },
          "examples": {
            "title": "12. 一般的な設定例",
            "bullet4": "アラームライト:ライトを登録し、レシピに「作動」のリアクションを追加します。",
            "bullet1": "ドア接点:binary_sensor.entry_door を接続し、「ドア」を選んで「玄関」に割り当て、入場遅延を設定します。",
            "bullet5": "ドアベルのイベント:イベントエンティティを管理対象ソースにマッピングし、通知のみのワークフローを使います。",
            "body": "まず入力1つと無害な出力1つから始め、経路全体を確認してから、デバイスを追加します。",
            "bullet2": "モーション:モーションのバイナリセンサーを接続し、「屋内」に割り当てて、適したモードでのみそのゾーンを有効にします。",
            "example": "Home Assistant でソースをテストし、デバイスで接続し、センサーで確認してポリシーを割り当て、最後に管理されたエンドツーエンドのテストを実行します。",
            "bullet3": "水漏れの警告:水分のバイナリセンサーを接続し、侵入アラームを決して作動させたくない場合は、センサーアラートまたはアラートのみの動作を使います。"
          },
          "discovery": {
            "title": "2. 検出と管理元",
            "bullet1": "MQTT が管理するセンサーは、MQTTマネージャーで管理します。",
            "bullet2": "内蔵または外部の RF Bridge センサーは、RF Bridge で管理します。",
            "bullet3": "Home Assistant エンティティのバインドとカスタムの管理対象レコードは、センサーで管理します。",
            "bullet4": "RUBISE が作成したミラーは別にグループ化されるため、重複して接続されることはありません。",
            "bullet5": "検出によって、エンティティを作成した Home Assistant インテグレーションから管理権限が移ることはありません。",
            "warning": "RUBISE のミラーを RUBISE に再びバインドしないでください。行の横に表示されるソース管理の操作を使ってください。",
            "example": "内蔵 RF Bridge のバイナリセンサーは、対応する管理対象センサーがすでに RF Bridge とセンサーにあるため、「デバイス」では情報表示のみです。",
            "body": "更新すると、Home Assistant のライブの状態とレジストリのメタデータを読み取ります。RUBISE は、信頼度の低いエンティティのメタデータを使う前に、保存済みの出所とバインドのデータから、管理対象ソースを分類します。"
          },
          "safeTesting": {
            "title": "14. 安全なテストのチェックリスト",
            "bullet1": "まず Home Assistant で、ソースのエンティティの状態またはイベントを確認します。",
            "bullet4": "通知では、グループをテストする前に、テスト用のデバイス1台に送信します。",
            "bullet2": "デバイスを1つ接続し、その管理対象レコードとソースの管理元を確認します。",
            "bullet6": "その後、アラーム履歴、通知履歴、ソースの診断を確認します。",
            "bullet3": "アクションでは、無害な対象の状態を選び、解錠、サイレン、破壊的なスクリプトは避けてください。",
            "body": "アラームを解除した状態で、周囲の人に知らせ、既知の解除手段を使える状態でテストしてください。",
            "warning": "「デバイス」のヘルプダイアログは読み取り専用ですが、他の場所にあるテストの操作は、実際のサービス呼び出しを行う場合があります。",
            "bullet5": "アラーム入力では、管理された警戒モードにし、意図した遅延を試してから、段階を上げる前に解除します。"
          },
          "compatibility": {
            "title": "3. 対応する Home Assistant エンティティ",
            "bullet2": "イベントソースには event.* エンティティを使います。外部イベントソースは、名前を指定した Home Assistant のバスイベントも待ち受けられます。",
            "bullet1": "Home Assistant のデバイスクラスは意味と表示を変えますが、そのセンサーがアラームに使って安全であることの証明にはなりません。",
            "bullet3": "利用できないエンティティや不明なエンティティは診断のために表示されたままですが、管理元のインテグレーションが正常になるまで当てにしないでください。",
            "example": "数値の温度センサーは、そのままではアラーム入力になりません。Home Assistant で Threshold ヘルパーまたはテンプレートのバイナリセンサーを作成し、そのバイナリセンサーを接続してください。",
            "body2": "アクションの自動検出では、light、switch、button、select、number、script、scene、siren のエンティティが一覧に表示されます。機能レジストリでは、サポート対象または手動のワークフローで登録した場合に限り、lock、cover、fan、input_boolean、media_player の対象も扱えます。",
            "body": "アラーム入力の検出は binary_sensor エンティティを受け付けます。ドア、開口部、モーション、窓、ガレージドア、在室、煙、水分、振動、ガス、一酸化炭素、改ざん、ロック、音、問題、安全、バッテリーのデバイスクラスを認識します。それ以外のバイナリセンサーは、意図して手動で確認するために利用できます。"
          },
          "manualFallbacks": {
            "title": "8. 手動追加とフォールバック",
            "bullet1": "「手動アラームセンサーを追加」は、正確な binary_sensor エンティティIDを受け付けます。",
            "bullet4": "手動のイベントソースには、正確なイベント名と、明示的なフィールドのマッピングが必要です。",
            "bullet2": "手動のアクション対象には、正確なエンティティまたはサービスのパスが必要で、慎重にテストしてください。",
            "bullet3": "手動の通知サービスでは、フォームがサービスIDをそう説明している場合、notify. のプレフィックスを省略します。",
            "warning": "アクセストークン、パスワード、PINコード、タグの値、Webhook のシークレット、ブローカーの認証情報を、名前やイベントデータに貼り付けないでください。",
            "bullet5": "手動のエントリは、管理元の Home Assistant インテグレーションに依存し続けるため、そのエンティティやサービスの名前が変わると利用できなくなる場合があります。",
            "example": "対応する通知サービスがインストールされているのに検出されない場合は、その正確な通知サービスを追加し、通知でリスクの低いテストを送信します。",
            "body": "手動追加は、安全な検出では分類できないエンティティやサービスのためのものです。正確な識別子が必要で、通常の検証を回避することはありません。"
          },
          "statesTesting": {
            "title": "11. 状態、可用性、テスト",
            "bullet2": "イベントエンティティが、意図したすべての押下やジェスチャーで更新されることを確認してください。",
            "bullet4": "通知サービスが有効であることを確認し、最終的に解決された各デバイスをテストしてください。",
            "bullet5": "エンティティの名前変更、インテグレーションの再読み込み、ファームウェアの更新、レジストリの変更の後は、テストを繰り返してください。",
            "bullet1": "バイナリセンサーを接続する前に、Home Assistant の開発者ツールで、オフとオンが切り替わることを確認してください。",
            "bullet3": "アクションの対象が、想定される対応アクションを公開していることを確認し、テストの前に警告を確認してください。",
            "example": "利用できないと表示されているドアは、警戒モードのテストの前に、管理元のインテグレーションで修復してください。",
            "body": "Home Assistant のエンティティの状態は、ライブの運用データです。利用できないエンティティを登録しても、RUBISE がそれを信頼できるものにすることはありません。"
          },
          "limits": {
            "title": "16. 制限事項と Home Assistant の高度なガイダンス",
            "bullet1": "この「デバイス」のワークフローで、直接のアラーム入力になるのは binary_sensor エンティティのみです。",
            "bullet3": "カスタムイベントと手動サービスのフォールバックには、Home Assistant の高度な知識が必要です。",
            "bullet4": "未対応のデータは、RUBISE に渡す前に、Home Assistant の Threshold ヘルパーまたはテンプレートヘルパーで正規化してください。",
            "bullet5": "ソース固有の設定と診断には、MQTTマネージャー、RF Bridge、ESPHomeマネージャーを使ってください。",
            "bullet2": "検出はドメインに基づくもので、物理デバイスがセキュリティ用途に適していることを保証するものではありません。",
            "bullet6": "RUBISE は、電波の到達範囲、モバイルのプッシュ送信、デバイスのファームウェア、利用できない Home Assistant インテグレーションを修復しません。",
            "example": "複雑な変換は Home Assistant のヘルパーや自動化で行い、RUBISE には、小さく安定したバイナリセンサー、イベント、またはサービスの取り決めだけを公開してください。",
            "body": "「デバイス」が提供するのは安全なオンボーディングであり、汎用のエンティティエディターや自動化ビルダーではありません。インテグレーション、ヘルパー、テンプレート、エンティティレジストリの変更、サービスの可用性は、引き続き Home Assistant の責任です。"
          },
          "unsupportedData": {
            "title": "10. 未対応のデータを対応させる",
            "bullet3": "Home Assistant がオンとオフを分かりやすく表示できるよう、適切なバイナリセンサーのデバイスクラスを割り当てます。",
            "bullet1": "数値センサーが、しきい値を上回ったとき、または下回ったときにアクティブになるようにするには、Threshold ヘルパーを使います。",
            "bullet2": "複数のエンティティや標準外の状態が関わる条件には、テンプレートのバイナリセンサーを使います。",
            "bullet4": "ソースのノイズを意図して安定させる必要がある場合は、テンプレートのバイナリセンサーで delay_on または delay_off を使います。",
            "warning": "RUBISE は、受け取ったバイナリセンサーの状態をそのまま使います。しきい値やテンプレートが不適切だと、誤報が発生したり、実際の状況が見逃されたりすることがあります。",
            "body": "RUBISE のアラーム入力は、バイナリのアクティビティソースです。接続する前に、数値、テキスト、複合データを、意味のある Home Assistant のバイナリセンサーに変換してください。",
            "example": "現在の Home Assistant の YAML パターン:template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem。しきい値が1つで足りる場合は、Threshold ヘルパーをおすすめします。"
          },
          "customEvents": {
            "title": "9. イベント出力と互換性のある自動化",
            "bullet1": "プロジェクトの検証ルールに合う、固定の小文字のイベント名を使い、それを管理するリスナーを文書化してください。",
            "bullet3": "最小出力は、ルーティングと結果の情報だけを必要とするインテグレーション向けに任意の詳細を省略します。標準出力は、通常の安全なトラブルシューティング用の項目を提供します。",
            "bullet4": "イベントの利用側は、動作する前にスキーマのバージョンと項目を検証し、理解できない項目は無視してください。",
            "example": "イベント出力の宛先を作成し、Home Assistant の自動化でそのイベントを待ち受け、エンベロープのバージョンを検証して、送信先に必要な項目だけを転送します。",
            "warning": "イベントのエンベロープ全体を、信頼できないシステムに転送しないでください。内容を伏せた通知のコンテキストでも、世帯、アラーム、インシデント、受信者の情報が分かる場合があります。",
            "bullet2": "正規のエンベロープはバージョン付きで上限があります。実行可能なアクションのシークレットを公開せずに、イベント、カテゴリ、宛先のスナップショット、レンダリングされた内容、ポリシー、安全なコンテキスト、タイムスタンプを識別します。",
            "body": "イベント出力を使うと、RUBISE は自動化や互換性ブリッジ向けに Home Assistant のバスイベントを発行できます。通常の通知ルーティングモデルを使いますが、スマートフォン、ブラウザー、通知サービスは呼び出しません。",
            "bullet5": "再起動、再試行、上流のイベントの重複が外部のワークフローに影響する場合があるため、利用側は冪等にしてください。",
            "body2": "設定済みのイベント名には直接モードを、共通の RUBISE 出力イベントには共有モードを選びます。標準と最小のプリセットは、含める安全なコンテキストの量を制御します。"
          }
        },
        "openAria": "デバイスのヘルプを開く",
        "snapshot": {
          "notifications": "通知先",
          "current": "現在のデバイス画面",
          "inputs": "検出されたバイナリセンサー",
          "events": "検出されたイベントエンティティ",
          "outputs": "検出されたアクションエンティティ"
        },
        "intro": "RUBISE が Home Assistant のエンティティを検出し、アラームセンサー、アクションの対象、イベントソース、通知先を接続する仕組みを説明します。",
        "safetyNote": "「デバイス」はオンボーディングの拠点です。エンティティを接続すると RUBISE の設定が変わりますが、この読み取り専用のガイドが、デバイスを保存、テスト、制御することはありません。"
      },
      "sensors": {
        "related": {
          "rfBridge": "RF Bridge を開く",
          "sos": "SOS / 強迫を開く",
          "zones": "ゾーンを開く",
          "modes": "モードを開く",
          "sensorAlerts": "センサーアラートを開く",
          "history": "アラーム履歴を開く",
          "mqttDiagnostics": "MQTT 診断を開く",
          "recipes": "スマートアームトリガーを開く",
          "mqtt": "MQTT センサー設定を開く",
          "devices": "デバイスのアラームセンサーを開く"
        },
        "title": "センサーのヘルプ",
        "sections": {
          "bestPractices": {
            "title": "ベストプラクティス",
            "body": "識別は明示的に、信頼できる情報源は1つに、既定値は保守的にすることをおすすめします。",
            "bullet2": "互換性ミラーを、その元のパイプラインに再び入力しないでください。",
            "bullet4": "不明または利用できないソースは、確認が済むまで保護モードに含めないでください。",
            "bullet5": "センサーを削除する前に、ゾーン、モード、アラート、SOS、レシピの依存関係を記録しておいてください。",
            "bullet1": "固定のIDと、物理的な場所と用途が分かる名前を付けてください。",
            "bullet3": "保持されたアラーム入力は拒否し、MQTT やイベントのソースは信頼できるネットワークで検証してください。"
          },
          "troubleshooting": {
            "title": "トラブルシューティング",
            "body": "失敗は、ソースの伝送から、識別、マッピング、ポリシー、最終的なアラームの結果の順にたどってください。",
            "bullet6": "予期しない重複:複数のバインド、互換イベントの転送、ミラーされたエンティティを確認します。",
            "bullet5": "RF の不一致:ペアリングされたプロトコルとコード、および内蔵と外部の互換性の衝突を確認します。",
            "bullet4": "HA エンティティが無視される:エンティティがまだ存在し、利用可能で、設定したアクティブ状態になったかを確認します。",
            "bullet2": "行は表示されるがアラームにならない:有効状態、アラートのみの配置、ゾーン、現在のモード、イベントのマッピング、アラームの状態を確認します。",
            "bullet3": "MQTT が無視される:サブスクリプションの準備状況、retain フラグ、テキストの完全一致のマッピング、JSONパス、共有センサーID、診断の理由を確認します。",
            "bullet1": "行が表示されない:ソースマネージャーが有効で、サブスクライブまたは待ち受けしており、想定どおりのトピック、エンティティ、コード、イベントタイプを使っていることを確認します。"
          },
          "sources": {
            "title": "ソースの管理元",
            "bullet3": "HA エンティティ:ソースのエンティティは Home Assistant が管理し、RUBISE はバインドを通じてその状態を監視します。",
            "bullet4": "カスタム:手動で作成した識別に対するイベントの送信は、RUBISE または外部のインテグレーションが担当します。",
            "bullet5": "未管理:アクティビティは存在しますが、正規の管理対象レコードがなく、自動的には信頼されません。",
            "bullet1": "内蔵 RF Bridge:RF Bridge がペアリングと無線のメタデータを管理し、センサーマネージャーが管理対象の識別をミラーします。",
            "bullet6": "外部イベントの正規化:マッピングによって、選択した Home Assistant イベントを管理対象のセンサーイベントに変換します。",
            "bullet2": "MQTT:MQTTマネージャーがサブスクリプションとペイロードの伝送を管理し、センサーのバインドがペイロードを正規化されたイベントにマッピングします。",
            "body": "ソースのラベルは、どのサブシステムが検出と伝送を担当するかを示します。共有の識別とアラームポリシーは、センサーマネージャーが管理します。"
          },
          "ha": {
            "title": "Home Assistant エンティティのセンサー",
            "bullet3": "エンティティの実際のドメインとデバイスクラスに合ったアクティブ状態を選んでください。",
            "bullet1": "「デバイス -> アラームセンサー」で、対応する binary_sensor エンティティを検出して接続します。",
            "bullet4": "RUBISE が作成した互換性ミラーを、同じセンサーパイプラインに再びバインドしないでください。",
            "body": "Home Assistant エンティティのバインドは、既存のエンティティを監視し、設定したアクティブ状態を RUBISE のイベントに変換します。",
            "bullet2": "ソースのエンティティは引き続き Home Assistant が管理します。Home Assistant 側で削除すると、修復または削除するまで RUBISE のバインドは利用できなくなります。"
          },
          "zonesModes": {
            "title": "ゾーンと警戒モード",
            "bullet2": "センサーを移動すると、適用されるゾーン単位のモードルールが変わります。",
            "bullet3": "モードごとのセンサー除外は、より広いゾーンの動作を上書きできます。",
            "bullet1": "新しいセンサーは、意図的に配置するまで「未割り当て」から始まる場合があります。",
            "body": "ゾーンは、エリアや用途ごとにセンサーをまとめます。警戒モードは、どのゾーンとセンサー除外を保護対象にするかを決めます。",
            "bullet4": "ドア、外周、屋内のセンサーのゾーンを変更したら、入場遅延と即時トリガーのポリシーを見直してください。"
          },
          "edgeCases": {
            "title": "重要なエッジケース",
            "bullet2": "利用できない Home Assistant エンティティは、新しい状態遷移を提供できません。",
            "bullet3": "保持された MQTT メッセージは、受信されても、意図的に拒否されることがあります。",
            "bullet1": "無効なセンサーに古い履歴が残っていても、通常の処理には参加しません。",
            "bullet5": "IDを削除して再作成すると、表示上のIDが同じでも、新しいセンサーのインスタンスとして扱われます。",
            "body": "ソースが正常でも、そのバインドやポリシーのためにアラームにならないことがあり、その逆もあります。",
            "bullet4": "1つの識別に2つのバインドがあると、ソースが固定のイベントIDや再通知の仕組みを提供しない限り、アクティビティが重複することがあります。"
          },
          "security": {
            "title": "セキュリティとプライバシー",
            "bullet1": "認証付きの MQTT、範囲を限定したネットワークアクセス、正確なトピック、保持されないセキュリティメッセージを使ってください。",
            "bullet4": "外部インテグレーションには最小限の権限を与え、侵害されたソースは調査の前に無効にしてください。",
            "bullet2": "センサーの編集、削除、外部イベントのマッピング、ソース設定は、既存の設定ロックのポリシーで保護してください。",
            "bullet3": "通常の診断では、生のペイロード、認証情報、PINコード、タグ、Webhook のシークレット、座標を表示しないでください。",
            "body": "センサーの入力はセキュリティ操作を開始できるため、伝送経路と設定へのアクセスは、信頼が必要な制御面として扱ってください。",
            "warning": "信頼できる伝送経路であっても、受信するすべてのセンサーIDが信頼できるとは限りません。識別とポリシーは、引き続き意図して設定する必要があります。"
          },
          "useCases": {
            "title": "一般的な設定パターン",
            "body": "物理ソースごとに、管理元を1つに決めてください。",
            "bullet5": "サードパーティのイベント連携:外部イベントを、固定の管理対象IDにマッピングします。",
            "bullet2": "屋内 PIR:アクティブ/非アクティブのモーションマッピング。履歴を読みやすくするためにアクティビティをグループ化します。",
            "bullet4": "既存の MQTT デバイス:センサーごとの正確なトピックバインドで、保持メッセージは無効にします。",
            "bullet1": "ドア接点:開/閉の状態マッピング、玄関または外周ゾーン、必要に応じて入場遅延。",
            "bullet3": "煙または水のセンサー:検知/正常復帰の明示的なマッピング、安全重視のアラート、慎重に選んだアラームへの参加。"
          },
          "custom": {
            "title": "カスタム管理センサー",
            "bullet3": "確実な送信と重複排除は、引き続き外部インテグレーションの責任です。",
            "bullet1": "バインドのないカスタムセンサーは、注入またはインテグレーションがアクティビティを送信するまで動作しません。",
            "warning": "手動注入は運用上のテストであり、現在のポリシーで許可されている場合はアラームを作動させることがあります。",
            "bullet2": "ゾーン、履歴、ルールの整合性を保つため、1つの物理ソースには存続期間中ずっと同じセンサーIDを使ってください。",
            "body": "カスタムセンサーは、手動テストや、組み込みのソースマネージャーを使わない外部インテグレーションのための、固定の管理対象識別です。"
          },
          "overview": {
            "title": "センサーマネージャーの役割",
            "bullet3": "アクティビティ履歴があるだけでは、未知のソースが自動的に信頼されたり、アラームに対応したりすることはありません。",
            "bullet2": "RF Bridge、MQTT、Home Assistant エンティティ、カスタムインテグレーション、外部イベントは、すべて1つの正規化されたセンサーパイプラインに入ります。",
            "bullet1": "管理対象センサーには、固定のセンサーID、表示名、種類、有効状態、ソースのメタデータ、バインド、ポリシーの状況があります。",
            "body": "センサーマネージャーは、センサーの識別とアラームポリシーの正規のレジストリです。ソースごとのセクションは、同じ管理対象レコードを表示するビューであり、別々のセンサーデータベースではありません。"
          },
          "controls": {
            "title": "各操作で変わること",
            "warning": "アクティビティの注入は、実際のセンサーパイプラインを使います。意図したテストにのみ使用してください。",
            "bullet2": "統計のリセットは、算出されたカウンターを消去します。管理対象センサーとその設定は消去されません。",
            "bullet4": "削除はソースに応じて動作し、確認後に管理対象レコードと所有する参照を削除します。",
            "body": "編集は識別とポリシーの項目を変更します。バインドの操作は、ソースがその識別に届く方法を変更します。",
            "bullet3": "履歴の消去は、メンテナンス用の保護機能に従って記録済みのアクティビティを削除します。センサーの定義は削除されません。",
            "bullet1": "有効化または無効化は、センサーが通常の処理に参加するかどうかを制御します。履歴は削除されません。"
          },
          "mqtt": {
            "title": "MQTT センサーとバインド",
            "bullet4": "保持された(retained)セキュリティメッセージは、再起動後の再生を防ぐため、既定で拒否されます。",
            "bullet3": "共有トピックでは、一致するセンサーIDを必須にでき、1つのメッセージが対象のバインドにのみ届くようにできます。",
            "warning": "コマンド、認証情報、タグのスキャン、またはアクティブなアラームセンサーのイベントを、MQTT の retain フラグ付きで公開しないでください。",
            "bullet1": "センサーごとのバインドは、予約されていない正確な1つのトピックをサブスクライブし、設定したテキストまたはJSONの値をマッピングします。",
            "bullet2": "テキストのマッピングは、既定では完全一致で大文字と小文字を区別します。JSONパスは、ドット区切りのシンプルなプロパティパスであり、完全な JSONPath 式ではありません。",
            "bullet5": "形式が不正、マッピングなし、不一致、保持済み、またはサブスクライブされていないペイロードは、アラームを作動させません。安全な理由は MQTT 診断で確認してください。",
            "body": "MQTT では、正規化された汎用センサーイベント、またはセンサーごとのシンプルな状態ペイロードを送れます。どちらの経路も通常の管理対象センサーパイプラインに入ります。"
          },
          "unmanaged": {
            "title": "未管理のアクティビティソース",
            "bullet2": "ソースを昇格させるのは、その出所、種類、対象ゾーンを確認してからにしてください。",
            "bullet1": "確認や診断のために表示されますが、通常のアラームセンサーとして自動的に信頼されることはありません。",
            "bullet3": "自動昇格のポリシーは、信頼できる伝送経路と、形式が正しい正規化イベントに限定してください。",
            "body": "未管理の行は、アクティビティや統計に現れていますが、まだ正規の管理対象センサーのレコードがありません。",
            "warning": "見慣れないIDは、ノイズ、古いインテグレーション、または信頼できないイベントソースの可能性があります。昇格させる前に調査してください。"
          },
          "externalEvents": {
            "title": "外部イベントの正規化",
            "bullet3": "プレビューは、アラームイベントを送信せずにマッピングを検証します。",
            "bullet4": "不明なセンサーの扱いによって、新しい識別を無視するか、確認待ちにするか、昇格させるかが決まります。",
            "warning": "信頼できるインテグレーションのイベントのみを正規化してください。そうしないと、Home Assistant のイベントがアラームの入力になる可能性があります。",
            "bullet2": "専用のソースが1つの場合は固定のセンサーIDを、信頼できる複数センサーのイベントストリームには動的パスを使います。",
            "body": "外部イベントのマッピングは、1つの Home Assistant イベントタイプを待ち受け、そのフィールドを正規化された RUBISE のセンサーイベントに変換します。",
            "bullet1": "イベントタイプと、センサーIDおよびイベントのプロパティパスを設定します。名前、種類、状態、タイムスタンプは任意です。"
          },
          "testing": {
            "title": "センサーを安全に追加してテストする",
            "bullet4": "実際のアラームテスト中は、常に認可された解除手段を使える状態にしておいてください。",
            "warning": "プレビューツールは何も変更しませんが、アクティビティの注入と実際のソースイベントは変更を伴います。",
            "bullet1": "最初に、RF ペアリング、MQTT 診断、Home Assistant エンティティの状態、またはソースのインテグレーション自体のテストを使います。",
            "bullet2": "管理対象ID、種類、有効状態、ゾーン、モードへの参加、想定されるアクティブ/正常復帰のマッピングを確認します。",
            "bullet3": "最初の実際の動作テストは解除中に行い、履歴を確認してから、管理された警戒モードでテストします。",
            "body": "まずソースの管理元から始めて、識別を作成または検出し、バインドを確認してから、警戒テストの前にポリシーを確認します。"
          },
          "pipeline": {
            "title": "正規化されたイベントのパイプライン",
            "bullet4": "正規化されたイベントが、アラームを作動させずに状態と履歴だけを更新することもあります。",
            "bullet1": "ソースの伝送がイベントを受信し、それを管理対象センサーの識別に解決します。",
            "bullet2": "センサーの種類とマッピングされたイベントによって、アクティブ、非アクティブ、開、閉、検知、正常復帰のどれとして扱うかが決まります。",
            "bullet3": "有効状態、アラートのみの配置、ゾーンへの所属、モードポリシー、入場遅延などの保護機能が、結果を決定します。",
            "body": "RUBISE は、センサー、ゾーン、モード、アラームの各ルールを適用する前に、対応する各ソースを正規化されたセンサーイベントに変換します。"
          },
          "identity": {
            "title": "センサーの識別と固定ID",
            "bullet1": "表示名を変更しても、センサーIDは変わりません。",
            "bullet3": "管理対象を完全に削除すると、所有する参照が削除され、IDは意図的な再利用のために解放されます。",
            "warning": "PINコード、タグ、認証情報、座標などの機密情報を、センサーIDや名前に含めないでください。",
            "bullet2": "同じ物理センサーを表す場合、複数のバインドが同じ管理対象の識別に入力できます。",
            "body": "センサーIDは、バインド、ゾーン、モード、履歴、アラート、レシピ、インテグレーションにまたがる RUBISE の内部的な取り決めです。"
          },
          "states": {
            "title": "センサーの種類、状態、イベント",
            "bullet1": "ドア、接点、窓のソースは、通常は開と閉にマッピングされます。",
            "bullet4": "不明な種類は、意味が設定されるまで保守的に扱われます。",
            "bullet3": "煙、一酸化炭素、水、振動には、検知/正常復帰、または濡れ/乾燥の明示的なマッピングを使ってください。",
            "bullet5": "リモートとボタンのイベントは、アラーム、SOS、レシピのアクションを要求する前に、明示的なポリシーが必要です。",
            "bullet2": "モーションと PIR のソースは、通常はアクティブと非アクティブにマッピングされます。繰り返されるアクティビティは、最初のアラームイベントを遅らせることなく、表示用にまとめることができます。",
            "body": "センサーの種類によって、イベントの意味が決まります。ドアや接点は状態を持ちます。モーション、振動、煙、水、リモート入力では、アクティブと正常復帰の意味が異なる場合があります。"
          },
          "sosRecipes": {
            "title": "SOS、レシピ、リモート入力",
            "bullet3": "リモートとボタンのセンサーには、操作が重複しないよう、明確な用途を1つだけ割り当ててください。",
            "body": "緊急ソースと自動化のトリガーは、管理対象センサーの識別の上に、明示的なポリシーを設定して使います。",
            "bullet1": "SOS / 強迫のソースは別に設定され、緊急専用にすることも、アラームにも参加させることもできます。",
            "warning": "緊急入力や自動化入力のテストは、通知やハードウェア操作を受け取る可能性のある全員に知らせてから行ってください。",
            "bullet2": "スマートアームトリガーは、通常のアラームパイプラインを通じて警戒を要求できます。その状態と認可のルールをバイパスすることはありません。"
          },
          "history": {
            "title": "履歴、統計、ヒートマップ",
            "bullet4": "アラーム履歴に記録されるのはアラームの結果であり、伝送レベルのすべてのメッセージではありません。",
            "bullet3": "RF 診断とソースのログには、通常のセンサー履歴とは別に、伝送の状況が残ることがあります。",
            "bullet2": "統計のリセット、アクティビティ履歴の消去、ヒートマップのクリーンアップ、管理対象の削除は、それぞれ別の操作です。",
            "bullet1": "アクティビティのグループ化は表示だけを変えます。最初の正規化イベントは、引き続き直ちにアラーム評価に渡されます。",
            "body": "センサーのアクティビティは、最近のアクティビティ、センサー履歴、統計、ヒートマップ分析、アラームインシデントの状況の基になります。"
          },
          "rf": {
            "title": "内蔵および外部の RF センサー",
            "warning": "警戒中に RF ソースをテストする前に、プロトコル、コード、センサーの種類、ゾーンを確認してください。",
            "bullet3": "外部互換イベントは出力専用で、RF の観測として RUBISE に受け付けられることはありません。",
            "bullet4": "内蔵 RF センサーを削除すると、管理元のマネージャーを通じて、ペアリング済みの RF Bridge のレコードも削除されます。",
            "bullet1": "管理対象の名前や種類はここで編集できます。内蔵 RF のメタデータは、ペアリング済みのレコードに同期されます。",
            "bullet2": "オプションの Home Assistant RF バイナリセンサーは互換性のためのミラーであり、RUBISE に戻して入力すべき別のソースではありません。",
            "body": "内蔵の433 MHz センサーのペアリングと診断は RF Bridge で行います。ペアリングされたレコードは、同じ固定センサーIDでセンサーマネージャーにミラーされます。"
          },
          "alerts": {
            "title": "センサーアラートとアラートのみのセンサー",
            "bullet2": "アラートのみのアクティビティも、センサー履歴と診断に表示されることがあります。",
            "bullet3": "スケジュール、再通知間隔、通知先、送信動作は、センサーアラートのルールに属します。",
            "warning": "保護対象のセンサーをアラートのみに移すと、すべてのモードでアラーム作動の対象から外れます。",
            "body": "センサーアラートは、メインのアラームの流れとは独立して、センサーのアクティビティを通知できます。",
            "bullet1": "非表示のアラートのみゾーンは、センサーをセンサーアラートで使える状態に保ちつつ、通常のアラーム作動からは除外します。"
          }
        },
        "snapshot": {
          "managed": "管理対象センサー",
          "enabled": "有効なセンサー",
          "alertOnly": "アラートのみのセンサー",
          "unassigned": "未割り当てのセンサー",
          "externalMappings": "外部イベントのマッピング",
          "unmanaged": "未管理のアクティビティソース"
        },
        "intro": "RUBISE Home Alarm におけるセンサーの識別、ソースの管理、バインド、アラームへの参加、テスト、安全な削除について説明します。",
        "safetyNote": "センサーを変更すると、アラームを作動させる条件が変わる場合があります。頼りにする前に、センサーのゾーン、有効状態、バインド、モードへの参加を確認してください。"
      },
      "cameras": {
        "snapshot": {
          "managed": "管理対象カメラ",
          "alerts": "アラート有効のチャンネル",
          "alarm": "アラーム有効のチャンネル"
        },
        "related": {
          "sensors": "センサーを開く",
          "zones": "ゾーンを開く",
          "modes": "モードを開く",
          "alerts": "センサーアラートを開く",
          "cameras": "カメラを開く"
        },
        "sections": {
          "testing": {
            "title": "テスト",
            "bullet1": "このテストは本番のアラーム処理を抑制しません。警戒中のテストは慎重に行ってください。",
            "bullet2": "最後の検知、ソースの可用性、キューの深さ、ONVIF の再接続状況を確認します。",
            "body": "受動的なカメラ検知テストを実行し、人物と一般的なモーションを別々に作動させて、設定した人物センサーだけがアラーム経路に入ることを確認します。"
          },
          "privacy": {
            "title": "プライバシー",
            "warning": "パスワード付きのストリームURLを、カメラ名、トピック、手動ソースのラベルに入れないでください。",
            "body": "RUBISE が保存するのは、カメラの識別情報、検知の種類、タイムスタンプ、アラームの状況のみです。動画、音声、顔、設定用のスナップショットは記録しません。"
          },
          "onvif": {
            "title": "ダイレクト ONVIF",
            "bullet1": "ローカルデバイスを検出するか、そのプライベートIPアドレスとポートを入力し、認証情報をテストしてから、プロファイルとトピックを確認します。",
            "bullet3": "認証情報は HA の設定エントリが保持し、RUBISE のカメラレジストリや持ち運び可能なセンサーバックアップには含まれません。",
            "bullet2": "ダイレクトのトピックは、最初は診断専用です。人物チャンネルに昇格させる前に、実際のトピックと正確なブール値の項目を確認してください。",
            "warning": "ONVIF 接続の失敗は、そのダイレクトカメラにのみ影響します。別の HA 環境に復元した後は、認証情報を再リンクしてください。",
            "body": "カメラがすでに Home Assistant で設定されている場合は、HA の ONVIF エンティティを使います。ダイレクト ONVIF は、別のイベント経路が必要なローカルカメラ向けです。"
          },
          "sources": {
            "title": "カメラのソース",
            "bullet2": "RTSP、MJPEG、HLS、WebRTC、スナップショットはメディアの経路であり、検知ソースではありません。",
            "bullet1": "NVR、テンプレートエンティティ、カメラデバイス外の解析には手動バインドを使います。別のゾーンが必要なチャンネルは、センサーマネージャーで分離してください。",
            "body": "Home Assistant のカメラデバイスは、同じデバイスのバイナリセンサーとイベントエンティティを自動的に公開します。複数の ONVIF ビデオプロファイルを持つデバイスも同様です。"
          },
          "overview": {
            "title": "カメラの管理範囲",
            "body": "カメラは、メディアと検知の機能を個別に備えたデバイスです。RUBISE が利用するのは検知のメタデータのみで、動画、コーデック、ストリーム、メーカー固有の制御は Home Assistant とカメラのインテグレーションが管理します。"
          },
          "alerts": {
            "title": "アラートと状態",
            "bullet1": "有効で実際に使われているカメラ検知ソースが見つからない、または利用できない場合、システムヘルスが警告します。",
            "body": "アラートとアラームトリガーは、チャンネルごとに独立した設定です。センサーアラートのルールでは、1つのカメラセンサー上の特定のチャンネルを対象にできます。メディアがオフラインでも、それだけで正常な検知エンティティが無効になることはありません。"
          },
          "media": {
            "title": "メディアと操作",
            "bullet2": "メーカー固有の操作やストリーム設定は、そのデバイスを管理する HA インテグレーションで行ってください。",
            "bullet1": "動画のみのソースは、検知エンティティがなければアラームを作動させられません。",
            "body": "「カメラを開く」は Home Assistant のカメラ画面を使います。「スナップショットを撮影」は、設定用に HA プロキシ経由で1枚の画像を要求するもので、RUBISE には保存されません。"
          },
          "recovery": {
            "title": "修復と復旧",
            "bullet2": "持ち運び可能なセンサーバックアップには、カメラのメタデータとチャンネルが含まれますが、ダイレクト ONVIF のパスワードは含まれません。",
            "bullet1": "無効にしたカメラは記録を保持しますが、イベントを処理しません。除外したカメラは、アクティブな検出の対象外のままです。",
            "body": "機能を更新すると、既存のマッピングを置き換えずに新しい HA の検知エンティティを追加できます。センサーマネージャーの ID を維持するには、既存のチャンネルを再バインドします。"
          },
          "personOnly": {
            "title": "人物検知のみのアラーム設定",
            "warning": "新しいチャンネルは受動的に観測されます。アラートとアラームの経路は最初はオフです。",
            "bullet1": "一般的なモーションは観測のみのままにするか、アラームトリガーを有効にせずにセンサーアラートを有効にします。",
            "bullet2": "チャンネル名から人物検知を推測できても、イベントが届くことの証明にはなりません。まず実際の状態遷移を確認してください。",
            "body": "カメラを登録し、検出された人物チャンネルでアラームトリガーを有効にしてから、管理対象のカメラセンサーを、センサーまたはゾーンで玄関ゾーンに割り当てます。警戒モードへの参加はそこで選択します。"
          }
        },
        "title": "カメラのヘルプ",
        "intro": "動画の伝送や解析をアラームインテグレーションに移すことなく、カメラの検知を RUBISE に接続します。",
        "safetyNote": "カメラの検知設定を変更すると、アラームの保護範囲に影響する場合があります。頼りにする前に、人物検知の正確なソースとそのゾーンを確認してください。"
      }
    },
    "notificationDependencyHealth": {
      "action": "削除済みのデバイスを確認",
      "notifications": "削除されたデバイスの影響を受ける通知ルートが {{count}} 件あります。復元を確認するか、ルートを置き換えてください。",
      "recipes": "削除されたデバイスの影響を受ける、スマートアームの通知またはクイック警戒の依存関係が {{count}} 件あります。",
      "sos": "削除されたデバイスの影響を受ける、SOS の送信または信頼済みデバイスの依存関係が {{count}} 件あります。セキュリティの権限には、手動での再承認が必要です。",
      "sos_one": "削除されたデバイスの影響を受ける、SOS の送信または信頼済みデバイスの依存関係が {{count}} 件あります。セキュリティの権限には、手動での再承認が必要です。"
    },
    "fingerprintVault": {
      "actions": {
        "preview": "復旧をプレビュー",
        "package": "暗号化されたパッケージをインポート",
        "export": "暗号化されたパッケージをエクスポート",
        "apply": "一致するエントリーを復元",
        "raw": "生のボールトとキーを復元",
        "download": "暗号化されたパッケージをダウンロード"
      },
      "title": "指紋ボールトの復旧",
      "raw": {
        "vault": "生の指紋ボールトのファイル",
        "key": "生の指紋ボールトのキーファイル"
      },
      "package": {
        "file": "暗号化された復旧パッケージ",
        "passphrase": "復旧パッケージのパスフレーズ",
        "newPassphrase": "復旧パッケージの新しいパスフレーズ"
      },
      "errors": {
        "fileRequired": "必要な復旧ファイルをすべて選択してください。",
        "fileTooLarge": "指紋の復旧ファイルは 4 MB 以下にしてください。"
      },
      "preview": "一致 {{matched}} 件、競合 {{conflicts}} 件、無視 {{ignored}} 件。",
      "exported": "暗号化された指紋の復旧パッケージをダウンロードしました。",
      "acknowledgement": "この操作が、再利用可能なモジュールの承認用データを扱うことを理解しました。",
      "description": "再利用可能な Grow モジュールの承認用データを、通常のポータブルなバックアップとは別に復旧します。",
      "restored": "不足していた一致するボールトのエントリーを復元しました。影響を受けるすべてのリーダーで、新たなライブ検証が必要になります。",
      "warning": "このデータは、保護された指紋モジュールを承認できます。エクスポートしたパッケージはオフラインで保管し、診断情報や通常のバックアップには決して含めないでください。"
    },
    "mqttWizard": {
      "title": "MQTT センサーを追加",
      "steps": {
        "confirm": "確認",
        "details": "名前",
        "done": "完了",
        "listen": "待ち受け",
        "ecosystem": "デバイスの種類",
        "import": "デバイスを選択",
        "test": "テスト",
        "protect": "保護"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "rtl_433 の無線受信機が受信するセンサーです。"
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly のドア、窓、モーションのセンサーと、Shelly の入力です。"
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "ドア、窓、モーションの接点に接続した、Tasmota のスイッチと入力です。"
        },
        "generic": {
          "name": "その他のデバイス",
          "description": "その他のデバイス: 待ち受けるトピックを入力してください。"
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee2MQTT 経由の Zigbee センサーです。まとめてインポートすることもできます。"
        },
        "tasmota_rf": {
          "name": "Tasmota RF ブリッジ",
          "description": "Tasmota を実行している Sonoff RF Bridge が受信する、433 MHz センサーです。"
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "MQTT にパブリッシュする、ESPHome のバイナリセンサーです。"
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "OpenMQTTGateway が受信する、433 MHz センサーです。"
        }
      },
      "fields": {
        "device": "デバイス",
        "topic": "トピック",
        "code": "コード",
        "sensorType": "センサーの種類",
        "name": "名前",
        "sensorId": "センサーID",
        "stateField": "状態フィールド",
        "health": "状態の報告",
        "learnTopic": "待ち受けるトピック",
        "baseTopicHelp": "通常は zigbee2mqtt です。",
        "baseTopic": "Zigbee2MQTT のベーストピック",
        "sensorIdHelp": "小文字、数字、アンダースコアを使用できます。",
        "learnTopicHelp": "例: home/garage/#。ブローカー全体のワイルドカードは使用できません。",
        "protection": "保護",
        "advanced": "詳細設定"
      },
      "actions": {
        "listen": "待ち受けを開始",
        "stop": "停止",
        "back": "戻る",
        "next": "次へ",
        "add": "センサーを追加",
        "refresh": "更新",
        "useSecondCode": "使用する",
        "finish": "完了",
        "saving": "保存中…",
        "addAnother": "別のものを追加",
        "listenAgain": "もう一度待ち受け",
        "importDevices": "デバイスをインポート",
        "importSelected": "{{count}} 件をインポート",
        "swap": "二つの値を入れ替える",
        "advanced": "代わりに手動で設定する",
        "turnOnInput": "MQTT センサーの入力をオンにする",
        "walkTest": "完全なウォークテストを実行"
      },
      "values": {
        "open": "開",
        "closed": "閉",
        "detected": "検出",
        "clear": "正常",
        "active": "アクティブ",
        "inactive": "非アクティブ",
        "wet": "濡れている",
        "dry": "乾いている"
      },
      "healthParts": {
        "availability": "オンライン/オフライン",
        "none": "なし",
        "tamper": "改ざん",
        "signal": "信号",
        "battery": "バッテリー"
      },
      "badges": {
        "likely": "最も可能性が高い",
        "alreadyAdded": "追加済み",
        "bothStates": "両方の状態を確認",
        "messages": "メッセージ {{count}} 件",
        "messages_one": "メッセージ {{count}} 件"
      },
      "codeLabel": "コード {{code}}",
      "errors": {
        "nameRequired": "名前を入力してください。",
        "unknown_preset": "不明なデバイスの種類です。",
        "invalid_topic": "トピックが無効です。",
        "nothingSelected": "デバイスを一つ以上選択してください。",
        "topic_required": "待ち受けるトピックを入力してください。",
        "invalid_base_topic": "ベーストピックが無効です。",
        "sensor_id_exists": "このIDのセンサーはすでに存在します。",
        "generic": "MQTT センサーをセットアップできませんでした。",
        "noActiveValue": "作動した状態の値が取得されませんでした。",
        "binding_overlap": "別のセンサーが、このトピックと値をすでに使用しています。",
        "idFormat": "センサーIDには、小文字、数字、アンダースコアを使用してください。",
        "topic_too_broad": "そのトピックでは、ブローカー全体を待ち受けてしまいます。より範囲の狭いトピックを使用してください。",
        "mqtt_unavailable": "MQTT ブリッジが実行されていません。先に MQTT マネージャーで、MQTT ブリッジをオンにしてください。",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT から応答がありませんでした。ベーストピックと、Zigbee2MQTT が実行されていることを確認してください。",
        "mqtt_bridge_off": "MQTT センサーの入力がオフです。先にオンにしてください。",
        "unknown_zone": "そのゾーンはもう存在しません。別のゾーンを選択してください。",
        "invalid_protection": "センサーで家をどのように守るかを選択してください。",
        "ha_mqtt_not_set_up": "Home Assistant の MQTT インテグレーションがセットアップされていません。先に、設定 → デバイスとサービスで追加してください。",
        "broker_disconnected": "Home Assistant が MQTT ブローカーに接続されていません。ブローカーと MQTT インテグレーションを確認してください。"
      },
      "listenEnded": "待ち受けを停止しました",
      "confirmed": "両方の状態を確認しました。",
      "waiting": "センサーを待っています…",
      "done": "センサー {{count}} 件を追加しました。",
      "listening": "待ち受け中… 残り {{seconds}} 秒",
      "autoClears": "{{seconds}} 秒後に自動で正常に戻ります",
      "loadingDevices": "Zigbee2MQTT のデバイスリストを読み込んでいます…",
      "noDevices": "対応する Zigbee2MQTT のセンサーが見つかりませんでした。",
      "willTurnOnInput": "保存すると、MQTT センサーの入力がオンになります。",
      "nothingHeard": "何も受信しませんでした。デバイスの種類を確認して、もう一度待ち受けてください。",
      "triggerNow": {
        "openmqttgateway": "センサーを作動させてください。ドアを開ける、またはリモコンのボタンを押します。",
        "rtl_433": "センサーを作動させてください。ドアを開ける、またはリモコンのボタンを押します。",
        "generic": "センサーを作動させてください。メッセージを送信したデバイスが、下に表示されます。",
        "tasmota": "センサーを作動させてください。ドアや窓を開ける、またはボタンを押します。",
        "esphome": "センサーを作動させてください。ドアや窓を開ける、またはモーションセンサーの前を通ります。",
        "shelly": "センサーを作動させてください。ドアや窓を開ける、またはモーションセンサーの前を通ります。",
        "zigbee2mqtt": "センサーを作動させてください。ドアや窓を開ける、モーションセンサーの前を歩く、またはボタンを押します。",
        "tasmota_rf": "センサーを作動させてください。ドアを開ける、またはリモコンのボタンを押します。RF センサーは、コードを何度か繰り返し送信しますが、これは正常です。"
      },
      "unconfirmedNote": "一つの状態しか確認できませんでした。続行できますが、先に値を確認してください。",
      "inputOff": "MQTT センサーの入力がオフのため、MQTT センサーはまだアラームに届きません。",
      "doOpposite": "次に、反対の操作(ドアや窓を閉める)を行い、RUBISE が両方の状態を確認できるようにしてください。",
      "ecosystemIntro": "センサーは、どこから MQTT メッセージを送信しますか?トピックと値は、RUBISE が入力します。",
      "importIntro": "追加するセンサーを選択します。それぞれに、状態フィールド、開/閉の値、可用性、バッテリーが設定されます。",
      "secondCode": "このコードの直後に、別のコード({{code}})が届きました。開と閉で別々のコードを持つドアセンサーの場合は、閉のコードとして使用してください。",
      "readiness": {
        "blocked": {
          "input": "MQTT センサーの入力がオフのため、MQTT センサーはまだアラームに届きません。",
          "broker": "Home Assistant が、現在 MQTT ブローカーに接続できません。",
          "haMqtt": "Home Assistant の MQTT インテグレーションがまだセットアップされていないため、RUBISE は MQTT デバイスを受信できません。"
        },
        "haMqtt": {
          "fix": "MQTT をセットアップ",
          "label": "Home Assistant の MQTT インテグレーション",
          "help": "設定 → デバイスとサービスで、MQTT インテグレーションを追加します(例えば、Mosquitto ブローカーのアドオンを使用)。"
        },
        "title": "開始する前に",
        "broker": {
          "fix": "MQTT の設定を開く",
          "label": "MQTT ブローカーに接続済み",
          "help": "ブローカーが実行されていること、MQTT インテグレーションのアドレス、ユーザー名、パスワードが正しいことを確認してください。"
        },
        "input": {
          "label": "RUBISE の MQTT センサー入力",
          "help": "MQTT ブリッジと、センサーごとのバインドをオンにします。"
        },
        "allReady": "MQTT は接続されており、センサーの入力はオンです。"
      },
      "test": {
        "waiting": "センサーを待っています…",
        "message": "メッセージ",
        "received": "受信: {{state}}",
        "policyOff": "警戒中は無視: {{modes}}。",
        "policyInstant": "{{mode}}: アラームがすぐに鳴ります。",
        "trigger": {
          "moment": "一度作動させてください。RUBISE が検知すると、ここに表示されます。",
          "stateful": "一度、開けて閉めてください。RUBISE が検知すると、ここに表示されます。"
        },
        "policyNotify": "いつでも {{group}} に通知し、アラームは鳴りません。",
        "policyDelay": "{{mode}}: アラームが鳴る前に、解除する時間が {{seconds}} 秒あります。",
        "triggerMany": "各センサーを一度ずつ作動させてください。RUBISE が検知すると、それぞれにチェックが付きます。",
        "sensorAlertsOn": "センサーアラートがオフだったため、オンにしました。これで、危険に関する通知を送信できます。"
      },
      "protect": {
        "none": "ゾーンなし",
        "suggested": "おすすめ",
        "notify": "いつでも通知",
        "noAlarmType": "ボタンとリモコンは、アラームを鳴らしません。レシピで使用してください。",
        "noneHelp": "非推奨: このセンサーは、すべての警戒モードで、各モードの入場遅延に従って有効になります。",
        "noneWarning": "ゾーンがないと、このセンサーはすべての警戒モードで有効になります: {{summary}}。",
        "noTargets": "{{group}} にはまだ誰もいないため、通知はどこにも届きません。通知で、スマートフォンを追加してください。",
        "notifyHelp": "アラームは鳴りません。警戒中かどうかに関係なく、作動するたびに、{{group}} に通知を送信します。",
        "introHazard": "煙、水漏れ、一酸化炭素のセンサーは、通常、防犯アラームを鳴らさずに、いつでも通知します。",
        "intro": "このセンサーで、家をどのように守りますか?各選択肢の下の行に、各警戒モードでの動作が表示されます。"
      }
    },
    "zonePolicy": {
      "off": "オフ",
      "instant": "即時",
      "delay": "解除まで {{seconds}} 秒",
      "unassignedWarning": "ゾーンなし: すべての警戒モードで、各モードの遅延時間に従って有効になります。ゾーンで、ゾーンを選択してください。",
      "autoZone": "{{sensor}}が最初に反応したとき、RUBISEが「{{zone}}」ゾーンに追加しました。",
      "changeZone": "ゾーンを変更"
    }
  },
  "history": {
    "title": "アラーム履歴",
    "subtitle": "イベントログ · センサーのアクティビティ · リプレイ",
    "panelFailed": "アラーム履歴パネルを読み込めませんでした",
    "loading": "読み込み中…",
    "failedToLoad": "読み込みに失敗しました",
    "failedToLoadData": "データを読み込めませんでした",
    "retry": "再試行",
    "refresh": "更新",
    "csvLabel": "CSV",
    "exportCsv": "CSV をエクスポート",
    "print": "印刷",
    "choosePrint": "印刷する内容を選択",
    "theme": "テーマ",
    "noDataTitle": "データはまだありません",
    "noDataDetail": "アラームシステムを使用すると、ここにイベントが表示されます。",
    "newActivity": "新しいアラームのアクティビティを検出しました",
    "dismiss": "閉じる",
    "tabs": {
      "timeline": "タイムライン",
      "timelineShort": "時間",
      "alarms": "アラーム",
      "alarmsShort": "警報",
      "sensors": "センサー",
      "sensorsShort": "センサー",
      "users": "ユーザー",
      "usersShort": "ユーザー",
      "heatmap": "ヒートマップ",
      "heatmapShort": "ヒート",
      "maintenance": "メンテナンス",
      "maintenanceShort": "保守"
    },
    "date": {
      "today": "今日"
    },
    "common": {
      "unknown": "不明",
      "unknownMode": "不明なモード",
      "unknownSensor": "不明なセンサー",
      "unknownAction": "不明なアクション",
      "eventSingular": "イベント {{count}} 件",
      "eventPlural": "イベント {{count}} 件",
      "triggerSingular": "作動 {{count}} 件",
      "triggerPlural": "作動 {{count}} 件",
      "itemSingular": "一致する項目 {{count}} 件",
      "itemPlural": "一致する項目 {{count}} 件",
      "itemForDaySingular": "この日に一致する項目 {{count}} 件",
      "itemForDayPlural": "この日に一致する項目 {{count}} 件",
      "noEvents": "イベントなし"
    },
    "themes": {
      "light": "ライト",
      "dark": "ダーク",
      "system": "システム"
    },
    "themeFamilies": {
      "current": "現在のテーマ",
      "blue": "ブルー / 既定",
      "noir": "ノワール",
      "red": "レッド",
      "gold": "ゴールド",
      "green": "グリーン",
      "pink": "ピンク",
      "barebones": "ベアボーン"
    },
    "modes": {
      "disarmed": "解除",
      "armed_home": "在宅",
      "armed_away": "外出",
      "armed_night": "夜間",
      "armed_vacation": "休暇",
      "armed_custom_bypass": "カスタムバイパス",
      "triggered": "作動",
      "pending": "保留中",
      "arming": "警戒開始中"
    },
    "contexts": {
      "instant": "即時",
      "triggered": "作動"
    },
    "results": {
      "success": "成功",
      "failure": "失敗",
      "blocked": "ブロック",
      "warn": "警告",
      "cancelled": "キャンセル"
    },
    "actions": {
      "arm_home": "在宅警戒",
      "arm_away": "外出警戒",
      "arm_night": "夜間警戒",
      "arm_vacation": "休暇警戒",
      "arm_custom_bypass": "カスタムバイパス警戒",
      "disarm": "解除",
      "set_pin": "PINコードを設定",
      "set_delays": "遅延を設定",
      "failed_pin": "PINコードの入力失敗",
      "locked_out": "システムのロックアウト",
      "locked": "拒否(システムがロック中)",
      "command_pin_cancelled": "PINコードの入力をキャンセル",
      "history_purge_recoverable": "履歴を削除",
      "history_cleanup": "履歴の整理",
      "history_restore": "履歴を復元",
      "history_recovery_deleted": "復旧スナップショットを削除",
      "history_settings_update": "履歴の設定を更新",
      "armed_with_open_sensors": "開いているセンサーがある状態で警戒",
      "entry_delay_started": "入場遅延が開始",
      "configuration_updated": "設定を更新",
      "configuration_auto_configured": "センサーを自動でセットアップ",
      "configuration_created": "設定項目を作成",
      "configuration_deleted": "設定項目を削除",
      "tag_run": "タグを使用"
    },
    "timeline": {
      "filters": {
        "trigger": "アラーム作動",
        "trigger_event": "作動したセンサー",
        "sensor": "センサーイベント",
        "user": "警戒 / 解除",
        "system": "システム"
      },
      "types": {
        "trigger": "アラーム作動",
        "trigger_event": "作動したセンサー",
        "sensor": "センサーイベント",
        "user": "ユーザーの操作",
        "system": "システムイベント"
      },
      "openCalendar": "カレンダーを開く",
      "calendar": "カレンダー",
      "noMatchingEvents": "現在のフィルターに一致するイベントはありません。",
      "replay": "リプレイ",
      "session": "セッション",
      "details": {
        "mode": "モード",
        "sensor": "センサー",
        "events": "イベント",
        "closed": "終了",
        "zone": "ゾーン",
        "context": "コンテキスト",
        "id": "ID",
        "type": "種類",
        "event": "イベント",
        "state": "状態",
        "time": "時刻",
        "user": "ユーザー",
        "action": "アクション",
        "result": "結果",
        "details": "詳細"
      }
    },
    "alarms": {
      "noTriggers": "記録されたアラームの作動はまだありません。",
      "noSubEvents": "記録されたサブイベントはありません。"
    },
    "sensors": {
      "noActivity": "記録されたセンサーのアクティビティはまだありません。"
    },
    "users": {
      "noActivity": "記録されたユーザーのアクティビティはまだありません。",
      "correctPinLockout": "正しい PINコード - ロックアウトが適用されました",
      "failedAttemptBefore": "正しいコードの前に、失敗が {{count}} 回",
      "failedAttemptsBefore": "正しいコードの前に、失敗が {{count}} 回",
      "timestamp": "タイムスタンプ",
      "userId": "ユーザーID",
      "details": "詳細",
      "pinEntered": "入力された PINコード",
      "digits": "{{count}} 桁",
      "note": "メモ",
      "validPinRejected": "有効な PINコードが拒否されました - システムのロックアウトが有効です",
      "unknown": "不明",
      "pinFailures": "PINコードの失敗",
      "episode": "エピソード {{number}}",
      "attemptSingular": "{{count}} 回の試行",
      "attemptPlural": "{{count}} 回の試行",
      "lockedDuration": "ロック時間 {{duration}}",
      "noLockout": "ロックアウトなし",
      "failedAttempts": "入力失敗",
      "systemLocked": "システムがロック中",
      "duringLockout": "ロックアウト中",
      "correctPin": "正しい PINコード",
      "accessRejected": "アクセスを拒否",
      "correctPinBadge": "正しい PINコード"
    },
    "heatmap": {
      "noData": "ヒートマップに表示できるセンサーデータはありません。",
      "activeSensors": "アクティブなセンサー",
      "events": "イベント",
      "anomalies": "異常",
      "days": "{{count}} 日",
      "sensor": "センサー",
      "eventSingular": "イベント {{count}} 件",
      "eventPlural": "イベント {{count}} 件",
      "noEvents": "イベントなし",
      "anomaly": "異常",
      "lastSeen": "最終確認",
      "avgInterval": "平均間隔",
      "samples": "サンプル数",
      "pattern": "パターン",
      "activeDays": "アクティブな日数",
      "totalEvents": "イベントの合計",
      "stateBreakdown": "状態の内訳",
      "lessThanOneDay": "1 日未満",
      "avgDays": "{{count}} 日",
      "inRange": "期間内 {{count}} 件",
      "activeInRange": "期間内にアクティブ",
      "trackedAnalytics": "追跡中の分析",
      "hiddenRows": "非表示の行",
      "showAllAnalytics": "すべての分析の行を表示",
      "showAllAnalyticsHelp": "選択した期間にセンサーのアクティビティがなくても、追跡中の分析の行を含めます。",
      "hide": "非表示",
      "hideFromHeatmap": "ヒートマップから非表示",
      "noActivityInRange": "選択した {{days}} 日間の期間に、アクティビティのあったセンサーはありません。古い追跡中のセンサーを確認するには、「すべての分析の行を表示」を使用してください。",
      "status": {
        "current": "現在",
        "inactive": "非アクティブ",
        "removed": "削除済み",
        "history_only": "履歴のみ",
        "analytics_only": "分析のみ",
        "hidden": "非表示"
      }
    },
    "calendar": {
      "previousMonth": "前の月",
      "nextMonth": "次の月",
      "close": "閉じる",
      "latest": "最新",
      "activeDaySingular": "今月のアクティブな日 {{count}} 日",
      "activeDayPlural": "今月のアクティブな日 {{count}} 日",
      "noActivityThisMonth": "今月のアクティビティなし",
      "jumpHere": "{{date}} - ここへ移動",
      "weekdays": {
        "su": "日",
        "mo": "月",
        "tu": "火",
        "we": "水",
        "th": "木",
        "fr": "金",
        "sa": "土",
        "mon": "月",
        "tue": "火",
        "wed": "水",
        "thu": "木",
        "fri": "金",
        "sat": "土",
        "sun": "日"
      }
    },
    "replay": {
      "title": "リプレイモード",
      "stop": "停止",
      "noEvents": "リプレイするイベントはありません。"
    },
    "printDialog": {
      "title": "{{title}} を印刷",
      "description": "印刷プレビューを生成する前に、含める日と項目の種類を選択します。",
      "allDays": "すべての日",
      "latest7": "直近 7 日",
      "latest30": "直近 30 日",
      "clearDays": "日を解除",
      "allTypes": "すべての{{type}}",
      "clearTypes": "{{type}}を解除",
      "daysHelp": "アーカイブを、実際に紙に印刷したい日付だけに絞り込みます。",
      "typesHelp": "このレポートに必要な行のカテゴリだけを残します。",
      "noFilters": "このタブには、追加の印刷フィルターがないため、表示全体が印刷されます。",
      "cancel": "キャンセル",
      "print": "印刷",
      "defaultRecentNote": "印刷プレビューを軽く保つため、既定では直近 7 日になっています。アーカイブ全体が必要な場合は、すべての日に切り替えてください。",
      "allRowsSummary": "現在のタブのすべての行",
      "allDaysSummary": "すべての日",
      "allTypesSummary": "すべての項目の種類",
      "unableToPrepare": "印刷フィルターを準備できません",
      "printFailed": "印刷に失敗しました",
      "noDataForView": "この表示に対するデータはありません。",
      "documentTitle": "アラーム履歴 - {{title}}",
      "eventLog": "RUBISE Home Alarm のイベントログ",
      "printed": "印刷日時: {{time}}",
      "rows": "行数: {{count}}",
      "footer": "RUBISE Home Alarm の履歴パネルで生成されました。"
    },
    "printDatasets": {
      "timeline": "タイムライン",
      "alarms": "アラーム",
      "sensors": "センサー",
      "users": "ユーザー",
      "heatmap": "ヒートマップ({{days}} 日間)",
      "days": "日",
      "itemTypes": "項目の種類",
      "timelineItemTypes": "タイムラインの項目の種類",
      "alarmItemTypes": "アラームの項目の種類",
      "sensorEventTypes": "センサーイベントの種類",
      "userActionTypes": "ユーザー操作の種類",
      "daysColumns": "日 / 列",
      "sensorStatus": "センサーの状態",
      "triggerSummary": "作動の要約",
      "anomalySensors": "異常のあるセンサー",
      "activeSensors": "アクティブなセンサー",
      "idleSensors": "待機中のセンサー",
      "statusAnomaly": "異常",
      "statusActive": "アクティブ",
      "statusIdle": "待機中"
    },
    "csv": {
      "ts": "タイムスタンプ",
      "type": "種類",
      "title": "タイトル",
      "start": "開始",
      "mode": "モード",
      "initialSensor": "最初のセンサー",
      "eventTs": "イベントのタイムスタンプ",
      "eventSensor": "イベントのセンサー",
      "zone": "ゾーン",
      "context": "コンテキスト",
      "day": "日",
      "sensorId": "センサーID",
      "sensorName": "センサー名",
      "sensorType": "センサーの種類",
      "event": "イベント",
      "state": "状態",
      "userId": "ユーザーID",
      "userName": "ユーザー名",
      "action": "アクション",
      "result": "結果",
      "details": "詳細",
      "time": "時刻",
      "sensor": "センサー",
      "id": "ID",
      "total": "合計",
      "lastSeen": "最終確認",
      "status": "ステータス"
    },
    "maintenance": {
      "title": "履歴のメンテナンス",
      "description": "古いアクティビティを整理し、保持を管理し、最近のメンテナンスによる変更を復旧します。タイムラインは、引き続きメインの履歴表示です。",
      "adminPin": "管理者のPINコード",
      "retention": {
        "title": "保持ポリシー",
        "description": "RUBISE が、表示される履歴と復旧スナップショットを保持する期間を選択します。保持期間は 30 日以上に固定されます。ただし、セキュリティイベントは -1 で無期限に保持できます。",
        "security": "セキュリティイベントの保持日数",
        "foreverHint": "セキュリティイベントを無期限に保持するには、-1 を使用します。それ以外の値は、30 日以上で保持されます。",
        "sensorActivity": "センサーのアクティビティの保持日数",
        "heatmap": "ヒートマップ分析の保持日数",
        "recovery": "復旧できる削除の保持日数",
        "minimumHelp": "最小 30 日。",
        "recoveryHelp": "最小 30 日。復旧スナップショットは、この保持ポリシーに従って期限切れになり、ここで手動では削除されません。",
        "flushInterval": "履歴を保存する間隔(秒)",
        "flushIntervalHelp": "2〜60 秒。既定は 10 です。停電すると、保存されていない参考用の履歴が失われる場合があります。セキュリティのカウンターと受信確認は、直ちに保存されます。",
        "mergeInterval": "履歴をマージする間隔(分)",
        "mergeIntervalHelp": "1〜1440 分。既定は 15 です。マージ中も、ジャーナルの保存は続行されます。",
        "rfLearningHelp": "これらの間隔は、RF の学習にも適用されます。履歴の保持によって、RF の学習データが削除されることはありません。"
      },
      "counts": {
        "visibleEvents": "表示されるイベント",
        "alarmTriggers": "アラームの作動",
        "sensorActivity": "センサーのアクティビティ",
        "sensorProfiles": "センサープロファイル",
        "visible_events": "表示されるイベント",
        "activity_days": "アクティビティの日数",
        "activity_events": "アクティビティのイベント",
        "user_activity_days": "ユーザーのアクティビティの日数",
        "user_events": "ユーザーのイベント",
        "alarm_triggers": "アラームの作動",
        "alarm_trigger_events": "作動イベント",
        "sensor_stats": "センサープロファイル",
        "activity_sessions": "アクティビティのセッション",
        "heatmap_analytics": "ヒートマップ分析",
        "security_events": "セキュリティイベント",
        "internalDiagnostics": "内部診断"
      },
      "scopes": {
        "sensorActivity": "センサーのアクティビティ",
        "sensorActivityHelp": "タイムラインとセンサーから、古いセンサーのアクティビティの行を削除します。",
        "heatmapAnalytics": "ヒートマップ分析",
        "heatmapAnalyticsHelp": "ヒートマップから、古いセンサープロファイルの分析を削除します。",
        "securityEvents": "セキュリティイベント",
        "securityEventsHelp": "アラームの作動と、ユーザー/管理者の監査の行を含みます。意図的なメンテナンスの場合にのみ使用してください。"
      },
      "cleanup": {
        "title": "整理アシスタント",
        "description": "整理の前に、古い記録をプレビューします。何かを削除する前に、復旧スナップショットが作成されます。",
        "olderThan": "次の日数より古い記録を削除",
        "securityWarning": "セキュリティの履歴は、監査上重要です。古いアラームやユーザーの記録を意図的に整理したい場合にのみ、含めてください。",
        "confirmSecurity": "この整理にセキュリティイベントが含まれることを理解しました。",
        "olderThanHelp": "最小 14 日。まずプレビューして、削除される内容を正確に確認してください。",
        "fullWarning": "この整理では、現在表示されているすべての履歴が削除されます。削除に近い整理を意図的に行いたい場合にのみ使用してください。",
        "confirmFull": "この整理で、現在表示されているすべての履歴が削除されることを理解しました。"
      },
      "purge": {
        "title": "復旧できる削除",
        "description": "表示されている履歴をすぐに消去しつつ、設定された復旧期間の間、復旧スナップショットを保持します。",
        "warning": "これにより、履歴パネルの現在のデータがすぐに非表示になります。復旧スナップショットが一時的に保持され、このタブから復元できます。",
        "confirm": "これで、表示されている履歴がすぐに消去されることを理解しました。",
        "confirmHelp": "復旧スナップショットは、保持ポリシーで期限切れになるまで利用できます。",
        "quotaTitle": "月ごとの削除の上限",
        "quotaHelp": "{{month}} に復旧できる削除は、あと {{remaining}} 回(上限 {{limit}} 回)です。",
        "quotaBlocked": "月ごとの復旧できる削除の上限に達しました。来月まで、新しい削除のスナップショットはブロックされます。"
      },
      "preview": {
        "title": "プレビュー",
        "cutoff": "{{days}} 日より古い記録のうち、{{total}} 件が対象になります。",
        "total": "{{total}} 件が対象になります。"
      },
      "recovery": {
        "title": "復旧スナップショット",
        "description": "スナップショットは、復旧できる削除または整理の前に作成され、自動的に期限切れになります。",
        "snapshotTitle": "スナップショット {{id}}",
        "created": "作成: {{time}}",
        "expires": "期限: {{time}}",
        "empty": "利用できる復旧スナップショットはありません。",
        "additiveHelp": "復元は追加式です。新しいエントリーを置き換えずに、復旧した行を現在の履歴にマージします。",
        "retentionManagedHelp": "スナップショットは、保持ポリシーでのみ削除され、このメンテナンスの画面からは削除されません。"
      },
      "actions": {
        "saveSettings": "保持設定を保存",
        "previewCleanup": "整理をプレビュー",
        "runCleanup": "整理を実行",
        "previewPurge": "削除をプレビュー",
        "purgeVisible": "表示中の履歴を削除",
        "restoreMerge": "マージして復元",
        "restoreReplace": "置き換えて復元",
        "deleteSnapshot": "スナップショットを削除",
        "restoreSnapshot": "スナップショットを復元"
      },
      "messages": {
        "settingsSaved": "履歴の設定を保存しました。",
        "purgeComplete": "表示中の履歴を削除しました。復旧できます。",
        "cleanupComplete": "履歴の整理が完了しました。",
        "restoreComplete": "復旧スナップショットを復元しました。",
        "snapshotDeleted": "復旧スナップショットを削除しました。",
        "heatmapSensorUnhidden": "ヒートマップの行を復元しました。"
      },
      "errors": {
        "noHass": "Home Assistant の API の準備ができていません。",
        "loadFailed": "履歴のメンテナンスのデータを読み込めませんでした。",
        "saveFailed": "履歴の設定を保存できませんでした。",
        "previewFailed": "メンテナンスの操作をプレビューできませんでした。",
        "purgeFailed": "表示中の履歴を削除できませんでした。",
        "cleanupFailed": "整理を実行できませんでした。",
        "restoreFailed": "復旧スナップショットを復元できませんでした。",
        "deleteFailed": "復旧スナップショットを削除できませんでした。",
        "heatmapDisplayFailed": "ヒートマップの表示設定を更新できませんでした。"
      },
      "adminPinAction": "保護されたアクション用の管理者のPINコード",
      "adminPinActionHelp": "設定の保存、整理の実行、表示中の履歴の削除、スナップショットの復元に必要です。プレビューの操作には PINコードは不要です。",
      "pinRequired": "この保護されたアクションを実行するには、管理者のPINコードを入力してください。",
      "heatmapDisplay": {
        "title": "ヒートマップの表示",
        "description": "履歴やセンサーの分析を削除せずに、ヒートマップに表示する分析の行を管理します。",
        "explanation": "ヒートマップには、既定で、選択した期間にアクティビティのあるセンサーが表示されます。非表示の行は、表示から隠されるだけで、アラーム履歴とヒートマップの分析は、保持の整理で削除されるまで利用できます。",
        "analyticsRetentionHelp": "ヒートマップ分析の保持は、上の保持ポリシーで制御され、7/14/30 日のヒートマップの表示期間とは独立しています。",
        "hiddenTitle": "非表示のヒートマップの行",
        "hiddenEmpty": "非表示のヒートマップの行はありません。",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "再表示"
      }
    },
    "appearancePreview": {
      "alarm": "アラーム作動",
      "sensor": "センサーのアクティビティ",
      "user": "ユーザーの操作",
      "title": "外観のプレビュー"
    },
    "eventColorModes": {
      "themed": "選択したテーマに合わせる",
      "semantic": "カテゴリの色を維持"
    },
    "appearance": "外観",
    "themeFamily": "カラーテーマ",
    "navigation": "履歴の表示",
    "eventColors": "イベントの色",
    "search": "履歴を検索",
    "colorMode": "ライトモードとダークモード",
    "appearanceDescriptions": {
      "semantic": "アラーム、センサー、ユーザーの色を区別して維持し、イベントのカテゴリがすぐに見分けられるようにします。",
      "themed": "ラベル、アイコン、アクセシブルなテキストは維持したまま、イベントのアクセントに、選択したカラーテーマを使用します。",
      "family": "イベントの意味を変えずに、パネルの面、枠線、アクセント、グラフ、選択した操作の色を変更します。"
    },
    "searchPlaceholder": "名前、アクション、センサー、モード、結果を検索"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 アラームが作動",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 アラームを警戒",
      "message": "モード: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 アラームを警戒",
      "message": "{{user_name}} がアラームを警戒しました · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 アラームを解除",
      "message": "システムを解除しました"
    },
    "alarm_disarmed_by": {
      "title": "🔓 アラームを解除",
      "message": "{{user_name}} がアラームを解除しました"
    },
    "failed_pin": {
      "title": "⚠️ PINコードの入力に失敗",
      "message": "不正なアクセスの可能性があります"
    },
    "locked_out": {
      "title": "🔒 システムがロック中",
      "message": "試行回数が多すぎます。{{lockout_text}}ロックされます"
    },
    "sos_triggered": {
      "title": "SOS / 強迫のアラート",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ センサーが無通信",
      "message": "{{sensor}} が {{days}} 日間、非アクティブです"
    },
    "sensor_alert": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor}} がアクティビティを検知しました"
    },
    "sensor_alert_open": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor_name}} が開きました"
    },
    "sensor_alert_motion": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor_name}} がモーションを検知しました"
    },
    "sensor_alert_water": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor_name}} が水を検知しました"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor_name}} が煙を検知しました"
    },
    "sensor_alert_gas": {
      "title": "⚠️ センサーアラート",
      "message": "{{sensor_name}} がガスを検知しました"
    },
    "sensor_alert_test": {
      "title": "🧪 テストアラート",
      "message": "{{rule_name}} のテストです。アラームは作動していません。"
    },
    "alarm_still_active": {
      "title": "🚨 アラームが作動中",
      "message": "アラームが {{duration_text}}間、作動しています。"
    },
    "alarm_escalation": {
      "title": "アラームのエスカレーション",
      "message": "{{duration_text}}経っても、アラームは作動したままです。"
    },
    "sos_escalation": {
      "title": "SOS のエスカレーション",
      "message": "{{duration_text}}経っても、SOS / 強迫のインシデントは継続しています。"
    },
    "duress_escalation": {
      "title": "SOS のエスカレーション",
      "message": "{{duration_text}}経っても、SOS / 強迫のインシデントは継続しています。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 アラームが作動",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS の緊急事態が発生中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS の緊急事態が発生中",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "解除を受理しました",
      "message": "通知のアクションから、アラームを解除しました。"
    },
    "alarm_action_disarm_rejected": {
      "title": "解除を拒否しました",
      "message": "通知のアクションから、アラームを解除できませんでした。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS を解決しました",
      "message": "SOS インシデントを解決しました。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS の解決を拒否しました",
      "message": "SOS インシデントを解決できませんでした。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS を確認しました",
      "message": "SOS インシデントを確認しました。緊急事態が解消されたら、解決してください。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS の確認を拒否しました",
      "message": "SOS インシデントを確認できませんでした。"
    },
    "notification_action_expired": {
      "title": "アクションの期限切れ",
      "message": "この PINコードなしの通知アクションは、期限が切れました。現在の状態は RUBISE Home Alarm で確認してください。"
    },
    "notification_action_no_longer_applies": {
      "title": "アクションは適用されなくなりました",
      "message": "この通知アクションは、現在のアラームまたはインシデントの状態と一致しなくなりました。"
    },
    "alarm_still_triggered_reminder": {
      "title": "アラームが作動したまま",
      "message": "アラームが {{duration_text}}間、作動しています。最新のセンサー: {{sensor}}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "アラームが作動したまま",
      "message": "アラームが {{duration_text}}間、作動しています。最新のセンサー: {{sensor}}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {{incident_id}} は、{{duration_text}}間、継続しています。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {{incident_id}} は、{{duration_text}}間、継続しています。"
    },
    "duress_still_active_reminder": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {{incident_id}} は、{{duration_text}}間、継続しています。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {{incident_id}} は、{{duration_text}}間、継続しています。"
    },
    "entry_delay_started": {
      "title": "入場遅延が開始",
      "message": "{{alarm_state_label}}の間に {{sensor_name}} が開きました。アラームを防ぐには、{{remaining_text}}以内に解除してください。"
    },
    "entry_delay_started_actionable": {
      "title": "入場遅延が開始",
      "message": "{{alarm_state_label}}の間に {{sensor_name}} が開きました。アラームを防ぐには、{{remaining_text}}以内に解除してください。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "入場遅延中に解除しました",
      "message": "入場遅延の警告を解除しました。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "入場遅延中の解除を拒否しました",
      "message": "通知のアクションから、入場遅延の警告を解除できませんでした。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "クイック警戒が利用できます",
      "message": "{{departure_entity_name}} が自宅を離れました。タップすると、{{mode_label}}でアラームを警戒します。"
    },
    "smart_arm_confirmation": {
      "title": "アラームを警戒しますか?",
      "message": "{{rule_name}}が、{{mode_label}}でのアラームの警戒を求めています。"
    },
    "phone_departure_arm_success": {
      "title": "アラームを警戒しました({{mode_label}})",
      "message": "{{departure_subjects}} の外出後、{{time}} にスマートフォンの外出検知でアラームを警戒しました。"
    },
    "phone_departure_arm_blocked": {
      "title": "警戒要求は適用されませんでした",
      "message": "アラームはすでに {{current_mode}} で警戒されています。モードを変更するには、解除してから警戒し直してください。"
    },
    "phone_departure_arm_failed": {
      "title": "外出による警戒に失敗しました",
      "message": "外出後に {{mode_label}} を要求できませんでした。理由: {{reason_label}}。"
    },
    "phone_departure_arm_skipped": {
      "title": "外出による警戒をスキップしました",
      "message": "{{profile_name}} は警戒を要求しませんでした。理由: {{reason_label}}。"
    },
    "arm_request_already_armed": {
      "title": "警戒要求は適用されませんでした",
      "message": "アラームはすでに {{current_mode}} で警戒されています。モードを変更するには、解除してから警戒し直してください。"
    },
    "sensor_battery_low": {
      "title": "🪫 バッテリー残量低下",
      "message": "{{sensor}} のバッテリー残量が低下しています"
    },
    "sensor_offline": {
      "title": "📴 センサーがオフライン",
      "message": "{{sensor}} が報告を停止しました"
    },
    "sensor_tamper": {
      "title": "⚠️ センサーの改ざん",
      "message": "{{sensor}} が改ざんを報告しました"
    },
    "alarm_action_silence_accepted": {
      "title": "サイレンを停止しました",
      "message": "サイレンを停止しました。アラームは作動したままです。"
    },
    "alarm_action_silence_rejected": {
      "title": "サイレンを停止できませんでした",
      "message": "通知のアクションから、サイレンを停止できませんでした。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ センサーが開いたまま警戒",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "カードのサイズ",
        "description": "ダッシュボード、タブレット、壁掛けパネル向けに、概要のアラームカードの大きさを調整します。",
        "custom": "カスタムサイズ",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / 強迫の表示",
        "description": "スマートアラームカードでの、進行中の緊急インシデントの表示方法を設定します。サイレント強迫は、明示的に有効にしない限り表示されません。",
        "showSosIncidents": {
          "label": "SOSインシデントを表示",
          "description": "目に見えるSOSや大音量のパニックインシデントをカードに表示します。"
        },
        "showDuressIncidents": {
          "label": "強迫インシデントを表示",
          "description": "サイレント強迫のインシデントをこのカードに表示します。共有または公開のダッシュボードではオフのままにしてください。"
        },
        "showButton": {
          "label": "SOSボタンを表示",
          "description": "長押しで確定するSOSボタンを追加します。誤ってパニック操作をしないよう、既定では無効です。"
        },
        "holdSeconds": {
          "label": "SOSボタンの長押し時間",
          "description": "確認が表示されるまでに、SOSボタンを長押しする必要がある時間です。"
        },
        "showAcknowledge": {
          "label": "確認操作を表示",
          "description": "バックエンドのポリシーで許可されている場合、カードから進行中のインシデントを確認できるようにします。"
        },
        "showClear": {
          "label": "解決操作を表示",
          "description": "バックエンドのポリシーで許可されている場合、カードから進行中のインシデントを解決できるようにします。"
        }
      }
    },
    "editor": {
      "size": "カードのサイズ",
      "custom": "カスタム",
      "customSize": "カスタムサイズ",
      "theme": "テーマ",
      "matchThemeElements": "操作部をテーマに合わせる",
      "themeGlow": "テーマの発光",
      "everyday": "よく使う設定",
      "appearance": "外観",
      "changed": "変更あり",
      "showHeaderIcon": "ヘッダーアイコンを表示",
      "pinTakeoverEnabled": "PINコード確認画面",
      "pinTakeoverTimeout": "PINコード確認のタイムアウト",
      "keypadButtonSize": "キーパッドのボタンサイズ",
      "keypadDensity": "キーパッドの間隔",
      "advancedKeypad": "キーパッドのオプション",
      "keypadMode": "キーパッドの動作",
      "activeSensorLimit": "表示するアクティブセンサー数",
      "recentActivityLimit": "表示する最近のアクティビティ数",
      "general": "全般",
      "entity": "エンティティ",
      "name": "名前",
      "content": "コンテンツ",
      "keypadPin": "キーパッドとPINコード",
      "feedback": "フィードバック"
    },
    "keypad": {
      "size": {
        "auto": "自動",
        "small": "小",
        "medium": "中",
        "large": "大",
        "xl": "特大",
        "custom": "カスタム"
      },
      "density": {
        "compact": "コンパクト",
        "balanced": "標準",
        "comfortable": "ゆったり"
      }
    },
    "takeover": {
      "title": "コマンドの確認",
      "prompt": "{{action}}を確認するには、有効なPINコードを入力してください。",
      "cancel": "キャンセル",
      "ok": "OK",
      "timeout": "{{seconds}}秒後にキャンセル",
      "accepted": "コマンドを受け付けました",
      "cancelled": "PINコードの入力をキャンセルしました",
      "expired": "PINコードの入力がタイムアウトしました",
      "invalidPin": "PINコードが正しくありません",
      "lockedOut": "ロックアウト中",
      "commandRejected": "コマンドが拒否されました"
    },
    "layouts": {
      "monitorLabel": "センサーモニター",
      "recentCount": "最近 {{count}}件"
    },
    "sos": {
      "title": "SOSインシデント発生中",
      "duressTitle": "緊急インシデント発生中",
      "active": "アクティブ",
      "acknowledged": "確認済み",
      "activeFor": "{{time}}継続中",
      "source": "発生源: {{source}}",
      "acknowledge": "確認",
      "acknowledgeWithPin": "PINコードで確認",
      "clear": "解決",
      "clearWithPin": "PINコードで解決",
      "acknowledgeCommand": "SOSインシデントを確認",
      "clearCommand": "SOSインシデントを解決",
      "noActiveIncident": "アクティブなSOSインシデントはありません",
      "button": "SOS",
      "buttonAria": "長押しでSOS緊急通報を開始",
      "buttonHold": "{{seconds}}秒長押し",
      "behaviors": {
        "silent_duress": "サイレント強迫",
        "silent_disarm": "サイレント強迫",
        "loud_panic": "大音量パニック",
        "incident_only": "インシデントのみ",
        "trigger_alarm": "アラームを作動",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "最後の動作:",
      "lastActivityShortLabel": "最終:"
    },
    "more": {
      "showAll": "すべて表示",
      "back": "戻る",
      "close": "閉じる",
      "recentActivityTitle": "最近のアクティビティ",
      "activeSensorsTitle": "アクティブなセンサー",
      "count": "{{count}}件"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "アクティビティの時刻",
        "elapsed": "経過時間",
        "clock": "時刻",
        "both": "両方"
      },
      "moreViewMode": {
        "label": "詳細の表示方法",
        "takeover": "カード画面",
        "dialog": "ポップアップ"
      },
      "iconUrl": {
        "label": "カスタムアイコンのURL",
        "description": "任意の画像URLです。利用できない場合は RUBISE のエンブレムが使われます。"
      },
      "hiddenAction": {
        "title": "非表示アクション",
        "enabled": "非表示アクションを有効にする",
        "description": "SOS ボタンを表示せずに緊急/SOS操作を行うための、任意の非表示ジェスチャーです。",
        "gesture": "ジェスチャー",
        "gestures": {
          "disabled": "無効",
          "cornerTopLeft": "左上隅を長押し",
          "cornerTopRight": "右上隅を長押し",
          "cornerBottomLeft": "左下隅を長押し",
          "cornerBottomRight": "右下隅を長押し",
          "holdDisarm": "「解除」を長押し",
          "holdPinButton": "キーパッドのボタンを長押し"
        },
        "holdSeconds": "長押しの時間",
        "pinButton": "キーパッドのボタン",
        "confirm": "確認を必須にする",
        "disarmWarning": "「解除」でPINコードの確認が開く場合は、バックアップとしてキーパッドボタンのジェスチャーを設定してください。"
      }
    },
    "hiddenAction": {
      "ready": "アクション準備完了",
      "confirm": "確認",
      "cancel": "キャンセル",
      "sent": "アクションを送信しました",
      "failed": "アクションに失敗しました",
      "prompt": "このアクションを確認するか、キャンセルしてください。"
    },
    "credentialAuth": {
      "ready": "{{user}}を認証しました",
      "nextAction": "次に許可される警戒または解除の操作で、この認証情報が使われます。"
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "スマート RUBISE Home Alarm カード",
      "description": "RUBISE のカスタムカードのリソースを登録し、ダッシュボードにカードを追加する前に Home Assistant を再起動または再読み込みしてください。",
      "resource": {
        "title": "カードのリソース",
        "register": "スマートカードのリソースを登録",
        "check": "リソースを確認",
        "installed": "インストール済み",
        "missing": "未登録",
        "reloadRequired": "登録済み",
        "manualRequired": "手動設定が必要",
        "unknown": "不明",
        "registered": "登録済み",
        "refreshNotice": "リソースを登録しました。ダッシュボードエディターに RUBISE カードを追加する前に、Home Assistant を再起動または再読み込みしてください。",
        "reloadNotice": "ダッシュボードエディターに RUBISE カードを追加する前に、Home Assistant を再起動または再読み込みしてください。",
        "refreshHelp": "カード選択にカードが表示されない場合は、Home Assistant を再起動または再読み込みしてから、ダッシュボードエディターを開き直してください。",
        "refreshButton": "Home Assistant を再読み込み",
        "refreshConfirm": "今すぐ Home Assistant を再読み込みしますか?保存していないダッシュボードの編集内容は失われる場合があります。"
      },
      "suggestions": {
        "title": "セットアップの提案",
        "expert": {
          "title": "上級者向け",
          "description": "カードのリソースを登録し、任意のダッシュボードにカードを手動で追加します。"
        },
        "recommended": {
          "title": "おすすめ",
          "description": "RUBISE のスマートカードをメインのアラームカードとして使います。リソースの登録後、概要に手動で追加してください。表示するカードをひとつだけにしたい場合は、Home Assistant 標準のアラームカードを自分で削除または非表示にできます。"
        },
        "compatibility": {
          "title": "互換性重視",
          "description": "両方のカードを使います。Home Assistant 標準のアラームカードを表示したまま、その横に RUBISE のスマートカードを追加します。"
        }
      },
      "manual": {
        "title": "カードの手動設定",
        "subtitle": "上級者・手動設定向けのリソースURLとYAMLの例です。",
        "resourceUrl": "リソースURL",
        "resourceType": "リソースの種類",
        "module": "JavaScriptモジュール",
        "cardYaml": "カードのYAML",
        "copyResource": "リソースURLをコピー",
        "copyYaml": "カードのYAMLをコピー",
        "copied": "コピーしました"
      }
    },
    "header": {
      "title": "アラームカード",
      "description": "RUBISE のカードのリソースを登録し、Home Assistant を再起動または再読み込みしてから、ダッシュボードのカードエディターで各 RUBISE カードを追加・設定してください。",
      "guidance": "ダッシュボードのカードごとに、レイアウト、サイズ、テーマ、キーパッドの動作、センサー表示を個別に設定できます。カードごとの設定が優先されます。"
    }
  },
  "notificationsHelp": {
    "tab": "ヘルプ",
    "copy": "コピー",
    "sections": {
      "rules": "ルール",
      "groups": "グループ",
      "general": "一般",
      "devices": "デバイス",
      "escalation": "エスカレーション",
      "quickSetup": "セットアップを完了",
      "editor": "メッセージエディター",
      "testing": "テストのチェックリスト",
      "troubleshooting": "トラブルシューティング",
      "history": "通知履歴",
      "security": "プライバシーとセキュリティ",
      "overview": "通知の仕組み",
      "actionable": "アクション付き通知",
      "reminders": "作動継続のリマインダー",
      "transports": "通知先の種類と互換性"
    },
    "copied": "コピーしました",
    "historyResults": {
      "failed": {
        "title": "失敗",
        "description": "RUBISE はリクエストを試みましたが、失敗またはタイムアウトしました。説明は、無害化されています。"
      },
      "skipped": {
        "title": "スキップ",
        "description": "無効、空、フィルターによる除外、重複排除、または他のものに置き換えられたため、RUBISE は、この送信先に意図的に送信しませんでした。"
      },
      "pending": {
        "title": "保留中",
        "description": "リクエストは開始されましたが、サービスの最終的な結果はまだありません。"
      },
      "accepted": {
        "title": "受け付け済み",
        "description": "Home Assistant が通知サービスの呼び出しを完了しました。スマートフォンへの表示や、人が読んだことの証明にはなりません。"
      },
      "interrupted": {
        "title": "中断",
        "description": "結果がわかる前に、RUBISE が再起動または再読み込みされました。"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant のイベント",
      "openRubiseTitle": "RUBISE を開く",
      "placeholderTitle": "プレースホルダー",
      "groupsPurposeTitle": "グループを使う理由",
      "ruleSeverityTitle": "イベントの重要度",
      "timerModeTitle": "タイマーのリマインダー",
      "alarmEscalationTitle": "アラームのエスカレーション",
      "severityTitle": "重要度の動作",
      "escalationTargetsTitle": "追加の通知先",
      "actionableOptionalTitle": "設計上、任意です",
      "compatibilityTitle": "互換モード",
      "clearReplaceTitle": "消去してから置き換え",
      "languageTemplatesTitle": "言語のテンプレート",
      "rulesPurposeTitle": "イベントのルーティングルール",
      "generalEnableTitle": "通知を有効にする",
      "groupResolutionTitle": "デバイスごとの展開",
      "activityGatedTitle": "新しいアクティビティを必須にする",
      "replaceIncidentTitle": "インシデントごとに置き換え",
      "deviceLanguageTitle": "通知の言語",
      "platformTitle": "プラットフォームの機能",
      "sosActionsTitle": "SOS インシデントのアクション",
      "currentRegistryTitle": "現在のイベントレジストリ",
      "noPinActionsTitle": "PINコードなしのアクション",
      "validationTitle": "プレビューと検証",
      "historyRetentionTitle": "保持と消去",
      "generalShortcutsTitle": "設定のショートカット",
      "writingTitle": "役に立つメッセージの書き方",
      "emptyGroupTitle": "空または無効なグループ",
      "reminderRepeatTitle": "繰り返しと最大回数",
      "defaultModeTitle": "既定の通知モード",
      "deliveryOrderTitle": "動作の決定順序",
      "deviceTemplatesTitle": "デバイス固有のテンプレート",
      "sharedEngineTitle": "共通の一つの送信エンジン",
      "volumeOverrideTitle": "音量とデバイスの上書き",
      "reminderEscalationTitle": "リマインダーとエスカレーションの違い",
      "sosEscalationTitle": "SOS と強迫のエスカレーション",
      "editorDeliveryTitle": "配信動作の上書き",
      "historyGroupsTitle": "グループと解決されたデバイス",
      "historyDismissedTitle": "受信と消去のイベント",
      "historyPrivacyTitle": "メッセージのプレビューとプライバシー",
      "earlyActivityTitle": "間隔より前のアクティビティ",
      "disarmActionTitle": "解除と PINコードの検証",
      "receiptTitle": "Companion の受信確認ポリシー",
      "ruleTemplateDifferenceTitle": "ルーティングルールとテンプレートの違い",
      "durableActionsTitle": "持続する、PINコードで保護されたアクション",
      "deliveryKeysTitle": "利用できる配信動作のキー",
      "ruleTargetsTitle": "通知先と重複の防止",
      "deviceIdentityTitle": "通知先のIDとトランスポート",
      "editorReceiptTitle": "受信確認ポリシーの上書き",
      "groupHistoryTitle": "設定変更後の履歴",
      "receiptKeysTitle": "利用できる受信確認ポリシーのキー",
      "historyReceiptsTitle": "サービスの受け付けと受信確認の違い",
      "deviceLanguageBody": "各デバイスは、パネルの言語とは別に、独自の言語で受信できます。",
      "compatibilityBody": "置き換えへの対応が限られたデバイス向けに、ライフサイクルのメッセージを別々に送信します。",
      "groupsPurposeBody": "グループは、管理者や緊急連絡先など、再利用できる受信者のセットを提供します。",
      "historyGroupsBody": "グループへの送信では、解決された各デバイスにつき一件の記録が作成され、元のルートが保持されます。",
      "escalationTargetsBody": "エスカレーションの通知先には、遅延の後に連絡が行きます。即時のイベントの通知先を置き換えることはありません。",
      "openRubiseBody": "「RUBISE を開く」は、該当するパネルに移動します。それ自体が、アラームやインシデントの状態を変更することはありません。",
      "activityGatedBody": "リマインダーは、アラームが作動したままの間に、条件を満たす新しいセンサーのアクティビティがあった後にのみ送信されます。",
      "ruleSeverityBody": "より具体的なイベントまたはメッセージエディターの上書きがない限り、重要度がデバイスの動作に影響します。",
      "actionableOptionalBody": "通知は、情報提供だけにとどめることもできます。リモート操作が適切な場合にのみ、アクションを有効にしてください。",
      "templateFallbackDiagram": "デバイスの上書き\n  -> 言語ごとのイベントの上書き\n  -> 基本のイベントテンプレート\n  -> 安全な組み込みのフォールバック",
      "escalationEventBody": "任意のイベントにより、高度なオートメーションが反応できます。固定の名前を使用し、ペイロードにシークレットを含めないでください。",
      "sosActionsBody": "SOS の確認や解決のアクションは、インシデント管理のポリシーと、設定された承認の経路を使用します。",
      "clearReplaceBody": "持続するアクションや履歴を無効にせずに、新しい段階を送信する前に、前の表示を消去します。",
      "deviceTemplatesBody": "デバイスの上書きにより、一つのエンドポイントを個別化できます。共通の文面を保守しやすくするため、上書きは控えめにしてください。",
      "ruleTemplateDifferenceBody": "ルールは、イベントを誰が受け取るかを決めます。メッセージエディターは、何が見えるかを決め、配信動作を上書きできます。",
      "rulesPurposeBody": "ルールは、構造化された各イベントを、どのデバイスまたはグループが受け取るかを決めます。描画されたメッセージのタイトルとは照合されません。",
      "disarmActionBody": "PINコードで保護された解除では、安全な RUBISE のフローが開きます。PINコードが、テンプレートや通知履歴に保存されることはありません。",
      "validationBody": "各言語をプレビューし、想定するデバイス、長い名前、アクションのラベル、重要度、動作、受信確認をテストします。",
      "historyRetentionBody": "消去で削除されるのは、通知の送信記録のみで、アラーム履歴、SOS 履歴、設定、インシデントは削除されません。",
      "noPinActionsBody": "PINコードなしのアクションには、明示的な設定と限定的な範囲が必要です。再利用できる恒久的な操作になってはいけません。",
      "replaceIncidentBody": "上位のライフサイクルの段階が、前の段階を表示上置き換えることがあります。「アラーム作動」は、「入場遅延」より新しい状態を保つ必要があります。",
      "escalationSafety": "エスカレーションは、追加の人に通知したり、SOS の状態を明らかにしたりする可能性があります。遅延、繰り返しの上限、受信者、リスナーをテストしてください。",
      "historyDismissedBody": "対応している場合の受信と消去のタイムスタンプは、デバイスでの操作のエビデンスです。「消去」は、却下または置き換えを意味することがあります。",
      "groupHistoryBody": "履歴は、保持期間の間、サービスの認証情報を保持せずに、安全な送信先とグループ名のスナップショットを保持します。",
      "placeholderBody": "イベントにリストされているプレースホルダーだけを使用してください。無関係なデータを黙って挿入するのではなく、省略可能な文脈が欠けた場合をテストしてください。",
      "quickSetupIntro": "予測しやすい初回セットアップのために、これらの手順を順番に完了してください。エスカレーションやデバイスの上書きを追加する前に、各層をテストします。",
      "alarmEscalationBody": "未解決のアラームについて、遅延、重要度、追加の通知先、任意のイベント、繰り返しの間隔、最大繰り返し回数を設定します。",
      "sosEscalationBody": "SOS のエスカレーションは独立しています。サイレント強迫は、緊急の状態を明らかにする可能性があるため、信頼できる通知先を選択し、ワークフローをテストしてください。",
      "editorDeliveryBody": "「継承」は、通常の動作を維持します。明示的な「サイレント」「バイブレーション」「サウンド」は、そのイベントテンプレートを上書きし、履歴に記録されます。",
      "escalationIntro": "エスカレーションは、アラームまたは SOS のインシデントが、遅延の後も未解決のままの場合にのみ実行されます。即時の通知先には、先に通知されます。",
      "testingIntro": "単純な送信から、ライフサイクルの動作へと、順にテストします。基本的なテストでは、アラームのルーティング、上書き、アクション、受信確認は証明されません。",
      "emptyGroupBody": "有効な送信先がないグループは、送信できません。RUBISE は、安全なスキップの結果を記録し、代わりの受信者を作り出すことはありません。",
      "historyIntro": "通知履歴は、RUBISE がなぜ送信先を選択したか、何を確認できたかを説明する、短期保持の運用記録です。",
      "deviceIdentityBody": "エンドポイントについて、検出された正確な通知先または識別子を選択します。RUBISE の表示名は単なるラベルで、送信には、保存された通知先の種類とトランスポートの識別子が使用されます。",
      "severityBody": "「情報」、「警告」、「重大」、「緊急」は、サイレント、バイブレーション、サウンドのいずれかに決まります。メッセージエディターでの明示的な上書きが優先されます。",
      "generalShortcutsBody": "一般のショートカットを使うと、関連する設定に直接移動できます。タブを切り替えても、通知がすでに保持している下書きの値は維持されます。",
      "reminderRepeatBody": "繰り返しのタイミングが、後続のリマインダーを制御します。最大回数で送信が制限されます。UIで示されている場合は、ゼロで解決まで継続できます。",
      "actionableIntro": "アクション付き通知は、「解除」や「RUBISE を開く」などのコマンドを追加します。リクエストは、引き続き RUBISE の承認と状態の確認を通ります。",
      "timerModeBody": "新しいアクティビティが必須でない場合は、設定した間隔でリマインドします。メッセージの主眼は、アラームが作動してからの経過時間のままです。",
      "actionSecurityWarning": "アクション付き通知は、リモコンとして扱ってください。PINコードによる保護、信頼済みデバイス、必要最小限のアクションの組み合わせを優先してください。",
      "languageTemplatesBody": "一度に一つのイベントと言語を編集します。デバイスの言語が、描画するカタログを選択し、カスタムのテキストがない場合は、フォールバックの順序に従います。",
      "reminderEscalationBody": "リマインダーは、現在の受信者に状況を知らせ続けます。エスカレーションは、さらに別の遅延の後に、追加の受信者に連絡したり、オートメーションのイベントを発火したりできます。",
      "writingBody": "ライフサイクルの事実を先頭に書き、次にソースとタイミングを書きます。リマインダーでは、アラームの継続時間が主で、センサーのアクティビティは補足の文脈です。",
      "historyReceiptsBody": "「受け付け済み」は、Home Assistant がサービス呼び出しを完了したことを意味します。「Companion が確認」は、対応付けられたアプリのイベントが届いたことを意味します。どちらも、人が読んだことの証明にはなりません。",
      "platformBody": "Android と iOS では、チャンネル、置き換え、受信確認、アクションが異なります。RUBISE は、ルーティングを一貫させたまま、対応する安全なフィールドを適用します。",
      "editorIntro": "メッセージエディターは、ルーティングルールを変更せずに、登録されたイベントのタイトル、本文、動作、受信確認ポリシー、アクションをカスタマイズします。",
      "earlyActivityBody": "リマインダーの時刻になる前に、アクティビティが確認されることがあります。エンジンは、制御されない重複を送信せず、設定されたタイミングのゲートを待ちます。",
      "editorReceiptBody": "「継承」は、デバイスのポリシーを使用します。「受信確認を要求」は、対応する Companion アプリに、対応付けのイベントを求めます。「要求しない」は、待機を避けます。",
      "globalDisableWarning": "通知を無効にすると、リモートでの警告や操作の経路が失われる可能性があります。このセットアップに頼る前に、ローカルのサイレンやパネルを別途確認してください。",
      "overrideWarning": "サウンドや音量の上書きは、スマートフォンの通常の音量やフォーカスの想定を迂回することがあります。意図的な緊急の経路にのみ使用し、すべてのデバイスでテストしてください。",
      "durableActionsBody": "新しい通知や表示の置き換えが、以前の PINコードで保護されたアクションを無効にすることはありません。有効な PINコードと現在の状態が、結果を決定します。",
      "volumeOverrideBody": "プラットフォームの上書きのペイロードは、選択した重要度で、通常のスマートフォンのサウンドの動作を迂回できます。対応状況は、OS とアプリのバージョンによって異なります。",
      "securityIntro": "通知は、世帯の状態を公開したり、リモート操作を提供したりする可能性があります。受信者、アクション、プレビュー、緊急の上書きには、最小権限を適用してください。",
      "historyPrivacyBody": "プレビューの保存は、既定ではオフです。PINコード、アクショントークン、認証情報、タグID、座標、サービスのシークレット、生のペイロードは、決して保存してはなりません。",
      "deliveryOrderBody": "RUBISE は、まずメッセージエディターでの明示的な上書きを、次にイベントとアラームストリームのポリシーを、その次に重要度の動作を、最後にデバイスの既定を解決します。",
      "remindersIntro": "作動継続のリマインダーは、アラームが「作動」のままであることを知らせます。最初の「アラーム作動」の通知や、センサーのみのアラートとは別です。",
      "ruleTargetsBody": "イベントが必要な受信者だけを選択してください。直接指定したデバイスとグループが、同じエンドポイントに解決されることがありますが、ルーティングは、イベントと送信先ごとに、重複を防ぎます。",
      "groupResolutionBody": "送信時に、グループは有効なデバイスに展開されます。各送信先は、グループのルートを保持したまま、それぞれの言語、動作、サービス呼び出し、履歴の記録を受け取ります。",
      "defaultModeBody": "アラーム作動のイベントと、より具体的な動作がないイベントは、デバイスの既定を使用します。重要度のラベルは他のイベントを分類するもので、アラームストリームの既定を置き換えることはありません。",
      "currentRegistryBody": "稼働中のシステムは、登録済みの通知イベントの定義が {{count}} 件あると報告しています。技術的なIDは、オートメーションとトラブルシューティング用に表示されます。通常のメッセージは、翻訳されたラベルを使用します。",
      "receiptBody": "Home Assistant が受け付けたことは、通知の呼び出しが完了したことだけを示します。対応する Companion アプリは、後で「受信」または「消去」のイベントを発行することがあります。これらはアプリのシグナルであり、人がメッセージを読んだことの証明ではありません。",
      "devicesIntro": "通知デバイスは、型付けされた Home Assistant のトランスポートに支えられた、RUBISE の送信先です。表示名とは別に、言語、既定の動作、重要度の動作、受信確認ポリシー、プラットフォームのメタデータ、機能を保存します。",
      "entryTriggeredBoundary": "入場遅延は、作動前の警告にすぎません。アラームが「作動」に移行すると、RUBISE は別に「アラーム作動」を作成してルーティングします。入場遅延が、それを抑制したり、代わりになったりしてはなりません。",
      "generalEnableBody": "全体のスイッチは、RUBISE の通知の送出を制御します。オフにすると、通常の送信は一時停止されますが、アラームの状態、インシデント、ルール、デバイスの記録、他の場所で作成された Home Assistant の通知は変わりません。",
      "overviewIntro": "RUBISE は、構造化されたイベントを作成し、ルールと通知先を解決して、適切な言語とテンプレートで描画し、配信動作を適用し、Home Assistant に各通知サービスを呼び出させて、解決された各デバイスにつき一件の送信結果を記録します。",
      "pipelineDiagram": "RUBISE のイベント\n  -> イベントの設定とルーティングのルール\n  -> グループとデバイスの解決\n  -> 言語とメッセージのテンプレート\n  -> 重要度と配信動作\n  -> Home Assistant の通知サービス\n  -> 任意の Companion の受信確認\n  -> 通知履歴",
      "sharedEngineBody": "アラームのライフサイクル、SOS、センサーアラート、リマインダー、エスカレーション、一時的なアクセス、スマートフォンの外出、システムメッセージ、テスト送信は、同じデバイス、グループ、動作、言語、履歴のモデルを使用します。履歴の書き込みに失敗しても、アラームや SOS の通知がブロックされることはありません。",
      "mobileAppTransportTitle": "モバイルアプリ",
      "html5TransportTitle": "ブラウザープッシュ(HTML5)",
      "notifyEntityTransportTitle": "通知エンティティ",
      "legacyTransportTitle": "従来の通知サービス",
      "eventOutputTransportTitle": "イベント出力",
      "transportDiscoveryTitle": "検出と所有者",
      "capabilityNegotiationTitle": "機能に応じた送信",
      "transportReceiptTitle": "受け付けと受信確認の限界",
      "legacyTransportBody": "通知エンティティを公開しないインテグレーション向けに、明示的に設定された通知サービスを呼び出します。互換性は維持されますが、サービス固有のオプションは、移植可能な機能としては扱われません。",
      "transportsIntro": "RUBISE は、複数の Home Assistant の通知トランスポートを、一つのルーティングモデルに正規化します。通知先の種類によって、利用できる送信機能が決まります。未対応の機能は、推測されず、省略されます。",
      "mobileAppTransportBody": "Companion アプリの登録が所有する、notify.mobile_app_* サービスを呼び出します。最も機能が豊富な通知先の種類で、アクションボタン、Android または iOS の送信オプション、置き換えの動作、Companion の受信確認イベントに対応することがあります。",
      "transportDiscoveryBody": "検出は、利用できる場合、Home Assistant のレジストリとサービスのメタデータを使用します。あいまいな候補は、手動で確認してください。RUBISE は、あいまいな名前の一致で所有者を割り当てたり、通知先を世帯の別のデバイスに黙ってリダイレクトしたりしてはなりません。",
      "notifyEntityTransportBody": "Home Assistant の対応する通知アクションを通じて、検出された notify.* エンティティを呼び出します。機能は、そのエンティティを所有するインテグレーションによって異なるため、より豊富な対応が宣言されていない限り、RUBISE は、移植可能なタイトルとメッセージのエンベロープを送信します。",
      "html5TransportBody": "登録済みのブラウザー向けに、Home Assistant の HTML5 プッシュを使用します。ブラウザーの権限、バックグラウンドの制限、サブスクリプションの状態が、送信に影響します。登録の期限が切れた場合は、そのブラウザーを再登録し、HTML5 Push Notifications を再読み込みして、再確認し、新しいものが表示されたら、保存済みのエンドポイントを置き換えてください。RUBISE は、固定の通知先とそのルートを保持します。モバイル専用のアクション、プラットフォームのチャンネル、Companion の受信確認は、想定されません。",
      "capabilityNegotiationBody": "アクション、受信確認の要求、サウンドの上書き、プラットフォームのペイロード、置き換えのメタデータは、通知先が対応を宣言している場合にのみ適用されます。言語、テンプレート、グループ、ルール、履歴は、すべての通知先の種類で共通です。",
      "eventOutputTransportBody": "範囲を限定した、バージョン付きの通知エンベロープで、Home Assistant のイベントを発火します。オートメーションと互換性ブリッジ向けで、デバイスへの送信の証明ではありません。直接モードと共有のイベントモード、標準または最小のプリセットで、ルーティングと詳細度を制御します。",
      "eventOutputPrivacyHelp": "イベント出力は、描画された通知とアラームの文脈を、オートメーションに公開することがあります。可能な限り最小の出力を使用し、スキーマのバージョンを検証し、必要なフィールドだけを転送してください。RUBISE は、PINコード、アクショントークン、認証情報のシークレット、生の位置情報の座標を、正規のエンベロープに含めることはありません。",
      "transportReceiptBody": "「受け付け済み」は、Home Assistant がサービスまたはアクションの呼び出しを完了したことを意味します。対応する Companion の通知先は、後でアプリの受信確認を返すことがあり、対応する HTML5 ブラウザーは、受信、クリック、閉じるのコールバックを発行することがあります。その他の通知エンティティ、従来のサービス、イベント出力には、同等のデバイス側の受信確認がない場合があるため、履歴では、それらを「届いた」や「読まれた」と呼んではなりません。"
    },
    "context": {
      "open": "{{section}} のヘルプを開く",
      "description": "このセクションのガイドが必要ですか?通知を離れずに、対応するトピックを開きます。"
    },
    "tests": {
      "group": {
        "title": "グループ展開",
        "description": "解決された各デバイスについて、履歴の結果が一件ずつあることを確認します。"
      },
      "severity": {
        "title": "重要度の動作",
        "description": "「情報」「警告」「重大」「緊急」の対応付けをテストします。"
      },
      "editor": {
        "title": "テンプレートのフォールバック",
        "description": "言語、長いラベル、不足している文脈、動作の上書きをテストします。"
      },
      "actionable": {
        "title": "アクションの承認",
        "description": "有効な PINコードと無効な PINコード、状態による拒否、持続する以前のアクション、インシデント管理をテストします。"
      },
      "basic": {
        "title": "基本のデバイスへの送信",
        "description": "設定済みのすべてのデバイスに、通常のテストを一つ送信します。"
      },
      "reminder": {
        "title": "作動継続のリマインダー",
        "description": "タイミング、アクティビティ連動、アラームを主眼にした文面、停止の動作を確認します。"
      },
      "override": {
        "title": "サウンドと音量の上書き",
        "description": "実際のスマートフォンで、フォーカスと音量の設定を含めて、緊急のイベントを確認します。"
      },
      "escalation": {
        "title": "エスカレーションの遅延と繰り返し",
        "description": "追加の通知先、イベントの発火、間隔、最大回数を確認します。"
      },
      "lifecycle": {
        "title": "入場遅延からアラーム作動へ",
        "description": "入場遅延が終了するのを待ち、別の「アラーム作動」の通知と履歴の記録があることを確認します。"
      },
      "receipt": {
        "title": "受信確認の対応付け",
        "description": "対応する受信または消去のイベントが、正しい行に一致することを確認します。受信確認がない場合は、不明のままです。"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "何も送信されなかった",
        "description": "全体のスイッチ、イベントのルール、デバイス、通知サービス、グループのメンバー、履歴のスキップを確認します。"
      },
      "actionRejected": {
        "title": "アクションが拒否された",
        "description": "PINコードの承認、ロックアウト、現在の状態、権限、PINコードなしの範囲を確認します。"
      },
      "noSound": {
        "title": "スマートフォンが鳴らなかった",
        "description": "解決された動作、重要度の対応付け、チャンネル、フォーカスモード、音量、プラットフォームの制限を確認します。"
      },
      "olderAction": {
        "title": "以前のアクションがまだ機能する",
        "description": "これは、PINコードで保護された持続するアクションでは想定された動作です。有効な PINコードと現在の状態が、結果を決定します。"
      },
      "overrideMissing": {
        "title": "音量の上書きが適用されなかった",
        "description": "選択した重要度、有効なサウンドの動作、プラットフォームの対応、履歴の詳細を確認します。"
      },
      "editorOverride": {
        "title": "メッセージエディターの動作が異なる",
        "description": "明示的なイベントの上書きは、デバイスの既定より優先されます。通常の解決に戻すには、「継承」を選択してください。"
      },
      "partialGroup": {
        "title": "グループの一部にしか届かなかった",
        "description": "グループで絞り込み、各デバイスの、無効、スキップ、失敗、未対応の結果を比較します。"
      },
      "actionsMissing": {
        "title": "通知のアクションが表示されない",
        "description": "イベントとデバイスがアクションに対応していること、送信がアクション付きの経路を使用したことを確認します。"
      },
      "receiptMissing": {
        "title": "Companion の受信確認が表示されなかった",
        "description": "対応状況はさまざまです。受信確認が要求されたことを確認し、一致しなかった診断を確認してください。確認がないことは「不明」であり、失敗の証明ではありません。"
      },
      "triggerMissing": {
        "title": "入場遅延は届いたが、アラーム作動が届かなかった",
        "description": "アラームが「作動」に達したこと、「アラーム作動」が有効でルーティングされていることを確認します。入場遅延が代わりになることはありません。"
      },
      "acceptedNotReceived": {
        "title": "履歴は「受け付け済み」だが、スマートフォンに表示されなかった",
        "description": "「受け付け済み」は、Home Assistant が呼び出しを受け付けたことだけを意味します。ネットワーク、アプリの登録、OS の制限、チャンネル、権限を確認してください。"
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "基本のテストを送信",
        "description": "Home Assistant がサービス呼び出しを受け付け、対象のエンドポイントが受信することを確認します。"
      },
      "rules": {
        "title": "イベントのルールを割り当て",
        "description": "登録されたイベントの受信者と重要度を選択します。"
      },
      "editor": {
        "title": "メッセージをカスタマイズ",
        "description": "翻訳、プレースホルダー、動作、受信確認ポリシー、アクションをプレビューします。"
      },
      "reminders": {
        "title": "リマインダーを設定",
        "description": "タイマーのみか、アクティビティ連動か、繰り返しのタイミングと上限を選択します。"
      },
      "configureDevice": {
        "title": "各デバイスを設定",
        "description": "言語、既定のモード、重要度の動作、受信確認ポリシー、必要なプラットフォームの上書きを設定します。"
      },
      "groups": {
        "title": "受信者のグループを作成",
        "description": "再利用できるグループを作成し、すべてのメンバーが有効であることを確認します。"
      },
      "discover": {
        "title": "デバイスを検出または追加",
        "description": "対象とする各通知サービスを登録し、わかりやすい名前を付けます。"
      },
      "actionable": {
        "title": "必要なアクションを有効にする",
        "description": "PINコードで保護されたアクションを優先し、成功だけでなく、拒否もテストします。"
      },
      "escalation": {
        "title": "エスカレーションは慎重に追加",
        "description": "遅延付きの追加の通知先、任意のイベント、上限付きの繰り返しを選択します。"
      },
      "history": {
        "title": "通知履歴を確認",
        "description": "デバイスごとの試行、ルート、受け付け、受信確認、失敗、スキップを確認します。"
      },
      "enable": {
        "title": "通知の送信を有効にする",
        "description": "通知をオンにして、Home Assistant の通知サービスが利用できることを確認します。"
      }
    },
    "title": "通知のヘルプ",
    "tableOfContents": "通知のヘルプのトピック",
    "copyAria": "例をクリップボードにコピー",
    "unavailable": "通知のヘルプは一時的に利用できません。",
    "deliveryUnaffected": "通知の設定と送信は、引き続き利用できます。",
    "security": {
      "coordinates": "通知とその履歴には、GPS座標やトラッカーのペイロードを保存してはいけません。",
      "receipts": "Companion の受信確認は、対応するアプリイベントを確認するものであり、人がメッセージを読んだ、または理解したことを示すものではありません。",
      "tokens": "アクション署名、Webhook URL、サービス認証情報、生のペイロードは、ユーザー向けの履歴やヘルプのメタデータから除外されます。",
      "sharedDevices": "メッセージから世帯やセキュリティに関する情報が分かる場合があるため、共有タブレット、グループ、エスカレーション先、プレビューを見直してください。",
      "pin": "PINコードの検証は、安全なアラームまたはインシデントのフローでのみ行われます。テンプレート、プレビュー、履歴、診断情報には一切含めないでください。"
    },
    "readOnly": "このガイドは読み取り専用です。開いても、設定の保存、下書きの破棄、通知の送信は行われません。",
    "metadataUnavailable": "稼働中の通知レジストリを読み込めませんでした。セットアップのガイドは利用できますが、技術的な一覧が不完全な場合があります。",
    "introduction": "ルーティングからデバイスでの受信まで、RUBISE の通知のセットアップ、テスト、トラブルシューティングを行います。このガイドは、現在の通知エンジンに沿っています。"
  },
  "credentialManager": {
    "title": "認証情報マネージャー",
    "tabs": {
      "credentials": "認証情報",
      "help": "ヘルプ",
      "readers": "リーダー"
    },
    "actions": {
      "activity": "アクティビティ",
      "test": "テスト",
      "add": "認証情報を追加",
      "close": "閉じる",
      "next": "次へ",
      "previous": "前へ",
      "addOverride": "上書きを追加",
      "removeSource": "ソースを削除",
      "applyFilters": "フィルターを適用",
      "runSafeTest": "安全なテストを実行",
      "removeOverride": "上書きを削除",
      "enroll": "認証情報を登録",
      "forgetReader": "古いリーダーを削除",
      "configureBehavior": "リーダーの動作を設定",
      "configureSource": "ソースを設定または削除",
      "clearAll": "すべて消去",
      "cleanupNow": "今すぐクリーンアップ",
      "deleteFiltered": "絞り込んだ項目を削除",
      "enableReader": "リーダーを有効にする",
      "disableReader": "リーダーを無効にする",
      "restoreReader": "リーダーを復元",
      "configureDefault": "既定を設定",
      "addTag": "タグまたは指紋を追加"
    },
    "labels": {
      "active": "アクティブ",
      "signed_out": "サインアウト中",
      "disabled": "無効",
      "removed": "削除済み",
      "unavailable": "利用不可",
      "event": "イベント",
      "result": "結果",
      "allUsers": "すべてのユーザー",
      "allCredentials": "すべての認証情報",
      "allReaders": "すべてのリーダー",
      "chooseCredential": "認証情報を選択",
      "chooseReader": "リーダーを選択",
      "unknownReader": "不明なリーダー",
      "reader": "リーダー",
      "orphaned": "孤立",
      "replaced": "置き換え済み",
      "credential": "認証情報",
      "unknownUser": "不明なユーザー",
      "securityCapability": "セキュリティ機能",
      "additionalVerification": "追加の検証",
      "review": "確認",
      "user": "ユーザー",
      "label": "ラベル"
    },
    "behavior": {
      "identifyOnly": "識別のみ",
      "directAction": "直接実行",
      "singleAction": "単一の操作",
      "inheritReader": "リーダーを継承",
      "credentialOnly": "認証情報のみ",
      "authorizeNextAction": "認証",
      "credentialThenPin": "認証情報の後にPINコード",
      "stateAware": "状態に応じた警戒 / 解除"
    },
    "readers": {
      "overrides": "認証情報とリーダーの上書き",
      "sources": {
        "homeAssistant": "Home Assistant のタグ",
        "esphome": "ESPHomeリーダー",
        "mqtt": "MQTTリーダー",
        "rfBridge": "RF Bridge のリーダー",
        "external": "外部リーダー",
        "companion": "Home Assistant / コンパニオンのリーダー"
      },
      "safeFallback": "安全なシステムのフォールバック",
      "inactiveGroup": "利用不可、削除済み、孤立",
      "safeFallbackHelp": "「認証情報とリーダーの上書き」にもリーダーの既定値にも動作が選ばれていない場合にのみ使われます。",
      "overridesHelp": "特定のリーダーで1つの認証情報だけ動作を変えたい場合にのみ使ってください。組み合わせの上書きは、認証情報の既定値より優先されます。孤立した上書きは表示されたままですが、権限を付与することはできません。",
      "retiredHelp": "このリーダーは、監査と孤立したポリシーの確認のために保持されています。識別、認可、登録、操作の実行はできません。",
      "pairHelp": "この例外は、上に示した認証情報とリーダーにのみ適用されます。削除すると、認証情報の既定値に戻ります。",
      "openEsphomeManager": "ESPHomeマネージャーを開く",
      "labels": {
        "growStatus": "Grow モジュール",
        "desiredMethod": "希望する方式",
        "expectedFirmware": "想定されるファームウェア",
        "observedFirmware": "観測されたファームウェア"
      },
      "readiness": {
        "ready": "登録の準備ができています",
        "notReady": "登録の準備ができていません"
      },
      "chooseExactBinding": "正確なリーダーバインディングを選択",
      "availableUnlinked": "利用可能 / 未リンクの ESPHome リーダー",
      "physicalManagedByEsphome": "ESPHomeマネージャーが管理する物理リーダー",
      "exactBindingRequired": "指紋の登録を開始する前に、リーダーの識別情報が検証された現在のリーダーバインディングを選択してください。",
      "availableUnlinkedHelp": "現在のリーダーバインディングにリンクされていない、ライフサイクルの修復が必要な、またはオフラインの、管理対象の ESPHome リーダーを確認します。",
      "physicalManagedByEsphomeHelp": "ファームウェア、モジュールのセキュリティ、復旧、交換、ハードウェア診断は、ESPHomeマネージャーで管理します。認証情報マネージャーが管理するのは、論理的なバインディングと登録のみです。",
      "templatePolicy": "既存のテンプレート",
      "chooseAdoptUser": "この指紋の所有者のユーザーを選択",
      "templatePolicyAdoptConfirm": "一致したテンプレートを引き継ぐ",
      "templatePolicyFresh": "次の空きスロットに登録",
      "templatePolicyErase": "テンプレートを消去して新規に登録",
      "templatePolicyAdopt": "既存のテンプレートを残して引き継ぐ(ライブ照合)",
      "templatePolicyAdoptMatched": "スロット{{slot}}が一致しました。ユーザーとラベルを選んでください。スロット番号だけでは所有者は決まりません。",
      "templatePolicyHelp": "ライブ照合で引き継ぐのは、一致したスロットが表示された後にしてください。スロット番号だけで所有者が決まることはありません。「消去」では、ユーザーに割り当て済みの指紋を含め、モジュール上のすべてのテンプレートが削除されます。",
      "templateInventory": "物理モジュールの在庫: {{capacity}}スロット中{{occupied}}スロットが使用中。",
      "policySummary": "動作: {{behavior}} · 検証: {{verification}} · 最大権限: {{capability}}"
    },
    "test": {
      "ready": "準備完了",
      "needsAttention": "要確認",
      "testing": "テスト中…",
      "title": "タグと指紋をテスト",
      "help": "このテストでは、認識の準備状況と有効なポリシーを確認します。認証情報の登録やアラームの操作は行いません。",
      "scanHelp": "タグまたは指をかざして、認識されるか確認します。テスト中、このリーダーでのスキャンはここに結果を表示するだけで、アラームは操作しません。ほかのリーダーは通常どおり動作します。",
      "start": "テストを開始",
      "stop": "テストを停止",
      "waiting": "スキャンを待っています。残り時間: {{time}}",
      "ended": "テストが終了しました。",
      "endedArmed": "アラームが解除状態ではなくなったため、テストを終了しました。スキャンは通常どおり動作します。",
      "withoutScan": "スキャンせずに確認",
      "recognized": "認識しました",
      "notRecognized": "認識できません",
      "refused": "認識しましたが、拒否されました",
      "outcome": "通常の使用時: {{result}}",
      "failed": "スキャンテストを開始または更新できませんでした。",
      "reasons": {
        "credentialDisabled": "この認証情報は無効になっています。",
        "userDisabled": "この人のアカウントは無効になっています。",
        "access": "この人のアクセス権は現在有効ではありません。",
        "credentialKind": "このリーダーはこの種類の認証情報に対応していません。",
        "role": "この人の役割は、このリーダーでは許可されていません。",
        "credentialReader": "この認証情報は、このリーダーでは許可されていません。",
        "reader": "このリーダーは無効か、信頼レベルが足りません。",
        "action": "この操作は許可されていないか、設定されていません。",
        "tagContent": "タグの内容が変更されたか、確認できません。",
        "fingerprintModule": "指紋モジュールがこのスキャンを検証できませんでした。",
        "tagReader": "このタグは、このリーダー用に設定されていません。",
        "tagLimits": "このタグは今は使えません。レシピで曜日、時間、最終日を確認してください。"
      }
    },
    "help": {
      "policy": "ポリシー",
      "troubleshooting": "トラブルシューティング",
      "verify": "検証",
      "present": "かざす",
      "security": "セキュリティ",
      "ownership": "所有",
      "flow": "仕組み",
      "applyPolicy": "ポリシーを適用",
      "flowTitle": "認証情報の流れ",
      "topics": "認証情報マネージャーのヘルプトピック",
      "presentHelp": "リーダーが認証情報のエイリアスを報告します。",
      "verifyHelp": "RUBISE がユーザーを特定し、アクセスを確認します。",
      "applyPolicyHelp": "上書き、リーダーの既定値、安全なフォールバックの順です。",
      "troubleshootingHelp": "「テスト」を使うと、警戒や解除をせずに、認識と有効なポリシーを確認できます。ESPHome と MQTT の通信は、それぞれを管理するパネルで設定してください。削除されたリーダーは、明示的に削除するまで監査のために表示されたままです。"
    },
    "activity": {
      "loading": "読み込み中…",
      "title": "認証情報のアクティビティ",
      "records": "{{count}}件の記録 · {{page}}/{{pages}}ページ",
      "cleanupHelp": "クリーンアップ操作には、管理者のPINコードと設定ロックの認可が必要です。「絞り込んだ項目を削除」には、1つ以上のフィルターが有効である必要があります。",
      "entry": "認証情報のアクティビティ",
      "actions": {
        "credential_authenticated": "認証情報を受け付けました",
        "credential_denied": "認証情報を拒否しました",
        "credential_identity_denied": "認証情報を拒否しました",
        "credential_identity_seen": "認証情報を認識しました",
        "credential_identity_missing": "不明な認証情報",
        "credential_identity_unknown_reader": "不明なリーダーからのスキャン",
        "credential_identity_created": "認証情報を作成しました",
        "credential_identity_deleted": "認証情報を削除しました",
        "credential_alias_added": "エイリアスを追加しました",
        "credential_alias_deleted": "エイリアスを削除しました",
        "credential_alias_revoked": "エイリアスを取り消しました",
        "credential_removed": "認証情報を削除しました",
        "credential_authorization_defaults_changed": "認可の既定値を変更しました",
        "credential_enrollment_started": "登録を開始しました",
        "credential_enrollment_scan_captured": "登録のスキャンを読み取りました",
        "credential_enrollment_verified": "登録を検証しました",
        "credential_enrollment_completed": "登録が完了しました",
        "credential_enrollment_cancelled": "登録をキャンセルしました",
        "credential_enrollment_failed": "登録に失敗しました",
        "credential_enrollment_confirmation_failed": "登録の確認に失敗しました",
        "credential_enrollment_duplicate": "認証情報はすでに登録されています",
        "credential_enrollment_mismatch": "登録のスキャンが一致しませんでした",
        "credential_enrollment_wrong_device": "別のリーダーからスキャンされました",
        "credential_enrollment_inventory_rejected": "リーダーの在庫が拒否されました",
        "credential_enrollment_event_ignored": "登録イベントを無視しました",
        "credential_enrollment_changed": "登録が変更されました",
        "credential_enrollment_update": "登録が更新されました",
        "credential_session_started": "認可を開始しました",
        "credential_session_consumed": "認可を使用しました",
        "credential_session_denied": "認可を拒否しました",
        "credential_session_expired": "認可の期限が切れました",
        "credential_session_invalidated": "認可をキャンセルしました",
        "credential_session_absent": "有効な認可はありません",
        "credential_issuance_prepared": "認証情報の発行を準備しました",
        "credential_issuance_cancelled": "認証情報の発行をキャンセルしました",
        "credential_issued": "認証情報を発行しました",
        "fingerprint_backend_mapping_removed": "指紋のマッピングを削除しました",
        "fingerprint_delete_requested": "指紋の削除をリクエストしました",
        "credential_scan_test_started": "スキャンテストを開始しました",
        "credential_scan_test_ended": "スキャンテストを終了しました",
        "tag_run": "タグを使用"
      },
      "results": {
        "success": "成功",
        "failure": "失敗",
        "denied": "拒否",
        "accepted": "受け付け",
        "failed": "失敗",
        "info": "情報",
        "pending": "保留中",
        "cancelled": "キャンセル済み"
      }
    },
    "add": {
      "failed": "認証情報を作成できませんでした。",
      "help": "先に論理的な認証情報を作成してください。リーダーのエイリアスを登録またはリンクするまで、有効になりません。"
    },
    "discovery": {
      "notAdded": "未追加",
      "added": "追加済み",
      "add": "無効の状態で追加",
      "deviceId": "Home Assistant のデバイスID",
      "title": "リーダーを検索",
      "scanning": "リーダーを検索中…",
      "scan": "リーダーの候補を検索",
      "showAll": "すべての HA デバイスを表示",
      "unknownIntegration": "不明なインテグレーション",
      "manual": "詳細設定: Home Assistant のデバイスIDで追加",
      "help": "tag_scanned イベントを発行する Home Assistant デバイスと、管理対象の ESPHome リーダーを探します。新しいリーダーは無効かつ「識別のみ」の状態で始まります。Home Assistant のリーダーは、最初のスキャンが届いたときに安全に学習することもできます。",
      "working": "処理中…",
      "actions": {
        "enable": "リーダーを有効にする",
        "restore": "リーダーを復元",
        "open": "リーダーを開く",
        "diagnose": "リーダーを診断",
        "add_to_reader_bindings": "リーダーのバインディングに追加",
        "forget_and_add": "抑制を解除して追加",
        "retire_and_add": "古いバインディングを破棄して追加"
      },
      "states": {
        "not_registered": "未登録",
        "active_current": "現在のバインディング",
        "offline": "リーダーはオフラインです",
        "stale_incarnation": "古いリーダーの世代",
        "suppressed": "再検出は抑制されています",
        "disabled_current": "現在のバインディングは無効です",
        "excluded_current": "現在のバインディングは除外されています"
      },
      "actionFailed": "リーダーのライフサイクル操作を完了できませんでした。",
      "noEsphomeReaders": "利用可能な、またはリンクされていない ESPHome の認証情報リーダーが見つかりませんでした。"
    },
    "defaults": {
      "title": "認証情報の既定値",
      "help": "各認証情報が、互換性のあるすべてのリーダーで通常どう動作するかを選びます。特定の「認証情報とリーダー」の上書きが、引き続き優先されます。"
    },
    "scope": {
      "manualCompatibility": "詳細設定: 従来または外部の操作ID",
      "selectedHelp": "チェックを入れた RUBISE または Home Assistant の操作のみが、認可を消費できます。",
      "anyHelp": "対応している RUBISE または Home Assistant の対話的なアラーム操作のどれでも、消費できます。バックグラウンドのオートメーションと管理操作は引き続き対象外です。",
      "linkedHelp": "このリーダーに物理的または論理的にリンクされた操作のみが、認可を消費できます。専用の管理対象リーダーは RUBISE 内蔵の対話的なアラーム操作にリンクされ、管理対象のアラームパネルはそれ自身にリンクされます。リンクされていないその他のリーダーには、「選択した操作」を使ってください。"
    },
    "policy": {
      "inheritHelp": "優先順位の次に設定されているポリシーを使います。",
      "identifyHelp": "認証情報をかざした人を記録しますが、アラームの承認や操作は行いません。",
      "authenticateHelp": "次に実行できる対話的なアラーム操作に対して、1回限りの短時間の認可を作成します。",
      "directHelp": "すべてのアクセスとリーダーのチェックに合格した後、設定されたアラーム操作をすぐに要求します。"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "このファームウェアは、保護された再書き込みのワークフローを使います。リンクされた ESPHome ビルダーの定義を開き、指示された書き込み段階を完了してから、リーダーが再接続した後にここに戻ってください。",
      "shortStates": {
        "offline": "オフライン",
        "action_registration_pending": "アクション保留中",
        "component_failed": "コンポーネントの障害",
        "firmware_manifest_unavailable": "マニフェストなし",
        "firmware_mismatch": "ファームウェア不一致",
        "native_stage2_required": "ステージ2が必要",
        "native_stage2_ready": "ネイティブ保護",
        "protected_verified": "保護中",
        "unprotected": "保護なし",
        "provisioning": "プロビジョニング中",
        "provisioning_required": "セットアップが必要",
        "recovery_required": "復旧が必要",
        "verification_unavailable": "検証不可",
        "inventory_mismatch": "在庫の不一致",
        "replacement_suspected": "交換の疑い",
        "disabling": "無効化中",
        "revision_stale": "「復旧」を再試行",
        "preview_required": "「復旧」を開き直す",
        "service_rejected": "アクション拒否"
      },
      "actions": {
        "recover": "復旧",
        "verify": "今すぐ検証",
        "provision": "リーダーをセットアップ",
        "replace": "モジュールを交換",
        "disable": "保護を無効にする",
        "refreshStatus": "ファームウェアの状態を更新",
        "setup_new": "このモジュールをセットアップ",
        "verifyCredentials": "認証情報を検証",
        "restore_credentials": "認証情報を復元",
        "enterCredentials": "モジュールの認可用認証情報を入力",
        "useFactoryProfile": "標準の Grow 工場出荷時プロファイルを使用",
        "recoverExisting": "既存のモジュールを復旧",
        "reconnectExisting": "既存のモジュールを再接続",
        "delete_slot": "スロットを削除",
        "manageSlots": "保存済みのスロットを管理",
        "reviewSlots": "保存済みの指紋を確認",
        "setup_with_templates": "セットアップしてテンプレートを確認",
        "reconnect_existing": "登録済みのモジュールを再接続"
      },
      "working": "処理中…",
      "dialogTitles": {
        "provision": "指紋モジュールを保護",
        "verify": "指紋モジュールを検証",
        "replace": "指紋モジュールを交換",
        "recover": "指紋リーダーのセットアップまたは修復",
        "disable": "指紋保護を無効にする",
        "setup_new": "モジュールを保護してセットアップ",
        "restore_credentials": "検証済みのモジュール認証情報を復元",
        "restore_credentials_input": "モジュールの認可用認証情報を入力",
        "slots": "保存済みの指紋スロット",
        "delete_slot": "保存済みの指紋スロットを削除",
        "setup_with_templates": "セットアップして保存済みの指紋を確認",
        "reconnect_existing": "登録済みの指紋モジュールを再接続"
      },
      "title": "指紋モジュールの保護",
      "failure": "保護チェックに失敗しました: {{reason}}",
      "states": {
        "offline": "指紋リーダーはオフラインです。",
        "action_registration_pending": "リーダーはオンラインですが、必要な Home Assistant のアクションがまだ登録中です。少し待ってから、ファームウェアの状態を更新してください。",
        "component_failed": "指紋モジュールがUART経由で応答しませんでした。ESP32のTXをモジュールのRXに、ESP32のRXをモジュールのTXに接続し、グランドを共通にして、57,600ボーで通信してください。UART信号は3.3Vのロジックですが、モジュールの電源電圧が3.3Vとは限りません。モジュールのV+には、データシートで指定された電圧(光学式の300スロットのGrowモジュールでは通常5V)を接続してください。TXとTXを接続しないでください。",
        "firmware_manifest_unavailable": "リーダーが、互換性のあるファームウェアのマニフェストを公開していません。",
        "firmware_mismatch": "稼働中のファームウェアが、設定された指紋のセキュリティ方式と一致していません。",
        "native_stage2_required": "ネイティブ保護のステージ1がインストールされています。登録または認証の前に、ステージ2を書き込んでください。",
        "native_stage2_ready": "ネイティブの2段階書き込みによる保護のステージ2が有効です。",
        "protected_verified": "このリーダーは、検証済みの物理的な指紋モジュールにバインドされています。",
        "provisioning": "モジュールのセキュリティをプロビジョニング中です。指紋による認可は、引き続きブロックされています。",
        "unprotected": "モジュールのバインディングが無効です。占有スロットが一致する別のモジュールが受け入れられる可能性があります。",
        "replacement_suspected": "接続されたモジュールが、想定される識別情報を証明できませんでした。指紋による認可は隔離されています。",
        "recovery_required": "ローカルの保護シークレットが利用できないか、中断された操作に管理者による復旧が必要です。Grow モジュールは、有効な現在のパスワードなしにはソフトウェアでリセットできません。保管庫の候補で認証できない場合は、文書化されたベンダーの復旧手順を使うか、モジュールを交換してください。",
        "inventory_mismatch": "モジュールのスロットの在庫が、予期せず変更されました。指紋によるアクセスを復元する前に、モジュールを確認してください。",
        "provisioning_required": "保護は有効ですが、指紋で操作を認可できるようにするには、物理モジュールを保護する必要があります。",
        "verification_unavailable": "前回のモジュール検証を完了できませんでした。指紋を使う前に、「復旧」を使ってください。",
        "disabling": "モジュールを工場出荷時のセキュリティ値にリセットしています。変更が確実に保存されるまで、指紋による認可はブロックされたままです。",
        "esphome_entry_unavailable": "リーダーの ESPHome インテグレーションのエントリーが読み込まれていません。再読み込みして、ノードが再接続されることを確認してください。",
        "firmware_update_required": "インストールされているファームウェアは、オンデマンドの指紋状態のリクエストに応答できません。最新の RUBISE の定義で書き込み直してください。",
        "firmware_response_timeout": "RUBISE は最新のファームウェアのマニフェストを要求しましたが、リーダーが時間内に応答しませんでした。HAのアクション権限、接続、生成された状態アクションを確認してください。",
        "ha_actions_disabled": "Home Assistant が、この ESPHome デバイスから送られるアクションをブロックしています。「設定」>「デバイスとサービス」>「ESPHome」を開き、このデバイスの設定を開いて、「デバイスに Home Assistant のアクションの実行を許可する」を有効にしてください。",
        "ha_actions_unknown": "RUBISE は、この ESPHome デバイスの Home Assistant アクション権限を確認できませんでした。その ESPHome インテグレーションのエントリーが、引き続き管理対象のデバイスを所有し、読み込み済みで、Home Assistant のアクションを許可していることを確認してください。",
        "unknown": "指紋の準備状況が確認されていません。ESPHomeマネージャーでリーダーを更新または診断してください。",
        "preview_required": "この確認の有効期限が切れたか、リーダーと一致しなくなりました。現在のリーダーカードから、操作をやり直してください。",
        "service_rejected": "Home Assistant が、指紋操作のペイロードを拒否しました。RUBISE を再読み込みして、「復旧」を再試行してください。解決しない場合は、リーダーのYAMLを書き込み直してください。",
        "revision_stale": "この確認ダイアログを開いた後で、リーダーの設定が変更されました。現在の状態を確認して、操作をやり直してください。",
        "verification_required": "ファームウェアは接続されていますが、保管庫のモジュール認証情報が、この起動セッションで認証されていません。「復旧」を使ってください。"
      },
      "freshEnrollmentRequired": "交換後のモジュールでは、すべての指紋を登録し直す必要があります。既存のスロット番号は信頼されません。",
      "previews": {
        "replace": "RUBISE は、新しいモジュールのバインディング世代を作成します。以前の指紋の認証情報はすべて停止され、新たに登録し直す必要があります。",
        "verify": "RUBISE は現在のモジュールを認証し、その容量、セキュリティレベル、完全なスロットの在庫を、保護された記録と照合します。",
        "recover": "RUBISE はまず、現在のシークレット、保存されている部分的な段階の組、中断された操作が残した隔離されていないローカルの復旧エントリーを試します。これらのチェックは読み取り専用で、いずれかが認証された後にのみ、モジュールのNVMが変更されます。最終検証に成功するまで、指紋はブロックされたままです。",
        "provision": "RUBISE は、物理的に存在する既存のテンプレートを保持し、モジュールの非公開パスワードとアドレスを設定し、スロットの在庫を検証して、認証情報をこのモジュールにバインドします。",
        "disable": "RUBISE は現在のモジュールを認証し、パスワードとアドレスを工場出荷時の値にリセットしてから、従来のスロットのみの照合を許可します。これにより、交換に対する保護が弱まります。",
        "restore_credentials_input": "現在のパスワードとアドレスで、分かっているものを入力してください。RUBISE は、何かの保存を提案する前に、読み取り専用の認証と在庫の検証を行います。",
        "setup_new": "この空のモジュールは、既知の工場出荷時プロファイルで認証されました。RUBISE が新しいバインディング世代を作成し、ランダムな保護用の認証情報をインストールする前に、確認してください。",
        "restore_credentials": "送信された認可の組は、現在の起動セッションで認証されました。暗号化された保管庫のエントリーを復元する、または空のモジュールを保護する前に、伏せ字の結果を確認してください。",
        "delete_slot": "削除する前に、このバインドされていない物理テンプレートを確認してください。バインドされた認証情報は、認証情報マネージャーで削除する必要があります。",
        "slots": "RUBISE は、保護されたモジュールを認証し、完全なスロットの在庫を読み取ります。モジュールは変更されません。",
        "setup_with_templates": "このモジュールは初めて検出され、既知の工場出荷時プロファイルで認証され、保存済みの指紋を含んでいます。RUBISE はテンプレートを消去せずに保護し、続いて保存済みの指紋の確認を開きます。",
        "reconnect_existing": "工場出荷時の認証で認証されたモジュールの在庫が、この登録済みリーダーと完全に一致します。RUBISE は既存の保護された組を復元し、そのバインディング、世代、認証情報の割り当てを保持します。"
      },
      "refreshingStatus": "ファームウェアの状態を更新中…",
      "statusReady": "指紋リーダーのファームウェアと Grow モジュールは、登録の準備ができています。",
      "credentials": {
        "address": "現在のモジュールのアドレス",
        "password": "現在のモジュールのパスワード",
        "addressHelp": "ちょうど8桁の16進数です。標準の工場出荷時のアドレス: FFFFFFFF。",
        "passwordHelp": "ちょうど8桁の16進数です。一度だけ検証され、ブラウザーには返されません。"
      },
      "appearsFactoryDefault": "工場出荷時の状態のようです",
      "inventoryCount": "検証済みのテンプレート数: {{count}}",
      "detection": {
        "unsupported": "このファームウェアでは、保護されたモジュールのセットアップはできません。",
        "factory_empty": "工場出荷時の状態で、空のようです。保護されたセットアップの準備ができています。",
        "unreachable": "モジュールが、読み取り専用の検出プローブに時間内に応答しませんでした。",
        "known_protected": "既存の保管庫の認可の組が、このモジュールを認証します。",
        "ambiguous": "モジュールの応答に一貫性がありません。セキュリティを変更する前に、診断を確認してください。",
        "credentials_required": "モジュールとは通信できますが、RUBISE が把握している認可の組のいずれでも認証できません。",
        "factory_with_templates": "工場出荷時の認証情報で認証できますが、テンプレートが存在します。交換または引き継ぎの確認が済むまで、セットアップはブロックされます。",
        "known_recoverable": "このモジュールと同じバインディングの保存済みの認可の組が、認証します。復旧では、テンプレート、スロット、世代、認証情報のバインディングが保持されます。"
      },
      "credentialResults": {
        "restore_known_binding": "認証情報は、このリーダーの信頼できるモジュールのバインディングと一致します。",
        "setup_empty": "認証情報は空のモジュールを認証します。RUBISE はそれを、新しい保護された認証情報に置き換えます。",
        "inventory_review_required": "認証情報は認証されますが、在庫がこのバインディングを引き継げません。交換または引き継ぎの確認を行ってください。"
      },
      "credentialsAcknowledgement": "これらの認証情報は、ライブ認証と在庫の検証に成功した後にのみ保存してください。",
      "credentialsRestored": "モジュールの認可用の認証情報を検証し、復元しました。登録の前に、準備状況を更新してください。",
      "setupAcknowledgement": "保護を、オンラインで無効にするまで、このモジュールがこの RUBISE のインストールにロックされることを理解しました。",
      "freshEnrollmentAcknowledgement": "以前の指紋のバインディングが停止され、すべての指紋を登録し直す必要があることを理解しました。",
      "setupWarnings": "Grow のハードウェアは、本当に新品であることを証明できません。RUBISE はこのモジュールのパスワードとアドレスを恒久的に変更し、新しい認証情報は暗号化されたローカルの保管庫にのみ保存されます。保護が有効な間は、標準または工場出荷時の設定では使用できません。別のコントローラーに移す前に、モジュールがオンラインの状態で保護を無効にしてください。保管庫とモジュールの認証情報の両方を失うと、ベンダーによる復旧またはモジュールの交換が必要になる場合があります。セットアップでは、指紋テンプレートの登録や消去は行われません。",
      "slots": {
        "delete": "削除",
        "slot": "スロット {{slot}}",
        "empty": "空きスロット {{count}}件",
        "identifyAssign": "識別して割り当て",
        "bindingSummary": "バインド済み {{bound}}件 · 未バインド {{unbound}}件",
        "unbound": "バインドされていない物理テンプレート",
        "summary": "{{capacity}}スロット中{{occupied}}スロットが使用中",
        "none": "このモジュールには、保存済みの指紋テンプレートがありません。",
        "bound": "{{name}}にバインドされています。認証情報マネージャーで削除してください。",
        "deleted": "保存済みの指紋スロットを削除し、検証済みの在庫を更新しました。",
        "deleteWarning": "物理スロット{{slot}}に保存されている指紋テンプレートを削除しますか?この操作は元に戻せません。"
      },
      "uiStates": {
        "ready": "準備完了",
        "checking": "モジュールを確認中",
        "reviewTemplates": "保存済みの指紋を確認",
        "reconnecting": "自動的に再接続中",
        "replacementRequired": "交換の確認が必要",
        "reconnectRequired": "再接続の確認が必要"
      },
      "reconciliation": {
        "ready": "モジュールを自動的に検証しました。",
        "recovered": "中断されたモジュールの保護を、自動的に復旧しました。",
        "factory_empty": "このモジュールは工場出荷時の状態のようで、セットアップの準備ができています。",
        "unreachable": "モジュールが、制限時間内の認可チェックに応答しませんでした。",
        "ambiguous": "モジュールは応答しましたが、状態を安全に分類できませんでした。",
        "disable_completed": "中断された保護の無効化の操作が、自動的に完了しました。",
        "inventory_mismatch": "保存されている指紋の在庫が、この登録済みモジュールと一致しません。",
        "credentials_required": "モジュールとは通信できますが、既知の認可の組では認証できません。",
        "factory_with_templates": "このモジュールは工場出荷時の状態のようで、確認が必要な保存済みの指紋を含んでいます。",
        "factory_reconnect_required": "登録済みのモジュールは工場出荷時の認可を使っており、再接続の確認が必要です。",
        "known_protected": "登録済みの RUBISE の認可の組で認証されました。",
        "unsupported": "インストールされているファームウェアは、この照合のワークフローに対応していません。",
        "known_recoverable": "保存されている復旧用の認証情報で認証されました。このリーダーを使う前に、復旧を確認してください。"
      }
    },
    "companion": {
      "unassigned": "未割り当て",
      "assignedUser": "割り当てる RUBISE ユーザー",
      "chooseUser": "ユーザーを選択",
      "status": {
        "ready": "準備完了",
        "notReady": "準備できていません"
      },
      "actions": {
        "disarm": "解除",
        "arm_home": "在宅警戒",
        "arm_away": "外出警戒",
        "arm_night": "夜間警戒",
        "arm_vacation": "休暇警戒",
        "arm_custom_bypass": "カスタムバイパス警戒"
      },
      "profiles": {
        "personal": "個人用",
        "notification_only": "通知専用",
        "shared_alarm_interface": "アラームパネル"
      },
      "capabilities": {
        "supported": "対応",
        "unsupported": "非対応",
        "unknown": "機能は不明"
      },
      "check": "準備状況を確認",
      "reason": "準備状況: {{reason}}",
      "unassign": "デバイスの割り当てを解除",
      "configure": "セキュリティを設定",
      "usageProfile": "デバイスの使用プロファイル",
      "actionOverrides": "アクションごとの上書き",
      "dialogTitle": "安全な操作 — {{name}}",
      "policies": {
        "inherit": "全体のポリシーを継承",
        "secure_device": "安全なデバイス承認",
        "secure_device_with_pin_fallback": "安全なデバイス(PINコードへのフォールバック付き)",
        "rubise_pin": "RUBISEのPINコード"
      },
      "secureApproval": "安全なデバイス承認",
      "title": "個人用コンパニオンデバイス",
      "pinFallback": "RUBISEのPINコードへのフォールバックを許可",
      "defaultPolicy": "保護された操作の既定のポリシー",
      "ready": "安全なデバイス承認の準備ができました。",
      "userSummary": "割り当て済みのコンパニオンデバイス {{count}}台",
      "saved": "コンパニオンデバイスのセキュリティを保存しました。",
      "notReady": "安全なデバイス承認の準備ができていません: {{reason}}。",
      "profileHelp": {
        "notification_only": "通知のみを受信し、保護された操作を承認することはできません。",
        "personal": "1人の割り当て済みユーザーが管理するデバイスです。安全なデバイス承認の対象になります。",
        "shared_alarm_interface": "共有のアラーム操作端末です。通知は受信できますが、安全な承認のために特定のユーザーになりすますことはできません。"
      },
      "empty": "コンパニオンアプリの通知先が登録されていません。先に「デバイス」から検出してください。",
      "sosUnchanged": "SOSの確認と解決には、既存の RUBISE のPINコードと信頼済みデバイスのポリシーが引き続き適用されます。この設定でSOSの権限が広がることはありません。",
      "securityWarning": "このユーザーが管理する個人用デバイスのみを割り当ててください。共有のアラームタブレットや通知専用デバイスは、保護された操作を承認できません。",
      "pinFallbackHelp": "安全な承認を安全に提示できない場合に、既存のPINコードによる操作を生成します。ボタンをタップした後に、セキュリティの不一致やリプレイが検出された場合は、フォールバックしません。",
      "secureApprovalHelp": "このデバイスでの認証後、このデバイスから対象の通知アクションを承認できるようにします。承認は1回限りで有効時間が短く、このデバイス、ユーザー、操作、インシデントに紐づきます。",
      "description": "信頼できるコンパニオンアプリの通知先を RUBISE のユーザーに割り当て、保護されたアラーム操作の承認方法を選びます。この関係のセキュリティについては、認証情報マネージャーが正となります。"
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant のリーダーを追加できませんでした。",
      "defaultsSaveFailed": "認証情報の既定値を保存できませんでした。",
      "activityLoadFailed": "認証情報のアクティビティを読み込めませんでした。",
      "readerPolicySaveFailed": "認証情報リーダーのポリシーを保存できませんでした。",
      "readerRestoreFailed": "認証情報リーダーを復元できませんでした。",
      "enrollmentFailed": "認証情報の登録を完了できませんでした。",
      "bindingSaveFailed": "認証情報リーダーのバインディングを保存できませんでした。",
      "haDiscoveryFailed": "Home Assistant のリーダーの検出を完了できませんでした。",
      "esphomeDiscoveryFailed": "ESPHome のリーダーの検出を完了できませんでした。",
      "policyTestFailed": "認証情報のポリシーテストを完了できませんでした。",
      "bindingRemoveFailed": "認証情報リーダーのバインディングを削除できませんでした。",
      "activityCleanupFailed": "認証情報のアクティビティのクリーンアップを完了できませんでした。",
      "fingerprintPreviewFailed": "指紋保護のプレビューを読み込めませんでした。",
      "enrollmentStatusFailed": "認証情報の登録状況を更新できませんでした。",
      "fingerprintOperationFailed": "指紋保護の操作を完了できませんでした。",
      "readerLifecycleFailed": "認証情報リーダーのライフサイクル変更を完了できませんでした。",
      "alarm_not_disarmed": "テストを始める前にアラームを解除してください。",
      "test_busy": "別のテストまたは登録が実行中です。終わってからもう一度お試しください。"
    },
    "capability": {
      "untrusted": "信頼なし",
      "identity_only": "識別のみ",
      "authentication": "認証",
      "direct_action": "直接実行"
    },
    "actionTags": {
      "title": "アクションを実行するタグ",
      "count_one": "{{count}}個のタグ",
      "count": "{{count}}個のタグ",
      "edit": "レシピで編集",
      "purpose": "何に使いますか？",
      "person": "誰なのかを示す",
      "personHelp": "その人として警戒と解除を行うタグ、カード、または指です。",
      "actions": "アクションを実行",
      "actionsHelp": "照明を消したり、夜間警戒を始めたりするシールやコードです。レシピで設定します。",
      "homeAssistantTitle": "Home Assistantのタグ",
      "homeAssistantHelp": "RUBISEにはこれらの設定がありません。Home Assistantのオートメーションですでに使われている可能性があります。",
      "giveActions": "アクションを設定",
      "makePersonal": "個人用にする",
      "open": "このタグを表示",
      "loadFailed": "Home Assistantのタグを読み込めませんでした。",
      "labelFailed": "ラベルを開けませんでした。"
    }
  },
  "mqttReliability": {
    "queueDepth": "キュー内のメッセージ",
    "overflow": "破棄されたメッセージ",
    "expired": "期限切れのコマンド",
    "duplicates": "重複したコマンド",
    "retainedState": "ブローカーに保存された状態",
    "retainedPolicy": "ブローカーに保存された読み取り値",
    "ignore": "保存された読み取り値を無視",
    "cleanup": "保留中のトピックのクリーンアップ",
    "state_only": "保存された状態のみ表示",
    "trigger": "保存された読み取り値によるアクションの作動を許可"
  },
  "cameras": {
    "previewOff": "自動プレビューはオフ",
    "genericMediaOnly": "汎用カメラが公開するのは映像であり、検出イベントではありません。カメラの状態「idle」は、動きや人を示すものではありません。ベンダー製または ONVIF の検出ソースを追加するか、下で既存の HA エンティティを選んでください。",
    "availableDetectionSources": "Home Assistant の検出ソース",
    "chooseDetectionSource": "検出ソースを選択",
    "sameDevice": "同じデバイス",
    "sameDeviceSources": "この HA デバイス上の未マッピングのソース",
    "noPublishedSources": "Home Assistant が検出エンティティを公開していません。カメラの映像だけでは、人物検出はできません。",
    "catalogSafety": "新しいソースは、診断専用で始まります。アラームで使う前に、人物のソースとアラームゾーンを正確に選んでください。",
    "refreshPartial": "変更は保存された可能性がありますが、カメラの状態を更新できませんでした。再試行する前に、ページを更新してください。",
    "snapshotSourceFailed": "Home Assistant が静止画を取得できませんでした。Home Assistant で、カメラの静止画URLまたはストリームのソースを確認してください。",
    "snapshotNotSupported": "このカメラには、動作するスナップショットのソースがありません。Home Assistant で静止画のプロバイダーを設定するか、ONVIF のスナップショットを使ってください。",
    "attention": "要確認",
    "available": "利用可能",
    "unavailable": "利用不可",
    "configure": "設定",
    "save": "保存",
    "close": "閉じる",
    "onvif": {
      "password": "パスワード",
      "up": "上にチルト",
      "zoom_in": "ズームイン",
      "username": "ユーザー名",
      "left": "左にパン",
      "zoom_out": "ズームアウト",
      "right": "右にパン",
      "down": "下にチルト",
      "port": "ONVIFポート",
      "add": "カメラを追加",
      "topics": "イベントトピック",
      "ptzAvailable": "PTZ利用可能",
      "profiles": "メディアプロファイル",
      "test": "接続をテスト",
      "select": "このカメラを使う",
      "ptzUnavailable": "PTZ機能なし",
      "probeReady": "接続を確認しました",
      "relink": "ONVIFカメラを再リンク",
      "discover": "ローカルのカメラを検出",
      "title": "ONVIF カメラを直接追加",
      "host": "ローカルのカメラのIPアドレス",
      "name": "表示名(任意)",
      "ptzControls": "カメラのパン、チルト、ズーム",
      "safeDefaults": "イベントのトピックは、診断専用で始まります。登録後に、アラームの入力を明示的に選んでください。",
      "clockProblem": "カメラの時計がずれているか読み取れないため、RUBISEはこのカメラの検出を無視しています。カメラの日付と時刻を設定してから、実際の検出を確認してください。",
      "haTransportGuidance": "Home Assistant で、「設定」>「デバイスとサービス」>「ONVIF」>「設定」を開いてください。Tapo C200 では、まずRTSPトランスポートをUDPにしてみてください。あるテストでは、UDPマルチキャストでも人物イベントが届きましたが、TCP/HTTPでは届きませんでした。RTSPトランスポートは映像を制御するため、アラームで使う前に、各カメラでライブの人物イベントを確認してください。"
    },
    "enable": "有効にする",
    "disable": "無効にする",
    "exclude": "除外",
    "restore": "復元",
    "forget": "削除",
    "reconcile": "機能を更新",
    "lifecycle": {
      "managed": "管理対象",
      "disabled": "無効",
      "excluded": "除外"
    },
    "zone": "ゾーン",
    "destination": {
      "diagnostics": "診断のみ",
      "ignore": "無視",
      "alert_only": "アラートのみ",
      "alarm_sensor": "アラームセンサー"
    },
    "type": {
      "motion": "モーション",
      "occupancy": "在室",
      "sound": "音",
      "tamper": "改ざん",
      "custom": "カスタム",
      "pet": "ペット",
      "person": "人物",
      "vehicle": "車両",
      "package": "荷物",
      "doorbell": "ドアベル",
      "intrusion": "侵入",
      "crying": "赤ちゃんの泣き声",
      "glass_break": "ガラス破損",
      "scene_change": "シーンの変化",
      "line_crossing": "ライン越え",
      "health_problem": "カメラの問題"
    },
    "title": "カメラ",
    "stopTest": "テストを停止",
    "alertOnly": "アラートのみ",
    "working": "処理中...",
    "openCamera": "カメラを開く",
    "name": "カメラ名",
    "destinationLabel": "RUBISE での用途",
    "add": "カメラを管理",
    "takeSnapshot": "スナップショットを撮影",
    "alarmSensors": "カメラセンサー",
    "lastDetection": "最後の検出",
    "detectionType": "検出の種類",
    "managed": "管理対象のカメラ",
    "candidates": "Home Assistant のカメラ",
    "test": "検出をテスト",
    "group": {
      "home_assistant": "Home Assistant のカメラ",
      "onvif": "ONVIF カメラ(直接)",
      "manual": "汎用 / 手動のカメラ",
      "unavailable": "利用不可 / 要修復"
    },
    "discover": "カメラを検出",
    "noMedia": "カメラエンティティなし",
    "detectionSource": "検出エンティティ",
    "snapshotLoading": "スナップショットを読み込み中",
    "addManual": "カメラのソースを追加",
    "sourceEventType": "ソースのイベントの種類",
    "onvifTopic": "ONVIFイベントのトピック",
    "keepZone": "現在のゾーンを維持",
    "detections": "検出チャンネル",
    "mapTopic": "診断として追加",
    "testObserved": "検出を観測しました",
    "addDetection": "検出ソースを追加",
    "unknownTopics": "未マッピングの ONVIF トピック",
    "snapshotAlt": "カメラのセットアップ用スナップショット",
    "saved": "カメラの設定を保存しました。",
    "identity": "固定のソースID",
    "empty": "管理対象のカメラはまだありません。",
    "cameraEntity": "Home Assistant のカメラエンティティ(任意)",
    "errors": {
      "onvif_ptz_busy": "別の PTZ 移動が進行中です。",
      "onvif_credentials_invalid": "カメラのユーザー名とパスワードを入力してください。",
      "onvif_endpoint_invalid": "有効なローカルの ONVIF ホストとポートを入力してください。",
      "onvif_connect_timeout": "ONVIF カメラが時間内に応答しませんでした。",
      "onvif_ptz_failed": "PTZコマンドに失敗しました。検出には影響しません。",
      "onvif_endpoint_already_managed": "この ONVIF エンドポイントは、すでに RUBISE が管理しています。",
      "sensor_binding_conflict": "このエンティティは、すでに別の管理対象のセンサーにバインドされています。",
      "camera_zone_required": "この検出をアラームに使う前に、ゾーンを選んでください。",
      "camera_test_already_active": "カメラの検出テストがすでに実行中です。先に停止してください。",
      "onvif_discovery_failed": "ONVIF の検出に失敗しました。カメラのアドレスを手動で入力してください。",
      "camera_detection_entity_missing": "この検出エンティティは、現在 Home Assistant で利用できません。",
      "onvif_probe_busy": "実行中のカメラ接続テストが多すぎます。しばらくしてからもう一度お試しください。",
      "onvif_ptz_unsupported": "このカメラのプロファイルは、安全な連続 PTZ 移動に対応していません。",
      "camera_detection_source_conflict": "この検出ソースは、すでに別のカメラチャンネルに割り当てられています。",
      "camera_save_failed": "カメラの設定を保存できませんでした。変更は適用されていません。",
      "onvif_discovery_unavailable": "ローカルの ONVIF 検出を利用できません。カメラのアドレスを手動で入力してください。",
      "onvif_connect_failed": "ONVIF カメラに接続できませんでした。アドレスと認証情報を確認してください。",
      "camera_event_type_required": "このイベントをアラートやアラームに使う前に、ソースのイベントの種類を正確に入力してください。",
      "onvif_already_in_home_assistant": "この ONVIF カメラは、すでに Home Assistant で設定されています。代わりに、その HA エンティティを使ってください。",
      "onvif_dependency_unavailable": "オプションの ONVIF ライブラリをインストールできませんでした。Home Assistant のカメラ検出には影響しません。",
      "onvif_ptz_stop_failed": "PTZの停止コマンドに失敗しました。カメラの位置を確認してください。デバイス側のタイムアウトで移動は止まるはずです。"
    },
    "onvifItem": "ONVIFイベントの項目(入力値そのまま。例: ishuman)",
    "snapshotPrivacy": "このセットアップ用のプレビューは、RUBISE には保存されません。",
    "error": "カメラの操作を完了できませんでした。",
    "snapshotUnavailable": "Home Assistant は、このカメラのスナップショットプロキシを提供していません。",
    "forgetConfirm": "このカメラと、保存されている直接ONVIFの認証情報をすべて削除しますか?",
    "snapshotFailed": "スナップショットのリクエストに失敗しました。カメラの検出には影響しません。",
    "noDetections": "検出ソースが設定されていません。対応する Home Assistant のエンティティを追加してください。",
    "discoveryUnavailable": "カメラの検出を利用できません。管理対象のカメラの検出は引き続き有効です。",
    "intro": "カメラの検出をアラームのセンサーやアラートとして使います。ライブ映像は Home Assistant が扱います。",
    "manualMediaNote": "映像のみのソースでは検出は得られません。アラームで使うには、バイナリセンサーまたはイベントエンティティをバインドしてください。",
    "monitor": "モニター",
    "manage": "管理",
    "previous": "前へ",
    "next": "次へ",
    "seconds": "秒",
    "off": "オフ",
    "detectedAt": "検出日時",
    "capturedAt": "取得日時",
    "refreshPreview": "静止画を更新",
    "noPreview": "プレビューはまだありません",
    "captureFailed": "取得に失敗しました",
    "eventStills": "検出時の静止画",
    "captureInterval": "自動プレビュー",
    "noEventStills": "検出時の静止画はありません",
    "captureQueued": "静止画の取得をキューに追加しました。",
    "eventStillAlt": "カメラ検出時の静止画",
    "captureOnDetection": "この検出時に静止画を取得",
    "actionsMore": "その他の操作",
    "overview": "概要",
    "diagnostics": "診断",
    "useForAlerts": "センサーアラート",
    "useForAlarm": "アラームの作動",
    "observedLive": "ライブのアクティビティを観測済み",
    "inferredType": "名前から推定した種類",
    "advertisedOnly": "利用可能ですが、まだ観測されていません",
    "addOrRepairSource": "検出ソースを追加または修復",
    "advancedSource": "ソースの詳細と手動マッピング",
    "neverObserved": "検出アクティビティの記録はまだありません",
    "motionWarning": "一般的なモーションは、虫、ペット、カメラの感度によって作動することがあります。アラームに使う前に、実際のイベントを確認してください。",
    "access": "モバイルアクセス",
    "mobileControls": "モバイルのカメラ操作",
    "mobileAccess": "このカメラを表示できる人",
    "mobileAccessModes": {
      "admin_only": "管理者のみ",
      "all": "すべてのモバイルプロフィール",
      "restricted": "選択したユーザーのみ"
    },
    "mobileAccessAllow": "許可するユーザー",
    "mobileAccessMode": "表示ポリシー",
    "mobileAccessDeny": "除外するユーザー",
    "addCatalogDetection": "カタログから追加",
    "addManualDetection": "手動で追加"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "ストレージ {used}、復旧 {recovery}、空き {free}",
      "capacityForecast": "ジャーナルの増加 {daily}/日、予備の残り日数 {days} 日(領域の回収なし)",
      "capacityWarning": "7 日以内に、ストレージがジャーナルの予備に達する可能性があります。",
      "pendingMutations": "保留中 {count} 件、推定サイズ {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "エクスポートはインポーターの制限内です。",
      "importWarning": "エクスポートがインポーターの制限に近いか超えているか、互換性が不明です。",
      "importNearLimit": "エクスポートは収まりますが、インポーターのサイズ制限に近づいています。",
      "importIncompatible": "エクスポートが、現在のインポーターの制限またはスキーマを満たしていません。",
      "importUnknown": "HTTP の制限を取得できないため、エクスポートの互換性は不明です。"
    }
  }
};
