export default {
  "meta": {
    "id": "tr",
    "label": "Turkish",
    "nativeLabel": "Türkçe",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm paneli yüklenemedi."
    },
    "tabs": {
      "overview": "Genel Bakış",
      "users": "Kullanıcılar",
      "modes": "Modlar",
      "zones": "Bölgeler",
      "sensors": "Sensörler",
      "rfBridge": "RF Bridge",
      "devices": "Cihazlar",
      "recipes": "Tarifler",
      "esphomeManager": "ESPHome Manager",
      "notifications": "Bildirimler",
      "sensorAlerts": "Sensör Uyarıları",
      "system": "Sistem",
      "mqttManager": "MQTT Yöneticisi",
      "help": {
        "overview": "Geçerli alarm durumu ve kurulum özeti.",
        "users": "PIN'ler, roller ve kimlik bilgileri.",
        "modes": "Kurma modu davranışı.",
        "zones": "Sensör grupları ve alanlar.",
        "sensors": "Yönetilen alarm sensörleri.",
        "sensorAlerts": "Sensör başına uyarı kuralları.",
        "notifications": "Bildirim cihazları, grupları ve kuralları.",
        "recipes": "Alarmla tetiklenen eylemler ve zamanlamalar.",
        "devices": "Home Assistant varlıklarını keşfedin.",
        "mqttManager": "MQTT köprüsü ve keşif.",
        "rfBridge": "Entegre RF sensör eşleştirme ve tanılama.",
        "esphomeManager": "ESPHome cihazları ve YAML oluşturucu.",
        "system": "Genel ayarlar.",
        "alarmCard": "Pano alarm kartını ve kurulum yardımcısını özelleştirin.",
        "sos": "Sessiz zorlama, panik kaynakları ve acil durum olayları."
      },
      "alarmCard": "Alarm Kartı",
      "sos": "SOS / Zorlama"
    },
    "common": {
      "actions": "Eylemler",
      "add": "Ekle",
      "adding": "Ekleniyor...",
      "advancedMode": "Gelişmiş mod",
      "alarm": "Alarm",
      "all": "Tümü",
      "apply": "Uygula",
      "available": "kullanılabilir",
      "bindings": "bağlama",
      "cancel": "İptal",
      "close": "Kapat",
      "change": "Değiştir",
      "clear": "Temizle",
      "confirm": "Onayla",
      "conflict": "Ayarlar başka bir yerde değiştirildi. Kaydetmeden önce yenileyip gözden geçirin.",
      "continue": "Devam",
      "copy": "Kopyala",
      "copied": "kopyalandı",
      "delete": "Sil",
      "disable": "Devre dışı bırak",
      "diagnostics": "Tanılama",
      "disabled": "devre dışı",
      "duplicate": "Çoğalt",
      "edit": "Düzenle",
      "enable": "Etkinleştir",
      "enabled": "etkin",
      "error": "Hata",
      "export": "Dışa aktar",
      "import": "İçe aktar",
      "inactive": "Etkin değil",
      "active": "Etkin",
      "id": "Kimlik",
      "language": "Dil",
      "loading": "Yükleniyor",
      "managed": "Yönetilen",
      "no": "Hayır",
      "never": "hiçbir zaman",
      "none": "Yok",
      "refresh": "Yenile",
      "reload": "Yeniden yükle",
      "remove": "Kaldır",
      "replace": "Yerine koy",
      "retry": "Yeniden dene",
      "reset": "Sıfırla",
      "resetStats": "İstatistikleri sıfırla",
      "save": "Kaydet",
      "saved": "Kaydedildi",
      "saving": "Kaydediliyor...",
      "search": "Ara",
      "settings": "Ayarlar",
      "showAll": "Tümünü göster ({{count}})",
      "showAll_one": "Tümünü göster ({{count}})",
      "showLess": "Daha az göster",
      "unavailable": "kullanılamıyor",
      "unknown": "Bilinmiyor",
      "unsaved": "Kaydedilmedi",
      "validate": "Doğrula",
      "yes": "Evet",
      "states": {
        "disarmed": "Devre dışı",
        "armed_home": "Kurulu (evde)",
        "armed_away": "Kurulu (dışarıda)",
        "armed_night": "Kurulu (gece)",
        "armed_vacation": "Kurulu (tatil)",
        "armed_custom_bypass": "Kurulu (özel atlama)",
        "arming_home": "Kuruluyor (evde)",
        "arming_away": "Kuruluyor (dışarıda)",
        "arming": "Kuruluyor",
        "pending": "Beklemede",
        "triggered": "Tetiklendi",
        "sos_triggered": "SOS / Zorlama tetiklendi",
        "sos_cleared": "SOS / Zorlama çözüldü"
      },
      "print": "Yazdır",
      "deleteConfirm": "{{name}} silinsin mi?",
      "help": "Yardım",
      "enabledLabel": "Etkin",
      "disabledLabel": "Devre dışı",
      "typeToConfirm": "Onaylamak için ifadeyi yazın",
      "ok": "Tamam",
      "hide": "Gizle"
    },
    "errors": {
      "unexpected": "Beklenmeyen bir hata oluştu",
      "loadConfig": "Yapılandırma yüklenemedi",
      "panelSectionFailed": "Panel bölümü yüklenemedi",
      "saveFailed": "Kaydetme başarısız",
      "adminPinRequired": "Bu değişiklik için yönetici PIN'i gerekli",
      "reloadFailed": "Yeniden yükleme başarısız oldu",
      "actionFailed": "Eylem başarısız oldu",
      "sectionFailedToLoad": "Panel bölümü yüklenemedi",
      "sectionFailedToRender": "Panel bölümü işlenemedi",
      "configReloadFailed": "Yapılandırma yeniden yüklemesi başarısız oldu",
      "retry": "Yeniden dene",
      "reloadPanel": "Paneli yeniden yükle",
      "resumeRecovered": "Panel tarayıcı sürdürüldükten sonra kurtarıldı",
      "activeTabUnavailable": "Etkin bölüm artık kullanılamıyor",
      "adminPinTitle": "Yönetici PIN'i ile onayla",
      "admin_pin_required": "Bu değişiklik için yönetici PIN'i gerekli",
      "transitionRecovered": {
        "title": "Alarm geçişi kurtarıldı",
        "message": "Önceki kurma işlemi tamamlanmadı ve alarm Devre dışı durumuna döndürüldü."
      },
      "adminPinNotEntered": "Kaydedilmedi. Bu değişiklik için yönetici PIN'i gerekir.",
      "adminPinWrong": "Kaydedilmedi. Bu yönetici PIN'i yanlış.",
      "door_side_unknown": "RUBISE kapıyı net duyamadı. Kapıyı bir kez açın veya kapatın, sonra yeniden yanıtlayın.",
      "integrated_rf_bridge_disabled": "RF Bridge kapalı. RF Bridge ayarlarından açın.",
      "notifications_disabled": "Bildirimler kapalı. Bildirimler bölümünden açın.",
      "notification_device_disabled": "Bu cihaz henüz RUBISE uyarılarını almıyor. Önce etkinleştirin.",
      "no_enabled_notification_targets": "Henüz hiçbir cihaz bildirimler için etkinleştirilmedi.",
      "pin_already_in_use": "Bu PIN zaten kullanılıyor. Başka bir PIN seçin.",
      "invalid_pin_format": "PIN 4 ila 10 rakamdan oluşur."
    },
    "overview": {
      "currentState": "Geçerli durum",
      "armDisarm": "Kur / Devre dışı bırak",
      "dashboards": "Pano",
      "enterPin": "PIN girin",
      "pinRequired": "PIN gerekli",
      "submit": "Gönder",
      "cancelAction": "İptal",
      "noActiveZones": "Etkin bölge yok",
      "sensorsOnline": "Çevrimiçi sensörler",
      "zonesCovered": "Kapsanan bölgeler",
      "recentActivity": "Son etkinlik",
      "cards": {
        "notificationTargets": "Bildirim Hedefleri",
        "sensorSummary": "Sensör Özeti",
        "systemSetup": "Sistem Kurulumu",
        "automationSummary": "Otomasyon Özeti",
        "companionTargets": "Companion bildirim hedefleri",
        "cameras": "Yönetilen kameralar"
      },
      "metrics": {
        "enabled": "Etkin",
        "available": "Kullanılabilir",
        "unavailable": "Kullanılamıyor",
        "total": "Toplam",
        "managed": "Yönetilen",
        "known": "Bilinen",
        "alerts": "Uyarılar",
        "armModes": "Kurma modları",
        "visibleZones": "Görünen bölgeler",
        "admins": "Yöneticiler",
        "otherUsers": "Diğer kullanıcılar",
        "alarmActions": "Alarm eylemleri",
        "inputAdapters": "Giriş bağdaştırıcıları",
        "schedules": "Zamanlamalar",
        "targets": "Hedefler",
        "alertRules": "Uyarı kuralları",
        "users": "Kullanıcılar",
        "reactions": "Tepkiler",
        "actionSchedules": "Eylem zamanlamaları",
        "vacationSchedules": "Tatil zamanlamaları",
        "alarmSchedules": "Alarm zamanlamaları",
        "paired": "Eşleştirildi",
        "warnings": "Uyarılar",
        "bursts": "Ani artışlar",
        "runtime": "Çalışma zamanı",
        "devices": "Cihazlar",
        "panels": "Paneller"
      },
      "status": {
        "allTargetsReachable": "Etkin tüm hedeflere ulaşılabiliyor",
        "noEnabledTargets": "Etkin bildirim hedefi yok",
        "noActiveSensorAlerts": "Etkin sensör uyarısı yok",
        "historyPanelEnabled": "Geçmiş paneli etkin",
        "historyPanelDisabled": "Geçmiş paneli devre dışı",
        "noAutomationRecipes": "Yapılandırılmış otomasyon tarifi yok",
        "moreUnavailable": "{{count}} tane daha kullanılamıyor",
        "moreUnavailable_one": "{{count}} tane daha kullanılamıyor",
        "armModesEnabled": "Etkin kurma modu: {{count}}",
        "armModesEnabled_one": "Etkin kurma modu: {{count}}",
        "usersGuests": "{{users}} kullanıcı, {{guests}} misafir",
        "reactionsSchedules": "{{reactions}} tepki, {{schedules}} zamanlama",
        "targetsCount": "Hedef: {{count}}",
        "targetsCount_one": "Hedef: {{count}}",
        "knownSensorsCount": "Bilinen sensör: {{count}}",
        "knownSensorsCount_one": "Bilinen sensör: {{count}}",
        "sensorAlertsCount": "Sensör uyarısı: {{count}}",
        "sensorAlertsCount_one": "Sensör uyarısı: {{count}}",
        "actionTargetsCount": "Eylem hedefi: {{count}}",
        "actionTargetsCount_one": "Eylem hedefi: {{count}}"
      },
      "hero": {
        "title": "Geçerli Alarm Durumu",
        "description": "Genel Bakış, durum ve gezinme panosudur. Kur / devre dışı bırak denetimleri için Akıllı Alarm Kartı'nı kullanın.",
        "ready": "Hazır",
        "protected": "Korumalı",
        "pending": "Kuruluyor veya bekleniyor",
        "triggered": "Alarm tetiklendi",
        "triggeredBy": "Tetikleyen: {{sensor}}",
        "exitDelay": "Çıkış gecikmesi: {{seconds}} sn",
        "entryDelay": "Giriş gecikmesi: {{seconds}} sn",
        "waiting": "Güncelleme bekleniyor",
        "lastActivity": "Son etkinlik: {{sensor}} · {{time}}",
        "noActivity": "Yakın zamanda sensör etkinliği yok"
      },
      "actions": {
        "openAlarmCard": "Alarm Kartını aç",
        "openHistory": "Geçmişi aç",
        "enableHistory": "Geçmişi etkinleştir",
        "openNotifications": "Bildirimleri aç",
        "openSensors": "Sensörleri aç",
        "openSensorAlerts": "Sensör Uyarılarını aç",
        "openSystem": "Sistemi aç",
        "openUsers": "Kullanıcıları aç",
        "openRecipes": "Tarifleri aç",
        "openRfBridge": "RF Bridge'i aç",
        "openEspHome": "ESPHome Manager'ı aç"
      },
      "tones": {
        "ok": "Tamam",
        "info": "Bilgi",
        "warn": "Dikkat gerekiyor",
        "critical": "Kritik",
        "neutral": "Durum"
      },
      "health": {
        "title": "Sistem Durumu",
        "description": "Ana RUBISE Home Alarm alt sistemleri için kompakt durum kartları.",
        "notifications": {
          "title": "Bildirim hedefleri",
          "ok": "Etkin tüm hedeflere ulaşılabiliyor",
          "unavailable": "Kullanılamayan hedef: {{count}}",
          "unavailable_one": "Kullanılamayan hedef: {{count}}",
          "disabled": "Bildirimler devre dışı"
        },
        "sensors": {
          "title": "Sensör özeti",
          "ok": "Etkin sensör bildirilmedi",
          "active": "Etkin sensör: {{count}}",
          "active_one": "Etkin sensör: {{count}}"
        },
        "system": {
          "title": "Sistem kurulumu",
          "ok": "Temel kurulum hazır görünüyor",
          "historyOff": "Geçmiş paneli devre dışı"
        },
        "automation": {
          "title": "Otomasyon özeti",
          "summary": "{{reactions}} tepki · {{schedules}} zamanlama",
          "invalid": "Geçersiz zamanlama: {{count}}",
          "invalid_one": "Geçersiz zamanlama: {{count}}"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Çalışma zamanı etkin",
          "enabled": "Etkin, etkinlik bekleniyor",
          "disabled": "Entegre RF Bridge devre dışı"
        },
        "esphome": {
          "title": "ESPHome Manager",
          "summary": "Yönetilen cihaz: {{count}}",
          "summary_one": "Yönetilen cihaz: {{count}}",
          "empty": "Yönetilen cihaz yok"
        }
      },
      "attention": {
        "title": "Dikkat Gerektirenler",
        "description": "Net bir nedeni ve etkisi olan, işlem gerektiren öğeler.",
        "notificationsDisabled": {
          "title": "Bildirimler devre dışı",
          "description": "RUBISE, bildirim göndermeyecek şekilde yapılandırılmış.",
          "reason": "Genel Bildirimler anahtarı kapalı.",
          "impact": "Alarm, SOS ve Sensör Uyarısı olayları yine de kaydedilebilir, ancak yapılandırılmış hedefler üzerinden kimseye bildirim gitmez."
        },
        "noNotificationTargets": {
          "title": "Yapılandırılmış bildirim hedefi yok",
          "description": "Uyarı göndermek için hedef yok.",
          "reason": "Hiçbir mobil uygulama, notify hizmeti veya özel olay hedefi yapılandırılmamış.",
          "impact": "Bildirimler etkin olsa bile RUBISE'ın alarm veya sensör uyarısı mesajlarını gönderecek yeri yok."
        },
        "notificationUnavailable": {
          "title": "Kullanılamayan bildirim hedefi: {{count}}",
          "title_one": "Kullanılamayan bildirim hedefi: {{count}}",
          "description": "Etkin bildirim hedeflerinden bir veya daha fazlasına şu anda ulaşılamıyor.",
          "reason": "Etkin hedef sayısı {{count}}: kullanılamıyor veya kullanılabilirlik bilgisi eksik.",
          "reason_one": "Etkin hedef sayısı {{count}}: kullanılamıyor veya kullanılabilirlik bilgisi eksik.",
          "impact": "Önemli alarm veya sensör uyarısı bildirimleri her hedeflenen cihaza veya hizmete ulaşmayabilir."
        },
        "noManagedSensors": {
          "title": "Yönetilen alarm sensörü yok",
          "description": "Alarmın değerlendireceği yönetilen sensör envanteri yok.",
          "reason": "RUBISE tarafından yönetilen sensör yapılandırılmamış.",
          "impact": "Sensörler eklenip atanana kadar bölgeler ve alarm modları evi koruyamaz."
        },
        "activeSensors": {
          "title": "Etkin sensör: {{count}}",
          "title_one": "Etkin sensör: {{count}}",
          "description": "Alarm durumu sensörleri ilgili kıldığı sürece sensörler etkindir.",
          "reason": "Alarm kurulu, kuruluyor, beklemede veya tetiklenmiş durumda ve etkin sensör sayısı {{count}}.",
          "reason_one": "Alarm kurulu, kuruluyor, beklemede veya tetiklenmiş durumda ve etkin sensör sayısı {{count}}.",
          "impact": "Açık veya etkin sensörler hazır olma durumunu, giriş/çıkış gecikmesini ya da geçerli tetikleme bağlamını etkileyebilir."
        },
        "sensorAlertsDisabled": {
          "title": "Sensör Uyarıları yapılandırılmış ama devre dışı",
          "description": "Sessiz varlık uyarıları yapılandırılmış ama tetiklenmeyecek.",
          "reason": "Sensör Uyarıları özelliği devre dışıyken Sensör Uyarısı kuralı sayısı: {{count}}.",
          "reason_one": "Sensör Uyarıları özelliği devre dışıyken Sensör Uyarısı kuralı sayısı: {{count}}.",
          "impact": "Ana alarm değişmez, ancak yalnızca bildirim gönderen bu kurallar eşleşen sensörler veya bölgeler etkin olduğunda bildirim göndermez."
        },
        "historyDisabled": {
          "title": "Geçmiş paneli devre dışı",
          "description": "Ayrıntılı yerel Geçmiş paneli kayıtlı değil.",
          "reason": "Alarm Geçmişi paneli ayarı kapalı.",
          "impact": "Genel Bakış yine de kısa bir son etkinlik özeti gösterebilir, ancak ayrıntılı zaman çizelgeleri, yeniden oynatma, ısı haritaları ve dışa aktarmalar kenar çubuğundan kullanılamaz."
        },
        "noAdmins": {
          "title": "Yapılandırılmış yönetici kullanıcı yok",
          "description": "Hiçbir RUBISE kullanıcısı şu anda yönetici rolüne sahip değil.",
          "reason": "Kullanıcılar listesinde yönetici rolünde kullanıcı yok.",
          "impact": "Yönetici gerektiren işlemler için yönetici hesabı gerektiğinden yönetim ve kurtarma iş akışları belirsizleşebilir."
        },
        "invalidSchedules": {
          "title": "Geçersiz zamanlama: {{count}}",
          "title_one": "Geçersiz zamanlama: {{count}}",
          "description": "Bazı Tarifler zamanlamaları zamanlayıcıya kaydedilemedi.",
          "reason": "Zamanlama sayısı {{count}}: saat, gün, eylem veya güvenlik yapılandırması geçersiz.",
          "reason_one": "Zamanlama sayısı {{count}}: saat, gün, eylem veya güvenlik yapılandırması geçersiz.",
          "impact": "Bu zamanlamalar, yapılandırmaları düzeltilene kadar çalışmaz."
        },
        "noNextRun": {
          "title": "Sonraki çalıştırması olmayan zamanlama: {{count}}",
          "title_one": "Sonraki çalıştırması olmayan zamanlama: {{count}}",
          "description": "Etkin bazı zamanlamaların şu anda yeniden çalışması öngörülmüyor.",
          "reason": "Etkin ama gelecekte çalışma zamanı olmayan zamanlama sayısı: {{count}}.",
          "reason_one": "Etkin ama gelecekte çalışma zamanı olmayan zamanlama sayısı: {{count}}.",
          "impact": "Zamanlama kasıtlı olarak kapsam dışı olabilir ya da günlerinin, saatinin, eylemlerinin veya mod sınırlarının ayarlanması gerekebilir."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge, eşleştirilmiş sensörlerle devre dışı",
          "description": "Eşleştirilmiş RF sensörleri var, ancak entegre RF Bridge çalışma zamanı kapalı.",
          "reason": "Entegre RF alımı devre dışıyken RF Bridge'de kayıtlı eşleştirilmiş sensörler var.",
          "impact": "Kayıtlı RF sensör tanımları duruyor, ancak canlı RF etkinliği entegre köprü üzerinden işlenmeyecek."
        },
        "rfWarnings": {
          "title": "RF Bridge uyarısı: {{count}}",
          "title_one": "RF Bridge uyarısı: {{count}}",
          "description": "RF Bridge tanılaması, gözden geçirilmesi gerekebilecek uyarı grupları buldu.",
          "reason": "Şu anda bildirilen RF Bridge uyarı grubu sayısı: {{count}}.",
          "reason_one": "Şu anda bildirilen RF Bridge uyarı grubu sayısı: {{count}}.",
          "impact": "Bazı RF sensörlerinde eşleme, tanıma, bastırma veya tetiklenebilirlik sorunları olabilir."
        },
        "esphomeWarnings": {
          "title": "ESPHome uyarısı: {{count}}",
          "title_one": "ESPHome uyarısı: {{count}}",
          "description": "ESPHome Manager'da oluşturulan veya cihaz düzeyinde uyarılar var.",
          "reason": "Şu anda bildirilen ESPHome uyarısı sayısı: {{count}}.",
          "reason_one": "Şu anda bildirilen ESPHome uyarısı sayısı: {{count}}.",
          "impact": "Oluşturulan paneller veya yönetilen modüller çalışmaya devam edebilir, ancak güvenmeden önce yapılandırmaları gözden geçirilmelidir."
        },
        "labels": {
          "reason": "Neden:",
          "impact": "Neden önemli:"
        },
        "dismiss": "Yoksay",
        "dismissAria": "{{title}} bildirimini yoksay",
        "showDismissed": "Yok sayılanları göster ({{count}})",
        "showDismissed_one": "Yok sayılanları göster ({{count}})",
        "dismissedDescription": "Geçerli bildirimler yok sayıldı. İlgili durum değişirse geri dönecekler.",
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" kimseye bildirim göndermiyor",
          "description": "Bu bildirim açık, ancak hiçbir grubunda etkin bir telefon veya hedef yok.",
          "reason": "Bu kuraldaki her grup boş, ya da cihazları devre dışı veya bir yöneticiye atanmamış.",
          "impact": "Bu durumda RUBISE bunu kaydeder ama kimse bildirim almaz. Gruba bir cihaz ekleyin veya başka bir grup seçin."
        }
      },
      "registry": {
        "description": "Paylaşılan arka uç denetimlerinden alınan geçerli işletim durumu. Sağlıklı isteğe bağlı sistemler kompakt kalır.",
        "openConfiguration": "Yapılandırmayı gözden geçir",
        "healthySystems": "Sağlıklı sistemler ({{count}})",
        "healthySystems_one": "Sağlıklı sistemler ({{count}})",
        "loading": "Sistem durumu yükleniyor.",
        "states": {
          "healthy": "Tamam",
          "informational": "Bilgi",
          "degraded": "Dikkat gerekiyor",
          "critical": "Kritik",
          "unknown": "Bilinmiyor",
          "disabled": "Devre dışı",
          "not_configured": "Yapılandırılmadı"
        },
        "categories": {
          "core_protection": "Temel koruma",
          "communications": "İletişim",
          "automation": "Otomasyon",
          "integrity": "Bütünlük ve bakım"
        },
        "providers": {
          "alarm_runtime": "Alarm çalışma zamanı",
          "protection_coverage": "Koruma kapsamı",
          "sensors": "Sensörler",
          "credentials_access": "Kimlik bilgileri ve erişim",
          "notifications": "Bildirim gönderimi",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Tarifler ve zamanlamalar",
          "sensor_alerts": "Sensör Uyarıları",
          "storage": "Depolama durumu",
          "backup_recovery": "Yedekleme ve kurtarma",
          "sos_duress": "SOS / Zorlama",
          "capability_registry": "Alarm eylemleri",
          "guided_test": "Rehberli alarm testi",
          "phone_departure": "Telefonun Ayrılması",
          "history_retention": "Geçmiş saklama",
          "configuration_sync": "Yapılandırma eşitleme",
          "cameras": "Kameralar"
        },
        "summary": {
          "sos": "Etkin SOS olayı: {{active}}",
          "phoneDeparture": "{{rules}} Akıllı Kurma kuralı; {{profiles}} konum profili",
          "capabilities": "{{targets}} kayıtlı hedef; {{unavailable}} kullanılamıyor",
          "sync": "Yapılandırma revizyonu {{revision}} eşitlendi",
          "history": "Geçmiş saklama: {{days}} gün",
          "guidedTest": "Rehberli test durumu: {{status}}",
          "alarmRuntime": "Geçerli durum: {{state}}",
          "protection": "Etkin {{modes}} mod, {{sensors}} sensörü koruyor",
          "sensors": "{{enabled}} etkin; {{unavailable}} kullanılamıyor",
          "notifications": "Etkin {{eligible}} hedeften {{available}} tanesine ulaşılabiliyor",
          "mqtt": "{{subscriptions}} etkin abonelik",
          "rfBridge": "{{paired}} eşleştirilmiş sensör; çalışma zamanı etkin: {{runtime}}",
          "esphome": "{{enabled}} etkin cihaz; {{unavailable}} kullanılamıyor; {{unknown}} canlı durum bekliyor",
          "recipes": "{{active}} etkin otomasyon; {{invalid}} geçersiz",
          "sensorAlerts": "{{rules}} kural; {{suspended}} askıya alındı",
          "storage": "Kanonik depolama yazmaları izleniyor",
          "backup": "Kullanılabilir {{snapshots}} kurtarma anlık görüntüsü",
          "checkFailed": "Bu durum denetimi tamamlanamadı",
          "unknown": "Durum şu anda bilinmiyor",
          "access": "{{users}} kullanıcı; {{admins}} yönetici",
          "cameras": "Kullanımdaki {{enabled}} kamera algılaması; {{unavailable}} kullanılamıyor",
          "sosClear": "Etkin SOS olayı yok · gönderim hedefleri: {{targets}}",
          "sosActive": "SOS olayı etkin · gönderim hedefleri: {{targets}}",
          "rfBridgeRunning": "Alıcı çalışıyor · eşleştirilmiş sensörler: {{paired}}",
          "rfBridgeStopped": "Alıcı durdu · eşleştirilmiş sensörler: {{paired}}"
        },
        "metrics": {
          "needs_review": "İnceleme gerekiyor",
          "active_incident": "Etkin olay",
          "delivery_targets": "Gönderim hedefleri",
          "profiles": "Profiller",
          "targets": "Hedefler",
          "revision": "Revizyon",
          "retention_days": "Saklama günü",
          "active_session": "Etkin oturum",
          "state": "Durum",
          "transition": "Geçiş",
          "enabled_modes": "Etkin modlar",
          "protected_sensors": "Korunan sensörler",
          "zones": "Bölgeler",
          "enabled": "Etkin",
          "unavailable": "Kullanılamıyor",
          "active": "Etkin",
          "users": "Kullanıcılar",
          "admins": "Yöneticiler",
          "reachable": "Ulaşılabilir",
          "needs_attention": "Dikkat gerekiyor",
          "unknown": "Bilinmiyor",
          "subscriptions": "Abonelikler",
          "available": "Kullanılabilir",
          "paired": "Eşleştirildi",
          "runtime": "Çalışma zamanı",
          "warnings": "Uyarılar",
          "invalid": "Geçersiz",
          "rules": "Kurallar",
          "suspended": "Askıya alındı",
          "write_failures": "Yazma hataları",
          "blocked": "Engellenen yazmalar",
          "recovery_snapshots": "Kurtarma anlık görüntüleri",
          "history_pending": "Kaydedilmeyi bekleyen geçmiş",
          "oldest_unsaved_seconds": "En eski kaydedilmemiş değişiklik",
          "unmerged_bytes": "Henüz birleştirilmemiş geçmiş",
          "merge_failures": "Birleştirme hataları",
          "cleanup_backlog": "Temizlik birikimi",
          "rf_pending": "Kaydedilmeyi bekleyen RF öğrenme",
          "rf_unmerged_bytes": "Henüz birleştirilmemiş RF öğrenme",
          "rf_commit_ms": "Son RF kaydetme zamanı",
          "rf_cleanup_backlog": "RF temizlik birikimi",
          "pending_mutation_estimated_bytes": "Kaydedilmemiş değişikliklerin boyutu",
          "pending_mutation_count": "Kaydedilmemiş değişiklikler",
          "capacity_warning": "Düşük disk alanı",
          "capacity_available": "Disk denetimi çalışıyor",
          "recovery_archive_bytes": "Kurtarma arşivi boyutu"
        },
        "issues": {
          "guidedTest": {
            "title": "Son rehberli test incelenmeli",
            "description": "Başarısız olan veya yönetici incelemesi gereken test öğesi sayısı: {{count}}.",
            "description_one": "Başarısız olan veya yönetici incelemesi gereken test öğesi sayısı: {{count}}.",
            "impact": "Bu test öğeleri çözülene kadar koruma tam olarak doğrulanmış sayılmamalıdır."
          },
          "alarmUnavailable": {
            "title": "Alarm çalışma zamanı kullanılamıyor",
            "description": "Birincil alarm varlığı şu anda yüklü değil.",
            "impact": "Çalışma zamanı düzelene kadar alarm durumuna ve güvenlik eylemlerine güvenilemez."
          },
          "transition": {
            "title": "Alarm geçişi incelenmeli",
            "description": "Geçiş tanılaması tutarsız veya başarısız bir watchdog durumu bildiriyor.",
            "impact": "Giriş veya çıkış gecikmesi beklendiği gibi tamamlanmayabilir."
          },
          "noModes": {
            "title": "Hiçbir alarm modu etkin değil",
            "description": "Her alarm modu devre dışı olduğundan koruma kurulamaz.",
            "impact": "Evde kullanılabilir kurulu koruma modu yok."
          },
          "sensorsUnavailable": {
            "title": "Kullanılamayan etkin sensör: {{count}}",
            "title_one": "Kullanılamayan etkin sensör: {{count}}",
            "description": "Yapılandırılmış koruma sensörleri Home Assistant'ta eksik veya kullanılamıyor.",
            "impact": "Etkilenen alanlar izinsiz giriş etkinliğini bildirmeyebilir."
          },
          "notificationTarget": {
            "title": "Bir bildirim hedefi dikkat gerektiriyor",
            "description": "Etkin hedef şu anda kullanılamıyor ({{reason}}).",
            "impact": "Bu hedefe yönlendirilen alarm veya SOS mesajları ulaşmayabilir."
          },
          "mqtt": {
            "title": "MQTT etkin ama kullanılamıyor",
            "description": "MQTT köprüsü şu anda Home Assistant'ın MQTT entegrasyonunu kullanamıyor.",
            "impact": "Yapılandırılmış MQTT girişleri ve çıkışları güncellenmeyi bırakabilir."
          },
          "rfRuntime": {
            "title": "RF Bridge çalışma zamanı etkin değil",
            "description": "Entegre RF Bridge etkin ama çalışan bir çalışma zamanı yok.",
            "impact": "Eşleştirilmiş RF sensör etkinliği alarma ulaşmayabilir."
          },
          "esphome": {
            "title": "{{name}} kullanılamıyor",
            "description": "RUBISE bu cihazın çalıştığını doğrulayamıyor. Çalışan bir cihaz RUBISE'yi dakikada en az bir kez çağırır ve son zamanlarda hiç çağrı gelmedi. Home Assistant onu yine de kullanılabilir gösterebilir.",
            "impact": "Bu panel veya modül alarm güncellemelerini alamayabilir ya da gönderemeyebilir."
          },
          "sensorAlerts": {
            "title": "Sensör Uyarısı kuralları elle onarım gerektiriyor",
            "description": "Bildirim bağımlılıklarını yitirip otomatik olarak geri yüklenemeyen kural sayısı: {{count}}.",
            "description_one": "Bildirim bağımlılıklarını yitirip otomatik olarak geri yüklenemeyen kural sayısı: {{count}}.",
            "impact": "Bu kurallar, hedefleri gözden geçirilene kadar uyarı göndermez."
          },
          "sensorAlertsSuspended": {
            "title": "Sensör Uyarısı kuralları geçici olarak askıya alındı",
            "description": "Kaldırılmış bildirim cihazlarını bekleyen kural sayısı: {{count}}.",
            "description_one": "Kaldırılmış bildirim cihazlarını bekleyen kural sayısı: {{count}}.",
            "impact": "Bu kurallar güvenli kalır ama uygun bir yol geri gelene kadar gönderim yapamaz."
          },
          "storage": {
            "title": "Kanonik depolama yazmaları başarısız oluyor",
            "description": "RUBISE art arda {{count}} depolama yazma hatası algıladı.",
            "description_one": "RUBISE art arda {{count}} depolama yazma hatası algıladı.",
            "impact": "Yapılandırma değişiklikleri yeniden başlatmada korunmayabilir; depolama durumunu hemen gözden geçirin."
          },
          "backup": {
            "title": "Yedek kurtarma başarısız oldu",
            "description": "Son geri yükleme günlüğü başarısız bir kurtarma veya geri almayı bildiriyor.",
            "impact": "Başka bir geri yüklemeden önce yapılandırma bütünlüğü gözden geçirilmelidir."
          },
          "checkFailed": {
            "title": "Bir sistem durum denetimi başarısız oldu",
            "description": "Bir alt sistem geçerli durumunu hesaplayamadı.",
            "impact": "Diğer durum sonuçları geçerli kalır, ancak bu alt sistemin durumu bilinmiyor."
          },
          "history": {
            "title": "Geçmiş saklama süresi geçersiz",
            "description": "Alarm Geçmişi etkin, ancak saklama süresi geçerli değil.",
            "impact": "Ayar düzeltilene kadar geçmiş temizliği veya saklama öngörülebilir şekilde çalışamaz."
          },
          "sos": {
            "title": "SOS için bildirim yolu yok",
            "impact": "Bildirim yolu geri gelene kadar acil durum mesajları iletilemez.",
            "description": "Bir SOS veya zorlama olayı etkin, ancak uygun etkin bir bildirim hedefi yok."
          },
          "capabilities": {
            "title": "Alarm eylemi hedefleri incelenmeli",
            "description": "Açıkça kullanılamayan etkin eylem hedefi sayısı: {{count}}.",
            "description_one": "Açıkça kullanılamayan etkin eylem hedefi sayısı: {{count}}.",
            "impact": "Bu hedefleri kullanan Tarifler veya denetimler tamamlanmayabilir."
          },
          "phoneDeparture": {
            "title": "Telefonun Ayrılması profilleri incelenmeli",
            "description": "Bağımlılıkları geçersiz olan Akıllı Kurma veya konum profili sayısı: {{count}}.",
            "description_one": "Bağımlılıkları geçersiz olan Akıllı Kurma veya konum profili sayısı: {{count}}.",
            "impact": "Bu profiller onarılana kadar ayrılışa dayalı kurma çalışmayabilir."
          },
          "cameraDetection": {
            "title": "Kullanılamayan kamera algılama girişi: {{count}}",
            "title_one": "Kullanılamayan kamera algılama girişi: {{count}}",
            "impact": "Etkilenen kamera alarm veya uyarı kanalları yeni algılamaları bildiremez.",
            "description": "Yapılandırılmış bir kamera algılama varlığı Home Assistant'ta eksik veya kullanılamıyor."
          },
          "noProtectingSensors": {
            "title": "Hiçbir sensör evinizi korumuyor",
            "description": "Sensörleriniz var, ancak etkin hiçbir kurma modu onları kullanmıyor.",
            "impact": "Bir mod, içinde sensör olan bir bölgeyi izleyene kadar alarmı kurmak hiçbir şey algılamaz."
          },
          "sensorAlertsNoPhone": {
            "description": "Haber verecek kimsesi olmayan uyarı kuralı sayısı: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} için yeni ürün yazılımı gerekiyor",
            "description": "Bu cihazın ürün yazılımı RUBISE'nin bu sürümü için çok eski, bu yüzden gönderdiği hiçbir şey ulaşmıyor. RUBISE panelinde ESPHome Manager bölümünü açın, cihazın dosyasını yeniden oluşturun ve cihaza yazın.",
            "impact": "O zamana kadar bir tuş takımı veya okuyucu alarmı kuramaz ya da devre dışı bırakamaz; bir röle de 433 MHz sensörlerini iletmez."
          },
          "esphomeRfSensors": {
            "title": "433 MHz sensörleri eski bir durumu gösteriyor olabilir",
            "description": "Hiçbir rölenin çalıştığı doğrulanmadı, bu yüzden RUBISE 433 MHz sensörlerinizden ({{count}}) haber almıyor. Her biri son durumunu göstermeye devam ediyor.",
            "impact": "Açık bir kapı kapalı görünebilir ve bu sensörler alarmı tetikleyemez."
          }
        },
        "details": "Ayrıntılar ({{count}})",
        "details_one": "Ayrıntılar ({{count}})",
        "noConfigured": "Yapılandırılmış sistem yok"
      },
      "activity": {
        "title": "Son Etkinlik",
        "description": "Son sensör etkinliğinin hafif bir görünümü. Tam olay günlüğü için Geçmiş'i açın.",
        "empty": "Henüz son etkinlik yok.",
        "unknownTime": "Bilinmeyen zaman",
        "justNow": "az önce",
        "minutesAgo": "{{count}} dk önce",
        "minutesAgo_one": "{{count}} dk önce",
        "hoursAgo": "{{count}} sa önce",
        "hoursAgo_one": "{{count}} sa önce"
      },
      "quickActions": {
        "title": "Hızlı Eylemler",
        "description": "İlgili kurulum veya yönetim alanına geçin.",
        "sensors": "Sensörler",
        "sensorAlerts": "Sensör Uyarıları",
        "notifications": "Bildirimler",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "recipes": "Tarifler",
        "alarmCard": "Alarm Kartı",
        "history": "Geçmiş",
        "guidedTest": "Rehberli alarm testini çalıştır"
      }
    },
    "users": {
      "title": "Kullanıcılar",
      "addUser": "Kullanıcı ekle",
      "editUser": "Kullanıcıyı düzenle",
      "name": "Ad",
      "role": "Rol",
      "pin": "PIN",
      "adminPin": "Yönetici PIN'i",
      "adminPinAddHelp": "Kullanıcı eklemeyi yetkilendirmek için gerekli",
      "accountEnabled": "Hesap etkin",
      "noUsers": "Yapılandırılmış kullanıcı yok",
      "credentials": "Kimlik bilgileri",
      "credentialEnrollment": "Kimlik Bilgisi Kaydı",
      "pinLockout": "PIN Kilitlemesi",
      "sosDuressMode": "SOS / Zorlama Modu",
      "sosSources": "SOS Kaynakları",
      "rfidTags": "RFID etiketleri",
      "fingerprints": "Parmak izleri",
      "roles": {
        "admin": "Yönetici",
        "user": "Kullanıcı",
        "guest": "Misafir"
      },
      "errors": {
        "adminPinRequiredAdd": "Kullanıcı eklemek için yönetici PIN'i gerekli",
        "nameRequired": "Ad gerekli",
        "pinRequired": "PIN gerekli",
        "pinMin4": "PIN en az 4 haneli olmalıdır",
        "addFailed": "Kullanıcı eklenemedi",
        "saveFailed": "Kullanıcı kaydedilemedi",
        "currentAdminPinRequired": "Geçerli yönetici PIN'i gerekli",
        "newPinRequired": "Yeni PIN gerekli",
        "pinsDoNotMatch": "PIN'ler eşleşmiyor",
        "changePinFailed": "PIN değiştirilemedi",
        "adminPinRequiredRemove": "Kullanıcıları kaldırmak için yönetici PIN'i gerekli",
        "removeFailed": "Kullanıcı kaldırılamadı",
        "lockoutMaxFailures": "En fazla hata sayısı 1 ile 50 arasında olmalıdır",
        "lockoutInitial": "İlk kilitleme süresi 1 ile 86400 saniye arasında olmalıdır",
        "lockoutMultiplier": "Çarpan 1 ile 100 arasında olmalıdır",
        "confirmDefaultSosPin": "SOS'u etkinleştirmeden önce varsayılan SOS PIN'ini onaylayın",
        "adminPinRequired": "Yönetici PIN'i gerekli",
        "sosPinMin6": "SOS PIN'i en az 6 haneli olmalıdır",
        "pickManagedSensor": "Önce yönetilen bir sensör seçin",
        "managedSensorNotFound": "Yönetilen sensör bulunamadı",
        "selectManagedPanel": "Yönetilen bir alarm paneli seçin",
        "credentialStartFailed": "Kayıt başlatılamadı",
        "credentialUpdateFailed": "Kimlik bilgisi güncellenemedi",
        "credentialRemoveFailed": "Kimlik bilgisi kaldırılamadı",
        "credentialCancelFailed": "Kayıt iptal edilemedi",
        "fingerprint_slot_in_use": "Bu yuvayı artık başka bir parmak izi kullanıyor. Bunu silin ve parmağı yeniden kaydedin.",
        "enrollment_active": "Başka bir kayıt hâlâ sürüyor. Önce onu iptal edin ya da bitmesini bekleyin."
      },
      "lockout": {
        "enable": "Kilitlemeyi etkinleştir",
        "enableHelp": "Tekrarlanan PIN hatalarından sonra erişimi kilitle",
        "logFailedAttempts": "Başarısız denemeleri günlüğe kaydet",
        "logFailedAttemptsHelp": "Her başarısız PIN'i etkinlik geçmişine kaydet",
        "maxFailures": "Kilitlemeden önce en fazla hata",
        "maxFailuresHelp": "İlk kilitlemeyi tetikleyen art arda yanlış PIN sayısı",
        "initialDuration": "İlk kilitleme süresi",
        "initialDurationHelp": "İlk kilitlemenin ne kadar sürdüğü",
        "escalationMultiplier": "Yükseltme çarpanı",
        "escalationMultiplierHelp": "Sonraki her kilitleme bu kadar kat daha uzun sürer",
        "units": {
          "failures": "hata",
          "seconds": "saniye",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS kaynakları yalnızca acil durum için ayrılmış girişler olmalıdır. Burada yönetilen bir sensör kullanıldığında gizli bir SOS bölgesine taşınır ve tüm normal alarm modlarının dışında tutulur.",
        "activeIncident": "Etkin olay: {{type}}, {{time}}",
        "noActiveIncident": "Etkin SOS olayı yok",
        "enable": "SOS / Zorlama modunu etkinleştir",
        "enableHelp": "Zorlama PIN'inin ve yapılandırılmış kaynakların SOS olayları oluşturmasına izin verir",
        "confirmDefaultPin": "Varsayılan SOS PIN'ini onayla",
        "confirmDefaultPinHelp": "Bir acil durum PIN'i hâlâ varsayılan değerini kullanırken etkinleştirmeden önce gereklidir.",
        "enablePin": "SOS PIN'ini etkinleştir",
        "enablePinHelp": "Kur ve devre dışı bırak eylemleri için özel SOS PIN'ini tanı",
        "allowDuringLockout": "Kilitleme sırasında izin ver",
        "allowDuringLockoutHelp": "SOS PIN'i ve zorlama PIN'i, PIN kilitlemesi sırasında da çalışır. 3 yanlış PIN'den sonra kilitleme bitene kadar tüm PIN'ler engellenir.",
        "pinBehavior": "PIN davranışı",
        "pinBehaviorHelp": "Sessiz devre dışı bırakma, zorla devre dışı bırakma durumları için tasarlanmıştır",
        "sourceBehavior": "Kaynak davranışı",
        "sourceBehaviorHelp": "Bağımsız SOS alarm durumunu değiştirmez",
        "silentDisarm": "Sessiz devre dışı bırakma",
        "standaloneSos": "Bağımsız SOS",
        "logIncidents": "SOS olaylarını günlüğe kaydet",
        "logIncidentsHelp": "Kayıtları yalnızca yöneticilere açık SOS denetim günlüğünde sakla",
        "requireAdminClear": "Çözmek için yönetici PIN'i iste",
        "requireAdminClearHelp": "Etkinleştirildiğinde bir olayı çözmek yönetici PIN'i gerektirir",
        "notifyGroupsHelp": "sos_triggered bildirim kuralının hedefleri",
        "notifyDevices": "Cihazlara bildir",
        "notifyDevicesHelp": "sos_triggered bildirim kuralının doğrudan cihaz hedefleri",
        "noEnabledDevices": "Etkin cihaz yok",
        "noSources": "Yapılandırılmış SOS kaynağı yok",
        "sourceMetaManaged": "Yönetilen sensör {{id}} - {{summary}}",
        "sourceMetaLegacy": "eski kaynak",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "SOS PIN'ini değiştir",
        "addSource": "Kaynak ekle",
        "changePinTitle": "SOS PIN'ini değiştir",
        "newPin": "Yeni SOS PIN'i",
        "confirmPin": "SOS PIN'ini onayla",
        "pinMinHelp": "En az 6 hane",
        "clearIncidentTitle": "SOS Olayını Çöz",
        "clearWarning": "SOS'u çözmek etkin olayı kabul etmiş sayılır.",
        "clearAdminDisabled": "Çözme işlemleri için yönetici PIN'i gereksinimi devre dışı.",
        "clearPolicyTitle": "Çözme İlkesi",
        "clearPolicyWarning": "Bu ayarı değiştirmek yönetici PIN'i gerektirir.",
        "addSourceTitle": "SOS Kaynağı Ekle",
        "editSourceTitle": "SOS Kaynağını Düzenle",
        "sourceDialogWarning": "SOS kaynakları önce Sensörler veya Cihazlar sekmelerinde yönetilen sensör olarak eklenmelidir. Burada yalnızca acil durum için ayrılmış bir sensör seçin; normal bölgelerden kaldırılıp gizli SOS bölgesine yerleştirilir.",
        "sourceDialogHelp": "Seçilen sensör, bu girişler bu yönetilen sensöre çözümlendiği sürece RF Bridge olaylarından, HA varlık bağlamalarından, harici olay kaynaklarından veya elle/özel sensör enjeksiyonlarından SOS tetikleyebilir.",
        "pickManagedSensor": "Yönetilen sensör kaynağı seçin...",
        "noManagedSensors": "Kullanılabilir yönetilen sensör yok. Önce acil durum girişini Sensörler veya Cihazlar'da ekleyin, ardından buraya dönün.",
        "supportedThrough": "Şunun üzerinden desteklenir: {{summary}}",
        "movedToTab": "SOS ve Zorlama davranışı artık SOS / Zorlama sekmesinde yapılandırılıyor. Kullanıcı kimlik bilgileri burada kalır; acil durum davranışı, kaynaklar ve olay araçları ayrılmış iş akışında yer alır.",
        "openSosTab": "SOS / Zorlama'yı aç"
      },
      "dialogs": {
        "changePinTitle": "PIN'i değiştir - {{name}}",
        "currentAdminPin": "Geçerli yönetici PIN'i",
        "newPin": "Yeni PIN",
        "confirmNewPin": "Yeni PIN'i onayla",
        "removeUserTitle": "Kullanıcıyı Kaldır - {{name}}",
        "removeUserWarning": "Bu, {{name}} kullanıcısını sistemden kalıcı olarak kaldırır. Adı gelecekteki etkinlik günlüğü kayıtlarında artık görünmez. Geçmişi korurken erişimi engellemek için bunun yerine Düzenle -> hesabı devre dışı bırak seçeneğini kullanın.",
        "removalAuthHelp": "Kaldırmayı yetkilendirmek için gerekli",
        "removeUser": "Kullanıcıyı kaldır"
      },
      "credentialsPanel": {
        "help": "Donanım kimlik bilgileri bu kullanıcının mevcut rol izinlerini izler.",
        "addTag": "Etiket ekle",
        "addRfid": "RFID ekle",
        "addFingerprint": "Parmak izi ekle",
        "rfidTags": "RFID etiketleri",
        "fingerprints": "Parmak izleri",
        "tagIdentities": "Etiket kimlikleri",
        "noRfid": "Atanmış RFID kimlik bilgisi yok.",
        "noFingerprints": "Atanmış parmak izi kimlik bilgisi yok.",
        "noTagIdentities": "Atanmış birleşik etiket kimliği yok.",
        "rfidTag": "RFID etiketi",
        "fingerprint": "Parmak izi",
        "tagIdentity": "Etiket kimliği",
        "noTagAliases": "Takma ad yok",
        "linkAlias": "Takma adı bağla",
        "revokeAlias": "Takma adı iptal et",
        "deleteAlias": "Takma adı sil",
        "revoked": "İptal edildi",
        "unverified": "Doğrulanmadı",
        "finger": "Parmak {{id}}",
        "maskedUidUnavailable": "Maskelenmiş UID kullanılamıyor",
        "panel": "Panel {{id}}",
        "confidence": "Güven {{value}}",
        "created": "Oluşturuldu: {{value}}",
        "lastUsed": "Son kullanım: {{value}}",
        "noActiveEnrollment": "Etkin kimlik bilgisi kaydı yok.",
        "fingerprintEnrollmentActive": "Parmak izi kaydı etkin",
        "rfidEnrollmentActive": "RFID kaydı etkin",
        "tagEnrollmentActive": "Etiket kaydı etkin",
        "enrollmentUser": "Kullanıcı: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Okuyucu: {{reader}}",
        "enrollmentStarted": "Başladı: {{time}}",
        "enrollmentExpires": "Sona erer: {{time}}",
        "fingerSlot": "Parmak yuvası: {{id}}",
        "tagScanProgress": "Yakalanan etiket taramaları: {{count}} / 2. Doğrulamak için aynı etiketi ikinci kez tarayın.",
        "tagScanProgress_one": "Yakalanan etiket taramaları: {{count}} / 2. Doğrulamak için aynı etiketi ikinci kez tarayın.",
        "capturedAlias": "Yakalanan takma ad: {{value}}",
        "cancelEnrollment": "Kaydı iptal et",
        "addCredentialTitle": "Ekle: {{type}} - {{user}}",
        "addTagTitle": "Etiket ekle - {{user}}",
        "linkAliasTitle": "Takma adı bağla - {{name}}",
        "enrollHelp": "Seçilen yönetilen alarm panelinde 3 dakikalık bir kayıt aralığı başlatır. Sonraki {{event}} bu kullanıcıya bağlanır.",
        "tagEnrollHelp": "Rehberli bir etiket kayıt aralığı başlatır. Kayıt sırasındaki taramalar yalnızca kurulum için yakalanır ve alarmı kurmaz veya devre dışı bırakmaz. Aynı etiketi iki kez tarayın, ardından onaylayın.",
        "linkAliasHelp": "Bu, seçilen etiket kimliğine okuyucuya özgü yeni bir takma ad bağlar. Mevcut kimlik ve izinler aynı kalır.",
        "fingerprintCompletion": "parmak izi kaydının tamamlanması",
        "rfidScan": "RFID etiketi taraması",
        "selectPanel": "Yönetilen alarm panelini seçin...",
        "defaultHaTagReader": "Varsayılan Home Assistant etiket okuyucusu",
        "labelOptional": "Etiket (isteğe bağlı)",
        "fingerprintLabelHelp": "Saklanan bu parmak izi için kolay ad",
        "rfidLabelHelp": "Saklanan bu etiket için kolay ad",
        "tagIdentityLabelHelp": "Bu birleşik etiket kimliği için kolay ad",
        "startEnrollment": "Kaydı başlat",
        "startTagEnrollment": "Etiket kaydını başlat",
        "starting": "Başlatılıyor...",
        "confirmTagTitle": "Etiket kaydını onayla",
        "confirmTagHelp": "Doğrulanan {{value}} etiket takma adını onaylayın. Ham etiket kimlikleri bu panelde asla gösterilmez veya saklanmaz.",
        "confirmTag": "Etiketi onayla",
        "confirming": "Onaylanıyor...",
        "confirmTagFailed": "Etiket kaydı onaylanamadı.",
        "tagProtection": "Etiket koruması",
        "compositeProtected": "UID + NDEF korumalı",
        "compositeProtectedHelp": "Sıkı birleşik doğrulama, PN532 okuyucuda aynı donanım UID'sini ve sıralı tam NDEF içeriğini gerektirir.",
        "uidOnlyLegacy": "Yalnızca UID · daha zayıf",
        "uidOnlyLegacyHelp": "Bu eski kimlik bilgisi yalnızca donanım UID'sini doğrular ve kopyalanabilir. Yükseltmek için bir PN532 okuyucuyla iki kez yeniden tarayın.",
        "compositeEnrollmentHelp": "Bu PN532 okuyucu, iki eşleşen taramadan sonra sıkı UID + tam NDEF parmak izini kaydeder.",
        "uidOnlyEnrollmentWarning": "Bu okuyucu NDEF'yi doğrulayamaz. Kayıt yalnızca UID tabanlı olur ve kopyalamaya karşı daha zayıf koruma sağlar.",
        "tagDetails": "Güvenli etiket ayrıntıları",
        "haUuidPresent": "Home Assistant etiket UUID'si var",
        "haUuidAbsent": "Home Assistant etiket UUID'si yok",
        "uidStage": "Donanım UID'si",
        "ndefStage": "NDEF içeriği",
        "haUuidStage": "Home Assistant UUID'si",
        "notRequired": "Gerekli değil",
        "revokeAliasTitle": "Etiket takma adını iptal et",
        "revokeAliasHelp": "{{value}} takma adını iptal etmek bu takma adı devre dışı bırakır ama denetim izini ve etiket kimliği kaydını korur.",
        "deleteAliasTitle": "Etiket takma adını sil",
        "deleteAliasHelp": "{{value}} takma adını silmek bu takma adı kimlikten kaldırır. Görünür bir devre dışı kayıt istiyorsanız iptal etmeyi kullanın.",
        "removeRfidTitle": "RFID Etiketini Kaldır",
        "removeFingerprintTitle": "Parmak İzini Kaldır",
        "removeHelp": "Bu, {{name}} kaydını kaldırır. Parmak izi kaldırma, arka uç eşlemesi kaldırılmadan önce yuvayı fiziksel okuyucudan da siler.",
        "removing": "Kaldırılıyor...",
        "cancelTitle": "Kimlik Bilgisi Kaydını İptal Et",
        "cancelHelp": "Aynı oturumdan iptal etmek genellikle yönetici PIN'i gerektirmez. Arka uç isterse buraya girin ve yeniden deneyin.",
        "adminPinOptional": "Yönetici PIN'i (isteğe bağlı)",
        "cancelling": "İptal ediliyor...",
        "enrollmentErrors": {
          "wrong_reader": "Seçilen okuyucudan tarayın.",
          "wrong_source": "Seçilen kaynak türünden tarayın.",
          "reader_enrollment_disabled": "Bu okuyucu için kayıt devre dışı.",
          "credential_value_missing": "Tarama, kullanılabilir bir etiket değeri içermiyordu.",
          "enrollment_mismatch": "İkinci tarama ilk taramayla eşleşmedi. Aynı etiketi yeniden tarayın.",
          "ndef_unavailable": "Okuyucu, bu kimlik bilgisinin gerektirdiği NDEF mesajını okuyamadı.",
          "ndef_malformed": "Etiket hatalı biçimli NDEF içeriği döndürdü.",
          "ndef_too_large": "NDEF mesajı 2 KiB güvenlik sınırını aşıyor.",
          "reader_cannot_verify_composite": "Seçilen okuyucu birleşik etiket kimlik bilgisini doğrulayamıyor. Güncel RUBISE bellenimine sahip bir PN532 okuyucu kullanın.",
          "ha_tag_uuid_invalid": "NDEF mesajı geçersiz bir Home Assistant etiket UUID'si içeriyor.",
          "device_failed": "Parmak izi modülü kaydı tamamlayamadı.",
          "fingerprint_slot_owned": "Bu parmak izi zaten bir RUBISE kullanıcısına kayıtlı. Hiçbir şey değiştirilmedi.",
          "storage_write_failed": "Modül parmak izi şablonunu kaydedemedi. Modülü denetleyip yeniden deneyin.",
          "features_not_found": "Sensör yeterli parmak izi ayrıntısı çıkaramadı. Parmağı yeniden konumlandırın ve tekrar deneyin.",
          "sensor_error": "Parmak izi sensörü kayıt işlemini reddetti. Bağlantısını denetleyip tekrar deneyin.",
          "image_too_messy": "Parmak izi görüntüsü çok belirsizdi. Sensörü temizleyin, parmağı yeniden konumlandırın ve tekrar deneyin.",
          "invalid_slot": "Modül seçilen parmak izi yuvasını reddetti. Kayıtlı yuva envanterini yenileyin ve tekrar deneyin.",
          "scans_do_not_match": "İki parmak izi taraması eşleşmedi. Hiçbir şey kaydedilmedi; aynı parmakla tekrar deneyin ve taramalar arasında yeniden konumlandırın.",
          "wrong_reader_named": "Bu tarama {{reader}} okuyucusundan geldi. Seçilen okuyucuda tarayın ya da iptal edip {{reader}} okuyucusunu seçin.",
          "wrong_reader_disabled": "Bu tarama, kapalı olan {{reader}} okuyucusundan geldi. İptal edin, Okuyucu bağlamaları bölümünde {{reader}} okuyucusunu etkinleştirin ve yeniden kaydederken onu seçin.",
          "credential_used_by_action_tag": "Bu etiket zaten eylem çalıştırıyor; bu yüzden kişisel etiket olamaz."
        },
        "tagVerified": "Etiket doğrulandı - eşleşen 2 taramanın 2'si yakalandı.",
        "waitingForConfirmation": "Yönetici onayı bekleniyor.",
        "confirmationExpiresIn": "Onayın süresi dolmasına: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Yönetici PIN'i kabul edilmedi. Doğrulanan etiket hâlâ onay bekliyor.",
          "config_lock_required": "Yapılandırma Kilidi yetkilendirmesi gerekli.",
          "enrollment_not_found": "Bu kayıt oturumu artık yok. Kaydı yeniden başlatın.",
          "enrollment_not_verified": "Onaylamadan önce aynı etiketi iki kez tarayın.",
          "enrollment_expired": "Etiket tarama aralığı doldu. Kaydı yeniden başlatın.",
          "confirmation_expired": "Onay aralığı doldu. Kaydı yeniden başlatın.",
          "credential_missing": "Doğrulanan kimlik bilgisi artık kullanılamıyor. Kaydı yeniden başlatın.",
          "credential_already_assigned_same_user": "Bu etiket zaten bu kullanıcıya atanmış.",
          "credential_already_assigned_other_user": "Bu etiket zaten başka bir RUBISE kullanıcısına atanmış. Yeniden kaydetmeden önce kaldırın veya aktarın.",
          "user_not_found": "Seçilen kullanıcı artık yok.",
          "reader_not_found": "Seçilen etiket okuyucusu artık yok.",
          "reader_disabled": "Seçilen etiket okuyucusu devre dışı.",
          "storage_failed": "Kimlik bilgisi kaydedilemedi. Doğrulanan etiket kullanılabilir durumda kalır; yeniden deneyin.",
          "instance_reloaded": "RUBISE Home Alarm yeniden yüklendiği için kayıt iptal edildi. Kaydı yeniden başlatın."
        },
        "fingerprintSavedAs": "{{label}} olarak kaydedildi.",
        "enrollmentExpiresIn": "Kaydın süresi dolmasına: {{time}}",
        "fingerprintSuccess": "Parmak izi başarıyla kaydedildi.",
        "fingerprintFailed": "Parmak izi kaydı sona erdi: {{reason}}",
        "fingerprintProgress": "Parmak izi yakalama {{current}} / {{total}} kabul edildi.",
        "fingerprintReposition": "Parmağınızı çekin, yeniden konumlandırın ve tekrar tarayın.",
        "fingerprintReady": "Aynı parmağı sensöre {{total}} kez yerleştirin. Kabul edilen her yakalamadan sonra çekip yeniden konumlandırın.",
        "fingerprintFinalizing": "Her iki tarama da kabul edildi. Kaydedilen şablon doğrulanıyor ve korumalı bağlaması işleniyor...",
        "tagReaderChoiceHelp": "Etiketi tarayacağınız okuyucuyu seçin. Kaydı başlattıktan sonra etiketi iki kez tarayın.",
        "tagScanFirst": "Etiketi seçilen okuyucuda tarayın.",
        "tagReviewHelp": "Ayrıntıları denetleyin, ardından kaydı başlatın ve etiketi bu okuyucuda iki kez tarayın.",
        "tagEnrolled": "Etiket kaydedildi",
        "rfidEnrolled": "RFID kimlik bilgisi kaydedildi",
        "fingerprintEnrolled": "Parmak izi kaydedildi",
        "enrollmentFailed": "Kayıt tamamlanmadı",
        "enrollmentEnded": "Kayıt sona erdi: {{reason}}",
        "panelScannerGroup": "Alarm paneli tarayıcısı",
        "panelScannerBusy": "{{panel}} (meşgul)",
        "panelScannerHelp": "Panel kişinin adını gösterir ve okuduğu sonraki QR kodunu, barkodu veya NFC etiketini kaydeder. Tek tarama yeterlidir.",
        "copyNote": "Basılı QR kodları ve barkodlar kopyalanabilir. Bunları kopyalanma riskinin kabul edilebilir olduğu yerlerde kullanın.",
        "panelScanTitle": "Alarm panelinde tara",
        "panelScanWaiting": "{{panel}} üzerinde tarama bekleniyor.",
        "panelScanRegistered": "Kaydedildi: {{value}}",
        "panelScanSameUser": "Bu kişide bu kod veya etiket zaten var.",
        "panelScanOtherUser": "Bu kod veya etiket zaten başka birine ait. Hiçbir şey değiştirilmedi.",
        "panelScanExpired": "Süresi içinde hiçbir şey taranmadı.",
        "panelScanCancelled": "Tarama isteği iptal edildi.",
        "panelScanAction": "Alarm panelinde tara",
        "panelScannerChoose": "Veya bir alarm paneli tableti ile tarayın:",
        "panelScanHold": "{{panel}} şimdi {{user}} için tarama istiyor. QR kodunu, barkodu veya NFC etiketini kamerasına veya NFC okuyucusuna tutun.",
        "panelScanHelp": "RUBISE uygulamasını Alarm Paneli olarak çalıştıran bir tabletin kamerası veya NFC okuyucusuyla bir QR kodu, barkod veya NFC etiketi kaydedin. Tek tarama yeterlidir. Yöneticiler bunu RUBISE uygulamasında da yapabilir: Araçlar → Etiketler.",
        "panelScanNoPanels": "Henüz bağlı bir Alarm Paneli yok. Burada onunla tarama yapmak için RUBISE uygulamasında bir tablete Alarm Paneli rolü verin."
      },
      "temporaryAccess": {
        "title": "Geçici erişim",
        "addGuest": "Geçici misafir ekle",
        "enable": "Geçici erişimi etkinleştir",
        "help": "Bu kullanıcıyı ve tüm kimlik bilgilerini bir zaman aralığıyla sınırlayın. Süre dolunca erişim reddedilir ama kullanıcı devre dışı bırakılmaz veya silinmez.",
        "starts": "Başlangıç",
        "ends": "Bitiş",
        "timezone": "Saat dilimi",
        "quickDuration": "Hızlı süre",
        "sharedGuestWarning": "Birkaç kişi aynı PIN'i veya etiketi kullanabileceğinden paylaşılan misafir hesapları denetim doğruluğunu azaltır.",
        "quick2h": "2 saat",
        "quick4h": "4 saat",
        "quick1d": "1 gün",
        "quickWeekend": "Hafta sonu",
        "quick1w": "1 hafta",
        "credentialsFollow": "Bu kullanıcının kimlik bilgileri aynı geçici erişim aralığını izler.",
        "unlimited": "Sınırsız erişim",
        "activeUntil": "{{time}} tarihine kadar etkin",
        "startsAt": "Başlangıç: {{time}}",
        "expiredAt": "Süresi doldu: {{time}}",
        "status": {
          "unlimited": "Sınırsız",
          "active": "Geçici etkin",
          "scheduled": "Zamanlanmış",
          "expired": "Süresi dolmuş",
          "disabled": "Devre dışı"
        },
        "errors": {
          "endRequired": "Geçici erişim için bir bitiş zamanı seçin",
          "invalidRange": "Geçici erişim bitiş zamanı başlangıç zamanından sonra olmalıdır"
        },
        "filters": {
          "all": "Tümü",
          "active": "Etkin",
          "scheduled": "Zamanlanmış",
          "expired": "Süresi dolmuş",
          "disabled": "Devre dışı",
          "temporary": "Yalnızca geçici"
        },
        "noFilterMatches": "Bu filtreyle eşleşen kullanıcı yok"
      },
      "modern": {
        "summary": {
          "total": "Kullanıcılar",
          "active": "Etkin",
          "expired": "Süresi dolmuş",
          "disabled": "Devre dışı",
          "scheduled": "Zamanlanmış",
          "temporary": "Geçici"
        },
        "status": {
          "active": "Etkin",
          "expired": "Süresi dolmuş",
          "disabled": "Devre dışı",
          "scheduled": "Zamanlanmış"
        },
        "noPin": "PIN yok",
        "setPin": "PIN belirle",
        "temporary": "Geçici",
        "configured": "Yapılandırıldı",
        "managePin": "PIN'i yönet",
        "expandUser": "{{name}} kullanıcısını genişlet",
        "changePin": "PIN'i değiştir",
        "filterLabel": "Kullanıcıları filtrele",
        "search": "Kullanıcılarda ara",
        "userEnabled": "Kullanıcı etkin",
        "collapseUser": "{{name}} kullanıcısını daralt",
        "accessWindow": "Erişim aralığı",
        "userId": "Kullanıcı kimliği: {{id}}",
        "currentAccess": "Geçerli erişim",
        "notConfigured": "Yapılandırılmadı",
        "lockoutPolicy": "Kilitleme ilkesi",
        "pinConfigured": "PIN yapılandırıldı",
        "securityStatus": "Güvenlik durumu",
        "credentialSummary": "Kimlik bilgisi: {{count}}",
        "credentialSummary_one": "Kimlik bilgisi: {{count}}",
        "credentialAccess": "Kimlik bilgisi erişimi",
        "summaryLabel": "Kullanıcı erişim özeti",
        "accessPermissions": "Erişim ve izinler",
        "noCredentials": "Atanmış kimlik bilgisi yok",
        "sharedLockoutPolicy": "Sistem PIN kilitleme ilkesini kullanır",
        "removalImpact": "Kullanıcı kaldırılırsa etkilenen kimlik bilgileri",
        "noMatches": "Bu filtreler veya arama ile eşleşen kullanıcı yok.",
        "roleDescriptions": {
          "guest": "Yapılandırılmış role ve erişim aralığına göre sınırlı alarm erişimi.",
          "user": "Yapılandırılmış rol izinlerine göre standart alarm denetimi erişimi.",
          "admin": "PIN ve Yapılandırma Kilidi gereksinimlerine tabi olarak tam yapılandırma ve alarm denetimi erişimi. Yönetici profilleri her ayarı değiştirebilir ve yapılandırmayı uygulamadan açabilir. Günlük kullanım için Kullanıcı profili atayın."
        },
        "roleChangeWarning": "Rolü {{from}} değerinden {{to}} değerine değiştirmek, bu kullanıcının yetkilendirebileceklerini değiştirir.",
        "pinInactiveHelp": "Bu PIN saklanmaya devam eder ancak kullanıcı etkin değilken eylemleri yetkilendiremez.",
        "securitySummary": "Geçerli erişim: {{status}}. Bu kullanıcının rolünü ve erişim aralığını devralan donanım kimlik bilgisi sayısı: {{count}}.",
        "securitySummary_one": "Geçerli erişim: {{status}}. Bu kullanıcının rolünü ve erişim aralığını devralan donanım kimlik bilgisi sayısı: {{count}}.",
        "noCredentialsHelp": "Uyumlu güvenilir okuyucuların bu kullanıcıyı tanıması için bir etiket, RFID kimlik bilgisi veya parmak izi ekleyin.",
        "disableWarning": "Bu kullanıcıyı devre dışı bırakmak, PIN'inin ve kimlik bilgilerinin alarm eylemlerini yetkilendirmesini hemen engeller.",
        "subtitle": "Kullanıcı izinlerini, PIN'leri, geçici erişimi ve etiket, RFID ile parmak izi gibi kimlik bilgilerini yönetin.",
        "pinSecurityHelp": "PIN'ler desteklenen alarm eylemlerini yetkilendirir ve PIN kilitlemesine ve bu kullanıcının erişim durumuna tabi kalır.",
        "editUser": "Kullanıcıyı düzenle",
        "authentication": "Kimlik doğrulama",
        "adminManagementNote": "Yönetici profilleri her ayarı değiştirebilir ve yapılandırmayı uygulamadan açabilir. Günlük kullanım için Kullanıcı profili atayın."
      },
      "credentialsManager": {
        "usersTab": "Kullanıcılar",
        "credentialsTab": "Kimlik bilgileri",
        "summary": {
          "total": "Toplam",
          "enabled": "Etkin",
          "disabled": "Devre dışı",
          "fingerprint": "Parmak izleri",
          "tag": "Etiketler",
          "rfid": "RFID",
          "action_tag": "Eylem etiketleri"
        },
        "filterBySource": "Kaynağa göre filtrele",
        "filters": {
          "fingerprint": "Parmak izleri",
          "active": "Etkin",
          "signed_out": "Oturumu kapalı",
          "disabled": "Devre dışı",
          "expired": "Süresi dolmuş",
          "needs_attention": "Dikkat gerekiyor",
          "tag": "Etiketler",
          "rfid": "RFID",
          "all": "Tüm kimlik bilgileri",
          "action_tag": "Eylem çalıştırır"
        },
        "types": {
          "fingerprint": "Parmak izi",
          "rfid": "RFID",
          "tag": "Etiket",
          "action_tag": "Eylem çalıştırır"
        },
        "status": {
          "active": "Etkin",
          "signed_out": "Oturumu kapalı",
          "disabled": "Devre dışı",
          "revoked": "İptal edildi",
          "expired": "Süresi doldu",
          "scheduled": "Zamanlanmış",
          "needs_attention": "Dikkat gerekiyor",
          "confirmed": "Onaylandı",
          "offline": "Okuyucu çevrimdışı",
          "pending_cleanup": "Temizlik bekliyor"
        },
        "continue": "Devam",
        "created": "Oluşturuldu",
        "confirmAction": "Onayla",
        "owner": "Sahip",
        "allUsers": "Tüm kullanıcılar",
        "lastUsed": "Son kullanım",
        "allReaders": "Tüm okuyucular",
        "allSources": "Tüm kaynaklar",
        "lastReader": "Son okuyucu",
        "neverUsed": "Henüz kullanılmadı",
        "chooseUser": "Kullanıcı seçin",
        "addCredential": "Kimlik bilgisi ekle",
        "filterByUser": "Kullanıcıya göre filtrele",
        "readerBinding": "Okuyucu bağlaması",
        "testCredential": "Hazır olmayı test et",
        "credentialType": "Kimlik bilgisi türü",
        "allowedActions": "İzin verilen eylemler",
        "readerBindings": "Okuyucu bağlamaları",
        "filterByReader": "Okuyucuya göre filtrele",
        "effectiveStatus": "Etkin durum",
        "actionTitles": {
          "enable": "Kimlik bilgisini etkinleştir",
          "delete": "Kimlik bilgisini sil",
          "binding_enable": "Okuyucu bağlamasını etkinleştir",
          "binding_disable": "Okuyucu bağlamasını devre dışı bırak",
          "disable": "Kimlik bilgisini devre dışı bırak",
          "policy": "Yetkilendirme ilkesini düzenle"
        },
        "title": "Kimlik Bilgisi Yöneticisi",
        "manageUser": "Kimlik bilgilerini yönet",
        "summaryLabel": "Kimlik bilgisi özeti",
        "search": "Kimlik bilgilerinde ara",
        "userAccess": "Kullanıcı erişim aralığı",
        "hardwareAuthority": "Donanım sahipliği",
        "identityDetails": "Kimlik ve erişim",
        "attentionOnly": "Yalnızca dikkat gerektirenler",
        "fingerprintBinding": "{{reader}} · şablon {{slot}}",
        "navigationLabel": "Kullanıcılar ve kimlik bilgileri",
        "anyReader": "Uyumlu herhangi bir okuyucu",
        "filterByTypeStatus": "Türe veya duruma göre filtrele",
        "activity": "Son etkinlik ve test",
        "expandCredential": "Kimlik bilgisi ayrıntılarını genişlet",
        "collapseCredential": "Kimlik bilgisi ayrıntılarını daralt",
        "inheritRole": "Kullanıcı rolü izinlerini devralır",
        "noActivity": "Son kimlik bilgisi etkinliği yok.",
        "security": "Güvenlik ve donanım yetkisi",
        "testing": "Kimlik bilgisi hazırlığı denetleniyor...",
        "testFailed": "Kimlik bilgisi hazırlık testi başarısız oldu.",
        "empty": "Bu filtrelerle eşleşen kimlik bilgisi yok.",
        "actionHelp": {
          "binding_enable": "{{name}} için bu donanım bağlamasını etkinleştirin.",
          "disable": "{{name}} kimlik bilgisini takma adlarını veya donanım bağlamalarını silmeden devre dışı bırakın.",
          "delete": "{{name}} kimlik bilgisini kalıcı olarak silin. Donanım bağlamaları önce kaldırılmalıdır.",
          "binding_disable": "Bu donanım bağlamasını cihaz şablonunu silmeden devre dışı bırakın.",
          "enable": "{{name}} kimlik bilgisini etkinleştirin ve sahibinin geçerli erişim ilkesini izlemesine izin verin.",
          "policy": "Başarılı bir okutmadan sonra {{name}} kimlik bilgisinin nasıl davranacağını seçin. Bu geçersiz kılma, okuyucuya özgü bir bağlama onu geçersiz kılmadıkça sistem varsayılanından önceliklidir."
        },
        "noAliases": "Bu kimliğe bağlı takma ad yok.",
        "noBindings": "Bağlı donanım okuyucu bağlaması yok.",
        "chooseUserError": "Bu kimlik bilgisinin sahibi olan kullanıcıyı seçin.",
        "emptyHelp": "Filtreleri temizleyin veya PIN dışı bir kimlik bilgisi ekleyin.",
        "testNeedsAttention": "Hazır değil: {{status}}. Hiçbir alarm eylemi yapılmadı.",
        "userSummary": "Toplam {{total}} · {{tag}} etiket · {{rfid}} RFID · {{fingerprint}} parmak izi",
        "testReady": "Hazır. Bu test bir eylemi kurmadı, devre dışı bırakmadı veya kimlik doğrulamadı.",
        "userSummaryHelp": "PIN'ler ayrı kalır. Etiketler, RFID kimlik bilgileri ve parmak izleri merkezi olarak yönetilir.",
        "subtitle": "PIN dışı kimlikleri, takma adları, okuyucu bağlamalarını, erişimi, kaydı ve son kimlik bilgisi etkinliğini tek yerden yönetin.",
        "hardwareAuthorityHelp": "RUBISE mantıksal kimlik bilgisini ve erişim ilkesini yönetir. Okuyucu veya ESPHome cihazı ise fiziksel parmak izi/RFID şablonunun sahibi olmaya devam eder.",
        "aliases": "Takma adlar",
        "aliasBindingSummary": "Takma adlar: {{aliases}} · Okuyucu bağlamaları: {{bindings}}",
        "authorization": {
          "behavior": "Davranış",
          "authenticationPolicy": "Kimlik doğrulama ilkesi",
          "directAction": "Doğrudan eylem",
          "addBinding": "Bağlama ekle",
          "scope": "Yetki kapsamı",
          "readerTrust": "Okuyucu güveni",
          "chooseReader": "Okuyucu seçin",
          "chooseCredential": "Kimlik bilgisi seçin",
          "directActionType": "Doğrudan eylem türü",
          "systemDefaults": "Sistem güvenli varsayılanları",
          "editPolicy": "Yetkilendirme ilkesi",
          "disarmedAction": "Devre dışıyken eylem",
          "controlSurfaces": "İzin verilen denetim yüzeyleri",
          "window": "Yetkilendirme aralığı (saniye)",
          "readerOverrides": "Kimlik bilgisi ve okuyucu geçersiz kılmaları",
          "noOverrides": "Kimlik bilgisine özgü okuyucu geçersiz kılması yok.",
          "systemDefaultsHelp": "Yalnızca ne kimlik bilgisi ne de okuyucu bağlaması bir davranış seçmediğinde kullanılır."
        },
        "help": {
          "precedenceTitle": "İlke önceliği",
          "privacyTitle": "Gizlilik ve güvenlik",
          "trustTitle": "Okuyucu güveni bir tavandır",
          "title": "Kimlik bilgisi yetkilendirme kılavuzu",
          "directActionTitle": "Doğrudan ve duruma duyarlı eylemler",
          "ownershipTitle": "Kimlik ve donanım sahipliği",
          "nextActionTitle": "Tek kullanımlık sonraki eylem yetkilendirmesi",
          "intro": "Kimlik Bilgisi Yöneticisi, RUBISE'ın PIN dışı kimlik bilgilerini atadığı ve başarılı bir okutmanın neler yapabileceğine karar verdiği tek yerdir.",
          "trustBody": "Güven, bir okuyucunun kullanabileceği azami yetkiyi sınırlar. Yalnızca Tanımla, Sonraki Eylemi Yetkilendir veya Doğrudan Eylem'i kendi başına asla seçmez.",
          "precedenceBody": "Önce etkin bir kimlik bilgisi ve okuyucu geçersiz kılması geçerli olur, ardından kimlik bilgisi varsayılanı, sonra sistem varsayılanı. Devralınan alanlar bir sonraki düzeye geçer.",
          "ownershipBody": "RUBISE mantıksal kimliğin, takma adların, erişimin ve yetkilendirmenin sahibidir. MQTT, ESPHome ve Home Assistant sayfaları yalnızca okuyucu aktarımının veya fiziksel donanım yapılandırmasının sahibidir.",
          "directActionBody": "Doğrudan Eylem normal alarm hattını hemen kullanır. Duruma duyarlı mod yalnızca devre dışıyken kurar; beklemede, tetiklenmiş veya kurulu durumdayken devre dışı bırakmayı ister. Bilinmeyen alarm durumunda hiçbir eylem yapılmaz.",
          "nextActionBody": "Sonraki Eylemi Yetkilendir, yapılandırılmış denetim yüzeyleri ve zaman aralığı için bellekte tek bir onay oluşturur. Eşleşen ilk izinli deneme onu tüketir. Yeniden yüklemede temizlenir ve asla yedeklerde saklanmaz.",
          "privacyBody": "Herkese açık veriler yalnızca maskelenmiş takma adları ve güvenli etkinliği içerir. PIN'ler, ham UID'ler, parmak izi şablonları, gizli bilgiler ve çalışma zamanı onayları burada asla gösterilmez. Tüm eylemler yine de kullanıcı erişimini, izinleri, alarm durumunu ve sensör denetimlerini uygular."
        },
        "enrollmentHelp": "Rehberli bir kayıt başlatın, kimlik bilgisini seçilen okuyucuya okutun ve canlı geri sayımı ile onay adımlarını izleyin.",
        "userGroupSummary": "Kimlik bilgisi: {{count}} · etkin: {{active}}",
        "userGroupSummary_one": "Kimlik bilgisi: {{count}} · etkin: {{active}}",
        "userGroupAttention": "Dikkat gerektiren: {{count}}",
        "userGroupAttention_one": "Dikkat gerektiren: {{count}}"
      },
      "profileAuth": {
        "setupRequired": "Kurulum gerekli",
        "configured": "Yapılandırıldı",
        "allowed": "İzin verildi",
        "unlink": "Bağlantıyı kaldır",
        "password": "Parola",
        "haUser": "Home Assistant kullanıcısı",
        "linkHaUser": "HA kullanıcısını bağla",
        "pinLogin": "PIN girişi",
        "resetPassword": "Parolayı sıfırla",
        "heading": "Profil girişi - {{name}}",
        "personalActivation": "Kişisel telefon etkinleştirme",
        "setupCodeTitle": "Tek kullanımlık parola kurulum kodu",
        "noLinks": "Bağlı Home Assistant kullanıcısı yok.",
        "adminApprovalRequired": "Yönetici onayı gerekli",
        "personalRegistration": "Kişisel telefon kaydına izin ver",
        "setupCodeHelp": "Bu kod bir kez gösterilir ve 15 dakika içinde sona erer.",
        "personalRegistrationHelp": "Kullanıcı yeni kişisel telefonları etkinleştirebilir. Bu devre dışı bırakıldığında mevcut telefonlar iptal edilmez.",
        "haLinkWarning": "Paylaşılan bir Home Assistant hesabında oturum açabilen herkes, onaylı bir kişisel cihazdan bu RUBISE profiline otomatik olarak erişebilir.",
        "passwordRequired": "Uygulama parolası gerekir. Yöneticiler uygulamada alarm PIN'leriyle oturum açamaz; onlara tek kullanımlık kurulum kodu vermek için parolayı sıfırlayın.",
        "open": "Profil girişi"
      },
      "absence": {
        "open": "Yok…",
        "manage": "Yokluk…",
        "badge": "Yok",
        "badgeUntil": "{until} tarihine kadar yok",
        "dialogTitle": "{name} yok",
        "explain": "Birini uzaktayken, örneğin bir gezideyken Yok olarak işaretleyin. Yokluk bitince her şey kendiliğinden geri gelir.",
        "effectAlerts": "Telefonlarına alarm bildirimi gönderilmez.",
        "effectDeparture": "Telefonun ayrılması onları yok sayar: kendi ayrılma kuralları duraklar ve başkaları için kurmayı asla engellemez veya geciktirmez.",
        "effectSos": "SOS alıcısıysalar SOS ve zorlama uyarıları yine de onlara ulaşır.",
        "effectApp": "Uygulamayı yine açabilir, alarmı görebilir ve PIN'lerini kullanabilirler.",
        "untilDate": "Bir tarih ve saate kadar",
        "until": "Şu zamana kadar yok",
        "untilTurnedOff": "Biri sonlandırana kadar",
        "pinHelp": "Yokluğu başlatmak, değiştirmek veya sonlandırmak için yönetici PIN'i gerekir.",
        "pinRequired": "Bir yönetici PIN'i girin.",
        "untilInvalid": "Geçerli bir tarih ve saat seçin.",
        "untilPast": "Bitiş gelecekte olmalıdır.",
        "noAdminWarning": "Her yönetici yok olurdu ve kimse başarısız PIN denemeleri gibi güvenlik uyarılarını almazdı.",
        "start": "Yok olarak işaretle",
        "update": "Değişiklikleri kaydet",
        "end": "Yokluğu sonlandır",
        "saveFailed": "Yokluk kaydedilemedi.",
        "badgeOnHold": "Yok · beklemede",
        "householdOnHold": "O zaman haneden herkes Yok olarak işaretlenirdi, bu yüzden Yok beklemeye alınır: bir kişinin yokluğu bitene kadar alarm uyarıları herkese, onlar dahil, ulaşmaya devam eder. Herkesin ayrıldığı bir gezi için bunun yerine Dışarıda veya Tatil modunu kurun.",
        "householdUncovered": "O zaman haneden herkes Yok olarak işaretlenirdi ve hane güvenlik önlemi kapalı olduğundan alarm çalarsa kimseye haber verilmezdi. Herkesin ayrıldığı bir gezi için bunun yerine Dışarıda veya Tatil modunu kurun.",
        "onHoldNow": "Haneden herkes Yok olarak işaretli, bu yüzden Yok beklemede: bir kişinin yokluğu bitene kadar alarm uyarıları herkese ulaşır.",
        "householdUncoveredNow": "Haneden herkes Yok olarak işaretli ve hane güvenlik önlemi kapalı: alarm çalarsa kimseye haber verilmez.",
        "safeguardTitle": "Yok olan hane üyeleri",
        "safeguardExplain": "Yok yalnızca elle ayarlanır. Hane güvenlik önlemi: RUBISE'ta telefonu veya bildirim hedefi olan herkes Yok olarak işaretlenirse Yok beklemeye alınır ve alarm uyarıları herkese ulaşmaya devam eder. Bunu değiştirmek yönetici PIN'i gerektirir.",
        "safeguardOn": "Hane güvenlik önlemi açık",
        "safeguardOff": "Hane güvenlik önlemi kapalı",
        "safeguardTurnOn": "Hane güvenlik önlemini aç",
        "safeguardTurnOff": "Hane güvenlik önlemini kapat",
        "safeguardOffWarning": "Güvenlik önlemi kapalıyken herkesi Yok olarak işaretlemek, alarm çalarsa kimseye haber verilmemesi demektir."
      },
      "pinRule": "PIN 4 ila 10 rakamdan oluşur.",
      "guestCannotDisarm": "Misafir alarmı kurabilir ama devre dışı bırakamaz. Alarm kuruluyken içeri girmesi gerekiyorsa Kullanıcı rolünü seçin."
    },
    "modes": {
      "title": "Modlar",
      "labels": {
        "disarmed": "Devre dışı",
        "armed_home": "Kurulu (evde)",
        "armed_away": "Kurulu (dışarıda)",
        "armed_night": "Kurulu (gece)",
        "armed_vacation": "Kurulu (tatil)",
        "armed_custom_bypass": "Özel atlama",
        "triggered": "Tetiklendi",
        "pending": "Beklemede",
        "arming": "Kuruluyor",
        "arming_home": "Kuruluyor (evde)",
        "arming_away": "Kuruluyor (dışarıda)",
        "sos_triggered": "SOS / Zorlama tetiklendi",
        "sos_cleared": "SOS / Zorlama çözüldü"
      },
      "exitDelay": "Çıkış gecikmesi",
      "entryDelay": "Giriş gecikmesi",
      "triggerDelay": "Tetikleme gecikmesi",
      "enabled": "Mod etkin",
      "fields": {
        "modeLabel": "Mod adı",
        "modeLabelDescription": "Panelde ve Akıllı Alarm Kartı'nda gösterilen isteğe bağlı özel ad. Seçili dil için çevrilmiş varsayılanı kullanmak üzere boş bırakın.",
        "triggerType": "Tetikleme türü",
        "triggerTypeDescription": "Anında, hemen tetikler. Giriş gecikmesi, alarm çalmadan önce devre dışı bırakmanız için süre tanır.",
        "exitDelaySeconds": "Çıkış gecikmesi (saniye)",
        "exitDelayDescription": "Bu mod kurulmadan önce evden çıkmak için tanınan süre.",
        "entryDelaySeconds": "Giriş gecikmeli bir bölge tetiklendikten sonra devre dışı bırakma süresi.",
        "triggerTimeoutSeconds": "Alarm süresi (saniye)",
        "triggerTimeoutDescription": "Alarmın otomatik sıfırlanmadan önce ne kadar süre tetiklenmiş kalabileceği.",
        "autoResetAfterTimeout": "Süre dolunca otomatik sıfırla",
        "autoResetDescription": "Kapalıyken alarm, devre dışı bırakılana kadar tetiklenmiş kalır.",
        "activeZonesAndDelays": "Etkin bölgeler",
        "excludedSensors": "Sensör istisnaları",
        "excludedSensorsDescription": "Bölge seçimi yetmediğinde tek tek sensörleri yalnızca bu moddan hariç tutun.",
        "delay": "Gecikme",
        "delayMinusOne": "Mod gecikmesini kullan",
        "zoneDelayDescription": "Bu modda hangi bölgelerin korunacağını seçin.",
        "useTranslatedDefault": "Çevrilmiş varsayılanı kullan"
      },
      "triggerTypes": {
        "instant": "Anında",
        "entry": "Giriş gecikmesi"
      },
      "delays": {
        "title": "Zamanlama",
        "edit": "Çıkış süresini, giriş süresini ve alarm süresini ayarlayın.",
        "exitDelay": "Çıkış gecikmesi",
        "entryDelay": "Giriş gecikmesi",
        "triggerTimeout": "Alarm süresi",
        "autoReset": "Süre dolunca otomatik sıfırla",
        "summary": "Çıkış: {exit} sn · Giriş: {entry} sn · Alarm süresi: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm, devre dışı bırakılana kadar tetiklenmiş kalır.",
        "untilDisarmed": "Devre dışı bırakılana kadar"
      },
      "zoneDelays": {
        "title": "Bölge gecikmeleri",
        "description": "Tek tek bölgeler için farklı giriş gecikmeleri ayarlayın.",
        "edit": "Bölge gecikmelerini düzenle",
        "useModeDefault": "Mod gecikmesini kullan",
        "instant": "Anında",
        "custom": "Özel gecikme",
        "customSeconds": "Özel gecikme (saniye)",
        "inactive": "Etkin değil",
        "summary": {
          "default": "Mod gecikmesini kullanır",
          "instant": "Anında",
          "custom": "Özel gecikme: {seconds} sn"
        },
        "validation": {
          "invalid": "Saniye cinsinden özel bir gecikme girin."
        },
        "sharedSensorHelp": "Bir sensör birden fazla etkin bölgeye aitse, onu içeren her bölge aynı etkin gecikmeyi vermelidir. Modu kaydetmeden önce bu bölge gecikmelerini eşitleyin."
      },
      "sections": {
        "timing": "Zamanlama",
        "protection": "Koruma",
        "zoneDelays": "Bölge gecikmeleri",
        "identity": "Mod kimliği",
        "exceptions": "Sensör istisnaları",
        "impact": "Yapılandırma etkisi",
        "identityHelp": "Görünen adı belirleyin ve korunan sensör hareketinin hemen mi tetikleyeceğini yoksa giriş gecikmesi mi başlatacağını seçin.",
        "impactHelp": "Bu rakamlar, geçerli yapılandırmaya göre korunması olası sensörleri gösterir. Canlı kullanılabilirlik ve alarm koşulları, mod kullanıldığında değerlendirilir.",
        "notifications": "Alarm bildirimleri",
        "notificationsHelp": "Bu mod tetiklendiğinde ve daha sonraki hâlâ tetiklenmiş hatırlatmaları için kullanılacak önem düzeyini seçin. Giriş Gecikmesi ve ilgisiz bildirimler kendi ilkesini korur."
      },
      "summary": {
        "modes": "Modlar",
        "zonesUsed": "Kullanılan bölgeler",
        "enabled": "Etkin modlar",
        "customDelays": "Özel gecikmeler",
        "exceptions": "Sensör istisnaları",
        "label": "Mod yapılandırma özeti"
      },
      "card": {
        "emptyZone": "Boş bölge",
        "sensorCount": "{{count}} sensör",
        "sensorCount_one": "{{count}} sensör",
        "exceptionCount": "{{count}} istisna",
        "exceptionCount_one": "{{count}} istisna",
        "zoneCount": "{{count}} etkin bölge",
        "zoneCount_one": "{{count}} etkin bölge",
        "customDelayCount": "{{count}} özel gecikme",
        "customDelayCount_one": "{{count}} özel gecikme",
        "noProtectedZones": "Korunan bölge yok",
        "activeExceptions": "Etkin bölgelerdeki istisnalar",
        "includesUnassigned": "Atanmamış sensörleri içerir",
        "potentiallyProtected": "Korunması olası sensörler",
        "noSensorsConfigured": "Moda özel istisnalar için kullanılabilir sensör yok.",
        "redundantException": "Şu anda etkin bir bölgede değil; gelecekteki yapılandırma için tutuluyor",
        "alwaysOnSensor": "Her zaman açık bir bölgede; her zaman etkin",
        "activateZoneForDelay": "Bölgeye özel gecikme ayarlamadan önce Koruma bölümünde bir bölgeyi etkinleştirin.",
        "noZonesConfigured": "Henüz yapılandırılmış koruma bölgesi yok. Bu moda güvenmeden önce bölgeler oluşturun.",
        "noProtectedZonesHelp": "Bu modda şu anda etkin koruma bölgesi yok. Mod kurulabilir ancak normal bölge sensörleri onu tetiklemez.",
        "unassignedWarning": "Atanmamış sensörler dahildir. Yeni veya düzenlenmemiş sensörler, normal bir bölgeye atanana kadar bu modu etkileyebilir."
      },
      "expand": "Mod ayrıntılarını genişlet",
      "collapse": "Mod ayrıntılarını daralt",
      "subtitle": "Her kurulu modun bölgeleri nasıl koruduğunu, zamanlamayı nasıl yönettiğini ve tek tek sensörleri nasıl hariç tuttuğunu karşılaştırın ve yapılandırın.",
      "notificationSeverity": {
        "options": {
          "info": "Bilgi",
          "warning": "Dikkat",
          "critical": "Kritik",
          "emergency": "Acil durum",
          "device_default": "Bildirim cihazı varsayılanını kullan"
        },
        "cardSummary": "Bildirimler: {{severity}}",
        "label": "Alarm bildirimi önem düzeyi",
        "help": {
          "info": "Her hedefin yapılandırılmış Bilgi davranışını kullanır.",
          "warning": "Her hedefin yapılandırılmış Dikkat davranışını kullanır.",
          "device_default": "Mesaj Düzenleyici açıkça geçersiz kılmadıkça her hedef kendi varsayılan bildirim modunu kullanır.",
          "emergency": "Her hedefin yapılandırılmış Acil durum davranışını kullanır. Bu, yapılandırılmış en güçlü gönderim biçimini kullanabilir.",
          "critical": "Her hedefin yapılandırılmış Kritik davranışını kullanır. Buna güvenmeden önce ses ve ses düzeyini geçersiz kılma ayarlarını gözden geçirin."
        },
        "description": "Bu modda başlayan olaylar için Alarm Tetiklendi ve Hâlâ Tetiklenmiş Hatırlatması bildirimlerine uygulanır. Mesaj Düzenleyici'deki açık gönderim davranışı önceliklidir."
      },
      "sharedZones": "Bölgeler arasında paylaşılan",
      "openSensors": {
        "title": "Açık kapılar ve pencereler",
        "description": "Kurulum sırasında bir kapı, pencere veya başka bir kontak açıksa RUBISE'in ne yapacağı. Hareket sensörleri kontrol edilmez.",
        "promptLabel": "Akıllı Alarm Kartı'ndan kurarken",
        "prompt": {
          "confirm": "Onay iste",
          "confirmHelp": "Açık sensörleri listeler ve yalnızca Yine de kur seçeneğini seçtikten sonra kurar.",
          "warn": "Kur, sonra uyar",
          "warnHelp": "Hemen kurar ve hangi sensörlerin açık olduğunu gösterir."
        },
        "armedLabel": "Alarm kurulurken bir sensör hâlâ açıksa",
        "armed": {
          "bypass": "Kapanana kadar atla",
          "bypassHelp": "Alarm kurulur, Açık sensörlerle kuruldu bildirimi gönderir ve o sensörü kapanana kadar yok sayar. Sonra normal şekilde korur.",
          "violation": "Açılma olarak değerlendir",
          "violationHelp": "Açık bir giriş sensörü giriş gecikmesini başlatır, açık bir anında sensör ise alarmı yeni açılmış gibi tetikler."
        },
        "unattendedNote": "Zamanlamalar, telefonun ayrılması, MQTT, NFC etiketleri ve HomeKit veya Google soramaz; bu yüzden kurar ve uyarır. Uygulama widget'ları ve bildirim düğmeleri de kurar ve uyarır.",
        "allowedTitle": "İzin verilen açıklar",
        "allowedDescription": "Bu modda açık kalabilecek kontaklar, örneğin geceleri yatak odası kapısı. Hiçbir zaman bildirilmezler ve açıkken kapanana kadar atlanmış kalırlar.",
        "notProtectedInMode": "bu modda korunmuyor",
        "noContacts": "Yapılandırılmış kapı, pencere veya kontak sensörü yok."
      }
    },
    "zones": {
      "title": "Bölgeler",
      "addZone": "Bölge ekle",
      "editZone": "Bölgeyi düzenle",
      "noZones": "Yapılandırılmış bölge yok",
      "zoneName": "Bölge adı",
      "zoneNameRequired": "Bölge adı gerekli",
      "options": {
        "title": "Bölge davranışı"
      },
      "alwaysOn": {
        "label": "Her zaman açık (24 saat)",
        "help": "Bu bölgedeki sensörler, Devre dışı durumu ile çıkış veya giriş gecikmeleri dahil her durumda alarmı hemen tetikler. Hiçbir mod bunları kapatamaz. Sirenin çalması gereken gaz, su veya kurcalama sensörleri için kullanın.",
        "warning": "Alarm, sirenler ve Alarm Tepkileri, evdeyken ve devre dışıyken bile gece gündüz çalar. Yalnızca her zaman alarm vermesi gereken sensörleri ekleyin.",
        "badge": "Her zaman açık",
        "impact": "Devre dışı durumu dahil her durumda anında"
      },
      "confirmation": {
        "label": "İkinci bir sensör gerekir",
        "help": "Tek bir sensör alarmı tetiklemez. Bu bölgedeki farklı bir sensör de zaman aralığı içinde tetiklenmelidir. Arızalı veya aşırı duyarlı tek bir sensörden gelen yanlış alarmları azaltır.",
        "notWithAlwaysOn": "Hemen tetiklenen Her zaman açık bölge için kullanılamaz.",
        "window": "Doğrulama aralığı",
        "note": "Tek başına bir tetiklenme yalnızca geçmişe kaydedilir. Bu bölgedeki tek bir kapı kontağı alarmı tek başına tetiklemez.",
        "needsTwo": "İki sensörlü doğrulama için bölgede en az iki sensör gerekir.",
        "windowRange": "Doğrulama aralığı 10 ile 600 saniye arasında olmalıdır.",
        "badge": "{seconds} sn içinde ikinci sensör"
      },
      "deleteZone": "Bölgeyi sil",
      "sensorsInZone": "Bu bölgedeki sensörler",
      "noSensorsDiscovered": "Henüz sensör keşfedilmedi",
      "assignedSensors": "Atanmış sensörler",
      "sensorCount": "{{count}} sensör",
      "sensorCount_one": "{{count}} sensör",
      "unassignedDescription": "Hiçbir bölgede olmayan sensör: {{count}}",
      "unassignedDescription_one": "Hiçbir bölgede olmayan sensör: {{count}}",
      "builtin": {
        "entrance": "Giriş",
        "perimeter": "Çevre",
        "interior": "İç mekân",
        "unassigned": "Atanmamış"
      },
      "summary": {
        "zones": "Bölgeler",
        "empty": "Boş bölgeler",
        "assigned": "Atanmış sensörler",
        "unassigned": "Atanmamış sensörler",
        "label": "Bölge yapılandırma özeti"
      },
      "instant": "Anında",
      "modeImpact": "Mod etkisi",
      "entryDelay": "Giriş gecikmesi",
      "deleteDialog": {
        "title": "Bölgeyi sil",
        "confirm": "Bölgeyi sil",
        "delays": "Özel gecikme başvuruları",
        "sensors": "Başka bölgesi olmayan sensörler atanmamış olur",
        "modes": "Etkin modlar bu bölgeyi kullanıyor",
        "question": "{{zone}} silinsin mi? Devam etmeden önce etkisini gözden geçirin.",
        "result": "Sensörlerin kendisi korunur. Bir sensör yalnızca başka hiçbir normal bölge üyeliği kalmadığında atanmamış olur. Alarm modları ve zamanlama ayarları başka şekilde değişmez."
      },
      "reviewModes": "Modları gözden geçir",
      "customDelay": "Özel {{seconds}} sn",
      "zoneIdentity": "Bölge kimliği",
      "manageSensors": "Sensörleri yönet",
      "assignSensors": "Sensörleri ata",
      "modeCount": "Etkin mod: {{count}}",
      "modeCount_one": "Etkin mod: {{count}}",
      "notUsedByModesShort": "Modlarda kullanılmıyor",
      "noSensors": "Atanmış sensör yok",
      "expand": "Bölge ayrıntılarını genişlet",
      "entryDelayCount": "Giriş gecikmeli: {{count}}",
      "entryDelayCount_one": "Giriş gecikmeli: {{count}}",
      "collapse": "Bölge ayrıntılarını daralt",
      "emptyState": {
        "title": "İlk koruma bölgenizi oluşturun",
        "body": "Bölgeler, sensörleri kurulu modların koruyabileceği alanlarda gruplar. Şimdi bir bölge ekleyin, ardından keşfedilen sensörleri atayın."
      },
      "unassignedEmpty": "Keşfedilen tüm sensörler atanmış",
      "notUsedByModes": "Bu bölge etkin hiçbir kurma modunda kullanılmıyor.",
      "unassignedHelp": "Henüz atanmamış yeni sensörler burada görünür.",
      "emptyZoneHelp": "Sensörleri şimdi atayın veya bu bölgeyi gelecekteki cihazlar için hazır tutun.",
      "modeImpactHelp": "Bölge üyeliğindeki bir değişiklik, bu bölgeyi koruyan her etkin modu etkiler.",
      "sensorPickerHelp": "Bu bölgenin koruyacağı sensörleri seçin. Bir sensör birden fazla normal bölgeye ait olabilir.",
      "subtitle": "Alarm sensörlerini net koruma alanlarında düzenleyin ve her bölgenin kurulu modlara nasıl katıldığını gözden geçirin.",
      "membershipWarning": "Üyeliği değiştirmek, bu bölgeyi kullanan {{count}} etkin modu etkiler. Kaydettikten sonra korumalarını gözden geçirin.",
      "membershipWarning_one": "Üyeliği değiştirmek, bu bölgeyi kullanan {{count}} etkin modu etkiler. Kaydettikten sonra korumalarını gözden geçirin.",
      "unassignedWarning": "Bu sensörlerin bölgesi yok, bu yüzden her kurma modunda sayılırlar. Her biri için bir bölge seçin.",
      "overlapReview": {
        "back": "Geri",
        "memberships": "Bölgeler: {{zones}}",
        "confirm": "Paylaşılan üyeliği onayla",
        "delayConflictTitle": "Kaydetmeden önce bölge gecikmelerini hizalayın",
        "title": "Paylaşılan sensör üyeliğini onaylayın",
        "modes": "Etkilenebilecek modlar: {{modes}}",
        "delayConflict": "{{sensor}} sensörünün {{mode}} modunda çelişen etkin gecikmeleri var: {{zones}}.",
        "body": "Bu sensörler zaten başka bir normal bölgeye ait. Kaydetmeden önce paylaşılan korumayı gözden geçirin.",
        "warning": "Paylaşılan bir sensör içeren herhangi bir bölgeyi etkinleştirmek o fiziksel sensörü korur. Bir olay yalnızca bir kez değerlendirilir."
      },
      "alsoBelongsTo": "Şuralara da ait: {{zones}}",
      "chooseZone": "Bölge seçin",
      "elsewhere": {
        "updated": "Bu bölge az önce başka bir yerde değiştirildi. Bu değişiklikler artık burada da gösteriliyor.",
        "conflict": "Bu da başka bir yerde değiştirildi: {{changes}}. Kaydederseniz sizin sürümünüz kalır.",
        "deleted": "Bu bölge başka bir yerde silindi. Devam etmek için bu pencereyi kapatın."
      },
      "alertOnlyMember": "Şu anda yalnızca uyarı: bildirim gönderir ama alarmı çaldırmaz. Bu bölgeye taşımak için işaretleyin.",
      "zoneNameTaken": "\"{{name}}\" adlı bir bölge zaten var. Başka bir ad seçin."
    },
    "sensorTypes": {
      "door": "Kapı",
      "contact": "Kontak",
      "window": "Pencere",
      "pir": "Hareket (PIR)",
      "motion": "Hareket",
      "rf": "RF Sinyali",
      "remote": "Uzaktan kumanda / Düğme",
      "vibration": "Titreşim",
      "smoke": "Duman",
      "co": "Karbon monoksit",
      "water": "Su",
      "unknown": "Bilinmiyor",
      "camera": "Kamera",
      "garage_door": "Garaj kapısı",
      "garage": "Garaj kapısı",
      "opening": "Açıklık",
      "laser": "Lazer ışını",
      "glass_break": "Cam kırılması",
      "tamper": "Kurcalama",
      "gas": "Gaz",
      "moisture": "Su sızıntısı",
      "leak": "Su sızıntısı",
      "occupancy": "Doluluk",
      "presence": "Varlık",
      "heat": "Isı",
      "sound": "Ses",
      "safety": "Güvenlik"
    },
    "sensors": {
      "title": "Sensörler",
      "managed": "Yönetilen sensörler",
      "unmanaged": "Yönetilmeyen sensörler",
      "integratedRfBridge": "Entegre RF Bridge sensörleri",
      "externalRfBridge": "Harici RF Bridge uyumluluk sensörleri",
      "external": "Harici sensörler",
      "custom": "Özel sensörler",
      "externalEventNormalization": "Harici Olay Normalleştirme",
      "addSensor": "Sensör ekle",
      "promoteToManaged": "Yönetilene yükselt",
      "resetStats": "İstatistikleri sıfırla",
      "clearHistory": "Geçmişi temizle",
      "inject": "Enjekte et",
      "reportStatistics": "İstatistikleri raporla",
      "noCustomSensors": "Henüz özel sensör yok - aşağıdan bir tane ekleyin veya yönetilene yükseltildiklerinde burada görünürler.",
      "unmanagedDescription": "Etkinlik geçmişi olup yönetilen kaydı olmayan: {{count}}",
      "unmanagedDescription_one": "Etkinlik geçmişi olup yönetilen kaydı olmayan: {{count}}",
      "unmanagedHelp": "etkinlik geçmişi var ama yönetilen kaydı yok",
      "unmanagedBadge": "Yönetilmeyen",
      "lastSeen": "Son görülme",
      "origins": {
        "integratedRfBridge": "RF Bridge dahili",
        "externalRfBridge": "RF Bridge harici uyumluluk",
        "external": "Harici"
      },
      "fields": {
        "sensorId": "Sensör kimliği",
        "sensorIdHelp": "Yalnızca küçük harfler, rakamlar, alt çizgiler",
        "sensorName": "Sensör adı",
        "displayName": "Görünen ad",
        "stateOverride": "Durum geçersiz kılma (isteğe bağlı)",
        "stateOverrideHelp": "ör. \"open\" - otomatik algılama için boş bırakın",
        "alarmStateOverride": "Alarm durumu geçersiz kılma (isteğe bağlı)",
        "alarmStateOverrideHelp": "Geçerli alarm durumunu kullanmak için boş bırakın",
        "removeFromZones": "Bölgelerden kaldır",
        "removeFromZonesHelp": "Bu sensörü yapılandırılmış tüm alarm bölgelerinden kaldırın.",
        "removeFromHeatmap": "Isı haritasından kaldır",
        "removeFromHeatmapHelp": "Düzenli etkinlik geçmişini koruyarak bu sensörü Isı Haritası'ndan gizleyin.",
        "clearHistoryHelp": "Bu sensörün etkinlik geçmişini ve ısı haritası/istatistik verilerini kalıcı olarak silin.",
        "eventType": "Olay türü",
        "maps": "Eşler",
        "label": "Etiket",
        "haEventType": "HA olay türü",
        "mqttPerSensorTopic": "Sensör başına durum konusu",
        "mqttGenericSensorEvent": "Genel MQTT sensor_event konusu",
        "mqttGenericSensorEventHelp": "Bu sensör paylaşılan MQTT sensor_event konusu üzerinden dinler. Veri yükü bu sensör kimliğini içermelidir.",
        "activeOpenPayloads": "Etkin/açık veri yükleri",
        "inactiveClosedPayloads": "Etkin olmayan/kapalı veri yükleri",
        "binarySensorEntityHelp": "Bu sürümde alarm girişi olarak yalnızca binary_sensor varlıkları desteklenir.",
        "sensorType": "Sensör türü"
      },
      "bindings": {
        "entityBindings": "Varlık bağlamaları",
        "noBindings": "Bağlama yok - sensör yalnızca RF olaylarını alır",
        "addBinding": "Bağlama ekle",
        "addEntityBinding": "Varlık bağlaması ekle",
        "entityBinding": "Varlık bağlaması",
        "rfBridgeEvent": "RF Bridge olayı",
        "manualOnly": "Yalnızca elle",
        "entityId": "Varlık kimliği",
        "activeStates": "Etkin durumlar (virgülle ayrılmış)",
        "activeStatesHelp": "Varsayılan: \"on\"",
        "kinds": {
          "ha_entity_state": "Varlık bağlaması",
          "rf_bridge_event": "RF Bridge olayı",
          "manual": "Yalnızca elle",
          "mqtt_state": "MQTT durum konusu",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT durum konusu",
        "enableBinding": "Bağlamayı etkinleştir",
        "mqttHelp": "MQTT bağlamaları, mevcut MQTT cihaz mesajlarını Home Alarm sensör olaylarına dönüştürür.",
        "topic": "Konu",
        "topicHelp": "Joker karakterler v1.1'de desteklenmez.",
        "payloadFormatText": "Metin veri yükü",
        "payloadFormatJson": "JSON veri yükü",
        "qos": "QoS",
        "ignoreRetained": "Retained mesajları yok say",
        "ignoreRetainedHelp": "Önerilir. Retained MQTT mesajları genellikle alarmı tetiklememelidir.",
        "retainedCanTriggerAlarm": "Retained mesajlar alarmı tetikleyebilir",
        "retainedCanTriggerAlarmHelp": "Bunu yalnızca yeniden oynatılan retained durumların riskini anlıyorsanız etkinleştirin.",
        "openPayloads": "Açık veri yükleri",
        "closedPayloads": "Kapalı veri yükleri",
        "activePayloads": "Etkin veri yükleri",
        "inactivePayloads": "Etkin olmayan veri yükleri",
        "wetPayloads": "Islak veri yükleri",
        "dryPayloads": "Kuru veri yükleri",
        "detectedPayloads": "Algılama veri yükleri",
        "clearPayloads": "Normale dönme veri yükleri",
        "jsonSensorIdPath": "JSON sensör kimliği yolu",
        "jsonSensorIdPathHelp": "Paylaşılan konular için kullanılan nokta yolu, örneğin payload.id",
        "jsonStatePath": "JSON durum yolu",
        "jsonStatePathHelp": "JSON modunda gerekli, örneğin state veya payload.state",
        "jsonEventPath": "JSON olay yolu",
        "jsonEventPathHelp": "İsteğe bağlı. Varsa türetilen olayı geçersiz kılar.",
        "jsonNamePath": "JSON ad yolu",
        "jsonNamePathHelp": "İsteğe bağlı görünen ad geçersiz kılma; yalnızca geçmiş/günlük için.",
        "matchSensorId": "Sensör kimliğini eşleştir",
        "matchSensorIdHelp": "Bir konunun birden fazla yönetilen sensörü beslemesi için paylaşılan JSON konularında önerilir.",
        "retainedWarning": "Yeniden oynatılan retained durumun alarm hattına girmesini açıkça istemiyorsanız retained mesajların alarmı tetiklemesine izin vermeyin.",
        "validation": {
          "entityIdRequired": "Varlık kimliği gerekli",
          "topicRequired": "Konu gerekli",
          "wildcardsNotSupported": "MQTT joker karakterleri burada henüz desteklenmiyor",
          "invalidQos": "QoS 0, 1 veya 2 olmalıdır",
          "payloadMappingRequired": "Metin modu için en az bir veri yükü eşlemesi ekleyin",
          "jsonStatePathRequired": "JSON durum yolu gerekli",
          "payloadMappingOverlap": "Aynı normalleştirilmiş değer hem etkin hem etkin olmayan anlamına gelemez: {{values}}",
          "invalidNumber": "0 ile {{max}} arasında bir tam sayı girin."
        },
        "editBinding": "Bağlamayı düzenle",
        "normalization": "Veri yükü normalleştirme",
        "trimWhitespace": "Çevredeki boşlukları kırp",
        "trimWhitespaceHelp": "Eşleştirmeden önce boşlukları, sekmeleri ve satır sonlarını kaldırır.",
        "normalizeLineEndings": "Satır sonlarını normalleştir",
        "normalizeLineEndingsHelp": "Windows ve Unix satır sonlarına tutarlı davranır.",
        "caseSensitive": "Büyük/küçük harfe duyarlı eşleştirme",
        "caseSensitiveHelp": "Etkinleştirildiğinde ON ve on farklı veri yükleridir.",
        "stripSurroundingQuotes": "Eşleşen çevre tırnaklarını sil",
        "stripSurroundingQuotesHelp": "Düz tırnak karakterleri içeren cihazlar için gelişmiş uyumluluk seçeneği.",
        "unknownPayloadPolicy": "Bilinmeyen veri yükü davranışı",
        "rejectKeepState": "Reddet ve geçerli sensör durumunu koru",
        "removeKeepsSensor": "Bağlamayı kaldırmak yönetilen sensörü korur ve sensör kimliğini ayırır. Sensörü kaldırıp kimliğini serbest bırakmak için Sensörü sil'i kullanın.",
        "autoClearSeconds": "Şu süre sonra normale dön (saniye)",
        "burstAndHealth": "Tekrarlar ve gözetim",
        "retriggerSeconds": "Tekrar aralığı (saniye)",
        "supervisionHours": "Şu süreden sonra kayıp bildir (saat)",
        "presetHealth": "Rehberli kurulum tarafından da ayarlanır: {{fields}}.",
        "supervisionHoursHelp": "Bu süre boyunca hiçbir şey gelmezse sensörü sessiz olarak işaretleyip bildirim gönderir. 0 veya boş bırakmak kapatır.",
        "autoClearSecondsHelp": "Yalnızca tetiklendiğinde bildirim yapan sensörler için: bu süre sonunda normale döner. Sensör kendi normale dönme değerini bildiriyorsa yok sayılır.",
        "retriggerSecondsHelp": "Bu aralık içinde aynı etkin mesajın tekrarları tek olay sayılır. Kodunu birkaç kez gönderen RF sensörleri için yararlıdır.",
        "entityMissing": "Home Assistant'ta {{entity}} adlı bir varlık yok. Yazımı kontrol edin. Bu varlık var olana kadar bu sensör hiçbir şeyi korumaz."
      },
      "dialogs": {
        "injectEvent": "Olay enjekte et",
        "injectHelp": "Sensör tetiklenmiş gibi alarm hattına elle bir sensör olayı gönderir.",
        "resetStatsHelp": "Bu, {{name}} için analiz verilerini sıfırlar. Etkinlik geçmişi bozulmadan kalır ve gezilebilir.",
        "clearHistoryWarning": "Bu, bu sensörün tüm tarihlerdeki tüm etkinlik günlüğü kayıtlarını kalıcı olarak siler. Geri alınamaz. İstatistikler de sıfırlanır.",
        "clearHistoryCannotUndo": "Bu, bu sensörün tüm tarihlerdeki tüm etkinlik günlüğü kayıtlarını kalıcı olarak siler. Geri alınamaz.",
        "typeSensorNameToConfirm": "Onaylamak için sensör adını yazın",
        "deleteSensor": "Sensörü sil",
        "deleteWarning": "{{name}} için yönetilen kaydı kaldırır. Aşağıda açıkça temizlemediğiniz sürece etkinlik geçmişi korunur."
      },
      "actions": {
        "injecting": "Enjekte ediliyor...",
        "clearAllHistory": "Tüm geçmişi temizle",
        "addMqttSensor": "MQTT Sensörü Ekle",
        "addCustomSensor": "Özel Sensör Ekle",
        "addHaEntitySensor": "HA Varlık Sensörü Ekle",
        "addFromDevices": "Cihazlar'dan ekle",
        "openRfBridge": "RF Bridge'i aç",
        "promoteToMqtt": "MQTT'ye yükselt",
        "promoteToCustom": "Özele yükselt",
        "promoteToHaEntity": "HA Varlığına yükselt",
        "configureMqttBinding": "MQTT bağlamasını yapılandır",
        "configureEntityBinding": "Varlık bağlamasını yapılandır",
        "injectAccepted": "Sensör olayı işlenmek üzere kabul edildi."
      },
      "validation": {
        "sensorIdRequired": "Sensör kimliği gerekli",
        "sensorIdFormat": "Kimlik küçük harf, rakam veya alt çizgi olmalıdır",
        "sensorNameRequired": "Sensör adı gerekli",
        "sensorIdExists": "Bu kimlikle bir sensör zaten var",
        "injectFailed": "Enjekte etme başarısız",
        "nameDoesNotMatch": "Ad eşleşmiyor - onaylamak için sensör adını tam olarak yazın",
        "nameDoesNotMatchClearHistory": "Ad eşleşmiyor - geçmişi temizlemek için sensör adını tam olarak yazın",
        "labelRequired": "Etiket gerekli",
        "eventTypeRequired": "Olay türü gerekli",
        "sensorIdMappingRequired": "sensor_id alan eşlemesi gerekli - sistemin sensörü tanıması gerekir",
        "binarySensorRequired": "Alarm girişleri için bir binary_sensor varlığı kullanın"
      },
      "externalEventHelp": "Hangi gelen olay alanlarının sensor_id, ada, türe ve duruma karşılık geldiğini tanımlayarak özel HA olay türlerini alarm hattına eşleyin. Eşlenmeyen alanlar güvenli yedek değerler kullanır.",
      "noExternalEventSources": "Yapılandırılmış harici olay kaynağı yok.",
      "externalSources": {
        "notes": {
          "sensorId": "Sensörü tanımlar",
          "sensorName": "Boş bırakılırsa sensör kimliği kullanılır",
          "state": "Örneğin motion veya open; boş bırakılabilir",
          "time": "Boş bırakılırsa geçerli saat kullanılır",
          "unused": "Olayla birlikte kaydedilir ancak alarm tarafından kullanılmaz"
        },
        "add": "Harici olay kaynağı ekle",
        "edit": "Harici olay kaynağını düzenle"
      },
      "sections": {
        "integratedRfBridge": "Entegre RF Bridge Sensörleri",
        "integratedRfBridgeDesc": "Entegre RF Bridge eşleştirme ve içe aktarma akışına ait sensörler.",
        "mqtt": "MQTT Sensörleri",
        "mqttDesc": "Genel MQTT sensor_event veri yükleri veya sensör başına MQTT durum konusu bağlamalarıyla çalışan sensörler.",
        "haEntity": "HA Varlık Sensörleri",
        "haEntityDesc": "Alarm girişi olarak bağlanmış Home Assistant binary_sensor varlıkları.",
        "custom": "Özel Sensörler",
        "customDesc": "Özel bir kaynak yöneticisine ait olmayan elle eklenen, yer tutucu, test veya harici entegrasyon sensörleri.",
        "unmanaged": "Yönetilmeyen Sensörler",
        "unmanagedDesc": "Etkinlik geçmişi olan ama yönetilen kaydı olmayan sensörler.",
        "externalNormalization": "Harici Olay Normalleştirme",
        "externalNormalizationDesc": "Hangi gelen olay alanlarının sensör kimliğine, ada, türe, duruma ve olaya karşılık geldiğini tanımlayarak özel Home Assistant olay türlerini alarm hattına eşleyin."
      },
      "empty": {
        "noRfBridgeSensors": "Entegre RF Bridge sensörü yok. RF Bridge sekmesinden sensör eşleştirin veya içe aktarın.",
        "noMqttSensors": "Henüz MQTT sensörü yok.",
        "noHaEntitySensors": "HA varlık sensörü yok. Cihazlar -> Alarm Girişleri bölümünden bir tane ekleyin.",
        "noCustomSensors": "Henüz özel sensör yok."
      },
      "warnings": {
        "rfBridgeDisabled": "Entegre RF Bridge devre dışı. Mevcut RF sensörleri geçmiş, bölgeler ve ayarlar için kullanılabilir kalır, ancak canlı RF alımı devre dışıdır.",
        "mqttDisabled": "MQTT Bridge devre dışı. Mevcut MQTT sensörleri saklanır ama MQTT güncellemelerini almaz."
      },
      "details": {
        "genericMqttSensorEvent": "Genel MQTT sensor_event kaynağı",
        "entity": "Varlık",
        "rfBridgeBinding": "RF Bridge bağlaması",
        "sourceHint": "Kaynak",
        "format": "Biçim"
      },
      "badges": {
        "haEntityExposed": "HA varlığı sunuluyor",
        "internalOnly": "Yalnızca dahili"
      },
      "delete": {
        "title": "Sensörü sil",
        "description": "{{name}} ({{id}}) sensörünü ve tüm etkin bağlamalarını kalıcı olarak silin.",
        "dependencies": "Etkilenen etkin yapılandırma",
        "bindingsRemoved": "Kaldırılacak bağlama sayısı: {{count}}.",
        "bindingsRemoved_one": "Kaldırılacak bağlama sayısı: {{count}}.",
        "membershipsRemoved": "Kaldırılacak bölge veya mod üyeliği sayısı: {{count}}.",
        "membershipsRemoved_one": "Kaldırılacak bölge veya mod üyeliği sayısı: {{count}}.",
        "rulesDisabled": "Devre dışı bırakılacak Sensör Uyarısı veya tarif kuralı sayısı: {{count}}.",
        "rulesDisabled_one": "Devre dışı bırakılacak Sensör Uyarısı veya tarif kuralı sayısı: {{count}}.",
        "historyPreserved": "Geçmiş etkinlik ve analizler okunabilir kalır.",
        "releaseId": "{{id}} sensör kimliği hemen yeniden kullanılabilir hale gelecek.",
        "confirm": "Sensörü sil",
        "success": "{{name}} silindi. {{id}} kimliği artık kullanılabilir.",
        "failed": "Sensör silinemedi.",
        "instanceMismatch": "Bu sensör iletişim kutusu açıldıktan sonra değişti. Silmeden önce yenileyin.",
        "idNowAvailable": "{{id}} kimliği artık kullanılabilir."
      },
      "help": {
        "openAria": "Sensörler yardımını aç",
        "links": {
          "custom": "Özel sensörler nasıl çalışır",
          "ha": "Home Assistant varlık sensörleri nasıl çalışır",
          "rf": "RF sensör sahipliği nasıl çalışır",
          "mqtt": "MQTT sensör bağlamaları nasıl çalışır",
          "unmanaged": "Yönetilmeyen etkinlik kaynaklarını gözden geçirin",
          "externalEvents": "Harici olay normalleştirme nasıl çalışır"
        },
        "panelDescription": "RF, MQTT, Home Assistant ve özel entegrasyonlar genelinde sensör kimliğini, kaynak bağlamalarını, alarma katılımı ve tanılamayı yönetin."
      },
      "modern": {
        "filters": {
          "all": "Tümü",
          "custom": "Özel",
          "unmanaged": "Yönetilmeyen",
          "event_mappings": "Olay eşlemeleri",
          "source": "Kaynağa göre filtrele",
          "status": "Duruma göre filtrele",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Bölge",
          "origin": "Köken",
          "policy": "İlke",
          "bindings": "Bağlamalar",
          "currentState": "Geçerli durum",
          "bindingHealth": "Bağlama durumu",
          "activeModes": "Etkin olduğu modlar",
          "sourceBinding": "Kaynak ve bağlama",
          "participation": "Alarma katılım",
          "zoneModes": "Bölge ve mod etkisi",
          "identity": "Kimlik ve katılım",
          "normalPolicy": "Normal alarma katılım"
        },
        "title": "Sensörler",
        "summary": {
          "disabled": "Devre dışı",
          "unassigned": "Atanmamış",
          "alertOnly": "Yalnızca uyarı",
          "label": "Sensör özeti",
          "attention": "Dikkat gerekiyor",
          "total": "Yönetilen sensörler",
          "enabled": "Etkin"
        },
        "status": {
          "disabled": "Devre dışı",
          "alert_only": "Yalnızca uyarı",
          "unassigned": "Atanmamış",
          "all": "Tüm durumlar",
          "needs_attention": "Dikkat gerekiyor",
          "enabled": "Etkin"
        },
        "actions": {
          "configure": "Yapılandır",
          "openRf": "RF Bridge'i aç",
          "openMqtt": "MQTT Yöneticisini aç",
          "openZones": "Bölgeleri aç",
          "openModes": "Modları aç",
          "addMapping": "Eşleme ekle",
          "openAlerts": "Sensör Uyarılarını aç",
          "more": "Diğer sensör eylemleri",
          "expand": "Sensör ayrıntılarını genişlet",
          "collapse": "Sensör ayrıntılarını daralt",
          "splitCameraChannel": "Sensörü ayır",
          "channelSplit": "Algılama kendi sensörüne taşındı. Bölgesini Bölgeler'de atayın."
        },
        "badges": {
          "alertOnly": "Yalnızca uyarı",
          "unassigned": "Atanmamış"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT Sensörleri",
            "description": "Genel MQTT olayları veya durum konusu bağlamalarıyla çalışan sensörler."
          },
          "custom": {
            "title": "Özel Sensörler",
            "description": "RUBISE tarafından doğrudan yönetilen elle eklenen ve harici entegrasyon sensörleri."
          },
          "unmanaged": {
            "title": "Yönetilmeyen Sensörler",
            "description": "Henüz yönetilen bir sensör kimliği olmayan etkinlik kayıtları."
          },
          "attention": "Dikkat gerektiren: {{count}}",
          "attention_one": "Dikkat gerektiren: {{count}}",
          "ha_entity": {
            "title": "Home Assistant Varlık Sensörleri",
            "description": "Alarm girişi olarak bağlanmış Home Assistant varlıkları."
          },
          "integrated_rf_bridge": {
            "title": "Entegre RF Bridge Sensörleri",
            "description": "Entegre RF Bridge'e ait eşleştirilmiş sensörler."
          },
          "event_mappings": {
            "title": "Harici Olay Normalleştirme",
            "description": "Özel Home Assistant olaylarını normalleştirilmiş sensör etkinliğine çeviren eşlemeler."
          },
          "count": "Öğe: {{count}}",
          "count_one": "Öğe: {{count}}",
          "camera": {
            "title": "Kamera Sensörleri",
            "description": "Merkezi sensör hattı üzerinden yönetilen kamera algılamaları."
          }
        },
        "addFromHa": "Home Assistant'tan ekle",
        "pairRf": "RF sensörü eşleştir",
        "search": "Sensörlerde ara",
        "addMqtt": "MQTT sensörü ekle",
        "health": {
          "healthy": "Bağlama sağlıklı",
          "available": "Varlık kullanılabilir",
          "sourceUnavailable": "Kaynak kullanılamıyor",
          "manual": "Otomatik bağlama yok",
          "missingBinding": "Gerekli bağlama eksik",
          "deviceIssue": "Cihaz dikkat gerektiriyor"
        },
        "addCustom": "Özel sensör ekle",
        "lastActivity": "Son etkinlik: {{value}}",
        "empty": {
          "noMatchesTitle": "Eşleşen sensör yok",
          "noMappings": "Geçerli filtrelerle eşleşen harici olay eşlemesi yok.",
          "noUnmanaged": "Geçerli filtrelerle eşleşen yönetilmeyen etkinlik kaydı yok.",
          "noMatches": "Aramayı veya filtreleri değiştirin ya da bu kaynak için bir sensör ekleyin."
        },
        "subtitle": "Sensör kimliğini, kaynak bağlamalarını, alarma katılımı, bölgeleri, etkinliği ve tanılamayı yönetin.",
        "addSensor": "Sensör ekle"
      },
      "guidedTest": {
        "setup": {
          "zones": "Bölgeler",
          "sensors": "Sensörler",
          "phases": "Test aşamaları",
          "name": "Oturum adı",
          "duration": "Oturum süresi",
          "namePlaceholder": "Kurulum testi",
          "noMode": "Referans mod yok",
          "session": "Test oturumu kurulumu",
          "mode": "Referans kurma modu",
          "acknowledge": "Bunun bir gölge testi olduğunu ve gerçek alarmın devre dışı kaldığını anlıyorum.",
          "readers": "Kimlik bilgisi okuyucuları",
          "notificationTarget": "Bildirim hedefi",
          "credentials": "Kimlik bilgileri ve okuyucular",
          "actionTargets": "Eylem ve siren hedefleri",
          "outputs": "Bildirimler ve çıkışlar",
          "credentialsHelp": "Gölge oturumu sırasında okutulabilecek gerçek kimlik bilgilerini ve okuyucuları seçin.",
          "outputsHelp": "İsteğe bağlı bildirim ve çıkış hedeflerini seçin. Bildirimler normal gönderim hattını kullanır. Seçilen bir çıkış yalnızca açık onay ve yönetici PIN'i yetkilendirmesinden sonra çalışır.",
          "sessionType": "Oturum türü",
          "presets": "Hızlı test ön ayarları"
        },
        "metrics": {
          "passed": "Geçti",
          "attention": "Dikkat gerekiyor",
          "total": "Seçilen",
          "progress": "İlerleme",
          "credentials": "Gözlemlenen kimlik bilgileri"
        },
        "actions": {
          "resume": "Sürdür",
          "start": "Testi başlat",
          "finish": "Testi bitir",
          "sessions": "Test oturumları",
          "run": "Rehberli testi çalıştır",
          "needsReview": "İnceleme gerekiyor",
          "retest": "Yeniden test et",
          "pause": "Duraklat",
          "inaccessible": "Erişilemez olarak işaretle",
          "skip": "Atla",
          "sendNotification": "Test bildirimi gönder",
          "testOutput": "Odaklı testi çalıştır",
          "adminPin": "Yönetici PIN'i",
          "liveTitle": "Odaklı canlı çıkış testi",
          "rehearseDelays": "Gölge gecikme provasını çalıştır",
          "none": "Bu oturum için eylem veya siren hedefi seçilmedi.",
          "confirmOutput": "{target} için odaklı bir canlı test çalıştırılsın mı? Seçilen cihaz açılıp kapanabilir, ses çıkarabilir veya hareket edebilir. Alarm durumu değişmez.",
          "liveWarning": "Bu isteğe bağlı test seçilen cihazı etkinleştirebilir. Açık onay ve yönetici PIN'i gerektirir. RUBISE'ı asla kurmaz veya devre dışı bırakmaz."
        },
        "tabs": {
          "reports": "Raporlar",
          "session": "Test oturumu"
        },
        "phases": {
          "delays": "Gecikme incelemesi",
          "review": "Son inceleme",
          "credentials": "Kimlik bilgisi testi",
          "walk_test": "Sensör yürüme testi",
          "notifications": "Bildirim incelemesi",
          "actions": "Eylem ve çıkış incelemesi"
        },
        "events": "Gözlemlenen olaylar",
        "title": "Rehberli alarm testi",
        "session": {
          "expires": "Oturum sona erer: {{value}}"
        },
        "phaseResult": {
          "reviewed": "Gölge modunda incelendi; denetimli canlı onay yine de gerekebilir.",
          "inaccessible": "Bu oturum sırasında güvenli şekilde erişilemedi."
        },
        "waiting": "Fiziksel sensör etkinliği bekleniyor...",
        "reports": {
          "empty": "Henüz rehberli test raporu yok.",
          "json": "JSON indir",
          "csv": "CSV indir"
        },
        "shadow": {
          "title": "Gölge testi: canlı alarm devre dışı kalır",
          "body": "Seçilen fiziksel sensör ve kimlik bilgisi olayları; giriş gecikmesi başlatılmadan, alarm tetiklenmeden, tarifler çalıştırılmadan ve donanım denetlenmeden gözlemlenir."
        },
        "notReady": "Test, hazır olma denetimleri geçmeden başlatılamaz.",
        "errors": {
          "acknowledge": "Başlamadan önce gölge testi güvenlik sınırlamasını kabul edin.",
          "popupBlocked": "Tarayıcı yazdırma penceresini engelledi. Home Assistant için açılır pencerelere izin verip yeniden deneyin."
        },
        "phaseHelp": {
          "review": "Raporu tamamlamadan önce sonuçları, sınırlamaları ve takip işlerini onaylayın.",
          "delays": "Canlı geri sayım başlatmadan seçilen modun giriş ve çıkış zamanlamasını inceleyin.",
          "actions": "Sirenleri, röleleri, MQTT, ESPHome ve tarif çıkışlarını inceleyin. Bu gölge oturumu bunları etkinleştirmez.",
          "notifications": "Yönlendirmeyi inceleyin; gönderim doğrulaması gerektiğinde mevcut denetimli bildirim testini kullanın.",
          "credentials": "Onaylı kimlik bilgilerini normal okuyucularından okutun. Okutma gözlemlenir ama hiçbir alarm eylemi çalışmaz.",
          "walk_test": "Seçilen her fiziksel sensörü etkinleştirin. Kontaklar açılıp kapatılmalı; hareket sensörleri için bir etkinleştirme yeterlidir."
        },
        "subtitle": "Sensörleri, kimlik bilgilerini, gecikmeleri, bildirimleri ve çıkışları denetimli bir gölge oturumunda doğrulayın.",
        "status": {
          "passed": "Geçti",
          "needs_review": "İnceleme gerekiyor",
          "skipped": "Atlandı",
          "active": "Etkin",
          "paused": "Duraklatıldı",
          "cancelled": "İptal edildi",
          "expired": "Süresi doldu",
          "failed": "Başarısız",
          "unavailable": "Kullanılamıyor",
          "denied": "Reddedildi",
          "waiting": "Bekleniyor",
          "starting": "Başlıyor",
          "completed": "Tamamlandı",
          "recognized": "Tanındı",
          "in_progress": "Sürüyor",
          "inaccessible": "Erişilemez",
          "idle": "Çalışmıyor"
        },
        "event": {
          "pause": "Test duraklatıldı",
          "start": "Test başladı",
          "resume": "Test sürdürüldü",
          "finish": "Test bitti",
          "cancel": "Test iptal edildi",
          "skip": "Sensör atlandı",
          "credential_observed": "Kimlik bilgisi gözlemlendi",
          "phase_result": "Aşama sonucu kaydedildi",
          "retest_sensor": "Sensör yeniden testi başladı",
          "sensor_observed": "Fiziksel sensör gözlemlendi",
          "needs_review": "Sensör incelenmek üzere işaretlendi",
          "observation_ignored": "Güvenli olmayan gözlem yok sayıldı",
          "inaccessible": "Sensör erişilemez olarak işaretlendi",
          "out_of_scope_sensor_observed": "Kapsam dışı sensör güvenle gözlemlendi"
        },
        "unknownReader": "Bilinmeyen okuyucu",
        "confirm": {
          "finish": "Bu rehberli test bitirilip raporu oluşturulsun mu?",
          "cancel": "Bu rehberli test iptal edilsin mi? Şimdiye kadar toplanan gözlemler raporunda kalır.",
          "finishIncomplete": "Seçilen sensörlerden {{count}} tanesi hâlâ tamamlanmadı. Test bitirilip bunlar dikkat gerektiren olarak kaydedilsin mi?",
          "finishIncomplete_one": "Seçilen sensörlerden {{count}} tanesi hâlâ tamamlanmadı. Test bitirilip bunlar dikkat gerektiren olarak kaydedilsin mi?"
        },
        "credentials": {
          "waiting": "Yapılandırılmış bir okuyucuda gerçek bir kimlik bilgisi okutun. Tanıma kaydedilir ama hiçbir alarm eylemi çalışmaz."
        },
        "presets": {
          "credentials": "Kimlik bilgileri ve okuyucular",
          "full_installation": "Tam kurulum",
          "sensors": "Tüm alarm sensörleri",
          "notifications": "Yalnızca bildirimler",
          "actions": "Yalnızca sirenler ve eylemler"
        },
        "sessionTypes": {
          "selected_sensors": "Seçilen sensörler",
          "selected_zones": "Seçilen bölgeler",
          "full_installation": "Tam kurulum",
          "failed_items_retest": "Başarısız öğeleri yeniden test et",
          "post_maintenance": "Bakım sonrası denetim"
        },
        "delays": {
          "exit": "Çıkış gecikmesi",
          "entry": "Giriş gecikmesi",
          "trigger": "Tetikleme gecikmesi",
          "mode": "Referans mod",
          "noMode": "Zamanlama yapılandırmasını prova etmek için oturumu oluştururken bir referans mod seçin."
        },
        "readiness": {
          "warningTitle": "Hazır olma uyarısı",
          "session_already_active": "Rehberli bir test oturumu zaten etkin.",
          "alarm_not_disarmed": "Rehberli testi başlatmadan önce alarmı devre dışı bırakın.",
          "system_restore_active": "Sistem geri yükleme işleminin bitmesini bekleyin.",
          "rf_pairing_active": "RF eşleştirme etkin ve sensör gözlemlerini etkileyebilir.",
          "sos_incident_active": "Test etmeden önce etkin SOS veya zorlama olayını çözün.",
          "alarm_transition_or_incident_active": "Etkin alarm geçişinin veya olayın bitmesini bekleyin.",
          "credential_enrollment_active": "Kimlik bilgisi kaydı etkin ve kimlik bilgisi gözlemlerini etkileyebilir."
        },
        "notifications": {
          "none": "Bu oturum için bildirim hedefi seçilmedi."
        }
      },
      "mqttHealth": {
        "turnOn": "Aç",
        "online": "Çevrimiçi",
        "offline": "Çevrimdışı",
        "silent": "Sessiz",
        "tamper": "Kurcalama",
        "connection": "Bağlantı",
        "unknown": "Bilinmiyor",
        "batteryLabel": "Pil",
        "refresh": "Yenile",
        "signal": "Sinyal",
        "lastMessage": "Son mesaj",
        "state": "Durum: {{value}}",
        "title": "MQTT cihazı",
        "recent": "Son mesajlar",
        "battery": "Pil %{{value}}",
        "subscribed": "Konu dinleniyor",
        "batteryLow": "Düşük pil %{{value}}",
        "importZigbee2mqtt": "Zigbee2MQTT'den içe aktar",
        "notReported": "Cihaz tarafından bildirilmedi",
        "listenFailed": "Dinleme başlatılamadı.",
        "listen": "Sonraki mesajı dinle",
        "listening": "2 dakika dinleniyor. Sensörü şimdi tetikleyin.",
        "noRecent": "Son mesaj yok. Dinle'yi kullanın, ardından sensörü tetikleyin.",
        "inputOff": "MQTT sensör girişi kapalı. Açılana kadar MQTT sensörleri yok sayılır."
      }
    },
    "sensorAlerts": {
      "title": "Sensör Uyarıları",
      "rules": "Kurallar",
      "addRule": "Kural ekle",
      "enable": "Sensör uyarılarını etkinleştir",
      "enableDescription": "Tek tek sensörler alarm dışında tetiklendiğinde bildirim gönder",
      "noRules": "Yapılandırılmış kural yok. Tek tek sensörlerden uyarı almak için bir kural ekleyin.",
      "addRuleDialog": "Sensör Uyarısı Kuralı Ekle",
      "editRuleDialog": "Sensör Uyarısı Kuralını Düzenle",
      "deleteRule": "Kuralı sil",
      "monitoring": {
        "title": "Home Assistant binary sensor uyarıları",
        "description": "Home Assistant binary sensor uyarıları, alarm devre dışıyken bile seçilen sensörler etkinlik algıladığında size bildirim gönderir. Alarmı tetiklemez veya alarm durumunu değiştirmez.",
        "notAlarm": "Home Assistant binary sensor uyarıları alarm kurmadan bağımsızdır. Bildirim ve olay gönderir ama alarmı tetiklemez."
      },
      "tabs": {
        "rules": "Kurallar",
        "active": "Son uyarılar",
        "settings": "Ayarlar"
      },
      "actions": {
        "addRule": "Uyarı kuralı ekle",
        "addMonitoringAlert": "Home Assistant binary sensor uyarısı ekle",
        "addRuleShort": "Kural Ekle",
        "test": "Test",
        "edit": "Düzenle",
        "delete": "Sil",
        "acknowledge": "Kabul et",
        "mute": "1 saat sessize al",
        "muteUntilCleared": "Temizlenene kadar sessize al",
        "save": "Kaydet",
        "cancel": "İptal",
        "createAlert": "Uyarı oluştur",
        "selectSensors": "Sensörleri seç",
        "selectZones": "Bölgeleri seç",
        "selectTargets": "Hedefleri seç",
        "advancedSettings": "Gelişmiş ayarlar",
        "saveSelection": "Seçimi kaydet",
        "saveTargets": "Hedefleri kaydet",
        "saveAdvanced": "Gelişmiş ayarları kaydet",
        "addSensorAlert": "Uyarı kuralı ekle",
        "refreshHelp": "Sensör Uyarısı kurallarını ve son uyarı durumunu yeniden yükle"
      },
      "dialog": {
        "addTitle": "Sensör Uyarısı Ekle",
        "editTitle": "Sensör Uyarısını Düzenle",
        "subtitle": "Seçilen sensörler veya bölgeler etkin olduğunda bildirim gönderin. Bu, alarmı tetiklemez.",
        "selectSensorsTitle": "Sensörleri Seç",
        "selectTargetsTitle": "Bildirim Hedeflerini Seç",
        "advancedTitle": "Gelişmiş Ayarlar",
        "selectMonitoringSensorsTitle": "İzleme sensörlerini seçin"
      },
      "alertTypes": {
        "default": {
          "title": "Varsayılan - herhangi bir sensör etkinliği",
          "description": "Seçilen sensörler değiştiğinde veya etkin olduğunda bildirin."
        },
        "activity": {
          "title": "Etkinlik algılandı",
          "description": "Hareket, doluluk, titreşim, varlık ve ses sensörleri için."
        },
        "opened": {
          "title": "Kapı/pencere açıldı",
          "description": "Kapılar, pencereler, kapılar, garaj kapıları ve posta kutusu sensörleri için."
        },
        "leftOpen": {
          "title": "Açık bırakıldı",
          "description": "Bir kapı, pencere, kapı veya garaj kapısı çok uzun süre açık kalırsa bildirin."
        },
        "safety": {
          "title": "Güvenlik durumu algılandı",
          "description": "Su sızıntısı, duman, CO, gaz, ısı ve güvenlik sensörleri için."
        },
        "deviceHealth": {
          "title": "Cihaz dikkat gerektiriyor",
          "description": "Pil zayıf, kurcalama, sorun, kullanılamıyor veya eskimiş sensörler için."
        },
        "unavailable": {
          "title": "Sensör kullanılamıyor",
          "description": "Seçilen sensörler kullanılamaz durumda kalırsa bildirin."
        },
        "silent": {
          "title": "Sensör çok uzun süre sessiz",
          "description": "Seçilen sensörler çok uzun süredir bildirim yapmadıysa bildirin."
        },
        "custom": {
          "title": "Özel ikili uyarı",
          "description": "Tetikleme davranışını elle seçin."
        }
      },
      "steps": {
        "template": "Şablon seç"
      },
      "fields": {
        "ruleName": "Kural adı",
        "sensors": "Sensörler",
        "targets": "Hedefler",
        "zones": "Bölgeler",
        "eventTypes": "Olay türleri",
        "onlySpecificModes": "Yalnızca belirli modlarda",
        "notifyGroups": "Gruplara bildir",
        "notifySpecificDevices": "Belirli cihazlara bildir",
        "cooldown": "Uyarılar arası bekleme",
        "cooldownSeconds": "Uyarılar arası bekleme (saniye)",
        "ruleEnabled": "Kural etkin",
        "sensor": "Sensör",
        "trigger": "Tetikleyici",
        "duration": "Süre (saniye)",
        "noActivityDuration": "Etkinlik olmama süresi (saniye)",
        "notificationGroups": "Bildirim grupları",
        "repeat": "Bildirimleri tekrarla",
        "repeatInterval": "Tekrar aralığı",
        "notifyOnClear": "Normale dönünce bildir",
        "title": "Uyarı adı",
        "message": "Özel mesaj",
        "messagePreview": "Mesaj önizlemesi",
        "fireEvents": "Home Assistant olaylarını tetikle",
        "defaultGroup": "Varsayılan bildirim grubu",
        "showAcknowledged": "Kabul edilen uyarıları göster",
        "severity": "Önem düzeyi",
        "category": "Kategori",
        "alertType": "Uyarı türü",
        "searchSensors": "Sensörlerde ara...",
        "notify": "Bildir",
        "summary": "Özet",
        "advancedOptions": "Gelişmiş seçenekler",
        "notifyWhen": "Şu durumda bildir",
        "waitBeforeNotifying": "Bildirmeden önce bekle",
        "activeStates": "Etkin durumlar",
        "clearStates": "Normale dönme durumları",
        "alarmStateCondition": "Yalnızca alarm şu durumdayken",
        "groups": "Gruplar",
        "mobileDevices": "Mobil cihazlar",
        "customEventTargets": "Özel olay hedefleri",
        "sendTo": "Gönderilecek yer",
        "off": "Kapalı",
        "source": "Kaynak",
        "schedule": "Zamanlama",
        "searchZones": "Bölgelerde ara",
        "devices": "Cihazlar",
        "modeFilter": "Mod filtresi",
        "searchMonitoringSensors": "İzleme sensörlerinde ara",
        "unknownBinaryClass": "Bilinmeyen ikili sınıf"
      },
      "types": {
        "specificSensors": "Belirli sensörler",
        "zone": "Bölge"
      },
      "eventTypes": {
        "any": "Herhangi bir olay",
        "motion": "Hareket",
        "contact": "Kontak (aç/kapat)",
        "signal": "Sinyal kaybı",
        "vibration": "Titreşim",
        "smoke": "Duman",
        "co": "CO",
        "water": "Su",
        "activity": "Etkinlik"
      },
      "categories": {
        "activity": "Etkinlik",
        "safety": "Güvenlik",
        "maintenance": "Bakım",
        "perimeter": "Çevre",
        "deviceHealth": "Cihaz durumu",
        "custom": "Özel"
      },
      "severity": {
        "info": "Bilgi",
        "warning": "Dikkat",
        "critical": "Kritik",
        "emergency": "Acil durum"
      },
      "templates": {
        "activityDetected": {
          "title": "Etkinlik algılandı",
          "description": "Hareket, doluluk, titreşim, ses veya varlık etkinliği için kullanın."
        },
        "opened": {
          "title": "Kapı/pencere açıldı",
          "description": "Kapılar, pencereler, açıklıklar ve garaj kapıları için kullanın."
        },
        "leftOpen": {
          "title": "Açık bırakıldı",
          "description": "Bir kapı, pencere veya açıklık bir süre etkin kalırsa bildirin."
        },
        "waterLeak": {
          "title": "Su sızıntısı",
          "description": "Sızıntı veya nem sensörleri için kritik uyarı."
        },
        "smokeFire": {
          "title": "Duman / yangın",
          "description": "Duman veya ısı sensörleri için acil durum uyarısı."
        },
        "coGas": {
          "title": "CO / gaz",
          "description": "Karbon monoksit veya gaz sensörleri için acil durum uyarısı."
        },
        "tamperDetected": {
          "title": "Kurcalama algılandı",
          "description": "Kurcalama veya sorun sensörleri için kritik uyarı."
        },
        "batteryLow": {
          "title": "Pil zayıf",
          "description": "Pil veya sorun sensörleri için bakım uyarısı."
        },
        "sensorUnavailable": {
          "title": "Sensör kullanılamıyor",
          "description": "Bir Home Assistant binary sensor kullanılamaz durumda kalırsa uyarın."
        },
        "sensorSilent": {
          "title": "Sensör çok uzun süre sessiz",
          "description": "Yönetilen bir sensör veya binary sensor çok uzun süredir bildirim yapmadıysa uyarın."
        },
        "customBinary": {
          "title": "Özel Home Assistant binary sensor uyarısı",
          "description": "Yönetilen sensörler veya binary_sensor varlıkları için özel bir uyarı oluşturun."
        }
      },
      "triggers": {
        "becomesActive": "Sensör etkin olur",
        "staysActive": "Sensör bir süre etkin kalır",
        "becomesInactive": "Sensör etkin olmaz",
        "anyChange": "Sensör durum değiştirir",
        "unavailableFor": "Sensör kullanılamıyor",
        "noActivityFor": "Sensör bir süredir bildirim yapmadı"
      },
      "durations": {
        "immediately": "Hemen",
        "seconds30": "30 saniye",
        "minute1": "1 dakika",
        "minutes5": "5 dakika",
        "minutes10": "10 dakika",
        "minutes30": "30 dakika",
        "hour1": "1 saat",
        "hours24": "24 saat",
        "custom": "Özel"
      },
      "summary": {
        "selectedSensor": "Seçilen sensör",
        "selectedSensors": "Seçilen sensörler",
        "noSensorsSelected": "0 seçili",
        "noTargetsSelected": "Hedef seçilmedi",
        "oneSensor": "1 sensör",
        "sensorCount": "{{count}} sensör",
        "sensorCount_one": "{{count}} sensör",
        "targetCount": "{{count}} hedef",
        "targetCount_one": "{{count}} hedef",
        "zoneCount": "{{count}} bölge",
        "zoneCount_one": "{{count}} bölge",
        "default": "{{sensor}} sensörü etkinlik algılandığında şunlara bildirim gönderecek: {{targets}}.",
        "activity": "{{sensor}} sensörü etkinlik algılandığında şunlara bildirim gönderecek: {{targets}}.",
        "opened": "{{sensor}} sensörü açıldığında şunlara bildirim gönderecek: {{targets}}.",
        "leftOpen": "{{sensor}} sensörü {{duration}} boyunca açık kalırsa şunlara bildirim gönderecek: {{targets}}.",
        "safety": "{{sensor}} sensörü bir güvenlik durumu algıladığında şunlara bildirim gönderecek: {{targets}}.",
        "deviceHealth": "{{sensor}} sensörü cihaz dikkat gerektirdiğinde şunlara bildirim gönderecek: {{targets}}.",
        "unavailable": "{{sensor}} sensörü kullanılamaz durumda kalırsa şunlara bildirim gönderecek: {{targets}}.",
        "silent": "{{sensor}} sensörü {{duration}} boyunca bildirim yapmazsa şunlara bildirim gönderecek: {{targets}}.",
        "custom": "{{sensor}} sensörü seçilen tetikleyiciyi kullanarak şunlara bildirim gönderecek: {{targets}}.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor -> {{targets}} hedef · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} yönetilen sensör -> {{targets}} hedef · {{severity}}",
        "zoneWithSeverity": "{{sensors}} bölge -> {{targets}} hedef · {{severity}}"
      },
      "conditions": {
        "always": "Her zaman",
        "disarmedOnly": "Yalnızca devre dışıyken",
        "armedOnly": "Yalnızca kuruluyken",
        "selectedStates": "Seçilen alarm durumları"
      },
      "discovery": {
        "recommended": "Önerilen Home Assistant sensörleri",
        "rubiseManaged": "RUBISE yönetilen sensörleri",
        "sourceManaged": "RF Bridge / MQTT sensörleri",
        "otherBinary": "Diğer Home Assistant binary sensor'ları",
        "usesDevicesDiscovery": "Aday keşfi, Cihazlar görünümünün veri modelini yeniden kullanır.",
        "custom": "Özel",
        "recommendedManaged": "Önerilen yönetilen sensörler",
        "recommendedBinary": "Önerilen binary sensor'lar",
        "securityBinary": "Güvenlik binary sensor'ları",
        "deviceHealthBinary": "Cihaz durumu binary sensor'ları",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA varlığı"
      },
      "help": {
        "numericThresholds": "Sıcaklık, nem, CO2 veya diğer sayısal eşikler için önce bir Home Assistant eşik veya şablon binary_sensor oluşturun, ardından buraya ekleyin.",
        "binaryOnly": "Home Assistant varlık hedefleri bu aşamada binary_sensor ile sınırlıdır, ancak Home Assistant binary sensor uyarıları yönetilen RUBISE sensörlerini doğrudan da izleyebilir.",
        "canAlsoTriggerAlarm": "Bu yalnızca bildirim ekler. Yönetilen bir sensör Bölgeler'de de kullanılıyorsa alarm kuruluyken yine alarmı tetikleyebilir.",
        "numericSensorsUnsupported": "Sayısal sensörler Home Assistant binary sensor uyarıları için henüz desteklenmiyor.",
        "safetyBinarySensor": "Güvenlik sensörleri genellikle kritik veya acil durum önem düzeyi kullanmalıdır.",
        "severityBehavior": "Önem düzeyi, seçilen hedeflerin kullandığı bildirim davranışını denetler.",
        "notificationOnly": "Sensör Uyarıları yalnızca bildirim ve olay gönderir. Alarmı tetiklemez.",
        "rulesIntro": "Sensör Uyarıları, sensörler veya bölgeler etkin olduğunda seçilen hedeflere bildirim gönderir. Alarm devre dışıyken de çalışır ve alarmı asla tetiklemez.",
        "recentAlerts": "Son Sensör Uyarısı tetiklemeleri burada görünür. Bu sekmeden elle uyarı eklemezsiniz."
      },
      "sourceTypes": {
        "sensorRule": "Sensör kuralı",
        "zoneRule": "Bölge kuralı",
        "binaryRule": "Binary sensor kuralı",
        "managedSensors": "Yönetilen sensörler",
        "zones": "Bölgeler",
        "homeAssistantBinarySensors": "Home Assistant binary sensor'ları"
      },
      "schedule": {
        "always": "Her zaman etkin",
        "scheduled": "Zamanlanmış",
        "disabled": "Devre dışı",
        "from": "Şundan itibaren etkin",
        "to": "Şuna kadar etkin",
        "timezone": "Zamanlama saati",
        "scheduledRange": "Zamanlanmış {{start}}-{{end}}",
        "overnightHelp": "Gece aralıkları desteklenir. Örneğin 22:00 ile 06:00 arası, seçilen gün başlar ve ertesi sabaha kadar sürer."
      },
      "zonePicker": {
        "title": "Bölgeleri seç",
        "subtitle": "Bölge kuralları, seçilen her bölgeye şu anda atanmış sensörleri otomatik olarak kapsar.",
        "sensorCount": "{{count}} sensör",
        "sensorCount_one": "{{count}} sensör",
        "emptyWarning": "Bu bölgeye atanmış sensör yok.",
        "emptyBadge": "Boş bölge"
      },
      "preview": {
        "willNotify": "Bildirilecek:"
      },
      "empty": {
        "noSensors": "Keşfedilen sensör yok",
        "noRulesTitle": "Henüz Sensör Uyarısı kuralı yok",
        "noRulesBody": "Hareket, kapı, sızıntı, duman, pil, kurcalama veya kullanılamayan sensörler için uyarılar oluşturun. Sensör Uyarıları alarm devre dışıyken bile bildirim gönderir.",
        "noRules": "Yapılandırılmış Home Assistant binary sensor uyarı kuralı yok. Alarm devre dışıyken bile seçilen sensörlerden bildirim almak için bir kural ekleyin.",
        "noActiveAlerts": "Son Sensör Uyarısı yok.",
        "noRecentAlertsTitle": "Son Sensör Uyarısı yok.",
        "noRecentAlertsBody": "Bir Sensör Uyarısı kuralı tetiklendiğinde kural, sensör, önem düzeyi, hedef ve zamanla birlikte burada görünür."
      },
      "status": {
        "active": "etkin",
        "critical": "kritik",
        "acknowledged": "kabul edildi"
      },
      "validation": {
        "ruleNameRequired": "Kural adı gerekli",
        "selectSensor": "En az bir sensör seçin",
        "selectZone": "En az bir bölge seçin",
        "selectEventType": "En az bir olay türü seçin",
        "selectTarget": "En az bir bildirim hedefi seçin",
        "invalidSchedule": "Zamanlama saat aralığını düzeltin.",
        "invalidCooldown": "0 ile 86400 saniye arasında bir bekleme süresi girin."
      },
      "description": "Alarm devre dışıyken bile seçilen sensörlerden bildirim gönderin.",
      "saved": "Sensör uyarısı kaydedildi.",
      "alertSent": "Test uyarısı gönderildi.",
      "confirmDelete": "Bu sensör uyarısı kuralı silinsin mi?",
      "sections": {
        "managed": "Yönetilen sensörler",
        "binary": "Home Assistant binary sensor'ları"
      },
      "sources": {
        "managed": "Yönetilen sensörler",
        "managedShort": "Yönetilen",
        "binary": "Home Assistant binary sensor'ları",
        "binaryShort": "HA ikili",
        "zone": "Bölgeler",
        "zoneShort": "Bölge"
      },
      "cooldowns": {
        "none": "Bekleme yok"
      },
      "alertOnly": {
        "label": "Yalnızca uyarı modu",
        "badge": "Yalnızca uyarı",
        "help": "Seçilen yönetilen sensörleri tetiklemeyen, yalnızca uyarı bölgesine taşıyın. Sensör Uyarısı bildirimleri gönderebilir ama o bölgeden ana alarmı tetiklemez.",
        "zoneName": "Yalnızca uyarı sensörleri",
        "unassignWhenUnchecked": "İşareti kaldırıldığında RUBISE, seçilen yönetilen sensörleri yalnızca uyarı bölgesinden çıkarıp atanmamış bırakabilir.",
        "confirmTitle": "Sensörler yalnızca uyarıya taşınsın mı?",
        "confirmMessage": "Seçilen bazı sensörler alarm bölgelerine atanmış. Bunları yalnızca uyarıya taşımak, onları bu bölgelerden çıkarır.",
        "confirmMove": "Yalnızca uyarıya taşı",
        "secondaryHelp": "Bunu, alarm tetikleyicisi yapmadan izlemek istediğiniz sensörler için kullanın."
      },
      "settings": {
        "description": "Bu varsayılanlar, yeni Sensör Uyarısı kuralları kendi hedeflerini, önem düzeyini veya bekleme süresini belirtmediğinde kullanılır. Zamanlamalar otomatik olarak Home Assistant saatini kullanır. Ana alarmı etkilemez.",
        "defaultGroupHelp": "Yeni bir Sensör Uyarısı kuralı kendi bildirim hedefini seçmediğinde kullanılır.",
        "defaultSeverity": "Varsayılan önem düzeyi",
        "defaultSeverityHelp": "Yeni veya belirtilmemiş Sensör Uyarısı kuralları tarafından kullanılır. Önem düzeyi, mevcut bildirim motorunun uyarıyı nasıl ileteceğini denetler.",
        "defaultCooldown": "Varsayılan uyarılar arası bekleme",
        "defaultCooldownHelp": "Aynı kural ve sensörün yeniden bildirim yapabilmesi için ne kadar beklemesi gerektiği.",
        "scheduleTimezoneHelp": "22:00 ile 06:00 gibi gece aralıkları dahil zamanlanmış Sensör Uyarısı pencereleri için kullanılır.",
        "fireEventsHelp": "Bir Sensör Uyarısı tetiklendiğinde rubise_home_alarm_sensor_alert olayını da yayınlayın. Bu yalnızca Home Assistant otomasyonları ve günlük kaydı içindir; alarmı tetiklemez. Bir kurala bağlı Alarm Tepkileri, bu açık olsun olmasın çalışır."
      },
      "sourceDescriptions": {
        "managed": "Alarm sistemi tarafından yönetilen RUBISE sensörleri. Kapılar, hareket sensörleri, RF Bridge sensörleri ve diğer yapılandırılmış alarm sensörleri için en iyisi.",
        "zone": "Seçilen bölgelere atanmış tüm yönetilen sensörleri izleyin. Bölgeye sonradan eklenen sensörler otomatik olarak dahil edilir.",
        "binary": "Duman, gaz, sızıntı, kapı, hareket, titreşim veya doluluk sensörleri gibi Home Assistant güvenlik veya varlık sensörleri."
      },
      "selection": {
        "managedHelp": "İzlenecek bir veya daha fazla RUBISE yönetilen sensörünü seçin.",
        "zoneHelp": "Bir veya daha fazla bölge seçin. Kural, bu bölgelere şu anda atanmış sensörleri izler.",
        "zonesHelp": "Bir veya daha fazla bölge seçin. Kural, bu bölgelere şu anda atanmış sensörleri izler.",
        "binaryHelp": "İzlenecek bir veya daha fazla Home Assistant binary sensor'ı seçin.",
        "missingSaved": "Dikkat gerektiren kayıtlı sensörler",
        "missingSavedHelp": "Bu kayıtlı sensör geçerli aday kataloğunda artık yok. Başvuruyu kaldırmak için işaretini kaldırın."
      },
      "scheduleDescriptions": {
        "always": "Bu kural her zaman bildirim gönderebilir.",
        "scheduled": "Bu kural yalnızca seçilen zaman pencerelerinde bildirim gönderir.",
        "disabled": "Kural kayıtlıdır ama yeniden etkinleştirilene kadar bildirim göndermez."
      },
      "errors": {
        "invalid_source": "Bu kuralın neyi izleyeceğini seçin.",
        "notification_target_required": "Bir bildirim hedefi seçin.",
        "unknown_notification_groups": "Seçilen bildirim gruplarından biri artık yok.",
        "unknown_notification_devices": "Seçilen bildirim cihazlarından biri artık yok.",
        "invalid_severity": "Geçerli bir önem düzeyi seçin.",
        "invalid_sensor_alert_severity": "Geçerli bir varsayılan önem düzeyi seçin.",
        "invalid_schedule_mode": "Geçerli bir zamanlama modu seçin.",
        "invalid_schedule_window": "Zamanlama saat aralığını düzeltin.",
        "scheduled_windows_required": "Bir zamanlama penceresi ekleyin veya Her zaman etkin'i seçin.",
        "invalid_schedule_time": "Geçerli SS:DD zamanlama saatleri kullanın.",
        "invalid_schedule_day": "Geçerli zamanlama günleri seçin.",
        "invalid_cooldown": "0 ile 86400 saniye arasında bir bekleme süresi girin.",
        "zones_required": "En az bir bölge seçin.",
        "sensors_required": "En az bir sensör seçin.",
        "entities_required": "En az bir Home Assistant binary sensor'ı seçin.",
        "only_binary_sensor_supported": "Burada yalnızca Home Assistant binary_sensor varlıkları kullanılabilir.",
        "unknown_managed_sensors": "Seçilen yönetilen sensörlerden biri artık yok.",
        "rule_not_found": "Bu Sensör Uyarısı kuralı bulunamadı.",
        "duplicate_rule_id": "Bu kimlikle bir Sensör Uyarısı kuralı zaten var.",
        "no_enabled_notification_targets": "Seçilen hiçbir bildirim hedefi şu anda etkin ve hazır değil.",
        "notification_delivery_failed": "Test, seçilen hiçbir bildirim hedefine iletilemedi.",
        "unknown_notification_users": "Seçilen kişilerden biri artık mevcut değil."
      },
      "badges": {
        "info": "Bilgi",
        "warning": "Dikkat",
        "critical": "Kritik",
        "emergency": "Acil durum"
      },
      "recent": {
        "clear": "Son uyarıları temizle",
        "clearConfirmTitle": "Son uyarılar temizlensin mi?",
        "clearConfirmBody": "Son uyarılar akışı temizlensin mi? Bu yalnızca Sensör Uyarıları akışını temizler. Alarm geçmişini veya uyarı kurallarını silmez.",
        "clearSuccess": "Son uyarılar temizlendi.",
        "retentionTitle": "Son uyarılar akışı",
        "retentionDescription": "Son uyarılar, Sensör Uyarısı tetiklemelerinin hafif bir akışıdır. Hangi kuralın yakın zamanda tetiklendiğini doğrulamaya yardımcı olur.",
        "retentionDays": "Son uyarıları şu süre sakla",
        "retentionDaysHelp": "Sensör Uyarısı akış girişlerinin saklanacağı gün sayısı. İzin verilen aralık: 1 ile 365.",
        "maxEntries": "En fazla son uyarı",
        "maxEntriesHelp": "Saklanacak en fazla Sensör Uyarısı akışı girişi sayısı. İzin verilen aralık: 10 ile 1000.",
        "notAlarmHistory": "Bu akış alarm geçmişi veya denetim günlüğü değildir.",
        "invalidSettings": "Son uyarı saklama değerlerini izin verilen aralıkta girin.",
        "timeToday": "Bugün, {{time}}",
        "timeYesterday": "Dün, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Etkin kurallar",
          "user_disabled": "Kullanıcı tarafından devre dışı bırakıldı",
          "needs_attention": "Dikkat gerekiyor / elle onarım",
          "temporarily_suspended": "Geçici olarak askıya alındı"
        },
        "badges": {
          "needsAttention": "Dikkat gerekiyor",
          "suspended": "Askıya alındı"
        },
        "openDevices": "Cihazları aç",
        "unknownDevice": "kaldırılmış veya devre dışı hedef",
        "blockedBy": "Bildirim cihazı bağımlılığı tarafından engellendi: {{devices}}",
        "descriptions": {
          "enabled": "Bu kuralların çalışması amaçlanıyor ve kaldırılmış cihaz bağımlılığı engeli yok.",
          "user_disabled": "Bu kurallar bir yönetici tarafından devre dışı bırakıldı ve asla otomatik olarak etkinleştirilmez.",
          "needs_attention": "Kurtarma artık güvenli veya mümkün değil. Kuralı etkinleştirmeden önce geçerli bir yedek hedefi gözden geçirip kaydedin.",
          "temporarily_suspended": "Bu kurallar açık ancak şu anda hiçbir şey gönderemiyor. Her birinde neyi beklediği yazar."
        },
        "noPhone": "Kimseye haber verilmez. Cihazlar bölümünde bir telefonu açın veya kuralı düzenleyip kime haber verileceğini seçin."
      },
      "alertSentCount": "Test uyarısını kabul eden hedef sayısı: {{count}}.",
      "alertSentCount_one": "Test uyarısını kabul eden hedef sayısı: {{count}}.",
      "testPartial": "Test uyarısını kabul eden hedef sayısı: {{accepted}}; başarısız olan hedef sayısı: {{failed}}.",
      "testOutcomeUnknown": "Bildirim isteği gönderimden sonra zaman aşımına uğradı ve yine de iletilmiş olabilir.",
      "testNotSent": "Test gönderilmedi. Bu kural şu anda uyarı iletemiyor. Kuralın ve Sensör Uyarılarının açık olduğunu denetleyin.",
      "testWouldNotFireNow": "Test gönderildi. Bu kuralın zamanlaması veya mod filtresi nedeniyle gerçek bir uyarı şu anda tetiklenmezdi.",
      "cameraChannels": "Bu uyarı için algılama kanalları",
      "deviceRules": {
        "help": "ESPHome alarm paneli gibi yönetilen cihazların oluşturduğu kurallar. Bunları burada veya cihazda düzenleyin.",
        "status": "Durum",
        "empty": "Henüz cihaz kuralı yok. Kendi uyarı kurallarını oluşturan yönetilen cihazlar bunları burada listeler."
      },
      "reactions": {
        "runs": "Çalıştırır: {{reactions}}"
      }
    },
    "devices": {
      "title": "Cihazlar",
      "mobileDevices": "Mobil Cihazlar",
      "manualAddedDevices": "Elle Eklenen Cihazlar",
      "customEventTargets": "Özel Olay Hedefleri",
      "alarmInputs": "Alarm Girişleri - Binary Sensor'lar",
      "alarmInputsTab": "Alarm Girişleri",
      "actionTargets": {
        "title": "Alarm Eylemleri",
        "description": "Alarm durumu değiştiğinde Tarifler'in tepki verebilmesi için ışıkları, anahtarları, düğmeleri, betikleri, sahneleri, sirenleri ve diğer denetlenebilir varlıkları bağlayın.",
        "sections": {
          "connected": "Bağlı eylem cihazları",
          "available": "Kullanılabilir eylem cihazları",
          "manual": "Elle eylem cihazı"
        },
        "actions": {
          "addAsActionDevice": "Eylem cihazı olarak ekle",
          "useInRecipes": "Tarifler'de kullan",
          "addManualActionDevice": "Elle eylem cihazı ekle"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge Binary Sensor'ları",
      "manualInput": "Elle Giriş",
      "registeredTargets": "Kayıtlı Hedefler",
      "discoveredOutputEntities": "Keşfedilen Çıkış Varlıkları",
      "eventEntities": "Olay Varlıkları",
      "managedDevices": "Yönetilen cihazlar",
      "notes": {
        "mobileDevices": "Android ve iPhone hedefleri Home Assistant mobile_app notify hizmetlerinden keşfedilir. Cihazlar veya Bildirimler'i açmak bu listeyi yeniler. Kullanılabilirlik yalnızca bilgilendirme amaçlıdır.",
        "manualNotify": "Otomatik keşfedilmeyen notify hizmetlerini ekleyin. Hizmet adını HA'da gösterildiği gibi kullanın, örneğin notify.mobile_app_phone veya mobile_app_phone.",
        "customEventTargets": "Özel olay hedefleri, telefon hedefinin seçilebildiği her yerde seçilebilir, ancak gönderim push bildirimi yerine bir Home Assistant olayı tetikler.",
        "rfBridgeBinarySensors": "Bu sensörler RF Bridge tarafından yönetilir ve otomatik olarak izlenir. Gerçek zamanlı durum değişiklikleri için varlık bağlaması eklemek üzere Giriş Olarak Bağla'yı kullanın.",
        "manualInput": "Herhangi bir HA varlığını alarm girişi olarak ekleyin - otomatik keşfedilmeyen varlıklar, sanal sensörler veya özel entegrasyonlar için yararlıdır.",
        "registeredTargets": "Bu hedefler Alarm Eylemleri ve Zamanlamalar'da kullanılabilir. Otomatik keşfedilmeyen varlıklar için özel hedefler ekleyin.",
        "discoveredOutputs": "Otomatik keşfedilen ışıklar, anahtarlar ve diğer denetlenebilir varlıklar.",
        "eventEntities": "Olay varlıkları düğmeye basma ve kapı zili çalma gibi fiziksel eylemlerde tetiklenir. Durumları her zaman bir zaman damgasıdır; herhangi bir durum değişikliği bir olayın gerçekleştiği anlamına gelir. Olayları alarm hattına yönlendirmek için aşağıda Sensör Kaynağı olarak ekleyin."
      },
      "empty": {
        "noMobileDevices": "Henüz keşfedilmiş mobil uygulama bildirim cihazı yok.",
        "noManualDevices": "Eklenmiş elle bildirim cihazı yok.",
        "noCustomEventTargets": "Eklenmiş özel olay bildirim hedefi yok.",
        "noBinarySensors": "Uyumlu binary sensor bulunamadı.",
        "noRegisteredTargets": "Henüz kayıtlı hedef yok. Aşağıda varlıkları kaydedin veya özel olanları ekleyin.",
        "noOutputEntities": "Çıkış varlığı bulunamadı.",
        "noEventEntities": "Keşifle olay varlığı bulunamadı.",
        "noConnectedEventSources": "Henüz bağlı olay kaynağı yok. Aşağıdaki listeden bir tane ekleyin."
      },
      "actions": {
        "bindAsInput": "Giriş olarak bağla",
        "scanning": "Taranıyor...",
        "refreshMobileDevices": "Bildirim hedeflerini keşfet",
        "manualNotifyDevice": "Elle notify cihazı",
        "customEventTarget": "Özel olay hedefi",
        "addAlarmInput": "Alarm girişi ekle",
        "customTarget": "Özel hedef",
        "customEvent": "Özel olay",
        "registerAsTarget": "Hedef olarak kaydet",
        "addAsSensorSource": "Sensör kaynağı olarak ekle",
        "addCustomEventEntity": "Özel olay varlığı ekle"
      },
      "labels": {
        "customEvent": "Özel olay",
        "registered": "Kayıtlı",
        "sensorSourceActive": "Sensör kaynağı etkin"
      },
      "intro": {
        "title": "Cihazları bağla",
        "body": "Home Assistant varlıklarını RUBISE Home Alarm'a bağlayın. Cihazlar, varlıkları keşfetmenize ve eklemenize yardımcı olur; uzun vadeli yönetim Sensörler, Tarifler ve Bildirimler'de yapılır."
      },
      "tabs": {
        "alarmSensors": "Alarm Sensörleri",
        "alarmActions": "Alarm Eylemleri",
        "eventSources": "Olay Kaynakları",
        "notificationDevices": "Bildirim Cihazları",
        "lifecycle": "Yaşam Döngüsü"
      },
      "alarmSensors": {
        "title": "Alarm Sensörleri",
        "description": "Alarmı tetikleyebilmeleri için kapılar, pencereler, hareket sensörleri, duman sensörleri ve sızıntı sensörleri gibi Home Assistant binary sensor'larını bağlayın.",
        "recommendedDescription": "Önerilen harici Home Assistant binary sensor'ları genellikle alarm sensörü olarak eklenecek en iyi adaylardır.",
        "rubiseEntitiesDescription": "Bu binary sensor'lar Home Assistant'ta görünürlük için RUBISE Home Alarm tarafından oluşturulur. Genellikle kaynak sistemleri üzerinden zaten bağlıdırlar ve alarm sensörü olarak yeniden eklenmeleri gerekmez.",
        "sourceManagedDescription": "Bu varlıklar, RUBISE Home Alarm'ın Sensörler, MQTT Yöneticisi veya RF Bridge sekmeleri üzerinden zaten yönetebildiği MQTT veya RF Bridge kaynaklarından gelir. Yinelenen bağlamaları önlemek için burada varsayılan olarak gizlenirler.",
        "otherDescription": "Diğer binary sensor'lar yine kullanılabilir, ancak cihaz sınıfları yaygın alarm sensörü türlerinden biri değildir. Eklemeden önce varlık durumunu denetleyin.",
        "manualDescription": "Otomatik keşfedilmediyse herhangi bir Home Assistant binary_sensor'ı alarm girişi olarak ekleyin. Varlık kimliğini Home Assistant'ta gösterildiği gibi kullanın.",
        "sections": {
          "connected": "Bağlı alarm sensörleri",
          "recommended": "Önerilen Home Assistant sensörleri",
          "rubiseEntities": "RUBISE Home Alarm varlıkları",
          "sourceManaged": "Kaynak tarafından yönetilen binary sensor'lar",
          "mqttBinary": "MQTT binary sensor'ları",
          "rfBridgeBinary": "RF Bridge binary sensor'ları",
          "other": "Diğer binary sensor'lar",
          "manual": "Elle alarm sensörü"
        },
        "empty": {
          "noConnected": "Henüz bağlı Home Assistant alarm sensörü yok.",
          "noRecommended": "Önerilen harici binary sensor bulunamadı.",
          "noOther": "Başka binary sensor bulunamadı."
        },
        "actions": {
          "addAsAlarmSensor": "Alarm sensörü olarak ekle",
          "manageInSensors": "Sensörler'de yönet",
          "viewInSensors": "Sensörler'de görüntüle",
          "alreadyRepresented": "Zaten temsil ediliyor",
          "addManualAlarmSensor": "Elle alarm sensörü ekle",
          "manageInMqttManager": "MQTT Yöneticisi'nde yönet",
          "manageInRfBridge": "RF Bridge'de yönet"
        },
        "typesHelp": "Bu türler ne anlama geliyor?"
      },
      "eventSources": {
        "title": "Olay Kaynakları",
        "description": "Olaylarının alarm sensörü etkinliğine dönüştürülebilmesi için düğmeler, kapı zilleri, uzaktan kumandalar veya tek seferlik eylemler gibi Home Assistant olay varlıklarını bağlayın.",
        "help": "Olay kaynakları normal açık/kapalı sensörler gibi davranmaz. Bir olay gerçekleştiğinde tetiklenir, ardından sonraki olayı beklemeye döner.",
        "sections": {
          "connected": "Bağlı olay kaynakları",
          "available": "Kullanılabilir olay kaynakları",
          "manual": "Elle olay kaynağı"
        },
        "actions": {
          "addEventSource": "Olay kaynağı ekle",
          "manageNormalization": "Normalleştirmeyi yönet",
          "addManualEventSource": "Elle olay kaynağı ekle"
        },
        "lastLabel": "son",
        "typesLabel": "türler"
      },
      "notificationDevices": {
        "title": "Bildirim Cihazları",
        "description": "Companion App, HTML5 tarayıcı push, notify varlığı, eski hizmet ve olay çıkışı hedeflerini yönetin.",
        "help": "Bildirim hedeflerini Home Assistant'tan keşfedin, ardından RUBISE'ta inceleyip etkinleştirin. Elle hizmetler ve olay çıkışları, keşfedilemeyen entegrasyonlar için kullanılabilir kalır.",
        "sections": {
          "mobile": "Keşfedilen bildirim hedefleri",
          "manual": "Elle bildirim hizmetleri",
          "customEvents": "Özel olay bildirim hedefleri"
        },
        "actions": {
          "configureInNotifications": "Bildirimler'de yapılandır",
          "addManualNotifyService": "Elle notify hizmeti ekle",
          "addCustomEventTarget": "Özel olay hedefi ekle",
          "removeFromRubise": "RUBISE'tan kaldır",
          "restore": "Geri yükle",
          "deletePermanently": "Kalıcı olarak sil",
          "completeSetup": "Kurulumu tamamla",
          "manage": "Yönet",
          "editEventTarget": "Olayı düzenle"
        },
        "lifecycle": {
          "removedTitle": "Kaldırılan cihazlar",
          "removedDescription": "Hariç tutulan hedefler, keşfin bunları yeniden ekleyememesi için kayıtlı kalır. Devre dışıdır ve her RUBISE yolundan ayrılmıştır.",
          "empty": "Kaldırılmış bildirim cihazı yok.",
          "removedAt": "Kaldırıldı: {{time}}",
          "stableId": "Kararlı kimlik: {{id}}",
          "notAvailable": "Kullanılamıyor",
          "feedback": {
            "removed": "Cihaz RUBISE'tan kaldırıldı ve {{count}} canlı başvuru ayrıldı. Güvenli yollar kurtarma için kaydedildi.",
            "removed_one": "Cihaz RUBISE'tan kaldırıldı ve {{count}} canlı başvuru ayrıldı. Güvenli yollar kurtarma için kaydedildi.",
            "restored": "Cihaz devre dışı olarak geri yüklendi. {{restored}} güvenli yol kurtarıldı; {{conflicts}} çakışma ve {{manual}} elle bağımlılık hâlâ incelenmeli.",
            "purged": "Cihaz yapılandırması kalıcı olarak silindi. Gönderim geçmişi kullanılabilir kalır. Ona bağlı askıdaki kurallar artık elle onarım gerektirir.",
            "restoredStillOff": "Cihaz geri yüklendi ama hâlâ kapalı, bu yüzden henüz hiçbir şey almıyor. Hazır olduğunuzda açın.",
            "turnOn": "Aç"
          },
          "dialog": {
            "title": "Bildirim cihazı RUBISE'tan kaldırılsın mı?",
            "detach": "Hedef devre dışı bırakılacak ve tüm RUBISE bildirim yollarından ayrılacak.",
            "discovery": "Keşif dışlamayı hatırlayacak ve bu hedefi yeniden eklemeyecek veya etkinleştirmeyecek.",
            "homeAssistant": "Altta yatan Home Assistant varlığı, cihazı, hizmeti veya HTML5 tarayıcı kaydı silinmez.",
            "restore": "Daha sonra geri yükleyebilirsiniz, ancak devre dışı ve yönlendirilmemiş olarak geri gelir."
          },
          "purgeDialog": {
            "title": "Bu kaldırılmış cihaz kalıcı olarak silinsin mi?",
            "warning": "Bu, RUBISE cihaz yapılandırmasını, kayıtlı tercihleri ve cihaza özgü mesaj şablonu geçersiz kılmalarını kalıcı olarak siler. Geri yüklenemez.",
            "history": "Mevcut bildirim gönderim geçmişi korunur.",
            "homeAssistant": "Altta yatan Home Assistant varlığı, cihazı, hizmeti veya HTML5 tarayıcı kaydı silinmez.",
            "suppression": "Home Assistant tarafından keşfedilen hedefler için RUBISE, keşfin cihazı yeniden oluşturamaması için yalnızca gizli bir bastırma işareti tutar."
          },
          "preview": {
            "automatic": "Bağımlılık açısından güvenli yol değişiklikleri",
            "manual": "Elle yeniden onay veya kalıcı olarak iptal edilmiş durum",
            "routeCount": "Otomatik olarak ayrılabilen veya geri yüklenebilen güvenli yol bağlaması sayısı: {{count}}.",
            "routeCount_one": "Otomatik olarak ayrılabilen veya geri yüklenebilen güvenli yol bağlaması sayısı: {{count}}.",
            "sensorAlerts": "Kullanılabilir etkin hedeflere bağlı olarak askıya alınabilecek veya sürdürülebilecek Sensör Uyarısı kuralı sayısı: {{count}}.",
            "sensorAlerts_one": "Kullanılabilir etkin hedeflere bağlı olarak askıya alınabilecek veya sürdürülebilecek Sensör Uyarısı kuralı sayısı: {{count}}.",
            "conflicts": "Sahipleri düzenlendiği veya silindiği için otomatik olarak geri yüklenemeyen yol sayısı: {{count}}.",
            "conflicts_one": "Sahibi düzenlendiği veya silindiği için otomatik olarak geri yüklenemeyen yol sayısı: {{count}}."
          },
          "restoreDialog": {
            "title": "Bu bildirim cihazı RUBISE'a geri yüklensin mi?",
            "manual": "Güvenilir PIN'siz yetki, Hızlı Kurma yetkisi ve iptal edilmiş çalışma zamanı eylemleri asla otomatik olarak geri yüklenmez.",
            "disabled": "Cihaz devre dışı olarak geri gelir. Yollar kurtarılabilir, ancak bir yönetici cihazı etkinleştirene kadar gönderim sürmez."
          }
        },
        "html5": {
          "status": {
            "available": "Kullanılabilir",
            "entityMissing": "Varlık eksik",
            "disabled": "Devre dışı",
            "unknown": "Durum bilinmiyor",
            "subscriptionExpired": "Aboneliğin süresi doldu",
            "registrationRemoved": "Kayıt kaldırıldı",
            "replacementAvailable": "Yedek kullanılabilir",
            "temporarilyUnavailable": "Geçici olarak kullanılamıyor",
            "pendingReload": "Yeniden yükleme sürüyor"
          },
          "actions": {
            "sendTest": "Test gönder",
            "repair": "Onar",
            "recheck": "Yeniden denetle",
            "addTarget": "Hedef ekle",
            "useReplacement": "Değişikliği kullan",
            "reload": "Entegrasyonu yeniden yükle",
            "registrationReady": "Bu tarayıcıyı kaydettim"
          },
          "candidates": {
            "available": "Eklenebilir",
            "title": "Yeni tarayıcı kayıtları",
            "description": "Bu HTML5 uç noktaları Home Assistant'ta görünür ama RUBISE'ta yapılandırılmamış. Birini eklemeden önce tarayıcı adını inceleyin; RUBISE sahipliği asla ada göre tahmin etmez."
          },
          "repair": {
            "manualPath": "Elle yol: {{path}}.",
            "chooseReplacement": "Bir değiştirme seçin",
            "title": "Tarayıcı push hedefini onar",
            "endpoint": "Yeni keşfedilen HTML5 uç noktası",
            "stepRegister": "Bildirimlere izin verin ve HTML5 tarayıcı push'unu yeniden kaydedin.",
            "stepOpen": "Home Assistant'ı bildirimleri alması gereken tarayıcıda açın.",
            "stepRecheck": "Buraya dönün ve Yeniden denetle'yi seçin. Yeni bir uç nokta görünürse aşağıdaki kayıtlı uç noktayı değiştirin.",
            "preserveReferences": "Değiştirme yalnızca Home Assistant uç noktasını değiştirir. Kararlı RUBISE hedef kimliği ve tüm mevcut başvurular korunur.",
            "stepsTitle": "Kurtarma adımları"
          },
          "lastFailure": "Son gönderim hatası: {{time}}",
          "feedback": {
            "rechecked": "Çalışma zamanı durumu yeniden denetlendi.",
            "reloaded": "HTML5 Push Bildirimleri yeniden yüklendi ve çalışma zamanı durumu yeniden denetlendi.",
            "reloadUnavailable": "Otomatik yeniden yükleme kullanılamadı. {{path}} yolunu açın, yeniden yükleyin, ardından yeniden denetleyin.",
            "testAccepted": "Home Assistant test isteğini kabul etti. Bu, tarayıcının onu görüntülediğini kanıtlamaz.",
            "testConfirmed": "Tarayıcı, test bildiriminin alındığını doğruladı.",
            "testUnconfirmed": "Home Assistant'ın push sağlayıcısı testi kabul etti, ancak RUBISE 3 saniye içinde tarayıcıdan onay almadı. Tarayıcı ve işletim sistemi bildirim izinlerini, site verilerini ve hizmet çalışanını, ayrıca ters proxy HTTPS ve WebSocket işlemlerini denetleyin.",
            "registrationReady": "Tarayıcı kaydı not edildi. HTML5 Push Bildirimleri'ni yeniden yükleyin, ardından yeni uç noktayı yeniden denetleyin.",
            "replaced": "Değiştirme kaydedildi. Mevcut gruplar, kurallar ve şablonlar hâlâ aynı RUBISE hedefine başvuruyor."
          },
          "reason": {
            "available": "Home Assistant şu anda bu tarayıcı push hedefini sunuyor.",
            "entityMissing": "Kayıtlı Home Assistant bildirim varlığı şu anda yüklü değil.",
            "registrationRemoved": "Önceki tarayıcı kaydı artık Home Assistant'ta yok.",
            "disabled": "Bu bildirim varlığı Home Assistant'ın varlık kayıt defterinde devre dışı.",
            "unknown": "RUBISE bu hedefin geçerli çalışma zamanı durumunu belirleyemedi.",
            "pendingReload": "RUBISE, Home Assistant'tan HTML5 Push Bildirimleri'ni yeniden yüklemesini istedi ve uzlaşmayı bekliyor.",
            "temporarilyUnavailable": "Kayıtlı hedef geçici olarak kullanılamıyor. Yapılandırması ve başvuruları korunuyor.",
            "replacementAvailable": "Yeni, yapılandırılmamış bir tarayıcı kaydı kullanılabilir. Kayıtlı uç noktayı değiştirmeden önce inceleyin.",
            "subscriptionExpired": "Tarayıcı aboneliği bir gönderimi süresi dolmuş olarak reddetti. Tarayıcı push'unu yeniden kaydedin, ardından bu hedefi yeni uç noktayla değiştirin."
          },
          "manualPath": "Ayarlar > Cihazlar ve hizmetler > HTML5 Push Bildirimleri"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Kişisel",
            "notification_only": "Yalnızca Bildirim",
            "shared_alarm_interface": "Alarm Paneli"
          },
          "configured": "yapılandırıldı",
          "notConfigured": "yapılandırılmadı",
          "summary": "{{profile}} · güvenli eylemler: {{status}}",
          "configure": "Kimlik Bilgisi Yöneticisi'nde yapılandır"
        },
        "setup": {
          "assignedUser": "Atanan RUBISE kullanıcısı",
          "usageProfile": "Cihaz kullanım profili",
          "pinFallback": "RUBISE PIN yedeğine izin ver",
          "testSeverity": "Test önem düzeyi",
          "sendTest": "Test gönder",
          "browserPush": "Tarayıcı push",
          "unassigned": "Atanmamış",
          "total": "Toplam hedef",
          "delivery": "Bu cihazda RUBISE uyarılarını al",
          "companionDevices": "Companion App cihazları",
          "testTitle": "Bildirim hedefini test et",
          "otherServices": "Diğer bildirim hizmetleri",
          "companionSecurity": "Kişisel Companion güvenliği",
          "secureApproval": "Güvenli cihaz onayına izin ver",
          "title": "Bildirim hedefini yapılandır",
          "noBrowserPush": "Yapılandırılmış tarayıcı push hedefi yok.",
          "deliveryHelp": "Etkinleştirildiğinde RUBISE bu cihaza alarm ve sistem mesajları gönderir. Kapatmak, kurulumunu silmeden uyarıları duraklatır.",
          "securityHelp": "Korumalı eylem onayı güvenliğe duyarlıdır ve yönetici ile Yapılandırma Kilidi denetimleriyle Kimlik Bilgisi Yöneticisi üzerinden hemen kaydedilir.",
          "effectiveMode": "Etkin mod",
          "addTarget": "Hedef ekle",
          "transport": "Aktarım",
          "useDeviceDefault": "Cihaz varsayılanını kullan",
          "readiness": "Kurulum hazırlığı",
          "overrideApplied": "Ses düzeyi geçersiz kılma uygulandı",
          "receipt": "Teslim durumu",
          "testConfirmed": "Hedef, test bildiriminin alındığını doğruladı.",
          "testAccepted": "Home Assistant testi kabul etti. Görüntülendiğini doğrulamak için hedefi denetleyin.",
          "testKind": "Test türü",
          "testActionable": "Eylem düğmeleri",
          "testPlain": "Düz bildirim",
          "testPlainHelp": "Temel gönderimi eylem düğmeleri olmadan test eder.",
          "testActionableHelp": "Zararsız bir RUBISE'ı Aç düğmesi gönderir. Hiçbir şeyi kurmaz, devre dışı bırakmaz, kabul etmez veya çözmez.",
          "testUnconfirmed": "Home Assistant gönderme isteğini tamamladı, ancak RUBISE cihazdan onay almadı. Companion App bildirim kaydını, izinleri ve push tanılamasını denetleyin.",
          "essentials": "Temel bilgiler",
          "appRegistration": "Uygulama kaydı",
          "appRegistrationHelp": "Kurduğunuz telefonda gösterilen bekleyen RUBISE App kaydını seçin.",
          "selectAppRegistration": "Bir uygulama kaydı seçin",
          "appRegistrationRequired": "Bu bildirim hedefi için bekleyen RUBISE App kaydını seçin.",
          "saveAndVerify": "Kaydet ve doğrula",
          "appTitle": "RUBISE App'i kur",
          "savingAndVerifying": "Kaydediliyor ve doğrulanıyor…",
          "advancedSecurity": "Korumalı eylem ilkesi",
          "readinessNotChecked": "Bu cihazı denetlemek için kaydedin ve doğrulayın.",
          "saveFailed": "Companion App kurulumu kaydedilemedi.",
          "verifiedReady": "Kurulum kaydedildi ve bu cihaz hazır.",
          "advanced": "Gelişmiş bildirim ve güvenlik ayarları",
          "verifiedAttention": "Kurulum kaydedildi, ancak bir veya daha fazla hazırlık denetimi dikkat gerektiriyor.",
          "userRequired": "Kişisel veya Paylaşılan alarm arayüzü profilleri için atanmış bir RUBISE kullanıcısı seçin.",
          "deliveryReadinessHelp": "Doğrulama, gönderimi ve seçilen kullanım profilinin gereksinimlerini denetler.",
          "readinessHelp": "Bu kişisel cihazın korumalı alarm eylemlerini güvenle onaylayabilmesi için her denetimin geçmesi gerekir.",
          "savedVerificationFailed": "Kurulum kaydedildi, ancak hazırlık denetlenemedi. Bağlantıyı denetleyip doğrulamayı yeniden deneyin.",
          "partialSave": "Companion güvenliği kaydedildi, ancak bildirim ayarları kaydedilmedi. Kaydedilen güvenlik durumu yenilendi; hatayı inceleyip yeniden kaydedin.",
          "reviewStep": "İnceleme",
          "previous": "Geri",
          "next": "İleri",
          "identityStep": "Kimlik",
          "alertsStep": "Uyarılar ve güvenlik",
          "progressLabel": "Cihaz kurulum ilerlemesi",
          "staleConflict": "Bu kurulum siz düzenlerken başka bir yerde değişti. Taslağınız korundu. Yeniden kaydetmeden önce bu alanları inceleyin: {{fields}}"
        },
        "status": {
          "ready": "Hazır",
          "setupRequired": "Kurulum gerekli",
          "needsAttention": "Dikkat gerekiyor"
        },
        "summary": {
          "user": "Kullanıcı: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Gönderim: {{status}}",
          "secureActions": "Güvenli eylemler: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Uygulama kayıtları",
          "description": "Bu Home Assistant örneğine bağlanmış RUBISE App kurulumlarını yönetin. Kayıt yetkisi, bildirim hedefi gönderiminden ayrıdır.",
          "status": {
            "pending": "Kurulum bekleniyor",
            "active": "Etkin",
            "signed_out": "Oturumu kapalı",
            "disabled": "Devre dışı",
            "revoked": "İptal edildi"
          },
          "select": "{{name}} öğesini seç",
          "reportedName": "Bildirilen cihaz adı: {{name}}",
          "platformVersion": "{{platform}} · uygulama {{version}}",
          "lastSeen": "Son görülme: {{time}}",
          "stableId": "Kayıt kimliği: {{id}}",
          "assignedUser": "Atanan kullanıcı: {{user}}",
          "linkedTarget": "Bildirim hedefi: {{target}}",
          "notLinked": "Bağlı değil",
          "revokedAt": "İptal edildi: {{time}}",
          "manageTarget": "Hedefi yönet",
          "rename": "Yeniden adlandır",
          "enable": "Yeniden etkinleştir",
          "disable": "Devre dışı bırak",
          "revoke": "İptal et",
          "selected": "Seçilen bekleyen kayıt: {{count}}",
          "selected_one": "Seçilen bekleyen kayıt: {{count}}",
          "revokeSelected": "Seçilenleri iptal et",
          "empty": "Henüz bağlanmış RUBISE App kaydı yok.",
          "revokedTitle": "Gelişmiş · Kayıt geçmişi",
          "revokedDescription": "İptal edilen kayıtlar birincil cihaz listesinden gizlenir ve yapılandırılmış saklama süresinden sonra otomatik olarak temizlenir.",
          "noRevoked": "İptal edilmiş kayıt yok.",
          "feedback": {
            "set_alias": "Kayıt adı kaydedildi.",
            "disable": "{{count}} kayıt devre dışı bırakıldı.",
            "disable_one": "{{count}} kayıt devre dışı bırakıldı.",
            "enable": "{{count}} kayıt yeniden etkinleştirildi.",
            "enable_one": "{{count}} kayıt yeniden etkinleştirildi.",
            "revoke": "{{count}} kayıt iptal edildi ve RUBISE ile bağlantısı kesildi.",
            "revoke_one": "{{count}} kayıt iptal edildi ve RUBISE ile bağlantısı kesildi.",
            "reject_takeover": "Hesap değişikliği isteği reddedildi.",
            "approve_takeover": "Hesap değişikliği onaylandı. Cihaz kurulumu yeniden tamamlamalıdır.",
            "deny_role_request": "Rol isteği reddedildi. Mevcut onaylı rol değişmedi.",
            "approve_targetless_panel": "Alarm Paneli onaylandı. Bildirim gönderimi bağlantısız kalır.",
            "sos_button_on": "Bu telefonda SOS düğmesi açıldı.",
            "sos_button_off": "Bu telefonda SOS düğmesi kapatıldı."
          },
          "manageFailed": "Uygulama kaydı değişikliği kaydedilemedi.",
          "noTarget": "RUBISE bu uygulama kaydı için henüz bir kurulum hedefi oluşturamadı. Uygulamayı bağlı tutun, ardından Kurulumu tamamla'yı yeniden deneyin.",
          "renameTitle": "Uygulama kaydını yeniden adlandır",
          "selectTargetTitle": "Bildirim hedefini seçin",
          "revokeTitle": "{{count}} uygulama kaydı iptal edilsin mi?",
          "revokeTitle_one": "{{count}} uygulama kaydı iptal edilsin mi?",
          "alias": "Yönetici takma adı",
          "aliasHelp": "Bu ad yalnızca RUBISE'ta saklanır ve uygulama yeniden bağlandığında üzerine yazılmaz. Bildirilen cihaz adını kullanmak için boş bırakın.",
          "selectTargetHelp": "{{name}} için Home Assistant bildirim hedefini seçin.",
          "notificationTarget": "Bildirim hedefi",
          "revokeWarning": "İptal geri alınamaz. Seçilen kayıtlar için RUBISE erişimi, kayıtlı anahtarlar, atamalar ve bekleyen güvenli onaylar kaldırılır.",
          "haRegistrationRemains": "RUBISE ayrıca bu telefonun cihazını ve sensörlerini Home Assistant'tan kaldırır. Home Assistant Companion cihazları etkilenmez.",
          "confirmRevoke": "Kaydı iptal et",
          "ready": "Hazır",
          "setupRequired": "Kurulum gerekli",
          "offline": "Çevrimdışı",
          "needsAttention": "Dikkat gerekiyor",
          "advancedDiagnostics": "Gelişmiş tanılama",
          "saveRetention": "Saklama ayarlarını kaydet",
          "haCleanup": "Home Assistant uygulama cihazlarını temizle",
          "haCleanupHelp": "Eski veya değiştirilmiş RUBISE uygulama oturumlarının Home Assistant'ta bıraktığı cihazları ve sensörleri kaldırır. Home Assistant Companion cihazlarına asla dokunulmaz.",
          "haCleanupConfirm": "Home Assistant'tan {count} eski RUBISE uygulama cihazı kaldırılsın mı? {names}",
          "haCleanupNone": "Home Assistant'ta eski RUBISE uygulama cihazı yok.",
          "haCleanupDone": "Home Assistant'tan {count} eski RUBISE uygulama cihazı kaldırıldı.",
          "signedOut": "Oturumu kapalı",
          "revocationReason": "Neden: {{reason}}",
          "rejectTakeover": "İsteği reddet",
          "historyPage": "Sayfa {{page}} / {{pages}}",
          "notificationReady": "RUBISE uyarıları hazır",
          "registrationHistory": "Kayıt geçmişi",
          "notificationPaused": "RUBISE uyarıları duraklatıldı",
          "approveTakeover": "Hesap değişikliğini onayla",
          "rejectTakeoverTitle": "Bu hesap değişikliği reddedilsin mi?",
          "lastTrustedActivity": "Son güvenilir etkinlik: {{time}}",
          "approveTakeoverTitle": "Bu hesap değişikliği onaylansın mı?",
          "revokedRetention": "İptal edilen kayıt saklama süresi (gün)",
          "inactiveExpiry": "Etkin olmayan kayıt sona erme süresi (gün)",
          "rejectTakeoverWarning": "İstekte bulunan hesap hiçbir yetki almaz. Geçerli kayıt ve atama değişmeden kalır.",
          "retentionConfirm": "{{count}} kayıt zaten {{days}} günlük etkin olmama süresini aştı ve hemen iptal edilecek. Bu daha kısa sona erme süresi uygulansın mı?",
          "retentionConfirm_one": "{{count}} kayıt zaten {{days}} günlük etkin olmama süresini aştı ve hemen iptal edilecek. Bu daha kısa sona erme süresi uygulansın mı?",
          "retentionHelp": "Bekleyen, etkin ve oturumu kapalı cihazlar 1–365 gün etkin olmadığında iptal edilir. Devre dışı cihazlar muaftır. İptal edilen ayrıntılar 7–365 gün saklanır.",
          "approveTakeoverWarning": "Önceki atama ve her işletim cihazı anahtarı kaldırılacak. Yeni Home Assistant hesabı, herhangi bir RUBISE yetkisi almadan önce kurulumu tamamlamalıdır.",
          "orphanedTransport": "Değiştirilen Home Assistant mobil uygulama aktarımı otomatik olarak silinemedi. RUBISE yetkisi yok; bakım sırasında eski Home Assistant cihaz girişini kaldırın.",
          "takeoverPending": "Farklı bir Home Assistant kullanıcısından yeniden bağlanma bu cihaz tarafından {{time}} tarihinde doğrulandı. Hiçbir yetki aktarılmadı. Hesabı inceleyin ve değişiklik beklenmiyorsa bu kaydı iptal edin.",
          "denyRoleRequest": "Rol isteğini reddet",
          "effectiveRole": "Onaylanan rol: {{role}}",
          "approveWithoutNotifications": "Bildirimler olmadan onayla",
          "roleRequestPending": "İstenen rol: {{role}}. Cihaz kurulumunda bu istek çözülene kadar alarm denetimleri duraklatılır.",
          "denyRoleConfirm": "{{role}} isteği reddedilsin mi? Geçerli onaylı rol ve cihaz kaydı korunur.",
          "disabled": "Devre dışı",
          "manageRegistration": "Kaydı yönet",
          "sosButton": {
            "title": "SOS düğmesi",
            "confirm": "Bu telefon bir SOS düğmesi gösterir. Basılı tutmak bir acil durum başlatır. PIN gerekmez.",
            "limit": "Bu sürümde yalnızca kişisel telefonlar.",
            "hiddenUntilOn": "SOS açılana kadar düğme gizli kalır."
          },
          "notifyNameConflict": "Bu RUBISE kaydı ve aynı telefondaki başka bir uygulama (genellikle Home Assistant Companion), {{service}} Home Assistant notify adını paylaşıyor. Bunu kullanan otomasyonlar yanlış uygulamaya ulaşabilir. RUBISE uygulaması artık yüklü değilse bu kaydı iptal edin veya RUBISE uygulamasını açarak kendi adı altında kaydolmasını sağlayın.",
          "replacedTargetOff": "Bu telefon, {{name}} cihazından bildirimleri devralmıştı ve o cihaz hâlâ hiçbir uyarı almıyor.",
          "bringBackReplaced": "{{name}} cihazını geri getir"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Cihaz etkin",
            "help": "RUBISE'tan kaldırıldıysa bu cihazı geri yükleyin."
          },
          "target_available": {
            "label": "Home Assistant uygulamaya ulaşabiliyor",
            "help": "Uygulamayı açın ve Home Assistant bildirim kaydını ve izinlerini denetleyin."
          },
          "user_assigned": {
            "label": "Bir RUBISE kullanıcısı atanmış",
            "help": "Bu cihazın sahibi olan veya kullanan kişiyi seçin."
          },
          "personal_profile": {
            "label": "Kişisel profil seçili",
            "help": "Güvenli cihaz onayı için Kişisel profil gerekir."
          },
          "target_enabled": {
            "label": "RUBISE uyarıları etkin",
            "help": "Bu cihazda RUBISE uyarılarını al seçeneğini açın, ardından yeniden kaydedin."
          },
          "secure_action_enabled": {
            "label": "Güvenli cihaz onayı etkin",
            "help": "Korumalı alarm eylemleri için güvenli cihaz onayını etkinleştirin."
          },
          "capability_supported": {
            "label": "Kimliği doğrulanmış eylemler destekleniyor",
            "help": "Home Assistant'ın kimliği doğrulanmış eylem desteğini bildirmesi için RUBISE uygulamasını güncelleyin veya yeniden kaydedin."
          },
          "restore_reconciled": {
            "label": "Geri yüklenen güvenlik durumu uzlaştırıldı",
            "help": "Bir yedeği geri yükledikten sonra cihaz atamasını inceleyip kaydedin."
          },
          "user_access": {
            "label": "Atanan kullanıcının şu anda erişimi var",
            "help": "Kullanıcının erişim zamanlamasını ve izinlerini inceleyin."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Kapı / geçit",
          "description": "Bir kapı, geçit veya benzer kontak sensörünün açık mı kapalı mı olduğunu bildirir. Genellikle açıldığında alarmı tetikler."
        },
        "window": {
          "label": "Pencere",
          "description": "Bir pencere kontak sensörünün açık mı kapalı mı olduğunu bildirir. Genellikle açıldığında alarmı tetikler."
        },
        "opening": {
          "label": "Açıklık",
          "description": "Bir kapı, pencere, kapak veya benzer açıklığın açık mı kapalı mı olduğunu bildirir."
        },
        "motion": {
          "label": "Hareket",
          "description": "Hareketi bildirir. Genellikle hareket etkin olduğunda alarmı tetikler."
        },
        "occupancy": {
          "label": "Doluluk",
          "description": "Varlığı veya doluluğu bildirir. Genellikle varlık etkin olduğunda alarmı tetikler."
        },
        "vibration": {
          "label": "Titreşim",
          "description": "Korunan bir nesnede sarsıntı, kurcalama, darbe veya hareketi bildirir."
        },
        "smoke": {
          "label": "Duman",
          "description": "Duman algılamayı bildirir. Genellikle güvenlik uyarıları ve acil bildirimler için kullanılır."
        },
        "moisture": {
          "label": "Nem / su sızıntısı",
          "description": "Su veya nem algılamayı bildirir. Genellikle güvenlik uyarıları veya otomasyon tepkileri için kullanılır."
        },
        "gas": {
          "label": "Gaz",
          "description": "Tehlikeli gaz algılamayı bildirir. Genellikle güvenlik uyarıları ve acil bildirimler için kullanılır."
        },
        "carbonMonoxide": {
          "label": "Karbon monoksit",
          "description": "Karbon monoksit algılamayı bildirir. Genellikle güvenlik uyarıları ve acil bildirimler için kullanılır."
        },
        "tamper": {
          "label": "Kurcalama",
          "description": "Bir sensörün veya cihazın açılmış, taşınmış ya da kurcalanmış olabileceğini bildirir."
        },
        "battery": {
          "label": "Pil",
          "description": "Düşük pil durumunu bildirir. Genellikle bakım bildirimleri için yararlıdır, izinsiz giriş alarmı tetikleyicisi olarak değil."
        },
        "unknown": {
          "label": "Bilinmiyor",
          "description": "Varlık tanınan bir cihaz sınıfı sunmuyor. Yine de elle ekleyebilirsiniz, ancak hangi durumun etkin sayılacağını doğrulayın."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Işık",
          "description": "Açılıp kapatılabilir ve parlaklık, renk veya efektleri destekleyebilir."
        },
        "switch": {
          "label": "Anahtar",
          "description": "Siren rölesi, priz veya güç anahtarı gibi basit açma/kapama cihazı."
        },
        "button": {
          "label": "Düğme",
          "description": "Yeniden başlatma, darbe, test veya tetikleme gibi anlık eylem. Düğmeler açık veya kapalı kalmaz."
        },
        "script": {
          "label": "Betik",
          "description": "Bir Home Assistant betiğini çalıştırır. Karmaşık alarm tepkileri için yararlıdır."
        },
        "scene": {
          "label": "Sahne",
          "description": "Kayıtlı bir Home Assistant sahnesini etkinleştirir."
        },
        "siren": {
          "label": "Siren",
          "description": "Varsa bir siren varlığını denetler. Alarmla tetiklenen tepkiler için yararlıdır."
        },
        "select": {
          "label": "Seçim",
          "description": "Seçilebilir seçenekleri olan gelişmiş denetlenebilir varlık. Yalnızca cihazın davranışını anlıyorsanız kullanın."
        },
        "number": {
          "label": "Sayı",
          "description": "Sayısal değerleri olan gelişmiş denetlenebilir varlık. Yalnızca cihazın davranışını anlıyorsanız kullanın."
        }
      },
      "badges": {
        "connected": "Bağlı",
        "available": "Kullanılabilir",
        "unavailable": "Kullanılamıyor",
        "unknown": "Bilinmiyor",
        "rubiseEntity": "RUBISE varlığı",
        "sourceManaged": "Kaynak tarafından yönetilen",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Entegre RF Bridge",
        "externalRfBridge": "Harici RF Bridge",
        "autoDiscovered": "Otomatik"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensor'ları"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Entegre RF Bridge'in sunduğu binary sensor'lar. Yalnızca RF Bridge binary sensor sunumu etkinse gösterilir."
      },
      "sourceManaged": {
        "title": "Kaynak tarafından yönetilen binary sensor'lar",
        "description": "Bu varlıklar, MQTT veya RF Bridge gibi RUBISE Home Alarm kaynakları tarafından oluşturulur veya yönetilir. Yinelenen bağlamaları önlemek için burada varsayılan olarak gizlenirler.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Harici RF Bridge",
          "haEntity": "HA varlığı",
          "rubiseInternal": "RUBISE",
          "unknown": "Bilinmiyor"
        },
        "actions": {
          "manageMqtt": "MQTT Yöneticisi'nde yönet",
          "manageRfBridge": "RF Bridge'de yönet",
          "manageSensors": "Sensörler'de yönet",
          "internalSource": "Dahili kaynak",
          "unknownSource": "Bilinmeyen kaynak"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Bu kaldırılmış varlık RUBISE'tan kalıcı olarak silinsin mi?",
        "homeAssistantUnchanged": "Altta yatan Home Assistant varlığı veya cihazı silinmez.",
        "purgedFeedback": "Kaldırılan varlık RUBISE depolamasından kalıcı olarak silindi. Home Assistant'ta hâlâ varsa yeniden keşfedilebilir.",
        "excludeWarning": "Bu varlık RUBISE'tan kaldırılsın mı? Canlı RUBISE bağlantıları ayrılacak ve geri yükleme için Kaldırılan cihazlar'da kalacak.",
        "purgeWarning": "Bu, kayıtlı dışlamayı siler ve geri alınamaz. Varlık Home Assistant'ta hâlâ varsa keşif onu yeni bir aday olarak yeniden önerebilir.",
        "excludedFeedback": "Varlık RUBISE'tan kaldırıldı. Ayrılan canlı bağlantı sayısı: {{count}}.",
        "excludedFeedback_one": "Varlık RUBISE'tan kaldırıldı. Ayrılan canlı bağlantı sayısı: {{count}}.",
        "restoredFeedback": "Varlık keşfe geri yüklendi. Alarm yollarını tetikleyebilmesi için önce inceleyin ve yeniden etkinleştirin."
      },
      "lifecycle": {
        "sosUse": "Bu sensörü kullanan SOS tetikleme kaynakları: {{count}}. Sensör kaldırılmışken SOS başlatamazlar ve tamamen silme bunları da siler.",
        "recoveryUnavailable": "Bu öğenin kayıtlı ayarları eksik olduğundan geri yüklenemiyor. “{{purge}}” seçeneğini, ardından “{{suppressed}}” altında “{{forget}}” seçeneğini seçip öğeyi yeniden ekleyin.",
        "views": {
          "active": "Etkin",
          "suppressed": "Bastırıldı",
          "needs_attention": "Dikkat gerekiyor",
          "excluded": "Hariç tutuldu"
        },
        "types": {
          "action_target": "Alarm eylemi",
          "notification_target": "Bildirim hedefi",
          "alarm_sensor": "Alarm sensörü",
          "event_source": "Olay kaynağı",
          "credential_reader": "Kimlik bilgisi okuyucusu"
        },
        "actions": {
          "enable": "Etkinleştir",
          "disable": "Devre dışı bırak",
          "restore": "Geri yükle",
          "forget": "Unut",
          "exclude": "Hariç tut",
          "purge": "Tamamen sil"
        },
        "selectResource": "{{name}} öğesini seç",
        "selected": "{{count}} seçili",
        "selected_one": "{{count}} seçili",
        "viewsLabel": "Yaşam döngüsü görünümleri",
        "title": "Yaşam Döngüsü Merkezi",
        "previewTitle": "Yaşam döngüsü değişikliklerini incele",
        "empty": "Bu yaşam döngüsü görünümüyle eşleşen kaynak yok.",
        "confirm": {
          "enable": "Çalışma zamanı kullanımı sürer. Değişmeyen bağımlılıklar yalnızca gerekli her kaynak etkin ve açık olduğunda sürer.",
          "disable": "Çalışma zamanı kullanımı duraklar, ancak kayıtlı bağımlılıklar bağlı kalır.",
          "forget": "Bastırma mezar taşı kaydı kalıcı olarak silinir. Keşif bu kaynağı yeniden önerebilir.",
          "restore": "Kaynak devre dışı olarak geri yüklenir. Ona bağlı kurallar siz Etkinleştir'e basana kadar askıda kalır. Değişmeyen güvenli ilişkiler şimdi geri yüklenir; güvenlik yetkisi yine de elle onay gerektirir.",
          "purge": "Yapılandırma ve kurtarma verileri kalıcı olarak kaldırılır. Keşfin kaynağı yeniden oluşturamaması için en küçük bir mezar taşı kaydı kalır.",
          "exclude": "Kaynak devre dışı bırakılacak, canlı kullanımdan ayrılacak ve keşiften bastırılacak. Güvenli ilişkiler, çakışma denetimli geri yükleme için korunur."
        },
        "previewDescription": "{{count}} kaynak için {{action}} işlemini inceleyin. Toplu işlemin tamamı başarılı olur ya da hiçbir değişiklik kaydedilmez.",
        "previewDescription_one": "{{count}} kaynak için {{action}} işlemini inceleyin. Toplu işlemin tamamı başarılı olur ya da hiçbir değişiklik kaydedilmez.",
        "description": "Genel RUBISE kaynaklarını tek yerden yönetin. ESPHome Manager ve RF Bridge kaynakları kendi panellerinde kalır.",
        "providers": {
          "manual": "Elle",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion uygulaması",
          "mobile_app": "Mobil uygulama",
          "ha_entity": "Home Assistant varlığı",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant etiketi",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Durum bilinmiyor",
          "runtime": "Çalışma zamanı",
          "available": "Kullanılabilir",
          "unavailable": "Kullanılamıyor"
        }
      },
      "dialogs": {
        "activeStates": "Etkin durumlar (virgülle ayrılmış)",
        "activeStatesHelp": "Varsayılan: on",
        "addAlarmInput": "Alarm girişi ekle",
        "addCustomEvent": "Özel olay ekle",
        "addCustomTarget": "Özel hedef ekle",
        "addEvent": "Olay ekle",
        "addSensorSource": "Sensör kaynağı olarak ekle",
        "addTarget": "Hedef ekle",
        "bind": "Bağla",
        "bindHeading": "Bağla — {{name}}",
        "createNewSensor": "Yeni sensör oluştur",
        "customEventIntro": "Özel olaylar Tarifler eylem oluşturucusunda görünür ve Home Assistant olay veri yolu üzerinden tetiklenir. Cihazları doğrudan denetlemek yerine kendi otomasyonlarınızı tetiklemek istediğinizde bunları kullanın.",
        "customEventNameHelp": "Tarifler eylem seçicisinde gösterilen okunabilir etiket",
        "customEventTypeHelp": "Tetiklenecek Home Assistant olay türü dizesi",
        "customEventTypes": "Özel türler (virgülle ayrılmış, isteğe bağlı)",
        "customTargetEntityHelp": "Cihazın tam Home Assistant varlık kimliği",
        "customTargetNameHelp": "Varsayılan olarak varlığın kolay adı veya varlık kimliğidir",
        "displayNameHelp": "Varsayılan olarak hizmet adının okunabilir bir sürümüdür",
        "displayNameOptional": "Görünen ad (isteğe bağlı)",
        "displayNamePickerHelp": "Bildirim hedefi seçicilerinde gösterilir",
        "enableTargetNow": "Şimdi bildirim hedefi olarak etkinleştir",
        "entityFound": "Bulundu: {{name}} — durum: {{state}}",
        "entityFoundName": "Bulundu: {{name}}",
        "entityId": "Varlık kimliği",
        "entityIdHelp": "Alarm girişi tetikleyicisi olarak kullanılacak tam Home Assistant varlık kimliği",
        "entityLabel": "Varlık",
        "entityNotFound": "Home Assistant'ta bulunamadı — yine de kaydedilecek.",
        "eventType": "Olay türü",
        "eventTypeHelp": "Bu hedef bir bildirim aldığında tetiklenecek Home Assistant olay türü",
        "eventTypesFilter": "Olay türleri filtresi (isteğe bağlı — hiçbiri seçilmezse tüm olaylar tetikler)",
        "label": "Etiket",
        "linkExistingSensor": "Mevcut sensöre bağla",
        "missingEventType": "olay türü eksik",
        "notifyEntityHelp": "Bir Home Assistant notify varlığı seçin veya girin. Tarayıcı Push hedefleri mümkün olduğunda HTML5 geri çağrılarını kullanır.",
        "notifyService": "Notify hizmeti",
        "notifyServiceHelp": "Home Assistant notify hizmet adını kullanın. notify. öneki isteğe bağlıdır.",
        "outputModes": {
          "notificationMirror": "Eşleşen her bildirimi yansıt",
          "routedTarget": "Yönlendirilen hedef"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Özel alanlar",
          "custom_payload": "Özel veri yükü",
          "full_safe": "Tam güvenli",
          "standard": "Standart"
        },
        "payloadProfiles": {
          "basicMessage": "Temel mesaj",
          "customData": "Özel veri",
          "mobileApp": "Mobil Uygulama uyumluluğu",
          "titleMessage": "Başlık + mesaj"
        },
        "selectSensor": "Sensör seç",
        "sensorIdExtHelp": "Varlığa bağlı sensörler için _ext ile bitmelidir",
        "sensorIdPatternHelp": "[a-z0-9_]+ ile eşleşmelidir; _ext ile bitmesi önerilir",
        "staticEventData": "Statik olay verisi JSON",
        "staticEventDataHelp": "Tetiklenen Home Assistant olayına birleştirilen isteğe bağlı nesne. Örnek: {\"route\":\"security\"}",
        "targetExists": "Bu hedef zaten var. Kaydetmek adını ve etkin durumunu günceller.",
        "targetSensor": "Hedef sensör"
      },
      "errors": {
        "eventTypeFormat": "Olay türü yalnızca harf, rakam ve alt çizgi içerebilir",
        "alreadyRegistered": "Bu hedef zaten kayıtlı",
        "bindingFailed": "Sensör bağlama başarısız oldu",
        "entityIdRequired": "Varlık kimliği gerekli",
        "eventTypeRequired": "Olay türü gerekli",
        "lifecycleFailed": "Bildirim cihazı yaşam döngüsü değişikliği başarısız oldu",
        "notifyEntityRequired": "Notify varlığı gerekli",
        "notifyServiceRequired": "Notify hizmeti gerekli",
        "selectExistingSensor": "Mevcut bir sensör seçin",
        "sensorIdExists": "Sensör kimliği zaten var",
        "sensorIdFormat": "Sensör kimliği [a-z0-9_]+ ile eşleşmelidir",
        "sensorIdRequired": "Sensör kimliği gerekli",
        "sensorNameRequired": "Sensör adı gerekli",
        "sensorNotFound": "Sensör bulunamadı"
      }
    },
    "recipes": {
      "title": "Tarifler",
      "alarmReactions": "Alarm tepkileri",
      "inputAdapters": "Giriş bağdaştırıcıları",
      "vacationSchedules": "Tatil zamanlamaları",
      "addAlarmAction": "Alarm Eylemi Ekle",
      "editAlarmAction": "Alarm Eylemini Düzenle",
      "addSchedule": "Zamanlama Ekle",
      "editSchedule": "Zamanlamayı Düzenle",
      "noAlarmActions": "Yapılandırılmış alarm eylemi yok.",
      "noSchedules": "Yapılandırılmış zamanlama yok.",
      "noActions": "Eylem yok",
      "test": "Test",
      "testing": "Test ediliyor...",
      "fired": "Tetiklendi!",
      "vacation": {
        "title": "Tatil zamanlamaları",
        "haTime": "HA saati",
        "schedulerStatus": "Zamanlayıcı",
        "schedulerActive": "etkin",
        "schedulerDisabled": "devre dışı",
        "registeredSchedules": "kayıtlı zamanlama",
        "invalidSchedulesWarning": "{{count}} geçersiz zamanlama kayıtlı değil.",
        "invalidSchedulesWarning_one": "{{count}} geçersiz zamanlama kayıtlı değil.",
        "addSchedule": "Tatil zamanlaması ekle",
        "editSchedule": "Zamanlamayı düzenle",
        "empty": {
          "title": "Henüz tatil zamanlaması yok.",
          "description": "Siz yokken ışıkları veya anahtarları açmak için basit bir zamanlama oluşturun."
        },
        "name": "Zamanlama adı",
        "enabled": "Etkin",
        "manualOn": "Elle açık",
        "manualOnHelp": "Bu zamanlama için elle tatil modu. Zamanlanmış yürütmeyi devre dışı bırakmaz.",
        "days": "Günler",
        "everyDay": "Her gün",
        "startTime": "Başlangıç saati",
        "endTime": "Bitiş saati",
        "startAction": "Başlangıç eylemi",
        "endActionHelp": "Bitiş eylemleri yalnızca zamanlamada açık bir bitiş eylemi olduğunda çalışır.",
        "test": "Test",
        "nextRun": "Sonraki",
        "nextRunNone": "Sonraki çalışma yok",
        "lastRun": "Son",
        "neverRun": "Hiç çalışmadı",
        "lastResult": "Son sonuç",
        "errors": {
          "scheduleFailed": "Zamanlama başarısız oldu."
        },
        "validation": {
          "nameRequired": "Zamanlama adı gerekli",
          "daysRequired": "En az bir gün seçin",
          "invalidTime": "Geçerli bir saat girin",
          "actionRequired": "Bir eylem hedefi ve hizmeti seçin"
        },
        "requireVacationMode": "Tatil modunu zorunlu kıl",
        "requireVacationModeHelp": "Etkinleştirildiğinde bu zamanlama yalnızca alarm Tatil modunda kuruluyken çalışır.",
        "status": {
          "disabled": "Devre dışı",
          "invalid": "Geçersiz",
          "no_action": "Eylem yok",
          "scheduled": "Zamanlandı",
          "completed": "Tamamlandı"
        },
        "scope": "Kapsam",
        "manualSimulation": {
          "label": "Elle tatil simülasyonu",
          "description": "Elle varlık simülasyonu veya test için bu zamanlamayı hemen açar. Planlanan başlangıç ve bitiş saatleri normal şekilde çalışmaya devam eder.",
          "badge": "Elle simülasyon",
          "help": "Bu tatil zamanlamasını şu anda etkinmiş gibi çalıştırır. Varlık simülasyonu veya test için kullanışlıdır. Planlanan başlangıç ve bitiş saatleri normal şekilde çalışmaya devam eder.",
          "on": "Elle simülasyon açık",
          "off": "Elle simülasyon kapalı"
        },
        "onlyVacationMode": {
          "label": "Yalnızca Tatil modunda çalıştır",
          "description": "Etkinleştirildiğinde bu zamanlama yalnızca alarm Tatil modunda kuruluyken çalışır. Tatil modu etkin olmasa bile aynı varlık rutininin çalışmasını istiyorsanız bunu kapatın.",
          "badge": "Yalnızca Tatil modu"
        },
        "startActions": "Başlangıç eylemleri",
        "endActions": "Bitiş eylemleri",
        "actionsHelp": "Başlangıç eylemleri başlangıç saatinde çalışır. Bitiş eylemleri yalnızca bir bitiş saati yapılandırıldığında çalışır.",
        "endActionsHelp": "Bitiş eylemleri bitiş saatinde çalışır. Mümkün olduğunda RUBISE'ın güvenli ters eylemleri türetmesi için boş bırakın.",
        "enabledHelp": "Bu tatil zamanlamasının planlanan saatinde çalışmasına izin verir.",
        "enabledBadge": "Etkin",
        "disabledBadge": "Devre dışı",
        "controls": "Denetimler",
        "scheduleControls": "Zamanlama denetimleri",
        "scopeAndControl": "Kapsam ve denetim",
        "browserTime": "Tarayıcı saati",
        "timezoneMismatch": "Saat dilimleri farklı — zamanlama saatleri Home Assistant saatine göre yorumlanır."
      },
      "manualOn": "Elle AÇIK",
      "fields": {
        "label": "Etiket",
        "triggerWhenAlarmStateIs": "Alarm durumu şu olduğunda tetikle:",
        "offTime": "Kapanma saati",
        "activeDays": "Etkin günler",
        "onlyVacationMode": "Yalnızca Tatil modunda etkin",
        "manualOverrideActive": "Elle geçersiz kılma etkin",
        "manualOverrideHelp": "Açma eylemlerini alarm durumundan bağımsız olarak hemen tetiklemeye zorlar. Test için kullanışlıdır.",
        "onTimeActions": "Açılış saati eylemleri (kapanma saati turn_on -> turn_off eylemlerini otomatik olarak tersine çevirir):",
        "triggerWhenSensorAlertFires": "Bir Sensör Uyarısı tetiklendiğinde:"
      },
      "description": "Tarifler, alarm durum değiştirdiğinde veya bir zamanlamaya ulaşıldığında basit eylemler çalıştırır. Işıkları, anahtarları, sahneleri, betikleri denetleyebilir veya uyumluluk olayları yayabilir. Tarifler Home Assistant otomasyonlarının yerini almaz; yaygın, alarm odaklı kısayollar sağlar.",
      "tabs": {
        "alarmReactions": "Alarm Tepkileri",
        "actionSchedules": "Eylem Zamanlamaları",
        "vacationSchedules": "Tatil Zamanlamaları",
        "alarmScheduler": "Alarm Zamanlayıcı",
        "smartArmTriggers": "Akıllı Kurma Tetikleyicileri",
        "tags": "Etiketler"
      },
      "help": {
        "alarmReactions": "Alarm tetiklendi, dışarıda kuruldu veya devre dışı bırakıldı gibi seçilen bir duruma girdiğinde ya da bağlı bir Sensör Uyarısı kuralı tetiklendiğinde eylemler çalıştırın.",
        "actionSchedules": "Eylemleri sabit bir saatte çalıştırın. İsteğe bağlı olarak zamanlamayı tek bir alarm moduyla sınırlayabilirsiniz.",
        "vacationSchedules": "Siz uzaktayken veya Tatil modu etkinken varlık tarzı eylemler çalıştırın.",
        "alarmScheduler": "Alarmı sabit saatlerde otomatik olarak kurun. Zamanlanmış devre dışı bırakma isteğe bağlıdır ve dikkatle kullanılmalıdır.",
        "smartArmTriggers": "Seçilen sensörlerin normal alarm hattı üzerinden kurma istemesine izin verin. Akıllı Kurma yalnızca kurar; alarmı asla devre dışı bırakmaz."
      },
      "actions": {
        "title": "Eylemler",
        "add": "Eylem ekle",
        "addReaction": "Tepki ekle",
        "deviceAction": "Cihaz eylemi",
        "deviceActionHelp": "Işık, anahtar, sahne, betik veya yardımcı gibi RUBISE'ın doğrudan işleyebildiği bilinen bir Home Assistant varlığını denetleyin.",
        "customEvent": "Özel olay",
        "customEventHelp": "Özel Olay, RUBISE tarafından doğrudan denetlenmeyen otomasyonlarla veya entegrasyonlarla uyumluluk için bir Home Assistant olayı tetikler.",
        "editorHelp": "Varsa kayıtlı bir hedef seçin. Elle varlık kimliğini yalnızca hedef listelenmemişse kullanın.",
        "eventType": "Olay türü",
        "eventData": "Olay verisi JSON",
        "eventDataHelp": "Geçerli JSON kullanın. Veri gerekmiyorsa {} kullanın.",
        "customEvents": "Özel olaylar",
        "noTargets": "Henüz kayıtlı hedef yok. Cihazlar'ı açıp bir hedef kaydedin veya bir varlık kimliğini elle girin.",
        "entityId": "Varlık kimliği",
        "state": "Durum",
        "entityNotFound": "Varlık Home Assistant'ta bulunamadı",
        "selectAction": "Eylem seçin...",
        "service": "Hizmet, örneğin turn_on",
        "types": {
          "device": "Cihaz eylemi",
          "homeAssistantService": "Home Assistant hizmeti",
          "sceneScript": "Sahne veya betik",
          "customEvent": "Özel olay"
        },
        "helpers": {
          "device": "Işık, anahtar, sahne, betik veya yardımcı gibi RUBISE'ın doğrudan işleyebildiği bilinen bir Home Assistant varlığını denetleyin.",
          "homeAssistantService": "light.turn_on, switch.turn_off veya script.turn_on gibi bir Home Assistant hizmetini çağırın.",
          "sceneScript": "Bir sahneyi etkinleştirin veya bir betik çalıştırın.",
          "customEvent": "Diğer otomasyonlar veya entegrasyonlarla uyumluluk için bir Home Assistant olayı tetikleyin.",
          "eventData": "Olay verisi geçerli JSON olmalıdır. Veri gerekmiyorsa {} kullanın.",
          "serviceData": "JSON olarak isteğe bağlı Home Assistant hizmet verisi. Veri gerekmiyorsa {} kullanın."
        },
        "editor": {
          "type": "Eylem türü",
          "chooseRegisteredTarget": "Kayıtlı hedefi seçin",
          "manualEntityHelp": "Bunu yalnızca hedef listelenmemişse kullanın.",
          "noTargets": "Kayıtlı hedef bulunamadı. Bir Home Assistant varlık kimliğini elle girin.",
          "serviceName": "Hizmet adı",
          "serviceData": "Hizmet verisi JSON",
          "addSuccessAction": "Başarı eylemi ekle",
          "addReactionAction": "Tepki eylemi ekle",
          "addScheduledAction": "Zamanlanmış eylem ekle",
          "addStartAction": "Başlangıç eylemi ekle",
          "addEndAction": "Bitiş eylemi ekle",
          "target": "Hedef",
          "manualEntityId": "Elle varlık kimliği",
          "remove": "Eylemi kaldır"
        },
        "validation": {
          "invalidJson": "Olay verisi geçerli JSON olmalıdır. Veri gerekmiyorsa {} kullanın."
        },
        "compatibilityAcknowledge": "Bu uyumluluk eyleminin seçilen Home Assistant varlığını çalıştırabileceğini anlıyorum.",
        "compatibilityWarning": "Gelişmiş elle hizmet çağrıları kayıtlı eylem düzenleyicisini atlar. RUBISE yine de alanlarını, hizmetini, varlığını ve verisini yürütme sırasında doğrular.",
        "devicesGroup": "Cihazlar",
        "eventOptionPrefix": "[Olay] {{name}}"
      },
      "dialogs": {
        "addReaction": "Alarm tepkisi ekle",
        "editReaction": "Alarm tepkisini düzenle",
        "reactionSubtitle": "Seçilen alarm durumları gerçekleştiğinde veya bağlı bir Sensör Uyarısı tetiklendiğinde bir Home Assistant eylemi gönderin.",
        "triggerHelp": "Bu tepkiyi hangi alarm durumlarının çalıştıracağını seçin. Örnek: Alarm tetiklendiğinde Tetiklendi ışıkları açar.",
        "actionScheduleSubtitle": "Eylemleri sabit bir saatte çalıştırın. İsteğe bağlı olarak zamanlamayı tek bir alarm moduyla sınırlayabilirsiniz.",
        "vacationSubtitle": "Siz uzaktayken veya Tatil modu etkinken varlık tarzı eylemler çalıştırın.",
        "alarmScheduleSubtitle": "Mevcut alarm hattı üzerinden alarm kurma veya isteğe bağlı devre dışı bırakma isteyin.",
        "overnightHelp": "Gece aralıkları desteklenir. Örneğin 22:00 ile 06:00 arası, seçilen gün başlar ve ertesi sabaha kadar sürer.",
        "sensorAlertTriggerHelp": "Tetiklendiklerinde, hiçbir telefon uyarıyı almasa bile bu tepkiyi çalıştıracak Sensör Uyarısı kurallarını seçin. Alarm durumlarını, Sensör Uyarısı kurallarını veya her ikisini kullanın.",
        "noSensorAlertRules": "Henüz Sensör Uyarısı kuralı yok. Sensör Uyarıları sekmesinde bir tane ekleyin."
      },
      "validation": {
        "nameRequired": "Ad gerekli",
        "daysRequired": "En az bir gün seçin",
        "invalidTime": "Geçerli bir saat girin",
        "invalidJson": "Olay verisi geçerli JSON olmalıdır. Veri gerekmiyorsa {} kullanın.",
        "triggerRequired": "En az bir alarm durumu veya Sensör Uyarısı kuralı seçin"
      },
      "modeFilters": {
        "always": "Her zaman",
        "disarmed": "Yalnızca devre dışıyken",
        "armedHome": "Yalnızca evde kuruluyken",
        "armedAway": "Yalnızca dışarıda kuruluyken",
        "armedNight": "Yalnızca gece kuruluyken",
        "armedVacation": "Yalnızca tatil kuruluyken",
        "armedCustomBypass": "Yalnızca özel atlama kuruluyken"
      },
      "actionSchedules": {
        "add": "Eylem zamanlaması ekle",
        "edit": "Eylem zamanlamasını düzenle",
        "modeFilter": "Alarm modu sınırı",
        "empty": {
          "title": "Henüz eylem zamanlaması yok.",
          "description": "Sabit bir saatte basit Home Assistant eylemleri çalıştırmak için bir zamanlama ekleyin."
        },
        "startActions": "Başlangıç eylemleri",
        "endActions": "Bitiş eylemleri",
        "regenerateEndActions": "Bitiş eylemlerini yeniden oluştur",
        "regenerateConfirm": "Geçerli bitiş eylemleri, başlangıç eylemlerinden türetilen güvenli tersleriyle değiştirilsin mi?",
        "endActionsHelp": "Bitiş eylemleri, bitiş saatinde gösterilen sırayla çalışır. Başlangıç aşamasından bağımsız olarak saklanır."
      },
      "scheduler": {
        "add": "Alarm zamanlaması ekle",
        "edit": "Alarm zamanlamasını düzenle",
        "alarmAction": "Alarm eylemi",
        "time": "Saat",
        "timezone": "Saat dilimi",
        "allowDisarm": "Bu zamanlamanın alarmı devre dışı bırakmasına izin ver",
        "allowDisarmHelp": "Zamanlanmış devre dışı bırakma güvenliği azaltabilir. Yalnızca güvenilir rutinler için etkinleştirin.",
        "disarmWarning": "Zamanlanmış devre dışı bırakma güvenliği azaltabilir. Yalnızca güvenilir rutinler için kullanın.",
        "disarmBadge": "Zamanlanmış devre dışı bırakma",
        "successActions": "Başarıdan sonraki eylemler",
        "successActionsHelp": "Yalnızca zamanlanmış alarm eylemi başarılı olduktan sonra çalıştırılacak isteğe bağlı eylemler.",
        "empty": {
          "title": "Henüz alarm zamanlaması yok.",
          "description": "Alarmı otomatik olarak kurmak için bir zamanlama ekleyin."
        },
        "actions": {
          "armHome": "Evde kur",
          "armAway": "Dışarıda kur",
          "armNight": "Gece kur",
          "armVacation": "Tatil kur",
          "armCustomBypass": "Özel atlama kur",
          "disarm": "Devre dışı bırak"
        },
        "pinPolicies": {
          "backend": "Alarm ayarlarını kullan",
          "always": "PIN'i her zaman iste",
          "never": "PIN yok, yalnızca arka uç izin verirse"
        },
        "validation": {
          "disarmRequiresConfirmation": "Devre dışı bırakma zamanlamasını kaydetmeden önce zamanlanmış devre dışı bırakma onayını etkinleştirin."
        },
        "approved": "Onaylandı",
        "approvalRequired": "Onay gerekli",
        "reviewApprove": "İncele ve onayla",
        "approvalConfirm": "Bu zamanlama tam olarak onaylansın mı? Eyleminde, zamanlamasında, tekrarında veya başarı eylemlerinde sonradan yapılan değişiklikler onayı iptal eder. Saat otomatik olarak Home Assistant'ı izler.",
        "scopedApprovalHelp": "Değişiklikleri kaydetmek önceki onayı iptal eder. Etkinleştirilebilmesi için bir yönetici bu eylem, zamanlama, tekrar ve başarı eylemi tanımını tam olarak incelemeli ve onaylamalıdır. Zamanlama saati otomatik olarak Home Assistant'ı izler."
      },
      "reactions": {
        "add": "Tepki ekle",
        "edit": "Tepkiyi düzenle",
        "sensorAlertBadge": "Sensör Uyarısı: {{name}}",
        "ruleRemoved": "Kural kaldırıldı"
      },
      "schedules": {
        "addActionSchedule": "Eylem zamanlaması ekle",
        "addVacationSchedule": "Tatil zamanlaması ekle"
      },
      "smartArm": {
        "add": "Akıllı Kurma tetikleyicisi ekle",
        "enableFeature": "Akıllı Kurma Tetikleyicilerini etkinleştir",
        "globalStatus": "Akıllı Kurma",
        "enabled": "Etkin",
        "disabled": "Devre dışı",
        "invalid": "Geçersiz",
        "rulesConfigured": "yapılandırılmış kural",
        "conditions": "Koşullar",
        "cooldown": "{{seconds}} sn bekleme",
        "oncePerWindow": "Zamanlama penceresi başına bir kez",
        "delay": "bekleyen gecikme",
        "lastResult": "Son sonuç",
        "lastOk": "Kurmaya hazır",
        "test": "Test",
        "testWouldRun": "Test kurma isterdi",
        "testWouldNotRun": "Test çalışmazdı",
        "sourceUnknown": "Bilinmeyen kaynak",
        "safetyNote": "Akıllı Kurma Tetikleyicileri yalnızca mevcut alarm hattı üzerinden kurma ister. Devre dışı bırakamaz, PIN kurallarını atlayamaz veya alarm durumunu doğrudan değiştiremez.",
        "armOnlyWarning": "Akıllı Kurma yalnızca kurar. Saate dayalı devre dışı bırakma için Alarm Zamanlayıcı'yı kullanın ve orada devre dışı bırakmayı isteğe bağlı tutun.",
        "empty": {
          "title": "Henüz Akıllı Kurma tetikleyicisi yok.",
          "description": "Doğru koşullar sağlandığında güvenilir bir sensörün kurma istemesine izin vermek için bir tetikleyici ekleyin."
        },
        "pending": {
          "title": "Akıllı Kurma bekliyor",
          "runsAt": "çalışma zamanı",
          "cancel": "Bekleyen kurmayı iptal et"
        },
        "dialog": {
          "add": "Akıllı Kurma tetikleyicisi ekle",
          "edit": "Akıllı Kurma tetikleyicisini düzenle",
          "subtitle": "Bir sensör, tetikleyici, kurma eylemi, zamanlama ve güvenlik önlemleri seçin. Bu özellik yalnızca kurma ister."
        },
        "templates": {
          "title": "Başlangıç şablonları",
          "leave_house": {
            "title": "Evden ayrılma",
            "description": "Dışarıda Kur'u istemek için son çıkış, geçit veya dış kapıyı kullanın."
          },
          "bedtime": {
            "title": "Yatma zamanı",
            "description": "Akşam saatlerinde Gece Kur'u istemek için bir koridor veya yatak odası sensörü kullanın."
          },
          "manual_sensor": {
            "title": "Özel sensör",
            "description": "Basit bir sensör tabanlı kurma isteğiyle başlayın."
          },
          "area_protection": {
            "title": "Alan koruması",
            "description": "Bekleyen gecikmeden sonra seçilen modu kurmayı istemek için bir alan sensörü kullanın."
          }
        },
        "sections": {
          "source": "Kaynak",
          "trigger": "Tetikleyici",
          "action": "Kurma isteği",
          "schedule": "Zamanlama",
          "conditions": "Güvenlik önlemleri"
        },
        "fields": {
          "name": "Tetikleyici adı",
          "enabledHelp": "Devre dışı Akıllı Kurma tetikleyicileri kayıtlı kalır ama kurma istemez.",
          "manualEntity": "Elle Home Assistant varlık kimliği",
          "durationSeconds": "Süre saniye",
          "windowSeconds": "Kapanma penceresi saniye",
          "delaySeconds": "Bekleyen gecikme saniye",
          "pinPolicy": "PIN ilkesi",
          "allowCancel": "Bekleyen gecikme sırasında iptale izin ver",
          "allowCancelHelp": "Sensör gecikme sırasında eski durumuna dönerse bekleyen kurma iptal edilir. Bu, “Etkin olur” ve “Açılır” için geçerli değildir; çünkü düğmeler ve hareket sensörleri kendiliğinden normale döner.",
          "from": "Başlangıç",
          "to": "Bitiş",
          "timezone": "Saat dilimi",
          "blockTriggered": "Alarm tetiklenmişken engelle",
          "blockTriggeredHelp": "Etkin bir alarm sırasında yeni bir kurma isteği başlatmayı önler.",
          "blockPending": "Alarm beklemedeyken engelle",
          "blockPendingHelp": "Akıllı Kurma isteklerinin giriş veya çıkış gecikmesinin üzerine yığılmasını önler.",
          "blockSos": "SOS / Zorlama sırasında engelle",
          "blockSosHelp": "Acil durum olayları otomatik kurma isteklerini engeller.",
          "cooldownSeconds": "Bekleme saniye",
          "disarmBlockSeconds": "Devre dışı bırakmadan sonra bekle (saniye)",
          "disarmBlockHelp": "Sensör, alarm devre dışı bırakıldıktan hemen sonra kurma yapamaz; böylece eve gelmek alarmı yeniden kurmaz. 0 bunu kapatır.",
          "oncePerWindow": "Zamanlama penceresi başına bir kez",
          "oncePerWindowHelp": "Aynı tetikleyicinin bir zamanlanmış pencere sırasında tekrar tekrar kurmasını önler."
        },
        "sources": {
          "choose": "Sensör kaynağını seçin",
          "managed": "Yönetilen sensörler",
          "rfBridge": "RF Bridge sensörleri",
          "binarySensors": "Home Assistant binary sensor'ları",
          "sensor": "Yönetilen sensör",
          "rf_bridge_sensor": "RF Bridge sensörü",
          "ha_binary_sensor": "Home Assistant ikili sensörü",
          "service": "Hizmet kaynağı"
        },
        "sourceHelp": "Kasıtlı varlığı veya çıkış davranışını temsil eden güvenilir sensörler kullanın. Akıllı Kurma kaynakları sık sık dalgalanan veya yanlışlıkla tetiklenen sensörler olmamalıdır.",
        "triggers": {
          "becomesActive": "Etkin olur",
          "becomesInactive": "Etkin olmaz",
          "opens": "Açılır",
          "closes": "Kapanır",
          "activeFor": "Şu süre etkin",
          "inactiveFor": "Şu süre etkin değil",
          "opensThenCloses": "Açılır sonra kapanır"
        },
        "triggerHelp": "Kurma isteyecek sensör geçişini seçin. Süre tetikleyicileri koşulları değerlendirmeden önce bekler.",
        "pinPolicies": {
          "useAlarmSettings": "Alarm ayarlarını kullan",
          "neverRequirePin": "PIN yok, yalnızca arka uç izin verirse",
          "requireConfirmation": "Onay iste"
        },
        "schedule": {
          "always": "Her zaman etkin",
          "scheduled": "Zamanlanmış",
          "disabled": "Devre dışı"
        },
        "scheduleHelp": {
          "always": "Bu tetikleyici her zaman kurma isteyebilir.",
          "scheduled": "Bu tetikleyici yalnızca seçilen zaman penceresinde kurma ister. Gece aralıkları desteklenir.",
          "disabled": "Tetikleyici kayıtlıdır ama yeniden etkinleştirilene kadar kurma istemez."
        },
        "validation": {
          "sourceRequired": "Bir kaynak sensör seçin veya bir Home Assistant binary sensor varlığı girin."
        },
        "blockReasons": {
          "none": "Engelleme nedeni yok",
          "disabled": "Devre dışı",
          "global_disabled": "Akıllı Kurma devre dışı",
          "validation_failed": "Doğrulama başarısız",
          "schedule_disabled": "Zamanlama devre dışı",
          "outside_schedule": "Zamanlama dışı",
          "alarm_state_not_allowed": "Alarm durumuna izin verilmiyor",
          "alarm_triggered": "Alarm tetiklendi",
          "alarm_pending": "Alarm beklemede",
          "sos_active": "SOS / Zorlama etkin",
          "pending_exists": "Başka bir Akıllı Kurma isteği bekliyor",
          "cooldown_active": "Bekleme etkin",
          "already_ran_this_window": "Bu zamanlama penceresinde zaten çalıştı",
          "clear_zone_active": "Normal durumda olması gereken bir bölge etkin",
          "clear_sensor_active": "Normal durumda olması gereken bir sensör etkin",
          "required_entity_inactive": "Gerekli bir varlık etkin değil",
          "required_entity_active": "Etkin olmaması gereken bir varlık etkin",
          "no_motion_window": "Hareketsizlik koşulu karşılanmadı",
          "presence_home": "Varlık koşulu evde biri olduğunu söylüyor",
          "presence_away": "Varlık koşulu herkesin dışarıda olduğunu söylüyor",
          "requires_confirmation": "Onay gerekli",
          "pending_expired": "Gecikme, Home Assistant kapalıyken sona erdi",
          "confirmation_not_sent": "Hiçbir telefondan onay istenemedi",
          "dependency_suspended": "Duraklatıldı: kullandığı bir sensör devre dışı bırakıldı veya kaldırıldı",
          "no_matching_rule": "Eşleşen kural yok",
          "source_inactive": "Kaynak etkin değil",
          "rule_not_found": "Kural bulunamadı",
          "disarm_not_supported": "Akıllı Kurma devre dışı bırakamaz",
          "invalid_alarm_action": "Geçersiz kurma eylemi",
          "source_required": "Kaynak gerekli",
          "invalid_schedule": "Geçersiz zamanlama",
          "days_required": "En az bir gün seçin",
          "allowed": "İzin verildi",
          "feature_disabled": "Akıllı Kurma devre dışı",
          "rule_disabled": "Kural devre dışı",
          "schedule_inactive": "Zamanlama dışı",
          "pending_rule_exists": "Başka bir Akıllı Kurma isteği bekliyor",
          "already_fired_this_window": "Bu zamanlama penceresinde zaten çalıştı",
          "zone_not_clear": "Normal durumda olması gereken bir bölge etkin",
          "sensor_not_clear": "Normal durumda olması gereken bir sensör etkin",
          "entity_condition_failed": "Varlık koşulu karşılanmadı",
          "motion_recently_detected": "Yakın zamanda hareket koşulu karşılanmadı",
          "manual_disarm_block": "Elle devre dışı bırakmadan sonra engellendi",
          "unknown_source": "Bilinmeyen kaynak",
          "trigger_not_matched": "Tetikleme koşulu eşleşmedi",
          "waiting_for_close": "Kapanma olayı bekleniyor",
          "location_profile_disabled": "Telefonun ayrılması profili devre dışı",
          "location_safety_ack_required": "Güvenlik onayı gerekli",
          "location_entity_required": "Varlık gerekli",
          "location_invalid_entity": "Geçersiz varlık",
          "location_state_unsafe": "Varlık durumu bilinmiyor veya kullanılamıyor",
          "location_not_home_before_departure": "Varlık ayrılmadan önce Evde değildi",
          "location_not_away": "Varlık Evden uzakta değil",
          "location_not_everyone_away": "Seçilenlerin hepsi uzakta değil",
          "location_stale": "Varlık güncellemesi çok eski",
          "location_condition_failed": "Bir kurmama koşulu etkin",
          "location_episode_active": "Bir ayrılma süreci zaten bekliyor",
          "location_episode_completed": "Bu ayrılma süreci zaten çalıştı",
          "location_alarm_not_disarmed": "Alarm devre dışı değil",
          "household_home": "Evde biri var",
          "household_unavailable": "Hane varlığı kullanılamıyor",
          "household_unknown": "Bir hane üyesinin konumu bilinmiyor",
          "user_absent": "Kişi Yok olarak işaretli"
        }
      },
      "locationAware": {
        "title": "Telefon ayrılışıyla kurma",
        "description": "İsteğe bağlı olarak seçilen Home Assistant varlıkları Evden ayrıldığında alarmı kurun. Yalnızca Home Assistant'ın Ev bölgesini kullanır.",
        "globalEnabled": "Telefon ayrılışıyla kurmayı etkinleştir",
        "add": "Telefonla kurma profili ekle",
        "minutes": "dk ek süre",
        "episode": "Süreç",
        "resetEpisode": "Süreci sıfırla",
        "testWouldArm": "Test kurma isterdi",
        "testWouldNotArm": "Test kurmazdı",
        "testArmAccepted": "Test kurma kabul edildi",
        "testArmFailed": "Test kurma başarısız oldu",
        "safetyNote": "Telefon ayrılışıyla kurma isteğe bağlı ve temkinlidir. Asla devre dışı bırakmaz, GPS konumlarını yalnızca bu seçenek açıksa saklar ve kurma istemeden önce alarmın hâlâ devre dışı olduğunu denetler.",
        "armOnlyWarning": "Bu özellik yalnızca kurabilir. Alarmı asla devre dışı bırakmaz ve normal alarm hattını asla atlamaz.",
        "policyHelp": "Belirli kişi, seçilen tek bir kişiyi izler. Herhangi biri, Evden ayrılan ilk seçili varlığı izler. Seçilenlerin hepsi, tüm seçili varlıklar uzaklaşana kadar bekler.",
        "noPresenceEntities": "Kişi veya device_tracker varlığı bulunamadı. Önce bir Home Assistant kişisi veya cihaz izleyicisi oluşturun.",
        "safetyAckText": "Etkinleştirmeden önce bunu dikkatle inceleyin. Bilinmeyen veya kullanılamayan konum durumları güvenli tarafta kalarak engeller ve yeniden başlatmadan sonra zaten dışarıda olan telefonlar Eve dönüp tekrar ayrılana kadar kurmaz.",
        "empty": {
          "title": "Henüz telefon ayrılışı profili yok.",
          "description": "Seçilen telefon veya kişi Evden ayrıldıktan sonra kurma istemek için bir profil ekleyin."
        },
        "dialog": {
          "add": "Telefon ayrılışıyla kurma ekle",
          "edit": "Telefon ayrılışıyla kurmayı düzenle",
          "subtitle": "Ayrılıştan sonra kurma istemek için Home Assistant kişi veya device_tracker varlıklarını kullanın. Konum değerleri RUBISE tarafından saklanmaz."
        },
        "sections": {
          "departure": "Ayrılış tetikleyicisi",
          "armRequest": "Kurma isteği",
          "conditions": "Şu durumlarda kurma",
          "notificationRouting": "Bildirim yönlendirme"
        },
        "fields": {
          "name": "Profil adı",
          "enabledHelp": "Devre dışı profiller kayıtlı kalır ama kurma istemez.",
          "triggerPolicy": "Tetikleme ilkesi",
          "entities": "Varlıklar",
          "primaryEntity": "Belirli kişi",
          "graceMinutes": "Ek süre dakikaları",
          "recentUpdateHours": "Yakın güncelleme penceresi (saat)",
          "requireRecentUpdate": "Yakın zamanlı varlık güncellemesi iste",
          "requireRecentUpdateHelp": "Seçilen varlıklar yakın zamanda güncellenmediyse kurmayı engeller.",
          "requireConfirmedLocation": "Kurmadan önce doğrulanmış bir konumu bekle",
          "requireConfirmedLocationHelp": "Kapalıyken, bu telefon yeni bir konum gönderemese bile geri sayım bittiğinde RUBISE kurar. Evde olduğunu bildiren bir rapor yine de iptal eder.",
          "manualDisarmSuppression": "Elle devre dışı bırakmadan sonra bastır",
          "manualDisarmSuppressionHelp": "Bu profil kurduktan sonra, ayrılış varlığı eve dönüp yeniden ayrılana kadar yeniden kurmaz.",
          "safetyAcknowledged": "Seçilen telefonlar Evden ayrıldığında bunun alarmı kurabileceğini anlıyorum.",
          "graceRadiusEnabled": "Tanılama harita payını göster",
          "graceRadiusDistance": "Harita görüntüleme payı",
          "graceRadiusUnit": "Birim",
          "graceRadiusHelp": "Yalnızca görsel yardımcı. Evde veya Dışarıda'yı yine Home Assistant durumu belirler; bu pay kurmayı asla yetkilendirmez.",
          "behavior": "Ayrılış ek süresinden sonra",
          "targetArmMode": "Hedef kurma modu",
          "quickArmDevice": "Hızlı Kurma bildirim cihazı",
          "chooseNotificationDevice": "Bildirim cihazı seçin",
          "quickArmDeviceHelp": "Ayrılış istemi yalnızca bu yapılandırılmış bildirim cihazına gönderilir.",
          "quickArmAuthentication": "Hızlı Kurma kimlik doğrulaması",
          "assignedUser": "Atanmış RUBISE kullanıcısı",
          "chooseUser": "Kullanıcı seçin",
          "assignedUserHelp": "İzinlerin tahmin yürütmeden denetlenebilmesi için PIN'siz Hızlı Kurma için gereklidir.",
          "blockedResultRoute": "Kurma isteği engellendiğinde bildir",
          "primaryNotificationTarget": "Birincil bildirim hedefi",
          "notificationGroups": "Bildirim grupları"
        },
        "policies": {
          "specificPerson": "Belirli kişi ayrılır",
          "anySelected": "Seçilen herhangi bir kişi ayrılır",
          "everyoneSelected": "Seçilenlerin hepsi uzakta"
        },
        "conditions": {
          "help": "Bu isteğe bağlı güvenceler ayrılış tetikleyicisinden ayrıdır. Bir koşul değerlendirilemezse profil kurmaz.",
          "add": "Koşul ekle",
          "entity": "Varlık kimliği",
          "operator": "İşleç",
          "value": "Değer",
          "operators": {
            "stateEquals": "Durum eşittir",
            "stateNotEquals": "Durum eşit değildir",
            "stateIn": "Durum şunlardan biridir",
            "numericAbove": "Sayısal durum şundan büyük",
            "numericBelow": "Sayısal durum şundan küçük",
            "isUnknown": "Bilinmiyor",
            "isUnavailable": "Kullanılamıyor"
          }
        },
        "validation": {
          "entityRequired": "En az bir kişi veya cihaz izleyici seçin.",
          "primaryRequired": "İzlenecek belirli kişiyi seçin.",
          "safetyAckRequired": "Bu profili etkinleştirmeden önce güvenlik notunu kabul edin.",
          "quickArmDeviceRequired": "Hızlı Kurma istemini alacak bildirim cihazını seçin.",
          "quickArmUserRequired": "PIN'siz Hızlı Kurma için RUBISE kullanıcısını seçin.",
          "quickArmNoPinAckRequired": "Kaydetmeden önce PIN'siz Hızlı Kurma uyarısını kabul edin.",
          "notificationTargetRequired": "Bu ayrılış profili için en az bir bildirim cihazı veya grubu seçin."
        },
        "setupAndTest": "Kur ve test et",
        "setupPrimary": "Telefon ayrılışıyla kurmayı kur",
        "onboardingAction": "Profil ekle",
        "viewSetupSteps": "Kurulum adımlarını görüntüle",
        "status": {
          "noProfiles": "Kapalı - profil yok",
          "paused": "Duraklatıldı",
          "monitoring": "{count} profil izleniyor"
        },
        "master": {
          "title": "Telefon ayrılışı otomasyonu",
          "description": "Kapalıyken tüm telefon ayrılışı profilleri duraklatılır. Elle alarm denetimleri ve kayıtlı profil ayarları değişmez."
        },
        "readiness": {
          "ready": "Hazır",
          "paused": "Duraklatıldı",
          "needs_home_zone": "Dikkat gerekiyor",
          "needs_presence_entity": "Dikkat gerekiyor",
          "entity_unavailable": "Dikkat gerekiyor",
          "presence_stale": "Dikkat gerekiyor",
          "coordinates_unavailable": "Harita işaretçisi kullanılamıyor",
          "invalid_profile": "Dikkat gerekiyor",
          "condition_error": "Engellendi",
          "blocked": "Engellendi",
          "waiting_for_departure": "Ayrılış bekleniyor",
          "grace_active": "Ek süre",
          "already_armed": "Atlandı",
          "suppressed": "Bastırıldı",
          "needs_notification_target": "Bildirim hedefi gerekli"
        },
        "readinessDescriptions": {
          "ready": "Profilde güvenli bir ayrılış süreci için gereken bilgiler var.",
          "feature_disabled": "Telefon ayrılışı otomasyonu veya Akıllı Kurma duraklatıldı.",
          "location_profile_disabled": "Bu profil kayıtlı ama devre dışı.",
          "needs_home_zone": "Home Assistant Ev bölgesi konumu veya yarıçapı kullanılamıyor.",
          "needs_presence_entity": "Geçerli bir kişi veya device_tracker varlığı seçin.",
          "entity_unavailable": "Seçilen varlık bilinmiyor veya kullanılamıyor.",
          "presence_stale": "Seçilen telefon veya kişi yakın zamanda güncelleme sağlamadı.",
          "coordinates_unavailable": "Bu izleyici yalnızca bölge durumunu paylaşır. Ayrılışla kurma yine çalışabilir ama işaretçi gösterilemez.",
          "invalid_profile": "Profilde eksik veya geçersiz ayarlar var.",
          "condition_error": "Bir Kurma koşulu değerlendirilemedi.",
          "location_condition_failed": "Bir Kurma koşulu etkin.",
          "already_armed": "Alarm devre dışı olmadığından otomatik kurma isteği yapılmayacak.",
          "waiting_for_departure": "Profil gerçek bir Evde'den Dışarıda'ya geçişi bekliyor.",
          "already_away_no_episode": "Seçilen varlık zaten dışarıda. Eve dönün, ardından yeni bir ayrılış süreci başlatmak için yeniden ayrılın.",
          "grace_active": "Bir ayrılış algılandı ve ek süre çalışıyor.",
          "suppressed": "Elle devre dışı bırakma koruması, bu ayrılış için başka bir otomatik kurma isteğini bastırıyor.",
          "allowed": "Geçerli denetimler geçti.",
          "location_not_away": "Seçilen varlık Evden uzakta değil.",
          "location_not_everyone_away": "Seçilenlerin hepsi henüz uzakta değil.",
          "location_stale": "Varlık verileri çok eski.",
          "location_alarm_not_disarmed": "Alarm devre dışı değil.",
          "paused_alarm_not_disarmed": "Alarm devre dışı olmadığından konum yenileme duraklatıldı. Alarm devre dışı bırakıldığında denetimler sürer.",
          "location_grace_radius_unavailable": "Harita payı önizlemesi için seçilen izleyicinin canlı koordinatları gerekir.",
          "location_within_grace_radius": "Seçilen izleyici görsel olarak Ev bölgesi artı tanılama harita payının içinde.",
          "quick_arm_device_required": "Hızlı Kurma istemini alacak bildirim cihazını seçin.",
          "quick_arm_user_required": "Bu PIN'siz Hızlı Kurma profili tarafından yetkilendirilen RUBISE kullanıcısını seçin.",
          "quick_arm_no_pin_ack_required": "Bu profili etkinleştirmeden önce PIN'siz Hızlı Kurma uyarısını kabul edin.",
          "quick_arm_prompt_failed": "RUBISE Hızlı Kurma istemini gönderemedi.",
          "monitor_only": "Bu profil ayrılış sonucunu kaydeder ama kurmaz veya eylem istemi göndermez.",
          "stale_departure_episode": "Bu Hızlı Kurma eylemi artık geçerli ayrılış süreciyle eşleşmiyor.",
          "notification_target_required": "Bu profili etkinleştirmeden önce en az bir bildirim cihazı veya grubu seçin.",
          "notification_target_unavailable": "Yapılandırılmış ayrılış bildirim hedefinde etkin cihaz yok.",
          "diagnostic_map_margin_only": "Görüntü payı yalnızca görseldir. Home Assistant Evde/Dışarıda durumu esas alınır.",
          "stale_home_verification_disabled": "Bu profil için eski-Evde doğrulaması devre dışı.",
          "fresh_home": "Seçilen telefon veya kişi Evde ve güncellemesi hâlâ taze.",
          "stale_home": "Seçilen telefon veya kişi hâlâ Evde ama yakın zamanda güncellenmedi.",
          "no_companion_refresh_target": "Bu profil için uyumlu bir Companion App bildirim cihazı yapılandırılmamış.",
          "multiple_companion_refresh_targets": "Birden fazla uyumlu Companion App hedefi bulundu. Bir bildirim hedefi seçin.",
          "stale_home_no_refresh_target": "Evde güncellemesi eski, ancak RUBISE'ın yeni güncelleme isteyebileceği uyumlu bir Companion App cihazı yok.",
          "location_refresh_pending": "Bir konum yenileme isteği zaten yanıt bekliyor.",
          "location_refresh_cooldown": "Yakın zamanda bir konum yenilemesi zaten istendi. RUBISE yeniden sormadan önce bekliyor.",
          "location_refresh_no_timely_response": "Home Assistant yenileme komutunu kabul etti, ancak zamanında yanıt penceresinde hiçbir izleyici güncellemesi gözlemlenmedi.",
          "location_refresh_command_received_no_tracker_yet": "Telefon yenileme komutunu almış görünüyor, ancak Home Assistant henüz yeni bir izleyici güncellemesi almadı.",
          "location_refresh_phone_ack_no_tracker_update": "Telefon yenileme komutunu almış görünüyor, ancak geç yanıt penceresi dolmadan önce Home Assistant yeni bir izleyici güncellemesi almadı.",
          "location_refresh_no_phone_ack": "RUBISE telefonun konum yenileme komutunu aldığını doğrulayamadı ve yeni bir izleyici güncellemesi gözlemlenmedi.",
          "location_refresh_no_response": "Geç yanıt penceresi dolmadan önce yeni bir Home Assistant konum güncellemesi gözlemlenmedi.",
          "location_refresh_no_response_final": "Geç yanıt penceresi dolmadan önce hiçbir izleyici güncellemesi gözlemlenmedi.",
          "location_refresh_request_failed": "Home Assistant Companion konum yenileme isteğini reddetti.",
          "tracker_updated_after_refresh": "Home Assistant bu izleyiciyi yenileme isteğinden sonra güncelledi.",
          "tracker_updated_still_home": "İzleyici yenileme isteğinden sonra güncellendi ve hâlâ Evde.",
          "tracker_updated_away": "İzleyici yenileme isteğinden sonra güncellendi ve Dışarıda. Kurma için normal bir Evde'den Dışarıda'ya durum değişikliği hâlâ gerekir.",
          "tracker_updated_unavailable": "İzleyici yenileme isteğinden sonra güncellendi ama bilinmiyor veya kullanılamıyor.",
          "home_update_not_stale": "Seçilen Evde güncellemesi, eski-Evde doğrulaması istemek için yeterince eski değil.",
          "not_home": "Seçilen telefon veya kişi şu anda Evde değil.",
          "companion_location_refresh_unavailable": "Companion konum yenileme bağdaştırıcısı kullanılamıyor.",
          "last_update_trigger_push_notification": "Companion App bir push bildirimi konum güncelleme tetikleyicisi bildirdi.",
          "last_update_trigger_observed": "Companion App son güncelleme tetikleyicisi sensörü yenileme isteğinden sonra değişti.",
          "user_absent": "Bu kişi Yok olarak işaretliyken duraklatıldı. Yokluk bitince kendiliğinden sürer."
        },
        "map": {
          "title": "Ev bölgesi önizlemesi",
          "currentHomeZone": "Geçerli Ev bölgesi",
          "radius": "Yarıçap: {radius} m",
          "homeZoneNeedsAttention": "Ev bölgesi dikkat gerektiriyor. Home Assistant'ta geçerli bir Ev konumu ve yarıçapı olana kadar RUBISE telefon ayrılışıyla kurmayı güvenle kullanamaz.",
          "liveLocationNote": "Canlı konumlar yalnızca bu kurulum önizlemesinde gösterilir ve RUBISE tarafından saklanmaz.",
          "coordinatesUnavailable": "Koordinatlar kullanılamıyor. Bu izleyici şu anda yalnızca bölge durumu sağlıyor.",
          "coordinatesUnavailableShort": "Harita işaretçisi kullanılamıyor: bu izleyici yalnızca bölge durumu sağlıyor.",
          "lastUpdated": "Son güncelleme",
          "updatedSeconds": "{seconds} sn önce güncellendi",
          "accuracy": "Doğruluk +/- {meters} m",
          "diagnosticOnly": "Harita yalnızca tanılama amaçlıdır; otomasyon için Home Assistant varlık durumu esas alınır.",
          "markerAvailable": "Harita önizlemesi kullanılabilir",
          "noSelectedTrackers": "Henüz seçilmiş izleyici yok."
        },
        "test": {
          "safeReadiness": "Güvenli hazırlık testini çalıştır",
          "simulateDeparture": "Ayrılışı simüle et",
          "noAlarmActionPerformed": "Hiçbir alarm eylemi yapılmadı.",
          "wouldRequest": "Test kurma isterdi",
          "wouldNotRequest": "Test kurmazdı",
          "simulationComplete": "Simülasyon tamamlandı",
          "simulationWouldArm": "RUBISE şunu isterdi: {action}"
        },
        "setup": {
          "title": "Telefon ayrılışıyla kurmayı ayarla",
          "subtitle": "RUBISE, Home Assistant'ın Ev bölgesini ve varlık bilgilerini kullanır. Harici bir harita sağlayıcısı kullanmaz ve asla otomatik olarak devre dışı bırakmaz.",
          "homeBoundary": "1. Ev sınırınız",
          "homeBoundaryIntro": "RUBISE kendi harita sınırını oluşturmaz. Home Assistant'ın Ev bölgesi merkezini ve yarıçapını kullanır, ardından yapılandırılan kişiyi veya telefonu Evde'den Dışarıda'ya geçiş için izler.",
          "openZoneSettings": "Home Assistant bölge ayarlarını aç",
          "zoneSteps": {
            "openSettings": "Home Assistant Ayarlar'ı açın.",
            "openZones": "Alanlar, etiketler ve bölgeler'i açın.",
            "selectHome": "Ev bölgesini seçin.",
            "adjust": "Gerekirse harita konumunu, GPS koordinatlarını veya yarıçapı düzenleyin.",
            "save": "Kaydedin, ardından RUBISE'a dönüp bu kontrol listesini yenileyin."
          },
          "phoneTracking": "2. Telefon konum takibini ayarlayın",
          "phoneTrackingIntro": "Güvenilir ayrılış algılaması için Home Assistant'ın telefondan arka plan konum güncellemeleri alması gerekir.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Home Assistant Companion App'i kurun ve oturum açın.",
          "iphoneAlways": "iOS Ayarlar'da Konum Erişimi: Her Zaman seçeneğine izin verin.",
          "iphonePrecise": "Kesin Konum'u açık tutun.",
          "androidTitle": "Android",
          "androidInstall": "Home Assistant Companion App'i kurun ve oturum açın.",
          "androidAlways": "Konuma her zaman izin verin ve konum hizmetlerini açık tutun.",
          "androidBackground": "Companion App'te Arka Plan Konumu ve Bölge Tabanlı Takibi etkinleştirin.",
          "confirmTracker": "Telefonun Home Assistant'ta göründüğünü doğrulayın.",
          "mapPrivacy": "Ayrılışla kurma, Evde/Dışarıda bölge durumunu kullanabilir. Tam koordinatlar yalnızca canlı kurulum haritası işaretçisi için gerekir.",
          "personSetup": "3. Home Assistant Kişisi oluşturun veya kontrol edin",
          "personIntro": "Bir hane üyesinin birden fazla izleyicisi olduğunda Home Assistant Kişisi önerilir. Doğrudan telefon ayrılışı davranışı için belirli bir device_tracker da seçebilirsiniz.",
          "openPeopleSettings": "Home Assistant Kişiler ayarlarını aç",
          "personCaution": "Dikkat: Bir Kişi, Wi-Fi veya yönlendirici varlığı gibi sabit bir izleyici içeriyorsa Home Assistant bu Kişiyi telefon GPS izleyicisinden daha uzun süre Evde tutabilir.",
          "createProfile": "4. RUBISE'ın ne zaman kurma isteyeceğini seçin",
          "createProfileIntro": "Hane rutininize uyan tetikleme biçimini seçin.",
          "specificExample": "Seçilen kişi Evden ayrılır, ek süre tamamlanır, ardından RUBISE Dışarıda Kur ister. Diğer hane üyeleri, Kurma koşulu olarak eklenmedikçe bunu engellemez.",
          "anyExample": "Evden ayrılan ilk seçili kişi veya telefon profili başlatabilir.",
          "everyoneExample": "RUBISE, ek süreyi başlatmadan önce seçilenlerin hepsinin uzakta olmasını bekler.",
          "anyWarning": "Başka biri hâlâ evdeyken seçilen herhangi bir kişi kurabilir. Dikkatli kullanın.",
          "safetyBehavior": "5. Telefon ayrıldıktan sonra ne olur",
          "lifecycle": "Telefon Evde -> telefon Home Assistant Ev bölgesinden ayrılır -> ek süre başlar -> RUBISE güvenlik koşullarını denetler -> RUBISE normal kurmayı bir kez ister.",
          "graceExplanation": "Ek süre: Bölgenin dışına kısa bir çıkışta veya eve hızlı bir dönüşte alarmın kurulmaması için kurmadan önce bekler. İsteğe bağlı eski-Evde doğrulaması uyumlu bir Companion App telefonundan bir kez yeni güncelleme isteyebilir, ancak kurmayı yalnızca gerçek bir Evde'den Dışarıda'ya durum değişikliği başlatabilir.",
          "alreadyArmedProtection": "Zaten kurulu koruması: RUBISE otomatik kurmayı yalnızca alarm Devre dışıyken ister.",
          "manualDisarmProtection": "Elle devre dışı bırakma koruması: otomatik ayrılış kurmasından sonra, elle devre dışı bırakma, kişi eve dönüp yeniden ayrılana kadar başka bir denemeyi engeller.",
          "safeTest": "6. Gerçek kurmayı etkinleştirmeden önce test edin",
          "realWorldTest": "Denetimli gerçek dünya testi",
          "realSteps": {
            "enableAfterSafe": "Özelliği yalnızca güvenli testler geçtikten sonra etkinleştirin.",
            "shortGrace": "1 dakika gibi kısa, geçici bir ek süre ayarlayın.",
            "disarmed": "Alarmın devre dışı olduğundan ve normal şekilde devre dışı bırakabildiğinizden emin olun.",
            "leave": "Seçilen telefonla Ev bölgesinden ayrılın.",
            "confirm": "Ek süre tamamlanana kadar Ev bölgesinin dışında bekleyin ve RUBISE'ın seçilen kurma modunu istediğini doğrulayın.",
            "disarm": "Dönün veya devre dışı bırakmak için yetkili bir elle kimlik bilgisi kullanın.",
            "noSecondArm": "Telefon uzakta kaldıkça ikinci bir otomatik kurma isteğinin gelmediğini doğrulayın."
          },
          "realCaution": "Alarmın kurulması birini şaşırtabilecekken gerçek bir ayrılış testi yapmayın.",
          "troubleshooting": "7. Sık karşılaşılan sorunlar",
          "reliabilityRefresh": "İsteğe bağlı eski-Evde doğrulaması, Evde'de takılmış görünen uyumlu bir Companion App telefonundan bir kez yeni güncelleme isteyebilir. Yenileme yanıtı alarmı asla kendi başına kurmaz.",
          "androidPrecise": "Kesin konumu açık tutun.",
          "androidSingleAccurate": "Tek Doğru Konum sensörünü etkinleştirin ve çok katı bir doğruluk koşulundan kaçının.",
          "androidNotifications": "Sessiz konum yenileme komutunun uygulamaya ulaşabilmesi için bildirimlere izin verin.",
          "androidBattery": "Home Assistant uygulaması için pil optimizasyonunu kapatın veya kısıtlamasız olarak ayarlayın.",
          "androidBackgroundData": "Home Assistant uygulaması için arka planda mobil veriye izin verin.",
          "androidChecklist": "Android kontrol listesi",
          "iosChecklist": "iPhone / iPad kontrol listesi",
          "iosBackgroundRefresh": "Varsa Arka Planda Uygulama Yenileme'yi açık tutun.",
          "iosNotifications": "Home Assistant uygulamasından gelen bildirimlere izin verin.",
          "remoteAccess": "Home Assistant'a uzaktan erişimin Wi-Fi dışında çalıştığını doğrulayın.",
          "remoteAccessWarning": "Güncellemeler Wi-Fi'da çalışıyor ama Wi-Fi dışında çalışmıyorsa Companion App harici URL'sini, Home Assistant Cloud'u veya uzaktan erişimi, mobil veri iznini ve TLS/SSL bağlantısını kontrol edin.",
          "refreshTroubleshooting": "Yenileme neden çalışmayabilir",
          "refreshTroubleshootingIntro": "RUBISE, Companion App'ten konum güncellemesi isteyebilir. Telefon, işletim sistemi, ağ ve uygulama izinleri güncellemeyi yine de reddedebilir, geciktirebilir veya atlayabilir. RUBISE yalnızca Home Assistant yeni bir izleyici durumu aldıktan sonra harekete geçer.",
          "refreshTarget": "Yenileme komutu hedefi",
          "refreshTargetUnavailable": "Bu profil için şu anda uyumlu bir Companion App bildirim hedefi çözümlenmedi.",
          "refreshWatchedEntities": "İzlenen izleyici yanıtı",
          "refreshWatchedUnavailable": "Henüz yenilemeye uygun bir izleyici çözümlenmedi.",
          "directServiceIntro": "Home Assistant Companion'ın kendisinin yanıt verip vermediğini doğrulamak için bunu Home Assistant Geliştirici Araçları -> Hizmetler'de çalıştırın:",
          "directServiceAfter": "Çalıştırdıktan sonra cihaz izleyicisinin güncellenip güncellenmediğini, Companion son güncelleme tetikleyicisinin Push Bildirimi'ne değişip değişmediğini ve telefonun Wi-Fi dışında Home Assistant'a ulaşıp ulaşamadığını kontrol edin.",
          "directServiceNeedsProfile": "Mobil hedefi için tam bir Home Assistant hizmet çağrısı oluşturmak üzere bir profil oluşturun veya seçin."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon Evden hiç ayrılmıyor",
            "body": "Arka plan konum iznini, Companion App konum takibini, Android Bölge Tabanlı Takibi, iPhone Her Zaman ve Kesin Konumu, seçilen varlığı ve Home Assistant'ın telefon uzaktayken güncelleme alıp almadığını kontrol edin."
          },
          "markerMissing": {
            "title": "Telefon işaretçisi haritada görünmüyor",
            "body": "İzleyici tam koordinatlar yerine yalnızca bölge adları gönderiyor olabilir. Ayrılışla kurma yine de Evde/Dışarıda durumunu kullanabilir."
          },
          "personStaysHome": {
            "title": "Telefon ayrıldıktan sonra Kişi Evde kalıyor",
            "body": "Kişi, Wi-Fi, Bluetooth veya yönlendirici varlığı gibi sabit bir izleyici kullanıyor olabilir. Telefona özgü ayrılış davranışı için telefonun device_tracker'ını doğrudan seçin."
          },
          "needsAttention": {
            "title": "Profil Dikkat gerekiyor gösteriyor",
            "body": "Profil durum ayrıntılarını açın. RUBISE, eksik varlık, kullanılamayan varlık, eski güncelleme, eksik Ev bölgesi, geçersiz koşul veya uygun olmayan alarm durumu gibi tam sorunu göstermelidir."
          },
          "didNotArm": {
            "title": "Kurmadı",
            "body": "RUBISE başladıktan sonra gerçek bir Evde'den Dışarıda'ya geçişin olduğunu, ek sürenin tamamlandığını, alarmın Devre dışı olduğunu, hiçbir Kurma koşulunun eşleşmediğini, konum verisinin taze olduğunu ve seçilen modun normal kurma denetimlerinden geçtiğini kontrol edin."
          }
        },
        "liveMap": {
          "action": "Canlı konum testi",
          "actionShort": "Canlı test",
          "openForProfile": "Bu profil için canlı konum testini aç",
          "title": "Canlı Ev Bölgesi Testi",
          "description": "Telefon Ayrılışıyla Kurma'nın kullandığı Home Assistant Ev bölgesini ve canlı cihaz konumlarını doğrulayın.",
          "safetyNote": "Bu yalnızca canlı bir tanılama görünümüdür. Alarm durumunu asla değiştirmez ve RUBISE konum geçmişini saklamaz.",
          "trackedOnly": "Yalnızca izlenen cihazlar",
          "allLocationDevices": "Konum özelliği olan tüm HA cihazları",
          "deviceScope": "Konum cihazı kapsamı",
          "homeZone": "Ev bölgesi",
          "devices": "Cihazlar ve izleme durumu",
          "available": "Kullanılabilir",
          "unavailable": "Kullanılamıyor",
          "needsAttention": "Dikkat gerekiyor",
          "radius": "Yarıçap",
          "sourceHomeAssistant": "Kaynak: Home Assistant",
          "centerConfigured": "Merkez yapılandırıldı",
          "coordinatesHidden": "Koordinatlar RUBISE tanılamasında gizlidir.",
          "homeZoneNeedsAttention": "Home Assistant kullanılabilir bir Ev bölgesi konumu ve yarıçapı sağlamadı.",
          "liveDiagnosticOnly": "Yalnızca canlı tanılama",
          "diagnosticOnly": "Yalnızca görsel tanılama. Ayrılışla kurma için Home Assistant varlık durumu esas alınır.",
          "coordinatesAvailable": "Koordinatlar kullanılabilir",
          "coordinatesUnavailable": "Koordinatlar kullanılamıyor",
          "mapPreviewLimited": "Harita önizlemesi sınırlı",
          "nativeRendererUnavailable": "Yerel harita oluşturucu kullanılamıyor",
          "fallbackDiagram": "Ev Bölgesi Konum Diyagramı",
          "retryRenderer": "Harita oluşturucuyu yeniden dene",
          "copySafeDiagnostics": "Güvenli tanılamayı kopyala",
          "copied": "Kopyalandı",
          "refreshState": "Canlı durumu yenile",
          "profileSelector": "Test profili",
          "allProfiles": "Tüm profiller",
          "trackedByRubise": "RUBISE tarafından izlenen",
          "trackedByProfile": "{profile} tarafından izlenen",
          "diagnosticsOnly": "Yalnızca tanılama",
          "lastUpdated": "Son güncelleme",
          "updatedSeconds": "{seconds} sn önce güncellendi",
          "updatedMinutes": "{minutes} dk önce güncellendi",
          "updatedHours": "{hours} sa önce güncellendi",
          "updatedDays": "{days} gün önce güncellendi",
          "unknownAge": "Son güncelleme bilinmiyor",
          "accuracy": "Doğruluk +/- {meters} m",
          "notStored": "Canlı konumlar yalnızca bu kurulum önizlemesinde gösterilir ve RUBISE tarafından saklanmaz.",
          "noProfiles": "Henüz yapılandırılmış etkin telefon ayrılışı profili yok.",
          "noEntities": "Bu seçim için görünür konum özellikli varlık yok.",
          "noMarkerExplanation": "Ayrılışla kurma yine de Evde/Dışarıda durumunu kullanabilir, ancak canlı işaretçi kullanılamıyor.",
          "visualOnly": "Tanılama diyagramı",
          "insideVisual": "Görsel olarak Ev bölgesinin içinde",
          "outsideVisual": "Görsel olarak Ev bölgesinin dışında",
          "mapUnavailable": "Harita önizlemesi kullanılamıyor. Telefon Ayrılışıyla Kurma etkilenmez.",
          "diagnosticListAvailable": "Canlı tanılama listesi hâlâ kullanılabilir ve hiçbir alarm eylemi yapılmayacak.",
          "readinessResult": "Hazırlık sonucu",
          "simulationResult": "Ayrılış simülasyonu",
          "unnamedProfile": "Adsız profil",
          "stale": "Eski",
          "states": {
            "home": "Evde",
            "not_home": "Dışarıda",
            "away": "Dışarıda",
            "unknown": "Bilinmiyor",
            "unavailable": "Kullanılamıyor",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Geçmiş anlık görüntü",
          "historicalDiagnosticSnapshot": "Geçmiş tanılama anlık görüntüsü. Home Assistant canlı durumu esas alınır.",
          "takeoverPending": "Farklı bir Home Assistant kullanıcısından yeniden bağlanma bu cihaz tarafından {{time}} tarihinde doğrulandı. Hiçbir yetki aktarılmadı. Hesabı inceleyin ve değişiklik beklenmiyorsa bu kaydı iptal edin.",
          "orphanedTransport": "Değiştirilen Home Assistant mobil uygulama aktarımı otomatik olarak silinemedi. RUBISE yetkisi yok; bakım sırasında eski Home Assistant cihaz girişini kaldırın.",
          "denyRoleRequest": "Rol isteğini reddet",
          "roleRequestPending": "İstenen rol: {{role}}. Cihaz kurulumunda bu istek çözülene kadar alarm denetimleri duraklatılır.",
          "denyRoleConfirm": "{{role}} isteği reddedilsin mi? Geçerli onaylı rol ve cihaz kaydı korunur."
        },
        "graceRadiusSummary": "+ {distance} {unit} harita payı",
        "units": {
          "meters": "Metre",
          "feet": "Fit",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Otomatik kur",
          "quickArmPrompt": "Hızlı kurma bildirimi gönder",
          "monitorOnly": "Yalnızca izle",
          "help": "Ayrılma ek süresi tamamlandıktan ve tüm güvenlik denetimleri geçtikten sonra ne olacağını seçin."
        },
        "noNotificationDestination": "Henüz yapılandırılmış bildirim cihazı yok.",
        "quickArm": {
          "title": "Hızlı Kurma bildirimi",
          "description": "Otomatik kurmak yerine ayrılan kişiye bir bildirim düğmesi gönderin.",
          "requirePin": "PIN iste",
          "noPin": "PIN isteme",
          "noPinWarning": "PIN'siz Hızlı Kurma, bu cihazın PIN girmeden seçilen kurma modunu istemesine izin verir. Yalnızca güvenilir kişisel bir cihazda kullanın.",
          "noPinAck": "Bu güvenilir cihazın, mevcut ayrılış süreci boyunca PIN olmadan bu kurma modunu isteyebileceğini anlıyorum."
        },
        "confirmation": {
          "title": "Kurma onayı",
          "description": "Ayrılış kurma isteği başarılı olduktan veya engellendikten sonra sonucu kimin alacağını seçin.",
          "phoneArmingDevices": "Telefonla kurma olan tüm telefonlar",
          "initiatorOnly": "Yalnızca ayrılan veya başlatan cihaz",
          "initiatorPlusSelected": "Ayrılan veya başlatan cihaz artı seçilen alıcılar",
          "selectedRecipients": "Yalnızca seçilen alıcılar",
          "allEnabledDevices": "Etkin tüm bildirim cihazları"
        },
        "blockedRoute": {
          "off": "Kapalı",
          "initiatorOnly": "Yalnızca ayrılan veya başlatan cihaz",
          "fallback": "Seçilen yedek alıcılar"
        },
        "notificationRouting": {
          "title": "Bildirim yönlendirme",
          "description": "RUBISE'ın bu profil için Hızlı Kurma istemlerini ve ayrılış kurma sonuçlarını nereye göndereceğini seçin.",
          "required": "Bu profilin etkinleştirilebilmesi için bir bildirim hedefine ihtiyacı var.",
          "help": "Otomatik Kurma ve Hızlı Kurma profilleri, etkilenen ayrılış cihazını veya seçilen rotayı her zaman bilgilendirir. Yalnızca izleme profilleri sessiz kalabilir.",
          "enabledDevices": "etkin cihaz"
        },
        "reliability": {
          "title": "Konum güvenilirliği",
          "description": "Home Assistant yakın zamanda güncelleme almadığı için Evde'de takılmış görünen telefonlar için isteğe bağlı denetimler. Bu denetimler asla kendi başlarına kurmaz.",
          "summary": "eski denetimi {minutes} dk",
          "staleHomeVerification": "Eski Evde güncellemelerini doğrula",
          "staleHomeHelp": "Seçilen telefon hâlâ Evdeyken ve yakın zamanda güncellenmemişken RUBISE, uyumlu bir Companion App cihazından yeni bir konum güncellemesi isteyebilir.",
          "maxHomeAgeMinutes": "En fazla Evde güncelleme yaşı (dakika)",
          "minRefreshIntervalMinutes": "En kısa yenileme aralığı (dakika)",
          "responseWindowSeconds": "Yanıt penceresi (saniye)",
          "lateWindowMinutes": "Geç yanıt penceresi (dakika)",
          "wifiHint": "Wi-Fi bağlantı kesilmesini yenileme ipucu olarak kullan",
          "wifiHintHelp": "Yalnızca isteğe bağlı ipucu. Wi-Fi durumu değişikliği yeni bir telefon güncellemesi isteyebilir, ancak asla ayrılış sayılmaz.",
          "wifiStatusEntity": "Wi-Fi durum varlığı",
          "wifiHintNotice": "Wi-Fi bağlantı durumunu temsil eden bir ikili sensör veya yardımcı kullanın. Bu asla bir kurma tetikleyicisi değildir.",
          "notifyOnStale": "Evde güncellemesi eskidiğinde bildir",
          "notifyOnRefreshFailure": "Yenileme isteği başarısız olduğunda bildir",
          "notifyOnRecovery": "Eski bir izleyici düzeldiğinde bildir",
          "requestLocationUpdate": "Telefon konum güncellemesi iste",
          "testAction": "Güvenilirliği test et",
          "testResult": "Güvenilirlik testi",
          "refreshResult": "Konum yenileme isteği",
          "refreshRequested": "Companion konum güncellemesi istendi. Zamanında izleyici güncellemesi için {seconds} sn'ye kadar bekleniyor; geç yanıtlar sonradan yine eşleştirilir.",
          "diagnosticOnly": "Yenileme sonucu yalnızca tanılama amaçlıdır. Kurma yine normal bir Evde'den Dışarıda'ya durum değişikliği gerektirir.",
          "fullTestAction": "Tam Companion konum yenileme testini çalıştır",
          "fullTestRunning": "Tam yenileme testi çalışıyor. Bu, zamanında izleyici yanıtı için {seconds} sn'ye kadar bekleyebilir.",
          "target": "Hedef: {target}",
          "commandLabel": "Komut: {command}",
          "stagePreflight": "Ön denetim",
          "stageNotify": "Bildirim hizmeti çağrısı",
          "stageReceipt": "Companion alındısı",
          "stageUpdateTrigger": "Son güncelleme tetikleyicisi",
          "stageTracker": "İzleyici güncellemesi",
          "stageResult": "Sonuç",
          "stagePassed": "Geçti",
          "notifyAccepted": "{service} aracılığıyla Home Assistant tarafından kabul edildi.",
          "receiptRequested": "Alındı istendi. Bildirim Geçmişi, bir Companion alındı olayının bu komutla eşleşip eşleşmediğini gösterecek.",
          "receiptNotRequested": "Bu hedef için alındı istenmedi.",
          "triggerEntitiesWatched": "İzlenen olası son güncelleme tetikleyici sensörü: {count}.",
          "triggerUnavailable": "Bu profille güvenle ilişkilendirilmiş bir Companion son güncelleme tetikleyici sensörü yok.",
          "trackerTimely": "İzleyici, {seconds} sn sonra zamanında pencere içinde güncellendi.",
          "trackerLate": "İzleyici, {seconds} sn sonra geç güncellendi.",
          "noTimelyResponse": "{seconds} sn içinde izleyici güncellemesi gözlemlenmedi. Geç yanıtlar yine de izleniyor.",
          "noResponse": "{minutes} dakikalık geç yanıt penceresi dolmadan önce izleyici güncellemesi gözlemlenmedi.",
          "waitingForTracker": "Zamanında izleyici güncellemesi için {seconds} sn'ye kadar bekleniyor.",
          "watchedTrackers": "İzlenen izleyici yanıt varlıkları: {entities}"
        },
        "history": {
          "title": "Telefon ayrılışı etkinlik geçmişi",
          "description": "Son Telefon Ayrılışıyla Kurma kararları, izleyici güncellemeleri, yenileme istekleri, ek süreler ve kurma sonuçları. Bu günlük yalnızca tanılama amaçlıdır ve kurmayı asla denetlemez.",
          "unavailable": "Telefon ayrılışı etkinlik geçmişi geçici olarak kullanılamıyor.",
          "capacityWarning": "Güvenlik sınırına ulaşıldığı için eski telefon ayrılışı etkinlik kayıtları temizlendi.",
          "retention": "Saklama",
          "retentionHelp": "Kayıtlar seçilen saklama süresinden sonra otomatik olarak temizlenir.",
          "days": "{count} gün",
          "coordinatePolicy": "Koordinat anlık görüntüleri",
          "coordinatePolicyHelp": "Varsayılan hiçbiri. Yaklaşık ve tam anlık görüntüler isteğe bağlı sorun giderme verileridir ve toplu geçmişte, bildirimlerde veya günlüklerde asla gösterilmez.",
          "detailedUpdates": "Ayrıntılı izleyici güncellemelerini kaydet",
          "detailedUpdatesHelp": "Etkinleştirildiğinde özet etkinliğe ek olarak anlamlı izleyici güncelleme gözlemleri tutulur.",
          "coordinateScope": "Koordinat yakalama kapsamı",
          "profileSection": "Etkinlik geçmişi",
          "profileSectionHelp": "Bu profilin ek izleyici güncellemelerini kaydedip kaydetmeyeceğini veya genel koordinat anlık görüntü ilkesini geçersiz kılıp kılmayacağını seçin.",
          "profileDetailedUpdates": "Bu profil için ayrıntılı güncellemeleri kaydet",
          "profileDetailedUpdatesHelp": "Her profil için ayrıntılı yakalamayı etkinleştirmeden tek bir telefon veya kişiyi tanılarken bunu kullanın.",
          "profileCoordinatePolicy": "Profil koordinat anlık görüntü ilkesi",
          "profileCoordinatePolicyHelp": "Genel, sistem genelindeki Telefon Ayrılışı Etkinlik Geçmişi ayarını kullanır.",
          "clearConfirm": "Telefon Ayrılışı Etkinlik Geçmişi temizlensin mi? Alarm geçmişi, bildirim geçmişi ve profil ayarları etkilenmez.",
          "retry": "Yeniden dene",
          "downloadSnapshot": "Geçmiş anlık görüntüsünü indir",
          "downloadSnapshotFailed": "Telefon Ayrılışı Etkinlik Geçmişi anlık görüntüsü indirilemedi.",
          "downloadSnapshotPrivacy": "Bu tanılama anlık görüntüsü yalnızca güvenli toplu geçmiş görünümünü içerir. Tam koordinatlar, PIN'ler, etiketler, kimlik bilgileri, bildirim belirteçleri ve ham izleyici veri yükleri dahil değildir.",
          "clear": "Etkinlik geçmişini temizle",
          "loadMore": "Daha fazla yükle",
          "noRecords": "Bu görünümle eşleşen telefon ayrılışı etkinlik kaydı yok.",
          "unknownProfile": "Bilinmeyen profil",
          "noReason": "Ek neden kaydedilmedi.",
          "coordinatesStored": "Koordinat anlık görüntüsü saklandı",
          "coordinatesHidden": "Koordinat anlık görüntüsü yok",
          "coordinatesHiddenHelp": "Koordinatlar bu kayıt için devre dışı, Home Assistant'tan kullanılamıyor veya ilke tarafından gizli.",
          "coordinateSnapshotVisible": "Koordinat anlık görüntüsü, açıkça etkinleştirildiği için yalnızca bu ayrıntı görünümünde görünür.",
          "ranges": {
            "1": "Son 24 saat",
            "7": "Son 7 gün",
            "30": "Son 30 gün",
            "90": "Son 90 gün"
          },
          "filters": {
            "timeRange": "Zaman aralığı",
            "profile": "Profil",
            "entity": "Kişi veya izleyici",
            "category": "Kategori",
            "outcome": "Sonuç",
            "detailLevel": "Ayrıntı",
            "coordinates": "Koordinatlar",
            "allProfiles": "Tüm profiller",
            "allEntities": "Tüm kişiler ve izleyiciler",
            "allCategories": "Tüm kategoriler",
            "allOutcomes": "Tüm sonuçlar",
            "allDetails": "Özet ve ayrıntılı",
            "allCoordinates": "Tüm koordinat durumları",
            "withCoordinates": "Koordinat anlık görüntüsü olanlar",
            "withoutCoordinates": "Koordinat anlık görüntüsü olmayanlar",
            "clear": "Filtreleri temizle"
          },
          "summary": {
            "total": "Toplam {count}",
            "success": "Başarılı: {count}",
            "failure": "Başarısız: {count}",
            "blocked": "Engellenen: {count}",
            "cancelled": "İptal edilen: {count}",
            "with_coordinates": "Koordinatlı: {count}"
          },
          "categories": {
            "tracker": "İzleyici",
            "refresh": "Konum yenileme",
            "episode": "Ayrılış süreci",
            "grace": "Ek süre",
            "arm": "Kurma isteği",
            "quick_arm": "Hızlı Kurma",
            "profile": "Profil",
            "system": "Sistem"
          },
          "outcomes": {
            "success": "Başarılı",
            "failure": "Başarısız",
            "blocked": "Engellendi",
            "skipped": "Atlandı",
            "cancelled": "İptal edildi",
            "info": "Bilgi",
            "pending": "Beklemede",
            "no_timely_response": "Zamanında yanıt yok",
            "no_response": "Yanıt yok"
          },
          "detailLevels": {
            "summary": "Özet",
            "detailed": "Ayrıntılı"
          },
          "coordinatePolicies": {
            "global": "Genel ayarı kullan",
            "none": "Koordinatları saklama",
            "approximate": "Yaklaşık anlık görüntüleri sakla",
            "exact": "Tam anlık görüntüleri sakla"
          },
          "coordinateScopes": {
            "significant": "Yalnızca önemli olaylar",
            "detailed": "Özet ve ayrıntılı güncellemeler"
          },
          "events": {
            "tracker_state_changed": "İzleyici durumu değişti",
            "tracker_update_observed": "İzleyici güncellemesi gözlemlendi",
            "tracker_stale_detected": "İzleyici eskidi",
            "tracker_recovered": "İzleyici düzeldi",
            "wifi_hint_detected": "Wi-Fi ayrılış ipucu algılandı",
            "wifi_hint_ignored": "Wi-Fi ayrılış ipucu yok sayıldı",
            "location_refresh_planned": "Konum yenileme planlandı",
            "location_refresh_preflight_blocked": "Konum yenileme ön denetimi engellendi",
            "location_refresh_requested": "Konum yenileme istendi",
            "location_refresh_accepted": "Konum yenileme kabul edildi",
            "location_refresh_failed": "Konum yenileme başarısız oldu",
            "location_refresh_receipt_confirmed": "Konum yenileme alındısı doğrulandı",
            "location_refresh_command_accepted": "Konum yenileme komutu kabul edildi",
            "location_refresh_command_failed": "Konum yenileme komutu başarısız oldu",
            "location_refresh_update_trigger_observed": "Konum güncelleme tetikleyicisi gözlemlendi",
            "location_refresh_tracker_response_timely": "Zamanında izleyici yanıtı gözlemlendi",
            "location_refresh_tracker_response_late": "Geç izleyici yanıtı gözlemlendi",
            "location_refresh_no_timely_response": "Zamanında yanıt yok",
            "location_refresh_command_received_no_tracker_yet": "Komut alındı, izleyici bekleniyor",
            "location_refresh_phone_ack_no_tracker_update": "Telefon onayladı ama izleyici güncellenmedi",
            "location_refresh_no_phone_ack": "Telefon onayı yok",
            "location_refresh_no_response_final": "Geç pencere dolmadan yanıt yok",
            "location_refresh_paused_alarm_not_disarmed": "Alarm devre dışı olmadığından konum yenileme duraklatıldı",
            "location_refresh_response_fresh": "Yeni konum güncellemesi gözlemlendi",
            "location_refresh_response_late": "Geç konum güncellemesi gözlemlendi",
            "location_refresh_no_response": "Konum yenileme yanıtı yok",
            "departure_episode_started": "Ayrılış süreci başladı",
            "departure_grace_started": "Ayrılış ek süresi başladı",
            "departure_grace_cancelled": "Ayrılış ek süresi iptal edildi",
            "departure_grace_completed": "Ayrılış ek süresi tamamlandı",
            "quick_arm_prompt_sent": "Hızlı Kurma istemi gönderildi",
            "quick_arm_action_used": "Hızlı Kurma eylemi kullanıldı",
            "auto_arm_requested": "Otomatik kurma istendi",
            "arm_request_accepted": "Kurma isteği kabul edildi",
            "arm_request_blocked": "Kurma isteği engellendi",
            "arm_request_failed": "Kurma isteği başarısız oldu",
            "arm_request_skipped_already_armed": "Alarm zaten kurulu olduğundan kurma isteği atlandı",
            "profile_paused": "Profil duraklatıldı",
            "profile_resumed": "Profil sürdürüldü",
            "profile_needs_attention": "Profil dikkat gerektiriyor",
            "history_capacity_cleanup": "Geçmiş kapasitesi temizliği"
          },
          "detailTitle": "Telefon ayrılışı etkinlik ayrıntıları",
          "detail": {
            "event": "Olay",
            "time": "Zaman",
            "outcome": "Sonuç",
            "profile": "Profil",
            "entity": "Kişi veya izleyici",
            "state": "Durum değişikliği",
            "category": "Kategori",
            "detailLevel": "Ayrıntı düzeyi",
            "reason": "Neden",
            "coordinates": "Koordinat anlık görüntüsü",
            "safeSummaryParams": "Güvenli özet verileri",
            "safeDiagnostics": "Güvenli tanılama",
            "privacyNote": "Bu ayrıntı görünümü PIN'leri, etiketleri, kimlik bilgilerini, bildirim belirteçlerini veya ham izleyici veri yüklerini asla saklamaz. Koordinat anlık görüntüleri yalnızca açıkça etkinleştirildiğinde görünür."
          },
          "disabledNotice": "Telefon Ayrılışı Etkinlik Geçmişi duraklatıldı. Telefon Ayrılışıyla Kurma normal çalışmaya devam eder, ancak yeni tanılama etkinliği kaydedilmez.",
          "enabled": "Telefon Ayrılışı Etkinlik Geçmişini kaydet",
          "enabledHelp": "Varlık değişiklikleri, yenileme istekleri, ek süreler ve ayrılışla kurma sonuçları için kısa bir tanılama geçmişi tutar.",
          "longRetentionConfirm": "Uzun saklama, hane rutinlerini açığa çıkarabilir ve depolamayı hızla büyütebilir. Bu saklama süresiyle devam edilsin mi?",
          "exactCoordinatesConfirm": "Tam konum anlık görüntüleri hane seyahat örüntülerini açığa çıkarabilir ve temizlenene kadar yerel olarak saklanır. Tam koordinat saklama etkinleştirilsin mi?",
          "viewOnMap": "Ev bölgesi test haritasında görüntüle",
          "open": "Etkinlik geçmişini aç",
          "modalTitle": "Telefon Ayrılışı Etkinlik Geçmişi",
          "modalDescription": "Tam günlüğü ana sayfaya yüklemeden son izleyici güncellemelerini, yenileme isteklerini, ek süreleri ve ayrılışla kurma sonuçlarını inceleyin.",
          "settings": "Geçmiş ayarları",
          "advancedFilters": "Filtreler",
          "calendarView": "Takvim görünümü",
          "monthPrevious": "Önceki ay",
          "monthNext": "Sonraki ay",
          "calendarUnavailable": "Takvim görünümü geçici olarak kullanılamıyor.",
          "coordinateMarker": "{count} konum",
          "selectedDay": "Seçilen gün: {day}",
          "noActivityForDay": "Bu gün için telefon ayrılışı etkinliği kaydedilmedi.",
          "lastActivity": "Son etkinlik",
          "noRecentActivity": "Yakın zamanda etkinlik yok",
          "viewActivity": "Etkinliği görüntüle",
          "closeDetail": "Ayrıntıyı kapat",
          "weekdays": {
            "sun": "Paz",
            "mon": "Pzt",
            "tue": "Sal",
            "wed": "Çar",
            "thu": "Per",
            "fri": "Cum",
            "sat": "Cmt"
          }
        },
        "warning": {
          "title": "Telefon konumu gecikebilir",
          "body": "Telefon Ayrılışıyla Kurma, Home Assistant varlık güncellemelerine bağlıdır. Telefonlar pil, mobil veri, işletim sistemi veya Companion App sınırlamaları nedeniyle arka plan GPS güncellemelerini geciktirebilir. Güvenmeden önce bu özelliği kendi telefonunuzla test edin.",
          "learnMore": "Kurulum ve test kılavuzunu aç",
          "dismissForever": "Bir daha gösterme",
          "dismissConfirmBody": "Bu Telefon Ayrılışıyla Kurma güvenilirlik uyarısı gizlensin mi? Sistem > Arayüz Ayarları'ndan yeniden gösterebilirsiniz."
        },
        "departureSystem": {
          "peerRefresh": "Biri ayrıldığında diğer telefonlardan yeni konum iste",
          "peerRefreshHelp": "Kurma, ek süreden sonra yanıtları için en fazla 60 saniye bekler. Konum güncellemeleri kapalı telefonlara asla sorulmaz.",
          "state": {
            "home": "Evde",
            "away": "Dışarıda",
            "unknown": "Bilinmiyor",
            "absent": "Yok"
          },
          "unknownPhone": "bir telefon",
          "wifiModes": {
            "wifi_only": "Yalnızca Wi-Fi",
            "wifi_or_location": "Wi-Fi veya konum",
            "wifi_and_location": "Wi-Fi ve konum (en güvenlisi)"
          },
          "householdTitle": "Hane denetimi",
          "reportingZones": "Yalnızca bölge güncellemeleri",
          "createdOn": "{name} üzerinde oluşturuldu",
          "reportingOff": "Konum güncellemeleri kapalı",
          "exempt": "Hane denetimini yok sayar",
          "extraPeople": "Şu kişileri de say:",
          "reportingInterval": "Her {minutes} dakikada bir güncelleme",
          "homeNetworks": "{count} ev Wi-Fi ağı",
          "departureGrace": "Ayrılma aralığı: {meters} m",
          "wifiArming": "Ev Wi-Fi ile kurma",
          "exemptLabel": "Başkaları evdeyse de kur",
          "wifiGrace": "Ev Wi-Fi'ından uzakta geçen dakika",
          "unknownAsHome": "Konumu bilinmeyen üyeleri evde say",
          "wifiOnlyAckRequired": "Kaydetmeden önce yalnızca Wi-Fi uyarısını onaylayın.",
          "exemptAckRequired": "Kaydetmeden önce hane denetimi uyarısını onaylayın.",
          "wifiOnlyAck": "Yalnızca Wi-Fi ile kurmanın riskini anlıyorum",
          "exemptAck": "Bu kuralın içeride insanlar varken alarmı kurabileceğini anlıyorum",
          "unknownAsHomeWarning": "Bu açıksa kapalı veya çevrimdışı bir telefon her ayrılma kuralını engeller.",
          "exemptHelp": "Bu kural için hane denetimini atlar. Yalnızca Evde veya Gece modları için kullanın.",
          "householdOffWarning": "Hane denetimi kapalı: başka biri hâlâ evde olsa bile her kural kendi başına kurar.",
          "wifiArmingHelp": "{name}, ev Wi-Fi ağınızdan ayrıldığında bildirir. RUBISE her hane denetimine yine de kendisi karar verir ve uygular.",
          "wifiOnlyWarning": "Wi-Fi, yönlendirici yeniden başlatma veya zayıf sinyal gibi birçok nedenle kopabilir. Yalnızca Wi-Fi ile tek koruma ek süredir.",
          "householdHelp": "RUBISE tarafından izlenen başka biri evdeyken ayrılma kuralları kurmaz. Bir kuralın izlediği herkes sayılır, ayrıca burada işaretlediğiniz kişiler."
        },
        "pausedAbsent": "Duraklatıldı: yok"
      },
      "operationalStates": {
        "active": "Hazır",
        "suspended": "Askıya alındı",
        "needs_attention": "Dikkat gerekiyor",
        "invalid": "Geçersiz"
      },
      "issues": {
        "invalid_name": "Ad geçersiz",
        "invalid_alarm_action": "Alarm eylemi geçersiz",
        "days_required": "En az bir hafta içi gün seçin",
        "action_target_removed": "Bir eylem hedefi kaldırıldı",
        "invalid_time": "Zamanlanan saat geçersiz",
        "approval_schedule_changed": "Zamanlama değişiklikleri onayı iptal etti",
        "recipe_changed_while_suspended": "Tarif askıdayken değişti",
        "approval_required": "Yönetici onayı gerekli",
        "approval_revoked": "Yönetici onayı iptal edildi",
        "action_target_purged": "Bir eylem hedefi kalıcı olarak silindi",
        "invalid_timezone": "Saat dilimi geçerli bir IANA saat dilimi değil",
        "scheduled_disarm_not_allowed": "Zamanlanmış devre dışı bırakmaya açıkça izin verilmedi",
        "legacy_pin_migration_review_required": "Eski saklanan PIN yetkisi kaldırıldıktan sonra inceleme gerekli",
        "action_required": "En az bir eylem ekleyin",
        "invalid_start_time": "Başlangıç saati geçersiz",
        "action_target_disabled": "Bir eylem hedefi devre dışı",
        "invalid_mode_filter": "Alarm modu sınırı geçersiz",
        "id_required": "Tarif tanımlayıcısı eksik",
        "invalid_trigger_state": "Bir tetikleme durumu desteklenmiyor",
        "invalid_action": "Eylem tanımı geçersiz",
        "trigger_states_required": "En az bir alarm durumu veya Sensör Uyarısı kuralı seçin",
        "invalid_json_payload": "Eylem verisi geçerli JSON değil",
        "json_payload_must_be_object": "Eylem verisi bir JSON nesnesi olmalıdır",
        "invalid_event_action": "Özel olay eylemi geçersiz",
        "invalid_service_action": "Home Assistant hizmet eylemi geçersiz",
        "too_many_actions": "Tarif çok fazla eylem içeriyor",
        "action_payload_too_large": "Eylem verisi boyut sınırını aşıyor",
        "no_end_action": "Bitiş saati açık bir bitiş eylemi gerektirir",
        "missing_event_type": "Özel olay adı eksik veya geçersiz",
        "manual_action_acknowledgement_required": "Uyumluluk eylemi yönetici onayı gerektirir",
        "invalid_days": "Geçersiz günler",
        "invalid_delay_seconds": "Geçersiz gecikme",
        "invalid_cooldown_seconds": "Geçersiz bekleme",
        "invalid_date_range": "Geçersiz tarih aralığı",
        "invalid_time_window": "Geçersiz zaman aralığı",
        "invalid_random_offset": "Geçersiz rastgele kaydırma",
        "invalid_recurrence": "Geçersiz tekrar ayarı",
        "nobody_home_requires_arm": "Kimse evde değil denetimi yalnızca kurma içindir",
        "invalid_sensor_alert_rule_ids": "Bağlı bir Sensör Uyarısı kuralı geçersiz",
        "too_many_sensor_alert_rules": "En fazla 16 Sensör Uyarısı kuralı bağlayın"
      },
      "confirmDelete": "{{name}} silinsin mi? Çalışma zamanı durumu da kaldırılacak.",
      "testUnnamedRecipe": "bu tarif",
      "testLiveConfirm": "Bu, {{name}} için canlı bir testtir ve {{count}} gerçek eylem yürütür. Bağlı donanımı çalıştırabilir veya alarm durumunu değiştirebilir. Devam edilsin mi?",
      "testLiveConfirm_one": "Bu, {{name}} için canlı bir testtir ve {{count}} gerçek eylem yürütür. Bağlı donanımı çalıştırabilir veya alarm durumunu değiştirebilir. Devam edilsin mi?",
      "time": {
        "automaticTimezone": "Home Assistant saatini otomatik olarak kullanır ({{timezone}}). Saat dilimi ve 12/24 saat görünümü değişiklikleri bu zamanlama düzenlenmeden uygulanır."
      },
      "dateRange": {
        "from": "Başlangıç",
        "to": "Bitiş",
        "label": "Tarihlerle sınırla",
        "badge": "{{start}} – {{end}}",
        "help": "Yalnızca bu tarihler arasında çalışır, ardından kendini kapatır."
      },
      "results": {
        "skipped_by_user": "Atlandı",
        "cooldown_active": "Bekleme",
        "household_home": "Evde biri vardı",
        "householdHomeNamed": "{{name}} evdeydi",
        "outside_schedule": "Günleri veya saatleri dışında",
        "mode_filter_inactive": "Alarm modu eşleşmedi",
        "missed_while_offline": "Home Assistant çevrimdışıyken kaçırıldı",
        "household_unavailable": "Hane varlığı kullanılamıyordu",
        "state_changed_during_delay": "Alarm durumu gecikme sırasında değişti",
        "household_unknown": "Bir hane üyesinin konumu bilinmiyordu",
        "action_target_not_registered": "Cihaz Cihazlar → Alarm Eylemleri altında eklenmemiş",
        "action_target_unavailable": "Cihaz kullanılamıyor",
        "action_capability_changed": "Cihaz artık bu eylemi desteklemiyor",
        "action_confirmation_required": "Eylem tarifte onaylanmalıdır",
        "action_target_excluded": "Cihaz Alarm Eylemleri'nden kaldırıldı",
        "action_validation_failed": "Eylem ayarları cihaza uygun değil",
        "incomplete_action": "Bir eylem eksik",
        "service_call_timeout": "Home Assistant eylemi zamanında doğrulamadı"
      },
      "repeat": {
        "once": "Bir kez",
        "date": "Tarih",
        "label": "Tekrarla",
        "weekly": "Her hafta",
        "onceOn": "{{date}} tarihinde bir kez",
        "dateRequired": "Çalışacağı tarihi seçin.",
        "onceHelp": "Bu tarihte bir kez çalışır, ardından kendini kapatır. Sonra yeniden kurabilirsiniz."
      },
      "runOnce": {
        "rearm": "Yeniden aç",
        "badge": "Bir kez çalışır",
        "label": "Bir kez çalıştır, sonra kapat",
        "help": "Sonraki başarılı çalıştırmasından sonra kendini kapatır. Yeniden kullanmak için yeniden kurun."
      },
      "skip": {
        "undo": "Atlamayı geri al",
        "skipNext": "Sonraki çalıştırmayı atla",
        "skipping": "Atlanıyor: {{date}}"
      },
      "nobodyHome": {
        "badge": "Evde kimse yok",
        "label": "Yalnızca kimse evde değilken",
        "help": "Telefonun Ayrılması'ndaki haneyi veya yoksa her Home Assistant kişisini kullanır. Evde biri varsa ya da varlık denetlenemiyorsa hiçbir şey kurulmaz."
      },
      "randomOffset": {
        "badge": "Rastgele ±{{minutes}} dk",
        "label": "Rastgele kaydırma (dakika)",
        "help": "Evin otomatik görünmemesi için her başlangıcı ve bitişi her gün farklı olacak şekilde en fazla bu kadar dakika kaydırır. 0 kapatır."
      },
      "reactionLimits": {
        "title": "Ne zaman tepki verilir",
        "delay": "Gecikme (saniye)",
        "delayBadge": "{{seconds}} sn sonra",
        "cooldown": "Çalıştırmalar arası bekleme (dakika)",
        "mode": "Yalnızca şu şekilde kurulduğunda",
        "cooldownBadge": "Bekleme {{minutes}} dk",
        "window": "Yalnızca bu saatler arasında",
        "windowHelp": "Aralık geceyarısını geçebilir.",
        "modeHelp": "Alarmın kurulduğu modu denetler.",
        "delayHelp": "Gecikmeyle eylemler yalnızca gecikme bittiğinde alarm hâlâ aynı durumdaysa çalışır.",
        "sensorAlertNote": "Bir Sensör Uyarısı için mod, alarmın geçerli modudur ve Yalnızca devre dışıyken seçeneği alarm devre dışıyken eşleşir. Gecikmeden sonra, tepki hâlâ açıksa ve kurala bağlıysa eylemler çalışır."
      },
      "errors": {
        "invalid_recurrence": "Geçerli bir tekrar ayarı seçin.",
        "no_next_run": "Atlanacak yaklaşan çalıştırma yok.",
        "date_range_in_past": "Bu tarih aralığı zaten sona erdi.",
        "invalid_delay_seconds": "Gecikme 0 ile 3600 saniye arasında olmalıdır.",
        "invalid_time_window": "Farklı başlangıç ve bitiş saatleri seçin.",
        "once_date_in_past": "Bu tarih ve saat zaten geçti.",
        "invalid_cooldown_seconds": "Çalıştırmalar arası bekleme 0 ile 1440 dakika arasında olmalıdır.",
        "invalid_random_offset": "Rastgele kaydırma 0 ile 60 dakika arasında olmalıdır.",
        "invalid_date_range": "Bitiş tarihinden önce veya aynı gün bir başlangıç tarihi seçin.",
        "scheduler_unavailable": "Zamanlayıcı henüz çalışmıyor. Biraz sonra yeniden deneyin.",
        "nobody_home_requires_arm": "\"Yalnızca kimse evde değilken\" yalnızca kurma içindir.",
        "smart_arm_rule_revision_conflict": "Bu kural başka bir yerde, örneğin RUBISE uygulamasında değiştirildi. Yeniden yükleyip tekrar deneyin.",
        "tag_is_personal": "Bu, birinin kişisel etiketi; bu yüzden eylem çalıştıramaz.",
        "tag_already_used": "Bu listedeki başka bir etiket onu zaten kullanıyor.",
        "tag_not_in_home_assistant": "Bu etiket artık Home Assistant'ta yok.",
        "alarm_step_not_allowed": "Alarmın ne yapacağını eylem olarak değil, Alarm alanında seçin."
      },
      "tags": {
        "help": "Kullanmak için etiketi bir telefonla veya alarm paneliyle tarayın. Etiket, onu kimin taradığını asla kanıtlamaz; bu yüzden devre dışı bırakma, Devre dışı bırak düğmesindeki gibi denetlenir.",
        "empty": "Henüz etiket yok. Giriş kapısı, komodin veya garaj için bir tane ekleyin.",
        "add": "Yeni etiket",
        "neverUsed": "Hiç kullanılmadı",
        "lastUsed": "Son kullanım: {{details}}",
        "alarmNone": "Olduğu gibi bırak",
        "alarmSwitch": "Kapalıysa kur, kuruluysa devre dışı bırak",
        "alarmMode": "Bu modda kur",
        "actionsAfterAlarm": "Alarm isteği kabul ettikten sonra çalışan isteğe bağlı eylemler.",
        "homeAssistant": "Home Assistant otomasyonlarını da başlat",
        "homeAssistantHelp": "Home Assistant, otomasyonlarınız için bu adda bir etiket alır.",
        "who": "Kimler kullanabilir",
        "onPanel": "Alarm panelinde",
        "ask": "Kim olduğunu sor",
        "anyone": "Herkes",
        "onPanelHelp": "Kurmak ve devre dışı bırakmak için her zaman PIN veya kişisel etiket istenir.",
        "anyoneWarning": "Panelin başındaki herkes bu eylemleri çalıştırabilir ve bunlardan biri bir şey açıyor veya betik çalıştırıyor.",
        "people": "Yalnızca bu kişiler",
        "devices": "Yalnızca bu cihazlarda",
        "noneIsAll": "Tümüne izin vermek için hiçbirini seçmeyin.",
        "when": "Ne zaman çalışır",
        "onlyBetween": "Yalnızca bu saatler arasında",
        "ends": "Bir tarihten sonra durdur",
        "lastDay": "Son gün",
        "pause": "Taramalar arasında bekleme (saniye)",
        "link": "Etiket",
        "linkRubise": "RUBISE çıkartması veya basılı kodu",
        "linkScanned": "Zaten sahip olduğunuz bir çıkartma veya kod",
        "linkHomeAssistant": "Home Assistant etiketi “{{name}}”",
        "replace": "Kayıp etiketi değiştir",
        "replaceBody": "Kaydettiğinizde eski çıkartma veya basılı kod artık çalışmaz. Ardından yenisini yazın veya yazdırın.",
        "label": "Çıkartma ve kod",
        "nothing": "Bir eylem ekleyin veya alarmın ne yapacağını seçin.",
        "start": {
          "title": "Şununla başla",
          "good_night": "İyi geceler",
          "leaving": "Evden çıkış",
          "home": "Evdeyim",
          "lights": "Işıklar",
          "garage": "Garaj"
        },
        "nextScan": "Sonraki taramada",
        "nextScanHelp": "Etiketin sırayla çalışması için buraya eylem ekleyin: bir tarama yukarıdaki eylemleri, sonraki tarama bunları çalıştırır.",
        "whenDisarming": "Devre dışı bırakırken",
        "whenDisarmingHelp": "Kurarkenki eylemlerin aynısı çalışsın istiyorsanız boş bırakın.",
        "notify": "Kullanıldığında yöneticilere haber ver",
        "notifyHelp": "Telefonlarına etiketin adını, kimin nerede kullandığını bildiren bir uyarı gelir.",
        "readers": "Bu okuyucularda da",
        "readersHelp": "Etiket alarmı kuruyor, devre dışı bırakıyor, bir şey açıyor veya kim olduğunu soruyorsa o kişi hemen ardından okuyucuda kendi etiketini veya parmağını okutur.",
        "labelHelp": "Bu kodu yazdırın ve kullanacağınız yere koyun. Bunun yerine NFC çıkartmasına yazmak isterseniz etiketi uygulamada Araçlar > Etiketler bölümünden açın.",
        "personalNote": "Birinin kim olduğunu gösteren etiketler Kimlik Bilgisi Yöneticisi'ndedir.",
        "openCredentialManager": "Kimlik Bilgisi Yöneticisi'ni aç"
      }
    },
    "system": {
      "statistics": "İstatistikler",
      "sensors": "Sensörler",
      "zones": "Bölgeler",
      "alertRules": "Uyarı kuralları",
      "users": "Kullanıcılar",
      "uiSettings": "Arayüz Ayarları",
      "panelLanguage": "Panel dili",
      "panelLanguageHelp": "RUBISE Home Alarm ve Alarm Geçmişi panellerine uygulanır. Bildirim cihazları kendi dillerini korur.",
      "ui": {
        "clockFormat": {
          "label": "Saat biçimi",
          "description": "RUBISE Home Alarm panellerinde saatlerin nasıl gösterileceğini belirler. Zamanlama yürütmesi yine Home Assistant yerel saatini kullanır.",
          "options": {
            "auto": "Otomatik",
            "24h": "24 saat",
            "12h": "12 saat"
          }
        }
      },
      "historyAppearance": {
        "title": "Alarm Geçmişi görünümü",
        "description": "Yerel Alarm Geçmişi paneli tarafından kullanılan renk temasını seçin. Açık ve koyu mod yine Alarm Geçmişi içinde dinamik olarak değişir.",
        "theme": {
          "label": "Alarm Geçmişi teması",
          "description": "Yalnızca yerel Alarm Geçmişi paneli renklerini ve görsel efektlerini denetler.",
          "options": {
            "blue": "Mavi / Varsayılan",
            "noir": "Noir",
            "red": "Kırmızı",
            "gold": "Altın",
            "green": "Yeşil",
            "pink": "Pembe",
            "barebones": "Sade"
          },
          "optionDescriptions": {
            "blue": "Mavi/çivit koyu paletli ve camgöbeği açık paletli varsayılan RUBISE mavi teması.",
            "noir": "Minimum renk tonlu siyah ve gri tonlama paletleri.",
            "red": "Şarap kırmızısı koyu palet ve kızıl kırmızı açık palet.",
            "gold": "Bal altını koyu palet ve altın sarısı açık palet.",
            "green": "Zümrüt orman koyu paleti ve limon yeşili açık palet.",
            "pink": "Ahududu pembesi koyu palet ve çilek pembesi açık palet.",
            "barebones": "Yavaş tarayıcılar veya duvar panelleri için tam açık/koyu paletli, gölge, parıltı, bulanıklık, renk geçişi ve animasyonları azaltılmış hızlı mod."
          }
        },
        "themeUiElements": {
          "label": "Olay renklerini temaya uydur",
          "description": "Olay kategorisi denetimlerinin tanıdık renklerini koruyup korumayacağını veya seçilen Geçmiş temasına uyup uymayacağını seçin.",
          "options": {
            "semantic": "Olay renklerini koru",
            "themed": "Seçilen temaya uydur"
          },
          "optionDescriptions": {
            "semantic": "Alarm tetiklenmesi, tetiklenen sensör, sensör olayı ve kurma/devre dışı bırakma denetimleri tanıdık kategori renklerini korur.",
            "themed": "Olay denetimleri daha bütünlüklü bir görünüm için seçilen temaya uyum sağlar."
          }
        },
        "note": "Bu yalnızca Alarm Geçmişi panelini değiştirir. Ana yapılandırma panelini veya Home Assistant temasını değiştirmez."
      },
      "hideDisabledArmModes": "Devre dışı kurma modlarını gizle",
      "hideDisabledArmModesHelp": "Genel bakış panelinde yalnızca etkin modları göster",
      "sidebarPanels": "Kenar Çubuğu Panelleri",
      "configurationPanel": "RUBISE Home Alarm yapılandırma paneli",
      "configurationPanelHelp": "Ayarlar > Cihazlar ve Hizmetler > RUBISE Home Alarm > Yapılandır üzerinden açıp kapatın",
      "alarmHistoryPanel": "Alarm Geçmişi paneli",
      "reloadIntegrationHelp": "Değişiklikleri uygulamak için entegrasyonu yeniden yükleyin",
      "reloadIntegration": "Entegrasyonu yeniden yükle",
      "reloadPanelVisibility": "Panel görünürlük değişikliklerini uygula (sayfayı yeniler)",
      "integratedRfBridge": "Tümleşik RF Bridge",
      "integratedRfBridgeEnabled": "Tümleşik RF Bridge etkin",
      "integratedRfBridgeEnabledHelp": "Dahili eşleştirme, alım ve RF kayıt çalışma zamanını açar.",
      "consumeExternalRfBridgeEvents": "Harici RF olay girişi kullanımdan kaldırıldı",
      "consumeExternalRfBridgeEventsHelp": "RUBISE artık dışarıdan tetiklenen rf_bridge_* olaylarını tüketmez.",
      "emitCompatRfBridgeEvents": "Harici uyumluluk olaylarını yayınla",
      "emitCompatRfBridgeEventsHelp": "Doğrulanmış tümleşik RF etkinliğini otomasyonlar ve diğer entegrasyonlar için belgelenmiş rf_bridge_* olayları olarak yayınlar.",
      "createRfBinarySensors": "RF ikili sensör varlıkları oluştur",
      "createRfBinarySensorsHelp": "Tümleşik RF sensörlerini Home Assistant binary_sensor varlıkları olarak sunar.",
      "pairingWindowSeconds": "Eşleştirme penceresi saniyesi",
      "pairingWindowSecondsHelp": "Öğrenme penceresinin ek süreden önce ne kadar açık kalacağı.",
      "pairingSafetyEnabled": "Eşleştirme güvenlik penceresi etkin",
      "pairingSafetyEnabledHelp": "Ana eşleştirme penceresi kapandıktan sonra kısa bir geç patlama ek süresini kabul eder.",
      "pairingSafetySeconds": "Eşleştirme güvenlik penceresi saniyesi",
      "pairingSafetySecondsHelp": "Ana öğrenme penceresinden sonraki geç patlama ek süresinin uzunluğu.",
      "maxStoredBursts": "En fazla saklanan patlama",
      "maxStoredBurstsHelp": "Tanılama ve içe aktarma bağlamı için kullanılan saklanan patlama arabelleğini sınırlayın.",
      "integratedRuntime": "Tümleşik çalışma zamanı",
      "standaloneCompatRuntime": "Kullanımdan kaldırılan harici giriş çalışma zamanı",
      "pairedRfSensors": "Eşleştirilmiş RF sensörleri",
      "storedBursts": "Saklanan patlamalar",
      "externalPlatforms": {
        "title": "Harici Platformlar",
        "alarmEntity": "Alarm varlığı",
        "pinPolicy": "Harici platform PIN ilkesi",
        "pinPolicyHelp": "Home Assistant alarm_control_panel hizmet çağrılarının HomeKit, Google Home ve diğer harici platformlar için nasıl davranacağını belirler.",
        "codeRequiredForArming": "Kurma için kod gerekli",
        "enabledModes": "Etkin modlar",
        "configureInHomeAssistant": "HomeKit ve Google Home'u burada değil, Home Assistant'ta yapılandırın.",
        "noPinWarning": "Harici platformlar için PIN olmadan devre dışı bırakma etkin. Bunu yalnızca Home Assistant örneğinize, sesli asistanlarınıza ve ağınıza tamamen güveniyorsanız kullanın.",
        "policies": {
          "armWithoutPin": "PIN olmadan kur, PIN ile devre dışı bırak",
          "alwaysRequirePin": "Her zaman PIN iste",
          "noPinRequired": "PIN olmadan kurmaya ve devre dışı bırakmaya izin ver"
        }
      },
      "systemInfo": "Sistem Bilgisi",
      "haVersion": "Home Assistant sürümü",
      "alarmState": "Alarm durumu",
      "integration": "Entegrasyon",
      "alwaysOn": "AÇIK",
      "officialLanguages": "Resmî diller",
      "funStyles": "Eğlenceli stiller",
      "selectedLanguage": "Seçilen dil: {{language}}",
      "description": "Açıklama: {{description}}",
      "panelTabs": {
        "title": "Panel sekmeleri",
        "description": "Üst gezinmede hangi yapılandırma sekmelerinin görüneceğini seçin. Bir sekmeyi gizlemek o özelliği devre dışı bırakmaz veya ayarlarını silmez.",
        "alwaysVisible": "Her zaman görünür",
        "showAll": "Tümünü göster",
        "hideIntegrationManagers": "Entegrasyon yöneticilerini gizle",
        "errorCannotHideAll": "Yapılandırılabilir en az bir sekme görünür kalmalıdır.",
        "errorInvalidTabs": "Bir veya daha fazla sekme kimliği geçerli değil."
      },
      "smartCardSetup": {
        "title": "Akıllı RUBISE Home Alarm Kartı",
        "description": "Home Assistant panonuzda modern RUBISE alarm kartını ayarlayın. Varsayılan Home Assistant alarm varlığı arka planda çalışmaya devam eder.",
        "profile": {
          "expert": {
            "title": "Uzman",
            "description": "Yalnızca kartı kaydedin. Panoları kendiniz düzenlemeyi tercih ediyorsanız en iyisi.",
            "action": "Uzman kurulumunu uygula"
          },
          "recommended": {
            "title": "Önerilen",
            "description": "RUBISE kartını Genel Bakış'a ekleyin ve desteklenen yerlerde varsayılan Home Assistant alarm kartını gizleyin.",
            "action": "Önerilen kurulumu uygula"
          },
          "compatibility": {
            "title": "Uyumluluk",
            "description": "RUBISE kartını ekleyin ancak varsayılan Home Assistant alarm kartını da görünür tutun.",
            "action": "Uyumluluk kurulumunu uygula"
          }
        },
        "resource": {
          "title": "Kart kaynağı",
          "register": "Akıllı Kart kaynağını kaydet",
          "installed": "Yüklü",
          "missing": "Eksik",
          "needsReload": "Yeniden yükleme gerekli",
          "manualRequired": "Elle kurulum gerekli",
          "unknown": "Bilinmiyor"
        },
        "dashboard": {
          "title": "Pano kartı",
          "add": "RUBISE Akıllı Kartı'nı Genel Bakış'a ekle",
          "remove": "RUBISE tarafından oluşturulan kartı kaldır",
          "added": "Eklendi",
          "notAdded": "Eklenmedi",
          "alreadyExists": "Zaten var",
          "manualRequired": "Elle kurulum gerekli",
          "target": "Hedef pano",
          "unknown": "Bilinmiyor"
        },
        "defaultCard": {
          "title": "Varsayılan Home Assistant alarm kartı",
          "hide": "Varsayılan Home Assistant alarm kartını gizle",
          "show": "Varsayılan Home Assistant alarm kartını göster",
          "visible": "Görünür",
          "hidden": "Gizli",
          "notSupported": "Desteklenmiyor",
          "manualRequired": "Elle kurulum gerekli",
          "unknown": "Bilinmiyor",
          "description": "Alarm varlığının, otomasyonların, hizmetlerin ve geçmişin çalışmasını sürdürür, ancak desteklenen yerlerde varsayılan kartı otomatik Genel Bakış panolarından gizler."
        },
        "actions": {
          "check": "Kurulumu denetle",
          "copyYaml": "Elle kart YAML'ını kopyala",
          "copyResource": "Kaynak URL'sini kopyala",
          "copied": "Kopyalandı",
          "openHelp": "Kurulum yardımını aç"
        },
        "manual": {
          "title": "Elle kurulum",
          "description": "Home Assistant panoyu otomatik olarak güvenle güncelleyemiyorsa bu ayrıntıları kullanın."
        },
        "result": {
          "applied": "Akıllı kart kurulumu uygulandı.",
          "expertApplied": "Uzman akıllı kart kurulumu uygulandı.",
          "recommendedApplied": "Önerilen akıllı kart kurulumu uygulandı.",
          "compatibilityApplied": "Uyumluluk akıllı kart kurulumu uygulandı.",
          "resourceRegistered": "Akıllı kart kaynağı kaydedildi.",
          "cardAdded": "RUBISE kartı Genel Bakış'a eklendi.",
          "cardRemoved": "RUBISE tarafından oluşturulan kart kaldırıldı.",
          "defaultHidden": "Varsayılan Home Assistant alarm kartı gizlendi.",
          "defaultShown": "Varsayılan Home Assistant alarm kartı gösterildi.",
          "noDuplicate": "Bu panoda zaten bir RUBISE Home Alarm kartı var.",
          "notManaged": "Bu kart RUBISE tarafından oluşturulmadı ve otomatik olarak kaldırılmayacak.",
          "manualFallback": "Otomatik kurulum mümkün olmadı. Kartı yine de elle ekleyebilirsiniz.",
          "notSafe": "Bu pano güvenle değiştirilemedi, bu yüzden otomatik değişiklik yapılmadı.",
          "reloadRequired": "Kaydedildi",
          "copied": "Kopyalandı",
          "copyFailed": "Kopyalama başarısız oldu.",
          "statusFailed": "Kurulum durumu denetlenemedi.",
          "actionFailed": "Akıllı kart kurulum eylemi başarısız oldu.",
          "ok": "Tamam.",
          "registered": "Akıllı kart kaynağı kaydedildi.",
          "updated": "Akıllı kart kaynağı güncellendi.",
          "removed": "RUBISE tarafından oluşturulan kart kaldırıldı.",
          "hidden": "Varsayılan Home Assistant alarm kartı gizlendi.",
          "visible": "Varsayılan Home Assistant alarm kartı gösterildi.",
          "notFound": "RUBISE tarafından oluşturulmuş kart bulunamadı.",
          "addFailed": "RUBISE kartı otomatik olarak eklenemedi.",
          "manualRequired": "Elle kurulum gerekli.",
          "targetViewMissing": "Hedef pano görünümü bulunamadı.",
          "entityNotFound": "Alarm varlığı varlık kaydında bulunamadı.",
          "notManagedOrEdited": "RUBISE tarafından oluşturulan kart düzenlenmiş veya doğrulanamamış, bu yüzden otomatik olarak kaldırılmadı.",
          "defaultNotHiddenCardMissing": "RUBISE kartı önce doğrulanamadığı için varsayılan kart gizlenmedi.",
          "invalidProfile": "Bilinmeyen akıllı kart kurulum profili."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm Kartı",
          "description": "RUBISE alarm kartını ve pano kurulumunu özel Alarm Kartı sekmesinden özelleştirin.",
          "open": "Alarm Kartını aç"
        }
      },
      "guidedSetup": {
        "title": "Yönlendirmeli kurulum",
        "heading": "Yönlendirmeli alarm kurulumunu çalıştır",
        "description": "Temel alarm kurulum kontrol listesini istediğiniz zaman gözden geçirin: kullanıcılar, bölgeler, sensörler, kurma modları, bildirimler, eylem hedefleri, geçmiş ve Akıllı Alarm Kartı.",
        "run": "Yönlendirmeli kurulumu çalıştır",
        "lastCompleted": "Son tamamlanma: {{time}}",
        "never": "hiç"
      },
      "warnings": {
        "title": "Uyarılar",
        "phoneDepartureReliability": "Telefon Ayrılışıyla Kurma güvenilirlik uyarısı",
        "phoneDepartureReliabilityHelp": "Telefon Ayrılışıyla Kurma sayfasından kapatıldıysa sarı kurulum uyarısını yeniden gösterin.",
        "showPhoneDepartureReliabilityAgain": "Uyarıyı yeniden göster"
      },
      "storageHealth": {
        "status": "Durum",
        "needsAttention": "Dikkat gerekiyor",
        "schema": "Şema",
        "issues": "Sorunlar",
        "validate": "Şimdi doğrula",
        "notCommitted": "İşlenmedi",
        "title": "Depolama sağlığı",
        "classification": "Sınıflandırma",
        "lastMigration": "Son eski sürüm köprüsü",
        "committed": "İşlendi ve doğrulandı",
        "openRecovery": "Yedekleme ve kurtarmayı aç",
        "downloadDiagnostics": "Güvenli tanılamayı indir",
        "loadFailed": "Depolama sağlığı geçici olarak kullanılamıyor.",
        "description": "RUBISE canlı depolamasının salt okunur doğrulaması. Doğrulama verileri asla yeniden yazmaz, sıfırlamaz veya taşımaz.",
        "valid": "Geçerli",
        "recommended": "Önerilen",
        "categories": {
          "access": "Depolama erişimi",
          "integrity": "Depolama bütünlüğü",
          "general": "Depolama doğrulaması",
          "schema": "Şema veya taşıma",
          "orphaned": "Sahipsiz veya eski veriler"
        },
        "unknownIssue": "RUBISE, incelenmesi gereken bir depolama durumu buldu.",
        "guidance": {
          "access": "Home Assistant depolama izinlerini ve boş disk alanını kontrol edin, ardından yeniden doğrulayın.",
          "orphaned": "Öğeyi emekliye ayırmadan önce inceleyin. Canlı depolamayı yalnızca adına bakarak kaldırmayın.",
          "schema": "Bir yedek oluşturun, ardından depolamayı değiştirmeden veya emekliye ayırmadan önce taşıma tanılamasını inceleyin.",
          "integrity": "Doğrulama başarısız olmaya devam ederse güvenli tanılamayı indirin ve bilinen iyi bir yedeği geri yükleyin.",
          "general": "Depolamayı değiştirmeden önce güvenli tanılamayı indirin ve doğrulama ayrıntılarını inceleyin."
        },
        "retained": "Saklanıyor",
        "notPresent": "Yok",
        "layout": "Depolama düzeni",
        "migrationRecovery": "Taşıma öncesi kurtarma",
        "removeMigrationRecovery": "Taşıma kurtarmasını kaldır",
        "removeRecoveryFailed": "Taşıma kurtarma kopyası kaldırılamadı.",
        "removeRecoveryPrompt": "Saklanan taşıma öncesi kurtarma kopyasını kalıcı olarak kaldırmak için REMOVE MIGRATION RECOVERY yazın.",
        "recoverAlarmState": "Alarm durumunu kurtar",
        "recoverAlarmStateHelp": "Alarm bir kurma geçişinde. Bu, zamanlayıcısını sürdürür veya süresi dolmuş bir geçişi tamamlar; son tarihten önce asla kurmaz.",
        "transitionRecoveryFailed": "Alarm durumu kurtarılamadı."
      },
      "navigation": {
        "label": "Sistem bölümleri",
        "activitySaving": "Etkinlik ve Kaydetme",
        "securityRecovery": "Güvenlik ve Kurtarma",
        "systemDiagnostics": "Sistem ve Tanılama",
        "interface": "Arayüz"
      },
      "help": {
        "title": "Sistem ayarları kılavuzu",
        "description": "Arayüz denetimleri yalnızca görünümü değiştirir. Kaydetme ve platform denetimleri arka plan davranışını etkiler. Güvenlik ve kurtarma, korumalı yönetimi, yedekleri, depolama doğrulamasını ve denetim kayıtlarını içerir. Tanılama, kurulum ve çalışma zamanı bilgilerini içerir. RF Bridge ayarları artık RF Bridge sekmesinde."
      },
      "subtitle": "Arayüz tercihlerini, etkinlik ve kaydetmeyi, güvenlik ve kurtarmayı ve tanılama araçlarını düzenleyin.",
      "sync": {
        "status": "Durum",
        "copyDiagnostics": "Güvenli tanılamayı kopyala",
        "copied": "Kopyalandı",
        "connection": "Bağlantı",
        "states": {
          "synchronized": "Eşitlendi",
          "reconciling": "Eşitleniyor",
          "conflict": "İnceleme gerekli",
          "stale": "Revizyon denetimi gerekli",
          "error": "Eşitleme hatası",
          "offline": "Çevrimdışı"
        },
        "reconcileNow": "Şimdi eşitle",
        "keepLocal": "Yerel düzenlemeleri koru",
        "lastChecked": "Son revizyon denetimi",
        "lastReconciled": "Son uzlaştırma",
        "title": "Panel eşitleme",
        "revision": "Yapılandırma revizyonu",
        "conflictTitle": "Harici değişiklikler algılandı",
        "discardLocal": "Yerel düzenlemeleri at ve eşitle",
        "copyFailed": "Eşitleme tanılaması kopyalanamadı.",
        "conflictDescription": "Bu panelde kaydedilmemiş düzenlemeler var. Yerel düzenlemeleri koru, bunları daha yeni sunucu yapılandırmasına uyarlar; at ise bunları kaldırır.",
        "description": "Paneli yeniden yüklemeden veya yerel düzenlemeleri atmadan yapılandırmayı ve canlı alarm durumunu güncel tutar.",
        "online": "Çevrimiçi",
        "offline": "Çevrimdışı",
        "notAvailable": "Kullanılamıyor"
      },
      "appAccess": {
        "label": "RUBISE uygulamasından erişim",
        "help": "Yapılandırmayı ve Alarm geçmişini yalnızca etkin kişisel telefonlardaki RUBISE yönetici profilleri açabilir.",
        "allowUsers": "Kullanıcı profillerinin Yapılandırmayı açmasına izin ver",
        "usersHelp": "Yöneticiler her iki paneli de açabilir. Etkin kişisel telefonlardaki kullanıcılar Yapılandırmayı açabilir. Misafirler asla erişemez.",
        "configLockRecommendation": "Bu, tam yapılandırma erişimi verir. Değişiklikleri korumak için Yapılandırma Kilidi önerilir. Misafirler asla erişemez.",
        "allowUsersHistory": "Kullanıcı profillerinin Alarm geçmişini açmasına izin ver",
        "historyUsersHelp": "Alarm geçmişinin etkin olmasını gerektirir. Yapılandırma erişimi ayrıdır. Misafirler erişemez.",
        "options": {
          "all": "Doğrudan erişim",
          "elevation": "Onay gerekli",
          "disabled": "İzin verilmiyor"
        },
        "optionDescriptions": {
          "all": "İzin verilen profiller doğrudan açabilir.",
          "elevation": "Telefon kilidi açma veya yönetici PIN'i ile onaylayın.",
          "disabled": "İzin verilmiyor"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Geri yüklemeden önce",
          "manual": "Elle anlık görüntü",
          "recovery": "Kurtarma anlık görüntüsü",
          "pre_import": "İçe aktarmadan önce",
          "scheduled": "Zamanlanmış anlık görüntü"
        }
      },
      "pushServices": {
        "title": "Push hizmetleri",
        "description": "RUBISE Home Assistant'a bağlı olmadığında bulut uyarılarının telefonlara nasıl ulaştığı. Her telefon Ayarlar > Gelişmiş > Teslimat hazırlığı > Push hizmeti altında seçim yapar. Uyarılar, hangi hizmet taşırsa taşısın uçtan uca şifrelidir.",
        "saved": "Kaydedildi. Telefonlar artık bu evin Firebase projesini seçebilir.",
        "removed": "Kaldırıldı. Bunu kullanan telefonlar, başka bir hizmet seçene kadar Yalnızca yerel'e geri döner.",
        "updated": "Güncellendi.",
        "service": {
          "rubiseCloud": "RUBISE bulutu",
          "homeFirebase": "Bu evin Firebase projesi",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Yalnızca yerel"
        },
        "homeFirebase": {
          "title": "Bu evin Firebase projesi",
          "description": "Home Assistant uyarıları, arada RUBISE ağ geçidi olmadan kendi Firebase projeniz üzerinden gönderir. Yine de uyarıları Google taşır.",
          "project": "Proje",
          "sender": "Gönderen",
          "remove": "Kaldır",
          "keyWarning": "Hizmet hesabı anahtarı, projeniz adına bildirim gönderebilir. Home Assistant bunu gizli tutar, bir daha göstermez ve yedeklere dahil etmez.",
          "keyFile": "Hizmet hesabı anahtarı (JSON)",
          "clientFile": "google-services.json",
          "save": "Bu projeyi kullan"
        },
        "unifiedpush": {
          "title": "UnifiedPush'a izin ver",
          "description": "Telefonlar ntfy gibi bir UnifiedPush dağıtıcısı kullanabilir, böylece uyarıları hiçbir Google hizmeti taşımaz. Adresi https kullanmalıdır."
        },
        "phones": {
          "title": "Telefonlar",
          "unavailable": "bu evde kullanılamıyor"
        },
        "errors": {
          "projectMismatch": "İki dosya farklı Firebase projelerine ait.",
          "keyInvalid": "Bu bir Firebase hizmet hesabı anahtar dosyası değil.",
          "clientInvalid": "Bu google-services.json dosyasında eu.rubise.homealarm için Android uygulaması yok.",
          "keyRefused": "Google bu anahtarı reddetti. Hâlâ etkin olduğunu ve Firebase Cloud Messaging ile gönderebildiğini kontrol edin.",
          "googleUnreachable": "Google bu anahtarı denetleyemedi, bu yüzden hiçbir şey değiştirilmedi. Home Assistant'ın internet bağlantısını kontrol edip yeniden deneyin.",
          "failed": "Push hizmetleri değiştirilemedi. Yeniden deneyin.",
          "filesRequired": "Her iki dosyayı da seçin.",
          "fileTooLarge": "Bu dosyalar asla 64 KB'tan büyük değildir.",
          "notJson": "Dosyalardan biri geçerli JSON değil."
        }
      },
      "safetyDisclaimer": "Güvenlik bildirimi",
      "disclaimerAccepted": "{{date}} tarihinde kabul edildi (sürüm {{version}})",
      "disclaimerNotAccepted": "Henüz kabul edilmedi — Ayarlar › Onarımlar bölümünden inceleyin"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Tümleşik RF sensörleri, eşleştirme ve tanılama",
      "disabledNotice": "Tümleşik RF Bridge devre dışı. Kayıt verilerini ve tanılamayı burada yine inceleyebilirsiniz, ancak eşleştirme ve canlı alım eylemleri, RF Bridge Ayarları'nda etkinleştirene kadar engelli kalır.",
      "refreshed": "RF Bridge verileri yenilendi.",
      "views": {
        "overview": "Genel Bakış",
        "pairing": "Eşleştirme",
        "sensors": "Sensörler",
        "importExport": "İçe / Dışa Aktar",
        "diagnostics": "Tanılama",
        "help": "Yardım",
        "settings": "Ayarlar"
      },
      "navSections": "RF Bridge bölümleri",
      "startPairing": "Eşleştirmeyi başlat",
      "refreshSensors": "Sensörleri yenile",
      "exportSensors": "Sensörleri dışa aktar",
      "downloadDiagnostics": "Tanılamayı indir",
      "openLiveView": "Canlı görünümü aç",
      "notices": {
        "liveOpened": "Canlı sensör etkinliği açıldı.",
        "liveEnabled": "Canlı sensör etkinliği etkinleştirildi.",
        "livePaused": "Canlı sensör etkinliği duraklatıldı.",
        "liveClosed": "Canlı sensör etkinliği kapatıldı.",
        "liveRefreshed": "Canlı sensör etkinliği yenilendi.",
        "pairingStarted": "Eşleştirme penceresi başlatıldı{{suffix}}.",
        "manualCreated": "Elle sensör {{sensorId}} olarak oluşturuldu.",
        "metadataUpdated": "Sensör üst verileri güncellendi.",
        "resetDone": "{{name}}, {{mode}} modunda sıfırlandı.",
        "codesUpdated": "Kodlar güncellendi.",
        "codesUpdatedResetRecommended": "Kodlar güncellendi. Önemli imza değişiklikleri için öğrenme sıfırlaması önerilir.",
        "importFileLoaded": "İçe aktarma dosyası {{name}} yüklendi. Uygulamadan önce doğrulayın.",
        "invalidJson": "Seçilen dosya geçerli JSON değil.",
        "chooseImportFile": "Önce bir içe aktarma dosyası seçin.",
        "importPreviewUpdated": "İçe aktarma önizlemesi güncellendi.",
        "importComplete": "İçe aktarma tamamlandı. Eklenen: {{added}}, değiştirilen: {{replaced}}, atlanan: {{skipped}}.",
        "noExistingSignatureMatch": "Mevcut imza eşleşmesi yok",
        "exactSignatureMatch": "Aynı imza zaten var{{suffix}}",
        "overlappingSignatureMatch": "Çakışan imza var{{suffix}}",
        "onSensor": " {{name}} üzerinde",
        "anomalyUpdated": "Anomali güncellendi.",
        "anomaliesDismissed": "Anomaliler yok sayıldı.",
        "guidedPairingSaved": "Yönlendirmeli eşleştirme {{sensorId}} kaydetti."
      },
      "confirm": {
        "deletedNotice": "{{name}}, RF Bridge'den kaldırıldı. Daha sonra geri yükleyebilirsiniz.",
        "resetLearningTitle": "Öğrenmeyi sıfırla",
        "resetLearningAndOverrideTitle": "Öğrenmeyi sıfırla ve geçersiz kılmayı temizle",
        "resetLearningMessage": "Bu, sahipliği ve kullanıcı türünü korur, ancak öğrenilen çalışma zamanı durumunu temizler.",
        "resetLearningAndOverrideMessage": "Bu, sahipliği korur, ancak öğrenilen çalışma zamanı durumunu ve kullanıcı türü geçersiz kılmasını temizler.",
        "deleteSensorTitle": "Sensörü sil",
        "deleteSensorMessage": "{{name}} silinsin mi? Bu, eşleştirilmiş sensörü ve öğrenilen modelini kaldırır.",
        "editCodesTitle": "Eşleştirilmiş kodları düzenle",
        "editCodesMessage": "Eşleştirilmiş kodları değiştirmek tanımayı bozabilir, öğrenilen davranışı geçersiz kılabilir ve öğrenme sıfırlaması gerektirebilir.",
        "editCodesAcknowledge": "Bunun tanımayı bozabileceğini anlıyorum",
        "fullReplaceTitle": "Tam değiştirme içe aktarımı",
        "fullReplaceMessage": "Bu, mevcut sensör kümesini içe aktarılan sensörlerle değiştirecek.",
        "replaceAll": "Tümünü değiştir",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Mevcut sensörler: {{count}}",
        "currentSensors_one": "Mevcut sensörler: {{count}}",
        "incomingSensors": "Gelen sensörler: {{count}}",
        "incomingSensors_one": "Gelen sensörler: {{count}}",
        "replaceConflictsTitle": "Çakışan sensörleri değiştir",
        "replaceConflictsMessage": "Bu, içe aktarmayla çakışan imzaları paylaşan mevcut sensörlerin üzerine yazabilir.",
        "applyImport": "İçe aktarmayı uygula",
        "sensorId": "Sensör kimliği: {{id}}",
        "type": "Tür: {{type}}",
        "signature": "İmza: {{signature}}",
        "currentSignature": "Geçerli imza: {{signature}}",
        "typeToContinue": "Devam etmek için {{value}} yazın",
        "lifecycleDone": "RF sensör yaşam döngüsü eylemi tamamlandı: {{action}}.",
        "lifecycleForget": "Bastırmayı unut",
        "lifecycleIrreversibleMessage": "Bu eylem önceki RF yapılandırmasını otomatik olarak geri yükleyemez.",
        "lifecyclePreviewFailed": "RF Bridge yaşam döngüsü önizlemesi başarısız oldu",
        "lifecyclePurge": "Yapılandırmayı kalıcı olarak sil",
        "lifecycleRestore": "Devre dışı geri yükle",
        "lifecycleRestoreMessage": "Türetilen RUBISE kayıtları tetikleme yetkisi olmadan yeniden oluşturulacak.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Sistem özeti",
        "systemSummaryDescription": "Geçerli RF Bridge envanteri ve tanıma kapsamı.",
        "pairedSensors": "Eşleştirilmiş sensörler",
        "manualOverrides": "Elle geçersiz kılmalar",
        "sensorsWithWarnings": "Uyarısı olan sensörler",
        "pairingStatus": "Eşleştirme durumu",
        "pairingStatusDescription": "Geçerli eşleştirme durumu ve en son sonuç.",
        "pairingIdle": "Eşleştirme boşta",
        "recentActivitySnapshot": "Son etkinlik anlık görüntüsü",
        "recentActivityDescription": "En son yenilemede en son görülen sensörler.",
        "noRecentActivity": "Son etkinlik anlık görüntüsü yok",
        "liveViewHint": "Sensör etkinliğini gerçek zamanlı izlemek için Sensörler > Canlı görünüm'ü kullanın.",
        "sensorHealth": "Sensör sağlığı / uyarıları",
        "sensorHealthDescription": "İncelenmesi gereken uyarı gruplarını ve sensörleri açın.",
        "diagnosticsHint": "Gelişmiş anomali ve öğrenme ayrıntıları Tanılama'da bulunur.",
        "quickActions": {
          "title": "Hızlı eylemler",
          "description": "Yaygın RF Bridge bakım eylemleri.",
          "pair": {
            "title": "Bir sensör eşleştir",
            "description": "Eşleştirme penceresini açın ve yeni bir RF sensörü öğrenin."
          },
          "sensors": {
            "title": "Sensörleri incele",
            "description": "Eşleştirilmiş RF sensörlerini arayın, inceleyin ve yönetin."
          },
          "importExport": {
            "title": "Yedekle veya geri yükle",
            "description": "Eşleştirilmiş RF sensörlerini dışa aktarın veya bir içe aktarma dosyasını doğrulayın."
          },
          "diagnostics": {
            "title": "Tanılama",
            "description": "Uyarıları inceleyin ve RF Bridge tanılamasını indirin."
          }
        },
        "quickActionsDescription": "Yaygın RF Bridge bakım eylemleri.",
        "remaining": "{{seconds}} sn kaldı",
        "status": {
          "title": "RF Bridge durumu",
          "description": "Geçerli RF Bridge envanteri ve tanıma kapsamı."
        },
        "runtime": "Çalışma zamanı",
        "recentActivityCount": "Son etkinlik",
        "warnings": {
          "title": "Uyarılar"
        },
        "recentActivity": {
          "title": "Son etkinlik anlık görüntüsü",
          "description": "En son yenilemede en son görülen sensörler.",
          "emptyTitle": "Son etkinlik anlık görüntüsü yok",
          "emptyDescription": "Sensör etkinliğini gerçek zamanlı izlemek için Sensörler > Canlı görünüm'ü kullanın."
        },
        "noWarnings": "RF Bridge sensör uyarısı yok.",
        "warningGroups": {
          "mappingPending": "Açık/kapalı henüz bilinmiyor",
          "modeBlocked": "Mod engelledi",
          "suppressed": "Bastırıldı",
          "needsReview": "İnceleme gerekli",
          "noTriggerAnchor": "Tetikleme çapası yok",
          "anomaly": "Anomali",
          "override": "Geçersiz kılma",
          "sliceEmpty": "Dilim boş",
          "codeEvidence": "Kod kanıtı"
        }
      },
      "live": {
        "title": "Canlı sensör etkinliği",
        "description": "Bu çekmece açıkken gerçek zamanlı sensör vuruşları.",
        "emptyTitle": "Henüz canlı sensör etkinliği yok",
        "emptyDescription": "Etkinliğin burada görünmesi için bu çekmece açıkken bir sensörü tetikleyin."
      },
      "importExport": {
        "exportTitle": "Dışa aktar",
        "exportDescription": "Geçerli eşleştirilmiş sensörleri veya bir tanılama anlık görüntüsünü indirin.",
        "exportSensors": "Sensörleri dışa aktar",
        "downloadDiagnostics": "Tanılamayı indir",
        "importTitle": "İçe aktar",
        "importDescription": "Bir sensör JSON dosyası seçin ve uygulamadan önce doğrulayın.",
        "chooseJson": "Sensör JSON'u seç",
        "validateImport": "İçe aktarmayı doğrula",
        "previewTitle": "Önizle / uygula",
        "previewDescription": "Gelen değişiklikleri inceleyin ve nasıl uygulanacağını seçin.",
        "safe": "Güvenli",
        "duplicates": "Yinelenenler",
        "conflicts": "Çakışmalar",
        "addSafe": "Güvenli olanları ekle",
        "replaceConflicts": "Çakışmaları değiştir",
        "fullReplace": "Tam değiştirme",
        "fullReplaceWarning": "Tam değiştirme mevcut sensörleri kaldırır ve değiştirir.",
        "applyImport": "İçe aktarmayı uygula",
        "noPreviewTitle": "Henüz içe aktarma önizlemesi yok",
        "noPreviewDescription": "Değişiklikleri önizlemek için bir dosya seçin ve doğrulayın.",
        "table": {
          "nameId": "Ad / Kimlik",
          "type": "Tür",
          "action": "Eylem",
          "reason": "Neden"
        },
        "backup": {
          "title": "Yedekle",
          "description": "Eşleştirilmiş RF sensörlerini dışa aktarın veya bir tanılama anlık görüntüsü indirin."
        },
        "restore": {
          "title": "Geri yükle",
          "description": "Bir sensör JSON dosyası seçin ve değişiklikleri uygulamadan önce doğrulayın."
        },
        "noPreview": "Henüz içe aktarma önizlemesi yok."
      },
      "diagnostics": {
        "emptyTitle": "Tanılama yüklenmedi",
        "emptyDescription": "En son tanılama anlık görüntüsünü yüklemek için yenileyin veya indirin.",
        "snapshotSummary": "Anlık görüntü özeti",
        "snapshotDescription": "Home Assistant ortamı ve RF Bridge anlık görüntü toplamları.",
        "generated": "Oluşturuldu",
        "haVersion": "HA sürümü",
        "python": "Python",
        "timeZone": "Saat dilimi",
        "totalSensors": "Toplam sensör",
        "uniqueCodes": "Benzersiz RF kodları",
        "dominantCodes": {
          "title": "Baskın RF kodları"
        },
        "sensorSummary": "Sensör tanılama özeti",
        "sensorSummaryDescription": "Geçerli uyarı grupları olan eşleştirilmiş sensörler.",
        "anomalies": "Anomaliler",
        "codeEvidence": "Kod kanıtı",
        "sliceEmpty": "Dilim boş",
        "downloadTitle": "Ham tanılamayı indir / incele",
        "downloadDescription": "Anlık görüntüyü indirin veya ham tanılama veri yükünü inceleyin.",
        "downloadJson": "Tanılama JSON'unu indir",
        "rawJson": "Ham tanılama JSON'u",
        "snapshot": {
          "title": "Anlık görüntü özeti"
        },
        "warnings": {
          "title": "Sensör uyarıları"
        },
        "dominantCodesDescription": "Geçerli tanılama anlık görüntüsünde en sık gözlemlenen RF kodları.",
        "noDominantCodes": "Bu anlık görüntüde baskın RF kodu yok.",
        "showingTopCodes": "En çok görülen RF kodları gösteriliyor.",
        "anomalyReview": {
          "title": "Anomali incelemesi",
          "description": "Eşleştirilmiş sensörlerle ilgili görünen ama güvenilir tetikleme kodu olmayan RF kodlarını inceleyin.",
          "empty": "Çözülmemiş RF anomalisi yok.",
          "unresolved": "Çözülmemiş",
          "associated": "İlişkilendirildi",
          "dismissed": "Yok sayıldı",
          "doesNotTrigger": "Alarmı tetiklemez",
          "associateNonTriggering": "Tetiklemeyen olarak ilişkilendir",
          "dismiss": "Yok say",
          "restore": "Geri yükle",
          "unassociate": "İlişkiyi kaldır",
          "markAsBattery": "Pil olarak işaretle",
          "markAsTamper": "Kurcalama olarak işaretle",
          "autoEvidenceNote": "Otomatik kanıt yalnızca olası eşlik eden veya durum kodlarını işaretler. Kurcalama veya durum türü elle ya da açık cihaz kanıtıyla doğrulanmalıdır. RF Bridge düşük pili algılayamaz.",
          "seenInLastActivations": "Son {{total}} kabul edilen etkinleştirmenin {{count}} tanesinde görüldü",
          "seenInLastActivations_one": "Son {{total}} kabul edilen etkinleştirmenin {{count}} tanesinde görüldü"
        }
      },
      "detail": {
        "selectTitle": "Bir sensör seçin",
        "selectDescription": "Burada incelemek için listeden bir sensör seçin.",
        "summary": "Özet",
        "summaryDescription": "Sensör kimliğini ve geçersiz kılma üst verilerini yönetin.",
        "name": "Ad",
        "nameHelp": "Panelde gösterilen görünen ad",
        "userTypeOverride": "Kullanıcı türü geçersiz kılma",
        "userTypeOverrideHelp": "İsteğe bağlı elle geçersiz kılma. Çıkarılan davranışı korumak için ayarsız bırakın.",
        "useInferredType": "Çıkarılan türü kullan",
        "sensorId": "Sensör kimliği",
        "effectiveType": "Etkin tür",
        "userType": "Kullanıcı türü",
        "inherited": "Devralındı",
        "inferredType": "Çıkarılan tür",
        "managedZone": "Yönetilen bölge",
        "managedOrigin": "Yönetilen kaynak",
        "confidence": "Güven",
        "created": "Oluşturuldu",
        "saveChanges": "Değişiklikleri kaydet",
        "resetChanges": "Değişiklikleri sıfırla",
        "alarmRouting": "Alarm yönlendirme",
        "alarmRoutingDescription": "Bu sensörün alarm hattı tarafından şu anda nasıl değerlendirildiği.",
        "alarmState": "Alarm durumu",
        "currentArmMode": "Geçerli kurma modu",
        "triggerPathNow": "Şu anki tetikleme yolu",
        "blockReason": "Engelleme nedeni",
        "noTriggerContext": "Etkin tetikleme bağlamı yok",
        "blocked": "Engellendi",
        "notBlocked": "Engellenmedi",
        "recognition": "Tanıma",
        "recognitionDescription": "Geçerli tetikleme yetkisi ve tanıma sağlığı.",
        "recognitionMode": "Tanıma modu",
        "triggerGate": "Tetikleme kapısı",
        "totalAttempts": "Toplam deneme",
        "recognizedBursts": "Tanınan patlamalar",
        "suppressionRatio": "Bastırma oranı",
        "lastSuppressedReason": "Son bastırma nedeni",
        "triggerCapableCodes": "Tetiklemeye uygun kodlar",
        "triggerCapableHelp": "Bu sensörü tetiklemesine izin verilen kodlar",
        "associatedOnlyCodes": "Yalnızca ilişkilendirilmiş kodlar",
        "associatedOnlyHelp": "İlk tetikleme çapası olmayan sahip olunan kodlar",
        "stateLearning": "Durum öğrenme",
        "stateLearningDescription": "Kapı durumu kovaları, anlamları ve geçiş kanıtı.",
        "stateKind": "Durum türü",
        "learningStatus": "Öğrenme durumu",
        "semanticMapping": "Anlamsal eşleme",
        "mappingReady": "Eşleme hazır",
        "mappingSource": "Eşleme kaynağı",
        "transitions": "Geçişler",
        "longIdleResolutions": "Uzun boşta çözümleri",
        "bucketA": "Sinyal A",
        "bucketAHelp": "Geçerli durum kovası A",
        "bucketB": "Sinyal B",
        "bucketBHelp": "Geçerli durum kovası B",
        "seedBucketA": "A kovası tohumları",
        "seedBucketAHelp": "İlk A tarafı eşleştirme tohumları",
        "seedBucketB": "B kovası tohumları",
        "seedBucketBHelp": "İlk B tarafı eşleştirme tohumları",
        "noStateTitle": "Kalıcı durum modeli yok",
        "noStateDescription": "Bu sensör şu anda kalıcı bir durum modeli sunmuyor.",
        "diagnosticsSummary": "Tanılama özeti",
        "diagnosticsSummaryDescription": "Daha derin çalışma zamanı sinyallerinin basit bir özeti. Tam dökümler Tanılama'dadır.",
        "anomaliesDetected": "Algılanan anomaliler",
        "recognitionSuppressions": "Tanıma bastırmaları",
        "sliceEmptyCount": "Dilim boş sayısı",
        "advancedDiagnostics": "Gelişmiş tanılama",
        "availableInDiagnostics": "Tanılama'da bulunur",
        "viewDiagnostics": "Tanılamayı görüntüle",
        "codes": "Kodlar",
        "codesDescription": "Salt okunur sahiplik ve tetikleme kodu grupları.",
        "primarySignatureCodes": "Birincil / imza kodları",
        "primarySignatureHelp": "Birincil sahiplik çapaları",
        "baseline": "Temel",
        "baselineHelp": "Sahip olunan temel kodlar",
        "triggerCapable": "Tetiklemeye uygun",
        "triggerCapableInitialHelp": "İlk tetikleme çapaları",
        "secondaryAssociated": "İkincil / ilişkilendirilmiş",
        "secondaryAssociatedHelp": "Sahip olunan tetiklemeyen kodlar",
        "editPairedCodes": "Eşleştirilmiş kodları düzenle",
        "actionsDescription": "Güvenli, hassas ve tehlikeli bakım işlemleri.",
        "safe": "Güvenli",
        "sensitive": "Hassas",
        "dangerous": "Tehlikeli",
        "saveNameType": "Adı/türü kaydet",
        "resetLearning": "Öğrenmeyi sıfırla",
        "resetLearningAndOverride": "Öğrenmeyi sıfırla ve geçersiz kılmayı temizle",
        "deleteSensor": "Sensörü sil",
        "openClosedOverride": "Açık / kapalı geçersiz kılma",
        "needsBothSides": "Önce hem A hem B kapı taraflarına ihtiyaç var",
        "mappingConfidence": "Güven {{confidence}} - {{reason}}",
        "unmapped": "eşlenmemiş",
        "swap": "Değiştir",
        "automatic": "Otomatik",
        "lastSeen": "Son görülme",
        "primaryCodes": "Birincil kodlar",
        "secondaryCodes": "İkincil kodlar",
        "acceptedValues": "Kabul edilen değerler"
      },
      "codeList": {
        "none": "Yok",
        "codes": "Kodlar",
        "copied": "{{title}} kopyalandı"
      },
      "signature": {
        "title": "Eşleştirilmiş kodları düzenle",
        "warning": "İmza değişiklikleri tanımayı bozabilir, öğrenilen davranışı geçersiz kılabilir ve sonrasında öğrenme sıfırlaması gerektirebilir.",
        "currentSignature": "Geçerli imza",
        "currentBaseline": "Geçerli temel",
        "currentTriggerCodes": "Geçerli tetiklemeye uygun kodlar",
        "proposedSignature": "Önerilen imza",
        "added": "Eklendi",
        "removed": "Kaldırıldı",
        "validation": "Doğrulama",
        "valid": "İmza geçerli görünüyor",
        "invalid": "İmza boş olamaz",
        "likelyConflicts": "Olası çakışmalar",
        "exact": "tam",
        "overlap": "örtüşme",
        "acknowledge": "Bunun tanımayı bozabileceğini anlıyorum",
        "typeUpdate": "Devam etmek için UPDATE yazın",
        "saveCodes": "Kodları kaydet",
        "discardConfirm": "Kaydedilmemiş imza değişiklikleri atılsın mı?"
      },
      "time": {
        "never": "Hiç",
        "none": "Yok",
        "noRecentActivity": "Son etkinlik yok",
        "justNow": "Az önce",
        "secondsAgo": "{{count}} sn önce",
        "secondsAgo_one": "{{count}} sn önce",
        "minutesAgo": "{{count}} dk önce",
        "minutesAgo_one": "{{count}} dk önce",
        "hoursAgo": "{{count}} sa önce",
        "hoursAgo_one": "{{count}} sa önce"
      },
      "warnings": {
        "mappingPending": {
          "label": "Açık/kapalı henüz bilinmiyor",
          "description": "Bu sensörün RF etkinliğini RUBISE tam olarak sınıflandırmadan önce hâlâ incelenmesi gerekiyor.",
          "effect": "Sensör tanınıyor olabilir, ancak bazı davranışlara henüz güvenilmeyebilir.",
          "recommendedAction": "Sensörleri açın ve sensör eşlemesini inceleyin."
        },
        "modeBlocked": {
          "label": "Mod engelledi",
          "description": "Bu sensörün bir veya daha fazla alarm modu için engellenen etkinliği var.",
          "effect": "Sensörün tetiklemesine izin verilmeyen modlarda etkinlik yok sayılabilir.",
          "recommendedAction": "Sensör modu ayarlarını ve bölge atamalarını inceleyin."
        },
        "suppressed": {
          "label": "Bastırıldı",
          "description": "Bu sensörün etkinliği şu anda RF Bridge güvenlik kuralları tarafından bastırılıyor.",
          "effect": "Bastırılan etkinlik güvenilir bir tetikleyici olarak yükseltilmez.",
          "recommendedAction": "Davranışı değiştirmeden önce Tanılama'yı açın ve son RF etkinliğini inceleyin."
        },
        "needsReview": {
          "label": "İnceleme gerekli",
          "description": "Bu sensörün kontrol edilmesi gereken öğrenilmiş davranışı veya üst verisi var.",
          "effect": "RUBISE çalışmaya devam edebilir, ancak sensör en iyi şekilde sınıflandırılmamış olabilir.",
          "recommendedAction": "Sensörleri açın ve sensör türünü, odayı ve tetikleme davranışını doğrulayın."
        },
        "noTriggerAnchor": {
          "label": "Tetikleme çapası yok",
          "description": "RUBISE bu sensör için güvenilir, tetiklemeye uygun bir RF kodu belirlemedi.",
          "effect": "Güvenilir bir kod öğrenilene kadar sensör alarmı tetikleyemeyebilir.",
          "recommendedAction": "RUBISE doğru kodu öğrenebilsin diye sensörü normal şekilde tetikleyin veya yeniden eşleştirin."
        },
        "common": {
          "whatItMeans": "Anlamı:",
          "effect": "Etkisi:",
          "recommendedAction": "Yapılacak:"
        },
        "anomaly": {
          "label": "Anomali",
          "description": "Bu sensör, normal öğrenilmiş davranışıyla eşleşmeyen RF kodları yayar.",
          "effect": "Bazı kodlar kurcalama, geri yükleme, durum veya cihaza özgü sinyalleri temsil ediyor olabilir.",
          "recommendedAction": "Tanılama'yı inceleyin ve ek kodların yalnızca ilişkilendirilmiş mi kalacağına yoksa tekrarlanan kanıttan sonra yükseltilip yükseltilmeyeceğine karar verin."
        },
        "override": {
          "label": "Geçersiz kılma",
          "description": "Bu sensörün öğrenilmiş RF Bridge davranışını geçersiz kılan elle ayarları var.",
          "effect": "Elle seçimler otomatik öğrenmeye göre önceliklidir.",
          "recommendedAction": "Geçersiz kılma artık gerekmiyorsa sensörü inceleyin."
        },
        "sliceEmpty": {
          "label": "Dilim boş",
          "description": "RUBISE son RF etkinliğinden kullanışlı bir etkinleştirme dilimi türetemedi.",
          "effect": "Öğrenme ve tanılama bu sensör için daha az kanıta sahip olabilir.",
          "recommendedAction": "Sensörü yeniden tetikleyin ve uyarı sürerse Tanılama'yı inceleyin."
        },
        "codeEvidence": {
          "label": "Kod kanıtı",
          "description": "Bu sensörün RF kod kanıtı henüz otomatik yükseltme için yeterince güçlü değil.",
          "effect": "RUBISE, tekrarlanan etkinlik rolünü doğrulayana kadar kodu temkinli tutar.",
          "recommendedAction": "Sensörü normal şekilde kullanın ve kodun yalnızca ilişkilendirilmiş kalıp kalmayacağını inceleyin."
        }
      },
      "status": {
        "idle": "Boşta",
        "success": "Başarılı",
        "failed": "Başarısız",
        "duplicate": "Yinelenen",
        "latestOutcome": "Son eşleştirme sonucu",
        "warning": "Uyarı",
        "review": "İnceleme gerekli",
        "confirm": "Onayla"
      },
      "warningFilters": {
        "override": "Geçersiz kılma",
        "mapping_pending": "Açık/kapalı henüz bilinmiyor",
        "suppressed": "Bastırıldı",
        "mode_blocked": "Mod engelledi",
        "unresolved": "Çözülmemiş",
        "no_trigger_anchor": "Tetikleme çapası yok",
        "anomaly": "Anomali",
        "needs_review": "İnceleme gerekli",
        "slice_empty": "Dilim boş",
        "code_evidence": "Kod kanıtı"
      },
      "sort": {
        "name": "Ad",
        "activity": "Etkinlik",
        "type": "Tür",
        "created": "Oluşturuldu"
      },
      "sensors": {
        "description": "Eşleştirilmiş sensörleri arayın, filtreleyin ve inceleyin.",
        "searchPlaceholder": "Ad, kimlik veya kod ara",
        "type": "Tür",
        "warning": "Uyarı",
        "sort": "Sırala",
        "liveViewOpen": "Canlı görünüm açık",
        "resetFilters": "Filtreleri sıfırla",
        "filtersActive": "Filtreler etkin",
        "clearFilters": "Filtreleri temizle",
        "activeSearch": "Arama: {{value}}",
        "activeType": "Tür: {{value}}",
        "activeWarning": "Uyarı: {{value}}",
        "noMatch": "Geçerli filtrelerle eşleşen sensör yok",
        "noMatchDescription": "Arama veya uyarı filtrelerini temizlemeyi deneyin.",
        "backToSensors": "Sensörlere dön",
        "empty": {
          "title": "Henüz eşleştirilmiş RF sensörü yok",
          "description": "Yeni bir RF kapı, PIR, kumanda veya bilinmeyen sensör öğrenmek için eşleştirmeyi başlatın."
        },
        "details": {
          "triggerCapableCodes": "Tetiklemeye uygun kodlar",
          "triggerCapableDescription": "Bu RF sensörünü etkinleştirmeye güvenilen kodlar.",
          "associatedCodes": "İlişkilendirilmiş tetiklemeyen kodlar",
          "associatedDescription": "Kurcalama, denetim, durum veya bilinmeyen ikincil sinyaller gibi bu sensörle ilgili kodlar. Bunlar alarmı tetiklemez.",
          "unresolvedAnomalies": "Çözülmemiş anomaliler",
          "noAssociatedCodes": "İlişkilendirilmiş tetiklemeyen kod yok.",
          "noUnresolvedAnomalies": "Çözülmemiş anomali yok."
        },
        "lifecycleRemovedTitle": "Kaldırılan RF sensörleri",
        "lifecycleRemovedBody": "RF Bridge, güvenle geri yüklenebilmeleri için bu kayıtları saklar. Geri yüklenen sensörler devre dışı kalır.",
        "lifecycleSuppressedTitle": "Bastırılan RF imzaları",
        "lifecycleSuppressedBody": "Aynı RF cihazının yeniden eşleştirilebilmesi için bastırılmış bir imzayı unutun."
      },
      "pairing": {
        "control": "Eşleştirme denetimi",
        "controlDescription": "Bir eşleştirme penceresi başlatın ve geçerli durumunu izleyin.",
        "window": "Eşleştirme penceresi",
        "windowHelp": "Varsayılan {{defaultSeconds}} sn. Oturum başına {{minSeconds}} sn ile {{maxSeconds}} sn arasında bir pencere seçebilirsiniz.",
        "finalizing": "Sonlandırılıyor - geç patlamalar {{seconds}} sn boyunca kabul ediliyor",
        "active": "Eşleştirme etkin - {{window}} sn'lik pencereden {{remaining}} sn kaldı",
        "notRunYet": "Henüz eşleştirme çalıştırılmadı.",
        "manualAdd": "Elle sensör ekle",
        "manualAddDescription": "Bilinen kodlardan doğrudan sensör eklemek için yalnızca gelişmiş yedek yöntem.",
        "optionalDisplayName": "İsteğe bağlı görünen ad",
        "typeOverride": "Tür geçersiz kılma",
        "unknownUnset": "Bilinmiyor / ayarsız",
        "signatureCodes": "İmza kodları",
        "signaturePlaceholder": "Satır başına bir kod veya virgülle ayrılmış",
        "signatureHelp": "Yalnızca sahip olunan imza kodlarını ekleyin. Sensör kimliği otomatik oluşturulur.",
        "result": "Eşleştirme sonucu",
        "resultDescription": "Son eşleştirme sonucu ve sahip olunan kod grupları.",
        "diagnostics": "Eşleştirme tanılaması",
        "diagnosticsDescription": "Kazanan seçimi ve eşleştirme profili özeti.",
        "summaryMode": "Mod",
        "summaryWinnerReject": "Kazanan / reddedilen",
        "summaryCoverage": "Kapsam",
        "summaryMargin": "Pay",
        "stateAnchorPrimaryCodes": "Durum çapası birincil kodları",
        "familyAuxiliaryCodes": "Aile yardımcı kodları",
        "companionOnlyCodes": "Yalnızca eşlik eden kodlar",
        "rawPairingProfile": "Ham eşleştirme profili",
        "lastCreated": "Son eşleştirme {{sensor}} oluşturdu",
        "lastDuplicate": "Son eşleştirme mevcut bir sensörle eşleşti.",
        "lastFailed": "Son eşleştirme başarısız oldu: {{reason}}",
        "pairedWithAuxiliary": "Yardımcı kodlarla eşleştirildi",
        "pairedAsDoorFamilySensor": "Kapı ailesi sensörü olarak eşleştirildi",
        "pairedAsSimpleSensor": "Basit sensör olarak eşleştirildi",
        "matchedExistingSensor": "Mevcut {{sensor}} sensörüyle eşleşti",
        "failedGeneric": "Eşleştirme başarısız oldu.",
        "openSensor": "Sensörü aç",
        "openExistingSensor": "Mevcut sensörü aç",
        "pairAnother": "Başka birini eşleştir",
        "openDiagnostics": "Tanılamayı aç",
        "title": "RF sensörünü eşleştir",
        "description": "Geçici bir öğrenme penceresi açın ve bir RF sensörünü tetikleyin.",
        "disabled": "RF Bridge devre dışıyken eşleştirme kullanılamaz.",
        "status": {
          "idle": "Boşta",
          "listening": "Dinleniyor",
          "success": "Başarılı",
          "failed": "Başarısız",
          "duplicate": "Yinelenen"
        },
        "profile": {
          "title": "Ne eşleştiriyorsunuz?",
          "auto": {
            "label": "Otomatik / Akıllı algılama",
            "description": "RUBISE RF etkinliğini analiz eder ve en iyi sensör modelini otomatik olarak belirler. Bu varsayılandır ve çoğu sensör için iyi çalışır."
          },
          "doorContact": {
            "label": "Kapı / Kontak sensörü",
            "description": "Kapı, pencere, çekmece veya kontak sensörü gibi açık/kapalı sensörler için kullanın. RUBISE, güvenilir bir kapı sensörü olarak kaydetmeden önce her iki durumun da kanıtını isteyecek."
          },
          "pirMotion": {
            "label": "PIR / Hareket sensörü",
            "description": "Hareket sensörleri için kullanın. RUBISE, kalıcı açık/kapalı durumları olmayan, tekrarlanan hareket tarzı etkinleştirme bekler."
          },
          "remoteOther": {
            "label": "Kumanda / Düğme / Diğer",
            "description": "Kumandalar, panik düğmeleri, kapı zilleri, tek atımlık sensörler veya bilinmeyen RF cihazları için kullanın. Daha sonra incelemediğiniz sürece RUBISE bunu kapı/kontak sensörü olarak değerlendirmekten kaçınır."
          }
        },
        "instructions": {
          "auto": "Mevcut otomatik eşleştirme mantığını kullanın. Emin olmadığınızda veya sensörün alışılmadık RF davranışı olduğunda en iyisi.",
          "doorContact": "Kapı/kontak sensörleri için eşleştirme sırasında 3 tam açma/kapama döngüsünü tamamlayın. RUBISE durumları net biçimde ayırabilsin diye her hareket arasında 2 ila 3 saniye bekleyin.\n\nÖrnek:\nAç -> 2-3 sn bekle -> Kapat -> 2-3 sn bekle -> Aç -> 2-3 sn bekle -> Kapat -> 2-3 sn bekle -> Aç -> 2-3 sn bekle -> Kapat\n\nBir kapı sensörünü yalnızca tek bir hareketle eşleştirmeyin. RUBISE'ın onu güvenle kapı/kontak sensörü olarak kullanabilmesi için her iki duruma da ihtiyacı vardır.",
          "pirMotion": "Eşleştirme sırasında hareket sensörünü birkaç kez tetikleyin. Sensörün bekleme süresi varsa tetiklemeler arasında birkaç saniye bekleyin.",
          "remoteOther": "Bunu kumandalar, düğmeler, kapı zilleri, panik düğmeleri veya kalıcı açık/kapalı durumu temsil etmeyen RF cihazları için kullanın."
        },
        "lastNeedsReview": "Son eşleştirme inceleme gerektiriyor: {{reason}}",
        "confirm": {
          "title": "Yeni RF sensörü bulundu",
          "detectedType": "Algılanan tür",
          "expectedProfile": "Beklenen profil",
          "triggerCapableCodes": "Tetiklemeye uygun kodlar",
          "nonTriggeringCodes": "Yalnızca ilişkilendirilmiş / tetiklemeyen kodlar",
          "stateMapping": "Açık/kapalı durum eşlemesi",
          "warnings": "Uyarılar"
        },
        "review": {
          "title": "Eşleştirme inceleme gerektiriyor"
        },
        "validation": {
          "autoMode": "Otomatik mod mevcut eşleştirme davranışını korudu.",
          "guidedConfirmRequired": "Kaydetmeden önce algılanan RF sensörünü inceleyin.",
          "doorTwoStateConfirmed": "Kapı/kontak eşleştirmesi her iki durum için güvenilir kanıt buldu.",
          "pirStatelessTriggerConfirmed": "Hareket tarzı eşleştirme güvenilir tetikleme kanıtı buldu.",
          "remoteStatelessTriggerConfirmed": "Kumanda/düğme eşleştirmesi güvenilir tetikleme kanıtı buldu.",
          "doorMissingSecondState": "Kapı eşleştirmesi eksik. RUBISE yalnızca bir güvenilir kapı durumu algıladı, bu yüzden güvenilir bir kapı/kontak sensörü olarak kaydedilmedi.",
          "doorSemanticMappingAmbiguous": "Kapı durumu eşlemesi belirsiz. Bunu bir kapı/kontak sensörü olarak güvenmeden önce açık/kapalı tarafları onaylayın.",
          "doorSecondSideOnlyAnomaly": "İkinci kapı tarafı yalnızca anomali veya tetiklemeyen kanıt olarak göründü.",
          "doorNoTriggerAnchor": "Kapı eşleştirmesi tetiklemeye uygun bir çapa kodu bulamadı.",
          "pirLooksTwoState": "Bu, bir PIR hareket sensöründen çok bir kapı/kontak sensörüne benziyor.",
          "pirNoReliableTrigger": "PIR eşleştirmesi güvenilir bir tetikleme kodu bulamadı.",
          "remoteLooksTwoState": "Bu, bir kumanda/düğme cihazından çok bir kapı/kontak sensörüne benziyor.",
          "ownerConflict": "Eşleştirme, başka bir sensöre ait görünen kodlar buldu.",
          "duplicateSensor": "Eşleştirme mevcut bir sensörle eşleşti.",
          "notEnoughEvidence": "Eşleştirme yeterli güvenilir RF kanıtı toplayamadı."
        },
        "actions": {
          "tryAgain": "Eşleştirmeyi yeniden dene",
          "saveAsUnknown": "Bilinmeyen / durumsuz sensör olarak kaydet",
          "saveForReview": "Yalnızca inceleme için kaydet",
          "confirmSave": "Kaydı onayla",
          "saveAsPirAnyway": "Yine de PIR olarak kaydet",
          "saveAsRemoteAnyway": "Yine de kumanda/düğme olarak kaydet"
        },
        "lastPendingConfirmation": "Son eşleştirme onaylanmaya hazır: {{reason}}",
        "sharedCodesWarning": "Başka bir sensör tarafından da kullanılıyor: {{codes}}. Bu kodlar bu sensörü asla tetiklemez.",
        "openSettings": "RF ayarlarını aç",
        "signalsHeard": "Duyulan sinyal: {{count}}",
        "failure": {
          "noSignal": "RUBISE hiç sinyal duymadı. RF modülünün çevrimiçi olduğunu kontrol edin, sensörü yaklaştırın ve yeniden deneyin.",
          "tooFew": "RUBISE yeterince net sinyal duymadı. Sensörü birkaç saniye arayla 3 veya 4 kez tetikleyin ve yeniden deneyin."
        },
        "doorNow": {
          "question": "Kapı şu anda açık mı, kapalı mı?",
          "help": "Böylece RUBISE hangi sinyalin açık anlamına geldiğini bilir ve kapının kapanması asla açılma gibi görünmez.",
          "notSure": "Emin değilim",
          "savedOpen": "Kaydedildi: kapı açık.",
          "savedClosed": "Kaydedildi: kapı kapalı."
        }
      },
      "actions": {
        "startPairing": "Eşleştirmeyi başlat",
        "openSensors": "Sensörleri aç",
        "openImportExport": "İçe / dışa aktarmayı aç",
        "openDiagnostics": "Tanılamayı aç",
        "openLiveView": "Canlı görünümü aç",
        "openSystemSettings": "RF Bridge ayarlarını aç",
        "openDiagnosticsFiltered": "Tanılamayı aç",
        "openSensorsFiltered": "Sensörleri aç",
        "openSensor": "Sensörü aç",
        "dismissAllAnomalies": "Tüm anomalileri yok say",
        "openSettings": "Ayarları aç"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "RF Bridge ikili sensörlerini sun",
          "description": "Tümleşik RF Bridge sensörleri için Home Assistant binary_sensor varlıkları oluşturun. RF sensörlerini yalnızca RUBISE'ın dahili olarak yönetmesini istiyorsanız bunu kapatın.",
          "warningDuplicateAvoidance": "RF Bridge sensörleri her iki durumda da RF Bridge sekmesinde yönetilir. Yinelenen Home Assistant binary_sensor satırlarını önlemek için sunumu devre dışı bırakın."
        },
        "title": "RF Bridge ayarları",
        "status": {
          "title": "Çalışma zamanı durumu",
          "description": "Tümleşik çalışma zamanı, Harici Uyumluluk Olayı yayını, eşleştirilmiş sensörler ve saklanan patlamalar için salt okunur durum."
        },
        "pairing": {
          "title": "Eşleştirme ve saklama",
          "description": "Öğrenme penceresini, geç patlama güvenlik süresini ve tanılama patlama kapasitesini ayarlayın."
        },
        "runtime": {
          "title": "Çalışma zamanı ve harici entegrasyonlar",
          "description": "Tümleşik girişi, Harici Uyumluluk Olayı yayınını ve isteğe bağlı Home Assistant varlıklarını denetleyin."
        },
        "description": "Tümleşik RF girişini, Harici Uyumluluk Olayı yayınını, eşleştirme pencerelerini ve saklanan tanılama kapasitesini yapılandırın."
      },
      "disabled": {
        "title": "RF Bridge devre dışı",
        "description": "Kayıtlı RF sensörleri ve tanılama kullanılabilir kalır. Eşleştirme ve canlı alım için tümleşik RF Bridge çalışma zamanının etkinleştirilmesi gerekir."
      },
      "codeKinds": {
        "batteryLow": "Pil zayıf",
        "tamper": "Kurcalama",
        "supervision": "Denetim",
        "status": "Durum kodu",
        "unknownSecondary": "Bilinmeyen ikincil kod",
        "other": "Diğer kod",
        "associated": "İlişkilendirilmiş kod",
        "trigger": "Tetikleme kodu",
        "unknownCompanion": "Bilinmeyen eşlik eden kod",
        "possibleCompanion": "Olası eşlik eden kod",
        "possibleStatusCompanion": "Olası durum / eşlik eden kod",
        "possibleBatteryStatusCompanion": "Olası pil/durum eşlik eden kodu",
        "possibleTamperStatusCompanion": "Olası kurcalama/durum eşlik eden kodu"
      },
      "help": {
        "actions": {
          "openPairing": "Eşleştirmeyi aç",
          "openSensors": "Sensörleri aç",
          "openDiagnostics": "Tanılamayı aç",
          "openSystem": "Sistem ayarlarını aç",
          "openImportExport": "İçe / Dışa Aktarmayı aç"
        },
        "registry": {
          "services": "RF Bridge hizmetleri",
          "sensorTypes": "Yönetilen RF sensör türleri",
          "compatibilityEvents": "İsteğe bağlı uyumluluk olayları",
          "pairingProfiles": "Bu sürümün desteklediği eşleştirme profilleri",
          "warningCategories": "Tanılama uyarı kategorileri",
          "anomalyActions": "Kullanılabilir anomali inceleme eylemleri"
        },
        "sections": {
          "setup": {
            "title": "İlk kurulum",
            "points": {
              "1": "Home Assistant'ta alıcıyı veya ESPHome köprüsünü bağlayın ve doğrulayın.",
              "2": "Sistem ayarlarında Tümleşik RF Bridge'i etkinleştirin.",
              "3": "Taşıma sırasında bağımsız uyumluluk olaylarının tüketilip tüketilmeyeceğini seçin.",
              "4": "Aynı çerçeveyi iki kez alan yinelenen yetkili hatlar çalıştırmaktan kaçının.",
              "5": "Eşleştirmeye başlamadan önce Tanılama'yı açın ve gözlemlerin geldiğini doğrulayın."
            },
            "summary": "Tek bir yetkili çalışma zamanını etkinleştirin ve temiz RF alımını doğrulayın.",
            "intro": "Donanım alımıyla başlayın, ardından tümleşik yöneticiyi etkinleştirin ve yalnızca bundan sonra alarm sensörlerini eşleştirin."
          },
          "pairing": {
            "title": "Eşleştirme kılavuzu",
            "points": {
              "1": "Kapı kontağı: kapalı başlayın, Kapı Kontağı eşleştirmesini başlatın, ardından birkaç kez açıp kapatın.",
              "2": "PIR: yatışmasını bekleyin, PIR Hareket eşleştirmesini başlatın, ardından birbirinden ayrı birkaç hareket tetiklemesi oluşturun.",
              "3": "Kumanda: Kumanda / Diğer eşleştirmesini başlatın ve yalnızca istenen düğmeye tekrar tekrar basın.",
              "4": "Onaylamadan önce birincil tetikleme kodlarını ve ikincil/durum kanıtını inceleyin.",
              "5": "Bir RF kimliği iki kayda güvenle ait olamayacağından yinelenen imza reddedilir.",
              "6": "Yakalama gürültülü veya belirsizse bir eşlemeyi zorlamak yerine iptal edip tekrarlayın."
            },
            "summary": "Sınırlı bir eşleştirme penceresi içinde bilinçli, tekrarlanan fiziksel eylemleri yakalayın.",
            "intro": "Sessiz bir RF ortamında cihazları teker teker eşleştirin ve uygun profili kullanın."
          },
          "troubleshooting": {
            "title": "Sorun giderme",
            "summary": "Arızaları sırayla aktarımı, sahipliği, öğrenmeyi ve ilkeyi denetleyerek bulun.",
            "points": {
              "1": "Etkinlik yok: alıcı gücünü, günlükleri, frekansı, protokol desteğini, anteni ve alım yapılandırmasını doğrulayın.",
              "2": "Eşleştirme hiçbir şey bulamıyor: yaklaşın, bilinçli tekrarları artırın ve yakındaki RF trafiğini azaltın.",
              "3": "Yinelenen reddedildi: ikinci bir kayıt oluşturmak yerine mevcut sahibi bulun.",
              "4": "Tanındı ama alarm yok: tetikleme yetkisini, sensör etkin durumunu, bölgeyi, modu ve geçerli alarm durumunu inceleyin.",
              "5": "Yanlış açık/kapalı durumu: temiz yönlü testi tekrarlayın ve eşleme kanıtını inceleyin.",
              "6": "Çok fazla anomali: kodları elle sınıflandırmadan önce alıcı gürültüsünü ve donanım yerleşimini kontrol edin."
            },
            "intro": "Aynı anda birkaç ayarı değiştirmek yerine alıcıdan başlayıp hat boyunca ilerleyin."
          },
          "esphome": {
            "title": "ESPHome ilişkisi",
            "points": {
              "1": "Belgelenmiş RUBISE RF alım hizmetini veya desteklenen olay köprüsünü kullanın.",
              "2": "Gizli bilgileri ESPHome/Home Assistant yapılandırmasında tutun; RF tanılamasında veya dışa aktarımlarda asla bulundurmayın.",
              "3": "Yazmadan önce oluşturulan ESPHome YAML'ını doğrulayın ve alarm bölgelerini etkinleştirmeden önce alımı test edin."
            },
            "summary": "ESPHome RF gözlemlerini taşıyabilir; tanıma yetkisi RUBISE'ta kalır.",
            "intro": "Bir ESPHome alıcısı, alarm kararlarına sahip olmadan yakalanan verileri Home Assistant'a ve RUBISE'a sunabilir."
          },
          "what": {
            "title": "RF Bridge ne yapar",
            "summary": "Yaygın 433 MHz sensörlerini RUBISE'ın yönetilen alarm hattına bağlayın.",
            "points": {
              "1": "Uyumlu kapı kontakları, PIR hareket sensörleri, kumandalar ve benzer tek yönlü RF cihazları için kullanın.",
              "2": "RF çoğunlukla kimliği doğrulanmamış ve tek yönlüdür. Kimlik kanıtı olarak değil, alarm girdisi olarak değerlendirin.",
              "3": "RF Bridge, kullanıcıların, bölgelerin, modların, Sensör Yöneticisi'nin veya alarm durum makinesinin yerini almaz."
            },
            "intro": "Tümleşik RF Bridge radyo gözlemlerini alır, patlamaları gruplar, eşleştirilmiş cihazları tanır ve normalleştirilmiş sensör etkinliği yayar."
          },
          "sensorManagement": {
            "title": "RF sensörlerini yönetme",
            "points": {
              "1": "Eşleştirilmiş bir RF sensör kaydı tanıma ve öğrenme üst verilerini saklar.",
              "2": "Bir Sensör Yöneticisi kaydı adı, türü, etkin durumu, bölgeyi ve alarm davranışını denetler.",
              "3": "İsteğe bağlı bir Home Assistant binary_sensor bir kolaylık yansıtmasıdır, RF için gerçeğin kaynağı değildir.",
              "4": "Bir katmanı silmek veya devre dışı bırakmak diğer her katmanın kaldırıldığı anlamına gelmez."
            },
            "summary": "Eşleştirilmiş RF kayıtları, yönetilen sensörler ve HA varlıkları arasındaki farkı bilin.",
            "intro": "RF Bridge kaydı radyo kimliğine sahiptir; Sensör Yöneticisi alarma yönelik yapılandırmaya sahiptir."
          },
          "edgeCases": {
            "title": "Önemli uç durumlar",
            "points": {
              "1": "Tek bir fiziksel eylem çoğunlukla birçok yinelenen çerçeve oluşturur; patlama bastırma beklenen bir durumdur.",
              "2": "Pil veya denetim çerçeveleri bir kullanıcı eylemi olmadan gelebilir.",
              "3": "Kaybolan bir kapanma çerçevesi, yansıtılan kontak durumunu bir sonraki gözleme kadar eski bırakabilir.",
              "4": "Çakışan tanımlayıcıları olan iki cihaza çelişen sahiplik atanmamalıdır.",
              "5": "Karıştırma, tekrar oynatma, girişim veya bitmiş bir pil güvenilir alımı engelleyebilir."
            },
            "intro": "Basit RF cihazlarının, yapılandırmanın tamamen ortadan kaldıramayacağı gerçek sınırlamaları vardır.",
            "summary": "Yinelenen çerçeveleri, pil mesajlarını, girişimi ve tek yönlü durum belirsizliğini hesaba katın."
          },
          "security": {
            "title": "Güvenlik ve gizlilik",
            "points": {
              "1": "Hassas devre dışı bırakma yetkilendirmesi için bir RF kumandayı veya sensörü tek kimlik etkeni olarak kullanmayın.",
              "2": "PIN'i, etiketi veya diğer yönetilen kimlik bilgilerini RUBISE'ın normal yetkilendirme hattı üzerinden kullanın.",
              "3": "Ham RF kodlarını, kimlik bilgilerini, PIN'leri veya ev imzalarını ekran görüntülerinde veya herkese açık günlüklerde asla yayınlamayın.",
              "4": "Uyumluluk olayı ifşasını sınırlayın ve Home Assistant, MQTT, ESPHome ve ağ erişimini koruyun.",
              "5": "Test edilmiş bir yedek tutun ve yeni eşlemelere güvenmeden önce olağandışı RF etkinliğini inceleyin."
            },
            "intro": "Çoğu düşük maliyetli 433 MHz sensörü güçlü kimlik doğrulama veya gizlilik sağlamaz.",
            "summary": "RF'i gözlemlenebilir, tekrar oynatılabilir girdi olarak değerlendirin ve hassas kanıtı rutin arayüzün dışında tutun."
          },
          "frequency": {
            "title": "433 MHz uyumluluğu",
            "summary": "Frekans tek başına protokol uyumluluğunu garanti etmez.",
            "points": {
              "1": "Donanım satın almadan önce cihaz frekansını ve yerel telsiz düzenlemelerini doğrulayın.",
              "2": "Şifreli, değişken kodlu, çift yönlü veya özel ürünler öğrenilemeyebilir.",
              "3": "Menzil; antenlere, duvarlara, girişime, pillere ve alıcı yerleşimine bağlıdır."
            },
            "intro": "Bir alıcı, fiziksel sensörün ürettiği modülasyonu ve protokolü desteklemelidir."
          },
          "zonesModes": {
            "title": "Bölgeler ve kurulu modlar",
            "points": {
              "1": "Eşleştirmeden sonra yönetilen sensörü amaçlanan bölgeye atayın.",
              "2": "O bölgeyi her kurulu moda bilinçli olarak dahil edin veya hariç tutun.",
              "3": "Tüm yolu doğrulamak için canlı etkinliği ve denetimli bir kurma testini kullanın."
            },
            "summary": "Önce tanıma gerçekleşir; sonucu geçerli alarm ilkesi belirler.",
            "intro": "Geçerli bir RF etkinleştirmesi bölge ve mod yapılandırması tarafından bilerek engellenebilir."
          },
          "architecture": {
            "title": "Veriler RUBISE'a nasıl ulaşır",
            "intro": "RUBISE, radyo aktarımını tanımadan ve alarm yetkilendirmesinden ayırır.",
            "points": {
              "1": "Bir alıcı çerçeveyi yakalar ve güvenilir bir entegrasyon normalleştirilmiş bir gözlemi iletir.",
              "2": "RF Bridge tekrarlanan çerçeveleri patlamalar halinde gruplar ve bunları sahibi olunan eşleştirilmiş bir sensörle eşler.",
              "3": "Tanınan bir olay Sensör Yöneticisi'ne girer; burada bölge ve mod ilkesi uygulanır.",
              "4": "Ham RF çerçeveleri alarm geçişlerini doğrudan çağırmamalı veya yönetilen sensör hattını atlamamalıdır."
            },
            "summary": "Alıcıdan ESPHome'a veya entegrasyona, ardından tanıma, Sensör Yöneticisi ve alarm mantığı."
          },
          "testing": {
            "title": "Güvenli test kontrol listesi",
            "points": {
              "1": "Alarmı devre dışı tutun ve alıcının fiziksel cihazı gördüğünü doğrulayın.",
              "2": "Bir cihazı eşleştirin ve adını, türünü ve imza sahipliğini doğrulayın.",
              "3": "Amaçlanan her durumu veya hareket etkinleştirmesini test etmek için canlı etkinliği kullanın.",
              "4": "Eşlik eden/durum trafiğinin tetiklemeye uygun olarak işaretlenmediğini doğrulayın.",
              "5": "Doğru bölgeyi atayın ve amaçlanan kurulu modda dahil edildiğini doğrulayın.",
              "6": "Yetkili bir devre dışı bırakma yöntemi hazırken denetimli bir kurma testi yapın."
            },
            "intro": "Başarılı bir radyo yakalaması tek başına uçtan uca bir alarm testi değildir.",
            "summary": "Alımı, tanımayı, ilkeyi ve alarm davranışını her seferinde bir katman olarak doğrulayın."
          },
          "diagnostics": {
            "title": "Tanılama ve uyarılar",
            "points": {
              "1": "\"Açık/kapalı henüz bilinmiyor\" ve tetikleme çapası yok, eksik öğrenmeyi gösterir.",
              "2": "Mod engelledi, tanımanın başarılı olduğu ama alarm ilkesinin tetiklemeyi engellediği anlamına gelir.",
              "3": "Bastırıldı genellikle yinelenen patlamayı veya tetiklemeyen eşlik eden trafiği gösterir.",
              "4": "İnceleme gerekli, anomali ve kod kanıtı bilinçli insan yorumu gerektirir.",
              "5": "Destek için tanılamayı indirin, ancak dosyayı hassas ev üst verisi olarak değerlendirin."
            },
            "summary": "Ham ev sinyallerini ifşa etmeden kanıtı, bastırmayı ve ilke engellerini okuyun.",
            "intro": "Tanılama, tanıma kalitesini ve bir gözlemin neden etkinleştirmeye dönüşüp dönüşmediğini açıklar."
          },
          "sensorBehavior": {
            "title": "Sensör davranışı ve öğrenme",
            "points": {
              "1": "Birincil kodlar, bilinçli eşleştirme sırasında öğrenilen etkinleştirme kanıtını belirler.",
              "2": "İkincil kodlar pil, kurcalama, denetim, durum veya bilinmeyen eşlik eden trafiği temsil edebilir.",
              "3": "Öğrenme, temiz ve tekrarlanan gerçek dünya gözlemleriyle gelişir.",
              "4": "Öğrenmeyi yalnızca kanıt eskidiğinde veya bilinçli bir donanım değişikliği gerektirdiğinde sıfırlayın."
            },
            "summary": "Tekrarlanan gözlemler tetikleme kanıtını pil, kurcalama ve denetim trafiğinden ayırır.",
            "intro": "Birçok RF sensörü birkaç ilişkili kod iletir; sahip olunan her kodun alarmı etkinleştirmesi gerekmez."
          },
          "doorMapping": {
            "title": "Kapı açık ve kapalı eşlemesi",
            "summary": "Kapı durumu güvenilir yön kanıtı gerektirir.",
            "points": {
              "1": "Eşleştirme sırasında bilinçli açma ve kapama döngüleri kullanın ve diğer RF cihazlarını hareket ettirmekten kaçının.",
              "2": "\"Açık/kapalı henüz bilinmiyor\", RUBISE'ın sensörü tanıdığı ama hangi sinyalin açık anlamına geldiğini bilmediği anlamına gelir.",
              "3": "Tek bir gözlemden durum eşlemesini elle zorlamayın.",
              "4": "Açık/kapalı geçmişine güvenmeden önce her iki geçişi canlı etkinlikte test edin."
            },
            "intro": "Eşleştirilmiş bir kontak, RUBISE hangi gözlemin açık veya kapalı anlamına geldiğini güvenle bilmeden tanınabilir."
          },
          "importExport": {
            "title": "İçe aktarma, dışa aktarma ve kurtarma",
            "summary": "Uygulamadan önce kayıt değişikliklerini doğrulayın.",
            "points": {
              "1": "Önemli RF kaydı bakımından önce dışa aktarın.",
              "2": "Bir içe aktarmayı doğrulayın ve güvenli, yinelenen ve çakışan imzaları inceleyin.",
              "3": "Güvenli ekle muhafazakâr varsayılandır; çakışmaları değiştir ve tam değiştirme bilinçli inceleme gerektirir.",
              "4": "İçe aktarmalar, geri yüklemeden sonra denetimli fiziksel testin yerini almaz."
            },
            "intro": "Dışa aktarımlar taşıma ve kurtarma için eşleştirilmiş sensör yapılandırmasını korur; içe aktarımlar geçerli sahiplikle çakışabilir."
          },
          "binarySensors": {
            "title": "İsteğe bağlı Home Assistant ikili sensörleri",
            "points": {
              "1": "Bu varlıklar yönetilen RF durumunu yansıtır ve isteğe bağlıdır.",
              "2": "Bunları kapatmak RUBISE'ın dahili RF tanımasını devre dışı bırakmaz.",
              "3": "Yansıtılan varlığı yinelenen bir alarm kaynağı olarak RUBISE'a geri beslemeyin."
            },
            "intro": "RUBISE, tümleşik RF sensörleri için HA binary_sensor varlıkları oluşturabilir.",
            "summary": "İkinci bir alarm yolu oluşturmadan tanınan durumları panolar ve otomasyonlar için sunun."
          },
          "triggerAuthority": {
            "title": "Sahiplik ve tetikleme yetkisi",
            "points": {
              "1": "Eşleştirme, kodların tek bir RF sensör kaydına ait olduğunu kanıtlar.",
              "2": "Tetiklemeye uygun kodlar, etkinleştirme kanıtıyla desteklenen daha dar bir alt kümedir.",
              "3": "Tetiklemeyen eşlik eden kodlar, etkinleştirme yayınlamadan tanılamayı güncelleyebilir.",
              "4": "Sensör etkin durumu, bölge dahil edilmesi, kurma modu, atlamalar ve alarm durumu yine de geçerlidir."
            },
            "summary": "Tanınan bir kodun otomatik olarak tetiklemesine izin verilmez.",
            "intro": "İlişkilendirme tetikleme yetkisi vermez. RUBISE açık bir öğrenilmiş tetikleme kanıtı ve normal alarm ilkesini gerektirir."
          },
          "compatibility": {
            "title": "Harici Uyumluluk Olayları",
            "summary": "Doğrulanmış tümleşik RF etkinliğini otomasyonlar ve diğer entegrasyonlar için yayınlayın.",
            "points": {
              "1": "Yayını yalnızca güvenilir bir otomasyon veya entegrasyon genel olay sözleşmesine ihtiyaç duyduğunda etkinleştirin.",
              "2": "Olay adları sabit kalır: rf_bridge_burst, rf_bridge_frame, sensor, battery ve eşleştirme sonuçları.",
              "3": "Yayınlanan her olay tümleşik kaynak işaretleri ve normalleştirilmiş alanlar taşır.",
              "4": "RF değerlerini ve sensör tanımlayıcılarını özel ev telemetrisi olarak değerlendirin."
            },
            "intro": "Harici Uyumluluk Olayları isteğe bağlı, yalnızca çıkış olaylarıdır. RUBISE dışarıdan tetiklenen rf_bridge_* olaylarını asla RF girişi olarak ele almaz."
          },
          "advanced": {
            "title": "Gelişmiş mod ve hizmet başvurusu",
            "points": {
              "1": "Denetimli alım, eşleştirme, dışa/içe aktarma, açılış duyurusu ve öğrenme sıfırlaması için hizmetleri kullanın.",
              "2": "Hizmet çağrıları yine de veri yüklerini doğrular ve RF Bridge yöneticisinden geçer.",
              "3": "Fiziksel davranışı yakalayıp doğrulamadıysanız imzaları elle düzenlemekten kaçının."
            },
            "summary": "Düşük düzeyli araçları yalnızca normal yönlendirmeli iş akışı yetersiz kaldığında kullanın.",
            "intro": "Gelişmiş mod kanıt ve bakım denetimlerini gösterir; alarm güvenlik kurallarını gevşetmez."
          },
          "anomalies": {
            "points": {
              "1": "Yalnızca iyi anlaşılmış kurcalama, denetim veya durum kanıtını ilişkilendirin.",
              "2": "Yok saymak, incelenmiş bir anomaliyi gizler; kodu tetiklemeye uygun yapmaz.",
              "3": "Sonraki kanıt bir kodun sensöre ait olmadığını gösteriyorsa ilişkisini kaldırın.",
              "4": "Herhangi bir model değişikliğinden sonra denetimli testi tekrarlayın."
            },
            "intro": "Anomaliler, öğrenilmiş modele henüz güvenle uymayan gözlemlerdir.",
            "summary": "Kanıtı yanlışlıkla alarm tetikleyicisine terfi ettirmeden sınıflandırın veya yok sayın.",
            "title": "Anomali incelemesi"
          }
        },
        "backToOverview": "Genel bakışa dön",
        "context": {
          "what": {
            "title": "RF Bridge'e yeni misiniz?",
            "description": "Eşleştirmeden önce mimariyi, ilk kurulumu ve güvenlik sınırlarını gözden geçirin."
          },
          "openGuide": "İlgili kılavuzu aç",
          "diagnostics": {
            "title": "Uyarıları güvenli eylemlere dönüştürün",
            "description": "Belirsiz RF kodlarını terfi ettirmeden kanıtı ve anomali incelemesini kullanın."
          },
          "pairing": {
            "title": "Bilinçli bir test sırasıyla eşleştirin",
            "description": "Sensöre özgü eşleştirme adımlarını, beklenen yakalamaları ve yinelenenlerin ele alınmasını görün."
          },
          "sensorManagement": {
            "title": "Sahipliği ve tetikleme yetkisini anlayın",
            "description": "Eşleştirilmiş kayıtların, yönetilen sensörlerin, bölgelerin, modların ve isteğe bağlı HA varlıklarının nasıl farklılaştığını öğrenin."
          },
          "importExport": {
            "title": "Güvenli olmayan çakışmaları içe aktarmadan yedekleyin",
            "description": "Doğrulamayı, birleştirme stratejilerini ve bir RF dışa aktarımının neler içerdiğini gözden geçirin."
          },
          "settings": {
            "title": "Tümleşik çalışma zamanını yapılandırın",
            "description": "RF işlemeyi, uyumluluk olaylarını, Home Assistant varlıklarını ve eşleştirme saklamasını bu özel ayarlar görünümünden etkinleştirin."
          }
        },
        "safetyTitle": "Güvenlik sınırı",
        "snapshot": {
          "paired": "Eşleştirilmiş RF sensörleri",
          "binarySensors": "HA ikili sensörleri",
          "runtime": "Tümleşik çalışma zamanı",
          "compatEvents": "Eski olay yayını",
          "bursts": "Saklanan tanılama patlamaları",
          "externalEvents": "Bağımsız olay uyumluluğu"
        },
        "jumpLabel": "RF Bridge yardım bölümüne git",
        "title": "RF Bridge kurulum ve güvenlik kılavuzu",
        "snapshotTitle": "Geçerli kurulum anlık görüntüsü",
        "snapshotUnavailable": "Canlı RF Bridge anlık görüntüsü kullanılamıyor",
        "loadFailed": "Yardım görünümü yüklenemedi.",
        "snapshotUnavailableHelp": "Kılavuz kullanılabilir durumda. Çalışma zamanı üst verileri yüklenemedi ve hiçbir RF davranışı değiştirilmedi.",
        "snapshotDescription": "Geçerli RF Bridge kaydından gizliliği koruyan sayılar ve anahtarlar. Ham RF kodları burada asla gösterilmez.",
        "failureIsolation": "RF Bridge eşleştirmesi, tanıması ve alarm çalışması etkilenmez. Kılavuzu yeniden deneyin veya diğer sekmeleri kullanmaya devam edin.",
        "description": "433 MHz cihazlarının RUBISE'a nasıl ulaştığını, sensörlerin güvenle nasıl eşleştirileceğini, tanılamanın nasıl yorumlanacağını ve alarm korumalarını zayıflatmadan nasıl test edileceğini öğrenin.",
        "safetySummary": "Ham RF çerçeveleri RF Bridge eşleştirme ve tanıma yöneticisini atlamamalıdır. Eşleştirme sahipliği belirler; bir olayın tetikleyip tetikleyemeyeceğine yine normal Sensör Yöneticisi, bölge, mod ve alarm denetimleri karar verir.",
        "loading": "RF Bridge kılavuzu yükleniyor...",
        "eventsOutputOnly": "Bu olaylar yalnızca giden yöndedir. RUBISE, diğer sistemler tarafından gönderilen rf_bridge_* olaylarına yanıt vermez.",
        "eventField": "Alan",
        "eventFieldType": "Tür",
        "eventFieldRequired": "Gerekli"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Bu RF kodlarından biri zaten başka bir sensöre ait, bu yüzden kaydedilmedi. O sensörü açın veya yeniden eşleştirin."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "YAML Oluşturucu",
      "devices": "Yönetilen cihazlar",
      "managedDevices": "Yönetilen ESPHome Cihazları",
      "discoveryResults": "Keşif Sonuçları",
      "relay": "Röle",
      "stateChecker": "Durum Denetleyici",
      "alarmPanel": "Alarm Paneli",
      "manager": {
        "intro": "Home Assistant'a zaten bağlı ESPHome cihazlarını ekleyin, RUBISE Home Alarm rollerini atayın ve onlar için oluşturulan role özgü hizmetleri inceleyin.",
        "discoveryHint": "Keşif isteğe bağlıdır. Algılanan cihazlar siz eklemedikçe asla yönetilmez.",
        "discovering": "Keşfediliyor...",
        "discover": "ESPHome'u keşfet",
        "reloadBridge": "Köprüyü yeniden yükle",
        "addManually": "Elle ekle",
        "noManagedDevices": "Henüz yönetilen ESPHome cihazı yok. Keşfi kullanın veya bir cihazı elle ekleyin.",
        "discoveryIntro": "ESPHome cihazları Home Assistant'ın cihaz/varlık kayıtlarından algılanır. Rol çıkarımı temkinlidir; kaydetmeden önce rolü inceleyin veya geçersiz kılın.",
        "noDiscoveryResults": "ESPHome cihazı bulunamadı. Bir cihazı yine de ESPHome düğüm/hizmet önekini kullanarak elle ekleyebilirsiniz.",
        "availableEntities": "Kullanılabilir varlıklar",
        "alreadyManaged": "Zaten yönetiliyor",
        "addDevice": "Yönetilen ESPHome cihazı ekle",
        "editDevice": "Yönetilen ESPHome cihazını düzenle",
        "fingerprint": {
          "actions": {
            "diagnostics": "Tanılama",
            "refresh": "Durumu yenile",
            "openBuilder": "Donanım yazılımı oluşturucusunu aç",
            "openStage2": "2. aşama donanım yazılımını aç",
            "reviewUnprotected": "Korumasız modu incele"
          },
          "permission": {
            "enabled": "Etkin",
            "disabled": "Devre dışı",
            "unknown": "Doğrulanmadı"
          },
          "registration": {
            "ready": "Kayıtlı",
            "unknown": "Doğrulanmadı",
            "pending": "Kayıt beklemede"
          },
          "labels": {
            "readinessReason": "Hazırlık",
            "actionRegistration": "Gerekli eylemler",
            "haPermission": "HA eylem izni",
            "lastManifest": "Son donanım yazılımı bildirimi"
          },
          "stage": "{{stage}}. aşama",
          "grow": {
            "ready": "Başlatıldı",
            "unknown": "Doğrulanmadı",
            "failed": "Başlatma başarısız oldu"
          },
          "methods": {
            "unknown": "Bildirilmedi",
            "enhanced_github": "Gelişmiş GitHub",
            "native_two_flash": "Yerel iki yazmalı",
            "unprotected_native": "Korumasız yerel",
            "enhanced_local_copy": "Gelişmiş yerel kopya"
          },
          "notObserved": "Gözlemlenmedi",
          "readiness": {
            "unknown": "Hazırlık bilinmiyor"
          },
          "refreshing": "Parmak izi durumu yenileniyor…",
          "statusRefreshed": "Parmak izi hazırlığı yenilendi.",
          "title": "Parmak izi güvenliği ve hazırlığı",
          "openingBuilder": "Bağlı donanım yazılımı tanımı açılıyor…",
          "statusRefreshFailed": "Parmak izi hazırlığı yenilenemedi.",
          "builderUnavailable": "Bu okuyucuya bağlı tam bir YAML Oluşturucu tanımı yok.",
          "help": "ESPHome Manager donanım yazılımının ve fiziksel modül güvenliğinin sahibidir. Kimlik Bilgisi Yöneticisi kullanıcı bağlamalarının ve kaydın sahibidir."
        },
        "modern": {
          "notLinked": "Bağlı değil",
          "relayTransport": {
            "healthy": "Sağlıklı",
            "disconnected": "Bağlantı kesildi",
            "unknown": "Yoklama gözlemlenmedi",
            "transport_unconfirmed": "Aktarım doğrulanmadı",
            "application_error": "Home Alarm rotası kullanılamıyor"
          },
          "groups": {
            "credential_reader": "Kimlik bilgisi okuyucuları",
            "relay": "Röleler",
            "alarm_panel": "Alarm panelleri",
            "other": "Diğer cihazlar",
            "state_checker": "Durum denetleyiciler"
          },
          "availability": {
            "online": "Çevrimiçi",
            "unavailable": "Kullanılamıyor",
            "waiting": "Bekliyor"
          },
          "actions": {
            "details": "Ayrıntılar",
            "copy": "Kopyala",
            "testReader": "Okuyucuyu test et",
            "more": "Diğer eylemler",
            "toggle": "{{name}} cihazını etkinleştir veya devre dışı bırak"
          },
          "sections": {
            "removed": "Kaldırılan cihazlar",
            "suppressed": "Bastırılan keşifler"
          },
          "discovery": {
            "reachable": "Ulaşılabilir",
            "unknownRole": "Rol bilinmiyor",
            "prefixConflict": "Önek çakışması",
            "noLiveEntities": "Canlı varlık yok",
            "addressConflict": "HA adres çakışması",
            "resolveFirst": "Önce HA'da çöz",
            "cleanupCandidate": "HA temizleme adayı",
            "identityChanged": "Düğüm kimliği değişti",
            "conflictHelp": "RUBISE bunu otomatik olarak yeniden bağlamayacak. Önce Home Assistant'taki çakışan ESPHome girdisini çözün."
          },
          "drawer": {
            "overview": "Genel Bakış",
            "diagnostics": "Tanılama",
            "entities": "Varlıklar",
            "services": "Hizmetler",
            "navigation": "Cihaz ayrıntıları"
          },
          "labels": {
            "role": "Rol",
            "state": "Durum",
            "origin": "Köken",
            "availability": "Kullanılabilirlik",
            "entities": "Varlıklar",
            "services": "Hizmetler",
            "node": "ESPHome düğümü",
            "lastEvent": "Son olay",
            "lastProbe": "Son yoklama",
            "haDevice": "Home Assistant cihazı",
            "capabilities": "Yetenekler",
            "profile": "Rol profili",
            "probeResult": "Yoklama sonucu",
            "readerChannel": "Okuyucu kanalı",
            "relayTransport": "Röle aktarımı",
            "credentialClass": "Kimlik bilgisi sınıfı",
            "inputs": "Kimlik bilgisi girdileri",
            "lastActivity": "Son güvenli etkinlik",
            "lastProbeSuccess": "Son başarılı yoklama",
            "bootAnnouncement": "Açılış duyurusu",
            "transport": "Yerel API aktarımı",
            "synchronization": "Durum eşitleme",
            "pendingReboot": "Bekleyen yeniden başlatma nedeni",
            "recoveryLevel": "Kurtarma geri çekilme düzeyi"
          },
          "manual": "Elle",
          "deviceCountOne": "1 cihaz",
          "deviceCount": "{{count}} cihaz",
          "deviceCount_one": "{{count}} cihaz",
          "unknownNode": "Bilinmeyen düğüm",
          "outgoingServices": "Home Assistant'tan ESPHome'a",
          "navigation": "ESPHome Manager görünümleri",
          "incomingServices": "ESPHome'dan Home Alarm'a",
          "health": {
            "online": "Home Assistant'a bağlı.",
            "fingerprintReady": "Parmak izi okuyucusu hazır.",
            "disabled": "Cihaz RUBISE'ta devre dışı.",
            "waiting": "Bağlı bir varlık durumu bekleniyor.",
            "fingerprintAction": "Parmak izi güvenliği dikkat gerektiriyor.",
            "firmwareAction": "Parmak izi donanım yazılımı dikkat gerektiriyor.",
            "unavailable": "Şu anda kullanılabilir bağlı varlık yok."
          },
          "subtitle": "{{count}} yönetilen cihaz",
          "subtitle_one": "{{count}} yönetilen cihaz",
          "copied": "Panoya kopyalandı.",
          "sectionHelp": {
            "removed": "Keşiften hariç tutuldu.",
            "discovered": "Home Assistant'ta bulunan adaylar.",
            "suppressed": "Otomatik yeniden keşif engellendi."
          },
          "entitySummary": "{{count}} bağlı Home Assistant varlığı",
          "entitySummary_one": "{{count}} bağlı Home Assistant varlığı",
          "notObserved": "Yeniden başlatmadan beri gözlemlenmedi",
          "noEntities": "Bağlı Home Assistant varlığı yok.",
          "serviceCount": "{{incoming}} gelen · {{outgoing}} giden",
          "copyFailed": "Panoya kopyalanamadı.",
          "noOutgoingServices": "Bu rol için giden hizmet yok.",
          "noIncomingServices": "Bu rol için gelen hizmet yok.",
          "noFingerprint": "Bu okuyucu parmak izi yeteneği bildirmiyor.",
          "noReaderDiagnostics": "Bu cihaz rolü için okuyucuya özgü tanılama yok.",
          "bootAnnouncement": {
            "pending": "Beklemede",
            "received": "Alındı"
          },
          "synchronization": {
            "pending": "Beklemede",
            "ready": "Hazır",
            "unavailable": "Kullanılamıyor",
            "unknown": "Gözlemlenmedi"
          },
          "transportHealthySyncUnavailable": "Aktarım sağlıklı, durum eşitleme kullanılamıyor.",
          "form": {
            "role": "Rol",
            "chooseRole": "Rol seçin",
            "deviceLabel": "Cihaz etiketi",
            "haDeviceId": "HA cihaz kimliği",
            "noBuilderLink": "Oluşturucu bağlantısı yok",
            "bridgeBehavior": "Köprü davranışı",
            "credentialReader": "Kimlik Bilgisi Okuyucu",
            "entityIds": "Bağlı varlık kimlikleri",
            "suggestedRole": "Önerilen rol: {{role}}.",
            "node": "ESPHome düğüm / hizmet öneki",
            "builderModule": "Bağlı YAML oluşturucu modülü",
            "deviceLabelHelp": "Yalnızca Home Alarm'da gösterilen kolay ad.",
            "roleRequired": "Kaydetmeden önce yönetilen bir cihaz rolü seçin.",
            "nodeHelp": "node_alarm_state_update gibi hizmet adlarını oluşturmak için kullanılır.",
            "roleHelp": "Oluşturulan gelen ve giden hizmet profilini denetler.",
            "haDeviceIdHelp": "İsteğe bağlı kayıt cihaz kimliği. Keşif, varsa bunu otomatik doldurur.",
            "entityIdsHelp": "Bağlam ve gelecekteki yetenek çıkarımı için kullanılan, virgülle ayrılmış isteğe bağlı varlıklar.",
            "builderModuleHelp": "Yalnızca isteğe bağlı ilişki. Oluşturucu YAML'ı ve canlı cihaz yönetimi bağımsız kalır.",
            "bridgeBehaviorHelp": "Gelen ESPHome kurma ve devre dışı bırakma hizmetleri, sağlanan kod veya PIN ile normal Home Assistant alarm yolunu kullanır. PIN veya kilitleme denetimlerini asla atlamaz."
          },
          "purge": {
            "title": "{{name}} cihazını tamamen sil",
            "resetSecurity": "Modül güvenliğini sıfırla",
            "keepSecurityHelp": "Bu sıfırlama olmadan modül kilitli kalır. RUBISE parolasını saklar, böylece modül yeniden eklenebilir.",
            "deleteSlot": "Bir şablon yuvasını sil",
            "deleteAll": "Tüm parmak izi şablonlarını sil",
            "warning": "Bu ESPHome yapılandırmasını kalıcı olarak silin. Bu kuruluma ait parmak izi kimlik bilgileri hemen iptal edilir. Donanım temizliği mümkünse şimdi çalışır ve çevrimdışıysa tam olarak emekliye ayrılan cihaz için beklemede kalır."
          },
          "confirm": {
            "restore": "{{name}} geri yüklensin mi?",
            "rediscovery": "{{name}} için yeniden keşfe izin verilsin mi?",
            "remove": "{{name}} ESPHome Manager'dan kaldırılsın mı? RUBISE hizmetleri ve türetilen kimlik bilgisi yetkisi iptal edilir, ancak geçmiş korunur ve cihaz devre dışı olarak geri yüklenebilir."
          },
          "feedback": {
            "reloaded": "ESPHome köprüsü yeniden yüklendi.",
            "purged": "Yönetilen ESPHome cihazı tamamen silindi.",
            "enabled": "Cihaz etkinleştirildi ve köprü yeniden yüklendi.",
            "disabled": "Cihaz devre dışı bırakıldı ve köprü yeniden yüklendi.",
            "rediscoveryAllowed": "Otomatik yeniden keşfe yeniden izin verildi.",
            "saved": "Yönetilen ESPHome cihazı kaydedildi ve köprü yeniden yüklendi.",
            "discoveryFound": "Keşif {{count}} ESPHome cihaz adayı buldu.",
            "discoveryFound_one": "Keşif {{count}} ESPHome cihaz adayı buldu.",
            "excluded": "Yönetilen ESPHome cihazı hariç tutuldu ve köprü yeniden yüklendi.",
            "restored": "Yönetilen ESPHome cihazı devre dışı durumda geri yüklendi.",
            "operationFailed": "ESPHome Manager işlemi tamamlanmadı. Yeniden denemeden önce cihaz durumunu yenileyin.",
            "partialFailure": "Yapılandırma kaydedildi, ancak bir takip işlemi hâlâ beklemede veya başarısız oldu. Cihaz durumunu inceleyin ve yeniden deneyin."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA eylem izni",
            "expectedFirmware": "Beklenen donanım yazılımı",
            "observedFirmware": "Gözlemlenen donanım yazılımı",
            "connection": "Çözümlenen bağlantı",
            "connectionEvidence": "Bağlantı kanıtı",
            "lastIngressResult": "Son giriş sonucu",
            "actionRegistered": "RF eylemi kayıtlı",
            "lastIngress": "Son kabul edilen RF girişi",
            "ingressCounts": "Giriş alınan / kabul edilen / reddedilen"
          },
          "actions": {
            "regenerateV3": "Yeni ürün yazılımı oluştur",
            "openBuilder": "Röle donanım yazılımı oluşturucusunu aç"
          },
          "health": {
            "applicationError": "Yerel API gidiş-dönüşü çalışıyor, ancak tümleşik RF rotası kullanılamıyor.",
            "firmwareUpdateRequired": "Bu cihazın ürün yazılımı RUBISE'nin bu sürümü için çok eski, bu yüzden gönderdiği hiçbir şey ulaşmıyor."
          }
        }
      },
      "help": {
        "title": "Yardım",
        "required": "Gerekli",
        "optional": "İsteğe bağlı",
        "sensitive": "Hassas",
        "roles": {
          "alarm_panel": {
            "title": "Alarm Paneli",
            "description": "Canlı durum ve ilke güncellemelerini alan ve RUBISE'ın normal güvenlik hattı üzerinden kurma, devre dışı bırakma, kimlik bilgisi, eşleştirme ve acil durum niyetlerini isteyen bir tuş takımı/ekran cihazı."
          },
          "title": "Yönetilen roller",
          "state_checker": {
            "title": "Durum Denetleyici",
            "description": "Alarm durumu, tetikleme, sensör, eşleştirme ve SOS güncellemelerini alan bir ekran veya LED durum cihazı. Home Assistant yetkili kalır."
          },
          "relay": {
            "title": "RF alıcı köprüsü",
            "description": "Ham veya normalleştirilmiş RF sensör etkinliğini alır ve RUBISE'a iletir. Bu rol genel amaçlı bir fiziksel siren, flaş veya çıkış rölesi denetleyicisi değildir."
          }
        },
        "copyExample": "Örneği kopyala",
        "builder": {
          "title": "YAML Oluşturucu",
          "description": "YAML Oluşturucu, seçilen bir kart, ekran ve RUBISE rolü için desteklenen bir başlangıç yapılandırması ve hizmet sözleşmesi oluşturur.",
          "limit": "Bu, ESPHome Panosu, derleyici veya yazıcı değildir. Oluşturulan YAML'ı kendi ESPHome kurulumunuzda doğrulayın, gizli bilgileri ESPHome gizli bilgilerinde tutun, derleyin ve güvenmeden önce gerçek donanımı test edin.",
          "supportedRoles": "Desteklenen roller",
          "supportedBoards": "Desteklenen kart ön ayarları",
          "generatorVersion": "Oluşturucu sözleşme sürümü",
          "guideline": "Oluşturulan YAML'ı tek desteklenen tasarım değil, çalışan bir örnek olarak değerlendirin. ESPHome Manager'ın değeri protokollerindedir: yerel API üzerinden role dayalı hizmetler, hizmet imzasıyla keşif, durum ve ilke eşitleme, bağlantı denetimleri ve RUBISE'ın komut güvenliği. Aynı hizmetleri uygulayan uyarlanmış veya elle yazılmış YAML aynı şekilde desteklenir."
        },
        "copySuccess": "Örnek kopyalandı.",
        "direction": {
          "deviceToRubise": "Cihazdan RUBISE'a",
          "rubiseToDevice": "RUBISE'tan cihaza"
        },
        "manager": {
          "title": "Yönetilen Cihazlar",
          "description": "Yönetilen Cihazlar, Home Assistant'ta zaten kayıtlı bir ESPHome düğümünü bir RUBISE rolüne bağlar. Rol, RUBISE'ın hangi düğüm kapsamlı hizmetleri kaydedip çağıracağını denetler.",
          "discovery": "Keşif yalnızca aday önerir. Bir cihaz eklemeden önce düğüm önekini ve rolü inceleyin; rol çıkarımı bilinçli olarak temkinlidir. Özel YAML hizmetlerini değiştirdikten sonra köprüyü yeniden yükleyin."
        },
        "troubleshooting": {
          "title": "Sorun giderme",
          "item2": "Durum güncellemesi yok: status_ping gönderin, cihazın etkin ve çevrimiçi olduğunu doğrulayın, ardından ESPHome ve Home Assistant günlüklerini inceleyin.",
          "item3": "Komut reddedildi: command_result'ı okuyun; alarm durumunu, mod kullanılabilirliğini, PIN ilkesini, izinleri ve kilitlemeyi denetleyin.",
          "item1": "Eksik hizmetler: düğüm önekini, rolü, oluşturulan API hizmetlerini, köprü yeniden yüklemesini ve Home Assistant eylem iznini doğrulayın.",
          "item4": "RF etkinliği yok sayıldı: RF alıcı rolünü doğrulayın ve geçerli ham çerçeveler veya eksiksiz normalleştirilmiş bir sensör olayı gönderin.",
          "item7": "Bir Yardım örneği eski: burada gösterilen tam çalışma zamanı hizmet listesini kullanın ve şema sürümünü güvenli tanılamayla bildirin.",
          "item6": "Oluşturulan YAML artık doğrulanmıyor: ESPHome sürüm değişikliklerini karşılaştırın ve yeniden oluşturun, ardından ESPHome doğrulamasını ve derlemeyi yeniden çalıştırın.",
          "item5": "Ekran veya tuş takımı yanlış davranıyor: oluşturulan kart, ekran, döndürme, boyutlar, pinler ve dokunmatik/tuş matrisi ayarlarını gerçek donanımla karşılaştırın."
        },
        "openBuilder": "YAML Oluşturucuyu aç",
        "availableRoles": "Şu roller için kullanılabilir",
        "limitations": {
          "title": "Mevcut sınırlamalar",
          "item1": "ESPHome Manager, ESPHome donanım yazılımını derlemez, yazmaz, güncellemez veya kurtarmaz.",
          "item3": "RF alıcı rolü genel amaçlı bir fiziksel alarm çıkış rölesi sözleşmesi sağlamaz.",
          "item2": "Rol keşfi ve donanım çıkarımı önerilerdir; kablolamanın veya yeteneğin kanıtı değildir.",
          "item4": "Özel YAML ve üçüncü taraf bileşenler yöneticinin sorumluluğundadır ve ESPHome sürümleri arasında değişebilir.",
          "item5": "Hizmetin kabul edilmesi RUBISE'ın bir isteği işlediğini doğrular; fiziksel bir ekranın, zilin, okuyucunun veya rölenin doğru davrandığını kanıtlamaz.",
          "item6": "fingerprint_delete_all, oluşturulan Alarm Paneli YAML'ında yerel bir uyumluluk kancası olarak bildirilebilir, ancak RUBISE şu anda bunu yönetilen çalışma zamanı sözleşmesi üzerinden çağırmaz."
        },
        "testing": {
          "title": "Güvenli test iş akışı",
          "step1": "Çalışan bir kurtarma yolu bulundurun ve dağıtılmış YAML'ı yedekleyin.",
          "step4": "Denetimleri test etmeden önce status_ping kullanın ve dönen durumu inceleyin.",
          "step2": "Yazmadan önce doğrulayın ve derleyin; uyarılar donanım kanıtı değildir.",
          "step3": "Wi-Fi, yerel API, şifreleme, OTA ve saat eşitlemesini doğrulayın.",
          "step5": "Alarm devre dışıyken ve etkin olay yokken her seferinde yalnızca bir yetkili eylemi test edin.",
          "step6": "command_result, Geçmiş, PIN kilitleme davranışını, yeniden bağlanma davranışını ve fiziksel girdileri gerçek cihazda doğrulayın."
        },
        "filterRole": "Hizmetleri role göre filtrele",
        "setup": {
          "title": "Eksiksiz kurulum öğreticisi",
          "step1": "ESPHome'u yükleyin ve ESPHome entegrasyonunu Home Assistant'a ekleyin.",
          "step4": "Cihazı yazmadan önce YAML'ı ESPHome kurulumunuzda doğrulayın ve derleyin.",
          "step2": "Bir YAML Oluşturucu modülü oluşturun, rolü ve desteklenen donanımı seçin, ardından YAML'ı oluşturun.",
          "step3": "İkameleri, pinleri, ekran kablolamasını, API şifrelemesini, OTA kimlik doğrulamasını ve Wi-Fi gizli bilgilerini inceleyin.",
          "step7": "ESPHome köprüsünü yeniden yükleyin ve beklenen düğüm kapsamlı hizmetlerin Home Assistant Geliştirici Araçları'nda var olduğunu doğrulayın.",
          "step5": "Cihazı Home Assistant'a ekleyin ve RUBISE hizmetlerini çağırdığında Cihazın Home Assistant eylemleri gerçekleştirmesine izin ver seçeneğini etkinleştirin.",
          "step6": "Yönetilen Cihazlar'ı açın, düğümü keşfedin veya ekleyin, hizmet önekini doğrulayın ve uygun rolü atayın.",
          "step8": "Önce durum eşitlemeyi test edin, ardından komutları alarm devre dışıyken ve normal yetkili bir kimlik bilgisiyle test edin."
        },
        "filterDirection": "Hizmetleri yöne göre filtrele",
        "pinPolicies": "Harici platform PIN ilkeleri",
        "copyError": "Örnek kopyalanamadı.",
        "custom": {
          "title": "Oluşturulan veya özel YAML'ı değiştirme",
          "warning": "Dağıtılmış YAML'ı değiştirmeden önce ayrı bir dosyaya yeniden oluşturun ve değişiklikleri karşılaştırın. Her ESPHome sürümü, kart, çerçeve, pin, bileşen veya hizmet şeması değişikliğinden sonra yeniden doğrulayın ve derleyin.",
          "description": "Oluşturulan YAML'ı diğer kartlar, ekranlar, tuş takımları, düzenler veya ek sensörler için uyarlamanız ya da kendinizinkini yazmanız teşvik edilir. Düğüm önekini, hizmet anahtarlarını, alan adlarını ve alan türlerini bu çalışma zamanı başvurusuyla uyumlu tutun: RUBISE buna dayanır. Yeniden yazarken oluşturulan kurtarma ve parmak izi koruma mantığını koruyun veya yeniden uygulayın."
        },
        "noFields": "Bu hizmetin veri yükü alanı yok.",
        "sync": {
          "title": "Durum, ilke ve sonuç eşitleme",
          "authority": "Kurma ve devre dışı bırakma istekleri normal RUBISE komut yoluna girer. PIN izinleri, kilitleme, mod kullanılabilirliği, tetiklenmiş durum kuralları ve genel kurma durumu koruması, cihaz bir komut sonucu almadan önce uygulanır.",
          "description": "Bir cihaz durum yoklaması, RUBISE'tan geçerli alarm durumunu ve Alarm Panelleri için geçerli komut/PIN ilkesini döndürmesini ister. Durum Denetleyici ve Alarm Paneli güncellemeleri ikinci bir alarm durum makinesi oluşturmak yerine arka uç anlık görüntüleri taşır."
        },
        "contract": {
          "device_policy_sync": "Geçerli PIN gereksinimlerini ve harici platform ilkesini bir Alarm Paneline gönderir.",
          "state_sync": "Canlı bir arka uç durum anlık görüntüsü ister; Alarm Panelleri ayrıca komut ilkesi eşitlemesi alır.",
          "intent_pipeline": "Tuş takımı, kimlik bilgisi, eşleştirme, SOS veya zorlama niyetini ilgili RUBISE iş akışına yönlendirir.",
          "sensor_pipeline": "Geçerli ham RF çerçevelerini veya normalleştirilmiş sensör etkinliğini uygun RUBISE sensör hattı üzerinden yönlendirir.",
          "device_feedback": "Cihazın kabul edildi, reddedildi, kilitlendi veya hata geri bildirimi gösterebilmesi için arka uç komut sonucunu döndürür.",
          "event_or_state_update": "Cihaza arka uç yetkili bir olay veya durum anlık görüntüsü gönderir. Teslim hatası alarm durumunu değiştirmez.",
          "pairing_event": "Yapılandırılmış RUBISE eşleştirme iş akışı için bir eşleştirme sinyali yayınlar; doğrudan bir alarm sensörü oluşturmaz.",
          "command_result": "Normal RUBISE alarm komut hattını çalıştırır ve desteklendiğinde yapılandırılmış bir komut sonucunu kaynak yönetilen cihaza döndürür."
        },
        "unavailable": "ESPHome Yardımı geçici olarak kullanılamıyor. Yönetilen Cihazlar ve YAML Oluşturucu kullanılabilir durumda.",
        "nativeApiNotice": "RUBISE ESPHome modülleri Home Assistant'ın yerel ESPHome API'sini kullanır. Bu yönetilen hizmet sözleşmeleri için MQTT gerekmez.",
        "description": "RUBISE için ESPHome cihazlarını kurun, her yönetilen rolü anlayın ve eksiksiz yerel API hizmet başvurusunu kullanın.",
        "serviceReference": {
          "description": "Hizmetler ESPHome düğümüne kapsamlıdır. <NODE> yerine yapılandırılmış hizmet önekini yazın. Cihazdan RUBISE'a hizmetleri RUBISE kaydeder; RUBISE'tan cihaza hizmetler cihaz YAML'ında bildirilmelidir.",
          "title": "Eksiksiz hizmet başvurusu"
        },
        "acceptedValues": "Kabul edilen değerler"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Saat / SCK",
          "clockHelp": "Gerekli RC522 SPI saati.",
          "mosiHelp": "Denetleyiciden okuyucuya çıkış.",
          "misoHelp": "Okuyucudan denetleyiciye çıkış.",
          "resetHelp": "İsteğe bağlı. IRQ normalde bağlanmadan bırakılır.",
          "csHelp": "RC522'de SDA olarak işaretli pin SPI çip seçimidir, I²C SDA değildir.",
          "cs": "Çip seçimi / SDA",
          "reset": "Sıfırlama / RST"
        },
        "spi": {
          "title": "RC522 SPI veri yolu",
          "useBoardDefaults": "Bu kart için önerilen SPI pinlerini kullan",
          "custom": "Özel SPI modu: Saat, MOSI ve MISO'nun hepsi seçilmelidir.",
          "resolved": "Seçilen karttan çözümlendi: Saat {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Bu özel kartın bilinen SPI varsayılanları yok. Kart varsayılanlarını kapatın ve üç SPI pininin tümünü seçin."
        },
        "enable": "RC522 RFID/NFC okuyucusunu etkinleştir",
        "powerWarning": "RC522'yi yalnızca 3,3 V ile besleyin. 5 V'a bağlamak okuyucuya zarar verebilir.",
        "description": "RC522 eksiksiz bir SPI veri yolu gerektirir. Saat, MOSI ve MISO varsayılan olarak seçilen kart profilinden gelir."
      },
      "gpioPlanner": {
        "addButton": "Fiziksel düğme ekle",
        "planning": "Planlanıyor…",
        "auto": "Otomatik seçildi",
        "removeButton": "Düğmeyi kaldır",
        "displayEnable": "Ekranı etkinleştir",
        "moveUp": "Düğmeyi yukarı taşı",
        "hold3": "3–5 saniye basılı tut",
        "moveDown": "Düğmeyi aşağı taşı",
        "risky": "Riskli pinler: {details}.",
        "custom": "Özel atama",
        "hold5": "5–10 saniye basılı tut",
        "ledEnable": "Durum LED'lerini etkinleştir",
        "press": "Bas (3 saniyeden kısa)",
        "hold10": "10 saniye veya daha uzun basılı tut",
        "shared": "{source}; paylaşılan {bus} veri yolu hattı.",
        "unverified": "Doğrulanmamış kart pinleri: {details}.",
        "applied": "Çakışmasız bir GPIO planı uygulandı.",
        "extendedTitle": "Ek GPIO'ları olan bir kart kullanıyorum",
        "resolve": "Çakışmaları çöz / Önerileri yeniden uygula",
        "displayHelp": "Yalnızca düğmeli, yalnızca kimlik bilgili veya ekransız paneller için bunu devre dışı bırakın.",
        "ledHelp": "Panelde ayrı veya RGB durum göstergesi yoksa bunu devre dışı bırakın.",
        "insufficient": "Seçilen modüller daha fazla GPIO'ya ihtiyaç duyuyor; bildirilen atamaları inceleyin.",
        "buttonLimit": "En fazla sekiz düğme. Tamamlanan her basılı tutma, bırakıldığında tam olarak bir süre eylemi çalıştırır.",
        "capacity": "{roles} için güvenli GPIO kalmadı. Bir modülü devre dışı bırakın, tuş takımı boyutunu azaltın veya aşağıda daha büyük bir kart yapılandırın.",
        "extendedHelp": "Seçilen klasik ESP32 profilinin dışında elle GPIO0–GPIO99 girişine izin verir. Yinelenen veri yolu dışı kablolamaya veya bilinen elektriksel olarak geçersiz atamalara izin vermez."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopyalandı",
          "copyYaml": "YAML'ı kopyala",
          "copyKey": "Anahtarı kopyala",
          "download": "İndir",
          "title": "Oluşturulan YAML",
          "downloadStageOne": "1. aşamayı indir",
          "downloadStageTwo": "2. aşamayı indir",
          "copyStageOne": "1. aşama YAML'ını kopyala",
          "copyStageTwo": "2. aşama YAML'ını kopyala",
          "stageOneTitle": "1. aşama: modül parolasını döndür",
          "savedApiKey": "Bu YAML için kayıtlı API şifreleme anahtarı",
          "stageTwoTitle": "2. aşama: yeni parolayla yeniden bağlan",
          "stageTwoLocked": "2. aşamayı görüntülemek ve etkinleştirmek için 1. aşamanın tamamlandığını onaylayın.",
          "stageOneAck": "1. aşamayı başarıyla yazdım ve oluşturulan parolayı elimde tuttum.",
          "savedApiKeyHelp": "Bu anahtar bu oluşturucu modülüyle birlikte saklanır ve bu YAML yeniden oluşturulduğunda yeniden kullanılır.",
          "stageTwoHelp": "Bu dosyayı ikinci olarak yazın. Aynı oluşturulan parolayı kullanır ve başka bir döndürme denemez.",
          "stageOneHelp": "Önce bu dosyayı yazın. Geçerli veya fabrika parolasıyla bağlanır ve oluşturulan yeni parolayı yazar."
        },
        "localTo": "şuraya:",
        "consider": "Dikkate alın:",
        "meta": {
          "noManualFiles": "Elle dosya yok",
          "oneFlash": "1 donanım yazılımı yazma",
          "passwordBinding": "Parola bağlama",
          "twoFlashes": "2 donanım yazılımı yazma",
          "stockEsphome": "Stok ESPHome bileşeni",
          "manualCopy": "Elle bileşen kopyalama",
          "offlineCompile": "Yerel kopyadan sonra çevrimdışı",
          "noModuleIdentity": "Modül kimlik denetimi yok",
          "firstCompileInternet": "İlk derleme için internet",
          "enhanced": "Parola ve adres bağlama"
        },
        "default": "Önerilen varsayılan",
        "title": "Parmak izi modülü güvenliği",
        "methods": {
          "native": {
            "title": "Yerel ESPHome iki yazmalı koruma",
            "risk": "Her iki yazma da gereklidir. Oluşturulan parolayı kaybetmek veya 2. aşamayı atlamak modülü erişilemez bırakabilir.",
            "body": "Stok ESPHome kullanır. 1. aşama modül parolasını değiştirir; 2. aşama aynı parolayla yeniden bağlanır ve parola değiştirme talimatını kaldırır."
          },
          "unprotected": {
            "title": "Korumasız yerel uyumluluk modu",
            "body": "Tek yazma ve harici bileşen olmadan stok yuva tabanlı parmak izi işlemini kullanır.",
            "risk": "İletişim başarısı özgün fiziksel modülü tanımlamaz. Eşleşen kayıtlı yuvaları olan uyumlu bir yedek kabul edilebilir."
          },
          "github": {
            "title": "Sabitlenmiş GitHub sürümünden gelişmiş koruma",
            "risk": "İlk derleme GitHub'a erişim gerektirir. Sürüm sabitlenmiştir ve yalnızca bilinçli olarak daha yeni bir sürüm seçtiğinizde değişir.",
            "body": "Tek bir YAML yapıştırın ve bir kez yazın. ESPHome, RUBISE'ın bağımsız parmak izi bileşenini değiştirilemez bir sürümden indirir. Bağlantıdan sonra RUBISE rastgele bir modül parolası ve adresi sağlar ve doğrular."
          },
          "local": {
            "title": "Yerel bileşen kopyasından gelişmiş koruma",
            "risk": "Yerel kopyayı eksiksiz tutmalı ve daha yeni bir bileşen protokolü seçtiğinizde elle güncellemelisiniz.",
            "body": "Beş bileşen dosyasını ESPHome'un components klasörüne elle kopyaladıktan sonra, çevrimiçi derleme bağımlılığı olmadan aynı gelişmiş bileşeni kullanır."
          }
        },
        "localFiles": "Hedef tam olarak şunları içermelidir:",
        "localIntro": "Yalnızca bileşen sürümünü kopyalayın veya şunu kopyalayın:",
        "nativeWarning": "2. aşamadan önce 1. aşamayı tamamlayın. Oluşturulan her iki dosya da tek bir parolayı paylaşır. Güvenle saklayın; RUBISE bunu tanılamada asla yazdırmaz."
      },
      "builder": {
        "addModule": "Modül/cihaz ekle",
        "addModuleHeading": "ESPHome modülü ekle",
        "cancel": "İptal",
        "close": "Kapat",
        "configureRc522": "RC522'yi yapılandır",
        "copied": "Kopyalandı!",
        "copySecrets": "secrets.yaml'ı kopyala",
        "currentGenerator": "Geçerli oluşturucu",
        "definitionValid": "Tanım geçerli",
        "definitionValidWarnings": "Tanım uyarılarla geçerli",
        "delete": "Sil",
        "deleteConfirm": "{{name}} silinsin mi?",
        "downloadSecrets": "secrets.yaml'ı indir",
        "duplicate": "Çoğalt",
        "edit": "Düzenle",
        "editModule": "ESPHome modülünü düzenle",
        "empty": "Henüz donanım modülü yok. İlk ESPHome YAML'ını oluşturmak için bir Röle, Durum Denetleyici, Alarm Paneli veya Kimlik Bilgisi Okuyucu modülü ekleyin.",
        "expandedHint": "Geçerli kablolama önizlemesinin genişletilmiş görünümü.",
        "generate": "Oluştur",
        "generatedSecrets": "Oluşturulan secrets.yaml",
        "generatedSecretsHelp": "Bu dosya, ana YAML'ın başvurduğu gizli adların düz değerlerini içerir. Bu girdileri ESPHome'un secrets.yaml dosyasına yerleştirin veya mevcut bir dosyayla birleştirin.",
        "intro": "Kayıtlı modül tanımlarından Home Alarm donanım YAML'ı oluşturun. Röle, Durum Denetleyici, Alarm Paneli ve Kimlik Bilgisi Okuyucu oluşturma aynı oluşturucu akışını paylaşır.",
        "moduleDeleted": "Modül silindi.",
        "moduleLabel": "Modül etiketi",
        "moduleLabelHelp": "Bu panelde gösterilen kayıtlı oluşturucu adı; ayrıca kolay ad, slug ve gizli ad varsayılanlarını da besler.",
        "moduleType": "Modül türü",
        "moduleTypeHelp": "Donanım rolünü seçin. Röle, Durum Denetleyici, Alarm Paneli ve Kimlik Bilgisi Okuyucu aynı oluşturucu akışını kullanır, ancak yalnızca ilgili denetimleri sunar.",
        "needsConfiguration": "Yapılandırma gerekli",
        "noYamlUntilValid": "Doğrulama geçene kadar YAML gösterilmez. ESPHome derlemesi yine Home Assistant dışında yapılır.",
        "notValidated": "Doğrulanmadı",
        "save": "Kaydet",
        "saving": "Kaydediliyor…",
        "scaffold": "İskelet",
        "scaffoldOnly": "YAML oluşturma bu tür için v1'de yalnızca iskelet düzeyindedir.",
        "toolbarHint": "Bu oluşturucu yapılandırmayı ve oluşturulan yapıyı doğrular, ancak ESPHome'u Home Assistant içinde derlemez.",
        "validate": "Doğrula",
        "validationBlocked": "Tanım doğrulaması oluşturmayı engelledi.",
        "validationPassed": "Tanım doğrulaması geçti. ESPHome CLI doğrulaması ve derleme ayrı denetimlerdir.",
        "validationWarnings": "Tanım doğrulaması uyarılarla geçti. ESPHome CLI doğrulaması ve derleme ayrı denetimlerdir.",
        "wiringPreview": "Kablolama önizlemesi",
        "zoomTip": "İpucu: sıkışık yönlendirme ayrıntılarını incelemek için tarayıcı yakınlaştırması veya çimdikleyerek yakınlaştırma burada iyi çalışır.",
        "guidelineTitle": "Oluşturulan YAML bir başlangıç noktasıdır",
        "guidelineNotice": "Oluşturulduğu haliyle çalışır, ancak bir kılavuz olarak görün ve kendi donanımınıza ve ihtiyaçlarınıza uyarlayın. Asıl değer ESPHome Manager'ın protokollerindedir: düğüm önekini ve rolünün hizmet adlarını ve alanlarını koruyan herhangi bir ESPHome cihazını bulur, alarmla eşitler, bağlantısını denetler ve komutlarını RUBISE'ın normal güvenlik denetimlerinden geçirir. Yardım her hizmeti listeler."
      },
      "ui": {
        "actionButtons": "Eylem düğmeleri",
        "activeBuzzer": "Aktif buzzer",
        "activeBuzzerSounder": "Aktif buzzer / sesli uyarıcı",
        "advanced": "Gelişmiş",
        "advancedPathBoardsNotListed": "Yukarıda listelenmeyen kartlar için gelişmiş yol. Tam ESPHome kart kimliğini girin.",
        "alarmPanelWiringGuide": "Alarm paneli kablolama kılavuzu",
        "alarmPanelWiringPreview": "Alarm paneli kablolama önizlemesi",
        "allListedLevelsEmittedExactly": "Listelenen tüm düzeyler seçildiği gibi çıkarılır. NONE donanım yazılımı günlüklerini kapatır; DEBUG, VERBOSE ve VERY_VERBOSE ayrıca 115200 baud'da UART seri günlüğünü de açar.",
        "allowedControlledBenchSetupBut": "Kontrollü bir deneme kurulumu için izin verilir ancak kesinlikle önerilmez; çünkü yedek erişim noktası etkin olduğu sürece yakındaki herkes ona bağlanabilir.",
        "allowedControlledBenchSetupBut2": "Kontrollü bir deneme kurulumu için izin verilir ancak kesinlikle önerilmez.",
        "alwaysRequirePinLocally": "PIN'i her zaman yerel olarak iste",
        "anyInputCapableGpioChoose": "Seçeceğiniz, giriş yapabilen herhangi bir GPIO. Bu ESP32 pinini parmak izi modülünün TX temasına bağlayın.",
        "anyOutputCapableGpioChoose": "Seçeceğiniz, çıkış yapabilen herhangi bir GPIO. Bu ESP32 pinini parmak izi modülünün RX temasına bağlayın.",
        "apiEncryptionKeyCopied": "API şifreleme anahtarı kopyalandı.",
        "apiEncryptionKeyGeneratedSave": "API şifreleme anahtarı oluşturuldu. Bu YAML'da kalması için modülü kaydedin.",
        "apiEncryptionKeyValue": "API şifreleme anahtarı değeri",
        "apiSecretName": "API gizli bilgi adı",
        "arduinoDefaultAlarmPanelCredential": "Arduino; alarm paneli, kimlik okuyucu ve durum denetleyicisi derlemeleri için varsayılandır, ancak başka bir çerçeveyi denemeniz gerekirse değiştirebilirsiniz.",
        "armingRepeatInterval": "Kurma sırasında tekrar aralığı",
        "assignManagedSensor": "yönetilen bir sensör ata",
        "backendStillValidatesEveryCommand": "Arka uç her komutu yine de doğrular; bu seçenek yalnızca fiziksel panelin yerel olarak ne zaman onay isteyeceğini belirler.",
        "backlightGpio": "Arka ışık GPIO'su",
        "base64Hint": "ESPHome, 32 rastgele bayttan üretilmiş bir base64 değeri bekler.",
        "beepDuringArmingCountdown": "Kurma geri sayımı sırasında bip",
        "beepDuringTrigger": "Tetiklenmede bip",
        "beepSensorEvents": "Sensör olaylarında bip",
        "beepStateChanges": "Durum değişikliklerinde bip",
        "bindEachLed": "Her LED çıkışını yönetilen bir RUBISE sensörüne atayın. Bu, eski sabit {{first}}, {{second}} vb. adlandırmasının yerini alır.",
        "blueLed": "Mavi LED",
        "boardIdHint": "ESPHome kart kimliğini çerçeveden ayrı seçin. Röle varsayılan olarak ESP-IDF kullanır; alarm paneli, kimlik okuyucu ve durum denetleyicisi Arduino kullanır.",
        "boardPreset": "Kart ön ayarı",
        "boardSpiDefaults": "Kartın varsayılan SPI değerlerini kullan",
        "builderGeneratesEsphomeMatrixKeypad": "Oluşturucu, ESPHome'un matrix_keypad bileşenini ve key_collector'ı üretir. 2'ye basınca 4, A'ya basınca * okunuyorsa satır ve sütun kablolaması yer değiştirmiştir.",
        "buzzerBeepDuration": "Buzzer bip süresi",
        "buzzerSignalGpio": "Buzzer sinyal GPIO'su",
        "buzzerVoltage": "Buzzer gerilimi",
        "chooseHomeAlarmManagedSensor": "Bu LED'i yakacak yönetilen RUBISE sensörünü seçin.",
        "clearGpios": "GPIO'yu temizle",
        "clockFormat": "Saat biçimi",
        "colorTag": "Renk etiketi",
        "columnsFirst": "önce sütunlar",
        "columnsFirst2": "Önce sütunlar",
        "commandFeedbackWakeDuration": "Komuttan sonra uyanık kalma süresi",
        "commonAnodeShownFourthLed": "Ortak anot yalnızca dördüncü LED pini olarak gösterilir. Besleme ve ortak kablolama kasıtlı olarak yönlendirilmez.",
        "commonCathodeShownFourthLed": "Ortak katot yalnızca dördüncü LED pini olarak gösterilir. Toprak ve ortak kablolama kasıtlı olarak yönlendirilmez.",
        "compactDashboardLayoutEnabledLarger": "Daha büyük sensör grupları için kompakt panel düzeni etkindir.",
        "connectPn532Sck": "PN532 SCK'ye bağlayın.",
        "connectorOrder": "Konektör sırası",
        "connectorOrderCurrently": "Geçerli konektör sırası: {{order}}.",
        "connectorOrderPreviewNote": "Konektör sırası: {{order}} · Önizleme, oluşturucudaki geçerli GPIO seçimlerini kullanır.",
        "connectorShort": "Konektör: {{order}}",
        "controlsSmallClockShownGenerated": "Oluşturulan alarm paneli ekranlarındaki küçük saati denetler.",
        "copied": "Kopyalandı!",
        "copy": "Kopyala",
        "copyFailedSelectTextCopy": "Kopyalanamadı. Metni seçip elle kopyalayın.",
        "credentialOutput": "Kimlik bilgisi çıkışı",
        "credentials": "Kimlik bilgileri",
        "currentlyDisabled": "şu anda devre dışı",
        "customBoardHasNoKnown": "Bu özel kartın bilinen bir varsayılan SPI değeri yok. Üç bus pininin hepsini seçin.",
        "customSpiStored": "Özel SPI bus pinleri bu panelin tanımında saklanır.",
        "dedicatedPn532ChipSelectPin": "PN532 için ayrılmış çip seçme pini.",
        "defaultBackendBehaviorRequiresPin": "Varsayılan olarak arka uç, RUBISE başka şekilde yapılandırılmadıkça devre dışı bırakmak için PIN ister.",
        "defaultOneBeepPerSecond": "Panel beklerken veya kurulurken varsayılan olarak saniyede bir bip çalar.",
        "defaultPathLowCurrentActive": "Doğrudan 3,3 V GPIO ile sürülebilen düşük akımlı aktif buzzer'lar için varsayılan yol.",
        "definitionValidationFoundIssues": "Tanım doğrulaması sorunlar buldu.",
        "definitionValidationPassed": "Tanım doğrulaması başarılı oldu.",
        "deviceSlug": "Cihaz kısa adı",
        "disabled": "devre dışı",
        "disabledBecauseSetupApOpen": "Kurulum erişim noktası açık olduğu için devre dışı.",
        "discreteLedCount": "Tekil LED sayısı",
        "display": "Ekran",
        "displayBacklight": "Ekran arka ışığı",
        "displayDisabled": "Ekran devre dışı",
        "displayI2cAddress": "Ekran I2C adresi",
        "displayPreset": "Ekran ön ayarı",
        "displayReset": "Ekran sıfırlama",
        "displayUpdateInterval": "Ekran yenileme aralığı",
        "displayedHomeAssistantUsedFallback": "Home Assistant'ta gösterilir ve yedek kurulum erişim noktası adı için kullanılır.",
        "displayedHomeAssistantUsedSetup": "Home Assistant'ta gösterilir ve kurulum erişim noktası etiketi için kullanılır.",
        "eachLedSlotBindsOne": "Her LED yuvası yönetilen bir sensöre eşlenir. Birden fazla LED aynı anda yanabilir.",
        "editMs": "ms cinsinden düzenle",
        "editSeconds": "Saniye cinsinden düzenle",
        "effectiveMatrixMapping": "Etkin matris eşlemesi",
        "enableActiveBuzzerSounder": "Aktif buzzer / sesli uyarıcıyı etkinleştir",
        "enableAs608GrowFingerprintReader": "AS608 / Grow parmak izi okuyucusunu etkinleştir",
        "enableMatrixKeypad": "Matris tuş takımını etkinleştir",
        "enablePhysicalActionButtons": "Fiziksel eylem düğmelerini etkinleştir",
        "enablePn532NfcReaderSpi": "PN532 NFC okuyucuyu (SPI) etkinleştir",
        "enabledDefaultPanelSoundsAlive": "Varsayılan olarak etkin; böylece tetiklenen bir alarm sırasında panel kendini duyurur.",
        "enabledLedChannels": "Etkin LED kanalları",
        "enablesDetailedFingerprintComponentMessages": "Günlük düzeyi DEBUG veya daha ayrıntılıysa parmak izi bileşeninin ayrıntılı iletilerini etkinleştirir. Seçilen günlük düzeyi geçerli olmaya devam eder ve okuyucu kullanıyorsa GPIO1/GPIO3 ayrılmış kalır.",
        "encryptedApiKeyEsphome2026": "API anahtarıyla şifrelenir (ESPHome 2026.9 veya üzeri)",
        "esp32ControllerOutputPn532Mosi": "ESP32 denetleyici çıkışından PN532 MOSI'ye.",
        "espIdfDefaultRelayBuilds": "ESP-IDF, röle derlemeleri için varsayılandır.",
        "espIdfDefaultsCanVery": "ESP-IDF varsayılanları sınırda bir OLED kablolaması için fazla kısa olabilir. Ekran NACK ile yanıt veriyorsa veya aralıklı hata veriyorsa 10 ms ya da 13 ms kullanın.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API şifrelemesi, tam olarak 32 rastgele bayttan üretilmiş base64 ister.",
        "esphomeDefault50khz": "ESPHome varsayılanı (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Bunu yalnızca ESPHome Device Builder'ınız 2026.9'dan eskiyse ve OTA şifrelemesini bilmiyorsa kullanın. Parola güncellemeleri doğrular, ancak donanım yazılımı şifrelenmeden gönderilir ve ESPHome 2026.9+ bunun flash ve RAM israfı olduğu konusunda uyarır. Zaten şifreli donanım yazılımı çalıştıran bir cihazın, eski bir builder güncelleyebilmeden önce bu modda 2026.9+ bir builder'dan kurulum yapması (veya USB ile flaşlanması) gerekir.",
        "esphomeFrameworkDefault": "ESPHome / çerçeve varsayılanı",
        "esphomeManagerCompatibility": "ESPHome Manager uyumluluğu",
        "esphomeNodeNameHaService": "ESPHome düğüm adı. HA hizmet öneki tire yerine alt çizgi kullanır.",
        "esphomeNodeNameKeepLowercase": "ESPHome düğüm adı. Küçük harf ve tire ile yazın.",
        "esphomeNodeNameLowercaseLetters": "ESPHome düğüm adı. Küçük harf, rakam ve tire kullanın.",
        "esphomeReportsDisplayCommunicationFailed": "ESPHome ekranla iletişimin başarısız olduğunu bildirirse varsayılan değerle veya 50 kHz ile başlayın, I2C tarama günlüğündeki adresi doğrulayın, ardından SDA/SCL kablolamasını ve pull-up dirençlerini kontrol edin.",
        "esphomeSecretsYamlReferences": "ESPHome secrets.yaml başvurularını kullan",
        "expandPreview": "Önizlemeyi genişlet",
        "expandTimingLedBehaviorControls": "LED zamanlama ve davranış denetimlerini görmek için genişletin. En yaygın kablolamayı sade tutmak için varsayılan olarak gizlidir.",
        "expandedViewDisplayBusPer": "Ekran bus'ı ve sensör başına LED çıkışları için genişletilmiş görünüm.",
        "expandedViewEsp32RelayBoard": "ESP32 röle kartı ve RF alıcı kablolaması için genişletilmiş görünüm.",
        "expandedViewKeypadDisplayLeds": "Tuş takımı, ekran, LED'ler, buzzer ve isteğe bağlı modül yönlendirmesi için genişletilmiş görünüm.",
        "fingerprintReader": "Parmak izi okuyucusu",
        "fingerprintSensing": "Parmak izi algılama",
        "fingerprintStartupDiagnostics": "Parmak izi açılış tanılaması",
        "fingerprintUartBaudRate": "Parmak izi okuyucusu UART baud hızı",
        "fingerprintWorkflow": "“{{action}}” parmak izi akışı açıldı. Yüklemeden önce oluşturulan donanım yazılımını inceleyin.",
        "fingerprintWorkflowStage": "“{{action}}” parmak izi akışı {{stage}} aşaması için açıldı. Vurgulanan donanım yazılımı aşamasını inceleyin, indirin ve yükleyin.",
        "firmwareUpdatesApiEncryptionKey": "Donanım yazılımı güncellemeleri API şifreleme anahtarını kullanır; böylece aktarım şifrelidir ve ayrı bir OTA parolası gerekmez. ESPHome Device Builder 2026.9 veya üzeri gerekir. Cihaz hâlâ 2026.9'dan eski bir ESPHome ile derlenmiş donanım yazılımı çalıştırıyorsa builder ona şifreli güncelleme göndermez: 2026.9+ bir builder'dan bir kez eski modda yükleyin, ardından normal moda dönün.",
        "firstKeypadWiresInterpretedColumns": "İlk tuş takımı telleri sütun, kalanlar satır olarak okunur.",
        "firstKeypadWiresInterpretedRows": "İlk tuş takımı telleri satır, kalanlar sütun olarak okunur.",
        "followRubiseBackendPolicy": "RUBISE arka uç ilkesini izle",
        "framework": "Çerçeve",
        "friendlyDeviceName": "Cihaz görünen adı",
        "future": "gelecek",
        "generatedPanelServicesMatchAlarm": "Oluşturulan panel hizmetleri alarm_panel rolüyle eşleşir: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update ve giden arm/disarm/keypad_intent çağrıları. Alarm panelleri MQTT'yi değil, Home Assistant'ın ESPHome API hizmetlerini kullanır.",
        "generatedServicesMatchCredentialReader": "Oluşturulan hizmetler credential_reader rolüyle eşleşir: kanonik credential_scan girişi ile ilgili okuyucu geri bildirimi, kayıt, tanımlama ve durum hizmetleri. Bu cihaz kurma veya devre dışı bırakma komutlarını hiçbir zaman sunmaz ve kimlik bilgilerini yerel olarak asla yetkilendirmez.",
        "generationBlockedValidation": "Oluşturma doğrulama tarafından engellendi.",
        "genericSensorType": "genel",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4, yaygın ESP32 röle derlemeleri için önerilen varsayılandır. GPIO39 üzerindeki pinler planlama için gösterilir ancak doğrulama tarafından ESP32 için engellenir.",
        "gpioAssignments": "GPIO atamaları",
        "gpioNumber": "GPIO numarası",
        "greenLed": "Yeşil LED",
        "ground3v3OtherCommonReturn": "Toprak, 3V3 ve diğer ortak dönüş hatları, yönlendirmenin okunur kalması için kasıtlı olarak çıkarılmıştır.",
        "groundReturnShownPinoutRouted": "Toprak/dönüş yalnızca pin çıkışında gösterilir. Yönlendirilmiş önizleme yalnızca sinyal yolunu çizer.",
        "howLongDisplayStaysAwake": "Ekranın bir durum değişikliğinden veya yeniden bağlanmadan sonra ne kadar süre etkin kalacağı.",
        "howLongEachSensorLed": "Her sensör LED'inin etkinlikten sonra ne kadar süre yanık kalacağı.",
        "howLongPairingSuccessDuplicate": "Eşleştirme başarılı, yinelenen veya hata iletilerinin ne kadar süre görünür kalacağı.",
        "howLongSensorActivityStays": "Sensör etkinliğinin ekranda ne kadar süre görünür kalacağı.",
        "howLongStartupScreenStays": "Açılış ekranının güç verildikten sonra ne kadar süre görünür kalacağı.",
        "howLongStartupStatusLed": "Açılış durumunun ve LED kendi kendine testinin güç verildikten sonra ne kadar süre etkin kalacağı.",
        "howManyPerSensorLeds": "Bu panelin sensör başına kaç LED süreceği.",
        "i2cAddress": "I2C adresi",
        "i2cBusSpeed": "I2C bus hızı",
        "i2cDisplayHeader": "I2C ekran başlığı",
        "i2cTimeout": "I2C zaman aşımı",
        "inputFeedbackWakeDuration": "Girişten sonra uyanık kalma süresi",
        "integratedHomeAlarmRfBridge": "Yerleşik RUBISE RF Bridge",
        "keep0DoNotWant": "Heartbeat trafiğinin panel ekranını uyandırmasını istemiyorsanız 0 bırakın.",
        "keypad": "Tuş takımı",
        "keypadConnectorStatus": "Tuş takımı konektör sırası {{order}} olarak ayarlandı. Etkin satırlar: {{rows}}. Etkin sütunlar: {{columns}}.",
        "keypadDisabled": "Tuş takımı devre dışı",
        "keypadRecommendedDefaults": "Önerilen varsayılanlar: A = Evde kur, B = Dışarıda kur, C = Girişi temizle, D = Devre dışı bırak. # tuşu devre dışı bırakmayı onaylayabilir, * tuşu da girilen PIN'i temizleyebilir.",
        "keypadSize": "Tuş takımı boyutu",
        "keypadTransposedHint": "Tuşlar yer değiştirmiş görünüyorsa her pini elle yeniden yazmak yerine yukarıdaki konektör sırası anahtarını değiştirin.",
        "keypadWithSize": "{{size}} tuş takımı",
        "label": "Etiket",
        "ledCommandDuration": "LED komut süresi",
        "ledCommandFeedback": "Komut onayında LED",
        "ledDuringPairing": "Eşleştirme sırasında LED",
        "ledHeartbeatDuration": "LED heartbeat süresi",
        "ledHoldDuration": "LED tutma süresi",
        "ledPairingResult": "Eşleştirme sonucunda LED",
        "ledSelfTestDuration": "LED kendi kendine test süresi",
        "ledSensorEventDuration": "Sensör olayında LED süresi",
        "ledSensorEvents": "Sensör olaylarında LED'ler",
        "ledSlotCount": "LED yuvası sayısı",
        "ledStartupSelfTest": "Açılışta LED kendi kendine testi",
        "ledStateHeartbeat": "Durum heartbeat'inde LED",
        "ledStateUpdates": "Durum güncellemelerinde LED'ler",
        "ledTriggeredAlarm": "Alarm tetiklendiğinde LED",
        "ledType": "LED türü",
        "leds": "LED'ler",
        "legacyOtaPasswordEsphomeDevice": "Eski OTA parolası (2026.9'dan eski ESPHome Device Builder)",
        "lengthEachOffBeepPulse": "Her bip darbesinin süresi.",
        "loggerLevel": "Günlük düzeyi",
        "lowCurrent33vActive": "Düşük akımlı 3,3 V aktif buzzer'lar çoğu zaman doğrudan bir ESP32 GPIO'suyla sürülebilir, ancak önce akım çekimini kontrol edin.",
        "lowerValuesMakeKeypadPresses": "Daha düşük değerler tuş basışlarını ekranda daha çabuk gösterir, ancak daha fazla yeniden çizim gerektirir.",
        "lowerValuesRedrawOledMore": "Daha düşük değerler OLED'i daha sık yeniden çizer ve değişiklikleri daha çabuk yansıtır.",
        "managedSensor": "Yönetilen sensör",
        "managedSensorLabelsComeHome": "Yönetilen sensör etiketleri RUBISE'tan gelir. Sinyal yolunun okunur kalması için besleme ve toprak çıkarılmıştır.",
        "managedSensorLedMap": "Yönetilen sensör LED eşlemesi",
        "manualBoardId": "Elle kart kimliği",
        "mapsOneGpioOutputOne": "Bir GPIO çıkışını yönetilen bir sensörün etkinlik göstergesine eşleyin.",
        "matrixColumns": "Sütunlar: {{pins}}",
        "matrixRows": "Satırlar: {{pins}}",
        "milliseconds": "Milisaniye",
        "moduleDuplicated": "Modül çoğaltıldı.",
        "moduleSaved": "Modül kaydedildi.",
        "mostGrowCompatibleReaders57600": "Grow uyumlu okuyucuların çoğu 57600 kullanır. Bunu yalnızca okuyucunuzun belgeleri başka bir hız belirtiyorsa değiştirin.",
        "mostSmallOleds0x3cTry": "Çoğu küçük OLED 0x3C kullanır; panel yanıt vermiyorsa 0x3D deneyin.",
        "mustLeast8CharactersUsed": "Kullanılıyorsa en az 8 karakter olmalıdır.",
        "n100khzStandardMode": "100 kHz - standart mod",
        "n10khzConservativeOledDefault": "10 kHz - OLED için ihtiyatlı değer",
        "n10khzTroubleshootingLongWires": "10 kHz - sorun giderme / uzun teller",
        "n10msRecommendedEspIdfOled": "10 ms - ESP-IDF ile OLED sorun gidermek için önerilir",
        "n13msEspIdfMaximum": "13 ms - ESP-IDF azami değeri",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "3,3 V aktif buzzer",
        "n33vActiveBuzzerDirect": "3,3 V aktif buzzer · düşük akımda doğrudan GPIO mümkün",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "3x3 tuş takımları yalnızca 1-9 rakamlarını toplayabilir. Kurma ve devre dışı bırakma komutları için eylem düğmeleri ekleyin.",
        "n433MhzRfReceiver": "433 MHz RF alıcı",
        "n50khzConservative": "50 kHz - ihtiyatlı",
        "n50khzModerate": "50 kHz - orta",
        "n50msArduinoStyleForgivingTimeout": "50 ms - Arduino tarzı bol zaman aşımı",
        "n5vActiveBuzzer": "5 V aktif buzzer",
        "n5vActiveBuzzerDriverTransistor": "5 V aktif buzzer · sürücü veya transistör gerekir",
        "n5vActiveBuzzersShouldDriven": "5 V aktif buzzer'lar doğrudan ESP32 pininden değil, bir transistör veya sürücü katı üzerinden sürülmelidir.",
        "noBoardSelected": "Kart seçilmedi",
        "noManagedSensorsAvailableYet": "Henüz kullanılabilir yönetilen sensör yok. Önce bunları Sensörler/Cihazlar alanına ekleyin, sonra LED yuvalarına atamak için buraya dönün.",
        "noOutgoingServices": "giden hizmet yok",
        "noTagGeneric": "Etiket yok / genel",
        "none": "yok",
        "normalizedEsphome": "ESPHome'da normalleştirildi",
        "notUsed": "Kullanılmıyor",
        "offDefaultBecauseStateChanges": "Durum değişiklikleri genellikle zaten ekranda göründüğü için varsayılan olarak kapalıdır.",
        "offDefaultKeepNormalActivity": "Olağan etkinliğin sessiz kalması için varsayılan olarak kapalıdır.",
        "oledDisplay": "OLED ekran",
        "oneTwoThreeChannelsDepending": "Gerçekte kaç LED rengi bağladığınıza göre bir, iki veya üç kanal kullanın.",
        "openSectionTuneDisplayWording": "Ekran metinlerini açılışta, sensör olaylarında, alarm bindirmelerinde ve eşleştirme sırasında ayarlamak için bu bölümü açın.",
        "openSectionTuneTextPrinted": "Panel ekranında yazdırılan metni ayarlamak için bu bölümü açın. Aşağıdaki her grup, panel deneyiminin farklı bir anını denetler.",
        "openSetupApWithoutPassword": "Kurulum erişim noktasını parolasız aç",
        "optionalBacklightControlTftPresets": "TFT ön ayarları için isteğe bağlı arka ışık denetimi.",
        "optionalConnectReaderPinExplicitly": "İsteğe bağlı. Yalnızca okuyucunun açıkça WAKEUP, TOUCH veya parmak algılama olarak etiketlenmiş bir pinine bağlayın; aksi halde boş bırakın.",
        "optionalModules": "İsteğe bağlı modüller",
        "optionalOledsRequiredSomeTft": "OLED için isteğe bağlı; bazı TFT ön ayarlarında gereklidir.",
        "optionalResetLineDisplaysExpose": "Sunan ekranlar için isteğe bağlı sıfırlama hattı.",
        "optionalTftBacklightControl": "İsteğe bağlı TFT arka ışık denetimi.",
        "otaPasswordValue": "OTA parola değeri",
        "otaSecretName": "OTA gizli bilgi adı",
        "otaUpdateSecurity": "OTA güncelleme güvenliği",
        "outputStaysConfiguredHoldTime": "İlişkili sensör etkinlik bildirdiğinde bu çıkış, yapılandırılan tutma süresi boyunca açık kalır.",
        "pairingResultWakeDuration": "Eşleştirme sonucundan sonra uyanık kalma süresi",
        "pathDesignedActiveBuzzersBuilt": "Bu yol, yerleşik osilatörlü aktif buzzer'lar için tasarlanmıştır. ESP32 yalnızca alarm bip seslerini oluşturmak için buzzer'ı açıp kapatır.",
        "pinMaxLength": "Azami PIN uzunluğu",
        "pinPolicyArming": "Kurma için PIN ilkesi",
        "pinPolicyDisarming": "Devre dışı bırakma için PIN ilkesi",
        "pinoutPreview13Discrete": "1-3 tekil LED için pin çıkışı önizlemesi",
        "pinsColumnsThenRows": "1-{{count}} numaralı pinler sütun, ardından {{start}}-{{end}} numaralı pinler satır olarak ele alınır.",
        "pinsColumnsThenRows_one": "1-{{count}} numaralı pinler sütun, ardından {{start}}-{{end}} numaralı pinler satır olarak ele alınır.",
        "pinsRowsThenColumns": "1-{{count}} numaralı pinler satır, ardından {{start}}-{{end}} numaralı pinler sütun olarak ele alınır.",
        "pinsRowsThenColumns_one": "1-{{count}} numaralı pinler satır, ardından {{start}}-{{end}} numaralı pinler sütun olarak ele alınır.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Toprak",
        "pn532OutputEsp32ControllerInput": "PN532 çıkışından ESP32 denetleyici girişine.",
        "pn532SpiClock": "PN532 SPI saati",
        "pn532SpiWiring": "PN532 SPI kablolaması",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (kartınızı kontrol edin)",
        "presetsLimitedVerifiedEsphomeDriver": "Ön ayarlar, genel ticari adlarla değil, doğrulanmış ESPHome sürücü/bus kombinasyonlarıyla sınırlıdır.",
        "previewShowsCurrentDisplayBus": "Önizleme, geçerli ekran bus kablolamasını ve yönetilen RUBISE sensörlerine eşlenen LED yuvası haritasını gösterir.",
        "previewShowsPhysicalReceiverWiring": "Önizleme yalnızca alıcının fiziksel kablolamasını gösterir.",
        "quickVisualCheckBeforeSaving": "Kaydetmeden veya flaşlamadan önce hızlı bir görsel kontrol. Geçerli pin planını, konektör sırasını ve isteğe bağlı modülleri gösterir.",
        "rc522GndGround": "RC522 GND -> Toprak",
        "rc522ResetNotConnected": "RC522 RESET -> Bağlı değil",
        "rc522Vcc3v3": "RC522 VCC -> yalnızca 3V3",
        "readsIso14443NfcTags": "ISO 14443-A NFC etiketlerini okur ve her UID'yi RUBISE kimlik bilgisi yöneticisine gönderir.",
        "recommendedAlternativeRc522Rc522Pn532": "RC522 için önerilen alternatif. RC522 ve PN532, aynı panel tanımında birbirini dışlar.",
        "recommendedDefaultGpio4DataCommon": "Önerilen varsayılan: yaygın ESP32 röle derlemelerinde DATA için GPIO4'ü kullanın. Önizleme, oluşturucudaki geçerli seçimi izler.",
        "recommendedGpios": "Önerilen GPIO'ları kullan",
        "recommendedGpiosMirrorKnownGood": "Önerilen GPIO'lar, önceki denetleyicinin denenmiş düzenini yansıtır. Kablolamanız farklıysa bunları ayarlayın.",
        "recommendedGpiosPreselectedWorkingBaseline": "Önerilen GPIO'lar, çalışan bir başlangıç için önceden seçilidir. Kablolamanıza uydurmak için herhangi birini değiştirin.",
        "recommendedHomeAssistantAllowsAction": "Önerilir. Home Assistant PIN'siz bir eyleme izin verdiğinde, yanlışlıkla tetiklenmeyi önlemek için göndermeden önce # tuşuna basılmasını isteyin.",
        "redLed": "Kırmızı LED",
        "relayConnectionCaption": "Önizleme yalnızca alıcının fiziksel bağlantısını gösterir: DATA -> {{pin}}, artı 3V3 ve GND.",
        "relayManagerCompat": "Oluşturulan röle patlamaları {{burst}} üzerinden gönderilir, düğüm kendini {{ping}} ile duyurur ve röle, yönetici tarafından yürütülen eşitleme için {{outgoing}} sunar. Mevcut röle rol profili: gelen {{incoming}}.",
        "relayV3SendsRawRf": "Röle, ham RF patlamalarını yerleşik RF Bridge'in yönetilen yolu üzerinden gönderir.",
        "relayV3WorkflowOpenedRegenerate": "Cihazın dosyası açık. Yeniden oluşturun, kontrol edin ve cihaza kendiniz yazın.",
        "relayWiringGuide": "Röle kablolama kılavuzu",
        "relayWiringPreview": "Röle kablolama önizlemesi",
        "requireConfirmationPinFreeActions": "PIN'siz eylemler için onay iste",
        "resolvedSpiBus": "SPI bus çözümlendi: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF patlaması alındı",
        "rfBurstTarget": "RF patlaması hedefi",
        "rfReceiverGpio": "RF alıcı GPIO'su",
        "routingLegend": "Yönlendirme göstergesi",
        "rowsFirst": "önce satırlar",
        "rowsFirst2": "Önce satırlar",
        "rubisePanelSetting": "RUBISE panel ayarını kullan",
        "saveBeforeGenerating": "YAML'ı oluşturmadan önce modülü kaydedin; böylece değiştirilmiş eşleme dışa aktarılır.",
        "savedModuleUsedOptionalSecrets": "Bu modülle birlikte kaydedilir ve isteğe bağlı secrets.yaml önizlemesinde kullanılır.",
        "savedModuleWrittenDirectlyMain": "Bu modülle birlikte kaydedilir ve doğrudan ana YAML'a yazılır.",
        "screenText": "Ekrandaki metin",
        "seconds": "Saniye",
        "secretsModeExplainer": "secrets.yaml modu, cihazın ana YAML'ını temiz tutar ve ESPHome secrets.yaml'ında saklanan adlara başvurur. Düz mod ise gerçek anahtar ve parola değerlerini doğrudan oluşturulan YAML'a yazar.",
        "secretsModeKeepsMainYaml": "Gizli bilgi modu ana YAML'ı temiz tutar ve eşleşen bir secrets.yaml önizlemesi oluşturabilir. Düz mod hassas değerleri doğrudan cihaz YAML'ına yazar.",
        "secretsYamlKeyFallbackProvisioning": "Yedek kurulum erişim noktası parolası için secrets.yaml anahtarı. ESPHome/WPA parolaları en az 8 karakter olmalıdır.",
        "secretsYamlKeyUsedEsphome": "ESPHome'un API şifrelemesi için kullandığı secrets.yaml anahtarı.",
        "secretsYamlKeyUsedLegacy": "Eski ESPHome OTA parolası için kullanılan secrets.yaml anahtarı.",
        "selectGpio": "GPIO seç",
        "selectManagedSensor": "Yönetilen sensör seç",
        "sendWithoutPin": "PIN'siz gönder",
        "sensorEventRepeatInterval": "Sensör olayı tekrar aralığı",
        "sensorEventWakeDuration": "Sensör olayı başına uyanık kalma süresi",
        "sensorLeds": "Sensör LED'leri",
        "sensorOfType": "{{type}} türünde sensör",
        "sensorWakeDuration": "Sensör başına uyanık kalma süresi",
        "sentUpstreamHomeAlarm": "RUBISE'a gönderildi",
        "setHardwareSwitchesJumpersSpi": "Güç vermeden önce donanım anahtarlarını/jumper'ları SPI moduna alın",
        "setPn532BoardSwitchesJumpers": "PN532 kartının anahtarlarını veya jumper'larını güç vermeden önce SPI moduna alın. Kendi modülünüzün üzerinde basılı gerilim gereksinimlerine uyun.",
        "setupApPasswordValue": "Kurulum erişim noktası parola değeri",
        "setupApSecretName": "Kurulum erişim noktası gizli bilgi adı",
        "setupApSecurity": "Kurulum erişim noktası güvenliği",
        "shownHomeAssistantUsedSetup": "Home Assistant'ta gösterilir ve kurulum erişim noktası adı için kullanılır.",
        "showsTimeAlarmStateMost": "Yönetilen bir sensörün saatini, alarm durumunu ve en son etkinliğini gösterir.",
        "signalFlow": "Sinyal akışı",
        "singleColumnLayoutShownSmaller": "Daha küçük sensör grupları için tek sütunlu düzen gösterilir.",
        "singleLedsShownStandardTwo": "Tekil LED'ler standart iki pinli bileşenler olarak gösterilir. Besleme ve ortak dönüşler yalnızca pin çıkışında görünür, yönlendirilmez.",
        "spiDisplayHeader": "SPI ekran başlığı",
        "startupMessageDuration": "Açılış iletisi süresi",
        "startupScreenDuration": "Açılış ekranı süresi",
        "stateChangeRepeatInterval": "Durum değişikliği tekrar aralığı",
        "stateCheckerCaption": "Durum denetleyicisi her LED yuvasını yönetilen bir RUBISE sensörüne eşler; böylece cihazdaki panel sabit adlar yerine sensör yöneticisinin gerçek kimliklerini yansıtır.",
        "stateCheckerReusesVerifiedDisplay": "Durum denetleyicisi, alarm panelinin doğrulanmış ekran ön ayarı listesini yeniden kullanır, ancak burada yalnızca ekran ve çıkış işlevleri oluşturulur.",
        "stateCheckerUsesManagedSensor": "Durum denetleyicisi yönetilen RUBISE sensör kimliklerini kullanır. sensor_1, sensor_2 vb. sabitlemek yerine sensörleri bu oluşturucuda atayın.",
        "stateCheckerWiringGuide": "Durum denetleyicisi kablolama kılavuzu",
        "stateCheckerWiringPreview": "Durum denetleyicisi kablolama önizlemesi",
        "stateHeartbeatWakeDuration": "Durum heartbeat'i başına uyanık kalma süresi",
        "stateUpdateWakeDuration": "Durum güncellemesi başına uyanık kalma süresi",
        "stateWakeDuration": "Durum başına uyanık kalma süresi",
        "switchBetweenSecondsMillisecondsEditing": "Ekran ve LED sürelerini düzenlerken saniye ile milisaniye arasında geçiş yapın.",
        "taggedBlue": "Mavi etiketli",
        "taggedGreen": "Yeşil etiketli",
        "taggedRed": "Kırmızı etiketli",
        "theseLabelsFeedStraightGenerated": "Bu etiketler doğrudan oluşturulan ekran lambda'sını besler; böylece dışa aktardıktan sonra YAML'ı elle düzenlemeden panel metinlerini değiştirebilirsiniz.",
        "theseLabelsFeedStraightGenerated2": "Bu etiketler doğrudan oluşturulan durum denetleyicisi ekran lambda'sını besler; böylece dışa aktardıktan sonra YAML'ı elle düzenlemeden panel metinlerini özelleştirebilirsiniz.",
        "timingEditorUnits": "Zamanlama düzenleyici birimleri",
        "timingValuesStoredMillisecondsCan": "Süreler milisaniye olarak saklanır. Burada bunları saniye veya ham milisaniye olarak düzenleyebilirsiniz.",
        "timingsOptionalDisplayWordingState": "Durum denetleyicisi paneli için isteğe bağlı ekran süreleri ve metinleri.",
        "transistorDriverStage5vActive": "5 V aktif buzzer'lar için bir transistör veya sürücü katı kullanın. Oluşturucu aynı GPIO mantığını korur, ancak donanım yolunun tamponlanmış olması gerekir.",
        "triggerRepeatInterval": "Tetiklenme tekrar aralığı",
        "triggeredWakeDuration": "Tetiklenme başına uyanık kalma süresi",
        "uartLinesCrossEsp32Tx": "UART hatları çaprazlanır: ESP32 TX → okuyucu RX ve okuyucu TX → ESP32 RX. Ortak bir toprak ve okuyucunun tam modelinin gerektirdiği gerilimi kullanın.",
        "unassigned": "Atanmadı",
        "upThreeSeparateSingleColor": "Üç adede kadar bağımsız tek renkli LED kullanın. Bunları kırmızı, yeşil ve mavi olarak etiketlemek, ayrık bir RGB gösterge gibi davranmalarını sağlar.",
        "usedGenerateOptionalSecretsYaml": "İsteğe bağlı secrets.yaml önizlemesini oluşturmak için kullanılır. Girilirse en az 8 karakter olmalıdır.",
        "usedGenerateOptionalSecretsYaml2": "İsteğe bağlı secrets.yaml önizlemesini oluşturmak için kullanılır.",
        "usedOledDisplayBus": "OLED ekran bus'ı için kullanılır.",
        "useful3x3KeypadsPanelsDedicated": "3x3 tuş takımları veya Evde/Dışarıda/Devre dışı için ayrılmış düğmeleri olan paneller için kullanışlıdır.",
        "usesEsphomeFingerprintGrowOver": "ESPHome'un fingerprint_grow bileşenini UART üzerinden kullanır. Kayıt ve kimlik doğrulama, kimlik bilgisi yöneticisi tarafından merkezi olarak yürütülür.",
        "vcc3v3GndGroundIrq": "VCC: yalnızca 3V3 · GND: Toprak · IRQ: Bağlı değil",
        "visualGuideDisplayBusSensor": "Ekran bus'ı ve oluşturucuda şu anda atanmış sensör LED çıkışları için görsel kılavuz.",
        "visualGuideEsp32RelayBoard": "ESP32 röle kartı ve RF alıcı kablolaması için görsel kılavuz.",
        "wakeDisplayShowState": "Ekranı uyandır / durumu göster",
        "wiringBoardPins": "Kartınızdaki pinler",
        "wiringBoardPinsHelp": "Kartınızın iki kenarındaki pinleri sayın ve burada aynı sayıyı seçin.",
        "wiringBuiltInScreen": "Karta yerleşik, bağlanacak bir şey yok.",
        "wiringChoiceCaution": "{{net}}, ESP32'nin kendisi de kullanıyor",
        "wiringChoiceSwap": "{{net}}, {{pin}} ile yer değiştir",
        "wiringChoosePin": "Pin seçin",
        "wiringClear": "İşaretleri temizle",
        "wiringFit": "Pencereye sığdır",
        "wiringFixAll": "Tümünü düzelt",
        "wiringFixMove": "Şuraya taşı: {{pins}}",
        "wiringFixScreen": "Bu pinleri kullan",
        "wiringFixUse": "Kullan: {{pins}}",
        "wiringGenericBoard": "RUBISE bu kartta pinlerin yerini bilmiyor, bu yüzden yalnızca kullanılanları listeliyor. Kartın üzerinde yazan adlara göre ilerleyin.",
        "wiringIntro": "Bağlantıyı izlemek için bir telin, pinin veya parçanın üzerine gelin. Yaptığınız her bağlantıyı işaretleyin.",
        "wiringIssueBoot": "ESP32 başlarken şu pinleri de kontrol eder: {{pins}}. Her şey bağlıyken kart başlamazsa bunlardan birini başka bir pine taşıyın.",
        "wiringIssueBuiltIn": "Bu karttaki ekran sabit pinlere bağlıdır, bu yüzden ayarlar eşleşmelidir: {{pins}}.",
        "wiringIssueConflict": "{{pin}} birden fazla kez kullanılıyor: {{parts}}.",
        "wiringIssueConsole": "USB bağlantısı da şu pinleri kullanır: {{pins}}. Bunlara bir şey bağlıyken USB ile yükleme başarısız olabilir.",
        "wiringIssueFlash": "{{pin}} ESP32'nin kendi belleğine aittir ve kullanılamaz.",
        "wiringIssueInputOnly": "{{pin}} yalnızca sinyal okuyabilir, bu yüzden şunu süremez: {{parts}}.",
        "wiringIssueMissing": "{{pin}} için henüz pin seçilmedi.",
        "wiringIssueNoPull": "{{pin}} için ESP32 içinde pull direnci yok, bu yüzden {{parts}} için elle bir tane eklemek gerekir.",
        "wiringIssueNotOnBoard": "{{pin}} bu kartın pinleri arasında değil.",
        "wiringIssueOctal": "Ek belleği olan kartlar (modül adı R8 veya R16 ile biter) bunun için şu pinleri kullanır: {{pins}}. Oraya bir şey bağlamadan önce kartınızı kontrol edin.",
        "wiringMove": "{{pin}} şu anda {{net}} üzerinde. Taşımak için ışıklı bir pin seçin. Yeşil pinler boştur. Turuncu olanlar başka bir tel tarafından kullanılıyordur ve yer değiştirir ya da ESP32 üzerinde ikinci bir görevi vardır.",
        "wiringMoveMissing": "{{pin}} için henüz pin seçilmedi. Işıklı pinlerden birini seçin.",
        "wiringMoveNone": "Bu kartta {{pin}} için uygun başka pin yok.",
        "wiringMoveTo": "Şuraya taşı",
        "wiringNeedBaseResistor": "1 kΩ direnç, transistör için",
        "wiringNeedBreadboard": "Breadboard veya lehimlenecek bir devre kartı",
        "wiringNeedButton": "Basmalı düğme",
        "wiringNeedBuzzer3": "Aktif buzzer, 3,3 V",
        "wiringNeedBuzzer5": "Aktif buzzer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω direnç, LED'ler için",
        "wiringNeedPullResistor": "10 kΩ direnç, dahili direnci olmayan pinler için",
        "wiringNeedRgbAnode": "RGB LED, ortak anot",
        "wiringNeedRgbCathode": "RGB LED, ortak katot",
        "wiringNeedTransistor": "NPN transistör, örneğin BC547 veya 2N2222",
        "wiringNeedUsb": "Yalnızca güç değil, veri de taşıyan USB kablosu",
        "wiringNeedWires": "Jumper kablolar, birkaç tane fazla olsun",
        "wiringNeeds": "Gerekenler",
        "wiringNoFreePin": "Bunun için boş pin kalmadı. Bir parçayı kapatın veya daha çok pinli bir kart kullanın.",
        "wiringNotConnected": "Bağlı değil",
        "wiringPinCount": "{{count}} pin",
        "wiringPlaceLeft": "Kartın sol kenarı, anten ucundan {{hole}}. pin",
        "wiringPlaceLeftInner": "Sol taraf, iç sıra, anten ucundan {{hole}}. pin",
        "wiringPlaceRight": "Kartın sağ kenarı, anten ucundan {{hole}}. pin",
        "wiringPlaceRightInner": "Sağ taraf, iç sıra, anten ucundan {{hole}}. pin",
        "wiringPreview": "Kablolama önizlemesi",
        "wiringPrint": "Yazdır",
        "wiringPrintCheck": "Herhangi bir şey bağlamadan önce kontrol edin",
        "wiringPrintPart": "Parça",
        "wiringPrintPin": "Parçadaki pin",
        "wiringPrintPlace": "Nerede bulunur",
        "wiringPrintProblems": "Herhangi bir şey bağlamadan önce bu sorunları çözün",
        "wiringPrintTarget": "Bağlanacağı yer",
        "wiringPrintWires": "Bağlantılar",
        "wiringProgress": "{{done}} / {{total}} bağlandı",
        "wiringRail": "{{net}} hattı",
        "wiringRailHint": "Besleme hattı, breadboard üzerindeki uzun bir sıra veya küçük bir klemenstir. Karttan gelen tek bir tel onu besler ve {{net}} gereken her parça ona bağlanır.",
        "wiringRails": "Besleme hatları",
        "wiringResistor": "Her renge seri 220–330 Ω direnç",
        "wiringSave": "Resmi kaydet",
        "wiringStepBack": "Geri",
        "wiringStepCount": "Tel {{step}} / {{total}}",
        "wiringStepDone": "Tamam, sonraki",
        "wiringStepPower": "Telleri bağlarken kartın fişini takmayın.",
        "wiringStepSkip": "Atla",
        "wiringSteps": "Adım adım bağla",
        "wiringStepsFinished": "Her şey bağlandı",
        "wiringStepsFinishedHelp": "Kartı güce bağlamadan önce hiçbir 3V3 veya 5V telinin GND'ye değmediğini bir kez daha kontrol edin.",
        "wiringStepsLeave": "Tümünü göster",
        "wiringTick": "{{part}}: {{pin}}, {{target}} ucuna",
        "wiringTransistor": "BC547 veya 2N2222 gibi bir NPN transistör kullanın. Bacak sırası (C, B, E) türe göre değişir, kendi transistörünüzü kontrol edin.",
        "wiringUartCross": "TX ve RX, modül ile kart arasında çaprazlanır",
        "wiringVoltageChoice": "Modülünüzü kontrol edin: bazıları 3,3 V, bazıları 5 V ister.",
        "wiringWhichBoard": "Kartınız",
        "wiringWhichBoardHelp": "Bu kimliğe sahip kartların birden fazla biçimi vardır. Sizinkine benzeyeni seçin.",
        "wiringZoomIn": "Yakınlaştır",
        "wiringZoomOut": "Uzaklaştır",
        "writePlainValuesYaml": "Düz değerleri YAML'a yaz",
        "writtenDirectlyMainYaml": "Doğrudan ana YAML'a yazılır.",
        "writtenDirectlyMainYamlMust": "Doğrudan ana YAML'a yazılır. En az 8 karakter olmalıdır.",
        "yamlCopied": "YAML kopyalandı.",
        "yamlGenerated": "YAML oluşturuldu.",
        "messages": {
          "state_checker_startup": {
            "title": "Açılış ve bekleme",
            "description": "Ekran açılırken, saati beklerken veya Home Assistant ile bağlantısı kesikken gösterilen metni açar.",
            "fields": {
              "startup_title": {
                "label": "Açılış başlığı",
                "help": "Açılış sırasında gösterilen üst başlık."
              },
              "startup_line1": {
                "label": "Açılış satırı 1",
                "help": "Denetleyici çevrimiçi olurken ana açılış satırı."
              },
              "startup_line2": {
                "label": "Açılış satırı 2",
                "help": "Başlığın altındaki ikinci açılış satırı."
              },
              "no_time": {
                "label": "Saat yok etiketi",
                "help": "Denetleyicinin henüz geçerli bir saati olmadığında gösterilir."
              },
              "ha_off": {
                "label": "HA çevrimdışı etiketi",
                "help": "Wi-Fi çalışıyor ama HA API'si çevrimdışı olduğunda gösterilir."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sensör ve alarm bindirmeleri",
            "description": "Geçerli sensör etkinliği, yedek sensör adı ile kurma ve geri sayım iletileri için etiketleri açar.",
            "fields": {
              "sensor_title": {
                "label": "Sensör olayı başlığı",
                "help": "Bir LED veya sensör olayı bindirmesi etkin olduğu sürece gösterilir."
              },
              "sensor_fallback": {
                "label": "Yedek sensör adı",
                "help": "Home Assistant bir sensör adı vermediğinde kullanılır."
              },
              "alarm_fallback": {
                "label": "Yedek alarm etiketi",
                "help": "Tetiklenen bir alarmın sensör etiketi yoksa kullanılan yedek metin."
              },
              "pending_title": {
                "label": "Kurma başlığı",
                "help": "Sistem kurulu duruma doğru geri sayarken gösterilir."
              },
              "entry_title": {
                "label": "Giriş gecikmesi başlığı",
                "help": "Giriş gecikmesi geri sayarken ve alarm hâlâ devre dışı bırakılabilirken gösterilir."
              },
              "pending_default_mode": {
                "label": "Kurmada yedek mod",
                "help": "Kurulu mod metni eksik olduğunda kullanılır."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Eşleştirme iletileri",
            "description": "Eşleştirme sırasında ve başarılı, yinelenen veya başarısız sonuçlar için kullanılan etiketleri açar.",
            "fields": {
              "pairing_title": {
                "label": "Eşleştirme başlığı",
                "help": "Eşleştirme modu etkin olduğu sürece gösterilen başlık."
              },
              "pairing_result_title": {
                "label": "Eşleştirme sonucu başlığı",
                "help": "Eşleştirme bittiğinde gösterilen başlık."
              },
              "pairing_success": {
                "label": "Eşleştirme başarılı metni",
                "help": "Eşleştirme başarılı olduğunda gösterilen ana metin."
              },
              "pairing_duplicate": {
                "label": "Yinelenen eşleştirme metni",
                "help": "Sensör zaten bilindiğinde gösterilen ana metin."
              },
              "pairing_fail": {
                "label": "Eşleştirme başarısız metni",
                "help": "Eşleştirme başarısız olduğunda gösterilen ana metin."
              }
            }
          },
          "startup_idle": {
            "title": "Açılış ve bekleme",
            "description": "Panel açılırken, saati beklerken veya henüz tam bağlanmadan boştayken gösterilen metni açar.",
            "fields": {
              "startup_title": {
                "label": "Açılış başlığı",
                "help": "Açılış ekranı sırasında gösterilen üst başlık."
              },
              "startup_line1": {
                "label": "Açılış satırı 1",
                "help": "Panel çevrimiçi olurken gösterilen ilk ana satır."
              },
              "startup_line2": {
                "label": "Açılış satırı 2",
                "help": "Açılış iletisinin altında gösterilen ikinci satır."
              },
              "no_time": {
                "label": "Saat yok etiketi",
                "help": "Panelin henüz geçerli bir saati olmadığında gösterilir."
              },
              "ha_off": {
                "label": "HA çevrimdışı etiketi",
                "help": "Panelde güç var ama Home Assistant bağlı değilken gösterilir."
              }
            }
          },
          "arming_pin": {
            "title": "Kurma ve PIN istemleri",
            "description": "Geri sayım, PIN girişine hazır olma ve yerel tuş takımı akışı için kullanılan metni açar.",
            "fields": {
              "pending_title": {
                "label": "Kurma başlığı",
                "help": "Sistem kurulu bir moda doğru geri sayarken gösterilen başlık."
              },
              "entry_title": {
                "label": "Giriş gecikmesi başlığı",
                "help": "Giriş gecikmesi geri sayarken ve alarm hâlâ devre dışı bırakılabilirken gösterilir."
              },
              "pending_default_mode": {
                "label": "Kurmada yedek mod",
                "help": "Belirli kurulu mod kullanılamadığında gösterilen yedek mod metni."
              },
              "pin_ready_title": {
                "label": "PIN hazır başlığı",
                "help": "Rakamlar girildikten sonra panel bir eylem beklerken gösterilen başlık."
              },
              "pin_ready_detail": {
                "label": "PIN hazır ayrıntısı",
                "help": "PIN hazır başlığının altında gösterilen daha küçük yardım satırı."
              },
              "action_selected_title": {
                "label": "Seçilen eylem başlığı",
                "help": "Bir kurma veya devre dışı bırakma eylemi seçildikten sonra, panel kimlik doğrulamayı beklerken gösterilen küçük başlık."
              },
              "pin_confirm_detail": {
                "label": "Onay ayrıntısı",
                "help": "Bir eylem seçildikten sonra gösterilen, genellikle kullanıcıdan PIN'i girip # ile onaylamasını isteyen daha küçük yardım satırı."
              },
              "pinless_confirm_detail": {
                "label": "PIN'siz onay ayrıntısı",
                "help": "PIN'siz bir eylem onay beklerken gösterilen yardım satırı."
              },
              "cmd_pin_entry": {
                "label": "PIN girişi etiketi",
                "help": "Rakamlar girilirken gösterilen komut bindirmesi metni."
              },
              "cmd_pin_ready": {
                "label": "PIN hazır etiketi",
                "help": "Tuş takımı akışı PIN'in hazır olduğunu bildirdiğinde kullanılan komut bindirmesi metni."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sensör ve alarm bindirmeleri",
            "description": "Sensör etkinliği, yedek alarm durumu veya genel komut bindirmeleri ekranda göründüğünde kullanılan etiketleri açar.",
            "fields": {
              "sensor_title": {
                "label": "Sensör olayı başlığı",
                "help": "Geçerli sensör veya olay bindirmesinin üzerinde gösterilen başlık."
              },
              "sensor_fallback": {
                "label": "Yedek sensör adı",
                "help": "Home Assistant'tan sensör adı alınamadığında kullanılır."
              },
              "alarm_fallback": {
                "label": "Yedek alarm etiketi",
                "help": "Panelin genel bir alarm adına ihtiyaç duyduğunda kullanılan yedek etiket."
              },
              "command_title": {
                "label": "Komut başlığı",
                "help": "Geçici komut veya eylem iletilerinin üzerinde gösterilen başlık."
              }
            }
          },
          "pairing": {
            "title": "Eşleştirme iletileri",
            "description": "Eşleştirme modu sırasında ve başarılı, yinelenen veya başarısız sonuçlar için kullanılan metni açar.",
            "fields": {
              "pairing_title": {
                "label": "Eşleştirme başlığı",
                "help": "Eşleştirme modu etkin olduğu sürece gösterilen başlık."
              },
              "pairing_result_title": {
                "label": "Eşleştirme sonucu başlığı",
                "help": "Bir eşleştirme sonucu gösterildiğinde görünen başlık."
              },
              "pairing_success": {
                "label": "Eşleştirme başarılı metni",
                "help": "Başarılı eşleştirmede gösterilen ana sonuç metni."
              },
              "pairing_duplicate": {
                "label": "Yinelenen eşleştirme metni",
                "help": "Sensör zaten bilindiğinde gösterilen ana sonuç metni."
              },
              "pairing_fail": {
                "label": "Eşleştirme başarısız metni",
                "help": "Eşleştirme başarısız olduğunda gösterilen ana sonuç metni."
              }
            }
          },
          "commands": {
            "title": "Komut ve eylem etiketleri",
            "description": "Panel uyandığında, bağlandığında, Wi-Fi'yi kaybettiğinde, eylemleri çalıştırdığında veya RFID/parmak izi olaylarını okuduğunda yerel geri bildirimin kısa etiketlerini açar.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel hazır",
                "help": "Panel açıldığında ve hazır olduğunda gösterilir."
              },
              "cmd_waiting_for_ha": {
                "label": "HA bekleniyor",
                "help": "Bir komut Home Assistant'ı beklerken veya API bağlantısı kullanılamıyorken gösterilir."
              },
              "cmd_ha_connected": {
                "label": "HA bağlandı",
                "help": "HA API bağlantısı yeniden kurulduğunda gösterilir."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi kesildi",
                "help": "Panel Wi-Fi bağlantısını kaybettiğinde gösterilir."
              },
              "cmd_cleared": {
                "label": "Giriş temizlendi",
                "help": "Girişi temizle eylemi girilen PIN'i sildikten sonra gösterilir."
              },
              "cmd_disarm_first": {
                "label": "Uyarı: önce devre dışı bırakın",
                "help": "Alarm tetiklenmişken kurma denendiğinde gösterilir."
              },
              "cmd_arm_home": {
                "label": "Evde kur",
                "help": "Panel Evde kur isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_arm_away": {
                "label": "Dışarıda kur",
                "help": "Panel Dışarıda kur isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_arm_night": {
                "label": "Gece kur",
                "help": "Panel Gece kur isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_arm_vacation": {
                "label": "Tatilde kur",
                "help": "Panel Tatilde kur isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_arm_custom_bypass": {
                "label": "Özel atlama",
                "help": "Panel özel atlama isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_disarm": {
                "label": "Devre dışı bırak",
                "help": "Panel Devre dışı bırak isteğinde bulunduğunda gösterilen eylem etiketi."
              },
              "cmd_pairing": {
                "label": "Eşleştirme eylemi",
                "help": "Panel eşleştirmeyi başlattığında gösterilen eylem etiketi."
              },
              "cmd_no_action": {
                "label": "Eylem yok",
                "help": "Bir tuş veya düğme kasıtlı olarak hiçbir şey yapmayacak şekilde eşlendiğinde gösterilir."
              },
              "cmd_rfid_tag": {
                "label": "RFID etiketi",
                "help": "Bir RFID/NFC etiketi okunduğunda gösterilir."
              },
              "cmd_finger": {
                "label": "Parmak taranıyor",
                "help": "Parmak izi okuyucusu bir parmak beklerken gösterilir."
              },
              "cmd_finger_ok": {
                "label": "Parmak tanındı",
                "help": "Parmak izi okuyucusu başarılı bir eşleşme bildirdiğinde gösterilir."
              },
              "cmd_finger_fail": {
                "label": "Parmak tanınmadı",
                "help": "Parmak izi okuyucusu eşleşme olmadığını bildirdiğinde gösterilir."
              }
            }
          }
        },
        "types": {
          "relay": "Arabelleğe alınmış 433 MHz patlamalarını Home Assistant'a ileten ESP32 RF alıcı köprüsü.",
          "state_checker": "Sensör başına bir LED ve ortak bir durum ekranı bulunan ESP32 alarm etkinlik paneli.",
          "alarm_panel": "Tuş takımı ve ekranı olan, isteğe bağlı düğmeler, RC522 ve parmak izi okuyucusu bulunan ESP32 alarm paneli.",
          "credential_reader": "İsteğe bağlı yerel durum geri bildirimli, bağımsız ESP32 NFC/parmak izi okuyucusu."
        }
      }
    },
    "validation": {
      "required": "Gerekli",
      "invalid": "Geçersiz"
    },
    "dialogs": {
      "confirmDelete": "Silmeyi onayla",
      "confirm": "Onayla"
    },
    "notifications": {
      "title": "Bildirimler",
      "general": {
        "label": "Genel",
        "shortcuts": {
          "title": "Kısayollar",
          "devices": {
            "title": "Cihazlar",
            "description": "Bildirim cihazlarını ve ses düzeyi geçersiz kılma davranışını inceleyin.",
            "action": "Cihazları aç"
          },
          "groups": {
            "title": "Gruplar",
            "description": "Bildirim gruplarını oluşturun ve sürdürün.",
            "action": "Grupları aç"
          },
          "rules": {
            "title": "Kurallar",
            "description": "Her alarm olayını kimin alacağını seçin.",
            "action": "Kuralları aç"
          },
          "escalation": {
            "title": "Yükseltme",
            "description": "Bir alarm veya SOS olayı çözülmeden kalırsa ek hedeflere ulaşın.",
            "action": "Yükseltmeyi aç"
          },
          "reminder": {
            "title": "Hatırlatma",
            "description": "Hâlâ tetiklenmiş hatırlatma bildirimlerini yapılandırın.",
            "action": "Hatırlatmayı aç"
          },
          "messageEditor": {
            "title": "Mesaj Düzenleyici",
            "description": "Bildirim metnini dil ve olay başına özelleştirin.",
            "action": "Mesaj düzenleyiciyi aç"
          },
          "actionable": {
            "title": "Eylemli bildirimler",
            "description": "Güvenilir mobil bildirimlerin güvenli alarm ve SOS eylemleri sunmasına izin verin.",
            "action": "Eylemli bildirimleri aç"
          }
        }
      },
      "devices": {
        "label": "Cihazlar",
        "defaultMode": "Varsayılan bildirim modu",
        "defaultModeHelp": "Bu cihazda kendi modu olmayan her bildirim türü için kullanılır; buna Alarm Tetiklendi ve Hâlâ Tetiklenmiş Hatırlatma da dahildir. Hiç değiştirmediğiniz bir önem derecesi davranışı bu modu izler ve asla daha yüksek sesli olmaz.",
        "severity": {
          "warning": "Dikkat",
          "info": "Bilgi",
          "critical": "Kritik",
          "emergency": "Acil durum"
        },
        "severityBehavior": {
          "title": "Önem derecesi davranışı",
          "description": "Her önem derecesinin sessiz, titreşimli veya sesli bildirim gönderip göndermeyeceğini seçin.",
          "osWarning": "Ses düzeyi geçersiz kılma etkinleştirilmedikçe telefon işletim sistemleri kendi ses ve odak kurallarını yine de uygulayabilir.",
          "resetDefaults": "Varsayılanları sıfırla"
        },
        "volumeOverride": {
          "title": "Ses düzeyi geçersiz kılma",
          "description": "Etkin mod Ses olduğunda seçilen önem dereceleri için kritik bildirim veri yüklerini kullanın.",
          "allow": "Ses düzeyi/cihaz geçersiz kılmaya izin ver",
          "severities": "Geçersiz kılınan önem dereceleri",
          "profile": "Geçersiz kılma profili",
          "profileCritical": "Kritik bildirim",
          "profileAndroidAlarmStream": "Android alarm akışı",
          "profileIosCritical": "iOS kritik uyarı",
          "warning": "Bunu yalnızca normal cihaz ses davranışını aşması gereken alarm önem dereceleri için etkinleştirin.",
          "test": "Test kritik bildirimi gönder",
          "testSent": "Test bildirimi gönderildi.",
          "testFailed": "Test bildirimi başarısız oldu.",
          "lastTest": "Son test ayrıntıları",
          "effectiveMode": "Etkin mod",
          "overrideActive": "Geçersiz kılma etkin",
          "service": "Hizmet",
          "payloadPreview": "Veri yükü önizlemesi",
          "platformUnknownChooseProfile": "Platform algılanamadı. Güvenilir geçersiz kılma davranışı için Android alarm akışını veya iOS kritik uyarısını elle seçin."
        },
        "platform": {
          "title": "Platform",
          "detected": "Algılanan platform",
          "effective": "Etkin platform",
          "source": "Kaynak",
          "confidence": {
            "label": "Güven",
            "high": "Yüksek",
            "medium": "Orta",
            "low": "Düşük",
            "unknown": "Bilinmiyor"
          },
          "override": "Platform geçersiz kılma",
          "auto": "Otomatik algıla",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Bilinmiyor / temkinli",
          "help": "Otomatik algılama, varsa Home Assistant mobil uygulama üst verilerini kullanır. Algılama yanlışsa Android veya iOS'u elle seçin.",
          "detectedAndroidRecommendation": "Önerilen geçersiz kılma profili: Android alarm akışı.",
          "detectedIosRecommendation": "Önerilen geçersiz kılma profili: iOS kritik uyarı.",
          "unknownWarning": "Platform algılanamadı. Güvenilir geçersiz kılma davranışı için Android alarm akışını veya iOS kritik uyarısını elle seçin.",
          "profileMismatchWarning": "Seçilen profil algılanan platformla eşleşmiyor. RUBISE yine de açık profilinize uyacak.",
          "sources": {
            "mobile_app_device_info": "Mobil uygulama cihaz bilgisi",
            "mobile_app_entities": "Mobil uygulama varlıkları",
            "service_name": "Bildirim hizmeti adı",
            "device_id": "Cihaz kimliği",
            "manual": "Elle geçersiz kılma",
            "auto": "Otomatik algıla",
            "unknown": "Bilinmiyor"
          }
        },
        "defaultModeClarification": "Bir bildirim türü için seçilen mod her zaman önceliklidir. Aksi halde alarm, giriş gecikmesi, kurma ve hatırlatma bildirimleri, kurulu mod veya Mesaj Düzenleyici hangi önem derecesini belirlerse belirlesin bu varsayılan modu kullanır. SOS ve Sensör Uyarısı kuralları aşağıdaki önem derecesi davranışını kullanır.",
        "receipts": {
          "title": "Companion alındı takibi",
          "description": "Destekleniyorsa Home Assistant Companion App'ten telefonun bu bildirimi aldığını doğrulamasını isteyin. Bu, kullanıcının okuduğunu kanıtlamaz.",
          "automatic": "Otomatik",
          "request": "Her zaman iste",
          "disabled": "Devre dışı"
        },
        "setupMoved": {
          "open": "Bildirim Cihazlarını aç",
          "enabled": "{{count}} etkin",
          "enabled_one": "{{count}} etkin",
          "removed": "{{count}} kaldırıldı",
          "removed_one": "{{count}} kaldırıldı",
          "total": "{{count}} etkin hedef",
          "total_one": "{{count}} etkin hedef",
          "title": "Bildirim cihazı kurulumu taşındı",
          "help": "Gruplar, olay kuralları, yükseltme ilkeleri, Mesaj Düzenleyici şablonları ve bildirim geçmişi Bildirimler'de kalır.",
          "description": "Cihaz keşfi, teslimat tercihleri, test, onarım, Companion güvenliği ve kaldırma artık Cihazlar'da birlikte yönetiliyor."
        },
        "lockScreenPrivacy": {
          "full": "Tam içeriği göster",
          "title": "Kilit ekranı gizliliği",
          "hide_sensitive": "Hassas ayrıntıları gizle",
          "generic": "Genel bir alarm uyarısı göster",
          "hide_names": "Kullanıcı ve sensör adlarını gizle",
          "duress": "Zorlama bildirimleri her zaman gizli, genel bir uyarı kullanır ve asla eylem veya medya göstermez.",
          "companionNote": "Companion uygulamasında bu metin yalnızca kilit ekranı görünümünü değil tüm uyarıyı değiştirir ve gizli uyarıların düğmeleri veya görselleri olmaz. RUBISE'a geçmiş bir telefonun Companion kopyası da daha katı RUBISE ayarını izler.",
          "description": "Telefon kilidi açılmadan önce RUBISE uygulamasının neleri gösterebileceğini seçin. Yetkili bildirim gelen kutusu değişmez."
        },
        "alarmPresentation": {
          "title": "Tetiklenen alarm uyarısı",
          "description": "Bu cihazın tetiklenen bir alarmı veya SOS'u nasıl gösterdiği. Zorlama uyarıları her zaman gizli kalır.",
          "defaultsPanel": "Alarm panelleri tam ekran bir uyarı ve alarm sirenle başlar.",
          "defaultsPersonal": "Kişisel telefonlar normal bir bildirimle başlar.",
          "style": "Uyarı stili",
          "styles": {
            "notification": "Bildirim",
            "full_screen": "Tam ekran, kilit ekranının üzerinde"
          },
          "sound": "Ses",
          "sounds": {
            "default": "Bildirim ayarlarıyla aynı",
            "alarm": "Alarm sireni",
            "notification": "Bildirim sesi",
            "vibrate": "Yalnızca titreşim",
            "silent": "Sessiz"
          },
          "persistent": "İşlenene kadar tut",
          "repeatSound": "Açılana kadar sesi tekrarla",
          "reset": "Varsayılanları kullan"
        },
        "actionInput": {
          "title": "Alarm düğmeleri",
          "description": "Bu telefonun bir bildirimden Devre dışı bırak, Sireni sustur ve Yanlış alarm işlemlerini nasıl onayladığı. Alarm PIN'i, kilit ekranından bile yeterlidir.",
          "noScreenLock": "Bu telefonda ekran kilidi yok, bu yüzden siz bir tane ayarlayana kadar PIN tuş takımı kullanılır.",
          "methods": {
            "device_unlock": "Bu telefonun kilidini aç (PIN'siz)",
            "pin_keypad": "PIN tuş takımı açılır penceresi",
            "pin_reply": "PIN'i bildirimde yazın"
          }
        },
        "receives": {
          "title": "Bu cihazın aldıkları",
          "description": "Her telefonun sahibi bunları RUBISE uygulamasında değiştirebilir. Güvenlik uyarıları ve sizin her zaman açık olarak işaretlediğiniz uyarılar kapatılamaz.",
          "loadFailed": "Bu liste yüklenemedi. Yeniden deneyin.",
          "skipOwnActions": "Kendi eylemlerimi atla",
          "skipOwnActionsHelp": "Bu cihaz alarmı kendisi kurduğunda veya devre dışı bıraktığında bildirim göndermeyin. Alarmlar, SOS ve hatalar her zaman iletilir.",
          "reasons": {
            "groups": "{groups} kaynaklı",
            "direct": "Kuralda adı geçen",
            "sensorRules": "{rules} kurallarından",
            "safety": "Güvenlik için her zaman açık",
            "admin": "Her zaman açık (sizin ayarınız)",
            "opt_in": "Gruplarına gönderilmiyor; sahibi açabilir",
            "rule_off": "Kurallarda kapatıldı",
            "admins_only": "Bunu yalnızca yöneticiler açabilir",
            "not_offered": "Bu cihaza sunulmuyor"
          },
          "viaPerson": "{{name}} olarak"
        },
        "phoneSettings": {
          "title": "Bu telefon kendi bildirim ayarlarını uyguluyor",
          "upToDate": "Home Assistant ile güncel",
          "waiting": "Telefonun son değişiklikleri eşitlemesi bekleniyor"
        }
      },
      "groupTab": "Gruplar",
      "rules": "Kurallar",
      "reminder": "Hatırlatma",
      "enableNotifications": "Bildirimleri etkinleştir",
      "enableNotificationsHelp": "RUBISE Home Alarm'ın yapılandırılmış hedeflere bildirim göndermesine izin verir.",
      "noTargets": "Yapılandırılmış bildirim hedefi yok.",
      "silent": "Sessiz",
      "vibrate": "Titreşim",
      "sound": "Ses",
      "sameAsNotificationMode": "Bildirim moduyla aynı",
      "customEventMeta": "Özel olay: {{event}}",
      "notificationLanguage": "Bildirim dili",
      "delivery": "Teslimat",
      "deliveryHelp": "Bu hedef mobil bildirimler yerine özel olaylar gönderir.",
      "notificationMode": "Bildirim modu",
      "notificationModeHelp": "Bu cihazın bildirimleri nasıl aldığını denetler.",
      "escalation": "Yükseltme",
      "escalationHelp": "Alarm etkin kaldıkça bildirimleri tekrarlayın.",
      "repeatInterval": "Tekrar aralığı (saniye)",
      "maxRepeats": "En fazla tekrar",
      "maxRepeatsHelp": "0 = alarm artık etkin olmayana kadar tekrarla.",
      "escalationOverride": "Yükseltme modu",
      "virtualAllHelp": "Etkin tüm bildirim cihazlarını içeren sanal grup.",
      "builtInGroupHelp": "RUBISE Home Alarm tarafından yönetilen yerleşik grup.",
      "customGroupHelp": "Özel bildirim hedefi grubu.",
      "noDevices": "Cihaz yok.",
      "noEnabledDevices": "Etkin cihaz yok.",
      "customGroups": "Özel gruplar",
      "customGroupsHelp": "Kurallar için yeniden kullanılabilir bildirim grupları oluşturun.",
      "addGroup": "Grup ekle",
      "editGroup": "Grubu düzenle",
      "addNotificationGroup": "Bildirim grubu ekle",
      "groupName": "Grup adı",
      "groupNameRequired": "Grup adı gerekli.",
      "internalKey": "Dahili anahtar",
      "builtInFixedKey": "Bu yerleşik grup sabit bir anahtar kullanır.",
      "members": "Üyeler",
      "noTargetsConfigured": "Yapılandırılmış hedef yok.",
      "nobody": "Hiç kimse",
      "ruleHelp": "Her olay türünü hangi grupların veya cihazların alacağını seçin.",
      "disabled": "devre dışı",
      "enabled": "etkin",
      "notifyGroups": "Grupları bilgilendir",
      "stillTriggeredReminder": "Hâlâ tetiklenmiş etkinlik hatırlatması",
      "stillTriggeredReminderHelp": "Bekleme süresinden sonra, alarm tetiklenmiş kaldıkça bir hatırlatma gönderin. Etkinliğe bağlı hatırlatmalar için yeni sensör etkinliği gereksinimini koruyun veya zamanlayıcı hatırlatmaları için kapatın.",
      "requireNewSensorEvent": "Yeni sensör etkinliği iste",
      "requireNewSensorEventHelp": "Etkinleştirildiğinde hatırlatmalar yalnızca bekleme süresinden sonra yeni sensör etkinliği olduğunda gönderilir. Alarm tetiklenmiş kaldıkça zamanlayıcıya dayalı hatırlatmalar göndermek için bunu kapatın.",
      "useWatchdogDelay": "Tetikleme zaman aşımını bekleme olarak kullan",
      "useWatchdogDelayHelp": "Kurulu mod tetikleme zaman aşımını etkinlik hatırlatma bekleme süresi olarak kullanın.",
      "customDelay": "Etkinlik hatırlatma bekleme süresi (saniye)",
      "eventTypes": {
        "alarm_triggered": "Alarm tetiklendi",
        "alarm_armed": "Alarm kuruldu",
        "alarm_disarmed": "Alarm devre dışı bırakıldı",
        "failed_pin": "Başarısız PIN",
        "locked_out": "Hesap kilitlendi",
        "sensor_anomaly": "Sensör anomalisi",
        "sos_triggered": "SOS / zorlama",
        "entry_delay_started": "Giriş gecikmesi başladı",
        "alarm_still_triggered_reminder": "Alarm hâlâ tetiklenmiş (hatırlatma)",
        "sensor_offline": "Sensör çevrimdışı",
        "sensor_battery_low": "Sensör pili zayıf",
        "sensor_tamper": "Sensör kurcalandı",
        "sensor_alert": "Sensör uyarıları",
        "armed_with_open_sensors": "Açık sensörlerle kuruldu"
      },
      "groups": {
        "builtin": {
          "all": "Tüm cihazlar",
          "securityAdmin": "Güvenlik Yöneticisi"
        }
      },
      "notifyGroupsLabel": "Grupları bilgilendir",
      "modes": {
        "silent": "Sessiz",
        "vibrate": "Titreşim",
        "sound": "Ses"
      },
      "messageEditor": {
        "title": "Mesaj Düzenleyici",
        "description": "Bildirim başlıklarını ve mesajlarını özelleştirin. Şablonlar dile göre genel olarak veya belirli bir bildirim cihazı için geçersiz kılınabilir. Özel bir şablon geçersizse RUBISE güvenli varsayılanlara döner, böylece bildirimler asla engellenmez.",
        "enableCustomTemplates": "Özel mesaj şablonlarını etkinleştir",
        "enableCustomTemplatesHelp": "Devre dışıyken RUBISE her bildirim için yerleşik dil varsayılanlarını kullanır.",
        "language": {
          "label": "Dil",
          "devicesUsing": "{count} cihaz bu bildirim dilini kullanıyor.",
          "impact": "Kendi cihaz geçersiz kılması olmadıkça buradaki değişiklikler {count} cihazı etkiler."
        },
        "eventType": {
          "label": "Olay türü",
          "defaultDescription": "Bu bildirim olayının şablonu."
        },
        "editor": "Şablon",
        "titleField": "Başlık",
        "messageField": "Mesaj",
        "subtitleField": "Alt başlık",
        "imageField": "Bildirim görseli",
        "imageHelp": "/api/ veya /local/ ile başlayan isteğe bağlı Home Assistant yolu. RUBISE bir görseli oturum açmış hesapla doğrudan indirir; yönlendirmeler, desteklenmeyen türler ve 2 MB'tan büyük dosyalar reddedilir.",
        "imagePreview": "Görsel: {path}",
        "advancedActions": "İsteğe bağlı eylem etiketleri",
        "primaryAction": "Birincil eylem etiketi",
        "secondaryAction": "İkincil eylem etiketi",
        "actionLabelsHelp": "Eylem etiketleri desteklenen bildirim platformları için kaydedilir. Varsayılanları devralmak için boş bırakın.",
        "placeholders": {
          "title": "Kullanılabilir yer tutucular",
          "description": "Kopyalamak için bir yer tutucuya tıklayın. Yalnızca listelenen yer tutuculara izin verilir; bilinmeyen veya güvenli olmayan yer tutucular doğrulama sırasında reddedilir. Alıcı dostu metin için {mode_label}, {alarm_state_label} ve {severity_label} gibi çevrilmiş etiket yer tutucularını kullanın.",
          "translatedLabels": "Çevrilmiş etiketler",
          "translatedLabelsHelp": "Bunları seçilen bildirim dilinde alarm durumları, modlar, önem derecesi, sensör türleri, kaynaklar, eylemler, sonuçlar ve nedenler için kullanın.",
          "namesAndIds": "Adlar ve kimlikler",
          "namesAndIdsHelp": "Sensör, bölge, kullanıcı, olay, kural veya zamanlama ayrıntıları gibi olaydaki adlar ve tanımlayıcılar.",
          "timing": "Zamanlama",
          "timingHelp": "{duration_text} ve {remaining_text} gibi okunabilir zaman yer tutucuları seçilen bildirim diline yerelleştirilir.",
          "rawAdvanced": "Ham gelişmiş değerler",
          "rawAdvancedHelp": "Ham yer tutucular tanılama veya harici otomasyonlar için yararlı olabilir, ancak armed_home gibi saklanan kimlikleri gösterebilir.",
          "other": "Diğer yer tutucular",
          "otherHelp": "Bu bildirim olayının desteklediği ek güvenli değerler."
        },
        "preview": {
          "title": "Önizleme",
          "action": "Mesajı önizle",
          "ok": "Önizleme tamam",
          "invalid": "Geçersiz şablon"
        },
        "defaultPreview": "Dil varsayılanı",
        "customPreview": "Özel önizleme",
        "resetEvent": "Olayı sıfırla",
        "resetLanguage": "Dili sıfırla",
        "resetAll": "Tüm şablonları sıfırla",
        "sendTest": "Test gönder",
        "testTarget": "Test hedefi",
        "selectTarget": "Bir cihaz veya grup seçin",
        "testHelp": "Örnek olay verileriyle bir test bildirimi gönderir. Yönlendirme ve önem derecesi davranışı değişmez.",
        "testSent": "Test bildirimi gönderildi.",
        "saved": "Bildirim şablonu kaydedildi.",
        "futureReady": "Bu olay türü şablonlar için kullanılabilir, ancak geçerli hat tarafından henüz yayınlanmıyor olabilir.",
        "emergencyWarning": "SOS, Zorlama ve alarm tetiklendi mesajları acil durum mesajlarıdır. Bunları açık ve tanınabilir tutun.",
        "fallback": {
          "custom": "Özel şablon kullanılıyor",
          "languageDefault": "Dil varsayılanı kullanılıyor",
          "englishDefault": "İngilizce varsayılan kullanılıyor",
          "hardcoded": "Acil durum yedeği kullanılıyor"
        },
        "validation": {
          "empty_required": "Bu acil durum olayı için bu alan gereklidir",
          "unsupported_syntax": "Yalnızca basit {name} yer tutucuları desteklenir. Parantezlere, köşeli parantezlere, | ve ; karakterlerine izin verilmez.",
          "invalid_media_path": "Güvenli bir Home Assistant /api/ veya /local/ görsel yolu kullanın",
          "media_placeholders_not_supported": "Görsel yolları yer tutucu içeremez",
          "unknown_placeholder": "Bilinmeyen yer tutucu",
          "sensitive_placeholder": "Hassas yer tutuculara izin verilmez",
          "too_long": "Metin çok uzun",
          "missing_recommended_placeholder": "Önerilen yer tutucu eksik",
          "critical_terms_missing": "Acil durum şablonları acil durum türünü açıkça belirtmelidir",
          "target_required": "Bir test hedefi seçin",
          "save_failed": "Kaydetme başarısız oldu",
          "preview_failed": "Önizleme başarısız oldu",
          "test_failed": "Test başarısız oldu",
          "invalid": "Geçersiz şablon",
          "errorTitle": "Şablon hatası",
          "raw_duration_seconds": "Bu ham saniye kullanıyor. Daha doğal bir bildirim için {duration_text} veya {remaining_text} kullanın.",
          "raw_enum_placeholder": "Bu yer tutucu dahili bir değer ekler. Çevrilmiş bildirim metni için eşleşen *_label yer tutucusunu kullanın."
        },
        "importExport": "İçe / Dışa Aktar",
        "importExportHelp": "Yalnızca özel geçersiz kılmaları dışa aktarın. İçe aktarmalar, mevcut geçersiz kılmaların yerini almadan önce doğrulanır.",
        "exportTemplates": "Şablonları dışa aktar",
        "importTemplates": "Şablonları içe aktar",
        "importJson": "Şablon JSON'u",
        "importInvalidJson": "Şablon içe aktarma geçerli JSON olmalıdır.",
        "importFailed": "Şablon içe aktarma başarısız oldu.",
        "importSucceeded": "Şablon içe aktarma tamamlandı.",
        "loadFailed": "Bildirim şablonları yüklenemedi.",
        "updateFailed": "Bildirim şablonları güncellenemedi.",
        "resetFailed": "Bildirim şablonları sıfırlanamadı.",
        "exportFailed": "Şablon dışa aktarma başarısız oldu.",
        "scope": {
          "label": "Düzenleme kapsamı",
          "language": "Dil",
          "device": "Cihaz"
        },
        "device": {
          "label": "Cihaz",
          "fallback": "Cihaz dili: {language}. Yedek sırası: cihaz geçersiz kılması, dil geçersiz kılması, dil varsayılanı, ardından İngilizce varsayılan.",
          "inheritsLanguage": "Bu cihaz, bir cihaz geçersiz kılması kaydedene kadar şu anda özel {language} şablonunu devralıyor."
        },
        "titleTemplate": {
          "label": "Başlık şablonu"
        },
        "bodyTemplate": {
          "label": "Mesaj şablonu"
        },
        "resetDevice": "Cihazı sıfırla",
        "fallbackChain": "Cihaz geçersiz kılma -> dil geçersiz kılma -> dil varsayılanı -> İngilizce varsayılan -> acil durum yedeği",
        "statusHelp": "Seçilen şablon yedek zincirini otomatik olarak izler. Geçersiz özel metin teslimat sırasında yok sayılır.",
        "actions": {
          "save": "Geçersiz kılmayı kaydet",
          "reset": "Varsayılana sıfırla",
          "test": "Test bildirimi gönder",
          "import": "Şablonları içe aktar",
          "export": "Şablonları dışa aktar",
          "saveLanguageOverride": "Dil geçersiz kılmasını kaydet",
          "saveDeviceOverride": "Cihaz geçersiz kılmasını kaydet",
          "resetThisEvent": "Bu olayı sıfırla",
          "resetSelectedLanguage": "Seçilen dili sıfırla",
          "resetSelectedDevice": "Seçilen cihazı sıfırla",
          "resetAllCustomTemplates": "Tüm özel şablonları sıfırla"
        },
        "status": {
          "usingDefault": "Varsayılan kullanılıyor",
          "languageOverride": "Özel dil geçersiz kılması etkin",
          "deviceOverride": "Özel cihaz geçersiz kılması etkin",
          "deviceAndLanguageOverride": "Cihaz geçersiz kılması etkin; dil geçersiz kılması da var",
          "inheritsLanguageOverride": "Dil geçersiz kılması devralınıyor",
          "invalidIgnored": "Geçersiz geçersiz kılma yok sayıldı",
          "unsavedChanges": "Kaydedilmemiş değişiklikler",
          "languageOverrideActive": "Özel dil geçersiz kılması etkin",
          "deviceOverrideActive": "Özel cihaz geçersiz kılması etkin",
          "languageOverrideAvailable": "Dil geçersiz kılması mevcut"
        },
        "errors": {
          "unknownPlaceholder": "Bilinmeyen yer tutucu",
          "noDevices": "Henüz yapılandırılmış bildirim cihazı yok. Cihaza özgü mesaj geçersiz kılmaları oluşturmadan önce bir bildirim cihazı ekleyin.",
          "saveFailed": "Kaydetme başarısız oldu",
          "previewFailed": "Önizleme başarısız oldu"
        },
        "confirmReset": {
          "title": "Bildirim şablonu sıfırlansın mı?",
          "body": "Bu geçersiz kılma devralınan varsayılana sıfırlansın mı? Teslimat yedek zincirini kullanmaya devam edecek.",
          "allBody": "Tüm özel bildirim şablonları sıfırlansın mı? Yerleşik dil varsayılanları korunur."
        },
        "mode": {
          "languageTemplates": "Dil şablonları",
          "deviceTemplates": "Cihaz şablonları"
        },
        "languageList": {
          "title": "Dil şablonları",
          "deviceCount": "{count} cihaz",
          "customCount": "{count} özel şablon",
          "usingDefaults": "Varsayılanlar kullanılıyor"
        },
        "deviceList": {
          "title": "Cihaz şablonları",
          "customCount": "{count} cihaz geçersiz kılması",
          "usingInherited": "Dil/varsayılan şablonlar kullanılıyor"
        },
        "inheritedPreview": "Devralınan yedek",
        "devicePreview": "Cihaz özel önizlemesi",
        "resetOptions": "Sıfırlama seçenekleri",
        "resetOptionsHelp": "Sıfırlama eylemleri yalnızca özel geçersiz kılmaları kaldırır. Yerleşik varsayılanlar ve denetime uygun yedek davranışı kullanılabilir kalır.",
        "fallbackOrder": {
          "title": "Yedek sırası",
          "view": "Yedek sırasını görüntüle",
          "deviceOverride": "Cihaz geçersiz kılma",
          "languageOverride": "Dil geçersiz kılma",
          "languageDefault": "Dil varsayılanı",
          "englishDefault": "İngilizce varsayılan",
          "emergencyFallback": "Acil durum yedeği"
        },
        "warnings": {
          "title": "Şablon uyarısı",
          "saveAnyway": "Yine de kaydet",
          "ignoreForTemplate": "Bu şablon için yok say",
          "insertPlaceholder": "{placeholder} ekle",
          "missingPlaceholder": {
            "title": "Önerilen yer tutucu eksik: {placeholder}",
            "description": "Bu yer tutucu, RUBISE'ın çevrilmiş alarm durumunu veya olay değerini ekler; örneğin Tetiklendi, Evde kurulu veya Devre dışı. Alıcıların bildirime neyin yol açtığını anlamasına yardımcı olabilir, ancak özel ifadeniz daha açıksa atlayabilirsiniz."
          },
          "emergencyClarity": {
            "title": "Acil durum açıklık uyarısı",
            "description": "Bu bildirim SOS, zorlama, panik veya acil durumlar için kullanılır. Acil durum türünü alıcıya açıkça belirtin. Bu dilde {incident_type}, {source}, {time} veya kendi açık ifadenizi kullanabilirsiniz."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} çevrilmiş metni değil, saklanan değeri gösterir",
            "description": "Bu, armed_home gibi dahili değeri ekler. Alıcıların metni kendi bildirim dillerinde görmesini istiyorsanız {replacement} kullanın."
          }
        },
        "stateLabels": {
          "title": "Durum etiketleri",
          "description": "{alarm_state_label}, {mode_label} ve {severity_label}, seçilen bildirim dili için RUBISE'ın çevrilmiş etiketlerini kullanır. {mode} gibi ham yer tutucular gelişmiş veya tanılama şablonları için kullanılabilir kalır.",
          "triggered": "Tetiklendi",
          "armedHome": "Evde kurulu",
          "armedAway": "Dışarıda kurulu",
          "disarmed": "Devre dışı",
          "pending": "Beklemede",
          "sosTriggered": "SOS / Zorlama tetiklendi",
          "sosCleared": "SOS / Zorlama çözüldü"
        },
        "unsaved": {
          "title": "Kaydedilmemiş şablon değişiklikleri",
          "body": "Kaydedilmemiş şablon değişiklikleriniz var. Bunları kaydedin, atın veya düzenlemeye devam etmek için iptal edin.",
          "save": "Kaydet",
          "discard": "At",
          "cancel": "İptal"
        },
        "actionLabels": {
          "acknowledge": "Kabul et",
          "arm": "Kur",
          "arm_now": "Şimdi kur",
          "clear": "Çöz",
          "clear_with_pin": "PIN ile çöz",
          "disarm": "Devre dışı bırak",
          "disarm_with_pin": "PIN ile devre dışı bırak",
          "false_alarm": "Yanlış alarm",
          "false_alarm_with_pin": "Yanlış alarm (PIN)",
          "open": "Aç eylemi",
          "open_rubise": "RUBISE'ı aç",
          "silence": "Sustur eylemi",
          "silence_siren": "Sireni sustur",
          "silence_siren_with_pin": "Sireni sustur (PIN)"
        },
        "delivery": {
          "title": "Teslimat davranışı",
          "description": "Bu olayın nasıl teslim edileceğini seçin. Bu, mesaj metnini değil; sessiz, titreşim, ses ve ses düzeyi geçersiz kılma davranışını denetler.",
          "resolved": "Çözümlenen teslimat: {source} kaynağından {behavior}.",
          "preview": "Teslimat: {source} kaynağından {behavior}.",
          "guideTitle": "Teslimat davranışı kılavuzu",
          "guide": "Olay varsayılanı, seçilen bildirim türü için RUBISE'ın önerilen davranışını korur. Cihaz varsayılanı, her hedef cihazın varsayılan Sessiz, Titreşim veya Ses modunu kullanır. Önem derecesi seçenekleri o cihazın önem derecesi davranış tablosunu kullanır ve cihaz izin veriyorsa ses düzeyi geçersiz kılmayı kullanabilir.",
          "options": {
            "inherit": "Olay varsayılanını kullan",
            "device_default": "Cihaz varsayılan modunu kullan",
            "info": "Bilgi",
            "warning": "Dikkat",
            "critical": "Kritik",
            "emergency": "Acil durum",
            "rule_severity": "Kural önem derecesini kullan"
          },
          "optionDescriptions": {
            "inherit": "Bu olay türü için RUBISE'ın varsayılan teslimat davranışını kullanın.",
            "device_default": "Her hedef cihazın varsayılan bildirim modunu kullanın. Bu normal alarm yaşam döngüsü yoludur.",
            "info": "Her cihazın Bilgi önem derecesi davranışını kullanarak Bilgi olarak teslim edin.",
            "warning": "Her cihazın Dikkat önem derecesi davranışını kullanarak Dikkat olarak teslim edin.",
            "critical": "Her cihazın Kritik önem derecesi davranışını kullanarak Kritik olarak teslim edin.",
            "emergency": "Her cihazın Acil durum önem derecesi davranışını kullanarak Acil durum olarak teslim edin.",
            "rule_severity": "Sensör Uyarısı kuralının veya olay bağlamının taşıdığı önem derecesini kullanın."
          },
          "sources": {
            "runtime_override": "önizleme geçersiz kılma",
            "device_override": "cihaz geçersiz kılma",
            "language_override": "dil geçersiz kılma",
            "event_default": "olay varsayılanı",
            "safe_fallback": "güvenli yedek"
          },
          "testResult": "Son test {source} kaynağından {behavior} kullandı. Etkin mod: {mode}. Ses düzeyi geçersiz kılma: {override}.",
          "ruleSeverityUnavailable": "Kural önem derecesi yalnızca Sensör Uyarıları gibi bir kural veya olay önem derecesi taşıyan bildirim türleri için gösterilir.",
          "recommendations": {
            "general": "Bu olay bilinçli bir teslimat geçersiz kılması gerektirmedikçe olay varsayılanını kullanın.",
            "alarm": "Alarm yaşam döngüsü olayları için önerilen: Cihaz varsayılan modunu kullan, böylece alarmla ilgili bildirimler her cihazın varsayılan bildirim modunu izler.",
            "sos": "SOS / Zorlama olayları için önerilen: Acil durum önem derecesi; yalnızca sessiz zorlama ilkesi teslimatı bilerek sessiz tutuyorsa farklı olur.",
            "sensorAlert": "Sensör Uyarıları için önerilen: Kural önem derecesini kullan, böylece her uyarı kuralı bildirimin bilgi, dikkat, kritik veya acil durum olup olmadığına karar verir."
          },
          "selected": "Seçilen: {behavior}",
          "useEventDefaultWithValue": "Olay varsayılanını kullan · {behavior}",
          "useInheritedWithValue": "Devralınan davranışı kullan · {source} kaynağından {behavior}",
          "fromSource": "{source} kaynağından {behavior}",
          "effective": "Etkin: {behavior}",
          "sourceLabel": "Kaynak: {source}",
          "behavior": {
            "inherit": "Devralınan davranış",
            "device_default": "Cihaz varsayılan modu",
            "info": "Bilgi",
            "warning": "Dikkat",
            "critical": "Kritik",
            "emergency": "Acil durum",
            "rule_severity": "Kural önem derecesi"
          },
          "source": {
            "runtime_override": "Önizleme geçersiz kılma",
            "device_override": "Cihaz geçersiz kılma",
            "language_override": "Dil geçersiz kılma",
            "event_default": "Olay varsayılanı",
            "rule_severity": "Sensör Uyarısı kuralı",
            "safe_fallback": "Güvenli yedek",
            "invalid_fallback": "Geçersiz yedek",
            "languageOverrideNamed": "{language} dil geçersiz kılma",
            "deviceOverrideNamed": "{device} cihaz geçersiz kılma"
          },
          "receipts": {
            "title": "Companion alındı onayı",
            "description": "Home Assistant Companion App'ten bu bildirimin mobil cihaza ulaştığını doğrulamasını isteyin. Desteklenmeyen hedefler yine yalnızca Home Assistant tarafından kabul edildi olarak görünür.",
            "inherit": "Cihaz ve geçmiş ayarlarını kullan",
            "request": "Alındı onayı iste",
            "disabled": "Alındı isteme"
          },
          "modeSeverityInheritance": "Alarm Tetiklendi ve Hâlâ Tetiklenmiş Hatırlatma için Devral, olay başladığında yakalanan kurulu mod önem derecesini kullanır. Açık bir Mesaj Düzenleyici seçimi önceliklidir; Cihaz varsayılanını açıkça seçmek mod önem derecesini atlar."
        },
        "testFailed": "Test bildirimi gönderilemedi.",
        "rubise": {
          "deviceDeliveryNote": "Bu telefon RUBISE uygulamasını kullanır. Başlık, metin ve düğme etiketleri yazdığınız gibi gösterilir. Önem düzeyi yalnızca kritik ile acil durum arasında seçim yapar; ses, titreşim ve ses düzeyi geçersiz kılma yalnızca Companion uygulaması olan telefonlar için geçerlidir.",
          "companionBehavior": "Seçilen davranışı izler: ses, titreşim, bildirim kanalı ve cihazın izin verdiği yerde ses düzeyi geçersiz kılma.",
          "appBehavior": "Başlığınızı, metninizi ve düğmelerinizi gösterir. Alarm, SOS ve zorlama bildirimleri her zaman alarm kanalını kullanır, önem düzeyi kritik ile acil durum arasında seçim yapar ve zorlama sessiz kalır. Telefonun kendi bildirim ayarları bildirimleri daha az dikkat çekici yapabilir.",
          "lengthHint": "Bulut üzerinden gönderimde, RUBISE uygulaması olan telefonlar en fazla 128 bayt başlık ve 512 bayt metin gösterir.",
          "actionLengthHint": "Bulut üzerinden gönderimde, RUBISE uygulaması olan telefonlar düğme etiketi başına en fazla 40 karakter gösterir.",
          "titleCut": "Bu başlık 128 bayttan uzun; bulut üzerinden gönderimde kısaltılacak.",
          "bodyCut": "Bu metin 512 bayttan uzun; bulut üzerinden gönderimde kısaltılacak.",
          "speechNote": "İsim söylememesi gereken sesli bildirimler, metninizi yalnızca kişi, sensör veya bölge yer tutucusu içermiyorsa kullanır. Aksi halde varsayılan ifadeyi kullanırlar.",
          "lockScreenNote": "Bir telefon kilit ekranında bildirim ayrıntılarını gizliyorsa RUBISE uygulaması orada bu ileti yerine kendi genel metnini gösterir.",
          "previewTitle": "RUBISE uygulaması önizlemesi: {{device}}",
          "previewSeverity": "Şu şekilde gösterilir: {{severity}}",
          "severity": {
            "emergency": "Acil durum (alarm kanalı)",
            "critical": "Kritik (alarm kanalı)",
            "high": "Yüksek öncelik",
            "app_default": "Uygulama varsayılanı"
          }
        },
        "textFallback": "Kendi metni yoksa bu olay, \"{{event}}\" için yazdığınız metni kullanır."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm tetiklendi",
        "alarmDisarmed": "Alarm devre dışı bırakıldı",
        "alarmArmed": "Alarm kuruldu",
        "alarmArmedHome": "Evde kur",
        "alarmArmedAway": "Dışarıda kur",
        "alarmArmedNight": "Gece kur",
        "alarmArmedVacation": "Tatil kur",
        "alarmArmedCustomBypass": "Özel atlama kur",
        "alarmPending": "Alarm beklemede",
        "entryDelay": "Giriş gecikmesi",
        "exitDelay": "Çıkış gecikmesi",
        "invalidPin": "Geçersiz PIN",
        "failedPin": "Başarısız PIN",
        "pinLockout": "PIN kilitleme",
        "lockedOut": "Sistem kilitleme",
        "sensorAlert": "Sensör uyarısı",
        "zoneAlert": "Bölge uyarısı",
        "sosIncidentCreated": "SOS olayı oluşturuldu",
        "sosIncidentCleared": "SOS olayı çözüldü",
        "duressIncidentCreated": "Zorlama olayı oluşturuldu",
        "duressIncidentCleared": "Zorlama olayı çözüldü",
        "sosTriggered": "SOS / Zorlama tetiklendi",
        "reminderAlarmActive": "Alarm hâlâ etkin hatırlatması",
        "alarmStillActive": "Alarm hâlâ etkin",
        "reminderSensorOpen": "Sensör hâlâ açık hatırlatması",
        "sensorAnomaly": "Sensör anomalisi",
        "rfBridgeSensorEvent": "RF Bridge sensör olayı",
        "rfBridgeWarning": "RF Bridge uyarısı",
        "esphomePanelCommandResult": "ESPHome panel komut sonucu",
        "vacationScheduleRun": "Tatil zamanlaması çalıştı",
        "alarmSchedulerRun": "Alarm zamanlayıcı çalıştı",
        "actionScheduleRun": "Eylem zamanlaması çalıştı",
        "alarmEscalation": "Alarm yükseltmesi",
        "sosEscalation": "SOS yükseltmesi",
        "duressEscalation": "Zorlama yükseltmesi",
        "alarmTriggeredActionable": "Eylemlerle alarm tetiklendi",
        "sosIncidentCreatedActionable": "Eylemlerle SOS olayı oluşturuldu",
        "duressIncidentCreatedActionable": "Eylemlerle zorlama olayı oluşturuldu",
        "notificationActionResult": "Bildirim eylemi sonucu",
        "alarmActionDisarmAccepted": "Alarm devre dışı bırakma kabul edildi",
        "alarmActionDisarmRejected": "Alarm devre dışı bırakma reddedildi",
        "sosActionClearAccepted": "SOS çözme kabul edildi",
        "sosActionClearRejected": "SOS çözme reddedildi",
        "sosActionAcknowledgeAccepted": "SOS kabul etme kabul edildi",
        "sosActionAcknowledgeRejected": "SOS kabul etme reddedildi",
        "notificationActionExpired": "Bildirim eyleminin süresi doldu",
        "notificationActionNoLongerApplies": "Bildirim eylemi artık geçerli değil",
        "alarmStillTriggeredReminder": "Alarm hâlâ tetiklenmiş hatırlatması",
        "alarmStillTriggeredReminderActionable": "Eylemlerle alarm hâlâ tetiklenmiş hatırlatması",
        "sosStillActiveReminder": "SOS hâlâ etkin hatırlatması",
        "sosStillActiveReminderActionable": "Eylemlerle SOS hâlâ etkin hatırlatması",
        "duressStillActiveReminder": "Zorlama hâlâ etkin hatırlatması",
        "duressStillActiveReminderActionable": "Eylemlerle zorlama hâlâ etkin hatırlatması",
        "entryDelayStarted": "Giriş gecikmesi başladı",
        "entryDelayStartedActionable": "Eylemlerle giriş gecikmesi başladı",
        "entryDelayActionDisarmAccepted": "Giriş gecikmesi devre dışı bırakma kabul edildi",
        "entryDelayActionDisarmRejected": "Giriş gecikmesi devre dışı bırakma reddedildi",
        "phoneDepartureQuickArmPrompt": "Telefon ayrılışı Hızlı Kurma istemi",
        "smartArmConfirmation": "Akıllı Kurma onayı",
        "phoneDepartureArmSuccess": "Telefon ayrılışıyla kurma başarılı",
        "phoneDepartureArmBlocked": "Telefon ayrılışıyla kurma engellendi",
        "phoneDepartureArmFailed": "Telefon ayrılışıyla kurma başarısız",
        "phoneDepartureArmSkipped": "Telefon ayrılışıyla kurma atlandı",
        "armRequestAlreadyArmed": "Kurma isteği zaten kurulu",
        "sensorTamper": "Sensör kurcalama",
        "sensorOffline": "Sensör çevrimdışı",
        "sensorBatteryLow": "Sensör pili zayıf",
        "alarmActionSilenceAccepted": "Siren susturma kabul edildi",
        "alarmActionSilenceRejected": "Siren susturma reddedildi",
        "armedWithOpenSensors": "Açık sensörlerle kuruldu",
        "userAbsenceStarted": "Yokluk başladı",
        "userAbsenceEnded": "Yokluk bitti",
        "tagUsed": "Etiket kullanıldı"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Alarm tetiklenmiş duruma geçtiğinde gönderilir.",
        "alarm_disarmed": "Alarm devre dışı bırakıldığında gönderilir.",
        "alarm_armed": "Alarm kurulduğunda gönderilir.",
        "alarm_armed_home": "Evde modu kurulduğunda gönderilir.",
        "alarm_armed_away": "Dışarıda modu kurulduğunda gönderilir.",
        "alarm_armed_night": "Gece modu kurulduğunda gönderilir.",
        "alarm_armed_vacation": "Tatil modu kurulduğunda gönderilir.",
        "alarm_armed_custom_bypass": "Özel Atlama modu kurulduğunda gönderilir.",
        "alarm_pending": "Giriş veya çıkış gecikmesi sırasında gönderilir.",
        "entry_delay": "Giriş gecikmesi başladığında gönderilir.",
        "exit_delay": "Çıkış gecikmesi başladığında gönderilir.",
        "invalid_pin": "Geçersiz bir PIN girildiğinde gönderilir.",
        "failed_pin": "Bir PIN denemesi başarısız olduğunda gönderilir.",
        "pin_lockout": "PIN kilitleme etkin olduğunda gönderilir.",
        "locked_out": "Sistem kilitlendiğinde gönderilir.",
        "sensor_alert": "Bir Sensör Uyarısı kuralı tetiklendiğinde gönderilir.",
        "zone_alert": "Bir Bölge Uyarısı kuralı tetiklendiğinde gönderilir.",
        "sos_incident_created": "Bir SOS acil durum olayı oluşturulduğunda gönderilir.",
        "sos_incident_cleared": "Bir SOS olayı çözüldüğünde gönderilir.",
        "duress_incident_created": "Bir zorlama PIN'i veya zorlama kaynağı kullanıldığında gönderilir.",
        "duress_incident_cleared": "Bir zorlama olayı çözüldüğünde gönderilir.",
        "sos_triggered": "SOS veya zorlama tetiklendiğinde gönderilir.",
        "reminder_alarm_active": "Alarm hâlâ etkinken ve hatırlatmalar etkinse gönderilir.",
        "alarm_still_active": "Alarm etkin kaldıkça gönderilir.",
        "reminder_sensor_open": "İzlenen bir sensör açık kaldığında gönderilir.",
        "sensor_anomaly": "RUBISE bir sensör anomalisi bildirdiğinde gönderilir.",
        "rf_bridge_sensor_event": "RF Bridge sensör etkinliği bildirimleri için gönderilir.",
        "rf_bridge_warning": "RF Bridge uyarı bildirimleri için gönderilir.",
        "esphome_panel_command_result": "Bir ESPHome panel komutu sonuç bildirdiğinde gönderilir.",
        "vacation_schedule_run": "Bir tatil zamanlaması çalıştığında gönderilir.",
        "alarm_scheduler_run": "Bir alarm zamanlaması çalıştığında gönderilir.",
        "action_schedule_run": "Bir eylem zamanlaması çalıştığında gönderilir.",
        "alarm_escalation": "Alarm tetiklenmiş kaldıktan sonra alarm yükseltmesi devreye girdiğinde gönderilir.",
        "sos_escalation": "Bir olay etkin kaldıktan sonra SOS yükseltmesi devreye girdiğinde gönderilir.",
        "duress_escalation": "Bir zorlama olayı etkin kaldıktan sonra zorlama yükseltmesi devreye girdiğinde gönderilir.",
        "alarm_triggered_actionable": "Alarm tetiklenmiş duruma geçtiğinde ve eylemli düğmeler etkinse gönderilir.",
        "sos_incident_created_actionable": "Bir SOS acil durum olayı oluşturulduğunda ve eylemli düğmeler etkinse gönderilir.",
        "duress_incident_created_actionable": "Bir zorlama olayı oluşturulduğunda ve eylemli düğmeler etkinse gönderilir.",
        "notification_action_result": "Bir bildirim eylemi kabul edildikten veya reddedildikten sonra gönderilir.",
        "alarm_action_disarm_accepted": "Bildirimden devre dışı bırakma başarılı olduğunda eylemi yapan cihaza gönderilir.",
        "alarm_action_disarm_rejected": "Bildirimden devre dışı bırakma reddedildiğinde eylemi yapan cihaza gönderilir.",
        "sos_action_clear_accepted": "SOS çözme başarılı olduğunda eylemi yapan cihaza gönderilir.",
        "sos_action_clear_rejected": "SOS çözme reddedildiğinde eylemi yapan cihaza gönderilir.",
        "sos_action_acknowledge_accepted": "SOS kabul etme başarılı olduğunda eylemi yapan cihaza gönderilir.",
        "sos_action_acknowledge_rejected": "SOS kabul etme reddedildiğinde eylemi yapan cihaza gönderilir.",
        "notification_action_expired": "PIN'siz bir bildirim eyleminin süresi dolduğunda gönderilir.",
        "notification_action_no_longer_applies": "Bir bildirim eylemi artık geçerli alarm veya olay durumuyla eşleşmediğinde gönderilir.",
        "alarm_still_triggered_reminder": "Alarm tetiklenmiş kaldığında ve hatırlatma bildirimleri etkinse gönderilir.",
        "alarm_still_triggered_reminder_actionable": "Alarm tetiklenmiş kaldığında ve hatırlatma bildirimleri eylem düğmeleri içeriyorsa gönderilir.",
        "sos_still_active_reminder": "Bir SOS olayı etkin kaldığında ve hatırlatma bildirimleri etkinse gönderilir.",
        "sos_still_active_reminder_actionable": "Bir SOS olayı etkin kaldığında ve hatırlatma bildirimleri eylem düğmeleri içeriyorsa gönderilir.",
        "duress_still_active_reminder": "Bir zorlama olayı etkin kaldığında ve hatırlatma bildirimleri etkinse gönderilir.",
        "duress_still_active_reminder_actionable": "Bir zorlama olayı etkin kaldığında ve hatırlatma bildirimleri eylem düğmeleri içeriyorsa gönderilir.",
        "entry_delay_started": "Korumalı bir sensör, alarm tam olarak tetiklenmeden önce giriş gecikmesini başlattığında gönderilir.",
        "entry_delay_started_actionable": "Giriş gecikmesi başladığında ve eylemli düğmeler etkinse gönderilir.",
        "entry_delay_action_disarm_accepted": "Giriş gecikmesi devre dışı bırakma başarılı olduğunda eylemi yapan cihaza gönderilir.",
        "entry_delay_action_disarm_rejected": "Giriş gecikmesi devre dışı bırakma reddedildiğinde eylemi yapan cihaza gönderilir.",
        "phone_departure_quick_arm_prompt": "Bir profil Hızlı Kurma onayı istediğinde yapılandırılmış ayrılış cihazına gönderilir.",
        "smart_arm_confirmation": "Bir Akıllı Kurma tetikleyicisi onay istediğinde kurma yapabilen telefonlara gönderilir.",
        "phone_departure_arm_success": "Bir telefon ayrılışıyla kurma isteği başarılı olduğunda gönderilir.",
        "phone_departure_arm_blocked": "Bir telefon ayrılışıyla kurma isteği engellendiğinde gönderilir; örneğin alarm zaten kuruluysa.",
        "phone_departure_arm_failed": "Bir telefon ayrılışıyla kurma isteği normal doğrulamadan geçemediğinde gönderilir.",
        "phone_departure_arm_skipped": "Bir telefon ayrılışı profili kurmayı veya istemi bilerek atladığında gönderilir.",
        "arm_request_already_armed": "Alarm zaten kurulu olduğu için bir kurma isteği reddedildiğinde gönderilir.",
        "sensor_tamper": "Bir MQTT sensörü kurcalama bildirdiğinde gönderilir.",
        "sensor_battery_low": "Bir MQTT sensörü pilinin zayıf olduğunu bildirdiğinde gönderilir.",
        "sensor_offline": "Bir MQTT sensörü çevrimdışı olduğunu bildirdiğinde veya denetim süresinden uzun süre mesaj göndermeyi bıraktığında gönderilir.",
        "alarm_action_silence_accepted": "Bildirimden sireni susturma başarılı olduğunda eylemi yapan cihaza gönderilir.",
        "alarm_action_silence_rejected": "Bildirimden sireni susturma başarısız olduğunda eylemi yapan cihaza gönderilir.",
        "armed_with_open_sensors": "Bir kapı, pencere veya kontak hâlâ açıkken alarm kurulduğunda gönderilir.",
        "user_absence_started": "Yok olan kişinin kendi telefonlarına, yokluğu başladığında veya bitiş saati değiştiğinde gönderilir. Until-text yer tutucusu “kadar” artı bitiş saatini veya “biri yokluğunuzu bitirene kadar” ifadesini okur.",
        "user_absence_ended": "Kişinin yokluğu bittiğinde veya süresi dolduğunda kişinin kendi telefonlarına gönderilir.",
        "tag_used": "Yöneticilere haber verecek şekilde ayarlanmış bir etiket kullanıldığında yöneticilere gönderilir."
      },
      "actionable": {
        "title": "Eylemli",
        "description": "Alarm ve SOS/Zorlama olayları için isteğe bağlı mobil bildirim düğmeleri ekleyin. Bu devre dışıyken mevcut bildirimler değişmez.",
        "defaultOff": "Varsayılan olarak devre dışı. Bunu yalnızca güvenilir mobil uygulama cihazları için etkinleştirin. PIN korumalı eylemler geçerli kalır ve dokunulduğunda geçerli alarm veya SOS durumuna göre denetlenir.",
        "enable": "Eylemli bildirimleri etkinleştir",
        "enableHelp": "RUBISE'ın seçilen mobil bildirimlere güvenli eylem düğmeleri eklemesine izin verir.",
        "openUri": "RUBISE URI'sini aç",
        "openUriHelp": "RUBISE'ı aç eyleminin kullandığı URI; örneğin /lovelace veya bir pano yolu.",
        "openRubise": "RUBISE'ı aç eylemini göster",
        "requireUnlock": "Destekleniyorsa cihaz kilidi açmayı iste",
        "expiration": "En fazla eylem yaşı (saniye)",
        "expirationHelp": "Zaman sınırı olmaması için 0, veya 60 ile 604800 saniye arası bir değer kullanın. Düğme tek kullanımlık kalır ve yalnızca aynı olay, alarm durumu, cihaz ataması ve kullanıcı izni hâlâ geçerliyken çalışır.",
        "display": {
          "title": "Eylemli bildirim görünümü",
          "description": "Eylemli alarm ve SOS bildirimlerinin mobil cihazlarda nasıl göründüğünü denetler. Değiştirme modları yalnızca görünür bildirimi etkiler; eski PIN korumalı eylemleri iptal etmez.",
          "mode": "Eylemli bildirim görüntüleme modu",
          "compatibility": "Uyumluluk modu",
          "compatibilityDescription": "Mevcut bildirim davranışını koruyun. En iyi uyumluluk ve mevcut sistemler için varsayılan.",
          "replace_per_incident": "Olay başına değiştir",
          "replace_per_incidentDescription": "Alarm veya SOS olayı başına görünür tek bir eylemli bildirim kullanın. Giriş gecikmesi, tetiklenme, hatırlatma ve yükseltme güncellemeleri, desteklenen mobil uygulamalarda önceki olay bildiriminin yerini alır.",
          "clear_then_replace": "Önce temizle, sonra değiştir",
          "clear_then_replaceDescription": "Güncellenmiş bildirimi göndermeden önce önceki görünür olay bildirimini temizleyin. Yalnızca Olay başına değiştir Android cihazınızda güvenilir değilse kullanın.",
          "warning": "Bu yalnızca bildirimin sunumunu etkiler. Eski bildirimlerdeki PIN korumalı eylemler yine geçerli bir PIN gerektirir ve geçerli alarm veya SOS durumuna göre değerlendirilir."
        },
        "alarm": {
          "title": "Alarm tetiklendi eylemleri",
          "description": "Alarm tetiklendi bildirimlerine güvenli eylemler ekler. Devre dışı bırakma her zaman PIN ister ve normal alarm hattından geçer.",
          "enable": "Alarm eylemlerini etkinleştir",
          "enableHelp": "Alarm tetiklendi bildirimlerine eylemler ekleyin.",
          "disarmWithPin": "PIN ile devre dışı bırakmayı göster",
          "pinSafety": "Bildirimden devre dışı bırakma, PIN doğrulamasını veya kilitlemeyi asla atlamaz. PIN korumalı eylemler eski bildirimlerden kullanılabilir kalır, ancak her zaman geçerli alarm durumuna göre çalışır.",
          "reminderActions": "Alarm hatırlatmalarında eylemleri göster",
          "silenceSiren": "Sireni sustur (alarm tetiklenmiş kalır; her RUBISE paneli susar ve otomasyonlar bir olay alır)",
          "falseAlarm": "Yanlış alarm olarak işaretle (devre dışı bırakır ve olayı yanlış alarm olarak kaydeder)"
        },
        "sos": {
          "title": "SOS / Zorlama eylemleri",
          "description": "SOS/Zorlama bildirimlerine kabul et, çöz ve aç eylemleri ekler. Çözme yapılandırılmış ilkeyle korunmaya devam eder.",
          "enable": "SOS / Zorlama eylemlerini etkinleştir",
          "enableHelp": "SOS/Zorlama olay bildirimlerine eylemler ekleyin.",
          "acknowledge": "Kabul et eylemini göster",
          "acknowledgePolicy": "Kabul etme ilkesi",
          "acknowledgePolicyHelp": "Bir bildirimden kabul etmenin yönetici PIN'i gerektirip gerektirmediğini seçin.",
          "clear": "Çöz eylemini göster",
          "clearPolicy": "Çözme ilkesi",
          "clearPolicyHelp": "Bir bildirimin etkin bir olayı nasıl çözebileceğini seçin.",
          "trustedDevices": "Güvenilen çözme cihazları",
          "trustedDevicesHelp": "Yalnızca seçilen mobil cihazlar yönetici PIN'i olmadan çözebilir. Bunu seyrek kullanın.",
          "noMobileDevices": "Yapılandırılmış mobil uygulama bildirim cihazı yok.",
          "safety": "Sessiz zorlama normal yüzeylerde sakin kalır. Yönetici PIN'li SOS eylemleri kalıcıdır ve geçerli olaya uygulanır; güvenilen PIN'siz eylemler özgün olaylarıyla sınırlı kalır.",
          "reminderActions": "SOS / Zorlama hatırlatmalarında eylemleri göster"
        },
        "policies": {
          "no_pin": "PIN yok",
          "admin_pin": "Yönetici PIN'i gerekli",
          "trusted_device_no_pin": "Güvenilir cihaz, PIN yok",
          "disabled": "Devre dışı"
        },
        "confirmations": {
          "title": "Eylem sonucu onayları",
          "description": "Bir bildirim eylemi işlendikten sonra RUBISE, dokunan cihaza elinden geleni yaparak bir onay gönderebilir.",
          "enable": "Eylem sonucu onaylarını etkinleştir",
          "enableHelp": "Onaylar yalnızca eylemi yapan cihaza gönderilir ve girilen PIN metnini asla içermez.",
          "accepted": "Kabul edildi onaylarını gönder",
          "rejected": "Reddedildi onaylarını gönder",
          "expired": "Süresi dolan veya artık geçerli olmayan onayları gönder",
          "silentDuressStyle": "Sessiz zorlama onay stili",
          "silentDuressStyleHelp": "Sessiz bir zorlama eylemi başarılı olduğunda ne kadar ayrıntı gönderileceğini seçin.",
          "bestEffort": "Onay teslimatı elinden geleni yapma esaslıdır. Onay bildirimi başarısız olsa bile tamamlanmış bir eylemi asla geri almaz.",
          "styles": {
            "none": "Onay yok",
            "generic": "Genel onay",
            "full": "Tam acil durum ayrıntısı"
          }
        },
        "entryDelay": {
          "title": "Giriş gecikmesi eylemleri",
          "description": "Alarm öncesi giriş gecikmesi uyarılarına güvenli eylemler ekler. Bunlar alarm tam olarak tetiklenmeden önce gönderilir.",
          "enable": "Giriş gecikmesi eylemlerini etkinleştir",
          "enableHelp": "Giriş gecikmesi uyarı bildirimlerine eylemler ekleyin.",
          "disarmWithPin": "PIN ile devre dışı bırakmayı göster",
          "pinSafety": "Giriş gecikmesinde devre dışı bırakma her zaman PIN ister ve normal alarm hattını kullanır. Eski PIN eylemleri yalnızca geçerli durum ve PIN doğrulaması izin verdiğinde kabul edilir."
        },
        "secureDevice": {
          "unassigned": "Atanmamış",
          "profiles": {
            "personal": "Kişisel",
            "notification_only": "Yalnızca Bildirim",
            "shared_alarm_interface": "Alarm Paneli"
          },
          "policies": {
            "secure_device": "Güvenli cihaz onayı",
            "secure_device_with_pin_fallback": "Güvenli cihaz, PIN yedeğiyle",
            "rubise_pin": "RUBISE PIN'i"
          },
          "notConfigured": "PIN veya yalnızca bildirim",
          "openCredentialManager": "Cihaz atamalarını yönet",
          "configured": "Güvenli onay yapılandırıldı",
          "title": "Korumalı eylem yetkilendirmesi",
          "globalPolicy": "Genel korumalı eylem ilkesi",
          "policyHelp": {
            "rubise_pin": "Mevcut satır içi RUBISE PIN iş akışını koruyun.",
            "secure_device": "Yalnızca hazır, atanmış kişisel cihazlara tek kullanımlık güvenli bir onay düğmesi sunun.",
            "secure_device_with_pin_fallback": "Güvenli cihaz onayını tercih edin; yetenek veya hazırlık kullanılamadığında mevcut PIN iş akışını oluşturun."
          },
          "sosUnchanged": "SOS kabul etme ve çözme, mevcut PIN veya açıkça güvenilen cihaz ilkelerini kullanmaya devam eder.",
          "description": "Alarm eylemleri için sistem genelindeki varsayılanı seçin. Cihaz ataması, kullanım profili, yetenek ve eylem başına geçersiz kılmalar Kimlik Bilgisi Yöneticisi'nde yönetilir."
        }
      },
      "rulesPanel": {
        "title": "Bildirim Kuralları",
        "description": "Alarm, SOS, sensör ve sistem bildirim olaylarını kimin alacağını seçin. Çözülmemiş olaylar için tekrar eden hatırlatmaları yapılandırın.",
        "eventRouting": "Olay yönlendirme",
        "repeatPolicies": "Tekrar / hatırlatma ilkeleri",
        "reminderPolicy": "Hâlâ tetiklenmiş hatırlatma ilkesi",
        "reminderPolicyDescription": "Bir alarm veya SOS durumu hâlâ çözülmemişse takip bildirimleri gönderin.",
        "remindersAreFollowUps": "Hatırlatmalar yeni alarm olayları değildir. Çözülmemiş alarm veya SOS durumları için takip bildirimleridir.",
        "diagnostics": "Kural tanılaması",
        "diagnosticsDescription": "Geçerli yönlendirme yapılandırması için hızlı sayılar.",
        "routingCount": "{count} olay rotası",
        "enabledDevicesCount": "{count} etkin cihaz",
        "followsRule": "Siz değiştirene kadar “{rule}” kuralını izler.",
        "phoneChoices": "İnsanların telefonlarında",
        "safetyLocked": "Güvenlik uyarısı: her zaman açık. Bir telefon yalnızca tüm uyarıları durdurabilir.",
        "alwaysOn": "Her zaman açık (kişiler kapatamaz)",
        "whoCanTurnOn": "Kim daha açabilir",
        "optIn": {
          "anyone": "Herkes",
          "admins": "Yalnızca yöneticiler",
          "none": "Hiç kimse"
        },
        "ringThrough": "Sessiz ve Rahatsız Etmeyin'den geçerek uyar",
        "ringThroughHelp": "Telefonun Sessiz ve Rahatsız Etmeyin modunu aşar. Her RUBISE telefonu yine kendi ayarını izler: titreşim titreşim olarak kalır."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Hâlâ tetiklenmiş etkinlik hatırlatması",
          "description": "Bekleme süresinden sonra, alarm tetiklenmiş kaldıkça bir hatırlatma gönderin."
        },
        "activityGateDescription": "Etkinliğe bağlı mod, bekleme süresinden sonra yeni sensör etkinliğini bekler. Zamanlayıcı modu, alarm tetiklenmiş kaldıkça bekleme süresi dolduğunda gönderir. Ek hedefleri bilgilendirmek veya otomasyon tetiklemek için Yükseltme'yi kullanın.",
        "requireNewSensorEvent": "Yeni sensör etkinliği iste",
        "requireNewSensorEventDescription": "Etkinleştirildiğinde hatırlatmalar yalnızca bekleme süresinden sonra yeni sensör etkinliği olduğunda gönderilir. Alarm tetiklenmiş kaldıkça zamanlayıcıya dayalı hatırlatmalar göndermek için bunu kapatın.",
        "useWatchdogDelay": "Tetikleme zaman aşımını bekleme olarak kullan",
        "useWatchdogDelayDescription": "Kurulu mod tetikleme zaman aşımını etkinlik hatırlatma bekleme süresi olarak kullanın.",
        "customDelay": "Etkinlik hatırlatma bekleme süresi",
        "customDelayDescription": "Yeni sensör etkinliği, alarmın tetiklenmesinden veya önceki etkinlik hatırlatmasından bu yana bu süre geçtikten sonra gerçekleşmelidir.",
        "actionableReminder": "Eylemli hatırlatmalar",
        "actionableReminderDescription": "Eylemli bildirimler etkinleştirildiğinde hatırlatmalar desteklenen eylemleri içerebilir. Hatırlatmanın kendisi bu sekmeden denetlenmeye devam eder.",
        "actionableReminderActive": "Hatırlatma bildirimleri, desteklenen mobil cihazlara gönderildiğinde yeni eylem düğmeleri içerecek."
      },
      "individualDevices": "Tek tek cihazlar",
      "history": {
        "title": "Geçmiş",
        "heading": "Bildirim Geçmişi",
        "description": "RUBISE Home Alarm'dan son bildirim teslimat denemeleri. Kayıtlar en fazla 7 gün saklanır ve otomatik olarak temizlenir.",
        "retention": "Saklama",
        "retentionDays": "{days} gün",
        "retentionHelp": "Bildirim geçmişi, kalıcı olay depolaması değil, kısa süreli teslimat sorun giderme geçmişidir.",
        "storeMessagePreview": "Bildirim mesajı önizlemesini geçmişte sakla",
        "storeMessagePreviewWarning": "Mesaj önizlemeleri alarm ve ev bilgisi içerebilir. Teslimat sorun giderme ihtiyacınız olmadıkça bunu devre dışı tutun.",
        "retry": "Yeniden dene",
        "clearHistory": "Bildirim geçmişini temizle",
        "clearHistoryConfirm": "Bildirim geçmişi temizlensin mi? Alarm Geçmişi, SOS geçmişi, olaylar ve bildirim ayarları etkilenmez.",
        "clearHistoryDone": "Bildirim geçmişi temizlendi.",
        "clearHistoryFailed": "Bildirim geçmişi temizlenemedi.",
        "settingsSaved": "Bildirim geçmişi ayarları kaydedildi.",
        "settingsFailed": "Bildirim geçmişi ayarları kaydedilemedi.",
        "last24Hours": "Son 24 saat",
        "last2Days": "Son 2 gün",
        "last3Days": "Son 3 gün",
        "last7Days": "Son 7 gün",
        "customRange": "Özel aralık",
        "timeRange": "Zaman aralığı",
        "destinationDevice": "Hedef cihaz",
        "destinationGroup": "Hedef grup",
        "result": "Sonuç",
        "categoryFilter": "Kategori",
        "allDevices": "Tüm cihazlar",
        "allGroups": "Tüm gruplar",
        "allResults": "Tüm sonuçlar",
        "allCategories": "Tüm kategoriler",
        "clearFilters": "Filtreleri temizle",
        "loadMore": "Daha fazla yükle",
        "noRecords": "Bu zaman aralığında bildirim denemesi yok. Bir test bildirimi gönderin veya sonraki RUBISE olayını bekleyin.",
        "noMatches": "Bu filtrelerle eşleşen bildirim yok.",
        "historyUnavailable": "Bildirim geçmişi geçici olarak kullanılamıyor. RUBISE bildirimleri yine normal şekilde gönderebilir.",
        "unknownDestination": "Bilinmeyen hedef",
        "viaGroup": "{group} üzerinden",
        "viewDetails": "Görüntüle",
        "directDevice": "Doğrudan cihaz",
        "defaultSeverity": "Cihaz varsayılanı",
        "detailTitle": "Bildirim {status}",
        "messagePreview": "Mesaj önizlemesi",
        "column": {
          "time": "Zaman",
          "result": "Sonuç",
          "destination": "Hedef",
          "reason": "Neden",
          "category": "Kategori",
          "delivery": "Teslimat",
          "details": "Ayrıntılar"
        },
        "status": {
          "accepted": "Kabul edildi",
          "failed": "Başarısız",
          "skipped": "Atlandı",
          "pending": "Beklemede",
          "interrupted": "Kesintiye uğradı"
        },
        "resultHelp": {
          "accepted": "Home Assistant bildirim hizmeti isteğini kabul etti.",
          "failed": "RUBISE bildirim isteğini başarıyla gönderemedi.",
          "skipped": "RUBISE bu bildirimi bilerek göndermedi.",
          "pending": "Bildirim isteği henüz nihai bir sonuca ulaşmadı.",
          "interrupted": "Nihai sonuç bilinmeden önce RUBISE yeniden başlatıldı veya yeniden yüklendi."
        },
        "category": {
          "alarm_lifecycle": "Alarm yaşam döngüsü",
          "actionable_alarm": "Eylemli alarm",
          "sos_duress": "SOS / Zorlama",
          "sensor_alerts": "Sensör Uyarıları",
          "temporary_access": "Geçici erişim",
          "phone_departure": "Telefon ayrılışıyla kurma",
          "system": "Sistem",
          "test": "Test"
        },
        "detail": {
          "result": "Sonuç",
          "time": "Zaman",
          "destination": "Hedef",
          "originalRoute": "Özgün rota",
          "category": "Kategori",
          "reason": "Neden",
          "severity": "Önem derecesi",
          "deliveryBehavior": "Teslimat davranışı",
          "language": "Dil",
          "actionable": "Eylemli",
          "availableActions": "Kullanılabilir eylemler",
          "sourceEvent": "Kaynak olay",
          "failureReason": "Hata nedeni",
          "messagePreview": "Mesaj önizlemesi",
          "sendAttemptedAt": "Gönderme denemesi",
          "haAcceptedAt": "Home Assistant kabul etti",
          "deviceDelivery": "Cihaz teslimat onayı",
          "receipt": "Companion alındısı",
          "interaction": "Etkileşim",
          "deliveryResolutionSource": "Çözümlendiği kaynak",
          "messageEditorScope": "Mesaj Düzenleyici kapsamı",
          "effectiveNotificationMode": "Etkin cihaz modu",
          "alarmMode": "Kurulu mod anlık görüntüsü",
          "modeNotificationSeverity": "Mod bildirim önem derecesi",
          "requestedDeliveryBehavior": "İstenen teslimat davranışı",
          "effectiveDeliveryBehavior": "Etkin teslimat davranışı",
          "authorizationMethod": "Yetkilendirme yöntemi",
          "assignedUser": "Atanmış kullanıcı",
          "authorizationResult": "Yetkilendirme sonucu",
          "authorizationReason": "Yetkilendirme nedeni"
        },
        "reason": {
          "alarmTriggered": "Alarm {sensor_name} tarafından tetiklendi",
          "entryDelay": "{sensor_name} için giriş gecikmesi başladı",
          "stillTriggeredActivity": "Alarm {minutes} dakikadır tetiklenmiş durumda",
          "alarmEscalation": "Çözülmemiş tetiklenen alarm için alarm yükseltmesi",
          "sos": "SOS / Zorlama olay bildirimi",
          "sensorAlert": "Sensör Uyarısı kuralı {rule_name}",
          "temporaryAccess": "{user_name} için geçici erişim bildirimi",
          "locationAutoArm": "{profile_name} için telefon ayrılışıyla kurma bildirimi",
          "test": "Test bildirimi",
          "system": "Sistem bildirimi"
        },
        "sentAt": "Home Assistant'a {time} saatinde gönderildi",
        "acceptedAt": "Home Assistant {time} saatinde kabul etti",
        "notSent": "Gönderilmedi",
        "notAccepted": "Henüz kabul edilmedi",
        "deviceDelivery": {
          "not_available": "Bu hedef için cihaz teslimat alındısı yok. Home Assistant isteği kabul etti, ancak RUBISE telefonun bunu görüntülediğini kanıtlayamaz.",
          "not_confirmed": "Cihaz tarafından doğrulanmadı.",
          "confirmed": "Cihaz tarafından doğrulandı.",
          "failed": "Cihaz teslimatı başarısız oldu."
        },
        "receiptThreshold": "Alındı zaman aşımı (dakika)",
        "receiptThresholdHelp": "Bu süreden sonra, Companion alındısı olmayan kabul edilmiş bir mobil bildirim alındı gözlemlenmedi olarak gösterilir. İzin verilen aralık: 5–60 dakika.",
        "receiptUntil": "{time} saatine kadar bekleniyor",
        "receiptState": {
          "not_requested": "Alındı istenmedi.",
          "awaiting_receipt": "Companion alındısı bekleniyor.",
          "receipt_confirmed": "Companion alındısı doğrulandı.",
          "receipt_confirmed_late": "Companion alındısı zaman aşımından sonra doğrulandı.",
          "receipt_event_unmatched": "Companion alındı olayı görüldü ancak eşleşmedi.",
          "no_receipt_observed": "Companion alındısı gözlemlenmedi.",
          "unsupported": "Bu hedef için alındı takibi desteklenmiyor."
        },
        "receiptMatch": {
          "device_alias": "cihazla eşleşti",
          "no_device_id": "cihaz kimliği olmadan eşleşti",
          "token_only": "alındı belirteciyle eşleşti",
          "fallback_correlation": "bildirim üst verileriyle eşleşti",
          "fallback_content": "bildirim içeriğiyle eşleşti",
          "fallback_message": "bildirim mesajıyla eşleşti"
        },
        "receiptDiagnosticsTitle": "Yakın tarihli Companion alındı olayı eşleştirilemedi.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefon bir alındı olayı yayınladı, ancak RUBISE bunu tek bir bildirim kaydıyla eşleştiremedi.",
          "unmatched_cleared_event": "Telefon bir temizlendi olayı yayınladı, ancak RUBISE bunu tek bir bildirim kaydıyla eşleştiremedi.",
          "ambiguous_tokenless_receipt": "Alındı olayı bir teslimat belirteci içermiyordu ve birden fazla bekleyen bildirimle eşleşti.",
          "receipt_not_requested": "Olay, Companion alındısı istemeyen bir bildirimle eşleşti."
        },
        "interactionState": {
          "none": "Bildirim eylemi kullanılmadı.",
          "action_used": "Bildirim eylemi kullanıldı.",
          "notification_cleared": "Bildirim temizlendi."
        },
        "deliveryBehavior": {
          "device_default": "Cihaz varsayılanı",
          "info": "Bilgi",
          "warning": "Dikkat",
          "critical": "Kritik",
          "emergency": "Acil durum",
          "rule_severity": "Kural önem derecesi"
        },
        "notificationMode": {
          "silent": "Sessiz",
          "vibrate": "Titreşim",
          "sound": "Ses"
        },
        "messageEditorScope": {
          "device": "Cihaz",
          "language": "Dil",
          "event": "Olay"
        },
        "resolutionSource": {
          "device_default": "Bildirim cihaz varsayılanı",
          "message_editor_rule_severity": "Mesaj Düzenleyici kural önem derecesi",
          "fallback_device_default": "Güvenli cihaz varsayılan yedeği",
          "message_editor_event": "Mesaj Düzenleyici olay geçersiz kılması",
          "message_editor_device": "Mesaj Düzenleyici cihaz geçersiz kılması",
          "message_editor_language": "Mesaj Düzenleyici dil geçersiz kılması",
          "arm_mode": "Kurulu mod olay anlık görüntüsü",
          "message_editor_device_default": "Açık Mesaj Düzenleyici cihaz varsayılanı",
          "arm_mode_device_default": "Kurulu mod cihaz varsayılan ilkesi"
        },
        "authorizationResults": {
          "accepted": "Kabul edildi",
          "rejected": "Reddedildi"
        },
        "authorizationMethods": {
          "secure_device": "Güvenli cihaz onayı",
          "trusted_device": "Açıkça güvenilen cihaz",
          "rubise_pin": "RUBISE PIN'i"
        }
      },
      "compatibility": {
        "targetType": "Hedef türü",
        "targetTypes": {
          "generic": "Bildirim hedefi",
          "mobileApp": "Mobil Uygulama",
          "eventOutput": "Olay Çıkışı",
          "legacyNotifyService": "Eski notify hizmeti",
          "html5Push": "Tarayıcı Push (HTML5)",
          "notifyEntity": "Notify varlığı"
        },
        "outputMode": "Çıkış modu",
        "payloadPreset": "Veri yükü ön ayarı",
        "payloadProfile": "Veri yükü profili",
        "addEventOutput": "Olay çıkışı ekle",
        "capabilityCount": "{{count}} yetenek",
        "capabilityCount_one": "{{count}} yetenek",
        "capabilitiesTitle": "Aktarım yetenekleri",
        "addTarget": "Bildirim hedefi ekle",
        "eventOutputSummary": "{{preset}} veri yükü ön ayarını kullanarak {{mode}} modunda gizliliği koruyan bir Home Assistant olayı tetikler.",
        "capabilitiesHelp": "Ayarlar bu hedefin temsil edebildiği özelliklerle sınırlıdır. Desteklenmeyen mobil ses, kritik ses düzeyi ve eylem denetimleri uygulanmaz.",
        "eventOutputPrivacy": "Olay Çıkışları sınırlı, gizliliği koruyan bir zarf sunar. PIN'leri, eylem belirteçlerini, kimlik bilgilerini veya ham bildirim hizmeti yapılandırmasını asla içermezler."
      },
      "targets": {
        "status": {
          "ready": "Hazır",
          "disabled": "Devre dışı",
          "needs_attention": "Dikkat gerekiyor"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "{{user}} kullanıcısına atandı",
        "companionApp": "Companion uygulaması"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant varlığı",
          "manual": "Elle",
          "keypad": "Tuş takımı",
          "card_gesture": "Kart hareketi",
          "esphome_panel": "ESPHome paneli",
          "pin": "PIN",
          "service": "Hizmet",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Akıllı Alarm Kartı",
          "esphome": "ESPHome",
          "manual_test": "Yapılandırma paneli testi"
        },
        "results": {
          "success": "Başarılı",
          "failure": "Başarısız",
          "failed": "Başarısız",
          "error": "Hata",
          "accepted": "Kabul edildi",
          "rejected": "Reddedildi",
          "expired": "Süresi doldu",
          "cancelled": "İptal edildi",
          "canceled": "İptal edildi",
          "no_longer_applies": "Artık geçerli değil",
          "ok": "Tamam"
        },
        "reasons": {
          "invalid_pin": "Geçersiz PIN",
          "pin_required": "PIN gerekli",
          "code_required": "Kod gerekli",
          "locked_out": "Kilitlendi",
          "lockout": "Kilitlendi",
          "permission_denied": "İzin reddedildi",
          "not_allowed": "İzin verilmiyor",
          "already_disarmed": "Zaten devre dışı",
          "already_armed": "Zaten kurulu",
          "backend_error": "Arka uç hatası",
          "ha_unavailable": "Home Assistant kullanılamıyor",
          "open_sensors": "Açık sensörler",
          "location_fix_unconfirmed": "Konum doğrulanamadı"
        },
        "incident_types": {
          "duress": "Zorlama",
          "emergency": "Acil durum",
          "sos_incident": "SOS olayı",
          "duress_incident": "Zorlama olayı",
          "alarm_notification": "Alarm bildirimi",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT Köprüsü",
      "description": "RUBISE Home Alarm durumunu, olaylarını, komutlarını ve isteğe bağlı sensör olaylarını Home Assistant MQTT üzerinden köprüleyin.",
      "general": {
        "enable": "MQTT köprüsünü etkinleştir",
        "status": "MQTT durumu",
        "baseTopic": "Temel konu",
        "baseTopicHelp": "Varsayılan konu öneki olarak kullanılır. Mevcut özel konuların üzerine yazılmaz.",
        "qos": "QoS",
        "qosHelp": "MQTT hizmet kalitesi: 0, 1 veya 2."
      },
      "publishing": {
        "title": "Yayınlama",
        "availability": "Kullanılabilirliği yayınla",
        "availabilityTopic": "Kullanılabilirlik konusu",
        "state": "Durumu yayınla",
        "stateTopic": "Durum konusu",
        "status": "Zengin durumu yayınla",
        "statusTopic": "Durum bilgisi konusu",
        "events": "Olayları yayınla",
        "eventTopic": "Olay konusu",
        "sensorActivity": "Sensör etkinliğini yayınla",
        "sensorActivityHelp": "Normalleştirilmiş sensör etkinliğini yalnızca etkinleştirildiğinde yayınlar.",
        "retainState": "Durumu retained olarak tut",
        "retainStateHelp": "En son basit alarm durumunu yeni abonelere saklar.",
        "retainStatus": "Durum bilgisini retained olarak tut",
        "retainStatusHelp": "En son zengin durum JSON'unu yeni abonelere saklar.",
        "retainEvents": "Olayları retained olarak tut"
      },
      "commands": {
        "title": "Komutlar",
        "enable": "Komut konusunu etkinleştir",
        "enableHelp": "MQTT veri yüklerinin mevcut PIN doğrulaması üzerinden kurma/devre dışı bırakma/durum eylemleri istemesine izin verir.",
        "commandTopic": "Komut konusu",
        "requireCode": "Komutlar için PIN iste",
        "requireCodeHelp": "Önerilir. PIN'ler asla günlüğe yazılmaz veya yayınlanmaz.",
        "allowArmWithoutCode": "PIN olmadan kurmaya izin ver",
        "allowArmWithoutCodeHelp": "Yalnızca PIN gereksinimi devre dışıyken geçerlidir.",
        "allowDisarmWithoutCode": "PIN olmadan devre dışı bırakmaya izin ver",
        "allowDisarmWithoutCodeHelp": "Aracınıza ve ağınıza tamamen güvenmiyorsanız kesinlikle önerilmez.",
        "publishResults": "Komut sonuçlarını yayınla",
        "publishResultsHelp": "Kabul edildi/reddedildi sonuçlarını PIN değerlerini açığa çıkarmadan yayınlar.",
        "commandResultTopic": "Komut sonucu konusu",
        "allowedSources": "İzin verilen kaynaklar",
        "allowedSourcesHelp": "Virgülle ayrılmış kaynak adları. Herhangi bir kaynağa izin vermek için boş bırakın."
      },
      "sensors": {
        "title": "MQTT Sensörleri",
        "enableGeneric": "Genel sensör olayı konusunu etkinleştir",
        "enableGenericHelp": "Yapılandırılmış konuda normalleştirilmiş JSON sensör olaylarını kabul eder.",
        "sensorEventTopic": "Sensör olayı konusu",
        "allowUnknown": "Bilinmeyen sensörlere izin ver",
        "allowUnknownHelp": "Bilinmeyen MQTT sensörleri etkinliği yalnızca bu etkinleştirildiğinde veya otomatik yükseltme etkinse günlüğe yazabilir.",
        "autoPromote": "Bilinmeyen sensörleri otomatik yükselt",
        "autoPromoteHelp": "Yeni MQTT sensör kimlikleri için Sensör Yöneticisi kayıtları oluşturur.",
        "ignoreRetained": "Retained sensör olaylarını yok say",
        "ignoreRetainedHelp": "Önerilir. Retained MQTT sensör mesajları normalde alarmı tetiklememelidir.",
        "enableBindings": "MQTT sensör bağlamalarını etkinleştir",
        "enableBindingsHelp": "Yönetilen sensörler için Sensör Yöneticisi MQTT durum konusu bağlamalarına abone olun."
      },
      "discovery": {
        "title": "Keşif / Gelişmiş",
        "enable": "MQTT keşfini etkinleştir",
        "enableHelp": "Harici tüketiciler veya ikincil Home Assistant örnekleri için isteğe bağlı MQTT keşif yapılandırmaları yayınlayın.",
        "prefix": "Keşif öneki",
        "publishAlarmPanel": "Alarm kontrol paneli keşfini yayınla",
        "publishBinarySensors": "Bilinen sensör ikili keşfini yayınla",
        "managedSensorSources": "Yönetilen sensör kaynakları",
        "managedSensorSourcesHelp": "MQTT Keşfi, RF Bridge, MQTT, ESPHome, HA varlığına bağlı ve elle eklenen sensörler dahil RUBISE Home Alarm yönetilen sensörlerini sunar.",
        "sourceMqtt": "MQTT sensörleri",
        "sourceRfBridge": "RF Bridge sensörleri",
        "sourceEsphome": "ESPHome sensörleri",
        "sourceHaEntity": "HA varlığına bağlı sensörler",
        "sourceManual": "Özel / elle sensörler",
        "warning": "MQTT Keşfi harici MQTT tüketicileri veya ikincil Home Assistant örnekleri içindir. Aynı Home Assistant örneğinde etkinleştirilirse yinelenen varlıklar oluşturabilir.",
        "publishSensorActivity": "Sensör başına durum konularını yayınla",
        "publishSensorActivityHelp": "MQTT keşif ikili sensörlerinin AÇIK/KAPALI durum güncellemelerini alması için gereklidir.",
        "retainDiscovery": "Keşif yapılandırmalarını retained olarak tut",
        "retainDiscoveryHelp": "Harici tüketicilerin yeniden bağlanmalarda keşif yapılandırmalarını korumaları için önerilir.",
        "alarmPanelUnavailable": "Komut işleme hâlâ güvenli, PIN'e duyarlı davranış gerektirirken alarm keşfi kullanılamaz. Yalnızca MQTT komutları etkinleştirildiğinde ve hem kurma hem devre dışı bırakma PIN'siz olarak açıkça izin verildiğinde güvenli olur.",
        "statusWarning": "Keşif uyarısı: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Alarm paneli keşfi atlandı ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensör keşfi açık ama sensör başına durum konuları kapalı, bu yüzden keşfedilen sensörler güncellenmeyecek.",
          "skipped_rf_bridge_duplicates": "Yinelenen varlıkları önlemek için RF Bridge sensörleri atlandı: {{value}}.",
          "stale_discovery_clear_failed": "Eski keşif yapılandırmaları temizlenemedi.",
          "discovery_publish_failed": "Yayınlanamayan keşif yapılandırmaları: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test yayını",
        "reload": "MQTT köprüsünü yeniden yükle",
        "publishDiscovery": "Keşfi şimdi yayınla",
        "clearDiscovery": "Keşif yapılandırmalarını temizle"
      },
      "warnings": {
        "security": "MQTT komutları alarmı denetleyebilir. Komut konularını yalnızca güvenilir bir aracıda ve ağda etkinleştirin.",
        "commands": "Devre dışı bırakma komutları PIN gerektirmelidir. Retained komut mesajlarını asla yayınlamayın.",
        "retainedEvents": "Retained olaylar aboneleri şaşırtabilir. İhtiyacınız olduğunu bilmiyorsanız bunu kapalı bırakın."
      },
      "status": {
        "available": "kullanılabilir",
        "unavailable": "MQTT kullanılamıyor",
        "disabled": "devre dışı",
        "subscriptions": "{{count}} etkin abonelik",
        "subscriptions_one": "{{count}} etkin abonelik",
        "lastError": "Son hata: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT köprüsü yeniden yükleme başarısız oldu.",
        "testPublishFailed": "MQTT test yayını başarısız oldu.",
        "discoveryPublishFailed": "MQTT keşif yayını başarısız oldu.",
        "discoveryClearFailed": "MQTT keşif temizleme başarısız oldu."
      },
      "tagReaders": {
        "help": "MQTT Etiket Okuyucuları, yapılandırılmış MQTT konularından gelen taramaları kabul eder. Bir okuyucu önce bir kullanıcıyı belirler; herhangi bir alarm eylemi yine normal RUBISE alarm hattını kullanır.",
        "safety": "Bilinmeyen okuyucular ve bilinmeyen kimlik bilgileri yok sayılır. Retained MQTT tarama mesajları reddedilir ve başarısız PIN denemesi sayılmaz.",
        "saved": "MQTT etiket okuyucusu kaydedildi.",
        "deleted": "MQTT etiket okuyucusu silindi.",
        "saveFailed": "MQTT etiket okuyucusu kaydedilemedi.",
        "deleteFailed": "MQTT etiket okuyucusu silinemedi.",
        "noTopic": "Yapılandırılmış konu yok",
        "lastScan": "Son tarama: {{time}}",
        "name": "Okuyucu adı",
        "topic": "MQTT konusu",
        "payloadFormat": "Veri yükü biçimi",
        "payloadFormats": {
          "plain": "Düz metin",
          "json": "JSON"
        },
        "jsonPath": "JSON yolu",
        "format": "Kimlik bilgisi biçimi",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Harici UID"
        },
        "normalization": {
          "label": "UID normalleştirme",
          "raw": "Ham",
          "upperHex": "Büyük harfli onaltılık",
          "lower": "Küçük harfli metin",
          "stripSeparators": "Ayırıcıları kaldır",
          "help": "Bilinen takma adlarla eşleştirmeden önce taranan kimlik bilgisi değerlerini normalleştirin."
        },
        "operationMode": "Okuyucu modu",
        "modes": {
          "authenticatePending": "Bekleyen eylemi doğrula",
          "identityOnly": "Yalnızca tanımla",
          "directAction": "Doğrudan eylem"
        },
        "authenticationPolicy": "Kimlik doğrulama ilkesi",
        "authPolicies": {
          "tagOnly": "Yalnızca etiket",
          "tagThenPin": "Etiket, ardından PIN"
        },
        "directAction": "Doğrudan eylem",
        "directActions": {
          "none": "Doğrudan eylem yok",
          "armHome": "Evde kur",
          "armAway": "Dışarıda kur",
          "armNight": "Gece kur",
          "disarm": "Devre dışı bırak"
        },
        "cooldown": "Tarama bekleme saniyesi",
        "empty": "Henüz yapılandırılmış MQTT etiket okuyucusu yok.",
        "add": "MQTT etiket okuyucusu ekle",
        "subscriptionCount": "{{count}} etiket okuyucusu aboneliği",
        "subscriptionCount_one": "{{count}} etiket okuyucusu aboneliği",
        "defaultName": "MQTT etiket okuyucusu",
        "readerIdentity": "Okuyucu kimliği",
        "scanFormat": "Gelen tarama biçimi",
        "authenticationBehavior": "Kimlik doğrulama davranışı",
        "safetyTiming": "Güvenlik ve zamanlama",
        "nameHelp": "RUBISE Home Alarm'da gösterilen kolay ad.",
        "topicHelp": "Bu okuyucunun etiket taramalarını yayınladığı tam konu.",
        "payloadFormatHelp": "Okuyucunun kimlik bilgisini düz metin olarak mı yoksa bir JSON veri yükü içinde mi gönderdiğini seçin. Düz metin, veri yükünün tamamını kimlik bilgisi değeri olarak kullanır.",
        "jsonPathHelp": "Taranan etiketi veya UID'yi içeren JSON alanı.",
        "formatHelp": "RUBISE'ın bu okuyucudan gelen kimlik bilgisi değerini nasıl yorumlayacağı.",
        "pendingActionHelp": "Başarılı bir tarama, izin verilen bir Akıllı Alarm Kartı eylemini 30 saniye boyunca yetkilendirir. Yönetilen paneller önce bir eylem sunup ardından taramayı da isteyebilir.",
        "identityOnlyHelp": "Taramalar bilinen bir kimlik bilgisini tanımlar ancak alarm durumunu değiştirmez.",
        "directActionHelp": "Taramalar, seçilen eylemi normal alarm hattı üzerinden isteyebilir.",
        "authenticationPolicyHelp": "Tek başına bir etiketin yeterli mi olduğunu yoksa bu okuyucunun ayrıca PIN isteyip istemediğini seçin.",
        "modeReview": "Bu okuyucu daha önce burada “{{chosen}}” olarak ayarlandı, ancak hâlâ “{{current}}” olarak çalışıyor. Hangisini istiyorsunuz?",
        "useMode": "Kullan: {{mode}}",
        "trustLimit": "Okuyucu güveni bu mod için çok düşük. Taramalar reddedilir veya yalnızca kişiyi tanımlar.",
        "directActionSelectHelp": "Bu okuyucu Doğrudan eylem modundayken istenecek eylem.",
        "cooldownHelp": "Bu okuyucudan aynı kimlik bilgisinin tekrarlanan taramalarını bu süre boyunca yok sayın.",
        "trust": {
          "trusted": "Güvenilir",
          "untrusted": "Güvenilmeyen",
          "enrollmentOnly": "Yalnızca kayıt"
        },
        "deleteReader": "Okuyucuyu sil"
      },
      "diagnostics": {
        "title": "MQTT Tanılama",
        "description": "Alarm durumunu değiştirmeden köprü sağlığını, abonelikleri, alınan veri yükü baytlarını, bağlama kararlarını ve sensör hattını inceleyin.",
        "bridgeHealth": "Köprü sağlığı",
        "bridge": "MQTT köprüsü",
        "bridgeEnabled": "Köprü etkin",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Tüm abonelikler",
        "bindingSubscriptions": "Sensör bağlama konuları",
        "tagSubscriptions": "Etiket Okuyucu konuları",
        "commandSubscription": "Komut aboneliği",
        "lastMessage": "Son MQTT mesajı",
        "activeBindings": "MQTT sensör bağlamaları",
        "topic": "Konu",
        "expectedActive": "Beklenen etkin/açık",
        "expectedInactive": "Beklenen etkin değil/kapalı",
        "lastResult": "Son sonuç",
        "inspect": "İncele",
        "listenNext": "Yakındakileri dinle",
        "testPayload": "Test veri yükü",
        "openSensor": "Sensörleri aç",
        "noBindings": "Yapılandırılmış MQTT durum bağlaması yok.",
        "liveInspector": "Canlı mesaj denetçisi",
        "listening": "Dinleniyor",
        "notListening": "Dinlenmiyor",
        "scope": "Dinleme kapsamı",
        "scopeConfigured": "Yapılandırılmış bağlama trafiği",
        "scopeBinding": "Seçilen bağlama ve yakındaki konular",
        "scopeAllRubise": "Tüm RUBISE temel konu trafiği",
        "binding": "Sensör bağlaması",
        "duration": "Süre",
        "startListening": "Dinlemeyi başlat",
        "stopListening": "Dinlemeyi durdur",
        "clear": "Tanılamayı temizle",
        "listeningUntil": "Geçici dinleyici {{time}} saatinde durur.",
        "noEvents": "Bu tanılama arabelleğinde hiç MQTT mesajı gözlemlenmedi.",
        "dryRun": "Kuru çalıştırma",
        "simulateRetained": "Retained bir mesaj olarak değerlendir",
        "evaluate": "Değerlendir",
        "wouldAccept": "Bu veri yükü kabul edilirdi.",
        "wouldReject": "Bu veri yükü reddedilirdi.",
        "noPublishNoAlarm": "Bu test MQTT yayınlamaz, sensörü güncellemez veya alarmı etkilemez.",
        "rawPayload": "Ham veri yükü",
        "escapedPayload": "Kaçışlı veri yükü",
        "hexPreview": "Onaltılık baytlar",
        "payloadLength": "Veri yükü uzunluğu",
        "normalizedPayload": "Normalleştirilmiş veri yükü",
        "expectedValues": "Beklenen değerler",
        "mappingResult": "Eşleme sonucu",
        "generatedCommands": "Kopyalamaya hazır test komutları",
        "windowsCmd": "Windows Komut İstemi",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Komut İstemi tek tırnakları kaldırmaz. -m 'OPEN' değil -m OPEN kullanın, yoksa kesme işaretleri MQTT veri yükünün parçası olur.",
        "retained": "retained",
        "notRetained": "retained değil",
        "bindingMatched": "{{id}} bağlaması eşleşti",
        "noBindingMatched": "Bu konuyla eşleşen bağlama yok",
        "closestTopic": "En yakın yapılandırılmış konu: {{topic}}",
        "sensitivePayloadHidden": "Hassas veri yükü gizlendi",
        "loadFailed": "MQTT tanılaması yüklenemedi.",
        "listenFailed": "MQTT tanılama dinleyicisi başlatılamadı.",
        "stopFailed": "MQTT tanılama dinleyicisi durdurulamadı.",
        "evaluateFailed": "Bu MQTT veri yükü değerlendirilemedi.",
        "clearFailed": "MQTT tanılaması temizlenemedi.",
        "health": {
          "healthy": "Sağlıklı",
          "never_received": "İlk mesaj bekleniyor",
          "repeated_unmapped_payloads": "Veri yükleri eşlenmedi",
          "subscription_missing": "Abone değil",
          "binding_conflict": "Konu çakışması",
          "sensor_disabled": "Sensör devre dışı",
          "binding_disabled": "Bağlama devre dışı"
        },
        "results": {
          "observed": "Gözlemlendi",
          "accepted": "Kabul edildi",
          "rejected": "Reddedildi",
          "passed": "Geçti",
          "failed": "Başarısız",
          "changed": "Değişti",
          "unchanged": "Değişmedi",
          "submitted": "Gönderildi",
          "presentation_only": "Yalnızca sunum",
          "not_reached": "Ulaşılmadı",
          "not_run_dry_test": "Kuru testte çalıştırılmadı",
          "absent": "Yok",
          "ignored": "Yok sayıldı"
        },
        "reasons": {
          "invalid_payload": "Veri yükü çözülemedi veya ayrıştırılamadı.",
          "payload_not_mapped": "Normalleştirilmiş değer, bu bağlamanın yapılandırılmış değerlerinden hiçbiriyle eşleşmiyor.",
          "sensor_id_mismatch": "Paylaşılan konu sensör kimliği başka bir bağlamaya ait.",
          "retained_message_ignored": "Retained mesaj güvenlik ilkesi bu mesajı reddetti.",
          "topic_not_matched": "Konu, yapılandırılmış bir bağlamayla tam olarak eşleşmiyor.",
          "internal_error": "Sensör işleme hattı güvenli bir şekilde başarısız oldu.",
          "duplicate_state": "Sensör, zaten bildirdiği durumu tekrarladı.",
          "auto_clear": "Sensör, normale dönme gecikmesinden sonra normale döndü.",
          "retrigger_suppressed": "Aynı olayın tekrar penceresi içindeki bir tekrarı.",
          "retained_state_only": "Retained bir mesaj, tetiklemeden geçerli durumu ayarladı.",
          "state_field_absent": "Mesajda durum alanı yok (örneğin yalnızca pil güncellemesi), bu yüzden sensör durumu değişmedi."
        },
        "stages": {
          "message_received": "Mesaj alındı",
          "binding_match": "Konu bağlamayla eşleşti",
          "binding_enabled": "Bağlama etkin",
          "payload_decode": "UTF-8 çözme",
          "retained_policy": "Retained mesaj ilkesi",
          "payload_parse": "Veri yükü ayrıştırma",
          "sensor_id_match": "Paylaşılan konu sensör kimliği",
          "normalization": "Normalleştirme",
          "payload_mapping": "Veri yükü eşleme",
          "activity_coalescing": "Etkinlik geçmişi birleştirme",
          "sensor_pipeline": "Kanonik sensör hattı",
          "state_field": "Durum alanı",
          "payload_size": "Veri yükü boyutu"
        },
        "pipelineResult": "Sensör hattı",
        "submittedToPipeline": "Normal alarm sensör hattına gönderildi",
        "notSubmittedToPipeline": "Gönderilmedi",
        "overviewHelp": "Sensör bağlama aboneliklerini, son eşleme sonuçlarını ve güvenli veri yükü tanılamasını inceleyin.",
        "openDiagnostics": "Tanılamayı aç",
        "identicalRepeated": "{{count}} özdeş reddedilen mesaj gözlemlendi; sınırlı tek bir tanılama kaydı olarak gösteriliyor.",
        "identicalRepeated_one": "{{count}} özdeş reddedilen mesaj gözlemlendi; sınırlı tek bir tanılama kaydı olarak gösteriliyor.",
        "qos": "QoS",
        "scopeTopic": "Tek konu",
        "durationMinutes": "{{count}} dk",
        "durationMinutes_one": "{{count}} dk"
      }
    },
    "mqttManager": {
      "title": "MQTT Yöneticisi",
      "subtitle": "Durum yayınlama, güvenli komutlar, sensör olayı alımı, sensör başına bağlamalar ve Keşif için isteğe bağlı MQTT Köprüsü'nü yapılandırın.",
      "sections": {
        "overview": "Genel Bakış",
        "publishing": "Yayınlama",
        "commands": "Komutlar",
        "sensors": "Sensörler",
        "discovery": "Keşif",
        "advanced": "Gelişmiş",
        "tagReaders": "Etiket Okuyucuları",
        "help": "Yardım",
        "diagnostics": "Tanılama"
      },
      "fields": {
        "securityEvents": "Güvenlik olaylarını yayınla",
        "integrationEvents": "Entegrasyon olaylarını yayınla",
        "schema": "MQTT şeması",
        "topicSummary": "Konu özeti",
        "commandExample": "Komut örneği",
        "sensorEventExample": "Sensör olayı örneği"
      },
      "warnings": {
        "mqttUnavailable": "MQTT'yi kullanılabilir yapmak için Home Assistant'ın MQTT entegrasyonunu bir aracıyla yapılandırın, ardından burada MQTT köprüsünü yeniden yükle'yi kullanın.",
        "commandTopicEnabled": "MQTT komutları alarmı denetleyebilir. Bunu yalnızca güvenilir bir aracı ve ağla kullanın.",
        "commandsWithoutPin": "PIN'siz komutlar daha az güvenlidir. Kaynak tamamen güvenilir olmadıkça PIN isteyin.",
        "disarmWithoutPin": "Aracınıza ve ağınıza kesinlikle güvenmiyorsanız PIN olmadan devre dışı bırakma güvenli değildir.",
        "genericSensorEvents": "Genel MQTT sensör olayları normal alarm sensör hattına girer.",
        "unknownSensors": "Bilinmeyen MQTT sensörlerine izin veriliyor. Kaynak adlarını ve kimliklerini dikkatle inceleyin.",
        "autoPromoteSensors": "Otomatik yükseltme, yeni MQTT kimliklerinden yönetilen sensörler oluşturabilir.",
        "retainEvents": "Retained olay mesajları aboneleri şaşırtabilir ve normalde devre dışı kalmalıdır.",
        "discoveryEnabled": "MQTT Keşfi gelişmiş bir özelliktir ve bu Home Assistant örneğinde yinelenen varlıklar oluşturabilir."
      },
      "actions": {
        "openMqttManager": "MQTT Yöneticisini aç",
        "openSensors": "Sensör bağlamalarını Sensörler'de yapılandırın"
      },
      "status": {
        "bridge": "MQTT Köprüsü",
        "baseTopic": "Temel konu",
        "stateTopic": "Durum konusu",
        "commandTopic": "Komut konusu",
        "genericSensorTopic": "Genel sensör konusu",
        "sensorBindings": "Sensör bağlamaları",
        "discovery": "Keşif",
        "reloaded": "MQTT köprüsü yeniden yükleme istendi.",
        "testPublished": "MQTT test yayını istendi.",
        "discoveryPublished": "MQTT keşif yayını istendi.",
        "discoveryCleared": "MQTT keşif temizleme istendi."
      },
      "help": {
        "commands": {
          "summary": "PIN değerleri RUBISE Home Alarm tarafından asla geri yayınlanmaz. Komut veri yükleri mevcut alarm mantığıyla doğrulanır.",
          "title": "Komutlar ve komut sonuçları",
          "description": "Önce sonuç konusuna abone olun, ardından bir istek yayınlayın. Desteklenen komutlar: PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS ve DISARM.",
          "choose": "Komut örneği",
          "code": "Baştaki sıfırların korunması için RUBISE kullanıcı PIN'i tırnaklı bir dize olarak tutulur. PING ve STATUS buna ihtiyaç duymaz.",
          "requestId": "İstemci tarafından oluşturulan ve komut sonucuna kopyalanan ilişkilendirme değeri.",
          "source": "Denetim bağlamında ve isteğe bağlı İzin verilen kaynaklar filtresinde kullanılan kararlı istemci adı.",
          "resultsTitle": "Sonuç işleme",
          "results": "accepted, RUBISE'ın isteği uygulayıp uygulamadığını bildirir. Reddedilen bir sonuç güvenli bir neden ve geçerli kilitleme durumunu içerir.",
          "enabled": "Komut aboneliği şu anda etkin.",
          "disabled": "Komut aboneliği şu anda devre dışı. Test etmeden önce Komutlar altından etkinleştirin.",
          "denials": "Yaygın ret nedenleri arasında invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed ve retained_message_ignored bulunur."
        },
        "sensors": "Genel sensor_event normalleştirilmiş JSON kabul eder. Sensör başına MQTT bağlamaları, Sensörler sekmesinde her yönetilen sensörde yapılandırılır.",
        "advanced": "Bu değerler MQTT istemcileri ve tanılama için gösterilir. Veri değerleri, mod anahtarları, olay adları ve konu adları teknik kalır.",
        "securityEvents": "Kullanılabilirse kilitleme, SOS ve komut reddi gibi alarm/güvenlik yaşam döngüsü olaylarını yayınlayın.",
        "integrationEvents": "Etkinleştirildiğinde RF Bridge veya ESPHome etkinliği gibi seçilen köprü/entegrasyon olaylarını yayınlayın.",
        "intro": "MQTT istemcilerini Home Assistant'ın kullandığı aracıya nasıl bağlayacağınızı, RUBISE konularını nasıl anlayacağınızı ve güvenli komutları, sensör olaylarını, bağlamaları ve etiket taramalarını nasıl oluşturacağınızı öğrenin.",
        "platform": "Örnek biçimi",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS kabuğu",
          "raw": "Ham veri yükü veya konu"
        },
        "bridgeAvailable": "MQTT kullanılabilir · {{count}} etkin abonelik",
        "bridgeAvailable_one": "MQTT kullanılabilir · {{count}} etkin abonelik",
        "bridgeUnavailable": "MQTT kullanılamıyor veya bağlantı kesik",
        "copy": "Kopyala",
        "copied": "Kopyalandı",
        "copyLabel": "{{label}} öğesini kopyala",
        "copySuccess": "MQTT örneği kopyalandı.",
        "copyFailed": "Tarayıcı bu MQTT örneğini kopyalayamadı.",
        "broker": {
          "title": "Aracı ve bağlantı kurulumu",
          "description": "MQTT aracı, Home Assistant, RUBISE ve MQTT istemcileri tarafından paylaşılan mesaj sunucusudur. RUBISE, Home Assistant'ın MQTT entegrasyonunu kullanır; aracıya doğrudan bağlanmaz veya aracı kimlik bilgilerini saklamaz.",
          "whereTitle": "Aracı nerede çalışır",
          "whereBody": "Home Assistant OS üzerinde Mosquitto Broker eklentisini, yerel ağdaki başka bir güvenilir makineyi veya Home Assistant için zaten yapılandırılmış başka bir aracıyı kullanın.",
          "addressTitle": "Hangi adres kullanılmalı",
          "addressBody": "127.0.0.1, mosquitto_pub çalıştıran makine anlamına gelir. Başka bir bilgisayardan aracı makinesinin LAN ana bilgisayar adını veya IP adresini kullanın.",
          "integrationTitle": "Home Assistant bağlantısı",
          "integrationBody": "Ayarlar → Cihazlar ve hizmetler → MQTT'yi aracı ana bilgisayarı, bağlantı noktası, kimlik doğrulama ve TLS ayarlarıyla yapılandırın. MQTT Yöneticisi, Home Assistant bağlandıktan sonra kullanılabilir olur.",
          "securityTitle": "Bağlantı noktaları ve güvenlik",
          "securityBody": "1883 numaralı bağlantı noktası genellikle şifrelenmemiş MQTT, 8883 ise genellikle TLS üzerinden MQTT anlamına gelir, ancak aracınızda yapılandırılan değerleri kullanın. Komut konularını güvenilir bir ağda tutun.",
          "stepInstall": "MQTT aracısını kurun veya belirleyin ve aracının belgelerine göre kimlik bilgileri oluşturun.",
          "stepIntegration": "Home Assistant'ın MQTT entegrasyonunu bu aracıya bağlayın ve kullanılabilir olduğunu doğrulayın.",
          "stepEnable": "RUBISE MQTT köprüsünü etkinleştirin, ardından yalnızca kullanmayı düşündüğünüz gelen özellikleri etkinleştirin.",
          "stepSubscribe": "Bir test isteği yayınlamadan önce bir durum veya sonuç konusuna abone olun.",
          "authNote": "Kimliği doğrulanmış istemciler -u <USERNAME> ve istemcilerinin güvenli parola seçeneğine ihtiyaç duyabilir. --cafile gibi TLS seçeneklerini yalnızca aracı gerektirdiğinde ekleyin. RUBISE bu istemci bağımsız değişkenlerini asla saklamaz."
        },
        "topics": {
          "title": "Konular ve mesaj yönü",
          "description": "Konu, yayıncılar ve aboneler tarafından kullanılan adlandırılmış kanaldır. Bu değerler geçerli RUBISE yapılandırmasını izler.",
          "purpose": "Amaç",
          "topic": "Geçerli konu",
          "direction": "Yön",
          "behavior": "Davranış",
          "availability": "Kullanılabilirlik",
          "availabilityDescription": "Retained çevrimiçi/çevrimdışı köprü durumu.",
          "state": "Basit durum",
          "stateDescription": "Retained makine tarafından okunabilir alarm durumu.",
          "status": "Zengin durum",
          "statusDescription": "Panolar ve paneller için retained JSON durumu.",
          "events": "Olay akışı",
          "eventsDescription": "Retained olmayan alarm, güvenlik, entegrasyon ve isteğe bağlı sensör olayları.",
          "commands": "Komutlar",
          "commandsDescription": "RUBISE tarafından alınan ve doğrulanan retained olmayan istekler.",
          "commandResults": "Komut sonuçları",
          "commandResultsDescription": "request_id ile ilişkilendirilmiş retained olmayan kabul edildi veya reddedildi sonucu.",
          "sensorEvents": "Genel sensör olayları",
          "sensorEventsDescription": "RUBISE tarafından alınan retained olmayan normalleştirilmiş sensör JSON'u.",
          "retainWarning": "Güncel bir anlık görüntü yararlı olduğunda kullanılabilirliği, durumu ve durum bilgisini retained olarak tutun. Komutları, genel sensör olaylarını veya etiket taramalarını asla retained olarak tutmayın."
        },
        "direction": {
          "inbound": "İstemci → RUBISE",
          "outbound": "RUBISE → aracı"
        },
        "genericSensors": {
          "title": "Genel sensör olayları",
          "description": "Yayıncı bir kimlik, tür, olay ve durum içeren eksiksiz bir normalleştirilmiş sensör nesnesi gönderebildiğinde sensor_event kullanın.",
          "enabled": "Genel sensör olayı alımı şu anda etkin.",
          "disabled": "Genel sensör olayı alımı şu anda devre dışı. Test etmeden önce Sensörler altından etkinleştirin.",
          "distinction": "Genel sensör olayları zaten normalleştirilmiş bir RUBISE olayını tanımlar. Sensör başına bağlamalar ise bir cihazın mevcut basit durum veri yükünü bu normalleştirilmiş biçime çevirir."
        },
        "bindings": {
          "title": "Sensör başına MQTT bağlamaları",
          "description": "MQTT durum bağlamaları, Sensörler sekmesinde yönetilen sensörlerde yapılandırılır. Mevcut bir cihaz konusuna abone olur ve metin veya JSON durumunu bir RUBISE sensör olayına çevirir.",
          "openSensors": "Sensörleri aç",
          "stepNew": "Yeni bir MQTT sensörü için Sensörler → MQTT Sensörleri → MQTT Sensörü Ekle'yi açın.",
          "stepExisting": "Mevcut bir yönetilen sensör için onu düzenleyin ve bir MQTT durum konusu bağlaması ekleyin.",
          "stepConfigure": "Tam konuyu, veri yükü biçimini, QoS'u, kabul edilen değerleri, JSON yollarını ve retained mesaj ilkesini ayarlayın.",
          "stepReload": "Değişen bir abonelik henüz etkin değilse sensörü kaydedin ve MQTT köprüsünü yeniden yükleyin.",
          "choose": "Yapılandırılmış bağlama",
          "topic": "Tam konu",
          "format": "Biçim ve QoS",
          "acceptedActive": "Açık / etkin değerler",
          "acceptedInactive": "Kapalı / etkin değil değerleri",
          "paths": "JSON yolları: durum={{state}}, sensör kimliği={{id}}, gerekli kimlik={{match}}. Bunlar basit nokta yollarıdır, tam JSONPath değildir.",
          "mapping": "Metin veri yükü listeleri tam ve büyük/küçük harfe duyarlıdır. Kontak sensörleri açık/kapalı değerlerini kontak durumlarına eşler; hareket ve diğer sensörler, yönetilen sensör türünü kullanarak yapılandırılmış etkin/etkin değil değerlerini eşler.",
          "observability": "Reddedilen bağlama veri yükleri alarmı asla tetiklemez. Güvenli nedenler günlüğe yazılır ve olay yayınlama kullanılabilirse olay akışında MQTT_SENSOR_EVENT_REJECTED yayınlanır; PIN'ler ve kimlik bilgisi gizli bilgileri dahil edilmez.",
          "noBindings": "Yapılandırılmış MQTT durum bağlaması yok. Birini oluşturmak için Sensörleri Aç'ı kullanın, ardından uyarlanmış örnekler için buraya dönün.",
          "bridgeDisabled": "MQTT köprüsü devre dışı.",
          "globalDisabled": "Genel MQTT sensör bağlamaları devre dışı.",
          "sensorDisabled": "Yönetilen sensör devre dışı.",
          "bindingDisabled": "Bu bağlama devre dışı.",
          "topicMissing": "Bu bağlamanın konusu yok.",
          "wildcardTopic": "Sensör bağlamaları için joker karakterli konulara izin verilmez.",
          "reservedTopic": "Bu konu ayrılmış bir RUBISE konusuyla çakışıyor.",
          "ready": "Bu bağlama abonelik için uygun.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT Etiket Okuyucuları",
          "description": "Bir Etiket Okuyucu tek bir tam konuya abone olur ve birleşik kimlik sistemine bir kimlik bilgisi sunar. Alarm komut konusuyla aynı şey değildir.",
          "choose": "Yapılandırılmış okuyucu",
          "topic": "Tam tarama konusu",
          "payload": "Veri yükü biçimi ve JSON yolu",
          "mode": "Okuyucu modu",
          "policy": "Kimlik doğrulama ve normalleştirme",
          "noReaders": "Yapılandırılmış MQTT Etiket Okuyucusu yok. Uyarlanmış bir örnek oluşturmak için Etiket Okuyucuları altından bir tane ekleyin.",
          "safety": "Bilinmeyen kimlik bilgileri varsayılan olarak hiçbir şey yapmaz. Retained taramalar reddedilir, tekrarlanan olay kimlikleri ve beklemeler yinelemeleri önler ve herhangi bir alarm eylemi yine normal yetkilendirme hattını kullanır."
        },
        "examples": {
          "subscribeStatus": "Zengin duruma abone ol",
          "subscribeResults": "Komut sonuçlarına abone ol",
          "publishCommand": "Seçilen komutu yayınla",
          "publishSensorEvent": "Genel sensör olayını yayınla",
          "publishBindingActive": "Açık veya etkin bağlama durumunu yayınla",
          "publishBindingInactive": "Kapalı veya etkin olmayan bağlama durumunu yayınla",
          "publishTagScan": "Etiket Okuyucu taramasını yayınla"
        },
        "rejections": {
          "reason": "Neden",
          "meaning": "Anlamı",
          "action": "Nelere bakılmalı",
          "effect": "Alarm etkisi",
          "invalidPayload": "JSON veya veri yükü ayrıştırma başarısız oldu.",
          "notMapped": "Gözlemlenen durum yapılandırılmış veri yükü listelerinden hiçbiriyle eşleşmedi.",
          "idMismatch": "Paylaşılan konudaki bir JSON mesajı farklı bir sensör kimliğine ait.",
          "retained": "Aracı mesajı retained olarak işaretledi ve güvenlik ilkesi onu reddetti.",
          "internal": "Normalleştirilmiş sensör hattı kullanılamıyordu veya işleme başarısız oldu.",
          "noSubscription": "Abonelik yok",
          "noSubscriptionMeaning": "Köprü, genel bağlama, sensör, bağlama veya konu etkin olmadığı için RUBISE mesajı hiç almadı.",
          "checkJson": "JSON'u ve yapılandırılmış nokta yollarını doğrulayın.",
          "checkLists": "Yazımı ve büyük/küçük harfi kabul edilen değerlerle tam olarak eşleştirin.",
          "checkId": "json_sensor_id_path ve match_sensor_id'yi kontrol edin.",
          "publishWithoutRetain": "Retain işareti olmadan yayınlayın.",
          "checkLogs": "Güvenli Home Assistant günlüklerini ve köprü kullanılabilirliğini inceleyin.",
          "reload": "Tüm kapıları etkinleştirin, ayrılmamış tam bir konu kullanın ve köprüyü yeniden yükleyin.",
          "noTrigger": "Reddedildi; alarm tetiklenmez.",
          "intentionalIgnore": "Bu bağlama için yok sayıldı.",
          "notReceived": "Sensör hattına hiçbir olay ulaşmaz."
        },
        "troubleshooting": {
          "title": "Sorun giderme ve güvenlik",
          "unavailable": "MQTT kullanılamıyor, Home Assistant'ın bir aracıya bağlı olmadığı veya MQTT entegrasyonunun yüklenmediği anlamına gelir.",
          "noResult": "Komutlar sonuç üretmiyorsa önce abone olun, tam geçerli konuları doğrulayın, komut sonuçlarını etkinleştirin ve kaynağa izin verildiğini doğrulayın.",
          "invalidPayload": "Üretim için gerçek JSON kullanın. PowerShell kullanıcıları tırnak soyulmasını önlemek için ConvertTo-Json'ı tercih etmelidir.",
          "retained": "İstemcileri yeniden bağlamadan önce aracıdan retained komut, sensör veya tarama mesajlarını kaldırın.",
          "reload": "Abonelikler güncellenmiyorsa konuları, bağlamaları, okuyucuları veya Keşif ayarlarını değiştirdikten sonra MQTT köprüsünü yeniden yükleyin.",
          "privacy": "RUBISE yayınlanan sonuçlara veya normal tanılamaya PIN değerlerini, ham kimlik bilgilerini veya aracı parolalarını dahil etmez."
        }
      },
      "errors": {
        "actionFailed": "MQTT eylemi başarısız oldu."
      },
      "modern": {
        "editReader": "Okuyucuyu düzenle",
        "attention": "Dikkat gerekiyor",
        "bridgeHealth": "Köprü sağlığı",
        "section": "MQTT Yöneticisi bölümü",
        "subscriptions": "Abonelikler",
        "inbound": "Gelen özellikler",
        "security": "Güvenlik duruşu",
        "outbound": "Giden yayınlama",
        "summary": "MQTT işletim özeti",
        "collapseReader": "Okuyucu ayarlarını daralt",
        "outboundHelp": "RUBISE tarafından yayınlanan durum ve olay kanalları.",
        "noAttention": "Dikkat gerektiren MQTT yapılandırma uyarısı yok.",
        "attentionHelp": "İncelemeye değer ayarlar veya çalışma zamanı koşulları.",
        "securityHelp": "Yüksek etkili korumalar ve isteğe bağlı keşif davranışı.",
        "schemaHelp": "Geçerli RUBISE MQTT şeması ve yapılandırılmış konu kaydı.",
        "bridgeHealthHelp": "Home Assistant MQTT kullanılabilirliği ve geçerli RUBISE bağlantı özeti.",
        "advancedDescription": "Etkin şemayı, konu kaydını ve güvenli veri yükü örneklerini inceleyin.",
        "tagReadersDescription": "Kimlik bilgisi değerlerini ifşa etmeden güvenilir MQTT kimlik bilgisi okuyucularını yönetin.",
        "sensorsDescription": "Normalleştirilmiş sensör olaylarını alın ve sensör başına MQTT durum bağlamalarını yönetin.",
        "inboundHelp": "RUBISE tarafından kabul edilen komutlar, sensör olayları, bağlamalar ve kimlik bilgisi okuyucuları.",
        "discoveryDescription": "İsteğe bağlı Home Assistant MQTT Keşif varlıklarını yayınlayın ve uygun yönetilen sensör kaynaklarını seçin.",
        "publishingDescription": "Hangi RUBISE durum ve olay akışlarının yayınlanacağını ve retained durumun nasıl ele alınacağını seçin.",
        "overviewDescription": "Köprü sağlığını, giden yayınlamayı, gelen denetimleri ve güvenlik ayarlarını bir bakışta inceleyin.",
        "commandsDescription": "Mevcut yetkilendirme hattını kullanarak alarmı güvenilir bir MQTT komut konusu üzerinden denetleyin."
      },
      "sensorsTab": {
        "add": "MQTT sensörü ekle",
        "turnOn": "Aç",
        "listTitle": "MQTT sensörleri",
        "online": "Çevrimiçi",
        "offline": "Çevrimdışı",
        "silent": "Sessiz",
        "tamper": "Kurcalama",
        "healthSensors": "MQTT sensörleri",
        "listen": "Dinle",
        "lowBatteryCount": "Düşük pil",
        "healthTitle": "Sensör sağlığı",
        "state": "Durum: {{value}}",
        "edit": "Sensörler'de düzenle",
        "battery": "Pil %{{value}}",
        "batteryLow": "Düşük pil %{{value}}",
        "open": "MQTT sensörlerini aç",
        "lastMessage": "Son mesaj: {{value}}",
        "importZigbee2mqtt": "Zigbee2MQTT'den içe aktar",
        "genericTitle": "Gelişmiş: paylaşılan sensör olayı konusu",
        "empty": "Henüz MQTT sensörü yok. MQTT sensörü ekle'yi kullanın.",
        "healthHelp": "MQTT sensörlerinin çevrimiçi durumu, pili ve sessizliği.",
        "inputOff": "MQTT sensör girişi kapalı, bu yüzden MQTT sensörleri yok sayılıyor.",
        "summary": "Sensörler: {{sensors}} · Çevrimiçi: {{online}} · Çevrimdışı: {{offline}} · Dikkat gerektiren: {{attention}}",
        "description": "MQTT üzerinden bildirim yapan sensörler ve sağlıkları. Sensörleri buradan veya Sensörler'den ekleyin."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Dışarıda kur",
          "arm_home": "Evde kur",
          "arm_night": "Gece kur",
          "arm_vacation": "Tatil kur",
          "arm_custom_bypass": "Özel atlama kur",
          "disarm": "Devre dışı bırak"
        },
        "compatible": "Uyumlu",
        "title": "Komut biçimi",
        "strict": "Katı (RUBISE)",
        "shellExample": "Komut satırı testi",
        "haExample": "Home Assistant MQTT alarm paneli",
        "stateNames": "Durum konusundaki durum adları",
        "help": "Komut konusunun neyi kabul edeceğini seçin.",
        "payloadNames": "Komut adları (standart adlar için boş bırakın)",
        "disarmNeedsCode": "Uyumlu modda devre dışı bırakma her zaman kod ister.",
        "stateNamesHelp": "Home Assistant'ın durum adlarını (armed_away, disarmed…) yayınlamak için boş bırakın. Yalnızca tuş takımınız farklı bir ad bekliyorsa bir ad ayarlayın.",
        "strictHelp": "Her kurma veya devre dışı bırakma bir istek kimliği ve bir geçerlilik süresi içermelidir. Tekrarlanan veya geç mesajlar reddedilir. Bunu kendi otomasyonlarınız ve RUBISE cihazları için kullanın.",
        "compatibleHelp": "Standart MQTT alarm tuş takımlarının gönderdiklerini kabul eder: düz ARM_AWAY veya DISARM ya da komut ve kod içeren JSON. Bunu Home Assistant'ın MQTT alarm paneli, Alarmo tarzı tuş takımları ve duvar tabletleri için kullanın.",
        "compatibleRisk": "Bu konuya yayın yapabilen herkes komut deneyebilir. Bu modda devre dışı bırakma her zaman kod ister ve yanlış kodlar PIN kilitlemesine sayılır. Aracınızı kullanıcı adı ve parolayla koruyun."
      },
      "getStarted": {
        "fix": {
          "zones": "Bölgeleri aç",
          "haMqtt": "MQTT'yi kur",
          "broker": "MQTT ayarlarını aç"
        },
        "status": {
          "broker": "Aracı bağlantısı kesildi",
          "haMqtt": "Home Assistant'ın MQTT entegrasyonu kurulu değil"
        },
        "steps": {
          "input": "MQTT sensör girişi açık",
          "haMqtt": "Home Assistant MQTT entegrasyonu",
          "sensors": "Eklenen MQTT sensörleri: {{count}}",
          "sensors_one": "Eklenen MQTT sensörleri: {{count}}",
          "broker": "MQTT aracına bağlı",
          "zones": "Bölgesi olan sensörler: {{total}} içinden {{count}}",
          "zones_one": "Bölgesi olan sensörler: {{total}} içinden {{count}}"
        },
        "title": "MQTT sensörleriyle başlayın",
        "help": {
          "input": "MQTT köprüsünü ve sensör başına bağlamaları açar.",
          "sensors": "Her sensörü tetiklerken yönlendirmeli kurulum dinler.",
          "haMqtt": "Ayarlar → Cihazlar ve hizmetler'den MQTT entegrasyonunu ekleyin.",
          "broker": "Aracın çalıştığını ve MQTT entegrasyonunun oturum açabildiğini kontrol edin.",
          "zones": "Bölgesi olmayan bir sensör her kurma modunda sayılır."
        },
        "description": "MQTT'siz bir durumdan evinizi koruyan sensörlere birkaç adım."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge dahili",
      "externalRfBridge": "RF Bridge harici",
      "mqtt": "MQTT",
      "haEntity": "HA Varlığı",
      "custom": "Özel",
      "unknown": "Bilinmiyor",
      "unmanaged": "Yönetilmeyen",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Devre dışı",
        "arming": "Kuruluyor",
        "arming_home": "Kuruluyor (evde)",
        "arming_away": "Kuruluyor (dışarıda)",
        "armed_home": "Kurulu (evde)",
        "armed_away": "Kurulu (dışarıda)",
        "armed_night": "Kurulu (gece)",
        "armed_vacation": "Kurulu (tatil)",
        "armed_custom_bypass": "Kurulu (özel atlama)",
        "pending": "Giriş gecikmesi",
        "triggered": "Tetiklendi",
        "unavailable": "Kullanılamıyor",
        "unknown": "Bilinmiyor",
        "lockedOut": "Kilitlendi"
      },
      "actions": {
        "armHome": "Evde kur",
        "armAway": "Dışarıda kur",
        "armNight": "Gece kur",
        "armVacation": "Tatil için kur",
        "armCustomBypass": "Özel kur",
        "disarm": "Devre dışı bırak",
        "clear": "Temizle",
        "enter": "Gir",
        "backspace": "Geri sil",
        "history": "Geçmiş",
        "guidedTest": "Yönlendirmeli alarm testini çalıştır"
      },
      "timers": {
        "exit_delay": "Çıkış gecikmesi",
        "entry_delay": "Giriş gecikmesi",
        "trigger_timeout": "Alarm süresi",
        "lockout": "PIN kilidi"
      },
      "messages": {
        "ready": "Hazır",
        "readyToArm": "Kurmaya hazır",
        "sensorsActive": "{{count}} sensör etkin",
        "sensorsActive_one": "{{count}} sensör etkin",
        "noModesEnabled": "Etkin kurma modu yok. Modları RUBISE Home Alarm'da yapılandırın.",
        "enterPin": "PIN girin",
        "pinRequired": "PIN gerekli",
        "wrongPin": "Yanlış PIN",
        "pinLocked": "PIN kilitli",
        "commandAccepted": "Komut kabul edildi",
        "commandUnavailable": "Komut kullanılamıyor",
        "commandNotAllowed": "Komuta izin verilmiyor",
        "missingCode": "PIN gerekli",
        "invalidPayload": "Geçersiz komut veri yükü",
        "triggeredBy": "Tetikleyen: {{sensor}}",
        "recentActivity": "Son etkinlik",
        "activeSensors": "Etkin sensörler",
        "lastAction": "Son eylem",
        "sourceHealth": "Kaynak durumu",
        "configError": "Bu kart için bir alarm_control_panel varlığı yapılandırın.",
        "eventsUnavailable": "Canlı güncellemeler kullanılamıyor; yoklamaya geçmek gerekebilir.",
        "safetyGestureEnabled": "Güvenlik hareketi etkin"
      },
      "editor": {
        "layout": "Düzen",
        "autoProfile": "Otomatik profil",
        "updateMode": "Güncelleme modu",
        "pinEntryMode": "PIN girişi modu",
        "showRecentSensors": "Son sensörleri göster",
        "showActiveSensors": "Etkin sensörleri göster",
        "showZones": "Bölgeleri göster",
        "showSourceHealth": "Kaynak durumunu göster",
        "sosEnabled": "Güvenlik hareketi",
        "sosGesture": "Hareket",
        "sosHoldSeconds": "Basılı tutma (sn)",
        "activityTimeFormat": {
          "label": "Etkinlik zamanı",
          "elapsed": "Ne kadar önce",
          "clock": "Saat",
          "both": "Her ikisi"
        },
        "moreViewMode": {
          "label": "Diğer ayrıntılar görünümü",
          "takeover": "Kart ekranı",
          "dialog": "Açılır pencere"
        },
        "iconUrl": {
          "label": "Özel simge URL'si",
          "description": "İsteğe bağlı görsel URL'si. Kullanılamazsa RUBISE amblemi kullanılır."
        },
        "hiddenAction": {
          "title": "Gizli eylem",
          "enabled": "Gizli eylemi etkinleştir",
          "description": "Görünür bir SOS düğmesi göstermeden acil durum/SOS eylemleri için isteğe bağlı gizli hareket.",
          "gesture": "Hareket",
          "gestures": {
            "disabled": "Devre dışı",
            "cornerTopLeft": "Sol üst köşeye basılı tut",
            "cornerTopRight": "Sağ üst köşeye basılı tut",
            "cornerBottomLeft": "Sol alt köşeye basılı tut",
            "cornerBottomRight": "Sağ alt köşeye basılı tut",
            "holdDisarm": "Basılı tut: Devre dışı bırak",
            "holdPinButton": "Tuş takımı düğmesine basılı tut"
          },
          "holdSeconds": "Basılı tutma süresi",
          "pinButton": "Tuş takımı düğmesi",
          "confirm": "Onay iste",
          "disarmWarning": "Devre dışı bırak düğmesi PIN onayı açıyorsa, yedek olarak bir tuş takımı düğmesi hareketi yapılandırın."
        },
        "language": {
          "label": "Dil",
          "auto": "Otomatik",
          "description": "Otomatik, varsa RUBISE panel dilini, yoksa Home Assistant dilini izler; son çare İngilizcedir."
        }
      },
      "pin": {
        "code": "Kod",
        "enterCode": "Kod girin",
        "enterCodeForAction": "Kod girin: {{action}}"
      },
      "status": {
        "ready": "Hazır",
        "readyToArm": "Kurmaya hazır",
        "protected": "Korunuyor",
        "stateUnavailable": "Durum kullanılamıyor",
        "alarmTriggered": "Alarm tetiklendi",
        "triggeredBy": "Tetikleyen: {{sensor}}",
        "entryDelay": "Giriş gecikmesi · {{time}}",
        "exitDelay": "Çıkış gecikmesi · {{time}}",
        "lockedOutRemaining": "Kilitli · {{time}}",
        "activeSensors": "{{count}} etkin sensör",
        "activeSensors_one": "{{count}} etkin sensör",
        "lastSensor": "Son sensör: {{sensor}}",
        "lastActivity": "Son etkinlik: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Etkin sensörler",
        "recentActivity": "Son etkinlik"
      },
      "sensors": {
        "more": "+ {{count}} daha",
        "more_one": "+ {{count}} daha",
        "noneActive": "Etkin sensör yok",
        "noRecentActivity": "Son etkinlik yok"
      },
      "more": {
        "showAll": "Tümünü göster",
        "back": "Geri",
        "close": "Kapat",
        "recentActivityTitle": "Son etkinlik",
        "activeSensorsTitle": "Etkin sensörler",
        "count": "{{count}} öğe",
        "count_one": "{{count}} öğe"
      },
      "hiddenAction": {
        "ready": "Eylem hazır",
        "confirm": "Onayla",
        "cancel": "İptal",
        "sent": "Eylem gönderildi",
        "failed": "Eylem başarısız oldu",
        "prompt": "Bu eylemi onaylayın veya iptal edin."
      },
      "sensorStates": {
        "open": "Açık",
        "closed": "Kapalı",
        "detected": "Algılandı",
        "clear": "Sakin",
        "active": "Etkin",
        "inactive": "Etkin değil",
        "wet": "Islak",
        "dry": "Kuru",
        "on": "Açık",
        "off": "Kapalı",
        "cleared": "Normale döndü",
        "alarm": "Alarm",
        "triggered": "Tetiklendi",
        "motion": "Hareket",
        "no_motion": "Hareket yok",
        "normal": "Normal",
        "idle": "Boşta",
        "activity": "Etkinlik"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Özel sensör"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Kabul edildi",
        "armingHome": "Kuruluyor (evde)",
        "armingAway": "Kuruluyor (dışarıda)",
        "armingNight": "Kuruluyor (gece)",
        "armingVacation": "Kuruluyor (tatil)",
        "armingCustom": "Kuruluyor (özel)",
        "disarmed": "Devre dışı bırakıldı",
        "sending": "Gönderiliyor...",
        "confirming": "Onaylanıyor...",
        "triggering": "Tetikleniyor...",
        "codeRequired": "Kod gerekli",
        "invalidCode": "Geçersiz kod",
        "lockedOut": "Kilitli - {{time}}",
        "commandNotAllowed": "Komuta izin verilmiyor",
        "cannotArmOpenSensors": "Kurulamıyor - sensörler açık",
        "alarmUnavailable": "Alarm kullanılamıyor",
        "commandRejected": "Komut reddedildi",
        "sosAcknowledged": "SOS kabul edildi",
        "sosCleared": "SOS çözüldü"
      },
      "settings": {
        "title": "Genel Bakış kartı",
        "description": "Genel Bakış sekmesinde gösterilen kompakt alarm kartını yapılandırın.",
        "theme": {
          "label": "Kart teması",
          "description": "Genel Bakış alarm kartında kullanılan renk stilini seçin.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Mavi",
            "noir": "Noir",
            "red": "Kırmızı",
            "gold": "Altın",
            "green": "Yeşil",
            "pink": "Pembe",
            "auto": "Otomatik"
          }
        },
        "matchThemeElements": {
          "label": "Kart denetimlerini temaya uydur",
          "description": "Seçilen tema rengini eylem düğmelerine, tuş takımı vurgularına, etkinlik panellerine, kenarlıklara ve parıltıya uygulayın. Kritik alarm durumları yine uyarı renklerini kullanır."
        },
        "themeGlow": {
          "label": "Tema parıltısı",
          "description": "Karta yumuşak bir parıltı ve tema renginde bir ton ekleyin. Sade bir kart için kapatın.",
          "options": {
            "off": "Kapalı",
            "soft": "Yumuşak",
            "full": "Tam"
          }
        },
        "showHeaderIcon": {
          "label": "Başlık simgesini göster",
          "description": "RUBISE amblemini veya kendi görselinizi kart başlığının yanında gösterin."
        },
        "activeSensorLimit": {
          "label": "Gösterilen etkin sensörler",
          "description": "Etkin Sensörler'i gizlemek için 0 yapın. Monitör veya duvar paneli düzenleri için daha yüksek değerler kullanın."
        },
        "recentActivityLimit": {
          "label": "Gösterilen son etkinlik",
          "description": "Son Etkinlik'i gizlemek için 0 yapın."
        },
        "keypadMode": {
          "label": "Tuş takımı davranışı",
          "description": "Her zaman göster seçeneği duvar panelleri için kullanışlıdır.",
          "options": {
            "auto": "Gerektiğinde göster",
            "always": "Tuş takımını her zaman göster",
            "hidden": "Tuş takımını gizle"
          }
        },
        "pinPromptArm": {
          "label": "Kurarken PIN istemi",
          "description": "Kartın kurmadan önce ne zaman PIN isteyeceğini belirler. Arka uç PIN denetimleri yine de geçerlidir."
        },
        "pinPromptDisarm": {
          "label": "Devre dışı bırakırken PIN istemi",
          "description": "Kartın devre dışı bırakmadan önce ne zaman PIN isteyeceğini belirler. Arka uç PIN denetimleri yine de geçerlidir."
        },
        "pinPrompt": {
          "options": {
            "system": "Alarm ayarlarını kullan",
            "always": "Her zaman önce sor",
            "onReject": "Yalnızca gerekirse sor"
          }
        },
        "fastFeedback": {
          "label": "Hızlı görsel geri bildirim",
          "description": "Home Assistant alarm durumunu onaylarken kartı hemen güncelleyin."
        },
        "showSensorSource": {
          "label": "Sensör kaynağını göster"
        },
        "showSensorDuration": {
          "label": "Sensör süresini göster"
        },
        "layout": {
          "label": "Kart düzeni",
          "description": "Genel Bakış alarm kartının ne kadar bilgi göstereceğini seçin.",
          "options": {
            "auto": "Otomatik",
            "compact": "Kompakt",
            "standard": "Standart",
            "monitor": "Monitör",
            "wallPanel": "Duvar paneli"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN onay ekranı",
          "description": "Korumalı alarm komutları gönderilmeden önce odaklı bir PIN onay ekranı gösterin."
        },
        "pinTakeoverTimeout": {
          "label": "PIN onay zaman aşımı",
          "description": "Onay ekranının otomatik olarak iptal olmadan önce ne kadar açık kalacağı."
        },
        "keypadButtonSize": {
          "label": "Tuş takımı düğme boyutu",
          "description": "Genel Bakış alarm kartında kullanılan tuş takımı düğme boyutunu seçin."
        },
        "keypadDensity": {
          "label": "Tuş takımı aralığı",
          "description": "Tuş takımının ne kadar sıkı aralıklı olacağını seçin."
        },
        "unavailableGrace": {
          "label": "Kullanılamama tolerans süresi",
          "description": "Home Assistant yeniden bağlanırken kartın son bilinen durumunu bu kadar saniye görünür tutun. Kullanılamıyor durumunu hemen göstermek için 0 yapın."
        },
        "sos": {
          "title": "SOS / Zorlama görünümü",
          "description": "Akıllı Alarm Kartı'nın etkin acil durum olaylarını nasıl göstereceğini denetleyin. Sessiz zorlama, açıkça etkinleştirilmedikçe gizli kalır.",
          "showSosIncidents": {
            "label": "SOS olaylarını göster",
            "description": "Görünür SOS veya sesli panik olaylarını kartta göster."
          },
          "showDuressIncidents": {
            "label": "Zorlama olaylarını göster",
            "description": "Sessiz zorlama olaylarını bu kartta göster. Paylaşılan veya herkese açık panolar için kapalı bırakın."
          },
          "showButton": {
            "label": "Görünür SOS düğmesini göster",
            "description": "Basılı tutarak onaylanan bir SOS düğmesi ekler. Yanlışlıkla panik eylemlerini önlemek için varsayılan olarak devre dışıdır."
          },
          "holdSeconds": {
            "label": "SOS düğmesi basılı tutma süresi",
            "description": "Onay görünmeden önce görünür SOS düğmesine ne kadar süre basılı tutulması gerektiği."
          },
          "showAcknowledge": {
            "label": "Kabul etme eylemini göster",
            "description": "Arka uç ilkesi izin verdiğinde kartın etkin olayları kabul etmesine izin ver."
          },
          "showClear": {
            "label": "Çözme eylemini göster",
            "description": "Arka uç ilkesi izin verdiğinde kartın etkin olayları çözmesine izin ver."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN onay ekranı",
        "pinTakeoverTimeout": "PIN onay zaman aşımı",
        "keypadButtonSize": "Tuş takımı düğme boyutu",
        "keypadDensity": "Tuş takımı aralığı",
        "advancedKeypad": "Tuş takımı seçenekleri",
        "keypadMode": "Tuş takımı davranışı",
        "activeSensorLimit": "Gösterilen etkin sensörler",
        "recentActivityLimit": "Gösterilen son etkinlik"
      },
      "keypad": {
        "size": {
          "auto": "Otomatik",
          "small": "Küçük",
          "medium": "Orta",
          "large": "Büyük",
          "xl": "Çok büyük",
          "custom": "Özel"
        },
        "density": {
          "compact": "Sıkı",
          "balanced": "Dengeli",
          "comfortable": "Rahat"
        }
      },
      "takeover": {
        "title": "Komutu onayla",
        "prompt": "Onaylamak için geçerli bir PIN girin: {{action}}",
        "cancel": "İptal",
        "ok": "Tamam",
        "timeout": "{{seconds}} sn içinde iptal edilir",
        "accepted": "Komut kabul edildi",
        "cancelled": "PIN girişi iptal edildi",
        "expired": "PIN girişi zaman aşımına uğradı",
        "invalidPin": "Geçersiz PIN",
        "lockedOut": "Kilitlendi",
        "commandRejected": "Komut reddedildi"
      },
      "layouts": {
        "monitorLabel": "Sensör monitörü",
        "recentCount": "{{count}} yeni",
        "recentCount_one": "{{count}} yeni"
      },
      "pin": {
        "sosControlGeneric": "Eylem kullanılabilir - denetim PIN'ini girin",
        "sosControlAcknowledge": "SOS etkin - kabul etmek için SOS denetim PIN'ini girin",
        "sosControlClear": "SOS etkin - çözmek için SOS denetim PIN'ini girin",
        "sosControlAcknowledgeThenClear": "SOS etkin - kabul etmek için SOS denetim PIN'ini girin. Çözmek için yeniden girin."
      },
      "unavailable": {
        "stateUnavailable": "Durum kullanılamıyor",
        "reconnecting": "Yeniden bağlanıyor...",
        "lastKnown": "Son bilinen",
        "reconnectingLastKnown": "Yeniden bağlanıyor... son bilinen durum gösteriliyor.",
        "commandNotSent": "Komut gönderilemedi. Home Assistant yeniden bağlanıyor."
      },
      "sos": {
        "title": "SOS olayı etkin",
        "duressTitle": "Acil durum olayı etkin",
        "active": "Etkin",
        "acknowledged": "Kabul edildi",
        "activeFor": "{{time}} süredir etkin",
        "source": "Kaynak: {{source}}",
        "acknowledge": "Kabul et",
        "acknowledgeWithPin": "PIN ile kabul et",
        "clear": "Çöz",
        "clearWithPin": "PIN ile çöz",
        "acknowledgeCommand": "SOS olayını kabul et",
        "clearCommand": "SOS olayını çöz",
        "noActiveIncident": "Etkin SOS olayı yok",
        "button": "SOS",
        "buttonAria": "SOS acil durumunu başlatmak için basılı tutun",
        "buttonHold": "{{seconds}} sn basılı tut",
        "behaviors": {
          "silent_duress": "Sessiz zorlama",
          "silent_disarm": "Sessiz zorlama",
          "loud_panic": "Sesli panik",
          "incident_only": "Yalnızca olay",
          "trigger_alarm": "Alarmı tetikle",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Hâlâ açık",
        "consequenceBypass": "Alarm kurulurken hâlâ açıksa, kapanana kadar atlanırlar.",
        "consequenceViolation": "Alarm kurulurken hâlâ açıksa, alarmı tetiklerler.",
        "armAnyway": "Yine de kur",
        "cancel": "İptal",
        "cancelled": "Kurma iptal edildi.",
        "armingWithOpen": "Kuruluyor. Hâlâ açık: {{sensors}}",
        "bypassed": "Kapanana kadar atlandı: {{sensors}}",
        "verificationFailed": "Kapılar ve pencereler doğrulanamadı.",
        "unavailableSensor": "{{name}} (kullanılamıyor)"
      }
    },
    "alarmCard": {
      "title": "Alarm Kartı",
      "description": "RUBISE kart kaynağını kaydedin, pano şablonlarını kopyalayın ve az yapılandırılmış kartlar için yedek varsayılanları yönetin.",
      "sections": {
        "appearance": {
          "title": "Yedek kart görünümü",
          "description": "RUBISE özel alarm kartının panolarda nasıl görüneceğini denetleyin."
        },
        "content": {
          "title": "Yedek pano içeriği",
          "description": "Kartta ne kadar sensör bilgisi görüneceğini seçin."
        },
        "keypad": {
          "title": "Yedek tuş takımı ve PIN",
          "description": "Kartın PIN girişini nasıl isteyeceğini ve göstereceğini yapılandırın."
        },
        "setup": {
          "title": "Akıllı kart kurulumu",
          "description": "Özel kart kaynağını kaydedin ve elle kurulum kılavuzunu inceleyin."
        },
        "manual": {
          "title": "Elle kurulum",
          "description": "Kartı kendiniz kurmayı tercih ediyorsanız kaynak URL'sini veya kart YAML'ını kopyalayın."
        }
      },
      "setupGuidance": {
        "title": "Kurulum kılavuzu",
        "description": "Kaynağı kaydedin, Home Assistant'ı yeniden başlatın veya yeniden yükleyin, ardından her RUBISE kartını pano kart düzenleyicisinden ekleyip yapılandırın.",
        "perCard": "Her pano kartının kendi düzeni, boyutu, teması, tuş takımı davranışı ve sensör görünümü olabilir.",
        "globalFallback": "Genel ayarlar yalnızca yedek varsayılanlardır. Karta özel ayarlar önceliklidir."
      },
      "templates": {
        "title": "Kart şablonları",
        "description": "Farklı pano türleri için başlangıç YAML yapılandırmasını kopyalayın.",
        "standard": "Standart pano kartı",
        "mobile": "Mobil kompakt kart",
        "wall": "Tablet / duvar paneli kartı",
        "monitor": "Sensör monitörü kartı",
        "compatibility": "Uyumluluk kartı",
        "copy": "YAML'ı kopyala",
        "copied": "Kopyalandı"
      },
      "everyday": {
        "description": "Her RUBISE kartı için varsayılanlar. Bir kart, bunları pano düzenleyicisinde geçersiz kılabilir."
      },
      "globalFallback": {
        "title": "Genel yedek varsayılanlar",
        "description": "Yalnızca tek tek RUBISE kartları kendi ayarlarını tanımlamadığında kullanılır. Cihaza özel düzenler için her kartı pano düzenleyicisinden yapılandırın.",
        "advanced": "Gelişmiş yedek varsayılanlar"
      },
      "smartSetup": {
        "title": "Akıllı RUBISE Home Alarm Kartı",
        "description": "RUBISE özel kart kaynağını kaydedin, ardından kartı panonuza eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
        "resource": {
          "title": "Kart kaynağı",
          "register": "Akıllı Kart kaynağını kaydet",
          "check": "Kaynağı denetle",
          "installed": "Yüklü",
          "missing": "Eksik",
          "reloadRequired": "Kaydedildi",
          "manualRequired": "Elle kurulum gerekli",
          "unknown": "Bilinmiyor",
          "registered": "Kaydedildi",
          "refreshNotice": "Kaynak kaydedildi. Pano düzenleyicisinde RUBISE kartını eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
          "reloadNotice": "Pano düzenleyicisinde RUBISE kartını eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
          "refreshHelp": "Kart, kart seçicide görünmüyorsa Home Assistant'ı yeniden başlatın veya yeniden yükleyin, ardından pano düzenleyicisini yeniden açın.",
          "refreshButton": "Home Assistant'ı yeniden yükle",
          "refreshConfirm": "Home Assistant şimdi yeniden yüklensin mi? Kaydedilmemiş pano düzenlemeleri kaybolabilir."
        },
        "suggestions": {
          "title": "Kurulum önerileri",
          "expert": {
            "title": "Uzman",
            "description": "Kart kaynağını kaydedin, ardından kartı istediğiniz herhangi bir panoya elle ekleyin."
          },
          "recommended": {
            "title": "Önerilen",
            "description": "RUBISE akıllı kartı ana alarm kartınız olarak kullanın. Kaynağı kaydettikten sonra Genel Bakış'a elle ekleyin. Yalnızca tek bir kartın görünmesini istiyorsanız varsayılan Home Assistant alarm kartını kendiniz kaldırabilir veya gizleyebilirsiniz."
          },
          "compatibility": {
            "title": "Uyumluluk",
            "description": "Her iki kartı da kullanın. Varsayılan Home Assistant alarm kartını görünür tutun ve RUBISE akıllı kartını yanına ekleyin."
          }
        },
        "manual": {
          "title": "Elle kart kurulumu",
          "subtitle": "Gelişmiş/elle kurulum için kaynak URL'si ve örnek YAML.",
          "resourceUrl": "Kaynak URL'si",
          "resourceType": "Kaynak türü",
          "module": "JavaScript modülü",
          "cardYaml": "Kart YAML'ı",
          "copyResource": "Kaynak URL'sini kopyala",
          "copyYaml": "Kart YAML'ını kopyala",
          "copied": "Kopyalandı"
        }
      },
      "header": {
        "title": "Alarm Kartı",
        "description": "RUBISE kart kaynağını kaydedin, Home Assistant'ı yeniden başlatın veya yeniden yükleyin, ardından her RUBISE kartını pano kart düzenleyicisinden ekleyip yapılandırın.",
        "guidance": "Her pano kartının kendi düzeni, boyutu, teması, tuş takımı davranışı ve sensör görünümü olabilir. Karta özel ayarlar önceliklidir."
      }
    },
    "severity": {
      "info": "Bilgi",
      "warning": "Dikkat",
      "critical": "Kritik",
      "emergency": "Acil durum"
    },
    "sos": {
      "title": "SOS / Zorlama",
      "description": "Sessiz tehdidi, panik eylemlerini, yalnızca acil durum kaynaklarını, olay bildirimlerini ve harici SOS otomasyon olaylarını yapılandırın.",
      "status": {
        "disabled": "Devre dışı",
        "ready": "Hazır",
        "active": "Etkin olay",
        "acknowledged": "Kabul edildi"
      },
      "profiles": {
        "duress": "Zorlama",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Sessiz zorlama",
        "loudPanic": "Sesli panik",
        "incidentOnly": "Yalnızca olay",
        "triggerAlarm": "Alarmı tetikle",
        "silentDuressDescription": "Gizli bir acil durum olayı oluştururken normal alarm yüzeylerini sakin tutar ve güvenilir hedeflere bildirim gönderir.",
        "loudPanicDescription": "Görünür bir acil durum olayı oluşturur ve acil durum bildirimleri gönderir. Sirenlerle veya acil durum eylemleriyle eşlenebilir.",
        "incidentOnlyDescription": "Alarm durumunu değiştirmeden bir SOS/Zorlama olayı oluşturur ve bildirir.",
        "triggerAlarmDescription": "Bir SOS/Zorlama olayı oluşturur ve alarmı normal alarm hattı üzerinden tetikler.",
        "silent_duress": {
          "label": "Sessiz zorlama",
          "description": "Gizli bir acil durum olayı oluştururken normal alarm yüzeylerini sakin tutar ve güvenilir hedeflere bildirim gönderir."
        },
        "loud_panic": {
          "label": "Sesli panik",
          "description": "Görünür bir acil durum olayı oluşturur ve acil durum bildirimleri gönderir. Sirenlerle veya acil durum eylemleriyle eşlenebilir."
        },
        "incident_only": {
          "label": "Yalnızca olay",
          "description": "Alarm durumunu değiştirmeden bir SOS/Zorlama olayı oluşturur ve bildirir."
        },
        "trigger_alarm": {
          "label": "Alarmı tetikle",
          "description": "Bir SOS/Zorlama olayı oluşturur ve alarmı normal alarm hattı üzerinden tetikler."
        }
      },
      "behavior": {
        "title": "Davranış",
        "guideTitle": "Davranış kılavuzu"
      },
      "fields": {
        "clearAtPanelHelp": "Bu ayar ne derse desin, zorlama veya SOS PIN'i bir olay başlatır, fiziksel panelde girilen normal bir PIN ise onu bitirir.",
        "enabled": "SOS / Zorlama'yı etkinleştir",
        "enabledHelp": "Acil durum PIN'lerinin, yapılandırılmış kaynakların, kart hareketlerinin ve donanım panellerinin SOS / Zorlama olayları oluşturmasına izin verir.",
        "defaultDuressBehavior": "Varsayılan Zorlama davranışı",
        "defaultDuressBehaviorHelp": "Sessiz zorlama, güvenilir hedeflere bildirim gönderirken normal alarm yüzeylerini sakin tutar.",
        "defaultSosBehavior": "Varsayılan SOS davranışı",
        "defaultSosBehaviorHelp": "Sesli panik açık acil durum sinyalleri içindir ve alarmı tetikleyecek şekilde yapılandırılabilir.",
        "blockAudibleDuringDuress": "Zorlama sırasında otomasyonları sessiz tut",
        "blockAudibleDuringDuressHelp": "Bir zorlama olayı etkinken otomasyonlar siren, hoparlör ve sesli mesaj gibi ses çıkaran adımları atlar. Işıklar, webhook'lar ve bildirimler yine çalışır. Bunu kapatırsanız bir otomasyon siren çaldırabilir ve birinin yardım istediğini açığa vurabilir.",
        "unknownSoundTitle": "RUBISE bu adımların ses çıkarıp çıkarmadığını bilemez",
        "unknownSoundBody": "Bu otomasyon adımları zorlama sırasında çalışmaya devam eder. Biri siren veya hoparlör çalıştırırsa birinin yardım istediğini açığa vurabilir. Her birini denetleyin ve ses çıkaran adımları kaldırın.",
        "unknownSoundMore": "Ve {{count}} tane daha.",
        "unknownSoundMore_one": "Ve {{count}} tane daha.",
        "includeDuressDetailsInEvents": "Olaylara zorlama ayrıntılarını ekle",
        "includeDuressDetailsInEventsHelp": "Varsayılan olarak kapalıdır; böylece Home Assistant olayları, MQTT ve ESPHome düğümleri zorlama olayını sıradan bir sessiz SOS olarak gösterir. Bunu yalnızca özel izleme için açın: Home Assistant olaylarına veya MQTT'ye abone olan herhangi bir şey tehdidin kullanıldığını görebilir. “SOS çözüldü” tepkileri, bu açık olsa bile zorlama olayı için asla çalışmaz."
      },
      "incident": {
        "title": "Geçerli olay durumu",
        "none": "Etkin SOS olayı yok.",
        "activeTitle": "Acil durum olayı etkin",
        "acknowledgedTitle": "Acil durum olayı kabul edildi",
        "started": "Başladı: {{time}}",
        "source": "Kaynak: {{source}}",
        "clearHelp": "Çözme, tekrarlanan bildirimleri durdurur ve acil durumu kimin çözdüğünü kaydeder.",
        "acknowledgedBy": "{{actor}} tarafından {{time}} saatinde kabul edildi",
        "acknowledgeHelp": "Kabul etme, bir yöneticinin olayı gördüğünü kaydeder. Olay çözülene kadar etkin kalır.",
        "acknowledgeDialogHelp": "Bu olayı kabul etmek için bir yönetici PIN'i veya etkin SOS olay denetimi PIN'i girin.",
        "acknowledgeAdminPinHelp": "Olayları kabul etmesine izin verilen bir yönetici PIN'i veya geçerli bir SOS olay denetimi PIN'i girin.",
        "clearAdminPinHelp": "Olayları çözmesine izin verilen bir yönetici PIN'i veya geçerli bir SOS olay denetimi PIN'i girin."
      },
      "pins": {
        "title": "PIN ayarları",
        "duressTitle": "Zorlama PIN'i",
        "duressDescription": "Birisi alarmı devre dışı bırakmaya zorlandığında bunu kullanın. Sistem normal şekilde devre dışı bırakılmış gibi görünebilir; bu sırada güvenilir kişilere sessizce bildirim gider ve bir Zorlama olayı kaydedilir.",
        "sosTitle": "SOS PIN'i",
        "sosDescription": "Bunu açık panik veya acil durum etkinleştirmesi için kullanın. Seçilen davranışa bağlı olarak sesli panik oluşturabilir, alarmı tetikleyebilir veya yalnızca olay olarak acil durum oluşturabilir.",
        "defaultWarning": "Varsayılan acil durum PIN'lerinin tahmin edilmesi kolaydır. SOS / Zorlama moduna güvenmeden önce Zorlama PIN'ini, SOS PIN'ini ve SOS olay denetimi PIN'ini değiştirin veya test için varsayılan PIN'lere izin vermek üzere \"Anlıyorum\" seçeneğini işaretleyin.",
        "newDuressPin": "Yeni Zorlama PIN'i",
        "newSosPin": "Yeni SOS PIN'i",
        "duressDefaultPin": "Varsayılan Zorlama PIN'i: {{pin}}",
        "sosDefaultPin": "Varsayılan SOS PIN'i: {{pin}}",
        "defaultPinHelp": "Acil durum moduna güvenmeden önce bu PIN'i değiştirin. Varsayılan acil durum PIN'leri etkinleştirmeden önce değiştirilmeli veya açıkça onaylanmalıdır.",
        "confirmDefaultPin": "Anlıyorum ve varsayılan acil durum PIN'lerine izin veriyorum",
        "incidentControlSection": "Olay denetimi",
        "incidentControlTitle": "SOS olay denetimi PIN'i",
        "incidentControlDescription": "Etkin bir SOS/Zorlama olayını normal alarm tuş takımından kabul etmek veya çözmek için kullanılan isteğe bağlı PIN. Bu PIN SOS'u tetiklemez. Yalnızca bir SOS/Zorlama olayı etkinken çalışır.",
        "incidentControlDefaultPin": "Varsayılan SOS olay denetimi PIN'i: {{pin}}",
        "incidentControlMode": "Bu PIN girildiğinde",
        "incidentControlModeHelp": "Bir SOS/Zorlama olayı etkinken bu PIN'in ne yapacağını seçin.",
        "incidentControlModeHelpAcknowledgeThenClear": "İlk geçerli giriş etkin olayı kabul eder ve hatırlatıcıları duraklatır. İkinci geçerli giriş onu çözer.",
        "incidentControlModes": {
          "disabled": "Hiçbir şey yapma / Devre dışı",
          "acknowledge": "Olayı kabul et",
          "clear": "Olayı çöz",
          "acknowledgeThenClear": "Önce kabul et, ikinci girişte çöz"
        },
        "newIncidentControlPin": "Yeni SOS olay denetimi PIN'i",
        "adminPinDialogHelp": "Bu acil durum PIN değişikliğini yetkilendirmek için mevcut bir yönetici PIN'i girin.",
        "defaultPinChanged": "Varsayılan PIN değiştirildi.",
        "offWarning": "SOS / Zorlama kapalı, bu yüzden bu PIN'ler henüz bir işe yaramaz."
      },
      "notifications": {
        "title": "Bildirimler ve yükseltme",
        "severity": "Önem düzeyi",
        "severityHelp": "SOS/Zorlama bildirimlerinin, cihaz başına ses, titreşim ve ses düzeyi geçersiz kılma kuralları dahil, mevcut bildirim motoru tarafından nasıl gönderileceğini denetler.",
        "repeatUntil": "Bildirimleri tekrarla",
        "repeatUntilHelp": "Acil durum hatırlatıcılarının ne zaman duracağını denetler.",
        "repeatInterval": "Tekrar aralığı (saniye)",
        "repeatIntervalHelp": "En az 30 saniye. Varsayılan 300 saniyedir.",
        "groupsHelp": "SOS / Zorlama olaylarını alan bildirim grupları.",
        "devicesHelp": "SOS / Zorlama olaylarını alan doğrudan bildirim cihazları.",
        "volumeOverrideTitle": "Ses düzeyi geçersiz kılma",
        "volumeOverrideHint": "Ses düzeyi geçersiz kılma, Bildirimler > Cihazlar bölümünde cihaz başına denetlenir.",
        "openDevices": "Bildirim cihazlarını aç",
        "peopleLabel": "Bilgilendirilecek kişiler",
        "peopleHelp": "Her kişiye, kendisine atanmış tüm telefonlardan bildirim gider. İki uygulamaya da sahip bir telefon yalnızca bir kez, RUBISE uygulaması üzerinden bilgilendirilir.",
        "personNoPhone": "Atanmış telefon yok. Kullanıcılar bölümünden bir telefon atayın.",
        "noPeople": "Henüz etkin kullanıcı yok. Kullanıcılar bölümünden kişi ekleyin.",
        "moreTargets": "Diğer hedefler",
        "moreTargetsCount": "Diğer hedefler ({{count}} seçili)",
        "moreTargetsCount_one": "Diğer hedefler ({{count}} seçili)",
        "moreTargetsHelp": "Kişi tabanlı olmayan kurulumlar için bildirim grupları ve tek tek telefonlar.",
        "volumeOverrideCompanionHint": "Yalnızca Companion uygulaması olan telefonlar için geçerlidir ve Bildirimler > Cihazlar bölümünde cihaz başına ayarlanır. RUBISE uygulaması olan telefonlar uygulamada ayarlanan alarm sesini kullanır."
      },
      "repeat": {
        "never": "Tekrarlama",
        "acknowledged": "Kabul edilene kadar",
        "cleared": "Çözülene kadar"
      },
      "sources": {
        "title": "Acil durum kaynakları",
        "description": "Özel sensörler ve donanım girişleri, normal alarm denetimi olmadan SOS / Zorlama olayları oluşturabilir.",
        "addTitle": "Acil durum kaynağı ekle",
        "editTitle": "Acil durum kaynağını düzenle",
        "profile": "Profil",
        "behavior": "Davranış",
        "participation": "Alarma katılım",
        "emergencyOnly": "Yalnızca acil durum kaynağı",
        "alsoAlarmSensor": "Alarm sensörü de",
        "emergencyOnlyHelp": "Yalnızca acil durum kaynakları, tetiklemeyen gizli bir SOS bölgesine taşınır. Aynı girişin normal alarm modlarına da katılması gerekiyorsa yalnızca \"Alarm sensörü de\" seçeneğini kullanın."
      },
      "actions": {
        "acknowledge": "Kabul et",
        "clearIncident": "Olayı çöz",
        "setDuressPin": "Zorlama PIN'i belirle",
        "setSosPin": "SOS PIN'i belirle",
        "addSource": "Kaynak ekle",
        "testDuress": "Zorlama olayını test et",
        "testSos": "SOS olayını test et",
        "setIncidentControlPin": "SOS denetim PIN'i belirle"
      },
      "recent": {
        "title": "Son olaylar",
        "empty": "Gösterilecek son olay yok.",
        "description": "Hızlı inceleme için son SOS/Zorlama etkinliği gösterilir. Bu liste temizlense bile denetim kayıtları saklanır.",
        "displayWindow": "Son olay görüntüleme aralığı",
        "displayWindowHelp": "Çözülen olayların bu listede ne kadar görünür kalacağını denetler. Denetim kayıtlarını silmez.",
        "displayWindow7": "7 gün",
        "displayWindow14": "14 gün",
        "displayWindow30": "30 gün",
        "displayWindowAll": "Tümü",
        "clear": "Son olayları temizle",
        "clearConfirmTitle": "Son olaylar temizlensin mi?",
        "clearConfirmBody": "Bu yalnızca çözülen olayları SOS / Zorlama son olaylar listesinden gizler. Denetim kayıtları ve alarm geçmişi saklanır.",
        "emptyAfterClear": "Çözülen olaylar denetim geçmişinde yine saklanır."
      },
      "audit": {
        "sos_triggered": "Olay oluşturuldu",
        "sos_cleared": "Olay çözüldü",
        "sos_acknowledged": "Olay kabul edildi",
        "sos_pin_changed": "SOS PIN'i değiştirildi",
        "duress_pin_changed": "Zorlama PIN'i değiştirildi",
        "sos_clear_policy_changed": "Çözme ilkesi değiştirildi",
        "ack_clear_pin_changed": "SOS olay denetimi PIN'i değiştirildi",
        "sos_acknowledged_by_incident_control_pin": "Olay, SOS olay denetimi PIN'i ile kabul edildi",
        "sos_cleared_by_incident_control_pin": "Olay, SOS olay denetimi PIN'i ile çözüldü",
        "sos_incident_control_pin_rejected": "SOS olay denetimi PIN'i reddedildi",
        "sos_notification_action_rejected": "SOS bildirim eylemi reddedildi",
        "sos_audible_action_blocked": "Otomasyon adımı zorlama sırasında sessiz tutuldu"
      },
      "errors": {
        "pinMin6": "Acil durum PIN'i en az 6 haneli olmalıdır",
        "pickSource": "Önce yönetilen bir acil durum kaynağı seçin",
        "confirmDefaultDuressPin": "Zorlama PIN'ini etkinleştirmeden önce onu değiştirin veya \"Anlıyorum\" seçeneğini işaretleyin.",
        "confirmDefaultSosPin": "SOS PIN'ini etkinleştirmeden önce onu değiştirin veya \"Anlıyorum\" seçeneğini işaretleyin.",
        "confirmDefaultIncidentControlPin": "SOS olay denetimi PIN'ini etkinleştirmeden önce onu değiştirin veya \"Anlıyorum\" seçeneğini işaretleyin."
      },
      "haEvents": {
        "title": "Home Assistant olayları",
        "description": "SOS/Zorlama olayları ayrıca Home Assistant olayları yayar; böylece ileri düzey kullanıcılar RUBISE Home Alarm dışında otomasyonlar oluşturabilir.",
        "expand": "Olay adlarını göster"
      },
      "incidents": {
        "duressCreated": "Zorlama olayı oluşturuldu",
        "sosCreated": "SOS olayı oluşturuldu",
        "cleared": "SOS olayı çözüldü",
        "acknowledged": "SOS olayı kabul edildi",
        "event": "SOS / Zorlama olayı",
        "testIncident": "Test olayı",
        "sourceLine": "Kaynak: {{source}}",
        "actorLine": "Kaynak: {{source}} · Yapan: {{actor}}",
        "statusCreated": "Etkin",
        "statusAcknowledged": "Kabul edildi",
        "statusCleared": "Çözüldü",
        "acknowledgeAdminPinHelp": "Olayları kabul etmesine izin verilen bir yönetici PIN'i veya geçerli bir SOS olay denetimi PIN'i girin.",
        "clearAdminPinHelp": "Olayları çözmesine izin verilen bir yönetici PIN'i veya geçerli bir SOS olay denetimi PIN'i girin.",
        "statusHeldBack": "Sessiz tutuldu"
      },
      "readiness": {
        "title": "Acil durum hazırlığı",
        "description": "Gerçek bir acil durumda SOS / Zorlama'ya güvenmeden önce bu denetim listesini kullanın. Yalnızca bir kılavuzdur; arka uç tüm güvenlik kurallarını yine de uygular.",
        "readyBadge": "Hazır",
        "summaryReady": "Temel SOS / Zorlama ayarları hazır görünüyor.",
        "summaryWarnings": "{{count}} öğenin, güvenilmeden önce incelenmesi gerekebilir.",
        "summaryWarnings_one": "{{count}} öğenin, güvenilmeden önce incelenmesi gerekebilir.",
        "privacyTitle": "Sessiz zorlama gizliliği",
        "privacyDesc": "Sessiz zorlama normal alarm yüzeylerini sakin tutar. Yönetici/yapılandırma arayüzü güvenlik ve denetim incelemesi için olayları yine de gösterebilir.",
        "systemEnabledTitle": "SOS / Zorlama etkin",
        "systemEnabledDesc": "Acil durum PIN'leri, kaynaklar, hareketler ve panel amaçları olay oluşturabilir.",
        "systemDisabledTitle": "SOS / Zorlama devre dışı",
        "systemDisabledDesc": "Özellik etkinleştirilene kadar acil durum sinyalleri SOS / Zorlama olayı oluşturmaz.",
        "duressReadyTitle": "Zorlama PIN'i hazır",
        "duressReadyDesc": "Zorlama PIN'i etkin ve varsayılan acil durum PIN'ini kullanmıyor.",
        "duressDefaultTitle": "Zorlama PIN'i hâlâ varsayılan",
        "duressDefaultDesc": "Gerçek kullanım için etkinleştirmeden önce Zorlama PIN'ini değiştirin veya varsayılanı açıkça onaylayın.",
        "duressDisabledTitle": "Zorlama PIN'i devre dışı",
        "duressDisabledDesc": "PIN ile zorla devre dışı bırakma tehdidi kapalı. Etkinse diğer acil durum kaynakları yine kullanılabilir.",
        "sosReadyTitle": "SOS PIN'i hazır",
        "sosReadyDesc": "SOS PIN'i etkin ve varsayılan acil durum PIN'ini kullanmıyor.",
        "sosDefaultTitle": "SOS PIN'i hâlâ varsayılan",
        "sosDefaultDesc": "Gerçek kullanım için etkinleştirmeden önce SOS PIN'ini değiştirin veya varsayılanı açıkça onaylayın.",
        "sosDisabledTitle": "SOS PIN'i devre dışı",
        "sosDisabledDesc": "SOS PIN'i ile açık acil durum etkinleştirme kapalı. Etkinse diğer acil durum kaynakları yine kullanılabilir.",
        "notificationsReadyTitle": "Bildirimler kullanılabilir",
        "notificationsReadyDesc": "SOS / Zorlama mevcut bildirim motorunu ve cihaz gönderim kurallarını kullanabilir.",
        "notificationsDisabledTitle": "Bildirimler devre dışı",
        "notificationsDisabledDesc": "Acil durum olayları yine kaydedilebilir, ancak bildirimler kimseye ulaşmayabilir.",
        "targetsReadyTitle": "Bildirim hedefleri seçildi",
        "targetsReadyDesc": "Yapılandırılmış gruplar veya cihazlar SOS / Zorlama bildirimlerini alır.",
        "targetsMissingTitle": "SOS / Zorlama hedefi seçilmedi",
        "targetsMissingDesc": "Güvenilir kişilerin uyarılması için en az bir bildirim grubu veya cihazı seçin.",
        "testReadyTitle": "Yakın zamanda test gönderildi",
        "testReadyDesc": "Denetim günlüğünde bir yapılandırma paneli SOS / Zorlama testi var.",
        "testMissingTitle": "Yakın zamanda test bulunamadı",
        "testMissingDesc": "Hedefleri ve cihaz gönderim davranışını yapılandırdıktan sonra bir test olayı gönderin.",
        "repeatReadyTitle": "Tekrar hatırlatıcıları etkin",
        "repeatReadyDesc": "Etkin olaylar yapılandırılmış durdurma koşuluna kadar tekrarlanır.",
        "repeatOffTitle": "Tekrar hatırlatıcıları kapalı",
        "repeatOffDesc": "Başka bir olay eylemi gerçekleşmedikçe acil durum bildirimleri bir kez gönderilir.",
        "clearProtectedTitle": "Çözmek için yönetici PIN'i gerekli",
        "clearProtectedDesc": "Etkin bir olayı çözmek yönetici onayı gerektirir.",
        "clearUnprotectedTitle": "Çözmek için yönetici PIN'i gerekmiyor",
        "clearUnprotectedDesc": "Olaylar yönetici PIN'i girmeden bu panelden çözülebilir.",
        "sourcesReadyTitle": "Acil durum kaynakları yapılandırıldı",
        "sourcesReadyDesc": "En az bir özel sensör veya donanım kaynağı olay oluşturabilir.",
        "sourcesMissingTitle": "Yapılandırılmış acil durum kaynağı yok",
        "sourcesMissingDesc": "Yalnızca acil durum PIN'lerini veya kart hareketlerini kullanıyorsanız sorun değil.",
        "warningBadgeOne": "1 öğe",
        "warningBadgeMany": "{{count}} öğe",
        "warningBadgeMany_one": "{{count}} öğe",
        "summaryWarningOne": "1 öğenin, güvenilmeden önce incelenmesi gerekebilir."
      },
      "testing": {
        "title": "Test ve gönderim önizlemesi",
        "summary": "Kimlerin bilgilendirileceğini önizleyin ve bilinçli test olayları gönderin.",
        "description": "SOS / Zorlama'ya güvenmeden önce bunu kullanın. Testler denetim girişleri oluşturur ama yapılandırma paneli testleri olarak işaretlenir.",
        "severity": "Önem düzeyi",
        "targets": "Bildirilecekler",
        "repeat": "Tekrar ilkesi",
        "lastTest": "Son test",
        "noLastTest": "Henüz test olayı gönderilmedi",
        "lastTestBadge": "Test edildi",
        "noTestBadge": "Test edilmedi",
        "noTargets": "Hedef seçilmedi",
        "moreTargets": "+ {{count}} tane daha",
        "moreTargets_one": "+ {{count}} tane daha",
        "deliveryTitle": "Cihaz gönderim davranışı",
        "deliveryDesc": "SOS / Zorlama, cihaz başına ses, titreşim, dil ve ses düzeyi geçersiz kılma ayarları dahil mevcut bildirim motorunu kullanır.",
        "confirm": "Bu, SOS / Zorlama olaylarını alan herkese gerçek bildirimler gönderir ve bir test olayı oluşturur. İşiniz bitince onu çözün.",
        "send": "Test gönder"
      },
      "escalation": {
        "summary": "SOS / Zorlama yükseltmesi Bildirimler'de yapılandırılır. Yalnızca yükseltme gecikmesinden sonra bir olay etkin kalırsa çalışır.",
        "openSettings": "Yükseltme ayarlarını aç"
      },
      "acknowledgement": {
        "title": "Kabul etme davranışı",
        "description": "Kabul etme, olayın görüldüğünü doğrular. Acil durumu kendi başına çözmez.",
        "stopReminders": "Kabul etme tekrarlanan hatırlatıcıları durdurur",
        "stopRemindersHelp": "Varsayılan olarak açık. Olay etkin kalır ama hatırlatıcı bildirimler kabul edildikten sonra durur.",
        "stopEscalation": "Kabul etme yükseltmeyi durdurur",
        "stopEscalationHelp": "Varsayılan olarak kapalı. İş akışınız kabul etmeyi yükseltmeyi durdurmak için yeterli saymıyorsa yükseltmeyi etkin bırakın.",
        "sendConfirmation": "Kabul etme onayı gönder",
        "sendConfirmationHelp": "Eylemli onaylar etkinse olayı kabul eden cihaza sonuç onayı geri gönderin.",
        "requirePin": "Kabul etmek için PIN iste",
        "requirePinHelp": "Etkinleştirildiğinde bu panelden kabul etmek bir yönetici PIN'i veya etkin SOS olay denetimi PIN'i gerektirir."
      },
      "recipients": {
        "title": "Kimlere haber verilir",
        "noOneElse": "Başka kimseye haber verilmez. Başka bir telefon veya kişi ekleyin.",
        "noOneElseHelp": "Yine de kaydedebilirsiniz. Tek kişilik bir ev sirenlere veya otomasyonlara güvenebilir.",
        "affected": "Etkilenen: {{ways}}",
        "checking": "Kimlere haber verileceği denetleniyor...",
        "unavailable": "Kimlere haber verileceği denetlenemedi.",
        "unavailableHelp": "Bu, kimseye haber verileceğini doğrulamaz.",
        "nobodyElse": "Başka kimse yok",
        "viaEscalation": "{{name}} (sonra, çözülmezse)",
        "noWays": "SOS'u başlatmanın henüz açık bir yolu yok.",
        "phoneWay": "{{name}} üzerinde SOS düğmesi",
        "pill": "Kimlere haber verildiğini denetle",
        "personNoPhone": "{{name}} adlı kişinin alarm bildirimi alabilen bir telefonu yok.",
        "personDisabled": "{{name}} devre dışı veya artık mevcut değil."
      },
      "guide": {
        "howItEnds": "Alarm zaten Devre dışı gösterse bile bir olayı bitirmek için duvar panelinde veya tuş takımında normal bir PIN girin.",
        "open": "Rehberli kurulum",
        "stepOf": "Adım {{step}} / {{total}}: {{title}}",
        "stepStart": "Nasıl başlar",
        "stepAction": "Ne yapar",
        "stepWho": "Kimlere haber verilir",
        "stepTest": "Güvenli test",
        "testHelp": "Bu, bu telefonlara bir test bildirimi gönderir. Siren, alarm ve olay yok.",
        "testSend": "Test gönder",
        "checkReceipts": "Teslim bilgilerini denetle",
        "sent": "Gönderildi",
        "received": "Alındı",
        "unknown": "Doğrulanmadı",
        "failed": "Alınmadı",
        "cooldown": "Birkaç saniye bekleyip yeniden deneyin.",
        "testFailed": "Test gönderilemedi."
      }
    },
    "setupWizard": {
      "title": "Rehberli Alarm Kurulumu",
      "description": "Kullanıcıları, bölgeleri, modları, bildirim hedeflerini, RUBISE App telefonlarını, SOS'u, Cihazları/kameraları ve bir sensör haritasını yapılandırın — tam sekmeler tek tık uzağınızda.",
      "loading": "Kurulum durumu yükleniyor...",
      "exit": "Kapat",
      "back": "Geri",
      "next": "İleri",
      "skip": "Şimdilik atla",
      "finish": "Kurulum incelemesini bitir",
      "notCompleted": "Kurulum sihirbazı henüz tamamlanmadı.",
      "lastCompleted": "Son tamamlanma: {{time}}",
      "stepProgress": "Adım {{current}} / {{total}}",
      "testResult": "{{status}}, {{time}}",
      "overviewPrompt": {
        "title": "Rehberli alarm kurulumunu bitirin",
        "description": "Kısa bir sihirbaz kullanıcıları, bölgeleri, kurma modlarını, bildirimleri, RUBISE App telefonlarını, SOS / Zorlama'yı, geçmişi, Cihazlar/kameraları ve sensörlerin nasıl eklendiğini denetler.",
        "start": "Rehberli kurulumu başlat",
        "dismiss": "Kapat"
      },
      "status": {
        "ready": "Hazır",
        "warning": "İnceleme gerekiyor",
        "missing": "Eksik",
        "optional": "İsteğe bağlı",
        "skipped": "Atlandı"
      },
      "overall": {
        "ready": {
          "title": "Kurulum hazır görünüyor",
          "description": "Gerekli alarm kurulum denetimleri geçti. İsteğe bağlı öğeler sonra da düzenlenebilir."
        },
        "warning": {
          "title": "Kurulum, incelenecek öğelerle kullanılabilir",
          "description": "Gerekli hiçbir kurulum öğesi eksik değil, ancak sisteme güvenmeden önce bir veya daha fazla alan test edilmeli veya gözden geçirilmeli."
        },
        "missing": {
          "title": "Kurulum için hâlâ gerekli öğeler var",
          "description": "Koruma için RUBISE Home Alarm'a güvenmeden önce eksik öğeleri tamamlayın."
        }
      },
      "steps": {
        "users": {
          "short": "Kullanıcılar",
          "title": "Kullanıcılar ve PIN'ler",
          "description": "Alarmı yönetebilecek ve kurtarabilecek en az bir etkin yönetici olduğundan emin olun.",
          "helper": "PIN veya desteklenen bir kimlik bilgisiyle yönetici kullanıcı oluşturun. PIN değerleri, Kullanıcılar sekmesiyle aynı güvenli kullanıcı API'leri üzerinden yazılır."
        },
        "zones": {
          "short": "Bölgeler",
          "title": "Alarm bölgeleri",
          "description": "Sensörlerin ait olduğu normal alarm alanlarını oluşturun.",
          "helper": "Bölgeleri gerçek alarm kapsamı için kullanın. Yalnızca uyarı ve yalnızca SOS alanları normal alarm tetiklemesinden ayrı kalır."
        },
        "sensors": {
          "short": "Sensörler",
          "title": "Sensörler",
          "description": "Yönetilen sensörleri inceleyin ve etkin sensörleri normal alarm bölgelerine atayın.",
          "helper": "Eşleştirme, bağlamalar ve inceleme kuyrukları görünür kalsın diye sensörler tam Sensörler sekmesinde yapılandırılır."
        },
        "modes": {
          "short": "Modlar",
          "title": "Kurma modları",
          "description": "Evde Kur veya Dışarıda Kur'un en az bir normal bölgeyi koruduğunu doğrulayın.",
          "helper": "Her kurma modunda hangi bölgelerin yer aldığını inceleyin. Sihirbaz yalnızca hazır olma durumunu denetler; alarmı kurmaz."
        },
        "notifications": {
          "short": "Hedefler",
          "title": "Bildirim hedefleri",
          "description": "En az bir etkin bildirim cihazı veya grubu yapılandırın (Home Assistant notify hizmetleri, HTML5 veya diğer hedefler).",
          "helper": "Bu adımı genel notify hizmetleri ve gruplar için kullanın. RUBISE App telefonları sonraki adımda Cihazlar altında kurulur."
        },
        "notification_test": {
          "short": "Bildirimi test et",
          "title": "Bildirim gönderim testi",
          "description": "Gönderimin çalıştığını doğrulamak için güvenli bir kurulum test bildirimi gönderin.",
          "helper": "Bu yalnızca bir test mesajı gönderir. Alarmı, SOS / Zorlama'yı, Sensör Uyarılarını veya tarifleri tetiklemez."
        },
        "history_card": {
          "short": "Geçmiş/kart",
          "title": "Geçmiş ve Akıllı Alarm Kartı",
          "description": "Net bir günlük denetim yüzeyiniz ve geçmişi inceleme yolunuz olduğundan emin olun.",
          "helper": "Genel Bakış bir durum panosudur. Akıllı Alarm Kartı denetim yüzeyidir, Geçmiş ise ayrıntılı olay günlüğüdür."
        },
        "review": {
          "short": "İnceleme",
          "title": "Hazır olma incelemesi",
          "description": "Kurulum özetini inceleyin ve sihirbazı bitirin.",
          "helper": "Sihirbazı tamamlamak, arayüz için bir hazır olma anlık görüntüsü saklar. Alarm durumunu veya davranışını değiştirmez."
        },
        "welcome": {
          "short": "Hoş geldiniz",
          "title": "Hoş geldiniz",
          "description": "Temel şeylerle başlayın; gelişmiş yapılandırma tek tık uzağınızda kalsın.",
          "helper": "Bu sihirbazı ilk çalıştırma kurulumu için kullanın. Ayrıntılı ince ayar gerektiğinde tam sekmeleri açın."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Zorlama",
          "description": "Acil durum PIN'lerini, sessiz tehdidi, panik davranışını ve bildirim hedeflerini inceleyin.",
          "helper": "SOS / Zorlama isteğe bağlıdır, ancak kimse ona güvenmeden önce acil durum davranışı bilinçli olmalıdır."
        },
        "mobile": {
          "short": "Telefonlar",
          "title": "RUBISE App / mobil telefonlar",
          "description": "Companion telefonlarını kaydedin; böylece bildirim hedefi olurlar ve daha sonra güvenli telefon eylemlerinin kilidini açabilirler.",
          "helper": "Telefonlar Cihazlar → Bildirim Cihazları altında kaydedilir. Bu adım bulut App Check'i yapılandırmaz."
        },
        "devices": {
          "short": "Cihazlar",
          "title": "Cihazlar ve kameralar",
          "description": "Telefonlar, kameralar, alarm eylemleri, olay kaynakları ve yaşam döngüsü araçları için Cihazlar merkezini kullanın.",
          "helper": "Burada kaydedilen kameralar, daha sonra Sensörler veya Bölgeler'de atayacağınız yönetilen Kamera Sensörleri oluşturur."
        },
        "sensors_guide": {
          "short": "Sensör haritası",
          "title": "Sensörler RUBISE'a nasıl girer",
          "description": "Sensörler Sensörler sekmesinde bulunur. RF Bridge, MQTT Yöneticisi, ESPHome Manager ve Kameralar bu kayıt defterini farklı şekillerde besler.",
          "helper": "Bu adım haritayı açıklar. Donanımı eşleştirmez veya sensör kayıtlarını düzenlemez."
        }
      },
      "actions": {
        "openUsers": "Kullanıcıları aç",
        "openZones": "Bölgeleri aç",
        "openSensors": "Sensörleri aç",
        "openRfBridge": "RF Bridge'i aç",
        "openModes": "Modları aç",
        "openNotifications": "Bildirimleri aç",
        "sendTestNotification": "Test bildirimi gönder",
        "openRecipes": "Tarifleri aç",
        "openAlarmCard": "Alarm Kartını aç",
        "openHistory": "Geçmişi aç",
        "openOverview": "Genel Bakış'ı aç",
        "openDevices": "Cihazları aç",
        "saveUser": "Kullanıcıyı kaydet",
        "updateUser": "Kullanıcıyı güncelle",
        "saveZone": "Bölgeyi kaydet",
        "saveMode": "Modu kaydet",
        "saveNotifyTarget": "Hedefi kaydet",
        "saveNotificationGroup": "Grubu kaydet",
        "saveHistoryCard": "Geçmiş ve kart ayarlarını kaydet",
        "openSos": "SOS / Zorlama'yı aç",
        "saveSos": "SOS / Zorlama temel ayarlarını kaydet",
        "openTab": "Sekmeyi aç",
        "markReviewed": "İncelendi olarak işaretle",
        "openMqttManager": "MQTT Yöneticisini aç",
        "openEsphomeManager": "ESPHome Manager'ı aç",
        "openMobileDevices": "Cihazları aç (telefonlar)",
        "openCameras": "Kameraları aç",
        "openAlarmActions": "Alarm Eylemlerini aç"
      },
      "fields": {
        "testTarget": "Hedefi test et",
        "severity": "Önem düzeyini test et",
        "userToEdit": "Düzenlenecek kullanıcı",
        "createNewUser": "Yeni kullanıcı oluştur",
        "userName": "Kullanıcı adı",
        "role": "Rol",
        "userEnabled": "Kullanıcı etkin",
        "pin": "PIN",
        "confirmPin": "PIN'i onayla",
        "adminPin": "Yönetici PIN'i",
        "zoneToEdit": "Düzenlenecek bölge",
        "createNewZone": "Yeni bölge oluştur",
        "zoneName": "Bölge adı",
        "zoneSensors": "Bu bölgedeki sensörler",
        "sensorToEdit": "Düzenlenecek sensör",
        "createNewSensor": "Yeni sensör oluştur",
        "sensorSource": "Sensör kaynağı",
        "sensorId": "Sensör kimliği",
        "sensorIdHelper": "entry_door gibi kararlı bir küçük harfli kimlik kullanın.",
        "sensorName": "Sensör adı",
        "sensorType": "Sensör türü",
        "zone": "Bölge",
        "noZone": "Henüz bölge yok",
        "recommendedHaSensor": "Önerilen Home Assistant sensörü",
        "chooseHaSensor": "Home Assistant sensörü seçin",
        "entityId": "Varlık kimliği",
        "mqttTopic": "MQTT konusu",
        "mqttTopicHelper": "Bu sensörün durumunu yayınlayan sensör başına konuyu kullanın.",
        "sensorEnabled": "Sensör etkin",
        "armMode": "Kurma modu",
        "modeLabel": "Mod etiketi",
        "triggerType": "Tetikleme türü",
        "exitDelay": "Çıkış gecikmesi",
        "entryDelay": "Giriş gecikmesi",
        "modeEnabled": "Mod etkin",
        "activeZones": "Etkin bölgeler",
        "notificationsEnabled": "Bildirimler etkin",
        "notifyService": "Notify hizmeti",
        "notifyServiceHelper": "Örnek: notify.mobile_app_pixel_9",
        "notifyName": "Hedef adı",
        "notificationLanguage": "Bildirim dili",
        "targetEnabled": "Hedef etkin",
        "groupName": "Grup adı",
        "actionType": "Eylem türü",
        "actionName": "Eylem hedefi adı",
        "actionEntityId": "Eylem varlık kimliği",
        "eventType": "Olay türü",
        "eventDataJson": "Olay verisi JSON",
        "actionTarget": "Eylem hedefi",
        "testAction": "Eylemi test et",
        "historyPanel": "Geçmiş panelini etkinleştir",
        "cardResourceUrl": "Akıllı Alarm Kartı kaynak URL'si",
        "sosEnabled": "SOS / Zorlama'yı etkinleştir",
        "defaultDuressBehavior": "Varsayılan Zorlama davranışı",
        "defaultSosBehavior": "Varsayılan SOS davranışı"
      },
      "empty": {
        "noNotificationTargets": "Etkin bildirim hedefi yok",
        "noneYet": "Henüz yok",
        "noSensors": "Henüz yönetilen sensör yok",
        "noZones": "Henüz normal bölge yok",
        "noActionTargets": "Henüz eylem hedefi yok"
      },
      "errors": {
        "loadFailed": "Rehberli kurulum durumu yüklenemedi.",
        "saveFailed": "Rehberli kurulum ilerlemesi kaydedilemedi.",
        "testFailed": "Kurulum testi gönderilemedi.",
        "nameRequired": "Ad gerekli.",
        "pinRequired": "PIN gerekli.",
        "pinMismatch": "PIN değerleri eşleşmiyor.",
        "adminPinRequired": "Yönetici PIN'i gerekli.",
        "userRequired": "Önce bir kullanıcı seçin.",
        "zoneNameRequired": "Bölge adı gerekli.",
        "sensorIdRequired": "Sensör kimliği gerekli.",
        "sensorIdFormat": "Sensör kimliği harf, rakam, alt çizgi ve tire içerebilir.",
        "sensorNameRequired": "Sensör adı gerekli.",
        "entityRequired": "Varlık kimliği gerekli.",
        "topicRequired": "MQTT konusu gerekli.",
        "notifyServiceRequired": "Notify hizmeti gerekli.",
        "groupNameRequired": "Grup adı gerekli.",
        "eventTypeRequired": "Olay türü gerekli.",
        "jsonRequired": "Olay verisi geçerli JSON olmalıdır. Veri gerekmiyorsa {} kullanın.",
        "actionTargetRequired": "Önce bir eylem hedefi seçin."
      },
      "metrics": {
        "users": "Kullanıcılar",
        "admins": "Yöneticiler",
        "admin_credentials": "Yönetici kimlik bilgileri",
        "normal_zones": "Normal bölgeler",
        "managed": "Yönetilen",
        "enabled": "Etkin",
        "assigned_enabled": "Atanmış etkin",
        "unassigned_enabled": "Atanmamış etkin",
        "rf_bridge_paired": "RF eşleştirilmiş",
        "armed_home_sensors": "Evde Kur sensörleri",
        "armed_away_sensors": "Dışarıda Kur sensörleri",
        "notifications_enabled": "Bildirimler etkin",
        "enabled_devices": "Etkin cihazlar",
        "groups": "Gruplar",
        "unavailable": "Kullanılamıyor",
        "ok": "Sonuç",
        "target_type": "Hedef türü",
        "target_id": "Hedef",
        "sent_devices": "Gönderilen cihazlar",
        "tested_at": "Test zamanı",
        "alarm_reactions": "Alarm tepkileri",
        "action_targets": "Eylem hedefleri",
        "last_test": "Son test",
        "history_enabled": "Geçmiş etkin",
        "smart_card_ready": "Akıllı kart hazır",
        "skipped": "Atlandı",
        "execution": "Yürütme",
        "message": "Mesaj",
        "enabled_modes": "Etkin modlar",
        "armed_home_zones": "Evde Kur bölgeleri",
        "armed_away_zones": "Dışarıda Kur bölgeleri",
        "sos_enabled": "SOS etkin",
        "duress_pin_enabled": "Zorlama PIN'i",
        "sos_pin_enabled": "SOS PIN'i",
        "companion_devices": "Companion telefonları",
        "pending_registrations": "Bekleyen kayıtlar",
        "active_registrations": "Etkin kayıtlar",
        "managed_cameras": "Yönetilen kameralar",
        "cameras": "Kameralar",
        "devices_reviewed": "İncelenen cihazlar",
        "enabled_managed": "Etkin sensörler"
      },
      "readiness": {
        "ready": "Geçerli yapılandırma bu denetimi geçiyor.",
        "warning": "Bu alan kullanılabilir ama gözden geçirilmeli veya test edilmeli.",
        "missing": "Alarma güvenmeden önce bu gerekli alanın hâlâ kurulması gerekiyor.",
        "optional": "Bu adım yalnızca bildirim veya elle kurulumlar için isteğe bağlıdır.",
        "skipped": "Bu adımı şimdilik atlamayı seçtiniz."
      },
      "saved": "Kaydedildi. Rehberli Kurulum hazır olma denetimlerini yeniledi.",
      "welcome": {
        "title": "RUBISE Home Alarm'ı sihirbazdan ayrılmadan kurun",
        "description": "Bu yardımcı; temel kullanıcıları, bölgeleri, modları, bildirim hedeflerini, RUBISE App telefon yolunu, SOS / Zorlama incelemesini, geçmiş ayarlarını, Cihazlar/kameralar rehberliğini ve panelin geri kalanında kullanılan bir sensör oryantasyonunu oluşturur.",
        "principle": "Sihirbaz normal sekmelerle aynı yapılandırmaya yazar. Yalnızca kurulum ilerlemesini ayrı saklar."
      },
      "lists": {
        "users": "Kullanıcılar",
        "zones": "Bölgeler",
        "sensors": "Sensörler",
        "notificationTargets": "Bildirim hedefleri",
        "actionTargets": "Eylem hedefleri",
        "credentials": "Kimlik bilgisi yeniden ilişkilendirme meta verileri",
        "companionTargets": "RUBISE App companion hedefleri",
        "cameras": "Yönetilen kameralar"
      },
      "direct": {
        "users": {
          "title": "Bir kullanıcı oluşturun veya düzenleyin",
          "enabledHelp": "Devre dışı kullanıcılar kayıtlı kalır ama alarmı çalıştıramaz.",
          "adminPinHelp": "Mevcut korumalı ayarlar yönetici onayı gerektirdiğinde gereklidir.",
          "firstAdminHelp": "Henüz RUBISE yöneticisi yok; bu yüzden mevcut bir yönetici PIN'i olmadan ilk yöneticiyi oluşturabilirsiniz. Yönetici profilleri her ayarı değiştirebilir ve yapılandırmayı uygulamadan açabilir. Günlük kullanım için Kullanıcı profili atayın."
        },
        "zones": {
          "title": "Normal bir alarm bölgesi oluşturun veya düzenleyin",
          "templates": {
            "entrance": "Giriş",
            "garage": "Garaj",
            "interior": "İç mekân",
            "outdoor": "Dış mekân",
            "perimeter": "Çevre"
          }
        },
        "sensors": {
          "title": "Yönetilen bir sensör oluşturun veya düzenleyin",
          "enabledHelp": "Devre dışı sensörler kayıtlı kalır ama kurma modlarına katılmaz.",
          "rfHelp": "RF eşleştirme, eşleştirme ayrıntıları incelemede kaybolmasın diye RF Bridge sekmesinde yapılır."
        },
        "modes": {
          "title": "Normal bir kurma modunu yapılandırın",
          "enabledHelp": "Devre dışı modlar kayıtlı kalır ama normal kurma eylemleri olarak kullanılamaz.",
          "advancedTitle": "Mod kapsamı",
          "advancedHelp": "Bu modun hangi bölgeleri koruyacağını seçin. Giriş ve çıkış gecikmeleri saniye cinsindendir."
        },
        "notifications": {
          "explanation": "Alarm olaylarının kişilere ulaşabilmesi için etkin bir bildirim hedefi veya grubu oluşturun.",
          "enabledHelp": "Bildirimleri kapatmak hedefleri kayıtlı tutar ama normal gönderimi durdurur.",
          "targetTitle": "Bir notify hizmeti veya genel hedef ekleyin",
          "targetEnabledHelp": "Devre dışı hedefler kayıtlı kalır ama gönderim için kullanılmaz.",
          "groupTitle": "Bir bildirim grubu ekleyin",
          "groupsExisting": "Mevcut gruplar Bildirimler > Gruplar'da listelenir.",
          "groupsEmpty": "Henüz yapılandırılmış bildirim grubu yok."
        },
        "actions": {
          "title": "Güvenli bir eylem hedefi ekleyin",
          "entityHelp": "light.hall, switch.siren, scene.night veya script.alert gibi denetlenebilir bir Home Assistant varlığı kullanın."
        },
        "history": {
          "explanation": "Geçmişi etkinleştirin ve Akıllı Alarm Kartı kaynağının panolar için kullanılabilir olduğundan emin olun.",
          "historyHelp": "Geçmiş, inceleme ve sorun giderme için kullanılan ayrıntılı olay günlüğünü saklar.",
          "cardHelp": "Kartı başka bir yerde barındırmıyorsanız yüklü Akıllı Alarm Kartı kaynak URL'sini kullanın."
        },
        "mobile": {
          "explanation": "RUBISE App, Cihazlar → Bildirim Cihazları altında kaydolur. Bağlandıktan sonra telefon bildirim hedefi olur ve kurulum hazır olma denetimlerinden sonra güvenli telefon eylemlerinin kilidini açabilir.",
          "statusTitle": "Telefon kayıt durumu",
          "empty": "Henüz bağlı RUBISE App companion bildirim hedefi yok.",
          "pendingHelp": "Cihazlar'da yönetici kurulumunu bekleyen kayıt sayısı: {{count}}.",
          "pendingHelp_one": "Cihazlar'da yönetici kurulumunu bekleyen kayıt sayısı: {{count}}.",
          "helper": "Gerekirse kullanıcıda kişisel telefon kaydına izin verin, ardından bekleyen kaydı Cihazlar → Bildirim Cihazları'nda tamamlayın."
        },
        "devices": {
          "explanation": "Cihazlar; telefonlar, kameralar, alarm eylemleri, olay kaynakları ve yaşam döngüsü araçları için merkezdir. Ağır kayıt işlemleri o sekmede kalır.",
          "hubTitle": "Cihazlar merkezi",
          "hubBody": "RUBISE App telefonları için Bildirim Cihazları'nı, algılama kaynakları için Kameralar'ı, sirenler/ışıklar/betikler için Alarm Eylemleri'ni ve özel girişler için Olay Kaynakları'nı kullanın.",
          "camerasTitle": "Kameralar",
          "camerasBody": "Home Assistant veya ONVIF kameralarını kaydedin, algılama kanallarını (örneğin Kişi) etkinleştirin, ardından ortaya çıkan Kamera Sensörlerini Sensörler veya Bölgeler'de atayın.",
          "camerasEmpty": "Henüz yönetilen kamera yok."
        },
        "sensorsGuide": {
          "title": "Sensörlerinizi ekleyin",
          "description": "Alarm yalnızca eklediğiniz sensörlere tepki verir. Sensörlerinizin nereden geldiğini seçin.",
          "pathsTitle": "Sensörler nereden gelir",
          "assignReminder": "Sensörler oluştuktan sonra bunları bölgelere atayın ve Evde Kur / Dışarıda Kur'un bu bölgeleri kapsadığını doğrulayın.",
          "paths": {
            "sensors": {
              "title": "Sensörler sekmesi",
              "body": "Home Assistant binary sensor'larını ve diğer varlıkları ekleyin, yönetilmeyen adayları inceleyin ve yönetilen sensör ayrıntılarını düzenleyin."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "RF sensörlerini burada eşleştirin. Eşleştirilen cihazlar Sensörler sekmesinde yönetilen RF sensörleri olarak görünür."
            },
            "mqtt_manager": {
              "title": "MQTT Yöneticisi",
              "body": "MQTT bağlamalarını ve keşfi etkinleştirin. Bağlı konular yönetilen MQTT sensörleri olur."
            },
            "esphome_manager": {
              "title": "ESPHome Manager",
              "body": "Tuş takımlarını, panelleri ve kimlik bilgisi okuyucularını oluşturun ve yönetin. Bu yol kapı/pencere sensörlerinden çok donanım/denetim içindir."
            },
            "cameras": {
              "title": "Cihazlar → Kameralar",
              "body": "Kamera algılama kanalları, atandığında tetikleyebilen veya uyarı verebilen yönetilen Kamera Sensörleri oluşturur."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Elle eklenen/özel sensör",
        "mqtt": "MQTT durum konusu",
        "ha_entity": "Home Assistant ikili sensörü"
      },
      "actionTypes": {
        "light": "Işık",
        "switch": "Anahtar",
        "siren": "Siren",
        "scene": "Sahne",
        "script": "Betik",
        "helper": "Yardımcı",
        "custom_event": "Özel olay"
      },
      "testActions": {
        "turnOn": "Aç",
        "turnOff": "Kapat",
        "toggle": "Değiştir"
      },
      "sos": {
        "explanation": "SOS / Zorlama yalnızca acil durum sinyallerini yönetir. Zorlama, gizli zorla devre dışı bırakma durumları içindir; SOS ise açık panik veya hemen yardım iş akışları içindir.",
        "enabledHelp": "Acil durum PIN'lerinin, yapılandırılmış kaynakların, kart hareketlerinin ve donanım panellerinin SOS / Zorlama olayları oluşturmasına izin verir.",
        "duressPinHelp": "Varsayılan Zorlama PIN'i: {{pin}}. Biri sizi devre dışı bırakmaya zorlarken kullanın; güvenilir kişilere sessizce bildirim gidebilir.",
        "sosPinHelp": "Varsayılan SOS PIN'i: {{pin}}. Davranışa bağlı olarak açık acil durum etkinleştirme, sesli panik, yalnızca olay günlüğü veya alarmı tetikleme için kullanın.",
        "defaultPinWarning": "Varsayılan acil durum PIN'lerinin tahmin edilmesi kolaydır. SOS / Zorlama moduna güvenmeden önce iki PIN'i de değiştirin veya test için varsayılanlara açıkça izin verin.",
        "adminPinHelp": "SOS / Zorlama ayarları güvenliğe duyarlı olduğundan gereklidir.",
        "behaviorGuide": "Davranış kılavuzu",
        "targetsConfigured": "SOS / Zorlama için seçilen bildirim grubu sayısı {{groups}}, doğrudan cihaz sayısı {{devices}}.",
        "inheritsNotificationTargets": "Henüz özel SOS / Zorlama hedefi seçilmedi. Yine de mevcut bildirim gönderim ayarlarını kullanabilir; etkin bildirim hedefi sayısı: {{count}}.",
        "inheritsNotificationTargets_one": "Henüz özel SOS / Zorlama hedefi seçilmedi. Yine de mevcut bildirim gönderim ayarlarını kullanabilir; etkin bildirim hedefi sayısı: {{count}}.",
        "noNotificationTargets": "Henüz yapılandırılmış etkin bildirim hedefi yok. SOS / Zorlama uyarılarına güvenmeden önce bir bildirim hedefi ekleyin."
      },
      "review": {
        "coreTitle": "Temel kurulum özeti",
        "optionalTitle": "İsteğe bağlı gelişmiş alanlar",
        "optionalDescription": "Bu sekmeler yararlıdır ama ilk çalıştırma kurulumunu bitirmek için gerekli değildir. Kurulumunuz daha derin ayar gerektirdiğinde açın.",
        "tabGuideTitle": "Her sekme ne yapar",
        "tabGuideDescription": "Bir ayarın nereye ait olduğunu bilmeniz gerektiğinde bu hızlı haritayı kullanın.",
        "status": {
          "configured": "Yapılandırıldı",
          "reviewed": "İncelendi",
          "notReviewed": "İncelenmedi",
          "available": "Kullanılabilir",
          "disabled": "Devre dışı"
        },
        "optionalDetails": {
          "configured": "Bu alanda yapılandırma var.",
          "notConfigured": "Henüz kurulum bulunamadı; yalnızca bu özelliğe ihtiyacınız varsa inceleyin.",
          "available": "Sonradan yapılandırmak için kullanılabilir.",
          "disabled": "Özellik devre dışı veya kullanılamıyor."
        },
        "tabs": {
          "overview": {
            "title": "Genel Bakış",
            "description": "Durum panosu, hazır olma özeti, dikkat gerektiren öğeler, son etkinlik ve kısayollar."
          },
          "users": {
            "title": "Kullanıcılar",
            "description": "Kişiler, yönetici PIN'leri, kimlik bilgileri, PIN kilitlemesi ve hesap erişimi."
          },
          "modes": {
            "title": "Modlar",
            "description": "Evde Kur, Dışarıda Kur, Gece, Tatil, gecikmeler ve bölge katılımı."
          },
          "zones": {
            "title": "Bölgeler",
            "description": "Giriş, çevre, iç mekân, garaj veya dış mekân gibi adlandırılmış alarm alanları."
          },
          "sensors": {
            "title": "Sensörler",
            "description": "Yönetilen alarm sensörü kayıt defteri. HA varlıkları buraya eklenebilir; RF, MQTT, ESPHome ve Kameralar bu listeyi besler."
          },
          "sensor_alerts": {
            "title": "Sensör Uyarıları",
            "description": "Ana alarm durumunu değiştirmeden bildirim gönderen yalnızca uyarı kuralları."
          },
          "sos": {
            "title": "SOS / Zorlama",
            "description": "Sessiz zorlama, panik davranışı, acil durum PIN'leri, kaynaklar, olaylar ve testler."
          },
          "notifications": {
            "title": "Bildirimler",
            "description": "Bildirim cihazları, grupları, kuralları, yükseltme, hatırlatıcılar ve mesaj şablonları."
          },
          "recipes": {
            "title": "Tarifler",
            "description": "Alarm tepkileri, zamanlanmış eylemler, tatil zamanlamaları ve alarm zamanlayıcı kısayolları."
          },
          "devices": {
            "title": "Cihazlar",
            "description": "Bildirim Cihazları (RUBISE App telefonları), Kameralar, Alarm Sensörleri, Alarm Eylemleri, Olay Kaynakları ve yaşam döngüsü araçları."
          },
          "mqtt_manager": {
            "title": "MQTT Yöneticisi",
            "description": "İsteğe bağlı MQTT yayınlama, komutlar, keşif ve MQTT ile çalışan sensörler."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Entegre RF eşleştirme, sensör tanıma, inceleme kuyrukları, tanılama ve içe/dışa aktarma."
          },
          "esphome_manager": {
            "title": "ESPHome Manager",
            "description": "Oluşturulan ESPHome alarm panelleri, tuş takımı amaçları, paneller ve cihaz durumu."
          },
          "alarm_card": {
            "title": "Alarm Kartı",
            "description": "Akıllı Alarm Kartı kurulumu, kaynaklar, pano davranışı ve görsel kart seçenekleri."
          },
          "system": {
            "title": "Sistem",
            "description": "Genel yapılandırma, yedekleme/geri yükleme, denetim günlüğü, rehberli kurulum ve bakım araçları."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Etkin",
        "disabled": "Devre dışı",
        "passwordSet": "Yönetici PIN'i veya yapılandırma parolası",
        "adminPinOnly": "Yalnızca yönetici PIN'i"
      },
      "dialog": {
        "title": "Yapılandırma değişikliğini yetkilendir",
        "description": "Yapılandırma Kilidi etkin. Bu tek değişikliği uygulamak için bir yönetici PIN'i veya Yapılandırma Kilidi parolası girin.",
        "placeholder": "Yönetici PIN'i veya Yapılandırma Kilidi parolası",
        "authorize": "Değişikliği yetkilendir",
        "invalidSecret": "Bu yönetici PIN'i veya Yapılandırma Kilidi parolası kabul edilmedi.",
        "lockedOut": "Başarısız denemelerden sonra yapılandırma değişiklikleri {{seconds}} saniye kilitlendi."
      },
      "system": {
        "title": "Yapılandırma Kilidi",
        "heading": "Her yapılandırma değişikliği için yetkilendirme iste",
        "description": "Etkinleştirildiğinde panel görünür kalır, ancak her kaydetme, silme, eşleştirme onayı, içe aktarma, sıfırlama veya kurulum değişikliği bir yönetici PIN'i veya Yapılandırma Kilidi parolası gerektirir. Bu bir oturumun kilidini açmaz.",
        "passwordStatus": "Yetkilendirme yöntemi",
        "lastAuthorized": "Son yetkilendirilen değişiklik",
        "lockoutUntil": "Başarısız yetkilendirme denemelerinden sonra yapılandırma değişiklikleri {{time}} tarihine kadar kilitli.",
        "noAuthorizer": "Etkinleştirmeden önce etkin bir yönetici PIN'i oluşturun veya bir Yapılandırma Kilidi parolası ayarlayın.",
        "enable": "Yapılandırma Kilidini etkinleştir",
        "disable": "Yapılandırma Kilidini devre dışı bırak",
        "setPassword": "Yapılandırma parolası ayarla",
        "changePassword": "Yapılandırma parolasını değiştir",
        "adminPin": "Yönetici PIN'i",
        "password": "Yapılandırma parolası",
        "confirmPassword": "Parolayı onayla",
        "editor": {
          "enable": "Bir yönetici PIN'i girin. Gelecekteki değişiklikler için bir Yapılandırma Kilidi parolası da ayarlayabilirsiniz.",
          "disable": "Yapılandırma Kilidini devre dışı bırakmak için bir yönetici PIN'i girin. İsteğe bağlı yapılandırma parolası tek başına bunu devre dışı bırakamaz.",
          "change_password": "Bir yönetici PIN'i girin, ardından yeni bir Yapılandırma Kilidi parolası ayarlayın. Yalnızca yönetici PIN'i kullanmak için parolayı boş bırakın."
        },
        "errors": {
          "adminPinRequired": "Bir yönetici PIN'i girin.",
          "passwordMismatch": "Parola onayı eşleşmiyor."
        }
      },
      "lockNow": "Şimdi kilitle",
      "applyMine": "Benimkini uygula",
      "useCurrent": "Güncel olanı kullan",
      "editHistory": "Son değişiklikler",
      "editingUntil": "Düzenleme {{time}} tarihine kadar kilitsiz",
      "runtimeDegraded": "Kaydedildi; çalışma zamanında uygulama başarısız oldu.",
      "auditPending": "Değişiklik işlendi; etkinlik kaydı kurtarma bekliyor. İşlemi tekrarlamayın.",
      "setupCodeUnavailable": "Sıfırlama zaten işlendi. Kurulum kodu yeniden görüntülenemez; gerekirse yeni bir sıfırlama başlatın.",
      "saving": "Kaydediliyor..."
    },
    "backup": {
      "title": "Yedekle / Geri yükle",
      "heading": "Yedekleme / Geri Yükleme Yardımcısı",
      "description": "Güvenli bir RUBISE Home Alarm yedeği dışa aktarın, içe aktarılan bir yedeği doğrulayın, bu sistemle karşılaştırın ve seçili bölümleri bilinçli olarak geri yükleyin.",
      "safety": {
        "title": "Güvenlik",
        "summary": "Gizli bilgiler varsayılan olarak hariç tutulur. Yapılandırma Kilidi etkinse geri yükleme için Yapılandırma Kilidi yetkilendirmesi gerekir.",
        "blocked": "Engellendi: {{blockers}}.",
        "ready": "Hazır: alarm ve güvenlik iş akışları boşta."
      },
      "actions": {
        "createBackup": "Yedek oluştur",
        "importBackup": "Yedeği içe aktar / karşılaştır",
        "download": "Yedeği indir",
        "validate": "Yedeği doğrula",
        "compare": "Geçerli kurulumla karşılaştır",
        "previewRestore": "Geri yüklemeyi önizle",
        "applyRestore": "Geri yüklemeyi uygula"
      },
      "export": {
        "scope": "Yedek kapsamı",
        "customSectionsHelp": "Hangi yapılandırma bölümlerinin dahil edileceğini tam olarak seçin.",
        "name": "Yedek adı",
        "note": "İsteğe bağlı not",
        "namePlaceholder": "Büyük yapılandırma değişikliğinden önce",
        "notePlaceholder": "Bu yedeğin neden oluşturulduğunu açıklayın"
      },
      "exportScope": {
        "full": "Tam yedek",
        "core": "Temel alarm kurulumu",
        "rfBridge": "Yalnızca RF Bridge",
        "notifications": "Bildirimler",
        "recipes": "Tarifler",
        "sosDuress": "SOS / Zorlama",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "ui": "Panel ve kart arayüzü",
        "custom": "Özel bölümler",
        "auditLog": "Yapılandırma Denetim Günlüğü"
      },
      "exportScopeDescriptions": {
        "full": "Desteklenen tüm yapılandırma bölümlerini, hassas gizli bilgiler kaldırılmış olarak içerir.",
        "core": "Kullanıcılar, kimlik bilgisi yeniden bağlama üst verileri, bölgeler, modlar ve yönetilen sensörler.",
        "rfBridge": "Eşleştirilmiş RF sensörleri, eşleştirme üst verileri ve RF Bridge ayarları.",
        "notifications": "Bildirim cihazları, gruplar, kurallar, Sensör Uyarıları ve mesaj şablonları.",
        "recipes": "Alarm tepkileri, zamanlamalar, eylem hedefleri ve akıllı kurma tetikleyicileri.",
        "sosDuress": "SOS / Zorlama ayarları ve kaynakları.",
        "esphomeManager": "ESPHome Manager ve oluşturucu yapılandırması.",
        "mqtt": "Gizli bilgiler olmadan MQTT köprü yapılandırması.",
        "ui": "Alarm Kartı, geçmiş paneli, dil, saat ve uyumluluk arayüzü ayarları.",
        "custom": "Yalnızca aşağıda seçilen bölümler.",
        "auditLog": "Arşivlenmiş yapılandırma denetim girdileri. Seçilmedikçe normal yedeklere dahil edilmez."
      },
      "sections": {
        "users": "Kullanıcılar",
        "zones": "Bölgeler",
        "modes": "Modlar",
        "sensors": "Sensörler",
        "sensorAlerts": "Sensör Uyarıları",
        "notifications": "Bildirimler",
        "notificationTemplates": "Bildirim şablonları",
        "recipes": "Tarifler",
        "smartArmTriggers": "Akıllı kurma tetikleyicileri",
        "sosDuress": "SOS / Zorlama",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Kartı",
        "history": "Geçmiş",
        "system": "Sistem",
        "auditLog": "Yapılandırma Denetim Günlüğü",
        "deviceCapabilities": "Cihaz yetenekleri",
        "mobileApp": "Mobil uygulama üst verileri (yeniden kayıt gerekir)",
        "credentials": "Kimlik bilgisi yeniden bağlama üst verileri",
        "guidedTest": "Yönlendirmeli alarm testini çalıştır",
        "escalation": "Yükseltme",
        "resourceLifecycle": "Kaynak yaşam döngüsü (kaldırılan ve geri yüklenen öğeler)"
      },
      "options": {
        "includeHistory": "Etkinlik/geçmiş kayıtlarını dahil et",
        "includeSosIncidents": "SOS olay arayüzü kayıtlarını dahil et",
        "includeRfEvidence": "RF Bridge kanıtlarını ve eşleştirme incelemelerini dahil et",
        "includeHashedCredentials": "Güvenli, özetlenmiş kullanıcı PIN kimlik bilgilerini dahil et",
        "hashedCredentialsWarning": "Özetlenmiş kullanıcı PIN'lerini yalnızca güvendiğiniz sistemler arasında taşırken dahil edin. Düz PIN'ler, Yapılandırma Kilidi parolaları, belirteçler ve ham kimlik bilgileri asla dışa aktarılmaz.",
        "secretSafety": "Taşınabilir yedekler PIN özetlerini, Yapılandırma Kilidi gizli bilgilerini, kimlik bilgisi özetlerini, belirteçleri, çalışma zamanı durumunu, olayları ve konum verilerini hariç tutar. Kimlik bilgisi üst verileri devre dışı geri yüklenir ve yeniden bağlanmalıdır.",
        "includeAuditLog": "Yapılandırma Denetim Günlüğünü dahil et",
        "includeRfDetail": "Saklanan eşleştirme incelemelerini ve RF patlamalarını ekler.",
        "includeAuditDetail": "Maskelenmiş yönetici yapılandırma denetim bölümünü ekler.",
        "includeSosDetail": "Taşınabilir gizli bilgi filtrelemesinden sonra saklanan olay kayıtlarını ekler.",
        "includeHistoryDetail": "Saklanan etkinliği, alarm olaylarını, bildirim teslimini ve koordinatsız ayrılış geçmişini ekler."
      },
      "import": {
        "file": "Taşınabilir yedek dosyası",
        "fileHelp": "Bir RUBISE .rubisebackup arşivi seçin. Bildirim dosyası, bölümleri, sağlama toplamları ve güvenlik sınırları karşılaştırmadan önce doğrulanır.",
        "pasteJson": "Yedek JSON'unu yapıştır",
        "placeholder": "Yedek JSON'unu buraya yapıştırın..."
      },
      "summary": {
        "valid": "Yedek arşivi geçerli",
        "invalid": "Yedek arşivi dikkat gerektiriyor",
        "created": "Oluşturuldu: {{time}}",
        "warnings": "Uyarılar",
        "errors": "Hatalar",
        "counts": {
          "users": "Kullanıcılar",
          "zones": "Bölgeler",
          "managedSensors": "Yönetilen sensörler",
          "rfBridgeSensors": "RF Bridge sensörleri",
          "notificationDevices": "Bildirim cihazları",
          "notificationRules": "Bildirim kuralları",
          "notificationTemplates": "Bildirim şablonları",
          "recipes": "Tarifler",
          "sosSources": "SOS kaynakları",
          "esphomeDevices": "ESPHome cihazları",
          "auditEntries": "Denetim girdileri",
          "registeredActionTargets": "Kayıtlı eylem hedefleri"
        }
      },
      "compare": {
        "ready": "Geri yükleme önizlemesi hazır",
        "blocked": "Geri yükleme önizlemesi engelleyen çakışmalar buldu",
        "description": "Geri yüklemeyi uygulamadan önce değişen bölümleri inceleyin.",
        "diff": "{{added}} eklendi · {{changed}} değişti · {{removed}} kaldırıldı",
        "status": {
          "missing": "Eksik",
          "unchanged": "Değişmedi",
          "changed": "Değişti",
          "added": "Eklendi"
        },
        "revisionBound": "Bu geri yükleme planı geçerli yapılandırmaya bağlıdır ve 15 dakika sonra sona erer."
      },
      "restore": {
        "title": "Yedeği geri yükle",
        "description": "Bölümleri seçin, değişiklikleri önizleyin ve uygulamadan önce RESTORE yazın. Geri yükleme, yapılandırmayı yalnızca bu açık onaydan sonra günceller.",
        "sectionsHelp": "Geri yüklenecek bölümleri seçin. Yedeğin yalnızca bir kısmına ihtiyacınız varsa riskli bölümlerin işaretini kaldırın.",
        "confirmationRequired": "Bu yedeği uygulamadan önce RESTORE yazın.",
        "mode": {
          "label": "Geri yükleme modu",
          "selective": "Seçerek değiştir",
          "mergeSafe": "Güvenli birleştir",
          "fullReplace": "Tam değiştirme"
        },
        "modeDescriptions": {
          "selective": "Yalnızca yedekteki seçilen bölümleri değiştirir.",
          "mergeSafe": "Eksik uyumlu öğeleri ekler ve bilinen çakışmaları engeller.",
          "fullReplace": "Seçilen bölümleri yedekte saklandığı haliyle aynen değiştirir."
        },
        "confirm": {
          "label": "Onay",
          "placeholder": "RESTORE yazın",
          "description": "Bu, yanlışlıkla geri yüklemeyi önler. Etkin alarm davranışı yedekleme yardımcısı tarafından doğrudan değiştirilmez."
        }
      },
      "results": {
        "exportReady": "Yedek indirmesi hazır.",
        "fileLoaded": "{{name}} yüklendi.",
        "restoreComplete": "{{count}} bölüm için geri yükleme tamamlandı.",
        "restoreComplete_one": "{{count}} bölüm için geri yükleme tamamlandı.",
        "restoreCleanupWarning": "Geri yükleme tamamlandı. Bazı depolama takip işleri dikkat gerektiriyor."
      },
      "errors": {
        "requestFailed": "Yedek isteği başarısız oldu.",
        "exportMissingBackup": "Dışa aktarma yanıtında bir yedek yoktu.",
        "fileReadFailed": "Seçilen yedek dosyası okunamadı.",
        "backupJsonRequired": "Bir yedek JSON dosyası seçin veya yapıştırın.",
        "invalidJson": "Yedek JSON'u geçersiz.",
        "noRestoreSections": "Geri yüklemek için en az bir bölüm seçin.",
        "archiveRequired": "Önce bir .rubisebackup dosyası seçin.",
        "archiveTooLarge": "Seçilen yedek 10 MB sınırını aşıyor.",
        "previewRequired": "Uygulamadan önce geri yüklemeyi yeniden önizleyin."
      },
      "recovery": {
        "create": "Yerel anlık görüntü oluştur",
        "title": "Yerel kurtarma anlık görüntüleri",
        "restore": "Seçilen anlık görüntüyü geri yükle",
        "created": "Yerel kurtarma anlık görüntüsü oluşturuldu.",
        "restored": "Yerel kurtarma anlık görüntüsü geri yüklendi.",
        "empty": "Kullanılabilir yerel kurtarma anlık görüntüsü yok.",
        "createConfirmation": "Yerel kurtarma anlık görüntüsü oluşturmak için CREATE yazın.",
        "restoreConfirmation": "Bir anlık görüntü seçin ve kurtarmak için RESTORE yazın.",
        "confirmation": "Yeni anlık görüntü için CREATE, seçilen anlık görüntü için RESTORE yazın",
        "description": "Özel, aynı kuruluma ait tam anlık görüntüler. Home Assistant'tan asla çıkmaz ve indirilemez."
      }
    },
    "auditLog": {
      "title": "Yapılandırma Denetim Günlüğü",
      "heading": "Yapılandırma değişikliklerini izle",
      "description": "RUBISE Home Alarm ayarlarını kimin, ne zaman ve hangi alanları değiştirdiğini inceleyin. Gizli bilgiler her zaman maskelenir.",
      "open": "Denetim günlüğünü aç",
      "close": "Denetim günlüğünü kapat",
      "empty": "Geçerli filtrelerle eşleşen yapılandırma denetim girdisi yok.",
      "loaded": "{{count}} denetim girdisi yüklendi.",
      "loaded_one": "{{count}} denetim girdisi yüklendi.",
      "exported": "Denetim günlüğü dışa aktarımı hazır.",
      "confirmPurge": "Seçilen saklama süresinden eski denetim girdileri temizlensin mi? Bu işlem yeni bir denetim girdisi oluşturur.",
      "purged": "{{count}} denetim girdisi temizlendi.",
      "purged_one": "{{count}} denetim girdisi temizlendi.",
      "filters": {
        "category": "Kategori",
        "actor": "Yapan",
        "dateRange": "Tarih aralığı",
        "search": "Ara"
      },
      "actions": {
        "refresh": "Yenile",
        "export": "Dışa aktar",
        "exportJson": "JSON olarak dışa aktar",
        "exportCsv": "CSV olarak dışa aktar",
        "purge": "Eski girdileri temizle",
        "viewDetails": "Ayrıntıları göster",
        "hideDetails": "Ayrıntıları gizle"
      },
      "settings": {
        "title": "Denetim ayarları",
        "enabled": "Denetim günlüğü etkin",
        "retentionDays": "Saklama süresi",
        "maxEntries": "En fazla girdi",
        "saved": "Denetim ayarları kaydedildi."
      },
      "retention": {
        "days": "{{days}} gün",
        "forever": "Süresiz"
      },
      "categories": {
        "users": "Kullanıcılar",
        "modes": "Modlar",
        "zones": "Bölgeler",
        "sensors": "Sensörler",
        "sensorAlerts": "Sensör Uyarıları",
        "notifications": "Bildirimler",
        "notificationTemplates": "Bildirim Şablonları",
        "recipes": "Tarifler",
        "smartArmTriggers": "Akıllı Kurma Tetikleyicileri",
        "sosDuress": "SOS / Zorlama",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Kartı",
        "system": "Sistem",
        "configLock": "Yapılandırma Kilidi",
        "backupRestore": "Yedekle / Geri yükle",
        "guidedSetup": "Yönlendirmeli Kurulum",
        "history": "Geçmiş",
        "auditLog": "Yapılandırma Denetim Günlüğü",
        "deviceCapabilityRegistry": "Cihaz Yetenek Kaydı",
        "guidedTest": "Yönlendirmeli alarm testini çalıştır"
      },
      "actor": {
        "system": "Sistem"
      },
      "details": {
        "action": "Eylem",
        "method": "Yöntem",
        "noFieldChanges": "Bu girdi için alan düzeyinde değişiklik kaydedilmedi."
      },
      "sensitive": {
        "changed": "Değişti",
        "set": "Ayarlı",
        "notSet": "Ayarlı değil"
      },
      "summary": {
        "updated": "Yapılandırma güncellendi",
        "created": "Yapılandırma oluşturuldu",
        "deleted": "Yapılandırma silindi",
        "enabled": "Yapılandırma etkinleştirildi",
        "disabled": "Yapılandırma devre dışı bırakıldı",
        "restored": "Yapılandırma geri yüklendi",
        "exported": "Yapılandırma dışa aktarıldı"
      },
      "errors": {
        "loadFailed": "Denetim günlüğü yüklenemedi.",
        "exportFailed": "Denetim günlüğü dışa aktarılamadı.",
        "purgeFailed": "Denetim günlüğü temizlenemedi.",
        "settingsFailed": "Denetim ayarları kaydedilemedi."
      }
    },
    "deviceCapabilities": {
      "title": "Cihaz Yetenek Kaydı",
      "description": "Denetlenebilir Home Assistant varlıklarını inceleyin, güvenilir eylem hedeflerini kaydedin ve alarm tariflerinin kullandığı eylemleri test edin.",
      "open": "Kaydı aç",
      "refresh": "Yetenekleri yenile",
      "system": {
        "heading": "Eylem hedeflerini incele",
        "summary": "{{registered}} kayıtlı · {{available}} kullanılabilir · {{untested}} test edilmemiş · {{unavailable}} kullanılamıyor"
      },
      "summary": {
        "availableEntities": "Kullanılabilir varlıklar",
        "registeredTargets": "Kayıtlı hedefler",
        "untestedTargets": "Test edilmemiş hedefler",
        "unavailableTargets": "Kullanılamayan hedefler"
      },
      "sections": {
        "registered": "Kayıtlı eylem hedefleri",
        "registeredDescription": "RUBISE'ın Tariflerde, zamanlamalarda ve alarm tepki düzenleyicilerinde sunabileceği güvenilir hedefler.",
        "available": "Kullanılabilir denetlenebilir varlıklar",
        "availableDescription": "Bilinen güvenli eylemleri olan Home Assistant varlıkları. Bilinmeyen alanlar yine de elle hizmet çağrılarıyla kullanılabilir.",
        "manual": "Elle yedekler",
        "manualDescription": "Bir Home Assistant varlığını elle kaydedin veya özel olayları ve gelişmiş hizmet çağrılarını kullanmaya devam edin."
      },
      "filters": {
        "search": "Ara",
        "domain": "Alan adı",
        "area": "Alan",
        "availableOnly": "Yalnızca kullanılabilir",
        "registeredOnly": "Yalnızca kayıtlı"
      },
      "actions": {
        "registerTarget": "Hedef kaydet",
        "editTarget": "Hedefi düzenle",
        "deleteTarget": "Hedefi sil",
        "test": "Test",
        "refresh": "Yenile"
      },
      "fields": {
        "entity": "Varlık",
        "friendlyName": "Kolay ad",
        "category": "Kategori",
        "preferredAction": "Tercih edilen eylem",
        "defaultParameters": "Varsayılan parametreler",
        "notes": "Notlar",
        "lastTested": "Son test"
      },
      "capabilities": {
        "turnOn": "Aç",
        "turnOff": "Kapat",
        "toggle": "Değiştir",
        "activate": "Etkinleştir",
        "run": "Çalıştır",
        "lock": "Kilitle",
        "unlock": "Kilidi aç",
        "openCover": "Aç",
        "closeCover": "Kapat",
        "stopCover": "Durdur",
        "press": "Bas",
        "volumeSet": "Ses düzeyini ayarla",
        "manualService": "Elle hizmet çağrısı"
      },
      "capabilityDescriptions": {
        "turn_on": "Varlığı açar.",
        "turn_off": "Varlığı kapatır.",
        "toggle": "Varlık durumunu değiştirir.",
        "activate_scene": "Bir sahneyi etkinleştirir.",
        "run_script": "Bir betik çalıştırır.",
        "lock": "Bir kilit varlığını kilitler.",
        "unlock": "Bir kilit varlığının kilidini açar.",
        "open_cover": "Bir kepenk/perdeyi açar.",
        "close_cover": "Bir kepenk/perdeyi kapatır.",
        "stop_cover": "Kepenk/perde hareketini durdurur.",
        "press_button": "Bir düğme varlığına basar.",
        "volume_set": "Medya oynatıcı ses düzeyini ayarlar.",
        "manual_service": "Gelişmiş bir Home Assistant hizmet çağrısı kullanın."
      },
      "parameters": {
        "brightness": "Parlaklık",
        "brightnessPct": "Parlaklık",
        "transition": "Geçiş",
        "duration": "Süre",
        "tone": "Ton",
        "volume": "Ses düzeyi"
      },
      "status": {
        "available": "Kullanılabilir",
        "unavailable": "Kullanılamıyor",
        "unknown": "Bilinmiyor"
      },
      "warnings": {
        "entityUnavailable": "Varlık kullanılamıyor",
        "entityMissing": "Varlık eksik",
        "unsupportedAction": "Desteklenmeyen eylem",
        "unknownCapability": "Bilinmeyen yetenek",
        "untestedTarget": "Test edilmemiş hedef",
        "securitySensitiveAction": "Güvenlik açısından hassas eylem",
        "loudActionRequiresConfirmation": "Yüksek sesli eylem",
        "manualServiceUsed": "Elle hizmet"
      },
      "test": {
        "title": "Eylem hedefini test et",
        "warningSiren": "Bu bir siren veya yüksek sesli cihazı etkinleştirebilir. Devam edilsin mi?",
        "warningUnlock": "Kilit açma güvenlik açısından hassastır ve alarm otomasyonları için önerilmez.",
        "confirmRisky": "Bu eylem yüksek sesli veya güvenlik açısından hassas olabilir. Devam edilsin mi?",
        "testing": "Test ediliyor...",
        "success": "Test başarılı",
        "failed": "Test başarısız"
      }
    },
    "escalation": {
      "title": "Yükseltme",
      "description": "Bir alarm veya SOS olayı çözülmeden kalırsa ek bildirimleri yapılandırın. Varsayılan hedeflere daha önce olduğu gibi hemen bildirim gönderilir; yükseltme hedefleriyle yalnızca gecikmeden sonra iletişime geçilir.",
      "enabled": "Yükseltmeyi etkinleştir",
      "delayValue": "{{seconds}} sn gecikme",
      "delay": {
        "label": "Şundan sonra yükselt",
        "default": "Varsayılan 600 saniyedir (10 dakika). En az 60 saniye."
      },
      "targets": "Yükseltme hedefleri",
      "targetsHelp": "Yalnızca yükseltme sırasında iletişime geçilecek ek bildirim gruplarını veya tek tek cihazları seçin.",
      "targetCount": "{{count}} hedef",
      "targetCount_one": "{{count}} hedef",
      "groups": "Bildirim grupları",
      "devices": "Tek tek cihazlar",
      "severity": "Önem düzeyi",
      "fireEvent": "Home Assistant olayı tetikle",
      "eventName": "Olay adı",
      "eventHelp": "Gelişmiş otomasyonlar bu Home Assistant olayını dinleyebilir.",
      "stopWhenAcknowledged": "Kabul edilince dur",
      "alarm": {
        "title": "Alarm yükseltmesi",
        "description": "Alarm gecikmeden sonra tetiklenmiş durumda kalırsa yükselt.",
        "flowHelp": "Normal alarm hedeflerine hemen bildirim gönderilir. Yükseltme hedeflerine yalnızca alarm gecikmeden sonra etkin kalırsa bildirim gönderilir."
      },
      "sos": {
        "title": "SOS / Zorlama yükseltmesi",
        "description": "Bir SOS veya zorlama olayı gecikmeden sonra etkin kalırsa yükselt.",
        "flowHelp": "Normal SOS hedeflerine hemen bildirim gönderilir. Yükseltme hedeflerine yalnızca olay gecikmeden sonra hâlâ etkinse bildirim gönderilir."
      },
      "repeat": {
        "enabled": "Yükseltmeyi tekrarla",
        "interval": "Şu aralıkla tekrarla",
        "maxRepeats": "En fazla tekrar",
        "maxRepeatsHelp": "0, alarm veya olay çözülene kadar tekrarlamaya devam etmek anlamına gelir."
      },
      "warning": {
        "title": "Yükseltmeyi dikkatle kullanın",
        "body": "Bir alarm veya SOS olayı çözülmeden kalırsa yükseltme ek kişilere bildirim gönderebilir veya harici otomasyonları tetikleyebilir. İş akışını test edin ve alıcıların mesajın ne anlama geldiğini bildiğinden emin olun.",
        "silentDuress": "Sessiz tehdidi yükseltmek acil durum durumunu daha fazla alıcıya veya otomasyona açığa vurabilir. Yalnızca güvenilir hedeflere yükseltin.",
        "autoReset": "Bu modlar gecikme bitmeden alarmı sıfırlar, bu yüzden alarm hiç yükseltilmez: {modes}. Daha kısa bir gecikme kullanın veya bu modlarda “Süre dolunca otomatik sıfırla” seçeneğini kapatın."
      },
      "test": {
        "alarmNotification": "Alarm yükseltme bildirimini test et",
        "sosNotification": "SOS yükseltme bildirimini test et",
        "event": "Test yükseltme olayını tetikle",
        "success": "Yükseltme testi gönderildi.",
        "failed": "Yükseltme testi başarısız oldu."
      },
      "history": {
        "alarmScheduled": "Alarm yükseltmesi zamanlandı",
        "alarmCancelled": "Alarm yükseltmesi iptal edildi",
        "alarmSent": "Alarm yükseltmesi gönderildi",
        "sosScheduled": "SOS yükseltmesi zamanlandı",
        "sosCancelled": "SOS yükseltmesi iptal edildi",
        "sosSent": "SOS yükseltmesi gönderildi"
      },
      "events": {
        "alarmEscalated": "Alarm yükseltildi",
        "sosEscalated": "SOS yükseltildi"
      },
      "errors": {
        "noTargets": "Yükseltme hedeflerini seçin veya Home Assistant olayını etkinleştirin.",
        "invalidDelay": "Yükseltme gecikmesi en az 60 saniye olmalıdır.",
        "targetMissing": "Bir veya daha fazla yükseltme hedefi artık mevcut değil."
      },
      "people": "Kişiler"
    },
    "settingsSave": {
      "saved": "Kaydedildi",
      "unsaved": "Kaydedilmemiş değişiklik: {{count}}",
      "unsaved_one": "Kaydedilmemiş değişiklik: {{count}}",
      "saving": "Kaydediliyor...",
      "discard": "Vazgeç",
      "retry": "Yeniden dene",
      "failed": "Kaydetme başarısız",
      "failedWithReason": "Kaydetme başarısız: {{reason}}",
      "configLockRequired": "Kilidi açmak gerekli",
      "conflict": "Ayarlar başka bir yerde değiştirildi. Kaydetmeden önce yenileyip gözden geçirin.",
      "partialFailure": "Bazı ayarlar kaydedilemedi.",
      "reloaded": "Ayarlar kaydedildi ve yenilendi.",
      "noPendingChanges": "Bekleyen değişiklik yok",
      "discardConfirm": "Kaydedilmemiş {{count}} değişiklikten vazgeçilsin mi?",
      "discardConfirm_one": "Kaydedilmemiş {{count}} değişiklikten vazgeçilsin mi?",
      "leaveConfirm": "Bazı değişikliklerin kaydedildiği henüz doğrulanmadı. Yine de ayrılınsın mı?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Etkinlik ve Geçmiş",
        "description": "Tekrarlanan PIR veya hareket ani artışlarını Genel Bakış, Geçmiş ve Akıllı Alarm Kartı'nda tek bir okunabilir etkinlik oturumunda sıkıştırın. Ham RF Bridge tanılaması ve alarm tetikleme değerlendirmesi değişmez.",
        "enabled": {
          "label": "Tekrarlanan hareket etkinliğini sıkıştır",
          "description": "Etkinleştirildiğinde aynı sensörden gelen tekrarlanan hareket olayları çok sayıda yinelenen satır yerine tek kısa oturum olarak gösterilir."
        },
        "viewMode": {
          "label": "Varsayılan etkinlik görünümü",
          "description": "Gruplanmış görünüm normal geçmişi okunabilir tutar. Ham görünüm yine etkinlik API'sinde view=raw ile kullanılabilir."
        }
      },
      "viewModes": {
        "grouped": "Gruplanmış oturumlar",
        "raw": "Ham olaylar"
      },
      "types": {
        "pir": "PIR hareketi",
        "motion": "Hareket",
        "door": "Kapı",
        "contact": "Kontak",
        "window": "Pencere",
        "generic": "Genel etkinlik"
      },
      "typeHelp": {
        "pir": "Yaygın PIR ani artışları için varsayılan olarak etkin.",
        "motion": "Hareket tarzı olaylar için varsayılan olarak etkin.",
        "door": "Aç/kapat geçmişi tam kalsın diye varsayılan olarak devre dışı.",
        "contact": "Kontak geçişleri tam kalsın diye varsayılan olarak devre dışı.",
        "window": "Pencere aç/kapat geçmişi tam kalsın diye varsayılan olarak devre dışı.",
        "generic": "Bilinmeyen veya karışık etkinlik için varsayılan olarak devre dışı."
      },
      "fields": {
        "gapSeconds": "Şundan sonra yeni oturum başlat",
        "gapSecondsHelp": "Aynı sensör bu kadar saniye sonra yeniden bildirirse yeni bir etkinlik satırı olarak göster.",
        "maxSessionSeconds": "En uzun gruplanmış oturum",
        "maxSessionSecondsHelp": "Sonraki olaylar yeni bir oturum başlatmadan önce tek bir sıkıştırılmış oturumun kapsayabileceği en uzun süre."
      },
      "sensor": {
        "title": "Etkinlik birleştirme",
        "description": "Etkinlik gruplamasını yalnızca bu sensör için geçersiz kılın. Alarm tetikleme yine ilk olayı hemen kullanır.",
        "modes": {
          "default": "Sistem varsayılanını kullan",
          "enabled": "Bu sensörü her zaman grupla",
          "disabled": "Bu sensörü hiçbir zaman gruplama"
        }
      },
      "card": {
        "repeatCount": "{{count}} olay",
        "repeatCount_one": "{{count}} olay"
      },
      "history": {
        "session": "Etkinlik oturumu",
        "sessionSummary": "{{seconds}} sn boyunca {{count}} ham olay",
        "sessionSummary_one": "{{seconds}} sn boyunca {{count}} ham olay",
        "started": "Başladı",
        "ended": "Bitti"
      },
      "defaults": {
        "title": "Varsayılan gruplama ilkesi",
        "description": "Bu zamanlamalar, varsayılan ilkeyi kullanacak şekilde ayarlanmış her etkinlik türü tarafından kullanılır."
      },
      "overrides": {
        "title": "Sensör türü ilkeleri",
        "description": "Hangi etkinlik türlerinin gruplanacağını seçin. Bir satırı yalnızca o tür özel zamanlama gerektirdiğinde açın.",
        "effectiveTiming": "{{gap}} sn aralık · en fazla {{max}} sn"
      },
      "status": {
        "enabled": "Etkin",
        "disabled": "Devre dışı",
        "default": "Varsayılanı kullanır",
        "custom": "Özel zamanlama"
      },
      "override": {
        "edit": "Düzenle",
        "close": "Kapat",
        "done": "Bitti",
        "reset": "Varsayılana sıfırla",
        "policy": "İlke",
        "defaultDescription": "Bu tür genel varsayılanı kullanır: yeni oturumdan önce {{gap}} sn ve en uzun oturum süresi {{max}} sn.",
        "disabledDescription": "Bu etkinlik türü olduğu gibi kalır ve gruplanmaz.",
        "modes": {
          "default": "Varsayılanı kullan",
          "custom": "Özel",
          "disabled": "Devre dışı"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Açık",
        "action": "? Yardım",
        "open": {
          "sos": "SOS / Zorlama'yı aç",
          "mqtt_manager": "MQTT Yöneticisini aç",
          "zones": "Bölgeleri aç",
          "modes": "Modları aç",
          "system": "Sistemi aç",
          "devices": "Cihazları aç",
          "sensors": "Sensörleri aç",
          "alarm_card": "Alarm Kartını aç",
          "esphome_manager": "ESPHome Manager'ı aç",
          "notifications": "Bildirimleri aç"
        },
        "close": "Yardımı kapat",
        "contents": "Yardım içeriği",
        "related": "İlgili ayarlar",
        "currentSnapshot": "Geçerli yapılandırma özeti",
        "readOnly": "Bu kılavuz salt okunurdur. Açmak yapılandırma düzenlemelerini göndermez veya geciktirmez.",
        "off": "Kapalı"
      },
      "users": {
        "snapshot": {
          "total": "Kullanıcılar",
          "lockout": "PIN kilitleme",
          "enabled": "Etkin kullanıcılar",
          "temporary": "Geçici erişim zamanlamaları"
        },
        "title": "Kullanıcılar yardımı",
        "sections": {
          "troubleshooting": {
            "title": "Sorun giderme",
            "bullet1": "PIN reddedildi: doğru kullanıcı PIN'ini, geçici pencereyi ve geçerli kilitleme durumunu doğrulayın.",
            "bullet3": "Parmak izi veya RFID eksik: yönetilen ESPHome cihazının ve kayıt hizmetinin kullanılabilir olduğunu doğrulayın.",
            "body": "Erişim reddedildiğinde hesabı, zamanlamayı, rolü, kimlik bilgisini, okuyucuyu ve kilitleme durumunu bu sırayla kontrol edin.",
            "bullet5": "Beklenmeyen erişim: önce kullanıcıyı devre dışı bırakın, ardından herhangi bir şeyi yeniden etkinleştirmeden önce her kimlik bilgisini ve son etkinliği inceleyin.",
            "bullet2": "Etiket yok sayıldı: kaydın tamamlandığını, takma adın etkin olduğunu ve yapılandırılmış okuyucunun retained olmayan bir tarama aldığını doğrulayın.",
            "bullet4": "Tanımlamadan sonra eylem reddedildi: kimlik bilgisi çalıştı, ancak kullanıcının rolü veya izin verilen eylem ilkesi istenen eyleme izin vermedi."
          },
          "testing": {
            "title": "Erişimi güvenle test edin",
            "bullet1": "Kullanıcının etkin olduğunu ve geçici erişim durumunun Etkin veya Sınırsız olduğunu doğrulayın.",
            "bullet4": "Sürekli kullanım için amaçlanmıyorsa doğrulamadan sonra test kimlik bilgisini iptal edin.",
            "bullet2": "Düşük riskli bir test modunu kurun, ardından rolü izin veriyorsa beklenen kullanıcının devre dışı bırakabildiğini doğrulayın.",
            "bullet3": "Her seferinde bir kimlik bilgisini test edin ve çözümlenen kimlik için kullanıcı etkinliğini veya tanılamayı inceleyin.",
            "warning": "Acil durum bildirimleri alabilecek diğer kişileri uyarmadan kilitleme, zorlama veya SOS davranışını test etmeyin.",
            "body": "Yeni kullanıcıları ve kimlik bilgilerini alarm devre dışıyken ve yönetici denetimli başka bir devre dışı bırakma yöntemi kullanılabilirken test edin."
          },
          "roles": {
            "title": "Roller ve izinler",
            "bullet2": "Kullanıcı: onaylı RUBISE denetim yolları üzerinden kurma ve devre dışı bırakma.",
            "body": "Yönetici, Kullanıcı ve Misafir rollerinin yetkisi bilerek farklıdır. Yönetici profilleri her ayarı değiştirebilir ve yapılandırmayı uygulamadan açabilir. Günlük kullanım için bir Kullanıcı profili atayın.",
            "warning": "Kişinin normal rutinini hâlâ destekleyen en az yetkili rolü seçin.",
            "bullet1": "Yönetici: kurma, devre dışı bırakma, PIN'leri değiştirme ve korumalı zamanlama ayarlarını yapılandırma.",
            "bullet3": "Misafir: yalnızca kurma. Rol veya uygulama gelecekteki açık bir ilkeyle değiştirilmedikçe Misafir devre dışı bırakamaz.",
            "example": "Örnek: alarmı normal şekilde kullanan bir hane üyesi Kullanıcı kullanır. Yalnızca mülkü güvene almasını istediğiniz kısa süreli bir ziyaretçi Misafir kullanabilir."
          },
          "examples": {
            "title": "Yaygın kurulum örüntüleri",
            "bullet3": "Kısa ziyaret: sınırlı geçici erişim penceresiyle Misafir rolü.",
            "body": "Erişimi cihazlar etrafında değil, kişiler ve sorumluluklar etrafında oluşturun.",
            "bullet1": "Ana sakin: Kullanıcı rolü, benzersiz PIN ve isteğe bağlı kişisel etiket veya parmak izi.",
            "bullet2": "Sistem bakımcısı: yalnızca korumalı yapılandırma için kullanılan güçlü bir PIN ile Yönetici rolü.",
            "bullet4": "Kayıp etiket: o takma adı iptal edin veya silin, ardından kullanıcının PIN'ini değiştirmeden yedeğini kaydedin.",
            "example": "Bir kimlik bilgisi kaybolduğunda, kişinin tüm erişiminin durması gerekmiyorsa yalnızca o kimlik bilgisini kaldırın."
          },
          "temporary": {
            "title": "Geçici ve süresi dolan erişim",
            "bullet2": "Geçici erişim etkinleştirildiğinde bir bitiş saati gereklidir.",
            "bullet3": "İsteğe bağlı başlangıç, süre dolmadan önce ve süre dolması bildirimleri normal bildirim yönlendirmesini kullanır.",
            "bullet1": "Saatler güvenle saklanır ve yapılandırılmış Home Assistant saat dilimi ile RUBISE saat biçimi kullanılarak gösterilir.",
            "example": "Örnek: erişimi planlı bir ziyaretten önce başlayıp hemen sonra sona eren bir Misafir oluşturun. Pencere etkinken kimlik bilgisini test edin.",
            "body": "Geçici erişim, ayrı bir alarm motoru oluşturmadan bir kullanıcıya başlangıç ve bitiş penceresi ekler. Pencereden önce erişim zamanlanmıştır; pencere sırasında kimlik bilgileri normal çalışır; sonrasında yetkilendirme reddedilir."
          },
          "overview": {
            "title": "Kullanıcılar ve yetkilendirme nasıl çalışır",
            "bullet1": "Etkinlik ve erişim kararları anlaşılır kalsın diye kişi başına bir kullanıcı kullanın.",
            "bullet3": "Korumalı kullanıcı ayarlarındaki değişiklikler mevcut Yapılandırma Kilidi ilkesini izler.",
            "bullet2": "Açıklayıcı adlar kullanın, ancak bir ada veya etikete asla PIN veya ham kimlik bilgisi değeri koymayın.",
            "body2": "Bir kullanıcıyı devre dışı bırakmak, o kullanıcıyla ilişkili her kimlik bilgisini reddeder. Bir kimlik bilgisi asla sahibinin sahip olduğundan fazla izin vermez.",
            "body": "Bir RUBISE kullanıcısı bir kişiyi veya erişim kimliğini temsil eder. Rol hangi alarm eylemlerine izin verildiğini tanımlar; her PIN, etiket, RFID kimlik bilgisi veya parmak izi ise eylemi hangi kullanıcının istediğini kanıtlar."
          },
          "lockout": {
            "title": "PIN kilitleme ve başarısız denemeler",
            "bullet3": "Kimlik bilgisi okuyucu reddi, PIN başarısızlık hesabından ayrı tutulur.",
            "bullet1": "Başarılı bir PIN kimlik doğrulaması biriken kilitleme yükseltme durumunu sıfırlar.",
            "bullet2": "Boş veya geçersiz sayısal ayarlar, kayıtlı değerlerin yerine sessizce geçmek yerine reddedilir.",
            "warning": "Yalnızca testi kolaylaştırmak için kilitlemeyi devre dışı bırakmayın. Bunun yerine özel bir test kullanıcısı kullanın ve kayıtlı PIN'i doğrulayın.",
            "body": "PIN kilitleme, tekrarlanan yanlış PIN denemelerini yavaşlatır. Yapılandırılmış başarısızlık eşiğinden sonra RUBISE, PIN kimlik doğrulamasını ilk süre boyunca engeller; sonraki kilitlemeler yükseltme çarpanı kullanılarak uzar."
          },
          "credentials": {
            "title": "PIN'ler, etiketler, RFID ve parmak izleri",
            "bullet2": "RFID ve parmak izi kaydı, desteklendiğinde seçilen yönetilen ESPHome panelini kullanır.",
            "warning": "Yeni bir kimlik bilgisini kabul etmeden önce kayıt panelinde gösterilen okuyucuyu ve kullanıcıyı doğrulayın.",
            "bullet1": "Etiket kaydı, onaydan önce beklenen okuyucuyu ve eşleşen doğrulama taramalarını gerektirir.",
            "bullet3": "Bir kimlik bilgisini devre dışı bırakmak veya iptal etmek kullanıcıyı veya diğer kimlik bilgilerini otomatik olarak devre dışı bırakmaz.",
            "bullet4": "Bilinmeyen okuyucular, bilinmeyen kimlik bilgileri ve reddedilen retained MQTT taramaları başarısız PIN denemesi sayılmaz.",
            "example": "Örnek: bir kullanıcının tuş takımı için bir PIN'i ve duvar okuyucusu için bir etiket takma adı olabilir. İkisi de aynı izinlere ve kullanıcı etkinlik kimliğine çözümlenir.",
            "body": "Bir PIN RUBISE tarafından doğrulanır ve kaydedildikten sonra asla gösterilmez. Etiketler ve donanım kimlik bilgileri ham değerleri ifşa edilmeden korumalı kimlikler veya maskelenmiş takma adlar olarak saklanır."
          }
        },
        "intro": "Rolleri, PIN'leri, geçici erişimi ve kişileri RUBISE Home Alarm'a tanıtan kimlik bilgilerini anlayın.",
        "safetyNote": "Kimlik bilgileri alarm eylemlerini yetkilendirir. Erişimin durması gerektiğinde bir hesabı veya kimlik bilgisini hemen devre dışı bırakın; yönetici PIN'lerini paylaşmayın."
      },
      "modes": {
        "title": "Modlar yardımı",
        "snapshot": {
          "zones": "Adlandırılmış bölgeler",
          "enabled": "Etkin modlar",
          "sensors": "Bilinen sensörler",
          "total": "Desteklenen modlar"
        },
        "sections": {
          "troubleshooting": {
            "title": "Sorun giderme",
            "bullet3": "Yanlış gecikme: moddaki genel giriş gecikmesinden önce bölge başına geçersiz kılmayı inceleyin.",
            "bullet5": "Yeni bölge beklenmedik şekilde etkin: etkilenen her modda açık bir bölge ayarı kaydedin.",
            "body": "Bir mod beklenmedik şekilde davrandığında sensör, bölge, hariç tutma ve zamanlama katmanlarını karşılaştırın.",
            "bullet4": "Alarm beklenmedik şekilde sıfırlandı: otomatik tetikleme sıfırlamasının etkin olup olmadığını ve zaman aşımını kontrol edin.",
            "bullet1": "Mod eksik: etkin olduğunu doğrulayın; gizli devre dışı modlar arayüz ayarlarıyla da hariç tutulmuş olabilir.",
            "bullet2": "Sensör tetiklemedi: sensörün etkin olduğunu, yalnızca uyarı olmadığını, hariç tutulmadığını ve etkin bir bölgede bulunduğunu doğrulayın."
          },
          "testing": {
            "title": "Bir modu güvenle test edin",
            "bullet4": "Bir giriş gecikmesi sırasında devre dışı bırakın ve ardından Tetiklendi olayı gelmediğini doğrulayın.",
            "bullet1": "Modun etkin olduğunu doğrulayın ve çıkış, giriş ile bölge başına gecikmelerini not edin.",
            "warning": "Sessiz bir test gerektiğinde hane üyelerini uyarın ve siren eylemlerini devre dışı bırakın.",
            "body": "Bildirimlerin ve bilinen bir devre dışı bırakma kimlik bilgisinin hazır olduğu denetimli bir deneme yapın.",
            "bullet2": "Modu kurun ve korumalı durum görünmeden önce Kuruluyor geri sayımının bittiğini doğrulayın.",
            "bullet3": "Etkin her bölgeden bir sensörü etkinleştirin ve beklenen Beklemede veya Tetiklendi davranışını doğrulayın.",
            "bullet5": "Ayrı giriş gecikmesi ve tetikleme yaşam döngüsü olayları için Alarm Geçmişi'ni ve Bildirim Geçmişi'ni inceleyin."
          },
          "overview": {
            "title": "Bir kurma modu neyi denetler",
            "bullet1": "Devre dışı modlar yapılandırılmış kalır ancak yeni bir kurma geçişi başlatamaz.",
            "bullet3": "Zaten kurulu olan bir alarm, başka bir mod seçilmeden önce devre dışı bırakılmalıdır.",
            "bullet2": "Sıfır çıkış gecikmesi hemen kurar; pozitif bir gecikme önce Kuruluyor durumuna girer.",
            "body2": "Kararlı teknik mod anahtarı, görünen etiketini özelleştirdiğinizde değişmez; böylece otomasyonlar ve kayıtlı başvurular uyumlu kalır.",
            "body": "Kurma modu, kayıtlı bir koruma ilkesidir. Modun kullanılabilir olup olmadığını, görünen etiketini, hangi bölgelerin katıldığını, hangi sensörlerin hariç tutulduğunu ve çıkış, giriş ile tetikleme zamanlamasının nasıl davrandığını denetler."
          },
          "zones": {
            "title": "Bölgeler ve sensör hariç tutmaları",
            "bullet4": "Bir sensörü hariç tutmak, o mod için etkin bölgesini geçersiz kılar.",
            "bullet3": "Bir bölgeyi devre dışı bırakmak, üye sensörlerinin o modu tetiklemesini engeller.",
            "bullet2": "Atanmamış, adlandırılmış bir bölgede olmayan sensörler için gerçek bir ilke grubudur.",
            "bullet1": "Eski bir mod yapılandırmasında henüz saklanmamış bir bölge varsayılan olarak etkin sayılır.",
            "warning": "Bölge ekledikten, taşıdıktan, yeniden adlandırdıktan veya sildikten sonra etkin her modu açın ve bölge üyeliğini ve gecikmeleri doğrulayın.",
            "body": "Bölgeler geniş koruma gruplarıdır. Sensör hariç tutmaları, tek bir mod içindeki dar istisnalardır. Normal yapı için bölgeleri, yalnızca bilinçli sensör başına farklılıklar için hariç tutmaları kullanın."
          },
          "examples": {
            "title": "Mod örnekleri ve uç durumlar",
            "bullet3": "Gece: seçili alt kat hareket sensörleri hariç, dış açıklıklar etkin kalır.",
            "bullet1": "Evde: giriş ve çevre etkin, iç mekan hareketi etkin değil, giriş kapısı gecikmeli.",
            "bullet2": "Dışarıda: giriş, çevre ve iç mekan etkin, güvenle çıkmak için yeterli çıkış süresiyle.",
            "body": "Bir modun diğerinden miras aldığını varsaymak yerine her modu bağımsız bir kontrol listesi olarak ele alın.",
            "bullet4": "Kurma sırasında açık sensör: normal kurma doğrulaması, geçerli ilkeye göre durumu engelleyebilir veya bildirebilir.",
            "example": "Yeni bir bölgeye taşınan sensör, o bölgenin henüz kayıtlı ayarı olmayan modlarda etkin hale gelebilir. Eski bölge atamasına güvenmek yerine modu gözden geçirin."
          },
          "evaluation": {
            "title": "Sensör olayları nasıl değerlendirilir",
            "bullet2": "Modun hariç tutmalarında listelenen bir sensör o mod için yok sayılır.",
            "bullet1": "Yönetilen sensör etkin ve alarm tetiklemeye uygun olmalıdır.",
            "bullet5": "Yinelenen veya sonraki bir olay, kanonik alarm durumu kurallarını atlayamaz.",
            "bullet3": "Sensörün adlandırılmış bölgesi veya bölgesi yoksa Atanmamış, modda etkin olmalıdır.",
            "bullet4": "Bölge zamanlama geçersiz kılması uygulanır; aksi halde mod tetikleme türü ve giriş gecikmesi kullanılır.",
            "body": "RUBISE, yönetilen bir sensör olayını bir giriş gecikmesi veya tetikleme başlatmadan önce sabit bir sırayla değerlendirir.",
            "example": "Örnek: etkin bir Giriş bölgesinde 30 saniyelik özel bölge gecikmesi olan etkin bir kapı sensörü, mod varsayılanı anlık olsa bile 30 saniye boyunca Beklemede başlatır."
          },
          "settings": {
            "title": "Etiketler, gecikmeler ve tetikleme davranışı",
            "bullet1": "Anlık tetikleme davranışı, etkilenen bölge için giriş uyarısı kullanmaz.",
            "bullet3": "Otomatik sıfırlama kapalıyken Tetiklendi, yetkili bir devre dışı bırakmaya kadar etkin kalır.",
            "bullet4": "Bölge başına zamanlama, mod varsayılanını kullanabilir, anlık davranışı zorlayabilir veya özel bir gecikme tanımlayabilir.",
            "bullet2": "Giriş gecikmesi davranışı Beklemede ile başlar, ardından yalnızca alarm zamanında devre dışı bırakılmazsa tetikler.",
            "warning": "Kısa bir giriş gecikmesi yanıt süresini azaltır. Uzun bir gecikme, alarm tam olarak tetiklenmeden önce daha fazla süre bırakır.",
            "body": "Çıkış gecikmesi, kurmanın ne kadar bekleyeceğini denetler. Giriş gecikmesi, korunan bir olayın tetiklemeye dönüşmesinden önceki uyarı süresini denetler. Tetikleme zaman aşımı yalnızca otomatik tetikleme sıfırlaması etkinse uygulanır."
          },
          "types": {
            "title": "Evde, Dışarıda, Gece, Tatil ve Özel atlama",
            "bullet3": "Kur: Gece uyku alanlarına ve gece giriş davranışına göre uyarlanabilir.",
            "warning": "Mod adları yalnızca yol göstericidir. Her mod kartında gösterilen etkin bölgeleri gözden geçirin.",
            "bullet4": "Kur: Tatil, boş bir mülk için daha sıkı veya daha uzun süreli koruma kullanabilir.",
            "bullet1": "Kur: Evde genellikle insanlar içerideyken girişleri ve çevre sensörlerini korur.",
            "bullet5": "Kur: Özel atlama ek bir açık ilkedir; otomatik geçici bir istisna değildir.",
            "bullet2": "Kur: Dışarıda genellikle girişlerin ve çevre sensörlerinin yanı sıra iç mekan hareket sensörlerini de içerir.",
            "body": "RUBISE beş kararlı modu destekler: Kur: Evde, Kur: Dışarıda, Kur: Gece, Kur: Tatil ve Kur: Özel atlama. Adları amaçlanan kullanımı anlatır, ancak gerçek koruma kayıtlı bölge ve zamanlama yapılandırmanızdan gelir."
          }
        },
        "intro": "Alarm tetiklenmeden önce her kurulu modun bölgeleri, gecikmeleri ve sensör istisnalarını nasıl seçtiğini öğrenin.",
        "safetyNote": "Mod değişiklikleri gelecekteki kurma ve tetikleme kararlarını etkiler. Değişiklikleri sistem devre dışıyken test edin ve onlara güvenmeden önce korunan her girişi doğrulayın."
      },
      "zones": {
        "title": "Bölgeler yardımı",
        "snapshot": {
          "named": "Adlandırılmış bölgeler",
          "empty": "Boş bölgeler",
          "assigned": "Atanmış sensörler",
          "unassigned": "Atanmamış sensörler"
        },
        "sections": {
          "overview": {
            "title": "Bölgeler ne yapar",
            "bullet2": "Cihazlar planlanırken veya değiştirilirken bir bölge boş olabilir.",
            "bullet3": "Sensör Uyarıları ve yalnızca uyarı kaynakları normal bölge tetikleme değerlendirmesinden ayrıdır.",
            "body2": "Bölge adları insanlar içindir; mevcut bir bölgeyi yeniden adlandırdığınızda RUBISE kararlı bir iç bölge anahtarını korur.",
            "bullet1": "Giriş, Çevre, İç Mekan veya bir kat ya da alan gibi koruma davranışıyla eşleşen bölgeler kullanın.",
            "body": "Bir bölge, her modun grubu etkinleştirebilmesi ve tek bir zamanlama ilkesi uygulayabilmesi için yönetilen alarm sensörlerini gruplar. Bir sensör birden fazla adlandırılmış bölgeye ait olabilir."
          },
          "troubleshooting": {
            "title": "Sorun giderme",
            "bullet1": "Sensör eksik: atamadan önce Sensörler'de var olduğunu ve etkin olduğunu doğrulayın.",
            "bullet5": "Benzer görünen adlar: üyeliği değiştirmeden önce Sensörler'deki yönetilen sensör kimliklerini karşılaştırın.",
            "bullet3": "Silinen bölge hâlâ bir mod özetini etkiliyor: eski zamanlama başvurularını kaldırmak veya değiştirmek için modu açın ve kaydedin.",
            "bullet4": "Korumasız sanılırken sensör tetikliyor: hedef bölge ya da Atanmamış ilkesini ve mod hariç tutmalarını inceleyin.",
            "bullet2": "Sensör birkaç ilkede görünüyor: tüm normal bölge üyeliklerini ve geçerli moddaki etkin bölgeleri gözden geçirin.",
            "body": "Bir sensör yanlış ilkede göründüğünde, yönetilen sensör kimliğinden başlayın, onu içeren her normal bölgeyi gözden geçirin, ardından bu bölgelerden hangilerinin modda etkin olduğunu kontrol edin."
          },
          "unassigned": {
            "title": "Atanmamış sensörler",
            "bullet1": "Her mod Atanmamış'ı bağımsız olarak koruyabilir veya yok sayabilir.",
            "bullet2": "Adlandırılmış bir bölge silindiğinde, başka bölgesi olmayan sensörleri otomatik olarak Atanmamış'a taşınır.",
            "bullet3": "Yeni sensörler, onları bilinçli olarak adlandırılmış bir bölgeye yerleştirene kadar Atanmamış kalır.",
            "warning": "Atanmamış bir sensörün yok sayıldığını varsaymayın. Varsayılan mod ilkesi Atanmamış'ı koruyabilir.",
            "body": "Atanmamış, hiçbir adlandırılmış bölgeye ait olmayan yönetilen sensörlerin hesaplanan grubudur. Yeniden adlandırılabilen veya silinebilen kayıtlı bir bölge değildir."
          },
          "testing": {
            "title": "Bölge değişikliklerini güvenle test edin",
            "bullet1": "Her bölgeyi genişletin ve beklediğiniz sensörleri içerdiğini doğrulayın.",
            "bullet3": "Etkin her modu açın ve etkin bölgeleri ile bölge başına gecikmeleri doğrulayın.",
            "bullet2": "Bir silme veya eksik düzenleme nedeniyle taşınan sensörler için Atanmamış listesini kontrol edin.",
            "bullet4": "Denetimli bir test modunu kurun ve değişen her bölge için temsili bir sensörü etkinleştirin.",
            "bullet5": "Beklenen giriş gecikmesini veya anlık tetiklemeyi doğrulayın, ardından yetkili bir kimlik bilgisiyle devre dışı bırakın.",
            "body": "Bölgeleri düzenledikten sonra normal şekilde kurmadan önce ortaya çıkan ilkeyi hem Bölgeler hem de Modlar sayfalarından doğrulayın."
          },
          "membership": {
            "title": "Ekleme, yeniden adlandırma, taşıma ve silme",
            "bullet3": "Silme, adlandırılmış bölgeyi kaldırır. Başka bölgesi olmayan sensörler Atanmamış olur.",
            "bullet1": "Yeniden adlandırma, mevcut iç bölge anahtarını ve sensör üyeliğini korur.",
            "bullet4": "Bir bölgeyi silmek sensörlerini veya etkinlik geçmişlerini silmez.",
            "bullet2": "Bir sensörü taşımak, gelecekteki olaylara hangi bölge ilkesinin ve bölge başına gecikmenin uygulanacağını değiştirir.",
            "warning": "Mevcut silme işlemi, kayıtlı her mod gecikmesi başvurusunu otomatik olarak yeniden yazmaz. Silmeden sonra etkilenen modları gözden geçirin ve kaydedin.",
            "body": "Bir bölge eklerken veya düzenlerken hangi sensörleri içereceğini belirlersiniz. Seçili sensörler, ait oldukları diğer adlandırılmış bölgelerde de kalır."
          },
          "modeImpact": {
            "title": "Bölge değişiklikleri modları nasıl etkiler",
            "bullet3": "Yeniden adlandırılan bir bölge, iç anahtarı değişmediği için ilkesini korur.",
            "bullet2": "Daha eski bir mod ayarı olmayan, yeni oluşturulmuş bir bölge etkin sayılır.",
            "bullet4": "Silinen bir bölge Bölgeler arayüzünden kaybolur; başka bölgesi olmayan sensörleri Atanmamış ilkesini izler.",
            "bullet1": "Başka bir bölgeye taşınan sensör, hemen hedef bölgenin mod ilkesini izler.",
            "example": "Örnek: bir iç mekan hareket sensörünü Giriş'e taşımak, Giriş'in gecikmeli bir geçersiz kılması varsa ona Dışarıda modunda bir giriş gecikmesi verebilir.",
            "body": "Modlar etkin bölge seçimlerini ve isteğe bağlı gecikmeleri kararlı bölge anahtarına göre saklar. Bu nedenle üyeliği değiştirmek, mod kartının kendisi değişmeden korumayı değiştirebilir."
          },
          "behavior": {
            "title": "Her zaman açık ve iki sensörlü onay",
            "body": "Her bölgenin, bölge iletişim kutusundaki Bölge davranışı altında iki isteğe bağlı davranışı vardır.",
            "bullet1": "Her zaman açık (24 saat): bölgenin sensörleri, Devre dışı ve çıkış veya giriş gecikmeleri sırasında dahil her durumda alarmı hemen tetikler. Hiçbir mod, istisna veya açık sensör atlaması bunları susturamaz.",
            "bullet2": "Sirenin çalması gereken gaz, su veya kurcalama sensörleri için Her zaman açık'ı kullanın. Bu olmadan bu sensörler, alarm devre dışıyken yalnızca Sensör Uyarılarını gönderir.",
            "bullet3": "İkinci bir sensör gerekir: tek bir tetiklenme alarmı çalıştırmaz. Aynı bölgedeki farklı bir sensör de pencere içinde (10 ile 600 saniye) tetiklenmelidir. Onaylanmamış bir tetiklenme yalnızca geçmişe kaydedilir.",
            "bullet4": "Onay en az iki sensör gerektirir ve Her zaman açık ile birleştirilemez. Onaysız bir bölgede de bulunan bir sensör yine kendi başına tetikler.",
            "warning": "Her zaman açık bir bölge, evdeyken ve devre dışıyken de dahil gece gündüz çalar. Onaylı bir bölgedeki tek bir kapı kontağı alarmı asla kendi başına tetiklemez."
          },
          "examples": {
            "title": "Pratik düzenler ve uç durumlar",
            "bullet1": "Giriş: normal varış için kullanılan kapılar, çoğunlukla bir giriş gecikmesiyle.",
            "bullet2": "Çevre: anında tetikleyebilecek pencereler ve dış açıklıklar.",
            "bullet3": "İç Mekan: genellikle Dışarıda iken etkin, Evde iken etkin olmayan hareket sensörleri.",
            "bullet4": "Atanmamış: her modda yine gözden geçirilmesi gereken geçici bekleme alanı.",
            "body": "Aynı ilkelere sahip çok sayıda oda yerine davranış odaklı az sayıda bölgeyi tercih edin.",
            "example": "Bir pencerenin Çevre'nin geri kalanından farklı davranışa ihtiyacı varsa, bir mod sensör hariç tutması kullanın veya yalnızca fark bilinçliyse ve sürdürülüyorsa ayrı bir bölge kullanın."
          }
        },
        "intro": "Yönetilen sensörleri adlandırılmış koruma gruplarına düzenleyin ve bölge değişikliklerinin kurulu modları nasıl etkilediğini anlayın.",
        "safetyNote": "Bölgeler alarm kararlarını düzenler; sensör etkinleştirmenin, mod hariç tutmalarının veya mod başına zamanlamanın yerini almaz.",
        "modeReviewWarning": "Önemli: herhangi bir bölge üyeliği, yeniden adlandırma veya silme değişikliğinden sonra etkin her modu gözden geçirin. Yeni veya atanmamış bölge ilkesi varsayılan olarak etkin olabilir ve silinmiş bölge zamanlama başvuruları mod güncellenene kadar kayıtlı mod verilerinde kalabilir."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Bilgi",
          "warning": "Dikkat",
          "critical": "Kritik",
          "emergency": "Acil durum"
        },
        "snapshot": {
          "total": "Kurallar",
          "enabled": "Etkin kurallar",
          "recent": "Son uyarılar",
          "disabled": "Devre dışı kurallar",
          "scheduled": "Zamanlanmış kurallar",
          "severity": "Varsayılan önem derecesi"
        },
        "related": {
          "rules": "Kuralları aç",
          "zones": "Bölgeleri aç",
          "sensors": "Sensörleri aç",
          "recent": "Son uyarıları aç",
          "notifications": "Bildirimleri aç",
          "messageEditor": "Mesaj Düzenleyici'yi aç",
          "history": "Bildirim Geçmişi'ni aç",
          "settings": "Sensör Uyarıları ayarlarını aç"
        },
        "sections": {
          "tutorials": {
            "title": "12. Öğreticiler",
            "bullet1": "Test'in Bildirim Geçmişi'nde göründüğünü doğrulayın.",
            "bullet3": "Beklemenin içinde tekrarlayın ve ikinci bir uyarı gönderilmediğini doğrulayın.",
            "bullet4": "İç ve dış davranışı doğrulamak için kısa bir geçici zamanlama penceresi kullanın.",
            "bullet2": "Gerçek etkinleştirmenin hem Bildirim Geçmişi'nde hem de Son uyarılar'da göründüğünü doğrulayın.",
            "example": "Bir posta kutusu kontağı için kontak kaynağını, Bilgi önem derecesini, Her zaman'ı, tek bir kişisel cihazı seçin ve bildirimi temizlemeyi kapalı tutun.",
            "body": "Düşük riskli bir kaynak ve bilinen bir cihazla başlayın. Kısa beklemeli, Her zaman etkin bir Bilgi kuralı kaydedin, Test'i kullanın, ardından alarm devre dışıyken bir gerçek etkinleştirme yapın."
          },
          "edgeCases": {
            "title": "14. Uç durumlar",
            "bullet1": "Devre dışı veya kullanılamayan kaynaklar uyarı üretmez veya alarm durumunu değiştirmez.",
            "bullet2": "Bölge üyeliği değişiklikleri çalışma anında geçerli olur; boş veya silinmiş bölgeler tetiklenemez.",
            "bullet3": "Silinmiş bir hedef veya boş bir grup etkin hiçbir hedef bırakmayabilir; bu durumda gönderim yapıldığı iddia edilmez.",
            "warning": "Kurulu bir alarm aynı kaynağı normal mod ilkesiyle bağımsız olarak işleyebilir.",
            "bullet4": "Bildirim hatası alarm durumunu asla değiştirmez ve çözümlenen diğer cihazlar yine sırayla denenir.",
            "bullet5": "Kurallar, ayarlar, Son uyarılar ve bekleme zaman damgaları Sensör Uyarıları depolamasında kalıcıdır; saklama temizliği yine uygulanır.",
            "body": "Yönetilen olaylar etkinlik olarak değerlendirilir; açık etkin olmayan olaylar ve etkin olmayan durumlar yok sayılır. Home Assistant ikili sensörleri yalnızca etkin olmayan bir değerden yapılandırılmış etkin değere gerçek bir geçişte tetiklenir, etkin olduğu sürece sürekli değil."
          },
          "events": {
            "title": "11. Home Assistant olayları",
            "warning": "Aynı kaynağı tekrar tekrar değiştiren otomasyon döngülerinden kaçının. Koşullar ve uygun bir bekleme ekleyin.",
            "bullet2": "Gelişmiş Home Assistant otomasyonları için tasarlanmıştır. RUBISE'ın kendisinden eylem çalıştırmak için kuralı bir Alarm Tepkisine bağlayın; Sensör Uyarıları başka hiçbir eylem çalıştırmaz.",
            "bullet1": "Olay, mümkün olduğunda temizlenmiş kural, kaynak, sensör, bölge, önem derecesi, zamanlama ve hedef üst verilerini içerir.",
            "body": "Genel olay yayınlama ve kuralın olay seçeneği etkin olduğunda, RUBISE uygun uyarıyı kaydettikten sonra rubise_home_alarm_sensor_alert olayını tetikler."
          },
          "uses": {
            "title": "13. Yaygın kullanımlar",
            "bullet4": "Kapı: kontak, Her zaman, 30 saniye bekleme.",
            "bullet3": "İlaç dolabı: kontak, Her zaman, bakıcı cihazı, Dikkat.",
            "bullet1": "Arka bahçe evi: hareket, Her zaman, sahibinin cihazı, Dikkat, 5 dakika bekleme.",
            "bullet2": "Müstakil garaj: bölge, 22:00-07:00, güvenlik grubu, Dikkat, 2 dakika bekleme.",
            "bullet5": "Dondurucu kapısı: yalnızca istenen açık kalma süresinden sonra etkinleşen şablon ikili sensörü.",
            "body": "Oda adının önemine göre değil, tekrarlanan etkinliğin maliyetine uyan bir önem derecesi ve bekleme seçin."
          },
          "recent": {
            "title": "9. Son uyarılar",
            "bullet1": "Alarm Geçmişi, Bildirim Geçmişi veya kalıcı denetim depolaması değildir.",
            "bullet2": "Saklama günleri ve en fazla girdi sayısı Ayarlar'dan denetlenir ve otomatik olarak temizlenir.",
            "bullet3": "Son uyarıları temizle yalnızca bu akışı kaldırır; kuralları, sensörleri, bekleme zaman damgalarını, Alarm Geçmişi'ni veya Bildirim Geçmişi'ni kaldırmaz.",
            "body": "Son uyarılar, kaynak eşleşmesini, zamanlamayı, beklemeyi ve hedef çözümlemeyi geçmiş gerçek Sensör Uyarısı tetiklemelerinin kısa bir çalışma anı akışıdır. Kuralı, kaynağı, bölgeyi, önem derecesini, hedef özetini ve zamanı gösterebilir."
          },
          "testing": {
            "title": "15. Güvenli test",
            "bullet1": "Bir test cihazı ve Bilgi veya Dikkat önem derecesi kullanın.",
            "bullet4": "Gece yarısını aşan bir zamanlamayı başlangıcına, gece yarısına ve bitişine yakın test edin.",
            "bullet3": "Bastırma sınırlarını doğrulamak için bekleme içinde ve sonrasında tekrarlayın.",
            "bullet2": "Devre dışıyken kaynağı etkinleştirin ve ana alarmın Devre dışı kaldığını doğrulayın.",
            "bullet5": "Kurulu bir etkileşimi yalnızca sirenleri, yükseltmeleri, tepkileri ve güvenilir bir devre dışı bırakma yöntemini gözden geçirdikten sonra test edin.",
            "warning": "Kritik, Acil durum veya kurulu alarm davranışını test etmeden önce güvenlik bildirimleri alabilecek kişileri uyarın.",
            "body": "Önce yönlendirmeyi, ardından gerçek etkinleştirmeyi, beklemeyi, zamanlamayı ve son olarak alarm etkileşimini denetimli bir ortamda test edin."
          },
          "creating": {
            "title": "4. Kural oluşturma",
            "bullet2": "Bilgi, Dikkat, Kritik veya Acil durum önem derecesini seçin.",
            "bullet1": "Etkin bir veya daha fazla bildirim cihazı ya da grubu seçin.",
            "bullet3": "Her zaman, Zamanlanmış veya Devre dışı'yı seçin ve bir bekleme yapılandırın.",
            "bullet4": "İsteğe bağlı denetimler arasında bir Home Assistant olayı ve kaynak türü destekliyorsa yalnızca uyarı yerleşimi bulunur.",
            "bullet5": "Kaydedin, ardından bir sensör durumu değişikliğini benzetmeden yönlendirmeyi ve mesaj işlemeyi doğrulamak için Test'i kullanın.",
            "example": "Arka Bahçe Evi Etkinliği gibi açık bir ad, bir cihaz modelinden veya iç varlık kimliğinden daha kolay teşhis edilir.",
            "body": "Kurallar'ı açın, Uyarı kuralı ekle'yi seçin, amaca dayalı bir ad verin, ardından Yönetilen sensör, Home Assistant ikili sensörü veya Bölge'yi seçin ve tam kaynakları belirleyin."
          },
          "troubleshooting": {
            "title": "16. Sorun giderme",
            "bullet4": "Yanlış saat: Home Assistant'ın saat dilimini, 12/24 saat tercihini ve gece yarısını aşan başlangıç gününü doğrulayın.",
            "bullet5": "Bölge kuralı durdu: bölgenin hâlâ var olduğunu ve etkin sensörler içerdiğini doğrulayın.",
            "bullet2": "Son girdi yok: olay eşleşmeyi, zamanlamayı, beklemeyi veya hedef çözümlemeyi geçemedi.",
            "bullet6": "HA olayı eksik: hem genel Sensör Uyarısı olaylarını hem de kuralın olay seçeneğini etkinleştirin.",
            "bullet1": "Son girdi var ama telefon bildirimi yok: Bildirim Geçmişi'ni ve cihaz teslimat davranışını inceleyin.",
            "bullet3": "Çok fazla uyarı: beklemeyi uzatın, zamanlamayı daraltın veya süreyi dikkate alan bir şablon ikili sensörü kullanın.",
            "body": "Test çalışıyor ama gerçek etkinlik çalışmıyorsa şunları bu sırayla kontrol edin: genel etkinleştirme, kural, kaynak durum geçişi, zamanlama, bekleme, kaynak etkinleştirme, geçerli bölge üyeliği ve hedef kullanılabilirliği."
          },
          "alertOnly": {
            "title": "8. Yalnızca uyarı sensörleri",
            "bullet3": "Bir sensörü taşımak normal mod ve bölge davranışını değiştirir.",
            "bullet1": "Yalnızca uyarı, bir sensör düzenleme seçimidir; bir bildirim anahtarı değildir.",
            "warning": "Bir yalnızca uyarı taşımasını onaylamadan önce Modlar'ı ve bölge üyeliğini gözden geçirin.",
            "bullet2": "Home Assistant ikili sensör kurallarına veya doğrudan bölge kurallarına uygulanmaz.",
            "body": "Desteklenen yönetilen sensör kuralları, sensörleri özel yalnızca uyarı alanına taşıyabilir. Sensör Sensör Uyarıları için etkin kalır ancak bu bölge atamasıyla ana alarmı tetiklemez."
          },
          "targets": {
            "title": "5. Hedefler ve önem derecesi",
            "bullet1": "Bilgi, rutin etkinlik için uygundur.",
            "bullet2": "Dikkat, ilgi gerektiren etkinlik içindir.",
            "bullet3": "Kritik ve Acil durum daha güçlü cihaz davranışı seçebilir ve bilinçli olarak kullanılmalıdır.",
            "bullet4": "Bildirim Geçmişi, cihaz başına gerçek teslimat denemelerini kaydeder; Son uyarılar yalnızca Sensör Uyarıları tetikleme akışıdır.",
            "warning": "Kritik veya Acil durum önem derecesindeki rutin hareket, o cihaz için yapılandırılmış ses veya ses düzeyi geçersiz kılma davranışına yol açabilir.",
            "body": "Bir kural seçili gruplarını ve cihazlarını şu anda etkin olan bildirim cihazlarına çözümler. Gruplar geçerli üyeliklerini kullanır. Etkin hiçbir hedef çözümlenmezse RUBISE göndermez ve başarılı bir Son uyarılar tetiklemesi oluşturmaz."
          },
          "overview": {
            "title": "1. Sensör Uyarıları ne yapar",
            "bullet1": "Alarmı kurmaz veya devre dışı bırakmazlar.",
            "bullet2": "Giriş Gecikmesi'ne veya Tetiklendi durumuna girmezler.",
            "bullet3": "Sirenleri, alarm tepkilerini veya Tarifleri etkinleştirmezler.",
            "bullet4": "Bildirim cihazı teslimat ayarları ve Mesaj Düzenleyici davranışı yine geçerlidir.",
            "body2": "Gerçek bir gönderim denendikten sonra RUBISE temizlenmiş bir Son uyarılar girdisi saklar ve isteğe bağlı bir Home Assistant olayı tetikleyebilir.",
            "example": "Sensör Uyarılarını bir bahçe evi, kapı, posta kutusu, dolap, dondurucu kapısı, atölye, depo odası veya izinsiz giriş sayılmadan bilinmeye değer başka bir etkinlik için kullanın.",
            "body": "Sensör Uyarıları, RUBISE Home Alarm devre dışı olsa bile seçili ikili etkinlik kaynakları etkin hale geldiğinde sizi bilgilendirir. Eşleşen bir kural göndermeden önce zamanlamasını, kaynak başına beklemesini ve etkin bildirim hedeflerini kontrol eder."
          },
          "sources": {
            "title": "3. Kaynaklar ve kural türleri",
            "bullet2": "Bölge kuralları bölge kimliklerini saklar ve geçerli üyeliği çalışma anında çözümler.",
            "bullet3": "Bir sensörü seçili bir bölgeye taşımak veya bölgeden çıkarmak, bölge kuralının neyi izlediğini değiştirir.",
            "bullet4": "Boş, silinmiş veya geçersiz bir bölge uyarı üretemez ve yapılandırmanın gözden geçirilmesini gerektirir.",
            "bullet1": "Sayısal varlıklar doğrudan izlenmez; önce bir Home Assistant eşik veya şablon ikili sensörü oluşturun.",
            "example": "Bir sınırın üzerindeki dondurucu sıcaklığı: sayısal sensör -> Home Assistant eşik ikili sensörü -> Sensör Uyarısı kuralı.",
            "body": "Yönetilen sensör kuralları RUBISE tarafından yönetilen kaynakları izler; buna desteklenen RF Bridge, MQTT, ESPHome, Home Assistant ve özel sensörler dahildir. Home Assistant ikili sensör kuralları seçili binary_sensor varlıklarını izler. Bölge kuralları seçili RUBISE bölgelerinin geçerli üyelerini izler."
          },
          "settings": {
            "title": "10. Sensör Uyarıları ayarları",
            "bullet2": "Varsayılanlar yeni veya eksik kural değerlerini doldurur; ana alarm modlarını değiştirmez.",
            "bullet3": "Bu ayarlar giriş gecikmesini, tetikleme hatırlatıcılarını, sirenleri veya alarm bildirim kurallarını değiştirmez.",
            "bullet1": "Kurala özgü hedefler, önem derecesi, bekleme, zamanlama ve olay ayarları, saklandıkları yerde önceliklidir.",
            "body": "Ayarlar, Sensör Uyarıları varsayılanlarını ve çalışma anı akışı sınırlarını içerir: varsayılan grup, önem derecesi, bekleme, otomatik Home Assistant saati, Home Assistant olay ilkesi ile Son uyarılar saklama süresi ve en fazla girdi sayısı."
          },
          "schedules": {
            "title": "6. Zamanlamalar ve zaman pencereleri",
            "example": "Müstakil garaj: hafta içi 22:00-06:00 ve hafta sonları 23:00-08:00.",
            "bullet1": "Birden çok pencere farklı hafta içi ve hafta sonu dönemlerini kapsayabilir.",
            "bullet3": "Yaz saati değişiklikleri Home Assistant'ın sağladığı saat dilimi verilerini izler.",
            "bullet2": "Home Assistant'ın geçerli saat dilimi otomatik olarak kullanılır; geçersiz bir platform saat dilimi çalışma anında güvenle UTC'ye döner.",
            "body2": "Pazartesi 22:00'den 06:00'ya gibi gece yarısını aşan bir pencere Pazartesi gecesi başlar ve Salı sabahına devam eder. Seçilen gün başlangıç günüdür.",
            "body": "Her zaman, etkinliğe her saatte izin verir. Zamanlanmış, etkinliğe yalnızca kayıtlı pencerelerden birinin içinde izin verir. Devre dışı, kuralı tutar ancak asla tetiklenmesine izin vermez."
          },
          "limits": {
            "title": "17. Sınırlar ve Home Assistant otomasyonları",
            "bullet2": "Rastgele hizmetler, betikler, yeniden denemeler, dallanma veya cihaz denetimi için Home Assistant otomasyonlarını kullanın.",
            "bullet3": "İzinsiz giriş durumu, giriş gecikmesi, sirenler, tepkiler, hatırlatıcılar ve yükseltme için ana alarmı kullanın.",
            "bullet1": "Sayısal değerler, süreler veya bileşik koşullar için Home Assistant eşik veya şablon ikili sensörü kullanın.",
            "bullet4": "Sensör Uyarılarını öngörülebilir zamanlamalar, beklemeler, hedefler ve önem derecesiyle kısa etkinlik farkındalığı için saklayın.",
            "body": "Sensör Uyarıları bilerek ikili etkinliği izler ve yalnızca bildirim amaçlı yönlendirme sağlar. Genel bir otomasyon motoru değildirler."
          },
          "cooldown": {
            "title": "7. Bekleme ve tekrarlanan etkinlik",
            "bullet4": "Son uyarıları temizlemek kural bekleme zaman damgalarını sıfırlamaz.",
            "bullet1": "Bekleme içindeki etkinlik atılır; sonraki bir teslimat için sıraya alınmaz.",
            "bullet2": "Geçen süre beklemeye eşit veya ondan büyük olduğunda bir etkinleşme uygundur.",
            "bullet3": "Bekleme zaman damgaları, hedefler çözümlendikten ve bildirim denemeleri tamamlandıktan sonra güncellenir.",
            "example": "60 saniyelik bir beklemeyle, 12:00:00'daki bir uyarıdan sonra 12:00:20'deki etkinlik bastırılır; 12:01:00'deki etkinlik uygun olabilir.",
            "body": "Bekleme kural başına ve tetikleyen kaynak başına kontrol edilir. Bir bölge kuralında, bir sensörün beklemesi aynı bölgedeki farklı bir sensörü otomatik olarak bastırmaz."
          },
          "comparison": {
            "title": "2. Sensör Uyarıları ve ana alarm",
            "bullet1": "Aynı fiziksel sensör her iki sisteme de katılabilir.",
            "bullet2": "Sensör Uyarısı, o sensör kurulu modda uygunsa normal bir alarm tetiklemesini asla engellemez.",
            "bullet3": "Bir sensörü her moda eklemek onu izinsiz giriş algılamaya dönüştürür; bir uyarı kuralı eklemek ise yalnızca uygun etkinliği bildirir.",
            "warning": "Etkin bir alarm bölgesine de ait olan bir sensörü test ederken her iki sonucu da bekleyin ve sirenler, yükseltmeler ile alarm bildirimleri için plan yapın.",
            "body": "Ana alarm, geçerli kurulu moda göre etkin bölgeleri korur ve Giriş Gecikmesi'ne veya Tetiklendi durumuna girebilir. Sensör Uyarıları ise kendi kaynakları, zamanlaması, hedefleri, önem derecesi ve beklemesi olan bağımsız, yalnızca bildirimli kurallardır."
          }
        },
        "title": "Sensör Uyarıları yardımı",
        "openAria": "Sensör Uyarıları yardımını aç",
        "intro": "Bildirim amaçlı sensör ve bölge izlemenin ana alarm durumunu değiştirmeden nasıl çalıştığını öğrenin.",
        "safetyNote": "Sensör Uyarıları alarm devre dışıyken bildirim yapabilir, ancak asla kurmaz, devre dışı bırakmaz, Giriş Gecikmesi başlatmaz, siren tetiklemez veya alarm tepkileri çalıştırmaz."
      },
      "sosDuress": {
        "title": "SOS / Zorlama yardımı",
        "intro": "Acil durum profillerini, PIN'leri, olayları, bildirimleri, Akıllı Alarm Kartı denetimlerini, donanım kaynaklarını ve güvenli testi anlayın.",
        "openAria": "SOS ve Zorlama yardımını aç",
        "safetyNote": "SOS ve Zorlama güvenilir kişilerle iletişime geçebilir, kalıcı acil durum olayları oluşturabilir veya normal alarmı tetikleyebilir. Birinin buna güvenmesinden önce her davranışı ve teslimat hedefini gözden geçirin.",
        "snapshot": {
          "enabled": "Acil durum iş akışı",
          "incident": "Geçerli olay",
          "targets": "Doğrudan rotalar",
          "sources": "Etkin kaynaklar",
          "repeat": "Tekrar ilkesi",
          "escalation": "Yükseltme"
        },
        "related": {
          "devices": "Bildirim Cihazlarını aç",
          "messageEditor": "Mesaj Düzenleyici'yi aç",
          "history": "Bildirim Geçmişi'ni aç",
          "alarmCard": "Alarm Kartı ayarlarını aç",
          "esphome": "ESPHome Manager'ı aç",
          "users": "Kullanıcıları ve kimlik bilgilerini aç",
          "system": "Sistem ayarlarını aç",
          "alarmHistory": "Alarm Geçmişi'ni aç"
        },
        "sections": {
          "overview": {
            "title": "1. SOS / Zorlama nedir",
            "body": "SOS / Zorlama, RUBISE'ın yalnızca acil durumlar için iş akışıdır. Bir acil durum profili, davranışı, kaynağı, bildirim rotası ve olay yaşam döngüsüyle ayrı, kalıcı bir olay oluşturur.",
            "body2": "Normal alarmdan bağımsız kalabilir veya bilinçli olarak normal Tetiklendi yoluna girebilir. Hangi etkinin oluşacağına seçilen davranış karar verir.",
            "bullet1": "Zorlama, gizli zorla devre dışı bırakma durumları için tasarlanmıştır.",
            "bullet2": "SOS, açık panik veya hemen yardım gerektiren durumlar için tasarlanmıştır.",
            "bullet3": "Etkin bir olay, normal alarm sakin görünse veya sonradan durum değiştirse bile ayrıca incelenebilir kalır.",
            "example": "Özel bir panik düğmesi görünür bir SOS olayı oluşturabilir; bir Zorlama PIN'i ise görünüşte normal bir devre dışı bırakma sırasında gizli bir olay oluşturabilir."
          },
          "separation": {
            "title": "2. Alarmdan neden ayrı",
            "body": "Normal alarm durumu, mülkün Devre dışı, Kuruluyor, Beklemede, Kurulu veya Tetiklendi olup olmadığını yanıtlar. Bir acil durum olayı ise birinin SOS veya Zorlama bildirip bildirmediğini ve müdahale edenlerin onu kabul edip etmediğini veya çözüp çözmediğini yanıtlar.",
            "bullet1": "Yalnızca Olay, alarm durumunu değiştirmeden bildirebilir ve denetleyebilir.",
            "bullet2": "Sessiz Zorlama, olay etkin kalırken gizli etkisini uygulayabilir.",
            "bullet3": "Alarmı Tetikle, bilinçli olarak hem bir acil durum olayı hem de normal bir alarm tetiklemesi oluşturur.",
            "warning": "Sakin veya Devre dışı bir alarm yüzeyini, hiçbir Zorlama olayının bulunmadığının kanıtı saymayın."
          },
          "comparison": {
            "title": "3. Zorlama ile SOS",
            "body": "Profil, etkinleştirmenin anlamını ifade eder. Zorlama gizliliğe, SOS görünür acil durum müdahalesine öncelik verir. Her iki profil de uyumlu bir davranışla eşleştirilebilir, ancak eşleştirme gerçek kullanım durumuna uymalıdır.",
            "bullet1": "Zorlama profili: zorla etkileşim, gizli bildirim, güvenilir alıcılar, varsayılan olarak ihtiyatlı arayüz.",
            "bullet2": "SOS profili: açık panik, görünür olay, acil durum bildirimleri, isteğe bağlı alarm tetikleme.",
            "bullet3": "İki profil için farklı PIN'ler ve açıkça etiketlenmiş donanım kaynakları kullanın.",
            "warning": "Gizli bir Zorlama iş akışını, birini daha büyük riske atabilecek görünür göstergeler yayınlayacak şekilde yapılandırmayın."
          },
          "behaviors": {
            "title": "4. Davranış modları",
            "body": "Her etkinleştirme, arka uca ait dört davranış modundan birini kullanır.",
            "bullet1": "Sessiz Zorlama: gizli bir olay oluşturur, güvenilir bildirimleri gönderir ve yapılandırılmış sakin görünümlü etkiyi uygular.",
            "bullet2": "Sesli Panik: görünür bir acil durum olayı oluşturur ve sirenler veya acil durum eylemleriyle eşleştirilebilir.",
            "bullet3": "Yalnızca Olay: normal alarm durumunu değiştirmeden bir olay oluşturur ve bildirir.",
            "bullet4": "Alarmı Tetikle: bir olay oluşturur ve tepkileri ile alarm bildirimleri dahil normal alarm tetikleme hattına girer.",
            "warning": "Alarmı Tetikle, hem SOS / Zorlama bildirimleri hem de normal Alarm Tetiklendi bildirimleri üretebilir. Her iki rotayı da test edin."
          },
          "pins": {
            "title": "5. PIN'ler, varsayılanlar ve kilitleme",
            "body": "Zorlama etkinleştirme, SOS etkinleştirme ve olay denetimi ayrı PIN ayarları kullanır. Ham PIN değerleri bu kılavuzda asla gösterilmez, yapılandırma API'leri tarafından döndürülmez ve bildirimlere veya olaylara dahil edilmez.",
            "bullet1": "Varsayılan Zorlama PIN'i 000000'dır. Gerçek kullanımdan önce değiştirin; Zorlama PIN desteği varsayılan yapılandırmada etkin başlar.",
            "bullet2": "Varsayılan SOS PIN'i 111111'dir. SOS PIN desteği devre dışı başlar.",
            "bullet3": "Varsayılan olay denetimi PIN'i 222222'dir. Olay denetimi devre dışı başlar ve SOS'u etkinleştiremez.",
            "bullet4": "Varsayılan acil durum PIN'leri korunduğunda açık bir test onayı gerektirir.",
            "bullet5": "Acil durum etkinleştirmesine, ilkeye göre normal PIN kilitlemesi sırasında izin verilebilir. Olay denetimi kilitleme erişimi ayrı bir ayardır ve varsayılan olarak kapalıdır.",
            "bullet6": "Yapılandırma değişiklikleri ve yönetici korumalı çözme yine Yapılandırma Kilidi'ni ve arka uç yetkilendirmesini izler.",
            "warning": "Normal bir kullanıcı PIN'ini, Zorlama PIN'ini, SOS PIN'ini veya olay denetimi PIN'ini asla yeniden kullanmayın."
          },
          "lifecycle": {
            "title": "6. Olay yaşam döngüsü",
            "body": "Bir olay Etkin, Kabul edildi ve Çözüldü durumlarından geçer. Bu durumlar normal alarm durumundan bağımsızdır.",
            "bullet1": "Etkin: acil durum çözülmemiş durumdadır ve tekrarlar veya yükseltme sürebilir.",
            "bullet2": "Kabul edildi: yetkili bir kişi olayın görüldüğünü kaydeder; olay çözülmüş değildir.",
            "bullet3": "Çözüldü: olay çözülmüştür, tekrar bildirimleri durur ve çözen kişi güvenle kaydedilir.",
            "bullet4": "Bir olay etkinken tekrarlanan etkinleştirme, ilgisiz bir normal alarm durumu oluşturmak yerine etkin olayı günceller.",
            "bullet5": "Son olaylar listesi bir inceleme yüzeyidir; denetim ve alarm geçmişi kalıcı kanıt yüzeyleri olmaya devam eder.",
            "warning": "Kabul edildi güvende anlamına gelmez ve otomatik olarak Çözüldü anlamına da gelmez."
          },
          "notifications": {
            "title": "7. Bildirimler, tekrarlar ve yükseltme",
            "body": "SOS / Zorlama, cihaz başına dil, önem derecesi davranışı, teslimat davranışı, doğrudan cihazlar, gruplar, Mesaj Düzenleyici şablonları ve Bildirim Geçmişi dahil normal bildirim motorunu kullanır.",
            "bullet1": "Tekrar devre dışı bırakılabilir, kabul edilene kadar veya çözülene kadar sürdürülebilir.",
            "bullet2": "Varsayılan tekrar aralığı beş dakikadır; çalışma anı doğrulaması en az 30 saniye uygular.",
            "bullet3": "İlke etkin olduğunda kabul etme hatırlatıcıları durdurur. Çözme, etkin olayın tekrarlarını her zaman durdurur.",
            "bullet4": "Yükseltme isteğe bağlıdır ve varsayılan olarak devre dışıdır. Yalnızca olay yapılandırılan gecikmeden sonra çözülmemiş kaldığında çalışır.",
            "bullet5": "Kabul etme, yükseltmeyi yalnızca yükseltme ilkesi açıkça belirtirse durdurur; çözme onu durdurur.",
            "bullet6": "Bildirim Geçmişi, cihaz başına denemeleri bir insanın aldığını iddia etmeden Kabul edildi, Başarısız, Atlandı, Beklemede veya Kesintiye uğradı olarak kaydeder.",
            "warning": "Yalnızca güvenilir alıcıları seçin. Acil durum mesajları bir olayın veya gizli Zorlama etkinliğinin gerçekleştiğini ele verebilir."
          },
          "incidentControl": {
            "title": "8. Kabul etme ve çözme",
            "body": "Panel ve Akıllı Alarm Kartı denetimleri arka uç yetkilendirme bayraklarını kullanır. İlkeye bağlı olarak bir işlem doğrudan kullanılabilir, bir olay denetimi PIN'i gerektirebilir veya bir yönetici PIN'i gerektirebilir.",
            "bullet1": "Kabul etme, birinin olayı gördüğünü kaydeder ve yapılandırıldığında hatırlatıcıları durdurabilir.",
            "bullet2": "Çözme, olayı çözer, tekrar bildirimlerini durdurur ve kimin çözdüğünü kaydeder.",
            "bullet3": "Çözmek için yönetici gerektir varsayılan olarak etkindir.",
            "bullet4": "İsteğe bağlı olay denetimi PIN'i kabul etme, çözme veya önce kabul edip sonra çözme için yapılandırılabilir.",
            "bullet5": "Olay denetimi PIN girişi yalnızca bir SOS / Zorlama olayı etkinken çalışır ve kendisi SOS'u tetiklemez.",
            "warning": "Bir olayı yalnızca bildirimleri susturmak için çözmeyin. Önce acil durumun çözüldüğünü doğrulayın."
          },
          "sources": {
            "title": "9. Acil durum kaynakları",
            "body": "Özel kaynak kayıtları, yönetilen bir sensörü veya donanım sinyalini Zorlama veya SOS olarak tanımlayabilir ve davranışını seçebilir. Kaynaklar desteklenen RF Bridge, MQTT, Home Assistant, ESPHome veya yönetilen sensör yollarından beslenebilir.",
            "bullet1": "Yalnızca acil durum, kaynağı normal alarm katılımından hariç tutar.",
            "bullet2": "Ayrıca alarm sensörü, kaynağın acil durum etkinleştirmesine ek olarak normal mod değerlendirmesine de uygun kalmasını sağlar.",
            "bullet3": "Devre dışı, eksik, bilinmeyen veya geçersiz kaynaklar acil durum yetkisi kazanmaz.",
            "bullet4": "Retained bir MQTT taraması veya bilinmeyen bir kimlik bilgisi kendi güvenlik yolu tarafından reddedilir ve bir acil durum PIN denemesi olmaz.",
            "warning": "Normal izinsiz giriş davranışı bilinçli olarak gerekmedikçe özel panik veya gizli girdiler için Yalnızca acil durum'u kullanın."
          },
          "smartCard": {
            "title": "10. Akıllı Alarm Kartı kurulumu",
            "body": "Alarm Kartı ayarları olay görünürlüğünü, isteğe bağlı eylemleri, görünür bir SOS basılı tutma düğmesini ve gizli hareketleri denetler. Bunlar sunum ve girdi denetimleridir; arka uç yine her isteği doğrular.",
            "bullet1": "Görünür SOS olayları varsayılan olarak açıktır; ihtiyatlı Zorlama olayları varsayılan olarak gizlidir.",
            "bullet2": "Kabul et ve Çöz denetimleri varsayılan olarak açıktır ancak yalnızca olay ve arka uç ilkesi izin verdiğinde görünür.",
            "bullet3": "Görünür SOS düğmesi varsayılan olarak kapalıdır. Etkinleştirildiğinde varsayılan üç saniyelik onaylı bir basılı tutma kullanır.",
            "bullet4": "Gizli acil durum eylemleri varsayılan olarak kapalıdır; sol üst, sağ üst, sol alt veya sağ alt köşeyi basılı tutma, Devre dışı bırak'ı basılı tutma veya seçilen bir PIN düğmesini basılı tutma kullanabilir.",
            "bullet5": "Gizli basılı tutmalar varsayılan olarak üç saniyedir ve bir onay adımı gerektirebilir.",
            "bullet6": "PIN korumalı eyleme geçirilebilir denetimler, daha sonra kullanıldıklarında geçerli olay durumuna ve yetkilendirmeye tabi kalır.",
            "warning": "Gizli hareketler, belirsizlik yoluyla güvenlik değildir. Kazara etkinleştirme riskini her telefon ve tablet düzeninde test edin."
          },
          "hardware": {
            "title": "11. ESPHome ve donanım panelleri",
            "body": "Yönetilen ESPHome panelleri ve yapılandırılmış diğer entegrasyonlar, RUBISE'ın normal acil durum hattı üzerinden bir SOS / Zorlama niyeti gönderebilir. Panel bir niyet sağlar; kimlik, yetkilendirme, davranış, olay oluşturma ve bildirim yönlendirmesi RUBISE'a aittir.",
            "bullet1": "Gerçek PIN'leri, etiketleri veya kimlik bilgisi gizli bilgilerini oluşturulan YAML'a, MQTT konularına, günlüklere veya düğme etiketlerine koymayın.",
            "bullet2": "SOS, Zorlama, kabul etme ve çözme işlemleri için ayrı denetimler ve bilinçli basılı tutma davranışı kullanın.",
            "bullet3": "Donanıma güvenmeden önce çevrimdışı, yeniden bağlanma, yinelenen basma ve kullanılamayan hizmet davranışını doğrulayın.",
            "bullet4": "Bir donanım başarı göstergesi yalnızca yerel bir düğmeye basmayı değil, arka uç sonucunu yansıtmalıdır.",
            "example": "Bir duvar panik düğmesi bir SOS niyeti gönderir. RUBISE olayı oluşturur ve kabul edilen veya reddedilen sonucu yönetilen panel yolu üzerinden döndürür."
          },
          "events": {
            "title": "12. Home Assistant olayları",
            "body": "Gelişmiş otomasyonlar PIN'leri veya kimlik bilgisi gizli bilgilerini almadan temizlenmiş yaşam döngüsü olaylarını dinleyebilir.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Otomasyonlar bir olayın bir insan tarafından incelendiğini varsaymamalıdır. Açık koşullar ekleyin, döngülerden kaçının ve Kabul edildi ile Çözüldü arasındaki ayrımı koruyun."
          },
          "uses": {
            "title": "13. Önerilen kullanımlar",
            "body": "Acil durum profillerini yalnızca kalıcı bir olayın ve bilinçli bir müdahale yolunun değerli olduğu durumlarda kullanın.",
            "bullet1": "Benzersiz bir Zorlama PIN'i ve güvenilir özel alıcılarla gizli zorla devre dışı bırakma bildirimi.",
            "bullet2": "Görünür bir SOS olayı oluşturan bilinçli bir panik düğmesi.",
            "bullet3": "Normal alarm tetiklemesi uygunsuz olduğunda Yalnızca Olay kullanan bir tıbbi veya yardım düğmesi.",
            "bullet4": "Alarmı Tetikle ile sirenleri ve normal alarmı bilerek tetikleyen bir acil durum girdisi.",
            "bullet5": "Yetkili müdahale edenler için açık kabul etme ve çözme denetimleri olan yönetilen bir duvar paneli."
          },
          "unsafeUses": {
            "title": "14. Kaçınılması gereken güvensiz kullanımlar",
            "body": "Acil durum davranışı rutin, gürültülü veya belirsiz denetimlere bağlanmamalıdır.",
            "bullet1": "Denetimli test dışında kolay tahmin edilen bir varsayılan PIN kullanmayın.",
            "bullet2": "Gizli Zorlama bildirimlerini güvenilmeyen, paylaşılan veya belirgin şekilde görüntülenen cihazlara göndermeyin.",
            "bullet3": "Güçlü filtreleme ve açık bir neden olmadan sıradan hareket sensörlerini panik girdisi olarak kullanmayın.",
            "bullet4": "Tek bir kazara dokunuşun acil durum oluşturmasına izin vermeyin; bilinçli basılı tutmalar veya korumalı donanım kullanın.",
            "bullet5": "Kabul etmenin tehlikeyi çözdüğünü veya bildirimin kabul edilmesinin bir kişinin gördüğünü kanıtladığını varsaymayın.",
            "bullet6": "Doğrulanmış bir güvenlik süreci olmadan olayları otomatik olarak çözen Home Assistant otomasyonları oluşturmayın."
          },
          "setup": {
            "title": "15. Eksiksiz kurulum öğreticisi",
            "body": "Acil durum iş akışını bildirim teslimatından içeriye doğru oluşturun, ardından etkilenen herkes bunun bir test olduğunu bilirken her katmanı test edin.",
            "bullet1": "Güvenilir Bildirim Cihazlarını, grupları, dili ve teslimat davranışını ekleyin ve test edin.",
            "bullet2": "SOS / Zorlama'yı etkinleştirin ve Zorlama ile SOS için ayrı varsayılan davranışlar seçin.",
            "bullet3": "Kullanmayı planladığınız her acil durum PIN'ini değiştirin; kullanılmayan PIN türlerini devre dışı bırakın.",
            "bullet4": "Tekrar ve yükseltme durdurma ilkelerini seçin ve hedeflerini doğrulayın.",
            "bullet5": "Olay denetimi ve yöneticiyle çözme ilkesini bilinçli olarak yapılandırın.",
            "bullet6": "Özel acil durum kaynakları ekleyin ve Yalnızca acil durum ile Ayrıca alarm sensörü arasında karar verin.",
            "bullet7": "Gerekirse Akıllı Alarm Kartı görünürlüğünü, denetimlerini, basılı tutmalarını ve gizli hareketleri yapılandırın.",
            "bullet8": "ESPHome veya donanım niyetlerini gizli bilgi gömmeden yapılandırın ve doğrulayın.",
            "bullet9": "Teslimat testleri gönderin, ardından işaretlenmiş bir test olayını oluşturun, kabul edin ve çözün.",
            "bullet10": "İş akışının hazır olduğunu söylemeden önce Bildirim Geçmişi'ni, Alarm Geçmişi'ni ve Yapılandırma Denetim Günlüğü'nü inceleyin.",
            "warning": "Testlerden önce her alıcıya haber verin. Sesli Panik ve Alarmı Tetikle gerçek hane tepkilerini etkinleştirebilir."
          },
          "testing": {
            "title": "16. Güvenli test öğreticisi",
            "body": "Görünür panik veya normal alarm tetiklemesini test etmeden önce bildirimlerle ve Yalnızca Olay ile başlayın.",
            "bullet1": "Alarmın Devre dışı olduğunu ve güvenilir bir yönetici kimlik bilgisinin hazır olduğunu doğrulayın.",
            "bullet2": "Panel teslimat testini kullanın ve amaçlanan her cihazı Bildirim Geçmişi'nde doğrulayın.",
            "bullet3": "Bir Yalnızca Olay testi oluşturun, Etkin olduğunu doğrulayın, kabul edin, Kabul edildi olduğunu doğrulayın, ardından çözün.",
            "bullet4": "Kabul edilene kadar tekrarı ve çözülene kadar tekrarı kısa, güvenli bir aralıkla test edin, ardından amaçlanan aralığı geri yükleyin.",
            "bullet5": "Aynı anda bir donanım veya kart kaynağını test edin ve profilini, davranışını, kaynak etiketini ve olay görünürlüğünü doğrulayın.",
            "bullet6": "Ancak ondan sonra Sessiz Zorlama, Sesli Panik veya Alarmı Tetikle'yi sirenler ve tepkiler denetim altındayken test edin.",
            "warning": "Duyurusuz bir Zorlama veya panik testi asla yapmayın. Acil durum alıcıları olay gerçekmiş gibi yanıt verebilir."
          },
          "edgeCases": {
            "title": "17. Uç durumlar",
            "body": "Yapılandırma, kimlik, durum veya teslimat eksik olduğunda acil durum işleme temkinli kalır.",
            "bullet1": "Kabul etme hatırlatıcıları durdurabilir ancak olayı çözülmemiş bırakır.",
            "bullet2": "Kabul etmeyi durdurma seçeneği etkinleştirilmedikçe yükseltme kabul edildikten sonra da sürebilir.",
            "bullet3": "Bir bildirim hizmeti hatası olayı silmez veya çözmez.",
            "bullet4": "Alarmı Tetikle hem acil durum hem de normal Alarm Tetiklendi bildirim akışları üretebilir.",
            "bullet5": "İhtiyatlı Zorlama olayları açıkça etkinleştirilmedikçe kart tarafından gizlenir, ancak arka uçta etkin kalır.",
            "bullet6": "Devre dışı bir olay denetimi PIN'i normal tuş takımından kabul edemez veya çözemez.",
            "bullet7": "Normal kilitleme sırasında olay denetimi erişimi, ayrıca etkinleştirilmedikçe reddedilir.",
            "bullet8": "Son arayüz girdilerini temizlemek denetim veya alarm geçmişi kanıtını silmez.",
            "bullet9": "Yinelenen veya tekrarlanan etkinleştirme, ilgisiz eylemleri yetkilendirmek yerine etkin acil durum bağlamını günceller.",
            "bullet10": "Yapılandırma Kilidi ayar değişikliklerini korur ancak çalışma anı acil durum yetkilendirmesinin yerini almaz."
          },
          "troubleshooting": {
            "title": "18. Sorun giderme",
            "body": "İş akışını sırayla izleyin: genel etkinleştirme, kaynak veya PIN, seçilen davranış, etkin olay, hedef çözümleme, cihaz başına teslimat ve olay denetimi yetkilendirmesi.",
            "bullet1": "Olay yok: SOS / Zorlama'nın, PIN'in veya kaynağın ve profilinin etkin olduğunu doğrulayın.",
            "bullet2": "Olay var ama telefon mesajı yok: yapılandırılmış hedefleri, Bildirim Cihazlarını ve Bildirim Geçmişi'ni inceleyin.",
            "bullet3": "Zorlama kartta görünmüyor: ihtiyatlı olaylar varsayılan olarak gizlidir; kart görüntüleme ayarını güvenle gözden geçirin.",
            "bullet4": "Kabul et veya Çöz eksik: kart görünürlüğünü ve arka uç can_acknowledge ile can_clear ilkesini inceleyin.",
            "bullet5": "Yönetici PIN'i istendi: çözme varsayılan olarak yönetici korumalıdır.",
            "bullet6": "Tekrar kabul edildikten sonra sürüyor: tekrar çözülene kadar sürecek şekilde yapılandırılmış olabilir veya kabul edince durdurma kapalı olabilir.",
            "bullet7": "Yükseltme olayı eksik: yükseltmenin etkin olduğunu, gecikmenin geçtiğini, olayın çözülmemiş kaldığını ve olay yayınlamanın etkin olduğunu doğrulayın.",
            "bullet8": "Donanım basması reddedildi: yönetilen panel sonucunu ve arka uç günlüklerini inceleyin; yalnızca yerel bir LED'e güvenmeyin."
          },
          "security": {
            "title": "19. Güvenlik ve gizlilik sınırları",
            "body": "RUBISE acil durum yetkilendirmesini ve olay durumunu arka uçta tutar. Bu kılavuz ve canlı özeti salt okunurdur ve yapılandırılmış PIN'leri, ham etiketleri, kimlik bilgisi takma adlarını, eylem belirteçlerini veya bildirim kimlik bilgilerini asla göstermez.",
            "bullet1": "PIN'ler korumalı arka uç yolları üzerinden doğrulanır ve panele geri döndürülmez.",
            "bullet2": "Bildirimler ve olaylar ham kimlik bilgilerini değil, temizlenmiş bağlamı içerir.",
            "bullet3": "Olay ve denetim kayıtları, mümkün olduğunda gizli bilgileri ifşa etmeden güvenli aktörleri ve kaynakları tanımlar.",
            "bullet4": "Acil durum ayarlarına, canlı olay ayrıntılarına ve teslimat hedeflerine yalnızca yetkili yapılandırma kullanıcıları erişmelidir.",
            "bullet5": "Yedekleme, tanılama, MQTT, ESPHome ve otomasyon çıktılarını hane dışında paylaşmadan önce gözden geçirin.",
            "warning": "SOS / Zorlama yerel bir güvenlik yardımcısıdır; izlenen bir acil durum hizmeti değildir. Bulunduğunuz yerde gerçek yardıma nasıl ulaşılacağını doğrulayın."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Modları aç",
          "sensors": "Sensörleri aç",
          "alarmHistory": "Alarm Geçmişi'ni aç",
          "alarmScheduler": "Alarm Zamanlayıcı'yı aç",
          "alarmReactions": "Alarm Tepkilerini aç",
          "actionSchedules": "Eylem Zamanlamalarını aç",
          "smartArm": "Akıllı Kurma Tetikleyicilerini aç",
          "vacationSchedules": "Tatil Zamanlamalarını aç",
          "notificationHistory": "Bildirim Geçmişi'ni aç",
          "phoneDeparture": "Telefonla Ayrılma kurulumunu aç",
          "tags": "Etiketler'i aç"
        },
        "title": "Tarifler yardımı",
        "snapshot": {
          "current": "Geçerli görünüm",
          "reactions": "Etkin tepkiler",
          "alarmSchedules": "Etkin alarm zamanlamaları",
          "smartArm": "Etkin Akıllı Kurma kuralları",
          "actionSchedules": "Etkin eylem zamanlamaları",
          "vacationSchedules": "Etkin tatil zamanlamaları"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Uç durumlar",
            "bullet3": "Yeniden başlatmalar kaçırılan zaman geri çağrılarını yeniden oynatmaz.",
            "bullet1": "Silinmiş veya kullanılamayan varlıklar tahmin edilmek yerine eylemlerini engeller veya başarısız kılar.",
            "bullet2": "Çakışan zamanlamalar, mod sınırları veya saatler engellemedikçe ikisi de çalışabilir.",
            "bullet5": "Yinelenen geri çağrılar mümkün olduğunda korunur, ancak bağımsız tarifler bağımsız kalır.",
            "body": "Yapılandırma veya Home Assistant durumu beklenmedik şekilde değiştiğinde çalışma anı kontrolleri bilinçli olarak temkinlidir.",
            "bullet4": "Genel kurma koruması, geçerli alarm durumu Devre dışı olmadıkça her kurma isteğini reddeder."
          },
          "alarmScheduler": {
            "title": "5. Alarm Zamanlayıcı",
            "warning": "Bir Alarm Zamanlayıcı girdisini test etmek gerçek alarmı kurabilir veya devre dışı bırakabilir.",
            "bullet2": "Zamanlanmış devre dışı bırakma güvenliği azalttığı için bilinçli olarak isteğe bağlıdır.",
            "bullet3": "Normal mod kullanılabilirliği, sensör kontrolleri, yetkilendirme ve geçerli durum korumaları yine uygulanır.",
            "bullet1": "Ad, etkin durum, eylem, saat, hafta günleri, PIN ilkesi, bekleme ve isteğe bağlı başarı eylemleri her girdiyi tanımlar.",
            "body": "Alarm Zamanlayıcı, Kur: Evde, Dışarıda, Gece, Tatil, Özel atlama veya açıkça izin verilmiş bir Devre dışı bırakma isteğini normal alarm hattı üzerinden gönderir."
          },
          "actionSchedules": {
            "title": "9. Eylem Zamanlamaları",
            "bullet2": "Gece yarısını aşan bitiş eylemleri ertesi gün çalışır.",
            "warning": "Test, yapılandırılmış eylemleri gerçek Home Assistant hedeflerine karşı yürütür.",
            "bullet3": "Yalnızca yapılandırılmış bitiş eylemleri çalışır; RUBISE her hizmet çağrısını nasıl geri alacağını çıkarsamaz.",
            "bullet1": "Ad, etkin durum, hafta günleri, başlangıç ve bitiş saati ve isteğe bağlı alarm modu sınırı uygunluğu denetler.",
            "body": "Eylem Zamanlamaları sabit bir zamanda başlangıç eylem listesini çalıştırır ve bir zaman aralığının sonunda bitiş eylemlerini çalıştırabilir."
          },
          "troubleshooting": {
            "title": "17. Sorun giderme",
            "bullet5": "Yinelenen eylem: çakışan Tarifleri ve Home Assistant otomasyonlarını arayın.",
            "bullet1": "Sonraki çalışma yok: etkin durumu, hafta günlerini, saati ve zamanlayıcı durumunu kontrol edin.",
            "bullet4": "Yanlış yerel saat: Home Assistant saat dilimini ve panel saat görüntüleme ayarını kontrol edin.",
            "bullet3": "Eylem başarısız: hedefin hâlâ var olduğunu ve hizmet veya olay verilerinin geçerli olduğunu doğrulayın.",
            "bullet2": "Engellenen kurma: geçerli alarm durumunu, mod kullanılabilirliğini, PIN ilkesini, sensörleri ve koşulları kontrol edin.",
            "body": "Bir tarif çalışmadığında kayıtlı etkinleştirmesini, zamanlamasını veya tetikleyicisini, çalışma anı güvenlik önlemlerini, hedef çözümlemeyi ve son sonucu bu sırayla izleyin."
          },
          "scheduleConcepts": {
            "title": "4. Zamanlama kavramları",
            "bullet3": "Mod sınırları yürütme anında kontrol edilir.",
            "bullet1": "Etkin ve hafta günü ayarlarının ikisi de bir çalışmaya izin vermelidir.",
            "warning": "Gözetimsiz zamanlamalara güvenmeden önce Home Assistant'ın saat dilimini kontrol edin.",
            "bullet4": "Yeniden başlatma veya kesinti sırasında kaçırılan çalışmalar otomatik olarak yeniden oynatılmaz.",
            "bullet2": "Gece yarısını aşan bir aralık seçilen günde başlar ve ertesi sabah biter.",
            "body": "Zamanlamalar Home Assistant yerel saatini kullanır. Kayıtlı saatler, panel 12 saatlik bir saat gösterse bile 24 saatlik biçimde kalır."
          },
          "smartArm": {
            "title": "6. Akıllı Kurma Tetikleyicileri",
            "bullet2": "Akıllı Kurma yalnızca kurar ve asla devre dışı bırakmaz.",
            "bullet1": "Şablonlar başlangıç noktalarıdır; oluşturulan her alanı gözden geçirin.",
            "bullet3": "Kural artık uygun olmadığında bekleyen gecikme iptal edilir.",
            "warning": "Sık sık kararsızlaşan veya kazara etkinleşen sensörleri değil, kararlı ve bilinçli kaynakları kullanın.",
            "bullet4": "Test değerlendirici bir deneme çalıştırmasıdır ve kuralın kurma isteyip istemeyeceğini bildirir.",
            "body": "Akıllı Kurma yapılandırılmış bir yönetilen sensörü gözlemler ve tetikleyicisi, gecikmesi, zamanlaması, PIN ilkesi, koşulları ve beklemesi geçildikten sonra bir kurma modu isteyebilir."
          },
          "vacationSchedules": {
            "title": "10. Tatil Zamanlamaları",
            "bullet3": "Başlangıç ve bitiş eylemleri gece yarısını aşan pencerelerde de açık kalır.",
            "warning": "Geçici bir geçersiz kılma artık gerekmediğinde Elle Açık'ı kapatın veya temizleyin.",
            "bullet2": "Rutin diğer alarm modlarında çalışmamalıysa yalnızca Tatil modu zorunlu kılınabilir.",
            "bullet1": "Elle Açık bilinçli bir geçersiz kılmadır ve hesaplanan zamanlama penceresinden ayrıdır.",
            "body": "Tatil Zamanlamaları, yalnızca seçilen günlerde ve saatlerde çalışması gereken rutinler için tarih benzeri yinelenen pencereler sağlar."
          },
          "examples": {
            "title": "13. Pratik örnekler",
            "bullet1": "Bir Alarm Zamanlayıcı girdisiyle her hafta içi akşamı Kur: Dışarıda.",
            "bullet2": "Akıllı Kurma ile kararlı bir son çıkış sensörü kapandıktan sonra Kur: Dışarıda iste.",
            "bullet4": "Bir Eylem Zamanlamasıyla gün batımı benzeri sabit saatlerde bir aydınlatma sahnesi çalıştır.",
            "bullet3": "Bir Alarm Tepkisiyle alarm Tetiklendi olduğunda seçili ışıkları aç.",
            "bullet5": "Tatil modu etkinken evde birileri varmış gibi görünen rutinler için bir Tatil Zamanlaması kullan.",
            "body": "Tek bir dar rutinle başlayın, doğrulayın ve ancak ondan sonra daha fazla koşul veya alıcı ekleyin."
          },
          "statusResults": {
            "title": "12. Durumlar ve sonuçlar",
            "bullet1": "Devre dışı, kayıtlı kuralın var olduğu ancak çalışamayacağı anlamına gelir.",
            "bullet2": "Engellendi veya atlandı, istenen hiçbir eylemin neden uygulanmadığını açıklar.",
            "bullet4": "İlgili yaşam döngüsü ve teslimat kanıtı için Alarm ve Bildirim Geçmişi'ni kullanın.",
            "bullet3": "Başarılı bir eylem sonucu, yapılandırılmış hattın isteği kabul ettiği anlamına gelir; son durum için hedefin Home Assistant durumunu inceleyin.",
            "body": "Tarif satırları kayıtlı etkinleştirmeyi ve sonraki çalışma, son çalışma, son sonuç, bekleyen gecikme, hazır, engellendi, atlandı veya devre dışı gibi çalışma anı bilgilerini gösterir."
          },
          "safeTesting": {
            "title": "16. Güvenli test iş akışı",
            "bullet2": "Mümkün olduğunda deneme çalıştırması testlerini kullanın ve her engelleyiciyi okuyun.",
            "bullet1": "Alanları ve hedefleri kontrol ederken tarifi devre dışı tutun.",
            "bullet4": "Gece yarısını aşan zamanlamayı, saat dilimini, mod sınırlarını ve yeniden başlatma davranışını doğrulayın.",
            "bullet5": "Son tarifi yalnızca sonucu ve geçmişi anlaşılır olduktan sonra etkinleştirin.",
            "bullet3": "Gerçek eylem testleri için zararsız bir hedef seçin ve Home Assistant durumunu ve günlüklerini izleyin.",
            "body": "Gözetimsiz yürütmeyi etkinleştirmeden önce yeni rutinleri denetimli bir pencerede, gözlemlenebilir tek bir hedefle test edin."
          },
          "actions": {
            "title": "3. Eylem türleri ve güvenlik",
            "bullet1": "RUBISE bunları doğrulayıp açıkça tanımlayabildiği için kayıtlı hedefleri tercih edin.",
            "bullet2": "Elle varlık kimlikleri listelenmeyen hedefler içindir ve Home Assistant ile tam olarak eşleşmelidir.",
            "warning": "Elle bir eylem testi gerçek bir cihazı açıp kapatabilir, bir betik çalıştırabilir veya gerçek bir olay yayınlayabilir.",
            "bullet3": "Özel olay verileri geçerli JSON olmalı ve PIN, belirteç veya kimlik bilgisi içermemelidir.",
            "body": "Tarif eylemleri kayıtlı bir Home Assistant hedefini denetleyebilir, desteklenen bir hizmeti çağırabilir, bir sahneyi veya betiği etkinleştirebilir ya da özel bir olay yayınlayabilir."
          },
          "phoneDeparture": {
            "title": "7. Telefonla Ayrılma Kurma",
            "bullet3": "Canlı harita yalnızca tanılama içindir ve alarmın kurulup kurulamayacağına asla karar vermez.",
            "bullet2": "Bildirim yönlendirmesi, güncellik, Ev bölgesi hazırlığı ve Kurma koşulları geçmelidir.",
            "warning": "Companion konum yenilemesi en iyi çabayla yapılır. Eski veya kullanılamayan varlık verileri güvenle engeller.",
            "body": "Telefonla Ayrılma profilleri, Evde ve Dışarıda geçişleri için Home Assistant kişi veya cihaz izleyici durumunu yetki kaynağı olarak kullanır.",
            "bullet1": "Profiller izleyebilir, bir Hızlı Kurma istemi gönderebilir veya bir ek süreden sonra otomatik kurma isteyebilir.",
            "bullet4": "Telefonla Ayrılma asla devre dışı bırakmaz ve zaten kurulu, beklemede, kuruluyor, tetiklenmiş, bilinmeyen veya kullanılamayan bir alarmı değiştiremez."
          },
          "haAutomations": {
            "title": "2. Tarifler ve Home Assistant otomasyonları",
            "bullet1": "Görünür alanlar rutinin tamamını anlatıyorsa Tarifleri kullanın.",
            "warning": "Yinelenen çalıştırma bilinçli değilse aynı rutini her iki sistemde de çalıştırmaktan kaçının.",
            "body": "Tarifler, yaygın alarm rutinleri için bakımı yapılan kısayollardır. Home Assistant otomasyonlarının yerini almazlar.",
            "bullet2": "Karmaşık dallanma, şablonlar, sayısal eşikler, yeniden denemeler, uzun eylem zincirleri veya burada temsil edilmeyen entegrasyonlar için Home Assistant otomasyonlarını kullanın."
          },
          "tests": {
            "title": "11. Test ve elle çalıştırma davranışı",
            "body": "Test, Tarifler'in her alanında aynı anlama gelmez.",
            "bullet2": "Alarm Zamanlayıcı testi normal alarm hattını izler ve alarm durumunu değiştirebilir.",
            "bullet3": "Alarm Tepkisi, Eylem Zamanlaması ve Tatil Zamanlaması testleri gerçek yapılandırılmış eylemleri yürütür.",
            "bullet1": "Akıllı Kurma kuralı testi ve Telefonla Ayrılma hazırlık veya benzetimi deneme çalıştırmalarıdır ve kurmaz.",
            "warning": "Test etmeden önce her hedefi belirleyin ve sirenlerin, kilitlerin, kapıların, aydınlatmanın ve hane üyelerinin hazır olduğundan emin olun."
          },
          "limits": {
            "title": "18. Sınırlar ve gelişmiş yönergeler",
            "bullet2": "Kapalı kalma süresinden sonra kaçırılan zamanlamaları yeniden oynatmazlar.",
            "bullet4": "Gelişmiş mantığı Home Assistant otomasyonlarına taşıyın ve her rutin için tek bir net sahip tutun.",
            "body": "Tarifler, genel amaçlı bir otomasyon diline göre görünür, öngörülebilir rutinleri tercih eder.",
            "bullet1": "Rastgele şablonlar, döngüler, dallanma grafikleri veya garantili yeniden denemeler sağlamazlar.",
            "bullet3": "Sahipliği çıkarsamazlar, eylemleri geri almazlar ve alarm yetkilendirmesini veya güvenlik kontrollerini atlamazlar."
          },
          "connections": {
            "title": "14. RUBISE'ın geri kalanıyla bağlantılar",
            "bullet1": "Mod etiketleri ve kullanılabilirlik Modlar'dan gelir.",
            "bullet2": "Akıllı Kurma kaynakları yönetilen Sensörlerden ve geçerli durumlarından gelir.",
            "bullet3": "Telefonla Ayrılma sonuçları ve istemleri yapılandırılmış bildirim cihazlarını ve gruplarını kullanır.",
            "bullet4": "Alarm Geçmişi durum geçişlerini, Bildirim Geçmişi gönderme denemelerini ve alındıları açıklar.",
            "body": "Tarifler mevcut Modları, Sensörleri, Kullanıcıları, Bildirimleri, eylem hedeflerini, geçmişi ve kanonik alarm hattını yeniden kullanır."
          },
          "alarmReactions": {
            "bullet2": "Eylemler paylaşılan eylem yürütücüsü üzerinden sırayla çalışır.",
            "bullet1": "Etiket rutini açıklar; seçilen durum çipleri ne zaman çalışacağını tanımlar.",
            "warning": "Bir tepki eylemi seçilen başka bir yaşam döngüsü olayı üretebiliyorsa döngüleri önleyin.",
            "bullet3": "Bir tepki, yapılandırılmış eylemi açıkça bir alarm hizmeti çağırmadıkça alarm durumunu doğrudan değiştirmez.",
            "body": "Alarm Tepkileri, alarm kurulu, devre dışı, tetiklenmiş, beklemede veya yapılandırılmış SOS durumları dahil seçilen yaşam döngüsü durumlarından birine girdiğinde eylem listesini çalıştırır.",
            "title": "8. Alarm Tepkileri"
          },
          "overview": {
            "bullet3": "Alarm Tepkileri, seçilen alarm yaşam döngüsü durumları oluştuğunda eylemleri çalıştırır.",
            "bullet1": "Alarm Zamanlayıcı, yapılandırılmış bir zamanda bir kurma veya isteğe bağlı devre dışı bırakma eylemi ister.",
            "bullet4": "Eylem ve Tatil Zamanlamaları kayıtlı Home Assistant eylemlerini veya güvenli uyumluluk olaylarını çalıştırır.",
            "bullet2": "Akıllı Kurma Tetikleyicileri, bir sensör veya varlık kuralı güvenlik önlemlerini geçtikten sonra kurma ister.",
            "body": "Tarifler, her rutin için ayrı bir Home Assistant otomasyonu gerektirmeden yaygın alarm odaklı orkestrasyon sağlar.",
            "title": "1. Tarifler ne yapar"
          },
          "tags": {
            "title": "19. Etiketler",
            "body": "Etiket, biri onu telefonla veya alarm paneliyle taradığında alarmı kuran, devre dışı bırakan veya eylem çalıştıran bir çıkartma ya da basılı koddur.",
            "bullet1": "Etiket, onu kimin taradığını asla kanıtlamaz. Kurmak ve devre dışı bırakmak için yine PIN, kişisel etiket veya kişinin kendi telefonu gerekir.",
            "bullet2": "Her etiket için, alarm panelinde eylemlerini herkesin mi çalıştırabileceğini yoksa panelin önce kim olduğunu mu soracağını seçin.",
            "bullet3": "Alarm isteği reddederse etiketin diğer eylemleri de çalışmaz.",
            "bullet4": "Kaybolan etiketi buradan değiştirin. Kaydettiğinizde eski çıkartma veya basılı kod artık çalışmaz.",
            "warning": "Basılı bir kodu gören herkes onu kopyalayabilir. Kilitler, garaj kapıları ve bahçe kapıları için panelin kim olduğunu sormasını sağlayın."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Alarm Zamanlayıcı",
          "action_schedules": "Eylem Zamanlamaları",
          "smart_arm": "Akıllı Kurma Tetikleyicileri",
          "vacation_schedules": "Tatil Zamanlamaları",
          "reactions": "Alarm Tepkileri",
          "tags": "Etiketler"
        },
        "openAria": "Tarifler yardımını aç",
        "intro": "RUBISE'ın alarm odaklı zamanlamalarını ve eylemlerini anlayın, doğru aracı seçin ve değişiklikleri sürprizsiz test edin.",
        "safetyNote": "Bazı Tarif testleri gerçek eylemler yürütür ve Alarm Zamanlayıcı testleri alarm durumunu değiştirebilir. Test'i kullanmadan önce test bölümünü okuyun."
      },
      "devices": {
        "related": {
          "mqtt": "MQTT Yöneticisini aç",
          "rfBridge": "RF Bridge'i aç",
          "sensors": "Sensörleri aç",
          "recipes": "Tarifleri aç",
          "esphome": "ESPHome Manager'ı aç",
          "alarmSensors": "Alarm Sensörlerini aç",
          "alarmActions": "Alarm Eylemlerini aç",
          "eventSources": "Olay Kaynaklarını aç",
          "sensorAlerts": "Sensör Uyarılarını aç",
          "notifications": "Bildirimleri aç",
          "notificationDevices": "Bildirim Cihazlarını aç"
        },
        "title": "Cihazlar yardımı",
        "snapshotTabs": {
          "inputs": "Alarm Sensörleri",
          "events": "Olay Kaynakları",
          "mobile": "Bildirim Cihazları",
          "outputs": "Alarm Eylemleri"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Uç durumlar",
            "bullet3": "Yinelenen kaynak: tek bir fiziksel sensör için iki bağlama tekrarlanan etkinlik oluşturabilir.",
            "bullet5": "Özel olay şeması değişikliği: alarm sonuçlarını etkinleştirmeden önce alan eşlemelerini güncelleyin ve yeniden test edin.",
            "warning": "Bir Home Assistant varlığını silmek, yönetilen sensörüne veya eylem hedefine ait her RUBISE başvurusunu otomatik olarak kaldırmaz.",
            "bullet4": "Geri yüklenen varlık: dahili bir yansımanın harici kaynak sanılmaması için yeniden bağlamadan önce kaynak sahipliğini doğrulayın.",
            "bullet2": "Kaldırılan cihaz: hiçbir Tarifin, bölgenin veya kuralın hâlâ ona başvurmadığını doğruladıktan sonra yönetilen RUBISE kaydını devre dışı bırakın veya silin.",
            "bullet1": "Yeniden adlandırılan varlık: bağlamayı güncelleyin veya yeniden oluşturun; eski varlık kimliği her kayıtlı kayıtta otomatik olarak yenisine dönüşmez.",
            "body": "Varlık kayıtları ve fiziksel entegrasyonlar zamanla değişir. RUBISE kayıtlı yapılandırmayı korur; bu nedenle eski başvurular bilinçli bir inceleme gerektirir."
          },
          "alarmSensors": {
            "title": "4. Alarm Sensörleri",
            "bullet1": "Yeni sensör oluştur, varlığa yeni bir yönetilen sensör kimliği ve görünen ad verir.",
            "bullet3": "Sensör türünü yalnızca varlık adından değil, fiziksel davranıştan seçin.",
            "bullet5": "Bağladıktan sonra etkin durumu, bağlamaları ve kaynak sahipliğini Sensörler'de doğrulayın.",
            "bullet4": "Etkinliğin, kurulu alarmı tetiklemeden Sensör Uyarılarını desteklemesi gerektiğinde yalnızca uyarı kullanın.",
            "example": "binary_sensor.front_door için bir Kapı sensörü oluşturun, Giriş'e atayın ve devre dışıyken kapalıdan açığa geçişleri test edin.",
            "bullet2": "Mevcut sensöre bağla, varlığı aynı fiziksel kaynağı zaten temsil eden bir yönetilen kayda bağlar.",
            "warning": "Yinelenen olaylar bilinçli olarak ele alınmıyorsa aynı fiziksel kontağı birkaç canlı kaynaktan bağlamayın.",
            "body": "Harici bir binary_sensor bağlamak, ha_entity_state bağlamasıyla yönetilen bir RUBISE sensörü oluşturur veya bağlar. Bağlama, Home Assistant durum değişikliklerini bölgeler, modlar, geçmiş ve Sensör Uyarıları için normalleştirilmiş etkinliğe dönüştürür."
          },
          "eventSources": {
            "title": "6. Olay Kaynakları",
            "example": "event.doorbell'i yönetilen bir Kapı zili sensörüne eşleyin ve yalnızca basma olay türünü kabul edin.",
            "bullet1": "Her kaynağı mevcut bir yönetilen sensöre bağlayın veya açıkça adlandırılmış bir hedef sensör oluşturun.",
            "bullet4": "Etkin olmayan eşlemeler, kaynak sağladığında ayrı bir normalleştirilmiş etkin olmayan olay oluşturabilir.",
            "bullet3": "Veri yolu olayları için eşlenen sensör kimliği gereklidir; eksik veya bilinmeyen hedefler güvenle bırakılır.",
            "bullet2": "Olay varlıkları için yalnızca bazı basmaların veya hareketlerin sayılması gerekiyorsa kabul edilen olay türlerini seçin.",
            "warning": "Olay veri yükü düzenleri kaynak entegrasyona aittir ve değişebilir. O entegrasyonu güncelledikten sonra test edin.",
            "body2": "Elle bir harici olay kaynağı tek bir tam Home Assistant veri yolu olayı adını dinler ve seçilen veri yükü alanlarını sensör kimliği, ad, tür, durum ve zaman damgasına eşler.",
            "body": "Bir Home Assistant olay varlığı, bir düğmeye basma veya kapı zili olayı gibi tek seferlik bir olayı temsil eder. RUBISE zaman damgası değişimini algılar ve normalleştirilmiş sensör etkinliği oluşturmadan önce isteğe bağlı olarak event_type özniteliğini filtreleyebilir."
          },
          "troubleshooting": {
            "title": "15. Sorun giderme",
            "bullet7": "Eski görünüm: eşitleme durumunu inceleyin ve görünen kaydedilmemiş değişiklik veya çakışmaları çözün.",
            "bullet3": "Girdi etkin değil: varlığın durum değiştirdiğini ve yönetilen sensörün ile bağlamasının etkin olduğunu doğrulayın.",
            "bullet2": "Yanlış kaynak grubu: yönetilen sensör kökenini ve bağlamasını Sensörler'de veya kaynak yöneticisinde inceleyin.",
            "bullet5": "Olay yok sayıldı: tam olay adını, olay türü filtresini, sensör kimliği eşlemesini ve veri yükü alanlarını doğrulayın.",
            "bullet4": "Eylem kullanılamıyor: yetenek kaydını, özellik bayraklarını, varlık kullanılabilirliğini ve tam hizmeti inceleyin.",
            "body": "Zinciri sahibi olan entegrasyondan Home Assistant durumuna, RUBISE keşfine, kayıtlı bağlamaya, ilkeye ve son eyleme doğru izleyin.",
            "bullet1": "Varlık eksik: yenileyin, Home Assistant'ta var olduğunu doğrulayın ve alanının ilgili keşif görünümü tarafından desteklendiğini kontrol edin.",
            "bullet6": "Bildirim eksik: son cihazı Bildirimler'de test edin ve Bildirim Geçmişi'nde Kabul edildi, Başarısız veya Atlandı durumlarını inceleyin."
          },
          "notificationDevices": {
            "title": "7. Bildirim Cihazları",
            "bullet3": "Notify varlığı hedefleri, desteklenen notify eylem yolu üzerinden keşfedilen bir notify.* varlığını çağırır. Tek tek hizmetler yerine varlık sunan entegrasyonlar için kullanışlıdırlar.",
            "bullet5": "Olay Çıkışları, otomasyonlar ve harici köprüler için sınırlı, sürümlü bir zarfla yapılandırılmış bir Home Assistant olayını tetikler; push cihazları değildir.",
            "warning": "Home Assistant'ın bir notify hizmeti çağrısını kabul etmesi, bir telefonun görüntülediğini veya bir kişinin mesajı okuduğunu kanıtlamaz. Diğer hedef türleri için de kabul, yalnızca Home Assistant'ın hizmet, eylem veya olay isteğini kabul ettiğini doğrular.",
            "bullet1": "Mobil Uygulama hedefleri notify.mobile_app_* hizmetlerini kullanır ve eylemleri, platform teslimat davranışını ve Companion alındı olaylarını destekleyebilir.",
            "bullet4": "Eski notify hizmeti hedefleri, bir notify varlığı olarak temsil edilemeyen yüklü notify hizmetleriyle uyumluluğu korur.",
            "bullet2": "HTML5 tarayıcı push hedefleri Home Assistant HTML5 notify hizmetini kullanır. Tarayıcı ve izin durumu teslimatı etkiler; yalnızca Companion alındıları ve mobil eylemler kullanılamaz.",
            "example": "Burada bir Companion telefonu, HTML5 tarayıcı hedefi veya notify varlığı keşfedin; hedefi yapılandırın ve test edin, ardından yalnızca gruplara, olay rotalarına, şablonlara veya Geçmiş'e ihtiyacınız olduğunda Bildirimler'i açın.",
            "body": "Bildirim Cihazları, teslimat hedeflerini tek bir paylaşılan RUBISE modeli kullanarak kaydeder. Desteklenen hedefler arasında Companion App Mobil Uygulama hizmetleri, HTML5 tarayıcı push, notify varlıkları, eski notify hizmetleri ve Home Assistant Olay Çıkışları bulunur. Kayıt, bir hedefi her bildirim kuralına otomatik olarak eklemez.",
            "bullet8": "Alarm, SOS veya Sensör Uyarısı yönlendirmesine güvenmeden önce hedefin Test iş akışını kullanın ve aktarımını, etkin ilkesini ve alındı sonucunu inceleyin.",
            "bullet7": "Her hedefi burada yapılandırın: etkinleştirme, dil, varsayılan ve önem derecesi davranışı, ses düzeyi geçersiz kılma, alındılar, yükseltme ve platform tanılamasının tümü kanonik Bildirimler yapılandırmasını kullanır.",
            "bullet6": "Otomatik keşif Home Assistant sahiplik üst verilerini kaydeder ve yalnızca benzer adlara sahip hedefleri sessizce birleştirmekten kaçınır.",
            "body2": "Her hedef yeteneklerini bildirir. RUBISE yönlendirmeyi, dili, şablonları, grupları ve Geçmiş'i tutarlı tutarken yalnızca seçilen aktarımın güvenle destekleyebileceği özellikleri etkinleştirir.",
            "bullet12": "Gruplar, olay yönlendirme, şablonlar, yükseltme ilkesi sahipliği ve teslimat geçmişi Bildirimler'de kalır. Bu sayfa, bu depoları çoğaltmadan hedef kaydını düzenler.",
            "bullet10": "HTML5 tarayıcı hedefleri onarım, yeniden denetim, entegrasyon yeniden yükleme, test ve açık değiştirme yönergelerini içerir. Hizmetin kabul edilmesi tarayıcının bildirimi görüntülediğinin kanıtı değildir.",
            "bullet9": "Kişisel bir Companion cihazı için bir RUBISE kullanıcısı atayın ve güvenli onayı, PIN yedeğini, varsayılan korumalı eylem ilkesini, eylem başına geçersiz kılmaları ve hazırlığı gözden geçirin. Paylaşılan veya yalnızca bildirimli cihazlar bir kullanıcının kimliğine bürünemez.",
            "bullet11": "RUBISE'tan kaldırma geri alınabilir ve yeniden keşfi bastırır. Geri yükleme hedefi devre dışı döndürür; kurtarılan rotaları inceledikten sonra bilinçli olarak etkinleştirin. Kalıcı silme, RUBISE tarafından belgelenen yaşam döngüsü bastırma kurallarını korur."
          },
          "examples": {
            "title": "12. Yaygın kurulum örnekleri",
            "bullet4": "Alarm ışığı: bir ışık kaydedin ve Tarifler'de bir Tetiklendi tepkisi ekleyin.",
            "bullet1": "Kapı kontağı: binary_sensor.entry_door'u bağlayın, Kapı'yı seçin, Giriş'e atayın ve bir giriş gecikmesi yapılandırın.",
            "bullet5": "Kapı zili olayı: bir olay varlığını yönetilen bir kaynağa eşleyin ve yalnızca bildirim iş akışı kullanın.",
            "body": "Bir girdi ve zararsız bir çıktıyla başlayın, tüm yolu doğrulayın, ardından daha fazla cihaz ekleyin.",
            "bullet2": "Hareket: bir hareket ikili sensörünü bağlayın, İç Mekan'a atayın ve o bölgeyi yalnızca uygun modlarda etkinleştirin.",
            "example": "Kaynağı Home Assistant'ta test edin, Cihazlar'da bağlayın, Sensörler'de doğrulayın, ilkesini atayın ve son olarak denetimli bir uçtan uca test yapın.",
            "bullet3": "Sızıntı uyarısı: bir nem ikili sensörü bağlayın ve hırsızlık alarmını asla tetiklememesi gerektiğinde Sensör Uyarılarını veya yalnızca uyarı davranışını kullanın."
          },
          "discovery": {
            "title": "2. Keşif ve sahiplik",
            "bullet1": "MQTT'ye ait sensörler MQTT Yöneticisi'nde yönetilir.",
            "bullet2": "Tümleşik veya harici RF Bridge sensörleri RF Bridge'de yönetilir.",
            "bullet3": "Home Assistant varlık bağlamaları ve özel yönetilen kayıtlar Sensörler'de yönetilir.",
            "bullet4": "RUBISE tarafından oluşturulan yansımalar ikinci kez bağlanmasın diye ayrı gruplanır.",
            "bullet5": "Keşif, bir varlığı oluşturan Home Assistant entegrasyonunun sahipliğini elinden almaz.",
            "warning": "Bir RUBISE yansımasını RUBISE'a geri bağlamayın. Satırın yanında gösterilen kaynak yönetimi eylemini kullanın.",
            "example": "Tümleşik bir RF Bridge ikili sensörü Cihazlar'da bilgilendiricidir, çünkü eşleştirilmiş yönetilen sensörü zaten RF Bridge ve Sensörler'de vardır.",
            "body": "Yenileme canlı Home Assistant durumlarını ve kayıt üst verilerini okur. RUBISE yönetilen kaynakları, daha düşük güvenli varlık üst verilerini kullanmadan önce kayıtlı köken ve bağlama verilerine göre sınıflandırır."
          },
          "safeTesting": {
            "title": "14. Güvenli test kontrol listesi",
            "bullet1": "Önce kaynak varlık durumunu veya olayını Home Assistant'ta doğrulayın.",
            "bullet4": "Bildirimler için grupları test etmeden önce tek bir test cihazına gönderin.",
            "bullet2": "Bir cihazı bağlayın ve yönetilen kaydını ve kaynak sahipliğini doğrulayın.",
            "bullet6": "Sonrasında Alarm Geçmişi'ni, Bildirim Geçmişi'ni ve kaynak tanılamasını inceleyin.",
            "bullet3": "Eylemler için zararsız bir hedef durum seçin ve kilit açma, siren veya yıkıcı betiklerden kaçının.",
            "body": "Alarm devre dışıyken, insanlar bilgilendirilmişken ve bilinen bir devre dışı bırakma yöntemi hazırken test edin.",
            "warning": "Cihazlar Yardım iletişim kutusu salt okunurdur, ancak başka yerlerdeki Test denetimleri gerçek hizmet çağrıları yapabilir.",
            "bullet5": "Alarm girdileri için denetimli bir mod kurun, amaçlanan gecikmeyi uygulayın ve yükseltmeden önce devre dışı bırakın."
          },
          "compatibility": {
            "title": "3. Uyumlu Home Assistant varlıkları",
            "bullet2": "Olay Kaynakları event.* varlıklarını kullanır; harici olay kaynakları adlandırılmış bir Home Assistant veri yolu olayını da dinleyebilir.",
            "bullet1": "Home Assistant cihaz sınıfı anlamı ve görüntüyü değiştirir, ancak bir sensörün alarm kullanımı için güvenli olduğunu kanıtlamaz.",
            "bullet3": "Kullanılamayan ve bilinmeyen varlıklar tanılama için görünür kalır, ancak sahibi olan entegrasyon sağlıklı olana kadar güvenilmemelidir.",
            "example": "Sayısal bir sıcaklık sensörü doğrudan bir alarm girdisi değildir. Home Assistant'ta bir Eşik yardımcısı veya şablon ikili sensör oluşturun, ardından o ikili sensörü bağlayın.",
            "body2": "Otomatik eylem keşfi ışık, anahtar, düğme, seçim, sayı, betik, sahne ve siren varlıklarını listeler. Yetenek kaydı ayrıca, desteklenen veya elle iş akışlarıyla kaydedildiğinde kilit, kepenk/perde, fan, input_boolean ve media_player hedeflerini de modelleyebilir.",
            "body": "Alarm girdisi keşfi binary_sensor varlıklarını kabul eder. Kapı, açıklık, hareket, pencere, garaj kapısı, doluluk, duman, nem, titreşim, gaz, karbon monoksit, kurcalama, kilit, ses, sorun, güvenlik ve pil cihaz sınıflarını tanır; diğer ikili sensörler bilinçli elle inceleme için kullanılabilir kalır."
          },
          "manualFallbacks": {
            "title": "8. Elle eklemeler ve yedekler",
            "bullet1": "Elle alarm sensörü ekle, tam bir binary_sensor varlık kimliği kabul eder.",
            "bullet4": "Elle olay kaynakları tam bir olay adı ve açık alan eşlemeleri gerektirir.",
            "bullet2": "Elle eylem hedefleri tam bir varlık veya hizmet yolu gerektirir ve temkinli bir şekilde test edilmelidir.",
            "bullet3": "Form hizmet kimliğini böyle tanımlıyorsa elle notify hizmetleri notify. önekini atlar.",
            "warning": "Erişim belirteçlerini, parolaları, PIN'leri, etiket değerlerini, webhook gizli bilgilerini veya aracı kimlik bilgilerini asla adlara veya olay verilerine yapıştırmayın.",
            "bullet5": "Elle bir girdi, sahibi olan Home Assistant entegrasyonuna bağlı kalır ve o varlık veya hizmet yeniden adlandırılırsa kullanılamaz hale gelebilir.",
            "example": "Desteklenen bir notify hizmeti yüklü ama keşfedilmediyse tam notify hizmetini ekleyin ve Bildirimler'de düşük riskli bir test gönderin.",
            "body": "Elle eklemeler, güvenli keşfin sınıflandıramadığı varlıklar veya hizmetler için vardır. Tam tanımlayıcılar gerektirirler ve normal doğrulamayı atlamazlar."
          },
          "statesTesting": {
            "title": "11. Durumlar, kullanılabilirlik ve test",
            "bullet2": "Olay varlıklarının amaçlanan her basma veya hareket için güncellendiğini doğrulayın.",
            "bullet4": "Bildirim hizmetlerinin etkin olduğunu doğrulayın ve çözümlenen her son cihazı test edin.",
            "bullet5": "Varlık yeniden adlandırmalarından, entegrasyon yeniden yüklemelerinden, bellenim güncellemelerinden veya kayıt değişikliklerinden sonra testleri tekrarlayın.",
            "bullet1": "İkili sensörleri bağlamadan önce Home Assistant Geliştirici Araçları'nda kapalı ve açık arasında geçiş yaptıklarını doğrulayın.",
            "bullet3": "Eylem hedeflerinin beklenen desteklenen eylemi sunduğunu doğrulayın ve test etmeden önce uyarıları inceleyin.",
            "example": "Kullanılamaz görünen bir kapı, alarm modu testinden önce sahibi olan entegrasyonda onarılmalıdır.",
            "body": "Home Assistant varlık durumu canlı işletim verisidir. RUBISE, kullanılamayan bir varlığı kaydederek onu güvenilir yapmaz."
          },
          "limits": {
            "title": "16. Sınırlar ve gelişmiş Home Assistant yönergeleri",
            "bullet1": "Bu Cihazlar iş akışında yalnızca binary_sensor varlıkları doğrudan alarm girdisidir.",
            "bullet3": "Özel olay ve elle hizmet yedekleri gelişmiş Home Assistant bilgisi gerektirir.",
            "bullet4": "Desteklenmeyen verileri RUBISE'tan önce normalleştirmek için Home Assistant Eşik veya Şablon yardımcılarını kullanın.",
            "bullet5": "Kaynağa özgü yapılandırma ve tanılama için MQTT Yöneticisi, RF Bridge veya ESPHome Manager'ı kullanın.",
            "bullet2": "Keşif alan tabanlıdır ve fiziksel bir cihazın güvenlik kullanımına uygun olduğunu garanti etmez.",
            "bullet6": "RUBISE radyo kapsamını, mobil push teslimatını, cihaz bellenimini veya kullanılamayan Home Assistant entegrasyonlarını onarmaz.",
            "example": "Karmaşık dönüşümleri Home Assistant yardımcılarında veya otomasyonlarında tutun, ardından RUBISE'a küçük ve kararlı bir ikili sensör, olay veya hizmet sözleşmesi sunun.",
            "body": "Cihazlar bilerek güvenli bir kurulum sağlar; evrensel bir varlık düzenleyici veya otomasyon oluşturucu değildir. Entegrasyonlar, yardımcılar, şablonlar, varlık kaydı değişiklikleri ve hizmet kullanılabilirliği Home Assistant'ın sorumluluğunda kalır."
          },
          "unsupportedData": {
            "title": "10. Desteklenmeyen verileri uyumlu hale getirme",
            "bullet3": "Home Assistant'ın açık ve kapalıyı anlamlı sunması için uygun bir ikili sensör cihaz sınıfı atayın.",
            "bullet1": "Sayısal bir sensörün bir sınırın üstünde veya altında etkin olması gerektiğinde bir Eşik yardımcısı kullanın.",
            "bullet2": "Birkaç varlığı veya standart olmayan durumları içeren koşullar için bir Şablon ikili sensörü kullanın.",
            "bullet4": "Kaynak gürültüsü bilinçli bir sabitleme gerektirdiğinde bir şablon ikili sensöründe delay_on veya delay_off kullanın.",
            "warning": "RUBISE aldığı ikili sensör durumunu kullanır. Kötü bir eşik veya şablon yanlış alarm oluşturabilir veya gerçek bir durumu gizleyebilir.",
            "body": "RUBISE alarm girdileri ikili etkinlik kaynaklarıdır. Bağlamadan önce sayısal, metin veya bileşik verileri anlamlı bir Home Assistant ikili sensörüne dönüştürün.",
            "example": "Geçerli Home Assistant YAML örüntüsü: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Tek bir sayısal eşik yeterliyse Eşik yardımcısını tercih edin."
          },
          "customEvents": {
            "title": "9. Olay Çıkışları ve uyumluluk otomasyonları",
            "bullet1": "Proje doğrulama kurallarına uyan kararlı bir küçük harfli olay adı kullanın ve onun sahibi olan dinleyiciyi belgeleyin.",
            "bullet3": "Asgari çıkış, yalnızca yönlendirme ve sonuç bağlamına ihtiyaç duyan entegrasyonlar için isteğe bağlı ayrıntıyı atlar; standart çıkış normal güvenli sorun giderme alanlarını sağlar.",
            "bullet4": "Olay tüketicileri harekete geçmeden önce şema sürümünü ve alanları doğrulamalı ve anlamadıkları alanları yok saymalıdır.",
            "example": "Bir Olay Çıkışı hedefi oluşturun, bir Home Assistant otomasyonunda olayını dinleyin, zarf sürümünü doğrulayın ve yalnızca hedefin gerektirdiği alanları iletin.",
            "warning": "Tam olay zarfını güvenilmeyen bir sisteme iletmeyin. Maskelenmiş bildirim bağlamı bile ev, alarm, olay veya alıcı bilgilerini ifşa edebilir.",
            "bullet2": "Kanonik zarf sürümlü ve sınırlıdır. Çalıştırılabilir eylem gizli bilgilerini ifşa etmeden olayı, kategoriyi, hedef anlık görüntüsünü, işlenmiş içeriği, ilkeyi, güvenli bağlamı ve zaman damgasını tanımlar.",
            "body": "Olay Çıkışları, RUBISE'ın bir otomasyon veya uyumluluk köprüsü için bir Home Assistant veri yolu olayı yayınlamasını sağlar. Aynı bildirim yönlendirme modelini kullanırlar ancak bir telefonu, tarayıcıyı veya notify hizmetini çağırmazlar.",
            "bullet5": "Yeniden başlatmalar, yeniden denemeler veya yinelenen yukarı akış olayları harici iş akışlarını etkileyebileceğinden tüketicileri idempotent tutun.",
            "body2": "Yapılandırılmış olay adı için doğrudan modu veya ortak bir RUBISE çıkış olayı için paylaşılan modu seçin. Standart ve asgari ön ayarlar ne kadar güvenli bağlam dahil edileceğini denetler."
          },
          "overview": {
            "bullet2": "Alarm Eylemleri, Tarifler için denetlenebilir Home Assistant varlıklarını kaydeder.",
            "bullet1": "Alarm Sensörleri, etkinlik girdilerini yönetilen sensör hattına bağlar.",
            "bullet3": "Olay Kaynakları, tek seferlik Home Assistant olaylarını yönetilen sensör etkinliğine çevirir.",
            "bullet4": "Bildirim Cihazları mobil notify hizmetlerini, elle notify hizmetlerini veya özel Home Assistant olay hedeflerini kaydeder.",
            "example": "Bir kapı kontağı burada keşfedilebilir, Alarm Sensörü olarak bağlanabilir, bir bölgeye atanabilir ve ardından etkin kurma modları tarafından değerlendirilebilir.",
            "body": "Cihazlar, Home Assistant'ta zaten bulunan uyumlu varlıkları keşfeder ve bunları RUBISE'a bağlamaya yardımcı olur. Fiziksel cihazın sahibi olan entegrasyonun yerini almaz.",
            "body2": "Kurulumdan sonra alarm sensör kayıtlarını Sensörler'de, eylemleri Tarifler'de, bildirim yönlendirmesini Bildirimler'de ve kaynağa özgü donanımı MQTT Yöneticisi, RF Bridge veya ESPHome Manager'da yönetin.",
            "title": "1. Cihazlar ne yapar"
          },
          "alarmActions": {
            "bullet1": "Işıklar ve anahtarlar genellikle aç, kapat ve değiştir eylemlerini destekler.",
            "bullet4": "Kilit açma ve siren eylemleri riskli olarak işaretlenir ve onay gerektirebilir.",
            "bullet3": "Sirenler ton, süre ve ses düzeyi sunabilir; birini etkinleştirmek gerçek ve yüksek etkili bir testtir.",
            "example": "Bir koridor ışığını kaydedin, ardından Tarifler'deki bir Alarm Tepkisini yalnızca Tetiklendi olduğunda açmak için kullanın.",
            "warning": "Test eylemi gerçek Home Assistant hizmetini çağırabilir. Test etmeden önce ev sakinlerini uyarın ve zararsız bir durum seçin.",
            "bullet5": "Elle hizmet yedeği gelişmiştir, test edilemeyebilir ve tam bir alan, hizmet ve varlık kimliği kullanmalıdır.",
            "bullet2": "Betikler çalışır, sahneler etkinleşir, düğmelere basılır, kilitler kilitlenir veya açılır ve desteklendiğinde kepenkler/perdeler açılır, kapanır veya durur.",
            "body": "Alarm Eylemleri, Tariflerin alarm olaylarından veya zamanlamalardan sonra denetleyebileceği hedefleri kaydeder. Yetenek algılama, her hedefi Home Assistant alanı ve özellik bayraklarının desteklediği eylemlerle sınırlar.",
            "title": "5. Alarm Eylemleri"
          }
        },
        "openAria": "Cihazlar yardımını aç",
        "snapshot": {
          "notifications": "Bildirim hedefleri",
          "current": "Geçerli Cihazlar görünümü",
          "inputs": "Keşfedilen ikili sensörler",
          "events": "Keşfedilen olay varlıkları",
          "outputs": "Keşfedilen eylem varlıkları"
        },
        "intro": "RUBISE'ın Home Assistant varlıklarını nasıl keşfettiğini ve alarm sensörlerini, eylem hedeflerini, olay kaynaklarını ve bildirim hedeflerini nasıl bağladığını öğrenin.",
        "safetyNote": "Cihazlar bir kurulum merkezidir. Bir varlığı bağlamak RUBISE yapılandırmasını değiştirir, ancak bu salt okunur kılavuz asla bir cihazı kaydetmez, test etmez veya denetlemez."
      },
      "sensors": {
        "related": {
          "rfBridge": "RF Bridge'i aç",
          "sos": "SOS / Zorlama'yı aç",
          "zones": "Bölgeleri aç",
          "modes": "Modları aç",
          "sensorAlerts": "Sensör Uyarılarını aç",
          "history": "Alarm Geçmişini aç",
          "mqttDiagnostics": "MQTT tanılamasını aç",
          "recipes": "Akıllı Kurma Tetikleyicilerini aç",
          "mqtt": "MQTT sensör ayarlarını aç",
          "devices": "Cihazlar alarm sensörlerini aç"
        },
        "title": "Sensörler yardımı",
        "sections": {
          "bestPractices": {
            "title": "En iyi uygulamalar",
            "body": "Açık kimliği, tek bir doğruluk kaynağını ve temkinli varsayılanları tercih edin.",
            "bullet2": "Uyumluluk yansımalarını kendi kaynak hatlarına geri beslemekten kaçının.",
            "bullet4": "Bilinmeyen veya kullanılamayan kaynakları doğrulanana kadar korumalı modların dışında tutun.",
            "bullet5": "Bir sensörü silmeden önce bölge, mod, uyarı, SOS ve tarif bağımlılıklarını belgeleyin.",
            "bullet1": "Fiziksel konumu ve amacı belirleyen kararlı kimlikler ve açıklayıcı adlar kullanın.",
            "bullet3": "Retained alarm girdilerini reddedin ve MQTT veya olay kaynaklarını güvenilir bir ağda doğrulayın."
          },
          "troubleshooting": {
            "title": "Sorun giderme",
            "body": "Arızaları kaynak aktarımından kimliğe, eşlemeye, ilkeye ve nihai alarm sonucuna doğru izleyin.",
            "bullet6": "Beklenmeyen yinelenenler: birden çok bağlamayı, uyumluluk olayı iletmeyi ve yansıtılmış varlıkları kontrol edin.",
            "bullet5": "RF uyuşmazlığı: eşleştirilmiş protokolü/kodu ve tümleşik ile harici uyumluluk çakışmasını inceleyin.",
            "bullet4": "HA varlığı yok sayıldı: varlığın hâlâ var olduğunu, kullanılabilir olduğunu ve yapılandırılmış bir etkin duruma girdiğini doğrulayın.",
            "bullet2": "Satır görünüyor ama alarm yok: etkin durumu, yalnızca uyarı yerleşimini, bölgeyi, geçerli modu, olay eşlemesini ve alarm durumunu kontrol edin.",
            "bullet3": "MQTT yok sayıldı: abonelik hazırlığını, retain işaretini, tam metin eşlemesini, JSON yolunu, paylaşılan sensör kimliğini ve tanılama nedenini inceleyin.",
            "bullet1": "Satır görünmüyor: kaynak yöneticisinin etkin, abone olmuş veya dinliyor olduğunu ve beklenen konuyu, varlığı, kodu veya olay türünü kullandığını doğrulayın."
          },
          "sources": {
            "title": "Kaynak sahipliği",
            "bullet3": "HA Varlığı: kaynak varlığın sahibi Home Assistant'tır; RUBISE durumunu bir bağlama aracılığıyla gözlemler.",
            "bullet4": "Özel: elle oluşturulan bir kimlik için olay teslimatının sahibi RUBISE veya harici bir entegrasyondur.",
            "bullet5": "Yönetilmeyen: kanonik bir yönetilen kaydı olmadan etkinlik var ve otomatik olarak güvenilir değildir.",
            "bullet1": "Tümleşik RF Bridge: RF Bridge eşleştirmenin ve radyo üst verilerinin sahibidir; Sensör Yöneticisi yönetilen kimliği yansıtır.",
            "bullet6": "Harici olay normalleştirme: bir eşleme, seçilen bir Home Assistant olayını yönetilen bir sensör olayına çevirir.",
            "bullet2": "MQTT: MQTT Yöneticisi abonelik ve veri yükü aktarımının sahibidir; Sensörler bağlaması veri yüklerini normalleştirilmiş olaylara eşler.",
            "body": "Kaynak etiketi, keşif ve aktarımın hangi alt sisteme ait olduğunu söyler. Paylaşılan kimliğin ve alarm ilkesinin sahibi Sensör Yöneticisi'dir."
          },
          "ha": {
            "title": "Home Assistant varlık sensörleri",
            "bullet3": "Varlığın gerçek alanına ve cihaz sınıfına uyan etkin durumları seçin.",
            "bullet1": "Desteklenen binary_sensor varlıklarını keşfetmek ve bağlamak için Cihazlar -> Alarm Sensörleri'ni kullanın.",
            "bullet4": "RUBISE tarafından oluşturulan bir uyumluluk yansımasını aynı sensör hattına geri bağlamayın.",
            "body": "Home Assistant varlık bağlamaları mevcut bir varlığı gözlemler ve yapılandırılmış etkin durumları RUBISE olaylarına çevirir.",
            "bullet2": "Kaynak varlığın sahibi Home Assistant olarak kalır; orada silmek, RUBISE bağlamasını onarılana veya kaldırılana kadar kullanılamaz bırakır."
          },
          "zonesModes": {
            "title": "Bölgeler ve kurma modları",
            "bullet2": "Bir sensörü taşımak, ona hangi bölge düzeyi mod kurallarının uygulanacağını değiştirir.",
            "bullet3": "Moda özgü sensör istisnaları daha geniş bölge davranışını geçersiz kılabilir.",
            "bullet1": "Yeni sensörler, bilinçli olarak yerleştirene kadar Atanmamış'ta başlayabilir.",
            "body": "Bölgeler sensörleri alan veya amaca göre gruplar. Kurma modları hangi bölgelerin ve sensör istisnalarının korunacağına karar verir.",
            "bullet4": "Bir kapı, çevre veya iç mekan sensörünün bölgesini değiştirdikten sonra giriş gecikmesi ve anlık tetikleme ilkesini gözden geçirin."
          },
          "edgeCases": {
            "title": "Önemli uç durumlar",
            "bullet2": "Kullanılamayan bir Home Assistant varlığı yeni bir geçiş sağlayamaz.",
            "bullet3": "Retained bir MQTT mesajı alınabilir ama bilerek reddedilebilir.",
            "bullet1": "Devre dışı bir sensörün eski geçmişi olabilir ancak normal şekilde katılmaz.",
            "bullet5": "Bir kimliği silip yeniden oluşturmak, görünen kimlik yeniden kullanılsa bile yeni bir sensör örneğini temsil eder.",
            "body": "Bir kaynak sağlıklıyken bağlaması veya ilkesi bir alarm sonucunu engelleyebilir; bunun tersi de olabilir.",
            "bullet4": "Kaynak kararlı olay kimlikleri veya bekleme davranışı sağlamadıkça, bir kimlik için iki bağlama yinelenen etkinlik oluşturabilir."
          },
          "security": {
            "title": "Güvenlik ve gizlilik",
            "bullet1": "Kimlik doğrulamalı MQTT, kapsamlı ağ erişimi, tam konular ve retained olmayan güvenlik mesajları kullanın.",
            "bullet4": "Harici entegrasyonlar için en az yetki ilkesini kullanın ve ele geçirilmiş bir kaynağı araştırmadan önce devre dışı bırakın.",
            "bullet2": "Sensör düzenlemelerini, silmeyi, harici olay eşlemelerini ve kaynak ayarlarını mevcut Yapılandırma Kilidi ilkesiyle koruyun.",
            "bullet3": "Normal tanılama ham veri yüklerini, kimlik bilgilerini, PIN'leri, etiketleri, webhook gizli bilgilerini veya koordinatları ifşa etmemelidir.",
            "body": "Sensör girdileri güvenlik eylemlerini başlatabileceğinden, aktarımlara ve yapılandırma erişimine güvenilir denetim yüzeyleri olarak davranılmalıdır.",
            "warning": "Güvenilir bir aktarım, gelen her sensör kimliğini güvenilir yapmaz. Kimlik ve ilke yine bilinçli olarak yapılandırılmalıdır."
          },
          "useCases": {
            "title": "Yaygın kurulum örüntüleri",
            "body": "Her fiziksel kaynak için tek bir net sahiplik yolu seçin.",
            "bullet5": "Üçüncü taraf olay entegrasyonu: kararlı bir yönetilen kimliğe harici olay eşlemesi.",
            "bullet2": "İç mekan PIR: okunabilir geçmiş için etkinlik gruplamalı etkin/etkin değil hareket eşlemesi.",
            "bullet4": "Mevcut MQTT cihazı: retained mesajlar devre dışı, sensör başına tam konu bağlaması.",
            "bullet1": "Kapı kontağı: durumlu açık/kapalı eşleme, giriş veya çevre bölgesi, isteğe bağlı giriş gecikmesi.",
            "bullet3": "Duman veya su sensörü: açık algılandı/normal eşleme, güvenlik odaklı uyarılar ve dikkatle seçilmiş alarm katılımı."
          },
          "custom": {
            "title": "Özel yönetilen sensörler",
            "bullet3": "Harici entegrasyon güvenilir teslimattan ve yinelenenlerin ayıklanmasından sorumlu kalır.",
            "bullet1": "Bağlaması olmayan özel bir sensör, bir enjeksiyon veya entegrasyon etkinlik gönderene kadar etkisizdir.",
            "warning": "Elle enjeksiyon operasyonel bir testtir ve geçerli ilke izin veriyorsa alarmı tetikleyebilir.",
            "bullet2": "Bölgelerin, geçmişin ve kuralların tutarlı kalması için bir fiziksel kaynağın ömrü boyunca aynı sensör kimliğini koruyun.",
            "body": "Özel sensör, elle test veya yerleşik bir kaynak yöneticisi kullanmayan harici bir entegrasyon için kararlı bir yönetilen kimliktir."
          },
          "overview": {
            "title": "Sensör Yöneticisi ne yapar",
            "bullet3": "Tek başına etkinlik geçmişi, bilinmeyen bir kaynağı otomatik olarak güvenilir veya alarm yeteneğine sahip yapmaz.",
            "bullet2": "RF Bridge, MQTT, Home Assistant varlıkları, özel entegrasyonlar ve harici olayların hepsi tek bir normalleştirilmiş sensör hattına girer.",
            "bullet1": "Yönetilen bir sensörün kararlı bir sensör kimliği, görünen adı, türü, etkin durumu, kaynak üst verileri, bağlamaları ve ilke bağlamı vardır.",
            "body": "Sensör Yöneticisi, sensör kimliği ve alarm ilkesi için kanonik kayıttır. Kaynak bölümleri aynı yönetilen kayıtlar üzerindeki görünümlerdir, ayrı sensör veritabanları değildir."
          },
          "controls": {
            "title": "Denetimlerin değiştirdikleri",
            "warning": "Etkinlik enjekte et gerçek sensör hattını kullanır. Yalnızca bilinçli bir test için kullanın.",
            "bullet2": "İstatistikleri sıfırla türetilmiş sayaçları temizler; yönetilen sensörü veya yapılandırmasını değil.",
            "bullet4": "Sil kaynağa duyarlıdır ve onaydan sonra yönetilen kaydı ve sahip olunan başvuruları kaldırır.",
            "body": "Düzenle, kimlik ve ilke alanlarını değiştirir. Bağlama denetimleri bir kaynağın o kimliğe nasıl ulaştığını değiştirir.",
            "bullet3": "Geçmişi temizle, kaydedilmiş etkinliği bakım korumalarına göre kaldırır; sensör tanımını değil.",
            "bullet1": "Etkinleştir veya devre dışı bırak, sensörün normal işlemeye katılıp katılmadığını denetler; geçmişi silmez."
          },
          "mqtt": {
            "title": "MQTT sensörleri ve bağlamaları",
            "bullet4": "Retained güvenlik mesajları, yeniden başlatmadan sonra tekrar oynatmayı önlemek için varsayılan olarak reddedilir.",
            "bullet3": "Paylaşılan konular, bir mesajın yalnızca amaçlanan bağlamaya ulaşması için eşleşen bir sensör kimliği gerektirebilir.",
            "warning": "Komutları, kimlik bilgilerini, etiket taramalarını veya etkin alarm sensör olaylarını asla MQTT retain işaretiyle yayınlamayın.",
            "bullet1": "Sensör başına bir bağlama, ayrılmamış tek bir tam konuya abone olur ve yapılandırılmış metin veya JSON değerlerini eşler.",
            "bullet2": "Metin eşlemeleri varsayılan olarak tam ve büyük/küçük harfe duyarlıdır. JSON yolları basit noktayla ayrılmış özellik yollarıdır, tam JSONPath ifadeleri değildir.",
            "bullet5": "Hatalı biçimli, eşlenmemiş, uyuşmayan, retained veya abone olunmamış veri yükleri alarmı tetiklemez; güvenli neden için MQTT Tanılama'yı inceleyin.",
            "body": "MQTT, normalleştirilmiş genel sensör olayları veya basit sensör başına durum veri yükleri iletebilir. Her iki yol da normal yönetilen sensör hattına girer."
          },
          "unmanaged": {
            "title": "Yönetilmeyen etkinlik kaynakları",
            "bullet2": "Bir kaynağı yalnızca kökenini, türünü ve amaçlanan bölgesini belirledikten sonra yükseltin.",
            "bullet1": "İnceleme ve tanılama için görünürler ancak otomatik olarak normal alarm sensörleri olarak güvenilmezler.",
            "bullet3": "Otomatik yükseltme ilkeleri güvenilir aktarımlarla ve iyi biçimlendirilmiş normalleştirilmiş olaylarla sınırlı olmalıdır.",
            "body": "Yönetilmeyen satırlar etkinlikte veya istatistiklerde göründü ancak henüz kanonik bir yönetilen sensör kaydı yok.",
            "warning": "Tanıdık olmayan bir kimlik gürültü, eski bir entegrasyon veya güvenilmeyen bir olay kaynağı olabilir. Yükseltmeden önce araştırın."
          },
          "externalEvents": {
            "title": "Harici olay normalleştirme",
            "bullet3": "Önizleme, bir alarm olayı göndermeden eşlemeyi doğrular.",
            "bullet4": "Bilinmeyen sensör işleme, yeni bir kimliğin yok sayılıp sayılmayacağını, incelenip incelenmeyeceğini veya yükseltilip yükseltilmeyeceğini belirler.",
            "warning": "Olayları yalnızca güvenilir entegrasyonlardan normalleştirin. Aksi halde bir Home Assistant olayı alarm girdisine dönüşebilir.",
            "bullet2": "Tek bir özel kaynak için statik bir sensör kimliği, güvenilir çok sensörlü bir olay akışı için dinamik bir yol kullanın.",
            "body": "Harici bir olay eşlemesi tek bir Home Assistant olay türünü dinler ve alanlarını normalleştirilmiş bir RUBISE sensör olayına dönüştürür.",
            "bullet1": "Olay türünü ve sensör kimliği ile olay için özellik yollarını yapılandırın; ad, tür, durum ve zaman damgası isteğe bağlıdır."
          },
          "testing": {
            "title": "Bir sensörü güvenle ekleyin ve test edin",
            "bullet4": "Her canlı alarm testi sırasında yetkili bir devre dışı bırakma yöntemini hazır bulundurun.",
            "warning": "Önizleme araçları değiştirmez; Etkinlik enjekte et ve gerçek kaynak olayları ise değiştirir.",
            "bullet1": "Önce RF eşleştirme, MQTT Tanılama, Home Assistant varlık durumu veya kaynak entegrasyonunun kendi testini kullanın.",
            "bullet2": "Yönetilen kimliği, türü, etkin durumu, bölgeyi, mod katılımını ve beklenen etkin/normal eşlemesini doğrulayın.",
            "bullet3": "İlk fiziksel etkinlik testini devre dışıyken yapın ve denetimli bir kurulu modu test etmeden önce geçmişi doğrulayın.",
            "body": "Kaynak sahibiyle başlayın, kimliği oluşturun veya keşfedin, bağlamasını doğrulayın, ardından kurulu bir testten önce ilkeyi doğrulayın."
          },
          "pipeline": {
            "title": "Normalleştirilmiş olay hattı",
            "bullet4": "Normalleştirilmiş bir olay, alarmı tetiklemeden durumu ve geçmişi güncelleyebilir.",
            "bullet1": "Kaynak aktarımı bir olay alır, ardından onu yönetilen bir sensör kimliğine çözümler.",
            "bullet2": "Sensörün türü ve eşlenen olay; etkin, etkin değil, açık, kapalı, algılandı veya normal davranışını belirler.",
            "bullet3": "Etkin durum, yalnızca uyarı yerleşimi, bölge üyeliği, mod ilkesi, giriş gecikmesi ve diğer korumalar sonucu belirler.",
            "body": "RUBISE sensör, bölge, mod ve alarm kurallarını uygulamadan önce her desteklenen kaynağı normalleştirilmiş bir sensör olayına çevirir."
          },
          "identity": {
            "title": "Sensör kimliği ve kararlı kimlikler",
            "bullet1": "Görünen adı değiştirmek sensör kimliğini değiştirmez.",
            "bullet3": "Gerçek yönetilen silme, sahip olunan başvuruları kaldırır ve kimliği bilinçli yeniden kullanım için serbest bırakır.",
            "warning": "PIN'leri, etiketleri, kimlik bilgilerini, koordinatları veya diğer gizli bilgileri sensör kimliklerine veya adlarına kodlamayın.",
            "bullet2": "Aynı fiziksel sensörü temsil ettiklerinde birden çok bağlama aynı yönetilen kimliği besleyebilir.",
            "body": "Sensör kimliği, RUBISE'ın bağlamalar, bölgeler, modlar, geçmiş, uyarılar, tarifler ve entegrasyonlar arasındaki dahili sözleşmesidir."
          },
          "states": {
            "title": "Sensör türleri, durumları ve olayları",
            "bullet1": "Kapı, kontak ve pencere kaynakları normalde açık ve kapalıya eşlenir.",
            "bullet4": "Bilinmeyen türler, anlamları yapılandırılana kadar temkinli şekilde ele alınır.",
            "bullet3": "Duman, karbon monoksit, su ve titreşim açık algılandı/normal veya ıslak/kuru eşlemeleri kullanmalıdır.",
            "bullet5": "Kumanda ve düğme olayları, alarm, SOS veya tarif eylemleri istemeden önce açık bir ilke gerektirir.",
            "bullet2": "Hareket ve PIR kaynakları normalde etkin ve etkin değile eşlenir; tekrarlanan etkinlik, ilk alarm olayını geciktirmeden görüntü için gruplanabilir.",
            "body": "Sensör türü olaylara anlamlarını verir. Kapılar ve kontaklar durumludur; hareket, titreşim, duman, su ve kumanda girdileri farklı etkin ve normal anlamlar kullanabilir."
          },
          "sosRecipes": {
            "title": "SOS, Tarifler ve uzaktan girdiler",
            "bullet3": "Yinelenen eylemleri önlemek için kumanda ve düğme sensörlerine tek bir net amaç atanmalıdır.",
            "body": "Acil durum kaynakları ve otomasyon tetikleyicileri, yönetilen sensör kimliğinin üzerinde açık ilkeler kullanır.",
            "bullet1": "SOS / Zorlama kaynakları ayrı yapılandırılır ve yalnızca acil durum için olabilir ya da alarma da katılabilir.",
            "warning": "Acil durum ve otomasyon girdilerini yalnızca bildirim veya donanım eylemi alabilecek herkesi uyardıktan sonra test edin.",
            "bullet2": "Akıllı Kurma Tetikleyicileri normal alarm hattı üzerinden kurma isteyebilir; durum ve yetkilendirme kurallarını asla atlamazlar."
          },
          "history": {
            "title": "Geçmiş, istatistikler ve ısı haritası",
            "bullet4": "Alarm Geçmişi alarm sonuçlarını kaydeder, her aktarım düzeyindeki mesajı değil.",
            "bullet3": "RF tanılaması ve kaynak günlükleri, aktarım bağlamını normal sensör geçmişinden ayrı olarak saklayabilir.",
            "bullet2": "İstatistikleri sıfırlama, etkinlik geçmişini temizleme, ısı haritası temizliği ve yönetilen silme ayrı işlemlerdir.",
            "bullet1": "Etkinlik gruplama yalnızca sunumu değiştirir; ilk normalleştirilmiş olay yine hemen alarm değerlendirmesine ulaşır.",
            "body": "Sensör etkinliği; son etkinliği, sensör geçmişini, istatistikleri, ısı haritası analizlerini ve alarm olayı bağlamını destekler."
          },
          "rf": {
            "title": "Tümleşik ve harici RF sensörleri",
            "warning": "Kurulu iken bir RF kaynağını test etmeden önce protokolü, kodu, sensör türünü ve bölgeyi doğrulayın.",
            "bullet3": "Harici Uyumluluk Olayları yalnızca çıkıştır ve RF gözlemleri olarak asla RUBISE'a geri kabul edilmez.",
            "bullet4": "Tümleşik bir RF sensörünü silmek, sahibi olan yönetici aracılığıyla eşleştirilmiş RF Bridge kaydını kaldırır.",
            "bullet1": "Yönetilen adı veya türü burada düzenleyin; tümleşik RF üst verileri eşleştirilmiş kayda geri eşitlenir.",
            "bullet2": "İsteğe bağlı Home Assistant RF ikili sensörleri uyumluluk yansımalarıdır, RUBISE'a geri beslenmesi gereken ikinci bir kaynak değildir.",
            "body": "Tümleşik 433 MHz sensörlerini RF Bridge'de eşleştirin ve tanılayın. Eşleştirilmiş kayıt aynı kararlı sensör kimliğiyle Sensör Yöneticisi'ne yansıtılır."
          },
          "alerts": {
            "title": "Sensör Uyarıları ve yalnızca uyarı sensörleri",
            "bullet2": "Yalnızca uyarı etkinliği yine de sensör geçmişinde ve tanılamada görünebilir.",
            "bullet3": "Zamanlamalar, beklemeler, hedefler ve teslimat davranışı Sensör Uyarıları kuralına aittir.",
            "warning": "Korumalı bir sensörü yalnızca uyarıya taşımak, onu her modda alarm tetiklemesinden çıkarır.",
            "body": "Sensör Uyarıları, ana alarm yaşam döngüsünden bağımsız olarak sensör etkinliği hakkında bildirim yapabilir.",
            "bullet1": "Gizli yalnızca uyarı bölgesi, bir sensörü normal alarm tetiklemesinin dışında tutarken Sensör Uyarıları için kullanılabilir tutar."
          }
        },
        "snapshot": {
          "managed": "Yönetilen sensörler",
          "enabled": "Etkin sensörler",
          "alertOnly": "Yalnızca uyarı sensörleri",
          "unassigned": "Atanmamış sensörler",
          "externalMappings": "Harici olay eşlemeleri",
          "unmanaged": "Yönetilmeyen etkinlik kaynakları"
        },
        "intro": "RUBISE Home Alarm'da sensör kimliğini, kaynak sahipliğini, bağlamaları, alarma katılımı, testi ve güvenli kaldırmayı anlayın.",
        "safetyNote": "Sensör değişiklikleri alarmı neyin tetiklediğini değiştirebilir. Güvenmeden önce sensörün bölgesini, etkin durumunu, bağlamalarını ve mod katılımını inceleyin."
      },
      "cameras": {
        "snapshot": {
          "managed": "Yönetilen kameralar",
          "alerts": "Uyarıya etkin kanallar",
          "alarm": "Alarma etkin kanallar"
        },
        "related": {
          "sensors": "Sensörleri aç",
          "zones": "Bölgeleri aç",
          "modes": "Modları aç",
          "alerts": "Sensör Uyarılarını aç",
          "cameras": "Kameraları aç"
        },
        "sections": {
          "testing": {
            "title": "Test",
            "bullet1": "Test, üretim alarm işlemeyi bastırmaz. Kurulu iken dikkatle test edin.",
            "bullet2": "Son algılamayı, kaynak kullanılabilirliğini, kuyruk derinliğini ve ONVIF yeniden bağlanma durumunu inceleyin.",
            "body": "Pasif kamera algılama testini çalıştırın, Kişi ve genel Hareketi ayrı ayrı tetikleyin ve alarm yoluna yalnızca yapılandırılmış Kişi sensörünün girdiğini doğrulayın."
          },
          "privacy": {
            "title": "Gizlilik",
            "warning": "Parola içeren akış URL'lerini kamera adlarına, konulara veya elle kaynak etiketlerine koymayın.",
            "body": "RUBISE kamera kimliğini, algılama türünü, zaman damgasını ve alarm bağlamını saklar. Video, ses, yüz veya kurulum anlık görüntüsü kaydetmez."
          },
          "onvif": {
            "title": "Doğrudan ONVIF",
            "bullet1": "Yerel bir cihazı keşfedin veya özel IP adresini ve bağlantı noktasını girin, kimlik bilgilerini test edin, ardından profilleri ve konuları inceleyin.",
            "bullet3": "Kimlik bilgilerini RUBISE'ın kamera kaydı veya taşınabilir Sensör yedeği değil, HA yapılandırma girdisi tutar.",
            "bullet2": "Doğrudan konular yalnızca tanılama olarak başlar. Bir Kişi kanalını yükseltmeden önce gerçek konuyu ve tam boole öğesini gözlemleyin.",
            "warning": "Başarısız bir ONVIF bağlantısı yalnızca o doğrudan kamerayı etkiler; başka bir HA kurulumuna geri yükledikten sonra kimlik bilgilerini yeniden bağlayın.",
            "body": "Kamera zaten Home Assistant'ta yapılandırılmışsa HA ONVIF varlıklarını kullanın. Doğrudan ONVIF, ayrı bir olay yoluna ihtiyaç duyan yerel kameralar içindir."
          },
          "sources": {
            "title": "Kamera kaynakları",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC ve anlık görüntüler medya yollarıdır, algılama kaynakları değildir.",
            "bullet1": "NVR'ler, şablon varlıkları ve kamera cihazı dışındaki analizler için elle bağlamayı kullanın. Bir kanal farklı bir bölgeye ihtiyaç duyuyorsa onu Sensör Yöneticisi'nde ayırın.",
            "body": "Home Assistant kamera cihazları, birden çok ONVIF video profili olan cihazlar dahil, aynı cihazdaki ikili sensörlerini ve olay varlıklarını otomatik olarak sunar."
          },
          "overview": {
            "title": "Kamera sahipliği",
            "body": "Kamera, bağımsız medya ve algılama yetenekleri olan bir cihazdır. RUBISE algılama üst verilerini tüketir; video, kodekler, akışlar ve üretici denetimlerinin sahibi Home Assistant ve kamera entegrasyonudur."
          },
          "alerts": {
            "title": "Uyarılar ve sağlık",
            "bullet1": "Etkin ve etkin olarak kullanılan bir kamera algılama kaynağı eksik veya kullanılamıyorsa Sistem Sağlığı uyarır.",
            "body": "Uyarı ve Alarm tetikleyicisi bağımsız kanal denetimleridir. Sensör Uyarısı kuralları tek bir Kamera Sensöründeki tam kanalları hedefleyebilir. Çevrimdışı medya tek başına sağlıklı bir algılama varlığını iptal etmez."
          },
          "media": {
            "title": "Medya ve denetimler",
            "bullet2": "Üretici denetimleri ve akış ayarları için sahibi olan HA entegrasyonunu kullanın.",
            "bullet1": "Yalnızca video kaynağı, bir algılama varlığı olmadan alarmı tetikleyemez.",
            "body": "Kamerayı aç, Home Assistant'ın kamera görünümünü kullanır. Anlık görüntü al, kurulum için tek seferlik bir HA proxy görüntüsü ister ve bunu RUBISE'ta saklamaz."
          },
          "recovery": {
            "title": "Onarım ve kurtarma",
            "bullet2": "Taşınabilir Sensör yedekleri kamera üst verilerini ve kanallarını içerir ancak doğrudan ONVIF parolalarını içermez.",
            "bullet1": "Devre dışı kameralar kayıtlarını korur ancak olayları işlemez. Hariç tutulan kameralar etkin keşfin dışında kalır.",
            "body": "Mevcut eşlemeleri değiştirmeden yeni HA algılama varlıkları eklemek için yetenekleri yenileyin. Sensör Yöneticisi kimliğini korumak için mevcut bir kanalı yeniden bağlayın."
          },
          "personOnly": {
            "title": "Yalnızca Kişi alarm kurulumu",
            "warning": "Yeni kanallar pasif olarak gözlemlenir; uyarı ve alarm rotaları kapalı başlar.",
            "bullet1": "Genel Hareketi yalnızca gözlemlenen olarak bırakın veya alarm tetiklemeyi etkinleştirmeden Sensör Uyarılarını etkinleştirin.",
            "bullet2": "Bir kanal adı Kişi algılamasını düşündürebilir ancak olayların teslim edildiğini kanıtlamaz. Önce canlı bir geçişi doğrulayın.",
            "body": "Kamerayı kaydedin, gözlemlenen Kişi kanalında Alarm tetikleyicisini etkinleştirin, ardından yönetilen Kamera Sensörünü Sensörler veya Bölgeler'de bir giriş bölgesine atayın. Kurulu moda katılımı orada seçin."
          }
        },
        "title": "Kameralar yardımı",
        "intro": "Video aktarımını ve analizini alarm entegrasyonuna taşımadan kamera algılamalarını RUBISE'a bağlayın.",
        "safetyNote": "Kamera algılama değişiklikleri alarm kapsamını etkileyebilir. Güvenmeden önce tam Kişi kaynağını ve bölgesini doğrulayın."
      }
    },
    "notificationDependencyHealth": {
      "action": "Kaldırılan cihazları incele",
      "notifications": "{{count}} bildirim rotası kaldırılan cihazlardan etkileniyor. Geri yüklemeyi inceleyin veya rotaları değiştirin.",
      "notifications_one": "{{count}} bildirim rotası kaldırılan cihazlardan etkileniyor. Geri yüklemeyi inceleyin veya rotaları değiştirin.",
      "recipes": "{{count}} Akıllı Kurma bildirimi veya Hızlı Kurma bağımlılığı kaldırılan cihazlardan etkileniyor.",
      "recipes_one": "{{count}} Akıllı Kurma bildirimi veya Hızlı Kurma bağımlılığı kaldırılan cihazlardan etkileniyor.",
      "sos": "{{count}} SOS teslimatı veya güvenilen cihaz bağımlılığı kaldırılan cihazlardan etkileniyor. Güvenlik yetkisi elle yeniden onay gerektirir.",
      "sos_one": "{{count}} SOS teslimatı veya güvenilen cihaz bağımlılığı kaldırılan cihazlardan etkileniyor. Güvenlik yetkisi elle yeniden onay gerektirir."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Kurtarmayı önizle",
        "package": "Şifreli paketi içe aktar",
        "export": "Şifreli paketi dışa aktar",
        "apply": "Eşleşen girdileri geri yükle",
        "raw": "Ham kasayı ve anahtarı geri yükle",
        "download": "Şifreli paketi indir"
      },
      "title": "Parmak izi kasası kurtarma",
      "raw": {
        "vault": "Ham parmak izi kasası dosyası",
        "key": "Ham parmak izi kasası anahtar dosyası"
      },
      "package": {
        "file": "Şifreli kurtarma paketi",
        "passphrase": "Kurtarma paketi parolası",
        "newPassphrase": "Yeni kurtarma paketi parolası"
      },
      "errors": {
        "fileRequired": "Gereken tüm kurtarma dosyalarını seçin.",
        "fileTooLarge": "Parmak izi kurtarma dosyaları 4 MB veya daha küçük olmalıdır."
      },
      "preview": "Eşleşen {{matched}}, çakışan {{conflicts}}, yok sayılan {{ignored}}.",
      "exported": "Şifreli parmak izi kurtarma paketi indirildi.",
      "acknowledgement": "Bu işlemin yeniden kullanılabilir modül yetkilendirme materyalini ele aldığını anlıyorum.",
      "description": "Yeniden kullanılabilir Grow modülü yetkilendirme materyalini sıradan taşınabilir yedeklerden ayrı olarak kurtarın.",
      "restored": "Eksik eşleşen kasa girdileri geri yüklendi. Etkilenen her okuyucu artık yeni canlı doğrulama gerektiriyor.",
      "warning": "Bu materyal korumalı parmak izi modüllerini yetkilendirebilir. Dışa aktarılan paketleri çevrimdışı saklayın ve asla tanılamaya veya sıradan yedeklere dahil etmeyin."
    },
    "mqttWizard": {
      "title": "MQTT sensörü ekle",
      "steps": {
        "confirm": "Onayla",
        "details": "Ad",
        "done": "Bitti",
        "listen": "Dinle",
        "ecosystem": "Cihaz türü",
        "import": "Cihazları seç",
        "test": "Test",
        "protect": "Koru"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Bir rtl_433 radyo alıcısı tarafından alınan sensörler."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly kapı, pencere ve hareket sensörleri ile Shelly girişleri."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Bir kapı, pencere veya hareket kontağına bağlı Tasmota anahtarları ve girişleri."
        },
        "generic": {
          "name": "Diğer cihaz",
          "description": "Diğer herhangi bir cihaz: dinlenecek konuyu girin."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee2MQTT üzerinden Zigbee sensörleri. Hepsini tek seferde de içe aktarabilirsiniz."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "Tasmota çalıştıran bir Sonoff RF Bridge tarafından alınan 433 MHz sensörleri."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "MQTT'ye yayın yapan ESPHome ikili sensörleri."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Bir OpenMQTTGateway tarafından alınan 433 MHz sensörleri."
        }
      },
      "fields": {
        "device": "Cihaz",
        "topic": "Konu",
        "code": "Kod",
        "sensorType": "Sensör türü",
        "name": "Ad",
        "sensorId": "Sensör kimliği",
        "stateField": "Durum alanı",
        "health": "Sağlık bildirimi",
        "learnTopic": "Dinlenecek konu",
        "baseTopicHelp": "Genellikle zigbee2mqtt.",
        "baseTopic": "Zigbee2MQTT temel konusu",
        "sensorIdHelp": "Küçük harfler, rakamlar ve alt çizgiler.",
        "learnTopicHelp": "Örneğin home/garage/#. Tüm aracıyı kapsayan bir joker karaktere izin verilmez.",
        "protection": "Koruma",
        "advanced": "Gelişmiş"
      },
      "actions": {
        "listen": "Dinlemeyi başlat",
        "stop": "Durdur",
        "back": "Geri",
        "next": "İleri",
        "add": "Sensör ekle",
        "refresh": "Yenile",
        "useSecondCode": "Bunu kullan",
        "finish": "Bitir",
        "saving": "Kaydediliyor…",
        "addAnother": "Başka ekle",
        "listenAgain": "Yeniden dinle",
        "importDevices": "Cihazları içe aktar",
        "importSelected": "İçe aktar: {{count}}",
        "importSelected_one": "İçe aktar: {{count}}",
        "swap": "İki değeri değiştir",
        "advanced": "Bunun yerine elle ayarla",
        "turnOnInput": "MQTT sensör girişini aç",
        "walkTest": "Tam yürüme testi çalıştır"
      },
      "values": {
        "open": "Açık",
        "closed": "Kapalı",
        "detected": "Algılandı",
        "clear": "Normal",
        "active": "Etkin",
        "inactive": "Etkin değil",
        "wet": "Islak",
        "dry": "Kuru"
      },
      "healthParts": {
        "availability": "çevrimiçi/çevrimdışı",
        "none": "yok",
        "tamper": "kurcalama",
        "signal": "sinyal",
        "battery": "pil"
      },
      "badges": {
        "likely": "En olası",
        "alreadyAdded": "Zaten eklendi",
        "bothStates": "Her iki durum görüldü",
        "messages": "{{count}} mesaj",
        "messages_one": "{{count}} mesaj"
      },
      "codeLabel": "Kod {{code}}",
      "errors": {
        "nameRequired": "Bir ad girin.",
        "unknown_preset": "Bilinmeyen cihaz türü.",
        "invalid_topic": "Konu geçerli değil.",
        "nothingSelected": "En az bir cihaz seçin.",
        "topic_required": "Dinlenecek bir konu girin.",
        "invalid_base_topic": "Temel konu geçerli değil.",
        "sensor_id_exists": "Bu kimliğe sahip bir sensör zaten var.",
        "generic": "MQTT sensörü kurulamadı.",
        "noActiveValue": "Tetiklenen durum için hiçbir değer yakalanmadı.",
        "binding_overlap": "Başka bir sensör bu konuyu ve değeri zaten kullanıyor.",
        "idFormat": "Sensör kimliği için küçük harf, rakam ve alt çizgi kullanın.",
        "topic_too_broad": "Bu konu tüm aracıyı dinlerdi. Daha dar bir konu kullanın.",
        "mqtt_unavailable": "MQTT köprüsü çalışmıyor. Önce MQTT Yöneticisi'nde MQTT köprüsünü açın.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT yanıt vermedi. Temel konuyu ve Zigbee2MQTT'nin çalıştığını kontrol edin.",
        "mqtt_bridge_off": "MQTT sensör girişi kapalı. Önce açın.",
        "unknown_zone": "Bu bölge artık yok. Başka birini seçin.",
        "invalid_protection": "Sensörün evinizi nasıl koruyacağını seçin.",
        "ha_mqtt_not_set_up": "Home Assistant'ın MQTT entegrasyonu kurulu değil. Önce Ayarlar → Cihazlar ve hizmetler'den ekleyin.",
        "broker_disconnected": "Home Assistant MQTT aracına bağlı değil. Aracı ve MQTT entegrasyonunu kontrol edin."
      },
      "listenEnded": "Dinleme durdu",
      "confirmed": "Her iki durum doğrulandı.",
      "waiting": "Sensör bekleniyor…",
      "done": "{{count}} sensör eklendi.",
      "done_one": "{{count}} sensör eklendi.",
      "listening": "Dinleniyor… {{seconds}} sn kaldı",
      "autoClears": "{{seconds}} sn sonra kendiliğinden normale döner",
      "loadingDevices": "Zigbee2MQTT cihaz listesi okunuyor…",
      "noDevices": "Desteklenen Zigbee2MQTT sensörü bulunamadı.",
      "willTurnOnInput": "Kaydettiğinizde MQTT sensör girişi açılacak.",
      "nothingHeard": "Hiçbir şey duyulmadı. Cihaz türünü kontrol edin ve yeniden dinleyin.",
      "triggerNow": {
        "openmqttgateway": "Şimdi sensörü tetikleyin: kapıyı açın veya kumanda düğmesine basın.",
        "rtl_433": "Şimdi sensörü tetikleyin: kapıyı açın veya kumanda düğmesine basın.",
        "generic": "Şimdi sensörü tetikleyin. Mesaj gönderen cihazlar aşağıda görünür.",
        "tasmota": "Şimdi sensörü tetikleyin: kapıyı veya pencereyi açın ya da düğmeye basın.",
        "esphome": "Şimdi sensörü tetikleyin: kapıyı veya pencereyi açın ya da hareket sensörünün önünden geçin.",
        "shelly": "Şimdi sensörü tetikleyin: kapıyı veya pencereyi açın ya da hareket sensörünün önünden geçin.",
        "zigbee2mqtt": "Şimdi sensörü tetikleyin: kapıyı veya pencereyi açın, hareket sensörünün önünden geçin veya düğmeye basın.",
        "tasmota_rf": "Şimdi sensörü tetikleyin: kapıyı açın veya kumanda düğmesine basın. RF sensörleri kodlarını birkaç kez tekrarlar; bu normaldir."
      },
      "unconfirmedNote": "Yalnızca bir durum görüldü. Devam edebilirsiniz, ancak önce değerleri kontrol edin.",
      "inputOff": "MQTT sensör girişi kapalı, bu yüzden MQTT sensörleri henüz alarma ulaşamaz.",
      "doOpposite": "Şimdi tersini yapın (kapıyı veya pencereyi kapatın) ki RUBISE her iki durumu da doğrulayabilsin.",
      "ecosystemIntro": "Sensör MQTT mesajlarını nereden gönderiyor? RUBISE konuyu ve değerleri sizin için doldurur.",
      "importIntro": "Eklenecek sensörleri seçin. Her biri için durum alanı, açık/kapalı değerleri, kullanılabilirlik ve pil sizin için ayarlanır.",
      "secondCode": "Bundan hemen sonra başka bir kod ({{code}}) geldi. Bu, ayrı açık ve kapalı kodları olan bir kapı sensörüyse bunu kapalı kodu olarak kullanın.",
      "readiness": {
        "blocked": {
          "input": "MQTT sensör girişi kapalı, bu yüzden MQTT sensörleri henüz alarma ulaşamaz.",
          "broker": "Home Assistant şu anda MQTT aracınıza ulaşamıyor.",
          "haMqtt": "Home Assistant'ın MQTT entegrasyonu henüz kurulmadığı için RUBISE hiçbir MQTT cihazını duyamaz."
        },
        "haMqtt": {
          "fix": "MQTT'yi kur",
          "label": "Home Assistant MQTT entegrasyonu",
          "help": "Ayarlar → Cihazlar ve hizmetler'den MQTT entegrasyonunu ekleyin (örneğin Mosquitto aracı eklentisiyle)."
        },
        "title": "Başlamadan önce",
        "broker": {
          "fix": "MQTT ayarlarını aç",
          "label": "MQTT aracına bağlı",
          "help": "Aracın çalıştığını ve MQTT entegrasyonunun adresi, kullanıcı adı ve parolasının doğru olduğunu kontrol edin."
        },
        "input": {
          "label": "RUBISE MQTT sensör girişi",
          "help": "MQTT köprüsünü ve sensör başına bağlamaları açar."
        },
        "allReady": "MQTT bağlı ve sensör girişi açık."
      },
      "test": {
        "waiting": "Sensör bekleniyor…",
        "message": "bir mesaj",
        "received": "Alındı: {{state}}",
        "policyOff": "Şu modlarda kuruluyken yok sayılır: {{modes}}.",
        "policyInstant": "{{mode}}: alarm hemen çalar.",
        "trigger": {
          "moment": "Şimdi bir kez tetikleyin. RUBISE duyduğunda burada gösterir.",
          "stateful": "Şimdi bir kez açıp kapatın. RUBISE duyduğunda burada gösterir."
        },
        "policyNotify": "{{group}} grubunu her zaman bilgilendirir ve asla alarmı çaldırmaz.",
        "policyDelay": "{{mode}}: alarm çalmadan önce devre dışı bırakmak için {{seconds}} sn süreniz var.",
        "triggerMany": "Her sensörü bir kez tetikleyin. RUBISE duyduğunda her biri bir onay işareti alır.",
        "sensorAlertsOn": "Sensör Uyarıları kapalıydı ve şimdi açık, böylece tehlike bildirimleri gönderilebilir."
      },
      "protect": {
        "none": "Bölge yok",
        "suggested": "Önerilen",
        "notify": "Beni her zaman bilgilendir",
        "noAlarmType": "Düğmeler ve kumandalar asla alarmı çaldırmaz; bunları Tariflerde kullanın.",
        "noneHelp": "Önerilmez: sensör, her kurma modunda o modun kendi giriş gecikmesiyle sayılır.",
        "noneWarning": "Bölge olmadan bu sensör her kurma modunda etkindir: {{summary}}.",
        "noTargets": "{{group}} grubunda henüz kimse yok, bu yüzden bildirimler hiçbir yere gitmez. Bildirimler'de bir telefon ekleyin.",
        "notifyHelp": "Asla alarmı çaldırmaz. Kurulu olsun veya olmasın tetiklendiğinde {{group}} grubuna bildirim gönderir.",
        "introHazard": "Duman, sızıntı ve CO sensörleri genellikle hırsız alarmını çalmak yerine sizi her zaman bilgilendirir.",
        "intro": "Bu sensör evinizi nasıl korumalı? Her seçeneğin altındaki satır, her kurma modunda ne yaptığını gösterir."
      }
    },
    "zonePolicy": {
      "off": "Kapalı",
      "instant": "Anında",
      "delay": "Devre dışı bırakmak için {{seconds}} sn",
      "unassignedWarning": "Bölge yok: her kurma modunda, o modun kendi gecikmesiyle etkin. Bölgeler'de bir bölge seçin.",
      "autoZone": "RUBISE, ilk kez bildirim yaptığında {{sensor}} sensörünü {{zone}} bölgesine ekledi.",
      "changeZone": "Bölgeyi değiştir"
    }
  },
  "history": {
    "title": "Alarm Geçmişi",
    "subtitle": "Olay günlüğü · sensör etkinliği · yeniden oynatma",
    "panelFailed": "Alarm Geçmişi paneli yüklenemedi",
    "loading": "Yükleniyor...",
    "failedToLoad": "Yüklenemedi",
    "failedToLoadData": "Veriler yüklenemedi",
    "retry": "Yeniden dene",
    "refresh": "Yenile",
    "csvLabel": "CSV",
    "exportCsv": "CSV olarak dışa aktar",
    "print": "Yazdır",
    "choosePrint": "Yazdırılacakları seçin",
    "theme": "Tema",
    "noDataTitle": "Henüz veri yok",
    "noDataDetail": "Alarm sisteminiz kullanıldıkça olaylar burada görünecek.",
    "newActivity": "Yeni alarm etkinliği algılandı",
    "dismiss": "Kapat",
    "tabs": {
      "timeline": "Zaman çizelgesi",
      "timelineShort": "Zaman",
      "alarms": "Alarmlar",
      "alarmsShort": "Alrm",
      "sensors": "Sensörler",
      "sensorsShort": "Sens",
      "users": "Kullanıcılar",
      "usersShort": "Kull",
      "heatmap": "Isı haritası",
      "heatmapShort": "Isı",
      "maintenance": "Bakım",
      "maintenanceShort": "Bkm"
    },
    "date": {
      "today": "Bugün"
    },
    "common": {
      "unknown": "Bilinmiyor",
      "unknownMode": "Bilinmeyen mod",
      "unknownSensor": "Bilinmeyen sensör",
      "unknownAction": "bilinmeyen eylem",
      "eventSingular": "{{count}} olay",
      "eventSingular_one": "{{count}} olay",
      "eventPlural": "{{count}} olay",
      "eventPlural_one": "{{count}} olay",
      "triggerSingular": "{{count}} tetiklenme",
      "triggerSingular_one": "{{count}} tetiklenme",
      "triggerPlural": "{{count}} tetiklenme",
      "triggerPlural_one": "{{count}} tetiklenme",
      "itemSingular": "{{count}} eşleşen öğe",
      "itemSingular_one": "{{count}} eşleşen öğe",
      "itemPlural": "{{count}} eşleşen öğe",
      "itemPlural_one": "{{count}} eşleşen öğe",
      "itemForDaySingular": "Bu gün için {{count}} eşleşen öğe",
      "itemForDaySingular_one": "Bu gün için {{count}} eşleşen öğe",
      "itemForDayPlural": "Bu gün için {{count}} eşleşen öğe",
      "itemForDayPlural_one": "Bu gün için {{count}} eşleşen öğe",
      "noEvents": "Olay yok"
    },
    "themes": {
      "light": "Açık",
      "dark": "Koyu",
      "system": "Sistem"
    },
    "themeFamilies": {
      "current": "Geçerli tema",
      "blue": "Mavi / Varsayılan",
      "noir": "Noir",
      "red": "Kırmızı",
      "gold": "Altın",
      "green": "Yeşil",
      "pink": "Pembe",
      "barebones": "Sade"
    },
    "modes": {
      "disarmed": "Devre dışı",
      "armed_home": "Evde",
      "armed_away": "Dışarıda",
      "armed_night": "Gece",
      "armed_vacation": "Tatil",
      "armed_custom_bypass": "Özel atlama",
      "triggered": "Tetiklendi",
      "pending": "Beklemede",
      "arming": "Kuruluyor"
    },
    "contexts": {
      "instant": "Anında",
      "triggered": "Tetiklendi"
    },
    "results": {
      "success": "başarılı",
      "failure": "başarısız",
      "blocked": "engellendi",
      "warn": "uyarı",
      "cancelled": "iptal edildi"
    },
    "actions": {
      "arm_home": "Evde Kur",
      "arm_away": "Dışarıda Kur",
      "arm_night": "Gece Kur",
      "arm_vacation": "Tatil Kur",
      "arm_custom_bypass": "Özel Atlama Kur",
      "disarm": "Devre dışı bırak",
      "set_pin": "PIN ayarla",
      "set_delays": "Gecikmeleri ayarla",
      "failed_pin": "Başarısız PIN",
      "locked_out": "Sistem kilitlemesi",
      "locked": "Reddedildi (sistem kilitli)",
      "command_pin_cancelled": "PIN girişi iptal edildi",
      "history_purge_recoverable": "Geçmiş temizlendi",
      "history_cleanup": "Geçmiş temizliği",
      "history_restore": "Geçmiş geri yüklendi",
      "history_recovery_deleted": "Kurtarma anlık görüntüsü silindi",
      "history_settings_update": "Geçmiş ayarları güncellendi",
      "armed_with_open_sensors": "Açık sensörlerle kuruldu",
      "entry_delay_started": "Giriş gecikmesi başladı",
      "configuration_updated": "Yapılandırma güncellendi",
      "configuration_auto_configured": "Sensör otomatik kuruldu",
      "configuration_created": "Yapılandırma öğesi oluşturuldu",
      "configuration_deleted": "Yapılandırma öğesi silindi",
      "tag_run": "Etiket kullanıldı"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarm tetiklenmesi",
        "trigger_event": "Tetiklenen sensör",
        "sensor": "Sensör olayı",
        "user": "Kur / Devre dışı bırak",
        "system": "Sistem"
      },
      "types": {
        "trigger": "Alarm Tetiklenmesi",
        "trigger_event": "Tetiklenen Sensör",
        "sensor": "Sensör Olayı",
        "user": "Kullanıcı Eylemi",
        "system": "Sistem Olayı"
      },
      "openCalendar": "Takvimi aç",
      "calendar": "Takvim",
      "noMatchingEvents": "Geçerli filtrelerle eşleşen olay yok.",
      "replay": "Yeniden oynat",
      "session": "Oturum",
      "details": {
        "mode": "Mod",
        "sensor": "Sensör",
        "events": "Olaylar",
        "closed": "Kapalı",
        "zone": "Bölge",
        "context": "Bağlam",
        "id": "Kimlik",
        "type": "Tür",
        "event": "Olay",
        "state": "Durum",
        "time": "Zaman",
        "user": "Kullanıcı",
        "action": "Eylem",
        "result": "Sonuç",
        "details": "Ayrıntılar"
      }
    },
    "alarms": {
      "noTriggers": "Henüz kaydedilmiş alarm tetiklenmesi yok.",
      "noSubEvents": "Alt olay kaydedilmedi."
    },
    "sensors": {
      "noActivity": "Henüz kaydedilmiş sensör etkinliği yok."
    },
    "users": {
      "noActivity": "Henüz kaydedilmiş kullanıcı etkinliği yok.",
      "correctPinLockout": "Doğru PIN - kilitleme uygulandı",
      "failedAttemptBefore": "Doğru koddan önce {{count}} başarısız deneme",
      "failedAttemptBefore_one": "Doğru koddan önce {{count}} başarısız deneme",
      "failedAttemptsBefore": "Doğru koddan önce {{count}} başarısız deneme",
      "failedAttemptsBefore_one": "Doğru koddan önce {{count}} başarısız deneme",
      "timestamp": "Zaman damgası",
      "userId": "Kullanıcı kimliği",
      "details": "Ayrıntılar",
      "pinEntered": "Girilen PIN",
      "digits": "{{count}} hane",
      "digits_one": "{{count}} hane",
      "note": "Not",
      "validPinRejected": "Geçerli PIN reddedildi - sistem kilitlemesi etkin",
      "unknown": "Bilinmiyor",
      "pinFailures": "PIN hataları",
      "episode": "dönem {{number}}",
      "attemptSingular": "{{count}} deneme",
      "attemptSingular_one": "{{count}} deneme",
      "attemptPlural": "{{count}} deneme",
      "attemptPlural_one": "{{count}} deneme",
      "lockedDuration": "{{duration}} kilitli",
      "noLockout": "kilitleme yok",
      "failedAttempts": "Başarısız denemeler",
      "systemLocked": "Sistem kilitli",
      "duringLockout": "Kilitleme sırasında",
      "correctPin": "Doğru PIN",
      "accessRejected": "Erişim reddedildi",
      "correctPinBadge": "DOĞRU PIN"
    },
    "heatmap": {
      "noData": "Isı haritası için kullanılabilir sensör verisi yok.",
      "activeSensors": "Etkin sensörler",
      "events": "Olaylar",
      "anomalies": "Anomaliler",
      "days": "{{count}} gün",
      "days_one": "{{count}} gün",
      "sensor": "Sensör",
      "eventSingular": "{{count}} olay",
      "eventSingular_one": "{{count}} olay",
      "eventPlural": "{{count}} olay",
      "eventPlural_one": "{{count}} olay",
      "noEvents": "olay yok",
      "anomaly": "Anomali",
      "lastSeen": "Son görülme",
      "avgInterval": "Ort. aralık",
      "samples": "Örnekler",
      "pattern": "Örüntü",
      "activeDays": "Etkin günler",
      "totalEvents": "Toplam olay",
      "stateBreakdown": "Durum dökümü",
      "lessThanOneDay": "< 1 gün",
      "avgDays": "{{count}} gün",
      "avgDays_one": "{{count}} gün",
      "inRange": "Aralıkta {{count}}",
      "inRange_one": "Aralıkta {{count}}",
      "activeInRange": "Aralıkta etkin",
      "trackedAnalytics": "İzlenen analizler",
      "hiddenRows": "Gizli satırlar",
      "showAllAnalytics": "Tüm analiz satırlarını göster",
      "showAllAnalyticsHelp": "Sensörün seçilen aralıkta etkinliği olmasa bile izlenen analiz satırlarını dahil edin.",
      "hide": "Gizle",
      "hideFromHeatmap": "Isı haritasından gizle",
      "noActivityInRange": "Seçilen {{days}} günlük aralıkta etkinliği olan sensör yok. Daha eski izlenen sensörleri incelemek için Tüm analiz satırlarını göster'i kullanın.",
      "status": {
        "current": "Geçerli",
        "inactive": "Etkin değil",
        "removed": "Kaldırıldı",
        "history_only": "Yalnızca geçmiş",
        "analytics_only": "Yalnızca analiz",
        "hidden": "Gizli"
      }
    },
    "calendar": {
      "previousMonth": "Önceki ay",
      "nextMonth": "Sonraki ay",
      "close": "Kapat",
      "latest": "En son",
      "activeDaySingular": "Bu ay {{count}} etkin gün",
      "activeDaySingular_one": "Bu ay {{count}} etkin gün",
      "activeDayPlural": "Bu ay {{count}} etkin gün",
      "activeDayPlural_one": "Bu ay {{count}} etkin gün",
      "noActivityThisMonth": "Bu ay etkinlik yok",
      "jumpHere": "{{date}} - buraya atla",
      "weekdays": {
        "su": "Pz",
        "mo": "Pt",
        "tu": "Sa",
        "we": "Ça",
        "th": "Pe",
        "fr": "Cu",
        "sa": "Ct",
        "mon": "Pzt",
        "tue": "Sal",
        "wed": "Çar",
        "thu": "Per",
        "fri": "Cum",
        "sat": "Cmt",
        "sun": "Paz"
      }
    },
    "replay": {
      "title": "Yeniden Oynatma Modu",
      "stop": "Durdur",
      "noEvents": "Yeniden oynatılacak olay yok."
    },
    "printDialog": {
      "title": "{{title}} yazdır",
      "description": "Yazdırma önizlemesi oluşturulmadan önce dahil edilecek günleri ve öğe türlerini seçin.",
      "allDays": "Tüm günler",
      "latest7": "Son 7 gün",
      "latest30": "Son 30 gün",
      "clearDays": "Günleri temizle",
      "allTypes": "Tüm {{type}}",
      "clearTypes": "{{type}} temizle",
      "daysHelp": "Arşivi kağıtta gerçekten istediğiniz tarihlere kırpın.",
      "typesHelp": "Yalnızca bu rapor için önemli olan satır kategorilerini tutun.",
      "noFilters": "Bu sekme şu anda ek yazdırma filtreleri sunmuyor, bu yüzden tüm görünüm yazdırılacak.",
      "cancel": "İptal",
      "print": "Yazdır",
      "defaultRecentNote": "Yazdırma önizlemesi hafif kalsın diye varsayılan olarak son 7 gün seçilir. Tüm arşive ihtiyacınız olduğunda tüm günlere geçin.",
      "allRowsSummary": "Geçerli sekmedeki tüm satırlar",
      "allDaysSummary": "tüm günler",
      "allTypesSummary": "tüm öğe türleri",
      "unableToPrepare": "Yazdırma filtreleri hazırlanamadı",
      "printFailed": "Yazdırma başarısız oldu",
      "noDataForView": "Bu görünüm için veri yok.",
      "documentTitle": "Alarm Geçmişi - {{title}}",
      "eventLog": "RUBISE Home Alarm olay günlüğü",
      "printed": "Yazdırıldı {{time}}",
      "rows": "Satırlar: {{count}}",
      "rows_one": "Satırlar: {{count}}",
      "footer": "RUBISE Home Alarm Geçmiş paneli tarafından oluşturuldu."
    },
    "printDatasets": {
      "timeline": "Zaman çizelgesi",
      "alarms": "Alarmlar",
      "sensors": "Sensörler",
      "users": "Kullanıcılar",
      "heatmap": "Isı haritası ({{days}} gün)",
      "days": "Günler",
      "itemTypes": "Öğe türleri",
      "timelineItemTypes": "Zaman çizelgesi öğe türleri",
      "alarmItemTypes": "Alarm öğe türleri",
      "sensorEventTypes": "Sensör olay türleri",
      "userActionTypes": "Kullanıcı eylem türleri",
      "daysColumns": "Günler / sütunlar",
      "sensorStatus": "Sensör durumu",
      "triggerSummary": "Tetikleme özeti",
      "anomalySensors": "Anomalili sensörler",
      "activeSensors": "Etkin sensörler",
      "idleSensors": "Boştaki sensörler",
      "statusAnomaly": "Anomali",
      "statusActive": "Etkin",
      "statusIdle": "Boşta"
    },
    "csv": {
      "ts": "Zaman damgası",
      "type": "Tür",
      "title": "Başlık",
      "start": "Başlangıç",
      "mode": "Mod",
      "initialSensor": "İlk sensör",
      "eventTs": "Olay zaman damgası",
      "eventSensor": "Olay sensörü",
      "zone": "Bölge",
      "context": "Bağlam",
      "day": "Gün",
      "sensorId": "Sensör kimliği",
      "sensorName": "Sensör adı",
      "sensorType": "Sensör türü",
      "event": "Olay",
      "state": "Durum",
      "userId": "Kullanıcı kimliği",
      "userName": "Kullanıcı adı",
      "action": "Eylem",
      "result": "Sonuç",
      "details": "Ayrıntılar",
      "time": "Zaman",
      "sensor": "Sensör",
      "id": "Kimlik",
      "total": "Toplam",
      "lastSeen": "Son görülme",
      "status": "Durum"
    },
    "maintenance": {
      "title": "Geçmiş bakımı",
      "description": "Eski etkinliği temizleyin, saklamayı yönetin ve son bakım değişikliklerini kurtarın. Ana geçmiş görünümü Zaman Çizelgesi olarak kalır.",
      "adminPin": "Yönetici PIN'i",
      "retention": {
        "title": "Saklama ilkesi",
        "description": "RUBISE'ın görünür geçmişi ve kurtarma anlık görüntülerini ne kadar süre tutacağını seçin. Saklama 30 gün veya daha fazlasına kilitlidir; yalnızca güvenlik olayları -1 ile süresiz tutulabilir.",
        "security": "Güvenlik olayları saklama günü",
        "foreverHint": "Güvenlik olaylarını süresiz tutmak için -1 kullanın. Diğer her değer 30 gün veya daha fazla olarak tutulur.",
        "sensorActivity": "Sensör etkinliği saklama günü",
        "heatmap": "Isı haritası analizleri saklama günü",
        "recovery": "Kurtarılabilir temizleme günü",
        "minimumHelp": "En az 30 gün.",
        "recoveryHelp": "En az 30 gün. Kurtarma anlık görüntüleri bu saklama ilkesine göre sona erer ve burada elle silinmez.",
        "flushInterval": "Geçmişi şu aralıkla kaydet (saniye)",
        "flushIntervalHelp": "2-60 saniye; varsayılan 10. Güç kaybı kaydedilmemiş bilgilendirici geçmişi kaybettirebilir. Güvenlik sayaçları ve alındılar hemen kaydedilir.",
        "mergeInterval": "Geçmişi şu aralıkla birleştir (dakika)",
        "mergeIntervalHelp": "1-1440 dakika; varsayılan 15. Günlük kayıtları birleştirmeler sırasında sürer.",
        "rfLearningHelp": "Bu aralıklar RF öğrenmesi için de geçerlidir. Geçmiş saklama, RF eğitim verilerini silmez."
      },
      "counts": {
        "visibleEvents": "Görünür olaylar",
        "alarmTriggers": "Alarm tetiklenmeleri",
        "sensorActivity": "Sensör etkinliği",
        "sensorProfiles": "Sensör profilleri",
        "visible_events": "Görünür olaylar",
        "activity_days": "Etkinlik günleri",
        "activity_events": "Etkinlik olayları",
        "user_activity_days": "Kullanıcı etkinlik günleri",
        "user_events": "Kullanıcı olayları",
        "alarm_triggers": "Alarm tetiklenmeleri",
        "alarm_trigger_events": "Tetikleme olayları",
        "sensor_stats": "Sensör profilleri",
        "activity_sessions": "Etkinlik oturumları",
        "heatmap_analytics": "Isı haritası analizleri",
        "security_events": "Güvenlik olayları",
        "internalDiagnostics": "Dahili tanılama"
      },
      "scopes": {
        "sensorActivity": "Sensör etkinliği",
        "sensorActivityHelp": "Zaman Çizelgesi ve Sensörler'den eski sensör etkinliği satırlarını kaldırır.",
        "heatmapAnalytics": "Isı haritası analizleri",
        "heatmapAnalyticsHelp": "Isı Haritası'ndan eski sensör profili analizlerini kaldırır.",
        "securityEvents": "Güvenlik olayları",
        "securityEventsHelp": "Alarm tetiklenmelerini ve kullanıcı/yönetici denetim satırlarını içerir. Yalnızca bilinçli bakım için kullanın."
      },
      "cleanup": {
        "title": "Temizleme yardımcısı",
        "description": "Temizlemeden önce eski kayıtları önizleyin. Herhangi bir şey kaldırılmadan önce bir kurtarma anlık görüntüsü oluşturulur.",
        "olderThan": "Şu günden eski kayıtları kaldır",
        "securityWarning": "Güvenlik geçmişi denetim açısından hassastır. Yalnızca eski alarm ve kullanıcı kayıtlarını bilerek temizlemek istediğinizde dahil edin.",
        "confirmSecurity": "Bu temizliğin güvenlik olaylarını içerdiğini anlıyorum.",
        "olderThanHelp": "En az 14 gün. Tam olarak neyin kaldırılacağını doğrulamak için önce önizleyin.",
        "fullWarning": "Bu temizlik şu anda görünür olan tüm Geçmişi kaldıracak. Bunu yalnızca temizleme benzeri bir temizliği bilinçli olarak istediğinizde kullanın.",
        "confirmFull": "Bu temizliğin şu anda görünür olan tüm Geçmişi kaldıracağını anlıyorum."
      },
      "purge": {
        "title": "Kurtarılabilir temizleme",
        "description": "Yapılandırılmış kurtarma süresi boyunca bir kurtarma anlık görüntüsü tutarak görünür Geçmişi hemen temizleyin.",
        "warning": "Bu, geçerli Geçmiş paneli verilerini hemen gizler. Bu sekmeden geri yükleyebilmeniz için bir kurtarma anlık görüntüsü geçici olarak saklanır.",
        "confirm": "Bunun görünür Geçmişi şimdi temizleyeceğini anlıyorum.",
        "confirmHelp": "Kurtarma anlık görüntüsü, saklama ilkesi onu sona erdirene kadar kullanılabilir kalır.",
        "quotaTitle": "Aylık temizleme sınırı",
        "quotaHelp": "{{month}} için {{limit}} kurtarılabilir temizlemeden {{remaining}} tanesi kaldı.",
        "quotaBlocked": "Aylık kurtarılabilir temizleme sınırına ulaşıldı. Yeni temizleme anlık görüntüleri gelecek aya kadar engellendi."
      },
      "preview": {
        "title": "Önizleme",
        "cutoff": "{{days}} günden eski kayıtlar için {{total}} öğe etkilenir.",
        "total": "{{total}} öğe etkilenir."
      },
      "recovery": {
        "title": "Kurtarma anlık görüntüleri",
        "description": "Anlık görüntüler kurtarılabilir temizleme veya temizlikten önce oluşturulur ve otomatik olarak sona erer.",
        "snapshotTitle": "Anlık görüntü {{id}}",
        "created": "Oluşturuldu {{time}}",
        "expires": "Sona erer {{time}}",
        "empty": "Kullanılabilir kurtarma anlık görüntüsü yok.",
        "additiveHelp": "Geri yükleme ekleyicidir: kurtarılan satırları daha yeni girdilerin yerini almadan geçerli Geçmiş'e geri birleştirir.",
        "retentionManagedHelp": "Anlık görüntüler bu bakım arayüzünden değil, yalnızca saklama ilkesiyle kaldırılır."
      },
      "actions": {
        "saveSettings": "Saklama ayarlarını kaydet",
        "previewCleanup": "Temizliği önizle",
        "runCleanup": "Temizliği çalıştır",
        "previewPurge": "Temizlemeyi önizle",
        "purgeVisible": "Görünür geçmişi temizle",
        "restoreMerge": "Birleştirerek geri yükle",
        "restoreReplace": "Değiştirerek geri yükle",
        "deleteSnapshot": "Anlık görüntüyü sil",
        "restoreSnapshot": "Anlık görüntüyü geri yükle"
      },
      "messages": {
        "settingsSaved": "Geçmiş ayarları kaydedildi.",
        "purgeComplete": "Görünür geçmiş temizlendi ve kurtarma kullanılabilir.",
        "cleanupComplete": "Geçmiş temizliği tamamlandı.",
        "restoreComplete": "Kurtarma anlık görüntüsü geri yüklendi.",
        "snapshotDeleted": "Kurtarma anlık görüntüsü silindi.",
        "heatmapSensorUnhidden": "Isı haritası satırı geri yüklendi."
      },
      "errors": {
        "noHass": "Home Assistant API'si hazır değil.",
        "loadFailed": "Geçmiş bakım verileri yüklenemedi.",
        "saveFailed": "Geçmiş ayarları kaydedilemedi.",
        "previewFailed": "Bakım eylemi önizlenemedi.",
        "purgeFailed": "Görünür geçmiş temizlenemedi.",
        "cleanupFailed": "Temizlik çalıştırılamadı.",
        "restoreFailed": "Kurtarma anlık görüntüsü geri yüklenemedi.",
        "deleteFailed": "Kurtarma anlık görüntüsü silinemedi.",
        "heatmapDisplayFailed": "Isı haritası görünüm ayarları güncellenemedi."
      },
      "adminPinAction": "Korumalı eylemler için yönetici PIN'i",
      "adminPinActionHelp": "Ayarları kaydetmek, temizlik çalıştırmak, görünür geçmişi temizlemek veya anlık görüntüleri geri yüklemek için gereklidir. Önizleme eylemleri PIN gerektirmez.",
      "pinRequired": "Bu korumalı eylemi çalıştırmak için bir yönetici PIN'i girin.",
      "heatmapDisplay": {
        "title": "Isı haritası görünümü",
        "description": "Geçmişi veya sensör analizlerini silmeden Isı Haritası'nda hangi analiz satırlarının görüneceğini yönetin.",
        "explanation": "Isı Haritası artık varsayılan olarak seçilen aralıkta etkinliği olan sensörleri gösterir. Gizli satırlar yalnızca görüntüden gizlenir; alarm geçmişi ve ısı haritası analizleri saklama temizliği onları kaldırana kadar kullanılabilir kalır.",
        "analyticsRetentionHelp": "Isı haritası analizleri saklaması yukarıdaki saklama ilkesiyle denetlenir ve 7/14/30 günlük Isı Haritası görünüm aralığından bağımsızdır.",
        "hiddenTitle": "Gizli ısı haritası satırları",
        "hiddenEmpty": "Gizlenmiş ısı haritası satırı yok.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Göster"
      }
    },
    "appearancePreview": {
      "alarm": "Alarm tetiklenmesi",
      "sensor": "Sensör etkinliği",
      "user": "Kullanıcı eylemi",
      "title": "Görünüm önizlemesi"
    },
    "eventColorModes": {
      "themed": "Seçilen temaya uydur",
      "semantic": "Kategori renklerini koru"
    },
    "appearance": "Görünüm",
    "themeFamily": "Renk teması",
    "eventColors": "Olay renkleri",
    "navigation": "Geçmiş görünümü",
    "search": "Geçmişte ara",
    "colorMode": "Açık ve koyu mod",
    "appearanceDescriptions": {
      "semantic": "Olay kategorileri hemen tanınabilir kalsın diye ayrı alarm, sensör ve kullanıcı renklerini korur.",
      "themed": "Etiketleri, simgeleri ve erişilebilir metni korurken olay vurguları için seçilen renk temasını kullanır.",
      "family": "Olay anlamını değiştirmeden panel yüzeylerini, kenarlıkları, vurguları, grafikleri ve seçili denetimleri değiştirir."
    },
    "searchPlaceholder": "Adlarda, eylemlerde, sensörlerde, modlarda ve sonuçlarda arayın"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm Tetiklendi",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Kuruldu",
      "message": "Mod: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Kuruldu",
      "message": "{{user_name}} alarmı kurdu · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Devre Dışı Bırakıldı",
      "message": "Sistem devre dışı bırakıldı"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Devre Dışı Bırakıldı",
      "message": "{{user_name}} alarmı devre dışı bıraktı"
    },
    "failed_pin": {
      "title": "⚠️ Başarısız PIN Denemesi",
      "message": "Olası yetkisiz erişim"
    },
    "locked_out": {
      "title": "🔒 Sistem Kilitlendi",
      "message": "Çok fazla deneme. {{lockout_text}} süreyle kilitli"
    },
    "sos_triggered": {
      "title": "SOS / Zorlama Uyarısı",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensör Sessiz",
      "message": "{{sensor}} {{days}} gündür etkin değil"
    },
    "sensor_alert": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor}} etkinlik algıladı"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor_name}} açıldı"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor_name}} hareket algıladı"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor_name}} su algıladı"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor_name}} duman algıladı"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{{sensor_name}} gaz algıladı"
    },
    "sensor_alert_test": {
      "title": "🧪 Test uyarısı",
      "message": "{{rule_name}} testi. Alarm tetiklenmedi."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Hâlâ Etkin",
      "message": "Alarm {{duration_text}} süredir etkin."
    },
    "alarm_escalation": {
      "title": "Alarm yükseltmesi",
      "message": "Alarm {{duration_text}} sonra hâlâ etkin."
    },
    "sos_escalation": {
      "title": "SOS yükseltmesi",
      "message": "Bir SOS / Zorlama olayı {{duration_text}} sonra hâlâ etkin."
    },
    "duress_escalation": {
      "title": "SOS yükseltmesi",
      "message": "Bir SOS / Zorlama olayı {{duration_text}} sonra hâlâ etkin."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Tetiklendi",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS acil durumu etkin",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS acil durumu etkin",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Devre dışı bırakma kabul edildi",
      "message": "Alarm, bildirim eylemiyle devre dışı bırakıldı."
    },
    "alarm_action_disarm_rejected": {
      "title": "Devre dışı bırakma reddedildi",
      "message": "Alarm, bildirim eylemiyle devre dışı bırakılamadı."
    },
    "sos_action_clear_accepted": {
      "title": "SOS çözüldü",
      "message": "SOS olayı çözüldü."
    },
    "sos_action_clear_rejected": {
      "title": "SOS çözme reddedildi",
      "message": "SOS olayı çözülemedi."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kabul edildi",
      "message": "SOS olayı kabul edildi. Acil durum çözüldüğünde çözün."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS kabul etme reddedildi",
      "message": "SOS olayı kabul edilemedi."
    },
    "notification_action_expired": {
      "title": "Eylemin süresi doldu",
      "message": "Bu PIN'siz bildirim eyleminin süresi doldu. Geçerli durum için RUBISE Home Alarm'ı açın."
    },
    "notification_action_no_longer_applies": {
      "title": "Eylem artık geçerli değil",
      "message": "Bu bildirim eylemi artık geçerli alarm veya olay durumuyla eşleşmiyor."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm hâlâ tetiklenmiş",
      "message": "Alarm {{duration_text}} süredir tetiklenmiş durumda. Son sensör: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm hâlâ tetiklenmiş",
      "message": "Alarm {{duration_text}} süredir tetiklenmiş durumda. Son sensör: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{{incident_id}} olayı {{duration_text}} süredir etkin."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{{incident_id}} olayı {{duration_text}} süredir etkin."
    },
    "duress_still_active_reminder": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{{incident_id}} olayı {{duration_text}} süredir etkin."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{{incident_id}} olayı {{duration_text}} süredir etkin."
    },
    "entry_delay_started": {
      "title": "Giriş gecikmesi başladı",
      "message": "{{alarm_state_label}} durumundayken {{sensor_name}} açıldı. Alarmı önlemek için {{remaining_text}} içinde devre dışı bırakın."
    },
    "entry_delay_started_actionable": {
      "title": "Giriş gecikmesi başladı",
      "message": "{{alarm_state_label}} durumundayken {{sensor_name}} açıldı. Alarmı önlemek için {{remaining_text}} içinde devre dışı bırakın."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Giriş gecikmesi devre dışı bırakıldı",
      "message": "Giriş gecikmesi uyarısı devre dışı bırakıldı."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Giriş gecikmesi devre dışı bırakma reddedildi",
      "message": "Giriş gecikmesi uyarısı bildirim eylemiyle devre dışı bırakılamadı."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hızlı Kurma kullanılabilir",
      "message": "{{departure_entity_name}} Evden ayrıldı. Alarmı {{mode_label}} modunda kurmak için dokunun."
    },
    "smart_arm_confirmation": {
      "title": "Alarm kurulsun mu?",
      "message": "{{rule_name}}, alarmı {{mode_label}} modunda kurmak istiyor."
    },
    "phone_departure_arm_success": {
      "title": "Alarm kuruldu: {{mode_label}}",
      "message": "{{departure_subjects}} ayrıldıktan sonra alarm saat {{time}} itibarıyla telefon ayrılışıyla kuruldu."
    },
    "phone_departure_arm_blocked": {
      "title": "Kurma isteği uygulanmadı",
      "message": "Alarm zaten {{current_mode}} modunda kurulu. Modu değiştirmek için devre dışı bırakıp yeniden kurun."
    },
    "phone_departure_arm_failed": {
      "title": "Ayrılışla kurma başarısız oldu",
      "message": "Ayrılıştan sonra {{mode_label}} istenemedi. Neden: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Ayrılışla kurma atlandı",
      "message": "{{profile_name}} kurma istemedi. Neden: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Kurma isteği uygulanmadı",
      "message": "Alarm zaten {{current_mode}} modunda kurulu. Modu değiştirmek için devre dışı bırakıp yeniden kurun."
    },
    "sensor_battery_low": {
      "title": "🪫 Pil Zayıf",
      "message": "{{sensor}} pili zayıf"
    },
    "sensor_offline": {
      "title": "📴 Sensör Çevrimdışı",
      "message": "{{sensor}} bildirim yapmayı bıraktı"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensör Kurcalama",
      "message": "{{sensor}} kurcalama bildiriyor"
    },
    "alarm_action_silence_accepted": {
      "title": "Siren susturuldu",
      "message": "Siren susturuldu. Alarm hâlâ tetiklenmiş durumda."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren susturulmadı",
      "message": "Siren bildirim eylemiyle susturulamadı."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Açık sensörlerle kuruldu",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kart boyutu",
        "description": "Genel Bakış alarm kartını panolar, tabletler veya duvar panelleri için ölçeklendirin.",
        "custom": "Özel boyut",
        "percent": "%{{value}}"
      },
      "sos": {
        "title": "SOS / Zorlama görünümü",
        "description": "Akıllı Alarm Kartı'nın etkin acil durum olaylarını nasıl göstereceğini denetleyin. Sessiz zorlama, açıkça etkinleştirilmedikçe gizli kalır.",
        "showSosIncidents": {
          "label": "SOS olaylarını göster",
          "description": "Görünür SOS veya sesli panik olaylarını kartta göster."
        },
        "showDuressIncidents": {
          "label": "Zorlama olaylarını göster",
          "description": "Sessiz zorlama olaylarını bu kartta göster. Paylaşılan veya herkese açık panolar için kapalı bırakın."
        },
        "showButton": {
          "label": "Görünür SOS düğmesini göster",
          "description": "Basılı tutarak onaylanan bir SOS düğmesi ekler. Yanlışlıkla panik eylemlerini önlemek için varsayılan olarak devre dışıdır."
        },
        "holdSeconds": {
          "label": "SOS düğmesi basılı tutma süresi",
          "description": "Onay görünmeden önce görünür SOS düğmesine ne kadar süre basılı tutulması gerektiği."
        },
        "showAcknowledge": {
          "label": "Kabul etme eylemini göster",
          "description": "Arka uç ilkesi izin verdiğinde kartın etkin olayları kabul etmesine izin ver."
        },
        "showClear": {
          "label": "Çözme eylemini göster",
          "description": "Arka uç ilkesi izin verdiğinde kartın etkin olayları çözmesine izin ver."
        }
      }
    },
    "editor": {
      "size": "Kart boyutu",
      "custom": "Özel",
      "customSize": "Özel boyut",
      "theme": "Tema",
      "matchThemeElements": "Denetimleri temaya uydur",
      "themeGlow": "Tema parıltısı",
      "everyday": "Günlük",
      "appearance": "Görünüm",
      "changed": "Değiştirildi",
      "showHeaderIcon": "Başlık simgesini göster",
      "pinTakeoverEnabled": "PIN onay ekranı",
      "pinTakeoverTimeout": "PIN onay zaman aşımı",
      "keypadButtonSize": "Tuş takımı düğme boyutu",
      "keypadDensity": "Tuş takımı aralığı",
      "advancedKeypad": "Tuş takımı seçenekleri",
      "keypadMode": "Tuş takımı davranışı",
      "activeSensorLimit": "Gösterilen etkin sensörler",
      "recentActivityLimit": "Gösterilen son etkinlik",
      "general": "Genel",
      "entity": "Varlık",
      "name": "Ad",
      "content": "İçerik",
      "keypadPin": "Tuş takımı ve PIN",
      "feedback": "Geri bildirim"
    },
    "keypad": {
      "size": {
        "auto": "Otomatik",
        "small": "Küçük",
        "medium": "Orta",
        "large": "Büyük",
        "xl": "Çok büyük",
        "custom": "Özel"
      },
      "density": {
        "compact": "Sıkı",
        "balanced": "Dengeli",
        "comfortable": "Rahat"
      }
    },
    "takeover": {
      "title": "Komutu onayla",
      "prompt": "Onaylamak için geçerli bir PIN girin: {{action}}",
      "cancel": "İptal",
      "ok": "Tamam",
      "timeout": "{{seconds}} sn içinde iptal edilir",
      "accepted": "Komut kabul edildi",
      "cancelled": "PIN girişi iptal edildi",
      "expired": "PIN girişi zaman aşımına uğradı",
      "invalidPin": "Geçersiz PIN",
      "lockedOut": "Kilitlendi",
      "commandRejected": "Komut reddedildi"
    },
    "layouts": {
      "monitorLabel": "Sensör monitörü",
      "recentCount": "{{count}} yeni",
      "recentCount_one": "{{count}} yeni"
    },
    "sos": {
      "title": "SOS olayı etkin",
      "duressTitle": "Acil durum olayı etkin",
      "active": "Etkin",
      "acknowledged": "Kabul edildi",
      "activeFor": "{{time}} süredir etkin",
      "source": "Kaynak: {{source}}",
      "acknowledge": "Kabul et",
      "acknowledgeWithPin": "PIN ile kabul et",
      "clear": "Çöz",
      "clearWithPin": "PIN ile çöz",
      "acknowledgeCommand": "SOS olayını kabul et",
      "clearCommand": "SOS olayını çöz",
      "noActiveIncident": "Etkin SOS olayı yok",
      "button": "SOS",
      "buttonAria": "SOS acil durumunu başlatmak için basılı tutun",
      "buttonHold": "{{seconds}} sn basılı tut",
      "behaviors": {
        "silent_duress": "Sessiz zorlama",
        "silent_disarm": "Sessiz zorlama",
        "loud_panic": "Sesli panik",
        "incident_only": "Yalnızca olay",
        "trigger_alarm": "Alarmı tetikle",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Son etkinlik:",
      "lastActivityShortLabel": "Son:"
    },
    "more": {
      "showAll": "Tümünü göster",
      "back": "Geri",
      "close": "Kapat",
      "recentActivityTitle": "Son etkinlik",
      "activeSensorsTitle": "Etkin sensörler",
      "count": "{{count}} öğe",
      "count_one": "{{count}} öğe"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Etkinlik zamanı",
        "elapsed": "Ne kadar önce",
        "clock": "Saat",
        "both": "Her ikisi"
      },
      "moreViewMode": {
        "label": "Diğer ayrıntılar görünümü",
        "takeover": "Kart ekranı",
        "dialog": "Açılır pencere"
      },
      "iconUrl": {
        "label": "Özel simge URL'si",
        "description": "İsteğe bağlı görsel URL'si. Kullanılamazsa RUBISE amblemi kullanılır."
      },
      "hiddenAction": {
        "title": "Gizli eylem",
        "enabled": "Gizli eylemi etkinleştir",
        "description": "Görünür bir SOS düğmesi göstermeden acil durum/SOS eylemleri için isteğe bağlı gizli hareket.",
        "gesture": "Hareket",
        "gestures": {
          "disabled": "Devre dışı",
          "cornerTopLeft": "Sol üst köşeye basılı tut",
          "cornerTopRight": "Sağ üst köşeye basılı tut",
          "cornerBottomLeft": "Sol alt köşeye basılı tut",
          "cornerBottomRight": "Sağ alt köşeye basılı tut",
          "holdDisarm": "Basılı tut: Devre dışı bırak",
          "holdPinButton": "Tuş takımı düğmesine basılı tut"
        },
        "holdSeconds": "Basılı tutma süresi",
        "pinButton": "Tuş takımı düğmesi",
        "confirm": "Onay iste",
        "disarmWarning": "Devre dışı bırak düğmesi PIN onayı açıyorsa, yedek olarak bir tuş takımı düğmesi hareketi yapılandırın."
      }
    },
    "hiddenAction": {
      "ready": "Eylem hazır",
      "confirm": "Onayla",
      "cancel": "İptal",
      "sent": "Eylem gönderildi",
      "failed": "Eylem başarısız oldu",
      "prompt": "Bu eylemi onaylayın veya iptal edin."
    },
    "credentialAuth": {
      "ready": "{{user}} doğrulandı",
      "nextAction": "İzin verilen bir sonraki kurma veya devre dışı bırakma eylemi bu kimlik bilgisini kullanır."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Akıllı RUBISE Home Alarm Kartı",
      "description": "RUBISE özel kart kaynağını kaydedin, ardından kartı panonuza eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
      "resource": {
        "title": "Kart kaynağı",
        "register": "Akıllı Kart kaynağını kaydet",
        "check": "Kaynağı denetle",
        "installed": "Yüklü",
        "missing": "Eksik",
        "reloadRequired": "Kaydedildi",
        "manualRequired": "Elle kurulum gerekli",
        "unknown": "Bilinmiyor",
        "registered": "Kaydedildi",
        "refreshNotice": "Kaynak kaydedildi. Pano düzenleyicisinde RUBISE kartını eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
        "reloadNotice": "Pano düzenleyicisinde RUBISE kartını eklemeden önce Home Assistant'ı yeniden başlatın veya yeniden yükleyin.",
        "refreshHelp": "Kart, kart seçicide görünmüyorsa Home Assistant'ı yeniden başlatın veya yeniden yükleyin, ardından pano düzenleyicisini yeniden açın.",
        "refreshButton": "Home Assistant'ı yeniden yükle",
        "refreshConfirm": "Home Assistant şimdi yeniden yüklensin mi? Kaydedilmemiş pano düzenlemeleri kaybolabilir."
      },
      "suggestions": {
        "title": "Kurulum önerileri",
        "expert": {
          "title": "Uzman",
          "description": "Kart kaynağını kaydedin, ardından kartı istediğiniz herhangi bir panoya elle ekleyin."
        },
        "recommended": {
          "title": "Önerilen",
          "description": "RUBISE akıllı kartı ana alarm kartınız olarak kullanın. Kaynağı kaydettikten sonra Genel Bakış'a elle ekleyin. Yalnızca tek bir kartın görünmesini istiyorsanız varsayılan Home Assistant alarm kartını kendiniz kaldırabilir veya gizleyebilirsiniz."
        },
        "compatibility": {
          "title": "Uyumluluk",
          "description": "Her iki kartı da kullanın. Varsayılan Home Assistant alarm kartını görünür tutun ve RUBISE akıllı kartını yanına ekleyin."
        }
      },
      "manual": {
        "title": "Elle kart kurulumu",
        "subtitle": "Gelişmiş/elle kurulum için kaynak URL'si ve örnek YAML.",
        "resourceUrl": "Kaynak URL'si",
        "resourceType": "Kaynak türü",
        "module": "JavaScript modülü",
        "cardYaml": "Kart YAML'ı",
        "copyResource": "Kaynak URL'sini kopyala",
        "copyYaml": "Kart YAML'ını kopyala",
        "copied": "Kopyalandı"
      }
    },
    "header": {
      "title": "Alarm Kartı",
      "description": "RUBISE kart kaynağını kaydedin, Home Assistant'ı yeniden başlatın veya yeniden yükleyin, ardından her RUBISE kartını pano kart düzenleyicisinden ekleyip yapılandırın.",
      "guidance": "Her pano kartının kendi düzeni, boyutu, teması, tuş takımı davranışı ve sensör görünümü olabilir. Karta özel ayarlar önceliklidir."
    }
  },
  "notificationsHelp": {
    "tab": "Yardım",
    "copy": "Kopyala",
    "sections": {
      "rules": "Kurallar",
      "groups": "Gruplar",
      "general": "Genel",
      "devices": "Cihazlar",
      "escalation": "Yükseltme",
      "quickSetup": "Eksiksiz kurulum",
      "editor": "Mesaj Düzenleyici",
      "testing": "Test kontrol listesi",
      "troubleshooting": "Sorun giderme",
      "history": "Bildirim Geçmişi",
      "security": "Gizlilik ve güvenlik",
      "overview": "Bildirimler nasıl çalışır",
      "actionable": "Eylemli bildirimler",
      "reminders": "Hâlâ tetiklenmiş hatırlatmalar",
      "transports": "Hedef türleri ve uyumluluk"
    },
    "copied": "Kopyalandı",
    "historyResults": {
      "failed": {
        "title": "Başarısız",
        "description": "RUBISE isteği denedi, ancak başarısız oldu veya zaman aşımına uğradı. Açıklama temizlenmiştir."
      },
      "skipped": {
        "title": "Atlandı",
        "description": "RUBISE bu hedefi bilerek göndermedi; çünkü devre dışıydı, boştu, filtrelenmişti, yinelenmişti veya yerine yenisi geçmişti."
      },
      "pending": {
        "title": "Beklemede",
        "description": "İstek başladı ancak henüz nihai hizmet sonucu yok."
      },
      "accepted": {
        "title": "Kabul edildi",
        "description": "Home Assistant notify hizmeti çağrısını tamamladı. Bu, telefonda görüntülendiğini veya bir insanın okuduğunu kanıtlamaz."
      },
      "interrupted": {
        "title": "Kesintiye uğradı",
        "description": "Sonuç bilinmeden önce RUBISE yeniden başlatıldı veya yeniden yüklendi."
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant olayı",
      "openRubiseTitle": "RUBISE'ı aç",
      "placeholderTitle": "Yer tutucular",
      "groupsPurposeTitle": "Neden gruplar kullanılır",
      "ruleSeverityTitle": "Olay önem derecesi",
      "timerModeTitle": "Zamanlayıcı hatırlatması",
      "alarmEscalationTitle": "Alarm yükseltmesi",
      "severityTitle": "Önem derecesi davranışı",
      "escalationTargetsTitle": "Ek hedefler",
      "actionableOptionalTitle": "Tasarım gereği isteğe bağlı",
      "compatibilityTitle": "Uyumluluk modu",
      "clearReplaceTitle": "Önce temizle, sonra değiştir",
      "languageTemplatesTitle": "Dil şablonları",
      "rulesPurposeTitle": "Olay yönlendirme kuralları",
      "generalEnableTitle": "Bildirimleri etkinleştir",
      "groupResolutionTitle": "Cihaz başına genişletme",
      "activityGatedTitle": "Yeni etkinlik iste",
      "replaceIncidentTitle": "Olay başına değiştir",
      "deviceLanguageTitle": "Bildirim dili",
      "platformTitle": "Platform yetenekleri",
      "sosActionsTitle": "SOS olay eylemleri",
      "currentRegistryTitle": "Geçerli olay kaydı",
      "noPinActionsTitle": "PIN'siz eylemler",
      "validationTitle": "Önizleme ve doğrulama",
      "historyRetentionTitle": "Saklama ve temizleme",
      "generalShortcutsTitle": "Yapılandırma kısayolları",
      "writingTitle": "Yararlı mesajlar yazmak",
      "emptyGroupTitle": "Boş veya devre dışı gruplar",
      "reminderRepeatTitle": "Tekrar ve en fazla sayı",
      "defaultModeTitle": "Varsayılan bildirim modu",
      "deliveryOrderTitle": "Davranış çözümleme sırası",
      "deviceTemplatesTitle": "Cihaza özgü şablonlar",
      "sharedEngineTitle": "Tek paylaşılan teslimat motoru",
      "volumeOverrideTitle": "Ses düzeyi ve cihaz geçersiz kılma",
      "reminderEscalationTitle": "Hatırlatma ve yükseltme",
      "sosEscalationTitle": "SOS ve Zorlama yükseltmesi",
      "editorDeliveryTitle": "Teslimat davranışı geçersiz kılma",
      "historyGroupsTitle": "Gruplar ve çözümlenen cihazlar",
      "historyDismissedTitle": "Alındı ve temizlendi olayları",
      "historyPrivacyTitle": "Mesaj önizlemesi ve gizlilik",
      "earlyActivityTitle": "Aralıktan önceki etkinlik",
      "disarmActionTitle": "Devre dışı bırakma ve PIN doğrulaması",
      "receiptTitle": "Companion alındı ilkesi",
      "ruleTemplateDifferenceTitle": "Yönlendirme kuralları ve şablonlar",
      "durableActionsTitle": "Kalıcı PIN korumalı eylemler",
      "deliveryKeysTitle": "Kullanılabilir teslimat davranışı anahtarları",
      "ruleTargetsTitle": "Hedefler ve yineleme koruması",
      "deviceIdentityTitle": "Hedef kimliği ve aktarım",
      "editorReceiptTitle": "Alındı ilkesi geçersiz kılma",
      "groupHistoryTitle": "Yapılandırma değişikliklerinden sonra geçmiş",
      "receiptKeysTitle": "Kullanılabilir alındı ilkesi anahtarları",
      "historyReceiptsTitle": "Hizmet kabulü ve alındı",
      "deviceLanguageBody": "Her cihaz panel dilinden bağımsız olarak kendi dilini alabilir.",
      "compatibilityBody": "Sınırlı değiştirme desteği olan cihazlar için yaşam döngüsü mesajlarını ayrı ayrı gönderin.",
      "groupsPurposeBody": "Gruplar, yöneticiler veya acil durum kişileri gibi yeniden kullanılabilir alıcı kümeleri sağlar.",
      "historyGroupsBody": "Bir grup gönderimi, çözümlenen her cihaz için bir kayıt oluşturur ve özgün rotayı korur.",
      "escalationTargetsBody": "Yükseltme hedeflerine gecikmeden sonra ulaşılır ve anlık olay hedeflerinin yerini almaz.",
      "openRubiseBody": "RUBISE'ı aç ilgili panele gider. Kendisi alarm veya olay durumunu değiştirmez.",
      "activityGatedBody": "Bir hatırlatma yalnızca alarm tetiklenmiş kalırken nitelikli yeni sensör etkinliğinden sonra gönderilir.",
      "ruleSeverityBody": "Daha belirli bir olay veya Mesaj Düzenleyici geçersiz kılması yoksa önem derecesi cihaz davranışını etkiler.",
      "actionableOptionalBody": "Bir bildirim bilgilendirici kalabilir. Eylemleri yalnızca uzaktan denetimin uygun olduğu yerlerde etkinleştirin.",
      "templateFallbackDiagram": "cihaz geçersiz kılma\n  -> dil olay geçersiz kılması\n  -> temel olay şablonu\n  -> güvenli yerleşik yedek",
      "escalationEventBody": "İsteğe bağlı bir olay, gelişmiş otomasyonların tepki vermesini sağlar. Kararlı bir ad kullanın ve veri yüklerinde gizli bilgilerden kaçının.",
      "sosActionsBody": "SOS kabul etme veya çözme eylemleri, olay denetim ilkesini ve yapılandırılmış yetkilendirme yolunu kullanır.",
      "clearReplaceBody": "Kalıcı eylemleri veya geçmişi geçersiz kılmadan daha yeni aşamayı göndermeden önce önceki görüntüyü temizleyin.",
      "deviceTemplatesBody": "Bir cihaz geçersiz kılması tek bir uç noktayı özelleştirebilir. Ortak ifade sürdürülebilir kalsın diye geçersiz kılmaları seyrek tutun.",
      "ruleTemplateDifferenceBody": "Kurallar bir olayı kimin alacağını yanıtlar. Mesaj Düzenleyici ne göreceklerini yanıtlar ve teslimat davranışını geçersiz kılabilir.",
      "rulesPurposeBody": "Kurallar, her yapılandırılmış olayı hangi cihazların veya grupların alacağına karar verir. İşlenmiş mesaj başlıklarıyla eşleşmezler.",
      "disarmActionBody": "PIN korumalı Devre dışı bırakma güvenli RUBISE akışını açar. PIN'ler şablonlarda veya Bildirim Geçmişi'nde asla saklanmaz.",
      "validationBody": "Her dili önizleyin ve amaçlanan cihazı, uzun adları, eylem etiketlerini, önem derecesini, davranışı ve alındıları test edin.",
      "historyRetentionBody": "Temizleme yalnızca bildirim teslimat kayıtlarını kaldırır; Alarm Geçmişi'ni, SOS geçmişini, yapılandırmayı veya olayları kaldırmaz.",
      "noPinActionsBody": "PIN'siz eylemler açık yapılandırma ve sınırlı kapsam gerektirir; yeniden kullanılabilir kalıcı denetimlere dönüşmemelidir.",
      "replaceIncidentBody": "Daha yüksek bir yaşam döngüsü aşaması, önceki bir aşamanın yerini görsel olarak alabilir. Alarm Tetiklendi, Giriş Gecikmesi'nden daha yeni kalmalıdır.",
      "escalationSafety": "Yükseltme ek kişileri bilgilendirebilir veya SOS durumunu ifşa edebilir. Gecikmeleri, tekrar sınırlarını, alıcıları ve dinleyicileri test edin.",
      "historyDismissedBody": "Desteklenen alındı ve temizlendi zaman damgaları cihaz etkileşimi kanıtıdır. Temizlendi, kapatma veya değiştirme anlamına gelebilir.",
      "groupHistoryBody": "Geçmiş, saklama süresi boyunca hizmet kimlik bilgilerini saklamadan güvenli hedef ve grup adı anlık görüntülerini tutar.",
      "placeholderBody": "Yalnızca olay için listelenen yer tutucuları kullanın. Alakasız verileri sessizce eklemek yerine eksik isteğe bağlı bağlamı test edin.",
      "quickSetupIntro": "Öngörülebilir bir ilk kurulum için bu adımları sırayla tamamlayın. Yükseltme veya cihaz geçersiz kılmaları eklemeden önce her katmanı test edin.",
      "alarmEscalationBody": "Çözülmemiş alarmlar için gecikmeyi, önem derecesini, ek hedefleri, isteğe bağlı olayı, tekrar aralığını ve en fazla tekrarı yapılandırın.",
      "sosEscalationBody": "SOS yükseltmesi bağımsızdır. Sessiz Zorlama acil durumu ifşa edebilir, bu yüzden güvenilir hedefler seçin ve iş akışını test edin.",
      "editorDeliveryBody": "Devral normal davranışı korur. Açık Sessiz, Titreşim veya Ses o olay şablonunu geçersiz kılar ve geçmişe kaydedilir.",
      "escalationIntro": "Yükseltme yalnızca bir alarm veya SOS olayı gecikmesinden sonra çözülmemiş kaldığında çalışır. Anlık hedefler önce bilgilendirilir.",
      "testingIntro": "Basit teslimattan yaşam döngüsü davranışına doğru test edin. Temel bir test alarm yönlendirmesini, geçersiz kılmayı, eylemleri veya alındıları kanıtlamaz.",
      "emptyGroupBody": "Etkin hedefi olmayan bir grup teslim edemez. RUBISE güvenli bir atlandı sonucu kaydeder ve bir yedek alıcı uydurmaz.",
      "historyIntro": "Bildirim Geçmişi, RUBISE'ın bir hedefi neden seçtiğini ve neyi doğrulayabildiğini açıklayan kısa saklamalı bir operasyon kaydıdır.",
      "deviceIdentityBody": "Uç nokta için tam olarak keşfedilen hedefi veya tanımlayıcıyı seçin. Kolay bir RUBISE adı yalnızca bir etikettir; teslimat kayıtlı hedef türünü ve aktarım tanımlayıcısını kullanır.",
      "severityBody": "Bilgi, Dikkat, Kritik ve Acil durum; sessiz, titreşim veya ses olarak çözümlenebilir. Açık Mesaj Düzenleyici geçersiz kılmaları önceliklidir.",
      "generalShortcutsBody": "İlgili ayarlara doğrudan geçmek için Genel kısayollarını kullanın. Sekmeler arasında geçmek, Bildirimler'in tuttuğu taslak değerleri korur.",
      "reminderRepeatBody": "Tekrar zamanlaması sonraki hatırlatmaları denetler. Bir üst sınır gönderimleri sınırlar; arayüzün belirttiği yerlerde sıfır, çözülene kadar devam edebilir.",
      "actionableIntro": "Eylemli bildirimler Devre dışı bırak veya RUBISE'ı aç gibi komutlar ekler. İstekler yine RUBISE yetkilendirmesinden ve durum denetimlerinden geçer.",
      "timerModeBody": "Yeni etkinlik gerekmediğinde yapılandırılmış aralıkta hatırlatın. Mesajın odağı alarmın ne kadar süredir tetiklenmiş olduğudur.",
      "actionSecurityWarning": "Eylemli bildirimleri uzaktan kumanda olarak değerlendirin. PIN korumasını, güvenilen cihazları ve gereken en az yetkili eylem kümesini tercih edin.",
      "languageTemplatesBody": "Her seferinde bir olayı ve dili düzenleyin. Cihaz dili işlenen kataloğu seçer ve eksik özel metin yedek zincirini izler.",
      "reminderEscalationBody": "Hatırlatmalar mevcut alıcıları bilgilendirir. Yükseltme, başka bir gecikmeden sonra ek alıcılara ulaşabilir veya bir otomasyon olayı tetikleyebilir.",
      "writingBody": "Yaşam döngüsü olgusuyla başlayın, ardından kaynak ve zamanlama. Hatırlatmalarda alarm süresi birincildir, sensör etkinliği destekleyici bağlamdır.",
      "historyReceiptsBody": "Kabul edildi, Home Assistant'ın hizmet çağrısını tamamladığı anlamına gelir. Companion tarafından doğrulandı, ilişkilendirilmiş bir uygulama olayının geldiği anlamına gelir. Hiçbiri bir insanın okuduğunu kanıtlamaz.",
      "platformBody": "Android ve iOS kanallar, değiştirme, alındılar ve eylemler bakımından farklıdır. RUBISE yönlendirmeyi tutarlı tutarken desteklenen güvenli alanları uygular.",
      "editorIntro": "Mesaj Düzenleyici, yönlendirme kurallarını değiştirmeden kayıtlı olay başlıklarını, gövdelerini, davranışı, alındı ilkesini ve eylemleri özelleştirir.",
      "earlyActivityBody": "Bir hatırlatma vadesi gelmeden önce etkinlik gözlemlenebilir. Motor, denetimsiz kopyalar göndermek yerine yapılandırılmış zamanlama kapısını bekler.",
      "editorReceiptBody": "Devral cihaz ilkesini kullanır. Alındı iste, desteklenen Companion Uygulamalarından ilişkilendirme olayları ister. İstenmedi beklemeyi önler.",
      "globalDisableWarning": "Bildirimleri devre dışı bırakmak uzaktan uyarı ve denetim yollarını kaldırabilir. Bu kuruluma güvenmeden önce yerel sirenleri ve panelleri bağımsız olarak doğrulayın.",
      "overrideWarning": "Ses veya ses düzeyi geçersiz kılma, bir telefonun olağan ses veya odak beklentilerini aşabilir. Bunu bilinçli acil yollar için ayırın ve her cihazı test edin.",
      "durableActionsBody": "Daha yeni bir bildirim veya görsel değiştirme eski bir PIN korumalı eylemi geçersiz kılmaz. Sonucu geçerli bir PIN ve geçerli durum belirler.",
      "volumeOverrideBody": "Platform geçersiz kılma veri yükleri, seçilen önem dereceleri için olağan telefon ses davranışını aşabilir. Destek işletim sistemine ve uygulama sürümüne göre değişir.",
      "securityIntro": "Bildirimler ev durumunu açığa çıkarabilir ve uzaktan denetim sağlayabilir. Alıcılara, eylemlere, önizlemelere ve acil geçersiz kılmalara en az yetki ilkesini uygulayın.",
      "historyPrivacyBody": "Önizleme depolaması varsayılan olarak kapalıdır. PIN'ler, eylem belirteçleri, kimlik bilgileri, etiket kimlikleri, koordinatlar, hizmet gizli bilgileri ve ham veri yükleri asla saklanmamalıdır.",
      "deliveryOrderBody": "RUBISE önce açık bir Mesaj Düzenleyici geçersiz kılmasını, ardından olay ve alarm akışı ilkesini, sonra önem derecesi davranışını ve son olarak cihaz varsayılanını çözümler.",
      "remindersIntro": "Hâlâ tetiklenmiş hatırlatmalar, bir alarmın Tetiklendi durumunda kaldığını bildirir. İlk Alarm Tetiklendi bildiriminden ve yalnızca sensör uyarılarından ayrıdır.",
      "ruleTargetsBody": "Yalnızca olaya ihtiyacı olan alıcıları seçin. Doğrudan cihazlar ve gruplar aynı uç noktaya çözümlenebilir; yönlendirme olay ve hedef başına yineleme koruması uygular.",
      "groupResolutionBody": "Gönderim sırasında bir grup etkin cihazlara genişler. Her hedef, grup rotasını korurken kendi dilini, davranışını, hizmet çağrısını ve Geçmiş kaydını alır.",
      "defaultModeBody": "Alarm tetikleme olayları ve daha belirli bir davranışı olmayan olaylar cihaz varsayılanını kullanır. Önem derecesi etiketleri diğer olayları sınıflandırır ve alarm akışı varsayılanının yerini almaz.",
      "currentRegistryBody": "Çalışan sistem {{count}} kayıtlı bildirim olay tanımı bildiriyor. Teknik kimlikler otomasyon ve sorun giderme için gösterilir; normal mesajlar çevrilmiş etiketleri kullanır.",
      "currentRegistryBody_one": "Çalışan sistem {{count}} kayıtlı bildirim olay tanımı bildiriyor. Teknik kimlikler otomasyon ve sorun giderme için gösterilir; normal mesajlar çevrilmiş etiketleri kullanır.",
      "receiptBody": "Home Assistant'ın kabul etmesi yalnızca notify çağrısının tamamlandığını kanıtlar. Desteklenen Companion Uygulamaları daha sonra alındı veya temizlendi olayları yayınlayabilir. Bunlar uygulama sinyalleridir, bir kişinin mesajı okuduğunun kanıtı değildir.",
      "devicesIntro": "Bildirim cihazı, türlenmiş bir Home Assistant aktarımının desteklediği bir RUBISE hedefidir. Dilini, varsayılan davranışını, önem derecesi davranışını, alındı ilkesini, platform üst verilerini ve yeteneklerini kolay etiketinden bağımsız olarak saklar.",
      "entryTriggeredBoundary": "Giriş gecikmesi yalnızca tetikleme öncesi bir uyarıdır. Alarm Tetiklendi durumuna geçerse RUBISE Alarm Tetiklendi'yi bağımsız olarak oluşturur ve yönlendirir. Giriş Gecikmesi onu asla bastırmamalı veya yerine geçmemelidir.",
      "generalEnableBody": "Genel anahtar RUBISE bildirim gönderimini denetler. Kapatmak normal gönderimleri duraklatır ancak alarm durumunu, olayları, kuralları, cihaz kayıtlarını veya başka yerde oluşturulan Home Assistant bildirimlerini değiştirmez.",
      "overviewIntro": "RUBISE yapılandırılmış bir olay oluşturur, kuralları ve hedefleri çözümler, doğru dili ve şablonu oluşturur, teslimat davranışını uygular, Home Assistant'tan her notify hizmetini çağırmasını ister ve çözümlenen cihaz başına bir teslimat sonucu kaydeder.",
      "pipelineDiagram": "RUBISE olayı\n  -> olay yapılandırması ve yönlendirme kuralları\n  -> grup ve cihaz çözümleme\n  -> dil ve mesaj şablonu\n  -> önem derecesi ve teslimat davranışı\n  -> Home Assistant notify hizmeti\n  -> isteğe bağlı Companion alındısı\n  -> Bildirim Geçmişi",
      "sharedEngineBody": "Alarm yaşam döngüsü, SOS, Sensör Uyarıları, hatırlatmalar, yükseltme, geçici erişim, telefon ayrılışı, sistem mesajları ve test gönderimleri aynı cihaz, grup, davranış, dil ve geçmiş modelini kullanır. Bir geçmiş yazma hatası asla bir alarm veya SOS bildirimini engellememelidir.",
      "mobileAppTransportTitle": "Mobil Uygulama",
      "html5TransportTitle": "Tarayıcı Push (HTML5)",
      "notifyEntityTransportTitle": "Notify varlığı",
      "legacyTransportTitle": "Eski notify hizmeti",
      "eventOutputTransportTitle": "Olay Çıkışı",
      "transportDiscoveryTitle": "Keşif ve sahiplik",
      "transportReceiptTitle": "Kabul ve alındı sınırları",
      "legacyTransportBody": "Bir notify varlığı sunmayan entegrasyonlar için açıkça yapılandırılmış bir notify hizmetini çağırır. Bu uyumluluğu korur, ancak hizmete özgü seçenekler taşınabilir yetenekler olarak değerlendirilmez.",
      "transportsIntro": "RUBISE birkaç Home Assistant bildirim aktarımını tek bir yönlendirme modeline normalleştirir. Hedef türü hangi teslimat özelliklerinin kullanılabileceğini belirler; desteklenmeyen özellikler tahmin edilmek yerine atlanır.",
      "capabilityNegotiationTitle": "Yeteneğe duyarlı teslimat",
      "mobileAppTransportBody": "Bir Companion App kaydına ait notify.mobile_app_* hizmetini çağırır. En zengin hedef türüdür ve eylemli düğmeleri, Android veya iOS teslimat seçeneklerini, değiştirme davranışını ve Companion alındı olaylarını destekleyebilir.",
      "transportDiscoveryBody": "Keşif, varsa Home Assistant kayıt ve hizmet üst verilerini kullanır. Belirsiz adayları elle inceleyin; RUBISE sahipliği bulanık ad eşleştirmesiyle atamamalı veya bir hedefi sessizce başka bir ev cihazına yönlendirmemelidir.",
      "notifyEntityTransportBody": "Home Assistant'ın desteklenen notify eylemi üzerinden keşfedilen bir notify.* varlığını çağırır. Yetenekler varlığın sahibi entegrasyona bağlıdır, bu yüzden daha zengin destek bildirilmedikçe RUBISE taşınabilir başlık ve mesaj zarfını gönderir.",
      "html5TransportBody": "Kayıtlı tarayıcılar için Home Assistant HTML5 push kullanır. Tarayıcı izinleri, arka plan kısıtlamaları ve abonelik sağlığı teslimatı etkiler. Bir kaydın süresi dolarsa o tarayıcıyı yeniden kaydedin, HTML5 Push Bildirimleri'ni yeniden yükleyin, yeniden denetleyin ve yeni biri göründüğünde kayıtlı uç noktayı değiştirin. RUBISE kararlı hedefi ve rotalarını korur. Yalnızca mobil eylemler, platform kanalları ve Companion alındı onayı varsayılmaz.",
      "capabilityNegotiationBody": "Eylemler, alındı istekleri, ses geçersiz kılmaları, platform veri yükleri ve değiştirme üst verileri yalnızca hedef destek bildirdiğinde uygulanır. Dil, şablonlar, gruplar, kurallar ve Geçmiş her hedef türü için ortak kalır.",
      "eventOutputTransportBody": "Sınırlı, sürümlü bir bildirim zarfıyla bir Home Assistant olayı tetikler. Otomasyonlar ve uyumluluk köprüleri içindir; cihaz teslimatının kanıtı değildir. Doğrudan ve paylaşılan olay modları ile standart veya asgari ön ayarlar yönlendirmeyi ve ayrıntıyı denetler.",
      "eventOutputPrivacyHelp": "Olay Çıkışları, işlenmiş bildirimi ve alarm bağlamını otomasyonlara sunabilir. Mümkün olduğunda asgari çıkış kullanın, şema sürümünü doğrulayın ve yalnızca gerekli alanları iletin. RUBISE kanonik zarfa PIN'leri, eylem belirteçlerini, kimlik bilgisi gizli bilgilerini veya ham konum koordinatlarını asla dahil etmez.",
      "transportReceiptBody": "Kabul edildi, Home Assistant'ın hizmet veya eylem çağrısını tamamladığı anlamına gelir. Desteklenen Companion hedefleri daha sonra bir uygulama alındısını doğrulayabilir ve desteklenen HTML5 tarayıcıları alındı, tıklandı veya kapatıldı geri çağrıları yayınlayabilir. Diğer notify varlıklarının, eski hizmetlerin ve Olay Çıkışlarının karşılaştırılabilir bir cihaz tarafı alındısı olmayabilir, bu yüzden Geçmiş bunlara teslim edildi veya okundu dememelidir."
    },
    "context": {
      "open": "{{section}} yardımını aç",
      "description": "Bu bölüm için yönlendirmeye mi ihtiyacınız var? Bildirimler'den ayrılmadan ilgili konuyu açın."
    },
    "tests": {
      "group": {
        "title": "Grup genişletme",
        "description": "Çözümlenen her cihaz için bir geçmiş sonucu olduğunu doğrulayın."
      },
      "severity": {
        "title": "Önem derecesi davranışı",
        "description": "Bilgi, Dikkat, Kritik ve Acil durum eşlemelerini test edin."
      },
      "editor": {
        "title": "Şablon yedeği",
        "description": "Dilleri, uzun etiketleri, eksik bağlamı ve davranış geçersiz kılmalarını test edin."
      },
      "actionable": {
        "title": "Eylem yetkilendirmesi",
        "description": "Geçerli ve geçersiz PIN'leri, durum reddini, kalıcı eski eylemleri ve olay denetimini test edin."
      },
      "basic": {
        "title": "Temel cihaz teslimatı",
        "description": "Yapılandırılmış her cihaza bir normal test gönderin."
      },
      "reminder": {
        "title": "Hâlâ tetiklenmiş hatırlatma",
        "description": "Zamanlamayı, etkinliğe bağlı kapıyı, alarma odaklı ifadeyi ve durma davranışını doğrulayın."
      },
      "override": {
        "title": "Ses ve ses düzeyi geçersiz kılma",
        "description": "Acil olayları gerçek telefonda odak ve ses ayarlarıyla doğrulayın."
      },
      "escalation": {
        "title": "Yükseltme gecikmesi ve tekrarlar",
        "description": "Ek hedefleri, olay tetiklemeyi, aralığı ve en fazla sayıyı doğrulayın."
      },
      "lifecycle": {
        "title": "Giriş Gecikmesinden Alarm Tetiklendi'ye",
        "description": "Giriş gecikmesinin dolmasına izin verin ve ayrı bir Alarm Tetiklendi bildirimini ve geçmiş kaydını doğrulayın."
      },
      "receipt": {
        "title": "Alındı ilişkilendirme",
        "description": "Desteklenen alındı veya temizlendi olaylarının doğru satırla eşleştiğini doğrulayın; eksik alındılar bilinmiyor olarak kalır."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Hiçbir şey gönderilmedi",
        "description": "Genel anahtarı, olay kuralını, cihazı, notify hizmetini, grup üyeliğini ve atlanan geçmişi kontrol edin."
      },
      "actionRejected": {
        "title": "Bir eylem reddedildi",
        "description": "PIN yetkilendirmesini, kilitlemeyi, geçerli durumu, izinleri ve PIN'siz kapsamı kontrol edin."
      },
      "noSound": {
        "title": "Telefon sessiz kaldı",
        "description": "Çözümlenen davranışı, önem derecesi eşlemesini, kanalı, odak modunu, ses düzeyini ve platform kısıtlamalarını kontrol edin."
      },
      "olderAction": {
        "title": "Eski bir eylem hâlâ çalışıyor",
        "description": "Bu, kalıcı PIN korumalı eylemler için beklenen bir durumdur; sonucu geçerli PIN ve geçerli durum belirler."
      },
      "overrideMissing": {
        "title": "Ses düzeyi geçersiz kılma uygulanmadı",
        "description": "Seçilen önem derecesini, etkin Ses davranışını, platform desteğini ve geçmiş ayrıntılarını doğrulayın."
      },
      "editorOverride": {
        "title": "Mesaj Düzenleyici davranışı farklı",
        "description": "Açık bir olay geçersiz kılması cihaz varsayılanlarının önüne geçer. Normal çözümlemeyi geri yüklemek için Devral'ı seçin."
      },
      "partialGroup": {
        "title": "Bir grubun yalnızca bir kısmı aldı",
        "description": "Gruba göre filtreleyin ve her cihazı devre dışı, atlanmış, başarısız veya desteklenmeyen sonuçlar açısından karşılaştırın."
      },
      "actionsMissing": {
        "title": "Bildirim eylemleri eksik",
        "description": "Olayın ve cihazın eylemleri desteklediğini ve gönderimin eylemli bir yol kullandığını doğrulayın."
      },
      "receiptMissing": {
        "title": "Companion alındısı görünmedi",
        "description": "Destek değişir. Alındının istendiğini doğrulayın ve eşleşmeyen tanılamayı inceleyin. Yokluk, başarısızlığın kanıtı değil, bilinmeyen anlamındadır."
      },
      "triggerMissing": {
        "title": "Giriş Gecikmesi geldi ama Alarm Tetiklendi gelmedi",
        "description": "Alarmın Tetiklendi durumuna ulaştığını ve Alarm Tetiklendi'nin etkin ve yönlendirilmiş olduğunu doğrulayın. Giriş Gecikmesi asla bunun yerine geçmez."
      },
      "acceptedNotReceived": {
        "title": "Geçmiş Kabul edildi diyor ama telefon göstermedi",
        "description": "Kabul edildi yalnızca Home Assistant'ın çağrıyı kabul ettiği anlamına gelir. Ağı, uygulama kaydını, işletim sistemi kısıtlamalarını, kanalları ve izinleri kontrol edin."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Temel bir test gönder",
        "description": "Home Assistant'ın hizmet çağrısını kabul ettiğini ve amaçlanan uç noktanın onu aldığını doğrulayın."
      },
      "rules": {
        "title": "Olay kuralları ata",
        "description": "Kayıtlı olaylar için alıcıları ve önem derecesini seçin."
      },
      "editor": {
        "title": "Mesajları özelleştir",
        "description": "Çevirileri, yer tutucuları, davranışı, alındı ilkesini ve eylemleri önizleyin."
      },
      "reminders": {
        "title": "Hatırlatmaları yapılandır",
        "description": "Yalnızca zamanlayıcıyı veya etkinliğe bağlı modu, tekrar zamanlamasını ve sınırları seçin."
      },
      "configureDevice": {
        "title": "Her cihazı yapılandır",
        "description": "Dili, varsayılan modu, önem derecesi davranışını, alındı ilkesini ve gerekli platform geçersiz kılmalarını ayarlayın."
      },
      "groups": {
        "title": "Alıcı grupları oluştur",
        "description": "Yeniden kullanılabilir gruplar oluşturun ve her üyenin etkin olduğunu doğrulayın."
      },
      "actionable": {
        "title": "Gerekli eylemleri etkinleştir",
        "description": "PIN korumalı eylemleri tercih edin ve başarının yanı sıra reddi de test edin."
      },
      "escalation": {
        "title": "Yükseltmeyi dikkatle ekle",
        "description": "Gecikmeli ek hedefleri, isteğe bağlı olayları ve sınırlı tekrarları seçin."
      },
      "history": {
        "title": "Bildirim Geçmişi'ni doğrula",
        "description": "Cihaz başına denemeleri, rotaları, kabulü, alındıları, hataları ve atlamaları kontrol edin."
      },
      "enable": {
        "title": "Bildirim teslimatını etkinleştir",
        "description": "Bildirimler'i açın ve Home Assistant notify hizmetlerinin kullanılabilir olduğunu doğrulayın."
      },
      "discover": {
        "description": "Her amaçlanan notify hizmetini kaydedin ve ona açık bir ad verin.",
        "title": "Cihazları keşfet veya ekle"
      }
    },
    "title": "Bildirimler yardımı",
    "tableOfContents": "Bildirim yardım konuları",
    "copyAria": "Örneği panoya kopyala",
    "unavailable": "Bildirim yardımı geçici olarak kullanılamıyor.",
    "deliveryUnaffected": "Bildirim yapılandırması ve teslimatı kullanılabilir durumda.",
    "security": {
      "coordinates": "Bildirimler ve geçmişleri GPS koordinatlarını veya izleyici veri yüklerini saklamamalıdır.",
      "receipts": "Companion alındıları, ilişkilendirilmiş bir uygulama olayını doğrular; bir kişinin mesajı okuduğunu veya anladığını değil.",
      "tokens": "Eylem imzaları, webhook URL'leri, hizmet kimlik bilgileri ve ham veri yükleri kullanıcıya dönük geçmişten ve yardım üst verilerinden hariç tutulur.",
      "sharedDevices": "Mesajlar ev ve güvenlik bilgilerini ifşa edebileceğinden paylaşılan tabletleri, grupları, yükseltme hedeflerini ve önizlemeleri gözden geçirin.",
      "pin": "PIN'ler yalnızca güvenli alarm veya olay akışlarıyla doğrulanır ve asla şablonlara, önizlemelere, geçmişe veya tanılamaya girmemelidir."
    },
    "readOnly": "Bu kılavuz salt okunurdur. Açmak ayarları kaydetmez, taslakları atmaz veya bildirim göndermez.",
    "metadataUnavailable": "Canlı bildirim kaydı yüklenemedi. Kurulum kılavuzu kullanılabilir kalır, ancak teknik listeler eksik olabilir.",
    "introduction": "RUBISE bildirimlerini yönlendirmeden cihaz alındısına kadar kurun, test edin ve sorunlarını giderin. Bu kılavuz geçerli bildirim motorunu izler."
  },
  "credentialManager": {
    "title": "Kimlik Bilgisi Yöneticisi",
    "tabs": {
      "credentials": "Kimlik bilgileri",
      "help": "Yardım",
      "readers": "Okuyucular"
    },
    "actions": {
      "activity": "Etkinlik",
      "test": "Test",
      "add": "Kimlik bilgisi ekle",
      "close": "Kapat",
      "next": "Sonraki",
      "previous": "Önceki",
      "addOverride": "Geçersiz kılma ekle",
      "removeSource": "Kaynağı kaldır",
      "applyFilters": "Filtreleri uygula",
      "runSafeTest": "Güvenli test çalıştır",
      "removeOverride": "Geçersiz kılmayı kaldır",
      "enroll": "Kimlik bilgisi kaydet",
      "forgetReader": "Eski okuyucuyu unut",
      "configureBehavior": "Okuyucu davranışını yapılandır",
      "configureSource": "Kaynağı yapılandır veya kaldır",
      "clearAll": "Tümünü temizle",
      "cleanupNow": "Şimdi temizle",
      "deleteFiltered": "Filtrelenenleri sil",
      "enableReader": "Okuyucuyu etkinleştir",
      "disableReader": "Okuyucuyu devre dışı bırak",
      "restoreReader": "Okuyucuyu geri yükle",
      "configureDefault": "Varsayılanı yapılandır",
      "addTag": "Etiket veya parmak izi ekle"
    },
    "labels": {
      "active": "Etkin",
      "signed_out": "Oturumu kapalı",
      "disabled": "Devre dışı",
      "removed": "Kaldırıldı",
      "unavailable": "Kullanılamıyor",
      "event": "Olay",
      "result": "Sonuç",
      "allUsers": "Tüm kullanıcılar",
      "allCredentials": "Tüm kimlik bilgileri",
      "allReaders": "Tüm okuyucular",
      "chooseCredential": "Kimlik bilgisi seçin",
      "chooseReader": "Okuyucu seçin",
      "unknownReader": "Bilinmeyen okuyucu",
      "reader": "Okuyucu",
      "orphaned": "Sahipsiz",
      "replaced": "Değiştirildi",
      "credential": "Kimlik bilgisi",
      "unknownUser": "Bilinmeyen kullanıcı",
      "securityCapability": "Güvenlik yeteneği",
      "additionalVerification": "Ek doğrulama",
      "review": "İncele",
      "user": "Kullanıcı",
      "label": "Etiket"
    },
    "behavior": {
      "identifyOnly": "Yalnızca tanımla",
      "directAction": "Doğrudan eylem",
      "singleAction": "Tek eylem",
      "inheritReader": "Okuyucudan devral",
      "credentialOnly": "Yalnızca kimlik bilgisi",
      "authorizeNextAction": "Kimlik doğrulama",
      "credentialThenPin": "Kimlik bilgisi, ardından PIN",
      "stateAware": "Duruma duyarlı Kur / Devre dışı bırak"
    },
    "readers": {
      "overrides": "Kimlik bilgisi ve okuyucu geçersiz kılmaları",
      "sources": {
        "homeAssistant": "Home Assistant etiketleri",
        "esphome": "ESPHome okuyucuları",
        "mqtt": "MQTT okuyucuları",
        "rfBridge": "RF Bridge okuyucuları",
        "external": "Harici okuyucular",
        "companion": "Home Assistant / Companion okuyucuları"
      },
      "safeFallback": "Güvenli sistem yedeği",
      "inactiveGroup": "Kullanılamayan, kaldırılmış ve sahipsiz",
      "safeFallbackHelp": "Yalnızca ne kimlik bilgisi ve okuyucu geçersiz kılması ne de okuyucu varsayılanı bir davranış seçtiğinde kullanılır.",
      "overridesHelp": "Bunları yalnızca bir kimlik bilgisinin tek bir okuyucuda farklı davranması gerektiğinde kullanın. Çift geçersiz kılmalar kimlik bilgisi varsayılanından önceliklidir; sahipsiz geçersiz kılmalar görünür kalır ama yetki veremez.",
      "retiredHelp": "Bu okuyucu denetim ve sahipsiz ilke görünürlüğü için saklanır. Tanıyamaz, yetkilendiremez, kaydedemez veya eylem yürütemez.",
      "pairHelp": "Bu istisna yalnızca yukarıda adı geçen kimlik bilgisi ve okuyucu için geçerlidir. Kimlik bilgisi varsayılanına dönmek için kaldırın.",
      "openEsphomeManager": "ESPHome Manager'ı aç",
      "labels": {
        "growStatus": "Grow modülü",
        "desiredMethod": "İstenen yöntem",
        "expectedFirmware": "Beklenen bellenim",
        "observedFirmware": "Gözlemlenen bellenim"
      },
      "readiness": {
        "ready": "Kayda hazır",
        "notReady": "Kayda hazır değil"
      },
      "chooseExactBinding": "Tam bir Okuyucu Bağlaması seçin",
      "availableUnlinked": "Kullanılabilir / Bağlı Olmayan ESPHome Okuyucuları",
      "physicalManagedByEsphome": "ESPHome Manager tarafından yönetilen fiziksel okuyucu",
      "exactBindingRequired": "Parmak izi kaydını başlatmadan önce doğrulanmış okuyucu kimliğine sahip geçerli bir Okuyucu Bağlaması seçin.",
      "availableUnlinkedHelp": "Geçerli bir Okuyucu Bağlamasına bağlı olmayan, yaşam döngüsü onarımı gereken veya çevrimdışı olan yönetilen ESPHome okuyucularını inceleyin.",
      "physicalManagedByEsphomeHelp": "Bellenim, modül güvenliği, kurtarma, değiştirme ve donanım tanılaması ESPHome Manager'da denetlenir. Kimlik Bilgisi Yöneticisi yalnızca mantıksal bağlamaları ve kaydı yönetir.",
      "templatePolicy": "Mevcut şablonlar",
      "chooseAdoptUser": "Bu parmak izinin sahibi olan kullanıcıyı seçin",
      "templatePolicyAdoptConfirm": "Eşleşen şablonu devral",
      "templatePolicyFresh": "Sonraki boş yuvaya kaydet",
      "templatePolicyErase": "Şablonları sil ve yeniden kaydet",
      "templatePolicyAdopt": "Mevcut şablonları koru ve devral (canlı eşleşme)",
      "templatePolicyAdoptMatched": "{{slot}}. yuva eşleşti. Kullanıcıyı ve etiketi seçin. Yalnızca yuva numarası sahiplik atamaz.",
      "templatePolicyHelp": "Canlı eşleşmeyi yalnızca eşleşen yuva gösterildikten sonra devralın; yuva numaraları asla sahiplik atamaz. Silme, kullanıcılara zaten atanmış parmak izleri dahil modüldeki her şablonu siler.",
      "templateInventory": "Fiziksel modül envanteri: {{capacity}} yuvanın {{occupied}} tanesi dolu.",
      "policySummary": "Davranış: {{behavior}} · Doğrulama: {{verification}} · Azami yetki: {{capability}}"
    },
    "test": {
      "ready": "Hazır",
      "needsAttention": "Dikkat gerekiyor",
      "testing": "Test ediliyor…",
      "title": "Etiketleri ve parmak izlerini test et",
      "help": "Bu test, tanıma hazırlığını ve geçerli ilkeyi çözümler. Hiçbir kimlik bilgisini kaydetmez ve alarmı çalıştırmaz.",
      "scanHelp": "Tanınıp tanınmadığını görmek için bir etiket veya parmak okutun. Test sırasında bu okuyucudaki okutmalar yalnızca burada bir sonuç gösterir. Alarmı kontrol etmez. Diğer okuyucular her zamanki gibi çalışır.",
      "start": "Testi başlat",
      "stop": "Testi durdur",
      "waiting": "Okutma bekleniyor. Kalan süre: {{time}}",
      "ended": "Test sona erdi.",
      "endedArmed": "Alarm artık devre dışı olmadığı için test sona erdi. Okutmalar yeniden normal çalışıyor.",
      "withoutScan": "Okutmadan denetle",
      "recognized": "Tanındı",
      "notRecognized": "Tanınmadı",
      "refused": "Tanındı ama reddedildi",
      "outcome": "Normal kullanımda: {{result}}",
      "failed": "Okutma testi başlatılamadı veya güncellenemedi.",
      "reasons": {
        "credentialDisabled": "Bu kimlik bilgisi kapalı.",
        "userDisabled": "Bu kişinin hesabı kapalı.",
        "access": "Bu kişinin erişimi şu anda geçerli değil.",
        "credentialKind": "Bu okuyucu bu tür kimlik bilgisini kabul etmiyor.",
        "role": "Bu kişinin rolüne bu okuyucuda izin verilmiyor.",
        "credentialReader": "Bu kimlik bilgisine bu okuyucuda izin verilmiyor.",
        "reader": "Bu okuyucu kapalı veya yeterince güvenilir değil.",
        "action": "Bu eyleme izin verilmiyor veya eylem ayarlanmamış.",
        "tagContent": "Etiketin içeriği değişmiş veya denetlenemiyor.",
        "fingerprintModule": "Parmak izi modülü bu okutmayı doğrulayamadı.",
        "tagReader": "Bu etiket bu okuyucu için ayarlanmamış.",
        "tagLimits": "Etiket şu anda kullanılamaz. Tarifler'de günlerini, saatlerini ve son gününü kontrol edin."
      }
    },
    "help": {
      "policy": "İlke",
      "troubleshooting": "Sorun giderme",
      "present": "Okut",
      "security": "Güvenlik",
      "ownership": "Sahiplik",
      "flow": "Nasıl çalışır",
      "applyPolicy": "İlkeyi uygula",
      "flowTitle": "Kimlik bilgisi akışı",
      "topics": "Kimlik Bilgisi Yöneticisi yardım konuları",
      "presentHelp": "Bir okuyucu bir kimlik bilgisi takma adı bildirir.",
      "verifyHelp": "RUBISE kullanıcısını çözümler ve erişimi denetler.",
      "applyPolicyHelp": "Geçersiz kılma, okuyucu varsayılanı, ardından güvenli yedek.",
      "troubleshootingHelp": "Kurmadan veya devre dışı bırakmadan tanımayı ve geçerli ilkeyi doğrulamak için Test'i kullanın. ESPHome ve MQTT aktarımını kendi panellerinden yapılandırın. Kaldırılan okuyucular açıkça unutulana kadar denetim için görünür kalır.",
      "verify": "Doğrula"
    },
    "activity": {
      "loading": "Yükleniyor…",
      "title": "Kimlik bilgisi etkinliği",
      "records": "{{count}} kayıt · sayfa {{page}} / {{pages}}",
      "records_one": "{{count}} kayıt · sayfa {{page}} / {{pages}}",
      "cleanupHelp": "Temizleme eylemleri yönetici PIN'i ve Yapılandırma Kilidi yetkilendirmesi gerektirir. Filtrelenenleri sil en az bir etkin filtre gerektirir.",
      "entry": "Kimlik bilgisi etkinliği",
      "actions": {
        "credential_authenticated": "Kimlik bilgisi kabul edildi",
        "credential_denied": "Kimlik bilgisi reddedildi",
        "credential_identity_denied": "Kimlik bilgisi reddedildi",
        "credential_identity_seen": "Kimlik bilgisi tanındı",
        "credential_identity_missing": "Bilinmeyen kimlik bilgisi",
        "credential_identity_unknown_reader": "Bilinmeyen okuyucudan tarama",
        "credential_identity_created": "Kimlik bilgisi oluşturuldu",
        "credential_identity_deleted": "Kimlik bilgisi silindi",
        "credential_alias_added": "Takma ad eklendi",
        "credential_alias_deleted": "Takma ad silindi",
        "credential_alias_revoked": "Takma ad iptal edildi",
        "credential_removed": "Kimlik bilgisi kaldırıldı",
        "credential_authorization_defaults_changed": "Yetkilendirme varsayılanları değişti",
        "credential_enrollment_started": "Kayıt başladı",
        "credential_enrollment_scan_captured": "Kayıt taraması yakalandı",
        "credential_enrollment_verified": "Kayıt doğrulandı",
        "credential_enrollment_completed": "Kayıt tamamlandı",
        "credential_enrollment_cancelled": "Kayıt iptal edildi",
        "credential_enrollment_failed": "Kayıt başarısız oldu",
        "credential_enrollment_confirmation_failed": "Kayıt onayı başarısız oldu",
        "credential_enrollment_duplicate": "Kimlik bilgisi zaten kayıtlı",
        "credential_enrollment_mismatch": "Kayıt taramaları eşleşmedi",
        "credential_enrollment_wrong_device": "Yanlış okuyucudan tarama",
        "credential_enrollment_inventory_rejected": "Okuyucu envanteri reddedildi",
        "credential_enrollment_event_ignored": "Kayıt olayı yok sayıldı",
        "credential_enrollment_changed": "Kayıt değişti",
        "credential_enrollment_update": "Kayıt güncellendi",
        "credential_session_started": "Yetkilendirme başladı",
        "credential_session_consumed": "Yetkilendirme kullanıldı",
        "credential_session_denied": "Yetkilendirme reddedildi",
        "credential_session_expired": "Yetkilendirmenin süresi doldu",
        "credential_session_invalidated": "Yetkilendirme iptal edildi",
        "credential_session_absent": "Etkin yetkilendirme yok",
        "credential_issuance_prepared": "Kimlik bilgisi verilmesi hazırlandı",
        "credential_issuance_cancelled": "Kimlik bilgisi verilmesi iptal edildi",
        "credential_issued": "Kimlik bilgisi verildi",
        "fingerprint_backend_mapping_removed": "Parmak izi eşlemesi kaldırıldı",
        "fingerprint_delete_requested": "Parmak izi silme istendi",
        "credential_scan_test_started": "Okutma testi başladı",
        "credential_scan_test_ended": "Okutma testi sona erdi",
        "tag_run": "Etiket kullanıldı"
      },
      "results": {
        "success": "Başarılı",
        "failure": "Başarısız",
        "denied": "Reddedildi",
        "accepted": "Kabul edildi",
        "failed": "Başarısız",
        "info": "Bilgi",
        "pending": "Beklemede",
        "cancelled": "İptal edildi"
      }
    },
    "add": {
      "failed": "Kimlik bilgisi oluşturulamadı.",
      "help": "Önce mantıksal kimlik bilgisini oluşturun. Bir okuyucu takma adı kaydedene veya bağlayana kadar etkin olmaz."
    },
    "discovery": {
      "notAdded": "Eklenmedi",
      "added": "Eklendi",
      "add": "Devre dışı ekle",
      "deviceId": "Home Assistant cihaz kimliği",
      "title": "Okuyucuları bul",
      "scanning": "Okuyucular bulunuyor…",
      "scan": "Olası okuyucuları bul",
      "showAll": "Tüm HA cihazlarını göster",
      "unknownIntegration": "Bilinmeyen entegrasyon",
      "manual": "Gelişmiş: Home Assistant cihaz kimliğiyle ekle",
      "help": "tag_scanned olayları yayan Home Assistant cihazlarını ve yönetilen ESPHome okuyucularını bulun. Yeni okuyucular devre dışı ve Yalnızca tanımla olarak başlar. Bir Home Assistant okuyucusu, ilk taraması geldiğinde de güvenle öğrenilebilir.",
      "working": "Çalışıyor…",
      "actions": {
        "enable": "Okuyucuyu etkinleştir",
        "restore": "Okuyucuyu geri yükle",
        "open": "Okuyucuyu aç",
        "diagnose": "Okuyucuyu teşhis et",
        "add_to_reader_bindings": "Okuyucu Bağlamalarına ekle",
        "forget_and_add": "Bastırmayı unut ve ekle",
        "retire_and_add": "Eski bağlamayı emekliye ayır ve ekle"
      },
      "states": {
        "not_registered": "Kayıtlı değil",
        "active_current": "Geçerli bağlama",
        "offline": "Okuyucu çevrimdışı",
        "stale_incarnation": "Eski okuyucu örneği",
        "suppressed": "Yeniden keşif bastırıldı",
        "disabled_current": "Geçerli bağlama devre dışı",
        "excluded_current": "Geçerli bağlama hariç tutuldu"
      },
      "actionFailed": "Okuyucu yaşam döngüsü eylemi tamamlanamadı.",
      "noEsphomeReaders": "Kullanılabilir veya bağlı olmayan ESPHome kimlik bilgisi okuyucusu bulunamadı."
    },
    "defaults": {
      "title": "Kimlik bilgisi varsayılanları",
      "help": "Her kimlik bilgisinin uyumlu her okuyucuda normalde ne yapacağını seçin. Belirli bir kimlik bilgisi ve okuyucu geçersiz kılması yine de önceliklidir."
    },
    "scope": {
      "manualCompatibility": "Gelişmiş: eski veya harici denetim kimlikleri",
      "selectedHelp": "Yetkiyi yalnızca işaretli RUBISE veya Home Assistant denetimleri kullanabilir.",
      "anyHelp": "Desteklenen herhangi bir etkileşimli RUBISE veya Home Assistant alarm denetimi kullanabilir. Arka plan otomasyonları ve yönetim işlemleri hariç tutulmaya devam eder.",
      "linkedHelp": "Yetkiyi yalnızca bu okuyucuya fiziksel veya mantıksal olarak bağlı denetimler kullanabilir. Ayrılmış bir yönetilen okuyucu RUBISE'ın yerleşik etkileşimli alarm denetimlerine bağlanır; yönetilen bir alarm paneli kendisine bağlanır. Diğer bağlı olmayan okuyucular için Seçilen denetimler'i kullanın."
    },
    "policy": {
      "inheritHelp": "Öncelik zincirindeki sonraki yapılandırılmış ilkeyi kullanın.",
      "identifyHelp": "Kimlik bilgisini kimin okuttuğunu kaydedin, ancak alarmı yetkilendirmeyin veya çalıştırmayın.",
      "authenticateHelp": "Sonraki uygun etkileşimli alarm eylemi için kısa, tek kullanımlık bir yetkilendirme oluşturun.",
      "directHelp": "Tüm erişim ve okuyucu denetimleri geçtikten sonra yapılandırılmış alarm eylemini hemen isteyin."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Bu bellenim korumalı bir yeniden yazma iş akışı kullanır. Bağlı ESPHome Oluşturucu tanımını açın, belirtilen yazma aşamasını tamamlayın, ardından okuyucu yeniden bağlandığında buraya dönün.",
      "shortStates": {
        "offline": "Çevrimdışı",
        "action_registration_pending": "Eylemler bekliyor",
        "component_failed": "Bileşen başarısız",
        "firmware_manifest_unavailable": "Bildirim eksik",
        "firmware_mismatch": "Bellenim uyuşmazlığı",
        "native_stage2_required": "2. aşama gerekli",
        "native_stage2_ready": "Yerel korumalı",
        "protected_verified": "Korumalı",
        "unprotected": "Korumasız",
        "provisioning_required": "Kurulum gerekli",
        "recovery_required": "Kurtarma gerekli",
        "inventory_mismatch": "Envanter uyuşmazlığı",
        "replacement_suspected": "Değiştirilmiş olabilir",
        "provisioning": "Hazırlanıyor",
        "verification_unavailable": "Doğrulama kullanılamıyor",
        "disabling": "Devre dışı bırakılıyor",
        "revision_stale": "Kurtar'ı yeniden dene",
        "preview_required": "Kurtar'ı yeniden aç",
        "service_rejected": "Eylem reddedildi"
      },
      "actions": {
        "recover": "Kurtar",
        "verify": "Şimdi doğrula",
        "provision": "Okuyucuyu kur",
        "replace": "Modülü değiştir",
        "disable": "Korumayı devre dışı bırak",
        "refreshStatus": "Bellenim durumunu yenile",
        "setup_new": "Bu modülü kur",
        "verifyCredentials": "Kimlik bilgilerini doğrula",
        "restore_credentials": "Kimlik bilgilerini geri yükle",
        "enterCredentials": "Modül yetkilendirme kimlik bilgilerini girin",
        "useFactoryProfile": "Standart Grow fabrika profilini kullan",
        "recoverExisting": "Mevcut modülü kurtar",
        "reconnectExisting": "Mevcut modülü yeniden bağla",
        "delete_slot": "Yuvayı sil",
        "manageSlots": "Kayıtlı yuvaları yönet",
        "reviewSlots": "Kayıtlı parmak izlerini incele",
        "setup_with_templates": "Kur ve şablonları incele",
        "reconnect_existing": "Kayıtlı modülü yeniden bağla"
      },
      "working": "Çalışıyor…",
      "dialogTitles": {
        "provision": "Parmak izi modülünü güvenceye al",
        "verify": "Parmak izi modülünü doğrula",
        "replace": "Parmak izi modülünü değiştir",
        "recover": "Parmak izi okuyucuyu kur veya onar",
        "disable": "Parmak izi korumasını devre dışı bırak",
        "setup_new": "Modülü koru ve kur",
        "restore_credentials": "Doğrulanmış modül kimlik bilgilerini geri yükle",
        "restore_credentials_input": "Modül yetkilendirme kimlik bilgilerini girin",
        "slots": "Kayıtlı parmak izi yuvaları",
        "delete_slot": "Kayıtlı parmak izi yuvasını sil",
        "setup_with_templates": "Kur ve kayıtlı parmak izlerini incele",
        "reconnect_existing": "Kayıtlı parmak izi modülünü yeniden bağla"
      },
      "title": "Parmak izi modülü koruması",
      "failure": "Koruma denetimi başarısız oldu: {{reason}}",
      "states": {
        "offline": "Parmak izi okuyucu çevrimdışı.",
        "action_registration_pending": "Okuyucu çevrimiçi ama gerekli Home Assistant eylemleri hâlâ kaydediliyor. Kısa süre bekleyin, ardından bellenim durumunu yenileyin.",
        "component_failed": "Parmak izi modülü UART üzerinden yanıt vermedi. ESP32 TX'i modül RX'ine, ESP32 RX'i modül TX'ine bağlayın; ortak toprak ve 57.600 baud kullanın. UART sinyalleri 3,3 V mantık kullanır, ancak bu modül besleme gerilimi olmak zorunda değildir: modül V+ ucunu veri sayfasının gerektirdiği gerilime bağlayın (optik 300 yuvalı Grow modüllerinde genellikle 5 V). TX'i TX'e bağlamayın.",
        "firmware_manifest_unavailable": "Okuyucu uyumlu bir bellenim bildirimi yayınlamadı.",
        "firmware_mismatch": "Canlı bellenim yapılandırılmış parmak izi güvenlik yöntemiyle eşleşmiyor.",
        "native_stage2_required": "Yerel koruma 1. aşaması yüklü. Kayıt veya kimlik doğrulamadan önce 2. aşamayı yazın.",
        "native_stage2_ready": "Yerel iki yazmalı koruma 2. aşaması etkin.",
        "protected_verified": "Bu okuyucu, doğrulanmış fiziksel parmak izi modülüne bağlı.",
        "provisioning": "Modül güvenliği hazırlanıyor. Parmak izi yetkilendirmesi engelli kalır.",
        "unprotected": "Modül bağlaması devre dışı. Dolu yuvaları eşleşen başka bir modül kabul edilebilir.",
        "replacement_suspected": "Bağlı modül beklenen kimliği kanıtlamadı. Parmak izi yetkilendirmesi karantinaya alındı.",
        "recovery_required": "Yerel koruma sırrı kullanılamıyor veya yarıda kalan bir işlem yönetici kurtarması gerektiriyor. Grow modülleri geçerli bir mevcut parola olmadan yazılımla sıfırlanamaz; kasadaki hiçbir aday doğrulanmazsa belgelenmiş üretici kurtarmasını kullanın veya modülü değiştirin.",
        "inventory_mismatch": "Modül yuva envanteri beklenmedik şekilde değişti. Parmak izi erişimini geri yüklemeden önce modülü inceleyin.",
        "provisioning_required": "Koruma etkin ama parmak izlerinin eylemleri yetkilendirebilmesi için fiziksel modülün güvenceye alınması gerekir.",
        "verification_unavailable": "Son modül doğrulaması tamamlanamadı. Parmak izlerini kullanmadan önce Kurtar'ı kullanın.",
        "disabling": "Modül fabrika güvenlik değerlerine sıfırlanıyor. Değişiklik kalıcı olarak kaydedilene kadar parmak izi yetkilendirmesi engelli kalır.",
        "esphome_entry_unavailable": "Okuyucunun ESPHome entegrasyon girişi yüklü değil. Yeniden yükleyin ve düğümün yeniden bağlandığını doğrulayın.",
        "firmware_update_required": "Yüklü bellenim isteğe bağlı parmak izi durum isteğine yanıt veremiyor. Güncel bir RUBISE tanımıyla yeniden yazın.",
        "firmware_response_timeout": "RUBISE yeni bir bellenim bildirimi istedi ama okuyucu zamanında yanıt vermedi. HA eylem iznini, bağlantıyı ve oluşturulan durum eylemini denetleyin.",
        "ha_actions_disabled": "Home Assistant bu ESPHome cihazından gönderilen eylemleri engelliyor. Ayarlar > Cihazlar ve hizmetler > ESPHome'u açın, bu cihazın yapılandırmasını açın ve ‘Cihazın Home Assistant eylemleri gerçekleştirmesine izin ver’i etkinleştirin.",
        "ha_actions_unknown": "RUBISE, bu ESPHome cihazı için Home Assistant eylem iznini doğrulayamadı. ESPHome entegrasyon girişinin yönetilen cihazın sahibi olmaya devam ettiğini, yüklü olduğunu ve Home Assistant eylemlerine izin verdiğini doğrulayın.",
        "unknown": "Parmak izi hazırlığı doğrulanmadı. Okuyucuyu ESPHome Manager'da yenileyin veya teşhis edin.",
        "preview_required": "Bu onayın süresi doldu veya artık okuyucuyla eşleşmiyor. Eylemi geçerli okuyucu kartından yeniden başlatın.",
        "service_rejected": "Home Assistant parmak izi eylemi veri yükünü reddetti. RUBISE'ı yeniden yükleyin ve Kurtar'ı yeniden deneyin. Sürerse okuyucu YAML'ını yeniden yazın.",
        "revision_stale": "Bu onay açıldıktan sonra okuyucu yapılandırması değişti. Geçerli durumu inceleyin ve eylemi yeniden başlatın.",
        "verification_required": "Bellenim bağlı ama kasadaki modül kimlik bilgisi bu açılış oturumunda doğrulanmadı. Kurtar'ı kullanın."
      },
      "freshEnrollmentRequired": "Her parmak izi, yedek modülde yeniden kaydedilmelidir. Mevcut yuva numaralarına güvenilmez.",
      "previews": {
        "replace": "RUBISE yeni bir modül bağlama nesli oluşturur. Önceki tüm parmak izi kimlik bilgileri askıya alınır ve yeniden kayıt gerektirir.",
        "verify": "RUBISE geçerli modülün kimliğini doğrular ve kapasitesini, güvenlik düzeyini ve tam yuva envanterini korumalı kayıtla karşılaştırır.",
        "recover": "RUBISE önce geçerli sırrı, kalıcı kısmi aşama çiftlerini ve yarıda kalan işlemlerin bıraktığı karantinada olmayan yerel kurtarma girişlerini dener. Bu denetimler salt okunurdur; modül NVM'si yalnızca biri doğrulandıktan sonra değiştirilir. Son doğrulama başarılı olana kadar parmak izleri engelli kalır.",
        "provision": "RUBISE fiziksel olarak mevcut şablonları korur, özel bir modül parolası ve adresi belirler, yuva envanterini doğrular ve kimlik bilgilerini bu modüle bağlar.",
        "disable": "RUBISE geçerli modülün kimliğini doğrular, parolasını ve adresini fabrika varsayılanlarına sıfırlar ve ardından eski yalnızca yuva eşleştirmesine izin verir. Bu, değiştirme korumasını azaltır.",
        "restore_credentials_input": "Bilinen geçerli bir parola ve adres girin. RUBISE bir şey kaydetmeyi önermeden önce salt okunur kimlik doğrulama ve envanter doğrulaması yapar.",
        "setup_new": "Bu boş modül bilinen bir fabrika profiliyle doğrulandı. RUBISE yeni bir bağlama nesli oluşturup rastgele koruma kimlik bilgileri kurmadan önce onaylayın.",
        "restore_credentials": "Gönderilen yetkilendirme demeti geçerli açılış oturumunda doğrulandı. Şifreli kasa girişini geri yüklemeden veya boş bir modülü korumadan önce kısaltılmış sonucu onaylayın.",
        "delete_slot": "Silmeden önce bu bağlanmamış fiziksel şablonu inceleyin. Bağlı kimlik bilgileri Kimlik Bilgisi Yöneticisi'nde kaldırılmalıdır.",
        "slots": "RUBISE korumalı modülün kimliğini doğrular ve tam yuva envanterini okur. Bu, modülü değiştirmez.",
        "setup_with_templates": "İlk kez görülen bu modül bilinen bir fabrika profiliyle doğrulandı ve kayıtlı parmak izleri içeriyor. RUBISE şablonları silmeden onu korur, ardından kayıtlı parmak izi incelemesini açar.",
        "reconnect_existing": "Fabrika kimlik bilgileriyle doğrulanan modül envanteri bu kayıtlı okuyucuyla tam olarak eşleşiyor. RUBISE mevcut korumalı demeti geri yükler ve bağlamasını, nesli ile kimlik bilgisi atamalarını korur."
      },
      "refreshingStatus": "Bellenim durumu yenileniyor…",
      "statusReady": "Parmak izi okuyucu belleniminin ve Grow modülünün kayda hazır olduğu doğrulandı.",
      "credentials": {
        "address": "Geçerli modül adresi",
        "password": "Geçerli modül parolası",
        "addressHelp": "Tam olarak sekiz onaltılık rakam. Standart fabrika adresi: FFFFFFFF.",
        "passwordHelp": "Tam olarak sekiz onaltılık rakam. Bir kez doğrulanır ve tarayıcıya asla geri gönderilmez."
      },
      "appearsFactoryDefault": "Fabrika varsayılanı gibi görünüyor",
      "inventoryCount": "Doğrulanan şablon sayısı: {{count}}",
      "inventoryCount_one": "Doğrulanan şablon sayısı: {{count}}",
      "detection": {
        "unsupported": "Bu bellenim korumalı modül kurulumu yapamaz.",
        "factory_empty": "Fabrika varsayılanı gibi görünüyor ve boş. Korumalı kuruluma hazır.",
        "unreachable": "Modül, sınırlı salt okunur algılama yoklamalarına yanıt vermedi.",
        "known_protected": "Kasadaki mevcut yetkilendirme demeti bu modülü doğruluyor.",
        "ambiguous": "Modül tutarsız yanıt verdi. Güvenliği değiştirmeden önce tanılamayı inceleyin.",
        "credentials_required": "Modül iletişim kuruyor ama RUBISE'ın bilinen yetkilendirme demetlerinin hiçbiri onu doğrulamıyor.",
        "factory_with_templates": "Fabrika kimlik bilgileri doğrulanıyor ama şablonlar var. Değiştirme veya devralma incelemesi bekleniyor; kurulum engellendi.",
        "known_recoverable": "Aynı modül bağlaması için kalıcı bir yetkilendirme demeti onu doğruluyor. Kurtarma şablonlarını, yuvalarını, nesli ve kimlik bilgisi bağlamalarını korur."
      },
      "credentialResults": {
        "restore_known_binding": "Kimlik bilgileri bu okuyucunun güvenilir modül bağlamasıyla eşleşiyor.",
        "setup_empty": "Kimlik bilgileri boş bir modülü doğruluyor. RUBISE bunları yeni korumalı kimlik bilgileriyle değiştirecek.",
        "inventory_review_required": "Kimlik bilgileri doğrulanıyor ama envanter bu bağlamayı devralamaz. Değiştirme veya devralma incelemesini kullanın."
      },
      "credentialsAcknowledgement": "Bu kimlik bilgilerini yalnızca canlı kimlik doğrulama ve envanter doğrulaması başarılı olduktan sonra kaydedin.",
      "credentialsRestored": "Modül yetkilendirme kimlik bilgileri doğrulanıp geri yüklendi. Kayıttan önce hazır olma durumunu yenileyin.",
      "setupAcknowledgement": "Koruma çevrimiçi devre dışı bırakılana kadar modülün bu RUBISE kurulumuna kilitleneceğini anlıyorum.",
      "freshEnrollmentAcknowledgement": "Önceki parmak izi bağlamalarının askıya alınacağını ve her parmak izinin yeniden kaydedilmesi gerektiğini anlıyorum.",
      "setupWarnings": "Grow donanımı gerçekten yeni olduğunu kanıtlayamaz. RUBISE bu modülün parolasını ve adresini kalıcı olarak değiştirir ve yeni kimlik bilgileri yalnızca şifreli yerel kasada bulunur. Koruma etkinken stok veya fabrika varsayılanı yapılandırmalar onu kullanamaz. Modülü başka bir denetleyiciye taşımadan önce modül çevrimiçiyken korumayı devre dışı bırakın. Hem kasanın hem de modül kimlik bilgilerinin kaybı, üretici kurtarması veya modül değişimi gerektirebilir. Kurulum, parmak izi şablonlarını kaydetmez veya silmez.",
      "slots": {
        "delete": "Sil",
        "slot": "Yuva {{slot}}",
        "empty": "Boş yuva: {{count}}",
        "empty_one": "Boş yuva: {{count}}",
        "identifyAssign": "Tanımla ve ata",
        "bindingSummary": "{{bound}} bağlı · {{unbound}} bağlı değil",
        "unbound": "Bağlanmamış fiziksel şablon",
        "summary": "{{capacity}} yuvanın {{occupied}} tanesi dolu",
        "none": "Modülde kayıtlı parmak izi şablonu yok.",
        "bound": "{{name}} kullanıcısına bağlı. Kimlik Bilgisi Yöneticisi'nde kaldırın.",
        "deleted": "Kayıtlı parmak izi yuvası silindi ve doğrulanmış envanter güncellendi.",
        "deleteWarning": "Fiziksel {{slot}}. yuvada saklanan parmak izi şablonu silinsin mi? Bu geri alınamaz."
      },
      "uiStates": {
        "ready": "Hazır",
        "checking": "Modül denetleniyor",
        "reviewTemplates": "Kayıtlı parmak izlerini incele",
        "reconnecting": "Otomatik olarak yeniden bağlanıyor",
        "replacementRequired": "Değiştirme incelemesi gerekli",
        "reconnectRequired": "Yeniden bağlanma onayı gerekli"
      },
      "reconciliation": {
        "ready": "Modül otomatik olarak doğrulandı.",
        "recovered": "Yarıda kalan modül koruması otomatik olarak kurtarıldı.",
        "factory_empty": "Bu modül fabrika varsayılanı gibi görünüyor ve kuruluma hazır.",
        "unreachable": "Modül sınırlı yetkilendirme denetimlerine yanıt vermedi.",
        "ambiguous": "Modül yanıt verdi ama durumu güvenle sınıflandırılamadı.",
        "disable_completed": "Yarıda kalan korumayı devre dışı bırakma işlemi otomatik olarak tamamlandı.",
        "inventory_mismatch": "Kayıtlı parmak izi envanteri bu kayıtlı modülle eşleşmiyor.",
        "credentials_required": "Modül iletişim kuruyor ama bilinen hiçbir yetkilendirme demeti doğrulanmıyor.",
        "factory_with_templates": "Bu modül fabrika varsayılanı gibi görünüyor ve incelenmesi gereken kayıtlı parmak izleri içeriyor.",
        "factory_reconnect_required": "Kayıtlı modül fabrika yetkilendirmesini kullanıyor ve yeniden bağlanma onayı gerektiriyor.",
        "known_protected": "Kayıtlı RUBISE yetkilendirme demeti doğrulandı.",
        "unsupported": "Yüklü bellenim bu uzlaştırma iş akışını desteklemiyor.",
        "known_recoverable": "Kayıtlı bir kurtarma kimlik bilgisi doğrulandı. Bu okuyucuyu kullanmadan önce kurtarmayı onaylayın."
      }
    },
    "companion": {
      "unassigned": "Atanmamış",
      "assignedUser": "Atanan RUBISE kullanıcısı",
      "chooseUser": "Kullanıcı seçin",
      "status": {
        "ready": "Hazır",
        "notReady": "Hazır değil"
      },
      "actions": {
        "disarm": "Devre dışı bırak",
        "arm_home": "Kur: Evde",
        "arm_away": "Kur: Dışarıda",
        "arm_night": "Kur: Gece",
        "arm_vacation": "Kur: Tatil",
        "arm_custom_bypass": "Kur: Özel atlama"
      },
      "profiles": {
        "personal": "Kişisel",
        "notification_only": "Yalnızca Bildirim",
        "shared_alarm_interface": "Alarm Paneli"
      },
      "capabilities": {
        "supported": "Destekleniyor",
        "unsupported": "Desteklenmiyor",
        "unknown": "Yetenek bilinmiyor"
      },
      "check": "Hazır olmayı denetle",
      "reason": "Hazır olma: {{reason}}",
      "unassign": "Cihaz atamasını kaldır",
      "configure": "Güvenliği yapılandır",
      "usageProfile": "Cihaz kullanım profili",
      "actionOverrides": "Eylem başına geçersiz kılmalar",
      "dialogTitle": "Güvenli eylemler — {{name}}",
      "policies": {
        "inherit": "Genel ilkeyi devral",
        "secure_device": "Güvenli cihaz onayı",
        "secure_device_with_pin_fallback": "Güvenli cihaz, PIN yedeğiyle",
        "rubise_pin": "RUBISE PIN'i"
      },
      "secureApproval": "Güvenli cihaz onayı",
      "title": "Kişisel Companion cihazları",
      "pinFallback": "RUBISE PIN yedeğine izin ver",
      "defaultPolicy": "Varsayılan korumalı eylem ilkesi",
      "ready": "Güvenli cihaz onayı hazır.",
      "userSummary": "Atanmış Companion cihazı: {{count}}",
      "userSummary_one": "Atanmış Companion cihazı: {{count}}",
      "saved": "Companion cihaz güvenliği kaydedildi.",
      "notReady": "Güvenli cihaz onayı hazır değil: {{reason}}.",
      "profileHelp": {
        "notification_only": "Yalnızca bildirim alır ve korumalı eylemleri onaylayamaz.",
        "personal": "Atanmış tek bir kullanıcının denetlediği cihaz. Güvenli cihaz onayı için uygundur.",
        "shared_alarm_interface": "Paylaşılan alarm denetimi. Bildirim alabilir ancak güvenli onay için tek bir kullanıcının yerine geçemez."
      },
      "empty": "Kayıtlı Companion App bildirim hedefi yok. Önce Cihazlar'dan bir tane keşfedin.",
      "sosUnchanged": "SOS kabul etme ve çözme mevcut RUBISE PIN ve güvenilir cihaz ilkelerini korur; bu ayar SOS yetkisini genişletmez.",
      "securityWarning": "Yalnızca bu kullanıcının denetlediği kişisel bir cihaz atayın. Paylaşılan alarm tabletleri ve yalnızca bildirim alan cihazlar korumalı eylemleri onaylayamaz.",
      "pinFallbackHelp": "Güvenli onay güvenle sunulamadığında mevcut PIN eylemini oluşturun. Düğmeye dokunulduktan sonra güvenlik uyuşmazlığı veya yeniden oynatma asla yedeğe düşmez.",
      "secureApprovalHelp": "Bu kişisel cihazın, cihaz kimlik doğrulamasından sonra uygun bir bildirim eylemini onaylamasına izin verin. Yetki tek kullanımlık ve kısa ömürlüdür; bu cihaza, kullanıcıya, eyleme ve olaya bağlıdır.",
      "description": "Güvenilir Companion App bildirim hedeflerini RUBISE kullanıcılarına atayın ve korumalı alarm eylemlerinin nasıl onaylanacağını seçin. Bu güvenlik ilişkisinin tek doğru kaynağı Kimlik Bilgisi Yöneticisi'dir."
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant okuyucusu eklenemedi.",
      "defaultsSaveFailed": "Kimlik bilgisi varsayılanları kaydedilemedi.",
      "activityLoadFailed": "Kimlik bilgisi etkinliği yüklenemedi.",
      "readerPolicySaveFailed": "Kimlik bilgisi okuyucu ilkesi kaydedilemedi.",
      "readerRestoreFailed": "Kimlik bilgisi okuyucusu geri yüklenemedi.",
      "enrollmentFailed": "Kimlik bilgisi kaydı tamamlanamadı.",
      "bindingSaveFailed": "Kimlik bilgisi okuyucu bağlaması kaydedilemedi.",
      "haDiscoveryFailed": "Home Assistant okuyucu keşfi tamamlanamadı.",
      "esphomeDiscoveryFailed": "ESPHome okuyucu keşfi tamamlanamadı.",
      "policyTestFailed": "Kimlik bilgisi ilkesi testi tamamlanamadı.",
      "bindingRemoveFailed": "Kimlik bilgisi okuyucu bağlaması kaldırılamadı.",
      "activityCleanupFailed": "Kimlik bilgisi etkinliği temizliği tamamlanamadı.",
      "fingerprintPreviewFailed": "Parmak izi koruması önizlemesi yüklenemedi.",
      "enrollmentStatusFailed": "Kimlik bilgisi kaydı durumu yenilenemedi.",
      "fingerprintOperationFailed": "Parmak izi koruma işlemi tamamlanamadı.",
      "readerLifecycleFailed": "Kimlik bilgisi okuyucusunun yaşam döngüsü değişikliği tamamlanamadı.",
      "alarm_not_disarmed": "Teste başlamadan önce alarmı devre dışı bırakın.",
      "test_busy": "Başka bir test veya kayıt sürüyor. Bittiğinde yeniden deneyin."
    },
    "capability": {
      "untrusted": "Güvenilmeyen",
      "identity_only": "Yalnızca tanımla",
      "authentication": "Kimlik doğrulama",
      "direct_action": "Doğrudan eylem"
    },
    "actionTags": {
      "title": "Eylem çalıştıran etiketler",
      "count_one": "{{count}} etiket",
      "count": "{{count}} etiket",
      "edit": "Tarifler'de düzenle",
      "purpose": "Ne için?",
      "person": "Birinin kim olduğunu göster",
      "personHelp": "O kişi adına alarmı kuran ve kapatan bir etiket, kart veya parmak.",
      "actions": "Eylem çalıştır",
      "actionsHelp": "Işıkları kapatan, gece modunu kuran ve daha fazlasını yapan bir çıkartma veya kod. Tarifler'de ayarlarsınız.",
      "homeAssistantTitle": "Home Assistant etiketleri",
      "homeAssistantHelp": "RUBISE'de bunlar için ayar yok. Home Assistant bunları bir otomasyonda zaten kullanıyor olabilir.",
      "giveActions": "Eylem ver",
      "makePersonal": "Kişisel yap",
      "open": "Bu etiketi göster",
      "loadFailed": "Home Assistant etiketleri yüklenemedi.",
      "labelFailed": "Yazdırılacak etiket açılamadı."
    }
  },
  "mqttReliability": {
    "queueDepth": "Kuyruktaki mesajlar",
    "overflow": "Atılan mesajlar",
    "expired": "Süresi dolan komutlar",
    "duplicates": "Yinelenen komutlar",
    "retainedState": "Aracıda saklanan durum",
    "retainedPolicy": "Aracıda saklanan okumalar",
    "ignore": "Saklanan okumaları yok say",
    "cleanup": "Bekleyen konu temizliği",
    "state_only": "Saklanan durumu yalnızca göster",
    "trigger": "Saklanan okumaların eylemleri tetiklemesine izin ver"
  },
  "cameras": {
    "previewOff": "Otomatik önizleme kapalı",
    "genericMediaOnly": "Generic Camera video yayınlar, algılama olayları değil. Kamera durumu 'idle', hareket veya kişi olduğunu göstermez. Bir üretici veya ONVIF algılama kaynağı ekleyin ya da aşağıdan mevcut bir HA varlığı seçin.",
    "availableDetectionSources": "Home Assistant algılama kaynakları",
    "chooseDetectionSource": "Bir algılama kaynağı seçin",
    "sameDevice": "Aynı cihaz",
    "sameDeviceSources": "bu HA cihazında eşlenmemiş kaynak",
    "noPublishedSources": "Home Assistant hiçbir algılama varlığı yayınlamadı. Yalnızca kamera yayını kişi algılaması sağlayamaz.",
    "catalogSafety": "Yeni kaynaklar yalnızca tanılama olarak başlar. Alarm kullanımını etkinleştirmeden önce tam bir kişi kaynağı ve alarm bölgesi seçin.",
    "refreshPartial": "Değişiklik kaydedilmiş olabilir ama kamera durumu yenilenemedi. Yeniden denemeden önce sayfayı yenileyin.",
    "snapshotSourceFailed": "Home Assistant bir görüntü alamadı. Home Assistant'ta kameranın Still Image URL'sini veya akış kaynağını denetleyin.",
    "snapshotNotSupported": "Bu kameranın çalışan bir anlık görüntü kaynağı yok. Home Assistant'ta bir durağan görüntü sağlayıcısı yapılandırın veya ONVIF anlık görüntülerini kullanın.",
    "attention": "Dikkat gerekiyor",
    "available": "Kullanılabilir",
    "unavailable": "Kullanılamıyor",
    "configure": "Yapılandır",
    "save": "Kaydet",
    "close": "Kapat",
    "onvif": {
      "password": "Parola",
      "up": "Yukarı eğ",
      "zoom_in": "Yakınlaştır",
      "username": "Kullanıcı adı",
      "left": "Sola döndür",
      "zoom_out": "Uzaklaştır",
      "right": "Sağa döndür",
      "down": "Aşağı eğ",
      "port": "ONVIF bağlantı noktası",
      "add": "Kamera ekle",
      "topics": "olay konusu",
      "ptzAvailable": "PTZ kullanılabilir",
      "profiles": "medya profili",
      "test": "Bağlantıyı test et",
      "select": "Bu kamerayı kullan",
      "ptzUnavailable": "PTZ özelliği yok",
      "probeReady": "Bağlantı doğrulandı",
      "relink": "ONVIF kamerasını yeniden ilişkilendir",
      "discover": "Yerel kameraları keşfet",
      "title": "Doğrudan ONVIF kamerası ekle",
      "host": "Yerel kamera IP adresi",
      "name": "Görünen ad (isteğe bağlı)",
      "ptzControls": "Kamera yatay döndürme, dikey eğme ve yakınlaştırma",
      "safeDefaults": "Olay konuları yalnızca tanılama olarak başlar. Kayıttan sonra bir alarm girişini açıkça seçin.",
      "clockProblem": "Kameranın saati yanlış veya okunamıyor, bu yüzden RUBISE algılamalarını yok sayıyor. Kameranın tarih ve saatini ayarlayın, ardından canlı bir algılamayı kontrol edin.",
      "haTransportGuidance": "Home Assistant'ta Ayarlar > Cihazlar ve hizmetler > ONVIF > Yapılandır'ı açın. Tapo C200 için önce RTSP aktarımı UDP'yi deneyin; bir testte UDP çok noktaya yayın da Kişi olaylarını iletti, TCP/HTTP iletmedi. RTSP aktarımı videoyu denetler, bu yüzden alarm kullanımından önce her kamera için canlı bir Kişi olayını doğrulayın."
    },
    "enable": "Etkinleştir",
    "disable": "Devre dışı bırak",
    "exclude": "Hariç tut",
    "restore": "Geri yükle",
    "forget": "Unut",
    "reconcile": "Yetenekleri yenile",
    "lifecycle": {
      "managed": "Yönetilen",
      "disabled": "Devre dışı",
      "excluded": "Hariç tutuldu"
    },
    "zone": "Bölge",
    "destination": {
      "diagnostics": "Yalnızca tanılama",
      "ignore": "Yok say",
      "alert_only": "Yalnızca uyarı",
      "alarm_sensor": "Alarm Sensörü"
    },
    "type": {
      "motion": "Hareket",
      "occupancy": "Doluluk",
      "sound": "Ses",
      "tamper": "Kurcalama",
      "custom": "Özel",
      "pet": "Evcil hayvan",
      "person": "Kişi",
      "vehicle": "Araç",
      "package": "Paket",
      "doorbell": "Kapı zili",
      "intrusion": "İzinsiz giriş",
      "crying": "Bebek ağlaması",
      "glass_break": "Cam kırılması",
      "scene_change": "Sahne değişikliği",
      "line_crossing": "Çizgi geçişi",
      "health_problem": "Kamera sorunu"
    },
    "title": "Kameralar",
    "stopTest": "Testi durdur",
    "alertOnly": "Yalnızca uyarı",
    "working": "Çalışıyor...",
    "openCamera": "Kamerayı aç",
    "name": "Kamera adı",
    "destinationLabel": "RUBISE kullanımı",
    "add": "Kamerayı yönet",
    "takeSnapshot": "Anlık görüntü al",
    "alarmSensors": "Kamera Sensörleri",
    "lastDetection": "Son algılama",
    "detectionType": "Algılama türü",
    "managed": "Yönetilen kameralar",
    "candidates": "Home Assistant kameraları",
    "test": "Algılamaları test et",
    "group": {
      "home_assistant": "Home Assistant Kameraları",
      "onvif": "Doğrudan ONVIF Kameraları",
      "manual": "Genel / Elle Eklenen Kameralar",
      "unavailable": "Kullanılamıyor / Onarım Gerekiyor"
    },
    "discover": "Kameraları keşfet",
    "noMedia": "Kamera varlığı yok",
    "detectionSource": "Algılama varlığı",
    "snapshotLoading": "Anlık görüntü yükleniyor",
    "addManual": "Kamera kaynağı ekle",
    "sourceEventType": "Kaynak olay türü",
    "onvifTopic": "ONVIF olay konusu",
    "keepZone": "Geçerli bölgeyi koru",
    "detections": "Algılama kanalları",
    "mapTopic": "Tanılama olarak ekle",
    "testObserved": "Gözlemlenen algılamalar",
    "addDetection": "Algılama kaynağı ekle",
    "unknownTopics": "Eşlenmemiş ONVIF konuları",
    "snapshotAlt": "Kamera kurulum anlık görüntüsü",
    "saved": "Kamera ayarları kaydedildi.",
    "identity": "Kararlı kaynak kimliği",
    "empty": "Henüz yönetilen kamera yok.",
    "cameraEntity": "Home Assistant kamera varlığı (isteğe bağlı)",
    "errors": {
      "onvif_ptz_busy": "Başka bir PTZ hareketi sürüyor.",
      "onvif_credentials_invalid": "Kamera kullanıcı adını ve parolasını girin.",
      "onvif_endpoint_invalid": "Geçerli bir yerel ONVIF ana makinesi ve bağlantı noktası girin.",
      "onvif_connect_timeout": "ONVIF kamerası zamanında yanıt vermedi.",
      "onvif_ptz_failed": "PTZ komutu başarısız oldu. Algılama etkilenmez.",
      "onvif_endpoint_already_managed": "Bu ONVIF uç noktası zaten RUBISE tarafından yönetiliyor.",
      "sensor_binding_conflict": "Bu varlık zaten başka bir yönetilen sensöre bağlı.",
      "camera_zone_required": "Bu algılamayı alarm için kullanmadan önce bir bölge seçin.",
      "camera_test_already_active": "Bir kamera algılama testi zaten çalışıyor. Önce onu durdurun.",
      "onvif_discovery_failed": "ONVIF keşfi başarısız oldu; kamera adresini elle girin.",
      "camera_detection_entity_missing": "Algılama varlığı şu anda Home Assistant'ta kullanılamıyor.",
      "onvif_probe_busy": "Çok fazla kamera bağlantı testi çalışıyor. Kısa süre sonra yeniden deneyin.",
      "onvif_ptz_unsupported": "Bu kamera profili güvenli sürekli PTZ hareketini desteklemiyor.",
      "camera_detection_source_conflict": "Bu algılama kaynağı zaten başka bir kamera kanalına atanmış.",
      "camera_save_failed": "Kamera yapılandırması kaydedilemedi. Hiçbir değişiklik uygulanmadı.",
      "onvif_discovery_unavailable": "Yerel ONVIF keşfi kullanılamıyor; kamera adresini elle girin.",
      "onvif_connect_failed": "ONVIF kamerasına bağlanılamadı. Adresini ve kimlik bilgilerini denetleyin.",
      "camera_event_type_required": "Bu olayı uyarılar veya alarm için kullanmadan önce tam kaynak olay türünü girin.",
      "onvif_already_in_home_assistant": "Bu ONVIF kamerası zaten Home Assistant'ta yapılandırılmış. Bunun yerine HA varlıklarını kullanın.",
      "onvif_dependency_unavailable": "İsteğe bağlı ONVIF kitaplığı yüklenemedi. Home Assistant kamera algılamaları etkilenmez.",
      "onvif_ptz_stop_failed": "PTZ durdurma komutu başarısız oldu. Kamera konumunu denetleyin; cihaz tarafı zaman aşımı hareketi durdurmalıdır."
    },
    "onvifItem": "ONVIF olay öğesi (tam giriş, ör. ishuman)",
    "snapshotPrivacy": "Bu kurulum önizlemesi RUBISE tarafından saklanmaz.",
    "error": "Kamera işlemi tamamlanamadı.",
    "snapshotUnavailable": "Home Assistant bu kamera için anlık görüntü proxy'si sağlamıyor.",
    "forgetConfirm": "Bu kamera ve saklanan doğrudan ONVIF kimlik bilgileri unutulsun mu?",
    "snapshotFailed": "Anlık görüntü isteği başarısız oldu; kamera algılaması etkilenmez.",
    "noDetections": "Yapılandırılmış algılama kaynağı yok. Desteklenen bir Home Assistant varlığı ekleyin.",
    "discoveryUnavailable": "Kamera keşfi kullanılamıyor. Yönetilen kamera algılamaları etkin kalır.",
    "intro": "Kamera algılamalarını alarm sensörü ve uyarı olarak kullanın. Canlı videoyu Home Assistant yönetir.",
    "manualMediaNote": "Yalnızca video kaynakları algılama sağlamaz. Alarm kullanımı için bir binary sensor veya olay varlığı bağlayın.",
    "monitor": "İzle",
    "manage": "Yönet",
    "previous": "Önceki",
    "next": "Sonraki",
    "seconds": "saniye",
    "off": "Kapalı",
    "detectedAt": "Algılandı",
    "capturedAt": "Yakalandı",
    "refreshPreview": "Görüntüyü yenile",
    "noPreview": "Henüz önizleme yok",
    "captureFailed": "Yakalama başarısız oldu",
    "eventStills": "Algılama görüntüleri",
    "captureInterval": "Otomatik önizleme",
    "noEventStills": "Algılama görüntüsü yok",
    "captureQueued": "Görüntü yakalama sıraya alındı.",
    "eventStillAlt": "Kamera algılama görüntüsü",
    "captureOnDetection": "Bu algılamada bir görüntü yakala",
    "actionsMore": "Diğer eylemler",
    "overview": "Genel Bakış",
    "diagnostics": "Tanılama",
    "useForAlerts": "Sensör Uyarıları",
    "useForAlarm": "Alarm tetikleyicisi",
    "observedLive": "Canlı etkinlik gözlemlendi",
    "inferredType": "Tür addan çıkarıldı",
    "advertisedOnly": "Kullanılabilir, henüz gözlemlenmedi",
    "addOrRepairSource": "Bir algılama kaynağı ekleyin veya onarın",
    "advancedSource": "Kaynak ayrıntıları ve elle eşleme",
    "neverObserved": "Henüz kayıtlı algılama etkinliği yok",
    "motionWarning": "Genel hareket böcekler, evcil hayvanlar veya kamera hassasiyeti nedeniyle tetiklenebilir. Alarm için kullanmadan önce gerçek olayları doğrulayın.",
    "access": "Mobil erişim",
    "mobileControls": "Mobil kamera denetimleri",
    "mobileAccess": "Bu kamerayı kimler görüntüleyebilir",
    "mobileAccessModes": {
      "admin_only": "Yalnızca yöneticiler",
      "all": "Tüm mobil profiller",
      "restricted": "Yalnızca seçilen kullanıcılar"
    },
    "mobileAccessAllow": "İzin verilen kullanıcılar",
    "mobileAccessMode": "Görüntüleme ilkesi",
    "mobileAccessDeny": "Hariç tutulan kullanıcılar",
    "addCatalogDetection": "Katalogdan ekle",
    "addManualDetection": "Elle ekle"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Depolama {used}; kurtarma {recovery}; boş {free}",
      "capacityForecast": "Günlük büyümesi {daily}/gün; yedek süre {days} gün (geri kazanım yok)",
      "capacityWarning": "Depolama 7 gün içinde günlük yedeğine ulaşabilir.",
      "pendingMutations": "Bekleyen {count}; tahmini boyut {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Dışa aktarma içe aktarıcı sınırlarına uyuyor.",
      "importWarning": "Dışa aktarma içe aktarıcı sınırlarına yakın veya dışında ya da uyumluluk bilinmiyor.",
      "importNearLimit": "Dışa aktarma uyuyor ancak bir içe aktarıcı boyut sınırına yakın.",
      "importIncompatible": "Dışa aktarma geçerli içe aktarıcı sınırlarını veya şemayı karşılamıyor.",
      "importUnknown": "HTTP sınırı kullanılamadığı için dışa aktarma uyumluluğu bilinmiyor."
    }
  }
};
