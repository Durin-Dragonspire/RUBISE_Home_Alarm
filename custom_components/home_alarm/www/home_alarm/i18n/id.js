export default {
  "meta": {
    "id": "id",
    "label": "Indonesian",
    "nativeLabel": "Bahasa Indonesia",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panel RUBISE Home Alarm gagal dimuat."
    },
    "tabs": {
      "overview": "Ikhtisar",
      "users": "Pengguna",
      "modes": "Mode",
      "zones": "Zona",
      "sensors": "Sensor",
      "rfBridge": "RF Bridge",
      "devices": "Perangkat",
      "recipes": "Resep",
      "esphomeManager": "Pengelola ESPHome",
      "notifications": "Notifikasi",
      "sensorAlerts": "Peringatan Sensor",
      "system": "Sistem",
      "mqttManager": "Pengelola MQTT",
      "help": {
        "overview": "Status alarm saat ini dan ringkasan pengaturan.",
        "users": "PIN, peran, dan kredensial.",
        "modes": "Perilaku mode siaga.",
        "zones": "Grup dan area sensor.",
        "sensors": "Sensor alarm terkelola.",
        "sensorAlerts": "Aturan peringatan per sensor.",
        "notifications": "Perangkat notifikasi, grup, dan aturan.",
        "recipes": "Tindakan dan jadwal yang dipicu alarm.",
        "devices": "Temukan entitas Home Assistant.",
        "mqttManager": "Bridge MQTT dan penemuan.",
        "rfBridge": "Pemasangan dan diagnostik sensor RF terintegrasi.",
        "esphomeManager": "Perangkat ESPHome dan pembuat YAML.",
        "system": "Pengaturan global.",
        "alarmCard": "Sesuaikan kartu alarm dasbor dan pembantu pengaturan.",
        "sos": "Paksaan senyap, sumber panik, dan insiden darurat."
      },
      "alarmCard": "Kartu Alarm",
      "sos": "SOS / Paksaan"
    },
    "common": {
      "actions": "Tindakan",
      "add": "Tambah",
      "adding": "Menambahkan...",
      "advancedMode": "Mode lanjutan",
      "alarm": "Alarm",
      "all": "Semua",
      "apply": "Terapkan",
      "available": "tersedia",
      "bindings": "pengikatan",
      "cancel": "Batal",
      "close": "Tutup",
      "change": "Ubah",
      "clear": "Hapus",
      "confirm": "Konfirmasi",
      "conflict": "Pengaturan diubah di tempat lain. Muat ulang dan tinjau sebelum menyimpan.",
      "continue": "Lanjutkan",
      "copy": "Salin",
      "copied": "disalin",
      "delete": "Hapus",
      "disable": "Nonaktifkan",
      "diagnostics": "Diagnostik",
      "disabled": "nonaktif",
      "duplicate": "Duplikat",
      "edit": "Edit",
      "enable": "Aktifkan",
      "enabled": "aktif",
      "error": "Kesalahan",
      "export": "Ekspor",
      "import": "Impor",
      "inactive": "Tidak aktif",
      "active": "Aktif",
      "id": "ID",
      "language": "Bahasa",
      "loading": "Memuat",
      "managed": "Terkelola",
      "no": "Tidak",
      "never": "tidak pernah",
      "none": "Tidak ada",
      "refresh": "Segarkan",
      "reload": "Muat ulang",
      "remove": "Buang",
      "replace": "Ganti",
      "retry": "Coba lagi",
      "reset": "Atur ulang",
      "resetStats": "Atur ulang statistik",
      "save": "Simpan",
      "saved": "Tersimpan",
      "saving": "Menyimpan...",
      "search": "Cari",
      "settings": "Pengaturan",
      "showAll": "Tampilkan semua ({{count}})",
      "showLess": "Tampilkan lebih sedikit",
      "unavailable": "tidak tersedia",
      "unknown": "Tidak diketahui",
      "unsaved": "Belum disimpan",
      "validate": "Validasi",
      "yes": "Ya",
      "states": {
        "disarmed": "Tidak siaga",
        "armed_home": "Siaga di rumah",
        "armed_away": "Siaga keluar",
        "armed_night": "Siaga malam",
        "armed_vacation": "Siaga liburan",
        "armed_custom_bypass": "Siaga bypass kustom",
        "arming_home": "Menyiagakan di rumah",
        "arming_away": "Menyiagakan keluar",
        "arming": "Menyiagakan",
        "pending": "Tertunda",
        "triggered": "Terpicu",
        "sos_triggered": "SOS / Paksaan terpicu",
        "sos_cleared": "SOS / Paksaan dibatalkan"
      },
      "print": "Cetak",
      "deleteConfirm": "Hapus {{name}}?",
      "help": "Bantuan",
      "enabledLabel": "Aktif",
      "disabledLabel": "Nonaktif",
      "typeToConfirm": "Ketik frasa untuk mengonfirmasi",
      "ok": "OK",
      "hide": "Sembunyikan"
    },
    "errors": {
      "unexpected": "Terjadi kesalahan tak terduga",
      "loadConfig": "Gagal memuat konfigurasi",
      "panelSectionFailed": "Bagian panel gagal dimuat",
      "saveFailed": "Gagal menyimpan",
      "adminPinRequired": "PIN admin diperlukan untuk perubahan ini",
      "reloadFailed": "Pemuatan ulang gagal",
      "actionFailed": "Tindakan gagal",
      "sectionFailedToLoad": "Bagian panel gagal dimuat",
      "sectionFailedToRender": "Bagian panel gagal ditampilkan",
      "configReloadFailed": "Pemuatan ulang konfigurasi gagal",
      "retry": "Coba lagi",
      "reloadPanel": "Muat ulang panel",
      "resumeRecovered": "Panel pulih setelah browser dilanjutkan",
      "activeTabUnavailable": "Bagian yang aktif tidak lagi tersedia",
      "adminPinTitle": "Konfirmasi dengan PIN admin",
      "admin_pin_required": "PIN admin diperlukan untuk perubahan ini",
      "transitionRecovered": {
        "title": "Transisi alarm dipulihkan",
        "message": "Operasi penyiagaan sebelumnya tidak selesai dan alarm dikembalikan ke Tidak siaga."
      },
      "adminPinNotEntered": "Tidak disimpan. Perubahan ini memerlukan PIN admin.",
      "adminPinWrong": "Tidak disimpan. PIN admin itu salah.",
      "door_side_unknown": "RUBISE tidak mendengar pintu dengan jelas. Buka atau tutup sekali, lalu jawab lagi.",
      "integrated_rf_bridge_disabled": "RF Bridge mati. Aktifkan di pengaturan RF Bridge.",
      "notifications_disabled": "Notifikasi dimatikan. Aktifkan di Notifikasi.",
      "notification_device_disabled": "Perangkat ini belum menerima peringatan RUBISE. Aktifkan dulu.",
      "no_enabled_notification_targets": "Belum ada perangkat yang diaktifkan untuk notifikasi.",
      "pin_already_in_use": "PIN ini sudah digunakan. Pilih yang lain.",
      "invalid_pin_format": "PIN terdiri dari 4 hingga 10 digit."
    },
    "overview": {
      "currentState": "Status saat ini",
      "armDisarm": "Siagakan / Matikan siaga",
      "dashboards": "Dasbor",
      "enterPin": "Masukkan PIN",
      "pinRequired": "PIN diperlukan",
      "submit": "Kirim",
      "cancelAction": "Batal",
      "noActiveZones": "Tidak ada zona aktif",
      "sensorsOnline": "Sensor online",
      "zonesCovered": "Zona tercakup",
      "recentActivity": "Aktivitas terbaru",
      "cards": {
        "notificationTargets": "Target Notifikasi",
        "sensorSummary": "Ringkasan Sensor",
        "systemSetup": "Pengaturan Sistem",
        "automationSummary": "Ringkasan Otomatisasi",
        "companionTargets": "Target notifikasi Companion",
        "cameras": "Kamera terkelola"
      },
      "metrics": {
        "enabled": "Aktif",
        "available": "Tersedia",
        "unavailable": "Tidak tersedia",
        "total": "Total",
        "managed": "Terkelola",
        "known": "Dikenal",
        "alerts": "Peringatan",
        "armModes": "Mode siaga",
        "visibleZones": "Zona terlihat",
        "admins": "Admin",
        "otherUsers": "Pengguna lain",
        "alarmActions": "Tindakan alarm",
        "inputAdapters": "Adaptor input",
        "schedules": "Jadwal",
        "targets": "Target",
        "alertRules": "Aturan peringatan",
        "users": "Pengguna",
        "reactions": "Reaksi",
        "actionSchedules": "Jadwal tindakan",
        "vacationSchedules": "Jadwal liburan",
        "alarmSchedules": "Jadwal alarm",
        "paired": "Terpasang",
        "warnings": "Peringatan",
        "bursts": "Lonjakan",
        "runtime": "Runtime",
        "devices": "Perangkat",
        "panels": "Panel"
      },
      "status": {
        "allTargetsReachable": "Semua target aktif dapat dijangkau",
        "noEnabledTargets": "Tidak ada target notifikasi yang aktif",
        "noActiveSensorAlerts": "Tidak ada peringatan sensor aktif",
        "historyPanelEnabled": "Panel Riwayat diaktifkan",
        "historyPanelDisabled": "Panel Riwayat dinonaktifkan",
        "noAutomationRecipes": "Tidak ada resep otomatisasi yang dikonfigurasi",
        "moreUnavailable": "{{count}} lagi tidak tersedia",
        "armModesEnabled": "{{count}} mode siaga aktif",
        "usersGuests": "{{users}} pengguna, {{guests}} tamu",
        "reactionsSchedules": "{{reactions}} reaksi, {{schedules}} jadwal",
        "targetsCount": "{{count}} target",
        "knownSensorsCount": "{{count}} sensor dikenal",
        "sensorAlertsCount": "{{count}} peringatan sensor",
        "actionTargetsCount": "{{count}} target tindakan",
        "armModesEnabled_one": "{{count}} mode siaga aktif"
      },
      "hero": {
        "title": "Status Alarm Saat Ini",
        "description": "Ikhtisar adalah dasbor kesehatan dan navigasi. Gunakan Smart Alarm Card untuk kontrol siaga/matikan siaga.",
        "ready": "Siap",
        "protected": "Terlindungi",
        "pending": "Menyiagakan atau menunggu",
        "triggered": "Alarm terpicu",
        "triggeredBy": "Dipicu oleh {{sensor}}",
        "exitDelay": "Jeda keluar: {{seconds}} dtk",
        "entryDelay": "Jeda masuk: {{seconds}} dtk",
        "waiting": "Menunggu pembaruan",
        "lastActivity": "Aktivitas terakhir: {{sensor}} · {{time}}",
        "noActivity": "Tidak ada aktivitas sensor terbaru"
      },
      "actions": {
        "openAlarmCard": "Buka Kartu Alarm",
        "openHistory": "Buka Riwayat",
        "enableHistory": "Aktifkan Riwayat",
        "openNotifications": "Buka Notifikasi",
        "openSensors": "Buka Sensor",
        "openSensorAlerts": "Buka Peringatan Sensor",
        "openSystem": "Buka Sistem",
        "openUsers": "Buka Pengguna",
        "openRecipes": "Buka Resep",
        "openRfBridge": "Buka RF Bridge",
        "openEspHome": "Buka Pengelola ESPHome"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Perlu perhatian",
        "critical": "Kritis",
        "neutral": "Status"
      },
      "health": {
        "title": "Kesehatan Sistem",
        "description": "Kartu status ringkas untuk subsistem utama RUBISE Home Alarm.",
        "notifications": {
          "title": "Target notifikasi",
          "ok": "Semua target aktif dapat dijangkau",
          "unavailable": "{{count}} target tidak tersedia",
          "disabled": "Notifikasi dinonaktifkan"
        },
        "sensors": {
          "title": "Ringkasan sensor",
          "ok": "Tidak ada sensor aktif yang dilaporkan",
          "active": "{{count}} sensor aktif"
        },
        "system": {
          "title": "Pengaturan sistem",
          "ok": "Pengaturan inti tampak siap",
          "historyOff": "Panel Riwayat dinonaktifkan"
        },
        "automation": {
          "title": "Ringkasan otomatisasi",
          "summary": "{{reactions}} reaksi · {{schedules}} jadwal",
          "invalid": "{{count}} jadwal tidak valid"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Runtime aktif",
          "enabled": "Aktif, menunggu aktivitas",
          "disabled": "RF Bridge terintegrasi dinonaktifkan"
        },
        "esphome": {
          "title": "Pengelola ESPHome",
          "summary": "{{count}} perangkat terkelola",
          "empty": "Tidak ada perangkat terkelola"
        }
      },
      "attention": {
        "title": "Perlu Perhatian",
        "description": "Item yang dapat ditindaklanjuti dengan alasan dan dampak yang jelas.",
        "notificationsDisabled": {
          "title": "Notifikasi dinonaktifkan",
          "description": "RUBISE dikonfigurasi untuk tidak mengirim notifikasi.",
          "reason": "Sakelar Notifikasi global nonaktif.",
          "impact": "Peristiwa Alarm, SOS, dan Peringatan Sensor mungkin tetap dicatat, tetapi tidak ada yang akan diberi tahu melalui target yang dikonfigurasi."
        },
        "noNotificationTargets": {
          "title": "Belum ada target notifikasi yang dikonfigurasi",
          "description": "Tidak ada tujuan untuk pengiriman peringatan.",
          "reason": "Tidak ada aplikasi seluler, layanan notify, atau target peristiwa kustom yang dikonfigurasi.",
          "impact": "Meskipun notifikasi diaktifkan, RUBISE tidak punya tujuan untuk mengirim pesan alarm atau peringatan sensor."
        },
        "notificationUnavailable": {
          "title": "{{count}} target notifikasi tidak tersedia",
          "description": "Satu atau lebih target notifikasi yang aktif saat ini tidak dapat dijangkau.",
          "reason": "{{count}} target aktif melaporkan tidak tersedia atau ketersediaan tidak ada.",
          "impact": "Notifikasi alarm atau peringatan sensor yang penting mungkin tidak sampai ke setiap perangkat atau layanan yang dituju."
        },
        "noManagedSensors": {
          "title": "Tidak ada sensor alarm terkelola",
          "description": "Alarm tidak memiliki inventaris sensor terkelola untuk dievaluasi.",
          "reason": "Tidak ada sensor terkelola RUBISE yang dikonfigurasi.",
          "impact": "Zona dan mode alarm tidak dapat melindungi rumah sampai sensor ditambahkan dan ditetapkan."
        },
        "activeSensors": {
          "title": "{{count}} sensor aktif",
          "description": "Sensor aktif selama status alarm membuatnya relevan.",
          "reason": "Alarm sedang siaga, menyiagakan, tertunda, atau terpicu dan {{count}} sensor aktif.",
          "impact": "Sensor yang terbuka atau aktif dapat memengaruhi kesiapan, jeda masuk/keluar, atau konteks pemicu saat ini."
        },
        "sensorAlertsDisabled": {
          "title": "Peringatan Sensor dikonfigurasi tetapi dinonaktifkan",
          "description": "Peringatan kehadiran senyap dikonfigurasi tetapi tidak akan berbunyi.",
          "reason": "Ada {{count}} aturan Peringatan Sensor sementara fitur Peringatan Sensor dinonaktifkan.",
          "impact": "Alarm utama tidak berubah, tetapi aturan khusus notifikasi itu tidak akan memberi tahu saat sensor atau zona yang cocok menjadi aktif."
        },
        "historyDisabled": {
          "title": "Panel Riwayat dinonaktifkan",
          "description": "Panel Riwayat native yang terperinci tidak terdaftar.",
          "reason": "Pengaturan panel Riwayat Alarm nonaktif.",
          "impact": "Ikhtisar masih dapat menampilkan ringkasan singkat aktivitas terbaru, tetapi linimasa terperinci, pemutaran ulang, peta panas, dan ekspor tidak tersedia dari bilah samping."
        },
        "noAdmins": {
          "title": "Tidak ada pengguna admin yang dikonfigurasi",
          "description": "Saat ini tidak ada pengguna RUBISE yang berperan admin.",
          "reason": "Daftar Pengguna tidak memiliki pengguna berperan admin.",
          "impact": "Alur kerja pengelolaan dan pemulihan bisa menjadi tidak jelas karena tindakan yang dibatasi admin membutuhkan akun admin."
        },
        "invalidSchedules": {
          "title": "{{count}} jadwal tidak valid",
          "description": "Beberapa jadwal Resep tidak dapat didaftarkan oleh penjadwal.",
          "reason": "{{count}} jadwal memiliki konfigurasi waktu, hari, tindakan, atau keamanan yang tidak valid.",
          "impact": "Jadwal itu tidak akan berjalan sampai konfigurasinya diperbaiki."
        },
        "noNextRun": {
          "title": "{{count}} jadwal tidak memiliki eksekusi berikutnya",
          "description": "Beberapa jadwal aktif saat ini tidak diproyeksikan untuk berjalan lagi.",
          "reason": "{{count}} jadwal aktif tetapi tidak memiliki waktu eksekusi mendatang.",
          "impact": "Jadwal mungkin memang sengaja di luar cakupan, atau hari, waktu, tindakan, atau batas modenya perlu disesuaikan."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge dinonaktifkan dengan sensor terpasang",
          "description": "Sensor RF terpasang ada, tetapi runtime RF Bridge terintegrasi nonaktif.",
          "reason": "RF Bridge menyimpan sensor terpasang sementara penerimaan RF terintegrasi dinonaktifkan.",
          "impact": "Definisi sensor RF tersimpan masih ada, tetapi aktivitas RF langsung tidak akan diproses melalui bridge terintegrasi."
        },
        "rfWarnings": {
          "title": "{{count}} peringatan RF Bridge",
          "description": "Diagnostik RF Bridge menemukan grup peringatan yang mungkin perlu ditinjau.",
          "reason": "{{count}} grup peringatan RF Bridge sedang dilaporkan.",
          "impact": "Beberapa sensor RF mungkin bermasalah dengan pemetaan, pengenalan, penekanan, atau kemampuan memicu."
        },
        "esphomeWarnings": {
          "title": "{{count}} peringatan ESPHome",
          "description": "Pengelola ESPHome memiliki peringatan hasil generate atau tingkat perangkat.",
          "reason": "{{count}} peringatan ESPHome sedang dilaporkan.",
          "impact": "Panel hasil generate atau modul terkelola mungkin masih berfungsi, tetapi konfigurasinya perlu ditinjau sebelum diandalkan."
        },
        "labels": {
          "reason": "Alasan:",
          "impact": "Mengapa penting:"
        },
        "dismiss": "Abaikan",
        "dismissAria": "Abaikan {{title}}",
        "dismissedDescription": "Pemberitahuan saat ini diabaikan. Pemberitahuan akan muncul kembali jika status kesehatan terkait berubah.",
        "showDismissed": "Tampilkan yang diabaikan ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" tidak memberi tahu siapa pun",
          "description": "Notifikasi ini aktif, tetapi tidak ada grupnya yang memiliki ponsel atau target yang aktif.",
          "reason": "Setiap grup pada aturan ini kosong, atau perangkatnya dinonaktifkan atau tidak ditetapkan ke admin.",
          "impact": "Jika ini terjadi, RUBISE mencatatnya tetapi tidak ada yang menerima notifikasi. Tambahkan perangkat ke grup atau pilih grup lain."
        }
      },
      "registry": {
        "description": "Kesehatan operasional saat ini dari pemeriksaan backend bersama. Sistem opsional yang sehat tetap ringkas.",
        "openConfiguration": "Tinjau konfigurasi",
        "healthySystems": "Sistem sehat ({{count}})",
        "loading": "Kesehatan sistem sedang dimuat.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Perlu perhatian",
          "critical": "Kritis",
          "unknown": "Tidak diketahui",
          "disabled": "Nonaktif",
          "not_configured": "Belum dikonfigurasi"
        },
        "categories": {
          "core_protection": "Perlindungan inti",
          "communications": "Komunikasi",
          "automation": "Otomatisasi",
          "integrity": "Integritas dan pemeliharaan"
        },
        "providers": {
          "alarm_runtime": "Runtime alarm",
          "protection_coverage": "Cakupan perlindungan",
          "sensors": "Sensor",
          "credentials_access": "Kredensial dan akses",
          "notifications": "Pengiriman notifikasi",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Resep dan jadwal",
          "sensor_alerts": "Peringatan Sensor",
          "storage": "Kesehatan penyimpanan",
          "backup_recovery": "Cadangan dan pemulihan",
          "sos_duress": "SOS / Paksaan",
          "capability_registry": "Tindakan alarm",
          "guided_test": "Uji alarm terpandu",
          "phone_departure": "Keberangkatan Ponsel",
          "history_retention": "Retensi riwayat",
          "configuration_sync": "Sinkronisasi konfigurasi",
          "cameras": "Kamera"
        },
        "summary": {
          "sos": "Insiden SOS aktif: {{active}}",
          "phoneDeparture": "{{rules}} aturan Smart Arm; {{profiles}} profil lokasi",
          "capabilities": "{{targets}} target terdaftar; {{unavailable}} tidak tersedia",
          "sync": "Revisi konfigurasi {{revision}} tersinkronisasi",
          "history": "Retensi riwayat: {{days}} hari",
          "guidedTest": "Status uji terpandu: {{status}}",
          "alarmRuntime": "Status saat ini: {{state}}",
          "protection": "{{modes}} mode aktif melindungi {{sensors}} sensor",
          "sensors": "{{enabled}} aktif; {{unavailable}} tidak tersedia",
          "notifications": "{{available}} dari {{eligible}} target aktif dapat dijangkau",
          "mqtt": "{{subscriptions}} langganan aktif",
          "rfBridge": "{{paired}} sensor terpasang; runtime aktif: {{runtime}}",
          "esphome": "{{enabled}} perangkat aktif; {{unavailable}} tidak tersedia; {{unknown}} menunggu status langsung",
          "recipes": "{{active}} otomatisasi aktif; {{invalid}} tidak valid",
          "sensorAlerts": "{{rules}} aturan; {{suspended}} ditangguhkan",
          "storage": "Penulisan penyimpanan kanonis dipantau",
          "backup": "{{snapshots}} snapshot pemulihan tersedia",
          "checkFailed": "Pemeriksaan kesehatan ini tidak dapat diselesaikan",
          "unknown": "Kesehatan saat ini tidak diketahui",
          "access": "{{users}} pengguna; {{admins}} administrator",
          "cameras": "{{enabled}} deteksi kamera digunakan; {{unavailable}} tidak tersedia",
          "sosClear": "Tidak ada insiden SOS aktif · target pengiriman: {{targets}}",
          "sosActive": "Insiden SOS aktif · target pengiriman: {{targets}}",
          "rfBridgeRunning": "Penerima berjalan · sensor terpasang: {{paired}}",
          "rfBridgeStopped": "Penerima berhenti · sensor terpasang: {{paired}}"
        },
        "metrics": {
          "needs_review": "Perlu ditinjau",
          "active_incident": "Insiden aktif",
          "delivery_targets": "Target pengiriman",
          "profiles": "Profil",
          "targets": "Target",
          "revision": "Revisi",
          "retention_days": "Hari retensi",
          "active_session": "Sesi aktif",
          "state": "Status",
          "transition": "Transisi",
          "enabled_modes": "Mode aktif",
          "protected_sensors": "Sensor terlindungi",
          "zones": "Zona",
          "enabled": "Aktif",
          "unavailable": "Tidak tersedia",
          "active": "Aktif",
          "users": "Pengguna",
          "admins": "Admin",
          "reachable": "Dapat dijangkau",
          "needs_attention": "Perlu perhatian",
          "unknown": "Tidak diketahui",
          "subscriptions": "Langganan",
          "available": "Tersedia",
          "paired": "Terpasang",
          "runtime": "Runtime",
          "warnings": "Peringatan",
          "invalid": "Tidak valid",
          "rules": "Aturan",
          "suspended": "Ditangguhkan",
          "write_failures": "Kegagalan penulisan",
          "blocked": "Penulisan diblokir",
          "recovery_snapshots": "Snapshot pemulihan",
          "history_pending": "Riwayat menunggu disimpan",
          "oldest_unsaved_seconds": "Perubahan tersimpan tertua",
          "unmerged_bytes": "Riwayat belum digabungkan",
          "merge_failures": "Kegagalan penggabungan",
          "cleanup_backlog": "Antrean pembersihan",
          "rf_pending": "Pembelajaran RF menunggu disimpan",
          "rf_unmerged_bytes": "Pembelajaran RF belum digabungkan",
          "rf_commit_ms": "Waktu simpan RF terakhir",
          "rf_cleanup_backlog": "Antrean pembersihan RF",
          "pending_mutation_estimated_bytes": "Ukuran perubahan belum tersimpan",
          "pending_mutation_count": "Perubahan belum tersimpan",
          "capacity_warning": "Ruang disk hampir habis",
          "capacity_available": "Pemeriksaan disk berfungsi",
          "recovery_archive_bytes": "Ukuran arsip pemulihan"
        },
        "issues": {
          "guidedTest": {
            "title": "Uji terpandu terbaru perlu ditinjau",
            "description": "{{count}} item uji gagal atau perlu ditinjau administrator.",
            "impact": "Perlindungan tidak boleh dianggap terverifikasi sepenuhnya sampai item uji tersebut diselesaikan.",
            "description_one": "{{count}} item uji gagal atau perlu ditinjau administrator."
          },
          "alarmUnavailable": {
            "title": "Runtime alarm tidak tersedia",
            "description": "Entitas alarm utama saat ini tidak dimuat.",
            "impact": "Status alarm dan tindakan keselamatan tidak dapat diandalkan sampai runtime pulih."
          },
          "transition": {
            "title": "Transisi alarm perlu ditinjau",
            "description": "Diagnostik transisi melaporkan status watchdog yang tidak konsisten atau gagal.",
            "impact": "Jeda masuk atau keluar mungkin tidak selesai seperti yang diharapkan."
          },
          "noModes": {
            "title": "Tidak ada mode alarm yang aktif",
            "description": "Perlindungan tidak dapat disiagakan karena semua mode alarm dinonaktifkan.",
            "impact": "Rumah tidak memiliki mode perlindungan siaga yang dapat dipakai."
          },
          "sensorsUnavailable": {
            "title": "{{count}} sensor aktif tidak tersedia",
            "description": "Sensor perlindungan yang dikonfigurasi hilang atau tidak tersedia di Home Assistant.",
            "impact": "Area yang terdampak mungkin tidak melaporkan aktivitas penyusupan.",
            "title_one": "{{count}} sensor aktif tidak tersedia"
          },
          "notificationTarget": {
            "title": "Target notifikasi perlu perhatian",
            "description": "Target aktif saat ini tidak tersedia ({{reason}}).",
            "impact": "Pesan alarm atau SOS yang dirutekan ke target ini mungkin tidak sampai."
          },
          "mqtt": {
            "title": "MQTT aktif tetapi tidak tersedia",
            "description": "Bridge MQTT saat ini tidak dapat memakai integrasi MQTT Home Assistant.",
            "impact": "Input dan output MQTT yang dikonfigurasi mungkin berhenti diperbarui."
          },
          "rfRuntime": {
            "title": "Runtime RF Bridge tidak aktif",
            "description": "RF Bridge terintegrasi diaktifkan tetapi tidak ada runtime yang aktif.",
            "impact": "Aktivitas sensor RF terpasang mungkin tidak sampai ke alarm."
          },
          "esphome": {
            "title": "{{name}} tidak tersedia",
            "description": "RUBISE tidak dapat memastikan perangkat ini bekerja. Perangkat yang bekerja menghubungi RUBISE setidaknya sekali semenit, dan belakangan ini tidak ada yang masuk. Home Assistant mungkin masih menampilkannya sebagai tersedia.",
            "impact": "Panel atau modul ini mungkin tidak menerima atau mengirim pembaruan alarm."
          },
          "sensorAlerts": {
            "title": "Aturan Peringatan Sensor perlu diperbaiki secara manual",
            "description": "{{count}} aturan kehilangan dependensi notifikasi yang tidak dapat dipulihkan secara otomatis.",
            "impact": "Aturan itu tidak akan mengirim peringatan sampai targetnya ditinjau.",
            "description_one": "{{count}} aturan kehilangan dependensi notifikasi yang tidak dapat dipulihkan secara otomatis."
          },
          "sensorAlertsSuspended": {
            "title": "Aturan Peringatan Sensor ditangguhkan sementara",
            "description": "{{count}} aturan menunggu perangkat notifikasi yang telah dihapus.",
            "impact": "Aturan itu tetap aman tetapi tidak dapat mengirim sampai rute yang memenuhi syarat kembali.",
            "description_one": "{{count}} aturan menunggu perangkat notifikasi yang telah dihapus."
          },
          "storage": {
            "title": "Penulisan penyimpanan kanonis gagal",
            "description": "RUBISE mendeteksi {{count}} kegagalan penulisan penyimpanan berturut-turut.",
            "impact": "Perubahan konfigurasi mungkin tidak bertahan setelah restart; segera tinjau kesehatan penyimpanan."
          },
          "backup": {
            "title": "Pemulihan cadangan gagal",
            "description": "Jurnal pemulihan terbaru melaporkan pemulihan atau rollback yang gagal.",
            "impact": "Integritas konfigurasi harus ditinjau sebelum pemulihan lain."
          },
          "checkFailed": {
            "title": "Pemeriksaan kesehatan sistem gagal",
            "description": "Satu subsistem tidak dapat menghitung kesehatannya saat ini.",
            "impact": "Hasil kesehatan lain tetap valid, tetapi status subsistem ini tidak diketahui."
          },
          "history": {
            "title": "Retensi riwayat tidak valid",
            "description": "Riwayat Alarm diaktifkan, tetapi periode retensinya tidak valid.",
            "impact": "Pembersihan atau retensi riwayat tidak dapat bekerja secara dapat diprediksi sampai pengaturan diperbaiki."
          },
          "sos": {
            "title": "SOS tidak memiliki rute notifikasi",
            "impact": "Pesan darurat tidak dapat dikirim sampai rute notifikasi dipulihkan.",
            "description": "Insiden SOS atau paksaan aktif, tetapi tidak ada target notifikasi aktif yang memenuhi syarat."
          },
          "capabilities": {
            "title": "Target tindakan alarm perlu ditinjau",
            "description": "{{count}} target tindakan aktif secara eksplisit tidak tersedia.",
            "impact": "Resep atau kontrol yang memakai target itu mungkin tidak selesai."
          },
          "phoneDeparture": {
            "title": "Profil Keberangkatan Ponsel perlu ditinjau",
            "description": "{{count}} profil Smart Arm atau lokasi memiliki dependensi yang tidak valid.",
            "impact": "Penyiagaan berbasis keberangkatan mungkin tidak berjalan sampai profil itu diperbaiki."
          },
          "cameraDetection": {
            "title": "{{count}} input deteksi kamera tidak tersedia",
            "impact": "Kanal alarm atau peringatan kamera yang terdampak tidak dapat melaporkan deteksi baru.",
            "description": "Entitas deteksi kamera yang dikonfigurasi hilang atau tidak tersedia di Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Tidak ada sensor yang melindungi rumah Anda",
            "description": "Anda punya sensor, tetapi tidak ada mode siaga aktif yang memakainya.",
            "impact": "Siaga tidak akan mendeteksi apa pun sampai ada mode yang mengawasi zona berisi sensor."
          },
          "sensorAlertsNoPhone": {
            "description": "Aturan peringatan tanpa penerima: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} perlu firmware baru",
            "description": "Firmware perangkat ini terlalu lama untuk versi RUBISE ini, jadi tidak ada yang dikirimnya sampai. Buka Pengelola ESPHome di panel RUBISE, buat ulang berkas perangkat, lalu flash.",
            "impact": "Sampai saat itu, papan tombol atau pembaca tidak dapat mengaktifkan atau menonaktifkan alarm, dan relai tidak meneruskan sensor 433 MHz-nya."
          },
          "esphomeRfSensors": {
            "title": "Sensor 433 MHz mungkin menampilkan status lama",
            "description": "Tidak ada relai yang dipastikan bekerja, jadi RUBISE tidak menerima apa pun dari sensor 433 MHz Anda ({{count}}). Setiap sensor tetap menampilkan status terakhirnya.",
            "impact": "Pintu yang terbuka bisa tampak tertutup, dan sensor ini tidak dapat memicu alarm."
          }
        },
        "details": "Detail ({{count}})",
        "noConfigured": "Tidak ada sistem yang dikonfigurasi"
      },
      "activity": {
        "title": "Aktivitas Terbaru",
        "description": "Tampilan ringan aktivitas sensor terbaru. Buka Riwayat untuk log peristiwa lengkap.",
        "empty": "Belum ada aktivitas terbaru.",
        "unknownTime": "Waktu tidak diketahui",
        "justNow": "baru saja",
        "minutesAgo": "{{count}} mnt lalu",
        "hoursAgo": "{{count}} j lalu"
      },
      "quickActions": {
        "title": "Tindakan Cepat",
        "description": "Langsung ke area pengaturan atau pengelolaan yang tepat.",
        "sensors": "Sensor",
        "sensorAlerts": "Peringatan Sensor",
        "notifications": "Notifikasi",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Pengelola ESPHome",
        "recipes": "Resep",
        "alarmCard": "Kartu Alarm",
        "history": "Riwayat",
        "guidedTest": "Jalankan uji alarm terpandu"
      }
    },
    "users": {
      "title": "Pengguna",
      "addUser": "Tambah pengguna",
      "editUser": "Edit pengguna",
      "name": "Nama",
      "role": "Peran",
      "pin": "PIN",
      "adminPin": "PIN admin",
      "adminPinAddHelp": "Diperlukan untuk mengotorisasi penambahan pengguna",
      "accountEnabled": "Akun aktif",
      "noUsers": "Belum ada pengguna yang dikonfigurasi",
      "credentials": "Kredensial",
      "credentialEnrollment": "Pendaftaran Kredensial",
      "pinLockout": "Penguncian PIN",
      "sosDuressMode": "Mode SOS / Paksaan",
      "sosSources": "Sumber SOS",
      "rfidTags": "Tag RFID",
      "fingerprints": "Sidik jari",
      "roles": {
        "admin": "Admin",
        "user": "Pengguna",
        "guest": "Tamu"
      },
      "errors": {
        "adminPinRequiredAdd": "PIN admin diperlukan untuk menambah pengguna",
        "nameRequired": "Nama wajib diisi",
        "pinRequired": "PIN wajib diisi",
        "pinMin4": "PIN minimal 4 digit",
        "addFailed": "Gagal menambah pengguna",
        "saveFailed": "Gagal menyimpan pengguna",
        "currentAdminPinRequired": "PIN admin saat ini diperlukan",
        "newPinRequired": "PIN baru wajib diisi",
        "pinsDoNotMatch": "PIN tidak cocok",
        "changePinFailed": "Gagal mengubah PIN",
        "adminPinRequiredRemove": "PIN admin diperlukan untuk menghapus pengguna",
        "removeFailed": "Gagal menghapus pengguna",
        "lockoutMaxFailures": "Kegagalan maksimum harus antara 1 dan 50",
        "lockoutInitial": "Durasi penguncian awal harus antara 1 dan 86400 detik",
        "lockoutMultiplier": "Pengali harus antara 1 dan 100",
        "confirmDefaultSosPin": "Konfirmasi PIN SOS default sebelum mengaktifkan SOS",
        "adminPinRequired": "PIN admin diperlukan",
        "sosPinMin6": "PIN SOS minimal 6 digit",
        "pickManagedSensor": "Pilih sensor terkelola terlebih dahulu",
        "managedSensorNotFound": "Sensor terkelola tidak ditemukan",
        "selectManagedPanel": "Pilih panel alarm terkelola",
        "credentialStartFailed": "Gagal memulai pendaftaran",
        "credentialUpdateFailed": "Gagal memperbarui kredensial",
        "credentialRemoveFailed": "Gagal menghapus kredensial",
        "credentialCancelFailed": "Gagal membatalkan pendaftaran",
        "fingerprint_slot_in_use": "Sidik jari lain kini memakai slot ini. Hapus yang ini dan daftarkan jari itu lagi.",
        "enrollment_active": "Pendaftaran lain masih berjalan. Batalkan dulu, atau tunggu sampai selesai."
      },
      "lockout": {
        "enable": "Aktifkan penguncian",
        "enableHelp": "Kunci akses setelah kegagalan PIN berulang",
        "logFailedAttempts": "Catat percobaan gagal",
        "logFailedAttemptsHelp": "Rekam setiap PIN gagal di riwayat aktivitas",
        "maxFailures": "Kegagalan maksimum sebelum penguncian",
        "maxFailuresHelp": "PIN salah berturut-turut yang memicu penguncian pertama",
        "initialDuration": "Durasi penguncian awal",
        "initialDurationHelp": "Berapa lama penguncian pertama berlangsung",
        "escalationMultiplier": "Pengali eskalasi",
        "escalationMultiplierHelp": "Setiap penguncian berikutnya berlangsung sekian kali lebih lama",
        "units": {
          "failures": "kegagalan",
          "seconds": "detik",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "Sumber SOS sebaiknya input khusus darurat. Jika sensor terkelola dipakai di sini, sensor itu dipindahkan ke zona SOS tersembunyi dan dikecualikan dari semua mode alarm normal.",
        "activeIncident": "Insiden aktif: {{type}} pada {{time}}",
        "noActiveIncident": "Tidak ada insiden SOS aktif",
        "enable": "Aktifkan mode SOS / Paksaan",
        "enableHelp": "Mengizinkan PIN paksaan dan sumber yang dikonfigurasi membuat insiden SOS",
        "confirmDefaultPin": "Konfirmasi PIN SOS default",
        "confirmDefaultPinHelp": "Diperlukan sebelum mengaktifkan selama PIN darurat masih memakai nilai defaultnya.",
        "enablePin": "Aktifkan PIN SOS",
        "enablePinHelp": "Kenali PIN SOS khusus untuk tindakan siaga dan matikan siaga",
        "allowDuringLockout": "Izinkan saat penguncian",
        "allowDuringLockoutHelp": "Izinkan PIN SOS dan PIN paksaan tetap berfungsi selama penguncian PIN. Setelah 3 PIN salah, semua PIN diblokir hingga penguncian berakhir.",
        "pinBehavior": "Perilaku PIN",
        "pinBehaviorHelp": "Matikan siaga senyap ditujukan untuk situasi dipaksa mematikan siaga",
        "sourceBehavior": "Perilaku sumber",
        "sourceBehaviorHelp": "SOS mandiri membiarkan status alarm tidak berubah",
        "silentDisarm": "Matikan siaga senyap",
        "standaloneSos": "SOS mandiri",
        "logIncidents": "Catat insiden SOS",
        "logIncidentsHelp": "Simpan entri di log audit SOS khusus admin",
        "requireAdminClear": "Wajibkan PIN admin untuk menghapus",
        "requireAdminClearHelp": "Jika diaktifkan, menghapus insiden memerlukan PIN admin",
        "notifyGroupsHelp": "Target untuk aturan notifikasi sos_triggered",
        "notifyDevices": "Perangkat notifikasi",
        "notifyDevicesHelp": "Target perangkat langsung untuk aturan notifikasi sos_triggered",
        "noEnabledDevices": "Tidak ada perangkat aktif",
        "noSources": "Belum ada sumber SOS yang dikonfigurasi",
        "sourceMetaManaged": "Sensor terkelola {{id}} - {{summary}}",
        "sourceMetaLegacy": "sumber lama",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Ubah PIN SOS",
        "addSource": "Tambah sumber",
        "changePinTitle": "Ubah PIN SOS",
        "newPin": "PIN SOS baru",
        "confirmPin": "Konfirmasi PIN SOS",
        "pinMinHelp": "Minimal 6 digit",
        "clearIncidentTitle": "Hapus Insiden SOS",
        "clearWarning": "Menghapus SOS mengakui insiden yang aktif.",
        "clearAdminDisabled": "Persyaratan PIN admin dinonaktifkan untuk operasi penghapusan.",
        "clearPolicyTitle": "Kebijakan Penghapusan",
        "clearPolicyWarning": "Mengubah pengaturan ini memerlukan PIN admin.",
        "addSourceTitle": "Tambah Sumber SOS",
        "editSourceTitle": "Edit Sumber SOS",
        "sourceDialogWarning": "Sumber SOS harus ditambahkan sebagai sensor terkelola terlebih dahulu di tab Sensor atau Perangkat. Pilih sensor khusus darurat di sini; sensor akan dikeluarkan dari zona normal dan ditempatkan di zona SOS tersembunyi.",
        "sourceDialogHelp": "Sensor yang dipilih dapat memicu SOS dari peristiwa RF Bridge, pengikatan entitas HA, sumber peristiwa eksternal, atau penyuntikan sensor manual/kustom selama input tersebut mengarah ke sensor terkelola ini.",
        "pickManagedSensor": "Pilih sumber sensor terkelola...",
        "noManagedSensors": "Tidak ada sensor terkelola yang tersedia. Tambahkan input darurat di Sensor atau Perangkat terlebih dahulu, lalu kembali ke sini.",
        "supportedThrough": "Didukung melalui: {{summary}}",
        "movedToTab": "Perilaku SOS dan Paksaan kini dikonfigurasi di tab SOS / Paksaan. Kredensial pengguna tetap di sini; perilaku darurat, sumber, dan alat insiden ada di alur kerja khusus.",
        "openSosTab": "Buka SOS / Paksaan"
      },
      "dialogs": {
        "changePinTitle": "Ubah PIN - {{name}}",
        "currentAdminPin": "PIN admin saat ini",
        "newPin": "PIN baru",
        "confirmNewPin": "Konfirmasi PIN baru",
        "removeUserTitle": "Hapus Pengguna - {{name}}",
        "removeUserWarning": "Ini menghapus {{name}} dari sistem secara permanen. Namanya tidak akan lagi muncul di entri log aktivitas mendatang. Untuk menjaga riwayat tetap utuh sambil mencegah akses, gunakan Edit -> nonaktifkan akun.",
        "removalAuthHelp": "Diperlukan untuk mengotorisasi penghapusan",
        "removeUser": "Hapus pengguna"
      },
      "credentialsPanel": {
        "help": "Kredensial perangkat keras mengikuti izin peran pengguna ini yang ada.",
        "addTag": "Tambah tag",
        "addRfid": "Tambah RFID",
        "addFingerprint": "Tambah sidik jari",
        "rfidTags": "Tag RFID",
        "fingerprints": "Sidik jari",
        "tagIdentities": "Identitas tag",
        "noRfid": "Tidak ada kredensial RFID yang ditetapkan.",
        "noFingerprints": "Tidak ada kredensial sidik jari yang ditetapkan.",
        "noTagIdentities": "Tidak ada identitas tag terpadu yang ditetapkan.",
        "rfidTag": "Tag RFID",
        "fingerprint": "Sidik jari",
        "tagIdentity": "Identitas tag",
        "noTagAliases": "Tanpa alias",
        "linkAlias": "Tautkan alias",
        "revokeAlias": "Cabut alias",
        "deleteAlias": "Hapus alias",
        "revoked": "Dicabut",
        "unverified": "Belum diverifikasi",
        "finger": "Jari {{id}}",
        "maskedUidUnavailable": "UID bertopeng tidak tersedia",
        "panel": "Panel {{id}}",
        "confidence": "Keyakinan {{value}}",
        "created": "Dibuat {{value}}",
        "lastUsed": "Terakhir digunakan {{value}}",
        "noActiveEnrollment": "Tidak ada pendaftaran kredensial yang aktif.",
        "fingerprintEnrollmentActive": "Pendaftaran sidik jari aktif",
        "rfidEnrollmentActive": "Pendaftaran RFID aktif",
        "tagEnrollmentActive": "Pendaftaran tag aktif",
        "enrollmentUser": "Pengguna: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Pembaca: {{reader}}",
        "enrollmentStarted": "Dimulai: {{time}}",
        "enrollmentExpires": "Berakhir: {{time}}",
        "fingerSlot": "Slot jari: {{id}}",
        "tagScanProgress": "Pemindaian tag diambil: {{count}} dari 2. Pindai tag yang sama sekali lagi untuk memverifikasinya.",
        "capturedAlias": "Alias yang diambil: {{value}}",
        "cancelEnrollment": "Batalkan pendaftaran",
        "addCredentialTitle": "Tambah {{type}} - {{user}}",
        "addTagTitle": "Tambah tag - {{user}}",
        "linkAliasTitle": "Tautkan alias - {{name}}",
        "enrollHelp": "Memulai jendela pendaftaran 3 menit pada panel alarm terkelola yang dipilih. {{event}} berikutnya akan terikat ke pengguna ini.",
        "tagEnrollHelp": "Memulai jendela pendaftaran tag terpandu. Pemindaian selama pendaftaran hanya diambil untuk pengaturan dan tidak akan menyiagakan atau mematikan siaga alarm. Pindai tag yang sama dua kali, lalu konfirmasi.",
        "linkAliasHelp": "Ini menautkan alias khusus pembaca yang baru ke identitas tag yang dipilih. Identitas dan izin yang ada tidak berubah.",
        "fingerprintCompletion": "penyelesaian pendaftaran sidik jari",
        "rfidScan": "Pemindaian tag RFID",
        "selectPanel": "Pilih panel alarm terkelola...",
        "defaultHaTagReader": "Pembaca tag Home Assistant default",
        "labelOptional": "Label (opsional)",
        "fingerprintLabelHelp": "Nama yang mudah dikenali untuk sidik jari tersimpan ini",
        "rfidLabelHelp": "Nama yang mudah dikenali untuk tag tersimpan ini",
        "tagIdentityLabelHelp": "Nama yang mudah dikenali untuk identitas tag terpadu ini",
        "startEnrollment": "Mulai pendaftaran",
        "startTagEnrollment": "Mulai pendaftaran tag",
        "starting": "Memulai...",
        "confirmTagTitle": "Konfirmasi pendaftaran tag",
        "confirmTagHelp": "Konfirmasi alias tag terverifikasi {{value}}. ID tag mentah tidak pernah ditampilkan atau disimpan di panel ini.",
        "confirmTag": "Konfirmasi tag",
        "confirming": "Mengonfirmasi...",
        "confirmTagFailed": "Gagal mengonfirmasi pendaftaran tag.",
        "tagProtection": "Perlindungan tag",
        "compositeProtected": "Dilindungi UID + NDEF",
        "compositeProtectedHelp": "Verifikasi komposit ketat memerlukan UID perangkat keras yang sama dan konten NDEF lengkap berurutan pada pembaca PN532.",
        "uidOnlyLegacy": "Hanya UID · lebih lemah",
        "uidOnlyLegacyHelp": "Kredensial lama ini hanya memverifikasi UID perangkat keras dan dapat dikloning. Pindai ulang dua kali dengan pembaca PN532 untuk meningkatkannya.",
        "compositeEnrollmentHelp": "Pembaca PN532 ini akan menyimpan sidik jari UID + NDEF lengkap yang ketat setelah dua pemindaian yang cocok.",
        "uidOnlyEnrollmentWarning": "Pembaca ini tidak dapat memverifikasi NDEF. Pendaftaran akan hanya UID dan memberikan perlindungan kloning yang lebih lemah.",
        "tagDetails": "Detail tag yang aman",
        "haUuidPresent": "UUID tag Home Assistant ada",
        "haUuidAbsent": "Tidak ada UUID tag Home Assistant",
        "uidStage": "UID perangkat keras",
        "ndefStage": "Konten NDEF",
        "haUuidStage": "UUID Home Assistant",
        "notRequired": "Tidak diperlukan",
        "revokeAliasTitle": "Cabut alias tag",
        "revokeAliasHelp": "Mencabut {{value}} menonaktifkan alias ini tetapi mempertahankan jejak audit dan catatan identitas tag.",
        "deleteAliasTitle": "Hapus alias tag",
        "deleteAliasHelp": "Menghapus {{value}} menghilangkan alias ini dari identitas. Gunakan cabut jika Anda ingin catatan nonaktif yang tetap terlihat.",
        "removeRfidTitle": "Hapus Tag RFID",
        "removeFingerprintTitle": "Hapus Sidik Jari",
        "removeHelp": "Ini menghapus {{name}}. Penghapusan sidik jari juga menghapus slot dari pembaca fisik sebelum pemetaan backend dihapus.",
        "removing": "Menghapus...",
        "cancelTitle": "Batalkan Pendaftaran Kredensial",
        "cancelHelp": "Membatalkan dari sesi yang sama biasanya tidak memerlukan PIN admin. Jika backend memintanya, masukkan di sini dan coba lagi.",
        "adminPinOptional": "PIN admin (opsional)",
        "cancelling": "Membatalkan...",
        "enrollmentErrors": {
          "wrong_reader": "Pindai dari pembaca yang dipilih.",
          "wrong_source": "Pindai dari jenis sumber yang dipilih.",
          "reader_enrollment_disabled": "Pendaftaran dinonaktifkan untuk pembaca ini.",
          "credential_value_missing": "Pemindaian tidak menyertakan nilai tag yang dapat dipakai.",
          "enrollment_mismatch": "Pemindaian kedua tidak cocok dengan pemindaian pertama. Pindai tag yang sama lagi.",
          "ndef_unavailable": "Pembaca tidak dapat membaca pesan NDEF yang diperlukan kredensial ini.",
          "ndef_malformed": "Tag mengembalikan konten NDEF yang rusak.",
          "ndef_too_large": "Pesan NDEF melebihi batas keamanan 2 KiB.",
          "reader_cannot_verify_composite": "Pembaca yang dipilih tidak dapat memverifikasi kredensial tag komposit. Gunakan pembaca PN532 dengan firmware RUBISE terbaru.",
          "ha_tag_uuid_invalid": "Pesan NDEF berisi UUID tag Home Assistant yang tidak valid.",
          "device_failed": "Modul sidik jari tidak dapat menyelesaikan pendaftaran.",
          "fingerprint_slot_owned": "Sidik jari ini sudah terdaftar untuk pengguna RUBISE. Tidak ada yang diubah.",
          "storage_write_failed": "Modul tidak dapat menyimpan templat sidik jari. Periksa modul dan coba lagi.",
          "features_not_found": "Sensor tidak dapat mengekstrak detail sidik jari yang cukup. Posisikan ulang jari dan coba lagi.",
          "sensor_error": "Sensor sidik jari menolak operasi pendaftaran. Periksa sambungannya dan coba lagi.",
          "image_too_messy": "Gambar sidik jari terlalu buram. Bersihkan sensor, posisikan ulang jari, dan coba lagi.",
          "invalid_slot": "Modul menolak slot sidik jari yang dipilih. Segarkan inventaris slot tersimpan dan coba lagi.",
          "scans_do_not_match": "Kedua pemindaian sidik jari tidak cocok. Tidak ada yang didaftarkan; coba lagi dengan jari yang sama dan posisikan ulang di antara pemindaian.",
          "wrong_reader_named": "Pemindaian itu berasal dari {{reader}}. Pindai di pembaca yang dipilih, atau batalkan dan pilih {{reader}}.",
          "wrong_reader_disabled": "Pemindaian itu berasal dari {{reader}}, yang sedang nonaktif. Batalkan, aktifkan {{reader}} di Pengikatan pembaca, lalu pilih saat mendaftar lagi.",
          "credential_used_by_action_tag": "Tag ini sudah menjalankan tindakan, jadi tidak bisa menjadi tag pribadi."
        },
        "tagVerified": "Tag terverifikasi - 2 dari 2 pemindaian yang cocok diambil.",
        "waitingForConfirmation": "Menunggu konfirmasi admin.",
        "confirmationExpiresIn": "Konfirmasi berakhir dalam: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "PIN admin tidak diterima. Tag yang diverifikasi masih menunggu konfirmasi.",
          "config_lock_required": "Otorisasi Kunci Konfigurasi diperlukan.",
          "enrollment_not_found": "Sesi pendaftaran ini sudah tidak ada. Mulai pendaftaran lagi.",
          "enrollment_not_verified": "Pindai tag yang sama dua kali sebelum mengonfirmasi.",
          "enrollment_expired": "Jendela pemindaian tag telah berakhir. Mulai pendaftaran lagi.",
          "confirmation_expired": "Jendela konfirmasi telah berakhir. Mulai pendaftaran lagi.",
          "credential_missing": "Kredensial yang diverifikasi tidak lagi tersedia. Mulai pendaftaran lagi.",
          "credential_already_assigned_same_user": "Tag ini sudah ditetapkan ke pengguna ini.",
          "credential_already_assigned_other_user": "Tag ini sudah ditetapkan ke pengguna RUBISE lain. Hapus atau pindahkan sebelum mendaftarkan lagi.",
          "user_not_found": "Pengguna yang dipilih sudah tidak ada.",
          "reader_not_found": "Pembaca tag yang dipilih sudah tidak ada.",
          "reader_disabled": "Pembaca tag yang dipilih dinonaktifkan.",
          "storage_failed": "Kredensial tidak dapat disimpan. Tag yang diverifikasi tetap tersedia; coba lagi.",
          "instance_reloaded": "Pendaftaran dibatalkan karena RUBISE Home Alarm dimuat ulang. Mulai pendaftaran lagi."
        },
        "fingerprintSavedAs": "Disimpan sebagai {{label}}.",
        "enrollmentExpiresIn": "Pendaftaran berakhir dalam: {{time}}",
        "fingerprintSuccess": "Sidik jari berhasil didaftarkan.",
        "fingerprintFailed": "Pendaftaran sidik jari berakhir: {{reason}}",
        "fingerprintProgress": "Pengambilan sidik jari {{current}} dari {{total}} diterima.",
        "fingerprintReposition": "Angkat jari Anda, posisikan ulang, dan pindai lagi.",
        "fingerprintReady": "Tempelkan jari yang sama pada sensor sebanyak {{total}} kali. Angkat dan posisikan ulang setelah setiap pengambilan yang diterima.",
        "fingerprintFinalizing": "Kedua pemindaian diterima. Memverifikasi templat tersimpan dan menyelesaikan pengikatan terlindunginya...",
        "tagReaderChoiceHelp": "Pilih pembaca tempat Anda akan memindai tag. Setelah memulai pendaftaran, pindai tag dua kali.",
        "tagScanFirst": "Pindai tag pada pembaca yang dipilih.",
        "tagReviewHelp": "Periksa detailnya, lalu mulai pendaftaran dan pindai tag dua kali pada pembaca ini.",
        "tagEnrolled": "Tag terdaftar",
        "rfidEnrolled": "Kredensial RFID terdaftar",
        "fingerprintEnrolled": "Sidik jari terdaftar",
        "enrollmentFailed": "Pendaftaran tidak selesai",
        "enrollmentEnded": "Pendaftaran berakhir: {{reason}}",
        "panelScannerGroup": "Pemindai panel alarm",
        "panelScannerBusy": "{{panel}} (sibuk)",
        "panelScannerHelp": "Panel menampilkan nama orang tersebut dan mendaftarkan kode QR, barcode, atau tag NFC berikutnya yang dibacanya. Satu pemindaian sudah cukup.",
        "copyNote": "Kode QR dan barcode yang dicetak dapat disalin. Gunakan di tempat yang risiko penyalinannya dapat diterima.",
        "panelScanTitle": "Pindai di panel alarm",
        "panelScanWaiting": "Menunggu pemindaian di {{panel}}.",
        "panelScanRegistered": "Terdaftar: {{value}}",
        "panelScanSameUser": "Orang ini sudah memiliki kode atau tag ini.",
        "panelScanOtherUser": "Kode atau tag ini sudah dimiliki orang lain. Tidak ada yang diubah.",
        "panelScanExpired": "Tidak ada yang dipindai tepat waktu.",
        "panelScanCancelled": "Permintaan pemindaian dibatalkan.",
        "panelScanAction": "Pindai di panel alarm",
        "panelScannerChoose": "Atau pindai dengan tablet panel alarm:",
        "panelScanHold": "{{panel}} sekarang meminta pemindaian untuk {{user}}. Dekatkan kode QR, barcode, atau tag NFC ke kamera atau pembaca NFC-nya.",
        "panelScanHelp": "Daftarkan kode QR, barcode, atau tag NFC dengan kamera atau pembaca NFC tablet yang menjalankan aplikasi RUBISE sebagai Panel Alarm. Satu pemindaian sudah cukup. Administrator juga dapat melakukannya di aplikasi RUBISE, di Alat → Tag.",
        "panelScanNoPanels": "Belum ada Panel Alarm yang terhubung. Beri tablet peran Panel Alarm di aplikasi RUBISE untuk memindai dengannya di sini."
      },
      "temporaryAccess": {
        "title": "Akses sementara",
        "addGuest": "Tambah tamu sementara",
        "enable": "Aktifkan akses sementara",
        "help": "Batasi pengguna ini dan semua kredensialnya pada jendela waktu. Kedaluwarsa menolak akses tetapi tidak menonaktifkan atau menghapus pengguna.",
        "starts": "Mulai",
        "ends": "Berakhir",
        "timezone": "Zona waktu",
        "quickDuration": "Durasi cepat",
        "sharedGuestWarning": "Akun tamu bersama mengurangi akurasi audit karena beberapa orang mungkin memakai PIN atau tag yang sama.",
        "quick2h": "2 jam",
        "quick4h": "4 jam",
        "quick1d": "1 hari",
        "quickWeekend": "Akhir pekan",
        "quick1w": "1 minggu",
        "credentialsFollow": "Kredensial pengguna ini mengikuti jendela akses sementara yang sama.",
        "unlimited": "Akses tanpa batas",
        "activeUntil": "Aktif hingga {{time}}",
        "startsAt": "Mulai {{time}}",
        "expiredAt": "Kedaluwarsa {{time}}",
        "status": {
          "unlimited": "Tanpa batas",
          "active": "Sementara aktif",
          "scheduled": "Terjadwal",
          "expired": "Kedaluwarsa",
          "disabled": "Nonaktif"
        },
        "errors": {
          "endRequired": "Pilih waktu berakhir untuk akses sementara",
          "invalidRange": "Waktu berakhir akses sementara harus setelah waktu mulai"
        },
        "filters": {
          "all": "Semua",
          "active": "Aktif",
          "scheduled": "Terjadwal",
          "expired": "Kedaluwarsa",
          "disabled": "Nonaktif",
          "temporary": "Hanya sementara"
        },
        "noFilterMatches": "Tidak ada pengguna yang cocok dengan filter ini"
      },
      "modern": {
        "summary": {
          "total": "Pengguna",
          "active": "Aktif",
          "expired": "Kedaluwarsa",
          "scheduled": "Terjadwal",
          "temporary": "Sementara",
          "disabled": "Nonaktif"
        },
        "status": {
          "active": "Aktif",
          "expired": "Kedaluwarsa",
          "scheduled": "Terjadwal",
          "disabled": "Nonaktif"
        },
        "noPin": "Tanpa PIN",
        "temporary": "Sementara",
        "configured": "Dikonfigurasi",
        "managePin": "Kelola PIN",
        "expandUser": "Perluas {{name}}",
        "changePin": "Ubah PIN",
        "filterLabel": "Filter pengguna",
        "search": "Cari pengguna",
        "userEnabled": "Pengguna aktif",
        "collapseUser": "Ciutkan {{name}}",
        "accessWindow": "Jendela akses",
        "userId": "ID pengguna: {{id}}",
        "currentAccess": "Akses saat ini",
        "notConfigured": "Belum dikonfigurasi",
        "lockoutPolicy": "Kebijakan penguncian",
        "pinConfigured": "PIN dikonfigurasi",
        "securityStatus": "Status keamanan",
        "credentialSummary": "{{count}} kredensial",
        "credentialAccess": "Akses kredensial",
        "accessPermissions": "Akses dan izin",
        "noCredentials": "Tidak ada kredensial yang ditetapkan",
        "sharedLockoutPolicy": "Memakai kebijakan penguncian PIN sistem",
        "removalImpact": "Kredensial yang terdampak penghapusan pengguna",
        "noMatches": "Tidak ada pengguna yang cocok dengan filter atau pencarian ini.",
        "roleDescriptions": {
          "guest": "Akses alarm terbatas sesuai peran yang dikonfigurasi dan jendela akses.",
          "user": "Akses kontrol alarm standar sesuai izin peran yang dikonfigurasi.",
          "admin": "Akses penuh ke konfigurasi dan kontrol alarm, sesuai persyaratan PIN dan Kunci Konfigurasi. Profil Admin dapat mengubah setiap pengaturan dan membuka konfigurasi dari aplikasi. Untuk penggunaan sehari-hari, tetapkan profil Pengguna."
        },
        "roleChangeWarning": "Mengubah peran dari {{from}} ke {{to}} mengubah apa yang dapat diotorisasi pengguna ini.",
        "pinInactiveHelp": "PIN ini tetap tersimpan tetapi tidak dapat mengotorisasi tindakan selama pengguna tidak aktif.",
        "securitySummary": "Akses saat ini {{status}}. {{count}} kredensial perangkat keras mewarisi peran dan jendela akses pengguna ini.",
        "noCredentialsHelp": "Tambahkan tag, kredensial RFID, atau sidik jari agar pembaca tepercaya yang kompatibel dapat mengenali pengguna ini.",
        "disableWarning": "Menonaktifkan pengguna ini segera mencegah PIN dan kredensialnya mengotorisasi tindakan alarm.",
        "subtitle": "Kelola izin pengguna, PIN, akses sementara, dan kredensial seperti tag, RFID, dan sidik jari.",
        "pinSecurityHelp": "PIN mengotorisasi tindakan alarm yang didukung dan tetap tunduk pada penguncian PIN serta status akses pengguna ini.",
        "summaryLabel": "Ringkasan akses pengguna",
        "editUser": "Edit pengguna",
        "authentication": "Autentikasi",
        "setPin": "Atur PIN",
        "adminManagementNote": "Profil Admin dapat mengubah setiap pengaturan dan membuka konfigurasi dari aplikasi. Untuk penggunaan sehari-hari, tetapkan profil Pengguna.",
        "credentialSummary_one": "{{count}} kredensial"
      },
      "credentialsManager": {
        "usersTab": "Pengguna",
        "credentialsTab": "Kredensial",
        "summary": {
          "total": "Total",
          "enabled": "Aktif",
          "disabled": "Nonaktif",
          "fingerprint": "Sidik jari",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Tag tindakan"
        },
        "filterBySource": "Filter menurut sumber",
        "filters": {
          "fingerprint": "Sidik jari",
          "active": "Aktif",
          "signed_out": "Keluar",
          "disabled": "Nonaktif",
          "expired": "Kedaluwarsa",
          "needs_attention": "Perlu perhatian",
          "all": "Semua kredensial",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Menjalankan tindakan"
        },
        "types": {
          "fingerprint": "Sidik jari",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Menjalankan tindakan"
        },
        "status": {
          "active": "Aktif",
          "signed_out": "Keluar",
          "disabled": "Nonaktif",
          "revoked": "Dicabut",
          "expired": "Kedaluwarsa",
          "scheduled": "Terjadwal",
          "needs_attention": "Perlu perhatian",
          "confirmed": "Dikonfirmasi",
          "pending_cleanup": "Pembersihan tertunda",
          "offline": "Pembaca offline"
        },
        "continue": "Lanjutkan",
        "created": "Dibuat",
        "confirmAction": "Konfirmasi",
        "owner": "Pemilik",
        "aliases": "Alias",
        "allUsers": "Semua pengguna",
        "lastUsed": "Terakhir digunakan",
        "allReaders": "Semua pembaca",
        "allSources": "Semua sumber",
        "lastReader": "Pembaca terakhir",
        "neverUsed": "Belum pernah digunakan",
        "chooseUser": "Pilih pengguna",
        "addCredential": "Tambah kredensial",
        "filterByUser": "Filter menurut pengguna",
        "testCredential": "Uji kesiapan",
        "credentialType": "Jenis kredensial",
        "allowedActions": "Tindakan yang diizinkan",
        "readerBindings": "Pengikatan pembaca",
        "effectiveStatus": "Status efektif",
        "actionTitles": {
          "enable": "Aktifkan kredensial",
          "delete": "Hapus kredensial",
          "binding_enable": "Aktifkan pengikatan pembaca",
          "binding_disable": "Nonaktifkan pengikatan pembaca",
          "disable": "Nonaktifkan kredensial",
          "policy": "Edit kebijakan otorisasi"
        },
        "title": "Pengelola Kredensial",
        "manageUser": "Kelola kredensial",
        "summaryLabel": "Ringkasan kredensial",
        "search": "Cari kredensial",
        "userAccess": "Jendela akses pengguna",
        "hardwareAuthority": "Kepemilikan perangkat keras",
        "identityDetails": "Identitas dan akses",
        "attentionOnly": "Hanya yang perlu perhatian",
        "fingerprintBinding": "{{reader}} · templat {{slot}}",
        "navigationLabel": "Pengguna dan kredensial",
        "anyReader": "Pembaca mana pun yang kompatibel",
        "filterByTypeStatus": "Filter menurut jenis atau status",
        "activity": "Aktivitas terbaru dan uji",
        "expandCredential": "Perluas detail kredensial",
        "collapseCredential": "Ciutkan detail kredensial",
        "inheritRole": "Mewarisi izin peran pengguna",
        "noActivity": "Tidak ada aktivitas kredensial terbaru.",
        "security": "Keamanan dan otoritas perangkat keras",
        "testing": "Memeriksa kesiapan kredensial...",
        "testFailed": "Uji kesiapan kredensial gagal.",
        "empty": "Tidak ada kredensial yang cocok dengan filter ini.",
        "actionHelp": {
          "binding_enable": "Aktifkan pengikatan perangkat keras ini untuk {{name}}.",
          "disable": "Nonaktifkan {{name}} tanpa menghapus alias atau pengikatan perangkat kerasnya.",
          "delete": "Hapus {{name}} secara permanen. Pengikatan perangkat keras harus dihapus terlebih dahulu.",
          "binding_disable": "Nonaktifkan pengikatan perangkat keras ini tanpa menghapus templat perangkat.",
          "enable": "Aktifkan {{name}} dan izinkan mengikuti kebijakan akses pemilik saat ini.",
          "policy": "Pilih perilaku {{name}} setelah pemindaian berhasil. Penimpaan ini diutamakan daripada default sistem kecuali pengikatan khusus pembaca menimpanya."
        },
        "noAliases": "Tidak ada alias yang tertaut ke identitas ini.",
        "noBindings": "Tidak ada pengikatan pembaca perangkat keras yang tertaut.",
        "chooseUserError": "Pilih pengguna pemilik kredensial ini.",
        "emptyHelp": "Hapus filter atau tambahkan kredensial non-PIN.",
        "testNeedsAttention": "Belum siap: {{status}}. Tidak ada tindakan alarm yang dilakukan.",
        "userSummary": "{{total}} total · {{tag}} tag · {{rfid}} RFID · {{fingerprint}} sidik jari",
        "testReady": "Siap. Uji ini tidak menyiagakan, mematikan siaga, atau mengautentikasi tindakan apa pun.",
        "userSummaryHelp": "PIN tetap terpisah. Tag, kredensial RFID, dan sidik jari dikelola secara terpusat.",
        "subtitle": "Kelola identitas non-PIN, alias, pengikatan pembaca, akses, pendaftaran, dan aktivitas kredensial terbaru di satu tempat.",
        "hardwareAuthorityHelp": "RUBISE memiliki kredensial logis dan kebijakan akses. Pembaca atau perangkat ESPHome tetap memiliki templat sidik jari/RFID fisiknya.",
        "readerBinding": "Pengikatan pembaca",
        "filterByReader": "Filter menurut pembaca",
        "aliasBindingSummary": "Alias: {{aliases}} · Pengikatan pembaca: {{bindings}}",
        "authorization": {
          "behavior": "Perilaku",
          "authenticationPolicy": "Kebijakan autentikasi",
          "directAction": "Tindakan langsung",
          "addBinding": "Tambah pengikatan",
          "scope": "Cakupan izin",
          "readerTrust": "Kepercayaan pembaca",
          "chooseReader": "Pilih pembaca",
          "chooseCredential": "Pilih kredensial",
          "directActionType": "Jenis tindakan langsung",
          "systemDefaults": "Default aman sistem",
          "editPolicy": "Kebijakan otorisasi",
          "disarmedAction": "Tindakan saat siaga mati",
          "controlSurfaces": "Permukaan kontrol yang diizinkan",
          "window": "Jendela otorisasi (detik)",
          "readerOverrides": "Penimpaan kredensial dan pembaca",
          "noOverrides": "Tidak ada penimpaan pembaca khusus kredensial.",
          "systemDefaultsHelp": "Dipakai hanya jika tidak ada kredensial maupun pengikatan pembaca yang memilih perilaku."
        },
        "help": {
          "precedenceTitle": "Prioritas kebijakan",
          "privacyTitle": "Privasi dan keselamatan",
          "trustTitle": "Kepercayaan pembaca adalah batas atas",
          "title": "Panduan otorisasi kredensial",
          "directActionTitle": "Tindakan langsung dan sadar status",
          "ownershipTitle": "Identitas dan kepemilikan perangkat keras",
          "nextActionTitle": "Otorisasi tindakan berikutnya sekali pakai",
          "intro": "Pengelola Kredensial adalah satu-satunya tempat RUBISE menetapkan kredensial non-PIN dan menentukan apa yang boleh dilakukan oleh presentasi yang berhasil.",
          "trustBody": "Kepercayaan membatasi otoritas maksimum yang dapat dijalankan pembaca. Kepercayaan tidak pernah memilih Hanya Identifikasi, Otorisasi Tindakan Berikutnya, atau Tindakan Langsung dengan sendirinya.",
          "precedenceBody": "Penimpaan kredensial-dan-pembaca yang aktif menang lebih dulu, lalu default kredensial, lalu default sistem. Bidang yang diwarisi dilanjutkan ke tingkat berikutnya.",
          "ownershipBody": "RUBISE memiliki identitas logis, alias, akses, dan otorisasi. Halaman MQTT, ESPHome, dan Home Assistant hanya memiliki transpor pembaca atau konfigurasi perangkat keras fisik.",
          "directActionBody": "Tindakan Langsung langsung memakai alur alarm normal. Mode sadar status menyiagakan hanya saat siaga mati dan meminta mematikan siaga saat tertunda, terpicu, atau siaga. Status alarm yang tidak diketahui tidak melakukan tindakan apa pun.",
          "nextActionBody": "Otorisasi Tindakan Berikutnya membuat satu persetujuan dalam memori untuk permukaan kontrol dan jendela waktu yang dikonfigurasi. Percobaan pertama yang cocok dan diizinkan akan menggunakannya. Persetujuan dihapus saat dimuat ulang dan tidak pernah disimpan di cadangan.",
          "privacyBody": "Data publik hanya berisi alias bertopeng dan aktivitas yang aman. PIN, UID mentah, templat sidik jari, rahasia, dan persetujuan runtime tidak pernah ditampilkan di sini. Semua tindakan tetap menegakkan akses pengguna, izin, status alarm, dan pemeriksaan sensor."
        },
        "enrollmentHelp": "Mulai pendaftaran terpandu, tunjukkan kredensial ke pembaca yang dipilih, lalu ikuti hitung mundur langsung dan langkah konfirmasi.",
        "userGroupSummary": "{{count}} kredensial · {{active}} aktif",
        "userGroupSummary_one": "{{count}} kredensial · {{active}} aktif",
        "userGroupAttention": "{{count}} perlu perhatian",
        "userGroupAttention_one": "{{count}} perlu perhatian"
      },
      "profileAuth": {
        "setupRequired": "Perlu pengaturan",
        "configured": "Dikonfigurasi",
        "allowed": "Diizinkan",
        "unlink": "Putuskan tautan",
        "password": "Kata sandi",
        "haUser": "Pengguna Home Assistant",
        "linkHaUser": "Tautkan pengguna HA",
        "pinLogin": "Login PIN",
        "resetPassword": "Atur ulang kata sandi",
        "heading": "Login profil - {{name}}",
        "personalActivation": "Aktivasi ponsel pribadi",
        "setupCodeTitle": "Kode pengaturan kata sandi sekali pakai",
        "noLinks": "Tidak ada pengguna Home Assistant yang tertaut.",
        "adminApprovalRequired": "Perlu persetujuan administrator",
        "personalRegistration": "Izinkan pendaftaran ponsel pribadi",
        "setupCodeHelp": "Kode ini hanya ditampilkan sekali dan kedaluwarsa dalam 15 menit.",
        "personalRegistrationHelp": "Pengguna dapat mengaktifkan ponsel pribadi baru. Ponsel yang sudah ada tidak dicabut saat ini dinonaktifkan.",
        "haLinkWarning": "Siapa pun yang dapat masuk ke akun Home Assistant bersama dapat otomatis mengakses profil RUBISE ini dari perangkat pribadi yang disetujui.",
        "passwordRequired": "Memerlukan kata sandi aplikasi. Administrator tidak dapat masuk ke aplikasi dengan PIN alarm mereka; atur ulang kata sandi untuk memberi mereka kode pengaturan sekali pakai.",
        "open": "Login profil"
      },
      "absence": {
        "open": "Tidak di rumah…",
        "manage": "Ketidakhadiran…",
        "badge": "Tidak di rumah",
        "badgeUntil": "Tidak di rumah sampai {until}",
        "dialogTitle": "{name} sedang pergi",
        "explain": "Tandai seseorang sebagai Tidak di rumah selama mereka pergi, misalnya dalam perjalanan. Semuanya kembali sendiri saat ketidakhadiran berakhir.",
        "effectAlerts": "Ponsel mereka tidak menerima notifikasi alarm.",
        "effectDeparture": "Keberangkatan ponsel mengabaikan mereka: aturan keberangkatan mereka sendiri dijeda, dan mereka tidak pernah menghalangi atau menunda penyiagaan untuk yang lain.",
        "effectSos": "Peringatan SOS dan paksaan tetap sampai kepada mereka jika mereka penerima SOS.",
        "effectApp": "Mereka tetap dapat membuka aplikasi, melihat alarm, dan memakai PIN mereka.",
        "untilDate": "Sampai tanggal dan waktu tertentu",
        "until": "Tidak di rumah sampai",
        "untilTurnedOff": "Sampai seseorang mengakhirinya",
        "pinHelp": "PIN administrator diperlukan untuk memulai, mengubah, atau mengakhiri ketidakhadiran.",
        "pinRequired": "Masukkan PIN administrator.",
        "untilInvalid": "Pilih tanggal dan waktu yang valid.",
        "untilPast": "Waktu berakhir harus di masa depan.",
        "noAdminWarning": "Semua administrator akan tidak di rumah, sehingga tidak ada yang menerima peringatan keamanan seperti percobaan PIN yang gagal.",
        "start": "Tandai sebagai tidak di rumah",
        "update": "Simpan perubahan",
        "end": "Akhiri ketidakhadiran",
        "saveFailed": "Ketidakhadiran tidak dapat disimpan.",
        "badgeOnHold": "Tidak di rumah · ditahan",
        "householdOnHold": "Semua anggota rumah tangga akan ditandai Tidak di rumah, sehingga status Tidak di rumah ditahan: peringatan alarm tetap sampai kepada semua orang, termasuk mereka, sampai ketidakhadiran satu orang berakhir. Untuk perjalanan saat semua orang pergi, siagakan Keluar atau Liburan.",
        "householdUncovered": "Semua anggota rumah tangga akan ditandai Tidak di rumah dan pengaman rumah tangga nonaktif, sehingga tidak ada yang diberi tahu jika alarm berbunyi. Untuk perjalanan saat semua orang pergi, siagakan Keluar atau Liburan.",
        "onHoldNow": "Semua anggota rumah tangga ditandai Tidak di rumah, sehingga status Tidak di rumah ditahan: peringatan alarm sampai kepada semua orang sampai ketidakhadiran satu orang berakhir.",
        "householdUncoveredNow": "Semua anggota rumah tangga ditandai Tidak di rumah dan pengaman rumah tangga nonaktif: tidak ada yang diberi tahu jika alarm berbunyi.",
        "safeguardTitle": "Anggota rumah tangga yang tidak di rumah",
        "safeguardExplain": "Status Tidak di rumah hanya pernah diatur secara manual. Pengaman rumah tangga: jika semua orang yang memiliki ponsel atau target notifikasi di RUBISE ditandai Tidak di rumah, status Tidak di rumah ditahan dan peringatan alarm tetap sampai kepada semua orang. Mengubah ini memerlukan PIN administrator.",
        "safeguardOn": "Pengaman rumah tangga aktif",
        "safeguardOff": "Pengaman rumah tangga nonaktif",
        "safeguardTurnOn": "Aktifkan pengaman rumah tangga",
        "safeguardTurnOff": "Nonaktifkan pengaman rumah tangga",
        "safeguardOffWarning": "Jika pengaman nonaktif, menandai semua orang Tidak di rumah berarti tidak ada yang diberi tahu jika alarm berbunyi."
      },
      "pinRule": "PIN terdiri dari 4 hingga 10 digit.",
      "guestCannotDisarm": "Tamu dapat menyiagakan, tetapi tidak dapat mematikan siaga. Pilih Pengguna jika ia perlu masuk saat alarm aktif."
    },
    "modes": {
      "title": "Mode",
      "labels": {
        "disarmed": "Tidak siaga",
        "armed_home": "Siaga di rumah",
        "armed_away": "Siaga keluar",
        "armed_night": "Siaga malam",
        "armed_vacation": "Siaga liburan",
        "armed_custom_bypass": "Bypass kustom",
        "triggered": "Terpicu",
        "pending": "Tertunda",
        "arming": "Menyiagakan",
        "arming_home": "Menyiagakan di rumah",
        "arming_away": "Menyiagakan keluar",
        "sos_triggered": "SOS / Paksaan terpicu",
        "sos_cleared": "SOS / Paksaan dibatalkan"
      },
      "exitDelay": "Jeda keluar",
      "entryDelay": "Jeda masuk",
      "triggerDelay": "Jeda pemicu",
      "enabled": "Mode aktif",
      "fields": {
        "modeLabel": "Label mode",
        "modeLabelDescription": "Nama kustom opsional yang ditampilkan di panel dan Smart Alarm Card. Biarkan kosong untuk memakai default terjemahan bahasa yang dipilih.",
        "triggerType": "Jenis pemicu",
        "triggerTypeDescription": "Instan memicu alarm seketika. Jeda masuk memberi Anda waktu untuk menonaktifkan siaga sebelum alarm berbunyi.",
        "exitDelaySeconds": "Jeda keluar (detik)",
        "exitDelayDescription": "Waktu untuk keluar sebelum mode ini menjadi siaga.",
        "entryDelaySeconds": "Waktu untuk mematikan siaga setelah zona jeda masuk terpicu.",
        "triggerTimeoutSeconds": "Batas waktu pemicu (detik)",
        "triggerTimeoutDescription": "Berapa lama alarm dapat tetap terpicu sebelum diatur ulang otomatis.",
        "autoResetAfterTimeout": "Atur ulang otomatis setelah batas waktu",
        "autoResetDescription": "Jika nonaktif, alarm tetap terpicu sampai siaga dimatikan.",
        "activeZonesAndDelays": "Zona aktif",
        "excludedSensors": "Pengecualian sensor",
        "excludedSensorsDescription": "Kecualikan sensor tertentu dari mode ini hanya jika pemilihan zona tidak cukup.",
        "delay": "Jeda",
        "delayMinusOne": "Gunakan jeda mode",
        "zoneDelayDescription": "Pilih zona mana yang dilindungi dalam mode ini.",
        "useTranslatedDefault": "Gunakan default terjemahan"
      },
      "triggerTypes": {
        "instant": "Instan",
        "entry": "Jeda masuk"
      },
      "delays": {
        "title": "Waktu",
        "edit": "Atur waktu keluar, waktu masuk, dan durasi alarm.",
        "exitDelay": "Jeda keluar",
        "entryDelay": "Jeda masuk",
        "triggerTimeout": "Batas waktu pemicu",
        "autoReset": "Atur ulang otomatis setelah batas waktu",
        "summary": "Keluar: {exit} dtk · Masuk: {entry} dtk · Batas waktu pemicu: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm tetap terpicu sampai siaga dimatikan.",
        "untilDisarmed": "Sampai siaga dimatikan"
      },
      "zoneDelays": {
        "title": "Jeda zona",
        "description": "Atur jeda masuk yang berbeda untuk zona tertentu.",
        "edit": "Edit jeda zona",
        "useModeDefault": "Gunakan jeda mode",
        "instant": "Instan",
        "custom": "Jeda kustom",
        "customSeconds": "Detik jeda kustom",
        "inactive": "Tidak aktif",
        "summary": {
          "default": "Memakai jeda mode",
          "instant": "Instan",
          "custom": "Jeda kustom: {seconds} dtk"
        },
        "validation": {
          "invalid": "Masukkan jeda kustom dalam detik."
        },
        "sharedSensorHelp": "Jika sebuah sensor termasuk dalam beberapa zona aktif, setiap zona yang memuatnya harus memberikan jeda efektif yang sama. Samakan jeda zona tersebut sebelum menyimpan mode."
      },
      "sections": {
        "timing": "Waktu",
        "protection": "Perlindungan",
        "zoneDelays": "Jeda zona",
        "identity": "Identitas mode",
        "exceptions": "Pengecualian sensor",
        "impact": "Dampak konfigurasi",
        "identityHelp": "Atur label tampilan dan pilih apakah aktivitas sensor yang dilindungi langsung memicu alarm atau memulai jeda masuk.",
        "impactHelp": "Angka ini menggambarkan sensor yang berpotensi dilindungi berdasarkan konfigurasi saat ini. Ketersediaan langsung dan kondisi alarm dievaluasi saat mode digunakan.",
        "notifications": "Notifikasi alarm",
        "notificationsHelp": "Pilih tingkat keparahan yang dipakai saat mode ini terpicu dan untuk pengingat masih terpicu berikutnya. Jeda Masuk dan notifikasi lain tetap memakai kebijakannya sendiri."
      },
      "summary": {
        "modes": "Mode",
        "zonesUsed": "Zona digunakan",
        "enabled": "Mode aktif",
        "customDelays": "Jeda kustom",
        "exceptions": "Pengecualian sensor",
        "label": "Ringkasan konfigurasi mode"
      },
      "card": {
        "emptyZone": "Zona kosong",
        "sensorCount": "{{count}} sensor",
        "exceptionCount": "{{count}} pengecualian",
        "zoneCount": "{{count}} zona aktif",
        "customDelayCount": "{{count}} jeda kustom",
        "noProtectedZones": "Tidak ada zona yang dilindungi",
        "activeExceptions": "Pengecualian di zona aktif",
        "includesUnassigned": "Termasuk sensor yang belum ditetapkan",
        "potentiallyProtected": "Sensor yang berpotensi dilindungi",
        "noSensorsConfigured": "Tidak ada sensor yang tersedia untuk pengecualian khusus mode.",
        "redundantException": "Saat ini tidak berada di zona aktif; disimpan untuk konfigurasi mendatang",
        "alwaysOnSensor": "Berada di zona Selalu aktif; selalu aktif",
        "activateZoneForDelay": "Aktifkan zona di Perlindungan sebelum mengatur jeda khusus zona.",
        "noZonesConfigured": "Belum ada zona perlindungan yang dikonfigurasi. Buat zona sebelum mengandalkan mode ini.",
        "noProtectedZonesHelp": "Mode ini saat ini tidak memiliki zona perlindungan aktif. Mode ini dapat disiagakan, tetapi sensor zona normal tidak akan memicunya.",
        "unassignedWarning": "Sensor yang belum ditetapkan disertakan. Sensor baru atau yang belum tertata dapat memengaruhi mode ini sampai ditetapkan ke zona normal.",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount_one": "{{count}} pengecualian",
        "zoneCount_one": "{{count}} zona aktif"
      },
      "expand": "Perluas detail mode",
      "collapse": "Ciutkan detail mode",
      "subtitle": "Bandingkan dan atur cara setiap mode siaga melindungi zona, menangani waktu, dan mengecualikan sensor tertentu.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Peringatan",
          "critical": "Kritis",
          "emergency": "Darurat",
          "device_default": "Gunakan default perangkat notifikasi"
        },
        "cardSummary": "Notifikasi: {{severity}}",
        "help": {
          "info": "Memakai perilaku Info yang dikonfigurasi pada setiap tujuan.",
          "warning": "Memakai perilaku Peringatan yang dikonfigurasi pada setiap tujuan.",
          "device_default": "Setiap tujuan memakai mode notifikasi defaultnya sendiri kecuali Editor Pesan menimpanya secara eksplisit.",
          "emergency": "Memakai perilaku Darurat yang dikonfigurasi pada setiap tujuan. Ini dapat memakai perlakuan pengiriman terkuat yang dikonfigurasi.",
          "critical": "Memakai perilaku Kritis yang dikonfigurasi pada setiap tujuan. Tinjau pengaturan suara dan penimpaan volume sebelum mengandalkannya."
        },
        "description": "Berlaku untuk notifikasi Alarm Terpicu dan Pengingat Masih Terpicu bagi insiden yang dimulai dalam mode ini. Perilaku pengiriman Editor Pesan yang eksplisit diutamakan.",
        "label": "Tingkat keparahan notifikasi alarm"
      },
      "sharedZones": "Dibagikan di semua zona",
      "openSensors": {
        "title": "Pintu dan jendela yang terbuka",
        "description": "Apa yang dilakukan RUBISE saat pintu, jendela, atau kontak lain terbuka ketika menyiagakan. Sensor gerak tidak diperiksa.",
        "promptLabel": "Saat Anda menyiagakan dari Smart Alarm Card",
        "prompt": {
          "confirm": "Minta konfirmasi",
          "confirmHelp": "Tampilkan sensor yang terbuka dan siagakan hanya setelah Anda memilih Tetap siagakan.",
          "warn": "Siagakan, lalu beri peringatan",
          "warnHelp": "Langsung siagakan dan tampilkan sensor mana yang terbuka."
        },
        "armedLabel": "Jika sensor masih terbuka saat alarm disiagakan",
        "armed": {
          "bypass": "Lewati sampai tertutup",
          "bypassHelp": "Alarm disiagakan, mengirim notifikasi Siaga dengan sensor terbuka, dan mengabaikan sensor itu sampai tertutup. Setelah itu sensor dilindungi seperti biasa.",
          "violation": "Perlakukan sebagai pembukaan",
          "violationHelp": "Sensor masuk yang terbuka memulai jeda masuk dan sensor instan yang terbuka memicu alarm, seolah-olah baru saja dibuka."
        },
        "unattendedNote": "Jadwal, keberangkatan ponsel, MQTT, tag NFC, serta HomeKit atau Google tidak dapat menanyakan, sehingga langsung menyiagakan dan memberi peringatan. Widget aplikasi dan tombol notifikasi juga menyiagakan dan memberi peringatan.",
        "allowedTitle": "Boleh terbuka",
        "allowedDescription": "Kontak yang boleh tetap terbuka dalam mode ini, seperti pintu kamar tidur saat malam. Kontak ini tidak pernah dilaporkan, dan selama terbuka tetap dilewati sampai tertutup.",
        "notProtectedInMode": "tidak dilindungi dalam mode ini",
        "noContacts": "Tidak ada sensor pintu, jendela, atau kontak yang dikonfigurasi."
      }
    },
    "zones": {
      "title": "Zona",
      "addZone": "Tambah zona",
      "editZone": "Edit zona",
      "noZones": "Belum ada zona yang dikonfigurasi",
      "zoneName": "Nama zona",
      "zoneNameRequired": "Nama zona wajib diisi",
      "options": {
        "title": "Perilaku zona"
      },
      "alwaysOn": {
        "label": "Selalu aktif (24 jam)",
        "help": "Sensor di zona ini langsung memicu alarm dalam setiap status, termasuk Tidak siaga dan saat jeda keluar atau masuk. Tidak ada mode yang dapat mematikannya. Gunakan untuk sensor gas, air, atau sabotase yang harus membunyikan sirene.",
        "warning": "Alarm, sirene, dan Reaksi Alarm akan berbunyi siang dan malam, termasuk saat Anda di rumah dan siaga dimatikan. Tambahkan hanya sensor yang harus selalu membunyikan alarm.",
        "badge": "Selalu aktif",
        "impact": "Instan dalam setiap status, termasuk Tidak siaga"
      },
      "confirmation": {
        "label": "Perlu sensor kedua",
        "help": "Satu sensor saja tidak memicu alarm. Sensor lain di zona ini juga harus terpicu dalam jendela waktu. Mengurangi alarm palsu dari satu sensor yang rusak atau terlalu sensitif.",
        "notWithAlwaysOn": "Tidak tersedia untuk zona Selalu aktif, yang langsung memicu alarm.",
        "window": "Jendela konfirmasi",
        "note": "Satu pemicuan saja hanya dicatat di riwayat. Satu kontak pintu di zona ini tidak akan memicu alarm dengan sendirinya.",
        "needsTwo": "Konfirmasi dua sensor memerlukan setidaknya dua sensor di zona.",
        "windowRange": "Jendela konfirmasi harus 10 hingga 600 detik.",
        "badge": "Sensor kedua dalam {seconds} dtk"
      },
      "deleteZone": "Hapus zona",
      "sensorsInZone": "Sensor di zona ini",
      "noSensorsDiscovered": "Belum ada sensor yang ditemukan",
      "assignedSensors": "Sensor yang ditetapkan",
      "sensorCount": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensor tidak berada di zona mana pun",
      "builtin": {
        "entrance": "Pintu masuk",
        "perimeter": "Perimeter",
        "interior": "Dalam ruangan",
        "unassigned": "Belum ditetapkan"
      },
      "summary": {
        "zones": "Zona",
        "empty": "Zona kosong",
        "assigned": "Sensor yang ditetapkan",
        "unassigned": "Sensor belum ditetapkan",
        "label": "Ringkasan konfigurasi zona"
      },
      "instant": "Instan",
      "modeImpact": "Dampak pada mode",
      "entryDelay": "Jeda masuk",
      "deleteDialog": {
        "title": "Hapus zona",
        "confirm": "Hapus zona",
        "delays": "Referensi jeda kustom",
        "sensors": "Sensor tanpa zona lain menjadi belum ditetapkan",
        "modes": "Mode aktif memakai zona ini",
        "question": "Hapus {{zone}}? Tinjau dampaknya sebelum melanjutkan.",
        "result": "Sensornya sendiri tetap disimpan. Sensor menjadi belum ditetapkan hanya jika tidak memiliki keanggotaan zona normal lain. Mode alarm dan pengaturan waktu tidak berubah."
      },
      "reviewModes": "Tinjau mode",
      "customDelay": "Kustom {{seconds}} dtk",
      "zoneIdentity": "Identitas zona",
      "manageSensors": "Kelola sensor",
      "assignSensors": "Tetapkan sensor",
      "modeCount": "{{count}} mode aktif",
      "notUsedByModesShort": "Tidak dipakai mode",
      "noSensors": "Belum ada sensor yang ditetapkan",
      "expand": "Perluas detail zona",
      "entryDelayCount": "{{count}} dengan jeda masuk",
      "collapse": "Ciutkan detail zona",
      "emptyState": {
        "title": "Buat zona perlindungan pertama Anda",
        "body": "Zona mengelompokkan sensor ke dalam area yang dapat dilindungi mode siaga. Tambahkan zona sekarang, lalu tetapkan sensor yang ditemukan."
      },
      "unassignedEmpty": "Semua sensor yang ditemukan sudah ditetapkan",
      "notUsedByModes": "Zona ini tidak dipakai oleh mode siaga yang aktif.",
      "unassignedHelp": "Sensor baru yang belum ditetapkan akan muncul di sini.",
      "emptyZoneHelp": "Tetapkan sensor sekarang atau biarkan zona ini siap untuk perangkat mendatang.",
      "modeImpactHelp": "Perubahan keanggotaan zona memengaruhi setiap mode aktif yang melindungi zona ini.",
      "sensorPickerHelp": "Pilih sensor yang dilindungi zona ini. Sebuah sensor boleh termasuk dalam lebih dari satu zona normal.",
      "subtitle": "Atur sensor alarm ke dalam area perlindungan yang jelas dan tinjau bagaimana setiap zona berperan dalam mode siaga.",
      "membershipWarning": "Mengubah keanggotaan memengaruhi {{count}} mode aktif yang memakai zona ini. Tinjau perlindungannya setelah menyimpan.",
      "unassignedWarning": "Sensor ini tidak punya zona, jadi dihitung di setiap mode siaga. Pilih zona untuk masing-masing.",
      "overlapReview": {
        "back": "Kembali",
        "memberships": "Zona: {{zones}}",
        "confirm": "Konfirmasi keanggotaan bersama",
        "delayConflictTitle": "Samakan jeda zona sebelum menyimpan",
        "title": "Konfirmasi keanggotaan sensor bersama",
        "modes": "Mode yang mungkin terdampak: {{modes}}",
        "delayConflict": "{{sensor}} memiliki jeda efektif yang bertentangan di {{mode}}: {{zones}}.",
        "body": "Sensor ini sudah termasuk dalam zona normal lain. Tinjau perlindungan bersama sebelum menyimpan.",
        "warning": "Mengaktifkan zona mana pun yang berisi sensor bersama akan melindungi sensor fisik itu. Satu peristiwa hanya dievaluasi sekali."
      },
      "alsoBelongsTo": "Juga termasuk dalam {{zones}}",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription_one": "{{count}} sensor tidak berada di zona mana pun",
      "modeCount_one": "{{count}} mode aktif",
      "chooseZone": "Pilih zona",
      "elsewhere": {
        "updated": "Zona ini baru saja diubah di tempat lain. Perubahan itu sekarang juga ditampilkan di sini.",
        "conflict": "Ini juga diubah di tempat lain: {{changes}}. Menyimpan akan mempertahankan versi Anda.",
        "deleted": "Zona ini dihapus di tempat lain. Tutup jendela ini untuk melanjutkan."
      },
      "alertOnlyMember": "Saat ini khusus peringatan: sensor memberi tahu, tetapi tidak membunyikan alarm. Centang untuk memindahkannya ke zona ini.",
      "zoneNameTaken": "Sudah ada zona bernama \"{{name}}\". Pilih nama lain."
    },
    "sensorTypes": {
      "door": "Pintu",
      "contact": "Kontak",
      "window": "Jendela",
      "pir": "Gerakan (PIR)",
      "motion": "Gerakan",
      "rf": "Sinyal RF",
      "remote": "Remote / Tombol",
      "vibration": "Getaran",
      "smoke": "Asap",
      "co": "Karbon monoksida",
      "water": "Air",
      "unknown": "Tidak diketahui",
      "camera": "Kamera",
      "garage_door": "Pintu garasi",
      "garage": "Pintu garasi",
      "opening": "Bukaan",
      "laser": "Sinar laser",
      "glass_break": "Kaca pecah",
      "tamper": "Sabotase",
      "gas": "Gas",
      "moisture": "Kebocoran air",
      "leak": "Kebocoran air",
      "occupancy": "Hunian",
      "presence": "Kehadiran",
      "heat": "Panas",
      "sound": "Suara",
      "safety": "Keselamatan"
    },
    "sensors": {
      "title": "Sensor",
      "managed": "Sensor terkelola",
      "unmanaged": "Sensor tidak terkelola",
      "integratedRfBridge": "Sensor RF Bridge terintegrasi",
      "externalRfBridge": "Sensor kompatibilitas RF Bridge eksternal",
      "external": "Sensor eksternal",
      "custom": "Sensor kustom",
      "externalEventNormalization": "Normalisasi Peristiwa Eksternal",
      "addSensor": "Tambah sensor",
      "promoteToManaged": "Jadikan terkelola",
      "resetStats": "Atur ulang statistik",
      "clearHistory": "Hapus riwayat",
      "inject": "Suntik",
      "reportStatistics": "Laporkan statistik",
      "noCustomSensors": "Belum ada sensor kustom - tambahkan di bawah atau akan muncul di sini saat dijadikan terkelola.",
      "unmanagedDescription": "{{count}} memiliki riwayat aktivitas tetapi tidak ada catatan terkelola",
      "unmanagedHelp": "memiliki riwayat aktivitas tetapi tidak ada catatan terkelola",
      "unmanagedBadge": "Tidak terkelola",
      "lastSeen": "Terakhir terlihat",
      "origins": {
        "integratedRfBridge": "RF Bridge internal",
        "externalRfBridge": "Kompatibilitas RF Bridge eksternal",
        "external": "Eksternal"
      },
      "fields": {
        "sensorId": "ID sensor",
        "sensorIdHelp": "Hanya huruf kecil, angka, dan garis bawah",
        "sensorName": "Nama sensor",
        "displayName": "Nama tampilan",
        "stateOverride": "Penimpaan status (opsional)",
        "stateOverrideHelp": "mis. \"open\" - biarkan kosong untuk deteksi otomatis",
        "alarmStateOverride": "Penimpaan status alarm (opsional)",
        "alarmStateOverrideHelp": "Biarkan kosong untuk memakai status alarm saat ini",
        "removeFromZones": "Hapus dari zona",
        "removeFromZonesHelp": "Hapus sensor ini dari zona alarm mana pun yang dikonfigurasi.",
        "removeFromHeatmap": "Hapus dari peta panas",
        "removeFromHeatmapHelp": "Sembunyikan sensor ini dari Peta Panas sambil mempertahankan riwayat aktivitas biasa.",
        "clearHistoryHelp": "Hapus permanen riwayat aktivitas sensor ini dan data peta panas/statistik.",
        "eventType": "Jenis peristiwa",
        "maps": "Memetakan",
        "label": "Label",
        "haEventType": "Jenis peristiwa HA",
        "mqttPerSensorTopic": "Topik status per sensor",
        "mqttGenericSensorEvent": "Topik sensor_event MQTT generik",
        "mqttGenericSensorEventHelp": "Sensor ini mendengarkan melalui topik sensor_event MQTT bersama. Payload harus menyertakan ID sensor ini.",
        "activeOpenPayloads": "Payload aktif/terbuka",
        "inactiveClosedPayloads": "Payload tidak aktif/tertutup",
        "binarySensorEntityHelp": "Hanya entitas binary_sensor yang didukung sebagai input alarm pada versi ini.",
        "sensorType": "Jenis sensor"
      },
      "bindings": {
        "entityBindings": "Pengikatan entitas",
        "noBindings": "Tidak ada pengikatan - sensor hanya menerima peristiwa RF",
        "addBinding": "Tambah pengikatan",
        "addEntityBinding": "Tambah pengikatan entitas",
        "entityBinding": "Pengikatan entitas",
        "rfBridgeEvent": "Peristiwa RF Bridge",
        "manualOnly": "Hanya manual",
        "entityId": "ID entitas",
        "activeStates": "Status aktif (dipisahkan koma)",
        "activeStatesHelp": "Default: \"on\"",
        "kinds": {
          "ha_entity_state": "Pengikatan entitas",
          "rf_bridge_event": "Peristiwa RF Bridge",
          "manual": "Hanya manual",
          "mqtt_state": "Topik status MQTT",
          "mqtt_event": "sensor_event MQTT",
          "mqtt_sensor_event": "sensor_event MQTT"
        },
        "mqttStateTopic": "Topik status MQTT",
        "enableBinding": "Aktifkan pengikatan",
        "mqttHelp": "Pengikatan MQTT mengubah pesan perangkat MQTT yang ada menjadi peristiwa sensor Home Alarm.",
        "topic": "Topik",
        "topicHelp": "Wildcard tidak didukung di v1.1.",
        "payloadFormatText": "Payload teks",
        "payloadFormatJson": "Payload JSON",
        "qos": "QoS",
        "ignoreRetained": "Abaikan pesan retained",
        "ignoreRetainedHelp": "Disarankan. Pesan MQTT retained biasanya tidak boleh memicu alarm.",
        "retainedCanTriggerAlarm": "Pesan retained dapat memicu alarm",
        "retainedCanTriggerAlarmHelp": "Aktifkan hanya jika Anda memahami risiko status retained yang diputar ulang.",
        "openPayloads": "Payload terbuka",
        "closedPayloads": "Payload tertutup",
        "activePayloads": "Payload aktif",
        "inactivePayloads": "Payload tidak aktif",
        "wetPayloads": "Payload basah",
        "dryPayloads": "Payload kering",
        "detectedPayloads": "Payload terdeteksi",
        "clearPayloads": "Payload normal",
        "jsonSensorIdPath": "Jalur ID sensor JSON",
        "jsonSensorIdPathHelp": "Jalur bertitik yang dipakai untuk topik bersama, misalnya payload.id",
        "jsonStatePath": "Jalur status JSON",
        "jsonStatePathHelp": "Wajib dalam mode JSON, misalnya state atau payload.state",
        "jsonEventPath": "Jalur peristiwa JSON",
        "jsonEventPathHelp": "Opsional. Menggantikan peristiwa turunan jika ada.",
        "jsonNamePath": "Jalur nama JSON",
        "jsonNamePathHelp": "Penimpaan nama tampilan opsional, hanya untuk riwayat/pencatatan.",
        "matchSensorId": "Cocokkan ID sensor",
        "matchSensorIdHelp": "Disarankan untuk topik JSON bersama agar satu topik dapat memberi masukan ke beberapa sensor terkelola.",
        "retainedWarning": "Jangan izinkan pesan retained memicu alarm kecuali Anda memang ingin status retained yang diputar ulang masuk ke alur alarm.",
        "validation": {
          "entityIdRequired": "ID entitas wajib diisi",
          "topicRequired": "Topik wajib diisi",
          "wildcardsNotSupported": "Wildcard MQTT belum didukung di sini",
          "invalidQos": "QoS harus 0, 1, atau 2",
          "payloadMappingRequired": "Tambahkan setidaknya satu pemetaan payload untuk mode teks",
          "jsonStatePathRequired": "Jalur status JSON wajib diisi",
          "payloadMappingOverlap": "Nilai ternormalisasi yang sama tidak boleh berarti aktif sekaligus tidak aktif: {{values}}",
          "invalidNumber": "Masukkan bilangan bulat dari 0 hingga {{max}}."
        },
        "editBinding": "Edit pengikatan",
        "normalization": "Normalisasi payload",
        "trimWhitespace": "Pangkas spasi di sekitar",
        "trimWhitespaceHelp": "Menghapus spasi, tab, dan akhir baris sebelum pencocokan.",
        "normalizeLineEndings": "Normalkan akhir baris",
        "normalizeLineEndingsHelp": "Memperlakukan akhir baris Windows dan Unix secara konsisten.",
        "caseSensitive": "Pencocokan peka huruf besar/kecil",
        "caseSensitiveHelp": "Jika diaktifkan, ON dan on adalah payload yang berbeda.",
        "stripSurroundingQuotes": "Hapus tanda kutip yang mengapit",
        "stripSurroundingQuotesHelp": "Opsi kompatibilitas lanjutan untuk perangkat yang menyertakan karakter tanda kutip secara harfiah.",
        "unknownPayloadPolicy": "Perilaku payload tidak dikenal",
        "rejectKeepState": "Tolak dan pertahankan status sensor saat ini",
        "removeKeepsSensor": "Menghapus pengikatan mempertahankan sensor terkelola dan menyimpan ID sensornya. Gunakan Hapus sensor untuk menghapus sensor dan melepas ID-nya.",
        "autoClearSeconds": "Normal setelah (detik)",
        "burstAndHealth": "Pengulangan dan pengawasan",
        "retriggerSeconds": "Jendela pengulangan (detik)",
        "supervisionHours": "Laporkan hilang setelah (jam)",
        "presetHealth": "Juga diatur oleh pengaturan terpandu: {{fields}}.",
        "supervisionHoursHelp": "Tandai sensor senyap dan beri tahu jika tidak ada yang masuk selama waktu ini. 0 atau kosong menonaktifkannya.",
        "autoClearSecondsHelp": "Untuk sensor yang hanya melapor saat terpicu: kembali ke normal setelah waktu ini. Diabaikan jika sensor melaporkan nilai normalnya sendiri.",
        "retriggerSecondsHelp": "Pengulangan pesan aktif yang sama dalam jendela ini dihitung sebagai satu peristiwa. Berguna untuk sensor RF yang mengirim kodenya beberapa kali.",
        "entityMissing": "Home Assistant tidak memiliki entitas bernama {{entity}}. Periksa ejaannya. Selama entitas itu belum ada, sensor ini tidak melindungi apa pun."
      },
      "dialogs": {
        "injectEvent": "Suntik peristiwa",
        "injectHelp": "Memicu peristiwa sensor secara manual ke dalam alur alarm seolah-olah sensor telah terpicu.",
        "resetStatsHelp": "Ini akan menolkan data analitik untuk {{name}}. Riwayat aktivitas tetap utuh dan dapat dijelajahi.",
        "clearHistoryWarning": "Ini akan menghapus permanen semua entri log aktivitas sensor ini di semua tanggal. Tindakan ini tidak dapat dibatalkan. Statistik juga akan dinolkan.",
        "clearHistoryCannotUndo": "Ini akan menghapus permanen semua entri log aktivitas sensor ini di semua tanggal. Tindakan ini tidak dapat dibatalkan.",
        "typeSensorNameToConfirm": "Ketik nama sensor untuk mengonfirmasi",
        "deleteSensor": "Hapus sensor",
        "deleteWarning": "Menghapus catatan terkelola untuk {{name}}. Riwayat aktivitas dipertahankan kecuali Anda menghapusnya secara eksplisit di bawah."
      },
      "actions": {
        "injecting": "Menyuntik...",
        "clearAllHistory": "Hapus semua riwayat",
        "addMqttSensor": "Tambah Sensor MQTT",
        "addCustomSensor": "Tambah Sensor Kustom",
        "addHaEntitySensor": "Tambah Sensor Entitas HA",
        "addFromDevices": "Tambah dari Perangkat",
        "openRfBridge": "Buka RF Bridge",
        "promoteToMqtt": "Jadikan MQTT",
        "promoteToCustom": "Jadikan Kustom",
        "promoteToHaEntity": "Jadikan Entitas HA",
        "configureMqttBinding": "Konfigurasikan pengikatan MQTT",
        "configureEntityBinding": "Konfigurasikan pengikatan entitas",
        "injectAccepted": "Peristiwa sensor diterima untuk diproses."
      },
      "validation": {
        "sensorIdRequired": "ID sensor wajib diisi",
        "sensorIdFormat": "ID harus berupa huruf kecil, angka, atau garis bawah",
        "sensorNameRequired": "Nama sensor wajib diisi",
        "sensorIdExists": "Sensor dengan ID ini sudah ada",
        "injectFailed": "Penyuntikan gagal",
        "nameDoesNotMatch": "Nama tidak cocok - ketik nama sensor dengan tepat untuk mengonfirmasi",
        "nameDoesNotMatchClearHistory": "Nama tidak cocok - ketik nama sensor dengan tepat untuk menghapus riwayat",
        "labelRequired": "Label wajib diisi",
        "eventTypeRequired": "Jenis peristiwa wajib diisi",
        "sensorIdMappingRequired": "Pemetaan bidang sensor_id wajib diisi - sistem perlu mengidentifikasi sensor",
        "binarySensorRequired": "Gunakan entitas binary_sensor untuk input alarm"
      },
      "externalEventHelp": "Petakan jenis peristiwa HA kustom ke alur alarm dengan menentukan bidang peristiwa masuk mana yang sesuai dengan sensor_id, nama, jenis, dan status. Bidang yang tidak dipetakan memakai cadangan yang aman.",
      "noExternalEventSources": "Tidak ada sumber peristiwa eksternal yang dikonfigurasi.",
      "externalSources": {
        "notes": {
          "sensorId": "Mengidentifikasi sensor",
          "sensorName": "Jika kosong, ID sensor digunakan",
          "state": "Misalnya motion atau open; boleh kosong",
          "time": "Jika kosong, waktu saat ini digunakan",
          "unused": "Disimpan bersama peristiwa, tetapi tidak digunakan oleh alarm"
        },
        "add": "Tambah sumber peristiwa eksternal",
        "edit": "Edit sumber peristiwa eksternal"
      },
      "sections": {
        "integratedRfBridge": "Sensor RF Bridge Terintegrasi",
        "integratedRfBridgeDesc": "Sensor milik alur pemasangan dan impor RF Bridge terintegrasi.",
        "mqtt": "Sensor MQTT",
        "mqttDesc": "Sensor yang digerakkan oleh payload sensor_event generik MQTT atau pengikatan topik status MQTT per sensor.",
        "haEntity": "Sensor Entitas HA",
        "haEntityDesc": "Entitas binary_sensor Home Assistant yang diikat sebagai input alarm.",
        "custom": "Sensor Kustom",
        "customDesc": "Sensor manual, placeholder, uji, atau integrasi eksternal yang tidak termasuk dalam pengelola sumber khusus.",
        "unmanaged": "Sensor Tidak Terkelola",
        "unmanagedDesc": "Sensor dengan riwayat aktivitas tetapi tanpa catatan terkelola.",
        "externalNormalization": "Normalisasi Peristiwa Eksternal",
        "externalNormalizationDesc": "Petakan jenis peristiwa Home Assistant kustom ke alur alarm dengan menentukan bidang peristiwa masuk mana yang sesuai dengan ID sensor, nama, jenis, status, dan peristiwa."
      },
      "empty": {
        "noRfBridgeSensors": "Tidak ada sensor RF Bridge terintegrasi. Pasangkan atau impor sensor dari tab RF Bridge.",
        "noMqttSensors": "Belum ada sensor MQTT.",
        "noHaEntitySensors": "Tidak ada sensor entitas HA. Tambahkan dari Perangkat -> Input Alarm.",
        "noCustomSensors": "Belum ada sensor kustom."
      },
      "warnings": {
        "rfBridgeDisabled": "RF Bridge terintegrasi dinonaktifkan. Sensor RF yang ada tetap tersedia untuk riwayat, zona, dan pengaturan, tetapi penerimaan RF langsung dinonaktifkan.",
        "mqttDisabled": "Bridge MQTT dinonaktifkan. Sensor MQTT yang ada tetap tersimpan tetapi tidak akan menerima pembaruan MQTT."
      },
      "details": {
        "genericMqttSensorEvent": "Sumber sensor_event MQTT generik",
        "entity": "Entitas",
        "rfBridgeBinding": "Pengikatan RF Bridge",
        "sourceHint": "Sumber",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "Entitas HA diekspos",
        "internalOnly": "Hanya internal"
      },
      "delete": {
        "title": "Hapus sensor",
        "description": "Hapus permanen {{name}} ({{id}}) dan semua pengikatan aktifnya.",
        "dependencies": "Konfigurasi aktif yang terdampak",
        "bindingsRemoved": "{{count}} pengikatan akan dihapus.",
        "membershipsRemoved": "{{count}} keanggotaan zona atau mode akan dihapus.",
        "rulesDisabled": "{{count}} aturan Peringatan Sensor atau resep akan dinonaktifkan.",
        "historyPreserved": "Aktivitas historis dan analitik tetap dapat dibaca.",
        "releaseId": "ID sensor {{id}} akan tersedia untuk dipakai ulang segera.",
        "confirm": "Hapus sensor",
        "success": "{{name}} dihapus. ID {{id}} kini tersedia.",
        "failed": "Sensor tidak dapat dihapus.",
        "instanceMismatch": "Sensor ini berubah setelah dialog dibuka. Segarkan sebelum menghapusnya.",
        "idNowAvailable": "ID {{id}} kini tersedia."
      },
      "help": {
        "openAria": "Buka bantuan Sensor",
        "links": {
          "custom": "Cara kerja sensor kustom",
          "ha": "Cara kerja sensor entitas Home Assistant",
          "rf": "Cara kerja kepemilikan sensor RF",
          "mqtt": "Cara kerja pengikatan sensor MQTT",
          "unmanaged": "Tinjau sumber aktivitas tidak terkelola",
          "externalEvents": "Cara kerja normalisasi peristiwa eksternal"
        },
        "panelDescription": "Kelola identitas sensor, pengikatan sumber, peran dalam alarm, dan diagnostik di seluruh RF, MQTT, Home Assistant, dan integrasi kustom."
      },
      "modern": {
        "summary": {
          "disabled": "Nonaktif",
          "attention": "Perlu perhatian",
          "total": "Sensor terkelola",
          "label": "Ringkasan sensor",
          "enabled": "Aktif",
          "unassigned": "Belum ditetapkan",
          "alertOnly": "Hanya peringatan"
        },
        "filters": {
          "custom": "Kustom",
          "all": "Semua",
          "unmanaged": "Tidak terkelola",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "event_mappings": "Pemetaan peristiwa",
          "source": "Filter menurut sumber",
          "status": "Filter menurut status",
          "camera": "Kamera"
        },
        "status": {
          "disabled": "Nonaktif",
          "all": "Semua status",
          "needs_attention": "Perlu perhatian",
          "enabled": "Aktif",
          "alert_only": "Hanya peringatan",
          "unassigned": "Belum ditetapkan"
        },
        "actions": {
          "openModes": "Buka Mode",
          "configure": "Konfigurasikan",
          "openRf": "Buka RF Bridge",
          "openMqtt": "Buka Pengelola MQTT",
          "openZones": "Buka Zona",
          "more": "Tindakan sensor lainnya",
          "expand": "Perluas detail sensor",
          "collapse": "Ciutkan detail sensor",
          "openAlerts": "Buka Peringatan Sensor",
          "addMapping": "Tambah pemetaan",
          "splitCameraChannel": "Pisahkan sensor",
          "channelSplit": "Deteksi dipindahkan ke sensornya sendiri. Tetapkan zonanya di Zona."
        },
        "details": {
          "zone": "Zona",
          "origin": "Asal",
          "policy": "Kebijakan",
          "bindings": "Pengikatan",
          "currentState": "Status saat ini",
          "bindingHealth": "Kesehatan pengikatan",
          "activeModes": "Aktif dalam mode",
          "sourceBinding": "Sumber dan pengikatan",
          "participation": "Peran dalam alarm",
          "zoneModes": "Dampak pada zona dan mode",
          "identity": "Identitas dan peran",
          "normalPolicy": "Peran alarm normal"
        },
        "title": "Sensor",
        "addSensor": "Tambah sensor",
        "groups": {
          "mqtt": {
            "title": "Sensor MQTT",
            "description": "Sensor yang digerakkan oleh peristiwa MQTT generik atau pengikatan topik status."
          },
          "custom": {
            "title": "Sensor Kustom",
            "description": "Sensor manual dan integrasi eksternal yang dikelola langsung oleh RUBISE."
          },
          "unmanaged": {
            "title": "Sensor Tidak Terkelola",
            "description": "Catatan aktivitas yang belum memiliki identitas sensor terkelola."
          },
          "attention": "{{count}} perlu perhatian",
          "ha_entity": {
            "title": "Sensor Entitas Home Assistant",
            "description": "Entitas Home Assistant yang diikat sebagai input alarm."
          },
          "integrated_rf_bridge": {
            "title": "Sensor RF Bridge Terintegrasi",
            "description": "Sensor terpasang milik RF Bridge terintegrasi."
          },
          "event_mappings": {
            "title": "Normalisasi Peristiwa Eksternal",
            "description": "Pemetaan yang menerjemahkan peristiwa Home Assistant kustom menjadi aktivitas sensor yang dinormalisasi."
          },
          "count": "{{count}} item",
          "camera": {
            "title": "Sensor Kamera",
            "description": "Deteksi kamera yang dikelola melalui alur sensor pusat."
          },
          "count_one": "{{count}} item"
        },
        "addFromHa": "Tambah dari Home Assistant",
        "pairRf": "Pasangkan sensor RF",
        "search": "Cari sensor",
        "addMqtt": "Tambah sensor MQTT",
        "health": {
          "healthy": "Pengikatan sehat",
          "available": "Entitas tersedia",
          "sourceUnavailable": "Sumber tidak tersedia",
          "manual": "Tanpa pengikatan otomatis",
          "missingBinding": "Pengikatan yang diperlukan tidak ada",
          "deviceIssue": "Perangkat perlu perhatian"
        },
        "addCustom": "Tambah sensor kustom",
        "lastActivity": "Aktivitas terakhir: {{value}}",
        "empty": {
          "noMatchesTitle": "Tidak ada sensor yang cocok",
          "noMappings": "Tidak ada pemetaan peristiwa eksternal yang cocok dengan filter saat ini.",
          "noUnmanaged": "Tidak ada catatan aktivitas tidak terkelola yang cocok dengan filter saat ini.",
          "noMatches": "Ubah pencarian atau filter, atau tambahkan sensor untuk sumber ini."
        },
        "subtitle": "Kelola identitas sensor, pengikatan sumber, peran dalam alarm, zona, aktivitas, dan diagnostik.",
        "badges": {
          "alertOnly": "Hanya peringatan",
          "unassigned": "Belum ditetapkan"
        }
      },
      "guidedTest": {
        "setup": {
          "zones": "Zona",
          "sensors": "Sensor",
          "phases": "Fase uji",
          "name": "Nama sesi",
          "duration": "Durasi sesi",
          "namePlaceholder": "Uji instalasi",
          "noMode": "Tanpa mode acuan",
          "session": "Pengaturan sesi uji",
          "mode": "Mode siaga acuan",
          "acknowledge": "Saya memahami ini adalah uji bayangan dan alarm asli tetap tidak siaga.",
          "readers": "Pembaca kredensial",
          "notificationTarget": "Target notifikasi",
          "credentials": "Kredensial dan pembaca",
          "actionTargets": "Target tindakan dan sirene",
          "outputs": "Notifikasi dan output",
          "credentialsHelp": "Pilih kredensial dan pembaca asli yang boleh ditunjukkan selama sesi bayangan.",
          "outputsHelp": "Pilih target notifikasi dan output opsional. Notifikasi memakai alur pengiriman normal. Output yang dipilih hanya berjalan setelah konfirmasi eksplisit dan otorisasi PIN administrator.",
          "sessionType": "Jenis sesi",
          "presets": "Preset uji cepat"
        },
        "metrics": {
          "passed": "Lulus",
          "attention": "Perlu perhatian",
          "progress": "Kemajuan",
          "total": "Dipilih",
          "credentials": "Kredensial teramati"
        },
        "tabs": {
          "reports": "Laporan",
          "session": "Sesi uji"
        },
        "actions": {
          "start": "Mulai uji",
          "finish": "Selesaikan uji",
          "sessions": "Sesi uji",
          "needsReview": "Perlu ditinjau",
          "retest": "Uji ulang",
          "run": "Jalankan uji terpandu",
          "adminPin": "PIN administrator",
          "resume": "Lanjutkan",
          "pause": "Jeda",
          "inaccessible": "Tandai tidak dapat dijangkau",
          "skip": "Lewati",
          "sendNotification": "Kirim notifikasi uji",
          "testOutput": "Jalankan uji terfokus",
          "liveTitle": "Uji output langsung terfokus",
          "rehearseDelays": "Jalankan latihan jeda bayangan",
          "none": "Tidak ada target tindakan atau sirene yang dipilih untuk sesi ini.",
          "confirmOutput": "Jalankan uji langsung terfokus untuk {target}? Perangkat yang dipilih dapat berpindah, berbunyi, atau bergerak. Status alarm tidak akan berubah.",
          "liveWarning": "Uji opsional ini dapat mengaktifkan perangkat yang dipilih. Diperlukan konfirmasi eksplisit dan PIN administrator. Uji ini tidak pernah menyiagakan atau mematikan siaga RUBISE."
        },
        "phases": {
          "review": "Tinjauan akhir",
          "credentials": "Uji kredensial",
          "walk_test": "Uji jalan sensor",
          "notifications": "Tinjauan notifikasi",
          "actions": "Tinjauan tindakan dan output",
          "delays": "Tinjauan jeda"
        },
        "events": "Peristiwa teramati",
        "title": "Uji alarm terpandu",
        "session": {
          "expires": "Sesi berakhir {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Tidak dapat dijangkau dengan aman selama sesi ini.",
          "reviewed": "Ditinjau dalam mode bayangan; konfirmasi langsung terkendali mungkin masih diperlukan."
        },
        "waiting": "Menunggu aktivitas sensor fisik...",
        "reports": {
          "empty": "Belum ada laporan uji terpandu.",
          "json": "Unduh JSON",
          "csv": "Unduh CSV"
        },
        "shadow": {
          "title": "Uji bayangan: alarm langsung tetap tidak siaga",
          "body": "Peristiwa sensor fisik dan kredensial yang dipilih diamati tanpa memulai jeda masuk, memicu alarm, menjalankan resep, atau mengendalikan perangkat keras."
        },
        "notReady": "Uji tidak dapat dimulai sampai pemeriksaan kesiapan lolos.",
        "errors": {
          "acknowledge": "Akui batasan keamanan uji bayangan sebelum memulai.",
          "popupBlocked": "Browser memblokir jendela cetak. Izinkan pop-up untuk Home Assistant dan coba lagi."
        },
        "phaseHelp": {
          "review": "Konfirmasi hasil, keterbatasan, dan tindak lanjut sebelum menyelesaikan laporan.",
          "delays": "Tinjau waktu masuk dan keluar mode yang dipilih tanpa memulai hitung mundur langsung.",
          "actions": "Tinjau sirene, relai, MQTT, ESPHome, dan output resep. Sesi bayangan ini tidak mengaktifkannya.",
          "notifications": "Tinjau perutean dan gunakan uji notifikasi terkendali yang ada saat verifikasi pengiriman diperlukan.",
          "credentials": "Tunjukkan kredensial yang disetujui melalui pembaca normalnya. Pemindaian diamati tetapi tidak ada tindakan alarm yang berjalan.",
          "walk_test": "Aktifkan setiap sensor fisik yang dipilih. Kontak harus dibuka dan ditutup; sensor gerak perlu satu aktivasi."
        },
        "subtitle": "Verifikasi sensor, kredensial, jeda, notifikasi, dan output dalam sesi bayangan yang terkendali.",
        "status": {
          "passed": "Lulus",
          "needs_review": "Perlu ditinjau",
          "skipped": "Dilewati",
          "active": "Aktif",
          "paused": "Dijeda",
          "cancelled": "Dibatalkan",
          "expired": "Kedaluwarsa",
          "failed": "Gagal",
          "unavailable": "Tidak tersedia",
          "waiting": "Menunggu",
          "starting": "Memulai",
          "recognized": "Dikenali",
          "in_progress": "Sedang berjalan",
          "inaccessible": "Tidak dapat dijangkau",
          "denied": "Ditolak",
          "completed": "Selesai",
          "idle": "Tidak berjalan"
        },
        "event": {
          "pause": "Uji dijeda",
          "start": "Uji dimulai",
          "resume": "Uji dilanjutkan",
          "finish": "Uji selesai",
          "cancel": "Uji dibatalkan",
          "skip": "Sensor dilewati",
          "phase_result": "Hasil fase dicatat",
          "retest_sensor": "Uji ulang sensor dimulai",
          "sensor_observed": "Sensor fisik teramati",
          "needs_review": "Sensor ditandai untuk ditinjau",
          "observation_ignored": "Pengamatan tidak aman diabaikan",
          "inaccessible": "Sensor ditandai tidak dapat dijangkau",
          "out_of_scope_sensor_observed": "Sensor di luar cakupan teramati dengan aman",
          "credential_observed": "Kredensial teramati"
        },
        "confirm": {
          "finish": "Selesaikan uji terpandu ini dan buat laporannya?",
          "cancel": "Batalkan uji terpandu ini? Pengamatan yang sudah terkumpul akan tetap ada di laporannya.",
          "finishIncomplete": "{{count}} sensor terpilih masih belum lengkap. Selesaikan uji dan catat sebagai perlu perhatian?"
        },
        "credentials": {
          "waiting": "Tunjukkan kredensial asli pada pembaca yang dikonfigurasi. Pengenalan dicatat, tetapi tidak ada tindakan alarm yang berjalan."
        },
        "unknownReader": "Pembaca tidak dikenal",
        "presets": {
          "credentials": "Kredensial dan pembaca",
          "full_installation": "Instalasi lengkap",
          "sensors": "Semua sensor alarm",
          "notifications": "Hanya notifikasi",
          "actions": "Hanya sirene dan tindakan"
        },
        "sessionTypes": {
          "failed_items_retest": "Uji ulang item yang gagal",
          "selected_sensors": "Sensor terpilih",
          "selected_zones": "Zona terpilih",
          "full_installation": "Instalasi lengkap",
          "post_maintenance": "Pemeriksaan pascapemeliharaan"
        },
        "delays": {
          "exit": "Jeda keluar",
          "entry": "Jeda masuk",
          "trigger": "Jeda pemicu",
          "mode": "Mode acuan",
          "noMode": "Pilih mode acuan saat membuat sesi untuk melatih konfigurasi waktunya."
        },
        "readiness": {
          "warningTitle": "Peringatan kesiapan",
          "session_already_active": "Sesi uji terpandu sudah aktif.",
          "alarm_not_disarmed": "Matikan siaga alarm sebelum memulai uji terpandu.",
          "system_restore_active": "Tunggu operasi pemulihan sistem selesai.",
          "rf_pairing_active": "Pemasangan RF sedang aktif dan dapat memengaruhi pengamatan sensor.",
          "sos_incident_active": "Selesaikan insiden SOS atau paksaan yang aktif sebelum menguji.",
          "alarm_transition_or_incident_active": "Tunggu transisi alarm atau insiden yang aktif selesai.",
          "credential_enrollment_active": "Pendaftaran kredensial sedang aktif dan dapat memengaruhi pengamatan kredensial."
        },
        "notifications": {
          "none": "Tidak ada target notifikasi yang dipilih untuk sesi ini."
        }
      },
      "mqttHealth": {
        "turnOn": "Aktifkan",
        "online": "Online",
        "offline": "Offline",
        "silent": "Senyap",
        "tamper": "Sabotase",
        "connection": "Koneksi",
        "unknown": "Tidak diketahui",
        "batteryLabel": "Baterai",
        "refresh": "Segarkan",
        "signal": "Sinyal",
        "lastMessage": "Pesan terakhir",
        "state": "Status: {{value}}",
        "title": "Perangkat MQTT",
        "recent": "Pesan terbaru",
        "battery": "Baterai {{value}}%",
        "subscribed": "Mendengarkan topik",
        "batteryLow": "Baterai lemah {{value}}%",
        "importZigbee2mqtt": "Impor dari Zigbee2MQTT",
        "notReported": "Tidak dilaporkan oleh perangkat",
        "listenFailed": "Tidak dapat mulai mendengarkan.",
        "listen": "Dengarkan pesan berikutnya",
        "listening": "Mendengarkan selama 2 menit. Picu sensor sekarang.",
        "noRecent": "Tidak ada pesan terbaru. Gunakan Dengarkan, lalu picu sensor.",
        "inputOff": "Input sensor MQTT nonaktif. Sensor MQTT diabaikan sampai diaktifkan."
      }
    },
    "sensorAlerts": {
      "title": "Peringatan Sensor",
      "rules": "Aturan",
      "addRule": "Tambah aturan",
      "enable": "Aktifkan peringatan sensor",
      "enableDescription": "Kirim notifikasi saat sensor individual terpicu di luar alarm",
      "noRules": "Belum ada aturan yang dikonfigurasi. Tambahkan aturan untuk menerima peringatan dari sensor individual.",
      "addRuleDialog": "Tambah Aturan Peringatan Sensor",
      "editRuleDialog": "Edit Aturan Peringatan Sensor",
      "deleteRule": "Hapus aturan",
      "monitoring": {
        "title": "Peringatan sensor biner Home Assistant",
        "description": "Peringatan sensor biner Home Assistant memberi tahu Anda saat sensor terpilih mendeteksi aktivitas, bahkan saat alarm tidak siaga. Peringatan ini tidak memicu alarm atau mengubah status alarm.",
        "notAlarm": "Peringatan sensor biner Home Assistant tidak bergantung pada penyiagaan alarm. Peringatan ini mengirim notifikasi dan peristiwa, tetapi tidak memicu alarm."
      },
      "tabs": {
        "rules": "Aturan",
        "active": "Peringatan terbaru",
        "settings": "Pengaturan"
      },
      "actions": {
        "addRule": "Tambah aturan peringatan",
        "addMonitoringAlert": "Tambah peringatan sensor biner Home Assistant",
        "addRuleShort": "Tambah Aturan",
        "test": "Uji",
        "edit": "Edit",
        "delete": "Hapus",
        "acknowledge": "Akui",
        "mute": "Bisukan 1 jam",
        "muteUntilCleared": "Bisukan sampai normal",
        "save": "Simpan",
        "cancel": "Batal",
        "createAlert": "Buat peringatan",
        "selectSensors": "Pilih sensor",
        "selectZones": "Pilih zona",
        "selectTargets": "Pilih target",
        "advancedSettings": "Pengaturan lanjutan",
        "saveSelection": "Simpan pilihan",
        "saveTargets": "Simpan target",
        "saveAdvanced": "Simpan pengaturan lanjutan",
        "addSensorAlert": "Tambah aturan peringatan",
        "refreshHelp": "Muat ulang aturan Peringatan Sensor dan status peringatan terbaru"
      },
      "dialog": {
        "addTitle": "Tambah Peringatan Sensor",
        "editTitle": "Edit Peringatan Sensor",
        "subtitle": "Kirim notifikasi saat sensor atau zona yang dipilih menjadi aktif. Ini tidak akan memicu alarm.",
        "selectSensorsTitle": "Pilih Sensor",
        "selectTargetsTitle": "Pilih Target Notifikasi",
        "advancedTitle": "Pengaturan Lanjutan",
        "selectMonitoringSensorsTitle": "Pilih sensor pemantau"
      },
      "alertTypes": {
        "default": {
          "title": "Default - aktivitas sensor apa pun",
          "description": "Beri tahu saat sensor terpilih berubah atau menjadi aktif."
        },
        "activity": {
          "title": "Aktivitas terdeteksi",
          "description": "Untuk sensor gerakan, hunian, getaran, kehadiran, dan suara."
        },
        "opened": {
          "title": "Pintu/jendela dibuka",
          "description": "Untuk pintu, jendela, gerbang, pintu garasi, dan sensor kotak surat."
        },
        "leftOpen": {
          "title": "Dibiarkan terbuka",
          "description": "Beri tahu jika pintu, jendela, gerbang, atau pintu garasi tetap terbuka terlalu lama."
        },
        "safety": {
          "title": "Bahaya terdeteksi",
          "description": "Untuk sensor kebocoran air, asap, CO, gas, panas, dan keselamatan."
        },
        "deviceHealth": {
          "title": "Perangkat perlu perhatian",
          "description": "Untuk sensor dengan baterai lemah, sabotase, masalah, tidak tersedia, atau basi."
        },
        "unavailable": {
          "title": "Sensor tidak tersedia",
          "description": "Beri tahu jika sensor terpilih tetap tidak tersedia."
        },
        "silent": {
          "title": "Sensor senyap terlalu lama",
          "description": "Beri tahu jika sensor terpilih tidak melapor terlalu lama."
        },
        "custom": {
          "title": "Peringatan biner kustom",
          "description": "Pilih perilaku pemicu secara manual."
        }
      },
      "steps": {
        "template": "Pilih templat"
      },
      "fields": {
        "ruleName": "Nama aturan",
        "sensors": "Sensor",
        "targets": "Target",
        "zones": "Zona",
        "eventTypes": "Jenis peristiwa",
        "onlySpecificModes": "Hanya pada mode tertentu",
        "notifyGroups": "Beri tahu grup",
        "notifySpecificDevices": "Beri tahu perangkat tertentu",
        "cooldown": "Jeda ulang",
        "cooldownSeconds": "Jeda ulang (detik)",
        "ruleEnabled": "Aturan aktif",
        "sensor": "Sensor",
        "trigger": "Pemicu",
        "duration": "Durasi (detik)",
        "noActivityDuration": "Durasi tanpa aktivitas (detik)",
        "notificationGroups": "Grup notifikasi",
        "repeat": "Ulangi notifikasi",
        "repeatInterval": "Interval pengulangan",
        "notifyOnClear": "Beri tahu saat normal kembali",
        "title": "Nama peringatan",
        "message": "Pesan kustom",
        "messagePreview": "Pratinjau pesan",
        "fireEvents": "Picu peristiwa Home Assistant",
        "defaultGroup": "Grup notifikasi default",
        "showAcknowledged": "Tampilkan peringatan yang diakui",
        "severity": "Tingkat keparahan",
        "category": "Kategori",
        "alertType": "Jenis peringatan",
        "searchSensors": "Cari sensor...",
        "notify": "Beri tahu",
        "summary": "Ringkasan",
        "advancedOptions": "Opsi lanjutan",
        "notifyWhen": "Beri tahu saat",
        "waitBeforeNotifying": "Tunggu sebelum memberi tahu",
        "activeStates": "Status aktif",
        "clearStates": "Status normal",
        "alarmStateCondition": "Hanya saat alarm",
        "groups": "Grup",
        "mobileDevices": "Perangkat seluler",
        "customEventTargets": "Target peristiwa kustom",
        "sendTo": "Kirim ke",
        "off": "Mati",
        "source": "Sumber",
        "schedule": "Jadwal",
        "searchZones": "Cari zona",
        "devices": "Perangkat",
        "modeFilter": "Filter mode",
        "searchMonitoringSensors": "Cari sensor pemantau",
        "unknownBinaryClass": "Kelas biner tidak dikenal"
      },
      "types": {
        "specificSensors": "Sensor tertentu",
        "zone": "Zona"
      },
      "eventTypes": {
        "any": "Peristiwa apa pun",
        "motion": "Gerakan",
        "contact": "Kontak (buka/tutup)",
        "signal": "Sinyal hilang",
        "vibration": "Getaran",
        "smoke": "Asap",
        "co": "CO",
        "water": "Air",
        "activity": "Aktivitas"
      },
      "categories": {
        "activity": "Aktivitas",
        "safety": "Keselamatan",
        "maintenance": "Pemeliharaan",
        "perimeter": "Perimeter",
        "deviceHealth": "Kesehatan perangkat",
        "custom": "Kustom"
      },
      "severity": {
        "info": "Info",
        "warning": "Peringatan",
        "critical": "Kritis",
        "emergency": "Darurat"
      },
      "templates": {
        "activityDetected": {
          "title": "Aktivitas terdeteksi",
          "description": "Gunakan untuk aktivitas gerakan, hunian, getaran, suara, atau kehadiran."
        },
        "opened": {
          "title": "Pintu/jendela dibuka",
          "description": "Gunakan untuk pintu, jendela, bukaan, dan pintu garasi."
        },
        "leftOpen": {
          "title": "Dibiarkan terbuka",
          "description": "Beri tahu jika pintu, jendela, atau bukaan tetap aktif beberapa saat."
        },
        "waterLeak": {
          "title": "Kebocoran air",
          "description": "Peringatan kritis untuk sensor kebocoran atau kelembapan."
        },
        "smokeFire": {
          "title": "Asap / kebakaran",
          "description": "Peringatan darurat untuk sensor asap atau panas."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Peringatan darurat untuk sensor karbon monoksida atau gas."
        },
        "tamperDetected": {
          "title": "Sabotase terdeteksi",
          "description": "Peringatan kritis untuk sensor sabotase atau masalah."
        },
        "batteryLow": {
          "title": "Baterai lemah",
          "description": "Peringatan pemeliharaan untuk sensor baterai atau masalah."
        },
        "sensorUnavailable": {
          "title": "Sensor tidak tersedia",
          "description": "Beri peringatan jika sensor biner Home Assistant tetap tidak tersedia."
        },
        "sensorSilent": {
          "title": "Sensor senyap terlalu lama",
          "description": "Beri peringatan jika sensor terkelola atau sensor biner tidak melapor terlalu lama."
        },
        "customBinary": {
          "title": "Peringatan sensor biner Home Assistant kustom",
          "description": "Buat peringatan kustom untuk sensor terkelola atau entitas binary_sensor."
        }
      },
      "triggers": {
        "becomesActive": "Sensor menjadi aktif",
        "staysActive": "Sensor tetap aktif beberapa saat",
        "becomesInactive": "Sensor menjadi tidak aktif",
        "anyChange": "Sensor berubah status",
        "unavailableFor": "Sensor tidak tersedia",
        "noActivityFor": "Sensor tidak melapor beberapa saat"
      },
      "durations": {
        "immediately": "Segera",
        "seconds30": "30 detik",
        "minute1": "1 menit",
        "minutes5": "5 menit",
        "minutes10": "10 menit",
        "minutes30": "30 menit",
        "hour1": "1 jam",
        "hours24": "24 jam",
        "custom": "Kustom"
      },
      "summary": {
        "selectedSensor": "Sensor terpilih",
        "selectedSensors": "Sensor terpilih",
        "noSensorsSelected": "0 dipilih",
        "noTargetsSelected": "Tidak ada target yang dipilih",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensor",
        "targetCount": "{{count}} target",
        "zoneCount": "{{count}} zona",
        "default": "{{sensor}} akan memberi tahu {{targets}} saat aktivitas terdeteksi.",
        "activity": "{{sensor}} akan memberi tahu {{targets}} saat aktivitas terdeteksi.",
        "opened": "{{sensor}} akan memberi tahu {{targets}} saat terbuka.",
        "leftOpen": "{{sensor}} akan memberi tahu {{targets}} jika tetap terbuka selama {{duration}}.",
        "safety": "{{sensor}} akan memberi tahu {{targets}} saat kondisi bahaya terdeteksi.",
        "deviceHealth": "{{sensor}} akan memberi tahu {{targets}} saat perangkat perlu perhatian.",
        "unavailable": "{{sensor}} akan memberi tahu {{targets}} jika tetap tidak tersedia.",
        "silent": "{{sensor}} akan memberi tahu {{targets}} jika tidak melapor selama {{duration}}.",
        "custom": "{{sensor}} akan memberi tahu {{targets}} dengan pemicu yang dipilih.",
        "binarySensorWithSeverity": "{{sensors}} sensor biner -> {{targets}} target · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} sensor terkelola -> {{targets}} target · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zona -> {{targets}} target · {{severity}}",
        "sensorCount_one": "{{count}} sensor",
        "targetCount_one": "{{count}} target",
        "zoneCount_one": "{{count}} zona"
      },
      "conditions": {
        "always": "Selalu",
        "disarmedOnly": "Hanya saat tidak siaga",
        "armedOnly": "Hanya saat siaga",
        "selectedStates": "Status alarm terpilih"
      },
      "discovery": {
        "recommended": "Sensor Home Assistant yang disarankan",
        "rubiseManaged": "Sensor terkelola RUBISE",
        "sourceManaged": "Sensor RF Bridge / MQTT",
        "otherBinary": "Sensor biner Home Assistant lainnya",
        "usesDevicesDiscovery": "Penemuan kandidat memakai ulang model data tampilan Perangkat.",
        "custom": "Kustom",
        "recommendedManaged": "Sensor terkelola yang disarankan",
        "recommendedBinary": "Sensor biner yang disarankan",
        "securityBinary": "Sensor biner keamanan",
        "deviceHealthBinary": "Sensor biner kesehatan perangkat",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "Entitas HA"
      },
      "help": {
        "numericThresholds": "Untuk suhu, kelembapan, CO2, atau ambang numerik lainnya, buat binary_sensor threshold atau template di Home Assistant terlebih dahulu, lalu tambahkan di sini.",
        "binaryOnly": "Target entitas Home Assistant dibatasi pada binary_sensor pada tahap ini, tetapi peringatan sensor biner Home Assistant juga dapat memantau sensor terkelola RUBISE secara langsung.",
        "canAlsoTriggerAlarm": "Ini hanya menambahkan notifikasi. Jika sensor terkelola juga dipakai di Zona, sensor tetap dapat memicu alarm saat siaga.",
        "numericSensorsUnsupported": "Sensor numerik belum didukung untuk peringatan sensor biner Home Assistant.",
        "safetyBinarySensor": "Sensor keselamatan biasanya sebaiknya memakai tingkat keparahan kritis atau darurat.",
        "severityBehavior": "Tingkat keparahan mengatur perilaku notifikasi yang dipakai target terpilih.",
        "notificationOnly": "Peringatan Sensor hanya mengirim notifikasi dan peristiwa. Peringatan ini tidak memicu alarm.",
        "rulesIntro": "Peringatan Sensor memberi tahu target terpilih saat sensor atau zona menjadi aktif. Peringatan ini bekerja bahkan saat alarm tidak siaga dan tidak pernah memicu alarm.",
        "recentAlerts": "Peringatan Sensor terbaru muncul di sini. Anda tidak menambahkan peringatan secara manual dari tab ini."
      },
      "sourceTypes": {
        "sensorRule": "Aturan sensor",
        "zoneRule": "Aturan zona",
        "binaryRule": "Aturan sensor biner",
        "managedSensors": "Sensor terkelola",
        "zones": "Zona",
        "homeAssistantBinarySensors": "Sensor biner Home Assistant"
      },
      "schedule": {
        "always": "Selalu aktif",
        "scheduled": "Terjadwal",
        "disabled": "Nonaktif",
        "from": "Aktif mulai",
        "to": "Aktif sampai",
        "timezone": "Waktu jadwal",
        "scheduledRange": "Terjadwal {{start}}-{{end}}",
        "overnightHelp": "Rentang semalam didukung. Misalnya, 22:00 hingga 06:00 dimulai pada hari yang dipilih dan berlanjut hingga pagi berikutnya."
      },
      "zonePicker": {
        "title": "Pilih zona",
        "subtitle": "Aturan zona otomatis mencakup sensor yang saat ini ditetapkan ke setiap zona yang dipilih.",
        "sensorCount": "{{count}} sensor",
        "emptyWarning": "Zona ini tidak memiliki sensor yang ditetapkan.",
        "emptyBadge": "Zona kosong",
        "sensorCount_one": "{{count}} sensor"
      },
      "preview": {
        "willNotify": "Akan memberi notifikasi:"
      },
      "empty": {
        "noSensors": "Tidak ada sensor yang ditemukan",
        "noRulesTitle": "Belum ada aturan Peringatan Sensor",
        "noRulesBody": "Buat peringatan untuk gerakan, pintu, kebocoran, asap, baterai, sabotase, atau sensor tidak tersedia. Peringatan Sensor mengirim notifikasi bahkan saat alarm tidak siaga.",
        "noRules": "Belum ada aturan peringatan sensor biner Home Assistant yang dikonfigurasi. Tambahkan aturan untuk menerima notifikasi dari sensor terpilih bahkan saat alarm tidak siaga.",
        "noActiveAlerts": "Tidak ada Peringatan Sensor terbaru.",
        "noRecentAlertsTitle": "Tidak ada Peringatan Sensor terbaru.",
        "noRecentAlertsBody": "Saat aturan Peringatan Sensor terpicu, aturan itu akan muncul di sini beserta sensor, tingkat keparahan, target, dan waktunya."
      },
      "status": {
        "active": "aktif",
        "critical": "kritis",
        "acknowledged": "diakui"
      },
      "validation": {
        "ruleNameRequired": "Nama aturan wajib diisi",
        "selectSensor": "Pilih setidaknya satu sensor",
        "selectZone": "Pilih setidaknya satu zona",
        "selectEventType": "Pilih setidaknya satu jenis peristiwa",
        "selectTarget": "Pilih setidaknya satu target notifikasi",
        "invalidSchedule": "Perbaiki rentang waktu jadwal.",
        "invalidCooldown": "Masukkan jeda ulang dari 0 hingga 86400 detik."
      },
      "description": "Kirim notifikasi dari sensor terpilih bahkan saat alarm tidak siaga.",
      "saved": "Peringatan sensor disimpan.",
      "alertSent": "Peringatan uji terkirim.",
      "confirmDelete": "Hapus aturan peringatan sensor ini?",
      "sections": {
        "managed": "Sensor terkelola",
        "binary": "Sensor biner Home Assistant"
      },
      "sources": {
        "managed": "Sensor terkelola",
        "managedShort": "Terkelola",
        "binary": "Sensor biner Home Assistant",
        "binaryShort": "Biner HA",
        "zone": "Zona",
        "zoneShort": "Zona"
      },
      "cooldowns": {
        "none": "Tanpa jeda ulang"
      },
      "alertOnly": {
        "label": "Mode khusus peringatan",
        "badge": "Khusus peringatan",
        "help": "Pindahkan sensor terkelola yang dipilih ke zona khusus peringatan yang tidak memicu. Sensor dapat mengirim notifikasi Peringatan Sensor tetapi tidak akan memicu alarm utama dari zona itu.",
        "zoneName": "Sensor khusus peringatan",
        "unassignWhenUnchecked": "Jika tidak dicentang, RUBISE dapat mengeluarkan sensor terkelola yang dipilih dari zona khusus peringatan dan membiarkannya belum ditetapkan.",
        "confirmTitle": "Pindahkan sensor ke khusus peringatan?",
        "confirmMessage": "Beberapa sensor yang dipilih ditetapkan ke zona alarm. Memindahkannya ke khusus peringatan mengeluarkannya dari zona tersebut.",
        "confirmMove": "Pindahkan ke khusus peringatan",
        "secondaryHelp": "Gunakan ini untuk sensor yang ingin dipantau tanpa menjadikannya pemicu alarm."
      },
      "settings": {
        "description": "Default ini dipakai saat aturan Peringatan Sensor baru tidak menentukan target, tingkat keparahan, atau jeda ulangnya sendiri. Jadwal otomatis memakai waktu Home Assistant. Default ini tidak memengaruhi alarm utama.",
        "defaultGroupHelp": "Dipakai saat aturan Peringatan Sensor baru tidak memilih target notifikasinya sendiri.",
        "defaultSeverity": "Tingkat keparahan default",
        "defaultSeverityHelp": "Dipakai oleh aturan Peringatan Sensor baru atau yang tidak ditentukan. Tingkat keparahan mengatur cara mesin notifikasi yang ada mengirim peringatan.",
        "defaultCooldown": "Jeda ulang default",
        "defaultCooldownHelp": "Berapa lama aturan dan sensor yang sama harus menunggu sebelum dapat memberi tahu lagi.",
        "scheduleTimezoneHelp": "Dipakai untuk jendela Peringatan Sensor terjadwal, termasuk rentang semalam seperti 22:00 hingga 06:00.",
        "fireEventsHelp": "Juga pancarkan peristiwa rubise_home_alarm_sensor_alert saat Peringatan Sensor terpicu. Ini hanya untuk otomatisasi dan pencatatan Home Assistant; tidak memicu alarm. Reaksi Alarm yang ditautkan ke aturan berjalan terlepas dari ini aktif atau tidak."
      },
      "sourceDescriptions": {
        "managed": "Sensor RUBISE yang dikelola oleh sistem alarm. Terbaik untuk pintu, sensor gerakan, sensor RF Bridge, dan sensor alarm terkonfigurasi lainnya.",
        "zone": "Pantau setiap sensor terkelola yang ditetapkan ke zona terpilih. Sensor yang ditambahkan ke zona nanti disertakan secara otomatis.",
        "binary": "Sensor keselamatan atau kehadiran dari Home Assistant, seperti sensor asap, gas, kebocoran, pintu, gerakan, getaran, atau hunian."
      },
      "selection": {
        "managedHelp": "Pilih satu atau lebih sensor terkelola RUBISE untuk dipantau.",
        "zoneHelp": "Pilih satu atau lebih zona. Aturan memantau sensor yang saat ini ditetapkan ke zona tersebut.",
        "zonesHelp": "Pilih satu atau lebih zona. Aturan memantau sensor yang saat ini ditetapkan ke zona tersebut.",
        "binaryHelp": "Pilih satu atau lebih sensor biner Home Assistant untuk dipantau.",
        "missingSaved": "Sensor tersimpan yang perlu perhatian",
        "missingSavedHelp": "Sensor tersimpan ini tidak lagi ada di katalog kandidat saat ini. Hapus centangnya untuk menghilangkan referensi."
      },
      "scheduleDescriptions": {
        "always": "Aturan ini dapat memberi notifikasi kapan saja.",
        "scheduled": "Aturan ini hanya memberi notifikasi pada jendela waktu yang dipilih.",
        "disabled": "Aturan tersimpan tetapi tidak akan memberi notifikasi sampai diaktifkan kembali."
      },
      "errors": {
        "invalid_source": "Pilih apa yang harus dipantau aturan ini.",
        "notification_target_required": "Pilih target notifikasi.",
        "unknown_notification_groups": "Salah satu grup notifikasi yang dipilih sudah tidak ada.",
        "unknown_notification_devices": "Salah satu perangkat notifikasi yang dipilih sudah tidak ada.",
        "invalid_severity": "Pilih tingkat keparahan yang valid.",
        "invalid_sensor_alert_severity": "Pilih tingkat keparahan default yang valid.",
        "invalid_schedule_mode": "Pilih mode jadwal yang valid.",
        "invalid_schedule_window": "Perbaiki rentang waktu jadwal.",
        "scheduled_windows_required": "Tambahkan jendela jadwal atau pilih Selalu aktif.",
        "invalid_schedule_time": "Gunakan waktu jadwal HH:MM yang valid.",
        "invalid_schedule_day": "Pilih hari jadwal yang valid.",
        "invalid_cooldown": "Masukkan jeda ulang dari 0 hingga 86400 detik.",
        "zones_required": "Pilih setidaknya satu zona.",
        "sensors_required": "Pilih setidaknya satu sensor.",
        "entities_required": "Pilih setidaknya satu sensor biner Home Assistant.",
        "only_binary_sensor_supported": "Hanya entitas binary_sensor Home Assistant yang dapat dipakai di sini.",
        "unknown_managed_sensors": "Salah satu sensor terkelola yang dipilih sudah tidak ada.",
        "rule_not_found": "Aturan Peringatan Sensor ini tidak ditemukan.",
        "duplicate_rule_id": "Aturan Peringatan Sensor dengan ID ini sudah ada.",
        "no_enabled_notification_targets": "Tidak ada target notifikasi terpilih yang saat ini aktif dan siap.",
        "notification_delivery_failed": "Uji tidak dapat dikirim ke target notifikasi terpilih mana pun.",
        "unknown_notification_users": "Salah satu orang yang dipilih sudah tidak ada."
      },
      "badges": {
        "info": "Info",
        "warning": "Peringatan",
        "critical": "Kritis",
        "emergency": "Darurat"
      },
      "recent": {
        "clear": "Hapus peringatan terbaru",
        "clearConfirmTitle": "Hapus peringatan terbaru?",
        "clearConfirmBody": "Hapus umpan Peringatan terbaru? Ini hanya menghapus umpan Peringatan Sensor. Tidak menghapus riwayat alarm atau aturan peringatan.",
        "clearSuccess": "Peringatan terbaru dihapus.",
        "retentionTitle": "Umpan peringatan terbaru",
        "retentionDescription": "Peringatan terbaru adalah umpan ringan dari pemicuan Peringatan Sensor. Membantu memverifikasi aturan mana yang baru terpicu.",
        "retentionDays": "Simpan peringatan terbaru selama",
        "retentionDaysHelp": "Jumlah hari untuk menyimpan entri umpan Peringatan Sensor. Rentang yang diizinkan: 1 hingga 365.",
        "maxEntries": "Maksimum peringatan terbaru",
        "maxEntriesHelp": "Jumlah maksimum entri umpan Peringatan Sensor yang disimpan. Rentang yang diizinkan: 10 hingga 1000.",
        "notAlarmHistory": "Umpan ini bukan riwayat alarm atau log audit.",
        "invalidSettings": "Masukkan nilai retensi peringatan terbaru dalam rentang yang diizinkan.",
        "timeToday": "Hari ini, {{time}}",
        "timeYesterday": "Kemarin, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Aturan aktif",
          "needs_attention": "Perlu perhatian / perbaikan manual",
          "temporarily_suspended": "Ditangguhkan sementara",
          "user_disabled": "Dinonaktifkan oleh pengguna"
        },
        "badges": {
          "needsAttention": "Perlu perhatian",
          "suspended": "Ditangguhkan"
        },
        "openDevices": "Buka Perangkat",
        "unknownDevice": "target dihapus atau dinonaktifkan",
        "blockedBy": "Diblokir oleh dependensi perangkat notifikasi: {{devices}}",
        "descriptions": {
          "enabled": "Aturan ini dimaksudkan untuk berjalan dan tidak memiliki penghalang dependensi perangkat yang dihapus.",
          "user_disabled": "Aturan ini dinonaktifkan oleh administrator dan tidak pernah diaktifkan otomatis.",
          "needs_attention": "Pemulihan tidak lagi aman atau mungkin. Tinjau dan simpan target pengganti yang valid sebelum mengaktifkan aturan.",
          "temporarily_suspended": "Aturan ini aktif, tetapi saat ini tidak dapat mengirim apa pun. Setiap aturan menjelaskan apa yang ditunggunya."
        },
        "noPhone": "Tidak ada yang akan diberi tahu. Aktifkan ponsel di Perangkat, atau edit aturan dan pilih siapa yang diberi tahu."
      },
      "alertSentCount": "Peringatan uji diterima oleh {{count}} target.",
      "testPartial": "Peringatan uji diterima oleh {{accepted}} target; {{failed}} target gagal.",
      "testOutcomeUnknown": "Permintaan notifikasi habis waktu setelah dikirim dan mungkin masih sampai.",
      "testNotSent": "Uji tidak terkirim. Aturan ini tidak dapat mengirim peringatan saat ini. Pastikan aturan dan Peringatan Sensor aktif.",
      "testWouldNotFireNow": "Uji terkirim. Peringatan nyata tidak akan berbunyi saat ini karena jadwal atau filter mode aturan ini.",
      "cameraChannels": "Kanal deteksi untuk peringatan ini",
      "deviceRules": {
        "help": "Aturan yang dibuat oleh perangkat terkelola, seperti panel alarm ESPHome. Edit di sini atau di perangkat.",
        "status": "Status",
        "empty": "Belum ada aturan perangkat. Perangkat terkelola yang membuat aturan peringatannya sendiri dicantumkan di sini."
      },
      "reactions": {
        "runs": "Menjalankan: {{reactions}}"
      }
    },
    "devices": {
      "title": "Perangkat",
      "mobileDevices": "Perangkat Seluler",
      "manualAddedDevices": "Perangkat yang Ditambahkan Manual",
      "customEventTargets": "Target Peristiwa Kustom",
      "alarmInputs": "Input Alarm - Sensor Biner",
      "alarmInputsTab": "Input Alarm",
      "actionTargets": {
        "title": "Tindakan Alarm",
        "description": "Hubungkan lampu, sakelar, tombol, skrip, adegan, sirene, dan entitas lain yang dapat dikendalikan agar Resep dapat bereaksi saat status alarm berubah.",
        "sections": {
          "connected": "Perangkat tindakan terhubung",
          "available": "Perangkat tindakan tersedia",
          "manual": "Perangkat tindakan manual"
        },
        "actions": {
          "addAsActionDevice": "Tambahkan sebagai perangkat tindakan",
          "useInRecipes": "Gunakan di Resep",
          "addManualActionDevice": "Tambah perangkat tindakan manual"
        }
      },
      "rfBridgeBinarySensors": "Sensor Biner RF-Bridge",
      "manualInput": "Input Manual",
      "registeredTargets": "Target Terdaftar",
      "discoveredOutputEntities": "Entitas Output yang Ditemukan",
      "eventEntities": "Entitas Peristiwa",
      "managedDevices": "Perangkat terkelola",
      "notes": {
        "mobileDevices": "Target Android dan iPhone ditemukan dari layanan notify mobile_app Home Assistant. Membuka Perangkat atau Notifikasi menyegarkan daftar ini. Ketersediaan hanya informasi.",
        "manualNotify": "Tambahkan layanan notify yang tidak ditemukan otomatis. Gunakan nama layanan seperti yang ditampilkan di HA, misalnya notify.mobile_app_phone atau mobile_app_phone.",
        "customEventTargets": "Target peristiwa kustom dapat dipilih di mana pun target ponsel dapat dipilih, tetapi pengirimannya memicu peristiwa Home Assistant, bukan notifikasi push.",
        "rfBridgeBinarySensors": "Sensor ini dikelola oleh RF Bridge dan dilacak otomatis. Gunakan Ikat sebagai Input untuk menambahkan pengikatan entitas bagi perubahan status secara real-time.",
        "manualInput": "Tambahkan entitas HA apa pun sebagai input alarm - berguna untuk entitas yang tidak ditemukan otomatis, sensor virtual, atau integrasi kustom.",
        "registeredTargets": "Target ini tersedia di Tindakan Alarm dan Jadwal. Tambahkan target kustom untuk entitas yang tidak ditemukan otomatis.",
        "discoveredOutputs": "Lampu, sakelar, dan entitas lain yang dapat dikendalikan yang ditemukan otomatis.",
        "eventEntities": "Entitas peristiwa terpicu oleh tindakan fisik seperti penekanan tombol dan bel pintu. Statusnya selalu berupa stempel waktu; setiap perubahan status berarti suatu peristiwa terjadi. Tambahkan sebagai Sumber Sensor di bawah untuk mengarahkan peristiwa ke alur alarm."
      },
      "empty": {
        "noMobileDevices": "Belum ada perangkat notifikasi aplikasi seluler yang ditemukan.",
        "noManualDevices": "Belum ada perangkat notifikasi manual yang ditambahkan.",
        "noCustomEventTargets": "Belum ada target notifikasi peristiwa kustom yang ditambahkan.",
        "noBinarySensors": "Tidak ditemukan sensor biner yang kompatibel.",
        "noRegisteredTargets": "Belum ada target terdaftar. Daftarkan entitas di bawah atau tambahkan yang kustom.",
        "noOutputEntities": "Tidak ditemukan entitas output.",
        "noEventEntities": "Tidak ditemukan entitas peristiwa melalui penemuan.",
        "noConnectedEventSources": "Belum ada sumber peristiwa yang terhubung. Tambahkan dari daftar di bawah."
      },
      "actions": {
        "bindAsInput": "Ikat sebagai input",
        "scanning": "Memindai...",
        "refreshMobileDevices": "Temukan target notifikasi",
        "manualNotifyDevice": "Perangkat notify manual",
        "customEventTarget": "Target peristiwa kustom",
        "addAlarmInput": "Tambah input alarm",
        "customTarget": "Target kustom",
        "customEvent": "Peristiwa kustom",
        "registerAsTarget": "Daftarkan sebagai target",
        "addAsSensorSource": "Tambahkan sebagai sumber sensor",
        "addCustomEventEntity": "Tambah entitas peristiwa kustom"
      },
      "labels": {
        "customEvent": "Peristiwa kustom",
        "registered": "Terdaftar",
        "sensorSourceActive": "Sumber sensor aktif"
      },
      "intro": {
        "title": "Hubungkan perangkat",
        "body": "Hubungkan entitas Home Assistant ke RUBISE Home Alarm. Perangkat membantu Anda menemukan dan menambahkan entitas; pengelolaan jangka panjang dilakukan di Sensor, Resep, dan Notifikasi."
      },
      "tabs": {
        "alarmSensors": "Sensor Alarm",
        "alarmActions": "Tindakan Alarm",
        "eventSources": "Sumber Peristiwa",
        "notificationDevices": "Perangkat Notifikasi",
        "lifecycle": "Siklus hidup"
      },
      "alarmSensors": {
        "title": "Sensor Alarm",
        "description": "Hubungkan sensor biner Home Assistant, seperti pintu, jendela, sensor gerakan, sensor asap, dan sensor kebocoran, agar dapat memicu alarm.",
        "recommendedDescription": "Sensor biner Home Assistant eksternal yang disarankan biasanya kandidat terbaik untuk ditambahkan sebagai sensor alarm.",
        "rubiseEntitiesDescription": "Sensor biner ini dibuat oleh RUBISE Home Alarm agar terlihat di Home Assistant. Biasanya sudah terhubung melalui sistem sumbernya dan tidak perlu ditambahkan kembali sebagai sensor alarm.",
        "sourceManagedDescription": "Entitas ini berasal dari sumber MQTT atau RF Bridge yang sudah dapat dikelola RUBISE Home Alarm melalui tab Sensor, Pengelola MQTT, atau RF Bridge. Entitas disembunyikan di sini secara default untuk menghindari pengikatan ganda.",
        "otherDescription": "Sensor biner lain mungkin masih dapat dipakai, tetapi kelas perangkatnya bukan salah satu jenis sensor alarm yang umum. Periksa status entitas sebelum menambahkan.",
        "manualDescription": "Tambahkan binary_sensor Home Assistant apa pun sebagai input alarm jika tidak ditemukan otomatis. Gunakan ID entitas persis seperti yang ditampilkan di Home Assistant.",
        "sections": {
          "connected": "Sensor alarm terhubung",
          "recommended": "Sensor Home Assistant yang disarankan",
          "rubiseEntities": "Entitas RUBISE Home Alarm",
          "sourceManaged": "Sensor biner yang dikelola sumber",
          "mqttBinary": "Sensor biner MQTT",
          "rfBridgeBinary": "Sensor biner RF Bridge",
          "other": "Sensor biner lainnya",
          "manual": "Sensor alarm manual"
        },
        "empty": {
          "noConnected": "Belum ada sensor alarm Home Assistant yang terhubung.",
          "noRecommended": "Tidak ditemukan sensor biner eksternal yang disarankan.",
          "noOther": "Tidak ditemukan sensor biner lainnya."
        },
        "actions": {
          "addAsAlarmSensor": "Tambahkan sebagai sensor alarm",
          "manageInSensors": "Kelola di Sensor",
          "viewInSensors": "Lihat di Sensor",
          "alreadyRepresented": "Sudah terwakili",
          "addManualAlarmSensor": "Tambah sensor alarm manual",
          "manageInMqttManager": "Kelola di Pengelola MQTT",
          "manageInRfBridge": "Kelola di RF Bridge"
        },
        "typesHelp": "Apa arti jenis-jenis ini?"
      },
      "eventSources": {
        "title": "Sumber Peristiwa",
        "description": "Hubungkan entitas peristiwa Home Assistant, seperti tombol, bel pintu, remote, atau tindakan sekali jalan, agar peristiwanya dapat diubah menjadi aktivitas sensor alarm.",
        "help": "Sumber peristiwa tidak berperilaku seperti sensor buka/tutup biasa. Sumber ini terpicu saat peristiwa terjadi, lalu kembali menunggu peristiwa berikutnya.",
        "sections": {
          "connected": "Sumber peristiwa terhubung",
          "available": "Sumber peristiwa tersedia",
          "manual": "Sumber peristiwa manual"
        },
        "actions": {
          "addEventSource": "Tambah sumber peristiwa",
          "manageNormalization": "Kelola normalisasi",
          "addManualEventSource": "Tambah sumber peristiwa manual"
        },
        "lastLabel": "terakhir",
        "typesLabel": "jenis"
      },
      "notificationDevices": {
        "title": "Perangkat Notifikasi",
        "description": "Kelola target Companion App, push browser HTML5, entitas notify, layanan lama, dan output peristiwa.",
        "help": "Temukan target notifikasi dari Home Assistant, lalu tinjau dan aktifkan di RUBISE. Layanan manual dan output peristiwa tetap tersedia untuk integrasi yang tidak dapat ditemukan.",
        "sections": {
          "mobile": "Target notifikasi yang ditemukan",
          "manual": "Layanan notifikasi manual",
          "customEvents": "Target notifikasi peristiwa kustom"
        },
        "actions": {
          "configureInNotifications": "Konfigurasikan di Notifikasi",
          "addManualNotifyService": "Tambah layanan notify manual",
          "addCustomEventTarget": "Tambah target peristiwa kustom",
          "removeFromRubise": "Hapus dari RUBISE",
          "restore": "Pulihkan",
          "deletePermanently": "Hapus permanen",
          "completeSetup": "Selesaikan pengaturan",
          "manage": "Kelola",
          "editEventTarget": "Edit peristiwa"
        },
        "lifecycle": {
          "removedTitle": "Perangkat yang dihapus",
          "removedDescription": "Target yang dikecualikan tetap tersimpan agar penemuan tidak dapat menambahkannya kembali. Target dinonaktifkan dan dilepas dari setiap rute RUBISE.",
          "empty": "Tidak ada perangkat notifikasi yang dihapus.",
          "removedAt": "Dihapus: {{time}}",
          "stableId": "ID stabil: {{id}}",
          "notAvailable": "Tidak tersedia",
          "feedback": {
            "removed": "Perangkat dihapus dari RUBISE dan {{count}} referensi aktif dilepas. Rute aman disimpan untuk pemulihan.",
            "restored": "Perangkat dipulihkan dalam keadaan nonaktif. {{restored}} rute aman dipulihkan; {{conflicts}} konflik dan {{manual}} dependensi manual masih perlu ditinjau.",
            "purged": "Konfigurasi perangkat dihapus secara permanen. Riwayat pengiriman tetap tersedia. Aturan yang ditangguhkan dan bergantung padanya kini memerlukan perbaikan manual.",
            "restoredStillOff": "Perangkat dipulihkan tetapi masih mati, jadi belum menerima apa pun. Aktifkan saat Anda siap.",
            "turnOn": "Aktifkan"
          },
          "dialog": {
            "title": "Hapus perangkat notifikasi dari RUBISE?",
            "detach": "Target akan dinonaktifkan dan dilepas dari semua rute notifikasi RUBISE.",
            "discovery": "Penemuan akan mengingat pengecualian dan tidak akan menambahkan kembali atau mengaktifkan target ini.",
            "homeAssistant": "Entitas, perangkat, layanan, atau pendaftaran browser HTML5 Home Assistant yang mendasarinya tidak akan dihapus.",
            "restore": "Anda dapat memulihkannya nanti, tetapi akan kembali dalam keadaan nonaktif dan tanpa rute."
          },
          "purgeDialog": {
            "title": "Hapus permanen perangkat yang dihapus ini?",
            "warning": "Ini menghapus secara permanen konfigurasi perangkat RUBISE, preferensi tersimpan, dan penimpaan templat pesan khusus perangkat. Tidak dapat dipulihkan.",
            "history": "Riwayat pengiriman notifikasi yang ada tetap dipertahankan.",
            "homeAssistant": "Entitas, perangkat, layanan, atau pendaftaran browser HTML5 Home Assistant yang mendasarinya tidak dihapus.",
            "suppression": "Untuk target yang ditemukan Home Assistant, RUBISE hanya menyimpan penanda penekanan tersembunyi agar penemuan tidak dapat membuat ulang perangkat."
          },
          "preview": {
            "automatic": "Perubahan rute yang aman terhadap dependensi",
            "manual": "Persetujuan ulang manual atau status dicabut permanen",
            "routeCount": "{{count}} pengikatan rute aman dapat dilepas atau dipulihkan secara otomatis.",
            "sensorAlerts": "{{count}} aturan Peringatan Sensor dapat ditangguhkan atau dilanjutkan tergantung target aktif yang dapat dipakai.",
            "conflicts": "{{count}} rute tidak dapat dipulihkan secara otomatis karena pemiliknya telah diedit atau dihapus.",
            "conflicts_one": "{{count}} rute tidak dapat dipulihkan secara otomatis karena pemiliknya telah diedit atau dihapus."
          },
          "restoreDialog": {
            "title": "Pulihkan perangkat notifikasi ini ke RUBISE?",
            "manual": "Wewenang tanpa PIN tepercaya, wewenang Siaga Cepat, dan tindakan runtime yang dicabut tidak pernah dipulihkan secara otomatis.",
            "disabled": "Perangkat kembali dalam keadaan nonaktif. Rute dapat dipulihkan, tetapi pengiriman tidak dilanjutkan sampai administrator mengaktifkan perangkat."
          }
        },
        "html5": {
          "status": {
            "available": "Tersedia",
            "entityMissing": "Entitas tidak ada",
            "disabled": "Nonaktif",
            "unknown": "Status tidak diketahui",
            "subscriptionExpired": "Langganan kedaluwarsa",
            "registrationRemoved": "Pendaftaran dihapus",
            "replacementAvailable": "Pengganti tersedia",
            "temporarilyUnavailable": "Sementara tidak tersedia",
            "pendingReload": "Pemuatan ulang sedang berlangsung"
          },
          "actions": {
            "sendTest": "Kirim uji",
            "repair": "Perbaiki",
            "recheck": "Periksa ulang",
            "addTarget": "Tambah target",
            "useReplacement": "Gunakan pengganti",
            "reload": "Muat ulang integrasi",
            "registrationReady": "Saya sudah mendaftarkan browser ini"
          },
          "repair": {
            "stepsTitle": "Langkah pemulihan",
            "manualPath": "Jalur manual: {{path}}.",
            "chooseReplacement": "Pilih pengganti",
            "title": "Perbaiki target push browser",
            "endpoint": "Endpoint HTML5 yang baru ditemukan",
            "stepRegister": "Izinkan notifikasi dan daftarkan push browser HTML5 lagi.",
            "stepOpen": "Buka Home Assistant di browser yang seharusnya menerima notifikasi.",
            "stepRecheck": "Kembali ke sini dan pilih Periksa ulang. Jika endpoint baru muncul, ganti endpoint tersimpan di bawah.",
            "preserveReferences": "Penggantian hanya mengubah endpoint Home Assistant. ID target RUBISE yang stabil dan semua referensi yang ada dipertahankan."
          },
          "candidates": {
            "available": "Tersedia untuk ditambahkan",
            "title": "Pendaftaran browser baru",
            "description": "Endpoint HTML5 ini terlihat di Home Assistant tetapi belum dikonfigurasi di RUBISE. Tinjau nama browser sebelum menambahkan; RUBISE tidak pernah menebak kepemilikan berdasarkan nama."
          },
          "feedback": {
            "rechecked": "Status runtime diperiksa ulang.",
            "reloaded": "Notifikasi Push HTML5 dimuat ulang dan status runtime diperiksa ulang.",
            "reloadUnavailable": "Pemuatan ulang otomatis tidak tersedia. Buka {{path}}, muat ulang, lalu periksa ulang.",
            "testAccepted": "Home Assistant menerima permintaan uji. Ini tidak membuktikan bahwa browser menampilkannya.",
            "testConfirmed": "Browser mengonfirmasi penerimaan notifikasi uji.",
            "testUnconfirmed": "Penyedia push Home Assistant menerima uji, tetapi RUBISE tidak menerima konfirmasi browser dalam 3 detik. Periksa izin notifikasi browser dan OS, data situs dan service worker, serta penanganan HTTPS dan WebSocket reverse proxy.",
            "registrationReady": "Pendaftaran browser dicatat. Muat ulang Notifikasi Push HTML5, lalu periksa ulang endpoint yang baru.",
            "replaced": "Penggantian disimpan. Grup, aturan, dan templat yang ada masih merujuk target RUBISE yang sama."
          },
          "reason": {
            "available": "Home Assistant saat ini menampilkan target push browser ini.",
            "entityMissing": "Entitas notifikasi yang tersimpan saat ini tidak dimuat.",
            "registrationRemoved": "Pendaftaran browser sebelumnya sudah tidak ada di Home Assistant.",
            "disabled": "Entitas notifikasi ini dinonaktifkan di registri entitas Home Assistant.",
            "unknown": "RUBISE tidak dapat menentukan kesehatan runtime target ini saat ini.",
            "pendingReload": "RUBISE meminta Home Assistant memuat ulang Notifikasi Push HTML5 dan sedang menunggu rekonsiliasi.",
            "temporarilyUnavailable": "Target tersimpan sementara tidak tersedia. Konfigurasi dan referensinya dipertahankan.",
            "replacementAvailable": "Pendaftaran browser baru yang belum dikonfigurasi tersedia. Tinjau sebelum mengganti endpoint yang tersimpan.",
            "subscriptionExpired": "Langganan browser menolak pengiriman karena kedaluwarsa. Daftarkan push browser lagi, lalu ganti target ini dengan endpoint yang baru."
          },
          "manualPath": "Pengaturan > Perangkat & layanan > Notifikasi Push HTML5",
          "lastFailure": "Kegagalan kirim terakhir: {{time}}"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Pribadi",
            "notification_only": "Hanya Notifikasi",
            "shared_alarm_interface": "Panel Alarm"
          },
          "configured": "dikonfigurasi",
          "notConfigured": "belum dikonfigurasi",
          "summary": "{{profile}} · tindakan aman: {{status}}",
          "configure": "Konfigurasikan di Pengelola Kredensial"
        },
        "setup": {
          "assignedUser": "Pengguna RUBISE yang ditetapkan",
          "usageProfile": "Profil penggunaan perangkat",
          "pinFallback": "Izinkan cadangan PIN RUBISE",
          "testSeverity": "Tingkat keparahan uji",
          "sendTest": "Kirim uji",
          "browserPush": "Push browser",
          "unassigned": "Tidak ditetapkan",
          "total": "Total target",
          "delivery": "Terima peringatan RUBISE di perangkat ini",
          "companionDevices": "Perangkat Companion App",
          "testTitle": "Uji target notifikasi",
          "otherServices": "Layanan notifikasi lainnya",
          "companionSecurity": "Keamanan Companion pribadi",
          "secureApproval": "Izinkan persetujuan perangkat aman",
          "title": "Konfigurasikan target notifikasi",
          "noBrowserPush": "Tidak ada target push browser yang dikonfigurasi.",
          "deliveryHelp": "Jika diaktifkan, RUBISE mengirim pesan alarm dan sistem ke perangkat ini. Menonaktifkannya menjeda peringatan tanpa menghapus pengaturannya.",
          "securityHelp": "Persetujuan tindakan terlindungi sensitif terhadap keamanan dan langsung disimpan melalui Pengelola Kredensial dengan pemeriksaan administrator dan Kunci Konfigurasi.",
          "effectiveMode": "Mode efektif",
          "addTarget": "Tambah target",
          "transport": "Transpor",
          "useDeviceDefault": "Gunakan default perangkat",
          "readiness": "Kesiapan pengaturan",
          "overrideApplied": "Penimpaan volume diterapkan",
          "receipt": "Status tanda terima",
          "testConfirmed": "Target mengonfirmasi penerimaan notifikasi uji.",
          "testAccepted": "Home Assistant menerima uji. Periksa tujuan untuk memastikan notifikasi ditampilkan.",
          "testKind": "Jenis uji",
          "testActionable": "Tombol tindakan",
          "testPlain": "Notifikasi biasa",
          "testPlainHelp": "Menguji pengiriman dasar tanpa tombol tindakan.",
          "testActionableHelp": "Mengirim tombol Buka RUBISE yang tidak berbahaya. Tidak menyiagakan, mematikan siaga, mengakui, atau menghapus apa pun.",
          "testUnconfirmed": "Home Assistant menyelesaikan permintaan pengiriman, tetapi RUBISE tidak menerima konfirmasi perangkat. Periksa pendaftaran notifikasi Companion App, izin, dan diagnostik push.",
          "appTitle": "Atur Aplikasi RUBISE",
          "essentials": "Esensial",
          "appRegistration": "Pendaftaran aplikasi",
          "appRegistrationHelp": "Pilih pendaftaran Aplikasi RUBISE tertunda yang ditampilkan di ponsel yang sedang Anda atur.",
          "selectAppRegistration": "Pilih pendaftaran aplikasi",
          "appRegistrationRequired": "Pilih pendaftaran Aplikasi RUBISE tertunda untuk target notifikasi ini.",
          "advanced": "Pengaturan notifikasi dan keamanan lanjutan",
          "advancedSecurity": "Kebijakan tindakan terlindungi",
          "readinessHelp": "Setiap pemeriksaan harus lolos sebelum perangkat pribadi ini dapat menyetujui tindakan alarm yang dilindungi secara aman.",
          "deliveryReadinessHelp": "Verifikasi memeriksa pengiriman dan persyaratan untuk profil penggunaan yang dipilih.",
          "readinessNotChecked": "Simpan dan verifikasi untuk memeriksa perangkat ini.",
          "userRequired": "Pilih pengguna RUBISE yang ditetapkan untuk profil antarmuka alarm Pribadi atau Bersama.",
          "saveAndVerify": "Simpan dan verifikasi",
          "savingAndVerifying": "Menyimpan dan memverifikasi…",
          "verifiedReady": "Pengaturan disimpan dan perangkat ini siap.",
          "verifiedAttention": "Pengaturan disimpan, tetapi satu atau beberapa pemeriksaan kesiapan perlu perhatian.",
          "savedVerificationFailed": "Pengaturan disimpan, tetapi kesiapan tidak dapat diperiksa. Periksa koneksi dan coba verifikasi lagi.",
          "partialSave": "Keamanan Companion disimpan, tetapi pengaturan notifikasi tidak. Status keamanan yang tersimpan telah disegarkan; tinjau kesalahan dan simpan lagi.",
          "saveFailed": "Pengaturan Companion App tidak dapat disimpan.",
          "reviewStep": "Tinjauan",
          "previous": "Kembali",
          "next": "Berikutnya",
          "identityStep": "Identitas",
          "alertsStep": "Peringatan & keamanan",
          "progressLabel": "Kemajuan pengaturan perangkat",
          "staleConflict": "Pengaturan ini berubah di tempat lain saat Anda mengedit. Draf Anda dipertahankan. Tinjau bidang berikut sebelum menyimpan lagi: {{fields}}"
        },
        "appLabel": "RUBISE App",
        "status": {
          "ready": "Siap",
          "setupRequired": "Perlu pengaturan",
          "needsAttention": "Perlu perhatian"
        },
        "summary": {
          "user": "Pengguna: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Pengiriman: {{status}}",
          "secureActions": "Tindakan aman: {{status}}"
        },
        "registrations": {
          "title": "Pendaftaran aplikasi",
          "description": "Kelola instalasi Aplikasi RUBISE yang telah terhubung ke instans Home Assistant ini. Wewenang pendaftaran terpisah dari pengiriman target notifikasi.",
          "status": {
            "pending": "Menunggu pengaturan",
            "active": "Aktif",
            "signed_out": "Keluar",
            "disabled": "Nonaktif",
            "revoked": "Dicabut"
          },
          "select": "Pilih {{name}}",
          "reportedName": "Nama perangkat yang dilaporkan: {{name}}",
          "platformVersion": "{{platform}} · aplikasi {{version}}",
          "lastSeen": "Terakhir terlihat: {{time}}",
          "stableId": "ID pendaftaran: {{id}}",
          "assignedUser": "Pengguna yang ditetapkan: {{user}}",
          "linkedTarget": "Target notifikasi: {{target}}",
          "notLinked": "Tidak tertaut",
          "revokedAt": "Dicabut: {{time}}",
          "manageTarget": "Kelola target",
          "rename": "Ganti nama",
          "enable": "Aktifkan kembali",
          "disable": "Nonaktifkan",
          "revoke": "Cabut",
          "selected": "{{count}} pendaftaran tertunda dipilih",
          "revokeSelected": "Cabut yang dipilih",
          "empty": "Belum ada pendaftaran Aplikasi RUBISE yang terhubung.",
          "revokedTitle": "Lanjutan · Riwayat pendaftaran",
          "revokedDescription": "Catatan yang dicabut disembunyikan dari daftar perangkat utama dan dihapus otomatis setelah periode retensi yang dikonfigurasi.",
          "noRevoked": "Tidak ada pendaftaran yang dicabut.",
          "feedback": {
            "set_alias": "Nama pendaftaran disimpan.",
            "disable": "{{count}} pendaftaran dinonaktifkan.",
            "enable": "{{count}} pendaftaran diaktifkan kembali.",
            "revoke": "{{count}} pendaftaran dicabut dan dilepas tautannya dari RUBISE.",
            "reject_takeover": "Permintaan perubahan akun ditolak.",
            "approve_takeover": "Perubahan akun disetujui. Perangkat harus menyelesaikan pengaturan lagi.",
            "deny_role_request": "Permintaan peran ditolak. Peran yang sudah disetujui tidak berubah.",
            "approve_targetless_panel": "Panel Alarm disetujui. Pengiriman notifikasi tetap tidak tertaut.",
            "disable_one": "{{count}} pendaftaran dinonaktifkan.",
            "enable_one": "{{count}} pendaftaran diaktifkan kembali.",
            "revoke_one": "{{count}} pendaftaran dicabut dan dilepas tautannya dari RUBISE.",
            "sos_button_on": "Tombol SOS diaktifkan untuk ponsel ini.",
            "sos_button_off": "Tombol SOS dinonaktifkan untuk ponsel ini."
          },
          "manageFailed": "Perubahan pendaftaran aplikasi tidak dapat disimpan.",
          "noTarget": "RUBISE belum dapat membuat target pengaturan untuk pendaftaran aplikasi ini. Biarkan aplikasi tetap terhubung, lalu coba Selesaikan pengaturan lagi.",
          "renameTitle": "Ganti nama pendaftaran aplikasi",
          "selectTargetTitle": "Pilih target notifikasi",
          "revokeTitle": "Cabut {{count}} pendaftaran aplikasi?",
          "alias": "Alias administrator",
          "aliasHelp": "Nama ini hanya disimpan di RUBISE dan tidak ditimpa saat aplikasi tersambung kembali. Biarkan kosong untuk memakai nama perangkat yang dilaporkan.",
          "selectTargetHelp": "Pilih target notifikasi Home Assistant untuk {{name}}.",
          "notificationTarget": "Target notifikasi",
          "revokeWarning": "Pencabutan bersifat final. Akses RUBISE, kunci terdaftar, penetapan, dan persetujuan aman yang tertunda untuk pendaftaran yang dipilih akan dihapus.",
          "haRegistrationRemains": "RUBISE juga menghapus perangkat ponsel ini beserta sensornya dari Home Assistant. Perangkat Home Assistant Companion tidak terpengaruh.",
          "confirmRevoke": "Cabut pendaftaran",
          "ready": "Siap",
          "setupRequired": "Perlu pengaturan",
          "offline": "Offline",
          "needsAttention": "Perlu perhatian",
          "advancedDiagnostics": "Diagnostik lanjutan",
          "saveRetention": "Simpan pengaturan retensi",
          "haCleanup": "Bersihkan perangkat aplikasi Home Assistant",
          "haCleanupHelp": "Menghapus perangkat dan sensor yang ditinggalkan oleh login aplikasi RUBISE lama atau yang diganti di Home Assistant. Perangkat Home Assistant Companion tidak pernah disentuh.",
          "haCleanupConfirm": "Hapus {count} perangkat aplikasi RUBISE usang dari Home Assistant? {names}",
          "haCleanupNone": "Tidak ada perangkat aplikasi RUBISE usang di Home Assistant.",
          "haCleanupDone": "{count} perangkat aplikasi RUBISE usang dihapus dari Home Assistant.",
          "signedOut": "Keluar",
          "revocationReason": "Alasan: {{reason}}",
          "rejectTakeover": "Tolak permintaan",
          "historyPage": "Halaman {{page}} dari {{pages}}",
          "notificationReady": "Peringatan RUBISE siap",
          "registrationHistory": "Riwayat pendaftaran",
          "notificationPaused": "Peringatan RUBISE dijeda",
          "approveTakeover": "Setujui perubahan akun",
          "rejectTakeoverTitle": "Tolak perubahan akun ini?",
          "lastTrustedActivity": "Aktivitas tepercaya terakhir: {{time}}",
          "approveTakeoverTitle": "Setujui perubahan akun ini?",
          "revokedRetention": "Retensi catatan yang dicabut (hari)",
          "inactiveExpiry": "Kedaluwarsa pendaftaran tidak aktif (hari)",
          "rejectTakeoverWarning": "Akun yang meminta tidak akan menerima wewenang apa pun. Pendaftaran dan penetapan saat ini tidak berubah.",
          "retentionConfirm": "{{count}} pendaftaran telah melampaui {{days}} hari tidak aktif dan akan segera dicabut. Terapkan masa kedaluwarsa yang lebih pendek ini?",
          "retentionHelp": "Perangkat yang tertunda, aktif, dan keluar dicabut setelah 1–365 hari tidak aktif. Perangkat yang dinonaktifkan dikecualikan. Detail yang dicabut disimpan selama 7–365 hari.",
          "approveTakeoverWarning": "Penetapan sebelumnya dan setiap kunci operasional perangkat akan dihapus. Akun Home Assistant yang baru harus menyelesaikan pengaturan sebelum menerima wewenang RUBISE apa pun.",
          "orphanedTransport": "Transpor aplikasi seluler Home Assistant yang digantikan tidak dapat dihapus secara otomatis. Transpor itu tidak memiliki wewenang RUBISE; hapus entri perangkat Home Assistant lama saat pemeliharaan.",
          "takeoverPending": "Penyambungan kembali dari pengguna Home Assistant yang berbeda diverifikasi oleh perangkat ini pada {{time}}. Tidak ada wewenang yang dipindahkan. Tinjau akunnya dan cabut pendaftaran ini jika perubahan itu diharapkan.",
          "denyRoleRequest": "Tolak permintaan peran",
          "effectiveRole": "Peran yang disetujui: {{role}}",
          "approveWithoutNotifications": "Setujui tanpa notifikasi",
          "roleRequestPending": "Peran yang diminta: {{role}}. Kontrol alarm dijeda sampai permintaan ini diselesaikan di pengaturan perangkat.",
          "denyRoleConfirm": "Tolak permintaan untuk {{role}}? Peran yang saat ini disetujui dan pendaftaran perangkat akan dipertahankan.",
          "disabled": "Nonaktif",
          "manageRegistration": "Kelola pendaftaran",
          "sosButton": {
            "title": "Tombol SOS",
            "confirm": "Ponsel ini akan menampilkan tombol SOS. Menekan dan menahan memicu keadaan darurat. Tidak perlu PIN.",
            "limit": "Hanya ponsel pribadi pada rilis ini.",
            "hiddenUntilOn": "Sampai SOS diaktifkan, tombol tetap tersembunyi."
          },
          "notifyNameConflict": "Pendaftaran RUBISE ini dan aplikasi lain di ponsel yang sama, biasanya Home Assistant Companion, memakai nama notify Home Assistant {{service}} yang sama. Otomatisasi yang memakainya mungkin menjangkau aplikasi yang salah. Cabut pendaftaran ini jika aplikasi RUBISE tidak lagi terpasang, atau buka aplikasi RUBISE agar terdaftar dengan namanya sendiri.",
          "replacedTargetOff": "Ponsel ini telah mengambil alih notifikasi dari {{name}}, yang masih tidak menerima peringatan apa pun.",
          "bringBackReplaced": "Kembalikan {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Perangkat aktif",
            "help": "Pulihkan perangkat ini jika dihapus dari RUBISE."
          },
          "target_enabled": {
            "label": "Peringatan RUBISE diaktifkan",
            "help": "Aktifkan Terima peringatan RUBISE di perangkat ini, lalu simpan lagi."
          },
          "target_available": {
            "label": "Home Assistant dapat menjangkau aplikasi",
            "help": "Buka aplikasi dan periksa pendaftaran notifikasi Home Assistant serta izinnya."
          },
          "user_assigned": {
            "label": "Pengguna RUBISE ditetapkan",
            "help": "Pilih orang yang memiliki atau memakai perangkat ini."
          },
          "user_access": {
            "label": "Pengguna yang ditetapkan saat ini memiliki akses",
            "help": "Tinjau jadwal akses dan izin pengguna."
          },
          "personal_profile": {
            "label": "Profil pribadi dipilih",
            "help": "Persetujuan perangkat aman memerlukan profil Pribadi."
          },
          "secure_action_enabled": {
            "label": "Persetujuan perangkat aman diaktifkan",
            "help": "Aktifkan persetujuan perangkat aman untuk tindakan alarm yang dilindungi."
          },
          "capability_supported": {
            "label": "Tindakan terautentikasi didukung",
            "help": "Perbarui atau daftarkan ulang aplikasi RUBISE agar Home Assistant melaporkan dukungan tindakan terautentikasi."
          },
          "restore_reconciled": {
            "label": "Status keamanan yang dipulihkan direkonsiliasi",
            "help": "Tinjau dan simpan penetapan perangkat setelah memulihkan cadangan."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Pintu / gerbang",
          "description": "Melaporkan apakah pintu, gerbang, atau sensor kontak serupa terbuka atau tertutup. Biasanya memicu alarm saat menjadi terbuka."
        },
        "window": {
          "label": "Jendela",
          "description": "Melaporkan apakah sensor kontak jendela terbuka atau tertutup. Biasanya memicu alarm saat menjadi terbuka."
        },
        "opening": {
          "label": "Bukaan",
          "description": "Melaporkan apakah pintu, jendela, palka, atau bukaan serupa terbuka atau tertutup."
        },
        "motion": {
          "label": "Gerakan",
          "description": "Melaporkan gerakan. Biasanya memicu alarm saat gerakan menjadi aktif."
        },
        "occupancy": {
          "label": "Hunian",
          "description": "Melaporkan kehadiran atau hunian. Biasanya memicu alarm saat kehadiran menjadi aktif."
        },
        "vibration": {
          "label": "Getaran",
          "description": "Melaporkan guncangan, sabotase, benturan, atau pergerakan pada objek yang dilindungi."
        },
        "smoke": {
          "label": "Asap",
          "description": "Melaporkan deteksi asap. Biasanya dipakai untuk peringatan keselamatan dan notifikasi mendesak."
        },
        "moisture": {
          "label": "Kelembapan / kebocoran air",
          "description": "Melaporkan deteksi air atau kelembapan. Biasanya dipakai untuk peringatan keselamatan atau reaksi otomatisasi."
        },
        "gas": {
          "label": "Gas",
          "description": "Melaporkan deteksi gas berbahaya. Biasanya dipakai untuk peringatan keselamatan dan notifikasi mendesak."
        },
        "carbonMonoxide": {
          "label": "Karbon monoksida",
          "description": "Melaporkan deteksi karbon monoksida. Biasanya dipakai untuk peringatan keselamatan dan notifikasi mendesak."
        },
        "tamper": {
          "label": "Sabotase",
          "description": "Melaporkan bahwa sensor atau perangkat mungkin telah dibuka, dipindahkan, atau disabotase."
        },
        "battery": {
          "label": "Baterai",
          "description": "Melaporkan kondisi baterai lemah. Biasanya berguna untuk notifikasi pemeliharaan, bukan sebagai pemicu alarm penyusupan."
        },
        "unknown": {
          "label": "Tidak diketahui",
          "description": "Entitas tidak menampilkan kelas perangkat yang dikenali. Anda tetap dapat menambahkannya secara manual, tetapi pastikan status mana yang dihitung sebagai aktif."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lampu",
          "description": "Dapat dinyalakan/dimatikan dan mungkin mendukung kecerahan, warna, atau efek."
        },
        "switch": {
          "label": "Sakelar",
          "description": "Perangkat hidup/mati sederhana seperti relai sirene, colokan, atau sakelar daya."
        },
        "button": {
          "label": "Tombol",
          "description": "Tindakan sesaat seperti reboot, pulsa, uji, atau pemicu. Tombol tidak tetap hidup atau mati."
        },
        "script": {
          "label": "Skrip",
          "description": "Menjalankan skrip Home Assistant. Berguna untuk reaksi alarm yang kompleks."
        },
        "scene": {
          "label": "Adegan",
          "description": "Mengaktifkan adegan Home Assistant yang tersimpan."
        },
        "siren": {
          "label": "Sirene",
          "description": "Mengendalikan entitas sirene jika tersedia. Berguna untuk reaksi yang dipicu alarm."
        },
        "select": {
          "label": "Pilihan",
          "description": "Entitas lanjutan yang dapat dikendalikan dengan opsi yang dapat dipilih. Gunakan hanya jika Anda memahami perilaku perangkat."
        },
        "number": {
          "label": "Angka",
          "description": "Entitas lanjutan yang dapat dikendalikan dengan nilai numerik. Gunakan hanya jika Anda memahami perilaku perangkat."
        }
      },
      "badges": {
        "connected": "Terhubung",
        "available": "Tersedia",
        "unavailable": "Tidak tersedia",
        "unknown": "Tidak diketahui",
        "rubiseEntity": "Entitas RUBISE",
        "sourceManaged": "Dikelola sumber",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "RF Bridge Terintegrasi",
        "externalRfBridge": "RF Bridge Eksternal",
        "autoDiscovered": "Otomatis"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Sensor biner RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Sensor biner yang ditampilkan oleh RF Bridge terintegrasi. Hanya ditampilkan jika penampilan sensor biner RF Bridge diaktifkan."
      },
      "sourceManaged": {
        "title": "Sensor biner yang dikelola sumber",
        "description": "Entitas ini dihasilkan atau dikelola oleh sumber RUBISE Home Alarm seperti MQTT atau RF Bridge. Entitas disembunyikan di sini secara default untuk menghindari pengikatan ganda.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "RF Bridge Eksternal",
          "haEntity": "Entitas HA",
          "rubiseInternal": "RUBISE",
          "unknown": "Tidak diketahui"
        },
        "actions": {
          "manageMqtt": "Kelola di Pengelola MQTT",
          "manageRfBridge": "Kelola di RF Bridge",
          "manageSensors": "Kelola di Sensor",
          "internalSource": "Sumber internal",
          "unknownSource": "Sumber tidak diketahui"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Hapus permanen entitas yang sudah dihapus ini dari RUBISE?",
        "homeAssistantUnchanged": "Entitas atau perangkat Home Assistant yang mendasarinya tidak dihapus.",
        "purgedFeedback": "Entitas yang dihapus telah dihapus permanen dari penyimpanan RUBISE. Entitas dapat ditemukan lagi jika masih ada di Home Assistant.",
        "excludeWarning": "Hapus entitas ini dari RUBISE? Tautan RUBISE yang aktif akan dilepas, dan entitas tetap tersedia di Perangkat yang dihapus untuk dipulihkan.",
        "purgeWarning": "Ini menghapus pengecualian yang tersimpan dan tidak dapat dibatalkan. Jika entitas masih ada di Home Assistant, penemuan dapat menawarkannya lagi sebagai kandidat baru.",
        "excludedFeedback": "Entitas dihapus dari RUBISE. {{count}} tautan aktif dilepas.",
        "restoredFeedback": "Entitas dikembalikan ke penemuan. Tinjau dan aktifkan kembali sebelum dapat memicu rute alarm."
      },
      "lifecycle": {
        "sosUse": "Sumber pemicu SOS yang memakai sensor ini: {{count}}. Sumber itu tidak dapat memulai SOS selama sensor dihapus, dan penghapusan permanen ikut menghapusnya.",
        "recoveryUnavailable": "Pengaturan tersimpan untuk item ini tidak ada, sehingga tidak dapat dipulihkan. Pilih “{{purge}}”, lalu “{{forget}}” di “{{suppressed}}”, dan tambahkan lagi.",
        "views": {
          "active": "Aktif",
          "suppressed": "Ditekan",
          "needs_attention": "Perlu perhatian",
          "excluded": "Dikecualikan"
        },
        "types": {
          "action_target": "Tindakan alarm",
          "notification_target": "Target notifikasi",
          "alarm_sensor": "Sensor alarm",
          "event_source": "Sumber peristiwa",
          "credential_reader": "Pembaca kredensial"
        },
        "actions": {
          "enable": "Aktifkan",
          "disable": "Nonaktifkan",
          "restore": "Pulihkan",
          "forget": "Lupakan",
          "exclude": "Kecualikan",
          "purge": "Hapus permanen"
        },
        "selectResource": "Pilih {{name}}",
        "selected": "{{count}} dipilih",
        "viewsLabel": "Tampilan siklus hidup",
        "title": "Pusat Siklus Hidup",
        "previewTitle": "Tinjau perubahan siklus hidup",
        "empty": "Tidak ada sumber daya yang cocok dengan tampilan siklus hidup ini.",
        "confirm": {
          "enable": "Penggunaan runtime dilanjutkan. Dependensi yang tidak berubah dilanjutkan hanya jika setiap sumber daya yang diperlukan aktif dan diaktifkan.",
          "disable": "Penggunaan runtime dijeda, tetapi dependensi tersimpan tetap terhubung.",
          "forget": "Nisan penekanan dihapus secara permanen. Penemuan dapat menawarkan sumber daya ini lagi.",
          "restore": "Sumber daya dipulihkan dalam keadaan nonaktif. Aturan yang bergantung padanya tetap ditangguhkan sampai Anda menekan Aktifkan. Hubungan aman yang tidak berubah dipulihkan sekarang; wewenang keamanan tetap memerlukan persetujuan manual.",
          "purge": "Data konfigurasi dan pemulihan dihapus secara permanen. Sebuah nisan minimal tetap ada agar penemuan tidak dapat membuat ulang sumber daya.",
          "exclude": "Sumber daya akan dinonaktifkan, dilepas dari penggunaan langsung, dan ditekan dari penemuan. Hubungan yang aman dipertahankan untuk pemulihan yang diperiksa konfliknya."
        },
        "previewDescription": "Tinjau {{action}} untuk {{count}} sumber daya. Seluruh kelompok berhasil atau tidak ada perubahan yang disimpan.",
        "description": "Kelola sumber daya RUBISE umum di satu tempat. Sumber daya Pengelola ESPHome dan RF Bridge tetap di panelnya masing-masing.",
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "Aplikasi Companion",
          "mobile_app": "Aplikasi seluler",
          "ha_entity": "Entitas Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Status tidak diketahui",
          "runtime": "Runtime",
          "available": "Tersedia",
          "unavailable": "Tidak tersedia"
        }
      },
      "dialogs": {
        "activeStates": "Status aktif (dipisahkan koma)",
        "activeStatesHelp": "Bawaan: \"on\"",
        "addAlarmInput": "Tambah input alarm",
        "addCustomEvent": "Tambah peristiwa kustom",
        "addCustomTarget": "Tambah target kustom",
        "addEvent": "Tambah peristiwa",
        "addSensorSource": "Tambahkan sebagai sumber sensor",
        "addTarget": "Tambah target",
        "bind": "Ikat",
        "bindHeading": "Ikat — {{name}}",
        "createNewSensor": "Buat sensor baru",
        "customEventIntro": "Peristiwa kustom muncul di pembuat tindakan Resep dan dipicu melalui bus peristiwa Home Assistant. Gunakan ini saat Anda ingin memicu otomatisasi Anda sendiri alih-alih mengendalikan perangkat secara langsung.",
        "customEventNameHelp": "Label yang mudah dibaca yang ditampilkan di pemilih tindakan Resep",
        "customEventTypeHelp": "String jenis peristiwa Home Assistant yang dipicu",
        "customEventTypes": "Jenis kustom (dipisahkan koma, opsional)",
        "customTargetEntityHelp": "ID entitas Home Assistant lengkap dari perangkat",
        "customTargetNameHelp": "Default berupa nama ramah entitas atau ID entitas",
        "displayNameHelp": "Default berupa versi yang mudah dibaca dari nama layanan",
        "displayNameOptional": "Nama tampilan (opsional)",
        "displayNamePickerHelp": "Ditampilkan di pemilih target notifikasi",
        "enableTargetNow": "Aktifkan sebagai target notifikasi sekarang",
        "entityFound": "Ditemukan: {{name}} — status: {{state}}",
        "entityFoundName": "Ditemukan: {{name}}",
        "entityId": "ID entitas",
        "entityIdHelp": "ID entitas Home Assistant lengkap untuk dipakai sebagai pemicu input alarm",
        "entityLabel": "Entitas",
        "entityNotFound": "Tidak ditemukan di Home Assistant — tetap akan disimpan.",
        "eventType": "Jenis peristiwa",
        "eventTypeHelp": "Jenis peristiwa Home Assistant yang dipicu saat target ini menerima notifikasi",
        "eventTypesFilter": "Filter jenis peristiwa (opsional — jika tidak ada yang dipilih, semua peristiwa memicu)",
        "label": "Label",
        "linkExistingSensor": "Tautkan ke sensor yang ada",
        "missingEventType": "jenis peristiwa tidak ada",
        "notifyEntityHelp": "Pilih atau masukkan entitas notify Home Assistant. Target Browser Push memakai callback HTML5 jika tersedia.",
        "notifyService": "Layanan notify",
        "notifyServiceHelp": "Gunakan nama layanan notify Home Assistant. Awalan notify. bersifat opsional.",
        "outputModes": {
          "notificationMirror": "Cerminkan setiap notifikasi yang cocok",
          "routedTarget": "Target yang dirutekan"
        },
        "payloadPresets": {
          "compact": "Ringkas",
          "custom_fields": "Bidang kustom",
          "custom_payload": "Payload kustom",
          "full_safe": "Aman lengkap",
          "standard": "Standar"
        },
        "payloadProfiles": {
          "basicMessage": "Pesan dasar",
          "customData": "Data kustom",
          "mobileApp": "Kompatibilitas Aplikasi Seluler",
          "titleMessage": "Judul + pesan"
        },
        "selectSensor": "Pilih sensor",
        "sensorIdExtHelp": "Harus diakhiri dengan _ext untuk sensor yang terikat entitas",
        "sensorIdPatternHelp": "Harus cocok dengan [a-z0-9_]+; disarankan diakhiri dengan _ext",
        "staticEventData": "JSON data peristiwa statis",
        "staticEventDataHelp": "Objek opsional yang digabungkan ke peristiwa Home Assistant yang dipicu. Contoh: {\"route\":\"security\"}",
        "targetExists": "Target ini sudah ada. Menyimpan akan memperbarui nama dan status aktifnya.",
        "targetSensor": "Sensor target"
      },
      "errors": {
        "eventTypeFormat": "Jenis peristiwa hanya boleh berisi huruf, angka, dan garis bawah",
        "alreadyRegistered": "Target ini sudah terdaftar",
        "bindingFailed": "Pengikatan sensor gagal",
        "entityIdRequired": "ID entitas wajib diisi",
        "eventTypeRequired": "Jenis peristiwa wajib diisi",
        "lifecycleFailed": "Perubahan siklus hidup perangkat notifikasi gagal",
        "notifyEntityRequired": "Entitas notify wajib diisi",
        "notifyServiceRequired": "Layanan notify wajib diisi",
        "selectExistingSensor": "Pilih sensor yang sudah ada",
        "sensorIdExists": "ID sensor sudah ada",
        "sensorIdFormat": "ID sensor harus cocok dengan [a-z0-9_]+",
        "sensorIdRequired": "ID sensor wajib diisi",
        "sensorNameRequired": "Nama sensor wajib diisi",
        "sensorNotFound": "Sensor tidak ditemukan"
      }
    },
    "recipes": {
      "title": "Resep",
      "alarmReactions": "Reaksi alarm",
      "inputAdapters": "Adaptor input",
      "vacationSchedules": "Jadwal liburan",
      "addAlarmAction": "Tambah Tindakan Alarm",
      "editAlarmAction": "Edit Tindakan Alarm",
      "addSchedule": "Tambah Jadwal",
      "editSchedule": "Edit Jadwal",
      "noAlarmActions": "Belum ada tindakan alarm yang dikonfigurasi.",
      "noSchedules": "Belum ada jadwal yang dikonfigurasi.",
      "noActions": "Tanpa tindakan",
      "test": "Uji",
      "testing": "Menguji...",
      "fired": "Terpicu!",
      "vacation": {
        "title": "Jadwal liburan",
        "haTime": "Waktu HA",
        "schedulerStatus": "Penjadwal",
        "schedulerActive": "aktif",
        "schedulerDisabled": "nonaktif",
        "registeredSchedules": "jadwal terdaftar",
        "invalidSchedulesWarning": "{{count}} jadwal tidak valid tidak terdaftar.",
        "addSchedule": "Tambah jadwal liburan",
        "editSchedule": "Edit jadwal",
        "empty": {
          "title": "Belum ada jadwal liburan.",
          "description": "Buat jadwal sederhana untuk menyalakan lampu atau sakelar saat Anda pergi."
        },
        "name": "Nama jadwal",
        "enabled": "Aktif",
        "manualOn": "Manual menyala",
        "manualOnHelp": "Mode liburan manual untuk jadwal ini. Tidak menonaktifkan eksekusi terjadwal.",
        "days": "Hari",
        "everyDay": "Setiap hari",
        "startTime": "Waktu mulai",
        "endTime": "Waktu akhir",
        "startAction": "Tindakan mulai",
        "endActionHelp": "Tindakan akhir hanya berjalan saat jadwal memiliki tindakan akhir yang eksplisit.",
        "test": "Uji",
        "nextRun": "Berikutnya",
        "nextRunNone": "Tidak ada eksekusi berikutnya",
        "lastRun": "Terakhir",
        "neverRun": "Belum pernah berjalan",
        "lastResult": "Hasil terakhir",
        "errors": {
          "scheduleFailed": "Jadwal gagal."
        },
        "validation": {
          "nameRequired": "Nama jadwal wajib diisi",
          "daysRequired": "Pilih setidaknya satu hari",
          "invalidTime": "Masukkan waktu yang valid",
          "actionRequired": "Pilih target tindakan dan layanan"
        },
        "requireVacationMode": "Wajibkan mode Liburan",
        "requireVacationModeHelp": "Jika diaktifkan, jadwal ini hanya berjalan saat alarm siaga liburan.",
        "status": {
          "disabled": "Nonaktif",
          "invalid": "Tidak valid",
          "no_action": "Tanpa tindakan",
          "scheduled": "Terjadwal",
          "completed": "Selesai"
        },
        "scope": "Cakupan",
        "manualSimulation": {
          "label": "Simulasi liburan manual",
          "description": "Menyalakan jadwal ini segera untuk simulasi kehadiran manual atau pengujian. Waktu mulai dan akhir terjadwal tetap berfungsi normal.",
          "badge": "Simulasi manual",
          "help": "Menjalankan jadwal liburan ini seolah-olah sedang aktif. Berguna untuk simulasi kehadiran atau pengujian. Waktu mulai dan akhir terjadwal tetap berfungsi normal.",
          "on": "Simulasi manual menyala",
          "off": "Simulasi manual mati"
        },
        "onlyVacationMode": {
          "label": "Hanya jalankan dalam mode Liburan",
          "description": "Jika diaktifkan, jadwal ini berjalan hanya saat alarm siaga liburan. Matikan ini jika Anda ingin rutinitas kehadiran yang sama berjalan meskipun mode Liburan tidak aktif.",
          "badge": "Hanya mode Liburan"
        },
        "startActions": "Tindakan mulai",
        "endActions": "Tindakan akhir",
        "actionsHelp": "Tindakan mulai berjalan pada waktu mulai. Tindakan akhir hanya berjalan saat waktu akhir dikonfigurasi.",
        "endActionsHelp": "Tindakan akhir berjalan pada waktu akhir. Biarkan kosong agar RUBISE menurunkan tindakan kebalikan yang aman jika memungkinkan.",
        "enabledHelp": "Mengizinkan jadwal liburan ini berjalan pada waktu terjadwalnya.",
        "enabledBadge": "Aktif",
        "disabledBadge": "Nonaktif",
        "controls": "Kontrol",
        "scheduleControls": "Kontrol jadwal",
        "scopeAndControl": "Cakupan dan kontrol",
        "browserTime": "Waktu browser",
        "timezoneMismatch": "Zona waktu berbeda — waktu jadwal ditafsirkan dalam waktu Home Assistant."
      },
      "manualOn": "Manual NYALA",
      "fields": {
        "label": "Label",
        "triggerWhenAlarmStateIs": "Picu saat status alarm adalah:",
        "offTime": "Waktu mati",
        "activeDays": "Hari aktif",
        "onlyVacationMode": "Hanya aktif dalam mode Liburan",
        "manualOverrideActive": "Penimpaan manual aktif",
        "manualOverrideHelp": "Memaksa tindakan menyala berjalan segera terlepas dari status alarm. Berguna untuk pengujian.",
        "onTimeActions": "Tindakan waktu menyala (waktu mati membalik turn_on -> turn_off secara otomatis):",
        "triggerWhenSensorAlertFires": "Saat Peringatan Sensor terpicu:"
      },
      "description": "Resep menjalankan tindakan sederhana saat alarm berubah status atau saat jadwal tercapai. Resep dapat mengendalikan lampu, sakelar, adegan, skrip, atau memancarkan peristiwa kompatibilitas. Resep tidak menggantikan otomatisasi Home Assistant; resep menyediakan pintasan umum yang berfokus pada alarm.",
      "tabs": {
        "alarmReactions": "Reaksi Alarm",
        "actionSchedules": "Jadwal Tindakan",
        "vacationSchedules": "Jadwal Liburan",
        "alarmScheduler": "Penjadwal Alarm",
        "smartArmTriggers": "Pemicu Siaga Cerdas",
        "tags": "Tag"
      },
      "help": {
        "alarmReactions": "Jalankan tindakan saat alarm memasuki status yang dipilih, seperti terpicu, siaga keluar, atau tidak siaga, atau saat aturan Peringatan Sensor yang tertaut terpicu.",
        "actionSchedules": "Jalankan tindakan pada waktu tetap. Anda dapat membatasi jadwal pada satu mode alarm secara opsional.",
        "vacationSchedules": "Jalankan tindakan bergaya kehadiran saat Anda pergi atau saat mode Liburan aktif.",
        "alarmScheduler": "Siagakan alarm secara otomatis pada waktu tetap. Mematikan siaga terjadwal bersifat opsional dan harus dipakai dengan hati-hati.",
        "smartArmTriggers": "Biarkan sensor terpilih meminta penyiagaan melalui alur alarm normal. Siaga Cerdas hanya dapat menyiagakan; tidak pernah mematikan siaga alarm."
      },
      "actions": {
        "title": "Tindakan",
        "add": "Tambah tindakan",
        "addReaction": "Tambah reaksi",
        "deviceAction": "Tindakan perangkat",
        "deviceActionHelp": "Kendalikan entitas Home Assistant yang dikenal dan dapat ditangani langsung oleh RUBISE, seperti lampu, sakelar, adegan, skrip, atau pembantu.",
        "customEvent": "Peristiwa kustom",
        "customEventHelp": "Peristiwa Kustom memicu peristiwa Home Assistant untuk kompatibilitas dengan otomatisasi atau integrasi yang tidak dikendalikan langsung oleh RUBISE.",
        "editorHelp": "Pilih target terdaftar jika tersedia. Gunakan ID entitas manual hanya jika target tidak tercantum.",
        "eventType": "Jenis peristiwa",
        "eventData": "JSON data peristiwa",
        "eventDataHelp": "Gunakan JSON yang valid. Gunakan {} jika tidak ada data yang diperlukan.",
        "customEvents": "Peristiwa kustom",
        "noTargets": "Belum ada target terdaftar. Buka Perangkat dan daftarkan target, atau masukkan ID entitas secara manual.",
        "entityId": "ID entitas",
        "state": "Status",
        "entityNotFound": "Entitas tidak ditemukan di Home Assistant",
        "selectAction": "Pilih tindakan...",
        "service": "Layanan, misalnya turn_on",
        "types": {
          "device": "Tindakan perangkat",
          "homeAssistantService": "Layanan Home Assistant",
          "sceneScript": "Adegan atau skrip",
          "customEvent": "Peristiwa kustom"
        },
        "helpers": {
          "device": "Kendalikan entitas Home Assistant yang dikenal dan dapat ditangani langsung oleh RUBISE, seperti lampu, sakelar, adegan, skrip, atau pembantu.",
          "homeAssistantService": "Panggil layanan Home Assistant seperti light.turn_on, switch.turn_off, atau script.turn_on.",
          "sceneScript": "Aktifkan adegan atau jalankan skrip.",
          "customEvent": "Picu peristiwa Home Assistant untuk kompatibilitas dengan otomatisasi atau integrasi lain.",
          "eventData": "Data peristiwa harus berupa JSON yang valid. Gunakan {} jika tidak ada data yang diperlukan.",
          "serviceData": "Data layanan Home Assistant opsional sebagai JSON. Gunakan {} jika tidak ada data yang diperlukan."
        },
        "editor": {
          "type": "Jenis tindakan",
          "chooseRegisteredTarget": "Pilih target terdaftar",
          "manualEntityHelp": "Gunakan ini hanya jika target tidak tercantum.",
          "noTargets": "Tidak ada target terdaftar. Masukkan ID entitas Home Assistant secara manual.",
          "serviceName": "Nama layanan",
          "serviceData": "JSON data layanan",
          "addSuccessAction": "Tambah tindakan keberhasilan",
          "addReactionAction": "Tambah tindakan reaksi",
          "addScheduledAction": "Tambah tindakan terjadwal",
          "addStartAction": "Tambah tindakan mulai",
          "addEndAction": "Tambah tindakan akhir",
          "target": "Target",
          "manualEntityId": "ID entitas manual",
          "remove": "Hapus tindakan"
        },
        "validation": {
          "invalidJson": "Data peristiwa harus berupa JSON yang valid. Gunakan {} jika tidak ada data yang diperlukan."
        },
        "compatibilityAcknowledge": "Saya memahami tindakan kompatibilitas ini dapat mengoperasikan entitas Home Assistant yang dipilih.",
        "compatibilityWarning": "Panggilan layanan manual lanjutan melewati editor tindakan terdaftar. RUBISE tetap memvalidasi domain, layanan, entitas, dan datanya saat eksekusi.",
        "devicesGroup": "Perangkat",
        "eventOptionPrefix": "[Peristiwa] {{name}}"
      },
      "dialogs": {
        "addReaction": "Tambah reaksi alarm",
        "editReaction": "Edit reaksi alarm",
        "reactionSubtitle": "Kirim tindakan Home Assistant saat status alarm yang dipilih terjadi atau Peringatan Sensor yang tertaut terpicu.",
        "triggerHelp": "Pilih status alarm mana yang akan menjalankan reaksi ini. Contoh: Terpicu menyalakan lampu saat alarm berbunyi.",
        "actionScheduleSubtitle": "Jalankan tindakan pada waktu tetap. Anda dapat membatasi jadwal pada satu mode alarm secara opsional.",
        "vacationSubtitle": "Jalankan tindakan bergaya kehadiran saat Anda pergi atau saat mode Liburan aktif.",
        "alarmScheduleSubtitle": "Minta penyiagaan alarm atau mematikan siaga opsional melalui alur alarm yang ada.",
        "overnightHelp": "Rentang semalam didukung. Misalnya, 22:00 hingga 06:00 dimulai pada hari yang dipilih dan berlanjut hingga pagi berikutnya.",
        "sensorAlertTriggerHelp": "Pilih aturan Peringatan Sensor yang menjalankan reaksi ini saat terpicu, bahkan jika tidak ada ponsel yang menerima peringatan. Gunakan status alarm, aturan Peringatan Sensor, atau keduanya.",
        "noSensorAlertRules": "Belum ada aturan Peringatan Sensor. Tambahkan satu di tab Peringatan Sensor."
      },
      "validation": {
        "nameRequired": "Nama wajib diisi",
        "daysRequired": "Pilih setidaknya satu hari",
        "invalidTime": "Masukkan waktu yang valid",
        "invalidJson": "Data peristiwa harus berupa JSON yang valid. Gunakan {} jika tidak ada data yang diperlukan.",
        "triggerRequired": "Pilih setidaknya satu status alarm atau aturan Peringatan Sensor"
      },
      "modeFilters": {
        "always": "Selalu",
        "disarmed": "Hanya saat tidak siaga",
        "armedHome": "Hanya saat siaga di rumah",
        "armedAway": "Hanya saat siaga keluar",
        "armedNight": "Hanya saat siaga malam",
        "armedVacation": "Hanya saat siaga liburan",
        "armedCustomBypass": "Hanya saat siaga bypass kustom"
      },
      "actionSchedules": {
        "add": "Tambah jadwal tindakan",
        "edit": "Edit jadwal tindakan",
        "modeFilter": "Batas mode alarm",
        "empty": {
          "title": "Belum ada jadwal tindakan.",
          "description": "Tambahkan jadwal untuk menjalankan tindakan Home Assistant sederhana pada waktu tetap."
        },
        "startActions": "Tindakan mulai",
        "endActions": "Tindakan akhir",
        "regenerateEndActions": "Buat ulang tindakan akhir",
        "regenerateConfirm": "Ganti tindakan akhir saat ini dengan kebalikan aman yang diturunkan dari tindakan mulai?",
        "endActionsHelp": "Tindakan akhir berjalan pada waktu akhir sesuai urutan yang ditampilkan. Tindakan ini disimpan terpisah dari fase mulai."
      },
      "scheduler": {
        "add": "Tambah jadwal alarm",
        "edit": "Edit jadwal alarm",
        "alarmAction": "Tindakan alarm",
        "time": "Waktu",
        "timezone": "Zona waktu",
        "allowDisarm": "Izinkan jadwal ini mematikan siaga alarm",
        "allowDisarmHelp": "Mematikan siaga terjadwal dapat mengurangi keamanan. Aktifkan hanya untuk rutinitas tepercaya.",
        "disarmWarning": "Mematikan siaga terjadwal dapat mengurangi keamanan. Gunakan hanya untuk rutinitas tepercaya.",
        "disarmBadge": "Matikan siaga terjadwal",
        "successActions": "Tindakan setelah berhasil",
        "successActionsHelp": "Tindakan opsional yang berjalan hanya setelah tindakan alarm terjadwal berhasil.",
        "empty": {
          "title": "Belum ada jadwal alarm.",
          "description": "Tambahkan jadwal untuk menyiagakan alarm secara otomatis."
        },
        "actions": {
          "armHome": "Siagakan di rumah",
          "armAway": "Siagakan keluar",
          "armNight": "Siagakan malam",
          "armVacation": "Siagakan liburan",
          "armCustomBypass": "Siagakan bypass kustom",
          "disarm": "Matikan siaga"
        },
        "pinPolicies": {
          "backend": "Gunakan pengaturan alarm",
          "always": "Selalu wajibkan PIN",
          "never": "Tanpa PIN, hanya jika backend mengizinkan"
        },
        "validation": {
          "disarmRequiresConfirmation": "Aktifkan konfirmasi matikan siaga terjadwal sebelum menyimpan jadwal matikan siaga."
        },
        "approved": "Disetujui",
        "approvalRequired": "Perlu persetujuan",
        "reviewApprove": "Tinjau dan setujui",
        "approvalConfirm": "Setujui jadwal yang persis ini? Perubahan berikutnya pada tindakan, waktu, pengulangan, atau tindakan keberhasilannya akan mencabut persetujuan. Waktu mengikuti Home Assistant secara otomatis.",
        "scopedApprovalHelp": "Menyimpan perubahan mencabut persetujuan sebelumnya. Administrator harus meninjau dan menyetujui definisi tindakan, waktu, pengulangan, dan tindakan keberhasilan yang persis ini sebelum dapat diaktifkan. Waktu jadwal mengikuti Home Assistant secara otomatis."
      },
      "reactions": {
        "add": "Tambah reaksi",
        "edit": "Edit reaksi",
        "sensorAlertBadge": "Peringatan Sensor: {{name}}",
        "ruleRemoved": "Aturan dihapus"
      },
      "schedules": {
        "addActionSchedule": "Tambah jadwal tindakan",
        "addVacationSchedule": "Tambah jadwal liburan"
      },
      "smartArm": {
        "add": "Tambah pemicu Siaga Cerdas",
        "enableFeature": "Aktifkan Pemicu Siaga Cerdas",
        "globalStatus": "Siaga Cerdas",
        "enabled": "Aktif",
        "disabled": "Nonaktif",
        "invalid": "Tidak valid",
        "rulesConfigured": "aturan dikonfigurasi",
        "conditions": "Kondisi",
        "cooldown": "jeda ulang {{seconds}} dtk",
        "oncePerWindow": "Sekali per jendela jadwal",
        "delay": "jeda tertunda",
        "lastResult": "Hasil terakhir",
        "lastOk": "Siap disiagakan",
        "test": "Uji",
        "testWouldRun": "Uji akan meminta penyiagaan",
        "testWouldNotRun": "Uji tidak akan berjalan",
        "sourceUnknown": "Sumber tidak diketahui",
        "safetyNote": "Pemicu Siaga Cerdas hanya meminta penyiagaan melalui alur alarm yang ada. Pemicu tidak dapat mematikan siaga, melewati aturan PIN, atau mengubah status alarm secara langsung.",
        "armOnlyWarning": "Siaga Cerdas hanya untuk menyiagakan. Gunakan Penjadwal Alarm untuk matikan siaga berbasis jam, dan biarkan matikan siaga bersifat opt-in di sana.",
        "empty": {
          "title": "Belum ada pemicu Siaga Cerdas.",
          "description": "Tambahkan pemicu agar sensor tepercaya dapat meminta penyiagaan saat kondisi yang tepat terpenuhi."
        },
        "pending": {
          "title": "Siaga Cerdas tertunda",
          "runsAt": "berjalan pada",
          "cancel": "Batalkan penyiagaan tertunda"
        },
        "dialog": {
          "add": "Tambah pemicu Siaga Cerdas",
          "edit": "Edit pemicu Siaga Cerdas",
          "subtitle": "Pilih sensor, pemicu, tindakan siaga, jadwal, dan pengaman. Fitur ini hanya meminta penyiagaan."
        },
        "templates": {
          "title": "Templat awal",
          "leave_house": {
            "title": "Meninggalkan rumah",
            "description": "Gunakan pintu keluar akhir, gerbang, atau pintu luar untuk meminta Siagakan keluar."
          },
          "bedtime": {
            "title": "Waktu tidur",
            "description": "Gunakan sensor lorong atau kamar tidur untuk meminta Siagakan malam pada malam hari."
          },
          "manual_sensor": {
            "title": "Sensor kustom",
            "description": "Mulai dari permintaan siaga sederhana berbasis sensor."
          },
          "area_protection": {
            "title": "Perlindungan area",
            "description": "Gunakan sensor area untuk meminta penyiagaan mode yang dipilih setelah jeda tertunda."
          }
        },
        "sections": {
          "source": "Sumber",
          "trigger": "Pemicu",
          "action": "Permintaan siaga",
          "schedule": "Jadwal",
          "conditions": "Pengaman"
        },
        "fields": {
          "name": "Nama pemicu",
          "enabledHelp": "Pemicu Siaga Cerdas yang dinonaktifkan tetap tersimpan tetapi tidak meminta penyiagaan.",
          "manualEntity": "ID entitas Home Assistant manual",
          "durationSeconds": "Detik durasi",
          "windowSeconds": "Detik jendela penutupan",
          "delaySeconds": "Detik jeda tertunda",
          "pinPolicy": "Kebijakan PIN",
          "allowCancel": "Izinkan pembatalan selama jeda tertunda",
          "allowCancelHelp": "Jika sensor berubah kembali selama penundaan, siaga yang tertunda dibatalkan. Ini tidak berlaku untuk “Menjadi aktif” dan “Terbuka”, karena tombol dan sensor gerak kembali normal dengan sendirinya.",
          "from": "Dari",
          "to": "Sampai",
          "timezone": "Zona waktu",
          "blockTriggered": "Blokir saat alarm terpicu",
          "blockTriggeredHelp": "Menghindari dimulainya permintaan penyiagaan baru selama alarm aktif.",
          "blockPending": "Blokir saat alarm tertunda",
          "blockPendingHelp": "Menghindari penumpukan permintaan Siaga Cerdas di atas jeda masuk atau keluar.",
          "blockSos": "Blokir saat SOS / Paksaan",
          "blockSosHelp": "Insiden darurat mencegah permintaan penyiagaan otomatis.",
          "cooldownSeconds": "Detik jeda ulang",
          "disarmBlockSeconds": "Tunggu setelah siaga dimatikan (detik)",
          "disarmBlockHelp": "Sensor tidak dapat menyiagakan sesaat setelah siaga dimatikan, sehingga pulang ke rumah tidak menyiagakan alarm lagi. 0 menonaktifkan ini.",
          "oncePerWindow": "Sekali per jendela jadwal",
          "oncePerWindowHelp": "Mencegah pemicu yang sama menyiagakan berulang kali dalam satu jendela terjadwal."
        },
        "sources": {
          "choose": "Pilih sumber sensor",
          "managed": "Sensor terkelola",
          "rfBridge": "Sensor RF Bridge",
          "binarySensors": "Sensor biner Home Assistant",
          "sensor": "Sensor terkelola",
          "rf_bridge_sensor": "Sensor RF Bridge",
          "ha_binary_sensor": "Sensor biner Home Assistant",
          "service": "Sumber layanan"
        },
        "sourceHelp": "Gunakan sensor tepercaya yang mewakili perilaku kehadiran atau keluar yang disengaja. Sumber Siaga Cerdas sebaiknya bukan sensor yang sering berkedip atau terpicu tidak sengaja.",
        "triggers": {
          "becomesActive": "Menjadi aktif",
          "becomesInactive": "Menjadi tidak aktif",
          "opens": "Terbuka",
          "closes": "Tertutup",
          "activeFor": "Aktif selama",
          "inactiveFor": "Tidak aktif selama",
          "opensThenCloses": "Terbuka lalu tertutup"
        },
        "triggerHelp": "Pilih transisi sensor yang harus meminta penyiagaan. Pemicu durasi menunggu sebelum mengevaluasi kondisi.",
        "pinPolicies": {
          "useAlarmSettings": "Gunakan pengaturan alarm",
          "neverRequirePin": "Tanpa PIN, hanya jika backend mengizinkan",
          "requireConfirmation": "Wajibkan konfirmasi"
        },
        "schedule": {
          "always": "Selalu aktif",
          "scheduled": "Terjadwal",
          "disabled": "Nonaktif"
        },
        "scheduleHelp": {
          "always": "Pemicu ini dapat meminta penyiagaan kapan saja.",
          "scheduled": "Pemicu ini hanya meminta penyiagaan selama jendela waktu yang dipilih. Rentang semalam didukung.",
          "disabled": "Pemicu tersimpan tetapi tidak akan meminta penyiagaan sampai diaktifkan kembali."
        },
        "validation": {
          "sourceRequired": "Pilih sensor sumber atau masukkan entitas sensor biner Home Assistant."
        },
        "blockReasons": {
          "none": "Tidak ada alasan pemblokiran",
          "disabled": "Nonaktif",
          "global_disabled": "Siaga Cerdas dinonaktifkan",
          "validation_failed": "Validasi gagal",
          "schedule_disabled": "Jadwal dinonaktifkan",
          "outside_schedule": "Di luar jadwal",
          "alarm_state_not_allowed": "Status alarm tidak diizinkan",
          "alarm_triggered": "Alarm terpicu",
          "alarm_pending": "Alarm tertunda",
          "sos_active": "SOS / Paksaan aktif",
          "pending_exists": "Permintaan Siaga Cerdas lain sedang tertunda",
          "cooldown_active": "Jeda ulang aktif",
          "already_ran_this_window": "Sudah berjalan selama jendela jadwal ini",
          "clear_zone_active": "Zona normal yang diperlukan sedang aktif",
          "clear_sensor_active": "Sensor normal yang diperlukan sedang aktif",
          "required_entity_inactive": "Entitas yang diperlukan tidak aktif",
          "required_entity_active": "Entitas yang harus tidak aktif sedang aktif",
          "no_motion_window": "Kondisi tanpa gerakan tidak terpenuhi",
          "presence_home": "Kondisi kehadiran menyatakan ada orang di rumah",
          "presence_away": "Kondisi kehadiran menyatakan semua orang pergi",
          "requires_confirmation": "Konfirmasi diperlukan",
          "pending_expired": "Penundaan berakhir saat Home Assistant mati",
          "confirmation_not_sent": "Tidak ada ponsel yang dapat dimintai konfirmasi",
          "dependency_suspended": "Dijeda: sensor yang digunakan dinonaktifkan atau dihapus",
          "no_matching_rule": "Tidak ada aturan yang cocok",
          "source_inactive": "Sumber tidak aktif",
          "rule_not_found": "Aturan tidak ditemukan",
          "disarm_not_supported": "Siaga Cerdas tidak dapat mematikan siaga",
          "invalid_alarm_action": "Tindakan siaga tidak valid",
          "source_required": "Sumber diperlukan",
          "invalid_schedule": "Jadwal tidak valid",
          "days_required": "Pilih setidaknya satu hari",
          "allowed": "Diizinkan",
          "feature_disabled": "Siaga Cerdas dinonaktifkan",
          "rule_disabled": "Aturan dinonaktifkan",
          "schedule_inactive": "Di luar jadwal",
          "pending_rule_exists": "Permintaan Siaga Cerdas lain sedang tertunda",
          "already_fired_this_window": "Sudah berjalan selama jendela jadwal ini",
          "zone_not_clear": "Zona normal yang diperlukan sedang aktif",
          "sensor_not_clear": "Sensor normal yang diperlukan sedang aktif",
          "entity_condition_failed": "Kondisi entitas tidak terpenuhi",
          "motion_recently_detected": "Kondisi gerakan terbaru tidak terpenuhi",
          "manual_disarm_block": "Diblokir setelah matikan siaga manual",
          "unknown_source": "Sumber tidak diketahui",
          "trigger_not_matched": "Kondisi pemicu tidak cocok",
          "waiting_for_close": "Menunggu peristiwa penutupan",
          "location_profile_disabled": "Profil keberangkatan ponsel dinonaktifkan",
          "location_safety_ack_required": "Pengakuan keselamatan diperlukan",
          "location_entity_required": "Entitas kehadiran diperlukan",
          "location_invalid_entity": "Entitas kehadiran tidak valid",
          "location_state_unsafe": "Status kehadiran tidak diketahui atau tidak tersedia",
          "location_not_home_before_departure": "Entitas tidak berada di Rumah sebelum berangkat",
          "location_not_away": "Entitas tidak jauh dari Rumah",
          "location_not_everyone_away": "Tidak semua yang dipilih sedang pergi",
          "location_stale": "Pembaruan kehadiran terlalu lama",
          "location_condition_failed": "Kondisi jangan-siagakan aktif",
          "location_episode_active": "Kasus keberangkatan sudah tertunda",
          "location_episode_completed": "Kasus keberangkatan ini sudah berjalan",
          "location_alarm_not_disarmed": "Alarm tidak dalam keadaan tidak siaga",
          "household_home": "Ada orang di rumah",
          "household_unavailable": "Kehadiran rumah tangga tidak tersedia",
          "household_unknown": "Lokasi anggota rumah tangga tidak diketahui",
          "user_absent": "Orang ditandai Tidak di rumah"
        }
      },
      "locationAware": {
        "title": "Penyiagaan keberangkatan ponsel",
        "description": "Siagakan alarm secara opsional saat entitas kehadiran Home Assistant yang dipilih meninggalkan Rumah. Ini hanya memakai zona Rumah Home Assistant.",
        "globalEnabled": "Aktifkan penyiagaan keberangkatan ponsel",
        "add": "Tambah profil penyiagaan ponsel",
        "minutes": "mnt masa tenggang",
        "episode": "Kasus",
        "resetEpisode": "Atur ulang kasus",
        "testWouldArm": "Uji akan meminta penyiagaan",
        "testWouldNotArm": "Uji tidak akan menyiagakan",
        "testArmAccepted": "Uji siaga diterima",
        "testArmFailed": "Uji siaga gagal",
        "safetyNote": "Penyiagaan keberangkatan ponsel bersifat opsional dan konservatif. Fitur ini tidak pernah mematikan siaga, hanya menyimpan lokasi GPS jika opsi itu diaktifkan, dan memeriksa bahwa alarm masih tidak siaga sebelum meminta penyiagaan.",
        "armOnlyWarning": "Fitur ini hanya dapat menyiagakan. Fitur ini tidak pernah mematikan siaga alarm dan tidak pernah melewati alur alarm normal.",
        "policyHelp": "Orang tertentu memantau satu orang yang dipilih. Salah satu yang dipilih memantau entitas pertama yang dipilih yang meninggalkan Rumah. Semua yang dipilih menunggu sampai semua entitas yang dipilih pergi.",
        "noPresenceEntities": "Tidak ditemukan entitas person atau device_tracker. Buat person atau device tracker Home Assistant terlebih dahulu.",
        "safetyAckText": "Tinjau dengan cermat sebelum mengaktifkan. Status lokasi yang tidak diketahui atau tidak tersedia ditangani secara aman (fail closed), dan ponsel yang sudah pergi setelah restart tidak menyiagakan sampai kembali ke Rumah dan pergi lagi.",
        "empty": {
          "title": "Belum ada profil keberangkatan ponsel.",
          "description": "Tambahkan profil untuk meminta penyiagaan setelah ponsel atau orang yang dipilih meninggalkan Rumah."
        },
        "dialog": {
          "add": "Tambah penyiagaan keberangkatan ponsel",
          "edit": "Edit penyiagaan keberangkatan ponsel",
          "subtitle": "Gunakan entitas person atau device_tracker Home Assistant untuk meminta penyiagaan setelah keberangkatan. Nilai lokasi tidak disimpan oleh RUBISE."
        },
        "sections": {
          "departure": "Pemicu keberangkatan",
          "armRequest": "Permintaan siaga",
          "conditions": "Jangan siagakan saat",
          "notificationRouting": "Perutean notifikasi"
        },
        "fields": {
          "name": "Nama profil",
          "enabledHelp": "Profil yang dinonaktifkan tetap tersimpan tetapi tidak meminta penyiagaan.",
          "triggerPolicy": "Kebijakan pemicu",
          "entities": "Entitas kehadiran",
          "primaryEntity": "Orang tertentu",
          "graceMinutes": "Menit masa tenggang",
          "recentUpdateHours": "Jam jendela pembaruan terbaru",
          "requireRecentUpdate": "Wajibkan pembaruan kehadiran terbaru",
          "requireRecentUpdateHelp": "Memblokir penyiagaan jika entitas kehadiran yang dipilih belum diperbarui baru-baru ini.",
          "requireConfirmedLocation": "Tunggu lokasi terkonfirmasi sebelum menyiagakan",
          "requireConfirmedLocationHelp": "Jika mati, RUBISE menyiagakan saat hitung mundur berakhir, meskipun ponsel ini tidak dapat mengirim lokasi baru. Laporan di rumah tetap membatalkannya.",
          "manualDisarmSuppression": "Tekan setelah matikan siaga manual",
          "manualDisarmSuppressionHelp": "Setelah profil ini menyiagakan, profil tidak akan menyiagakan lagi sampai entitas keberangkatan kembali ke Rumah dan pergi lagi.",
          "safetyAcknowledged": "Saya memahami ini dapat menyiagakan alarm saat ponsel yang dipilih meninggalkan Rumah.",
          "graceRadiusEnabled": "Tampilkan margin peta diagnostik",
          "graceRadiusDistance": "Margin tampilan peta",
          "graceRadiusUnit": "Satuan",
          "graceRadiusHelp": "Hanya bantuan visual. Status Home Assistant tetap menentukan Di rumah atau Pergi; margin ini tidak pernah mengizinkan penyiagaan.",
          "behavior": "Setelah masa tenggang keberangkatan",
          "targetArmMode": "Mode siaga target",
          "quickArmDevice": "Perangkat notifikasi Siaga Cepat",
          "chooseNotificationDevice": "Pilih perangkat notifikasi",
          "quickArmDeviceHelp": "Permintaan keberangkatan hanya dikirim ke perangkat notifikasi yang dikonfigurasi ini.",
          "quickArmAuthentication": "Autentikasi Siaga Cepat",
          "assignedUser": "Pengguna RUBISE yang ditetapkan",
          "chooseUser": "Pilih pengguna",
          "assignedUserHelp": "Diperlukan untuk Siaga Cepat tanpa PIN agar izin dapat diperiksa tanpa menebak.",
          "blockedResultRoute": "Beri tahu saat permintaan siaga diblokir",
          "primaryNotificationTarget": "Target notifikasi utama",
          "notificationGroups": "Grup notifikasi"
        },
        "policies": {
          "specificPerson": "Orang tertentu pergi",
          "anySelected": "Salah satu orang terpilih pergi",
          "everyoneSelected": "Semua yang dipilih pergi"
        },
        "conditions": {
          "help": "Pengaman opsional ini terpisah dari pemicu keberangkatan. Jika suatu kondisi tidak dapat dievaluasi, profil tidak menyiagakan.",
          "add": "Tambah kondisi",
          "entity": "ID entitas",
          "operator": "Operator",
          "value": "Nilai",
          "operators": {
            "stateEquals": "Status sama dengan",
            "stateNotEquals": "Status tidak sama dengan",
            "stateIn": "Status adalah salah satu dari",
            "numericAbove": "Status numerik di atas",
            "numericBelow": "Status numerik di bawah",
            "isUnknown": "Tidak diketahui",
            "isUnavailable": "Tidak tersedia"
          }
        },
        "validation": {
          "entityRequired": "Pilih setidaknya satu orang atau pelacak perangkat.",
          "primaryRequired": "Pilih orang tertentu yang akan dipantau.",
          "safetyAckRequired": "Akui catatan keselamatan sebelum mengaktifkan profil ini.",
          "quickArmDeviceRequired": "Pilih perangkat notifikasi yang harus menerima permintaan Siaga Cepat.",
          "quickArmUserRequired": "Pilih pengguna RUBISE untuk Siaga Cepat tanpa PIN.",
          "quickArmNoPinAckRequired": "Akui peringatan Siaga Cepat tanpa PIN sebelum menyimpan.",
          "notificationTargetRequired": "Pilih setidaknya satu perangkat atau grup notifikasi untuk profil keberangkatan ini."
        },
        "setupAndTest": "Siapkan & uji",
        "setupPrimary": "Siapkan penyiagaan keberangkatan ponsel",
        "onboardingAction": "Tambah profil",
        "viewSetupSteps": "Lihat langkah pengaturan",
        "status": {
          "noProfiles": "Mati - tidak ada profil",
          "paused": "Dijeda",
          "monitoring": "Memantau {count} profil"
        },
        "master": {
          "title": "Otomatisasi keberangkatan ponsel",
          "description": "Saat mati, semua profil keberangkatan ponsel dijeda. Kontrol alarm manual dan pengaturan profil yang tersimpan tidak berubah."
        },
        "readiness": {
          "ready": "Siap",
          "paused": "Dijeda",
          "needs_home_zone": "Perlu perhatian",
          "needs_presence_entity": "Perlu perhatian",
          "entity_unavailable": "Perlu perhatian",
          "presence_stale": "Perlu perhatian",
          "coordinates_unavailable": "Penanda peta tidak tersedia",
          "invalid_profile": "Perlu perhatian",
          "condition_error": "Diblokir",
          "blocked": "Diblokir",
          "waiting_for_departure": "Menunggu keberangkatan",
          "grace_active": "Masa tenggang",
          "already_armed": "Dilewati",
          "suppressed": "Ditekan",
          "needs_notification_target": "Perlu target notifikasi"
        },
        "readinessDescriptions": {
          "ready": "Profil memiliki informasi yang diperlukan untuk kasus keberangkatan yang aman.",
          "feature_disabled": "Otomatisasi keberangkatan ponsel atau Siaga Cerdas dijeda.",
          "location_profile_disabled": "Profil ini tersimpan tetapi dinonaktifkan.",
          "needs_home_zone": "Lokasi atau radius zona Rumah Home Assistant tidak tersedia.",
          "needs_presence_entity": "Pilih entitas person atau device_tracker yang valid.",
          "entity_unavailable": "Entitas kehadiran yang dipilih tidak diketahui atau tidak tersedia.",
          "presence_stale": "Ponsel atau orang yang dipilih belum memberikan pembaruan terbaru.",
          "coordinates_unavailable": "Pelacak ini hanya membagikan status zona. Penyiagaan keberangkatan mungkin tetap berfungsi, tetapi penanda tidak dapat ditampilkan.",
          "invalid_profile": "Profil memiliki pengaturan yang hilang atau tidak valid.",
          "condition_error": "Kondisi Jangan Siagakan tidak dapat dievaluasi.",
          "location_condition_failed": "Kondisi Jangan Siagakan aktif.",
          "already_armed": "Alarm tidak dalam keadaan tidak siaga, jadi tidak ada permintaan siaga otomatis yang akan dibuat.",
          "waiting_for_departure": "Profil menunggu transisi nyata dari Di rumah ke Pergi.",
          "already_away_no_episode": "Entitas yang dipilih sudah pergi. Kembali ke Rumah, lalu pergi lagi untuk memulai kasus keberangkatan baru.",
          "grace_active": "Keberangkatan terdeteksi dan masa tenggang sedang berjalan.",
          "suppressed": "Perlindungan matikan siaga manual menekan permintaan siaga otomatis lain untuk keberangkatan ini.",
          "allowed": "Pemeriksaan saat ini lolos.",
          "location_not_away": "Entitas yang dipilih tidak jauh dari Rumah.",
          "location_not_everyone_away": "Belum semua yang dipilih pergi.",
          "location_stale": "Data kehadiran terlalu lama.",
          "location_alarm_not_disarmed": "Alarm tidak dalam keadaan tidak siaga.",
          "paused_alarm_not_disarmed": "Penyegaran lokasi dijeda karena alarm tidak dalam keadaan tidak siaga. Pemeriksaan dilanjutkan saat alarm tidak siaga.",
          "location_grace_radius_unavailable": "Pratinjau margin peta memerlukan koordinat langsung untuk pelacak yang dipilih.",
          "location_within_grace_radius": "Pelacak yang dipilih secara visual berada di dalam zona Rumah ditambah margin peta diagnostik.",
          "quick_arm_device_required": "Pilih perangkat notifikasi yang harus menerima permintaan Siaga Cepat.",
          "quick_arm_user_required": "Pilih pengguna RUBISE yang diberi wewenang oleh profil Siaga Cepat tanpa PIN ini.",
          "quick_arm_no_pin_ack_required": "Akui peringatan Siaga Cepat tanpa PIN sebelum mengaktifkan profil ini.",
          "quick_arm_prompt_failed": "RUBISE tidak dapat mengirim permintaan Siaga Cepat.",
          "monitor_only": "Profil ini mencatat hasil keberangkatan tetapi tidak menyiagakan atau mengirim permintaan tindakan.",
          "stale_departure_episode": "Tindakan Siaga Cepat ini tidak lagi cocok dengan kasus keberangkatan saat ini.",
          "notification_target_required": "Pilih setidaknya satu perangkat atau grup notifikasi sebelum mengaktifkan profil ini.",
          "notification_target_unavailable": "Target notifikasi keberangkatan yang dikonfigurasi tidak memiliki perangkat aktif.",
          "diagnostic_map_margin_only": "Margin tampilan hanya bersifat visual. Status Di rumah/Pergi Home Assistant tetap menjadi acuan.",
          "stale_home_verification_disabled": "Verifikasi Di rumah yang usang dinonaktifkan untuk profil ini.",
          "fresh_home": "Ponsel atau orang yang dipilih sedang di Rumah dan pembaruannya masih baru.",
          "stale_home": "Ponsel atau orang yang dipilih masih di Rumah tetapi belum diperbarui baru-baru ini.",
          "no_companion_refresh_target": "Tidak ada perangkat notifikasi Companion App yang kompatibel dikonfigurasi untuk profil ini.",
          "multiple_companion_refresh_targets": "Ditemukan lebih dari satu target Companion App yang kompatibel. Pilih satu target notifikasi.",
          "stale_home_no_refresh_target": "Pembaruan Di rumah sudah usang, tetapi RUBISE tidak memiliki perangkat Companion App yang kompatibel untuk dimintai pembaruan baru.",
          "location_refresh_pending": "Permintaan penyegaran lokasi sudah menunggu respons.",
          "location_refresh_cooldown": "Permintaan penyegaran lokasi baru-baru ini sudah dikirim. RUBISE menunggu sebelum meminta lagi.",
          "location_refresh_no_timely_response": "Home Assistant menerima perintah penyegaran, tetapi tidak ada pembaruan pelacak yang teramati dalam jendela respons tepat waktu.",
          "location_refresh_command_received_no_tracker_yet": "Ponsel tampaknya telah menerima perintah penyegaran, tetapi Home Assistant belum menerima pembaruan pelacak baru.",
          "location_refresh_phone_ack_no_tracker_update": "Ponsel tampaknya telah menerima perintah penyegaran, tetapi Home Assistant tidak menerima pembaruan pelacak baru sebelum jendela respons terlambat berakhir.",
          "location_refresh_no_phone_ack": "RUBISE tidak dapat memastikan bahwa ponsel menerima perintah penyegaran lokasi, dan tidak ada pembaruan pelacak baru yang teramati.",
          "location_refresh_no_response": "Tidak ada pembaruan lokasi Home Assistant baru yang teramati sebelum jendela respons terlambat berakhir.",
          "location_refresh_no_response_final": "Tidak ada pembaruan pelacak yang teramati sebelum jendela respons terlambat berakhir.",
          "location_refresh_request_failed": "Home Assistant menolak permintaan penyegaran lokasi Companion.",
          "tracker_updated_after_refresh": "Home Assistant memperbarui pelacak ini setelah permintaan penyegaran.",
          "tracker_updated_still_home": "Pelacak diperbarui setelah permintaan penyegaran dan masih Di rumah.",
          "tracker_updated_away": "Pelacak diperbarui setelah permintaan penyegaran dan Pergi. Perubahan status normal dari Di rumah ke Pergi tetap diperlukan untuk menyiagakan.",
          "tracker_updated_unavailable": "Pelacak diperbarui setelah permintaan penyegaran tetapi tidak diketahui atau tidak tersedia.",
          "home_update_not_stale": "Pembaruan Di rumah yang dipilih belum cukup lama untuk meminta verifikasi Di rumah yang usang.",
          "not_home": "Ponsel atau orang yang dipilih saat ini tidak di Rumah.",
          "companion_location_refresh_unavailable": "Adaptor penyegaran lokasi Companion tidak tersedia.",
          "last_update_trigger_push_notification": "Companion App melaporkan pemicu pembaruan lokasi notifikasi push.",
          "last_update_trigger_observed": "Sensor pemicu pembaruan terakhir Companion App berubah setelah permintaan penyegaran.",
          "user_absent": "Dijeda selama orang ini ditandai Tidak di rumah. Dilanjutkan sendiri saat ketidakhadiran berakhir."
        },
        "map": {
          "title": "Pratinjau zona Rumah",
          "currentHomeZone": "Zona Rumah saat ini",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Zona Rumah perlu perhatian. RUBISE tidak dapat memakai penyiagaan keberangkatan ponsel dengan aman sampai Home Assistant memiliki lokasi dan radius Rumah yang valid.",
          "liveLocationNote": "Lokasi langsung hanya ditampilkan di pratinjau pengaturan ini dan tidak disimpan oleh RUBISE.",
          "coordinatesUnavailable": "Koordinat tidak tersedia. Pelacak ini saat ini hanya menyediakan status zona.",
          "coordinatesUnavailableShort": "Penanda peta tidak tersedia: pelacak ini hanya menyediakan status zona.",
          "lastUpdated": "Terakhir diperbarui",
          "updatedSeconds": "Diperbarui {seconds} dtk lalu",
          "accuracy": "Akurasi +/- {meters} m",
          "diagnosticOnly": "Peta hanya untuk diagnostik; status entitas Home Assistant tetap menjadi acuan untuk otomatisasi.",
          "markerAvailable": "Pratinjau peta tersedia",
          "noSelectedTrackers": "Belum ada pelacak yang dipilih."
        },
        "test": {
          "safeReadiness": "Jalankan uji kesiapan aman",
          "simulateDeparture": "Simulasikan keberangkatan",
          "noAlarmActionPerformed": "Tidak ada tindakan alarm yang dilakukan.",
          "wouldRequest": "Uji akan meminta penyiagaan",
          "wouldNotRequest": "Uji tidak akan menyiagakan",
          "simulationComplete": "Simulasi selesai",
          "simulationWouldArm": "RUBISE akan meminta {action}"
        },
        "setup": {
          "title": "Siapkan penyiagaan keberangkatan ponsel",
          "subtitle": "RUBISE memakai zona Rumah dan entitas kehadiran Home Assistant. RUBISE tidak memakai penyedia peta eksternal dan tidak pernah mematikan siaga secara otomatis.",
          "homeBoundary": "1. Batas Rumah Anda",
          "homeBoundaryIntro": "RUBISE tidak membuat batas peta sendiri. RUBISE memakai pusat dan radius zona Rumah Home Assistant, lalu memantau orang atau ponsel yang dikonfigurasi untuk perubahan dari Di rumah ke Pergi.",
          "openZoneSettings": "Buka pengaturan zona Home Assistant",
          "zoneSteps": {
            "openSettings": "Buka Pengaturan Home Assistant.",
            "openZones": "Buka Area, label & zona.",
            "selectHome": "Pilih zona Rumah.",
            "adjust": "Edit posisi peta, koordinat GPS, atau radius jika perlu.",
            "save": "Simpan, lalu kembali ke RUBISE dan segarkan daftar periksa ini."
          },
          "phoneTracking": "2. Siapkan pelacakan lokasi ponsel",
          "phoneTrackingIntro": "Untuk deteksi keberangkatan yang andal, Home Assistant harus menerima pembaruan lokasi latar belakang dari ponsel.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Pasang dan masuk ke Home Assistant Companion App.",
          "iphoneAlways": "Di Pengaturan iOS, izinkan Akses Lokasi: Selalu.",
          "iphonePrecise": "Biarkan Lokasi Tepat tetap aktif.",
          "androidTitle": "Android",
          "androidInstall": "Pasang dan masuk ke Home Assistant Companion App.",
          "androidAlways": "Izinkan lokasi sepanjang waktu dan biarkan layanan lokasi tetap aktif.",
          "androidBackground": "Aktifkan Lokasi Latar Belakang dan Pelacakan Berbasis Zona di Companion App.",
          "confirmTracker": "Pastikan ponsel muncul di Home Assistant.",
          "mapPrivacy": "Penyiagaan keberangkatan dapat memakai status zona Di rumah/Pergi. Koordinat tepat hanya diperlukan untuk penanda peta pengaturan langsung.",
          "personSetup": "3. Buat atau periksa Person Home Assistant",
          "personIntro": "Person Home Assistant disarankan jika satu anggota rumah tangga memiliki lebih dari satu pelacak. Untuk perilaku keberangkatan ponsel langsung, Anda juga dapat memilih device_tracker tertentu.",
          "openPeopleSettings": "Buka pengaturan Orang Home Assistant",
          "personCaution": "Perhatian: jika sebuah Person menyertakan pelacak stasioner seperti kehadiran Wi-Fi atau router, Home Assistant mungkin mempertahankan Person itu di Rumah lebih lama daripada pelacak GPS ponsel.",
          "createProfile": "4. Pilih kapan RUBISE harus meminta penyiagaan",
          "createProfileIntro": "Pilih gaya pemicu yang sesuai dengan rutinitas rumah tangga Anda.",
          "specificExample": "Orang yang dipilih meninggalkan Rumah, masa tenggang selesai, lalu RUBISE meminta Siagakan keluar. Anggota rumah tangga lain tidak memblokir ini kecuali ditambahkan sebagai kondisi Jangan Siagakan.",
          "anyExample": "Orang atau ponsel pertama yang dipilih dan meninggalkan Rumah dapat memulai profil.",
          "everyoneExample": "RUBISE menunggu sampai semua yang dipilih pergi sebelum memulai masa tenggang.",
          "anyWarning": "Orang mana pun yang dipilih dapat menyiagakan saat orang lain masih di rumah. Gunakan dengan hati-hati.",
          "safetyBehavior": "5. Apa yang terjadi setelah ponsel pergi",
          "lifecycle": "Ponsel di Rumah -> ponsel meninggalkan zona Rumah Home Assistant -> masa tenggang dimulai -> RUBISE memeriksa kondisi keselamatan -> RUBISE meminta penyiagaan normal sekali.",
          "graceExplanation": "Masa tenggang: menunggu sebelum menyiagakan agar perjalanan singkat di luar zona atau kembali cepat ke Rumah tidak menyiagakan alarm. Verifikasi Di rumah yang usang secara opsional dapat meminta ponsel Companion App yang kompatibel untuk satu pembaruan baru, tetapi hanya perubahan status nyata dari Di rumah ke Pergi yang dapat memulai penyiagaan.",
          "alreadyArmedProtection": "Perlindungan sudah siaga: RUBISE meminta penyiagaan otomatis hanya saat alarm Tidak siaga.",
          "manualDisarmProtection": "Perlindungan matikan siaga manual: setelah penyiagaan keberangkatan otomatis, matikan siaga manual mencegah percobaan lain sampai orang tersebut kembali ke Rumah dan pergi lagi.",
          "safeTest": "6. Uji sebelum mengaktifkan penyiagaan nyata",
          "realWorldTest": "Uji dunia nyata terkendali",
          "realSteps": {
            "enableAfterSafe": "Aktifkan fitur hanya setelah uji aman lolos.",
            "shortGrace": "Setel masa tenggang sementara yang singkat, misalnya 1 menit.",
            "disarmed": "Pastikan alarm tidak siaga dan Anda dapat mematikan siaga secara normal.",
            "leave": "Tinggalkan zona Rumah dengan ponsel yang dipilih.",
            "confirm": "Tunggu di luar zona Rumah sampai masa tenggang selesai dan pastikan RUBISE meminta mode siaga yang dipilih.",
            "disarm": "Kembali atau gunakan kredensial manual yang berwenang untuk mematikan siaga.",
            "noSecondArm": "Pastikan tidak ada permintaan siaga otomatis kedua selama ponsel masih pergi."
          },
          "realCaution": "Jangan jalankan uji keberangkatan nyata saat seseorang mungkin terkejut oleh alarm yang disiagakan.",
          "troubleshooting": "7. Masalah umum",
          "reliabilityRefresh": "Verifikasi Di rumah yang usang secara opsional dapat meminta ponsel Companion App yang kompatibel untuk satu pembaruan baru saat tampak macet di Rumah. Respons penyegaran tidak pernah menyiagakan alarm dengan sendirinya.",
          "androidPrecise": "Biarkan lokasi tepat tetap aktif.",
          "androidSingleAccurate": "Aktifkan sensor Single Accurate Location dan hindari persyaratan akurasi yang terlalu ketat.",
          "androidNotifications": "Izinkan notifikasi agar perintah penyegaran lokasi senyap dapat menjangkau aplikasi.",
          "androidBattery": "Nonaktifkan optimalisasi baterai untuk aplikasi Home Assistant atau setel ke tanpa batasan.",
          "androidBackgroundData": "Izinkan data seluler latar belakang untuk aplikasi Home Assistant.",
          "androidChecklist": "Daftar periksa Android",
          "iosChecklist": "Daftar periksa iPhone / iPad",
          "iosBackgroundRefresh": "Biarkan Penyegaran Aplikasi Latar Belakang tetap aktif jika tersedia.",
          "iosNotifications": "Izinkan notifikasi dari aplikasi Home Assistant.",
          "remoteAccess": "Pastikan akses jarak jauh Home Assistant berfungsi saat tidak memakai Wi-Fi.",
          "remoteAccessWarning": "Jika pembaruan berfungsi di Wi-Fi tetapi tidak saat di luar Wi-Fi, periksa URL eksternal Companion App, Home Assistant Cloud atau akses jarak jauh, izin data seluler, dan konektivitas TLS/SSL.",
          "refreshTroubleshooting": "Mengapa penyegaran mungkin tidak berfungsi",
          "refreshTroubleshootingIntro": "RUBISE dapat meminta Companion App untuk meminta pembaruan lokasi. Ponsel, sistem operasi, jaringan, dan izin aplikasi tetap dapat menolak, menunda, atau melewati pembaruan. RUBISE hanya bertindak setelah Home Assistant menerima status pelacak yang baru.",
          "refreshTarget": "Target perintah penyegaran",
          "refreshTargetUnavailable": "Saat ini tidak ada target notify Companion App yang kompatibel untuk profil ini.",
          "refreshWatchedEntities": "Respons pelacak yang dipantau",
          "refreshWatchedUnavailable": "Belum ada pelacak yang mampu penyegaran yang teridentifikasi.",
          "directServiceIntro": "Untuk memverifikasi apakah Home Assistant Companion sendiri merespons, jalankan ini dari Alat Pengembang Home Assistant -> Layanan:",
          "directServiceAfter": "Setelah menjalankannya, periksa apakah device tracker diperbarui, pemicu pembaruan terakhir Companion berubah menjadi Push Notification, dan ponsel dapat menjangkau Home Assistant saat tidak memakai Wi-Fi.",
          "directServiceNeedsProfile": "Buat atau pilih profil untuk menghasilkan panggilan layanan Home Assistant yang tepat untuk target selulernya."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Ponsel tidak pernah meninggalkan Rumah",
            "body": "Periksa izin lokasi latar belakang, pelacakan lokasi Companion App, Pelacakan Berbasis Zona Android, iPhone Selalu dan Lokasi Tepat, entitas yang dipilih, dan apakah Home Assistant menerima pembaruan saat ponsel pergi."
          },
          "markerMissing": {
            "title": "Penanda ponsel tidak muncul di peta",
            "body": "Pelacak mungkin hanya mengirim nama zona, bukan koordinat tepat. Penyiagaan keberangkatan tetap dapat memakai status Di rumah/Pergi."
          },
          "personStaysHome": {
            "title": "Person tetap di Rumah setelah ponsel pergi",
            "body": "Person mungkin memakai pelacak stasioner seperti kehadiran Wi-Fi, Bluetooth, atau router. Pilih device_tracker ponsel secara langsung untuk perilaku keberangkatan khusus ponsel."
          },
          "needsAttention": {
            "title": "Profil menampilkan Perlu perhatian",
            "body": "Buka detail status profil. RUBISE seharusnya menampilkan masalah yang tepat, seperti entitas hilang, entitas tidak tersedia, pembaruan usang, zona Rumah hilang, kondisi tidak valid, atau status alarm tidak memenuhi syarat."
          },
          "didNotArm": {
            "title": "Tidak menyiagakan",
            "body": "Periksa bahwa transisi nyata dari Di rumah ke Pergi terjadi setelah RUBISE dimulai, masa tenggang selesai, alarm Tidak siaga, tidak ada kondisi Jangan Siagakan yang cocok, data lokasi baru, dan mode yang dipilih lolos pemeriksaan siaga normal."
          }
        },
        "liveMap": {
          "action": "Uji lokasi langsung",
          "actionShort": "Uji langsung",
          "openForProfile": "Buka uji lokasi langsung untuk profil ini",
          "title": "Uji Zona Rumah Langsung",
          "description": "Verifikasi zona Rumah Home Assistant dan lokasi perangkat langsung yang dipakai Penyiagaan Keberangkatan Ponsel.",
          "safetyNote": "Ini hanya tampilan diagnostik langsung. Tidak pernah mengubah status alarm dan RUBISE tidak menyimpan riwayat lokasi.",
          "trackedOnly": "Hanya perangkat yang dilacak",
          "allLocationDevices": "Semua perangkat HA yang mampu lokasi",
          "deviceScope": "Cakupan perangkat lokasi",
          "homeZone": "Zona rumah",
          "devices": "Perangkat dan status pelacakan",
          "available": "Tersedia",
          "unavailable": "Tidak tersedia",
          "needsAttention": "Perlu perhatian",
          "radius": "Radius",
          "sourceHomeAssistant": "Sumber: Home Assistant",
          "centerConfigured": "Pusat dikonfigurasi",
          "coordinatesHidden": "Koordinat disembunyikan di diagnostik RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant belum menyediakan lokasi dan radius zona Rumah yang dapat dipakai.",
          "liveDiagnosticOnly": "Hanya diagnostik langsung",
          "diagnosticOnly": "Hanya diagnostik visual. Status entitas Home Assistant tetap menjadi acuan untuk penyiagaan keberangkatan.",
          "coordinatesAvailable": "Koordinat tersedia",
          "coordinatesUnavailable": "Koordinat tidak tersedia",
          "mapPreviewLimited": "Pratinjau peta terbatas",
          "nativeRendererUnavailable": "Perender peta asli tidak tersedia",
          "fallbackDiagram": "Diagram Lokasi Zona Rumah",
          "retryRenderer": "Coba lagi perender peta",
          "copySafeDiagnostics": "Salin diagnostik aman",
          "copied": "Tersalin",
          "refreshState": "Segarkan status langsung",
          "profileSelector": "Profil yang diuji",
          "allProfiles": "Semua profil",
          "trackedByRubise": "Dilacak oleh RUBISE",
          "trackedByProfile": "Dilacak oleh {profile}",
          "diagnosticsOnly": "Hanya diagnostik",
          "lastUpdated": "Terakhir diperbarui",
          "updatedSeconds": "Diperbarui {seconds} dtk lalu",
          "updatedMinutes": "Diperbarui {minutes} mnt lalu",
          "updatedHours": "Diperbarui {hours} j lalu",
          "updatedDays": "Diperbarui {days} hari lalu",
          "unknownAge": "Pembaruan terakhir tidak diketahui",
          "accuracy": "Akurasi +/- {meters} m",
          "notStored": "Lokasi langsung hanya ditampilkan di pratinjau pengaturan ini dan tidak disimpan oleh RUBISE.",
          "noProfiles": "Belum ada profil keberangkatan ponsel aktif yang dikonfigurasi.",
          "noEntities": "Tidak ada entitas yang mampu lokasi terlihat untuk pilihan ini.",
          "noMarkerExplanation": "Penyiagaan keberangkatan tetap dapat memakai status Di rumah/Pergi, tetapi tidak ada penanda langsung yang tersedia.",
          "visualOnly": "Diagram diagnostik",
          "insideVisual": "Secara visual di dalam zona Rumah",
          "outsideVisual": "Secara visual di luar zona Rumah",
          "mapUnavailable": "Pratinjau peta tidak tersedia. Penyiagaan Keberangkatan Ponsel tidak terpengaruh.",
          "diagnosticListAvailable": "Daftar diagnostik langsung tetap tersedia, dan tidak ada tindakan alarm yang akan dilakukan.",
          "readinessResult": "Hasil kesiapan",
          "simulationResult": "Simulasi keberangkatan",
          "unnamedProfile": "Profil tanpa nama",
          "stale": "Usang",
          "states": {
            "home": "Di rumah",
            "not_home": "Pergi",
            "away": "Pergi",
            "unknown": "Tidak diketahui",
            "unavailable": "Tidak tersedia",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Snapshot historis",
          "historicalDiagnosticSnapshot": "Snapshot diagnostik historis. Status langsung Home Assistant tetap menjadi acuan.",
          "takeoverPending": "Penyambungan kembali dari pengguna Home Assistant yang berbeda diverifikasi oleh perangkat ini pada {{time}}. Tidak ada wewenang yang dipindahkan. Tinjau akunnya dan cabut pendaftaran ini jika perubahan itu diharapkan.",
          "orphanedTransport": "Transpor aplikasi seluler Home Assistant yang digantikan tidak dapat dihapus secara otomatis. Transpor itu tidak memiliki wewenang RUBISE; hapus entri perangkat Home Assistant lama saat pemeliharaan.",
          "denyRoleRequest": "Tolak permintaan peran",
          "roleRequestPending": "Peran yang diminta: {{role}}. Kontrol alarm dijeda sampai permintaan ini diselesaikan di pengaturan perangkat.",
          "denyRoleConfirm": "Tolak permintaan untuk {{role}}? Peran yang saat ini disetujui dan pendaftaran perangkat akan dipertahankan."
        },
        "graceRadiusSummary": "+ margin peta {distance} {unit}",
        "units": {
          "meters": "Meter",
          "feet": "Kaki",
          "metersShort": "m",
          "feetShort": "kaki"
        },
        "behavior": {
          "autoArm": "Siagakan otomatis",
          "quickArmPrompt": "Kirim notifikasi siaga cepat",
          "monitorOnly": "Hanya pantau",
          "help": "Pilih apa yang terjadi setelah masa tenggang keberangkatan selesai dan semua pemeriksaan keamanan lolos."
        },
        "noNotificationDestination": "Belum ada perangkat notifikasi yang dikonfigurasi.",
        "quickArm": {
          "title": "Notifikasi Siaga Cepat",
          "description": "Kirim tombol notifikasi kepada orang yang berangkat alih-alih menyiagakan secara otomatis.",
          "requirePin": "Wajibkan PIN",
          "noPin": "Tidak wajib PIN",
          "noPinWarning": "Siaga Cepat tanpa PIN memungkinkan perangkat ini meminta mode siaga yang dipilih tanpa memasukkan PIN. Gunakan hanya di perangkat pribadi tepercaya.",
          "noPinAck": "Saya memahami perangkat tepercaya ini dapat meminta mode siaga ini tanpa PIN selama kasus keberangkatan saat ini."
        },
        "confirmation": {
          "title": "Konfirmasi siaga",
          "description": "Pilih siapa yang menerima hasil setelah permintaan siaga keberangkatan berhasil atau diblokir.",
          "phoneArmingDevices": "Semua ponsel dengan penyiagaan ponsel",
          "initiatorOnly": "Hanya perangkat keberangkatan atau pemrakarsa",
          "initiatorPlusSelected": "Perangkat keberangkatan atau pemrakarsa plus penerima terpilih",
          "selectedRecipients": "Hanya penerima terpilih",
          "allEnabledDevices": "Semua perangkat notifikasi aktif"
        },
        "blockedRoute": {
          "off": "Mati",
          "initiatorOnly": "Hanya perangkat keberangkatan atau pemrakarsa",
          "fallback": "Penerima cadangan terpilih"
        },
        "notificationRouting": {
          "title": "Perutean notifikasi",
          "description": "Pilih ke mana RUBISE mengirim permintaan Siaga Cepat dan hasil siaga keberangkatan untuk profil ini.",
          "required": "Profil ini memerlukan target notifikasi sebelum dapat diaktifkan.",
          "help": "Profil Siaga Otomatis dan Siaga Cepat selalu memberi tahu perangkat keberangkatan atau rute yang dipilih. Profil hanya-pantau dapat tetap senyap.",
          "enabledDevices": "perangkat aktif"
        },
        "reliability": {
          "title": "Keandalan lokasi",
          "description": "Pemeriksaan opsional untuk ponsel yang tampak macet di Rumah karena Home Assistant belum menerima pembaruan terbaru. Pemeriksaan ini tidak pernah menyiagakan dengan sendirinya.",
          "summary": "pemeriksaan usang {minutes} mnt",
          "staleHomeVerification": "Verifikasi pembaruan Di rumah yang usang",
          "staleHomeHelp": "Saat ponsel yang dipilih masih di Rumah tetapi belum diperbarui baru-baru ini, RUBISE dapat meminta satu perangkat Companion App yang kompatibel untuk pembaruan lokasi baru.",
          "maxHomeAgeMinutes": "Usia maksimum pembaruan Di rumah (menit)",
          "minRefreshIntervalMinutes": "Interval penyegaran minimum (menit)",
          "responseWindowSeconds": "Jendela respons (detik)",
          "lateWindowMinutes": "Jendela respons terlambat (menit)",
          "wifiHint": "Gunakan pemutusan Wi-Fi sebagai petunjuk penyegaran",
          "wifiHintHelp": "Hanya petunjuk opsional. Perubahan status Wi-Fi dapat meminta pembaruan ponsel baru, tetapi tidak pernah dihitung sebagai keberangkatan.",
          "wifiStatusEntity": "Entitas status Wi-Fi",
          "wifiHintNotice": "Gunakan sensor biner atau pembantu yang mewakili status koneksi Wi-Fi. Ini tidak pernah menjadi pemicu penyiagaan.",
          "notifyOnStale": "Beri tahu saat pembaruan Di rumah menjadi usang",
          "notifyOnRefreshFailure": "Beri tahu saat permintaan penyegaran gagal",
          "notifyOnRecovery": "Beri tahu saat pelacak usang pulih",
          "requestLocationUpdate": "Minta pembaruan lokasi ponsel",
          "testAction": "Uji keandalan",
          "testResult": "Uji keandalan",
          "refreshResult": "Permintaan penyegaran lokasi",
          "refreshRequested": "Pembaruan lokasi Companion diminta. Menunggu hingga {seconds} dtk untuk pembaruan pelacak tepat waktu; respons terlambat tetap dikorelasikan setelahnya.",
          "diagnosticOnly": "Hasil penyegaran hanya untuk diagnostik. Penyiagaan tetap memerlukan perubahan status normal dari Di rumah ke Pergi.",
          "fullTestAction": "Jalankan uji penyegaran lokasi Companion lengkap",
          "fullTestRunning": "Menjalankan uji penyegaran lengkap. Ini dapat menunggu hingga {seconds} dtk untuk respons pelacak tepat waktu.",
          "target": "Target: {target}",
          "commandLabel": "Perintah: {command}",
          "stagePreflight": "Pemeriksaan awal",
          "stageNotify": "Panggilan layanan notify",
          "stageReceipt": "Tanda terima Companion",
          "stageUpdateTrigger": "Pemicu pembaruan terakhir",
          "stageTracker": "Pembaruan pelacak",
          "stageResult": "Hasil",
          "stagePassed": "Lolos",
          "notifyAccepted": "Diterima oleh Home Assistant melalui {service}.",
          "receiptRequested": "Tanda terima diminta. Riwayat Notifikasi akan menunjukkan apakah peristiwa tanda terima Companion cocok dengan perintah ini.",
          "receiptNotRequested": "Tanda terima tidak diminta untuk target ini.",
          "triggerEntitiesWatched": "{count} sensor pemicu pembaruan terakhir yang mungkin dipantau.",
          "triggerUnavailable": "Tidak ada sensor pemicu pembaruan terakhir Companion yang terkait dengan aman dengan profil ini.",
          "trackerTimely": "Pelacak diperbarui dalam jendela tepat waktu setelah {seconds} dtk.",
          "trackerLate": "Pelacak diperbarui terlambat setelah {seconds} dtk.",
          "noTimelyResponse": "Tidak ada pembaruan pelacak yang teramati dalam {seconds} dtk. Respons terlambat tetap dipantau.",
          "noResponse": "Tidak ada pembaruan pelacak yang teramati sebelum jendela respons terlambat {minutes} menit berakhir.",
          "waitingForTracker": "Menunggu hingga {seconds} dtk untuk pembaruan pelacak tepat waktu.",
          "watchedTrackers": "Entitas respons pelacak yang dipantau: {entities}"
        },
        "history": {
          "title": "Riwayat aktivitas keberangkatan ponsel",
          "description": "Keputusan Penyiagaan Keberangkatan Ponsel terbaru, pembaruan pelacak, permintaan penyegaran, masa tenggang, dan hasil siaga. Log ini hanya untuk diagnostik dan tidak pernah mengendalikan penyiagaan.",
          "unavailable": "Riwayat aktivitas keberangkatan ponsel sementara tidak tersedia.",
          "capacityWarning": "Catatan aktivitas keberangkatan ponsel yang lebih lama dibersihkan karena batas keamanan tercapai.",
          "retention": "Retensi",
          "retentionHelp": "Catatan dibersihkan secara otomatis setelah periode retensi yang dipilih.",
          "days": "{count} hari",
          "coordinatePolicy": "Snapshot koordinat",
          "coordinatePolicyHelp": "Defaultnya tidak ada. Snapshot perkiraan dan tepat adalah data pemecahan masalah opsional dan tidak pernah ditampilkan di riwayat massal, notifikasi, atau log.",
          "detailedUpdates": "Catat pembaruan pelacak terperinci",
          "detailedUpdatesHelp": "Jika diaktifkan, pengamatan pembaruan pelacak yang bermakna disimpan selain aktivitas ringkasan.",
          "coordinateScope": "Cakupan pengambilan koordinat",
          "profileSection": "Riwayat aktivitas",
          "profileSectionHelp": "Pilih apakah profil ini mencatat pembaruan pelacak tambahan atau menimpa kebijakan snapshot koordinat global.",
          "profileDetailedUpdates": "Catat pembaruan terperinci untuk profil ini",
          "profileDetailedUpdatesHelp": "Gunakan ini saat mendiagnosis satu ponsel atau orang tanpa mengaktifkan pengambilan terperinci untuk setiap profil.",
          "profileCoordinatePolicy": "Kebijakan snapshot koordinat profil",
          "profileCoordinatePolicyHelp": "Global memakai pengaturan Riwayat Aktivitas Keberangkatan Ponsel di seluruh sistem.",
          "clearConfirm": "Hapus Riwayat Aktivitas Keberangkatan Ponsel? Riwayat alarm, riwayat notifikasi, dan pengaturan profil tidak terpengaruh.",
          "retry": "Coba lagi",
          "downloadSnapshot": "Unduh snapshot riwayat",
          "downloadSnapshotFailed": "Tidak dapat mengunduh snapshot Riwayat Aktivitas Keberangkatan Ponsel.",
          "downloadSnapshotPrivacy": "Snapshot diagnostik ini hanya berisi tampilan riwayat massal yang aman. Koordinat tepat, PIN, tag, kredensial, token notifikasi, dan payload pelacak mentah tidak disertakan.",
          "clear": "Hapus riwayat aktivitas",
          "loadMore": "Muat lebih banyak",
          "noRecords": "Tidak ada catatan aktivitas keberangkatan ponsel yang cocok dengan tampilan ini.",
          "unknownProfile": "Profil tidak dikenal",
          "noReason": "Tidak ada alasan tambahan yang dicatat.",
          "coordinatesStored": "Snapshot koordinat disimpan",
          "coordinatesHidden": "Tidak ada snapshot koordinat",
          "coordinatesHiddenHelp": "Koordinat dinonaktifkan untuk catatan ini, tidak tersedia dari Home Assistant, atau disembunyikan oleh kebijakan.",
          "coordinateSnapshotVisible": "Snapshot koordinat hanya terlihat di tampilan detail ini karena diaktifkan secara eksplisit.",
          "ranges": {
            "1": "24 jam terakhir",
            "7": "7 hari terakhir",
            "30": "30 hari terakhir",
            "90": "90 hari terakhir"
          },
          "filters": {
            "timeRange": "Rentang waktu",
            "profile": "Profil",
            "entity": "Orang atau pelacak",
            "category": "Kategori",
            "outcome": "Hasil",
            "detailLevel": "Detail",
            "coordinates": "Koordinat",
            "allProfiles": "Semua profil",
            "allEntities": "Semua orang dan pelacak",
            "allCategories": "Semua kategori",
            "allOutcomes": "Semua hasil",
            "allDetails": "Ringkasan dan terperinci",
            "allCoordinates": "Semua status koordinat",
            "withCoordinates": "Dengan snapshot koordinat",
            "withoutCoordinates": "Tanpa snapshot koordinat",
            "clear": "Hapus filter"
          },
          "summary": {
            "total": "{count} total",
            "success": "{count} berhasil",
            "failure": "{count} gagal",
            "blocked": "{count} diblokir",
            "cancelled": "{count} dibatalkan",
            "with_coordinates": "{count} dengan koordinat"
          },
          "categories": {
            "tracker": "Pelacak",
            "refresh": "Penyegaran lokasi",
            "episode": "Kasus keberangkatan",
            "grace": "Masa tenggang",
            "arm": "Permintaan siaga",
            "quick_arm": "Siaga Cepat",
            "profile": "Profil",
            "system": "Sistem"
          },
          "outcomes": {
            "success": "Berhasil",
            "failure": "Gagal",
            "blocked": "Diblokir",
            "skipped": "Dilewati",
            "cancelled": "Dibatalkan",
            "info": "Info",
            "pending": "Tertunda",
            "no_timely_response": "Tidak ada respons tepat waktu",
            "no_response": "Tidak ada respons"
          },
          "detailLevels": {
            "summary": "Ringkasan",
            "detailed": "Terperinci"
          },
          "coordinatePolicies": {
            "global": "Gunakan pengaturan global",
            "none": "Jangan simpan koordinat",
            "approximate": "Simpan snapshot perkiraan",
            "exact": "Simpan snapshot tepat"
          },
          "coordinateScopes": {
            "significant": "Hanya peristiwa penting",
            "detailed": "Pembaruan ringkasan dan terperinci"
          },
          "events": {
            "tracker_state_changed": "Status pelacak berubah",
            "tracker_update_observed": "Pembaruan pelacak teramati",
            "tracker_stale_detected": "Pelacak menjadi usang",
            "tracker_recovered": "Pelacak pulih",
            "wifi_hint_detected": "Petunjuk keberangkatan Wi-Fi terdeteksi",
            "wifi_hint_ignored": "Petunjuk keberangkatan Wi-Fi diabaikan",
            "location_refresh_planned": "Penyegaran lokasi direncanakan",
            "location_refresh_preflight_blocked": "Pemeriksaan awal penyegaran lokasi diblokir",
            "location_refresh_requested": "Penyegaran lokasi diminta",
            "location_refresh_accepted": "Penyegaran lokasi diterima",
            "location_refresh_failed": "Penyegaran lokasi gagal",
            "location_refresh_receipt_confirmed": "Tanda terima penyegaran lokasi dikonfirmasi",
            "location_refresh_command_accepted": "Perintah penyegaran lokasi diterima",
            "location_refresh_command_failed": "Perintah penyegaran lokasi gagal",
            "location_refresh_update_trigger_observed": "Pemicu pembaruan lokasi teramati",
            "location_refresh_tracker_response_timely": "Respons pelacak tepat waktu teramati",
            "location_refresh_tracker_response_late": "Respons pelacak terlambat teramati",
            "location_refresh_no_timely_response": "Tidak ada respons tepat waktu",
            "location_refresh_command_received_no_tracker_yet": "Perintah diterima, menunggu pelacak",
            "location_refresh_phone_ack_no_tracker_update": "Ponsel mengakui tetapi pelacak tidak diperbarui",
            "location_refresh_no_phone_ack": "Tidak ada pengakuan dari ponsel",
            "location_refresh_no_response_final": "Tidak ada respons sebelum jendela terlambat berakhir",
            "location_refresh_paused_alarm_not_disarmed": "Penyegaran lokasi dijeda karena alarm tidak dalam keadaan tidak siaga",
            "location_refresh_response_fresh": "Pembaruan lokasi baru teramati",
            "location_refresh_response_late": "Pembaruan lokasi terlambat teramati",
            "location_refresh_no_response": "Tidak ada respons penyegaran lokasi",
            "departure_episode_started": "Kasus keberangkatan dimulai",
            "departure_grace_started": "Masa tenggang keberangkatan dimulai",
            "departure_grace_cancelled": "Masa tenggang keberangkatan dibatalkan",
            "departure_grace_completed": "Masa tenggang keberangkatan selesai",
            "quick_arm_prompt_sent": "Permintaan Siaga Cepat terkirim",
            "quick_arm_action_used": "Tindakan Siaga Cepat digunakan",
            "auto_arm_requested": "Siaga otomatis diminta",
            "arm_request_accepted": "Permintaan siaga diterima",
            "arm_request_blocked": "Permintaan siaga diblokir",
            "arm_request_failed": "Permintaan siaga gagal",
            "arm_request_skipped_already_armed": "Permintaan siaga dilewati karena alarm sudah siaga",
            "profile_paused": "Profil dijeda",
            "profile_resumed": "Profil dilanjutkan",
            "profile_needs_attention": "Profil perlu perhatian",
            "history_capacity_cleanup": "Pembersihan kapasitas riwayat"
          },
          "detailTitle": "Detail aktivitas keberangkatan ponsel",
          "detail": {
            "event": "Peristiwa",
            "time": "Waktu",
            "outcome": "Hasil",
            "profile": "Profil",
            "entity": "Orang atau pelacak",
            "state": "Perubahan status",
            "category": "Kategori",
            "detailLevel": "Tingkat detail",
            "reason": "Alasan",
            "coordinates": "Snapshot koordinat",
            "safeSummaryParams": "Data ringkasan aman",
            "safeDiagnostics": "Diagnostik aman",
            "privacyNote": "Tampilan detail ini tidak pernah menyimpan PIN, tag, kredensial, token notifikasi, atau payload pelacak mentah. Snapshot koordinat hanya muncul jika diaktifkan secara eksplisit."
          },
          "disabledNotice": "Riwayat Aktivitas Keberangkatan Ponsel dijeda. Penyiagaan Keberangkatan Ponsel tetap berfungsi normal, tetapi aktivitas diagnostik baru tidak dicatat.",
          "enabled": "Catat Riwayat Aktivitas Keberangkatan Ponsel",
          "enabledHelp": "Menyimpan riwayat diagnostik singkat untuk perubahan kehadiran, permintaan penyegaran, masa tenggang, dan hasil penyiagaan keberangkatan.",
          "longRetentionConfirm": "Retensi yang lama dapat mengungkap rutinitas rumah tangga dan membuat penyimpanan cepat membesar. Lanjutkan dengan periode retensi ini?",
          "exactCoordinatesConfirm": "Snapshot lokasi tepat dapat mengungkap pola perjalanan rumah tangga dan disimpan secara lokal sampai dibersihkan. Aktifkan penyimpanan koordinat tepat?",
          "viewOnMap": "Lihat di peta uji zona Rumah",
          "open": "Buka riwayat aktivitas",
          "modalTitle": "Riwayat Aktivitas Keberangkatan Ponsel",
          "modalDescription": "Tinjau pembaruan pelacak terbaru, permintaan penyegaran, masa tenggang, dan hasil penyiagaan keberangkatan tanpa memuat log lengkap di halaman utama.",
          "settings": "Pengaturan riwayat",
          "advancedFilters": "Filter",
          "calendarView": "Tampilan kalender",
          "monthPrevious": "Bulan sebelumnya",
          "monthNext": "Bulan berikutnya",
          "calendarUnavailable": "Tampilan kalender sementara tidak tersedia.",
          "coordinateMarker": "{count} lokasi",
          "selectedDay": "Hari terpilih: {day}",
          "noActivityForDay": "Tidak ada aktivitas keberangkatan ponsel yang dicatat untuk hari ini.",
          "lastActivity": "Aktivitas terakhir",
          "noRecentActivity": "Tidak ada aktivitas terbaru",
          "viewActivity": "Lihat aktivitas",
          "closeDetail": "Tutup detail",
          "weekdays": {
            "sun": "Min",
            "mon": "Sen",
            "tue": "Sel",
            "wed": "Rab",
            "thu": "Kam",
            "fri": "Jum",
            "sat": "Sab"
          }
        },
        "warning": {
          "title": "Lokasi ponsel dapat tertunda",
          "body": "Penyiagaan Keberangkatan Ponsel bergantung pada pembaruan kehadiran Home Assistant. Ponsel dapat menunda pembaruan GPS latar belakang karena baterai, data seluler, sistem operasi, atau batasan Companion App. Uji fitur ini dengan ponsel Anda sendiri sebelum mengandalkannya.",
          "learnMore": "Buka panduan pengaturan dan pengujian",
          "dismissForever": "Tutup selamanya",
          "dismissConfirmBody": "Sembunyikan peringatan keandalan Penyiagaan Keberangkatan Ponsel ini? Anda dapat menampilkannya lagi dari Sistem > Pengaturan UI."
        },
        "departureSystem": {
          "peerRefresh": "Minta ponsel lain untuk lokasi terbaru saat seseorang pergi",
          "peerRefreshHelp": "Penyiagaan menunggu hingga 60 detik setelah masa tenggang untuk jawaban mereka. Ponsel dengan pembaruan lokasi dimatikan tidak pernah ditanya.",
          "state": {
            "home": "Di rumah",
            "away": "Pergi",
            "unknown": "Tidak diketahui",
            "absent": "Tidak di rumah"
          },
          "unknownPhone": "sebuah ponsel",
          "wifiModes": {
            "wifi_only": "Hanya Wi-Fi",
            "wifi_or_location": "Wi-Fi atau lokasi",
            "wifi_and_location": "Wi-Fi dan lokasi (paling aman)"
          },
          "householdTitle": "Pemeriksaan rumah tangga",
          "reportingZones": "Hanya pembaruan zona",
          "createdOn": "Dibuat pada {name}",
          "reportingOff": "Pembaruan lokasi mati",
          "exempt": "Mengabaikan pemeriksaan rumah tangga",
          "extraPeople": "Hitung juga orang-orang ini:",
          "reportingInterval": "Pembaruan setiap {minutes} mnt",
          "homeNetworks": "{count} jaringan Wi-Fi rumah",
          "departureGrace": "Jangkauan keberangkatan: {meters} m",
          "wifiArming": "Penyiagaan Wi-Fi rumah",
          "exemptLabel": "Siagakan meskipun ada orang lain di rumah",
          "wifiGrace": "Menit jauh dari Wi-Fi rumah",
          "unknownAsHome": "Hitung anggota dengan lokasi tidak diketahui sebagai di rumah",
          "wifiOnlyAckRequired": "Konfirmasi peringatan hanya Wi-Fi sebelum menyimpan.",
          "exemptAckRequired": "Konfirmasi peringatan pemeriksaan rumah tangga sebelum menyimpan.",
          "wifiOnlyAck": "Saya memahami risiko menyiagakan hanya dari Wi-Fi",
          "exemptAck": "Saya memahami aturan ini dapat menyiagakan alarm saat ada orang di dalam",
          "unknownAsHomeWarning": "Jika diaktifkan, ponsel yang mati atau offline memblokir setiap aturan keberangkatan.",
          "exemptHelp": "Melewati pemeriksaan rumah tangga untuk aturan ini. Gunakan hanya untuk mode Di rumah atau Malam.",
          "householdOffWarning": "Pemeriksaan rumah tangga nonaktif: setiap aturan menyiagakan sendiri, meskipun ada orang lain yang masih di rumah.",
          "wifiArmingHelp": "{name} melapor saat meninggalkan Wi-Fi rumah Anda. RUBISE tetap memutuskan dan menerapkan setiap pemeriksaan rumah tangga.",
          "wifiOnlyWarning": "Wi-Fi dapat terputus karena banyak alasan, seperti router dimulai ulang atau sinyal lemah. Dengan hanya Wi-Fi, masa tenggang adalah satu-satunya perlindungan.",
          "householdHelp": "Aturan keberangkatan tidak menyiagakan selama ada orang lain yang dilacak RUBISE berada di rumah. Setiap orang yang dipantau aturan dihitung, ditambah orang yang Anda centang di sini."
        },
        "pausedAbsent": "Dijeda: tidak di rumah"
      },
      "operationalStates": {
        "active": "Siap",
        "suspended": "Ditangguhkan",
        "needs_attention": "Perlu perhatian",
        "invalid": "Tidak valid"
      },
      "issues": {
        "invalid_name": "Nama tidak valid",
        "invalid_alarm_action": "Tindakan alarm tidak valid",
        "days_required": "Pilih setidaknya satu hari dalam seminggu",
        "action_target_removed": "Target tindakan dihapus",
        "invalid_time": "Waktu terjadwal tidak valid",
        "approval_schedule_changed": "Perubahan jadwal mencabut persetujuan",
        "recipe_changed_while_suspended": "Resep berubah saat ditangguhkan",
        "approval_required": "Persetujuan administrator diperlukan",
        "approval_revoked": "Persetujuan administrator dicabut",
        "action_target_purged": "Target tindakan dihapus permanen",
        "invalid_timezone": "Zona waktu bukan zona waktu IANA yang valid",
        "scheduled_disarm_not_allowed": "Mematikan siaga terjadwal belum diizinkan secara eksplisit",
        "legacy_pin_migration_review_required": "Tinjauan diperlukan setelah menghapus wewenang PIN lama yang tersimpan",
        "action_required": "Tambahkan setidaknya satu tindakan",
        "invalid_start_time": "Waktu mulai tidak valid",
        "action_target_disabled": "Target tindakan dinonaktifkan",
        "invalid_mode_filter": "Batas mode alarm tidak valid",
        "id_required": "Pengenal resep tidak ada",
        "invalid_trigger_state": "Status pemicu tidak didukung",
        "invalid_action": "Definisi tindakan tidak valid",
        "trigger_states_required": "Pilih setidaknya satu status alarm atau aturan Peringatan Sensor",
        "invalid_json_payload": "Data tindakan bukan JSON yang valid",
        "json_payload_must_be_object": "Data tindakan harus berupa objek JSON",
        "invalid_event_action": "Tindakan peristiwa kustom tidak valid",
        "invalid_service_action": "Tindakan layanan Home Assistant tidak valid",
        "too_many_actions": "Resep berisi terlalu banyak tindakan",
        "action_payload_too_large": "Data tindakan melebihi batas ukuran",
        "no_end_action": "Waktu akhir memerlukan tindakan akhir yang eksplisit",
        "missing_event_type": "Nama peristiwa kustom tidak ada atau tidak valid",
        "manual_action_acknowledgement_required": "Tindakan kompatibilitas memerlukan pengakuan administrator",
        "invalid_days": "Hari tidak valid",
        "invalid_delay_seconds": "Jeda tidak valid",
        "invalid_cooldown_seconds": "Jeda ulang tidak valid",
        "invalid_date_range": "Rentang tanggal tidak valid",
        "invalid_time_window": "Jendela waktu tidak valid",
        "invalid_random_offset": "Offset acak tidak valid",
        "invalid_recurrence": "Pengaturan pengulangan tidak valid",
        "nobody_home_requires_arm": "Pemeriksaan tidak ada orang di rumah hanya untuk menyiagakan",
        "invalid_sensor_alert_rule_ids": "Aturan Peringatan Sensor yang tertaut tidak valid",
        "too_many_sensor_alert_rules": "Tautkan hingga 16 aturan Peringatan Sensor"
      },
      "confirmDelete": "Hapus {{name}}? Status runtime-nya juga akan dihapus.",
      "testUnnamedRecipe": "resep ini",
      "testLiveConfirm": "Ini adalah uji langsung {{name}} dan akan menjalankan {{count}} tindakan nyata. Ini dapat mengoperasikan peralatan yang terhubung atau mengubah status alarm. Lanjutkan?",
      "time": {
        "automaticTimezone": "Memakai waktu Home Assistant secara otomatis ({{timezone}}). Perubahan zona waktu dan tampilan 12/24 jam berlaku tanpa mengedit jadwal ini."
      },
      "dateRange": {
        "from": "Dari",
        "to": "Sampai",
        "label": "Batasi pada tanggal",
        "badge": "{{start}} – {{end}}",
        "help": "Berjalan hanya di antara tanggal ini, lalu mematikan dirinya sendiri."
      },
      "results": {
        "skipped_by_user": "Dilewati",
        "cooldown_active": "Jeda ulang",
        "household_home": "Ada orang di rumah",
        "householdHomeNamed": "{{name}} ada di rumah",
        "outside_schedule": "Di luar hari atau waktunya",
        "mode_filter_inactive": "Mode alarm tidak cocok",
        "missed_while_offline": "Terlewat saat Home Assistant offline",
        "household_unavailable": "Kehadiran rumah tangga tidak tersedia",
        "state_changed_during_delay": "Status alarm berubah selama jeda",
        "household_unknown": "Lokasi anggota rumah tangga tidak diketahui",
        "action_target_not_registered": "Perangkat belum ditambahkan di Perangkat → Tindakan Alarm",
        "action_target_unavailable": "Perangkat tidak tersedia",
        "action_capability_changed": "Perangkat tidak lagi mendukung tindakan ini",
        "action_confirmation_required": "Tindakan harus dikonfirmasi di resep",
        "action_target_excluded": "Perangkat dihapus dari Tindakan Alarm",
        "action_validation_failed": "Pengaturan tindakan tidak sesuai dengan perangkat",
        "incomplete_action": "Sebuah tindakan belum lengkap",
        "service_call_timeout": "Home Assistant tidak mengonfirmasi tindakan tepat waktu"
      },
      "repeat": {
        "once": "Sekali",
        "date": "Tanggal",
        "label": "Ulangi",
        "weekly": "Setiap minggu",
        "onceOn": "Sekali pada {{date}}",
        "dateRequired": "Pilih tanggal untuk menjalankan.",
        "onceHelp": "Berjalan sekali pada tanggal ini, lalu mematikan dirinya sendiri. Anda dapat mengaktifkannya kembali sesudahnya."
      },
      "runOnce": {
        "rearm": "Nyalakan lagi",
        "badge": "Berjalan sekali",
        "label": "Jalankan sekali, lalu matikan",
        "help": "Mematikan dirinya sendiri setelah eksekusi berikutnya yang berhasil. Aktifkan kembali untuk memakainya lagi."
      },
      "skip": {
        "undo": "Batalkan pelewatan",
        "skipNext": "Lewati eksekusi berikutnya",
        "skipping": "Melewati {{date}}"
      },
      "nobodyHome": {
        "badge": "Tidak ada orang di rumah",
        "label": "Hanya saat tidak ada orang di rumah",
        "help": "Memakai rumah tangga dari Keberangkatan Ponsel, atau setiap orang Home Assistant jika tidak ada. Jika ada yang di rumah, atau kehadiran tidak dapat diperiksa, tidak ada yang disiagakan."
      },
      "randomOffset": {
        "badge": "Acak ±{{minutes}} mnt",
        "label": "Offset acak (menit)",
        "help": "Menggeser setiap awal dan akhir hingga sekian menit, berbeda setiap hari, agar rumah tidak tampak otomatis. 0 menonaktifkannya."
      },
      "reactionLimits": {
        "title": "Kapan bereaksi",
        "delay": "Jeda (detik)",
        "delayBadge": "Setelah {{seconds}} dtk",
        "cooldown": "Jeda ulang (menit)",
        "mode": "Hanya saat disiagakan sebagai",
        "cooldownBadge": "Jeda ulang {{minutes}} mnt",
        "window": "Hanya di antara waktu ini",
        "windowHelp": "Rentang dapat melewati tengah malam.",
        "modeHelp": "Memeriksa mode saat alarm disiagakan.",
        "delayHelp": "Dengan jeda, tindakan berjalan hanya jika alarm masih dalam status yang sama saat jeda berakhir.",
        "sensorAlertNote": "Untuk Peringatan Sensor, mode adalah mode alarm saat ini, dan Hanya saat tidak siaga cocok selama alarm tidak siaga. Setelah jeda, tindakan berjalan jika reaksi masih aktif dan masih tertaut ke aturan."
      },
      "errors": {
        "invalid_recurrence": "Pilih pengaturan pengulangan yang valid.",
        "no_next_run": "Tidak ada eksekusi mendatang untuk dilewati.",
        "date_range_in_past": "Rentang tanggal itu sudah berakhir.",
        "invalid_delay_seconds": "Jeda harus 0 hingga 3600 detik.",
        "invalid_time_window": "Pilih waktu mulai dan akhir yang berbeda.",
        "once_date_in_past": "Tanggal dan waktu itu sudah lewat.",
        "invalid_cooldown_seconds": "Jeda ulang harus 0 hingga 1440 menit.",
        "invalid_random_offset": "Offset acak harus 0 hingga 60 menit.",
        "invalid_date_range": "Pilih tanggal mulai pada atau sebelum tanggal akhir.",
        "scheduler_unavailable": "Penjadwal belum berjalan. Coba lagi sebentar lagi.",
        "nobody_home_requires_arm": "\"Hanya saat tidak ada orang di rumah\" hanya untuk menyiagakan.",
        "smart_arm_rule_revision_conflict": "Aturan ini diubah di tempat lain, misalnya di aplikasi RUBISE. Muat ulang dan coba lagi.",
        "tag_is_personal": "Ini tag pribadi seseorang, jadi tidak dapat menjalankan tindakan.",
        "tag_already_used": "Tag lain dalam daftar ini sudah menggunakannya.",
        "tag_not_in_home_assistant": "Home Assistant tidak lagi memiliki tag ini.",
        "alarm_step_not_allowed": "Pilih apa yang dilakukan alarm di bagian Alarm, bukan sebagai tindakan."
      },
      "tags": {
        "help": "Pindai tag dengan ponsel atau panel alarm untuk menggunakannya. Tag tidak pernah membuktikan siapa yang memindainya, jadi penonaktifan diperiksa sama seperti dengan tombol Nonaktifkan.",
        "empty": "Belum ada tag. Tambahkan satu untuk pintu depan, meja samping tempat tidur, atau garasi.",
        "add": "Tag baru",
        "neverUsed": "Belum pernah digunakan",
        "lastUsed": "Terakhir digunakan: {{details}}",
        "alarmNone": "Biarkan apa adanya",
        "alarmSwitch": "Aktifkan saat mati, nonaktifkan saat aktif",
        "alarmMode": "Aktifkan dalam mode ini",
        "actionsAfterAlarm": "Tindakan opsional yang berjalan setelah alarm menerima permintaan.",
        "homeAssistant": "Mulai juga otomatisasi Home Assistant",
        "homeAssistantHelp": "Home Assistant mendapat tag dengan nama ini untuk otomatisasi Anda.",
        "who": "Siapa yang dapat menggunakannya",
        "onPanel": "Di panel alarm",
        "ask": "Tanyakan siapa orangnya",
        "anyone": "Siapa saja",
        "onPanelHelp": "Mengaktifkan dan menonaktifkan selalu meminta PIN atau tag pribadi.",
        "anyoneWarning": "Siapa saja yang berdiri di panel dapat menjalankan tindakan ini, dan salah satunya membuka sesuatu atau menjalankan skrip.",
        "people": "Hanya orang-orang ini",
        "devices": "Hanya di perangkat ini",
        "noneIsAll": "Jangan pilih apa pun untuk mengizinkan semuanya.",
        "when": "Kapan berfungsi",
        "onlyBetween": "Hanya di antara jam ini",
        "ends": "Berhenti setelah tanggal tertentu",
        "lastDay": "Hari terakhir",
        "pause": "Jeda antarpemindaian (detik)",
        "link": "Tag",
        "linkRubise": "Stiker atau label RUBISE",
        "linkScanned": "Stiker atau kode yang sudah Anda miliki",
        "linkHomeAssistant": "Tag Home Assistant “{{name}}”",
        "replace": "Ganti tag yang hilang",
        "replaceBody": "Stiker atau label lama berhenti berfungsi saat Anda menyimpan. Setelah itu, tulis atau cetak yang baru.",
        "label": "Stiker dan label",
        "nothing": "Tambahkan tindakan, atau pilih apa yang dilakukan alarm.",
        "start": {
          "title": "Mulai dengan",
          "good_night": "Selamat tidur",
          "leaving": "Pergi dari rumah",
          "home": "Saya di rumah",
          "lights": "Lampu",
          "garage": "Garasi"
        },
        "nextScan": "Pada pemindaian berikutnya",
        "nextScanHelp": "Tambahkan tindakan di sini agar tag bergantian: satu pemindaian menjalankan tindakan di atas, pemindaian berikutnya menjalankan yang ini.",
        "whenDisarming": "Saat menonaktifkan",
        "whenDisarmingHelp": "Kosongkan untuk menjalankan tindakan yang sama seperti saat mengaktifkan.",
        "notify": "Beri tahu administrator saat digunakan",
        "notifyHelp": "Mereka menerima peringatan di ponsel berisi nama tag, siapa yang menggunakannya, dan di mana.",
        "readers": "Juga di pembaca ini",
        "readersHelp": "Jika tag mengaktifkan, menonaktifkan, membuka sesuatu, atau menanyakan siapa orangnya, orang itu langsung memindai tag pribadi atau jarinya di pembaca setelahnya.",
        "labelHelp": "Cetak kode ini dan pasang di tempat Anda akan menggunakannya. Jika ingin menulis stiker NFC, buka tag di aplikasi pada Alat > Tag.",
        "personalNote": "Tag yang menunjukkan siapa seseorang ada di Pengelola Kredensial.",
        "openCredentialManager": "Buka Pengelola Kredensial"
      }
    },
    "system": {
      "statistics": "Statistik",
      "sensors": "Sensor",
      "zones": "Zona",
      "alertRules": "Aturan peringatan",
      "users": "Pengguna",
      "uiSettings": "Pengaturan UI",
      "panelLanguage": "Bahasa panel",
      "panelLanguageHelp": "Berlaku untuk panel RUBISE Home Alarm dan Riwayat Alarm. Perangkat notifikasi memakai bahasanya sendiri.",
      "ui": {
        "clockFormat": {
          "label": "Format jam",
          "description": "Mengatur cara waktu ditampilkan di panel RUBISE Home Alarm. Eksekusi jadwal tetap memakai waktu lokal Home Assistant.",
          "options": {
            "auto": "Otomatis",
            "24h": "24 jam",
            "12h": "12 jam"
          }
        }
      },
      "historyAppearance": {
        "title": "Tampilan Riwayat Alarm",
        "description": "Pilih tema warna yang dipakai panel Riwayat Alarm asli. Mode terang dan gelap tetap beralih secara dinamis di dalam Riwayat Alarm.",
        "theme": {
          "label": "Tema Riwayat Alarm",
          "description": "Hanya mengatur warna dan efek visual panel Riwayat Alarm asli.",
          "options": {
            "blue": "Biru / Default",
            "noir": "Noir",
            "red": "Merah",
            "gold": "Emas",
            "green": "Hijau",
            "pink": "Merah muda",
            "barebones": "Barebones"
          },
          "optionDescriptions": {
            "blue": "Tema biru RUBISE default dengan palet gelap biru/nila dan palet terang sian.",
            "noir": "Palet hitam dan skala abu-abu dengan semburat warna minimal.",
            "red": "Palet gelap merah anggur dan palet terang merah tua.",
            "gold": "Palet gelap emas madu dan palet terang kuning keemasan.",
            "green": "Palet gelap hutan zamrud dan palet terang hijau limau.",
            "pink": "Palet gelap merah muda raspberi dan palet terang merah muda stroberi.",
            "barebones": "Mode cepat dengan palet terang/gelap penuh serta bayangan, cahaya, keburaman, gradien, dan animasi yang dikurangi untuk browser lambat atau panel dinding."
          }
        },
        "themeUiElements": {
          "label": "Warna peristiwa tema",
          "description": "Pilih apakah kontrol kategori peristiwa mempertahankan warna yang familier atau mengikuti tema Riwayat yang dipilih.",
          "options": {
            "semantic": "Pertahankan warna peristiwa",
            "themed": "Ikuti tema yang dipilih"
          },
          "optionDescriptions": {
            "semantic": "Pemicu alarm, sensor terpicu, peristiwa sensor, dan kontrol siaga/matikan siaga mempertahankan warna kategori yang familier.",
            "themed": "Kontrol peristiwa menyesuaikan dengan tema yang dipilih untuk tampilan yang lebih menyatu."
          }
        },
        "note": "Ini hanya mengubah panel Riwayat Alarm. Tidak mengubah panel konfigurasi utama atau tema Home Assistant."
      },
      "hideDisabledArmModes": "Sembunyikan mode siaga yang dinonaktifkan",
      "hideDisabledArmModesHelp": "Hanya tampilkan mode yang aktif di panel ringkasan",
      "sidebarPanels": "Panel Sidebar",
      "configurationPanel": "Panel konfigurasi RUBISE Home Alarm",
      "configurationPanelHelp": "Alihkan melalui Pengaturan > Perangkat & Layanan > RUBISE Home Alarm > Konfigurasi",
      "alarmHistoryPanel": "Panel Riwayat Alarm",
      "reloadIntegrationHelp": "Muat ulang integrasi untuk menerapkan perubahan",
      "reloadIntegration": "Muat Ulang Integrasi",
      "reloadPanelVisibility": "Terapkan perubahan visibilitas panel (menyegarkan halaman)",
      "integratedRfBridge": "RF Bridge Terintegrasi",
      "integratedRfBridgeEnabled": "RF Bridge Terintegrasi aktif",
      "integratedRfBridgeEnabledHelp": "Mengaktifkan runtime pemasangan, ingest, dan registri RF internal.",
      "consumeExternalRfBridgeEvents": "Ingress peristiwa RF eksternal dihentikan",
      "consumeExternalRfBridgeEventsHelp": "RUBISE tidak lagi menerima peristiwa rf_bridge_* yang dipicu secara eksternal.",
      "emitCompatRfBridgeEvents": "Pancarkan Peristiwa Kompatibilitas Eksternal",
      "emitCompatRfBridgeEventsHelp": "Terbitkan aktivitas RF terintegrasi yang tervalidasi sebagai peristiwa rf_bridge_* yang terdokumentasi untuk otomatisasi dan integrasi lain.",
      "createRfBinarySensors": "Buat entitas sensor biner RF",
      "createRfBinarySensorsHelp": "Tampilkan sensor RF terintegrasi sebagai entitas binary_sensor Home Assistant.",
      "pairingWindowSeconds": "Detik jendela pemasangan",
      "pairingWindowSecondsHelp": "Berapa lama jendela pembelajaran tetap terbuka sebelum masa tenggang.",
      "pairingSafetyEnabled": "Jendela keselamatan pemasangan aktif",
      "pairingSafetyEnabledHelp": "Terima masa tenggang burst terlambat singkat setelah jendela pemasangan utama ditutup.",
      "pairingSafetySeconds": "Detik jendela keselamatan pemasangan",
      "pairingSafetySecondsHelp": "Panjang masa tenggang burst terlambat setelah jendela pembelajaran utama.",
      "maxStoredBursts": "Maksimum burst tersimpan",
      "maxStoredBurstsHelp": "Batasi buffer burst yang dipertahankan untuk diagnostik dan konteks impor.",
      "integratedRuntime": "Runtime terintegrasi",
      "standaloneCompatRuntime": "Runtime ingress eksternal yang dihentikan",
      "pairedRfSensors": "Sensor RF yang dipasangkan",
      "storedBursts": "Burst tersimpan",
      "externalPlatforms": {
        "title": "Platform Eksternal",
        "alarmEntity": "Entitas alarm",
        "pinPolicy": "Kebijakan PIN platform eksternal",
        "pinPolicyHelp": "Mengatur perilaku panggilan layanan alarm_control_panel Home Assistant untuk HomeKit, Google Home, dan platform eksternal lainnya.",
        "codeRequiredForArming": "Kode diperlukan untuk menyiagakan",
        "enabledModes": "Mode aktif",
        "configureInHomeAssistant": "Konfigurasikan HomeKit dan Google Home di Home Assistant, bukan di sini.",
        "noPinWarning": "Matikan siaga tanpa PIN diaktifkan untuk platform eksternal. Gunakan hanya jika instans Home Assistant, asisten suara, dan jaringan Anda sepenuhnya tepercaya.",
        "policies": {
          "armWithoutPin": "Siagakan tanpa PIN, matikan siaga dengan PIN",
          "alwaysRequirePin": "Selalu wajibkan PIN",
          "noPinRequired": "Izinkan siaga dan matikan siaga tanpa PIN"
        }
      },
      "systemInfo": "Info Sistem",
      "haVersion": "Versi Home Assistant",
      "alarmState": "Status alarm",
      "integration": "Integrasi",
      "alwaysOn": "NYALA",
      "officialLanguages": "Bahasa resmi",
      "funStyles": "Gaya seru",
      "selectedLanguage": "Bahasa terpilih: {{language}}",
      "description": "Deskripsi: {{description}}",
      "panelTabs": {
        "title": "Tab panel",
        "description": "Pilih tab konfigurasi mana yang muncul di navigasi atas. Menyembunyikan tab tidak menonaktifkan fitur itu atau menghapus pengaturannya.",
        "alwaysVisible": "Selalu terlihat",
        "showAll": "Tampilkan semua",
        "hideIntegrationManagers": "Sembunyikan pengelola integrasi",
        "errorCannotHideAll": "Setidaknya satu tab yang dapat dikonfigurasi harus tetap terlihat.",
        "errorInvalidTabs": "Satu atau beberapa ID tab tidak valid."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Siapkan kartu alarm RUBISE modern di dasbor Home Assistant Anda. Entitas alarm Home Assistant default tetap berfungsi di latar belakang.",
        "profile": {
          "expert": {
            "title": "Ahli",
            "description": "Daftarkan kartu saja. Terbaik jika Anda lebih suka mengedit dasbor sendiri.",
            "action": "Terapkan pengaturan ahli"
          },
          "recommended": {
            "title": "Disarankan",
            "description": "Tambahkan kartu RUBISE ke Ringkasan dan sembunyikan kartu alarm Home Assistant default jika didukung.",
            "action": "Terapkan pengaturan yang disarankan"
          },
          "compatibility": {
            "title": "Kompatibilitas",
            "description": "Tambahkan kartu RUBISE tetapi biarkan kartu alarm Home Assistant default tetap terlihat juga.",
            "action": "Terapkan pengaturan kompatibilitas"
          }
        },
        "resource": {
          "title": "Sumber daya kartu",
          "register": "Daftarkan sumber daya Smart Card",
          "installed": "Terpasang",
          "missing": "Hilang",
          "needsReload": "Perlu muat ulang",
          "manualRequired": "Perlu pengaturan manual",
          "unknown": "Tidak diketahui"
        },
        "dashboard": {
          "title": "Kartu dasbor",
          "add": "Tambahkan RUBISE Smart Card ke Ringkasan",
          "remove": "Hapus kartu buatan RUBISE",
          "added": "Ditambahkan",
          "notAdded": "Belum ditambahkan",
          "alreadyExists": "Sudah ada",
          "manualRequired": "Perlu pengaturan manual",
          "target": "Dasbor target",
          "unknown": "Tidak diketahui"
        },
        "defaultCard": {
          "title": "Kartu alarm Home Assistant default",
          "hide": "Sembunyikan kartu alarm Home Assistant default",
          "show": "Tampilkan kartu alarm Home Assistant default",
          "visible": "Terlihat",
          "hidden": "Tersembunyi",
          "notSupported": "Tidak didukung",
          "manualRequired": "Perlu pengaturan manual",
          "unknown": "Tidak diketahui",
          "description": "Menjaga entitas alarm, otomatisasi, layanan, dan riwayat tetap berfungsi, tetapi menyembunyikan kartu default dari dasbor Ringkasan otomatis jika didukung."
        },
        "actions": {
          "check": "Periksa pengaturan",
          "copyYaml": "Salin YAML kartu manual",
          "copyResource": "Salin URL sumber daya",
          "copied": "Tersalin",
          "openHelp": "Buka bantuan pengaturan"
        },
        "manual": {
          "title": "Pengaturan manual",
          "description": "Gunakan detail ini jika Home Assistant tidak dapat memperbarui dasbor secara otomatis dengan aman."
        },
        "result": {
          "applied": "Pengaturan smart card diterapkan.",
          "expertApplied": "Pengaturan smart card ahli diterapkan.",
          "recommendedApplied": "Pengaturan smart card yang disarankan diterapkan.",
          "compatibilityApplied": "Pengaturan smart card kompatibilitas diterapkan.",
          "resourceRegistered": "Sumber daya smart card terdaftar.",
          "cardAdded": "Kartu RUBISE ditambahkan ke Ringkasan.",
          "cardRemoved": "Kartu buatan RUBISE dihapus.",
          "defaultHidden": "Kartu alarm Home Assistant default disembunyikan.",
          "defaultShown": "Kartu alarm Home Assistant default ditampilkan.",
          "noDuplicate": "Kartu RUBISE Home Alarm sudah ada di dasbor ini.",
          "notManaged": "Kartu ini tidak dibuat oleh RUBISE dan tidak akan dihapus secara otomatis.",
          "manualFallback": "Pengaturan otomatis tidak memungkinkan. Anda tetap dapat menambahkan kartu secara manual.",
          "notSafe": "Dasbor ini tidak dapat diubah dengan aman, jadi tidak ada perubahan otomatis yang dilakukan.",
          "reloadRequired": "Terdaftar",
          "copied": "Tersalin",
          "copyFailed": "Gagal menyalin.",
          "statusFailed": "Status pengaturan tidak dapat diperiksa.",
          "actionFailed": "Tindakan pengaturan smart card gagal.",
          "ok": "Selesai.",
          "registered": "Sumber daya smart card terdaftar.",
          "updated": "Sumber daya smart card diperbarui.",
          "removed": "Kartu buatan RUBISE dihapus.",
          "hidden": "Kartu alarm Home Assistant default disembunyikan.",
          "visible": "Kartu alarm Home Assistant default ditampilkan.",
          "notFound": "Tidak ditemukan kartu buatan RUBISE.",
          "addFailed": "Kartu RUBISE tidak dapat ditambahkan secara otomatis.",
          "manualRequired": "Perlu pengaturan manual.",
          "targetViewMissing": "Tampilan dasbor target tidak ditemukan.",
          "entityNotFound": "Entitas alarm tidak ditemukan di registri entitas.",
          "notManagedOrEdited": "Kartu buatan RUBISE telah diedit atau tidak dapat diverifikasi, jadi tidak dihapus secara otomatis.",
          "defaultNotHiddenCardMissing": "Kartu default tidak disembunyikan karena kartu RUBISE tidak dapat diverifikasi terlebih dahulu.",
          "invalidProfile": "Profil pengaturan smart card tidak dikenal."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Kartu Alarm",
          "description": "Sesuaikan kartu alarm RUBISE dan pengaturan dasbor dari tab Kartu Alarm khusus.",
          "open": "Buka Kartu Alarm"
        }
      },
      "guidedSetup": {
        "title": "Pengaturan terpandu",
        "heading": "Jalankan pengaturan alarm terpandu",
        "description": "Tinjau daftar periksa pengaturan alarm inti kapan saja: pengguna, zona, sensor, mode siaga, notifikasi, target tindakan, riwayat, dan Smart Alarm Card.",
        "run": "Jalankan pengaturan terpandu",
        "lastCompleted": "Terakhir selesai: {{time}}",
        "never": "belum pernah"
      },
      "warnings": {
        "title": "Peringatan",
        "phoneDepartureReliability": "Peringatan keandalan Penyiagaan Keberangkatan Ponsel",
        "phoneDepartureReliabilityHelp": "Tampilkan lagi peringatan pengaturan kuning jika sudah ditutup dari halaman Penyiagaan Keberangkatan Ponsel.",
        "showPhoneDepartureReliabilityAgain": "Tampilkan peringatan lagi"
      },
      "storageHealth": {
        "status": "Status",
        "needsAttention": "Perlu perhatian",
        "schema": "Skema",
        "issues": "Masalah",
        "notCommitted": "Belum dikomit",
        "title": "Kesehatan penyimpanan",
        "classification": "Klasifikasi",
        "lastMigration": "Jembatan lama terakhir",
        "committed": "Dikomit dan diverifikasi",
        "openRecovery": "Buka cadangan dan pemulihan",
        "downloadDiagnostics": "Unduh diagnostik aman",
        "loadFailed": "Kesehatan penyimpanan sementara tidak tersedia.",
        "description": "Validasi hanya-baca atas penyimpanan langsung RUBISE. Validasi tidak pernah menulis ulang, mengatur ulang, atau memigrasikan data.",
        "valid": "Valid",
        "validate": "Validasi sekarang",
        "recommended": "Disarankan",
        "categories": {
          "access": "Akses penyimpanan",
          "integrity": "Integritas penyimpanan",
          "general": "Validasi penyimpanan",
          "schema": "Skema atau migrasi",
          "orphaned": "Data yatim atau lama"
        },
        "unknownIssue": "RUBISE menemukan kondisi penyimpanan yang perlu ditinjau.",
        "guidance": {
          "access": "Periksa izin penyimpanan Home Assistant dan ruang disk kosong, lalu validasi lagi.",
          "orphaned": "Tinjau item sebelum dihentikan. Jangan hapus penyimpanan langsung hanya berdasarkan namanya.",
          "schema": "Buat cadangan, lalu tinjau diagnostik migrasi sebelum mengubah atau menghentikan penyimpanan.",
          "integrity": "Unduh diagnostik aman dan pulihkan cadangan yang diketahui baik jika validasi terus gagal.",
          "general": "Unduh diagnostik aman dan tinjau detail validasi sebelum mengubah penyimpanan."
        },
        "retained": "Dipertahankan",
        "notPresent": "Tidak ada",
        "layout": "Tata letak penyimpanan",
        "migrationRecovery": "Pemulihan pra-migrasi",
        "removeMigrationRecovery": "Hapus pemulihan migrasi",
        "removeRecoveryFailed": "Salinan pemulihan migrasi tidak dapat dihapus.",
        "removeRecoveryPrompt": "Ketik REMOVE MIGRATION RECOVERY untuk menghapus permanen salinan pemulihan pra-migrasi yang dipertahankan.",
        "recoverAlarmState": "Pulihkan status alarm",
        "recoverAlarmStateHelp": "Alarm sedang dalam transisi penyiagaan. Ini melanjutkan pewaktunya atau menyelesaikan transisi yang kedaluwarsa; tidak pernah menyiagakan sebelum batas waktu.",
        "transitionRecoveryFailed": "Status alarm tidak dapat dipulihkan."
      },
      "navigation": {
        "label": "Bagian sistem",
        "activitySaving": "Aktivitas & Penyimpanan",
        "securityRecovery": "Keamanan & Pemulihan",
        "systemDiagnostics": "Sistem & Diagnostik",
        "interface": "Antarmuka"
      },
      "help": {
        "title": "Panduan pengaturan sistem",
        "description": "Kontrol antarmuka hanya mengubah tampilan. Kontrol penyimpanan dan platform memengaruhi perilaku latar belakang. Keamanan dan pemulihan berisi administrasi yang dilindungi, cadangan, validasi penyimpanan, dan catatan audit. Diagnostik berisi informasi pengaturan dan runtime. Pengaturan RF Bridge kini ada di tab RF Bridge."
      },
      "subtitle": "Atur preferensi antarmuka, aktivitas dan penyimpanan, keamanan dan pemulihan, serta alat diagnostik.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Salin diagnostik aman",
        "copied": "Tersalin",
        "connection": "Koneksi",
        "notAvailable": "Tidak tersedia",
        "reconcileNow": "Sinkronkan sekarang",
        "states": {
          "conflict": "Perlu ditinjau",
          "stale": "Perlu pemeriksaan revisi",
          "error": "Kesalahan sinkronisasi",
          "synchronized": "Tersinkron",
          "reconciling": "Menyinkronkan",
          "offline": "Offline"
        },
        "keepLocal": "Pertahankan suntingan lokal",
        "lastChecked": "Pemeriksaan revisi terakhir",
        "lastReconciled": "Rekonsiliasi terakhir",
        "title": "Sinkronisasi panel",
        "revision": "Revisi konfigurasi",
        "conflictTitle": "Perubahan eksternal terdeteksi",
        "discardLocal": "Buang suntingan lokal dan sinkronkan",
        "copyFailed": "Tidak dapat menyalin diagnostik sinkronisasi.",
        "conflictDescription": "Panel ini memiliki suntingan yang belum disimpan. Pertahankan suntingan lokal menerapkannya ulang ke konfigurasi server yang lebih baru; buang akan menghapusnya.",
        "description": "Menjaga konfigurasi dan status alarm langsung tetap terbaru tanpa memuat ulang panel atau membuang suntingan lokal.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Akses dari aplikasi RUBISE",
        "help": "Hanya profil admin RUBISE di ponsel pribadi aktif yang dapat membuka Konfigurasi dan riwayat Alarm.",
        "allowUsers": "Izinkan profil Pengguna membuka Konfigurasi",
        "usersHelp": "Admin dapat membuka kedua panel. Pengguna di ponsel pribadi aktif dapat membuka Konfigurasi. Tamu tidak pernah mendapat akses.",
        "configLockRecommendation": "Ini memberikan akses konfigurasi penuh. Kunci Konfigurasi disarankan untuk melindungi perubahan. Tamu tidak pernah mendapat akses.",
        "allowUsersHistory": "Izinkan profil Pengguna membuka riwayat Alarm",
        "historyUsersHelp": "Memerlukan riwayat Alarm diaktifkan. Akses Konfigurasi terpisah. Tamu tidak dapat mengakses.",
        "options": {
          "all": "Akses langsung",
          "elevation": "Konfirmasi diperlukan",
          "disabled": "Tidak diizinkan"
        },
        "optionDescriptions": {
          "all": "Profil yang diizinkan dapat membuka langsung.",
          "elevation": "Konfirmasi dengan buka kunci ponsel atau PIN admin.",
          "disabled": "Tidak diizinkan"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Sebelum pemulihan",
          "manual": "Snapshot manual",
          "recovery": "Snapshot pemulihan",
          "pre_import": "Sebelum impor",
          "scheduled": "Snapshot terjadwal"
        }
      },
      "pushServices": {
        "title": "Layanan push",
        "description": "Cara peringatan cloud menjangkau ponsel saat RUBISE tidak terhubung ke Home Assistant. Setiap ponsel memilih di Pengaturan > Lanjutan > Kesiapan pengiriman > Layanan push. Peringatan terenkripsi ujung ke ujung layanan apa pun yang membawanya.",
        "saved": "Tersimpan. Ponsel kini dapat memilih proyek Firebase rumah ini.",
        "removed": "Dihapus. Ponsel yang memakainya beralih ke Hanya lokal sampai memilih layanan lain.",
        "updated": "Diperbarui.",
        "service": {
          "rubiseCloud": "Cloud RUBISE",
          "homeFirebase": "Proyek Firebase rumah ini",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Hanya lokal"
        },
        "homeFirebase": {
          "title": "Proyek Firebase rumah ini",
          "description": "Home Assistant mengirim peringatan melalui proyek Firebase Anda sendiri, tanpa gateway RUBISE di antaranya. Google tetap membawanya.",
          "project": "Proyek",
          "sender": "Dikirim sebagai",
          "remove": "Hapus",
          "keyWarning": "Kunci akun layanan dapat mengirim notifikasi sebagai proyek Anda. Home Assistant menjaganya tetap pribadi dan tidak pernah menampilkannya lagi atau menyertakannya dalam cadangan.",
          "keyFile": "Kunci akun layanan (JSON)",
          "clientFile": "google-services.json",
          "save": "Gunakan proyek ini"
        },
        "unifiedpush": {
          "title": "Izinkan UnifiedPush",
          "description": "Ponsel dapat memakai distributor UnifiedPush seperti ntfy, sehingga tidak ada layanan Google yang membawa peringatan. Alamatnya harus memakai https."
        },
        "phones": {
          "title": "Ponsel",
          "unavailable": "tidak tersedia di rumah ini"
        },
        "errors": {
          "projectMismatch": "Kedua file milik proyek Firebase yang berbeda.",
          "keyInvalid": "Itu bukan file kunci akun layanan Firebase.",
          "clientInvalid": "google-services.json itu tidak memiliki aplikasi Android untuk eu.rubise.homealarm.",
          "keyRefused": "Google menolak kunci ini. Periksa apakah kunci masih aktif dan boleh mengirim dengan Firebase Cloud Messaging.",
          "googleUnreachable": "Google tidak dapat memeriksa kunci ini, jadi tidak ada yang diubah. Periksa koneksi internet Home Assistant dan coba lagi.",
          "failed": "Layanan push tidak dapat diubah. Coba lagi.",
          "filesRequired": "Pilih kedua file.",
          "fileTooLarge": "File ini tidak pernah lebih besar dari 64 KB.",
          "notJson": "Salah satu file bukan JSON yang valid."
        }
      },
      "safetyDisclaimer": "Catatan keselamatan",
      "disclaimerAccepted": "Diterima pada {{date}} (versi {{version}})",
      "disclaimerNotAccepted": "Belum diterima — periksa di Pengaturan › Perbaikan"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Sensor RF terintegrasi, pemasangan, dan diagnostik",
      "disabledNotice": "RF Bridge Terintegrasi dinonaktifkan. Anda tetap dapat meninjau data registri dan diagnostik di sini, tetapi tindakan pemasangan dan ingest langsung tetap diblokir sampai Anda mengaktifkannya di Pengaturan RF Bridge.",
      "refreshed": "Data RF Bridge disegarkan.",
      "views": {
        "overview": "Ringkasan",
        "pairing": "Pemasangan",
        "sensors": "Sensor",
        "importExport": "Impor / Ekspor",
        "diagnostics": "Diagnostik",
        "help": "Bantuan",
        "settings": "Pengaturan"
      },
      "navSections": "Bagian RF Bridge",
      "startPairing": "Mulai Pemasangan",
      "refreshSensors": "Segarkan Sensor",
      "exportSensors": "Ekspor Sensor",
      "downloadDiagnostics": "Unduh Diagnostik",
      "openLiveView": "Buka tampilan langsung",
      "notices": {
        "liveOpened": "Aktivitas sensor langsung dibuka.",
        "liveEnabled": "Aktivitas sensor langsung diaktifkan.",
        "livePaused": "Aktivitas sensor langsung dijeda.",
        "liveClosed": "Aktivitas sensor langsung ditutup.",
        "liveRefreshed": "Aktivitas sensor langsung disegarkan.",
        "pairingStarted": "Jendela pemasangan dimulai{{suffix}}.",
        "manualCreated": "Sensor manual dibuat sebagai {{sensorId}}.",
        "metadataUpdated": "Metadata sensor diperbarui.",
        "resetDone": "{{name}} diatur ulang dalam mode {{mode}}.",
        "codesUpdated": "Kode diperbarui.",
        "codesUpdatedResetRecommended": "Kode diperbarui. Pengaturan ulang pembelajaran disarankan untuk perubahan tanda tangan yang signifikan.",
        "importFileLoaded": "File impor {{name}} dimuat. Validasi sebelum menerapkan.",
        "invalidJson": "File yang dipilih bukan JSON yang valid.",
        "chooseImportFile": "Pilih file impor terlebih dahulu.",
        "importPreviewUpdated": "Pratinjau impor diperbarui.",
        "importComplete": "Impor selesai. Ditambahkan: {{added}}, diganti: {{replaced}}, dilewati: {{skipped}}.",
        "noExistingSignatureMatch": "Tidak ada tanda tangan yang cocok",
        "exactSignatureMatch": "Tanda tangan persis sudah ada{{suffix}}",
        "overlappingSignatureMatch": "Tanda tangan yang tumpang tindih sudah ada{{suffix}}",
        "onSensor": " pada {{name}}",
        "anomalyUpdated": "Anomali diperbarui.",
        "anomaliesDismissed": "Anomali diabaikan.",
        "guidedPairingSaved": "Pemasangan terpandu menyimpan {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} dihapus dari RF Bridge. Anda dapat memulihkannya nanti.",
        "resetLearningTitle": "Atur ulang pembelajaran",
        "resetLearningAndOverrideTitle": "Atur ulang pembelajaran dan hapus penimpaan",
        "resetLearningMessage": "Ini mempertahankan kepemilikan dan jenis pengguna, tetapi menghapus status runtime yang dipelajari.",
        "resetLearningAndOverrideMessage": "Ini mempertahankan kepemilikan tetapi menghapus status runtime yang dipelajari dan penimpaan jenis pengguna.",
        "deleteSensorTitle": "Hapus sensor",
        "deleteSensorMessage": "Hapus {{name}}? Ini menghapus sensor yang dipasangkan dan model yang dipelajarinya.",
        "editCodesTitle": "Edit kode terpasang",
        "editCodesMessage": "Mengubah kode terpasang dapat merusak pengenalan, membatalkan perilaku yang dipelajari, dan mungkin memerlukan pengaturan ulang pembelajaran.",
        "editCodesAcknowledge": "Saya memahami ini dapat merusak pengenalan",
        "fullReplaceTitle": "Impor ganti penuh",
        "fullReplaceMessage": "Ini akan mengganti kumpulan sensor saat ini dengan sensor yang diimpor.",
        "replaceAll": "Ganti semua",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Sensor saat ini: {{count}}",
        "incomingSensors": "Sensor masuk: {{count}}",
        "replaceConflictsTitle": "Ganti sensor yang berkonflik",
        "replaceConflictsMessage": "Ini dapat menimpa sensor yang ada yang memiliki tanda tangan tumpang tindih dengan impor.",
        "applyImport": "Terapkan impor",
        "sensorId": "ID sensor: {{id}}",
        "type": "Jenis: {{type}}",
        "signature": "Tanda tangan: {{signature}}",
        "currentSignature": "Tanda tangan saat ini: {{signature}}",
        "typeToContinue": "Ketik {{value}} untuk melanjutkan",
        "lifecycleDone": "Tindakan siklus hidup sensor RF selesai: {{action}}.",
        "lifecycleForget": "Lupakan penekanan",
        "lifecycleIrreversibleMessage": "Tindakan ini tidak dapat memulihkan konfigurasi RF sebelumnya secara otomatis.",
        "lifecyclePreviewFailed": "Pratinjau siklus hidup RF Bridge gagal",
        "lifecyclePurge": "Hapus konfigurasi secara permanen",
        "lifecycleRestore": "Pulihkan yang dinonaktifkan",
        "lifecycleRestoreMessage": "Catatan RUBISE turunan akan dibuat ulang tanpa wewenang pemicu.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Ringkasan sistem",
        "systemSummaryDescription": "Inventaris RF Bridge saat ini dan cakupan pengenalan.",
        "pairedSensors": "Sensor terpasang",
        "manualOverrides": "Penimpaan manual",
        "sensorsWithWarnings": "Sensor dengan peringatan",
        "pairingStatus": "Status pemasangan",
        "pairingStatusDescription": "Status pemasangan saat ini dan hasil terbaru.",
        "pairingIdle": "Pemasangan idle",
        "recentActivitySnapshot": "Snapshot aktivitas terbaru",
        "recentActivityDescription": "Sensor yang terakhir terlihat dari penyegaran terbaru.",
        "noRecentActivity": "Tidak ada snapshot aktivitas terbaru",
        "liveViewHint": "Gunakan Sensor > Tampilan langsung untuk memantau aktivitas sensor secara waktu nyata.",
        "sensorHealth": "Kesehatan sensor / peringatan",
        "sensorHealthDescription": "Buka grup peringatan dan sensor yang perlu ditinjau.",
        "diagnosticsHint": "Detail anomali dan pembelajaran lanjutan tersedia di Diagnostik.",
        "quickActions": {
          "title": "Tindakan cepat",
          "description": "Tindakan pemeliharaan RF Bridge yang umum.",
          "pair": {
            "title": "Pasangkan sensor",
            "description": "Buka jendela pemasangan dan pelajari sensor RF baru."
          },
          "sensors": {
            "title": "Tinjau sensor",
            "description": "Cari, periksa, dan kelola sensor RF yang dipasangkan."
          },
          "importExport": {
            "title": "Cadangkan atau pulihkan",
            "description": "Ekspor sensor RF terpasang atau validasi file impor."
          },
          "diagnostics": {
            "title": "Diagnostik",
            "description": "Tinjau peringatan dan unduh diagnostik RF Bridge."
          }
        },
        "quickActionsDescription": "Tindakan pemeliharaan RF Bridge yang umum.",
        "remaining": "{{seconds}} dtk tersisa",
        "status": {
          "title": "Status RF Bridge",
          "description": "Inventaris RF Bridge saat ini dan cakupan pengenalan."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Aktivitas terbaru",
        "warnings": {
          "title": "Peringatan"
        },
        "recentActivity": {
          "title": "Snapshot aktivitas terbaru",
          "description": "Sensor yang terakhir terlihat dari penyegaran terbaru.",
          "emptyTitle": "Tidak ada snapshot aktivitas terbaru",
          "emptyDescription": "Gunakan Sensor > Tampilan langsung untuk memantau aktivitas sensor secara waktu nyata."
        },
        "noWarnings": "Tidak ada peringatan sensor RF Bridge.",
        "warningGroups": {
          "mappingPending": "Terbuka/tertutup belum diketahui",
          "modeBlocked": "Mode diblokir",
          "suppressed": "Ditekan",
          "needsReview": "Perlu tinjauan",
          "noTriggerAnchor": "Tidak ada jangkar pemicu",
          "anomaly": "Anomali",
          "override": "Penimpaan",
          "sliceEmpty": "Slice kosong",
          "codeEvidence": "Bukti kode"
        }
      },
      "live": {
        "title": "Aktivitas sensor langsung",
        "description": "Pemicuan sensor secara waktu nyata selama laci ini terbuka.",
        "emptyTitle": "Belum ada aktivitas sensor langsung",
        "emptyDescription": "Picu sensor selama laci ini terbuka untuk melihat aktivitas muncul di sini."
      },
      "importExport": {
        "exportTitle": "Ekspor",
        "exportDescription": "Unduh sensor terpasang saat ini atau snapshot diagnostik.",
        "exportSensors": "Ekspor Sensor",
        "downloadDiagnostics": "Unduh Diagnostik",
        "importTitle": "Impor",
        "importDescription": "Pilih file JSON sensor dan validasi sebelum menerapkan.",
        "chooseJson": "Pilih JSON sensor",
        "validateImport": "Validasi impor",
        "previewTitle": "Pratinjau / terapkan",
        "previewDescription": "Tinjau perubahan masuk dan pilih cara menerapkannya.",
        "safe": "Aman",
        "duplicates": "Duplikat",
        "conflicts": "Konflik",
        "addSafe": "Tambah yang aman",
        "replaceConflicts": "Ganti konflik",
        "fullReplace": "Ganti penuh",
        "fullReplaceWarning": "Ganti penuh menghapus dan mengganti sensor yang ada.",
        "applyImport": "Terapkan impor",
        "noPreviewTitle": "Belum ada pratinjau impor",
        "noPreviewDescription": "Pilih file dan validasi untuk melihat pratinjau perubahan.",
        "table": {
          "nameId": "Nama / ID",
          "type": "Jenis",
          "action": "Tindakan",
          "reason": "Alasan"
        },
        "backup": {
          "title": "Cadangan",
          "description": "Ekspor sensor RF terpasang atau unduh snapshot diagnostik."
        },
        "restore": {
          "title": "Pulihkan",
          "description": "Pilih file JSON sensor dan validasi sebelum menerapkan perubahan."
        },
        "noPreview": "Belum ada pratinjau impor."
      },
      "diagnostics": {
        "emptyTitle": "Tidak ada diagnostik yang dimuat",
        "emptyDescription": "Gunakan segarkan atau unduh untuk memuat snapshot diagnostik terbaru.",
        "snapshotSummary": "Ringkasan snapshot",
        "snapshotDescription": "Lingkungan Home Assistant dan total snapshot RF Bridge.",
        "generated": "Dibuat",
        "haVersion": "Versi HA",
        "python": "Python",
        "timeZone": "Zona waktu",
        "totalSensors": "Total sensor",
        "uniqueCodes": "Kode RF unik",
        "dominantCodes": {
          "title": "Kode RF dominan"
        },
        "sensorSummary": "Ringkasan diagnostik sensor",
        "sensorSummaryDescription": "Sensor terpasang dengan grup peringatan saat ini.",
        "anomalies": "Anomali",
        "codeEvidence": "Bukti kode",
        "sliceEmpty": "Slice kosong",
        "downloadTitle": "Unduh / diagnostik mentah",
        "downloadDescription": "Unduh snapshot atau periksa payload diagnostik mentah.",
        "downloadJson": "Unduh JSON diagnostik",
        "rawJson": "JSON diagnostik mentah",
        "snapshot": {
          "title": "Ringkasan snapshot"
        },
        "warnings": {
          "title": "Peringatan sensor"
        },
        "dominantCodesDescription": "Kode RF yang paling sering teramati dalam snapshot diagnostik saat ini.",
        "noDominantCodes": "Tidak ada kode RF dominan dalam snapshot ini.",
        "showingTopCodes": "Menampilkan kode RF teratas.",
        "anomalyReview": {
          "title": "Tinjauan anomali",
          "description": "Tinjau kode RF yang tampak terkait dengan sensor terpasang tetapi bukan kode pemicu tepercaya.",
          "empty": "Tidak ada anomali RF yang belum terselesaikan.",
          "unresolved": "Belum terselesaikan",
          "associated": "Terkait",
          "dismissed": "Diabaikan",
          "doesNotTrigger": "Tidak memicu alarm",
          "associateNonTriggering": "Kaitkan sebagai tidak memicu",
          "dismiss": "Abaikan",
          "restore": "Pulihkan",
          "unassociate": "Lepaskan kaitan",
          "markAsBattery": "Tandai sebagai baterai",
          "markAsTamper": "Tandai sebagai sabotase",
          "autoEvidenceNote": "Bukti otomatis hanya menandai kemungkinan kode pendamping atau status. Jenis sabotase atau status harus dikonfirmasi secara manual atau oleh bukti perangkat yang eksplisit. RF Bridge tidak dapat mendeteksi baterai lemah.",
          "seenInLastActivations": "Terlihat dalam {{count}} dari {{total}} aktivasi diterima terakhir"
        }
      },
      "detail": {
        "selectTitle": "Pilih sensor",
        "selectDescription": "Pilih sensor dari daftar untuk memeriksanya di sini.",
        "summary": "Ringkasan",
        "summaryDescription": "Kelola identitas sensor dan metadata penimpaan.",
        "name": "Nama",
        "nameHelp": "Nama tampilan yang ditunjukkan di panel",
        "userTypeOverride": "Penimpaan jenis pengguna",
        "userTypeOverrideHelp": "Penimpaan manual opsional. Biarkan tidak disetel untuk mempertahankan perilaku yang disimpulkan.",
        "useInferredType": "Gunakan jenis yang disimpulkan",
        "sensorId": "ID sensor",
        "effectiveType": "Jenis efektif",
        "userType": "Jenis pengguna",
        "inherited": "Diwarisi",
        "inferredType": "Jenis yang disimpulkan",
        "managedZone": "Zona terkelola",
        "managedOrigin": "Asal terkelola",
        "confidence": "Keyakinan",
        "created": "Dibuat",
        "saveChanges": "Simpan perubahan",
        "resetChanges": "Atur ulang perubahan",
        "alarmRouting": "Perutean alarm",
        "alarmRoutingDescription": "Bagaimana sensor ini saat ini dievaluasi oleh alur alarm.",
        "alarmState": "Status alarm",
        "currentArmMode": "Mode siaga saat ini",
        "triggerPathNow": "Jalur pemicu saat ini",
        "blockReason": "Alasan pemblokiran",
        "noTriggerContext": "Tidak ada konteks pemicu aktif",
        "blocked": "Diblokir",
        "notBlocked": "Tidak diblokir",
        "recognition": "Pengenalan",
        "recognitionDescription": "Wewenang pemicu saat ini dan kesehatan pengenalan.",
        "recognitionMode": "Mode pengenalan",
        "triggerGate": "Gerbang pemicu",
        "totalAttempts": "Total percobaan",
        "recognizedBursts": "Burst yang dikenali",
        "suppressionRatio": "Rasio penekanan",
        "lastSuppressedReason": "Alasan penekanan terakhir",
        "triggerCapableCodes": "Kode yang mampu memicu",
        "triggerCapableHelp": "Kode yang diizinkan memicu sensor ini",
        "associatedOnlyCodes": "Kode hanya-terkait",
        "associatedOnlyHelp": "Kode yang dimiliki yang bukan jangkar pemicu awal",
        "stateLearning": "Pembelajaran status",
        "stateLearningDescription": "Bucket status pintu, semantik, dan bukti transisi.",
        "stateKind": "Jenis status",
        "learningStatus": "Status pembelajaran",
        "semanticMapping": "Pemetaan semantik",
        "mappingReady": "Pemetaan siap",
        "mappingSource": "Sumber pemetaan",
        "transitions": "Transisi",
        "longIdleResolutions": "Resolusi idle panjang",
        "bucketA": "Sinyal A",
        "bucketAHelp": "Bucket status saat ini A",
        "bucketB": "Sinyal B",
        "bucketBHelp": "Bucket status saat ini B",
        "seedBucketA": "Bucket awal A",
        "seedBucketAHelp": "Seed pemasangan awal sisi A",
        "seedBucketB": "Bucket awal B",
        "seedBucketBHelp": "Seed pemasangan awal sisi B",
        "noStateTitle": "Tidak ada model status persisten",
        "noStateDescription": "Sensor ini saat ini tidak menampilkan model status persisten.",
        "diagnosticsSummary": "Ringkasan diagnostik",
        "diagnosticsSummaryDescription": "Ringkasan sederhana dari sinyal runtime yang lebih dalam. Rincian lengkap ada di Diagnostik.",
        "anomaliesDetected": "Anomali terdeteksi",
        "recognitionSuppressions": "Penekanan pengenalan",
        "sliceEmptyCount": "Jumlah slice kosong",
        "advancedDiagnostics": "Diagnostik lanjutan",
        "availableInDiagnostics": "Tersedia di Diagnostik",
        "viewDiagnostics": "Lihat diagnostik",
        "codes": "Kode",
        "codesDescription": "Grup kode kepemilikan dan pemicu yang hanya-baca.",
        "primarySignatureCodes": "Kode utama / tanda tangan",
        "primarySignatureHelp": "Jangkar kepemilikan utama",
        "baseline": "Baseline",
        "baselineHelp": "Kode baseline yang dimiliki",
        "triggerCapable": "Mampu memicu",
        "triggerCapableInitialHelp": "Jangkar pemicu awal",
        "secondaryAssociated": "Sekunder / terkait",
        "secondaryAssociatedHelp": "Kode non-pemicu yang dimiliki",
        "editPairedCodes": "Edit Kode Terpasang",
        "actionsDescription": "Operasi pemeliharaan yang aman, sensitif, dan berbahaya.",
        "safe": "Aman",
        "sensitive": "Sensitif",
        "dangerous": "Berbahaya",
        "saveNameType": "Simpan nama/jenis",
        "resetLearning": "Atur ulang pembelajaran",
        "resetLearningAndOverride": "Atur ulang pembelajaran dan hapus penimpaan",
        "deleteSensor": "Hapus sensor",
        "openClosedOverride": "Penimpaan terbuka / tertutup",
        "needsBothSides": "Memerlukan kedua sisi pintu A dan B terlebih dahulu",
        "mappingConfidence": "Keyakinan {{confidence}} - {{reason}}",
        "unmapped": "belum dipetakan",
        "swap": "Tukar",
        "automatic": "Otomatis",
        "lastSeen": "Terakhir terlihat",
        "primaryCodes": "Kode utama",
        "secondaryCodes": "Kode sekunder",
        "acceptedValues": "Nilai yang diterima"
      },
      "codeList": {
        "none": "Tidak ada",
        "codes": "Kode",
        "copied": "{{title}} disalin"
      },
      "signature": {
        "title": "Edit Kode Terpasang",
        "warning": "Perubahan tanda tangan dapat merusak pengenalan, membatalkan perilaku yang dipelajari, dan mungkin memerlukan pengaturan ulang pembelajaran setelahnya.",
        "currentSignature": "Tanda tangan saat ini",
        "currentBaseline": "Baseline saat ini",
        "currentTriggerCodes": "Kode yang mampu memicu saat ini",
        "proposedSignature": "Tanda tangan yang diusulkan",
        "added": "Ditambahkan",
        "removed": "Dihapus",
        "validation": "Validasi",
        "valid": "Tanda tangan tampak valid",
        "invalid": "Tanda tangan tidak boleh kosong",
        "likelyConflicts": "Kemungkinan konflik",
        "exact": "persis",
        "overlap": "tumpang tindih",
        "acknowledge": "Saya memahami ini dapat merusak pengenalan",
        "typeUpdate": "Ketik UPDATE untuk melanjutkan",
        "saveCodes": "Simpan kode",
        "discardConfirm": "Buang perubahan tanda tangan yang belum disimpan?"
      },
      "time": {
        "never": "Tidak pernah",
        "none": "Tidak ada",
        "noRecentActivity": "Tidak ada aktivitas terbaru",
        "justNow": "Baru saja",
        "secondsAgo": "{{count}} dtk lalu",
        "minutesAgo": "{{count}} mnt lalu",
        "hoursAgo": "{{count}} j lalu"
      },
      "warnings": {
        "mappingPending": {
          "label": "Terbuka/tertutup belum diketahui",
          "description": "Sensor ini masih perlu ditinjau sebelum RUBISE dapat sepenuhnya mengklasifikasikan aktivitas RF-nya.",
          "effect": "Sensor mungkin dikenali, tetapi sebagian perilaku mungkin belum dipercaya.",
          "recommendedAction": "Buka Sensor dan tinjau pemetaan sensor."
        },
        "modeBlocked": {
          "label": "Mode diblokir",
          "description": "Sensor ini memiliki aktivitas yang diblokir untuk satu atau beberapa mode alarm.",
          "effect": "Aktivitas dapat diabaikan pada mode saat sensor tidak diizinkan memicu.",
          "recommendedAction": "Tinjau pengaturan mode sensor dan penetapan zona."
        },
        "suppressed": {
          "label": "Ditekan",
          "description": "Sensor ini memiliki aktivitas yang saat ini ditekan oleh aturan keselamatan RF Bridge.",
          "effect": "Aktivitas yang ditekan tidak akan dipromosikan sebagai pemicu tepercaya.",
          "recommendedAction": "Buka Diagnostik dan tinjau aktivitas RF terbaru sebelum mengubah perilaku."
        },
        "needsReview": {
          "label": "Perlu tinjauan",
          "description": "Sensor ini memiliki perilaku atau metadata yang dipelajari yang perlu diperiksa.",
          "effect": "RUBISE mungkin tetap berfungsi, tetapi sensor mungkin tidak terklasifikasi secara optimal.",
          "recommendedAction": "Buka Sensor dan pastikan jenis sensor, ruangan, dan perilaku pemicu."
        },
        "noTriggerAnchor": {
          "label": "Tidak ada jangkar pemicu",
          "description": "RUBISE belum mengidentifikasi kode RF tepercaya yang mampu memicu untuk sensor ini.",
          "effect": "Sensor mungkin tidak dapat memicu alarm sampai kode yang andal dipelajari.",
          "recommendedAction": "Picu sensor secara normal atau pasangkan lagi agar RUBISE dapat mempelajari kode yang benar."
        },
        "common": {
          "whatItMeans": "Artinya:",
          "effect": "Dampak:",
          "recommendedAction": "Yang perlu dilakukan:"
        },
        "anomaly": {
          "label": "Anomali",
          "description": "Sensor ini memancarkan kode RF yang tidak cocok dengan perilaku normal yang dipelajarinya.",
          "effect": "Sebagian kode mungkin mewakili sinyal sabotase, pemulihan, status, atau khusus perangkat.",
          "recommendedAction": "Tinjau Diagnostik dan putuskan apakah kode tambahan tetap hanya-terkait atau dipromosikan setelah bukti berulang."
        },
        "override": {
          "label": "Penimpaan",
          "description": "Sensor ini memiliki pengaturan manual yang menimpa perilaku RF Bridge yang dipelajari.",
          "effect": "Pilihan manual diutamakan daripada pembelajaran otomatis.",
          "recommendedAction": "Tinjau sensor jika penimpaan tidak lagi diperlukan."
        },
        "sliceEmpty": {
          "label": "Slice kosong",
          "description": "RUBISE tidak dapat menurunkan slice aktivasi yang berguna dari aktivitas RF terbaru.",
          "effect": "Pembelajaran dan diagnostik mungkin memiliki lebih sedikit bukti untuk sensor ini.",
          "recommendedAction": "Picu sensor lagi dan tinjau Diagnostik jika peringatan tetap ada."
        },
        "codeEvidence": {
          "label": "Bukti kode",
          "description": "Sensor ini memiliki bukti kode RF yang belum cukup kuat untuk promosi otomatis.",
          "effect": "RUBISE akan tetap berhati-hati terhadap kode sampai aktivitas berulang memastikan perannya.",
          "recommendedAction": "Gunakan sensor secara normal dan tinjau apakah kode harus tetap hanya-terkait."
        }
      },
      "status": {
        "idle": "Idle",
        "success": "Berhasil",
        "failed": "Gagal",
        "duplicate": "Duplikat",
        "latestOutcome": "Hasil pemasangan terbaru",
        "warning": "Peringatan",
        "review": "Perlu tinjauan",
        "confirm": "Konfirmasi"
      },
      "warningFilters": {
        "override": "Penimpaan",
        "mapping_pending": "Terbuka/tertutup belum diketahui",
        "suppressed": "Ditekan",
        "mode_blocked": "Mode diblokir",
        "unresolved": "Belum terselesaikan",
        "no_trigger_anchor": "Tidak ada jangkar pemicu",
        "anomaly": "Anomali",
        "needs_review": "Perlu tinjauan",
        "slice_empty": "Slice kosong",
        "code_evidence": "Bukti kode"
      },
      "sort": {
        "name": "Nama",
        "activity": "Aktivitas",
        "type": "Jenis",
        "created": "Dibuat"
      },
      "sensors": {
        "description": "Cari, filter, dan periksa sensor terpasang.",
        "searchPlaceholder": "Cari nama, id, atau kode",
        "type": "Jenis",
        "warning": "Peringatan",
        "sort": "Urutkan",
        "liveViewOpen": "Tampilan langsung terbuka",
        "resetFilters": "Atur ulang filter",
        "filtersActive": "Filter aktif",
        "clearFilters": "Hapus filter",
        "activeSearch": "Cari: {{value}}",
        "activeType": "Jenis: {{value}}",
        "activeWarning": "Peringatan: {{value}}",
        "noMatch": "Tidak ada sensor yang cocok dengan filter saat ini",
        "noMatchDescription": "Coba hapus filter pencarian atau peringatan.",
        "backToSensors": "Kembali ke sensor",
        "empty": {
          "title": "Belum ada sensor RF yang dipasangkan",
          "description": "Mulai pemasangan untuk mempelajari sensor RF pintu, PIR, remote, atau tidak dikenal yang baru."
        },
        "details": {
          "triggerCapableCodes": "Kode yang mampu memicu",
          "triggerCapableDescription": "Kode yang dipercaya mengaktifkan sensor RF ini.",
          "associatedCodes": "Kode terkait yang tidak memicu",
          "associatedDescription": "Kode yang berkaitan dengan sensor ini, seperti sabotase, supervisi, status, atau sinyal sekunder yang tidak dikenal. Kode ini tidak memicu alarm.",
          "unresolvedAnomalies": "Anomali yang belum terselesaikan",
          "noAssociatedCodes": "Tidak ada kode terkait yang tidak memicu.",
          "noUnresolvedAnomalies": "Tidak ada anomali yang belum terselesaikan."
        },
        "lifecycleRemovedTitle": "Sensor RF yang dihapus",
        "lifecycleRemovedBody": "RF Bridge menyimpan catatan ini agar dapat dipulihkan dengan aman. Sensor yang dipulihkan tetap dinonaktifkan.",
        "lifecycleSuppressedTitle": "Tanda tangan RF yang ditekan",
        "lifecycleSuppressedBody": "Lupakan tanda tangan yang ditekan agar perangkat RF yang sama dapat dipasangkan lagi."
      },
      "pairing": {
        "control": "Kontrol pemasangan",
        "controlDescription": "Mulai jendela pemasangan dan pantau statusnya saat ini.",
        "window": "Jendela pemasangan",
        "windowHelp": "Defaultnya {{defaultSeconds}} dtk. Anda dapat memilih jendela per sesi antara {{minSeconds}} dtk dan {{maxSeconds}} dtk.",
        "finalizing": "Menyelesaikan - menerima burst terlambat selama {{seconds}} dtk",
        "active": "Pemasangan aktif - {{remaining}} dtk tersisa dari jendela {{window}} dtk",
        "notRunYet": "Belum ada pemasangan yang dijalankan.",
        "manualAdd": "Tambah sensor manual",
        "manualAddDescription": "Alternatif khusus lanjutan untuk menambahkan sensor langsung dari kode yang diketahui.",
        "optionalDisplayName": "Nama tampilan opsional",
        "typeOverride": "Penimpaan jenis",
        "unknownUnset": "Tidak diketahui / belum disetel",
        "signatureCodes": "Kode tanda tangan",
        "signaturePlaceholder": "Satu kode per baris, atau dipisahkan koma",
        "signatureHelp": "Tambahkan hanya kode tanda tangan yang dimiliki. ID sensor dibuat secara otomatis.",
        "result": "Hasil pemasangan",
        "resultDescription": "Hasil pemasangan terbaru dan grup kode yang dimiliki.",
        "diagnostics": "Diagnostik pemasangan",
        "diagnosticsDescription": "Pemilihan pemenang dan ringkasan profil pemasangan.",
        "summaryMode": "Mode",
        "summaryWinnerReject": "Pemenang / ditolak",
        "summaryCoverage": "Cakupan",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "Kode utama jangkar status",
        "familyAuxiliaryCodes": "Kode tambahan keluarga",
        "companionOnlyCodes": "Kode khusus pendamping",
        "rawPairingProfile": "Profil pemasangan mentah",
        "lastCreated": "Pemasangan terakhir membuat {{sensor}}",
        "lastDuplicate": "Pemasangan terakhir cocok dengan sensor yang sudah ada.",
        "lastFailed": "Pemasangan terakhir gagal: {{reason}}",
        "pairedWithAuxiliary": "Dipasangkan dengan kode tambahan",
        "pairedAsDoorFamilySensor": "Dipasangkan sebagai sensor keluarga pintu",
        "pairedAsSimpleSensor": "Dipasangkan sebagai sensor sederhana",
        "matchedExistingSensor": "Cocok dengan sensor yang ada {{sensor}}",
        "failedGeneric": "Pemasangan gagal.",
        "openSensor": "Buka sensor",
        "openExistingSensor": "Buka sensor yang ada",
        "pairAnother": "Pasangkan yang lain",
        "openDiagnostics": "Buka diagnostik",
        "title": "Pasangkan sensor RF",
        "description": "Buka jendela pembelajaran sementara dan picu satu sensor RF.",
        "disabled": "Pemasangan tidak tersedia saat RF Bridge dinonaktifkan.",
        "status": {
          "idle": "Idle",
          "listening": "Mendengarkan",
          "success": "Berhasil",
          "failed": "Gagal",
          "duplicate": "Duplikat"
        },
        "profile": {
          "title": "Apa yang Anda pasangkan?",
          "auto": {
            "label": "Otomatis / Deteksi cerdas",
            "description": "RUBISE menganalisis aktivitas RF dan memutuskan model sensor terbaik secara otomatis. Ini adalah default dan berfungsi baik untuk sebagian besar sensor."
          },
          "doorContact": {
            "label": "Sensor pintu / kontak",
            "description": "Gunakan untuk sensor buka/tutup seperti pintu, jendela, gerbang, laci, atau sensor kontak. RUBISE akan memerlukan bukti kedua status sebelum menyimpannya sebagai sensor pintu tepercaya."
          },
          "pirMotion": {
            "label": "Sensor PIR / gerak",
            "description": "Gunakan untuk sensor gerak. RUBISE mengharapkan aktivasi bergaya gerakan yang berulang tanpa status buka/tutup yang persisten."
          },
          "remoteOther": {
            "label": "Remote / Tombol / Lainnya",
            "description": "Gunakan untuk remote, tombol panik, bel pintu, sensor sekali tekan, atau perangkat RF yang tidak dikenal. RUBISE akan menghindari memperlakukannya sebagai sensor pintu/kontak kecuali Anda meninjaunya kemudian."
          }
        },
        "instructions": {
          "auto": "Gunakan logika pemasangan otomatis yang ada. Terbaik saat Anda tidak yakin atau saat sensor memiliki perilaku RF yang tidak biasa.",
          "doorContact": "Untuk sensor pintu/kontak, selesaikan 3 siklus buka/tutup penuh selama pemasangan. Tunggu 2 hingga 3 detik di antara setiap gerakan agar RUBISE dapat memisahkan status dengan jelas.\n\nContoh:\nBuka -> tunggu 2-3 dtk -> Tutup -> tunggu 2-3 dtk -> Buka -> tunggu 2-3 dtk -> Tutup -> tunggu 2-3 dtk -> Buka -> tunggu 2-3 dtk -> Tutup\n\nJangan pasangkan sensor pintu hanya dengan satu gerakan. RUBISE memerlukan kedua status agar dapat memakainya dengan aman sebagai sensor pintu/kontak.",
          "pirMotion": "Picu sensor gerak beberapa kali selama pemasangan. Tunggu beberapa detik di antara pemicuan jika sensor memiliki jeda ulang.",
          "remoteOther": "Gunakan ini untuk remote, tombol, bel pintu, tombol panik, atau perangkat RF yang tidak mewakili status buka/tutup yang persisten."
        },
        "lastNeedsReview": "Pemasangan terakhir perlu ditinjau: {{reason}}",
        "confirm": {
          "title": "Sensor RF baru ditemukan",
          "detectedType": "Jenis terdeteksi",
          "expectedProfile": "Profil yang diharapkan",
          "triggerCapableCodes": "Kode yang mampu memicu",
          "nonTriggeringCodes": "Kode hanya-terkait / tidak memicu",
          "stateMapping": "Pemetaan status buka/tutup",
          "warnings": "Peringatan"
        },
        "review": {
          "title": "Pemasangan perlu ditinjau"
        },
        "validation": {
          "autoMode": "Mode otomatis mempertahankan perilaku pemasangan yang ada.",
          "guidedConfirmRequired": "Tinjau sensor RF yang terdeteksi sebelum menyimpannya.",
          "doorTwoStateConfirmed": "Pemasangan pintu/kontak menemukan bukti tepercaya untuk kedua status.",
          "pirStatelessTriggerConfirmed": "Pemasangan bergaya gerak menemukan bukti pemicu yang andal.",
          "remoteStatelessTriggerConfirmed": "Pemasangan remote/tombol menemukan bukti pemicu yang andal.",
          "doorMissingSecondState": "Pemasangan pintu belum lengkap. RUBISE hanya mendeteksi satu status pintu yang andal, jadi tidak disimpan sebagai sensor pintu/kontak tepercaya.",
          "doorSemanticMappingAmbiguous": "Pemetaan status pintu ambigu. Konfirmasi sisi buka/tutup sebelum memercayainya sebagai sensor pintu/kontak.",
          "doorSecondSideOnlyAnomaly": "Sisi pintu kedua hanya muncul sebagai anomali atau bukti yang tidak memicu.",
          "doorNoTriggerAnchor": "Pemasangan pintu tidak menemukan kode jangkar yang mampu memicu.",
          "pirLooksTwoState": "Ini tampak lebih seperti sensor pintu/kontak daripada sensor gerak PIR.",
          "pirNoReliableTrigger": "Pemasangan PIR tidak menemukan kode pemicu yang andal.",
          "remoteLooksTwoState": "Ini tampak lebih seperti sensor pintu/kontak daripada perangkat remote/tombol.",
          "ownerConflict": "Pemasangan menemukan kode yang tampaknya dimiliki sensor lain.",
          "duplicateSensor": "Pemasangan cocok dengan sensor yang sudah ada.",
          "notEnoughEvidence": "Pemasangan tidak mengumpulkan cukup bukti RF yang andal."
        },
        "actions": {
          "tryAgain": "Coba pasangkan lagi",
          "saveAsUnknown": "Simpan sebagai sensor tidak dikenal / tanpa status",
          "saveForReview": "Simpan hanya untuk ditinjau",
          "confirmSave": "Konfirmasi simpan",
          "saveAsPirAnyway": "Tetap simpan sebagai PIR",
          "saveAsRemoteAnyway": "Tetap simpan sebagai remote/tombol"
        },
        "lastPendingConfirmation": "Pemasangan terakhir siap dikonfirmasi: {{reason}}",
        "sharedCodesWarning": "Juga dipakai oleh sensor lain: {{codes}}. Kode ini tidak pernah memicu sensor ini.",
        "openSettings": "Buka pengaturan RF",
        "signalsHeard": "Sinyal terdengar: {{count}}",
        "failure": {
          "noSignal": "RUBISE tidak mendengar sinyal. Pastikan modul RF online, dekatkan sensor, lalu coba lagi.",
          "tooFew": "RUBISE tidak mendengar cukup sinyal yang jelas. Picu sensor 3 atau 4 kali dengan jeda beberapa detik, lalu coba lagi."
        },
        "doorNow": {
          "question": "Apakah pintu sekarang terbuka atau tertutup?",
          "help": "Dengan begitu RUBISE tahu sinyal mana yang berarti terbuka, sehingga menutup pintu tidak pernah terlihat seperti membukanya.",
          "notSure": "Tidak yakin",
          "savedOpen": "Disimpan: pintu terbuka.",
          "savedClosed": "Disimpan: pintu tertutup."
        }
      },
      "actions": {
        "startPairing": "Mulai pemasangan",
        "openSensors": "Buka sensor",
        "openImportExport": "Buka impor / ekspor",
        "openDiagnostics": "Buka diagnostik",
        "openLiveView": "Buka tampilan langsung",
        "openSystemSettings": "Buka pengaturan RF Bridge",
        "openDiagnosticsFiltered": "Buka Diagnostik",
        "openSensorsFiltered": "Buka Sensor",
        "openSensor": "Buka sensor",
        "dismissAllAnomalies": "Abaikan semua anomali",
        "openSettings": "Buka pengaturan"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Tampilkan sensor biner RF Bridge",
          "description": "Buat entitas binary_sensor Home Assistant untuk sensor RF Bridge terintegrasi. Matikan jika Anda hanya ingin RUBISE mengelola sensor RF secara internal.",
          "warningDuplicateAvoidance": "Sensor RF Bridge tetap dikelola di tab RF Bridge baik aktif maupun tidak. Nonaktifkan penampilan untuk menghindari baris binary_sensor Home Assistant ganda."
        },
        "title": "Pengaturan RF Bridge",
        "status": {
          "title": "Status runtime",
          "description": "Status hanya-baca untuk runtime terintegrasi, pemancaran Peristiwa Kompatibilitas Eksternal, sensor terpasang, dan burst yang dipertahankan."
        },
        "pairing": {
          "title": "Pemasangan dan retensi",
          "description": "Atur jendela pembelajaran, periode keselamatan burst terlambat, dan kapasitas burst diagnostik."
        },
        "runtime": {
          "title": "Runtime dan integrasi eksternal",
          "description": "Kendalikan ingress terintegrasi, pemancaran Peristiwa Kompatibilitas Eksternal, dan entitas Home Assistant opsional."
        },
        "description": "Konfigurasikan ingress RF terintegrasi, pemancaran Peristiwa Kompatibilitas Eksternal, jendela pemasangan, dan kapasitas diagnostik yang dipertahankan."
      },
      "disabled": {
        "title": "RF Bridge dinonaktifkan",
        "description": "Sensor RF dan diagnostik yang tersimpan tetap tersedia. Pemasangan dan ingest langsung memerlukan runtime RF Bridge terintegrasi diaktifkan."
      },
      "codeKinds": {
        "batteryLow": "Baterai lemah",
        "tamper": "Sabotase",
        "supervision": "Supervisi",
        "status": "Kode status",
        "unknownSecondary": "Kode sekunder tidak dikenal",
        "other": "Kode lain",
        "associated": "Kode terkait",
        "trigger": "Kode pemicu",
        "unknownCompanion": "Kode pendamping tidak dikenal",
        "possibleCompanion": "Kemungkinan kode pendamping",
        "possibleStatusCompanion": "Kemungkinan kode status / pendamping",
        "possibleBatteryStatusCompanion": "Kemungkinan pendamping baterai/status",
        "possibleTamperStatusCompanion": "Kemungkinan pendamping sabotase/status"
      },
      "help": {
        "actions": {
          "openSensors": "Buka Sensor",
          "openSystem": "Buka pengaturan Sistem",
          "openImportExport": "Buka Impor / Ekspor",
          "openPairing": "Buka Pemasangan",
          "openDiagnostics": "Buka Diagnostik"
        },
        "registry": {
          "services": "Layanan RF Bridge",
          "sensorTypes": "Jenis sensor RF terkelola",
          "compatibilityEvents": "Peristiwa kompatibilitas opsional",
          "anomalyActions": "Tindakan tinjauan anomali yang tersedia",
          "pairingProfiles": "Profil pemasangan yang didukung versi ini",
          "warningCategories": "Kategori peringatan diagnostik"
        },
        "sections": {
          "setup": {
            "title": "Pengaturan awal",
            "points": {
              "1": "Hubungkan dan validasi penerima atau jembatan ESPHome di Home Assistant.",
              "2": "Aktifkan RF Bridge Terintegrasi di pengaturan Sistem.",
              "3": "Pilih apakah peristiwa kompatibilitas mandiri harus dikonsumsi selama migrasi.",
              "4": "Hindari menjalankan alur otoritatif ganda yang meng-ingest frame yang sama dua kali.",
              "5": "Buka Diagnostik dan pastikan pengamatan masuk sebelum memulai pemasangan."
            },
            "summary": "Aktifkan satu runtime otoritatif dan pastikan penerimaan RF bersih.",
            "intro": "Mulai dari penerimaan perangkat keras, lalu aktifkan pengelola terintegrasi dan baru setelah itu pasangkan sensor alarm."
          },
          "pairing": {
            "title": "Panduan pemasangan",
            "points": {
              "1": "Kontak pintu: mulai dalam keadaan tertutup, mulai pemasangan Kontak Pintu, lalu buka dan tutup beberapa kali.",
              "2": "PIR: biarkan stabil, mulai pemasangan Gerakan PIR, lalu buat beberapa aktivasi gerakan yang terpisah.",
              "3": "Remote: mulai pemasangan Remote / Lainnya dan tekan hanya tombol yang dituju berulang kali.",
              "4": "Tinjau kode pemicu utama dan bukti sekunder/status sebelum mengonfirmasi.",
              "5": "Tanda tangan duplikat ditolak karena satu identitas RF tidak dapat dengan aman dimiliki dua catatan.",
              "6": "Jika tangkapan berisik atau ambigu, batalkan dan ulangi daripada memaksakan pemetaan."
            },
            "summary": "Tangkap tindakan fisik yang disengaja dan berulang dalam jendela pemasangan yang terbatas.",
            "intro": "Pasangkan satu perangkat sekali waktu di lingkungan RF yang tenang dan gunakan profil yang sesuai."
          },
          "troubleshooting": {
            "title": "Pemecahan masalah",
            "summary": "Temukan kegagalan dengan memeriksa transpor, kepemilikan, pembelajaran, dan kebijakan secara berurutan.",
            "points": {
              "1": "Tidak ada aktivitas: verifikasi daya penerima, log, frekuensi, dukungan protokol, antena, dan konfigurasi ingest.",
              "2": "Pemasangan tidak menemukan apa pun: dekatkan, tambah pengulangan yang disengaja, dan kurangi lalu lintas RF di sekitar.",
              "3": "Duplikat ditolak: cari pemilik yang ada alih-alih membuat catatan kedua.",
              "4": "Dikenali tetapi tidak ada alarm: periksa wewenang pemicu, status aktif sensor, zona, mode, dan status alarm saat ini.",
              "5": "Status terbuka/tertutup salah: ulangi pengujian arah yang bersih dan tinjau bukti pemetaan.",
              "6": "Terlalu banyak anomali: periksa derau penerima dan penempatan perangkat keras sebelum mengklasifikasikan kode secara manual."
            },
            "intro": "Mulai dari penerima dan maju melalui alur alih-alih mengubah beberapa pengaturan sekaligus."
          },
          "esphome": {
            "title": "Hubungan dengan ESPHome",
            "points": {
              "1": "Gunakan layanan ingest RF RUBISE yang terdokumentasi atau jembatan peristiwa yang didukung.",
              "2": "Simpan rahasia di konfigurasi ESPHome/Home Assistant, jangan pernah di diagnostik atau ekspor RF.",
              "3": "Validasi YAML ESPHome yang dihasilkan sebelum flashing dan uji penerimaan sebelum mengaktifkan zona alarm."
            },
            "summary": "ESPHome dapat mengangkut pengamatan RF; RUBISE tetap menjadi otoritas pengenalan.",
            "intro": "Penerima ESPHome dapat mengekspos data yang ditangkap ke Home Assistant dan RUBISE tanpa memiliki keputusan alarm."
          },
          "what": {
            "title": "Apa yang dilakukan RF Bridge",
            "summary": "Hubungkan sensor 433 MHz umum ke alur alarm terkelola RUBISE.",
            "points": {
              "1": "Gunakan untuk kontak pintu, sensor gerak PIR, remote, dan perangkat RF satu arah serupa yang kompatibel.",
              "2": "RF sering kali tidak terautentikasi dan satu arah. Perlakukan sebagai input alarm, bukan bukti identitas.",
              "3": "RF Bridge tidak menggantikan pengguna, zona, mode, Pengelola Sensor, atau mesin status alarm."
            },
            "intro": "RF Bridge terintegrasi menerima pengamatan radio, mengelompokkan burst, mengenali perangkat yang dipasangkan, dan memancarkan aktivitas sensor yang dinormalisasi."
          },
          "sensorManagement": {
            "title": "Mengelola sensor RF",
            "points": {
              "1": "Catatan sensor RF terpasang menyimpan metadata pengenalan dan pembelajaran.",
              "2": "Catatan Pengelola Sensor mengendalikan nama, jenis, status aktif, zona, dan perilaku alarm.",
              "3": "binary_sensor Home Assistant opsional adalah proyeksi kemudahan, bukan sumber kebenaran RF.",
              "4": "Menghapus atau menonaktifkan satu lapisan tidak berarti setiap lapisan lain dihapus."
            },
            "summary": "Ketahui perbedaan antara catatan RF terpasang, sensor terkelola, dan entitas HA.",
            "intro": "Registri RF Bridge memiliki identitas radio; Pengelola Sensor memiliki konfigurasi yang berhadapan dengan alarm."
          },
          "edgeCases": {
            "title": "Kasus tepi penting",
            "points": {
              "1": "Satu tindakan fisik biasanya menghasilkan banyak frame duplikat; penekanan burst memang diharapkan.",
              "2": "Frame baterai atau supervisi dapat tiba tanpa tindakan pengguna.",
              "3": "Frame tutup yang hilang dapat membuat status kontak yang diproyeksikan usang sampai pengamatan berikutnya.",
              "4": "Dua perangkat dengan pengenal yang tumpang tindih tidak boleh diberi kepemilikan yang bertentangan.",
              "5": "Jamming, replay, interferensi, atau baterai habis dapat menghalangi penerimaan yang andal."
            },
            "intro": "Perangkat RF sederhana memiliki batasan nyata yang tidak dapat sepenuhnya dihilangkan oleh konfigurasi.",
            "summary": "Rencanakan untuk frame duplikat, pesan baterai, interferensi, dan ketidakpastian status satu arah."
          },
          "security": {
            "title": "Keamanan dan privasi",
            "points": {
              "1": "Jangan gunakan remote atau sensor RF sebagai satu-satunya faktor identitas untuk otorisasi matikan siaga yang sensitif.",
              "2": "Gunakan PIN, tag, atau kredensial terkelola lain melalui alur otorisasi normal RUBISE.",
              "3": "Jangan pernah mempublikasikan kode RF mentah, kredensial, PIN, atau tanda tangan rumah tangga di tangkapan layar atau log publik.",
              "4": "Batasi paparan peristiwa kompatibilitas dan lindungi akses Home Assistant, MQTT, ESPHome, dan jaringan.",
              "5": "Simpan cadangan yang telah diuji dan tinjau aktivitas RF yang tidak biasa sebelum memercayai pemetaan baru."
            },
            "intro": "Sebagian besar sensor 433 MHz murah tidak menyediakan autentikasi atau kerahasiaan yang kuat.",
            "summary": "Perlakukan RF sebagai input yang dapat diamati dan diputar ulang, dan jauhkan bukti sensitif dari UI rutin."
          },
          "frequency": {
            "title": "Kompatibilitas 433 MHz",
            "summary": "Frekuensi saja tidak menjamin kompatibilitas protokol.",
            "points": {
              "1": "Pastikan frekuensi perangkat dan peraturan radio setempat sebelum membeli perangkat keras.",
              "2": "Produk terenkripsi, rolling-code, dua arah, atau proprietari mungkin tidak dapat dipelajari.",
              "3": "Jangkauan bergantung pada antena, dinding, interferensi, baterai, dan penempatan penerima."
            },
            "intro": "Penerima harus mendukung modulasi dan protokol yang dihasilkan sensor fisik."
          },
          "zonesModes": {
            "title": "Zona dan mode siaga",
            "points": {
              "1": "Tetapkan sensor terkelola ke zona yang dituju setelah pemasangan.",
              "2": "Sertakan atau kecualikan zona itu di setiap mode siaga secara sengaja.",
              "3": "Gunakan aktivitas langsung dan uji siaga terkendali untuk memverifikasi jalur lengkap."
            },
            "summary": "Pengenalan terjadi lebih dulu; kebijakan alarm saat ini menentukan akibatnya.",
            "intro": "Aktivasi RF yang valid dapat sengaja diblokir oleh konfigurasi zona dan mode."
          },
          "architecture": {
            "title": "Bagaimana data menjangkau RUBISE",
            "intro": "RUBISE memisahkan transpor radio dari pengenalan dan otorisasi alarm.",
            "points": {
              "1": "Penerima menangkap frame dan integrasi tepercaya meneruskan pengamatan yang dinormalisasi.",
              "2": "RF Bridge mengelompokkan frame berulang menjadi burst dan mencocokkannya dengan sensor terpasang yang dimiliki.",
              "3": "Peristiwa yang dikenali masuk ke Pengelola Sensor, tempat kebijakan zona dan mode diterapkan.",
              "4": "Frame RF mentah tidak boleh memanggil transisi alarm secara langsung atau melewati alur sensor terkelola."
            },
            "summary": "Penerima ke ESPHome atau integrasi, lalu pengenalan, Pengelola Sensor, dan logika alarm."
          },
          "testing": {
            "title": "Daftar periksa pengujian aman",
            "points": {
              "1": "Biarkan alarm tidak siaga dan pastikan penerima melihat perangkat fisik.",
              "2": "Pasangkan satu perangkat dan verifikasi nama, jenis, dan kepemilikan tanda tangannya.",
              "3": "Gunakan aktivitas langsung untuk menguji setiap aktivasi status atau gerakan yang dituju.",
              "4": "Pastikan lalu lintas pendamping/status tidak ditandai mampu memicu.",
              "5": "Tetapkan zona yang benar dan verifikasi penyertaan di mode siaga yang dituju.",
              "6": "Jalankan uji siaga terkendali dengan metode matikan siaga yang berwenang siap digunakan."
            },
            "intro": "Tangkapan radio yang berhasil saja bukan uji alarm ujung ke ujung.",
            "summary": "Verifikasi penerimaan, pengenalan, kebijakan, dan perilaku alarm satu lapisan sekali waktu."
          },
          "diagnostics": {
            "title": "Diagnostik dan peringatan",
            "points": {
              "1": "\"Terbuka/tertutup belum diketahui\" dan tidak ada jangkar pemicu menandakan pembelajaran belum lengkap.",
              "2": "Mode diblokir berarti pengenalan berhasil tetapi kebijakan alarm mencegah pemicu.",
              "3": "Ditekan biasanya menandakan burst duplikat atau lalu lintas pendamping yang tidak memicu.",
              "4": "Perlu tinjauan, anomali, dan bukti kode memerlukan penafsiran manusia yang disengaja.",
              "5": "Unduh diagnostik untuk dukungan, tetapi perlakukan file itu sebagai metadata rumah tangga yang sensitif."
            },
            "summary": "Baca bukti, penekanan, dan penghalang kebijakan tanpa mengekspos sinyal rumah tangga mentah.",
            "intro": "Diagnostik menjelaskan kualitas pengenalan dan mengapa suatu pengamatan menjadi atau tidak menjadi aktivasi."
          },
          "sensorBehavior": {
            "title": "Perilaku dan pembelajaran sensor",
            "points": {
              "1": "Kode utama mengidentifikasi bukti aktivasi yang dipelajari selama pemasangan yang disengaja.",
              "2": "Kode sekunder dapat mewakili baterai, sabotase, supervisi, status, atau lalu lintas pendamping yang tidak dikenal.",
              "3": "Pembelajaran membaik dengan pengamatan dunia nyata yang bersih dan berulang.",
              "4": "Atur ulang pembelajaran hanya jika bukti sudah usang atau perubahan perangkat keras yang disengaja memerlukannya."
            },
            "summary": "Pengamatan berulang memisahkan bukti pemicu dari lalu lintas baterai, sabotase, dan supervisi.",
            "intro": "Banyak sensor RF mengirim beberapa kode terkait; tidak setiap kode yang dimiliki harus mengaktifkan alarm."
          },
          "doorMapping": {
            "title": "Pemetaan pintu terbuka dan tertutup",
            "summary": "Status pintu memerlukan bukti arah yang dapat dipercaya.",
            "points": {
              "1": "Gunakan siklus buka dan tutup yang disengaja selama pemasangan dan hindari menggerakkan perangkat RF lain.",
              "2": "\"Terbuka/tertutup belum diketahui\" berarti RUBISE mengenali sensor, tetapi belum tahu sinyal mana yang berarti terbuka.",
              "3": "Jangan memaksakan pemetaan status secara manual dari satu pengamatan.",
              "4": "Uji kedua transisi di aktivitas langsung sebelum mengandalkan riwayat terbuka/tertutup."
            },
            "intro": "Kontak yang dipasangkan dapat dikenali sebelum RUBISE yakin pengamatan mana yang berarti terbuka atau tertutup."
          },
          "importExport": {
            "title": "Impor, ekspor, dan pemulihan",
            "summary": "Validasi perubahan registri sebelum menerapkannya.",
            "points": {
              "1": "Ekspor sebelum pemeliharaan registri RF yang signifikan.",
              "2": "Validasi impor dan tinjau tanda tangan yang aman, duplikat, dan berkonflik.",
              "3": "Add-safe adalah default yang konservatif; replace-conflicts dan full-replace memerlukan tinjauan yang disengaja.",
              "4": "Impor tidak menggantikan uji fisik terkendali setelah pemulihan."
            },
            "intro": "Ekspor menyimpan konfigurasi sensor terpasang untuk migrasi dan pemulihan; impor dapat berkonflik dengan kepemilikan saat ini."
          },
          "binarySensors": {
            "title": "Sensor biner Home Assistant opsional",
            "points": {
              "1": "Entitas ini mencerminkan status RF terkelola dan bersifat opsional.",
              "2": "Menonaktifkannya tidak menonaktifkan pengenalan RF internal RUBISE.",
              "3": "Jangan masukkan kembali entitas proyeksi ke RUBISE sebagai sumber alarm ganda."
            },
            "intro": "RUBISE dapat membuat entitas binary_sensor HA untuk sensor RF terintegrasi.",
            "summary": "Tampilkan status yang dikenali untuk dasbor dan otomatisasi tanpa membuat jalur alarm kedua."
          },
          "triggerAuthority": {
            "title": "Kepemilikan versus wewenang pemicu",
            "points": {
              "1": "Pemasangan membuktikan bahwa kode-kode milik satu catatan sensor RF.",
              "2": "Kode yang mampu memicu adalah subset yang lebih sempit yang didukung bukti aktivasi.",
              "3": "Kode pendamping yang tidak memicu dapat memperbarui diagnostik tanpa memancarkan aktivasi.",
              "4": "Status aktif sensor, penyertaan zona, mode siaga, bypass, dan status alarm tetap berlaku."
            },
            "summary": "Kode yang dikenali tidak otomatis diizinkan memicu.",
            "intro": "Asosiasi tidak memberikan wewenang pemicu. RUBISE memerlukan bukti pemicu yang dipelajari secara eksplisit dan kebijakan alarm normal."
          },
          "compatibility": {
            "title": "Peristiwa Kompatibilitas Eksternal",
            "summary": "Terbitkan aktivitas RF terintegrasi yang tervalidasi untuk otomatisasi dan integrasi lain.",
            "points": {
              "1": "Aktifkan pemancaran hanya jika otomatisasi atau integrasi tepercaya memerlukan kontrak peristiwa publik.",
              "2": "Nama peristiwa tetap stabil: rf_bridge_burst, rf_bridge_frame, sensor, battery, dan hasil pemasangan.",
              "3": "Setiap peristiwa yang dipancarkan membawa penanda asal terintegrasi dan bidang yang dinormalisasi.",
              "4": "Perlakukan nilai RF dan pengenal sensor sebagai telemetri rumah tangga yang privat."
            },
            "intro": "Peristiwa Kompatibilitas Eksternal adalah peristiwa opsional yang hanya untuk output. RUBISE tidak pernah memperlakukan peristiwa rf_bridge_* yang dipicu secara eksternal sebagai ingress RF."
          },
          "advanced": {
            "title": "Mode lanjutan dan referensi layanan",
            "points": {
              "1": "Gunakan layanan untuk ingest terkendali, pemasangan, ekspor/impor, pengumuman boot, dan pengaturan ulang pembelajaran.",
              "2": "Panggilan layanan tetap memvalidasi payload dan melewati pengelola RF Bridge.",
              "3": "Hindari mengedit tanda tangan secara manual kecuali Anda telah menangkap dan memverifikasi perilaku fisiknya."
            },
            "summary": "Gunakan alat tingkat rendah hanya jika alur kerja terpandu yang normal tidak memadai.",
            "intro": "Mode lanjutan menampilkan kontrol bukti dan pemeliharaan; tidak melonggarkan aturan keselamatan alarm."
          },
          "anomalies": {
            "points": {
              "1": "Kaitkan hanya bukti sabotase, supervisi, atau status yang dipahami dengan baik.",
              "2": "Mengabaikan menyembunyikan anomali yang sudah ditinjau; tidak membuat kode mampu memicu.",
              "3": "Lepaskan kaitan kode saat bukti berikutnya menunjukkan kode itu bukan milik sensor.",
              "4": "Ulangi pengujian terkendali setelah perubahan model apa pun."
            },
            "intro": "Anomali adalah pengamatan yang belum cocok dengan model yang dipelajari secara meyakinkan.",
            "summary": "Klasifikasikan atau abaikan bukti tanpa tidak sengaja mempromosikannya menjadi pemicu alarm.",
            "title": "Tinjauan anomali"
          }
        },
        "backToOverview": "Kembali ke ringkasan",
        "context": {
          "what": {
            "title": "Baru mengenal RF Bridge?",
            "description": "Tinjau arsitektur, pengaturan awal, dan batas keselamatan sebelum memasangkan."
          },
          "openGuide": "Buka panduan terkait",
          "diagnostics": {
            "title": "Ubah peringatan menjadi tindakan yang aman",
            "description": "Gunakan bukti dan tinjauan anomali tanpa mempromosikan kode RF yang tidak pasti."
          },
          "pairing": {
            "title": "Pasangkan dengan urutan uji yang disengaja",
            "description": "Lihat langkah pemasangan khusus sensor, tangkapan yang diharapkan, dan penanganan duplikat."
          },
          "sensorManagement": {
            "title": "Pahami kepemilikan dan wewenang pemicu",
            "description": "Pelajari perbedaan catatan terpasang, sensor terkelola, zona, mode, dan entitas HA opsional."
          },
          "importExport": {
            "title": "Cadangkan tanpa mengimpor konflik yang tidak aman",
            "description": "Tinjau validasi, strategi penggabungan, dan isi ekspor RF."
          },
          "settings": {
            "title": "Konfigurasikan runtime terintegrasi",
            "description": "Aktifkan pemrosesan RF, peristiwa kompatibilitas, entitas Home Assistant, dan retensi pemasangan dari tampilan pengaturan khusus ini."
          }
        },
        "safetyTitle": "Batas keamanan",
        "snapshot": {
          "paired": "Sensor RF yang dipasangkan",
          "runtime": "Runtime terintegrasi",
          "bursts": "Burst diagnostik tersimpan",
          "binarySensors": "Sensor biner HA",
          "externalEvents": "Kompatibilitas peristiwa mandiri",
          "compatEvents": "Pemancaran peristiwa lama"
        },
        "jumpLabel": "Lompat ke bagian bantuan RF Bridge",
        "snapshotTitle": "Snapshot instalasi saat ini",
        "snapshotUnavailable": "Snapshot RF Bridge langsung tidak tersedia",
        "loadFailed": "Tampilan Bantuan tidak dapat dimuat.",
        "snapshotUnavailableHelp": "Panduan tetap tersedia. Metadata runtime tidak dapat dimuat dan tidak ada perilaku RF yang diubah.",
        "snapshotDescription": "Jumlah dan sakelar yang aman bagi privasi dari registri RF Bridge saat ini. Kode RF mentah tidak pernah ditampilkan di sini.",
        "failureIsolation": "Pemasangan, pengenalan, dan operasi alarm RF Bridge tidak terpengaruh. Coba lagi panduan atau lanjutkan memakai tab lain.",
        "description": "Pelajari bagaimana perangkat 433 MHz menjangkau RUBISE, memasangkan sensor dengan aman, menafsirkan diagnostik, dan menguji tanpa melemahkan perlindungan alarm.",
        "safetySummary": "Frame RF mentah tidak boleh melewati pengelola pemasangan dan pengenalan RF Bridge. Pemasangan mengidentifikasi kepemilikan; pemeriksaan Pengelola Sensor, zona, mode, dan alarm yang normal tetap menentukan apakah suatu peristiwa dapat memicu.",
        "title": "Panduan pengaturan dan keselamatan RF Bridge",
        "loading": "Memuat panduan RF Bridge...",
        "eventsOutputOnly": "Peristiwa ini hanya bersifat keluar. RUBISE tidak bereaksi terhadap peristiwa rf_bridge_* yang dipicu oleh sistem lain.",
        "eventField": "Kolom",
        "eventFieldType": "Jenis",
        "eventFieldRequired": "Wajib"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Salah satu kode RF ini sudah dimiliki sensor lain, jadi tidak disimpan. Buka sensor itu, atau pasangkan lagi."
      }
    },
    "esphome": {
      "title": "Pengelola ESPHome",
      "yamlBuilder": "Pembangun YAML",
      "devices": "Perangkat terkelola",
      "managedDevices": "Perangkat ESPHome Terkelola",
      "discoveryResults": "Hasil Penemuan",
      "relay": "Relai",
      "stateChecker": "Pemeriksa Status",
      "alarmPanel": "Panel Alarm",
      "manager": {
        "intro": "Tambahkan perangkat ESPHome yang sudah terhubung ke Home Assistant, tetapkan peran RUBISE Home Alarm-nya, dan periksa layanan khusus peran yang dihasilkan untuknya.",
        "discoveryHint": "Penemuan bersifat opt-in. Perangkat yang terdeteksi tidak pernah dikelola sampai Anda menambahkannya.",
        "discovering": "Menemukan...",
        "discover": "Temukan ESPHome",
        "reloadBridge": "Muat ulang jembatan",
        "addManually": "Tambah manual",
        "noManagedDevices": "Belum ada perangkat ESPHome terkelola. Gunakan penemuan atau tambahkan perangkat secara manual.",
        "discoveryIntro": "Perangkat ESPHome terdeteksi dari registri perangkat/entitas Home Assistant. Penyimpulan peran bersifat konservatif; tinjau atau timpa peran sebelum menyimpan.",
        "noDiscoveryResults": "Tidak ada perangkat ESPHome yang ditemukan. Anda tetap dapat menambahkan perangkat secara manual dengan awalan node/layanan ESPHome-nya.",
        "availableEntities": "Entitas tersedia",
        "alreadyManaged": "Sudah dikelola",
        "addDevice": "Tambah Perangkat ESPHome Terkelola",
        "editDevice": "Edit Perangkat ESPHome Terkelola",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostik",
            "refresh": "Segarkan status",
            "openBuilder": "Buka pembangun firmware",
            "openStage2": "Buka firmware tahap 2",
            "reviewUnprotected": "Tinjau mode tanpa perlindungan"
          },
          "permission": {
            "enabled": "Aktif",
            "disabled": "Nonaktif",
            "unknown": "Belum diverifikasi"
          },
          "registration": {
            "ready": "Terdaftar",
            "unknown": "Belum diverifikasi",
            "pending": "Pendaftaran tertunda"
          },
          "labels": {
            "readinessReason": "Kesiapan",
            "actionRegistration": "Tindakan yang diperlukan",
            "haPermission": "Izin tindakan HA",
            "lastManifest": "Manifes firmware terakhir"
          },
          "stage": "tahap {{stage}}",
          "grow": {
            "ready": "Terinisialisasi",
            "unknown": "Belum diverifikasi",
            "failed": "Inisialisasi gagal"
          },
          "methods": {
            "unknown": "Tidak dilaporkan",
            "enhanced_github": "Tingkat lanjut GitHub",
            "native_two_flash": "Native dua-flash",
            "unprotected_native": "Native tanpa perlindungan",
            "enhanced_local_copy": "Tingkat lanjut salinan lokal"
          },
          "notObserved": "Tidak teramati",
          "readiness": {
            "unknown": "Kesiapan tidak diketahui"
          },
          "refreshing": "Menyegarkan status sidik jari…",
          "statusRefreshed": "Kesiapan sidik jari disegarkan.",
          "title": "Keamanan dan kesiapan sidik jari",
          "openingBuilder": "Membuka definisi firmware tertaut…",
          "statusRefreshFailed": "Kesiapan sidik jari tidak dapat disegarkan.",
          "builderUnavailable": "Tidak ada definisi Pembangun YAML persis yang tertaut ke pembaca ini.",
          "help": "Pengelola ESPHome memiliki firmware dan keamanan modul fisik. Pengelola Kredensial memiliki pengikatan pengguna dan pendaftaran."
        },
        "modern": {
          "notLinked": "Tidak tertaut",
          "relayTransport": {
            "healthy": "Sehat",
            "disconnected": "Terputus",
            "unknown": "Tidak ada probe teramati",
            "transport_unconfirmed": "Transpor belum dikonfirmasi",
            "application_error": "Rute Home Alarm tidak tersedia"
          },
          "groups": {
            "credential_reader": "Pembaca kredensial",
            "relay": "Relai",
            "alarm_panel": "Panel alarm",
            "other": "Perangkat lain",
            "state_checker": "Pemeriksa status"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Tidak tersedia",
            "waiting": "Menunggu"
          },
          "actions": {
            "details": "Detail",
            "copy": "Salin",
            "testReader": "Uji pembaca",
            "more": "Tindakan lainnya",
            "toggle": "Aktifkan atau nonaktifkan {{name}}"
          },
          "sections": {
            "removed": "Perangkat yang dihapus",
            "suppressed": "Penemuan yang ditekan"
          },
          "discovery": {
            "reachable": "Dapat dijangkau",
            "unknownRole": "Peran tidak diketahui",
            "prefixConflict": "Konflik awalan",
            "noLiveEntities": "Tidak ada entitas langsung",
            "addressConflict": "Konflik alamat HA",
            "resolveFirst": "Selesaikan di HA dulu",
            "cleanupCandidate": "Kandidat pembersihan HA",
            "identityChanged": "Identitas node berubah",
            "conflictHelp": "RUBISE tidak akan menautkannya kembali secara otomatis. Selesaikan entri ESPHome yang berkonflik di Home Assistant terlebih dahulu."
          },
          "drawer": {
            "overview": "Ringkasan",
            "diagnostics": "Diagnostik",
            "entities": "Entitas",
            "services": "Layanan",
            "navigation": "Detail perangkat"
          },
          "labels": {
            "role": "Peran",
            "state": "Status",
            "origin": "Asal",
            "availability": "Ketersediaan",
            "entities": "Entitas",
            "services": "Layanan",
            "node": "Node ESPHome",
            "lastEvent": "Peristiwa terakhir",
            "lastProbe": "Probe terakhir",
            "haDevice": "Perangkat Home Assistant",
            "capabilities": "Kemampuan",
            "profile": "Profil peran",
            "probeResult": "Hasil probe",
            "readerChannel": "Saluran pembaca",
            "relayTransport": "Transpor relai",
            "credentialClass": "Kelas kredensial",
            "inputs": "Input kredensial",
            "lastActivity": "Aktivitas aman terakhir",
            "lastProbeSuccess": "Probe berhasil terakhir",
            "bootAnnouncement": "Pengumuman boot",
            "transport": "Transpor API asli",
            "synchronization": "Sinkronisasi status",
            "pendingReboot": "Alasan reboot tertunda",
            "recoveryLevel": "Tingkat backoff pemulihan"
          },
          "manual": "Manual",
          "deviceCountOne": "1 perangkat",
          "deviceCount": "{{count}} perangkat",
          "unknownNode": "Node tidak dikenal",
          "outgoingServices": "Home Assistant ke ESPHome",
          "navigation": "Tampilan Pengelola ESPHome",
          "incomingServices": "ESPHome ke Home Alarm",
          "health": {
            "online": "Terhubung ke Home Assistant.",
            "fingerprintReady": "Pembaca sidik jari siap.",
            "disabled": "Perangkat dinonaktifkan di RUBISE.",
            "waiting": "Menunggu status entitas tertaut.",
            "fingerprintAction": "Keamanan sidik jari perlu perhatian.",
            "firmwareAction": "Firmware sidik jari perlu perhatian.",
            "unavailable": "Tidak ada entitas tertaut yang tersedia saat ini."
          },
          "subtitle": "{{count}} perangkat terkelola",
          "copied": "Disalin ke papan klip.",
          "sectionHelp": {
            "removed": "Dikecualikan dari penemuan.",
            "discovered": "Kandidat ditemukan di Home Assistant.",
            "suppressed": "Penemuan ulang otomatis diblokir."
          },
          "entitySummary": "{{count}} entitas Home Assistant tertaut",
          "notObserved": "Tidak teramati sejak restart",
          "noEntities": "Tidak ada entitas Home Assistant yang tertaut.",
          "serviceCount": "{{incoming}} masuk · {{outgoing}} keluar",
          "copyFailed": "Tidak dapat menyalin ke papan klip.",
          "noOutgoingServices": "Tidak ada layanan keluar untuk peran ini.",
          "noIncomingServices": "Tidak ada layanan masuk untuk peran ini.",
          "noFingerprint": "Pembaca ini tidak mengiklankan kemampuan sidik jari.",
          "noReaderDiagnostics": "Tidak ada diagnostik khusus pembaca untuk peran perangkat ini.",
          "bootAnnouncement": {
            "pending": "Tertunda",
            "received": "Diterima"
          },
          "synchronization": {
            "pending": "Tertunda",
            "ready": "Siap",
            "unavailable": "Tidak tersedia",
            "unknown": "Tidak teramati"
          },
          "transportHealthySyncUnavailable": "Transpor sehat, sinkronisasi status tidak tersedia.",
          "form": {
            "role": "Peran",
            "chooseRole": "Pilih peran",
            "deviceLabel": "Label perangkat",
            "haDeviceId": "ID perangkat HA",
            "noBuilderLink": "Tanpa tautan pembangun",
            "bridgeBehavior": "Perilaku jembatan",
            "credentialReader": "Pembaca Kredensial",
            "entityIds": "ID entitas tertaut",
            "suggestedRole": "Peran yang disarankan: {{role}}.",
            "node": "Node ESPHome / awalan layanan",
            "builderModule": "Modul pembangun YAML tertaut",
            "deviceLabelHelp": "Nama ramah yang ditampilkan hanya di Home Alarm.",
            "roleRequired": "Pilih peran perangkat terkelola sebelum menyimpan.",
            "nodeHelp": "Dipakai untuk membangun nama layanan seperti node_alarm_state_update.",
            "roleHelp": "Mengatur profil layanan masuk dan keluar yang dihasilkan.",
            "haDeviceIdHelp": "ID perangkat registri opsional. Penemuan mengisinya secara otomatis jika tersedia.",
            "entityIdsHelp": "Entitas opsional yang dipisahkan koma untuk konteks dan penyimpulan kemampuan di masa depan.",
            "builderModuleHelp": "Hubungan opsional saja. YAML pembangun dan pengelolaan perangkat langsung tetap independen.",
            "bridgeBehaviorHelp": "Layanan siaga dan matikan siaga ESPHome yang masuk memakai jalur alarm Home Assistant normal dengan kode atau PIN yang diberikan. Layanan ini tidak pernah melewati pemeriksaan PIN atau penguncian."
          },
          "purge": {
            "title": "Hapus permanen {{name}}",
            "resetSecurity": "Atur ulang keamanan modul",
            "keepSecurityHelp": "Tanpa pengaturan ulang ini, modul tetap terkunci. RUBISE menyimpan kata sandinya agar modul dapat ditambahkan lagi.",
            "deleteSlot": "Hapus satu slot templat",
            "deleteAll": "Hapus semua templat sidik jari",
            "warning": "Hapus permanen konfigurasi ESPHome ini. Kredensial sidik jari untuk inkarnasi ini dicabut segera. Pembersihan perangkat keras berjalan sekarang jika memungkinkan dan tetap tertunda untuk perangkat pensiunan yang tepat saat offline."
          },
          "confirm": {
            "restore": "Pulihkan {{name}}?",
            "rediscovery": "Izinkan penemuan ulang {{name}}?",
            "remove": "Hapus {{name}} dari Pengelola ESPHome? Layanan RUBISE dan wewenang kredensial turunannya akan dicabut, tetapi riwayat dipertahankan dan perangkat dapat dipulihkan dalam keadaan nonaktif."
          },
          "feedback": {
            "reloaded": "Jembatan ESPHome dimuat ulang.",
            "purged": "Perangkat ESPHome terkelola dihapus permanen.",
            "enabled": "Perangkat diaktifkan dan jembatan dimuat ulang.",
            "disabled": "Perangkat dinonaktifkan dan jembatan dimuat ulang.",
            "rediscoveryAllowed": "Penemuan ulang otomatis diizinkan lagi.",
            "saved": "Perangkat ESPHome terkelola disimpan dan jembatan dimuat ulang.",
            "discoveryFound": "Penemuan menemukan {{count}} kandidat perangkat ESPHome.",
            "excluded": "Perangkat ESPHome terkelola dikecualikan dan jembatan dimuat ulang.",
            "restored": "Perangkat ESPHome terkelola dipulihkan dalam keadaan nonaktif.",
            "operationFailed": "Operasi Pengelola ESPHome tidak selesai. Segarkan status perangkat sebelum mencoba lagi.",
            "partialFailure": "Konfigurasi tersimpan, tetapi operasi lanjutan masih tertunda atau gagal. Tinjau status perangkat dan coba lagi."
          },
          "deviceCount_one": "{{count}} perangkat",
          "subtitle_one": "{{count}} perangkat terkelola"
        },
        "relay": {
          "labels": {
            "actionPermission": "Izin tindakan HA",
            "expectedFirmware": "Firmware yang diharapkan",
            "observedFirmware": "Firmware yang teramati",
            "connection": "Koneksi yang ditentukan",
            "connectionEvidence": "Bukti koneksi",
            "lastIngressResult": "Hasil ingress terakhir",
            "actionRegistered": "Tindakan RF terdaftar",
            "lastIngress": "Ingress RF diterima terakhir",
            "ingressCounts": "Ingress diterima / disetujui / ditolak"
          },
          "actions": {
            "regenerateV3": "Buat firmware baru",
            "openBuilder": "Buka pembangun firmware relai"
          },
          "health": {
            "applicationError": "Perjalanan bolak-balik API Asli berfungsi, tetapi rute RF terintegrasi tidak tersedia.",
            "firmwareUpdateRequired": "Firmware perangkat ini terlalu lama untuk versi RUBISE ini, jadi tidak ada yang dikirimnya sampai."
          }
        }
      },
      "help": {
        "title": "Bantuan",
        "optional": "Opsional",
        "sensitive": "Sensitif",
        "roles": {
          "alarm_panel": {
            "title": "Panel Alarm",
            "description": "Perangkat keypad/layar yang menerima pembaruan status dan kebijakan langsung dan meminta maksud siaga, matikan siaga, kredensial, pemasangan, dan darurat melalui alur keamanan normal RUBISE."
          },
          "title": "Peran terkelola",
          "state_checker": {
            "title": "Pemeriksa Status",
            "description": "Perangkat status layar atau LED yang menerima pembaruan status alarm, pemicu, sensor, pemasangan, dan SOS. Home Assistant tetap menjadi acuan."
          },
          "relay": {
            "title": "Jembatan penerima RF",
            "description": "Menerima aktivitas sensor RF mentah atau yang dinormalisasi dan meneruskannya ke RUBISE. Peran ini bukan pengendali sirene fisik, strobo, atau relai output generik."
          }
        },
        "copyExample": "Salin contoh",
        "builder": {
          "title": "Pembangun YAML",
          "description": "Pembangun YAML membuat konfigurasi awal yang didukung dan kontrak layanan untuk board, layar, dan peran RUBISE yang dipilih.",
          "limit": "Ini bukan Dasbor ESPHome, kompilator, atau flasher. Validasi YAML yang dihasilkan di instalasi ESPHome Anda, simpan rahasia di rahasia ESPHome, kompilasi, dan uji perangkat keras sebenarnya sebelum mengandalkannya.",
          "supportedRoles": "Peran yang didukung",
          "supportedBoards": "Preset board yang didukung",
          "generatorVersion": "Versi kontrak generator",
          "guideline": "Perlakukan YAML yang dihasilkan sebagai contoh kerja, bukan satu-satunya desain yang didukung. Nilai Pengelola ESPHome ada pada protokolnya: layanan berbasis peran melalui API asli, penemuan berdasarkan tanda tangan layanan, sinkronisasi status dan kebijakan, pemeriksaan koneksi, dan keamanan perintah RUBISE. YAML yang diadaptasi atau ditulis tangan yang menerapkan layanan yang sama didukung dengan cara yang sama."
        },
        "copySuccess": "Contoh disalin.",
        "direction": {
          "deviceToRubise": "Perangkat ke RUBISE",
          "rubiseToDevice": "RUBISE ke perangkat"
        },
        "manager": {
          "title": "Perangkat Terkelola",
          "description": "Perangkat Terkelola menghubungkan node ESPHome yang sudah terdaftar di Home Assistant ke peran RUBISE. Peran mengatur layanan lingkup-node mana yang didaftarkan dan dipanggil RUBISE.",
          "discovery": "Penemuan hanya mengusulkan kandidat. Tinjau awalan node dan peran sebelum menambahkan perangkat; penyimpulan peran sengaja konservatif. Muat ulang jembatan setelah mengubah layanan YAML kustom."
        },
        "troubleshooting": {
          "title": "Pemecahan masalah",
          "item2": "Tidak ada pembaruan status: kirim status_ping, pastikan perangkat aktif dan online, lalu periksa log ESPHome dan Home Assistant.",
          "item3": "Perintah ditolak: baca command_result; periksa status alarm, ketersediaan mode, kebijakan PIN, izin, dan penguncian.",
          "item1": "Layanan hilang: verifikasi awalan node, peran, layanan API yang dihasilkan, pemuatan ulang jembatan, dan izin tindakan Home Assistant.",
          "item4": "Aktivitas RF diabaikan: pastikan peran penerima RF dan kirim frame mentah yang valid atau peristiwa sensor ternormalisasi yang lengkap.",
          "item7": "Contoh Bantuan sudah usang: gunakan daftar layanan runtime persis yang ditampilkan di sini dan laporkan versi skema dengan diagnostik aman.",
          "item6": "YAML yang dihasilkan tidak lagi valid: bandingkan perubahan rilis ESPHome dan buat ulang, lalu jalankan validasi dan kompilasi ESPHome lagi.",
          "item5": "Layar atau keypad berperilaku salah: bandingkan board, layar, rotasi, dimensi, pin, dan pengaturan matriks sentuh/tombol yang dihasilkan dengan perangkat keras sebenarnya."
        },
        "openBuilder": "Buka Pembangun YAML",
        "availableRoles": "Tersedia untuk peran",
        "limitations": {
          "title": "Keterbatasan saat ini",
          "item1": "Pengelola ESPHome tidak mengompilasi, mem-flash, memperbarui, atau memulihkan firmware ESPHome.",
          "item3": "Peran penerima RF tidak menyediakan kontrak relai output alarm fisik generik.",
          "item2": "Penemuan peran dan penyimpulan perangkat keras adalah saran, bukan bukti pengkabelan atau kemampuan.",
          "item4": "YAML kustom dan komponen pihak ketiga tetap menjadi tanggung jawab administrator dan dapat berubah antar rilis ESPHome.",
          "item5": "Penerimaan layanan memastikan RUBISE memproses permintaan; ini tidak membuktikan layar, buzzer, pembaca, atau relai fisik bertindak dengan benar.",
          "item6": "fingerprint_delete_all mungkin dideklarasikan oleh YAML Panel Alarm yang dihasilkan sebagai kait kompatibilitas lokal, tetapi RUBISE saat ini tidak memanggilnya melalui kontrak runtime terkelola."
        },
        "testing": {
          "title": "Alur pengujian aman",
          "step1": "Siapkan jalur pemulihan yang berfungsi dan cadangkan YAML yang sudah dipasang.",
          "step4": "Gunakan status_ping dan periksa status yang dikembalikan sebelum menguji kontrol.",
          "step2": "Validasi dan kompilasi sebelum flashing; peringatan bukan bukti perangkat keras.",
          "step3": "Pastikan Wi-Fi, API asli, enkripsi, OTA, dan sinkronisasi waktu.",
          "step5": "Uji satu tindakan berwenang sekali waktu saat alarm tidak siaga dan tidak ada insiden aktif.",
          "step6": "Verifikasi command_result, Riwayat, perilaku penguncian PIN, perilaku sambung ulang, dan input fisik pada perangkat sebenarnya."
        },
        "setup": {
          "title": "Tutorial pengaturan lengkap",
          "step1": "Pasang ESPHome dan tambahkan integrasi ESPHome ke Home Assistant.",
          "step4": "Validasi dan kompilasi YAML di instalasi ESPHome Anda sebelum mem-flash perangkat.",
          "step2": "Buat modul Pembangun YAML, pilih peran dan perangkat keras yang didukung, lalu hasilkan YAML.",
          "step3": "Tinjau substitusi, pin, pengkabelan layar, enkripsi API, autentikasi OTA, dan rahasia Wi-Fi.",
          "step7": "Muat ulang jembatan ESPHome dan pastikan layanan lingkup-node yang diharapkan ada di Alat Pengembang Home Assistant.",
          "step5": "Tambahkan perangkat ke Home Assistant dan aktifkan Izinkan perangkat melakukan tindakan Home Assistant saat memanggil layanan RUBISE.",
          "step6": "Buka Perangkat Terkelola, temukan atau tambahkan node, verifikasi awalan layanannya, dan tetapkan peran yang sesuai.",
          "step8": "Uji sinkronisasi status lebih dulu, lalu uji perintah dengan alarm tidak siaga dan kredensial berwenang yang normal."
        },
        "serviceReference": {
          "title": "Referensi layanan lengkap",
          "description": "Layanan dibatasi pada node ESPHome. Ganti <NODE> dengan awalan layanan yang dikonfigurasi. Layanan perangkat-ke-RUBISE didaftarkan oleh RUBISE; layanan RUBISE-ke-perangkat harus dideklarasikan oleh YAML perangkat."
        },
        "pinPolicies": "Kebijakan PIN platform eksternal",
        "copyError": "Contoh tidak dapat disalin.",
        "custom": {
          "title": "Mengubah YAML yang dihasilkan atau kustom",
          "warning": "Buat ulang ke file terpisah dan bandingkan perubahan sebelum mengganti YAML yang sudah dipasang. Validasi dan kompilasi ulang setelah setiap perubahan versi ESPHome, board, framework, pin, komponen, atau skema layanan.",
          "description": "Anda dianjurkan menyesuaikan YAML yang dihasilkan, atau menulis sendiri, untuk board, layar, keypad, tata letak, atau sensor tambahan lain. Jaga awalan node, kunci layanan, nama bidang, dan jenis bidang tetap selaras dengan referensi runtime ini: itulah yang diandalkan RUBISE. Pertahankan atau terapkan ulang logika pemulihan dan perlindungan sidik jari yang dihasilkan saat Anda menulis ulang."
        },
        "noFields": "Layanan ini tidak memiliki bidang payload.",
        "sync": {
          "title": "Sinkronisasi status, kebijakan, dan hasil",
          "authority": "Permintaan siaga dan matikan siaga masuk ke jalur perintah RUBISE normal. Izin PIN, penguncian, ketersediaan mode, aturan status terpicu, dan pengaman status siaga global ditegakkan sebelum perangkat menerima hasil perintah.",
          "description": "Ping status perangkat meminta RUBISE mengembalikan status alarm saat ini dan, untuk Panel Alarm, kebijakan perintah/PIN saat ini. Pembaruan Pemeriksa Status dan Panel Alarm membawa snapshot backend alih-alih membuat mesin status alarm kedua."
        },
        "contract": {
          "device_policy_sync": "Mengirim persyaratan PIN saat ini dan kebijakan platform eksternal ke Panel Alarm.",
          "state_sync": "Meminta snapshot status backend langsung; Panel Alarm juga menerima sinkronisasi kebijakan perintah.",
          "intent_pipeline": "Mengarahkan maksud keypad, kredensial, pemasangan, SOS, atau paksaan ke alur kerja RUBISE yang sesuai.",
          "sensor_pipeline": "Mengarahkan frame RF mentah yang valid atau aktivitas sensor ternormalisasi melalui alur sensor RUBISE yang sesuai.",
          "device_feedback": "Mengembalikan hasil perintah backend agar perangkat dapat menampilkan umpan balik diterima, ditolak, terkunci, atau kesalahan.",
          "event_or_state_update": "Mengirim peristiwa atau snapshot status yang otoritatif dari backend ke perangkat. Kegagalan pengiriman tidak mengubah status alarm.",
          "pairing_event": "Menerbitkan sinyal pemasangan untuk alur pemasangan RUBISE yang dikonfigurasi; tidak langsung membuat sensor alarm.",
          "command_result": "Menjalankan alur perintah alarm RUBISE normal dan mengembalikan hasil perintah terstruktur ke perangkat terkelola asal jika didukung."
        },
        "unavailable": "Bantuan ESPHome sementara tidak tersedia. Perangkat Terkelola dan Pembangun YAML tetap tersedia.",
        "nativeApiNotice": "Modul ESPHome RUBISE memakai API ESPHome asli Home Assistant. MQTT tidak diperlukan untuk kontrak layanan terkelola ini.",
        "description": "Siapkan perangkat ESPHome untuk RUBISE, pahami setiap peran terkelola, dan gunakan referensi layanan API asli yang lengkap.",
        "acceptedValues": "Nilai yang diterima",
        "required": "Wajib",
        "filterRole": "Filter layanan menurut peran",
        "filterDirection": "Filter layanan menurut arah"
      },
      "gpioPlanner": {
        "resolve": "Selesaikan konflik / Terapkan ulang rekomendasi",
        "planning": "Merencanakan…",
        "applied": "Rencana GPIO tanpa konflik diterapkan.",
        "insufficient": "Modul yang dipilih memerlukan lebih banyak GPIO; tinjau penetapan yang dilaporkan.",
        "capacity": "Tidak ada GPIO aman tersisa untuk {roles}. Nonaktifkan modul, kurangi ukuran keypad, atau konfigurasikan board yang lebih besar di bawah.",
        "risky": "Pin berisiko: {details}.",
        "unverified": "Pin board belum diverifikasi: {details}.",
        "extendedTitle": "Saya memakai board dengan GPIO tambahan",
        "extendedHelp": "Mengizinkan entri GPIO0–GPIO99 manual di luar profil ESP32 klasik yang dipilih. Ini tidak mengizinkan pengkabelan non-bus ganda atau penetapan yang diketahui tidak valid secara listrik.",
        "auto": "Dipilih otomatis",
        "custom": "Penetapan kustom",
        "shared": "{source}; jalur bus {bus} bersama.",
        "displayEnable": "Aktifkan layar",
        "displayHelp": "Nonaktifkan ini untuk panel yang hanya tombol, hanya kredensial, atau tanpa layar.",
        "ledEnable": "Aktifkan LED status",
        "ledHelp": "Nonaktifkan ini jika panel tidak memiliki indikator status diskret atau RGB.",
        "addButton": "Tambah tombol fisik",
        "buttonLimit": "Hingga delapan tombol. Setiap tahan yang selesai menjalankan tepat satu tindakan durasi saat dilepas.",
        "press": "Tekan (kurang dari 3 detik)",
        "hold3": "Tahan 3–5 detik",
        "hold5": "Tahan 5–10 detik",
        "hold10": "Tahan 10 detik atau lebih",
        "moveUp": "Pindahkan tombol ke atas",
        "moveDown": "Pindahkan tombol ke bawah",
        "removeButton": "Hapus tombol"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Clock SPI RC522 wajib.",
          "mosiHelp": "Output pengendali ke pembaca.",
          "misoHelp": "Output pembaca ke pengendali.",
          "resetHelp": "Opsional. IRQ biasanya dibiarkan tidak terhubung.",
          "csHelp": "Pin RC522 yang bertanda SDA adalah chip select SPI, bukan SDA I²C.",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "Bus SPI RC522",
          "useBoardDefaults": "Gunakan pin SPI yang disarankan untuk board ini",
          "custom": "Mode SPI kustom: Clock, MOSI, dan MISO semuanya harus dipilih.",
          "resolved": "Ditentukan dari board yang dipilih: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Board kustom ini tidak memiliki default SPI yang diketahui. Matikan default board dan pilih ketiga pin SPI."
        },
        "enable": "Aktifkan pembaca RFID/NFC RC522",
        "powerWarning": "Daya RC522 hanya dari 3,3 V. Menyambungkannya ke 5 V dapat merusak pembaca.",
        "description": "RC522 memerlukan bus SPI lengkap. Clock, MOSI, dan MISO berasal dari profil board yang dipilih secara default."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Tersalin",
          "copyYaml": "Salin YAML",
          "copyKey": "Salin kunci",
          "download": "Unduh",
          "title": "YAML yang dihasilkan",
          "downloadStageOne": "Unduh Tahap 1",
          "downloadStageTwo": "Unduh Tahap 2",
          "copyStageOne": "Salin YAML Tahap 1",
          "copyStageTwo": "Salin YAML Tahap 2",
          "stageOneTitle": "Tahap 1: rotasi kata sandi modul",
          "savedApiKey": "Kunci enkripsi API tersimpan untuk YAML ini",
          "stageTwoTitle": "Tahap 2: sambung kembali dengan kata sandi baru",
          "stageTwoLocked": "Konfirmasi Tahap 1 selesai untuk menampilkan dan mengaktifkan Tahap 2.",
          "stageOneAck": "Saya berhasil mem-flash Tahap 1 dan menyimpan kata sandi yang dihasilkan.",
          "savedApiKeyHelp": "Kunci ini disimpan bersama modul pembangun ini dan dipakai ulang saat YAML ini dibuat ulang.",
          "stageTwoHelp": "Flash file ini kedua. File ini memakai kata sandi yang sama yang dihasilkan dan tidak mencoba rotasi lagi.",
          "stageOneHelp": "Flash file ini lebih dulu. File ini tersambung dengan kata sandi saat ini atau bawaan pabrik dan menulis kata sandi baru yang dihasilkan."
        },
        "localTo": "ke",
        "consider": "Pertimbangkan:",
        "meta": {
          "noManualFiles": "Tanpa file manual",
          "oneFlash": "1 kali flash firmware",
          "passwordBinding": "Pengikatan kata sandi",
          "twoFlashes": "2 kali flash firmware",
          "stockEsphome": "Komponen ESPHome bawaan",
          "manualCopy": "Salinan komponen manual",
          "offlineCompile": "Offline setelah salinan lokal",
          "noModuleIdentity": "Tanpa pemeriksaan identitas modul",
          "firstCompileInternet": "Internet untuk kompilasi pertama",
          "enhanced": "Pengikatan kata sandi dan alamat"
        },
        "default": "Default yang disarankan",
        "title": "Keamanan modul sidik jari",
        "methods": {
          "native": {
            "title": "Perlindungan dua-flash ESPHome asli",
            "risk": "Kedua flash diperlukan. Kehilangan kata sandi yang dihasilkan atau melewati Tahap 2 dapat membuat modul tidak dapat diakses.",
            "body": "Memakai ESPHome bawaan. Tahap 1 mengubah kata sandi modul; Tahap 2 tersambung kembali dengan kata sandi yang sama dan menghapus instruksi perubahan kata sandi."
          },
          "unprotected": {
            "title": "Mode kompatibilitas asli tanpa perlindungan",
            "body": "Memakai operasi sidik jari berbasis slot bawaan dengan satu flash dan tanpa komponen eksternal.",
            "risk": "Keberhasilan komunikasi tidak mengidentifikasi modul fisik aslinya. Pengganti yang kompatibel dengan slot terdaftar yang cocok mungkin diterima."
          },
          "github": {
            "title": "Perlindungan tingkat lanjut dari rilis GitHub yang dipatok",
            "risk": "Kompilasi pertama memerlukan akses ke GitHub. Rilis dipatok dan hanya berubah saat Anda dengan sengaja memilih versi yang lebih baru.",
            "body": "Tempel satu YAML dan flash sekali. ESPHome mengunduh komponen sidik jari mandiri RUBISE dari rilis yang tidak dapat diubah. Setelah terhubung, RUBISE menyediakan dan memverifikasi kata sandi dan alamat modul acak."
          },
          "local": {
            "title": "Perlindungan tingkat lanjut dari salinan komponen lokal",
            "risk": "Anda harus menjaga salinan lokal tetap lengkap dan memperbaruinya secara manual saat memilih protokol komponen yang lebih baru.",
            "body": "Memakai komponen tingkat lanjut yang sama tanpa ketergantungan kompilasi online setelah Anda menyalin kelima file komponen secara manual ke folder components ESPHome."
          }
        },
        "localFiles": "Tujuan harus berisi persis:",
        "localIntro": "Salin rilis khusus komponen, atau salin",
        "nativeWarning": "Selesaikan Tahap 1 sebelum Tahap 2. Kedua file yang dihasilkan memakai satu kata sandi yang sama. Simpan dengan aman; RUBISE tidak pernah mencetaknya di diagnostik."
      },
      "builder": {
        "addModule": "Tambah modul/perangkat",
        "addModuleHeading": "Tambah Modul ESPHome",
        "cancel": "Batal",
        "close": "Tutup",
        "configureRc522": "Konfigurasikan RC522",
        "copied": "Tersalin!",
        "copySecrets": "Salin secrets.yaml",
        "currentGenerator": "Generator saat ini",
        "definitionValid": "Definisi valid",
        "definitionValidWarnings": "Definisi valid dengan peringatan",
        "delete": "Hapus",
        "deleteConfirm": "Hapus {{name}}?",
        "downloadSecrets": "Unduh secrets.yaml",
        "duplicate": "Duplikat",
        "edit": "Edit",
        "editModule": "Edit Modul ESPHome",
        "empty": "Belum ada modul perangkat keras. Tambahkan modul Relai, Pemeriksa Status, Panel Alarm, atau Pembaca Kredensial untuk menghasilkan YAML ESPHome pertama.",
        "expandedHint": "Tampilan diperluas dari pratinjau pengkabelan saat ini.",
        "generate": "Hasilkan",
        "generatedSecrets": "secrets.yaml yang dihasilkan",
        "generatedSecretsHelp": "File ini berisi nilai polos untuk nama rahasia yang dirujuk YAML utama. Tempatkan entri ini di secrets.yaml ESPHome, atau gabungkan ke file yang sudah ada.",
        "intro": "Bangun YAML perangkat keras Home Alarm dari definisi modul yang tersimpan. Pembuatan Relai, Pemeriksa Status, Panel Alarm, dan Pembaca Kredensial berbagi alur pembangun ini.",
        "moduleDeleted": "Modul dihapus.",
        "moduleLabel": "Label modul",
        "moduleLabelHelp": "Nama pembangun tersimpan yang ditampilkan di panel ini; juga menjadi dasar nama ramah, slug, dan default nama rahasia.",
        "moduleType": "Jenis modul",
        "moduleTypeHelp": "Pilih peran perangkat keras. Relai, Pemeriksa Status, Panel Alarm, dan Pembaca Kredensial memakai alur pembangun yang sama, tetapi hanya menampilkan kontrol yang sesuai.",
        "needsConfiguration": "Perlu konfigurasi",
        "noYamlUntilValid": "Tidak ada YAML yang ditampilkan sampai validasi lolos. Kompilasi ESPHome tetap terjadi di luar Home Assistant.",
        "notValidated": "Belum divalidasi",
        "save": "Simpan",
        "saving": "Menyimpan…",
        "scaffold": "Perancah",
        "scaffoldOnly": "Pembuatan YAML hanya perancah untuk jenis ini di v1.",
        "toolbarHint": "Pembangun ini memvalidasi konfigurasi dan struktur yang dihasilkan, tetapi tidak mengompilasi ESPHome di dalam Home Assistant.",
        "validate": "Validasi",
        "validationBlocked": "Validasi definisi memblokir pembuatan.",
        "validationPassed": "Validasi definisi lolos. Validasi dan kompilasi ESPHome CLI adalah pemeriksaan terpisah.",
        "validationWarnings": "Validasi definisi lolos dengan peringatan. Validasi dan kompilasi ESPHome CLI adalah pemeriksaan terpisah.",
        "wiringPreview": "Pratinjau pengkabelan",
        "zoomTip": "Tips: zoom browser atau zoom cubit berfungsi baik di sini untuk memeriksa detail perutean yang rapat.",
        "guidelineTitle": "YAML yang dihasilkan adalah titik awal",
        "guidelineNotice": "YAML bekerja seperti yang dihasilkan, tetapi perlakukan sebagai pedoman dan sesuaikan dengan perangkat keras dan kebutuhan Anda sendiri. Nilai sebenarnya ada pada protokol Pengelola ESPHome: ia menemukan perangkat ESPHome apa pun yang mempertahankan awalan node serta nama layanan dan bidang perannya, menjaganya tersinkron dengan alarm, memeriksa koneksinya, dan meneruskan perintahnya melalui pemeriksaan keamanan normal RUBISE. Bantuan mencantumkan setiap layanan."
      },
      "ui": {
        "actionButtons": "Tombol aksi",
        "activeBuzzer": "Buzzer aktif",
        "activeBuzzerSounder": "Buzzer aktif / sinyal suara",
        "advanced": "Lanjutan",
        "advancedPathBoardsNotListed": "Jalur lanjutan untuk papan yang tidak tercantum di atas. Masukkan ID papan ESPHome yang tepat.",
        "alarmPanelWiringGuide": "Panduan pengkabelan panel alarm",
        "alarmPanelWiringPreview": "Pratinjau pengkabelan panel alarm",
        "allListedLevelsEmittedExactly": "Semua tingkat yang tercantum ditulis persis seperti yang dipilih. NONE mematikan log firmware; DEBUG, VERBOSE, dan VERY_VERBOSE juga menyalakan pencatatan serial UART pada 115200 baud.",
        "allowedControlledBenchSetupBut": "Diizinkan untuk pengujian terkontrol, tetapi sangat tidak disarankan karena siapa pun dalam jangkauan dapat terhubung ke titik akses cadangan selama aktif.",
        "allowedControlledBenchSetupBut2": "Diizinkan untuk pengujian terkontrol, tetapi sangat tidak disarankan.",
        "alwaysRequirePinLocally": "Selalu minta PIN secara lokal",
        "anyInputCapableGpioChoose": "GPIO apa pun yang mampu input sesuai pilihan Anda. Hubungkan pin ESP32 ini ke kontak TX modul sidik jari.",
        "anyOutputCapableGpioChoose": "GPIO apa pun yang mampu output sesuai pilihan Anda. Hubungkan pin ESP32 ini ke kontak RX modul sidik jari.",
        "apiEncryptionKeyCopied": "Kunci enkripsi API disalin.",
        "apiEncryptionKeyGeneratedSave": "Kunci enkripsi API dibuat. Simpan modul agar kunci tetap ada di YAML ini.",
        "apiEncryptionKeyValue": "Nilai kunci enkripsi API",
        "apiSecretName": "Nama rahasia API",
        "arduinoDefaultAlarmPanelCredential": "Arduino adalah bawaan untuk build panel alarm, pembaca kredensial, dan pemeriksaan kesehatan, tetapi Anda dapat mengubahnya jika perlu mencoba framework lain.",
        "armingRepeatInterval": "Interval pengulangan saat menyiagakan",
        "assignManagedSensor": "tetapkan sensor terkelola",
        "backendStillValidatesEveryCommand": "Backend tetap memvalidasi setiap perintah; pilihan ini hanya menentukan kapan panel fisik meminta konfirmasi secara lokal.",
        "backlightGpio": "GPIO lampu latar",
        "base64Hint": "ESPHome mengharapkan nilai base64 yang dibuat dari 32 byte acak.",
        "beepDuringArmingCountdown": "Bunyi bip selama hitung mundur siaga",
        "beepDuringTrigger": "Bunyi bip saat alarm terpicu",
        "beepSensorEvents": "Bunyi bip saat peristiwa sensor",
        "beepStateChanges": "Bunyi bip saat perubahan status",
        "bindEachLed": "Tetapkan setiap keluaran LED ke satu sensor RUBISE terkelola. Ini menggantikan penamaan tetap sebelumnya {{first}}, {{second}}, dan seterusnya.",
        "blueLed": "LED biru",
        "boardIdHint": "Pilih ID papan ESPHome terpisah dari framework. Relai memakai ESP-IDF secara bawaan; panel alarm, pembaca kredensial, dan pemeriksaan kesehatan memakai Arduino.",
        "boardPreset": "Preset papan",
        "boardSpiDefaults": "Gunakan nilai SPI bawaan papan",
        "builderGeneratesEsphomeMatrixKeypad": "Generator membangun matrix_keypad ESPHome dan key_collector. Jika menekan 2 menghasilkan 4, atau A menghasilkan *, baris dan kolom tertukar.",
        "buzzerBeepDuration": "Durasi bip buzzer",
        "buzzerSignalGpio": "GPIO sinyal buzzer",
        "buzzerVoltage": "Tegangan buzzer",
        "chooseHomeAlarmManagedSensor": "Pilih sensor RUBISE terkelola yang harus menyalakan LED ini.",
        "clearGpios": "Hapus GPIO",
        "clockFormat": "Format jam",
        "colorTag": "Label warna",
        "columnsFirst": "kolom dulu",
        "columnsFirst2": "Kolom dulu",
        "commandFeedbackWakeDuration": "Waktu siaga setelah perintah",
        "commonAnodeShownFourthLed": "Anoda bersama hanya ditampilkan sebagai pin keempat LED. Pengkabelan daya dan jalur bersama sengaja tidak digambar.",
        "commonCathodeShownFourthLed": "Katoda bersama hanya ditampilkan sebagai pin keempat LED. Pengkabelan ground dan jalur bersama sengaja tidak digambar.",
        "compactDashboardLayoutEnabledLarger": "Untuk grup sensor yang lebih besar, tata letak panel ringkas aktif.",
        "connectPn532Sck": "Hubungkan ke SCK modul PN532.",
        "connectorOrder": "Urutan konektor",
        "connectorOrderCurrently": "Urutan konektor saat ini adalah {{order}}.",
        "connectorOrderPreviewNote": "Urutan konektor: {{order}} · Pratinjau memakai pilihan GPIO saat ini di generator.",
        "connectorShort": "Konektor: {{order}}",
        "controlsSmallClockShownGenerated": "Mengatur jam kecil yang ditampilkan di layar panel alarm yang dibuat.",
        "copied": "Disalin!",
        "copy": "Salin",
        "copyFailedSelectTextCopy": "Gagal menyalin. Pilih teks lalu salin secara manual.",
        "credentialOutput": "Keluaran kredensial",
        "credentials": "Kredensial",
        "currentlyDisabled": "saat ini dinonaktifkan",
        "customBoardHasNoKnown": "Papan kustom ini tidak memiliki nilai SPI bawaan yang dikenal. Pilih ketiga pin bus.",
        "customSpiStored": "Pin bus SPI kustom disimpan dalam definisi panel ini.",
        "dedicatedPn532ChipSelectPin": "Pin pemilihan chip (chip select) khusus untuk PN532.",
        "defaultBackendBehaviorRequiresPin": "Backend secara bawaan meminta PIN untuk mematikan siaga kecuali RUBISE diatur lain.",
        "defaultOneBeepPerSecond": "Secara bawaan, satu bip per detik terdengar selama panel menunggu atau menyiagakan.",
        "defaultPathLowCurrentActive": "Jalur bawaan untuk buzzer aktif berdaya rendah yang dapat digerakkan langsung dari GPIO 3,3 V.",
        "definitionValidationFoundIssues": "Validasi definisi menemukan masalah.",
        "definitionValidationPassed": "Validasi definisi lolos.",
        "deviceSlug": "Nama singkat perangkat",
        "disabled": "dinonaktifkan",
        "disabledBecauseSetupApOpen": "Dinonaktifkan karena titik akses pengaturan terbuka.",
        "discreteLedCount": "Jumlah LED individual",
        "display": "Layar",
        "displayBacklight": "Lampu latar layar",
        "displayDisabled": "Layar dinonaktifkan",
        "displayI2cAddress": "Alamat I2C layar",
        "displayPreset": "Preset layar",
        "displayReset": "Reset layar",
        "displayUpdateInterval": "Interval penyegaran layar",
        "displayedHomeAssistantUsedFallback": "Ditampilkan di Home Assistant dan dipakai untuk nama titik akses pengaturan cadangan.",
        "displayedHomeAssistantUsedSetup": "Ditampilkan di Home Assistant dan dipakai untuk label titik akses pengaturan.",
        "eachLedSlotBindsOne": "Setiap posisi LED ditetapkan ke satu sensor terkelola. Beberapa LED dapat menyala bersamaan.",
        "editMs": "Edit dalam ms",
        "editSeconds": "Edit dalam detik",
        "effectiveMatrixMapping": "Pemetaan matriks sebenarnya",
        "enableActiveBuzzerSounder": "Aktifkan buzzer aktif / sinyal suara",
        "enableAs608GrowFingerprintReader": "Aktifkan pembaca sidik jari AS608 / Grow",
        "enableMatrixKeypad": "Aktifkan keypad matriks",
        "enablePhysicalActionButtons": "Aktifkan tombol aksi fisik",
        "enablePn532NfcReaderSpi": "Aktifkan pembaca NFC PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Diaktifkan secara bawaan agar panel dapat terdengar saat alarm terpicu.",
        "enabledLedChannels": "Kanal LED yang diaktifkan",
        "enablesDetailedFingerprintComponentMessages": "Menyalakan pesan terperinci komponen sidik jari saat tingkat log DEBUG atau lebih rinci. Tingkat log yang dipilih tetap menentukan, dan GPIO1/GPIO3 tetap dicadangkan jika pembaca memakainya.",
        "encryptedApiKeyEsphome2026": "Dienkripsi dengan kunci API (ESPHome 2026.9 atau lebih baru)",
        "esp32ControllerOutputPn532Mosi": "Keluaran pengendali ESP32 ke MOSI modul PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF adalah bawaan untuk build relai.",
        "espIdfDefaultsCanVery": "Nilai bawaan ESP-IDF mungkin terlalu singkat untuk pengkabelan OLED yang pas-pasan. Gunakan 10 ms atau 13 ms saat layar membalas NACK atau sesekali melaporkan galat.",
        "esphomeApiEncryptionExpectsBase64": "Enkripsi API ESPHome memerlukan base64 yang dibuat dari tepat 32 byte acak.",
        "esphomeDefault50khz": "Bawaan ESPHome (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Gunakan hanya jika ESPHome Device Builder Anda lebih lama dari 2026.9 dan tidak mengenal enkripsi OTA. Kata sandi mengautentikasi pembaruan, tetapi firmware dikirim tanpa enkripsi, dan ESPHome 2026.9+ memperingatkan bahwa ini memboroskan memori flash dan RAM. Perangkat yang sudah menjalankan firmware terenkripsi memerlukan pemasangan dari builder 2026.9+ (atau penulisan via USB) dalam mode ini sebelum builder lama dapat memperbaruinya.",
        "esphomeFrameworkDefault": "Bawaan ESPHome / framework",
        "esphomeManagerCompatibility": "Kompatibilitas ESPHome Manager",
        "esphomeNodeNameHaService": "Nama node ESPHome. Awalan layanan HA memakai garis bawah, bukan tanda hubung.",
        "esphomeNodeNameKeepLowercase": "Nama node ESPHome. Tulis dengan huruf kecil dan tanda hubung.",
        "esphomeNodeNameLowercaseLetters": "Nama node ESPHome. Gunakan huruf kecil, angka, dan tanda hubung.",
        "esphomeReportsDisplayCommunicationFailed": "Jika ESPHome melaporkan komunikasi layar gagal, mulai dengan nilai bawaan atau 50 kHz, konfirmasikan alamat di log pemindaian I2C, lalu periksa pengkabelan SDA/SCL dan resistor pull-up.",
        "esphomeSecretsYamlReferences": "Gunakan referensi secrets.yaml ESPHome",
        "expandPreview": "Perluas pratinjau",
        "expandTimingLedBehaviorControls": "Perluas untuk kontrol waktu dan perilaku LED. Disembunyikan secara bawaan agar pengkabelan umum tetap mudah dilihat.",
        "expandedViewDisplayBusPer": "Tampilan diperluas dari bus layar dan keluaran LED per sensor.",
        "expandedViewEsp32RelayBoard": "Tampilan diperluas dari relai ESP32 dan pengkabelan penerima RF.",
        "expandedViewKeypadDisplayLeds": "Tampilan diperluas dari keypad, layar, LED, buzzer, dan jalur modul opsional.",
        "fingerprintReader": "Pembaca sidik jari",
        "fingerprintSensing": "Deteksi sidik jari",
        "fingerprintStartupDiagnostics": "Diagnostik sidik jari saat mulai",
        "fingerprintUartBaudRate": "Baud UART pembaca sidik jari",
        "fingerprintWorkflow": "Alur sidik jari \"{{action}}\" dibuka. Tinjau firmware yang dibuat sebelum memasang.",
        "fingerprintWorkflowStage": "Alur sidik jari \"{{action}}\" untuk tahap {{stage}} dibuka. Tinjau, unduh, dan pasang tahap firmware yang disorot.",
        "firmwareUpdatesApiEncryptionKey": "Pembaruan firmware memakai kunci enkripsi API, sehingga transfer terenkripsi dan kata sandi OTA terpisah tidak diperlukan. Memerlukan ESPHome Device Builder 2026.9 atau lebih baru. Jika perangkat masih menjalankan firmware yang dibuat dengan ESPHome lebih lama dari 2026.9, builder tidak akan mengirim pembaruan terenkripsi: pasang sekali dalam mode lama dari builder 2026.9+, lalu kembali ke mode biasa.",
        "firstKeypadWiresInterpretedColumns": "Kabel pertama keypad dibaca sebagai kolom, sisanya sebagai baris.",
        "firstKeypadWiresInterpretedRows": "Kabel pertama keypad dibaca sebagai baris, sisanya sebagai kolom.",
        "followRubiseBackendPolicy": "Ikuti kebijakan backend RUBISE",
        "framework": "Framework",
        "friendlyDeviceName": "Nama tampilan perangkat",
        "future": "mendatang",
        "generatedPanelServicesMatchAlarm": "Layanan panel yang dibuat sesuai dengan peran alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, dan panggilan keluar arm/disarm/keypad_intent. Panel alarm memakai layanan API ESPHome di Home Assistant, bukan MQTT.",
        "generatedServicesMatchCredentialReader": "Layanan yang dibuat sesuai dengan peran credential_reader: masukan kanonis credential_scan dan layanan terkait umpan balik pembaca, pendaftaran, identifikasi, dan status. Perangkat ini tidak pernah menerbitkan perintah siaga atau matikan siaga dan tidak pernah mengotorisasi kredensial secara lokal.",
        "generationBlockedValidation": "Pembuatan diblokir oleh validasi.",
        "genericSensorType": "umum",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 adalah nilai bawaan yang disarankan untuk build relai ESP32 umum. Pin di atas GPIO39 ditampilkan untuk perencanaan, tetapi validasi memblokirnya untuk ESP32.",
        "gpioAssignments": "Penetapan GPIO",
        "gpioNumber": "Nomor GPIO",
        "greenLed": "LED hijau",
        "ground3v3OtherCommonReturn": "Ground, 3V3, dan jalur balik bersama lainnya sengaja dihilangkan agar pengkabelan tetap terbaca.",
        "groundReturnShownPinoutRouted": "Ground/jalur balik hanya ditampilkan dalam tata letak pin. Pratinjau pengkabelan hanya menggambar jalur sinyal.",
        "howLongDisplayStaysAwake": "Berapa lama layar tetap aktif setelah perubahan status atau sambungan ulang.",
        "howLongEachSensorLed": "Berapa lama LED setiap sensor menyala setelah ada aktivitas.",
        "howLongPairingSuccessDuplicate": "Berapa lama pesan pemasangan berhasil, duplikat, atau gagal tetap terlihat.",
        "howLongSensorActivityStays": "Berapa lama aktivitas sensor tetap terlihat di layar.",
        "howLongStartupScreenStays": "Berapa lama layar sambutan tetap terlihat setelah daya dinyalakan.",
        "howLongStartupStatusLed": "Berapa lama status sambutan dan uji mandiri LED tetap aktif setelah daya dinyalakan.",
        "howManyPerSensorLeds": "Berapa banyak LED per sensor yang harus dikendalikan panel ini.",
        "i2cAddress": "Alamat I2C",
        "i2cBusSpeed": "Kecepatan bus I2C",
        "i2cDisplayHeader": "Header layar I2C",
        "i2cTimeout": "Batas waktu I2C",
        "inputFeedbackWakeDuration": "Waktu siaga setelah masukan",
        "integratedHomeAlarmRfBridge": "RF Bridge RUBISE bawaan",
        "keep0DoNotWant": "Biarkan 0 jika lalu lintas heartbeat tidak boleh membangunkan layar panel.",
        "keypad": "Keypad",
        "keypadConnectorStatus": "Urutan konektor keypad diatur ke {{order}}. Baris sebenarnya: {{rows}}. Kolom sebenarnya: {{columns}}.",
        "keypadDisabled": "Keypad dinonaktifkan",
        "keypadRecommendedDefaults": "Nilai bawaan yang disarankan: A = Siagakan (Di rumah), B = Siagakan (Keluar), C = Hapus masukan, D = Matikan siaga. Tombol # dapat mengonfirmasi mematikan siaga, dan tombol * dapat menghapus PIN yang diketik.",
        "keypadSize": "Ukuran keypad",
        "keypadTransposedHint": "Jika tombol tampak tertukar, ubah sakelar urutan konektor di atas alih-alih menulis ulang setiap pin secara manual.",
        "keypadWithSize": "Keypad {{size}}",
        "label": "Label",
        "ledCommandDuration": "Durasi nyala LED saat perintah",
        "ledCommandFeedback": "LED konfirmasi perintah",
        "ledDuringPairing": "LED pemasangan",
        "ledHeartbeatDuration": "Durasi nyala LED saat heartbeat",
        "ledHoldDuration": "Waktu tahan LED",
        "ledPairingResult": "LED hasil pemasangan",
        "ledSelfTestDuration": "Durasi uji mandiri LED",
        "ledSensorEventDuration": "Durasi nyala LED saat peristiwa sensor",
        "ledSensorEvents": "LED peristiwa sensor",
        "ledSlotCount": "Jumlah posisi LED",
        "ledStartupSelfTest": "Uji mandiri LED saat mulai",
        "ledStateHeartbeat": "LED heartbeat status",
        "ledStateUpdates": "LED pembaruan status",
        "ledTriggeredAlarm": "LED alarm terpicu",
        "ledType": "Jenis LED",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Kata sandi OTA lama (ESPHome Device Builder lebih lama dari 2026.9)",
        "lengthEachOffBeepPulse": "Lama setiap bip.",
        "loggerLevel": "Tingkat log",
        "lowCurrent33vActive": "Buzzer aktif 3,3 V berdaya rendah sering dapat digerakkan langsung dari GPIO ESP32, tetapi periksa dulu konsumsi arusnya.",
        "lowerValuesMakeKeypadPresses": "Nilai lebih rendah membuat penekanan tombol muncul lebih cepat di layar, dengan konsekuensi penggambaran ulang lebih sering.",
        "lowerValuesRedrawOledMore": "Nilai lebih rendah menggambar ulang OLED lebih sering dan mencerminkan perubahan lebih cepat.",
        "managedSensor": "Sensor terkelola",
        "managedSensorLabelsComeHome": "Label sensor terkelola berasal dari RUBISE. Daya dan ground dihilangkan agar jalur sinyal tetap terbaca.",
        "managedSensorLedMap": "Peta LED sensor terkelola",
        "manualBoardId": "ID papan manual",
        "mapsOneGpioOutputOne": "Tetapkan keluaran GPIO ke indikator aktivitas sensor terkelola.",
        "matrixColumns": "Kolom: {{pins}}",
        "matrixRows": "Baris: {{pins}}",
        "milliseconds": "Milidetik",
        "moduleDuplicated": "Modul diduplikasi.",
        "moduleSaved": "Modul disimpan.",
        "mostGrowCompatibleReaders57600": "Sebagian besar pembaca yang kompatibel dengan Grow memakai 57600. Ubah hanya jika dokumentasi pembaca menyebut kecepatan lain.",
        "mostSmallOleds0x3cTry": "Sebagian besar OLED kecil memakai 0x3C; coba 0x3D jika panel tidak merespons.",
        "mustLeast8CharactersUsed": "Jika dipakai, harus minimal 8 karakter.",
        "n100khzStandardMode": "100 kHz – mode standar",
        "n10khzConservativeOledDefault": "10 kHz – nilai hati-hati untuk OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – pemecahan masalah / kabel panjang",
        "n10msRecommendedEspIdfOled": "10 ms – disarankan untuk pemecahan masalah OLED dengan ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – maksimum ESP-IDF",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Buzzer aktif 3,3 V",
        "n33vActiveBuzzerDirect": "Buzzer aktif 3,3 V · GPIO langsung dimungkinkan pada arus rendah",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "Keypad 3x3 hanya dapat menangkap digit 1–9. Tambahkan tombol aksi untuk perintah siaga dan matikan siaga.",
        "n433MhzRfReceiver": "Penerima RF 433 MHz",
        "n50khzConservative": "50 kHz – hati-hati",
        "n50khzModerate": "50 kHz – menengah",
        "n50msArduinoStyleForgivingTimeout": "50 ms – batas waktu longgar ala Arduino",
        "n5vActiveBuzzer": "Buzzer aktif 5 V",
        "n5vActiveBuzzerDriverTransistor": "Buzzer aktif 5 V · perlu driver atau transistor",
        "n5vActiveBuzzersShouldDriven": "Buzzer aktif 5 V harus digerakkan melalui transistor atau tahap driver, bukan langsung dari pin ESP32.",
        "noBoardSelected": "Tidak ada papan yang dipilih",
        "noManagedSensorsAvailableYet": "Belum ada sensor terkelola yang tersedia. Tambahkan dulu di area Sensor/Perangkat, lalu kembali ke sini untuk menetapkannya ke posisi LED.",
        "noOutgoingServices": "tidak ada layanan keluar",
        "noTagGeneric": "Tanpa label / umum",
        "none": "tidak ada",
        "normalizedEsphome": "dinormalisasi di ESPHome",
        "notUsed": "Tidak dipakai",
        "offDefaultBecauseStateChanges": "Dimatikan secara bawaan karena perubahan status biasanya sudah terlihat di layar.",
        "offDefaultKeepNormalActivity": "Dimatikan secara bawaan agar aktivitas rutin tetap senyap.",
        "oledDisplay": "Layar OLED",
        "oneTwoThreeChannelsDepending": "Gunakan satu, dua, atau tiga kanal, tergantung berapa warna LED yang benar-benar Anda pasang.",
        "openSectionTuneDisplayWording": "Buka bagian ini untuk mengedit teks layar saat mulai, saat peristiwa sensor, pada hamparan alarm, dan saat pemasangan.",
        "openSectionTuneTextPrinted": "Buka bagian ini untuk mengedit teks yang ditampilkan di layar panel. Setiap grup di bawah mengatur momen yang berbeda dalam operasi panel.",
        "openSetupApWithoutPassword": "Buka titik akses pengaturan tanpa kata sandi",
        "optionalBacklightControlTftPresets": "Kontrol lampu latar opsional untuk preset TFT.",
        "optionalConnectReaderPinExplicitly": "Opsional. Hubungkan hanya ke pin pembaca yang secara tegas berlabel WAKEUP, TOUCH, atau deteksi jari; jika tidak, biarkan kosong.",
        "optionalModules": "Modul opsional",
        "optionalOledsRequiredSomeTft": "Opsional untuk OLED; diperlukan untuk beberapa preset TFT.",
        "optionalResetLineDisplaysExpose": "Jalur reset opsional untuk layar yang memilikinya.",
        "optionalTftBacklightControl": "Kontrol lampu latar TFT opsional.",
        "otaPasswordValue": "Nilai kata sandi OTA",
        "otaSecretName": "Nama rahasia OTA",
        "otaUpdateSecurity": "Keamanan pembaruan OTA",
        "outputStaysConfiguredHoldTime": "Keluaran ini tetap aktif selama waktu tahan yang diatur saat sensor yang ditetapkan melaporkan aktivitas.",
        "pairingResultWakeDuration": "Waktu siaga setelah hasil pemasangan",
        "pathDesignedActiveBuzzersBuilt": "Jalur ini untuk buzzer aktif dengan osilator bawaan. ESP32 hanya menyalakan dan mematikan buzzer untuk menghasilkan bip alarm.",
        "pinMaxLength": "Panjang PIN maksimum",
        "pinPolicyArming": "Kebijakan PIN untuk siaga",
        "pinPolicyDisarming": "Kebijakan PIN untuk mematikan siaga",
        "pinoutPreview13Discrete": "Pratinjau tata letak pin untuk 1–3 LED individual",
        "pinsColumnsThenRows": "Pin 1–{{count}} dibaca sebagai kolom, lalu pin {{start}}–{{end}} sebagai baris.",
        "pinsRowsThenColumns": "Pin 1–{{count}} dibaca sebagai baris, lalu pin {{start}}–{{end}} sebagai kolom.",
        "pn532Cs": "CS modul PN532",
        "pn532GndGround": "GND modul PN532 -> Ground",
        "pn532OutputEsp32ControllerInput": "Keluaran PN532 ke masukan pengendali ESP32.",
        "pn532SpiClock": "Clock SPI modul PN532",
        "pn532SpiWiring": "Pengkabelan SPI modul PN532",
        "pn532Vcc3v3VerifyBoard": "VCC modul PN532 -> 3V3 (periksa papan Anda)",
        "presetsLimitedVerifiedEsphomeDriver": "Preset dibatasi pada kombinasi driver dan bus ESPHome yang telah divalidasi, bukan nama dagang umum.",
        "previewShowsCurrentDisplayBus": "Pratinjau menampilkan pengkabelan bus layar saat ini dan peta posisi LED yang ditetapkan ke sensor RUBISE terkelola.",
        "previewShowsPhysicalReceiverWiring": "Pratinjau hanya menampilkan pengkabelan fisik penerima.",
        "quickVisualCheckBeforeSaving": "Pemeriksaan visual cepat sebelum menyimpan atau menulis. Menampilkan rencana pin saat ini, urutan konektor, dan modul opsional.",
        "rc522GndGround": "GND modul RC522 -> Ground",
        "rc522ResetNotConnected": "RESET modul RC522 -> Tidak terhubung",
        "rc522Vcc3v3": "VCC modul RC522 -> hanya 3V3",
        "readsIso14443NfcTags": "Membaca tag NFC ISO 14443-A dan mengirim setiap UID ke manajer kredensial RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Alternatif yang disarankan untuk RC522. RC522 dan PN532 saling eksklusif dalam satu definisi panel.",
        "recommendedDefaultGpio4DataCommon": "Nilai bawaan yang disarankan: gunakan GPIO4 untuk DATA pada build relai ESP32 umum. Pratinjau mengikuti pilihan saat ini di generator.",
        "recommendedGpios": "Gunakan GPIO yang disarankan",
        "recommendedGpiosMirrorKnownGood": "GPIO yang disarankan sesuai dengan tata letak pengendali sebelumnya yang telah divalidasi. Sesuaikan jika pengkabelan Anda berbeda.",
        "recommendedGpiosPreselectedWorkingBaseline": "GPIO yang disarankan dipilih sebelumnya sebagai dasar yang berfungsi. Ubah salah satunya agar sesuai dengan pengkabelan Anda.",
        "recommendedHomeAssistantAllowsAction": "Disarankan. Saat Home Assistant mengizinkan aksi tanpa PIN, wajibkan menekan # sebelum mengirim agar tidak terpicu secara tidak sengaja.",
        "redLed": "LED merah",
        "relayConnectionCaption": "Pratinjau hanya menampilkan sambungan fisik penerima: DATA -> {{pin}}, ditambah 3V3 dan GND.",
        "relayManagerCompat": "Burst relai yang dibuat dikirim melalui {{burst}}, node melapor melalui {{ping}}, dan relai menyediakan {{outgoing}} untuk sinkronisasi yang digerakkan manajer. Profil peran relai saat ini: masuk {{incoming}}.",
        "relayV3SendsRawRf": "Relai mengirim burst RF mentah pada jalur terkelola RF Bridge bawaan.",
        "relayV3WorkflowOpenedRegenerate": "Berkas perangkat sudah terbuka. Buat ulang, periksa, lalu flash perangkat sendiri.",
        "relayWiringGuide": "Panduan pengkabelan relai",
        "relayWiringPreview": "Pratinjau pengkabelan relai",
        "requireConfirmationPinFreeActions": "Wajibkan konfirmasi untuk aksi tanpa PIN",
        "resolvedSpiBus": "Bus SPI terselesaikan: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "Burst RF diterima",
        "rfBurstTarget": "Target burst RF",
        "rfReceiverGpio": "GPIO penerima RF",
        "routingLegend": "Legenda pengkabelan",
        "rowsFirst": "baris dulu",
        "rowsFirst2": "Baris dulu",
        "rubisePanelSetting": "Gunakan pengaturan panel RUBISE",
        "saveBeforeGenerating": "Simpan modul sebelum membuat YAML agar pemetaan yang ditukar diekspor.",
        "savedModuleUsedOptionalSecrets": "Disimpan bersama modul ini dan dipakai dalam pratinjau secrets.yaml opsional.",
        "savedModuleWrittenDirectlyMain": "Disimpan bersama modul ini dan ditulis langsung ke YAML utama.",
        "screenText": "Teks di layar",
        "seconds": "Detik",
        "secretsModeExplainer": "Mode secrets.yaml menjaga YAML utama perangkat tetap bersih dan merujuk nama yang disimpan di secrets.yaml ESPHome. Mode sederhana menulis nilai kunci dan kata sandi yang sebenarnya langsung ke YAML yang dibuat.",
        "secretsModeKeepsMainYaml": "Mode rahasia menjaga YAML utama tetap bersih dan dapat membuat pratinjau secrets.yaml yang sesuai. Mode sederhana menulis nilai sensitif langsung ke YAML perangkat.",
        "secretsYamlKeyFallbackProvisioning": "Kunci secrets.yaml untuk kata sandi titik akses pengaturan cadangan. Kata sandi ESPHome/WPA harus minimal 8 karakter.",
        "secretsYamlKeyUsedEsphome": "Kunci secrets.yaml yang dipakai ESPHome untuk enkripsi API.",
        "secretsYamlKeyUsedLegacy": "Kunci secrets.yaml yang dipakai untuk kata sandi OTA ESPHome lama.",
        "selectGpio": "Pilih GPIO",
        "selectManagedSensor": "Pilih sensor terkelola",
        "sendWithoutPin": "Kirim tanpa PIN",
        "sensorEventRepeatInterval": "Interval pengulangan peristiwa sensor",
        "sensorEventWakeDuration": "Waktu siaga per peristiwa sensor",
        "sensorLeds": "LED sensor",
        "sensorOfType": "Sensor jenis {{type}}",
        "sensorWakeDuration": "Waktu siaga per sensor",
        "sentUpstreamHomeAlarm": "dikirim ke RUBISE",
        "setHardwareSwitchesJumpersSpi": "Alihkan sakelar/jumper perangkat keras ke mode SPI sebelum menyalakan daya",
        "setPn532BoardSwitchesJumpers": "Alihkan sakelar atau jumper pada papan PN532 ke mode SPI sebelum menyalakan daya. Ikuti persyaratan tegangan yang tercetak pada modul Anda.",
        "setupApPasswordValue": "Nilai kata sandi titik akses pengaturan",
        "setupApSecretName": "Nama rahasia titik akses pengaturan",
        "setupApSecurity": "Keamanan titik akses pengaturan",
        "shownHomeAssistantUsedSetup": "Ditampilkan di Home Assistant dan dipakai untuk nama titik akses pengaturan.",
        "showsTimeAlarmStateMost": "Menampilkan waktu, status alarm, dan aktivitas terakhir sensor terkelola.",
        "signalFlow": "Aliran sinyal",
        "singleColumnLayoutShownSmaller": "Untuk grup sensor yang lebih kecil, tata letak satu kolom ditampilkan.",
        "singleLedsShownStandardTwo": "LED individual ditampilkan sebagai komponen dua pin standar. Daya dan jalur balik bersama hanya terlihat di tata letak pin dan tidak digambar.",
        "spiDisplayHeader": "Header layar SPI",
        "startupMessageDuration": "Durasi pesan sambutan",
        "startupScreenDuration": "Durasi layar sambutan",
        "stateChangeRepeatInterval": "Interval pengulangan perubahan status",
        "stateCheckerCaption": "Pemeriksaan kesehatan menetapkan setiap posisi LED ke sensor RUBISE terkelola, sehingga panel di perangkat mencerminkan ID manajer sensor yang sebenarnya, bukan nama tetap.",
        "stateCheckerReusesVerifiedDisplay": "Pemeriksaan kesehatan memakai ulang daftar preset layar panel alarm yang telah divalidasi, tetapi di sini hanya fitur layar dan keluaran yang dibuat.",
        "stateCheckerUsesManagedSensor": "Pemeriksaan kesehatan memakai ID sensor terkelola RUBISE. Tetapkan sensor di generator ini alih-alih menulis sensor_1, sensor_2, dan seterusnya secara permanen.",
        "stateCheckerWiringGuide": "Panduan pengkabelan pemeriksaan kesehatan",
        "stateCheckerWiringPreview": "Pratinjau pengkabelan pemeriksaan kesehatan",
        "stateHeartbeatWakeDuration": "Waktu siaga per heartbeat status",
        "stateUpdateWakeDuration": "Waktu siaga per pembaruan status",
        "stateWakeDuration": "Waktu siaga per status",
        "switchBetweenSecondsMillisecondsEditing": "Beralih antara detik dan milidetik saat mengedit waktu layar dan LED.",
        "taggedBlue": "Dilabeli biru",
        "taggedGreen": "Dilabeli hijau",
        "taggedRed": "Dilabeli merah",
        "theseLabelsFeedStraightGenerated": "Label ini langsung mengisi lambda layar yang dibuat, sehingga Anda dapat mengubah teks panel setelah ekspor tanpa mengedit YAML secara manual.",
        "theseLabelsFeedStraightGenerated2": "Label ini langsung mengisi lambda layar pemeriksaan kesehatan yang dibuat, sehingga Anda dapat menyesuaikan teks panel setelah ekspor tanpa mengedit YAML secara manual.",
        "timingEditorUnits": "Satuan editor waktu",
        "timingValuesStoredMillisecondsCan": "Waktu disimpan dalam milidetik. Di sini Anda dapat mengeditnya dalam detik atau milidetik mentah.",
        "timingsOptionalDisplayWordingState": "Waktu dan teks layar opsional untuk panel pemeriksaan kesehatan.",
        "transistorDriverStage5vActive": "Untuk buzzer aktif 5 V, gunakan transistor atau tahap driver. Generator mempertahankan logika GPIO yang sama, tetapi jalur perangkat kerasnya harus terpisah.",
        "triggerRepeatInterval": "Interval pengulangan saat terpicu",
        "triggeredWakeDuration": "Waktu siaga saat terpicu",
        "uartLinesCrossEsp32Tx": "Kabel UART disilangkan: TX ESP32 → RX pembaca dan TX pembaca → RX ESP32. Gunakan ground bersama dan tegangan yang dibutuhkan model pembaca Anda.",
        "unassigned": "Belum ditetapkan",
        "upThreeSeparateSingleColor": "Gunakan hingga tiga LED satu warna yang independen. Saat Anda melabelinya merah, hijau, dan biru, LED berperilaku seperti satu indikator RGB terpisah.",
        "usedGenerateOptionalSecretsYaml": "Dipakai untuk membuat pratinjau secrets.yaml opsional. Jika diisi, harus minimal 8 karakter.",
        "usedGenerateOptionalSecretsYaml2": "Dipakai untuk membuat pratinjau secrets.yaml opsional.",
        "usedOledDisplayBus": "Dipakai untuk bus layar OLED.",
        "useful3x3KeypadsPanelsDedicated": "Berguna untuk keypad 3x3 atau panel dengan tombol Di rumah/Keluar/Matikan siaga khusus.",
        "usesEsphomeFingerprintGrowOver": "Memakai fingerprint_grow ESPHome melalui UART. Pendaftaran dan verifikasi ditangani secara terpusat oleh manajer kredensial.",
        "vcc3v3GndGroundIrq": "VCC: hanya 3V3 · GND: Ground · IRQ: Tidak terhubung",
        "visualGuideDisplayBusSensor": "Panduan visual untuk bus layar dan keluaran LED sensor yang saat ini ditetapkan di generator.",
        "visualGuideEsp32RelayBoard": "Panduan visual untuk relai ESP32 dan pengkabelan penerima RF.",
        "wakeDisplayShowState": "Bangunkan layar / tampilkan status",
        "wiringBoardPins": "Pin pada papan",
        "wiringBoardPinsHelp": "Hitung pin di kedua sisi papan, lalu pilih jumlah yang sama di sini.",
        "wiringBuiltInScreen": "Sudah terpasang di papan, tidak ada yang perlu disambungkan.",
        "wiringChoiceCaution": "{{net}}, juga dipakai oleh ESP32 sendiri",
        "wiringChoiceSwap": "{{net}}, tukar dengan {{pin}}",
        "wiringChoosePin": "Pilih pin",
        "wiringClear": "Hapus centang",
        "wiringFit": "Sesuaikan dengan jendela",
        "wiringFixAll": "Perbaiki semua",
        "wiringFixMove": "Pindahkan ke {{pins}}",
        "wiringFixScreen": "Gunakan pin ini",
        "wiringFixUse": "Gunakan {{pins}}",
        "wiringGenericBoard": "RUBISE tidak mengetahui letak pin pada papan ini, jadi hanya pin yang dipakai yang ditampilkan. Ikuti nama yang tercetak pada papan.",
        "wiringIntro": "Arahkan ke kabel, pin, atau komponen untuk mengikuti sambungannya. Centang setiap sambungan setelah dibuat.",
        "wiringIssueBoot": "ESP32 juga memeriksa pin ini saat mulai: {{pins}}. Jika papan tidak mau menyala dengan semua tersambung, pindahkan salah satunya ke pin lain.",
        "wiringIssueBuiltIn": "Layar pada papan ini terhubung ke pin tetap, jadi pengaturannya harus sesuai: {{pins}}.",
        "wiringIssueConflict": "{{pin}} dipakai lebih dari sekali: {{parts}}.",
        "wiringIssueConsole": "Koneksi USB juga memakai pin ini: {{pins}}. Pengunggahan lewat USB bisa gagal selama ada yang tersambung ke pin tersebut.",
        "wiringIssueFlash": "{{pin}} milik memori ESP32 sendiri dan tidak dapat dipakai.",
        "wiringIssueInputOnly": "{{pin}} hanya dapat membaca sinyal, jadi tidak dapat mengendalikan {{parts}}.",
        "wiringIssueMissing": "{{pin}} belum punya pin.",
        "wiringIssueNoPull": "{{pin}} tidak punya resistor pull di dalam ESP32, jadi untuk {{parts}} perlu ditambahkan secara manual.",
        "wiringIssueNotOnBoard": "{{pin}} tidak termasuk pin pada papan ini.",
        "wiringIssueOctal": "Papan dengan memori tambahan (nama modulnya berakhiran R8 atau R16) memakai pin ini untuk memori itu: {{pins}}. Periksa papan sebelum menyambungkan apa pun di sana.",
        "wiringMove": "{{pin}} berada di {{net}}. Pilih pin yang menyala untuk memindahkannya. Pin hijau masih bebas. Pin oranye dipakai kabel lain, yang kemudian bertukar tempat, atau punya fungsi kedua pada ESP32.",
        "wiringMoveMissing": "{{pin}} belum punya pin. Pilih salah satu pin yang menyala.",
        "wiringMoveNone": "Tidak ada pin lain pada papan ini yang cocok untuk {{pin}}.",
        "wiringMoveTo": "Pindahkan ke",
        "wiringNeedBaseResistor": "Resistor 1 kΩ, untuk transistor",
        "wiringNeedBreadboard": "Breadboard, atau papan sirkuit untuk disolder",
        "wiringNeedButton": "Tombol tekan",
        "wiringNeedBuzzer3": "Buzzer aktif, 3,3 V",
        "wiringNeedBuzzer5": "Buzzer aktif, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Resistor 220–330 Ω, untuk LED",
        "wiringNeedPullResistor": "Resistor 10 kΩ, untuk pin tanpa resistor internal",
        "wiringNeedRgbAnode": "LED RGB, anoda bersama",
        "wiringNeedRgbCathode": "LED RGB, katoda bersama",
        "wiringNeedTransistor": "Transistor NPN, seperti BC547 atau 2N2222",
        "wiringNeedUsb": "Kabel USB yang juga membawa data, bukan hanya daya",
        "wiringNeedWires": "Kabel jumper, sebaiknya dilebihkan beberapa",
        "wiringNeeds": "Yang diperlukan",
        "wiringNoFreePin": "Tidak ada lagi pin bebas untuk ini. Nonaktifkan satu komponen, atau gunakan papan dengan lebih banyak pin.",
        "wiringNotConnected": "Tidak terhubung",
        "wiringPinCount": "{{count}} pin",
        "wiringPlaceLeft": "Sisi kiri papan, pin ke-{{hole}} dari ujung antena",
        "wiringPlaceLeftInner": "Sisi kiri, baris dalam, pin ke-{{hole}} dari ujung antena",
        "wiringPlaceRight": "Sisi kanan papan, pin ke-{{hole}} dari ujung antena",
        "wiringPlaceRightInner": "Sisi kanan, baris dalam, pin ke-{{hole}} dari ujung antena",
        "wiringPreview": "Pratinjau pengkabelan",
        "wiringPrint": "Cetak",
        "wiringPrintCheck": "Periksa sebelum menyambungkan apa pun",
        "wiringPrintPart": "Komponen",
        "wiringPrintPin": "Pin pada komponen",
        "wiringPrintPlace": "Letaknya",
        "wiringPrintProblems": "Atasi masalah ini sebelum menyambungkan apa pun",
        "wiringPrintTarget": "Sambungkan ke",
        "wiringPrintWires": "Sambungan",
        "wiringProgress": "{{done}} dari {{total}} tersambung",
        "wiringRail": "Jalur {{net}}",
        "wiringRailHint": "Jalur daya adalah satu baris panjang pada breadboard, atau blok terminal kecil. Satu kabel dari papan memasoknya, dan setiap komponen yang memerlukan {{net}} disambungkan ke sana.",
        "wiringRails": "Jalur daya",
        "wiringResistor": "Resistor 220–330 Ω seri untuk setiap warna",
        "wiringSave": "Simpan gambar",
        "wiringStepBack": "Kembali",
        "wiringStepCount": "Kabel {{step}} dari {{total}}",
        "wiringStepDone": "Selesai, berikutnya",
        "wiringStepPower": "Jangan beri daya pada papan selama menyambungkan kabel.",
        "wiringStepSkip": "Lewati",
        "wiringSteps": "Sambungkan langkah demi langkah",
        "wiringStepsFinished": "Semua sudah tersambung",
        "wiringStepsFinishedHelp": "Sebelum memberi daya pada papan, periksa sekali lagi bahwa tidak ada kabel 3V3 atau 5V yang menyentuh GND.",
        "wiringStepsLeave": "Tampilkan semua",
        "wiringTick": "{{part}}: {{pin}} ke {{target}}",
        "wiringTransistor": "Gunakan transistor NPN seperti BC547 atau 2N2222. Urutan kakinya (C, B, E) berbeda-beda menurut jenisnya, jadi periksa terlebih dahulu.",
        "wiringUartCross": "TX dan RX disilangkan antara modul dan papan",
        "wiringVoltageChoice": "Periksa modulnya: ada yang memerlukan 3,3 V, ada yang 5 V.",
        "wiringWhichBoard": "Papan yang dipakai",
        "wiringWhichBoardHelp": "Papan dengan id ini punya lebih dari satu bentuk. Pilih yang mirip dengan milik Anda.",
        "wiringZoomIn": "Perbesar",
        "wiringZoomOut": "Perkecil",
        "writePlainValuesYaml": "Tulis nilai sederhana ke YAML",
        "writtenDirectlyMainYaml": "Ditulis langsung ke YAML utama.",
        "writtenDirectlyMainYamlMust": "Ditulis langsung ke YAML utama. Harus minimal 8 karakter.",
        "yamlCopied": "YAML disalin.",
        "yamlGenerated": "YAML dibuat.",
        "messages": {
          "state_checker_startup": {
            "title": "Mulai dan siaga",
            "description": "Membuka teks yang ditampilkan saat layar mulai, menunggu waktu, atau terputus dari Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Judul sambutan",
                "help": "Header atas yang ditampilkan saat mulai."
              },
              "startup_line1": {
                "label": "Baris sambutan 1",
                "help": "Baris sambutan utama saat pemeriksaan tersambung."
              },
              "startup_line2": {
                "label": "Baris sambutan 2",
                "help": "Baris sambutan sekunder di bawah header."
              },
              "no_time": {
                "label": "Label tanpa waktu",
                "help": "Ditampilkan saat pemeriksaan belum memiliki jam yang valid."
              },
              "ha_off": {
                "label": "Label HA offline",
                "help": "Ditampilkan saat Wi-Fi berfungsi tetapi API HA offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Hamparan sensor dan alarm",
            "description": "Membuka label untuk aktivitas sensor saat ini, nama sensor cadangan, dan pesan siaga serta hitung mundur.",
            "fields": {
              "sensor_title": {
                "label": "Judul peristiwa sensor",
                "help": "Ditampilkan selama hamparan LED atau peristiwa sensor aktif."
              },
              "sensor_fallback": {
                "label": "Nama sensor cadangan",
                "help": "Dipakai saat Home Assistant tidak menyediakan nama sensor."
              },
              "alarm_fallback": {
                "label": "Label alarm cadangan",
                "help": "Teks cadangan jika alarm yang terpicu tidak memiliki label sensor."
              },
              "pending_title": {
                "label": "Judul siaga",
                "help": "Ditampilkan saat sistem menghitung mundur menuju status siaga."
              },
              "entry_title": {
                "label": "Judul jeda masuk",
                "help": "Ditampilkan saat jeda masuk menghitung mundur dan siaga masih bisa dimatikan."
              },
              "pending_default_mode": {
                "label": "Mode siaga cadangan",
                "help": "Dipakai saat teks mode siaga tidak ada."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Pesan pemasangan",
            "description": "Membuka label yang dipakai selama pemasangan dan untuk hasil berhasil, duplikat, atau gagal.",
            "fields": {
              "pairing_title": {
                "label": "Judul pemasangan",
                "help": "Header yang ditampilkan saat mode pemasangan aktif."
              },
              "pairing_result_title": {
                "label": "Judul hasil pemasangan",
                "help": "Header yang ditampilkan setelah pemasangan selesai."
              },
              "pairing_success": {
                "label": "Teks pemasangan berhasil",
                "help": "Teks utama yang ditampilkan saat pemasangan berhasil."
              },
              "pairing_duplicate": {
                "label": "Teks pemasangan duplikat",
                "help": "Teks utama yang ditampilkan saat sensor sudah dikenal."
              },
              "pairing_fail": {
                "label": "Teks pemasangan gagal",
                "help": "Teks utama yang ditampilkan saat pemasangan gagal."
              }
            }
          },
          "startup_idle": {
            "title": "Mulai dan siaga",
            "description": "Membuka teks yang ditampilkan saat panel mulai, menunggu waktu, atau diam tanpa tersambung penuh.",
            "fields": {
              "startup_title": {
                "label": "Judul sambutan",
                "help": "Header atas yang ditampilkan selama layar sambutan."
              },
              "startup_line1": {
                "label": "Baris sambutan 1",
                "help": "Baris utama pertama saat panel tersambung."
              },
              "startup_line2": {
                "label": "Baris sambutan 2",
                "help": "Baris sekunder di bawah pesan sambutan."
              },
              "no_time": {
                "label": "Label tanpa waktu",
                "help": "Ditampilkan saat panel belum memiliki jam yang valid."
              },
              "ha_off": {
                "label": "Label HA offline",
                "help": "Ditampilkan saat panel mendapat daya tetapi Home Assistant tidak tersambung."
              }
            }
          },
          "arming_pin": {
            "title": "Siaga dan permintaan PIN",
            "description": "Membuka teks yang dipakai untuk hitung mundur, kesiapan masukan PIN, dan alur keypad lokal.",
            "fields": {
              "pending_title": {
                "label": "Judul siaga",
                "help": "Header yang ditampilkan saat sistem menghitung mundur menuju mode siaga."
              },
              "entry_title": {
                "label": "Judul jeda masuk",
                "help": "Ditampilkan saat jeda masuk menghitung mundur dan siaga masih bisa dimatikan."
              },
              "pending_default_mode": {
                "label": "Mode siaga cadangan",
                "help": "Teks mode cadangan yang ditampilkan saat mode siaga tertentu tidak tersedia."
              },
              "pin_ready_title": {
                "label": "Judul \"PIN siap\"",
                "help": "Header yang ditampilkan setelah digit dimasukkan saat panel menunggu aksi."
              },
              "pin_ready_detail": {
                "label": "Detail \"PIN siap\"",
                "help": "Baris petunjuk yang lebih kecil di bawah header \"PIN siap\"."
              },
              "action_selected_title": {
                "label": "Judul aksi terpilih",
                "help": "Header kecil yang ditampilkan setelah aksi siaga atau matikan siaga dipilih, saat panel menunggu konfirmasi."
              },
              "pin_confirm_detail": {
                "label": "Detail konfirmasi",
                "help": "Baris petunjuk yang lebih kecil setelah aksi dipilih, biasanya meminta pengguna memasukkan PIN dan mengonfirmasi dengan #."
              },
              "pinless_confirm_detail": {
                "label": "Detail konfirmasi tanpa PIN",
                "help": "Baris petunjuk yang ditampilkan saat aksi tanpa PIN menunggu konfirmasi."
              },
              "cmd_pin_entry": {
                "label": "Label masukan PIN",
                "help": "Teks hamparan perintah yang ditampilkan saat digit dimasukkan."
              },
              "cmd_pin_ready": {
                "label": "Label \"PIN siap\"",
                "help": "Teks hamparan perintah yang dipakai saat alur keypad melaporkan PIN siap."
              }
            }
          },
          "sensor_alarm": {
            "title": "Hamparan sensor dan alarm",
            "description": "Membuka label yang dipakai saat aktivitas sensor, status alarm cadangan, atau hamparan perintah umum muncul di layar.",
            "fields": {
              "sensor_title": {
                "label": "Judul peristiwa sensor",
                "help": "Header yang ditampilkan di atas hamparan sensor atau peristiwa saat ini."
              },
              "sensor_fallback": {
                "label": "Nama sensor cadangan",
                "help": "Dipakai saat nama sensor tidak tersedia dari Home Assistant."
              },
              "alarm_fallback": {
                "label": "Label alarm cadangan",
                "help": "Label cadangan yang dipakai saat panel memerlukan nama alarm umum."
              },
              "command_title": {
                "label": "Judul perintah",
                "help": "Header yang ditampilkan di atas pesan perintah atau aksi sementara."
              }
            }
          },
          "pairing": {
            "title": "Pesan pemasangan",
            "description": "Membuka teks yang dipakai selama mode pemasangan dan untuk hasil berhasil, duplikat, atau gagal.",
            "fields": {
              "pairing_title": {
                "label": "Judul pemasangan",
                "help": "Header yang ditampilkan saat mode pemasangan aktif."
              },
              "pairing_result_title": {
                "label": "Judul hasil pemasangan",
                "help": "Header yang ditampilkan saat hasil pemasangan disajikan."
              },
              "pairing_success": {
                "label": "Teks pemasangan berhasil",
                "help": "Teks hasil utama saat pemasangan berhasil."
              },
              "pairing_duplicate": {
                "label": "Teks pemasangan duplikat",
                "help": "Teks hasil utama saat sensor sudah dikenal."
              },
              "pairing_fail": {
                "label": "Teks pemasangan gagal",
                "help": "Teks hasil utama saat pemasangan gagal."
              }
            }
          },
          "commands": {
            "title": "Label perintah dan aksi",
            "description": "Membuka label umpan balik lokal singkat saat panel bangun, tersambung, kehilangan Wi-Fi, menjalankan aksi, atau membaca peristiwa RFID/sidik jari.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel siap",
                "help": "Ditampilkan saat panel telah mulai dan siap."
              },
              "cmd_waiting_for_ha": {
                "label": "Menunggu HA",
                "help": "Ditampilkan saat perintah menunggu Home Assistant atau saat sambungan API tidak tersedia."
              },
              "cmd_ha_connected": {
                "label": "HA tersambung",
                "help": "Ditampilkan saat sambungan API HA pulih."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi terputus",
                "help": "Ditampilkan saat panel kehilangan sambungan Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Masukan dihapus",
                "help": "Ditampilkan setelah aksi hapus masukan menghapus PIN yang diketik."
              },
              "cmd_disarm_first": {
                "label": "Peringatan: matikan siaga dulu",
                "help": "Ditampilkan saat mencoba menyiagakan sementara alarm terpicu."
              },
              "cmd_arm_home": {
                "label": "Siagakan (Di rumah)",
                "help": "Label aksi yang ditampilkan saat panel meminta \"Siagakan (Di rumah)\"."
              },
              "cmd_arm_away": {
                "label": "Siagakan (Keluar)",
                "help": "Label aksi yang ditampilkan saat panel meminta \"Siagakan (Keluar)\"."
              },
              "cmd_arm_night": {
                "label": "Siagakan (Malam)",
                "help": "Label aksi yang ditampilkan saat panel meminta \"Siagakan (Malam)\"."
              },
              "cmd_arm_vacation": {
                "label": "Siagakan (Liburan)",
                "help": "Label aksi yang ditampilkan saat panel meminta \"Siagakan (Liburan)\"."
              },
              "cmd_arm_custom_bypass": {
                "label": "Bypass kustom",
                "help": "Label aksi yang ditampilkan saat panel meminta bypass kustom."
              },
              "cmd_disarm": {
                "label": "Matikan siaga",
                "help": "Label aksi yang ditampilkan saat panel meminta \"Matikan siaga\"."
              },
              "cmd_pairing": {
                "label": "Aksi pemasangan",
                "help": "Label aksi yang ditampilkan saat panel memulai pemasangan."
              },
              "cmd_no_action": {
                "label": "Tanpa aksi",
                "help": "Ditampilkan saat tombol sengaja dipetakan agar tidak melakukan apa pun."
              },
              "cmd_rfid_tag": {
                "label": "Tag RFID",
                "help": "Ditampilkan saat tag RFID/NFC dibaca."
              },
              "cmd_finger": {
                "label": "Pindai jari",
                "help": "Ditampilkan saat pembaca sidik jari menunggu jari."
              },
              "cmd_finger_ok": {
                "label": "Jari dikenali",
                "help": "Ditampilkan saat pembaca sidik jari melaporkan kecocokan berhasil."
              },
              "cmd_finger_fail": {
                "label": "Jari tidak dikenali",
                "help": "Ditampilkan saat pembaca sidik jari melaporkan tidak ada kecocokan."
              }
            }
          }
        },
        "types": {
          "relay": "Jembatan penerima RF di ESP32 yang meneruskan burst 433 MHz yang di-buffer ke Home Assistant.",
          "state_checker": "Panel aktivitas alarm di ESP32 dengan satu LED per sensor dan layar status bersama.",
          "alarm_panel": "Panel alarm di ESP32 dengan keypad dan layar, dengan tombol opsional, RC522, dan pembaca sidik jari.",
          "credential_reader": "Pembaca NFC/sidik jari mandiri di ESP32 dengan umpan balik status lokal opsional."
        }
      }
    },
    "validation": {
      "required": "Wajib",
      "invalid": "Tidak valid"
    },
    "dialogs": {
      "confirmDelete": "Konfirmasi hapus",
      "confirm": "Konfirmasi"
    },
    "notifications": {
      "title": "Notifikasi",
      "general": {
        "label": "Umum",
        "shortcuts": {
          "title": "Pintasan",
          "devices": {
            "title": "Perangkat",
            "description": "Tinjau perangkat notifikasi dan perilaku penimpaan volume.",
            "action": "Buka perangkat"
          },
          "groups": {
            "title": "Grup",
            "description": "Buat dan kelola grup notifikasi.",
            "action": "Buka grup"
          },
          "rules": {
            "title": "Aturan",
            "description": "Pilih siapa yang menerima setiap peristiwa alarm.",
            "action": "Buka aturan"
          },
          "escalation": {
            "title": "Eskalasi",
            "description": "Hubungi target tambahan jika insiden alarm atau SOS belum terselesaikan.",
            "action": "Buka eskalasi"
          },
          "reminder": {
            "title": "Pengingat",
            "description": "Konfigurasikan notifikasi pengingat saat alarm masih terpicu.",
            "action": "Buka pengingat"
          },
          "messageEditor": {
            "title": "Editor Pesan",
            "description": "Sesuaikan teks notifikasi per bahasa dan peristiwa.",
            "action": "Buka editor pesan"
          },
          "actionable": {
            "title": "Notifikasi yang dapat ditindaklanjuti",
            "description": "Izinkan notifikasi seluler tepercaya menawarkan tindakan alarm dan SOS yang aman.",
            "action": "Buka notifikasi yang dapat ditindaklanjuti"
          }
        }
      },
      "devices": {
        "label": "Perangkat",
        "defaultMode": "Mode notifikasi default",
        "defaultModeHelp": "Dipakai untuk setiap jenis notifikasi tanpa mode sendiri di perangkat ini, termasuk Alarm Terpicu dan Pengingat Masih Terpicu. Perilaku tingkat keparahan yang tidak pernah Anda ubah mengikuti mode ini dan tidak pernah lebih keras.",
        "severity": {
          "warning": "Peringatan",
          "info": "Info",
          "critical": "Kritis",
          "emergency": "Darurat"
        },
        "severityBehavior": {
          "title": "Perilaku tingkat keparahan",
          "description": "Pilih apakah setiap tingkat keparahan mengirim notifikasi senyap, getar, atau suara.",
          "osWarning": "Sistem operasi ponsel mungkin tetap menerapkan aturan suara dan fokusnya sendiri kecuali penimpaan volume diaktifkan.",
          "resetDefaults": "Atur ulang default"
        },
        "volumeOverride": {
          "title": "Penimpaan volume",
          "description": "Gunakan payload notifikasi kritis untuk tingkat keparahan yang dipilih saat mode efektifnya Suara.",
          "allow": "Izinkan penimpaan volume/perangkat",
          "severities": "Tingkat keparahan yang ditimpa",
          "profile": "Profil penimpaan",
          "profileCritical": "Notifikasi kritis",
          "profileAndroidAlarmStream": "Aliran alarm Android",
          "profileIosCritical": "Peringatan kritis iOS",
          "warning": "Aktifkan ini hanya untuk tingkat keparahan alarm yang harus menembus perilaku volume perangkat normal.",
          "test": "Kirim notifikasi kritis uji",
          "testSent": "Notifikasi uji terkirim.",
          "testFailed": "Notifikasi uji gagal.",
          "lastTest": "Detail uji terakhir",
          "effectiveMode": "Mode efektif",
          "overrideActive": "Penimpaan aktif",
          "service": "Layanan",
          "payloadPreview": "Pratinjau payload",
          "platformUnknownChooseProfile": "Platform tidak terdeteksi. Pilih aliran alarm Android atau peringatan kritis iOS secara manual untuk perilaku penimpaan yang andal."
        },
        "platform": {
          "title": "Platform",
          "detected": "Platform terdeteksi",
          "effective": "Platform efektif",
          "source": "Sumber",
          "confidence": {
            "label": "Keyakinan",
            "high": "Tinggi",
            "medium": "Sedang",
            "low": "Rendah",
            "unknown": "Tidak diketahui"
          },
          "override": "Penimpaan platform",
          "auto": "Deteksi otomatis",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Tidak diketahui / konservatif",
          "help": "Deteksi otomatis memakai metadata aplikasi seluler Home Assistant jika tersedia. Jika deteksi salah, pilih Android atau iOS secara manual.",
          "detectedAndroidRecommendation": "Profil penimpaan yang disarankan: aliran alarm Android.",
          "detectedIosRecommendation": "Profil penimpaan yang disarankan: peringatan kritis iOS.",
          "unknownWarning": "Platform tidak terdeteksi. Pilih aliran alarm Android atau peringatan kritis iOS secara manual untuk perilaku penimpaan yang andal.",
          "profileMismatchWarning": "Profil yang dipilih tidak cocok dengan platform yang terdeteksi. RUBISE tetap menghormati profil eksplisit Anda.",
          "sources": {
            "mobile_app_device_info": "Info perangkat aplikasi seluler",
            "mobile_app_entities": "Entitas aplikasi seluler",
            "service_name": "Nama layanan notify",
            "device_id": "ID perangkat",
            "manual": "Penimpaan manual",
            "auto": "Deteksi otomatis",
            "unknown": "Tidak diketahui"
          }
        },
        "defaultModeClarification": "Mode yang dipilih untuk jenis notifikasi selalu diutamakan. Jika tidak, notifikasi alarm, jeda masuk, penyiagaan, dan pengingat memakai mode default ini, apa pun tingkat keparahan yang ditetapkan mode siaga atau Editor Pesan. Aturan SOS dan Peringatan Sensor memakai perilaku tingkat keparahan di bawah.",
        "receipts": {
          "title": "Pelacakan tanda terima Companion",
          "description": "Jika didukung, minta Home Assistant Companion App mengonfirmasi bahwa ponsel menerima notifikasi ini. Ini tidak membuktikan pengguna membacanya.",
          "automatic": "Otomatis",
          "request": "Selalu minta",
          "disabled": "Nonaktif"
        },
        "setupMoved": {
          "open": "Buka Perangkat Notifikasi",
          "enabled": "{{count}} aktif",
          "removed": "{{count}} dihapus",
          "total": "{{count}} target aktif",
          "title": "Pengaturan perangkat notifikasi telah dipindahkan",
          "help": "Grup, aturan peristiwa, kebijakan eskalasi, templat Editor Pesan, dan riwayat notifikasi tetap di Notifikasi.",
          "description": "Penemuan perangkat, preferensi pengiriman, pengujian, perbaikan, keamanan Companion, dan penghapusan kini dikelola bersama di Perangkat.",
          "total_one": "{{count}} target aktif"
        },
        "lockScreenPrivacy": {
          "full": "Tampilkan konten lengkap",
          "title": "Privasi layar kunci",
          "hide_sensitive": "Sembunyikan detail sensitif",
          "generic": "Tampilkan peringatan alarm generik",
          "hide_names": "Sembunyikan nama pengguna dan sensor",
          "duress": "Notifikasi paksaan selalu memakai peringatan generik yang tidak mencolok dan tidak pernah menampilkan tindakan atau media.",
          "companionNote": "Di aplikasi Companion, teks ini menggantikan seluruh peringatan, bukan hanya tampilan layar kunci, dan peringatan yang disembunyikan tidak memiliki tombol atau gambar. Salinan Companion dari ponsel yang pindah ke RUBISE juga mengikuti pengaturan RUBISE yang lebih ketat.",
          "description": "Pilih apa yang boleh ditampilkan aplikasi RUBISE sebelum ponsel dibuka kuncinya. Kotak masuk notifikasi yang otoritatif tidak berubah."
        },
        "alarmPresentation": {
          "title": "Peringatan alarm terpicu",
          "description": "Cara perangkat ini menampilkan alarm terpicu atau SOS. Peringatan paksaan selalu tetap tidak mencolok.",
          "defaultsPanel": "Panel alarm memulai dengan peringatan layar penuh dan sirene alarm.",
          "defaultsPersonal": "Ponsel pribadi memulai dengan notifikasi normal.",
          "style": "Gaya peringatan",
          "styles": {
            "notification": "Notifikasi",
            "full_screen": "Layar penuh, di atas layar kunci"
          },
          "sound": "Suara",
          "sounds": {
            "default": "Sama seperti pengaturan notifikasi",
            "alarm": "Sirene alarm",
            "notification": "Suara notifikasi",
            "vibrate": "Hanya getar",
            "silent": "Senyap"
          },
          "persistent": "Pertahankan sampai ditangani",
          "repeatSound": "Ulangi suara sampai dibuka",
          "reset": "Gunakan default"
        },
        "actionInput": {
          "title": "Tombol alarm",
          "description": "Cara ponsel ini mengonfirmasi Matikan siaga, Bungkam sirene, dan Alarm palsu dari notifikasi. PIN alarm sudah cukup, bahkan dari layar kunci.",
          "noScreenLock": "Ponsel ini tidak memiliki kunci layar, jadi keypad PIN dipakai sampai Anda menyetelnya.",
          "methods": {
            "device_unlock": "Buka kunci ponsel ini (tanpa PIN)",
            "pin_keypad": "Pop-up keypad PIN",
            "pin_reply": "Ketik PIN di notifikasi"
          }
        },
        "receives": {
          "title": "Yang diterima perangkat ini",
          "description": "Pemilik setiap ponsel dapat mengubahnya di aplikasi RUBISE. Peringatan keselamatan dan peringatan yang Anda tandai selalu aktif tidak dapat dimatikan.",
          "loadFailed": "Tidak dapat memuat daftar ini. Coba lagi.",
          "skipOwnActions": "Lewati tindakan saya sendiri",
          "skipOwnActionsHelp": "Jangan beri tahu perangkat ini saat perangkat itu sendiri menyiagakan atau mematikan siaga alarm. Alarm, SOS, dan kegagalan selalu tetap dikirim.",
          "reasons": {
            "groups": "Dari {groups}",
            "direct": "Disebutkan dalam aturan",
            "sensorRules": "Dari aturan {rules}",
            "safety": "Selalu aktif demi keselamatan",
            "admin": "Selalu aktif (ditetapkan oleh Anda)",
            "opt_in": "Tidak dikirim ke grupnya; pemilik dapat mengaktifkannya",
            "rule_off": "Dimatikan di aturan",
            "admins_only": "Hanya administrator yang dapat mengaktifkan ini",
            "not_offered": "Tidak ditawarkan ke perangkat ini"
          },
          "viaPerson": "sebagai {{name}}"
        },
        "phoneSettings": {
          "title": "Ponsel ini menerapkan pengaturan notifikasinya sendiri",
          "upToDate": "Terkini dengan Home Assistant",
          "waiting": "Menunggu ponsel menyinkronkan perubahan terbaru"
        }
      },
      "groupTab": "Grup",
      "rules": "Aturan",
      "reminder": "Pengingat",
      "enableNotifications": "Aktifkan notifikasi",
      "enableNotificationsHelp": "Mengizinkan RUBISE Home Alarm mengirim notifikasi ke target yang dikonfigurasi.",
      "noTargets": "Tidak ada target notifikasi yang dikonfigurasi.",
      "silent": "Senyap",
      "vibrate": "Getar",
      "sound": "Suara",
      "sameAsNotificationMode": "Sama seperti mode notifikasi",
      "customEventMeta": "Peristiwa kustom: {{event}}",
      "notificationLanguage": "Bahasa notifikasi",
      "delivery": "Pengiriman",
      "deliveryHelp": "Target ini mengirim peristiwa kustom alih-alih notifikasi seluler.",
      "notificationMode": "Mode notifikasi",
      "notificationModeHelp": "Mengatur cara perangkat ini menerima notifikasi.",
      "escalation": "Eskalasi",
      "escalationHelp": "Ulangi notifikasi selama alarm masih aktif.",
      "repeatInterval": "Interval ulang (detik)",
      "maxRepeats": "Pengulangan maksimum",
      "maxRepeatsHelp": "0 = ulangi sampai alarm tidak lagi aktif.",
      "escalationOverride": "Mode eskalasi",
      "virtualAllHelp": "Grup virtual yang berisi setiap perangkat notifikasi aktif.",
      "builtInGroupHelp": "Grup bawaan yang dikelola RUBISE Home Alarm.",
      "customGroupHelp": "Grup target notifikasi kustom.",
      "noDevices": "Tidak ada perangkat.",
      "noEnabledDevices": "Tidak ada perangkat aktif.",
      "customGroups": "Grup kustom",
      "customGroupsHelp": "Buat grup notifikasi yang dapat dipakai ulang untuk aturan.",
      "addGroup": "Tambah grup",
      "editGroup": "Edit grup",
      "addNotificationGroup": "Tambah grup notifikasi",
      "groupName": "Nama grup",
      "groupNameRequired": "Nama grup wajib diisi.",
      "internalKey": "Kunci internal",
      "builtInFixedKey": "Grup bawaan ini memakai kunci tetap.",
      "members": "Anggota",
      "noTargetsConfigured": "Tidak ada target yang dikonfigurasi.",
      "nobody": "Tidak ada",
      "ruleHelp": "Pilih grup atau perangkat mana yang menerima setiap jenis peristiwa.",
      "disabled": "nonaktif",
      "enabled": "aktif",
      "notifyGroups": "Beri tahu grup",
      "stillTriggeredReminder": "Pengingat aktivitas masih terpicu",
      "stillTriggeredReminderHelp": "Setelah jeda ulang, kirim pengingat selama alarm masih terpicu. Pertahankan aktivitas sensor baru yang diperlukan untuk pengingat berbasis aktivitas, atau matikan untuk pengingat pewaktu.",
      "requireNewSensorEvent": "Wajibkan aktivitas sensor baru",
      "requireNewSensorEventHelp": "Jika diaktifkan, pengingat dikirim hanya setelah aktivitas sensor baru terjadi setelah jeda ulang. Matikan ini untuk mengirim pengingat berbasis pewaktu selama alarm masih terpicu.",
      "useWatchdogDelay": "Gunakan batas waktu pemicu sebagai jeda ulang",
      "useWatchdogDelayHelp": "Gunakan batas waktu pemicu mode siaga sebagai jeda ulang pengingat aktivitas.",
      "customDelay": "Jeda ulang pengingat aktivitas (detik)",
      "eventTypes": {
        "alarm_triggered": "Alarm terpicu",
        "alarm_armed": "Alarm siaga",
        "alarm_disarmed": "Alarm tidak siaga",
        "failed_pin": "PIN gagal",
        "locked_out": "Akun terkunci",
        "sensor_anomaly": "Anomali sensor",
        "sos_triggered": "SOS / paksaan",
        "entry_delay_started": "Jeda masuk dimulai",
        "alarm_still_triggered_reminder": "Alarm masih terpicu (pengingat)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Baterai sensor lemah",
        "sensor_tamper": "Sensor disabotase",
        "sensor_alert": "Peringatan sensor",
        "armed_with_open_sensors": "Siaga dengan sensor terbuka"
      },
      "groups": {
        "builtin": {
          "all": "Semua perangkat",
          "securityAdmin": "Admin Keamanan"
        }
      },
      "notifyGroupsLabel": "Beri tahu grup",
      "modes": {
        "silent": "Senyap",
        "vibrate": "Getar",
        "sound": "Suara"
      },
      "messageEditor": {
        "title": "Editor Pesan",
        "description": "Sesuaikan judul dan pesan notifikasi. Templat dapat ditimpa secara global menurut bahasa atau untuk perangkat notifikasi tertentu. Jika templat kustom tidak valid, RUBISE kembali ke default yang aman sehingga notifikasi tidak pernah diblokir.",
        "enableCustomTemplates": "Aktifkan templat pesan kustom",
        "enableCustomTemplatesHelp": "Saat dinonaktifkan, RUBISE memakai default bahasa bawaan untuk setiap notifikasi.",
        "language": {
          "label": "Bahasa",
          "devicesUsing": "{count} perangkat memakai bahasa notifikasi ini.",
          "impact": "Perubahan di sini memengaruhi {count} perangkat kecuali perangkat memiliki penimpaan perangkat sendiri."
        },
        "eventType": {
          "label": "Jenis peristiwa",
          "defaultDescription": "Templat untuk peristiwa notifikasi ini."
        },
        "editor": "Templat",
        "titleField": "Judul",
        "messageField": "Pesan",
        "subtitleField": "Subjudul",
        "imageField": "Gambar notifikasi",
        "imageHelp": "Jalur Home Assistant opsional yang diawali /api/ atau /local/. RUBISE mengunduh satu gambar langsung dengan akun yang sedang masuk; pengalihan, jenis yang tidak didukung, dan file di atas 2 MB ditolak.",
        "imagePreview": "Gambar: {path}",
        "advancedActions": "Label tindakan opsional",
        "primaryAction": "Label tindakan utama",
        "secondaryAction": "Label tindakan sekunder",
        "actionLabelsHelp": "Label tindakan disimpan untuk platform notifikasi yang didukung. Biarkan kosong untuk mewarisi default.",
        "placeholders": {
          "title": "Placeholder yang tersedia",
          "description": "Klik placeholder untuk menyalinnya. Hanya placeholder yang tercantum yang diizinkan; placeholder yang tidak dikenal atau tidak aman ditolak saat validasi. Gunakan placeholder label terjemahan seperti {mode_label}, {alarm_state_label}, dan {severity_label} untuk teks yang ramah bagi penerima.",
          "translatedLabels": "Label terjemahan",
          "translatedLabelsHelp": "Gunakan ini untuk status alarm, mode, tingkat keparahan, jenis sensor, sumber, tindakan, hasil, dan alasan dalam bahasa notifikasi yang dipilih.",
          "namesAndIds": "Nama dan ID",
          "namesAndIdsHelp": "Nama dan pengenal dari peristiwa, seperti detail sensor, zona, pengguna, insiden, aturan, atau jadwal.",
          "timing": "Waktu",
          "timingHelp": "Placeholder waktu yang mudah dibaca seperti {duration_text} dan {remaining_text} dilokalkan untuk bahasa notifikasi yang dipilih.",
          "rawAdvanced": "Nilai lanjutan mentah",
          "rawAdvancedHelp": "Placeholder mentah dapat berguna untuk diagnostik atau otomatisasi eksternal, tetapi dapat menampilkan id tersimpan seperti armed_home.",
          "other": "Placeholder lain",
          "otherHelp": "Nilai aman tambahan yang didukung peristiwa notifikasi ini."
        },
        "preview": {
          "title": "Pratinjau",
          "action": "Pratinjau pesan",
          "ok": "Pratinjau OK",
          "invalid": "Templat tidak valid"
        },
        "defaultPreview": "Default bahasa",
        "customPreview": "Pratinjau kustom",
        "resetEvent": "Atur ulang peristiwa",
        "resetLanguage": "Atur ulang bahasa",
        "resetAll": "Atur ulang semua templat",
        "sendTest": "Kirim uji",
        "testTarget": "Target uji",
        "selectTarget": "Pilih perangkat atau grup",
        "testHelp": "Mengirim notifikasi uji dengan data peristiwa contoh. Perutean dan perilaku tingkat keparahan tidak berubah.",
        "testSent": "Notifikasi uji terkirim.",
        "saved": "Templat notifikasi disimpan.",
        "futureReady": "Jenis peristiwa ini tersedia untuk templat tetapi mungkin belum dipancarkan oleh alur saat ini.",
        "emergencyWarning": "Pesan SOS, Paksaan, dan alarm terpicu adalah pesan darurat. Buat tetap jelas dan mudah dikenali.",
        "fallback": {
          "custom": "Memakai templat kustom",
          "languageDefault": "Memakai default bahasa",
          "englishDefault": "Memakai default Inggris",
          "hardcoded": "Memakai cadangan darurat"
        },
        "validation": {
          "empty_required": "Bidang ini wajib untuk peristiwa darurat ini",
          "unsupported_syntax": "Hanya placeholder {name} sederhana yang didukung. Tanda kurung, kurung siku, | dan ; tidak diizinkan.",
          "invalid_media_path": "Gunakan jalur gambar /api/ atau /local/ Home Assistant yang aman",
          "media_placeholders_not_supported": "Jalur gambar tidak boleh berisi placeholder",
          "unknown_placeholder": "Placeholder tidak dikenal",
          "sensitive_placeholder": "Placeholder sensitif tidak diizinkan",
          "too_long": "Teks terlalu panjang",
          "missing_recommended_placeholder": "Placeholder yang disarankan hilang",
          "critical_terms_missing": "Templat darurat harus menyebutkan jenis keadaan darurat dengan jelas",
          "target_required": "Pilih target uji",
          "save_failed": "Gagal menyimpan",
          "preview_failed": "Pratinjau gagal",
          "test_failed": "Uji gagal",
          "invalid": "Templat tidak valid",
          "errorTitle": "Kesalahan templat",
          "raw_duration_seconds": "Ini memakai detik mentah. Gunakan {duration_text} atau {remaining_text} untuk notifikasi yang lebih alami.",
          "raw_enum_placeholder": "Placeholder ini menyisipkan nilai internal. Gunakan placeholder *_label yang sesuai untuk teks notifikasi terjemahan."
        },
        "importExport": "Impor / Ekspor",
        "importExportHelp": "Ekspor hanya penimpaan kustom. Impor divalidasi sebelum menggantikan penimpaan saat ini.",
        "exportTemplates": "Ekspor templat",
        "importTemplates": "Impor templat",
        "importJson": "JSON templat",
        "importInvalidJson": "Impor templat harus berupa JSON yang valid.",
        "importFailed": "Impor templat gagal.",
        "importSucceeded": "Impor templat selesai.",
        "loadFailed": "Gagal memuat templat notifikasi.",
        "updateFailed": "Gagal memperbarui templat notifikasi.",
        "resetFailed": "Gagal mengatur ulang templat notifikasi.",
        "exportFailed": "Ekspor templat gagal.",
        "scope": {
          "label": "Cakupan edit",
          "language": "Bahasa",
          "device": "Perangkat"
        },
        "device": {
          "label": "Perangkat",
          "fallback": "Bahasa perangkat: {language}. Cadangan: penimpaan perangkat, lalu penimpaan bahasa, lalu default bahasa, lalu default Inggris.",
          "inheritsLanguage": "Perangkat ini saat ini mewarisi templat {language} kustom sampai Anda menyimpan penimpaan perangkat."
        },
        "titleTemplate": {
          "label": "Templat judul"
        },
        "bodyTemplate": {
          "label": "Templat pesan"
        },
        "resetDevice": "Atur ulang perangkat",
        "fallbackChain": "Penimpaan perangkat -> penimpaan bahasa -> default bahasa -> default Inggris -> cadangan darurat",
        "statusHelp": "Templat yang dipilih mengikuti rantai cadangan secara otomatis. Teks kustom yang tidak valid diabaikan saat pengiriman.",
        "actions": {
          "save": "Simpan penimpaan",
          "reset": "Atur ulang ke default",
          "test": "Kirim notifikasi uji",
          "import": "Impor templat",
          "export": "Ekspor templat",
          "saveLanguageOverride": "Simpan penimpaan bahasa",
          "saveDeviceOverride": "Simpan penimpaan perangkat",
          "resetThisEvent": "Atur ulang peristiwa ini",
          "resetSelectedLanguage": "Atur ulang bahasa yang dipilih",
          "resetSelectedDevice": "Atur ulang perangkat yang dipilih",
          "resetAllCustomTemplates": "Atur ulang semua templat kustom"
        },
        "status": {
          "usingDefault": "Memakai default",
          "languageOverride": "Penimpaan bahasa kustom aktif",
          "deviceOverride": "Penimpaan perangkat kustom aktif",
          "deviceAndLanguageOverride": "Penimpaan perangkat aktif; penimpaan bahasa juga ada",
          "inheritsLanguageOverride": "Mewarisi penimpaan bahasa",
          "invalidIgnored": "Penimpaan tidak valid diabaikan",
          "unsavedChanges": "Perubahan belum disimpan",
          "languageOverrideActive": "Penimpaan bahasa kustom aktif",
          "deviceOverrideActive": "Penimpaan perangkat kustom aktif",
          "languageOverrideAvailable": "Penimpaan bahasa tersedia"
        },
        "errors": {
          "unknownPlaceholder": "Placeholder tidak dikenal",
          "noDevices": "Belum ada perangkat notifikasi yang dikonfigurasi. Tambahkan perangkat notifikasi sebelum membuat penimpaan pesan khusus perangkat.",
          "saveFailed": "Gagal menyimpan",
          "previewFailed": "Pratinjau gagal"
        },
        "confirmReset": {
          "title": "Atur ulang templat notifikasi?",
          "body": "Atur ulang penimpaan ini ke default turunan? Pengiriman akan terus memakai rantai cadangan.",
          "allBody": "Atur ulang semua templat notifikasi kustom? Default bahasa bawaan tetap dipertahankan."
        },
        "mode": {
          "languageTemplates": "Templat bahasa",
          "deviceTemplates": "Templat perangkat"
        },
        "languageList": {
          "title": "Templat bahasa",
          "deviceCount": "{count} perangkat",
          "customCount": "{count} templat kustom",
          "usingDefaults": "Memakai default"
        },
        "deviceList": {
          "title": "Templat perangkat",
          "customCount": "{count} penimpaan perangkat",
          "usingInherited": "Memakai templat bahasa/default"
        },
        "inheritedPreview": "Cadangan turunan",
        "devicePreview": "Pratinjau kustom perangkat",
        "resetOptions": "Opsi atur ulang",
        "resetOptionsHelp": "Tindakan atur ulang hanya menghapus penimpaan kustom. Default bawaan dan perilaku cadangan yang aman untuk audit tetap tersedia.",
        "fallbackOrder": {
          "title": "Urutan cadangan",
          "view": "Lihat urutan cadangan",
          "deviceOverride": "Penimpaan perangkat",
          "languageOverride": "Penimpaan bahasa",
          "languageDefault": "Default bahasa",
          "englishDefault": "Default Inggris",
          "emergencyFallback": "Cadangan darurat"
        },
        "warnings": {
          "title": "Peringatan templat",
          "saveAnyway": "Tetap simpan",
          "ignoreForTemplate": "Abaikan untuk templat ini",
          "insertPlaceholder": "Sisipkan {placeholder}",
          "missingPlaceholder": {
            "title": "Placeholder yang disarankan hilang: {placeholder}",
            "description": "Placeholder ini menyisipkan status alarm atau nilai peristiwa terjemahan RUBISE, seperti Terpicu, Siaga di rumah, atau Tidak siaga. Ini dapat membantu penerima memahami penyebab notifikasi, tetapi Anda boleh menghilangkannya jika kata-kata kustom Anda lebih jelas."
          },
          "emergencyClarity": {
            "title": "Peringatan kejelasan darurat",
            "description": "Notifikasi ini dipakai untuk situasi SOS, paksaan, panik, atau darurat. Buat jenis keadaan darurat jelas bagi penerima. Anda dapat memakai {incident_type}, {source}, {time}, atau kata-kata Anda sendiri yang jelas dalam bahasa ini."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} menampilkan nilai tersimpan, bukan teks terjemahan",
            "description": "Ini menyisipkan nilai internal, seperti armed_home. Gunakan {replacement} saat penerima perlu melihat kata-kata dalam bahasa notifikasi mereka."
          }
        },
        "stateLabels": {
          "title": "Label status",
          "description": "{alarm_state_label}, {mode_label}, dan {severity_label} memakai label terjemahan RUBISE untuk bahasa notifikasi yang dipilih. Placeholder mentah seperti {mode} tetap tersedia untuk templat lanjutan atau diagnostik.",
          "triggered": "Terpicu",
          "armedHome": "Siaga di rumah",
          "armedAway": "Siaga keluar",
          "disarmed": "Tidak siaga",
          "pending": "Tertunda",
          "sosTriggered": "SOS / Paksaan terpicu",
          "sosCleared": "SOS / Paksaan dinormalkan"
        },
        "unsaved": {
          "title": "Perubahan templat belum disimpan",
          "body": "Anda memiliki perubahan templat yang belum disimpan. Simpan, buang, atau batalkan untuk terus mengedit.",
          "save": "Simpan",
          "discard": "Buang",
          "cancel": "Batal"
        },
        "actionLabels": {
          "acknowledge": "Akui",
          "arm": "Siagakan",
          "arm_now": "Siagakan sekarang",
          "clear": "Hapus",
          "clear_with_pin": "Hapus dengan PIN",
          "disarm": "Matikan siaga",
          "disarm_with_pin": "Matikan siaga dengan PIN",
          "false_alarm": "Alarm palsu",
          "false_alarm_with_pin": "Alarm palsu (PIN)",
          "open": "Tindakan buka",
          "open_rubise": "Buka RUBISE",
          "silence": "Tindakan bungkam",
          "silence_siren": "Bungkam sirene",
          "silence_siren_with_pin": "Bungkam sirene (PIN)"
        },
        "delivery": {
          "title": "Perilaku pengiriman",
          "description": "Pilih cara peristiwa ini dikirim. Ini mengatur perilaku senyap, getar, suara, dan penimpaan volume, bukan teks pesan.",
          "resolved": "Pengiriman yang ditetapkan: {behavior} dari {source}.",
          "preview": "Pengiriman: {behavior} dari {source}.",
          "guideTitle": "Panduan perilaku pengiriman",
          "guide": "Default peristiwa mempertahankan perilaku yang disarankan RUBISE untuk jenis notifikasi yang dipilih. Default perangkat memakai mode Senyap, Getar, atau Suara default setiap perangkat target. Opsi tingkat keparahan memakai tabel perilaku tingkat keparahan perangkat itu dan dapat memakai penimpaan volume jika perangkat mengizinkannya.",
          "options": {
            "inherit": "Gunakan default peristiwa",
            "device_default": "Gunakan mode default perangkat",
            "info": "Info",
            "warning": "Peringatan",
            "critical": "Kritis",
            "emergency": "Darurat",
            "rule_severity": "Gunakan tingkat keparahan aturan"
          },
          "optionDescriptions": {
            "inherit": "Gunakan perilaku pengiriman default RUBISE untuk jenis peristiwa ini.",
            "device_default": "Gunakan mode notifikasi default setiap perangkat target. Ini adalah jalur siklus alarm yang normal.",
            "info": "Kirim sebagai Info memakai perilaku tingkat keparahan Info setiap perangkat.",
            "warning": "Kirim sebagai Peringatan memakai perilaku tingkat keparahan Peringatan setiap perangkat.",
            "critical": "Kirim sebagai Kritis memakai perilaku tingkat keparahan Kritis setiap perangkat.",
            "emergency": "Kirim sebagai Darurat memakai perilaku tingkat keparahan Darurat setiap perangkat.",
            "rule_severity": "Gunakan tingkat keparahan yang dibawa aturan Peringatan Sensor atau konteks peristiwa."
          },
          "sources": {
            "runtime_override": "penimpaan pratinjau",
            "device_override": "penimpaan perangkat",
            "language_override": "penimpaan bahasa",
            "event_default": "default peristiwa",
            "safe_fallback": "cadangan aman"
          },
          "testResult": "Uji terakhir memakai {behavior} dari {source}. Mode efektif: {mode}. Penimpaan volume: {override}.",
          "ruleSeverityUnavailable": "Tingkat keparahan aturan hanya ditampilkan untuk jenis notifikasi yang membawa tingkat keparahan aturan atau peristiwa, seperti Peringatan Sensor.",
          "recommendations": {
            "general": "Gunakan default peristiwa kecuali peristiwa ini memerlukan penimpaan pengiriman yang disengaja.",
            "alarm": "Disarankan untuk peristiwa siklus alarm: Gunakan mode default perangkat, sehingga notifikasi terkait alarm mengikuti mode notifikasi default setiap perangkat.",
            "sos": "Disarankan untuk peristiwa SOS / Paksaan: tingkat keparahan Darurat, kecuali kebijakan paksaan senyap sengaja menjaga pengiriman tetap sunyi.",
            "sensorAlert": "Disarankan untuk Peringatan Sensor: Gunakan tingkat keparahan aturan, sehingga setiap aturan peringatan menentukan apakah notifikasi berupa info, peringatan, kritis, atau darurat."
          },
          "selected": "Dipilih: {behavior}",
          "useEventDefaultWithValue": "Gunakan default peristiwa · {behavior}",
          "useInheritedWithValue": "Gunakan perilaku turunan · {behavior} dari {source}",
          "fromSource": "{behavior} dari {source}",
          "effective": "Efektif: {behavior}",
          "sourceLabel": "Sumber: {source}",
          "behavior": {
            "inherit": "Perilaku turunan",
            "device_default": "Mode default perangkat",
            "info": "Info",
            "warning": "Peringatan",
            "critical": "Kritis",
            "emergency": "Darurat",
            "rule_severity": "Tingkat keparahan aturan"
          },
          "source": {
            "runtime_override": "Penimpaan pratinjau",
            "device_override": "Penimpaan perangkat",
            "language_override": "Penimpaan bahasa",
            "event_default": "Default peristiwa",
            "rule_severity": "Aturan Peringatan Sensor",
            "safe_fallback": "Cadangan aman",
            "invalid_fallback": "Cadangan tidak valid",
            "languageOverrideNamed": "Penimpaan bahasa {language}",
            "deviceOverrideNamed": "Penimpaan perangkat {device}"
          },
          "receipts": {
            "title": "Konfirmasi tanda terima Companion",
            "description": "Minta Home Assistant Companion App mengonfirmasi bahwa notifikasi ini sampai ke perangkat seluler. Target yang tidak didukung tetap hanya ditampilkan sebagai diterima oleh Home Assistant.",
            "inherit": "Gunakan pengaturan perangkat dan riwayat",
            "request": "Minta konfirmasi tanda terima",
            "disabled": "Jangan minta tanda terima"
          },
          "modeSeverityInheritance": "Untuk Alarm Terpicu dan Pengingat Masih Terpicu, Warisi memakai tingkat keparahan mode siaga yang ditangkap saat insiden dimulai. Pilihan Editor Pesan yang eksplisit diutamakan; memilih Default perangkat secara eksplisit melewati tingkat keparahan mode."
        },
        "testFailed": "Notifikasi uji tidak dapat dikirim.",
        "rubise": {
          "deviceDeliveryNote": "Ponsel ini memakai aplikasi RUBISE. Judul, isi, dan label tombol ditampilkan persis seperti yang Anda tulis. Tingkat keparahan hanya memilih antara kritis dan darurat; suara, getar, dan penimpaan volume hanya berlaku untuk ponsel dengan aplikasi Companion.",
          "companionBehavior": "Mengikuti perilaku yang dipilih: suara, getar, kanal notifikasi, dan penimpaan volume jika perangkat mengizinkan.",
          "appBehavior": "Menampilkan judul, isi, dan tombol Anda. Notifikasi alarm, SOS, dan paksaan selalu memakai kanal alarm, tingkat keparahan memilih antara kritis dan darurat, dan paksaan tetap senyap. Pengaturan notifikasi kustom di ponsel dapat membuat peringatan lebih tidak mencolok.",
          "lengthHint": "Saat dikirim lewat cloud, ponsel dengan aplikasi RUBISE menampilkan hingga 128 byte judul dan 512 byte isi.",
          "actionLengthHint": "Saat dikirim lewat cloud, ponsel dengan aplikasi RUBISE menampilkan hingga 40 karakter per label tombol.",
          "titleCut": "Judul ini lebih panjang dari 128 byte dan akan dipotong saat dikirim lewat cloud.",
          "bodyCut": "Isi ini lebih panjang dari 512 byte dan akan dipotong saat dikirim lewat cloud.",
          "speechNote": "Peringatan suara yang tidak boleh menyebutkan nama hanya memakai teks Anda jika tidak mengandung pengganti untuk orang, sensor, atau zona. Jika tidak, peringatan memakai kata-kata bawaan.",
          "lockScreenNote": "Jika ponsel menyembunyikan detail notifikasi di layar kunci, aplikasi RUBISE menampilkan teks umumnya di sana sebagai ganti pesan ini.",
          "previewTitle": "Pratinjau aplikasi RUBISE: {{device}}",
          "previewSeverity": "Ditampilkan sebagai: {{severity}}",
          "severity": {
            "emergency": "Darurat (kanal alarm)",
            "critical": "Kritis (kanal alarm)",
            "high": "Prioritas tinggi",
            "app_default": "Bawaan aplikasi"
          }
        },
        "textFallback": "Tanpa teks sendiri, peristiwa ini memakai teks Anda untuk \"{{event}}\"."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm terpicu",
        "alarmDisarmed": "Alarm tidak siaga",
        "alarmArmed": "Alarm siaga",
        "alarmArmedHome": "Siagakan di rumah",
        "alarmArmedAway": "Siagakan keluar",
        "alarmArmedNight": "Siagakan malam",
        "alarmArmedVacation": "Siagakan liburan",
        "alarmArmedCustomBypass": "Siagakan bypass kustom",
        "alarmPending": "Alarm tertunda",
        "entryDelay": "Jeda masuk",
        "exitDelay": "Jeda keluar",
        "invalidPin": "PIN tidak valid",
        "failedPin": "PIN gagal",
        "pinLockout": "Penguncian PIN",
        "lockedOut": "Penguncian sistem",
        "sensorAlert": "Peringatan sensor",
        "zoneAlert": "Peringatan zona",
        "sosIncidentCreated": "Insiden SOS dibuat",
        "sosIncidentCleared": "Insiden SOS dinormalkan",
        "duressIncidentCreated": "Insiden paksaan dibuat",
        "duressIncidentCleared": "Insiden paksaan dinormalkan",
        "sosTriggered": "SOS / Paksaan terpicu",
        "reminderAlarmActive": "Pengingat alarm masih aktif",
        "alarmStillActive": "Alarm masih aktif",
        "reminderSensorOpen": "Pengingat sensor masih terbuka",
        "sensorAnomaly": "Anomali sensor",
        "rfBridgeSensorEvent": "Peristiwa sensor RF Bridge",
        "rfBridgeWarning": "Peringatan RF Bridge",
        "esphomePanelCommandResult": "Hasil perintah panel ESPHome",
        "vacationScheduleRun": "Eksekusi jadwal liburan",
        "alarmSchedulerRun": "Eksekusi penjadwal alarm",
        "actionScheduleRun": "Eksekusi jadwal tindakan",
        "alarmEscalation": "Eskalasi alarm",
        "sosEscalation": "Eskalasi SOS",
        "duressEscalation": "Eskalasi paksaan",
        "alarmTriggeredActionable": "Alarm terpicu dengan tindakan",
        "sosIncidentCreatedActionable": "Insiden SOS dibuat dengan tindakan",
        "duressIncidentCreatedActionable": "Insiden paksaan dibuat dengan tindakan",
        "notificationActionResult": "Hasil tindakan notifikasi",
        "alarmActionDisarmAccepted": "Matikan siaga alarm diterima",
        "alarmActionDisarmRejected": "Matikan siaga alarm ditolak",
        "sosActionClearAccepted": "Pengosongan SOS diterima",
        "sosActionClearRejected": "Pengosongan SOS ditolak",
        "sosActionAcknowledgeAccepted": "Pengakuan SOS diterima",
        "sosActionAcknowledgeRejected": "Pengakuan SOS ditolak",
        "notificationActionExpired": "Tindakan notifikasi kedaluwarsa",
        "notificationActionNoLongerApplies": "Tindakan notifikasi tidak lagi berlaku",
        "alarmStillTriggeredReminder": "Pengingat alarm masih terpicu",
        "alarmStillTriggeredReminderActionable": "Pengingat alarm masih terpicu dengan tindakan",
        "sosStillActiveReminder": "Pengingat SOS masih aktif",
        "sosStillActiveReminderActionable": "Pengingat SOS masih aktif dengan tindakan",
        "duressStillActiveReminder": "Pengingat paksaan masih aktif",
        "duressStillActiveReminderActionable": "Pengingat paksaan masih aktif dengan tindakan",
        "entryDelayStarted": "Jeda masuk dimulai",
        "entryDelayStartedActionable": "Jeda masuk dimulai dengan tindakan",
        "entryDelayActionDisarmAccepted": "Matikan siaga jeda masuk diterima",
        "entryDelayActionDisarmRejected": "Matikan siaga jeda masuk ditolak",
        "phoneDepartureQuickArmPrompt": "Permintaan Siaga Cepat keberangkatan ponsel",
        "smartArmConfirmation": "Konfirmasi Siaga Cerdas",
        "phoneDepartureArmSuccess": "Siaga keberangkatan ponsel berhasil",
        "phoneDepartureArmBlocked": "Siaga keberangkatan ponsel diblokir",
        "phoneDepartureArmFailed": "Siaga keberangkatan ponsel gagal",
        "phoneDepartureArmSkipped": "Siaga keberangkatan ponsel dilewati",
        "armRequestAlreadyArmed": "Permintaan siaga sudah siaga",
        "sensorTamper": "Sabotase sensor",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Baterai sensor lemah",
        "alarmActionSilenceAccepted": "Bungkam sirene diterima",
        "alarmActionSilenceRejected": "Bungkam sirene ditolak",
        "armedWithOpenSensors": "Siaga dengan sensor terbuka",
        "userAbsenceStarted": "Ketidakhadiran dimulai",
        "userAbsenceEnded": "Ketidakhadiran berakhir",
        "tagUsed": "Tag digunakan"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Dikirim saat alarm memasuki status terpicu.",
        "alarm_disarmed": "Dikirim saat alarm dimatikan siaganya.",
        "alarm_armed": "Dikirim saat alarm disiagakan.",
        "alarm_armed_home": "Dikirim saat mode Di rumah disiagakan.",
        "alarm_armed_away": "Dikirim saat mode Keluar disiagakan.",
        "alarm_armed_night": "Dikirim saat mode Malam disiagakan.",
        "alarm_armed_vacation": "Dikirim saat mode Liburan disiagakan.",
        "alarm_armed_custom_bypass": "Dikirim saat mode Bypass Kustom disiagakan.",
        "alarm_pending": "Dikirim selama jeda masuk atau keluar.",
        "entry_delay": "Dikirim saat jeda masuk dimulai.",
        "exit_delay": "Dikirim saat jeda keluar dimulai.",
        "invalid_pin": "Dikirim saat PIN tidak valid dimasukkan.",
        "failed_pin": "Dikirim saat percobaan PIN gagal.",
        "pin_lockout": "Dikirim saat penguncian PIN aktif.",
        "locked_out": "Dikirim saat sistem terkunci.",
        "sensor_alert": "Dikirim saat aturan Peringatan Sensor terpicu.",
        "zone_alert": "Dikirim saat aturan Peringatan Zona terpicu.",
        "sos_incident_created": "Dikirim saat insiden darurat SOS dibuat.",
        "sos_incident_cleared": "Dikirim saat insiden SOS dinormalkan.",
        "duress_incident_created": "Dikirim saat PIN paksaan atau sumber paksaan dipakai.",
        "duress_incident_cleared": "Dikirim saat insiden paksaan dinormalkan.",
        "sos_triggered": "Dikirim saat SOS atau paksaan terpicu.",
        "reminder_alarm_active": "Dikirim saat alarm masih aktif dan pengingat diaktifkan.",
        "alarm_still_active": "Dikirim selama alarm masih aktif.",
        "reminder_sensor_open": "Dikirim saat sensor yang dipantau tetap terbuka.",
        "sensor_anomaly": "Dikirim saat RUBISE melaporkan anomali sensor.",
        "rf_bridge_sensor_event": "Dikirim untuk notifikasi aktivitas sensor RF Bridge.",
        "rf_bridge_warning": "Dikirim untuk notifikasi peringatan RF Bridge.",
        "esphome_panel_command_result": "Dikirim saat perintah panel ESPHome melaporkan hasil.",
        "vacation_schedule_run": "Dikirim saat jadwal liburan berjalan.",
        "alarm_scheduler_run": "Dikirim saat jadwal alarm berjalan.",
        "action_schedule_run": "Dikirim saat jadwal tindakan berjalan.",
        "alarm_escalation": "Dikirim saat eskalasi alarm terpicu setelah alarm tetap terpicu.",
        "sos_escalation": "Dikirim saat eskalasi SOS terpicu setelah insiden tetap aktif.",
        "duress_escalation": "Dikirim saat eskalasi paksaan terpicu setelah insiden paksaan tetap aktif.",
        "alarm_triggered_actionable": "Dikirim saat alarm memasuki status terpicu dan tombol tindakan diaktifkan.",
        "sos_incident_created_actionable": "Dikirim saat insiden darurat SOS dibuat dan tombol tindakan diaktifkan.",
        "duress_incident_created_actionable": "Dikirim saat insiden paksaan dibuat dan tombol tindakan diaktifkan.",
        "notification_action_result": "Dikirim setelah tindakan notifikasi diterima atau ditolak.",
        "alarm_action_disarm_accepted": "Dikirim ke perangkat yang bertindak saat matikan siaga melalui notifikasi berhasil.",
        "alarm_action_disarm_rejected": "Dikirim ke perangkat yang bertindak saat matikan siaga melalui notifikasi ditolak.",
        "sos_action_clear_accepted": "Dikirim ke perangkat yang bertindak saat pengosongan SOS berhasil.",
        "sos_action_clear_rejected": "Dikirim ke perangkat yang bertindak saat pengosongan SOS ditolak.",
        "sos_action_acknowledge_accepted": "Dikirim ke perangkat yang bertindak saat pengakuan SOS berhasil.",
        "sos_action_acknowledge_rejected": "Dikirim ke perangkat yang bertindak saat pengakuan SOS ditolak.",
        "notification_action_expired": "Dikirim saat tindakan notifikasi tanpa PIN telah kedaluwarsa.",
        "notification_action_no_longer_applies": "Dikirim saat tindakan notifikasi tidak lagi cocok dengan status alarm atau insiden saat ini.",
        "alarm_still_triggered_reminder": "Dikirim saat alarm masih terpicu dan notifikasi pengingat diaktifkan.",
        "alarm_still_triggered_reminder_actionable": "Dikirim saat alarm masih terpicu dan notifikasi pengingat menyertakan tombol tindakan.",
        "sos_still_active_reminder": "Dikirim saat insiden SOS masih aktif dan notifikasi pengingat diaktifkan.",
        "sos_still_active_reminder_actionable": "Dikirim saat insiden SOS masih aktif dan notifikasi pengingat menyertakan tombol tindakan.",
        "duress_still_active_reminder": "Dikirim saat insiden paksaan masih aktif dan notifikasi pengingat diaktifkan.",
        "duress_still_active_reminder_actionable": "Dikirim saat insiden paksaan masih aktif dan notifikasi pengingat menyertakan tombol tindakan.",
        "entry_delay_started": "Dikirim saat sensor terlindungi memulai jeda masuk sebelum alarm sepenuhnya terpicu.",
        "entry_delay_started_actionable": "Dikirim saat jeda masuk dimulai dan tombol tindakan diaktifkan.",
        "entry_delay_action_disarm_accepted": "Dikirim ke perangkat yang bertindak saat matikan siaga jeda masuk berhasil.",
        "entry_delay_action_disarm_rejected": "Dikirim ke perangkat yang bertindak saat matikan siaga jeda masuk ditolak.",
        "phone_departure_quick_arm_prompt": "Dikirim ke perangkat keberangkatan yang dikonfigurasi saat profil meminta persetujuan Siaga Cepat.",
        "smart_arm_confirmation": "Dikirim ke ponsel yang dapat menyiagakan saat pemicu Siaga Cerdas mewajibkan konfirmasi.",
        "phone_departure_arm_success": "Dikirim saat permintaan siaga keberangkatan ponsel berhasil.",
        "phone_departure_arm_blocked": "Dikirim saat permintaan siaga keberangkatan ponsel diblokir, misalnya saat alarm sudah siaga.",
        "phone_departure_arm_failed": "Dikirim saat permintaan siaga keberangkatan ponsel gagal validasi normal.",
        "phone_departure_arm_skipped": "Dikirim saat profil keberangkatan ponsel sengaja melewati penyiagaan atau permintaan.",
        "arm_request_already_armed": "Dikirim saat permintaan siaga ditolak karena alarm sudah siaga.",
        "sensor_tamper": "Dikirim saat sensor MQTT melaporkan sabotase.",
        "sensor_battery_low": "Dikirim saat sensor MQTT melaporkan baterai lemah.",
        "sensor_offline": "Dikirim saat sensor MQTT melaporkan offline atau berhenti mengirim pesan lebih lama dari waktu supervisinya.",
        "alarm_action_silence_accepted": "Dikirim ke perangkat yang bertindak saat membungkam sirene dari notifikasi berhasil.",
        "alarm_action_silence_rejected": "Dikirim ke perangkat yang bertindak saat membungkam sirene dari notifikasi gagal.",
        "armed_with_open_sensors": "Dikirim saat alarm disiagakan sementara pintu, jendela, atau kontak masih terbuka.",
        "user_absence_started": "Dikirim ke ponsel milik orang yang tidak hadir saat ketidakhadirannya dimulai atau waktu berakhirnya berubah. Placeholder teks-sampai berbunyi \"sampai\" ditambah waktu berakhir, atau \"sampai ada yang mengakhiri ketidakhadiran Anda\".",
        "user_absence_ended": "Dikirim ke ponsel milik orang tersebut saat ketidakhadirannya berakhir atau kedaluwarsa.",
        "tag_used": "Dikirim ke administrator saat seseorang menggunakan tag yang diatur untuk memberi tahu mereka."
      },
      "actionable": {
        "title": "Dapat ditindaklanjuti",
        "description": "Tambahkan tombol notifikasi seluler opsional untuk peristiwa alarm dan SOS/Paksaan. Notifikasi yang ada tidak berubah selama ini dinonaktifkan.",
        "defaultOff": "Nonaktif secara default. Aktifkan ini hanya untuk perangkat aplikasi seluler tepercaya. Tindakan yang dilindungi PIN tetap valid dan diperiksa terhadap status alarm atau SOS saat ini ketika diketuk.",
        "enable": "Aktifkan notifikasi yang dapat ditindaklanjuti",
        "enableHelp": "Mengizinkan RUBISE melampirkan tombol tindakan aman ke notifikasi seluler yang dipilih.",
        "openUri": "Buka URI RUBISE",
        "openUriHelp": "URI yang dipakai tindakan Buka RUBISE, misalnya /lovelace atau jalur dasbor.",
        "openRubise": "Tampilkan tindakan Buka RUBISE",
        "requireUnlock": "Wajibkan buka kunci perangkat jika didukung",
        "expiration": "Usia tindakan maksimum (detik)",
        "expirationHelp": "Gunakan 0 untuk tanpa batas waktu, atau 60 hingga 604800 detik. Tombol tetap sekali pakai dan hanya berfungsi selama insiden, status alarm, penetapan perangkat, dan izin pengguna yang sama masih berlaku.",
        "display": {
          "title": "Tampilan notifikasi yang dapat ditindaklanjuti",
          "description": "Mengatur cara notifikasi alarm dan SOS yang dapat ditindaklanjuti muncul di perangkat seluler. Mode penggantian hanya memengaruhi notifikasi yang terlihat; tidak mencabut tindakan lama yang dilindungi PIN.",
          "mode": "Mode tampilan notifikasi yang dapat ditindaklanjuti",
          "compatibility": "Mode kompatibilitas",
          "compatibilityDescription": "Pertahankan perilaku notifikasi saat ini. Kompatibilitas terbaik dan default untuk sistem yang ada.",
          "replace_per_incident": "Ganti per insiden",
          "replace_per_incidentDescription": "Gunakan satu notifikasi yang dapat ditindaklanjuti dan terlihat per insiden alarm atau SOS. Pembaruan jeda masuk, terpicu, pengingat, dan eskalasi menggantikan notifikasi insiden sebelumnya di aplikasi seluler yang didukung.",
          "clear_then_replace": "Hapus lalu ganti",
          "clear_then_replaceDescription": "Hapus notifikasi insiden terlihat sebelumnya sebelum mengirim yang diperbarui. Gunakan hanya jika Ganti per insiden tidak andal di perangkat Android Anda.",
          "warning": "Ini hanya memengaruhi tampilan notifikasi. Tindakan yang dilindungi PIN dari notifikasi lama tetap memerlukan PIN yang valid dan dievaluasi terhadap status alarm atau SOS saat ini."
        },
        "alarm": {
          "title": "Tindakan alarm terpicu",
          "description": "Menambahkan tindakan aman ke notifikasi alarm terpicu. Matikan siaga selalu meminta PIN dan melewati alur alarm normal.",
          "enable": "Aktifkan tindakan alarm",
          "enableHelp": "Lampirkan tindakan ke notifikasi alarm terpicu.",
          "disarmWithPin": "Tampilkan Matikan siaga dengan PIN",
          "pinSafety": "Matikan siaga dari notifikasi tidak pernah melewati validasi PIN atau penguncian. Tindakan yang dilindungi PIN tetap dapat dipakai dari notifikasi lama, tetapi selalu dijalankan terhadap status alarm saat ini.",
          "reminderActions": "Tampilkan tindakan pada pengingat alarm",
          "silenceSiren": "Bungkam sirene (alarm tetap terpicu; setiap panel RUBISE menjadi senyap dan otomatisasi menerima peristiwa)",
          "falseAlarm": "Tandai alarm palsu (mematikan siaga dan mencatat insiden sebagai alarm palsu)"
        },
        "sos": {
          "title": "Tindakan SOS / Paksaan",
          "description": "Menambahkan tindakan akui, hapus, dan buka ke notifikasi SOS/Paksaan. Hapus tetap dilindungi oleh kebijakan yang dikonfigurasi.",
          "enable": "Aktifkan tindakan SOS / Paksaan",
          "enableHelp": "Lampirkan tindakan ke notifikasi insiden SOS/Paksaan.",
          "acknowledge": "Tampilkan tindakan Akui",
          "acknowledgePolicy": "Kebijakan pengakuan",
          "acknowledgePolicyHelp": "Pilih apakah mengakui dari notifikasi memerlukan PIN admin.",
          "clear": "Tampilkan tindakan Hapus",
          "clearPolicy": "Kebijakan pengosongan",
          "clearPolicyHelp": "Pilih bagaimana notifikasi diizinkan menghapus insiden aktif.",
          "trustedDevices": "Perangkat pengosongan tepercaya",
          "trustedDevicesHelp": "Hanya perangkat seluler terpilih yang dapat menghapus tanpa PIN admin. Gunakan seperlunya.",
          "noMobileDevices": "Tidak ada perangkat notifikasi aplikasi seluler yang dikonfigurasi.",
          "safety": "Paksaan senyap tetap tenang di tampilan normal. Tindakan SOS dengan PIN admin tetap tahan lama dan berlaku untuk insiden saat ini; tindakan tepercaya tanpa PIN tetap dibatasi pada insiden aslinya.",
          "reminderActions": "Tampilkan tindakan pada pengingat SOS / Paksaan"
        },
        "policies": {
          "no_pin": "Tanpa PIN",
          "admin_pin": "PIN admin diperlukan",
          "trusted_device_no_pin": "Perangkat tepercaya, tanpa PIN",
          "disabled": "Nonaktif"
        },
        "confirmations": {
          "title": "Konfirmasi hasil tindakan",
          "description": "Setelah tindakan notifikasi diproses, RUBISE dapat mengirim konfirmasi upaya terbaik kembali ke perangkat yang mengetuknya.",
          "enable": "Aktifkan konfirmasi hasil tindakan",
          "enableHelp": "Konfirmasi dikirim hanya ke perangkat yang bertindak dan tidak pernah menyertakan teks PIN yang dikirim.",
          "accepted": "Kirim konfirmasi diterima",
          "rejected": "Kirim konfirmasi ditolak",
          "expired": "Kirim konfirmasi kedaluwarsa atau tidak lagi berlaku",
          "silentDuressStyle": "Gaya konfirmasi paksaan senyap",
          "silentDuressStyleHelp": "Pilih seberapa rinci informasi yang dikirim saat tindakan paksaan senyap berhasil.",
          "bestEffort": "Pengiriman konfirmasi bersifat upaya terbaik. Tidak pernah membatalkan tindakan yang telah selesai jika notifikasi konfirmasi gagal.",
          "styles": {
            "none": "Tanpa konfirmasi",
            "generic": "Konfirmasi generik",
            "full": "Detail darurat lengkap"
          }
        },
        "entryDelay": {
          "title": "Tindakan jeda masuk",
          "description": "Menambahkan tindakan aman ke peringatan jeda masuk pra-alarm. Ini dikirim sebelum alarm sepenuhnya terpicu.",
          "enable": "Aktifkan tindakan jeda masuk",
          "enableHelp": "Lampirkan tindakan ke notifikasi peringatan jeda masuk.",
          "disarmWithPin": "Tampilkan Matikan siaga dengan PIN",
          "pinSafety": "Matikan siaga jeda masuk selalu meminta PIN dan memakai alur alarm normal. Tindakan PIN lama diterima hanya jika status saat ini dan validasi PIN mengizinkannya."
        },
        "secureDevice": {
          "unassigned": "Belum ditetapkan",
          "profiles": {
            "personal": "Pribadi",
            "notification_only": "Hanya Notifikasi",
            "shared_alarm_interface": "Panel Alarm"
          },
          "policies": {
            "secure_device": "Persetujuan perangkat aman",
            "secure_device_with_pin_fallback": "Perangkat aman, dengan cadangan PIN",
            "rubise_pin": "PIN RUBISE"
          },
          "notConfigured": "PIN atau hanya notifikasi",
          "openCredentialManager": "Kelola penetapan perangkat",
          "configured": "Persetujuan aman dikonfigurasi",
          "title": "Otorisasi tindakan terlindungi",
          "globalPolicy": "Kebijakan tindakan terlindungi global",
          "policyHelp": {
            "rubise_pin": "Pertahankan alur PIN RUBISE inline yang ada.",
            "secure_device": "Tawarkan hanya tombol persetujuan aman sekali pakai ke perangkat pribadi yang siap dan ditetapkan.",
            "secure_device_with_pin_fallback": "Utamakan persetujuan perangkat aman; hasilkan alur PIN yang ada saat kemampuan atau kesiapan tidak tersedia."
          },
          "sosUnchanged": "Pengakuan dan pengosongan SOS tetap memakai kebijakan PIN atau perangkat tepercaya secara eksplisit yang ada.",
          "description": "Pilih default seluruh sistem untuk tindakan alarm. Penetapan perangkat, profil penggunaan, kemampuan, dan penimpaan per tindakan dikelola di Pengelola Kredensial."
        }
      },
      "rulesPanel": {
        "title": "Aturan Notifikasi",
        "description": "Pilih siapa yang menerima peristiwa notifikasi alarm, SOS, sensor, dan sistem. Konfigurasikan pengingat berulang untuk peristiwa yang belum terselesaikan.",
        "eventRouting": "Perutean peristiwa",
        "repeatPolicies": "Kebijakan ulang / pengingat",
        "reminderPolicy": "Kebijakan pengingat masih terpicu",
        "reminderPolicyDescription": "Kirim notifikasi tindak lanjut saat status alarm atau SOS belum terselesaikan.",
        "remindersAreFollowUps": "Pengingat bukan peristiwa alarm baru. Pengingat adalah notifikasi tindak lanjut untuk status alarm atau SOS yang belum terselesaikan.",
        "diagnostics": "Diagnostik aturan",
        "diagnosticsDescription": "Jumlah cepat untuk konfigurasi perutean saat ini.",
        "routingCount": "{count} rute peristiwa",
        "enabledDevicesCount": "{count} perangkat aktif",
        "followsRule": "Mengikuti “{rule}” sampai Anda mengubahnya.",
        "phoneChoices": "Di ponsel orang",
        "safetyLocked": "Peringatan keselamatan: selalu aktif. Ponsel hanya dapat menghentikan semua peringatan.",
        "alwaysOn": "Selalu aktif (orang tidak dapat mematikannya)",
        "whoCanTurnOn": "Siapa lagi yang dapat mengaktifkannya",
        "optIn": {
          "anyone": "Siapa saja",
          "admins": "Hanya administrator",
          "none": "Tidak ada"
        },
        "ringThrough": "Peringatan melalui Senyap dan Jangan Ganggu",
        "ringThroughHelp": "Menembus Senyap dan Jangan Ganggu pada ponsel. Setiap ponsel RUBISE tetap mengikuti pengaturannya sendiri: getar tetap getar."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Pengingat aktivitas masih terpicu",
          "description": "Setelah jeda ulang, kirim pengingat selama alarm masih terpicu."
        },
        "activityGateDescription": "Mode berbasis aktivitas menunggu aktivitas sensor baru setelah jeda ulang. Mode pewaktu mengirim saat jeda ulang berakhir selama alarm masih terpicu. Gunakan Eskalasi untuk memberi tahu target tambahan atau menjalankan otomatisasi.",
        "requireNewSensorEvent": "Wajibkan aktivitas sensor baru",
        "requireNewSensorEventDescription": "Jika diaktifkan, pengingat dikirim hanya setelah aktivitas sensor baru terjadi setelah jeda ulang. Matikan ini untuk mengirim pengingat berbasis pewaktu selama alarm masih terpicu.",
        "useWatchdogDelay": "Gunakan batas waktu pemicu sebagai jeda ulang",
        "useWatchdogDelayDescription": "Gunakan batas waktu pemicu mode siaga sebagai jeda ulang pengingat aktivitas.",
        "customDelay": "Jeda ulang pengingat aktivitas",
        "customDelayDescription": "Aktivitas sensor baru harus terjadi setelah waktu ini berlalu sejak alarm terpicu, atau sejak pengingat aktivitas sebelumnya.",
        "actionableReminder": "Pengingat yang dapat ditindaklanjuti",
        "actionableReminderDescription": "Saat notifikasi yang dapat ditindaklanjuti diaktifkan, pengingat dapat menyertakan tindakan yang didukung. Pengingat itu sendiri tetap dikendalikan oleh tab ini.",
        "actionableReminderActive": "Notifikasi pengingat akan menyertakan tombol tindakan baru saat dikirim ke perangkat seluler yang didukung."
      },
      "individualDevices": "Perangkat individual",
      "history": {
        "title": "Riwayat",
        "heading": "Riwayat Notifikasi",
        "description": "Upaya pengiriman notifikasi terbaru dari RUBISE Home Alarm. Catatan disimpan hingga 7 hari dan dibersihkan otomatis.",
        "retention": "Retensi",
        "retentionDays": "{days} hari",
        "retentionHelp": "Riwayat notifikasi adalah riwayat pemecahan masalah pengiriman jangka pendek, bukan penyimpanan insiden permanen.",
        "storeMessagePreview": "Simpan pratinjau pesan notifikasi di riwayat",
        "storeMessagePreviewWarning": "Pratinjau pesan dapat berisi informasi alarm dan rumah tangga. Biarkan ini nonaktif kecuali Anda memerlukan pemecahan masalah pengiriman.",
        "retry": "Coba lagi",
        "clearHistory": "Hapus riwayat notifikasi",
        "clearHistoryConfirm": "Hapus riwayat notifikasi? Riwayat Alarm, riwayat SOS, insiden, dan pengaturan notifikasi tidak terpengaruh.",
        "clearHistoryDone": "Riwayat notifikasi dihapus.",
        "clearHistoryFailed": "Gagal menghapus riwayat notifikasi.",
        "settingsSaved": "Pengaturan riwayat notifikasi disimpan.",
        "settingsFailed": "Gagal menyimpan pengaturan riwayat notifikasi.",
        "last24Hours": "24 jam terakhir",
        "last2Days": "2 hari terakhir",
        "last3Days": "3 hari terakhir",
        "last7Days": "7 hari terakhir",
        "customRange": "Rentang kustom",
        "timeRange": "Rentang waktu",
        "destinationDevice": "Perangkat tujuan",
        "destinationGroup": "Grup tujuan",
        "result": "Hasil",
        "categoryFilter": "Kategori",
        "allDevices": "Semua perangkat",
        "allGroups": "Semua grup",
        "allResults": "Semua hasil",
        "allCategories": "Semua kategori",
        "clearFilters": "Hapus filter",
        "loadMore": "Muat lebih banyak",
        "noRecords": "Tidak ada upaya notifikasi dalam rentang waktu ini. Kirim notifikasi uji atau tunggu peristiwa RUBISE berikutnya.",
        "noMatches": "Tidak ada notifikasi yang cocok dengan filter ini.",
        "historyUnavailable": "Riwayat notifikasi sementara tidak tersedia. RUBISE tetap dapat mengirim notifikasi seperti biasa.",
        "unknownDestination": "Tujuan tidak dikenal",
        "viaGroup": "melalui {group}",
        "viewDetails": "Lihat",
        "directDevice": "Perangkat langsung",
        "defaultSeverity": "Default perangkat",
        "detailTitle": "Notifikasi {status}",
        "messagePreview": "Pratinjau pesan",
        "column": {
          "time": "Waktu",
          "result": "Hasil",
          "destination": "Tujuan",
          "reason": "Alasan",
          "category": "Kategori",
          "delivery": "Pengiriman",
          "details": "Detail"
        },
        "status": {
          "accepted": "Diterima",
          "failed": "Gagal",
          "skipped": "Dilewati",
          "pending": "Tertunda",
          "interrupted": "Terputus"
        },
        "resultHelp": {
          "accepted": "Home Assistant menerima permintaan layanan notifikasi.",
          "failed": "RUBISE tidak dapat mengirimkan permintaan notifikasi dengan berhasil.",
          "skipped": "RUBISE sengaja tidak mengirimkan notifikasi ini.",
          "pending": "Permintaan notifikasi belum mencapai hasil akhir.",
          "interrupted": "RUBISE dimulai ulang atau dimuat ulang sebelum hasil akhir diketahui."
        },
        "category": {
          "alarm_lifecycle": "Siklus alarm",
          "actionable_alarm": "Alarm yang dapat ditindaklanjuti",
          "sos_duress": "SOS / Paksaan",
          "sensor_alerts": "Peringatan Sensor",
          "temporary_access": "Akses sementara",
          "phone_departure": "Penyiagaan keberangkatan ponsel",
          "system": "Sistem",
          "test": "Uji"
        },
        "detail": {
          "result": "Hasil",
          "time": "Waktu",
          "destination": "Tujuan",
          "originalRoute": "Rute asli",
          "category": "Kategori",
          "reason": "Alasan",
          "severity": "Tingkat keparahan",
          "deliveryBehavior": "Perilaku pengiriman",
          "language": "Bahasa",
          "actionable": "Dapat ditindaklanjuti",
          "availableActions": "Tindakan tersedia",
          "sourceEvent": "Peristiwa sumber",
          "failureReason": "Alasan kegagalan",
          "messagePreview": "Pratinjau pesan",
          "sendAttemptedAt": "Upaya kirim",
          "haAcceptedAt": "Home Assistant menerima",
          "deviceDelivery": "Konfirmasi pengiriman perangkat",
          "receipt": "Tanda terima Companion",
          "interaction": "Interaksi",
          "messageEditorScope": "Cakupan Editor Pesan",
          "effectiveNotificationMode": "Mode perangkat efektif",
          "alarmMode": "Snapshot mode siaga",
          "modeNotificationSeverity": "Tingkat keparahan notifikasi mode",
          "requestedDeliveryBehavior": "Perilaku pengiriman yang diminta",
          "effectiveDeliveryBehavior": "Perilaku pengiriman efektif",
          "deliveryResolutionSource": "Diselesaikan dari",
          "authorizationMethod": "Metode otorisasi",
          "authorizationResult": "Hasil otorisasi",
          "authorizationReason": "Alasan otorisasi",
          "assignedUser": "Pengguna yang ditetapkan"
        },
        "reason": {
          "alarmTriggered": "Alarm dipicu oleh {sensor_name}",
          "entryDelay": "Jeda masuk dimulai untuk {sensor_name}",
          "stillTriggeredActivity": "Alarm telah terpicu selama {minutes} menit",
          "alarmEscalation": "Eskalasi alarm untuk alarm terpicu yang belum terselesaikan",
          "sos": "Notifikasi insiden SOS / Paksaan",
          "sensorAlert": "Aturan Peringatan Sensor {rule_name}",
          "temporaryAccess": "Notifikasi akses sementara untuk {user_name}",
          "locationAutoArm": "Notifikasi penyiagaan keberangkatan ponsel untuk {profile_name}",
          "test": "Notifikasi uji",
          "system": "Notifikasi sistem"
        },
        "sentAt": "Dikirim ke Home Assistant pada {time}",
        "acceptedAt": "Home Assistant menerima pada {time}",
        "notSent": "Tidak terkirim",
        "notAccepted": "Belum diterima",
        "deviceDelivery": {
          "not_available": "Tidak ada tanda terima pengiriman perangkat untuk target ini. Home Assistant menerima permintaan, tetapi RUBISE tidak dapat membuktikan ponsel menampilkannya.",
          "not_confirmed": "Tidak dikonfirmasi oleh perangkat.",
          "confirmed": "Dikonfirmasi oleh perangkat.",
          "failed": "Pengiriman perangkat gagal."
        },
        "receiptThreshold": "Batas waktu tanda terima (menit)",
        "receiptThresholdHelp": "Setelah waktu ini, notifikasi seluler yang diterima tanpa tanda terima Companion ditampilkan sebagai tidak ada tanda terima teramati. Rentang yang diizinkan: 5–60 menit.",
        "receiptUntil": "menunggu sampai {time}",
        "receiptState": {
          "not_requested": "Tanda terima tidak diminta.",
          "awaiting_receipt": "Menunggu tanda terima Companion.",
          "receipt_confirmed": "Tanda terima Companion dikonfirmasi.",
          "receipt_confirmed_late": "Tanda terima Companion dikonfirmasi setelah batas waktu.",
          "receipt_event_unmatched": "Peristiwa tanda terima Companion terlihat tetapi tidak cocok.",
          "no_receipt_observed": "Tidak ada tanda terima Companion teramati.",
          "unsupported": "Pelacakan tanda terima tidak didukung untuk target ini."
        },
        "receiptMatch": {
          "device_alias": "perangkat cocok",
          "no_device_id": "cocok tanpa id perangkat",
          "token_only": "cocok melalui token tanda terima",
          "fallback_correlation": "cocok melalui metadata notifikasi",
          "fallback_content": "cocok melalui isi notifikasi",
          "fallback_message": "cocok melalui pesan notifikasi"
        },
        "receiptDiagnosticsTitle": "Peristiwa tanda terima Companion terbaru tidak dapat dicocokkan.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Ponsel memancarkan peristiwa tanda terima, tetapi RUBISE tidak dapat mencocokkannya dengan satu catatan notifikasi.",
          "unmatched_cleared_event": "Ponsel memancarkan peristiwa dihapus, tetapi RUBISE tidak dapat mencocokkannya dengan satu catatan notifikasi.",
          "ambiguous_tokenless_receipt": "Peristiwa tanda terima tidak menyertakan token pengiriman dan cocok dengan lebih dari satu notifikasi yang tertunda.",
          "receipt_not_requested": "Peristiwa cocok dengan notifikasi yang tidak meminta tanda terima Companion."
        },
        "interactionState": {
          "none": "Tidak ada tindakan notifikasi yang dipakai.",
          "action_used": "Tindakan notifikasi dipakai.",
          "notification_cleared": "Notifikasi dihapus."
        },
        "deliveryBehavior": {
          "device_default": "Default perangkat",
          "info": "Info",
          "warning": "Peringatan",
          "critical": "Kritis",
          "emergency": "Darurat",
          "rule_severity": "Tingkat keparahan aturan"
        },
        "notificationMode": {
          "silent": "Senyap",
          "vibrate": "Getar",
          "sound": "Suara"
        },
        "messageEditorScope": {
          "device": "Perangkat",
          "language": "Bahasa",
          "event": "Peristiwa"
        },
        "resolutionSource": {
          "device_default": "Default perangkat notifikasi",
          "message_editor_rule_severity": "Tingkat keparahan aturan Editor Pesan",
          "fallback_device_default": "Cadangan default perangkat yang aman",
          "message_editor_language": "Penimpaan bahasa Editor Pesan",
          "arm_mode": "Snapshot insiden mode siaga",
          "arm_mode_device_default": "Kebijakan default perangkat mode siaga",
          "message_editor_event": "Penimpaan peristiwa Editor Pesan",
          "message_editor_device": "Penimpaan perangkat Editor Pesan",
          "message_editor_device_default": "Default perangkat eksplisit Editor Pesan"
        },
        "authorizationResults": {
          "accepted": "Diterima",
          "rejected": "Ditolak"
        },
        "authorizationMethods": {
          "secure_device": "Persetujuan perangkat aman",
          "trusted_device": "Perangkat tepercaya secara eksplisit",
          "rubise_pin": "PIN RUBISE"
        }
      },
      "compatibility": {
        "targetType": "Jenis target",
        "targetTypes": {
          "generic": "Target notifikasi",
          "mobileApp": "Aplikasi Seluler",
          "eventOutput": "Output Peristiwa",
          "html5Push": "Push Browser (HTML5)",
          "notifyEntity": "Entitas notify",
          "legacyNotifyService": "Layanan notify lama"
        },
        "outputMode": "Mode output",
        "payloadPreset": "Preset payload",
        "payloadProfile": "Profil payload",
        "addEventOutput": "Tambah Output Peristiwa",
        "capabilityCount": "{{count}} kemampuan",
        "capabilitiesTitle": "Kemampuan transpor",
        "addTarget": "Tambah target notifikasi",
        "eventOutputSummary": "Memicu peristiwa Home Assistant yang aman bagi privasi dalam mode {{mode}} memakai preset payload {{preset}}.",
        "capabilitiesHelp": "Pengaturan dibatasi pada fitur yang dapat diwakili target ini. Kontrol suara seluler, volume kritis, dan tindakan yang tidak didukung tidak diterapkan.",
        "eventOutputPrivacy": "Output Peristiwa menampilkan amplop terbatas yang aman bagi privasi. Output ini tidak pernah menyertakan PIN, token tindakan, kredensial, atau konfigurasi layanan notifikasi mentah.",
        "capabilityCount_one": "{{count}} kemampuan"
      },
      "targets": {
        "status": {
          "ready": "Siap",
          "disabled": "Nonaktif",
          "needs_attention": "Perlu perhatian"
        },
        "rubiseApp": "Aplikasi RUBISE",
        "assignedUser": "Ditetapkan ke {{user}}",
        "companionApp": "Aplikasi Companion"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Entitas HA",
          "manual": "Manual",
          "keypad": "Keypad",
          "card_gesture": "Gestur kartu",
          "esphome_panel": "Panel ESPHome",
          "pin": "PIN",
          "service": "Layanan",
          "test": "Uji",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart Alarm Card",
          "esphome": "ESPHome",
          "manual_test": "Uji panel konfigurasi"
        },
        "results": {
          "success": "Berhasil",
          "failure": "Kegagalan",
          "failed": "Gagal",
          "error": "Kesalahan",
          "accepted": "Diterima",
          "rejected": "Ditolak",
          "expired": "Kedaluwarsa",
          "cancelled": "Dibatalkan",
          "canceled": "Dibatalkan",
          "no_longer_applies": "Tidak lagi berlaku",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "PIN tidak valid",
          "pin_required": "PIN diperlukan",
          "code_required": "Kode diperlukan",
          "locked_out": "Terkunci",
          "lockout": "Terkunci",
          "permission_denied": "Izin ditolak",
          "not_allowed": "Tidak diizinkan",
          "already_disarmed": "Sudah tidak siaga",
          "already_armed": "Sudah siaga",
          "backend_error": "Kesalahan backend",
          "ha_unavailable": "Home Assistant tidak tersedia",
          "open_sensors": "Sensor terbuka",
          "location_fix_unconfirmed": "Lokasi tidak dapat dikonfirmasi"
        },
        "incident_types": {
          "duress": "Paksaan",
          "emergency": "Darurat",
          "sos_incident": "Insiden SOS",
          "duress_incident": "Insiden paksaan",
          "alarm_notification": "Notifikasi alarm",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "Jembatan MQTT",
      "description": "Jembatankan status RUBISE Home Alarm, peristiwa, perintah, dan peristiwa sensor opsional melalui MQTT Home Assistant.",
      "general": {
        "enable": "Aktifkan jembatan MQTT",
        "status": "Status MQTT",
        "baseTopic": "Topik dasar",
        "baseTopicHelp": "Dipakai sebagai awalan topik default. Topik kustom yang ada tidak ditimpa.",
        "qos": "QoS",
        "qosHelp": "Kualitas layanan MQTT: 0, 1, atau 2."
      },
      "publishing": {
        "title": "Penerbitan",
        "availability": "Terbitkan ketersediaan",
        "availabilityTopic": "Topik ketersediaan",
        "state": "Terbitkan status",
        "stateTopic": "Topik status",
        "status": "Terbitkan status lengkap",
        "statusTopic": "Topik status lengkap",
        "events": "Terbitkan peristiwa",
        "eventTopic": "Topik peristiwa",
        "sensorActivity": "Terbitkan aktivitas sensor",
        "sensorActivityHelp": "Menerbitkan aktivitas sensor yang dinormalisasi hanya saat diaktifkan.",
        "retainState": "Pertahankan status",
        "retainStateHelp": "Menyimpan status alarm sederhana terbaru untuk pelanggan baru.",
        "retainStatus": "Pertahankan status lengkap",
        "retainStatusHelp": "Menyimpan JSON status lengkap terbaru untuk pelanggan baru.",
        "retainEvents": "Pertahankan peristiwa"
      },
      "commands": {
        "title": "Perintah",
        "enable": "Aktifkan topik perintah",
        "enableHelp": "Mengizinkan payload MQTT meminta tindakan siaga/matikan siaga/status melalui validasi PIN yang ada.",
        "commandTopic": "Topik perintah",
        "requireCode": "Wajibkan PIN untuk perintah",
        "requireCodeHelp": "Disarankan. PIN tidak pernah dicatat atau diterbitkan.",
        "allowArmWithoutCode": "Izinkan siaga tanpa PIN",
        "allowArmWithoutCodeHelp": "Hanya berlaku saat persyaratan PIN dinonaktifkan.",
        "allowDisarmWithoutCode": "Izinkan matikan siaga tanpa PIN",
        "allowDisarmWithoutCodeHelp": "Sangat tidak dianjurkan kecuali broker dan jaringan Anda sepenuhnya tepercaya.",
        "publishResults": "Terbitkan hasil perintah",
        "publishResultsHelp": "Menerbitkan hasil diterima/ditolak tanpa mengekspos nilai PIN.",
        "commandResultTopic": "Topik hasil perintah",
        "allowedSources": "Sumber yang diizinkan",
        "allowedSourcesHelp": "Nama sumber dipisahkan koma. Biarkan kosong untuk mengizinkan sumber apa pun."
      },
      "sensors": {
        "title": "Sensor MQTT",
        "enableGeneric": "Aktifkan topik peristiwa sensor generik",
        "enableGenericHelp": "Menerima peristiwa sensor JSON ternormalisasi pada topik yang dikonfigurasi.",
        "sensorEventTopic": "Topik peristiwa sensor",
        "allowUnknown": "Izinkan sensor tidak dikenal",
        "allowUnknownHelp": "Sensor MQTT yang tidak dikenal dapat mencatat aktivitas hanya jika ini diaktifkan atau promosi otomatis diaktifkan.",
        "autoPromote": "Promosikan otomatis sensor tidak dikenal",
        "autoPromoteHelp": "Membuat catatan Pengelola Sensor untuk ID sensor MQTT baru.",
        "ignoreRetained": "Abaikan peristiwa sensor yang dipertahankan",
        "ignoreRetainedHelp": "Disarankan. Pesan sensor MQTT yang dipertahankan biasanya tidak boleh memicu alarm.",
        "enableBindings": "Aktifkan pengikatan sensor MQTT",
        "enableBindingsHelp": "Berlangganan pengikatan topik status MQTT Pengelola Sensor untuk sensor terkelola."
      },
      "discovery": {
        "title": "Penemuan / Lanjutan",
        "enable": "Aktifkan penemuan MQTT",
        "enableHelp": "Terbitkan konfigurasi penemuan MQTT opsional untuk konsumen eksternal atau instans Home Assistant sekunder.",
        "prefix": "Awalan penemuan",
        "publishAlarmPanel": "Terbitkan penemuan panel kontrol alarm",
        "publishBinarySensors": "Terbitkan penemuan biner sensor yang dikenal",
        "managedSensorSources": "Sumber sensor terkelola",
        "managedSensorSourcesHelp": "Penemuan MQTT menampilkan sensor terkelola RUBISE Home Alarm, termasuk RF Bridge, MQTT, ESPHome, terikat entitas HA, dan sensor yang ditambahkan manual.",
        "sourceMqtt": "Sensor MQTT",
        "sourceRfBridge": "Sensor RF Bridge",
        "sourceEsphome": "Sensor ESPHome",
        "sourceHaEntity": "Sensor terikat entitas HA",
        "sourceManual": "Sensor kustom / manual",
        "warning": "Penemuan MQTT ditujukan untuk konsumen MQTT eksternal atau instans Home Assistant sekunder. Ini dapat membuat entitas ganda jika diaktifkan di instans Home Assistant yang sama.",
        "publishSensorActivity": "Terbitkan topik status per sensor",
        "publishSensorActivityHelp": "Diperlukan agar sensor biner penemuan MQTT menerima pembaruan status ON/OFF.",
        "retainDiscovery": "Pertahankan konfigurasi penemuan",
        "retainDiscoveryHelp": "Disarankan agar konsumen eksternal mempertahankan konfigurasi penemuannya saat tersambung kembali.",
        "alarmPanelUnavailable": "Penemuan alarm tidak tersedia selama penanganan perintah masih memerlukan perilaku aman yang sadar PIN. Baru aman jika perintah MQTT diaktifkan dan siaga/matikan siaga sama-sama diizinkan tanpa PIN secara eksplisit.",
        "statusWarning": "Peringatan penemuan: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Penemuan panel alarm dilewati ({{value}}).",
          "binary_sensor_state_topics_disabled": "Penemuan sensor aktif tetapi topik status per sensor mati, jadi sensor yang ditemukan tidak akan diperbarui.",
          "skipped_rf_bridge_duplicates": "Sensor RF Bridge dilewati untuk menghindari entitas ganda: {{value}}.",
          "stale_discovery_clear_failed": "Konfigurasi penemuan lama tidak dapat dihapus.",
          "discovery_publish_failed": "Konfigurasi penemuan yang gagal diterbitkan: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Uji terbit",
        "reload": "Muat ulang jembatan MQTT",
        "publishDiscovery": "Terbitkan penemuan sekarang",
        "clearDiscovery": "Hapus konfigurasi penemuan"
      },
      "warnings": {
        "security": "Perintah MQTT dapat mengendalikan alarm. Aktifkan topik perintah hanya pada broker dan jaringan tepercaya.",
        "commands": "Perintah matikan siaga harus memerlukan PIN. Jangan pernah menerbitkan pesan perintah yang dipertahankan.",
        "retainedEvents": "Peristiwa yang dipertahankan dapat membingungkan pelanggan. Biarkan ini mati kecuali Anda tahu memerlukannya."
      },
      "status": {
        "available": "tersedia",
        "unavailable": "MQTT tidak tersedia",
        "disabled": "nonaktif",
        "subscriptions": "{{count}} langganan aktif",
        "lastError": "Kesalahan terakhir: {{error}}"
      },
      "errors": {
        "reloadFailed": "Pemuatan ulang jembatan MQTT gagal.",
        "testPublishFailed": "Uji terbit MQTT gagal.",
        "discoveryPublishFailed": "Penerbitan penemuan MQTT gagal.",
        "discoveryClearFailed": "Penghapusan penemuan MQTT gagal."
      },
      "tagReaders": {
        "help": "Pembaca Tag MQTT menerima pindaian dari topik MQTT yang dikonfigurasi. Pembaca mengidentifikasi pengguna lebih dulu; tindakan alarm apa pun tetap memakai alur alarm RUBISE normal.",
        "safety": "Pembaca tidak dikenal dan kredensial tidak dikenal diabaikan. Pesan pindaian MQTT yang dipertahankan ditolak dan tidak dihitung sebagai percobaan PIN gagal.",
        "saved": "Pembaca tag MQTT disimpan.",
        "deleted": "Pembaca tag MQTT dihapus.",
        "saveFailed": "Gagal menyimpan pembaca tag MQTT.",
        "deleteFailed": "Gagal menghapus pembaca tag MQTT.",
        "noTopic": "Tidak ada topik yang dikonfigurasi",
        "lastScan": "Pindaian terakhir: {{time}}",
        "name": "Nama pembaca",
        "topic": "Topik MQTT",
        "payloadFormat": "Format payload",
        "payloadFormats": {
          "plain": "Teks biasa",
          "json": "JSON"
        },
        "jsonPath": "Jalur JSON",
        "format": "Format kredensial",
        "formats": {
          "mqttUid": "UID MQTT",
          "nfcUid": "UID NFC",
          "rfidUid": "UID RFID",
          "externalUid": "UID eksternal"
        },
        "normalization": {
          "label": "Normalisasi UID",
          "raw": "Mentah",
          "upperHex": "Heks huruf besar",
          "lower": "Teks huruf kecil",
          "stripSeparators": "Hapus pemisah",
          "help": "Normalisasi nilai kredensial yang dipindai sebelum mencocokkan alias yang dikenal."
        },
        "operationMode": "Mode pembaca",
        "modes": {
          "authenticatePending": "Autentikasi tindakan tertunda",
          "identityOnly": "Hanya identifikasi",
          "directAction": "Tindakan langsung"
        },
        "authenticationPolicy": "Kebijakan autentikasi",
        "authPolicies": {
          "tagOnly": "Hanya tag",
          "tagThenPin": "Tag lalu PIN"
        },
        "directAction": "Tindakan langsung",
        "directActions": {
          "none": "Tanpa tindakan langsung",
          "armHome": "Siagakan di rumah",
          "armAway": "Siagakan keluar",
          "armNight": "Siagakan malam",
          "disarm": "Matikan siaga"
        },
        "cooldown": "Detik jeda ulang pindaian",
        "empty": "Belum ada pembaca tag MQTT yang dikonfigurasi.",
        "add": "Tambah pembaca tag MQTT",
        "subscriptionCount": "{{count}} langganan pembaca tag",
        "defaultName": "Pembaca tag MQTT",
        "readerIdentity": "Identitas pembaca",
        "scanFormat": "Format pindaian masuk",
        "authenticationBehavior": "Perilaku autentikasi",
        "safetyTiming": "Keselamatan dan waktu",
        "nameHelp": "Nama ramah yang ditampilkan di RUBISE Home Alarm.",
        "topicHelp": "Topik persis tempat pembaca ini menerbitkan pindaian tag.",
        "payloadFormatHelp": "Pilih apakah pembaca mengirim kredensial sebagai teks biasa atau di dalam payload JSON. Teks biasa memakai seluruh payload sebagai nilai kredensial.",
        "jsonPathHelp": "Bidang JSON yang berisi tag atau UID yang dipindai.",
        "formatHelp": "Cara RUBISE menafsirkan nilai kredensial dari pembaca ini.",
        "pendingActionHelp": "Pindaian yang berhasil mengotorisasi satu tindakan Smart Alarm Card yang diizinkan selama 30 detik. Panel terkelola juga dapat menampilkan tindakan lebih dulu lalu meminta pindaian.",
        "identityOnlyHelp": "Pindaian mengidentifikasi kredensial yang dikenal tetapi tidak mengubah status alarm.",
        "directActionHelp": "Pindaian dapat meminta tindakan yang dipilih melalui alur alarm normal.",
        "authenticationPolicyHelp": "Pilih apakah tag saja sudah cukup atau pembaca ini juga memerlukan PIN.",
        "modeReview": "Pembaca ini sebelumnya diatur ke “{{chosen}}” di sini, tetapi masih bekerja sebagai “{{current}}”. Mana yang Anda inginkan?",
        "useMode": "Gunakan: {{mode}}",
        "trustLimit": "Kepercayaan pembaca terlalu rendah untuk mode ini. Pindaian ditolak atau hanya mengidentifikasi orangnya.",
        "directActionSelectHelp": "Tindakan yang diminta saat pembaca ini dalam mode Tindakan langsung.",
        "cooldownHelp": "Abaikan pindaian berulang kredensial yang sama dari pembaca ini selama waktu ini.",
        "trust": {
          "trusted": "Tepercaya",
          "untrusted": "Tidak tepercaya",
          "enrollmentOnly": "Hanya pendaftaran"
        },
        "deleteReader": "Hapus pembaca"
      },
      "diagnostics": {
        "title": "Diagnostik MQTT",
        "description": "Periksa kesehatan jembatan, langganan, byte payload yang diterima, keputusan pengikatan, dan alur sensor tanpa mengubah status alarm.",
        "bridgeHealth": "Kesehatan jembatan",
        "bridge": "Jembatan MQTT",
        "bridgeEnabled": "Jembatan aktif",
        "haMqtt": "MQTT Home Assistant",
        "subscriptions": "Semua langganan",
        "bindingSubscriptions": "Topik pengikatan sensor",
        "tagSubscriptions": "Topik Pembaca Tag",
        "commandSubscription": "Langganan perintah",
        "lastMessage": "Pesan MQTT terakhir",
        "activeBindings": "Pengikatan sensor MQTT",
        "topic": "Topik",
        "expectedActive": "Diharapkan aktif/terbuka",
        "expectedInactive": "Diharapkan tidak aktif/tertutup",
        "lastResult": "Hasil terakhir",
        "inspect": "Periksa",
        "listenNext": "Dengarkan sekitar",
        "testPayload": "Payload uji",
        "openSensor": "Buka Sensor",
        "noBindings": "Tidak ada pengikatan status MQTT yang dikonfigurasi.",
        "liveInspector": "Pemeriksa pesan langsung",
        "listening": "Mendengarkan",
        "notListening": "Tidak mendengarkan",
        "scope": "Cakupan mendengarkan",
        "scopeConfigured": "Lalu lintas pengikatan yang dikonfigurasi",
        "scopeBinding": "Pengikatan yang dipilih dan topik di sekitarnya",
        "scopeAllRubise": "Semua lalu lintas topik dasar RUBISE",
        "binding": "Pengikatan sensor",
        "duration": "Durasi",
        "startListening": "Mulai mendengarkan",
        "stopListening": "Berhenti mendengarkan",
        "clear": "Hapus diagnostik",
        "listeningUntil": "Pendengar sementara berhenti pada {{time}}.",
        "noEvents": "Tidak ada pesan MQTT yang teramati di buffer diagnostik ini.",
        "dryRun": "Uji coba",
        "simulateRetained": "Evaluasi sebagai pesan yang dipertahankan",
        "evaluate": "Evaluasi",
        "wouldAccept": "Payload ini akan diterima.",
        "wouldReject": "Payload ini akan ditolak.",
        "noPublishNoAlarm": "Uji ini tidak menerbitkan MQTT, memperbarui sensor, atau memengaruhi alarm.",
        "rawPayload": "Payload mentah",
        "escapedPayload": "Payload yang di-escape",
        "hexPreview": "Byte heks",
        "payloadLength": "Panjang payload",
        "normalizedPayload": "Payload ternormalisasi",
        "expectedValues": "Nilai yang diharapkan",
        "mappingResult": "Hasil pemetaan",
        "generatedCommands": "Perintah uji siap salin",
        "windowsCmd": "Command Prompt Windows",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Command Prompt Windows tidak menghapus tanda kutip tunggal. Gunakan -m OPEN, bukan -m 'OPEN', atau apostrof menjadi bagian dari payload MQTT.",
        "retained": "dipertahankan",
        "notRetained": "tidak dipertahankan",
        "bindingMatched": "Pengikatan {{id}} cocok",
        "noBindingMatched": "Tidak ada pengikatan yang cocok dengan topik ini",
        "closestTopic": "Topik terkonfigurasi terdekat: {{topic}}",
        "sensitivePayloadHidden": "Payload sensitif disembunyikan",
        "loadFailed": "Gagal memuat diagnostik MQTT.",
        "listenFailed": "Gagal memulai pendengar diagnostik MQTT.",
        "stopFailed": "Gagal menghentikan pendengar diagnostik MQTT.",
        "evaluateFailed": "Gagal mengevaluasi payload MQTT ini.",
        "clearFailed": "Gagal menghapus diagnostik MQTT.",
        "health": {
          "healthy": "Sehat",
          "never_received": "Menunggu pesan pertama",
          "repeated_unmapped_payloads": "Payload tidak dipetakan",
          "subscription_missing": "Tidak berlangganan",
          "binding_conflict": "Konflik topik",
          "sensor_disabled": "Sensor dinonaktifkan",
          "binding_disabled": "Pengikatan dinonaktifkan"
        },
        "results": {
          "observed": "Teramati",
          "accepted": "Diterima",
          "rejected": "Ditolak",
          "passed": "Lolos",
          "failed": "Gagal",
          "changed": "Berubah",
          "unchanged": "Tidak berubah",
          "submitted": "Dikirim",
          "presentation_only": "Hanya presentasi",
          "not_reached": "Tidak tercapai",
          "not_run_dry_test": "Tidak dijalankan dalam uji coba",
          "absent": "Tidak ada",
          "ignored": "Diabaikan"
        },
        "reasons": {
          "invalid_payload": "Payload tidak dapat didekode atau diurai.",
          "payload_not_mapped": "Nilai ternormalisasi tidak cocok dengan nilai yang dikonfigurasi pengikatan ini.",
          "sensor_id_mismatch": "ID sensor topik bersama milik pengikatan lain.",
          "retained_message_ignored": "Kebijakan keselamatan pesan yang dipertahankan menolak pesan ini.",
          "topic_not_matched": "Topik tidak persis cocok dengan pengikatan yang dikonfigurasi.",
          "internal_error": "Alur pemrosesan sensor gagal dengan aman.",
          "duplicate_state": "Sensor mengulang status yang sudah dilaporkannya.",
          "auto_clear": "Sensor kembali normal setelah jeda normalnya.",
          "retrigger_suppressed": "Pengulangan peristiwa yang sama di dalam jendela pengulangan.",
          "retained_state_only": "Pesan yang dipertahankan menetapkan status saat ini tanpa memicu.",
          "state_field_absent": "Pesan tidak memiliki bidang status (misalnya pembaruan hanya baterai), jadi status sensor tidak berubah."
        },
        "stages": {
          "message_received": "Pesan diterima",
          "binding_match": "Topik cocok dengan pengikatan",
          "binding_enabled": "Pengikatan aktif",
          "payload_decode": "Dekode UTF-8",
          "retained_policy": "Kebijakan pesan yang dipertahankan",
          "payload_parse": "Penguraian payload",
          "sensor_id_match": "ID sensor topik bersama",
          "normalization": "Normalisasi",
          "payload_mapping": "Pemetaan payload",
          "activity_coalescing": "Penggabungan riwayat aktivitas",
          "sensor_pipeline": "Alur sensor kanonis",
          "state_field": "Bidang status",
          "payload_size": "Ukuran payload"
        },
        "pipelineResult": "Alur sensor",
        "submittedToPipeline": "Dikirim ke alur sensor alarm normal",
        "notSubmittedToPipeline": "Tidak dikirim",
        "overviewHelp": "Periksa langganan pengikatan sensor, hasil pemetaan terbaru, dan diagnostik payload yang aman.",
        "openDiagnostics": "Buka Diagnostik",
        "identicalRepeated": "{{count}} pesan ditolak yang identik teramati; ditampilkan sebagai satu catatan diagnostik terbatas.",
        "qos": "QoS",
        "scopeTopic": "Satu topik",
        "durationMinutes": "{{count}} mnt"
      }
    },
    "mqttManager": {
      "title": "Pengelola MQTT",
      "subtitle": "Konfigurasikan Jembatan MQTT opsional untuk penerbitan status, perintah aman, penerimaan peristiwa sensor, pengikatan per sensor, dan Penemuan.",
      "sections": {
        "overview": "Ringkasan",
        "publishing": "Penerbitan",
        "commands": "Perintah",
        "sensors": "Sensor",
        "discovery": "Penemuan",
        "advanced": "Lanjutan",
        "tagReaders": "Pembaca Tag",
        "help": "Bantuan",
        "diagnostics": "Diagnostik"
      },
      "fields": {
        "securityEvents": "Terbitkan peristiwa keamanan",
        "integrationEvents": "Terbitkan peristiwa integrasi",
        "schema": "Skema MQTT",
        "topicSummary": "Ringkasan topik",
        "commandExample": "Contoh perintah",
        "sensorEventExample": "Contoh peristiwa sensor"
      },
      "warnings": {
        "mqttUnavailable": "Untuk menyediakan MQTT, konfigurasikan integrasi MQTT Home Assistant dengan broker, lalu gunakan Muat ulang jembatan MQTT di sini.",
        "commandTopicEnabled": "Perintah MQTT dapat mengendalikan alarm. Gunakan ini hanya dengan broker dan jaringan tepercaya.",
        "commandsWithoutPin": "Perintah tanpa PIN kurang aman. Wajibkan PIN kecuali sumbernya sepenuhnya tepercaya.",
        "disarmWithoutPin": "Matikan siaga tanpa PIN tidak aman kecuali broker dan jaringan Anda benar-benar tepercaya.",
        "genericSensorEvents": "Peristiwa sensor MQTT generik masuk ke alur sensor alarm normal.",
        "unknownSensors": "Sensor MQTT yang tidak dikenal diizinkan. Tinjau nama sumber dan ID dengan cermat.",
        "autoPromoteSensors": "Promosi otomatis dapat membuat sensor terkelola dari ID MQTT baru.",
        "retainEvents": "Pesan peristiwa yang dipertahankan dapat membingungkan pelanggan dan biasanya sebaiknya tetap nonaktif.",
        "discoveryEnabled": "Penemuan MQTT bersifat lanjutan dan dapat membuat entitas ganda di instans Home Assistant ini."
      },
      "actions": {
        "openMqttManager": "Buka Pengelola MQTT",
        "openSensors": "Konfigurasikan pengikatan sensor di Sensor"
      },
      "status": {
        "bridge": "Jembatan MQTT",
        "baseTopic": "Topik dasar",
        "stateTopic": "Topik status",
        "commandTopic": "Topik perintah",
        "genericSensorTopic": "Topik sensor generik",
        "sensorBindings": "Pengikatan sensor",
        "discovery": "Penemuan",
        "reloaded": "Pemuatan ulang jembatan MQTT diminta.",
        "testPublished": "Uji terbit MQTT diminta.",
        "discoveryPublished": "Penerbitan penemuan MQTT diminta.",
        "discoveryCleared": "Penghapusan penemuan MQTT diminta."
      },
      "help": {
        "commands": {
          "summary": "Nilai PIN tidak pernah diterbitkan kembali oleh RUBISE Home Alarm. Payload perintah divalidasi oleh logika alarm yang ada.",
          "title": "Perintah dan hasil perintah",
          "description": "Berlangganan ke topik hasil terlebih dahulu, lalu terbitkan permintaan. Perintah yang didukung adalah PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS, dan DISARM.",
          "choose": "Contoh perintah",
          "code": "PIN pengguna RUBISE disimpan sebagai string berkutip agar nol di depan dipertahankan. PING dan STATUS tidak memerlukannya.",
          "requestId": "Nilai korelasi buatan klien yang disalin ke hasil perintah.",
          "source": "Nama klien stabil yang dipakai dalam konteks audit dan filter Sumber yang diizinkan opsional.",
          "resultsTitle": "Penanganan hasil",
          "results": "accepted melaporkan apakah RUBISE menerapkan permintaan. Hasil yang ditolak menyertakan alasan aman dan status penguncian saat ini.",
          "enabled": "Langganan perintah saat ini diaktifkan.",
          "disabled": "Langganan perintah saat ini dinonaktifkan. Aktifkan di Perintah sebelum menguji.",
          "denials": "Alasan penolakan umum meliputi invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed, dan retained_message_ignored."
        },
        "sensors": "sensor_event generik menerima JSON ternormalisasi. Pengikatan MQTT per sensor dikonfigurasi pada setiap sensor terkelola di tab Sensor.",
        "advanced": "Nilai-nilai ini ditampilkan untuk klien MQTT dan diagnostik. Nilai data, kunci mode, nama peristiwa, dan nama topik tetap teknis.",
        "securityEvents": "Terbitkan peristiwa siklus alarm/keamanan seperti penguncian, SOS, dan penolakan perintah jika tersedia.",
        "integrationEvents": "Terbitkan peristiwa jembatan/integrasi terpilih seperti aktivitas RF Bridge atau ESPHome saat diaktifkan.",
        "intro": "Pelajari cara menghubungkan klien MQTT ke broker yang dipakai Home Assistant, pahami topik RUBISE, dan bangun perintah, peristiwa sensor, pengikatan, dan pindaian tag yang aman.",
        "platform": "Format contoh",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Shell Linux / macOS",
          "raw": "Payload atau topik mentah"
        },
        "bridgeAvailable": "MQTT tersedia · {{count}} langganan aktif",
        "bridgeUnavailable": "MQTT tidak tersedia atau terputus",
        "copy": "Salin",
        "copied": "Tersalin",
        "copyLabel": "Salin {{label}}",
        "copySuccess": "Contoh MQTT disalin.",
        "copyFailed": "Browser tidak dapat menyalin contoh MQTT ini.",
        "broker": {
          "title": "Pengaturan broker dan koneksi",
          "description": "Broker MQTT adalah server pesan yang dipakai bersama oleh Home Assistant, RUBISE, dan klien MQTT. RUBISE memakai integrasi MQTT Home Assistant; RUBISE tidak terhubung langsung ke broker atau menyimpan kredensial broker.",
          "whereTitle": "Tempat broker berjalan",
          "whereBody": "Gunakan add-on Mosquitto Broker di Home Assistant OS, mesin tepercaya lain di jaringan lokal, atau broker lain yang sudah dikonfigurasi untuk Home Assistant.",
          "addressTitle": "Alamat mana yang dipakai",
          "addressBody": "127.0.0.1 berarti mesin yang menjalankan mosquitto_pub. Dari komputer lain, gunakan nama host LAN atau alamat IP mesin broker.",
          "integrationTitle": "Koneksi Home Assistant",
          "integrationBody": "Konfigurasikan Pengaturan → Perangkat & layanan → MQTT dengan host broker, port, autentikasi, dan pengaturan TLS. Pengelola MQTT tersedia setelah Home Assistant terhubung.",
          "securityTitle": "Port dan keamanan",
          "securityBody": "Port 1883 umumnya berarti MQTT tanpa enkripsi dan 8883 umumnya berarti MQTT melalui TLS, tetapi gunakan nilai yang dikonfigurasi di broker Anda. Jaga topik perintah tetap di jaringan tepercaya.",
          "stepInstall": "Pasang atau identifikasi broker MQTT dan buat kredensial sesuai dokumentasi broker.",
          "stepIntegration": "Hubungkan integrasi MQTT Home Assistant ke broker itu dan pastikan tersedia.",
          "stepEnable": "Aktifkan jembatan MQTT RUBISE, lalu aktifkan hanya fitur masuk yang ingin Anda pakai.",
          "stepSubscribe": "Berlangganan ke topik status atau hasil sebelum menerbitkan permintaan uji.",
          "authNote": "Klien yang terautentikasi mungkin memerlukan -u <USERNAME> dan opsi kata sandi aman klien mereka. Tambahkan opsi TLS seperti --cafile hanya jika diperlukan broker. RUBISE tidak pernah menyimpan argumen klien ini."
        },
        "topics": {
          "title": "Topik dan arah pesan",
          "description": "Topik adalah saluran bernama yang dipakai penerbit dan pelanggan. Nilai-nilai ini mengikuti konfigurasi RUBISE saat ini.",
          "purpose": "Tujuan",
          "topic": "Topik saat ini",
          "direction": "Arah",
          "behavior": "Perilaku",
          "availability": "Ketersediaan",
          "availabilityDescription": "Status jembatan online/offline yang dipertahankan.",
          "state": "Status sederhana",
          "stateDescription": "Status alarm yang dapat dibaca mesin dan dipertahankan.",
          "status": "Status lengkap",
          "statusDescription": "Status JSON yang dipertahankan untuk dasbor dan panel.",
          "events": "Aliran peristiwa",
          "eventsDescription": "Peristiwa alarm, keamanan, integrasi, dan sensor opsional yang tidak dipertahankan.",
          "commands": "Perintah",
          "commandsDescription": "Permintaan yang tidak dipertahankan yang diterima dan divalidasi oleh RUBISE.",
          "commandResults": "Hasil perintah",
          "commandResultsDescription": "Hasil diterima atau ditolak yang tidak dipertahankan, dikorelasikan dengan request_id.",
          "sensorEvents": "Peristiwa sensor generik",
          "sensorEventsDescription": "JSON sensor ternormalisasi yang tidak dipertahankan dan diterima RUBISE.",
          "retainWarning": "Pertahankan ketersediaan, status, dan status lengkap saat snapshot terkini berguna. Jangan pernah mempertahankan perintah, peristiwa sensor generik, atau pindaian tag."
        },
        "direction": {
          "inbound": "Klien → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Peristiwa sensor generik",
          "description": "Gunakan sensor_event saat penerbit dapat mengirim objek sensor ternormalisasi lengkap yang berisi ID, jenis, peristiwa, dan status.",
          "enabled": "Penerimaan peristiwa sensor generik saat ini diaktifkan.",
          "disabled": "Penerimaan peristiwa sensor generik saat ini dinonaktifkan. Aktifkan di Sensor sebelum menguji.",
          "distinction": "Peristiwa sensor generik sudah menggambarkan peristiwa RUBISE yang ternormalisasi. Pengikatan per sensor justru menerjemahkan payload status sederhana yang sudah ada dari perangkat ke bentuk ternormalisasi itu."
        },
        "bindings": {
          "title": "Pengikatan MQTT per sensor",
          "description": "Pengikatan status MQTT dikonfigurasi pada sensor terkelola di tab Sensor. Pengikatan berlangganan ke topik perangkat yang ada dan menerjemahkan status teks atau JSON-nya menjadi peristiwa sensor RUBISE.",
          "openSensors": "Buka Sensor",
          "stepNew": "Untuk sensor MQTT baru, buka Sensor → Sensor MQTT → Tambah Sensor MQTT.",
          "stepExisting": "Untuk sensor terkelola yang ada, edit dan tambahkan pengikatan topik status MQTT.",
          "stepConfigure": "Setel topik persis, format payload, QoS, nilai yang diterima, jalur JSON, dan kebijakan pesan yang dipertahankan.",
          "stepReload": "Simpan sensor dan muat ulang jembatan MQTT jika langganan yang diubah belum aktif.",
          "choose": "Pengikatan yang dikonfigurasi",
          "topic": "Topik persis",
          "format": "Format dan QoS",
          "acceptedActive": "Nilai terbuka / aktif",
          "acceptedInactive": "Nilai tertutup / tidak aktif",
          "paths": "Jalur JSON: status={{state}}, ID sensor={{id}}, ID wajib={{match}}. Ini jalur titik sederhana, bukan JSONPath penuh.",
          "mapping": "Daftar payload teks bersifat persis dan peka huruf besar-kecil. Sensor kontak memetakan nilai terbuka/tertutup ke status kontak; sensor gerak dan lainnya memetakan nilai aktif/tidak aktif yang dikonfigurasi memakai jenis sensor terkelola.",
          "observability": "Payload pengikatan yang ditolak tidak pernah memicu alarm. Alasan aman dicatat dan MQTT_SENSOR_EVENT_REJECTED dipancarkan di aliran peristiwa saat penerbitan peristiwa tersedia; PIN dan rahasia kredensial tidak disertakan.",
          "noBindings": "Belum ada pengikatan status MQTT yang dikonfigurasi. Gunakan Buka Sensor untuk membuatnya, lalu kembali ke sini untuk contoh yang disesuaikan.",
          "bridgeDisabled": "Jembatan MQTT dinonaktifkan.",
          "globalDisabled": "Pengikatan sensor MQTT global dinonaktifkan.",
          "sensorDisabled": "Sensor terkelola dinonaktifkan.",
          "bindingDisabled": "Pengikatan ini dinonaktifkan.",
          "topicMissing": "Pengikatan ini tidak memiliki topik.",
          "wildcardTopic": "Topik wildcard tidak diizinkan untuk pengikatan sensor.",
          "reservedTopic": "Topik ini berkonflik dengan topik RUBISE yang dicadangkan.",
          "ready": "Pengikatan ini memenuhi syarat untuk langganan.",
          "qos": "QoS"
        },
        "readers": {
          "title": "Pembaca Tag MQTT",
          "description": "Pembaca Tag berlangganan ke satu topik persis dan menyajikan kredensial ke sistem identitas terpadu. Ini tidak sama dengan topik perintah alarm.",
          "choose": "Pembaca yang dikonfigurasi",
          "topic": "Topik pindaian persis",
          "payload": "Format payload dan jalur JSON",
          "mode": "Mode pembaca",
          "policy": "Autentikasi dan normalisasi",
          "noReaders": "Belum ada Pembaca Tag MQTT yang dikonfigurasi. Tambahkan satu di Pembaca Tag untuk menghasilkan contoh yang disesuaikan.",
          "safety": "Kredensial tidak dikenal tidak melakukan apa pun secara default. Pindaian yang dipertahankan ditolak, ID peristiwa berulang dan jeda ulang mencegah duplikat, dan tindakan alarm apa pun tetap memakai alur otorisasi normal."
        },
        "examples": {
          "subscribeStatus": "Berlangganan ke status lengkap",
          "subscribeResults": "Berlangganan ke hasil perintah",
          "publishCommand": "Terbitkan perintah yang dipilih",
          "publishSensorEvent": "Terbitkan peristiwa sensor generik",
          "publishBindingActive": "Terbitkan status pengikatan terbuka atau aktif",
          "publishBindingInactive": "Terbitkan status pengikatan tertutup atau tidak aktif",
          "publishTagScan": "Terbitkan pindaian Pembaca Tag"
        },
        "rejections": {
          "reason": "Alasan",
          "meaning": "Arti",
          "action": "Yang perlu diperiksa",
          "effect": "Dampak alarm",
          "invalidPayload": "Penguraian JSON atau payload gagal.",
          "notMapped": "Status yang teramati tidak cocok dengan daftar payload yang dikonfigurasi mana pun.",
          "idMismatch": "Pesan JSON topik bersama milik ID sensor yang berbeda.",
          "retained": "Broker menandai pesan sebagai dipertahankan dan kebijakan keselamatan menolaknya.",
          "internal": "Alur sensor ternormalisasi tidak tersedia atau pemrosesan gagal.",
          "noSubscription": "Tidak ada langganan",
          "noSubscriptionMeaning": "RUBISE tidak pernah menerima pesan karena jembatan, pengikatan global, sensor, pengikatan, atau topik tidak aktif.",
          "checkJson": "Validasi JSON dan jalur titik yang dikonfigurasi.",
          "checkLists": "Cocokkan ejaan dan huruf besar-kecil persis dengan nilai yang diterima.",
          "checkId": "Periksa json_sensor_id_path dan match_sensor_id.",
          "publishWithoutRetain": "Terbitkan tanpa flag retain.",
          "checkLogs": "Tinjau log Home Assistant yang aman dan ketersediaan jembatan.",
          "reload": "Aktifkan semua gerbang, gunakan topik persis yang tidak dicadangkan, dan muat ulang jembatan.",
          "noTrigger": "Ditolak; tidak ada pemicu alarm.",
          "intentionalIgnore": "Diabaikan untuk pengikatan ini.",
          "notReceived": "Tidak ada peristiwa yang mencapai alur sensor."
        },
        "troubleshooting": {
          "title": "Pemecahan masalah dan keselamatan",
          "unavailable": "MQTT tidak tersedia berarti Home Assistant tidak terhubung ke broker atau integrasi MQTT tidak dimuat.",
          "noResult": "Jika perintah tidak menghasilkan hasil, berlangganan lebih dulu, verifikasi topik saat ini yang persis, aktifkan hasil perintah, dan pastikan sumber diizinkan.",
          "invalidPayload": "Gunakan JSON asli untuk produksi. Pengguna PowerShell sebaiknya memakai ConvertTo-Json untuk menghindari penghapusan tanda kutip.",
          "retained": "Hapus pesan perintah, sensor, atau pindaian yang dipertahankan dari broker sebelum menyambungkan kembali klien.",
          "reload": "Muat ulang jembatan MQTT setelah mengubah topik, pengikatan, pembaca, atau pengaturan Penemuan jika langganan tidak diperbarui.",
          "privacy": "RUBISE tidak menyertakan nilai PIN, kredensial mentah, atau kata sandi broker dalam hasil yang diterbitkan atau diagnostik normal."
        }
      },
      "errors": {
        "actionFailed": "Tindakan MQTT gagal."
      },
      "modern": {
        "outbound": "Penerbitan keluar",
        "editReader": "Edit pembaca",
        "collapseReader": "Ciutkan pengaturan pembaca",
        "attention": "Perlu perhatian",
        "bridgeHealth": "Kesehatan jembatan",
        "section": "Bagian Pengelola MQTT",
        "subscriptions": "Langganan",
        "inbound": "Fitur masuk",
        "security": "Postur keamanan",
        "summary": "Ringkasan operasional MQTT",
        "outboundHelp": "Saluran status dan peristiwa yang diterbitkan RUBISE.",
        "noAttention": "Tidak ada peringatan konfigurasi MQTT yang perlu perhatian.",
        "attentionHelp": "Pengaturan atau kondisi runtime yang layak ditinjau.",
        "securityHelp": "Perlindungan berdampak tinggi dan perilaku penemuan opsional.",
        "schemaHelp": "Skema MQTT RUBISE saat ini dan registri topik yang dikonfigurasi.",
        "bridgeHealthHelp": "Ketersediaan MQTT Home Assistant dan ringkasan koneksi RUBISE saat ini.",
        "advancedDescription": "Periksa skema aktif, registri topik, dan contoh payload yang aman.",
        "tagReadersDescription": "Kelola pembaca kredensial MQTT tepercaya tanpa mengekspos nilai kredensial.",
        "sensorsDescription": "Terima peristiwa sensor ternormalisasi dan kelola pengikatan status MQTT per sensor.",
        "inboundHelp": "Perintah, peristiwa sensor, pengikatan, dan pembaca kredensial yang diterima RUBISE.",
        "discoveryDescription": "Terbitkan entitas Penemuan MQTT Home Assistant opsional dan pilih sumber sensor terkelola yang memenuhi syarat.",
        "publishingDescription": "Pilih aliran status dan peristiwa RUBISE mana yang diterbitkan dan cara penanganan status yang dipertahankan.",
        "overviewDescription": "Tinjau kesehatan jembatan, penerbitan keluar, kontrol masuk, dan pengaturan keselamatan sekilas.",
        "commandsDescription": "Kendalikan alarm melalui topik perintah MQTT tepercaya memakai alur otorisasi yang ada."
      },
      "sensorsTab": {
        "add": "Tambah sensor MQTT",
        "turnOn": "Aktifkan",
        "listTitle": "Sensor MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Senyap",
        "tamper": "Sabotase",
        "healthSensors": "Sensor MQTT",
        "listen": "Dengarkan",
        "lowBatteryCount": "Baterai lemah",
        "healthTitle": "Kesehatan sensor",
        "state": "Status: {{value}}",
        "edit": "Edit di Sensor",
        "battery": "Baterai {{value}}%",
        "batteryLow": "Baterai lemah {{value}}%",
        "open": "Buka sensor MQTT",
        "lastMessage": "Pesan terakhir: {{value}}",
        "importZigbee2mqtt": "Impor dari Zigbee2MQTT",
        "genericTitle": "Lanjutan: topik peristiwa sensor bersama",
        "empty": "Belum ada sensor MQTT. Gunakan Tambah sensor MQTT.",
        "healthHelp": "Status online, baterai, dan keheningan sensor MQTT.",
        "inputOff": "Input sensor MQTT mati, jadi sensor MQTT diabaikan.",
        "summary": "Sensor: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Perlu perhatian: {{attention}}",
        "description": "Sensor yang melapor melalui MQTT, beserta kesehatannya. Tambahkan sensor di sini atau di Sensor."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Siagakan keluar",
          "arm_home": "Siagakan di rumah",
          "arm_night": "Siagakan malam",
          "arm_vacation": "Siagakan liburan",
          "arm_custom_bypass": "Siagakan bypass kustom",
          "disarm": "Matikan siaga"
        },
        "compatible": "Kompatibel",
        "title": "Format perintah",
        "strict": "Ketat (RUBISE)",
        "shellExample": "Uji baris perintah",
        "haExample": "Panel alarm MQTT Home Assistant",
        "stateNames": "Nama status pada topik status",
        "help": "Pilih apa yang diterima topik perintah.",
        "payloadNames": "Nama perintah (biarkan kosong untuk nama standar)",
        "disarmNeedsCode": "Dalam mode kompatibel, matikan siaga selalu memerlukan kode.",
        "stateNamesHelp": "Biarkan kosong untuk menerbitkan nama status Home Assistant (armed_away, disarmed…). Setel nama hanya jika keypad Anda mengharapkan yang lain.",
        "strictHelp": "Setiap siaga atau matikan siaga harus menyertakan ID permintaan dan waktu kedaluwarsa. Pesan berulang atau terlambat ditolak. Gunakan ini untuk otomatisasi Anda sendiri dan perangkat RUBISE.",
        "compatibleHelp": "Menerima apa yang dikirim keypad alarm MQTT standar: ARM_AWAY atau DISARM biasa, atau JSON dengan command dan code. Gunakan ini untuk panel alarm MQTT Home Assistant, keypad bergaya Alarmo, dan tablet dinding.",
        "compatibleRisk": "Siapa pun yang dapat menerbitkan ke topik ini dapat mencoba perintah. Matikan siaga selalu memerlukan kode dalam mode ini, dan kode salah dihitung ke penguncian PIN. Lindungi broker Anda dengan nama pengguna dan kata sandi."
      },
      "getStarted": {
        "fix": {
          "zones": "Buka Zona",
          "haMqtt": "Siapkan MQTT",
          "broker": "Buka pengaturan MQTT"
        },
        "status": {
          "broker": "Broker terputus",
          "haMqtt": "Integrasi MQTT Home Assistant belum disiapkan"
        },
        "steps": {
          "input": "Input sensor MQTT aktif",
          "haMqtt": "Integrasi MQTT Home Assistant",
          "sensors": "Sensor MQTT yang ditambahkan: {{count}}",
          "broker": "Terhubung ke broker MQTT",
          "zones": "Sensor dalam zona: {{count}} dari {{total}}"
        },
        "title": "Mulai dengan sensor MQTT",
        "help": {
          "input": "Mengaktifkan jembatan MQTT dan pengikatan per sensor.",
          "sensors": "Pengaturan terpandu mendengarkan saat Anda memicu setiap sensor.",
          "haMqtt": "Tambahkan integrasi MQTT di Pengaturan → Perangkat & layanan.",
          "broker": "Pastikan broker berjalan dan integrasi MQTT dapat masuk.",
          "zones": "Sensor tanpa zona dihitung di setiap mode siaga."
        },
        "description": "Beberapa langkah dari tanpa MQTT hingga sensor yang melindungi rumah Anda."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge terintegrasi",
      "externalRfBridge": "RF Bridge eksternal",
      "mqtt": "MQTT",
      "haEntity": "Entitas HA",
      "custom": "Kustom",
      "unknown": "Tidak diketahui",
      "unmanaged": "Tidak terkelola",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Tidak siaga",
        "arming": "Menyiagakan",
        "arming_home": "Menyiagakan di rumah",
        "arming_away": "Menyiagakan keluar",
        "armed_home": "Siaga di rumah",
        "armed_away": "Siaga keluar",
        "armed_night": "Siaga malam",
        "armed_vacation": "Siaga liburan",
        "armed_custom_bypass": "Siaga bypass kustom",
        "pending": "Jeda masuk",
        "triggered": "Terpicu",
        "unavailable": "Tidak tersedia",
        "unknown": "Tidak diketahui",
        "lockedOut": "Terkunci"
      },
      "actions": {
        "armHome": "Siagakan di rumah",
        "armAway": "Siagakan keluar",
        "armNight": "Siagakan malam",
        "armVacation": "Siagakan liburan",
        "armCustomBypass": "Siagakan kustom",
        "disarm": "Matikan siaga",
        "clear": "Hapus",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "Riwayat",
        "guidedTest": "Jalankan uji alarm terpandu"
      },
      "timers": {
        "exit_delay": "Jeda keluar",
        "entry_delay": "Jeda masuk",
        "trigger_timeout": "Batas waktu pemicu",
        "lockout": "Penguncian PIN"
      },
      "messages": {
        "ready": "Siap",
        "readyToArm": "Siap disiagakan",
        "sensorsActive": "{{count}} sensor aktif",
        "noModesEnabled": "Tidak ada mode siaga yang diaktifkan. Konfigurasikan mode di RUBISE Home Alarm.",
        "enterPin": "Masukkan PIN",
        "pinRequired": "PIN diperlukan",
        "wrongPin": "PIN salah",
        "pinLocked": "PIN terkunci",
        "commandAccepted": "Perintah diterima",
        "commandUnavailable": "Perintah tidak tersedia",
        "commandNotAllowed": "Perintah tidak diizinkan",
        "missingCode": "PIN diperlukan",
        "invalidPayload": "Payload perintah tidak valid",
        "triggeredBy": "Dipicu oleh {{sensor}}",
        "recentActivity": "Aktivitas terbaru",
        "activeSensors": "Sensor aktif",
        "lastAction": "Tindakan terakhir",
        "sourceHealth": "Kesehatan sumber",
        "configError": "Konfigurasikan entitas alarm_control_panel untuk kartu ini.",
        "eventsUnavailable": "Pembaruan langsung tidak tersedia; mungkin perlu cadangan polling.",
        "safetyGestureEnabled": "Gestur pengaman aktif",
        "sensorsActive_one": "{{count}} sensor aktif"
      },
      "editor": {
        "layout": "Tata letak",
        "autoProfile": "Profil otomatis",
        "updateMode": "Mode pembaruan",
        "pinEntryMode": "Mode input PIN",
        "showRecentSensors": "Tampilkan sensor terbaru",
        "showActiveSensors": "Tampilkan sensor aktif",
        "showZones": "Tampilkan zona",
        "showSourceHealth": "Tampilkan kesehatan sumber",
        "sosEnabled": "Gestur pengaman",
        "sosGesture": "Gestur",
        "sosHoldSeconds": "Detik tahan",
        "activityTimeFormat": {
          "label": "Waktu aktivitas",
          "elapsed": "Berapa lama yang lalu",
          "clock": "Waktu jam",
          "both": "Keduanya"
        },
        "moreViewMode": {
          "label": "Tampilan detail lainnya",
          "takeover": "Layar kartu",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "URL ikon kustom",
          "description": "URL gambar opsional. Jika tidak tersedia, lambang RUBISE yang dipakai."
        },
        "hiddenAction": {
          "title": "Tindakan tersembunyi",
          "enabled": "Aktifkan tindakan tersembunyi",
          "description": "Gestur tersembunyi opsional untuk tindakan darurat/SOS tanpa menampilkan tombol SOS yang terlihat.",
          "gesture": "Gestur",
          "gestures": {
            "disabled": "Nonaktif",
            "cornerTopLeft": "Tahan sudut kiri atas",
            "cornerTopRight": "Tahan sudut kanan atas",
            "cornerBottomLeft": "Tahan sudut kiri bawah",
            "cornerBottomRight": "Tahan sudut kanan bawah",
            "holdDisarm": "Tahan Matikan siaga",
            "holdPinButton": "Tahan tombol keypad"
          },
          "holdSeconds": "Durasi tahan",
          "pinButton": "Tombol keypad",
          "confirm": "Wajib konfirmasi",
          "disarmWarning": "Jika Matikan siaga membuka konfirmasi PIN, konfigurasikan gestur tombol keypad sebagai cadangan."
        },
        "language": {
          "label": "Bahasa",
          "auto": "Otomatis",
          "description": "Otomatis mengikuti bahasa panel RUBISE jika tersedia, lalu bahasa Home Assistant, dengan bahasa Inggris sebagai cadangan."
        }
      },
      "pin": {
        "code": "Kode",
        "enterCode": "Masukkan kode",
        "enterCodeForAction": "Masukkan kode untuk {{action}}"
      },
      "status": {
        "ready": "Siap",
        "readyToArm": "Siap disiagakan",
        "protected": "Terlindungi",
        "stateUnavailable": "Status tidak tersedia",
        "alarmTriggered": "Alarm terpicu",
        "triggeredBy": "Dipicu oleh {{sensor}}",
        "entryDelay": "Jeda masuk · {{time}}",
        "exitDelay": "Jeda keluar · {{time}}",
        "lockedOutRemaining": "Terkunci · {{time}}",
        "activeSensors": "{{count}} sensor aktif",
        "lastSensor": "Sensor terakhir: {{sensor}}",
        "lastActivity": "Aktivitas terakhir: {{sensor}}",
        "activeSensors_one": "{{count}} sensor aktif"
      },
      "sections": {
        "activeSensors": "Sensor aktif",
        "recentActivity": "Aktivitas terbaru"
      },
      "sensors": {
        "more": "+ {{count}} lagi",
        "noneActive": "Tidak ada sensor aktif",
        "noRecentActivity": "Tidak ada aktivitas terbaru"
      },
      "more": {
        "showAll": "Tampilkan semua",
        "back": "Kembali",
        "close": "Tutup",
        "recentActivityTitle": "Aktivitas terbaru",
        "activeSensorsTitle": "Sensor aktif",
        "count": "{{count}} item",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "Tindakan siap",
        "confirm": "Konfirmasi",
        "cancel": "Batal",
        "sent": "Tindakan terkirim",
        "failed": "Tindakan gagal",
        "prompt": "Konfirmasi tindakan ini atau batalkan."
      },
      "sensorStates": {
        "open": "Terbuka",
        "closed": "Tertutup",
        "detected": "Terdeteksi",
        "clear": "Normal",
        "active": "Aktif",
        "inactive": "Tidak aktif",
        "wet": "Basah",
        "dry": "Kering",
        "on": "Hidup",
        "off": "Mati",
        "cleared": "Dinormalkan",
        "alarm": "Alarm",
        "triggered": "Terpicu",
        "motion": "Gerakan",
        "no_motion": "Tidak ada gerakan",
        "normal": "Normal",
        "idle": "Siaga diam",
        "activity": "Aktivitas"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Sensor kustom"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Diterima",
        "armingHome": "Menyiagakan di rumah",
        "armingAway": "Menyiagakan keluar",
        "armingNight": "Menyiagakan malam",
        "armingVacation": "Menyiagakan liburan",
        "armingCustom": "Menyiagakan kustom",
        "disarmed": "Tidak siaga",
        "sending": "Mengirim...",
        "confirming": "Mengonfirmasi...",
        "triggering": "Memicu...",
        "codeRequired": "Kode diperlukan",
        "invalidCode": "Kode tidak valid",
        "lockedOut": "Terkunci - {{time}}",
        "commandNotAllowed": "Perintah tidak diizinkan",
        "cannotArmOpenSensors": "Tidak dapat menyiagakan - sensor terbuka",
        "alarmUnavailable": "Alarm tidak tersedia",
        "commandRejected": "Perintah ditolak",
        "sosAcknowledged": "SOS diakui",
        "sosCleared": "SOS dihapus"
      },
      "settings": {
        "title": "Kartu Ikhtisar",
        "description": "Konfigurasikan kartu alarm ringkas yang ditampilkan di tab Ikhtisar.",
        "theme": {
          "label": "Tema kartu",
          "description": "Pilih gaya warna yang dipakai kartu alarm Ikhtisar.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Biru",
            "noir": "Noir",
            "red": "Merah",
            "gold": "Emas",
            "green": "Hijau",
            "pink": "Merah muda",
            "auto": "Otomatis"
          }
        },
        "matchThemeElements": {
          "label": "Samakan kontrol kartu dengan tema",
          "description": "Terapkan warna tema yang dipilih ke tombol tindakan, aksen keypad, panel aktivitas, bingkai, dan cahaya. Status alarm kritis tetap memakai warna peringatan."
        },
        "themeGlow": {
          "label": "Cahaya tema",
          "description": "Tambahkan cahaya lembut dan semburat warna tema ke kartu. Nonaktifkan untuk kartu polos.",
          "options": {
            "off": "Mati",
            "soft": "Lembut",
            "full": "Penuh"
          }
        },
        "showHeaderIcon": {
          "label": "Tampilkan ikon header",
          "description": "Tampilkan lambang RUBISE, atau gambar Anda sendiri, di samping judul kartu."
        },
        "activeSensorLimit": {
          "label": "Sensor aktif yang ditampilkan",
          "description": "Atur ke 0 untuk menyembunyikan Sensor Aktif. Gunakan nilai lebih tinggi untuk tata letak monitor atau panel dinding."
        },
        "recentActivityLimit": {
          "label": "Aktivitas terbaru yang ditampilkan",
          "description": "Atur ke 0 untuk menyembunyikan Aktivitas Terbaru."
        },
        "keypadMode": {
          "label": "Perilaku keypad",
          "description": "Selalu tampilkan berguna untuk panel dinding.",
          "options": {
            "auto": "Tampilkan saat diperlukan",
            "always": "Selalu tampilkan keypad",
            "hidden": "Sembunyikan keypad"
          }
        },
        "pinPromptArm": {
          "label": "Permintaan PIN untuk menyiagakan",
          "description": "Mengatur kapan kartu meminta PIN sebelum menyiagakan. Pemeriksaan PIN backend tetap berlaku."
        },
        "pinPromptDisarm": {
          "label": "Permintaan PIN untuk mematikan siaga",
          "description": "Mengatur kapan kartu meminta PIN sebelum mematikan siaga. Pemeriksaan PIN backend tetap berlaku."
        },
        "pinPrompt": {
          "options": {
            "system": "Gunakan pengaturan alarm",
            "always": "Selalu tanya dulu",
            "onReject": "Tanya hanya jika diperlukan"
          }
        },
        "fastFeedback": {
          "label": "Umpan balik visual cepat",
          "description": "Perbarui kartu segera sambil menunggu Home Assistant mengonfirmasi status alarm."
        },
        "showSensorSource": {
          "label": "Tampilkan sumber sensor"
        },
        "showSensorDuration": {
          "label": "Tampilkan durasi sensor"
        },
        "layout": {
          "label": "Tata letak kartu",
          "description": "Pilih seberapa banyak informasi yang ditampilkan kartu alarm Ikhtisar.",
          "options": {
            "auto": "Otomatis",
            "compact": "Ringkas",
            "standard": "Standar",
            "monitor": "Monitor",
            "wallPanel": "Panel dinding"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Layar konfirmasi PIN",
          "description": "Tampilkan layar konfirmasi PIN yang terfokus sebelum perintah alarm yang dilindungi dikirim."
        },
        "pinTakeoverTimeout": {
          "label": "Batas waktu konfirmasi PIN",
          "description": "Berapa lama layar konfirmasi tetap terbuka sebelum dibatalkan otomatis."
        },
        "keypadButtonSize": {
          "label": "Ukuran tombol keypad",
          "description": "Pilih ukuran tombol keypad yang dipakai kartu alarm Ikhtisar."
        },
        "keypadDensity": {
          "label": "Jarak keypad",
          "description": "Pilih seberapa rapat jarak keypad."
        },
        "unavailableGrace": {
          "label": "Masa tenggang tidak tersedia",
          "description": "Pertahankan status kartu terakhir yang diketahui selama sekian detik saat Home Assistant menyambung kembali. Atur ke 0 untuk langsung menampilkan tidak tersedia."
        },
        "sos": {
          "title": "Tampilan SOS / Paksaan",
          "description": "Atur cara Smart Alarm Card menampilkan insiden darurat yang aktif. Paksaan senyap tetap tersembunyi kecuali diaktifkan secara eksplisit.",
          "showSosIncidents": {
            "label": "Tampilkan insiden SOS",
            "description": "Tampilkan insiden SOS yang terlihat atau panik keras di kartu."
          },
          "showDuressIncidents": {
            "label": "Tampilkan insiden paksaan",
            "description": "Tampilkan insiden paksaan senyap di kartu ini. Biarkan nonaktif untuk dasbor bersama atau publik."
          },
          "showButton": {
            "label": "Tampilkan tombol SOS yang terlihat",
            "description": "Menambahkan tombol SOS tahan-untuk-konfirmasi. Nonaktif secara default untuk menghindari tindakan panik yang tidak disengaja."
          },
          "holdSeconds": {
            "label": "Waktu tahan tombol SOS",
            "description": "Berapa lama tombol SOS yang terlihat harus ditahan sebelum konfirmasi muncul."
          },
          "showAcknowledge": {
            "label": "Tampilkan tindakan akui",
            "description": "Izinkan kartu mengakui insiden aktif jika kebijakan backend mengizinkannya."
          },
          "showClear": {
            "label": "Tampilkan tindakan hapus",
            "description": "Izinkan kartu menghapus insiden aktif jika kebijakan backend mengizinkannya."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Layar konfirmasi PIN",
        "pinTakeoverTimeout": "Batas waktu konfirmasi PIN",
        "keypadButtonSize": "Ukuran tombol keypad",
        "keypadDensity": "Jarak keypad",
        "advancedKeypad": "Opsi keypad",
        "keypadMode": "Perilaku keypad",
        "activeSensorLimit": "Sensor aktif yang ditampilkan",
        "recentActivityLimit": "Aktivitas terbaru yang ditampilkan"
      },
      "keypad": {
        "size": {
          "auto": "Otomatis",
          "small": "Kecil",
          "medium": "Sedang",
          "large": "Besar",
          "xl": "Ekstra besar",
          "custom": "Kustom"
        },
        "density": {
          "compact": "Ringkas",
          "balanced": "Seimbang",
          "comfortable": "Lega"
        }
      },
      "takeover": {
        "title": "Konfirmasi perintah",
        "prompt": "Masukkan PIN yang valid untuk mengonfirmasi {{action}}.",
        "cancel": "Batal",
        "ok": "OK",
        "timeout": "Dibatalkan dalam {{seconds}} dtk",
        "accepted": "Perintah diterima",
        "cancelled": "Input PIN dibatalkan",
        "expired": "Input PIN habis waktu",
        "invalidPin": "PIN tidak valid",
        "lockedOut": "Terkunci",
        "commandRejected": "Perintah ditolak"
      },
      "layouts": {
        "monitorLabel": "Monitor sensor",
        "recentCount": "{{count}} terbaru"
      },
      "pin": {
        "sosControlGeneric": "Tindakan tersedia - masukkan PIN kontrol",
        "sosControlAcknowledge": "SOS aktif - masukkan PIN kontrol SOS untuk mengakui",
        "sosControlClear": "SOS aktif - masukkan PIN kontrol SOS untuk menghapus",
        "sosControlAcknowledgeThenClear": "SOS aktif - masukkan PIN kontrol SOS untuk mengakui. Masukkan lagi untuk menghapus."
      },
      "unavailable": {
        "stateUnavailable": "Status tidak tersedia",
        "reconnecting": "Menyambung kembali...",
        "lastKnown": "Terakhir diketahui",
        "reconnectingLastKnown": "Menyambung kembali... menampilkan status terakhir yang diketahui.",
        "commandNotSent": "Perintah tidak dapat dikirim. Home Assistant sedang menyambung kembali."
      },
      "sos": {
        "title": "Insiden SOS aktif",
        "duressTitle": "Insiden darurat aktif",
        "active": "Aktif",
        "acknowledged": "Diakui",
        "activeFor": "aktif selama {{time}}",
        "source": "Sumber: {{source}}",
        "acknowledge": "Akui",
        "acknowledgeWithPin": "Akui dengan PIN",
        "clear": "Hapus",
        "clearWithPin": "Hapus dengan PIN",
        "acknowledgeCommand": "Akui insiden SOS",
        "clearCommand": "Hapus insiden SOS",
        "noActiveIncident": "Tidak ada insiden SOS aktif",
        "button": "SOS",
        "buttonAria": "Tahan untuk memulai darurat SOS",
        "buttonHold": "Tahan {{seconds}} dtk",
        "behaviors": {
          "silent_duress": "Paksaan senyap",
          "silent_disarm": "Paksaan senyap",
          "loud_panic": "Panik keras",
          "incident_only": "Hanya insiden",
          "trigger_alarm": "Picu alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Masih terbuka",
        "consequenceBypass": "Jika masih terbuka saat alarm disiagakan, sensor dilewati sampai tertutup.",
        "consequenceViolation": "Jika masih terbuka saat alarm disiagakan, sensor akan membunyikan alarm.",
        "armAnyway": "Tetap siagakan",
        "cancel": "Batal",
        "cancelled": "Penyiagaan dibatalkan.",
        "armingWithOpen": "Menyiagakan. Masih terbuka: {{sensors}}",
        "bypassed": "Dilewati sampai tertutup: {{sensors}}",
        "verificationFailed": "Tidak dapat memverifikasi pintu dan jendela.",
        "unavailableSensor": "{{name}} (tidak tersedia)"
      }
    },
    "alarmCard": {
      "title": "Kartu Alarm",
      "description": "Daftarkan sumber daya kartu RUBISE, salin templat dasbor, dan kelola default cadangan untuk kartu dengan konfigurasi minimal.",
      "sections": {
        "appearance": {
          "title": "Tampilan kartu cadangan",
          "description": "Atur tampilan kartu alarm kustom RUBISE di dasbor."
        },
        "content": {
          "title": "Konten dasbor cadangan",
          "description": "Pilih seberapa banyak informasi sensor yang muncul di kartu."
        },
        "keypad": {
          "title": "Keypad dan PIN cadangan",
          "description": "Atur cara kartu meminta dan menampilkan input PIN."
        },
        "setup": {
          "title": "Pengaturan kartu pintar",
          "description": "Daftarkan sumber daya kartu kustom dan tinjau panduan pengaturan manual."
        },
        "manual": {
          "title": "Pengaturan manual",
          "description": "Salin URL sumber daya atau YAML kartu jika Anda lebih suka menyiapkan kartu sendiri."
        }
      },
      "setupGuidance": {
        "title": "Panduan pengaturan",
        "description": "Daftarkan sumber daya, mulai ulang atau muat ulang Home Assistant, lalu tambahkan dan konfigurasikan setiap kartu RUBISE dari editor kartu dasbor.",
        "perCard": "Setiap kartu dasbor dapat memiliki tata letak, ukuran, tema, perilaku keypad, dan tampilan sensornya sendiri.",
        "globalFallback": "Pengaturan global hanyalah default cadangan. Pengaturan per kartu diutamakan."
      },
      "templates": {
        "title": "Templat kartu",
        "description": "Salin konfigurasi YAML awal untuk berbagai jenis dasbor.",
        "standard": "Kartu dasbor standar",
        "mobile": "Kartu ringkas seluler",
        "wall": "Kartu tablet / panel dinding",
        "monitor": "Kartu monitor sensor",
        "compatibility": "Kartu kompatibilitas",
        "copy": "Salin YAML",
        "copied": "Disalin"
      },
      "everyday": {
        "description": "Default untuk setiap kartu RUBISE. Kartu dapat menimpanya di editor dasbornya."
      },
      "globalFallback": {
        "title": "Default cadangan global",
        "description": "Hanya dipakai jika kartu RUBISE tertentu tidak menentukan pengaturannya sendiri. Konfigurasikan setiap kartu dari editor dasbor untuk tata letak per perangkat.",
        "advanced": "Default cadangan lanjutan"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Daftarkan sumber daya kartu kustom RUBISE, lalu mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu ke dasbor Anda.",
        "resource": {
          "title": "Sumber daya kartu",
          "register": "Daftarkan sumber daya Smart Card",
          "check": "Periksa sumber daya",
          "installed": "Terpasang",
          "missing": "Tidak ada",
          "reloadRequired": "Terdaftar",
          "manualRequired": "Perlu pengaturan manual",
          "unknown": "Tidak diketahui",
          "registered": "Terdaftar",
          "refreshNotice": "Sumber daya terdaftar. Mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu RUBISE di editor dasbor.",
          "reloadNotice": "Mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu RUBISE di editor dasbor.",
          "refreshHelp": "Jika kartu tidak muncul di pemilih kartu, mulai ulang atau muat ulang Home Assistant lalu buka kembali editor dasbor.",
          "refreshButton": "Muat ulang Home Assistant",
          "refreshConfirm": "Muat ulang Home Assistant sekarang? Perubahan dasbor yang belum disimpan mungkin hilang."
        },
        "suggestions": {
          "title": "Saran pengaturan",
          "expert": {
            "title": "Ahli",
            "description": "Daftarkan sumber daya kartu, lalu tambahkan kartu secara manual ke dasbor mana pun."
          },
          "recommended": {
            "title": "Disarankan",
            "description": "Gunakan kartu pintar RUBISE sebagai kartu alarm utama Anda. Tambahkan secara manual ke Ikhtisar setelah mendaftarkan sumber daya. Anda dapat menghapus atau menyembunyikan kartu alarm bawaan Home Assistant sendiri jika hanya ingin satu kartu yang terlihat."
          },
          "compatibility": {
            "title": "Kompatibilitas",
            "description": "Gunakan kedua kartu. Biarkan kartu alarm bawaan Home Assistant tetap terlihat dan tambahkan kartu pintar RUBISE di sampingnya."
          }
        },
        "manual": {
          "title": "Pengaturan kartu manual",
          "subtitle": "URL sumber daya dan contoh YAML untuk pengaturan lanjutan/manual.",
          "resourceUrl": "URL sumber daya",
          "resourceType": "Jenis sumber daya",
          "module": "Modul JavaScript",
          "cardYaml": "YAML kartu",
          "copyResource": "Salin URL sumber daya",
          "copyYaml": "Salin YAML kartu",
          "copied": "Disalin"
        }
      },
      "header": {
        "title": "Kartu Alarm",
        "description": "Daftarkan sumber daya kartu RUBISE, mulai ulang atau muat ulang Home Assistant, lalu tambahkan dan konfigurasikan setiap kartu RUBISE dari editor kartu dasbor.",
        "guidance": "Setiap kartu dasbor dapat memiliki tata letak, ukuran, tema, perilaku keypad, dan tampilan sensornya sendiri. Pengaturan per kartu diutamakan."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Peringatan",
      "critical": "Kritis",
      "emergency": "Darurat"
    },
    "sos": {
      "title": "SOS / Paksaan",
      "description": "Konfigurasikan paksaan senyap, tindakan panik, sumber khusus darurat, notifikasi insiden, dan peristiwa otomatisasi SOS eksternal.",
      "status": {
        "disabled": "Nonaktif",
        "ready": "Siap",
        "active": "Insiden aktif",
        "acknowledged": "Diakui"
      },
      "profiles": {
        "duress": "Paksaan",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Paksaan senyap",
        "loudPanic": "Panik keras",
        "incidentOnly": "Hanya insiden",
        "triggerAlarm": "Picu alarm",
        "silentDuressDescription": "Menjaga permukaan alarm normal tetap tenang sambil membuat insiden darurat tersembunyi dan memberi tahu target tepercaya.",
        "loudPanicDescription": "Membuat insiden darurat yang terlihat dan mengirim notifikasi darurat. Dapat dipasangkan dengan sirene atau tindakan darurat.",
        "incidentOnlyDescription": "Membuat dan memberi tahu insiden SOS/Paksaan tanpa mengubah status alarm.",
        "triggerAlarmDescription": "Membuat insiden SOS/Paksaan dan memicu alarm melalui alur alarm normal.",
        "silent_duress": {
          "label": "Paksaan senyap",
          "description": "Menjaga permukaan alarm normal tetap tenang sambil membuat insiden darurat tersembunyi dan memberi tahu target tepercaya."
        },
        "loud_panic": {
          "label": "Panik keras",
          "description": "Membuat insiden darurat yang terlihat dan mengirim notifikasi darurat. Dapat dipasangkan dengan sirene atau tindakan darurat."
        },
        "incident_only": {
          "label": "Hanya insiden",
          "description": "Membuat dan memberi tahu insiden SOS/Paksaan tanpa mengubah status alarm."
        },
        "trigger_alarm": {
          "label": "Picu alarm",
          "description": "Membuat insiden SOS/Paksaan dan memicu alarm melalui alur alarm normal."
        }
      },
      "behavior": {
        "title": "Perilaku",
        "guideTitle": "Panduan perilaku"
      },
      "fields": {
        "clearAtPanelHelp": "PIN paksaan atau SOS memulai insiden, dan PIN normal yang dimasukkan di panel fisik mengakhirinya, apa pun pengaturan ini.",
        "enabled": "Aktifkan SOS / Paksaan",
        "enabledHelp": "Mengizinkan PIN darurat, sumber yang dikonfigurasi, gestur kartu, dan panel perangkat keras membuat insiden SOS / Paksaan.",
        "defaultDuressBehavior": "Perilaku Paksaan default",
        "defaultDuressBehaviorHelp": "Paksaan senyap menjaga permukaan alarm normal tetap tenang sambil memberi tahu target tepercaya.",
        "defaultSosBehavior": "Perilaku SOS default",
        "defaultSosBehaviorHelp": "Panik keras untuk sinyal darurat eksplisit dan dapat dikonfigurasi untuk memicu alarm.",
        "blockAudibleDuringDuress": "Jaga otomatisasi tetap senyap selama paksaan",
        "blockAudibleDuringDuressHelp": "Selama insiden paksaan aktif, otomatisasi melewati langkah yang menimbulkan suara, seperti sirene, speaker, dan pesan lisan. Lampu, webhook, dan notifikasi tetap berjalan. Jika Anda menonaktifkannya, otomatisasi dapat membunyikan sirene dan mengungkap bahwa seseorang meminta bantuan.",
        "unknownSoundTitle": "RUBISE tidak dapat mengetahui apakah langkah ini menimbulkan suara",
        "unknownSoundBody": "Langkah otomatisasi ini tetap berjalan selama paksaan. Jika salah satunya menggerakkan sirene atau speaker, hal itu dapat mengungkap bahwa seseorang meminta bantuan. Periksa masing-masing dan hapus langkah yang menimbulkan suara.",
        "unknownSoundMore": "Dan {{count}} lagi.",
        "includeDuressDetailsInEvents": "Sertakan detail paksaan dalam peristiwa",
        "includeDuressDetailsInEventsHelp": "Nonaktif secara default, sehingga peristiwa Home Assistant, MQTT, dan node ESPHome menampilkan insiden paksaan sebagai SOS senyap biasa. Aktifkan hanya untuk pemantauan pribadi: apa pun yang berlangganan peristiwa Home Assistant atau MQTT dapat melihat bahwa paksaan digunakan. Reaksi “SOS dibatalkan” tidak pernah berjalan untuk insiden paksaan, meskipun ini diaktifkan."
      },
      "incident": {
        "title": "Status insiden saat ini",
        "none": "Tidak ada insiden SOS aktif.",
        "activeTitle": "Insiden darurat aktif",
        "acknowledgedTitle": "Insiden darurat diakui",
        "started": "Dimulai {{time}}",
        "source": "Sumber: {{source}}",
        "clearHelp": "Menghapus menghentikan notifikasi berulang dan mencatat siapa yang menyelesaikan keadaan darurat.",
        "acknowledgedBy": "Diakui oleh {{actor}} pada {{time}}",
        "acknowledgeHelp": "Pengakuan mencatat bahwa admin telah melihat insiden. Insiden tetap aktif sampai dihapus.",
        "acknowledgeDialogHelp": "Masukkan PIN admin atau PIN kontrol insiden SOS yang aktif untuk mengakui insiden ini.",
        "acknowledgeAdminPinHelp": "Masukkan PIN admin atau PIN kontrol insiden SOS yang valid dan diizinkan mengakui insiden.",
        "clearAdminPinHelp": "Masukkan PIN admin atau PIN kontrol insiden SOS yang valid dan diizinkan menghapus insiden."
      },
      "pins": {
        "title": "Pengaturan PIN",
        "duressTitle": "PIN Paksaan",
        "duressDescription": "Gunakan ini saat seseorang dipaksa mematikan siaga alarm. Sistem dapat tampak mematikan siaga seperti biasa sementara kontak tepercaya diberi tahu secara senyap dan insiden Paksaan dicatat.",
        "sosTitle": "PIN SOS",
        "sosDescription": "Gunakan ini untuk panik atau aktivasi darurat eksplisit. Dapat membuat panik keras, memicu alarm, atau membuat keadaan darurat hanya-insiden tergantung perilaku yang dipilih.",
        "defaultWarning": "PIN darurat default mudah ditebak. Ubah PIN Paksaan, PIN SOS, dan PIN kontrol insiden SOS sebelum mengandalkan mode SOS / Paksaan, atau centang \"Saya mengerti\" untuk mengizinkan PIN default untuk pengujian.",
        "newDuressPin": "PIN Paksaan baru",
        "newSosPin": "PIN SOS baru",
        "duressDefaultPin": "PIN Paksaan default: {{pin}}",
        "sosDefaultPin": "PIN SOS default: {{pin}}",
        "defaultPinHelp": "Ubah PIN ini sebelum mengandalkan mode darurat. PIN darurat default harus diubah atau dikonfirmasi secara eksplisit sebelum diaktifkan.",
        "confirmDefaultPin": "Saya mengerti dan mengizinkan PIN darurat default",
        "incidentControlSection": "Kontrol insiden",
        "incidentControlTitle": "PIN kontrol insiden SOS",
        "incidentControlDescription": "PIN opsional untuk mengakui atau menghapus insiden SOS/Paksaan yang aktif dari keypad alarm normal. PIN ini tidak memicu SOS. PIN ini hanya berfungsi selama insiden SOS/Paksaan aktif.",
        "incidentControlDefaultPin": "PIN kontrol insiden SOS default: {{pin}}",
        "incidentControlMode": "Saat PIN ini dimasukkan",
        "incidentControlModeHelp": "Pilih apa yang dilakukan PIN ini selama insiden SOS/Paksaan aktif.",
        "incidentControlModeHelpAcknowledgeThenClear": "Masukan valid pertama mengakui insiden aktif dan menjeda pengingat. Masukan valid kedua menghapusnya.",
        "incidentControlModes": {
          "disabled": "Tidak melakukan apa-apa / Nonaktif",
          "acknowledge": "Akui insiden",
          "clear": "Hapus insiden",
          "acknowledgeThenClear": "Akui dahulu, hapus pada masukan kedua"
        },
        "newIncidentControlPin": "PIN kontrol insiden SOS baru",
        "adminPinDialogHelp": "Masukkan PIN admin yang ada untuk mengotorisasi perubahan PIN darurat ini.",
        "defaultPinChanged": "PIN default sudah diubah.",
        "offWarning": "SOS / Paksaan nonaktif, jadi PIN ini belum berfungsi."
      },
      "notifications": {
        "title": "Notifikasi dan eskalasi",
        "severity": "Tingkat keparahan",
        "severityHelp": "Mengatur bagaimana notifikasi SOS/Paksaan dikirim oleh mesin notifikasi yang ada, termasuk aturan penimpaan suara, getaran, dan volume per perangkat.",
        "repeatUntil": "Ulangi notifikasi",
        "repeatUntilHelp": "Mengatur kapan pengingat darurat berhenti.",
        "repeatInterval": "Interval pengulangan (detik)",
        "repeatIntervalHelp": "Minimum 30 detik. Default 300 detik.",
        "groupsHelp": "Grup notifikasi yang menerima insiden SOS / Paksaan.",
        "devicesHelp": "Perangkat notifikasi langsung yang menerima insiden SOS / Paksaan.",
        "volumeOverrideTitle": "Penimpaan volume",
        "volumeOverrideHint": "Penimpaan volume diatur per perangkat di Notifikasi > Perangkat.",
        "openDevices": "Buka perangkat notifikasi",
        "peopleLabel": "Orang yang diberi tahu",
        "peopleHelp": "Setiap orang diberi tahu di semua ponsel yang ditetapkan untuknya. Ponsel yang memiliki kedua aplikasi hanya diberi tahu sekali, melalui aplikasi RUBISE.",
        "personNoPhone": "Belum ada ponsel yang ditetapkan. Tetapkan dari bagian Pengguna.",
        "noPeople": "Belum ada pengguna yang diaktifkan. Tambahkan orang dari bagian Pengguna.",
        "moreTargets": "Target tambahan",
        "moreTargetsCount": "Target tambahan (dipilih: {{count}})",
        "moreTargetsHelp": "Grup notifikasi dan ponsel individual untuk instalasi yang tidak berbasis orang.",
        "volumeOverrideCompanionHint": "Hanya berlaku untuk ponsel dengan aplikasi Companion dan diatur per perangkat di Notifikasi > Perangkat. Ponsel dengan aplikasi RUBISE memakai suara alarm yang diatur di aplikasi."
      },
      "repeat": {
        "never": "Jangan ulangi",
        "acknowledged": "Sampai diakui",
        "cleared": "Sampai dihapus"
      },
      "sources": {
        "title": "Sumber darurat",
        "description": "Sensor khusus dan input perangkat keras dapat membuat insiden SOS / Paksaan tanpa menjadi kontrol alarm normal.",
        "addTitle": "Tambah sumber darurat",
        "editTitle": "Edit sumber darurat",
        "profile": "Profil",
        "behavior": "Perilaku",
        "participation": "Peran dalam alarm",
        "emergencyOnly": "Sumber khusus darurat",
        "alsoAlarmSensor": "Juga sensor alarm",
        "emergencyOnlyHelp": "Sumber khusus darurat dipindahkan ke zona SOS tersembunyi yang tidak memicu. Gunakan juga-sensor-alarm hanya jika input yang sama ini harus berperan dalam mode alarm normal."
      },
      "actions": {
        "acknowledge": "Akui",
        "clearIncident": "Hapus insiden",
        "setDuressPin": "Atur PIN Paksaan",
        "setSosPin": "Atur PIN SOS",
        "addSource": "Tambah sumber",
        "testDuress": "Uji insiden Paksaan",
        "testSos": "Uji insiden SOS",
        "setIncidentControlPin": "Atur PIN kontrol SOS"
      },
      "recent": {
        "title": "Insiden terbaru",
        "empty": "Tidak ada insiden terbaru untuk ditampilkan.",
        "description": "Aktivitas SOS/Paksaan terbaru ditampilkan untuk tinjauan cepat. Catatan audit tetap disimpan meskipun daftar ini dibersihkan.",
        "displayWindow": "Jendela tampilan insiden terbaru",
        "displayWindowHelp": "Mengatur berapa lama insiden yang sudah dihapus tetap terlihat di daftar ini. Tidak menghapus catatan audit.",
        "displayWindow7": "7 hari",
        "displayWindow14": "14 hari",
        "displayWindow30": "30 hari",
        "displayWindowAll": "Semua",
        "clear": "Hapus insiden terbaru",
        "clearConfirmTitle": "Hapus insiden terbaru?",
        "clearConfirmBody": "Ini hanya menyembunyikan insiden yang sudah dihapus dari daftar terbaru SOS / Paksaan. Catatan audit dan riwayat alarm tetap disimpan.",
        "emptyAfterClear": "Insiden yang sudah dihapus tetap disimpan di riwayat audit."
      },
      "audit": {
        "sos_triggered": "Insiden dibuat",
        "sos_cleared": "Insiden dihapus",
        "sos_acknowledged": "Insiden diakui",
        "sos_pin_changed": "PIN SOS diubah",
        "duress_pin_changed": "PIN Paksaan diubah",
        "sos_clear_policy_changed": "Kebijakan penghapusan diubah",
        "ack_clear_pin_changed": "PIN kontrol insiden SOS diubah",
        "sos_acknowledged_by_incident_control_pin": "Insiden diakui dengan PIN kontrol insiden SOS",
        "sos_cleared_by_incident_control_pin": "Insiden dihapus dengan PIN kontrol insiden SOS",
        "sos_incident_control_pin_rejected": "PIN kontrol insiden SOS ditolak",
        "sos_notification_action_rejected": "Tindakan notifikasi SOS ditolak",
        "sos_audible_action_blocked": "Langkah otomatisasi dijaga tetap senyap selama paksaan"
      },
      "errors": {
        "pinMin6": "PIN darurat minimal 6 digit",
        "pickSource": "Pilih sumber darurat terkelola terlebih dahulu",
        "confirmDefaultDuressPin": "Ubah PIN Paksaan atau centang \"Saya mengerti\" sebelum mengaktifkan PIN Paksaan.",
        "confirmDefaultSosPin": "Ubah PIN SOS atau centang \"Saya mengerti\" sebelum mengaktifkan PIN SOS.",
        "confirmDefaultIncidentControlPin": "Ubah PIN kontrol insiden SOS atau centang \"Saya mengerti\" sebelum mengaktifkannya."
      },
      "haEvents": {
        "title": "Peristiwa Home Assistant",
        "description": "Insiden SOS/Paksaan juga memancarkan peristiwa Home Assistant sehingga pengguna tingkat lanjut dapat membuat otomatisasi di luar RUBISE Home Alarm.",
        "expand": "Tampilkan nama peristiwa"
      },
      "incidents": {
        "duressCreated": "Insiden Paksaan dibuat",
        "sosCreated": "Insiden SOS dibuat",
        "cleared": "Insiden SOS dihapus",
        "acknowledged": "Insiden SOS diakui",
        "event": "Peristiwa SOS / Paksaan",
        "testIncident": "Insiden uji",
        "sourceLine": "Sumber: {{source}}",
        "actorLine": "Sumber: {{source}} · Oleh: {{actor}}",
        "statusCreated": "Aktif",
        "statusAcknowledged": "Diakui",
        "statusCleared": "Dihapus",
        "acknowledgeAdminPinHelp": "Masukkan PIN admin atau PIN kontrol insiden SOS yang valid dan diizinkan mengakui insiden.",
        "clearAdminPinHelp": "Masukkan PIN admin atau PIN kontrol insiden SOS yang valid dan diizinkan menghapus insiden.",
        "statusHeldBack": "Dijaga tetap senyap"
      },
      "readiness": {
        "title": "Kesiapan darurat",
        "description": "Gunakan daftar periksa ini sebelum mengandalkan SOS / Paksaan dalam keadaan darurat sungguhan. Ini hanya panduan; backend tetap menegakkan semua aturan keamanan.",
        "readyBadge": "Siap",
        "summaryReady": "Pengaturan inti SOS / Paksaan tampak siap.",
        "summaryWarnings": "{{count}} item mungkin perlu ditinjau sebelum diandalkan.",
        "privacyTitle": "Privasi paksaan senyap",
        "privacyDesc": "Paksaan senyap menjaga permukaan alarm normal tetap tenang. UI admin/konfigurasi tetap dapat menampilkan insiden untuk keselamatan dan tinjauan audit.",
        "systemEnabledTitle": "SOS / Paksaan aktif",
        "systemEnabledDesc": "PIN darurat, sumber, gestur, dan maksud panel dapat membuat insiden.",
        "systemDisabledTitle": "SOS / Paksaan nonaktif",
        "systemDisabledDesc": "Sinyal darurat tidak akan membuat insiden SOS / Paksaan sampai fitur diaktifkan.",
        "duressReadyTitle": "PIN Paksaan siap",
        "duressReadyDesc": "PIN Paksaan aktif dan tidak memakai PIN darurat default.",
        "duressDefaultTitle": "PIN Paksaan masih default",
        "duressDefaultDesc": "Ubah PIN Paksaan atau konfirmasi default secara eksplisit sebelum mengaktifkannya untuk penggunaan nyata.",
        "duressDisabledTitle": "PIN Paksaan nonaktif",
        "duressDisabledDesc": "Paksaan mematikan siaga melalui PIN dinonaktifkan. Sumber darurat lain tetap dapat dipakai jika diaktifkan.",
        "sosReadyTitle": "PIN SOS siap",
        "sosReadyDesc": "PIN SOS aktif dan tidak memakai PIN darurat default.",
        "sosDefaultTitle": "PIN SOS masih default",
        "sosDefaultDesc": "Ubah PIN SOS atau konfirmasi default secara eksplisit sebelum mengaktifkannya untuk penggunaan nyata.",
        "sosDisabledTitle": "PIN SOS nonaktif",
        "sosDisabledDesc": "Aktivasi darurat eksplisit melalui PIN SOS dinonaktifkan. Sumber darurat lain tetap dapat dipakai jika diaktifkan.",
        "notificationsReadyTitle": "Notifikasi tersedia",
        "notificationsReadyDesc": "SOS / Paksaan dapat memakai mesin notifikasi dan aturan pengiriman perangkat yang ada.",
        "notificationsDisabledTitle": "Notifikasi dinonaktifkan",
        "notificationsDisabledDesc": "Insiden darurat tetap dapat dicatat, tetapi notifikasi mungkin tidak sampai ke siapa pun.",
        "targetsReadyTitle": "Target notifikasi dipilih",
        "targetsReadyDesc": "Grup atau perangkat yang dikonfigurasi akan menerima notifikasi SOS / Paksaan.",
        "targetsMissingTitle": "Tidak ada target SOS / Paksaan yang dipilih",
        "targetsMissingDesc": "Pilih setidaknya satu grup atau perangkat notifikasi agar kontak tepercaya diberi peringatan.",
        "testReadyTitle": "Uji terkirim baru-baru ini",
        "testReadyDesc": "Uji SOS / Paksaan dari panel konfigurasi ada di log audit.",
        "testMissingTitle": "Tidak ditemukan uji terbaru",
        "testMissingDesc": "Kirim insiden uji setelah mengonfigurasi target dan perilaku pengiriman perangkat.",
        "repeatReadyTitle": "Pengingat berulang aktif",
        "repeatReadyDesc": "Insiden aktif akan diulang sampai kondisi berhenti yang dikonfigurasi.",
        "repeatOffTitle": "Pengingat berulang nonaktif",
        "repeatOffDesc": "Notifikasi darurat dikirim sekali kecuali ada tindakan insiden lain.",
        "clearProtectedTitle": "Penghapusan memerlukan PIN admin",
        "clearProtectedDesc": "Menghapus insiden aktif memerlukan konfirmasi admin.",
        "clearUnprotectedTitle": "Penghapusan tidak memerlukan PIN admin",
        "clearUnprotectedDesc": "Insiden dapat dihapus dari panel ini tanpa memasukkan PIN admin.",
        "sourcesReadyTitle": "Sumber darurat dikonfigurasi",
        "sourcesReadyDesc": "Setidaknya satu sensor khusus atau sumber perangkat keras dapat membuat insiden.",
        "sourcesMissingTitle": "Tidak ada sumber darurat yang dikonfigurasi",
        "sourcesMissingDesc": "Ini tidak masalah jika Anda hanya memakai PIN darurat atau gestur kartu.",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} item",
        "summaryWarningOne": "1 item mungkin perlu ditinjau sebelum diandalkan.",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarnings_one": "{{count}} item mungkin perlu ditinjau sebelum diandalkan."
      },
      "testing": {
        "title": "Pengujian dan pratinjau pengiriman",
        "summary": "Pratinjau siapa yang akan diberi tahu dan kirim insiden uji yang disengaja.",
        "description": "Gunakan ini sebelum mengandalkan SOS / Paksaan. Uji membuat entri audit tetapi ditandai sebagai uji panel konfigurasi.",
        "severity": "Tingkat keparahan",
        "targets": "Akan memberi tahu",
        "repeat": "Kebijakan pengulangan",
        "lastTest": "Uji terakhir",
        "noLastTest": "Belum ada insiden uji yang dikirim",
        "lastTestBadge": "Sudah diuji",
        "noTestBadge": "Belum diuji",
        "noTargets": "Tidak ada target yang dipilih",
        "moreTargets": "+ {{count}} lagi",
        "deliveryTitle": "Perilaku pengiriman perangkat",
        "deliveryDesc": "SOS / Paksaan memakai mesin notifikasi yang ada, termasuk pengaturan suara, getaran, bahasa, dan penimpaan volume per perangkat.",
        "confirm": "Ini mengirim notifikasi nyata kepada semua orang yang menerima insiden SOS / Paksaan dan membuat insiden uji. Hapus setelah selesai.",
        "send": "Kirim uji"
      },
      "escalation": {
        "summary": "Eskalasi SOS / Paksaan dikonfigurasi di Notifikasi. Eskalasi hanya berjalan jika insiden tetap aktif setelah jeda eskalasi.",
        "openSettings": "Buka pengaturan eskalasi"
      },
      "acknowledgement": {
        "title": "Perilaku pengakuan",
        "description": "Pengakuan menegaskan bahwa insiden sudah dilihat. Pengakuan tidak menghapus keadaan darurat dengan sendirinya.",
        "stopReminders": "Pengakuan menghentikan pengingat berulang",
        "stopRemindersHelp": "Default aktif. Insiden tetap aktif, tetapi notifikasi pengingat berhenti setelah pengakuan.",
        "stopEscalation": "Pengakuan menghentikan eskalasi",
        "stopEscalationHelp": "Default nonaktif. Biarkan eskalasi aktif kecuali alur kerja Anda menganggap pengakuan sudah cukup untuk menghentikan eskalasi.",
        "sendConfirmation": "Kirim konfirmasi pengakuan",
        "sendConfirmationHelp": "Kirim konfirmasi hasil kembali ke perangkat yang mengakui insiden saat konfirmasi yang dapat ditindaklanjuti diaktifkan.",
        "requirePin": "Wajibkan PIN untuk mengakui",
        "requirePinHelp": "Jika diaktifkan, mengakui dari panel ini memerlukan PIN admin atau PIN kontrol insiden SOS yang aktif."
      },
      "recipients": {
        "title": "Siapa yang diberi tahu",
        "noOneElse": "Tidak ada orang lain yang akan diberi tahu. Tambahkan ponsel atau orang lain.",
        "noOneElseHelp": "Anda tetap dapat menyimpan. Rumah satu orang dapat mengandalkan sirene atau otomatisasi.",
        "affected": "Memengaruhi: {{ways}}",
        "checking": "Memeriksa siapa yang akan diberi tahu...",
        "unavailable": "Tidak dapat memeriksa siapa yang akan diberi tahu.",
        "unavailableHelp": "Ini tidak memastikan bahwa ada yang akan diberi tahu.",
        "nobodyElse": "Tidak ada orang lain",
        "viaEscalation": "{{name}} (nanti, jika belum dihapus)",
        "noWays": "Belum ada cara memulai SOS yang aktif.",
        "phoneWay": "Tombol SOS di {{name}}",
        "pill": "Periksa siapa yang diberi tahu",
        "personNoPhone": "{{name}} tidak memiliki ponsel yang dapat menerima notifikasi alarm.",
        "personDisabled": "{{name}} dinonaktifkan atau sudah tidak ada."
      },
      "guide": {
        "howItEnds": "Untuk mengakhiri insiden, masukkan PIN normal di panel dinding atau keypad, meskipun alarm sudah menampilkan Tidak siaga.",
        "open": "Pengaturan terpandu",
        "stepOf": "Langkah {{step}} dari {{total}}: {{title}}",
        "stepStart": "Cara memulainya",
        "stepAction": "Apa yang dilakukannya",
        "stepWho": "Siapa yang diberi tahu",
        "stepTest": "Uji aman",
        "testHelp": "Ini mengirim pemberitahuan uji ke ponsel ini. Tanpa sirene, tanpa alarm, dan tanpa insiden.",
        "testSend": "Kirim uji",
        "checkReceipts": "Periksa tanda terima",
        "sent": "Terkirim",
        "received": "Diterima",
        "unknown": "Belum dikonfirmasi",
        "failed": "Tidak diterima",
        "cooldown": "Tunggu beberapa detik, lalu coba lagi.",
        "testFailed": "Uji tidak dapat dikirim."
      }
    },
    "setupWizard": {
      "title": "Pengaturan Alarm Terpandu",
      "description": "Konfigurasikan pengguna, zona, mode, target notifikasi, ponsel Aplikasi RUBISE, SOS, Perangkat/kamera, dan peta sensor — dengan tab lengkap hanya satu klik jauhnya.",
      "loading": "Memuat status pengaturan...",
      "exit": "Tutup",
      "back": "Kembali",
      "next": "Berikutnya",
      "skip": "Lewati untuk sekarang",
      "finish": "Selesaikan tinjauan pengaturan",
      "notCompleted": "Wizard pengaturan belum diselesaikan.",
      "lastCompleted": "Terakhir selesai: {{time}}",
      "stepProgress": "Langkah {{current}} dari {{total}}",
      "testResult": "{{status}} pada {{time}}",
      "overviewPrompt": {
        "title": "Selesaikan pengaturan alarm terpandu",
        "description": "Wizard singkat memeriksa pengguna, zona, mode siaga, notifikasi, ponsel Aplikasi RUBISE, SOS / Paksaan, riwayat, Perangkat/kamera, dan cara sensor ditambahkan.",
        "start": "Mulai pengaturan terpandu",
        "dismiss": "Abaikan"
      },
      "status": {
        "ready": "Siap",
        "warning": "Perlu ditinjau",
        "missing": "Belum ada",
        "optional": "Opsional",
        "skipped": "Dilewati"
      },
      "overall": {
        "ready": {
          "title": "Pengaturan tampak siap",
          "description": "Pemeriksaan pengaturan alarm yang wajib lolos. Item opsional masih dapat disempurnakan nanti."
        },
        "warning": {
          "title": "Pengaturan dapat dipakai dengan item yang perlu ditinjau",
          "description": "Tidak ada item pengaturan wajib yang hilang, tetapi satu atau beberapa area sebaiknya diuji atau ditinjau sebelum mengandalkan sistem."
        },
        "missing": {
          "title": "Pengaturan masih memerlukan item wajib",
          "description": "Lengkapi item yang hilang sebelum mengandalkan RUBISE Home Alarm untuk perlindungan."
        }
      },
      "steps": {
        "users": {
          "short": "Pengguna",
          "title": "Pengguna dan PIN",
          "description": "Pastikan setidaknya satu admin aktif dapat mengelola dan memulihkan alarm.",
          "helper": "Buat pengguna admin dengan PIN atau kredensial yang didukung. Nilai PIN ditulis melalui API pengguna aman yang sama dengan tab Pengguna."
        },
        "zones": {
          "short": "Zona",
          "title": "Zona alarm",
          "description": "Buat area alarm normal tempat sensor berada.",
          "helper": "Gunakan zona untuk cakupan alarm yang sebenarnya. Area khusus peringatan dan khusus SOS tetap terpisah dari pemicuan alarm normal."
        },
        "sensors": {
          "short": "Sensor",
          "title": "Sensor",
          "description": "Tinjau sensor terkelola dan tetapkan sensor aktif ke zona alarm normal.",
          "helper": "Sensor dikonfigurasi di tab Sensor lengkap agar pemasangan, pengikatan, dan antrean tinjauan tetap terlihat."
        },
        "modes": {
          "short": "Mode",
          "title": "Mode siaga",
          "description": "Pastikan Siagakan di rumah atau Siagakan keluar melindungi setidaknya satu zona normal.",
          "helper": "Tinjau zona mana yang berperan di setiap mode siaga. Wizard hanya memeriksa kesiapan; wizard tidak menyiagakan alarm."
        },
        "notifications": {
          "short": "Target",
          "title": "Target notifikasi",
          "description": "Konfigurasikan setidaknya satu perangkat atau grup notifikasi yang aktif (layanan notify Home Assistant, HTML5, atau target lain).",
          "helper": "Gunakan langkah ini untuk layanan notify generik dan grup. Ponsel Aplikasi RUBISE diatur pada langkah berikutnya di Perangkat."
        },
        "notification_test": {
          "short": "Uji notifikasi",
          "title": "Uji pengiriman notifikasi",
          "description": "Kirim notifikasi uji pengaturan yang aman untuk memastikan pengiriman berfungsi.",
          "helper": "Ini hanya mengirim pesan uji. Ini tidak memicu alarm, SOS / Paksaan, Peringatan Sensor, atau resep."
        },
        "history_card": {
          "short": "Riwayat/kartu",
          "title": "Riwayat dan Smart Alarm Card",
          "description": "Pastikan Anda memiliki permukaan kontrol harian yang jelas dan cara untuk meninjau riwayat.",
          "helper": "Ikhtisar adalah dasbor kesehatan. Smart Alarm Card adalah permukaan kontrol, dan Riwayat adalah log peristiwa terperinci."
        },
        "review": {
          "short": "Tinjauan",
          "title": "Tinjauan kesiapan",
          "description": "Tinjau ringkasan pengaturan dan selesaikan wizard.",
          "helper": "Menyelesaikan wizard menyimpan snapshot kesiapan untuk UI. Ini tidak mengubah status atau perilaku alarm."
        },
        "welcome": {
          "short": "Selamat datang",
          "title": "Selamat datang",
          "description": "Mulai dengan yang esensial dan biarkan konfigurasi lanjutan hanya satu klik jauhnya.",
          "helper": "Gunakan wizard ini untuk pengaturan pertama kali. Buka tab lengkap kapan pun Anda memerlukan penyetelan terperinci."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Paksaan",
          "description": "Tinjau PIN darurat, paksaan senyap, perilaku panik, dan target notifikasi.",
          "helper": "SOS / Paksaan bersifat opsional, tetapi perilaku darurat harus ditentukan dengan sengaja sebelum ada yang mengandalkannya."
        },
        "mobile": {
          "short": "Ponsel",
          "title": "Aplikasi RUBISE / ponsel seluler",
          "description": "Daftarkan ponsel companion agar menjadi target notifikasi dan dapat membuka tindakan ponsel yang aman nanti.",
          "helper": "Ponsel didaftarkan di Perangkat → Perangkat Notifikasi. Langkah ini tidak mengonfigurasi App Check cloud."
        },
        "devices": {
          "short": "Perangkat",
          "title": "Perangkat dan kamera",
          "description": "Gunakan hub Perangkat untuk ponsel, kamera, tindakan alarm, sumber peristiwa, dan alat siklus hidup.",
          "helper": "Kamera yang didaftarkan di sini membuat Sensor Kamera terkelola yang nanti Anda tetapkan di Sensor atau Zona."
        },
        "sensors_guide": {
          "short": "Peta sensor",
          "title": "Bagaimana sensor masuk ke RUBISE",
          "description": "Sensor berada di tab Sensor. RF Bridge, Pengelola MQTT, Pengelola ESPHome, dan Kamera masing-masing mengisi registri itu dengan cara berbeda.",
          "helper": "Langkah ini menjelaskan petanya. Langkah ini tidak memasangkan perangkat keras atau mengedit catatan sensor."
        }
      },
      "actions": {
        "openUsers": "Buka Pengguna",
        "openZones": "Buka Zona",
        "openSensors": "Buka Sensor",
        "openRfBridge": "Buka RF Bridge",
        "openModes": "Buka Mode",
        "openNotifications": "Buka Notifikasi",
        "sendTestNotification": "Kirim notifikasi uji",
        "openRecipes": "Buka Resep",
        "openAlarmCard": "Buka Kartu Alarm",
        "openHistory": "Buka Riwayat",
        "openOverview": "Buka Ikhtisar",
        "openDevices": "Buka Perangkat",
        "saveUser": "Simpan pengguna",
        "updateUser": "Perbarui pengguna",
        "saveZone": "Simpan zona",
        "saveMode": "Simpan mode",
        "saveNotifyTarget": "Simpan target",
        "saveNotificationGroup": "Simpan grup",
        "saveHistoryCard": "Simpan pengaturan riwayat dan kartu",
        "openSos": "Buka SOS / Paksaan",
        "saveSos": "Simpan dasar SOS / Paksaan",
        "openTab": "Buka tab",
        "markReviewed": "Tandai sudah ditinjau",
        "openMqttManager": "Buka Pengelola MQTT",
        "openEsphomeManager": "Buka Pengelola ESPHome",
        "openMobileDevices": "Buka Perangkat (ponsel)",
        "openCameras": "Buka Kamera",
        "openAlarmActions": "Buka Tindakan Alarm"
      },
      "fields": {
        "testTarget": "Uji target",
        "severity": "Tingkat keparahan uji",
        "userToEdit": "Pengguna yang diedit",
        "createNewUser": "Buat pengguna baru",
        "userName": "Nama pengguna",
        "role": "Peran",
        "userEnabled": "Pengguna aktif",
        "pin": "PIN",
        "confirmPin": "Konfirmasi PIN",
        "adminPin": "PIN admin",
        "zoneToEdit": "Zona yang diedit",
        "createNewZone": "Buat zona baru",
        "zoneName": "Nama zona",
        "zoneSensors": "Sensor di zona ini",
        "sensorToEdit": "Sensor yang diedit",
        "createNewSensor": "Buat sensor baru",
        "sensorSource": "Sumber sensor",
        "sensorId": "ID sensor",
        "sensorIdHelper": "Gunakan ID huruf kecil yang stabil seperti entry_door.",
        "sensorName": "Nama sensor",
        "sensorType": "Jenis sensor",
        "zone": "Zona",
        "noZone": "Belum ada zona",
        "recommendedHaSensor": "Sensor Home Assistant yang disarankan",
        "chooseHaSensor": "Pilih sensor Home Assistant",
        "entityId": "ID entitas",
        "mqttTopic": "Topik MQTT",
        "mqttTopicHelper": "Gunakan topik per sensor yang menerbitkan status sensor ini.",
        "sensorEnabled": "Sensor aktif",
        "armMode": "Mode siaga",
        "modeLabel": "Label mode",
        "triggerType": "Jenis pemicu",
        "exitDelay": "Jeda keluar",
        "entryDelay": "Jeda masuk",
        "modeEnabled": "Mode aktif",
        "activeZones": "Zona aktif",
        "notificationsEnabled": "Notifikasi aktif",
        "notifyService": "Layanan notify",
        "notifyServiceHelper": "Contoh: notify.mobile_app_pixel_9",
        "notifyName": "Nama target",
        "notificationLanguage": "Bahasa notifikasi",
        "targetEnabled": "Target aktif",
        "groupName": "Nama grup",
        "actionType": "Jenis tindakan",
        "actionName": "Nama target tindakan",
        "actionEntityId": "ID entitas tindakan",
        "eventType": "Jenis peristiwa",
        "eventDataJson": "JSON data peristiwa",
        "actionTarget": "Target tindakan",
        "testAction": "Uji tindakan",
        "historyPanel": "Aktifkan panel Riwayat",
        "cardResourceUrl": "URL sumber daya Smart Alarm Card",
        "sosEnabled": "Aktifkan SOS / Paksaan",
        "defaultDuressBehavior": "Perilaku Paksaan default",
        "defaultSosBehavior": "Perilaku SOS default"
      },
      "empty": {
        "noNotificationTargets": "Tidak ada target notifikasi yang aktif",
        "noneYet": "Belum ada",
        "noSensors": "Belum ada sensor terkelola",
        "noZones": "Belum ada zona normal",
        "noActionTargets": "Belum ada target tindakan"
      },
      "errors": {
        "loadFailed": "Gagal memuat status pengaturan terpandu.",
        "saveFailed": "Gagal menyimpan kemajuan pengaturan terpandu.",
        "testFailed": "Gagal mengirim uji pengaturan.",
        "nameRequired": "Nama wajib diisi.",
        "pinRequired": "PIN wajib diisi.",
        "pinMismatch": "Nilai PIN tidak cocok.",
        "adminPinRequired": "PIN admin wajib diisi.",
        "userRequired": "Pilih pengguna terlebih dahulu.",
        "zoneNameRequired": "Nama zona wajib diisi.",
        "sensorIdRequired": "ID sensor wajib diisi.",
        "sensorIdFormat": "ID sensor boleh memakai huruf, angka, garis bawah, dan tanda hubung.",
        "sensorNameRequired": "Nama sensor wajib diisi.",
        "entityRequired": "ID entitas wajib diisi.",
        "topicRequired": "Topik MQTT wajib diisi.",
        "notifyServiceRequired": "Layanan notify wajib diisi.",
        "groupNameRequired": "Nama grup wajib diisi.",
        "eventTypeRequired": "Jenis peristiwa wajib diisi.",
        "jsonRequired": "Data peristiwa harus berupa JSON yang valid. Gunakan {} jika tidak ada data yang diperlukan.",
        "actionTargetRequired": "Pilih target tindakan terlebih dahulu."
      },
      "metrics": {
        "users": "Pengguna",
        "admins": "Admin",
        "admin_credentials": "Kredensial admin",
        "normal_zones": "Zona normal",
        "managed": "Terkelola",
        "enabled": "Aktif",
        "assigned_enabled": "Aktif yang ditetapkan",
        "unassigned_enabled": "Aktif yang belum ditetapkan",
        "rf_bridge_paired": "RF terpasang",
        "armed_home_sensors": "Sensor Siaga di rumah",
        "armed_away_sensors": "Sensor Siaga keluar",
        "notifications_enabled": "Notifikasi aktif",
        "enabled_devices": "Perangkat aktif",
        "groups": "Grup",
        "unavailable": "Tidak tersedia",
        "ok": "Hasil",
        "target_type": "Jenis target",
        "target_id": "Target",
        "sent_devices": "Perangkat yang dikirimi",
        "tested_at": "Diuji pada",
        "alarm_reactions": "Reaksi alarm",
        "action_targets": "Target tindakan",
        "last_test": "Uji terakhir",
        "history_enabled": "Riwayat aktif",
        "smart_card_ready": "Kartu pintar siap",
        "skipped": "Dilewati",
        "execution": "Eksekusi",
        "message": "Pesan",
        "enabled_modes": "Mode aktif",
        "armed_home_zones": "Zona Siaga di rumah",
        "armed_away_zones": "Zona Siaga keluar",
        "sos_enabled": "SOS aktif",
        "duress_pin_enabled": "PIN Paksaan",
        "sos_pin_enabled": "PIN SOS",
        "companion_devices": "Ponsel Companion",
        "pending_registrations": "Pendaftaran tertunda",
        "active_registrations": "Pendaftaran aktif",
        "managed_cameras": "Kamera terkelola",
        "cameras": "Kamera",
        "devices_reviewed": "Perangkat yang ditinjau",
        "enabled_managed": "Sensor aktif"
      },
      "readiness": {
        "ready": "Konfigurasi saat ini lolos pemeriksaan ini.",
        "warning": "Area ini dapat dipakai, tetapi sebaiknya ditinjau atau diuji.",
        "missing": "Area wajib ini masih perlu diatur sebelum Anda mengandalkan alarm.",
        "optional": "Langkah ini opsional untuk pengaturan khusus notifikasi atau manual.",
        "skipped": "Anda memilih melewati langkah ini untuk sekarang."
      },
      "saved": "Tersimpan. Pengaturan Terpandu menyegarkan pemeriksaan kesiapan.",
      "welcome": {
        "title": "Atur RUBISE Home Alarm tanpa meninggalkan wizard",
        "description": "Asisten ini membuat pengguna, zona, mode, target notifikasi, jalur ponsel Aplikasi RUBISE, tinjauan SOS / Paksaan, pengaturan riwayat, panduan Perangkat/kamera, dan orientasi sensor yang esensial, yang dipakai bagian panel lainnya.",
        "principle": "Wizard menulis ke konfigurasi yang sama dengan tab biasa. Wizard hanya menyimpan kemajuan pengaturan secara terpisah."
      },
      "lists": {
        "users": "Pengguna",
        "zones": "Zona",
        "sensors": "Sensor",
        "notificationTargets": "Target notifikasi",
        "actionTargets": "Target tindakan",
        "credentials": "Metadata penautan ulang kredensial",
        "companionTargets": "Target companion Aplikasi RUBISE",
        "cameras": "Kamera terkelola"
      },
      "direct": {
        "users": {
          "title": "Buat atau edit pengguna",
          "enabledHelp": "Pengguna yang dinonaktifkan tetap tersimpan tetapi tidak dapat mengoperasikan alarm.",
          "adminPinHelp": "Diperlukan jika pengaturan terlindungi yang ada memerlukan konfirmasi admin.",
          "firstAdminHelp": "Belum ada admin RUBISE, sehingga Anda dapat membuat admin pertama tanpa PIN admin yang sudah ada. Profil admin dapat mengubah setiap pengaturan dan membuka konfigurasi dari aplikasi. Untuk penggunaan sehari-hari, tetapkan profil Pengguna."
        },
        "zones": {
          "title": "Buat atau edit zona alarm normal",
          "templates": {
            "entrance": "Pintu masuk",
            "garage": "Garasi",
            "interior": "Dalam ruangan",
            "outdoor": "Luar ruangan",
            "perimeter": "Perimeter"
          }
        },
        "sensors": {
          "title": "Buat atau edit sensor terkelola",
          "enabledHelp": "Sensor yang dinonaktifkan tetap tersimpan tetapi tidak berperan dalam mode siaga.",
          "rfHelp": "Pemasangan RF ditangani oleh tab RF Bridge agar detail pemasangan tidak hilang saat tinjauan."
        },
        "modes": {
          "title": "Konfigurasikan mode siaga normal",
          "enabledHelp": "Mode yang dinonaktifkan tetap tersimpan tetapi tidak tersedia sebagai tindakan siaga normal.",
          "advancedTitle": "Cakupan mode",
          "advancedHelp": "Pilih zona mana yang dilindungi mode ini. Jeda masuk dan keluar memakai detik."
        },
        "notifications": {
          "explanation": "Buat target atau grup notifikasi yang aktif agar peristiwa alarm dapat sampai ke orang.",
          "enabledHelp": "Menonaktifkan notifikasi mempertahankan target tetap tersimpan tetapi menghentikan pengiriman normal.",
          "targetTitle": "Tambah layanan notify atau target generik",
          "targetEnabledHelp": "Target yang dinonaktifkan tetap tersimpan tetapi tidak dipakai untuk pengiriman.",
          "groupTitle": "Tambah grup notifikasi",
          "groupsExisting": "Grup yang ada tercantum di Notifikasi > Grup.",
          "groupsEmpty": "Belum ada grup notifikasi yang dikonfigurasi."
        },
        "actions": {
          "title": "Tambah target tindakan yang aman",
          "entityHelp": "Gunakan entitas Home Assistant yang dapat dikendalikan seperti light.hall, switch.siren, scene.night, atau script.alert."
        },
        "history": {
          "explanation": "Aktifkan Riwayat dan pastikan sumber daya Smart Alarm Card tersedia untuk dasbor.",
          "historyHelp": "Riwayat menyimpan log peristiwa terperinci yang dipakai untuk tinjauan dan pemecahan masalah.",
          "cardHelp": "Gunakan URL sumber daya Smart Alarm Card yang terpasang kecuali Anda menghosting kartu di tempat lain."
        },
        "mobile": {
          "explanation": "Aplikasi RUBISE terdaftar di Perangkat → Perangkat Notifikasi. Setelah tertaut, ponsel menjadi target notifikasi dan nanti dapat membuka tindakan ponsel yang aman setelah pemeriksaan kesiapan pengaturan.",
          "statusTitle": "Status pendaftaran ponsel",
          "empty": "Belum ada target notifikasi companion Aplikasi RUBISE yang tertaut.",
          "pendingHelp": "{{count}} pendaftaran tertunda menunggu pengaturan admin di Perangkat.",
          "helper": "Izinkan pendaftaran ponsel pribadi pada pengguna jika perlu, lalu selesaikan pendaftaran tertunda di Perangkat → Perangkat Notifikasi."
        },
        "devices": {
          "explanation": "Perangkat adalah hub untuk ponsel, kamera, tindakan alarm, sumber peristiwa, dan alat siklus hidup. Pendaftaran yang berat tetap di tab itu.",
          "hubTitle": "Hub Perangkat",
          "hubBody": "Gunakan Perangkat Notifikasi untuk ponsel Aplikasi RUBISE, Kamera untuk sumber deteksi, Tindakan Alarm untuk sirene/lampu/skrip, dan Sumber Peristiwa untuk masukan kustom.",
          "camerasTitle": "Kamera",
          "camerasBody": "Daftarkan kamera Home Assistant atau ONVIF, aktifkan kanal deteksi (misalnya Orang), lalu tetapkan Sensor Kamera yang dihasilkan di Sensor atau Zona.",
          "camerasEmpty": "Belum ada kamera terkelola."
        },
        "sensorsGuide": {
          "title": "Tambahkan sensor Anda",
          "description": "Alarm hanya bereaksi pada sensor yang Anda tambahkan. Pilih asal sensor Anda.",
          "pathsTitle": "Dari mana sensor berasal",
          "assignReminder": "Setelah sensor ada, tetapkan ke zona dan pastikan Siagakan di rumah / Siagakan keluar mencakup zona tersebut.",
          "paths": {
            "sensors": {
              "title": "Tab Sensor",
              "body": "Tambahkan sensor biner Home Assistant dan entitas lain, tinjau kandidat tidak terkelola, dan edit detail sensor terkelola."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Pasangkan sensor RF di sini. Perangkat yang dipasangkan muncul sebagai sensor RF terkelola di tab Sensor."
            },
            "mqtt_manager": {
              "title": "Pengelola MQTT",
              "body": "Aktifkan pengikatan dan penemuan MQTT. Topik yang terikat menjadi sensor MQTT terkelola."
            },
            "esphome_manager": {
              "title": "Pengelola ESPHome",
              "body": "Bangun dan kelola keypad, panel, dan pembaca kredensial. Jalur ini lebih untuk perangkat keras/kontrol daripada sensor pintu/jendela."
            },
            "cameras": {
              "title": "Perangkat → Kamera",
              "body": "Kanal deteksi kamera membuat Sensor Kamera terkelola yang dapat memicu atau memberi peringatan saat ditetapkan."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Sensor manual/kustom",
        "mqtt": "Topik status MQTT",
        "ha_entity": "Sensor biner Home Assistant"
      },
      "actionTypes": {
        "light": "Lampu",
        "switch": "Sakelar",
        "siren": "Sirene",
        "scene": "Adegan",
        "script": "Skrip",
        "helper": "Pembantu",
        "custom_event": "Peristiwa kustom"
      },
      "testActions": {
        "turnOn": "Nyalakan",
        "turnOff": "Matikan",
        "toggle": "Alihkan"
      },
      "sos": {
        "explanation": "SOS / Paksaan menangani sinyal khusus darurat. Paksaan untuk situasi dipaksa mematikan siaga secara diam-diam; SOS untuk alur panik eksplisit atau butuh bantuan sekarang.",
        "enabledHelp": "Mengizinkan PIN darurat, sumber yang dikonfigurasi, gestur kartu, dan panel perangkat keras membuat insiden SOS / Paksaan.",
        "duressPinHelp": "PIN Paksaan default: {{pin}}. Gunakan saat seseorang memaksa Anda mematikan siaga; kontak tepercaya dapat diberi tahu secara senyap.",
        "sosPinHelp": "PIN SOS default: {{pin}}. Gunakan untuk aktivasi darurat eksplisit, panik keras, pencatatan khusus insiden, atau memicu alarm sesuai perilakunya.",
        "defaultPinWarning": "PIN darurat default mudah ditebak. Ubah kedua PIN sebelum mengandalkan mode SOS / Paksaan, atau izinkan default secara eksplisit untuk pengujian.",
        "adminPinHelp": "Diperlukan karena pengaturan SOS / Paksaan sensitif terhadap keamanan.",
        "behaviorGuide": "Panduan perilaku",
        "targetsConfigured": "SOS / Paksaan memiliki {{groups}} grup notifikasi dan {{devices}} perangkat langsung yang dipilih.",
        "inheritsNotificationTargets": "Belum ada target SOS / Paksaan khusus yang dipilih. Pengaturan pengiriman notifikasi yang ada tetap dapat dipakai; tersedia {{count}} target notifikasi aktif.",
        "noNotificationTargets": "Belum ada target notifikasi aktif yang dikonfigurasi. Tambahkan target notifikasi sebelum mengandalkan peringatan SOS / Paksaan."
      },
      "review": {
        "coreTitle": "Ringkasan pengaturan inti",
        "optionalTitle": "Area lanjutan opsional",
        "optionalDescription": "Tab ini berguna, tetapi tidak wajib untuk menyelesaikan pengaturan pertama kali. Buka saat pengaturan Anda memerlukan penyetelan lebih dalam.",
        "tabGuideTitle": "Fungsi setiap tab",
        "tabGuideDescription": "Gunakan peta cepat ini saat Anda perlu tahu di mana suatu pengaturan berada.",
        "status": {
          "configured": "Dikonfigurasi",
          "reviewed": "Sudah ditinjau",
          "notReviewed": "Belum ditinjau",
          "available": "Tersedia",
          "disabled": "Nonaktif"
        },
        "optionalDetails": {
          "configured": "Konfigurasi ada di area ini.",
          "notConfigured": "Belum ada pengaturan; tinjau hanya jika Anda memerlukan fitur ini.",
          "available": "Tersedia untuk konfigurasi nanti.",
          "disabled": "Fitur dinonaktifkan atau tidak tersedia."
        },
        "tabs": {
          "overview": {
            "title": "Ikhtisar",
            "description": "Dasbor kesehatan, ringkasan kesiapan, item perhatian, aktivitas terbaru, dan pintasan."
          },
          "users": {
            "title": "Pengguna",
            "description": "Orang, PIN admin, kredensial, penguncian PIN, dan akses akun."
          },
          "modes": {
            "title": "Mode",
            "description": "Siagakan di rumah, Siagakan keluar, Malam, Liburan, jeda, dan peran zona."
          },
          "zones": {
            "title": "Zona",
            "description": "Area alarm bernama seperti pintu masuk, perimeter, dalam ruangan, garasi, atau luar ruangan."
          },
          "sensors": {
            "title": "Sensor",
            "description": "Registri sensor alarm terkelola. Entitas HA dapat ditambahkan di sini; RF, MQTT, ESPHome, dan Kamera masing-masing mengisi daftar ini."
          },
          "sensor_alerts": {
            "title": "Peringatan Sensor",
            "description": "Aturan khusus peringatan yang memberi notifikasi tanpa mengubah status alarm utama."
          },
          "sos": {
            "title": "SOS / Paksaan",
            "description": "Paksaan senyap, perilaku panik, PIN darurat, sumber, insiden, dan uji."
          },
          "notifications": {
            "title": "Notifikasi",
            "description": "Perangkat notifikasi, grup, aturan, eskalasi, pengingat, dan templat pesan."
          },
          "recipes": {
            "title": "Resep",
            "description": "Reaksi alarm, tindakan terjadwal, jadwal liburan, dan pintasan penjadwal alarm."
          },
          "devices": {
            "title": "Perangkat",
            "description": "Perangkat Notifikasi (ponsel Aplikasi RUBISE), Kamera, Sensor Alarm, Tindakan Alarm, Sumber Peristiwa, dan alat siklus hidup."
          },
          "mqtt_manager": {
            "title": "Pengelola MQTT",
            "description": "Penerbitan MQTT opsional, perintah, penemuan, dan sensor berbasis MQTT."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Pemasangan RF terintegrasi, pengenalan sensor, antrean tinjauan, diagnostik, dan impor/ekspor."
          },
          "esphome_manager": {
            "title": "Pengelola ESPHome",
            "description": "Panel alarm ESPHome yang dihasilkan, maksud keypad, panel, dan status perangkat."
          },
          "alarm_card": {
            "title": "Kartu Alarm",
            "description": "Pengaturan Smart Alarm Card, sumber daya, perilaku dasbor, dan opsi kartu visual."
          },
          "system": {
            "title": "Sistem",
            "description": "Konfigurasi global, cadangan/pemulihan, log audit, pengaturan terpandu, dan alat pemeliharaan."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Aktif",
        "disabled": "Nonaktif",
        "passwordSet": "PIN admin atau kata sandi konfigurasi",
        "adminPinOnly": "Hanya PIN admin"
      },
      "dialog": {
        "title": "Otorisasi perubahan konfigurasi",
        "description": "Kunci Konfigurasi aktif. Masukkan PIN admin atau kata sandi Kunci Konfigurasi untuk menerapkan satu perubahan ini.",
        "placeholder": "PIN admin atau kata sandi Kunci Konfigurasi",
        "authorize": "Otorisasi perubahan",
        "invalidSecret": "PIN admin atau kata sandi Kunci Konfigurasi itu tidak diterima.",
        "lockedOut": "Perubahan konfigurasi dikunci selama {{seconds}} detik setelah percobaan gagal."
      },
      "system": {
        "title": "Kunci Konfigurasi",
        "heading": "Wajibkan otorisasi untuk setiap perubahan konfigurasi",
        "description": "Jika diaktifkan, panel tetap terlihat, tetapi setiap penyimpanan, penghapusan, persetujuan pemasangan, impor, pengaturan ulang, atau perubahan pengaturan memerlukan PIN admin atau kata sandi Kunci Konfigurasi. Ini tidak membuka kunci sesi.",
        "passwordStatus": "Metode otorisasi",
        "lastAuthorized": "Perubahan terakhir yang diotorisasi",
        "lockoutUntil": "Perubahan konfigurasi dikunci sampai {{time}} setelah percobaan otorisasi gagal.",
        "noAuthorizer": "Buat PIN admin yang aktif atau setel kata sandi Kunci Konfigurasi sebelum mengaktifkan.",
        "enable": "Aktifkan Kunci Konfigurasi",
        "disable": "Nonaktifkan Kunci Konfigurasi",
        "setPassword": "Setel kata sandi konfigurasi",
        "changePassword": "Ubah kata sandi konfigurasi",
        "adminPin": "PIN admin",
        "password": "Kata sandi konfigurasi",
        "confirmPassword": "Konfirmasi kata sandi",
        "editor": {
          "enable": "Masukkan PIN admin. Anda juga dapat menyetel kata sandi Kunci Konfigurasi untuk perubahan berikutnya.",
          "disable": "Masukkan PIN admin untuk menonaktifkan Kunci Konfigurasi. Kata sandi konfigurasi opsional saja tidak dapat menonaktifkannya.",
          "change_password": "Masukkan PIN admin, lalu setel kata sandi Kunci Konfigurasi yang baru. Biarkan kata sandi kosong untuk memakai PIN admin saja."
        },
        "errors": {
          "adminPinRequired": "Masukkan PIN admin.",
          "passwordMismatch": "Konfirmasi kata sandi tidak cocok."
        }
      },
      "lockNow": "Kunci sekarang",
      "applyMine": "Terapkan milik saya",
      "useCurrent": "Pakai yang saat ini",
      "editHistory": "Perubahan terbaru",
      "editingUntil": "Pengeditan dibuka sampai {{time}}",
      "runtimeDegraded": "Tersimpan; penerapan runtime gagal.",
      "auditPending": "Perubahan dikomit; pencatatan aktivitas menunggu pemulihan. Jangan ulangi operasi.",
      "setupCodeUnavailable": "Pengaturan ulang sudah dikomit. Kode pengaturannya tidak dapat ditampilkan lagi; mulai pengaturan ulang baru jika perlu.",
      "saving": "Menyimpan..."
    },
    "backup": {
      "title": "Cadangan / Pemulihan",
      "heading": "Asisten Cadangan / Pemulihan",
      "description": "Ekspor cadangan RUBISE Home Alarm yang aman, validasi cadangan yang diimpor, bandingkan dengan sistem ini, dan pulihkan bagian yang dipilih dengan sengaja.",
      "safety": {
        "title": "Keselamatan",
        "summary": "Rahasia dikecualikan secara default. Pemulihan memerlukan otorisasi Kunci Konfigurasi saat Kunci Konfigurasi aktif.",
        "blocked": "Diblokir: {{blockers}}.",
        "ready": "Siap: alur kerja alarm dan keamanan sedang idle."
      },
      "actions": {
        "createBackup": "Buat cadangan",
        "importBackup": "Impor / bandingkan cadangan",
        "download": "Unduh cadangan",
        "validate": "Validasi cadangan",
        "compare": "Bandingkan dengan pengaturan saat ini",
        "previewRestore": "Pratinjau pemulihan",
        "applyRestore": "Terapkan pemulihan"
      },
      "export": {
        "scope": "Cakupan cadangan",
        "customSectionsHelp": "Pilih persis bagian konfigurasi mana yang disertakan.",
        "name": "Nama cadangan",
        "note": "Catatan opsional",
        "namePlaceholder": "Sebelum perubahan konfigurasi besar",
        "notePlaceholder": "Jelaskan mengapa cadangan ini dibuat"
      },
      "exportScope": {
        "full": "Cadangan penuh",
        "core": "Pengaturan alarm inti",
        "rfBridge": "Hanya RF Bridge",
        "notifications": "Notifikasi",
        "recipes": "Resep",
        "sosDuress": "SOS / Paksaan",
        "esphomeManager": "Pengelola ESPHome",
        "mqtt": "MQTT",
        "ui": "UI panel dan kartu",
        "custom": "Bagian kustom",
        "auditLog": "Log Audit Konfigurasi"
      },
      "exportScopeDescriptions": {
        "full": "Mencakup semua bagian konfigurasi yang didukung dengan rahasia sensitif dihapus.",
        "core": "Pengguna, metadata pengikatan ulang kredensial, zona, mode, dan sensor terkelola.",
        "rfBridge": "Sensor RF yang dipasangkan, metadata pemasangan, dan pengaturan RF Bridge.",
        "notifications": "Perangkat notifikasi, grup, aturan, Peringatan Sensor, dan templat pesan.",
        "recipes": "Reaksi alarm, jadwal, target tindakan, dan pemicu siaga cerdas.",
        "sosDuress": "Pengaturan dan sumber SOS / Paksaan.",
        "esphomeManager": "Konfigurasi Pengelola ESPHome dan pembangun.",
        "mqtt": "Konfigurasi jembatan MQTT tanpa rahasia.",
        "ui": "Kartu Alarm, panel riwayat, bahasa, jam, dan pengaturan UI kompatibilitas.",
        "custom": "Hanya bagian yang dipilih di bawah.",
        "auditLog": "Entri audit konfigurasi yang diarsipkan. Tidak disertakan dalam cadangan normal kecuali dipilih."
      },
      "sections": {
        "users": "Pengguna",
        "zones": "Zona",
        "modes": "Mode",
        "sensors": "Sensor",
        "sensorAlerts": "Peringatan Sensor",
        "notifications": "Notifikasi",
        "notificationTemplates": "Templat notifikasi",
        "recipes": "Resep",
        "smartArmTriggers": "Pemicu siaga cerdas",
        "sosDuress": "SOS / Paksaan",
        "rfBridge": "RF Bridge",
        "esphomeManager": "Pengelola ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Kartu Alarm",
        "history": "Riwayat",
        "system": "Sistem",
        "auditLog": "Log Audit Konfigurasi",
        "deviceCapabilities": "Kemampuan perangkat",
        "mobileApp": "Metadata aplikasi seluler (perlu pendaftaran ulang)",
        "credentials": "Metadata pengikatan ulang kredensial",
        "guidedTest": "Jalankan uji alarm terpandu",
        "escalation": "Eskalasi",
        "resourceLifecycle": "Siklus hidup sumber daya (item yang dihapus dan dipulihkan)"
      },
      "options": {
        "includeHistory": "Sertakan catatan aktivitas/riwayat",
        "includeSosIncidents": "Sertakan catatan UI insiden SOS",
        "includeRfEvidence": "Sertakan bukti RF Bridge dan tinjauan pemasangan",
        "includeHashedCredentials": "Sertakan kredensial PIN pengguna ber-hash yang aman",
        "hashedCredentialsWarning": "Sertakan PIN pengguna ber-hash hanya saat berpindah antar sistem yang Anda percaya. PIN polos, kata sandi Kunci Konfigurasi, token, dan kredensial mentah tidak pernah diekspor.",
        "secretSafety": "Cadangan portabel tidak menyertakan hash PIN, rahasia Kunci Konfigurasi, hash kredensial, token, status runtime, insiden, dan data lokasi. Metadata kredensial dipulihkan dalam keadaan nonaktif dan harus diikat ulang.",
        "includeAuditLog": "Sertakan Log Audit Konfigurasi",
        "includeRfDetail": "Menambahkan tinjauan pemasangan dan burst RF yang disimpan.",
        "includeAuditDetail": "Menambahkan bagian audit konfigurasi administrator yang telah disamarkan.",
        "includeSosDetail": "Menambahkan catatan insiden yang disimpan setelah penyaringan rahasia portabel.",
        "includeHistoryDetail": "Menambahkan aktivitas yang disimpan, insiden alarm, pengiriman notifikasi, dan riwayat keberangkatan tanpa koordinat."
      },
      "import": {
        "file": "File cadangan portabel",
        "fileHelp": "Pilih arsip RUBISE .rubisebackup. Manifes, bagian, checksum, dan batas keamanannya divalidasi sebelum perbandingan.",
        "pasteJson": "Tempel JSON cadangan",
        "placeholder": "Tempel JSON cadangan di sini..."
      },
      "summary": {
        "valid": "Arsip cadangan valid",
        "invalid": "Arsip cadangan perlu perhatian",
        "created": "Dibuat: {{time}}",
        "warnings": "Peringatan",
        "errors": "Kesalahan",
        "counts": {
          "users": "Pengguna",
          "zones": "Zona",
          "managedSensors": "Sensor terkelola",
          "rfBridgeSensors": "Sensor RF Bridge",
          "notificationDevices": "Perangkat notifikasi",
          "notificationRules": "Aturan notifikasi",
          "notificationTemplates": "Templat notifikasi",
          "recipes": "Resep",
          "sosSources": "Sumber SOS",
          "esphomeDevices": "Perangkat ESPHome",
          "auditEntries": "Entri audit",
          "registeredActionTargets": "Target tindakan terdaftar"
        }
      },
      "compare": {
        "ready": "Pratinjau pemulihan siap",
        "blocked": "Pratinjau pemulihan menemukan konflik yang memblokir",
        "description": "Tinjau bagian yang berubah sebelum menerapkan pemulihan.",
        "diff": "{{added}} ditambahkan · {{changed}} diubah · {{removed}} dihapus",
        "status": {
          "missing": "Hilang",
          "unchanged": "Tidak berubah",
          "changed": "Berubah",
          "added": "Ditambahkan"
        },
        "revisionBound": "Rencana pemulihan ini terikat pada konfigurasi saat ini dan kedaluwarsa setelah 15 menit."
      },
      "restore": {
        "title": "Pulihkan cadangan",
        "description": "Pilih bagian, pratinjau perubahan, dan ketik RESTORE sebelum menerapkan. Pemulihan memperbarui konfigurasi hanya setelah konfirmasi eksplisit ini.",
        "sectionsHelp": "Pilih bagian yang akan dipulihkan. Biarkan bagian berisiko tidak dicentang jika Anda hanya memerlukan sebagian cadangan.",
        "confirmationRequired": "Ketik RESTORE sebelum menerapkan cadangan ini.",
        "mode": {
          "label": "Mode pemulihan",
          "selective": "Ganti selektif",
          "mergeSafe": "Gabung aman",
          "fullReplace": "Ganti penuh"
        },
        "modeDescriptions": {
          "selective": "Ganti hanya bagian yang dipilih dari cadangan.",
          "mergeSafe": "Tambahkan item kompatibel yang hilang dan blokir konflik yang diketahui.",
          "fullReplace": "Ganti bagian yang dipilih persis seperti yang tersimpan di cadangan."
        },
        "confirm": {
          "label": "Konfirmasi",
          "placeholder": "Ketik RESTORE",
          "description": "Ini mencegah pemulihan yang tidak disengaja. Perilaku alarm aktif tidak diubah langsung oleh asisten cadangan."
        }
      },
      "results": {
        "exportReady": "Unduhan cadangan siap.",
        "fileLoaded": "{{name}} dimuat.",
        "restoreComplete": "Pemulihan selesai untuk {{count}} bagian.",
        "restoreCleanupWarning": "Pemulihan selesai. Beberapa pekerjaan penyimpanan lanjutan perlu perhatian."
      },
      "errors": {
        "requestFailed": "Permintaan cadangan gagal.",
        "exportMissingBackup": "Respons ekspor tidak menyertakan cadangan.",
        "fileReadFailed": "Tidak dapat membaca file cadangan yang dipilih.",
        "backupJsonRequired": "Pilih atau tempel file JSON cadangan.",
        "invalidJson": "JSON cadangan tidak valid.",
        "noRestoreSections": "Pilih setidaknya satu bagian untuk dipulihkan.",
        "archiveRequired": "Pilih file .rubisebackup terlebih dahulu.",
        "archiveTooLarge": "Cadangan yang dipilih melebihi batas 10 MB.",
        "previewRequired": "Pratinjau pemulihan lagi sebelum menerapkannya."
      },
      "recovery": {
        "create": "Buat snapshot lokal",
        "title": "Snapshot pemulihan lokal",
        "created": "Snapshot pemulihan lokal dibuat.",
        "restored": "Snapshot pemulihan lokal dipulihkan.",
        "empty": "Tidak ada snapshot pemulihan lokal yang tersedia.",
        "createConfirmation": "Ketik CREATE untuk membuat snapshot pemulihan lokal.",
        "restoreConfirmation": "Pilih snapshot dan ketik RESTORE untuk memulihkannya.",
        "confirmation": "Ketik CREATE untuk snapshot baru, atau RESTORE untuk snapshot yang dipilih",
        "description": "Snapshot pribadi dari instalasi yang sama persis. Tidak pernah meninggalkan Home Assistant dan tidak dapat diunduh.",
        "restore": "Pulihkan snapshot yang dipilih"
      }
    },
    "auditLog": {
      "title": "Log Audit Konfigurasi",
      "heading": "Lacak perubahan konfigurasi",
      "description": "Tinjau siapa yang mengubah pengaturan RUBISE Home Alarm, kapan terjadi, dan bidang mana yang berubah. Rahasia selalu disamarkan.",
      "open": "Buka log audit",
      "close": "Tutup log audit",
      "empty": "Tidak ada entri audit konfigurasi yang cocok dengan filter saat ini.",
      "loaded": "{{count}} entri audit dimuat.",
      "exported": "Ekspor log audit siap.",
      "confirmPurge": "Hapus permanen entri audit yang lebih lama dari periode retensi yang dipilih? Tindakan ini membuat entri audit baru.",
      "purged": "{{count}} entri audit dihapus permanen.",
      "filters": {
        "category": "Kategori",
        "actor": "Pelaku",
        "dateRange": "Rentang tanggal",
        "search": "Cari"
      },
      "actions": {
        "refresh": "Segarkan",
        "export": "Ekspor",
        "exportJson": "Ekspor JSON",
        "exportCsv": "Ekspor CSV",
        "purge": "Hapus permanen entri lama",
        "viewDetails": "Lihat detail",
        "hideDetails": "Sembunyikan detail"
      },
      "settings": {
        "title": "Pengaturan audit",
        "enabled": "Log audit aktif",
        "retentionDays": "Periode retensi",
        "maxEntries": "Entri maksimum",
        "saved": "Pengaturan audit disimpan."
      },
      "retention": {
        "days": "{{days}} hari",
        "forever": "Selamanya"
      },
      "categories": {
        "users": "Pengguna",
        "modes": "Mode",
        "zones": "Zona",
        "sensors": "Sensor",
        "sensorAlerts": "Peringatan Sensor",
        "notifications": "Notifikasi",
        "notificationTemplates": "Templat Notifikasi",
        "recipes": "Resep",
        "smartArmTriggers": "Pemicu Siaga Cerdas",
        "sosDuress": "SOS / Paksaan",
        "rfBridge": "RF Bridge",
        "esphome": "Pengelola ESPHome",
        "mqtt": "MQTT",
        "alarmCard": "Kartu Alarm",
        "system": "Sistem",
        "configLock": "Kunci Konfigurasi",
        "backupRestore": "Cadangan / Pemulihan",
        "guidedSetup": "Pengaturan Terpandu",
        "history": "Riwayat",
        "auditLog": "Log Audit Konfigurasi",
        "deviceCapabilityRegistry": "Registri Kemampuan Perangkat",
        "guidedTest": "Jalankan uji alarm terpandu"
      },
      "actor": {
        "system": "Sistem"
      },
      "details": {
        "action": "Tindakan",
        "method": "Metode",
        "noFieldChanges": "Tidak ada perubahan tingkat bidang yang dicatat untuk entri ini."
      },
      "sensitive": {
        "changed": "Diubah",
        "set": "Disetel",
        "notSet": "Tidak disetel"
      },
      "summary": {
        "updated": "Konfigurasi diperbarui",
        "created": "Konfigurasi dibuat",
        "deleted": "Konfigurasi dihapus",
        "enabled": "Konfigurasi diaktifkan",
        "disabled": "Konfigurasi dinonaktifkan",
        "restored": "Konfigurasi dipulihkan",
        "exported": "Konfigurasi diekspor"
      },
      "errors": {
        "loadFailed": "Gagal memuat log audit.",
        "exportFailed": "Gagal mengekspor log audit.",
        "purgeFailed": "Gagal menghapus permanen log audit.",
        "settingsFailed": "Gagal menyimpan pengaturan audit."
      },
      "loaded_one": "{{count}} entri audit dimuat.",
      "purged_one": "{{count}} entri audit dihapus permanen."
    },
    "deviceCapabilities": {
      "title": "Registri Kemampuan Perangkat",
      "description": "Tinjau entitas Home Assistant yang dapat dikendalikan, daftarkan target tindakan tepercaya, dan uji tindakan yang dipakai resep alarm.",
      "open": "Buka registri",
      "refresh": "Segarkan kemampuan",
      "system": {
        "heading": "Tinjau target tindakan",
        "summary": "{{registered}} terdaftar · {{available}} tersedia · {{untested}} belum diuji · {{unavailable}} tidak tersedia"
      },
      "summary": {
        "availableEntities": "Entitas tersedia",
        "registeredTargets": "Target terdaftar",
        "untestedTargets": "Target belum diuji",
        "unavailableTargets": "Target tidak tersedia"
      },
      "sections": {
        "registered": "Target tindakan terdaftar",
        "registeredDescription": "Target tepercaya yang dapat ditawarkan RUBISE di Resep, jadwal, dan editor reaksi alarm.",
        "available": "Entitas yang dapat dikendalikan dan tersedia",
        "availableDescription": "Entitas Home Assistant dengan tindakan aman yang dikenal. Domain yang tidak dikenal tetap dapat dipakai melalui panggilan layanan manual.",
        "manual": "Alternatif manual",
        "manualDescription": "Daftarkan entitas Home Assistant secara manual atau tetap gunakan peristiwa kustom dan panggilan layanan lanjutan."
      },
      "filters": {
        "search": "Cari",
        "domain": "Domain",
        "area": "Area",
        "availableOnly": "Hanya yang tersedia",
        "registeredOnly": "Hanya yang terdaftar"
      },
      "actions": {
        "registerTarget": "Daftarkan target",
        "editTarget": "Edit target",
        "deleteTarget": "Hapus target",
        "test": "Uji",
        "refresh": "Segarkan"
      },
      "fields": {
        "entity": "Entitas",
        "friendlyName": "Nama ramah",
        "category": "Kategori",
        "preferredAction": "Tindakan pilihan",
        "defaultParameters": "Parameter default",
        "notes": "Catatan",
        "lastTested": "Terakhir diuji"
      },
      "capabilities": {
        "turnOn": "Nyalakan",
        "turnOff": "Matikan",
        "toggle": "Alihkan",
        "activate": "Aktifkan",
        "run": "Jalankan",
        "lock": "Kunci",
        "unlock": "Buka kunci",
        "openCover": "Buka",
        "closeCover": "Tutup",
        "stopCover": "Berhenti",
        "press": "Tekan",
        "volumeSet": "Atur volume",
        "manualService": "Panggilan layanan manual"
      },
      "capabilityDescriptions": {
        "turn_on": "Nyalakan entitas.",
        "turn_off": "Matikan entitas.",
        "toggle": "Alihkan status entitas.",
        "activate_scene": "Aktifkan adegan.",
        "run_script": "Jalankan skrip.",
        "lock": "Kunci entitas kunci.",
        "unlock": "Buka kunci entitas kunci.",
        "open_cover": "Buka penutup.",
        "close_cover": "Tutup penutup.",
        "stop_cover": "Hentikan gerakan penutup.",
        "press_button": "Tekan entitas tombol.",
        "volume_set": "Atur volume pemutar media.",
        "manual_service": "Gunakan panggilan layanan Home Assistant lanjutan."
      },
      "parameters": {
        "brightness": "Kecerahan",
        "brightnessPct": "Kecerahan",
        "transition": "Transisi",
        "duration": "Durasi",
        "tone": "Nada",
        "volume": "Volume"
      },
      "status": {
        "available": "Tersedia",
        "unavailable": "Tidak tersedia",
        "unknown": "Tidak diketahui"
      },
      "warnings": {
        "entityUnavailable": "Entitas tidak tersedia",
        "entityMissing": "Entitas hilang",
        "unsupportedAction": "Tindakan tidak didukung",
        "unknownCapability": "Kemampuan tidak dikenal",
        "untestedTarget": "Target belum diuji",
        "securitySensitiveAction": "Tindakan sensitif keamanan",
        "loudActionRequiresConfirmation": "Tindakan berisik",
        "manualServiceUsed": "Layanan manual"
      },
      "test": {
        "title": "Uji target tindakan",
        "warningSiren": "Ini dapat mengaktifkan sirene atau perangkat yang berisik. Lanjutkan?",
        "warningUnlock": "Membuka kunci sensitif terhadap keamanan dan tidak disarankan untuk otomatisasi alarm.",
        "confirmRisky": "Tindakan ini mungkin berisik atau sensitif keamanan. Lanjutkan?",
        "testing": "Menguji...",
        "success": "Uji berhasil",
        "failed": "Uji gagal"
      }
    },
    "escalation": {
      "title": "Eskalasi",
      "description": "Konfigurasikan notifikasi tambahan jika alarm atau insiden SOS tetap belum terselesaikan. Target default diberi tahu segera seperti sebelumnya; target eskalasi dihubungi hanya setelah jeda.",
      "enabled": "Aktifkan eskalasi",
      "delayValue": "Jeda {{seconds}} dtk",
      "delay": {
        "label": "Eskalasi setelah",
        "default": "Default 600 detik (10 menit). Minimum 60 detik."
      },
      "targets": "Target eskalasi",
      "targetsHelp": "Pilih grup notifikasi tambahan atau perangkat individual yang dihubungi hanya selama eskalasi.",
      "targetCount": "{{count}} target",
      "groups": "Grup notifikasi",
      "devices": "Perangkat individual",
      "severity": "Tingkat keparahan",
      "fireEvent": "Picu peristiwa Home Assistant",
      "eventName": "Nama peristiwa",
      "eventHelp": "Otomatisasi lanjutan dapat mendengarkan peristiwa Home Assistant ini.",
      "stopWhenAcknowledged": "Berhenti saat diakui",
      "alarm": {
        "title": "Eskalasi alarm",
        "description": "Eskalasi jika alarm tetap terpicu setelah jeda.",
        "flowHelp": "Target alarm normal diberi tahu segera. Target eskalasi diberi tahu hanya jika alarm tetap aktif setelah jeda."
      },
      "sos": {
        "title": "Eskalasi SOS / Paksaan",
        "description": "Eskalasi jika insiden SOS atau paksaan tetap aktif setelah jeda.",
        "flowHelp": "Target SOS normal diberi tahu segera. Target eskalasi diberi tahu hanya jika insiden masih aktif setelah jeda."
      },
      "repeat": {
        "enabled": "Ulangi eskalasi",
        "interval": "Ulangi setiap",
        "maxRepeats": "Pengulangan maksimum",
        "maxRepeatsHelp": "0 berarti terus mengulang sampai alarm atau insiden terselesaikan."
      },
      "warning": {
        "title": "Gunakan eskalasi dengan hati-hati",
        "body": "Eskalasi dapat memberi tahu lebih banyak orang atau memicu otomatisasi eksternal jika alarm atau insiden SOS tetap belum terselesaikan. Uji alur kerjanya dan pastikan penerima memahami arti pesannya.",
        "silentDuress": "Mengeskalasi paksaan senyap dapat mengungkap status darurat kepada lebih banyak penerima atau otomatisasi. Eskalasikan hanya ke target tepercaya.",
        "autoReset": "Mode ini mengatur ulang alarm sebelum penundaan berakhir, sehingga eskalasi tidak pernah terjadi: {modes}. Gunakan penundaan yang lebih singkat, atau matikan “Atur ulang otomatis setelah batas waktu” untuk mode ini."
      },
      "test": {
        "alarmNotification": "Uji notifikasi eskalasi alarm",
        "sosNotification": "Uji notifikasi eskalasi SOS",
        "event": "Picu peristiwa eskalasi uji",
        "success": "Uji eskalasi terkirim.",
        "failed": "Uji eskalasi gagal."
      },
      "history": {
        "alarmScheduled": "Eskalasi alarm dijadwalkan",
        "alarmCancelled": "Eskalasi alarm dibatalkan",
        "alarmSent": "Eskalasi alarm terkirim",
        "sosScheduled": "Eskalasi SOS dijadwalkan",
        "sosCancelled": "Eskalasi SOS dibatalkan",
        "sosSent": "Eskalasi SOS terkirim"
      },
      "events": {
        "alarmEscalated": "Alarm dieskalasi",
        "sosEscalated": "SOS dieskalasi"
      },
      "errors": {
        "noTargets": "Pilih target eskalasi atau aktifkan peristiwa Home Assistant.",
        "invalidDelay": "Jeda eskalasi minimal 60 detik.",
        "targetMissing": "Satu atau lebih target eskalasi sudah tidak ada."
      },
      "targetCount_one": "{{count}} target",
      "people": "Orang"
    },
    "settingsSave": {
      "saved": "Tersimpan",
      "unsaved": "{{count}} perubahan belum disimpan",
      "saving": "Menyimpan...",
      "discard": "Buang",
      "retry": "Coba lagi",
      "failed": "Gagal menyimpan",
      "failedWithReason": "Gagal menyimpan: {{reason}}",
      "configLockRequired": "Perlu dibuka kuncinya",
      "conflict": "Pengaturan diubah di tempat lain. Muat ulang dan tinjau sebelum menyimpan.",
      "partialFailure": "Beberapa pengaturan tidak dapat disimpan.",
      "reloaded": "Pengaturan disimpan dan disegarkan.",
      "noPendingChanges": "Tidak ada perubahan tertunda",
      "discardConfirm": "Buang {{count}} perubahan yang belum disimpan?",
      "leaveConfirm": "Beberapa perubahan belum dikonfirmasi tersimpan. Tetap keluar?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivitas dan Riwayat",
        "description": "Gabungkan semburan PIR atau gerakan berulang menjadi satu sesi aktivitas yang mudah dibaca di Ikhtisar, Riwayat, dan Smart Alarm Card. Diagnostik RF Bridge mentah dan evaluasi pemicu alarm tidak berubah.",
        "enabled": {
          "label": "Gabungkan aktivitas gerakan berulang",
          "description": "Jika diaktifkan, peristiwa gerakan berulang dari sensor yang sama ditampilkan sebagai satu sesi singkat, bukan banyak baris duplikat."
        },
        "viewMode": {
          "label": "Tampilan aktivitas default",
          "description": "Tampilan terkelompok menjaga riwayat normal tetap mudah dibaca. Tampilan mentah masih tersedia melalui API aktivitas dengan view=raw."
        }
      },
      "viewModes": {
        "grouped": "Sesi terkelompok",
        "raw": "Peristiwa mentah"
      },
      "types": {
        "pir": "Gerakan PIR",
        "motion": "Gerakan",
        "door": "Pintu",
        "contact": "Kontak",
        "window": "Jendela",
        "generic": "Aktivitas umum"
      },
      "typeHelp": {
        "pir": "Aktif secara default untuk semburan PIR yang umum.",
        "motion": "Aktif secara default untuk peristiwa bergaya gerakan.",
        "door": "Nonaktif secara default agar riwayat buka/tutup tetap persis.",
        "contact": "Nonaktif secara default agar transisi kontak tetap persis.",
        "window": "Nonaktif secara default agar riwayat buka/tutup jendela tetap persis.",
        "generic": "Nonaktif secara default untuk aktivitas yang tidak dikenal atau campuran."
      },
      "fields": {
        "gapSeconds": "Mulai sesi baru setelah",
        "gapSecondsHelp": "Jika sensor yang sama melapor lagi setelah sekian detik ini, tampilkan sebagai baris aktivitas baru.",
        "maxSessionSeconds": "Sesi terkelompok maksimum",
        "maxSessionSecondsHelp": "Waktu terlama yang dapat dicakup satu sesi terkompresi sebelum peristiwa berikutnya memulai sesi baru."
      },
      "sensor": {
        "title": "Penggabungan aktivitas",
        "description": "Timpa pengelompokan aktivitas hanya untuk sensor ini. Pemicuan alarm tetap memakai peristiwa pertama segera.",
        "modes": {
          "default": "Gunakan default sistem",
          "enabled": "Selalu kelompokkan sensor ini",
          "disabled": "Jangan pernah kelompokkan sensor ini"
        }
      },
      "card": {
        "repeatCount": "{{count}} peristiwa",
        "repeatCount_one": "{{count}} peristiwa"
      },
      "history": {
        "session": "Sesi aktivitas",
        "sessionSummary": "{{count}} peristiwa mentah selama {{seconds}} dtk",
        "started": "Dimulai",
        "ended": "Berakhir"
      },
      "defaults": {
        "title": "Kebijakan pengelompokan default",
        "description": "Pengaturan waktu ini dipakai oleh setiap jenis aktivitas yang diatur memakai kebijakan default."
      },
      "overrides": {
        "title": "Kebijakan jenis sensor",
        "description": "Pilih jenis aktivitas mana yang dikelompokkan. Buka baris hanya jika jenis itu memerlukan pengaturan waktu khusus.",
        "effectiveTiming": "jeda {{gap}} dtk · maks {{max}} dtk"
      },
      "status": {
        "enabled": "Aktif",
        "disabled": "Nonaktif",
        "default": "Memakai default",
        "custom": "Waktu kustom"
      },
      "override": {
        "edit": "Edit",
        "close": "Tutup",
        "done": "Selesai",
        "reset": "Atur ulang ke default",
        "policy": "Kebijakan",
        "defaultDescription": "Jenis ini memakai default global: {{gap}} dtk sebelum sesi baru dan durasi sesi maksimum {{max}} dtk.",
        "disabledDescription": "Jenis aktivitas ini tetap persis dan tidak dikelompokkan.",
        "modes": {
          "default": "Gunakan default",
          "custom": "Kustom",
          "disabled": "Nonaktif"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Aktif",
        "off": "Mati",
        "action": "? Bantuan",
        "open": {
          "sos": "Buka SOS / Paksaan",
          "mqtt_manager": "Buka Pengelola MQTT",
          "zones": "Buka Zona",
          "system": "Buka Sistem",
          "sensors": "Buka Sensor",
          "esphome_manager": "Buka Pengelola ESPHome",
          "devices": "Buka Perangkat",
          "alarm_card": "Buka Kartu Alarm",
          "notifications": "Buka Notifikasi",
          "modes": "Buka Mode"
        },
        "close": "Tutup bantuan",
        "currentSnapshot": "Ringkasan konfigurasi saat ini",
        "readOnly": "Panduan ini hanya-baca. Membukanya tidak mengirim atau menunda pengeditan konfigurasi.",
        "contents": "Isi bantuan",
        "related": "Pengaturan terkait"
      },
      "users": {
        "snapshot": {
          "total": "Pengguna",
          "lockout": "Penguncian PIN",
          "enabled": "Pengguna aktif",
          "temporary": "Jadwal akses sementara"
        },
        "title": "Bantuan pengguna",
        "sections": {
          "troubleshooting": {
            "title": "Pemecahan masalah",
            "bullet1": "PIN ditolak: pastikan PIN pengguna yang benar, jendela sementara, dan status penguncian saat ini.",
            "bullet3": "Sidik jari atau RFID hilang: pastikan perangkat ESPHome terkelola dan layanan pendaftaran tersedia.",
            "body": "Saat akses ditolak, periksa akun, jadwal, peran, kredensial, pembaca, dan status penguncian dalam urutan itu.",
            "bullet5": "Akses tak terduga: nonaktifkan pengguna terlebih dahulu, lalu tinjau setiap kredensial dan aktivitas terbaru sebelum mengaktifkan kembali apa pun.",
            "bullet2": "Tag diabaikan: pastikan pendaftaran selesai, alias aktif, dan pembaca yang dikonfigurasi menerima pindaian yang tidak dipertahankan.",
            "bullet4": "Tindakan ditolak setelah identifikasi: kredensial berfungsi, tetapi peran pengguna atau kebijakan tindakan yang diizinkan tidak mengizinkan tindakan yang diminta."
          },
          "testing": {
            "title": "Uji akses dengan aman",
            "bullet1": "Pastikan pengguna aktif dan status akses sementara adalah Aktif atau Tanpa batas.",
            "bullet4": "Cabut kredensial uji setelah validasi jika tidak dimaksudkan untuk pemakaian berkelanjutan.",
            "bullet2": "Siagakan mode uji berisiko rendah, lalu verifikasi pengguna yang diharapkan dapat mematikan siaga jika perannya mengizinkan.",
            "bullet3": "Uji satu kredensial sekali waktu dan periksa aktivitas pengguna atau diagnostik untuk identitas yang ditentukan.",
            "warning": "Jangan menguji perilaku penguncian, paksaan, atau SOS tanpa memperingatkan orang lain yang mungkin menerima notifikasi darurat.",
            "body": "Uji pengguna dan kredensial baru saat alarm tidak siaga dan metode matikan siaga lain yang dikendalikan administrator tersedia."
          },
          "roles": {
            "title": "Peran dan izin",
            "bullet2": "Pengguna: menyiagakan dan mematikan siaga melalui jalur kontrol RUBISE yang disetujui.",
            "body": "Peran Administrator, Pengguna, dan Tamu sengaja memiliki wewenang yang berbeda. Profil admin dapat mengubah setiap pengaturan dan membuka konfigurasi dari aplikasi. Untuk penggunaan sehari-hari, tetapkan profil Pengguna.",
            "warning": "Pilih peran paling terbatas yang masih mendukung rutinitas normal orang tersebut.",
            "bullet3": "Tamu: hanya menyiagakan. Tamu tidak dapat mematikan siaga kecuali peran atau implementasi diubah oleh kebijakan eksplisit di masa depan.",
            "example": "Contoh: anggota rumah tangga yang mengoperasikan alarm secara normal memakai Pengguna. Pengunjung jangka pendek yang hanya perlu mengamankan properti dapat memakai Tamu.",
            "bullet1": "Administrator: menyiagakan, mematikan siaga, mengubah PIN, dan mengonfigurasi pengaturan waktu yang dilindungi."
          },
          "examples": {
            "title": "Pola pengaturan umum",
            "bullet3": "Kunjungan singkat: peran Tamu dengan jendela akses sementara yang terbatas.",
            "body": "Bangun akses berdasarkan orang dan tanggung jawab, bukan berdasarkan perangkat.",
            "bullet1": "Penghuni utama: peran Pengguna, PIN unik, dan tag atau sidik jari pribadi opsional.",
            "bullet2": "Pemelihara sistem: peran Administrator dengan PIN kuat yang dipakai hanya untuk konfigurasi terlindungi.",
            "bullet4": "Tag hilang: cabut atau hapus alias itu, lalu daftarkan pengganti tanpa mengubah PIN pengguna.",
            "example": "Saat satu kredensial hilang, hapus hanya kredensial itu kecuali seluruh akses orang tersebut harus dihentikan."
          },
          "temporary": {
            "title": "Akses sementara dan kedaluwarsa",
            "bullet2": "Waktu akhir wajib saat akses sementara diaktifkan.",
            "bullet3": "Notifikasi mulai, pra-kedaluwarsa, dan kedaluwarsa yang opsional memakai perutean notifikasi normal.",
            "bullet1": "Waktu disimpan dengan aman dan ditampilkan memakai zona waktu Home Assistant yang dikonfigurasi dan format jam RUBISE.",
            "example": "Contoh: buat Tamu yang aksesnya dimulai sebelum kunjungan terencana dan kedaluwarsa tak lama setelahnya. Uji kredensial saat jendela aktif.",
            "body": "Akses sementara menambahkan jendela mulai dan akhir ke pengguna tanpa membuat mesin alarm terpisah. Sebelum jendela, akses terjadwal; selama jendela, kredensial berfungsi normal; setelahnya, otorisasi ditolak."
          },
          "overview": {
            "title": "Cara kerja pengguna dan otorisasi",
            "bullet1": "Gunakan satu pengguna per orang agar aktivitas dan keputusan akses tetap mudah dipahami.",
            "bullet3": "Perubahan pengaturan pengguna yang dilindungi mengikuti kebijakan Kunci Konfigurasi yang ada.",
            "bullet2": "Gunakan nama deskriptif, tetapi jangan pernah menaruh PIN atau nilai kredensial mentah di nama atau label.",
            "body2": "Menonaktifkan pengguna menolak setiap kredensial yang terkait dengan pengguna itu. Kredensial tidak pernah memberi izin lebih dari yang dimiliki pemiliknya.",
            "body": "Pengguna RUBISE mewakili satu orang atau identitas akses. Peran menentukan tindakan alarm mana yang diizinkan, sedangkan setiap PIN, tag, kredensial RFID, atau sidik jari membuktikan pengguna mana yang meminta tindakan."
          },
          "lockout": {
            "title": "Penguncian PIN dan percobaan gagal",
            "bullet3": "Penolakan pembaca kredensial dipisahkan dari penghitungan kegagalan PIN.",
            "bullet1": "Autentikasi PIN yang berhasil mengatur ulang status eskalasi penguncian yang terkumpul.",
            "bullet2": "Pengaturan numerik kosong atau tidak valid ditolak alih-alih diam-diam menggantikan nilai tersimpan.",
            "warning": "Jangan menonaktifkan penguncian hanya agar pengujian lebih mudah. Gunakan pengguna uji khusus dan konfirmasi PIN yang tersimpan.",
            "body": "Penguncian PIN memperlambat percobaan PIN salah yang berulang. Setelah ambang kegagalan yang dikonfigurasi, RUBISE memblokir autentikasi PIN selama durasi awal; penguncian berikutnya menjadi lebih lama memakai pengali eskalasi."
          },
          "credentials": {
            "title": "PIN, tag, RFID, dan sidik jari",
            "bullet2": "Pendaftaran RFID dan sidik jari memakai panel ESPHome terkelola yang dipilih jika didukung.",
            "warning": "Pastikan pembaca dan pengguna yang ditampilkan di panel pendaftaran sebelum menerima kredensial baru.",
            "bullet1": "Pendaftaran tag memerlukan pembaca yang diharapkan dan pindaian verifikasi yang cocok sebelum konfirmasi.",
            "bullet3": "Menonaktifkan atau mencabut satu kredensial tidak otomatis menonaktifkan pengguna atau kredensial lainnya.",
            "bullet4": "Pembaca tidak dikenal, kredensial tidak dikenal, dan pindaian MQTT yang dipertahankan dan ditolak tidak dihitung sebagai percobaan PIN gagal.",
            "example": "Contoh: satu pengguna dapat memiliki PIN untuk keypad dan alias tag untuk pembaca dinding. Keduanya mengarah ke izin dan identitas aktivitas pengguna yang sama.",
            "body": "PIN diverifikasi oleh RUBISE dan tidak pernah ditampilkan setelah disimpan. Tag dan kredensial perangkat keras disimpan sebagai identitas terlindungi atau alias bertopeng, bukan nilai mentah yang terekspos."
          }
        },
        "intro": "Pahami peran, PIN, akses sementara, dan kredensial yang mengidentifikasi orang ke RUBISE Home Alarm.",
        "safetyNote": "Kredensial mengotorisasi tindakan alarm. Nonaktifkan akun atau kredensial segera saat akses harus dihentikan; jangan bagikan PIN administrator."
      },
      "modes": {
        "title": "Bantuan mode",
        "snapshot": {
          "zones": "Zona bernama",
          "enabled": "Mode aktif",
          "sensors": "Sensor yang dikenal",
          "total": "Mode yang didukung"
        },
        "sections": {
          "troubleshooting": {
            "title": "Pemecahan masalah",
            "bullet3": "Jeda salah: periksa penimpaan per zona sebelum jeda masuk seluruh mode.",
            "bullet5": "Zona baru tiba-tiba aktif: simpan pengaturan zona eksplisit di setiap mode yang terpengaruh.",
            "body": "Saat mode berperilaku tak terduga, bandingkan lapisan sensor, zona, pengecualian, dan waktu.",
            "bullet4": "Alarm diatur ulang tak terduga: periksa apakah pengaturan ulang pemicu otomatis aktif dan batas waktunya.",
            "bullet1": "Mode hilang: pastikan aktif; mode nonaktif yang tersembunyi juga dapat dikecualikan oleh pengaturan UI.",
            "bullet2": "Sensor tidak memicu: pastikan sensor aktif, bukan hanya-peringatan, tidak dikecualikan, dan berada di zona aktif."
          },
          "testing": {
            "title": "Uji mode dengan aman",
            "bullet4": "Matikan siaga selama jeda masuk dan pastikan tidak ada peristiwa Terpicu menyusul.",
            "bullet1": "Pastikan mode aktif dan catat jeda keluar, masuk, dan per zonanya.",
            "warning": "Peringatkan anggota rumah tangga dan nonaktifkan aksi sirene bila diperlukan uji senyap.",
            "body": "Gunakan penelusuran terkendali dengan notifikasi dan kredensial matikan siaga yang dikenal tersedia.",
            "bullet2": "Siagakan mode dan verifikasi hitung mundur Menyiagakan berakhir sebelum status terlindungi muncul.",
            "bullet3": "Aktifkan satu sensor dari setiap zona aktif dan pastikan perilaku Tertunda atau Terpicu yang diharapkan.",
            "bullet5": "Tinjau Riwayat Alarm dan Riwayat Notifikasi untuk peristiwa siklus hidup jeda masuk dan pemicu yang terpisah."
          },
          "overview": {
            "title": "Apa yang dikendalikan mode siaga",
            "bullet1": "Mode yang dinonaktifkan tetap terkonfigurasi tetapi tidak dapat memulai transisi siaga baru.",
            "bullet3": "Alarm yang sudah siaga harus dimatikan siaganya sebelum mode lain dapat dipilih.",
            "bullet2": "Jeda keluar nol menyiagakan seketika; jeda positif masuk ke status Menyiagakan terlebih dahulu.",
            "body2": "Kunci mode teknis yang stabil tidak berubah saat Anda menyesuaikan label tampilannya, sehingga otomatisasi dan referensi tersimpan tetap kompatibel.",
            "body": "Mode siaga adalah kebijakan perlindungan tersimpan. Mode ini mengendalikan apakah mode tersedia, label tampilannya, zona mana yang ikut, sensor mana yang dikecualikan, dan bagaimana waktu keluar, masuk, dan pemicu bekerja."
          },
          "zones": {
            "title": "Zona dan pengecualian sensor",
            "bullet4": "Mengecualikan sensor menimpa zona aktifnya untuk mode itu.",
            "bullet3": "Menonaktifkan zona mencegah sensor anggotanya memicu mode itu.",
            "bullet2": "Belum ditetapkan adalah kelompok kebijakan nyata untuk sensor yang tidak berada di zona bernama.",
            "bullet1": "Zona yang belum tersimpan dalam konfigurasi mode lama diperlakukan sebagai aktif secara default.",
            "warning": "Setelah menambah, memindahkan, mengganti nama, atau menghapus zona, buka setiap mode yang aktif dan verifikasi keanggotaan zona serta jeda.",
            "body": "Zona adalah kelompok perlindungan yang luas. Pengecualian sensor adalah pengecualian sempit di dalam satu mode. Gunakan zona untuk struktur normal dan pengecualian hanya untuk perbedaan per sensor yang disengaja."
          },
          "examples": {
            "title": "Contoh mode dan kasus tepi",
            "bullet3": "Malam: gerak lantai bawah tertentu dikecualikan sementara bukaan luar tetap aktif.",
            "bullet1": "Di rumah: pintu masuk dan perimeter aktif, gerak dalam ruangan tidak aktif, pintu masuk dengan jeda.",
            "bullet2": "Keluar: pintu masuk, perimeter, dan dalam ruangan aktif, dengan waktu keluar yang cukup untuk pergi dengan aman.",
            "body": "Perlakukan setiap mode sebagai daftar periksa mandiri, jangan berasumsi satu mode mewarisi mode lain.",
            "bullet4": "Sensor terbuka saat menyiagakan: validasi siaga normal dapat memblokir atau melaporkan kondisi sesuai kebijakan saat ini.",
            "example": "Sensor yang dipindahkan ke zona baru dapat menjadi aktif di mode yang belum memiliki pengaturan tersimpan untuk zona itu. Tinjau mode, jangan mengandalkan penetapan zona lama."
          },
          "evaluation": {
            "title": "Cara peristiwa sensor dievaluasi",
            "bullet2": "Sensor yang tercantum dalam pengecualian mode diabaikan untuk mode itu.",
            "bullet1": "Sensor terkelola harus aktif dan memenuhi syarat untuk memicu alarm.",
            "bullet5": "Peristiwa ganda atau berikutnya tidak dapat melewati aturan status alarm kanonis.",
            "bullet3": "Zona bernama sensor, atau Belum ditetapkan jika tidak punya, harus aktif di mode tersebut.",
            "bullet4": "Penimpaan waktu zona diterapkan; jika tidak, jenis pemicu mode dan jeda masuk dipakai.",
            "body": "RUBISE mengevaluasi peristiwa sensor terkelola dalam urutan tetap sebelum memulai jeda masuk atau pemicu.",
            "example": "Contoh: sensor pintu aktif di zona Pintu masuk yang aktif dengan jeda zona kustom 30 detik memulai Tertunda selama 30 detik, meskipun default mode adalah instan."
          },
          "settings": {
            "title": "Label, jeda, dan perilaku pemicu",
            "bullet1": "Perilaku pemicu instan tidak memakai peringatan masuk untuk zona yang terkait.",
            "bullet3": "Dengan pengaturan ulang otomatis mati, Terpicu tetap aktif sampai dimatikan siaganya oleh pihak berwenang.",
            "bullet4": "Waktu per zona dapat memakai default mode, memaksa perilaku instan, atau menentukan jeda kustom.",
            "bullet2": "Perilaku jeda masuk dimulai Tertunda, lalu terpicu hanya jika alarm tidak dimatikan siaganya tepat waktu.",
            "warning": "Jeda masuk yang pendek mengurangi waktu respons. Jeda yang panjang memberi lebih banyak waktu sebelum alarm terpicu sepenuhnya.",
            "body": "Jeda keluar mengatur berapa lama penyiagaan menunggu. Jeda masuk mengatur periode peringatan sebelum peristiwa terlindungi menjadi pemicu. Batas waktu pemicu hanya berlaku saat pengaturan ulang pemicu otomatis aktif."
          },
          "types": {
            "title": "Di rumah, Keluar, Malam, Liburan, dan Bypass Kustom",
            "bullet3": "Siagakan malam dapat disesuaikan untuk area tidur dan perilaku masuk semalaman.",
            "warning": "Nama mode hanya panduan. Tinjau zona aktif yang ditampilkan di setiap kartu mode.",
            "bullet4": "Siagakan liburan dapat memakai perlindungan yang lebih ketat atau berdurasi lebih lama untuk properti kosong.",
            "bullet1": "Siagakan di rumah umumnya melindungi pintu masuk dan sensor perimeter saat orang tetap berada di dalam.",
            "bullet5": "Siagakan bypass kustom adalah kebijakan eksplisit tambahan, bukan pengecualian sementara otomatis.",
            "bullet2": "Siagakan keluar umumnya mencakup sensor gerak dalam ruangan selain pintu masuk dan sensor perimeter.",
            "body": "RUBISE mendukung lima mode stabil: Siagakan di rumah, Siagakan keluar, Siagakan malam, Siagakan liburan, dan Siagakan bypass kustom. Nama-nama ini menggambarkan penggunaan yang dimaksud, tetapi perlindungan sebenarnya berasal dari konfigurasi zona dan waktu yang Anda simpan."
          }
        },
        "intro": "Pelajari bagaimana setiap mode siaga memilih zona, jeda, dan pengecualian sensor sebelum alarm dapat terpicu.",
        "safetyNote": "Perubahan mode memengaruhi keputusan penyiagaan dan pemicuan berikutnya. Uji perubahan saat sistem tidak siaga dan verifikasi setiap pintu masuk yang dilindungi sebelum mengandalkannya."
      },
      "zones": {
        "snapshot": {
          "named": "Zona bernama",
          "empty": "Zona kosong",
          "assigned": "Sensor yang ditetapkan",
          "unassigned": "Sensor belum ditetapkan"
        },
        "sections": {
          "overview": {
            "title": "Fungsi zona",
            "bullet2": "Zona dapat kosong saat perangkat sedang direncanakan atau diganti.",
            "bullet3": "Peringatan Sensor dan sumber hanya-peringatan terpisah dari evaluasi pemicu zona normal.",
            "body2": "Nama zona untuk manusia; RUBISE mempertahankan kunci zona internal yang stabil saat Anda mengganti nama zona yang ada.",
            "bullet1": "Gunakan zona yang sesuai dengan perilaku perlindungan, seperti Pintu masuk, Perimeter, Dalam ruangan, atau lantai atau area.",
            "body": "Zona mengelompokkan sensor alarm terkelola agar setiap mode dapat mengaktifkan kelompok itu dan menerapkan satu kebijakan waktu. Sebuah sensor dapat menjadi anggota lebih dari satu zona bernama."
          },
          "troubleshooting": {
            "title": "Pemecahan masalah",
            "bullet1": "Sensor hilang: pastikan ada dan aktif di Sensor sebelum menetapkannya.",
            "bullet5": "Nama tampak ganda: bandingkan ID sensor terkelola di Sensor sebelum mengubah keanggotaan.",
            "bullet3": "Zona yang dihapus masih memengaruhi ringkasan mode: buka dan simpan mode untuk menghapus atau mengganti referensi waktu yang usang.",
            "bullet4": "Sensor memicu padahal dikira tidak terlindungi: periksa kebijakan zona tujuan atau Belum ditetapkan dan pengecualian mode.",
            "bullet2": "Sensor muncul di beberapa kebijakan: tinjau semua keanggotaan zona normalnya dan zona aktif di mode saat ini.",
            "body": "Bila sensor muncul dalam kebijakan yang salah, mulai dari ID sensor terkelolanya, tinjau setiap zona normal yang memuatnya, lalu periksa zona mana yang aktif di mode itu."
          },
          "unassigned": {
            "title": "Sensor belum ditetapkan",
            "bullet1": "Setiap mode dapat melindungi atau mengabaikan Belum ditetapkan secara independen.",
            "bullet2": "Saat zona bernama dihapus, sensornya yang tidak punya zona lain otomatis pindah ke Belum ditetapkan.",
            "bullet3": "Sensor baru tetap Belum ditetapkan sampai Anda menempatkannya dengan sengaja di zona bernama.",
            "warning": "Jangan berasumsi sensor yang belum ditetapkan diabaikan. Kebijakan mode default dapat melindungi Belum ditetapkan.",
            "body": "Belum ditetapkan adalah kelompok terhitung dari sensor terkelola yang tidak termasuk zona bernama mana pun. Ini bukan zona tersimpan yang dapat diganti nama atau dihapus."
          },
          "testing": {
            "title": "Uji perubahan zona dengan aman",
            "bullet1": "Perluas setiap zona dan pastikan isinya sensor yang Anda harapkan.",
            "bullet3": "Buka setiap mode aktif dan pastikan zona aktif serta jeda per zona.",
            "bullet2": "Periksa daftar Belum ditetapkan untuk sensor yang dipindahkan oleh penghapusan atau pengeditan yang tidak lengkap.",
            "bullet4": "Siagakan mode uji terkendali dan aktifkan satu sensor perwakilan per zona yang berubah.",
            "bullet5": "Pastikan jeda masuk atau pemicu instan yang diharapkan, lalu matikan siaga memakai kredensial yang berwenang.",
            "body": "Setelah mengedit zona, verifikasi kebijakan hasilnya dari halaman Zona dan Mode sebelum menyiagakan secara normal."
          },
          "membership": {
            "title": "Tambah, ganti nama, pindahkan, dan hapus",
            "bullet3": "Menghapus menghilangkan zona bernama. Sensor tanpa zona lain menjadi Belum ditetapkan.",
            "bullet1": "Mengganti nama mempertahankan kunci zona internal dan keanggotaan sensor yang ada.",
            "bullet4": "Menghapus zona tidak menghapus sensornya atau riwayat aktivitasnya.",
            "bullet2": "Memindahkan sensor mengubah kebijakan zona dan jeda per zona yang berlaku untuk peristiwa berikutnya.",
            "warning": "Penghapusan saat ini tidak otomatis menulis ulang setiap referensi jeda mode yang tersimpan. Tinjau dan simpan mode yang terpengaruh setelah penghapusan.",
            "body": "Menambah atau mengedit zona menentukan sensor yang ada di dalamnya. Sensor terpilih juga tetap berada di zona bernama lain yang memuatnya."
          },
          "modeImpact": {
            "title": "Bagaimana perubahan zona memengaruhi mode",
            "bullet3": "Zona yang diganti namanya mempertahankan kebijakannya karena kunci internal tidak berubah.",
            "bullet2": "Zona yang baru dibuat tanpa pengaturan mode lama yang eksplisit diperlakukan sebagai aktif.",
            "bullet4": "Zona yang dihapus menghilang dari UI Zona; sensornya yang tidak punya zona lain mengikuti kebijakan Belum ditetapkan.",
            "bullet1": "Sensor yang dipindahkan ke zona lain langsung mengikuti kebijakan mode zona tujuan.",
            "example": "Contoh: memindahkan sensor gerak dalam ruangan ke Pintu masuk dapat memberinya jeda masuk di mode Keluar jika Pintu masuk memiliki penimpaan berjeda.",
            "body": "Mode menyimpan pilihan zona aktif dan jeda opsional berdasarkan kunci zona yang stabil. Karena itu, perubahan keanggotaan dapat mengubah perlindungan tanpa mengubah kartu mode itu sendiri."
          },
          "behavior": {
            "title": "Selalu aktif dan konfirmasi dua sensor",
            "body": "Setiap zona memiliki dua perilaku opsional di bawah Perilaku zona pada dialog zona.",
            "bullet1": "Selalu aktif (24 jam): sensor zona langsung memicu alarm di setiap status, termasuk Tidak siaga dan selama jeda keluar atau masuk. Tidak ada mode, pengecualian, atau bypass sensor terbuka yang dapat membungkamnya.",
            "bullet2": "Gunakan Selalu aktif untuk sensor gas, air, atau sabotase yang harus membunyikan sirene. Tanpa ini, sensor tersebut hanya mengirim Peringatan Sensor saat alarm tidak siaga.",
            "bullet3": "Perlu sensor kedua: satu kali terpicu tidak memicu alarm. Sensor lain di zona yang sama juga harus terpicu dalam jendela waktu (10 hingga 600 detik). Pemicuan yang tidak terkonfirmasi hanya dicatat di riwayat.",
            "bullet4": "Konfirmasi memerlukan setidaknya dua sensor dan tidak dapat digabungkan dengan Selalu aktif. Sensor yang juga berada di zona tanpa konfirmasi tetap memicu sendiri.",
            "warning": "Zona Selalu aktif berbunyi siang dan malam, termasuk saat Anda di rumah dan tidak siaga. Satu kontak pintu di zona konfirmasi tidak pernah memicu alarm dengan sendirinya."
          },
          "examples": {
            "title": "Tata letak praktis dan kasus tepi",
            "bullet1": "Pintu masuk: pintu untuk kedatangan normal, sering dengan jeda masuk.",
            "bullet2": "Perimeter: jendela dan bukaan luar yang dapat memicu seketika.",
            "bullet3": "Dalam ruangan: sensor gerak yang umumnya aktif saat Keluar dan tidak aktif saat Di rumah.",
            "bullet4": "Belum ditetapkan: area penampungan sementara yang tetap harus ditinjau di setiap mode.",
            "body": "Pilih sedikit zona berfokus perilaku daripada banyak ruangan dengan kebijakan identik.",
            "example": "Jika satu jendela memerlukan perilaku berbeda dari Perimeter lainnya, gunakan pengecualian sensor mode atau zona tersendiri hanya bila perbedaannya disengaja dan dipelihara."
          }
        },
        "intro": "Atur sensor terkelola ke dalam kelompok perlindungan bernama dan pahami bagaimana perubahan zona memengaruhi mode siaga.",
        "safetyNote": "Zona mengatur keputusan alarm; zona tidak menggantikan pengaktifan sensor, pengecualian mode, atau waktu per mode.",
        "modeReviewWarning": "Penting: setelah perubahan keanggotaan, nama, atau penghapusan zona apa pun, tinjau setiap mode aktif. Kebijakan zona baru atau belum ditetapkan dapat aktif secara default, dan referensi waktu zona yang dihapus dapat tetap ada di data mode tersimpan sampai mode diperbarui.",
        "title": "Bantuan zona"
      },
      "sensorAlerts": {
        "related": {
          "notifications": "Buka Notifikasi",
          "rules": "Buka Aturan",
          "zones": "Buka Zona",
          "sensors": "Buka Sensor",
          "recent": "Buka Peringatan terbaru",
          "settings": "Buka pengaturan Peringatan Sensor",
          "messageEditor": "Buka Editor Pesan",
          "history": "Buka Riwayat Notifikasi"
        },
        "severity": {
          "info": "Info",
          "warning": "Peringatan",
          "critical": "Kritis",
          "emergency": "Darurat"
        },
        "snapshot": {
          "total": "Aturan",
          "enabled": "Aturan aktif",
          "recent": "Peringatan terbaru",
          "disabled": "Aturan nonaktif",
          "scheduled": "Aturan terjadwal",
          "severity": "Tingkat keparahan default"
        },
        "sections": {
          "tutorials": {
            "title": "12. Tutorial",
            "bullet1": "Pastikan Uji muncul di Riwayat Notifikasi.",
            "bullet3": "Ulangi dalam jeda ulang dan verifikasi tidak ada peringatan kedua yang dikirim.",
            "bullet4": "Gunakan jendela jadwal sementara yang singkat untuk memverifikasi perilaku di dalam dan di luar jadwal.",
            "bullet2": "Pastikan aktivasi nyata muncul di Riwayat Notifikasi dan Peringatan terbaru.",
            "example": "Untuk kontak kotak surat, pilih sumber kontak, tingkat keparahan Info, Selalu, satu perangkat pribadi, dan hapus notifikasi nonaktif.",
            "body": "Mulai dengan satu sumber berisiko rendah dan satu perangkat yang dikenal. Simpan aturan Info yang Selalu aktif dengan jeda ulang pendek, gunakan Uji, lalu lakukan satu aktivasi nyata saat alarm tidak siaga."
          },
          "edgeCases": {
            "title": "14. Kasus tepi",
            "bullet1": "Sumber yang nonaktif atau tidak tersedia tidak menghasilkan peringatan atau mengubah status alarm.",
            "bullet2": "Perubahan keanggotaan zona berlaku saat berjalan; zona kosong atau terhapus tidak dapat terpicu.",
            "bullet3": "Target yang dihapus atau grup kosong dapat tidak meninggalkan tujuan aktif, sehingga tidak ada pengiriman yang diklaim.",
            "warning": "Alarm yang siaga dapat memproses sumber yang sama secara independen melalui kebijakan modenya yang normal.",
            "bullet4": "Kegagalan notifikasi tidak pernah mengubah status alarm dan perangkat lain yang terselesaikan tetap dicoba secara berurutan.",
            "bullet5": "Aturan, pengaturan, Peringatan terbaru, dan stempel waktu jeda ulang disimpan di penyimpanan Peringatan Sensor; pembersihan retensi tetap berlaku.",
            "body": "Peristiwa terkelola dievaluasi sebagai aktivitas; peristiwa tidak aktif yang eksplisit dan status tidak aktif diabaikan. Sensor biner Home Assistant terpicu hanya pada transisi nyata dari nilai tidak aktif ke nilai aktif yang dikonfigurasi, bukan terus-menerus selama aktif."
          },
          "events": {
            "title": "11. Peristiwa Home Assistant",
            "warning": "Hindari perulangan otomatisasi yang mengubah sumber yang sama berulang kali. Tambahkan kondisi dan jeda ulang yang sesuai.",
            "bullet2": "Dimaksudkan untuk otomatisasi Home Assistant lanjutan. Untuk menjalankan aksi dari RUBISE sendiri, tautkan aturan ke Reaksi Alarm; Peringatan Sensor tidak menjalankan aksi lain apa pun.",
            "bullet1": "Peristiwa berisi metadata aturan, sumber, sensor, zona, tingkat keparahan, jadwal, dan target yang telah disanitasi bila tersedia.",
            "body": "Saat penerbitan peristiwa global dan opsi peristiwa aturan aktif, RUBISE memicu rubise_home_alarm_sensor_alert setelah mencatat peringatan yang memenuhi syarat."
          },
          "uses": {
            "title": "13. Penggunaan umum",
            "bullet4": "Gerbang: kontak, Selalu, jeda ulang 30 detik.",
            "bullet3": "Lemari obat: kontak, Selalu, perangkat pengasuh, Peringatan.",
            "bullet1": "Gudang belakang: gerak, Selalu, perangkat pemilik, Peringatan, jeda ulang 5 menit.",
            "bullet2": "Garasi terpisah: zona, 22:00-07:00, grup keamanan, Peringatan, jeda ulang 2 menit.",
            "bullet5": "Pintu freezer: sensor biner template yang aktif hanya setelah durasi terbuka yang diinginkan.",
            "body": "Pilih tingkat keparahan dan jeda ulang yang sesuai dengan biaya aktivitas berulang, bukan dengan pentingnya nama ruangan."
          },
          "recent": {
            "title": "9. Peringatan terbaru",
            "bullet1": "Ini bukan Riwayat Alarm, Riwayat Notifikasi, atau penyimpanan audit permanen.",
            "bullet2": "Hari retensi dan entri maksimum dikendalikan di Pengaturan dan dibersihkan otomatis.",
            "bullet3": "Hapus Peringatan terbaru hanya menghapus umpan ini, bukan aturan, sensor, stempel waktu jeda ulang, Riwayat Alarm, atau Riwayat Notifikasi.",
            "body": "Peringatan terbaru adalah umpan singkat saat berjalan dari pemicuan Peringatan Sensor nyata yang lolos pencocokan sumber, jadwal, jeda ulang, dan penyelesaian target. Dapat menampilkan aturan, sumber, zona, tingkat keparahan, ringkasan tujuan, dan waktu."
          },
          "testing": {
            "title": "15. Pengujian aman",
            "bullet1": "Gunakan satu perangkat uji dan tingkat keparahan Info atau Peringatan.",
            "bullet4": "Uji jadwal semalam di dekat awal, tengah malam, dan akhirnya.",
            "bullet3": "Ulangi di dalam dan di luar jeda ulang untuk memverifikasi batas penekanan.",
            "bullet2": "Saat tidak siaga, aktifkan sumber dan pastikan alarm utama tetap Tidak siaga.",
            "bullet5": "Uji interaksi siaga hanya setelah meninjau sirene, eskalasi, reaksi, dan metode matikan siaga yang andal.",
            "warning": "Peringatkan orang yang mungkin menerima notifikasi keamanan sebelum menguji perilaku Kritis, Darurat, atau alarm siaga.",
            "body": "Uji perutean terlebih dahulu, lalu aktivasi nyata, jeda ulang, jadwal, dan terakhir interaksi alarm di lingkungan terkendali."
          },
          "creating": {
            "title": "4. Membuat aturan",
            "bullet2": "Pilih tingkat keparahan Info, Peringatan, Kritis, atau Darurat.",
            "bullet1": "Pilih satu atau lebih perangkat atau grup notifikasi yang aktif.",
            "bullet3": "Pilih Selalu, Terjadwal, atau Nonaktif dan atur jeda ulang.",
            "bullet4": "Kontrol opsional mencakup peristiwa Home Assistant dan penempatan hanya-peringatan bila jenis sumber mendukungnya.",
            "bullet5": "Simpan, lalu gunakan Uji untuk memverifikasi perutean dan render pesan tanpa mensimulasikan perubahan status sensor.",
            "example": "Nama yang jelas seperti Aktivitas Gudang Belakang lebih mudah didiagnosis daripada model perangkat atau ID entitas internal.",
            "body": "Buka Aturan, pilih Tambah aturan peringatan, beri nama berdasarkan tujuan, lalu pilih Sensor terkelola, Sensor biner Home Assistant, atau Zona dan pilih sumber yang persis."
          },
          "troubleshooting": {
            "title": "16. Pemecahan masalah",
            "bullet4": "Waktu salah: verifikasi zona waktu Home Assistant, preferensi 12/24 jam, dan hari mulai semalam.",
            "bullet5": "Aturan zona berhenti: pastikan zona masih ada dan berisi sensor yang aktif.",
            "bullet2": "Tidak ada entri Terbaru: peristiwa gagal pada pencocokan, jadwal, jeda ulang, atau penyelesaian target.",
            "bullet6": "Peristiwa HA hilang: aktifkan peristiwa Peringatan Sensor global dan opsi peristiwa aturan.",
            "bullet1": "Ada entri Terbaru tetapi tidak ada notifikasi ponsel: periksa Riwayat Notifikasi dan perilaku pengiriman perangkat.",
            "bullet3": "Terlalu banyak peringatan: perpanjang jeda ulang, persempit jadwal, atau pakai sensor biner template yang sadar durasi.",
            "body": "Jika Uji berfungsi tetapi aktivitas nyata tidak, periksa pengaktifan global, aturan, transisi status sumber, jadwal, jeda ulang, status aktif sumber, keanggotaan zona saat ini, dan ketersediaan target dalam urutan itu."
          },
          "alertOnly": {
            "title": "8. Sensor hanya-peringatan",
            "bullet3": "Memindahkan sensor mengubah perilaku mode dan zona normalnya.",
            "bullet1": "Hanya-peringatan adalah pilihan pengorganisasian sensor, bukan sakelar notifikasi.",
            "warning": "Tinjau Mode dan keanggotaan zona sebelum mengonfirmasi pemindahan ke hanya-peringatan.",
            "bullet2": "Ini tidak berlaku untuk aturan sensor biner Home Assistant atau langsung untuk aturan zona.",
            "body": "Aturan sensor terkelola yang didukung dapat memindahkan sensor ke area khusus hanya-peringatan. Sensor tetap aktif untuk Peringatan Sensor tetapi tidak memicu alarm utama melalui penetapan zona itu."
          },
          "targets": {
            "title": "5. Target dan tingkat keparahan",
            "bullet1": "Info cocok untuk aktivitas rutin.",
            "bullet2": "Peringatan untuk aktivitas yang perlu perhatian.",
            "bullet3": "Kritis dan Darurat dapat memilih perilaku perangkat yang lebih kuat dan harus dipakai dengan sengaja.",
            "bullet4": "Riwayat Notifikasi mencatat percobaan pengiriman per perangkat yang sebenarnya; Peringatan terbaru hanyalah umpan pemicuan Peringatan Sensor.",
            "warning": "Gerak rutin pada tingkat Kritis atau Darurat dapat menghasilkan suara atau perilaku penimpaan volume yang dikonfigurasi untuk perangkat itu.",
            "body": "Aturan menyelesaikan grup dan perangkat terpilih menjadi perangkat notifikasi yang saat ini aktif. Grup memakai keanggotaan terkini. Jika tidak ada tujuan aktif yang terselesaikan, RUBISE tidak mengirim atau membuat pemicuan Peringatan terbaru yang berhasil."
          },
          "overview": {
            "title": "1. Fungsi Peringatan Sensor",
            "bullet1": "Peringatan tidak menyiagakan atau mematikan siaga alarm.",
            "bullet2": "Peringatan tidak masuk ke Jeda Masuk atau Terpicu.",
            "bullet3": "Peringatan tidak mengaktifkan sirene, reaksi alarm, atau Resep.",
            "bullet4": "Pengaturan pengiriman perangkat notifikasi dan perilaku Editor Pesan tetap berlaku.",
            "body2": "Setelah pengiriman nyata dicoba, RUBISE menyimpan entri Peringatan terbaru yang telah disanitasi dan dapat memicu peristiwa Home Assistant opsional.",
            "example": "Gunakan Peringatan Sensor untuk gudang, gerbang, kotak surat, lemari, pintu freezer, bengkel, ruang penyimpanan, atau aktivitas lain yang perlu diketahui tanpa diperlakukan sebagai penyusupan.",
            "body": "Peringatan Sensor memberi tahu Anda saat sumber aktivitas biner terpilih menjadi aktif, bahkan saat RUBISE Home Alarm tidak siaga. Aturan yang cocok memeriksa jadwal, jeda ulang per sumber, dan target notifikasi yang aktif sebelum mengirim."
          },
          "sources": {
            "title": "3. Sumber dan jenis aturan",
            "bullet2": "Aturan zona menyimpan ID zona dan menyelesaikan keanggotaan saat ini pada waktu proses.",
            "bullet3": "Memindahkan sensor ke dalam atau keluar dari zona terpilih mengubah apa yang dipantau aturan zonanya.",
            "bullet4": "Zona kosong, terhapus, atau tidak valid tidak dapat menghasilkan peringatan dan memerlukan tinjauan konfigurasi.",
            "bullet1": "Entitas numerik tidak dipantau langsung; buat dulu sensor biner threshold atau template Home Assistant.",
            "example": "Suhu freezer di atas batas: sensor numerik -> sensor biner threshold Home Assistant -> aturan Peringatan Sensor.",
            "body": "Aturan sensor terkelola memantau sumber yang dikelola RUBISE, termasuk sensor RF Bridge, MQTT, ESPHome, Home Assistant, dan kustom yang didukung. Aturan sensor biner Home Assistant memantau entitas binary_sensor terpilih. Aturan zona memantau anggota zona RUBISE terpilih saat ini."
          },
          "schedules": {
            "title": "6. Jadwal dan jendela waktu",
            "example": "Garasi terpisah: hari kerja 22:00-06:00 dan akhir pekan 23:00-08:00.",
            "bullet1": "Beberapa jendela dapat mencakup periode hari kerja dan akhir pekan yang berbeda.",
            "bullet3": "Perubahan waktu musim panas mengikuti data zona waktu yang disediakan Home Assistant.",
            "bullet2": "Zona waktu Home Assistant saat ini dipakai otomatis; zona waktu platform yang tidak valid kembali dengan aman ke UTC saat berjalan.",
            "body2": "Jendela semalam seperti Senin 22:00 hingga 06:00 dimulai Senin malam dan berlanjut ke Selasa pagi. Hari yang dipilih adalah hari mulai.",
            "body": "Selalu mengizinkan aktivitas kapan saja. Terjadwal mengizinkan aktivitas hanya di dalam salah satu jendela tersimpan. Nonaktif mempertahankan aturan tetapi tidak pernah membiarkannya terpicu."
          },
          "limits": {
            "title": "17. Batasan dan otomatisasi Home Assistant",
            "bullet2": "Gunakan otomatisasi Home Assistant untuk layanan sembarang, skrip, percobaan ulang, percabangan, atau kontrol perangkat.",
            "bullet3": "Gunakan alarm utama untuk status penyusupan, jeda masuk, sirene, reaksi, pengingat, dan eskalasi.",
            "bullet1": "Gunakan sensor biner threshold atau template Home Assistant untuk nilai numerik, durasi, atau kondisi gabungan.",
            "bullet4": "Pertahankan Peringatan Sensor untuk kesadaran aktivitas yang ringkas dengan jadwal, jeda ulang, target, dan tingkat keparahan yang dapat diprediksi.",
            "body": "Peringatan Sensor sengaja memantau aktivitas biner dan menyediakan perutean khusus notifikasi. Ini bukan mesin otomatisasi umum."
          },
          "cooldown": {
            "title": "7. Jeda ulang dan aktivitas berulang",
            "bullet4": "Menghapus Peringatan terbaru tidak mengatur ulang stempel waktu jeda ulang aturan.",
            "bullet1": "Aktivitas dalam jeda ulang dibuang, tidak diantrekan untuk pengiriman nanti.",
            "bullet2": "Aktivasi memenuhi syarat saat waktu yang berlalu sama dengan atau lebih besar dari jeda ulang.",
            "bullet3": "Stempel waktu jeda ulang diperbarui setelah tujuan terselesaikan dan percobaan notifikasi selesai.",
            "example": "Dengan jeda ulang 60 detik, aktivitas pukul 12:00:20 ditekan setelah peringatan pukul 12:00:00; aktivitas pukul 12:01:00 dapat memenuhi syarat.",
            "body": "Jeda ulang diperiksa per aturan dan per sumber pemicu. Dalam aturan zona, jeda ulang satu sensor tidak otomatis menekan sensor lain di zona yang sama."
          },
          "comparison": {
            "title": "2. Peringatan Sensor versus alarm utama",
            "bullet1": "Sensor fisik yang sama dapat ikut dalam kedua sistem.",
            "bullet2": "Peringatan Sensor tidak pernah menekan pemicu alarm normal bila sensor itu memenuhi syarat di mode siaga.",
            "bullet3": "Menambahkan sensor ke setiap mode menjadikannya deteksi penyusupan; menambahkan aturan peringatan hanya melaporkan aktivitas yang memenuhi syarat.",
            "warning": "Saat menguji sensor yang juga termasuk zona alarm aktif, harapkan kedua hasil dan siapkan diri untuk sirene, eskalasi, dan notifikasi alarm.",
            "body": "Alarm utama melindungi zona aktif sesuai mode siaga saat ini dan dapat masuk ke Jeda Masuk atau Terpicu. Peringatan Sensor adalah aturan mandiri khusus notifikasi dengan sumber, jadwal, target, tingkat keparahan, dan jeda ulang sendiri."
          },
          "settings": {
            "bullet2": "Default mengisi nilai aturan baru atau tidak lengkap; tidak mengubah mode alarm utama.",
            "bullet3": "Pengaturan ini tidak mengubah jeda masuk, pengingat pemicu, sirene, atau aturan notifikasi alarm.",
            "bullet1": "Target, tingkat keparahan, jeda ulang, jadwal, dan pengaturan peristiwa khusus aturan diutamakan bila tersimpan.",
            "body": "Pengaturan berisi default Peringatan Sensor dan batas umpan saat berjalan: grup default, tingkat keparahan, jeda ulang, waktu Home Assistant otomatis, kebijakan peristiwa Home Assistant, serta retensi dan entri maksimum Peringatan terbaru.",
            "title": "10. Pengaturan Peringatan Sensor"
          }
        },
        "openAria": "Buka bantuan Peringatan Sensor",
        "intro": "Pelajari cara kerja pemantauan sensor dan zona khusus notifikasi tanpa mengubah status alarm utama.",
        "safetyNote": "Peringatan Sensor dapat memberi tahu saat alarm tidak siaga, tetapi tidak pernah menyiagakan, mematikan siaga, memulai Jeda Masuk, memicu sirene, atau menjalankan reaksi alarm.",
        "title": "Bantuan Peringatan Sensor"
      },
      "sosDuress": {
        "title": "Bantuan SOS / Paksaan",
        "intro": "Pahami profil darurat, PIN, insiden, notifikasi, kontrol Kartu Alarm Cerdas, sumber perangkat keras, dan pengujian aman.",
        "openAria": "Buka bantuan SOS dan Paksaan",
        "safetyNote": "SOS dan Paksaan dapat menghubungi orang tepercaya, membuat insiden darurat yang persisten, atau memicu alarm normal. Tinjau setiap perilaku dan target pengiriman sebelum ada yang mengandalkannya.",
        "snapshot": {
          "enabled": "Alur kerja darurat",
          "incident": "Insiden saat ini",
          "targets": "Rute langsung",
          "sources": "Sumber aktif",
          "repeat": "Kebijakan pengulangan",
          "escalation": "Eskalasi"
        },
        "related": {
          "devices": "Buka Perangkat Notifikasi",
          "messageEditor": "Buka Editor Pesan",
          "history": "Buka Riwayat Notifikasi",
          "alarmCard": "Buka pengaturan Kartu Alarm",
          "esphome": "Buka Pengelola ESPHome",
          "users": "Buka Pengguna dan kredensial",
          "system": "Buka pengaturan Sistem",
          "alarmHistory": "Buka Riwayat Alarm"
        },
        "sections": {
          "overview": {
            "title": "1. Apa itu SOS / Paksaan",
            "body": "SOS / Paksaan adalah alur kerja khusus darurat RUBISE. Alur ini membuat insiden terpisah yang persisten dengan profil darurat, perilaku, sumber, rute notifikasi, dan siklus hidup insiden.",
            "body2": "Dapat tetap independen dari alarm normal atau dengan sengaja masuk ke jalur Terpicu normal. Perilaku yang dipilih menentukan efek yang terjadi.",
            "bullet1": "Paksaan dimaksudkan untuk situasi mematikan siaga secara paksa yang tersembunyi.",
            "bullet2": "SOS dimaksudkan untuk situasi panik eksplisit atau butuh bantuan sekarang.",
            "bullet3": "Insiden aktif tetap dapat ditinjau secara terpisah meskipun alarm normal tampak tenang atau kemudian berubah status.",
            "example": "Tombol panik khusus dapat membuat insiden SOS yang terlihat, sedangkan PIN Paksaan dapat membuat insiden tersembunyi saat mematikan siaga yang tampak normal."
          },
          "separation": {
            "title": "2. Mengapa terpisah dari alarm",
            "body": "Status alarm normal menjawab apakah properti Tidak siaga, Menyiagakan, Tertunda, Siaga, atau Terpicu. Insiden darurat menjawab apakah seseorang melaporkan SOS atau Paksaan dan apakah penanggap sudah mengakui atau menghapusnya.",
            "bullet1": "Hanya Insiden dapat memberi notifikasi dan mengaudit tanpa mengubah status alarm.",
            "bullet2": "Paksaan Senyap dapat menerapkan efek tersembunyinya selama insiden tetap aktif.",
            "bullet3": "Picu Alarm dengan sengaja membuat insiden darurat dan pemicu alarm normal sekaligus.",
            "warning": "Jangan menganggap tampilan alarm yang tenang atau Tidak siaga sebagai bukti tidak ada insiden Paksaan."
          },
          "comparison": {
            "title": "3. Paksaan versus SOS",
            "body": "Profil menyatakan makna aktivasi. Paksaan mengutamakan kerahasiaan; SOS mengutamakan respons darurat yang terlihat. Salah satu profil dapat dipasangkan dengan perilaku yang kompatibel, tetapi pasangannya harus sesuai dengan kasus penggunaan nyata.",
            "bullet1": "Profil Paksaan: interaksi yang dipaksa, pelaporan tersembunyi, penerima tepercaya, UI diskret secara default.",
            "bullet2": "Profil SOS: panik eksplisit, insiden terlihat, notifikasi darurat, pemicu alarm opsional.",
            "bullet3": "Gunakan PIN berbeda dan sumber perangkat keras berlabel jelas untuk kedua profil.",
            "warning": "Jangan mengonfigurasi alur kerja Paksaan tersembunyi untuk menyiarkan indikator terlihat yang dapat menempatkan seseorang pada risiko lebih besar."
          },
          "behaviors": {
            "title": "4. Mode perilaku",
            "body": "Setiap aktivasi memakai salah satu dari empat mode perilaku yang dimiliki backend.",
            "bullet1": "Paksaan Senyap: membuat insiden tersembunyi, mengirim notifikasi tepercaya, dan menerapkan efek yang tampak tenang sesuai konfigurasi.",
            "bullet2": "Panik Keras: membuat insiden darurat yang terlihat dan dapat dipasangkan dengan sirene atau aksi darurat.",
            "bullet3": "Hanya Insiden: membuat dan memberi tahu insiden tanpa mengubah status alarm normal.",
            "bullet4": "Picu Alarm: membuat insiden dan masuk ke alur pemicu alarm normal, termasuk reaksi dan notifikasi alarmnya.",
            "warning": "Picu Alarm dapat menghasilkan notifikasi SOS / Paksaan dan notifikasi Alarm Terpicu biasa. Uji kedua rute."
          },
          "pins": {
            "title": "5. PIN, default, dan penguncian",
            "body": "Aktivasi Paksaan, aktivasi SOS, dan kontrol insiden memakai pengaturan PIN terpisah. Nilai PIN mentah tidak pernah ditampilkan panduan ini, dikembalikan oleh API konfigurasi, atau disertakan dalam notifikasi dan peristiwa.",
            "bullet1": "PIN Paksaan bawaan adalah 000000. Ubah sebelum dipakai sungguhan; dukungan PIN Paksaan dimulai aktif dalam konfigurasi default.",
            "bullet2": "PIN SOS bawaan adalah 111111. Dukungan PIN SOS dimulai nonaktif.",
            "bullet3": "PIN kontrol insiden bawaan adalah 222222. Kontrol insiden dimulai nonaktif dan tidak dapat mengaktifkan SOS.",
            "bullet4": "PIN darurat default memerlukan pengakuan pengujian eksplisit bila dipertahankan.",
            "bullet5": "Aktivasi darurat dapat diizinkan saat penguncian PIN normal menurut kebijakan. Akses penguncian kontrol insiden adalah pengaturan terpisah dan mati secara default.",
            "bullet6": "Perubahan konfigurasi dan penghapusan yang dilindungi admin tetap mengikuti Kunci Konfigurasi dan otorisasi backend.",
            "warning": "Jangan pernah memakai ulang PIN pengguna normal, PIN Paksaan, PIN SOS, atau PIN kontrol insiden."
          },
          "lifecycle": {
            "title": "6. Siklus hidup insiden",
            "body": "Insiden berpindah melalui status Aktif, Diakui, dan Dinormalkan. Status ini independen dari status alarm normal.",
            "bullet1": "Aktif: keadaan darurat belum terselesaikan dan pengulangan atau eskalasi dapat berlanjut.",
            "bullet2": "Diakui: orang berwenang mencatat bahwa insiden telah dilihat; insiden belum terselesaikan.",
            "bullet3": "Dinormalkan: insiden terselesaikan, notifikasi berulang berhenti, dan penyelesai dicatat dengan aman.",
            "bullet4": "Aktivasi berulang saat insiden aktif memperbarui insiden aktif itu, bukan membuat status alarm normal yang tidak terkait.",
            "bullet5": "Daftar insiden terbaru adalah tampilan tinjauan; audit dan riwayat alarm tetap menjadi bukti yang tahan lama.",
            "warning": "Diakui tidak berarti aman dan tidak otomatis berarti Dinormalkan."
          },
          "notifications": {
            "title": "7. Notifikasi, pengulangan, dan eskalasi",
            "body": "SOS / Paksaan memakai mesin notifikasi normal, termasuk bahasa per perangkat, perilaku tingkat keparahan, perilaku pengiriman, perangkat langsung, grup, templat Editor Pesan, dan Riwayat Notifikasi.",
            "bullet1": "Pengulangan dapat dinonaktifkan, berlanjut sampai diakui, atau berlanjut sampai dinormalkan.",
            "bullet2": "Interval pengulangan default adalah lima menit; validasi saat berjalan memberlakukan minimum 30 detik.",
            "bullet3": "Pengakuan menghentikan pengingat bila kebijakan itu aktif. Penormalan selalu menghentikan pengulangan insiden aktif.",
            "bullet4": "Eskalasi bersifat opsional dan nonaktif secara default. Eskalasi berjalan hanya selama insiden tetap belum terselesaikan setelah jeda yang dikonfigurasi.",
            "bullet5": "Pengakuan menghentikan eskalasi hanya bila kebijakan eskalasi menyatakannya secara eksplisit; penormalan menghentikannya.",
            "bullet6": "Riwayat Notifikasi mencatat percobaan per perangkat sebagai Diterima, Gagal, Dilewati, Tertunda, atau Terputus tanpa mengklaim penerimaan oleh manusia.",
            "warning": "Pilih hanya penerima tepercaya. Pesan darurat dapat mengungkap bahwa insiden atau peristiwa Paksaan tersembunyi terjadi."
          },
          "incidentControl": {
            "title": "8. Akui dan normalkan",
            "body": "Kontrol panel dan Kartu Alarm Cerdas memakai flag otorisasi backend. Menurut kebijakan, operasi dapat tersedia langsung, memerlukan PIN kontrol insiden, atau memerlukan PIN administrator.",
            "bullet1": "Akui mencatat bahwa seseorang telah melihat insiden dan dapat menghentikan pengingat bila dikonfigurasi.",
            "bullet2": "Normalkan menyelesaikan insiden, menghentikan notifikasi berulang, dan mencatat siapa yang menyelesaikannya.",
            "bullet3": "Wajibkan administrator untuk menormalkan aktif secara default.",
            "bullet4": "PIN kontrol insiden opsional dapat dikonfigurasi untuk akui, normalkan, atau akui lalu normalkan.",
            "bullet5": "Entri PIN kontrol insiden hanya berfungsi saat insiden SOS / Paksaan aktif dan tidak memicu SOS sendiri.",
            "warning": "Jangan menormalkan insiden hanya untuk membungkam notifikasi. Pastikan dulu keadaan darurat telah teratasi."
          },
          "sources": {
            "title": "9. Sumber darurat",
            "body": "Catatan sumber khusus dapat mengidentifikasi sensor terkelola atau sinyal perangkat keras sebagai Paksaan atau SOS dan memilih perilakunya. Sumber dapat diumpankan melalui jalur RF Bridge, MQTT, Home Assistant, ESPHome, atau sensor terkelola yang didukung.",
            "bullet1": "Hanya-darurat mengecualikan sumber dari keikutsertaan alarm normal.",
            "bullet2": "Juga sensor alarm membiarkan sumber tetap memenuhi syarat untuk evaluasi mode normal selain aktivasi darurat.",
            "bullet3": "Sumber yang nonaktif, hilang, tidak dikenal, atau tidak valid tidak memperoleh wewenang darurat.",
            "bullet4": "Pindaian MQTT yang dipertahankan atau kredensial tidak dikenal ditolak oleh jalur keamanannya sendiri dan tidak menjadi percobaan PIN darurat.",
            "warning": "Gunakan Hanya-darurat untuk input panik atau tersembunyi khusus kecuali perilaku penyusupan normal memang diperlukan."
          },
          "smartCard": {
            "title": "10. Pengaturan Kartu Alarm Cerdas",
            "body": "Pengaturan Kartu Alarm mengendalikan visibilitas insiden, aksi opsional, tombol tahan SOS yang terlihat, dan gestur tersembunyi. Ini adalah kontrol tampilan dan input; backend tetap memvalidasi setiap permintaan.",
            "bullet1": "Insiden SOS yang terlihat aktif secara default; insiden Paksaan yang diskret disembunyikan secara default.",
            "bullet2": "Kontrol Akui dan Normalkan aktif secara default tetapi hanya muncul bila insiden dan kebijakan backend mengizinkan.",
            "bullet3": "Tombol SOS yang terlihat mati secara default. Bila diaktifkan, tombol memakai tahan terkonfirmasi dengan default tiga detik.",
            "bullet4": "Aksi darurat tersembunyi mati secara default dan dapat memakai tahan di sudut kiri atas, kanan atas, kiri bawah, atau kanan bawah, tahan Matikan siaga, atau tahan tombol PIN terpilih.",
            "bullet5": "Tahan tersembunyi default tiga detik dan dapat memerlukan langkah konfirmasi.",
            "bullet6": "Kontrol yang dilindungi PIN dan dapat ditindaklanjuti tetap tunduk pada status insiden dan otorisasi saat ini ketika dipakai kemudian.",
            "warning": "Gestur tersembunyi bukan keamanan melalui ketidakjelasan. Uji risiko aktivasi tidak sengaja di setiap tata letak ponsel dan tablet."
          },
          "hardware": {
            "title": "11. ESPHome dan panel perangkat keras",
            "body": "Panel ESPHome terkelola dan integrasi terkonfigurasi lainnya dapat mengirim niat SOS / Paksaan melalui alur darurat normal RUBISE. Panel menyediakan niat; RUBISE memegang identitas, otorisasi, perilaku, pembuatan insiden, dan perutean notifikasi.",
            "bullet1": "Jangan menaruh PIN, tag, atau rahasia kredensial asli di YAML hasil buatan, topik MQTT, log, atau label tombol.",
            "bullet2": "Gunakan kontrol yang berbeda dan perilaku tahan yang disengaja untuk operasi SOS, Paksaan, akui, dan normalkan.",
            "bullet3": "Pastikan perilaku saat offline, tersambung ulang, penekanan ganda, dan layanan tidak tersedia sebelum mengandalkan perangkat keras.",
            "bullet4": "Indikator berhasil pada perangkat keras harus mencerminkan hasil backend, bukan sekadar penekanan tombol lokal.",
            "example": "Tombol panik dinding mengirim niat SOS. RUBISE membuat insiden dan mengembalikan hasil diterima atau ditolak melalui jalur panel terkelola."
          },
          "events": {
            "title": "12. Peristiwa Home Assistant",
            "body": "Otomatisasi lanjutan dapat mendengarkan peristiwa siklus hidup yang disanitasi tanpa menerima PIN atau rahasia kredensial.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Otomatisasi tidak boleh berasumsi bahwa peristiwa sudah ditinjau manusia. Tambahkan kondisi eksplisit, hindari perulangan, dan pertahankan perbedaan antara Diakui dan Dinormalkan."
          },
          "uses": {
            "title": "13. Penggunaan yang disarankan",
            "body": "Gunakan profil darurat hanya untuk situasi yang memerlukan insiden persisten dan jalur respons yang disengaja.",
            "bullet1": "Pelaporan matikan siaga paksa secara tersembunyi dengan PIN Paksaan unik dan penerima pribadi tepercaya.",
            "bullet2": "Tombol panik yang disengaja yang membuat insiden SOS yang terlihat.",
            "bullet3": "Tombol medis atau bantuan memakai Hanya Insiden bila pemicuan alarm normal tidak sesuai.",
            "bullet4": "Input darurat yang dengan sengaja memicu sirene dan alarm normal melalui Picu Alarm.",
            "bullet5": "Panel dinding terkelola dengan kontrol akui dan normalkan eksplisit untuk penanggap yang berwenang."
          },
          "unsafeUses": {
            "title": "14. Penggunaan tidak aman yang harus dihindari",
            "body": "Perilaku darurat tidak boleh dikaitkan dengan kontrol yang rutin, berisik, atau ambigu.",
            "bullet1": "Jangan memakai PIN default yang mudah ditebak di luar pengujian terkendali.",
            "bullet2": "Jangan mengirim notifikasi Paksaan tersembunyi ke perangkat yang tidak tepercaya, bersama, atau yang tampil menonjol.",
            "bullet3": "Jangan memakai sensor gerak biasa sebagai input panik tanpa penyaringan kuat dan alasan yang jelas.",
            "bullet4": "Jangan biarkan satu ketukan tidak sengaja membuat keadaan darurat; gunakan tahan yang disengaja atau perangkat keras terlindungi.",
            "bullet5": "Jangan berasumsi pengakuan menyelesaikan bahaya atau bahwa notifikasi yang diterima membuktikan seseorang melihatnya.",
            "bullet6": "Jangan membuat otomatisasi Home Assistant yang menormalkan insiden secara otomatis tanpa proses keselamatan yang terverifikasi."
          },
          "setup": {
            "title": "15. Tutorial pengaturan lengkap",
            "body": "Bangun alur kerja darurat dari pengiriman notifikasi ke dalam, lalu uji setiap lapisan sementara semua pihak terkait tahu bahwa ini hanya uji.",
            "bullet1": "Tambah dan uji Perangkat Notifikasi tepercaya, grup, bahasa, dan perilaku pengiriman.",
            "bullet2": "Aktifkan SOS / Paksaan dan pilih perilaku default terpisah untuk Paksaan dan SOS.",
            "bullet3": "Ubah setiap PIN darurat yang akan dipakai; biarkan jenis PIN yang tidak dipakai nonaktif.",
            "bullet4": "Pilih kebijakan henti pengulangan dan eskalasi serta verifikasi targetnya.",
            "bullet5": "Konfigurasikan kebijakan kontrol insiden dan normalisasi oleh administrator dengan sengaja.",
            "bullet6": "Tambahkan sumber darurat khusus dan tentukan Hanya-darurat atau Juga sensor alarm.",
            "bullet7": "Konfigurasikan visibilitas Kartu Alarm Cerdas, kontrol, tahan, dan gestur tersembunyi bila diperlukan.",
            "bullet8": "Konfigurasikan dan validasi niat ESPHome atau perangkat keras tanpa menyematkan rahasia.",
            "bullet9": "Kirim uji pengiriman, lalu buat, akui, dan normalkan satu insiden uji yang bertanda.",
            "bullet10": "Tinjau Riwayat Notifikasi, Riwayat Alarm, dan Log Audit Konfigurasi sebelum menyatakan alur kerja siap.",
            "warning": "Beri tahu setiap penerima sebelum uji. Panik Keras dan Picu Alarm dapat mengaktifkan reaksi rumah tangga yang nyata."
          },
          "testing": {
            "title": "16. Tutorial pengujian aman",
            "body": "Mulai dengan notifikasi dan Hanya Insiden sebelum menguji panik yang terlihat atau pemicu alarm normal.",
            "bullet1": "Pastikan alarm Tidak siaga dan kredensial administrator yang andal tersedia.",
            "bullet2": "Gunakan uji pengiriman panel dan verifikasi setiap perangkat yang dituju di Riwayat Notifikasi.",
            "bullet3": "Buat uji Hanya Insiden, verifikasi Aktif, akui, verifikasi Diakui, lalu normalkan.",
            "bullet4": "Uji ulang-sampai-diakui dan ulang-sampai-dinormalkan dengan interval pendek yang aman, lalu pulihkan interval yang dimaksud.",
            "bullet5": "Uji satu sumber perangkat keras atau kartu sekali waktu dan verifikasi profil, perilaku, label sumber, dan visibilitas insidennya.",
            "bullet6": "Baru kemudian uji Paksaan Senyap, Panik Keras, atau Picu Alarm dengan sirene dan reaksi yang terkendali.",
            "warning": "Jangan pernah melakukan uji Paksaan atau panik tanpa pemberitahuan. Penerima darurat dapat merespons seolah-olah insiden itu nyata."
          },
          "edgeCases": {
            "title": "17. Kasus tepi",
            "body": "Penanganan darurat tetap konservatif saat konfigurasi, identitas, status, atau pengiriman tidak lengkap.",
            "bullet1": "Mengakui dapat menghentikan pengingat tetapi membiarkan insiden belum terselesaikan.",
            "bullet2": "Eskalasi dapat berlanjut setelah pengakuan kecuali opsi berhenti-saat-diakui diaktifkan.",
            "bullet3": "Kegagalan layanan notifikasi tidak menghapus atau menormalkan insiden.",
            "bullet4": "Picu Alarm dapat menghasilkan aliran notifikasi darurat dan notifikasi Alarm Terpicu normal.",
            "bullet5": "Insiden Paksaan yang diskret disembunyikan oleh kartu kecuali diaktifkan secara eksplisit, tetapi tetap aktif di backend.",
            "bullet6": "PIN kontrol insiden yang nonaktif tidak dapat mengakui atau menormalkan dari keypad normal.",
            "bullet7": "Akses kontrol insiden saat penguncian normal ditolak kecuali diaktifkan secara terpisah.",
            "bullet8": "Menghapus entri UI terbaru tidak menghapus bukti audit atau riwayat alarm.",
            "bullet9": "Aktivasi ganda atau berulang memperbarui konteks darurat aktif, bukan mengotorisasi aksi yang tidak terkait.",
            "bullet10": "Kunci Konfigurasi melindungi perubahan pengaturan tetapi tidak menggantikan otorisasi darurat saat berjalan."
          },
          "troubleshooting": {
            "title": "18. Pemecahan masalah",
            "body": "Telusuri alur kerja berurutan: pengaktifan global, sumber atau PIN, perilaku terpilih, insiden aktif, penyelesaian target, pengiriman per perangkat, dan otorisasi kontrol insiden.",
            "bullet1": "Tidak ada insiden: pastikan SOS / Paksaan, PIN atau sumber, dan profilnya aktif.",
            "bullet2": "Ada insiden tetapi tidak ada pesan ponsel: periksa target yang dikonfigurasi, Perangkat Notifikasi, dan Riwayat Notifikasi.",
            "bullet3": "Paksaan tidak terlihat di kartu: insiden diskret disembunyikan secara default; tinjau pengaturan tampilan kartu dengan aman.",
            "bullet4": "Akui atau Normalkan hilang: periksa visibilitas kartu serta kebijakan backend can_acknowledge dan can_clear.",
            "bullet5": "PIN admin diminta: penormalan dilindungi administrator secara default.",
            "bullet6": "Pengulangan berlanjut setelah pengakuan: pengulangan dapat dikonfigurasi sampai dinormalkan, atau berhenti-saat-diakui mungkin mati.",
            "bullet7": "Peristiwa eskalasi hilang: verifikasi eskalasi aktif, jeda telah berlalu, insiden tetap belum terselesaikan, dan pengiriman peristiwa aktif.",
            "bullet8": "Penekanan perangkat keras ditolak: periksa hasil panel terkelola dan log backend; jangan percaya LED lokal saja."
          },
          "security": {
            "title": "19. Batas keamanan dan privasi",
            "body": "RUBISE menyimpan otorisasi darurat dan status insiden di backend. Panduan ini dan ringkasan langsungnya bersifat hanya-baca dan tidak pernah menampilkan PIN yang dikonfigurasi, tag mentah, alias kredensial, token aksi, atau kredensial notifikasi.",
            "bullet1": "PIN diverifikasi melalui jalur backend yang terlindungi dan tidak dikembalikan ke panel.",
            "bullet2": "Notifikasi dan peristiwa berisi konteks yang disanitasi, bukan kredensial mentah.",
            "bullet3": "Catatan insiden dan audit mengidentifikasi pelaku dan sumber yang aman bila tersedia tanpa mengekspos rahasia.",
            "bullet4": "Hanya pengguna konfigurasi yang berwenang yang boleh mengakses pengaturan darurat, detail insiden langsung, dan target pengiriman.",
            "bullet5": "Tinjau cadangan, diagnostik, MQTT, ESPHome, dan output otomatisasi sebelum membagikannya di luar rumah tangga.",
            "warning": "SOS / Paksaan adalah alat bantu keselamatan lokal, bukan layanan darurat yang dipantau. Pastikan bagaimana bantuan nyata akan dihubungi di lokasi Anda."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Buka Mode",
          "notificationHistory": "Buka Riwayat Notifikasi",
          "alarmHistory": "Buka Riwayat Alarm",
          "sensors": "Buka Sensor",
          "alarmReactions": "Buka Reaksi Alarm",
          "actionSchedules": "Buka Jadwal Aksi",
          "smartArm": "Buka Pemicu Siaga Cerdas",
          "vacationSchedules": "Buka Jadwal Liburan",
          "phoneDeparture": "Buka pengaturan Keberangkatan Ponsel",
          "alarmScheduler": "Buka Penjadwal Alarm",
          "tags": "Buka Tag"
        },
        "title": "Bantuan Resep",
        "snapshot": {
          "current": "Tampilan saat ini",
          "reactions": "Reaksi aktif",
          "alarmSchedules": "Jadwal alarm aktif",
          "smartArm": "Aturan Siaga Cerdas aktif",
          "actionSchedules": "Jadwal aksi aktif",
          "vacationSchedules": "Jadwal liburan aktif"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Kasus tepi",
            "bullet3": "Restart tidak memutar ulang callback waktu yang terlewat.",
            "bullet1": "Entitas yang dihapus atau tidak tersedia memblokir atau menggagalkan aksinya, bukan ditebak.",
            "bullet2": "Jadwal yang tumpang tindih dapat sama-sama berjalan kecuali batas mode atau waktunya mencegahnya.",
            "bullet5": "Callback ganda dilindungi bila memungkinkan, tetapi resep independen tetap independen.",
            "body": "Pemeriksaan saat berjalan sengaja konservatif saat konfigurasi atau status Home Assistant berubah tak terduga.",
            "bullet4": "Pengaman siaga global menolak setiap permintaan siaga kecuali status alarm saat ini adalah Tidak siaga."
          },
          "overview": {
            "title": "1. Fungsi Resep",
            "bullet3": "Reaksi Alarm menjalankan aksi saat status siklus hidup alarm terpilih terjadi.",
            "bullet1": "Penjadwal Alarm meminta aksi siagakan atau, secara opsional, matikan siaga pada waktu yang dikonfigurasi.",
            "bullet4": "Jadwal Aksi dan Jadwal Liburan menjalankan aksi Home Assistant terdaftar atau peristiwa kompatibilitas yang aman.",
            "bullet2": "Pemicu Siaga Cerdas meminta penyiagaan setelah aturan sensor atau kehadiran lolos pengamannya.",
            "body": "Resep menyediakan orkestrasi umum yang berfokus pada alarm tanpa memerlukan otomatisasi Home Assistant terpisah untuk setiap rutinitas."
          },
          "actionSchedules": {
            "title": "9. Jadwal Aksi",
            "bullet2": "Aksi akhir semalam dijalankan pada hari berikutnya.",
            "warning": "Uji menjalankan aksi yang dikonfigurasi terhadap target Home Assistant yang nyata.",
            "bullet3": "Hanya aksi akhir yang dikonfigurasi yang dijalankan; RUBISE tidak menyimpulkan cara membalik setiap panggilan layanan.",
            "bullet1": "Nama, status aktif, hari dalam minggu, waktu mulai dan akhir, serta batas mode alarm opsional mengendalikan kelayakan.",
            "body": "Jadwal Aksi menjalankan daftar aksi awal pada waktu tetap dan dapat menjalankan aksi akhir di akhir rentang waktu."
          },
          "troubleshooting": {
            "title": "17. Pemecahan masalah",
            "bullet5": "Aksi ganda: cari Resep dan otomatisasi Home Assistant yang tumpang tindih.",
            "bullet1": "Tidak ada eksekusi berikutnya: periksa status aktif, hari dalam minggu, waktu, dan status penjadwal.",
            "bullet4": "Waktu lokal salah: periksa zona waktu Home Assistant dan pengaturan tampilan jam panel.",
            "bullet3": "Aksi gagal: pastikan target masih ada dan data layanan atau peristiwa valid.",
            "bullet2": "Siaga diblokir: periksa status alarm saat ini, ketersediaan mode, kebijakan PIN, sensor, dan kondisi.",
            "body": "Bila resep tidak berjalan, telusuri status aktif tersimpan, jadwal atau pemicu, pengaman saat berjalan, penyelesaian target, dan hasil terakhir dalam urutan itu."
          },
          "scheduleConcepts": {
            "title": "4. Konsep jadwal",
            "bullet3": "Batas mode diperiksa pada saat eksekusi.",
            "bullet1": "Pengaturan aktif dan hari dalam minggu harus sama-sama mengizinkan eksekusi.",
            "warning": "Periksa zona waktu Home Assistant sebelum mengandalkan jadwal tanpa pengawasan.",
            "bullet4": "Eksekusi yang terlewat saat restart atau gangguan tidak diputar ulang secara otomatis.",
            "bullet2": "Rentang semalam dimulai pada hari yang dipilih dan berakhir pagi berikutnya.",
            "body": "Jadwal memakai waktu lokal Home Assistant. Waktu tersimpan tetap dalam format 24 jam meskipun panel menampilkan jam 12 jam."
          },
          "vacationSchedules": {
            "title": "10. Jadwal Liburan",
            "bullet3": "Aksi awal dan akhir tetap eksplisit, termasuk pada jendela semalam.",
            "warning": "Nonaktifkan atau hapus Aktif Manual setelah penimpaan sementara tidak lagi diperlukan.",
            "bullet2": "Hanya mode Liburan yang dapat diwajibkan bila rutinitas tidak boleh berjalan di mode alarm lain.",
            "bullet1": "Aktif Manual adalah penimpaan yang disengaja dan terpisah dari jendela jadwal yang dihitung.",
            "body": "Jadwal Liburan menyediakan jendela berulang mirip tanggal untuk rutinitas yang hanya boleh berjalan pada hari dan jam terpilih."
          },
          "examples": {
            "title": "13. Contoh praktis",
            "bullet1": "Siagakan keluar setiap malam hari kerja dengan entri Penjadwal Alarm.",
            "bullet2": "Minta Siagakan keluar setelah sensor keluar akhir yang stabil tertutup memakai Siaga Cerdas.",
            "bullet4": "Jalankan scene pencahayaan pada waktu tetap seperti matahari terbenam memakai Jadwal Aksi.",
            "bullet3": "Nyalakan lampu terpilih saat alarm menjadi Terpicu memakai Reaksi Alarm.",
            "bullet5": "Gunakan Jadwal Liburan untuk rutinitas tampak-berpenghuni selama mode Liburan aktif.",
            "body": "Mulai dengan satu rutinitas sempit, verifikasi, dan baru kemudian tambahkan lebih banyak kondisi atau penerima."
          },
          "statusResults": {
            "title": "12. Status dan hasil",
            "bullet1": "Nonaktif berarti aturan tersimpan tetap tersedia tetapi tidak dapat berjalan.",
            "bullet2": "Diblokir atau dilewati menjelaskan mengapa tidak ada aksi yang diminta yang diterapkan.",
            "bullet4": "Gunakan Riwayat Alarm dan Notifikasi untuk bukti siklus hidup dan pengiriman terkait.",
            "bullet3": "Hasil aksi berhasil berarti alur yang dikonfigurasi menerima permintaan; periksa status Home Assistant target untuk kondisi akhirnya.",
            "body": "Baris Resep menampilkan status aktif tersimpan dan fakta saat berjalan seperti eksekusi berikutnya, eksekusi terakhir, hasil terakhir, jeda tertunda, siap, diblokir, dilewati, atau nonaktif."
          },
          "safeTesting": {
            "title": "16. Alur pengujian aman",
            "bullet2": "Gunakan uji coba kering bila tersedia dan baca setiap penghalang.",
            "bullet1": "Biarkan resep nonaktif saat memeriksa bidang dan target.",
            "bullet4": "Verifikasi waktu semalam, zona waktu, batas mode, dan perilaku restart.",
            "bullet5": "Aktifkan resep akhir hanya setelah hasil dan riwayatnya dapat dipahami.",
            "bullet3": "Untuk uji aksi nyata, pilih target yang tidak berbahaya dan pantau status serta log Home Assistant.",
            "body": "Uji rutinitas baru dalam jendela terkendali dengan satu target yang dapat diamati sebelum mengaktifkan eksekusi tanpa pengawasan."
          },
          "actions": {
            "title": "3. Jenis aksi dan keselamatan",
            "bullet1": "Utamakan target terdaftar karena RUBISE dapat memvalidasi dan menjelaskannya dengan jelas.",
            "bullet2": "ID entitas manual untuk target yang tidak terdaftar dan harus cocok persis dengan Home Assistant.",
            "warning": "Uji aksi manual dapat menyalakan perangkat nyata, menjalankan skrip, atau memancarkan peristiwa nyata.",
            "bullet3": "Data peristiwa kustom harus berupa JSON yang valid dan tidak boleh berisi PIN, token, atau kredensial.",
            "body": "Aksi Resep dapat mengendalikan target Home Assistant terdaftar, memanggil layanan yang didukung, mengaktifkan scene atau skrip, atau memancarkan peristiwa kustom."
          },
          "phoneDeparture": {
            "title": "7. Penyiagaan Keberangkatan Ponsel",
            "bullet3": "Peta langsung hanya untuk diagnostik dan tidak pernah menentukan apakah alarm boleh disiagakan.",
            "bullet2": "Perutean notifikasi, kesegaran data, kesiapan zona Rumah, dan kondisi Jangan Siagakan harus lolos.",
            "warning": "Penyegaran lokasi Companion bersifat upaya terbaik. Data kehadiran yang usang atau tidak tersedia memblokir dengan aman.",
            "body": "Profil Keberangkatan Ponsel memakai status person atau device-tracker Home Assistant sebagai otoritas untuk transisi Di rumah dan Keluar.",
            "bullet1": "Profil dapat memantau, mengirim permintaan Siaga Cepat, atau meminta penyiagaan otomatis setelah masa tenggang.",
            "bullet4": "Keberangkatan Ponsel tidak pernah mematikan siaga dan tidak dapat mengubah alarm yang sudah siaga, tertunda, menyiagakan, terpicu, tidak diketahui, atau tidak tersedia."
          },
          "haAutomations": {
            "title": "2. Resep dan otomatisasi Home Assistant",
            "bullet1": "Gunakan Resep bila bidang yang terlihat menggambarkan seluruh rutinitas.",
            "warning": "Hindari menjalankan rutinitas yang sama di kedua sistem kecuali eksekusi ganda memang disengaja.",
            "body": "Resep adalah pintasan terpelihara untuk rutinitas alarm umum. Resep tidak menggantikan otomatisasi Home Assistant.",
            "bullet2": "Gunakan otomatisasi Home Assistant untuk percabangan kompleks, templat, ambang numerik, percobaan ulang, rantai aksi panjang, atau integrasi yang tidak diwakili di sini."
          },
          "tests": {
            "title": "11. Perilaku uji dan eksekusi manual",
            "body": "Uji tidak berarti hal yang sama di setiap area Resep.",
            "bullet2": "Pengujian Penjadwal Alarm mengikuti alur alarm normal dan dapat mengubah status alarm.",
            "bullet3": "Uji Reaksi Alarm, Jadwal Aksi, dan Jadwal Liburan menjalankan aksi nyata yang dikonfigurasi.",
            "bullet1": "Pengujian aturan Siaga Cerdas dan kesiapan atau simulasi Keberangkatan Ponsel adalah uji coba kering dan tidak menyiagakan.",
            "warning": "Sebelum menguji, identifikasi setiap target dan pastikan sirene, kunci, pintu, lampu, dan anggota rumah tangga sudah siap."
          },
          "limits": {
            "title": "18. Batasan dan panduan lanjutan",
            "bullet2": "Resep tidak memutar ulang jadwal yang terlewat setelah waktu henti.",
            "bullet4": "Pindahkan logika lanjutan ke otomatisasi Home Assistant dan pertahankan satu pemilik yang jelas untuk setiap rutinitas.",
            "body": "Resep mengutamakan rutinitas yang terlihat dan dapat diprediksi daripada bahasa otomatisasi serba guna.",
            "bullet1": "Resep tidak menyediakan templat sembarang, perulangan, grafik percabangan, atau percobaan ulang yang terjamin.",
            "bullet3": "Resep tidak menyimpulkan kepemilikan, membalik aksi, atau melewati otorisasi dan pemeriksaan keselamatan alarm."
          },
          "connections": {
            "title": "14. Hubungan dengan bagian lain RUBISE",
            "bullet1": "Label dan ketersediaan mode berasal dari Mode.",
            "bullet2": "Sumber Siaga Cerdas berasal dari Sensor terkelola dan status terkininya.",
            "bullet3": "Hasil dan permintaan Keberangkatan Ponsel memakai perangkat dan grup notifikasi yang dikonfigurasi.",
            "bullet4": "Riwayat Alarm menjelaskan transisi status; Riwayat Notifikasi menjelaskan percobaan pengiriman dan tanda terima.",
            "body": "Resep memakai ulang Mode, Sensor, Pengguna, Notifikasi, target aksi, riwayat, dan alur alarm kanonis yang ada."
          },
          "smartArm": {
            "bullet2": "Siaga Cerdas hanya untuk menyiagakan dan tidak pernah mematikan siaga.",
            "bullet1": "Templat adalah titik awal; tinjau setiap bidang yang dihasilkan.",
            "bullet3": "Jeda yang tertunda dibatalkan saat aturan tidak lagi memenuhi syarat.",
            "warning": "Gunakan sumber yang stabil dan disengaja, bukan sensor yang sering berkedip atau aktif tidak sengaja.",
            "bullet4": "Pengevaluasi uji adalah uji coba kering dan melaporkan apakah aturan akan meminta penyiagaan.",
            "body": "Siaga Cerdas mengamati sensor terkelola yang dikonfigurasi dan dapat meminta satu mode siaga setelah pemicu, jeda, jadwal, kebijakan PIN, kondisi, dan jeda ulangnya lolos.",
            "title": "6. Pemicu Siaga Cerdas"
          },
          "alarmReactions": {
            "bullet2": "Aksi dijalankan berurutan melalui pelaksana aksi bersama.",
            "bullet1": "Label menjelaskan rutinitas; chip status terpilih menentukan kapan dijalankan.",
            "warning": "Cegah perulangan bila aksi reaksi dapat menghasilkan peristiwa siklus hidup terpilih lainnya.",
            "bullet3": "Reaksi tidak langsung mengubah status alarm kecuali aksi yang dikonfigurasi secara eksplisit memanggil layanan alarm.",
            "body": "Reaksi Alarm menjalankan daftar aksinya saat alarm masuk ke salah satu status siklus hidup terpilih, termasuk siaga, tidak siaga, terpicu, tertunda, atau status SOS yang dikonfigurasi.",
            "title": "8. Reaksi Alarm"
          },
          "alarmScheduler": {
            "warning": "Menguji entri Penjadwal Alarm dapat menyiagakan atau mematikan siaga alarm yang nyata.",
            "bullet2": "Matikan siaga terjadwal sengaja bersifat ikut-serta karena mengurangi keamanan.",
            "bullet3": "Ketersediaan mode normal, pemeriksaan sensor, otorisasi, dan pengaman status saat ini tetap berlaku.",
            "bullet1": "Nama, status aktif, aksi, waktu, hari dalam minggu, kebijakan PIN, jeda ulang, dan aksi berhasil opsional menentukan setiap entri.",
            "body": "Penjadwal Alarm mengirim permintaan Siagakan di rumah, Keluar, Malam, Liburan, Bypass Kustom, atau Matikan siaga yang diizinkan secara eksplisit melalui alur alarm normal.",
            "title": "5. Penjadwal Alarm"
          },
          "tags": {
            "title": "19. Tag",
            "body": "Tag adalah stiker atau kode cetak yang mengaktifkan, menonaktifkan, atau menjalankan tindakan saat seseorang memindainya dengan ponsel atau panel alarm.",
            "bullet1": "Tag tidak pernah membuktikan siapa yang memindainya. Mengaktifkan dan menonaktifkan tetap memerlukan PIN, tag pribadi, atau ponsel milik orang itu sendiri.",
            "bullet2": "Untuk setiap tag, pilih apakah siapa saja dapat menjalankan tindakannya di panel alarm atau panel menanyakan dahulu siapa orangnya.",
            "bullet3": "Jika alarm menolak permintaan, tindakan lain pada tag juga tidak dijalankan.",
            "bullet4": "Jika tag hilang, ganti di sini. Stiker atau label lama berhenti berfungsi saat Anda menyimpan.",
            "warning": "Siapa pun yang melihat kode cetak dapat menyalinnya. Untuk kunci, pintu garasi, dan gerbang, biarkan panel menanyakan siapa orangnya."
          }
        },
        "snapshotTabs": {
          "action_schedules": "Jadwal Aksi",
          "vacation_schedules": "Jadwal Liburan",
          "alarm_scheduler": "Penjadwal Alarm",
          "reactions": "Reaksi Alarm",
          "smart_arm": "Pemicu Siaga Cerdas",
          "tags": "Tag"
        },
        "intro": "Pahami jadwal dan aksi RUBISE yang berfokus pada alarm, pilih alat yang tepat, dan uji perubahan tanpa kejutan.",
        "safetyNote": "Beberapa uji Resep menjalankan aksi nyata dan uji Penjadwal Alarm dapat mengubah status alarm. Baca bagian uji sebelum memakai Uji.",
        "openAria": "Buka bantuan Resep"
      },
      "devices": {
        "related": {
          "notificationDevices": "Buka Perangkat Notifikasi",
          "notifications": "Buka Notifikasi",
          "mqtt": "Buka Pengelola MQTT",
          "rfBridge": "Buka RF Bridge",
          "sensors": "Buka Sensor",
          "esphome": "Buka Pengelola ESPHome",
          "alarmActions": "Buka Aksi Alarm",
          "eventSources": "Buka Sumber Peristiwa",
          "recipes": "Buka Resep",
          "alarmSensors": "Buka Sensor Alarm",
          "sensorAlerts": "Buka Peringatan Sensor"
        },
        "title": "Bantuan perangkat",
        "snapshotTabs": {
          "inputs": "Sensor Alarm",
          "outputs": "Aksi Alarm",
          "events": "Sumber Peristiwa",
          "mobile": "Perangkat Notifikasi"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Kasus tepi",
            "bullet3": "Sumber ganda: dua pengikatan untuk satu sensor fisik dapat menghasilkan aktivitas berulang.",
            "bullet5": "Skema peristiwa kustom berubah: perbarui pemetaan bidang dan uji ulang sebelum mengaktifkan konsekuensi alarm.",
            "warning": "Menghapus entitas Home Assistant tidak otomatis menghapus setiap referensi RUBISE ke sensor terkelola atau target aksinya.",
            "bullet4": "Entitas dipulihkan: verifikasi kepemilikan sumber sebelum menghubungkan kembali agar cermin internal tidak keliru dianggap sumber eksternal.",
            "bullet2": "Perangkat dihapus: nonaktifkan atau hapus catatan RUBISE terkelolanya setelah memastikan tidak ada Resep, zona, atau aturan yang masih merujuknya.",
            "bullet1": "Entitas diganti nama: perbarui atau buat ulang pengikatan; ID entitas lama tidak otomatis menjadi yang baru di setiap catatan tersimpan.",
            "body": "Registri entitas dan integrasi fisik berubah seiring waktu. RUBISE mempertahankan konfigurasi tersimpan, jadi referensi usang memerlukan tinjauan yang disengaja."
          },
          "alarmSensors": {
            "title": "4. Sensor Alarm",
            "bullet1": "Buat sensor baru memberi entitas ID sensor terkelola dan nama tampilan baru.",
            "bullet3": "Pilih jenis sensor dari perilaku fisiknya, bukan hanya dari nama entitas.",
            "bullet5": "Setelah menghubungkan, verifikasi status aktif, pengikatan, dan kepemilikan sumber di Sensor.",
            "bullet4": "Gunakan hanya-peringatan saat aktivitas harus mendukung Peringatan Sensor tanpa memicu alarm yang siaga.",
            "example": "Untuk binary_sensor.front_door, buat sensor Pintu, tetapkan ke Pintu masuk, dan uji transisi tertutup ke terbuka saat tidak siaga.",
            "bullet2": "Tautkan ke sensor yang ada menempelkan entitas ke catatan terkelola yang sudah mewakili sumber fisik yang sama.",
            "warning": "Jangan menghubungkan kontak fisik yang sama melalui beberapa sumber aktif kecuali peristiwa ganda memang ditangani secara sengaja.",
            "body": "Menghubungkan binary_sensor eksternal membuat atau menautkan sensor RUBISE terkelola dengan pengikatan ha_entity_state. Pengikatan mengubah perubahan status Home Assistant menjadi aktivitas ternormalisasi untuk zona, mode, riwayat, dan Peringatan Sensor."
          },
          "alarmActions": {
            "title": "5. Aksi Alarm",
            "bullet1": "Lampu dan sakelar umumnya mendukung nyalakan, matikan, dan alihkan.",
            "bullet4": "Aksi buka kunci dan sirene ditandai berisiko dan dapat memerlukan konfirmasi.",
            "bullet3": "Sirene dapat menyediakan nada, durasi, dan volume; mengaktifkannya adalah uji nyata berdampak tinggi.",
            "example": "Daftarkan lampu lorong, lalu gunakan Reaksi Alarm di Resep untuk menyalakannya hanya saat Terpicu terjadi.",
            "warning": "Aksi Uji dapat memanggil layanan Home Assistant yang nyata. Peringatkan penghuni dan pilih status yang tidak berbahaya sebelum menguji.",
            "bullet5": "Layanan manual sebagai cadangan bersifat lanjutan, mungkin tidak dapat diuji, dan harus memakai domain, layanan, dan ID entitas yang persis.",
            "bullet2": "Skrip dijalankan, scene diaktifkan, tombol ditekan, kunci dikunci atau dibuka, dan penutup dibuka, ditutup, atau dihentikan bila didukung.",
            "body": "Aksi Alarm mendaftarkan target yang dapat dikendalikan Resep setelah peristiwa alarm atau jadwal. Deteksi kemampuan membatasi setiap target pada aksi yang didukung domain dan flag fitur Home Assistant-nya."
          },
          "eventSources": {
            "title": "6. Sumber Peristiwa",
            "example": "Petakan event.doorbell ke sensor Bel Pintu terkelola dan terima hanya jenis peristiwa tekan.",
            "bullet1": "Tautkan setiap sumber ke sensor terkelola yang ada atau buat sensor target dengan nama yang jelas.",
            "bullet4": "Pemetaan tidak aktif dapat membuat peristiwa tidak aktif ternormalisasi terpisah bila sumber menyediakannya.",
            "bullet3": "Untuk peristiwa bus, ID sensor yang dipetakan wajib ada; target yang hilang atau tidak dikenal dibuang dengan aman.",
            "bullet2": "Untuk entitas peristiwa, pilih jenis peristiwa yang diterima bila hanya sebagian penekanan atau gestur yang harus dihitung.",
            "warning": "Tata letak payload peristiwa dimiliki integrasi sumber dan dapat berubah. Uji setelah memperbarui integrasi itu.",
            "body2": "Sumber peristiwa eksternal manual mendengarkan satu nama peristiwa bus Home Assistant yang persis dan memetakan bidang payload terpilih ke ID sensor, nama, jenis, status, dan stempel waktu.",
            "body": "Entitas peristiwa Home Assistant mewakili kejadian sekali-jadi seperti tombol ditekan atau peristiwa bel pintu. RUBISE mendeteksi perubahan stempel waktunya dan dapat menyaring atribut event_type secara opsional sebelum membuat aktivitas sensor ternormalisasi."
          },
          "troubleshooting": {
            "title": "15. Pemecahan masalah",
            "bullet3": "Input tidak aktif: pastikan entitas berubah status dan sensor terkelola serta pengikatannya aktif.",
            "bullet2": "Grup sumber salah: periksa asal dan pengikatan sensor terkelola di Sensor atau pengelola sumbernya.",
            "bullet5": "Peristiwa diabaikan: pastikan nama peristiwa yang persis, filter jenis peristiwa, pemetaan ID sensor, dan bidang payload.",
            "bullet4": "Aksi tidak tersedia: periksa registri kemampuan, flag fitur, ketersediaan entitas, dan layanan yang persis.",
            "body": "Ikuti rantainya dari integrasi pemilik ke status Home Assistant, penemuan RUBISE, pengikatan tersimpan, kebijakan, dan aksi akhir.",
            "bullet1": "Entitas hilang: segarkan, pastikan ada di Home Assistant, dan periksa domainnya didukung oleh tampilan penemuan yang relevan.",
            "bullet6": "Notifikasi hilang: uji perangkat akhir di Notifikasi dan periksa Riwayat Notifikasi untuk Diterima, Gagal, atau Dilewati.",
            "bullet7": "Tampilan usang: periksa status sinkronisasi dan selesaikan perubahan atau konflik yang belum disimpan yang terlihat."
          },
          "overview": {
            "title": "1. Fungsi Perangkat",
            "bullet2": "Aksi Alarm mendaftarkan entitas Home Assistant yang dapat dikendalikan untuk Resep.",
            "bullet1": "Sensor Alarm menghubungkan input aktivitas ke alur sensor terkelola.",
            "bullet3": "Sumber Peristiwa menerjemahkan peristiwa Home Assistant sekali-jadi menjadi aktivitas sensor terkelola.",
            "bullet4": "Perangkat Notifikasi mendaftarkan layanan notify ponsel, layanan notify manual, atau target peristiwa Home Assistant kustom.",
            "example": "Kontak pintu dapat ditemukan di sini, dihubungkan sebagai Sensor Alarm, ditetapkan ke zona, lalu dievaluasi oleh mode siaga yang aktif.",
            "body": "Perangkat menemukan entitas kompatibel yang sudah ada di Home Assistant dan membantu menghubungkannya ke RUBISE. Fitur ini tidak menggantikan integrasi yang memiliki perangkat fisiknya.",
            "body2": "Setelah orientasi, kelola catatan sensor alarm di Sensor, aksi di Resep, perutean notifikasi di Notifikasi, dan perangkat keras khusus sumber di Pengelola MQTT, RF Bridge, atau Pengelola ESPHome."
          },
          "notificationDevices": {
            "title": "7. Perangkat Notifikasi",
            "bullet3": "Target entitas notify memanggil entitas notify.* yang ditemukan melalui jalur aksi notify yang didukung. Berguna untuk integrasi yang menyediakan entitas, bukan layanan individual.",
            "bullet5": "Output Peristiwa memicu peristiwa Home Assistant yang dikonfigurasi dengan amplop berversi dan terbatas untuk otomatisasi dan jembatan eksternal; ini bukan perangkat push.",
            "warning": "Home Assistant menerima panggilan layanan notify bukan bukti ponsel menampilkan atau seseorang membaca pesan. Untuk jenis target lain, penerimaan juga hanya mengonfirmasi bahwa Home Assistant menerima permintaan layanan, aksi, atau peristiwa.",
            "bullet1": "Target Mobile App memakai layanan notify.mobile_app_* dan dapat mendukung aksi, perilaku pengiriman platform, dan peristiwa tanda terima Companion.",
            "bullet4": "Target layanan notify lama menjaga kompatibilitas dengan layanan notify terpasang yang tidak dapat diwakili sebagai entitas notify.",
            "bullet2": "Target push browser HTML5 memakai layanan notify HTML5 Home Assistant. Status browser dan izin memengaruhi pengiriman; tanda terima khusus Companion dan aksi ponsel tidak tersedia.",
            "example": "Temukan ponsel Companion, target browser HTML5, atau entitas notify di sini; konfigurasikan dan uji tujuan, lalu buka Notifikasi hanya bila Anda memerlukan grup, rute peristiwa, templat, atau Riwayat.",
            "body": "Perangkat Notifikasi mendaftarkan target pengiriman memakai satu model RUBISE bersama. Target yang didukung mencakup layanan Mobile App Companion App, push browser HTML5, entitas notify, layanan notify lama, dan Output Peristiwa Home Assistant. Pendaftaran tidak otomatis menambahkan target ke setiap aturan notifikasi.",
            "bullet8": "Gunakan alur Uji target dan periksa transpor, kebijakan efektif, dan hasil tanda terima sebelum mengandalkan perutean alarm, SOS, atau Peringatan Sensor.",
            "bullet7": "Konfigurasikan setiap target di sini: pengaktifan, bahasa, perilaku default dan tingkat keparahan, penimpaan volume, tanda terima, eskalasi, dan diagnostik platform semuanya memakai konfigurasi Notifikasi kanonis.",
            "bullet6": "Penemuan otomatis mencatat metadata kepemilikan Home Assistant dan menghindari penggabungan diam-diam target yang kebetulan bernama mirip.",
            "body2": "Setiap target mendeklarasikan kemampuannya. RUBISE menjaga perutean, bahasa, templat, grup, dan Riwayat tetap konsisten sambil hanya mengaktifkan fitur yang dapat didukung transpor terpilih dengan aman.",
            "bullet12": "Grup, perutean peristiwa, templat, kepemilikan kebijakan eskalasi, dan riwayat pengiriman tetap di Notifikasi. Halaman ini mengedit catatan target tanpa menggandakan penyimpanan tersebut.",
            "bullet10": "Target browser HTML5 mencakup panduan perbaikan, pemeriksaan ulang, muat ulang integrasi, uji, dan penggantian eksplisit. Layanan yang menerima bukan bukti browser menampilkan notifikasi.",
            "bullet9": "Untuk perangkat Companion pribadi, tetapkan satu pengguna RUBISE dan tinjau persetujuan aman, cadangan PIN, kebijakan tindakan terlindungi default, penimpaan per aksi, dan kesiapan. Perangkat bersama atau khusus notifikasi tidak dapat menyamar sebagai pengguna.",
            "bullet11": "Hapus dari RUBISE dapat dibatalkan dan menekan penemuan ulang. Pulihkan mengembalikan target dalam keadaan nonaktif; aktifkan dengan sengaja setelah meninjau rute yang dipulihkan. Penghapusan permanen mempertahankan aturan penekanan siklus hidup yang didokumentasikan RUBISE."
          },
          "examples": {
            "title": "12. Contoh pengaturan umum",
            "bullet4": "Lampu alarm: daftarkan lampu dan tambahkan reaksi Terpicu di Resep.",
            "bullet1": "Kontak pintu: hubungkan binary_sensor.entry_door, pilih Pintu, tetapkan Pintu masuk, dan atur jeda masuk.",
            "bullet5": "Peristiwa bel pintu: petakan entitas peristiwa ke sumber terkelola dan pakai alur kerja khusus notifikasi.",
            "body": "Mulai dari satu input dan satu output tidak berbahaya, verifikasi seluruh jalurnya, lalu tambahkan perangkat lain.",
            "bullet2": "Gerak: hubungkan sensor biner gerak, tetapkan Dalam ruangan, dan aktifkan zona itu hanya di mode yang sesuai.",
            "example": "Uji sumber di Home Assistant, hubungkan di Perangkat, verifikasi di Sensor, tetapkan kebijakannya, dan terakhir jalankan uji ujung-ke-ujung yang terkendali.",
            "bullet3": "Peringatan kebocoran: hubungkan sensor biner kelembapan dan pakai Peringatan Sensor atau perilaku hanya-peringatan bila tidak boleh memicu alarm pencurian."
          },
          "discovery": {
            "title": "2. Penemuan dan kepemilikan",
            "bullet1": "Sensor milik MQTT dikelola di Pengelola MQTT.",
            "bullet2": "Sensor RF Bridge terintegrasi atau eksternal dikelola di RF Bridge.",
            "bullet3": "Pengikatan entitas Home Assistant dan catatan terkelola kustom dikelola di Sensor.",
            "bullet4": "Cermin buatan RUBISE dikelompokkan terpisah agar tidak dihubungkan untuk kedua kalinya.",
            "bullet5": "Penemuan tidak mengambil kepemilikan dari integrasi Home Assistant yang membuat entitas.",
            "warning": "Jangan mengikat cermin RUBISE kembali ke RUBISE. Gunakan aksi pengelolaan sumber yang ditampilkan di samping baris.",
            "example": "Sensor biner RF Bridge terintegrasi hanya bersifat informasi di Perangkat karena sensor terkelola yang dipasangkan sudah ada di RF Bridge dan Sensor.",
            "body": "Segarkan membaca status Home Assistant langsung dan metadata registri. RUBISE mengklasifikasikan sumber terkelola dari data asal dan pengikatan yang tersimpan sebelum memakai metadata entitas yang kurang pasti."
          },
          "safeTesting": {
            "title": "14. Daftar periksa pengujian aman",
            "bullet1": "Verifikasi dulu status atau peristiwa entitas sumber di Home Assistant.",
            "bullet4": "Untuk notifikasi, kirim ke satu perangkat uji sebelum menguji grup.",
            "bullet2": "Hubungkan satu perangkat dan pastikan catatan terkelola dan kepemilikan sumbernya.",
            "bullet6": "Tinjau Riwayat Alarm, Riwayat Notifikasi, dan diagnostik sumber setelahnya.",
            "bullet3": "Untuk aksi, pilih status target yang tidak berbahaya dan hindari buka kunci, sirene, atau skrip yang merusak.",
            "body": "Uji saat alarm tidak siaga, orang-orang sudah diberi tahu, dan metode matikan siaga yang dikenal tersedia.",
            "warning": "Dialog Bantuan Perangkat bersifat hanya-baca, tetapi kontrol Uji di tempat lain dapat melakukan panggilan layanan nyata.",
            "bullet5": "Untuk input alarm, siagakan mode yang terkendali, jalankan jeda yang dimaksud, dan matikan siaga sebelum eskalasi."
          },
          "compatibility": {
            "title": "3. Entitas Home Assistant yang kompatibel",
            "bullet2": "Sumber Peristiwa memakai entitas event.*; sumber peristiwa eksternal juga dapat mendengarkan peristiwa bus Home Assistant bernama tertentu.",
            "bullet1": "Kelas perangkat Home Assistant mengubah makna dan tampilan, tetapi tidak membuktikan bahwa sensor aman dipakai untuk alarm.",
            "bullet3": "Entitas tidak tersedia dan tidak dikenal tetap terlihat untuk diagnosis tetapi tidak boleh diandalkan sampai integrasi pemiliknya sehat.",
            "example": "Sensor suhu numerik bukan input alarm secara langsung. Buat helper Threshold atau sensor biner templat di Home Assistant, lalu hubungkan sensor biner itu.",
            "body2": "Penemuan aksi otomatis mendaftar entitas light, switch, button, select, number, script, scene, dan siren. Registri kemampuan juga dapat memodelkan target lock, cover, fan, input_boolean, dan media_player bila didaftarkan lewat alur yang didukung atau manual.",
            "body": "Penemuan input alarm menerima entitas binary_sensor. Kelas perangkat yang dikenali: pintu, bukaan, gerak, jendela, pintu garasi, keberadaan, asap, kelembapan, getaran, gas, karbon monoksida, sabotase, kunci, suara, masalah, keselamatan, dan baterai, sedangkan sensor biner lain tetap tersedia untuk ditinjau manual secara sengaja."
          },
          "statesTesting": {
            "title": "11. Status, ketersediaan, dan pengujian",
            "bullet2": "Pastikan entitas peristiwa diperbarui untuk setiap penekanan atau gestur yang dimaksud.",
            "bullet4": "Pastikan layanan notifikasi aktif dan uji setiap perangkat akhir yang diselesaikan.",
            "bullet5": "Ulangi pengujian setelah entitas diganti nama, integrasi dimuat ulang, firmware diperbarui, atau registri berubah.",
            "bullet1": "Pastikan sensor biner berpindah antara mati dan hidup di Alat Pengembang Home Assistant sebelum menghubungkannya.",
            "bullet3": "Pastikan target aksi menampilkan aksi yang didukung seperti yang diharapkan dan periksa peringatan sebelum menguji.",
            "example": "Pintu yang ditampilkan tidak tersedia harus diperbaiki di integrasi pemiliknya sebelum menguji mode alarm.",
            "body": "Status entitas Home Assistant adalah data operasional langsung. RUBISE tidak membuat entitas yang tidak tersedia menjadi andal hanya karena didaftarkan."
          },
          "limits": {
            "title": "16. Batasan dan panduan lanjutan Home Assistant",
            "bullet1": "Hanya entitas binary_sensor yang menjadi input alarm langsung dalam alur Perangkat ini.",
            "bullet3": "Peristiwa kustom dan layanan manual sebagai cadangan memerlukan pengetahuan lanjutan tentang Home Assistant.",
            "bullet4": "Gunakan helper Threshold atau Template Home Assistant untuk menormalkan data yang tidak didukung sebelum sampai ke RUBISE.",
            "bullet5": "Gunakan Pengelola MQTT, RF Bridge, atau Pengelola ESPHome untuk konfigurasi dan diagnostik khusus sumber.",
            "bullet2": "Penemuan berbasis domain dan tidak menjamin bahwa perangkat fisik cocok untuk keperluan keamanan.",
            "bullet6": "RUBISE tidak memperbaiki jangkauan radio, pengiriman push ponsel, firmware perangkat, atau integrasi Home Assistant yang tidak tersedia.",
            "example": "Simpan transformasi kompleks di helper atau otomatisasi Home Assistant, lalu tampilkan kontrak sensor biner, peristiwa, atau layanan yang kecil dan stabil ke RUBISE.",
            "body": "Perangkat sengaja menyediakan orientasi yang aman, bukan editor entitas universal atau pembuat otomatisasi. Home Assistant tetap bertanggung jawab atas integrasi, helper, templat, perubahan registri entitas, dan ketersediaan layanan."
          },
          "unsupportedData": {
            "title": "10. Membuat data yang tidak didukung menjadi kompatibel",
            "bullet3": "Tetapkan kelas perangkat sensor biner yang sesuai agar Home Assistant menampilkan on dan off secara bermakna.",
            "bullet1": "Gunakan helper Threshold saat sensor numerik harus menjadi aktif di atas atau di bawah batas.",
            "bullet2": "Gunakan sensor biner Template untuk kondisi yang melibatkan beberapa entitas atau status tidak standar.",
            "bullet4": "Gunakan delay_on atau delay_off di sensor biner template saat derau sumber memerlukan stabilisasi yang disengaja.",
            "warning": "RUBISE memakai status sensor biner yang diterimanya. Ambang atau template yang buruk dapat menyebabkan alarm palsu atau menyembunyikan kondisi nyata.",
            "body": "Input alarm RUBISE adalah sumber aktivitas biner. Ubah data numerik, teks, atau gabungan menjadi sensor biner Home Assistant yang bermakna sebelum menghubungkannya.",
            "example": "Pola YAML Home Assistant saat ini: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Pilih helper Threshold bila satu ambang numerik sudah cukup."
          },
          "customEvents": {
            "title": "9. Output Peristiwa dan otomatisasi kompatibilitas",
            "bullet1": "Gunakan nama peristiwa huruf kecil yang stabil dan sesuai aturan validasi proyek, serta dokumentasikan pendengar yang memilikinya.",
            "bullet3": "Output minimal menghilangkan detail opsional untuk integrasi yang hanya memerlukan konteks perutean dan hasil; output standar menyediakan bidang pemecahan masalah aman yang normal.",
            "bullet4": "Konsumen peristiwa harus memvalidasi versi skema dan bidang sebelum bertindak, dan mengabaikan bidang yang tidak mereka pahami.",
            "example": "Buat target Output Peristiwa, dengarkan peristiwanya di otomatisasi Home Assistant, validasi versi amplop, dan teruskan hanya bidang yang diperlukan tujuan.",
            "warning": "Jangan meneruskan amplop peristiwa lengkap ke sistem yang tidak tepercaya. Bahkan konteks notifikasi yang disamarkan dapat mengungkap informasi rumah tangga, alarm, insiden, atau penerima.",
            "bullet2": "Amplop kanonis berversi dan terbatas. Amplop ini mengidentifikasi peristiwa, kategori, snapshot target, konten yang dirender, kebijakan, konteks aman, dan stempel waktu tanpa mengekspos rahasia aksi yang dapat dieksekusi.",
            "body": "Output Peristiwa memungkinkan RUBISE memancarkan peristiwa bus Home Assistant untuk otomatisasi atau jembatan kompatibilitas. Memakai model perutean notifikasi yang sama tetapi tidak memanggil ponsel, browser, atau layanan notify.",
            "bullet5": "Jaga konsumen tetap idempoten karena restart, percobaan ulang, atau peristiwa hulu ganda dapat memengaruhi alur kerja eksternal.",
            "body2": "Pilih mode langsung untuk nama peristiwa yang dikonfigurasi atau mode bersama untuk peristiwa output RUBISE umum. Preset standar dan minimal mengatur seberapa banyak konteks aman yang disertakan."
          },
          "manualFallbacks": {
            "bullet1": "Tambah sensor alarm manual menerima ID entitas binary_sensor yang persis.",
            "bullet4": "Sumber peristiwa manual memerlukan nama peristiwa yang persis dan pemetaan bidang yang eksplisit.",
            "bullet2": "Target aksi manual memerlukan jalur entitas atau layanan yang persis dan harus diuji dengan hati-hati.",
            "bullet3": "Layanan notify manual menghilangkan awalan notify. bila itulah cara formulir menjelaskan ID layanan.",
            "warning": "Jangan pernah menempelkan token akses, kata sandi, PIN, nilai tag, rahasia webhook, atau kredensial broker ke nama atau data peristiwa.",
            "bullet5": "Entri manual tetap bergantung pada integrasi Home Assistant pemiliknya dan dapat menjadi tidak tersedia jika entitas atau layanan itu diganti namanya.",
            "example": "Jika layanan notify yang didukung terpasang tetapi tidak ditemukan, tambahkan layanan notify persisnya dan kirim uji berisiko rendah di Notifikasi.",
            "body": "Penambahan manual ada untuk entitas atau layanan yang tidak dapat diklasifikasikan penemuan aman. Penambahan ini memerlukan pengenal yang persis dan tidak melewati validasi normal.",
            "title": "8. Penambahan manual dan cadangan"
          }
        },
        "openAria": "Buka bantuan Perangkat",
        "snapshot": {
          "notifications": "Target notifikasi",
          "inputs": "Sensor biner yang ditemukan",
          "events": "Entitas peristiwa yang ditemukan",
          "outputs": "Entitas tindakan yang ditemukan",
          "current": "Tampilan Perangkat saat ini"
        },
        "intro": "Pelajari bagaimana RUBISE menemukan entitas Home Assistant dan menghubungkan sensor alarm, target tindakan, sumber peristiwa, dan tujuan notifikasi.",
        "safetyNote": "Perangkat adalah pusat orientasi. Menghubungkan entitas mengubah konfigurasi RUBISE, tetapi panduan hanya-baca ini tidak pernah menyimpan, menguji, atau mengendalikan perangkat."
      },
      "sensors": {
        "related": {
          "sensorAlerts": "Buka Peringatan Sensor",
          "modes": "Buka Mode",
          "history": "Buka Riwayat Alarm",
          "rfBridge": "Buka RF Bridge",
          "sos": "Buka SOS / Paksaan",
          "zones": "Buka Zona",
          "mqttDiagnostics": "Buka diagnostik MQTT",
          "recipes": "Buka Pemicu Siaga Cerdas",
          "mqtt": "Buka pengaturan sensor MQTT",
          "devices": "Buka sensor alarm Perangkat"
        },
        "title": "Bantuan sensor",
        "sections": {
          "bestPractices": {
            "title": "Praktik terbaik",
            "body": "Utamakan identitas yang eksplisit, satu sumber kebenaran, dan default yang konservatif.",
            "bullet2": "Hindari memasukkan kembali cermin kompatibilitas ke alur asalnya.",
            "bullet4": "Jauhkan sumber yang tidak dikenal atau tidak tersedia dari mode terlindungi sampai diverifikasi.",
            "bullet5": "Dokumentasikan ketergantungan zona, mode, peringatan, SOS, dan resep sebelum menghapus sensor.",
            "bullet1": "Gunakan ID yang stabil dan nama deskriptif yang mengidentifikasi lokasi fisik dan tujuan.",
            "bullet3": "Tolak input alarm yang dipertahankan dan validasi sumber MQTT atau peristiwa di jaringan tepercaya."
          },
          "troubleshooting": {
            "title": "Pemecahan masalah",
            "bullet2": "Baris muncul tetapi tidak ada alarm: periksa status aktif, penempatan hanya-peringatan, zona, mode saat ini, pemetaan peristiwa, dan status alarm.",
            "body": "Telusuri kegagalan dari transpor sumber ke identitas, pemetaan, kebijakan, dan hasil alarm akhir.",
            "bullet6": "Duplikat tak terduga: periksa beberapa pengikatan, penerusan peristiwa kompatibilitas, dan entitas cermin.",
            "bullet5": "Ketidakcocokan RF: tinjau protokol/kode terpasang dan tabrakan kompatibilitas terintegrasi versus eksternal.",
            "bullet4": "Entitas HA diabaikan: pastikan entitas masih ada, tersedia, dan memasuki status aktif yang dikonfigurasi.",
            "bullet3": "MQTT diabaikan: periksa kesiapan langganan, flag retain, pemetaan teks persis, jalur JSON, ID sensor bersama, dan alasan diagnostik.",
            "bullet1": "Tidak ada baris muncul: pastikan pengelola sumber aktif, berlangganan atau mendengarkan, dan memakai topik, entitas, kode, atau jenis peristiwa yang diharapkan."
          },
          "sources": {
            "title": "Kepemilikan sumber",
            "bullet3": "Entitas HA: Home Assistant memiliki entitas sumber; RUBISE mengamati statusnya melalui pengikatan.",
            "bullet4": "Kustom: RUBISE atau integrasi eksternal memiliki pengiriman peristiwa untuk identitas yang dibuat manual.",
            "bullet5": "Tidak terkelola: aktivitas ada tanpa catatan terkelola kanonis dan tidak otomatis dipercaya.",
            "bullet1": "RF Bridge Terintegrasi: RF Bridge memiliki pemasangan dan metadata radio; Pengelola Sensor mencerminkan identitas terkelola.",
            "bullet6": "Normalisasi peristiwa eksternal: pemetaan menerjemahkan peristiwa Home Assistant yang dipilih menjadi peristiwa sensor terkelola.",
            "bullet2": "MQTT: Pengelola MQTT memiliki langganan dan transpor payload; pengikatan Sensor memetakan payload ke peristiwa ternormalisasi.",
            "body": "Label sumber memberi tahu subsistem mana yang memiliki penemuan dan transpor. Pengelola Sensor memiliki identitas bersama dan kebijakan alarm."
          },
          "ha": {
            "title": "Sensor entitas Home Assistant",
            "bullet3": "Pilih status aktif yang sesuai dengan domain dan kelas perangkat entitas yang sebenarnya.",
            "bullet1": "Gunakan Perangkat -> Sensor Alarm untuk menemukan dan menghubungkan entitas binary_sensor yang didukung.",
            "bullet4": "Jangan ikat kembali cermin kompatibilitas buatan RUBISE ke alur sensor yang sama.",
            "body": "Pengikatan entitas Home Assistant mengamati entitas yang ada dan menerjemahkan status aktif yang dikonfigurasi menjadi peristiwa RUBISE.",
            "bullet2": "Entitas sumber tetap dimiliki Home Assistant; menghapusnya di sana membuat pengikatan RUBISE tidak tersedia sampai diperbaiki atau dihapus."
          },
          "zonesModes": {
            "title": "Zona dan mode siaga",
            "bullet2": "Memindahkan sensor mengubah aturan mode tingkat zona mana yang berlaku untuknya.",
            "bullet3": "Pengecualian sensor khusus mode dapat menimpa perilaku zona yang lebih luas.",
            "bullet1": "Sensor baru dapat dimulai di Belum ditetapkan sampai Anda menempatkannya dengan sengaja.",
            "body": "Zona mengelompokkan sensor menurut area atau tujuan. Mode siaga menentukan zona dan pengecualian sensor mana yang dilindungi.",
            "bullet4": "Tinjau kebijakan jeda masuk dan pemicu instan setelah mengubah zona sensor pintu, perimeter, atau dalam ruangan."
          },
          "edgeCases": {
            "title": "Kasus tepi penting",
            "bullet2": "Entitas Home Assistant yang tidak tersedia tidak dapat memberikan transisi baru.",
            "bullet3": "Pesan MQTT yang dipertahankan dapat diterima tetapi sengaja ditolak.",
            "bullet1": "Sensor yang dinonaktifkan mungkin masih memiliki riwayat lama tetapi tidak ikut serta secara normal.",
            "bullet5": "Menghapus dan membuat ulang ID mewakili instans sensor baru meskipun ID yang terlihat dipakai ulang.",
            "body": "Sumber dapat sehat sementara pengikatan atau kebijakannya mencegah hasil alarm, dan sebaliknya juga dapat terjadi.",
            "bullet4": "Dua pengikatan untuk satu identitas dapat menghasilkan aktivitas ganda kecuali sumber menyediakan ID peristiwa stabil atau perilaku jeda ulang."
          },
          "security": {
            "title": "Keamanan dan privasi",
            "bullet1": "Gunakan MQTT terautentikasi, akses jaringan terbatas, topik persis, dan pesan keamanan yang tidak dipertahankan.",
            "bullet4": "Gunakan hak akses minimum untuk integrasi eksternal dan nonaktifkan sumber yang disusupi sebelum menyelidikinya.",
            "bullet2": "Lindungi pengeditan sensor, penghapusan, pemetaan peristiwa eksternal, dan pengaturan sumber dengan kebijakan Kunci Konfigurasi yang ada.",
            "bullet3": "Diagnostik normal tidak boleh menampilkan payload mentah, kredensial, PIN, tag, rahasia webhook, atau koordinat.",
            "body": "Input sensor dapat memulai tindakan keamanan, jadi transpor dan akses konfigurasi harus diperlakukan sebagai permukaan kendali tepercaya.",
            "warning": "Transpor tepercaya tidak membuat setiap ID sensor yang masuk dapat dipercaya. Identitas dan kebijakan tetap harus dikonfigurasi dengan sengaja."
          },
          "useCases": {
            "title": "Pola pengaturan umum",
            "bullet2": "PIR dalam ruangan: pemetaan gerak aktif/tidak aktif dengan pengelompokan aktivitas agar riwayat mudah dibaca.",
            "body": "Pilih satu jalur kepemilikan yang jelas untuk setiap sumber fisik.",
            "bullet5": "Integrasi peristiwa pihak ketiga: pemetaan peristiwa eksternal ke ID terkelola yang stabil.",
            "bullet4": "Perangkat MQTT yang ada: pengikatan topik persis per sensor dengan pesan yang dipertahankan dinonaktifkan.",
            "bullet1": "Kontak pintu: pemetaan buka/tutup berstatus, zona pintu masuk atau perimeter, jeda masuk opsional.",
            "bullet3": "Sensor asap atau air: pemetaan terdeteksi/normal yang eksplisit, peringatan berfokus keselamatan, dan keikutsertaan alarm yang dipilih dengan cermat."
          },
          "custom": {
            "title": "Sensor terkelola kustom",
            "bullet3": "Integrasi eksternal tetap bertanggung jawab atas pengiriman yang andal dan deduplikasi.",
            "bullet1": "Sensor kustom tanpa pengikatan tidak aktif sampai injeksi atau integrasi mengirim aktivitas.",
            "warning": "Injeksi manual adalah uji operasional dan dapat memicu alarm jika kebijakan saat ini mengizinkannya.",
            "bullet2": "Pertahankan ID sensor yang sama selama masa pakai satu sumber fisik agar zona, riwayat, dan aturan tetap koheren.",
            "body": "Sensor kustom adalah identitas terkelola yang stabil untuk pengujian manual atau integrasi eksternal yang tidak memakai pengelola sumber bawaan."
          },
          "overview": {
            "title": "Apa yang dilakukan Pengelola Sensor",
            "bullet3": "Riwayat aktivitas saja tidak otomatis membuat sumber yang tidak dikenal menjadi tepercaya atau mampu memicu alarm.",
            "bullet2": "RF Bridge, MQTT, entitas Home Assistant, integrasi kustom, dan peristiwa eksternal semuanya masuk ke satu alur sensor ternormalisasi.",
            "bullet1": "Sensor terkelola memiliki ID sensor yang stabil, nama tampilan, jenis, status aktif, metadata sumber, pengikatan, dan konteks kebijakan.",
            "body": "Pengelola Sensor adalah registri kanonis untuk identitas sensor dan kebijakan alarm. Bagian sumber adalah tampilan atas catatan terkelola yang sama, bukan basis data sensor terpisah."
          },
          "controls": {
            "title": "Apa yang diubah kontrol",
            "warning": "Injeksi aktivitas memakai alur sensor yang nyata. Gunakan hanya untuk uji yang disengaja.",
            "bullet2": "Atur ulang statistik menghapus penghitung turunan, bukan sensor terkelola atau konfigurasinya.",
            "bullet4": "Hapus sadar sumber dan menghapus catatan terkelola beserta referensi yang dimiliki setelah konfirmasi.",
            "body": "Edit mengubah bidang identitas dan kebijakan. Kontrol pengikatan mengubah cara sumber mencapai identitas itu.",
            "bullet3": "Hapus riwayat menghapus aktivitas tercatat sesuai pengaman pemeliharaan, bukan definisi sensor.",
            "bullet1": "Aktifkan atau nonaktifkan mengatur apakah sensor ikut pemrosesan normal; tidak menghapus riwayat."
          },
          "mqtt": {
            "title": "Sensor dan pengikatan MQTT",
            "bullet4": "Pesan keamanan yang dipertahankan ditolak secara default untuk mencegah pemutaran ulang setelah restart.",
            "bullet3": "Topik bersama dapat memerlukan ID sensor yang cocok agar satu pesan hanya mencapai pengikatan yang dituju.",
            "warning": "Jangan pernah menerbitkan perintah, kredensial, pindaian tag, atau peristiwa sensor alarm aktif dengan flag retain MQTT.",
            "bullet1": "Pengikatan per sensor berlangganan ke satu topik persis yang tidak dicadangkan dan memetakan nilai teks atau JSON yang dikonfigurasi.",
            "bullet2": "Pemetaan teks bersifat persis dan peka huruf besar-kecil secara default. Jalur JSON adalah jalur properti sederhana yang dipisahkan titik, bukan ekspresi JSONPath penuh.",
            "bullet5": "Payload yang cacat, tidak terpetakan, tidak cocok, dipertahankan, atau tanpa langganan tidak memicu alarm; periksa Diagnostik MQTT untuk alasan yang aman.",
            "body": "MQTT dapat mengirim peristiwa sensor generik ternormalisasi atau payload status per sensor yang sederhana. Kedua jalur masuk ke alur sensor terkelola normal."
          },
          "unmanaged": {
            "title": "Sumber aktivitas tidak terkelola",
            "bullet2": "Promosikan sumber hanya setelah mengidentifikasi asal, jenis, dan zona yang dituju.",
            "bullet1": "Baris ini terlihat untuk tinjauan dan diagnostik tetapi tidak otomatis dipercaya sebagai sensor alarm normal.",
            "bullet3": "Kebijakan promosi otomatis harus dibatasi pada transpor tepercaya dan peristiwa ternormalisasi yang terbentuk baik.",
            "body": "Baris tidak terkelola muncul di aktivitas atau statistik tetapi belum memiliki catatan sensor terkelola kanonis.",
            "warning": "ID yang tidak dikenal dapat berupa derau, integrasi usang, atau sumber peristiwa tidak tepercaya. Selidiki sebelum promosi."
          },
          "externalEvents": {
            "title": "Normalisasi peristiwa eksternal",
            "bullet3": "Pratinjau memvalidasi pemetaan tanpa mengirim peristiwa alarm.",
            "bullet4": "Penanganan sensor tidak dikenal menentukan apakah identitas baru diabaikan, ditinjau, atau dipromosikan.",
            "warning": "Normalisasi hanya peristiwa dari integrasi tepercaya. Jika tidak, peristiwa Home Assistant dapat menjadi input alarm.",
            "bullet2": "Gunakan ID sensor statis untuk satu sumber khusus atau jalur dinamis untuk aliran peristiwa multi-sensor yang tepercaya.",
            "body": "Pemetaan peristiwa eksternal mendengarkan satu jenis peristiwa Home Assistant dan mengubah bidangnya menjadi peristiwa sensor RUBISE yang ternormalisasi.",
            "bullet1": "Konfigurasikan jenis peristiwa serta jalur properti untuk ID sensor dan peristiwa; nama, jenis, status, dan stempel waktu bersifat opsional."
          },
          "testing": {
            "title": "Tambah dan uji sensor dengan aman",
            "bullet4": "Siapkan metode matikan siaga yang berwenang selama setiap uji alarm langsung.",
            "warning": "Alat pratinjau tidak mengubah apa pun; Injeksi aktivitas dan peristiwa sumber nyata mengubah.",
            "bullet1": "Gunakan pemasangan RF, Diagnostik MQTT, status entitas Home Assistant, atau uji bawaan integrasi sumber terlebih dahulu.",
            "bullet2": "Pastikan ID terkelola, jenis, status aktif, zona, keikutsertaan mode, dan pemetaan aktif/normal yang diharapkan.",
            "bullet3": "Lakukan uji aktivitas fisik pertama saat tidak siaga dan verifikasi riwayat sebelum menguji mode siaga yang terkendali.",
            "body": "Mulai dari pemilik sumber, buat atau temukan identitas, verifikasi pengikatannya, lalu konfirmasi kebijakan sebelum uji siaga."
          },
          "identity": {
            "title": "Identitas sensor dan ID stabil",
            "bullet1": "Mengubah nama tampilan tidak mengubah ID sensor.",
            "bullet3": "Penghapusan terkelola yang sebenarnya menghapus referensi yang dimiliki dan melepaskan ID untuk dipakai ulang secara sengaja.",
            "warning": "Jangan menyandikan PIN, tag, kredensial, koordinat, atau rahasia lain dalam ID atau nama sensor.",
            "bullet2": "Beberapa pengikatan dapat mengisi identitas terkelola yang sama jika mewakili sensor fisik yang sama.",
            "body": "ID sensor adalah kontrak internal RUBISE di seluruh pengikatan, zona, mode, riwayat, peringatan, resep, dan integrasi."
          },
          "states": {
            "title": "Jenis, status, dan peristiwa sensor",
            "bullet1": "Sumber pintu, kontak, dan jendela biasanya dipetakan ke terbuka dan tertutup.",
            "bullet4": "Jenis tidak dikenal ditangani secara konservatif sampai maknanya dikonfigurasi.",
            "bullet3": "Asap, karbon monoksida, air, dan getaran sebaiknya memakai pemetaan terdeteksi/normal atau basah/kering yang eksplisit.",
            "bullet5": "Peristiwa remote dan tombol memerlukan kebijakan eksplisit sebelum boleh meminta tindakan alarm, SOS, atau resep.",
            "bullet2": "Sumber gerak dan PIR biasanya dipetakan ke aktif dan tidak aktif; aktivitas berulang dapat dikelompokkan untuk tampilan tanpa menunda peristiwa alarm pertama.",
            "body": "Jenis sensor memberi makna pada peristiwa. Pintu dan kontak bersifat berstatus; gerak, getaran, asap, air, dan input remote dapat memakai semantik aktif dan normal yang berbeda."
          },
          "sosRecipes": {
            "title": "SOS, Resep, dan input remote",
            "bullet3": "Sensor remote dan tombol sebaiknya diberi satu tujuan yang jelas untuk menghindari tindakan ganda.",
            "body": "Sumber darurat dan pemicu otomatisasi memakai kebijakan eksplisit di atas identitas sensor terkelola.",
            "bullet1": "Sumber SOS / Paksaan dikonfigurasi terpisah dan dapat khusus darurat atau juga ikut dalam alarm.",
            "warning": "Uji input darurat dan otomatisasi hanya setelah memperingatkan setiap orang yang mungkin menerima notifikasi atau tindakan perangkat keras.",
            "bullet2": "Pemicu Siaga Cerdas dapat meminta penyiagaan melalui alur alarm normal; pemicu tidak pernah melewati aturan status dan otorisasinya."
          },
          "history": {
            "title": "Riwayat, statistik, dan peta panas",
            "bullet4": "Riwayat Alarm mencatat hasil alarm, bukan setiap pesan tingkat transpor.",
            "bullet3": "Diagnostik RF dan log sumber dapat menyimpan konteks transpor secara terpisah dari riwayat sensor normal.",
            "bullet2": "Atur ulang statistik, hapus riwayat aktivitas, pembersihan peta panas, dan penghapusan terkelola adalah operasi yang berbeda.",
            "bullet1": "Pengelompokan aktivitas hanya mengubah tampilan; peristiwa ternormalisasi pertama tetap langsung mencapai evaluasi alarm.",
            "body": "Aktivitas sensor mendukung aktivitas terbaru, riwayat sensor, statistik, analitik peta panas, dan konteks insiden alarm."
          },
          "rf": {
            "title": "Sensor RF terintegrasi dan eksternal",
            "warning": "Konfirmasi protokol, kode, jenis sensor, dan zona sebelum menguji sumber RF saat siaga.",
            "bullet3": "Peristiwa Kompatibilitas Eksternal hanya untuk output dan tidak pernah diterima kembali ke RUBISE sebagai pengamatan RF.",
            "bullet4": "Menghapus sensor RF terintegrasi menghapus catatan RF Bridge terpasangnya melalui pengelola pemiliknya.",
            "bullet1": "Edit nama atau jenis terkelola di sini; metadata RF terintegrasi disinkronkan kembali ke catatan terpasang.",
            "bullet2": "Sensor biner RF Home Assistant opsional adalah cermin kompatibilitas, bukan sumber kedua yang boleh dimasukkan kembali ke RUBISE.",
            "body": "Pasangkan dan diagnosis sensor 433 MHz terintegrasi di RF Bridge. Catatan terpasang dicerminkan ke Pengelola Sensor dengan ID sensor stabil yang sama."
          },
          "alerts": {
            "title": "Peringatan Sensor dan sensor hanya-peringatan",
            "bullet2": "Aktivitas hanya-peringatan tetap dapat muncul di riwayat dan diagnostik sensor.",
            "bullet3": "Jadwal, jeda ulang, target, dan perilaku pengiriman milik aturan Peringatan Sensor.",
            "warning": "Memindahkan sensor terlindungi ke hanya-peringatan menghapusnya dari pemicuan alarm di setiap mode.",
            "body": "Peringatan Sensor dapat memberi tahu aktivitas sensor secara independen dari siklus alarm utama.",
            "bullet1": "Zona hanya-peringatan yang tersembunyi menjaga sensor tetap tersedia bagi Peringatan Sensor sambil mengecualikannya dari pemicuan alarm normal."
          },
          "pipeline": {
            "title": "Alur peristiwa ternormalisasi",
            "bullet4": "Peristiwa ternormalisasi dapat memperbarui status dan riwayat tanpa memicu alarm.",
            "bullet1": "Transpor sumber menerima peristiwa, lalu menentukannya ke identitas sensor terkelola.",
            "bullet2": "Jenis sensor dan peristiwa yang dipetakan menentukan perilaku aktif, tidak aktif, terbuka, tertutup, terdeteksi, atau normal.",
            "bullet3": "Status aktif, penempatan hanya-peringatan, keanggotaan zona, kebijakan mode, jeda masuk, dan pengaman lain menentukan hasilnya.",
            "body": "RUBISE menerjemahkan setiap sumber yang didukung menjadi peristiwa sensor ternormalisasi sebelum menerapkan aturan sensor, zona, mode, dan alarm."
          }
        },
        "snapshot": {
          "managed": "Sensor terkelola",
          "enabled": "Sensor aktif",
          "alertOnly": "Sensor hanya-peringatan",
          "unassigned": "Sensor belum ditetapkan",
          "externalMappings": "Pemetaan peristiwa eksternal",
          "unmanaged": "Sumber aktivitas tidak terkelola"
        },
        "intro": "Pahami identitas sensor, kepemilikan sumber, pengikatan, keikutsertaan alarm, pengujian, dan penghapusan aman di RUBISE Home Alarm.",
        "safetyNote": "Perubahan sensor dapat mengubah apa yang memicu alarm. Tinjau zona, status aktif, pengikatan, dan keikutsertaan mode sensor sebelum mengandalkannya."
      },
      "cameras": {
        "snapshot": {
          "managed": "Kamera terkelola",
          "alerts": "Saluran yang mengaktifkan peringatan",
          "alarm": "Saluran yang mengaktifkan alarm"
        },
        "related": {
          "sensors": "Buka Sensor",
          "zones": "Buka Zona",
          "modes": "Buka Mode",
          "alerts": "Buka Peringatan Sensor",
          "cameras": "Buka Kamera"
        },
        "sections": {
          "testing": {
            "title": "Pengujian",
            "bullet1": "Uji tidak menekan pemrosesan alarm produksi. Uji dengan hati-hati saat siaga.",
            "bullet2": "Periksa deteksi terakhir, ketersediaan sumber, kedalaman antrean, dan status sambung ulang ONVIF.",
            "body": "Jalankan uji deteksi kamera pasif, picu Orang dan Gerakan generik secara terpisah, dan pastikan hanya sensor Orang yang dikonfigurasi yang masuk ke jalur alarm."
          },
          "privacy": {
            "title": "Privasi",
            "warning": "Jangan menaruh URL aliran dengan kata sandi di nama kamera, topik, atau label sumber manual.",
            "body": "RUBISE menyimpan identitas kamera, jenis deteksi, stempel waktu, dan konteks alarm. RUBISE tidak merekam video, audio, wajah, atau snapshot pengaturan."
          },
          "onvif": {
            "title": "ONVIF langsung",
            "bullet1": "Temukan perangkat lokal atau masukkan alamat IP pribadi dan port-nya, uji kredensial, lalu tinjau profil dan topik.",
            "bullet3": "Kredensial disimpan oleh entri konfigurasi HA, bukan registri kamera RUBISE atau cadangan Sensor portabel.",
            "bullet2": "Topik langsung dimulai hanya sebagai diagnostik. Amati topik nyata dan item boolean yang persis sebelum mempromosikan saluran Orang.",
            "warning": "Koneksi ONVIF yang gagal hanya memengaruhi kamera langsung itu; tautkan ulang kredensial setelah memulihkan ke instalasi HA lain.",
            "body": "Gunakan entitas ONVIF HA saat kamera sudah dikonfigurasi di Home Assistant. ONVIF langsung untuk kamera lokal yang memerlukan jalur peristiwa terpisah."
          },
          "sources": {
            "title": "Sumber kamera",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC, dan snapshot adalah jalur media, bukan sumber deteksi.",
            "bullet1": "Gunakan pengikatan manual untuk NVR, entitas templat, dan analitik di luar perangkat kamera. Pisahkan saluran di Pengelola Sensor saat memerlukan zona yang berbeda.",
            "body": "Perangkat kamera Home Assistant menampilkan sensor biner dan entitas peristiwa dari perangkat yang sama secara otomatis, termasuk perangkat dengan beberapa profil video ONVIF."
          },
          "overview": {
            "title": "Kepemilikan kamera",
            "body": "Kamera adalah perangkat dengan kemampuan media dan deteksi yang independen. RUBISE memakai metadata deteksi; Home Assistant dan integrasi kamera memiliki video, codec, aliran, dan kontrol vendor."
          },
          "alerts": {
            "title": "Peringatan dan kesehatan",
            "bullet1": "Kesehatan Sistem memperingatkan saat sumber deteksi kamera yang aktif dan dipakai hilang atau tidak tersedia.",
            "body": "Peringatan dan Pemicu alarm adalah kontrol saluran yang independen. Aturan Peringatan Sensor dapat menargetkan saluran persis pada satu Sensor Kamera. Media offline saja tidak mencabut entitas deteksi yang sehat."
          },
          "media": {
            "title": "Media dan kontrol",
            "bullet2": "Gunakan integrasi HA pemilik untuk kontrol vendor dan pengaturan aliran.",
            "bullet1": "Sumber hanya-video tidak dapat memicu alarm tanpa entitas deteksi.",
            "body": "Buka kamera memakai tampilan kamera Home Assistant. Ambil snapshot meminta satu gambar proksi HA untuk pengaturan dan tidak menyimpannya di RUBISE."
          },
          "recovery": {
            "title": "Perbaikan dan pemulihan",
            "bullet2": "Cadangan Sensor portabel berisi metadata dan saluran kamera tetapi bukan kata sandi ONVIF langsung.",
            "bullet1": "Kamera yang dinonaktifkan mempertahankan catatannya tetapi tidak memproses peristiwa. Kamera yang dikecualikan tetap di luar penemuan aktif.",
            "body": "Segarkan kemampuan untuk menambahkan entitas deteksi HA baru tanpa mengganti pemetaan yang ada. Ikat ulang saluran yang ada untuk mempertahankan ID Pengelola Sensornya."
          },
          "personOnly": {
            "title": "Pengaturan alarm khusus Orang",
            "warning": "Saluran baru diamati secara pasif; rute peringatan dan alarm dimulai dalam keadaan mati.",
            "bullet1": "Biarkan Gerakan generik hanya teramati, atau aktifkan Peringatan Sensor tanpa mengaktifkan pemicu alarm.",
            "bullet2": "Nama saluran dapat menyiratkan deteksi Orang tetapi tidak membuktikan peristiwa dikirim. Verifikasi transisi langsung terlebih dahulu.",
            "body": "Daftarkan kamera, aktifkan Pemicu alarm pada saluran Orang yang teramati, lalu tetapkan Sensor Kamera terkelolanya ke zona pintu masuk di Sensor atau Zona. Pilih keikutsertaan mode siaga di sana."
          }
        },
        "title": "Bantuan kamera",
        "intro": "Hubungkan deteksi kamera ke RUBISE tanpa memindahkan transpor video atau analisis ke dalam integrasi alarm.",
        "safetyNote": "Perubahan deteksi kamera dapat memengaruhi cakupan alarm. Verifikasi sumber Orang yang persis dan zonanya sebelum mengandalkannya."
      }
    },
    "notificationDependencyHealth": {
      "action": "Tinjau perangkat yang dihapus",
      "notifications": "{{count}} rute notifikasi terdampak oleh perangkat yang dihapus. Tinjau pemulihan atau ganti rute.",
      "recipes": "{{count}} ketergantungan notifikasi Siaga Cerdas atau Siaga Cepat terdampak oleh perangkat yang dihapus.",
      "sos": "{{count}} ketergantungan pengiriman SOS atau perangkat tepercaya terdampak oleh perangkat yang dihapus. Wewenang keamanan memerlukan persetujuan ulang manual.",
      "sos_one": "{{count}} ketergantungan pengiriman SOS atau perangkat tepercaya terdampak oleh perangkat yang dihapus. Wewenang keamanan memerlukan persetujuan ulang manual."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Pratinjau pemulihan",
        "package": "Impor paket terenkripsi",
        "export": "Ekspor paket terenkripsi",
        "apply": "Pulihkan entri yang cocok",
        "raw": "Pulihkan brankas mentah dan kunci",
        "download": "Unduh paket terenkripsi"
      },
      "title": "Pemulihan brankas sidik jari",
      "raw": {
        "vault": "File brankas sidik jari mentah",
        "key": "File kunci brankas sidik jari mentah"
      },
      "package": {
        "file": "Paket pemulihan terenkripsi",
        "passphrase": "Frasa sandi paket pemulihan",
        "newPassphrase": "Frasa sandi paket pemulihan baru"
      },
      "errors": {
        "fileRequired": "Pilih setiap file pemulihan yang diperlukan.",
        "fileTooLarge": "File pemulihan sidik jari harus berukuran 4 MB atau lebih kecil."
      },
      "preview": "Cocok {{matched}}, konflik {{conflicts}}, diabaikan {{ignored}}.",
      "exported": "Paket pemulihan sidik jari terenkripsi diunduh.",
      "acknowledgement": "Saya memahami operasi ini menangani materi otorisasi modul yang dapat dipakai ulang.",
      "description": "Pulihkan materi otorisasi modul Grow yang dapat dipakai ulang, terpisah dari cadangan portabel biasa.",
      "restored": "Entri brankas yang cocok dan hilang dipulihkan. Setiap pembaca yang terdampak kini memerlukan verifikasi langsung yang baru.",
      "warning": "Materi ini dapat mengotorisasi modul sidik jari yang dilindungi. Simpan paket yang diekspor secara offline dan jangan pernah menyertakannya dalam diagnostik atau cadangan biasa."
    },
    "mqttWizard": {
      "title": "Tambah sensor MQTT",
      "steps": {
        "confirm": "Konfirmasi",
        "details": "Nama",
        "done": "Selesai",
        "listen": "Dengarkan",
        "ecosystem": "Jenis perangkat",
        "import": "Pilih perangkat",
        "test": "Uji",
        "protect": "Lindungi"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensor yang diterima oleh penerima radio rtl_433."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Sensor pintu, jendela, dan gerak Shelly serta input Shelly."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Sakelar dan input Tasmota yang terhubung ke kontak pintu, jendela, atau gerak."
        },
        "generic": {
          "name": "Perangkat lain",
          "description": "Perangkat lain apa pun: masukkan topik yang akan didengarkan."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Sensor Zigbee melalui Zigbee2MQTT. Anda juga dapat mengimpor semuanya sekaligus."
        },
        "tasmota_rf": {
          "name": "RF bridge Tasmota",
          "description": "Sensor 433 MHz yang diterima oleh Sonoff RF Bridge yang menjalankan Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Sensor biner ESPHome yang menerbitkan ke MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "Sensor 433 MHz yang diterima oleh OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Perangkat",
        "topic": "Topik",
        "code": "Kode",
        "sensorType": "Jenis sensor",
        "name": "Nama",
        "sensorId": "ID sensor",
        "stateField": "Bidang status",
        "health": "Pelaporan kesehatan",
        "learnTopic": "Topik yang didengarkan",
        "baseTopicHelp": "Biasanya zigbee2mqtt.",
        "baseTopic": "Topik dasar Zigbee2MQTT",
        "sensorIdHelp": "Huruf kecil, angka, dan garis bawah.",
        "learnTopicHelp": "Misalnya home/garage/#. Wildcard seluruh broker tidak diizinkan.",
        "protection": "Perlindungan",
        "advanced": "Lanjutan"
      },
      "actions": {
        "listen": "Mulai mendengarkan",
        "stop": "Berhenti",
        "back": "Kembali",
        "next": "Berikutnya",
        "add": "Tambah sensor",
        "refresh": "Segarkan",
        "useSecondCode": "Gunakan",
        "finish": "Selesai",
        "saving": "Menyimpan…",
        "addAnother": "Tambah lagi",
        "listenAgain": "Dengarkan lagi",
        "importDevices": "Impor perangkat",
        "importSelected": "Impor {{count}}",
        "swap": "Tukar kedua nilai",
        "advanced": "Atur secara manual saja",
        "turnOnInput": "Aktifkan input sensor MQTT",
        "walkTest": "Jalankan uji berjalan penuh"
      },
      "values": {
        "open": "Terbuka",
        "closed": "Tertutup",
        "detected": "Terdeteksi",
        "clear": "Normal",
        "active": "Aktif",
        "inactive": "Tidak aktif",
        "wet": "Basah",
        "dry": "Kering"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "tidak ada",
        "tamper": "sabotase",
        "signal": "sinyal",
        "battery": "baterai"
      },
      "badges": {
        "likely": "Paling mungkin",
        "alreadyAdded": "Sudah ditambahkan",
        "bothStates": "Kedua status terlihat",
        "messages": "{{count}} pesan",
        "messages_one": "{{count}} pesan"
      },
      "codeLabel": "Kode {{code}}",
      "errors": {
        "nameRequired": "Masukkan nama.",
        "unknown_preset": "Jenis perangkat tidak dikenal.",
        "invalid_topic": "Topik tidak valid.",
        "nothingSelected": "Pilih setidaknya satu perangkat.",
        "topic_required": "Masukkan topik yang akan didengarkan.",
        "invalid_base_topic": "Topik dasar tidak valid.",
        "sensor_id_exists": "Sensor dengan ID ini sudah ada.",
        "generic": "Sensor MQTT tidak dapat disiapkan.",
        "noActiveValue": "Tidak ada nilai yang ditangkap untuk status terpicu.",
        "binding_overlap": "Sensor lain sudah memakai topik dan nilai ini.",
        "idFormat": "Gunakan huruf kecil, angka, dan garis bawah untuk ID sensor.",
        "topic_too_broad": "Topik itu akan mendengarkan seluruh broker. Gunakan topik yang lebih sempit.",
        "mqtt_unavailable": "Jembatan MQTT tidak berjalan. Aktifkan jembatan MQTT di Pengelola MQTT terlebih dahulu.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT tidak menjawab. Periksa topik dasar dan pastikan Zigbee2MQTT berjalan.",
        "mqtt_bridge_off": "Input sensor MQTT mati. Aktifkan terlebih dahulu.",
        "unknown_zone": "Zona itu sudah tidak ada. Pilih yang lain.",
        "invalid_protection": "Pilih bagaimana sensor harus melindungi rumah Anda.",
        "ha_mqtt_not_set_up": "Integrasi MQTT Home Assistant belum disiapkan. Tambahkan di Pengaturan → Perangkat & layanan terlebih dahulu.",
        "broker_disconnected": "Home Assistant tidak terhubung ke broker MQTT. Periksa broker dan integrasi MQTT."
      },
      "listenEnded": "Mendengarkan berhenti",
      "confirmed": "Kedua status terkonfirmasi.",
      "waiting": "Menunggu sensor…",
      "done": "{{count}} sensor ditambahkan.",
      "listening": "Mendengarkan… {{seconds}} dtk lagi",
      "autoClears": "Normal sendiri setelah {{seconds}} dtk",
      "loadingDevices": "Membaca daftar perangkat Zigbee2MQTT…",
      "noDevices": "Tidak ditemukan sensor Zigbee2MQTT yang didukung.",
      "willTurnOnInput": "Input sensor MQTT akan diaktifkan saat Anda menyimpan.",
      "nothingHeard": "Tidak ada yang terdengar. Periksa jenis perangkat dan dengarkan lagi.",
      "triggerNow": {
        "openmqttgateway": "Sekarang picu sensor: buka pintu atau tekan tombol remote.",
        "rtl_433": "Sekarang picu sensor: buka pintu atau tekan tombol remote.",
        "generic": "Sekarang picu sensor. Perangkat yang mengirim pesan muncul di bawah.",
        "tasmota": "Sekarang picu sensor: buka pintu atau jendela, atau tekan tombol.",
        "esphome": "Sekarang picu sensor: buka pintu atau jendela atau berjalan melewati sensor gerak.",
        "shelly": "Sekarang picu sensor: buka pintu atau jendela atau berjalan melewati sensor gerak.",
        "zigbee2mqtt": "Sekarang picu sensor: buka pintu atau jendela, berjalan di depan sensor gerak, atau tekan tombol.",
        "tasmota_rf": "Sekarang picu sensor: buka pintu atau tekan tombol remote. Sensor RF mengulang kodenya beberapa kali; itu normal."
      },
      "unconfirmedNote": "Hanya satu status yang terlihat. Anda dapat melanjutkan, tetapi periksa nilainya dulu.",
      "inputOff": "Input sensor MQTT mati, jadi sensor MQTT belum dapat menjangkau alarm.",
      "doOpposite": "Sekarang lakukan sebaliknya (tutup pintu atau jendela) agar RUBISE dapat mengonfirmasi kedua status.",
      "ecosystemIntro": "Dari mana sensor mengirim pesan MQTT-nya? RUBISE mengisi topik dan nilainya untuk Anda.",
      "importIntro": "Pilih sensor yang akan ditambahkan. Setiap sensor mendapat bidang status, nilai buka/tutup, ketersediaan, dan baterai yang diatur untuk Anda.",
      "secondCode": "Kode lain ({{code}}) tiba tepat setelah ini. Jika ini sensor pintu dengan kode terbuka dan tertutup terpisah, pakai sebagai kode tertutup.",
      "readiness": {
        "blocked": {
          "input": "Input sensor MQTT mati, jadi sensor MQTT belum dapat menjangkau alarm.",
          "broker": "Home Assistant tidak dapat menjangkau broker MQTT Anda saat ini.",
          "haMqtt": "Integrasi MQTT Home Assistant belum disiapkan, jadi RUBISE tidak dapat mendengar perangkat MQTT apa pun."
        },
        "haMqtt": {
          "fix": "Siapkan MQTT",
          "label": "Integrasi MQTT Home Assistant",
          "help": "Tambahkan integrasi MQTT (misalnya dengan add-on broker Mosquitto) di Pengaturan → Perangkat & layanan."
        },
        "title": "Sebelum Anda mulai",
        "broker": {
          "fix": "Buka pengaturan MQTT",
          "label": "Terhubung ke broker MQTT",
          "help": "Pastikan broker berjalan dan alamat, nama pengguna, serta kata sandi integrasi MQTT sudah benar."
        },
        "input": {
          "label": "Input sensor MQTT RUBISE",
          "help": "Mengaktifkan jembatan MQTT dan pengikatan per sensor."
        },
        "allReady": "MQTT terhubung dan input sensor aktif."
      },
      "test": {
        "waiting": "Menunggu sensor…",
        "message": "sebuah pesan",
        "received": "Diterima: {{state}}",
        "policyOff": "Diabaikan saat siaga: {{modes}}.",
        "policyInstant": "{{mode}}: alarm berbunyi seketika.",
        "trigger": {
          "moment": "Sekarang picu sekali. RUBISE menampilkan di sini saat mendengarnya.",
          "stateful": "Sekarang buka dan tutup sekali. RUBISE menampilkan di sini saat mendengarnya."
        },
        "policyNotify": "Memberi tahu {{group}} kapan saja dan tidak pernah membunyikan alarm.",
        "policyDelay": "{{mode}}: Anda punya {{seconds}} dtk untuk mematikan siaga sebelum alarm berbunyi.",
        "triggerMany": "Picu setiap sensor sekali. Setiap sensor mendapat tanda centang saat RUBISE mendengarnya.",
        "sensorAlertsOn": "Peringatan Sensor sebelumnya mati dan kini aktif, sehingga notifikasi bahaya dapat dikirim."
      },
      "protect": {
        "none": "Tanpa zona",
        "suggested": "Disarankan",
        "notify": "Beri tahu saya kapan saja",
        "noAlarmType": "Tombol dan remote tidak pernah membunyikan alarm; gunakan di Resep.",
        "noneHelp": "Tidak disarankan: sensor dihitung di setiap mode siaga, dengan jeda masuk masing-masing mode.",
        "noneWarning": "Tanpa zona, sensor ini aktif di setiap mode siaga: {{summary}}.",
        "noTargets": "Belum ada siapa pun di {{group}}, jadi notifikasi tidak akan ke mana-mana. Tambahkan ponsel di Notifikasi.",
        "notifyHelp": "Tidak pernah membunyikan alarm. Mengirim notifikasi ke {{group}} setiap kali terpicu, siaga atau tidak.",
        "introHazard": "Sensor asap, kebocoran, dan CO biasanya memberi tahu Anda kapan saja alih-alih membunyikan alarm pencuri.",
        "intro": "Bagaimana sensor ini harus melindungi rumah Anda? Baris di bawah setiap pilihan menunjukkan apa yang dilakukannya di setiap mode siaga."
      }
    },
    "zonePolicy": {
      "off": "Mati",
      "instant": "Instan",
      "delay": "{{seconds}} dtk untuk mematikan siaga",
      "unassignedWarning": "Tanpa zona: aktif di setiap mode siaga, dengan jeda masing-masing mode. Pilih zona di Zona.",
      "autoZone": "RUBISE memasukkan {{sensor}} ke zona {{zone}} saat pertama kali melapor.",
      "changeZone": "Ubah zona"
    }
  },
  "history": {
    "title": "Riwayat Alarm",
    "subtitle": "Log peristiwa · aktivitas sensor · putar ulang",
    "panelFailed": "Panel Riwayat Alarm gagal dimuat",
    "loading": "Memuat...",
    "failedToLoad": "Gagal memuat",
    "failedToLoadData": "Gagal memuat data",
    "retry": "Coba lagi",
    "refresh": "Segarkan",
    "csvLabel": "CSV",
    "exportCsv": "Ekspor CSV",
    "print": "Cetak",
    "choosePrint": "Pilih yang akan dicetak",
    "theme": "Tema",
    "noDataTitle": "Belum ada data",
    "noDataDetail": "Peristiwa akan muncul di sini saat sistem alarm Anda dipakai.",
    "newActivity": "Aktivitas alarm baru terdeteksi",
    "dismiss": "Tutup",
    "tabs": {
      "timeline": "Linimasa",
      "timelineShort": "Waktu",
      "alarms": "Alarm",
      "alarmsShort": "Alrm",
      "sensors": "Sensor",
      "sensorsShort": "Sens",
      "users": "Pengguna",
      "usersShort": "Pgn",
      "heatmap": "Peta panas",
      "heatmapShort": "Peta",
      "maintenance": "Pemeliharaan",
      "maintenanceShort": "Pmlh"
    },
    "date": {
      "today": "Hari ini"
    },
    "common": {
      "unknown": "Tidak diketahui",
      "unknownMode": "Mode tidak dikenal",
      "unknownSensor": "Sensor tidak dikenal",
      "unknownAction": "tindakan tidak dikenal",
      "eventSingular": "{{count}} peristiwa",
      "eventPlural": "{{count}} peristiwa",
      "triggerSingular": "{{count}} pemicu",
      "triggerPlural": "{{count}} pemicu",
      "itemSingular": "{{count}} item yang cocok",
      "itemPlural": "{{count}} item yang cocok",
      "itemForDaySingular": "{{count}} item yang cocok untuk hari ini",
      "itemForDayPlural": "{{count}} item yang cocok untuk hari ini",
      "noEvents": "Tidak ada peristiwa"
    },
    "themes": {
      "light": "Terang",
      "dark": "Gelap",
      "system": "Sistem"
    },
    "themeFamilies": {
      "current": "Tema saat ini",
      "blue": "Biru / Default",
      "noir": "Noir",
      "red": "Merah",
      "gold": "Emas",
      "green": "Hijau",
      "pink": "Merah muda",
      "barebones": "Barebones"
    },
    "modes": {
      "disarmed": "Tidak siaga",
      "armed_home": "Di rumah",
      "armed_away": "Keluar",
      "armed_night": "Malam",
      "armed_vacation": "Liburan",
      "armed_custom_bypass": "Bypass kustom",
      "triggered": "Terpicu",
      "pending": "Tertunda",
      "arming": "Menyiagakan"
    },
    "contexts": {
      "instant": "Instan",
      "triggered": "Terpicu"
    },
    "results": {
      "success": "berhasil",
      "failure": "gagal",
      "blocked": "diblokir",
      "warn": "peringatan",
      "cancelled": "dibatalkan"
    },
    "actions": {
      "arm_home": "Siagakan di rumah",
      "arm_away": "Siagakan keluar",
      "arm_night": "Siagakan malam",
      "arm_vacation": "Siagakan liburan",
      "arm_custom_bypass": "Siagakan bypass kustom",
      "disarm": "Matikan siaga",
      "set_pin": "Setel PIN",
      "set_delays": "Setel jeda",
      "failed_pin": "PIN gagal",
      "locked_out": "Penguncian sistem",
      "locked": "Ditolak (sistem terkunci)",
      "command_pin_cancelled": "Entri PIN dibatalkan",
      "history_purge_recoverable": "Riwayat dihapus permanen",
      "history_cleanup": "Pembersihan riwayat",
      "history_restore": "Riwayat dipulihkan",
      "history_recovery_deleted": "Snapshot pemulihan dihapus",
      "history_settings_update": "Pengaturan riwayat diperbarui",
      "armed_with_open_sensors": "Siaga dengan sensor terbuka",
      "entry_delay_started": "Jeda masuk dimulai",
      "configuration_updated": "Konfigurasi diperbarui",
      "configuration_auto_configured": "Sensor diatur otomatis",
      "configuration_created": "Item konfigurasi dibuat",
      "configuration_deleted": "Item konfigurasi dihapus",
      "tag_run": "Tag digunakan"
    },
    "timeline": {
      "filters": {
        "trigger": "Pemicu alarm",
        "trigger_event": "Sensor terpicu",
        "sensor": "Peristiwa sensor",
        "user": "Siaga / Matikan siaga",
        "system": "Sistem"
      },
      "types": {
        "trigger": "Pemicu Alarm",
        "trigger_event": "Sensor Terpicu",
        "sensor": "Peristiwa Sensor",
        "user": "Tindakan Pengguna",
        "system": "Peristiwa Sistem"
      },
      "openCalendar": "Buka kalender",
      "calendar": "Kalender",
      "noMatchingEvents": "Tidak ada peristiwa yang cocok dengan filter saat ini.",
      "replay": "Putar ulang",
      "session": "Sesi",
      "details": {
        "mode": "Mode",
        "sensor": "Sensor",
        "events": "Peristiwa",
        "closed": "Tertutup",
        "zone": "Zona",
        "context": "Konteks",
        "id": "ID",
        "type": "Jenis",
        "event": "Peristiwa",
        "state": "Status",
        "time": "Waktu",
        "user": "Pengguna",
        "action": "Tindakan",
        "result": "Hasil",
        "details": "Detail"
      }
    },
    "alarms": {
      "noTriggers": "Belum ada pemicu alarm yang tercatat.",
      "noSubEvents": "Tidak ada sub-peristiwa yang tercatat."
    },
    "sensors": {
      "noActivity": "Belum ada aktivitas sensor yang tercatat."
    },
    "users": {
      "noActivity": "Belum ada aktivitas pengguna yang tercatat.",
      "correctPinLockout": "PIN benar - penguncian diberlakukan",
      "failedAttemptBefore": "{{count}} percobaan gagal sebelum kode benar",
      "failedAttemptsBefore": "{{count}} percobaan gagal sebelum kode benar",
      "timestamp": "Stempel waktu",
      "userId": "ID pengguna",
      "details": "Detail",
      "pinEntered": "PIN dimasukkan",
      "digits": "{{count}} digit",
      "note": "Catatan",
      "validPinRejected": "PIN valid ditolak - penguncian sistem aktif",
      "unknown": "Tidak diketahui",
      "pinFailures": "Kegagalan PIN",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} percobaan",
      "attemptPlural": "{{count}} percobaan",
      "lockedDuration": "terkunci {{duration}}",
      "noLockout": "tanpa penguncian",
      "failedAttempts": "Percobaan gagal",
      "systemLocked": "Sistem terkunci",
      "duringLockout": "Selama penguncian",
      "correctPin": "PIN benar",
      "accessRejected": "Akses ditolak",
      "correctPinBadge": "PIN BENAR"
    },
    "heatmap": {
      "noData": "Tidak ada data sensor untuk peta panas.",
      "activeSensors": "Sensor aktif",
      "events": "Peristiwa",
      "anomalies": "Anomali",
      "days": "{{count}} hari",
      "sensor": "Sensor",
      "eventSingular": "{{count}} peristiwa",
      "eventPlural": "{{count}} peristiwa",
      "noEvents": "tidak ada peristiwa",
      "anomaly": "Anomali",
      "lastSeen": "Terakhir terlihat",
      "avgInterval": "Interval rata-rata",
      "samples": "Sampel",
      "pattern": "Pola",
      "activeDays": "Hari aktif",
      "totalEvents": "Total peristiwa",
      "stateBreakdown": "Rincian status",
      "lessThanOneDay": "< 1 hari",
      "avgDays": "{{count}} hari",
      "inRange": "{{count}} dalam rentang",
      "activeInRange": "Aktif dalam rentang",
      "trackedAnalytics": "Analitik terlacak",
      "hiddenRows": "Baris tersembunyi",
      "showAllAnalytics": "Tampilkan semua baris analitik",
      "showAllAnalyticsHelp": "Sertakan baris analitik terlacak meskipun sensor tidak memiliki aktivitas dalam rentang yang dipilih.",
      "hide": "Sembunyikan",
      "hideFromHeatmap": "Sembunyikan dari peta panas",
      "noActivityInRange": "Tidak ada sensor yang beraktivitas dalam rentang {{days}} hari yang dipilih. Gunakan Tampilkan semua baris analitik untuk meninjau sensor terlacak yang lebih lama.",
      "status": {
        "current": "Saat ini",
        "inactive": "Tidak aktif",
        "removed": "Dihapus",
        "history_only": "Hanya riwayat",
        "analytics_only": "Hanya analitik",
        "hidden": "Tersembunyi"
      }
    },
    "calendar": {
      "previousMonth": "Bulan sebelumnya",
      "nextMonth": "Bulan berikutnya",
      "close": "Tutup",
      "latest": "Terbaru",
      "activeDaySingular": "{{count}} hari aktif bulan ini",
      "activeDayPlural": "{{count}} hari aktif bulan ini",
      "noActivityThisMonth": "Tidak ada aktivitas bulan ini",
      "jumpHere": "{{date}} - lompat ke sini",
      "weekdays": {
        "su": "Mg",
        "mo": "Sn",
        "tu": "Sl",
        "we": "Rb",
        "th": "Km",
        "fr": "Jm",
        "sa": "Sb",
        "mon": "Sen",
        "tue": "Sel",
        "wed": "Rab",
        "thu": "Kam",
        "fri": "Jum",
        "sat": "Sab",
        "sun": "Min"
      }
    },
    "replay": {
      "title": "Mode Putar Ulang",
      "stop": "Berhenti",
      "noEvents": "Tidak ada peristiwa untuk diputar ulang."
    },
    "printDialog": {
      "title": "Cetak {{title}}",
      "description": "Pilih hari dan jenis item yang disertakan sebelum pratinjau cetak dibuat.",
      "allDays": "Semua hari",
      "latest7": "7 hari terakhir",
      "latest30": "30 hari terakhir",
      "clearDays": "Kosongkan hari",
      "allTypes": "Semua {{type}}",
      "clearTypes": "Kosongkan {{type}}",
      "daysHelp": "Pangkas arsip hanya ke tanggal yang benar-benar Anda inginkan di kertas.",
      "typesHelp": "Simpan hanya kategori baris yang penting untuk laporan ini.",
      "noFilters": "Tab ini saat ini tidak menyediakan filter cetak tambahan, jadi seluruh tampilan akan dicetak.",
      "cancel": "Batal",
      "print": "Cetak",
      "defaultRecentNote": "Default ke 7 hari terakhir agar pratinjau cetak tetap ringan. Beralih ke semua hari kapan pun Anda memerlukan arsip lengkap.",
      "allRowsSummary": "Semua baris dari tab saat ini",
      "allDaysSummary": "semua hari",
      "allTypesSummary": "semua jenis item",
      "unableToPrepare": "Tidak dapat menyiapkan filter cetak",
      "printFailed": "Pencetakan gagal",
      "noDataForView": "Tidak ada data untuk tampilan ini.",
      "documentTitle": "Riwayat Alarm - {{title}}",
      "eventLog": "Log peristiwa RUBISE Home Alarm",
      "printed": "Dicetak {{time}}",
      "rows": "Baris: {{count}}",
      "footer": "Dibuat oleh panel Riwayat RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Linimasa",
      "alarms": "Alarm",
      "sensors": "Sensor",
      "users": "Pengguna",
      "heatmap": "Peta panas ({{days}} hari)",
      "days": "Hari",
      "itemTypes": "Jenis item",
      "timelineItemTypes": "Jenis item linimasa",
      "alarmItemTypes": "Jenis item alarm",
      "sensorEventTypes": "Jenis peristiwa sensor",
      "userActionTypes": "Jenis tindakan pengguna",
      "daysColumns": "Hari / kolom",
      "sensorStatus": "Status sensor",
      "triggerSummary": "Ringkasan pemicu",
      "anomalySensors": "Sensor anomali",
      "activeSensors": "Sensor aktif",
      "idleSensors": "Sensor idle",
      "statusAnomaly": "Anomali",
      "statusActive": "Aktif",
      "statusIdle": "Idle"
    },
    "csv": {
      "ts": "Stempel waktu",
      "type": "Jenis",
      "title": "Judul",
      "start": "Mulai",
      "mode": "Mode",
      "initialSensor": "Sensor awal",
      "eventTs": "Stempel waktu peristiwa",
      "eventSensor": "Sensor peristiwa",
      "zone": "Zona",
      "context": "Konteks",
      "day": "Hari",
      "sensorId": "ID sensor",
      "sensorName": "Nama sensor",
      "sensorType": "Jenis sensor",
      "event": "Peristiwa",
      "state": "Status",
      "userId": "ID pengguna",
      "userName": "Nama pengguna",
      "action": "Tindakan",
      "result": "Hasil",
      "details": "Detail",
      "time": "Waktu",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Terakhir terlihat",
      "status": "Status"
    },
    "maintenance": {
      "title": "Pemeliharaan riwayat",
      "description": "Bersihkan aktivitas lama, kelola retensi, dan pulihkan perubahan pemeliharaan terbaru. Linimasa tetap menjadi tampilan riwayat utama.",
      "adminPin": "PIN admin",
      "retention": {
        "title": "Kebijakan retensi",
        "description": "Pilih berapa lama RUBISE menyimpan riwayat terlihat dan snapshot pemulihan. Retensi dikunci pada 30 hari atau lebih, kecuali peristiwa keamanan dapat disimpan selamanya dengan -1.",
        "security": "Hari retensi peristiwa keamanan",
        "foreverHint": "Gunakan -1 untuk menyimpan peristiwa keamanan selamanya. Nilai lain disimpan 30 hari atau lebih.",
        "sensorActivity": "Hari retensi aktivitas sensor",
        "heatmap": "Hari retensi analitik peta panas",
        "recovery": "Hari penghapusan permanen yang dapat dipulihkan",
        "minimumHelp": "Minimum 30 hari.",
        "recoveryHelp": "Minimum 30 hari. Snapshot pemulihan kedaluwarsa dari kebijakan retensi ini dan tidak dihapus manual di sini.",
        "flushInterval": "Simpan riwayat setiap (detik)",
        "flushIntervalHelp": "2-60 detik; default 10. Mati listrik dapat menghilangkan riwayat informasional yang belum disimpan. Penghitung keamanan dan tanda terima disimpan segera.",
        "mergeInterval": "Gabungkan riwayat setiap (menit)",
        "mergeIntervalHelp": "1-1440 menit; default 15. Penyimpanan jurnal berlanjut selama penggabungan.",
        "rfLearningHelp": "Interval ini juga berlaku untuk pembelajaran RF. Retensi riwayat tidak menghapus data pelatihan RF."
      },
      "counts": {
        "visibleEvents": "Peristiwa terlihat",
        "alarmTriggers": "Pemicu alarm",
        "sensorActivity": "Aktivitas sensor",
        "sensorProfiles": "Profil sensor",
        "visible_events": "Peristiwa terlihat",
        "activity_days": "Hari aktivitas",
        "activity_events": "Peristiwa aktivitas",
        "user_activity_days": "Hari aktivitas pengguna",
        "user_events": "Peristiwa pengguna",
        "alarm_triggers": "Pemicu alarm",
        "alarm_trigger_events": "Peristiwa pemicu",
        "sensor_stats": "Profil sensor",
        "activity_sessions": "Sesi aktivitas",
        "heatmap_analytics": "Analitik peta panas",
        "security_events": "Peristiwa keamanan",
        "internalDiagnostics": "Diagnostik internal"
      },
      "scopes": {
        "sensorActivity": "Aktivitas sensor",
        "sensorActivityHelp": "Menghapus baris aktivitas sensor lama dari Linimasa dan Sensor.",
        "heatmapAnalytics": "Analitik peta panas",
        "heatmapAnalyticsHelp": "Menghapus analitik profil sensor lama dari Peta Panas.",
        "securityEvents": "Peristiwa keamanan",
        "securityEventsHelp": "Mencakup pemicu alarm dan baris audit pengguna/admin. Gunakan hanya untuk pemeliharaan yang disengaja."
      },
      "cleanup": {
        "title": "Asisten pembersihan",
        "description": "Pratinjau catatan lama sebelum pembersihan. Snapshot pemulihan dibuat sebelum apa pun dihapus.",
        "olderThan": "Hapus catatan yang lebih lama dari (hari)",
        "securityWarning": "Riwayat keamanan sensitif terhadap audit. Sertakan hanya jika Anda sengaja ingin membersihkan catatan alarm dan pengguna lama.",
        "confirmSecurity": "Saya memahami pembersihan ini mencakup peristiwa keamanan.",
        "olderThanHelp": "Minimum 14 hari. Pratinjau dulu untuk memastikan persis apa yang akan dihapus.",
        "fullWarning": "Pembersihan ini akan menghapus seluruh Riwayat yang saat ini terlihat. Gunakan hanya jika Anda sengaja menginginkan pembersihan setara hapus permanen.",
        "confirmFull": "Saya memahami pembersihan ini akan menghapus seluruh Riwayat yang saat ini terlihat."
      },
      "purge": {
        "title": "Penghapusan permanen yang dapat dipulihkan",
        "description": "Hapus Riwayat yang terlihat segera sambil menyimpan snapshot pemulihan selama jendela pemulihan yang dikonfigurasi.",
        "warning": "Ini langsung menyembunyikan data Riwayat panel saat ini. Snapshot pemulihan disimpan sementara agar Anda dapat memulihkannya dari tab ini.",
        "confirm": "Saya memahami ini akan menghapus Riwayat yang terlihat sekarang.",
        "confirmHelp": "Snapshot pemulihan tetap tersedia sampai kebijakan retensi mengakhirinya.",
        "quotaTitle": "Batas penghapusan permanen bulanan",
        "quotaHelp": "{{remaining}} dari {{limit}} penghapusan permanen yang dapat dipulihkan tersisa untuk {{month}}.",
        "quotaBlocked": "Batas penghapusan permanen bulanan yang dapat dipulihkan telah tercapai. Snapshot penghapusan baru diblokir sampai bulan depan."
      },
      "preview": {
        "title": "Pratinjau",
        "cutoff": "{{total}} item akan terdampak untuk catatan yang lebih lama dari {{days}} hari.",
        "total": "{{total}} item akan terdampak."
      },
      "recovery": {
        "title": "Snapshot pemulihan",
        "description": "Snapshot dibuat sebelum penghapusan permanen atau pembersihan yang dapat dipulihkan dan kedaluwarsa otomatis.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Dibuat {{time}}",
        "expires": "Kedaluwarsa {{time}}",
        "empty": "Tidak ada snapshot pemulihan yang tersedia.",
        "additiveHelp": "Pemulihan bersifat aditif: menggabungkan baris yang dipulihkan kembali ke Riwayat saat ini tanpa menggantikan entri yang lebih baru.",
        "retentionManagedHelp": "Snapshot dihapus hanya oleh kebijakan retensi, bukan dari UI pemeliharaan ini."
      },
      "actions": {
        "saveSettings": "Simpan pengaturan retensi",
        "previewCleanup": "Pratinjau pembersihan",
        "runCleanup": "Jalankan pembersihan",
        "previewPurge": "Pratinjau penghapusan permanen",
        "purgeVisible": "Hapus permanen riwayat terlihat",
        "restoreMerge": "Pulihkan gabung",
        "restoreReplace": "Pulihkan ganti",
        "deleteSnapshot": "Hapus snapshot",
        "restoreSnapshot": "Pulihkan snapshot"
      },
      "messages": {
        "settingsSaved": "Pengaturan riwayat disimpan.",
        "purgeComplete": "Riwayat terlihat dihapus permanen dan pemulihan tersedia.",
        "cleanupComplete": "Pembersihan riwayat selesai.",
        "restoreComplete": "Snapshot pemulihan dipulihkan.",
        "snapshotDeleted": "Snapshot pemulihan dihapus.",
        "heatmapSensorUnhidden": "Baris peta panas dipulihkan."
      },
      "errors": {
        "noHass": "API Home Assistant belum siap.",
        "loadFailed": "Gagal memuat data pemeliharaan riwayat.",
        "saveFailed": "Gagal menyimpan pengaturan riwayat.",
        "previewFailed": "Gagal mempratinjau tindakan pemeliharaan.",
        "purgeFailed": "Gagal menghapus permanen riwayat terlihat.",
        "cleanupFailed": "Gagal menjalankan pembersihan.",
        "restoreFailed": "Gagal memulihkan snapshot pemulihan.",
        "deleteFailed": "Gagal menghapus snapshot pemulihan.",
        "heatmapDisplayFailed": "Gagal memperbarui pengaturan tampilan peta panas."
      },
      "adminPinAction": "PIN admin untuk tindakan terlindungi",
      "adminPinActionHelp": "Diperlukan untuk menyimpan pengaturan, menjalankan pembersihan, menghapus permanen riwayat terlihat, atau memulihkan snapshot. Tindakan pratinjau tidak memerlukan PIN.",
      "pinRequired": "Masukkan PIN admin untuk menjalankan tindakan terlindungi ini.",
      "heatmapDisplay": {
        "title": "Tampilan peta panas",
        "description": "Kelola baris analitik mana yang muncul di Peta Panas tanpa menghapus riwayat atau analitik sensor.",
        "explanation": "Peta Panas kini menampilkan sensor dengan aktivitas dalam rentang yang dipilih secara default. Baris tersembunyi hanya disembunyikan dari tampilan; riwayat alarm dan analitik peta panas tetap tersedia sampai pembersihan retensi menghapusnya.",
        "analyticsRetentionHelp": "Retensi analitik peta panas diatur oleh kebijakan retensi di atas dan tidak bergantung pada rentang tampilan Peta Panas 7/14/30 hari.",
        "hiddenTitle": "Baris peta panas tersembunyi",
        "hiddenEmpty": "Tidak ada baris peta panas yang disembunyikan.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Tampilkan lagi"
      }
    },
    "appearancePreview": {
      "alarm": "Pemicu alarm",
      "sensor": "Aktivitas sensor",
      "user": "Tindakan pengguna",
      "title": "Pratinjau tampilan"
    },
    "eventColorModes": {
      "themed": "Ikuti tema yang dipilih",
      "semantic": "Pertahankan warna kategori"
    },
    "appearance": "Tampilan",
    "themeFamily": "Tema warna",
    "navigation": "Tampilan riwayat",
    "eventColors": "Warna peristiwa",
    "search": "Cari riwayat",
    "colorMode": "Mode terang dan gelap",
    "appearanceDescriptions": {
      "semantic": "Mempertahankan warna alarm, sensor, dan pengguna yang berbeda agar kategori peristiwa tetap langsung dikenali.",
      "themed": "Memakai tema warna terpilih untuk aksen peristiwa sambil mempertahankan label, ikon, dan teks yang dapat diakses.",
      "family": "Mengubah permukaan panel, batas, aksen, bagan, dan kontrol terpilih tanpa mengubah makna peristiwa."
    },
    "searchPlaceholder": "Cari nama, tindakan, sensor, mode, dan hasil"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm Terpicu",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Siaga",
      "message": "Mode siaga: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Siaga",
      "message": "{{user_name}} menyiagakan alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Tidak Siaga",
      "message": "Sistem tidak siaga"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Tidak Siaga",
      "message": "{{user_name}} mematikan siaga alarm"
    },
    "failed_pin": {
      "title": "⚠️ Percobaan PIN Gagal",
      "message": "Kemungkinan akses tidak sah"
    },
    "locked_out": {
      "title": "🔒 Sistem Terkunci",
      "message": "Terlalu banyak percobaan. Terkunci selama {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "Peringatan SOS / Paksaan",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor Senyap",
      "message": "{{sensor}} tidak aktif selama {{days}} hari"
    },
    "sensor_alert": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor}} mendeteksi aktivitas"
    },
    "sensor_alert_open": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor_name}} dibuka"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor_name}} mendeteksi gerakan"
    },
    "sensor_alert_water": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor_name}} mendeteksi air"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor_name}} mendeteksi asap"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{{sensor_name}} mendeteksi gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Peringatan uji",
      "message": "Uji {{rule_name}}. Alarm tidak terpicu."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Masih Aktif",
      "message": "Alarm telah aktif selama {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Eskalasi alarm",
      "message": "Alarm masih aktif setelah {{duration_text}}."
    },
    "sos_escalation": {
      "title": "Eskalasi SOS",
      "message": "Insiden SOS / Paksaan masih aktif setelah {{duration_text}}."
    },
    "duress_escalation": {
      "title": "Eskalasi SOS",
      "message": "Insiden SOS / Paksaan masih aktif setelah {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Terpicu",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "Darurat SOS aktif",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "Darurat SOS aktif",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Matikan siaga diterima",
      "message": "Alarm dimatikan siaganya dari tindakan notifikasi."
    },
    "alarm_action_disarm_rejected": {
      "title": "Matikan siaga ditolak",
      "message": "Alarm tidak dapat dimatikan siaganya dari tindakan notifikasi."
    },
    "sos_action_clear_accepted": {
      "title": "SOS dinormalkan",
      "message": "Insiden SOS dinormalkan."
    },
    "sos_action_clear_rejected": {
      "title": "Pengosongan SOS ditolak",
      "message": "Insiden SOS tidak dapat dinormalkan."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS diakui",
      "message": "Insiden SOS diakui. Normalkan saat keadaan darurat sudah teratasi."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Pengakuan SOS ditolak",
      "message": "Insiden SOS tidak dapat diakui."
    },
    "notification_action_expired": {
      "title": "Tindakan kedaluwarsa",
      "message": "Tindakan notifikasi tanpa PIN ini telah kedaluwarsa. Buka RUBISE Home Alarm untuk status terkini."
    },
    "notification_action_no_longer_applies": {
      "title": "Tindakan tidak lagi berlaku",
      "message": "Tindakan notifikasi ini tidak lagi cocok dengan status alarm atau insiden saat ini."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm masih terpicu",
      "message": "Alarm telah terpicu selama {{duration_text}}. Sensor terbaru: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm masih terpicu",
      "message": "Alarm telah terpicu selama {{duration_text}}. Sensor terbaru: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {{incident_id}} telah aktif selama {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {{incident_id}} telah aktif selama {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {{incident_id}} telah aktif selama {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {{incident_id}} telah aktif selama {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Jeda masuk dimulai",
      "message": "{{sensor_name}} dibuka saat {{alarm_state_label}}. Matikan siaga dalam {{remaining_text}} untuk mencegah alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Jeda masuk dimulai",
      "message": "{{sensor_name}} dibuka saat {{alarm_state_label}}. Matikan siaga dalam {{remaining_text}} untuk mencegah alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Jeda masuk dimatikan siaganya",
      "message": "Peringatan jeda masuk dimatikan siaganya."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Matikan siaga jeda masuk ditolak",
      "message": "Peringatan jeda masuk tidak dapat dimatikan siaganya dari tindakan notifikasi."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Siaga Cepat tersedia",
      "message": "{{departure_entity_name}} meninggalkan Rumah. Ketuk untuk menyiagakan alarm dalam {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Siagakan alarm?",
      "message": "{{rule_name}} meminta untuk menyiagakan alarm dalam {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm siaga {{mode_label}}",
      "message": "Alarm disiagakan oleh keberangkatan ponsel pada {{time}} setelah {{departure_subjects}} pergi."
    },
    "phone_departure_arm_blocked": {
      "title": "Permintaan siaga tidak diterapkan",
      "message": "Alarm sudah siaga dalam {{current_mode}}. Matikan siaga lalu siagakan ulang untuk mengubah mode."
    },
    "phone_departure_arm_failed": {
      "title": "Siaga keberangkatan gagal",
      "message": "{{mode_label}} tidak dapat diminta setelah keberangkatan. Alasan: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Siaga keberangkatan dilewati",
      "message": "{{profile_name}} tidak meminta penyiagaan. Alasan: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Permintaan siaga tidak diterapkan",
      "message": "Alarm sudah siaga dalam {{current_mode}}. Matikan siaga lalu siagakan ulang untuk mengubah mode."
    },
    "sensor_battery_low": {
      "title": "🪫 Baterai Lemah",
      "message": "Baterai {{sensor}} lemah"
    },
    "sensor_offline": {
      "title": "📴 Sensor Tidak Terhubung",
      "message": "{{sensor}} berhenti melapor"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotase Sensor",
      "message": "{{sensor}} melaporkan sabotase"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene dibungkam",
      "message": "Sirene dibungkam. Alarm masih terpicu."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene tidak dibungkam",
      "message": "Sirene tidak dapat dibungkam dari tindakan notifikasi."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Siaga dengan sensor terbuka",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Ukuran kartu",
        "description": "Skalakan kartu alarm Ikhtisar untuk dasbor, tablet, atau panel dinding.",
        "custom": "Ukuran kustom",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Tampilan SOS / Paksaan",
        "description": "Atur cara Smart Alarm Card menampilkan insiden darurat yang aktif. Paksaan senyap tetap tersembunyi kecuali diaktifkan secara eksplisit.",
        "showSosIncidents": {
          "label": "Tampilkan insiden SOS",
          "description": "Tampilkan insiden SOS yang terlihat atau panik keras di kartu."
        },
        "showDuressIncidents": {
          "label": "Tampilkan insiden paksaan",
          "description": "Tampilkan insiden paksaan senyap di kartu ini. Biarkan nonaktif untuk dasbor bersama atau publik."
        },
        "showButton": {
          "label": "Tampilkan tombol SOS yang terlihat",
          "description": "Menambahkan tombol SOS tahan-untuk-konfirmasi. Nonaktif secara default untuk menghindari tindakan panik yang tidak disengaja."
        },
        "holdSeconds": {
          "label": "Waktu tahan tombol SOS",
          "description": "Berapa lama tombol SOS yang terlihat harus ditahan sebelum konfirmasi muncul."
        },
        "showAcknowledge": {
          "label": "Tampilkan tindakan akui",
          "description": "Izinkan kartu mengakui insiden aktif jika kebijakan backend mengizinkannya."
        },
        "showClear": {
          "label": "Tampilkan tindakan hapus",
          "description": "Izinkan kartu menghapus insiden aktif jika kebijakan backend mengizinkannya."
        }
      }
    },
    "editor": {
      "size": "Ukuran kartu",
      "custom": "Kustom",
      "customSize": "Ukuran kustom",
      "theme": "Tema",
      "matchThemeElements": "Samakan kontrol dengan tema",
      "themeGlow": "Cahaya tema",
      "everyday": "Sehari-hari",
      "appearance": "Tampilan",
      "changed": "Diubah",
      "showHeaderIcon": "Tampilkan ikon header",
      "pinTakeoverEnabled": "Layar konfirmasi PIN",
      "pinTakeoverTimeout": "Batas waktu konfirmasi PIN",
      "keypadButtonSize": "Ukuran tombol keypad",
      "keypadDensity": "Jarak keypad",
      "advancedKeypad": "Opsi keypad",
      "keypadMode": "Perilaku keypad",
      "activeSensorLimit": "Sensor aktif yang ditampilkan",
      "recentActivityLimit": "Aktivitas terbaru yang ditampilkan",
      "general": "Umum",
      "entity": "Entitas",
      "name": "Nama",
      "content": "Konten",
      "keypadPin": "Keypad dan PIN",
      "feedback": "Umpan balik"
    },
    "keypad": {
      "size": {
        "auto": "Otomatis",
        "small": "Kecil",
        "medium": "Sedang",
        "large": "Besar",
        "xl": "Ekstra besar",
        "custom": "Kustom"
      },
      "density": {
        "compact": "Ringkas",
        "balanced": "Seimbang",
        "comfortable": "Lega"
      }
    },
    "takeover": {
      "title": "Konfirmasi perintah",
      "prompt": "Masukkan PIN yang valid untuk mengonfirmasi {{action}}.",
      "cancel": "Batal",
      "ok": "OK",
      "timeout": "Dibatalkan dalam {{seconds}} dtk",
      "accepted": "Perintah diterima",
      "cancelled": "Input PIN dibatalkan",
      "expired": "Input PIN habis waktu",
      "invalidPin": "PIN tidak valid",
      "lockedOut": "Terkunci",
      "commandRejected": "Perintah ditolak"
    },
    "layouts": {
      "monitorLabel": "Monitor sensor",
      "recentCount": "{{count}} terbaru"
    },
    "sos": {
      "title": "Insiden SOS aktif",
      "duressTitle": "Insiden darurat aktif",
      "active": "Aktif",
      "acknowledged": "Diakui",
      "activeFor": "aktif selama {{time}}",
      "source": "Sumber: {{source}}",
      "acknowledge": "Akui",
      "acknowledgeWithPin": "Akui dengan PIN",
      "clear": "Hapus",
      "clearWithPin": "Hapus dengan PIN",
      "acknowledgeCommand": "Akui insiden SOS",
      "clearCommand": "Hapus insiden SOS",
      "noActiveIncident": "Tidak ada insiden SOS aktif",
      "button": "SOS",
      "buttonAria": "Tahan untuk memulai darurat SOS",
      "buttonHold": "Tahan {{seconds}} dtk",
      "behaviors": {
        "silent_duress": "Paksaan senyap",
        "silent_disarm": "Paksaan senyap",
        "loud_panic": "Panik keras",
        "incident_only": "Hanya insiden",
        "trigger_alarm": "Picu alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Aktivitas terakhir:",
      "lastActivityShortLabel": "Terakhir:"
    },
    "more": {
      "showAll": "Tampilkan semua",
      "back": "Kembali",
      "close": "Tutup",
      "recentActivityTitle": "Aktivitas terbaru",
      "activeSensorsTitle": "Sensor aktif",
      "count": "{{count}} item"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Waktu aktivitas",
        "elapsed": "Berapa lama yang lalu",
        "clock": "Waktu jam",
        "both": "Keduanya"
      },
      "moreViewMode": {
        "label": "Tampilan detail lainnya",
        "takeover": "Layar kartu",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "URL ikon kustom",
        "description": "URL gambar opsional. Jika tidak tersedia, lambang RUBISE yang dipakai."
      },
      "hiddenAction": {
        "title": "Tindakan tersembunyi",
        "enabled": "Aktifkan tindakan tersembunyi",
        "description": "Gestur tersembunyi opsional untuk tindakan darurat/SOS tanpa menampilkan tombol SOS yang terlihat.",
        "gesture": "Gestur",
        "gestures": {
          "disabled": "Nonaktif",
          "cornerTopLeft": "Tahan sudut kiri atas",
          "cornerTopRight": "Tahan sudut kanan atas",
          "cornerBottomLeft": "Tahan sudut kiri bawah",
          "cornerBottomRight": "Tahan sudut kanan bawah",
          "holdDisarm": "Tahan Matikan siaga",
          "holdPinButton": "Tahan tombol keypad"
        },
        "holdSeconds": "Durasi tahan",
        "pinButton": "Tombol keypad",
        "confirm": "Wajib konfirmasi",
        "disarmWarning": "Jika Matikan siaga membuka konfirmasi PIN, konfigurasikan gestur tombol keypad sebagai cadangan."
      }
    },
    "hiddenAction": {
      "ready": "Tindakan siap",
      "confirm": "Konfirmasi",
      "cancel": "Batal",
      "sent": "Tindakan terkirim",
      "failed": "Tindakan gagal",
      "prompt": "Konfirmasi tindakan ini atau batalkan."
    },
    "credentialAuth": {
      "ready": "{{user}} terautentikasi",
      "nextAction": "Tindakan siaga atau nonsiaga berikutnya yang diizinkan akan memakai kredensial ini."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Daftarkan sumber daya kartu kustom RUBISE, lalu mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu ke dasbor Anda.",
      "resource": {
        "title": "Sumber daya kartu",
        "register": "Daftarkan sumber daya Smart Card",
        "check": "Periksa sumber daya",
        "installed": "Terpasang",
        "missing": "Tidak ada",
        "reloadRequired": "Terdaftar",
        "manualRequired": "Perlu pengaturan manual",
        "unknown": "Tidak diketahui",
        "registered": "Terdaftar",
        "refreshNotice": "Sumber daya terdaftar. Mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu RUBISE di editor dasbor.",
        "reloadNotice": "Mulai ulang atau muat ulang Home Assistant sebelum menambahkan kartu RUBISE di editor dasbor.",
        "refreshHelp": "Jika kartu tidak muncul di pemilih kartu, mulai ulang atau muat ulang Home Assistant lalu buka kembali editor dasbor.",
        "refreshButton": "Muat ulang Home Assistant",
        "refreshConfirm": "Muat ulang Home Assistant sekarang? Perubahan dasbor yang belum disimpan mungkin hilang."
      },
      "suggestions": {
        "title": "Saran pengaturan",
        "expert": {
          "title": "Ahli",
          "description": "Daftarkan sumber daya kartu, lalu tambahkan kartu secara manual ke dasbor mana pun."
        },
        "recommended": {
          "title": "Disarankan",
          "description": "Gunakan kartu pintar RUBISE sebagai kartu alarm utama Anda. Tambahkan secara manual ke Ikhtisar setelah mendaftarkan sumber daya. Anda dapat menghapus atau menyembunyikan kartu alarm bawaan Home Assistant sendiri jika hanya ingin satu kartu yang terlihat."
        },
        "compatibility": {
          "title": "Kompatibilitas",
          "description": "Gunakan kedua kartu. Biarkan kartu alarm bawaan Home Assistant tetap terlihat dan tambahkan kartu pintar RUBISE di sampingnya."
        }
      },
      "manual": {
        "title": "Pengaturan kartu manual",
        "subtitle": "URL sumber daya dan contoh YAML untuk pengaturan lanjutan/manual.",
        "resourceUrl": "URL sumber daya",
        "resourceType": "Jenis sumber daya",
        "module": "Modul JavaScript",
        "cardYaml": "YAML kartu",
        "copyResource": "Salin URL sumber daya",
        "copyYaml": "Salin YAML kartu",
        "copied": "Disalin"
      }
    },
    "header": {
      "title": "Kartu Alarm",
      "description": "Daftarkan sumber daya kartu RUBISE, mulai ulang atau muat ulang Home Assistant, lalu tambahkan dan konfigurasikan setiap kartu RUBISE dari editor kartu dasbor.",
      "guidance": "Setiap kartu dasbor dapat memiliki tata letak, ukuran, tema, perilaku keypad, dan tampilan sensornya sendiri. Pengaturan per kartu diutamakan."
    }
  },
  "notificationsHelp": {
    "tab": "Bantuan",
    "copy": "Salin",
    "sections": {
      "rules": "Aturan",
      "groups": "Grup",
      "general": "Umum",
      "devices": "Perangkat",
      "escalation": "Eskalasi",
      "quickSetup": "Pengaturan lengkap",
      "editor": "Editor Pesan",
      "testing": "Daftar periksa uji",
      "troubleshooting": "Pemecahan masalah",
      "history": "Riwayat Notifikasi",
      "security": "Privasi dan keamanan",
      "overview": "Cara kerja notifikasi",
      "actionable": "Notifikasi yang dapat ditindaklanjuti",
      "reminders": "Pengingat masih terpicu",
      "transports": "Jenis target dan kompatibilitas"
    },
    "copied": "Tersalin",
    "historyResults": {
      "skipped": {
        "title": "Dilewati",
        "description": "RUBISE sengaja tidak mengirim ke tujuan ini karena dinonaktifkan, kosong, difilter, dideduplikasi, atau digantikan."
      },
      "accepted": {
        "title": "Diterima",
        "description": "Home Assistant menyelesaikan panggilan layanan notify. Ini tidak membuktikan tampil di ponsel atau dibaca manusia."
      },
      "interrupted": {
        "title": "Terputus",
        "description": "RUBISE dimulai ulang atau dimuat ulang sebelum hasilnya diketahui."
      },
      "pending": {
        "description": "Permintaan dimulai tetapi belum memiliki hasil layanan akhir.",
        "title": "Tertunda"
      },
      "failed": {
        "description": "RUBISE mencoba permintaan, tetapi gagal atau kehabisan waktu. Penjelasannya telah disanitasi.",
        "title": "Gagal"
      }
    },
    "content": {
      "escalationEventTitle": "Peristiwa Home Assistant",
      "placeholderTitle": "Placeholder",
      "groupsPurposeTitle": "Mengapa memakai grup",
      "ruleSeverityTitle": "Tingkat keparahan peristiwa",
      "timerModeTitle": "Pengingat pewaktu",
      "alarmEscalationTitle": "Eskalasi alarm",
      "severityTitle": "Perilaku tingkat keparahan",
      "escalationTargetsTitle": "Target tambahan",
      "actionableOptionalTitle": "Opsional secara desain",
      "compatibilityTitle": "Mode kompatibilitas",
      "languageTemplatesTitle": "Templat bahasa",
      "rulesPurposeTitle": "Aturan perutean peristiwa",
      "generalEnableTitle": "Aktifkan notifikasi",
      "groupResolutionTitle": "Perluasan per perangkat",
      "activityGatedTitle": "Wajibkan aktivitas baru",
      "replaceIncidentTitle": "Ganti per insiden",
      "deviceLanguageTitle": "Bahasa notifikasi",
      "platformTitle": "Kemampuan platform",
      "sosActionsTitle": "Tindakan insiden SOS",
      "currentRegistryTitle": "Registri peristiwa saat ini",
      "noPinActionsTitle": "Tindakan tanpa PIN",
      "validationTitle": "Pratinjau dan validasi",
      "historyRetentionTitle": "Retensi dan penghapusan",
      "generalShortcutsTitle": "Pintasan konfigurasi",
      "writingTitle": "Menulis pesan yang berguna",
      "emptyGroupTitle": "Grup kosong atau nonaktif",
      "reminderRepeatTitle": "Ulang dan jumlah maksimum",
      "defaultModeTitle": "Mode notifikasi default",
      "deliveryOrderTitle": "Urutan penentuan perilaku",
      "deviceTemplatesTitle": "Templat khusus perangkat",
      "sharedEngineTitle": "Satu mesin pengiriman bersama",
      "volumeOverrideTitle": "Volume dan penimpaan perangkat",
      "reminderEscalationTitle": "Pengingat versus eskalasi",
      "sosEscalationTitle": "Eskalasi SOS dan Paksaan",
      "editorDeliveryTitle": "Penimpaan perilaku pengiriman",
      "historyGroupsTitle": "Grup dan perangkat yang ditentukan",
      "historyDismissedTitle": "Peristiwa diterima dan dihapus",
      "historyPrivacyTitle": "Pratinjau pesan dan privasi",
      "earlyActivityTitle": "Aktivitas sebelum interval",
      "disarmActionTitle": "Matikan siaga dan verifikasi PIN",
      "receiptTitle": "Kebijakan tanda terima Companion",
      "ruleTemplateDifferenceTitle": "Aturan perutean versus templat",
      "durableActionsTitle": "Tindakan terlindungi PIN yang tahan lama",
      "deliveryKeysTitle": "Kunci perilaku pengiriman yang tersedia",
      "ruleTargetsTitle": "Target dan perlindungan duplikat",
      "deviceIdentityTitle": "Identitas dan transpor target",
      "editorReceiptTitle": "Penimpaan kebijakan tanda terima",
      "groupHistoryTitle": "Riwayat setelah perubahan konfigurasi",
      "receiptKeysTitle": "Kunci kebijakan tanda terima yang tersedia",
      "historyReceiptsTitle": "Penerimaan layanan versus tanda terima",
      "deviceLanguageBody": "Setiap perangkat dapat menerima bahasanya sendiri secara independen dari bahasa panel.",
      "compatibilityBody": "Kirim pesan siklus secara terpisah untuk perangkat dengan dukungan penggantian terbatas.",
      "groupsPurposeBody": "Grup menyediakan kumpulan penerima yang dapat dipakai ulang seperti administrator atau kontak darurat.",
      "historyGroupsBody": "Pengiriman grup membuat satu catatan per perangkat yang ditentukan dan mempertahankan rute asli.",
      "escalationTargetsBody": "Target eskalasi dihubungi setelah jeda dan tidak menggantikan target peristiwa langsung.",
      "openRubiseBody": "Buka RUBISE menavigasi ke panel yang relevan. Tindakan ini sendiri tidak mengubah status alarm atau insiden.",
      "activityGatedBody": "Pengingat dikirim hanya setelah aktivitas sensor baru yang memenuhi syarat saat alarm masih terpicu.",
      "ruleSeverityBody": "Tingkat keparahan memengaruhi perilaku perangkat kecuali ada penimpaan peristiwa atau Editor Pesan yang lebih spesifik.",
      "actionableOptionalBody": "Notifikasi dapat tetap informatif. Aktifkan tindakan hanya jika kendali jarak jauh sesuai.",
      "templateFallbackDiagram": "penimpaan perangkat\n  -> penimpaan peristiwa bahasa\n  -> templat peristiwa dasar\n  -> cadangan bawaan yang aman",
      "escalationEventBody": "Peristiwa opsional memungkinkan otomatisasi lanjutan bereaksi. Gunakan nama yang stabil dan hindari rahasia di payload.",
      "sosActionsBody": "Tindakan akui atau hapus SOS memakai kebijakan kendali insiden dan jalur otorisasi yang dikonfigurasi.",
      "clearReplaceBody": "Hapus tampilan sebelumnya sebelum mengirim tahap yang lebih baru tanpa membatalkan tindakan tahan lama atau riwayat.",
      "deviceTemplatesBody": "Penimpaan perangkat dapat mengkhususkan satu titik akhir. Jaga penimpaan tetap jarang agar kata-kata bersama tetap mudah dipelihara.",
      "ruleTemplateDifferenceBody": "Aturan menjawab siapa yang menerima peristiwa. Editor Pesan menjawab apa yang mereka lihat dan dapat menimpa perilaku pengiriman.",
      "rulesPurposeBody": "Aturan menentukan perangkat atau grup mana yang menerima setiap peristiwa terstruktur. Aturan tidak mencocokkan judul pesan yang dirender.",
      "disarmActionBody": "Matikan siaga yang dilindungi PIN membuka alur RUBISE yang aman. PIN tidak pernah disimpan di templat atau Riwayat Notifikasi.",
      "validationBody": "Pratinjau setiap bahasa dan uji perangkat yang dituju, nama panjang, label tindakan, tingkat keparahan, perilaku, dan tanda terima.",
      "historyRetentionBody": "Menghapus hanya menghapus catatan pengiriman notifikasi, bukan Riwayat Alarm, riwayat SOS, konfigurasi, atau insiden.",
      "noPinActionsBody": "Tindakan tanpa PIN memerlukan konfigurasi eksplisit dan cakupan terbatas; tidak boleh menjadi kontrol permanen yang dapat dipakai ulang.",
      "replaceIncidentBody": "Tahap siklus yang lebih tinggi dapat secara visual menggantikan tahap sebelumnya. Alarm Terpicu harus tetap lebih baru daripada Jeda Masuk.",
      "escalationSafety": "Eskalasi dapat memberi tahu orang tambahan atau mengungkap status SOS. Uji jeda, batas ulang, penerima, dan pendengar.",
      "historyDismissedBody": "Stempel waktu diterima dan dihapus yang didukung adalah bukti interaksi perangkat. Dihapus dapat berarti ditutup atau diganti.",
      "groupHistoryBody": "Riwayat menyimpan snapshot nama tujuan dan grup yang aman selama jendela retensinya tanpa menyimpan kredensial layanan.",
      "placeholderBody": "Gunakan hanya placeholder yang tercantum untuk peristiwa. Uji konteks opsional yang hilang alih-alih diam-diam menyisipkan data yang tidak terkait.",
      "quickSetupIntro": "Selesaikan langkah-langkah ini secara berurutan untuk pengaturan awal yang dapat diprediksi. Uji setiap lapisan sebelum menambahkan eskalasi atau penimpaan perangkat.",
      "alarmEscalationBody": "Konfigurasikan jeda, tingkat keparahan, target tambahan, peristiwa opsional, interval ulang, dan pengulangan maksimum untuk alarm yang belum terselesaikan.",
      "sosEscalationBody": "Eskalasi SOS bersifat independen. Paksaan Senyap dapat mengungkap status darurat, jadi pilih target tepercaya dan uji alurnya.",
      "editorDeliveryBody": "Warisi mempertahankan perilaku normal. Senyap, Getar, atau Suara yang eksplisit menimpa templat peristiwa itu dan dicatat di riwayat.",
      "escalationIntro": "Eskalasi berjalan hanya jika insiden alarm atau SOS belum terselesaikan setelah jedanya. Target langsung diberi tahu lebih dulu.",
      "testingIntro": "Uji dari pengiriman sederhana hingga perilaku siklus. Uji dasar tidak membuktikan perutean alarm, penimpaan, tindakan, atau tanda terima.",
      "emptyGroupBody": "Grup tanpa tujuan aktif tidak dapat mengirim. RUBISE mencatat hasil dilewati yang aman dan tidak mengarang penerima cadangan.",
      "historyIntro": "Riwayat Notifikasi adalah catatan operasional retensi singkat yang menjelaskan mengapa RUBISE memilih suatu tujuan dan apa yang dapat diverifikasinya.",
      "deviceIdentityBody": "Pilih target atau pengenal yang ditemukan persis untuk titik akhir. Nama RUBISE yang ramah hanyalah label; pengiriman memakai jenis target dan pengenal transpor yang tersimpan.",
      "severityBody": "Info, Peringatan, Kritis, dan Darurat dapat diselesaikan menjadi senyap, getar, atau suara. Penimpaan Editor Pesan yang eksplisit diutamakan.",
      "generalShortcutsBody": "Gunakan pintasan Umum untuk langsung berpindah ke pengaturan terkait. Berpindah tab mempertahankan nilai draf yang sudah dipegang Notifikasi.",
      "reminderRepeatBody": "Waktu ulang mengatur pengingat berikutnya. Batas maksimum membatasi pengiriman; nol dapat berlanjut sampai selesai jika UI menyatakan perilaku itu.",
      "actionableIntro": "Notifikasi yang dapat ditindaklanjuti menambahkan perintah seperti Matikan siaga atau Buka RUBISE. Permintaan tetap melewati otorisasi dan pemeriksaan status RUBISE.",
      "timerModeBody": "Saat aktivitas baru tidak diwajibkan, ingatkan pada interval yang dikonfigurasi. Fokus pesan tetap pada berapa lama alarm terpicu.",
      "actionSecurityWarning": "Perlakukan notifikasi yang dapat ditindaklanjuti sebagai remote kontrol. Utamakan perlindungan PIN, perangkat tepercaya, dan set tindakan paling terbatas yang diperlukan.",
      "languageTemplatesBody": "Edit satu peristiwa dan bahasa sekali waktu. Bahasa perangkat memilih katalog yang dirender dan teks kustom yang hilang mengikuti rantai cadangan.",
      "reminderEscalationBody": "Pengingat menjaga penerima saat ini tetap terinformasi. Eskalasi dapat menghubungi penerima tambahan atau memicu peristiwa otomatisasi setelah jeda lain.",
      "writingBody": "Mulai dengan fakta siklus, lalu sumber dan waktu. Untuk pengingat, durasi alarm adalah yang utama dan aktivitas sensor adalah konteks pendukung.",
      "historyReceiptsBody": "Diterima berarti Home Assistant menyelesaikan panggilan layanan. Dikonfirmasi oleh Companion berarti peristiwa aplikasi yang berkorelasi tiba. Keduanya tidak membuktikan dibaca manusia.",
      "platformBody": "Android dan iOS berbeda dalam saluran, penggantian, tanda terima, dan tindakan. RUBISE menerapkan bidang aman yang didukung sambil menjaga perutean tetap konsisten.",
      "editorIntro": "Editor Pesan menyesuaikan judul, isi, perilaku, kebijakan tanda terima, dan tindakan peristiwa terdaftar tanpa mengubah aturan perutean.",
      "earlyActivityBody": "Aktivitas dapat teramati sebelum pengingat jatuh tempo. Mesin menunggu gerbang waktu yang dikonfigurasi alih-alih mengirim duplikat yang tak terkendali.",
      "editorReceiptBody": "Warisi memakai kebijakan perangkat. Minta tanda terima meminta Companion App yang didukung untuk peristiwa korelasi. Tidak diminta menghindari penantian.",
      "globalDisableWarning": "Menonaktifkan notifikasi dapat menghapus jalur peringatan dan kontrol jarak jauh. Verifikasi sirene dan panel lokal secara independen sebelum mengandalkan pengaturan ini.",
      "overrideWarning": "Penimpaan suara atau volume dapat melewati ekspektasi volume atau fokus ponsel yang biasa. Cadangkan untuk jalur mendesak yang disengaja dan uji setiap perangkat.",
      "durableActionsBody": "Notifikasi yang lebih baru atau penggantian visual tidak membatalkan tindakan terlindungi PIN yang lebih lama. PIN yang valid dan status saat ini menentukan hasilnya.",
      "volumeOverrideBody": "Payload penimpaan platform dapat melewati perilaku suara ponsel biasa untuk tingkat keparahan yang dipilih. Dukungan berbeda menurut sistem operasi dan versi aplikasi.",
      "securityIntro": "Notifikasi dapat mengekspos status rumah tangga dan menyediakan kendali jarak jauh. Terapkan hak akses minimum untuk penerima, tindakan, pratinjau, dan penimpaan mendesak.",
      "historyPrivacyBody": "Penyimpanan pratinjau nonaktif secara default. PIN, token tindakan, kredensial, ID tag, koordinat, rahasia layanan, dan payload mentah tidak boleh pernah disimpan.",
      "deliveryOrderBody": "RUBISE menentukan penimpaan Editor Pesan yang eksplisit lebih dulu, lalu kebijakan peristiwa dan aliran alarm, lalu perilaku tingkat keparahan, dan terakhir default perangkat.",
      "remindersIntro": "Pengingat masih terpicu melaporkan bahwa alarm tetap Terpicu. Pengingat terpisah dari notifikasi Alarm Terpicu awal dan peringatan khusus sensor.",
      "ruleTargetsBody": "Pilih hanya penerima yang memerlukan peristiwa. Perangkat langsung dan grup dapat mengarah ke titik akhir yang sama; perutean menerapkan perlindungan duplikat per peristiwa dan tujuan.",
      "groupResolutionBody": "Saat pengiriman, grup diperluas menjadi perangkat aktif. Setiap tujuan menerima bahasa, perilaku, panggilan layanan, dan catatan Riwayat-nya sendiri sambil mempertahankan rute grup.",
      "defaultModeBody": "Peristiwa pemicu alarm dan peristiwa tanpa perilaku yang lebih spesifik memakai default perangkat. Label tingkat keparahan mengklasifikasikan peristiwa lain dan tidak menggantikan default aliran alarm.",
      "currentRegistryBody": "Sistem yang berjalan melaporkan {{count}} definisi peristiwa notifikasi terdaftar. ID teknis ditampilkan untuk otomatisasi dan pemecahan masalah; pesan normal memakai label terjemahan.",
      "receiptBody": "Penerimaan Home Assistant hanya membuktikan bahwa panggilan notify selesai. Companion App yang didukung mungkin kemudian memancarkan peristiwa diterima atau dihapus. Ini adalah sinyal aplikasi, bukan bukti seseorang membaca pesan.",
      "devicesIntro": "Perangkat notifikasi adalah tujuan RUBISE yang didukung transpor Home Assistant bertipe. Perangkat menyimpan bahasa, perilaku default, perilaku tingkat keparahan, kebijakan tanda terima, metadata platform, dan kemampuan secara independen dari label ramahnya.",
      "entryTriggeredBoundary": "Jeda masuk hanyalah peringatan sebelum terpicu. Jika alarm beralih ke Terpicu, RUBISE secara independen membuat dan merutekan Alarm Terpicu. Jeda Masuk tidak boleh menekan atau menggantikannya.",
      "generalEnableBody": "Sakelar global mengendalikan pengiriman notifikasi RUBISE. Mematikannya menjeda pengiriman normal tetapi tidak mengubah status alarm, insiden, aturan, catatan perangkat, atau notifikasi Home Assistant yang dibuat di tempat lain.",
      "overviewIntro": "RUBISE membuat peristiwa terstruktur, menentukan aturan dan target, merender bahasa dan templat yang benar, menerapkan perilaku pengiriman, meminta Home Assistant memanggil setiap layanan notify, dan mencatat satu hasil pengiriman per perangkat yang ditentukan.",
      "pipelineDiagram": "Peristiwa RUBISE\n  -> konfigurasi peristiwa dan aturan perutean\n  -> penentuan grup dan perangkat\n  -> bahasa dan templat pesan\n  -> tingkat keparahan dan perilaku pengiriman\n  -> layanan notify Home Assistant\n  -> tanda terima Companion opsional\n  -> Riwayat Notifikasi",
      "sharedEngineBody": "Siklus alarm, SOS, Peringatan Sensor, pengingat, eskalasi, akses sementara, keberangkatan ponsel, pesan sistem, dan pengiriman uji memakai model perangkat, grup, perilaku, bahasa, dan riwayat yang sama. Kegagalan penulisan riwayat tidak boleh memblokir notifikasi alarm atau SOS.",
      "openRubiseTitle": "Buka RUBISE",
      "clearReplaceTitle": "Hapus lalu ganti",
      "mobileAppTransportTitle": "Aplikasi Seluler",
      "html5TransportTitle": "Push Browser (HTML5)",
      "notifyEntityTransportTitle": "Entitas notify",
      "legacyTransportTitle": "Layanan notify lama",
      "eventOutputTransportTitle": "Output Peristiwa",
      "transportDiscoveryTitle": "Penemuan dan kepemilikan",
      "capabilityNegotiationTitle": "Pengiriman sadar kemampuan",
      "transportReceiptTitle": "Batas penerimaan dan tanda terima",
      "legacyTransportBody": "Memanggil layanan notify yang dikonfigurasi secara eksplisit untuk integrasi yang tidak menampilkan entitas notify. Ini menjaga kompatibilitas, tetapi opsi khusus layanan tidak diperlakukan sebagai kemampuan portabel.",
      "transportsIntro": "RUBISE menormalisasi beberapa transpor notifikasi Home Assistant menjadi satu model perutean. Jenis target menentukan fitur pengiriman yang tersedia; fitur yang tidak didukung dihilangkan alih-alih ditebak.",
      "mobileAppTransportBody": "Memanggil layanan notify.mobile_app_* milik pendaftaran Companion App. Ini jenis target terkaya dan mungkin mendukung tombol tindakan, opsi pengiriman Android atau iOS, perilaku penggantian, dan peristiwa tanda terima Companion.",
      "transportDiscoveryBody": "Penemuan memakai registri dan metadata layanan Home Assistant jika tersedia. Tinjau kandidat yang ambigu secara manual; RUBISE tidak boleh menetapkan kepemilikan dengan pencocokan nama kabur atau diam-diam mengalihkan target ke perangkat rumah tangga lain.",
      "notifyEntityTransportBody": "Memanggil entitas notify.* yang ditemukan melalui tindakan notify yang didukung Home Assistant. Kemampuan bergantung pada integrasi pemilik entitas, jadi RUBISE mengirim amplop judul dan pesan yang portabel kecuali dukungan yang lebih kaya dideklarasikan.",
      "html5TransportBody": "Memakai push HTML5 Home Assistant untuk browser terdaftar. Izin browser, pembatasan latar belakang, dan kesehatan langganan memengaruhi pengiriman. Jika pendaftaran kedaluwarsa, daftarkan browser itu lagi, muat ulang Notifikasi Push HTML5, periksa ulang, dan ganti endpoint tersimpan saat yang baru muncul. RUBISE mempertahankan target stabil dan rutenya. Tindakan khusus seluler, saluran platform, dan konfirmasi tanda terima Companion tidak diasumsikan.",
      "capabilityNegotiationBody": "Tindakan, permintaan tanda terima, penimpaan suara, payload platform, dan metadata penggantian diterapkan hanya saat target mendeklarasikan dukungan. Bahasa, templat, grup, aturan, dan Riwayat tetap umum untuk setiap jenis target.",
      "eventOutputTransportBody": "Memicu peristiwa Home Assistant dengan amplop notifikasi terbatas dan berversi. Ditujukan untuk otomatisasi dan jembatan kompatibilitas, bukan sebagai bukti pengiriman ke perangkat. Mode peristiwa langsung dan bersama serta preset standar atau minimal mengatur perutean dan detail.",
      "eventOutputPrivacyHelp": "Output Peristiwa dapat menampilkan notifikasi yang dirender dan konteks alarm ke otomatisasi. Gunakan output minimal jika memungkinkan, validasi versi skema, dan teruskan hanya bidang yang diperlukan. RUBISE tidak pernah menyertakan PIN, token tindakan, rahasia kredensial, atau koordinat lokasi mentah dalam amplop kanonis.",
      "transportReceiptBody": "Diterima berarti Home Assistant menyelesaikan panggilan layanan atau tindakan. Target Companion yang didukung mungkin kemudian mengonfirmasi tanda terima aplikasi, dan browser HTML5 yang didukung dapat memancarkan callback diterima, diklik, atau ditutup. Entitas notify lain, layanan lama, dan Output Peristiwa mungkin tidak memiliki tanda terima sisi perangkat yang sebanding, jadi Riwayat tidak boleh menyebutnya terkirim atau terbaca."
    },
    "context": {
      "open": "Buka bantuan {{section}}",
      "description": "Perlu panduan untuk bagian ini? Buka topik yang sesuai tanpa meninggalkan Notifikasi."
    },
    "tests": {
      "group": {
        "title": "Perluasan grup",
        "description": "Pastikan satu hasil riwayat untuk setiap perangkat yang ditentukan."
      },
      "severity": {
        "title": "Perilaku tingkat keparahan",
        "description": "Uji pemetaan Info, Peringatan, Kritis, dan Darurat."
      },
      "editor": {
        "title": "Cadangan templat",
        "description": "Uji bahasa, label panjang, konteks yang hilang, dan penimpaan perilaku."
      },
      "actionable": {
        "title": "Otorisasi tindakan",
        "description": "Uji PIN valid dan tidak valid, penolakan status, tindakan lama yang tahan lama, dan kendali insiden."
      },
      "reminder": {
        "title": "Pengingat masih terpicu",
        "description": "Verifikasi waktu, pembatasan aktivitas, kata-kata yang berfokus pada alarm, dan perilaku berhenti."
      },
      "override": {
        "title": "Penimpaan suara dan volume",
        "description": "Verifikasi peristiwa mendesak di ponsel sebenarnya dengan pengaturan fokus dan volumenya."
      },
      "escalation": {
        "title": "Jeda eskalasi dan pengulangan",
        "description": "Verifikasi target tambahan, pemicuan peristiwa, interval, dan jumlah maksimum."
      },
      "receipt": {
        "title": "Korelasi tanda terima",
        "description": "Verifikasi peristiwa diterima atau dihapus yang didukung cocok dengan baris yang tepat; tanda terima yang hilang tetap tidak diketahui."
      },
      "basic": {
        "description": "Kirim satu uji biasa ke setiap perangkat yang dikonfigurasi.",
        "title": "Pengiriman perangkat dasar"
      },
      "lifecycle": {
        "description": "Biarkan jeda masuk berakhir dan verifikasi notifikasi Alarm Terpicu serta catatan riwayat yang terpisah.",
        "title": "Jeda Masuk ke Alarm Terpicu"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Tidak ada yang terkirim",
        "description": "Periksa sakelar global, aturan peristiwa, perangkat, layanan notify, keanggotaan grup, dan riwayat yang dilewati."
      },
      "actionRejected": {
        "title": "Tindakan ditolak",
        "description": "Periksa otorisasi PIN, penguncian, status saat ini, izin, dan cakupan tanpa PIN."
      },
      "noSound": {
        "title": "Ponsel tetap senyap",
        "description": "Periksa perilaku yang ditentukan, pemetaan tingkat keparahan, saluran, mode fokus, volume, dan pembatasan platform."
      },
      "olderAction": {
        "title": "Tindakan lama masih berfungsi",
        "description": "Ini diharapkan untuk tindakan terlindungi PIN yang tahan lama; PIN yang valid dan status saat ini menentukan hasilnya."
      },
      "overrideMissing": {
        "title": "Penimpaan volume tidak berlaku",
        "description": "Verifikasi tingkat keparahan yang dipilih, perilaku Suara yang efektif, dukungan platform, dan detail riwayat."
      },
      "editorOverride": {
        "title": "Perilaku Editor Pesan berbeda",
        "description": "Penimpaan peristiwa yang eksplisit mendahului default perangkat. Pilih Warisi untuk memulihkan penentuan normal."
      },
      "partialGroup": {
        "title": "Hanya sebagian grup yang menerimanya",
        "description": "Filter menurut grup dan bandingkan setiap perangkat untuk hasil dinonaktifkan, dilewati, gagal, atau tidak didukung."
      },
      "actionsMissing": {
        "title": "Tindakan notifikasi hilang",
        "description": "Pastikan peristiwa dan perangkat mendukung tindakan dan pengiriman memakai jalur yang dapat ditindaklanjuti."
      },
      "receiptMissing": {
        "title": "Tidak ada tanda terima Companion muncul",
        "description": "Dukungan bervariasi. Pastikan tanda terima diminta dan periksa diagnostik yang tidak cocok. Ketiadaan berarti tidak diketahui, bukan bukti kegagalan."
      },
      "triggerMissing": {
        "title": "Jeda Masuk tiba tetapi Alarm Terpicu tidak",
        "description": "Pastikan alarm mencapai Terpicu dan Alarm Terpicu aktif serta dirutekan. Jeda Masuk tidak pernah menjadi pengganti."
      },
      "acceptedNotReceived": {
        "title": "Riwayat menyatakan Diterima tetapi ponsel tidak menampilkannya",
        "description": "Diterima hanya berarti Home Assistant menerima panggilan. Periksa jaringan, pendaftaran aplikasi, pembatasan OS, saluran, dan izin."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Kirim uji dasar",
        "description": "Pastikan Home Assistant menerima panggilan layanan dan titik akhir yang dituju menerimanya."
      },
      "rules": {
        "title": "Tetapkan aturan peristiwa",
        "description": "Pilih penerima dan tingkat keparahan untuk peristiwa terdaftar."
      },
      "editor": {
        "title": "Sesuaikan pesan",
        "description": "Pratinjau terjemahan, placeholder, perilaku, kebijakan tanda terima, dan tindakan."
      },
      "reminders": {
        "title": "Konfigurasikan pengingat",
        "description": "Pilih hanya-pewaktu atau pembatasan aktivitas, waktu ulang, dan batas."
      },
      "configureDevice": {
        "title": "Konfigurasikan setiap perangkat",
        "description": "Setel bahasa, mode default, perilaku tingkat keparahan, kebijakan tanda terima, dan penimpaan platform yang diperlukan."
      },
      "groups": {
        "title": "Bangun grup penerima",
        "description": "Buat grup yang dapat dipakai ulang dan pastikan setiap anggota aktif."
      },
      "discover": {
        "title": "Temukan atau tambahkan perangkat",
        "description": "Daftarkan setiap layanan notify yang dituju dan beri nama yang jelas."
      },
      "actionable": {
        "title": "Aktifkan tindakan yang diperlukan",
        "description": "Utamakan tindakan terlindungi PIN dan uji penolakan serta keberhasilan."
      },
      "escalation": {
        "title": "Tambahkan eskalasi dengan hati-hati",
        "description": "Pilih target tambahan yang tertunda, peristiwa opsional, dan pengulangan terbatas."
      },
      "enable": {
        "title": "Aktifkan pengiriman notifikasi",
        "description": "Aktifkan Notifikasi dan pastikan layanan notify Home Assistant tersedia."
      },
      "history": {
        "description": "Periksa percobaan per perangkat, rute, penerimaan, tanda terima, kegagalan, dan yang dilewati.",
        "title": "Verifikasi Riwayat Notifikasi"
      }
    },
    "title": "Bantuan notifikasi",
    "tableOfContents": "Topik bantuan notifikasi",
    "copyAria": "Salin contoh ke papan klip",
    "unavailable": "Bantuan notifikasi sementara tidak tersedia.",
    "deliveryUnaffected": "Konfigurasi dan pengiriman notifikasi tetap tersedia.",
    "security": {
      "coordinates": "Notifikasi dan riwayatnya tidak boleh menyimpan koordinat GPS atau payload pelacak.",
      "receipts": "Tanda terima Companion mengonfirmasi peristiwa aplikasi yang berkorelasi, bukan bahwa seseorang membaca atau memahami pesan.",
      "tokens": "Tanda tangan tindakan, URL webhook, kredensial layanan, dan payload mentah dikecualikan dari riwayat dan metadata bantuan yang terlihat pengguna.",
      "sharedDevices": "Tinjau tablet bersama, grup, target eskalasi, dan pratinjau karena pesan dapat mengungkap informasi rumah tangga dan keamanan.",
      "pin": "PIN divalidasi hanya melalui alur alarm atau insiden yang aman dan tidak boleh ada di templat, pratinjau, riwayat, atau diagnostik."
    },
    "readOnly": "Panduan ini hanya-baca. Membukanya tidak menyimpan pengaturan, membuang draf, atau mengirim notifikasi.",
    "metadataUnavailable": "Registri notifikasi langsung tidak dapat dimuat. Panduan pengaturan tetap tersedia, tetapi daftar teknis mungkin tidak lengkap.",
    "introduction": "Siapkan, uji, dan atasi masalah notifikasi RUBISE dari perutean hingga diterima perangkat. Panduan ini mengikuti mesin notifikasi saat ini."
  },
  "credentialManager": {
    "title": "Pengelola Kredensial",
    "tabs": {
      "credentials": "Kredensial",
      "help": "Bantuan",
      "readers": "Pembaca"
    },
    "actions": {
      "activity": "Aktivitas",
      "test": "Uji",
      "add": "Tambah kredensial",
      "close": "Tutup",
      "next": "Berikutnya",
      "previous": "Sebelumnya",
      "addOverride": "Tambah penimpaan",
      "removeSource": "Hapus sumber",
      "applyFilters": "Terapkan filter",
      "runSafeTest": "Jalankan uji aman",
      "removeOverride": "Hapus penimpaan",
      "enroll": "Daftarkan kredensial",
      "forgetReader": "Lupakan pembaca usang",
      "configureBehavior": "Konfigurasikan perilaku pembaca",
      "configureSource": "Konfigurasikan atau hapus sumber",
      "clearAll": "Hapus semua",
      "cleanupNow": "Bersihkan sekarang",
      "deleteFiltered": "Hapus yang difilter",
      "enableReader": "Aktifkan pembaca",
      "disableReader": "Nonaktifkan pembaca",
      "configureDefault": "Konfigurasikan default",
      "restoreReader": "Pulihkan pembaca",
      "addTag": "Tambahkan tag atau sidik jari"
    },
    "labels": {
      "active": "Aktif",
      "signed_out": "Keluar",
      "disabled": "Nonaktif",
      "removed": "Dihapus",
      "unavailable": "Tidak tersedia",
      "event": "Peristiwa",
      "result": "Hasil",
      "allUsers": "Semua pengguna",
      "allCredentials": "Semua kredensial",
      "allReaders": "Semua pembaca",
      "chooseCredential": "Pilih kredensial",
      "chooseReader": "Pilih pembaca",
      "unknownReader": "Pembaca tidak dikenal",
      "reader": "Pembaca",
      "orphaned": "Yatim",
      "replaced": "Diganti",
      "unknownUser": "Pengguna tidak dikenal",
      "securityCapability": "Kemampuan keamanan",
      "additionalVerification": "Verifikasi tambahan",
      "credential": "Kredensial",
      "review": "Tinjau",
      "user": "Pengguna",
      "label": "Label"
    },
    "behavior": {
      "identifyOnly": "Hanya identifikasi",
      "directAction": "Tindakan langsung",
      "credentialOnly": "Hanya kredensial",
      "stateAware": "Siagakan / Matikan siaga sadar status",
      "inheritReader": "Warisi pembaca",
      "authorizeNextAction": "Autentikasi",
      "credentialThenPin": "Kredensial, lalu PIN",
      "singleAction": "Satu tindakan"
    },
    "readers": {
      "overrides": "Penimpaan kredensial dan pembaca",
      "sources": {
        "homeAssistant": "Tag Home Assistant",
        "esphome": "Pembaca ESPHome",
        "mqtt": "Pembaca MQTT",
        "rfBridge": "Pembaca RF Bridge",
        "external": "Pembaca eksternal",
        "companion": "Pembaca Home Assistant / Companion"
      },
      "safeFallback": "Cadangan sistem yang aman",
      "inactiveGroup": "Tidak tersedia, dihapus, dan yatim",
      "safeFallbackHelp": "Dipakai hanya jika tidak ada penimpaan kredensial-dan-pembaca maupun default pembaca yang memilih perilaku.",
      "overridesHelp": "Gunakan hanya jika satu kredensial harus berperilaku berbeda pada satu pembaca. Penimpaan pasangan diutamakan daripada default kredensial; penimpaan yatim tetap terlihat tetapi tidak dapat memberikan wewenang.",
      "retiredHelp": "Pembaca ini dipertahankan untuk audit dan visibilitas kebijakan yatim. Pembaca ini tidak dapat mengidentifikasi, mengotorisasi, mendaftarkan, atau menjalankan tindakan.",
      "pairHelp": "Pengecualian ini hanya berlaku untuk kredensial dan pembaca yang disebutkan di atas. Hapus untuk kembali ke default kredensial.",
      "openEsphomeManager": "Buka Pengelola ESPHome",
      "labels": {
        "growStatus": "Modul Grow",
        "desiredMethod": "Metode yang diinginkan",
        "expectedFirmware": "Firmware yang diharapkan",
        "observedFirmware": "Firmware yang teramati"
      },
      "readiness": {
        "ready": "Siap untuk pendaftaran",
        "notReady": "Belum siap untuk pendaftaran"
      },
      "chooseExactBinding": "Pilih Pengikatan Pembaca yang tepat",
      "availableUnlinked": "Pembaca ESPHome Tersedia / Tidak Tertaut",
      "physicalManagedByEsphome": "Pembaca fisik dikelola oleh Pengelola ESPHome",
      "exactBindingRequired": "Pilih Pengikatan Pembaca saat ini dengan identitas pembaca terverifikasi sebelum memulai pendaftaran sidik jari.",
      "availableUnlinkedHelp": "Tinjau pembaca ESPHome terkelola yang tidak tertaut ke Pengikatan Pembaca saat ini, perlu perbaikan siklus hidup, atau offline.",
      "physicalManagedByEsphomeHelp": "Firmware, keamanan modul, pemulihan, penggantian, dan diagnostik perangkat keras dikendalikan di Pengelola ESPHome. Pengelola Kredensial hanya mengelola pengikatan logis dan pendaftaran.",
      "templatePolicy": "Templat yang ada",
      "chooseAdoptUser": "Pilih pengguna pemilik sidik jari ini",
      "templatePolicyAdoptConfirm": "Adopsi templat yang cocok",
      "templatePolicyFresh": "Daftarkan ke slot kosong berikutnya",
      "templatePolicyErase": "Hapus templat dan daftarkan baru",
      "templatePolicyAdopt": "Pertahankan dan adopsi templat yang ada (kecocokan langsung)",
      "templatePolicyAdoptMatched": "Slot {{slot}} cocok. Pilih pengguna dan label. Nomor slot saja tidak menetapkan kepemilikan.",
      "templatePolicyHelp": "Adopsi kecocokan langsung hanya setelah slot yang cocok ditampilkan; nomor slot tidak pernah menetapkan kepemilikan. Menghapus akan menghapus setiap templat di modul, termasuk sidik jari yang sudah ditetapkan ke pengguna.",
      "templateInventory": "Inventaris modul fisik: {{occupied}} terisi dari {{capacity}} slot.",
      "policySummary": "Perilaku: {{behavior}} · Verifikasi: {{verification}} · Wewenang maks: {{capability}}"
    },
    "test": {
      "ready": "Siap",
      "needsAttention": "Perlu perhatian",
      "testing": "Menguji…",
      "title": "Uji tag dan sidik jari",
      "help": "Uji ini menentukan kesiapan pengenalan dan kebijakan efektif. Uji ini tidak pernah mendaftarkan kredensial atau mengoperasikan alarm.",
      "scanHelp": "Pindai tag atau jari untuk melihat apakah dikenali. Selama uji, pemindaian di pembaca ini hanya menampilkan hasil di sini. Pemindaian tidak mengendalikan alarm. Pembaca lain bekerja seperti biasa.",
      "start": "Mulai uji",
      "stop": "Hentikan uji",
      "waiting": "Menunggu pemindaian. Sisa waktu: {{time}}",
      "ended": "Uji telah berakhir.",
      "endedArmed": "Uji berakhir karena alarm tidak lagi dalam keadaan tidak siaga. Pemindaian kembali bekerja seperti biasa.",
      "withoutScan": "Periksa tanpa memindai",
      "recognized": "Dikenali",
      "notRecognized": "Tidak dikenali",
      "refused": "Dikenali, tetapi ditolak",
      "outcome": "Dalam penggunaan normal: {{result}}",
      "failed": "Uji pemindaian tidak dapat dimulai atau diperbarui.",
      "reasons": {
        "credentialDisabled": "Kredensial ini dinonaktifkan.",
        "userDisabled": "Akun orang ini dinonaktifkan.",
        "access": "Akses orang ini sedang tidak berlaku.",
        "credentialKind": "Pembaca ini tidak menerima jenis kredensial ini.",
        "role": "Peran orang ini tidak diizinkan di pembaca ini.",
        "credentialReader": "Kredensial ini tidak diizinkan di pembaca ini.",
        "reader": "Pembaca ini dinonaktifkan atau kurang tepercaya.",
        "action": "Tindakan ini tidak diizinkan atau belum diatur.",
        "tagContent": "Isi tag telah berubah atau tidak dapat diperiksa.",
        "fingerprintModule": "Modul sidik jari tidak dapat memverifikasi pemindaian ini.",
        "tagReader": "Tag ini belum disiapkan untuk pembaca ini.",
        "tagLimits": "Tag ini tidak bisa digunakan sekarang. Periksa hari, jam, dan hari terakhirnya di Resep."
      }
    },
    "help": {
      "policy": "Kebijakan",
      "troubleshooting": "Pemecahan masalah",
      "present": "Tunjukkan",
      "security": "Keamanan",
      "ownership": "Kepemilikan",
      "flow": "Cara kerjanya",
      "applyPolicy": "Terapkan kebijakan",
      "flowTitle": "Alur kredensial",
      "topics": "Topik bantuan Pengelola Kredensial",
      "presentHelp": "Pembaca melaporkan alias kredensial.",
      "verifyHelp": "RUBISE menentukan penggunanya dan memeriksa aksesnya.",
      "applyPolicyHelp": "Penimpaan, default pembaca, lalu cadangan yang aman.",
      "troubleshootingHelp": "Gunakan Uji untuk memastikan pengenalan dan kebijakan efektif tanpa menyiagakan atau mematikan siaga. Konfigurasikan transpor ESPHome dan MQTT dari panelnya masing-masing. Pembaca yang dihapus tetap terlihat untuk audit sampai dilupakan secara eksplisit.",
      "verify": "Verifikasi"
    },
    "activity": {
      "loading": "Memuat…",
      "title": "Aktivitas kredensial",
      "records": "{{count}} catatan · halaman {{page}} dari {{pages}}",
      "cleanupHelp": "Tindakan pembersihan memerlukan PIN admin dan otorisasi Kunci Konfigurasi. Hapus yang difilter memerlukan setidaknya satu filter aktif.",
      "entry": "Aktivitas kredensial",
      "actions": {
        "credential_authenticated": "Kredensial diterima",
        "credential_denied": "Kredensial ditolak",
        "credential_identity_denied": "Kredensial ditolak",
        "credential_identity_seen": "Kredensial dikenali",
        "credential_identity_missing": "Kredensial tidak dikenal",
        "credential_identity_unknown_reader": "Pemindaian dari pembaca tidak dikenal",
        "credential_identity_created": "Kredensial dibuat",
        "credential_identity_deleted": "Kredensial dihapus",
        "credential_alias_added": "Alias ditambahkan",
        "credential_alias_deleted": "Alias dihapus",
        "credential_alias_revoked": "Alias dicabut",
        "credential_removed": "Kredensial dihapus",
        "credential_authorization_defaults_changed": "Default otorisasi diubah",
        "credential_enrollment_started": "Pendaftaran dimulai",
        "credential_enrollment_scan_captured": "Pemindaian pendaftaran diambil",
        "credential_enrollment_verified": "Pendaftaran diverifikasi",
        "credential_enrollment_completed": "Pendaftaran selesai",
        "credential_enrollment_cancelled": "Pendaftaran dibatalkan",
        "credential_enrollment_failed": "Pendaftaran gagal",
        "credential_enrollment_confirmation_failed": "Konfirmasi pendaftaran gagal",
        "credential_enrollment_duplicate": "Kredensial sudah terdaftar",
        "credential_enrollment_mismatch": "Pemindaian pendaftaran tidak cocok",
        "credential_enrollment_wrong_device": "Pemindaian dari pembaca yang salah",
        "credential_enrollment_inventory_rejected": "Inventaris pembaca ditolak",
        "credential_enrollment_event_ignored": "Peristiwa pendaftaran diabaikan",
        "credential_enrollment_changed": "Pendaftaran berubah",
        "credential_enrollment_update": "Pendaftaran diperbarui",
        "credential_session_started": "Otorisasi dimulai",
        "credential_session_consumed": "Otorisasi digunakan",
        "credential_session_denied": "Otorisasi ditolak",
        "credential_session_expired": "Otorisasi kedaluwarsa",
        "credential_session_invalidated": "Otorisasi dibatalkan",
        "credential_session_absent": "Tidak ada otorisasi aktif",
        "credential_issuance_prepared": "Penerbitan kredensial disiapkan",
        "credential_issuance_cancelled": "Penerbitan kredensial dibatalkan",
        "credential_issued": "Kredensial diterbitkan",
        "fingerprint_backend_mapping_removed": "Pemetaan sidik jari dihapus",
        "fingerprint_delete_requested": "Penghapusan sidik jari diminta",
        "credential_scan_test_started": "Uji pemindaian dimulai",
        "credential_scan_test_ended": "Uji pemindaian berakhir",
        "tag_run": "Tag digunakan"
      },
      "results": {
        "success": "Berhasil",
        "failure": "Gagal",
        "denied": "Ditolak",
        "accepted": "Diterima",
        "failed": "Gagal",
        "info": "Info",
        "pending": "Tertunda",
        "cancelled": "Dibatalkan"
      }
    },
    "add": {
      "failed": "Kredensial tidak dapat dibuat.",
      "help": "Buat kredensial logis terlebih dahulu. Kredensial tetap tidak aktif sampai Anda mendaftarkan atau menautkan alias pembaca."
    },
    "discovery": {
      "notAdded": "Belum ditambahkan",
      "added": "Ditambahkan",
      "add": "Tambah nonaktif",
      "deviceId": "ID perangkat Home Assistant",
      "title": "Temukan pembaca",
      "scanning": "Mencari pembaca…",
      "scan": "Temukan pembaca yang mungkin",
      "showAll": "Tampilkan semua perangkat HA",
      "unknownIntegration": "Integrasi tidak dikenal",
      "manual": "Lanjutan: tambah berdasarkan ID perangkat Home Assistant",
      "help": "Temukan perangkat Home Assistant yang memancarkan peristiwa tag_scanned dan pembaca ESPHome terkelola. Pembaca baru dimulai dalam keadaan nonaktif dan Hanya identifikasi. Pembaca Home Assistant juga dapat dipelajari dengan aman saat pemindaian pertamanya tiba.",
      "working": "Memproses…",
      "actions": {
        "enable": "Aktifkan pembaca",
        "restore": "Pulihkan pembaca",
        "open": "Buka pembaca",
        "diagnose": "Diagnosis pembaca",
        "add_to_reader_bindings": "Tambahkan ke Pengikatan Pembaca",
        "forget_and_add": "Lupakan penekanan dan tambahkan",
        "retire_and_add": "Pensiunkan pengikatan usang dan tambahkan"
      },
      "states": {
        "not_registered": "Tidak terdaftar",
        "active_current": "Pengikatan saat ini",
        "offline": "Pembaca offline",
        "stale_incarnation": "Inkarnasi pembaca usang",
        "suppressed": "Penemuan ulang ditekan",
        "disabled_current": "Pengikatan saat ini dinonaktifkan",
        "excluded_current": "Pengikatan saat ini dikecualikan"
      },
      "actionFailed": "Tindakan siklus hidup pembaca tidak dapat diselesaikan.",
      "noEsphomeReaders": "Tidak ditemukan pembaca kredensial ESPHome yang tersedia atau tidak tertaut."
    },
    "defaults": {
      "title": "Default kredensial",
      "help": "Pilih apa yang biasanya dilakukan setiap kredensial pada setiap pembaca yang kompatibel. Penimpaan khusus kredensial-dan-pembaca tetap diutamakan."
    },
    "scope": {
      "manualCompatibility": "Lanjutan: ID kontrol lama atau eksternal",
      "selectedHelp": "Hanya kontrol RUBISE atau Home Assistant yang dicentang yang dapat memakai otorisasi.",
      "anyHelp": "Kontrol alarm interaktif RUBISE atau Home Assistant yang didukung dapat memakainya. Otomatisasi latar belakang dan operasi administratif tetap dikecualikan.",
      "linkedHelp": "Hanya kontrol yang terhubung secara fisik atau logis ke pembaca ini yang dapat memakai otorisasi. Pembaca terkelola khusus terhubung ke kontrol alarm interaktif bawaan RUBISE; panel alarm terkelola terhubung ke dirinya sendiri. Untuk pembaca lain yang tidak terhubung, gunakan Kontrol terpilih."
    },
    "policy": {
      "inheritHelp": "Gunakan kebijakan berikutnya yang dikonfigurasi dalam rantai prioritas.",
      "identifyHelp": "Catat siapa yang menunjukkan kredensial, tetapi jangan mengotorisasi atau mengoperasikan alarm.",
      "authenticateHelp": "Buat otorisasi singkat sekali pakai untuk tindakan alarm interaktif berikutnya yang memenuhi syarat.",
      "directHelp": "Langsung minta tindakan alarm yang dikonfigurasi setelah semua pemeriksaan akses dan pembaca lolos."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Firmware ini memakai alur flash ulang terlindungi. Buka definisi ESPHome Builder yang tertaut, selesaikan tahap flash yang ditunjukkan, lalu kembali ke sini setelah pembaca tersambung kembali.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Tindakan tertunda",
        "component_failed": "Komponen gagal",
        "firmware_manifest_unavailable": "Manifes tidak ada",
        "firmware_mismatch": "Firmware tidak cocok",
        "native_stage2_required": "Perlu tahap 2",
        "native_stage2_ready": "Terlindungi native",
        "protected_verified": "Terlindungi",
        "unprotected": "Tidak terlindungi",
        "provisioning_required": "Perlu pengaturan",
        "recovery_required": "Perlu pemulihan",
        "inventory_mismatch": "Inventaris tidak cocok",
        "replacement_suspected": "Dugaan penggantian",
        "provisioning": "Memprovisikan",
        "verification_unavailable": "Verifikasi tidak tersedia",
        "disabling": "Menonaktifkan",
        "revision_stale": "Coba Pulihkan lagi",
        "preview_required": "Buka Pulihkan lagi",
        "service_rejected": "Tindakan ditolak"
      },
      "working": "Memproses…",
      "actions": {
        "verify": "Verifikasi sekarang",
        "provision": "Atur pembaca",
        "replace": "Ganti modul",
        "recover": "Pulihkan",
        "disable": "Nonaktifkan perlindungan",
        "refreshStatus": "Segarkan status firmware",
        "setup_new": "Atur modul ini",
        "verifyCredentials": "Verifikasi kredensial",
        "restore_credentials": "Pulihkan kredensial",
        "enterCredentials": "Masukkan kredensial otorisasi modul",
        "useFactoryProfile": "Gunakan profil pabrik Grow standar",
        "recoverExisting": "Pulihkan modul yang ada",
        "reconnectExisting": "Sambungkan kembali modul yang ada",
        "delete_slot": "Hapus slot",
        "manageSlots": "Kelola slot tersimpan",
        "reviewSlots": "Tinjau sidik jari tersimpan",
        "setup_with_templates": "Atur dan tinjau templat",
        "reconnect_existing": "Sambungkan kembali modul terdaftar"
      },
      "dialogTitles": {
        "replace": "Ganti modul sidik jari",
        "recover": "Atur atau perbaiki pembaca sidik jari",
        "disable": "Nonaktifkan perlindungan sidik jari",
        "provision": "Amankan modul sidik jari",
        "verify": "Verifikasi modul sidik jari",
        "setup_new": "Lindungi dan atur modul",
        "restore_credentials": "Pulihkan kredensial modul terverifikasi",
        "restore_credentials_input": "Masukkan kredensial otorisasi modul",
        "slots": "Slot sidik jari tersimpan",
        "delete_slot": "Hapus slot sidik jari tersimpan",
        "setup_with_templates": "Atur dan tinjau sidik jari tersimpan",
        "reconnect_existing": "Sambungkan kembali modul sidik jari terdaftar"
      },
      "title": "Perlindungan modul sidik jari",
      "failure": "Pemeriksaan perlindungan gagal: {{reason}}",
      "states": {
        "offline": "Pembaca sidik jari offline.",
        "action_registration_pending": "Pembaca online tetapi tindakan Home Assistant yang diperlukan masih didaftarkan. Tunggu sebentar, lalu segarkan status firmware.",
        "component_failed": "Modul sidik jari tidak menjawab melalui UART. Sambungkan TX ESP32 ke RX modul dan RX ESP32 ke TX modul, dengan ground bersama dan 57.600 baud. Sinyal UART memakai logika 3,3 V, tetapi itu belum tentu tegangan suplai modul: sambungkan V+ modul ke tegangan yang diperlukan lembar datanya (biasanya 5 V untuk modul Grow optik 300 slot). Jangan menyambungkan TX ke TX.",
        "firmware_manifest_unavailable": "Pembaca belum menerbitkan manifes firmware yang kompatibel.",
        "firmware_mismatch": "Firmware langsung tidak cocok dengan metode keamanan sidik jari yang dikonfigurasi.",
        "native_stage2_required": "Perlindungan native tahap 1 terpasang. Flash tahap 2 sebelum pendaftaran atau autentikasi.",
        "native_stage2_ready": "Perlindungan native dua-flash tahap 2 aktif.",
        "protected_verified": "Pembaca ini terikat pada modul sidik jari fisik yang terverifikasi.",
        "provisioning": "Keamanan modul sedang diprovisikan. Otorisasi sidik jari tetap diblokir.",
        "unprotected": "Pengikatan modul dinonaktifkan. Modul lain dengan slot terisi yang cocok mungkin diterima.",
        "replacement_suspected": "Modul yang tersambung tidak membuktikan identitas yang diharapkan. Otorisasi sidik jari dikarantina.",
        "recovery_required": "Rahasia perlindungan lokal tidak tersedia atau operasi yang terputus memerlukan pemulihan administrator. Modul Grow tidak dapat diatur ulang melalui perangkat lunak tanpa kata sandi saat ini yang valid; gunakan pemulihan vendor yang terdokumentasi atau ganti modul jika tidak ada kandidat dalam vault yang mengautentikasi.",
        "inventory_mismatch": "Inventaris slot modul berubah tanpa diduga. Tinjau modul sebelum memulihkan akses sidik jari.",
        "provisioning_required": "Perlindungan diaktifkan tetapi modul fisik harus diamankan sebelum sidik jari dapat mengotorisasi tindakan.",
        "verification_unavailable": "Verifikasi modul terakhir tidak dapat diselesaikan. Gunakan Pulihkan sebelum memakai sidik jari.",
        "disabling": "Modul sedang diatur ulang ke nilai keamanan pabrik. Otorisasi sidik jari tetap diblokir sampai perubahan disimpan secara tahan lama.",
        "esphome_entry_unavailable": "Entri integrasi ESPHome pembaca tidak dimuat. Muat ulang dan pastikan node tersambung kembali.",
        "firmware_update_required": "Firmware yang terpasang tidak dapat menjawab permintaan status sidik jari sesuai permintaan. Flash ulang dengan definisi RUBISE terbaru.",
        "firmware_response_timeout": "RUBISE meminta manifes firmware baru, tetapi pembaca tidak menjawab tepat waktu. Periksa izin tindakan HA, konektivitas, dan tindakan status yang dihasilkan.",
        "ha_actions_disabled": "Home Assistant memblokir tindakan yang dikirim perangkat ESPHome ini. Buka Pengaturan > Perangkat & layanan > ESPHome, buka konfigurasi perangkat ini, dan aktifkan ‘Izinkan perangkat melakukan tindakan Home Assistant’.",
        "ha_actions_unknown": "RUBISE tidak dapat memverifikasi izin tindakan Home Assistant untuk perangkat ESPHome ini. Pastikan entri integrasi ESPHome-nya masih memiliki perangkat terkelola, dimuat, dan mengizinkan tindakan Home Assistant.",
        "unknown": "Kesiapan sidik jari belum dikonfirmasi. Segarkan atau diagnosis pembaca di Pengelola ESPHome.",
        "preview_required": "Konfirmasi ini kedaluwarsa atau tidak lagi cocok dengan pembaca. Mulai tindakan lagi dari kartu pembaca saat ini.",
        "service_rejected": "Home Assistant menolak payload tindakan sidik jari. Muat ulang RUBISE dan coba Pulihkan lagi. Jika berlanjut, flash ulang YAML pembaca.",
        "revision_stale": "Konfigurasi pembaca berubah setelah konfirmasi ini dibuka. Tinjau status saat ini dan mulai tindakan lagi.",
        "verification_required": "Firmware tersambung, tetapi kredensial modul dalam vault belum diautentikasi pada sesi boot ini. Gunakan Pulihkan."
      },
      "freshEnrollmentRequired": "Setiap sidik jari harus didaftarkan ulang pada modul pengganti. Nomor slot yang ada tidak dipercaya.",
      "previews": {
        "replace": "RUBISE akan membuat generasi pengikatan modul baru. Semua kredensial sidik jari sebelumnya akan ditangguhkan dan memerlukan pendaftaran baru.",
        "verify": "RUBISE akan mengautentikasi modul saat ini dan membandingkan kapasitas, tingkat keamanan, dan inventaris slot lengkapnya dengan catatan terlindungi.",
        "recover": "RUBISE akan mencoba terlebih dahulu rahasia saat ini, pasangan tahap parsial yang tersimpan, dan entri pemulihan lokal yang tidak dikarantina yang tersisa dari operasi yang terputus. Pemeriksaan ini hanya baca; NVM modul diubah hanya setelah salah satunya terautentikasi. Sidik jari tetap diblokir sampai verifikasi akhir berhasil.",
        "provision": "RUBISE akan mempertahankan templat yang ada secara fisik, menetapkan kata sandi dan alamat modul pribadi, memverifikasi inventaris slot, dan mengikat kredensial ke modul ini.",
        "disable": "RUBISE akan mengautentikasi modul saat ini, mengatur ulang kata sandi dan alamatnya ke default pabrik, lalu mengizinkan pencocokan lama berbasis slot saja. Ini mengurangi perlindungan penggantian.",
        "restore_credentials_input": "Masukkan kata sandi dan alamat saat ini yang dikenal. RUBISE melakukan autentikasi baca-saja dan verifikasi inventaris sebelum menawarkan untuk menyimpan apa pun.",
        "setup_new": "Modul kosong ini terautentikasi dengan profil pabrik yang dikenal. Konfirmasi sebelum RUBISE membuat generasi pengikatan baru dan memasang kredensial perlindungan acak.",
        "restore_credentials": "Tuple otorisasi yang dikirim terautentikasi pada sesi boot saat ini. Konfirmasi hasil yang disamarkan sebelum memulihkan entri vault terenkripsi atau melindungi modul kosong.",
        "delete_slot": "Tinjau templat fisik yang tidak terikat ini sebelum menghapusnya. Kredensial yang terikat harus dihapus di Pengelola Kredensial.",
        "slots": "RUBISE akan mengautentikasi modul terlindungi dan membaca inventaris slot lengkapnya. Ini tidak mengubah modul.",
        "setup_with_templates": "Modul yang baru pertama kali terlihat ini terautentikasi dengan profil pabrik yang dikenal dan berisi sidik jari tersimpan. RUBISE akan melindunginya tanpa menghapus templat, lalu membuka tinjauan sidik jari tersimpan.",
        "reconnect_existing": "Inventaris modul yang terautentikasi pabrik cocok persis dengan pembaca terdaftar ini. RUBISE akan memulihkan tuple terlindungi yang ada dan mempertahankan pengikatan, generasi, dan penetapan kredensialnya."
      },
      "refreshingStatus": "Menyegarkan status firmware…",
      "statusReady": "Firmware pembaca sidik jari dan modul Grow siap untuk pendaftaran.",
      "credentials": {
        "address": "Alamat modul saat ini",
        "password": "Kata sandi modul saat ini",
        "addressHelp": "Tepat delapan digit heksadesimal. Alamat pabrik standar: FFFFFFFF.",
        "passwordHelp": "Tepat delapan digit heksadesimal. Diverifikasi sekali dan tidak pernah dikembalikan ke browser."
      },
      "appearsFactoryDefault": "Tampak bawaan pabrik",
      "inventoryCount": "Jumlah templat terverifikasi: {{count}}",
      "detection": {
        "unsupported": "Firmware ini tidak dapat melakukan pengaturan modul terlindungi.",
        "factory_empty": "Tampak bawaan pabrik dan kosong. Siap untuk pengaturan terlindungi.",
        "unreachable": "Modul tidak menjawab probe deteksi baca-saja yang dibatasi.",
        "known_protected": "Tuple otorisasi dalam vault yang ada mengautentikasi modul ini.",
        "ambiguous": "Modul menjawab secara tidak konsisten. Periksa diagnostik sebelum mengubah keamanan.",
        "credentials_required": "Modul berkomunikasi, tetapi tidak ada tuple otorisasi yang dikenal RUBISE yang mengautentikasinya.",
        "factory_with_templates": "Kredensial pabrik berhasil diautentikasi, tetapi templat ada. Pengaturan diblokir menunggu tinjauan penggantian atau adopsi.",
        "known_recoverable": "Tuple otorisasi tersimpan untuk pengikatan modul yang sama mengautentikasinya. Pemulihan mempertahankan templat, slot, generasi, dan pengikatan kredensialnya."
      },
      "credentialResults": {
        "restore_known_binding": "Kredensial cocok dengan pengikatan modul tepercaya pembaca ini.",
        "setup_empty": "Kredensial mengautentikasi modul kosong. RUBISE akan menggantinya dengan kredensial terlindungi yang baru.",
        "inventory_review_required": "Kredensial berhasil diautentikasi, tetapi inventaris tidak dapat mewarisi pengikatan ini. Gunakan penggantian atau tinjauan adopsi."
      },
      "credentialsAcknowledgement": "Simpan kredensial ini hanya setelah autentikasi langsung dan verifikasi inventaris berhasil.",
      "credentialsRestored": "Kredensial otorisasi modul telah diverifikasi dan dipulihkan. Segarkan kesiapan sebelum pendaftaran.",
      "setupAcknowledgement": "Saya memahami modul akan dikunci ke instalasi RUBISE ini sampai perlindungan dinonaktifkan secara online.",
      "freshEnrollmentAcknowledgement": "Saya memahami pengikatan sidik jari sebelumnya akan ditangguhkan dan setiap sidik jari harus didaftarkan ulang.",
      "setupWarnings": "Perangkat keras Grow tidak dapat membuktikan bahwa modul benar-benar baru. RUBISE akan mengubah kata sandi dan alamat modul ini secara permanen, dan kredensial baru hanya akan ada di vault lokal terenkripsi. Konfigurasi bawaan atau default pabrik tidak dapat memakainya selama perlindungan diaktifkan. Nonaktifkan perlindungan saat modul online sebelum memindahkannya ke pengendali lain. Kehilangan vault dan kredensial modul sekaligus mungkin memerlukan pemulihan dari vendor atau penggantian modul. Pengaturan tidak mendaftarkan atau menghapus templat sidik jari.",
      "slots": {
        "delete": "Hapus",
        "slot": "Slot {{slot}}",
        "empty": "{{count}} slot kosong",
        "identifyAssign": "Identifikasi dan tetapkan",
        "bindingSummary": "{{bound}} terikat · {{unbound}} tidak terikat",
        "unbound": "Templat fisik tidak terikat",
        "summary": "{{occupied}} dari {{capacity}} slot terisi",
        "none": "Modul tidak memiliki templat sidik jari tersimpan.",
        "bound": "Terikat ke {{name}}. Hapus di Pengelola Kredensial.",
        "deleted": "Slot sidik jari tersimpan dihapus dan inventaris terverifikasi diperbarui.",
        "deleteWarning": "Hapus templat sidik jari yang tersimpan di slot fisik {{slot}}? Tindakan ini tidak dapat dibatalkan."
      },
      "uiStates": {
        "ready": "Siap",
        "checking": "Memeriksa modul",
        "reviewTemplates": "Tinjau sidik jari tersimpan",
        "reconnecting": "Menyambung kembali otomatis",
        "replacementRequired": "Tinjauan penggantian diperlukan",
        "reconnectRequired": "Konfirmasi penyambungan kembali diperlukan"
      },
      "reconciliation": {
        "ready": "Modul diverifikasi secara otomatis.",
        "recovered": "Perlindungan modul yang terputus dipulihkan secara otomatis.",
        "factory_empty": "Modul ini tampak bawaan pabrik dan siap diatur.",
        "unreachable": "Modul tidak menjawab pemeriksaan otorisasi yang dibatasi.",
        "ambiguous": "Modul menjawab, tetapi statusnya tidak dapat diklasifikasikan dengan aman.",
        "disable_completed": "Operasi penonaktifan perlindungan yang terputus selesai secara otomatis.",
        "inventory_mismatch": "Inventaris sidik jari tersimpan tidak cocok dengan modul terdaftar ini.",
        "credentials_required": "Modul berkomunikasi, tetapi tidak ada tuple otorisasi yang dikenal yang mengautentikasi.",
        "factory_with_templates": "Modul ini tampak bawaan pabrik dan berisi sidik jari tersimpan yang perlu ditinjau.",
        "factory_reconnect_required": "Modul terdaftar memakai otorisasi pabrik dan memerlukan konfirmasi penyambungan kembali.",
        "known_protected": "Tuple otorisasi RUBISE yang terdaftar terautentikasi.",
        "unsupported": "Firmware yang terpasang tidak mendukung alur rekonsiliasi ini.",
        "known_recoverable": "Kredensial pemulihan tersimpan terautentikasi. Konfirmasi pemulihan sebelum memakai pembaca ini."
      }
    },
    "companion": {
      "unassigned": "Belum ditetapkan",
      "assignedUser": "Pengguna RUBISE yang ditetapkan",
      "chooseUser": "Pilih pengguna",
      "status": {
        "ready": "Siap",
        "notReady": "Belum siap"
      },
      "actions": {
        "disarm": "Matikan siaga",
        "arm_home": "Siagakan di rumah",
        "arm_away": "Siagakan keluar",
        "arm_night": "Siagakan malam",
        "arm_vacation": "Siagakan liburan",
        "arm_custom_bypass": "Siagakan bypass kustom"
      },
      "profiles": {
        "personal": "Pribadi",
        "notification_only": "Hanya Notifikasi",
        "shared_alarm_interface": "Panel Alarm"
      },
      "capabilities": {
        "supported": "Didukung",
        "unsupported": "Tidak didukung",
        "unknown": "Kemampuan tidak diketahui"
      },
      "check": "Periksa kesiapan",
      "reason": "Kesiapan: {{reason}}",
      "configure": "Konfigurasikan keamanan",
      "usageProfile": "Profil penggunaan perangkat",
      "actionOverrides": "Penimpaan per tindakan",
      "dialogTitle": "Tindakan aman — {{name}}",
      "policies": {
        "inherit": "Warisi kebijakan global",
        "secure_device": "Persetujuan perangkat aman",
        "secure_device_with_pin_fallback": "Perangkat aman, dengan cadangan PIN",
        "rubise_pin": "PIN RUBISE"
      },
      "secureApproval": "Persetujuan perangkat aman",
      "title": "Perangkat Companion pribadi",
      "pinFallback": "Izinkan cadangan PIN RUBISE",
      "ready": "Persetujuan perangkat aman siap.",
      "saved": "Keamanan perangkat Companion disimpan.",
      "notReady": "Persetujuan perangkat aman belum siap: {{reason}}.",
      "profileHelp": {
        "notification_only": "Hanya menerima notifikasi dan tidak dapat menyetujui tindakan terlindungi.",
        "personal": "Perangkat yang dikendalikan satu pengguna yang ditetapkan. Memenuhi syarat untuk persetujuan perangkat aman.",
        "shared_alarm_interface": "Kontrol alarm bersama. Dapat menerima notifikasi tetapi tidak dapat mewakili satu pengguna untuk persetujuan aman."
      },
      "empty": "Tidak ada target notifikasi Companion App yang terdaftar. Temukan satu dari Perangkat terlebih dahulu.",
      "sosUnchanged": "Pengakuan dan penghapusan SOS tetap memakai PIN RUBISE dan kebijakan perangkat tepercaya yang ada; pengaturan ini tidak memperluas wewenang SOS.",
      "securityWarning": "Tetapkan hanya perangkat pribadi yang dikendalikan pengguna ini. Tablet alarm bersama dan perangkat khusus notifikasi tidak dapat menyetujui tindakan terlindungi.",
      "pinFallbackHelp": "Hasilkan tindakan PIN yang ada saat persetujuan aman tidak dapat ditawarkan dengan aman. Ketidakcocokan keamanan atau pemutaran ulang tidak pernah beralih ke cadangan setelah tombol diketuk.",
      "secureApprovalHelp": "Izinkan perangkat pribadi ini menyetujui tindakan notifikasi yang memenuhi syarat setelah autentikasi perangkat. Izin ini sekali pakai, berumur singkat, dan terikat pada perangkat, pengguna, tindakan, dan insiden ini.",
      "description": "Tetapkan target notifikasi Companion App tepercaya ke pengguna RUBISE dan pilih cara tindakan alarm yang dilindungi disetujui. Pengelola Kredensial adalah sumber kebenaran untuk hubungan keamanan ini.",
      "unassign": "Batalkan penetapan perangkat",
      "defaultPolicy": "Kebijakan tindakan terlindungi default",
      "userSummary": "{{count}} perangkat Companion ditetapkan"
    },
    "errors": {
      "haReaderAddFailed": "Pembaca Home Assistant tidak dapat ditambahkan.",
      "defaultsSaveFailed": "Default kredensial tidak dapat disimpan.",
      "activityLoadFailed": "Aktivitas kredensial tidak dapat dimuat.",
      "readerPolicySaveFailed": "Kebijakan pembaca kredensial tidak dapat disimpan.",
      "readerRestoreFailed": "Pembaca kredensial tidak dapat dipulihkan.",
      "enrollmentFailed": "Pendaftaran kredensial tidak dapat diselesaikan.",
      "bindingSaveFailed": "Pengikatan pembaca kredensial tidak dapat disimpan.",
      "haDiscoveryFailed": "Penemuan pembaca Home Assistant tidak dapat diselesaikan.",
      "esphomeDiscoveryFailed": "Penemuan pembaca ESPHome tidak dapat diselesaikan.",
      "policyTestFailed": "Uji kebijakan kredensial tidak dapat diselesaikan.",
      "bindingRemoveFailed": "Pengikatan pembaca kredensial tidak dapat dihapus.",
      "activityCleanupFailed": "Pembersihan aktivitas kredensial tidak dapat diselesaikan.",
      "fingerprintPreviewFailed": "Pratinjau perlindungan sidik jari tidak dapat dimuat.",
      "enrollmentStatusFailed": "Status pendaftaran kredensial tidak dapat disegarkan.",
      "fingerprintOperationFailed": "Operasi perlindungan sidik jari tidak dapat diselesaikan.",
      "readerLifecycleFailed": "Perubahan siklus hidup pembaca kredensial tidak dapat diselesaikan.",
      "alarm_not_disarmed": "Matikan siaga alarm sebelum memulai uji.",
      "test_busy": "Uji lain atau pendaftaran sedang berjalan. Coba lagi setelah selesai."
    },
    "capability": {
      "untrusted": "Tidak tepercaya",
      "identity_only": "Hanya identifikasi",
      "authentication": "Autentikasi",
      "direct_action": "Tindakan langsung"
    },
    "actionTags": {
      "title": "Tag yang menjalankan tindakan",
      "count_one": "{{count}} tag",
      "count": "{{count}} tag",
      "edit": "Edit di Resep",
      "purpose": "Untuk apa?",
      "person": "Menunjukkan siapa seseorang",
      "personHelp": "Tag, kartu, atau jari yang menyiagakan dan menonaktifkan alarm atas nama orang itu.",
      "actions": "Menjalankan tindakan",
      "actionsHelp": "Stiker atau kode yang mematikan lampu, menyiagakan mode Malam, dan lainnya. Anda menyiapkannya di Resep.",
      "homeAssistantTitle": "Tag Home Assistant",
      "homeAssistantHelp": "RUBISE tidak punya pengaturan untuk tag ini. Home Assistant mungkin sudah memakainya dalam otomatisasi.",
      "giveActions": "Beri tindakan",
      "makePersonal": "Jadikan pribadi",
      "open": "Tampilkan tag ini",
      "loadFailed": "Tag Home Assistant tidak dapat dimuat.",
      "labelFailed": "Label tidak dapat dibuka."
    }
  },
  "mqttReliability": {
    "queueDepth": "Pesan dalam antrean",
    "overflow": "Pesan yang dibuang",
    "expired": "Perintah kedaluwarsa",
    "duplicates": "Perintah duplikat",
    "retainedState": "Status broker tersimpan",
    "retainedPolicy": "Pembacaan broker tersimpan",
    "ignore": "Abaikan pembacaan tersimpan",
    "cleanup": "Pembersihan topik tertunda",
    "state_only": "Tampilkan status tersimpan saja",
    "trigger": "Izinkan pembacaan tersimpan memicu tindakan"
  },
  "cameras": {
    "previewOff": "Pratinjau otomatis nonaktif",
    "genericMediaOnly": "Generic Camera menerbitkan video, bukan peristiwa deteksi. Status kamera 'idle' tidak menandakan gerakan atau orang. Tambahkan sumber deteksi vendor atau ONVIF, atau pilih entitas HA yang sudah ada di bawah.",
    "availableDetectionSources": "Sumber deteksi Home Assistant",
    "chooseDetectionSource": "Pilih sumber deteksi",
    "sameDevice": "Perangkat yang sama",
    "sameDeviceSources": "sumber yang belum dipetakan pada perangkat HA ini",
    "noPublishedSources": "Home Assistant belum menerbitkan entitas deteksi apa pun. Umpan kamera saja tidak dapat memberikan deteksi orang.",
    "catalogSafety": "Sumber baru dimulai hanya untuk diagnostik. Pilih sumber orang yang tepat dan zona alarm sebelum mengaktifkan penggunaan alarm.",
    "refreshPartial": "Perubahan mungkin sudah tersimpan, tetapi status kamera tidak dapat disegarkan. Segarkan halaman sebelum mencoba lagi.",
    "snapshotSourceFailed": "Home Assistant tidak dapat mengambil gambar diam. Periksa URL Gambar Diam atau sumber stream kamera di Home Assistant.",
    "snapshotNotSupported": "Kamera ini tidak memiliki sumber snapshot yang berfungsi. Konfigurasikan penyedia gambar diam di Home Assistant atau gunakan snapshot ONVIF.",
    "attention": "Perlu perhatian",
    "available": "Tersedia",
    "unavailable": "Tidak tersedia",
    "configure": "Konfigurasikan",
    "save": "Simpan",
    "close": "Tutup",
    "enable": "Aktifkan",
    "disable": "Nonaktifkan",
    "exclude": "Kecualikan",
    "restore": "Pulihkan",
    "forget": "Hapus",
    "reconcile": "Segarkan kemampuan",
    "lifecycle": {
      "managed": "Terkelola",
      "disabled": "Nonaktif",
      "excluded": "Dikecualikan"
    },
    "zone": "Zona",
    "destination": {
      "diagnostics": "Hanya diagnostik",
      "ignore": "Abaikan",
      "alert_only": "Hanya peringatan",
      "alarm_sensor": "Sensor Alarm"
    },
    "type": {
      "motion": "Gerakan",
      "occupancy": "Hunian",
      "sound": "Suara",
      "tamper": "Sabotase",
      "custom": "Kustom",
      "pet": "Hewan peliharaan",
      "person": "Orang",
      "vehicle": "Kendaraan",
      "package": "Paket",
      "doorbell": "Bel pintu",
      "intrusion": "Penyusupan",
      "crying": "Bayi menangis",
      "glass_break": "Kaca pecah",
      "scene_change": "Perubahan adegan",
      "line_crossing": "Garis terlewati",
      "health_problem": "Masalah kamera"
    },
    "title": "Kamera",
    "onvif": {
      "up": "Miringkan ke atas",
      "zoom_in": "Perbesar",
      "username": "Nama pengguna",
      "password": "Kata sandi",
      "left": "Geser ke kiri",
      "zoom_out": "Perkecil",
      "right": "Geser ke kanan",
      "down": "Miringkan ke bawah",
      "port": "Port ONVIF",
      "add": "Tambah kamera",
      "topics": "topik peristiwa",
      "ptzAvailable": "PTZ tersedia",
      "profiles": "profil media",
      "test": "Uji koneksi",
      "select": "Gunakan kamera ini",
      "ptzUnavailable": "Tidak ada kemampuan PTZ",
      "probeReady": "Koneksi terverifikasi",
      "relink": "Tautkan ulang kamera ONVIF",
      "discover": "Temukan kamera lokal",
      "title": "Tambah kamera ONVIF langsung",
      "host": "Alamat IP kamera lokal",
      "name": "Nama tampilan (opsional)",
      "ptzControls": "Geser, miringkan, dan zoom kamera",
      "safeDefaults": "Topik peristiwa dimulai hanya untuk diagnostik. Pilih input alarm secara eksplisit setelah pendaftaran.",
      "clockProblem": "Jam kamera salah atau tidak dapat dibaca, sehingga RUBISE mengabaikan deteksinya. Atur tanggal dan waktu kamera, lalu periksa deteksi langsung.",
      "haTransportGuidance": "Di Home Assistant, buka Pengaturan > Perangkat & layanan > ONVIF > Konfigurasikan. Untuk Tapo C200, coba transpor RTSP UDP terlebih dahulu; multicast UDP juga mengirimkan peristiwa Orang dalam satu pengujian, sedangkan TCP/HTTP tidak. Transpor RTSP mengatur video, jadi verifikasi peristiwa Orang langsung untuk setiap kamera sebelum dipakai untuk alarm."
    },
    "stopTest": "Hentikan uji",
    "alertOnly": "Hanya peringatan",
    "working": "Memproses...",
    "openCamera": "Buka kamera",
    "name": "Nama kamera",
    "destinationLabel": "Penggunaan RUBISE",
    "add": "Kelola kamera",
    "takeSnapshot": "Ambil snapshot",
    "alarmSensors": "Sensor Kamera",
    "lastDetection": "Deteksi terakhir",
    "detectionType": "Jenis deteksi",
    "managed": "Kamera terkelola",
    "candidates": "Kamera Home Assistant",
    "test": "Uji deteksi",
    "group": {
      "home_assistant": "Kamera Home Assistant",
      "onvif": "Kamera ONVIF Langsung",
      "manual": "Kamera Generik / Manual",
      "unavailable": "Tidak Tersedia / Perlu Perbaikan"
    },
    "discover": "Temukan kamera",
    "noMedia": "Tidak ada entitas kamera",
    "detectionSource": "Entitas deteksi",
    "snapshotLoading": "Memuat snapshot",
    "addManual": "Tambah sumber kamera",
    "sourceEventType": "Jenis peristiwa sumber",
    "onvifTopic": "Topik peristiwa ONVIF",
    "keepZone": "Pertahankan zona saat ini",
    "detections": "Kanal deteksi",
    "mapTopic": "Tambahkan sebagai diagnostik",
    "testObserved": "Deteksi teramati",
    "addDetection": "Tambah sumber deteksi",
    "unknownTopics": "Topik ONVIF yang belum dipetakan",
    "snapshotAlt": "Snapshot pengaturan kamera",
    "saved": "Pengaturan kamera disimpan.",
    "identity": "Identitas sumber yang stabil",
    "empty": "Belum ada kamera yang dikelola.",
    "cameraEntity": "Entitas kamera Home Assistant (opsional)",
    "errors": {
      "onvif_ptz_busy": "Gerakan PTZ lain sedang berlangsung.",
      "onvif_credentials_invalid": "Masukkan nama pengguna dan kata sandi kamera.",
      "onvif_endpoint_invalid": "Masukkan host dan port ONVIF lokal yang valid.",
      "onvif_connect_timeout": "Kamera ONVIF tidak merespons tepat waktu.",
      "onvif_ptz_failed": "Perintah PTZ gagal. Deteksi tidak terpengaruh.",
      "onvif_endpoint_already_managed": "Endpoint ONVIF ini sudah dikelola oleh RUBISE.",
      "sensor_binding_conflict": "Entitas ini sudah diikat ke sensor terkelola lain.",
      "camera_zone_required": "Pilih zona sebelum memakai deteksi ini untuk alarm.",
      "camera_test_already_active": "Uji deteksi kamera sedang berjalan. Hentikan terlebih dahulu.",
      "onvif_discovery_failed": "Penemuan ONVIF gagal; masukkan alamat kamera secara manual.",
      "camera_detection_entity_missing": "Entitas deteksi saat ini tidak tersedia di Home Assistant.",
      "onvif_probe_busy": "Terlalu banyak uji koneksi kamera yang berjalan. Coba lagi sebentar lagi.",
      "onvif_ptz_unsupported": "Profil kamera ini tidak mendukung gerakan PTZ kontinu yang aman.",
      "camera_detection_source_conflict": "Sumber deteksi ini sudah ditetapkan ke kanal kamera lain.",
      "camera_save_failed": "Konfigurasi kamera tidak dapat disimpan. Tidak ada perubahan yang diterapkan.",
      "onvif_discovery_unavailable": "Penemuan ONVIF lokal tidak tersedia; masukkan alamat kamera secara manual.",
      "onvif_connect_failed": "Tidak dapat terhubung ke kamera ONVIF. Periksa alamat dan kredensialnya.",
      "camera_event_type_required": "Masukkan jenis peristiwa sumber yang tepat sebelum memakai peristiwa ini untuk peringatan atau alarm.",
      "onvif_already_in_home_assistant": "Kamera ONVIF ini sudah dikonfigurasi di Home Assistant. Gunakan entitas HA-nya.",
      "onvif_dependency_unavailable": "Pustaka ONVIF opsional tidak dapat dipasang. Deteksi kamera Home Assistant tidak terpengaruh.",
      "onvif_ptz_stop_failed": "Perintah berhenti PTZ gagal. Periksa posisi kamera; batas waktu di sisi perangkat seharusnya menghentikan gerakan."
    },
    "onvifItem": "Item peristiwa ONVIF (input persis, mis. ishuman)",
    "snapshotPrivacy": "Pratinjau pengaturan ini tidak disimpan oleh RUBISE.",
    "error": "Operasi kamera tidak dapat diselesaikan.",
    "snapshotUnavailable": "Home Assistant tidak menyediakan proxy snapshot untuk kamera ini.",
    "forgetConfirm": "Hapus kamera ini beserta kredensial ONVIF langsung yang tersimpan?",
    "snapshotFailed": "Permintaan snapshot gagal; deteksi kamera tidak terpengaruh.",
    "noDetections": "Tidak ada sumber deteksi yang dikonfigurasi. Tambahkan entitas Home Assistant yang didukung.",
    "discoveryUnavailable": "Penemuan kamera tidak tersedia. Deteksi kamera terkelola tetap aktif.",
    "intro": "Gunakan deteksi kamera sebagai sensor alarm dan peringatan. Home Assistant menangani video langsung.",
    "manualMediaNote": "Sumber khusus video tidak menyediakan deteksi. Ikat sensor biner atau entitas peristiwa untuk penggunaan alarm.",
    "monitor": "Pantau",
    "manage": "Kelola",
    "previous": "Sebelumnya",
    "next": "Berikutnya",
    "seconds": "detik",
    "off": "Mati",
    "detectedAt": "Terdeteksi",
    "capturedAt": "Diambil",
    "refreshPreview": "Segarkan gambar diam",
    "noPreview": "Belum ada pratinjau",
    "captureFailed": "Pengambilan gagal",
    "eventStills": "Gambar diam deteksi",
    "captureInterval": "Pratinjau otomatis",
    "noEventStills": "Tidak ada gambar diam deteksi",
    "captureQueued": "Pengambilan gambar diam diantrekan.",
    "eventStillAlt": "Gambar diam deteksi kamera",
    "captureOnDetection": "Ambil gambar diam pada deteksi ini",
    "actionsMore": "Tindakan lainnya",
    "overview": "Ikhtisar",
    "diagnostics": "Diagnostik",
    "useForAlerts": "Peringatan Sensor",
    "useForAlarm": "Pemicu alarm",
    "observedLive": "Aktivitas langsung teramati",
    "inferredType": "Jenis disimpulkan dari nama",
    "advertisedOnly": "Tersedia, belum teramati",
    "addOrRepairSource": "Tambah atau perbaiki sumber deteksi",
    "advancedSource": "Detail sumber dan pemetaan manual",
    "neverObserved": "Belum ada aktivitas deteksi yang tercatat",
    "motionWarning": "Gerakan umum dapat dipicu oleh serangga, hewan peliharaan, atau sensitivitas kamera. Verifikasi peristiwa nyata sebelum memakainya untuk alarm.",
    "access": "Akses seluler",
    "mobileControls": "Kontrol kamera seluler",
    "mobileAccess": "Siapa yang dapat melihat kamera ini",
    "mobileAccessModes": {
      "admin_only": "Hanya admin",
      "all": "Semua profil seluler",
      "restricted": "Hanya pengguna terpilih"
    },
    "mobileAccessAllow": "Pengguna yang diizinkan",
    "mobileAccessMode": "Kebijakan melihat",
    "mobileAccessDeny": "Pengguna yang dikecualikan",
    "addCatalogDetection": "Tambah dari katalog",
    "addManualDetection": "Tambah secara manual"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Penyimpanan {used}; pemulihan {recovery}; kosong {free}",
      "capacityForecast": "Pertumbuhan jurnal {daily}/hari; cadangan bertahan {days} hari (tanpa reklamasi)",
      "capacityWarning": "Penyimpanan mungkin mencapai cadangan jurnalnya dalam 7 hari.",
      "pendingMutations": "Tertunda {count}; perkiraan ukuran {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Ekspor sesuai batas pengimpor.",
      "importWarning": "Ekspor mendekati atau di luar batas pengimpor, atau kompatibilitasnya tidak diketahui.",
      "importNearLimit": "Ekspor sesuai tetapi mendekati batas ukuran pengimpor.",
      "importIncompatible": "Ekspor tidak memenuhi batas atau skema pengimpor saat ini.",
      "importUnknown": "Kompatibilitas ekspor tidak diketahui karena batas HTTP tidak tersedia."
    }
  }
};
