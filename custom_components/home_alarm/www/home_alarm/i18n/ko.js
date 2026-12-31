export default {
  "meta": {
    "id": "ko",
    "label": "Korean",
    "nativeLabel": "한국어",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm 패널을 불러오지 못했습니다."
    },
    "tabs": {
      "overview": "개요",
      "users": "사용자",
      "modes": "모드",
      "zones": "구역",
      "sensors": "센서",
      "rfBridge": "RF Bridge",
      "devices": "기기",
      "recipes": "레시피",
      "esphomeManager": "ESPHome 관리자",
      "notifications": "알림",
      "sensorAlerts": "센서 알림",
      "system": "시스템",
      "mqttManager": "MQTT 관리자",
      "help": {
        "overview": "현재 경보 상태와 설정 요약입니다.",
        "users": "PIN, 역할, 자격 증명입니다.",
        "modes": "경비 모드 동작입니다.",
        "zones": "센서 그룹과 영역입니다.",
        "sensors": "관리되는 경보 센서입니다.",
        "sensorAlerts": "센서별 알림 규칙입니다.",
        "notifications": "알림 기기, 그룹, 규칙입니다.",
        "recipes": "경보 발령 시 동작과 스케줄입니다.",
        "devices": "Home Assistant 엔티티를 검색합니다.",
        "mqttManager": "MQTT 브리지와 검색입니다.",
        "rfBridge": "통합 RF 센서 페어링과 진단입니다.",
        "esphomeManager": "ESPHome 기기와 YAML 빌더입니다.",
        "system": "전역 설정입니다.",
        "alarmCard": "대시보드 경보 카드와 설정 도우미를 사용자 지정합니다.",
        "sos": "무음 강요, 긴급 호출 소스, 긴급 사건입니다."
      },
      "alarmCard": "경보 카드",
      "sos": "SOS / 강요"
    },
    "common": {
      "actions": "동작",
      "add": "추가",
      "adding": "추가 중...",
      "advancedMode": "고급 모드",
      "alarm": "경보",
      "all": "전체",
      "apply": "적용",
      "available": "사용 가능",
      "bindings": "바인딩",
      "cancel": "취소",
      "close": "닫기",
      "change": "변경",
      "clear": "지우기",
      "confirm": "확인",
      "conflict": "다른 곳에서 설정이 변경되었습니다. 저장하기 전에 새로고침하고 내용을 확인하세요.",
      "continue": "계속",
      "copy": "복사",
      "copied": "복사됨",
      "delete": "삭제",
      "disable": "비활성화",
      "diagnostics": "진단",
      "disabled": "비활성화됨",
      "duplicate": "복제",
      "edit": "편집",
      "enable": "활성화",
      "enabled": "활성화됨",
      "error": "오류",
      "export": "내보내기",
      "import": "가져오기",
      "inactive": "비활성",
      "active": "활성",
      "id": "ID",
      "language": "언어",
      "loading": "로드 중",
      "managed": "관리됨",
      "no": "아니요",
      "never": "없음",
      "none": "없음",
      "refresh": "새로고침",
      "reload": "다시 로드",
      "remove": "제거",
      "replace": "교체",
      "retry": "다시 시도",
      "reset": "초기화",
      "resetStats": "통계 초기화",
      "save": "저장",
      "saved": "저장됨",
      "saving": "저장 중...",
      "search": "검색",
      "settings": "설정",
      "showAll": "모두 보기 ({{count}})",
      "showLess": "간단히 보기",
      "unavailable": "사용할 수 없음",
      "unknown": "알 수 없음",
      "unsaved": "저장 안 됨",
      "validate": "검증",
      "yes": "예",
      "states": {
        "disarmed": "해제됨",
        "armed_home": "재택 경비",
        "armed_away": "외출 경비",
        "armed_night": "야간 경비",
        "armed_vacation": "휴가 경비",
        "armed_custom_bypass": "사용자 지정 우회 경비",
        "arming_home": "재택 경비 설정 중",
        "arming_away": "외출 경비 설정 중",
        "arming": "경비 설정 중",
        "pending": "대기 중",
        "triggered": "경보 발령",
        "sos_triggered": "SOS / 강요 발령",
        "sos_cleared": "SOS / 강요 종료"
      },
      "print": "인쇄",
      "deleteConfirm": "{{name}}을(를) 삭제할까요?",
      "help": "도움말",
      "enabledLabel": "활성화됨",
      "disabledLabel": "비활성화됨",
      "typeToConfirm": "확인하려면 문구를 입력하세요",
      "ok": "확인",
      "hide": "숨기기"
    },
    "errors": {
      "unexpected": "예기치 않은 오류가 발생했습니다",
      "loadConfig": "설정을 불러오지 못했습니다",
      "panelSectionFailed": "패널 섹션을 불러오지 못했습니다",
      "saveFailed": "저장 실패",
      "adminPinRequired": "이 변경에는 관리자 PIN이 필요합니다",
      "reloadFailed": "다시 로드 실패",
      "actionFailed": "동작 실패",
      "sectionFailedToLoad": "패널 섹션을 불러오지 못했습니다",
      "sectionFailedToRender": "패널 섹션을 렌더링하지 못했습니다",
      "configReloadFailed": "설정 다시 로드 실패",
      "retry": "다시 시도",
      "reloadPanel": "패널 다시 로드",
      "resumeRecovered": "브라우저가 다시 활성화된 후 패널이 복구되었습니다",
      "activeTabUnavailable": "활성 섹션을 더 이상 사용할 수 없습니다",
      "adminPinTitle": "관리자 PIN으로 확인",
      "admin_pin_required": "이 변경에는 관리자 PIN이 필요합니다",
      "transitionRecovered": {
        "title": "경보 전환이 복구되었습니다",
        "message": "이전 경비 설정 작업이 완료되지 않아 경보가 해제됨 상태로 돌아갔습니다."
      },
      "adminPinNotEntered": "저장되지 않았습니다. 이 변경에는 관리자 PIN이 필요합니다.",
      "adminPinWrong": "저장되지 않았습니다. 관리자 PIN이 틀렸습니다.",
      "door_side_unknown": "RUBISE가 문 신호를 명확히 듣지 못했습니다. 문을 한 번 열거나 닫은 뒤 다시 답하세요.",
      "integrated_rf_bridge_disabled": "RF Bridge가 꺼져 있습니다. RF Bridge 설정에서 켜세요.",
      "notifications_disabled": "알림이 꺼져 있습니다. 알림에서 켜세요.",
      "notification_device_disabled": "이 기기는 아직 RUBISE 알림을 받지 않습니다. 먼저 활성화하세요.",
      "no_enabled_notification_targets": "알림이 활성화된 기기가 아직 없습니다.",
      "pin_already_in_use": "이미 사용 중인 PIN입니다. 다른 PIN을 선택하세요.",
      "invalid_pin_format": "PIN은 4~10자리 숫자입니다."
    },
    "overview": {
      "currentState": "현재 상태",
      "armDisarm": "경비 설정 / 해제",
      "dashboards": "대시보드",
      "enterPin": "PIN 입력",
      "pinRequired": "PIN 필요",
      "submit": "제출",
      "cancelAction": "취소",
      "noActiveZones": "활성 구역 없음",
      "sensorsOnline": "온라인 센서",
      "zonesCovered": "보호되는 구역",
      "recentActivity": "최근 활동",
      "cards": {
        "notificationTargets": "알림 대상",
        "sensorSummary": "센서 요약",
        "systemSetup": "시스템 설정",
        "automationSummary": "자동화 요약",
        "companionTargets": "Companion 알림 대상",
        "cameras": "관리되는 카메라"
      },
      "metrics": {
        "enabled": "활성화됨",
        "available": "사용 가능",
        "unavailable": "사용할 수 없음",
        "total": "전체",
        "managed": "관리됨",
        "known": "알려진",
        "alerts": "알림",
        "armModes": "경비 모드",
        "visibleZones": "표시되는 구역",
        "admins": "관리자",
        "otherUsers": "기타 사용자",
        "alarmActions": "경보 동작",
        "inputAdapters": "입력 어댑터",
        "schedules": "스케줄",
        "targets": "대상",
        "alertRules": "알림 규칙",
        "users": "사용자",
        "reactions": "반응",
        "actionSchedules": "동작 스케줄",
        "vacationSchedules": "휴가 스케줄",
        "alarmSchedules": "경보 스케줄",
        "paired": "페어링됨",
        "warnings": "경고",
        "bursts": "버스트",
        "runtime": "런타임",
        "devices": "기기",
        "panels": "패널"
      },
      "status": {
        "allTargetsReachable": "활성화된 모든 대상에 연결 가능",
        "noEnabledTargets": "활성화된 알림 대상 없음",
        "noActiveSensorAlerts": "활성 센서 알림 없음",
        "historyPanelEnabled": "기록 패널 활성화됨",
        "historyPanelDisabled": "기록 패널 비활성화됨",
        "noAutomationRecipes": "설정된 자동화 레시피 없음",
        "moreUnavailable": "사용 불가 {{count}}개 더",
        "armModesEnabled": "경비 모드 {{count}}개 활성화됨",
        "usersGuests": "사용자 {{users}}명, 게스트 {{guests}}명",
        "reactionsSchedules": "반응 {{reactions}}개, 스케줄 {{schedules}}개",
        "targetsCount": "대상 {{count}}개",
        "knownSensorsCount": "알려진 센서 {{count}}개",
        "sensorAlertsCount": "센서 알림 {{count}}개",
        "actionTargetsCount": "동작 대상 {{count}}개",
        "armModesEnabled_one": "경비 모드 {{count}}개 활성화됨"
      },
      "hero": {
        "title": "현재 경보 상태",
        "description": "개요는 상태 확인과 이동을 위한 대시보드입니다. 경비 설정/해제 컨트롤은 스마트 경보 카드를 사용하세요.",
        "ready": "준비됨",
        "protected": "보호 중",
        "pending": "경비 설정 중 또는 대기 중",
        "triggered": "경보 발령됨",
        "triggeredBy": "{{sensor}}에 의해 발령됨",
        "exitDelay": "퇴실 지연: {{seconds}}초",
        "entryDelay": "진입 지연: {{seconds}}초",
        "waiting": "업데이트 대기 중",
        "lastActivity": "마지막 활동: {{sensor}} · {{time}}",
        "noActivity": "최근 센서 활동 없음"
      },
      "actions": {
        "openAlarmCard": "경보 카드 열기",
        "openHistory": "기록 열기",
        "enableHistory": "기록 사용",
        "openNotifications": "알림 열기",
        "openSensors": "센서 열기",
        "openSensorAlerts": "센서 알림 열기",
        "openSystem": "시스템 열기",
        "openUsers": "사용자 열기",
        "openRecipes": "레시피 열기",
        "openRfBridge": "RF Bridge 열기",
        "openEspHome": "ESPHome 관리자 열기"
      },
      "tones": {
        "ok": "정상",
        "info": "정보",
        "warn": "확인 필요",
        "critical": "심각",
        "neutral": "상태"
      },
      "health": {
        "title": "시스템 상태",
        "description": "RUBISE Home Alarm의 주요 하위 시스템을 간단히 보여주는 상태 카드입니다.",
        "notifications": {
          "title": "알림 대상",
          "ok": "활성화된 모든 대상에 연결 가능",
          "unavailable": "사용할 수 없는 대상 {{count}}개",
          "disabled": "알림 비활성화됨"
        },
        "sensors": {
          "title": "센서 요약",
          "ok": "보고된 활성 센서 없음",
          "active": "활성 센서 {{count}}개"
        },
        "system": {
          "title": "시스템 설정",
          "ok": "핵심 설정이 준비된 것으로 보입니다",
          "historyOff": "기록 패널 비활성화됨"
        },
        "automation": {
          "title": "자동화 요약",
          "summary": "반응 {{reactions}}개 · 스케줄 {{schedules}}개",
          "invalid": "잘못된 스케줄 {{count}}개"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "런타임 활성",
          "enabled": "활성화됨, 활동 대기 중",
          "disabled": "통합 RF Bridge 비활성화됨"
        },
        "esphome": {
          "title": "ESPHome 관리자",
          "summary": "관리 기기 {{count}}개",
          "empty": "관리 기기 없음"
        }
      },
      "attention": {
        "title": "확인 필요",
        "description": "이유와 영향이 분명한, 조치가 필요한 항목입니다.",
        "notificationsDisabled": {
          "title": "알림이 비활성화되어 있습니다",
          "description": "RUBISE가 알림을 전달하지 않도록 설정되어 있습니다.",
          "reason": "전역 알림 스위치가 꺼져 있습니다.",
          "impact": "경보, SOS, 센서 알림 이벤트는 기록될 수 있지만 설정된 대상으로는 아무에게도 알림이 가지 않습니다."
        },
        "noNotificationTargets": {
          "title": "설정된 알림 대상이 없습니다",
          "description": "알림을 전달할 대상이 없습니다.",
          "reason": "모바일 앱, notify 서비스 또는 사용자 지정 이벤트 대상이 설정되어 있지 않습니다.",
          "impact": "알림이 활성화되어 있어도 RUBISE는 경보나 센서 알림 메시지를 보낼 곳이 없습니다."
        },
        "notificationUnavailable": {
          "title": "사용할 수 없는 알림 대상 {{count}}개",
          "description": "활성화된 알림 대상 중 하나 이상에 현재 연결할 수 없습니다.",
          "reason": "활성화된 대상 {{count}}개가 사용 불가 또는 가용성 정보 없음으로 보고되고 있습니다.",
          "impact": "중요한 경보 또는 센서 알림이 의도한 모든 기기나 서비스에 전달되지 않을 수 있습니다."
        },
        "noManagedSensors": {
          "title": "관리되는 경보 센서 없음",
          "description": "경보가 평가할 관리 센서 목록이 없습니다.",
          "reason": "설정된 RUBISE 관리 센서가 없습니다.",
          "impact": "센서를 추가하고 지정하기 전에는 구역과 경보 모드가 집을 보호할 수 없습니다."
        },
        "activeSensors": {
          "title": "활성 센서 {{count}}개",
          "description": "경보 상태에서 관련이 있는 동안 센서가 활성 상태입니다.",
          "reason": "경보가 경비 중, 경비 설정 중, 대기 중 또는 발령 상태이며 센서 {{count}}개가 활성 상태입니다.",
          "impact": "열려 있거나 활성 상태인 센서는 준비 상태, 진입/퇴실 지연 또는 현재 발령 상황에 영향을 줄 수 있습니다."
        },
        "sensorAlertsDisabled": {
          "title": "센서 알림이 설정되었지만 비활성화되어 있습니다",
          "description": "무음 재실 알림이 설정되어 있지만 작동하지 않습니다.",
          "reason": "센서 알림 기능이 비활성화된 상태에서 센서 알림 규칙 {{count}}개가 있습니다.",
          "impact": "주 경보에는 영향이 없지만, 해당 알림 전용 규칙은 일치하는 센서나 구역이 활성화되어도 알림을 보내지 않습니다."
        },
        "historyDisabled": {
          "title": "기록 패널 비활성화됨",
          "description": "상세 기본 기록 패널이 등록되어 있지 않습니다.",
          "reason": "경보 기록 패널 설정이 꺼져 있습니다.",
          "impact": "개요에서는 최근 활동 요약을 간단히 볼 수 있지만, 상세 타임라인, 다시 보기, 히트맵, 내보내기는 사이드바에서 사용할 수 없습니다."
        },
        "noAdmins": {
          "title": "설정된 관리자 사용자 없음",
          "description": "현재 관리자 역할을 가진 RUBISE 사용자가 없습니다.",
          "reason": "사용자 목록에 관리자 역할 사용자가 한 명도 없습니다.",
          "impact": "관리자 권한이 필요한 동작에는 관리자 계정이 필요하므로, 관리 및 복구 작업이 불분명해질 수 있습니다."
        },
        "invalidSchedules": {
          "title": "잘못된 스케줄 {{count}}개",
          "description": "일부 레시피 스케줄을 스케줄러가 등록하지 못했습니다.",
          "reason": "스케줄 {{count}}개의 시간, 요일, 동작 또는 안전 설정이 올바르지 않습니다.",
          "impact": "설정이 수정될 때까지 해당 스케줄은 실행되지 않습니다."
        },
        "noNextRun": {
          "title": "다음 실행이 없는 스케줄 {{count}}개",
          "description": "활성화된 일부 스케줄이 현재 다시 실행될 예정이 아닙니다.",
          "reason": "스케줄 {{count}}개가 활성화되어 있지만 이후 실행 시간이 없습니다.",
          "impact": "의도적으로 범위를 벗어난 스케줄일 수도 있고, 요일, 시간, 동작 또는 모드 제한을 조정해야 할 수도 있습니다."
        },
        "rfBridgeDisabled": {
          "title": "페어링된 센서가 있는데 RF Bridge가 비활성화되어 있습니다",
          "description": "페어링된 RF 센서가 있지만 통합 RF Bridge 런타임이 꺼져 있습니다.",
          "reason": "통합 RF 수신이 비활성화된 상태에서 RF Bridge에 페어링된 센서가 저장되어 있습니다.",
          "impact": "저장된 RF 센서 정의는 유지되지만 실시간 RF 활동은 통합 브리지를 통해 처리되지 않습니다."
        },
        "rfWarnings": {
          "title": "RF Bridge 경고 {{count}}개",
          "description": "RF Bridge 진단에서 검토가 필요할 수 있는 경고 그룹이 발견되었습니다.",
          "reason": "현재 RF Bridge 경고 그룹 {{count}}개가 보고되고 있습니다.",
          "impact": "일부 RF 센서에 매핑, 인식, 억제 또는 발령 가능 여부와 관련된 문제가 있을 수 있습니다."
        },
        "esphomeWarnings": {
          "title": "ESPHome 경고 {{count}}개",
          "description": "ESPHome 관리자에 생성된 경고 또는 기기 수준 경고가 있습니다.",
          "reason": "현재 ESPHome 경고 {{count}}개가 보고되고 있습니다.",
          "impact": "생성된 패널이나 관리 모듈이 계속 작동할 수도 있지만, 사용하기 전에 설정을 검토해야 합니다."
        },
        "labels": {
          "reason": "이유:",
          "impact": "중요한 이유:"
        },
        "dismiss": "닫기",
        "dismissAria": "{{title}} 닫기",
        "showDismissed": "닫은 항목 표시 ({{count}})",
        "dismissedDescription": "현재 알림이 닫혀 있습니다. 관련 상태가 변경되면 다시 표시됩니다.",
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" 알림을 받는 사람이 없습니다",
          "description": "이 알림은 켜져 있지만, 어느 그룹에도 활성화된 휴대폰이나 대상이 없습니다.",
          "reason": "이 규칙의 모든 그룹이 비어 있거나, 기기가 비활성화되었거나 관리자에게 지정되지 않았습니다.",
          "impact": "이런 경우 RUBISE는 이를 기록하지만 아무도 알림을 받지 못합니다. 그룹에 기기를 추가하거나 다른 그룹을 선택하세요."
        }
      },
      "registry": {
        "description": "공유 백엔드 점검에 따른 현재 운영 상태입니다. 정상적인 선택 시스템은 간단히 표시됩니다.",
        "openConfiguration": "설정 검토",
        "healthySystems": "정상 시스템 ({{count}})",
        "loading": "시스템 상태를 불러오는 중입니다.",
        "states": {
          "healthy": "정상",
          "informational": "정보",
          "degraded": "확인 필요",
          "critical": "심각",
          "unknown": "알 수 없음",
          "disabled": "비활성화됨",
          "not_configured": "설정되지 않음"
        },
        "categories": {
          "core_protection": "핵심 보호",
          "communications": "통신",
          "automation": "자동화",
          "integrity": "무결성 및 유지보수"
        },
        "providers": {
          "alarm_runtime": "경보 런타임",
          "protection_coverage": "보호 범위",
          "sensors": "센서",
          "credentials_access": "자격 증명 및 접근",
          "notifications": "알림 전달",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "레시피 및 스케줄",
          "sensor_alerts": "센서 알림",
          "storage": "저장소 상태",
          "backup_recovery": "백업 및 복구",
          "sos_duress": "SOS / 강요",
          "capability_registry": "경보 동작",
          "guided_test": "경보 안내 테스트",
          "phone_departure": "휴대폰 이탈",
          "history_retention": "기록 보존",
          "configuration_sync": "설정 동기화",
          "cameras": "카메라"
        },
        "summary": {
          "sos": "SOS 사건 진행 중: {{active}}",
          "phoneDeparture": "스마트 경비 규칙 {{rules}}개, 위치 프로필 {{profiles}}개",
          "capabilities": "등록된 대상 {{targets}}개, 사용 불가 {{unavailable}}개",
          "sync": "설정 리비전 {{revision}}이(가) 동기화되었습니다",
          "history": "기록 보존: {{days}}일",
          "guidedTest": "안내 테스트 상태: {{status}}",
          "alarmRuntime": "현재 상태: {{state}}",
          "protection": "활성화된 모드 {{modes}}개가 센서 {{sensors}}개를 보호합니다",
          "sensors": "활성화 {{enabled}}개, 사용 불가 {{unavailable}}개",
          "notifications": "활성화된 대상 {{eligible}}개 중 {{available}}개에 연결 가능",
          "mqtt": "활성 구독 {{subscriptions}}개",
          "rfBridge": "페어링된 센서 {{paired}}개, 런타임 활성: {{runtime}}",
          "esphome": "활성화된 기기 {{enabled}}개, 사용 불가 {{unavailable}}개, 실시간 상태 대기 {{unknown}}개",
          "recipes": "활성 자동화 {{active}}개, 잘못됨 {{invalid}}개",
          "sensorAlerts": "규칙 {{rules}}개, 일시 중단 {{suspended}}개",
          "storage": "표준 저장소 쓰기를 모니터링하고 있습니다",
          "backup": "사용 가능한 복구 스냅샷 {{snapshots}}개",
          "checkFailed": "이 상태 점검을 완료하지 못했습니다",
          "unknown": "현재 상태를 알 수 없습니다",
          "access": "사용자 {{users}}명, 관리자 {{admins}}명",
          "cameras": "사용 중인 카메라 감지 {{enabled}}개, 사용 불가 {{unavailable}}개",
          "sosClear": "활성 SOS 사건 없음 · 전달 대상: {{targets}}",
          "sosActive": "SOS 사건 진행 중 · 전달 대상: {{targets}}",
          "rfBridgeRunning": "수신기 실행 중 · 페어링된 센서: {{paired}}",
          "rfBridgeStopped": "수신기 중지됨 · 페어링된 센서: {{paired}}"
        },
        "metrics": {
          "needs_review": "검토 필요",
          "active_incident": "활성 사건",
          "delivery_targets": "전달 대상",
          "profiles": "프로필",
          "targets": "대상",
          "revision": "리비전",
          "retention_days": "보존 일수",
          "active_session": "활성 세션",
          "state": "상태",
          "transition": "전환",
          "enabled_modes": "활성화된 모드",
          "protected_sensors": "보호되는 센서",
          "zones": "구역",
          "enabled": "활성화됨",
          "unavailable": "사용할 수 없음",
          "active": "활성",
          "users": "사용자",
          "admins": "관리자",
          "reachable": "연결 가능",
          "needs_attention": "확인 필요",
          "unknown": "알 수 없음",
          "subscriptions": "구독",
          "available": "사용 가능",
          "paired": "페어링됨",
          "runtime": "런타임",
          "warnings": "경고",
          "invalid": "잘못됨",
          "rules": "규칙",
          "suspended": "일시 중단됨",
          "write_failures": "쓰기 실패",
          "blocked": "차단된 쓰기",
          "recovery_snapshots": "복구 스냅샷",
          "history_pending": "저장 대기 중인 기록",
          "oldest_unsaved_seconds": "가장 오래된 미저장 변경",
          "unmerged_bytes": "아직 병합되지 않은 기록",
          "merge_failures": "병합 실패",
          "cleanup_backlog": "정리 대기 건수",
          "rf_pending": "저장 대기 중인 RF 학습",
          "rf_unmerged_bytes": "아직 병합되지 않은 RF 학습",
          "rf_commit_ms": "마지막 RF 저장 시간",
          "rf_cleanup_backlog": "RF 정리 대기 건수",
          "pending_mutation_estimated_bytes": "미저장 변경 크기",
          "pending_mutation_count": "미저장 변경",
          "capacity_warning": "디스크 공간 부족",
          "capacity_available": "디스크 점검 정상 작동",
          "recovery_archive_bytes": "복구 아카이브 크기"
        },
        "issues": {
          "guidedTest": {
            "title": "최근 안내 테스트에 검토가 필요합니다",
            "description": "테스트 항목 {{count}}개가 실패했거나 관리자 검토가 필요합니다.",
            "impact": "해당 테스트 항목이 해결되기 전에는 보호가 완전히 검증된 것으로 간주하면 안 됩니다.",
            "description_one": "테스트 항목 {{count}}개가 실패했거나 관리자 검토가 필요합니다."
          },
          "alarmUnavailable": {
            "title": "경보 런타임을 사용할 수 없습니다",
            "description": "기본 경보 엔티티가 현재 로드되어 있지 않습니다.",
            "impact": "런타임이 복구되기 전에는 경보 상태와 안전 동작을 신뢰할 수 없습니다."
          },
          "transition": {
            "title": "경보 전환 검토 필요",
            "description": "전환 진단에서 일관되지 않거나 실패한 워치독 상태가 보고되었습니다.",
            "impact": "진입 또는 퇴실 지연이 예상대로 완료되지 않을 수 있습니다."
          },
          "noModes": {
            "title": "활성화된 경보 모드 없음",
            "description": "모든 경보 모드가 비활성화되어 있어 경비를 설정할 수 없습니다.",
            "impact": "사용할 수 있는 경비 보호 모드가 없습니다."
          },
          "sensorsUnavailable": {
            "title": "활성화된 센서 {{count}}개를 사용할 수 없습니다",
            "description": "설정된 보호 센서가 Home Assistant에 없거나 사용할 수 없습니다.",
            "impact": "영향을 받는 구역은 침입 활동을 보고하지 못할 수 있습니다.",
            "title_one": "활성화된 센서 {{count}}개를 사용할 수 없습니다"
          },
          "notificationTarget": {
            "title": "알림 대상 확인 필요",
            "description": "활성화된 대상을 현재 사용할 수 없습니다({{reason}}).",
            "impact": "이 대상으로 전달되는 경보 또는 SOS 메시지가 도착하지 않을 수 있습니다."
          },
          "mqtt": {
            "title": "MQTT가 활성화되어 있지만 사용할 수 없습니다",
            "description": "MQTT 브리지가 현재 Home Assistant의 MQTT 통합을 사용할 수 없습니다.",
            "impact": "설정된 MQTT 입력과 출력의 업데이트가 중단될 수 있습니다."
          },
          "rfRuntime": {
            "title": "RF Bridge 런타임이 비활성 상태입니다",
            "description": "통합 RF Bridge가 활성화되어 있지만 활성 런타임이 없습니다.",
            "impact": "페어링된 RF 센서 활동이 경보에 전달되지 않을 수 있습니다."
          },
          "esphome": {
            "title": "{{name}}을(를) 사용할 수 없습니다",
            "description": "RUBISE가 이 기기의 작동을 확인할 수 없습니다. 작동하는 기기는 1분에 한 번 이상 RUBISE를 호출하지만 최근에는 호출이 없었습니다. Home Assistant에는 여전히 사용 가능으로 표시될 수 있습니다.",
            "impact": "이 패널이나 모듈이 경보 업데이트를 받거나 보내지 못할 수 있습니다."
          },
          "sensorAlerts": {
            "title": "센서 알림 규칙 수동 복구 필요",
            "description": "규칙 {{count}}개가 자동으로 복원할 수 없는 알림 의존성을 잃었습니다.",
            "impact": "대상을 검토하기 전에는 해당 규칙이 알림을 전달하지 않습니다.",
            "description_one": "규칙 {{count}}개가 자동으로 복원할 수 없는 알림 의존성을 잃었습니다."
          },
          "sensorAlertsSuspended": {
            "title": "센서 알림 규칙이 일시 중단되었습니다",
            "description": "규칙 {{count}}개가 제거된 알림 기기를 기다리고 있습니다.",
            "impact": "해당 규칙은 안전하게 유지되지만, 사용할 수 있는 경로가 돌아올 때까지 전달할 수 없습니다.",
            "description_one": "규칙 {{count}}개가 제거된 알림 기기를 기다리고 있습니다."
          },
          "storage": {
            "title": "표준 저장소 쓰기가 실패하고 있습니다",
            "description": "RUBISE가 연속 {{count}}회의 저장소 쓰기 실패를 감지했습니다.",
            "impact": "설정 변경 내용이 다시 시작 후 유지되지 않을 수 있습니다. 저장소 상태를 즉시 검토하세요."
          },
          "backup": {
            "title": "백업 복구 실패",
            "description": "최근 복원 저널에서 복구 또는 롤백 실패가 보고되었습니다.",
            "impact": "다른 복원을 하기 전에 설정 무결성을 검토해야 합니다."
          },
          "checkFailed": {
            "title": "시스템 상태 점검 실패",
            "description": "하위 시스템 하나가 현재 상태를 계산하지 못했습니다.",
            "impact": "다른 상태 결과는 유효하지만 이 하위 시스템의 상태는 알 수 없습니다."
          },
          "history": {
            "title": "기록 보존 설정이 잘못되었습니다",
            "description": "경보 기록이 활성화되어 있지만 보존 기간이 올바르지 않습니다.",
            "impact": "설정이 수정되기 전에는 기록 정리나 보존이 예측 가능하게 작동하지 않습니다."
          },
          "sos": {
            "title": "SOS 알림 경로 없음",
            "impact": "알림 경로가 복원되기 전에는 긴급 메시지를 전달할 수 없습니다.",
            "description": "SOS 또는 강요 사건이 진행 중이지만 사용할 수 있는 활성화된 알림 대상이 없습니다."
          },
          "capabilities": {
            "title": "경보 동작 대상 검토 필요",
            "description": "활성화된 동작 대상 {{count}}개를 명시적으로 사용할 수 없습니다.",
            "impact": "해당 대상을 사용하는 레시피나 컨트롤이 완료되지 않을 수 있습니다."
          },
          "phoneDeparture": {
            "title": "휴대폰 이탈 프로필 검토 필요",
            "description": "스마트 경비 또는 위치 프로필 {{count}}개에 잘못된 의존성이 있습니다.",
            "impact": "해당 프로필이 수정되기 전에는 이탈 기반 경비 설정이 실행되지 않을 수 있습니다."
          },
          "cameraDetection": {
            "title": "카메라 감지 입력 {{count}}개를 사용할 수 없습니다",
            "impact": "영향을 받는 카메라 경보 또는 알림 채널은 새 감지를 보고할 수 없습니다.",
            "description": "설정된 카메라 감지 엔티티가 Home Assistant에 없거나 사용할 수 없습니다."
          },
          "noProtectingSensors": {
            "title": "집을 보호하는 센서가 없습니다",
            "description": "센서는 있지만 활성화된 경비 모드에서 사용하지 않습니다.",
            "impact": "센서가 있는 구역을 감시하는 모드가 없으면 경비를 설정해도 아무것도 감지하지 못합니다."
          },
          "sensorAlertsNoPhone": {
            "description": "알릴 사람이 없는 알림 규칙: {{count}}개."
          },
          "esphomeFirmware": {
            "title": "{{name}}에 새 펌웨어가 필요합니다",
            "description": "이 기기의 펌웨어가 이 RUBISE 버전에 비해 너무 오래되어 기기가 보내는 내용이 전혀 도착하지 않습니다. RUBISE 패널에서 ESPHome 관리자를 열고 기기의 파일을 다시 생성한 다음 플래시하세요.",
            "impact": "그때까지 키패드나 리더로 경비를 설정하거나 해제할 수 없고, 릴레이는 433 MHz 센서 신호를 전달하지 않습니다."
          },
          "esphomeRfSensors": {
            "title": "433 MHz 센서가 이전 상태를 표시할 수 있습니다",
            "description": "작동이 확인된 릴레이가 없어 RUBISE가 433 MHz 센서({{count}})의 신호를 받지 못합니다. 각 센서는 마지막 상태를 계속 표시합니다.",
            "impact": "열린 문이 닫힌 것으로 표시될 수 있으며, 이 센서들은 경보를 울릴 수 없습니다."
          }
        },
        "details": "상세 ({{count}})",
        "noConfigured": "설정된 시스템 없음"
      },
      "activity": {
        "title": "최근 활동",
        "description": "최근 센서 활동을 간단히 보여줍니다. 전체 이벤트 로그는 기록에서 확인하세요.",
        "empty": "아직 최근 활동이 없습니다.",
        "unknownTime": "시간 알 수 없음",
        "justNow": "방금",
        "minutesAgo": "{{count}}분 전",
        "hoursAgo": "{{count}}시간 전"
      },
      "quickActions": {
        "title": "빠른 작업",
        "description": "알맞은 설정 또는 관리 영역으로 이동합니다.",
        "sensors": "센서",
        "sensorAlerts": "센서 알림",
        "notifications": "알림",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 관리자",
        "recipes": "레시피",
        "alarmCard": "경보 카드",
        "history": "기록",
        "guidedTest": "경보 안내 테스트 실행"
      }
    },
    "users": {
      "title": "사용자",
      "addUser": "사용자 추가",
      "editUser": "사용자 편집",
      "name": "이름",
      "role": "역할",
      "pin": "PIN",
      "adminPin": "관리자 PIN",
      "adminPinAddHelp": "사용자를 추가하려면 필요합니다",
      "accountEnabled": "계정 활성화",
      "noUsers": "설정된 사용자 없음",
      "credentials": "자격 증명",
      "credentialEnrollment": "자격 증명 등록",
      "pinLockout": "PIN 잠금",
      "sosDuressMode": "SOS / 강요 모드",
      "sosSources": "SOS 소스",
      "rfidTags": "RFID 태그",
      "fingerprints": "지문",
      "roles": {
        "admin": "관리자",
        "user": "사용자",
        "guest": "게스트"
      },
      "errors": {
        "adminPinRequiredAdd": "사용자를 추가하려면 관리자 PIN이 필요합니다",
        "nameRequired": "이름은 필수입니다",
        "pinRequired": "PIN은 필수입니다",
        "pinMin4": "PIN은 4자리 이상이어야 합니다",
        "addFailed": "사용자를 추가하지 못했습니다",
        "saveFailed": "사용자를 저장하지 못했습니다",
        "currentAdminPinRequired": "현재 관리자 PIN이 필요합니다",
        "newPinRequired": "새 PIN은 필수입니다",
        "pinsDoNotMatch": "PIN이 일치하지 않습니다",
        "changePinFailed": "PIN을 변경하지 못했습니다",
        "adminPinRequiredRemove": "사용자를 제거하려면 관리자 PIN이 필요합니다",
        "removeFailed": "사용자를 제거하지 못했습니다",
        "lockoutMaxFailures": "최대 실패 횟수는 1에서 50 사이여야 합니다",
        "lockoutInitial": "최초 잠금 시간은 1초에서 86400초 사이여야 합니다",
        "lockoutMultiplier": "배수는 1에서 100 사이여야 합니다",
        "confirmDefaultSosPin": "SOS를 활성화하기 전에 기본 SOS PIN을 확인하세요",
        "adminPinRequired": "관리자 PIN이 필요합니다",
        "sosPinMin6": "SOS PIN은 6자리 이상이어야 합니다",
        "pickManagedSensor": "먼저 관리 센서를 선택하세요",
        "managedSensorNotFound": "관리 센서를 찾을 수 없습니다",
        "selectManagedPanel": "관리되는 경보 패널을 선택하세요",
        "credentialStartFailed": "등록을 시작하지 못했습니다",
        "credentialUpdateFailed": "자격 증명을 업데이트하지 못했습니다",
        "credentialRemoveFailed": "자격 증명을 제거하지 못했습니다",
        "credentialCancelFailed": "등록을 취소하지 못했습니다",
        "fingerprint_slot_in_use": "이제 다른 지문이 이 슬롯을 사용합니다. 이 지문을 삭제하고 손가락을 다시 등록하세요.",
        "enrollment_active": "다른 등록이 아직 진행 중입니다. 먼저 취소하거나 끝날 때까지 기다리세요."
      },
      "lockout": {
        "enable": "잠금 활성화",
        "enableHelp": "PIN을 반복해서 틀리면 접근을 잠급니다",
        "logFailedAttempts": "실패한 시도 기록",
        "logFailedAttemptsHelp": "틀린 PIN을 활동 기록에 모두 남깁니다",
        "maxFailures": "잠금까지 최대 실패 횟수",
        "maxFailuresHelp": "첫 번째 잠금을 일으키는 연속된 잘못된 PIN 횟수입니다",
        "initialDuration": "최초 잠금 시간",
        "initialDurationHelp": "첫 번째 잠금이 유지되는 시간입니다",
        "escalationMultiplier": "증가 배수",
        "escalationMultiplierHelp": "이후의 잠금은 이 배수만큼 더 오래 지속됩니다",
        "units": {
          "failures": "회 실패",
          "seconds": "초",
          "multiplier": "배"
        }
      },
      "sos": {
        "warning": "SOS 소스는 긴급 전용 입력이어야 합니다. 여기에서 관리 센서를 사용하면 숨겨진 SOS 구역으로 이동되고 모든 일반 경보 모드에서 제외됩니다.",
        "activeIncident": "활성 사건: {{time}}의 {{type}}",
        "noActiveIncident": "활성 SOS 사건 없음",
        "enable": "SOS / 강요 모드 활성화",
        "enableHelp": "강요 PIN과 설정된 소스가 SOS 사건을 만들 수 있게 합니다",
        "confirmDefaultPin": "기본 SOS PIN 확인",
        "confirmDefaultPinHelp": "긴급 PIN이 아직 기본값을 사용 중일 때 활성화하기 전에 필요합니다.",
        "enablePin": "SOS PIN 활성화",
        "enablePinHelp": "경비 설정 및 해제 동작에 전용 SOS PIN을 인식합니다",
        "allowDuringLockout": "잠금 중 허용",
        "allowDuringLockoutHelp": "PIN 잠금 중에도 SOS PIN과 강요 PIN을 사용할 수 있게 합니다. PIN을 3번 틀리면 잠금이 끝날 때까지 모든 PIN이 차단됩니다.",
        "pinBehavior": "PIN 동작",
        "pinBehaviorHelp": "무음 해제는 강제로 해제당하는 상황을 위한 것입니다",
        "sourceBehavior": "소스 동작",
        "sourceBehaviorHelp": "독립형 SOS는 경보 상태를 변경하지 않습니다",
        "silentDisarm": "무음 해제",
        "standaloneSos": "독립형 SOS",
        "logIncidents": "SOS 사건 기록",
        "logIncidentsHelp": "관리자 전용 SOS 감사 로그에 항목을 저장합니다",
        "requireAdminClear": "종료하려면 관리자 PIN 필요",
        "requireAdminClearHelp": "활성화하면 사건을 종료할 때 관리자 PIN이 필요합니다",
        "notifyGroupsHelp": "sos_triggered 알림 규칙의 대상",
        "notifyDevices": "알림 기기",
        "notifyDevicesHelp": "sos_triggered 알림 규칙의 직접 기기 대상",
        "noEnabledDevices": "활성화된 기기 없음",
        "noSources": "설정된 SOS 소스 없음",
        "sourceMetaManaged": "관리 센서 {{id}} - {{summary}}",
        "sourceMetaLegacy": "레거시 소스",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "SOS PIN 변경",
        "addSource": "소스 추가",
        "changePinTitle": "SOS PIN 변경",
        "newPin": "새 SOS PIN",
        "confirmPin": "SOS PIN 확인",
        "pinMinHelp": "최소 6자리",
        "clearIncidentTitle": "SOS 사건 종료",
        "clearWarning": "SOS를 종료하면 활성 사건이 확인 처리됩니다.",
        "clearAdminDisabled": "종료 작업에는 관리자 PIN 요구가 비활성화되어 있습니다.",
        "clearPolicyTitle": "종료 정책",
        "clearPolicyWarning": "이 설정을 변경하려면 관리자 PIN이 필요합니다.",
        "addSourceTitle": "SOS 소스 추가",
        "editSourceTitle": "SOS 소스 편집",
        "sourceDialogWarning": "SOS 소스는 먼저 센서 또는 기기 탭에서 관리 센서로 추가해야 합니다. 여기서 긴급 전용 센서를 선택하세요. 해당 센서는 일반 구역에서 제거되고 숨겨진 SOS 구역에 배치됩니다.",
        "sourceDialogHelp": "RF Bridge 이벤트, HA 엔티티 바인딩, 외부 이벤트 소스 또는 수동/사용자 지정 센서 주입이 이 관리 센서로 확인되기만 하면, 선택한 센서가 SOS를 발령할 수 있습니다.",
        "pickManagedSensor": "관리 센서 소스 선택...",
        "noManagedSensors": "사용할 수 있는 관리 센서가 없습니다. 센서 또는 기기에서 먼저 긴급 입력을 추가한 다음 여기로 돌아오세요.",
        "supportedThrough": "지원 경로: {{summary}}",
        "movedToTab": "SOS와 강요 동작은 이제 SOS / 강요 탭에서 설정합니다. 사용자 자격 증명은 여기에 남아 있으며, 긴급 동작, 소스, 사건 도구는 전용 워크플로에 있습니다.",
        "openSosTab": "SOS / 강요 열기"
      },
      "dialogs": {
        "changePinTitle": "PIN 변경 - {{name}}",
        "currentAdminPin": "현재 관리자 PIN",
        "newPin": "새 PIN",
        "confirmNewPin": "새 PIN 확인",
        "removeUserTitle": "사용자 제거 - {{name}}",
        "removeUserWarning": "{{name}}을(를) 시스템에서 영구적으로 제거합니다. 이후 활동 로그 항목에는 이 사용자의 이름이 더 이상 표시되지 않습니다. 기록을 그대로 유지하면서 접근을 막으려면 편집 -> 계정 비활성화를 사용하세요.",
        "removalAuthHelp": "제거를 승인하려면 필요합니다",
        "removeUser": "사용자 제거"
      },
      "credentialsPanel": {
        "help": "하드웨어 자격 증명은 이 사용자의 기존 역할 권한을 따릅니다.",
        "addTag": "태그 추가",
        "addRfid": "RFID 추가",
        "addFingerprint": "지문 추가",
        "rfidTags": "RFID 태그",
        "fingerprints": "지문",
        "tagIdentities": "태그 식별 정보",
        "noRfid": "지정된 RFID 자격 증명이 없습니다.",
        "noFingerprints": "지정된 지문 자격 증명이 없습니다.",
        "noTagIdentities": "지정된 통합 태그 식별 정보가 없습니다.",
        "rfidTag": "RFID 태그",
        "fingerprint": "지문",
        "tagIdentity": "태그 식별 정보",
        "noTagAliases": "별칭 없음",
        "linkAlias": "별칭 연결",
        "revokeAlias": "별칭 해지",
        "deleteAlias": "별칭 삭제",
        "revoked": "해지됨",
        "unverified": "확인되지 않음",
        "finger": "손가락 {{id}}",
        "maskedUidUnavailable": "마스킹된 UID를 사용할 수 없음",
        "panel": "패널 {{id}}",
        "confidence": "신뢰도 {{value}}",
        "created": "생성: {{value}}",
        "lastUsed": "마지막 사용: {{value}}",
        "noActiveEnrollment": "진행 중인 자격 증명 등록이 없습니다.",
        "fingerprintEnrollmentActive": "지문 등록 진행 중",
        "rfidEnrollmentActive": "RFID 등록 진행 중",
        "tagEnrollmentActive": "태그 등록 진행 중",
        "enrollmentUser": "사용자: {{user}}",
        "enrollmentPanel": "패널: {{panel}}",
        "enrollmentReader": "리더기: {{reader}}",
        "enrollmentStarted": "시작: {{time}}",
        "enrollmentExpires": "만료: {{time}}",
        "fingerSlot": "지문 슬롯: {{id}}",
        "tagScanProgress": "캡처된 태그 스캔: 2회 중 {{count}}회. 확인하려면 같은 태그를 한 번 더 스캔하세요.",
        "capturedAlias": "캡처된 별칭: {{value}}",
        "cancelEnrollment": "등록 취소",
        "addCredentialTitle": "{{type}} 추가 - {{user}}",
        "addTagTitle": "태그 추가 - {{user}}",
        "linkAliasTitle": "별칭 연결 - {{name}}",
        "enrollHelp": "선택한 관리 경보 패널에서 3분 동안의 등록 시간대를 시작합니다. 다음 {{event}}이(가) 이 사용자에게 바인딩됩니다.",
        "tagEnrollHelp": "안내 태그 등록 시간대를 시작합니다. 등록 중의 스캔은 설정용으로만 캡처되며 경비를 설정하거나 해제하지 않습니다. 같은 태그를 두 번 스캔한 다음 확인하세요.",
        "linkAliasHelp": "선택한 태그 식별 정보에 리더기별 새 별칭을 연결합니다. 기존 식별 정보와 권한은 그대로 유지됩니다.",
        "fingerprintCompletion": "지문 등록 완료",
        "rfidScan": "RFID 태그 스캔",
        "selectPanel": "관리 경보 패널 선택...",
        "defaultHaTagReader": "기본 Home Assistant 태그 리더기",
        "labelOptional": "레이블 (선택 사항)",
        "fingerprintLabelHelp": "저장된 지문의 표시 이름",
        "rfidLabelHelp": "저장된 태그의 표시 이름",
        "tagIdentityLabelHelp": "통합 태그 식별 정보의 표시 이름",
        "startEnrollment": "등록 시작",
        "startTagEnrollment": "태그 등록 시작",
        "starting": "시작하는 중...",
        "confirmTagTitle": "태그 등록 확인",
        "confirmTagHelp": "확인된 태그 별칭 {{value}}을(를) 확인하세요. 원시 태그 ID는 이 패널에 표시되거나 저장되지 않습니다.",
        "confirmTag": "태그 확인",
        "confirming": "확인하는 중...",
        "confirmTagFailed": "태그 등록을 확인하지 못했습니다.",
        "tagProtection": "태그 보호",
        "compositeProtected": "UID + NDEF 보호",
        "compositeProtectedHelp": "엄격한 복합 확인에는 PN532 리더기에서 동일한 하드웨어 UID와 순서가 맞는 전체 NDEF 내용이 필요합니다.",
        "uidOnlyLegacy": "UID만 · 보안 약함",
        "uidOnlyLegacyHelp": "이 레거시 자격 증명은 하드웨어 UID만 확인하므로 복제될 수 있습니다. PN532 리더기로 두 번 다시 스캔하여 업그레이드하세요.",
        "compositeEnrollmentHelp": "이 PN532 리더기는 두 번의 일치하는 스캔 후 엄격한 UID + 전체 NDEF 지문을 저장합니다.",
        "uidOnlyEnrollmentWarning": "이 리더기는 NDEF를 확인할 수 없습니다. 등록은 UID만 사용하며 복제 방지 수준이 더 약합니다.",
        "tagDetails": "안전한 태그 상세",
        "haUuidPresent": "Home Assistant 태그 UUID 있음",
        "haUuidAbsent": "Home Assistant 태그 UUID 없음",
        "uidStage": "하드웨어 UID",
        "ndefStage": "NDEF 내용",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "필요 없음",
        "revokeAliasTitle": "태그 별칭 해지",
        "revokeAliasHelp": "{{value}}을(를) 해지하면 이 별칭은 비활성화되지만 감사 기록과 태그 식별 정보 기록은 유지됩니다.",
        "deleteAliasTitle": "태그 별칭 삭제",
        "deleteAliasHelp": "{{value}}을(를) 삭제하면 식별 정보에서 이 별칭이 제거됩니다. 비활성화된 기록을 표시해 두려면 해지를 사용하세요.",
        "removeRfidTitle": "RFID 태그 제거",
        "removeFingerprintTitle": "지문 제거",
        "removeHelp": "{{name}}을(를) 제거합니다. 지문을 제거하면 백엔드 매핑을 제거하기 전에 물리적 리더기에서도 해당 슬롯이 삭제됩니다.",
        "removing": "제거하는 중...",
        "cancelTitle": "자격 증명 등록 취소",
        "cancelHelp": "같은 세션에서 취소하는 경우 보통 관리자 PIN이 필요하지 않습니다. 백엔드에서 요구하면 여기에 입력하고 다시 시도하세요.",
        "adminPinOptional": "관리자 PIN (선택 사항)",
        "cancelling": "취소하는 중...",
        "enrollmentErrors": {
          "wrong_reader": "선택한 리더기에서 스캔하세요.",
          "wrong_source": "선택한 소스 유형에서 스캔하세요.",
          "reader_enrollment_disabled": "이 리더기에서는 등록이 비활성화되어 있습니다.",
          "credential_value_missing": "스캔에 사용할 수 있는 태그 값이 없었습니다.",
          "enrollment_mismatch": "두 번째 스캔이 첫 번째 스캔과 일치하지 않았습니다. 같은 태그를 다시 스캔하세요.",
          "ndef_unavailable": "리더기가 이 자격 증명에 필요한 NDEF 메시지를 읽을 수 없었습니다.",
          "ndef_malformed": "태그가 잘못된 NDEF 내용을 반환했습니다.",
          "ndef_too_large": "NDEF 메시지가 2 KiB 안전 한도를 초과합니다.",
          "reader_cannot_verify_composite": "선택한 리더기는 복합 태그 자격 증명을 확인할 수 없습니다. 최신 RUBISE 펌웨어가 설치된 PN532 리더기를 사용하세요.",
          "ha_tag_uuid_invalid": "NDEF 메시지에 잘못된 Home Assistant 태그 UUID가 있습니다.",
          "device_failed": "지문 모듈이 등록을 완료하지 못했습니다.",
          "fingerprint_slot_owned": "이 지문은 이미 RUBISE 사용자에게 등록되어 있습니다. 변경된 내용은 없습니다.",
          "storage_write_failed": "모듈이 지문 템플릿을 저장하지 못했습니다. 모듈을 확인하고 다시 시도하세요.",
          "features_not_found": "센서가 지문의 충분한 세부 정보를 추출하지 못했습니다. 손가락 위치를 바꾸고 다시 시도하세요.",
          "sensor_error": "지문 센서가 등록 작업을 거부했습니다. 연결을 확인하고 다시 시도하세요.",
          "image_too_messy": "지문 이미지가 너무 흐렸습니다. 센서를 닦고 손가락 위치를 바꾼 다음 다시 시도하세요.",
          "invalid_slot": "모듈이 선택한 지문 슬롯을 거부했습니다. 저장된 슬롯 목록을 새로고침하고 다시 시도하세요.",
          "scans_do_not_match": "두 번의 지문 스캔이 일치하지 않았습니다. 등록된 것이 없습니다. 같은 손가락으로 다시 시도하되, 스캔 사이에 위치를 바꾸세요.",
          "wrong_reader_named": "이 스캔은 {{reader}}에서 들어왔습니다. 선택한 리더기에서 스캔하거나, 취소하고 {{reader}}을(를) 선택하세요.",
          "wrong_reader_disabled": "이 스캔은 꺼져 있는 {{reader}}에서 들어왔습니다. 취소한 뒤 '리더기 바인딩'에서 {{reader}}을(를) 활성화하고, 다시 등록할 때 선택하세요.",
          "credential_used_by_action_tag": "이 태그는 이미 동작을 실행하므로 개인 태그가 될 수 없습니다."
        },
        "tagVerified": "태그 확인됨 - 일치하는 스캔 2회 중 2회 캡처되었습니다.",
        "waitingForConfirmation": "관리자 확인을 기다리는 중입니다.",
        "confirmationExpiresIn": "확인 만료까지: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "관리자 PIN이 수락되지 않았습니다. 확인된 태그는 계속 확인을 기다리고 있습니다.",
          "config_lock_required": "설정 잠금 인증이 필요합니다.",
          "enrollment_not_found": "이 등록 세션이 더 이상 존재하지 않습니다. 등록을 다시 시작하세요.",
          "enrollment_not_verified": "확인하기 전에 같은 태그를 두 번 스캔하세요.",
          "enrollment_expired": "태그 스캔 시간이 만료되었습니다. 등록을 다시 시작하세요.",
          "confirmation_expired": "확인 시간이 만료되었습니다. 등록을 다시 시작하세요.",
          "credential_missing": "확인된 자격 증명을 더 이상 사용할 수 없습니다. 등록을 다시 시작하세요.",
          "credential_already_assigned_same_user": "이 태그는 이미 이 사용자에게 지정되어 있습니다.",
          "credential_already_assigned_other_user": "이 태그는 이미 다른 RUBISE 사용자에게 지정되어 있습니다. 다시 등록하기 전에 제거하거나 이전하세요.",
          "user_not_found": "선택한 사용자가 더 이상 존재하지 않습니다.",
          "reader_not_found": "선택한 태그 리더기가 더 이상 존재하지 않습니다.",
          "reader_disabled": "선택한 태그 리더기가 비활성화되어 있습니다.",
          "storage_failed": "자격 증명을 저장하지 못했습니다. 확인된 태그는 계속 사용할 수 있으니 다시 시도하세요.",
          "instance_reloaded": "RUBISE Home Alarm이 다시 로드되어 등록이 취소되었습니다. 등록을 다시 시작하세요."
        },
        "fingerprintSavedAs": "{{label}}(으)로 저장되었습니다.",
        "enrollmentExpiresIn": "등록 만료까지: {{time}}",
        "fingerprintSuccess": "지문이 등록되었습니다.",
        "fingerprintFailed": "지문 등록이 종료되었습니다: {{reason}}",
        "fingerprintProgress": "지문 캡처 {{total}}회 중 {{current}}회가 수락되었습니다.",
        "fingerprintReposition": "손가락을 떼고 위치를 바꾼 다음 다시 스캔하세요.",
        "fingerprintReady": "같은 손가락을 센서에 {{total}}번 대세요. 캡처가 한 번 수락될 때마다 손가락을 떼었다가 위치를 바꿔 다시 대세요.",
        "fingerprintFinalizing": "두 번의 스캔이 모두 수락되었습니다. 저장된 템플릿을 확인하고 보호된 바인딩을 커밋하는 중...",
        "tagReaderChoiceHelp": "태그를 스캔할 리더기를 선택하세요. 등록을 시작한 후 태그를 두 번 스캔하세요.",
        "tagScanFirst": "선택한 리더기에서 태그를 스캔하세요.",
        "tagReviewHelp": "세부 정보를 확인한 다음 등록을 시작하고 이 리더기에서 태그를 두 번 스캔하세요.",
        "tagEnrolled": "태그가 등록되었습니다",
        "rfidEnrolled": "RFID 자격 증명이 등록되었습니다",
        "fingerprintEnrolled": "지문이 등록되었습니다",
        "enrollmentFailed": "등록이 완료되지 않았습니다",
        "enrollmentEnded": "등록이 종료되었습니다: {{reason}}",
        "panelScannerGroup": "경보 패널 스캐너",
        "panelScannerBusy": "{{panel}} (사용 중)",
        "panelScannerHelp": "패널에 사람의 이름이 표시되고, 다음에 읽는 QR 코드, 바코드 또는 NFC 태그가 등록됩니다. 한 번만 스캔하면 됩니다.",
        "copyNote": "인쇄된 QR 코드와 바코드는 복사될 수 있습니다. 복사 위험을 감수할 수 있는 경우에만 사용하세요.",
        "panelScanTitle": "경보 패널에서 스캔",
        "panelScanWaiting": "{{panel}}에서 스캔을 기다리는 중입니다.",
        "panelScanRegistered": "등록됨: {{value}}",
        "panelScanSameUser": "이 사용자에게 이미 이 코드 또는 태그가 있습니다.",
        "panelScanOtherUser": "이 코드 또는 태그는 이미 다른 사람의 것입니다. 변경된 것은 없습니다.",
        "panelScanExpired": "제때 스캔된 것이 없습니다.",
        "panelScanCancelled": "스캔 요청이 취소되었습니다.",
        "panelScanAction": "경보 패널에서 스캔",
        "panelScannerChoose": "또는 경보 패널 태블릿으로 스캔:",
        "panelScanHold": "이제 {{panel}}이(가) {{user}}의 스캔을 요청합니다. QR 코드, 바코드 또는 NFC 태그를 카메라나 NFC 리더기에 대세요.",
        "panelScanHelp": "RUBISE 앱을 경보 패널로 실행하는 태블릿의 카메라 또는 NFC 리더기로 QR 코드, 바코드 또는 NFC 태그를 등록합니다. 한 번만 스캔하면 됩니다. 관리자는 RUBISE 앱의 도구 → 태그에서도 등록할 수 있습니다.",
        "panelScanNoPanels": "연결된 경보 패널이 아직 없습니다. 여기서 스캔하려면 RUBISE 앱에서 태블릿에 경보 패널 역할을 지정하세요."
      },
      "temporaryAccess": {
        "title": "임시 접근",
        "addGuest": "임시 게스트 추가",
        "enable": "임시 접근 활성화",
        "help": "이 사용자와 모든 자격 증명을 특정 시간대로 제한합니다. 만료되면 접근이 거부되지만 사용자가 비활성화되거나 삭제되지는 않습니다.",
        "starts": "시작",
        "ends": "종료",
        "timezone": "시간대",
        "quickDuration": "빠른 기간 선택",
        "sharedGuestWarning": "여러 사람이 같은 PIN이나 태그를 사용할 수 있으므로 공유 게스트 계정은 감사의 정확도를 떨어뜨립니다.",
        "quick2h": "2시간",
        "quick4h": "4시간",
        "quick1d": "1일",
        "quickWeekend": "주말",
        "quick1w": "1주",
        "credentialsFollow": "이 사용자의 자격 증명도 같은 임시 접근 시간대를 따릅니다.",
        "unlimited": "무제한 접근",
        "activeUntil": "{{time}}까지 활성",
        "startsAt": "{{time}}에 시작",
        "expiredAt": "{{time}}에 만료됨",
        "status": {
          "unlimited": "무제한",
          "active": "임시 활성",
          "scheduled": "예약됨",
          "expired": "만료됨",
          "disabled": "비활성화됨"
        },
        "errors": {
          "endRequired": "임시 접근의 종료 시간을 선택하세요",
          "invalidRange": "임시 접근 종료 시간은 시작 시간보다 늦어야 합니다"
        },
        "filters": {
          "all": "전체",
          "active": "활성",
          "scheduled": "예약됨",
          "expired": "만료됨",
          "disabled": "비활성화됨",
          "temporary": "임시만"
        },
        "noFilterMatches": "이 필터와 일치하는 사용자가 없습니다"
      },
      "modern": {
        "summary": {
          "total": "사용자",
          "active": "활성",
          "expired": "만료됨",
          "disabled": "비활성화됨",
          "scheduled": "예약됨",
          "temporary": "임시"
        },
        "status": {
          "active": "활성",
          "expired": "만료됨",
          "disabled": "비활성화됨",
          "scheduled": "예약됨"
        },
        "noPin": "PIN 없음",
        "setPin": "PIN 설정",
        "temporary": "임시",
        "editUser": "사용자 편집",
        "configured": "설정됨",
        "managePin": "PIN 관리",
        "expandUser": "{{name}} 펼치기",
        "changePin": "PIN 변경",
        "filterLabel": "사용자 필터",
        "search": "사용자 검색",
        "userEnabled": "사용자 활성화",
        "collapseUser": "{{name}} 접기",
        "accessWindow": "접근 시간대",
        "userId": "사용자 ID: {{id}}",
        "currentAccess": "현재 접근",
        "authentication": "인증",
        "notConfigured": "설정되지 않음",
        "lockoutPolicy": "잠금 정책",
        "pinConfigured": "PIN 설정됨",
        "securityStatus": "보안 상태",
        "credentialSummary": "자격 증명 {{count}}개",
        "credentialAccess": "자격 증명 접근",
        "summaryLabel": "사용자 접근 요약",
        "accessPermissions": "접근 및 권한",
        "noCredentials": "지정된 자격 증명 없음",
        "sharedLockoutPolicy": "시스템 PIN 잠금 정책을 사용합니다",
        "removalImpact": "사용자 제거로 영향을 받는 자격 증명",
        "noMatches": "이 필터나 검색과 일치하는 사용자가 없습니다.",
        "roleDescriptions": {
          "guest": "설정된 역할과 접근 시간대에 따른 제한된 경보 접근 권한입니다.",
          "user": "설정된 역할 권한에 따른 표준 경보 제어 접근 권한입니다.",
          "admin": "PIN과 설정 잠금 요구 사항에 따른 전체 설정 및 경보 제어 접근 권한입니다. 관리자 프로필은 모든 설정을 변경하고 앱에서 설정을 열 수 있습니다. 일상적인 사용에는 사용자 프로필을 지정하세요."
        },
        "roleChangeWarning": "역할을 {{from}}에서 {{to}}(으)로 변경하면 이 사용자가 승인할 수 있는 범위가 달라집니다.",
        "pinInactiveHelp": "이 PIN은 저장되어 있지만 사용자가 비활성 상태인 동안에는 동작을 승인할 수 없습니다.",
        "securitySummary": "현재 접근 상태는 {{status}}입니다. 하드웨어 자격 증명 {{count}}개는 이 사용자의 역할과 접근 시간대를 따릅니다.",
        "noCredentialsHelp": "호환되는 신뢰할 수 있는 리더기가 이 사용자를 식별하도록 태그, RFID 자격 증명 또는 지문을 추가하세요.",
        "disableWarning": "이 사용자를 비활성화하면 해당 PIN과 자격 증명으로 경보 동작을 승인할 수 없게 됩니다.",
        "subtitle": "사용자 권한, PIN, 임시 접근, 태그·RFID·지문 같은 자격 증명을 관리합니다.",
        "pinSecurityHelp": "PIN은 지원되는 경보 동작을 승인하며 PIN 잠금과 이 사용자의 접근 상태의 적용을 받습니다.",
        "adminManagementNote": "관리자 프로필은 모든 설정을 변경하고 앱에서 설정을 열 수 있습니다. 일상적인 사용에는 사용자 프로필을 지정하세요.",
        "credentialSummary_one": "자격 증명 {{count}}개"
      },
      "credentialsManager": {
        "usersTab": "사용자",
        "credentialsTab": "자격 증명",
        "summary": {
          "total": "전체",
          "enabled": "활성",
          "disabled": "비활성화됨",
          "fingerprint": "지문",
          "tag": "태그",
          "rfid": "RFID",
          "action_tag": "동작 태그"
        },
        "filterBySource": "소스별 필터",
        "filters": {
          "fingerprint": "지문",
          "active": "활성",
          "signed_out": "로그아웃됨",
          "disabled": "비활성화됨",
          "expired": "만료됨",
          "needs_attention": "확인 필요",
          "tag": "태그",
          "rfid": "RFID",
          "all": "모든 자격 증명",
          "action_tag": "동작 실행"
        },
        "types": {
          "fingerprint": "지문",
          "tag": "태그",
          "rfid": "RFID",
          "action_tag": "동작 실행"
        },
        "status": {
          "active": "활성",
          "signed_out": "로그아웃됨",
          "disabled": "비활성화됨",
          "revoked": "해지됨",
          "expired": "만료됨",
          "scheduled": "예약됨",
          "needs_attention": "확인 필요",
          "confirmed": "확인됨",
          "offline": "리더기 오프라인",
          "pending_cleanup": "정리 대기 중"
        },
        "continue": "계속",
        "created": "생성됨",
        "confirmAction": "확인",
        "owner": "소유자",
        "aliases": "별칭",
        "allUsers": "모든 사용자",
        "lastUsed": "마지막 사용",
        "allReaders": "모든 리더기",
        "allSources": "모든 소스",
        "lastReader": "마지막 리더기",
        "neverUsed": "아직 사용되지 않음",
        "chooseUser": "사용자 선택",
        "addCredential": "자격 증명 추가",
        "filterByUser": "사용자별 필터",
        "readerBinding": "리더기 바인딩",
        "testCredential": "테스트 준비 상태",
        "credentialType": "자격 증명 유형",
        "allowedActions": "허용된 동작",
        "readerBindings": "리더기 바인딩",
        "filterByReader": "리더기별 필터",
        "effectiveStatus": "유효 상태",
        "actionTitles": {
          "enable": "자격 증명 활성화",
          "delete": "자격 증명 삭제",
          "disable": "자격 증명 비활성화",
          "binding_enable": "리더기 바인딩 활성화",
          "binding_disable": "리더기 바인딩 비활성화",
          "policy": "권한 정책 편집"
        },
        "title": "자격 증명 관리",
        "manageUser": "자격 증명 관리",
        "summaryLabel": "자격 증명 요약",
        "search": "자격 증명 검색",
        "userAccess": "사용자 접근 시간대",
        "hardwareAuthority": "하드웨어 소유권",
        "identityDetails": "식별 및 접근",
        "attentionOnly": "확인 필요 항목만",
        "fingerprintBinding": "{{reader}} · 템플릿 {{slot}}",
        "navigationLabel": "사용자 및 자격 증명",
        "anyReader": "호환되는 모든 리더기",
        "filterByTypeStatus": "유형 또는 상태별 필터",
        "activity": "최근 활동 및 테스트",
        "expandCredential": "자격 증명 상세 펼치기",
        "collapseCredential": "자격 증명 상세 접기",
        "inheritRole": "사용자 역할 권한 상속",
        "noActivity": "최근 자격 증명 활동이 없습니다.",
        "security": "보안 및 하드웨어 권한",
        "testing": "자격 증명 준비 상태를 확인하는 중...",
        "testFailed": "자격 증명 준비 상태 테스트에 실패했습니다.",
        "aliasBindingSummary": "별칭: {{aliases}} · 리더기 바인딩: {{bindings}}",
        "empty": "이 필터와 일치하는 자격 증명이 없습니다.",
        "actionHelp": {
          "binding_enable": "{{name}}에 대해 이 하드웨어 바인딩을 활성화합니다.",
          "disable": "별칭이나 하드웨어 바인딩을 삭제하지 않고 {{name}}을(를) 비활성화합니다.",
          "delete": "{{name}}을(를) 영구적으로 삭제합니다. 하드웨어 바인딩을 먼저 제거해야 합니다.",
          "binding_disable": "기기 템플릿을 삭제하지 않고 이 하드웨어 바인딩을 비활성화합니다.",
          "enable": "{{name}}을(를) 활성화하고 소유자의 현재 접근 정책을 따르도록 허용합니다.",
          "policy": "스캔에 성공한 후 {{name}}의 동작 방식을 선택하세요. 이 재정의는 리더기별 바인딩이 다시 재정의하지 않는 한 시스템 기본값보다 우선합니다."
        },
        "noAliases": "이 식별 정보에 연결된 별칭이 없습니다.",
        "noBindings": "연결된 하드웨어 리더기 바인딩이 없습니다.",
        "chooseUserError": "이 자격 증명을 소유할 사용자를 선택하세요.",
        "emptyHelp": "필터를 지우거나 PIN이 아닌 자격 증명을 추가하세요.",
        "testNeedsAttention": "준비되지 않음: {{status}}. 경보 동작은 수행되지 않았습니다.",
        "userSummary": "총 {{total}}개 · 태그 {{tag}}개 · RFID {{rfid}}개 · 지문 {{fingerprint}}개",
        "testReady": "준비되었습니다. 이 테스트에서는 경비 설정, 해제 또는 동작 인증이 수행되지 않았습니다.",
        "userSummaryHelp": "PIN은 별도로 관리됩니다. 태그, RFID 자격 증명, 지문은 중앙에서 관리됩니다.",
        "subtitle": "PIN이 아닌 식별 정보, 별칭, 리더기 바인딩, 접근, 등록, 최근 자격 증명 활동을 한곳에서 관리합니다.",
        "hardwareAuthorityHelp": "RUBISE는 논리적 자격 증명과 접근 정책을 소유합니다. 리더기 또는 ESPHome 기기는 물리적 지문/RFID 템플릿을 계속 소유합니다.",
        "authorization": {
          "behavior": "동작",
          "authenticationPolicy": "인증 정책",
          "directAction": "직접 동작",
          "addBinding": "바인딩 추가",
          "scope": "허용 범위",
          "readerTrust": "리더기 신뢰도",
          "chooseReader": "리더기 선택",
          "chooseCredential": "자격 증명 선택",
          "directActionType": "직접 동작 유형",
          "systemDefaults": "시스템 안전 기본값",
          "editPolicy": "권한 정책",
          "disarmedAction": "해제 상태에서의 동작",
          "controlSurfaces": "허용되는 제어 화면",
          "window": "승인 시간대 (초)",
          "readerOverrides": "자격 증명 및 리더기 재정의",
          "noOverrides": "자격 증명별 리더기 재정의가 없습니다.",
          "systemDefaultsHelp": "자격 증명과 리더기 바인딩 모두 동작을 선택하지 않은 경우에만 사용됩니다."
        },
        "help": {
          "precedenceTitle": "정책 우선순위",
          "privacyTitle": "개인정보 및 안전",
          "trustTitle": "리더기 신뢰도는 상한선입니다",
          "title": "자격 증명 권한 안내",
          "directActionTitle": "직접 동작 및 상태 인식 동작",
          "ownershipTitle": "식별 정보 및 하드웨어 소유권",
          "nextActionTitle": "일회용 다음 동작 승인",
          "intro": "자격 증명 관리는 RUBISE가 PIN이 아닌 자격 증명을 지정하고, 인식에 성공했을 때 수행할 수 있는 동작을 결정하는 유일한 장소입니다.",
          "trustBody": "신뢰도는 리더기가 행사할 수 있는 최대 권한을 제한합니다. 신뢰도만으로 식별만, 다음 동작 승인, 직접 동작이 선택되지는 않습니다.",
          "precedenceBody": "활성화된 자격 증명-리더기 재정의가 먼저 적용되고, 그다음 자격 증명 기본값, 그다음 시스템 기본값이 적용됩니다. 상속된 필드는 다음 단계로 이어집니다.",
          "ownershipBody": "RUBISE는 논리적 식별 정보, 별칭, 접근, 권한을 소유합니다. MQTT, ESPHome, Home Assistant 페이지는 리더기 전송 또는 물리적 하드웨어 설정만 소유합니다.",
          "directActionBody": "직접 동작은 즉시 일반 경보 파이프라인을 사용합니다. 상태 인식 모드는 해제된 상태에서만 경비를 설정하고, 대기 중, 발령 또는 경비 중에는 해제를 요청합니다. 경보 상태를 알 수 없으면 아무 동작도 수행하지 않습니다.",
          "nextActionBody": "다음 동작 승인은 설정된 제어 화면과 시간대에 대해 메모리 내 승인을 하나 만듭니다. 일치하는 허용된 첫 시도가 이를 소모합니다. 다시 로드하면 지워지며 백업에는 저장되지 않습니다.",
          "privacyBody": "공개 데이터에는 마스킹된 별칭과 안전한 활동만 포함됩니다. PIN, 원시 UID, 지문 템플릿, 비밀 값, 런타임 승인은 여기에 절대 노출되지 않습니다. 모든 동작은 여전히 사용자 접근, 권한, 경보 상태, 센서 점검을 적용합니다."
        },
        "enrollmentHelp": "안내 등록을 시작하고, 선택한 리더기에 자격 증명을 대고, 실시간 카운트다운과 확인 단계를 따르세요.",
        "userGroupSummary": "자격 증명 {{count}}개 · 활성 {{active}}개",
        "userGroupSummary_one": "자격 증명 {{count}}개 · 활성 {{active}}개",
        "userGroupAttention": "{{count}}개 확인 필요",
        "userGroupAttention_one": "{{count}}개 확인 필요"
      },
      "profileAuth": {
        "setupRequired": "설정 필요",
        "configured": "설정됨",
        "allowed": "허용됨",
        "unlink": "연결 해제",
        "password": "비밀번호",
        "haUser": "Home Assistant 사용자",
        "linkHaUser": "HA 사용자 연결",
        "pinLogin": "PIN 로그인",
        "resetPassword": "비밀번호 초기화",
        "heading": "프로필 로그인 - {{name}}",
        "personalActivation": "개인 휴대폰 활성화",
        "setupCodeTitle": "일회용 비밀번호 설정 코드",
        "noLinks": "연결된 Home Assistant 사용자가 없습니다.",
        "adminApprovalRequired": "관리자 승인 필요",
        "personalRegistration": "개인 휴대폰 등록 허용",
        "setupCodeHelp": "이 코드는 한 번만 표시되며 15분 후 만료됩니다.",
        "personalRegistrationHelp": "사용자가 새 개인 휴대폰을 활성화할 수 있습니다. 이 설정을 끄더라도 기존 휴대폰은 해제되지 않습니다.",
        "haLinkWarning": "공유된 Home Assistant 계정에 로그인할 수 있는 사람은 승인된 개인 기기에서 이 RUBISE 프로필에 자동으로 접근할 수 있습니다.",
        "passwordRequired": "앱 비밀번호가 필요합니다. 관리자는 경보 PIN으로 앱에 로그인할 수 없습니다. 비밀번호를 초기화하면 일회용 설정 코드가 발급됩니다.",
        "open": "프로필 로그인"
      },
      "absence": {
        "open": "부재 설정…",
        "manage": "부재 관리…",
        "badge": "부재 중",
        "badgeUntil": "{until}까지 부재 중",
        "dialogTitle": "{name}님 부재 중",
        "explain": "여행 등으로 자리를 비운 사람을 부재 중으로 표시하세요. 부재가 끝나면 모든 것이 자동으로 원래대로 돌아옵니다.",
        "effectAlerts": "해당 사용자의 휴대폰에는 경보 알림이 전송되지 않습니다.",
        "effectDeparture": "휴대폰 이탈 기능은 해당 사용자를 무시합니다. 본인의 이탈 규칙은 일시 중지되며, 다른 사용자의 경비 설정을 막거나 지연시키지 않습니다.",
        "effectSos": "SOS 수신자인 경우 SOS 및 강요 알림은 계속 전달됩니다.",
        "effectApp": "앱을 열고, 경보를 확인하고, PIN을 사용하는 것은 계속 가능합니다.",
        "untilDate": "날짜 및 시간까지",
        "until": "부재 종료 시각",
        "untilTurnedOff": "누군가 종료할 때까지",
        "pinHelp": "부재를 시작, 변경 또는 종료하려면 관리자 PIN이 필요합니다.",
        "pinRequired": "관리자 PIN을 입력하세요.",
        "untilInvalid": "올바른 날짜와 시간을 선택하세요.",
        "untilPast": "종료 시각은 미래여야 합니다.",
        "noAdminWarning": "모든 관리자가 부재 중이 되어, 잘못된 PIN 시도 같은 보안 알림을 아무도 받지 못하게 됩니다.",
        "start": "부재 중으로 표시",
        "update": "변경 사항 저장",
        "end": "부재 종료",
        "saveFailed": "부재를 저장할 수 없습니다.",
        "badgeOnHold": "부재 중 · 보류",
        "householdOnHold": "그러면 가구의 모든 사람이 부재 중으로 표시되므로 부재가 보류됩니다. 한 사람의 부재가 끝날 때까지 경보 알림은 해당 사용자를 포함한 모든 사람에게 계속 전달됩니다. 모든 사람이 떠나는 여행에는 대신 외출 경비나 휴가 경비를 설정하세요.",
        "householdUncovered": "그러면 가구의 모든 사람이 부재 중으로 표시되고 가구 안전장치가 꺼져 있으므로, 경보가 울려도 아무도 알림을 받지 못합니다. 모든 사람이 떠나는 여행에는 대신 외출 경비나 휴가 경비를 설정하세요.",
        "onHoldNow": "가구의 모든 사람이 부재 중으로 표시되어 있으므로 부재가 보류됩니다. 한 사람의 부재가 끝날 때까지 경보 알림이 모든 사람에게 전달됩니다.",
        "householdUncoveredNow": "가구의 모든 사람이 부재 중으로 표시되어 있고 가구 안전장치가 꺼져 있습니다. 경보가 울려도 아무도 알림을 받지 못합니다.",
        "safeguardTitle": "부재 중인 가구 구성원",
        "safeguardExplain": "부재는 항상 수동으로만 설정됩니다. 가구 안전장치: RUBISE에서 휴대폰이나 알림 대상이 있는 모든 사람이 부재 중으로 표시되면, 부재가 보류되고 경보 알림이 모든 사람에게 계속 전달됩니다. 이를 변경하려면 관리자 PIN이 필요합니다.",
        "safeguardOn": "가구 안전장치 켜짐",
        "safeguardOff": "가구 안전장치 꺼짐",
        "safeguardTurnOn": "가구 안전장치 켜기",
        "safeguardTurnOff": "가구 안전장치 끄기",
        "safeguardOffWarning": "안전장치가 꺼져 있을 때 모든 사람을 부재 중으로 표시하면 경보가 울려도 아무도 알림을 받지 못합니다."
      },
      "pinRule": "PIN은 4~10자리 숫자입니다.",
      "guestCannotDisarm": "게스트는 경비를 설정할 수 있지만 해제할 수는 없습니다. 경비 중에 들어와야 한다면 사용자를 선택하세요."
    },
    "modes": {
      "title": "모드",
      "labels": {
        "disarmed": "해제됨",
        "armed_home": "재택 경비",
        "armed_away": "외출 경비",
        "armed_night": "야간 경비",
        "armed_vacation": "휴가 경비",
        "armed_custom_bypass": "사용자 지정 우회",
        "triggered": "경보 발령",
        "pending": "대기 중",
        "arming": "경비 설정 중",
        "arming_home": "재택 경비 설정 중",
        "arming_away": "외출 경비 설정 중",
        "sos_triggered": "SOS / 강요 발령",
        "sos_cleared": "SOS / 강요 종료"
      },
      "exitDelay": "퇴실 지연",
      "entryDelay": "진입 지연",
      "triggerDelay": "발령 지연",
      "enabled": "모드 활성화",
      "fields": {
        "modeLabel": "모드 이름",
        "modeLabelDescription": "패널과 스마트 경보 카드에 표시되는 선택적 사용자 지정 이름입니다. 비워 두면 선택한 언어의 번역된 기본값을 사용합니다.",
        "triggerType": "발령 유형",
        "triggerTypeDescription": "즉시는 바로 경보를 발령합니다. 진입 지연은 경보가 울리기 전에 경비를 해제할 시간을 줍니다.",
        "exitDelaySeconds": "퇴실 지연 (초)",
        "exitDelayDescription": "이 모드가 경비 상태가 되기 전에 나갈 수 있는 시간입니다.",
        "entryDelaySeconds": "진입 지연 구역이 감지된 후 경비를 해제할 수 있는 시간입니다.",
        "triggerTimeoutSeconds": "발령 유지 시간 (초)",
        "triggerTimeoutDescription": "자동 초기화되기 전까지 경보가 발령 상태로 유지될 수 있는 시간입니다.",
        "autoResetAfterTimeout": "시간 초과 후 자동 초기화",
        "autoResetDescription": "끄면 경비를 해제할 때까지 경보가 발령 상태로 유지됩니다.",
        "activeZonesAndDelays": "활성 구역",
        "excludedSensors": "센서 예외",
        "excludedSensorsDescription": "구역 선택만으로 부족한 경우에만 이 모드에서 개별 센서를 제외하세요.",
        "delay": "지연",
        "delayMinusOne": "모드 지연 사용",
        "zoneDelayDescription": "이 모드에서 보호할 구역을 선택합니다.",
        "useTranslatedDefault": "번역된 기본값 사용"
      },
      "triggerTypes": {
        "instant": "즉시",
        "entry": "진입 지연"
      },
      "delays": {
        "title": "시간",
        "edit": "퇴실 시간, 진입 시간, 경보 지속 시간을 설정합니다.",
        "exitDelay": "퇴실 지연",
        "entryDelay": "진입 지연",
        "triggerTimeout": "발령 유지 시간",
        "autoReset": "시간 초과 후 자동 초기화",
        "summary": "퇴실: {exit}초 · 진입: {entry}초 · 발령 유지 시간: {timeout}",
        "stayTriggeredUntilDisarmed": "경비를 해제할 때까지 경보가 발령 상태로 유지됩니다.",
        "untilDisarmed": "해제할 때까지"
      },
      "zoneDelays": {
        "title": "구역 지연",
        "description": "개별 구역에 서로 다른 진입 지연을 설정합니다.",
        "edit": "구역 지연 편집",
        "useModeDefault": "모드 지연 사용",
        "instant": "즉시",
        "custom": "사용자 지정 지연",
        "customSeconds": "사용자 지정 지연 (초)",
        "inactive": "비활성",
        "summary": {
          "default": "모드 지연 사용",
          "instant": "즉시",
          "custom": "사용자 지정 지연: {seconds}초"
        },
        "validation": {
          "invalid": "사용자 지정 지연을 초 단위로 입력하세요."
        },
        "sharedSensorHelp": "센서가 활성화된 여러 구역에 속해 있으면, 해당 센서를 포함하는 모든 구역이 같은 유효 지연을 주어야 합니다. 모드를 저장하기 전에 구역 지연을 맞추세요."
      },
      "summary": {
        "modes": "모드",
        "zonesUsed": "사용 중인 구역",
        "enabled": "활성화된 모드",
        "customDelays": "사용자 지정 지연",
        "exceptions": "센서 예외",
        "label": "모드 설정 요약"
      },
      "sections": {
        "timing": "시간",
        "protection": "보호",
        "zoneDelays": "구역 지연",
        "identity": "모드 식별",
        "exceptions": "센서 예외",
        "impact": "설정 영향",
        "identityHelp": "표시 이름을 설정하고, 보호 대상 센서 동작 시 즉시 발령할지 진입 지연을 시작할지 선택합니다.",
        "impactHelp": "이 수치는 현재 설정에서 보호될 가능성이 있는 센서를 나타냅니다. 실제 사용 가능 여부와 경보 조건은 모드를 사용할 때 평가됩니다.",
        "notifications": "경보 알림",
        "notificationsHelp": "이 모드에서 경보가 발령될 때와 이후 발령 유지 알림에 사용할 심각도를 선택합니다. 진입 지연과 관련 없는 알림은 각자의 정책을 유지합니다."
      },
      "card": {
        "emptyZone": "빈 구역",
        "sensorCount": "센서 {{count}}개",
        "exceptionCount": "예외 {{count}}개",
        "zoneCount": "활성 구역 {{count}}개",
        "customDelayCount": "사용자 지정 지연 {{count}}개",
        "noProtectedZones": "보호 구역 없음",
        "activeExceptions": "활성 구역의 예외",
        "includesUnassigned": "미지정 센서 포함",
        "potentiallyProtected": "보호될 가능성이 있는 센서",
        "noSensorsConfigured": "모드별 예외로 지정할 수 있는 센서가 없습니다.",
        "redundantException": "현재 활성 구역에 속하지 않지만 이후 설정을 위해 유지됩니다",
        "alwaysOnSensor": "항상 켜짐 구역에 속하며 항상 활성 상태입니다",
        "activateZoneForDelay": "구역별 지연을 설정하기 전에 보호에서 구역을 활성화하세요.",
        "noZonesConfigured": "아직 보호 구역이 설정되지 않았습니다. 이 모드를 사용하기 전에 구역을 만드세요.",
        "noProtectedZonesHelp": "이 모드에는 현재 활성화된 보호 구역이 없습니다. 경비는 설정할 수 있지만 일반 구역 센서로는 경보가 발령되지 않습니다.",
        "unassignedWarning": "미지정 센서가 포함되어 있습니다. 새 센서나 정리되지 않은 센서는 일반 구역에 지정될 때까지 이 모드에 영향을 줄 수 있습니다.",
        "sensorCount_one": "센서 {{count}}개",
        "exceptionCount_one": "예외 {{count}}개",
        "zoneCount_one": "활성 구역 {{count}}개"
      },
      "expand": "모드 상세 보기 펼치기",
      "collapse": "모드 상세 보기 접기",
      "subtitle": "각 경비 모드가 구역을 어떻게 보호하고, 시간을 어떻게 처리하며, 개별 센서를 어떻게 제외하는지 비교하고 설정합니다.",
      "notificationSeverity": {
        "options": {
          "info": "정보",
          "warning": "경고",
          "critical": "심각",
          "emergency": "긴급",
          "device_default": "알림 기기 기본값 사용"
        },
        "cardSummary": "알림: {{severity}}",
        "label": "경보 알림 심각도",
        "help": {
          "info": "각 대상에 설정된 정보 동작을 사용합니다.",
          "warning": "각 대상에 설정된 경고 동작을 사용합니다.",
          "device_default": "메시지 편집기에서 명시적으로 재정의하지 않는 한, 각 대상은 자체 기본 알림 모드를 사용합니다.",
          "emergency": "각 대상에 설정된 긴급 동작을 사용합니다. 설정된 가장 강력한 전달 방식이 사용될 수 있습니다.",
          "critical": "각 대상에 설정된 심각 동작을 사용합니다. 의존하기 전에 소리 및 볼륨 재정의 설정을 확인하세요."
        },
        "description": "이 모드에서 시작된 사건의 '경보 발령' 알림과 '발령 유지 알림'에 적용됩니다. 메시지 편집기에서 명시한 전달 동작이 우선합니다."
      },
      "sharedZones": "구역 공통",
      "openSensors": {
        "title": "열려 있는 문과 창문",
        "description": "경비를 설정할 때 문, 창문 또는 기타 접점이 열려 있으면 RUBISE가 수행하는 동작입니다. 움직임 센서는 확인하지 않습니다.",
        "promptLabel": "스마트 경보 카드에서 경비를 설정할 때",
        "prompt": {
          "confirm": "확인 요청",
          "confirmHelp": "열려 있는 센서를 나열하고, 그래도 경비 설정을 선택한 경우에만 경비를 설정합니다.",
          "warn": "경비 설정 후 경고",
          "warnHelp": "바로 경비를 설정하고 열려 있는 센서를 표시합니다."
        },
        "armedLabel": "경비 설정 시 센서가 계속 열려 있는 경우",
        "armed": {
          "bypass": "닫힐 때까지 우회",
          "bypassHelp": "경비를 설정하고 '열린 센서가 있는 상태로 경비 설정' 알림을 보내며, 해당 센서가 닫힐 때까지 무시합니다. 그 후에는 정상적으로 보호합니다.",
          "violation": "열림으로 처리",
          "violationHelp": "열려 있는 출입 센서는 진입 지연을 시작하고, 열려 있는 즉시 센서는 방금 열린 것처럼 경보를 발령합니다."
        },
        "unattendedNote": "스케줄, 휴대폰 이탈, MQTT, NFC 태그, HomeKit 또는 Google은 확인을 요청할 수 없으므로 경비를 설정하고 경고합니다. 앱 위젯과 알림 버튼도 경비를 설정하고 경고합니다.",
        "allowedTitle": "열림 허용",
        "allowedDescription": "이 모드에서 열린 채로 둘 수 있는 접점입니다(예: 밤의 침실 문). 보고되지 않으며, 열려 있는 동안 닫힐 때까지 우회됩니다.",
        "notProtectedInMode": "이 모드에서는 보호되지 않음",
        "noContacts": "설정된 문, 창문 또는 접점 센서가 없습니다."
      }
    },
    "zones": {
      "title": "구역",
      "addZone": "구역 추가",
      "editZone": "구역 편집",
      "noZones": "설정된 구역 없음",
      "zoneName": "구역 이름",
      "zoneNameRequired": "구역 이름은 필수입니다",
      "options": {
        "title": "구역 동작"
      },
      "alwaysOn": {
        "label": "항상 켜짐 (24시간)",
        "help": "이 구역의 센서는 해제됨 상태와 퇴실 또는 진입 지연 중을 포함해 모든 상태에서 즉시 경보를 발령합니다. 어떤 모드로도 끌 수 없습니다. 사이렌이 울려야 하는 가스, 물 또는 변조 센서에 사용하세요.",
        "warning": "집에 있고 경비가 해제된 상태를 포함해 밤낮으로 경보, 사이렌, 경보 반응이 작동합니다. 항상 경보를 울려야 하는 센서만 추가하세요.",
        "badge": "항상 켜짐",
        "impact": "해제됨을 포함한 모든 상태에서 즉시"
      },
      "confirmation": {
        "label": "두 번째 센서 필요",
        "help": "센서 하나만으로는 경보가 발령되지 않습니다. 이 구역의 다른 센서도 제한 시간 안에 감지되어야 합니다. 고장 나거나 지나치게 민감한 센서 하나로 인한 오경보를 줄입니다.",
        "notWithAlwaysOn": "즉시 경보가 발령되는 항상 켜짐 구역에서는 사용할 수 없습니다.",
        "window": "확인 제한 시간",
        "note": "감지 한 번만으로는 기록에만 남습니다. 이 구역의 문 접점 센서 하나만으로는 경보가 발령되지 않습니다.",
        "needsTwo": "센서 두 개 확인을 사용하려면 구역에 센서가 두 개 이상 있어야 합니다.",
        "windowRange": "확인 제한 시간은 10초에서 600초 사이여야 합니다.",
        "badge": "{seconds}초 이내 두 번째 센서"
      },
      "deleteZone": "구역 삭제",
      "sensorsInZone": "이 구역의 센서",
      "noSensorsDiscovered": "아직 발견된 센서 없음",
      "assignedSensors": "지정된 센서",
      "sensorCount": "센서 {{count}}개",
      "unassignedDescription": "구역에 속하지 않은 센서 {{count}}개",
      "builtin": {
        "entrance": "출입구",
        "perimeter": "외곽",
        "interior": "실내",
        "unassigned": "미지정"
      },
      "summary": {
        "zones": "구역",
        "empty": "빈 구역",
        "assigned": "지정된 센서",
        "unassigned": "미지정 센서",
        "label": "구역 설정 요약"
      },
      "instant": "즉시",
      "modeImpact": "모드 영향",
      "entryDelay": "진입 지연",
      "deleteDialog": {
        "title": "구역 삭제",
        "confirm": "구역 삭제",
        "delays": "사용자 지정 지연 참조",
        "sensors": "다른 구역이 없는 센서는 미지정이 됩니다",
        "modes": "이 구역을 사용하는 활성화된 모드",
        "question": "{{zone}}을(를) 삭제할까요? 계속하기 전에 영향을 검토하세요.",
        "result": "센서 자체는 유지됩니다. 센서는 다른 일반 구역 구성원이 없을 때만 미지정이 됩니다. 그 외에 경보 모드와 시간 설정은 변경되지 않습니다."
      },
      "reviewModes": "모드 검토",
      "customDelay": "사용자 지정 {{seconds}}초",
      "zoneIdentity": "구역 식별",
      "manageSensors": "센서 관리",
      "assignSensors": "센서 지정",
      "modeCount": "활성 모드 {{count}}개",
      "notUsedByModesShort": "모드에서 미사용",
      "noSensors": "지정된 센서 없음",
      "expand": "구역 상세 보기 펼치기",
      "entryDelayCount": "진입 지연 {{count}}개",
      "collapse": "구역 상세 보기 접기",
      "emptyState": {
        "title": "첫 보호 구역 만들기",
        "body": "구역은 경비 모드가 보호할 수 있는 영역으로 센서를 묶습니다. 지금 구역을 추가한 다음 발견된 센서를 지정하세요."
      },
      "unassignedEmpty": "발견된 모든 센서가 지정되었습니다",
      "notUsedByModes": "활성화된 경비 모드에서 이 구역을 사용하지 않습니다.",
      "unassignedHelp": "아직 지정되지 않은 새 센서가 여기에 표시됩니다.",
      "emptyZoneHelp": "지금 센서를 지정하거나, 나중에 사용할 기기를 위해 이 구역을 비워 두세요.",
      "modeImpactHelp": "구역 구성원이 변경되면 이 구역을 보호하는 모든 활성화된 모드에 영향을 줍니다.",
      "sensorPickerHelp": "이 구역에서 보호할 센서를 선택하세요. 센서는 둘 이상의 일반 구역에 속할 수 있습니다.",
      "subtitle": "경보 센서를 명확한 보호 영역으로 정리하고 각 구역이 경비 모드에 어떻게 참여하는지 검토합니다.",
      "membershipWarning": "구성원을 변경하면 이 구역을 사용하는 활성화된 모드 {{count}}개에 영향을 줍니다. 저장한 후 해당 모드의 보호 상태를 검토하세요.",
      "unassignedWarning": "이 센서들은 구역이 없어 모든 경비 모드에서 작동합니다. 각각 구역을 선택하세요.",
      "overlapReview": {
        "back": "뒤로",
        "memberships": "구역: {{zones}}",
        "confirm": "공유 구성원 확인",
        "delayConflictTitle": "저장하기 전에 구역 지연을 맞추세요",
        "title": "공유 센서 구성원 확인",
        "modes": "영향을 받을 수 있는 모드: {{modes}}",
        "delayConflict": "{{sensor}}의 유효 지연이 {{mode}}에서 충돌합니다: {{zones}}.",
        "body": "이 센서들은 이미 다른 일반 구역에 속해 있습니다. 저장하기 전에 공유된 보호 설정을 검토하세요.",
        "warning": "공유 센서가 포함된 구역을 하나라도 활성화하면 해당 실제 센서가 보호됩니다. 이벤트는 한 번만 평가됩니다."
      },
      "alsoBelongsTo": "{{zones}}에도 속함",
      "sensorCount_one": "센서 {{count}}개",
      "unassignedDescription_one": "구역에 속하지 않은 센서 {{count}}개",
      "modeCount_one": "활성 모드 {{count}}개",
      "chooseZone": "구역 선택",
      "elsewhere": {
        "updated": "이 구역이 방금 다른 곳에서 변경되었습니다. 변경 내용이 이제 여기에도 표시됩니다.",
        "conflict": "다른 곳에서도 변경됨: {{changes}}. 저장하면 내 버전이 유지됩니다.",
        "deleted": "이 구역은 다른 곳에서 삭제되었습니다. 계속하려면 이 창을 닫으세요."
      },
      "alertOnlyMember": "현재 알림 전용입니다. 알림은 보내지만 경보는 울리지 않습니다. 선택하면 이 구역으로 이동합니다.",
      "zoneNameTaken": "\"{{name}}\"(이)라는 이름의 구역이 이미 있습니다. 다른 이름을 선택하세요."
    },
    "sensorTypes": {
      "door": "문",
      "contact": "접점",
      "window": "창문",
      "pir": "움직임 (PIR)",
      "motion": "움직임",
      "rf": "RF 신호",
      "remote": "리모컨 / 버튼",
      "vibration": "진동",
      "smoke": "연기",
      "co": "일산화탄소",
      "water": "물",
      "unknown": "알 수 없음",
      "camera": "카메라",
      "garage_door": "차고 문",
      "garage": "차고 문",
      "opening": "개구부",
      "laser": "레이저 빔",
      "glass_break": "유리 깨짐",
      "tamper": "변조",
      "gas": "가스",
      "moisture": "누수",
      "leak": "누수",
      "occupancy": "재실",
      "presence": "재실",
      "heat": "열",
      "sound": "소리",
      "safety": "안전"
    },
    "sensors": {
      "title": "센서",
      "managed": "관리되는 센서",
      "unmanaged": "관리되지 않는 센서",
      "integratedRfBridge": "통합 RF Bridge 센서",
      "externalRfBridge": "외부 RF Bridge 호환 센서",
      "external": "외부 센서",
      "custom": "사용자 지정 센서",
      "externalEventNormalization": "외부 이벤트 정규화",
      "addSensor": "센서 추가",
      "promoteToManaged": "관리 대상으로 승격",
      "resetStats": "통계 초기화",
      "clearHistory": "기록 지우기",
      "inject": "주입",
      "reportStatistics": "통계 보고",
      "noCustomSensors": "아직 사용자 지정 센서가 없습니다. 아래에서 추가하거나 승격하면 여기에 표시됩니다.",
      "unmanagedDescription": "활동 기록은 있지만 관리 기록이 없는 항목 {{count}}개",
      "unmanagedHelp": "활동 기록은 있지만 관리 기록이 없음",
      "unmanagedBadge": "관리되지 않음",
      "lastSeen": "마지막 감지",
      "origins": {
        "integratedRfBridge": "RF Bridge 내부",
        "externalRfBridge": "RF Bridge 외부 호환",
        "external": "외부"
      },
      "fields": {
        "sensorId": "센서 ID",
        "sensorIdHelp": "소문자, 숫자, 밑줄만 사용",
        "sensorName": "센서 이름",
        "displayName": "표시 이름",
        "stateOverride": "상태 재정의 (선택 사항)",
        "stateOverrideHelp": "예: 「open」 - 자동 감지하려면 비워 두세요",
        "alarmStateOverride": "경보 상태 재정의 (선택 사항)",
        "alarmStateOverrideHelp": "현재 경보 상태를 사용하려면 비워 두세요",
        "removeFromZones": "구역에서 제거",
        "removeFromZonesHelp": "이 센서를 설정된 모든 경보 구역에서 제거합니다.",
        "removeFromHeatmap": "히트맵에서 제거",
        "removeFromHeatmapHelp": "일반 활동 기록은 유지하면서 히트맵에서 이 센서를 숨깁니다.",
        "clearHistoryHelp": "이 센서의 활동 기록과 히트맵/통계 데이터를 영구적으로 삭제합니다.",
        "eventType": "이벤트 유형",
        "maps": "매핑",
        "label": "레이블",
        "haEventType": "HA 이벤트 유형",
        "mqttPerSensorTopic": "센서별 상태 토픽",
        "mqttGenericSensorEvent": "일반 MQTT sensor_event 토픽",
        "mqttGenericSensorEventHelp": "이 센서는 공유 MQTT sensor_event 토픽으로 수신합니다. 페이로드에 이 센서 ID가 포함되어야 합니다.",
        "activeOpenPayloads": "활성/열림 페이로드",
        "inactiveClosedPayloads": "비활성/닫힘 페이로드",
        "binarySensorEntityHelp": "이 버전에서는 binary_sensor 엔티티만 경보 입력으로 지원됩니다.",
        "sensorType": "센서 유형"
      },
      "bindings": {
        "entityBindings": "엔티티 바인딩",
        "noBindings": "바인딩 없음 - 센서는 RF 이벤트만 수신합니다",
        "addBinding": "바인딩 추가",
        "addEntityBinding": "엔티티 바인딩 추가",
        "entityBinding": "엔티티 바인딩",
        "rfBridgeEvent": "RF Bridge 이벤트",
        "manualOnly": "수동 전용",
        "entityId": "엔티티 ID",
        "activeStates": "활성 상태 (쉼표로 구분)",
        "activeStatesHelp": "기본값: 「on」",
        "kinds": {
          "ha_entity_state": "엔티티 바인딩",
          "rf_bridge_event": "RF Bridge 이벤트",
          "manual": "수동 전용",
          "mqtt_state": "MQTT 상태 토픽",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT 상태 토픽",
        "enableBinding": "바인딩 활성화",
        "mqttHelp": "MQTT 바인딩은 기존 MQTT 기기 메시지를 Home Alarm 센서 이벤트로 변환합니다.",
        "topic": "토픽",
        "topicHelp": "v1.1에서는 와일드카드를 지원하지 않습니다.",
        "payloadFormatText": "텍스트 페이로드",
        "payloadFormatJson": "JSON 페이로드",
        "qos": "QoS",
        "ignoreRetained": "보존된 메시지 무시",
        "ignoreRetainedHelp": "권장합니다. 보존된 MQTT 메시지는 보통 경보를 발령하지 않아야 합니다.",
        "retainedCanTriggerAlarm": "보존된 메시지로 경보가 발령될 수 있음",
        "retainedCanTriggerAlarmHelp": "다시 전달된 보존 상태의 위험을 이해하는 경우에만 활성화하세요.",
        "openPayloads": "열림 페이로드",
        "closedPayloads": "닫힘 페이로드",
        "activePayloads": "활성 페이로드",
        "inactivePayloads": "비활성 페이로드",
        "wetPayloads": "젖음 페이로드",
        "dryPayloads": "마름 페이로드",
        "detectedPayloads": "감지됨 페이로드",
        "clearPayloads": "정상 페이로드",
        "jsonSensorIdPath": "JSON 센서 ID 경로",
        "jsonSensorIdPathHelp": "공유 토픽에 사용하는 점 표기 경로입니다. 예: payload.id",
        "jsonStatePath": "JSON 상태 경로",
        "jsonStatePathHelp": "JSON 모드에서 필수입니다. 예: state 또는 payload.state",
        "jsonEventPath": "JSON 이벤트 경로",
        "jsonEventPathHelp": "선택 사항입니다. 있으면 유도된 이벤트를 덮어씁니다.",
        "jsonNamePath": "JSON 이름 경로",
        "jsonNamePathHelp": "기록/로그 전용 선택적 표시 이름 재정의입니다.",
        "matchSensorId": "센서 ID 일치",
        "matchSensorIdHelp": "하나의 토픽으로 여러 관리 센서에 전달할 수 있도록 공유 JSON 토픽에 권장합니다.",
        "retainedWarning": "다시 전달된 보존 상태가 경보 파이프라인에 들어가기를 명시적으로 원하는 경우가 아니면, 보존된 메시지로 경보가 발령되지 않게 하세요.",
        "validation": {
          "entityIdRequired": "엔티티 ID는 필수입니다",
          "topicRequired": "토픽은 필수입니다",
          "wildcardsNotSupported": "MQTT 와일드카드는 아직 여기서 지원되지 않습니다",
          "invalidQos": "QoS는 0, 1 또는 2여야 합니다",
          "payloadMappingRequired": "텍스트 모드에는 페이로드 매핑을 하나 이상 추가하세요",
          "jsonStatePathRequired": "JSON 상태 경로는 필수입니다",
          "payloadMappingOverlap": "같은 정규화 값이 활성과 비활성을 동시에 의미할 수 없습니다: {{values}}",
          "invalidNumber": "0에서 {{max}} 사이의 정수를 입력하세요."
        },
        "editBinding": "바인딩 편집",
        "normalization": "페이로드 정규화",
        "trimWhitespace": "앞뒤 공백 제거",
        "trimWhitespaceHelp": "일치 여부를 확인하기 전에 공백, 탭, 줄 끝을 제거합니다.",
        "normalizeLineEndings": "줄 끝 정규화",
        "normalizeLineEndingsHelp": "Windows와 Unix 줄 끝을 동일하게 처리합니다.",
        "caseSensitive": "대소문자 구분",
        "caseSensitiveHelp": "활성화하면 ON과 on이 서로 다른 페이로드가 됩니다.",
        "stripSurroundingQuotes": "일치하는 앞뒤 따옴표 제거",
        "stripSurroundingQuotesHelp": "따옴표 문자를 그대로 포함하는 기기를 위한 고급 호환성 옵션입니다.",
        "unknownPayloadPolicy": "알 수 없는 페이로드 동작",
        "rejectKeepState": "거부하고 현재 센서 상태 유지",
        "removeKeepsSensor": "바인딩을 제거해도 관리 센서는 유지되고 센서 ID는 계속 예약됩니다. 센서를 제거하고 ID를 해제하려면 센서 삭제를 사용하세요.",
        "autoClearSeconds": "정상 복귀 시간 (초)",
        "burstAndHealth": "반복 및 감독",
        "retriggerSeconds": "반복 구간 (초)",
        "supervisionHours": "미수신 보고 시간 (시간)",
        "presetHealth": "안내 설정에서도 설정됨: {{fields}}.",
        "supervisionHoursHelp": "이 시간 동안 아무것도 수신되지 않으면 센서를 무응답으로 표시하고 알립니다. 0이나 비워 두면 끕니다.",
        "autoClearSecondsHelp": "발령될 때만 보고하는 센서용입니다. 이 시간이 지나면 정상으로 돌아갑니다. 센서가 자체 정상 값을 보고하면 무시됩니다.",
        "retriggerSecondsHelp": "이 구간 안에서 반복되는 같은 활성 메시지는 하나의 이벤트로 계산됩니다. 코드를 여러 번 보내는 RF 센서에 유용합니다.",
        "entityMissing": "Home Assistant에 {{entity}} 엔티티가 없습니다. 철자를 확인하세요. 엔티티가 생길 때까지 이 센서는 아무것도 보호하지 않습니다."
      },
      "dialogs": {
        "injectEvent": "이벤트 주입",
        "injectHelp": "센서가 작동한 것처럼 센서 이벤트를 경보 파이프라인에 수동으로 발생시킵니다.",
        "resetStatsHelp": "{{name}}의 분석 데이터를 0으로 초기화합니다. 활동 기록은 그대로 유지되며 계속 볼 수 있습니다.",
        "clearHistoryWarning": "이 센서의 모든 날짜에 걸친 활동 로그 항목을 영구적으로 삭제합니다. 이 작업은 되돌릴 수 없습니다. 통계도 0으로 초기화됩니다.",
        "clearHistoryCannotUndo": "이 센서의 모든 날짜에 걸친 활동 로그 항목을 영구적으로 삭제합니다. 이 작업은 되돌릴 수 없습니다.",
        "typeSensorNameToConfirm": "확인하려면 센서 이름을 입력하세요",
        "deleteSensor": "센서 삭제",
        "deleteWarning": "{{name}}의 관리 기록을 제거합니다. 아래에서 명시적으로 지우지 않는 한 활동 기록은 보존됩니다."
      },
      "actions": {
        "injecting": "주입 중...",
        "clearAllHistory": "모든 기록 지우기",
        "addMqttSensor": "MQTT 센서 추가",
        "addCustomSensor": "사용자 지정 센서 추가",
        "addHaEntitySensor": "HA 엔티티 센서 추가",
        "addFromDevices": "기기에서 추가",
        "openRfBridge": "RF Bridge 열기",
        "promoteToMqtt": "MQTT로 승격",
        "promoteToCustom": "사용자 지정으로 승격",
        "promoteToHaEntity": "HA 엔티티로 승격",
        "configureMqttBinding": "MQTT 바인딩 설정",
        "configureEntityBinding": "엔티티 바인딩 설정",
        "injectAccepted": "센서 이벤트가 처리 대상으로 수락되었습니다."
      },
      "validation": {
        "sensorIdRequired": "센서 ID는 필수입니다",
        "sensorIdFormat": "ID는 소문자, 숫자 또는 밑줄이어야 합니다",
        "sensorNameRequired": "센서 이름은 필수입니다",
        "sensorIdExists": "이 ID의 센서가 이미 있습니다",
        "injectFailed": "주입 실패",
        "nameDoesNotMatch": "이름이 일치하지 않습니다 - 확인하려면 센서 이름을 정확히 입력하세요",
        "nameDoesNotMatchClearHistory": "이름이 일치하지 않습니다 - 기록을 지우려면 센서 이름을 정확히 입력하세요",
        "labelRequired": "레이블은 필수입니다",
        "eventTypeRequired": "이벤트 유형은 필수입니다",
        "sensorIdMappingRequired": "sensor_id 필드 매핑은 필수입니다 - 시스템이 센서를 식별해야 합니다",
        "binarySensorRequired": "경보 입력에는 binary_sensor 엔티티를 사용하세요"
      },
      "externalEventHelp": "들어오는 이벤트의 어떤 필드가 sensor_id, 이름, 유형, 상태에 해당하는지 정의하여 사용자 지정 HA 이벤트 유형을 경보 파이프라인에 매핑합니다. 매핑되지 않은 필드는 안전한 대체값을 사용합니다.",
      "noExternalEventSources": "설정된 외부 이벤트 소스가 없습니다.",
      "externalSources": {
        "notes": {
          "sensorId": "센서를 식별합니다",
          "sensorName": "비워 두면 센서 ID를 사용합니다",
          "state": "예: motion 또는 open. 비워 둘 수 있습니다",
          "time": "비워 두면 현재 시간을 사용합니다",
          "unused": "이벤트와 함께 저장되지만 경보 시스템에서는 사용하지 않습니다"
        },
        "add": "외부 이벤트 소스 추가",
        "edit": "외부 이벤트 소스 편집"
      },
      "sections": {
        "integratedRfBridge": "통합 RF Bridge 센서",
        "integratedRfBridgeDesc": "통합 RF Bridge 페어링 및 가져오기 흐름이 소유한 센서입니다.",
        "mqtt": "MQTT 센서",
        "mqttDesc": "MQTT 일반 sensor_event 페이로드 또는 센서별 MQTT 상태 토픽 바인딩으로 작동하는 센서입니다.",
        "haEntity": "HA 엔티티 센서",
        "haEntityDesc": "경보 입력으로 바인딩된 Home Assistant binary_sensor 엔티티입니다.",
        "custom": "사용자 지정 센서",
        "customDesc": "전용 소스 관리자에 속하지 않는 수동, 플레이스홀더, 테스트 또는 외부 통합 센서입니다.",
        "unmanaged": "관리되지 않는 센서",
        "unmanagedDesc": "활동 기록은 있지만 관리 기록이 없는 센서입니다.",
        "externalNormalization": "외부 이벤트 정규화",
        "externalNormalizationDesc": "들어오는 이벤트의 어떤 필드가 센서 ID, 이름, 유형, 상태, 이벤트에 해당하는지 정의하여 사용자 지정 Home Assistant 이벤트 유형을 경보 파이프라인에 매핑합니다."
      },
      "empty": {
        "noRfBridgeSensors": "통합 RF Bridge 센서가 없습니다. RF Bridge 탭에서 센서를 페어링하거나 가져오세요.",
        "noMqttSensors": "아직 MQTT 센서가 없습니다.",
        "noHaEntitySensors": "HA 엔티티 센서가 없습니다. 기기 -> 경보 입력에서 추가하세요.",
        "noCustomSensors": "아직 사용자 지정 센서가 없습니다."
      },
      "warnings": {
        "rfBridgeDisabled": "통합 RF Bridge가 비활성화되어 있습니다. 기존 RF 센서는 기록, 구역, 설정에서 계속 사용할 수 있지만 실시간 RF 수신은 비활성화됩니다.",
        "mqttDisabled": "MQTT 브리지가 비활성화되어 있습니다. 기존 MQTT 센서는 저장되어 있지만 MQTT 업데이트를 받지 않습니다."
      },
      "details": {
        "genericMqttSensorEvent": "일반 MQTT sensor_event 소스",
        "entity": "엔티티",
        "rfBridgeBinding": "RF Bridge 바인딩",
        "sourceHint": "소스",
        "format": "형식"
      },
      "badges": {
        "haEntityExposed": "HA 엔티티로 노출됨",
        "internalOnly": "내부 전용"
      },
      "delete": {
        "title": "센서 삭제",
        "description": "{{name}}({{id}})과(와) 모든 활성 바인딩을 영구적으로 삭제합니다.",
        "dependencies": "영향을 받는 활성 설정",
        "bindingsRemoved": "바인딩 {{count}}개가 제거됩니다.",
        "membershipsRemoved": "구역 또는 모드 구성원 {{count}}개가 제거됩니다.",
        "rulesDisabled": "센서 알림 또는 레시피 규칙 {{count}}개가 비활성화됩니다.",
        "historyPreserved": "과거 활동과 분석은 계속 볼 수 있습니다.",
        "releaseId": "센서 ID {{id}}을(를) 즉시 다시 사용할 수 있게 됩니다.",
        "confirm": "센서 삭제",
        "success": "{{name}}이(가) 삭제되었습니다. ID {{id}}을(를) 이제 사용할 수 있습니다.",
        "failed": "센서를 삭제할 수 없습니다.",
        "instanceMismatch": "대화 상자를 연 후 이 센서가 변경되었습니다. 삭제하기 전에 새로고침하세요.",
        "idNowAvailable": "ID {{id}}을(를) 이제 사용할 수 있습니다."
      },
      "help": {
        "openAria": "센서 도움말 열기",
        "links": {
          "custom": "사용자 지정 센서의 작동 방식",
          "ha": "Home Assistant 엔티티 센서의 작동 방식",
          "rf": "RF 센서 소유권의 작동 방식",
          "mqtt": "MQTT 센서 바인딩의 작동 방식",
          "unmanaged": "관리되지 않는 활동 소스 검토",
          "externalEvents": "외부 이벤트 정규화의 작동 방식"
        },
        "panelDescription": "RF, MQTT, Home Assistant, 사용자 지정 통합 전반에서 센서 식별, 소스 바인딩, 경보 참여, 진단을 관리합니다."
      },
      "modern": {
        "filters": {
          "all": "전체",
          "custom": "사용자 지정",
          "unmanaged": "관리되지 않음",
          "event_mappings": "이벤트 매핑",
          "source": "소스별 필터",
          "status": "상태별 필터",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "카메라"
        },
        "details": {
          "zone": "구역",
          "origin": "출처",
          "policy": "정책",
          "bindings": "바인딩",
          "currentState": "현재 상태",
          "bindingHealth": "바인딩 상태",
          "activeModes": "활성 모드",
          "sourceBinding": "소스 및 바인딩",
          "participation": "경보 참여",
          "zoneModes": "구역 및 모드 영향",
          "identity": "식별 및 참여",
          "normalPolicy": "일반 경보 참여"
        },
        "title": "센서",
        "summary": {
          "enabled": "활성화됨",
          "disabled": "비활성화됨",
          "unassigned": "미지정",
          "alertOnly": "알림 전용",
          "label": "센서 요약",
          "attention": "확인 필요",
          "total": "관리되는 센서"
        },
        "status": {
          "enabled": "활성화됨",
          "disabled": "비활성화됨",
          "alert_only": "알림 전용",
          "unassigned": "미지정",
          "all": "모든 상태",
          "needs_attention": "확인 필요"
        },
        "actions": {
          "configure": "설정",
          "openRf": "RF Bridge 열기",
          "openMqtt": "MQTT 관리자 열기",
          "openZones": "구역 열기",
          "openModes": "모드 열기",
          "addMapping": "매핑 추가",
          "openAlerts": "센서 알림 열기",
          "more": "센서 동작 더보기",
          "expand": "센서 상세 보기 펼치기",
          "collapse": "센서 상세 보기 접기",
          "splitCameraChannel": "센서 분리",
          "channelSplit": "감지가 별도의 센서로 이동되었습니다. 구역에서 해당 센서의 구역을 지정하세요."
        },
        "addSensor": "센서 추가",
        "badges": {
          "alertOnly": "알림 전용",
          "unassigned": "미지정"
        },
        "groups": {
          "count": "항목 {{count}}개",
          "mqtt": {
            "title": "MQTT 센서",
            "description": "일반 MQTT 이벤트 또는 상태 토픽 바인딩으로 작동하는 센서입니다."
          },
          "custom": {
            "title": "사용자 지정 센서",
            "description": "RUBISE가 직접 관리하는 수동 및 외부 통합 센서입니다."
          },
          "unmanaged": {
            "title": "관리되지 않는 센서",
            "description": "아직 관리되는 센서 식별자가 없는 활동 기록입니다."
          },
          "attention": "{{count}}개 확인 필요",
          "ha_entity": {
            "title": "Home Assistant 엔티티 센서",
            "description": "경보 입력으로 바인딩된 Home Assistant 엔티티입니다."
          },
          "integrated_rf_bridge": {
            "title": "통합 RF Bridge 센서",
            "description": "통합 RF Bridge가 소유한 페어링된 센서입니다."
          },
          "event_mappings": {
            "title": "외부 이벤트 정규화",
            "description": "사용자 지정 Home Assistant 이벤트를 정규화된 센서 활동으로 변환하는 매핑입니다."
          },
          "camera": {
            "title": "카메라 센서",
            "description": "중앙 센서 파이프라인으로 관리되는 카메라 감지입니다."
          },
          "count_one": "항목 {{count}}개"
        },
        "addFromHa": "Home Assistant에서 추가",
        "pairRf": "RF 센서 페어링",
        "search": "센서 검색",
        "addMqtt": "MQTT 센서 추가",
        "health": {
          "healthy": "바인딩 정상",
          "available": "엔티티 사용 가능",
          "sourceUnavailable": "소스를 사용할 수 없음",
          "manual": "자동 바인딩 없음",
          "missingBinding": "필수 바인딩 누락",
          "deviceIssue": "기기 확인 필요"
        },
        "addCustom": "사용자 지정 센서 추가",
        "lastActivity": "마지막 활동: {{value}}",
        "empty": {
          "noMatchesTitle": "일치하는 센서 없음",
          "noMappings": "현재 필터와 일치하는 외부 이벤트 매핑이 없습니다.",
          "noUnmanaged": "현재 필터와 일치하는 관리되지 않는 활동 기록이 없습니다.",
          "noMatches": "검색어나 필터를 변경하거나, 이 소스에 센서를 추가하세요."
        },
        "subtitle": "센서 식별, 소스 바인딩, 경보 참여, 구역, 활동, 진단을 관리합니다."
      },
      "guidedTest": {
        "setup": {
          "zones": "구역",
          "sensors": "센서",
          "phases": "테스트 단계",
          "name": "세션 이름",
          "duration": "세션 지속 시간",
          "namePlaceholder": "설치 테스트",
          "noMode": "기준 모드 없음",
          "session": "테스트 세션 설정",
          "mode": "기준 경비 모드",
          "acknowledge": "섀도 테스트이며 실제 경보는 해제된 상태로 유지된다는 것을 이해했습니다.",
          "readers": "자격 증명 리더기",
          "notificationTarget": "알림 대상",
          "credentials": "자격 증명 및 리더기",
          "actionTargets": "동작 및 사이렌 대상",
          "outputs": "알림 및 출력",
          "credentialsHelp": "섀도 세션 중에 사용할 수 있는 실제 자격 증명과 리더기를 선택하세요.",
          "outputsHelp": "선택 사항인 알림 및 출력 대상을 선택하세요. 알림은 일반 전달 경로를 사용합니다. 선택한 출력은 명시적인 확인과 관리자 PIN 인증 후에만 실행됩니다.",
          "sessionType": "세션 유형",
          "presets": "빠른 테스트 프리셋"
        },
        "metrics": {
          "passed": "통과",
          "attention": "확인 필요",
          "total": "선택됨",
          "progress": "진행률",
          "credentials": "관찰된 자격 증명"
        },
        "actions": {
          "pause": "일시 중지",
          "resume": "재개",
          "start": "테스트 시작",
          "finish": "테스트 종료",
          "sessions": "테스트 세션",
          "run": "안내 테스트 실행",
          "inaccessible": "접근 불가로 표시",
          "needsReview": "검토 필요",
          "retest": "재테스트",
          "skip": "건너뛰기",
          "sendNotification": "테스트 알림 보내기",
          "testOutput": "집중 테스트 실행",
          "adminPin": "관리자 PIN",
          "liveTitle": "집중 실시간 출력 테스트",
          "rehearseDelays": "섀도 지연 리허설 실행",
          "none": "이 세션에 선택된 동작 또는 사이렌 대상이 없습니다.",
          "confirmOutput": "{target}에 대한 집중 실시간 테스트를 실행할까요? 선택한 기기가 켜지거나 소리를 내거나 움직일 수 있습니다. 경보 상태는 변경되지 않습니다.",
          "liveWarning": "이 선택적 테스트는 선택한 기기를 작동시킬 수 있습니다. 명시적인 확인과 관리자 PIN이 필요합니다. RUBISE의 경비를 설정하거나 해제하지 않습니다."
        },
        "tabs": {
          "reports": "보고서",
          "session": "테스트 세션"
        },
        "phases": {
          "delays": "지연 검토",
          "review": "최종 검토",
          "credentials": "자격 증명 테스트",
          "walk_test": "센서 워크 테스트",
          "notifications": "알림 검토",
          "actions": "동작 및 출력 검토"
        },
        "events": "관찰된 이벤트",
        "title": "경보 안내 테스트",
        "session": {
          "expires": "세션 만료: {{value}}"
        },
        "phaseResult": {
          "reviewed": "섀도 모드에서 검토되었으며, 통제된 실시간 확인이 여전히 필요할 수 있습니다.",
          "inaccessible": "이 세션 중에는 안전하게 접근할 수 없었습니다."
        },
        "waiting": "실제 센서 활동을 기다리는 중...",
        "reports": {
          "empty": "아직 사용할 수 있는 안내 테스트 보고서가 없습니다.",
          "json": "JSON 다운로드",
          "csv": "CSV 다운로드"
        },
        "shadow": {
          "title": "섀도 테스트: 실제 경보는 해제된 상태로 유지됩니다",
          "body": "선택한 실제 센서와 자격 증명 이벤트는 진입 지연 시작, 경보 발령, 레시피 실행, 하드웨어 제어 없이 관찰만 됩니다."
        },
        "notReady": "준비 상태 점검을 통과하기 전에는 테스트를 시작할 수 없습니다.",
        "errors": {
          "acknowledge": "시작하기 전에 섀도 테스트의 안전 제한 사항을 확인하세요.",
          "popupBlocked": "브라우저가 인쇄 창을 차단했습니다. Home Assistant에서 팝업을 허용한 후 다시 시도하세요."
        },
        "phaseHelp": {
          "review": "보고서를 완료하기 전에 결과, 제한 사항, 후속 작업을 확인하세요.",
          "delays": "실시간 카운트다운을 시작하지 않고 선택한 모드의 진입 및 퇴실 시간을 검토합니다.",
          "actions": "사이렌, 릴레이, MQTT, ESPHome, 레시피 출력을 검토합니다. 이 섀도 세션은 이들을 작동시키지 않습니다.",
          "notifications": "라우팅을 검토하고, 전달 확인이 필요하면 기존의 통제된 알림 테스트를 사용하세요.",
          "credentials": "승인된 자격 증명을 일반 리더기에 대세요. 스캔은 관찰되지만 경보 동작은 실행되지 않습니다.",
          "walk_test": "선택한 실제 센서를 각각 작동시키세요. 접점 센서는 열었다 닫아야 하며, 움직임 센서는 한 번 작동시키면 됩니다."
        },
        "subtitle": "통제된 섀도 세션에서 센서, 자격 증명, 지연, 알림, 출력을 확인합니다.",
        "status": {
          "passed": "통과",
          "needs_review": "검토 필요",
          "skipped": "건너뜀",
          "active": "활성",
          "paused": "일시 중지됨",
          "cancelled": "취소됨",
          "expired": "만료됨",
          "failed": "실패",
          "unavailable": "사용할 수 없음",
          "denied": "거부됨",
          "waiting": "대기 중",
          "starting": "시작 중",
          "completed": "완료됨",
          "recognized": "인식됨",
          "in_progress": "진행 중",
          "inaccessible": "접근 불가",
          "idle": "실행 중 아님"
        },
        "event": {
          "pause": "테스트 일시 중지됨",
          "start": "테스트 시작됨",
          "resume": "테스트 재개됨",
          "finish": "테스트 종료됨",
          "cancel": "테스트 취소됨",
          "skip": "센서 건너뜀",
          "credential_observed": "자격 증명 관찰됨",
          "phase_result": "단계 결과 기록됨",
          "retest_sensor": "센서 재테스트 시작됨",
          "sensor_observed": "실제 센서 관찰됨",
          "needs_review": "센서가 검토 대상으로 표시됨",
          "observation_ignored": "안전하지 않은 관찰 무시됨",
          "inaccessible": "센서가 접근 불가로 표시됨",
          "out_of_scope_sensor_observed": "범위 밖 센서를 안전하게 관찰함"
        },
        "unknownReader": "알 수 없는 리더기",
        "confirm": {
          "finish": "이 안내 테스트를 종료하고 보고서를 만들까요?",
          "cancel": "이 안내 테스트를 취소할까요? 이미 수집된 관찰 결과는 보고서에 남습니다.",
          "finishIncomplete": "선택한 센서 {{count}}개가 아직 완료되지 않았습니다. 테스트를 종료하고 확인 필요로 기록할까요?"
        },
        "credentials": {
          "waiting": "설정된 리더기에 실제 자격 증명을 대세요. 인식은 기록되지만 경보 동작은 실행되지 않습니다."
        },
        "presets": {
          "credentials": "자격 증명 및 리더기",
          "full_installation": "전체 설치",
          "sensors": "모든 경보 센서",
          "notifications": "알림만",
          "actions": "사이렌 및 동작만"
        },
        "sessionTypes": {
          "selected_sensors": "선택한 센서",
          "selected_zones": "선택한 구역",
          "full_installation": "전체 설치",
          "failed_items_retest": "실패한 항목 재테스트",
          "post_maintenance": "정비 후 점검"
        },
        "delays": {
          "exit": "퇴실 지연",
          "entry": "진입 지연",
          "trigger": "발령 지연",
          "mode": "기준 모드",
          "noMode": "시간 설정을 리허설하려면 세션을 만들 때 기준 모드를 선택하세요."
        },
        "readiness": {
          "warningTitle": "준비 상태 경고",
          "session_already_active": "안내 테스트 세션이 이미 진행 중입니다.",
          "alarm_not_disarmed": "안내 테스트를 시작하기 전에 경비를 해제하세요.",
          "system_restore_active": "시스템 복원 작업이 끝날 때까지 기다리세요.",
          "rf_pairing_active": "RF 페어링이 진행 중이며 센서 관찰에 영향을 줄 수 있습니다.",
          "sos_incident_active": "테스트하기 전에 진행 중인 SOS 또는 강요 사건을 해결하세요.",
          "alarm_transition_or_incident_active": "진행 중인 경보 전환 또는 사건이 끝날 때까지 기다리세요.",
          "credential_enrollment_active": "자격 증명 등록이 진행 중이며 자격 증명 관찰에 영향을 줄 수 있습니다."
        },
        "notifications": {
          "none": "이 세션에 선택된 알림 대상이 없습니다."
        }
      },
      "mqttHealth": {
        "turnOn": "켜기",
        "online": "온라인",
        "offline": "오프라인",
        "silent": "무응답",
        "tamper": "변조",
        "connection": "연결",
        "unknown": "알 수 없음",
        "batteryLabel": "배터리",
        "refresh": "새로고침",
        "signal": "신호",
        "lastMessage": "마지막 메시지",
        "state": "상태: {{value}}",
        "title": "MQTT 기기",
        "recent": "최근 메시지",
        "battery": "배터리 {{value}}%",
        "subscribed": "수신 대기 중인 토픽",
        "batteryLow": "배터리 부족 {{value}}%",
        "importZigbee2mqtt": "Zigbee2MQTT에서 가져오기",
        "notReported": "기기에서 보고하지 않음",
        "listenFailed": "수신 대기를 시작할 수 없습니다.",
        "listen": "다음 메시지 수신 대기",
        "listening": "2분 동안 수신 대기 중입니다. 지금 센서를 작동시키세요.",
        "noRecent": "최근 메시지가 없습니다. 수신 대기를 사용한 다음 센서를 작동시키세요.",
        "inputOff": "MQTT 센서 입력이 꺼져 있습니다. 켤 때까지 MQTT 센서는 무시됩니다."
      }
    },
    "sensorAlerts": {
      "title": "센서 알림",
      "rules": "규칙",
      "addRule": "규칙 추가",
      "enable": "센서 알림 활성화",
      "enableDescription": "경보 외에도 개별 센서가 작동할 때 알림을 보냅니다",
      "noRules": "설정된 규칙이 없습니다. 개별 센서의 알림을 받으려면 규칙을 추가하세요.",
      "addRuleDialog": "센서 알림 규칙 추가",
      "editRuleDialog": "센서 알림 규칙 편집",
      "deleteRule": "규칙 삭제",
      "monitoring": {
        "title": "Home Assistant 이진 센서 알림",
        "description": "Home Assistant 이진 센서 알림은 경보가 해제된 상태에서도 선택한 센서가 활동을 감지하면 알려줍니다. 경보를 발령하거나 경보 상태를 변경하지 않습니다.",
        "notAlarm": "Home Assistant 이진 센서 알림은 경비 설정과 독립적입니다. 알림과 이벤트는 보내지만 경보를 발령하지 않습니다."
      },
      "tabs": {
        "rules": "규칙",
        "active": "최근 알림",
        "settings": "설정"
      },
      "actions": {
        "addRule": "알림 규칙 추가",
        "addMonitoringAlert": "Home Assistant 이진 센서 알림 추가",
        "addRuleShort": "규칙 추가",
        "test": "테스트",
        "edit": "편집",
        "delete": "삭제",
        "acknowledge": "확인",
        "mute": "1시간 동안 음소거",
        "muteUntilCleared": "해제될 때까지 음소거",
        "save": "저장",
        "cancel": "취소",
        "createAlert": "알림 만들기",
        "selectSensors": "센서 선택",
        "selectZones": "구역 선택",
        "selectTargets": "대상 선택",
        "advancedSettings": "고급 설정",
        "saveSelection": "선택 저장",
        "saveTargets": "대상 저장",
        "saveAdvanced": "고급 설정 저장",
        "addSensorAlert": "알림 규칙 추가",
        "refreshHelp": "센서 알림 규칙과 최근 알림 상태 다시 불러오기"
      },
      "dialog": {
        "addTitle": "센서 알림 추가",
        "editTitle": "센서 알림 편집",
        "subtitle": "선택한 센서나 구역이 활성화되면 알림을 보냅니다. 경보는 발령되지 않습니다.",
        "selectSensorsTitle": "센서 선택",
        "selectTargetsTitle": "알림 대상 선택",
        "advancedTitle": "고급 설정",
        "selectMonitoringSensorsTitle": "모니터링 센서 선택"
      },
      "alertTypes": {
        "default": {
          "title": "기본 - 모든 센서 활동",
          "description": "선택한 센서가 변경되거나 활성화되면 알립니다."
        },
        "activity": {
          "title": "활동 감지됨",
          "description": "움직임, 재실, 진동, 존재, 소리 센서용입니다."
        },
        "opened": {
          "title": "문/창문 열림",
          "description": "문, 창문, 대문, 차고 문, 우편함 센서용입니다."
        },
        "leftOpen": {
          "title": "열린 채 방치됨",
          "description": "문, 창문, 대문 또는 차고 문이 너무 오래 열려 있으면 알립니다."
        },
        "safety": {
          "title": "안전 위험 감지됨",
          "description": "누수, 연기, CO, 가스, 열, 안전 센서용입니다."
        },
        "deviceHealth": {
          "title": "기기 확인 필요",
          "description": "배터리 부족, 변조, 문제, 사용 불가 또는 오래된 센서용입니다."
        },
        "unavailable": {
          "title": "센서 사용 불가",
          "description": "선택한 센서가 계속 사용할 수 없으면 알립니다."
        },
        "silent": {
          "title": "센서가 너무 오래 무응답",
          "description": "선택한 센서가 너무 오랫동안 보고하지 않으면 알립니다."
        },
        "custom": {
          "title": "사용자 지정 이진 알림",
          "description": "발령 동작을 직접 선택합니다."
        }
      },
      "steps": {
        "template": "템플릿 선택"
      },
      "fields": {
        "ruleName": "규칙 이름",
        "sensors": "센서",
        "targets": "대상",
        "zones": "구역",
        "eventTypes": "이벤트 유형",
        "onlySpecificModes": "특정 모드에서만",
        "notifyGroups": "그룹에 알림",
        "notifySpecificDevices": "특정 기기에 알림",
        "cooldown": "쿨다운",
        "cooldownSeconds": "쿨다운 (초)",
        "ruleEnabled": "규칙 활성화",
        "sensor": "센서",
        "trigger": "발령 조건",
        "duration": "지속 시간 (초)",
        "noActivityDuration": "활동 없음 지속 시간 (초)",
        "notificationGroups": "알림 그룹",
        "repeat": "알림 반복",
        "repeatInterval": "반복 간격",
        "notifyOnClear": "정상 복귀 시 알림",
        "title": "알림 이름",
        "message": "사용자 지정 메시지",
        "messagePreview": "메시지 미리보기",
        "fireEvents": "Home Assistant 이벤트 발생",
        "defaultGroup": "기본 알림 그룹",
        "showAcknowledged": "확인된 알림 표시",
        "severity": "심각도",
        "category": "카테고리",
        "alertType": "알림 유형",
        "searchSensors": "센서 검색...",
        "notify": "알림",
        "summary": "요약",
        "advancedOptions": "고급 옵션",
        "notifyWhen": "알림 시점",
        "waitBeforeNotifying": "알리기 전 대기 시간",
        "activeStates": "활성 상태",
        "clearStates": "정상 상태",
        "alarmStateCondition": "경보 상태가 다음일 때만",
        "groups": "그룹",
        "mobileDevices": "모바일 기기",
        "customEventTargets": "사용자 지정 이벤트 대상",
        "sendTo": "보낼 곳",
        "off": "끔",
        "source": "소스",
        "schedule": "스케줄",
        "searchZones": "구역 검색",
        "devices": "기기",
        "modeFilter": "모드 필터",
        "searchMonitoringSensors": "모니터링 센서 검색",
        "unknownBinaryClass": "알 수 없는 이진 클래스"
      },
      "types": {
        "specificSensors": "특정 센서",
        "zone": "구역"
      },
      "eventTypes": {
        "any": "모든 이벤트",
        "motion": "움직임",
        "contact": "접점 (열림/닫힘)",
        "signal": "신호 끊김",
        "vibration": "진동",
        "smoke": "연기",
        "co": "CO",
        "water": "물",
        "activity": "활동"
      },
      "categories": {
        "activity": "활동",
        "safety": "안전",
        "maintenance": "유지 관리",
        "perimeter": "외곽",
        "deviceHealth": "기기 상태",
        "custom": "사용자 지정"
      },
      "severity": {
        "info": "정보",
        "warning": "경고",
        "critical": "심각",
        "emergency": "긴급"
      },
      "templates": {
        "activityDetected": {
          "title": "활동 감지됨",
          "description": "움직임, 재실, 진동, 소리 또는 존재 활동에 사용하세요."
        },
        "opened": {
          "title": "문/창문 열림",
          "description": "문, 창문, 개구부, 차고 문에 사용하세요."
        },
        "leftOpen": {
          "title": "열린 채 방치됨",
          "description": "문, 창문 또는 개구부가 한동안 활성 상태로 유지되면 알립니다."
        },
        "waterLeak": {
          "title": "누수",
          "description": "누수 또는 습기 센서용 심각 알림입니다."
        },
        "smokeFire": {
          "title": "연기 / 화재",
          "description": "연기 또는 열 센서용 긴급 알림입니다."
        },
        "coGas": {
          "title": "CO / 가스",
          "description": "일산화탄소 또는 가스 센서용 긴급 알림입니다."
        },
        "tamperDetected": {
          "title": "변조 감지됨",
          "description": "변조 또는 문제 센서용 심각 알림입니다."
        },
        "batteryLow": {
          "title": "배터리 부족",
          "description": "배터리 또는 문제 센서용 유지 관리 알림입니다."
        },
        "sensorUnavailable": {
          "title": "센서 사용 불가",
          "description": "Home Assistant 이진 센서가 계속 사용할 수 없으면 경고합니다."
        },
        "sensorSilent": {
          "title": "센서가 너무 오래 무응답",
          "description": "관리되는 센서 또는 이진 센서가 너무 오랫동안 보고하지 않으면 경고합니다."
        },
        "customBinary": {
          "title": "사용자 지정 Home Assistant 이진 센서 알림",
          "description": "관리되는 센서 또는 binary_sensor 엔티티에 대한 사용자 지정 알림을 만듭니다."
        }
      },
      "triggers": {
        "becomesActive": "센서가 활성화됨",
        "staysActive": "센서가 한동안 활성 상태로 유지됨",
        "becomesInactive": "센서가 비활성화됨",
        "anyChange": "센서 상태가 변경됨",
        "unavailableFor": "센서를 사용할 수 없음",
        "noActivityFor": "센서가 한동안 보고하지 않음"
      },
      "durations": {
        "immediately": "즉시",
        "seconds30": "30초",
        "minute1": "1분",
        "minutes5": "5분",
        "minutes10": "10분",
        "minutes30": "30분",
        "hour1": "1시간",
        "hours24": "24시간",
        "custom": "사용자 지정"
      },
      "summary": {
        "selectedSensor": "선택한 센서",
        "selectedSensors": "선택한 센서",
        "noSensorsSelected": "0개 선택됨",
        "noTargetsSelected": "선택된 대상 없음",
        "oneSensor": "센서 1개",
        "sensorCount": "센서 {{count}}개",
        "targetCount": "대상 {{count}}개",
        "zoneCount": "구역 {{count}}개",
        "default": "{{sensor}}에서 활동이 감지되면 {{targets}}에 알립니다.",
        "activity": "{{sensor}}에서 활동이 감지되면 {{targets}}에 알립니다.",
        "opened": "{{sensor}}이(가) 열리면 {{targets}}에 알립니다.",
        "leftOpen": "{{sensor}}이(가) {{duration}} 동안 열려 있으면 {{targets}}에 알립니다.",
        "safety": "{{sensor}}에서 안전 위험이 감지되면 {{targets}}에 알립니다.",
        "deviceHealth": "{{sensor}}에 확인이 필요하면 {{targets}}에 알립니다.",
        "unavailable": "{{sensor}}을(를) 계속 사용할 수 없으면 {{targets}}에 알립니다.",
        "silent": "{{sensor}}이(가) {{duration}} 동안 보고하지 않으면 {{targets}}에 알립니다.",
        "custom": "선택한 발령 조건에 따라 {{sensor}}이(가) {{targets}}에 알립니다.",
        "binarySensorWithSeverity": "이진 센서 {{sensors}}개 -> 대상 {{targets}}개 · {{severity}}",
        "managedSensorWithSeverity": "관리되는 센서 {{sensors}}개 -> 대상 {{targets}}개 · {{severity}}",
        "zoneWithSeverity": "구역 {{sensors}}개 -> 대상 {{targets}}개 · {{severity}}",
        "sensorCount_one": "센서 {{count}}개",
        "targetCount_one": "대상 {{count}}개",
        "zoneCount_one": "구역 {{count}}개"
      },
      "conditions": {
        "always": "항상",
        "disarmedOnly": "해제된 상태에서만",
        "armedOnly": "경비 중일 때만",
        "selectedStates": "선택한 경보 상태"
      },
      "discovery": {
        "recommended": "권장 Home Assistant 센서",
        "rubiseManaged": "RUBISE 관리 센서",
        "sourceManaged": "RF Bridge / MQTT 센서",
        "otherBinary": "기타 Home Assistant 이진 센서",
        "usesDevicesDiscovery": "후보 검색은 기기 보기의 데이터 모델을 재사용합니다.",
        "custom": "사용자 지정",
        "recommendedManaged": "권장 관리 센서",
        "recommendedBinary": "권장 이진 센서",
        "securityBinary": "보안 이진 센서",
        "deviceHealthBinary": "기기 상태 이진 센서",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA 엔티티"
      },
      "help": {
        "numericThresholds": "온도, 습도, CO2 또는 기타 숫자 임계값에는 먼저 Home Assistant 임계값 또는 템플릿 binary_sensor를 만든 다음 여기에 추가하세요.",
        "binaryOnly": "이번에는 Home Assistant 엔티티 대상이 binary_sensor로 제한되지만, Home Assistant 이진 센서 알림은 관리되는 RUBISE 센서도 직접 감시할 수 있습니다.",
        "canAlsoTriggerAlarm": "알림만 추가합니다. 관리되는 센서가 구역에서도 사용되면 경비 중일 때 경보를 발령할 수 있습니다.",
        "numericSensorsUnsupported": "숫자 센서는 아직 Home Assistant 이진 센서 알림에서 지원되지 않습니다.",
        "safetyBinarySensor": "안전 센서는 보통 심각 또는 긴급 심각도를 사용해야 합니다.",
        "severityBehavior": "심각도는 선택한 대상이 사용하는 알림 동작을 제어합니다.",
        "notificationOnly": "센서 알림은 알림과 이벤트만 보냅니다. 경보를 발령하지 않습니다.",
        "rulesIntro": "센서 알림은 센서나 구역이 활성화되면 선택한 대상에 알립니다. 경보가 해제된 상태에서도 작동하며 경보를 발령하지 않습니다.",
        "recentAlerts": "최근 센서 알림 발생 내역이 여기에 표시됩니다. 이 탭에서 알림을 직접 추가하지는 않습니다."
      },
      "sourceTypes": {
        "sensorRule": "센서 규칙",
        "zoneRule": "구역 규칙",
        "binaryRule": "이진 센서 규칙",
        "managedSensors": "관리되는 센서",
        "zones": "구역",
        "homeAssistantBinarySensors": "Home Assistant 이진 센서"
      },
      "schedule": {
        "always": "항상 활성",
        "scheduled": "예약됨",
        "disabled": "비활성화됨",
        "from": "활성 시작",
        "to": "활성 종료",
        "timezone": "스케줄 시간",
        "scheduledRange": "예약됨 {{start}}-{{end}}",
        "overnightHelp": "야간 범위를 지원합니다. 예를 들어 22:00부터 06:00은 선택한 날에 시작해 다음 날 아침까지 이어집니다."
      },
      "zonePicker": {
        "title": "구역 선택",
        "subtitle": "구역 규칙은 선택한 각 구역에 현재 지정된 센서를 자동으로 포함합니다.",
        "sensorCount": "센서 {{count}}개",
        "emptyWarning": "이 구역에는 지정된 센서가 없습니다.",
        "emptyBadge": "빈 구역",
        "sensorCount_one": "센서 {{count}}개"
      },
      "preview": {
        "willNotify": "알림 대상:"
      },
      "empty": {
        "noSensors": "발견된 센서 없음",
        "noRulesTitle": "아직 센서 알림 규칙 없음",
        "noRulesBody": "움직임, 문, 누수, 연기, 배터리, 변조 또는 사용할 수 없는 센서에 대한 알림을 만드세요. 센서 알림은 경보가 해제된 상태에서도 알림을 보냅니다.",
        "noRules": "설정된 Home Assistant 이진 센서 알림 규칙이 없습니다. 경보가 해제된 상태에서도 선택한 센서의 알림을 받으려면 규칙을 추가하세요.",
        "noActiveAlerts": "최근 센서 알림이 없습니다.",
        "noRecentAlertsTitle": "최근 센서 알림이 없습니다.",
        "noRecentAlertsBody": "센서 알림 규칙이 발생하면 규칙, 센서, 심각도, 대상, 시간과 함께 여기에 표시됩니다."
      },
      "status": {
        "active": "활성",
        "critical": "심각",
        "acknowledged": "확인됨"
      },
      "validation": {
        "ruleNameRequired": "규칙 이름은 필수입니다",
        "selectSensor": "센서를 하나 이상 선택하세요",
        "selectZone": "구역을 하나 이상 선택하세요",
        "selectEventType": "이벤트 유형을 하나 이상 선택하세요",
        "selectTarget": "알림 대상을 하나 이상 선택하세요",
        "invalidSchedule": "스케줄 시간 범위를 수정하세요.",
        "invalidCooldown": "0에서 86400초 사이의 쿨다운을 입력하세요."
      },
      "description": "경보가 해제된 상태에서도 선택한 센서의 알림을 보냅니다.",
      "saved": "센서 알림이 저장되었습니다.",
      "alertSent": "테스트 알림을 보냈습니다.",
      "confirmDelete": "이 센서 알림 규칙을 삭제할까요?",
      "sections": {
        "managed": "관리되는 센서",
        "binary": "Home Assistant 이진 센서"
      },
      "sources": {
        "managed": "관리되는 센서",
        "managedShort": "관리됨",
        "binary": "Home Assistant 이진 센서",
        "binaryShort": "HA 이진",
        "zone": "구역",
        "zoneShort": "구역"
      },
      "cooldowns": {
        "none": "쿨다운 없음"
      },
      "alertOnly": {
        "label": "알림 전용 모드",
        "badge": "알림 전용",
        "help": "선택한 관리 센서를 발령하지 않는 알림 전용 구역으로 이동합니다. 센서 알림은 보낼 수 있지만 해당 구역에서는 주 경보를 발령하지 않습니다.",
        "zoneName": "알림 전용 센서",
        "unassignWhenUnchecked": "선택을 해제하면 RUBISE가 선택한 관리 센서를 알림 전용 구역에서 제거하고 지정되지 않은 상태로 둘 수 있습니다.",
        "confirmTitle": "센서를 알림 전용으로 이동할까요?",
        "confirmMessage": "선택한 일부 센서가 경보 구역에 지정되어 있습니다. 알림 전용으로 이동하면 해당 구역에서 제거됩니다.",
        "confirmMove": "알림 전용으로 이동",
        "secondaryHelp": "경보 발령 조건으로 만들지 않고 감시만 하려는 센서에 사용하세요."
      },
      "settings": {
        "description": "새 센서 알림 규칙에 자체 대상, 심각도, 쿨다운이 지정되지 않았을 때 이 기본값이 사용됩니다. 스케줄은 자동으로 Home Assistant 시간을 사용합니다. 주 경보에는 영향을 주지 않습니다.",
        "defaultGroupHelp": "새 센서 알림 규칙에 알림 대상이 지정되지 않았을 때 사용됩니다.",
        "defaultSeverity": "기본 심각도",
        "defaultSeverityHelp": "새 센서 알림 규칙 또는 지정되지 않은 규칙에 사용됩니다. 심각도는 기존 알림 엔진이 알림을 전달하는 방식을 제어합니다.",
        "defaultCooldown": "기본 쿨다운",
        "defaultCooldownHelp": "같은 규칙과 센서가 다시 알리기까지 기다려야 하는 시간입니다.",
        "scheduleTimezoneHelp": "22:00부터 06:00까지 같은 야간 범위를 포함해, 예약된 센서 알림 시간대에 사용됩니다.",
        "fireEventsHelp": "센서 알림이 발생할 때 rubise_home_alarm_sensor_alert 이벤트도 함께 내보냅니다. Home Assistant 자동화와 로깅용이며 경보를 발령하지 않습니다. 규칙에 연결된 경보 반응은 이 설정과 관계없이 실행됩니다."
      },
      "sourceDescriptions": {
        "managed": "경보 시스템이 관리하는 RUBISE 센서입니다. 문, 움직임 센서, RF Bridge 센서 및 기타 설정된 경보 센서에 가장 적합합니다.",
        "zone": "선택한 구역에 지정된 관리 센서를 모두 감시합니다. 나중에 구역에 추가된 센서도 자동으로 포함됩니다.",
        "binary": "연기, 가스, 누수, 문, 움직임, 진동, 재실 센서 같은 Home Assistant의 안전 또는 재실 센서입니다."
      },
      "selection": {
        "managedHelp": "감시할 RUBISE 관리 센서를 하나 이상 선택하세요.",
        "zoneHelp": "구역을 하나 이상 선택하세요. 규칙은 현재 해당 구역에 지정된 센서를 감시합니다.",
        "zonesHelp": "구역을 하나 이상 선택하세요. 규칙은 현재 해당 구역에 지정된 센서를 감시합니다.",
        "binaryHelp": "감시할 Home Assistant 이진 센서를 하나 이상 선택하세요.",
        "missingSaved": "확인이 필요한 저장된 센서",
        "missingSavedHelp": "이 저장된 센서가 현재 후보 카탈로그에 더 이상 없습니다. 참조를 제거하려면 선택을 해제하세요."
      },
      "scheduleDescriptions": {
        "always": "이 규칙은 언제든 알릴 수 있습니다.",
        "scheduled": "이 규칙은 선택한 시간대에만 알립니다.",
        "disabled": "규칙은 저장되지만 다시 활성화하기 전까지 알리지 않습니다."
      },
      "errors": {
        "invalid_source": "이 규칙이 감시할 대상을 선택하세요.",
        "notification_target_required": "알림 대상을 선택하세요.",
        "unknown_notification_groups": "선택한 알림 그룹 중 하나가 더 이상 존재하지 않습니다.",
        "unknown_notification_devices": "선택한 알림 기기 중 하나가 더 이상 존재하지 않습니다.",
        "invalid_severity": "올바른 심각도를 선택하세요.",
        "invalid_sensor_alert_severity": "올바른 기본 심각도를 선택하세요.",
        "invalid_schedule_mode": "올바른 스케줄 모드를 선택하세요.",
        "invalid_schedule_window": "스케줄 시간 범위를 수정하세요.",
        "scheduled_windows_required": "스케줄 시간대를 추가하거나 항상 활성을 선택하세요.",
        "invalid_schedule_time": "올바른 HH:MM 스케줄 시간을 사용하세요.",
        "invalid_schedule_day": "올바른 스케줄 요일을 선택하세요.",
        "invalid_cooldown": "0에서 86400초 사이의 쿨다운을 입력하세요.",
        "zones_required": "구역을 하나 이상 선택하세요.",
        "sensors_required": "센서를 하나 이상 선택하세요.",
        "entities_required": "Home Assistant 이진 센서를 하나 이상 선택하세요.",
        "only_binary_sensor_supported": "여기에는 Home Assistant binary_sensor 엔티티만 사용할 수 있습니다.",
        "unknown_managed_sensors": "선택한 관리 센서 중 하나가 더 이상 존재하지 않습니다.",
        "rule_not_found": "이 센서 알림 규칙을 찾을 수 없습니다.",
        "duplicate_rule_id": "이 ID의 센서 알림 규칙이 이미 있습니다.",
        "no_enabled_notification_targets": "현재 활성화되어 있고 준비된 선택한 알림 대상이 없습니다.",
        "notification_delivery_failed": "선택한 알림 대상 어디에도 테스트를 전달하지 못했습니다.",
        "unknown_notification_users": "선택한 사람 중 한 명이 더 이상 존재하지 않습니다."
      },
      "badges": {
        "info": "정보",
        "warning": "경고",
        "critical": "심각",
        "emergency": "긴급"
      },
      "recent": {
        "clear": "최근 알림 지우기",
        "clearConfirmTitle": "최근 알림을 지울까요?",
        "clearConfirmBody": "최근 알림 피드를 지울까요? 센서 알림 피드만 지워지며, 경보 기록이나 알림 규칙은 삭제되지 않습니다.",
        "clearSuccess": "최근 알림을 지웠습니다.",
        "retentionTitle": "최근 알림 피드",
        "retentionDescription": "최근 알림은 센서 알림 발생을 간단히 보여주는 피드입니다. 최근 어떤 규칙이 발생했는지 확인하는 데 도움이 됩니다.",
        "retentionDays": "최근 알림 보관 기간",
        "retentionDaysHelp": "센서 알림 피드 항목을 보관할 일수입니다. 허용 범위: 1~365.",
        "maxEntries": "최근 알림 최대 개수",
        "maxEntriesHelp": "보관할 센서 알림 피드 항목의 최대 개수입니다. 허용 범위: 10~1000.",
        "notAlarmHistory": "이 피드는 경보 기록이나 감사 로그가 아닙니다.",
        "invalidSettings": "허용 범위 내에서 최근 알림 보관 값을 입력하세요.",
        "timeToday": "오늘, {{time}}",
        "timeYesterday": "어제, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "활성화된 규칙",
          "user_disabled": "사용자가 비활성화함",
          "needs_attention": "확인 필요 / 수동 복구",
          "temporarily_suspended": "일시 중단됨"
        },
        "badges": {
          "needsAttention": "확인 필요",
          "suspended": "일시 중단됨"
        },
        "openDevices": "기기 열기",
        "unknownDevice": "제거되었거나 비활성화된 대상",
        "blockedBy": "알림 기기 의존성으로 차단됨: {{devices}}",
        "descriptions": {
          "enabled": "실행되도록 설정되어 있으며 제거된 기기 의존성으로 인한 차단이 없는 규칙입니다.",
          "user_disabled": "관리자가 비활성화했으며 자동으로 활성화되지 않는 규칙입니다.",
          "needs_attention": "복구가 더 이상 안전하지 않거나 불가능합니다. 규칙을 활성화하기 전에 올바른 대체 대상을 검토하고 저장하세요.",
          "temporarily_suspended": "이 규칙들은 켜져 있지만 지금은 아무것도 보낼 수 없습니다. 각 규칙에 무엇을 기다리는지 표시됩니다."
        },
        "noPhone": "아무에게도 알림이 가지 않습니다. 기기에서 휴대폰을 켜거나, 규칙을 편집해 알릴 사람을 선택하세요."
      },
      "alertSentCount": "테스트 알림을 대상 {{count}}개가 수락했습니다.",
      "testPartial": "테스트 알림을 대상 {{accepted}}개가 수락했고 {{failed}}개는 실패했습니다.",
      "testOutcomeUnknown": "알림 요청이 전송 후 시간 초과되었지만 전달되었을 수 있습니다.",
      "testNotSent": "테스트를 보내지 않았습니다. 이 규칙은 지금 알림을 전달할 수 없습니다. 규칙과 센서 알림이 켜져 있는지 확인하세요.",
      "testWouldNotFireNow": "테스트를 보냈습니다. 이 규칙의 스케줄이나 모드 필터 때문에 실제 알림은 지금 발생하지 않습니다.",
      "cameraChannels": "이 알림의 감지 채널",
      "deviceRules": {
        "help": "ESPHome 경보 패널 같은 관리되는 기기가 만든 규칙입니다. 여기 또는 기기에서 편집하세요.",
        "status": "상태",
        "empty": "아직 기기 규칙이 없습니다. 자체 알림 규칙을 만드는 관리 기기가 여기에 표시됩니다."
      },
      "reactions": {
        "runs": "실행: {{reactions}}"
      }
    },
    "devices": {
      "title": "기기",
      "mobileDevices": "모바일 기기",
      "manualAddedDevices": "수동 추가 기기",
      "customEventTargets": "사용자 지정 이벤트 대상",
      "alarmInputs": "경보 입력 - 이진 센서",
      "alarmInputsTab": "경보 입력",
      "actionTargets": {
        "title": "경보 동작",
        "description": "조명, 스위치, 버튼, 스크립트, 장면, 사이렌 및 기타 제어 가능한 엔티티를 연결하여 경보 상태가 바뀔 때 레시피가 반응하게 합니다.",
        "sections": {
          "connected": "연결된 동작 기기",
          "available": "사용 가능한 동작 기기",
          "manual": "수동 동작 기기"
        },
        "actions": {
          "addAsActionDevice": "동작 기기로 추가",
          "useInRecipes": "레시피에서 사용",
          "addManualActionDevice": "수동 동작 기기 추가"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge 이진 센서",
      "manualInput": "수동 입력",
      "registeredTargets": "등록된 대상",
      "discoveredOutputEntities": "검색된 출력 엔티티",
      "eventEntities": "이벤트 엔티티",
      "managedDevices": "관리되는 기기",
      "notes": {
        "mobileDevices": "Android 및 iPhone 대상은 Home Assistant mobile_app notify 서비스에서 검색됩니다. 기기 또는 알림을 열면 이 목록이 새로고침됩니다. 가용성은 참고용일 뿐입니다.",
        "manualNotify": "자동으로 검색되지 않은 notify 서비스를 추가합니다. HA에 표시된 서비스 이름을 사용하세요. 예: notify.mobile_app_phone 또는 mobile_app_phone.",
        "customEventTargets": "사용자 지정 이벤트 대상은 휴대폰 대상을 선택할 수 있는 모든 곳에서 선택할 수 있지만, 전달 시 푸시 알림 대신 Home Assistant 이벤트를 발생시킵니다.",
        "rfBridgeBinarySensors": "이 센서는 RF Bridge가 관리하며 자동으로 추적됩니다. 실시간 상태 변경을 위한 엔티티 바인딩을 추가하려면 입력으로 바인딩을 사용하세요.",
        "manualInput": "모든 HA 엔티티를 경보 입력으로 추가합니다. 자동으로 검색되지 않는 엔티티, 가상 센서, 사용자 지정 통합에 유용합니다.",
        "registeredTargets": "이 대상은 경보 동작과 스케줄에서 사용할 수 있습니다. 자동으로 검색되지 않는 엔티티에는 사용자 지정 대상을 추가하세요.",
        "discoveredOutputs": "자동으로 검색된 조명, 스위치 및 기타 제어 가능한 엔티티입니다.",
        "eventEntities": "이벤트 엔티티는 버튼 누름이나 초인종 울림 같은 물리적 동작에서 발생합니다. 상태는 항상 타임스탬프이며, 상태가 변경되면 이벤트가 발생한 것입니다. 이벤트를 경보 파이프라인으로 보내려면 아래에서 센서 소스로 추가하세요."
      },
      "empty": {
        "noMobileDevices": "아직 검색된 모바일 앱 알림 기기가 없습니다.",
        "noManualDevices": "수동으로 추가된 알림 기기가 없습니다.",
        "noCustomEventTargets": "추가된 사용자 지정 이벤트 알림 대상이 없습니다.",
        "noBinarySensors": "호환되는 이진 센서를 찾지 못했습니다.",
        "noRegisteredTargets": "아직 등록된 대상이 없습니다. 아래에서 엔티티를 등록하거나 사용자 지정 대상을 추가하세요.",
        "noOutputEntities": "출력 엔티티를 찾지 못했습니다.",
        "noEventEntities": "검색에서 이벤트 엔티티를 찾지 못했습니다.",
        "noConnectedEventSources": "아직 연결된 이벤트 소스가 없습니다. 아래 목록에서 추가하세요."
      },
      "actions": {
        "bindAsInput": "입력으로 바인딩",
        "scanning": "검색 중...",
        "refreshMobileDevices": "알림 대상 검색",
        "manualNotifyDevice": "수동 notify 기기",
        "customEventTarget": "사용자 지정 이벤트 대상",
        "addAlarmInput": "경보 입력 추가",
        "customTarget": "사용자 지정 대상",
        "customEvent": "사용자 지정 이벤트",
        "registerAsTarget": "대상으로 등록",
        "addAsSensorSource": "센서 소스로 추가",
        "addCustomEventEntity": "사용자 지정 이벤트 엔티티 추가"
      },
      "labels": {
        "customEvent": "사용자 지정 이벤트",
        "registered": "등록됨",
        "sensorSourceActive": "센서 소스 활성"
      },
      "intro": {
        "title": "기기 연결",
        "body": "Home Assistant 엔티티를 RUBISE Home Alarm에 연결합니다. 기기는 엔티티를 검색하고 추가하는 데 도움이 되며, 장기적인 관리는 센서, 레시피, 알림에서 이루어집니다."
      },
      "tabs": {
        "alarmSensors": "경보 센서",
        "alarmActions": "경보 동작",
        "eventSources": "이벤트 소스",
        "notificationDevices": "알림 기기",
        "lifecycle": "수명 주기"
      },
      "alarmSensors": {
        "title": "경보 센서",
        "description": "문, 창문, 움직임 센서, 연기 센서, 누수 센서 같은 Home Assistant 이진 센서를 연결하여 경보를 발령할 수 있게 합니다.",
        "recommendedDescription": "권장되는 외부 Home Assistant 이진 센서가 보통 경보 센서로 추가하기에 가장 좋은 후보입니다.",
        "rubiseEntitiesDescription": "이 이진 센서는 Home Assistant에서 보이도록 RUBISE Home Alarm이 만듭니다. 보통 소스 시스템을 통해 이미 연결되어 있으므로 경보 센서로 다시 추가할 필요가 없습니다.",
        "sourceManagedDescription": "이 엔티티는 RUBISE Home Alarm이 센서, MQTT 관리자 또는 RF Bridge 탭을 통해 이미 관리할 수 있는 MQTT 또는 RF Bridge 소스에서 옵니다. 중복 바인딩을 방지하기 위해 기본적으로 여기서는 숨겨집니다.",
        "otherDescription": "다른 이진 센서도 사용할 수 있을 수 있지만, 기기 클래스가 일반적인 경보 센서 유형이 아닙니다. 추가하기 전에 엔티티 상태를 확인하세요.",
        "manualDescription": "자동으로 검색되지 않은 Home Assistant binary_sensor를 경보 입력으로 추가합니다. Home Assistant에 표시된 엔티티 ID를 그대로 사용하세요.",
        "sections": {
          "connected": "연결된 경보 센서",
          "recommended": "권장 Home Assistant 센서",
          "rubiseEntities": "RUBISE Home Alarm 엔티티",
          "sourceManaged": "소스에서 관리하는 이진 센서",
          "mqttBinary": "MQTT 이진 센서",
          "rfBridgeBinary": "RF Bridge 이진 센서",
          "other": "기타 이진 센서",
          "manual": "수동 경보 센서"
        },
        "empty": {
          "noConnected": "아직 연결된 Home Assistant 경보 센서가 없습니다.",
          "noRecommended": "권장되는 외부 이진 센서를 찾지 못했습니다.",
          "noOther": "다른 이진 센서를 찾지 못했습니다."
        },
        "actions": {
          "addAsAlarmSensor": "경보 센서로 추가",
          "manageInSensors": "센서에서 관리",
          "viewInSensors": "센서에서 보기",
          "alreadyRepresented": "이미 표시됨",
          "addManualAlarmSensor": "수동 경보 센서 추가",
          "manageInMqttManager": "MQTT 관리자에서 관리",
          "manageInRfBridge": "RF Bridge에서 관리"
        },
        "typesHelp": "이 유형들은 무엇을 뜻하나요?"
      },
      "eventSources": {
        "title": "이벤트 소스",
        "description": "버튼, 초인종, 리모컨 또는 일회성 동작 같은 Home Assistant 이벤트 엔티티를 연결하여 해당 이벤트를 경보 센서 활동으로 변환할 수 있게 합니다.",
        "help": "이벤트 소스는 일반적인 열림/닫힘 센서처럼 동작하지 않습니다. 이벤트가 발생하면 작동하고, 이후 다음 이벤트를 기다리는 상태로 돌아갑니다.",
        "sections": {
          "connected": "연결된 이벤트 소스",
          "available": "사용 가능한 이벤트 소스",
          "manual": "수동 이벤트 소스"
        },
        "actions": {
          "addEventSource": "이벤트 소스 추가",
          "manageNormalization": "정규화 관리",
          "addManualEventSource": "수동 이벤트 소스 추가"
        },
        "lastLabel": "마지막",
        "typesLabel": "유형"
      },
      "notificationDevices": {
        "title": "알림 기기",
        "description": "Companion App, HTML5 브라우저 푸시, notify 엔티티, 레거시 서비스, 이벤트 출력 대상을 관리합니다.",
        "help": "Home Assistant에서 알림 대상을 검색한 다음 RUBISE에서 검토하고 활성화하세요. 검색할 수 없는 통합을 위해 수동 서비스와 이벤트 출력도 사용할 수 있습니다.",
        "sections": {
          "mobile": "검색된 알림 대상",
          "manual": "수동 알림 서비스",
          "customEvents": "사용자 지정 이벤트 알림 대상"
        },
        "actions": {
          "configureInNotifications": "알림에서 설정",
          "addManualNotifyService": "수동 notify 서비스 추가",
          "addCustomEventTarget": "사용자 지정 이벤트 대상 추가",
          "removeFromRubise": "RUBISE에서 제거",
          "restore": "복원",
          "deletePermanently": "영구 삭제",
          "completeSetup": "설정 완료",
          "manage": "관리",
          "editEventTarget": "이벤트 편집"
        },
        "lifecycle": {
          "removedTitle": "제거된 기기",
          "removedDescription": "제외된 대상은 검색에서 다시 추가되지 않도록 저장된 상태로 유지됩니다. 비활성화되어 있으며 모든 RUBISE 경로에서 분리됩니다.",
          "empty": "제거된 알림 기기가 없습니다.",
          "removedAt": "제거됨: {{time}}",
          "stableId": "고정 ID: {{id}}",
          "notAvailable": "사용할 수 없음",
          "feedback": {
            "removed": "기기가 RUBISE에서 제거되었고 실시간 참조 {{count}}개가 분리되었습니다. 안전한 경로는 복구를 위해 저장되었습니다.",
            "restored": "기기가 비활성화된 상태로 복원되었습니다. 안전한 경로 {{restored}}개가 복구되었으며, 충돌 {{conflicts}}개와 수동 의존성 {{manual}}개는 아직 검토가 필요합니다.",
            "purged": "기기 설정이 영구 삭제되었습니다. 전달 기록은 계속 사용할 수 있습니다. 이 기기에 의존하던 일시 중단된 규칙은 이제 수동 복구가 필요합니다.",
            "restoredStillOff": "기기가 복원되었지만 아직 꺼져 있어서 아무것도 수신하지 않습니다. 준비되면 켜세요.",
            "turnOn": "켜기"
          },
          "dialog": {
            "title": "RUBISE에서 알림 기기를 제거할까요?",
            "detach": "대상이 비활성화되고 모든 RUBISE 알림 경로에서 분리됩니다.",
            "discovery": "검색은 제외를 기억하며 이 대상을 다시 추가하거나 활성화하지 않습니다.",
            "homeAssistant": "기반이 되는 Home Assistant 엔티티, 기기, 서비스 또는 HTML5 브라우저 등록은 삭제되지 않습니다.",
            "restore": "나중에 복원할 수 있지만 비활성화되고 경로가 없는 상태로 돌아옵니다."
          },
          "purgeDialog": {
            "title": "제거된 이 기기를 영구 삭제할까요?",
            "warning": "RUBISE 기기 설정, 저장된 환경설정, 기기별 메시지 템플릿 재정의가 영구적으로 삭제됩니다. 복원할 수 없습니다.",
            "history": "기존 알림 전달 기록은 보존됩니다.",
            "homeAssistant": "기반이 되는 Home Assistant 엔티티, 기기, 서비스 또는 HTML5 브라우저 등록은 삭제되지 않습니다.",
            "suppression": "Home Assistant에서 검색된 대상의 경우, RUBISE는 검색이 기기를 다시 만들지 못하도록 숨겨진 억제 표시만 유지합니다."
          },
          "preview": {
            "automatic": "의존성에 안전한 경로 변경",
            "manual": "수동 재승인 또는 영구 해지된 상태",
            "routeCount": "안전한 경로 바인딩 {{count}}개를 자동으로 분리하거나 복원할 수 있습니다.",
            "sensorAlerts": "사용 가능한 활성화된 대상에 따라 센서 알림 규칙 {{count}}개가 일시 중단되거나 재개될 수 있습니다.",
            "conflicts": "소유자가 편집되었거나 삭제되어 경로 {{count}}개를 자동으로 복원할 수 없습니다.",
            "conflicts_one": "소유자가 편집되었거나 삭제되어 경로 {{count}}개를 자동으로 복원할 수 없습니다."
          },
          "restoreDialog": {
            "title": "이 알림 기기를 RUBISE에 복원할까요?",
            "manual": "신뢰된 PIN 없음 권한, 빠른 경비 권한, 해지된 런타임 동작은 자동으로 복원되지 않습니다.",
            "disabled": "기기가 비활성화된 상태로 돌아옵니다. 경로는 복구될 수 있지만, 관리자가 기기를 활성화하기 전까지는 전달이 재개되지 않습니다."
          }
        },
        "html5": {
          "status": {
            "available": "사용 가능",
            "entityMissing": "엔티티 없음",
            "disabled": "비활성화됨",
            "unknown": "상태 알 수 없음",
            "pendingReload": "다시 로드 진행 중",
            "subscriptionExpired": "구독 만료됨",
            "registrationRemoved": "등록 제거됨",
            "replacementAvailable": "대체 가능",
            "temporarilyUnavailable": "일시적으로 사용할 수 없음"
          },
          "actions": {
            "sendTest": "테스트 보내기",
            "repair": "복구",
            "recheck": "다시 확인",
            "addTarget": "대상 추가",
            "useReplacement": "교체 사용",
            "reload": "통합 다시 로드",
            "registrationReady": "이 브라우저를 등록했습니다"
          },
          "repair": {
            "stepsTitle": "복구 단계",
            "manualPath": "수동 경로: {{path}}.",
            "chooseReplacement": "교체 대상 선택",
            "title": "브라우저 푸시 대상 복구",
            "endpoint": "새로 발견된 HTML5 엔드포인트",
            "stepRegister": "알림을 허용하고 HTML5 브라우저 푸시를 다시 등록하세요.",
            "stepOpen": "알림을 받아야 하는 브라우저에서 Home Assistant를 여세요.",
            "stepRecheck": "여기로 돌아와 다시 확인을 선택하세요. 새 엔드포인트가 나타나면 아래에서 저장된 엔드포인트를 교체하세요.",
            "preserveReferences": "교체는 Home Assistant 엔드포인트만 변경합니다. 안정적인 RUBISE 대상 ID와 모든 기존 참조는 유지됩니다."
          },
          "candidates": {
            "available": "추가 가능",
            "title": "새 브라우저 등록",
            "description": "이 HTML5 엔드포인트는 Home Assistant에 표시되지만 RUBISE에는 설정되어 있지 않습니다. 추가하기 전에 브라우저 이름을 검토하세요. RUBISE는 이름으로 소유권을 추측하지 않습니다."
          },
          "lastFailure": "마지막 전송 실패: {{time}}",
          "feedback": {
            "rechecked": "런타임 상태를 다시 확인했습니다.",
            "reloaded": "HTML5 푸시 알림을 다시 로드했고 런타임 상태를 다시 확인했습니다.",
            "reloadUnavailable": "자동 다시 로드를 사용할 수 없습니다. {{path}}을(를) 열어 다시 로드한 다음 다시 확인하세요.",
            "testAccepted": "Home Assistant가 테스트 요청을 수락했습니다. 브라우저에 표시되었다는 것을 증명하지는 않습니다.",
            "testConfirmed": "브라우저가 테스트 알림의 수신을 확인했습니다.",
            "testUnconfirmed": "Home Assistant의 푸시 제공자가 테스트를 수락했지만, RUBISE가 3초 이내에 브라우저 확인을 받지 못했습니다. 브라우저와 OS의 알림 권한, 사이트 데이터와 서비스 워커, 리버스 프록시의 HTTPS 및 WebSocket 처리를 확인하세요.",
            "registrationReady": "브라우저 등록이 기록되었습니다. HTML5 푸시 알림을 다시 로드한 다음 새 엔드포인트를 다시 확인하세요.",
            "replaced": "교체가 저장되었습니다. 기존 그룹, 규칙, 템플릿은 계속 같은 RUBISE 대상을 참조합니다."
          },
          "reason": {
            "available": "Home Assistant가 현재 이 브라우저 푸시 대상을 제공하고 있습니다.",
            "entityMissing": "저장된 Home Assistant 알림 엔티티가 현재 로드되어 있지 않습니다.",
            "registrationRemoved": "이전 브라우저 등록이 Home Assistant에 더 이상 없습니다.",
            "disabled": "이 알림 엔티티는 Home Assistant 엔티티 레지스트리에서 비활성화되어 있습니다.",
            "unknown": "RUBISE가 이 대상의 현재 런타임 상태를 확인할 수 없었습니다.",
            "pendingReload": "RUBISE가 Home Assistant에 HTML5 푸시 알림을 다시 로드하도록 요청했으며 조정을 기다리고 있습니다.",
            "temporarilyUnavailable": "저장된 대상을 일시적으로 사용할 수 없습니다. 설정과 참조는 유지됩니다.",
            "replacementAvailable": "설정되지 않은 새 브라우저 등록을 사용할 수 있습니다. 저장된 엔드포인트를 교체하기 전에 검토하세요.",
            "subscriptionExpired": "브라우저 구독이 만료되었다며 전송을 거부했습니다. 브라우저 푸시를 다시 등록한 다음 이 대상을 새 엔드포인트로 교체하세요."
          },
          "manualPath": "설정 > 기기 및 서비스 > HTML5 푸시 알림"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "개인",
            "notification_only": "알림 전용",
            "shared_alarm_interface": "경보 패널"
          },
          "configured": "설정됨",
          "notConfigured": "설정되지 않음",
          "summary": "{{profile}} · 보안 동작: {{status}}",
          "configure": "자격 증명 관리에서 설정"
        },
        "setup": {
          "assignedUser": "지정된 RUBISE 사용자",
          "usageProfile": "기기 사용 프로필",
          "pinFallback": "RUBISE PIN 대체 허용",
          "testSeverity": "테스트 심각도",
          "sendTest": "테스트 보내기",
          "browserPush": "브라우저 푸시",
          "unassigned": "지정되지 않음",
          "total": "전체 대상",
          "delivery": "이 기기에서 RUBISE 알림 받기",
          "companionDevices": "Companion App 기기",
          "testTitle": "알림 대상 테스트",
          "otherServices": "기타 알림 서비스",
          "companionSecurity": "개인 Companion 보안",
          "secureApproval": "보안 기기 승인 허용",
          "title": "알림 대상 설정",
          "noBrowserPush": "설정된 브라우저 푸시 대상이 없습니다.",
          "deliveryHelp": "활성화하면 RUBISE가 이 기기로 경보 및 시스템 메시지를 보냅니다. 끄면 설정을 삭제하지 않고 알림만 일시 중지됩니다.",
          "securityHelp": "보호된 동작 승인은 보안에 민감하므로 관리자 및 설정 잠금 점검과 함께 자격 증명 관리를 통해 즉시 저장됩니다.",
          "effectiveMode": "유효 모드",
          "addTarget": "대상 추가",
          "transport": "전송",
          "useDeviceDefault": "기기 기본값 사용",
          "readiness": "설정 준비 상태",
          "overrideApplied": "볼륨 재정의 적용됨",
          "receipt": "수신 확인 상태",
          "testConfirmed": "대상이 테스트 알림의 수신을 확인했습니다.",
          "testAccepted": "Home Assistant가 테스트를 수락했습니다. 표시되었는지 대상에서 확인하세요.",
          "testKind": "테스트 유형",
          "testActionable": "동작 버튼",
          "testPlain": "일반 알림",
          "testPlainHelp": "동작 버튼 없이 기본 전달을 테스트합니다.",
          "testActionableHelp": "무해한 RUBISE 열기 버튼을 보냅니다. 경비 설정, 해제, 확인, 종료는 수행하지 않습니다.",
          "testUnconfirmed": "Home Assistant가 전송 요청을 완료했지만 RUBISE가 기기 확인을 받지 못했습니다. Companion App 알림 등록, 권한, 푸시 진단을 확인하세요.",
          "essentials": "필수 항목",
          "appRegistration": "앱 등록",
          "appRegistrationHelp": "설정하려는 휴대폰에 표시된 대기 중인 RUBISE 앱 등록을 선택하세요.",
          "selectAppRegistration": "앱 등록 선택",
          "appRegistrationRequired": "이 알림 대상에 대한 대기 중인 RUBISE 앱 등록을 선택하세요.",
          "saveAndVerify": "저장 및 확인",
          "appTitle": "RUBISE 앱 설정",
          "savingAndVerifying": "저장하고 확인하는 중…",
          "advancedSecurity": "보호된 동작 정책",
          "readinessNotChecked": "이 기기를 점검하려면 저장 및 확인을 누르세요.",
          "saveFailed": "Companion App 설정을 저장할 수 없었습니다.",
          "verifiedReady": "설정이 저장되었고 이 기기는 준비되었습니다.",
          "advanced": "고급 알림 및 보안 설정",
          "verifiedAttention": "설정이 저장되었지만 하나 이상의 준비 상태 점검에 확인이 필요합니다.",
          "userRequired": "개인 또는 공유 경보 인터페이스 프로필에는 지정된 RUBISE 사용자를 선택하세요.",
          "deliveryReadinessHelp": "확인은 전달 상태와 선택한 사용 프로필의 요구 사항을 점검합니다.",
          "readinessHelp": "이 개인 기기가 보호된 경보 동작을 안전하게 승인하려면 모든 점검을 통과해야 합니다.",
          "savedVerificationFailed": "설정이 저장되었지만 준비 상태를 확인할 수 없었습니다. 연결을 확인하고 다시 확인을 시도하세요.",
          "partialSave": "Companion 보안은 저장되었지만 알림 설정은 저장되지 않았습니다. 저장된 보안 상태를 새로고침했습니다. 오류를 검토하고 다시 저장하세요.",
          "reviewStep": "검토",
          "previous": "뒤로",
          "next": "다음",
          "identityStep": "식별",
          "alertsStep": "알림 및 보안",
          "progressLabel": "기기 설정 진행 상황",
          "staleConflict": "편집하는 동안 이 설정이 다른 곳에서 변경되었습니다. 작성 중인 내용은 유지됩니다. 다시 저장하기 전에 다음 필드를 검토하세요: {{fields}}"
        },
        "status": {
          "ready": "준비됨",
          "setupRequired": "설정 필요",
          "needsAttention": "확인 필요"
        },
        "summary": {
          "user": "사용자: {{user}}",
          "profile": "프로필: {{profile}}",
          "delivery": "전달: {{status}}",
          "secureActions": "보안 동작: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "앱 등록",
          "description": "이 Home Assistant 인스턴스에 연결된 RUBISE 앱 설치를 관리합니다. 등록 권한은 알림 대상 전달과 별개입니다.",
          "status": {
            "pending": "설정 대기 중",
            "active": "활성",
            "signed_out": "로그아웃됨",
            "disabled": "비활성화됨",
            "revoked": "해지됨"
          },
          "select": "{{name}} 선택",
          "reportedName": "보고된 기기 이름: {{name}}",
          "platformVersion": "{{platform}} · 앱 {{version}}",
          "lastSeen": "마지막 확인: {{time}}",
          "stableId": "등록 ID: {{id}}",
          "assignedUser": "지정된 사용자: {{user}}",
          "linkedTarget": "알림 대상: {{target}}",
          "notLinked": "연결되지 않음",
          "revokedAt": "해지됨: {{time}}",
          "manageTarget": "대상 관리",
          "rename": "이름 바꾸기",
          "enable": "다시 활성화",
          "disable": "비활성화",
          "revoke": "해지",
          "selected": "대기 중인 등록 {{count}}개 선택됨",
          "revokeSelected": "선택 항목 해지",
          "empty": "아직 연결된 RUBISE 앱 등록이 없습니다.",
          "revokedTitle": "고급 · 등록 기록",
          "revokedDescription": "해지된 기록은 기본 기기 목록에서 숨겨지며 설정된 보존 기간이 지나면 자동으로 삭제됩니다.",
          "noRevoked": "해지된 등록이 없습니다.",
          "feedback": {
            "set_alias": "등록 이름이 저장되었습니다.",
            "disable": "등록 {{count}}개가 비활성화되었습니다.",
            "enable": "등록 {{count}}개가 다시 활성화되었습니다.",
            "revoke": "등록 {{count}}개가 해지되고 RUBISE에서 연결이 해제되었습니다.",
            "reject_takeover": "계정 변경 요청이 거부되었습니다.",
            "approve_takeover": "계정 변경이 승인되었습니다. 기기는 설정을 다시 완료해야 합니다.",
            "deny_role_request": "역할 요청이 거부되었습니다. 기존에 승인된 역할은 변경되지 않습니다.",
            "approve_targetless_panel": "경보 패널이 승인되었습니다. 알림 전달은 계속 연결되지 않은 상태입니다.",
            "disable_one": "등록 {{count}}개가 비활성화되었습니다.",
            "enable_one": "등록 {{count}}개가 다시 활성화되었습니다.",
            "revoke_one": "등록 {{count}}개가 해지되고 RUBISE에서 연결이 해제되었습니다.",
            "sos_button_on": "이 휴대폰의 SOS 버튼을 켰습니다.",
            "sos_button_off": "이 휴대폰의 SOS 버튼을 껐습니다."
          },
          "manageFailed": "앱 등록 변경 내용을 저장할 수 없었습니다.",
          "noTarget": "RUBISE가 이 앱 등록에 대한 설정 대상을 아직 만들 수 없었습니다. 앱을 연결된 상태로 두고 설정 완료를 다시 시도하세요.",
          "renameTitle": "앱 등록 이름 바꾸기",
          "selectTargetTitle": "알림 대상 선택",
          "revokeTitle": "앱 등록 {{count}}개를 해지할까요?",
          "alias": "관리자 별칭",
          "aliasHelp": "이 이름은 RUBISE에만 저장되며 앱이 다시 연결되어도 덮어쓰이지 않습니다. 비워 두면 보고된 기기 이름을 사용합니다.",
          "selectTargetHelp": "{{name}}에 사용할 Home Assistant 알림 대상을 선택하세요.",
          "notificationTarget": "알림 대상",
          "revokeWarning": "해지는 되돌릴 수 없습니다. 선택한 등록의 RUBISE 접근, 등록된 키, 지정, 대기 중인 보안 승인이 제거됩니다.",
          "haRegistrationRemains": "RUBISE는 이 휴대폰의 기기와 센서도 Home Assistant에서 제거합니다. Home Assistant Companion 기기는 영향을 받지 않습니다.",
          "confirmRevoke": "등록 해지",
          "ready": "준비됨",
          "setupRequired": "설정 필요",
          "offline": "오프라인",
          "needsAttention": "확인 필요",
          "advancedDiagnostics": "고급 진단",
          "saveRetention": "보존 설정 저장",
          "haCleanup": "Home Assistant 앱 기기 정리",
          "haCleanupHelp": "이전 또는 교체된 RUBISE 앱 로그인이 Home Assistant에 남긴 기기와 센서를 제거합니다. Home Assistant Companion 기기는 건드리지 않습니다.",
          "haCleanupConfirm": "오래된 RUBISE 앱 기기 {count}개를 Home Assistant에서 제거할까요? {names}",
          "haCleanupNone": "Home Assistant에 오래된 RUBISE 앱 기기가 없습니다.",
          "haCleanupDone": "오래된 RUBISE 앱 기기 {count}개를 Home Assistant에서 제거했습니다.",
          "signedOut": "로그아웃됨",
          "revocationReason": "이유: {{reason}}",
          "rejectTakeover": "요청 거부",
          "historyPage": "{{pages}}페이지 중 {{page}}페이지",
          "notificationReady": "RUBISE 알림 준비됨",
          "registrationHistory": "등록 기록",
          "notificationPaused": "RUBISE 알림 일시 중지됨",
          "approveTakeover": "계정 변경 승인",
          "rejectTakeoverTitle": "이 계정 변경을 거부할까요?",
          "lastTrustedActivity": "마지막 신뢰 활동: {{time}}",
          "approveTakeoverTitle": "이 계정 변경을 승인할까요?",
          "revokedRetention": "해지된 기록 보존 (일)",
          "inactiveExpiry": "비활성 등록 만료 (일)",
          "rejectTakeoverWarning": "요청한 계정은 권한을 받지 못합니다. 현재 등록과 지정은 변경되지 않습니다.",
          "retentionConfirm": "등록 {{count}}개가 이미 비활성 {{days}}일을 초과했으므로 즉시 해지됩니다. 이 더 짧은 만료 기간을 적용할까요?",
          "retentionHelp": "대기 중, 활성, 로그아웃된 기기는 비활성 상태로 1~365일이 지나면 해지됩니다. 비활성화된 기기는 제외됩니다. 해지된 상세 정보는 7~365일 동안 보존됩니다.",
          "approveTakeoverWarning": "이전 지정과 모든 운영 기기 키가 제거됩니다. 새 Home Assistant 계정은 RUBISE 권한을 받기 전에 설정을 완료해야 합니다.",
          "orphanedTransport": "교체된 Home Assistant 모바일 앱 전송을 자동으로 삭제할 수 없었습니다. RUBISE 권한은 없으니, 유지 관리 중에 이전 Home Assistant 기기 항목을 제거하세요.",
          "takeoverPending": "다른 Home Assistant 사용자로의 재연결이 {{time}}에 이 기기에서 확인되었습니다. 권한은 이전되지 않았습니다. 계정을 검토하고, 변경이 예상된 것이 아니라면 이 등록을 해지하세요.",
          "denyRoleRequest": "역할 요청 거부",
          "effectiveRole": "승인된 역할: {{role}}",
          "approveWithoutNotifications": "알림 없이 승인",
          "roleRequestPending": "요청된 역할: {{role}}. 기기 설정에서 이 요청이 처리될 때까지 경보 제어가 일시 중지됩니다.",
          "denyRoleConfirm": "{{role}} 요청을 거부할까요? 현재 승인된 역할과 기기 등록은 유지됩니다.",
          "disabled": "비활성화됨",
          "manageRegistration": "등록 관리",
          "sosButton": {
            "title": "SOS 버튼",
            "confirm": "이 휴대폰에 SOS 버튼이 표시됩니다. 길게 누르면 긴급 상황이 발령됩니다. PIN은 필요하지 않습니다.",
            "limit": "이번 릴리스에서는 개인 휴대폰만 해당됩니다.",
            "hiddenUntilOn": "SOS를 켜기 전에는 버튼이 숨겨져 있습니다."
          },
          "notifyNameConflict": "이 RUBISE 등록과 같은 휴대폰의 다른 앱(보통 Home Assistant Companion)이 Home Assistant notify 이름 {{service}}을(를) 공유합니다. 이를 사용하는 자동화가 잘못된 앱에 전달될 수 있습니다. RUBISE 앱이 더 이상 설치되어 있지 않으면 이 등록을 해지하거나, RUBISE 앱을 열어 자체 이름으로 등록되게 하세요.",
          "replacedTargetOff": "이 휴대폰이 알림을 넘겨받은 {{name}}은(는) 아직 어떤 알림도 받지 못하고 있습니다.",
          "bringBackReplaced": "{{name}} 되돌리기"
        },
        "readinessChecks": {
          "target_active": {
            "label": "기기가 활성 상태입니다",
            "help": "이 기기가 RUBISE에서 제거되었다면 복원하세요."
          },
          "target_available": {
            "label": "Home Assistant가 앱에 연결할 수 있습니다",
            "help": "앱을 열고 Home Assistant 알림 등록과 권한을 확인하세요."
          },
          "user_assigned": {
            "label": "RUBISE 사용자가 지정되어 있습니다",
            "help": "이 기기를 소유하거나 사용하는 사람을 선택하세요."
          },
          "personal_profile": {
            "label": "개인 프로필이 선택되어 있습니다",
            "help": "보안 기기 승인에는 개인 프로필이 필요합니다."
          },
          "target_enabled": {
            "label": "RUBISE 알림이 활성화되어 있습니다",
            "help": "이 기기에서 RUBISE 알림 받기를 켠 다음 다시 저장하세요."
          },
          "secure_action_enabled": {
            "label": "보안 기기 승인이 활성화되어 있습니다",
            "help": "보호된 경보 동작을 위해 보안 기기 승인을 활성화하세요."
          },
          "capability_supported": {
            "label": "인증된 동작이 지원됩니다",
            "help": "Home Assistant가 인증된 동작 지원을 보고하도록 RUBISE 앱을 업데이트하거나 다시 등록하세요."
          },
          "restore_reconciled": {
            "label": "복원된 보안 상태가 조정되었습니다",
            "help": "백업을 복원한 후 기기 지정을 검토하고 저장하세요."
          },
          "user_access": {
            "label": "지정된 사용자가 현재 접근 권한이 있습니다",
            "help": "사용자의 접근 스케줄과 권한을 검토하세요."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "문 / 대문",
          "description": "문, 대문 또는 유사한 접점 센서가 열려 있는지 닫혀 있는지 보고합니다. 보통 열리면 경보를 발령합니다."
        },
        "window": {
          "label": "창문",
          "description": "창문 접점 센서가 열려 있는지 닫혀 있는지 보고합니다. 보통 열리면 경보를 발령합니다."
        },
        "opening": {
          "label": "개구부",
          "description": "문, 창문, 해치 또는 유사한 개구부가 열려 있는지 닫혀 있는지 보고합니다."
        },
        "motion": {
          "label": "움직임",
          "description": "움직임을 보고합니다. 보통 움직임이 활성화되면 경보를 발령합니다."
        },
        "occupancy": {
          "label": "재실",
          "description": "존재 또는 재실을 보고합니다. 보통 존재가 활성화되면 경보를 발령합니다."
        },
        "vibration": {
          "label": "진동",
          "description": "보호 대상 물체의 흔들림, 변조, 충격 또는 움직임을 보고합니다."
        },
        "smoke": {
          "label": "연기",
          "description": "연기 감지를 보고합니다. 보통 안전 알림과 긴급 알림에 사용됩니다."
        },
        "moisture": {
          "label": "습기 / 누수",
          "description": "물 또는 습기 감지를 보고합니다. 보통 안전 알림이나 자동화 반응에 사용됩니다."
        },
        "gas": {
          "label": "가스",
          "description": "위험 가스 감지를 보고합니다. 보통 안전 알림과 긴급 알림에 사용됩니다."
        },
        "carbonMonoxide": {
          "label": "일산화탄소",
          "description": "일산화탄소 감지를 보고합니다. 보통 안전 알림과 긴급 알림에 사용됩니다."
        },
        "tamper": {
          "label": "변조",
          "description": "센서나 기기가 열리거나 옮겨지거나 변조되었을 수 있음을 보고합니다."
        },
        "battery": {
          "label": "배터리",
          "description": "배터리 부족 상태를 보고합니다. 보통 유지 관리 알림에 유용하며, 침입 경보 발령 조건으로는 적합하지 않습니다."
        },
        "unknown": {
          "label": "알 수 없음",
          "description": "엔티티가 인식 가능한 기기 클래스를 제공하지 않습니다. 수동으로 추가할 수는 있지만 어떤 상태를 활성으로 간주할지 확인하세요."
        }
      },
      "actionDomains": {
        "light": {
          "label": "조명",
          "description": "켜고 끌 수 있으며 밝기, 색상 또는 효과를 지원할 수 있습니다."
        },
        "switch": {
          "label": "스위치",
          "description": "사이렌 릴레이, 플러그, 전원 스위치 같은 단순한 켜기/끄기 기기입니다."
        },
        "button": {
          "label": "버튼",
          "description": "재부팅, 펄스, 테스트, 발령 같은 순간 동작입니다. 버튼은 켜짐 또는 꺼짐 상태를 유지하지 않습니다."
        },
        "script": {
          "label": "스크립트",
          "description": "Home Assistant 스크립트를 실행합니다. 복잡한 경보 반응에 유용합니다."
        },
        "scene": {
          "label": "장면",
          "description": "저장된 Home Assistant 장면을 활성화합니다."
        },
        "siren": {
          "label": "사이렌",
          "description": "사용 가능한 경우 사이렌 엔티티를 제어합니다. 경보 발령 시 반응에 유용합니다."
        },
        "select": {
          "label": "선택",
          "description": "선택 가능한 옵션이 있는 고급 제어 엔티티입니다. 기기의 동작을 이해하는 경우에만 사용하세요."
        },
        "number": {
          "label": "숫자",
          "description": "숫자 값이 있는 고급 제어 엔티티입니다. 기기의 동작을 이해하는 경우에만 사용하세요."
        }
      },
      "badges": {
        "connected": "연결됨",
        "available": "사용 가능",
        "unavailable": "사용할 수 없음",
        "unknown": "알 수 없음",
        "rubiseEntity": "RUBISE 엔티티",
        "sourceManaged": "소스에서 관리",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "통합 RF Bridge",
        "externalRfBridge": "외부 RF Bridge",
        "autoDiscovered": "자동"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge 이진 센서"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "통합 RF Bridge가 제공하는 이진 센서입니다. RF Bridge 이진 센서 노출이 활성화된 경우에만 표시됩니다."
      },
      "sourceManaged": {
        "title": "소스에서 관리하는 이진 센서",
        "description": "이 엔티티는 MQTT 또는 RF Bridge 같은 RUBISE Home Alarm 소스가 생성하거나 관리합니다. 중복 바인딩을 방지하기 위해 기본적으로 여기서는 숨겨집니다.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "외부 RF Bridge",
          "haEntity": "HA 엔티티",
          "rubiseInternal": "RUBISE",
          "unknown": "알 수 없음"
        },
        "actions": {
          "manageMqtt": "MQTT 관리자에서 관리",
          "manageRfBridge": "RF Bridge에서 관리",
          "manageSensors": "센서에서 관리",
          "internalSource": "내부 소스",
          "unknownSource": "알 수 없는 소스"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "제거된 이 엔티티를 RUBISE에서 영구 삭제할까요?",
        "homeAssistantUnchanged": "기반이 되는 Home Assistant 엔티티 또는 기기는 삭제되지 않습니다.",
        "purgedFeedback": "제거된 엔티티가 RUBISE 저장소에서 영구 삭제되었습니다. Home Assistant에 계속 있다면 다시 검색될 수 있습니다.",
        "excludeWarning": "이 엔티티를 RUBISE에서 제거할까요? 실시간 RUBISE 연결이 분리되며, 복원할 수 있도록 제거된 기기에 남아 있습니다.",
        "purgeWarning": "저장된 제외 항목이 삭제되며 되돌릴 수 없습니다. 엔티티가 Home Assistant에 계속 있다면 검색에서 새 후보로 다시 제안할 수 있습니다.",
        "excludedFeedback": "엔티티가 RUBISE에서 제거되었습니다. 실시간 연결 {{count}}개가 분리되었습니다.",
        "restoredFeedback": "엔티티가 검색으로 복원되었습니다. 경보 경로를 발령하기 전에 검토하고 다시 활성화하세요."
      },
      "lifecycle": {
        "sosUse": "이 센서를 사용하는 SOS 트리거 소스: {{count}}. 센서가 제거된 동안에는 SOS를 시작할 수 없으며, 완전 삭제하면 함께 삭제됩니다.",
        "recoveryUnavailable": "이 항목의 저장된 설정이 없어 복원할 수 없습니다. “{{purge}}”을(를) 선택한 다음 “{{suppressed}}”에서 “{{forget}}”을(를) 선택하고 다시 추가하세요.",
        "views": {
          "active": "활성",
          "suppressed": "억제됨",
          "needs_attention": "확인 필요",
          "excluded": "제외됨"
        },
        "types": {
          "action_target": "경보 동작",
          "notification_target": "알림 대상",
          "alarm_sensor": "경보 센서",
          "event_source": "이벤트 소스",
          "credential_reader": "자격 증명 리더기"
        },
        "actions": {
          "enable": "활성화",
          "disable": "비활성화",
          "restore": "복원",
          "purge": "완전 삭제",
          "forget": "삭제",
          "exclude": "제외"
        },
        "selectResource": "{{name}} 선택",
        "selected": "{{count}}개 선택됨",
        "viewsLabel": "수명 주기 보기",
        "title": "수명 주기 센터",
        "previewTitle": "수명 주기 변경 검토",
        "empty": "이 수명 주기 보기와 일치하는 리소스가 없습니다.",
        "confirm": {
          "enable": "런타임 사용이 재개됩니다. 변경되지 않은 의존성은 필요한 모든 리소스가 활성 상태이고 활성화된 경우에만 재개됩니다.",
          "disable": "런타임 사용은 일시 중지되지만 저장된 의존성은 그대로 연결되어 있습니다.",
          "forget": "억제 삭제 표시가 영구적으로 삭제됩니다. 검색에서 이 리소스를 다시 제안할 수 있습니다.",
          "restore": "리소스가 비활성화된 상태로 복원됩니다. 이 리소스에 의존하는 규칙은 활성화를 누를 때까지 일시 중단된 상태로 남습니다. 변경되지 않은 안전한 관계는 지금 복원되지만, 보안 권한은 여전히 수동 승인이 필요합니다.",
          "purge": "설정과 복구 데이터가 영구적으로 제거됩니다. 검색이 리소스를 다시 만들 수 없도록 최소한의 삭제 표시가 남습니다.",
          "exclude": "리소스가 비활성화되고, 실시간 사용에서 분리되며, 검색에서 억제됩니다. 안전한 관계는 충돌 검사를 거친 복원을 위해 유지됩니다."
        },
        "previewDescription": "리소스 {{count}}개에 대한 {{action}}을(를) 검토하세요. 전체 일괄 작업이 성공하거나, 아무 변경도 저장되지 않습니다.",
        "description": "일반 RUBISE 리소스를 한곳에서 관리합니다. ESPHome 관리자와 RF Bridge 리소스는 각자의 패널에 남아 있습니다.",
        "providers": {
          "manual": "수동",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion 앱",
          "mobile_app": "모바일 앱",
          "ha_entity": "Home Assistant 엔티티",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant 태그",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "카메라"
        },
        "availability": {
          "unknown": "상태 알 수 없음",
          "runtime": "런타임",
          "available": "사용 가능",
          "unavailable": "사용할 수 없음"
        }
      },
      "dialogs": {
        "activeStates": "활성 상태 (쉼표로 구분)",
        "activeStatesHelp": "기본값: on",
        "addAlarmInput": "경보 입력 추가",
        "addCustomEvent": "사용자 지정 이벤트 추가",
        "addCustomTarget": "사용자 지정 대상 추가",
        "addEvent": "이벤트 추가",
        "addSensorSource": "센서 소스로 추가",
        "addTarget": "대상 추가",
        "bind": "바인딩",
        "bindHeading": "바인딩 — {{name}}",
        "createNewSensor": "새 센서 만들기",
        "customEventIntro": "사용자 지정 이벤트는 레시피 동작 빌더에 나타나며 Home Assistant 이벤트 버스를 통해 발생합니다. 기기를 직접 제어하는 대신 자신의 자동화를 실행하려는 경우에 사용하세요.",
        "customEventNameHelp": "레시피 동작 선택기에 표시되는 사람이 읽기 쉬운 레이블",
        "customEventTypeHelp": "발생시킬 Home Assistant 이벤트 유형 문자열",
        "customEventTypes": "사용자 지정 유형 (쉼표로 구분, 선택 사항)",
        "customTargetEntityHelp": "기기의 전체 Home Assistant 엔티티 ID",
        "customTargetNameHelp": "기본값은 엔티티의 표시 이름 또는 엔티티 ID입니다",
        "displayNameHelp": "기본값은 서비스 이름을 읽기 쉽게 바꾼 이름입니다",
        "displayNameOptional": "표시 이름 (선택 사항)",
        "displayNamePickerHelp": "알림 대상 선택기에 표시됩니다",
        "enableTargetNow": "지금 알림 대상으로 활성화",
        "entityFound": "찾음: {{name}} — 상태: {{state}}",
        "entityFoundName": "찾음: {{name}}",
        "entityId": "엔티티 ID",
        "entityIdHelp": "경보 입력 발령에 사용할 전체 Home Assistant 엔티티 ID",
        "entityLabel": "엔티티",
        "entityNotFound": "Home Assistant에서 찾을 수 없습니다 — 그래도 저장됩니다.",
        "eventType": "이벤트 유형",
        "eventTypeHelp": "이 대상이 알림을 받을 때 발생시킬 Home Assistant 이벤트 유형",
        "eventTypesFilter": "이벤트 유형 필터 (선택 사항 — 선택하지 않으면 모든 이벤트가 발령됨)",
        "label": "레이블",
        "linkExistingSensor": "기존 센서에 연결",
        "missingEventType": "이벤트 유형 누락",
        "notifyEntityHelp": "Home Assistant notify 엔티티를 선택하거나 입력하세요. 브라우저 푸시 대상은 가능한 경우 HTML5 콜백을 사용합니다.",
        "notifyService": "Notify 서비스",
        "notifyServiceHelp": "Home Assistant notify 서비스 이름을 사용하세요. notify. 접두사는 선택 사항입니다.",
        "outputModes": {
          "notificationMirror": "일치하는 모든 알림을 미러링",
          "routedTarget": "라우팅된 대상"
        },
        "payloadPresets": {
          "compact": "컴팩트",
          "custom_fields": "사용자 지정 필드",
          "custom_payload": "사용자 지정 페이로드",
          "full_safe": "전체 안전",
          "standard": "표준"
        },
        "payloadProfiles": {
          "basicMessage": "기본 메시지",
          "customData": "사용자 지정 데이터",
          "mobileApp": "모바일 앱 호환성",
          "titleMessage": "제목 + 메시지"
        },
        "selectSensor": "센서 선택",
        "sensorIdExtHelp": "엔티티에 바인딩된 센서는 _ext로 끝나야 합니다",
        "sensorIdPatternHelp": "[a-z0-9_]+ 형식이어야 하며 _ext로 끝나는 것을 권장합니다",
        "staticEventData": "고정 이벤트 데이터 JSON",
        "staticEventDataHelp": "발생하는 Home Assistant 이벤트에 병합되는 선택적 객체입니다. 예: {\"route\":\"security\"}",
        "targetExists": "이 대상이 이미 있습니다. 저장하면 이름과 활성화 상태가 업데이트됩니다.",
        "targetSensor": "대상 센서"
      },
      "errors": {
        "eventTypeFormat": "이벤트 유형에는 문자, 숫자, 밑줄만 사용할 수 있습니다",
        "alreadyRegistered": "이미 등록된 대상입니다",
        "bindingFailed": "센서 바인딩 실패",
        "entityIdRequired": "엔티티 ID는 필수입니다",
        "eventTypeRequired": "이벤트 유형은 필수입니다",
        "lifecycleFailed": "알림 기기 수명 주기 변경 실패",
        "notifyEntityRequired": "Notify 엔티티는 필수입니다",
        "notifyServiceRequired": "Notify 서비스는 필수입니다",
        "selectExistingSensor": "기존 센서를 선택하세요",
        "sensorIdExists": "센서 ID가 이미 있습니다",
        "sensorIdFormat": "센서 ID는 [a-z0-9_]+ 형식이어야 합니다",
        "sensorIdRequired": "센서 ID는 필수입니다",
        "sensorNameRequired": "센서 이름은 필수입니다",
        "sensorNotFound": "센서를 찾을 수 없습니다"
      }
    },
    "recipes": {
      "title": "레시피",
      "alarmReactions": "경보 반응",
      "inputAdapters": "입력 어댑터",
      "vacationSchedules": "휴가 스케줄",
      "addAlarmAction": "경보 동작 추가",
      "editAlarmAction": "경보 동작 편집",
      "addSchedule": "스케줄 추가",
      "editSchedule": "스케줄 편집",
      "noAlarmActions": "설정된 경보 동작이 없습니다.",
      "noSchedules": "설정된 스케줄이 없습니다.",
      "noActions": "동작 없음",
      "test": "테스트",
      "testing": "테스트 중...",
      "fired": "실행됨!",
      "vacation": {
        "title": "휴가 스케줄",
        "haTime": "HA 시간",
        "schedulerStatus": "스케줄러",
        "schedulerActive": "활성",
        "schedulerDisabled": "사용 안 함",
        "registeredSchedules": "등록된 스케줄",
        "invalidSchedulesWarning": "잘못된 스케줄 {{count}}개는 등록되지 않았습니다.",
        "addSchedule": "휴가 스케줄 추가",
        "editSchedule": "스케줄 편집",
        "empty": {
          "title": "아직 휴가 스케줄이 없습니다.",
          "description": "자리를 비운 동안 조명이나 스위치를 켜는 간단한 스케줄을 만드세요."
        },
        "name": "스케줄 이름",
        "enabled": "사용",
        "manualOn": "수동 켜기",
        "manualOnHelp": "이 스케줄의 수동 휴가 모드입니다. 예약 실행을 끄지는 않습니다.",
        "days": "요일",
        "everyDay": "매일",
        "startTime": "시작 시간",
        "endTime": "종료 시간",
        "startAction": "시작 동작",
        "endActionHelp": "종료 동작은 스케줄에 명시적인 종료 동작이 있을 때만 실행됩니다.",
        "test": "테스트",
        "nextRun": "다음",
        "nextRunNone": "다음 실행 없음",
        "lastRun": "마지막",
        "neverRun": "실행된 적 없음",
        "lastResult": "마지막 결과",
        "errors": {
          "scheduleFailed": "스케줄 실패."
        },
        "validation": {
          "nameRequired": "스케줄 이름은 필수입니다",
          "daysRequired": "요일을 하나 이상 선택하세요",
          "invalidTime": "올바른 시간을 입력하세요",
          "actionRequired": "동작 대상과 서비스를 선택하세요"
        },
        "requireVacationMode": "휴가 모드 필요",
        "requireVacationModeHelp": "켜면 이 스케줄은 경보가 휴가 경비 중일 때만 실행됩니다.",
        "status": {
          "disabled": "사용 안 함",
          "invalid": "잘못됨",
          "no_action": "동작 없음",
          "scheduled": "예약됨",
          "completed": "완료됨"
        },
        "scope": "범위",
        "manualSimulation": {
          "label": "수동 휴가 시뮬레이션",
          "description": "수동 재실 시뮬레이션이나 테스트를 위해 이 스케줄을 즉시 켭니다. 예약된 시작 및 종료 시간은 정상적으로 작동합니다.",
          "badge": "수동 시뮬레이션",
          "help": "이 휴가 스케줄을 현재 활성 상태인 것처럼 실행합니다. 재실 시뮬레이션이나 테스트에 유용합니다. 예약된 시작 및 종료 시간은 정상적으로 작동합니다.",
          "on": "수동 시뮬레이션 켜짐",
          "off": "수동 시뮬레이션 꺼짐"
        },
        "onlyVacationMode": {
          "label": "휴가 모드에서만 실행",
          "description": "켜면 이 스케줄은 경보가 휴가 경비 중일 때만 실행됩니다. 휴가 모드가 활성이 아니어도 같은 재실 루틴이 실행되게 하려면 끄세요.",
          "badge": "휴가 모드 전용"
        },
        "startActions": "시작 동작",
        "endActions": "종료 동작",
        "actionsHelp": "시작 동작은 시작 시간에 실행됩니다. 종료 동작은 종료 시간이 설정된 경우에만 실행됩니다.",
        "endActionsHelp": "종료 동작은 종료 시간에 실행됩니다. 비워 두면 가능한 경우 RUBISE가 안전한 반대 동작을 도출합니다.",
        "enabledHelp": "이 휴가 스케줄이 예약된 시간에 실행되도록 허용합니다.",
        "enabledBadge": "사용",
        "disabledBadge": "사용 안 함",
        "controls": "제어",
        "scheduleControls": "스케줄 제어",
        "scopeAndControl": "범위 및 제어",
        "browserTime": "브라우저 시간",
        "timezoneMismatch": "시간대가 다릅니다. 스케줄 시간은 Home Assistant 시간으로 해석됩니다."
      },
      "manualOn": "수동 켜짐",
      "fields": {
        "label": "레이블",
        "triggerWhenAlarmStateIs": "경보 상태가 다음일 때 발령:",
        "offTime": "끄는 시간",
        "activeDays": "활성 요일",
        "onlyVacationMode": "휴가 모드에서만 활성",
        "manualOverrideActive": "수동 재정의 활성",
        "manualOverrideHelp": "경보 상태와 관계없이 켜기 동작이 즉시 실행되도록 강제합니다. 테스트에 유용합니다.",
        "onTimeActions": "켜는 시간 동작(끄는 시간에는 turn_on -> turn_off가 자동으로 반대로 실행됨):",
        "triggerWhenSensorAlertFires": "센서 알림이 발생할 때:"
      },
      "description": "레시피는 경보 상태가 바뀌거나 스케줄에 도달했을 때 간단한 동작을 실행합니다. 조명, 스위치, 장면, 스크립트를 제어하거나 호환성 이벤트를 내보낼 수 있습니다. 레시피는 Home Assistant 자동화를 대체하지 않으며, 일반적인 경보 중심의 바로 가기를 제공합니다.",
      "tabs": {
        "alarmReactions": "경보 반응",
        "actionSchedules": "동작 스케줄",
        "vacationSchedules": "휴가 스케줄",
        "alarmScheduler": "경보 스케줄러",
        "smartArmTriggers": "스마트 경비 트리거",
        "tags": "태그"
      },
      "help": {
        "alarmReactions": "경보가 발령, 외출 경비, 해제됨 같은 선택한 상태가 되거나 연결된 센서 알림 규칙이 발생할 때 동작을 실행합니다.",
        "actionSchedules": "정해진 시간에 동작을 실행합니다. 원하면 스케줄을 하나의 경보 모드로 제한할 수 있습니다.",
        "vacationSchedules": "자리를 비웠거나 휴가 모드가 활성화된 동안 재실 위장 스타일의 동작을 실행합니다.",
        "alarmScheduler": "정해진 시간에 자동으로 경비를 설정합니다. 예약된 해제는 선택 사항이며 신중하게 사용해야 합니다.",
        "smartArmTriggers": "선택한 센서가 일반 경보 파이프라인을 통해 경비 설정을 요청하게 합니다. 스마트 경비는 경비 설정만 할 수 있으며 경보를 해제하지 않습니다."
      },
      "actions": {
        "title": "동작",
        "add": "동작 추가",
        "addReaction": "반응 추가",
        "deviceAction": "기기 동작",
        "deviceActionHelp": "조명, 스위치, 장면, 스크립트, 도우미처럼 RUBISE가 직접 처리할 수 있는 알려진 Home Assistant 엔티티를 제어합니다.",
        "customEvent": "사용자 지정 이벤트",
        "customEventHelp": "사용자 지정 이벤트는 RUBISE가 직접 제어하지 않는 자동화나 통합과의 호환을 위해 Home Assistant 이벤트를 발생시킵니다.",
        "editorHelp": "가능하면 등록된 대상을 선택하세요. 대상이 목록에 없을 때만 엔티티 ID를 직접 입력하세요.",
        "eventType": "이벤트 유형",
        "eventData": "이벤트 데이터 JSON",
        "eventDataHelp": "올바른 JSON을 사용하세요. 데이터가 필요 없으면 {}를 사용하세요.",
        "customEvents": "사용자 지정 이벤트",
        "noTargets": "아직 등록된 대상이 없습니다. 기기를 열어 대상을 등록하거나 엔티티 ID를 직접 입력하세요.",
        "entityId": "엔티티 ID",
        "state": "상태",
        "entityNotFound": "Home Assistant에서 엔티티를 찾을 수 없습니다",
        "selectAction": "동작 선택...",
        "service": "서비스, 예: turn_on",
        "types": {
          "device": "기기 동작",
          "homeAssistantService": "Home Assistant 서비스",
          "sceneScript": "장면 또는 스크립트",
          "customEvent": "사용자 지정 이벤트"
        },
        "helpers": {
          "device": "조명, 스위치, 장면, 스크립트, 도우미처럼 RUBISE가 직접 처리할 수 있는 알려진 Home Assistant 엔티티를 제어합니다.",
          "homeAssistantService": "light.turn_on, switch.turn_off, script.turn_on 같은 Home Assistant 서비스를 호출합니다.",
          "sceneScript": "장면을 활성화하거나 스크립트를 실행합니다.",
          "customEvent": "다른 자동화나 통합과의 호환을 위해 Home Assistant 이벤트를 발생시킵니다.",
          "eventData": "이벤트 데이터는 올바른 JSON이어야 합니다. 데이터가 필요 없으면 {}를 사용하세요.",
          "serviceData": "선택 사항인 Home Assistant 서비스 데이터를 JSON으로 입력하세요. 데이터가 필요 없으면 {}를 사용하세요."
        },
        "editor": {
          "type": "동작 유형",
          "chooseRegisteredTarget": "등록된 대상 선택",
          "manualEntityHelp": "대상이 목록에 없을 때만 사용하세요.",
          "noTargets": "등록된 대상을 찾지 못했습니다. Home Assistant 엔티티 ID를 직접 입력하세요.",
          "serviceName": "서비스 이름",
          "serviceData": "서비스 데이터 JSON",
          "addSuccessAction": "성공 시 동작 추가",
          "addReactionAction": "반응 동작 추가",
          "addScheduledAction": "예약 동작 추가",
          "addStartAction": "시작 동작 추가",
          "addEndAction": "종료 동작 추가",
          "target": "대상",
          "manualEntityId": "엔티티 ID 직접 입력",
          "remove": "동작 제거"
        },
        "validation": {
          "invalidJson": "이벤트 데이터는 올바른 JSON이어야 합니다. 데이터가 필요 없으면 {}를 사용하세요."
        },
        "compatibilityAcknowledge": "이 호환성 동작이 선택한 Home Assistant 엔티티를 작동시킬 수 있음을 이해합니다.",
        "compatibilityWarning": "고급 수동 서비스 호출은 등록된 동작 편집기를 거치지 않습니다. RUBISE는 실행 시점에 도메인, 서비스, 엔티티, 데이터를 여전히 검증합니다.",
        "devicesGroup": "기기",
        "eventOptionPrefix": "[이벤트] {{name}}"
      },
      "dialogs": {
        "addReaction": "경보 반응 추가",
        "editReaction": "경보 반응 편집",
        "reactionSubtitle": "선택한 경보 상태가 되거나 연결된 센서 알림이 발생하면 Home Assistant 동작을 보냅니다.",
        "triggerHelp": "이 반응을 실행할 경보 상태를 선택하세요. 예: 경보 발령 상태에서 경보가 울리면 조명을 켭니다.",
        "actionScheduleSubtitle": "정해진 시간에 동작을 실행합니다. 원하면 스케줄을 하나의 경보 모드로 제한할 수 있습니다.",
        "vacationSubtitle": "자리를 비웠거나 휴가 모드가 활성화된 동안 재실 위장 스타일의 동작을 실행합니다.",
        "alarmScheduleSubtitle": "기존 경보 파이프라인을 통해 경비 설정 또는 선택적 해제를 요청합니다.",
        "overnightHelp": "심야 시간 범위를 지원합니다. 예를 들어 22:00~06:00은 선택한 요일에 시작해 다음 날 아침까지 이어집니다.",
        "sensorAlertTriggerHelp": "휴대폰이 알림을 받지 않더라도, 발생했을 때 이 반응을 실행할 센서 알림 규칙을 선택하세요. 경보 상태, 센서 알림 규칙 또는 둘 다 사용할 수 있습니다.",
        "noSensorAlertRules": "아직 센서 알림 규칙이 없습니다. 센서 알림 탭에서 추가하세요."
      },
      "validation": {
        "nameRequired": "이름은 필수입니다",
        "daysRequired": "요일을 하나 이상 선택하세요",
        "invalidTime": "올바른 시간을 입력하세요",
        "invalidJson": "이벤트 데이터는 올바른 JSON이어야 합니다. 데이터가 필요 없으면 {}를 사용하세요.",
        "triggerRequired": "경보 상태 또는 센서 알림 규칙을 하나 이상 선택하세요"
      },
      "modeFilters": {
        "always": "항상",
        "disarmed": "해제된 경우에만",
        "armedHome": "재택 경비 중일 때만",
        "armedAway": "외출 경비 중일 때만",
        "armedNight": "야간 경비 중일 때만",
        "armedVacation": "휴가 경비 중일 때만",
        "armedCustomBypass": "사용자 지정 우회 경비 중일 때만"
      },
      "actionSchedules": {
        "add": "동작 스케줄 추가",
        "edit": "동작 스케줄 편집",
        "modeFilter": "경보 모드 제한",
        "empty": {
          "title": "아직 동작 스케줄이 없습니다.",
          "description": "정해진 시간에 간단한 Home Assistant 동작을 실행하려면 스케줄을 추가하세요."
        },
        "startActions": "시작 동작",
        "endActions": "종료 동작",
        "regenerateEndActions": "종료 동작 다시 생성",
        "regenerateConfirm": "현재 종료 동작을 시작 동작에서 도출한 안전한 반대 동작으로 교체할까요?",
        "endActionsHelp": "종료 동작은 종료 시간에 표시된 순서대로 실행됩니다. 시작 단계와는 별도로 저장됩니다."
      },
      "scheduler": {
        "add": "경보 스케줄 추가",
        "edit": "경보 스케줄 편집",
        "alarmAction": "경보 동작",
        "time": "시간",
        "timezone": "시간대",
        "allowDisarm": "이 스케줄이 경보를 해제하도록 허용",
        "allowDisarmHelp": "예약된 해제는 보안을 낮출 수 있습니다. 신뢰할 수 있는 루틴에만 켜세요.",
        "disarmWarning": "예약된 해제는 보안을 낮출 수 있습니다. 신뢰할 수 있는 루틴에만 사용하세요.",
        "disarmBadge": "예약된 해제",
        "successActions": "성공 후 동작",
        "successActionsHelp": "예약된 경보 동작이 성공한 후에만 실행할 선택적 동작입니다.",
        "empty": {
          "title": "아직 경보 스케줄이 없습니다.",
          "description": "경보를 자동으로 경비 설정하려면 스케줄을 추가하세요."
        },
        "actions": {
          "armHome": "재택 경비",
          "armAway": "외출 경비",
          "armNight": "야간 경비",
          "armVacation": "휴가 경비",
          "armCustomBypass": "사용자 지정 우회 경비",
          "disarm": "경비 해제"
        },
        "pinPolicies": {
          "backend": "경보 설정 사용",
          "always": "항상 PIN 필요",
          "never": "PIN 없음, 백엔드가 허용하는 경우에만"
        },
        "validation": {
          "disarmRequiresConfirmation": "해제 스케줄을 저장하기 전에 예약 해제 확인을 켜세요."
        },
        "approved": "승인됨",
        "approvalRequired": "승인 필요",
        "reviewApprove": "검토 및 승인",
        "approvalConfirm": "이 스케줄을 정확히 이대로 승인할까요? 이후 동작, 시간, 반복, 성공 시 동작을 변경하면 승인이 취소됩니다. 시간은 Home Assistant를 자동으로 따릅니다.",
        "scopedApprovalHelp": "변경 사항을 저장하면 이전 승인이 취소됩니다. 활성화하려면 관리자가 이 동작, 시간, 반복, 성공 시 동작 정의를 정확히 검토하고 승인해야 합니다. 스케줄 시간은 Home Assistant를 자동으로 따릅니다."
      },
      "reactions": {
        "add": "반응 추가",
        "edit": "반응 편집",
        "sensorAlertBadge": "센서 알림: {{name}}",
        "ruleRemoved": "규칙이 제거됨"
      },
      "schedules": {
        "addActionSchedule": "동작 스케줄 추가",
        "addVacationSchedule": "휴가 스케줄 추가"
      },
      "smartArm": {
        "add": "스마트 경비 트리거 추가",
        "enableFeature": "스마트 경비 트리거 사용",
        "globalStatus": "스마트 경비",
        "enabled": "사용",
        "disabled": "사용 안 함",
        "invalid": "잘못됨",
        "rulesConfigured": "개의 규칙이 설정됨",
        "conditions": "조건",
        "cooldown": "쿨다운 {{seconds}}초",
        "oncePerWindow": "스케줄 시간대당 한 번",
        "delay": "대기 지연",
        "lastResult": "마지막 결과",
        "lastOk": "경비 설정 준비됨",
        "test": "테스트",
        "testWouldRun": "테스트에서 경비 설정을 요청함",
        "testWouldNotRun": "테스트에서 실행되지 않음",
        "sourceUnknown": "알 수 없는 소스",
        "safetyNote": "스마트 경비 트리거는 기존 경보 파이프라인을 통해 경비 설정만 요청합니다. 해제하거나 PIN 규칙을 우회하거나 경보 상태를 직접 변경할 수 없습니다.",
        "armOnlyWarning": "스마트 경비는 경비 설정 전용입니다. 시간 기반 해제는 경보 스케줄러를 사용하고, 해제는 그곳에서 직접 선택한 경우에만 켜 두세요.",
        "empty": {
          "title": "아직 스마트 경비 트리거가 없습니다.",
          "description": "적절한 조건이 충족되면 신뢰할 수 있는 센서가 경비 설정을 요청하도록 트리거를 추가하세요."
        },
        "pending": {
          "title": "스마트 경비 대기 중",
          "runsAt": "실행 시각",
          "cancel": "대기 중인 경비 설정 취소"
        },
        "dialog": {
          "add": "스마트 경비 트리거 추가",
          "edit": "스마트 경비 트리거 편집",
          "subtitle": "센서, 트리거, 경비 동작, 스케줄, 안전장치를 선택하세요. 이 기능은 경비 설정만 요청합니다."
        },
        "templates": {
          "title": "시작 템플릿",
          "leave_house": {
            "title": "집을 나갈 때",
            "description": "마지막 출구, 대문 또는 바깥 문으로 외출 경비 설정을 요청합니다."
          },
          "bedtime": {
            "title": "취침",
            "description": "저녁에 복도나 침실 센서로 야간 경비 설정을 요청합니다."
          },
          "manual_sensor": {
            "title": "사용자 지정 센서",
            "description": "간단한 센서 기반 경비 설정 요청으로 시작합니다."
          },
          "area_protection": {
            "title": "구역 보호",
            "description": "구역 센서로 대기 지연 후 선택한 모드의 경비 설정을 요청합니다."
          }
        },
        "sections": {
          "source": "소스",
          "trigger": "트리거",
          "action": "경비 설정 요청",
          "schedule": "스케줄",
          "conditions": "안전장치"
        },
        "fields": {
          "name": "트리거 이름",
          "enabledHelp": "사용 안 함으로 설정한 스마트 경비 트리거는 저장되지만 경비 설정을 요청하지 않습니다.",
          "manualEntity": "Home Assistant 엔티티 ID 직접 입력",
          "durationSeconds": "지속 시간(초)",
          "windowSeconds": "닫힘 허용 시간(초)",
          "delaySeconds": "대기 지연(초)",
          "pinPolicy": "PIN 정책",
          "allowCancel": "대기 지연 중 취소 허용",
          "allowCancelHelp": "지연 중에 센서가 이전 상태로 돌아가면 대기 중인 경비 설정이 취소됩니다. 버튼과 동작 센서는 저절로 정상으로 돌아가므로 '활성화될 때' 및 '열릴 때'에는 적용되지 않습니다.",
          "from": "시작",
          "to": "종료",
          "timezone": "시간대",
          "blockTriggered": "경보 발령 중에는 차단",
          "blockTriggeredHelp": "경보가 활성인 동안 새 경비 설정 요청이 시작되는 것을 방지합니다.",
          "blockPending": "경보 대기 중에는 차단",
          "blockPendingHelp": "진입 지연 또는 퇴실 지연 위에 스마트 경비 요청이 겹치는 것을 방지합니다.",
          "blockSos": "SOS / 강요 중에는 차단",
          "blockSosHelp": "긴급 상황이 진행 중이면 자동 경비 설정 요청이 차단됩니다.",
          "cooldownSeconds": "쿨다운(초)",
          "disarmBlockSeconds": "해제 후 대기 시간(초)",
          "disarmBlockHelp": "해제 직후에는 센서가 경비를 설정할 수 없어 귀가할 때 경비가 다시 설정되지 않습니다. 0이면 꺼집니다.",
          "oncePerWindow": "스케줄 시간대당 한 번",
          "oncePerWindowHelp": "하나의 예약된 시간대 동안 같은 트리거가 반복해서 경비를 설정하는 것을 방지합니다."
        },
        "sources": {
          "choose": "센서 소스 선택",
          "managed": "관리되는 센서",
          "rfBridge": "RF Bridge 센서",
          "binarySensors": "Home Assistant 이진 센서",
          "sensor": "관리되는 센서",
          "rf_bridge_sensor": "RF Bridge 센서",
          "ha_binary_sensor": "Home Assistant 이진 센서",
          "service": "서비스 소스"
        },
        "sourceHelp": "의도적인 재실 또는 외출 행동을 나타내는 신뢰할 수 있는 센서를 사용하세요. 스마트 경비 소스는 자주 깜빡이거나 실수로 발령되는 센서여서는 안 됩니다.",
        "triggers": {
          "becomesActive": "활성화될 때",
          "becomesInactive": "비활성화될 때",
          "opens": "열릴 때",
          "closes": "닫힐 때",
          "activeFor": "활성 유지 시간",
          "inactiveFor": "비활성 유지 시간",
          "opensThenCloses": "열렸다가 닫힐 때"
        },
        "triggerHelp": "경비 설정을 요청할 센서 전환을 선택하세요. 지속 시간 트리거는 조건을 평가하기 전에 대기합니다.",
        "pinPolicies": {
          "useAlarmSettings": "경보 설정 사용",
          "neverRequirePin": "PIN 없음, 백엔드가 허용하는 경우에만",
          "requireConfirmation": "확인 필요"
        },
        "schedule": {
          "always": "항상 활성",
          "scheduled": "예약됨",
          "disabled": "사용 안 함"
        },
        "scheduleHelp": {
          "always": "이 트리거는 언제든 경비 설정을 요청할 수 있습니다.",
          "scheduled": "이 트리거는 선택한 시간대에만 경비 설정을 요청합니다. 심야 시간 범위를 지원합니다.",
          "disabled": "트리거는 저장되지만 다시 사용 설정하기 전에는 경비 설정을 요청하지 않습니다."
        },
        "validation": {
          "sourceRequired": "소스 센서를 선택하거나 Home Assistant 이진 센서 엔티티를 입력하세요."
        },
        "blockReasons": {
          "none": "차단 사유 없음",
          "disabled": "사용 안 함",
          "global_disabled": "스마트 경비 사용 안 함",
          "validation_failed": "검증 실패",
          "schedule_disabled": "스케줄 사용 안 함",
          "outside_schedule": "스케줄 시간대 밖",
          "alarm_state_not_allowed": "허용되지 않는 경보 상태",
          "alarm_triggered": "경보가 발령 중",
          "alarm_pending": "경보가 대기 중",
          "sos_active": "SOS / 강요 활성",
          "pending_exists": "다른 스마트 경비 요청이 대기 중",
          "cooldown_active": "쿨다운 중",
          "already_ran_this_window": "이 스케줄 시간대에 이미 실행됨",
          "clear_zone_active": "필수 정상 구역이 활성 상태",
          "clear_sensor_active": "필수 정상 센서가 활성 상태",
          "required_entity_inactive": "필수 엔티티가 비활성 상태",
          "required_entity_active": "비활성이어야 하는 엔티티가 활성 상태",
          "no_motion_window": "움직임 없음 조건 불충족",
          "presence_home": "재실 조건상 누군가 집에 있음",
          "presence_away": "재실 조건상 모두 외출 중",
          "requires_confirmation": "확인 필요",
          "pending_expired": "Home Assistant가 꺼져 있는 동안 지연이 끝남",
          "confirmation_not_sent": "확인을 요청할 수 있는 휴대전화가 없음",
          "dependency_suspended": "일시 중지됨: 사용하는 센서가 비활성화되었거나 제거됨",
          "no_matching_rule": "일치하는 규칙 없음",
          "source_inactive": "소스가 비활성 상태",
          "rule_not_found": "규칙을 찾을 수 없음",
          "disarm_not_supported": "스마트 경비는 해제할 수 없음",
          "invalid_alarm_action": "잘못된 경비 동작",
          "source_required": "소스 필요",
          "invalid_schedule": "잘못된 스케줄",
          "days_required": "요일을 하나 이상 선택하세요",
          "allowed": "허용됨",
          "feature_disabled": "스마트 경비 사용 안 함",
          "rule_disabled": "규칙 사용 안 함",
          "schedule_inactive": "스케줄 시간대 밖",
          "pending_rule_exists": "다른 스마트 경비 요청이 대기 중",
          "already_fired_this_window": "이 스케줄 시간대에 이미 실행됨",
          "zone_not_clear": "필수 정상 구역이 활성 상태",
          "sensor_not_clear": "필수 정상 센서가 활성 상태",
          "entity_condition_failed": "엔티티 조건 불충족",
          "motion_recently_detected": "최근 움직임 조건 불충족",
          "manual_disarm_block": "수동 해제 후 차단됨",
          "unknown_source": "알 수 없는 소스",
          "trigger_not_matched": "트리거 조건이 일치하지 않음",
          "waiting_for_close": "닫힘 이벤트 대기 중",
          "location_profile_disabled": "휴대폰 이탈 프로필 사용 안 함",
          "location_safety_ack_required": "안전 확인 필요",
          "location_entity_required": "재실 엔티티 필요",
          "location_invalid_entity": "잘못된 재실 엔티티",
          "location_state_unsafe": "재실 상태를 알 수 없거나 사용할 수 없음",
          "location_not_home_before_departure": "출발 전에 엔티티가 재택 상태가 아니었음",
          "location_not_away": "엔티티가 집에서 떠나 있지 않음",
          "location_not_everyone_away": "선택한 모두가 외출 중인 것은 아님",
          "location_stale": "재실 업데이트가 너무 오래됨",
          "location_condition_failed": "경비 금지 조건이 활성 상태",
          "location_episode_active": "이탈 건이 이미 대기 중",
          "location_episode_completed": "이 이탈 건은 이미 실행됨",
          "location_alarm_not_disarmed": "경보가 해제 상태가 아님",
          "household_home": "누군가 집에 있음",
          "household_unavailable": "가구 재실 정보를 사용할 수 없음",
          "household_unknown": "가구 구성원의 위치를 알 수 없음",
          "user_absent": "사람이 부재 중으로 표시됨"
        }
      },
      "locationAware": {
        "title": "휴대폰 이탈 경비 설정",
        "description": "선택한 Home Assistant 재실 엔티티가 집을 떠나면 경보를 자동으로 경비 설정할 수 있습니다. Home Assistant의 집 구역만 사용합니다.",
        "globalEnabled": "휴대폰 이탈 경비 설정 사용",
        "add": "휴대폰 경비 프로필 추가",
        "minutes": "분 유예",
        "episode": "건",
        "resetEpisode": "건 초기화",
        "testWouldArm": "테스트에서 경비 설정을 요청함",
        "testWouldNotArm": "테스트에서 경비를 설정하지 않음",
        "testArmAccepted": "테스트 경비 설정 수락됨",
        "testArmFailed": "테스트 경비 설정 실패",
        "safetyNote": "휴대폰 이탈 경비 설정은 선택 사항이며 보수적으로 동작합니다. 해제하지 않으며, GPS 위치는 해당 옵션을 켠 경우에만 저장하고, 경비 설정을 요청하기 전에 경보가 여전히 해제 상태인지 확인합니다.",
        "armOnlyWarning": "이 기능은 경비 설정만 할 수 있습니다. 경보를 해제하지 않으며 일반 경보 파이프라인을 우회하지 않습니다.",
        "policyHelp": "특정 사람은 선택한 한 사람을 감시합니다. 선택한 사람 중 하나는 집을 떠나는 첫 번째 선택 엔티티를 감시합니다. 선택한 모두는 선택한 모든 엔티티가 외출 상태가 될 때까지 기다립니다.",
        "noPresenceEntities": "person 또는 device_tracker 엔티티를 찾지 못했습니다. 먼저 Home Assistant person 또는 기기 추적기를 만드세요.",
        "safetyAckText": "켜기 전에 신중히 검토하세요. 알 수 없거나 사용할 수 없는 위치 상태는 안전 우선으로 처리되며, 재시작 후 이미 외출 중인 휴대폰은 집에 돌아왔다가 다시 나갈 때까지 경비를 설정하지 않습니다.",
        "empty": {
          "title": "아직 휴대폰 이탈 프로필이 없습니다.",
          "description": "선택한 휴대폰이나 사람이 집을 떠난 후 경비 설정을 요청하도록 프로필을 추가하세요."
        },
        "dialog": {
          "add": "휴대폰 이탈 경비 설정 추가",
          "edit": "휴대폰 이탈 경비 설정 편집",
          "subtitle": "Home Assistant person 또는 device_tracker 엔티티를 사용해 이탈 후 경비 설정을 요청합니다. 위치 값은 RUBISE에 저장되지 않습니다."
        },
        "sections": {
          "departure": "이탈 트리거",
          "armRequest": "경비 설정 요청",
          "conditions": "경비하지 않을 조건",
          "notificationRouting": "알림 라우팅"
        },
        "fields": {
          "name": "프로필 이름",
          "enabledHelp": "사용 안 함으로 설정한 프로필은 저장되지만 경비 설정을 요청하지 않습니다.",
          "triggerPolicy": "트리거 정책",
          "entities": "재실 엔티티",
          "primaryEntity": "특정 사람",
          "graceMinutes": "유예 시간(분)",
          "recentUpdateHours": "최근 업데이트 시간 범위(시간)",
          "requireRecentUpdate": "최근 재실 업데이트 필요",
          "requireRecentUpdateHelp": "선택한 재실 엔티티가 최근에 업데이트되지 않았으면 경비 설정을 차단합니다.",
          "requireConfirmedLocation": "경비 설정 전에 확인된 위치를 기다리기",
          "requireConfirmedLocationHelp": "끄면 이 휴대폰이 새 위치를 보낼 수 없어도 카운트다운이 끝날 때 RUBISE가 경비를 설정합니다. 귀가 보고가 있으면 여전히 취소됩니다.",
          "manualDisarmSuppression": "수동 해제 후 억제",
          "manualDisarmSuppressionHelp": "이 프로필이 경비를 설정한 후에는 이탈 엔티티가 집에 돌아왔다가 다시 나갈 때까지 다시 경비를 설정하지 않습니다.",
          "safetyAcknowledged": "선택한 휴대폰이 집을 떠나면 경보가 경비 설정될 수 있음을 이해합니다.",
          "graceRadiusEnabled": "진단용 지도 여유 표시",
          "graceRadiusDistance": "지도 표시 여유",
          "graceRadiusUnit": "단위",
          "graceRadiusHelp": "시각 보조용일 뿐입니다. 재실 또는 외출은 Home Assistant 상태가 결정하며, 이 여유는 경비 설정을 승인하지 않습니다.",
          "behavior": "이탈 유예 시간 이후",
          "targetArmMode": "대상 경비 모드",
          "quickArmDevice": "빠른 경비 알림 기기",
          "chooseNotificationDevice": "알림 기기 선택",
          "quickArmDeviceHelp": "이탈 프롬프트는 이 설정된 알림 기기로만 전송됩니다.",
          "quickArmAuthentication": "빠른 경비 인증",
          "assignedUser": "지정된 RUBISE 사용자",
          "chooseUser": "사용자 선택",
          "assignedUserHelp": "PIN 없는 빠른 경비에 필요하며, 추측 없이 권한을 점검할 수 있습니다.",
          "blockedResultRoute": "경비 설정 요청이 차단되면 알림",
          "primaryNotificationTarget": "기본 알림 대상",
          "notificationGroups": "알림 그룹"
        },
        "policies": {
          "specificPerson": "특정 사람이 떠날 때",
          "anySelected": "선택한 사람 중 누구든 떠날 때",
          "everyoneSelected": "선택한 모두가 외출 중"
        },
        "conditions": {
          "help": "이 선택적 안전장치는 이탈 트리거와 별개입니다. 조건을 평가할 수 없으면 프로필은 경비를 설정하지 않습니다.",
          "add": "조건 추가",
          "entity": "엔티티 ID",
          "operator": "연산자",
          "value": "값",
          "operators": {
            "stateEquals": "상태가 같음",
            "stateNotEquals": "상태가 같지 않음",
            "stateIn": "상태가 다음 중 하나",
            "numericAbove": "숫자 상태가 초과",
            "numericBelow": "숫자 상태가 미만",
            "isUnknown": "알 수 없음",
            "isUnavailable": "사용할 수 없음"
          }
        },
        "validation": {
          "entityRequired": "사람 또는 기기 추적기를 하나 이상 선택하세요.",
          "primaryRequired": "감시할 특정 사람을 선택하세요.",
          "safetyAckRequired": "이 프로필을 사용하기 전에 안전 참고 사항을 확인하세요.",
          "quickArmDeviceRequired": "빠른 경비 프롬프트를 받을 알림 기기를 선택하세요.",
          "quickArmUserRequired": "PIN 없는 빠른 경비에 사용할 RUBISE 사용자를 선택하세요.",
          "quickArmNoPinAckRequired": "저장하기 전에 PIN 없는 빠른 경비 경고를 확인하세요.",
          "notificationTargetRequired": "이 이탈 프로필에 알림 기기 또는 그룹을 하나 이상 선택하세요."
        },
        "setupAndTest": "설정 및 테스트",
        "setupPrimary": "휴대폰 이탈 경비 설정 구성",
        "onboardingAction": "프로필 추가",
        "viewSetupSteps": "설정 단계 보기",
        "status": {
          "noProfiles": "꺼짐 - 프로필 없음",
          "paused": "일시 중지됨",
          "monitoring": "프로필 {count}개 모니터링 중"
        },
        "master": {
          "title": "휴대폰 이탈 자동화",
          "description": "꺼져 있으면 모든 휴대폰 이탈 프로필이 일시 중지됩니다. 수동 경보 제어와 저장된 프로필 설정은 바뀌지 않습니다."
        },
        "readiness": {
          "ready": "준비됨",
          "paused": "일시 중지됨",
          "needs_home_zone": "확인 필요",
          "needs_presence_entity": "확인 필요",
          "entity_unavailable": "확인 필요",
          "presence_stale": "확인 필요",
          "coordinates_unavailable": "지도 마커 사용 불가",
          "invalid_profile": "확인 필요",
          "condition_error": "차단됨",
          "blocked": "차단됨",
          "waiting_for_departure": "이탈 대기 중",
          "grace_active": "유예 시간",
          "already_armed": "건너뜀",
          "suppressed": "억제됨",
          "needs_notification_target": "알림 대상 필요"
        },
        "readinessDescriptions": {
          "ready": "프로필에 안전한 이탈 건에 필요한 정보가 있습니다.",
          "feature_disabled": "휴대폰 이탈 자동화 또는 스마트 경비가 일시 중지되었습니다.",
          "location_profile_disabled": "이 프로필은 저장되었지만 사용 안 함 상태입니다.",
          "needs_home_zone": "Home Assistant 집 구역의 위치 또는 반경을 사용할 수 없습니다.",
          "needs_presence_entity": "올바른 person 또는 device_tracker 엔티티를 선택하세요.",
          "entity_unavailable": "선택한 재실 엔티티가 알 수 없음 또는 사용 불가 상태입니다.",
          "presence_stale": "선택한 휴대폰 또는 사람이 최근 업데이트를 제공하지 않았습니다.",
          "coordinates_unavailable": "이 추적기는 구역 상태만 공유합니다. 이탈 경비 설정은 계속 작동할 수 있지만 마커는 표시할 수 없습니다.",
          "invalid_profile": "프로필에 누락되었거나 올바르지 않은 설정이 있습니다.",
          "condition_error": "경비 금지 조건을 평가할 수 없었습니다.",
          "location_condition_failed": "경비 금지 조건이 활성 상태입니다.",
          "already_armed": "경보가 해제 상태가 아니므로 자동 경비 설정 요청이 이루어지지 않습니다.",
          "waiting_for_departure": "프로필이 실제 재실에서 외출로의 전환을 기다리고 있습니다.",
          "already_away_no_episode": "선택한 엔티티가 이미 외출 중입니다. 집에 돌아왔다가 다시 나가면 새 이탈 건이 시작됩니다.",
          "grace_active": "이탈이 감지되었으며 유예 시간이 진행 중입니다.",
          "suppressed": "수동 해제 보호가 이번 이탈에 대한 또 다른 자동 경비 설정 요청을 억제하고 있습니다.",
          "allowed": "현재 점검을 통과했습니다.",
          "location_not_away": "선택한 엔티티가 집에서 떠나 있지 않습니다.",
          "location_not_everyone_away": "선택한 모두가 아직 외출 중인 것은 아닙니다.",
          "location_stale": "재실 데이터가 너무 오래되었습니다.",
          "location_alarm_not_disarmed": "경보가 해제 상태가 아닙니다.",
          "paused_alarm_not_disarmed": "경보가 해제 상태가 아니므로 위치 새로고침이 일시 중지되었습니다. 경보가 해제되면 점검이 재개됩니다.",
          "location_grace_radius_unavailable": "지도 여유 미리보기에는 선택한 추적기의 실시간 좌표가 필요합니다.",
          "location_within_grace_radius": "선택한 추적기는 시각적으로 집 구역과 진단용 지도 여유 안에 있습니다.",
          "quick_arm_device_required": "빠른 경비 프롬프트를 받을 알림 기기를 선택하세요.",
          "quick_arm_user_required": "PIN 없는 빠른 경비 프로필이 권한을 부여할 RUBISE 사용자를 선택하세요.",
          "quick_arm_no_pin_ack_required": "이 프로필을 사용하기 전에 PIN 없는 빠른 경비 경고를 확인하세요.",
          "quick_arm_prompt_failed": "RUBISE가 빠른 경비 프롬프트를 보낼 수 없었습니다.",
          "monitor_only": "이 프로필은 이탈 결과를 기록하지만 경비를 설정하거나 동작 프롬프트를 보내지 않습니다.",
          "stale_departure_episode": "이 빠른 경비 동작이 더 이상 현재 이탈 건과 일치하지 않습니다.",
          "notification_target_required": "이 프로필을 사용하기 전에 알림 기기 또는 그룹을 하나 이상 선택하세요.",
          "notification_target_unavailable": "설정된 이탈 알림 대상에 활성화된 기기가 없습니다.",
          "diagnostic_map_margin_only": "표시 여유는 시각적인 용도일 뿐입니다. Home Assistant의 재실/외출 상태가 계속 기준이 됩니다.",
          "stale_home_verification_disabled": "이 프로필에서는 오래된 재실 확인이 사용 안 함 상태입니다.",
          "fresh_home": "선택한 휴대폰 또는 사람이 집에 있으며 업데이트가 아직 최신입니다.",
          "stale_home": "선택한 휴대폰 또는 사람이 여전히 집에 있지만 최근에 업데이트되지 않았습니다.",
          "no_companion_refresh_target": "이 프로필에 호환되는 Companion App 알림 기기가 설정되어 있지 않습니다.",
          "multiple_companion_refresh_targets": "호환되는 Companion App 대상이 둘 이상 발견되었습니다. 알림 대상을 하나 선택하세요.",
          "stale_home_no_refresh_target": "재실 업데이트가 오래되었지만 RUBISE에 새 업데이트를 요청할 호환되는 Companion App 기기가 없습니다.",
          "location_refresh_pending": "위치 새로고침 요청이 이미 응답을 기다리고 있습니다.",
          "location_refresh_cooldown": "최근 위치 새로고침이 이미 요청되었습니다. RUBISE가 다시 요청하기 전에 대기 중입니다.",
          "location_refresh_no_timely_response": "Home Assistant가 새로고침 명령을 수락했지만, 제때 응답할 수 있는 시간 동안 추적기 업데이트가 관찰되지 않았습니다.",
          "location_refresh_command_received_no_tracker_yet": "휴대폰이 새로고침 명령을 받은 것으로 보이지만 Home Assistant가 아직 새 추적기 업데이트를 받지 못했습니다.",
          "location_refresh_phone_ack_no_tracker_update": "휴대폰이 새로고침 명령을 받은 것으로 보이지만, 늦은 응답 시간이 끝나기 전에 Home Assistant가 새 추적기 업데이트를 받지 못했습니다.",
          "location_refresh_no_phone_ack": "RUBISE는 휴대폰이 위치 새로고침 명령을 받았는지 확인할 수 없었고, 새 추적기 업데이트도 관찰되지 않았습니다.",
          "location_refresh_no_response": "늦은 응답 시간이 끝나기 전에 새 Home Assistant 위치 업데이트가 관찰되지 않았습니다.",
          "location_refresh_no_response_final": "늦은 응답 시간이 끝나기 전에 추적기 업데이트가 관찰되지 않았습니다.",
          "location_refresh_request_failed": "Home Assistant가 Companion 위치 새로고침 요청을 거부했습니다.",
          "tracker_updated_after_refresh": "새로고침 요청 후 Home Assistant가 이 추적기를 업데이트했습니다.",
          "tracker_updated_still_home": "새로고침 요청 후 추적기가 업데이트되었으며 여전히 집에 있습니다.",
          "tracker_updated_away": "새로고침 요청 후 추적기가 업데이트되었으며 외출 중입니다. 경비 설정에는 여전히 정상적인 재실에서 외출로의 상태 변경이 필요합니다.",
          "tracker_updated_unavailable": "새로고침 요청 후 추적기가 업데이트되었지만 알 수 없음 또는 사용 불가 상태입니다.",
          "home_update_not_stale": "선택한 재실 업데이트가 오래된 재실 확인을 요청할 만큼 오래되지 않았습니다.",
          "not_home": "선택한 휴대폰 또는 사람이 현재 집에 있지 않습니다.",
          "companion_location_refresh_unavailable": "Companion 위치 새로고침 어댑터를 사용할 수 없습니다.",
          "last_update_trigger_push_notification": "Companion App이 푸시 알림 위치 업데이트 트리거를 보고했습니다.",
          "last_update_trigger_observed": "새로고침 요청 후 Companion App의 마지막 업데이트 트리거 센서가 변경되었습니다.",
          "user_absent": "이 사람이 부재 중으로 표시된 동안 일시 중지됩니다. 부재가 끝나면 자동으로 재개됩니다."
        },
        "map": {
          "title": "집 구역 미리보기",
          "currentHomeZone": "현재 집 구역",
          "radius": "반경: {radius}m",
          "homeZoneNeedsAttention": "집 구역 확인이 필요합니다. Home Assistant에 유효한 집 위치와 반경이 설정될 때까지 RUBISE는 휴대폰 이탈 경비 설정을 안전하게 사용할 수 없습니다.",
          "liveLocationNote": "실시간 위치는 이 설정 미리보기에서만 표시되며 RUBISE에 저장되지 않습니다.",
          "coordinatesUnavailable": "좌표를 사용할 수 없습니다. 이 추적기는 현재 구역 상태만 제공합니다.",
          "coordinatesUnavailableShort": "지도 마커를 사용할 수 없습니다. 이 추적기는 구역 상태만 제공합니다.",
          "lastUpdated": "마지막 업데이트",
          "updatedSeconds": "{seconds}초 전 업데이트됨",
          "accuracy": "정확도 ±{meters}m",
          "diagnosticOnly": "지도는 진단용일 뿐이며 자동화에는 Home Assistant 엔티티 상태가 계속 기준이 됩니다.",
          "markerAvailable": "지도 미리보기 사용 가능",
          "noSelectedTrackers": "선택된 추적기가 아직 없습니다."
        },
        "test": {
          "safeReadiness": "안전한 준비 상태 테스트 실행",
          "simulateDeparture": "이탈 시뮬레이션",
          "noAlarmActionPerformed": "경보 동작은 수행되지 않았습니다.",
          "wouldRequest": "테스트에서 경비 설정을 요청함",
          "wouldNotRequest": "테스트에서 경비를 설정하지 않음",
          "simulationComplete": "시뮬레이션 완료",
          "simulationWouldArm": "RUBISE가 {action}을(를) 요청합니다"
        },
        "setup": {
          "title": "휴대폰 이탈 경비 설정 구성",
          "subtitle": "RUBISE는 Home Assistant의 집 구역과 재실 엔티티를 사용합니다. 외부 지도 제공자를 사용하지 않으며 자동으로 해제하지 않습니다.",
          "homeBoundary": "1. 집 경계",
          "homeBoundaryIntro": "RUBISE는 자체 지도 경계를 만들지 않습니다. Home Assistant 집 구역의 중심과 반경을 사용하며, 설정된 사람이나 휴대폰이 재실에서 외출로 바뀌는지 감시합니다.",
          "openZoneSettings": "Home Assistant 구역 설정 열기",
          "zoneSteps": {
            "openSettings": "Home Assistant 설정을 엽니다.",
            "openZones": "영역, 라벨 및 구역을 엽니다.",
            "selectHome": "집 구역을 선택합니다.",
            "adjust": "필요하면 지도 위치, GPS 좌표 또는 반경을 편집합니다.",
            "save": "저장한 다음 RUBISE로 돌아와 이 체크리스트를 새로고침합니다."
          },
          "phoneTracking": "2. 휴대폰 위치 추적 설정",
          "phoneTrackingIntro": "안정적인 이탈 감지를 위해 Home Assistant가 휴대폰에서 백그라운드 위치 업데이트를 받아야 합니다.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Home Assistant Companion App을 설치하고 로그인합니다.",
          "iphoneAlways": "iOS 설정에서 위치 접근을 항상으로 허용합니다.",
          "iphonePrecise": "정확한 위치를 켜 둡니다.",
          "androidTitle": "Android",
          "androidInstall": "Home Assistant Companion App을 설치하고 로그인합니다.",
          "androidAlways": "위치를 항상 허용하고 위치 서비스를 켜 둡니다.",
          "androidBackground": "Companion App에서 백그라운드 위치와 구역 기반 추적을 켭니다.",
          "confirmTracker": "휴대폰이 Home Assistant에 표시되는지 확인합니다.",
          "mapPrivacy": "이탈 경비 설정은 재실/외출 구역 상태를 사용할 수 있습니다. 정확한 좌표는 실시간 설정 지도 마커에만 필요합니다.",
          "personSetup": "3. Home Assistant Person 만들기 또는 확인",
          "personIntro": "한 가구 구성원에게 추적기가 둘 이상 있으면 Home Assistant Person을 권장합니다. 휴대폰 이탈 동작을 직접 사용하려면 특정 device_tracker를 선택할 수도 있습니다.",
          "openPeopleSettings": "Home Assistant 사람 설정 열기",
          "personCaution": "참고: Person에 Wi-Fi나 라우터 재실 같은 고정 추적기가 포함되어 있으면 Home Assistant가 휴대폰 GPS 추적기보다 오래 그 Person을 집에 있는 것으로 유지할 수 있습니다.",
          "createProfile": "4. RUBISE가 경비 설정을 요청할 시점 선택",
          "createProfileIntro": "가구의 생활 방식에 맞는 트리거 방식을 선택하세요.",
          "specificExample": "선택한 사람이 집을 떠나고 유예 시간이 끝나면 RUBISE가 외출 경비 설정을 요청합니다. 다른 가구 구성원은 경비 금지 조건으로 추가하지 않는 한 이를 막지 않습니다.",
          "anyExample": "집을 처음 떠나는 선택된 사람 또는 휴대폰이 프로필을 시작할 수 있습니다.",
          "everyoneExample": "RUBISE는 선택한 모두가 외출할 때까지 기다린 후 유예 시간을 시작합니다.",
          "anyWarning": "선택한 사람 중 누구든 다른 사람이 집에 있는 상태에서 경비를 설정할 수 있습니다. 주의해서 사용하세요.",
          "safetyBehavior": "5. 휴대폰이 떠난 후 일어나는 일",
          "lifecycle": "휴대폰이 집에 있음 -> 휴대폰이 Home Assistant 집 구역을 떠남 -> 유예 시간 시작 -> RUBISE가 안전 조건 점검 -> RUBISE가 일반 경비 설정을 한 번 요청.",
          "graceExplanation": "유예 시간: 경비 설정 전에 대기하므로, 구역 밖으로 잠깐 나갔다 오거나 곧바로 집에 돌아오면 경보가 경비 설정되지 않습니다. 선택 사항인 오래된 재실 확인은 호환되는 Companion App 휴대폰에 새 업데이트를 한 번 요청할 수 있지만, 실제 재실에서 외출로의 상태 변경만 경비 설정을 시작할 수 있습니다.",
          "alreadyArmedProtection": "이미 경비 중 보호: RUBISE는 경보가 해제 상태일 때만 자동 경비 설정을 요청합니다.",
          "manualDisarmProtection": "수동 해제 보호: 자동 이탈 경비 설정 후 수동으로 해제하면, 그 사람이 집에 돌아왔다가 다시 나갈 때까지 재시도하지 않습니다.",
          "safeTest": "6. 실제 경비 설정을 켜기 전에 테스트",
          "realWorldTest": "통제된 실제 환경 테스트",
          "realSteps": {
            "enableAfterSafe": "안전 테스트를 통과한 후에만 기능을 켜세요.",
            "shortGrace": "1분 같은 짧은 임시 유예 시간을 설정하세요.",
            "disarmed": "경보가 해제되어 있고 정상적으로 해제할 수 있는지 확인하세요.",
            "leave": "선택한 휴대폰을 가지고 집 구역을 벗어나세요.",
            "confirm": "유예 시간이 끝날 때까지 집 구역 밖에서 기다린 다음 RUBISE가 선택한 경비 모드를 요청하는지 확인하세요.",
            "disarm": "돌아오거나 승인된 수동 자격 증명으로 해제하세요.",
            "noSecondArm": "휴대폰이 계속 외출 중인 동안 두 번째 자동 경비 설정 요청이 발생하지 않는지 확인하세요."
          },
          "realCaution": "경보가 경비 설정되어 누군가 놀랄 수 있는 상황에서는 실제 이탈 테스트를 하지 마세요.",
          "troubleshooting": "7. 자주 발생하는 문제",
          "reliabilityRefresh": "선택 사항인 오래된 재실 확인은 호환되는 Companion App 휴대폰이 재실 상태에 멈춘 것처럼 보일 때 새 업데이트를 한 번 요청할 수 있습니다. 새로고침 응답만으로는 경보가 경비 설정되지 않습니다.",
          "androidPrecise": "정확한 위치를 켜 둡니다.",
          "androidSingleAccurate": "단일 정확 위치 센서를 켜고 너무 엄격한 정확도 요구 사항은 피합니다.",
          "androidNotifications": "무음 위치 새로고침 명령이 앱에 도달할 수 있도록 알림을 허용합니다.",
          "androidBattery": "Home Assistant 앱의 배터리 최적화를 끄거나 제한 없음으로 설정합니다.",
          "androidBackgroundData": "Home Assistant 앱의 백그라운드 모바일 데이터를 허용합니다.",
          "androidChecklist": "Android 체크리스트",
          "iosChecklist": "iPhone / iPad 체크리스트",
          "iosBackgroundRefresh": "가능한 경우 백그라운드 앱 새로고침을 켜 둡니다.",
          "iosNotifications": "Home Assistant 앱의 알림을 허용합니다.",
          "remoteAccess": "Wi-Fi에서 떨어진 상태에서도 Home Assistant 원격 접속이 작동하는지 확인합니다.",
          "remoteAccessWarning": "Wi-Fi에서는 업데이트가 되지만 Wi-Fi 밖에서는 되지 않으면 Companion App 외부 URL, Home Assistant Cloud 또는 원격 접속, 모바일 데이터 권한, TLS/SSL 연결을 확인하세요.",
          "refreshTroubleshooting": "새로고침이 작동하지 않을 수 있는 이유",
          "refreshTroubleshootingIntro": "RUBISE는 Companion App에 위치 업데이트를 요청하도록 할 수 있습니다. 휴대폰, 운영 체제, 네트워크, 앱 권한이 업데이트를 거부하거나 지연하거나 건너뛸 수 있습니다. RUBISE는 Home Assistant가 새 추적기 상태를 받은 후에만 동작합니다.",
          "refreshTarget": "새로고침 명령 대상",
          "refreshTargetUnavailable": "이 프로필에 대해 현재 확인된 호환되는 Companion App notify 대상이 없습니다.",
          "refreshWatchedEntities": "응답을 감시하는 추적기",
          "refreshWatchedUnavailable": "새로고침을 지원하는 추적기가 아직 확인되지 않았습니다.",
          "directServiceIntro": "Home Assistant Companion 자체가 응답하는지 확인하려면 Home Assistant 개발자 도구 -> 서비스에서 다음을 실행하세요:",
          "directServiceAfter": "실행한 후 기기 추적기가 업데이트되는지, Companion 마지막 업데이트 트리거가 푸시 알림으로 바뀌는지, 휴대폰이 Wi-Fi 밖에서 Home Assistant에 연결할 수 있는지 확인하세요.",
          "directServiceNeedsProfile": "프로필을 만들거나 선택하면 해당 모바일 대상에 대한 정확한 Home Assistant 서비스 호출이 생성됩니다."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "휴대폰이 집을 떠난 것으로 인식되지 않음",
            "body": "백그라운드 위치 권한, Companion App 위치 추적, Android 구역 기반 추적, iPhone의 항상 및 정확한 위치, 선택한 엔티티, 휴대폰이 외출 중일 때 Home Assistant가 업데이트를 받는지 확인하세요."
          },
          "markerMissing": {
            "title": "지도에 휴대폰 마커가 나타나지 않음",
            "body": "추적기가 정확한 좌표 없이 구역 이름만 보내고 있을 수 있습니다. 이탈 경비 설정은 재실/외출 상태를 계속 사용할 수 있습니다."
          },
          "personStaysHome": {
            "title": "휴대폰이 떠난 후에도 Person이 재실 상태로 유지됨",
            "body": "Person이 Wi-Fi, Bluetooth, 라우터 재실 같은 고정 추적기를 사용하고 있을 수 있습니다. 휴대폰 고유의 이탈 동작을 원하면 휴대폰 device_tracker를 직접 선택하세요."
          },
          "needsAttention": {
            "title": "프로필에 확인 필요로 표시됨",
            "body": "프로필 상태 상세 정보를 여세요. RUBISE가 엔티티 누락, 엔티티 사용 불가, 오래된 업데이트, 집 구역 누락, 잘못된 조건, 경보 상태 부적격 등 정확한 문제를 표시해야 합니다."
          },
          "didNotArm": {
            "title": "경비가 설정되지 않음",
            "body": "RUBISE 시작 이후 실제 재실에서 외출로의 전환이 있었는지, 유예 시간이 끝났는지, 경보가 해제 상태였는지, 경비 금지 조건이 일치하지 않았는지, 위치 데이터가 최신이었는지, 선택한 모드가 일반 경비 설정 점검을 통과했는지 확인하세요."
          }
        },
        "liveMap": {
          "action": "실시간 위치 테스트",
          "actionShort": "실시간 테스트",
          "openForProfile": "이 프로필의 실시간 위치 테스트 열기",
          "title": "실시간 집 구역 테스트",
          "description": "휴대폰 이탈 경비 설정에 사용되는 Home Assistant 집 구역과 실시간 기기 위치를 확인합니다.",
          "safetyNote": "실시간 진단 보기일 뿐입니다. 경보 상태를 변경하지 않으며 RUBISE는 위치 기록을 저장하지 않습니다.",
          "trackedOnly": "추적 중인 기기만",
          "allLocationDevices": "위치 기능이 있는 모든 HA 기기",
          "deviceScope": "위치 기기 범위",
          "homeZone": "집 구역",
          "devices": "기기 및 추적 상태",
          "available": "사용 가능",
          "unavailable": "사용할 수 없음",
          "needsAttention": "확인 필요",
          "radius": "반경",
          "sourceHomeAssistant": "소스: Home Assistant",
          "centerConfigured": "중심 설정됨",
          "coordinatesHidden": "좌표는 RUBISE 진단에서 숨겨집니다.",
          "homeZoneNeedsAttention": "Home Assistant가 사용할 수 있는 집 구역 위치와 반경을 제공하지 않았습니다.",
          "liveDiagnosticOnly": "실시간 진단 전용",
          "diagnosticOnly": "시각적 진단 전용입니다. 이탈 경비 설정에는 Home Assistant 엔티티 상태가 계속 기준이 됩니다.",
          "coordinatesAvailable": "좌표 사용 가능",
          "coordinatesUnavailable": "좌표 사용 불가",
          "mapPreviewLimited": "지도 미리보기 제한됨",
          "nativeRendererUnavailable": "기본 지도 렌더러를 사용할 수 없습니다",
          "fallbackDiagram": "집 구역 위치 다이어그램",
          "retryRenderer": "지도 렌더러 다시 시도",
          "copySafeDiagnostics": "안전한 진단 정보 복사",
          "copied": "복사됨",
          "refreshState": "실시간 상태 새로고침",
          "profileSelector": "테스트할 프로필",
          "allProfiles": "모든 프로필",
          "trackedByRubise": "RUBISE가 추적 중",
          "trackedByProfile": "{profile}이(가) 추적 중",
          "diagnosticsOnly": "진단 전용",
          "lastUpdated": "마지막 업데이트",
          "updatedSeconds": "{seconds}초 전 업데이트됨",
          "updatedMinutes": "{minutes}분 전 업데이트됨",
          "updatedHours": "{hours}시간 전 업데이트됨",
          "updatedDays": "{days}일 전 업데이트됨",
          "unknownAge": "마지막 업데이트 알 수 없음",
          "accuracy": "정확도 ±{meters}m",
          "notStored": "실시간 위치는 이 설정 미리보기에서만 표시되며 RUBISE에 저장되지 않습니다.",
          "noProfiles": "활성화된 휴대폰 이탈 프로필이 아직 없습니다.",
          "noEntities": "이 선택에서 볼 수 있는 위치 기능 엔티티가 없습니다.",
          "noMarkerExplanation": "이탈 경비 설정은 재실/외출 상태를 계속 사용할 수 있지만 실시간 마커는 표시할 수 없습니다.",
          "visualOnly": "진단 다이어그램",
          "insideVisual": "시각적으로 집 구역 안",
          "outsideVisual": "시각적으로 집 구역 밖",
          "mapUnavailable": "지도 미리보기를 사용할 수 없습니다. 휴대폰 이탈 경비 설정에는 영향이 없습니다.",
          "diagnosticListAvailable": "실시간 진단 목록은 계속 사용할 수 있으며 경보 동작은 수행되지 않습니다.",
          "readinessResult": "준비 상태 결과",
          "simulationResult": "이탈 시뮬레이션",
          "unnamedProfile": "이름 없는 프로필",
          "stale": "오래됨",
          "states": {
            "home": "재실",
            "not_home": "외출",
            "away": "외출",
            "unknown": "알 수 없음",
            "unavailable": "사용할 수 없음",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "과거 스냅샷",
          "historicalDiagnosticSnapshot": "과거 진단 스냅샷입니다. Home Assistant 실시간 상태가 계속 기준이 됩니다.",
          "takeoverPending": "다른 Home Assistant 사용자로의 재연결이 {{time}}에 이 기기에서 확인되었습니다. 권한은 이전되지 않았습니다. 계정을 검토하고, 변경이 예상된 것이 아니라면 이 등록을 해지하세요.",
          "orphanedTransport": "교체된 Home Assistant 모바일 앱 전송을 자동으로 삭제할 수 없었습니다. RUBISE 권한은 없으니, 유지 관리 중에 이전 Home Assistant 기기 항목을 제거하세요.",
          "denyRoleRequest": "역할 요청 거부",
          "roleRequestPending": "요청된 역할: {{role}}. 기기 설정에서 이 요청이 처리될 때까지 경보 제어가 일시 중지됩니다.",
          "denyRoleConfirm": "{{role}} 요청을 거부할까요? 현재 승인된 역할과 기기 등록은 유지됩니다."
        },
        "graceRadiusSummary": "+ 지도 여유 {distance} {unit}",
        "units": {
          "meters": "미터",
          "feet": "피트",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "자동 경비 설정",
          "quickArmPrompt": "빠른 경비 알림 보내기",
          "monitorOnly": "모니터링만",
          "help": "이탈 유예 시간이 끝나고 모든 안전 점검을 통과한 후 어떤 동작을 할지 선택하세요."
        },
        "noNotificationDestination": "아직 설정된 알림 기기가 없습니다.",
        "quickArm": {
          "title": "빠른 경비 알림",
          "description": "자동으로 경비를 설정하는 대신 떠나는 사람에게 알림 버튼을 보냅니다.",
          "requirePin": "PIN 필요",
          "noPin": "PIN 필요 없음",
          "noPinWarning": "PIN 없는 빠른 경비는 이 기기가 PIN 입력 없이 선택한 경비 모드를 요청할 수 있게 합니다. 신뢰할 수 있는 개인 기기에서만 사용하세요.",
          "noPinAck": "이 신뢰된 기기가 현재 이탈 건 동안 PIN 없이 이 경비 모드를 요청할 수 있음을 이해합니다."
        },
        "confirmation": {
          "title": "경비 설정 확인",
          "description": "이탈 경비 설정 요청이 성공하거나 차단된 후 결과를 받을 사람을 선택하세요.",
          "phoneArmingDevices": "휴대폰 경비 설정이 있는 모든 휴대폰",
          "initiatorOnly": "이탈 또는 시작한 기기만",
          "initiatorPlusSelected": "이탈 또는 시작한 기기와 선택한 수신자",
          "selectedRecipients": "선택한 수신자만",
          "allEnabledDevices": "활성화된 모든 알림 기기"
        },
        "blockedRoute": {
          "off": "끄기",
          "initiatorOnly": "이탈 또는 시작한 기기만",
          "fallback": "선택한 대체 수신자"
        },
        "notificationRouting": {
          "title": "알림 라우팅",
          "description": "이 프로필의 빠른 경비 프롬프트와 이탈 경비 설정 결과를 RUBISE가 어디로 보낼지 선택하세요.",
          "required": "이 프로필은 사용하려면 알림 대상이 필요합니다.",
          "help": "자동 경비 설정 및 빠른 경비 프로필은 항상 해당 이탈 기기 또는 선택한 경로로 알립니다. 모니터링 전용 프로필은 조용히 둘 수 있습니다.",
          "enabledDevices": "활성화된 기기"
        },
        "reliability": {
          "title": "위치 신뢰성",
          "description": "Home Assistant가 최근 업데이트를 받지 못해 재실 상태에 멈춘 것처럼 보이는 휴대폰을 위한 선택적 점검입니다. 이 점검만으로는 경비가 설정되지 않습니다.",
          "summary": "오래됨 점검 {minutes}분",
          "staleHomeVerification": "오래된 재실 업데이트 확인",
          "staleHomeHelp": "선택한 휴대폰이 여전히 재실 상태이지만 최근에 업데이트되지 않은 경우, RUBISE가 호환되는 Companion App 기기 하나에 새 위치 업데이트를 요청할 수 있습니다.",
          "maxHomeAgeMinutes": "재실 업데이트 최대 경과 시간(분)",
          "minRefreshIntervalMinutes": "최소 새로고침 간격(분)",
          "responseWindowSeconds": "응답 시간(초)",
          "lateWindowMinutes": "늦은 응답 시간(분)",
          "wifiHint": "Wi-Fi 연결 끊김을 새로고침 힌트로 사용",
          "wifiHintHelp": "선택적 힌트일 뿐입니다. Wi-Fi 상태 변경으로 새 휴대폰 업데이트를 요청할 수 있지만 이탈로 간주되지는 않습니다.",
          "wifiStatusEntity": "Wi-Fi 상태 엔티티",
          "wifiHintNotice": "Wi-Fi 연결 상태를 나타내는 이진 센서 또는 도우미를 사용하세요. 경비 설정 트리거로는 사용되지 않습니다.",
          "notifyOnStale": "재실 업데이트가 오래되면 알림",
          "notifyOnRefreshFailure": "새로고침 요청이 실패하면 알림",
          "notifyOnRecovery": "오래된 추적기가 복구되면 알림",
          "requestLocationUpdate": "휴대폰 위치 업데이트 요청",
          "testAction": "신뢰성 테스트",
          "testResult": "신뢰성 테스트",
          "refreshResult": "위치 새로고침 요청",
          "refreshRequested": "Companion 위치 업데이트가 요청되었습니다. 제때 추적기 업데이트를 최대 {seconds}초까지 기다리며, 늦은 응답도 이후에 계속 연관 지어 확인합니다.",
          "diagnosticOnly": "새로고침 결과는 진단용일 뿐입니다. 경비 설정에는 여전히 정상적인 재실에서 외출로의 상태 변경이 필요합니다.",
          "fullTestAction": "Companion 위치 새로고침 전체 테스트 실행",
          "fullTestRunning": "새로고침 전체 테스트를 실행 중입니다. 제때 추적기 응답을 최대 {seconds}초까지 기다릴 수 있습니다.",
          "target": "대상: {target}",
          "commandLabel": "명령: {command}",
          "stagePreflight": "사전 점검",
          "stageNotify": "Notify 서비스 호출",
          "stageReceipt": "Companion 수신 확인",
          "stageUpdateTrigger": "마지막 업데이트 트리거",
          "stageTracker": "추적기 업데이트",
          "stageResult": "결과",
          "stagePassed": "통과",
          "notifyAccepted": "Home Assistant가 {service}을(를) 통해 수락했습니다.",
          "receiptRequested": "수신 확인이 요청되었습니다. Companion 수신 이벤트가 이 명령과 일치했는지 알림 기록에 표시됩니다.",
          "receiptNotRequested": "이 대상에는 수신 확인이 요청되지 않았습니다.",
          "triggerEntitiesWatched": "감시 중인 마지막 업데이트 트리거 센서 후보 {count}개.",
          "triggerUnavailable": "이 프로필과 안전하게 연결된 Companion 마지막 업데이트 트리거 센서가 없습니다.",
          "trackerTimely": "{seconds}초 후 제때 응답 시간 안에 추적기가 업데이트되었습니다.",
          "trackerLate": "{seconds}초 후 추적기가 늦게 업데이트되었습니다.",
          "noTimelyResponse": "{seconds}초 안에 추적기 업데이트가 관찰되지 않았습니다. 늦은 응답은 계속 감시합니다.",
          "noResponse": "{minutes}분의 늦은 응답 시간이 끝나기 전에 추적기 업데이트가 관찰되지 않았습니다.",
          "waitingForTracker": "제때 추적기 업데이트를 최대 {seconds}초까지 기다리는 중입니다.",
          "watchedTrackers": "응답을 감시하는 추적기 엔티티: {entities}"
        },
        "history": {
          "title": "휴대폰 이탈 활동 기록",
          "description": "최근 휴대폰 이탈 경비 설정 판단, 추적기 업데이트, 새로고침 요청, 유예 시간, 경비 설정 결과입니다. 이 로그는 진단용일 뿐이며 경비 설정을 제어하지 않습니다.",
          "unavailable": "휴대폰 이탈 활동 기록을 일시적으로 사용할 수 없습니다.",
          "capacityWarning": "안전 상한에 도달하여 오래된 휴대폰 이탈 활동 기록이 정리되었습니다.",
          "retention": "보존 기간",
          "retentionHelp": "선택한 보존 기간이 지나면 기록이 자동으로 정리됩니다.",
          "days": "{count}일",
          "coordinatePolicy": "좌표 스냅샷",
          "coordinatePolicyHelp": "기본값은 없음입니다. 대략적 스냅샷과 정확한 스냅샷은 선택적인 문제 해결용 데이터이며 일괄 기록, 알림, 로그에는 표시되지 않습니다.",
          "detailedUpdates": "세부 추적기 업데이트 기록",
          "detailedUpdatesHelp": "켜면 요약 활동과 함께 의미 있는 추적기 업데이트 관찰도 보관합니다.",
          "coordinateScope": "좌표 수집 범위",
          "profileSection": "활동 기록",
          "profileSectionHelp": "이 프로필이 추가 추적기 업데이트를 기록할지, 전역 좌표 스냅샷 정책을 재정의할지 선택하세요.",
          "profileDetailedUpdates": "이 프로필의 세부 업데이트 기록",
          "profileDetailedUpdatesHelp": "모든 프로필에 세부 수집을 켜지 않고 하나의 휴대폰이나 사람을 진단할 때 사용하세요.",
          "profileCoordinatePolicy": "프로필 좌표 스냅샷 정책",
          "profileCoordinatePolicyHelp": "전역은 시스템 전체의 휴대폰 이탈 활동 기록 설정을 사용합니다.",
          "clearConfirm": "휴대폰 이탈 활동 기록을 지울까요? 경보 기록, 알림 기록, 프로필 설정은 영향을 받지 않습니다.",
          "retry": "다시 시도",
          "downloadSnapshot": "기록 스냅샷 다운로드",
          "downloadSnapshotFailed": "휴대폰 이탈 활동 기록 스냅샷을 다운로드할 수 없었습니다.",
          "downloadSnapshotPrivacy": "이 진단 스냅샷에는 안전한 일괄 기록 보기만 포함됩니다. 정확한 좌표, PIN, 태그, 자격 증명, 알림 토큰, 원시 추적기 페이로드는 포함되지 않습니다.",
          "clear": "활동 기록 지우기",
          "loadMore": "더 불러오기",
          "noRecords": "이 보기와 일치하는 휴대폰 이탈 활동 기록이 없습니다.",
          "unknownProfile": "알 수 없는 프로필",
          "noReason": "추가 사유가 기록되지 않았습니다.",
          "coordinatesStored": "좌표 스냅샷 저장됨",
          "coordinatesHidden": "좌표 스냅샷 없음",
          "coordinatesHiddenHelp": "이 기록에는 좌표가 사용 안 함으로 설정되었거나, Home Assistant에서 제공되지 않았거나, 정책에 의해 숨겨져 있습니다.",
          "coordinateSnapshotVisible": "좌표 스냅샷은 명시적으로 켰기 때문에 이 상세 보기에서만 표시됩니다.",
          "ranges": {
            "1": "최근 24시간",
            "7": "최근 7일",
            "30": "최근 30일",
            "90": "최근 90일"
          },
          "filters": {
            "timeRange": "기간",
            "profile": "프로필",
            "entity": "사람 또는 추적기",
            "category": "분류",
            "outcome": "결과",
            "detailLevel": "상세 수준",
            "coordinates": "좌표",
            "allProfiles": "모든 프로필",
            "allEntities": "모든 사람과 추적기",
            "allCategories": "모든 분류",
            "allOutcomes": "모든 결과",
            "allDetails": "요약 및 세부",
            "allCoordinates": "모든 좌표 상태",
            "withCoordinates": "좌표 스냅샷 있음",
            "withoutCoordinates": "좌표 스냅샷 없음",
            "clear": "필터 지우기"
          },
          "summary": {
            "total": "총 {count}건",
            "success": "성공 {count}건",
            "failure": "실패 {count}건",
            "blocked": "차단 {count}건",
            "cancelled": "취소 {count}건",
            "with_coordinates": "좌표 있음 {count}건"
          },
          "categories": {
            "tracker": "추적기",
            "refresh": "위치 새로고침",
            "episode": "이탈 건",
            "grace": "유예 시간",
            "arm": "경비 설정 요청",
            "quick_arm": "빠른 경비",
            "profile": "프로필",
            "system": "시스템"
          },
          "outcomes": {
            "success": "성공",
            "failure": "실패",
            "blocked": "차단됨",
            "skipped": "건너뜀",
            "cancelled": "취소됨",
            "info": "정보",
            "pending": "대기 중",
            "no_timely_response": "제때 응답 없음",
            "no_response": "응답 없음"
          },
          "detailLevels": {
            "summary": "요약",
            "detailed": "세부"
          },
          "coordinatePolicies": {
            "global": "전역 설정 사용",
            "none": "좌표 저장 안 함",
            "approximate": "대략적 스냅샷 저장",
            "exact": "정확한 스냅샷 저장"
          },
          "coordinateScopes": {
            "significant": "중요한 이벤트만",
            "detailed": "요약 및 세부 업데이트"
          },
          "events": {
            "tracker_state_changed": "추적기 상태 변경됨",
            "tracker_update_observed": "추적기 업데이트 관찰됨",
            "tracker_stale_detected": "추적기가 오래됨",
            "tracker_recovered": "추적기 복구됨",
            "wifi_hint_detected": "Wi-Fi 이탈 힌트 감지됨",
            "wifi_hint_ignored": "Wi-Fi 이탈 힌트 무시됨",
            "location_refresh_planned": "위치 새로고침 예정됨",
            "location_refresh_preflight_blocked": "위치 새로고침 사전 점검 차단됨",
            "location_refresh_requested": "위치 새로고침 요청됨",
            "location_refresh_accepted": "위치 새로고침 수락됨",
            "location_refresh_failed": "위치 새로고침 실패",
            "location_refresh_receipt_confirmed": "위치 새로고침 수신 확인됨",
            "location_refresh_command_accepted": "위치 새로고침 명령 수락됨",
            "location_refresh_command_failed": "위치 새로고침 명령 실패",
            "location_refresh_update_trigger_observed": "위치 업데이트 트리거 관찰됨",
            "location_refresh_tracker_response_timely": "제때 추적기 응답 관찰됨",
            "location_refresh_tracker_response_late": "늦은 추적기 응답 관찰됨",
            "location_refresh_no_timely_response": "제때 응답 없음",
            "location_refresh_command_received_no_tracker_yet": "명령 수신됨, 추적기 대기 중",
            "location_refresh_phone_ack_no_tracker_update": "휴대폰은 확인했지만 추적기가 업데이트되지 않음",
            "location_refresh_no_phone_ack": "휴대폰 확인 없음",
            "location_refresh_no_response_final": "늦은 응답 시간이 끝나기 전에 응답 없음",
            "location_refresh_paused_alarm_not_disarmed": "경보가 해제 상태가 아니어서 위치 새로고침이 일시 중지됨",
            "location_refresh_response_fresh": "새 위치 업데이트 관찰됨",
            "location_refresh_response_late": "늦은 위치 업데이트 관찰됨",
            "location_refresh_no_response": "위치 새로고침 응답 없음",
            "departure_episode_started": "이탈 건 시작됨",
            "departure_grace_started": "이탈 유예 시간 시작됨",
            "departure_grace_cancelled": "이탈 유예 시간 취소됨",
            "departure_grace_completed": "이탈 유예 시간 완료됨",
            "quick_arm_prompt_sent": "빠른 경비 프롬프트 전송됨",
            "quick_arm_action_used": "빠른 경비 동작 사용됨",
            "auto_arm_requested": "자동 경비 설정 요청됨",
            "arm_request_accepted": "경비 설정 요청 수락됨",
            "arm_request_blocked": "경비 설정 요청 차단됨",
            "arm_request_failed": "경비 설정 요청 실패",
            "arm_request_skipped_already_armed": "경보가 이미 경비 중이어서 경비 설정 요청 건너뜀",
            "profile_paused": "프로필 일시 중지됨",
            "profile_resumed": "프로필 재개됨",
            "profile_needs_attention": "프로필 확인 필요",
            "history_capacity_cleanup": "기록 용량 정리"
          },
          "detailTitle": "휴대폰 이탈 활동 상세 정보",
          "detail": {
            "event": "이벤트",
            "time": "시간",
            "outcome": "결과",
            "profile": "프로필",
            "entity": "사람 또는 추적기",
            "state": "상태 변경",
            "category": "분류",
            "detailLevel": "상세 수준",
            "reason": "사유",
            "coordinates": "좌표 스냅샷",
            "safeSummaryParams": "안전한 요약 데이터",
            "safeDiagnostics": "안전한 진단 정보",
            "privacyNote": "이 상세 보기는 PIN, 태그, 자격 증명, 알림 토큰, 원시 추적기 페이로드를 저장하지 않습니다. 좌표 스냅샷은 명시적으로 켠 경우에만 표시됩니다."
          },
          "disabledNotice": "휴대폰 이탈 활동 기록이 일시 중지되었습니다. 휴대폰 이탈 경비 설정은 정상적으로 작동하지만 새 진단 활동은 기록되지 않습니다.",
          "enabled": "휴대폰 이탈 활동 기록 남기기",
          "enabledHelp": "재실 변경, 새로고침 요청, 유예 시간, 이탈 경비 설정 결과에 대한 짧은 진단 기록을 유지합니다.",
          "longRetentionConfirm": "보존 기간이 길면 가구의 생활 패턴이 드러날 수 있고 저장 공간이 빠르게 늘어납니다. 이 보존 기간으로 계속할까요?",
          "exactCoordinatesConfirm": "정확한 위치 스냅샷은 가구의 이동 패턴을 드러낼 수 있으며 정리될 때까지 로컬에 저장됩니다. 정확한 좌표 저장을 켤까요?",
          "viewOnMap": "집 구역 테스트 지도에서 보기",
          "open": "활동 기록 열기",
          "modalTitle": "휴대폰 이탈 활동 기록",
          "modalDescription": "기본 페이지에 전체 로그를 불러오지 않고 최근 추적기 업데이트, 새로고침 요청, 유예 시간, 이탈 경비 설정 결과를 검토합니다.",
          "settings": "기록 설정",
          "advancedFilters": "필터",
          "calendarView": "달력 보기",
          "monthPrevious": "이전 달",
          "monthNext": "다음 달",
          "calendarUnavailable": "달력 보기를 일시적으로 사용할 수 없습니다.",
          "coordinateMarker": "위치 {count}개",
          "selectedDay": "선택한 날: {day}",
          "noActivityForDay": "이 날에는 기록된 휴대폰 이탈 활동이 없습니다.",
          "lastActivity": "마지막 활동",
          "noRecentActivity": "최근 활동 없음",
          "viewActivity": "활동 보기",
          "closeDetail": "상세 정보 닫기",
          "weekdays": {
            "sun": "일",
            "mon": "월",
            "tue": "화",
            "wed": "수",
            "thu": "목",
            "fri": "금",
            "sat": "토"
          }
        },
        "warning": {
          "title": "휴대폰 위치가 지연될 수 있습니다",
          "body": "휴대폰 이탈 경비 설정은 Home Assistant의 재실 업데이트에 의존합니다. 배터리, 모바일 데이터, 운영 체제 또는 Companion App 제한 때문에 휴대폰이 백그라운드 GPS 업데이트를 지연시킬 수 있습니다. 이 기능에 의존하기 전에 본인 휴대폰으로 테스트하세요.",
          "learnMore": "설정 및 테스트 가이드 열기",
          "dismissForever": "다시 표시하지 않기",
          "dismissConfirmBody": "이 휴대폰 이탈 경비 설정 신뢰성 경고를 숨길까요? 시스템 > UI 설정에서 다시 표시할 수 있습니다."
        },
        "departureSystem": {
          "peerRefresh": "누군가 집을 나서면 다른 휴대폰에 최신 위치를 요청",
          "peerRefreshHelp": "경비 설정은 유예 시간이 지난 후 최대 60초 동안 응답을 기다립니다. 위치 업데이트가 꺼진 휴대폰에는 요청하지 않습니다.",
          "state": {
            "home": "재실",
            "away": "외출",
            "unknown": "알 수 없음",
            "absent": "부재 중"
          },
          "unknownPhone": "휴대폰",
          "wifiModes": {
            "wifi_only": "Wi-Fi만",
            "wifi_or_location": "Wi-Fi 또는 위치",
            "wifi_and_location": "Wi-Fi와 위치(가장 안전)"
          },
          "householdTitle": "가구 점검",
          "reportingZones": "구역 업데이트만",
          "createdOn": "{name}에서 생성됨",
          "reportingOff": "위치 업데이트 꺼짐",
          "exempt": "가구 점검 무시",
          "extraPeople": "다음 사람도 포함:",
          "reportingInterval": "{minutes}분마다 업데이트",
          "homeNetworks": "집 Wi-Fi 네트워크 {count}개",
          "departureGrace": "이탈 범위: {meters}m",
          "wifiArming": "집 Wi-Fi 경비 설정",
          "exemptLabel": "다른 사람이 집에 있어도 경비 설정",
          "wifiGrace": "집 Wi-Fi를 벗어난 시간(분)",
          "unknownAsHome": "위치를 알 수 없는 구성원을 집에 있는 것으로 계산",
          "wifiOnlyAckRequired": "저장하기 전에 Wi-Fi만 사용 경고를 확인하세요.",
          "exemptAckRequired": "저장하기 전에 가구 점검 경고를 확인하세요.",
          "wifiOnlyAck": "Wi-Fi만으로 경비를 설정하는 위험을 이해합니다",
          "exemptAck": "이 규칙이 집 안에 사람이 있는 상태에서도 경보를 경비 설정할 수 있음을 이해합니다",
          "unknownAsHomeWarning": "켜면 꺼져 있거나 오프라인인 휴대폰이 모든 이탈 규칙을 차단합니다.",
          "exemptHelp": "이 규칙에서는 가구 점검을 건너뜁니다. 재택 또는 야간 모드에서만 사용하세요.",
          "householdOffWarning": "가구 점검이 꺼져 있습니다. 다른 사람이 아직 집에 있어도 각 규칙이 독립적으로 경비를 설정합니다.",
          "wifiArmingHelp": "{name}이(가) 집 Wi-Fi를 떠나면 알려 줍니다. 모든 가구 점검은 RUBISE가 계속 판단하고 적용합니다.",
          "wifiOnlyWarning": "Wi-Fi는 라우터 재시작이나 약한 신호 등 여러 이유로 끊길 수 있습니다. Wi-Fi만 사용하면 유예 시간이 유일한 보호 장치입니다.",
          "householdHelp": "RUBISE가 추적하는 다른 사람이 집에 있는 동안에는 이탈 규칙이 경비를 설정하지 않습니다. 규칙이 감시하는 모든 사람과 여기에서 선택한 사람이 포함됩니다."
        },
        "pausedAbsent": "일시 중지됨: 부재 중"
      },
      "operationalStates": {
        "active": "준비됨",
        "suspended": "일시 중단됨",
        "needs_attention": "확인 필요",
        "invalid": "잘못됨"
      },
      "issues": {
        "invalid_name": "이름이 올바르지 않습니다",
        "invalid_alarm_action": "경보 동작이 올바르지 않습니다",
        "days_required": "요일을 하나 이상 선택하세요",
        "action_target_removed": "동작 대상이 제거되었습니다",
        "invalid_time": "예약된 시간이 올바르지 않습니다",
        "approval_schedule_changed": "스케줄 변경으로 승인이 취소되었습니다",
        "recipe_changed_while_suspended": "일시 중단된 동안 레시피가 변경되었습니다",
        "approval_required": "관리자 승인이 필요합니다",
        "approval_revoked": "관리자 승인이 취소되었습니다",
        "action_target_purged": "동작 대상이 영구 삭제되었습니다",
        "invalid_timezone": "시간대가 올바른 IANA 시간대가 아닙니다",
        "scheduled_disarm_not_allowed": "예약된 해제가 명시적으로 허용되지 않았습니다",
        "legacy_pin_migration_review_required": "저장된 레거시 PIN 권한을 제거한 후 검토가 필요합니다",
        "action_required": "동작을 하나 이상 추가하세요",
        "invalid_start_time": "시작 시간이 올바르지 않습니다",
        "action_target_disabled": "동작 대상이 비활성화되어 있습니다",
        "invalid_mode_filter": "경보 모드 제한이 올바르지 않습니다",
        "id_required": "레시피 식별자가 없습니다",
        "invalid_trigger_state": "지원되지 않는 발령 상태입니다",
        "invalid_action": "동작 정의가 올바르지 않습니다",
        "trigger_states_required": "경보 상태 또는 센서 알림 규칙을 하나 이상 선택하세요",
        "invalid_json_payload": "동작 데이터가 올바른 JSON이 아닙니다",
        "json_payload_must_be_object": "동작 데이터는 JSON 객체여야 합니다",
        "invalid_event_action": "사용자 지정 이벤트 동작이 올바르지 않습니다",
        "invalid_service_action": "Home Assistant 서비스 동작이 올바르지 않습니다",
        "too_many_actions": "레시피에 동작이 너무 많습니다",
        "action_payload_too_large": "동작 데이터가 크기 제한을 초과합니다",
        "no_end_action": "종료 시간에는 명시적인 종료 동작이 필요합니다",
        "missing_event_type": "사용자 지정 이벤트 이름이 없거나 올바르지 않습니다",
        "manual_action_acknowledgement_required": "호환성 동작에는 관리자 확인이 필요합니다",
        "invalid_days": "잘못된 요일",
        "invalid_delay_seconds": "잘못된 지연",
        "invalid_cooldown_seconds": "잘못된 쿨다운",
        "invalid_date_range": "잘못된 날짜 범위",
        "invalid_time_window": "잘못된 시간대",
        "invalid_random_offset": "잘못된 무작위 오프셋",
        "invalid_recurrence": "잘못된 반복 설정",
        "nobody_home_requires_arm": "집에 아무도 없음 확인은 경비 설정에만 사용합니다",
        "invalid_sensor_alert_rule_ids": "연결된 센서 알림 규칙이 올바르지 않습니다",
        "too_many_sensor_alert_rules": "센서 알림 규칙은 최대 16개까지 연결할 수 있습니다"
      },
      "confirmDelete": "{{name}}을(를) 삭제할까요? 런타임 상태도 함께 제거됩니다.",
      "testUnnamedRecipe": "이 레시피",
      "testLiveConfirm": "{{name}}의 실시간 테스트이며 실제 동작 {{count}}개를 실행합니다. 연결된 장비가 작동하거나 경보 상태가 바뀔 수 있습니다. 계속할까요?",
      "time": {
        "automaticTimezone": "Home Assistant 시간({{timezone}})을 자동으로 사용합니다. 시간대와 12/24시간 표시 변경은 이 스케줄을 편집하지 않아도 적용됩니다."
      },
      "dateRange": {
        "from": "시작",
        "to": "종료",
        "label": "날짜 제한",
        "badge": "{{start}} – {{end}}",
        "help": "이 날짜 사이에만 실행한 후 자동으로 꺼집니다."
      },
      "results": {
        "skipped_by_user": "건너뜀",
        "cooldown_active": "쿨다운",
        "household_home": "누군가 집에 있었음",
        "householdHomeNamed": "{{name}}이(가) 집에 있었음",
        "outside_schedule": "요일 또는 시간 범위 밖",
        "mode_filter_inactive": "경보 모드가 일치하지 않았음",
        "missed_while_offline": "Home Assistant가 오프라인인 동안 놓침",
        "household_unavailable": "가구 재실 정보를 사용할 수 없었음",
        "state_changed_during_delay": "지연 중 경보 상태가 변경되었음",
        "household_unknown": "가구 구성원의 위치를 알 수 없었음",
        "action_target_not_registered": "기기가 기기 → 경보 동작에 추가되어 있지 않음",
        "action_target_unavailable": "기기를 사용할 수 없음",
        "action_capability_changed": "기기가 더 이상 이 동작을 지원하지 않음",
        "action_confirmation_required": "레시피에서 동작을 확인해야 함",
        "action_target_excluded": "기기가 경보 동작에서 제거되었음",
        "action_validation_failed": "동작 설정이 기기에 맞지 않음",
        "incomplete_action": "동작이 완전하지 않음",
        "service_call_timeout": "Home Assistant가 제때 동작을 확인하지 않았음"
      },
      "repeat": {
        "once": "한 번",
        "date": "날짜",
        "label": "반복",
        "weekly": "매주",
        "onceOn": "{{date}}에 한 번",
        "dateRequired": "실행할 날짜를 선택하세요.",
        "onceHelp": "이 날짜에 한 번 실행한 후 자동으로 꺼집니다. 이후 다시 켤 수 있습니다."
      },
      "runOnce": {
        "rearm": "다시 켜기",
        "badge": "한 번 실행",
        "label": "한 번 실행 후 끄기",
        "help": "다음 실행에 성공하면 자동으로 꺼집니다. 다시 사용하려면 다시 켜세요."
      },
      "skip": {
        "undo": "건너뛰기 취소",
        "skipNext": "다음 실행 건너뛰기",
        "skipping": "{{date}} 건너뜀"
      },
      "nobodyHome": {
        "badge": "집에 아무도 없음",
        "label": "집에 아무도 없을 때만",
        "help": "휴대폰 이탈의 가구를 사용하며, 없으면 모든 Home Assistant 사용자를 사용합니다. 집에 누군가 있거나 재실 여부를 확인할 수 없으면 경비를 설정하지 않습니다."
      },
      "randomOffset": {
        "badge": "무작위 ±{{minutes}}분",
        "label": "무작위 오프셋 (분)",
        "help": "집이 자동화된 것처럼 보이지 않도록 매일 다르게, 각 시작과 종료를 이 분 수만큼까지 이동합니다. 0이면 끕니다."
      },
      "reactionLimits": {
        "title": "반응 시점",
        "delay": "지연 (초)",
        "delayBadge": "{{seconds}}초 후",
        "cooldown": "쿨다운 (분)",
        "mode": "다음 모드로 경비 설정된 경우에만",
        "cooldownBadge": "쿨다운 {{minutes}}분",
        "window": "이 시간 사이에만",
        "windowHelp": "범위는 자정을 넘길 수 있습니다.",
        "modeHelp": "경보가 경비 설정된 모드를 확인합니다.",
        "delayHelp": "지연을 설정하면 지연이 끝날 때 경보가 같은 상태인 경우에만 동작이 실행됩니다.",
        "sensorAlertNote": "센서 알림의 경우 모드는 경보의 현재 모드이며, 해제된 경우에만은 경보가 해제된 동안 일치합니다. 지연 후 반응이 계속 켜져 있고 규칙에 연결되어 있으면 동작이 실행됩니다."
      },
      "errors": {
        "invalid_recurrence": "올바른 반복 설정을 선택하세요.",
        "no_next_run": "건너뛸 예정된 실행이 없습니다.",
        "date_range_in_past": "해당 날짜 범위는 이미 끝났습니다.",
        "invalid_delay_seconds": "지연은 0에서 3600초 사이여야 합니다.",
        "invalid_time_window": "시작 시간과 종료 시간을 서로 다르게 선택하세요.",
        "once_date_in_past": "해당 날짜와 시간은 이미 지났습니다.",
        "invalid_cooldown_seconds": "쿨다운은 0에서 1440분 사이여야 합니다.",
        "invalid_random_offset": "무작위 오프셋은 0에서 60분 사이여야 합니다.",
        "invalid_date_range": "종료일과 같거나 이전인 시작일을 선택하세요.",
        "scheduler_unavailable": "스케줄러가 아직 실행 중이 아닙니다. 잠시 후 다시 시도하세요.",
        "nobody_home_requires_arm": "「집에 아무도 없을 때만」은 경비 설정에만 사용합니다.",
        "smart_arm_rule_revision_conflict": "이 규칙이 다른 곳(예: RUBISE 앱)에서 변경되었습니다. 다시 로드한 후 다시 시도하세요.",
        "tag_is_personal": "다른 사람의 개인 태그이므로 동작을 실행할 수 없습니다.",
        "tag_already_used": "이 목록의 다른 태그가 이미 사용하고 있습니다.",
        "tag_not_in_home_assistant": "Home Assistant에 이 태그가 더 이상 없습니다.",
        "alarm_step_not_allowed": "알람이 할 일은 동작이 아니라 알람 항목에서 선택하세요."
      },
      "tags": {
        "help": "휴대전화나 알람 패널로 태그를 스캔해 사용하세요. 태그로는 누가 스캔했는지 증명할 수 없으므로, 경비 해제는 경비 해제 버튼과 똑같이 확인합니다.",
        "empty": "아직 태그가 없습니다. 현관문, 침대 옆 탁자 또는 차고용으로 추가해 보세요.",
        "add": "새 태그",
        "neverUsed": "사용한 적 없음",
        "lastUsed": "마지막 사용: {{details}}",
        "alarmNone": "그대로 두기",
        "alarmSwitch": "꺼져 있으면 경비 설정, 켜져 있으면 경비 해제",
        "alarmMode": "이 모드로 경비 설정",
        "actionsAfterAlarm": "알람이 요청을 수락한 후 실행되는 선택적 동작입니다.",
        "homeAssistant": "Home Assistant 자동화도 시작",
        "homeAssistantHelp": "자동화에 쓸 수 있도록 Home Assistant에 이 이름의 태그가 추가됩니다.",
        "who": "사용할 수 있는 사람",
        "onPanel": "알람 패널에서",
        "ask": "누구인지 묻기",
        "anyone": "누구나",
        "onPanelHelp": "경비 설정과 경비 해제에는 항상 PIN이나 개인 태그가 필요합니다.",
        "anyoneWarning": "패널 앞에 있는 사람은 누구나 이 동작을 실행할 수 있으며, 그중 하나는 무언가를 열거나 스크립트를 실행합니다.",
        "people": "이 사람들만",
        "devices": "이 기기에서만",
        "noneIsAll": "모두 허용하려면 아무것도 선택하지 마세요.",
        "when": "작동하는 시간",
        "onlyBetween": "이 시간대에만",
        "ends": "특정 날짜 이후 중지",
        "lastDay": "마지막 날",
        "pause": "스캔 간격(초)",
        "link": "태그",
        "linkRubise": "RUBISE 스티커 또는 라벨",
        "linkScanned": "이미 가지고 있던 스티커 또는 코드",
        "linkHomeAssistant": "Home Assistant 태그 “{{name}}”",
        "replace": "잃어버린 태그 교체",
        "replaceBody": "저장하면 이전 스티커나 라벨은 작동하지 않습니다. 그다음 새로 쓰거나 인쇄하세요.",
        "label": "스티커 및 라벨",
        "nothing": "동작을 추가하거나 알람이 할 일을 선택하세요.",
        "start": {
          "title": "바로 시작하기",
          "good_night": "잘 자요",
          "leaving": "외출",
          "home": "집에 왔어요",
          "lights": "조명",
          "garage": "차고"
        },
        "nextScan": "다음 스캔 때",
        "nextScanHelp": "여기에 동작을 추가하면 태그가 번갈아 작동합니다. 한 번 스캔하면 위의 동작을, 다음 스캔 때는 이 동작을 실행합니다.",
        "whenDisarming": "경비 해제할 때",
        "whenDisarmingHelp": "비워 두면 경비 설정할 때와 같은 동작을 실행합니다.",
        "notify": "사용되면 관리자에게 알리기",
        "notifyHelp": "태그 이름, 사용한 사람, 장소가 담긴 알림을 휴대전화로 받습니다.",
        "readers": "다음 리더기에서도 사용",
        "readersHelp": "태그가 경비를 설정 또는 해제하거나, 무언가를 열거나, 누구인지 묻는 경우 그 사람이 바로 이어서 같은 리더기에 자신의 태그나 손가락을 스캔합니다.",
        "labelHelp": "이 코드를 인쇄해 사용할 곳에 붙이세요. NFC 스티커에 쓰려면 앱의 도구 > 태그에서 태그를 여세요.",
        "personalNote": "누구인지 확인하는 태그는 자격 증명 관리에 있습니다.",
        "openCredentialManager": "자격 증명 관리 열기"
      }
    },
    "system": {
      "statistics": "통계",
      "sensors": "센서",
      "zones": "구역",
      "alertRules": "알림 규칙",
      "users": "사용자",
      "uiSettings": "UI 설정",
      "panelLanguage": "패널 언어",
      "panelLanguageHelp": "RUBISE Home Alarm 및 경보 기록 패널에 적용됩니다. 알림 기기는 각자의 언어를 유지합니다.",
      "ui": {
        "clockFormat": {
          "label": "시계 형식",
          "description": "RUBISE Home Alarm 패널에 시간이 표시되는 방식을 제어합니다. 스케줄 실행에는 계속 Home Assistant 현지 시간이 사용됩니다.",
          "options": {
            "auto": "자동",
            "24h": "24시간",
            "12h": "12시간"
          }
        }
      },
      "historyAppearance": {
        "title": "경보 기록 모양",
        "description": "기본 경보 기록 패널에서 사용할 색상 테마를 선택하세요. 밝은 모드와 어두운 모드는 경보 기록 안에서 계속 동적으로 전환됩니다.",
        "theme": {
          "label": "경보 기록 테마",
          "description": "기본 경보 기록 패널의 색상과 시각 효과만 제어합니다.",
          "options": {
            "blue": "파랑 / 기본",
            "noir": "느와르",
            "red": "빨강",
            "gold": "금색",
            "green": "초록",
            "pink": "분홍",
            "barebones": "최소 모드"
          },
          "optionDescriptions": {
            "blue": "파랑/남색 어두운 팔레트와 청록 밝은 팔레트를 갖춘 기본 RUBISE 파란색 테마입니다.",
            "noir": "최소한의 색조를 가진 검정 및 회색조 팔레트입니다.",
            "red": "와인 레드 어두운 팔레트와 주홍색 밝은 팔레트입니다.",
            "gold": "꿀빛 금색 어두운 팔레트와 황금빛 노란색 밝은 팔레트입니다.",
            "green": "에메랄드 숲 어두운 팔레트와 라임 그린 밝은 팔레트입니다.",
            "pink": "라즈베리 분홍 어두운 팔레트와 딸기 분홍 밝은 팔레트입니다.",
            "barebones": "전체 밝은/어두운 팔레트를 갖추고 그림자, 광채, 흐림, 그라데이션, 애니메이션을 줄인 빠른 모드로, 느린 브라우저나 벽걸이 패널에 적합합니다."
          }
        },
        "themeUiElements": {
          "label": "테마 이벤트 색상",
          "description": "이벤트 분류 컨트롤이 익숙한 색상을 유지할지, 선택한 기록 테마와 맞출지 선택하세요.",
          "options": {
            "semantic": "이벤트 색상 유지",
            "themed": "선택한 테마에 맞추기"
          },
          "optionDescriptions": {
            "semantic": "경보 발령, 발령된 센서, 센서 이벤트, 경비/해제 컨트롤은 익숙한 분류 색상을 유지합니다.",
            "themed": "이벤트 컨트롤이 선택한 테마에 맞춰져 더 통일감 있는 모습이 됩니다."
          }
        },
        "note": "경보 기록 패널만 변경됩니다. 기본 설정 패널이나 Home Assistant 테마는 변경되지 않습니다."
      },
      "hideDisabledArmModes": "사용 안 함 경비 모드 숨기기",
      "hideDisabledArmModesHelp": "개요 패널에는 사용 중인 모드만 표시",
      "sidebarPanels": "사이드바 패널",
      "configurationPanel": "RUBISE Home Alarm 설정 패널",
      "configurationPanelHelp": "설정 > 기기 및 서비스 > RUBISE Home Alarm > 구성에서 전환",
      "alarmHistoryPanel": "경보 기록 패널",
      "reloadIntegrationHelp": "변경 사항을 적용하려면 통합을 다시 로드하세요",
      "reloadIntegration": "통합 다시 로드",
      "reloadPanelVisibility": "패널 표시 변경 사항 적용(페이지 새로고침)",
      "integratedRfBridge": "통합 RF Bridge",
      "integratedRfBridgeEnabled": "통합 RF Bridge 사용",
      "integratedRfBridgeEnabledHelp": "내부 페어링, 수집, RF 레지스트리 런타임을 켭니다.",
      "consumeExternalRfBridgeEvents": "외부 RF 이벤트 수신 종료됨",
      "consumeExternalRfBridgeEventsHelp": "RUBISE는 더 이상 외부에서 발생시킨 rf_bridge_* 이벤트를 소비하지 않습니다.",
      "emitCompatRfBridgeEvents": "외부 호환성 이벤트 내보내기",
      "emitCompatRfBridgeEventsHelp": "검증된 통합 RF 활동을 자동화 및 다른 통합을 위해 문서화된 rf_bridge_* 이벤트로 게시합니다.",
      "createRfBinarySensors": "RF 이진 센서 엔티티 만들기",
      "createRfBinarySensorsHelp": "통합 RF 센서를 Home Assistant binary_sensor 엔티티로 노출합니다.",
      "pairingWindowSeconds": "페어링 시간(초)",
      "pairingWindowSecondsHelp": "유예 시간 전에 학습 시간이 열려 있는 기간입니다.",
      "pairingSafetyEnabled": "페어링 안전 시간 사용",
      "pairingSafetyEnabledHelp": "기본 페어링 시간이 끝난 후 짧은 지연 버스트 유예를 허용합니다.",
      "pairingSafetySeconds": "페어링 안전 시간(초)",
      "pairingSafetySecondsHelp": "기본 학습 시간 이후 지연 버스트 유예 기간의 길이입니다.",
      "maxStoredBursts": "최대 저장 버스트 수",
      "maxStoredBurstsHelp": "진단 및 가져오기 컨텍스트에 사용하는 보존 버스트 버퍼의 상한입니다.",
      "integratedRuntime": "통합 런타임",
      "standaloneCompatRuntime": "종료된 외부 수신 런타임",
      "pairedRfSensors": "페어링된 RF 센서",
      "storedBursts": "저장된 버스트",
      "externalPlatforms": {
        "title": "외부 플랫폼",
        "alarmEntity": "경보 엔티티",
        "pinPolicy": "외부 플랫폼 PIN 정책",
        "pinPolicyHelp": "HomeKit, Google Home 및 기타 외부 플랫폼에서 Home Assistant alarm_control_panel 서비스 호출이 동작하는 방식을 제어합니다.",
        "codeRequiredForArming": "경비 설정에 코드 필요",
        "enabledModes": "사용 중인 모드",
        "configureInHomeAssistant": "HomeKit과 Google Home은 여기가 아니라 Home Assistant에서 구성하세요.",
        "noPinWarning": "외부 플랫폼에서 PIN 없이 해제가 허용되어 있습니다. Home Assistant 인스턴스, 음성 비서, 네트워크를 완전히 신뢰하는 경우에만 사용하세요.",
        "policies": {
          "armWithoutPin": "PIN 없이 경비 설정, PIN으로 해제",
          "alwaysRequirePin": "항상 PIN 필요",
          "noPinRequired": "PIN 없이 경비 설정 및 해제 허용"
        }
      },
      "systemInfo": "시스템 정보",
      "haVersion": "Home Assistant 버전",
      "alarmState": "경보 상태",
      "integration": "통합",
      "alwaysOn": "켜짐",
      "officialLanguages": "공식 언어",
      "funStyles": "재미 스타일",
      "selectedLanguage": "선택한 언어: {{language}}",
      "description": "설명: {{description}}",
      "panelTabs": {
        "title": "패널 탭",
        "description": "상단 탐색에 표시할 설정 탭을 선택하세요. 탭을 숨겨도 해당 기능이 비활성화되거나 설정이 삭제되지는 않습니다.",
        "alwaysVisible": "항상 표시",
        "showAll": "모두 표시",
        "hideIntegrationManagers": "통합 관리자 숨기기",
        "errorCannotHideAll": "설정 가능한 탭이 하나 이상 표시되어야 합니다.",
        "errorInvalidTabs": "하나 이상의 탭 ID가 올바르지 않습니다."
      },
      "smartCardSetup": {
        "title": "스마트 RUBISE Home Alarm 카드",
        "description": "Home Assistant 대시보드에 최신 RUBISE 경보 카드를 설정합니다. 기본 Home Assistant 경보 엔티티는 백그라운드에서 계속 작동합니다.",
        "profile": {
          "expert": {
            "title": "전문가",
            "description": "카드만 등록합니다. 대시보드를 직접 편집하는 것을 선호한다면 가장 좋습니다.",
            "action": "전문가 설정 적용"
          },
          "recommended": {
            "title": "권장",
            "description": "개요에 RUBISE 카드를 추가하고 지원되는 경우 기본 Home Assistant 경보 카드를 숨깁니다.",
            "action": "권장 설정 적용"
          },
          "compatibility": {
            "title": "호환성",
            "description": "RUBISE 카드를 추가하되 기본 Home Assistant 경보 카드도 계속 표시합니다.",
            "action": "호환성 설정 적용"
          }
        },
        "resource": {
          "title": "카드 리소스",
          "register": "스마트 카드 리소스 등록",
          "installed": "설치됨",
          "missing": "없음",
          "needsReload": "다시 로드 필요",
          "manualRequired": "수동 설정 필요",
          "unknown": "알 수 없음"
        },
        "dashboard": {
          "title": "대시보드 카드",
          "add": "개요에 RUBISE 스마트 카드 추가",
          "remove": "RUBISE가 만든 카드 제거",
          "added": "추가됨",
          "notAdded": "추가되지 않음",
          "alreadyExists": "이미 있음",
          "manualRequired": "수동 설정 필요",
          "target": "대상 대시보드",
          "unknown": "알 수 없음"
        },
        "defaultCard": {
          "title": "기본 Home Assistant 경보 카드",
          "hide": "기본 Home Assistant 경보 카드 숨기기",
          "show": "기본 Home Assistant 경보 카드 표시",
          "visible": "표시됨",
          "hidden": "숨김",
          "notSupported": "지원되지 않음",
          "manualRequired": "수동 설정 필요",
          "unknown": "알 수 없음",
          "description": "경보 엔티티, 자동화, 서비스, 기록은 계속 작동하지만 지원되는 자동 개요 대시보드에서는 기본 카드를 숨깁니다."
        },
        "actions": {
          "check": "설정 확인",
          "copyYaml": "수동 카드 YAML 복사",
          "copyResource": "리소스 URL 복사",
          "copied": "복사됨",
          "openHelp": "설정 도움말 열기"
        },
        "manual": {
          "title": "수동 설정",
          "description": "Home Assistant가 대시보드를 안전하게 자동 업데이트할 수 없는 경우 이 정보를 사용하세요."
        },
        "result": {
          "applied": "스마트 카드 설정이 적용되었습니다.",
          "expertApplied": "전문가 스마트 카드 설정이 적용되었습니다.",
          "recommendedApplied": "권장 스마트 카드 설정이 적용되었습니다.",
          "compatibilityApplied": "호환성 스마트 카드 설정이 적용되었습니다.",
          "resourceRegistered": "스마트 카드 리소스가 등록되었습니다.",
          "cardAdded": "RUBISE 카드가 개요에 추가되었습니다.",
          "cardRemoved": "RUBISE가 만든 카드가 제거되었습니다.",
          "defaultHidden": "기본 Home Assistant 경보 카드가 숨겨졌습니다.",
          "defaultShown": "기본 Home Assistant 경보 카드가 표시됩니다.",
          "noDuplicate": "이 대시보드에는 이미 RUBISE Home Alarm 카드가 있습니다.",
          "notManaged": "이 카드는 RUBISE가 만든 것이 아니므로 자동으로 제거되지 않습니다.",
          "manualFallback": "자동 설정이 불가능했습니다. 카드를 수동으로 추가할 수는 있습니다.",
          "notSafe": "이 대시보드를 안전하게 변경할 수 없어 자동 변경을 수행하지 않았습니다.",
          "reloadRequired": "등록됨",
          "copied": "복사됨",
          "copyFailed": "복사하지 못했습니다.",
          "statusFailed": "설정 상태를 확인할 수 없었습니다.",
          "actionFailed": "스마트 카드 설정 동작에 실패했습니다.",
          "ok": "완료.",
          "registered": "스마트 카드 리소스가 등록되었습니다.",
          "updated": "스마트 카드 리소스가 업데이트되었습니다.",
          "removed": "RUBISE가 만든 카드가 제거되었습니다.",
          "hidden": "기본 Home Assistant 경보 카드가 숨겨졌습니다.",
          "visible": "기본 Home Assistant 경보 카드가 표시됩니다.",
          "notFound": "RUBISE가 만든 카드를 찾을 수 없습니다.",
          "addFailed": "RUBISE 카드를 자동으로 추가할 수 없었습니다.",
          "manualRequired": "수동 설정이 필요합니다.",
          "targetViewMissing": "대상 대시보드 보기를 찾을 수 없습니다.",
          "entityNotFound": "엔티티 레지스트리에서 경보 엔티티를 찾을 수 없습니다.",
          "notManagedOrEdited": "RUBISE가 만든 카드가 편집되었거나 확인할 수 없어 자동으로 제거하지 않았습니다.",
          "defaultNotHiddenCardMissing": "먼저 RUBISE 카드를 확인할 수 없어 기본 카드를 숨기지 않았습니다.",
          "invalidProfile": "알 수 없는 스마트 카드 설정 프로필입니다."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "경보 카드",
          "description": "전용 경보 카드 탭에서 RUBISE 경보 카드와 대시보드 설정을 사용자 지정하세요.",
          "open": "경보 카드 열기"
        }
      },
      "guidedSetup": {
        "title": "안내 설정",
        "heading": "안내 경보 설정 실행",
        "description": "사용자, 구역, 센서, 경비 모드, 알림, 동작 대상, 기록, 스마트 경보 카드 등 핵심 경보 설정 체크리스트를 언제든지 검토합니다.",
        "run": "안내 설정 실행",
        "lastCompleted": "마지막 완료: {{time}}",
        "never": "없음"
      },
      "warnings": {
        "title": "경고",
        "phoneDepartureReliability": "휴대폰 이탈 경비 설정 신뢰성 경고",
        "phoneDepartureReliabilityHelp": "휴대폰 이탈 경비 설정 페이지에서 닫은 노란색 설정 경고를 다시 표시합니다.",
        "showPhoneDepartureReliabilityAgain": "경고 다시 표시"
      },
      "storageHealth": {
        "status": "상태",
        "needsAttention": "확인 필요",
        "valid": "정상",
        "schema": "스키마",
        "issues": "문제",
        "validate": "지금 검증",
        "notCommitted": "확정되지 않음",
        "title": "저장소 상태",
        "classification": "분류",
        "lastMigration": "마지막 레거시 브리지",
        "committed": "확정 및 검증됨",
        "openRecovery": "백업 및 복구 열기",
        "downloadDiagnostics": "안전한 진단 정보 다운로드",
        "loadFailed": "저장소 상태를 일시적으로 사용할 수 없습니다.",
        "description": "RUBISE 실시간 저장소의 읽기 전용 검증입니다. 검증은 데이터를 다시 쓰거나 초기화하거나 마이그레이션하지 않습니다.",
        "recommended": "권장",
        "categories": {
          "access": "저장소 접근",
          "integrity": "저장소 무결성",
          "general": "저장소 검증",
          "schema": "스키마 또는 마이그레이션",
          "orphaned": "고아 또는 레거시 데이터"
        },
        "unknownIssue": "RUBISE가 검토가 필요한 저장소 상태를 발견했습니다.",
        "guidance": {
          "access": "Home Assistant 저장소 권한과 디스크 여유 공간을 확인한 후 다시 검증하세요.",
          "orphaned": "폐기하기 전에 항목을 검토하세요. 이름만 보고 실시간 저장소를 제거하지 마세요.",
          "schema": "저장소를 변경하거나 폐기하기 전에 백업을 만들고 마이그레이션 진단을 검토하세요.",
          "integrity": "안전한 진단 정보를 다운로드하고, 검증이 계속 실패하면 정상으로 확인된 백업을 복원하세요.",
          "general": "저장소를 변경하기 전에 안전한 진단 정보를 다운로드하고 검증 세부 정보를 검토하세요."
        },
        "retained": "보존됨",
        "notPresent": "없음",
        "layout": "저장소 구성",
        "migrationRecovery": "마이그레이션 전 복구",
        "removeMigrationRecovery": "마이그레이션 복구 제거",
        "removeRecoveryFailed": "마이그레이션 복구 사본을 제거할 수 없었습니다.",
        "removeRecoveryPrompt": "보존된 마이그레이션 전 복구 사본을 영구 제거하려면 REMOVE MIGRATION RECOVERY를 입력하세요.",
        "recoverAlarmState": "경보 상태 복구",
        "recoverAlarmStateHelp": "경보가 경비 설정 전환 중입니다. 타이머를 재개하거나 만료된 전환을 완료하며, 기한 전에는 절대 경비를 설정하지 않습니다.",
        "transitionRecoveryFailed": "경보 상태를 복구할 수 없었습니다."
      },
      "navigation": {
        "interface": "인터페이스",
        "label": "시스템 섹션",
        "activitySaving": "활동 및 저장",
        "securityRecovery": "보안 및 복구",
        "systemDiagnostics": "시스템 및 진단"
      },
      "help": {
        "title": "시스템 설정 가이드",
        "description": "인터페이스 제어는 표시 방식만 변경합니다. 저장 및 플랫폼 제어는 백그라운드 동작에 영향을 줍니다. 보안 및 복구에는 보호된 관리, 백업, 저장소 검증, 감사 기록이 있습니다. 진단에는 설정 및 런타임 정보가 있습니다. RF Bridge 설정은 이제 RF Bridge 탭에 있습니다."
      },
      "subtitle": "인터페이스 환경설정, 활동 및 저장, 보안 및 복구, 진단 도구를 정리합니다.",
      "sync": {
        "status": "상태",
        "copyDiagnostics": "안전한 진단 정보 복사",
        "copied": "복사됨",
        "online": "온라인",
        "offline": "오프라인",
        "states": {
          "offline": "오프라인",
          "synchronized": "동기화됨",
          "reconciling": "동기화 중",
          "conflict": "검토 필요",
          "stale": "리비전 확인 필요",
          "error": "동기화 오류"
        },
        "connection": "연결",
        "notAvailable": "사용할 수 없음",
        "reconcileNow": "지금 동기화",
        "keepLocal": "로컬 편집 유지",
        "lastChecked": "마지막 리비전 확인",
        "lastReconciled": "마지막 조정",
        "title": "패널 동기화",
        "revision": "설정 리비전",
        "conflictTitle": "외부 변경이 감지됨",
        "discardLocal": "로컬 편집을 버리고 동기화",
        "copyFailed": "동기화 진단 정보를 복사할 수 없었습니다.",
        "conflictDescription": "이 패널에 저장되지 않은 편집 내용이 있습니다. 로컬 편집 유지는 더 새로운 서버 설정 위에 이를 다시 적용하고, 버리기는 이를 제거합니다.",
        "description": "패널을 다시 불러오거나 로컬 편집을 버리지 않고 설정과 실시간 경보 상태를 최신으로 유지합니다."
      },
      "appAccess": {
        "label": "RUBISE 앱에서의 접근",
        "help": "활성 개인 휴대폰의 RUBISE 관리자 프로필만 설정과 경보 기록을 열 수 있습니다.",
        "allowUsers": "사용자 프로필이 설정을 열 수 있도록 허용",
        "usersHelp": "관리자는 두 패널을 모두 열 수 있습니다. 활성 개인 휴대폰의 사용자는 설정을 열 수 있습니다. 게스트는 접근할 수 없습니다.",
        "configLockRecommendation": "전체 설정 접근 권한을 부여합니다. 변경을 보호하려면 설정 잠금을 권장합니다. 게스트는 접근할 수 없습니다.",
        "allowUsersHistory": "사용자 프로필이 경보 기록을 열 수 있도록 허용",
        "historyUsersHelp": "경보 기록이 켜져 있어야 합니다. 설정 접근과는 별개입니다. 게스트는 접근할 수 없습니다.",
        "options": {
          "all": "바로 접근",
          "elevation": "확인 필요",
          "disabled": "허용 안 됨"
        },
        "optionDescriptions": {
          "all": "허용된 프로필은 바로 열 수 있습니다.",
          "elevation": "휴대폰 잠금 해제 또는 관리자 PIN으로 확인합니다.",
          "disabled": "허용 안 됨"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "복원 전",
          "manual": "수동 스냅샷",
          "recovery": "복구 스냅샷",
          "pre_import": "가져오기 전",
          "scheduled": "예약된 스냅샷"
        }
      },
      "pushServices": {
        "title": "푸시 서비스",
        "description": "RUBISE가 Home Assistant에 연결되어 있지 않을 때 클라우드 알림이 휴대폰에 도달하는 방식입니다. 각 휴대폰은 설정 > 고급 > 전달 준비 상태 > 푸시 서비스에서 선택합니다. 어떤 서비스를 거치든 알림은 종단 간 암호화됩니다.",
        "saved": "저장되었습니다. 이제 휴대폰에서 이 집의 Firebase 프로젝트를 선택할 수 있습니다.",
        "removed": "제거되었습니다. 이를 사용하던 휴대폰은 다른 서비스를 선택할 때까지 로컬 전용으로 전환됩니다.",
        "updated": "업데이트되었습니다.",
        "service": {
          "rubiseCloud": "RUBISE 클라우드",
          "homeFirebase": "이 집의 Firebase 프로젝트",
          "unifiedpush": "UnifiedPush",
          "localOnly": "로컬 전용"
        },
        "homeFirebase": {
          "title": "이 집의 Firebase 프로젝트",
          "description": "Home Assistant가 RUBISE 게이트웨이를 거치지 않고 사용자의 Firebase 프로젝트로 직접 알림을 보냅니다. 전달은 여전히 Google이 맡습니다.",
          "project": "프로젝트",
          "sender": "보내는 주체",
          "remove": "제거",
          "keyWarning": "서비스 계정 키는 사용자의 프로젝트 명의로 알림을 보낼 수 있습니다. Home Assistant가 이를 비공개로 보관하며 다시 표시하거나 백업에 포함하지 않습니다.",
          "keyFile": "서비스 계정 키(JSON)",
          "clientFile": "google-services.json",
          "save": "이 프로젝트 사용"
        },
        "unifiedpush": {
          "title": "UnifiedPush 허용",
          "description": "휴대폰이 ntfy 같은 UnifiedPush 배포자를 사용할 수 있어 Google 서비스를 거치지 않고 알림이 전달됩니다. 주소는 https를 사용해야 합니다."
        },
        "phones": {
          "title": "휴대폰",
          "unavailable": "이 집에서 사용할 수 없음"
        },
        "errors": {
          "projectMismatch": "두 파일이 서로 다른 Firebase 프로젝트에 속합니다.",
          "keyInvalid": "Firebase 서비스 계정 키 파일이 아닙니다.",
          "clientInvalid": "이 google-services.json에는 eu.rubise.homealarm용 Android 앱이 없습니다.",
          "keyRefused": "Google에서 이 키를 거부했습니다. 키가 아직 활성 상태이고 Firebase Cloud Messaging으로 보낼 수 있는지 확인하세요.",
          "googleUnreachable": "Google에서 이 키를 확인할 수 없어 아무것도 변경되지 않았습니다. Home Assistant의 인터넷 연결을 확인하고 다시 시도하세요.",
          "failed": "푸시 서비스를 변경할 수 없었습니다. 다시 시도하세요.",
          "filesRequired": "두 파일을 모두 선택하세요.",
          "fileTooLarge": "이 파일은 64KB를 넘지 않습니다.",
          "notJson": "파일 중 하나가 올바른 JSON이 아닙니다."
        }
      },
      "safetyDisclaimer": "안전 안내",
      "disclaimerAccepted": "{{date}}에 수락됨(버전 {{version}})",
      "disclaimerNotAccepted": "아직 수락되지 않음 — 설정 › 복구에서 확인하세요"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "통합 RF 센서, 페어링, 진단",
      "disabledNotice": "통합 RF Bridge가 사용 안 함 상태입니다. 여기서 레지스트리 데이터와 진단은 계속 검토할 수 있지만, RF Bridge 설정에서 사용 설정하기 전에는 페어링과 실시간 수집 동작이 차단됩니다.",
      "refreshed": "RF Bridge 데이터를 새로고침했습니다.",
      "views": {
        "overview": "개요",
        "pairing": "페어링",
        "sensors": "센서",
        "importExport": "가져오기 / 내보내기",
        "diagnostics": "진단",
        "help": "도움말",
        "settings": "설정"
      },
      "navSections": "RF Bridge 섹션",
      "startPairing": "페어링 시작",
      "refreshSensors": "센서 새로고침",
      "exportSensors": "센서 내보내기",
      "downloadDiagnostics": "진단 다운로드",
      "openLiveView": "실시간 보기 열기",
      "notices": {
        "liveOpened": "실시간 센서 활동을 열었습니다.",
        "liveEnabled": "실시간 센서 활동을 켰습니다.",
        "livePaused": "실시간 센서 활동을 일시 중지했습니다.",
        "liveClosed": "실시간 센서 활동을 닫았습니다.",
        "liveRefreshed": "실시간 센서 활동을 새로고침했습니다.",
        "pairingStarted": "페어링 시간이 시작되었습니다{{suffix}}.",
        "manualCreated": "수동 센서가 {{sensorId}}(으)로 만들어졌습니다.",
        "metadataUpdated": "센서 메타데이터가 업데이트되었습니다.",
        "resetDone": "{{name}}이(가) {{mode}} 모드로 초기화되었습니다.",
        "codesUpdated": "코드가 업데이트되었습니다.",
        "codesUpdatedResetRecommended": "코드가 업데이트되었습니다. 서명이 크게 바뀐 경우 학습 초기화를 권장합니다.",
        "importFileLoaded": "가져오기 파일 {{name}}을(를) 불러왔습니다. 적용하기 전에 검증하세요.",
        "invalidJson": "선택한 파일이 올바른 JSON이 아닙니다.",
        "chooseImportFile": "먼저 가져오기 파일을 선택하세요.",
        "importPreviewUpdated": "가져오기 미리보기가 업데이트되었습니다.",
        "importComplete": "가져오기 완료. 추가: {{added}}, 교체: {{replaced}}, 건너뜀: {{skipped}}.",
        "noExistingSignatureMatch": "일치하는 기존 서명 없음",
        "exactSignatureMatch": "정확히 같은 서명이 이미 있습니다{{suffix}}",
        "overlappingSignatureMatch": "겹치는 서명이 있습니다{{suffix}}",
        "onSensor": " ({{name}})",
        "anomalyUpdated": "이상 항목이 업데이트되었습니다.",
        "anomaliesDismissed": "이상 항목이 닫혔습니다.",
        "guidedPairingSaved": "안내 페어링으로 {{sensorId}}을(를) 저장했습니다."
      },
      "confirm": {
        "deletedNotice": "{{name}}을(를) RF Bridge에서 제거했습니다. 나중에 복원할 수 있습니다.",
        "resetLearningTitle": "학습 초기화",
        "resetLearningAndOverrideTitle": "학습 초기화 및 재정의 해제",
        "resetLearningMessage": "소유권과 사용자 유형은 유지하지만 학습된 런타임 상태를 지웁니다.",
        "resetLearningAndOverrideMessage": "소유권은 유지하지만 학습된 런타임 상태와 사용자 유형 재정의를 지웁니다.",
        "deleteSensorTitle": "센서 삭제",
        "deleteSensorMessage": "{{name}}을(를) 삭제할까요? 페어링된 센서와 학습된 모델이 제거됩니다.",
        "editCodesTitle": "페어링된 코드 편집",
        "editCodesMessage": "페어링된 코드를 변경하면 인식이 깨지고 학습된 동작이 무효화될 수 있으며 학습 초기화가 필요할 수 있습니다.",
        "editCodesAcknowledge": "인식이 깨질 수 있음을 이해합니다",
        "fullReplaceTitle": "전체 교체 가져오기",
        "fullReplaceMessage": "현재 센서 세트를 가져온 센서로 교체합니다.",
        "replaceAll": "모두 교체",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "현재 센서: {{count}}개",
        "incomingSensors": "들어오는 센서: {{count}}개",
        "replaceConflictsTitle": "충돌하는 센서 교체",
        "replaceConflictsMessage": "가져오기와 서명이 겹치는 기존 센서를 덮어쓸 수 있습니다.",
        "applyImport": "가져오기 적용",
        "sensorId": "센서 ID: {{id}}",
        "type": "유형: {{type}}",
        "signature": "서명: {{signature}}",
        "currentSignature": "현재 서명: {{signature}}",
        "typeToContinue": "계속하려면 {{value}}을(를) 입력하세요",
        "lifecycleDone": "RF 센서 수명 주기 동작이 완료되었습니다: {{action}}.",
        "lifecycleForget": "억제 삭제",
        "lifecycleIrreversibleMessage": "이 동작은 이전 RF 설정을 자동으로 복원할 수 없습니다.",
        "lifecyclePreviewFailed": "RF Bridge 수명 주기 미리보기에 실패했습니다",
        "lifecyclePurge": "설정 영구 삭제",
        "lifecycleRestore": "비활성 상태로 복원",
        "lifecycleRestoreMessage": "파생된 RUBISE 레코드는 발령 권한 없이 다시 만들어집니다.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "시스템 요약",
        "systemSummaryDescription": "현재 RF Bridge 인벤토리와 인식 범위입니다.",
        "pairedSensors": "페어링된 센서",
        "manualOverrides": "수동 재정의",
        "sensorsWithWarnings": "경고가 있는 센서",
        "pairingStatus": "페어링 상태",
        "pairingStatusDescription": "현재 페어링 상태와 가장 최근 결과입니다.",
        "pairingIdle": "페어링 대기 중",
        "recentActivitySnapshot": "최근 활동 스냅샷",
        "recentActivityDescription": "가장 최근 새로고침에서 가장 최근에 감지된 센서입니다.",
        "noRecentActivity": "최근 활동 스냅샷 없음",
        "liveViewHint": "센서 > 실시간 보기에서 센서 활동을 실시간으로 확인하세요.",
        "sensorHealth": "센서 상태 / 경고",
        "sensorHealthDescription": "검토가 필요한 경고 그룹과 센서를 엽니다.",
        "diagnosticsHint": "고급 이상 항목 및 학습 세부 정보는 진단에서 확인할 수 있습니다.",
        "quickActions": {
          "title": "빠른 작업",
          "description": "자주 사용하는 RF Bridge 유지 관리 작업입니다.",
          "pair": {
            "title": "센서 페어링",
            "description": "페어링 시간을 열고 새 RF 센서를 학습합니다."
          },
          "sensors": {
            "title": "센서 검토",
            "description": "페어링된 RF 센서를 검색, 점검, 관리합니다."
          },
          "importExport": {
            "title": "백업 또는 복원",
            "description": "페어링된 RF 센서를 내보내거나 가져오기 파일을 검증합니다."
          },
          "diagnostics": {
            "title": "진단",
            "description": "경고를 검토하고 RF Bridge 진단을 다운로드합니다."
          }
        },
        "quickActionsDescription": "자주 사용하는 RF Bridge 유지 관리 작업입니다.",
        "remaining": "{{seconds}}초 남음",
        "status": {
          "title": "RF Bridge 상태",
          "description": "현재 RF Bridge 인벤토리와 인식 범위입니다."
        },
        "runtime": "런타임",
        "recentActivityCount": "최근 활동",
        "warnings": {
          "title": "경고"
        },
        "recentActivity": {
          "title": "최근 활동 스냅샷",
          "description": "가장 최근 새로고침에서 가장 최근에 감지된 센서입니다.",
          "emptyTitle": "최근 활동 스냅샷 없음",
          "emptyDescription": "센서 > 실시간 보기에서 센서 활동을 실시간으로 확인하세요."
        },
        "noWarnings": "RF Bridge 센서 경고가 없습니다.",
        "warningGroups": {
          "mappingPending": "열림/닫힘을 아직 모름",
          "modeBlocked": "모드로 차단됨",
          "suppressed": "억제됨",
          "needsReview": "검토 필요",
          "noTriggerAnchor": "발령 기준점 없음",
          "anomaly": "이상 항목",
          "override": "재정의",
          "sliceEmpty": "슬라이스 비어 있음",
          "codeEvidence": "코드 증거"
        }
      },
      "live": {
        "title": "실시간 센서 활동",
        "description": "이 서랍이 열려 있는 동안의 실시간 센서 감지입니다.",
        "emptyTitle": "아직 실시간 센서 활동이 없습니다",
        "emptyDescription": "이 서랍이 열려 있는 동안 센서를 작동시키면 여기에 활동이 표시됩니다."
      },
      "importExport": {
        "exportTitle": "내보내기",
        "exportDescription": "현재 페어링된 센서 또는 진단 스냅샷을 다운로드합니다.",
        "exportSensors": "센서 내보내기",
        "downloadDiagnostics": "진단 다운로드",
        "importTitle": "가져오기",
        "importDescription": "센서 JSON 파일을 선택하고 적용하기 전에 검증하세요.",
        "chooseJson": "센서 JSON 선택",
        "validateImport": "가져오기 검증",
        "previewTitle": "미리보기 / 적용",
        "previewDescription": "들어오는 변경 사항을 검토하고 적용 방법을 선택하세요.",
        "safe": "안전",
        "duplicates": "중복",
        "conflicts": "충돌",
        "addSafe": "안전 추가",
        "replaceConflicts": "충돌 교체",
        "fullReplace": "전체 교체",
        "fullReplaceWarning": "전체 교체는 기존 센서를 제거하고 교체합니다.",
        "applyImport": "가져오기 적용",
        "noPreviewTitle": "아직 가져오기 미리보기가 없습니다",
        "noPreviewDescription": "파일을 선택하고 검증하면 변경 사항을 미리 볼 수 있습니다.",
        "table": {
          "nameId": "이름 / ID",
          "type": "유형",
          "action": "동작",
          "reason": "사유"
        },
        "backup": {
          "title": "백업",
          "description": "페어링된 RF 센서를 내보내거나 진단 스냅샷을 다운로드합니다."
        },
        "restore": {
          "title": "복원",
          "description": "센서 JSON 파일을 선택하고 변경 사항을 적용하기 전에 검증하세요."
        },
        "noPreview": "아직 가져오기 미리보기가 없습니다."
      },
      "diagnostics": {
        "emptyTitle": "불러온 진단 정보가 없습니다",
        "emptyDescription": "최신 진단 스냅샷을 불러오려면 새로고침 또는 다운로드를 사용하세요.",
        "snapshotSummary": "스냅샷 요약",
        "snapshotDescription": "Home Assistant 환경과 RF Bridge 스냅샷 합계입니다.",
        "generated": "생성됨",
        "haVersion": "HA 버전",
        "python": "Python",
        "timeZone": "시간대",
        "totalSensors": "전체 센서",
        "uniqueCodes": "고유 RF 코드",
        "dominantCodes": {
          "title": "주요 RF 코드"
        },
        "sensorSummary": "센서 진단 요약",
        "sensorSummaryDescription": "현재 경고 그룹이 있는 페어링된 센서입니다.",
        "anomalies": "이상 항목",
        "codeEvidence": "코드 증거",
        "sliceEmpty": "슬라이스 비어 있음",
        "downloadTitle": "다운로드 / 원시 진단",
        "downloadDescription": "스냅샷을 다운로드하거나 원시 진단 페이로드를 확인합니다.",
        "downloadJson": "진단 JSON 다운로드",
        "rawJson": "원시 진단 JSON",
        "snapshot": {
          "title": "스냅샷 요약"
        },
        "warnings": {
          "title": "센서 경고"
        },
        "dominantCodesDescription": "현재 진단 스냅샷에서 가장 자주 관찰된 RF 코드입니다.",
        "noDominantCodes": "이 스냅샷에는 주요 RF 코드가 없습니다.",
        "showingTopCodes": "상위 RF 코드를 표시합니다.",
        "anomalyReview": {
          "title": "이상 항목 검토",
          "description": "페어링된 센서와 관련 있어 보이지만 신뢰할 수 있는 발령 코드가 아닌 RF 코드를 검토합니다.",
          "empty": "해결되지 않은 RF 이상 항목이 없습니다.",
          "unresolved": "미해결",
          "associated": "연결됨",
          "dismissed": "닫음",
          "doesNotTrigger": "경보를 발령하지 않음",
          "associateNonTriggering": "발령하지 않는 코드로 연결",
          "dismiss": "닫기",
          "restore": "복원",
          "unassociate": "연결 해제",
          "markAsBattery": "배터리로 표시",
          "markAsTamper": "변조로 표시",
          "autoEvidenceNote": "자동 증거는 가능한 동반 또는 상태 코드만 표시합니다. 변조 또는 상태 종류는 수동으로 또는 명시적인 기기 증거로 확인해야 합니다. RF Bridge는 배터리 부족을 감지할 수 없습니다.",
          "seenInLastActivations": "최근 승인된 활성화 {{total}}건 중 {{count}}건에서 감지됨"
        }
      },
      "detail": {
        "selectTitle": "센서 선택",
        "selectDescription": "목록에서 센서를 선택하면 여기에서 확인할 수 있습니다.",
        "summary": "요약",
        "summaryDescription": "센서 식별 정보와 재정의 메타데이터를 관리합니다.",
        "name": "이름",
        "nameHelp": "패널에 표시되는 이름",
        "userTypeOverride": "사용자 유형 재정의",
        "userTypeOverrideHelp": "선택적인 수동 재정의입니다. 추론된 동작을 유지하려면 설정하지 마세요.",
        "useInferredType": "추론된 유형 사용",
        "sensorId": "센서 ID",
        "effectiveType": "유효 유형",
        "userType": "사용자 유형",
        "inherited": "상속됨",
        "inferredType": "추론된 유형",
        "managedZone": "관리되는 구역",
        "managedOrigin": "관리되는 출처",
        "confidence": "신뢰도",
        "created": "생성됨",
        "saveChanges": "변경 사항 저장",
        "resetChanges": "변경 사항 초기화",
        "alarmRouting": "경보 라우팅",
        "alarmRoutingDescription": "이 센서가 현재 경보 파이프라인에서 평가되는 방식입니다.",
        "alarmState": "경보 상태",
        "currentArmMode": "현재 경비 모드",
        "triggerPathNow": "현재 발령 경로",
        "blockReason": "차단 사유",
        "noTriggerContext": "활성 발령 컨텍스트 없음",
        "blocked": "차단됨",
        "notBlocked": "차단되지 않음",
        "recognition": "인식",
        "recognitionDescription": "현재 발령 권한과 인식 상태입니다.",
        "recognitionMode": "인식 모드",
        "triggerGate": "발령 게이트",
        "totalAttempts": "전체 시도",
        "recognizedBursts": "인식된 버스트",
        "suppressionRatio": "억제 비율",
        "lastSuppressedReason": "마지막 억제 사유",
        "triggerCapableCodes": "발령 가능 코드",
        "triggerCapableHelp": "이 센서를 발령할 수 있는 코드",
        "associatedOnlyCodes": "연결 전용 코드",
        "associatedOnlyHelp": "초기 발령 기준점이 아닌 소유 코드",
        "stateLearning": "상태 학습",
        "stateLearningDescription": "문 상태 버킷, 의미, 전환 증거입니다.",
        "stateKind": "상태 종류",
        "learningStatus": "학습 상태",
        "semanticMapping": "의미 매핑",
        "mappingReady": "매핑 준비됨",
        "mappingSource": "매핑 출처",
        "transitions": "전환",
        "longIdleResolutions": "장시간 유휴 해결",
        "bucketA": "신호 A",
        "bucketAHelp": "현재 상태 버킷 A",
        "bucketB": "신호 B",
        "bucketBHelp": "현재 상태 버킷 B",
        "seedBucketA": "시드 버킷 A",
        "seedBucketAHelp": "초기 A쪽 페어링 시드",
        "seedBucketB": "시드 버킷 B",
        "seedBucketBHelp": "초기 B쪽 페어링 시드",
        "noStateTitle": "영속 상태 모델 없음",
        "noStateDescription": "이 센서는 현재 영속 상태 모델을 제공하지 않습니다.",
        "diagnosticsSummary": "진단 요약",
        "diagnosticsSummaryDescription": "더 깊은 런타임 신호의 간단한 요약입니다. 전체 내역은 진단에서 확인할 수 있습니다.",
        "anomaliesDetected": "감지된 이상 항목",
        "recognitionSuppressions": "인식 억제",
        "sliceEmptyCount": "슬라이스 비어 있음 횟수",
        "advancedDiagnostics": "고급 진단",
        "availableInDiagnostics": "진단에서 확인 가능",
        "viewDiagnostics": "진단 보기",
        "codes": "코드",
        "codesDescription": "읽기 전용 소유권 및 발령 코드 그룹입니다.",
        "primarySignatureCodes": "주요 / 서명 코드",
        "primarySignatureHelp": "주요 소유권 기준점",
        "baseline": "기준선",
        "baselineHelp": "소유한 기준선 코드",
        "triggerCapable": "발령 가능",
        "triggerCapableInitialHelp": "초기 발령 기준점",
        "secondaryAssociated": "보조 / 연결됨",
        "secondaryAssociatedHelp": "소유한 비발령 코드",
        "editPairedCodes": "페어링된 코드 편집",
        "actionsDescription": "안전한, 민감한, 위험한 유지 관리 작업입니다.",
        "safe": "안전",
        "sensitive": "민감",
        "dangerous": "위험",
        "saveNameType": "이름/유형 저장",
        "resetLearning": "학습 초기화",
        "resetLearningAndOverride": "학습 초기화 및 재정의 해제",
        "deleteSensor": "센서 삭제",
        "openClosedOverride": "열림 / 닫힘 재정의",
        "needsBothSides": "먼저 문의 A면과 B면이 모두 필요합니다",
        "mappingConfidence": "신뢰도 {{confidence}} - {{reason}}",
        "unmapped": "매핑 안 됨",
        "swap": "교체",
        "automatic": "자동",
        "lastSeen": "마지막 감지",
        "primaryCodes": "주요 코드",
        "secondaryCodes": "보조 코드",
        "acceptedValues": "허용되는 값"
      },
      "codeList": {
        "none": "없음",
        "codes": "코드",
        "copied": "{{title}} 복사됨"
      },
      "signature": {
        "title": "페어링된 코드 편집",
        "warning": "서명을 변경하면 인식이 깨지고 학습된 동작이 무효화될 수 있으며, 이후 학습 초기화가 필요할 수 있습니다.",
        "currentSignature": "현재 서명",
        "currentBaseline": "현재 기준선",
        "currentTriggerCodes": "현재 발령 가능 코드",
        "proposedSignature": "제안된 서명",
        "added": "추가됨",
        "removed": "제거됨",
        "validation": "검증",
        "valid": "서명이 올바른 것으로 보입니다",
        "invalid": "서명은 비어 있을 수 없습니다",
        "likelyConflicts": "충돌 가능성",
        "exact": "정확히 일치",
        "overlap": "겹침",
        "acknowledge": "인식이 깨질 수 있음을 이해합니다",
        "typeUpdate": "계속하려면 UPDATE를 입력하세요",
        "saveCodes": "코드 저장",
        "discardConfirm": "저장하지 않은 서명 변경 사항을 버릴까요?"
      },
      "time": {
        "never": "없음",
        "none": "없음",
        "noRecentActivity": "최근 활동 없음",
        "justNow": "방금",
        "secondsAgo": "{{count}}초 전",
        "minutesAgo": "{{count}}분 전",
        "hoursAgo": "{{count}}시간 전"
      },
      "warnings": {
        "mappingPending": {
          "label": "열림/닫힘을 아직 모름",
          "description": "RUBISE가 이 센서의 RF 활동을 완전히 분류하려면 아직 검토가 필요합니다.",
          "effect": "센서는 인식될 수 있지만 일부 동작은 아직 신뢰할 수 없을 수 있습니다.",
          "recommendedAction": "센서를 열어 센서 매핑을 검토하세요."
        },
        "modeBlocked": {
          "label": "모드로 차단됨",
          "description": "이 센서에는 하나 이상의 경비 모드에서 차단된 활동이 있습니다.",
          "effect": "센서가 발령할 수 없는 모드에서는 활동이 무시될 수 있습니다.",
          "recommendedAction": "센서 모드 설정과 구역 지정을 검토하세요."
        },
        "suppressed": {
          "label": "억제됨",
          "description": "이 센서에는 현재 RF Bridge 안전 규칙에 의해 억제된 활동이 있습니다.",
          "effect": "억제된 활동은 신뢰할 수 있는 발령으로 승격되지 않습니다.",
          "recommendedAction": "동작을 변경하기 전에 진단을 열어 최근 RF 활동을 검토하세요."
        },
        "needsReview": {
          "label": "검토 필요",
          "description": "이 센서에는 확인이 필요한 학습된 동작이나 메타데이터가 있습니다.",
          "effect": "RUBISE는 계속 작동할 수 있지만 센서가 최적으로 분류되지 않았을 수 있습니다.",
          "recommendedAction": "센서를 열어 센서 유형, 방, 발령 동작을 확인하세요."
        },
        "noTriggerAnchor": {
          "label": "발령 기준점 없음",
          "description": "RUBISE가 이 센서에 대해 신뢰할 수 있는 발령 가능 RF 코드를 식별하지 못했습니다.",
          "effect": "신뢰할 수 있는 코드를 학습하기 전에는 센서가 경보를 발령하지 못할 수 있습니다.",
          "recommendedAction": "센서를 평소처럼 작동시키거나 다시 페어링하여 RUBISE가 올바른 코드를 학습하게 하세요."
        },
        "common": {
          "whatItMeans": "의미:",
          "effect": "영향:",
          "recommendedAction": "해야 할 일:"
        },
        "anomaly": {
          "label": "이상 항목",
          "description": "이 센서가 평소 학습된 동작과 맞지 않는 RF 코드를 내보냅니다.",
          "effect": "일부 코드는 변조, 복구, 상태 또는 기기별 신호를 나타낼 수 있습니다.",
          "recommendedAction": "진단을 검토하여 추가 코드를 연결 전용으로 둘지, 반복된 증거 후 승격할지 결정하세요."
        },
        "override": {
          "label": "재정의",
          "description": "이 센서에는 학습된 RF Bridge 동작을 재정의하는 수동 설정이 있습니다.",
          "effect": "수동 선택이 자동 학습보다 우선합니다.",
          "recommendedAction": "재정의가 더 이상 필요하지 않으면 센서를 검토하세요."
        },
        "sliceEmpty": {
          "label": "슬라이스 비어 있음",
          "description": "RUBISE가 최근 RF 활동에서 유용한 활성화 슬라이스를 도출하지 못했습니다.",
          "effect": "이 센서에 대한 학습 및 진단 증거가 적을 수 있습니다.",
          "recommendedAction": "센서를 다시 작동시키고 경고가 계속되면 진단을 검토하세요."
        },
        "codeEvidence": {
          "label": "코드 증거",
          "description": "이 센서에는 자동 승격을 하기에는 아직 충분히 강하지 않은 RF 코드 증거가 있습니다.",
          "effect": "반복된 활동으로 역할이 확인될 때까지 RUBISE는 해당 코드를 신중하게 다룹니다.",
          "recommendedAction": "센서를 평소처럼 사용하고, 해당 코드를 연결 전용으로 유지할지 검토하세요."
        }
      },
      "status": {
        "idle": "대기",
        "success": "성공",
        "failed": "실패",
        "duplicate": "중복",
        "latestOutcome": "최근 페어링 결과",
        "warning": "경고",
        "review": "검토 필요",
        "confirm": "확인"
      },
      "warningFilters": {
        "override": "재정의",
        "mapping_pending": "열림/닫힘을 아직 모름",
        "suppressed": "억제됨",
        "mode_blocked": "모드로 차단됨",
        "unresolved": "미해결",
        "no_trigger_anchor": "발령 기준점 없음",
        "anomaly": "이상 항목",
        "needs_review": "검토 필요",
        "slice_empty": "슬라이스 비어 있음",
        "code_evidence": "코드 증거"
      },
      "sort": {
        "name": "이름",
        "activity": "활동",
        "type": "유형",
        "created": "생성됨"
      },
      "sensors": {
        "description": "페어링된 센서를 검색, 필터링, 점검합니다.",
        "searchPlaceholder": "이름, ID 또는 코드 검색",
        "type": "유형",
        "warning": "경고",
        "sort": "정렬",
        "liveViewOpen": "실시간 보기 열림",
        "resetFilters": "필터 초기화",
        "filtersActive": "필터 적용 중",
        "clearFilters": "필터 지우기",
        "activeSearch": "검색: {{value}}",
        "activeType": "유형: {{value}}",
        "activeWarning": "경고: {{value}}",
        "noMatch": "현재 필터와 일치하는 센서가 없습니다",
        "noMatchDescription": "검색 또는 경고 필터를 지워 보세요.",
        "backToSensors": "센서로 돌아가기",
        "empty": {
          "title": "아직 페어링된 RF 센서가 없습니다",
          "description": "페어링을 시작해 새 RF 문, PIR, 리모컨 또는 알 수 없는 센서를 학습하세요."
        },
        "details": {
          "triggerCapableCodes": "발령 가능 코드",
          "triggerCapableDescription": "이 RF 센서를 활성화하는 것으로 신뢰되는 코드입니다.",
          "associatedCodes": "연결된 비발령 코드",
          "associatedDescription": "변조, 감시, 상태, 알 수 없는 보조 신호처럼 이 센서와 관련된 코드입니다. 이 코드는 경보를 발령하지 않습니다.",
          "unresolvedAnomalies": "미해결 이상 항목",
          "noAssociatedCodes": "연결된 비발령 코드가 없습니다.",
          "noUnresolvedAnomalies": "미해결 이상 항목이 없습니다."
        },
        "lifecycleRemovedTitle": "제거된 RF 센서",
        "lifecycleRemovedBody": "RF Bridge는 안전하게 복원할 수 있도록 이 기록을 보관합니다. 복원된 센서는 사용 중지 상태로 유지됩니다.",
        "lifecycleSuppressedTitle": "차단된 RF 시그니처",
        "lifecycleSuppressedBody": "차단된 시그니처를 삭제하면 같은 RF 기기를 다시 페어링할 수 있습니다."
      },
      "pairing": {
        "control": "페어링 제어",
        "controlDescription": "페어링 시간을 시작하고 현재 상태를 모니터링합니다.",
        "window": "페어링 시간",
        "windowHelp": "기본값은 {{defaultSeconds}}초입니다. 세션별로 {{minSeconds}}초에서 {{maxSeconds}}초 사이의 시간을 선택할 수 있습니다.",
        "finalizing": "마무리 중 - 늦은 버스트를 {{seconds}}초 동안 수락",
        "active": "페어링 진행 중 - {{window}}초 중 {{remaining}}초 남음",
        "notRunYet": "아직 페어링을 실행하지 않았습니다.",
        "manualAdd": "센서 수동 추가",
        "manualAddDescription": "알려진 코드로 센서를 직접 추가하는 고급 전용 대체 방법입니다.",
        "optionalDisplayName": "표시 이름(선택 사항)",
        "typeOverride": "유형 재정의",
        "unknownUnset": "알 수 없음 / 설정 안 함",
        "signatureCodes": "서명 코드",
        "signaturePlaceholder": "한 줄에 코드 하나 또는 쉼표로 구분",
        "signatureHelp": "소유한 서명 코드만 추가하세요. 센서 ID는 자동으로 생성됩니다.",
        "result": "페어링 결과",
        "resultDescription": "최근 페어링 결과와 소유한 코드 그룹입니다.",
        "diagnostics": "페어링 진단",
        "diagnosticsDescription": "우승 코드 선택 및 페어링 프로필 요약입니다.",
        "summaryMode": "모드",
        "summaryWinnerReject": "우승 / 거부",
        "summaryCoverage": "커버리지",
        "summaryMargin": "마진",
        "stateAnchorPrimaryCodes": "상태 기준 주요 코드",
        "familyAuxiliaryCodes": "계열 보조 코드",
        "companionOnlyCodes": "동반 전용 코드",
        "rawPairingProfile": "원시 페어링 프로필",
        "lastCreated": "마지막 페어링으로 {{sensor}}이(가) 생성되었습니다",
        "lastDuplicate": "마지막 페어링이 기존 센서와 일치했습니다.",
        "lastFailed": "마지막 페어링 실패: {{reason}}",
        "pairedWithAuxiliary": "보조 코드와 함께 페어링됨",
        "pairedAsDoorFamilySensor": "문 계열 센서로 페어링됨",
        "pairedAsSimpleSensor": "단순 센서로 페어링됨",
        "matchedExistingSensor": "기존 센서 {{sensor}}와(과) 일치했습니다",
        "failedGeneric": "페어링에 실패했습니다.",
        "openSensor": "센서 열기",
        "openExistingSensor": "기존 센서 열기",
        "pairAnother": "다른 센서 페어링",
        "openDiagnostics": "진단 열기",
        "title": "RF 센서 페어링",
        "description": "임시 학습 시간을 열고 RF 센서 하나를 작동시킵니다.",
        "disabled": "RF Bridge가 사용 안 함 상태인 동안에는 페어링할 수 없습니다.",
        "status": {
          "idle": "대기",
          "listening": "수신 대기 중",
          "success": "성공",
          "failed": "실패",
          "duplicate": "중복"
        },
        "profile": {
          "title": "무엇을 페어링하시나요?",
          "auto": {
            "label": "자동 / 스마트 감지",
            "description": "RUBISE가 RF 활동을 분석해 가장 알맞은 센서 모델을 자동으로 결정합니다. 기본값이며 대부분의 센서에서 잘 작동합니다."
          },
          "doorContact": {
            "label": "문 / 접점 센서",
            "description": "문, 창문, 대문, 서랍, 접점 센서처럼 열림/닫힘을 감지하는 센서에 사용하세요. RUBISE는 신뢰할 수 있는 문 센서로 저장하기 전에 두 상태에 대한 증거를 요구합니다."
          },
          "pirMotion": {
            "label": "PIR / 움직임 센서",
            "description": "움직임 센서에 사용하세요. RUBISE는 지속적인 열림/닫힘 상태 없이 움직임 방식의 활성화가 반복되기를 기대합니다."
          },
          "remoteOther": {
            "label": "리모컨 / 버튼 / 기타",
            "description": "리모컨, 긴급 호출 버튼, 초인종, 일회성 센서 또는 알 수 없는 RF 기기에 사용하세요. 나중에 검토하기 전에는 RUBISE가 이를 문/접점 센서로 취급하지 않습니다."
          }
        },
        "instructions": {
          "auto": "기존 자동 페어링 로직을 사용합니다. 확실하지 않거나 센서의 RF 동작이 특이할 때 가장 좋습니다.",
          "doorContact": "문/접점 센서는 페어링 중에 열고 닫는 동작을 3번 완전히 반복하세요. RUBISE가 상태를 명확히 구분할 수 있도록 각 동작 사이에 2~3초 기다리세요.\n\n예:\n열기 -> 2~3초 대기 -> 닫기 -> 2~3초 대기 -> 열기 -> 2~3초 대기 -> 닫기 -> 2~3초 대기 -> 열기 -> 2~3초 대기 -> 닫기\n\n문 센서를 한 번의 동작만으로 페어링하지 마세요. RUBISE가 문/접점 센서로 안전하게 사용하려면 두 상태가 모두 필요합니다.",
          "pirMotion": "페어링 중에 움직임 센서를 여러 번 작동시키세요. 센서에 쿨다운이 있다면 작동 사이에 몇 초 기다리세요.",
          "remoteOther": "리모컨, 버튼, 초인종, 긴급 호출 버튼 또는 지속적인 열림/닫힘 상태를 나타내지 않는 RF 기기에 사용하세요."
        },
        "lastNeedsReview": "마지막 페어링은 검토가 필요합니다: {{reason}}",
        "confirm": {
          "title": "새 RF 센서를 찾았습니다",
          "detectedType": "감지된 유형",
          "expectedProfile": "예상 프로필",
          "triggerCapableCodes": "발령 가능 코드",
          "nonTriggeringCodes": "연결 전용 / 비발령 코드",
          "stateMapping": "열림/닫힘 상태 매핑",
          "warnings": "경고"
        },
        "review": {
          "title": "페어링 검토 필요"
        },
        "validation": {
          "autoMode": "자동 모드가 기존 페어링 동작을 유지했습니다.",
          "guidedConfirmRequired": "저장하기 전에 감지된 RF 센서를 검토하세요.",
          "doorTwoStateConfirmed": "문/접점 페어링에서 두 상태에 대한 신뢰할 수 있는 증거를 찾았습니다.",
          "pirStatelessTriggerConfirmed": "움직임 방식 페어링에서 신뢰할 수 있는 발령 증거를 찾았습니다.",
          "remoteStatelessTriggerConfirmed": "리모컨/버튼 페어링에서 신뢰할 수 있는 발령 증거를 찾았습니다.",
          "doorMissingSecondState": "문 페어링이 완료되지 않았습니다. RUBISE가 신뢰할 수 있는 문 상태를 하나만 감지하여 신뢰할 수 있는 문/접점 센서로 저장하지 않았습니다.",
          "doorSemanticMappingAmbiguous": "문 상태 매핑이 모호합니다. 문/접점 센서로 신뢰하기 전에 열림/닫힘 쪽을 확인하세요.",
          "doorSecondSideOnlyAnomaly": "문의 두 번째 면은 이상 항목 또는 비발령 증거로만 나타났습니다.",
          "doorNoTriggerAnchor": "문 페어링에서 발령 가능 기준 코드를 찾지 못했습니다.",
          "pirLooksTwoState": "PIR 움직임 센서보다는 문/접점 센서에 가까워 보입니다.",
          "pirNoReliableTrigger": "PIR 페어링에서 신뢰할 수 있는 발령 코드를 찾지 못했습니다.",
          "remoteLooksTwoState": "리모컨/버튼 기기보다는 문/접점 센서에 가까워 보입니다.",
          "ownerConflict": "페어링에서 다른 센서가 소유한 것으로 보이는 코드를 찾았습니다.",
          "duplicateSensor": "페어링이 기존 센서와 일치했습니다.",
          "notEnoughEvidence": "페어링에서 신뢰할 수 있는 RF 증거를 충분히 수집하지 못했습니다."
        },
        "actions": {
          "tryAgain": "다시 페어링 시도",
          "saveAsUnknown": "알 수 없는 / 상태 없는 센서로 저장",
          "saveForReview": "검토용으로만 저장",
          "confirmSave": "저장 확인",
          "saveAsPirAnyway": "그래도 PIR로 저장",
          "saveAsRemoteAnyway": "그래도 리모컨/버튼으로 저장"
        },
        "lastPendingConfirmation": "마지막 페어링을 확인할 준비가 되었습니다: {{reason}}",
        "sharedCodesWarning": "다른 센서에서도 사용 중: {{codes}}. 이 코드는 이 센서를 발령하지 않습니다.",
        "openSettings": "RF 설정 열기",
        "signalsHeard": "수신한 신호: {{count}}",
        "failure": {
          "noSignal": "RUBISE가 신호를 받지 못했습니다. RF 모듈이 온라인인지 확인하고 센서를 더 가까이 옮긴 뒤 다시 시도하세요.",
          "tooFew": "RUBISE가 명확한 신호를 충분히 받지 못했습니다. 몇 초 간격으로 센서를 3~4번 작동시킨 뒤 다시 시도하세요."
        },
        "doorNow": {
          "question": "지금 문이 열려 있나요, 닫혀 있나요?",
          "help": "어떤 신호가 열림인지 RUBISE에 알려 주면 문을 닫는 것이 여는 것으로 보이지 않습니다.",
          "notSure": "잘 모름",
          "savedOpen": "저장됨: 문이 열려 있습니다.",
          "savedClosed": "저장됨: 문이 닫혀 있습니다."
        }
      },
      "actions": {
        "startPairing": "페어링 시작",
        "openSensors": "센서 열기",
        "openImportExport": "가져오기 / 내보내기 열기",
        "openDiagnostics": "진단 열기",
        "openLiveView": "실시간 보기 열기",
        "openSystemSettings": "RF Bridge 설정 열기",
        "openDiagnosticsFiltered": "진단 열기",
        "openSensorsFiltered": "센서 열기",
        "openSensor": "센서 열기",
        "dismissAllAnomalies": "모든 이상 항목 닫기",
        "openSettings": "설정 열기"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "RF Bridge 이진 센서 노출",
          "description": "통합 RF Bridge 센서에 대한 Home Assistant binary_sensor 엔티티를 만듭니다. RUBISE가 RF 센서를 내부적으로만 관리하게 하려면 끄세요.",
          "warningDuplicateAvoidance": "어느 쪽이든 RF Bridge 센서는 RF Bridge 탭에서 계속 관리됩니다. 중복된 Home Assistant binary_sensor 행을 피하려면 노출을 끄세요."
        },
        "title": "RF Bridge 설정",
        "status": {
          "title": "런타임 상태",
          "description": "통합 런타임, 외부 호환성 이벤트 내보내기, 페어링된 센서, 보존된 버스트의 읽기 전용 상태입니다."
        },
        "pairing": {
          "title": "페어링 및 보존",
          "description": "학습 시간, 늦은 버스트 안전 기간, 진단 버스트 용량을 조정합니다."
        },
        "runtime": {
          "title": "런타임 및 외부 통합",
          "description": "통합 수신, 외부 호환성 이벤트 내보내기, 선택적 Home Assistant 엔티티를 제어합니다."
        },
        "description": "통합 RF 수신, 외부 호환성 이벤트 내보내기, 페어링 시간, 보존되는 진단 용량을 설정합니다."
      },
      "disabled": {
        "title": "RF Bridge가 사용 안 함 상태입니다",
        "description": "저장된 RF 센서와 진단은 계속 사용할 수 있습니다. 페어링과 실시간 수집에는 통합 RF Bridge 런타임을 켜야 합니다."
      },
      "codeKinds": {
        "batteryLow": "배터리 부족",
        "tamper": "변조",
        "supervision": "감시",
        "status": "상태 코드",
        "unknownSecondary": "알 수 없는 보조 코드",
        "other": "기타 코드",
        "associated": "연결된 코드",
        "trigger": "발령 코드",
        "unknownCompanion": "알 수 없는 동반 코드",
        "possibleCompanion": "가능한 동반 코드",
        "possibleStatusCompanion": "가능한 상태 / 동반 코드",
        "possibleBatteryStatusCompanion": "가능한 배터리/상태 동반 코드",
        "possibleTamperStatusCompanion": "가능한 변조/상태 동반 코드"
      },
      "help": {
        "actions": {
          "openPairing": "페어링 열기",
          "openSensors": "센서 열기",
          "openDiagnostics": "진단 열기",
          "openSystem": "시스템 설정 열기",
          "openImportExport": "가져오기 / 내보내기 열기"
        },
        "registry": {
          "services": "RF Bridge 서비스",
          "sensorTypes": "관리되는 RF 센서 유형",
          "warningCategories": "진단 경고 분류",
          "compatibilityEvents": "선택적 호환성 이벤트",
          "anomalyActions": "사용 가능한 이상 항목 검토 동작",
          "pairingProfiles": "이 버전에서 지원하는 페어링 프로필"
        },
        "sections": {
          "setup": {
            "title": "초기 설정",
            "points": {
              "1": "Home Assistant에서 수신기 또는 ESPHome 브리지를 연결하고 검증하세요.",
              "2": "시스템 설정에서 통합 RF Bridge를 켜세요.",
              "3": "마이그레이션 중에 독립형 호환성 이벤트를 소비할지 선택하세요.",
              "4": "같은 프레임을 두 번 수집하는 중복 권한 파이프라인을 실행하지 마세요.",
              "5": "페어링을 시작하기 전에 진단을 열어 관찰이 도착하는지 확인하세요."
            },
            "summary": "권한 있는 런타임 하나를 켜고 깨끗한 RF 수신을 확인하세요.",
            "intro": "하드웨어 수신부터 시작한 다음 통합 관리자를 켜고, 그 후에야 경보 센서를 페어링하세요."
          },
          "pairing": {
            "title": "페어링 가이드",
            "points": {
              "1": "문 접점: 닫힌 상태에서 시작하고 문 접점 페어링을 시작한 다음 여러 번 열고 닫으세요.",
              "2": "PIR: 안정되도록 둔 다음 PIR 움직임 페어링을 시작하고 간격을 두고 여러 번 움직임을 일으키세요.",
              "3": "리모컨: 리모컨 / 기타 페어링을 시작하고 원하는 버튼만 반복해서 누르세요.",
              "4": "확인하기 전에 주요 발령 코드와 보조/상태 증거를 검토하세요.",
              "5": "하나의 RF 식별 정보는 두 레코드에 안전하게 속할 수 없으므로 중복 서명은 거부됩니다.",
              "6": "캡처가 잡음이 많거나 모호하면 매핑을 강제하지 말고 취소한 후 반복하세요."
            },
            "summary": "제한된 페어링 시간 안에서 의도적이고 반복적인 물리 동작을 캡처합니다.",
            "intro": "조용한 RF 환경에서 한 번에 하나의 기기를 페어링하고 알맞은 프로필을 사용하세요."
          },
          "anomalies": {
            "title": "이상 항목 검토",
            "points": {
              "1": "충분히 이해한 변조, 감시, 상태 증거만 연결하세요.",
              "2": "닫기는 검토한 이상 항목을 숨길 뿐이며 코드를 발령 가능으로 만들지 않습니다.",
              "3": "나중에 나온 증거가 코드가 센서에 속하지 않음을 보여 주면 연결을 해제하세요.",
              "4": "모델을 변경한 후에는 통제된 테스트를 반복하세요."
            },
            "intro": "이상 항목은 아직 학습된 모델에 확실히 맞지 않는 관찰입니다.",
            "summary": "증거를 실수로 경보 발령 조건으로 승격하지 않고 분류하거나 닫습니다."
          },
          "troubleshooting": {
            "title": "문제 해결",
            "summary": "전송, 소유권, 학습, 정책을 순서대로 확인하여 실패 위치를 찾으세요.",
            "points": {
              "1": "활동 없음: 수신기 전원, 로그, 주파수, 프로토콜 지원, 안테나, 수집 설정을 확인하세요.",
              "2": "페어링에서 아무것도 찾지 못함: 더 가까이 이동하고, 의도적인 반복 횟수를 늘리고, 주변 RF 트래픽을 줄이세요.",
              "3": "중복이 거부됨: 두 번째 레코드를 만들지 말고 기존 소유자를 찾으세요.",
              "4": "인식되었지만 경보 없음: 발령 권한, 센서 사용 상태, 구역, 모드, 현재 경보 상태를 점검하세요.",
              "5": "열림/닫힘 상태가 잘못됨: 깨끗한 방향 테스트를 반복하고 매핑 증거를 검토하세요.",
              "6": "이상 항목이 너무 많음: 코드를 수동으로 분류하기 전에 수신기 노이즈와 하드웨어 위치를 확인하세요."
            },
            "intro": "여러 설정을 한꺼번에 바꾸지 말고 수신기에서 시작해 파이프라인을 따라 앞으로 나아가세요."
          },
          "esphome": {
            "title": "ESPHome과의 관계",
            "points": {
              "1": "문서화된 RUBISE RF 수집 서비스 또는 지원되는 이벤트 브리지를 사용하세요.",
              "2": "비밀 정보는 RF 진단이나 내보내기가 아니라 ESPHome/Home Assistant 설정에 보관하세요.",
              "3": "플래시하기 전에 생성된 ESPHome YAML을 검증하고, 경보 구역을 켜기 전에 수신을 테스트하세요."
            },
            "summary": "ESPHome은 RF 관찰을 전달할 수 있으며, 인식 권한은 RUBISE에 있습니다.",
            "intro": "ESPHome 수신기는 경보 판단을 맡지 않고도 캡처한 데이터를 Home Assistant와 RUBISE에 노출할 수 있습니다."
          },
          "what": {
            "title": "RF Bridge가 하는 일",
            "summary": "일반적인 433MHz 센서를 RUBISE의 관리되는 경보 파이프라인에 연결합니다.",
            "points": {
              "1": "호환되는 문 접점, PIR 움직임 센서, 리모컨, 유사한 단방향 RF 기기에 사용하세요.",
              "2": "RF는 인증이 없고 단방향인 경우가 많습니다. 신원 증명이 아니라 경보 입력으로 취급하세요.",
              "3": "RF Bridge는 사용자, 구역, 모드, 센서 관리자, 경보 상태 머신을 대체하지 않습니다."
            },
            "intro": "통합 RF Bridge는 무선 관찰을 수신하고, 버스트를 묶고, 페어링된 기기를 인식하고, 정규화된 센서 활동을 내보냅니다."
          },
          "sensorManagement": {
            "title": "RF 센서 관리",
            "points": {
              "1": "페어링된 RF 센서 레코드는 인식 및 학습 메타데이터를 저장합니다.",
              "2": "센서 관리자 레코드는 이름, 유형, 사용 상태, 구역, 경보 동작을 제어합니다.",
              "3": "선택적 Home Assistant binary_sensor는 편의를 위한 투영이며 RF의 기준 정보가 아닙니다.",
              "4": "한 계층을 삭제하거나 비활성화해도 다른 모든 계층이 제거된다는 뜻은 아닙니다."
            },
            "summary": "페어링된 RF 레코드, 관리되는 센서, HA 엔티티의 차이를 알아 두세요.",
            "intro": "RF Bridge 레지스트리는 무선 식별 정보를 소유하고, 센서 관리자는 경보와 관련된 설정을 소유합니다."
          },
          "edgeCases": {
            "title": "주의할 예외 상황",
            "points": {
              "1": "하나의 물리적 동작이 흔히 많은 중복 프레임을 만들며, 버스트 억제는 정상입니다.",
              "2": "배터리 또는 감시 프레임은 사용자 동작 없이도 도착할 수 있습니다.",
              "3": "닫힘 프레임이 유실되면 다음 관찰이 있을 때까지 투영된 접점 상태가 오래된 채로 남을 수 있습니다.",
              "4": "식별자가 겹치는 두 기기에 충돌하는 소유권을 지정해서는 안 됩니다.",
              "5": "재밍, 재전송, 간섭 또는 방전된 배터리가 안정적인 수신을 방해할 수 있습니다."
            },
            "intro": "단순한 RF 기기에는 설정으로 완전히 없앨 수 없는 실제 한계가 있습니다.",
            "summary": "중복 프레임, 배터리 메시지, 간섭, 단방향 상태 불확실성에 대비하세요."
          },
          "security": {
            "title": "보안 및 개인정보",
            "points": {
              "1": "민감한 해제 승인에서 RF 리모컨이나 센서를 유일한 신원 확인 수단으로 사용하지 마세요.",
              "2": "RUBISE의 일반 승인 파이프라인을 통해 PIN, 태그 또는 다른 관리되는 자격 증명을 사용하세요.",
              "3": "원시 RF 코드, 자격 증명, PIN, 가정의 서명을 스크린샷이나 공개 로그에 절대 게시하지 마세요.",
              "4": "호환성 이벤트 노출을 제한하고 Home Assistant, MQTT, ESPHome, 네트워크 접근을 보호하세요.",
              "5": "테스트된 백업을 보관하고, 새 매핑을 신뢰하기 전에 비정상적인 RF 활동을 검토하세요."
            },
            "intro": "대부분의 저가형 433MHz 센서는 강력한 인증이나 기밀성을 제공하지 않습니다.",
            "summary": "RF는 관찰과 재전송이 가능한 입력으로 취급하고, 민감한 증거는 일상적인 UI에 두지 마세요."
          },
          "frequency": {
            "title": "433MHz 호환성",
            "summary": "주파수만으로는 프로토콜 호환성이 보장되지 않습니다.",
            "points": {
              "1": "하드웨어를 구입하기 전에 기기 주파수와 현지 무선 규정을 확인하세요.",
              "2": "암호화, 롤링 코드, 양방향, 독점 제품은 학습할 수 없을 수 있습니다.",
              "3": "범위는 안테나, 벽, 간섭, 배터리, 수신기 위치에 따라 달라집니다."
            },
            "intro": "수신기는 실제 센서가 생성하는 변조 방식과 프로토콜을 지원해야 합니다."
          },
          "zonesModes": {
            "title": "구역 및 경비 모드",
            "points": {
              "1": "페어링 후 관리되는 센서를 의도한 구역에 지정하세요.",
              "2": "각 경비 모드에서 해당 구역을 포함할지 제외할지 신중히 결정하세요.",
              "3": "실시간 활동과 통제된 경비 테스트로 전체 경로를 확인하세요."
            },
            "summary": "인식이 먼저 이루어지고, 현재 경보 정책이 결과를 결정합니다.",
            "intro": "유효한 RF 활성화도 구역 및 모드 설정에 의해 의도적으로 차단될 수 있습니다."
          },
          "architecture": {
            "title": "데이터가 RUBISE에 도달하는 방식",
            "intro": "RUBISE는 무선 전송을 인식 및 경보 승인과 분리합니다.",
            "points": {
              "1": "수신기가 프레임을 캡처하면 신뢰할 수 있는 통합이 정규화된 관찰을 전달합니다.",
              "2": "RF Bridge는 반복된 프레임을 버스트로 묶고 소유한 페어링 센서와 일치시킵니다.",
              "3": "인식된 이벤트는 센서 관리자로 들어가 구역 및 모드 정책이 적용됩니다.",
              "4": "원시 RF 프레임이 경보 전환을 직접 호출하거나 관리되는 센서 파이프라인을 우회해서는 안 됩니다."
            },
            "summary": "수신기에서 ESPHome 또는 통합으로, 이어서 인식, 센서 관리자, 경보 로직으로 전달됩니다."
          },
          "testing": {
            "title": "안전한 테스트 체크리스트",
            "points": {
              "1": "경보를 해제 상태로 두고 수신기가 실제 기기를 감지하는지 확인하세요.",
              "2": "기기 하나를 페어링하고 이름, 유형, 서명 소유권을 확인하세요.",
              "3": "실시간 활동으로 의도한 각 상태 또는 움직임 활성화를 테스트하세요.",
              "4": "동반/상태 트래픽이 발령 가능으로 표시되지 않았는지 확인하세요.",
              "5": "올바른 구역을 지정하고 의도한 경비 모드에 포함되는지 확인하세요.",
              "6": "승인된 해제 방법을 준비한 상태로 통제된 경비 테스트를 실행하세요."
            },
            "intro": "무선 캡처에 성공했다고 해서 종단 간 경보 테스트가 되는 것은 아닙니다.",
            "summary": "수신, 인식, 정책, 경보 동작을 한 계층씩 확인하세요."
          },
          "diagnostics": {
            "title": "진단 및 경고",
            "points": {
              "1": "\"열림/닫힘을 아직 모름\"과 발령 기준점 없음은 학습이 불완전함을 나타냅니다.",
              "2": "모드로 차단됨은 인식에는 성공했지만 경보 정책이 발령을 막았음을 의미합니다.",
              "3": "억제됨은 보통 중복 버스트 또는 발령하지 않는 동반 트래픽을 나타냅니다.",
              "4": "검토 필요, 이상 항목, 코드 증거는 사람이 신중하게 해석해야 합니다.",
              "5": "지원을 위해 진단을 다운로드하되, 파일을 민감한 가정 메타데이터로 취급하세요."
            },
            "summary": "가정의 원시 신호를 노출하지 않고 증거, 억제, 정책 차단 요인을 확인합니다.",
            "intro": "진단은 인식 품질과 관찰이 활성화로 이어졌거나 이어지지 않은 이유를 설명합니다."
          },
          "sensorBehavior": {
            "title": "센서 동작 및 학습",
            "points": {
              "1": "주요 코드는 의도적인 페어링 중에 학습한 활성화 증거를 식별합니다.",
              "2": "보조 코드는 배터리, 변조, 감시, 상태 또는 알 수 없는 동반 트래픽을 나타낼 수 있습니다.",
              "3": "깨끗하고 반복된 실제 관찰이 쌓일수록 학습이 개선됩니다.",
              "4": "증거가 오래되었거나 의도적인 하드웨어 변경이 필요한 경우에만 학습을 초기화하세요."
            },
            "summary": "반복된 관찰은 발령 증거를 배터리, 변조, 감시 트래픽과 구분합니다.",
            "intro": "많은 RF 센서는 관련된 여러 코드를 전송하며, 소유한 모든 코드가 경보를 활성화해야 하는 것은 아닙니다."
          },
          "doorMapping": {
            "title": "문 열림 및 닫힘 매핑",
            "summary": "문 상태에는 신뢰할 수 있는 방향성 증거가 필요합니다.",
            "points": {
              "1": "페어링 중에는 의도적으로 열고 닫는 주기를 사용하고 다른 RF 기기를 움직이지 마세요.",
              "2": "\"열림/닫힘을 아직 모름\"은 RUBISE가 센서는 인식하지만 어떤 신호가 열림인지는 모른다는 뜻입니다.",
              "3": "하나의 관찰만으로 상태 매핑을 수동으로 강제하지 마세요.",
              "4": "열림/닫힘 기록에 의존하기 전에 실시간 활동에서 두 전환을 모두 테스트하세요."
            },
            "intro": "RUBISE가 어떤 관찰이 열림 또는 닫힘을 뜻하는지 확신하기 전에 페어링된 접점이 먼저 인식될 수 있습니다."
          },
          "importExport": {
            "title": "가져오기, 내보내기, 복구",
            "summary": "레지스트리 변경을 적용하기 전에 검증하세요.",
            "points": {
              "1": "주요 RF 레지스트리 유지 관리 전에 내보내세요.",
              "2": "가져오기를 검증하고 안전한, 중복된, 충돌하는 서명을 검토하세요.",
              "3": "안전 추가가 보수적인 기본값이며, 충돌 교체와 전체 교체는 신중한 검토가 필요합니다.",
              "4": "가져오기는 복원 후의 통제된 실제 테스트를 대체하지 않습니다."
            },
            "intro": "내보내기는 마이그레이션과 복구를 위해 페어링된 센서 설정을 보존합니다. 가져오기는 현재 소유권과 충돌할 수 있습니다."
          },
          "binarySensors": {
            "title": "선택적 Home Assistant 이진 센서",
            "points": {
              "1": "이 엔티티는 관리되는 RF 상태를 반영하며 선택 사항입니다.",
              "2": "끄더라도 RUBISE 내부의 RF 인식은 비활성화되지 않습니다.",
              "3": "투영된 엔티티를 중복 경보 소스로 RUBISE에 다시 입력하지 마세요."
            },
            "intro": "RUBISE는 통합 RF 센서용 HA binary_sensor 엔티티를 만들 수 있습니다.",
            "summary": "두 번째 경보 경로를 만들지 않고 대시보드와 자동화에 인식된 상태를 노출합니다."
          },
          "triggerAuthority": {
            "title": "소유권과 발령 권한",
            "points": {
              "1": "페어링은 코드가 하나의 RF 센서 레코드에 속한다는 것을 증명합니다.",
              "2": "발령 가능 코드는 활성화 증거로 뒷받침되는 더 좁은 부분 집합입니다.",
              "3": "발령하지 않는 동반 코드는 활성화를 내보내지 않고 진단만 업데이트할 수 있습니다.",
              "4": "센서 사용 상태, 구역 포함 여부, 경비 모드, 우회, 경보 상태는 여전히 적용됩니다."
            },
            "summary": "인식된 코드가 자동으로 경보 발령이 허용되는 것은 아닙니다.",
            "intro": "연결만으로는 발령 권한이 부여되지 않습니다. RUBISE는 명시적으로 학습된 발령 증거와 일반 경보 정책을 요구합니다."
          },
          "compatibility": {
            "title": "외부 호환성 이벤트",
            "summary": "검증된 통합 RF 활동을 자동화 및 다른 통합을 위해 게시합니다.",
            "points": {
              "1": "신뢰할 수 있는 자동화나 통합이 공개 이벤트 규약을 필요로 할 때만 내보내기를 켜세요.",
              "2": "이벤트 이름은 그대로 유지됩니다: rf_bridge_burst, rf_bridge_frame, sensor, battery, 페어링 결과.",
              "3": "내보내는 모든 이벤트에는 통합 출처 표시와 정규화된 필드가 포함됩니다.",
              "4": "RF 값과 센서 식별자는 비공개 가정 원격 측정 정보로 취급하세요."
            },
            "intro": "외부 호환성 이벤트는 출력 전용 선택 이벤트입니다. RUBISE는 외부에서 발생시킨 rf_bridge_* 이벤트를 RF 수신으로 취급하지 않습니다."
          },
          "advanced": {
            "title": "고급 모드 및 서비스 참조",
            "points": {
              "1": "통제된 수집, 페어링, 내보내기/가져오기, 부팅 알림, 학습 초기화에 서비스를 사용하세요.",
              "2": "서비스 호출도 페이로드를 검증하며 RF Bridge 관리자를 거칩니다.",
              "3": "물리적 동작을 캡처하고 확인한 경우가 아니라면 서명을 수동으로 편집하지 마세요."
            },
            "summary": "일반 안내 워크플로로 충분하지 않을 때만 저수준 도구를 사용하세요.",
            "intro": "고급 모드는 증거와 유지 관리 제어를 보여 주지만 경보 안전 규칙을 완화하지 않습니다."
          }
        },
        "backToOverview": "개요로 돌아가기",
        "context": {
          "what": {
            "title": "RF Bridge가 처음이신가요?",
            "description": "페어링하기 전에 아키텍처, 초기 설정, 안전 경계를 검토하세요."
          },
          "openGuide": "관련 가이드 열기",
          "diagnostics": {
            "title": "경고를 안전한 동작으로 전환",
            "description": "불확실한 RF 코드를 승격하지 않고 증거와 이상 항목 검토를 활용하세요."
          },
          "pairing": {
            "title": "의도적인 테스트 순서로 페어링",
            "description": "센서별 페어링 단계, 예상되는 캡처, 중복 처리를 확인하세요."
          },
          "sensorManagement": {
            "title": "소유권과 발령 권한 이해",
            "description": "페어링된 레코드, 관리되는 센서, 구역, 모드, 선택적 HA 엔티티가 어떻게 다른지 알아봅니다."
          },
          "importExport": {
            "title": "안전하지 않은 충돌을 가져오지 않고 백업",
            "description": "검증, 병합 전략, RF 내보내기에 포함되는 내용을 검토하세요."
          },
          "settings": {
            "title": "통합 런타임 설정",
            "description": "이 전용 설정 보기에서 RF 처리, 호환성 이벤트, Home Assistant 엔티티, 페어링 보존을 설정합니다."
          }
        },
        "safetyTitle": "보안 경계",
        "snapshot": {
          "paired": "페어링된 RF 센서",
          "binarySensors": "HA 이진 센서",
          "runtime": "통합 런타임",
          "compatEvents": "레거시 이벤트 내보내기",
          "bursts": "저장된 진단 버스트",
          "externalEvents": "독립형 이벤트 호환성"
        },
        "loading": "RF Bridge 가이드를 불러오는 중...",
        "jumpLabel": "RF Bridge 도움말 섹션으로 이동",
        "title": "RF Bridge 설정 및 안전 가이드",
        "snapshotTitle": "현재 설치 스냅샷",
        "snapshotUnavailable": "실시간 RF Bridge 스냅샷을 사용할 수 없음",
        "loadFailed": "도움말 보기를 불러올 수 없었습니다.",
        "snapshotUnavailableHelp": "가이드는 계속 사용할 수 있습니다. 런타임 메타데이터를 불러오지 못했으며 RF 동작은 변경되지 않았습니다.",
        "snapshotDescription": "현재 RF Bridge 레지스트리의 개인정보 보호 처리된 개수와 스위치입니다. 원시 RF 코드는 여기에 표시되지 않습니다.",
        "failureIsolation": "RF Bridge 페어링, 인식, 경보 동작은 영향을 받지 않습니다. 가이드를 다시 시도하거나 다른 탭을 계속 사용하세요.",
        "description": "433MHz 기기가 RUBISE에 도달하는 방식, 센서를 안전하게 페어링하는 방법, 진단 해석, 경보 보호를 약화하지 않고 테스트하는 방법을 알아봅니다.",
        "safetySummary": "원시 RF 프레임이 RF Bridge 페어링 및 인식 관리자를 우회해서는 안 됩니다. 페어링은 소유권을 식별하며, 이벤트가 경보를 발령할 수 있는지는 일반 센서 관리자, 구역, 모드, 경보 점검이 계속 결정합니다.",
        "eventsOutputOnly": "이 이벤트는 송신 전용입니다. RUBISE는 다른 시스템이 발생시킨 rf_bridge_* 이벤트에 반응하지 않습니다.",
        "eventField": "필드",
        "eventFieldType": "유형",
        "eventFieldRequired": "필수"
      },
      "errors": {
        "codeOwnedByOtherSensor": "이 RF 코드 중 하나가 이미 다른 센서에 속해 있어 저장되지 않았습니다. 해당 센서를 열거나 다시 페어링하세요."
      }
    },
    "esphome": {
      "title": "ESPHome 관리자",
      "yamlBuilder": "YAML 빌더",
      "devices": "관리되는 기기",
      "managedDevices": "관리되는 ESPHome 기기",
      "discoveryResults": "검색 결과",
      "relay": "릴레이",
      "stateChecker": "상태 검사기",
      "alarmPanel": "경보 패널",
      "manager": {
        "intro": "이미 Home Assistant에 연결된 ESPHome 기기를 추가하고, RUBISE Home Alarm 역할을 지정하고, 해당 기기용으로 생성된 역할별 서비스를 확인합니다.",
        "discoveryHint": "검색은 직접 선택해야 하는 기능입니다. 감지된 기기는 추가하기 전까지 관리되지 않습니다.",
        "discovering": "검색 중...",
        "discover": "ESPHome 검색",
        "reloadBridge": "브리지 다시 로드",
        "addManually": "직접 추가",
        "noManagedDevices": "아직 관리되는 ESPHome 기기가 없습니다. 검색을 사용하거나 기기를 직접 추가하세요.",
        "discoveryIntro": "ESPHome 기기는 Home Assistant의 기기/엔티티 레지스트리에서 감지됩니다. 역할 추론은 보수적이므로 저장하기 전에 역할을 검토하거나 재정의하세요.",
        "noDiscoveryResults": "ESPHome 기기를 찾지 못했습니다. ESPHome 노드/서비스 접두사로 기기를 직접 추가할 수는 있습니다.",
        "availableEntities": "사용 가능한 엔티티",
        "alreadyManaged": "이미 관리 중",
        "addDevice": "관리되는 ESPHome 기기 추가",
        "editDevice": "관리되는 ESPHome 기기 편집",
        "fingerprint": {
          "actions": {
            "diagnostics": "진단",
            "refresh": "상태 새로고침",
            "openBuilder": "펌웨어 빌더 열기",
            "openStage2": "2단계 펌웨어 열기",
            "reviewUnprotected": "보호되지 않는 모드 검토"
          },
          "permission": {
            "enabled": "사용",
            "disabled": "사용 안 함",
            "unknown": "확인되지 않음"
          },
          "registration": {
            "ready": "등록됨",
            "unknown": "확인되지 않음",
            "pending": "등록 대기 중"
          },
          "labels": {
            "readinessReason": "준비 상태",
            "actionRegistration": "필수 동작",
            "haPermission": "HA 동작 권한",
            "lastManifest": "마지막 펌웨어 매니페스트"
          },
          "stage": "{{stage}}단계",
          "grow": {
            "ready": "초기화됨",
            "unknown": "확인되지 않음",
            "failed": "초기화 실패"
          },
          "methods": {
            "unknown": "보고되지 않음",
            "enhanced_github": "강화 GitHub",
            "native_two_flash": "기본 2회 플래시",
            "unprotected_native": "보호되지 않는 기본",
            "enhanced_local_copy": "강화 로컬 복사"
          },
          "notObserved": "관찰되지 않음",
          "readiness": {
            "unknown": "준비 상태 알 수 없음"
          },
          "refreshing": "지문 상태를 새로고침하는 중…",
          "statusRefreshed": "지문 준비 상태를 새로고침했습니다.",
          "title": "지문 보안 및 준비 상태",
          "openingBuilder": "연결된 펌웨어 정의를 여는 중…",
          "statusRefreshFailed": "지문 준비 상태를 새로고침할 수 없었습니다.",
          "builderUnavailable": "이 리더기에 연결된 정확한 YAML 빌더 정의가 없습니다.",
          "help": "ESPHome 관리자는 펌웨어와 물리 모듈 보안을 담당합니다. 자격 증명 관리는 사용자 바인딩과 등록을 담당합니다."
        },
        "modern": {
          "notLinked": "연결되지 않음",
          "relayTransport": {
            "healthy": "정상",
            "disconnected": "연결 끊김",
            "unknown": "프로브가 관찰되지 않음",
            "transport_unconfirmed": "전송 미확인",
            "application_error": "Home Alarm 경로를 사용할 수 없음"
          },
          "groups": {
            "credential_reader": "자격 증명 리더기",
            "relay": "릴레이",
            "alarm_panel": "경보 패널",
            "other": "기타 기기",
            "state_checker": "상태 검사기"
          },
          "availability": {
            "online": "온라인",
            "unavailable": "사용할 수 없음",
            "waiting": "대기 중"
          },
          "actions": {
            "details": "상세 정보",
            "copy": "복사",
            "testReader": "리더기 테스트",
            "more": "더 많은 작업",
            "toggle": "{{name}} 사용 또는 사용 안 함"
          },
          "sections": {
            "removed": "제거된 기기",
            "suppressed": "억제된 검색 항목"
          },
          "discovery": {
            "reachable": "연결 가능",
            "unknownRole": "역할 알 수 없음",
            "prefixConflict": "접두사 충돌",
            "noLiveEntities": "실시간 엔티티 없음",
            "addressConflict": "HA 주소 충돌",
            "resolveFirst": "먼저 HA에서 해결",
            "cleanupCandidate": "HA 정리 후보",
            "identityChanged": "노드 식별 정보가 변경됨",
            "conflictHelp": "RUBISE는 이를 자동으로 다시 연결하지 않습니다. 먼저 Home Assistant에서 충돌하는 ESPHome 항목을 해결하세요."
          },
          "drawer": {
            "overview": "개요",
            "diagnostics": "진단",
            "entities": "엔티티",
            "services": "서비스",
            "navigation": "기기 상세 정보"
          },
          "labels": {
            "role": "역할",
            "state": "상태",
            "origin": "출처",
            "availability": "가용성",
            "entities": "엔티티",
            "services": "서비스",
            "node": "ESPHome 노드",
            "lastEvent": "마지막 이벤트",
            "lastProbe": "마지막 프로브",
            "haDevice": "Home Assistant 기기",
            "capabilities": "기능",
            "profile": "역할 프로필",
            "probeResult": "프로브 결과",
            "readerChannel": "리더기 채널",
            "relayTransport": "릴레이 전송",
            "credentialClass": "자격 증명 등급",
            "inputs": "자격 증명 입력",
            "lastActivity": "마지막 안전 활동",
            "lastProbeSuccess": "마지막 성공한 프로브",
            "bootAnnouncement": "부팅 알림",
            "transport": "네이티브 API 전송",
            "synchronization": "상태 동기화",
            "pendingReboot": "대기 중인 재부팅 사유",
            "recoveryLevel": "복구 백오프 수준"
          },
          "manual": "수동",
          "deviceCountOne": "기기 1대",
          "deviceCount": "기기 {{count}}대",
          "unknownNode": "알 수 없는 노드",
          "outgoingServices": "Home Assistant에서 ESPHome으로",
          "navigation": "ESPHome 관리자 보기",
          "incomingServices": "ESPHome에서 Home Alarm으로",
          "health": {
            "online": "Home Assistant에 연결되어 있습니다.",
            "fingerprintReady": "지문 리더기가 준비되었습니다.",
            "disabled": "RUBISE에서 기기가 사용 안 함 상태입니다.",
            "waiting": "연결된 엔티티 상태를 기다리는 중입니다.",
            "fingerprintAction": "지문 보안 확인이 필요합니다.",
            "firmwareAction": "지문 펌웨어 확인이 필요합니다.",
            "unavailable": "현재 사용할 수 있는 연결된 엔티티가 없습니다."
          },
          "subtitle": "관리되는 기기 {{count}}대",
          "copied": "클립보드에 복사되었습니다.",
          "sectionHelp": {
            "removed": "검색에서 제외되었습니다.",
            "discovered": "Home Assistant에서 발견된 후보입니다.",
            "suppressed": "자동 재검색이 차단되어 있습니다."
          },
          "entitySummary": "연결된 Home Assistant 엔티티 {{count}}개",
          "notObserved": "재시작 이후 관찰되지 않음",
          "noEntities": "연결된 Home Assistant 엔티티가 없습니다.",
          "serviceCount": "수신 {{incoming}} · 발신 {{outgoing}}",
          "copyFailed": "클립보드에 복사할 수 없었습니다.",
          "noOutgoingServices": "이 역할에는 발신 서비스가 없습니다.",
          "noIncomingServices": "이 역할에는 수신 서비스가 없습니다.",
          "noFingerprint": "이 리더기는 지문 기능을 알리지 않습니다.",
          "noReaderDiagnostics": "이 기기 역할에는 리더기별 진단 정보가 없습니다.",
          "bootAnnouncement": {
            "pending": "대기 중",
            "received": "수신됨"
          },
          "synchronization": {
            "pending": "대기 중",
            "ready": "준비됨",
            "unavailable": "사용할 수 없음",
            "unknown": "관찰되지 않음"
          },
          "transportHealthySyncUnavailable": "전송은 정상이지만 상태 동기화를 사용할 수 없습니다.",
          "form": {
            "role": "역할",
            "chooseRole": "역할 선택",
            "deviceLabel": "기기 레이블",
            "haDeviceId": "HA 기기 ID",
            "noBuilderLink": "빌더 연결 없음",
            "bridgeBehavior": "브리지 동작",
            "credentialReader": "자격 증명 리더기",
            "entityIds": "연결된 엔티티 ID",
            "suggestedRole": "권장 역할: {{role}}.",
            "node": "ESPHome 노드 / 서비스 접두사",
            "builderModule": "연결된 YAML 빌더 모듈",
            "deviceLabelHelp": "Home Alarm에서만 표시되는 표시 이름입니다.",
            "roleRequired": "저장하기 전에 관리되는 기기 역할을 선택하세요.",
            "nodeHelp": "node_alarm_state_update 같은 서비스 이름을 만드는 데 사용됩니다.",
            "roleHelp": "생성되는 수신 및 발신 서비스 프로필을 제어합니다.",
            "haDeviceIdHelp": "선택적 레지스트리 기기 ID입니다. 검색 시 가능하면 자동으로 채워집니다.",
            "entityIdsHelp": "맥락과 향후 기능 추론에 사용되는 선택적 쉼표 구분 엔티티입니다.",
            "builderModuleHelp": "선택적 관계일 뿐입니다. 빌더 YAML과 실시간 기기 관리는 서로 독립적입니다.",
            "bridgeBehaviorHelp": "수신 ESPHome 경비 설정 및 해제 서비스는 제공된 코드 또는 PIN과 함께 일반 Home Assistant 경보 경로를 사용합니다. PIN 또는 잠금 점검을 우회하지 않습니다."
          },
          "purge": {
            "title": "{{name}} 완전 삭제",
            "resetSecurity": "모듈 보안 초기화",
            "keepSecurityHelp": "이 초기화를 하지 않으면 모듈은 잠긴 상태로 유지됩니다. RUBISE가 비밀번호를 보관하므로 모듈을 다시 추가할 수 있습니다.",
            "deleteSlot": "템플릿 슬롯 하나 삭제",
            "deleteAll": "모든 지문 템플릿 삭제",
            "warning": "이 ESPHome 설정을 영구 삭제합니다. 이 인스턴스의 지문 자격 증명은 즉시 해지됩니다. 하드웨어 정리는 가능하면 지금 실행되며, 폐기된 해당 기기가 오프라인이면 대기 상태로 남습니다."
          },
          "confirm": {
            "restore": "{{name}}을(를) 복원할까요?",
            "rediscovery": "{{name}}의 재검색을 허용할까요?",
            "remove": "{{name}}을(를) ESPHome 관리자에서 제거할까요? RUBISE 서비스와 파생된 자격 증명 권한이 취소되지만 기록은 보존되며 기기는 사용 안 함 상태로 복원할 수 있습니다."
          },
          "feedback": {
            "reloaded": "ESPHome 브리지가 다시 로드되었습니다.",
            "purged": "관리되는 ESPHome 기기가 완전히 삭제되었습니다.",
            "enabled": "기기가 사용 설정되었고 브리지가 다시 로드되었습니다.",
            "disabled": "기기가 사용 중지되었고 브리지가 다시 로드되었습니다.",
            "rediscoveryAllowed": "자동 재검색이 다시 허용되었습니다.",
            "saved": "관리되는 ESPHome 기기가 저장되었고 브리지가 다시 로드되었습니다.",
            "discoveryFound": "검색에서 ESPHome 기기 후보 {{count}}개를 찾았습니다.",
            "excluded": "관리되는 ESPHome 기기가 제외되었고 브리지가 다시 로드되었습니다.",
            "restored": "관리되는 ESPHome 기기가 사용 안 함 상태로 복원되었습니다.",
            "operationFailed": "ESPHome 관리자 작업이 완료되지 않았습니다. 다시 시도하기 전에 기기 상태를 새로고침하세요.",
            "partialFailure": "설정은 저장되었지만 후속 작업이 아직 대기 중이거나 실패했습니다. 기기 상태를 확인하고 다시 시도하세요."
          },
          "deviceCount_one": "기기 {{count}}대",
          "subtitle_one": "관리되는 기기 {{count}}대"
        },
        "relay": {
          "labels": {
            "actionPermission": "HA 동작 권한",
            "expectedFirmware": "예상 펌웨어",
            "observedFirmware": "관찰된 펌웨어",
            "connection": "확인된 연결",
            "connectionEvidence": "연결 증거",
            "lastIngressResult": "마지막 수신 결과",
            "actionRegistered": "RF 동작 등록됨",
            "lastIngress": "마지막으로 수락된 RF 수신",
            "ingressCounts": "수신 수신됨 / 수락됨 / 거부됨"
          },
          "actions": {
            "regenerateV3": "새 펌웨어 생성",
            "openBuilder": "릴레이 펌웨어 빌더 열기"
          },
          "health": {
            "applicationError": "네이티브 API 왕복은 작동하지만 통합 RF 경로를 사용할 수 없습니다.",
            "firmwareUpdateRequired": "이 기기의 펌웨어가 이 RUBISE 버전에 비해 너무 오래되어 기기가 보내는 내용이 전혀 도착하지 않습니다."
          }
        }
      },
      "help": {
        "title": "도움말",
        "required": "필수",
        "optional": "선택",
        "sensitive": "민감",
        "roles": {
          "alarm_panel": {
            "title": "경보 패널",
            "description": "실시간 상태와 정책 업데이트를 받고 RUBISE의 일반 보안 파이프라인을 통해 경비 설정, 해제, 자격 증명, 페어링, 긴급 요청을 보내는 키패드/디스플레이 기기입니다."
          },
          "title": "관리되는 역할",
          "state_checker": {
            "title": "상태 검사기",
            "description": "경보 상태, 발령, 센서, 페어링, SOS 업데이트를 받는 디스플레이 또는 LED 상태 기기입니다. 기준은 계속 Home Assistant입니다."
          },
          "relay": {
            "title": "RF 수신기 브리지",
            "description": "원시 또는 정규화된 RF 센서 활동을 수신하여 RUBISE로 전달합니다. 이 역할은 일반적인 물리 사이렌, 스트로브 또는 출력 릴레이 컨트롤러가 아닙니다."
          }
        },
        "copyExample": "예시 복사",
        "builder": {
          "title": "YAML 빌더",
          "description": "YAML 빌더는 선택한 보드, 디스플레이, RUBISE 역할에 대한 지원되는 시작 설정과 서비스 계약을 만듭니다.",
          "limit": "ESPHome 대시보드, 컴파일러, 플래셔가 아닙니다. 생성된 YAML을 ESPHome 설치 환경에서 검증하고, 비밀 정보는 ESPHome secrets에 보관하고, 컴파일한 뒤 실제 하드웨어에서 테스트한 후에 사용하세요.",
          "supportedRoles": "지원되는 역할",
          "supportedBoards": "지원되는 보드 프리셋",
          "generatorVersion": "생성기 계약 버전",
          "guideline": "생성된 YAML은 지원되는 유일한 설계가 아니라 작동하는 예시로 취급하세요. ESPHome 관리자의 가치는 프로토콜에 있습니다. 네이티브 API를 통한 역할 기반 서비스, 서비스 서명에 의한 검색, 상태 및 정책 동기화, 연결 점검, RUBISE의 명령 보안입니다. 같은 서비스를 구현한 수정 또는 직접 작성한 YAML도 동일하게 지원됩니다."
        },
        "copySuccess": "예시가 복사되었습니다.",
        "direction": {
          "deviceToRubise": "기기에서 RUBISE로",
          "rubiseToDevice": "RUBISE에서 기기로"
        },
        "manager": {
          "title": "관리되는 기기",
          "description": "관리되는 기기는 Home Assistant에 이미 등록된 ESPHome 노드를 RUBISE 역할에 연결합니다. 역할에 따라 RUBISE가 등록하고 호출하는 노드 범위의 서비스가 결정됩니다.",
          "discovery": "검색은 후보만 제안합니다. 기기를 추가하기 전에 노드 접두사와 역할을 검토하세요. 역할 추론은 의도적으로 보수적입니다. 사용자 지정 YAML 서비스를 변경한 후에는 브리지를 다시 로드하세요."
        },
        "troubleshooting": {
          "title": "문제 해결",
          "item2": "상태 업데이트 없음: status_ping을 보내고, 기기가 사용 설정되어 온라인인지 확인한 다음 ESPHome 및 Home Assistant 로그를 확인하세요.",
          "item3": "명령 거부됨: command_result를 읽고 경보 상태, 모드 사용 가능 여부, PIN 정책, 권한, 잠금을 확인하세요.",
          "item1": "서비스 누락: 노드 접두사, 역할, 생성된 API 서비스, 브리지 다시 로드, Home Assistant 동작 권한을 확인하세요.",
          "item4": "RF 활동이 무시됨: RF 수신기 역할을 확인하고 올바른 원시 프레임 또는 완전한 정규화 센서 이벤트를 보내세요.",
          "item7": "도움말 예시가 오래됨: 여기에 표시된 정확한 런타임 서비스 목록을 사용하고 안전한 진단 정보와 함께 스키마 버전을 보고하세요.",
          "item6": "생성된 YAML이 더 이상 검증되지 않음: ESPHome 릴리스 변경 사항을 비교하고 다시 생성한 다음, ESPHome 검증과 컴파일을 다시 실행하세요.",
          "item5": "디스플레이 또는 키패드가 잘못 동작함: 생성된 보드, 디스플레이, 회전, 크기, 핀, 터치/키 매트릭스 설정을 실제 하드웨어와 비교하세요."
        },
        "openBuilder": "YAML 빌더 열기",
        "availableRoles": "사용 가능한 역할",
        "limitations": {
          "title": "현재 제한 사항",
          "item1": "ESPHome 관리자는 ESPHome 펌웨어를 컴파일, 플래시, 업데이트 또는 복구하지 않습니다.",
          "item3": "RF 수신기 역할은 일반적인 물리 경보 출력 릴레이 계약을 제공하지 않습니다.",
          "item2": "역할 검색과 하드웨어 추론은 제안일 뿐이며 배선이나 기능의 증거가 아닙니다.",
          "item4": "사용자 지정 YAML과 서드파티 컴포넌트는 관리자의 책임이며 ESPHome 릴리스에 따라 바뀔 수 있습니다.",
          "item5": "서비스가 수락되었다는 것은 RUBISE가 요청을 처리했다는 뜻이며, 물리 디스플레이, 부저, 리더기 또는 릴레이가 올바르게 동작했다는 증거는 아닙니다.",
          "item6": "fingerprint_delete_all은 생성된 경보 패널 YAML에서 로컬 호환성 훅으로 선언될 수 있지만, RUBISE는 현재 관리되는 런타임 계약을 통해 이를 호출하지 않습니다."
        },
        "testing": {
          "title": "안전한 테스트 절차",
          "step1": "작동하는 복구 경로를 유지하고 배포된 YAML을 백업하세요.",
          "step4": "컨트롤을 테스트하기 전에 status_ping을 사용하고 반환된 상태를 확인하세요.",
          "step2": "플래시하기 전에 검증하고 컴파일하세요. 경고는 하드웨어 증명이 아닙니다.",
          "step3": "Wi-Fi, 네이티브 API, 암호화, OTA, 시간 동기화를 확인하세요.",
          "step5": "경보가 해제되어 있고 진행 중인 사건이 없을 때 승인된 동작을 한 번에 하나씩 테스트하세요.",
          "step6": "실제 기기에서 command_result, 기록, PIN 잠금 동작, 재연결 동작, 물리 입력을 확인하세요."
        },
        "filterRole": "역할별 서비스 필터",
        "setup": {
          "title": "전체 설정 튜토리얼",
          "step1": "ESPHome을 설치하고 Home Assistant에 ESPHome 통합을 추가하세요.",
          "step4": "기기를 플래시하기 전에 ESPHome 설치 환경에서 YAML을 검증하고 컴파일하세요.",
          "step2": "YAML 빌더 모듈을 만들고, 역할과 지원되는 하드웨어를 선택한 다음 YAML을 생성하세요.",
          "step3": "치환 값, 핀, 디스플레이 배선, API 암호화, OTA 인증, Wi-Fi 비밀 정보를 검토하세요.",
          "step7": "ESPHome 브리지를 다시 로드하고 Home Assistant 개발자 도구에 예상되는 노드 범위의 서비스가 있는지 확인하세요.",
          "step5": "기기를 Home Assistant에 추가하고, RUBISE 서비스를 호출할 때 기기가 Home Assistant 동작을 수행하도록 허용을 켜세요.",
          "step6": "관리되는 기기를 열고, 노드를 검색하거나 추가하고, 서비스 접두사를 확인하고, 알맞은 역할을 지정하세요.",
          "step8": "먼저 상태 동기화를 테스트한 다음, 경보를 해제한 상태에서 일반 승인된 자격 증명으로 명령을 테스트하세요."
        },
        "serviceReference": {
          "title": "전체 서비스 참조",
          "description": "서비스는 ESPHome 노드 범위로 정해집니다. <NODE>를 설정된 서비스 접두사로 바꾸세요. 기기에서 RUBISE로 가는 서비스는 RUBISE가 등록하며, RUBISE에서 기기로 가는 서비스는 기기 YAML에서 선언해야 합니다."
        },
        "filterDirection": "방향별 서비스 필터",
        "pinPolicies": "외부 플랫폼 PIN 정책",
        "copyError": "예시를 복사할 수 없었습니다.",
        "custom": {
          "title": "생성된 또는 사용자 지정 YAML 변경",
          "warning": "배포된 YAML을 교체하기 전에 별도 파일로 다시 생성하여 변경 사항을 비교하세요. ESPHome 버전, 보드, 프레임워크, 핀, 컴포넌트 또는 서비스 스키마가 바뀔 때마다 다시 검증하고 컴파일하세요.",
          "description": "다른 보드, 디스플레이, 키패드, 레이아웃 또는 추가 센서에 맞게 생성된 YAML을 수정하거나 직접 작성하는 것을 권장합니다. 노드 접두사, 서비스 키, 필드 이름, 필드 유형은 이 런타임 참조와 일치하게 유지하세요. RUBISE가 의존하는 부분입니다. 다시 작성할 때는 생성된 복구 및 지문 보호 로직을 유지하거나 다시 구현하세요."
        },
        "noFields": "이 서비스에는 페이로드 필드가 없습니다.",
        "sync": {
          "title": "상태, 정책, 결과 동기화",
          "authority": "경비 설정 및 해제 요청은 일반 RUBISE 명령 경로로 들어갑니다. 기기가 명령 결과를 받기 전에 PIN 권한, 잠금, 모드 사용 가능 여부, 발령 상태 규칙, 전역 경비 상태 보호가 적용됩니다.",
          "description": "기기 상태 핑은 RUBISE에 현재 경보 상태를 돌려 달라고 요청하며, 경보 패널의 경우 현재 명령/PIN 정책도 요청합니다. 상태 검사기와 경보 패널 업데이트는 두 번째 경보 상태 머신을 만들지 않고 백엔드 스냅샷을 전달합니다."
        },
        "contract": {
          "device_policy_sync": "현재 PIN 요구 사항과 외부 플랫폼 정책을 경보 패널에 보냅니다.",
          "state_sync": "실시간 백엔드 상태 스냅샷을 요청합니다. 경보 패널은 명령 정책 동기화도 받습니다.",
          "intent_pipeline": "키패드, 자격 증명, 페어링, SOS 또는 강요 의도를 해당하는 RUBISE 워크플로로 전달합니다.",
          "sensor_pipeline": "유효한 원시 RF 프레임 또는 정규화된 센서 활동을 알맞은 RUBISE 센서 파이프라인으로 전달합니다.",
          "device_feedback": "기기가 수락, 거부, 잠금, 오류 피드백을 표시할 수 있도록 백엔드 명령 결과를 반환합니다.",
          "event_or_state_update": "백엔드가 기준인 이벤트 또는 상태 스냅샷을 기기에 보냅니다. 전달에 실패해도 경보 상태는 바뀌지 않습니다.",
          "pairing_event": "설정된 RUBISE 페어링 워크플로에 페어링 신호를 게시합니다. 경보 센서를 직접 만들지는 않습니다.",
          "command_result": "일반 RUBISE 경보 명령 파이프라인을 실행하고, 지원되는 경우 구조화된 명령 결과를 요청을 보낸 관리 기기에 반환합니다."
        },
        "unavailable": "ESPHome 도움말을 일시적으로 사용할 수 없습니다. 관리되는 기기와 YAML 빌더는 계속 사용할 수 있습니다.",
        "nativeApiNotice": "RUBISE ESPHome 모듈은 Home Assistant의 네이티브 ESPHome API를 사용합니다. 이러한 관리되는 서비스 계약에는 MQTT가 필요하지 않습니다.",
        "description": "RUBISE용 ESPHome 기기를 설정하고, 관리되는 각 역할을 이해하고, 전체 네이티브 API 서비스 참조를 사용하세요.",
        "acceptedValues": "허용되는 값"
      },
      "gpioPlanner": {
        "resolve": "충돌 해결 / 권장 사항 다시 적용",
        "planning": "계획 중…",
        "applied": "충돌 없는 GPIO 계획이 적용되었습니다.",
        "insufficient": "선택한 모듈에 더 많은 GPIO가 필요합니다. 보고된 할당을 검토하세요.",
        "capacity": "{roles}에 사용할 수 있는 안전한 GPIO가 남아 있지 않습니다. 모듈을 비활성화하거나, 키패드 크기를 줄이거나, 아래에서 더 큰 보드를 설정하세요.",
        "risky": "위험한 핀: {details}.",
        "unverified": "확인되지 않은 보드 핀: {details}.",
        "extendedTitle": "추가 GPIO가 있는 보드를 사용 중입니다",
        "extendedHelp": "선택한 기본 ESP32 프로필 밖의 GPIO0–GPIO99를 수동으로 입력할 수 있습니다. 버스가 아닌 배선의 중복이나 전기적으로 올바르지 않은 것으로 알려진 할당은 허용하지 않습니다.",
        "auto": "자동 선택됨",
        "custom": "사용자 지정 할당",
        "shared": "{source}; 공유 {bus} 버스 라인.",
        "displayEnable": "디스플레이 사용",
        "displayHelp": "버튼 전용, 자격 증명 전용 또는 헤드리스 패널에서는 끄세요.",
        "ledEnable": "상태 LED 사용",
        "ledHelp": "패널에 개별 또는 RGB 상태 표시기가 없으면 끄세요.",
        "addButton": "물리 버튼 추가",
        "buttonLimit": "버튼은 최대 8개입니다. 완료된 길게 누르기는 놓을 때 지속 시간 동작을 정확히 하나 실행합니다.",
        "press": "누르기(3초 미만)",
        "hold3": "3~5초 길게 누르기",
        "hold5": "5~10초 길게 누르기",
        "hold10": "10초 이상 길게 누르기",
        "moveUp": "버튼 위로 이동",
        "moveDown": "버튼 아래로 이동",
        "removeButton": "버튼 제거"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "reset": "Reset / RST",
          "cs": "Chip select / SDA",
          "clockHelp": "RC522 SPI 클록이 필요합니다.",
          "mosiHelp": "컨트롤러에서 리더기로의 출력입니다.",
          "misoHelp": "리더기에서 컨트롤러로의 출력입니다.",
          "resetHelp": "선택 사항입니다. IRQ는 보통 연결하지 않고 둡니다.",
          "csHelp": "SDA라고 표시된 RC522 핀은 SPI 칩 셀렉트이며 I²C SDA가 아닙니다."
        },
        "spi": {
          "title": "RC522 SPI 버스",
          "useBoardDefaults": "이 보드에 권장되는 SPI 핀 사용",
          "custom": "사용자 지정 SPI 모드: Clock, MOSI, MISO를 모두 선택해야 합니다.",
          "resolved": "선택한 보드에서 확인됨: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "이 사용자 지정 보드에는 알려진 SPI 기본값이 없습니다. 보드 기본값을 끄고 SPI 핀 세 개를 모두 선택하세요."
        },
        "enable": "RC522 RFID/NFC 리더기 사용",
        "powerWarning": "RC522는 3.3V로만 전원을 공급하세요. 5V에 연결하면 리더기가 손상될 수 있습니다.",
        "description": "RC522에는 완전한 SPI 버스가 필요합니다. Clock, MOSI, MISO는 기본적으로 선택한 보드 프로필에서 가져옵니다."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "복사됨",
          "copyYaml": "YAML 복사",
          "copyKey": "키 복사",
          "download": "다운로드",
          "title": "생성된 YAML",
          "downloadStageOne": "1단계 다운로드",
          "downloadStageTwo": "2단계 다운로드",
          "copyStageOne": "1단계 YAML 복사",
          "copyStageTwo": "2단계 YAML 복사",
          "stageOneTitle": "1단계: 모듈 비밀번호 교체",
          "savedApiKey": "이 YAML에 저장된 API 암호화 키",
          "stageTwoTitle": "2단계: 새 비밀번호로 다시 연결",
          "stageTwoLocked": "2단계를 표시하고 사용하려면 1단계 완료를 확인하세요.",
          "stageOneAck": "1단계를 성공적으로 플래시했고 생성된 비밀번호를 보관해 두었습니다.",
          "savedApiKeyHelp": "이 키는 이 빌더 모듈과 함께 저장되며 이 YAML을 다시 생성할 때 재사용됩니다.",
          "stageTwoHelp": "이 파일을 두 번째로 플래시하세요. 같은 생성된 비밀번호를 사용하며 다시 교체를 시도하지 않습니다.",
          "stageOneHelp": "이 파일을 먼저 플래시하세요. 현재 비밀번호 또는 공장 비밀번호로 연결하여 새로 생성된 비밀번호를 기록합니다."
        },
        "localTo": "대상:",
        "consider": "고려 사항:",
        "meta": {
          "noManualFiles": "수동 파일 없음",
          "oneFlash": "펌웨어 플래시 1회",
          "passwordBinding": "비밀번호 바인딩",
          "twoFlashes": "펌웨어 플래시 2회",
          "stockEsphome": "기본 ESPHome 컴포넌트",
          "manualCopy": "수동 컴포넌트 복사",
          "offlineCompile": "로컬 복사 후 오프라인 가능",
          "noModuleIdentity": "모듈 식별 확인 없음",
          "firstCompileInternet": "첫 컴파일에 인터넷 필요",
          "enhanced": "비밀번호 및 주소 바인딩"
        },
        "default": "권장 기본값",
        "title": "지문 모듈 보안",
        "methods": {
          "native": {
            "title": "기본 ESPHome 2회 플래시 보호",
            "risk": "두 번의 플래시가 모두 필요합니다. 생성된 비밀번호를 잃어버리거나 2단계를 건너뛰면 모듈에 접근할 수 없게 될 수 있습니다.",
            "body": "기본 ESPHome을 사용합니다. 1단계에서 모듈 비밀번호를 변경하고, 2단계에서 같은 비밀번호로 다시 연결하며 비밀번호 변경 지시를 제거합니다."
          },
          "unprotected": {
            "title": "보호되지 않는 기본 호환 모드",
            "body": "기본 슬롯 기반 지문 동작을 플래시 1회, 외부 컴포넌트 없이 사용합니다.",
            "risk": "통신에 성공해도 원래의 물리 모듈을 식별하지는 못합니다. 등록된 슬롯이 일치하는 호환 교체품이 허용될 수 있습니다."
          },
          "github": {
            "title": "고정된 GitHub 릴리스의 강화된 보호",
            "risk": "첫 컴파일에는 GitHub 접근이 필요합니다. 릴리스는 고정되어 있으며 더 새로운 버전을 직접 선택할 때만 바뀝니다.",
            "body": "YAML 하나를 붙여넣고 한 번만 플래시하세요. ESPHome이 변경 불가능한 릴리스에서 RUBISE의 독립형 지문 컴포넌트를 다운로드합니다. 연결 후 RUBISE가 임의의 모듈 비밀번호와 주소를 설정하고 확인합니다."
          },
          "local": {
            "title": "로컬 컴포넌트 복사본의 강화된 보호",
            "risk": "로컬 복사본을 완전하게 유지해야 하며, 더 새로운 컴포넌트 프로토콜을 선택할 때 직접 업데이트해야 합니다.",
            "body": "컴포넌트 파일 5개를 ESPHome의 components 폴더에 직접 복사하면 온라인 컴파일 의존성 없이 같은 강화된 컴포넌트를 사용합니다."
          }
        },
        "localFiles": "대상에는 정확히 다음이 있어야 합니다:",
        "localIntro": "컴포넌트 전용 릴리스를 복사하거나, 다음 항목을 복사하세요:",
        "nativeWarning": "2단계 전에 1단계를 완료하세요. 생성된 두 파일은 하나의 비밀번호를 공유합니다. 안전하게 보관하세요. RUBISE는 진단에 이를 절대 출력하지 않습니다."
      },
      "builder": {
        "addModule": "모듈/기기 추가",
        "addModuleHeading": "ESPHome 모듈 추가",
        "cancel": "취소",
        "close": "닫기",
        "configureRc522": "RC522 설정",
        "copied": "복사되었습니다!",
        "copySecrets": "secrets.yaml 복사",
        "currentGenerator": "현재 생성기",
        "definitionValid": "정의 올바름",
        "definitionValidWarnings": "정의는 올바르지만 경고 있음",
        "delete": "삭제",
        "deleteConfirm": "{{name}}을(를) 삭제할까요?",
        "downloadSecrets": "secrets.yaml 다운로드",
        "duplicate": "복제",
        "edit": "편집",
        "editModule": "ESPHome 모듈 편집",
        "empty": "아직 하드웨어 모듈이 없습니다. 첫 ESPHome YAML을 생성하려면 릴레이, 상태 검사기, 경보 패널 또는 자격 증명 리더기 모듈을 추가하세요.",
        "expandedHint": "현재 배선 미리보기의 확대 보기입니다.",
        "generate": "생성",
        "generatedSecrets": "생성된 secrets.yaml",
        "generatedSecretsHelp": "이 파일에는 메인 YAML이 참조하는 비밀 정보 이름의 실제 값이 들어 있습니다. 이 항목을 ESPHome의 secrets.yaml에 넣거나 기존 파일에 병합하세요.",
        "intro": "저장된 모듈 정의에서 Home Alarm 하드웨어 YAML을 만듭니다. 릴레이, 상태 검사기, 경보 패널, 자격 증명 리더기 생성은 같은 빌더 흐름을 공유합니다.",
        "moduleDeleted": "모듈이 삭제되었습니다.",
        "moduleLabel": "모듈 레이블",
        "moduleLabelHelp": "이 패널에 표시되는 저장된 빌더 이름이며, 표시 이름, 슬러그, 비밀 정보 이름 기본값의 기준도 됩니다.",
        "moduleType": "모듈 유형",
        "moduleTypeHelp": "하드웨어 역할을 선택하세요. 릴레이, 상태 검사기, 경보 패널, 자격 증명 리더기는 같은 빌더 흐름을 사용하지만 해당하는 제어만 표시합니다.",
        "needsConfiguration": "설정 필요",
        "noYamlUntilValid": "검증을 통과하기 전에는 YAML이 표시되지 않습니다. ESPHome 컴파일은 여전히 Home Assistant 밖에서 이루어집니다.",
        "notValidated": "검증되지 않음",
        "save": "저장",
        "saving": "저장 중…",
        "scaffold": "뼈대",
        "scaffoldOnly": "이 유형의 YAML 생성은 v1에서 뼈대만 제공합니다.",
        "toolbarHint": "이 빌더는 설정과 생성된 구조를 검증하지만 Home Assistant 안에서 ESPHome을 컴파일하지는 않습니다.",
        "validate": "검증",
        "validationBlocked": "정의 검증이 생성을 차단했습니다.",
        "validationPassed": "정의 검증을 통과했습니다. ESPHome CLI 검증과 컴파일은 별개의 점검입니다.",
        "validationWarnings": "정의 검증을 경고와 함께 통과했습니다. ESPHome CLI 검증과 컴파일은 별개의 점검입니다.",
        "wiringPreview": "배선 미리보기",
        "zoomTip": "팁: 촘촘한 배선 경로를 확인할 때는 브라우저 확대 또는 핀치 확대가 유용합니다.",
        "guidelineTitle": "생성된 YAML은 출발점입니다",
        "guidelineNotice": "생성된 그대로도 작동하지만, 지침으로 참고하여 자신의 하드웨어와 필요에 맞게 조정하세요. 진짜 가치는 ESPHome 관리자의 프로토콜에 있습니다. 노드 접두사와 역할의 서비스 이름 및 필드를 유지하는 모든 ESPHome 기기를 찾아 경보와 동기화하고, 연결을 확인하며, 명령을 RUBISE의 일반 보안 점검을 거쳐 전달합니다. 도움말에 모든 서비스가 나와 있습니다."
      },
      "ui": {
        "actionButtons": "동작 버튼",
        "activeBuzzer": "능동 부저",
        "activeBuzzerSounder": "능동 부저 / 음향 신호",
        "advanced": "고급",
        "advancedPathBoardsNotListed": "위에 나열되지 않은 보드를 위한 고급 경로입니다. 정확한 ESPHome 보드 ID를 입력하세요.",
        "alarmPanelWiringGuide": "경보 패널 배선 가이드",
        "alarmPanelWiringPreview": "경보 패널 배선 미리보기",
        "allListedLevelsEmittedExactly": "나열된 모든 수준은 선택한 그대로 출력됩니다. NONE은 펌웨어 로그를 끄고, DEBUG, VERBOSE, VERY_VERBOSE는 추가로 115200 보드레이트의 UART 시리얼 로깅을 켭니다.",
        "allowedControlledBenchSetupBut": "통제된 테스트에는 허용되지만 강력히 권장하지 않습니다. 대체 액세스 포인트가 켜져 있는 동안에는 범위 안의 누구나 연결할 수 있기 때문입니다.",
        "allowedControlledBenchSetupBut2": "통제된 테스트에는 허용되지만 강력히 권장하지 않습니다.",
        "alwaysRequirePinLocally": "항상 로컬에서 PIN 요구",
        "anyInputCapableGpioChoose": "입력이 가능한 GPIO를 자유롭게 선택하세요. 이 ESP32 핀을 지문 모듈의 TX 접점에 연결합니다.",
        "anyOutputCapableGpioChoose": "출력이 가능한 GPIO를 자유롭게 선택하세요. 이 ESP32 핀을 지문 모듈의 RX 접점에 연결합니다.",
        "apiEncryptionKeyCopied": "API 암호화 키를 복사했습니다.",
        "apiEncryptionKeyGeneratedSave": "API 암호화 키를 생성했습니다. 이 YAML에 유지되도록 모듈을 저장하세요.",
        "apiEncryptionKeyValue": "API 암호화 키 값",
        "apiSecretName": "API 시크릿 이름",
        "arduinoDefaultAlarmPanelCredential": "경보 패널, 자격 증명 리더, 상태 점검 빌드는 기본적으로 Arduino를 사용하지만, 다른 프레임워크를 시험해야 하면 변경할 수 있습니다.",
        "armingRepeatInterval": "경비 설정 반복 간격",
        "assignManagedSensor": "관리 센서 배정",
        "backendStillValidatesEveryCommand": "백엔드는 여전히 모든 명령을 검증합니다. 이 선택은 물리 패널이 로컬에서 확인을 요청하는 시점만 결정합니다.",
        "backlightGpio": "백라이트 GPIO",
        "base64Hint": "ESPHome은 32개의 무작위 바이트로 생성한 base64 값을 요구합니다.",
        "beepDuringArmingCountdown": "경비 설정 카운트다운 중 삐 소리",
        "beepDuringTrigger": "알람 발생 시 삐 소리",
        "beepSensorEvents": "센서 이벤트 시 삐 소리",
        "beepStateChanges": "상태 변경 시 삐 소리",
        "bindEachLed": "각 LED 출력을 관리되는 RUBISE 센서 하나에 배정하세요. 이전의 고정 이름 {{first}}, {{second}} 등을 대체합니다.",
        "blueLed": "파란색 LED",
        "boardIdHint": "ESPHome 보드 ID는 프레임워크와 별도로 선택하세요. 릴레이는 기본적으로 ESP-IDF를 사용하고, 경보 패널, 자격 증명 리더, 상태 점검은 Arduino를 사용합니다.",
        "boardPreset": "보드 프리셋",
        "boardSpiDefaults": "보드 기본 SPI 값 사용",
        "builderGeneratesEsphomeMatrixKeypad": "생성기는 ESPHome의 matrix_keypad와 key_collector로 구성됩니다. 2를 눌렀는데 4가 입력되거나 A를 눌렀는데 *가 입력되면 행과 열이 바뀐 것입니다.",
        "buzzerBeepDuration": "부저 삐 소리 길이",
        "buzzerSignalGpio": "부저 신호 GPIO",
        "buzzerVoltage": "부저 전압",
        "chooseHomeAlarmManagedSensor": "이 LED를 켤 관리 RUBISE 센서를 선택하세요.",
        "clearGpios": "GPIO 지우기",
        "clockFormat": "시계 형식",
        "colorTag": "색상 라벨",
        "columnsFirst": "열 먼저",
        "columnsFirst2": "열 먼저",
        "commandFeedbackWakeDuration": "명령 후 대기 유지 시간",
        "commonAnodeShownFourthLed": "공통 애노드는 LED의 네 번째 핀으로만 표시됩니다. 전원 배선과 공통선은 의도적으로 그리지 않습니다.",
        "commonCathodeShownFourthLed": "공통 캐소드는 LED의 네 번째 핀으로만 표시됩니다. 접지 배선과 공통선은 의도적으로 그리지 않습니다.",
        "compactDashboardLayoutEnabledLarger": "센서 그룹이 크면 패널의 간결한 배치가 활성화됩니다.",
        "connectPn532Sck": "PN532 모듈의 SCK에 연결합니다.",
        "connectorOrder": "커넥터 순서",
        "connectorOrderCurrently": "현재 커넥터 순서는 {{order}}입니다.",
        "connectorOrderPreviewNote": "커넥터 순서: {{order}} · 미리보기는 생성기에서 현재 선택한 GPIO를 사용합니다.",
        "connectorShort": "커넥터: {{order}}",
        "controlsSmallClockShownGenerated": "생성된 경보 패널 화면에 표시되는 작은 시계를 제어합니다.",
        "copied": "복사했습니다!",
        "copy": "복사",
        "copyFailedSelectTextCopy": "복사하지 못했습니다. 텍스트를 선택해 직접 복사하세요.",
        "credentialOutput": "자격 증명 출력",
        "credentials": "자격 증명",
        "currentlyDisabled": "현재 사용 중지됨",
        "customBoardHasNoKnown": "이 사용자 지정 보드에는 알려진 기본 SPI 값이 없습니다. 버스 핀 세 개를 모두 선택하세요.",
        "customSpiStored": "사용자 지정 SPI 버스 핀은 이 패널의 정의에 저장됩니다.",
        "dedicatedPn532ChipSelectPin": "PN532 전용 칩 선택(chip select) 핀입니다.",
        "defaultBackendBehaviorRequiresPin": "RUBISE에서 달리 설정하지 않는 한, 백엔드는 기본적으로 경비 해제에 PIN을 요구합니다.",
        "defaultOneBeepPerSecond": "기본적으로 패널이 대기하거나 경비를 설정하는 동안 초당 한 번 삐 소리가 납니다.",
        "defaultPathLowCurrentActive": "3.3 V GPIO로 직접 구동할 수 있는 저전력 능동 부저의 기본 경로입니다.",
        "definitionValidationFoundIssues": "정의 검증에서 문제가 발견되었습니다.",
        "definitionValidationPassed": "정의 검증을 통과했습니다.",
        "deviceSlug": "기기 약칭",
        "disabled": "사용 중지됨",
        "disabledBecauseSetupApOpen": "설정 액세스 포인트가 열려 있어 사용 중지되었습니다.",
        "discreteLedCount": "개별 LED 수",
        "display": "디스플레이",
        "displayBacklight": "디스플레이 백라이트",
        "displayDisabled": "디스플레이 사용 중지됨",
        "displayI2cAddress": "디스플레이 I2C 주소",
        "displayPreset": "디스플레이 프리셋",
        "displayReset": "디스플레이 리셋",
        "displayUpdateInterval": "디스플레이 새로 고침 간격",
        "displayedHomeAssistantUsedFallback": "Home Assistant에 표시되며 대체 설정 액세스 포인트의 이름으로 사용됩니다.",
        "displayedHomeAssistantUsedSetup": "Home Assistant에 표시되며 설정 액세스 포인트의 라벨로 사용됩니다.",
        "eachLedSlotBindsOne": "각 LED 위치는 관리 센서 하나에 배정됩니다. 여러 LED를 동시에 켤 수 있습니다.",
        "editMs": "밀리초 단위로 편집",
        "editSeconds": "초 단위로 편집",
        "effectiveMatrixMapping": "실제 매트릭스 매핑",
        "enableActiveBuzzerSounder": "능동 부저 / 음향 신호 사용",
        "enableAs608GrowFingerprintReader": "AS608 / Grow 지문 리더 사용",
        "enableMatrixKeypad": "매트릭스 키패드 사용",
        "enablePhysicalActionButtons": "물리 동작 버튼 사용",
        "enablePn532NfcReaderSpi": "PN532 NFC 리더(SPI) 사용",
        "enabledDefaultPanelSoundsAlive": "알람이 발생할 때 패널 소리가 들리도록 기본적으로 사용 설정됩니다.",
        "enabledLedChannels": "사용 설정된 LED 채널",
        "enablesDetailedFingerprintComponentMessages": "로그 수준이 DEBUG 이상일 때 지문 구성 요소의 상세 메시지를 켭니다. 선택한 로그 수준이 여전히 우선하며, 리더가 GPIO1/GPIO3을 사용하면 두 핀은 예약 상태로 유지됩니다.",
        "encryptedApiKeyEsphome2026": "API 키로 암호화됨(ESPHome 2026.9 이상)",
        "esp32ControllerOutputPn532Mosi": "ESP32 컨트롤러에서 PN532 모듈의 MOSI로 가는 출력입니다.",
        "espIdfDefaultRelayBuilds": "릴레이 빌드는 기본적으로 ESP-IDF를 사용합니다.",
        "espIdfDefaultsCanVery": "ESP-IDF 기본값은 한계에 가까운 OLED 배선에는 너무 짧을 수 있습니다. 디스플레이가 NACK로 응답하거나 가끔 오류를 보고하면 10 ms 또는 13 ms를 사용하세요.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API 암호화에는 정확히 32개의 무작위 바이트로 생성한 base64가 필요합니다.",
        "esphomeDefault50khz": "ESPHome 기본값(50 kHz)",
        "esphomeDeviceBuilderOlderThan": "ESPHome Device Builder가 2026.9보다 오래되어 OTA 암호화를 지원하지 않을 때만 사용하세요. 비밀번호로 업데이트를 인증하지만 펌웨어는 암호화되지 않은 채 전송되며, ESPHome 2026.9 이상은 이것이 플래시 메모리와 RAM을 낭비한다고 경고합니다. 이미 암호화된 펌웨어를 실행 중인 기기는 이 모드에서 2026.9 이상 빌더로 설치(또는 USB로 기록)해야 오래된 빌더가 업데이트할 수 있습니다.",
        "esphomeFrameworkDefault": "ESPHome / 프레임워크 기본값",
        "esphomeManagerCompatibility": "ESPHome Manager 호환성",
        "esphomeNodeNameHaService": "ESPHome 노드 이름입니다. HA 서비스 접두사는 하이픈 대신 밑줄을 사용합니다.",
        "esphomeNodeNameKeepLowercase": "ESPHome 노드 이름입니다. 소문자와 하이픈으로 작성하세요.",
        "esphomeNodeNameLowercaseLetters": "ESPHome 노드 이름입니다. 소문자, 숫자, 하이픈을 사용하세요.",
        "esphomeReportsDisplayCommunicationFailed": "ESPHome이 디스플레이 통신 실패를 보고하면 기본값 또는 50 kHz로 시작하고, I2C 스캔 로그에서 주소를 확인한 뒤 SDA/SCL 배선과 풀업 저항을 점검하세요.",
        "esphomeSecretsYamlReferences": "ESPHome secrets.yaml 참조 사용",
        "expandPreview": "미리보기 확장",
        "expandTimingLedBehaviorControls": "LED 타이밍과 동작 제어를 보려면 펼치세요. 일반적인 배선이 한눈에 보이도록 기본적으로 숨겨져 있습니다.",
        "expandedViewDisplayBusPer": "디스플레이 버스와 센서별 LED 출력의 확장 보기입니다.",
        "expandedViewEsp32RelayBoard": "ESP32 릴레이와 RF 수신기 배선의 확장 보기입니다.",
        "expandedViewKeypadDisplayLeds": "키패드, 디스플레이, LED, 부저, 선택 모듈 배선의 확장 보기입니다.",
        "fingerprintReader": "지문 리더",
        "fingerprintSensing": "지문 감지",
        "fingerprintStartupDiagnostics": "시작 시 지문 진단",
        "fingerprintUartBaudRate": "지문 리더 UART 보드레이트",
        "fingerprintWorkflow": "지문 흐름 \"{{action}}\"을(를) 열었습니다. 설치하기 전에 생성된 펌웨어를 검토하세요.",
        "fingerprintWorkflowStage": "{{stage}} 단계의 지문 흐름 \"{{action}}\"을(를) 열었습니다. 강조 표시된 펌웨어 단계를 검토하고 다운로드하여 설치하세요.",
        "firmwareUpdatesApiEncryptionKey": "펌웨어 업데이트는 API 암호화 키를 사용하므로 전송이 암호화되며 별도의 OTA 비밀번호가 필요하지 않습니다. ESPHome Device Builder 2026.9 이상이 필요합니다. 기기가 2026.9보다 오래된 ESPHome으로 빌드한 펌웨어를 아직 실행 중이면 빌더가 암호화된 업데이트를 보내지 않습니다. 2026.9 이상 빌더에서 이전 모드로 한 번 설치한 뒤 일반 모드로 돌아가세요.",
        "firstKeypadWiresInterpretedColumns": "키패드의 앞쪽 선은 열로, 나머지는 행으로 읽습니다.",
        "firstKeypadWiresInterpretedRows": "키패드의 앞쪽 선은 행으로, 나머지는 열로 읽습니다.",
        "followRubiseBackendPolicy": "RUBISE 백엔드 정책 따르기",
        "framework": "프레임워크",
        "friendlyDeviceName": "기기 표시 이름",
        "future": "향후",
        "generatedPanelServicesMatchAlarm": "생성된 패널 서비스는 alarm_panel 역할과 일치합니다: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, 그리고 송신하는 arm/disarm/keypad_intent 호출입니다. 경보 패널은 MQTT가 아니라 Home Assistant의 ESPHome API 서비스를 사용합니다.",
        "generatedServicesMatchCredentialReader": "생성된 서비스는 credential_reader 역할과 일치합니다: 표준 입력 credential_scan 및 관련된 리더 피드백, 등록, 식별, 상태 서비스입니다. 이 기기는 경비 설정이나 해제 명령을 게시하지 않으며, 자격 증명을 로컬에서 승인하지도 않습니다.",
        "generationBlockedValidation": "검증에 의해 생성이 차단되었습니다.",
        "genericSensorType": "일반",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4는 일반적인 ESP32 릴레이 빌드의 권장 기본값입니다. GPIO39보다 큰 핀은 계획용으로 표시되지만 ESP32 검증에서 차단됩니다.",
        "gpioAssignments": "GPIO 배정",
        "gpioNumber": "GPIO 번호",
        "greenLed": "초록색 LED",
        "ground3v3OtherCommonReturn": "배선을 읽기 쉽게 유지하려고 접지, 3V3 및 기타 공통 복귀선은 의도적으로 생략했습니다.",
        "groundReturnShownPinoutRouted": "접지/복귀선은 핀 배치에만 표시됩니다. 배선 미리보기는 신호 경로만 그립니다.",
        "howLongDisplayStaysAwake": "상태 변경이나 재연결 후 디스플레이가 켜진 채 유지되는 시간입니다.",
        "howLongEachSensorLed": "활동 후 각 센서 LED가 켜져 있는 시간입니다.",
        "howLongPairingSuccessDuplicate": "페어링 성공, 중복, 실패 메시지가 표시되는 시간입니다.",
        "howLongSensorActivityStays": "센서 활동이 화면에 표시되는 시간입니다.",
        "howLongStartupScreenStays": "전원을 켠 후 환영 화면이 표시되는 시간입니다.",
        "howLongStartupStatusLed": "전원을 켠 후 환영 상태와 LED 자가 점검이 유지되는 시간입니다.",
        "howManyPerSensorLeds": "이 패널이 센서당 제어할 LED 수입니다.",
        "i2cAddress": "I2C 주소",
        "i2cBusSpeed": "I2C 버스 속도",
        "i2cDisplayHeader": "I2C 디스플레이 헤더",
        "i2cTimeout": "I2C 타임아웃",
        "inputFeedbackWakeDuration": "입력 후 대기 유지 시간",
        "integratedHomeAlarmRfBridge": "내장 RUBISE RF Bridge",
        "keep0DoNotWant": "하트비트 트래픽이 패널 디스플레이를 깨우지 않게 하려면 0으로 두세요.",
        "keypad": "키패드",
        "keypadConnectorStatus": "키패드 커넥터 순서를 {{order}}(으)로 설정했습니다. 실제 행: {{rows}}. 실제 열: {{columns}}.",
        "keypadDisabled": "키패드 사용 중지됨",
        "keypadRecommendedDefaults": "권장 기본값: A = 경비 설정(재택), B = 경비 설정(외출), C = 입력 지우기, D = 경비 해제. # 키로 경비 해제를 확인하고 * 키로 입력한 PIN을 지울 수 있습니다.",
        "keypadSize": "키패드 크기",
        "keypadTransposedHint": "키가 서로 바뀐 것처럼 보이면 각 핀을 직접 다시 쓰는 대신 위의 커넥터 순서 스위치를 바꾸세요.",
        "keypadWithSize": "{{size}} 키패드",
        "label": "라벨",
        "ledCommandDuration": "명령 시 LED 점등 시간",
        "ledCommandFeedback": "명령 확인 LED",
        "ledDuringPairing": "페어링 LED",
        "ledHeartbeatDuration": "하트비트 시 LED 점등 시간",
        "ledHoldDuration": "LED 유지 시간",
        "ledPairingResult": "페어링 결과 LED",
        "ledSelfTestDuration": "LED 자가 점검 시간",
        "ledSensorEventDuration": "센서 이벤트 시 LED 점등 시간",
        "ledSensorEvents": "센서 이벤트 LED",
        "ledSlotCount": "LED 위치 수",
        "ledStartupSelfTest": "시작 시 LED 자가 점검",
        "ledStateHeartbeat": "상태 하트비트 LED",
        "ledStateUpdates": "상태 업데이트 LED",
        "ledTriggeredAlarm": "알람 발생 LED",
        "ledType": "LED 유형",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "이전 OTA 비밀번호(2026.9보다 오래된 ESPHome Device Builder)",
        "lengthEachOffBeepPulse": "각 삐 소리의 길이입니다.",
        "loggerLevel": "로그 수준",
        "lowCurrent33vActive": "3.3 V 저전력 능동 부저는 ESP32 GPIO로 직접 구동할 수 있는 경우가 많지만, 먼저 전류 소모를 확인하세요.",
        "lowerValuesMakeKeypadPresses": "값이 낮을수록 키 입력이 화면에 더 빨리 나타나지만 다시 그리는 횟수가 늘어납니다.",
        "lowerValuesRedrawOledMore": "값이 낮을수록 OLED를 더 자주 다시 그려 변화를 더 빨리 반영합니다.",
        "managedSensor": "관리 센서",
        "managedSensorLabelsComeHome": "관리 센서 라벨은 RUBISE에서 가져옵니다. 신호 경로를 읽기 쉽게 하려고 전원과 접지는 생략했습니다.",
        "managedSensorLedMap": "관리 센서 LED 맵",
        "manualBoardId": "수동 보드 ID",
        "mapsOneGpioOutputOne": "GPIO 출력을 관리 센서의 활동 표시기에 배정하세요.",
        "matrixColumns": "열: {{pins}}",
        "matrixRows": "행: {{pins}}",
        "milliseconds": "밀리초",
        "moduleDuplicated": "모듈을 복제했습니다.",
        "moduleSaved": "모듈을 저장했습니다.",
        "mostGrowCompatibleReaders57600": "Grow 호환 리더 대부분은 57600을 사용합니다. 리더 설명서에 다른 속도가 명시된 경우에만 변경하세요.",
        "mostSmallOleds0x3cTry": "작은 OLED 대부분은 0x3C를 사용합니다. 패널이 응답하지 않으면 0x3D를 시도하세요.",
        "mustLeast8CharactersUsed": "사용하는 경우 8자 이상이어야 합니다.",
        "n100khzStandardMode": "100 kHz – 표준 모드",
        "n10khzConservativeOledDefault": "10 kHz – OLED용 보수적 값",
        "n10khzTroubleshootingLongWires": "10 kHz – 문제 해결 / 긴 배선",
        "n10msRecommendedEspIdfOled": "10 ms – ESP-IDF OLED 문제 해결에 권장",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF 최대값",
        "n1Led": "LED 1개",
        "n2Leds": "LED 2개",
        "n33vActiveBuzzer": "3.3 V 능동 부저",
        "n33vActiveBuzzerDirect": "3.3 V 능동 부저 · 저전류에서는 GPIO 직접 구동 가능",
        "n3Leds": "LED 3개",
        "n3x3KeypadsCanCollectDigits": "3x3 키패드는 숫자 1–9만 입력할 수 있습니다. 경비 설정과 해제 명령용으로 동작 버튼을 추가하세요.",
        "n433MhzRfReceiver": "433 MHz RF 수신기",
        "n50khzConservative": "50 kHz – 보수적",
        "n50khzModerate": "50 kHz – 중간",
        "n50msArduinoStyleForgivingTimeout": "50 ms – 여유 있는 Arduino 방식 타임아웃",
        "n5vActiveBuzzer": "5 V 능동 부저",
        "n5vActiveBuzzerDriverTransistor": "5 V 능동 부저 · 드라이버 또는 트랜지스터 필요",
        "n5vActiveBuzzersShouldDriven": "5 V 능동 부저는 ESP32 핀에서 직접 구동하지 말고 트랜지스터나 구동 단계를 거쳐 구동해야 합니다.",
        "noBoardSelected": "선택된 보드 없음",
        "noManagedSensorsAvailableYet": "사용할 수 있는 관리 센서가 아직 없습니다. 먼저 센서/기기 영역에서 추가한 뒤 여기로 돌아와 LED 위치에 배정하세요.",
        "noOutgoingServices": "송신 서비스 없음",
        "noTagGeneric": "라벨 없음 / 일반",
        "none": "없음",
        "normalizedEsphome": "ESPHome에서 정규화됨",
        "notUsed": "사용 안 함",
        "offDefaultBecauseStateChanges": "상태 변경은 보통 화면에 이미 보이므로 기본적으로 꺼져 있습니다.",
        "offDefaultKeepNormalActivity": "일상적인 활동이 조용하게 유지되도록 기본적으로 꺼져 있습니다.",
        "oledDisplay": "OLED 디스플레이",
        "oneTwoThreeChannelsDepending": "실제로 배선한 LED 색상 수에 따라 채널을 1개, 2개 또는 3개 사용하세요.",
        "openSectionTuneDisplayWording": "이 섹션을 열면 시작, 센서 이벤트, 알람 오버레이, 페어링 때의 디스플레이 문구를 편집할 수 있습니다.",
        "openSectionTuneTextPrinted": "이 섹션을 열면 패널 화면에 표시되는 문구를 편집할 수 있습니다. 아래 각 그룹은 패널 동작의 서로 다른 순간을 제어합니다.",
        "openSetupApWithoutPassword": "비밀번호 없이 설정 액세스 포인트 열기",
        "optionalBacklightControlTftPresets": "TFT 프리셋용 선택적 백라이트 제어입니다.",
        "optionalConnectReaderPinExplicitly": "선택 사항입니다. 리더에서 WAKEUP, TOUCH 또는 손가락 감지로 명시된 핀에만 연결하고, 그렇지 않으면 비워 두세요.",
        "optionalModules": "선택 모듈",
        "optionalOledsRequiredSomeTft": "OLED에는 선택 사항이며 일부 TFT 프리셋에는 필요합니다.",
        "optionalResetLineDisplaysExpose": "리셋 선이 있는 디스플레이를 위한 선택적 리셋 선입니다.",
        "optionalTftBacklightControl": "선택적 TFT 백라이트 제어입니다.",
        "otaPasswordValue": "OTA 비밀번호 값",
        "otaSecretName": "OTA 시크릿 이름",
        "otaUpdateSecurity": "OTA 업데이트 보안",
        "outputStaysConfiguredHoldTime": "배정된 센서가 활동을 보고하면 이 출력은 설정한 유지 시간 동안 활성 상태로 유지됩니다.",
        "pairingResultWakeDuration": "페어링 결과 후 대기 유지 시간",
        "pathDesignedActiveBuzzersBuilt": "이 경로는 발진기가 내장된 능동 부저용입니다. ESP32는 알람 삐 소리를 만들기 위해 부저를 켜고 끌 뿐입니다.",
        "pinMaxLength": "PIN 최대 길이",
        "pinPolicyArming": "경비 설정 PIN 정책",
        "pinPolicyDisarming": "경비 해제 PIN 정책",
        "pinoutPreview13Discrete": "개별 LED 1~3개의 핀 배치 미리보기",
        "pinsColumnsThenRows": "핀 1–{{count}}은(는) 열로, 이어서 핀 {{start}}–{{end}}은(는) 행으로 읽습니다.",
        "pinsRowsThenColumns": "핀 1–{{count}}은(는) 행으로, 이어서 핀 {{start}}–{{end}}은(는) 열로 읽습니다.",
        "pn532Cs": "PN532 모듈 CS",
        "pn532GndGround": "PN532 모듈 GND -> 접지",
        "pn532OutputEsp32ControllerInput": "PN532 출력에서 ESP32 컨트롤러 입력으로.",
        "pn532SpiClock": "PN532 모듈 SPI 클록",
        "pn532SpiWiring": "PN532 모듈 SPI 배선",
        "pn532Vcc3v3VerifyBoard": "PN532 모듈 VCC -> 3V3(사용 중인 보드를 확인하세요)",
        "presetsLimitedVerifiedEsphomeDriver": "프리셋은 일반 상품명이 아니라 검증된 ESPHome 드라이버와 버스 조합으로 제한됩니다.",
        "previewShowsCurrentDisplayBus": "미리보기는 현재 디스플레이 버스 배선과 관리되는 RUBISE 센서에 배정된 LED 위치 맵을 보여 줍니다.",
        "previewShowsPhysicalReceiverWiring": "미리보기는 수신기의 물리 배선만 보여 줍니다.",
        "quickVisualCheckBeforeSaving": "저장하거나 기록하기 전의 빠른 시각 점검입니다. 현재 핀 계획, 커넥터 순서, 선택 모듈을 보여 줍니다.",
        "rc522GndGround": "RC522 모듈 GND -> 접지",
        "rc522ResetNotConnected": "RC522 모듈 RESET -> 연결 안 함",
        "rc522Vcc3v3": "RC522 모듈 VCC -> 3V3 전용",
        "readsIso14443NfcTags": "ISO 14443-A NFC 태그를 읽고 각 UID를 RUBISE 자격 증명 관리자에게 보냅니다.",
        "recommendedAlternativeRc522Rc522Pn532": "RC522의 권장 대안입니다. 하나의 패널 정의에서 RC522와 PN532는 함께 사용할 수 없습니다.",
        "recommendedDefaultGpio4DataCommon": "권장 기본값: 일반적인 ESP32 릴레이 빌드에서는 DATA에 GPIO4를 사용하세요. 미리보기는 생성기의 현재 선택을 따릅니다.",
        "recommendedGpios": "권장 GPIO 사용",
        "recommendedGpiosMirrorKnownGood": "권장 GPIO는 이전 컨트롤러의 검증된 배치와 일치합니다. 배선이 다르면 조정하세요.",
        "recommendedGpiosPreselectedWorkingBaseline": "권장 GPIO는 동작하는 기준으로 미리 선택되어 있습니다. 배선에 맞게 원하는 항목을 바꾸세요.",
        "recommendedHomeAssistantAllowsAction": "권장합니다. Home Assistant가 PIN 없는 동작을 허용하면, 우발적 실행을 막기 위해 전송 전에 #를 누르도록 요구하세요.",
        "redLed": "빨간색 LED",
        "relayConnectionCaption": "미리보기는 수신기의 물리 연결만 보여 줍니다: DATA -> {{pin}}, 그리고 3V3와 GND.",
        "relayManagerCompat": "생성된 릴레이 버스트는 {{burst}}을(를) 통해 전송되고, 노드는 {{ping}}을(를) 통해 보고하며, 릴레이는 관리자 주도의 동기화를 위해 {{outgoing}}을(를) 제공합니다. 현재 릴레이 역할 프로필: 수신 {{incoming}}.",
        "relayV3SendsRawRf": "릴레이는 내장 RF Bridge의 관리 경로로 원시 RF 버스트를 보냅니다.",
        "relayV3WorkflowOpenedRegenerate": "기기의 파일이 열려 있습니다. 다시 생성하고 확인한 다음 직접 기기에 플래시하세요.",
        "relayWiringGuide": "릴레이 배선 가이드",
        "relayWiringPreview": "릴레이 배선 미리보기",
        "requireConfirmationPinFreeActions": "PIN 없는 동작에 확인 요구",
        "resolvedSpiBus": "SPI 버스 확인됨: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "수신된 RF 버스트",
        "rfBurstTarget": "RF 버스트 대상",
        "rfReceiverGpio": "RF 수신기 GPIO",
        "routingLegend": "배선 범례",
        "rowsFirst": "행 먼저",
        "rowsFirst2": "행 먼저",
        "rubisePanelSetting": "RUBISE 패널 설정 사용",
        "saveBeforeGenerating": "바뀐 매핑을 내보내려면 YAML을 생성하기 전에 모듈을 저장하세요.",
        "savedModuleUsedOptionalSecrets": "이 모듈과 함께 저장되며 선택적 secrets.yaml 미리보기에 사용됩니다.",
        "savedModuleWrittenDirectlyMain": "이 모듈과 함께 저장되며 메인 YAML에 직접 기록됩니다.",
        "screenText": "화면 문구",
        "seconds": "초",
        "secretsModeExplainer": "secrets.yaml 모드는 기기의 메인 YAML을 깔끔하게 유지하고 ESPHome secrets.yaml에 저장된 이름을 참조합니다. 단순 모드는 실제 키와 비밀번호 값을 생성된 YAML에 직접 기록합니다.",
        "secretsModeKeepsMainYaml": "시크릿 모드는 메인 YAML을 깔끔하게 유지하며 해당하는 secrets.yaml 미리보기를 생성할 수 있습니다. 단순 모드는 민감한 값을 기기 YAML에 직접 기록합니다.",
        "secretsYamlKeyFallbackProvisioning": "대체 설정 액세스 포인트 비밀번호에 쓰는 secrets.yaml 키입니다. ESPHome/WPA 비밀번호는 8자 이상이어야 합니다.",
        "secretsYamlKeyUsedEsphome": "ESPHome이 API 암호화에 사용하는 secrets.yaml 키입니다.",
        "secretsYamlKeyUsedLegacy": "이전 ESPHome OTA 비밀번호에 사용하는 secrets.yaml 키입니다.",
        "selectGpio": "GPIO 선택",
        "selectManagedSensor": "관리 센서 선택",
        "sendWithoutPin": "PIN 없이 보내기",
        "sensorEventRepeatInterval": "센서 이벤트 반복 간격",
        "sensorEventWakeDuration": "센서 이벤트당 대기 유지 시간",
        "sensorLeds": "센서 LED",
        "sensorOfType": "{{type}} 유형 센서",
        "sensorWakeDuration": "센서당 대기 유지 시간",
        "sentUpstreamHomeAlarm": "RUBISE로 전송됨",
        "setHardwareSwitchesJumpersSpi": "전원을 켜기 전에 하드웨어 스위치/점퍼를 SPI 모드로 바꾸세요",
        "setPn532BoardSwitchesJumpers": "전원을 켜기 전에 PN532 보드의 스위치나 점퍼를 SPI 모드로 바꾸세요. 사용 중인 모듈에 인쇄된 전압 요구 사항을 따르세요.",
        "setupApPasswordValue": "설정 액세스 포인트 비밀번호 값",
        "setupApSecretName": "설정 액세스 포인트 시크릿 이름",
        "setupApSecurity": "설정 액세스 포인트 보안",
        "shownHomeAssistantUsedSetup": "Home Assistant에 표시되며 설정 액세스 포인트의 이름으로 사용됩니다.",
        "showsTimeAlarmStateMost": "관리 센서의 시간, 알람 상태, 마지막 활동을 보여 줍니다.",
        "signalFlow": "신호 흐름",
        "singleColumnLayoutShownSmaller": "센서 그룹이 작으면 한 열 배치가 표시됩니다.",
        "singleLedsShownStandardTwo": "개별 LED는 표준 2핀 부품으로 표시됩니다. 전원과 공통 복귀선은 핀 배치에만 나타나고 그리지 않습니다.",
        "spiDisplayHeader": "SPI 디스플레이 헤더",
        "startupMessageDuration": "환영 메시지 표시 시간",
        "startupScreenDuration": "환영 화면 표시 시간",
        "stateChangeRepeatInterval": "상태 변경 반복 간격",
        "stateCheckerCaption": "상태 점검은 각 LED 위치를 관리되는 RUBISE 센서에 배정하므로, 기기의 패널이 고정 이름이 아니라 실제 센서 관리자 ID를 반영합니다.",
        "stateCheckerReusesVerifiedDisplay": "상태 점검은 경보 패널의 검증된 디스플레이 프리셋 목록을 재사용하지만, 여기서는 디스플레이와 출력 기능만 생성합니다.",
        "stateCheckerUsesManagedSensor": "상태 점검은 RUBISE 관리 센서 ID를 사용합니다. sensor_1, sensor_2 등을 직접 쓰는 대신 이 생성기에서 센서를 배정하세요.",
        "stateCheckerWiringGuide": "상태 점검 배선 가이드",
        "stateCheckerWiringPreview": "상태 점검 배선 미리보기",
        "stateHeartbeatWakeDuration": "상태 하트비트당 대기 유지 시간",
        "stateUpdateWakeDuration": "상태 업데이트당 대기 유지 시간",
        "stateWakeDuration": "상태당 대기 유지 시간",
        "switchBetweenSecondsMillisecondsEditing": "디스플레이와 LED 타이밍을 편집할 때 초와 밀리초를 전환하세요.",
        "taggedBlue": "파란색으로 지정됨",
        "taggedGreen": "초록색으로 지정됨",
        "taggedRed": "빨간색으로 지정됨",
        "theseLabelsFeedStraightGenerated": "이 라벨은 생성된 디스플레이 람다에 직접 들어가므로, 내보낸 뒤 YAML을 직접 편집하지 않고도 패널 문구를 바꿀 수 있습니다.",
        "theseLabelsFeedStraightGenerated2": "이 라벨은 생성된 상태 점검 디스플레이 람다에 직접 들어가므로, 내보낸 뒤 YAML을 직접 편집하지 않고도 패널 문구를 사용자 지정할 수 있습니다.",
        "timingEditorUnits": "타이밍 편집기 단위",
        "timingValuesStoredMillisecondsCan": "타이밍은 밀리초로 저장됩니다. 여기서는 초 또는 원시 밀리초로 편집할 수 있습니다.",
        "timingsOptionalDisplayWordingState": "상태 점검 패널용 선택적 디스플레이 타이밍과 문구입니다.",
        "transistorDriverStage5vActive": "5 V 능동 부저에는 트랜지스터나 구동 단계를 사용하세요. 생성기는 같은 GPIO 로직을 유지하지만 하드웨어 경로는 분리되어야 합니다.",
        "triggerRepeatInterval": "알람 발생 반복 간격",
        "triggeredWakeDuration": "알람 발생 시 대기 유지 시간",
        "uartLinesCrossEsp32Tx": "UART 선은 교차합니다: ESP32 TX → 리더 RX, 리더 TX → ESP32 RX. 접지를 공유하고, 사용하는 리더 모델이 요구하는 전압을 사용하세요.",
        "unassigned": "배정되지 않음",
        "upThreeSeparateSingleColor": "독립된 단색 LED를 최대 3개까지 사용하세요. 빨강, 초록, 파랑으로 지정하면 별도의 RGB 표시기처럼 동작합니다.",
        "usedGenerateOptionalSecretsYaml": "선택적 secrets.yaml 미리보기를 생성하는 데 사용됩니다. 입력하는 경우 8자 이상이어야 합니다.",
        "usedGenerateOptionalSecretsYaml2": "선택적 secrets.yaml 미리보기를 생성하는 데 사용됩니다.",
        "usedOledDisplayBus": "OLED 디스플레이 버스에 사용됩니다.",
        "useful3x3KeypadsPanelsDedicated": "3x3 키패드나 전용 재택/외출/경비 해제 버튼이 있는 패널에 유용합니다.",
        "usesEsphomeFingerprintGrowOver": "UART를 통한 ESPHome의 fingerprint_grow를 사용합니다. 등록과 검증은 자격 증명 관리자가 중앙에서 처리합니다.",
        "vcc3v3GndGroundIrq": "VCC: 3V3 전용 · GND: 접지 · IRQ: 연결 안 함",
        "visualGuideDisplayBusSensor": "디스플레이 버스와 현재 생성기에서 배정된 센서 LED 출력의 시각 가이드입니다.",
        "visualGuideEsp32RelayBoard": "ESP32 릴레이와 RF 수신기 배선의 시각 가이드입니다.",
        "wakeDisplayShowState": "디스플레이 깨우기 / 상태 표시",
        "wiringBoardPins": "보드의 핀",
        "wiringBoardPinsHelp": "보드 양쪽 가장자리의 핀을 세어 같은 개수를 여기서 선택하세요.",
        "wiringBuiltInScreen": "보드에 내장되어 있어 연결할 것이 없습니다.",
        "wiringChoiceCaution": "{{net}}, ESP32 자체도 사용",
        "wiringChoiceSwap": "{{net}}, {{pin}} 자리와 교환",
        "wiringChoosePin": "핀 선택",
        "wiringClear": "체크 지우기",
        "wiringFit": "창에 맞추기",
        "wiringFixAll": "모두 수정",
        "wiringFixMove": "{{pins}}(으)로 이동",
        "wiringFixScreen": "이 핀 사용",
        "wiringFixUse": "{{pins}} 사용",
        "wiringGenericBoard": "RUBISE는 이 보드의 핀 위치를 알지 못하므로 사용 중인 핀만 표시합니다. 보드에 인쇄된 이름을 기준으로 하세요.",
        "wiringIntro": "전선, 핀, 부품을 가리키면 연결을 따라갈 수 있습니다. 연결을 마칠 때마다 체크하세요.",
        "wiringIssueBoot": "ESP32는 시작할 때 다음 핀도 확인합니다: {{pins}}. 모두 연결한 상태에서 보드가 시작되지 않으면 그중 하나를 다른 핀으로 옮기세요.",
        "wiringIssueBuiltIn": "이 보드의 화면은 정해진 핀에 연결되어 있으므로 설정이 일치해야 합니다: {{pins}}.",
        "wiringIssueConflict": "{{pin}}: 두 번 이상 사용되었습니다({{parts}}).",
        "wiringIssueConsole": "USB 연결도 다음 핀을 사용합니다: {{pins}}. 여기에 무언가 연결되어 있으면 USB 업로드가 실패할 수 있습니다.",
        "wiringIssueFlash": "{{pin}}: ESP32 자체 메모리가 쓰는 핀이라 사용할 수 없습니다.",
        "wiringIssueInputOnly": "{{pin}}: 신호를 읽기만 하는 핀이라 다음을 구동할 수 없습니다: {{parts}}.",
        "wiringIssueMissing": "{{pin}}: 아직 핀이 없습니다.",
        "wiringIssueNoPull": "{{pin}}에는 ESP32 내부 풀 저항이 없으므로 {{parts}}에 저항을 직접 추가해야 합니다.",
        "wiringIssueNotOnBoard": "{{pin}}: 이 보드에 없는 핀입니다.",
        "wiringIssueOctal": "추가 메모리가 있는 보드(모듈 이름이 R8 또는 R16으로 끝남)는 다음 핀을 메모리에 사용합니다: {{pins}}. 여기에 연결하기 전에 보드를 확인하세요.",
        "wiringMove": "{{pin}}: 현재 {{net}}에 있습니다. 옮기려면 켜진 핀을 선택하세요. 초록색 핀은 비어 있습니다. 주황색 핀은 다른 전선이 사용 중이라 서로 자리를 바꾸거나, ESP32에서 다른 역할도 합니다.",
        "wiringMoveMissing": "{{pin}}: 아직 핀이 없습니다. 켜진 핀 중 하나를 선택하세요.",
        "wiringMoveNone": "이 보드에는 {{pin}}에 맞는 다른 핀이 없습니다.",
        "wiringMoveTo": "옮길 핀",
        "wiringNeedBaseResistor": "1 kΩ 저항, 트랜지스터용",
        "wiringNeedBreadboard": "브레드보드 또는 납땜용 기판",
        "wiringNeedButton": "누름 버튼",
        "wiringNeedBuzzer3": "능동 부저, 3.3 V",
        "wiringNeedBuzzer5": "능동 부저, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω 저항, LED용",
        "wiringNeedPullResistor": "10 kΩ 저항, 내부 저항이 없는 핀용",
        "wiringNeedRgbAnode": "RGB LED, 공통 애노드",
        "wiringNeedRgbCathode": "RGB LED, 공통 캐소드",
        "wiringNeedTransistor": "NPN 트랜지스터(예: BC547 또는 2N2222)",
        "wiringNeedUsb": "전원뿐 아니라 데이터도 전송하는 USB 케이블",
        "wiringNeedWires": "점퍼선, 몇 개 더 여유 있게",
        "wiringNeeds": "필요한 것",
        "wiringNoFreePin": "남은 핀이 없습니다. 부품 하나를 끄거나 핀이 더 많은 보드를 사용하세요.",
        "wiringNotConnected": "연결 안 됨",
        "wiringPinCount": "{{count}}핀",
        "wiringPlaceLeft": "보드 왼쪽 가장자리, 안테나 쪽에서 {{hole}}번째 핀",
        "wiringPlaceLeftInner": "왼쪽 안쪽 줄, 안테나 쪽에서 {{hole}}번째 핀",
        "wiringPlaceRight": "보드 오른쪽 가장자리, 안테나 쪽에서 {{hole}}번째 핀",
        "wiringPlaceRightInner": "오른쪽 안쪽 줄, 안테나 쪽에서 {{hole}}번째 핀",
        "wiringPreview": "배선 미리보기",
        "wiringPrint": "인쇄",
        "wiringPrintCheck": "연결하기 전에 확인하세요",
        "wiringPrintPart": "부품",
        "wiringPrintPin": "부품의 핀",
        "wiringPrintPlace": "위치",
        "wiringPrintProblems": "연결하기 전에 다음 문제를 해결하세요",
        "wiringPrintTarget": "연결할 곳",
        "wiringPrintWires": "연결",
        "wiringProgress": "{{total}}개 중 {{done}}개 연결됨",
        "wiringRail": "{{net}} 라인",
        "wiringRailHint": "전원 라인은 브레드보드의 긴 한 줄이나 작은 단자대입니다. 보드에서 나온 전선 하나가 전원을 공급하고, {{net}} 연결이 필요한 부품은 모두 여기에 연결합니다.",
        "wiringRails": "전원 라인",
        "wiringResistor": "색상마다 220–330 Ω 저항을 직렬로 연결",
        "wiringSave": "그림 저장",
        "wiringStepBack": "뒤로",
        "wiringStepCount": "전선 {{step}} / {{total}}",
        "wiringStepDone": "완료, 다음",
        "wiringStepPower": "전선을 연결하는 동안에는 보드의 전원을 분리해 두세요.",
        "wiringStepSkip": "건너뛰기",
        "wiringSteps": "단계별로 연결",
        "wiringStepsFinished": "모두 연결했습니다",
        "wiringStepsFinishedHelp": "보드에 전원을 넣기 전에 3V3 또는 5V 전선이 GND에 닿지 않는지 한 번 더 확인하세요.",
        "wiringStepsLeave": "모두 표시",
        "wiringTick": "{{part}}: {{pin}} → {{target}}",
        "wiringTransistor": "BC547이나 2N2222 같은 NPN 트랜지스터를 사용하세요. 다리 순서(C, B, E)는 종류마다 다르므로 사용하는 제품을 확인하세요.",
        "wiringUartCross": "TX와 RX는 모듈과 보드 사이에서 교차합니다",
        "wiringVoltageChoice": "모듈을 확인하세요. 3.3 V가 필요한 것도 있고 5 V가 필요한 것도 있습니다.",
        "wiringWhichBoard": "사용 중인 보드",
        "wiringWhichBoardHelp": "이 ID의 보드는 모양이 여러 가지입니다. 사용 중인 보드와 비슷한 것을 선택하세요.",
        "wiringZoomIn": "확대",
        "wiringZoomOut": "축소",
        "writePlainValuesYaml": "단순 값을 YAML에 쓰기",
        "writtenDirectlyMainYaml": "메인 YAML에 직접 기록됩니다.",
        "writtenDirectlyMainYamlMust": "메인 YAML에 직접 기록됩니다. 8자 이상이어야 합니다.",
        "yamlCopied": "YAML을 복사했습니다.",
        "yamlGenerated": "YAML을 생성했습니다.",
        "messages": {
          "state_checker_startup": {
            "title": "시작 및 대기",
            "description": "디스플레이가 시작되거나 시간을 기다리거나 Home Assistant와 연결이 끊긴 동안 표시되는 문구를 엽니다.",
            "fields": {
              "startup_title": {
                "label": "환영 제목",
                "help": "시작 중에 표시되는 상단 헤더입니다."
              },
              "startup_line1": {
                "label": "환영 1행",
                "help": "상태 점검이 연결되는 동안의 주 환영 행입니다."
              },
              "startup_line2": {
                "label": "환영 2행",
                "help": "헤더 아래의 보조 환영 행입니다."
              },
              "no_time": {
                "label": "시간 없음 라벨",
                "help": "상태 점검에 아직 유효한 시계가 없을 때 표시됩니다."
              },
              "ha_off": {
                "label": "HA 오프라인 라벨",
                "help": "Wi-Fi는 작동하지만 HA API가 오프라인일 때 표시됩니다."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "센서 및 알람 오버레이",
            "description": "현재 센서 활동, 대체 센서 이름, 경비 설정 및 카운트다운 메시지의 라벨을 엽니다.",
            "fields": {
              "sensor_title": {
                "label": "센서 이벤트 제목",
                "help": "LED 또는 센서 이벤트 오버레이가 활성화된 동안 표시됩니다."
              },
              "sensor_fallback": {
                "label": "대체 센서 이름",
                "help": "Home Assistant가 센서 이름을 제공하지 않을 때 사용됩니다."
              },
              "alarm_fallback": {
                "label": "대체 알람 라벨",
                "help": "발생한 알람에 센서 라벨이 없을 때 쓰는 대체 문구입니다."
              },
              "pending_title": {
                "label": "경비 설정 제목",
                "help": "시스템이 경비 설정 상태로 카운트다운하는 동안 표시됩니다."
              },
              "entry_title": {
                "label": "진입 지연 제목",
                "help": "진입 지연이 카운트다운되고 아직 경비를 해제할 수 있는 동안 표시됩니다."
              },
              "pending_default_mode": {
                "label": "대체 경비 설정 모드",
                "help": "경비 설정 모드 문구가 없을 때 사용됩니다."
              }
            }
          },
          "state_checker_pairing": {
            "title": "페어링 메시지",
            "description": "페어링 중과 성공, 중복, 실패 결과에 사용되는 라벨을 엽니다.",
            "fields": {
              "pairing_title": {
                "label": "페어링 제목",
                "help": "페어링 모드가 활성화된 동안 표시되는 헤더입니다."
              },
              "pairing_result_title": {
                "label": "페어링 결과 제목",
                "help": "페어링이 끝난 후 표시되는 헤더입니다."
              },
              "pairing_success": {
                "label": "페어링 성공 문구",
                "help": "페어링에 성공했을 때 표시되는 주 문구입니다."
              },
              "pairing_duplicate": {
                "label": "중복 페어링 문구",
                "help": "센서가 이미 알려져 있을 때 표시되는 주 문구입니다."
              },
              "pairing_fail": {
                "label": "페어링 실패 문구",
                "help": "페어링에 실패했을 때 표시되는 주 문구입니다."
              }
            }
          },
          "startup_idle": {
            "title": "시작 및 대기",
            "description": "패널이 시작되거나 시간을 기다리거나 아직 완전히 연결되지 않은 채 대기하는 동안 표시되는 문구를 엽니다.",
            "fields": {
              "startup_title": {
                "label": "환영 제목",
                "help": "환영 화면 동안 표시되는 상단 헤더입니다."
              },
              "startup_line1": {
                "label": "환영 1행",
                "help": "패널이 연결되는 동안의 첫 번째 주 행입니다."
              },
              "startup_line2": {
                "label": "환영 2행",
                "help": "환영 메시지 아래의 보조 행입니다."
              },
              "no_time": {
                "label": "시간 없음 라벨",
                "help": "패널에 아직 유효한 시계가 없을 때 표시됩니다."
              },
              "ha_off": {
                "label": "HA 오프라인 라벨",
                "help": "패널에 전원이 들어왔지만 Home Assistant가 연결되지 않았을 때 표시됩니다."
              }
            }
          },
          "arming_pin": {
            "title": "경비 설정 및 PIN 안내",
            "description": "카운트다운, PIN 입력 준비, 로컬 키패드 흐름에 사용되는 문구를 엽니다.",
            "fields": {
              "pending_title": {
                "label": "경비 설정 제목",
                "help": "시스템이 경비 설정 모드로 카운트다운하는 동안 표시되는 헤더입니다."
              },
              "entry_title": {
                "label": "진입 지연 제목",
                "help": "진입 지연이 카운트다운되고 아직 경비를 해제할 수 있는 동안 표시됩니다."
              },
              "pending_default_mode": {
                "label": "대체 경비 설정 모드",
                "help": "특정 경비 설정 모드를 사용할 수 없을 때 표시되는 대체 모드 문구입니다."
              },
              "pin_ready_title": {
                "label": "“PIN 준비됨” 제목",
                "help": "숫자를 입력한 후 패널이 동작을 기다리는 동안 표시되는 헤더입니다."
              },
              "pin_ready_detail": {
                "label": "“PIN 준비됨” 상세",
                "help": "“PIN 준비됨” 헤더 아래에 표시되는 작은 안내 행입니다."
              },
              "action_selected_title": {
                "label": "선택한 동작 제목",
                "help": "경비 설정 또는 해제 동작을 선택한 후 패널이 확인을 기다리는 동안 표시되는 작은 헤더입니다."
              },
              "pin_confirm_detail": {
                "label": "확인 상세",
                "help": "동작을 선택한 후 표시되는 작은 안내 행으로, 보통 PIN을 입력하고 #로 확인하라고 안내합니다."
              },
              "pinless_confirm_detail": {
                "label": "PIN 없는 확인 상세",
                "help": "PIN 없는 동작이 확인을 기다리는 동안 표시되는 안내 행입니다."
              },
              "cmd_pin_entry": {
                "label": "PIN 입력 라벨",
                "help": "숫자를 입력하는 동안 표시되는 명령 오버레이 문구입니다."
              },
              "cmd_pin_ready": {
                "label": "“PIN 준비됨” 라벨",
                "help": "키패드 흐름이 PIN 준비됨을 보고할 때 사용되는 명령 오버레이 문구입니다."
              }
            }
          },
          "sensor_alarm": {
            "title": "센서 및 알람 오버레이",
            "description": "화면에 센서 활동, 대체 알람 상태 또는 일반 명령 오버레이가 나타날 때 사용되는 라벨을 엽니다.",
            "fields": {
              "sensor_title": {
                "label": "센서 이벤트 제목",
                "help": "현재 센서 또는 이벤트 오버레이 위에 표시되는 헤더입니다."
              },
              "sensor_fallback": {
                "label": "대체 센서 이름",
                "help": "Home Assistant에서 센서 이름을 가져올 수 없을 때 사용됩니다."
              },
              "alarm_fallback": {
                "label": "대체 알람 라벨",
                "help": "패널에 일반적인 알람 이름이 필요할 때 사용되는 대체 라벨입니다."
              },
              "command_title": {
                "label": "명령 제목",
                "help": "일시적인 명령 또는 동작 메시지 위에 표시되는 헤더입니다."
              }
            }
          },
          "pairing": {
            "title": "페어링 메시지",
            "description": "페어링 모드 중과 성공, 중복, 실패 결과에 사용되는 문구를 엽니다.",
            "fields": {
              "pairing_title": {
                "label": "페어링 제목",
                "help": "페어링 모드가 활성화된 동안 표시되는 헤더입니다."
              },
              "pairing_result_title": {
                "label": "페어링 결과 제목",
                "help": "페어링 결과를 보여 줄 때 표시되는 헤더입니다."
              },
              "pairing_success": {
                "label": "페어링 성공 문구",
                "help": "페어링에 성공했을 때의 주 결과 문구입니다."
              },
              "pairing_duplicate": {
                "label": "중복 페어링 문구",
                "help": "센서가 이미 알려져 있을 때의 주 결과 문구입니다."
              },
              "pairing_fail": {
                "label": "페어링 실패 문구",
                "help": "페어링에 실패했을 때의 주 결과 문구입니다."
              }
            }
          },
          "commands": {
            "title": "명령 및 동작 라벨",
            "description": "패널이 깨어나거나 연결되거나 Wi-Fi를 잃거나 동작을 실행하거나 RFID/지문 이벤트를 읽을 때의 짧은 로컬 피드백 라벨을 엽니다.",
            "fields": {
              "cmd_panel_ready": {
                "label": "패널 준비됨",
                "help": "패널이 시작되어 준비되었을 때 표시됩니다."
              },
              "cmd_waiting_for_ha": {
                "label": "HA 대기 중",
                "help": "명령이 Home Assistant를 기다리는 중이거나 API 연결을 사용할 수 없을 때 표시됩니다."
              },
              "cmd_ha_connected": {
                "label": "HA 연결됨",
                "help": "HA API 연결이 복구되면 표시됩니다."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi 끊김",
                "help": "패널이 Wi-Fi 연결을 잃으면 표시됩니다."
              },
              "cmd_cleared": {
                "label": "입력 지워짐",
                "help": "입력 지우기 동작으로 입력한 PIN이 지워진 후 표시됩니다."
              },
              "cmd_disarm_first": {
                "label": "주의: 먼저 경비 해제",
                "help": "알람이 발생한 상태에서 경비 설정을 시도하면 표시됩니다."
              },
              "cmd_arm_home": {
                "label": "경비 설정(재택)",
                "help": "패널이 \"경비 설정(재택)\"을 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_arm_away": {
                "label": "경비 설정(외출)",
                "help": "패널이 \"경비 설정(외출)\"을 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_arm_night": {
                "label": "경비 설정(야간)",
                "help": "패널이 \"경비 설정(야간)\"을 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_arm_vacation": {
                "label": "경비 설정(휴가)",
                "help": "패널이 \"경비 설정(휴가)\"를 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_arm_custom_bypass": {
                "label": "사용자 지정 우회",
                "help": "패널이 사용자 지정 우회를 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_disarm": {
                "label": "경비 해제",
                "help": "패널이 \"경비 해제\"를 요청할 때 표시되는 동작 라벨입니다."
              },
              "cmd_pairing": {
                "label": "페어링 동작",
                "help": "패널이 페어링을 시작할 때 표시되는 동작 라벨입니다."
              },
              "cmd_no_action": {
                "label": "동작 없음",
                "help": "키나 버튼이 의도적으로 아무 동작도 하지 않도록 매핑되었을 때 표시됩니다."
              },
              "cmd_rfid_tag": {
                "label": "RFID 태그",
                "help": "RFID/NFC 태그를 읽으면 표시됩니다."
              },
              "cmd_finger": {
                "label": "손가락 스캔",
                "help": "지문 리더가 손가락을 기다리는 동안 표시됩니다."
              },
              "cmd_finger_ok": {
                "label": "손가락 인식됨",
                "help": "지문 리더가 일치 성공을 보고하면 표시됩니다."
              },
              "cmd_finger_fail": {
                "label": "손가락 인식 안 됨",
                "help": "지문 리더가 일치하는 항목을 찾지 못했다고 보고하면 표시됩니다."
              }
            }
          }
        },
        "types": {
          "relay": "버퍼링된 433 MHz 버스트를 Home Assistant로 전달하는 ESP32 RF 수신기 브리지입니다.",
          "state_checker": "센서당 LED 하나와 공용 상태 디스플레이를 갖춘 ESP32 알람 활동 패널입니다.",
          "alarm_panel": "키패드와 디스플레이를 갖추고 선택적으로 버튼, RC522, 지문 리더를 사용할 수 있는 ESP32 경보 패널입니다.",
          "credential_reader": "선택적 로컬 상태 피드백을 지원하는 독립형 ESP32 NFC/지문 리더입니다."
        }
      }
    },
    "validation": {
      "required": "필수",
      "invalid": "잘못됨"
    },
    "dialogs": {
      "confirmDelete": "삭제 확인",
      "confirm": "확인"
    },
    "notifications": {
      "title": "알림",
      "general": {
        "label": "일반",
        "shortcuts": {
          "title": "바로 가기",
          "devices": {
            "title": "기기",
            "description": "알림 기기와 볼륨 재정의 동작을 검토합니다.",
            "action": "기기 열기"
          },
          "groups": {
            "title": "그룹",
            "description": "알림 그룹을 만들고 관리합니다.",
            "action": "그룹 열기"
          },
          "rules": {
            "title": "규칙",
            "description": "각 경보 이벤트를 누가 받을지 선택합니다.",
            "action": "규칙 열기"
          },
          "escalation": {
            "title": "에스컬레이션",
            "description": "경보 또는 SOS 사건이 해결되지 않은 상태로 남아 있으면 추가 대상에 연락합니다.",
            "action": "에스컬레이션 열기"
          },
          "reminder": {
            "title": "반복 알림",
            "description": "계속 발령 중일 때의 반복 알림을 설정합니다.",
            "action": "반복 알림 열기"
          },
          "messageEditor": {
            "title": "메시지 편집기",
            "description": "언어와 이벤트별로 알림 문구를 사용자 지정합니다.",
            "action": "메시지 편집기 열기"
          },
          "actionable": {
            "title": "동작 가능한 알림",
            "description": "신뢰할 수 있는 모바일 알림이 안전한 경보 및 SOS 동작을 제공하도록 허용합니다.",
            "action": "동작 가능한 알림 열기"
          }
        }
      },
      "devices": {
        "label": "기기",
        "defaultMode": "기본 알림 모드",
        "defaultModeHelp": "자체 모드가 없는 모든 알림 유형에 이 기기에서 사용되며, 경보 발령과 계속 발령 중 반복 알림도 포함됩니다. 변경한 적 없는 심각도 동작은 이 모드를 따르며 더 크게 울리지 않습니다.",
        "severity": {
          "warning": "경고",
          "info": "정보",
          "critical": "심각",
          "emergency": "긴급"
        },
        "severityBehavior": {
          "title": "심각도 동작",
          "description": "각 심각도에 대해 무음, 진동, 소리 알림 중 무엇을 보낼지 선택하세요.",
          "osWarning": "볼륨 재정의를 켜지 않으면 휴대폰 운영 체제가 자체 소리 및 집중 모드 규칙을 계속 적용할 수 있습니다.",
          "resetDefaults": "기본값 초기화"
        },
        "volumeOverride": {
          "title": "볼륨 재정의",
          "description": "유효 모드가 소리일 때 선택한 심각도에 중요 알림 페이로드를 사용합니다.",
          "allow": "볼륨/기기 재정의 허용",
          "severities": "재정의할 심각도",
          "profile": "재정의 프로필",
          "profileCritical": "중요 알림",
          "profileAndroidAlarmStream": "Android 알람 스트림",
          "profileIosCritical": "iOS 긴급 알림",
          "warning": "일반 기기 볼륨 동작을 뚫고 나가야 하는 경보 심각도에만 켜세요.",
          "test": "중요 테스트 알림 보내기",
          "testSent": "테스트 알림을 보냈습니다.",
          "testFailed": "테스트 알림에 실패했습니다.",
          "lastTest": "마지막 테스트 상세 정보",
          "effectiveMode": "유효 모드",
          "overrideActive": "재정의 적용 중",
          "service": "서비스",
          "payloadPreview": "페이로드 미리보기",
          "platformUnknownChooseProfile": "플랫폼을 감지하지 못했습니다. 안정적인 재정의 동작을 위해 Android 알람 스트림 또는 iOS 긴급 알림을 직접 선택하세요."
        },
        "platform": {
          "title": "플랫폼",
          "detected": "감지된 플랫폼",
          "effective": "유효 플랫폼",
          "source": "출처",
          "confidence": {
            "label": "신뢰도",
            "high": "높음",
            "medium": "보통",
            "low": "낮음",
            "unknown": "알 수 없음"
          },
          "override": "플랫폼 재정의",
          "auto": "자동 감지",
          "android": "Android",
          "ios": "iOS",
          "unknown": "알 수 없음 / 보수적",
          "help": "자동 감지는 가능한 경우 Home Assistant 모바일 앱 메타데이터를 사용합니다. 감지가 틀리면 Android 또는 iOS를 직접 선택하세요.",
          "detectedAndroidRecommendation": "권장 재정의 프로필: Android 알람 스트림.",
          "detectedIosRecommendation": "권장 재정의 프로필: iOS 긴급 알림.",
          "unknownWarning": "플랫폼을 감지하지 못했습니다. 안정적인 재정의 동작을 위해 Android 알람 스트림 또는 iOS 긴급 알림을 직접 선택하세요.",
          "profileMismatchWarning": "선택한 프로필이 감지된 플랫폼과 일치하지 않습니다. RUBISE는 명시적으로 선택한 프로필을 그대로 따릅니다.",
          "sources": {
            "mobile_app_device_info": "모바일 앱 기기 정보",
            "mobile_app_entities": "모바일 앱 엔티티",
            "service_name": "Notify 서비스 이름",
            "device_id": "기기 ID",
            "manual": "수동 재정의",
            "auto": "자동 감지",
            "unknown": "알 수 없음"
          }
        },
        "defaultModeClarification": "알림 유형에 선택한 모드가 항상 우선합니다. 그렇지 않으면 경보, 진입 지연, 경비 설정, 반복 알림은 경비 모드나 메시지 편집기가 정한 심각도와 상관없이 이 기본 모드를 사용합니다. SOS와 센서 알림 규칙은 아래의 심각도 동작을 사용합니다.",
        "receipts": {
          "title": "Companion 수신 확인 추적",
          "description": "지원되는 경우 Home Assistant Companion App에 휴대폰이 이 알림을 수신했는지 확인하도록 요청합니다. 사용자가 읽었다는 증거는 아닙니다.",
          "automatic": "자동",
          "request": "항상 요청",
          "disabled": "사용 안 함"
        },
        "setupMoved": {
          "open": "알림 기기 열기",
          "enabled": "{{count}}개 사용",
          "removed": "{{count}}개 제거됨",
          "total": "활성 대상 {{count}}개",
          "title": "알림 기기 설정이 이동했습니다",
          "help": "그룹, 이벤트 규칙, 에스컬레이션 정책, 메시지 편집기 템플릿, 알림 기록은 계속 알림에 있습니다.",
          "description": "기기 검색, 전달 환경설정, 테스트, 복구, Companion 보안, 제거는 이제 기기에서 함께 관리됩니다.",
          "total_one": "활성 대상 {{count}}개"
        },
        "lockScreenPrivacy": {
          "full": "전체 내용 표시",
          "title": "잠금 화면 개인정보",
          "hide_sensitive": "민감한 세부 정보 숨기기",
          "generic": "일반 경보 알림 표시",
          "hide_names": "사용자 및 센서 이름 숨기기",
          "duress": "강요 알림은 항상 눈에 띄지 않는 일반 알림을 사용하며 동작이나 미디어를 노출하지 않습니다.",
          "companionNote": "Companion 앱에서는 이 문구가 잠금 화면 보기뿐 아니라 알림 전체를 대체하며, 숨겨진 알림에는 버튼이나 이미지가 없습니다. RUBISE로 옮겨 간 휴대폰의 Companion 사본도 더 엄격한 RUBISE 설정을 따릅니다.",
          "description": "휴대폰 잠금이 해제되기 전에 RUBISE 앱이 무엇을 표시할 수 있는지 선택하세요. 기준이 되는 알림 수신함은 변경되지 않습니다."
        },
        "alarmPresentation": {
          "title": "경보 발령 알림",
          "description": "이 기기가 경보 발령 또는 SOS를 표시하는 방식입니다. 강요 알림은 항상 눈에 띄지 않게 유지됩니다.",
          "defaultsPanel": "경보 패널은 전체 화면 알림과 경보 사이렌으로 시작합니다.",
          "defaultsPersonal": "개인 휴대폰은 일반 알림으로 시작합니다.",
          "style": "알림 스타일",
          "styles": {
            "notification": "알림",
            "full_screen": "전체 화면, 잠금 화면 위에 표시"
          },
          "sound": "소리",
          "sounds": {
            "default": "알림 설정과 동일",
            "alarm": "경보 사이렌",
            "notification": "알림음",
            "vibrate": "진동만",
            "silent": "무음"
          },
          "persistent": "처리할 때까지 유지",
          "repeatSound": "열 때까지 소리 반복",
          "reset": "기본값 사용"
        },
        "actionInput": {
          "title": "경보 버튼",
          "description": "이 휴대폰이 알림에서 해제, 사이렌 끄기, 오경보를 확인하는 방식입니다. 잠금 화면에서도 경보 PIN이면 충분합니다.",
          "noScreenLock": "이 휴대폰에는 화면 잠금이 없으므로 설정하기 전까지는 PIN 키패드가 사용됩니다.",
          "methods": {
            "device_unlock": "이 휴대폰 잠금 해제(PIN 없음)",
            "pin_keypad": "PIN 키패드 팝업",
            "pin_reply": "알림에서 PIN 입력"
          }
        },
        "receives": {
          "title": "이 기기가 받는 알림",
          "description": "각 휴대폰의 소유자는 RUBISE 앱에서 이를 변경할 수 있습니다. 안전 알림과 항상 켜짐으로 표시한 알림은 끌 수 없습니다.",
          "loadFailed": "이 목록을 불러올 수 없었습니다. 다시 시도하세요.",
          "skipOwnActions": "내 동작은 건너뛰기",
          "skipOwnActionsHelp": "이 기기가 직접 경비를 설정하거나 해제했을 때는 알리지 않습니다. 경보, SOS, 오류는 항상 전달됩니다.",
          "reasons": {
            "groups": "{groups}에서",
            "direct": "규칙에 지정됨",
            "sensorRules": "규칙 {rules}에서",
            "safety": "안전을 위해 항상 켜짐",
            "admin": "항상 켜짐(사용자 설정)",
            "opt_in": "소속 그룹으로 보내지 않음. 소유자가 켤 수 있음",
            "rule_off": "규칙에서 꺼짐",
            "admins_only": "관리자만 켤 수 있음",
            "not_offered": "이 기기에는 제공되지 않음"
          },
          "viaPerson": "{{name}} 명의로"
        },
        "phoneSettings": {
          "title": "이 휴대폰은 자체 알림 설정을 적용합니다",
          "upToDate": "Home Assistant와 최신 상태입니다",
          "waiting": "휴대폰이 최신 변경 사항을 동기화하기를 기다리는 중입니다"
        }
      },
      "groupTab": "그룹",
      "rules": "규칙",
      "reminder": "반복 알림",
      "enableNotifications": "알림 사용",
      "enableNotificationsHelp": "RUBISE Home Alarm이 설정된 대상으로 알림을 보낼 수 있도록 허용합니다.",
      "noTargets": "설정된 알림 대상이 없습니다.",
      "silent": "무음",
      "vibrate": "진동",
      "sound": "소리",
      "sameAsNotificationMode": "알림 모드와 동일",
      "customEventMeta": "사용자 지정 이벤트: {{event}}",
      "notificationLanguage": "알림 언어",
      "delivery": "전달",
      "deliveryHelp": "이 대상은 모바일 알림 대신 사용자 지정 이벤트를 보냅니다.",
      "notificationMode": "알림 모드",
      "notificationModeHelp": "이 기기가 알림을 받는 방식을 제어합니다.",
      "escalation": "에스컬레이션",
      "escalationHelp": "경보가 계속 활성인 동안 알림을 반복합니다.",
      "repeatInterval": "반복 간격(초)",
      "maxRepeats": "최대 반복 횟수",
      "maxRepeatsHelp": "0 = 경보가 더 이상 활성이 아닐 때까지 반복합니다.",
      "escalationOverride": "에스컬레이션 모드",
      "virtualAllHelp": "사용 중인 모든 알림 기기를 포함하는 가상 그룹입니다.",
      "builtInGroupHelp": "RUBISE Home Alarm이 관리하는 기본 제공 그룹입니다.",
      "customGroupHelp": "사용자 지정 알림 대상 그룹입니다.",
      "noDevices": "기기가 없습니다.",
      "noEnabledDevices": "사용 중인 기기가 없습니다.",
      "customGroups": "사용자 지정 그룹",
      "customGroupsHelp": "규칙에서 재사용할 수 있는 알림 그룹을 만듭니다.",
      "addGroup": "그룹 추가",
      "editGroup": "그룹 편집",
      "addNotificationGroup": "알림 그룹 추가",
      "groupName": "그룹 이름",
      "groupNameRequired": "그룹 이름은 필수입니다.",
      "internalKey": "내부 키",
      "builtInFixedKey": "이 기본 제공 그룹은 고정된 키를 사용합니다.",
      "members": "구성원",
      "noTargetsConfigured": "설정된 대상이 없습니다.",
      "nobody": "없음",
      "ruleHelp": "각 이벤트 유형을 받을 그룹 또는 기기를 선택하세요.",
      "disabled": "사용 안 함",
      "enabled": "사용",
      "notifyGroups": "알림 그룹",
      "stillTriggeredReminder": "계속 발령 중 활동 반복 알림",
      "stillTriggeredReminderHelp": "쿨다운 후에도 경보가 계속 발령 중이면 반복 알림을 보냅니다. 활동 기반 반복 알림에는 새 센서 활동 필요를 유지하거나, 타이머 반복 알림에는 끄세요.",
      "requireNewSensorEvent": "새로운 센서 활동 필요",
      "requireNewSensorEventHelp": "켜면 쿨다운 후 새로운 센서 활동이 발생한 뒤에만 반복 알림이 전송됩니다. 경보가 계속 발령 중일 때 타이머 기반 반복 알림을 보내려면 끄세요.",
      "useWatchdogDelay": "발령 유지 시간을 쿨다운으로 사용",
      "useWatchdogDelayHelp": "경비 모드의 발령 유지 시간을 활동 반복 알림 쿨다운으로 사용합니다.",
      "customDelay": "활동 반복 알림 쿨다운(초)",
      "eventTypes": {
        "alarm_triggered": "경보 발령",
        "alarm_armed": "경비 설정됨",
        "alarm_disarmed": "경비 해제됨",
        "failed_pin": "PIN 실패",
        "locked_out": "계정 잠김",
        "sensor_anomaly": "센서 이상",
        "sos_triggered": "SOS / 강요",
        "entry_delay_started": "진입 지연 시작",
        "alarm_still_triggered_reminder": "경보가 계속 발령 중(반복 알림)",
        "sensor_offline": "센서 오프라인",
        "sensor_battery_low": "센서 배터리 부족",
        "sensor_tamper": "센서 변조",
        "sensor_alert": "센서 알림",
        "armed_with_open_sensors": "열린 센서가 있는 상태로 경비 설정"
      },
      "groups": {
        "builtin": {
          "all": "모든 기기",
          "securityAdmin": "보안 관리자"
        }
      },
      "notifyGroupsLabel": "알림 그룹",
      "modes": {
        "silent": "무음",
        "vibrate": "진동",
        "sound": "소리"
      },
      "messageEditor": {
        "title": "메시지 편집기",
        "description": "알림 제목과 메시지를 사용자 지정합니다. 템플릿은 언어별로 전체에 재정의하거나 특정 알림 기기에 재정의할 수 있습니다. 사용자 지정 템플릿이 올바르지 않으면 RUBISE가 안전한 기본값으로 대체하므로 알림이 차단되지 않습니다.",
        "enableCustomTemplates": "사용자 지정 메시지 템플릿 사용",
        "enableCustomTemplatesHelp": "사용 안 함으로 두면 RUBISE가 모든 알림에 기본 제공 언어 기본값을 사용합니다.",
        "language": {
          "label": "언어",
          "devicesUsing": "기기 {count}대가 이 알림 언어를 사용합니다.",
          "impact": "기기 자체 재정의가 없으면 여기서 바꾼 내용이 기기 {count}대에 영향을 줍니다."
        },
        "eventType": {
          "label": "이벤트 유형",
          "defaultDescription": "이 알림 이벤트의 템플릿입니다."
        },
        "editor": "템플릿",
        "titleField": "제목",
        "messageField": "메시지",
        "subtitleField": "부제목",
        "imageField": "알림 이미지",
        "imageHelp": "/api/ 또는 /local/로 시작하는 선택적 Home Assistant 경로입니다. RUBISE는 로그인한 계정으로 이미지 하나를 직접 다운로드하며, 리디렉션, 지원되지 않는 유형, 2MB를 넘는 파일은 거부됩니다.",
        "imagePreview": "이미지: {path}",
        "advancedActions": "선택적 동작 레이블",
        "primaryAction": "기본 동작 레이블",
        "secondaryAction": "보조 동작 레이블",
        "actionLabelsHelp": "동작 레이블은 지원되는 알림 플랫폼에 저장됩니다. 비워 두면 기본값을 상속합니다.",
        "placeholders": {
          "title": "사용 가능한 플레이스홀더",
          "description": "플레이스홀더를 클릭하면 복사됩니다. 나열된 플레이스홀더만 허용되며, 알 수 없거나 안전하지 않은 플레이스홀더는 검증 중에 거부됩니다. 수신자가 알아보기 쉬운 문구에는 {mode_label}, {alarm_state_label}, {severity_label} 같은 번역된 레이블 플레이스홀더를 사용하세요.",
          "translatedLabels": "번역된 레이블",
          "translatedLabelsHelp": "선택한 알림 언어로 경보 상태, 모드, 심각도, 센서 유형, 출처, 동작, 결과, 사유를 표시할 때 사용하세요.",
          "namesAndIds": "이름 및 ID",
          "namesAndIdsHelp": "센서, 구역, 사용자, 사건, 규칙, 스케줄 정보처럼 이벤트에서 가져온 이름과 식별자입니다.",
          "timing": "시간",
          "timingHelp": "{duration_text}, {remaining_text} 같은 읽기 쉬운 시간 플레이스홀더는 선택한 알림 언어로 현지화됩니다.",
          "rawAdvanced": "원시 고급 값",
          "rawAdvancedHelp": "원시 플레이스홀더는 진단이나 외부 자동화에 유용할 수 있지만 armed_home 같은 저장된 ID가 표시될 수 있습니다.",
          "other": "기타 플레이스홀더",
          "otherHelp": "이 알림 이벤트에서 지원하는 추가 안전 값입니다."
        },
        "preview": {
          "title": "미리보기",
          "action": "메시지 미리보기",
          "ok": "미리보기 정상",
          "invalid": "잘못된 템플릿"
        },
        "defaultPreview": "언어 기본값",
        "customPreview": "사용자 지정 미리보기",
        "resetEvent": "이벤트 초기화",
        "resetLanguage": "언어 초기화",
        "resetAll": "모든 템플릿 초기화",
        "sendTest": "테스트 보내기",
        "testTarget": "테스트 대상",
        "selectTarget": "기기 또는 그룹 선택",
        "testHelp": "샘플 이벤트 데이터로 테스트 알림을 보냅니다. 라우팅과 심각도 동작은 바뀌지 않습니다.",
        "testSent": "테스트 알림을 보냈습니다.",
        "saved": "알림 템플릿이 저장되었습니다.",
        "futureReady": "이 이벤트 유형은 템플릿에는 사용할 수 있지만 현재 파이프라인에서는 아직 발생하지 않을 수 있습니다.",
        "emergencyWarning": "SOS, 강요, 경보 발령 메시지는 긴급 메시지입니다. 명확하고 알아보기 쉽게 유지하세요.",
        "fallback": {
          "custom": "사용자 지정 템플릿 사용 중",
          "languageDefault": "언어 기본값 사용 중",
          "englishDefault": "영어 기본값 사용 중",
          "hardcoded": "긴급 대체 사용 중"
        },
        "validation": {
          "empty_required": "이 긴급 이벤트에는 이 필드가 필요합니다",
          "unsupported_syntax": "단순한 {name} 플레이스홀더만 지원됩니다. 괄호, 대괄호, | 및 ;는 허용되지 않습니다.",
          "invalid_media_path": "안전한 Home Assistant /api/ 또는 /local/ 이미지 경로를 사용하세요",
          "media_placeholders_not_supported": "이미지 경로에는 플레이스홀더를 넣을 수 없습니다",
          "unknown_placeholder": "알 수 없는 플레이스홀더",
          "sensitive_placeholder": "민감한 플레이스홀더는 허용되지 않습니다",
          "too_long": "텍스트가 너무 깁니다",
          "missing_recommended_placeholder": "권장 플레이스홀더 누락",
          "critical_terms_missing": "긴급 템플릿에는 긴급 유형이 분명히 언급되어야 합니다",
          "target_required": "테스트 대상을 선택하세요",
          "save_failed": "저장 실패",
          "preview_failed": "미리보기 실패",
          "test_failed": "테스트 실패",
          "invalid": "잘못된 템플릿",
          "errorTitle": "템플릿 오류",
          "raw_duration_seconds": "원시 초를 사용하고 있습니다. 더 자연스러운 알림을 위해 {duration_text} 또는 {remaining_text}를 사용하세요.",
          "raw_enum_placeholder": "이 플레이스홀더는 내부 값을 삽입합니다. 번역된 알림 텍스트에는 해당하는 *_label 플레이스홀더를 사용하세요."
        },
        "importExport": "가져오기 / 내보내기",
        "importExportHelp": "사용자 지정 재정의만 내보냅니다. 가져오기는 현재 재정의를 대체하기 전에 검증됩니다.",
        "exportTemplates": "템플릿 내보내기",
        "importTemplates": "템플릿 가져오기",
        "importJson": "템플릿 JSON",
        "importInvalidJson": "템플릿 가져오기는 올바른 JSON이어야 합니다.",
        "importFailed": "템플릿 가져오기에 실패했습니다.",
        "importSucceeded": "템플릿 가져오기가 완료되었습니다.",
        "loadFailed": "알림 템플릿을 불러오지 못했습니다.",
        "updateFailed": "알림 템플릿을 업데이트하지 못했습니다.",
        "resetFailed": "알림 템플릿을 초기화하지 못했습니다.",
        "exportFailed": "템플릿 내보내기에 실패했습니다.",
        "scope": {
          "label": "편집 범위",
          "language": "언어",
          "device": "기기"
        },
        "device": {
          "label": "기기",
          "fallback": "기기 언어: {language}. 대체 순서: 기기 재정의, 언어 재정의, 언어 기본값, 영어 기본값.",
          "inheritsLanguage": "기기 재정의를 저장하기 전까지 이 기기는 현재 사용자 지정 {language} 템플릿을 상속합니다."
        },
        "titleTemplate": {
          "label": "제목 템플릿"
        },
        "bodyTemplate": {
          "label": "메시지 템플릿"
        },
        "resetDevice": "기기 초기화",
        "fallbackChain": "기기 재정의 -> 언어 재정의 -> 언어 기본값 -> 영어 기본값 -> 긴급 대체",
        "statusHelp": "선택한 템플릿은 대체 순서를 자동으로 따릅니다. 올바르지 않은 사용자 지정 텍스트는 전달 시 무시됩니다.",
        "actions": {
          "save": "재정의 저장",
          "reset": "기본값으로 초기화",
          "test": "테스트 알림 보내기",
          "import": "템플릿 가져오기",
          "export": "템플릿 내보내기",
          "saveLanguageOverride": "언어 재정의 저장",
          "saveDeviceOverride": "기기 재정의 저장",
          "resetThisEvent": "이 이벤트 초기화",
          "resetSelectedLanguage": "선택한 언어 초기화",
          "resetSelectedDevice": "선택한 기기 초기화",
          "resetAllCustomTemplates": "모든 사용자 지정 템플릿 초기화"
        },
        "status": {
          "usingDefault": "기본값 사용 중",
          "languageOverride": "사용자 지정 언어 재정의 활성",
          "deviceOverride": "사용자 지정 기기 재정의 활성",
          "deviceAndLanguageOverride": "기기 재정의 활성. 언어 재정의도 있음",
          "inheritsLanguageOverride": "언어 재정의 상속 중",
          "invalidIgnored": "잘못된 재정의가 무시됨",
          "unsavedChanges": "저장하지 않은 변경 사항",
          "languageOverrideActive": "사용자 지정 언어 재정의 활성",
          "deviceOverrideActive": "사용자 지정 기기 재정의 활성",
          "languageOverrideAvailable": "언어 재정의 사용 가능"
        },
        "errors": {
          "unknownPlaceholder": "알 수 없는 플레이스홀더",
          "noDevices": "아직 설정된 알림 기기가 없습니다. 기기별 메시지 재정의를 만들기 전에 알림 기기를 추가하세요.",
          "saveFailed": "저장 실패",
          "previewFailed": "미리보기 실패"
        },
        "confirmReset": {
          "title": "알림 템플릿을 초기화할까요?",
          "body": "이 재정의를 상속된 기본값으로 초기화할까요? 전달은 계속 대체 순서를 사용합니다.",
          "allBody": "모든 사용자 지정 알림 템플릿을 초기화할까요? 기본 제공 언어 기본값은 유지됩니다."
        },
        "mode": {
          "languageTemplates": "언어 템플릿",
          "deviceTemplates": "기기 템플릿"
        },
        "languageList": {
          "title": "언어 템플릿",
          "deviceCount": "기기 {count}대",
          "customCount": "사용자 지정 템플릿 {count}개",
          "usingDefaults": "기본값 사용 중"
        },
        "deviceList": {
          "title": "기기 템플릿",
          "customCount": "기기 재정의 {count}개",
          "usingInherited": "언어/기본 템플릿 사용 중"
        },
        "inheritedPreview": "상속된 대체",
        "devicePreview": "기기 사용자 지정 미리보기",
        "resetOptions": "초기화 옵션",
        "resetOptionsHelp": "초기화 동작은 사용자 지정 재정의만 제거합니다. 기본 제공 기본값과 감사에 안전한 대체 동작은 계속 사용할 수 있습니다.",
        "fallbackOrder": {
          "title": "대체 순서",
          "view": "대체 순서 보기",
          "deviceOverride": "기기 재정의",
          "languageOverride": "언어 재정의",
          "languageDefault": "언어 기본값",
          "englishDefault": "영어 기본값",
          "emergencyFallback": "긴급 대체"
        },
        "warnings": {
          "title": "템플릿 경고",
          "saveAnyway": "그래도 저장",
          "ignoreForTemplate": "이 템플릿에서는 무시",
          "insertPlaceholder": "{placeholder} 삽입",
          "missingPlaceholder": {
            "title": "권장 플레이스홀더 누락: {placeholder}",
            "description": "이 플레이스홀더는 경보 발령, 재택 경비 중, 해제됨 같은 RUBISE의 번역된 경보 상태나 이벤트 값을 삽입합니다. 수신자가 알림의 원인을 이해하는 데 도움이 되지만, 사용자 지정 문구가 더 명확하다면 생략해도 됩니다."
          },
          "emergencyClarity": {
            "title": "긴급 명확성 경고",
            "description": "이 알림은 SOS, 강요, 긴급 호출 또는 긴급 상황에 사용됩니다. 수신자가 긴급 유형을 분명히 알 수 있게 하세요. 이 언어에서 {incident_type}, {source}, {time} 또는 직접 쓴 명확한 문구를 사용할 수 있습니다."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder}은(는) 번역된 텍스트가 아니라 저장된 값을 표시합니다",
            "description": "armed_home 같은 내부 값이 삽입됩니다. 수신자가 자신의 알림 언어로 된 문구를 보게 하려면 {replacement}을(를) 사용하세요."
          }
        },
        "stateLabels": {
          "title": "상태 레이블",
          "description": "{alarm_state_label}, {mode_label}, {severity_label}은(는) 선택한 알림 언어에 맞는 RUBISE의 번역된 레이블을 사용합니다. {mode} 같은 원시 플레이스홀더는 고급 또는 진단용 템플릿에서 계속 사용할 수 있습니다.",
          "triggered": "경보 발령",
          "armedHome": "재택 경비 중",
          "armedAway": "외출 경비 중",
          "disarmed": "해제됨",
          "pending": "대기 중",
          "sosTriggered": "SOS / 강요 발령",
          "sosCleared": "SOS / 강요 종료"
        },
        "unsaved": {
          "title": "저장하지 않은 템플릿 변경 사항",
          "body": "저장하지 않은 템플릿 변경 사항이 있습니다. 저장하거나 버리거나, 취소하고 계속 편집하세요.",
          "save": "저장",
          "discard": "버리기",
          "cancel": "취소"
        },
        "actionLabels": {
          "acknowledge": "확인",
          "arm": "경비 설정",
          "arm_now": "지금 경비 설정",
          "clear": "종료",
          "clear_with_pin": "PIN으로 종료",
          "disarm": "경비 해제",
          "disarm_with_pin": "PIN으로 경비 해제",
          "false_alarm": "오경보",
          "false_alarm_with_pin": "오경보 (PIN)",
          "open": "열기 동작",
          "open_rubise": "RUBISE 열기",
          "silence": "사이렌 끄기 동작",
          "silence_siren": "사이렌 끄기",
          "silence_siren_with_pin": "사이렌 끄기 (PIN)"
        },
        "delivery": {
          "title": "전달 동작",
          "description": "이 이벤트가 전달되는 방식을 선택하세요. 메시지 문구가 아니라 무음, 진동, 소리, 볼륨 재정의 동작을 제어합니다.",
          "resolved": "확인된 전달: {source}에서 {behavior}.",
          "preview": "전달: {source}에서 {behavior}.",
          "guideTitle": "전달 동작 가이드",
          "guide": "이벤트 기본값은 선택한 알림 유형에 RUBISE가 권장하는 동작을 유지합니다. 기기 기본값은 각 대상 기기의 기본 무음, 진동 또는 소리 모드를 사용합니다. 심각도 옵션은 해당 기기의 심각도 동작 표를 사용하며, 기기가 허용하면 볼륨 재정의를 사용할 수 있습니다.",
          "options": {
            "inherit": "이벤트 기본값 사용",
            "device_default": "기기 기본 모드 사용",
            "info": "정보",
            "warning": "경고",
            "critical": "심각",
            "emergency": "긴급",
            "rule_severity": "규칙 심각도 사용"
          },
          "optionDescriptions": {
            "inherit": "이 이벤트 유형에 RUBISE의 기본 전달 동작을 사용합니다.",
            "device_default": "각 대상 기기의 기본 알림 모드를 사용합니다. 일반적인 경보 수명 주기 경로입니다.",
            "info": "각 기기의 정보 심각도 동작을 사용해 정보로 전달합니다.",
            "warning": "각 기기의 경고 심각도 동작을 사용해 경고로 전달합니다.",
            "critical": "각 기기의 심각 심각도 동작을 사용해 심각으로 전달합니다.",
            "emergency": "각 기기의 긴급 심각도 동작을 사용해 긴급으로 전달합니다.",
            "rule_severity": "센서 알림 규칙 또는 이벤트 맥락이 가진 심각도를 사용합니다."
          },
          "sources": {
            "runtime_override": "미리보기 재정의",
            "device_override": "기기 재정의",
            "language_override": "언어 재정의",
            "event_default": "이벤트 기본값",
            "safe_fallback": "안전한 대체"
          },
          "testResult": "마지막 테스트는 {source}에서 {behavior}을(를) 사용했습니다. 유효 모드: {mode}. 볼륨 재정의: {override}.",
          "ruleSeverityUnavailable": "규칙 심각도는 센서 알림처럼 규칙 또는 이벤트 심각도를 갖는 알림 유형에만 표시됩니다.",
          "recommendations": {
            "general": "이 이벤트에 의도적인 전달 재정의가 필요한 경우가 아니라면 이벤트 기본값을 사용하세요.",
            "alarm": "경보 수명 주기 이벤트에 권장: 기기 기본 모드 사용. 경보 관련 알림이 각 기기의 기본 알림 모드를 따릅니다.",
            "sos": "SOS / 강요 이벤트에 권장: 긴급 심각도. 무음 강요 정책이 의도적으로 조용한 전달을 유지하는 경우는 예외입니다.",
            "sensorAlert": "센서 알림에 권장: 규칙 심각도 사용. 각 알림 규칙이 알림을 정보, 경고, 심각, 긴급 중 무엇으로 보낼지 결정합니다."
          },
          "selected": "선택됨: {behavior}",
          "useEventDefaultWithValue": "이벤트 기본값 사용 · {behavior}",
          "useInheritedWithValue": "상속된 동작 사용 · {source}에서 {behavior}",
          "fromSource": "{source}에서 {behavior}",
          "effective": "유효: {behavior}",
          "sourceLabel": "출처: {source}",
          "behavior": {
            "inherit": "상속된 동작",
            "device_default": "기기 기본 모드",
            "info": "정보",
            "warning": "경고",
            "critical": "심각",
            "emergency": "긴급",
            "rule_severity": "규칙 심각도"
          },
          "source": {
            "runtime_override": "미리보기 재정의",
            "device_override": "기기 재정의",
            "language_override": "언어 재정의",
            "event_default": "이벤트 기본값",
            "rule_severity": "센서 알림 규칙",
            "safe_fallback": "안전한 대체",
            "invalid_fallback": "잘못된 대체",
            "languageOverrideNamed": "{language} 언어 재정의",
            "deviceOverrideNamed": "{device} 기기 재정의"
          },
          "receipts": {
            "title": "Companion 수신 확인",
            "description": "Home Assistant Companion App에 이 알림이 모바일 기기에 도착했는지 확인하도록 요청합니다. 지원되지 않는 대상은 Home Assistant가 수락한 것으로만 표시됩니다.",
            "inherit": "기기 및 기록 설정 사용",
            "request": "수신 확인 요청",
            "disabled": "수신 확인을 요청하지 않음"
          },
          "modeSeverityInheritance": "경보 발령과 계속 발령 중 반복 알림에서 상속은 사건이 시작될 때 기록된 경비 모드 심각도를 사용합니다. 메시지 편집기에서 명시적으로 선택한 값이 우선하며, 기기 기본값을 명시적으로 선택하면 모드 심각도를 우회합니다."
        },
        "testFailed": "테스트 알림을 보낼 수 없었습니다.",
        "rubise": {
          "deviceDeliveryNote": "이 휴대폰은 RUBISE 앱을 사용합니다. 제목, 본문, 버튼 라벨은 입력한 그대로 표시됩니다. 심각도는 심각과 긴급 중에서만 선택하며, 소리, 진동, 볼륨 재정의는 Companion 앱을 사용하는 휴대폰에만 적용됩니다.",
          "companionBehavior": "선택한 동작을 따릅니다: 소리, 진동, 알림 채널, 기기가 허용하는 경우 볼륨 재정의.",
          "appBehavior": "입력한 제목, 본문, 버튼을 표시합니다. 경보, SOS, 강요 알림은 항상 경보 채널을 사용하고, 심각도는 심각과 긴급 중에서 선택하며, 강요는 무음으로 유지됩니다. 휴대폰의 사용자 지정 알림 설정으로 알림이 더 눈에 띄지 않을 수 있습니다.",
          "lengthHint": "클라우드로 보낼 때 RUBISE 앱을 사용하는 휴대폰은 제목을 최대 128바이트, 본문을 최대 512바이트까지 표시합니다.",
          "actionLengthHint": "클라우드로 보낼 때 RUBISE 앱을 사용하는 휴대폰은 버튼 라벨당 최대 40자까지 표시합니다.",
          "titleCut": "이 제목은 128바이트보다 길어서 클라우드로 보낼 때 잘립니다.",
          "bodyCut": "이 본문은 512바이트보다 길어서 클라우드로 보낼 때 잘립니다.",
          "speechNote": "이름을 말하면 안 되는 음성 알림은 사람, 센서, 구역 자리표시자가 없는 경우에만 입력한 문구를 사용하고, 그렇지 않으면 기본 문구를 사용합니다.",
          "lockScreenNote": "휴대폰이 잠금 화면에서 알림 세부 정보를 숨기면 RUBISE 앱은 이 메시지 대신 일반 문구를 표시합니다.",
          "previewTitle": "RUBISE 앱 미리보기: {{device}}",
          "previewSeverity": "다음으로 표시됨: {{severity}}",
          "severity": {
            "emergency": "긴급(경보 채널)",
            "critical": "심각(경보 채널)",
            "high": "높은 우선순위",
            "app_default": "앱 기본값"
          }
        },
        "textFallback": "자체 문구가 없으면 이 이벤트는 \"{{event}}\"에 작성한 문구를 사용합니다."
      },
      "messageEvents": {
        "alarmTriggered": "경보 발령",
        "alarmDisarmed": "경비 해제됨",
        "alarmArmed": "경비 설정됨",
        "alarmArmedHome": "재택 경비",
        "alarmArmedAway": "외출 경비",
        "alarmArmedNight": "야간 경비",
        "alarmArmedVacation": "휴가 경비",
        "alarmArmedCustomBypass": "사용자 지정 우회 경비",
        "alarmPending": "경보 대기 중",
        "entryDelay": "진입 지연",
        "exitDelay": "퇴실 지연",
        "invalidPin": "잘못된 PIN",
        "failedPin": "PIN 실패",
        "pinLockout": "PIN 잠금",
        "lockedOut": "시스템 잠금",
        "sensorAlert": "센서 알림",
        "zoneAlert": "구역 알림",
        "sosIncidentCreated": "SOS 사건 생성됨",
        "sosIncidentCleared": "SOS 사건 종료됨",
        "duressIncidentCreated": "강요 사건 생성됨",
        "duressIncidentCleared": "강요 사건 종료됨",
        "sosTriggered": "SOS / 강요 발령",
        "reminderAlarmActive": "경보가 계속 활성 중 반복 알림",
        "alarmStillActive": "경보가 계속 활성 중",
        "reminderSensorOpen": "센서가 계속 열려 있음 반복 알림",
        "sensorAnomaly": "센서 이상",
        "rfBridgeSensorEvent": "RF Bridge 센서 이벤트",
        "rfBridgeWarning": "RF Bridge 경고",
        "esphomePanelCommandResult": "ESPHome 패널 명령 결과",
        "vacationScheduleRun": "휴가 스케줄 실행",
        "alarmSchedulerRun": "경보 스케줄러 실행",
        "actionScheduleRun": "동작 스케줄 실행",
        "alarmEscalation": "경보 에스컬레이션",
        "sosEscalation": "SOS 에스컬레이션",
        "duressEscalation": "강요 에스컬레이션",
        "alarmTriggeredActionable": "동작이 포함된 경보 발령",
        "sosIncidentCreatedActionable": "동작이 포함된 SOS 사건 생성",
        "duressIncidentCreatedActionable": "동작이 포함된 강요 사건 생성",
        "notificationActionResult": "알림 동작 결과",
        "alarmActionDisarmAccepted": "경보 해제 수락됨",
        "alarmActionDisarmRejected": "경보 해제 거부됨",
        "sosActionClearAccepted": "SOS 종료 수락됨",
        "sosActionClearRejected": "SOS 종료 거부됨",
        "sosActionAcknowledgeAccepted": "SOS 확인 수락됨",
        "sosActionAcknowledgeRejected": "SOS 확인 거부됨",
        "notificationActionExpired": "알림 동작 만료됨",
        "notificationActionNoLongerApplies": "알림 동작이 더 이상 적용되지 않음",
        "alarmStillTriggeredReminder": "경보가 계속 발령 중 반복 알림",
        "alarmStillTriggeredReminderActionable": "동작이 포함된 경보 계속 발령 중 반복 알림",
        "sosStillActiveReminder": "SOS가 계속 활성 중 반복 알림",
        "sosStillActiveReminderActionable": "동작이 포함된 SOS 계속 활성 중 반복 알림",
        "duressStillActiveReminder": "강요가 계속 활성 중 반복 알림",
        "duressStillActiveReminderActionable": "동작이 포함된 강요 계속 활성 중 반복 알림",
        "entryDelayStarted": "진입 지연 시작",
        "entryDelayStartedActionable": "동작이 포함된 진입 지연 시작",
        "entryDelayActionDisarmAccepted": "진입 지연 해제 수락됨",
        "entryDelayActionDisarmRejected": "진입 지연 해제 거부됨",
        "phoneDepartureQuickArmPrompt": "휴대폰 이탈 빠른 경비 프롬프트",
        "smartArmConfirmation": "스마트 경비 확인",
        "phoneDepartureArmSuccess": "휴대폰 이탈 경비 설정 성공",
        "phoneDepartureArmBlocked": "휴대폰 이탈 경비 설정 차단됨",
        "phoneDepartureArmFailed": "휴대폰 이탈 경비 설정 실패",
        "phoneDepartureArmSkipped": "휴대폰 이탈 경비 설정 건너뜀",
        "armRequestAlreadyArmed": "경비 설정 요청이 이미 경비 중",
        "sensorTamper": "센서 변조",
        "sensorOffline": "센서 오프라인",
        "sensorBatteryLow": "센서 배터리 부족",
        "alarmActionSilenceAccepted": "사이렌 끄기 수락됨",
        "alarmActionSilenceRejected": "사이렌 끄기 거부됨",
        "armedWithOpenSensors": "열린 센서가 있는 상태로 경비 설정",
        "userAbsenceStarted": "부재 시작됨",
        "userAbsenceEnded": "부재 종료됨",
        "tagUsed": "태그 사용됨"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "경보가 발령 상태가 되면 전송됩니다.",
        "alarm_disarmed": "경보가 해제되면 전송됩니다.",
        "alarm_armed": "경보가 경비 설정되면 전송됩니다.",
        "alarm_armed_home": "재택 모드로 경비 설정되면 전송됩니다.",
        "alarm_armed_away": "외출 모드로 경비 설정되면 전송됩니다.",
        "alarm_armed_night": "야간 모드로 경비 설정되면 전송됩니다.",
        "alarm_armed_vacation": "휴가 모드로 경비 설정되면 전송됩니다.",
        "alarm_armed_custom_bypass": "사용자 지정 우회 모드로 경비 설정되면 전송됩니다.",
        "alarm_pending": "진입 또는 퇴실 지연 중에 전송됩니다.",
        "entry_delay": "진입 지연이 시작되면 전송됩니다.",
        "exit_delay": "퇴실 지연이 시작되면 전송됩니다.",
        "invalid_pin": "잘못된 PIN이 입력되면 전송됩니다.",
        "failed_pin": "PIN 시도가 실패하면 전송됩니다.",
        "pin_lockout": "PIN 잠금이 활성일 때 전송됩니다.",
        "locked_out": "시스템이 잠기면 전송됩니다.",
        "sensor_alert": "센서 알림 규칙이 발생하면 전송됩니다.",
        "zone_alert": "구역 알림 규칙이 발생하면 전송됩니다.",
        "sos_incident_created": "SOS 긴급 사건이 생성되면 전송됩니다.",
        "sos_incident_cleared": "SOS 사건이 종료되면 전송됩니다.",
        "duress_incident_created": "강요 PIN 또는 강요 소스가 사용되면 전송됩니다.",
        "duress_incident_cleared": "강요 사건이 종료되면 전송됩니다.",
        "sos_triggered": "SOS 또는 강요가 발령되면 전송됩니다.",
        "reminder_alarm_active": "경보가 계속 활성이고 반복 알림이 켜져 있으면 전송됩니다.",
        "alarm_still_active": "경보가 계속 활성인 동안 전송됩니다.",
        "reminder_sensor_open": "감시 중인 센서가 계속 열려 있으면 전송됩니다.",
        "sensor_anomaly": "RUBISE가 센서 이상을 보고하면 전송됩니다.",
        "rf_bridge_sensor_event": "RF Bridge 센서 활동 알림에 전송됩니다.",
        "rf_bridge_warning": "RF Bridge 경고 알림에 전송됩니다.",
        "esphome_panel_command_result": "ESPHome 패널 명령이 결과를 보고하면 전송됩니다.",
        "vacation_schedule_run": "휴가 스케줄이 실행되면 전송됩니다.",
        "alarm_scheduler_run": "경보 스케줄이 실행되면 전송됩니다.",
        "action_schedule_run": "동작 스케줄이 실행되면 전송됩니다.",
        "alarm_escalation": "경보가 계속 발령된 후 경보 에스컬레이션이 실행되면 전송됩니다.",
        "sos_escalation": "사건이 계속 활성인 후 SOS 에스컬레이션이 실행되면 전송됩니다.",
        "duress_escalation": "강요 사건이 계속 활성인 후 강요 에스컬레이션이 실행되면 전송됩니다.",
        "alarm_triggered_actionable": "경보가 발령 상태가 되고 동작 버튼이 켜져 있으면 전송됩니다.",
        "sos_incident_created_actionable": "SOS 긴급 사건이 생성되고 동작 버튼이 켜져 있으면 전송됩니다.",
        "duress_incident_created_actionable": "강요 사건이 생성되고 동작 버튼이 켜져 있으면 전송됩니다.",
        "notification_action_result": "알림 동작이 수락되거나 거부된 후 전송됩니다.",
        "alarm_action_disarm_accepted": "알림에서의 경비 해제가 성공하면 동작한 기기로 전송됩니다.",
        "alarm_action_disarm_rejected": "알림에서의 경비 해제가 거부되면 동작한 기기로 전송됩니다.",
        "sos_action_clear_accepted": "SOS 종료가 성공하면 동작한 기기로 전송됩니다.",
        "sos_action_clear_rejected": "SOS 종료가 거부되면 동작한 기기로 전송됩니다.",
        "sos_action_acknowledge_accepted": "SOS 확인이 성공하면 동작한 기기로 전송됩니다.",
        "sos_action_acknowledge_rejected": "SOS 확인이 거부되면 동작한 기기로 전송됩니다.",
        "notification_action_expired": "PIN 없는 알림 동작이 만료되면 전송됩니다.",
        "notification_action_no_longer_applies": "알림 동작이 현재 경보 또는 사건 상태와 더 이상 일치하지 않으면 전송됩니다.",
        "alarm_still_triggered_reminder": "경보가 계속 발령 중이고 반복 알림이 켜져 있으면 전송됩니다.",
        "alarm_still_triggered_reminder_actionable": "경보가 계속 발령 중이고 반복 알림에 동작 버튼이 포함되어 있으면 전송됩니다.",
        "sos_still_active_reminder": "SOS 사건이 계속 활성이고 반복 알림이 켜져 있으면 전송됩니다.",
        "sos_still_active_reminder_actionable": "SOS 사건이 계속 활성이고 반복 알림에 동작 버튼이 포함되어 있으면 전송됩니다.",
        "duress_still_active_reminder": "강요 사건이 계속 활성이고 반복 알림이 켜져 있으면 전송됩니다.",
        "duress_still_active_reminder_actionable": "강요 사건이 계속 활성이고 반복 알림에 동작 버튼이 포함되어 있으면 전송됩니다.",
        "entry_delay_started": "보호된 센서가 경보가 완전히 발령되기 전에 진입 지연을 시작하면 전송됩니다.",
        "entry_delay_started_actionable": "진입 지연이 시작되고 동작 버튼이 켜져 있으면 전송됩니다.",
        "entry_delay_action_disarm_accepted": "진입 지연 해제가 성공하면 동작한 기기로 전송됩니다.",
        "entry_delay_action_disarm_rejected": "진입 지연 해제가 거부되면 동작한 기기로 전송됩니다.",
        "phone_departure_quick_arm_prompt": "프로필이 빠른 경비 승인을 요청하면 설정된 이탈 기기로 전송됩니다.",
        "smart_arm_confirmation": "스마트 경비 트리거에 확인이 필요할 때 경비를 설정할 수 있는 휴대전화로 전송됩니다.",
        "phone_departure_arm_success": "휴대폰 이탈 경비 설정 요청이 성공하면 전송됩니다.",
        "phone_departure_arm_blocked": "경보가 이미 경비 중인 경우처럼 휴대폰 이탈 경비 설정 요청이 차단되면 전송됩니다.",
        "phone_departure_arm_failed": "휴대폰 이탈 경비 설정 요청이 일반 검증에 실패하면 전송됩니다.",
        "phone_departure_arm_skipped": "휴대폰 이탈 프로필이 의도적으로 경비 설정 또는 프롬프트를 건너뛰면 전송됩니다.",
        "arm_request_already_armed": "경보가 이미 경비 중이어서 경비 설정 요청이 거부되면 전송됩니다.",
        "sensor_tamper": "MQTT 센서가 변조를 보고하면 전송됩니다.",
        "sensor_battery_low": "MQTT 센서가 배터리 부족을 보고하면 전송됩니다.",
        "sensor_offline": "MQTT 센서가 오프라인으로 보고하거나 감시 시간보다 오래 메시지를 보내지 않으면 전송됩니다.",
        "alarm_action_silence_accepted": "알림에서 사이렌 끄기가 성공하면 동작한 기기로 전송됩니다.",
        "alarm_action_silence_rejected": "알림에서 사이렌 끄기가 실패하면 동작한 기기로 전송됩니다.",
        "armed_with_open_sensors": "문, 창문 또는 접점이 아직 열려 있는 상태에서 경보가 경비 설정되면 전송됩니다.",
        "user_absence_started": "부재 중인 사람의 휴대폰에 부재가 시작되거나 종료 시간이 바뀔 때 전송됩니다. until-text 플레이스홀더는 「까지」 다음에 종료 시간이 오거나 「누군가 부재를 종료할 때까지」로 표시됩니다.",
        "user_absence_ended": "부재가 종료되거나 만료되면 해당 사람의 휴대폰으로 전송됩니다.",
        "tag_used": "관리자에게 알리도록 설정된 태그를 누군가 사용하면 관리자에게 전송됩니다."
      },
      "actionable": {
        "title": "동작 가능",
        "description": "경보 및 SOS/강요 이벤트에 선택적 모바일 알림 버튼을 추가합니다. 이 기능이 꺼져 있는 동안 기존 알림은 바뀌지 않습니다.",
        "defaultOff": "기본적으로 꺼져 있습니다. 신뢰할 수 있는 모바일 앱 기기에서만 켜세요. PIN으로 보호되는 동작은 계속 유효하며, 누를 때 현재 경보 또는 SOS 상태와 대조하여 확인됩니다.",
        "enable": "동작 가능한 알림 사용",
        "enableHelp": "RUBISE가 선택한 모바일 알림에 보안 동작 버튼을 붙일 수 있도록 허용합니다.",
        "openUri": "RUBISE URI 열기",
        "openUriHelp": "RUBISE 열기 동작에서 사용하는 URI입니다. 예: /lovelace 또는 대시보드 경로.",
        "openRubise": "RUBISE 열기 동작 표시",
        "requireUnlock": "지원되는 경우 기기 잠금 해제 필요",
        "expiration": "동작 최대 유효 시간(초)",
        "expirationHelp": "시간 제한이 없으면 0을, 아니면 60~604800초를 사용하세요. 버튼은 일회용이며, 같은 사건, 경보 상태, 기기 지정, 사용자 권한이 계속 적용되는 동안에만 작동합니다.",
        "display": {
          "title": "동작 가능한 알림 표시",
          "description": "모바일 기기에서 동작 가능한 경보 및 SOS 알림이 표시되는 방식을 제어합니다. 대체 모드는 보이는 알림에만 영향을 주며 이전 PIN 보호 동작을 취소하지 않습니다.",
          "mode": "동작 가능한 알림 표시 모드",
          "compatibility": "호환 모드",
          "compatibilityDescription": "현재 알림 동작을 유지합니다. 호환성이 가장 좋으며 기존 시스템의 기본값입니다.",
          "replace_per_incident": "사건별 대체",
          "replace_per_incidentDescription": "경보 또는 SOS 사건마다 동작 가능한 알림 하나만 표시합니다. 진입 지연, 발령, 반복 알림, 에스컬레이션 업데이트가 지원되는 모바일 앱에서 이전 사건 알림을 대체합니다.",
          "clear_then_replace": "지운 후 대체",
          "clear_then_replaceDescription": "업데이트된 알림을 보내기 전에 이전에 표시된 사건 알림을 지웁니다. 사건별 대체가 Android 기기에서 안정적으로 작동하지 않을 때만 사용하세요.",
          "warning": "알림 표시 방식에만 영향을 줍니다. 이전 알림의 PIN 보호 동작은 계속 유효한 PIN이 필요하며 현재 경보 또는 SOS 상태와 대조하여 평가됩니다."
        },
        "alarm": {
          "title": "경보 발령 동작",
          "description": "경보 발령 알림에 안전한 동작을 추가합니다. 경비 해제는 항상 PIN을 요청하며 일반 경보 파이프라인을 거칩니다.",
          "enable": "경보 동작 사용",
          "enableHelp": "경보 발령 알림에 동작을 붙입니다.",
          "disarmWithPin": "PIN으로 경비 해제 표시",
          "pinSafety": "알림에서의 경비 해제는 PIN 검증이나 잠금을 절대 우회하지 않습니다. PIN으로 보호되는 동작은 이전 알림에서도 사용할 수 있지만 항상 현재 경보 상태를 기준으로 실행됩니다.",
          "reminderActions": "경보 반복 알림에 동작 표시",
          "silenceSiren": "사이렌 끄기(경보는 계속 발령 상태이며, 모든 RUBISE 패널이 조용해지고 자동화는 이벤트를 받음)",
          "falseAlarm": "오경보로 표시(경비를 해제하고 사건을 오경보로 기록)"
        },
        "sos": {
          "title": "SOS / 강요 동작",
          "description": "SOS/강요 알림에 확인, 종료, 열기 동작을 추가합니다. 종료는 설정된 정책으로 계속 보호됩니다.",
          "enable": "SOS / 강요 동작 사용",
          "enableHelp": "SOS/강요 사건 알림에 동작을 붙입니다.",
          "acknowledge": "확인 동작 표시",
          "acknowledgePolicy": "확인 정책",
          "acknowledgePolicyHelp": "알림에서 확인할 때 관리자 PIN이 필요한지 선택하세요.",
          "clear": "종료 동작 표시",
          "clearPolicy": "종료 정책",
          "clearPolicyHelp": "알림에서 활성 사건을 종료하는 방식을 선택하세요.",
          "trustedDevices": "신뢰된 종료 기기",
          "trustedDevicesHelp": "선택한 모바일 기기만 관리자 PIN 없이 종료할 수 있습니다. 가급적 적게 사용하세요.",
          "noMobileDevices": "설정된 모바일 앱 알림 기기가 없습니다.",
          "safety": "무음 강요는 일반 화면에서 차분하게 유지됩니다. 관리자 PIN SOS 동작은 계속 유효하며 현재 사건에 적용됩니다. PIN 없이 신뢰된 동작은 원래 사건으로 범위가 제한됩니다.",
          "reminderActions": "SOS / 강요 반복 알림에 동작 표시"
        },
        "policies": {
          "no_pin": "PIN 없음",
          "admin_pin": "관리자 PIN 필요",
          "trusted_device_no_pin": "신뢰된 기기, PIN 없음",
          "disabled": "사용 안 함"
        },
        "confirmations": {
          "title": "동작 결과 확인",
          "description": "알림 동작이 처리된 후 RUBISE가 이를 누른 기기에 최선을 다한 확인 알림을 보낼 수 있습니다.",
          "enable": "동작 결과 확인 사용",
          "enableHelp": "확인은 동작한 기기에만 전송되며 입력한 PIN 텍스트는 절대 포함하지 않습니다.",
          "accepted": "수락 확인 보내기",
          "rejected": "거부 확인 보내기",
          "expired": "만료 또는 더 이상 적용되지 않음 확인 보내기",
          "silentDuressStyle": "무음 강요 확인 스타일",
          "silentDuressStyleHelp": "무음 강요 동작이 성공했을 때 얼마나 자세한 내용을 보낼지 선택하세요.",
          "bestEffort": "확인 전달은 최선을 다하는 방식입니다. 확인 알림이 실패해도 완료된 동작을 되돌리지 않습니다.",
          "styles": {
            "none": "확인 없음",
            "generic": "일반 확인",
            "full": "긴급 상황 전체 상세"
          }
        },
        "entryDelay": {
          "title": "진입 지연 동작",
          "description": "경보 발령 전의 진입 지연 경고에 안전한 동작을 추가합니다. 경보가 완전히 발령되기 전에 전송됩니다.",
          "enable": "진입 지연 동작 사용",
          "enableHelp": "진입 지연 경고 알림에 동작을 붙입니다.",
          "disarmWithPin": "PIN으로 경비 해제 표시",
          "pinSafety": "진입 지연 해제는 항상 PIN을 요청하며 일반 경보 파이프라인을 사용합니다. 이전 PIN 동작은 현재 상태와 PIN 검증이 허용할 때만 수락됩니다."
        },
        "secureDevice": {
          "unassigned": "지정되지 않음",
          "profiles": {
            "personal": "개인",
            "notification_only": "알림 전용",
            "shared_alarm_interface": "경보 패널"
          },
          "policies": {
            "secure_device": "보안 기기 승인",
            "secure_device_with_pin_fallback": "보안 기기, PIN 대체 가능",
            "rubise_pin": "RUBISE PIN"
          },
          "notConfigured": "PIN 또는 알림 전용",
          "openCredentialManager": "기기 지정 관리",
          "configured": "보안 승인 설정됨",
          "title": "보호된 동작 승인",
          "globalPolicy": "전역 보호 동작 정책",
          "policyHelp": {
            "rubise_pin": "기존의 인라인 RUBISE PIN 워크플로를 유지합니다.",
            "secure_device": "준비된 지정 개인 기기에만 일회용 보안 승인 버튼을 제공합니다.",
            "secure_device_with_pin_fallback": "보안 기기 승인을 우선하며, 기능이나 준비 상태를 사용할 수 없으면 기존 PIN 워크플로를 생성합니다."
          },
          "sosUnchanged": "SOS 확인과 종료는 계속 기존 PIN 또는 명시적으로 신뢰된 기기 정책을 사용합니다.",
          "description": "경보 동작의 시스템 전체 기본값을 선택하세요. 기기 지정, 사용 프로필, 기능, 동작별 재정의는 자격 증명 관리에서 관리합니다."
        }
      },
      "rulesPanel": {
        "title": "알림 규칙",
        "description": "경보, SOS, 센서, 시스템 알림 이벤트를 누가 받을지 선택합니다. 해결되지 않은 이벤트의 반복 알림을 설정합니다.",
        "eventRouting": "이벤트 라우팅",
        "repeatPolicies": "반복 / 반복 알림 정책",
        "reminderPolicy": "계속 발령 중 반복 알림 정책",
        "reminderPolicyDescription": "경보 또는 SOS 상태가 해결되지 않았을 때 후속 알림을 보냅니다.",
        "remindersAreFollowUps": "반복 알림은 새로운 경보 이벤트가 아닙니다. 해결되지 않은 경보 또는 SOS 상태에 대한 후속 알림입니다.",
        "diagnostics": "규칙 진단",
        "diagnosticsDescription": "현재 라우팅 설정의 간단한 개수입니다.",
        "routingCount": "이벤트 경로 {count}개",
        "enabledDevicesCount": "사용 중인 기기 {count}대",
        "followsRule": "변경하기 전까지 “{rule}” 규칙을 따릅니다.",
        "phoneChoices": "사람들의 휴대폰에서",
        "safetyLocked": "안전 알림: 항상 켜짐. 휴대폰에서는 모든 알림을 끄는 것만 가능합니다.",
        "alwaysOn": "항상 켜짐(사용자가 끌 수 없음)",
        "whoCanTurnOn": "켤 수 있는 다른 사람",
        "optIn": {
          "anyone": "누구나",
          "admins": "관리자만",
          "none": "아무도 없음"
        },
        "ringThrough": "무음 및 방해 금지 모드에서도 알림",
        "ringThroughHelp": "휴대폰의 무음과 방해 금지 모드를 통과합니다. 각 RUBISE 휴대폰은 여전히 자체 설정을 따르며, 진동은 진동으로 유지됩니다."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "계속 발령 중 활동 반복 알림",
          "description": "쿨다운 후에도 경보가 계속 발령 중이면 반복 알림을 보냅니다."
        },
        "activityGateDescription": "활동 기반 모드는 쿨다운 후 새로운 센서 활동을 기다립니다. 타이머 모드는 경보가 계속 발령 중인 상태에서 쿨다운이 끝나면 보냅니다. 추가 대상에 알리거나 자동화를 실행하려면 에스컬레이션을 사용하세요.",
        "requireNewSensorEvent": "새로운 센서 활동 필요",
        "requireNewSensorEventDescription": "켜면 쿨다운 후 새로운 센서 활동이 발생한 뒤에만 반복 알림이 전송됩니다. 경보가 계속 발령 중일 때 타이머 기반 반복 알림을 보내려면 끄세요.",
        "useWatchdogDelay": "발령 유지 시간을 쿨다운으로 사용",
        "useWatchdogDelayDescription": "경비 모드의 발령 유지 시간을 활동 반복 알림 쿨다운으로 사용합니다.",
        "customDelay": "활동 반복 알림 쿨다운",
        "customDelayDescription": "경보가 발령된 후 또는 이전 활동 반복 알림 이후 이 시간이 지난 다음에 새로운 센서 활동이 발생해야 합니다.",
        "actionableReminder": "동작 가능한 반복 알림",
        "actionableReminderDescription": "동작 가능한 알림이 켜져 있으면 반복 알림에 지원되는 동작을 포함할 수 있습니다. 반복 알림 자체는 이 탭에서 계속 제어합니다.",
        "actionableReminderActive": "지원되는 모바일 기기로 보낼 때 반복 알림에 새 동작 버튼이 포함됩니다."
      },
      "individualDevices": "개별 기기",
      "history": {
        "title": "기록",
        "heading": "알림 기록",
        "description": "RUBISE Home Alarm의 최근 알림 전달 시도입니다. 기록은 최대 7일 동안 보관되며 자동으로 정리됩니다.",
        "retention": "보존 기간",
        "retentionDays": "{days}일",
        "retentionHelp": "알림 기록은 영구적인 사건 저장소가 아니라 전달 문제 해결을 위한 단기 기록입니다.",
        "storeMessagePreview": "알림 메시지 미리보기를 기록에 저장",
        "storeMessagePreviewWarning": "메시지 미리보기에는 경보 및 가구 정보가 포함될 수 있습니다. 전달 문제 해결이 필요한 경우가 아니면 끄세요.",
        "retry": "다시 시도",
        "clearHistory": "알림 기록 지우기",
        "clearHistoryConfirm": "알림 기록을 지울까요? 경보 기록, SOS 기록, 사건, 알림 설정은 영향을 받지 않습니다.",
        "clearHistoryDone": "알림 기록을 지웠습니다.",
        "clearHistoryFailed": "알림 기록을 지우지 못했습니다.",
        "settingsSaved": "알림 기록 설정이 저장되었습니다.",
        "settingsFailed": "알림 기록 설정을 저장하지 못했습니다.",
        "last24Hours": "최근 24시간",
        "last2Days": "최근 2일",
        "last3Days": "최근 3일",
        "last7Days": "최근 7일",
        "customRange": "사용자 지정 범위",
        "timeRange": "기간",
        "destinationDevice": "대상 기기",
        "destinationGroup": "대상 그룹",
        "result": "결과",
        "categoryFilter": "분류",
        "allDevices": "모든 기기",
        "allGroups": "모든 그룹",
        "allResults": "모든 결과",
        "allCategories": "모든 분류",
        "clearFilters": "필터 지우기",
        "loadMore": "더 불러오기",
        "noRecords": "이 기간에는 알림 시도가 없습니다. 테스트 알림을 보내거나 다음 RUBISE 이벤트를 기다리세요.",
        "noMatches": "이 필터와 일치하는 알림이 없습니다.",
        "historyUnavailable": "알림 기록을 일시적으로 사용할 수 없습니다. RUBISE는 계속 알림을 정상적으로 보낼 수 있습니다.",
        "unknownDestination": "알 수 없는 대상",
        "viaGroup": "{group} 경유",
        "viewDetails": "보기",
        "directDevice": "직접 기기",
        "defaultSeverity": "기기 기본값",
        "detailTitle": "알림 {status}",
        "messagePreview": "메시지 미리보기",
        "column": {
          "time": "시간",
          "result": "결과",
          "destination": "대상",
          "reason": "사유",
          "category": "분류",
          "delivery": "전달",
          "details": "상세 정보"
        },
        "status": {
          "accepted": "수락됨",
          "failed": "실패",
          "skipped": "건너뜀",
          "pending": "대기 중",
          "interrupted": "중단됨"
        },
        "resultHelp": {
          "accepted": "Home Assistant가 알림 서비스 요청을 수락했습니다.",
          "failed": "RUBISE가 알림 요청을 제대로 제출하지 못했습니다.",
          "skipped": "RUBISE가 의도적으로 이 알림을 제출하지 않았습니다.",
          "pending": "알림 요청이 아직 최종 결과에 도달하지 않았습니다.",
          "interrupted": "최종 결과를 알기 전에 RUBISE가 재시작되었거나 다시 로드되었습니다."
        },
        "category": {
          "alarm_lifecycle": "경보 수명 주기",
          "actionable_alarm": "동작 가능한 경보",
          "sos_duress": "SOS / 강요",
          "sensor_alerts": "센서 알림",
          "temporary_access": "임시 접근",
          "phone_departure": "휴대폰 이탈 경비 설정",
          "system": "시스템",
          "test": "테스트"
        },
        "detail": {
          "result": "결과",
          "time": "시간",
          "destination": "대상",
          "originalRoute": "원래 경로",
          "category": "분류",
          "reason": "사유",
          "severity": "심각도",
          "deliveryBehavior": "전달 동작",
          "language": "언어",
          "actionable": "동작 가능",
          "availableActions": "사용 가능한 동작",
          "sourceEvent": "원본 이벤트",
          "failureReason": "실패 사유",
          "messagePreview": "메시지 미리보기",
          "sendAttemptedAt": "전송 시도",
          "haAcceptedAt": "Home Assistant가 수락함",
          "deviceDelivery": "기기 전달 확인",
          "receipt": "Companion 수신 확인",
          "interaction": "상호작용",
          "deliveryResolutionSource": "확인 출처",
          "messageEditorScope": "메시지 편집기 범위",
          "effectiveNotificationMode": "유효 기기 모드",
          "alarmMode": "경비 모드 스냅샷",
          "modeNotificationSeverity": "모드 알림 심각도",
          "requestedDeliveryBehavior": "요청된 전달 동작",
          "effectiveDeliveryBehavior": "유효 전달 동작",
          "authorizationMethod": "승인 방법",
          "assignedUser": "지정된 사용자",
          "authorizationResult": "승인 결과",
          "authorizationReason": "승인 사유"
        },
        "reason": {
          "alarmTriggered": "{sensor_name}에 의해 경보 발령",
          "entryDelay": "{sensor_name}에 대한 진입 지연 시작",
          "stillTriggeredActivity": "경보가 {minutes}분 동안 발령 중입니다",
          "alarmEscalation": "해결되지 않은 경보 발령에 대한 에스컬레이션",
          "sos": "SOS / 강요 사건 알림",
          "sensorAlert": "센서 알림 규칙 {rule_name}",
          "temporaryAccess": "{user_name}의 임시 접근 알림",
          "locationAutoArm": "{profile_name}의 휴대폰 이탈 경비 설정 알림",
          "test": "테스트 알림",
          "system": "시스템 알림"
        },
        "sentAt": "{time}에 Home Assistant로 전송됨",
        "acceptedAt": "{time}에 Home Assistant가 수락함",
        "notSent": "전송되지 않음",
        "notAccepted": "아직 수락되지 않음",
        "deviceDelivery": {
          "not_available": "이 대상에는 기기 전달 수신 확인을 사용할 수 없습니다. Home Assistant가 요청을 수락했지만, RUBISE는 휴대폰에 표시되었는지 증명할 수 없습니다.",
          "not_confirmed": "기기에서 확인되지 않았습니다.",
          "confirmed": "기기에서 확인되었습니다.",
          "failed": "기기 전달에 실패했습니다."
        },
        "receiptThreshold": "수신 확인 제한 시간(분)",
        "receiptThresholdHelp": "이 시간이 지나면 Companion 수신 확인이 없는 수락된 모바일 알림은 수신 확인이 관찰되지 않음으로 표시됩니다. 허용 범위: 5–60분.",
        "receiptUntil": "{time}까지 대기 중",
        "receiptState": {
          "not_requested": "수신 확인을 요청하지 않았습니다.",
          "awaiting_receipt": "Companion 수신 확인을 기다리는 중입니다.",
          "receipt_confirmed": "Companion 수신이 확인되었습니다.",
          "receipt_confirmed_late": "제한 시간 이후 Companion 수신이 확인되었습니다.",
          "receipt_event_unmatched": "Companion 수신 이벤트가 확인되었지만 일치하지 않았습니다.",
          "no_receipt_observed": "Companion 수신이 관찰되지 않았습니다.",
          "unsupported": "이 대상에는 수신 확인 추적이 지원되지 않습니다."
        },
        "receiptMatch": {
          "device_alias": "일치한 기기",
          "no_device_id": "기기 ID 없이 일치함",
          "token_only": "수신 확인 토큰으로 일치함",
          "fallback_correlation": "알림 메타데이터로 일치함",
          "fallback_content": "알림 내용으로 일치함",
          "fallback_message": "알림 메시지로 일치함"
        },
        "receiptDiagnosticsTitle": "최근 Companion 수신 이벤트를 일치시킬 수 없었습니다.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "휴대폰이 수신 이벤트를 보냈지만 RUBISE가 이를 알림 기록 하나와 일치시킬 수 없었습니다.",
          "unmatched_cleared_event": "휴대폰이 해제 이벤트를 보냈지만 RUBISE가 이를 알림 기록 하나와 일치시킬 수 없었습니다.",
          "ambiguous_tokenless_receipt": "수신 이벤트에 전달 토큰이 없었고 대기 중인 알림 둘 이상과 일치했습니다.",
          "receipt_not_requested": "이벤트가 Companion 수신 확인을 요청하지 않은 알림과 일치했습니다."
        },
        "interactionState": {
          "none": "사용된 알림 동작 없음.",
          "action_used": "알림 동작이 사용되었습니다.",
          "notification_cleared": "알림이 해제되었습니다."
        },
        "deliveryBehavior": {
          "device_default": "기기 기본값",
          "info": "정보",
          "warning": "경고",
          "critical": "심각",
          "emergency": "긴급",
          "rule_severity": "규칙 심각도"
        },
        "notificationMode": {
          "silent": "무음",
          "vibrate": "진동",
          "sound": "소리"
        },
        "messageEditorScope": {
          "device": "기기",
          "language": "언어",
          "event": "이벤트"
        },
        "resolutionSource": {
          "device_default": "알림 기기 기본값",
          "message_editor_rule_severity": "메시지 편집기 규칙 심각도",
          "fallback_device_default": "안전한 기기 기본값 대체",
          "message_editor_event": "메시지 편집기 이벤트 재정의",
          "message_editor_device": "메시지 편집기 기기 재정의",
          "message_editor_language": "메시지 편집기 언어 재정의",
          "arm_mode": "경비 모드 사건 스냅샷",
          "message_editor_device_default": "명시적인 메시지 편집기 기기 기본값",
          "arm_mode_device_default": "경비 모드 기기 기본값 정책"
        },
        "authorizationResults": {
          "accepted": "수락됨",
          "rejected": "거부됨"
        },
        "authorizationMethods": {
          "secure_device": "보안 기기 승인",
          "trusted_device": "명시적으로 신뢰된 기기",
          "rubise_pin": "RUBISE PIN"
        }
      },
      "compatibility": {
        "targetType": "대상 유형",
        "targetTypes": {
          "generic": "알림 대상",
          "mobileApp": "모바일 앱",
          "eventOutput": "이벤트 출력",
          "notifyEntity": "Notify 엔티티",
          "html5Push": "브라우저 푸시(HTML5)",
          "legacyNotifyService": "레거시 notify 서비스"
        },
        "outputMode": "출력 모드",
        "payloadPreset": "페이로드 프리셋",
        "payloadProfile": "페이로드 프로필",
        "addEventOutput": "이벤트 출력 추가",
        "capabilityCount": "기능 {{count}}개",
        "capabilitiesTitle": "전송 기능",
        "addTarget": "알림 대상 추가",
        "eventOutputSummary": "{{preset}} 페이로드 프리셋을 사용해 {{mode}} 모드로 개인정보를 보호한 Home Assistant 이벤트를 발생시킵니다.",
        "capabilitiesHelp": "설정은 이 대상이 표현할 수 있는 기능으로 제한됩니다. 지원되지 않는 모바일 소리, 중요 알림 볼륨, 동작 컨트롤은 적용되지 않습니다.",
        "eventOutputPrivacy": "이벤트 출력은 제한된 범위의 개인정보 보호 처리된 봉투를 노출합니다. PIN, 동작 토큰, 자격 증명, 원시 알림 서비스 설정은 절대 포함하지 않습니다.",
        "capabilityCount_one": "기능 {{count}}개"
      },
      "targets": {
        "status": {
          "ready": "준비됨",
          "disabled": "사용 안 함",
          "needs_attention": "확인 필요"
        },
        "rubiseApp": "RUBISE 앱",
        "assignedUser": "{{user}}에게 지정됨",
        "companionApp": "Companion 앱"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant 엔티티",
          "manual": "수동",
          "keypad": "키패드",
          "card_gesture": "카드 제스처",
          "esphome_panel": "ESPHome 패널",
          "pin": "PIN",
          "service": "서비스",
          "test": "테스트",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "스마트 경보 카드",
          "esphome": "ESPHome",
          "manual_test": "설정 패널 테스트"
        },
        "results": {
          "success": "성공",
          "failure": "실패",
          "failed": "실패함",
          "error": "오류",
          "accepted": "수락됨",
          "rejected": "거부됨",
          "expired": "만료됨",
          "cancelled": "취소됨",
          "canceled": "취소됨",
          "no_longer_applies": "더 이상 적용되지 않음",
          "ok": "확인"
        },
        "reasons": {
          "invalid_pin": "잘못된 PIN",
          "pin_required": "PIN 필요",
          "code_required": "코드 필요",
          "locked_out": "잠김",
          "lockout": "잠김",
          "permission_denied": "권한 거부됨",
          "not_allowed": "허용되지 않음",
          "already_disarmed": "이미 해제됨",
          "already_armed": "이미 경비 중",
          "backend_error": "백엔드 오류",
          "ha_unavailable": "Home Assistant 사용 불가",
          "open_sensors": "열린 센서",
          "location_fix_unconfirmed": "위치를 확인할 수 없었습니다"
        },
        "incident_types": {
          "duress": "강요",
          "emergency": "긴급 상황",
          "sos_incident": "SOS 사건",
          "duress_incident": "강요 사건",
          "alarm_notification": "경보 알림",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT 브리지",
      "description": "Home Assistant MQTT를 통해 RUBISE Home Alarm 상태, 이벤트, 명령, 선택적 센서 이벤트를 연결합니다.",
      "general": {
        "enable": "MQTT 브리지 사용",
        "status": "MQTT 상태",
        "baseTopic": "기본 토픽",
        "baseTopicHelp": "기본 토픽 접두사로 사용됩니다. 기존 사용자 지정 토픽은 덮어쓰지 않습니다.",
        "qos": "QoS",
        "qosHelp": "MQTT 서비스 품질: 0, 1 또는 2."
      },
      "publishing": {
        "title": "게시",
        "availability": "가용성 게시",
        "availabilityTopic": "가용성 토픽",
        "state": "상태 게시",
        "stateTopic": "상태 토픽",
        "status": "상세 상태 게시",
        "statusTopic": "상태 토픽",
        "events": "이벤트 게시",
        "eventTopic": "이벤트 토픽",
        "sensorActivity": "센서 활동 게시",
        "sensorActivityHelp": "사용 설정한 경우에만 정규화된 센서 활동을 게시합니다.",
        "retainState": "상태 보존",
        "retainStateHelp": "새 구독자를 위해 최신 단순 경보 상태를 유지합니다.",
        "retainStatus": "상태 정보 보존",
        "retainStatusHelp": "새 구독자를 위해 최신 상세 상태 JSON을 유지합니다.",
        "retainEvents": "이벤트 보존"
      },
      "commands": {
        "title": "명령",
        "enable": "명령 토픽 사용",
        "enableHelp": "MQTT 페이로드가 기존 PIN 검증을 거쳐 경비 설정/해제/상태 동작을 요청할 수 있게 허용합니다.",
        "commandTopic": "명령 토픽",
        "requireCode": "명령에 PIN 필요",
        "requireCodeHelp": "권장. PIN은 기록되거나 게시되지 않습니다.",
        "allowArmWithoutCode": "PIN 없는 경비 설정 허용",
        "allowArmWithoutCodeHelp": "PIN 요구가 사용 안 함일 때만 적용됩니다.",
        "allowDisarmWithoutCode": "PIN 없는 경비 해제 허용",
        "allowDisarmWithoutCodeHelp": "브로커와 네트워크를 완전히 신뢰하는 경우가 아니면 강력히 권장하지 않습니다.",
        "publishResults": "명령 결과 게시",
        "publishResultsHelp": "PIN 값을 노출하지 않고 수락/거부 결과를 게시합니다.",
        "commandResultTopic": "명령 결과 토픽",
        "allowedSources": "허용되는 소스",
        "allowedSourcesHelp": "쉼표로 구분한 소스 이름입니다. 비워 두면 모든 소스를 허용합니다."
      },
      "sensors": {
        "title": "MQTT 센서",
        "enableGeneric": "일반 센서 이벤트 토픽 사용",
        "enableGenericHelp": "설정된 토픽에서 정규화된 JSON 센서 이벤트를 수락합니다.",
        "sensorEventTopic": "센서 이벤트 토픽",
        "allowUnknown": "알 수 없는 센서 허용",
        "allowUnknownHelp": "알 수 없는 MQTT 센서는 이 옵션이나 자동 승격이 켜져 있을 때만 활동을 기록할 수 있습니다.",
        "autoPromote": "알 수 없는 센서 자동 승격",
        "autoPromoteHelp": "새 MQTT 센서 ID에 대해 센서 관리자 레코드를 만듭니다.",
        "ignoreRetained": "보존된 센서 이벤트 무시",
        "ignoreRetainedHelp": "권장. 보존된 MQTT 센서 메시지는 보통 경보를 발령하면 안 됩니다.",
        "enableBindings": "MQTT 센서 바인딩 사용",
        "enableBindingsHelp": "관리되는 센서의 센서 관리자 MQTT 상태 토픽 바인딩을 구독합니다."
      },
      "discovery": {
        "title": "검색 / 고급",
        "enable": "MQTT 검색 사용",
        "enableHelp": "외부 소비자 또는 보조 Home Assistant 인스턴스를 위해 선택적 MQTT 검색 구성을 게시합니다.",
        "prefix": "검색 접두사",
        "publishAlarmPanel": "경보 제어판 검색 게시",
        "publishBinarySensors": "알려진 센서 이진 검색 게시",
        "managedSensorSources": "관리되는 센서 소스",
        "managedSensorSourcesHelp": "MQTT 검색은 RF Bridge, MQTT, ESPHome, HA 엔티티 바인딩, 수동 추가 센서를 포함한 RUBISE Home Alarm 관리 센서를 노출합니다.",
        "sourceMqtt": "MQTT 센서",
        "sourceRfBridge": "RF Bridge 센서",
        "sourceEsphome": "ESPHome 센서",
        "sourceHaEntity": "HA 엔티티 바인딩 센서",
        "sourceManual": "사용자 지정 / 수동 센서",
        "warning": "MQTT 검색은 외부 MQTT 소비자 또는 보조 Home Assistant 인스턴스용입니다. 같은 Home Assistant 인스턴스에서 켜면 엔티티가 중복 생성될 수 있습니다.",
        "publishSensorActivity": "센서별 상태 토픽 게시",
        "publishSensorActivityHelp": "MQTT 검색 이진 센서가 ON/OFF 상태 업데이트를 받으려면 필요합니다.",
        "retainDiscovery": "검색 구성 보존",
        "retainDiscoveryHelp": "외부 소비자가 재연결 후에도 검색 설정을 유지하도록 권장합니다.",
        "alarmPanelUnavailable": "명령 처리에 여전히 PIN을 인식하는 보안 동작이 필요한 동안에는 경보 검색을 사용할 수 없습니다. MQTT 명령이 켜져 있고 경비 설정/해제가 모두 PIN 없이 명시적으로 허용된 경우에만 안전해집니다.",
        "statusWarning": "검색 경고: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "경보 제어판 검색을 건너뛰었습니다({{value}}).",
          "binary_sensor_state_topics_disabled": "센서 검색은 켜져 있지만 센서별 상태 토픽이 꺼져 있어 검색된 센서가 업데이트되지 않습니다.",
          "skipped_rf_bridge_duplicates": "중복 엔티티를 피하기 위해 RF Bridge 센서를 건너뛰었습니다: {{value}}.",
          "stale_discovery_clear_failed": "이전 검색 구성을 지울 수 없었습니다.",
          "discovery_publish_failed": "게시에 실패한 검색 구성: {{value}}."
        }
      },
      "actions": {
        "testPublish": "테스트 게시",
        "reload": "MQTT 브리지 다시 로드",
        "publishDiscovery": "지금 검색 게시",
        "clearDiscovery": "검색 구성 지우기"
      },
      "warnings": {
        "security": "MQTT 명령으로 경보를 제어할 수 있습니다. 신뢰할 수 있는 브로커와 네트워크에서만 명령 토픽을 켜세요.",
        "commands": "경비 해제 명령에는 PIN이 필요해야 합니다. 보존된 명령 메시지는 절대 게시하지 마세요.",
        "retainedEvents": "보존된 이벤트는 구독자를 혼란스럽게 할 수 있습니다. 필요하다는 것을 확실히 알지 못하면 꺼 두세요."
      },
      "status": {
        "available": "사용 가능",
        "unavailable": "MQTT 사용 불가",
        "disabled": "사용 안 함",
        "subscriptions": "활성 구독 {{count}}개",
        "lastError": "마지막 오류: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT 브리지 다시 로드에 실패했습니다.",
        "testPublishFailed": "MQTT 테스트 게시에 실패했습니다.",
        "discoveryPublishFailed": "MQTT 검색 게시에 실패했습니다.",
        "discoveryClearFailed": "MQTT 검색 지우기에 실패했습니다."
      },
      "tagReaders": {
        "help": "MQTT 태그 리더기는 설정된 MQTT 토픽의 스캔을 수락합니다. 리더기는 먼저 사용자를 식별하며, 모든 경보 동작은 여전히 일반 RUBISE 경보 파이프라인을 사용합니다.",
        "safety": "알 수 없는 리더기와 알 수 없는 자격 증명은 무시됩니다. 보존된 MQTT 스캔 메시지는 거부되며 실패한 PIN 시도로 계산되지 않습니다.",
        "saved": "MQTT 태그 리더기가 저장되었습니다.",
        "deleted": "MQTT 태그 리더기가 삭제되었습니다.",
        "saveFailed": "MQTT 태그 리더기를 저장하지 못했습니다.",
        "deleteFailed": "MQTT 태그 리더기를 삭제하지 못했습니다.",
        "noTopic": "설정된 토픽 없음",
        "lastScan": "마지막 스캔: {{time}}",
        "name": "리더기 이름",
        "topic": "MQTT 토픽",
        "payloadFormat": "페이로드 형식",
        "payloadFormats": {
          "plain": "일반 텍스트",
          "json": "JSON"
        },
        "jsonPath": "JSON 경로",
        "format": "자격 증명 형식",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "외부 UID"
        },
        "normalization": {
          "label": "UID 정규화",
          "raw": "원본",
          "upperHex": "대문자 16진수",
          "lower": "소문자 텍스트",
          "stripSeparators": "구분자 제거",
          "help": "알려진 별칭과 일치시키기 전에 스캔된 자격 증명 값을 정규화합니다."
        },
        "operationMode": "리더기 모드",
        "modes": {
          "authenticatePending": "대기 중인 동작 인증",
          "identityOnly": "식별만",
          "directAction": "직접 동작"
        },
        "authenticationPolicy": "인증 정책",
        "authPolicies": {
          "tagOnly": "태그만",
          "tagThenPin": "태그 후 PIN"
        },
        "directAction": "직접 동작",
        "directActions": {
          "none": "직접 동작 없음",
          "armHome": "재택 경비",
          "armAway": "외출 경비",
          "armNight": "야간 경비",
          "disarm": "경비 해제"
        },
        "cooldown": "스캔 쿨다운(초)",
        "empty": "아직 설정된 MQTT 태그 리더기가 없습니다.",
        "add": "MQTT 태그 리더기 추가",
        "subscriptionCount": "태그 리더기 구독 {{count}}개",
        "defaultName": "MQTT 태그 리더기",
        "readerIdentity": "리더기 식별 정보",
        "scanFormat": "수신 스캔 형식",
        "authenticationBehavior": "인증 동작",
        "safetyTiming": "안전 및 타이밍",
        "nameHelp": "RUBISE Home Alarm에 표시되는 표시 이름입니다.",
        "topicHelp": "이 리더기가 태그 스캔을 게시하는 정확한 토픽입니다.",
        "payloadFormatHelp": "리더기가 자격 증명을 일반 텍스트로 보낼지 JSON 페이로드 안에 담아 보낼지 선택하세요. 일반 텍스트는 페이로드 전체를 자격 증명 값으로 사용합니다.",
        "jsonPathHelp": "스캔된 태그 또는 UID를 담고 있는 JSON 필드입니다.",
        "formatHelp": "RUBISE가 이 리더기의 자격 증명 값을 해석하는 방식입니다.",
        "pendingActionHelp": "스캔에 성공하면 허용된 스마트 경보 카드 동작 하나를 30초 동안 승인합니다. 관리되는 패널은 먼저 동작을 표시한 다음 스캔을 요청할 수도 있습니다.",
        "identityOnlyHelp": "스캔은 알려진 자격 증명을 식별하지만 경보 상태를 변경하지 않습니다.",
        "directActionHelp": "스캔으로 일반 경보 파이프라인을 통해 선택한 동작을 요청할 수 있습니다.",
        "authenticationPolicyHelp": "태그만으로 충분한지, 이 리더기에 PIN도 필요한지 선택하세요.",
        "modeReview": "이 리더기는 이전에 여기에서 '{{chosen}}'(으)로 설정되었지만 여전히 '{{current}}'(으)로 작동합니다. 어느 쪽을 사용하시겠습니까?",
        "useMode": "사용: {{mode}}",
        "trustLimit": "이 모드에 비해 리더기 신뢰도가 너무 낮습니다. 스캔이 거부되거나 사용자만 식별합니다.",
        "directActionSelectHelp": "이 리더기가 직접 동작 모드일 때 요청할 동작입니다.",
        "cooldownHelp": "이 시간 동안 이 리더기에서 같은 자격 증명이 반복 스캔되는 것을 무시합니다.",
        "trust": {
          "trusted": "신뢰됨",
          "untrusted": "신뢰되지 않음",
          "enrollmentOnly": "등록 전용"
        },
        "deleteReader": "리더기 삭제"
      },
      "diagnostics": {
        "title": "MQTT 진단",
        "description": "경보 상태를 변경하지 않고 브리지 상태, 구독, 수신된 페이로드 바이트, 바인딩 판단, 센서 파이프라인을 점검합니다.",
        "bridgeHealth": "브리지 상태",
        "bridge": "MQTT 브리지",
        "bridgeEnabled": "브리지 사용",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "모든 구독",
        "bindingSubscriptions": "센서 바인딩 토픽",
        "tagSubscriptions": "태그 리더기 토픽",
        "commandSubscription": "명령 구독",
        "lastMessage": "마지막 MQTT 메시지",
        "activeBindings": "MQTT 센서 바인딩",
        "topic": "토픽",
        "expectedActive": "예상 활성/열림",
        "expectedInactive": "예상 비활성/닫힘",
        "lastResult": "마지막 결과",
        "inspect": "점검",
        "listenNext": "주변 수신 대기",
        "testPayload": "테스트 페이로드",
        "openSensor": "센서 열기",
        "noBindings": "설정된 MQTT 상태 바인딩이 없습니다.",
        "liveInspector": "실시간 메시지 검사기",
        "listening": "수신 대기 중",
        "notListening": "수신 대기 안 함",
        "scope": "수신 대기 범위",
        "scopeConfigured": "설정된 바인딩 트래픽",
        "scopeBinding": "선택한 바인딩 및 주변 토픽",
        "scopeAllRubise": "모든 RUBISE 기본 토픽 트래픽",
        "binding": "센서 바인딩",
        "duration": "지속 시간",
        "startListening": "수신 대기 시작",
        "stopListening": "수신 대기 중지",
        "clear": "진단 지우기",
        "listeningUntil": "임시 수신기는 {{time}}에 중지됩니다.",
        "noEvents": "이 진단 버퍼에서 관찰된 MQTT 메시지가 없습니다.",
        "dryRun": "예행 실행",
        "simulateRetained": "보존된 메시지로 평가",
        "evaluate": "평가",
        "wouldAccept": "이 페이로드는 수락될 것입니다.",
        "wouldReject": "이 페이로드는 거부될 것입니다.",
        "noPublishNoAlarm": "이 테스트는 MQTT를 게시하거나 센서를 업데이트하거나 경보에 영향을 주지 않습니다.",
        "rawPayload": "원시 페이로드",
        "escapedPayload": "이스케이프된 페이로드",
        "hexPreview": "16진수 바이트",
        "payloadLength": "페이로드 길이",
        "normalizedPayload": "정규화된 페이로드",
        "expectedValues": "예상 값",
        "mappingResult": "매핑 결과",
        "generatedCommands": "복사해서 쓸 수 있는 테스트 명령",
        "windowsCmd": "Windows 명령 프롬프트",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows 명령 프롬프트는 작은따옴표를 제거하지 않습니다. -m 'OPEN'이 아니라 -m OPEN을 사용하세요. 그렇지 않으면 작은따옴표가 MQTT 페이로드의 일부가 됩니다.",
        "retained": "보존됨",
        "notRetained": "보존되지 않음",
        "bindingMatched": "바인딩 {{id}}와(과) 일치함",
        "noBindingMatched": "이 토픽과 일치하는 바인딩이 없습니다",
        "closestTopic": "가장 가까운 설정된 토픽: {{topic}}",
        "sensitivePayloadHidden": "민감한 페이로드가 숨겨짐",
        "loadFailed": "MQTT 진단을 불러오지 못했습니다.",
        "listenFailed": "MQTT 진단 수신기를 시작하지 못했습니다.",
        "stopFailed": "MQTT 진단 수신기를 중지하지 못했습니다.",
        "evaluateFailed": "이 MQTT 페이로드를 평가하지 못했습니다.",
        "clearFailed": "MQTT 진단을 지우지 못했습니다.",
        "health": {
          "healthy": "정상",
          "never_received": "첫 메시지 대기 중",
          "repeated_unmapped_payloads": "페이로드가 매핑되지 않음",
          "subscription_missing": "구독되지 않음",
          "binding_conflict": "토픽 충돌",
          "sensor_disabled": "센서 사용 안 함",
          "binding_disabled": "바인딩 사용 안 함"
        },
        "results": {
          "observed": "관찰됨",
          "accepted": "수락됨",
          "rejected": "거부됨",
          "passed": "통과",
          "failed": "실패",
          "changed": "변경됨",
          "unchanged": "변경 없음",
          "submitted": "제출됨",
          "presentation_only": "표시 전용",
          "not_reached": "도달하지 않음",
          "not_run_dry_test": "예행 테스트에서는 실행되지 않음",
          "absent": "부재 중",
          "ignored": "무시됨"
        },
        "reasons": {
          "invalid_payload": "페이로드를 디코딩하거나 구문 분석할 수 없었습니다.",
          "payload_not_mapped": "정규화된 값이 이 바인딩에 설정된 값과 일치하지 않습니다.",
          "sensor_id_mismatch": "공유 토픽 센서 ID가 다른 바인딩에 속합니다.",
          "retained_message_ignored": "보존 메시지 안전 정책이 이 메시지를 거부했습니다.",
          "topic_not_matched": "토픽이 설정된 바인딩과 정확히 일치하지 않습니다.",
          "internal_error": "센서 처리 파이프라인이 안전하게 실패했습니다.",
          "duplicate_state": "센서가 이미 보고한 상태를 반복했습니다.",
          "auto_clear": "센서가 정상 지연 시간 후 정상 상태로 돌아왔습니다.",
          "retrigger_suppressed": "반복 시간 안에 같은 이벤트가 반복되었습니다.",
          "retained_state_only": "보존된 메시지가 경보를 발령하지 않고 현재 상태를 설정했습니다.",
          "state_field_absent": "메시지에 상태 필드가 없어(예: 배터리 전용 업데이트) 센서 상태가 바뀌지 않습니다."
        },
        "stages": {
          "message_received": "메시지 수신됨",
          "binding_match": "토픽이 바인딩과 일치함",
          "binding_enabled": "바인딩 사용",
          "payload_decode": "UTF-8 디코딩",
          "retained_policy": "보존 메시지 정책",
          "payload_parse": "페이로드 구문 분석",
          "sensor_id_match": "공유 토픽 센서 ID",
          "normalization": "정규화",
          "payload_mapping": "페이로드 매핑",
          "activity_coalescing": "활동 기록 병합",
          "sensor_pipeline": "표준 센서 파이프라인",
          "state_field": "상태 필드",
          "payload_size": "페이로드 크기"
        },
        "pipelineResult": "센서 파이프라인",
        "submittedToPipeline": "일반 경보 센서 파이프라인에 제출됨",
        "notSubmittedToPipeline": "제출되지 않음",
        "overviewHelp": "센서 바인딩 구독, 최근 매핑 결과, 안전한 페이로드 진단을 점검합니다.",
        "openDiagnostics": "진단 열기",
        "identicalRepeated": "동일한 거부 메시지 {{count}}개가 관찰되었으며, 제한된 진단 기록 하나로 표시됩니다.",
        "qos": "QoS",
        "scopeTopic": "토픽 하나",
        "durationMinutes": "{{count}}분"
      }
    },
    "mqttManager": {
      "title": "MQTT 관리자",
      "subtitle": "상태 게시, 보안 명령, 센서 이벤트 수신, 센서별 바인딩, 검색을 위한 선택적 MQTT 브리지를 설정합니다.",
      "sections": {
        "overview": "개요",
        "publishing": "게시",
        "commands": "명령",
        "sensors": "센서",
        "discovery": "검색",
        "advanced": "고급",
        "tagReaders": "태그 리더기",
        "help": "도움말",
        "diagnostics": "진단"
      },
      "fields": {
        "securityEvents": "보안 이벤트 게시",
        "integrationEvents": "통합 이벤트 게시",
        "schema": "MQTT 스키마",
        "topicSummary": "토픽 요약",
        "commandExample": "명령 예시",
        "sensorEventExample": "센서 이벤트 예시"
      },
      "warnings": {
        "mqttUnavailable": "MQTT를 사용하려면 Home Assistant의 MQTT 통합을 브로커와 함께 설정한 다음 여기서 MQTT 브리지 다시 로드를 사용하세요.",
        "commandTopicEnabled": "MQTT 명령으로 경보를 제어할 수 있습니다. 신뢰할 수 있는 브로커와 네트워크에서만 사용하세요.",
        "commandsWithoutPin": "PIN 없는 명령은 덜 안전합니다. 소스를 완전히 신뢰하는 경우가 아니면 PIN을 요구하세요.",
        "disarmWithoutPin": "브로커와 네트워크를 엄격히 신뢰하는 경우가 아니면 PIN 없는 경비 해제는 안전하지 않습니다.",
        "genericSensorEvents": "일반 MQTT 센서 이벤트는 일반 경보 센서 파이프라인으로 들어갑니다.",
        "unknownSensors": "알 수 없는 MQTT 센서가 허용됩니다. 소스 이름과 ID를 주의해서 검토하세요.",
        "autoPromoteSensors": "자동 승격은 새 MQTT ID로 관리되는 센서를 만들 수 있습니다.",
        "retainEvents": "보존된 이벤트 메시지는 구독자를 혼란스럽게 할 수 있으므로 보통 꺼 두어야 합니다.",
        "discoveryEnabled": "MQTT 검색은 고급 기능이며 이 Home Assistant 인스턴스에서 엔티티가 중복 생성될 수 있습니다."
      },
      "actions": {
        "openMqttManager": "MQTT 관리자 열기",
        "openSensors": "센서에서 센서 바인딩 설정"
      },
      "status": {
        "bridge": "MQTT 브리지",
        "baseTopic": "기본 토픽",
        "stateTopic": "상태 토픽",
        "commandTopic": "명령 토픽",
        "genericSensorTopic": "일반 센서 토픽",
        "sensorBindings": "센서 바인딩",
        "discovery": "검색",
        "reloaded": "MQTT 브리지 다시 로드가 요청되었습니다.",
        "testPublished": "MQTT 테스트 게시가 요청되었습니다.",
        "discoveryPublished": "MQTT 검색 게시가 요청되었습니다.",
        "discoveryCleared": "MQTT 검색 지우기가 요청되었습니다."
      },
      "help": {
        "commands": {
          "summary": "PIN 값은 RUBISE Home Alarm이 다시 게시하지 않습니다. 명령 페이로드는 기존 경보 로직으로 검증됩니다.",
          "title": "명령 및 명령 결과",
          "description": "먼저 결과 토픽을 구독한 다음 요청을 게시하세요. 지원되는 명령은 PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS, DISARM입니다.",
          "choose": "명령 예시",
          "code": "RUBISE 사용자 PIN은 앞자리 0이 보존되도록 따옴표로 묶은 문자열로 유지합니다. PING과 STATUS에는 필요하지 않습니다.",
          "requestId": "클라이언트가 생성하여 명령 결과에 복사되는 상관 값입니다.",
          "source": "감사 맥락과 선택적 허용 소스 필터에 사용되는 고정된 클라이언트 이름입니다.",
          "resultsTitle": "결과 처리",
          "results": "accepted는 RUBISE가 요청을 적용했는지를 나타냅니다. 거부된 결과에는 안전한 사유와 현재 잠금 상태가 포함됩니다.",
          "enabled": "명령 구독이 현재 사용 설정되어 있습니다.",
          "disabled": "명령 구독이 현재 사용 안 함 상태입니다. 테스트하기 전에 명령에서 켜세요.",
          "denials": "일반적인 거부 사유로는 invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed, retained_message_ignored가 있습니다."
        },
        "sensors": "일반 sensor_event는 정규화된 JSON을 수락합니다. 센서별 MQTT 바인딩은 센서 탭의 각 관리되는 센서에 설정합니다.",
        "advanced": "이 값은 MQTT 클라이언트와 진단용으로 표시됩니다. 데이터 값, 모드 키, 이벤트 이름, 토픽 이름은 기술적인 그대로 유지됩니다.",
        "securityEvents": "사용 가능한 경우 잠금, SOS, 명령 거부 같은 경보/보안 수명 주기 이벤트를 게시합니다.",
        "integrationEvents": "사용 설정된 경우 RF Bridge 또는 ESPHome 활동 같은 선택한 브리지/통합 이벤트를 게시합니다.",
        "intro": "Home Assistant가 사용하는 브로커에 MQTT 클라이언트를 연결하는 방법, RUBISE 토픽 이해, 안전한 명령, 센서 이벤트, 바인딩, 태그 스캔 작성 방법을 알아봅니다.",
        "platform": "예시 형식",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS 셸",
          "raw": "원시 페이로드 또는 토픽"
        },
        "bridgeAvailable": "MQTT 사용 가능 · 활성 구독 {{count}}개",
        "bridgeUnavailable": "MQTT를 사용할 수 없거나 연결이 끊어졌습니다",
        "copy": "복사",
        "copied": "복사됨",
        "copyLabel": "{{label}} 복사",
        "copySuccess": "MQTT 예시가 복사되었습니다.",
        "copyFailed": "브라우저에서 이 MQTT 예시를 복사할 수 없었습니다.",
        "broker": {
          "title": "브로커 및 연결 설정",
          "description": "MQTT 브로커는 Home Assistant, RUBISE, MQTT 클라이언트가 공유하는 메시지 서버입니다. RUBISE는 Home Assistant의 MQTT 통합을 사용하며 브로커에 직접 연결하거나 브로커 자격 증명을 저장하지 않습니다.",
          "whereTitle": "브로커가 실행되는 위치",
          "whereBody": "Home Assistant OS의 Mosquitto Broker 애드온, 로컬 네트워크의 다른 신뢰할 수 있는 컴퓨터, 또는 Home Assistant용으로 이미 설정된 다른 브로커를 사용하세요.",
          "addressTitle": "사용할 주소",
          "addressBody": "127.0.0.1은 mosquitto_pub를 실행하는 컴퓨터 자신을 뜻합니다. 다른 컴퓨터에서는 브로커 컴퓨터의 LAN 호스트 이름이나 IP 주소를 사용하세요.",
          "integrationTitle": "Home Assistant 연결",
          "integrationBody": "설정 → 기기 및 서비스 → MQTT에서 브로커 호스트, 포트, 인증, TLS 설정을 구성하세요. Home Assistant가 연결되면 MQTT 관리자를 사용할 수 있습니다.",
          "securityTitle": "포트 및 보안",
          "securityBody": "포트 1883은 보통 암호화되지 않은 MQTT를, 8883은 보통 TLS를 통한 MQTT를 뜻하지만, 브로커에 설정된 값을 사용하세요. 명령 토픽은 신뢰할 수 있는 네트워크에 두세요.",
          "stepInstall": "브로커 문서에 따라 MQTT 브로커를 설치하거나 확인하고 자격 증명을 만드세요.",
          "stepIntegration": "Home Assistant의 MQTT 통합을 해당 브로커에 연결하고 사용 가능한지 확인하세요.",
          "stepEnable": "RUBISE MQTT 브리지를 켠 다음 사용하려는 수신 기능만 켜세요.",
          "stepSubscribe": "테스트 요청을 게시하기 전에 상태 또는 결과 토픽을 구독하세요.",
          "authNote": "인증된 클라이언트는 -u <USERNAME>과 해당 클라이언트의 보안 비밀번호 옵션이 필요할 수 있습니다. 브로커가 요구하는 경우에만 --cafile 같은 TLS 옵션을 추가하세요. RUBISE는 이러한 클라이언트 인수를 저장하지 않습니다."
        },
        "topics": {
          "title": "토픽과 메시지 방향",
          "description": "토픽은 게시자와 구독자가 사용하는 이름이 붙은 채널입니다. 이 값은 현재 RUBISE 설정을 따릅니다.",
          "purpose": "용도",
          "topic": "현재 토픽",
          "direction": "방향",
          "behavior": "동작",
          "availability": "가용성",
          "availabilityDescription": "보존되는 온라인/오프라인 브리지 상태입니다.",
          "state": "단순 상태",
          "stateDescription": "보존되는 기계 판독용 경보 상태입니다.",
          "status": "상세 상태",
          "statusDescription": "대시보드와 패널용으로 보존되는 JSON 상태입니다.",
          "events": "이벤트 스트림",
          "eventsDescription": "보존되지 않는 경보, 보안, 통합, 선택적 센서 이벤트입니다.",
          "commands": "명령",
          "commandsDescription": "RUBISE가 수신하고 검증하는 보존되지 않는 요청입니다.",
          "commandResults": "명령 결과",
          "commandResultsDescription": "request_id로 연결되는 보존되지 않는 수락 또는 거부 결과입니다.",
          "sensorEvents": "일반 센서 이벤트",
          "sensorEventsDescription": "RUBISE가 수신하는 보존되지 않는 정규화된 센서 JSON입니다.",
          "retainWarning": "최신 스냅샷이 유용할 때 가용성, 상태, 상세 상태를 보존하세요. 명령, 일반 센서 이벤트, 태그 스캔은 절대 보존하지 마세요."
        },
        "direction": {
          "inbound": "클라이언트 → RUBISE",
          "outbound": "RUBISE → 브로커"
        },
        "genericSensors": {
          "title": "일반 센서 이벤트",
          "description": "게시자가 ID, 유형, 이벤트, 상태를 포함한 완전한 정규화 센서 객체를 보낼 수 있으면 sensor_event를 사용하세요.",
          "enabled": "일반 센서 이벤트 수신이 현재 사용 설정되어 있습니다.",
          "disabled": "일반 센서 이벤트 수신이 현재 사용 안 함 상태입니다. 테스트하기 전에 센서에서 켜세요.",
          "distinction": "일반 센서 이벤트는 이미 정규화된 RUBISE 이벤트를 나타냅니다. 센서별 바인딩은 대신 기기의 기존 단순 상태 페이로드를 정규화된 형식으로 변환합니다."
        },
        "bindings": {
          "title": "센서별 MQTT 바인딩",
          "description": "MQTT 상태 바인딩은 센서 탭의 관리되는 센서에 설정합니다. 기존 기기 토픽을 구독하고 텍스트 또는 JSON 상태를 RUBISE 센서 이벤트로 변환합니다.",
          "openSensors": "센서 열기",
          "stepNew": "새 MQTT 센서는 센서 → MQTT 센서 → MQTT 센서 추가를 여세요.",
          "stepExisting": "기존의 관리되는 센서는 편집하여 MQTT 상태 토픽 바인딩을 추가하세요.",
          "stepConfigure": "정확한 토픽, 페이로드 형식, QoS, 허용 값, JSON 경로, 보존 메시지 정책을 설정하세요.",
          "stepReload": "센서를 저장하고, 변경한 구독이 아직 활성화되지 않았다면 MQTT 브리지를 다시 로드하세요.",
          "choose": "설정된 바인딩",
          "topic": "정확한 토픽",
          "format": "형식 및 QoS",
          "acceptedActive": "열림 / 활성 값",
          "acceptedInactive": "닫힘 / 비활성 값",
          "paths": "JSON 경로: 상태={{state}}, 센서 ID={{id}}, 필수 ID={{match}}. 전체 JSONPath가 아니라 단순한 점 경로입니다.",
          "mapping": "텍스트 페이로드 목록은 정확히 일치해야 하며 대소문자를 구분합니다. 접점 센서는 열림/닫힘 값을 접점 상태에 매핑하고, 움직임 및 다른 센서는 관리되는 센서 유형에 따라 설정된 활성/비활성 값을 매핑합니다.",
          "observability": "거부된 바인딩 페이로드는 절대 경보를 발령하지 않습니다. 안전한 사유가 기록되며, 이벤트 게시를 사용할 수 있으면 MQTT_SENSOR_EVENT_REJECTED가 이벤트 스트림에 내보내집니다. PIN과 자격 증명 비밀 정보는 포함되지 않습니다.",
          "noBindings": "설정된 MQTT 상태 바인딩이 없습니다. 센서 열기로 하나 만든 다음 여기로 돌아오면 맞춤 예시를 볼 수 있습니다.",
          "bridgeDisabled": "MQTT 브리지가 사용 안 함 상태입니다.",
          "globalDisabled": "전역 MQTT 센서 바인딩이 사용 안 함 상태입니다.",
          "sensorDisabled": "관리되는 센서가 사용 안 함 상태입니다.",
          "bindingDisabled": "이 바인딩은 사용 안 함 상태입니다.",
          "topicMissing": "이 바인딩에는 토픽이 없습니다.",
          "wildcardTopic": "센서 바인딩에는 와일드카드 토픽을 사용할 수 없습니다.",
          "reservedTopic": "이 토픽은 예약된 RUBISE 토픽과 충돌합니다.",
          "ready": "이 바인딩은 구독 대상입니다.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT 태그 리더기",
          "description": "태그 리더기는 정확한 토픽 하나를 구독하고 통합 신원 시스템에 자격 증명을 제시합니다. 경보 명령 토픽과는 다릅니다.",
          "choose": "설정된 리더기",
          "topic": "정확한 스캔 토픽",
          "payload": "페이로드 형식 및 JSON 경로",
          "mode": "리더기 모드",
          "policy": "인증 및 정규화",
          "noReaders": "설정된 MQTT 태그 리더기가 없습니다. 맞춤 예시를 생성하려면 태그 리더기에서 하나 추가하세요.",
          "safety": "알 수 없는 자격 증명은 기본적으로 아무것도 하지 않습니다. 보존된 스캔은 거부되고, 반복된 이벤트 ID와 쿨다운이 중복을 방지하며, 모든 경보 동작은 여전히 일반 승인 파이프라인을 사용합니다."
        },
        "examples": {
          "subscribeStatus": "상세 상태 구독",
          "subscribeResults": "명령 결과 구독",
          "publishCommand": "선택한 명령 게시",
          "publishSensorEvent": "일반 센서 이벤트 게시",
          "publishBindingActive": "열림 또는 활성 바인딩 상태 게시",
          "publishBindingInactive": "닫힘 또는 비활성 바인딩 상태 게시",
          "publishTagScan": "태그 리더기 스캔 게시"
        },
        "rejections": {
          "reason": "사유",
          "meaning": "의미",
          "action": "확인할 사항",
          "effect": "경보에 미치는 영향",
          "invalidPayload": "JSON 또는 페이로드 구문 분석에 실패했습니다.",
          "notMapped": "관찰된 상태가 설정된 페이로드 목록과 일치하지 않았습니다.",
          "idMismatch": "공유 토픽 JSON 메시지가 다른 센서 ID에 속합니다.",
          "retained": "브로커가 메시지를 보존됨으로 표시했고 안전 정책이 이를 거부했습니다.",
          "internal": "정규화된 센서 파이프라인을 사용할 수 없거나 처리에 실패했습니다.",
          "noSubscription": "구독 없음",
          "noSubscriptionMeaning": "브리지, 전역 바인딩, 센서, 바인딩 또는 토픽이 비활성이어서 RUBISE가 메시지를 받지 못했습니다.",
          "checkJson": "JSON과 설정된 점 경로를 검증하세요.",
          "checkLists": "허용 값과 철자 및 대소문자를 정확히 맞추세요.",
          "checkId": "json_sensor_id_path와 match_sensor_id를 확인하세요.",
          "publishWithoutRetain": "보존 플래그 없이 게시하세요.",
          "checkLogs": "안전한 Home Assistant 로그와 브리지 가용성을 확인하세요.",
          "reload": "모든 게이트를 켜고, 예약되지 않은 정확한 토픽을 사용하고, 브리지를 다시 로드하세요.",
          "noTrigger": "거부됨. 경보 발령 없음.",
          "intentionalIgnore": "이 바인딩에서는 무시됨.",
          "notReceived": "센서 파이프라인에 도달하는 이벤트가 없습니다."
        },
        "troubleshooting": {
          "title": "문제 해결 및 안전",
          "unavailable": "MQTT 사용 불가는 Home Assistant가 브로커에 연결되어 있지 않거나 MQTT 통합이 로드되지 않았음을 뜻합니다.",
          "noResult": "명령이 결과를 내지 않으면 먼저 구독하고, 현재 정확한 토픽을 확인하고, 명령 결과를 켜고, 소스가 허용되는지 확인하세요.",
          "invalidPayload": "운영 환경에서는 실제 JSON을 사용하세요. PowerShell 사용자는 따옴표가 제거되는 것을 피하려면 ConvertTo-Json을 사용하는 것이 좋습니다.",
          "retained": "클라이언트를 다시 연결하기 전에 브로커에서 보존된 명령, 센서, 스캔 메시지를 제거하세요.",
          "reload": "구독이 업데이트되지 않으면 토픽, 바인딩, 리더기 또는 검색 설정을 변경한 후 MQTT 브리지를 다시 로드하세요.",
          "privacy": "RUBISE는 게시된 결과나 일반 진단에 PIN 값, 원시 자격 증명, 브로커 비밀번호를 포함하지 않습니다."
        }
      },
      "errors": {
        "actionFailed": "MQTT 동작에 실패했습니다."
      },
      "modern": {
        "attention": "확인 필요",
        "bridgeHealth": "브리지 상태",
        "editReader": "리더기 편집",
        "section": "MQTT 관리자 섹션",
        "subscriptions": "구독",
        "inbound": "수신 기능",
        "security": "보안 상태",
        "outbound": "발신 게시",
        "summary": "MQTT 운영 요약",
        "collapseReader": "리더기 설정 접기",
        "outboundHelp": "RUBISE가 게시하는 상태 및 이벤트 채널입니다.",
        "noAttention": "확인이 필요한 MQTT 설정 경고가 없습니다.",
        "attentionHelp": "검토할 만한 설정 또는 런타임 상태입니다.",
        "securityHelp": "영향이 큰 보호 기능과 선택적 검색 동작입니다.",
        "schemaHelp": "현재 RUBISE MQTT 스키마와 설정된 토픽 레지스트리입니다.",
        "bridgeHealthHelp": "Home Assistant MQTT 가용성과 현재 RUBISE 연결 요약입니다.",
        "advancedDescription": "활성 스키마, 토픽 레지스트리, 안전한 페이로드 예시를 확인합니다.",
        "tagReadersDescription": "자격 증명 값을 노출하지 않고 신뢰할 수 있는 MQTT 자격 증명 리더기를 관리합니다.",
        "sensorsDescription": "정규화된 센서 이벤트를 수신하고 센서별 MQTT 상태 바인딩을 관리합니다.",
        "inboundHelp": "RUBISE가 수락하는 명령, 센서 이벤트, 바인딩, 자격 증명 리더기입니다.",
        "discoveryDescription": "선택적 Home Assistant MQTT 검색 엔티티를 게시하고 사용할 수 있는 관리 센서 소스를 선택합니다.",
        "publishingDescription": "게시할 RUBISE 상태 및 이벤트 스트림과 보존된 상태를 처리하는 방식을 선택하세요.",
        "overviewDescription": "브리지 상태, 발신 게시, 수신 제어, 안전 설정을 한눈에 검토합니다.",
        "commandsDescription": "기존 승인 파이프라인을 사용하여 신뢰할 수 있는 MQTT 명령 토픽으로 경보를 제어합니다."
      },
      "sensorsTab": {
        "add": "MQTT 센서 추가",
        "turnOn": "켜기",
        "listTitle": "MQTT 센서",
        "online": "온라인",
        "offline": "오프라인",
        "silent": "무응답",
        "tamper": "변조",
        "healthSensors": "MQTT 센서",
        "listen": "수신",
        "lowBatteryCount": "배터리 부족",
        "healthTitle": "센서 상태",
        "state": "상태: {{value}}",
        "edit": "센서에서 편집",
        "battery": "배터리 {{value}}%",
        "batteryLow": "배터리 부족 {{value}}%",
        "open": "MQTT 센서 열기",
        "lastMessage": "마지막 메시지: {{value}}",
        "importZigbee2mqtt": "Zigbee2MQTT에서 가져오기",
        "genericTitle": "고급: 공유 센서 이벤트 토픽",
        "empty": "아직 MQTT 센서가 없습니다. MQTT 센서 추가를 사용하세요.",
        "healthHelp": "MQTT 센서의 온라인 상태, 배터리, 무응답 여부입니다.",
        "inputOff": "MQTT 센서 입력이 꺼져 있어 MQTT 센서가 무시됩니다.",
        "summary": "센서: {{sensors}} · 온라인: {{online}} · 오프라인: {{offline}} · 확인 필요: {{attention}}",
        "description": "MQTT를 통해 보고하는 센서와 그 상태입니다. 여기 또는 센서에서 센서를 추가하세요."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "외출 경비",
          "arm_home": "재택 경비",
          "arm_night": "야간 경비",
          "arm_vacation": "휴가 경비",
          "arm_custom_bypass": "사용자 지정 우회 경비",
          "disarm": "경비 해제"
        },
        "compatible": "호환",
        "title": "명령 형식",
        "strict": "엄격(RUBISE)",
        "shellExample": "명령줄 테스트",
        "haExample": "Home Assistant MQTT 경보 패널",
        "stateNames": "상태 토픽의 상태 이름",
        "help": "명령 토픽이 수락하는 내용을 선택하세요.",
        "payloadNames": "명령 이름(표준 이름을 쓰려면 비워 두세요)",
        "disarmNeedsCode": "호환 모드에서 경비 해제에는 항상 코드가 필요합니다.",
        "stateNamesHelp": "Home Assistant의 상태 이름(armed_away, disarmed…)을 게시하려면 비워 두세요. 키패드가 다른 이름을 기대하는 경우에만 이름을 설정하세요.",
        "strictHelp": "모든 경비 설정 또는 해제에는 요청 ID와 만료 시간이 포함되어야 합니다. 반복되거나 늦은 메시지는 거부됩니다. 자체 자동화와 RUBISE 기기에 사용하세요.",
        "compatibleHelp": "표준 MQTT 경보 키패드가 보내는 것을 수락합니다: 일반 ARM_AWAY 또는 DISARM, 또는 command와 code가 있는 JSON. Home Assistant의 MQTT 경보 패널, Alarmo 방식 키패드, 벽걸이 태블릿에 사용하세요.",
        "compatibleRisk": "이 토픽에 게시할 수 있는 사람은 누구나 명령을 시도할 수 있습니다. 이 모드에서 경비 해제에는 항상 코드가 필요하며, 잘못된 코드는 PIN 잠금에 포함됩니다. 브로커를 사용자 이름과 비밀번호로 보호하세요."
      },
      "getStarted": {
        "fix": {
          "zones": "구역 열기",
          "haMqtt": "MQTT 설정",
          "broker": "MQTT 설정 열기"
        },
        "status": {
          "broker": "브로커 연결 끊김",
          "haMqtt": "Home Assistant의 MQTT 통합이 설정되지 않았습니다"
        },
        "steps": {
          "input": "MQTT 센서 입력 켜짐",
          "haMqtt": "Home Assistant MQTT 통합",
          "sensors": "추가된 MQTT 센서: {{count}}개",
          "broker": "MQTT 브로커에 연결됨",
          "zones": "구역에 속한 센서: {{total}}개 중 {{count}}개"
        },
        "title": "MQTT 센서 시작하기",
        "help": {
          "input": "MQTT 브리지와 센서별 바인딩을 켭니다.",
          "sensors": "안내 설정은 각 센서를 작동시키는 동안 수신 대기합니다.",
          "haMqtt": "설정 → 기기 및 서비스에서 MQTT 통합을 추가하세요.",
          "broker": "브로커가 실행 중이고 MQTT 통합이 로그인할 수 있는지 확인하세요.",
          "zones": "구역이 없는 센서는 모든 경비 모드에서 작동합니다."
        },
        "description": "MQTT가 없는 상태에서 집을 지키는 센서까지 몇 단계면 됩니다."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge 내부",
      "externalRfBridge": "RF Bridge 외부",
      "mqtt": "MQTT",
      "haEntity": "HA 엔티티",
      "custom": "사용자 지정",
      "unknown": "알 수 없음",
      "unmanaged": "관리되지 않음",
      "camera": "카메라"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "해제됨",
        "arming": "경비 설정 중",
        "arming_home": "재택 경비 설정 중",
        "arming_away": "외출 경비 설정 중",
        "armed_home": "재택 경비",
        "armed_away": "외출 경비",
        "armed_night": "야간 경비",
        "armed_vacation": "휴가 경비",
        "armed_custom_bypass": "사용자 지정 우회 경비",
        "pending": "진입 지연",
        "triggered": "경보 발령",
        "unavailable": "사용할 수 없음",
        "unknown": "알 수 없음",
        "lockedOut": "잠김"
      },
      "actions": {
        "armHome": "재택 경비 설정",
        "armAway": "외출 경비 설정",
        "armNight": "야간 경비 설정",
        "armVacation": "휴가 경비 설정",
        "armCustomBypass": "사용자 지정 경비 설정",
        "disarm": "경비 해제",
        "clear": "지우기",
        "enter": "입력",
        "backspace": "지우기",
        "history": "기록",
        "guidedTest": "경보 안내 테스트 실행"
      },
      "timers": {
        "exit_delay": "퇴실 지연",
        "entry_delay": "진입 지연",
        "trigger_timeout": "발령 유지 시간",
        "lockout": "PIN 잠금"
      },
      "messages": {
        "ready": "준비됨",
        "readyToArm": "경비 설정 준비됨",
        "sensorsActive": "센서 {{count}}개 활성",
        "noModesEnabled": "활성화된 경비 모드가 없습니다. RUBISE Home Alarm에서 모드를 설정하세요.",
        "enterPin": "PIN 입력",
        "pinRequired": "PIN 필요",
        "wrongPin": "잘못된 PIN",
        "pinLocked": "PIN 잠김",
        "commandAccepted": "명령이 수락되었습니다",
        "commandUnavailable": "명령을 사용할 수 없음",
        "commandNotAllowed": "허용되지 않는 명령",
        "missingCode": "PIN 필요",
        "invalidPayload": "잘못된 명령 페이로드",
        "triggeredBy": "{{sensor}}에 의해 발령됨",
        "recentActivity": "최근 활동",
        "activeSensors": "활성 센서",
        "lastAction": "마지막 동작",
        "sourceHealth": "소스 상태",
        "configError": "이 카드에 alarm_control_panel 엔티티를 설정하세요.",
        "eventsUnavailable": "실시간 업데이트를 사용할 수 없습니다. 폴링 대체가 필요할 수 있습니다.",
        "safetyGestureEnabled": "안전 제스처 활성화",
        "sensorsActive_one": "활성 센서 {{count}}개"
      },
      "editor": {
        "layout": "레이아웃",
        "autoProfile": "자동 프로필",
        "updateMode": "업데이트 모드",
        "pinEntryMode": "PIN 입력 모드",
        "showRecentSensors": "최근 센서 표시",
        "showActiveSensors": "활성 센서 표시",
        "showZones": "구역 표시",
        "showSourceHealth": "소스 상태 표시",
        "sosEnabled": "안전 제스처",
        "sosGesture": "제스처",
        "sosHoldSeconds": "누르는 시간(초)",
        "activityTimeFormat": {
          "label": "활동 시간",
          "elapsed": "경과 시간",
          "clock": "시계 시간",
          "both": "둘 다"
        },
        "moreViewMode": {
          "label": "상세 보기",
          "takeover": "카드 화면",
          "dialog": "팝업"
        },
        "iconUrl": {
          "label": "사용자 지정 아이콘 URL",
          "description": "선택적 이미지 URL입니다. 사용할 수 없으면 RUBISE 엠블럼이 사용됩니다."
        },
        "hiddenAction": {
          "title": "숨겨진 동작",
          "enabled": "숨겨진 동작 활성화",
          "description": "눈에 보이는 SOS 버튼 없이 긴급/SOS 동작을 실행하는 선택적 숨겨진 제스처입니다.",
          "gesture": "제스처",
          "gestures": {
            "disabled": "비활성화됨",
            "cornerTopLeft": "왼쪽 위 모서리 길게 누르기",
            "cornerTopRight": "오른쪽 위 모서리 길게 누르기",
            "cornerBottomLeft": "왼쪽 아래 모서리 길게 누르기",
            "cornerBottomRight": "오른쪽 아래 모서리 길게 누르기",
            "holdDisarm": "해제 길게 누르기",
            "holdPinButton": "키패드 버튼 길게 누르기"
          },
          "holdSeconds": "누르는 시간",
          "pinButton": "키패드 버튼",
          "confirm": "확인 필요",
          "disarmWarning": "해제 시 PIN 확인이 열리는 경우, 백업으로 키패드 버튼 제스처를 설정하세요."
        },
        "language": {
          "label": "언어",
          "auto": "자동",
          "description": "자동은 사용 가능한 경우 RUBISE 패널 언어를 따르고, 그다음 Home Assistant 언어를 따르며, 대체 언어는 영어입니다."
        }
      },
      "pin": {
        "code": "코드",
        "enterCode": "코드 입력",
        "enterCodeForAction": "{{action}} 코드 입력"
      },
      "status": {
        "ready": "준비됨",
        "readyToArm": "경비 설정 준비됨",
        "protected": "보호 중",
        "stateUnavailable": "상태를 사용할 수 없음",
        "alarmTriggered": "경보 발령됨",
        "triggeredBy": "{{sensor}}에 의해 발령됨",
        "entryDelay": "진입 지연 · {{time}}",
        "exitDelay": "퇴실 지연 · {{time}}",
        "lockedOutRemaining": "잠김 · {{time}}",
        "activeSensors": "활성 센서 {{count}}개",
        "lastSensor": "마지막 센서: {{sensor}}",
        "lastActivity": "마지막 활동: {{sensor}}",
        "activeSensors_one": "활성 센서 {{count}}개"
      },
      "sections": {
        "activeSensors": "활성 센서",
        "recentActivity": "최근 활동"
      },
      "sensors": {
        "more": "외 {{count}}개",
        "noneActive": "활성 센서 없음",
        "noRecentActivity": "최근 활동 없음"
      },
      "more": {
        "showAll": "모두 보기",
        "back": "뒤로",
        "close": "닫기",
        "recentActivityTitle": "최근 활동",
        "activeSensorsTitle": "활성 센서",
        "count": "항목 {{count}}개",
        "count_one": "항목 {{count}}개"
      },
      "hiddenAction": {
        "ready": "동작 준비됨",
        "confirm": "확인",
        "cancel": "취소",
        "sent": "동작 전송됨",
        "failed": "동작 실패",
        "prompt": "이 동작을 확인하거나 취소하세요."
      },
      "sensorStates": {
        "open": "열림",
        "closed": "닫힘",
        "detected": "감지됨",
        "clear": "정상",
        "active": "활성",
        "inactive": "비활성",
        "wet": "젖음",
        "dry": "마름",
        "on": "켜짐",
        "off": "꺼짐",
        "cleared": "해제됨",
        "alarm": "경보",
        "triggered": "경보 발령",
        "motion": "움직임",
        "no_motion": "움직임 없음",
        "normal": "정상",
        "idle": "대기",
        "activity": "활동"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "사용자 지정 센서"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "수락됨",
        "armingHome": "재택 경비 설정 중",
        "armingAway": "외출 경비 설정 중",
        "armingNight": "야간 경비 설정 중",
        "armingVacation": "휴가 경비 설정 중",
        "armingCustom": "사용자 지정 경비 설정 중",
        "disarmed": "해제됨",
        "sending": "전송 중...",
        "confirming": "확인 중...",
        "triggering": "발령 중...",
        "codeRequired": "코드 필요",
        "invalidCode": "잘못된 코드",
        "lockedOut": "잠김 - {{time}}",
        "commandNotAllowed": "허용되지 않는 명령",
        "cannotArmOpenSensors": "경비 설정 불가 - 열린 센서 있음",
        "alarmUnavailable": "경보를 사용할 수 없음",
        "commandRejected": "명령이 거부되었습니다",
        "sosAcknowledged": "SOS 확인됨",
        "sosCleared": "SOS 종료됨"
      },
      "settings": {
        "title": "개요 카드",
        "description": "개요 탭에 표시되는 컴팩트 경보 카드를 설정합니다.",
        "theme": {
          "label": "카드 테마",
          "description": "개요 경보 카드에 사용할 색상 스타일을 선택합니다.",
          "options": {
            "merlot": "메를로",
            "rubise": "RUBISE",
            "blue": "파랑",
            "noir": "느와르",
            "red": "빨강",
            "gold": "금색",
            "green": "초록",
            "pink": "분홍",
            "auto": "자동"
          }
        },
        "matchThemeElements": {
          "label": "카드 컨트롤을 테마에 맞추기",
          "description": "선택한 테마 색상을 동작 버튼, 키패드 강조, 활동 패널, 테두리, 글로우에 적용합니다. 심각한 경보 상태는 계속 경고 색상을 사용합니다."
        },
        "themeGlow": {
          "label": "테마 글로우",
          "description": "카드에 은은한 글로우와 테마 색상의 옅은 배경을 추가합니다. 단순한 카드를 원하면 끄세요.",
          "options": {
            "off": "끔",
            "soft": "은은하게",
            "full": "강하게"
          }
        },
        "showHeaderIcon": {
          "label": "헤더 아이콘 표시",
          "description": "카드 제목 옆에 RUBISE 엠블럼 또는 사용자 이미지를 표시합니다."
        },
        "activeSensorLimit": {
          "label": "표시할 활성 센서 수",
          "description": "0으로 설정하면 활성 센서를 숨깁니다. 모니터 또는 벽걸이 패널 레이아웃에서는 더 큰 값을 사용하세요."
        },
        "recentActivityLimit": {
          "label": "표시할 최근 활동 수",
          "description": "0으로 설정하면 최근 활동을 숨깁니다."
        },
        "keypadMode": {
          "label": "키패드 동작",
          "description": "항상 표시는 벽걸이 패널에 유용합니다.",
          "options": {
            "auto": "필요할 때 표시",
            "always": "키패드 항상 표시",
            "hidden": "키패드 숨기기"
          }
        },
        "pinPromptArm": {
          "label": "경비 설정 시 PIN 요청",
          "description": "경비를 설정하기 전에 카드가 PIN을 요청하는 시점을 제어합니다. 백엔드 PIN 확인은 계속 적용됩니다."
        },
        "pinPromptDisarm": {
          "label": "경비 해제 시 PIN 요청",
          "description": "경비를 해제하기 전에 카드가 PIN을 요청하는 시점을 제어합니다. 백엔드 PIN 확인은 계속 적용됩니다."
        },
        "pinPrompt": {
          "options": {
            "system": "경보 설정 사용",
            "always": "항상 먼저 요청",
            "onReject": "필요한 경우에만 요청"
          }
        },
        "fastFeedback": {
          "label": "빠른 시각 피드백",
          "description": "Home Assistant가 경보 상태를 확인하는 동안 카드를 즉시 업데이트합니다."
        },
        "showSensorSource": {
          "label": "센서 소스 표시"
        },
        "showSensorDuration": {
          "label": "센서 지속 시간 표시"
        },
        "layout": {
          "label": "카드 레이아웃",
          "description": "개요 경보 카드에 표시할 정보의 양을 선택합니다.",
          "options": {
            "auto": "자동",
            "compact": "컴팩트",
            "standard": "표준",
            "monitor": "모니터",
            "wallPanel": "벽걸이 패널"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN 확인 화면",
          "description": "보호된 경보 명령을 보내기 전에 집중형 PIN 확인 화면을 표시합니다."
        },
        "pinTakeoverTimeout": {
          "label": "PIN 확인 제한 시간",
          "description": "확인 화면이 자동으로 취소되기 전까지 열려 있는 시간입니다."
        },
        "keypadButtonSize": {
          "label": "키패드 버튼 크기",
          "description": "개요 경보 카드에 사용할 키패드 버튼 크기를 선택합니다."
        },
        "keypadDensity": {
          "label": "키패드 간격",
          "description": "키패드 간격을 얼마나 촘촘하게 할지 선택합니다."
        },
        "unavailableGrace": {
          "label": "사용 불가 유예 시간",
          "description": "Home Assistant가 다시 연결되는 동안 마지막으로 확인된 카드 상태를 이 시간(초) 동안 계속 표시합니다. 0으로 설정하면 사용 불가를 즉시 표시합니다."
        },
        "sos": {
          "title": "SOS / 강요 표시",
          "description": "스마트 경보 카드가 활성 긴급 사건을 표시하는 방식을 제어합니다. 무음 강요는 명시적으로 켜지 않으면 숨겨집니다.",
          "showSosIncidents": {
            "label": "SOS 사건 표시",
            "description": "눈에 보이는 SOS 또는 경고음 긴급 호출 사건을 카드에 표시합니다."
          },
          "showDuressIncidents": {
            "label": "강요 사건 표시",
            "description": "이 카드에 무음 강요 사건을 표시합니다. 공유 또는 공개 대시보드에서는 꺼 두세요."
          },
          "showButton": {
            "label": "눈에 보이는 SOS 버튼 표시",
            "description": "길게 눌러 확인하는 SOS 버튼을 추가합니다. 실수로 긴급 호출이 실행되지 않도록 기본적으로 꺼져 있습니다."
          },
          "holdSeconds": {
            "label": "SOS 버튼 누르는 시간",
            "description": "확인 화면이 나타나기 전에 눈에 보이는 SOS 버튼을 눌러야 하는 시간입니다."
          },
          "showAcknowledge": {
            "label": "확인 동작 표시",
            "description": "백엔드 정책이 허용하는 경우 카드에서 활성 사건을 확인할 수 있게 합니다."
          },
          "showClear": {
            "label": "종료 동작 표시",
            "description": "백엔드 정책이 허용하는 경우 카드에서 활성 사건을 종료할 수 있게 합니다."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN 확인 화면",
        "pinTakeoverTimeout": "PIN 확인 제한 시간",
        "keypadButtonSize": "키패드 버튼 크기",
        "keypadDensity": "키패드 간격",
        "advancedKeypad": "키패드 옵션",
        "keypadMode": "키패드 동작",
        "activeSensorLimit": "표시할 활성 센서 수",
        "recentActivityLimit": "표시할 최근 활동 수"
      },
      "keypad": {
        "size": {
          "auto": "자동",
          "small": "작게",
          "medium": "보통",
          "large": "크게",
          "xl": "매우 크게",
          "custom": "사용자 지정"
        },
        "density": {
          "compact": "촘촘하게",
          "balanced": "균형",
          "comfortable": "여유롭게"
        }
      },
      "takeover": {
        "title": "명령 확인",
        "prompt": "{{action}}을(를) 확인하려면 올바른 PIN을 입력하세요.",
        "cancel": "취소",
        "ok": "확인",
        "timeout": "{{seconds}}초 후 취소됨",
        "accepted": "명령이 수락되었습니다",
        "cancelled": "PIN 입력이 취소되었습니다",
        "expired": "PIN 입력 시간이 초과되었습니다",
        "invalidPin": "잘못된 PIN",
        "lockedOut": "잠김",
        "commandRejected": "명령이 거부되었습니다"
      },
      "layouts": {
        "monitorLabel": "센서 모니터",
        "recentCount": "최근 {{count}}건"
      },
      "pin": {
        "sosControlGeneric": "동작 사용 가능 - 제어 PIN을 입력하세요",
        "sosControlAcknowledge": "SOS 활성 - 확인하려면 SOS 제어 PIN을 입력하세요",
        "sosControlClear": "SOS 활성 - 종료하려면 SOS 제어 PIN을 입력하세요",
        "sosControlAcknowledgeThenClear": "SOS 활성 - 확인하려면 SOS 제어 PIN을 입력하세요. 종료하려면 다시 입력하세요."
      },
      "unavailable": {
        "stateUnavailable": "상태를 사용할 수 없음",
        "reconnecting": "다시 연결 중...",
        "lastKnown": "마지막 확인 상태",
        "reconnectingLastKnown": "다시 연결 중... 마지막으로 확인된 상태를 표시합니다.",
        "commandNotSent": "명령을 보낼 수 없습니다. Home Assistant가 다시 연결 중입니다."
      },
      "sos": {
        "title": "SOS 사건 진행 중",
        "duressTitle": "긴급 사건 진행 중",
        "active": "활성",
        "acknowledged": "확인됨",
        "activeFor": "{{time}} 동안 활성",
        "source": "출처: {{source}}",
        "acknowledge": "확인",
        "acknowledgeWithPin": "PIN으로 확인",
        "clear": "종료",
        "clearWithPin": "PIN으로 종료",
        "acknowledgeCommand": "SOS 사건 확인",
        "clearCommand": "SOS 사건 종료",
        "noActiveIncident": "활성 SOS 사건 없음",
        "button": "SOS",
        "buttonAria": "길게 눌러 SOS 긴급 상황 시작",
        "buttonHold": "{{seconds}}초 누르기",
        "behaviors": {
          "silent_duress": "무음 강요",
          "silent_disarm": "무음 강요",
          "loud_panic": "경고음 긴급 호출",
          "incident_only": "사건만 기록",
          "trigger_alarm": "경보 발령",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "아직 열려 있음",
        "consequenceBypass": "경비 설정 시 아직 열려 있으면 닫힐 때까지 우회됩니다.",
        "consequenceViolation": "경비 설정 시 아직 열려 있으면 경보가 울립니다.",
        "armAnyway": "그래도 경비 설정",
        "cancel": "취소",
        "cancelled": "경비 설정이 취소되었습니다.",
        "armingWithOpen": "경비 설정 중. 아직 열려 있음: {{sensors}}",
        "bypassed": "닫힐 때까지 우회됨: {{sensors}}",
        "verificationFailed": "문과 창문을 확인할 수 없습니다.",
        "unavailableSensor": "{{name}} (사용할 수 없음)"
      }
    },
    "alarmCard": {
      "title": "경보 카드",
      "description": "RUBISE 카드 리소스를 등록하고, 대시보드 템플릿을 복사하며, 최소한으로 설정된 카드의 대체 기본값을 관리합니다.",
      "sections": {
        "appearance": {
          "title": "대체 카드 외관",
          "description": "RUBISE 사용자 지정 경보 카드가 대시보드에 표시되는 방식을 제어합니다."
        },
        "content": {
          "title": "대체 대시보드 콘텐츠",
          "description": "카드에 센서 정보를 얼마나 표시할지 선택합니다."
        },
        "keypad": {
          "title": "대체 키패드 및 PIN",
          "description": "카드가 PIN 입력을 요청하고 표시하는 방식을 설정합니다."
        },
        "setup": {
          "title": "스마트 카드 설정",
          "description": "사용자 지정 카드 리소스를 등록하고 수동 설정 안내를 확인합니다."
        },
        "manual": {
          "title": "수동 설정",
          "description": "카드를 직접 설정하려면 리소스 URL이나 카드 YAML을 복사하세요."
        }
      },
      "setupGuidance": {
        "title": "설정 안내",
        "description": "리소스를 등록하고 Home Assistant를 다시 시작하거나 다시 로드한 다음, 대시보드 카드 편집기에서 각 RUBISE 카드를 추가하고 설정하세요.",
        "perCard": "각 대시보드 카드는 고유한 레이아웃, 크기, 테마, 키패드 동작, 센서 표시를 가질 수 있습니다.",
        "globalFallback": "전역 설정은 대체 기본값일 뿐입니다. 카드별 설정이 우선합니다."
      },
      "templates": {
        "title": "카드 템플릿",
        "description": "대시보드 유형별로 시작용 YAML 설정을 복사합니다.",
        "standard": "표준 대시보드 카드",
        "mobile": "모바일 컴팩트 카드",
        "wall": "태블릿 / 벽걸이 패널 카드",
        "monitor": "센서 모니터 카드",
        "compatibility": "호환성 카드",
        "copy": "YAML 복사",
        "copied": "복사됨"
      },
      "everyday": {
        "description": "모든 RUBISE 카드의 기본값입니다. 카드는 대시보드 편집기에서 이를 재정의할 수 있습니다."
      },
      "globalFallback": {
        "title": "전역 대체 기본값",
        "description": "개별 RUBISE 카드에 자체 설정이 없을 때만 사용됩니다. 기기별 레이아웃은 대시보드 편집기에서 각 카드를 설정하세요.",
        "advanced": "고급 대체 기본값"
      },
      "smartSetup": {
        "title": "스마트 RUBISE Home Alarm 카드",
        "description": "RUBISE 사용자 지정 카드 리소스를 등록한 다음, 대시보드에 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
        "resource": {
          "title": "카드 리소스",
          "register": "스마트 카드 리소스 등록",
          "check": "리소스 확인",
          "installed": "설치됨",
          "missing": "없음",
          "reloadRequired": "등록됨",
          "manualRequired": "수동 설정 필요",
          "unknown": "알 수 없음",
          "registered": "등록됨",
          "refreshNotice": "리소스가 등록되었습니다. 대시보드 편집기에서 RUBISE 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
          "reloadNotice": "대시보드 편집기에서 RUBISE 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
          "refreshHelp": "카드 선택기에 카드가 나타나지 않으면 Home Assistant를 다시 시작하거나 다시 로드한 다음 대시보드 편집기를 다시 여세요.",
          "refreshButton": "Home Assistant 다시 로드",
          "refreshConfirm": "지금 Home Assistant를 다시 로드할까요? 저장하지 않은 대시보드 편집 내용이 사라질 수 있습니다."
        },
        "suggestions": {
          "title": "설정 제안",
          "expert": {
            "title": "전문가",
            "description": "카드 리소스를 등록한 다음, 원하는 대시보드에 카드를 직접 추가하세요."
          },
          "recommended": {
            "title": "권장",
            "description": "RUBISE 스마트 카드를 기본 경보 카드로 사용하세요. 리소스를 등록한 후 개요에 직접 추가합니다. 카드를 하나만 표시하려면 기본 Home Assistant 경보 카드를 직접 제거하거나 숨길 수 있습니다."
          },
          "compatibility": {
            "title": "호환성",
            "description": "두 카드를 모두 사용하세요. 기본 Home Assistant 경보 카드를 표시한 채로 두고 그 옆에 RUBISE 스마트 카드를 추가합니다."
          }
        },
        "manual": {
          "title": "수동 카드 설정",
          "subtitle": "고급/수동 설정을 위한 리소스 URL과 YAML 예시입니다.",
          "resourceUrl": "리소스 URL",
          "resourceType": "리소스 유형",
          "module": "JavaScript 모듈",
          "cardYaml": "카드 YAML",
          "copyResource": "리소스 URL 복사",
          "copyYaml": "카드 YAML 복사",
          "copied": "복사됨"
        }
      },
      "header": {
        "title": "경보 카드",
        "description": "RUBISE 카드 리소스를 등록하고 Home Assistant를 다시 시작하거나 다시 로드한 다음, 대시보드 카드 편집기에서 각 RUBISE 카드를 추가하고 설정하세요.",
        "guidance": "각 대시보드 카드는 고유한 레이아웃, 크기, 테마, 키패드 동작, 센서 표시를 가질 수 있습니다. 카드별 설정이 우선합니다."
      }
    },
    "severity": {
      "info": "정보",
      "warning": "경고",
      "critical": "심각",
      "emergency": "긴급"
    },
    "sos": {
      "title": "SOS / 강요",
      "description": "무음 강요, 긴급 호출 동작, 긴급 전용 소스, 사건 알림, 외부 SOS 자동화 이벤트를 설정합니다.",
      "status": {
        "disabled": "비활성화됨",
        "ready": "준비됨",
        "active": "활성 사건",
        "acknowledged": "확인됨"
      },
      "profiles": {
        "duress": "강요",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "무음 강요",
        "loudPanic": "경고음 긴급 호출",
        "incidentOnly": "사건만 기록",
        "triggerAlarm": "경보 발령",
        "silentDuressDescription": "일반 경보 화면은 평온하게 유지하면서 숨겨진 긴급 사건을 만들고 신뢰하는 대상에게 알립니다.",
        "loudPanicDescription": "눈에 보이는 긴급 사건을 만들고 긴급 알림을 보냅니다. 사이렌이나 긴급 동작과 함께 사용할 수 있습니다.",
        "incidentOnlyDescription": "경보 상태를 변경하지 않고 SOS/강요 사건을 만들고 알립니다.",
        "triggerAlarmDescription": "SOS/강요 사건을 만들고 일반 경보 파이프라인을 통해 경보를 발령합니다.",
        "silent_duress": {
          "label": "무음 강요",
          "description": "일반 경보 화면은 평온하게 유지하면서 숨겨진 긴급 사건을 만들고 신뢰하는 대상에게 알립니다."
        },
        "loud_panic": {
          "label": "경고음 긴급 호출",
          "description": "눈에 보이는 긴급 사건을 만들고 긴급 알림을 보냅니다. 사이렌이나 긴급 동작과 함께 사용할 수 있습니다."
        },
        "incident_only": {
          "label": "사건만 기록",
          "description": "경보 상태를 변경하지 않고 SOS/강요 사건을 만들고 알립니다."
        },
        "trigger_alarm": {
          "label": "경보 발령",
          "description": "SOS/강요 사건을 만들고 일반 경보 파이프라인을 통해 경보를 발령합니다."
        }
      },
      "behavior": {
        "title": "동작",
        "guideTitle": "동작 안내"
      },
      "fields": {
        "clearAtPanelHelp": "이 설정과 관계없이, 강요 또는 SOS PIN은 사건을 시작하고 물리적 패널에서 입력한 일반 PIN은 사건을 종료합니다.",
        "enabled": "SOS / 강요 활성화",
        "enabledHelp": "긴급 PIN, 설정된 소스, 카드 제스처, 하드웨어 패널이 SOS / 강요 사건을 만들 수 있게 합니다.",
        "defaultDuressBehavior": "기본 강요 동작",
        "defaultDuressBehaviorHelp": "무음 강요는 신뢰하는 대상에게 알리면서 일반 경보 화면을 평온하게 유지합니다.",
        "defaultSosBehavior": "기본 SOS 동작",
        "defaultSosBehaviorHelp": "경고음 긴급 호출은 명확한 긴급 신호를 위한 것이며 경보를 발령하도록 설정할 수 있습니다.",
        "blockAudibleDuringDuress": "강요 중에는 자동화를 조용하게 유지",
        "blockAudibleDuringDuressHelp": "강요 사건이 활성화된 동안 자동화는 사이렌, 스피커, 음성 메시지처럼 소리를 내는 단계를 건너뜁니다. 조명, 웹훅, 알림은 계속 실행됩니다. 이 설정을 끄면 자동화가 사이렌을 울려 누군가 도움을 요청했다는 사실이 드러날 수 있습니다.",
        "unknownSoundTitle": "RUBISE는 이 단계들이 소리를 내는지 알 수 없습니다",
        "unknownSoundBody": "이 자동화 단계는 강요 중에도 계속 실행됩니다. 사이렌이나 스피커를 작동시키면 누군가 도움을 요청했다는 사실이 드러날 수 있습니다. 각 단계를 확인하고 소리를 내는 단계는 제거하세요.",
        "unknownSoundMore": "그 외 {{count}}개.",
        "includeDuressDetailsInEvents": "이벤트에 강요 세부 정보 포함",
        "includeDuressDetailsInEventsHelp": "기본적으로 꺼져 있어서, Home Assistant 이벤트, MQTT, ESPHome 노드에서는 강요 사건이 일반적인 무음 SOS로 표시됩니다. 비공개 모니터링에만 이 설정을 켜세요. Home Assistant 이벤트나 MQTT를 구독하는 모든 것이 강요가 사용되었음을 알 수 있게 됩니다. “SOS 종료” 반응은 이 설정을 켜도 강요 사건에서는 실행되지 않습니다."
      },
      "incident": {
        "title": "현재 사건 상태",
        "none": "활성 SOS 사건이 없습니다.",
        "activeTitle": "긴급 사건 진행 중",
        "acknowledgedTitle": "긴급 사건 확인됨",
        "started": "{{time}}에 시작",
        "source": "출처: {{source}}",
        "clearHelp": "종료하면 반복 알림이 중지되고 긴급 상황을 해결한 사람이 기록됩니다.",
        "acknowledgedBy": "{{time}}에 {{actor}}이(가) 확인함",
        "acknowledgeHelp": "확인은 관리자가 사건을 보았음을 기록합니다. 사건은 종료될 때까지 계속 활성 상태입니다.",
        "acknowledgeDialogHelp": "이 사건을 확인하려면 관리자 PIN 또는 활성화된 SOS 사건 제어 PIN을 입력하세요.",
        "acknowledgeAdminPinHelp": "사건 확인이 허용된 관리자 PIN 또는 유효한 SOS 사건 제어 PIN을 입력하세요.",
        "clearAdminPinHelp": "사건 종료가 허용된 관리자 PIN 또는 유효한 SOS 사건 제어 PIN을 입력하세요."
      },
      "pins": {
        "title": "PIN 설정",
        "duressTitle": "강요 PIN",
        "duressDescription": "누군가 강제로 경보를 해제하게 되었을 때 사용합니다. 시스템은 정상적으로 해제된 것처럼 보이지만, 신뢰하는 연락처에는 조용히 알림이 가고 강요 사건이 기록됩니다.",
        "sosTitle": "SOS PIN",
        "sosDescription": "명확한 긴급 호출 또는 긴급 활성화에 사용합니다. 선택한 동작에 따라 경고음 긴급 호출, 경보 발령, 사건만 기록하는 긴급 상황을 만들 수 있습니다.",
        "defaultWarning": "기본 긴급 PIN은 추측하기 쉽습니다. SOS / 강요 모드를 사용하기 전에 강요 PIN, SOS PIN, SOS 사건 제어 PIN을 변경하거나, 테스트를 위해 기본 PIN을 허용하려면 「이해했습니다」를 선택하세요.",
        "newDuressPin": "새 강요 PIN",
        "newSosPin": "새 SOS PIN",
        "duressDefaultPin": "기본 강요 PIN: {{pin}}",
        "sosDefaultPin": "기본 SOS PIN: {{pin}}",
        "defaultPinHelp": "긴급 모드를 사용하기 전에 이 PIN을 변경하세요. 기본 긴급 PIN은 활성화하기 전에 변경하거나 명시적으로 확인해야 합니다.",
        "confirmDefaultPin": "기본 긴급 PIN을 허용하는 것을 이해했습니다",
        "incidentControlSection": "사건 제어",
        "incidentControlTitle": "SOS 사건 제어 PIN",
        "incidentControlDescription": "일반 경보 키패드에서 활성 SOS/강요 사건을 확인하거나 종료하는 데 사용하는 선택적 PIN입니다. 이 PIN으로는 SOS가 발령되지 않습니다. SOS/강요 사건이 활성화된 동안에만 작동합니다.",
        "incidentControlDefaultPin": "기본 SOS 사건 제어 PIN: {{pin}}",
        "incidentControlMode": "이 PIN을 입력했을 때",
        "incidentControlModeHelp": "SOS/강요 사건이 활성화된 동안 이 PIN이 수행할 동작을 선택하세요.",
        "incidentControlModeHelpAcknowledgeThenClear": "처음 유효하게 입력하면 활성 사건을 확인하고 미리 알림을 일시 중지합니다. 두 번째 유효한 입력은 사건을 종료합니다.",
        "incidentControlModes": {
          "disabled": "아무것도 하지 않음 / 비활성화",
          "acknowledge": "사건 확인",
          "clear": "사건 종료",
          "acknowledgeThenClear": "먼저 확인하고 두 번째 입력 시 종료"
        },
        "newIncidentControlPin": "새 SOS 사건 제어 PIN",
        "adminPinDialogHelp": "이 긴급 PIN 변경을 승인하려면 기존 관리자 PIN을 입력하세요.",
        "defaultPinChanged": "기본 PIN이 변경되었습니다.",
        "offWarning": "SOS / 강요가 꺼져 있어 이 PIN들은 아직 작동하지 않습니다."
      },
      "notifications": {
        "title": "알림 및 에스컬레이션",
        "severity": "심각도",
        "severityHelp": "기기별 소리, 진동, 볼륨 재정의 규칙을 포함해, 기존 알림 엔진이 SOS/강요 알림을 전달하는 방식을 제어합니다.",
        "repeatUntil": "알림 반복",
        "repeatUntilHelp": "긴급 미리 알림이 중지되는 시점을 제어합니다.",
        "repeatInterval": "반복 간격 (초)",
        "repeatIntervalHelp": "최소 30초입니다. 기본값은 300초입니다.",
        "groupsHelp": "SOS / 강요 사건을 받는 알림 그룹입니다.",
        "devicesHelp": "SOS / 강요 사건을 받는 직접 알림 기기입니다.",
        "volumeOverrideTitle": "볼륨 재정의",
        "volumeOverrideHint": "볼륨 재정의는 알림 > 기기에서 기기별로 제어합니다.",
        "openDevices": "알림 기기 열기",
        "peopleLabel": "알림 대상 사람",
        "peopleHelp": "각 사람에게는 배정된 모든 휴대폰으로 알림이 전송됩니다. 두 앱을 모두 사용하는 휴대폰은 RUBISE 앱을 통해 한 번만 알림을 받습니다.",
        "personNoPhone": "배정된 휴대폰이 없습니다. 사용자 섹션에서 배정하세요.",
        "noPeople": "사용 설정된 사용자가 아직 없습니다. 사용자 섹션에서 사람을 추가하세요.",
        "moreTargets": "추가 대상",
        "moreTargetsCount": "추가 대상(선택됨: {{count}})",
        "moreTargetsHelp": "사람 기반이 아닌 설치를 위한 알림 그룹과 개별 휴대폰입니다.",
        "volumeOverrideCompanionHint": "Companion 앱을 사용하는 휴대폰에만 적용되며, 알림 > 기기에서 기기별로 설정합니다. RUBISE 앱을 사용하는 휴대폰은 앱에서 설정한 경보음을 사용합니다."
      },
      "repeat": {
        "never": "반복하지 않음",
        "acknowledged": "확인될 때까지",
        "cleared": "종료될 때까지"
      },
      "sources": {
        "title": "긴급 소스",
        "description": "전용 센서와 하드웨어 입력은 일반 경보 제어가 되지 않고도 SOS / 강요 사건을 만들 수 있습니다.",
        "addTitle": "긴급 소스 추가",
        "editTitle": "긴급 소스 편집",
        "profile": "프로필",
        "behavior": "동작",
        "participation": "경보 참여",
        "emergencyOnly": "긴급 전용 소스",
        "alsoAlarmSensor": "경보 센서로도 사용",
        "emergencyOnlyHelp": "긴급 전용 소스는 발령하지 않는 숨겨진 SOS 구역으로 이동됩니다. 이 입력이 일반 경비 모드에도 참여해야 할 때만 경보 센서로도 사용을 선택하세요."
      },
      "actions": {
        "acknowledge": "확인",
        "clearIncident": "사건 종료",
        "setDuressPin": "강요 PIN 설정",
        "setSosPin": "SOS PIN 설정",
        "addSource": "소스 추가",
        "testDuress": "강요 사건 테스트",
        "testSos": "SOS 사건 테스트",
        "setIncidentControlPin": "SOS 제어 PIN 설정"
      },
      "recent": {
        "title": "최근 사건",
        "empty": "표시할 최근 사건이 없습니다.",
        "description": "빠르게 검토할 수 있도록 최근 SOS/강요 활동을 표시합니다. 이 목록을 지워도 감사 기록은 유지됩니다.",
        "displayWindow": "최근 사건 표시 기간",
        "displayWindowHelp": "종료된 사건이 이 목록에 계속 표시되는 기간을 제어합니다. 감사 기록은 삭제되지 않습니다.",
        "displayWindow7": "7일",
        "displayWindow14": "14일",
        "displayWindow30": "30일",
        "displayWindowAll": "전체",
        "clear": "최근 사건 지우기",
        "clearConfirmTitle": "최근 사건을 지울까요?",
        "clearConfirmBody": "SOS / 강요 최근 목록에서 종료된 사건만 숨깁니다. 감사 기록과 경보 기록은 유지됩니다.",
        "emptyAfterClear": "종료된 사건은 감사 기록에 계속 보관됩니다."
      },
      "audit": {
        "sos_triggered": "사건 생성됨",
        "sos_cleared": "사건 종료됨",
        "sos_acknowledged": "사건 확인됨",
        "sos_pin_changed": "SOS PIN 변경됨",
        "duress_pin_changed": "강요 PIN 변경됨",
        "sos_clear_policy_changed": "종료 정책 변경됨",
        "ack_clear_pin_changed": "SOS 사건 제어 PIN 변경됨",
        "sos_acknowledged_by_incident_control_pin": "SOS 사건 제어 PIN으로 사건 확인됨",
        "sos_cleared_by_incident_control_pin": "SOS 사건 제어 PIN으로 사건 종료됨",
        "sos_incident_control_pin_rejected": "SOS 사건 제어 PIN 거부됨",
        "sos_notification_action_rejected": "SOS 알림 동작 거부됨",
        "sos_audible_action_blocked": "강요 중 자동화 단계를 조용히 유지함"
      },
      "errors": {
        "pinMin6": "긴급 PIN은 6자리 이상이어야 합니다",
        "pickSource": "먼저 관리되는 긴급 소스를 선택하세요",
        "confirmDefaultDuressPin": "강요 PIN을 활성화하기 전에 강요 PIN을 변경하거나 「이해했습니다」를 선택하세요.",
        "confirmDefaultSosPin": "SOS PIN을 활성화하기 전에 SOS PIN을 변경하거나 「이해했습니다」를 선택하세요.",
        "confirmDefaultIncidentControlPin": "SOS 사건 제어 PIN을 활성화하기 전에 변경하거나 「이해했습니다」를 선택하세요."
      },
      "haEvents": {
        "title": "Home Assistant 이벤트",
        "description": "SOS/강요 사건은 Home Assistant 이벤트도 내보내므로, 고급 사용자가 RUBISE Home Alarm 밖에서 자동화를 만들 수 있습니다.",
        "expand": "이벤트 이름 표시"
      },
      "incidents": {
        "duressCreated": "강요 사건 생성됨",
        "sosCreated": "SOS 사건 생성됨",
        "cleared": "SOS 사건 종료됨",
        "acknowledged": "SOS 사건 확인됨",
        "event": "SOS / 강요 이벤트",
        "testIncident": "테스트 사건",
        "sourceLine": "출처: {{source}}",
        "actorLine": "출처: {{source}} · 처리자: {{actor}}",
        "statusCreated": "활성",
        "statusAcknowledged": "확인됨",
        "statusCleared": "종료됨",
        "acknowledgeAdminPinHelp": "사건 확인이 허용된 관리자 PIN 또는 유효한 SOS 사건 제어 PIN을 입력하세요.",
        "clearAdminPinHelp": "사건 종료가 허용된 관리자 PIN 또는 유효한 SOS 사건 제어 PIN을 입력하세요.",
        "statusHeldBack": "조용히 유지됨"
      },
      "readiness": {
        "title": "긴급 상황 준비 상태",
        "description": "실제 긴급 상황에서 SOS / 강요에 의존하기 전에 이 체크리스트를 사용하세요. 안내용일 뿐이며, 백엔드가 모든 보안 규칙을 적용합니다.",
        "readyBadge": "준비됨",
        "summaryReady": "핵심 SOS / 강요 설정이 준비된 것으로 보입니다.",
        "summaryWarnings": "이 기능에 의존하기 전에 {{count}}개 항목을 검토해야 할 수 있습니다.",
        "privacyTitle": "무음 강요 개인정보",
        "privacyDesc": "무음 강요는 일반 경보 화면을 평온하게 유지합니다. 관리자/설정 UI에는 안전 및 감사 검토를 위해 사건이 계속 표시될 수 있습니다.",
        "systemEnabledTitle": "SOS / 강요 활성화됨",
        "systemEnabledDesc": "긴급 PIN, 소스, 제스처, 패널 인텐트가 사건을 만들 수 있습니다.",
        "systemDisabledTitle": "SOS / 강요 비활성화됨",
        "systemDisabledDesc": "기능을 활성화하기 전까지 긴급 신호는 SOS / 강요 사건을 만들지 않습니다.",
        "duressReadyTitle": "강요 PIN 준비됨",
        "duressReadyDesc": "강요 PIN이 활성화되어 있으며 기본 긴급 PIN을 사용하지 않습니다.",
        "duressDefaultTitle": "강요 PIN이 아직 기본값입니다",
        "duressDefaultDesc": "실제로 사용하기 전에 강요 PIN을 변경하거나 기본값을 명시적으로 확인하세요.",
        "duressDisabledTitle": "강요 PIN 비활성화됨",
        "duressDisabledDesc": "PIN으로 인한 강제 해제 강요가 꺼져 있습니다. 활성화되어 있으면 다른 긴급 소스는 계속 사용할 수 있습니다.",
        "sosReadyTitle": "SOS PIN 준비됨",
        "sosReadyDesc": "SOS PIN이 활성화되어 있으며 기본 긴급 PIN을 사용하지 않습니다.",
        "sosDefaultTitle": "SOS PIN이 아직 기본값입니다",
        "sosDefaultDesc": "실제로 사용하기 전에 SOS PIN을 변경하거나 기본값을 명시적으로 확인하세요.",
        "sosDisabledTitle": "SOS PIN 비활성화됨",
        "sosDisabledDesc": "SOS PIN을 통한 명시적 긴급 활성화가 꺼져 있습니다. 활성화되어 있으면 다른 긴급 소스는 계속 사용할 수 있습니다.",
        "notificationsReadyTitle": "알림 사용 가능",
        "notificationsReadyDesc": "SOS / 강요는 기존 알림 엔진과 기기 전달 규칙을 사용할 수 있습니다.",
        "notificationsDisabledTitle": "알림 비활성화됨",
        "notificationsDisabledDesc": "긴급 사건은 계속 기록될 수 있지만 알림이 아무에게도 전달되지 않을 수 있습니다.",
        "targetsReadyTitle": "알림 대상 선택됨",
        "targetsReadyDesc": "설정된 그룹 또는 기기가 SOS / 강요 알림을 받습니다.",
        "targetsMissingTitle": "선택된 SOS / 강요 대상 없음",
        "targetsMissingDesc": "신뢰하는 연락처에 알림이 가도록 알림 그룹 또는 기기를 하나 이상 선택하세요.",
        "testReadyTitle": "최근 테스트 전송됨",
        "testReadyDesc": "설정 패널의 SOS / 강요 테스트가 감사 로그에 있습니다.",
        "testMissingTitle": "최근 테스트 없음",
        "testMissingDesc": "대상과 기기 전달 동작을 설정한 후 테스트 사건을 보내세요.",
        "repeatReadyTitle": "반복 미리 알림 활성화됨",
        "repeatReadyDesc": "활성 사건은 설정된 중지 조건까지 반복됩니다.",
        "repeatOffTitle": "반복 미리 알림 꺼짐",
        "repeatOffDesc": "다른 사건 동작이 없으면 긴급 알림은 한 번만 전송됩니다.",
        "clearProtectedTitle": "종료하려면 관리자 PIN 필요",
        "clearProtectedDesc": "활성 사건을 종료하려면 관리자 확인이 필요합니다.",
        "clearUnprotectedTitle": "종료에 관리자 PIN이 필요하지 않음",
        "clearUnprotectedDesc": "관리자 PIN을 입력하지 않고도 이 패널에서 사건을 종료할 수 있습니다.",
        "sourcesReadyTitle": "긴급 소스 설정됨",
        "sourcesReadyDesc": "전용 센서 또는 하드웨어 소스가 하나 이상 사건을 만들 수 있습니다.",
        "sourcesMissingTitle": "설정된 긴급 소스 없음",
        "sourcesMissingDesc": "긴급 PIN이나 카드 제스처만 사용한다면 문제없습니다.",
        "warningBadgeOne": "1개 항목",
        "warningBadgeMany": "{{count}}개 항목",
        "summaryWarningOne": "이 기능에 의존하기 전에 1개 항목을 검토해야 할 수 있습니다.",
        "warningBadgeMany_one": "{{count}}개 항목",
        "summaryWarnings_one": "이 기능에 의존하기 전에 {{count}}개 항목을 검토해야 할 수 있습니다."
      },
      "testing": {
        "title": "테스트 및 전달 미리보기",
        "summary": "알림을 받을 대상을 미리 확인하고 의도적인 테스트 사건을 보냅니다.",
        "description": "SOS / 강요에 의존하기 전에 사용하세요. 테스트는 감사 항목을 만들지만 설정 패널 테스트로 표시됩니다.",
        "severity": "심각도",
        "targets": "알림 대상",
        "repeat": "반복 정책",
        "lastTest": "마지막 테스트",
        "noLastTest": "아직 보낸 테스트 사건 없음",
        "lastTestBadge": "테스트됨",
        "noTestBadge": "테스트되지 않음",
        "noTargets": "선택된 대상 없음",
        "moreTargets": "외 {{count}}개",
        "deliveryTitle": "기기 전달 동작",
        "deliveryDesc": "SOS / 강요는 기기별 소리, 진동, 언어, 볼륨 재정의 설정을 포함해 기존 알림 엔진을 사용합니다.",
        "confirm": "SOS / 강요 사건을 받는 모든 사람에게 실제 알림을 보내고 테스트 사건을 만듭니다. 끝나면 종료하세요.",
        "send": "테스트 보내기"
      },
      "escalation": {
        "summary": "SOS / 강요 에스컬레이션은 알림에서 설정합니다. 에스컬레이션 지연 후에도 사건이 활성 상태로 남아 있을 때만 실행됩니다.",
        "openSettings": "에스컬레이션 설정 열기"
      },
      "acknowledgement": {
        "title": "확인 동작",
        "description": "확인은 사건을 보았음을 확인하는 것입니다. 그것만으로 긴급 상황이 종료되지는 않습니다.",
        "stopReminders": "확인하면 반복 미리 알림 중지",
        "stopRemindersHelp": "기본적으로 켜져 있습니다. 사건은 계속 활성 상태로 남지만 확인 후에는 미리 알림이 중지됩니다.",
        "stopEscalation": "확인하면 에스컬레이션 중지",
        "stopEscalationHelp": "기본적으로 꺼져 있습니다. 확인만으로 에스컬레이션을 멈춰도 되는 워크플로가 아니라면 에스컬레이션을 활성 상태로 두세요.",
        "sendConfirmation": "확인 완료 알림 보내기",
        "sendConfirmationHelp": "실행 가능한 확인이 활성화되어 있으면 사건을 확인한 기기로 결과 확인을 다시 보냅니다.",
        "requirePin": "확인하려면 PIN 필요",
        "requirePinHelp": "활성화하면 이 패널에서 확인하려면 관리자 PIN 또는 활성화된 SOS 사건 제어 PIN이 필요합니다."
      },
      "recipients": {
        "title": "알림을 받는 사람",
        "noOneElse": "다른 사람에게는 알림이 가지 않습니다. 휴대폰이나 사람을 더 추가하세요.",
        "noOneElseHelp": "그래도 저장할 수 있습니다. 혼자 사는 집은 사이렌이나 자동화에 의존할 수 있습니다.",
        "affected": "영향: {{ways}}",
        "checking": "알림을 받을 사람을 확인하는 중...",
        "unavailable": "알림을 받을 사람을 확인할 수 없었습니다.",
        "unavailableHelp": "이는 누군가에게 알림이 간다는 것을 확인해 주지 않습니다.",
        "nobodyElse": "다른 사람 없음",
        "viaEscalation": "{{name}} (종료되지 않으면 나중에)",
        "noWays": "아직 SOS를 시작할 수 있는 방법이 켜져 있지 않습니다.",
        "phoneWay": "{{name}}의 SOS 버튼",
        "pill": "알림 대상 확인",
        "personNoPhone": "{{name}}에게는 경보 알림을 받을 수 있는 휴대폰이 없습니다.",
        "personDisabled": "{{name}}은(는) 사용 중지되었거나 더 이상 존재하지 않습니다."
      },
      "guide": {
        "howItEnds": "사건을 종료하려면 경보에 이미 해제됨으로 표시되어 있더라도 벽 패널이나 키패드에서 일반 PIN을 입력하세요.",
        "open": "안내 설정",
        "stepOf": "{{total}}단계 중 {{step}}단계: {{title}}",
        "stepStart": "시작 방법",
        "stepAction": "수행 동작",
        "stepWho": "알림을 받는 사람",
        "stepTest": "안전 테스트",
        "testHelp": "이 휴대폰에 테스트 알림을 보냅니다. 사이렌, 경보, 사건은 발생하지 않습니다.",
        "testSend": "테스트 보내기",
        "checkReceipts": "수신 확인 보기",
        "sent": "전송됨",
        "received": "수신됨",
        "unknown": "확인되지 않음",
        "failed": "수신되지 않음",
        "cooldown": "몇 초 기다린 다음 다시 시도하세요.",
        "testFailed": "테스트를 보낼 수 없었습니다."
      }
    },
    "setupWizard": {
      "title": "경보 설정 안내",
      "description": "사용자, 구역, 모드, 알림 대상, RUBISE 앱 휴대폰, SOS, 기기/카메라, 센서 맵을 설정합니다. 전체 탭은 한 번의 클릭으로 열 수 있습니다.",
      "loading": "설정 상태를 불러오는 중...",
      "exit": "닫기",
      "back": "뒤로",
      "next": "다음",
      "skip": "지금은 건너뛰기",
      "finish": "설정 검토 완료",
      "notCompleted": "설정 마법사가 아직 완료되지 않았습니다.",
      "lastCompleted": "마지막 완료: {{time}}",
      "stepProgress": "{{total}}단계 중 {{current}}단계",
      "testResult": "{{time}}의 {{status}}",
      "overviewPrompt": {
        "title": "경보 안내 설정 완료",
        "description": "짧은 마법사가 사용자, 구역, 경비 모드, 알림, RUBISE 앱 휴대폰, SOS / 강요, 기록, 기기/카메라, 센서를 추가하는 방법을 점검합니다.",
        "start": "안내 설정 시작",
        "dismiss": "닫기"
      },
      "status": {
        "ready": "준비됨",
        "warning": "검토 필요",
        "missing": "누락됨",
        "optional": "선택 사항",
        "skipped": "건너뜀"
      },
      "overall": {
        "ready": {
          "title": "설정이 준비된 것으로 보입니다",
          "description": "필수 경보 설정 점검을 통과했습니다. 선택 항목은 나중에 다듬을 수 있습니다."
        },
        "warning": {
          "title": "검토 항목이 있지만 설정은 사용할 수 있습니다",
          "description": "누락된 필수 설정 항목은 없지만, 시스템에 의존하기 전에 하나 이상의 영역을 테스트하거나 검토해야 합니다."
        },
        "missing": {
          "title": "필수 항목 설정이 아직 필요합니다",
          "description": "RUBISE Home Alarm의 보호에 의존하기 전에 누락된 항목을 완료하세요."
        }
      },
      "steps": {
        "users": {
          "short": "사용자",
          "title": "사용자 및 PIN",
          "description": "경보를 관리하고 복구할 수 있는 활성화된 관리자가 한 명 이상 있어야 합니다.",
          "helper": "PIN 또는 지원되는 자격 증명으로 관리자 사용자를 만드세요. PIN 값은 사용자 탭과 같은 보안 사용자 API를 통해 기록됩니다."
        },
        "zones": {
          "short": "구역",
          "title": "경보 구역",
          "description": "센서가 속하는 일반 경보 영역을 만드세요.",
          "helper": "실제 경보 보호 범위에 구역을 사용하세요. 알림 전용 및 SOS 전용 영역은 일반 경보 발령과 분리됩니다."
        },
        "sensors": {
          "short": "센서",
          "title": "센서",
          "description": "관리되는 센서를 검토하고 활성화된 센서를 일반 경보 구역에 지정하세요.",
          "helper": "센서는 전체 센서 탭에서 설정하며, 페어링, 바인딩, 검토 대기열이 계속 표시됩니다."
        },
        "modes": {
          "short": "모드",
          "title": "경비 모드",
          "description": "재택 경비 설정 또는 외출 경비 설정이 일반 구역을 하나 이상 보호하는지 확인하세요.",
          "helper": "각 경비 모드에 참여하는 구역을 검토하세요. 마법사는 준비 상태만 점검하며 경보를 경비 설정하지 않습니다."
        },
        "notifications": {
          "short": "대상",
          "title": "알림 대상",
          "description": "활성화된 알림 기기 또는 그룹(Home Assistant notify 서비스, HTML5 또는 기타 대상)을 하나 이상 설정하세요.",
          "helper": "이 단계는 일반 notify 서비스와 그룹에 사용하세요. RUBISE 앱 휴대폰은 다음 단계의 기기에서 설정합니다."
        },
        "notification_test": {
          "short": "알림 테스트",
          "title": "알림 전달 테스트",
          "description": "안전한 설정 테스트 알림을 보내 전달이 작동하는지 확인하세요.",
          "helper": "테스트 메시지만 보냅니다. 경보, SOS / 강요, 센서 알림, 레시피는 작동하지 않습니다."
        },
        "history_card": {
          "short": "기록/카드",
          "title": "기록 및 스마트 경보 카드",
          "description": "일상적으로 사용할 명확한 제어 화면과 기록을 검토할 방법이 있는지 확인하세요.",
          "helper": "개요는 상태 대시보드입니다. 스마트 경보 카드는 제어 화면이고, 기록은 상세 이벤트 로그입니다."
        },
        "review": {
          "short": "검토",
          "title": "준비 상태 검토",
          "description": "설정 요약을 검토하고 마법사를 완료하세요.",
          "helper": "마법사를 완료하면 UI에 사용할 준비 상태 스냅샷이 저장됩니다. 경보 상태나 동작은 변경되지 않습니다."
        },
        "welcome": {
          "short": "시작",
          "title": "시작",
          "description": "필수 항목부터 시작하고 고급 설정은 한 번의 클릭으로 열 수 있게 유지하세요.",
          "helper": "처음 설정할 때 이 마법사를 사용하세요. 세부 조정이 필요하면 언제든지 전체 탭을 여세요."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / 강요",
          "description": "긴급 PIN, 무음 강요, 긴급 호출 동작, 알림 대상을 검토하세요.",
          "helper": "SOS / 강요는 선택 사항이지만, 누군가 의존하기 전에 긴급 동작을 신중하게 정해야 합니다."
        },
        "mobile": {
          "short": "휴대폰",
          "title": "RUBISE 앱 / 모바일 휴대폰",
          "description": "Companion 휴대폰을 등록하면 알림 대상이 되고 나중에 보안 휴대폰 동작을 사용할 수 있습니다.",
          "helper": "휴대폰은 기기 → 알림 기기에서 등록합니다. 이 단계에서는 클라우드 앱 체크를 설정하지 않습니다."
        },
        "devices": {
          "short": "기기",
          "title": "기기 및 카메라",
          "description": "휴대폰, 카메라, 경보 동작, 이벤트 소스, 수명 주기 도구에는 기기 허브를 사용하세요.",
          "helper": "여기서 등록한 카메라는 관리되는 카메라 센서를 만들며, 나중에 센서 또는 구역에서 지정합니다."
        },
        "sensors_guide": {
          "short": "센서 맵",
          "title": "센서가 RUBISE에 들어오는 방법",
          "description": "센서는 센서 탭에 있습니다. RF Bridge, MQTT 관리자, ESPHome 관리자, 카메라는 각각 다른 방식으로 이 레지스트리에 입력합니다.",
          "helper": "이 단계는 구성을 설명합니다. 하드웨어를 페어링하거나 센서 기록을 편집하지 않습니다."
        }
      },
      "actions": {
        "openUsers": "사용자 열기",
        "openZones": "구역 열기",
        "openSensors": "센서 열기",
        "openRfBridge": "RF Bridge 열기",
        "openModes": "모드 열기",
        "openNotifications": "알림 열기",
        "sendTestNotification": "테스트 알림 보내기",
        "openRecipes": "레시피 열기",
        "openAlarmCard": "경보 카드 열기",
        "openHistory": "기록 열기",
        "openOverview": "개요 열기",
        "openDevices": "기기 열기",
        "saveUser": "사용자 저장",
        "updateUser": "사용자 업데이트",
        "saveZone": "구역 저장",
        "saveMode": "모드 저장",
        "saveNotifyTarget": "대상 저장",
        "saveNotificationGroup": "그룹 저장",
        "saveHistoryCard": "기록 및 카드 설정 저장",
        "openSos": "SOS / 강요 열기",
        "saveSos": "SOS / 강요 기본 설정 저장",
        "openTab": "탭 열기",
        "markReviewed": "검토 완료로 표시",
        "openMqttManager": "MQTT 관리자 열기",
        "openEsphomeManager": "ESPHome 관리자 열기",
        "openMobileDevices": "기기(휴대폰) 열기",
        "openCameras": "카메라 열기",
        "openAlarmActions": "경보 동작 열기"
      },
      "fields": {
        "testTarget": "대상 테스트",
        "severity": "심각도 테스트",
        "userToEdit": "편집할 사용자",
        "createNewUser": "새 사용자 만들기",
        "userName": "사용자 이름",
        "role": "역할",
        "userEnabled": "사용자 활성화",
        "pin": "PIN",
        "confirmPin": "PIN 확인",
        "adminPin": "관리자 PIN",
        "zoneToEdit": "편집할 구역",
        "createNewZone": "새 구역 만들기",
        "zoneName": "구역 이름",
        "zoneSensors": "이 구역의 센서",
        "sensorToEdit": "편집할 센서",
        "createNewSensor": "새 센서 만들기",
        "sensorSource": "센서 소스",
        "sensorId": "센서 ID",
        "sensorIdHelper": "entry_door처럼 안정적인 소문자 ID를 사용하세요.",
        "sensorName": "센서 이름",
        "sensorType": "센서 유형",
        "zone": "구역",
        "noZone": "아직 구역 없음",
        "recommendedHaSensor": "권장 Home Assistant 센서",
        "chooseHaSensor": "Home Assistant 센서 선택",
        "entityId": "엔티티 ID",
        "mqttTopic": "MQTT 토픽",
        "mqttTopicHelper": "이 센서의 상태를 게시하는 센서별 토픽을 사용하세요.",
        "sensorEnabled": "센서 활성화",
        "armMode": "경비 모드",
        "modeLabel": "모드 이름",
        "triggerType": "발령 유형",
        "exitDelay": "퇴실 지연",
        "entryDelay": "진입 지연",
        "modeEnabled": "모드 활성화",
        "activeZones": "활성 구역",
        "notificationsEnabled": "알림 활성화",
        "notifyService": "Notify 서비스",
        "notifyServiceHelper": "예: notify.mobile_app_pixel_9",
        "notifyName": "대상 이름",
        "notificationLanguage": "알림 언어",
        "targetEnabled": "대상 활성화",
        "groupName": "그룹 이름",
        "actionType": "동작 유형",
        "actionName": "동작 대상 이름",
        "actionEntityId": "동작 엔티티 ID",
        "eventType": "이벤트 유형",
        "eventDataJson": "이벤트 데이터 JSON",
        "actionTarget": "동작 대상",
        "testAction": "동작 테스트",
        "historyPanel": "기록 패널 활성화",
        "cardResourceUrl": "스마트 경보 카드 리소스 URL",
        "sosEnabled": "SOS / 강요 활성화",
        "defaultDuressBehavior": "기본 강요 동작",
        "defaultSosBehavior": "기본 SOS 동작"
      },
      "empty": {
        "noNotificationTargets": "활성화된 알림 대상 없음",
        "noneYet": "아직 없음",
        "noSensors": "아직 관리되는 센서 없음",
        "noZones": "아직 일반 구역 없음",
        "noActionTargets": "아직 동작 대상 없음"
      },
      "errors": {
        "loadFailed": "안내 설정 상태를 불러오지 못했습니다.",
        "saveFailed": "안내 설정 진행 상황을 저장하지 못했습니다.",
        "testFailed": "설정 테스트를 보내지 못했습니다.",
        "nameRequired": "이름은 필수입니다.",
        "pinRequired": "PIN은 필수입니다.",
        "pinMismatch": "PIN 값이 일치하지 않습니다.",
        "adminPinRequired": "관리자 PIN은 필수입니다.",
        "userRequired": "먼저 사용자를 선택하세요.",
        "zoneNameRequired": "구역 이름은 필수입니다.",
        "sensorIdRequired": "센서 ID는 필수입니다.",
        "sensorIdFormat": "센서 ID에는 문자, 숫자, 밑줄, 하이픈을 사용할 수 있습니다.",
        "sensorNameRequired": "센서 이름은 필수입니다.",
        "entityRequired": "엔티티 ID는 필수입니다.",
        "topicRequired": "MQTT 토픽은 필수입니다.",
        "notifyServiceRequired": "Notify 서비스는 필수입니다.",
        "groupNameRequired": "그룹 이름은 필수입니다.",
        "eventTypeRequired": "이벤트 유형은 필수입니다.",
        "jsonRequired": "이벤트 데이터는 유효한 JSON이어야 합니다. 데이터가 필요 없으면 {}를 사용하세요.",
        "actionTargetRequired": "먼저 동작 대상을 선택하세요."
      },
      "metrics": {
        "users": "사용자",
        "admins": "관리자",
        "admin_credentials": "관리자 자격 증명",
        "normal_zones": "일반 구역",
        "managed": "관리됨",
        "enabled": "활성화됨",
        "assigned_enabled": "지정된 활성화 항목",
        "unassigned_enabled": "지정되지 않은 활성화 항목",
        "rf_bridge_paired": "RF 페어링됨",
        "armed_home_sensors": "재택 경비 센서",
        "armed_away_sensors": "외출 경비 센서",
        "notifications_enabled": "알림 활성화됨",
        "enabled_devices": "활성화된 기기",
        "groups": "그룹",
        "unavailable": "사용할 수 없음",
        "ok": "결과",
        "target_type": "대상 유형",
        "target_id": "대상",
        "sent_devices": "전송된 기기",
        "tested_at": "테스트 시각",
        "alarm_reactions": "경보 반응",
        "action_targets": "동작 대상",
        "last_test": "마지막 테스트",
        "history_enabled": "기록 활성화됨",
        "smart_card_ready": "스마트 카드 준비됨",
        "skipped": "건너뜀",
        "execution": "실행",
        "message": "메시지",
        "enabled_modes": "활성화된 모드",
        "armed_home_zones": "재택 경비 구역",
        "armed_away_zones": "외출 경비 구역",
        "sos_enabled": "SOS 활성화됨",
        "duress_pin_enabled": "강요 PIN",
        "sos_pin_enabled": "SOS PIN",
        "companion_devices": "Companion 휴대폰",
        "pending_registrations": "대기 중인 등록",
        "active_registrations": "활성 등록",
        "managed_cameras": "관리되는 카메라",
        "cameras": "카메라",
        "devices_reviewed": "검토한 기기",
        "enabled_managed": "활성화된 센서"
      },
      "readiness": {
        "ready": "현재 설정이 이 점검을 통과합니다.",
        "warning": "이 영역은 사용할 수 있지만 검토하거나 테스트해야 합니다.",
        "missing": "경보에 의존하기 전에 이 필수 영역을 설정해야 합니다.",
        "optional": "이 단계는 알림 전용 또는 수동 설정에서는 선택 사항입니다.",
        "skipped": "지금은 이 단계를 건너뛰기로 했습니다."
      },
      "saved": "저장되었습니다. 안내 설정이 준비 상태 점검을 새로고침했습니다.",
      "welcome": {
        "title": "마법사를 벗어나지 않고 RUBISE Home Alarm 설정",
        "description": "이 도우미는 패널의 나머지 부분에서 사용하는 필수 사용자, 구역, 모드, 알림 대상, RUBISE 앱 휴대폰 경로, SOS / 강요 검토, 기록 설정, 기기/카메라 안내, 센서 개요를 만듭니다.",
        "principle": "마법사는 일반 탭과 같은 설정에 기록합니다. 설정 진행 상황만 별도로 저장합니다."
      },
      "lists": {
        "users": "사용자",
        "zones": "구역",
        "sensors": "센서",
        "notificationTargets": "알림 대상",
        "actionTargets": "동작 대상",
        "credentials": "자격 증명 다시 연결 메타데이터",
        "companionTargets": "RUBISE 앱 Companion 대상",
        "cameras": "관리되는 카메라"
      },
      "direct": {
        "users": {
          "title": "사용자 만들기 또는 편집",
          "enabledHelp": "비활성화된 사용자는 저장되지만 경보를 조작할 수 없습니다.",
          "adminPinHelp": "기존의 보호된 설정에 관리자 확인이 필요한 경우 필수입니다.",
          "firstAdminHelp": "아직 RUBISE 관리자가 없으므로 기존 관리자 PIN 없이 첫 관리자를 만들 수 있습니다. 관리자 프로필은 모든 설정을 변경하고 앱에서 설정을 열 수 있습니다. 일상적인 사용에는 사용자 프로필을 지정하세요."
        },
        "zones": {
          "title": "일반 경보 구역 만들기 또는 편집",
          "templates": {
            "entrance": "출입구",
            "garage": "차고",
            "interior": "실내",
            "outdoor": "실외",
            "perimeter": "외곽"
          }
        },
        "sensors": {
          "title": "관리되는 센서 만들기 또는 편집",
          "enabledHelp": "비활성화된 센서는 저장되지만 경비 모드에 참여하지 않습니다.",
          "rfHelp": "RF 페어링은 RF Bridge 탭에서 처리하므로 검토 중에 페어링 세부 정보가 사라지지 않습니다."
        },
        "modes": {
          "title": "일반 경비 모드 설정",
          "enabledHelp": "비활성화된 모드는 저장되지만 일반 경비 동작으로 사용할 수 없습니다.",
          "advancedTitle": "모드 보호 범위",
          "advancedHelp": "이 모드가 보호할 구역을 선택하세요. 진입 및 퇴실 지연은 초 단위를 사용합니다."
        },
        "notifications": {
          "explanation": "경보 이벤트가 사람에게 전달되도록 활성화된 알림 대상 또는 그룹을 만드세요.",
          "enabledHelp": "알림을 끄면 대상은 저장되지만 일반 전달이 중단됩니다.",
          "targetTitle": "notify 서비스 또는 일반 대상 추가",
          "targetEnabledHelp": "비활성화된 대상은 저장되지만 전달에 사용되지 않습니다.",
          "groupTitle": "알림 그룹 추가",
          "groupsExisting": "기존 그룹은 알림 > 그룹에 표시됩니다.",
          "groupsEmpty": "아직 설정된 알림 그룹이 없습니다."
        },
        "actions": {
          "title": "안전한 동작 대상 추가",
          "entityHelp": "light.hall, switch.siren, scene.night, script.alert 같은 제어 가능한 Home Assistant 엔티티를 사용하세요."
        },
        "history": {
          "explanation": "기록을 활성화하고 대시보드에서 스마트 경보 카드 리소스를 사용할 수 있는지 확인하세요.",
          "historyHelp": "기록에는 검토와 문제 해결에 사용하는 상세 이벤트 로그가 저장됩니다.",
          "cardHelp": "카드를 다른 곳에서 호스팅하지 않는 한 설치된 스마트 경보 카드 리소스 URL을 사용하세요."
        },
        "mobile": {
          "explanation": "RUBISE 앱은 기기 → 알림 기기에 등록됩니다. 연결되면 휴대폰이 알림 대상이 되고, 설정 준비 상태 점검 이후 보안 휴대폰 동작을 사용할 수 있습니다.",
          "statusTitle": "휴대폰 등록 상태",
          "empty": "연결된 RUBISE 앱 Companion 알림 대상이 아직 없습니다.",
          "pendingHelp": "대기 중인 등록 {{count}}개가 기기에서 관리자 설정을 기다리고 있습니다.",
          "helper": "필요하면 사용자에게 개인 휴대폰 등록을 허용한 다음, 기기 → 알림 기기에서 대기 중인 등록을 완료하세요."
        },
        "devices": {
          "explanation": "기기는 휴대폰, 카메라, 경보 동작, 이벤트 소스, 수명 주기 도구를 위한 허브입니다. 복잡한 등록은 해당 탭에서 진행합니다.",
          "hubTitle": "기기 허브",
          "hubBody": "RUBISE 앱 휴대폰에는 알림 기기, 감지 소스에는 카메라, 사이렌/조명/스크립트에는 경보 동작, 사용자 지정 입력에는 이벤트 소스를 사용하세요.",
          "camerasTitle": "카메라",
          "camerasBody": "Home Assistant 또는 ONVIF 카메라를 등록하고 감지 채널(예: 사람)을 활성화한 다음, 생성된 카메라 센서를 센서 또는 구역에서 지정하세요.",
          "camerasEmpty": "아직 관리되는 카메라가 없습니다."
        },
        "sensorsGuide": {
          "title": "센서 추가",
          "description": "알람은 추가한 센서에만 반응합니다. 센서를 어디에서 가져올지 선택하세요.",
          "pathsTitle": "센서의 출처",
          "assignReminder": "센서가 생기면 구역에 지정하고 재택 경비 설정 / 외출 경비 설정이 해당 구역을 보호하는지 확인하세요.",
          "paths": {
            "sensors": {
              "title": "센서 탭",
              "body": "Home Assistant 이진 센서와 기타 엔티티를 추가하고, 관리되지 않는 후보를 검토하고, 관리되는 센서 상세 정보를 편집합니다."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "여기서 RF 센서를 페어링합니다. 페어링된 기기는 센서 탭에 관리되는 RF 센서로 표시됩니다."
            },
            "mqtt_manager": {
              "title": "MQTT 관리자",
              "body": "MQTT 바인딩과 검색을 활성화합니다. 바인딩된 토픽은 관리되는 MQTT 센서가 됩니다."
            },
            "esphome_manager": {
              "title": "ESPHome 관리자",
              "body": "키패드, 패널, 자격 증명 리더기를 빌드하고 관리합니다. 이 경로는 문/창문 센서보다 하드웨어/제어에 가깝습니다."
            },
            "cameras": {
              "title": "기기 → 카메라",
              "body": "카메라 감지 채널은 관리되는 카메라 센서를 만들며, 지정하면 경보를 발령하거나 알릴 수 있습니다."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "수동/사용자 지정 센서",
        "mqtt": "MQTT 상태 토픽",
        "ha_entity": "Home Assistant 이진 센서"
      },
      "actionTypes": {
        "light": "조명",
        "switch": "스위치",
        "siren": "사이렌",
        "scene": "장면",
        "script": "스크립트",
        "helper": "도우미",
        "custom_event": "사용자 지정 이벤트"
      },
      "testActions": {
        "turnOn": "켜기",
        "turnOff": "끄기",
        "toggle": "전환"
      },
      "sos": {
        "explanation": "SOS / 강요는 긴급 전용 신호를 처리합니다. 강요는 은밀하게 강제로 경비를 해제당하는 상황을 위한 것이고, SOS는 명확한 긴급 호출 또는 즉시 도움이 필요한 워크플로를 위한 것입니다.",
        "enabledHelp": "긴급 PIN, 설정된 소스, 카드 제스처, 하드웨어 패널이 SOS / 강요 사건을 만들 수 있게 합니다.",
        "duressPinHelp": "기본 강요 PIN: {{pin}}. 누군가 강제로 경비를 해제하게 할 때 사용하며, 신뢰하는 연락처에 조용히 알릴 수 있습니다.",
        "sosPinHelp": "기본 SOS PIN: {{pin}}. 동작에 따라 명확한 긴급 활성화, 경고음 긴급 호출, 사건만 기록, 경보 발령에 사용합니다.",
        "defaultPinWarning": "기본 긴급 PIN은 추측하기 쉽습니다. SOS / 강요 모드에 의존하기 전에 두 PIN을 모두 변경하거나, 테스트를 위해 기본값을 명시적으로 허용하세요.",
        "adminPinHelp": "SOS / 강요 설정은 보안에 민감하므로 필요합니다.",
        "behaviorGuide": "동작 안내",
        "targetsConfigured": "SOS / 강요에 알림 그룹 {{groups}}개와 직접 기기 {{devices}}개가 선택되어 있습니다.",
        "inheritsNotificationTargets": "전용 SOS / 강요 대상이 아직 선택되지 않았습니다. 기존 알림 전달 설정을 계속 사용할 수 있으며, 활성화된 알림 대상 {{count}}개를 사용할 수 있습니다.",
        "noNotificationTargets": "활성화된 알림 대상이 아직 설정되지 않았습니다. SOS / 강요 알림에 의존하기 전에 알림 대상을 추가하세요."
      },
      "review": {
        "coreTitle": "핵심 설정 요약",
        "optionalTitle": "선택적 고급 영역",
        "optionalDescription": "이 탭은 유용하지만 처음 설정을 마치는 데 필수는 아닙니다. 더 세밀한 조정이 필요할 때 여세요.",
        "tabGuideTitle": "각 탭의 기능",
        "tabGuideDescription": "설정이 어디에 속하는지 알아야 할 때 이 간단한 안내를 사용하세요.",
        "status": {
          "configured": "설정됨",
          "reviewed": "검토됨",
          "notReviewed": "검토 안 됨",
          "available": "사용 가능",
          "disabled": "비활성화됨"
        },
        "optionalDetails": {
          "configured": "이 영역에 설정이 있습니다.",
          "notConfigured": "아직 설정이 없습니다. 이 기능이 필요한 경우에만 검토하세요.",
          "available": "나중에 설정할 수 있습니다.",
          "disabled": "기능이 비활성화되었거나 사용할 수 없습니다."
        },
        "tabs": {
          "overview": {
            "title": "개요",
            "description": "상태 대시보드, 준비 상태 요약, 확인 필요 항목, 최근 활동, 바로 가기입니다."
          },
          "users": {
            "title": "사용자",
            "description": "사용자, 관리자 PIN, 자격 증명, PIN 잠금, 계정 접근입니다."
          },
          "modes": {
            "title": "모드",
            "description": "재택 경비, 외출 경비, 야간, 휴가, 지연, 구역 참여입니다."
          },
          "zones": {
            "title": "구역",
            "description": "출입구, 외곽, 실내, 차고, 실외 같은 이름이 있는 경보 영역입니다."
          },
          "sensors": {
            "title": "센서",
            "description": "관리되는 경보 센서 레지스트리입니다. 여기에 HA 엔티티를 추가할 수 있으며, RF, MQTT, ESPHome, 카메라가 각각 이 목록에 입력합니다."
          },
          "sensor_alerts": {
            "title": "센서 알림",
            "description": "주 경보 상태를 변경하지 않고 알리는 알림 전용 규칙입니다."
          },
          "sos": {
            "title": "SOS / 강요",
            "description": "무음 강요, 긴급 호출 동작, 긴급 PIN, 소스, 사건, 테스트입니다."
          },
          "notifications": {
            "title": "알림",
            "description": "알림 기기, 그룹, 규칙, 에스컬레이션, 미리 알림, 메시지 템플릿입니다."
          },
          "recipes": {
            "title": "레시피",
            "description": "경보 반응, 예약된 동작, 휴가 스케줄, 경보 스케줄러 바로 가기입니다."
          },
          "devices": {
            "title": "기기",
            "description": "알림 기기(RUBISE 앱 휴대폰), 카메라, 경보 센서, 경보 동작, 이벤트 소스, 수명 주기 도구입니다."
          },
          "mqtt_manager": {
            "title": "MQTT 관리자",
            "description": "선택적 MQTT 게시, 명령, 검색, MQTT 기반 센서입니다."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "통합 RF 페어링, 센서 인식, 검토 대기열, 진단, 가져오기/내보내기입니다."
          },
          "esphome_manager": {
            "title": "ESPHome 관리자",
            "description": "생성된 ESPHome 경보 패널, 키패드 인텐트, 패널, 기기 상태입니다."
          },
          "alarm_card": {
            "title": "경보 카드",
            "description": "스마트 경보 카드 설정, 리소스, 대시보드 동작, 카드 시각 옵션입니다."
          },
          "system": {
            "title": "시스템",
            "description": "전역 설정, 백업/복원, 감사 로그, 안내 설정, 유지 관리 도구입니다."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "사용",
        "disabled": "사용 안 함",
        "passwordSet": "관리자 PIN 또는 설정 비밀번호",
        "adminPinOnly": "관리자 PIN만"
      },
      "dialog": {
        "title": "설정 변경 승인",
        "description": "설정 잠금이 켜져 있습니다. 이 변경 한 건을 적용하려면 관리자 PIN 또는 설정 잠금 비밀번호를 입력하세요.",
        "placeholder": "관리자 PIN 또는 설정 잠금 비밀번호",
        "authorize": "변경 승인",
        "invalidSecret": "해당 관리자 PIN 또는 설정 잠금 비밀번호가 허용되지 않았습니다.",
        "lockedOut": "인증 실패 후 {{seconds}}초 동안 설정 변경이 잠깁니다."
      },
      "system": {
        "title": "설정 잠금",
        "heading": "모든 설정 변경에 승인 요구",
        "description": "켜면 패널은 계속 표시되지만, 저장, 삭제, 페어링 승인, 가져오기, 초기화, 설정 변경마다 관리자 PIN 또는 설정 잠금 비밀번호가 필요합니다. 세션 잠금이 해제되지는 않습니다.",
        "passwordStatus": "승인 방법",
        "lastAuthorized": "마지막으로 승인된 변경",
        "lockoutUntil": "승인 실패 후 {{time}}까지 설정 변경이 잠겨 있습니다.",
        "noAuthorizer": "사용하기 전에 활성화된 관리자 PIN을 만들거나 설정 잠금 비밀번호를 설정하세요.",
        "enable": "설정 잠금 사용",
        "disable": "설정 잠금 사용 안 함",
        "setPassword": "설정 비밀번호 지정",
        "changePassword": "설정 비밀번호 변경",
        "adminPin": "관리자 PIN",
        "password": "설정 비밀번호",
        "confirmPassword": "비밀번호 확인",
        "editor": {
          "enable": "관리자 PIN을 입력하세요. 이후 변경을 위해 설정 잠금 비밀번호도 지정할 수 있습니다.",
          "disable": "설정 잠금을 해제하려면 관리자 PIN을 입력하세요. 선택 사항인 설정 비밀번호만으로는 해제할 수 없습니다.",
          "change_password": "관리자 PIN을 입력한 다음 새 설정 잠금 비밀번호를 지정하세요. 비밀번호를 비워 두면 관리자 PIN만 사용합니다."
        },
        "errors": {
          "adminPinRequired": "관리자 PIN을 입력하세요.",
          "passwordMismatch": "비밀번호 확인이 일치하지 않습니다."
        }
      },
      "lockNow": "지금 잠그기",
      "applyMine": "내 변경 적용",
      "useCurrent": "현재 값 사용",
      "editHistory": "최근 변경 사항",
      "editingUntil": "{{time}}까지 편집 잠금 해제됨",
      "runtimeDegraded": "저장되었지만 런타임 적용에 실패했습니다.",
      "auditPending": "변경이 확정되었으며 활동 기록은 복구 대기 중입니다. 작업을 반복하지 마세요.",
      "setupCodeUnavailable": "초기화가 이미 확정되었습니다. 설정 코드는 다시 표시할 수 없으니, 필요하면 새 초기화를 시작하세요.",
      "saving": "저장 중..."
    },
    "backup": {
      "title": "백업 / 복원",
      "heading": "백업 / 복원 도우미",
      "description": "안전한 RUBISE Home Alarm 백업을 내보내고, 가져온 백업을 검증하고, 이 시스템과 비교하고, 선택한 섹션을 신중하게 복원합니다.",
      "safety": {
        "title": "안전",
        "summary": "비밀 정보는 기본적으로 제외됩니다. 설정 잠금이 켜져 있으면 복원에 설정 잠금 승인이 필요합니다.",
        "blocked": "차단됨: {{blockers}}.",
        "ready": "준비됨: 경보 및 보안 워크플로가 유휴 상태입니다."
      },
      "actions": {
        "createBackup": "백업 만들기",
        "importBackup": "백업 가져오기 / 비교",
        "download": "백업 다운로드",
        "validate": "백업 검증",
        "compare": "현재 설정과 비교",
        "previewRestore": "복원 미리보기",
        "applyRestore": "복원 적용"
      },
      "export": {
        "scope": "백업 범위",
        "customSectionsHelp": "포함할 설정 섹션을 정확히 선택하세요.",
        "name": "백업 이름",
        "note": "선택 메모",
        "namePlaceholder": "주요 설정 변경 전",
        "notePlaceholder": "이 백업을 만든 이유를 적으세요"
      },
      "exportScope": {
        "full": "전체 백업",
        "core": "핵심 경보 설정",
        "rfBridge": "RF Bridge만",
        "notifications": "알림",
        "recipes": "레시피",
        "sosDuress": "SOS / 강요",
        "esphomeManager": "ESPHome 관리자",
        "mqtt": "MQTT",
        "ui": "패널 및 카드 UI",
        "custom": "사용자 지정 섹션",
        "auditLog": "설정 감사 로그"
      },
      "exportScopeDescriptions": {
        "full": "민감한 비밀 정보를 제거한 상태로 지원되는 모든 설정 섹션을 포함합니다.",
        "core": "사용자, 자격 증명 다시 연결 메타데이터, 구역, 모드, 관리되는 센서.",
        "rfBridge": "페어링된 RF 센서, 페어링 메타데이터, RF Bridge 설정.",
        "notifications": "알림 기기, 그룹, 규칙, 센서 알림, 메시지 템플릿.",
        "recipes": "경보 반응, 스케줄, 동작 대상, 스마트 경비 트리거.",
        "sosDuress": "SOS / 강요 설정 및 소스.",
        "esphomeManager": "ESPHome 관리자 및 빌더 설정.",
        "mqtt": "비밀 정보를 제외한 MQTT 브리지 설정.",
        "ui": "경보 카드, 기록 패널, 언어, 시계, 호환성 UI 설정.",
        "custom": "아래에서 선택한 섹션만.",
        "auditLog": "보관된 설정 감사 항목입니다. 선택하지 않으면 일반 백업에 포함되지 않습니다."
      },
      "sections": {
        "users": "사용자",
        "zones": "구역",
        "modes": "모드",
        "sensors": "센서",
        "sensorAlerts": "센서 알림",
        "notifications": "알림",
        "notificationTemplates": "알림 템플릿",
        "recipes": "레시피",
        "smartArmTriggers": "스마트 경비 트리거",
        "sosDuress": "SOS / 강요",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome 관리자",
        "mqtt": "MQTT",
        "alarmCard": "경보 카드",
        "history": "기록",
        "system": "시스템",
        "auditLog": "설정 감사 로그",
        "deviceCapabilities": "기기 기능",
        "mobileApp": "모바일 앱 메타데이터(다시 등록 필요)",
        "credentials": "자격 증명 다시 연결 메타데이터",
        "guidedTest": "경보 안내 테스트 실행",
        "escalation": "에스컬레이션",
        "resourceLifecycle": "리소스 수명 주기(제거 및 복원된 항목)"
      },
      "options": {
        "includeHistory": "활동/기록 포함",
        "includeSosIncidents": "SOS 사건 UI 기록 포함",
        "includeRfEvidence": "RF Bridge 증거 및 페어링 검토 포함",
        "includeHashedCredentials": "안전하게 해시된 사용자 PIN 자격 증명 포함",
        "hashedCredentialsWarning": "신뢰할 수 있는 시스템 간에 옮길 때만 해시된 사용자 PIN을 포함하세요. 일반 PIN, 설정 잠금 비밀번호, 토큰, 원시 자격 증명은 절대 내보내지 않습니다.",
        "secretSafety": "이동 가능한 백업에는 PIN 해시, 설정 잠금 비밀 정보, 자격 증명 해시, 토큰, 런타임 상태, 사건, 위치 데이터가 포함되지 않습니다. 자격 증명 메타데이터는 비활성 상태로 복원되며 다시 연결해야 합니다.",
        "includeAuditLog": "설정 감사 로그 포함",
        "includeRfDetail": "보존된 페어링 검토와 RF 버스트를 추가합니다.",
        "includeAuditDetail": "민감 정보를 가린 관리자 설정 감사 섹션을 추가합니다.",
        "includeSosDetail": "이동 가능한 비밀 정보 필터링 후 보존된 사건 기록을 추가합니다.",
        "includeHistoryDetail": "보존된 활동, 경보 사건, 알림 전달, 좌표 없는 이탈 기록을 추가합니다."
      },
      "import": {
        "file": "이동 가능한 백업 파일",
        "fileHelp": "RUBISE .rubisebackup 아카이브를 선택하세요. 비교하기 전에 매니페스트, 섹션, 체크섬, 안전 한도가 검증됩니다.",
        "pasteJson": "백업 JSON 붙여넣기",
        "placeholder": "여기에 백업 JSON을 붙여넣으세요..."
      },
      "summary": {
        "valid": "백업 아카이브가 올바릅니다",
        "invalid": "백업 아카이브 확인이 필요합니다",
        "created": "생성: {{time}}",
        "warnings": "경고",
        "errors": "오류",
        "counts": {
          "users": "사용자",
          "zones": "구역",
          "managedSensors": "관리되는 센서",
          "rfBridgeSensors": "RF Bridge 센서",
          "notificationDevices": "알림 기기",
          "notificationRules": "알림 규칙",
          "notificationTemplates": "알림 템플릿",
          "recipes": "레시피",
          "sosSources": "SOS 소스",
          "esphomeDevices": "ESPHome 기기",
          "auditEntries": "감사 항목",
          "registeredActionTargets": "등록된 동작 대상"
        }
      },
      "compare": {
        "ready": "복원 미리보기 준비됨",
        "blocked": "복원 미리보기에서 차단 충돌이 발견되었습니다",
        "description": "복원을 적용하기 전에 변경된 섹션을 검토하세요.",
        "diff": "추가 {{added}} · 변경 {{changed}} · 제거 {{removed}}",
        "status": {
          "missing": "없음",
          "unchanged": "변경 없음",
          "changed": "변경됨",
          "added": "추가됨"
        },
        "revisionBound": "이 복원 계획은 현재 설정에 묶여 있으며 15분 후 만료됩니다."
      },
      "restore": {
        "title": "백업 복원",
        "description": "적용하기 전에 섹션을 선택하고, 변경 사항을 미리 보고, RESTORE를 입력하세요. 복원은 이 명시적 확인 후에만 설정을 업데이트합니다.",
        "sectionsHelp": "복원할 섹션을 선택하세요. 백업의 일부만 필요하면 위험한 섹션은 선택하지 마세요.",
        "confirmationRequired": "이 백업을 적용하기 전에 RESTORE를 입력하세요.",
        "mode": {
          "label": "복원 모드",
          "selective": "선택 항목 교체",
          "mergeSafe": "안전 병합",
          "fullReplace": "전체 교체"
        },
        "modeDescriptions": {
          "selective": "백업에서 선택한 섹션만 교체합니다.",
          "mergeSafe": "누락된 호환 항목을 추가하고 알려진 충돌은 차단합니다.",
          "fullReplace": "선택한 섹션을 백업에 저장된 그대로 교체합니다."
        },
        "confirm": {
          "label": "확인",
          "placeholder": "RESTORE 입력",
          "description": "실수로 복원하는 것을 방지합니다. 활성 경보 동작은 백업 도우미가 직접 변경하지 않습니다."
        }
      },
      "results": {
        "exportReady": "백업 다운로드 준비됨.",
        "fileLoaded": "{{name}}을(를) 불러왔습니다.",
        "restoreComplete": "섹션 {{count}}개 복원 완료.",
        "restoreCleanupWarning": "복원이 완료되었습니다. 일부 후속 저장소 작업은 확인이 필요합니다."
      },
      "errors": {
        "requestFailed": "백업 요청에 실패했습니다.",
        "exportMissingBackup": "내보내기 응답에 백업이 포함되지 않았습니다.",
        "fileReadFailed": "선택한 백업 파일을 읽을 수 없었습니다.",
        "backupJsonRequired": "백업 JSON 파일을 선택하거나 붙여넣으세요.",
        "invalidJson": "백업 JSON이 올바르지 않습니다.",
        "noRestoreSections": "복원할 섹션을 하나 이상 선택하세요.",
        "archiveRequired": "먼저 .rubisebackup 파일을 선택하세요.",
        "archiveTooLarge": "선택한 백업이 10MB 한도를 초과합니다.",
        "previewRequired": "적용하기 전에 복원을 다시 미리 보세요."
      },
      "recovery": {
        "create": "로컬 스냅샷 만들기",
        "title": "로컬 복구 스냅샷",
        "restore": "선택한 스냅샷 복원",
        "created": "로컬 복구 스냅샷이 생성되었습니다.",
        "restored": "로컬 복구 스냅샷이 복원되었습니다.",
        "empty": "사용 가능한 로컬 복구 스냅샷이 없습니다.",
        "createConfirmation": "로컬 복구 스냅샷을 만들려면 CREATE를 입력하세요.",
        "restoreConfirmation": "스냅샷을 선택하고 RESTORE를 입력하면 복구합니다.",
        "confirmation": "새 스냅샷은 CREATE, 선택한 스냅샷 복원은 RESTORE를 입력하세요",
        "description": "비공개이며 정확히 같은 설치본의 스냅샷입니다. Home Assistant 밖으로 나가지 않으며 다운로드할 수 없습니다."
      }
    },
    "auditLog": {
      "title": "설정 감사 로그",
      "heading": "설정 변경 추적",
      "description": "누가, 언제, 어떤 필드의 RUBISE Home Alarm 설정을 변경했는지 검토합니다. 비밀 정보는 항상 가려집니다.",
      "open": "감사 로그 열기",
      "close": "감사 로그 닫기",
      "empty": "현재 필터와 일치하는 설정 감사 항목이 없습니다.",
      "loaded": "감사 항목 {{count}}개를 불러왔습니다.",
      "exported": "감사 로그 내보내기가 준비되었습니다.",
      "confirmPurge": "선택한 보존 기간보다 오래된 감사 항목을 완전 삭제할까요? 이 작업은 새 감사 항목을 만듭니다.",
      "purged": "감사 항목 {{count}}개를 완전 삭제했습니다.",
      "filters": {
        "category": "분류",
        "actor": "행위자",
        "dateRange": "날짜 범위",
        "search": "검색"
      },
      "actions": {
        "refresh": "새로고침",
        "export": "내보내기",
        "exportJson": "JSON 내보내기",
        "exportCsv": "CSV 내보내기",
        "purge": "오래된 항목 완전 삭제",
        "viewDetails": "상세 보기",
        "hideDetails": "상세 숨기기"
      },
      "settings": {
        "title": "감사 설정",
        "enabled": "감사 로그 사용",
        "retentionDays": "보존 기간",
        "maxEntries": "최대 항목 수",
        "saved": "감사 설정이 저장되었습니다."
      },
      "retention": {
        "days": "{{days}}일",
        "forever": "영구"
      },
      "categories": {
        "users": "사용자",
        "modes": "모드",
        "zones": "구역",
        "sensors": "센서",
        "sensorAlerts": "센서 알림",
        "notifications": "알림",
        "notificationTemplates": "알림 템플릿",
        "recipes": "레시피",
        "smartArmTriggers": "스마트 경비 트리거",
        "sosDuress": "SOS / 강요",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome 관리자",
        "mqtt": "MQTT",
        "alarmCard": "경보 카드",
        "system": "시스템",
        "configLock": "설정 잠금",
        "backupRestore": "백업 / 복원",
        "guidedSetup": "안내 설정",
        "history": "기록",
        "auditLog": "설정 감사 로그",
        "deviceCapabilityRegistry": "기기 기능 레지스트리",
        "guidedTest": "경보 안내 테스트 실행"
      },
      "actor": {
        "system": "시스템"
      },
      "details": {
        "action": "동작",
        "method": "방법",
        "noFieldChanges": "이 항목에는 필드 수준 변경이 기록되지 않았습니다."
      },
      "sensitive": {
        "changed": "변경됨",
        "set": "설정됨",
        "notSet": "설정되지 않음"
      },
      "summary": {
        "updated": "설정이 업데이트됨",
        "created": "설정이 생성됨",
        "deleted": "설정이 삭제됨",
        "enabled": "설정이 사용 설정됨",
        "disabled": "설정이 사용 중지됨",
        "restored": "설정이 복원됨",
        "exported": "설정이 내보내짐"
      },
      "errors": {
        "loadFailed": "감사 로그를 불러오지 못했습니다.",
        "exportFailed": "감사 로그를 내보내지 못했습니다.",
        "purgeFailed": "감사 로그를 완전 삭제하지 못했습니다.",
        "settingsFailed": "감사 설정을 저장하지 못했습니다."
      },
      "loaded_one": "감사 항목 {{count}}개를 불러왔습니다.",
      "purged_one": "감사 항목 {{count}}개를 완전 삭제했습니다."
    },
    "deviceCapabilities": {
      "title": "기기 기능 레지스트리",
      "description": "제어 가능한 Home Assistant 엔티티를 검토하고, 신뢰할 수 있는 동작 대상을 등록하고, 경보 레시피에서 사용하는 동작을 테스트합니다.",
      "open": "레지스트리 열기",
      "refresh": "기능 새로고침",
      "system": {
        "heading": "동작 대상 검토",
        "summary": "등록 {{registered}} · 사용 가능 {{available}} · 미테스트 {{untested}} · 사용 불가 {{unavailable}}"
      },
      "summary": {
        "availableEntities": "사용 가능한 엔티티",
        "registeredTargets": "등록된 대상",
        "untestedTargets": "테스트하지 않은 대상",
        "unavailableTargets": "사용할 수 없는 대상"
      },
      "sections": {
        "registered": "등록된 동작 대상",
        "registeredDescription": "RUBISE가 레시피, 스케줄, 경보 반응 편집기에서 제안할 수 있는 신뢰할 수 있는 대상입니다.",
        "available": "사용 가능한 제어 가능 엔티티",
        "availableDescription": "알려진 안전한 동작이 있는 Home Assistant 엔티티입니다. 알 수 없는 도메인도 수동 서비스 호출로 사용할 수 있습니다.",
        "manual": "수동 대체 방법",
        "manualDescription": "Home Assistant 엔티티를 수동으로 등록하거나 사용자 지정 이벤트와 고급 서비스 호출을 계속 사용하세요."
      },
      "filters": {
        "search": "검색",
        "domain": "도메인",
        "area": "영역",
        "availableOnly": "사용 가능한 항목만",
        "registeredOnly": "등록된 항목만"
      },
      "actions": {
        "registerTarget": "대상 등록",
        "editTarget": "대상 편집",
        "deleteTarget": "대상 삭제",
        "test": "테스트",
        "refresh": "새로고침"
      },
      "fields": {
        "entity": "엔티티",
        "friendlyName": "표시 이름",
        "category": "분류",
        "preferredAction": "기본 동작",
        "defaultParameters": "기본 매개변수",
        "notes": "메모",
        "lastTested": "마지막 테스트"
      },
      "capabilities": {
        "turnOn": "켜기",
        "turnOff": "끄기",
        "toggle": "전환",
        "activate": "활성화",
        "run": "실행",
        "lock": "잠그기",
        "unlock": "잠금 해제",
        "openCover": "열기",
        "closeCover": "닫기",
        "stopCover": "정지",
        "press": "누르기",
        "volumeSet": "볼륨 설정",
        "manualService": "수동 서비스 호출"
      },
      "capabilityDescriptions": {
        "turn_on": "엔티티를 켭니다.",
        "turn_off": "엔티티를 끕니다.",
        "toggle": "엔티티 상태를 전환합니다.",
        "activate_scene": "장면을 활성화합니다.",
        "run_script": "스크립트를 실행합니다.",
        "lock": "잠금 엔티티를 잠급니다.",
        "unlock": "잠금 엔티티의 잠금을 해제합니다.",
        "open_cover": "덮개를 엽니다.",
        "close_cover": "덮개를 닫습니다.",
        "stop_cover": "덮개 이동을 정지합니다.",
        "press_button": "버튼 엔티티를 누릅니다.",
        "volume_set": "미디어 플레이어 볼륨을 설정합니다.",
        "manual_service": "고급 Home Assistant 서비스 호출을 사용합니다."
      },
      "parameters": {
        "brightness": "밝기",
        "brightnessPct": "밝기",
        "transition": "전환 효과",
        "duration": "지속 시간",
        "tone": "톤",
        "volume": "볼륨"
      },
      "status": {
        "available": "사용 가능",
        "unavailable": "사용할 수 없음",
        "unknown": "알 수 없음"
      },
      "warnings": {
        "entityUnavailable": "엔티티를 사용할 수 없음",
        "entityMissing": "엔티티 없음",
        "unsupportedAction": "지원되지 않는 동작",
        "unknownCapability": "알 수 없는 기능",
        "untestedTarget": "테스트하지 않은 대상",
        "securitySensitiveAction": "보안에 민감한 동작",
        "loudActionRequiresConfirmation": "경고음이 큰 동작",
        "manualServiceUsed": "수동 서비스"
      },
      "test": {
        "title": "동작 대상 테스트",
        "warningSiren": "사이렌이나 큰 소리가 나는 기기를 작동시킬 수 있습니다. 계속할까요?",
        "warningUnlock": "잠금 해제는 보안에 민감하므로 경보 자동화에는 권장되지 않습니다.",
        "confirmRisky": "이 동작은 큰 소리가 나거나 보안에 민감할 수 있습니다. 계속할까요?",
        "testing": "테스트 중...",
        "success": "테스트 성공",
        "failed": "테스트 실패"
      }
    },
    "escalation": {
      "title": "에스컬레이션",
      "description": "경보 또는 SOS 사건이 해결되지 않을 때 추가 알림을 설정합니다. 기본 대상에게는 이전처럼 즉시 알리고, 에스컬레이션 대상에게는 지연 시간이 지난 후에만 연락합니다.",
      "enabled": "에스컬레이션 활성화",
      "delayValue": "{{seconds}}초 지연",
      "delay": {
        "label": "에스컬레이션까지의 시간",
        "default": "기본값은 600초(10분)입니다. 최소값은 60초입니다."
      },
      "targets": "에스컬레이션 대상",
      "targetsHelp": "에스컬레이션 중에만 연락할 추가 알림 그룹 또는 개별 기기를 선택하세요.",
      "targetCount": "대상 {{count}}개",
      "groups": "알림 그룹",
      "devices": "개별 기기",
      "severity": "심각도",
      "fireEvent": "Home Assistant 이벤트 발생",
      "eventName": "이벤트 이름",
      "eventHelp": "고급 자동화가 이 Home Assistant 이벤트를 수신할 수 있습니다.",
      "stopWhenAcknowledged": "확인되면 중지",
      "alarm": {
        "title": "경보 에스컬레이션",
        "description": "지연 후에도 경보가 계속 발령 상태이면 에스컬레이션합니다.",
        "flowHelp": "일반 경보 대상에게는 즉시 알립니다. 에스컬레이션 대상에게는 지연 후에도 경보가 활성 상태일 때만 알립니다."
      },
      "sos": {
        "title": "SOS / 강요 에스컬레이션",
        "description": "지연 후에도 SOS 또는 강요 사건이 계속 활성 상태이면 에스컬레이션합니다.",
        "flowHelp": "일반 SOS 대상에게는 즉시 알립니다. 에스컬레이션 대상에게는 지연 후에도 사건이 활성 상태일 때만 알립니다."
      },
      "repeat": {
        "enabled": "에스컬레이션 반복",
        "interval": "반복 간격",
        "maxRepeats": "최대 반복 횟수",
        "maxRepeatsHelp": "0은 경보 또는 사건이 해결될 때까지 계속 반복한다는 뜻입니다."
      },
      "warning": {
        "title": "에스컬레이션은 신중하게 사용하세요",
        "body": "경보 또는 SOS 사건이 해결되지 않으면 에스컬레이션이 추가 사람에게 알리거나 외부 자동화를 실행할 수 있습니다. 워크플로를 테스트하고 수신자가 메시지의 의미를 이해하는지 확인하세요.",
        "silentDuress": "무음 강요를 에스컬레이션하면 더 많은 수신자나 자동화에 긴급 상태가 드러날 수 있습니다. 신뢰하는 대상에게만 에스컬레이션하세요.",
        "autoReset": "다음 모드는 지연 시간이 끝나기 전에 경보를 초기화하므로 에스컬레이션되지 않습니다: {modes}. 지연 시간을 줄이거나 이 모드에서 “시간 초과 후 자동 초기화”을(를) 끄세요."
      },
      "test": {
        "alarmNotification": "경보 에스컬레이션 알림 테스트",
        "sosNotification": "SOS 에스컬레이션 알림 테스트",
        "event": "테스트 에스컬레이션 이벤트 발생",
        "success": "에스컬레이션 테스트를 보냈습니다.",
        "failed": "에스컬레이션 테스트에 실패했습니다."
      },
      "history": {
        "alarmScheduled": "경보 에스컬레이션 예약됨",
        "alarmCancelled": "경보 에스컬레이션 취소됨",
        "alarmSent": "경보 에스컬레이션 전송됨",
        "sosScheduled": "SOS 에스컬레이션 예약됨",
        "sosCancelled": "SOS 에스컬레이션 취소됨",
        "sosSent": "SOS 에스컬레이션 전송됨"
      },
      "events": {
        "alarmEscalated": "경보 에스컬레이션됨",
        "sosEscalated": "SOS 에스컬레이션됨"
      },
      "errors": {
        "noTargets": "에스컬레이션 대상을 선택하거나 Home Assistant 이벤트를 활성화하세요.",
        "invalidDelay": "에스컬레이션 지연은 60초 이상이어야 합니다.",
        "targetMissing": "하나 이상의 에스컬레이션 대상이 더 이상 존재하지 않습니다."
      },
      "targetCount_one": "대상 {{count}}개",
      "people": "사람"
    },
    "settingsSave": {
      "saved": "저장됨",
      "unsaved": "저장되지 않은 변경 {{count}}개",
      "saving": "저장 중...",
      "discard": "취소",
      "retry": "다시 시도",
      "failed": "저장 실패",
      "failedWithReason": "저장 실패: {{reason}}",
      "configLockRequired": "잠금 해제 필요",
      "conflict": "다른 곳에서 설정이 변경되었습니다. 저장하기 전에 새로고침하고 내용을 확인하세요.",
      "partialFailure": "일부 설정을 저장하지 못했습니다.",
      "reloaded": "설정이 저장되고 새로고침되었습니다.",
      "noPendingChanges": "대기 중인 변경 없음",
      "discardConfirm": "저장되지 않은 변경 {{count}}개를 취소할까요?",
      "leaveConfirm": "일부 변경 사항이 아직 저장된 것으로 확인되지 않았습니다. 그래도 나갈까요?"
    },
    "activityCoalescing": {
      "system": {
        "title": "활동 및 기록",
        "description": "반복되는 PIR 또는 움직임 연속 이벤트를 개요, 기록, 스마트 경보 카드에서 읽기 쉬운 하나의 활동 세션으로 압축합니다. RF Bridge 원시 진단과 경보 발령 평가는 변경되지 않습니다.",
        "enabled": {
          "label": "반복되는 움직임 활동 압축",
          "description": "활성화하면 같은 센서의 반복되는 움직임 이벤트가 중복된 여러 행 대신 하나의 짧은 세션으로 표시됩니다."
        },
        "viewMode": {
          "label": "기본 활동 보기",
          "description": "그룹 보기는 일반 기록을 읽기 쉽게 유지합니다. 원시 보기는 활동 API에서 view=raw로 계속 사용할 수 있습니다."
        }
      },
      "viewModes": {
        "grouped": "그룹 세션",
        "raw": "원시 이벤트"
      },
      "types": {
        "pir": "PIR 움직임",
        "motion": "움직임",
        "door": "문",
        "contact": "접점",
        "window": "창문",
        "generic": "일반 활동"
      },
      "typeHelp": {
        "pir": "일반적인 PIR 연속 이벤트에 대해 기본적으로 활성화됩니다.",
        "motion": "움직임 유형 이벤트에 대해 기본적으로 활성화됩니다.",
        "door": "열림/닫힘 기록을 정확하게 유지하기 위해 기본적으로 비활성화됩니다.",
        "contact": "접점 전환을 정확하게 유지하기 위해 기본적으로 비활성화됩니다.",
        "window": "창문 열림/닫힘 기록을 정확하게 유지하기 위해 기본적으로 비활성화됩니다.",
        "generic": "알 수 없거나 혼합된 활동에 대해 기본적으로 비활성화됩니다."
      },
      "fields": {
        "gapSeconds": "다음 시간 후 새 세션 시작",
        "gapSecondsHelp": "같은 센서가 이 시간(초)이 지난 후 다시 보고하면 새 활동 행으로 표시합니다.",
        "maxSessionSeconds": "최대 그룹 세션",
        "maxSessionSecondsHelp": "이후 이벤트가 새 세션을 시작하기 전까지 하나의 압축된 세션이 포함할 수 있는 가장 긴 시간입니다."
      },
      "sensor": {
        "title": "활동 병합",
        "description": "이 센서에만 활동 그룹화를 재정의합니다. 경보 발령은 계속 첫 이벤트를 즉시 사용합니다.",
        "modes": {
          "default": "시스템 기본값 사용",
          "enabled": "이 센서를 항상 그룹화",
          "disabled": "이 센서를 그룹화하지 않음"
        }
      },
      "card": {
        "repeatCount": "이벤트 {{count}}개",
        "repeatCount_one": "이벤트 {{count}}개"
      },
      "history": {
        "session": "활동 세션",
        "sessionSummary": "{{seconds}}초 동안 원시 이벤트 {{count}}개",
        "started": "시작",
        "ended": "종료"
      },
      "defaults": {
        "title": "기본 그룹화 정책",
        "description": "이 시간 설정은 기본 정책을 사용하도록 설정된 모든 활동 유형에 적용됩니다."
      },
      "overrides": {
        "title": "센서 유형별 정책",
        "description": "그룹화할 활동 유형을 선택하세요. 해당 유형에 사용자 지정 시간이 필요한 경우에만 행을 여세요.",
        "effectiveTiming": "간격 {{gap}}초 · 최대 {{max}}초"
      },
      "status": {
        "enabled": "활성화됨",
        "disabled": "비활성화됨",
        "default": "기본값 사용",
        "custom": "사용자 지정 시간"
      },
      "override": {
        "edit": "편집",
        "close": "닫기",
        "done": "완료",
        "reset": "기본값으로 재설정",
        "policy": "정책",
        "defaultDescription": "이 유형은 전역 기본값을 사용합니다. 새 세션이 시작되기까지 {{gap}}초, 최대 세션 지속 시간 {{max}}초입니다.",
        "disabledDescription": "이 활동 유형은 그대로 유지되며 그룹화되지 않습니다.",
        "modes": {
          "default": "기본값 사용",
          "custom": "사용자 지정",
          "disabled": "비활성화됨"
        }
      }
    },
    "help": {
      "shared": {
        "on": "켜짐",
        "action": "? 도움말",
        "open": {
          "sos": "SOS / 강요 열기",
          "mqtt_manager": "MQTT 관리자 열기",
          "zones": "구역 열기",
          "modes": "모드 열기",
          "system": "시스템 열기",
          "devices": "기기 열기",
          "sensors": "센서 열기",
          "alarm_card": "경보 카드 열기",
          "esphome_manager": "ESPHome 관리자 열기",
          "notifications": "알림 열기"
        },
        "close": "도움말 닫기",
        "contents": "도움말 목차",
        "related": "관련 설정",
        "currentSnapshot": "현재 설정 요약",
        "readOnly": "이 가이드는 읽기 전용입니다. 열어도 설정 편집 내용이 제출되거나 지연되지 않습니다.",
        "off": "꺼짐"
      },
      "users": {
        "snapshot": {
          "total": "사용자",
          "lockout": "PIN 잠금",
          "enabled": "사용 중인 사용자",
          "temporary": "임시 접근 스케줄"
        },
        "title": "사용자 도움말",
        "sections": {
          "troubleshooting": {
            "title": "문제 해결",
            "bullet1": "PIN이 거부됨: 올바른 사용자 PIN, 임시 접근 기간, 현재 잠금 상태를 확인하세요.",
            "bullet3": "지문 또는 RFID가 없음: 관리되는 ESPHome 기기와 등록 서비스를 사용할 수 있는지 확인하세요.",
            "body": "접근이 거부되면 계정, 스케줄, 역할, 자격 증명, 리더기, 잠금 상태를 순서대로 확인하세요.",
            "bullet5": "예기치 않은 접근: 먼저 사용자를 사용 중지한 다음, 무엇이든 다시 사용 설정하기 전에 각 자격 증명과 최근 활동을 검토하세요.",
            "bullet2": "태그가 무시됨: 등록이 완료되었고, 별칭이 사용 설정되어 있고, 설정된 리더기가 보존되지 않은 스캔을 받았는지 확인하세요.",
            "bullet4": "식별 후 동작이 거부됨: 자격 증명은 작동했지만 사용자의 역할이나 허용된 동작 정책이 요청한 동작을 허용하지 않았습니다."
          },
          "testing": {
            "title": "접근을 안전하게 테스트",
            "bullet1": "사용자가 사용 설정되어 있고 임시 접근 상태가 활성 또는 무제한인지 확인하세요.",
            "bullet4": "계속 사용할 의도가 없는 테스트 자격 증명은 검증 후 해지하세요.",
            "bullet2": "위험이 낮은 테스트 모드로 경비를 설정한 다음, 역할이 허용하는 경우 예상한 사용자가 해제할 수 있는지 확인하세요.",
            "bullet3": "자격 증명을 한 번에 하나씩 테스트하고 사용자 활동이나 진단에서 확인된 식별 정보를 확인하세요.",
            "warning": "긴급 알림을 받을 수 있는 다른 사람들에게 알리지 않고 잠금, 강요 또는 SOS 동작을 테스트하지 마세요.",
            "body": "경보가 해제되어 있고 다른 관리자가 제어하는 해제 방법을 사용할 수 있을 때 새 사용자와 자격 증명을 테스트하세요."
          },
          "roles": {
            "title": "역할 및 권한",
            "bullet2": "사용자: 승인된 RUBISE 제어 경로를 통한 경비 설정 및 해제.",
            "body": "관리자, 사용자, 게스트 역할은 의도적으로 권한이 다릅니다. 관리자 프로필은 모든 설정을 변경하고 앱에서 설정을 열 수 있습니다. 일상적인 사용에는 사용자 프로필을 지정하세요.",
            "warning": "그 사람의 일상에 필요한 가장 낮은 권한의 역할을 선택하세요.",
            "bullet1": "관리자: 경비 설정, 해제, PIN 변경, 보호된 타이밍 설정 구성.",
            "bullet3": "게스트: 경비 설정만 가능. 향후 명시적 정책에서 역할이나 구현이 바뀌지 않는 한 게스트는 해제할 수 없습니다.",
            "example": "예: 평소 경보를 다루는 가구 구성원은 사용자를 사용합니다. 건물을 잠그기만 하면 되는 단기 방문자는 게스트를 사용할 수 있습니다."
          },
          "examples": {
            "title": "일반적인 설정 패턴",
            "bullet3": "짧은 방문: 제한된 임시 접근 기간이 있는 게스트 역할.",
            "body": "기기가 아니라 사람과 책임을 중심으로 접근 권한을 구성하세요.",
            "bullet1": "주 거주자: 사용자 역할, 고유한 PIN, 선택적인 개인 태그 또는 지문.",
            "bullet2": "시스템 관리자: 보호된 설정에만 사용하는 강력한 PIN을 가진 관리자 역할.",
            "bullet4": "태그 분실: 해당 별칭을 해지하거나 삭제한 다음, 사용자의 PIN을 바꾸지 않고 교체 태그를 등록하세요.",
            "example": "자격 증명 하나를 분실했을 때, 그 사람의 모든 접근을 중단해야 하는 경우가 아니라면 해당 자격 증명만 제거하세요."
          },
          "temporary": {
            "title": "임시 및 만료되는 접근",
            "bullet2": "임시 접근을 켜면 종료 시간이 필요합니다.",
            "bullet3": "선택적인 시작, 만료 전, 만료 알림은 일반 알림 라우팅을 사용합니다.",
            "bullet1": "시간은 안전하게 저장되며 설정된 Home Assistant 시간대와 RUBISE 시계 형식으로 표시됩니다.",
            "example": "예: 예정된 방문 전에 시작하고 방문 직후 만료되는 접근 권한을 가진 게스트를 만드세요. 기간이 활성인 동안 자격 증명을 테스트하세요.",
            "body": "임시 접근은 별도의 경보 엔진을 만들지 않고 사용자에게 시작 및 종료 기간을 추가합니다. 기간 전에는 접근이 예약된 상태이고, 기간 중에는 자격 증명이 정상적으로 작동하며, 기간이 지나면 승인이 거부됩니다."
          },
          "overview": {
            "title": "사용자와 승인이 작동하는 방식",
            "bullet1": "활동과 접근 판단을 이해하기 쉽게 유지하려면 사람당 사용자 한 명을 사용하세요.",
            "bullet3": "보호된 사용자 설정의 변경은 기존 설정 잠금 정책을 따릅니다.",
            "bullet2": "설명적인 이름을 사용하되, 이름이나 레이블에 PIN이나 원시 자격 증명 값을 절대 넣지 마세요.",
            "body2": "사용자를 사용 중지하면 해당 사용자와 연결된 모든 자격 증명이 거부됩니다. 자격 증명은 소유자가 가진 권한 이상을 부여하지 않습니다.",
            "body": "RUBISE 사용자는 한 사람 또는 접근 식별 정보를 나타냅니다. 역할은 허용되는 경보 동작을 정의하고, 각 PIN, 태그, RFID 자격 증명 또는 지문은 어떤 사용자가 동작을 요청하는지 증명합니다."
          },
          "lockout": {
            "title": "PIN 잠금 및 실패한 시도",
            "bullet3": "자격 증명 리더기 거부는 PIN 실패 집계와 별도로 유지됩니다.",
            "bullet1": "PIN 인증에 성공하면 누적된 잠금 에스컬레이션 상태가 초기화됩니다.",
            "bullet2": "비어 있거나 올바르지 않은 숫자 설정은 저장된 값을 조용히 대체하는 대신 거부됩니다.",
            "warning": "테스트를 쉽게 하려고 잠금을 사용 중지하지 마세요. 대신 전용 테스트 사용자를 사용하고 저장된 PIN을 확인하세요.",
            "body": "PIN 잠금은 반복된 잘못된 PIN 시도를 늦춥니다. 설정된 실패 한도에 도달하면 RUBISE는 초기 기간 동안 PIN 인증을 차단하고, 이후의 잠금은 에스컬레이션 배수에 따라 더 길어집니다."
          },
          "credentials": {
            "title": "PIN, 태그, RFID, 지문",
            "bullet2": "RFID 및 지문 등록은 지원되는 경우 선택한 관리되는 ESPHome 패널을 사용합니다.",
            "warning": "새 자격 증명을 수락하기 전에 등록 패널에 표시된 리더기와 사용자를 확인하세요.",
            "bullet1": "태그 등록은 확인 전에 예상한 리더기와 일치하는 확인 스캔이 필요합니다.",
            "bullet3": "자격 증명 하나를 사용 중지하거나 해지해도 사용자나 다른 자격 증명이 자동으로 사용 중지되지는 않습니다.",
            "bullet4": "알 수 없는 리더기, 알 수 없는 자격 증명, 거부된 보존 MQTT 스캔은 실패한 PIN 시도로 계산되지 않습니다.",
            "example": "예: 한 사용자가 키패드용 PIN과 벽 리더기용 태그 별칭을 가질 수 있습니다. 둘 다 같은 권한과 사용자 활동 식별 정보로 확인됩니다.",
            "body": "PIN은 RUBISE가 검증하며 저장된 후에는 다시 표시되지 않습니다. 태그와 하드웨어 자격 증명은 원시 값이 노출되지 않도록 보호된 식별 정보 또는 마스킹된 별칭으로 저장됩니다."
          }
        },
        "intro": "역할, PIN, 임시 접근, RUBISE Home Alarm에 사람을 식별시키는 자격 증명을 이해합니다.",
        "safetyNote": "자격 증명은 경보 동작을 승인합니다. 접근을 중단해야 하면 즉시 계정이나 자격 증명을 사용 중지하세요. 관리자 PIN을 공유하지 마세요."
      },
      "modes": {
        "title": "모드 도움말",
        "snapshot": {
          "zones": "이름이 있는 구역",
          "enabled": "사용 중인 모드",
          "sensors": "알려진 센서",
          "total": "지원되는 모드"
        },
        "sections": {
          "troubleshooting": {
            "title": "문제 해결",
            "bullet3": "잘못된 지연: 모드 전체 진입 지연보다 구역별 재정의를 먼저 확인하세요.",
            "bullet5": "새 구역이 예기치 않게 활성임: 영향을 받는 각 모드에 명시적인 구역 설정을 저장하세요.",
            "body": "모드가 예상과 다르게 동작하면 센서, 구역, 제외, 타이밍 계층을 비교하세요.",
            "bullet4": "경보가 예기치 않게 초기화됨: 자동 발령 초기화가 사용 설정되어 있는지와 제한 시간을 확인하세요.",
            "bullet1": "모드가 없음: 사용 설정되어 있는지 확인하세요. 숨겨진 사용 안 함 모드는 UI 설정에 의해 제외되었을 수도 있습니다.",
            "bullet2": "센서가 발령되지 않음: 센서가 사용 설정되어 있고, 알림 전용이 아니며, 제외되지 않았고, 활성 구역에 있는지 확인하세요."
          },
          "testing": {
            "title": "모드를 안전하게 테스트",
            "bullet4": "진입 지연 중에 해제하고 이후 경보 발령 이벤트가 발생하지 않는지 확인하세요.",
            "bullet1": "모드가 사용 설정되어 있는지 확인하고 퇴실, 진입, 구역별 지연을 기록해 두세요.",
            "warning": "무음 테스트가 필요하면 가구 구성원에게 알리고 사이렌 동작을 사용 중지하세요.",
            "body": "알림과 알려진 해제 자격 증명을 사용할 수 있는 상태에서 통제된 순서대로 확인하세요.",
            "bullet2": "모드를 경비 설정하고 보호 상태가 나타나기 전에 경비 설정 중 카운트다운이 끝나는지 확인하세요.",
            "bullet3": "활성 구역마다 센서 하나를 작동시키고 예상한 대기 중 또는 경보 발령 동작을 확인하세요.",
            "bullet5": "경보 기록과 알림 기록에서 진입 지연과 발령 수명 주기 이벤트가 별도로 기록되었는지 검토하세요."
          },
          "overview": {
            "title": "경비 모드가 제어하는 것",
            "bullet1": "사용 안 함 모드는 설정이 유지되지만 새 경비 설정 전환을 시작할 수 없습니다.",
            "bullet3": "이미 경비 중인 경보는 다른 모드를 선택하기 전에 해제해야 합니다.",
            "bullet2": "퇴실 지연이 0이면 즉시 경비가 설정되고, 양수이면 먼저 경비 설정 중 상태가 됩니다.",
            "body2": "안정적인 기술용 모드 키는 표시 레이블을 사용자 지정해도 바뀌지 않으므로 자동화와 저장된 참조가 계속 호환됩니다.",
            "body": "경비 모드는 저장된 보호 정책입니다. 모드의 사용 가능 여부, 표시 레이블, 참여하는 구역, 제외되는 센서, 퇴실, 진입, 발령 타이밍 동작을 제어합니다."
          },
          "zones": {
            "title": "구역 및 센서 제외",
            "bullet4": "센서를 제외하면 해당 모드에서 활성 구역보다 우선합니다.",
            "bullet3": "구역을 사용 안 함으로 설정하면 해당 구역의 센서가 그 모드에서 경보를 발령하지 않습니다.",
            "bullet2": "미지정은 이름이 있는 구역에 속하지 않은 센서를 위한 실제 정책 그룹입니다.",
            "bullet1": "이전 모드 설정에 아직 저장되지 않은 구역은 기본적으로 활성으로 취급됩니다.",
            "warning": "구역을 추가, 이동, 이름 변경 또는 삭제한 후에는 사용 설정된 모든 모드를 열어 구역 구성원과 지연을 확인하세요.",
            "body": "구역은 넓은 보호 그룹입니다. 센서 제외는 한 모드 안의 좁은 예외입니다. 일반 구조에는 구역을 사용하고 의도한 센서별 차이에만 제외를 사용하세요."
          },
          "examples": {
            "title": "모드 예시 및 예외 상황",
            "bullet3": "야간: 선택한 아래층 움직임은 제외하고 외부 개구부는 계속 활성.",
            "bullet1": "재택: 출입구와 외곽은 활성, 실내 움직임은 비활성, 출입문은 지연.",
            "bullet2": "외출: 출입구, 외곽, 실내가 활성이며, 안전하게 나갈 수 있는 충분한 퇴실 시간.",
            "body": "한 모드가 다른 모드를 상속한다고 가정하지 말고 각 모드를 독립적인 체크리스트로 다루세요.",
            "bullet4": "경비 설정 시 열린 센서: 일반 경비 검증은 현재 정책에 따라 이를 차단하거나 보고할 수 있습니다.",
            "example": "새 구역으로 옮긴 센서는 그 구역에 아직 저장된 설정이 없는 모드에서 활성이 될 수 있습니다. 이전 구역 지정에 의존하지 말고 모드를 검토하세요."
          },
          "evaluation": {
            "title": "센서 이벤트가 평가되는 방법",
            "bullet2": "모드의 제외 목록에 있는 센서는 해당 모드에서 무시됩니다.",
            "bullet1": "관리되는 센서는 사용 설정되어 있고 경보 발령 대상이어야 합니다.",
            "bullet5": "중복되거나 이후의 이벤트는 표준 경보 상태 규칙을 우회할 수 없습니다.",
            "bullet3": "센서의 이름이 있는 구역, 없으면 미지정이 해당 모드에서 활성이어야 합니다.",
            "bullet4": "구역 타이밍 재정의가 적용되며, 없으면 모드의 발령 유형과 진입 지연이 사용됩니다.",
            "body": "RUBISE는 진입 지연이나 발령을 시작하기 전에 정해진 순서로 관리되는 센서 이벤트를 평가합니다.",
            "example": "예: 활성 출입구 구역에 있는 사용 설정된 문 센서에 30초 사용자 지정 구역 지연이 있으면, 모드 기본값이 즉시여도 30초 동안 대기 중이 됩니다."
          },
          "settings": {
            "title": "레이블, 지연, 발령 동작",
            "bullet1": "즉시 발령 동작은 해당 구역에 진입 경고를 사용하지 않습니다.",
            "bullet3": "자동 초기화가 꺼져 있으면 승인된 해제가 있을 때까지 경보 발령 상태가 유지됩니다.",
            "bullet4": "구역별 타이밍은 모드 기본값을 사용하거나, 즉시 동작을 강제하거나, 사용자 지정 지연을 정의할 수 있습니다.",
            "bullet2": "진입 지연 동작은 대기 중으로 시작하며, 제때 경비가 해제되지 않은 경우에만 경보가 발령됩니다.",
            "warning": "짧은 진입 지연은 대응 시간을 줄입니다. 긴 지연은 경보가 완전히 발령되기 전에 더 많은 시간을 줍니다.",
            "body": "퇴실 지연은 경비 설정이 기다리는 시간을 제어합니다. 진입 지연은 보호 대상 이벤트가 발령으로 이어지기 전의 경고 기간을 제어합니다. 발령 제한 시간은 자동 발령 초기화가 켜져 있을 때만 적용됩니다."
          },
          "types": {
            "title": "재택, 외출, 야간, 휴가, 사용자 지정 우회",
            "bullet3": "야간 경비 설정은 침실 영역과 야간 진입 동작에 맞게 조정할 수 있습니다.",
            "warning": "모드 이름은 안내일 뿐입니다. 모든 모드 카드에 표시된 활성 구역을 검토하세요.",
            "bullet4": "휴가 경비 설정은 비어 있는 건물에 더 엄격하거나 더 오래 지속되는 보호를 사용할 수 있습니다.",
            "bullet1": "재택 경비 설정은 보통 사람들이 안에 있는 동안 출입구와 외곽 센서를 보호합니다.",
            "bullet5": "사용자 지정 우회 경비 설정은 자동 임시 예외가 아니라 추가로 명시한 정책입니다.",
            "bullet2": "외출 경비 설정은 보통 출입구와 외곽 센서뿐 아니라 실내 움직임 센서도 포함합니다.",
            "body": "RUBISE는 재택 경비 설정, 외출 경비 설정, 야간 경비 설정, 휴가 경비 설정, 사용자 지정 우회 경비 설정의 다섯 가지 고정 모드를 지원합니다. 이름은 의도된 용도를 설명하지만 실제 보호는 저장된 구역 및 타이밍 설정에서 나옵니다."
          }
        },
        "intro": "경보가 발령되기 전에 각 경비 모드가 구역, 지연, 센서 예외를 어떻게 선택하는지 알아봅니다.",
        "safetyNote": "모드 변경은 이후의 경비 설정과 발령 판단에 영향을 줍니다. 경보가 해제된 상태에서 변경 사항을 테스트하고 의존하기 전에 보호되는 모든 출입구를 확인하세요."
      },
      "zones": {
        "title": "구역 도움말",
        "snapshot": {
          "named": "이름이 있는 구역",
          "empty": "빈 구역",
          "assigned": "지정된 센서",
          "unassigned": "미지정 센서"
        },
        "sections": {
          "overview": {
            "title": "구역이 하는 일",
            "bullet2": "기기를 계획하거나 교체하는 동안 구역은 비어 있을 수 있습니다.",
            "bullet3": "센서 알림과 알림 전용 소스는 일반 구역 발령 평가와 별개입니다.",
            "body2": "구역 이름은 사람을 위한 것이며, 기존 구역의 이름을 바꿔도 RUBISE는 안정적인 내부 구역 키를 유지합니다.",
            "bullet1": "출입구, 외곽, 실내, 층이나 영역처럼 보호 동작에 맞는 구역을 사용하세요.",
            "body": "구역은 관리되는 경보 센서를 묶어 각 모드가 그룹을 사용 설정하고 타이밍 정책 하나를 적용할 수 있게 합니다. 센서는 이름이 있는 구역 여러 개에 속할 수 있습니다."
          },
          "troubleshooting": {
            "title": "문제 해결",
            "bullet1": "센서가 없음: 지정하기 전에 센서에 존재하고 사용 설정되어 있는지 확인하세요.",
            "bullet5": "이름이 비슷해 보임: 구성원을 바꾸기 전에 센서에서 관리 센서 ID를 비교하세요.",
            "bullet3": "삭제된 구역이 모드 요약에 여전히 영향을 줌: 모드를 열어 저장하면 오래된 타이밍 참조가 제거되거나 교체됩니다.",
            "bullet4": "보호되지 않는다고 생각한 센서가 발령됨: 대상 구역 또는 미지정 정책과 모드 제외를 확인하세요.",
            "bullet2": "센서가 여러 정책에 나타남: 센서의 모든 일반 구역 구성원과 현재 모드의 활성 구역을 검토하세요.",
            "body": "센서가 잘못된 정책에 나타나면 관리 센서 ID에서 시작하여 센서가 속한 모든 일반 구역을 검토한 다음, 그 구역들 중 모드에서 활성인 구역을 확인하세요."
          },
          "unassigned": {
            "title": "미지정 센서",
            "bullet1": "각 모드는 미지정을 독립적으로 보호하거나 무시할 수 있습니다.",
            "bullet2": "이름이 있는 구역을 삭제하면 다른 구역이 없는 센서가 자동으로 미지정으로 옮겨집니다.",
            "bullet3": "새 센서는 이름이 있는 구역에 직접 배치하기 전까지 미지정으로 유지됩니다.",
            "warning": "미지정 센서가 무시된다고 가정하지 마세요. 기본 모드 정책이 미지정을 보호할 수 있습니다.",
            "body": "미지정은 이름이 있는 구역에 속하지 않는 관리 센서로 계산되는 그룹입니다. 이름을 바꾸거나 삭제할 수 있는 저장된 구역이 아닙니다."
          },
          "testing": {
            "title": "구역 변경을 안전하게 테스트",
            "bullet1": "각 구역을 펼쳐 예상한 센서가 들어 있는지 확인하세요.",
            "bullet3": "사용 설정된 모든 모드를 열고 활성 구역과 구역별 지연을 확인하세요.",
            "bullet2": "삭제나 불완전한 편집으로 옮겨진 센서가 있는지 미지정 목록을 확인하세요.",
            "bullet4": "통제된 테스트 모드로 경비를 설정하고 변경된 구역마다 대표 센서 하나를 작동시키세요.",
            "bullet5": "예상한 진입 지연이나 즉시 발령을 확인한 다음 승인된 자격 증명으로 해제하세요.",
            "body": "구역을 편집한 후 일반적으로 경비를 설정하기 전에 구역 및 모드 페이지에서 적용되는 정책을 확인하세요."
          },
          "membership": {
            "title": "추가, 이름 변경, 이동, 삭제",
            "bullet3": "삭제하면 이름이 있는 구역이 제거됩니다. 다른 구역이 없는 센서는 미지정이 됩니다.",
            "bullet1": "이름을 바꿔도 기존 내부 구역 키와 센서 구성원은 유지됩니다.",
            "bullet4": "구역을 삭제해도 센서나 센서의 활동 기록은 삭제되지 않습니다.",
            "bullet2": "센서를 옮기면 이후 이벤트에 적용되는 구역 정책과 구역별 지연이 바뀝니다.",
            "warning": "현재 삭제는 저장된 모든 모드 지연 참조를 자동으로 다시 쓰지 않습니다. 삭제 후 영향을 받는 모드를 검토하고 저장하세요.",
            "body": "구역을 추가하거나 편집하면 그 구역에 포함할 센서를 정하게 됩니다. 선택한 센서는 이미 속해 있는 다른 이름이 있는 구역에도 그대로 남습니다."
          },
          "modeImpact": {
            "title": "구역 변경이 모드에 미치는 영향",
            "bullet3": "내부 키가 바뀌지 않으므로 이름이 바뀐 구역은 정책을 유지합니다.",
            "bullet2": "이전 모드 설정에 명시된 적이 없는 새로 만든 구역은 활성으로 취급됩니다.",
            "bullet4": "삭제된 구역은 구역 UI에서 사라지며, 다른 구역이 없는 센서는 미지정 정책을 따릅니다.",
            "bullet1": "다른 구역으로 옮긴 센서는 즉시 대상 구역의 모드 정책을 따릅니다.",
            "example": "예: 실내 움직임 센서를 출입구로 옮기면, 출입구에 지연 재정의가 있는 경우 외출 모드에서 진입 지연이 적용될 수 있습니다.",
            "body": "모드는 활성 구역 선택과 선택적 지연을 안정적인 구역 키로 저장합니다. 따라서 구성원을 바꾸면 모드 카드 자체는 바뀌지 않아도 보호 범위가 바뀔 수 있습니다."
          },
          "behavior": {
            "title": "항상 켜짐 및 센서 두 개 확인",
            "body": "각 구역에는 구역 대화 상자의 구역 동작 아래에 선택 가능한 두 가지 동작이 있습니다.",
            "bullet1": "항상 켜짐 (24시간): 구역의 센서는 해제됨과 퇴실 또는 진입 지연 중을 포함해 모든 상태에서 즉시 경보를 발령합니다. 어떤 모드, 예외, 열린 센서 우회로도 이를 무음으로 만들 수 없습니다.",
            "bullet2": "사이렌을 울려야 하는 가스, 물 또는 변조 센서에는 항상 켜짐을 사용하세요. 사용하지 않으면 이 센서들은 경보가 해제된 동안 센서 알림만 보냅니다.",
            "bullet3": "두 번째 센서 필요: 한 번의 감지로는 발령되지 않습니다. 같은 구역의 다른 센서도 시간 범위(10~600초) 안에 감지해야 합니다. 확인되지 않은 감지는 기록에만 남습니다.",
            "bullet4": "확인에는 센서가 두 개 이상 필요하며 항상 켜짐과 함께 사용할 수 없습니다. 확인이 없는 구역에도 속한 센서는 여전히 단독으로 경보를 발령합니다.",
            "warning": "항상 켜짐 구역은 집에 있고 경보가 해제된 동안을 포함해 밤낮으로 울립니다. 확인 구역의 문 접점 하나만으로는 경보가 발령되지 않습니다."
          },
          "examples": {
            "title": "실용적인 배치와 예외 상황",
            "bullet1": "출입구: 일반적인 출입에 사용하는 문으로, 보통 진입 지연이 있습니다.",
            "bullet2": "외곽: 즉시 경보를 발령할 수 있는 창문과 외부 개구부.",
            "bullet3": "실내: 움직임 센서로, 보통 외출 중에는 활성이고 재택 중에는 비활성입니다.",
            "bullet4": "미지정: 모든 모드에서 계속 검토해야 하는 임시 보관 영역.",
            "body": "정책이 같은 여러 방보다 동작 중심의 소수 구역을 선호하세요.",
            "example": "창문 하나가 외곽의 나머지와 다른 동작이 필요하면 모드 센서 제외를 사용하거나, 차이가 의도적이고 유지될 때만 별도의 구역을 사용하세요."
          }
        },
        "intro": "관리 센서를 이름이 있는 보호 그룹으로 정리하고 구역 변경이 경비 모드에 미치는 영향을 이해합니다.",
        "safetyNote": "구역은 경보 판단을 정리하며 센서 사용 설정, 모드 제외, 모드별 타이밍을 대체하지 않습니다.",
        "modeReviewWarning": "중요: 구역 구성원, 이름 또는 삭제를 변경한 후에는 사용 설정된 모든 모드를 검토하세요. 새 구역이나 미지정 구역 정책이 기본적으로 활성일 수 있으며, 삭제된 구역의 타이밍 참조가 모드를 업데이트할 때까지 저장된 모드 데이터에 남을 수 있습니다."
      },
      "sensorAlerts": {
        "severity": {
          "info": "정보",
          "warning": "경고",
          "critical": "심각",
          "emergency": "긴급"
        },
        "snapshot": {
          "total": "규칙",
          "enabled": "사용 중인 규칙",
          "recent": "최근 알림",
          "disabled": "사용 안 함 규칙",
          "scheduled": "스케줄된 규칙",
          "severity": "기본 심각도"
        },
        "related": {
          "rules": "규칙 열기",
          "zones": "구역 열기",
          "sensors": "센서 열기",
          "recent": "최근 알림 열기",
          "notifications": "알림 열기",
          "messageEditor": "메시지 편집기 열기",
          "history": "알림 기록 열기",
          "settings": "센서 알림 설정 열기"
        },
        "sections": {
          "tutorials": {
            "title": "12. 튜토리얼",
            "bullet1": "테스트가 알림 기록에 나타나는지 확인하세요.",
            "bullet3": "쿨다운 안에서 반복하고 두 번째 알림이 전송되지 않는지 확인하세요.",
            "bullet4": "짧은 임시 스케줄 시간대를 사용하여 안과 밖의 동작을 확인하세요.",
            "bullet2": "실제 활성화가 알림 기록과 최근 알림 모두에 나타나는지 확인하세요.",
            "example": "우편함 접점에는 접점 소스, 정보 심각도, 항상, 개인 기기 하나를 선택하고 알림 지우기는 끄세요.",
            "body": "위험이 낮은 소스 하나와 알려진 기기 하나로 시작하세요. 짧은 쿨다운이 있는 항상 활성 정보 규칙을 저장하고, 테스트를 사용한 다음, 경보가 해제된 상태에서 실제 활성화를 한 번 수행하세요."
          },
          "edgeCases": {
            "title": "14. 예외 상황",
            "bullet1": "사용 안 함 또는 사용할 수 없는 소스는 알림을 만들거나 경보 상태를 바꾸지 않습니다.",
            "bullet2": "구역 구성원 변경은 실행 시점에 적용되며, 비어 있거나 삭제된 구역은 발생할 수 없습니다.",
            "bullet3": "삭제된 대상이나 빈 그룹은 사용 설정된 대상을 남기지 않을 수 있으므로 전송된 것으로 처리하지 않습니다.",
            "warning": "경비 중인 경보는 같은 소스를 일반 모드 정책에 따라 독립적으로 처리할 수 있습니다.",
            "bullet4": "알림 실패는 경보 상태를 절대 바꾸지 않으며 확인된 다른 기기에는 순서대로 계속 시도합니다.",
            "bullet5": "규칙, 설정, 최근 알림, 쿨다운 타임스탬프는 센서 알림 저장소에 보관되며 보관 정리도 계속 적용됩니다.",
            "body": "관리 이벤트는 활동으로 평가되며, 명시적인 비활성 이벤트와 비활성 상태는 무시됩니다. Home Assistant 이진 센서는 활성인 동안 계속이 아니라 비활성 값에서 설정된 활성 값으로의 실제 전환에서만 발생합니다."
          },
          "events": {
            "title": "11. Home Assistant 이벤트",
            "warning": "같은 소스를 반복해서 바꾸는 자동화 루프를 피하세요. 조건과 알맞은 쿨다운을 추가하세요.",
            "bullet2": "고급 Home Assistant 자동화를 위한 것입니다. RUBISE 자체에서 동작을 실행하려면 규칙을 경보 반응에 연결하세요. 센서 알림은 다른 동작을 실행하지 않습니다.",
            "bullet1": "이벤트에는 사용 가능한 경우 정리된 규칙, 소스, 센서, 구역, 심각도, 스케줄, 대상 메타데이터가 포함됩니다.",
            "body": "전역 이벤트 게시와 규칙의 이벤트 옵션이 모두 켜져 있으면 RUBISE는 대상 알림을 기록한 후 rubise_home_alarm_sensor_alert를 발생시킵니다."
          },
          "uses": {
            "title": "13. 일반적인 사용",
            "bullet4": "대문: 접점, 항상, 쿨다운 30초.",
            "bullet3": "약품 보관함: 접점, 항상, 보호자 기기, 경고.",
            "bullet1": "뒷마당 창고: 움직임, 항상, 소유자 기기, 경고, 쿨다운 5분.",
            "bullet2": "별채 차고: 구역, 22:00-07:00, 보안 그룹, 경고, 쿨다운 2분.",
            "bullet5": "냉동고 문: 원하는 열림 시간 이후에만 활성이 되는 템플릿 이진 센서.",
            "body": "방 이름의 중요도가 아니라 반복되는 활동의 비용에 맞는 심각도와 쿨다운을 선택하세요."
          },
          "recent": {
            "title": "9. 최근 알림",
            "bullet1": "경보 기록이나 알림 기록이 아니며 영구 감사 저장소도 아닙니다.",
            "bullet2": "보관 일수와 최대 항목 수는 설정에서 제어하며 자동으로 정리됩니다.",
            "bullet3": "최근 알림 지우기는 이 피드만 제거하며 규칙, 센서, 쿨다운 타임스탬프, 경보 기록, 알림 기록은 제거하지 않습니다.",
            "body": "최근 알림은 소스 일치, 스케줄, 쿨다운, 대상 확인을 통과한 실제 센서 알림 발생의 짧은 실행 시점 피드입니다. 규칙, 소스, 구역, 심각도, 대상 요약, 시간을 표시할 수 있습니다."
          },
          "testing": {
            "title": "15. 안전한 테스트",
            "bullet1": "테스트 기기 하나와 정보 또는 경고 심각도를 사용하세요.",
            "bullet4": "야간 스케줄은 시작 무렵, 자정, 종료 무렵에 테스트하세요.",
            "bullet3": "쿨다운 안과 밖에서 반복하여 억제 경계를 확인하세요.",
            "bullet2": "경보가 해제된 동안 소스를 활성화하고 주 경보가 해제됨 상태로 유지되는지 확인하세요.",
            "bullet5": "사이렌, 에스컬레이션, 반응, 믿을 수 있는 해제 방법을 검토한 후에만 경비 중 상호 작용을 테스트하세요.",
            "warning": "심각, 긴급 또는 경비 중 경보 동작을 테스트하기 전에 보안 알림을 받을 수 있는 사람들에게 알리세요.",
            "body": "먼저 라우팅을 테스트한 다음, 실제 활성화, 쿨다운, 스케줄을 테스트하고, 마지막으로 통제된 환경에서 경보와의 상호 작용을 테스트하세요."
          },
          "creating": {
            "title": "4. 규칙 만들기",
            "bullet2": "정보, 경고, 심각 또는 긴급 심각도를 선택하세요.",
            "bullet1": "사용 설정된 알림 기기나 그룹을 하나 이상 선택하세요.",
            "bullet3": "항상, 스케줄 또는 사용 안 함을 선택하고 쿨다운을 설정하세요.",
            "bullet4": "선택 컨트롤에는 Home Assistant 이벤트와, 소스 유형이 지원하는 경우의 알림 전용 배치가 있습니다.",
            "bullet5": "저장한 다음 테스트를 사용하여 센서 상태 변경을 시뮬레이션하지 않고 라우팅과 메시지 렌더링을 확인하세요.",
            "example": "뒷마당 창고 활동처럼 분명한 이름이 기기 모델이나 내부 엔티티 ID보다 문제를 진단하기 쉽습니다.",
            "body": "규칙을 열고, 알림 규칙 추가를 선택하고, 용도에 맞는 이름을 지정한 다음, 관리 센서, Home Assistant 이진 센서 또는 구역을 선택하고 정확한 소스를 고르세요."
          },
          "troubleshooting": {
            "title": "16. 문제 해결",
            "bullet4": "잘못된 시간: Home Assistant의 시간대, 12/24시간 설정, 야간 시작 요일을 확인하세요.",
            "bullet5": "구역 규칙이 멈춤: 구역이 아직 존재하고 사용 설정된 센서가 포함되어 있는지 확인하세요.",
            "bullet2": "최근 항목이 없음: 이벤트가 일치, 스케줄, 쿨다운 또는 대상 확인에서 실패했습니다.",
            "bullet6": "HA 이벤트가 없음: 전역 센서 알림 이벤트와 규칙의 이벤트 옵션을 모두 사용 설정하세요.",
            "bullet1": "최근 항목은 있지만 휴대폰 알림이 없음: 알림 기록과 기기 전달 동작을 확인하세요.",
            "bullet3": "알림이 너무 많음: 쿨다운을 늘리거나, 스케줄을 좁히거나, 지속 시간을 인식하는 템플릿 이진 센서를 사용하세요.",
            "body": "테스트는 되지만 실제 활동은 안 되면 전역 사용 설정, 규칙, 소스 상태 전환, 스케줄, 쿨다운, 소스 사용 설정, 현재 구역 구성원, 대상 가용성을 순서대로 확인하세요."
          },
          "alertOnly": {
            "title": "8. 알림 전용 센서",
            "bullet3": "센서를 옮기면 일반 모드와 구역 동작이 바뀝니다.",
            "bullet1": "알림 전용은 센서 구성 방식의 선택이며 알림 스위치가 아닙니다.",
            "warning": "알림 전용으로 옮기기를 확인하기 전에 모드와 구역 구성원을 검토하세요.",
            "bullet2": "Home Assistant 이진 센서 규칙이나 구역 규칙에는 직접 적용되지 않습니다.",
            "body": "지원되는 관리 센서 규칙은 센서를 전용 알림 전용 영역으로 옮길 수 있습니다. 센서는 센서 알림에는 계속 사용 설정되지만 그 구역 지정으로는 주 경보를 발령하지 않습니다."
          },
          "targets": {
            "title": "5. 대상 및 심각도",
            "bullet1": "정보는 일상적인 활동에 알맞습니다.",
            "bullet2": "경고는 주의가 필요한 활동용입니다.",
            "bullet3": "심각과 긴급은 더 강한 기기 동작을 선택할 수 있으므로 신중하게 사용해야 합니다.",
            "bullet4": "알림 기록은 실제 기기별 전달 시도를 기록하며, 최근 알림은 센서 알림 발생 피드일 뿐입니다.",
            "warning": "심각 또는 긴급 심각도의 일상적인 움직임은 해당 기기에 설정된 소리나 볼륨 재정의 동작을 일으킬 수 있습니다.",
            "body": "규칙은 선택한 그룹과 기기를 현재 사용 설정된 알림 기기로 확인합니다. 그룹은 현재 구성원을 사용합니다. 사용 설정된 대상이 확인되지 않으면 RUBISE는 전송하지 않으며 성공한 최근 알림 발생을 만들지도 않습니다."
          },
          "overview": {
            "title": "1. 센서 알림이 하는 일",
            "bullet1": "경보를 경비 설정하거나 해제하지 않습니다.",
            "bullet2": "진입 지연이나 경보 발령 상태로 들어가지 않습니다.",
            "bullet3": "사이렌, 경보 반응, 레시피를 활성화하지 않습니다.",
            "bullet4": "알림 기기 전달 설정과 메시지 편집기 동작은 그대로 적용됩니다.",
            "body2": "실제 전송을 시도한 후 RUBISE는 정리된 최근 알림 항목을 저장하며 선택적인 Home Assistant 이벤트를 발생시킬 수 있습니다.",
            "example": "창고, 대문, 우편함, 캐비닛, 냉동고 문, 작업장, 보관실처럼 침입으로 취급하지 않으면서 알아 두면 좋은 활동에는 센서 알림을 사용하세요.",
            "body": "센서 알림은 RUBISE Home Alarm이 해제된 상태에서도 선택한 이진 활동 소스가 활성이 되면 알려 줍니다. 일치하는 규칙은 전송하기 전에 스케줄, 소스별 쿨다운, 사용 설정된 알림 대상을 확인합니다."
          },
          "sources": {
            "title": "3. 소스 및 규칙 유형",
            "bullet2": "구역 규칙은 구역 ID를 저장하고 실행 시점에 현재 구성원을 확인합니다.",
            "bullet3": "센서를 선택한 구역으로 옮기거나 구역에서 빼면 해당 구역 규칙이 감시하는 대상이 바뀝니다.",
            "bullet4": "비어 있거나, 삭제되었거나, 올바르지 않은 구역은 알림을 만들 수 없으며 설정 검토가 필요합니다.",
            "bullet1": "숫자형 엔티티는 직접 감시하지 않습니다. 먼저 Home Assistant threshold 또는 template 이진 센서를 만드세요.",
            "example": "냉동고 온도가 한도 초과: 숫자형 센서 -> Home Assistant threshold 이진 센서 -> 센서 알림 규칙.",
            "body": "관리 센서 규칙은 지원되는 RF Bridge, MQTT, ESPHome, Home Assistant, 사용자 지정 센서를 포함하여 RUBISE가 관리하는 소스를 감시합니다. Home Assistant 이진 센서 규칙은 선택한 binary_sensor 엔티티를 감시합니다. 구역 규칙은 선택한 RUBISE 구역의 현재 구성원을 감시합니다."
          },
          "settings": {
            "title": "10. 센서 알림 설정",
            "bullet2": "기본값은 새 규칙이나 불완전한 규칙의 값을 채우며 주 경보 모드는 바꾸지 않습니다.",
            "bullet3": "이 설정은 진입 지연, 발령 알림 반복, 사이렌, 경보 알림 규칙을 바꾸지 않습니다.",
            "bullet1": "규칙별 대상, 심각도, 쿨다운, 스케줄, 이벤트 설정이 저장되어 있으면 그것이 우선합니다.",
            "body": "설정에는 센서 알림 기본값과 실행 시점 피드 한도가 있습니다. 기본 그룹, 심각도, 쿨다운, 자동 Home Assistant 시간, Home Assistant 이벤트 정책, 최근 알림 보관 및 최대 항목 수입니다."
          },
          "schedules": {
            "title": "6. 스케줄 및 시간대",
            "example": "별채 차고: 평일 22:00-06:00, 주말 23:00-08:00.",
            "bullet1": "여러 시간대로 평일과 주말의 서로 다른 기간을 지정할 수 있습니다.",
            "bullet3": "일광 절약 시간 변경은 Home Assistant가 제공하는 시간대 데이터를 따릅니다.",
            "bullet2": "Home Assistant의 현재 시간대가 자동으로 사용되며, 올바르지 않은 플랫폼 시간대는 실행 시 안전하게 UTC로 대체됩니다.",
            "body2": "월요일 22:00부터 06:00 같은 야간 시간대는 월요일 밤에 시작하여 화요일 아침까지 이어집니다. 선택한 요일이 시작 요일입니다.",
            "body": "항상은 언제든 활동을 허용합니다. 스케줄은 저장된 시간대 중 하나 안에서만 활동을 허용합니다. 사용 안 함은 규칙을 유지하지만 절대 발생하지 않게 합니다."
          },
          "limits": {
            "title": "17. 한계 및 Home Assistant 자동화",
            "bullet2": "임의의 서비스, 스크립트, 재시도, 분기 또는 기기 제어에는 Home Assistant 자동화를 사용하세요.",
            "bullet3": "침입 상태, 진입 지연, 사이렌, 반응, 알림 반복, 에스컬레이션에는 주 경보를 사용하세요.",
            "bullet1": "숫자 값, 지속 시간 또는 복합 조건에는 Home Assistant threshold 또는 template 이진 센서를 사용하세요.",
            "bullet4": "센서 알림은 예측 가능한 스케줄, 쿨다운, 대상, 심각도를 갖춘 간결한 활동 인지를 위해 유지하세요.",
            "body": "센서 알림은 의도적으로 이진 활동을 감시하고 알림 전용 라우팅을 제공합니다. 범용 자동화 엔진이 아닙니다."
          },
          "cooldown": {
            "title": "7. 쿨다운 및 반복되는 활동",
            "bullet4": "최근 알림을 지워도 규칙의 쿨다운 타임스탬프는 초기화되지 않습니다.",
            "bullet1": "쿨다운 중의 활동은 나중에 전달하도록 대기열에 넣지 않고 버려집니다.",
            "bullet2": "경과 시간이 쿨다운 이상이면 활성화가 대상이 됩니다.",
            "bullet3": "쿨다운 타임스탬프는 대상이 확인되고 알림 시도가 끝난 후에 업데이트됩니다.",
            "example": "쿨다운이 60초일 때, 12:00:00 알림 이후 12:00:20의 활동은 억제되고 12:01:00의 활동은 대상이 될 수 있습니다.",
            "body": "쿨다운은 규칙별, 발령 소스별로 확인합니다. 구역 규칙에서는 한 센서의 쿨다운이 같은 구역의 다른 센서를 자동으로 억제하지 않습니다."
          },
          "comparison": {
            "title": "2. 센서 알림과 주 경보의 차이",
            "bullet1": "같은 물리 센서가 두 시스템 모두에 참여할 수 있습니다.",
            "bullet2": "센서가 경비 중인 모드에서 대상이면, 센서 알림은 일반 경보 발령을 절대 억제하지 않습니다.",
            "bullet3": "센서를 모든 모드에 추가하면 침입 감지가 되고, 알림 규칙을 추가하면 대상 활동을 보고만 합니다.",
            "warning": "활성 경보 구역에도 속한 센서를 테스트할 때는 두 결과가 모두 나올 것으로 예상하고 사이렌, 에스컬레이션, 경보 알림에 대비하세요.",
            "body": "주 경보는 현재 경비 모드에 따라 활성 구역을 보호하며 진입 지연이나 경보 발령으로 들어갈 수 있습니다. 센서 알림은 자체 소스, 스케줄, 대상, 심각도, 쿨다운을 가진 독립적인 알림 전용 규칙입니다."
          }
        },
        "title": "센서 알림 도움말",
        "openAria": "센서 알림 도움말 열기",
        "intro": "주 경보 상태를 바꾸지 않고 알림 전용 센서 및 구역 모니터링이 작동하는 방법을 알아봅니다.",
        "safetyNote": "센서 알림은 경보가 해제된 동안에도 알릴 수 있지만 경비 설정, 해제, 진입 지연 시작, 사이렌 발령, 경보 반응 실행은 절대 하지 않습니다."
      },
      "sosDuress": {
        "title": "SOS / 강요 도움말",
        "intro": "긴급 프로필, PIN, 사건, 알림, 스마트 경보 카드 컨트롤, 하드웨어 소스, 안전한 테스트를 이해합니다.",
        "openAria": "SOS 및 강요 도움말 열기",
        "safetyNote": "SOS와 강요는 신뢰하는 사람에게 연락하거나, 지속되는 긴급 사건을 만들거나, 일반 경보를 발령할 수 있습니다. 누군가가 의존하기 전에 모든 동작과 전달 대상을 검토하세요.",
        "snapshot": {
          "enabled": "긴급 워크플로",
          "incident": "현재 사건",
          "targets": "직접 경로",
          "sources": "사용 중인 소스",
          "repeat": "반복 정책",
          "escalation": "에스컬레이션"
        },
        "related": {
          "devices": "알림 기기 열기",
          "messageEditor": "메시지 편집기 열기",
          "history": "알림 기록 열기",
          "alarmCard": "경보 카드 설정 열기",
          "esphome": "ESPHome 관리자 열기",
          "users": "사용자 및 자격 증명 열기",
          "system": "시스템 설정 열기",
          "alarmHistory": "경보 기록 열기"
        },
        "sections": {
          "overview": {
            "title": "1. SOS / 강요란",
            "body": "SOS / 강요는 RUBISE의 긴급 전용 워크플로입니다. 긴급 프로필, 동작, 소스, 알림 경로, 사건 수명 주기를 갖춘 별도의 지속 사건을 만듭니다.",
            "body2": "일반 경보와 독립적으로 유지되거나 의도적으로 일반 경보 발령 경로로 들어갈 수 있습니다. 어떤 효과가 일어나는지는 선택한 동작이 결정합니다.",
            "bullet1": "강요는 몰래 강제로 해제하게 되는 상황을 위한 것입니다.",
            "bullet2": "SOS는 분명한 비상이나 즉시 도움이 필요한 상황을 위한 것입니다.",
            "bullet3": "활성 사건은 일반 경보가 잠잠해 보이거나 나중에 상태가 바뀌어도 별도로 검토할 수 있도록 유지됩니다.",
            "example": "전용 비상 버튼은 눈에 보이는 SOS 사건을 만들 수 있고, 강요 PIN은 평범한 해제처럼 보이는 동안 은밀한 사건을 만들 수 있습니다."
          },
          "separation": {
            "title": "2. 경보와 별개인 이유",
            "body": "일반 경보 상태는 건물이 해제됨, 경비 설정 중, 대기 중, 경비 중, 경보 발령 중 어느 상태인지 알려 줍니다. 긴급 사건은 누군가 SOS나 강요를 신고했는지, 대응자가 확인하거나 해소했는지를 알려 줍니다.",
            "bullet1": "사건만 기록은 경보 상태를 바꾸지 않고 알리고 감사 기록을 남길 수 있습니다.",
            "bullet2": "무음 강요는 사건이 활성인 동안 은밀한 효과를 적용할 수 있습니다.",
            "bullet3": "경보 발령은 긴급 사건과 일반 경보 발령을 의도적으로 모두 만듭니다.",
            "warning": "잠잠하거나 해제됨인 경보 화면을 강요 사건이 없다는 증거로 여기지 마세요."
          },
          "comparison": {
            "title": "3. 강요와 SOS의 차이",
            "body": "프로필은 활성화의 의미를 나타냅니다. 강요는 신중함을 우선하고 SOS는 눈에 보이는 긴급 대응을 우선합니다. 어느 프로필도 호환되는 동작과 짝지을 수 있지만 짝은 실제 사용 사례에 맞아야 합니다.",
            "bullet1": "강요 프로필: 강제된 상호 작용, 은밀한 보고, 신뢰하는 수신자, 기본적으로 신중한 UI.",
            "bullet2": "SOS 프로필: 분명한 비상, 눈에 보이는 사건, 긴급 알림, 선택적인 경보 발령.",
            "bullet3": "두 프로필에는 서로 다른 PIN과 분명하게 표시된 하드웨어 소스를 사용하세요.",
            "warning": "은밀한 강요 워크플로가 누군가를 더 큰 위험에 빠뜨릴 수 있는 눈에 보이는 표시를 내보내도록 설정하지 마세요."
          },
          "behaviors": {
            "title": "4. 동작 모드",
            "body": "각 활성화는 백엔드가 소유한 네 가지 동작 모드 중 하나를 사용합니다.",
            "bullet1": "무음 강요: 은밀한 사건을 만들고, 신뢰하는 알림을 보내고, 설정된 평온해 보이는 효과를 적용합니다.",
            "bullet2": "큰 소리 비상: 눈에 보이는 긴급 사건을 만들며 사이렌이나 긴급 동작과 함께 사용할 수 있습니다.",
            "bullet3": "사건만 기록: 일반 경보 상태를 바꾸지 않고 사건을 만들어 알립니다.",
            "bullet4": "경보 발령: 사건을 만들고 반응과 경보 알림을 포함한 일반 경보 발령 파이프라인으로 들어갑니다.",
            "warning": "경보 발령은 SOS / 강요 알림과 일반 경보 발령 알림을 모두 만들 수 있습니다. 두 경로를 모두 테스트하세요."
          },
          "pins": {
            "title": "5. PIN, 기본값, 잠금",
            "body": "강요 활성화, SOS 활성화, 사건 제어는 각각 별도의 PIN 설정을 사용합니다. 원시 PIN 값은 이 가이드에 표시되거나, 설정 API로 반환되거나, 알림과 이벤트에 포함되지 않습니다.",
            "bullet1": "기본 제공 강요 PIN은 000000입니다. 실제로 사용하기 전에 변경하세요. 강요 PIN 지원은 기본 설정에서 사용 설정으로 시작합니다.",
            "bullet2": "기본 제공 SOS PIN은 111111입니다. SOS PIN 지원은 사용 안 함으로 시작합니다.",
            "bullet3": "기본 제공 사건 제어 PIN은 222222입니다. 사건 제어는 사용 안 함으로 시작하며 SOS를 활성화할 수 없습니다.",
            "bullet4": "기본 긴급 PIN을 유지하려면 테스트용임을 명시적으로 확인해야 합니다.",
            "bullet5": "정책에 따라 일반 PIN 잠금 중에도 긴급 활성화가 허용될 수 있습니다. 사건 제어 잠금 접근은 별도 설정이며 기본적으로 꺼져 있습니다.",
            "bullet6": "설정 변경과 관리자 보호 삭제는 계속 설정 잠금과 백엔드 승인을 따릅니다.",
            "warning": "일반 사용자 PIN, 강요 PIN, SOS PIN, 사건 제어 PIN을 절대 재사용하지 마세요."
          },
          "lifecycle": {
            "title": "6. 사건 수명 주기",
            "body": "사건은 활성, 확인됨, 해소됨 상태를 거칩니다. 이 상태는 일반 경보 상태와 별개입니다.",
            "bullet1": "활성: 긴급 상황이 해결되지 않았으며 반복이나 에스컬레이션이 계속될 수 있습니다.",
            "bullet2": "확인됨: 승인된 사람이 사건을 보았음을 기록한 것이며 사건이 해결된 것은 아닙니다.",
            "bullet3": "해소됨: 사건이 해결되고 반복 알림이 멈추며 해결한 사람이 안전하게 기록됩니다.",
            "bullet4": "사건이 활성인 동안 다시 활성화하면 관련 없는 일반 경보 상태를 만들지 않고 활성 사건을 업데이트합니다.",
            "bullet5": "최근 사건 목록은 검토용 화면이며 감사 기록과 경보 기록이 지속되는 증거 화면입니다.",
            "warning": "확인됨은 안전하다는 뜻이 아니며 자동으로 해소됨을 의미하지도 않습니다."
          },
          "notifications": {
            "title": "7. 알림, 반복, 에스컬레이션",
            "body": "SOS / 강요는 기기별 언어, 심각도 동작, 전달 동작, 직접 기기, 그룹, 메시지 편집기 템플릿, 알림 기록을 포함한 일반 알림 엔진을 사용합니다.",
            "bullet1": "반복은 사용 안 함, 확인될 때까지 계속, 해소될 때까지 계속 중에서 선택할 수 있습니다.",
            "bullet2": "기본 반복 간격은 5분이며 실행 시 검증에서 최소 30초를 적용합니다.",
            "bullet3": "해당 정책이 켜져 있으면 확인하면 알림이 멈춥니다. 해소하면 항상 활성 사건의 반복이 멈춥니다.",
            "bullet4": "에스컬레이션은 선택 사항이며 기본적으로 사용 안 함입니다. 설정된 지연 후에도 사건이 해결되지 않은 동안에만 실행됩니다.",
            "bullet5": "확인은 에스컬레이션 정책이 명시적으로 그렇게 정한 경우에만 에스컬레이션을 멈추며, 해소하면 멈춥니다.",
            "bullet6": "알림 기록은 사람이 받았다고 주장하지 않고 기기별 시도를 수락됨, 실패, 건너뜀, 대기 중, 중단됨으로 기록합니다.",
            "warning": "신뢰할 수 있는 수신자만 선택하세요. 긴급 메시지는 사건이나 은밀한 강요 이벤트가 발생했음을 드러낼 수 있습니다."
          },
          "incidentControl": {
            "title": "8. 확인 및 해소",
            "body": "패널과 스마트 경보 카드 컨트롤은 백엔드 승인 플래그를 사용합니다. 정책에 따라 작업이 바로 가능하거나, 사건 제어 PIN이 필요하거나, 관리자 PIN이 필요할 수 있습니다.",
            "bullet1": "확인은 누군가 사건을 보았음을 기록하며, 설정되어 있으면 알림을 멈출 수 있습니다.",
            "bullet2": "해소는 사건을 해결하고 반복 알림을 멈추며 해결한 사람을 기록합니다.",
            "bullet3": "해소하려면 관리자 필요는 기본적으로 사용 설정되어 있습니다.",
            "bullet4": "선택적인 사건 제어 PIN은 확인, 해소 또는 확인 후 해소로 설정할 수 있습니다.",
            "bullet5": "사건 제어 PIN 입력은 SOS / 강요 사건이 활성인 동안에만 작동하며 SOS 자체를 발령하지 않습니다.",
            "warning": "알림을 멈추려는 목적만으로 사건을 해소하지 마세요. 먼저 긴급 상황이 해결되었는지 확인하세요."
          },
          "sources": {
            "title": "9. 긴급 소스",
            "body": "전용 소스 레코드는 관리되는 센서나 하드웨어 신호를 강요 또는 SOS로 식별하고 그 동작을 선택할 수 있습니다. 소스는 지원되는 RF Bridge, MQTT, Home Assistant, ESPHome 또는 관리 센서 경로에서 입력될 수 있습니다.",
            "bullet1": "긴급 전용은 소스를 일반 경보 참여에서 제외합니다.",
            "bullet2": "경보 센서로도 사용은 소스가 긴급 활성화뿐 아니라 일반 모드 평가에도 계속 대상이 되게 합니다.",
            "bullet3": "사용 안 함, 누락, 알 수 없음 또는 올바르지 않은 소스는 긴급 권한을 얻지 못합니다.",
            "bullet4": "보존된 MQTT 스캔이나 알 수 없는 자격 증명은 자체 안전 경로에서 거부되며 긴급 PIN 시도가 되지 않습니다.",
            "warning": "일반 침입 동작이 의도적으로 필요하지 않은 한, 전용 비상 또는 은밀한 입력에는 긴급 전용을 사용하세요."
          },
          "smartCard": {
            "title": "10. 스마트 경보 카드 설정",
            "body": "경보 카드 설정은 사건 표시 여부, 선택적 동작, 눈에 보이는 SOS 길게 누르기 버튼, 숨겨진 제스처를 제어합니다. 이는 표시 및 입력 컨트롤이며 백엔드가 모든 요청을 계속 검증합니다.",
            "bullet1": "눈에 보이는 SOS 사건은 기본적으로 켜져 있고, 신중한 강요 사건은 기본적으로 숨겨져 있습니다.",
            "bullet2": "확인 및 해소 컨트롤은 기본적으로 켜져 있지만 사건과 백엔드 정책이 허용할 때만 나타납니다.",
            "bullet3": "눈에 보이는 SOS 버튼은 기본적으로 꺼져 있습니다. 사용 설정하면 기본값 3초의 확인된 길게 누르기를 사용합니다.",
            "bullet4": "숨겨진 긴급 동작은 기본적으로 꺼져 있으며 왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래 모서리 길게 누르기, 해제 길게 누르기, 선택한 PIN 버튼 길게 누르기를 사용할 수 있습니다.",
            "bullet5": "숨겨진 길게 누르기는 기본 3초이며 확인 단계를 요구할 수 있습니다.",
            "bullet6": "PIN으로 보호되는 실행 가능한 컨트롤은 나중에 사용할 때 현재 사건 상태와 승인에 따릅니다.",
            "warning": "숨겨진 제스처는 모호함을 통한 보안이 아닙니다. 모든 휴대폰 및 태블릿 레이아웃에서 실수로 활성화될 위험을 테스트하세요."
          },
          "hardware": {
            "title": "11. ESPHome 및 하드웨어 패널",
            "body": "관리되는 ESPHome 패널과 다른 설정된 통합은 RUBISE의 일반 긴급 파이프라인을 통해 SOS / 강요 의도를 제출할 수 있습니다. 패널은 의도를 제공하며 식별 정보, 승인, 동작, 사건 생성, 알림 라우팅은 RUBISE가 소유합니다.",
            "bullet1": "실제 PIN, 태그, 자격 증명 비밀 정보를 생성된 YAML, MQTT 토픽, 로그, 버튼 레이블에 넣지 마세요.",
            "bullet2": "SOS, 강요, 확인, 해소 작업에는 구분되는 컨트롤과 의도적인 길게 누르기 동작을 사용하세요.",
            "bullet3": "하드웨어에 의존하기 전에 오프라인, 재연결, 중복 누름, 사용할 수 없는 서비스 동작을 확인하세요.",
            "bullet4": "하드웨어 성공 표시는 단순한 로컬 버튼 누름이 아니라 백엔드 결과를 반영해야 합니다.",
            "example": "벽의 비상 버튼은 SOS 의도를 제출합니다. RUBISE가 사건을 만들고 관리되는 패널 경로를 통해 수락 또는 거부 결과를 반환합니다."
          },
          "events": {
            "title": "12. Home Assistant 이벤트",
            "body": "고급 자동화는 PIN이나 자격 증명 비밀 정보를 받지 않고 정리된 수명 주기 이벤트를 수신할 수 있습니다.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "자동화는 이벤트가 사람에게 검토되었다고 가정해서는 안 됩니다. 명시적인 조건을 추가하고, 루프를 피하고, 확인됨과 해소됨의 구분을 유지하세요."
          },
          "uses": {
            "title": "13. 권장 사용",
            "body": "지속되는 사건과 의도적인 대응 경로가 가치 있는 상황에서만 긴급 프로필을 사용하세요.",
            "bullet1": "고유한 강요 PIN과 신뢰하는 비공개 수신자를 통한 은밀한 강제 해제 보고.",
            "bullet2": "눈에 보이는 SOS 사건을 만드는 의도적인 비상 버튼.",
            "bullet3": "일반 경보 발령이 적절하지 않을 때 사건만 기록을 사용하는 의료 또는 도움 요청 버튼.",
            "bullet4": "경보 발령으로 사이렌과 일반 경보를 의도적으로 발령하는 긴급 입력.",
            "bullet5": "승인된 대응자를 위한 명시적인 확인 및 해소 컨트롤이 있는 관리되는 벽 패널."
          },
          "unsafeUses": {
            "title": "14. 피해야 할 안전하지 않은 사용",
            "body": "긴급 동작을 일상적이거나, 잡음이 많거나, 모호한 컨트롤에 연결해서는 안 됩니다.",
            "bullet1": "통제된 테스트 외에는 추측하기 쉬운 기본 PIN을 사용하지 마세요.",
            "bullet2": "은밀한 강요 알림을 신뢰할 수 없거나, 공유되거나, 눈에 띄게 표시되는 기기로 보내지 마세요.",
            "bullet3": "강력한 필터링과 분명한 이유 없이 일반 움직임 센서를 비상 입력으로 사용하지 마세요.",
            "bullet4": "한 번의 실수로 누른 탭이 긴급 상황을 만들지 않도록 의도적인 길게 누르기나 보호된 하드웨어를 사용하세요.",
            "bullet5": "확인이 위험을 해결한다거나 알림이 수락되었다는 것이 사람이 보았다는 증거라고 가정하지 마세요.",
            "bullet6": "검증된 안전 절차 없이 사건을 자동으로 해소하는 Home Assistant 자동화를 만들지 마세요."
          },
          "setup": {
            "title": "15. 전체 설정 튜토리얼",
            "body": "알림 전달에서 안쪽으로 긴급 워크플로를 구축하고, 영향을 받는 모든 사람이 테스트임을 아는 상태에서 각 계층을 테스트하세요.",
            "bullet1": "신뢰하는 알림 기기, 그룹, 언어, 전달 동작을 추가하고 테스트하세요.",
            "bullet2": "SOS / 강요를 사용 설정하고 강요와 SOS에 각각 별도의 기본 동작을 선택하세요.",
            "bullet3": "사용할 계획인 모든 긴급 PIN을 변경하고, 사용하지 않는 PIN 유형은 사용 안 함으로 두세요.",
            "bullet4": "반복과 에스컬레이션 중지 정책을 선택하고 대상을 확인하세요.",
            "bullet5": "사건 제어 및 관리자 해소 정책을 신중하게 설정하세요.",
            "bullet6": "전용 긴급 소스를 추가하고 긴급 전용과 경보 센서로도 사용 중 하나를 결정하세요.",
            "bullet7": "필요하면 스마트 경보 카드의 표시 여부, 컨트롤, 길게 누르기, 숨겨진 제스처를 설정하세요.",
            "bullet8": "비밀 정보를 포함하지 않고 ESPHome 또는 하드웨어 의도를 설정하고 검증하세요.",
            "bullet9": "전달 테스트를 보낸 다음, 표시된 테스트 사건 하나를 만들고, 확인하고, 해소하세요.",
            "bullet10": "워크플로가 준비되었다고 선언하기 전에 알림 기록, 경보 기록, 설정 감사 로그를 검토하세요.",
            "warning": "테스트 전에 모든 수신자에게 알리세요. 큰 소리 비상과 경보 발령은 실제 가구 반응을 작동시킬 수 있습니다."
          },
          "testing": {
            "title": "16. 안전한 테스트 튜토리얼",
            "body": "눈에 보이는 비상이나 일반 경보 발령을 테스트하기 전에 알림과 사건만 기록부터 시작하세요.",
            "bullet1": "경보가 해제됨 상태이고 믿을 수 있는 관리자 자격 증명을 사용할 수 있는지 확인하세요.",
            "bullet2": "패널의 전달 테스트를 사용하고 의도한 각 기기를 알림 기록에서 확인하세요.",
            "bullet3": "사건만 기록 테스트를 만들고, 활성을 확인하고, 사건을 확인한 다음, 확인됨을 확인하고, 해소하세요.",
            "bullet4": "짧고 안전한 간격으로 확인될 때까지 반복과 해소될 때까지 반복을 테스트한 다음 의도한 간격으로 되돌리세요.",
            "bullet5": "하드웨어나 카드 소스를 한 번에 하나씩 테스트하고 프로필, 동작, 소스 레이블, 사건 표시 여부를 확인하세요.",
            "bullet6": "그런 다음에야 사이렌과 반응을 통제한 상태에서 무음 강요, 큰 소리 비상 또는 경보 발령을 테스트하세요.",
            "warning": "예고 없이 강요나 비상 테스트를 하지 마세요. 긴급 수신자가 사건이 실제인 것처럼 대응할 수 있습니다."
          },
          "edgeCases": {
            "title": "17. 예외 상황",
            "body": "설정, 식별 정보, 상태 또는 전달이 불완전하면 긴급 처리는 보수적으로 유지됩니다.",
            "bullet1": "확인하면 알림은 멈출 수 있지만 사건은 해결되지 않은 상태로 남습니다.",
            "bullet2": "확인 시 중지 옵션이 켜져 있지 않으면 확인 후에도 에스컬레이션이 계속될 수 있습니다.",
            "bullet3": "알림 서비스 실패는 사건을 지우거나 해소하지 않습니다.",
            "bullet4": "경보 발령은 긴급 알림과 일반 경보 발령 알림 스트림을 모두 만들 수 있습니다.",
            "bullet5": "신중한 강요 사건은 명시적으로 켜지 않으면 카드에서 숨겨지지만 백엔드에서는 계속 활성 상태입니다.",
            "bullet6": "사용 안 함인 사건 제어 PIN으로는 일반 키패드에서 확인하거나 해소할 수 없습니다.",
            "bullet7": "일반 잠금 중의 사건 제어 접근은 별도로 사용 설정하지 않으면 거부됩니다.",
            "bullet8": "최근 UI 항목을 지워도 감사 기록이나 경보 기록의 증거는 삭제되지 않습니다.",
            "bullet9": "중복되거나 반복된 활성화는 관련 없는 동작을 승인하지 않고 활성 긴급 맥락을 업데이트합니다.",
            "bullet10": "설정 잠금은 설정 변경을 보호하지만 실행 시점의 긴급 승인을 대체하지는 않습니다."
          },
          "troubleshooting": {
            "title": "18. 문제 해결",
            "body": "전역 사용 설정, 소스 또는 PIN, 선택한 동작, 활성 사건, 대상 확인, 기기별 전달, 사건 제어 승인 순서로 워크플로를 추적하세요.",
            "bullet1": "사건 없음: SOS / 강요, PIN 또는 소스, 해당 프로필이 사용 설정되어 있는지 확인하세요.",
            "bullet2": "사건은 있지만 휴대폰 메시지가 없음: 설정된 대상, 알림 기기, 알림 기록을 확인하세요.",
            "bullet3": "카드에 강요가 보이지 않음: 신중한 사건은 기본적으로 숨겨져 있으니 카드 표시 설정을 안전하게 검토하세요.",
            "bullet4": "확인 또는 해소가 없음: 카드 표시 여부와 백엔드 can_acknowledge 및 can_clear 정책을 확인하세요.",
            "bullet5": "관리자 PIN을 요청함: 해소는 기본적으로 관리자가 보호합니다.",
            "bullet6": "확인 후에도 반복이 계속됨: 반복이 해소될 때까지로 설정되어 있거나 확인 시 중지가 꺼져 있을 수 있습니다.",
            "bullet7": "에스컬레이션 이벤트가 없음: 에스컬레이션이 사용 설정되어 있고, 지연이 경과했고, 사건이 해결되지 않은 상태로 남았고, 이벤트 발생이 사용 설정되어 있는지 확인하세요.",
            "bullet8": "하드웨어 누름이 거부됨: 관리되는 패널 결과와 백엔드 로그를 확인하세요. 로컬 LED만 믿지 마세요."
          },
          "security": {
            "title": "19. 보안 및 개인정보 경계",
            "body": "RUBISE는 긴급 승인과 사건 상태를 백엔드에 유지합니다. 이 가이드와 실시간 요약은 읽기 전용이며 설정된 PIN, 원시 태그, 자격 증명 별칭, 동작 토큰, 알림 자격 증명을 절대 표시하지 않습니다.",
            "bullet1": "PIN은 보호된 백엔드 경로를 통해 검증되며 패널로 반환되지 않습니다.",
            "bullet2": "알림과 이벤트에는 원시 자격 증명이 아닌 정리된 맥락이 담깁니다.",
            "bullet3": "사건 및 감사 기록은 비밀 정보를 노출하지 않고 가능한 경우 안전한 행위자와 소스를 식별합니다.",
            "bullet4": "긴급 설정, 실시간 사건 세부 정보, 전달 대상에는 권한이 있는 설정 사용자만 접근해야 합니다.",
            "bullet5": "백업, 진단, MQTT, ESPHome, 자동화 출력은 가구 밖으로 공유하기 전에 검토하세요.",
            "warning": "SOS / 강요는 현지 안전 보조 수단이며 모니터링되는 긴급 서비스가 아닙니다. 사용하는 지역에서 실제 도움을 어떻게 요청할지 확인하세요."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "모드 열기",
          "sensors": "센서 열기",
          "alarmHistory": "경보 기록 열기",
          "alarmScheduler": "경보 스케줄러 열기",
          "alarmReactions": "경보 반응 열기",
          "actionSchedules": "동작 스케줄 열기",
          "smartArm": "스마트 경비 트리거 열기",
          "vacationSchedules": "휴가 스케줄 열기",
          "notificationHistory": "알림 기록 열기",
          "phoneDeparture": "휴대폰 이탈 설정 열기",
          "tags": "태그 열기"
        },
        "title": "레시피 도움말",
        "snapshot": {
          "current": "현재 보기",
          "reactions": "사용 중인 반응",
          "alarmSchedules": "사용 중인 경보 스케줄",
          "smartArm": "사용 중인 스마트 경비 규칙",
          "actionSchedules": "사용 중인 동작 스케줄",
          "vacationSchedules": "사용 중인 휴가 스케줄"
        },
        "sections": {
          "edgeCases": {
            "title": "15. 예외 상황",
            "bullet3": "재시작해도 놓친 시간 콜백은 다시 실행되지 않습니다.",
            "bullet1": "삭제되었거나 사용할 수 없는 엔티티는 추측하지 않고 동작을 차단하거나 실패시킵니다.",
            "bullet2": "겹치는 스케줄은 모드 제한이나 시간이 막지 않는 한 모두 실행될 수 있습니다.",
            "bullet5": "중복 콜백은 가능한 경우 보호되지만 독립적인 레시피는 계속 독립적입니다.",
            "body": "실행 시점의 확인은 설정이나 Home Assistant 상태가 예기치 않게 바뀔 때 의도적으로 보수적입니다.",
            "bullet4": "전역 경비 보호 장치는 현재 경보 상태가 해제됨이 아니면 모든 경비 설정 요청을 거부합니다."
          },
          "overview": {
            "title": "1. 레시피가 하는 일",
            "bullet3": "경보 반응은 선택한 경보 수명 주기 상태가 되면 동작을 실행합니다.",
            "bullet1": "경보 스케줄러는 설정된 시간에 경비 설정 또는 선택적인 해제 동작을 요청합니다.",
            "bullet4": "동작 및 휴가 스케줄은 등록된 Home Assistant 동작이나 안전한 호환성 이벤트를 실행합니다.",
            "bullet2": "스마트 경비 트리거는 센서나 재실 규칙이 안전장치를 통과한 후 경비 설정을 요청합니다.",
            "body": "레시피는 루틴마다 별도의 Home Assistant 자동화를 만들 필요 없이 일반적인 경보 중심 오케스트레이션을 제공합니다."
          },
          "alarmScheduler": {
            "title": "5. 경보 스케줄러",
            "warning": "경보 스케줄러 항목을 테스트하면 실제 경보를 경비 설정하거나 해제할 수 있습니다.",
            "bullet2": "스케줄 해제는 보안을 낮추므로 의도적으로 선택해야만 사용할 수 있습니다.",
            "bullet3": "일반 모드 가용성, 센서 확인, 승인, 현재 상태 보호 장치는 계속 적용됩니다.",
            "bullet1": "이름, 사용 상태, 동작, 시간, 요일, PIN 정책, 쿨다운, 선택적인 성공 동작이 각 항목을 정의합니다.",
            "body": "경보 스케줄러는 재택, 외출, 야간, 휴가, 사용자 지정 우회 경비 설정 또는 명시적으로 허용된 해제 요청을 일반 경보 파이프라인으로 보냅니다."
          },
          "alarmReactions": {
            "title": "8. 경보 반응",
            "bullet2": "동작은 공유 동작 실행기를 통해 순서대로 실행됩니다.",
            "bullet1": "레이블은 루틴을 설명하고, 선택한 상태 칩이 실행 시점을 정의합니다.",
            "warning": "반응 동작이 선택한 다른 수명 주기 이벤트를 만들 수 있다면 루프를 방지하세요.",
            "bullet3": "반응은 설정된 동작이 경보 서비스를 명시적으로 호출하지 않는 한 경보 상태를 직접 바꾸지 않습니다.",
            "body": "경보 반응은 경보가 경비 중, 해제됨, 경보 발령, 대기 중 또는 설정된 SOS 상태 등 선택한 수명 주기 상태로 들어가면 동작 목록을 실행합니다."
          },
          "actionSchedules": {
            "title": "9. 동작 스케줄",
            "bullet2": "야간 종료 동작은 다음 날 실행됩니다.",
            "warning": "테스트는 설정된 동작을 실제 Home Assistant 대상에 실행합니다.",
            "bullet3": "설정된 종료 동작만 실행되며, RUBISE는 모든 서비스 호출을 되돌리는 방법을 추측하지 않습니다.",
            "bullet1": "이름, 사용 상태, 요일, 시작 및 종료 시간, 선택적인 경보 모드 제한이 대상 여부를 제어합니다.",
            "body": "동작 스케줄은 정해진 시간에 시작 동작 목록을 실행하며 시간 범위가 끝날 때 종료 동작을 실행할 수 있습니다."
          },
          "troubleshooting": {
            "title": "17. 문제 해결",
            "bullet5": "중복 동작: 겹치는 레시피와 Home Assistant 자동화를 찾아보세요.",
            "bullet1": "다음 실행 없음: 사용 상태, 요일, 시간, 스케줄러 상태를 확인하세요.",
            "bullet4": "현지 시간이 잘못됨: Home Assistant 시간대와 패널 시계 표시 설정을 확인하세요.",
            "bullet3": "동작 실패: 대상이 아직 존재하고 서비스 또는 이벤트 데이터가 올바른지 확인하세요.",
            "bullet2": "경비 설정이 차단됨: 현재 경보 상태, 모드 가용성, PIN 정책, 센서, 조건을 확인하세요.",
            "body": "레시피가 실행되지 않으면 저장된 사용 설정, 스케줄 또는 트리거, 실행 시점 안전장치, 대상 확인, 마지막 결과 순서로 추적하세요."
          },
          "scheduleConcepts": {
            "title": "4. 스케줄 개념",
            "bullet3": "모드 제한은 실행 시점에 확인합니다.",
            "bullet1": "사용 설정과 요일 설정이 모두 실행을 허용해야 합니다.",
            "warning": "무인 스케줄에 의존하기 전에 Home Assistant 시간대를 확인하세요.",
            "bullet4": "재시작이나 정전 중에 놓친 실행은 자동으로 다시 실행되지 않습니다.",
            "bullet2": "야간 범위는 선택한 요일에 시작하여 다음 날 아침에 끝납니다.",
            "body": "스케줄은 Home Assistant 현지 시간을 사용합니다. 패널이 12시간제 시계를 표시하더라도 저장된 시간은 24시간 형식을 유지합니다."
          },
          "smartArm": {
            "title": "6. 스마트 경비 트리거",
            "bullet2": "스마트 경비는 경비 설정 전용이며 절대 해제하지 않습니다.",
            "bullet1": "템플릿은 출발점일 뿐이니 생성된 모든 필드를 검토하세요.",
            "bullet3": "규칙이 더 이상 조건에 맞지 않으면 대기 중인 지연이 취소됩니다.",
            "warning": "자주 깜박이거나 실수로 작동하는 센서가 아니라 안정적이고 의도한 소스를 사용하세요.",
            "bullet4": "테스트 평가기는 모의 실행이며 규칙이 경비 설정을 요청하는지 보고합니다.",
            "body": "스마트 경비는 설정된 관리 센서를 관찰하고, 트리거, 지연, 스케줄, PIN 정책, 조건, 쿨다운을 통과하면 경비 모드 하나를 요청할 수 있습니다."
          },
          "vacationSchedules": {
            "title": "10. 휴가 스케줄",
            "bullet3": "시작 및 종료 동작은 야간 시간대에서도 명시적으로 유지됩니다.",
            "warning": "임시 재정의가 더 이상 필요하지 않으면 수동 켜기를 끄거나 지우세요.",
            "bullet2": "루틴이 다른 경보 모드에서 실행되지 않아야 할 때는 휴가 모드만 필수로 지정할 수 있습니다.",
            "bullet1": "수동 켜기는 의도적인 재정의이며 계산된 스케줄 시간대와는 별개입니다.",
            "body": "휴가 스케줄은 선택한 날짜와 시간에만 실행되어야 하는 루틴을 위한 날짜 기반의 반복 시간대를 제공합니다."
          },
          "examples": {
            "title": "13. 실용적인 예시",
            "bullet1": "경보 스케줄러 항목으로 평일 저녁마다 외출 경비 설정.",
            "bullet2": "스마트 경비를 사용하여 안정적인 최종 퇴실 센서가 닫힌 후 외출 경비 설정 요청.",
            "bullet4": "동작 스케줄을 사용하여 일몰 무렵의 정해진 시간에 조명 장면 실행.",
            "bullet3": "경보 반응을 사용하여 경보가 발령되면 선택한 조명 켜기.",
            "bullet5": "휴가 스케줄을 사용하여 휴가 모드가 활성인 동안 사람이 있는 것처럼 보이는 루틴 실행.",
            "body": "좁은 루틴 하나로 시작하여 확인한 다음에만 조건이나 수신자를 더 추가하세요."
          },
          "statusResults": {
            "title": "12. 상태 및 결과",
            "bullet1": "사용 안 함은 저장된 규칙이 남아 있지만 실행할 수 없다는 뜻입니다.",
            "bullet2": "차단됨 또는 건너뜀은 요청한 동작이 적용되지 않은 이유를 설명합니다.",
            "bullet4": "관련된 수명 주기 및 전달 증거는 경보 기록과 알림 기록을 사용하세요.",
            "bullet3": "동작 결과가 성공이라는 것은 설정된 파이프라인이 요청을 수락했다는 뜻입니다. 최종 상태는 대상의 Home Assistant 상태에서 확인하세요.",
            "body": "레시피 행은 저장된 사용 설정과 다음 실행, 마지막 실행, 마지막 결과, 대기 중인 지연, 준비됨, 차단됨, 건너뜀 또는 사용 안 함 같은 실행 시점 정보를 표시합니다."
          },
          "safeTesting": {
            "title": "16. 안전한 테스트 워크플로",
            "bullet2": "가능하면 모의 실행 테스트를 사용하고 모든 차단 사유를 읽으세요.",
            "bullet1": "필드와 대상을 확인하는 동안에는 레시피를 사용 안 함으로 두세요.",
            "bullet4": "야간 타이밍, 시간대, 모드 제한, 재시작 동작을 확인하세요.",
            "bullet5": "결과와 기록을 이해할 수 있게 된 후에만 최종 레시피를 사용 설정하세요.",
            "bullet3": "실제 동작 테스트에는 무해한 대상을 선택하고 Home Assistant 상태와 로그를 지켜보세요.",
            "body": "무인 실행을 사용 설정하기 전에 관찰할 수 있는 대상 하나로 통제된 시간대에 새 루틴을 테스트하세요."
          },
          "actions": {
            "title": "3. 동작 유형 및 안전",
            "bullet1": "RUBISE가 명확하게 검증하고 설명할 수 있으므로 등록된 대상을 선호하세요.",
            "bullet2": "수동 엔티티 ID는 목록에 없는 대상용이며 Home Assistant와 정확히 일치해야 합니다.",
            "warning": "수동 동작 테스트는 실제 기기를 전환하거나, 스크립트를 실행하거나, 실제 이벤트를 내보낼 수 있습니다.",
            "bullet3": "사용자 지정 이벤트 데이터는 올바른 JSON이어야 하며 PIN, 토큰, 자격 증명을 포함해서는 안 됩니다.",
            "body": "레시피 동작은 등록된 Home Assistant 대상을 제어하거나, 지원되는 서비스를 호출하거나, 장면이나 스크립트를 활성화하거나, 사용자 지정 이벤트를 내보낼 수 있습니다."
          },
          "phoneDeparture": {
            "title": "7. 휴대폰 이탈 경비",
            "bullet3": "실시간 지도는 진단용일 뿐이며 경보를 경비 설정할 수 있는지 결정하지 않습니다.",
            "bullet2": "알림 라우팅, 최신성, 집 구역 준비 상태, 경비 금지 조건을 통과해야 합니다.",
            "warning": "Companion 위치 새로고침은 최선을 다하는 방식입니다. 오래되었거나 사용할 수 없는 재실 데이터는 안전하게 차단됩니다.",
            "body": "휴대폰 이탈 프로필은 Home Assistant person 또는 device-tracker 상태를 재택과 외출 전환의 기준으로 사용합니다.",
            "bullet1": "프로필은 모니터링하거나, 빠른 경비 확인 메시지를 보내거나, 유예 시간 후 자동 경비 설정을 요청할 수 있습니다.",
            "bullet4": "휴대폰 이탈은 절대 해제하지 않으며 이미 경비 중, 대기 중, 경비 설정 중, 경보 발령 중, 알 수 없음 또는 사용할 수 없음 상태인 경보는 바꿀 수 없습니다."
          },
          "haAutomations": {
            "title": "2. 레시피와 Home Assistant 자동화",
            "bullet1": "표시된 필드가 루틴 전체를 설명할 때 레시피를 사용하세요.",
            "warning": "중복 실행이 의도된 것이 아니라면 같은 루틴을 두 시스템에서 모두 실행하지 마세요.",
            "body": "레시피는 일반적인 경보 루틴을 위해 유지 관리되는 바로 가기입니다. Home Assistant 자동화를 대체하지 않습니다.",
            "bullet2": "복잡한 분기, 템플릿, 숫자 임계값, 재시도, 긴 동작 체인 또는 여기에 없는 통합에는 Home Assistant 자동화를 사용하세요."
          },
          "tests": {
            "title": "11. 테스트 및 수동 실행 동작",
            "body": "테스트는 모든 레시피 영역에서 같은 의미가 아닙니다.",
            "bullet2": "경보 스케줄러 테스트는 일반 경보 파이프라인을 따르며 경보 상태를 바꿀 수 있습니다.",
            "bullet3": "경보 반응, 동작 스케줄, 휴가 스케줄 테스트는 설정된 실제 동작을 실행합니다.",
            "bullet1": "스마트 경비 규칙 테스트와 휴대폰 이탈 준비 상태 또는 시뮬레이션은 모의 실행이며 경비를 설정하지 않습니다.",
            "warning": "테스트하기 전에 모든 대상을 확인하고 사이렌, 잠금, 문, 조명, 가구 구성원이 준비되었는지 확인하세요."
          },
          "limits": {
            "title": "18. 한계 및 고급 안내",
            "bullet2": "중단 시간 후에 놓친 스케줄을 다시 실행하지 않습니다.",
            "bullet4": "고급 로직은 Home Assistant 자동화로 옮기고 각 루틴에 명확한 소유자를 하나 두세요.",
            "body": "레시피는 범용 자동화 언어보다 눈에 보이고 예측 가능한 루틴을 우선합니다.",
            "bullet1": "임의의 템플릿, 루프, 분기 그래프, 보장된 재시도는 제공하지 않습니다.",
            "bullet3": "소유권을 추측하거나, 동작을 되돌리거나, 경보 승인과 안전 확인을 우회하지 않습니다."
          },
          "connections": {
            "title": "14. RUBISE의 다른 부분과의 연결",
            "bullet1": "모드 레이블과 가용성은 모드에서 가져옵니다.",
            "bullet2": "스마트 경비 소스는 관리 센서와 그 현재 상태에서 가져옵니다.",
            "bullet3": "휴대폰 이탈 결과와 확인 메시지는 설정된 알림 기기와 그룹을 사용합니다.",
            "bullet4": "경보 기록은 상태 전환을 설명하고, 알림 기록은 전송 시도와 수신 확인을 설명합니다.",
            "body": "레시피는 기존 모드, 센서, 사용자, 알림, 동작 대상, 기록, 표준 경보 파이프라인을 재사용합니다."
          },
          "tags": {
            "title": "19. 태그",
            "body": "태그는 스티커 또는 인쇄한 코드입니다. 누군가 휴대전화나 알람 패널로 스캔하면 경비를 설정하거나 해제하거나 동작을 실행합니다.",
            "bullet1": "태그로는 누가 스캔했는지 증명할 수 없습니다. 경비 설정과 경비 해제에는 여전히 PIN, 개인 태그 또는 본인의 휴대전화가 필요합니다.",
            "bullet2": "알람 패널에서 누구나 동작을 실행할 수 있는지, 아니면 패널이 먼저 누구인지 물을지 태그마다 선택하세요.",
            "bullet3": "알람이 요청을 거부하면 태그의 다른 동작도 실행되지 않습니다.",
            "bullet4": "태그를 잃어버리면 여기에서 교체하세요. 저장하면 이전 스티커나 라벨은 작동하지 않습니다.",
            "warning": "인쇄된 코드를 본 사람은 누구나 복사할 수 있습니다. 자물쇠, 차고 문, 대문에는 패널이 누구인지 묻도록 하세요."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "경보 스케줄러",
          "reactions": "경보 반응",
          "action_schedules": "동작 스케줄",
          "smart_arm": "스마트 경비 트리거",
          "vacation_schedules": "휴가 스케줄",
          "tags": "태그"
        },
        "openAria": "레시피 도움말 열기",
        "intro": "RUBISE의 경보 중심 스케줄과 동작을 이해하고, 알맞은 도구를 선택하고, 예상치 못한 일 없이 변경 사항을 테스트합니다.",
        "safetyNote": "일부 레시피 테스트는 실제 동작을 실행하며 경보 스케줄러 테스트는 경보 상태를 바꿀 수 있습니다. 테스트를 사용하기 전에 테스트 섹션을 읽으세요."
      },
      "devices": {
        "related": {
          "mqtt": "MQTT 관리자 열기",
          "rfBridge": "RF Bridge 열기",
          "sensors": "센서 열기",
          "recipes": "레시피 열기",
          "esphome": "ESPHome 관리자 열기",
          "alarmSensors": "경보 센서 열기",
          "alarmActions": "경보 동작 열기",
          "eventSources": "이벤트 소스 열기",
          "sensorAlerts": "센서 알림 열기",
          "notifications": "알림 열기",
          "notificationDevices": "알림 기기 열기"
        },
        "title": "기기 도움말",
        "snapshotTabs": {
          "inputs": "경보 센서",
          "outputs": "경보 동작",
          "events": "이벤트 소스",
          "mobile": "알림 기기"
        },
        "sections": {
          "edgeCases": {
            "title": "13. 예외 상황",
            "bullet3": "중복 소스: 물리 센서 하나에 바인딩이 둘이면 활동이 반복될 수 있습니다.",
            "bullet5": "사용자 지정 이벤트 스키마 변경: 경보 결과를 사용 설정하기 전에 필드 매핑을 업데이트하고 다시 테스트하세요.",
            "warning": "Home Assistant 엔티티를 삭제해도 관리되는 센서나 동작 대상에 대한 RUBISE 참조가 모두 자동으로 제거되지는 않습니다.",
            "bullet4": "복원된 엔티티: 내부 미러를 외부 소스로 오인하지 않도록 다시 연결하기 전에 소스 소유권을 확인하세요.",
            "bullet2": "제거된 기기: 레시피, 구역 또는 규칙이 더 이상 참조하지 않는지 확인한 후 관리되는 RUBISE 레코드를 사용 중지하거나 삭제하세요.",
            "bullet1": "이름이 바뀐 엔티티: 바인딩을 업데이트하거나 다시 만드세요. 이전 엔티티 ID가 저장된 모든 레코드에서 자동으로 새 ID가 되지는 않습니다.",
            "body": "엔티티 레지스트리와 물리 통합은 시간이 지나며 바뀝니다. RUBISE는 저장된 설정을 유지하므로 오래된 참조는 직접 검토해야 합니다."
          },
          "alarmSensors": {
            "title": "4. 경보 센서",
            "bullet1": "새 센서 만들기는 엔티티에 새로운 관리 센서 ID와 표시 이름을 지정합니다.",
            "bullet3": "엔티티 이름만이 아니라 물리적 동작을 기준으로 센서 유형을 선택하세요.",
            "bullet5": "연결한 후에는 센서에서 사용 상태, 바인딩, 소스 소유권을 확인하세요.",
            "bullet4": "경비된 경보를 발령하지 않고 활동이 센서 알림을 지원하게 하려면 알림 전용을 사용하세요.",
            "example": "binary_sensor.front_door의 경우 문 센서를 만들고, 출입구에 지정한 다음, 경보가 해제된 상태에서 닫힘에서 열림으로의 전환을 테스트하세요.",
            "bullet2": "기존 센서에 연결은 같은 물리 소스를 이미 나타내는 관리 레코드에 엔티티를 연결합니다.",
            "warning": "중복 이벤트를 의도적으로 처리하지 않는 한 같은 물리 접점을 여러 실시간 소스로 연결하지 마세요.",
            "body": "외부 binary_sensor를 연결하면 ha_entity_state 바인딩이 있는 관리되는 RUBISE 센서가 만들어지거나 연결됩니다. 바인딩은 Home Assistant 상태 변경을 구역, 모드, 기록, 센서 알림을 위한 정규화된 활동으로 변환합니다."
          },
          "alarmActions": {
            "title": "5. 경보 동작",
            "bullet1": "조명과 스위치는 보통 켜기, 끄기, 전환을 지원합니다.",
            "bullet4": "잠금 해제와 사이렌 동작은 위험으로 표시되며 확인이 필요할 수 있습니다.",
            "bullet3": "사이렌은 톤, 지속 시간, 볼륨을 제공할 수 있으며, 사이렌을 활성화하는 것은 영향이 큰 실제 테스트입니다.",
            "example": "복도 조명을 등록한 다음 레시피의 경보 반응을 사용해 경보 발령 시에만 켜지게 하세요.",
            "warning": "테스트 동작은 실제 Home Assistant 서비스를 호출할 수 있습니다. 테스트하기 전에 거주자에게 알리고 무해한 상태를 선택하세요.",
            "bullet5": "수동 서비스 대체는 고급 기능이며 테스트할 수 없을 수 있고, 정확한 도메인, 서비스, 엔티티 ID를 사용해야 합니다.",
            "bullet2": "지원되는 경우 스크립트는 실행되고, 장면은 활성화되고, 버튼은 눌리고, 잠금은 잠기거나 열리고, 덮개는 열리거나 닫히거나 멈춥니다.",
            "body": "경보 동작은 경보 이벤트나 스케줄 후에 레시피가 제어할 수 있는 대상을 등록합니다. 기능 감지는 각 대상을 Home Assistant 도메인과 기능 플래그가 지원하는 동작으로 제한합니다."
          },
          "eventSources": {
            "title": "6. 이벤트 소스",
            "example": "event.doorbell을 관리되는 초인종 센서에 매핑하고 누름 이벤트 유형만 허용하세요.",
            "bullet1": "각 소스를 기존 관리 센서에 연결하거나 이름이 분명한 대상 센서를 만드세요.",
            "bullet4": "비활성 매핑은 소스가 제공하는 경우 별도의 정규화된 비활성 이벤트를 만들 수 있습니다.",
            "bullet3": "버스 이벤트에는 매핑된 센서 ID가 필요하며, 누락되었거나 알 수 없는 대상은 안전하게 버려집니다.",
            "bullet2": "이벤트 엔티티에서 일부 누름이나 제스처만 인정되어야 한다면 허용할 이벤트 유형을 선택하세요.",
            "warning": "이벤트 페이로드 레이아웃은 소스 통합에 속하며 바뀔 수 있습니다. 해당 통합을 업데이트한 후 테스트하세요.",
            "body2": "수동 외부 이벤트 소스는 정확한 Home Assistant 버스 이벤트 이름 하나를 수신하고, 선택한 페이로드 필드를 센서 ID, 이름, 유형, 상태, 타임스탬프에 매핑합니다.",
            "body": "Home Assistant 이벤트 엔티티는 버튼 누름이나 초인종 이벤트 같은 일회성 발생을 나타냅니다. RUBISE는 타임스탬프 변경을 감지하며, 정규화된 센서 활동을 만들기 전에 event_type 속성을 선택적으로 필터링할 수 있습니다."
          },
          "troubleshooting": {
            "title": "15. 문제 해결",
            "bullet7": "오래된 보기: 동기화 상태를 확인하고 표시되는 저장되지 않은 변경 사항이나 충돌을 해결하세요.",
            "bullet3": "입력이 비활성: 엔티티의 상태가 바뀌고 관리 센서와 바인딩이 사용 설정되어 있는지 확인하세요.",
            "bullet2": "잘못된 소스 그룹: 센서 또는 해당 소스 관리자에서 관리 센서의 출처와 바인딩을 확인하세요.",
            "bullet5": "이벤트가 무시됨: 정확한 이벤트 이름, 이벤트 유형 필터, 센서 ID 매핑, 페이로드 필드를 확인하세요.",
            "bullet4": "동작을 사용할 수 없음: 기능 레지스트리, 기능 플래그, 엔티티 가용성, 정확한 서비스를 확인하세요.",
            "body": "소유 통합에서 Home Assistant 상태, RUBISE 검색, 저장된 바인딩, 정책, 최종 동작까지 흐름을 따라가세요.",
            "bullet1": "엔티티가 없음: 새로고침하고, Home Assistant에 존재하는지 확인하고, 해당 검색 보기에서 도메인을 지원하는지 확인하세요.",
            "bullet6": "알림이 없음: 알림에서 최종 기기를 테스트하고 알림 기록에서 수락됨, 실패 또는 건너뜀을 확인하세요."
          },
          "overview": {
            "title": "1. 기기가 하는 일",
            "bullet2": "경보 동작은 레시피에서 제어할 수 있는 Home Assistant 엔티티를 등록합니다.",
            "bullet1": "경보 센서는 활동 입력을 관리되는 센서 파이프라인에 연결합니다.",
            "bullet3": "이벤트 소스는 일회성 Home Assistant 이벤트를 관리되는 센서 활동으로 변환합니다.",
            "bullet4": "알림 기기는 모바일 notify 서비스, 수동 notify 서비스 또는 사용자 지정 Home Assistant 이벤트 대상을 등록합니다.",
            "example": "문 접점은 여기서 검색되어 경보 센서로 연결되고, 구역에 지정된 다음, 사용 중인 경비 모드에서 평가될 수 있습니다.",
            "body": "기기는 Home Assistant에 이미 있는 호환 엔티티를 검색하고 RUBISE에 연결하도록 돕습니다. 물리 기기를 소유한 통합을 대체하지는 않습니다.",
            "body2": "온보딩 후에는 경보 센서 레코드는 센서에서, 동작은 레시피에서, 알림 라우팅은 알림에서, 소스별 하드웨어는 MQTT 관리자, RF Bridge 또는 ESPHome 관리자에서 관리하세요."
          },
          "notificationDevices": {
            "title": "7. 알림 기기",
            "bullet3": "Notify 엔티티 대상은 지원되는 notify 동작 경로를 통해 검색된 notify.* 엔티티를 호출합니다. 개별 서비스 대신 엔티티를 노출하는 통합에 유용합니다.",
            "bullet5": "이벤트 출력은 자동화와 외부 브리지를 위해 제한된 범위의 버전이 있는 봉투와 함께 설정된 Home Assistant 이벤트를 발생시키며 푸시 기기가 아닙니다.",
            "warning": "Home Assistant가 notify 서비스 호출을 수락했다는 것은 휴대폰에 표시되었거나 사람이 메시지를 읽었다는 증거가 아닙니다. 다른 대상 유형도 마찬가지로, 수락은 Home Assistant가 서비스, 동작 또는 이벤트 요청을 수락했음을 확인할 뿐입니다.",
            "bullet1": "모바일 앱 대상은 notify.mobile_app_* 서비스를 사용하며 동작, 플랫폼 전달 동작, Companion 수신 이벤트를 지원할 수 있습니다.",
            "bullet4": "레거시 notify 서비스 대상은 notify 엔티티로 표현할 수 없는 설치된 notify 서비스와의 호환성을 유지합니다.",
            "bullet2": "HTML5 브라우저 푸시 대상은 Home Assistant HTML5 notify 서비스를 사용합니다. 브라우저와 권한 상태가 전달에 영향을 주며, Companion 전용 수신 확인과 모바일 동작은 사용할 수 없습니다.",
            "example": "여기서 Companion 휴대폰, HTML5 브라우저 대상 또는 notify 엔티티를 검색하고 대상을 설정하고 테스트하세요. 그룹, 이벤트 경로, 템플릿 또는 기록이 필요할 때만 알림을 여세요.",
            "body": "알림 기기는 하나의 공유 RUBISE 모델로 전달 대상을 등록합니다. 지원되는 대상에는 Companion App 모바일 앱 서비스, HTML5 브라우저 푸시, notify 엔티티, 레거시 notify 서비스, Home Assistant 이벤트 출력이 있습니다. 등록해도 모든 알림 규칙에 대상이 자동으로 추가되지는 않습니다.",
            "bullet8": "경보, SOS 또는 센서 알림 라우팅에 의존하기 전에 대상의 테스트 워크플로를 사용하고 전송 방식, 유효 정책, 수신 확인 결과를 확인하세요.",
            "bullet7": "각 대상은 여기서 설정하세요. 사용 설정, 언어, 기본 및 심각도 동작, 볼륨 재정의, 수신 확인, 에스컬레이션, 플랫폼 진단은 모두 표준 알림 설정을 사용합니다.",
            "bullet6": "자동 검색은 Home Assistant 소유권 메타데이터를 기록하며 이름이 우연히 비슷하다는 이유만으로 대상을 조용히 병합하지 않습니다.",
            "body2": "각 대상은 기능을 선언합니다. RUBISE는 라우팅, 언어, 템플릿, 그룹, 기록을 일관되게 유지하면서 선택한 전송 방식이 안전하게 지원할 수 있는 기능만 활성화합니다.",
            "bullet12": "그룹, 이벤트 라우팅, 템플릿, 에스컬레이션 정책 소유권, 전달 기록은 알림에 남아 있습니다. 이 페이지는 해당 저장소를 중복하지 않고 대상 레코드만 편집합니다.",
            "bullet10": "HTML5 브라우저 대상에는 복구, 다시 확인, 통합 다시 로드, 테스트, 명시적 교체 안내가 있습니다. 서비스가 수락되었다는 것이 브라우저에 알림이 표시되었다는 증거는 아닙니다.",
            "bullet9": "개인 Companion 기기에는 RUBISE 사용자 한 명을 지정하고 보안 승인, PIN 대체, 기본 보호 동작 정책, 동작별 재정의, 준비 상태를 검토하세요. 공유 또는 알림 전용 기기는 사용자를 가장할 수 없습니다.",
            "bullet11": "RUBISE에서 제거는 되돌릴 수 있으며 재검색을 억제합니다. 복원하면 대상이 사용 안 함 상태로 돌아오므로, 복구된 경로를 검토한 후 의도적으로 사용 설정하세요. 영구 삭제는 RUBISE에 문서화된 수명 주기 억제 규칙을 유지합니다."
          },
          "examples": {
            "title": "12. 일반적인 설정 예시",
            "bullet4": "경보 조명: 조명을 등록하고 레시피에서 경보 발령 반응을 추가하세요.",
            "bullet1": "문 접점: binary_sensor.entry_door를 연결하고, 문을 선택하고, 출입구에 지정한 다음 진입 지연을 설정하세요.",
            "bullet5": "초인종 이벤트: 이벤트 엔티티를 관리되는 소스에 매핑하고 알림 전용 워크플로를 사용하세요.",
            "body": "입력 하나와 무해한 출력 하나로 시작하여 전체 경로를 확인한 다음 기기를 더 추가하세요.",
            "bullet2": "움직임: 움직임 이진 센서를 연결하고, 실내에 지정한 다음 알맞은 모드에서만 해당 구역을 사용 설정하세요.",
            "example": "Home Assistant에서 소스를 테스트하고, 기기에서 연결하고, 센서에서 확인하고, 정책을 지정한 다음, 마지막으로 통제된 종단 간 테스트를 실행하세요.",
            "bullet3": "누수 경고: 습기 이진 센서를 연결하고, 침입 경보를 절대 발령해서는 안 될 때는 센서 알림이나 알림 전용 동작을 사용하세요."
          },
          "discovery": {
            "title": "2. 검색 및 소유권",
            "bullet1": "MQTT 소유 센서는 MQTT 관리자에서 관리합니다.",
            "bullet2": "통합 또는 외부 RF Bridge 센서는 RF Bridge에서 관리합니다.",
            "bullet3": "Home Assistant 엔티티 바인딩과 사용자 지정 관리 레코드는 센서에서 관리합니다.",
            "bullet4": "RUBISE가 만든 미러는 두 번 연결되지 않도록 별도로 묶여 있습니다.",
            "bullet5": "검색은 엔티티를 만든 Home Assistant 통합에서 소유권을 가져가지 않습니다.",
            "warning": "RUBISE 미러를 다시 RUBISE에 바인딩하지 마세요. 행 옆에 표시된 소스 관리 동작을 사용하세요.",
            "example": "통합 RF Bridge 이진 센서는 페어링된 관리 센서가 이미 RF Bridge와 센서에 있으므로 기기에서는 정보 표시용입니다.",
            "body": "새로고침은 실시간 Home Assistant 상태와 레지스트리 메타데이터를 읽습니다. RUBISE는 신뢰도가 낮은 엔티티 메타데이터를 사용하기 전에 저장된 출처와 바인딩 데이터로 관리되는 소스를 분류합니다."
          },
          "safeTesting": {
            "title": "14. 안전한 테스트 체크리스트",
            "bullet1": "먼저 Home Assistant에서 소스 엔티티의 상태나 이벤트를 확인하세요.",
            "bullet4": "알림은 그룹을 테스트하기 전에 테스트 기기 하나에 먼저 보내세요.",
            "bullet2": "기기 하나를 연결하고 관리 레코드와 소스 소유권을 확인하세요.",
            "bullet6": "이후 경보 기록, 알림 기록, 소스 진단을 검토하세요.",
            "bullet3": "동작은 무해한 대상 상태를 선택하고 잠금 해제, 사이렌 또는 파괴적인 스크립트는 피하세요.",
            "body": "경보가 해제되어 있고, 사람들에게 알렸고, 알려진 해제 방법을 사용할 수 있을 때 테스트하세요.",
            "warning": "기기 도움말 대화 상자는 읽기 전용이지만, 다른 곳의 테스트 컨트롤은 실제 서비스 호출을 수행할 수 있습니다.",
            "bullet5": "경보 입력은 통제된 모드로 경비를 설정하고, 의도한 지연을 거친 다음, 에스컬레이션하기 전에 해제하세요."
          },
          "compatibility": {
            "title": "3. 호환되는 Home Assistant 엔티티",
            "bullet2": "이벤트 소스는 event.* 엔티티를 사용하며, 외부 이벤트 소스는 이름이 지정된 Home Assistant 버스 이벤트도 수신할 수 있습니다.",
            "bullet1": "Home Assistant 기기 클래스는 의미와 표시를 바꾸지만 센서가 경보 용도로 안전하다는 것을 증명하지는 않습니다.",
            "bullet3": "사용할 수 없거나 알 수 없는 엔티티는 진단을 위해 계속 표시되지만, 소유 통합이 정상이 될 때까지 의존해서는 안 됩니다.",
            "example": "숫자형 온도 센서는 그 자체로 경보 입력이 아닙니다. Home Assistant에서 Threshold 도우미나 템플릿 이진 센서를 만든 다음 해당 이진 센서를 연결하세요.",
            "body2": "자동 동작 검색은 light, switch, button, select, number, script, scene, siren 엔티티를 나열합니다. 기능 레지스트리는 지원되는 또는 수동 워크플로로 등록하면 lock, cover, fan, input_boolean, media_player 대상도 추가로 모델링할 수 있습니다.",
            "body": "경보 입력 검색은 binary_sensor 엔티티를 허용합니다. 문, 개구부, 움직임, 창문, 차고 문, 재실, 연기, 습기, 진동, 가스, 일산화탄소, 변조, 잠금, 소리, 문제, 안전, 배터리 기기 클래스를 인식하며, 다른 이진 센서는 직접 검토할 수 있도록 남아 있습니다."
          },
          "manualFallbacks": {
            "title": "8. 수동 추가 및 대체 방법",
            "bullet1": "수동 경보 센서 추가는 정확한 binary_sensor 엔티티 ID를 허용합니다.",
            "bullet4": "수동 이벤트 소스에는 정확한 이벤트 이름과 명시적인 필드 매핑이 필요합니다.",
            "bullet2": "수동 동작 대상에는 정확한 엔티티 또는 서비스 경로가 필요하며 보수적으로 테스트해야 합니다.",
            "bullet3": "수동 notify 서비스는 양식이 서비스 ID를 그렇게 설명하는 경우 notify. 접두사를 생략합니다.",
            "warning": "액세스 토큰, 비밀번호, PIN, 태그 값, 웹훅 비밀 정보, 브로커 자격 증명을 이름이나 이벤트 데이터에 붙여 넣지 마세요.",
            "bullet5": "수동 항목은 소유한 Home Assistant 통합에 계속 의존하며 해당 엔티티나 서비스의 이름이 바뀌면 사용할 수 없게 될 수 있습니다.",
            "example": "지원되는 notify 서비스가 설치되어 있지만 검색되지 않으면 정확한 notify 서비스를 추가하고 알림에서 위험이 낮은 테스트를 보내세요.",
            "body": "수동 추가는 안전한 검색으로 분류할 수 없는 엔티티나 서비스를 위한 것입니다. 정확한 식별자가 필요하며 일반 검증을 우회하지 않습니다."
          },
          "statesTesting": {
            "title": "11. 상태, 가용성, 테스트",
            "bullet2": "이벤트 엔티티가 의도한 모든 누름이나 제스처마다 업데이트되는지 확인하세요.",
            "bullet4": "알림 서비스가 사용 설정되어 있는지 확인하고 최종적으로 확인된 각 기기를 테스트하세요.",
            "bullet5": "엔티티 이름 변경, 통합 다시 로드, 펌웨어 업데이트, 레지스트리 변경 후에는 테스트를 반복하세요.",
            "bullet1": "이진 센서를 연결하기 전에 Home Assistant 개발자 도구에서 꺼짐과 켜짐이 전환되는지 확인하세요.",
            "bullet3": "동작 대상이 예상한 지원 동작을 제공하는지 확인하고 테스트 전에 경고를 살펴보세요.",
            "example": "사용할 수 없음으로 표시되는 문은 경보 모드를 테스트하기 전에 소유한 통합에서 복구해야 합니다.",
            "body": "Home Assistant 엔티티 상태는 실시간 운영 데이터입니다. RUBISE에 등록한다고 해서 사용할 수 없는 엔티티가 신뢰할 수 있게 되지는 않습니다."
          },
          "limits": {
            "title": "16. 한계 및 고급 Home Assistant 안내",
            "bullet1": "이 기기 워크플로에서는 binary_sensor 엔티티만 직접 경보 입력이 될 수 있습니다.",
            "bullet3": "사용자 지정 이벤트와 수동 서비스 대체에는 고급 Home Assistant 지식이 필요합니다.",
            "bullet4": "지원되지 않는 데이터는 RUBISE에 연결하기 전에 Home Assistant Threshold 또는 Template 도우미로 정규화하세요.",
            "bullet5": "소스별 설정과 진단에는 MQTT 관리자, RF Bridge 또는 ESPHome 관리자를 사용하세요.",
            "bullet2": "검색은 도메인을 기준으로 하며 물리 기기가 보안 용도에 적합하다고 보장하지 않습니다.",
            "bullet6": "RUBISE는 무선 도달 범위, 모바일 푸시 전달, 기기 펌웨어, 사용할 수 없는 Home Assistant 통합을 복구하지 않습니다.",
            "example": "복잡한 변환은 Home Assistant 도우미나 자동화에 두고, RUBISE에는 작고 안정적인 이진 센서, 이벤트 또는 서비스 계약만 노출하세요.",
            "body": "기기는 범용 엔티티 편집기나 자동화 빌더가 아니라 안전한 온보딩을 제공하도록 의도되었습니다. 통합, 도우미, 템플릿, 엔티티 레지스트리 변경, 서비스 가용성은 계속 Home Assistant가 책임집니다."
          },
          "unsupportedData": {
            "title": "10. 지원되지 않는 데이터를 호환되게 만들기",
            "bullet3": "Home Assistant가 켜짐과 꺼짐을 의미 있게 표시하도록 알맞은 이진 센서 기기 클래스를 지정하세요.",
            "bullet1": "숫자 센서가 한도 이상 또는 이하에서 활성이 되어야 하면 Threshold 도우미를 사용하세요.",
            "bullet2": "여러 엔티티나 비표준 상태와 관련된 조건에는 템플릿 이진 센서를 사용하세요.",
            "bullet4": "소스 노이즈를 의도적으로 안정화해야 할 때는 템플릿 이진 센서에서 delay_on 또는 delay_off를 사용하세요.",
            "warning": "RUBISE는 받은 이진 센서 상태를 그대로 사용합니다. 잘못된 임계값이나 템플릿은 오경보를 만들거나 실제 상황을 숨길 수 있습니다.",
            "body": "RUBISE 경보 입력은 이진 활동 소스입니다. 숫자, 텍스트 또는 복합 데이터는 연결하기 전에 의미 있는 Home Assistant 이진 센서로 변환하세요.",
            "example": "현재 Home Assistant YAML 패턴: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. 숫자 임계값 하나로 충분하다면 Threshold 도우미를 사용하는 것이 좋습니다."
          },
          "customEvents": {
            "title": "9. 이벤트 출력 및 호환성 자동화",
            "bullet1": "프로젝트 검증 규칙에 맞는 고정된 소문자 이벤트 이름을 사용하고, 이를 소유한 수신기를 문서화하세요.",
            "bullet3": "최소 출력은 라우팅과 결과 맥락만 필요한 통합을 위해 선택적 세부 정보를 생략하며, 표준 출력은 일반적인 안전한 문제 해결 필드를 제공합니다.",
            "bullet4": "이벤트 소비자는 동작하기 전에 스키마 버전과 필드를 검증해야 하며 이해하지 못하는 필드는 무시해야 합니다.",
            "example": "이벤트 출력 대상을 만들고, Home Assistant 자동화에서 해당 이벤트를 수신하고, 봉투 버전을 검증하고, 대상에 필요한 필드만 전달하세요.",
            "warning": "전체 이벤트 봉투를 신뢰할 수 없는 시스템으로 전달하지 마세요. 민감 정보를 가린 알림 맥락도 가구, 경보, 사건 또는 수신자 정보를 드러낼 수 있습니다.",
            "bullet2": "표준 봉투는 버전이 있고 제한된 범위입니다. 실행 가능한 동작 비밀 정보를 노출하지 않고 이벤트, 분류, 대상 스냅샷, 렌더링된 내용, 정책, 안전한 맥락, 타임스탬프를 식별합니다.",
            "body": "이벤트 출력은 RUBISE가 자동화나 호환성 브리지를 위해 Home Assistant 버스 이벤트를 내보내게 합니다. 같은 알림 라우팅 모델을 사용하지만 휴대폰, 브라우저 또는 notify 서비스를 호출하지는 않습니다.",
            "bullet5": "재시작, 재시도 또는 중복된 상위 이벤트가 외부 워크플로에 영향을 줄 수 있으므로 소비자는 멱등성을 유지하세요.",
            "body2": "설정된 이벤트 이름에는 직접 모드를, 공통 RUBISE 출력 이벤트에는 공유 모드를 선택하세요. 표준 및 최소 프리셋은 포함되는 안전한 맥락의 양을 제어합니다."
          }
        },
        "openAria": "기기 도움말 열기",
        "snapshot": {
          "notifications": "알림 대상",
          "current": "현재 기기 보기",
          "inputs": "검색된 이진 센서",
          "events": "검색된 이벤트 엔티티",
          "outputs": "검색된 동작 엔티티"
        },
        "intro": "RUBISE가 Home Assistant 엔티티를 검색하고 경보 센서, 동작 대상, 이벤트 소스, 알림 대상을 연결하는 방법을 알아봅니다.",
        "safetyNote": "기기는 온보딩 허브입니다. 엔티티를 연결하면 RUBISE 설정이 바뀌지만, 이 읽기 전용 가이드는 기기를 저장, 테스트 또는 제어하지 않습니다."
      },
      "sensors": {
        "related": {
          "rfBridge": "RF Bridge 열기",
          "sos": "SOS / 강요 열기",
          "zones": "구역 열기",
          "modes": "모드 열기",
          "sensorAlerts": "센서 알림 열기",
          "history": "경보 기록 열기",
          "mqttDiagnostics": "MQTT 진단 열기",
          "recipes": "스마트 경비 트리거 열기",
          "mqtt": "MQTT 센서 설정 열기",
          "devices": "기기 경보 센서 열기"
        },
        "title": "센서 도움말",
        "sections": {
          "bestPractices": {
            "title": "모범 사례",
            "body": "명시적인 식별 정보, 단일 진실 공급원, 보수적인 기본값을 선호하세요.",
            "bullet2": "호환성 미러를 원래 파이프라인에 다시 입력하지 마세요.",
            "bullet4": "알 수 없거나 사용할 수 없는 소스는 확인되기 전까지 보호 모드에서 제외하세요.",
            "bullet5": "센서를 삭제하기 전에 구역, 모드, 알림, SOS, 레시피 의존성을 문서화하세요.",
            "bullet1": "물리적 위치와 용도를 알 수 있는 고정 ID와 설명적인 이름을 사용하세요.",
            "bullet3": "보존된 경보 입력은 거부하고 신뢰할 수 있는 네트워크에서 MQTT 또는 이벤트 소스를 검증하세요."
          },
          "troubleshooting": {
            "title": "문제 해결",
            "body": "소스 전송에서 식별 정보, 매핑, 정책, 최종 경보 결과까지 실패를 추적하세요.",
            "bullet6": "예기치 않은 중복: 여러 바인딩, 호환성 이벤트 전달, 미러링된 엔티티를 확인하세요.",
            "bullet5": "RF 불일치: 페어링된 프로토콜/코드와 통합 대 외부 호환성 충돌을 검토하세요.",
            "bullet4": "HA 엔티티가 무시됨: 엔티티가 여전히 존재하고, 사용 가능하며, 설정된 활성 상태가 되었는지 확인하세요.",
            "bullet2": "행은 나타나지만 경보가 없음: 사용 상태, 알림 전용 배치, 구역, 현재 모드, 이벤트 매핑, 경보 상태를 확인하세요.",
            "bullet3": "MQTT가 무시됨: 구독 준비 상태, 보존 플래그, 정확한 텍스트 매핑, JSON 경로, 공유 센서 ID, 진단 사유를 확인하세요.",
            "bullet1": "행이 나타나지 않음: 소스 관리자가 사용 설정되어 있고, 구독하거나 수신 중이며, 예상한 토픽, 엔티티, 코드 또는 이벤트 유형을 사용하는지 확인하세요."
          },
          "sources": {
            "title": "소스 소유권",
            "bullet3": "HA 엔티티: Home Assistant가 소스 엔티티를 소유하며, RUBISE는 바인딩을 통해 그 상태를 관찰합니다.",
            "bullet4": "사용자 지정: RUBISE 또는 외부 통합이 수동으로 만든 식별 정보의 이벤트 전달을 소유합니다.",
            "bullet5": "관리되지 않음: 표준 관리 레코드 없이 활동이 존재하며 자동으로 신뢰되지 않습니다.",
            "bullet1": "통합 RF Bridge: RF Bridge가 페어링과 무선 메타데이터를 소유하고, 센서 관리자는 관리되는 식별 정보를 반영합니다.",
            "bullet6": "외부 이벤트 정규화: 매핑이 선택한 Home Assistant 이벤트를 관리되는 센서 이벤트로 변환합니다.",
            "bullet2": "MQTT: MQTT 관리자가 구독과 페이로드 전송을 소유하고, 센서 바인딩이 페이로드를 정규화된 이벤트로 매핑합니다.",
            "body": "소스 레이블은 어떤 하위 시스템이 검색과 전송을 소유하는지 알려 줍니다. 센서 관리자는 공유 식별 정보와 경보 정책을 소유합니다."
          },
          "ha": {
            "title": "Home Assistant 엔티티 센서",
            "bullet3": "엔티티의 실제 도메인과 기기 클래스에 맞는 활성 상태를 선택하세요.",
            "bullet1": "지원되는 binary_sensor 엔티티를 검색하고 연결하려면 기기 -> 경보 센서를 사용하세요.",
            "bullet4": "RUBISE가 만든 호환성 미러를 같은 센서 파이프라인에 다시 바인딩하지 마세요.",
            "body": "Home Assistant 엔티티 바인딩은 기존 엔티티를 관찰하고 설정된 활성 상태를 RUBISE 이벤트로 변환합니다.",
            "bullet2": "소스 엔티티는 계속 Home Assistant가 소유합니다. 그곳에서 삭제하면 복구하거나 제거할 때까지 RUBISE 바인딩을 사용할 수 없습니다."
          },
          "zonesModes": {
            "title": "구역 및 경비 모드",
            "bullet2": "센서를 옮기면 해당 센서에 적용되는 구역 수준 모드 규칙이 바뀝니다.",
            "bullet3": "모드별 센서 예외는 더 넓은 구역 동작을 재정의할 수 있습니다.",
            "bullet1": "새 센서는 직접 배치하기 전까지 미지정에서 시작할 수 있습니다.",
            "body": "구역은 센서를 영역 또는 목적별로 묶습니다. 경비 모드는 어떤 구역과 센서 예외를 보호할지 결정합니다.",
            "bullet4": "문, 외곽 또는 실내 센서의 구역을 바꾼 후에는 진입 지연 및 즉시 발령 정책을 검토하세요."
          },
          "edgeCases": {
            "title": "주의할 예외 상황",
            "bullet2": "사용할 수 없는 Home Assistant 엔티티는 새로운 전환을 제공할 수 없습니다.",
            "bullet3": "보존된 MQTT 메시지는 수신되어도 의도적으로 거부될 수 있습니다.",
            "bullet1": "사용 안 함 센서에는 이전 기록이 남아 있을 수 있지만 정상적으로 참여하지는 않습니다.",
            "bullet5": "ID를 삭제하고 다시 만들면 눈에 보이는 ID가 재사용되더라도 새 센서 인스턴스를 나타냅니다.",
            "body": "소스는 정상이어도 바인딩이나 정책이 경보 결과를 막을 수 있고, 그 반대도 일어날 수 있습니다.",
            "bullet4": "하나의 식별 정보에 바인딩이 둘이면, 소스가 고정된 이벤트 ID나 쿨다운 동작을 제공하지 않는 한 중복 활동이 생길 수 있습니다."
          },
          "security": {
            "title": "보안 및 개인정보",
            "bullet1": "인증된 MQTT, 범위가 제한된 네트워크 접근, 정확한 토픽, 보존되지 않는 보안 메시지를 사용하세요.",
            "bullet4": "외부 통합에는 최소 권한을 사용하고, 침해된 소스는 조사하기 전에 사용 중지하세요.",
            "bullet2": "센서 편집, 삭제, 외부 이벤트 매핑, 소스 설정은 기존 설정 잠금 정책으로 보호하세요.",
            "bullet3": "일반 진단은 원시 페이로드, 자격 증명, PIN, 태그, 웹훅 비밀 정보, 좌표를 노출해서는 안 됩니다.",
            "body": "센서 입력은 보안 동작을 시작할 수 있으므로 전송과 설정 접근을 신뢰된 제어 표면으로 다루어야 합니다.",
            "warning": "신뢰된 전송이라고 해서 들어오는 모든 센서 ID를 신뢰할 수 있는 것은 아닙니다. 식별 정보와 정책은 여전히 의도적으로 설정해야 합니다."
          },
          "useCases": {
            "title": "일반적인 설정 패턴",
            "body": "각 물리 소스에 명확한 소유 경로 하나를 선택하세요.",
            "bullet5": "서드파티 이벤트 통합: 고정된 관리 ID로의 외부 이벤트 매핑.",
            "bullet2": "실내 PIR: 읽기 쉬운 기록을 위한 활동 묶기를 포함한 활성/비활성 움직임 매핑.",
            "bullet4": "기존 MQTT 기기: 보존된 메시지를 끈 센서별 정확한 토픽 바인딩.",
            "bullet1": "문 접점: 상태가 있는 열림/닫힘 매핑, 출입구 또는 외곽 구역, 선택적 진입 지연.",
            "bullet3": "연기 또는 물 센서: 명시적인 감지됨/정상 매핑, 안전 중심 알림, 신중하게 선택한 경보 참여."
          },
          "custom": {
            "title": "사용자 지정 관리 센서",
            "bullet3": "외부 통합은 안정적인 전달과 중복 제거를 계속 책임집니다.",
            "bullet1": "바인딩이 없는 사용자 지정 센서는 주입이나 통합이 활동을 제출하기 전까지 동작하지 않습니다.",
            "warning": "수동 주입은 운영 테스트이며 현재 정책이 허용하면 경보를 발령할 수 있습니다.",
            "bullet2": "구역, 기록, 규칙이 일관되게 유지되도록 물리 소스 하나가 존재하는 동안 같은 센서 ID를 유지하세요.",
            "body": "사용자 지정 센서는 수동 테스트 또는 기본 제공 소스 관리자를 사용하지 않는 외부 통합을 위한 고정된 관리 식별 정보입니다."
          },
          "overview": {
            "title": "센서 관리자가 하는 일",
            "bullet3": "활동 기록만으로는 알 수 없는 소스가 자동으로 신뢰되거나 경보를 발령할 수 있게 되지 않습니다.",
            "bullet2": "RF Bridge, MQTT, Home Assistant 엔티티, 사용자 지정 통합, 외부 이벤트는 모두 하나의 정규화된 센서 파이프라인으로 들어옵니다.",
            "bullet1": "관리되는 센서에는 고정된 센서 ID, 표시 이름, 유형, 사용 상태, 소스 메타데이터, 바인딩, 정책 맥락이 있습니다.",
            "body": "센서 관리자는 센서 식별 정보와 경보 정책의 표준 레지스트리입니다. 소스 섹션은 같은 관리 레코드에 대한 보기이며 별도의 센서 데이터베이스가 아닙니다."
          },
          "controls": {
            "title": "컨트롤이 바꾸는 것",
            "warning": "활동 주입은 실제 센서 파이프라인을 사용합니다. 의도적인 테스트에만 사용하세요.",
            "bullet2": "통계 초기화는 파생된 카운터를 지우며 관리되는 센서나 설정은 지우지 않습니다.",
            "bullet4": "삭제는 소스를 인식하며, 확인 후 관리되는 레코드와 소유한 참조를 제거합니다.",
            "body": "편집은 식별 정보와 정책 필드를 변경합니다. 바인딩 컨트롤은 소스가 해당 식별 정보에 도달하는 방식을 변경합니다.",
            "bullet3": "기록 지우기는 센서 정의가 아니라 유지 관리 안전장치에 따라 기록된 활동을 제거합니다.",
            "bullet1": "사용 설정 또는 사용 중지는 센서가 일반 처리에 참여하는지를 제어하며 기록을 삭제하지 않습니다."
          },
          "mqtt": {
            "title": "MQTT 센서 및 바인딩",
            "bullet4": "재시작 후 재생을 방지하기 위해 보존된 보안 메시지는 기본적으로 거부됩니다.",
            "bullet3": "공유 토픽에는 일치하는 센서 ID를 요구할 수 있어, 메시지 하나가 의도한 바인딩에만 도달합니다.",
            "warning": "명령, 자격 증명, 태그 스캔, 활성 경보 센서 이벤트는 MQTT 보존 플래그와 함께 게시하지 마세요.",
            "bullet1": "센서별 바인딩은 예약되지 않은 정확한 토픽 하나를 구독하고 설정된 텍스트 또는 JSON 값을 매핑합니다.",
            "bullet2": "텍스트 매핑은 기본적으로 정확히 일치해야 하며 대소문자를 구분합니다. JSON 경로는 전체 JSONPath 식이 아니라 점으로 구분된 단순한 속성 경로입니다.",
            "bullet5": "잘못된 형식, 매핑되지 않음, 불일치, 보존됨, 구독되지 않은 페이로드는 경보를 발령하지 않습니다. 안전한 사유는 MQTT 진단에서 확인하세요.",
            "body": "MQTT는 정규화된 일반 센서 이벤트나 단순한 센서별 상태 페이로드를 전달할 수 있습니다. 두 경로 모두 일반 관리 센서 파이프라인으로 들어갑니다."
          },
          "unmanaged": {
            "title": "관리되지 않는 활동 소스",
            "bullet2": "출처, 유형, 의도한 구역을 확인한 후에만 소스를 승격하세요.",
            "bullet1": "검토와 진단을 위해 표시되지만 일반 경보 센서로 자동으로 신뢰되지는 않습니다.",
            "bullet3": "자동 승격 정책은 신뢰할 수 있는 전송과 올바른 형식의 정규화된 이벤트로 제한해야 합니다.",
            "body": "관리되지 않는 행은 활동이나 통계에 나타났지만 아직 표준 관리 센서 레코드가 없습니다.",
            "warning": "낯선 ID는 노이즈, 오래된 통합 또는 신뢰할 수 없는 이벤트 소스일 수 있습니다. 승격하기 전에 조사하세요."
          },
          "externalEvents": {
            "title": "외부 이벤트 정규화",
            "bullet3": "미리보기는 경보 이벤트를 제출하지 않고 매핑을 검증합니다.",
            "bullet4": "알 수 없는 센서 처리는 새 식별 정보를 무시할지, 검토할지, 승격할지를 결정합니다.",
            "warning": "신뢰할 수 있는 통합의 이벤트만 정규화하세요. 그렇지 않으면 Home Assistant 이벤트가 경보 입력이 될 수 있습니다.",
            "bullet2": "전용 소스 하나에는 고정 센서 ID를, 신뢰할 수 있는 다중 센서 이벤트 스트림에는 동적 경로를 사용하세요.",
            "body": "외부 이벤트 매핑은 Home Assistant 이벤트 유형 하나를 수신하고 그 필드를 정규화된 RUBISE 센서 이벤트로 변환합니다.",
            "bullet1": "이벤트 유형과 센서 ID 및 이벤트의 속성 경로를 설정하세요. 이름, 유형, 상태, 타임스탬프는 선택 사항입니다."
          },
          "testing": {
            "title": "센서를 안전하게 추가하고 테스트",
            "bullet4": "모든 실시간 경보 테스트 동안 승인된 해제 방법을 사용할 수 있게 두세요.",
            "warning": "미리보기 도구는 아무것도 변경하지 않지만, 활동 주입과 실제 소스 이벤트는 그렇지 않습니다.",
            "bullet1": "먼저 RF 페어링, MQTT 진단, Home Assistant 엔티티 상태 또는 소스 통합 자체의 테스트를 사용하세요.",
            "bullet2": "관리되는 ID, 유형, 사용 상태, 구역, 모드 참여, 예상 활성/정상 매핑을 확인하세요.",
            "bullet3": "첫 물리 활동 테스트는 경보를 해제한 상태에서 수행하고, 통제된 경비 모드를 테스트하기 전에 기록을 확인하세요.",
            "body": "소스 소유자에서 시작하여 식별 정보를 만들거나 검색하고, 바인딩을 확인한 다음, 경비 테스트 전에 정책을 확인하세요."
          },
          "pipeline": {
            "title": "정규화된 이벤트 파이프라인",
            "bullet4": "정규화된 이벤트가 경보를 발령하지 않고 상태와 기록만 업데이트할 수도 있습니다.",
            "bullet1": "소스 전송이 이벤트를 받으면 이를 관리되는 센서 식별 정보로 연결합니다.",
            "bullet2": "센서의 유형과 매핑된 이벤트가 활성, 비활성, 열림, 닫힘, 감지됨 또는 정상 동작을 결정합니다.",
            "bullet3": "사용 상태, 알림 전용 배치, 구역 구성원, 모드 정책, 진입 지연 및 기타 안전장치가 결과를 결정합니다.",
            "body": "RUBISE는 지원되는 각 소스를 센서, 구역, 모드, 경보 규칙을 적용하기 전에 정규화된 센서 이벤트로 변환합니다."
          },
          "identity": {
            "title": "센서 식별 정보 및 고정 ID",
            "bullet1": "표시 이름을 바꿔도 센서 ID는 바뀌지 않습니다.",
            "bullet3": "관리되는 센서를 실제로 삭제하면 소유한 참조가 제거되고 ID를 의도적으로 재사용할 수 있게 됩니다.",
            "warning": "센서 ID나 이름에 PIN, 태그, 자격 증명, 좌표 또는 다른 비밀 정보를 넣지 마세요.",
            "bullet2": "같은 물리 센서를 나타내는 경우 여러 바인딩이 같은 관리 식별 정보에 입력될 수 있습니다.",
            "body": "센서 ID는 바인딩, 구역, 모드, 기록, 알림, 레시피, 통합 전반에 걸친 RUBISE의 내부 계약입니다."
          },
          "states": {
            "title": "센서 유형, 상태, 이벤트",
            "bullet1": "문, 접점, 창문 소스는 보통 열림과 닫힘에 매핑됩니다.",
            "bullet4": "알 수 없는 유형은 의미가 설정될 때까지 보수적으로 처리됩니다.",
            "bullet3": "연기, 일산화탄소, 물, 진동은 감지됨/정상 또는 젖음/건조 같은 명시적 매핑을 사용해야 합니다.",
            "bullet5": "리모컨과 버튼 이벤트는 경보, SOS 또는 레시피 동작을 요청하기 전에 명시적인 정책이 필요합니다.",
            "bullet2": "움직임과 PIR 소스는 보통 활성과 비활성에 매핑됩니다. 반복된 활동은 첫 경보 이벤트를 지연시키지 않고 표시용으로 묶을 수 있습니다.",
            "body": "센서 유형이 이벤트의 의미를 정합니다. 문과 접점은 상태가 있으며, 움직임, 진동, 연기, 물, 리모컨 입력은 활성과 정상의 의미가 다를 수 있습니다."
          },
          "sosRecipes": {
            "title": "SOS, 레시피, 원격 입력",
            "bullet3": "리모컨과 버튼 센서에는 중복 동작을 피하도록 명확한 용도 하나를 지정하세요.",
            "body": "긴급 소스와 자동화 트리거는 관리되는 센서 식별 정보 위에 명시적 정책을 사용합니다.",
            "bullet1": "SOS / 강요 소스는 별도로 설정되며 긴급 전용이거나 경보에도 참여할 수 있습니다.",
            "warning": "알림이나 하드웨어 동작을 받을 수 있는 모든 사람에게 알린 후에만 긴급 및 자동화 입력을 테스트하세요.",
            "bullet2": "스마트 경비 트리거는 일반 경보 파이프라인을 통해 경비 설정을 요청할 수 있으며, 상태 및 승인 규칙을 우회하지 않습니다."
          },
          "history": {
            "title": "기록, 통계, 히트맵",
            "bullet4": "경보 기록은 모든 전송 수준 메시지가 아니라 경보 결과를 기록합니다.",
            "bullet3": "RF 진단과 소스 로그는 일반 센서 기록과 별도로 전송 맥락을 보관할 수 있습니다.",
            "bullet2": "통계 초기화, 활동 기록 지우기, 히트맵 정리, 관리 삭제는 서로 다른 작업입니다.",
            "bullet1": "활동 묶기는 표시 방식만 바꾸며, 첫 정규화 이벤트는 여전히 즉시 경보 평가에 도달합니다.",
            "body": "센서 활동은 최근 활동, 센서 기록, 통계, 히트맵 분석, 경보 사건 맥락을 지원합니다."
          },
          "rf": {
            "title": "통합 및 외부 RF 센서",
            "warning": "경비 중에 RF 소스를 테스트하기 전에 프로토콜, 코드, 센서 유형, 구역을 확인하세요.",
            "bullet3": "외부 호환성 이벤트는 출력 전용이며 RF 관찰로 RUBISE에 다시 수락되지 않습니다.",
            "bullet4": "통합 RF 센서를 삭제하면 소유 관리자를 통해 페어링된 RF Bridge 레코드가 제거됩니다.",
            "bullet1": "관리되는 이름이나 유형은 여기서 편집하세요. 통합 RF 메타데이터는 페어링된 레코드로 다시 동기화됩니다.",
            "bullet2": "선택적 Home Assistant RF 이진 센서는 호환성 미러이며 RUBISE에 다시 입력해서는 안 되는 두 번째 소스가 아닙니다.",
            "body": "통합 433MHz 센서는 RF Bridge에서 페어링하고 진단하세요. 페어링된 레코드는 같은 고정 센서 ID로 센서 관리자에 반영됩니다."
          },
          "alerts": {
            "title": "센서 알림 및 알림 전용 센서",
            "bullet2": "알림 전용 활동도 센서 기록과 진단에 나타날 수 있습니다.",
            "bullet3": "스케줄, 쿨다운, 대상, 전달 동작은 센서 알림 규칙에 속합니다.",
            "warning": "보호되는 센서를 알림 전용으로 옮기면 모든 모드에서 경보 발령에서 제외됩니다.",
            "body": "센서 알림은 주 경보 수명 주기와 독립적으로 센서 활동을 알릴 수 있습니다.",
            "bullet1": "숨겨진 알림 전용 구역은 센서를 일반 경보 발령에서 제외하면서 센서 알림에서는 계속 사용할 수 있게 합니다."
          }
        },
        "snapshot": {
          "managed": "관리되는 센서",
          "enabled": "사용 중인 센서",
          "alertOnly": "알림 전용 센서",
          "unassigned": "지정되지 않은 센서",
          "externalMappings": "외부 이벤트 매핑",
          "unmanaged": "관리되지 않는 활동 소스"
        },
        "intro": "RUBISE Home Alarm의 센서 식별 정보, 소스 소유권, 바인딩, 경보 참여, 테스트, 안전한 제거를 이해합니다.",
        "safetyNote": "센서 변경은 경보를 발령하는 대상을 바꿀 수 있습니다. 의존하기 전에 센서의 구역, 사용 상태, 바인딩, 모드 참여를 검토하세요."
      },
      "cameras": {
        "snapshot": {
          "managed": "관리되는 카메라",
          "alerts": "알림 사용 채널",
          "alarm": "경보 사용 채널"
        },
        "related": {
          "sensors": "센서 열기",
          "zones": "구역 열기",
          "modes": "모드 열기",
          "alerts": "센서 알림 열기",
          "cameras": "카메라 열기"
        },
        "sections": {
          "testing": {
            "title": "테스트",
            "bullet1": "테스트는 실제 경보 처리를 억제하지 않습니다. 경비 중에는 주의해서 테스트하세요.",
            "bullet2": "마지막 감지, 소스 가용성, 대기열 깊이, ONVIF 재연결 상태를 확인하세요.",
            "body": "수동 카메라 감지 테스트를 실행하고, 사람과 일반 움직임을 각각 작동시킨 다음, 설정된 사람 센서만 경보 경로로 들어가는지 확인하세요."
          },
          "privacy": {
            "title": "개인정보",
            "warning": "비밀번호가 포함된 스트림 URL을 카메라 이름, 토픽 또는 수동 소스 레이블에 넣지 마세요.",
            "body": "RUBISE는 카메라 식별 정보, 감지 유형, 타임스탬프, 경보 맥락을 저장합니다. 영상, 오디오, 얼굴, 설정 스냅샷은 기록하지 않습니다."
          },
          "onvif": {
            "title": "직접 ONVIF",
            "bullet1": "로컬 기기를 검색하거나 비공개 IP 주소와 포트를 입력하고, 자격 증명을 테스트한 다음 프로필과 토픽을 검토하세요.",
            "bullet3": "자격 증명은 RUBISE의 카메라 레지스트리나 이동 가능한 센서 백업이 아니라 HA 설정 항목에 보관됩니다.",
            "bullet2": "직접 토픽은 진단 전용으로 시작합니다. 사람 채널로 승격하기 전에 실제 토픽과 정확한 불리언 항목을 관찰하세요.",
            "warning": "ONVIF 연결 실패는 해당 직접 카메라에만 영향을 줍니다. 다른 HA 설치로 복원한 후에는 자격 증명을 다시 연결하세요.",
            "body": "카메라가 이미 Home Assistant에 설정되어 있으면 HA ONVIF 엔티티를 사용하세요. 직접 ONVIF는 별도의 이벤트 경로가 필요한 로컬 카메라용입니다."
          },
          "sources": {
            "title": "카메라 소스",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC, 스냅샷은 미디어 경로이며 감지 소스가 아닙니다.",
            "bullet1": "NVR, 템플릿 엔티티, 카메라 기기 외부의 분석에는 수동 바인딩을 사용하세요. 채널에 다른 구역이 필요하면 센서 관리자에서 채널을 분리하세요.",
            "body": "Home Assistant 카메라 기기는 ONVIF 비디오 프로필이 여러 개인 기기를 포함하여 같은 기기의 이진 센서와 이벤트 엔티티를 자동으로 노출합니다."
          },
          "overview": {
            "title": "카메라 소유권",
            "body": "카메라는 독립적인 미디어 및 감지 기능을 가진 기기입니다. RUBISE는 감지 메타데이터를 사용하며, 영상, 코덱, 스트림, 제조사 제어는 Home Assistant와 카메라 통합이 소유합니다."
          },
          "alerts": {
            "title": "알림 및 상태",
            "bullet1": "활성화되어 실제로 사용 중인 카메라 감지 소스가 없거나 사용할 수 없으면 시스템 상태가 경고합니다.",
            "body": "알림과 경보 발령은 독립적인 채널 제어입니다. 센서 알림 규칙은 카메라 센서 하나의 정확한 채널을 대상으로 할 수 있습니다. 미디어가 오프라인이라는 것만으로 정상적인 감지 엔티티가 취소되지는 않습니다."
          },
          "media": {
            "title": "미디어 및 제어",
            "bullet2": "제조사 제어와 스트림 설정은 해당 HA 통합을 사용하세요.",
            "bullet1": "영상 전용 소스는 감지 엔티티 없이는 경보를 발령할 수 없습니다.",
            "body": "카메라 열기는 Home Assistant의 카메라 보기를 사용합니다. 스냅샷 찍기는 설정을 위해 일회성 HA 프록시 이미지를 요청하며 RUBISE에 저장하지 않습니다."
          },
          "recovery": {
            "title": "복구",
            "bullet2": "이동 가능한 센서 백업에는 카메라 메타데이터와 채널은 포함되지만 직접 ONVIF 비밀번호는 포함되지 않습니다.",
            "bullet1": "사용 안 함으로 설정한 카메라는 레코드를 유지하지만 이벤트를 처리하지 않습니다. 제외된 카메라는 활성 검색에서 빠집니다.",
            "body": "기능을 새로고침하면 기존 매핑을 대체하지 않고 새 HA 감지 엔티티를 추가합니다. 센서 관리자 ID를 유지하려면 기존 채널을 다시 바인딩하세요."
          },
          "personOnly": {
            "title": "사람 전용 경보 설정",
            "warning": "새 채널은 수동적으로 관찰되며 알림 및 경보 경로는 꺼진 상태로 시작합니다.",
            "bullet1": "일반 움직임은 관찰만 하도록 두거나, 경보 발령 없이 센서 알림만 켜세요.",
            "bullet2": "채널 이름이 사람 감지를 암시할 수는 있지만 이벤트가 전달된다는 증거는 아닙니다. 먼저 실시간 전환을 확인하세요.",
            "body": "카메라를 등록하고, 관찰된 사람 채널에서 경보 발령을 켠 다음, 관리되는 카메라 센서를 센서 또는 구역에서 출입구 구역에 지정하세요. 경비 모드 참여는 거기서 선택하세요."
          }
        },
        "title": "카메라 도움말",
        "intro": "영상 전송이나 분석을 경보 통합 안으로 옮기지 않고 카메라 감지를 RUBISE에 연결합니다.",
        "safetyNote": "카메라 감지 변경은 경보 적용 범위에 영향을 줄 수 있습니다. 의존하기 전에 정확한 사람 소스와 그 구역을 확인하세요."
      }
    },
    "notificationDependencyHealth": {
      "action": "제거된 기기 검토",
      "notifications": "제거된 기기의 영향을 받는 알림 경로가 {{count}}개 있습니다. 복원을 검토하거나 경로를 교체하세요.",
      "recipes": "제거된 기기의 영향을 받는 스마트 경비 알림 또는 빠른 경비 의존성이 {{count}}개 있습니다.",
      "sos": "제거된 기기의 영향을 받는 SOS 전달 또는 신뢰된 기기 의존성이 {{count}}개 있습니다. 보안 권한은 수동으로 다시 승인해야 합니다.",
      "sos_one": "제거된 기기의 영향을 받는 SOS 전달 또는 신뢰된 기기 의존성이 {{count}}개 있습니다. 보안 권한은 수동으로 다시 승인해야 합니다."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "복구 미리보기",
        "package": "암호화된 패키지 가져오기",
        "export": "암호화된 패키지 내보내기",
        "apply": "일치하는 항목 복원",
        "raw": "원본 보관소 및 키 복원",
        "download": "암호화된 패키지 다운로드"
      },
      "title": "지문 보관소 복구",
      "raw": {
        "vault": "원본 지문 보관소 파일",
        "key": "원본 지문 보관소 키 파일"
      },
      "package": {
        "file": "암호화된 복구 패키지",
        "passphrase": "복구 패키지 암호",
        "newPassphrase": "새 복구 패키지 암호"
      },
      "errors": {
        "fileRequired": "필요한 복구 파일을 모두 선택하세요.",
        "fileTooLarge": "지문 복구 파일은 4MB 이하여야 합니다."
      },
      "preview": "일치 {{matched}}, 충돌 {{conflicts}}, 무시됨 {{ignored}}.",
      "exported": "암호화된 지문 복구 패키지를 다운로드했습니다.",
      "acknowledgement": "이 작업이 재사용 가능한 모듈 인증 자료를 다루는 것임을 이해합니다.",
      "description": "일반 이동 가능 백업과 별도로 재사용 가능한 Grow 모듈 인증 자료를 복구합니다.",
      "restored": "누락된 일치 보관소 항목을 복원했습니다. 영향을 받은 모든 리더기는 이제 새로운 실시간 확인이 필요합니다.",
      "warning": "이 자료는 보호된 지문 모듈을 인증할 수 있습니다. 내보낸 패키지는 오프라인에 보관하고 진단 정보나 일반 백업에 절대 포함하지 마세요."
    },
    "mqttWizard": {
      "title": "MQTT 센서 추가",
      "steps": {
        "confirm": "확인",
        "details": "이름",
        "done": "완료",
        "listen": "수신",
        "ecosystem": "기기 유형",
        "import": "기기 선택",
        "test": "테스트",
        "protect": "보호"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "rtl_433 무선 수신기가 수신하는 센서입니다."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly 문, 창문, 움직임 센서와 Shelly 입력입니다."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "문, 창문 또는 움직임 접점에 연결된 Tasmota 스위치와 입력입니다."
        },
        "generic": {
          "name": "기타 기기",
          "description": "그 밖의 모든 기기: 수신할 토픽을 입력하세요."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee2MQTT를 통한 Zigbee 센서입니다. 한꺼번에 가져올 수도 있습니다."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Tasmota를 실행하는 Sonoff RF Bridge가 수신하는 433MHz 센서입니다."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "MQTT로 게시하는 ESPHome 이진 센서입니다."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "OpenMQTTGateway가 수신하는 433MHz 센서입니다."
        }
      },
      "fields": {
        "device": "기기",
        "topic": "토픽",
        "code": "코드",
        "sensorType": "센서 유형",
        "name": "이름",
        "sensorId": "센서 ID",
        "stateField": "상태 필드",
        "health": "상태 보고",
        "learnTopic": "수신할 토픽",
        "baseTopicHelp": "보통 zigbee2mqtt입니다.",
        "baseTopic": "Zigbee2MQTT 기본 토픽",
        "sensorIdHelp": "소문자, 숫자, 밑줄.",
        "learnTopicHelp": "예: home/garage/#. 브로커 전체 와일드카드는 허용되지 않습니다.",
        "protection": "보호",
        "advanced": "고급"
      },
      "actions": {
        "listen": "수신 시작",
        "stop": "중지",
        "back": "뒤로",
        "next": "다음",
        "add": "센서 추가",
        "refresh": "새로고침",
        "useSecondCode": "사용",
        "finish": "마침",
        "saving": "저장 중…",
        "addAnother": "다른 센서 추가",
        "listenAgain": "다시 수신",
        "importDevices": "기기 가져오기",
        "importSelected": "{{count}}개 가져오기",
        "swap": "두 값 서로 바꾸기",
        "advanced": "대신 직접 설정",
        "turnOnInput": "MQTT 센서 입력 켜기",
        "walkTest": "전체 보행 테스트 실행"
      },
      "values": {
        "open": "열림",
        "closed": "닫힘",
        "detected": "감지됨",
        "clear": "정상",
        "active": "활성",
        "inactive": "비활성",
        "wet": "젖음",
        "dry": "건조"
      },
      "healthParts": {
        "availability": "온라인/오프라인",
        "none": "없음",
        "tamper": "변조",
        "signal": "신호",
        "battery": "배터리"
      },
      "badges": {
        "likely": "가장 유력함",
        "alreadyAdded": "이미 추가됨",
        "bothStates": "두 상태 모두 확인됨",
        "messages": "메시지 {{count}}개",
        "messages_one": "메시지 {{count}}개"
      },
      "codeLabel": "코드 {{code}}",
      "errors": {
        "nameRequired": "이름을 입력하세요.",
        "unknown_preset": "알 수 없는 기기 유형입니다.",
        "invalid_topic": "토픽이 올바르지 않습니다.",
        "nothingSelected": "기기를 하나 이상 선택하세요.",
        "topic_required": "수신할 토픽을 입력하세요.",
        "invalid_base_topic": "기본 토픽이 올바르지 않습니다.",
        "sensor_id_exists": "이 ID의 센서가 이미 있습니다.",
        "generic": "MQTT 센서를 설정할 수 없었습니다.",
        "noActiveValue": "발령 상태에 대한 값이 캡처되지 않았습니다.",
        "binding_overlap": "다른 센서가 이미 이 토픽과 값을 사용하고 있습니다.",
        "idFormat": "센서 ID에는 소문자, 숫자, 밑줄을 사용하세요.",
        "topic_too_broad": "해당 토픽은 브로커 전체를 수신하게 됩니다. 더 좁은 토픽을 사용하세요.",
        "mqtt_unavailable": "MQTT 브리지가 실행 중이 아닙니다. 먼저 MQTT 관리자에서 MQTT 브리지를 켜세요.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT가 응답하지 않았습니다. 기본 토픽과 Zigbee2MQTT가 실행 중인지 확인하세요.",
        "mqtt_bridge_off": "MQTT 센서 입력이 꺼져 있습니다. 먼저 켜세요.",
        "unknown_zone": "해당 구역이 더 이상 없습니다. 다른 구역을 선택하세요.",
        "invalid_protection": "센서가 집을 어떻게 보호해야 하는지 선택하세요.",
        "ha_mqtt_not_set_up": "Home Assistant의 MQTT 통합이 설정되지 않았습니다. 먼저 설정 → 기기 및 서비스에서 추가하세요.",
        "broker_disconnected": "Home Assistant가 MQTT 브로커에 연결되어 있지 않습니다. 브로커와 MQTT 통합을 확인하세요."
      },
      "listenEnded": "수신이 중지됨",
      "confirmed": "두 상태가 확인되었습니다.",
      "waiting": "센서를 기다리는 중…",
      "done": "센서 {{count}}개가 추가되었습니다.",
      "listening": "수신 중… {{seconds}}초 남음",
      "autoClears": "{{seconds}}초 후 자동으로 정상으로 돌아옵니다",
      "loadingDevices": "Zigbee2MQTT 기기 목록을 읽는 중…",
      "noDevices": "지원되는 Zigbee2MQTT 센서를 찾지 못했습니다.",
      "willTurnOnInput": "저장하면 MQTT 센서 입력이 켜집니다.",
      "nothingHeard": "아무것도 수신되지 않았습니다. 기기 유형을 확인하고 다시 수신하세요.",
      "triggerNow": {
        "openmqttgateway": "이제 센서를 작동시키세요. 문을 열거나 리모컨 버튼을 누르세요.",
        "rtl_433": "이제 센서를 작동시키세요. 문을 열거나 리모컨 버튼을 누르세요.",
        "generic": "이제 센서를 작동시키세요. 메시지를 보내는 기기가 아래에 나타납니다.",
        "tasmota": "이제 센서를 작동시키세요. 문이나 창문을 열거나 버튼을 누르세요.",
        "esphome": "이제 센서를 작동시키세요. 문이나 창문을 열거나 움직임 센서 앞을 지나가세요.",
        "shelly": "이제 센서를 작동시키세요. 문이나 창문을 열거나 움직임 센서 앞을 지나가세요.",
        "zigbee2mqtt": "이제 센서를 작동시키세요. 문이나 창문을 열거나, 움직임 센서 앞을 걷거나, 버튼을 누르세요.",
        "tasmota_rf": "이제 센서를 작동시키세요. 문을 열거나 리모컨 버튼을 누르세요. RF 센서는 코드를 여러 번 반복해서 보내며 이는 정상입니다."
      },
      "unconfirmedNote": "상태가 하나만 관찰되었습니다. 계속할 수 있지만 먼저 값을 확인하세요.",
      "inputOff": "MQTT 센서 입력이 꺼져 있어 MQTT 센서가 아직 경보에 도달할 수 없습니다.",
      "doOpposite": "이제 반대로 하세요(문이나 창문을 닫으세요). RUBISE가 두 상태를 모두 확인할 수 있습니다.",
      "ecosystemIntro": "센서가 MQTT 메시지를 어디에서 보내나요? RUBISE가 토픽과 값을 자동으로 채워 줍니다.",
      "importIntro": "추가할 센서를 선택하세요. 각 센서에 상태 필드, 열림/닫힘 값, 가용성, 배터리가 자동으로 설정됩니다.",
      "secondCode": "이 코드 바로 뒤에 다른 코드({{code}})가 도착했습니다. 열림과 닫힘 코드가 따로 있는 문 센서라면 이 코드를 닫힘 코드로 사용하세요.",
      "readiness": {
        "blocked": {
          "input": "MQTT 센서 입력이 꺼져 있어 MQTT 센서가 아직 경보에 도달할 수 없습니다.",
          "broker": "Home Assistant가 지금 MQTT 브로커에 연결할 수 없습니다.",
          "haMqtt": "Home Assistant의 MQTT 통합이 아직 설정되지 않아 RUBISE가 MQTT 기기를 수신할 수 없습니다."
        },
        "haMqtt": {
          "fix": "MQTT 설정",
          "label": "Home Assistant MQTT 통합",
          "help": "설정 → 기기 및 서비스에서 MQTT 통합을 추가하세요(예: Mosquitto 브로커 애드온 사용)."
        },
        "title": "시작하기 전에",
        "broker": {
          "fix": "MQTT 설정 열기",
          "label": "MQTT 브로커에 연결됨",
          "help": "브로커가 실행 중인지, MQTT 통합의 주소, 사용자 이름, 비밀번호가 올바른지 확인하세요."
        },
        "input": {
          "label": "RUBISE MQTT 센서 입력",
          "help": "MQTT 브리지와 센서별 바인딩을 켭니다."
        },
        "allReady": "MQTT가 연결되어 있고 센서 입력이 켜져 있습니다."
      },
      "test": {
        "waiting": "센서를 기다리는 중…",
        "message": "메시지",
        "received": "수신됨: {{state}}",
        "policyOff": "경비 중 무시됨: {{modes}}.",
        "policyInstant": "{{mode}}: 경보가 즉시 울립니다.",
        "trigger": {
          "moment": "이제 한 번 작동시키세요. RUBISE가 감지하면 여기에 표시됩니다.",
          "stateful": "이제 한 번 열었다가 닫으세요. RUBISE가 감지하면 여기에 표시됩니다."
        },
        "policyNotify": "언제든 {{group}}에 알림을 보내며 경보를 울리지 않습니다.",
        "policyDelay": "{{mode}}: 경보가 울리기 전에 경비 해제까지 {{seconds}}초가 있습니다.",
        "triggerMany": "각 센서를 한 번씩 작동시키세요. RUBISE가 감지하면 각각 체크 표시가 나타납니다.",
        "sensorAlertsOn": "센서 알림이 꺼져 있었으나 이제 켜졌으므로 위험 알림을 보낼 수 있습니다."
      },
      "protect": {
        "none": "구역 없음",
        "suggested": "추천",
        "notify": "언제든 알림 받기",
        "noAlarmType": "버튼과 리모컨은 경보를 울리지 않습니다. 레시피에서 사용하세요.",
        "noneHelp": "권장하지 않음: 센서가 모든 경비 모드에서 각 모드의 진입 지연으로 작동합니다.",
        "noneWarning": "구역이 없으면 이 센서는 모든 경비 모드에서 활성입니다: {{summary}}.",
        "noTargets": "{{group}}에 아직 아무도 없어 알림이 어디로도 전달되지 않습니다. 알림에서 휴대폰을 추가하세요.",
        "notifyHelp": "경보를 울리지 않습니다. 경비 중이든 아니든 발령될 때마다 {{group}}에 알림을 보냅니다.",
        "introHazard": "연기, 누수, CO 센서는 보통 침입 경보를 울리는 대신 언제든 알림을 보냅니다.",
        "intro": "이 센서가 집을 어떻게 보호해야 하나요? 각 선택지 아래의 줄은 각 경비 모드에서의 동작을 보여 줍니다."
      }
    },
    "zonePolicy": {
      "off": "끄기",
      "instant": "즉시",
      "delay": "경비 해제까지 {{seconds}}초",
      "unassignedWarning": "구역 없음: 모든 경비 모드에서 각 모드의 지연 시간으로 작동합니다. 구역에서 구역을 선택하세요.",
      "autoZone": "{{sensor}} 센서가 처음 신호를 보냈을 때 RUBISE가 {{zone}} 구역에 넣었습니다.",
      "changeZone": "구역 변경"
    }
  },
  "history": {
    "title": "경보 기록",
    "subtitle": "이벤트 로그 · 센서 활동 · 재생",
    "panelFailed": "경보 기록 패널을 불러오지 못했습니다",
    "loading": "불러오는 중...",
    "failedToLoad": "불러오지 못했습니다",
    "failedToLoadData": "데이터를 불러오지 못했습니다",
    "retry": "다시 시도",
    "refresh": "새로고침",
    "csvLabel": "CSV",
    "exportCsv": "CSV 내보내기",
    "print": "인쇄",
    "choosePrint": "인쇄할 항목 선택",
    "theme": "테마",
    "noDataTitle": "아직 데이터가 없습니다",
    "noDataDetail": "경보 시스템을 사용하면 이벤트가 여기에 표시됩니다.",
    "newActivity": "새로운 경보 활동이 감지되었습니다",
    "dismiss": "닫기",
    "tabs": {
      "timeline": "타임라인",
      "timelineShort": "시간",
      "alarms": "경보",
      "alarmsShort": "경보",
      "sensors": "센서",
      "sensorsShort": "센서",
      "users": "사용자",
      "usersShort": "사용자",
      "heatmap": "히트맵",
      "heatmapShort": "히트",
      "maintenance": "유지 관리",
      "maintenanceShort": "관리"
    },
    "date": {
      "today": "오늘"
    },
    "common": {
      "unknown": "알 수 없음",
      "unknownMode": "알 수 없는 모드",
      "unknownSensor": "알 수 없는 센서",
      "unknownAction": "알 수 없는 동작",
      "eventSingular": "이벤트 {{count}}건",
      "eventPlural": "이벤트 {{count}}건",
      "triggerSingular": "발령 {{count}}건",
      "triggerPlural": "발령 {{count}}건",
      "itemSingular": "일치하는 항목 {{count}}개",
      "itemPlural": "일치하는 항목 {{count}}개",
      "itemForDaySingular": "이 날에 일치하는 항목 {{count}}개",
      "itemForDayPlural": "이 날에 일치하는 항목 {{count}}개",
      "noEvents": "이벤트 없음"
    },
    "themes": {
      "light": "밝게",
      "dark": "어둡게",
      "system": "시스템"
    },
    "themeFamilies": {
      "current": "현재 테마",
      "blue": "파랑 / 기본",
      "noir": "느와르",
      "red": "빨강",
      "gold": "금색",
      "green": "초록",
      "pink": "분홍",
      "barebones": "최소 모드"
    },
    "modes": {
      "disarmed": "해제됨",
      "armed_home": "재택",
      "armed_away": "외출",
      "armed_night": "야간",
      "armed_vacation": "휴가",
      "armed_custom_bypass": "사용자 지정 우회",
      "triggered": "경보 발령",
      "pending": "대기 중",
      "arming": "경비 설정 중"
    },
    "contexts": {
      "instant": "즉시",
      "triggered": "경보 발령"
    },
    "results": {
      "success": "성공",
      "failure": "실패",
      "blocked": "차단됨",
      "warn": "경고",
      "cancelled": "취소됨"
    },
    "actions": {
      "arm_home": "재택 경비 설정",
      "arm_away": "외출 경비 설정",
      "arm_night": "야간 경비 설정",
      "arm_vacation": "휴가 경비 설정",
      "arm_custom_bypass": "사용자 지정 우회 경비 설정",
      "disarm": "경비 해제",
      "set_pin": "PIN 설정",
      "set_delays": "지연 시간 설정",
      "failed_pin": "PIN 실패",
      "locked_out": "시스템 잠금",
      "locked": "거부됨(시스템 잠김)",
      "command_pin_cancelled": "PIN 입력 취소됨",
      "history_purge_recoverable": "기록 완전 삭제됨",
      "history_cleanup": "기록 정리",
      "history_restore": "기록 복원됨",
      "history_recovery_deleted": "복구 스냅샷 삭제됨",
      "history_settings_update": "기록 설정 업데이트됨",
      "armed_with_open_sensors": "열린 센서가 있는 상태로 경비 설정",
      "entry_delay_started": "진입 지연 시작",
      "configuration_updated": "설정 업데이트됨",
      "configuration_auto_configured": "센서가 자동으로 설정됨",
      "configuration_created": "설정 항목 생성됨",
      "configuration_deleted": "설정 항목 삭제됨",
      "tag_run": "태그 사용됨"
    },
    "timeline": {
      "filters": {
        "trigger": "경보 발령",
        "trigger_event": "발령된 센서",
        "sensor": "센서 이벤트",
        "user": "경비 설정 / 해제",
        "system": "시스템"
      },
      "types": {
        "trigger": "경보 발령",
        "trigger_event": "발령된 센서",
        "sensor": "센서 이벤트",
        "user": "사용자 동작",
        "system": "시스템 이벤트"
      },
      "openCalendar": "달력 열기",
      "calendar": "달력",
      "noMatchingEvents": "현재 필터와 일치하는 이벤트가 없습니다.",
      "replay": "재생",
      "session": "세션",
      "details": {
        "mode": "모드",
        "sensor": "센서",
        "events": "이벤트",
        "closed": "닫힘",
        "zone": "구역",
        "context": "맥락",
        "id": "ID",
        "type": "유형",
        "event": "이벤트",
        "state": "상태",
        "time": "시간",
        "user": "사용자",
        "action": "동작",
        "result": "결과",
        "details": "상세 정보"
      }
    },
    "alarms": {
      "noTriggers": "아직 기록된 경보 발령이 없습니다.",
      "noSubEvents": "기록된 하위 이벤트가 없습니다."
    },
    "sensors": {
      "noActivity": "아직 기록된 센서 활동이 없습니다."
    },
    "users": {
      "noActivity": "아직 기록된 사용자 활동이 없습니다.",
      "correctPinLockout": "올바른 PIN - 잠금 적용됨",
      "failedAttemptBefore": "올바른 코드 입력 전 실패 {{count}}회",
      "failedAttemptsBefore": "올바른 코드 입력 전 실패 {{count}}회",
      "timestamp": "타임스탬프",
      "userId": "사용자 ID",
      "details": "상세 정보",
      "pinEntered": "입력된 PIN",
      "digits": "{{count}}자리",
      "note": "참고",
      "validPinRejected": "올바른 PIN이 거부됨 - 시스템 잠금 활성",
      "unknown": "알 수 없음",
      "pinFailures": "PIN 실패",
      "episode": "연속 실패 {{number}}",
      "attemptSingular": "{{count}}회 시도",
      "attemptPlural": "{{count}}회 시도",
      "lockedDuration": "{{duration}} 동안 잠김",
      "noLockout": "잠금 없음",
      "failedAttempts": "실패한 시도",
      "systemLocked": "시스템 잠김",
      "duringLockout": "잠금 중",
      "correctPin": "올바른 PIN",
      "accessRejected": "접근 거부됨",
      "correctPinBadge": "올바른 PIN"
    },
    "heatmap": {
      "noData": "히트맵에 사용할 센서 데이터가 없습니다.",
      "activeSensors": "활성 센서",
      "events": "이벤트",
      "anomalies": "이상 항목",
      "days": "{{count}}일",
      "sensor": "센서",
      "eventSingular": "이벤트 {{count}}건",
      "eventPlural": "이벤트 {{count}}건",
      "noEvents": "이벤트 없음",
      "anomaly": "이상 항목",
      "lastSeen": "마지막 감지",
      "avgInterval": "평균 간격",
      "samples": "샘플",
      "pattern": "패턴",
      "activeDays": "활성 일수",
      "totalEvents": "전체 이벤트",
      "stateBreakdown": "상태 내역",
      "lessThanOneDay": "1일 미만",
      "avgDays": "{{count}}일",
      "inRange": "범위 내 {{count}}건",
      "activeInRange": "범위 내 활성",
      "trackedAnalytics": "추적 중인 분석",
      "hiddenRows": "숨겨진 행",
      "showAllAnalytics": "모든 분석 행 표시",
      "showAllAnalyticsHelp": "선택한 범위에서 센서 활동이 없었더라도 추적 중인 분석 행을 포함합니다.",
      "hide": "숨기기",
      "hideFromHeatmap": "히트맵에서 숨기기",
      "noActivityInRange": "선택한 {{days}}일 범위에서 활동이 있는 센서가 없습니다. 오래된 추적 센서를 확인하려면 모든 분석 행 표시를 사용하세요.",
      "status": {
        "current": "현재",
        "inactive": "비활성",
        "removed": "제거됨",
        "history_only": "기록만",
        "analytics_only": "분석만",
        "hidden": "숨김"
      }
    },
    "calendar": {
      "previousMonth": "이전 달",
      "nextMonth": "다음 달",
      "close": "닫기",
      "latest": "최신",
      "activeDaySingular": "이번 달 활동일 {{count}}일",
      "activeDayPlural": "이번 달 활동일 {{count}}일",
      "noActivityThisMonth": "이번 달 활동 없음",
      "jumpHere": "{{date}} - 여기로 이동",
      "weekdays": {
        "su": "일",
        "mo": "월",
        "tu": "화",
        "we": "수",
        "th": "목",
        "fr": "금",
        "sa": "토",
        "mon": "월",
        "tue": "화",
        "wed": "수",
        "thu": "목",
        "fri": "금",
        "sat": "토",
        "sun": "일"
      }
    },
    "replay": {
      "title": "재생 모드",
      "stop": "중지",
      "noEvents": "재생할 이벤트가 없습니다."
    },
    "printDialog": {
      "title": "{{title}} 인쇄",
      "description": "인쇄 미리보기가 생성되기 전에 포함할 날짜와 항목 유형을 선택하세요.",
      "allDays": "모든 날짜",
      "latest7": "최근 7일",
      "latest30": "최근 30일",
      "clearDays": "날짜 선택 해제",
      "allTypes": "{{type}} 전체",
      "clearTypes": "{{type}} 선택 해제",
      "daysHelp": "실제로 인쇄하려는 날짜만 남기도록 보관 기록을 줄이세요.",
      "typesHelp": "이 보고서에 중요한 행 분류만 남기세요.",
      "noFilters": "이 탭에는 현재 추가 인쇄 필터가 없으므로 전체 보기가 인쇄됩니다.",
      "cancel": "취소",
      "print": "인쇄",
      "defaultRecentNote": "인쇄 미리보기가 가볍게 유지되도록 기본값은 최근 7일입니다. 전체 보관 기록이 필요하면 모든 날짜로 전환하세요.",
      "allRowsSummary": "현재 탭의 모든 행",
      "allDaysSummary": "모든 날짜",
      "allTypesSummary": "모든 항목 유형",
      "unableToPrepare": "인쇄 필터를 준비할 수 없습니다",
      "printFailed": "인쇄 실패",
      "noDataForView": "이 보기에 데이터가 없습니다.",
      "documentTitle": "경보 기록 - {{title}}",
      "eventLog": "RUBISE Home Alarm 이벤트 로그",
      "printed": "인쇄: {{time}}",
      "rows": "행: {{count}}",
      "footer": "RUBISE Home Alarm 기록 패널에서 생성되었습니다."
    },
    "printDatasets": {
      "timeline": "타임라인",
      "alarms": "경보",
      "sensors": "센서",
      "users": "사용자",
      "heatmap": "히트맵({{days}}일)",
      "days": "일",
      "itemTypes": "항목 유형",
      "timelineItemTypes": "타임라인 항목 유형",
      "alarmItemTypes": "경보 항목 유형",
      "sensorEventTypes": "센서 이벤트 유형",
      "userActionTypes": "사용자 동작 유형",
      "daysColumns": "일 / 열",
      "sensorStatus": "센서 상태",
      "triggerSummary": "발령 요약",
      "anomalySensors": "이상 센서",
      "activeSensors": "활성 센서",
      "idleSensors": "유휴 센서",
      "statusAnomaly": "이상",
      "statusActive": "활성",
      "statusIdle": "유휴"
    },
    "csv": {
      "ts": "타임스탬프",
      "type": "유형",
      "title": "제목",
      "start": "시작",
      "mode": "모드",
      "initialSensor": "최초 센서",
      "eventTs": "이벤트 타임스탬프",
      "eventSensor": "이벤트 센서",
      "zone": "구역",
      "context": "맥락",
      "day": "일",
      "sensorId": "센서 ID",
      "sensorName": "센서 이름",
      "sensorType": "센서 유형",
      "event": "이벤트",
      "state": "상태",
      "userId": "사용자 ID",
      "userName": "사용자 이름",
      "action": "동작",
      "result": "결과",
      "details": "상세 정보",
      "time": "시간",
      "sensor": "센서",
      "id": "ID",
      "total": "합계",
      "lastSeen": "마지막 감지",
      "status": "상태"
    },
    "maintenance": {
      "title": "기록 유지 관리",
      "description": "오래된 활동을 정리하고, 보존 기간을 관리하고, 최근 유지 관리 변경 사항을 복구합니다. 타임라인이 계속 기본 기록 보기입니다.",
      "adminPin": "관리자 PIN",
      "retention": {
        "title": "보존 정책",
        "description": "RUBISE가 표시되는 기록과 복구 스냅샷을 얼마나 오래 보관할지 선택하세요. 보존 기간은 30일 이상으로 고정되며, 보안 이벤트만 -1로 영구 보관할 수 있습니다.",
        "security": "보안 이벤트 보존 일수",
        "foreverHint": "보안 이벤트를 영구 보관하려면 -1을 사용하세요. 그 밖의 값은 30일 이상으로 유지됩니다.",
        "sensorActivity": "센서 활동 보존 일수",
        "heatmap": "히트맵 분석 보존 일수",
        "recovery": "복구 가능한 완전 삭제 일수",
        "minimumHelp": "최소 30일.",
        "recoveryHelp": "최소 30일. 복구 스냅샷은 이 보존 정책에 따라 만료되며 여기서 수동으로 삭제되지 않습니다.",
        "flushInterval": "기록 저장 간격(초)",
        "flushIntervalHelp": "2~60초, 기본값 10. 전원이 끊기면 저장되지 않은 정보성 기록이 사라질 수 있습니다. 보안 카운터와 수신 확인은 즉시 저장됩니다.",
        "mergeInterval": "기록 병합 간격(분)",
        "mergeIntervalHelp": "1~1440분, 기본값 15. 병합 중에도 저널 저장은 계속됩니다.",
        "rfLearningHelp": "이 간격은 RF 학습에도 적용됩니다. 기록 보존은 RF 학습 데이터를 삭제하지 않습니다."
      },
      "counts": {
        "visibleEvents": "표시되는 이벤트",
        "alarmTriggers": "경보 발령",
        "sensorActivity": "센서 활동",
        "sensorProfiles": "센서 프로필",
        "visible_events": "표시되는 이벤트",
        "activity_days": "활동 일수",
        "activity_events": "활동 이벤트",
        "user_activity_days": "사용자 활동 일수",
        "user_events": "사용자 이벤트",
        "alarm_triggers": "경보 발령",
        "alarm_trigger_events": "발령 이벤트",
        "sensor_stats": "센서 프로필",
        "activity_sessions": "활동 세션",
        "heatmap_analytics": "히트맵 분석",
        "security_events": "보안 이벤트",
        "internalDiagnostics": "내부 진단"
      },
      "scopes": {
        "sensorActivity": "센서 활동",
        "sensorActivityHelp": "타임라인과 센서에서 오래된 센서 활동 행을 제거합니다.",
        "heatmapAnalytics": "히트맵 분석",
        "heatmapAnalyticsHelp": "히트맵에서 오래된 센서 프로필 분석을 제거합니다.",
        "securityEvents": "보안 이벤트",
        "securityEventsHelp": "경보 발령과 사용자/관리자 감사 행을 포함합니다. 의도적인 유지 관리에만 사용하세요."
      },
      "cleanup": {
        "title": "정리 도우미",
        "description": "정리하기 전에 오래된 기록을 미리 봅니다. 무엇이든 제거하기 전에 복구 스냅샷이 생성됩니다.",
        "olderThan": "다음 일수보다 오래된 기록 제거",
        "securityWarning": "보안 기록은 감사에 민감합니다. 오래된 경보 및 사용자 기록을 의도적으로 정리하려는 경우에만 포함하세요.",
        "confirmSecurity": "이 정리에 보안 이벤트가 포함됨을 이해합니다.",
        "olderThanHelp": "최소 14일. 무엇이 제거될지 정확히 확인하려면 먼저 미리보기를 하세요.",
        "fullWarning": "이 정리는 현재 표시되는 모든 기록을 제거합니다. 완전 삭제와 같은 정리를 의도한 경우에만 사용하세요.",
        "confirmFull": "이 정리가 현재 표시되는 모든 기록을 제거함을 이해합니다."
      },
      "purge": {
        "title": "복구 가능한 완전 삭제",
        "description": "설정된 복구 기간 동안 복구 스냅샷을 유지하면서 표시되는 기록을 즉시 지웁니다.",
        "warning": "현재 기록 패널 데이터가 즉시 숨겨집니다. 이 탭에서 복원할 수 있도록 복구 스냅샷이 임시로 보관됩니다.",
        "confirm": "지금 표시되는 기록이 지워짐을 이해합니다.",
        "confirmHelp": "복구 스냅샷은 보존 정책에 따라 만료될 때까지 유지됩니다.",
        "quotaTitle": "월간 완전 삭제 한도",
        "quotaHelp": "{{month}}에 복구 가능한 완전 삭제가 {{limit}}회 중 {{remaining}}회 남았습니다.",
        "quotaBlocked": "월간 복구 가능한 완전 삭제 한도에 도달했습니다. 새 완전 삭제 스냅샷은 다음 달까지 차단됩니다."
      },
      "preview": {
        "title": "미리보기",
        "cutoff": "{{days}}일보다 오래된 기록 중 {{total}}개 항목이 영향을 받습니다.",
        "total": "{{total}}개 항목이 영향을 받습니다."
      },
      "recovery": {
        "title": "복구 스냅샷",
        "description": "스냅샷은 복구 가능한 완전 삭제 또는 정리 전에 만들어지며 자동으로 만료됩니다.",
        "snapshotTitle": "스냅샷 {{id}}",
        "created": "생성: {{time}}",
        "expires": "만료: {{time}}",
        "empty": "사용 가능한 복구 스냅샷이 없습니다.",
        "additiveHelp": "복원은 추가 방식입니다. 더 새로운 항목을 대체하지 않고 복구된 행을 현재 기록에 병합합니다.",
        "retentionManagedHelp": "스냅샷은 이 유지 관리 UI가 아니라 보존 정책으로만 제거됩니다."
      },
      "actions": {
        "saveSettings": "보존 설정 저장",
        "previewCleanup": "정리 미리보기",
        "runCleanup": "정리 실행",
        "previewPurge": "완전 삭제 미리보기",
        "purgeVisible": "표시된 기록 완전 삭제",
        "restoreMerge": "병합 복원",
        "restoreReplace": "교체 복원",
        "deleteSnapshot": "스냅샷 삭제",
        "restoreSnapshot": "스냅샷 복원"
      },
      "messages": {
        "settingsSaved": "기록 설정이 저장되었습니다.",
        "purgeComplete": "표시된 기록이 완전 삭제되었으며 복구할 수 있습니다.",
        "cleanupComplete": "기록 정리가 완료되었습니다.",
        "restoreComplete": "복구 스냅샷이 복원되었습니다.",
        "snapshotDeleted": "복구 스냅샷이 삭제되었습니다.",
        "heatmapSensorUnhidden": "히트맵 행이 복원되었습니다."
      },
      "errors": {
        "noHass": "Home Assistant API가 준비되지 않았습니다.",
        "loadFailed": "기록 유지 관리 데이터를 불러오지 못했습니다.",
        "saveFailed": "기록 설정을 저장하지 못했습니다.",
        "previewFailed": "유지 관리 동작을 미리 볼 수 없었습니다.",
        "purgeFailed": "표시된 기록을 완전 삭제하지 못했습니다.",
        "cleanupFailed": "정리를 실행하지 못했습니다.",
        "restoreFailed": "복구 스냅샷을 복원하지 못했습니다.",
        "deleteFailed": "복구 스냅샷을 삭제하지 못했습니다.",
        "heatmapDisplayFailed": "히트맵 표시 설정을 업데이트하지 못했습니다."
      },
      "adminPinAction": "보호된 동작용 관리자 PIN",
      "adminPinActionHelp": "설정 저장, 정리 실행, 표시된 기록 완전 삭제, 스냅샷 복원에 필요합니다. 미리보기 동작에는 PIN이 필요하지 않습니다.",
      "pinRequired": "이 보호된 동작을 실행하려면 관리자 PIN을 입력하세요.",
      "heatmapDisplay": {
        "title": "히트맵 표시",
        "description": "기록이나 센서 분석을 삭제하지 않고 히트맵에 표시할 분석 행을 관리합니다.",
        "explanation": "이제 히트맵은 기본적으로 선택한 범위에서 활동이 있는 센서를 표시합니다. 숨겨진 행은 표시에서만 숨겨지며, 경보 기록과 히트맵 분석은 보존 정리로 제거될 때까지 유지됩니다.",
        "analyticsRetentionHelp": "히트맵 분석 보존은 위의 보존 정책으로 제어되며 7/14/30일 히트맵 보기 범위와는 별개입니다.",
        "hiddenTitle": "숨겨진 히트맵 행",
        "hiddenEmpty": "숨겨진 히트맵 행이 없습니다.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "숨김 해제"
      }
    },
    "appearancePreview": {
      "alarm": "경보 발령",
      "sensor": "센서 활동",
      "user": "사용자 동작",
      "title": "모양 미리보기"
    },
    "eventColorModes": {
      "themed": "선택한 테마에 맞추기",
      "semantic": "분류 색상 유지"
    },
    "appearance": "모양",
    "themeFamily": "색상 테마",
    "navigation": "기록 보기",
    "eventColors": "이벤트 색상",
    "search": "기록 검색",
    "colorMode": "밝은 모드 및 어두운 모드",
    "appearanceDescriptions": {
      "semantic": "경보, 센서, 사용자 색상을 구분하여 이벤트 분류를 바로 알아볼 수 있게 합니다.",
      "themed": "레이블, 아이콘, 접근성 텍스트는 유지하면서 이벤트 강조 색에 선택한 색상 테마를 사용합니다.",
      "family": "이벤트의 의미는 바꾸지 않고 패널 표면, 테두리, 강조 색, 차트, 선택한 컨트롤을 변경합니다."
    },
    "searchPlaceholder": "이름, 동작, 센서, 모드, 결과 검색"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 경보 발령",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 경비 설정됨",
      "message": "모드: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 경비 설정됨",
      "message": "{{user_name}}님이 경보를 경비 설정했습니다 · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 경비 해제됨",
      "message": "시스템이 해제되었습니다"
    },
    "alarm_disarmed_by": {
      "title": "🔓 경비 해제됨",
      "message": "{{user_name}}님이 경보를 해제했습니다"
    },
    "failed_pin": {
      "title": "⚠️ PIN 시도 실패",
      "message": "무단 접근 가능성"
    },
    "locked_out": {
      "title": "🔒 시스템 잠김",
      "message": "시도 횟수가 너무 많습니다. {{lockout_text}} 동안 잠깁니다"
    },
    "sos_triggered": {
      "title": "SOS / 강요 경보",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 센서 무응답",
      "message": "{{sensor}}: {{days}}일 동안 비활성"
    },
    "sensor_alert": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor}}: 활동 감지"
    },
    "sensor_alert_open": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor_name}}이(가) 열렸습니다"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor_name}}: 움직임 감지"
    },
    "sensor_alert_water": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor_name}}: 물 감지"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor_name}}: 연기 감지"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 센서 알림",
      "message": "{{sensor_name}}: 가스 감지"
    },
    "sensor_alert_test": {
      "title": "🧪 테스트 알림",
      "message": "{{rule_name}} 테스트입니다. 경보는 발령되지 않았습니다."
    },
    "alarm_still_active": {
      "title": "🚨 경보가 계속 활성 중",
      "message": "경보가 {{duration_text}} 동안 활성 상태입니다."
    },
    "alarm_escalation": {
      "title": "경보 에스컬레이션",
      "message": "{{duration_text}} 경과 후에도 경보가 계속 활성 상태입니다."
    },
    "sos_escalation": {
      "title": "SOS 에스컬레이션",
      "message": "SOS / 강요 사건이 {{duration_text}} 경과 후에도 계속 활성 상태입니다."
    },
    "duress_escalation": {
      "title": "SOS 에스컬레이션",
      "message": "SOS / 강요 사건이 {{duration_text}} 경과 후에도 계속 활성 상태입니다."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 경보 발령",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 긴급 상황 진행 중",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 긴급 상황 진행 중",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "경비 해제 수락됨",
      "message": "알림 동작으로 경보가 해제되었습니다."
    },
    "alarm_action_disarm_rejected": {
      "title": "경비 해제 거부됨",
      "message": "알림 동작으로 경보를 해제할 수 없었습니다."
    },
    "sos_action_clear_accepted": {
      "title": "SOS 종료됨",
      "message": "SOS 사건이 종료되었습니다."
    },
    "sos_action_clear_rejected": {
      "title": "SOS 종료 거부됨",
      "message": "SOS 사건을 종료할 수 없었습니다."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 확인됨",
      "message": "SOS 사건이 확인되었습니다. 긴급 상황이 해결되면 종료하세요."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 확인 거부됨",
      "message": "SOS 사건을 확인할 수 없었습니다."
    },
    "notification_action_expired": {
      "title": "동작 만료됨",
      "message": "이 PIN 없는 알림 동작이 만료되었습니다. 현재 상태는 RUBISE Home Alarm을 열어 확인하세요."
    },
    "notification_action_no_longer_applies": {
      "title": "동작이 더 이상 적용되지 않음",
      "message": "이 알림 동작은 현재 경보 또는 사건 상태와 더 이상 일치하지 않습니다."
    },
    "alarm_still_triggered_reminder": {
      "title": "경보가 계속 발령 중",
      "message": "경보가 {{duration_text}} 동안 발령 중입니다. 최근 센서: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "경보가 계속 발령 중",
      "message": "경보가 {{duration_text}} 동안 발령 중입니다. 최근 센서: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {{incident_id}}: {{duration_text}} 동안 활성 상태입니다."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {{incident_id}}: {{duration_text}} 동안 활성 상태입니다."
    },
    "duress_still_active_reminder": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {{incident_id}}: {{duration_text}} 동안 활성 상태입니다."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {{incident_id}}: {{duration_text}} 동안 활성 상태입니다."
    },
    "entry_delay_started": {
      "title": "진입 지연 시작",
      "message": "{{alarm_state_label}} 상태에서 {{sensor_name}}이(가) 열렸습니다. 경보를 막으려면 {{remaining_text}} 이내에 경비를 해제하세요."
    },
    "entry_delay_started_actionable": {
      "title": "진입 지연 시작",
      "message": "{{alarm_state_label}} 상태에서 {{sensor_name}}이(가) 열렸습니다. 경보를 막으려면 {{remaining_text}} 이내에 경비를 해제하세요."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "진입 지연 해제됨",
      "message": "진입 지연 경고가 해제되었습니다."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "진입 지연 해제 거부됨",
      "message": "알림 동작으로 진입 지연 경고를 해제할 수 없었습니다."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "빠른 경비 사용 가능",
      "message": "{{departure_entity_name}}: 집을 떠났습니다. 눌러서 {{mode_label}}(으)로 경비를 설정하세요."
    },
    "smart_arm_confirmation": {
      "title": "경비를 설정할까요?",
      "message": "{{rule_name}}: {{mode_label}}(으)로 경비 설정을 요청합니다."
    },
    "phone_departure_arm_success": {
      "title": "경보 {{mode_label}} 설정됨",
      "message": "{{departure_subjects}} 외출 후 {{time}}에 휴대폰 이탈로 경보가 경비 설정되었습니다."
    },
    "phone_departure_arm_blocked": {
      "title": "경비 설정 요청이 적용되지 않음",
      "message": "경보가 이미 {{current_mode}}(으)로 경비 중입니다. 모드를 바꾸려면 해제한 후 다시 경비를 설정하세요."
    },
    "phone_departure_arm_failed": {
      "title": "이탈 경비 설정 실패",
      "message": "이탈 후 {{mode_label}}을(를) 요청할 수 없었습니다. 사유: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "이탈 경비 설정 건너뜀",
      "message": "{{profile_name}}: 경비 설정을 요청하지 않았습니다. 사유: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "경비 설정 요청이 적용되지 않음",
      "message": "경보가 이미 {{current_mode}}(으)로 경비 중입니다. 모드를 바꾸려면 해제한 후 다시 경비를 설정하세요."
    },
    "sensor_battery_low": {
      "title": "🪫 배터리 부족",
      "message": "{{sensor}}: 배터리 부족"
    },
    "sensor_offline": {
      "title": "📴 센서 오프라인",
      "message": "{{sensor}}: 보고가 중단됨"
    },
    "sensor_tamper": {
      "title": "⚠️ 센서 변조",
      "message": "{{sensor}}: 변조 보고"
    },
    "alarm_action_silence_accepted": {
      "title": "사이렌 꺼짐",
      "message": "사이렌이 꺼졌습니다. 경보는 계속 발령 중입니다."
    },
    "alarm_action_silence_rejected": {
      "title": "사이렌이 꺼지지 않음",
      "message": "알림 동작으로 사이렌을 끌 수 없었습니다."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 열린 센서가 있는 상태로 경비 설정",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "카드 크기",
        "description": "대시보드, 태블릿 또는 벽걸이 패널에 맞게 개요 경보 카드의 크기를 조정합니다.",
        "custom": "사용자 지정 크기",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / 강요 표시",
        "description": "스마트 경보 카드가 활성 긴급 사건을 표시하는 방식을 제어합니다. 무음 강요는 명시적으로 켜지 않으면 숨겨집니다.",
        "showSosIncidents": {
          "label": "SOS 사건 표시",
          "description": "눈에 보이는 SOS 또는 경고음 긴급 호출 사건을 카드에 표시합니다."
        },
        "showDuressIncidents": {
          "label": "강요 사건 표시",
          "description": "이 카드에 무음 강요 사건을 표시합니다. 공유 또는 공개 대시보드에서는 꺼 두세요."
        },
        "showButton": {
          "label": "눈에 보이는 SOS 버튼 표시",
          "description": "길게 눌러 확인하는 SOS 버튼을 추가합니다. 실수로 긴급 호출이 실행되지 않도록 기본적으로 꺼져 있습니다."
        },
        "holdSeconds": {
          "label": "SOS 버튼 누르는 시간",
          "description": "확인 화면이 나타나기 전에 눈에 보이는 SOS 버튼을 눌러야 하는 시간입니다."
        },
        "showAcknowledge": {
          "label": "확인 동작 표시",
          "description": "백엔드 정책이 허용하는 경우 카드에서 활성 사건을 확인할 수 있게 합니다."
        },
        "showClear": {
          "label": "종료 동작 표시",
          "description": "백엔드 정책이 허용하는 경우 카드에서 활성 사건을 종료할 수 있게 합니다."
        }
      }
    },
    "editor": {
      "size": "카드 크기",
      "custom": "사용자 지정",
      "customSize": "사용자 지정 크기",
      "theme": "테마",
      "matchThemeElements": "컨트롤을 테마에 맞추기",
      "themeGlow": "테마 글로우",
      "everyday": "일상",
      "appearance": "외관",
      "changed": "변경됨",
      "showHeaderIcon": "헤더 아이콘 표시",
      "pinTakeoverEnabled": "PIN 확인 화면",
      "pinTakeoverTimeout": "PIN 확인 제한 시간",
      "keypadButtonSize": "키패드 버튼 크기",
      "keypadDensity": "키패드 간격",
      "advancedKeypad": "키패드 옵션",
      "keypadMode": "키패드 동작",
      "activeSensorLimit": "표시할 활성 센서 수",
      "recentActivityLimit": "표시할 최근 활동 수",
      "general": "일반",
      "entity": "엔티티",
      "name": "이름",
      "content": "콘텐츠",
      "keypadPin": "키패드 및 PIN",
      "feedback": "피드백"
    },
    "keypad": {
      "size": {
        "auto": "자동",
        "small": "작게",
        "medium": "보통",
        "large": "크게",
        "xl": "매우 크게",
        "custom": "사용자 지정"
      },
      "density": {
        "compact": "촘촘하게",
        "balanced": "균형",
        "comfortable": "여유롭게"
      }
    },
    "takeover": {
      "title": "명령 확인",
      "prompt": "{{action}}을(를) 확인하려면 올바른 PIN을 입력하세요.",
      "cancel": "취소",
      "ok": "확인",
      "timeout": "{{seconds}}초 후 취소됨",
      "accepted": "명령이 수락되었습니다",
      "cancelled": "PIN 입력이 취소되었습니다",
      "expired": "PIN 입력 시간이 초과되었습니다",
      "invalidPin": "잘못된 PIN",
      "lockedOut": "잠김",
      "commandRejected": "명령이 거부되었습니다"
    },
    "layouts": {
      "monitorLabel": "센서 모니터",
      "recentCount": "최근 {{count}}건"
    },
    "sos": {
      "title": "SOS 사건 진행 중",
      "duressTitle": "긴급 사건 진행 중",
      "active": "활성",
      "acknowledged": "확인됨",
      "activeFor": "{{time}} 동안 활성",
      "source": "출처: {{source}}",
      "acknowledge": "확인",
      "acknowledgeWithPin": "PIN으로 확인",
      "clear": "종료",
      "clearWithPin": "PIN으로 종료",
      "acknowledgeCommand": "SOS 사건 확인",
      "clearCommand": "SOS 사건 종료",
      "noActiveIncident": "활성 SOS 사건 없음",
      "button": "SOS",
      "buttonAria": "길게 눌러 SOS 긴급 상황 시작",
      "buttonHold": "{{seconds}}초 누르기",
      "behaviors": {
        "silent_duress": "무음 강요",
        "silent_disarm": "무음 강요",
        "loud_panic": "경고음 긴급 호출",
        "incident_only": "사건만 기록",
        "trigger_alarm": "경보 발령",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "마지막 활동:",
      "lastActivityShortLabel": "마지막:"
    },
    "more": {
      "showAll": "모두 보기",
      "back": "뒤로",
      "close": "닫기",
      "recentActivityTitle": "최근 활동",
      "activeSensorsTitle": "활성 센서",
      "count": "항목 {{count}}개"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "활동 시간",
        "elapsed": "경과 시간",
        "clock": "시계 시간",
        "both": "둘 다"
      },
      "moreViewMode": {
        "label": "상세 보기",
        "takeover": "카드 화면",
        "dialog": "팝업"
      },
      "iconUrl": {
        "label": "사용자 지정 아이콘 URL",
        "description": "선택적 이미지 URL입니다. 사용할 수 없으면 RUBISE 엠블럼이 사용됩니다."
      },
      "hiddenAction": {
        "title": "숨겨진 동작",
        "enabled": "숨겨진 동작 활성화",
        "description": "눈에 보이는 SOS 버튼 없이 긴급/SOS 동작을 실행하는 선택적 숨겨진 제스처입니다.",
        "gesture": "제스처",
        "gestures": {
          "disabled": "비활성화됨",
          "cornerTopLeft": "왼쪽 위 모서리 길게 누르기",
          "cornerTopRight": "오른쪽 위 모서리 길게 누르기",
          "cornerBottomLeft": "왼쪽 아래 모서리 길게 누르기",
          "cornerBottomRight": "오른쪽 아래 모서리 길게 누르기",
          "holdDisarm": "해제 길게 누르기",
          "holdPinButton": "키패드 버튼 길게 누르기"
        },
        "holdSeconds": "누르는 시간",
        "pinButton": "키패드 버튼",
        "confirm": "확인 필요",
        "disarmWarning": "해제 시 PIN 확인이 열리는 경우, 백업으로 키패드 버튼 제스처를 설정하세요."
      }
    },
    "hiddenAction": {
      "ready": "동작 준비됨",
      "confirm": "확인",
      "cancel": "취소",
      "sent": "동작 전송됨",
      "failed": "동작 실패",
      "prompt": "이 동작을 확인하거나 취소하세요."
    },
    "credentialAuth": {
      "ready": "{{user}} 인증됨",
      "nextAction": "다음에 허용되는 경비 설정 또는 해제 동작에 이 자격 증명이 사용됩니다."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "스마트 RUBISE Home Alarm 카드",
      "description": "RUBISE 사용자 지정 카드 리소스를 등록한 다음, 대시보드에 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
      "resource": {
        "title": "카드 리소스",
        "register": "스마트 카드 리소스 등록",
        "check": "리소스 확인",
        "installed": "설치됨",
        "missing": "없음",
        "reloadRequired": "등록됨",
        "manualRequired": "수동 설정 필요",
        "unknown": "알 수 없음",
        "registered": "등록됨",
        "refreshNotice": "리소스가 등록되었습니다. 대시보드 편집기에서 RUBISE 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
        "reloadNotice": "대시보드 편집기에서 RUBISE 카드를 추가하기 전에 Home Assistant를 다시 시작하거나 다시 로드하세요.",
        "refreshHelp": "카드 선택기에 카드가 나타나지 않으면 Home Assistant를 다시 시작하거나 다시 로드한 다음 대시보드 편집기를 다시 여세요.",
        "refreshButton": "Home Assistant 다시 로드",
        "refreshConfirm": "지금 Home Assistant를 다시 로드할까요? 저장하지 않은 대시보드 편집 내용이 사라질 수 있습니다."
      },
      "suggestions": {
        "title": "설정 제안",
        "expert": {
          "title": "전문가",
          "description": "카드 리소스를 등록한 다음, 원하는 대시보드에 카드를 직접 추가하세요."
        },
        "recommended": {
          "title": "권장",
          "description": "RUBISE 스마트 카드를 기본 경보 카드로 사용하세요. 리소스를 등록한 후 개요에 직접 추가합니다. 카드를 하나만 표시하려면 기본 Home Assistant 경보 카드를 직접 제거하거나 숨길 수 있습니다."
        },
        "compatibility": {
          "title": "호환성",
          "description": "두 카드를 모두 사용하세요. 기본 Home Assistant 경보 카드를 표시한 채로 두고 그 옆에 RUBISE 스마트 카드를 추가합니다."
        }
      },
      "manual": {
        "title": "수동 카드 설정",
        "subtitle": "고급/수동 설정을 위한 리소스 URL과 YAML 예시입니다.",
        "resourceUrl": "리소스 URL",
        "resourceType": "리소스 유형",
        "module": "JavaScript 모듈",
        "cardYaml": "카드 YAML",
        "copyResource": "리소스 URL 복사",
        "copyYaml": "카드 YAML 복사",
        "copied": "복사됨"
      }
    },
    "header": {
      "title": "경보 카드",
      "description": "RUBISE 카드 리소스를 등록하고 Home Assistant를 다시 시작하거나 다시 로드한 다음, 대시보드 카드 편집기에서 각 RUBISE 카드를 추가하고 설정하세요.",
      "guidance": "각 대시보드 카드는 고유한 레이아웃, 크기, 테마, 키패드 동작, 센서 표시를 가질 수 있습니다. 카드별 설정이 우선합니다."
    }
  },
  "notificationsHelp": {
    "tab": "도움말",
    "copy": "복사",
    "sections": {
      "rules": "규칙",
      "groups": "그룹",
      "general": "일반",
      "devices": "기기",
      "escalation": "에스컬레이션",
      "quickSetup": "전체 설정",
      "editor": "메시지 편집기",
      "testing": "테스트 체크리스트",
      "troubleshooting": "문제 해결",
      "history": "알림 기록",
      "security": "개인정보 및 보안",
      "overview": "알림 작동 방식",
      "actionable": "동작 가능한 알림",
      "reminders": "계속 발령 중 반복 알림",
      "transports": "대상 유형 및 호환성"
    },
    "copied": "복사됨",
    "historyResults": {
      "failed": {
        "title": "실패",
        "description": "RUBISE가 요청을 시도했지만 실패했거나 시간이 초과되었습니다. 설명은 민감한 정보를 제거한 것입니다."
      },
      "skipped": {
        "title": "건너뜀",
        "description": "대상이 사용 안 함, 비어 있음, 필터링됨, 중복 제거됨 또는 대체되어 RUBISE가 의도적으로 제출하지 않았습니다."
      },
      "pending": {
        "title": "대기 중",
        "description": "요청이 시작되었지만 아직 최종 서비스 결과가 없습니다."
      },
      "accepted": {
        "title": "수락됨",
        "description": "Home Assistant가 notify 서비스 호출을 완료했습니다. 휴대폰에 표시되었거나 사람이 읽었다는 증거는 아닙니다."
      },
      "interrupted": {
        "title": "중단됨",
        "description": "결과를 알기 전에 RUBISE가 재시작되었거나 다시 로드되었습니다."
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant 이벤트",
      "openRubiseTitle": "RUBISE 열기",
      "placeholderTitle": "플레이스홀더",
      "groupsPurposeTitle": "그룹을 사용하는 이유",
      "ruleSeverityTitle": "이벤트 심각도",
      "timerModeTitle": "타이머 반복 알림",
      "alarmEscalationTitle": "경보 에스컬레이션",
      "severityTitle": "심각도 동작",
      "escalationTargetsTitle": "추가 대상",
      "actionableOptionalTitle": "설계상 선택 사항",
      "compatibilityTitle": "호환 모드",
      "clearReplaceTitle": "지운 후 대체",
      "languageTemplatesTitle": "언어 템플릿",
      "rulesPurposeTitle": "이벤트 라우팅 규칙",
      "generalEnableTitle": "알림 사용",
      "groupResolutionTitle": "기기별 확장",
      "activityGatedTitle": "새 활동 필요",
      "replaceIncidentTitle": "사건별 대체",
      "deviceLanguageTitle": "알림 언어",
      "platformTitle": "플랫폼 기능",
      "sosActionsTitle": "SOS 사건 동작",
      "currentRegistryTitle": "현재 이벤트 레지스트리",
      "noPinActionsTitle": "PIN 없는 동작",
      "validationTitle": "미리보기 및 검증",
      "historyRetentionTitle": "보존 및 지우기",
      "generalShortcutsTitle": "설정 바로 가기",
      "writingTitle": "유용한 메시지 작성",
      "emptyGroupTitle": "비어 있거나 사용 안 함 그룹",
      "reminderRepeatTitle": "반복 및 최대 횟수",
      "defaultModeTitle": "기본 알림 모드",
      "deliveryOrderTitle": "동작 확인 순서",
      "deviceTemplatesTitle": "기기별 템플릿",
      "sharedEngineTitle": "공유 전달 엔진 하나",
      "volumeOverrideTitle": "볼륨 및 기기 재정의",
      "reminderEscalationTitle": "반복 알림과 에스컬레이션",
      "sosEscalationTitle": "SOS 및 강요 에스컬레이션",
      "editorDeliveryTitle": "전달 동작 재정의",
      "historyGroupsTitle": "그룹 및 확인된 기기",
      "historyDismissedTitle": "수신됨 및 지워짐 이벤트",
      "historyPrivacyTitle": "메시지 미리보기 및 개인정보",
      "earlyActivityTitle": "간격 이전의 활동",
      "disarmActionTitle": "경비 해제 및 PIN 확인",
      "receiptTitle": "Companion 수신 확인 정책",
      "ruleTemplateDifferenceTitle": "라우팅 규칙과 템플릿",
      "durableActionsTitle": "지속되는 PIN 보호 동작",
      "deliveryKeysTitle": "사용 가능한 전달 동작 키",
      "ruleTargetsTitle": "대상 및 중복 방지",
      "deviceIdentityTitle": "대상 식별 정보 및 전송",
      "editorReceiptTitle": "수신 확인 정책 재정의",
      "groupHistoryTitle": "설정 변경 후의 기록",
      "receiptKeysTitle": "사용 가능한 수신 확인 정책 키",
      "historyReceiptsTitle": "서비스 수락과 수신 확인",
      "deviceLanguageBody": "각 기기는 패널 언어와 독립적으로 자체 언어를 받을 수 있습니다.",
      "compatibilityBody": "대체 지원이 제한적인 기기에는 수명 주기 메시지를 별도로 보냅니다.",
      "groupsPurposeBody": "그룹은 관리자나 긴급 연락처처럼 재사용할 수 있는 수신자 집합을 제공합니다.",
      "historyGroupsBody": "그룹 전송은 확인된 기기마다 레코드 하나를 만들고 원래 경로를 유지합니다.",
      "escalationTargetsBody": "에스컬레이션 대상은 지연 후 연락되며 즉시 알림 대상을 대체하지 않습니다.",
      "openRubiseBody": "RUBISE 열기는 관련 패널로 이동합니다. 그 자체로 경보나 사건 상태를 변경하지 않습니다.",
      "activityGatedBody": "경보가 계속 발령 중인 동안 조건에 맞는 새 센서 활동이 있은 후에만 반복 알림이 전송됩니다.",
      "ruleSeverityBody": "더 구체적인 이벤트 또는 메시지 편집기 재정의가 없으면 심각도가 기기 동작에 영향을 줍니다.",
      "actionableOptionalBody": "알림은 정보 전달용으로 유지할 수 있습니다. 원격 제어가 적절한 경우에만 동작을 켜세요.",
      "templateFallbackDiagram": "기기 재정의\n  -> 언어별 이벤트 재정의\n  -> 기본 이벤트 템플릿\n  -> 안전한 기본 제공 대체",
      "escalationEventBody": "선택적 이벤트는 고급 자동화가 반응할 수 있게 합니다. 고정된 이름을 사용하고 페이로드에 비밀 정보를 넣지 마세요.",
      "sosActionsBody": "SOS 확인 또는 종료 동작은 사건 제어 정책과 설정된 승인 경로를 사용합니다.",
      "clearReplaceBody": "지속되는 동작이나 기록을 무효화하지 않고 더 새로운 단계를 보내기 전에 이전 표시를 지웁니다.",
      "deviceTemplatesBody": "기기 재정의는 엔드포인트 하나에 맞게 특화할 수 있습니다. 공유 문구를 유지 관리할 수 있도록 재정의는 드물게 사용하세요.",
      "ruleTemplateDifferenceBody": "규칙은 이벤트를 누가 받을지를 결정하고, 메시지 편집기는 그들이 무엇을 보는지를 결정하며 전달 동작을 재정의할 수 있습니다.",
      "rulesPurposeBody": "규칙은 각 구조화된 이벤트를 받을 기기나 그룹을 결정합니다. 렌더링된 메시지 제목과는 일치시키지 않습니다.",
      "disarmActionBody": "PIN으로 보호되는 경비 해제는 보안 RUBISE 흐름을 엽니다. PIN은 템플릿이나 알림 기록에 절대 저장되지 않습니다.",
      "validationBody": "각 언어를 미리 보고 의도한 기기, 긴 이름, 동작 레이블, 심각도, 동작, 수신 확인을 테스트하세요.",
      "historyRetentionBody": "지우기는 알림 전달 기록만 제거하며, 경보 기록, SOS 기록, 설정, 사건은 제거하지 않습니다.",
      "noPinActionsBody": "PIN 없는 동작은 명시적인 설정과 제한된 범위가 필요하며, 재사용 가능한 영구 컨트롤이 되어서는 안 됩니다.",
      "replaceIncidentBody": "더 높은 수명 주기 단계가 이전 단계를 시각적으로 대체할 수 있습니다. 경보 발령은 진입 지연보다 항상 더 최신이어야 합니다.",
      "escalationSafety": "에스컬레이션은 추가 사람에게 알리거나 SOS 상태를 드러낼 수 있습니다. 지연, 반복 한도, 수신자, 수신기를 테스트하세요.",
      "historyDismissedBody": "지원되는 수신됨 및 지워짐 타임스탬프는 기기 상호작용의 증거입니다. 지워짐은 닫기 또는 대체를 의미할 수 있습니다.",
      "groupHistoryBody": "기록은 서비스 자격 증명을 보관하지 않고 보존 기간 동안 안전한 대상 및 그룹 이름 스냅샷을 유지합니다.",
      "placeholderBody": "이벤트에 나열된 플레이스홀더만 사용하세요. 관련 없는 데이터를 조용히 삽입하는 대신 누락된 선택적 맥락을 테스트하세요.",
      "quickSetupIntro": "예측 가능한 첫 설정을 위해 이 단계를 순서대로 완료하세요. 에스컬레이션이나 기기 재정의를 추가하기 전에 각 계층을 테스트하세요.",
      "alarmEscalationBody": "해결되지 않은 경보에 대한 지연, 심각도, 추가 대상, 선택적 이벤트, 반복 간격, 최대 반복 횟수를 설정합니다.",
      "sosEscalationBody": "SOS 에스컬레이션은 독립적입니다. 무음 강요는 긴급 상태를 드러낼 수 있으므로 신뢰할 수 있는 대상을 선택하고 워크플로를 테스트하세요.",
      "editorDeliveryBody": "상속은 일반 동작을 유지합니다. 명시적인 무음, 진동 또는 소리는 해당 이벤트 템플릿을 재정의하며 기록에 남습니다.",
      "escalationIntro": "에스컬레이션은 지연 시간이 지난 후에도 경보 또는 SOS 사건이 해결되지 않은 경우에만 실행됩니다. 즉시 알림 대상이 먼저 통보됩니다.",
      "testingIntro": "단순 전달부터 수명 주기 동작까지 테스트하세요. 기본 테스트로는 경보 라우팅, 재정의, 동작, 수신 확인을 증명할 수 없습니다.",
      "emptyGroupBody": "사용 중인 대상이 없는 그룹은 전달할 수 없습니다. RUBISE는 안전한 건너뜀 결과를 기록하며 대체 수신자를 임의로 만들지 않습니다.",
      "historyIntro": "알림 기록은 RUBISE가 대상을 선택한 이유와 확인할 수 있었던 내용을 설명하는 단기 보존 운영 기록입니다.",
      "deviceIdentityBody": "엔드포인트에 대해 검색된 정확한 대상 또는 식별자를 선택하세요. RUBISE 표시 이름은 레이블일 뿐이며, 전달에는 저장된 대상 유형과 전송 식별자가 사용됩니다.",
      "severityBody": "정보, 경고, 심각, 긴급은 무음, 진동, 소리로 확인될 수 있습니다. 메시지 편집기의 명시적 재정의가 우선합니다.",
      "generalShortcutsBody": "일반 바로 가기를 사용해 관련 설정으로 바로 이동하세요. 탭을 전환해도 알림이 가지고 있는 초안 값은 유지됩니다.",
      "reminderRepeatBody": "반복 간격은 이후 반복 알림을 제어합니다. 최대 횟수는 전송을 제한하며, UI에 명시된 경우 0은 해결될 때까지 계속할 수 있습니다.",
      "actionableIntro": "동작 가능한 알림은 경비 해제나 RUBISE 열기 같은 명령을 추가합니다. 요청은 여전히 RUBISE 승인 및 상태 점검을 거칩니다.",
      "timerModeBody": "새 활동이 필요하지 않으면 설정된 간격으로 알립니다. 메시지의 초점은 경보가 얼마나 오래 발령 중인지에 유지됩니다.",
      "actionSecurityWarning": "동작 가능한 알림은 원격 제어로 취급하세요. PIN 보호, 신뢰된 기기, 필요한 최소한의 동작 집합을 우선하세요.",
      "languageTemplatesBody": "한 번에 이벤트 하나와 언어 하나를 편집하세요. 기기 언어가 렌더링할 카탈로그를 선택하며, 누락된 사용자 지정 텍스트는 대체 순서를 따릅니다.",
      "reminderEscalationBody": "반복 알림은 현재 수신자에게 계속 알립니다. 에스컬레이션은 추가 지연 후 다른 수신자에게 연락하거나 자동화 이벤트를 실행할 수 있습니다.",
      "writingBody": "수명 주기 사실을 먼저 쓰고 그다음에 출처와 시간을 쓰세요. 반복 알림에서는 경보 지속 시간이 중심이고 센서 활동은 보조 맥락입니다.",
      "historyReceiptsBody": "수락됨은 Home Assistant가 서비스 호출을 완료했다는 뜻입니다. Companion에서 확인됨은 연관된 앱 이벤트가 도착했다는 뜻입니다. 어느 쪽도 사람이 읽었음을 증명하지 않습니다.",
      "platformBody": "Android와 iOS는 채널, 대체, 수신 확인, 동작이 다릅니다. RUBISE는 라우팅을 일관되게 유지하면서 지원되는 안전한 필드를 적용합니다.",
      "editorIntro": "메시지 편집기는 라우팅 규칙을 바꾸지 않고 등록된 이벤트의 제목, 본문, 동작, 수신 확인 정책, 동작 버튼을 사용자 지정합니다.",
      "earlyActivityBody": "반복 알림 시점 전에도 활동이 관찰될 수 있습니다. 엔진은 제어되지 않는 중복 전송 대신 설정된 타이밍 게이트를 기다립니다.",
      "editorReceiptBody": "상속은 기기 정책을 사용합니다. 수신 확인 요청은 지원되는 Companion App에 상관 이벤트를 요청합니다. 요청 안 함은 기다리지 않습니다.",
      "globalDisableWarning": "알림을 끄면 원격 경고 및 제어 경로가 사라질 수 있습니다. 이 설정에 의존하기 전에 로컬 사이렌과 패널을 별도로 확인하세요.",
      "overrideWarning": "소리 또는 볼륨 재정의는 휴대폰의 일반적인 볼륨이나 집중 모드 기대를 우회할 수 있습니다. 의도적인 긴급 경로에만 사용하고 모든 기기를 테스트하세요.",
      "durableActionsBody": "더 새로운 알림이나 시각적 대체가 이전 PIN 보호 동작을 무효로 만들지 않습니다. 유효한 PIN과 현재 상태가 결과를 결정합니다.",
      "volumeOverrideBody": "플랫폼 재정의 페이로드는 선택한 심각도에서 일반적인 휴대폰 소리 동작을 우회할 수 있습니다. 지원 여부는 운영 체제와 앱 버전에 따라 다릅니다.",
      "securityIntro": "알림은 가구의 상태를 노출하고 원격 제어를 제공할 수 있습니다. 수신자, 동작, 미리보기, 긴급 재정의에 최소 권한을 적용하세요.",
      "historyPrivacyBody": "미리보기 저장은 기본적으로 꺼져 있습니다. PIN, 동작 토큰, 자격 증명, 태그 ID, 좌표, 서비스 비밀 정보, 원시 페이로드는 절대 저장해서는 안 됩니다.",
      "deliveryOrderBody": "RUBISE는 메시지 편집기의 명시적 재정의를 먼저 확인하고, 그다음 이벤트 및 경보 스트림 정책, 심각도 동작, 마지막으로 기기 기본값을 확인합니다.",
      "remindersIntro": "계속 발령 중 반복 알림은 경보가 계속 발령 상태임을 알립니다. 최초의 경보 발령 알림 및 센서 전용 알림과는 별개입니다.",
      "ruleTargetsBody": "이벤트가 필요한 수신자만 선택하세요. 직접 기기와 그룹이 같은 엔드포인트로 확인될 수 있으며, 라우팅은 이벤트와 대상별로 중복 방지를 적용합니다.",
      "groupResolutionBody": "전송 시점에 그룹은 사용 중인 기기로 확장됩니다. 각 대상은 그룹 경로를 유지하면서 자체 언어, 동작, 서비스 호출, 기록 레코드를 받습니다.",
      "defaultModeBody": "경보 발령 이벤트와 더 구체적인 동작이 없는 이벤트는 기기 기본값을 사용합니다. 심각도 레이블은 다른 이벤트를 분류하며 경보 스트림 기본값을 대체하지 않습니다.",
      "currentRegistryBody": "실행 중인 시스템에 등록된 알림 이벤트 정의는 {{count}}개입니다. 기술 ID는 자동화와 문제 해결을 위해 표시되며, 일반 메시지에는 번역된 레이블이 사용됩니다.",
      "receiptBody": "Home Assistant가 수락했다는 것은 notify 호출이 완료되었다는 뜻일 뿐입니다. 지원되는 Companion App은 이후 수신됨 또는 지워짐 이벤트를 내보낼 수 있습니다. 이는 앱 신호이며 사람이 메시지를 읽었다는 증거가 아닙니다.",
      "devicesIntro": "알림 기기는 유형이 있는 Home Assistant 전송 방식으로 뒷받침되는 RUBISE 대상입니다. 언어, 기본 동작, 심각도 동작, 수신 확인 정책, 플랫폼 메타데이터, 기능을 표시 이름과 독립적으로 저장합니다.",
      "entryTriggeredBoundary": "진입 지연은 발령 전 경고일 뿐입니다. 경보가 발령 상태로 전환되면 RUBISE는 경보 발령을 독립적으로 만들고 라우팅합니다. 진입 지연이 이를 억제하거나 대신해서는 안 됩니다.",
      "generalEnableBody": "전역 스위치는 RUBISE 알림 발송을 제어합니다. 끄면 일반 전송이 일시 중지되지만 경보 상태, 사건, 규칙, 기기 레코드, 다른 곳에서 만들어진 Home Assistant 알림은 바뀌지 않습니다.",
      "overviewIntro": "RUBISE는 구조화된 이벤트를 만들고, 규칙과 대상을 확인하고, 알맞은 언어와 템플릿을 렌더링하고, 전달 동작을 적용하고, Home Assistant에 각 notify 서비스를 호출하도록 요청하고, 확인된 기기마다 전달 결과 하나를 기록합니다.",
      "pipelineDiagram": "RUBISE 이벤트\n  -> 이벤트 설정 및 라우팅 규칙\n  -> 그룹 및 기기 확인\n  -> 언어 및 메시지 템플릿\n  -> 심각도 및 전달 동작\n  -> Home Assistant notify 서비스\n  -> 선택적 Companion 수신 확인\n  -> 알림 기록",
      "sharedEngineBody": "경보 수명 주기, SOS, 센서 알림, 반복 알림, 에스컬레이션, 임시 접근, 휴대폰 이탈, 시스템 메시지, 테스트 전송은 모두 같은 기기, 그룹, 동작, 언어, 기록 모델을 사용합니다. 기록 쓰기 실패가 경보나 SOS 알림을 차단해서는 안 됩니다.",
      "mobileAppTransportTitle": "모바일 앱",
      "html5TransportTitle": "브라우저 푸시(HTML5)",
      "notifyEntityTransportTitle": "Notify 엔티티",
      "legacyTransportTitle": "레거시 notify 서비스",
      "eventOutputTransportTitle": "이벤트 출력",
      "transportDiscoveryTitle": "검색 및 소유권",
      "capabilityNegotiationTitle": "기능 인식 전달",
      "transportReceiptTitle": "수락 및 수신 확인의 한계",
      "legacyTransportBody": "notify 엔티티를 제공하지 않는 통합을 위해 명시적으로 설정된 notify 서비스를 호출합니다. 호환성은 유지되지만 서비스별 옵션은 이식 가능한 기능으로 취급되지 않습니다.",
      "transportsIntro": "RUBISE는 여러 Home Assistant 알림 전송 방식을 하나의 라우팅 모델로 정규화합니다. 대상 유형에 따라 사용할 수 있는 전달 기능이 결정되며, 지원되지 않는 기능은 추측하지 않고 생략됩니다.",
      "mobileAppTransportBody": "Companion App 등록이 소유한 notify.mobile_app_* 서비스를 호출합니다. 가장 풍부한 대상 유형이며 동작 가능한 버튼, Android 또는 iOS 전달 옵션, 대체 동작, Companion 수신 이벤트를 지원할 수 있습니다.",
      "transportDiscoveryBody": "검색은 가능한 경우 Home Assistant 레지스트리와 서비스 메타데이터를 사용합니다. 모호한 후보는 직접 검토하세요. RUBISE는 이름 유사도로 소유권을 지정하거나 대상을 다른 가구 기기로 몰래 리디렉션해서는 안 됩니다.",
      "notifyEntityTransportBody": "Home Assistant가 지원하는 notify 동작을 통해 검색된 notify.* 엔티티를 호출합니다. 기능은 엔티티를 소유한 통합에 따라 다르므로, 더 풍부한 지원이 선언되지 않은 한 RUBISE는 이식 가능한 제목 및 메시지 봉투를 보냅니다.",
      "html5TransportBody": "등록된 브라우저에 Home Assistant HTML5 푸시를 사용합니다. 브라우저 권한, 백그라운드 제한, 구독 상태가 전달에 영향을 줍니다. 등록이 만료되면 해당 브라우저를 다시 등록하고, HTML5 푸시 알림을 다시 로드하고, 다시 확인한 다음 새 엔드포인트가 나타나면 저장된 엔드포인트를 교체하세요. RUBISE는 안정적인 대상과 그 경로를 유지합니다. 모바일 전용 동작, 플랫폼 채널, Companion 수신 확인은 가정하지 않습니다.",
      "capabilityNegotiationBody": "동작, 수신 확인 요청, 소리 재정의, 플랫폼 페이로드, 대체 메타데이터는 대상이 지원을 선언한 경우에만 적용됩니다. 언어, 템플릿, 그룹, 규칙, 기록은 모든 대상 유형에 공통으로 적용됩니다.",
      "eventOutputTransportBody": "제한된 범위의 버전이 있는 알림 봉투가 포함된 Home Assistant 이벤트를 발생시킵니다. 자동화와 호환성 브리지용이며 기기 전달의 증거가 아닙니다. 직접 및 공유 이벤트 모드와 표준 또는 최소 프리셋이 라우팅과 상세 수준을 제어합니다.",
      "eventOutputPrivacyHelp": "이벤트 출력은 렌더링된 알림과 경보 맥락을 자동화에 노출할 수 있습니다. 가능하면 최소 출력을 사용하고, 스키마 버전을 검증하고, 필요한 필드만 전달하세요. RUBISE는 표준 봉투에 PIN, 동작 토큰, 자격 증명 비밀 정보, 원시 위치 좌표를 절대 포함하지 않습니다.",
      "transportReceiptBody": "수락됨은 Home Assistant가 서비스 또는 동작 호출을 완료했다는 뜻입니다. 지원되는 Companion 대상은 이후 앱 수신 확인을 보낼 수 있고, 지원되는 HTML5 브라우저는 수신, 클릭, 닫힘 콜백을 내보낼 수 있습니다. 다른 notify 엔티티, 레거시 서비스, 이벤트 출력에는 비교할 만한 기기 측 수신 확인이 없을 수 있으므로 기록에서 이를 전달됨 또는 읽음으로 표시해서는 안 됩니다."
    },
    "context": {
      "open": "{{section}} 도움말 열기",
      "description": "이 섹션에 대한 안내가 필요하신가요? 알림을 벗어나지 않고 해당하는 주제를 여세요."
    },
    "tests": {
      "group": {
        "title": "그룹 확장",
        "description": "확인된 모든 기기에 기록 결과가 하나씩 있는지 확인하세요."
      },
      "severity": {
        "title": "심각도 동작",
        "description": "정보, 경고, 심각, 긴급 매핑을 테스트하세요."
      },
      "editor": {
        "title": "템플릿 대체",
        "description": "언어, 긴 레이블, 누락된 맥락, 동작 재정의를 테스트하세요."
      },
      "actionable": {
        "title": "동작 승인",
        "description": "유효한 PIN과 잘못된 PIN, 상태 거부, 지속되는 이전 동작, 사건 제어를 테스트하세요."
      },
      "basic": {
        "title": "기본 기기 전달",
        "description": "설정된 모든 기기에 일반 테스트를 하나씩 보내세요."
      },
      "reminder": {
        "title": "계속 발령 중 반복 알림",
        "description": "타이밍, 활동 기반 조건, 경보 중심의 문구, 중지 동작을 확인하세요."
      },
      "override": {
        "title": "소리 및 볼륨 재정의",
        "description": "실제 휴대폰의 집중 모드와 볼륨 설정에서 긴급 이벤트를 확인하세요."
      },
      "escalation": {
        "title": "에스컬레이션 지연 및 반복",
        "description": "추가 대상, 이벤트 발생, 간격, 최대 횟수를 확인하세요."
      },
      "lifecycle": {
        "title": "진입 지연에서 경보 발령까지",
        "description": "진입 지연이 만료되도록 두고 별도의 경보 발령 알림과 기록 레코드가 있는지 확인하세요."
      },
      "receipt": {
        "title": "수신 확인 연관",
        "description": "지원되는 수신됨 또는 지워짐 이벤트가 올바른 행과 일치하는지 확인하세요. 누락된 수신 확인은 알 수 없음으로 남습니다."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "아무것도 전송되지 않음",
        "description": "전역 스위치, 이벤트 규칙, 기기, notify 서비스, 그룹 구성원, 건너뜀 기록을 확인하세요."
      },
      "actionRejected": {
        "title": "동작이 거부됨",
        "description": "PIN 승인, 잠금, 현재 상태, 권한, PIN 없는 범위를 확인하세요."
      },
      "noSound": {
        "title": "휴대폰이 조용함",
        "description": "확인된 동작, 심각도 매핑, 채널, 집중 모드, 볼륨, 플랫폼 제한을 확인하세요."
      },
      "olderAction": {
        "title": "이전 동작이 아직 작동함",
        "description": "지속되는 PIN 보호 동작에서는 예상된 동작입니다. 유효한 PIN과 현재 상태가 결과를 결정합니다."
      },
      "overrideMissing": {
        "title": "볼륨 재정의가 적용되지 않음",
        "description": "선택한 심각도, 유효 소리 동작, 플랫폼 지원, 기록 상세 정보를 확인하세요."
      },
      "editorOverride": {
        "title": "메시지 편집기 동작이 다름",
        "description": "명시적인 이벤트 재정의가 기기 기본값보다 우선합니다. 일반 확인으로 되돌리려면 상속을 선택하세요."
      },
      "partialGroup": {
        "title": "그룹의 일부만 수신함",
        "description": "그룹으로 필터링하고 각 기기에서 사용 안 함, 건너뜀, 실패, 지원되지 않음 결과를 비교하세요."
      },
      "actionsMissing": {
        "title": "알림 동작이 없음",
        "description": "이벤트와 기기가 동작을 지원하는지, 전송이 동작 가능한 경로를 사용했는지 확인하세요."
      },
      "receiptMissing": {
        "title": "Companion 수신 확인이 나타나지 않음",
        "description": "지원 여부는 다양합니다. 수신 확인이 요청되었는지 확인하고 일치하지 않은 진단 정보를 살펴보세요. 없다는 것은 알 수 없음일 뿐 실패의 증거가 아닙니다."
      },
      "triggerMissing": {
        "title": "진입 지연은 왔지만 경보 발령은 오지 않음",
        "description": "경보가 발령 상태에 도달했고 경보 발령이 켜져 있고 라우팅되어 있는지 확인하세요. 진입 지연은 결코 대체가 아닙니다."
      },
      "acceptedNotReceived": {
        "title": "기록에는 수락됨인데 휴대폰에 표시되지 않음",
        "description": "수락됨은 Home Assistant가 호출을 수락했다는 뜻일 뿐입니다. 네트워크, 앱 등록, OS 제한, 채널, 권한을 확인하세요."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "기본 테스트 보내기",
        "description": "Home Assistant가 서비스 호출을 수락하고 의도한 엔드포인트가 수신하는지 확인하세요."
      },
      "rules": {
        "title": "이벤트 규칙 지정",
        "description": "등록된 이벤트의 수신자와 심각도를 선택하세요."
      },
      "editor": {
        "title": "메시지 사용자 지정",
        "description": "번역, 플레이스홀더, 동작, 수신 확인 정책, 동작 버튼을 미리 보세요."
      },
      "reminders": {
        "title": "반복 알림 설정",
        "description": "타이머만 사용할지 활동 기반으로 할지, 반복 간격, 한도를 선택하세요."
      },
      "configureDevice": {
        "title": "각 기기 설정",
        "description": "언어, 기본 모드, 심각도 동작, 수신 확인 정책, 필요한 플랫폼 재정의를 설정하세요."
      },
      "groups": {
        "title": "수신자 그룹 만들기",
        "description": "재사용 가능한 그룹을 만들고 모든 구성원이 사용 설정되어 있는지 확인하세요."
      },
      "discover": {
        "title": "기기 검색 또는 추가",
        "description": "의도한 notify 서비스를 각각 등록하고 알아보기 쉬운 이름을 지정하세요."
      },
      "actionable": {
        "title": "필요한 동작 사용",
        "description": "PIN 보호 동작을 우선하고 성공뿐 아니라 거부도 테스트하세요."
      },
      "escalation": {
        "title": "에스컬레이션을 신중하게 추가",
        "description": "지연된 추가 대상, 선택적 이벤트, 제한된 반복을 선택하세요."
      },
      "history": {
        "title": "알림 기록 확인",
        "description": "기기별 시도, 경로, 수락, 수신 확인, 실패, 건너뜀을 확인하세요."
      },
      "enable": {
        "title": "알림 전달 사용",
        "description": "알림을 켜고 Home Assistant notify 서비스를 사용할 수 있는지 확인하세요."
      }
    },
    "title": "알림 도움말",
    "tableOfContents": "알림 도움말 주제",
    "copyAria": "예시를 클립보드에 복사",
    "unavailable": "알림 도움말을 일시적으로 사용할 수 없습니다.",
    "deliveryUnaffected": "알림 설정과 전달은 계속 사용할 수 있습니다.",
    "security": {
      "coordinates": "알림과 알림 기록에는 GPS 좌표나 추적기 페이로드를 저장해서는 안 됩니다.",
      "receipts": "Companion 수신 확인은 연관된 앱 이벤트를 확인할 뿐이며 사람이 메시지를 읽었거나 이해했다는 뜻이 아닙니다.",
      "tokens": "동작 서명, 웹훅 URL, 서비스 자격 증명, 원시 페이로드는 사용자에게 표시되는 기록과 도움말 메타데이터에서 제외됩니다.",
      "sharedDevices": "메시지가 가구 및 보안 정보를 드러낼 수 있으므로 공유 태블릿, 그룹, 에스컬레이션 대상, 미리보기를 검토하세요.",
      "pin": "PIN은 보안 경보 또는 사건 흐름을 통해서만 검증되며, 템플릿, 미리보기, 기록, 진단에 포함되어서는 안 됩니다."
    },
    "readOnly": "이 가이드는 읽기 전용입니다. 열어도 설정이 저장되거나, 초안이 버려지거나, 알림이 전송되지 않습니다.",
    "metadataUnavailable": "실시간 알림 레지스트리를 불러올 수 없었습니다. 설정 가이드는 계속 사용할 수 있지만 기술 목록이 불완전할 수 있습니다.",
    "introduction": "라우팅부터 기기 수신까지 RUBISE 알림을 설정하고, 테스트하고, 문제를 해결합니다. 이 가이드는 현재 알림 엔진을 따릅니다."
  },
  "credentialManager": {
    "title": "자격 증명 관리",
    "tabs": {
      "credentials": "자격 증명",
      "help": "도움말",
      "readers": "리더기"
    },
    "actions": {
      "activity": "활동",
      "test": "테스트",
      "add": "자격 증명 추가",
      "close": "닫기",
      "next": "다음",
      "previous": "이전",
      "addOverride": "재정의 추가",
      "removeSource": "소스 제거",
      "applyFilters": "필터 적용",
      "runSafeTest": "안전 테스트 실행",
      "removeOverride": "재정의 제거",
      "enroll": "자격 증명 등록",
      "forgetReader": "오래된 리더기 삭제",
      "configureBehavior": "리더기 동작 설정",
      "configureSource": "소스 설정 또는 제거",
      "clearAll": "모두 지우기",
      "cleanupNow": "지금 정리",
      "deleteFiltered": "필터된 항목 삭제",
      "enableReader": "리더기 활성화",
      "disableReader": "리더기 비활성화",
      "restoreReader": "리더기 복원",
      "configureDefault": "기본값 설정",
      "addTag": "태그 또는 지문 추가"
    },
    "labels": {
      "active": "활성",
      "signed_out": "로그아웃됨",
      "disabled": "비활성화됨",
      "removed": "제거됨",
      "unavailable": "사용할 수 없음",
      "event": "이벤트",
      "result": "결과",
      "allUsers": "모든 사용자",
      "allCredentials": "모든 자격 증명",
      "allReaders": "모든 리더기",
      "chooseCredential": "자격 증명 선택",
      "chooseReader": "리더기 선택",
      "unknownReader": "알 수 없는 리더기",
      "reader": "리더기",
      "orphaned": "고아 상태",
      "replaced": "교체됨",
      "credential": "자격 증명",
      "unknownUser": "알 수 없는 사용자",
      "securityCapability": "보안 기능",
      "additionalVerification": "추가 확인",
      "review": "검토",
      "user": "사용자",
      "label": "레이블"
    },
    "behavior": {
      "identifyOnly": "식별만",
      "directAction": "직접 동작",
      "singleAction": "단일 동작",
      "inheritReader": "리더기 설정 상속",
      "credentialOnly": "자격 증명만",
      "authorizeNextAction": "인증",
      "credentialThenPin": "자격 증명 후 PIN",
      "stateAware": "상태 인식 경비 설정 / 해제"
    },
    "readers": {
      "overrides": "자격 증명 및 리더기 재정의",
      "sources": {
        "homeAssistant": "Home Assistant 태그",
        "esphome": "ESPHome 리더기",
        "mqtt": "MQTT 리더기",
        "rfBridge": "RF Bridge 리더기",
        "external": "외부 리더기",
        "companion": "Home Assistant / Companion 리더기"
      },
      "safeFallback": "안전 시스템 대체값",
      "inactiveGroup": "사용할 수 없음, 제거됨, 고아 상태",
      "safeFallbackHelp": "자격 증명-리더기 재정의도, 리더기 기본값도 동작을 선택하지 않은 경우에만 사용됩니다.",
      "overridesHelp": "하나의 자격 증명이 한 리더기에서 다르게 동작해야 할 때만 사용하세요. 쌍 재정의는 자격 증명 기본값보다 우선하며, 고아 재정의는 표시되지만 권한을 부여할 수 없습니다.",
      "retiredHelp": "이 리더기는 감사와 고아 정책 가시성을 위해 유지됩니다. 식별, 승인, 등록, 동작 실행을 할 수 없습니다.",
      "pairHelp": "이 예외는 위에 표시된 자격 증명과 리더기에만 적용됩니다. 자격 증명 기본값으로 되돌리려면 제거하세요.",
      "openEsphomeManager": "ESPHome 관리자 열기",
      "labels": {
        "growStatus": "Grow 모듈",
        "desiredMethod": "원하는 방식",
        "expectedFirmware": "예상 펌웨어",
        "observedFirmware": "관찰된 펌웨어"
      },
      "readiness": {
        "ready": "등록 준비됨",
        "notReady": "등록 준비되지 않음"
      },
      "chooseExactBinding": "정확한 리더기 바인딩 선택",
      "availableUnlinked": "사용 가능 / 연결되지 않은 ESPHome 리더기",
      "physicalManagedByEsphome": "ESPHome 관리자가 관리하는 물리적 리더기",
      "exactBindingRequired": "지문 등록을 시작하기 전에 확인된 리더기 식별 정보가 있는 현재 리더기 바인딩을 선택하세요.",
      "availableUnlinkedHelp": "현재 리더기 바인딩에 연결되지 않았거나, 수명 주기 복구가 필요하거나, 오프라인인 관리 ESPHome 리더기를 검토합니다.",
      "physicalManagedByEsphomeHelp": "펌웨어, 모듈 보안, 복구, 교체, 하드웨어 진단은 ESPHome 관리자에서 제어합니다. 자격 증명 관리는 논리적 바인딩과 등록만 관리합니다.",
      "templatePolicy": "기존 템플릿",
      "chooseAdoptUser": "이 지문을 소유할 사용자를 선택하세요",
      "templatePolicyAdoptConfirm": "일치한 템플릿 채택",
      "templatePolicyFresh": "다음 빈 슬롯에 등록",
      "templatePolicyErase": "템플릿을 삭제하고 새로 등록",
      "templatePolicyAdopt": "기존 템플릿 유지 및 채택 (실시간 일치)",
      "templatePolicyAdoptMatched": "슬롯 {{slot}}이(가) 일치했습니다. 사용자와 레이블을 선택하세요. 슬롯 번호만으로는 소유권이 지정되지 않습니다.",
      "templatePolicyHelp": "일치한 슬롯이 표시된 후에만 실시간 일치를 채택하세요. 슬롯 번호만으로 소유권이 지정되지는 않습니다. 삭제하면 이미 사용자에게 지정된 지문을 포함해 모듈의 모든 템플릿이 삭제됩니다.",
      "templateInventory": "물리적 모듈 목록: 슬롯 {{capacity}}개 중 {{occupied}}개 사용 중.",
      "policySummary": "동작: {{behavior}} · 확인: {{verification}} · 최대 권한: {{capability}}"
    },
    "test": {
      "ready": "준비됨",
      "needsAttention": "확인 필요",
      "testing": "테스트 중…",
      "title": "태그와 지문 테스트",
      "help": "이 테스트는 인식 준비 상태와 유효 정책을 확인합니다. 자격 증명을 등록하거나 경보를 작동시키지 않습니다.",
      "scanHelp": "태그나 손가락을 대어 인식되는지 확인하세요. 테스트 중에는 이 리더기의 스캔이 여기에 결과만 표시하고 경보를 제어하지 않습니다. 다른 리더기는 평소처럼 작동합니다.",
      "start": "테스트 시작",
      "stop": "테스트 중지",
      "waiting": "스캔을 기다리는 중입니다. 남은 시간: {{time}}",
      "ended": "테스트가 끝났습니다.",
      "endedArmed": "경비가 더 이상 해제 상태가 아니어서 테스트가 끝났습니다. 스캔이 다시 정상적으로 작동합니다.",
      "withoutScan": "스캔 없이 확인",
      "recognized": "인식됨",
      "notRecognized": "인식되지 않음",
      "refused": "인식되었지만 거부됨",
      "outcome": "평소 사용 시: {{result}}",
      "failed": "스캔 테스트를 시작하거나 업데이트할 수 없습니다.",
      "reasons": {
        "credentialDisabled": "이 자격 증명은 비활성화되어 있습니다.",
        "userDisabled": "이 사람의 계정은 비활성화되어 있습니다.",
        "access": "이 사람의 출입 권한은 지금 유효하지 않습니다.",
        "credentialKind": "이 리더기는 이 유형의 자격 증명을 받지 않습니다.",
        "role": "이 사람의 역할은 이 리더기에서 허용되지 않습니다.",
        "credentialReader": "이 자격 증명은 이 리더기에서 허용되지 않습니다.",
        "reader": "이 리더기는 비활성화되었거나 신뢰 수준이 부족합니다.",
        "action": "이 동작은 허용되지 않거나 설정되지 않았습니다.",
        "tagContent": "태그 내용이 바뀌었거나 확인할 수 없습니다.",
        "fingerprintModule": "지문 모듈이 이 스캔을 확인하지 못했습니다.",
        "tagReader": "이 태그는 이 리더기용으로 설정되지 않았습니다.",
        "tagLimits": "지금은 이 태그를 사용할 수 없습니다. 레시피에서 요일, 시간, 마지막 날을 확인하세요."
      }
    },
    "help": {
      "policy": "정책",
      "troubleshooting": "문제 해결",
      "verify": "확인",
      "present": "제시",
      "security": "보안",
      "ownership": "소유권",
      "flow": "작동 방식",
      "applyPolicy": "정책 적용",
      "flowTitle": "자격 증명 흐름",
      "topics": "자격 증명 관리 도움말 항목",
      "presentHelp": "리더기가 자격 증명 별칭을 보고합니다.",
      "verifyHelp": "RUBISE가 해당 사용자를 확인하고 접근을 점검합니다.",
      "applyPolicyHelp": "재정의, 리더기 기본값, 그다음 안전 대체값 순입니다.",
      "troubleshootingHelp": "테스트를 사용하면 경비를 설정하거나 해제하지 않고 인식과 유효 정책을 확인할 수 있습니다. ESPHome과 MQTT 전송은 해당 패널에서 설정하세요. 제거된 리더기는 명시적으로 삭제할 때까지 감사를 위해 표시됩니다."
    },
    "activity": {
      "loading": "불러오는 중…",
      "title": "자격 증명 활동",
      "records": "기록 {{count}}개 · {{pages}}페이지 중 {{page}}페이지",
      "cleanupHelp": "정리 작업에는 관리자 PIN과 설정 잠금 인증이 필요합니다. 필터된 항목 삭제에는 활성 필터가 하나 이상 필요합니다.",
      "entry": "자격 증명 활동",
      "actions": {
        "credential_authenticated": "자격 증명 수락됨",
        "credential_denied": "자격 증명 거부됨",
        "credential_identity_denied": "자격 증명 거부됨",
        "credential_identity_seen": "자격 증명 인식됨",
        "credential_identity_missing": "알 수 없는 자격 증명",
        "credential_identity_unknown_reader": "알 수 없는 리더기에서 스캔",
        "credential_identity_created": "자격 증명 생성됨",
        "credential_identity_deleted": "자격 증명 삭제됨",
        "credential_alias_added": "별칭 추가됨",
        "credential_alias_deleted": "별칭 삭제됨",
        "credential_alias_revoked": "별칭 해지됨",
        "credential_removed": "자격 증명 제거됨",
        "credential_authorization_defaults_changed": "승인 기본값 변경됨",
        "credential_enrollment_started": "등록 시작됨",
        "credential_enrollment_scan_captured": "등록 스캔 캡처됨",
        "credential_enrollment_verified": "등록 확인됨",
        "credential_enrollment_completed": "등록 완료됨",
        "credential_enrollment_cancelled": "등록 취소됨",
        "credential_enrollment_failed": "등록 실패",
        "credential_enrollment_confirmation_failed": "등록 확인 실패",
        "credential_enrollment_duplicate": "이미 등록된 자격 증명",
        "credential_enrollment_mismatch": "등록 스캔이 일치하지 않음",
        "credential_enrollment_wrong_device": "잘못된 리더기에서 스캔",
        "credential_enrollment_inventory_rejected": "리더기 목록 거부됨",
        "credential_enrollment_event_ignored": "등록 이벤트 무시됨",
        "credential_enrollment_changed": "등록 변경됨",
        "credential_enrollment_update": "등록 업데이트됨",
        "credential_session_started": "승인 시작됨",
        "credential_session_consumed": "승인 사용됨",
        "credential_session_denied": "승인 거부됨",
        "credential_session_expired": "승인 만료됨",
        "credential_session_invalidated": "승인 취소됨",
        "credential_session_absent": "활성 승인 없음",
        "credential_issuance_prepared": "자격 증명 발급 준비됨",
        "credential_issuance_cancelled": "자격 증명 발급 취소됨",
        "credential_issued": "자격 증명 발급됨",
        "fingerprint_backend_mapping_removed": "지문 매핑 제거됨",
        "fingerprint_delete_requested": "지문 삭제 요청됨",
        "credential_scan_test_started": "스캔 테스트 시작됨",
        "credential_scan_test_ended": "스캔 테스트 종료됨",
        "tag_run": "태그 사용됨"
      },
      "results": {
        "success": "성공",
        "failure": "실패",
        "denied": "거부됨",
        "accepted": "수락됨",
        "failed": "실패",
        "info": "정보",
        "pending": "대기 중",
        "cancelled": "취소됨"
      }
    },
    "add": {
      "failed": "자격 증명을 만들 수 없습니다.",
      "help": "먼저 논리적 자격 증명을 만드세요. 등록하거나 리더기 별칭을 연결하기 전까지는 비활성 상태입니다."
    },
    "discovery": {
      "notAdded": "추가되지 않음",
      "added": "추가됨",
      "add": "비활성화 상태로 추가",
      "deviceId": "Home Assistant 기기 ID",
      "title": "리더기 찾기",
      "scanning": "리더기를 찾는 중…",
      "scan": "가능한 리더기 찾기",
      "showAll": "모든 HA 기기 표시",
      "unknownIntegration": "알 수 없는 통합",
      "manual": "고급: Home Assistant 기기 ID로 추가",
      "help": "tag_scanned 이벤트를 발생시키는 Home Assistant 기기와 관리 ESPHome 리더기를 찾습니다. 새 리더기는 비활성화되고 식별만 상태로 시작합니다. Home Assistant 리더기는 첫 스캔이 도착할 때 안전하게 학습될 수도 있습니다.",
      "working": "작업 중…",
      "actions": {
        "enable": "리더기 활성화",
        "restore": "리더기 복원",
        "open": "리더기 열기",
        "diagnose": "리더기 진단",
        "add_to_reader_bindings": "리더기 바인딩에 추가",
        "forget_and_add": "억제 해제 후 추가",
        "retire_and_add": "오래된 바인딩을 폐기하고 추가"
      },
      "states": {
        "not_registered": "등록되지 않음",
        "active_current": "현재 바인딩",
        "offline": "리더기가 오프라인임",
        "stale_incarnation": "오래된 리더기 인스턴스",
        "suppressed": "재검색이 억제됨",
        "disabled_current": "현재 바인딩이 비활성화되어 있음",
        "excluded_current": "현재 바인딩이 제외되어 있음"
      },
      "actionFailed": "리더기 수명 주기 작업을 완료할 수 없습니다.",
      "noEsphomeReaders": "사용 가능하거나 연결되지 않은 ESPHome 자격 증명 리더기를 찾지 못했습니다."
    },
    "defaults": {
      "title": "자격 증명 기본값",
      "help": "호환되는 모든 리더기에서 각 자격 증명이 평소 수행할 동작을 선택하세요. 특정 자격 증명-리더기 재정의가 여전히 우선합니다."
    },
    "scope": {
      "manualCompatibility": "고급: 레거시 또는 외부 제어 ID",
      "selectedHelp": "선택한 RUBISE 또는 Home Assistant 제어만 승인을 사용할 수 있습니다.",
      "anyHelp": "지원되는 모든 대화형 RUBISE 또는 Home Assistant 경보 제어가 사용할 수 있습니다. 백그라운드 자동화와 관리 작업은 계속 제외됩니다.",
      "linkedHelp": "이 리더기에 물리적 또는 논리적으로 연결된 제어 장치만 승인을 사용할 수 있습니다. 전용 관리 리더기는 RUBISE의 기본 대화형 경보 제어에 연결되고, 관리되는 경보 패널은 자기 자신에 연결됩니다. 연결되지 않은 다른 리더기에는 선택한 제어를 사용하세요."
    },
    "policy": {
      "inheritHelp": "우선순위 체인의 다음 설정된 정책을 사용합니다.",
      "identifyHelp": "자격 증명을 제시한 사람을 기록하지만, 경보를 승인하거나 작동시키지는 않습니다.",
      "authenticateHelp": "다음에 가능한 대화형 경보 동작에 대해 한 번만 쓸 수 있는 짧은 승인을 만듭니다.",
      "directHelp": "모든 접근 및 리더기 점검을 통과한 후 설정된 경보 동작을 즉시 요청합니다."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "이 펌웨어는 보호된 재플래시 워크플로를 사용합니다. 연결된 ESPHome 빌더 정의를 열고 안내된 플래시 단계를 완료한 다음, 리더기가 다시 연결되면 여기로 돌아오세요.",
      "shortStates": {
        "offline": "오프라인",
        "action_registration_pending": "동작 대기 중",
        "component_failed": "구성 요소 실패",
        "firmware_manifest_unavailable": "매니페스트 없음",
        "firmware_mismatch": "펌웨어 불일치",
        "native_stage2_required": "2단계 필요",
        "native_stage2_ready": "네이티브 보호됨",
        "protected_verified": "보호됨",
        "unprotected": "보호되지 않음",
        "provisioning": "프로비저닝 중",
        "provisioning_required": "설정 필요",
        "recovery_required": "복구 필요",
        "verification_unavailable": "확인 불가",
        "inventory_mismatch": "목록 불일치",
        "replacement_suspected": "교체 의심",
        "disabling": "비활성화하는 중",
        "revision_stale": "복구 다시 시도",
        "preview_required": "복구 다시 열기",
        "service_rejected": "동작 거부됨"
      },
      "actions": {
        "recover": "복구",
        "verify": "지금 확인",
        "provision": "리더기 설정",
        "replace": "모듈 교체",
        "disable": "보호 비활성화",
        "refreshStatus": "펌웨어 상태 새로고침",
        "setup_new": "이 모듈 설정",
        "verifyCredentials": "자격 증명 확인",
        "restore_credentials": "자격 증명 복원",
        "enterCredentials": "모듈 승인 자격 증명 입력",
        "useFactoryProfile": "표준 Grow 공장 프로필 사용",
        "recoverExisting": "기존 모듈 복구",
        "reconnectExisting": "기존 모듈 다시 연결",
        "delete_slot": "슬롯 삭제",
        "manageSlots": "저장된 슬롯 관리",
        "reviewSlots": "저장된 지문 검토",
        "setup_with_templates": "설정 및 템플릿 검토",
        "reconnect_existing": "등록된 모듈 다시 연결"
      },
      "working": "작업 중…",
      "dialogTitles": {
        "provision": "지문 모듈 보호",
        "verify": "지문 모듈 확인",
        "replace": "지문 모듈 교체",
        "recover": "지문 리더기 설정 또는 복구",
        "disable": "지문 보호 비활성화",
        "setup_new": "모듈 보호 및 설정",
        "restore_credentials": "확인된 모듈 자격 증명 복원",
        "restore_credentials_input": "모듈 승인 자격 증명 입력",
        "slots": "저장된 지문 슬롯",
        "delete_slot": "저장된 지문 슬롯 삭제",
        "setup_with_templates": "설정 및 저장된 지문 검토",
        "reconnect_existing": "등록된 지문 모듈 다시 연결"
      },
      "title": "지문 모듈 보호",
      "failure": "보호 점검 실패: {{reason}}",
      "states": {
        "offline": "지문 리더기가 오프라인입니다.",
        "action_registration_pending": "리더기는 온라인이지만 필요한 Home Assistant 동작이 아직 등록되는 중입니다. 잠시 기다린 후 펌웨어 상태를 새로고침하세요.",
        "component_failed": "지문 모듈이 UART로 응답하지 않았습니다. ESP32 TX를 모듈 RX에, ESP32 RX를 모듈 TX에 연결하고, 접지를 공통으로 하며 57,600 보율을 사용하세요. UART 신호는 3.3 V 로직을 사용하지만 모듈 전원 전압과 반드시 같지는 않습니다. 모듈 V+는 데이터시트가 요구하는 전압(광학식 300슬롯 Grow 모듈은 보통 5 V)에 연결하세요. TX를 TX에 연결하지 마세요.",
        "firmware_manifest_unavailable": "리더기가 호환되는 펌웨어 매니페스트를 게시하지 않았습니다.",
        "firmware_mismatch": "실시간 펌웨어가 설정된 지문 보안 방식과 일치하지 않습니다.",
        "native_stage2_required": "네이티브 보호 1단계가 설치되었습니다. 등록이나 인증 전에 2단계를 플래시하세요.",
        "native_stage2_ready": "네이티브 2회 플래시 보호 2단계가 활성화되었습니다.",
        "protected_verified": "이 리더기는 확인된 물리적 지문 모듈에 바인딩되어 있습니다.",
        "provisioning": "모듈 보안을 프로비저닝하는 중입니다. 지문 승인은 계속 차단됩니다.",
        "unprotected": "모듈 바인딩이 비활성화되어 있습니다. 사용 중인 슬롯이 일치하는 다른 모듈이 수락될 수 있습니다.",
        "replacement_suspected": "연결된 모듈이 예상된 식별 정보를 증명하지 못했습니다. 지문 승인이 격리됩니다.",
        "recovery_required": "로컬 보호 비밀 값을 사용할 수 없거나, 중단된 작업에 관리자 복구가 필요합니다. Grow 모듈은 유효한 현재 비밀번호 없이는 소프트웨어로 초기화할 수 없습니다. 보관소의 후보 중 어느 것도 인증되지 않으면 문서화된 제조사 복구를 사용하거나 모듈을 교체하세요.",
        "inventory_mismatch": "모듈 슬롯 목록이 예기치 않게 변경되었습니다. 지문 접근을 복원하기 전에 모듈을 검토하세요.",
        "provisioning_required": "보호가 활성화되어 있지만, 지문으로 동작을 승인하려면 물리적 모듈을 먼저 보호해야 합니다.",
        "verification_unavailable": "마지막 모듈 확인을 완료할 수 없었습니다. 지문을 사용하기 전에 복구를 사용하세요.",
        "disabling": "모듈을 공장 보안 값으로 초기화하는 중입니다. 변경 사항이 안정적으로 저장될 때까지 지문 승인은 차단됩니다.",
        "esphome_entry_unavailable": "리더기의 ESPHome 통합 항목이 로드되지 않았습니다. 다시 로드하고 노드가 다시 연결되는지 확인하세요.",
        "firmware_update_required": "설치된 펌웨어는 온디맨드 지문 상태 요청에 응답할 수 없습니다. 최신 RUBISE 정의로 다시 플래시하세요.",
        "firmware_response_timeout": "RUBISE가 새 펌웨어 매니페스트를 요청했지만 리더기가 제때 응답하지 않았습니다. HA 동작 권한, 연결 상태, 생성된 상태 동작을 확인하세요.",
        "ha_actions_disabled": "Home Assistant가 이 ESPHome 기기에서 보낸 동작을 차단하고 있습니다. 설정 > 기기 및 서비스 > ESPHome을 열고, 이 기기의 설정을 연 다음 ‘기기가 Home Assistant 동작을 수행하도록 허용’을 활성화하세요.",
        "ha_actions_unknown": "RUBISE가 이 ESPHome 기기의 Home Assistant 동작 권한을 확인할 수 없었습니다. 해당 ESPHome 통합 항목이 관리 기기를 계속 소유하고 있고, 로드되어 있으며, Home Assistant 동작을 허용하는지 확인하세요.",
        "unknown": "지문 준비 상태가 확인되지 않았습니다. ESPHome 관리자에서 리더기를 새로고침하거나 진단하세요.",
        "preview_required": "이 확인이 만료되었거나 더 이상 리더기와 일치하지 않습니다. 현재 리더기 카드에서 작업을 다시 시작하세요.",
        "service_rejected": "Home Assistant가 지문 동작 페이로드를 거부했습니다. RUBISE를 다시 로드하고 복구를 다시 시도하세요. 계속되면 리더기 YAML을 다시 플래시하세요.",
        "revision_stale": "이 확인 창이 열린 후 리더기 설정이 변경되었습니다. 현재 상태를 검토하고 작업을 다시 시작하세요.",
        "verification_required": "펌웨어는 연결되어 있지만 보관소의 모듈 자격 증명이 이번 부팅 세션에서 인증되지 않았습니다. 복구를 사용하세요."
      },
      "freshEnrollmentRequired": "교체한 모듈에서 모든 지문을 다시 등록해야 합니다. 기존 슬롯 번호는 신뢰하지 않습니다.",
      "previews": {
        "replace": "RUBISE가 새 모듈 바인딩 세대를 만듭니다. 이전 지문 자격 증명은 모두 일시 중단되며 새로 등록해야 합니다.",
        "verify": "RUBISE는 현재 모듈을 인증하고 용량, 보안 수준, 전체 슬롯 목록을 보호된 기록과 비교합니다.",
        "recover": "RUBISE는 먼저 현재 비밀 값, 저장된 부분 단계 쌍, 중단된 작업이 남긴 격리되지 않은 로컬 복구 항목을 시도합니다. 이 점검은 읽기 전용이며, 하나가 인증된 후에만 모듈 NVM이 변경됩니다. 최종 확인이 성공할 때까지 지문은 차단됩니다.",
        "provision": "RUBISE는 물리적으로 존재하는 기존 템플릿을 유지하고, 비공개 모듈 비밀번호와 주소를 설정하며, 슬롯 목록을 확인하고, 자격 증명을 이 모듈에 바인딩합니다.",
        "disable": "RUBISE는 현재 모듈을 인증하고 비밀번호와 주소를 공장 기본값으로 재설정한 다음, 레거시 슬롯 전용 일치를 허용합니다. 교체 보호가 약해집니다.",
        "restore_credentials_input": "알고 있는 현재 비밀번호와 주소를 입력하세요. RUBISE는 저장을 제안하기 전에 읽기 전용 인증과 목록 확인을 수행합니다.",
        "setup_new": "이 빈 모듈은 알려진 공장 프로필로 인증되었습니다. RUBISE가 새 바인딩 세대를 만들고 무작위 보호 자격 증명을 설치하기 전에 확인하세요.",
        "restore_credentials": "제출한 승인 튜플이 현재 부팅 세션에서 인증되었습니다. 암호화된 보관소 항목을 복원하거나 빈 모듈을 보호하기 전에, 가려진 결과를 확인하세요.",
        "delete_slot": "삭제하기 전에 바인딩되지 않은 이 물리적 템플릿을 검토하세요. 바인딩된 자격 증명은 자격 증명 관리에서 제거해야 합니다.",
        "slots": "RUBISE는 보호된 모듈을 인증하고 전체 슬롯 목록을 읽습니다. 모듈은 변경되지 않습니다.",
        "setup_with_templates": "처음 확인된 이 모듈은 알려진 공장 프로필로 인증되었으며 저장된 지문이 있습니다. RUBISE는 템플릿을 지우지 않고 보호한 다음 저장된 지문 검토를 엽니다.",
        "reconnect_existing": "공장 인증된 모듈 목록이 이 등록된 리더기와 정확히 일치합니다. RUBISE는 기존 보호 튜플을 복원하고 바인딩, 세대, 자격 증명 지정을 유지합니다."
      },
      "refreshingStatus": "펌웨어 상태를 새로고침하는 중…",
      "statusReady": "지문 리더기 펌웨어와 Grow 모듈이 등록 준비되었습니다.",
      "credentials": {
        "address": "현재 모듈 주소",
        "password": "현재 모듈 비밀번호",
        "addressHelp": "정확히 16진수 8자리입니다. 표준 공장 주소: FFFFFFFF.",
        "passwordHelp": "정확히 16진수 8자리입니다. 한 번 확인되며 브라우저로 반환되지 않습니다."
      },
      "appearsFactoryDefault": "공장 초기값으로 보임",
      "inventoryCount": "확인된 템플릿 수: {{count}}",
      "detection": {
        "unsupported": "이 펌웨어는 보호된 모듈 설정을 수행할 수 없습니다.",
        "factory_empty": "공장 초기값으로 보이며 비어 있습니다. 보호 설정 준비가 되었습니다.",
        "unreachable": "모듈이 제한된 읽기 전용 감지 프로브에 응답하지 않았습니다.",
        "known_protected": "기존 보관소의 승인 튜플로 이 모듈이 인증됩니다.",
        "ambiguous": "모듈이 일관되지 않게 응답했습니다. 보안을 변경하기 전에 진단을 확인하세요.",
        "credentials_required": "모듈은 통신하지만 RUBISE가 아는 어떤 승인 튜플로도 인증되지 않습니다.",
        "factory_with_templates": "공장 자격 증명으로 인증되지만 템플릿이 있습니다. 교체 또는 채택 검토가 끝날 때까지 설정이 차단됩니다.",
        "known_recoverable": "이 동일한 모듈 바인딩에 저장된 승인 튜플로 인증됩니다. 복구하면 템플릿, 슬롯, 세대, 자격 증명 바인딩이 유지됩니다."
      },
      "credentialResults": {
        "restore_known_binding": "자격 증명이 이 리더기의 신뢰된 모듈 바인딩과 일치합니다.",
        "setup_empty": "자격 증명으로 빈 모듈이 인증됩니다. RUBISE가 이를 새로운 보호 자격 증명으로 교체합니다.",
        "inventory_review_required": "자격 증명으로 인증되지만 목록이 이 바인딩을 상속할 수 없습니다. 교체 또는 채택 검토를 사용하세요."
      },
      "credentialsAcknowledgement": "실시간 인증과 목록 확인이 성공한 후에만 이 자격 증명을 저장하세요.",
      "credentialsRestored": "모듈 승인 자격 증명이 확인되어 복원되었습니다. 등록 전에 준비 상태를 새로고침하세요.",
      "setupAcknowledgement": "보호를 온라인에서 비활성화하기 전까지 모듈이 이 RUBISE 설치에 잠긴다는 것을 이해했습니다.",
      "freshEnrollmentAcknowledgement": "이전 지문 바인딩이 일시 중단되며 모든 지문을 다시 등록해야 한다는 것을 이해했습니다.",
      "setupWarnings": "Grow 하드웨어는 실제로 새것임을 증명할 수 없습니다. RUBISE가 이 모듈의 비밀번호와 주소를 영구적으로 변경하며, 새 자격 증명은 암호화된 로컬 보관소에만 존재합니다. 보호가 활성화된 동안에는 기본 또는 공장 초기 설정으로 사용할 수 없습니다. 다른 컨트롤러로 옮기기 전에 모듈이 온라인 상태일 때 보호를 비활성화하세요. 보관소와 모듈 자격 증명을 모두 잃으면 제조사 복구나 모듈 교체가 필요할 수 있습니다. 설정은 지문 템플릿을 등록하거나 삭제하지 않습니다.",
      "slots": {
        "delete": "삭제",
        "slot": "슬롯 {{slot}}",
        "empty": "빈 슬롯 {{count}}개",
        "identifyAssign": "식별 및 지정",
        "bindingSummary": "바인딩됨 {{bound}} · 바인딩 안 됨 {{unbound}}",
        "unbound": "바인딩되지 않은 물리적 템플릿",
        "summary": "슬롯 {{capacity}}개 중 {{occupied}}개 사용 중",
        "none": "모듈에 저장된 지문 템플릿이 없습니다.",
        "bound": "{{name}}에 바인딩되어 있습니다. 자격 증명 관리에서 제거하세요.",
        "deleted": "저장된 지문 슬롯이 삭제되었고 확인된 목록이 업데이트되었습니다.",
        "deleteWarning": "물리적 슬롯 {{slot}}에 저장된 지문 템플릿을 삭제할까요? 이 작업은 되돌릴 수 없습니다."
      },
      "uiStates": {
        "ready": "준비됨",
        "checking": "모듈 확인 중",
        "reviewTemplates": "저장된 지문 검토",
        "reconnecting": "자동으로 다시 연결 중",
        "replacementRequired": "교체 검토 필요",
        "reconnectRequired": "다시 연결 확인 필요"
      },
      "reconciliation": {
        "ready": "모듈이 자동으로 확인되었습니다.",
        "recovered": "중단된 모듈 보호가 자동으로 복구되었습니다.",
        "factory_empty": "이 모듈은 공장 초기값으로 보이며 설정 준비가 되었습니다.",
        "unreachable": "모듈이 제한된 승인 점검에 응답하지 않았습니다.",
        "ambiguous": "모듈이 응답했지만 상태를 안전하게 분류할 수 없었습니다.",
        "disable_completed": "중단된 보호 비활성화 작업이 자동으로 완료되었습니다.",
        "inventory_mismatch": "저장된 지문 목록이 이 등록된 모듈과 일치하지 않습니다.",
        "credentials_required": "모듈은 통신하지만 알려진 어떤 승인 튜플로도 인증되지 않습니다.",
        "factory_with_templates": "이 모듈은 공장 초기값으로 보이며 검토가 필요한 저장된 지문이 있습니다.",
        "factory_reconnect_required": "등록된 모듈이 공장 승인을 사용 중이며 다시 연결 확인이 필요합니다.",
        "known_protected": "등록된 RUBISE 승인 튜플이 인증되었습니다.",
        "unsupported": "설치된 펌웨어가 이 조정 워크플로를 지원하지 않습니다.",
        "known_recoverable": "저장된 복구 자격 증명이 인증되었습니다. 이 리더기를 사용하기 전에 복구를 확인하세요."
      }
    },
    "companion": {
      "unassigned": "미지정",
      "assignedUser": "지정된 RUBISE 사용자",
      "chooseUser": "사용자 선택",
      "status": {
        "ready": "준비됨",
        "notReady": "준비되지 않음"
      },
      "actions": {
        "disarm": "경비 해제",
        "arm_home": "재택 경비 설정",
        "arm_away": "외출 경비 설정",
        "arm_night": "야간 경비 설정",
        "arm_vacation": "휴가 경비 설정",
        "arm_custom_bypass": "사용자 지정 우회 경비 설정"
      },
      "profiles": {
        "personal": "개인",
        "notification_only": "알림 전용",
        "shared_alarm_interface": "경보 패널"
      },
      "capabilities": {
        "supported": "지원됨",
        "unsupported": "지원 안 됨",
        "unknown": "기능 알 수 없음"
      },
      "check": "준비 상태 확인",
      "reason": "준비 상태: {{reason}}",
      "unassign": "기기 지정 해제",
      "configure": "보안 설정",
      "usageProfile": "기기 사용 프로필",
      "actionOverrides": "동작별 재정의",
      "dialogTitle": "보안 동작 — {{name}}",
      "policies": {
        "inherit": "전역 정책 상속",
        "secure_device": "보안 기기 승인",
        "secure_device_with_pin_fallback": "보안 기기, PIN 대체 포함",
        "rubise_pin": "RUBISE PIN"
      },
      "secureApproval": "보안 기기 승인",
      "title": "개인 Companion 기기",
      "pinFallback": "RUBISE PIN 대체 허용",
      "defaultPolicy": "보호된 동작의 기본 정책",
      "ready": "보안 기기 승인이 준비되었습니다.",
      "userSummary": "지정된 Companion 기기 {{count}}개",
      "saved": "Companion 기기 보안이 저장되었습니다.",
      "notReady": "보안 기기 승인이 준비되지 않았습니다: {{reason}}.",
      "profileHelp": {
        "notification_only": "알림만 받으며 보호된 동작을 승인할 수 없습니다.",
        "personal": "지정된 한 사용자가 관리하는 기기입니다. 보안 기기 승인이 가능합니다.",
        "shared_alarm_interface": "공유 경보 제어 장치입니다. 알림을 받을 수 있지만 보안 승인을 위해 한 사용자를 대신할 수 없습니다."
      },
      "empty": "등록된 Companion App 알림 대상이 없습니다. 먼저 기기에서 하나를 검색하세요.",
      "sosUnchanged": "SOS 확인과 종료는 기존 RUBISE PIN 및 신뢰 기기 정책을 유지합니다. 이 설정은 SOS 권한을 넓히지 않습니다.",
      "securityWarning": "이 사용자가 관리하는 개인 기기만 지정하세요. 공유 경보 태블릿과 알림 전용 기기는 보호된 동작을 승인할 수 없습니다.",
      "pinFallbackHelp": "보안 승인을 안전하게 제공할 수 없을 때 기존 PIN 동작을 생성합니다. 버튼을 누른 후에는 보안 불일치나 재사용 시 PIN으로 대체되지 않습니다.",
      "secureApprovalHelp": "기기 인증 후 이 개인 기기가 적격한 알림 동작을 승인하도록 허용합니다. 승인은 일회용이며 유효 시간이 짧고, 이 기기, 사용자, 동작, 사건에 묶입니다.",
      "description": "신뢰하는 Companion App 알림 대상을 RUBISE 사용자에게 지정하고, 보호된 경보 동작을 승인하는 방식을 선택합니다. 자격 증명 관리가 이 보안 관계의 기준입니다."
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant 리더기를 추가할 수 없습니다.",
      "defaultsSaveFailed": "자격 증명 기본값을 저장할 수 없습니다.",
      "activityLoadFailed": "자격 증명 활동을 불러올 수 없습니다.",
      "readerPolicySaveFailed": "자격 증명 리더기 정책을 저장할 수 없습니다.",
      "readerRestoreFailed": "자격 증명 리더기를 복원할 수 없습니다.",
      "enrollmentFailed": "자격 증명 등록을 완료할 수 없습니다.",
      "bindingSaveFailed": "자격 증명 리더기 바인딩을 저장할 수 없습니다.",
      "haDiscoveryFailed": "Home Assistant 리더기 검색을 완료할 수 없습니다.",
      "esphomeDiscoveryFailed": "ESPHome 리더기 검색을 완료할 수 없습니다.",
      "policyTestFailed": "자격 증명 정책 테스트를 완료할 수 없습니다.",
      "bindingRemoveFailed": "자격 증명 리더기 바인딩을 제거할 수 없습니다.",
      "activityCleanupFailed": "자격 증명 활동 정리를 완료할 수 없습니다.",
      "fingerprintPreviewFailed": "지문 보호 미리보기를 불러올 수 없습니다.",
      "enrollmentStatusFailed": "자격 증명 등록 상태를 새로고침할 수 없습니다.",
      "fingerprintOperationFailed": "지문 보호 작업을 완료할 수 없습니다.",
      "readerLifecycleFailed": "자격 증명 리더기 수명 주기 변경을 완료할 수 없습니다.",
      "alarm_not_disarmed": "테스트를 시작하기 전에 경비를 해제하세요.",
      "test_busy": "다른 테스트나 등록이 진행 중입니다. 끝난 뒤 다시 시도하세요."
    },
    "capability": {
      "untrusted": "신뢰하지 않음",
      "identity_only": "식별만",
      "authentication": "인증",
      "direct_action": "직접 동작"
    },
    "actionTags": {
      "title": "동작을 실행하는 태그",
      "count_one": "태그 {{count}}개",
      "count": "태그 {{count}}개",
      "edit": "레시피에서 편집",
      "purpose": "어디에 쓰나요?",
      "person": "누구인지 확인",
      "personHelp": "그 사람으로 경비를 설정하고 해제하는 태그, 카드 또는 손가락입니다.",
      "actions": "동작 실행",
      "actionsHelp": "조명을 끄거나 야간 경비를 설정하는 등의 스티커나 코드입니다. 레시피에서 설정합니다.",
      "homeAssistantTitle": "Home Assistant 태그",
      "homeAssistantHelp": "RUBISE에는 이 태그에 대한 설정이 없습니다. Home Assistant 자동화에서 이미 사용 중일 수 있습니다.",
      "giveActions": "동작 지정",
      "makePersonal": "개인용으로 만들기",
      "open": "이 태그 보기",
      "loadFailed": "Home Assistant의 태그를 불러오지 못했습니다.",
      "labelFailed": "라벨을 열지 못했습니다."
    }
  },
  "mqttReliability": {
    "queueDepth": "대기 중인 메시지",
    "overflow": "삭제된 메시지",
    "expired": "만료된 명령",
    "duplicates": "중복된 명령",
    "retainedState": "브로커에 저장된 상태",
    "retainedPolicy": "브로커에 저장된 값",
    "ignore": "저장된 값 무시",
    "cleanup": "대기 중인 토픽 정리",
    "state_only": "저장된 상태만 표시",
    "trigger": "저장된 값으로 동작 실행 허용"
  },
  "cameras": {
    "previewOff": "자동 미리보기 꺼짐",
    "genericMediaOnly": "일반 카메라는 영상만 게시하며 감지 이벤트는 게시하지 않습니다. 카메라 상태 'idle'은 움직임이나 사람을 나타내지 않습니다. 제조사 또는 ONVIF 감지 소스를 추가하거나, 아래에서 기존 HA 엔티티를 선택하세요.",
    "availableDetectionSources": "Home Assistant 감지 소스",
    "chooseDetectionSource": "감지 소스 선택",
    "sameDevice": "같은 기기",
    "sameDeviceSources": "이 HA 기기에서 매핑되지 않은 소스",
    "noPublishedSources": "Home Assistant에서 게시한 감지 엔티티가 없습니다. 카메라 영상만으로는 사람 감지를 제공할 수 없습니다.",
    "catalogSafety": "새 소스는 진단 전용으로 시작합니다. 경보에 사용하기 전에 정확한 사람 소스와 경보 구역을 선택하세요.",
    "refreshPartial": "변경 사항이 저장되었을 수 있지만 카메라 상태를 새로고침하지 못했습니다. 다시 시도하기 전에 페이지를 새로고침하세요.",
    "snapshotSourceFailed": "Home Assistant가 정지 이미지를 가져오지 못했습니다. Home Assistant에서 카메라의 정지 이미지 URL 또는 스트림 소스를 확인하세요.",
    "snapshotNotSupported": "이 카메라에는 사용 가능한 스냅샷 소스가 없습니다. Home Assistant에서 정지 이미지 제공자를 설정하거나 ONVIF 스냅샷을 사용하세요.",
    "attention": "확인 필요",
    "available": "사용 가능",
    "unavailable": "사용할 수 없음",
    "configure": "설정",
    "save": "저장",
    "close": "닫기",
    "onvif": {
      "password": "비밀번호",
      "up": "위로 틸트",
      "zoom_in": "확대",
      "username": "사용자 이름",
      "left": "왼쪽으로 팬",
      "zoom_out": "축소",
      "right": "오른쪽으로 팬",
      "down": "아래로 틸트",
      "port": "ONVIF 포트",
      "add": "카메라 추가",
      "topics": "이벤트 토픽",
      "ptzAvailable": "PTZ 사용 가능",
      "profiles": "미디어 프로필",
      "test": "연결 테스트",
      "select": "이 카메라 사용",
      "ptzUnavailable": "PTZ 기능 없음",
      "probeReady": "연결 확인됨",
      "relink": "ONVIF 카메라 다시 연결",
      "discover": "로컬 카메라 검색",
      "title": "직접 ONVIF 카메라 추가",
      "host": "로컬 카메라 IP 주소",
      "name": "표시 이름 (선택 사항)",
      "ptzControls": "카메라 팬, 틸트, 줌",
      "safeDefaults": "이벤트 토픽은 진단 전용으로 시작합니다. 등록 후 경보 입력을 명시적으로 선택하세요.",
      "clockProblem": "카메라 시계가 잘못되었거나 읽을 수 없어 RUBISE가 이 카메라의 감지를 무시합니다. 카메라의 날짜와 시간을 설정한 다음 실시간 감지를 확인하세요.",
      "haTransportGuidance": "Home Assistant에서 설정 > 기기 및 서비스 > ONVIF > 설정을 여세요. Tapo C200의 경우 RTSP 전송을 UDP로 먼저 시도해 보세요. 한 번의 테스트에서 UDP 멀티캐스트도 사람 이벤트를 전달했지만 TCP/HTTP는 그렇지 않았습니다. RTSP 전송은 영상을 제어하므로, 경보에 사용하기 전에 각 카메라에서 실제 사람 이벤트를 확인하세요."
    },
    "enable": "활성화",
    "disable": "비활성화",
    "exclude": "제외",
    "restore": "복원",
    "forget": "삭제",
    "reconcile": "기능 새로고침",
    "lifecycle": {
      "managed": "관리됨",
      "disabled": "비활성화됨",
      "excluded": "제외됨"
    },
    "zone": "구역",
    "destination": {
      "diagnostics": "진단 전용",
      "ignore": "무시",
      "alert_only": "알림 전용",
      "alarm_sensor": "경보 센서"
    },
    "type": {
      "motion": "움직임",
      "occupancy": "재실",
      "sound": "소리",
      "tamper": "변조",
      "custom": "사용자 지정",
      "pet": "반려동물",
      "person": "사람",
      "vehicle": "차량",
      "package": "택배",
      "doorbell": "초인종",
      "intrusion": "침입",
      "crying": "아기 울음",
      "glass_break": "유리 깨짐",
      "scene_change": "장면 변화",
      "line_crossing": "선 넘음",
      "health_problem": "카메라 문제"
    },
    "title": "카메라",
    "stopTest": "테스트 중지",
    "alertOnly": "알림 전용",
    "working": "작업 중...",
    "openCamera": "카메라 열기",
    "name": "카메라 이름",
    "destinationLabel": "RUBISE 사용",
    "add": "카메라 관리",
    "takeSnapshot": "스냅샷 찍기",
    "alarmSensors": "카메라 센서",
    "lastDetection": "마지막 감지",
    "detectionType": "감지 유형",
    "managed": "관리되는 카메라",
    "candidates": "Home Assistant 카메라",
    "test": "감지 테스트",
    "group": {
      "home_assistant": "Home Assistant 카메라",
      "onvif": "직접 ONVIF 카메라",
      "manual": "일반 / 수동 카메라",
      "unavailable": "사용 불가 / 복구 필요"
    },
    "discover": "카메라 검색",
    "noMedia": "카메라 엔티티 없음",
    "detectionSource": "감지 엔티티",
    "snapshotLoading": "스냅샷 로드 중",
    "addManual": "카메라 소스 추가",
    "sourceEventType": "소스 이벤트 유형",
    "onvifTopic": "ONVIF 이벤트 토픽",
    "keepZone": "현재 구역 유지",
    "detections": "감지 채널",
    "mapTopic": "진단용으로 추가",
    "testObserved": "관찰된 감지",
    "addDetection": "감지 소스 추가",
    "unknownTopics": "매핑되지 않은 ONVIF 토픽",
    "snapshotAlt": "카메라 설정 스냅샷",
    "saved": "카메라 설정이 저장되었습니다.",
    "identity": "안정적인 소스 식별자",
    "empty": "아직 관리되는 카메라가 없습니다.",
    "cameraEntity": "Home Assistant 카메라 엔티티 (선택 사항)",
    "errors": {
      "onvif_ptz_busy": "다른 PTZ 이동이 진행 중입니다.",
      "onvif_credentials_invalid": "카메라 사용자 이름과 비밀번호를 입력하세요.",
      "onvif_endpoint_invalid": "올바른 로컬 ONVIF 호스트와 포트를 입력하세요.",
      "onvif_connect_timeout": "ONVIF 카메라가 제때 응답하지 않았습니다.",
      "onvif_ptz_failed": "PTZ 명령이 실패했습니다. 감지에는 영향이 없습니다.",
      "onvif_endpoint_already_managed": "이 ONVIF 엔드포인트는 이미 RUBISE에서 관리되고 있습니다.",
      "sensor_binding_conflict": "이 엔티티는 이미 다른 관리 센서에 바인딩되어 있습니다.",
      "camera_zone_required": "이 감지를 경보에 사용하기 전에 구역을 선택하세요.",
      "camera_test_already_active": "카메라 감지 테스트가 이미 실행 중입니다. 먼저 중지하세요.",
      "onvif_discovery_failed": "ONVIF 검색에 실패했습니다. 카메라 주소를 직접 입력하세요.",
      "camera_detection_entity_missing": "감지 엔티티를 현재 Home Assistant에서 사용할 수 없습니다.",
      "onvif_probe_busy": "실행 중인 카메라 연결 테스트가 너무 많습니다. 잠시 후 다시 시도하세요.",
      "onvif_ptz_unsupported": "이 카메라 프로필은 안전한 연속 PTZ 이동을 지원하지 않습니다.",
      "camera_detection_source_conflict": "이 감지 소스는 이미 다른 카메라 채널에 지정되어 있습니다.",
      "camera_save_failed": "카메라 설정을 저장할 수 없습니다. 변경 사항이 적용되지 않았습니다.",
      "onvif_discovery_unavailable": "로컬 ONVIF 검색을 사용할 수 없습니다. 카메라 주소를 직접 입력하세요.",
      "onvif_connect_failed": "ONVIF 카메라에 연결할 수 없습니다. 주소와 자격 증명을 확인하세요.",
      "camera_event_type_required": "알림이나 경보에 이 이벤트를 사용하기 전에 정확한 소스 이벤트 유형을 입력하세요.",
      "onvif_already_in_home_assistant": "이 ONVIF 카메라는 이미 Home Assistant에 설정되어 있습니다. 대신 해당 HA 엔티티를 사용하세요.",
      "onvif_dependency_unavailable": "선택적 ONVIF 라이브러리를 설치할 수 없었습니다. Home Assistant 카메라 감지에는 영향이 없습니다.",
      "onvif_ptz_stop_failed": "PTZ 중지 명령이 실패했습니다. 카메라 위치를 확인하세요. 기기 측 시간 제한으로 이동이 멈춰야 합니다."
    },
    "onvifItem": "ONVIF 이벤트 항목 (정확한 입력값, 예: ishuman)",
    "snapshotPrivacy": "이 설정 미리보기는 RUBISE에 저장되지 않습니다.",
    "error": "카메라 작업을 완료할 수 없습니다.",
    "snapshotUnavailable": "Home Assistant가 이 카메라에 스냅샷 프록시를 제공하지 않습니다.",
    "forgetConfirm": "이 카메라와 저장된 직접 ONVIF 자격 증명을 삭제할까요?",
    "snapshotFailed": "스냅샷 요청이 실패했습니다. 카메라 감지에는 영향이 없습니다.",
    "noDetections": "설정된 감지 소스가 없습니다. 지원되는 Home Assistant 엔티티를 추가하세요.",
    "discoveryUnavailable": "카메라 검색을 사용할 수 없습니다. 관리되는 카메라 감지는 계속 활성 상태입니다.",
    "intro": "카메라 감지를 경보 센서와 알림으로 사용합니다. 실시간 영상은 Home Assistant가 처리합니다.",
    "manualMediaNote": "영상 전용 소스는 감지를 제공하지 않습니다. 경보에 사용하려면 이진 센서 또는 이벤트 엔티티를 바인딩하세요.",
    "monitor": "모니터",
    "manage": "관리",
    "previous": "이전",
    "next": "다음",
    "seconds": "초",
    "off": "끔",
    "detectedAt": "감지 시각",
    "capturedAt": "캡처 시각",
    "refreshPreview": "정지 이미지 새로고침",
    "noPreview": "아직 미리보기 없음",
    "captureFailed": "캡처 실패",
    "eventStills": "감지 정지 이미지",
    "captureInterval": "자동 미리보기",
    "noEventStills": "감지 정지 이미지 없음",
    "captureQueued": "정지 이미지 캡처가 대기열에 추가되었습니다.",
    "eventStillAlt": "카메라 감지 정지 이미지",
    "captureOnDetection": "이 감지 시 정지 이미지 캡처",
    "actionsMore": "더 많은 동작",
    "overview": "개요",
    "diagnostics": "진단",
    "useForAlerts": "센서 알림",
    "useForAlarm": "경보 발령",
    "observedLive": "실시간 활동 관찰됨",
    "inferredType": "이름에서 추정한 유형",
    "advertisedOnly": "사용 가능하지만 아직 관찰되지 않음",
    "addOrRepairSource": "감지 소스 추가 또는 복구",
    "advancedSource": "소스 상세 및 수동 매핑",
    "neverObserved": "아직 기록된 감지 활동 없음",
    "motionWarning": "일반 움직임은 곤충, 반려동물 또는 카메라 감도로 인해 발생할 수 있습니다. 경보에 사용하기 전에 실제 이벤트를 확인하세요.",
    "access": "모바일 접근",
    "mobileControls": "모바일 카메라 컨트롤",
    "mobileAccess": "이 카메라를 볼 수 있는 사람",
    "mobileAccessModes": {
      "admin_only": "관리자만",
      "all": "모든 모바일 프로필",
      "restricted": "선택한 사용자만"
    },
    "mobileAccessAllow": "허용된 사용자",
    "mobileAccessMode": "보기 정책",
    "mobileAccessDeny": "제외된 사용자",
    "addCatalogDetection": "카탈로그에서 추가",
    "addManualDetection": "수동으로 추가"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "저장소 {used}, 복구 {recovery}, 여유 {free}",
      "capacityForecast": "저널 증가량 {daily}/일, 예비 공간 여유 {days}일(회수 없음)",
      "capacityWarning": "저장소가 7일 이내에 저널 예비 공간에 도달할 수 있습니다.",
      "pendingMutations": "대기 {count}개, 예상 크기 {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "내보내기가 가져오기 한도에 맞습니다.",
      "importWarning": "내보내기가 가져오기 한도에 가깝거나 초과하거나 호환성을 알 수 없습니다.",
      "importNearLimit": "내보내기는 맞지만 가져오기 크기 한도에 가깝습니다.",
      "importIncompatible": "내보내기가 현재 가져오기 한도 또는 스키마를 충족하지 못합니다.",
      "importUnknown": "HTTP 한도를 알 수 없어 내보내기 호환성을 알 수 없습니다."
    }
  }
};
