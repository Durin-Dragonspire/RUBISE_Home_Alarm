export default {
  "meta": {
    "id": "fi",
    "label": "Finnish",
    "nativeLabel": "Suomi",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm -paneelin lataus epäonnistui."
    },
    "tabs": {
      "overview": "Yleiskatsaus",
      "users": "Käyttäjät",
      "modes": "Tilat",
      "zones": "Vyöhykkeet",
      "sensors": "Anturit",
      "rfBridge": "RF Bridge",
      "devices": "Laitteet",
      "recipes": "Reseptit",
      "esphomeManager": "ESPHome-hallinta",
      "notifications": "Ilmoitukset",
      "sensorAlerts": "Anturihuomautukset",
      "system": "Järjestelmä",
      "mqttManager": "MQTT-hallinta",
      "help": {
        "overview": "Hälytyksen nykytila ja asennuksen yhteenveto.",
        "users": "PIN-koodit, roolit ja tunnisteet.",
        "modes": "Viritystilojen toiminta.",
        "zones": "Anturiryhmät ja alueet.",
        "sensors": "Hallinnoidut hälytysanturit.",
        "sensorAlerts": "Anturikohtaiset huomautussäännöt.",
        "notifications": "Ilmoituslaitteet, ryhmät ja säännöt.",
        "recipes": "Hälytyksen laukaisemat toiminnot ja ajastukset.",
        "devices": "Etsi Home Assistant -entiteettejä.",
        "mqttManager": "MQTT-silta ja löytö.",
        "rfBridge": "Integroitu RF-anturien paritus ja diagnostiikka.",
        "esphomeManager": "ESPHome-laitteet ja YAML-rakentaja.",
        "system": "Yleiset asetukset.",
        "alarmCard": "Mukauta kojelaudan hälytyskorttia ja asennusapuria.",
        "sos": "Hiljainen pakkohälytys, paniikkilähteet ja hätätapahtumat."
      },
      "alarmCard": "Hälytyskortti",
      "sos": "SOS / Pakko"
    },
    "common": {
      "actions": "Toiminnot",
      "add": "Lisää",
      "adding": "Lisätään...",
      "advancedMode": "Laajennettu tila",
      "alarm": "Hälytys",
      "all": "Kaikki",
      "apply": "Käytä",
      "available": "käytettävissä",
      "bindings": "sidonta(a)",
      "cancel": "Peruuta",
      "close": "Sulje",
      "change": "Muuta",
      "clear": "Tyhjennä",
      "confirm": "Vahvista",
      "conflict": "Asetukset muuttuivat muualla. Päivitä ja tarkista ennen tallennusta.",
      "continue": "Jatka",
      "copy": "Kopioi",
      "copied": "kopioitu",
      "delete": "Poista",
      "disable": "Poista käytöstä",
      "diagnostics": "Diagnostiikka",
      "disabled": "pois käytöstä",
      "duplicate": "Monista",
      "edit": "Muokkaa",
      "enable": "Ota käyttöön",
      "enabled": "käytössä",
      "error": "Virhe",
      "export": "Vie",
      "import": "Tuo",
      "inactive": "Ei aktiivinen",
      "active": "Aktiivinen",
      "id": "Tunnus",
      "language": "Kieli",
      "loading": "Ladataan",
      "managed": "Hallinnoitu",
      "no": "Ei",
      "never": "ei koskaan",
      "none": "Ei mitään",
      "refresh": "Päivitä",
      "reload": "Lataa uudelleen",
      "remove": "Poista",
      "replace": "Korvaa",
      "retry": "Yritä uudelleen",
      "reset": "Nollaa",
      "resetStats": "Nollaa tilastot",
      "save": "Tallenna",
      "saved": "Tallennettu",
      "saving": "Tallennetaan...",
      "search": "Hae",
      "settings": "Asetukset",
      "showAll": "Näytä kaikki ({{count}})",
      "showAll_one": "Näytä kaikki ({{count}})",
      "showLess": "Näytä vähemmän",
      "unavailable": "ei saatavilla",
      "unknown": "Tuntematon",
      "unsaved": "Tallentamaton",
      "validate": "Tarkista",
      "yes": "Kyllä",
      "states": {
        "disarmed": "Viritys poistettu",
        "armed_home": "Viritetty kotona",
        "armed_away": "Viritetty poissa",
        "armed_night": "Viritetty yöksi",
        "armed_vacation": "Viritetty lomalle",
        "armed_custom_bypass": "Viritetty mukautetulla ohituksella",
        "arming_home": "Viritetään kotona",
        "arming_away": "Viritetään poissa",
        "arming": "Viritetään",
        "pending": "Odottaa",
        "triggered": "Lauennut",
        "sos_triggered": "SOS / Pakko lauennut",
        "sos_cleared": "SOS / Pakko suljettu"
      },
      "print": "Tulosta",
      "deleteConfirm": "Poistetaanko {{name}}?",
      "help": "Ohje",
      "enabledLabel": "Käytössä",
      "disabledLabel": "Pois käytöstä",
      "typeToConfirm": "Vahvista kirjoittamalla lause",
      "ok": "OK",
      "hide": "Piilota"
    },
    "errors": {
      "unexpected": "Tapahtui odottamaton virhe",
      "loadConfig": "Asetusten lataus epäonnistui",
      "panelSectionFailed": "Paneelin osion lataus epäonnistui",
      "saveFailed": "Tallennus epäonnistui",
      "adminPinRequired": "Ylläpitäjän PIN vaaditaan tähän muutokseen",
      "reloadFailed": "Uudelleenlataus epäonnistui",
      "actionFailed": "Toiminto epäonnistui",
      "sectionFailedToLoad": "Paneelin osion lataus epäonnistui",
      "sectionFailedToRender": "Paneelin osion piirtäminen epäonnistui",
      "configReloadFailed": "Asetusten uudelleenlataus epäonnistui",
      "retry": "Yritä uudelleen",
      "reloadPanel": "Lataa paneeli uudelleen",
      "resumeRecovered": "Paneeli palautui selaimen jatkamisen jälkeen",
      "activeTabUnavailable": "Aktiivinen osio ei ole enää käytettävissä",
      "adminPinTitle": "Vahvista ylläpitäjän PIN-koodilla",
      "admin_pin_required": "Ylläpitäjän PIN vaaditaan tähän muutokseen",
      "transitionRecovered": {
        "title": "Hälytyksen siirtymä palautettu",
        "message": "Edellinen virittämistoiminto ei valmistunut, ja hälytys palautettiin tilaan Viritys poistettu."
      },
      "adminPinNotEntered": "Ei tallennettu. Tämä muutos vaatii ylläpitäjän PIN-koodin.",
      "adminPinWrong": "Ei tallennettu. Ylläpitäjän PIN-koodi on väärä.",
      "door_side_unknown": "RUBISE ei kuullut ovea selvästi. Avaa tai sulje se kerran ja vastaa uudelleen.",
      "integrated_rf_bridge_disabled": "RF Bridge on pois päältä. Ota se käyttöön RF Bridgen asetuksissa.",
      "notifications_disabled": "Ilmoitukset ovat pois päältä. Ota ne käyttöön kohdassa Ilmoitukset.",
      "notification_device_disabled": "Tämä laite ei vielä vastaanota RUBISE-hälytyksiä. Ota se ensin käyttöön.",
      "no_enabled_notification_targets": "Yhtään laitetta ei ole vielä otettu käyttöön ilmoituksia varten.",
      "pin_already_in_use": "Tämä PIN-koodi on jo käytössä. Valitse toinen.",
      "invalid_pin_format": "PIN-koodissa on 4–10 numeroa."
    },
    "overview": {
      "currentState": "Nykyinen tila",
      "armDisarm": "Viritä / Poista viritys",
      "dashboards": "Kojelauta",
      "enterPin": "Anna PIN",
      "pinRequired": "PIN vaaditaan",
      "submit": "Lähetä",
      "cancelAction": "Peruuta",
      "noActiveZones": "Ei aktiivisia vyöhykkeitä",
      "sensorsOnline": "Anturit verkossa",
      "zonesCovered": "Katetut vyöhykkeet",
      "recentActivity": "Viimeaikainen toiminta",
      "cards": {
        "notificationTargets": "Ilmoituskohteet",
        "sensorSummary": "Anturien yhteenveto",
        "systemSetup": "Järjestelmän asennus",
        "automationSummary": "Automaatioiden yhteenveto",
        "companionTargets": "Companion-ilmoituskohteet",
        "cameras": "Hallinnoidut kamerat"
      },
      "metrics": {
        "enabled": "Käytössä",
        "available": "Saatavilla",
        "unavailable": "Ei saatavilla",
        "total": "Yhteensä",
        "managed": "Hallinnoidut",
        "known": "Tunnetut",
        "alerts": "Huomautukset",
        "armModes": "Viritystilat",
        "visibleZones": "Näkyvät vyöhykkeet",
        "admins": "Ylläpitäjät",
        "otherUsers": "Muut käyttäjät",
        "alarmActions": "Hälytystoiminnot",
        "inputAdapters": "Syöttösovittimet",
        "schedules": "Ajastukset",
        "targets": "Kohteet",
        "alertRules": "Huomautussäännöt",
        "users": "Käyttäjät",
        "reactions": "Reaktiot",
        "actionSchedules": "Toimintoajastukset",
        "vacationSchedules": "Lomaajastukset",
        "alarmSchedules": "Hälytysajastukset",
        "paired": "Paritetut",
        "warnings": "Varoitukset",
        "bursts": "Purskeet",
        "runtime": "Ajonaikainen",
        "devices": "Laitteet",
        "panels": "Paneelit"
      },
      "status": {
        "allTargetsReachable": "Kaikki käytössä olevat kohteet tavoitettavissa",
        "noEnabledTargets": "Ei käytössä olevia ilmoituskohteita",
        "noActiveSensorAlerts": "Ei aktiivisia anturihuomautuksia",
        "historyPanelEnabled": "Historiapaneeli käytössä",
        "historyPanelDisabled": "Historiapaneeli pois käytöstä",
        "noAutomationRecipes": "Ei määritettyjä automaatioreseptejä",
        "moreUnavailable": "{{count}} muuta ei saatavilla",
        "moreUnavailable_one": "{{count}} muu ei saatavilla",
        "armModesEnabled": "{{count}} viritystilaa käytössä",
        "armModesEnabled_one": "{{count}} viritystila käytössä",
        "usersGuests": "{{users}} käyttäjää, {{guests}} vierasta",
        "reactionsSchedules": "{{reactions}} reaktiota, {{schedules}} ajastusta",
        "targetsCount": "{{count}} kohdetta",
        "targetsCount_one": "{{count}} kohde",
        "knownSensorsCount": "{{count}} tunnettua anturia",
        "knownSensorsCount_one": "{{count}} tunnettu anturi",
        "sensorAlertsCount": "{{count}} anturihuomautusta",
        "sensorAlertsCount_one": "{{count}} anturihuomautus",
        "actionTargetsCount": "{{count}} toimintokohdetta",
        "actionTargetsCount_one": "{{count}} toimintokohde"
      },
      "hero": {
        "title": "Hälytyksen nykytila",
        "description": "Yleiskatsaus on tila- ja navigointikojelauta. Käytä älyhälytyskorttia virityksen ja sen poiston ohjaukseen.",
        "ready": "Valmis",
        "protected": "Suojattu",
        "pending": "Viritetään tai odotetaan",
        "triggered": "Hälytys lauennut",
        "triggeredBy": "Laukaisija: {{sensor}}",
        "exitDelay": "Poistumisviive: {{seconds}} s",
        "entryDelay": "Sisääntuloviive: {{seconds}} s",
        "waiting": "Odotetaan päivitystä",
        "lastActivity": "Viimeisin toiminta: {{sensor}} · {{time}}",
        "noActivity": "Ei viimeaikaista anturitoimintaa"
      },
      "actions": {
        "openAlarmCard": "Avaa hälytyskortti",
        "openHistory": "Avaa historia",
        "enableHistory": "Ota historia käyttöön",
        "openNotifications": "Avaa ilmoitukset",
        "openSensors": "Avaa anturit",
        "openSensorAlerts": "Avaa anturihuomautukset",
        "openSystem": "Avaa järjestelmä",
        "openUsers": "Avaa käyttäjät",
        "openRecipes": "Avaa reseptit",
        "openRfBridge": "Avaa RF Bridge",
        "openEspHome": "Avaa ESPHome-hallinta"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Vaatii huomiota",
        "critical": "Kriittinen",
        "neutral": "Tila"
      },
      "health": {
        "title": "Järjestelmän kunto",
        "description": "Tiiviit tilakortit RUBISE Home Alarmin tärkeimmille osajärjestelmille.",
        "notifications": {
          "title": "Ilmoituskohteet",
          "ok": "Kaikki käytössä olevat kohteet tavoitettavissa",
          "unavailable": "{{count}} kohdetta ei saatavilla",
          "unavailable_one": "{{count}} kohde ei saatavilla",
          "disabled": "Ilmoitukset pois käytöstä"
        },
        "sensors": {
          "title": "Anturien yhteenveto",
          "ok": "Aktiivisia antureita ei ole ilmoitettu",
          "active": "{{count}} aktiivista anturia",
          "active_one": "{{count}} aktiivinen anturi"
        },
        "system": {
          "title": "Järjestelmän asennus",
          "ok": "Perusasennus näyttää valmiilta",
          "historyOff": "Historiapaneeli pois käytöstä"
        },
        "automation": {
          "title": "Automaatioiden yhteenveto",
          "summary": "{{reactions}} reaktiota · {{schedules}} ajastusta",
          "invalid": "{{count}} virheellistä ajastusta",
          "invalid_one": "{{count}} virheellinen ajastus"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Ajonaikainen toiminta aktiivinen",
          "enabled": "Käytössä, odottaa toimintaa",
          "disabled": "Integroitu RF Bridge pois käytöstä"
        },
        "esphome": {
          "title": "ESPHome-hallinta",
          "summary": "{{count}} hallinnoitua laitetta",
          "summary_one": "{{count}} hallinnoitu laite",
          "empty": "Ei hallinnoituja laitteita"
        }
      },
      "attention": {
        "title": "Vaatii huomiota",
        "description": "Toimenpiteitä vaativat asiat selkeine syineen ja vaikutuksineen.",
        "notificationsDisabled": {
          "title": "Ilmoitukset ovat pois käytöstä",
          "description": "RUBISE on määritetty olemaan lähettämättä ilmoituksia.",
          "reason": "Yleinen Ilmoitukset-kytkin on pois päältä.",
          "impact": "Hälytys-, SOS- ja anturihuomautustapahtumat voidaan yhä tallentaa, mutta määritetyt kohteet eivät saa niistä ilmoitusta."
        },
        "noNotificationTargets": {
          "title": "Ilmoituskohteita ei ole määritetty",
          "description": "Huomautusten toimitukselle ei ole kohdetta.",
          "reason": "Mobiilisovellusta, notify-palvelua tai mukautettua tapahtumakohdetta ei ole määritetty.",
          "impact": "Vaikka ilmoitukset olisivat käytössä, RUBISElla ei ole paikkaa, johon lähettää hälytys- tai anturihuomautusviestejä."
        },
        "notificationUnavailable": {
          "title": "{{count}} ilmoituskohdetta ei saatavilla",
          "title_one": "{{count}} ilmoituskohde ei saatavilla",
          "description": "Yhtä tai useampaa käytössä olevaa ilmoituskohdetta ei tällä hetkellä tavoiteta.",
          "reason": "{{count}} käytössä olevaa kohdetta ilmoittaa olevansa pois saatavilta tai niiden saatavuustieto puuttuu.",
          "reason_one": "{{count}} käytössä oleva kohde ilmoittaa olevansa pois saatavilta tai sen saatavuustieto puuttuu.",
          "impact": "Tärkeät hälytys- tai anturihuomautusilmoitukset eivät välttämättä tavoita kaikkia aiottuja laitteita tai palveluita."
        },
        "noManagedSensors": {
          "title": "Ei hallinnoituja hälytysantureita",
          "description": "Hälytyksellä ei ole arvioitavaa hallinnoitujen anturien luetteloa.",
          "reason": "RUBISEn hallinnoimia antureita ei ole määritetty.",
          "impact": "Vyöhykkeet ja hälytystilat eivät voi suojata kotia, ennen kuin antureita on lisätty ja määritetty."
        },
        "activeSensors": {
          "title": "{{count}} aktiivista anturia",
          "title_one": "{{count}} aktiivinen anturi",
          "description": "Anturit ovat aktiivisia, kun hälytyksen tila tekee niistä merkityksellisiä.",
          "reason": "Hälytys on viritetty, viritettävänä, odottaa tai on lauennut, ja {{count}} anturia on aktiivisena.",
          "reason_one": "Hälytys on viritetty, viritettävänä, odottaa tai on lauennut, ja {{count}} anturi on aktiivisena.",
          "impact": "Avoimet tai aktiiviset anturit voivat vaikuttaa valmiuteen, sisääntulo- ja poistumisviiveeseen tai nykyiseen laukaisuyhteyteen."
        },
        "sensorAlertsDisabled": {
          "title": "Anturihuomautukset määritetty mutta pois käytöstä",
          "description": "Hiljaiset läsnäolohuomautukset on määritetty, mutta ne eivät laukea.",
          "reason": "Anturihuomautussääntöjä on {{count}}, vaikka Anturihuomautukset-ominaisuus on pois käytöstä.",
          "reason_one": "Anturihuomautussääntöjä on {{count}}, vaikka Anturihuomautukset-ominaisuus on pois käytöstä.",
          "impact": "Päähälytys ei muutu, mutta nämä vain ilmoituksia lähettävät säännöt eivät ilmoita, kun vastaavat anturit tai vyöhykkeet aktivoituvat."
        },
        "historyDisabled": {
          "title": "Historiapaneeli pois käytöstä",
          "description": "Yksityiskohtaista natiivia Historia-paneelia ei ole rekisteröity.",
          "reason": "Hälytyshistoria-paneelin asetus on pois päältä.",
          "impact": "Yleiskatsaus voi yhä näyttää lyhyen yhteenvedon viimeaikaisesta toiminnasta, mutta yksityiskohtaiset aikajanat, toisto, lämpökartat ja viennit eivät ole käytettävissä sivupalkista."
        },
        "noAdmins": {
          "title": "Ylläpitäjäkäyttäjiä ei ole määritetty",
          "description": "Millään RUBISE-käyttäjällä ei ole tällä hetkellä ylläpitäjän roolia.",
          "reason": "Käyttäjäluettelossa ei ole yhtään ylläpitäjän roolin käyttäjää.",
          "impact": "Hallinta- ja palautustyönkulut voivat jäädä epäselviksi, koska ylläpitäjän oikeuksia vaativat toiminnot tarvitsevat ylläpitäjätilin."
        },
        "invalidSchedules": {
          "title": "{{count}} virheellistä ajastusta",
          "title_one": "{{count}} virheellinen ajastus",
          "description": "Ajastin ei pystynyt rekisteröimään joitakin Reseptit-ajastuksia.",
          "reason": "{{count}} ajastuksen aika-, päivä-, toiminto- tai turvallisuusmääritys on virheellinen.",
          "reason_one": "{{count}} ajastuksen aika-, päivä-, toiminto- tai turvallisuusmääritys on virheellinen.",
          "impact": "Nämä ajastukset eivät suoriteta, ennen kuin niiden määritys on korjattu."
        },
        "noNextRun": {
          "title": "{{count}} ajastuksella ei ole seuraavaa suoritusta",
          "title_one": "{{count}} ajastuksella ei ole seuraavaa suoritusta",
          "description": "Joidenkin käytössä olevien ajastusten ei ennusteta suoritettavan enää uudelleen.",
          "reason": "{{count}} ajastusta on käytössä, mutta niillä ei ole tulevaa suoritusaikaa.",
          "reason_one": "{{count}} ajastus on käytössä, mutta sillä ei ole tulevaa suoritusaikaa.",
          "impact": "Ajastus voi olla tarkoituksella soveltamisalan ulkopuolella, tai sen päiviä, aikaa, toimintoja tai tilarajoituksia voi olla tarpeen muuttaa."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge pois käytöstä, vaikka antureita on paritettu",
          "description": "Paritettuja RF-antureita on, mutta integroidun RF Bridgen ajonaikainen toiminta on pois päältä.",
          "reason": "RF Bridgeen on tallennettu paritettuja antureita, vaikka integroitu RF-vastaanotto on pois käytöstä.",
          "impact": "Tallennetut RF-anturimääritykset säilyvät, mutta tosiaikaista RF-toimintaa ei käsitellä integroidun sillan kautta."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge -varoitusta",
          "title_one": "{{count}} RF Bridge -varoitus",
          "description": "RF Bridgen diagnostiikka löysi varoitusryhmiä, jotka voivat vaatia tarkistusta.",
          "reason": "{{count}} RF Bridge -varoitusryhmää on parhaillaan ilmoitettu.",
          "reason_one": "{{count}} RF Bridge -varoitusryhmä on parhaillaan ilmoitettu.",
          "impact": "Joissakin RF-antureissa voi olla yhdistämiseen, tunnistamiseen, vaimennukseen tai laukaistavuuteen liittyviä ongelmia."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-varoitusta",
          "title_one": "{{count}} ESPHome-varoitus",
          "description": "ESPHome-hallinnassa on luotuja tai laitetason varoituksia.",
          "reason": "{{count}} ESPHome-varoitusta on parhaillaan ilmoitettu.",
          "reason_one": "{{count}} ESPHome-varoitus on parhaillaan ilmoitettu.",
          "impact": "Luodut paneelit tai hallinnoidut moduulit voivat yhä toimia, mutta niiden määritys kannattaa tarkistaa, ennen kuin niihin luotetaan."
        },
        "labels": {
          "reason": "Syy:",
          "impact": "Miksi tämä on tärkeää:"
        },
        "dismiss": "Hylkää",
        "dismissAria": "Hylkää {{title}}",
        "dismissedDescription": "Nykyiset huomautukset on hylätty. Ne palaavat, jos liittyvä tila muuttuu.",
        "showDismissed": "Näytä hylätyt ({{count}})",
        "showDismissed_one": "Näytä hylätyt ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "”{{rule}}” ei ilmoita kenellekään",
          "description": "Tämä ilmoitus on käytössä, mutta yhdessäkään sen ryhmässä ei ole käytössä olevaa puhelinta tai kohdetta.",
          "reason": "Jokainen tämän säännön ryhmä on tyhjä, tai sen laitteet ovat pois käytöstä tai niitä ei ole määritetty ylläpitäjälle.",
          "impact": "Kun näin käy, RUBISE tallentaa sen, mutta kukaan ei saa ilmoitusta. Lisää laite ryhmään tai valitse toinen ryhmä."
        }
      },
      "registry": {
        "description": "Nykyinen toiminnallinen kunto yhteisistä taustatarkistuksista. Terveet valinnaiset järjestelmät pysyvät tiiviinä.",
        "openConfiguration": "Tarkista määritykset",
        "healthySystems": "Terveet järjestelmät ({{count}})",
        "healthySystems_one": "Terveet järjestelmät ({{count}})",
        "loading": "Järjestelmän kuntoa ladataan.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Vaatii huomiota",
          "critical": "Kriittinen",
          "unknown": "Tuntematon",
          "disabled": "Pois käytöstä",
          "not_configured": "Ei määritetty"
        },
        "categories": {
          "core_protection": "Perussuojaus",
          "communications": "Viestintä",
          "automation": "Automaatio",
          "integrity": "Eheys ja ylläpito"
        },
        "providers": {
          "alarm_runtime": "Hälytyksen ajonaikainen toiminta",
          "protection_coverage": "Suojauksen kattavuus",
          "sensors": "Anturit",
          "credentials_access": "Tunnisteet ja käyttöoikeudet",
          "notifications": "Ilmoitusten toimitus",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Reseptit ja ajastukset",
          "sensor_alerts": "Anturihuomautukset",
          "storage": "Tallennustilan kunto",
          "backup_recovery": "Varmuuskopiointi ja palautus",
          "sos_duress": "SOS / Pakko",
          "capability_registry": "Hälytystoiminnot",
          "guided_test": "Ohjattu hälytystesti",
          "phone_departure": "Puhelimen lähtö",
          "history_retention": "Historian säilytys",
          "configuration_sync": "Asetusten synkronointi",
          "cameras": "Kamerat"
        },
        "summary": {
          "sos": "SOS-tapahtuma aktiivinen: {{active}}",
          "phoneDeparture": "{{rules}} älyvirityssääntöä; {{profiles}} sijaintiprofiilia",
          "capabilities": "{{targets}} rekisteröityä kohdetta; {{unavailable}} ei saatavilla",
          "sync": "Asetusten versio {{revision}} on synkronoitu",
          "history": "Historian säilytys: {{days}} päivää",
          "guidedTest": "Ohjatun testin tila: {{status}}",
          "alarmRuntime": "Nykyinen tila: {{state}}",
          "protection": "{{modes}} käytössä olevaa tilaa suojaa {{sensors}} anturia",
          "sensors": "{{enabled}} käytössä; {{unavailable}} ei saatavilla",
          "notifications": "{{available}} / {{eligible}} käytössä olevaa kohdetta on tavoitettavissa",
          "mqtt": "{{subscriptions}} aktiivista tilausta",
          "rfBridge": "{{paired}} paritettua anturia; ajonaikainen toiminta aktiivinen: {{runtime}}",
          "esphome": "{{enabled}} käytössä olevaa laitetta; {{unavailable}} ei saatavilla; {{unknown}} odottaa tosiaikaista tilaa",
          "recipes": "{{active}} aktiivista automaatiota; {{invalid}} virheellistä",
          "sensorAlerts": "{{rules}} sääntöä; {{suspended}} keskeytetty",
          "storage": "Kanonisen tallennuksen kirjoituksia valvotaan",
          "backup": "{{snapshots}} palautustilannekuvaa saatavilla",
          "checkFailed": "Tätä kuntotarkistusta ei voitu suorittaa loppuun",
          "unknown": "Kunto on tällä hetkellä tuntematon",
          "access": "{{users}} käyttäjää; {{admins}} ylläpitäjää",
          "cameras": "{{enabled}} kameratunnistusta käytössä; {{unavailable}} ei saatavilla",
          "sosClear": "Ei aktiivista SOS-tapahtumaa · toimituskohteet: {{targets}}",
          "sosActive": "SOS-tapahtuma aktiivinen · toimituskohteet: {{targets}}",
          "rfBridgeRunning": "Vastaanotin käynnissä · paritetut anturit: {{paired}}",
          "rfBridgeStopped": "Vastaanotin pysäytetty · paritetut anturit: {{paired}}"
        },
        "metrics": {
          "needs_review": "Vaatii tarkistuksen",
          "active_incident": "Aktiivinen tapahtuma",
          "delivery_targets": "Toimituskohteet",
          "profiles": "Profiilit",
          "targets": "Kohteet",
          "revision": "Versio",
          "retention_days": "Säilytyspäivät",
          "active_session": "Aktiivinen istunto",
          "state": "Tila",
          "transition": "Siirtymä",
          "enabled_modes": "Käytössä olevat tilat",
          "protected_sensors": "Suojatut anturit",
          "zones": "Vyöhykkeet",
          "enabled": "Käytössä",
          "unavailable": "Ei saatavilla",
          "active": "Aktiivinen",
          "users": "Käyttäjät",
          "admins": "Ylläpitäjät",
          "reachable": "Tavoitettavissa",
          "needs_attention": "Vaativat huomiota",
          "unknown": "Tuntematon",
          "subscriptions": "Tilaukset",
          "available": "Saatavilla",
          "paired": "Paritetut",
          "runtime": "Ajonaikainen",
          "warnings": "Varoitukset",
          "invalid": "Virheelliset",
          "rules": "Säännöt",
          "suspended": "Keskeytetyt",
          "write_failures": "Kirjoitusvirheet",
          "blocked": "Kirjoitukset estetty",
          "recovery_snapshots": "Palautustilannekuvat",
          "history_pending": "Tallennusta odottava historia",
          "oldest_unsaved_seconds": "Vanhin tallentamaton muutos",
          "unmerged_bytes": "Vielä yhdistämätön historia",
          "merge_failures": "Yhdistämisvirheet",
          "cleanup_backlog": "Siivousjono",
          "rf_pending": "Tallennusta odottava RF-oppiminen",
          "rf_unmerged_bytes": "Vielä yhdistämätön RF-oppiminen",
          "rf_commit_ms": "Viimeisin RF-tallennusaika",
          "rf_cleanup_backlog": "RF-siivousjono",
          "pending_mutation_estimated_bytes": "Tallentamattomien muutosten koko",
          "pending_mutation_count": "Tallentamattomat muutokset",
          "capacity_warning": "Levytila vähissä",
          "capacity_available": "Levytarkistus toimii",
          "recovery_archive_bytes": "Palautusarkiston koko"
        },
        "issues": {
          "guidedTest": {
            "title": "Viimeisin ohjattu testi vaatii tarkistuksen",
            "description": "{{count}} testikohtaa epäonnistui tai vaatii ylläpitäjän tarkistuksen.",
            "description_one": "{{count}} testikohta epäonnistui tai vaatii ylläpitäjän tarkistuksen.",
            "impact": "Suojausta ei pidä pitää täysin varmennettuna, ennen kuin nämä testikohdat on ratkaistu."
          },
          "alarmUnavailable": {
            "title": "Hälytyksen ajonaikainen toiminta ei ole saatavilla",
            "description": "Ensisijaista hälytysentiteettiä ei ole tällä hetkellä ladattu.",
            "impact": "Hälytyksen tilaan ja turvatoimiin ei voi luottaa, ennen kuin ajonaikainen toiminta palautuu."
          },
          "transition": {
            "title": "Hälytyksen siirtymä vaatii tarkistuksen",
            "description": "Siirtymädiagnostiikka ilmoittaa epäjohdonmukaisesta tai epäonnistuneesta watchdog-tilasta.",
            "impact": "Sisääntulo- tai poistumisviive ei välttämättä päädy odotetulla tavalla."
          },
          "noModes": {
            "title": "Yhtään hälytystilaa ei ole käytössä",
            "description": "Suojausta ei voi virittää, koska kaikki hälytystilat ovat pois käytöstä.",
            "impact": "Kodilla ei ole käyttökelpoista viritettyä suojaustilaa."
          },
          "sensorsUnavailable": {
            "title": "{{count}} käytössä olevaa anturia ei ole saatavilla",
            "title_one": "{{count}} käytössä oleva anturi ei ole saatavilla",
            "description": "Määritettyjä suojausantureita puuttuu tai ne eivät ole saatavilla Home Assistantissa.",
            "impact": "Vaikutuksen alaiset alueet eivät välttämättä ilmoita tunkeutumisesta."
          },
          "notificationTarget": {
            "title": "Ilmoituskohde vaatii huomiota",
            "description": "Käytössä oleva kohde ei ole tällä hetkellä saatavilla ({{reason}}).",
            "impact": "Tähän kohteeseen reititetyt hälytys- tai SOS-viestit eivät välttämättä saavu perille."
          },
          "mqtt": {
            "title": "MQTT on käytössä mutta ei saatavilla",
            "description": "MQTT-silta ei voi tällä hetkellä käyttää Home Assistantin MQTT-integraatiota.",
            "impact": "Määritetyt MQTT-syötteet ja -tulosteet voivat lakata päivittymästä."
          },
          "rfRuntime": {
            "title": "RF Bridgen ajonaikainen toiminta ei ole aktiivinen",
            "description": "Integroitu RF Bridge on käytössä, mutta ajonaikainen toiminta ei ole aktiivinen.",
            "impact": "Paritettujen RF-anturien toiminta ei välttämättä saavuta hälytystä."
          },
          "esphome": {
            "title": "{{name}} ei ole saatavilla",
            "description": "RUBISE ei pysty vahvistamaan, että tämä laite toimii. Toimiva laite ottaa yhteyttä RUBISEen vähintään kerran minuutissa, eikä yhteydenottoja ole viime aikoina tullut. Home Assistant voi silti näyttää sen käytettävissä olevana.",
            "impact": "Tämä paneeli tai moduuli ei välttämättä vastaanota tai lähetä hälytyspäivityksiä."
          },
          "sensorAlerts": {
            "title": "Anturihuomautussäännöt vaativat manuaalisen korjauksen",
            "description": "{{count}} sääntöä menetti ilmoitusriippuvuuksia, joita ei voi palauttaa automaattisesti.",
            "description_one": "{{count}} sääntö menetti ilmoitusriippuvuuksia, joita ei voi palauttaa automaattisesti.",
            "impact": "Nämä säännöt eivät toimita huomautuksia, ennen kuin niiden kohteet on tarkistettu."
          },
          "sensorAlertsSuspended": {
            "title": "Anturihuomautussäännöt on tilapäisesti keskeytetty",
            "description": "{{count}} sääntöä odottaa poistettuja ilmoituslaitteita.",
            "description_one": "{{count}} sääntö odottaa poistettuja ilmoituslaitteita.",
            "impact": "Nämä säännöt pysyvät turvallisina, mutta eivät voi toimittaa, ennen kuin kelvollinen reitti palaa."
          },
          "storage": {
            "title": "Kanonisen tallennuksen kirjoitukset epäonnistuvat",
            "description": "RUBISE havaitsi {{count}} peräkkäistä tallennuksen kirjoitusvirhettä.",
            "description_one": "RUBISE havaitsi {{count}} tallennuksen kirjoitusvirheen peräkkäin.",
            "impact": "Asetusmuutokset eivät välttämättä säily uudelleenkäynnistyksessä; tarkista tallennustilan kunto välittömästi."
          },
          "backup": {
            "title": "Varmuuskopion palautus epäonnistui",
            "description": "Viimeisin palautuspäiväkirja ilmoittaa epäonnistuneesta palautuksesta tai palautuksen peruutuksesta.",
            "impact": "Asetusten eheys on tarkistettava, ennen kuin palautat uudelleen."
          },
          "checkFailed": {
            "title": "Järjestelmän kuntotarkistus epäonnistui",
            "description": "Yksi osajärjestelmä ei pystynyt laskemaan nykyistä kuntoaan.",
            "impact": "Muut kuntotulokset pysyvät voimassa, mutta tämän osajärjestelmän tila on tuntematon."
          },
          "history": {
            "title": "Historian säilytys on virheellinen",
            "description": "Hälytyshistoria on käytössä, mutta sen säilytysaika ei kelpaa.",
            "impact": "Historian siivous tai säilytys ei voi toimia ennustettavasti, ennen kuin asetus on korjattu."
          },
          "sos": {
            "title": "SOS:lle ei ole ilmoitusreittiä",
            "impact": "Hätäviestejä ei voi toimittaa, ennen kuin ilmoitusreitti on palautettu.",
            "description": "SOS- tai pakkohälytystapahtuma on aktiivinen, mutta yksikään käytössä oleva ilmoituskohde ei kelpaa."
          },
          "capabilities": {
            "title": "Hälytystoimintojen kohteet vaativat tarkistuksen",
            "description": "{{count}} käytössä olevaa toimintokohdetta on nimenomaisesti ei saatavilla.",
            "description_one": "{{count}} käytössä oleva toimintokohde on nimenomaisesti ei saatavilla.",
            "impact": "Reseptit tai ohjaimet, jotka käyttävät näitä kohteita, eivät välttämättä valmistu."
          },
          "phoneDeparture": {
            "title": "Puhelimen lähdön profiilit vaativat tarkistuksen",
            "description": "{{count}} älyvirityksen tai sijaintiprofiilin riippuvuudet ovat virheellisiä.",
            "description_one": "{{count}} älyvirityksen tai sijaintiprofiilin riippuvuudet ovat virheellisiä.",
            "impact": "Lähtöön perustuva viritys ei välttämättä suoriteta, ennen kuin nämä profiilit on korjattu."
          },
          "cameraDetection": {
            "title": "{{count}} kameratunnistussyötettä ei ole saatavilla",
            "title_one": "{{count}} kameratunnistussyöte ei ole saatavilla",
            "impact": "Vaikutuksen alaiset kameran hälytys- tai huomautuskanavat eivät voi ilmoittaa uusista tunnistuksista.",
            "description": "Määritetty kameratunnistusentiteetti puuttuu tai ei ole saatavilla Home Assistantissa."
          },
          "noProtectingSensors": {
            "title": "Mikään anturi ei suojaa kotiasi",
            "description": "Sinulla on antureita, mutta mikään käytössä oleva viritystila ei käytä niitä.",
            "impact": "Viritys ei havaitse mitään, ennen kuin jokin tila valvoo vyöhykettä, jolla on antureita."
          },
          "sensorAlertsNoPhone": {
            "description": "Huomautussäännöt, joilla ei ole vastaanottajaa: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} tarvitsee uuden laiteohjelmiston",
            "description": "Tämän laitteen laiteohjelmisto on liian vanha tälle RUBISE-versiolle, joten mikään sen lähettämä ei tule perille. Avaa RUBISE-paneelissa ESPHome-hallinta, luo laitteen tiedosto uudelleen ja flashaa se.",
            "impact": "Siihen asti näppäimistö tai lukija ei voi virittää hälytystä eikä poistaa viritystä, eikä rele välitä 433 MHz:n antureitaan."
          },
          "esphomeRfSensors": {
            "title": "433 MHz:n anturit voivat näyttää vanhaa tilaa",
            "description": "Yhdenkään releen toimintaa ei ole vahvistettu, joten RUBISE ei kuule 433 MHz:n antureitasi ({{count}}). Jokainen näyttää edelleen viimeistä tilaansa.",
            "impact": "Avoin ovi voi näkyä suljettuna, eivätkä nämä anturit voi laukaista hälytystä."
          }
        },
        "details": "Tiedot ({{count}})",
        "details_one": "Tiedot ({{count}})",
        "noConfigured": "Ei määritettyjä järjestelmiä"
      },
      "activity": {
        "title": "Viimeaikainen toiminta",
        "description": "Kevyt näkymä viimeaikaiseen anturitoimintaan. Avaa Historia nähdäksesi koko tapahtumalokin.",
        "empty": "Viimeaikaista toimintaa ei ole vielä saatavilla.",
        "unknownTime": "Tuntematon aika",
        "justNow": "juuri nyt",
        "minutesAgo": "{{count}} min sitten",
        "minutesAgo_one": "{{count}} min sitten",
        "hoursAgo": "{{count}} t sitten",
        "hoursAgo_one": "{{count}} t sitten"
      },
      "quickActions": {
        "title": "Pikatoiminnot",
        "description": "Siirry oikeaan asennus- tai hallintaosioon.",
        "sensors": "Anturit",
        "sensorAlerts": "Anturihuomautukset",
        "notifications": "Ilmoitukset",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-hallinta",
        "recipes": "Reseptit",
        "alarmCard": "Hälytyskortti",
        "history": "Historia",
        "guidedTest": "Suorita ohjattu hälytystesti"
      }
    },
    "users": {
      "title": "Käyttäjät",
      "addUser": "Lisää käyttäjä",
      "editUser": "Muokkaa käyttäjää",
      "name": "Nimi",
      "role": "Rooli",
      "pin": "PIN",
      "adminPin": "Ylläpitäjän PIN",
      "adminPinAddHelp": "Vaaditaan käyttäjän lisäämisen valtuuttamiseksi",
      "accountEnabled": "Tili käytössä",
      "noUsers": "Käyttäjiä ei ole määritetty",
      "credentials": "Tunnisteet",
      "credentialEnrollment": "Tunnisteiden rekisteröinti",
      "pinLockout": "PIN-lukitus",
      "sosDuressMode": "SOS / Pakko -tila",
      "sosSources": "SOS-lähteet",
      "rfidTags": "RFID-tagit",
      "fingerprints": "Sormenjäljet",
      "roles": {
        "admin": "Ylläpitäjä",
        "user": "Käyttäjä",
        "guest": "Vieras"
      },
      "errors": {
        "adminPinRequiredAdd": "Ylläpitäjän PIN vaaditaan käyttäjien lisäämiseen",
        "nameRequired": "Nimi vaaditaan",
        "pinRequired": "PIN vaaditaan",
        "pinMin4": "PIN-koodin on oltava vähintään 4 numeroa",
        "addFailed": "Käyttäjän lisääminen epäonnistui",
        "saveFailed": "Käyttäjän tallennus epäonnistui",
        "currentAdminPinRequired": "Nykyinen ylläpitäjän PIN vaaditaan",
        "newPinRequired": "Uusi PIN vaaditaan",
        "pinsDoNotMatch": "PIN-koodit eivät täsmää",
        "changePinFailed": "PIN-koodin vaihto epäonnistui",
        "adminPinRequiredRemove": "Ylläpitäjän PIN vaaditaan käyttäjien poistamiseen",
        "removeFailed": "Käyttäjän poistaminen epäonnistui",
        "lockoutMaxFailures": "Epäonnistumisten enimmäismäärän on oltava 1–50",
        "lockoutInitial": "Alkuperäisen lukituksen keston on oltava 1–86400 sekuntia",
        "lockoutMultiplier": "Kertoimen on oltava 1–100",
        "confirmDefaultSosPin": "Vahvista oletus-SOS-PIN ennen SOS:n käyttöönottoa",
        "adminPinRequired": "Ylläpitäjän PIN vaaditaan",
        "sosPinMin6": "SOS-PIN-koodin on oltava vähintään 6 numeroa",
        "pickManagedSensor": "Valitse ensin hallinnoitu anturi",
        "managedSensorNotFound": "Hallinnoitua anturia ei löytynyt",
        "selectManagedPanel": "Valitse hallinnoitu hälytyspaneeli",
        "credentialStartFailed": "Rekisteröinnin aloitus epäonnistui",
        "credentialUpdateFailed": "Tunnisteen päivitys epäonnistui",
        "credentialRemoveFailed": "Tunnisteen poisto epäonnistui",
        "credentialCancelFailed": "Rekisteröinnin peruutus epäonnistui",
        "fingerprint_slot_in_use": "Toinen sormenjälki käyttää nyt tätä paikkaa. Poista tämä ja rekisteröi sormi uudelleen.",
        "enrollment_active": "Toinen rekisteröinti on vielä käynnissä. Peruuta se ensin tai odota, että se päättyy."
      },
      "lockout": {
        "enable": "Ota lukitus käyttöön",
        "enableHelp": "Lukitse pääsy toistuvien PIN-virheiden jälkeen",
        "logFailedAttempts": "Kirjaa epäonnistuneet yritykset",
        "logFailedAttemptsHelp": "Tallenna jokainen virheellinen PIN toimintahistoriaan",
        "maxFailures": "Epäonnistumisten enimmäismäärä ennen lukitusta",
        "maxFailuresHelp": "Peräkkäiset väärät PIN-koodit, jotka laukaisevat ensimmäisen lukituksen",
        "initialDuration": "Ensimmäisen lukituksen kesto",
        "initialDurationHelp": "Kuinka kauan ensimmäinen lukitus kestää",
        "escalationMultiplier": "Eskalointikerroin",
        "escalationMultiplierHelp": "Jokainen seuraava lukitus kestää näin monta kertaa pidempään",
        "units": {
          "failures": "epäonnistumista",
          "seconds": "sekuntia",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-lähteiden tulisi olla omistettuja vain hätätilanteisiin tarkoitettuja syötteitä. Kun hallinnoitua anturia käytetään tässä, se siirretään piilotettuun SOS-vyöhykkeeseen ja suljetaan pois kaikista tavallisista hälytystiloista.",
        "activeIncident": "Aktiivinen tapahtuma: {{type}} klo {{time}}",
        "noActiveIncident": "Ei aktiivista SOS-tapahtumaa",
        "enable": "Ota SOS / Pakko -tila käyttöön",
        "enableHelp": "Sallii pakko-PIN-koodin ja määritettyjen lähteiden luoda SOS-tapahtumia",
        "confirmDefaultPin": "Vahvista oletus-SOS-PIN",
        "confirmDefaultPinHelp": "Vaaditaan ennen käyttöönottoa, jos hätä-PIN käyttää yhä oletusarvoaan.",
        "enablePin": "Ota SOS-PIN käyttöön",
        "enablePinHelp": "Tunnista oma SOS-PIN virityksen ja sen poiston toiminnoissa",
        "allowDuringLockout": "Salli lukituksen aikana",
        "allowDuringLockoutHelp": "SOS-PIN ja pakko-PIN toimivat myös PIN-lukituksen aikana. 3 väärän PIN-koodin jälkeen kaikki PIN-koodit on estetty, kunnes lukitus päättyy.",
        "pinBehavior": "PIN-toiminta",
        "pinBehaviorHelp": "Hiljainen viritys poistetaan on tarkoitettu pakotetun virityksen poiston tilanteisiin",
        "sourceBehavior": "Lähteen toiminta",
        "sourceBehaviorHelp": "Erillinen SOS ei muuta hälytyksen tilaa",
        "silentDisarm": "Hiljainen virityksen poisto",
        "standaloneSos": "Erillinen SOS",
        "logIncidents": "Kirjaa SOS-tapahtumat",
        "logIncidentsHelp": "Tallenna merkinnät vain ylläpitäjille tarkoitettuun SOS-auditointilokiin",
        "requireAdminClear": "Vaadi ylläpitäjän PIN sulkemiseen",
        "requireAdminClearHelp": "Kun käytössä, tapahtuman sulkeminen vaatii ylläpitäjän PIN-koodin",
        "notifyGroupsHelp": "Sääntö sos_triggered-ilmoituksen kohteet",
        "notifyDevices": "Ilmoita laitteille",
        "notifyDevicesHelp": "Suorat laitekohteet sos_triggered-ilmoitussäännölle",
        "noEnabledDevices": "Ei käytössä olevia laitteita",
        "noSources": "SOS-lähteitä ei ole määritetty",
        "sourceMetaManaged": "Hallinnoitu anturi {{id}} – {{summary}}",
        "sourceMetaLegacy": "vanha lähde",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "Vaihda SOS-PIN",
        "addSource": "Lisää lähde",
        "changePinTitle": "Vaihda SOS-PIN",
        "newPin": "Uusi SOS-PIN",
        "confirmPin": "Vahvista SOS-PIN",
        "pinMinHelp": "Vähintään 6 numeroa",
        "clearIncidentTitle": "Sulje SOS-tapahtuma",
        "clearWarning": "SOS:n sulkeminen kuittaa aktiivisen tapahtuman.",
        "clearAdminDisabled": "Ylläpitäjän PIN -vaatimus on poistettu käytöstä sulkemistoimilta.",
        "clearPolicyTitle": "Sulkemiskäytäntö",
        "clearPolicyWarning": "Tämän asetuksen muuttaminen vaatii ylläpitäjän PIN-koodin.",
        "addSourceTitle": "Lisää SOS-lähde",
        "editSourceTitle": "Muokkaa SOS-lähdettä",
        "sourceDialogWarning": "SOS-lähteet on lisättävä ensin hallinnoiduiksi antureiksi Anturit- tai Laitteet-välilehdillä. Valitse tässä oma vain hätätilanteisiin tarkoitettu anturi; se poistetaan tavallisista vyöhykkeistä ja sijoitetaan piilotettuun SOS-vyöhykkeeseen.",
        "sourceDialogHelp": "Valittu anturi voi laukaista SOS:n RF Bridge -tapahtumista, HA-entiteettisidonnoista, ulkoisista tapahtumalähteistä tai manuaalisista/mukautetuista anturisyötöistä, kunhan nämä syötteet ratkeavat tähän hallinnoituun anturiin.",
        "pickManagedSensor": "Valitse hallinnoitu anturilähde...",
        "noManagedSensors": "Hallinnoituja antureita ei ole saatavilla. Lisää hätäsyöte ensin Anturit- tai Laitteet-osiossa ja palaa sitten tänne.",
        "supportedThrough": "Tuettu: {{summary}}",
        "movedToTab": "SOS- ja pakkohälytystoiminta määritetään nyt SOS / Pakko -välilehdellä. Käyttäjien tunnisteet pysyvät täällä; hätätoiminta, lähteet ja tapahtumatyökalut ovat omassa työnkulussaan.",
        "openSosTab": "Avaa SOS / Pakko"
      },
      "dialogs": {
        "changePinTitle": "Vaihda PIN – {{name}}",
        "currentAdminPin": "Nykyinen ylläpitäjän PIN",
        "newPin": "Uusi PIN",
        "confirmNewPin": "Vahvista uusi PIN",
        "removeUserTitle": "Poista käyttäjä – {{name}}",
        "removeUserWarning": "Tämä poistaa käyttäjän {{name}} järjestelmästä pysyvästi. Hänen nimensä ei enää näy tulevissa toimintalokin merkinnöissä. Jos haluat säilyttää historian ehjänä ja estää pääsyn, poista tili käytöstä kohdassa Muokkaa.",
        "removalAuthHelp": "Vaaditaan poiston valtuuttamiseksi",
        "removeUser": "Poista käyttäjä"
      },
      "credentialsPanel": {
        "help": "Laitteistotunnisteet noudattavat tämän käyttäjän olemassa olevia roolioikeuksia.",
        "addTag": "Lisää tagi",
        "addRfid": "Lisää RFID",
        "addFingerprint": "Lisää sormenjälki",
        "rfidTags": "RFID-tagit",
        "fingerprints": "Sormenjäljet",
        "tagIdentities": "Tagitunnisteet",
        "noRfid": "RFID-tunnisteita ei ole määritetty.",
        "noFingerprints": "Sormenjälkitunnisteita ei ole määritetty.",
        "noTagIdentities": "Yhtenäisiä tagitunnisteita ei ole määritetty.",
        "rfidTag": "RFID-tagi",
        "fingerprint": "Sormenjälki",
        "tagIdentity": "Tagitunniste",
        "noTagAliases": "Ei aliaksia",
        "linkAlias": "Liitä alias",
        "revokeAlias": "Mitätöi alias",
        "deleteAlias": "Poista alias",
        "revoked": "Mitätöity",
        "unverified": "Vahvistamaton",
        "finger": "Sormi {{id}}",
        "maskedUidUnavailable": "Peitetty UID ei saatavilla",
        "panel": "Paneeli {{id}}",
        "confidence": "Luotettavuus {{value}}",
        "created": "Luotu {{value}}",
        "lastUsed": "Viimeksi käytetty {{value}}",
        "noActiveEnrollment": "Ei aktiivista tunnisteen rekisteröintiä.",
        "fingerprintEnrollmentActive": "Sormenjäljen rekisteröinti käynnissä",
        "rfidEnrollmentActive": "RFID-rekisteröinti käynnissä",
        "tagEnrollmentActive": "Tagin rekisteröinti käynnissä",
        "enrollmentUser": "Käyttäjä: {{user}}",
        "enrollmentPanel": "Paneeli: {{panel}}",
        "enrollmentReader": "Lukija: {{reader}}",
        "enrollmentStarted": "Aloitettu: {{time}}",
        "enrollmentExpires": "Vanhenee: {{time}}",
        "fingerSlot": "Sormipaikka: {{id}}",
        "tagScanProgress": "Tagin lukuja tallennettu: {{count}} / 2. Lue sama tagi toisen kerran vahvistaaksesi sen.",
        "tagScanProgress_one": "Tagin lukuja tallennettu: {{count}} / 2. Lue sama tagi toisen kerran vahvistaaksesi sen.",
        "capturedAlias": "Tallennettu alias: {{value}}",
        "cancelEnrollment": "Peruuta rekisteröinti",
        "addCredentialTitle": "Lisää {{type}} – {{user}}",
        "addTagTitle": "Lisää tagi – {{user}}",
        "linkAliasTitle": "Liitä alias – {{name}}",
        "enrollHelp": "Aloittaa 3 minuutin rekisteröintiikkunan valitulla hallinnoidulla hälytyspaneelilla. Seuraava {{event}} sidotaan tälle käyttäjälle.",
        "tagEnrollHelp": "Aloittaa ohjatun tagin rekisteröintiikkunan. Rekisteröinnin aikaiset lukemat tallennetaan vain asennusta varten, eivätkä ne virittä hälytystä tai poista sen viritystä. Lue sama tagi kahdesti ja vahvista sitten.",
        "linkAliasHelp": "Tämä liittää valittuun tagitunnisteeseen uuden lukijakohtaisen aliaksen. Olemassa oleva tunniste ja oikeudet pysyvät ennallaan.",
        "fingerprintCompletion": "sormenjäljen rekisteröinnin valmistuminen",
        "rfidScan": "RFID-tagin lukeminen",
        "selectPanel": "Valitse hallinnoitu hälytyspaneeli...",
        "defaultHaTagReader": "Home Assistantin oletustagilukija",
        "labelOptional": "Nimike (valinnainen)",
        "fingerprintLabelHelp": "Tallennetun sormenjäljen kutsumanimi",
        "rfidLabelHelp": "Tallennetun tagin kutsumanimi",
        "tagIdentityLabelHelp": "Tämän yhtenäisen tagitunnisteen kutsumanimi",
        "startEnrollment": "Aloita rekisteröinti",
        "startTagEnrollment": "Aloita tagin rekisteröinti",
        "starting": "Aloitetaan...",
        "confirmTagTitle": "Vahvista tagin rekisteröinti",
        "confirmTagHelp": "Vahvista varmennettu tagialias {{value}}. Raakoja tagitunnuksia ei koskaan näytetä eikä tallenneta tässä paneelissa.",
        "confirmTag": "Vahvista tagi",
        "confirming": "Vahvistetaan...",
        "confirmTagFailed": "Tagin rekisteröinnin vahvistus epäonnistui.",
        "tagProtection": "Tagin suojaus",
        "compositeProtected": "UID + NDEF suojattu",
        "compositeProtectedHelp": "Tiukka yhdistelmävarmennus vaatii saman laitteisto-UID:n ja täydellisen järjestetyn NDEF-sisällön PN532-lukijalla.",
        "uidOnlyLegacy": "Vain UID · heikompi",
        "uidOnlyLegacyHelp": "Tämä vanha tunniste varmentaa vain laitteisto-UID:n, ja se voidaan kloonata. Päivitä se lukemalla se kahdesti PN532-lukijalla.",
        "compositeEnrollmentHelp": "Tämä PN532-lukija tallentaa tiukan UID + täydellisen NDEF-sormenjäljen kahden vastaavan lukemisen jälkeen.",
        "uidOnlyEnrollmentWarning": "Tämä lukija ei voi varmentaa NDEF:ää. Rekisteröinti on vain UID-pohjainen ja antaa heikomman kloonaussuojan.",
        "tagDetails": "Tagin turvalliset tiedot",
        "haUuidPresent": "Home Assistant -tagin UUID on olemassa",
        "haUuidAbsent": "Ei Home Assistant -tagin UUID:tä",
        "uidStage": "Laitteisto-UID",
        "ndefStage": "NDEF-sisältö",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Ei vaadita",
        "revokeAliasTitle": "Mitätöi tagialias",
        "revokeAliasHelp": "Aliaksen {{value}} mitätöinti poistaa sen käytöstä, mutta säilyttää auditointijäljen ja tagitunnisteen tietueen.",
        "deleteAliasTitle": "Poista tagialias",
        "deleteAliasHelp": "Aliaksen {{value}} poistaminen poistaa sen tunnisteesta. Käytä mitätöintiä, jos haluat näkyvän käytöstä poistetun tietueen.",
        "removeRfidTitle": "Poista RFID-tagi",
        "removeFingerprintTitle": "Poista sormenjälki",
        "removeHelp": "Tämä poistaa kohteen {{name}}. Sormenjäljen poisto poistaa myös paikan fyysiseltä lukijalta, ennen kuin taustajärjestelmän kartoitus poistetaan.",
        "removing": "Poistetaan...",
        "cancelTitle": "Peruuta tunnisteen rekisteröinti",
        "cancelHelp": "Peruuttaminen samasta istunnosta ei yleensä vaadi ylläpitäjän PIN-koodia. Jos taustajärjestelmä pyytää sitä, anna se tässä ja yritä uudelleen.",
        "adminPinOptional": "Ylläpitäjän PIN (valinnainen)",
        "cancelling": "Peruutetaan...",
        "enrollmentErrors": {
          "wrong_reader": "Lue valitulta lukijalta.",
          "wrong_source": "Lue valitusta lähdetyypistä.",
          "reader_enrollment_disabled": "Rekisteröinti on pois käytöstä tälle lukijalle.",
          "credential_value_missing": "Lukemassa ei ollut käyttökelpoista tagiarvoa.",
          "enrollment_mismatch": "Toinen lukeminen ei vastannut ensimmäistä. Lue sama tagi uudelleen.",
          "ndef_unavailable": "Lukija ei pystynyt lukemaan tämän tunnisteen vaatimaa NDEF-viestiä.",
          "ndef_malformed": "Tagi palautti virheellistä NDEF-sisältöä.",
          "ndef_too_large": "NDEF-viesti ylittää 2 KiB:n turvarajan.",
          "reader_cannot_verify_composite": "Valittu lukija ei voi varmentaa yhdistelmätagitunnistetta. Käytä PN532-lukijaa, jossa on RUBISEn nykyinen laiteohjelmisto.",
          "ha_tag_uuid_invalid": "NDEF-viesti sisältää virheellisen Home Assistant -tagin UUID:n.",
          "device_failed": "Sormenjälkimoduuli ei voinut suorittaa rekisteröintiä loppuun.",
          "fingerprint_slot_owned": "Tämä sormenjälki on jo rekisteröity RUBISE-käyttäjälle. Mitään ei muutettu.",
          "storage_write_failed": "Moduuli ei voinut tallentaa sormenjälkimallia. Tarkista moduuli ja yritä uudelleen.",
          "features_not_found": "Anturi ei pystynyt poimimaan riittävästi sormenjäljen yksityiskohtia. Aseta sormi uudelleen ja yritä uudelleen.",
          "sensor_error": "Sormenjälkianturi hylkäsi rekisteröintitoiminnon. Tarkista sen liitäntä ja yritä uudelleen.",
          "image_too_messy": "Sormenjäljen kuva oli liian epäselvä. Puhdista anturi, aseta sormi uudelleen ja yritä uudelleen.",
          "invalid_slot": "Moduuli hylkäsi valitun sormenjälkipaikan. Päivitä tallennettujen paikkojen luettelo ja yritä uudelleen.",
          "scans_do_not_match": "Kaksi sormenjälkilukemaa eivät täsmänneet. Mitään ei rekisteröity; yritä uudelleen samalla sormella ja aseta se lukemien välillä uudelleen.",
          "wrong_reader_named": "Luku tuli lukijalta {{reader}}. Lue valitulla lukijalla tai peruuta ja valitse {{reader}}.",
          "wrong_reader_disabled": "Luku tuli lukijalta {{reader}}, joka on pois käytöstä. Peruuta, ota {{reader}} käyttöön kohdassa Lukijasidonnat ja valitse se, kun rekisteröit uudelleen.",
          "credential_used_by_action_tag": "Tämä tunniste suorittaa jo toimintoja, joten se ei voi olla henkilökohtainen tunniste."
        },
        "tagVerified": "Tagi vahvistettu – 2 / 2 vastaavaa lukua tallennettu.",
        "waitingForConfirmation": "Odotetaan ylläpitäjän vahvistusta.",
        "confirmationExpiresIn": "Vahvistus vanhenee: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Ylläpitäjän PIN:iä ei hyväksytty. Varmennettu tagi odottaa yhä vahvistusta.",
          "config_lock_required": "Asetuslukon valtuutus vaaditaan.",
          "enrollment_not_found": "Tätä rekisteröintiistuntoa ei ole enää olemassa. Aloita rekisteröinti uudelleen.",
          "enrollment_not_verified": "Lue sama tagi kahdesti ennen vahvistamista.",
          "enrollment_expired": "Tagin lukuikkuna vanheni. Aloita rekisteröinti uudelleen.",
          "confirmation_expired": "Vahvistusikkuna vanheni. Aloita rekisteröinti uudelleen.",
          "credential_missing": "Varmennettu tunniste ei ole enää saatavilla. Aloita rekisteröinti uudelleen.",
          "credential_already_assigned_same_user": "Tämä tagi on jo määritetty tälle käyttäjälle.",
          "credential_already_assigned_other_user": "Tämä tagi on jo määritetty toiselle RUBISE-käyttäjälle. Poista tai siirrä se ennen uutta rekisteröintiä.",
          "user_not_found": "Valittua käyttäjää ei ole enää olemassa.",
          "reader_not_found": "Valittua tagilukijaa ei ole enää olemassa.",
          "reader_disabled": "Valittu tagilukija on pois käytöstä.",
          "storage_failed": "Tunnistetta ei voitu tallentaa. Varmennettu tagi on yhä saatavilla; yritä uudelleen.",
          "instance_reloaded": "Rekisteröinti peruttiin, koska RUBISE Home Alarm latautui uudelleen. Aloita rekisteröinti uudelleen."
        },
        "fingerprintSavedAs": "Tallennettu nimellä {{label}}.",
        "enrollmentExpiresIn": "Rekisteröinti vanhenee: {{time}}",
        "fingerprintSuccess": "Sormenjälki rekisteröity onnistuneesti.",
        "fingerprintFailed": "Sormenjäljen rekisteröinti päättyi: {{reason}}",
        "fingerprintProgress": "Sormenjäljen tallennus {{current}} / {{total}} hyväksytty.",
        "fingerprintReposition": "Nosta sormesi, aseta se uudelleen ja lue uudelleen.",
        "fingerprintReady": "Aseta sama sormi anturille {{total}} kertaa. Nosta ja aseta se uudelleen jokaisen hyväksytyn tallennuksen jälkeen.",
        "fingerprintFinalizing": "Molemmat lukemat hyväksyttiin. Varmistetaan tallennettu malli ja viimeistellään sen suojattu sidonta...",
        "tagReaderChoiceHelp": "Valitse lukija, jolla luet tagin. Kun olet aloittanut rekisteröinnin, lue tagi kahdesti.",
        "tagScanFirst": "Lue tagi valitulla lukijalla.",
        "tagReviewHelp": "Tarkista tiedot, aloita sitten rekisteröinti ja lue tagi kahdesti tällä lukijalla.",
        "tagEnrolled": "Tagi rekisteröity",
        "rfidEnrolled": "RFID-tunniste rekisteröity",
        "fingerprintEnrolled": "Sormenjälki rekisteröity",
        "enrollmentFailed": "Rekisteröinti ei valmistunut",
        "enrollmentEnded": "Rekisteröinti päättyi: {{reason}}",
        "panelScannerGroup": "Hälytyspaneelin skanneri",
        "panelScannerBusy": "{{panel}} (varattu)",
        "panelScannerHelp": "Paneeli näyttää henkilön nimen ja rekisteröi seuraavan lukemansa QR-koodin, viivakoodin tai NFC-tagin. Yksi lukeminen riittää.",
        "copyNote": "Tulostetut QR-koodit ja viivakoodit voi kopioida. Käytä niitä vain, kun kopioinnin riski on hyväksyttävä.",
        "panelScanTitle": "Lue hälytyspaneelilla",
        "panelScanWaiting": "Odotetaan lukemista laitteella {{panel}}.",
        "panelScanRegistered": "Rekisteröity: {{value}}",
        "panelScanSameUser": "Tällä henkilöllä on jo tämä koodi tai tagi.",
        "panelScanOtherUser": "Tämä koodi tai tagi kuuluu jo jollekin toiselle. Mitään ei muutettu.",
        "panelScanExpired": "Mitään ei luettu ajoissa.",
        "panelScanCancelled": "Lukupyyntö peruttiin.",
        "panelScanAction": "Lue hälytyspaneelilla",
        "panelScannerChoose": "Tai lue hälytyspaneelina toimivalla tabletilla:",
        "panelScanHold": "{{panel}} pyytää nyt lukemaan henkilölle {{user}}. Pidä QR-koodi, viivakoodi tai NFC-tagi sen kameran tai NFC-lukijan edessä.",
        "panelScanHelp": "Rekisteröi QR-koodi, viivakoodi tai NFC-tagi sellaisen tabletin kameralla tai NFC-lukijalla, jossa RUBISE-sovellus toimii hälytyspaneelina. Yksi lukeminen riittää. Ylläpitäjät voivat tehdä sen myös RUBISE-sovelluksessa kohdassa Työkalut → Tunnisteet.",
        "panelScanNoPanels": "Yhtään hälytyspaneelia ei ole vielä yhdistetty. Anna tabletille Hälytyspaneeli-rooli RUBISE-sovelluksessa, jotta voit lukea sillä täällä."
      },
      "temporaryAccess": {
        "title": "Tilapäinen pääsy",
        "addGuest": "Lisää tilapäinen vieras",
        "enable": "Ota tilapäinen pääsy käyttöön",
        "help": "Rajoita tämä käyttäjä ja kaikki hänen tunnisteensa aikaikkunaan. Vanheneminen estää pääsyn, mutta ei poista käyttäjää käytöstä eikä poista häntä.",
        "starts": "Alkaa",
        "ends": "Päättyy",
        "timezone": "Aikavyöhyke",
        "quickDuration": "Pikavalinta kestolle",
        "sharedGuestWarning": "Jaetut vierastilit heikentävät lokin tarkkuutta, koska useat ihmiset voivat käyttää samaa PIN-koodia tai tagia.",
        "quick2h": "2 tuntia",
        "quick4h": "4 tuntia",
        "quick1d": "1 päivä",
        "quickWeekend": "Viikonloppu",
        "quick1w": "1 viikko",
        "credentialsFollow": "Tämän käyttäjän tunnisteet noudattavat samaa tilapäisen pääsyn ikkunaa.",
        "unlimited": "Rajoittamaton pääsy",
        "activeUntil": "Aktiivinen {{time}} asti",
        "startsAt": "Alkaa {{time}}",
        "expiredAt": "Vanheni {{time}}",
        "status": {
          "unlimited": "Rajoittamaton",
          "active": "Tilapäinen aktiivinen",
          "scheduled": "Ajastettu",
          "expired": "Vanhentunut",
          "disabled": "Pois käytöstä"
        },
        "errors": {
          "endRequired": "Valitse tilapäisen pääsyn päättymisaika",
          "invalidRange": "Tilapäisen pääsyn päättymisajan on oltava alkamisajan jälkeen"
        },
        "filters": {
          "all": "Kaikki",
          "active": "Aktiiviset",
          "scheduled": "Ajastetut",
          "expired": "Vanhentuneet",
          "disabled": "Pois käytöstä",
          "temporary": "Vain tilapäiset"
        },
        "noFilterMatches": "Yksikään käyttäjä ei vastaa tätä suodatinta"
      },
      "modern": {
        "summary": {
          "total": "Käyttäjät",
          "active": "Aktiiviset",
          "expired": "Vanhentuneet",
          "disabled": "Pois käytöstä",
          "scheduled": "Ajastetut",
          "temporary": "Tilapäiset"
        },
        "status": {
          "active": "Aktiivinen",
          "expired": "Vanhentunut",
          "disabled": "Pois käytöstä",
          "scheduled": "Ajastettu"
        },
        "noPin": "Ei PIN-koodia",
        "setPin": "Aseta PIN",
        "temporary": "Tilapäinen",
        "editUser": "Muokkaa käyttäjää",
        "configured": "Määritetty",
        "expandUser": "Laajenna {{name}}",
        "changePin": "Vaihda PIN",
        "filterLabel": "Suodata käyttäjiä",
        "search": "Hae käyttäjiä",
        "userEnabled": "Käyttäjä käytössä",
        "collapseUser": "Tiivistä {{name}}",
        "accessWindow": "Pääsyikkuna",
        "userId": "Käyttäjätunnus: {{id}}",
        "currentAccess": "Nykyinen pääsy",
        "notConfigured": "Ei määritetty",
        "lockoutPolicy": "Lukituskäytäntö",
        "pinConfigured": "PIN määritetty",
        "securityStatus": "Turvallisuuden tila",
        "credentialSummary": "{{count}} tunnistetta",
        "credentialSummary_one": "{{count}} tunniste",
        "credentialAccess": "Tunnisteiden käyttö",
        "summaryLabel": "Käyttäjien käyttöoikeuksien yhteenveto",
        "accessPermissions": "Pääsy ja oikeudet",
        "noCredentials": "Tunnisteita ei ole määritetty",
        "sharedLockoutPolicy": "Käyttää järjestelmän PIN-lukituskäytäntöä",
        "removalImpact": "Käyttäjän poistamisen vaikutuksen alaiset tunnisteet",
        "noMatches": "Yksikään käyttäjä ei vastaa näitä suodattimia tai hakua.",
        "roleDescriptions": {
          "guest": "Rajoitetut hälytysoikeudet määritetyn roolin ja pääsyikkunan mukaisesti.",
          "user": "Tavalliset hälytysohjausoikeudet määritettyjen roolioikeuksien mukaisesti.",
          "admin": "Täydet asetus- ja hälytysohjausoikeudet PIN- ja Asetuslukko-vaatimusten mukaisesti. Ylläpitäjäprofiilit voivat muuttaa kaikkia asetuksia ja avata asetukset sovelluksesta. Päivittäiseen käyttöön määritä Käyttäjä-profiili."
        },
        "roleChangeWarning": "Roolin vaihtaminen roolista {{from}} rooliin {{to}} muuttaa sitä, mitä tämä käyttäjä voi valtuuttaa.",
        "pinInactiveHelp": "Tämä PIN säilyy tallennettuna, mutta ei voi valtuuttaa toimintoja, kun käyttäjä ei ole aktiivinen.",
        "securitySummary": "Nykyinen pääsy: {{status}}. {{count}} laitteistotunnistetta perii tämän käyttäjän roolin ja pääsyikkunan.",
        "securitySummary_one": "Nykyinen pääsy: {{status}}. {{count}} laitteistotunniste perii tämän käyttäjän roolin ja pääsyikkunan.",
        "noCredentialsHelp": "Lisää tagi, RFID-tunniste tai sormenjälki, jotta yhteensopivat luotetut lukijat voivat tunnistaa tämän käyttäjän.",
        "disableWarning": "Tämän käyttäjän poistaminen käytöstä estää heti hänen PIN-koodinsa ja tunnisteidensa käytön hälytystoimintojen valtuuttamiseen.",
        "subtitle": "Hallitse käyttäjien oikeuksia, PIN-koodeja, tilapäistä pääsyä ja tunnisteita, kuten tageja, RFID:tä ja sormenjälkiä.",
        "pinSecurityHelp": "PIN-koodit valtuuttavat tuetut hälytystoiminnot, ja niihin sovelletaan edelleen PIN-lukitusta sekä tämän käyttäjän pääsyn tilaa.",
        "managePin": "Hallitse PIN-koodia",
        "authentication": "Todennus",
        "adminManagementNote": "Ylläpitäjäprofiilit voivat muuttaa kaikkia asetuksia ja avata asetukset sovelluksesta. Päivittäiseen käyttöön määritä Käyttäjä-profiili."
      },
      "credentialsManager": {
        "usersTab": "Käyttäjät",
        "credentialsTab": "Tunnisteet",
        "summary": {
          "total": "Yhteensä",
          "enabled": "Aktiiviset",
          "disabled": "Pois käytöstä",
          "fingerprint": "Sormenjäljet",
          "rfid": "RFID",
          "tag": "Tagit",
          "action_tag": "Toimintotunnisteet"
        },
        "filterBySource": "Suodata lähteen mukaan",
        "filters": {
          "fingerprint": "Sormenjäljet",
          "active": "Aktiiviset",
          "signed_out": "Kirjattu ulos",
          "disabled": "Pois käytöstä",
          "expired": "Vanhentuneet",
          "needs_attention": "Vaativat huomiota",
          "rfid": "RFID",
          "all": "Kaikki tunnisteet",
          "tag": "Tagit",
          "action_tag": "Suorittaa toimintoja"
        },
        "types": {
          "fingerprint": "Sormenjälki",
          "rfid": "RFID",
          "tag": "Tagi",
          "action_tag": "Suorittaa toimintoja"
        },
        "status": {
          "active": "Aktiivinen",
          "signed_out": "Kirjattu ulos",
          "disabled": "Pois käytöstä",
          "revoked": "Mitätöity",
          "expired": "Vanhentunut",
          "scheduled": "Ajastettu",
          "needs_attention": "Vaatii huomiota",
          "confirmed": "Vahvistettu",
          "offline": "Lukija ei ole verkossa",
          "pending_cleanup": "Siivous odottaa"
        },
        "continue": "Jatka",
        "created": "Luotu",
        "confirmAction": "Vahvista",
        "owner": "Omistaja",
        "allUsers": "Kaikki käyttäjät",
        "lastUsed": "Viimeksi käytetty",
        "allReaders": "Kaikki lukijat",
        "allSources": "Kaikki lähteet",
        "lastReader": "Viimeisin lukija",
        "neverUsed": "Ei vielä käytetty",
        "chooseUser": "Valitse käyttäjä",
        "addCredential": "Lisää tunniste",
        "filterByUser": "Suodata käyttäjän mukaan",
        "readerBinding": "Lukijasidonta",
        "testCredential": "Testaa valmius",
        "credentialType": "Tunnisteen tyyppi",
        "allowedActions": "Sallitut toiminnot",
        "readerBindings": "Lukijasidonnat",
        "filterByReader": "Suodata lukijan mukaan",
        "effectiveStatus": "Tehollinen tila",
        "actionTitles": {
          "enable": "Ota tunniste käyttöön",
          "delete": "Poista tunniste",
          "binding_enable": "Ota lukijasidonta käyttöön",
          "disable": "Poista tunniste käytöstä",
          "binding_disable": "Poista lukijasidonta käytöstä",
          "policy": "Muokkaa valtuutuskäytäntöä"
        },
        "title": "Tunnisteiden hallinta",
        "manageUser": "Hallitse tunnisteita",
        "summaryLabel": "Tunnisteiden yhteenveto",
        "search": "Hae tunnisteita",
        "userAccess": "Käyttäjän pääsyikkuna",
        "hardwareAuthority": "Laitteiston omistajuus",
        "identityDetails": "Tunniste ja käyttöoikeudet",
        "attentionOnly": "Vain huomiota vaativat",
        "fingerprintBinding": "{{reader}} · malli {{slot}}",
        "navigationLabel": "Käyttäjät ja tunnisteet",
        "anyReader": "Mikä tahansa yhteensopiva lukija",
        "filterByTypeStatus": "Suodata tyypin tai tilan mukaan",
        "activity": "Viimeaikainen toiminta ja testi",
        "expandCredential": "Laajenna tunnisteen tiedot",
        "collapseCredential": "Tiivistä tunnisteen tiedot",
        "inheritRole": "Perii käyttäjän roolioikeudet",
        "noActivity": "Ei viimeaikaista tunnistetoimintaa.",
        "security": "Turvallisuus ja laitteiston toimivalta",
        "testing": "Tarkistetaan tunnisteen valmiutta...",
        "testFailed": "Tunnisteen valmiustesti epäonnistui.",
        "aliasBindingSummary": "Aliakset: {{aliases}} · Lukijasidonnat: {{bindings}}",
        "empty": "Yksikään tunniste ei vastaa näitä suodattimia.",
        "actionHelp": {
          "binding_enable": "Ota tämä laitteistosidonta käyttöön tunnisteelle {{name}}.",
          "disable": "Poista {{name}} käytöstä poistamatta sen aliaksia tai laitteistosidontoja.",
          "delete": "Poista {{name}} pysyvästi. Laitteistosidonnat on poistettava ensin.",
          "binding_disable": "Poista tämä laitteistosidonta käytöstä poistamatta laitteen mallia.",
          "enable": "Ota {{name}} käyttöön ja anna sen noudattaa omistajan nykyistä käyttöoikeuskäytäntöä.",
          "policy": "Valitse, miten {{name}} toimii onnistuneen lukemisen jälkeen. Tämä ohitus on ensisijainen järjestelmän oletukseen nähden, ellei lukijakohtainen sidonta ohita sitä."
        },
        "noAliases": "Tähän tunnisteeseen ei ole liitetty aliaksia.",
        "noBindings": "Laitteistolukijasidontoja ei ole liitetty.",
        "chooseUserError": "Valitse käyttäjä, joka omistaa tämän tunnisteen.",
        "emptyHelp": "Tyhjennä suodattimet tai lisää muu kuin PIN-tunniste.",
        "testNeedsAttention": "Ei valmis: {{status}}. Hälytystoimintoa ei suoritettu.",
        "userSummary": "{{total}} yhteensä · {{tag}} tagia · {{rfid}} RFID · {{fingerprint}} sormenjälkeä",
        "testReady": "Valmis. Tämä testi ei virittänyt, poistanut viritystä eikä todentanut toimintoa.",
        "userSummaryHelp": "PIN-koodit pysyvät erillisinä. Tagit, RFID-tunnisteet ja sormenjäljet hallitaan keskitetysti.",
        "subtitle": "Hallitse muita kuin PIN-tunnisteita, aliaksia, lukijasidontoja, käyttöoikeuksia, rekisteröintiä ja viimeaikaista tunnistetoimintaa yhdessä paikassa.",
        "hardwareAuthorityHelp": "RUBISE omistaa loogisen tunnisteen ja käyttöoikeuskäytännön. Lukija tai ESPHome-laite omistaa edelleen fyysisen sormenjälki- tai RFID-mallinsa.",
        "aliases": "Aliakset",
        "authorization": {
          "behavior": "Toiminta",
          "authenticationPolicy": "Todennuskäytäntö",
          "directAction": "Suora toiminto",
          "addBinding": "Lisää sidonta",
          "scope": "Myöntämisen laajuus",
          "readerTrust": "Lukijan luottamus",
          "chooseReader": "Valitse lukija",
          "chooseCredential": "Valitse tunniste",
          "directActionType": "Suoran toiminnon tyyppi",
          "systemDefaults": "Järjestelmän turvalliset oletukset",
          "editPolicy": "Valtuutuskäytäntö",
          "disarmedAction": "Toiminto viritys poistettuna",
          "controlSurfaces": "Sallitut ohjauspinnat",
          "window": "Valtuutusikkuna (sekuntia)",
          "readerOverrides": "Tunniste- ja lukijakohtaiset ohitukset",
          "noOverrides": "Ei tunnistekohtaisia lukijaohituksia.",
          "systemDefaultsHelp": "Käytetään vain, kun mikään tunniste tai lukijasidonta ei valitse toimintaa."
        },
        "help": {
          "precedenceTitle": "Käytäntöjen etusijajärjestys",
          "privacyTitle": "Yksityisyys ja turvallisuus",
          "trustTitle": "Lukijan luottamus on yläraja",
          "title": "Tunnisteiden valtuutusopas",
          "directActionTitle": "Suorat ja tilatietoiset toiminnot",
          "ownershipTitle": "Tunnisteen ja laitteiston omistajuus",
          "nextActionTitle": "Kertakäyttöinen seuraavan toiminnon valtuutus",
          "intro": "Tunnisteiden hallinta on ainoa paikka, jossa RUBISE määrittää muut kuin PIN-tunnisteet ja päättää, mitä onnistunut esittäminen saa tehdä.",
          "trustBody": "Luottamus rajoittaa lukijan käyttämän toimivallan enimmäismäärää. Se ei koskaan valitse yksinään vaihtoehtoa Vain tunnistus, Valtuuta seuraava toiminto tai Suora toiminto.",
          "precedenceBody": "Käytössä oleva tunniste-ja-lukija-ohitus on ensisijainen, sitten tunnisteen oletus ja lopuksi järjestelmän oletus. Perityt kentät siirtyvät seuraavalle tasolle.",
          "ownershipBody": "RUBISE omistaa loogisen tunnisteen, aliakset, käyttöoikeudet ja valtuutuksen. MQTT-, ESPHome- ja Home Assistant -sivut omistavat vain lukijan siirtoyhteyden tai fyysisen laitteiston määrityksen.",
          "directActionBody": "Suora toiminto käyttää heti normaalia hälytysputkea. Tilatietoinen tila virittää vain, kun viritys on poistettu, ja pyytää virityksen poistoa, kun hälytys odottaa, on lauennut tai viritetty. Tuntemattomassa hälytyksen tilassa ei suoriteta toimintoa.",
          "nextActionBody": "Valtuuta seuraava toiminto luo yhden muistinvaraisen hyväksynnän määritetyille ohjauspinnoille ja aikaikkunalle. Ensimmäinen vastaava sallittu yritys kuluttaa sen. Se tyhjennetään uudelleenlatauksessa eikä sitä tallenneta varmuuskopioihin.",
          "privacyBody": "Julkinen data sisältää vain peitettyjä aliaksia ja turvallista toimintaa. PIN-koodeja, raaka-UID-tunnisteita, sormenjälkimalleja, salaisuuksia ja ajonaikaisia hyväksyntöjä ei koskaan näytetä täällä. Kaikki toiminnot noudattavat silti käyttäjän oikeuksia, käyttöoikeuksia, hälytyksen tilaa ja anturitarkistuksia."
        },
        "enrollmentHelp": "Aloita ohjattu rekisteröinti, esitä tunniste valitulle lukijalle ja seuraa tosiaikaista laskuria ja vahvistusvaiheita.",
        "userGroupSummary": "{{count}} tunnistetta · {{active}} aktiivista",
        "userGroupSummary_one": "{{count}} tunniste · {{active}} aktiivinen",
        "userGroupAttention": "{{count}} vaatii huomiota",
        "userGroupAttention_one": "{{count}} vaatii huomiota"
      },
      "profileAuth": {
        "setupRequired": "Asennus vaaditaan",
        "configured": "Määritetty",
        "allowed": "Sallittu",
        "unlink": "Pura yhdistäminen",
        "password": "Salasana",
        "haUser": "Home Assistant -käyttäjä",
        "linkHaUser": "Yhdistä HA-käyttäjä",
        "pinLogin": "PIN-kirjautuminen",
        "resetPassword": "Nollaa salasana",
        "heading": "Profiilin kirjautuminen – {{name}}",
        "personalActivation": "Henkilökohtaisen puhelimen aktivointi",
        "setupCodeTitle": "Kertakäyttöinen salasanan asennuskoodi",
        "noLinks": "Yhtään Home Assistant -käyttäjää ei ole yhdistetty.",
        "adminApprovalRequired": "Vaatii ylläpitäjän hyväksynnän",
        "personalRegistration": "Salli henkilökohtaisen puhelimen rekisteröinti",
        "setupCodeHelp": "Tämä koodi näytetään vain kerran ja vanhenee 15 minuutissa.",
        "personalRegistrationHelp": "Käyttäjä voi aktivoida uusia henkilökohtaisia puhelimia. Olemassa olevia puhelimia ei mitätöidä, kun tämä poistetaan käytöstä.",
        "haLinkWarning": "Jokainen, joka voi kirjautua jaettuun Home Assistant -tiliin, pääsee automaattisesti tähän RUBISE-profiiliin hyväksytyltä henkilökohtaiselta laitteelta.",
        "passwordRequired": "Vaatii sovellussalasanan. Ylläpitäjät eivät voi kirjautua sovellukseen hälytys-PIN-koodillaan; nollaa salasana antaaksesi heille kertakäyttöisen asennuskoodin.",
        "open": "Profiilin kirjautuminen"
      },
      "absence": {
        "open": "Poissa…",
        "manage": "Poissaolo…",
        "badge": "Poissa",
        "badgeUntil": "Poissa {until} asti",
        "dialogTitle": "{name} on poissa",
        "explain": "Merkitse joku Poissa-tilaan, kun hän on poissa, esimerkiksi matkalla. Kaikki palautuu itsestään, kun poissaolo päättyy.",
        "effectAlerts": "Heidän puhelimensa eivät saa hälytysilmoituksia.",
        "effectDeparture": "Puhelimen lähtö ohittaa heidät: heidän omat lähtösääntönsä keskeytyvät, eivätkä he koskaan estä tai viivytä muiden virittämistä.",
        "effectSos": "SOS- ja pakkohälytykset tavoittavat heidät silti, jos he ovat SOS-vastaanottaja.",
        "effectApp": "He voivat yhä avata sovelluksen, nähdä hälytyksen ja käyttää PIN-koodiaan.",
        "untilDate": "Tiettyyn päivään ja aikaan asti",
        "until": "Poissa asti",
        "untilTurnedOff": "Kunnes joku päättää sen",
        "pinHelp": "Ylläpitäjän PIN vaaditaan poissaolon aloittamiseen, muuttamiseen tai päättämiseen.",
        "pinRequired": "Anna ylläpitäjän PIN.",
        "untilInvalid": "Valitse kelvollinen päivämäärä ja aika.",
        "untilPast": "Päättymisen on oltava tulevaisuudessa.",
        "noAdminWarning": "Jokainen ylläpitäjä olisi poissa, joten kukaan ei saisi turvallisuushälytyksiä, kuten ilmoituksia epäonnistuneista PIN-yrityksistä.",
        "start": "Merkitse poissaolevaksi",
        "update": "Tallenna muutokset",
        "end": "Päätä poissaolo",
        "saveFailed": "Poissaoloa ei voitu tallentaa.",
        "badgeOnHold": "Poissa · odottaa",
        "householdOnHold": "Kaikki kotitalouden jäsenet merkittäisiin silloin Poissa-tilaan, joten Poissa asetetaan odottamaan: hälytysilmoitukset tavoittavat kaikki, myös heidät, kunnes yhden henkilön poissaolo päättyy. Jos kaikki lähtevät matkalle, viritä Poissa tai Loma.",
        "householdUncovered": "Kaikki kotitalouden jäsenet merkittäisiin silloin Poissa-tilaan ja kotitalouden suojaus on pois päältä, joten kukaan ei saisi tietoa, jos hälytys laukeaa. Jos kaikki lähtevät matkalle, viritä Poissa tai Loma.",
        "onHoldNow": "Kaikki kotitalouden jäsenet on merkitty Poissa-tilaan, joten Poissa on odottamassa: hälytysilmoitukset tavoittavat kaikki, kunnes yhden henkilön poissaolo päättyy.",
        "householdUncoveredNow": "Kaikki kotitalouden jäsenet on merkitty Poissa-tilaan ja kotitalouden suojaus on pois päältä: kukaan ei saa tietoa, jos hälytys laukeaa.",
        "safeguardTitle": "Poissa olevat kotitalouden jäsenet",
        "safeguardExplain": "Poissa asetetaan aina vain käsin. Kotitalouden suojaus: jos kaikki, joilla on puhelin tai ilmoituskohde RUBISEssa, on merkitty Poissa-tilaan, Poissa asetetaan odottamaan ja hälytysilmoitukset tavoittavat edelleen kaikki. Tämän muuttaminen vaatii ylläpitäjän PIN-koodin.",
        "safeguardOn": "Kotitalouden suojaus päällä",
        "safeguardOff": "Kotitalouden suojaus pois",
        "safeguardTurnOn": "Ota kotitalouden suojaus käyttöön",
        "safeguardTurnOff": "Poista kotitalouden suojaus käytöstä",
        "safeguardOffWarning": "Kun suojaus on pois päältä, kaikkien merkitseminen Poissa-tilaan tarkoittaa, ettei kukaan saa tietoa hälytyksen laukeamisesta."
      },
      "pinRule": "PIN-koodissa on 4–10 numeroa.",
      "guestCannotDisarm": "Vieras voi virittää hälytyksen mutta ei poistaa viritystä. Valitse Käyttäjä, jos henkilön pitää päästä sisään hälytyksen ollessa päällä."
    },
    "modes": {
      "title": "Tilat",
      "labels": {
        "disarmed": "Viritys poistettu",
        "armed_home": "Viritetty kotona",
        "armed_away": "Viritetty poissa",
        "armed_night": "Viritetty yöksi",
        "armed_vacation": "Viritetty lomalle",
        "armed_custom_bypass": "Mukautettu ohitus",
        "triggered": "Lauennut",
        "pending": "Odottaa",
        "arming": "Viritetään",
        "arming_home": "Viritetään kotona",
        "arming_away": "Viritetään poissa",
        "sos_triggered": "SOS / Pakko lauennut",
        "sos_cleared": "SOS / Pakko suljettu"
      },
      "exitDelay": "Poistumisviive",
      "entryDelay": "Sisääntuloviive",
      "triggerDelay": "Laukaisuviive",
      "enabled": "Tila käytössä",
      "fields": {
        "modeLabel": "Tilan nimi",
        "modeLabelDescription": "Valinnainen mukautettu nimi, joka näkyy paneelissa ja älyhälytyskortissa. Jätä tyhjäksi, jos haluat käyttää valitun kielen käännettyä oletusta.",
        "triggerType": "Laukaisutyyppi",
        "triggerTypeDescription": "Välitön laukeaa heti. Sisääntuloviive antaa aikaa poistaa viritys, ennen kuin hälytys laukeaa.",
        "exitDelaySeconds": "Poistumisviive (sekuntia)",
        "exitDelayDescription": "Aika poistua, ennen kuin tämä tila viritetään.",
        "entryDelaySeconds": "Aika poistaa viritys, kun sisääntuloviivevyöhyke on lauennut.",
        "triggerTimeoutSeconds": "Laukeamisen aikakatkaisu (sekuntia)",
        "triggerTimeoutDescription": "Kuinka kauan hälytys voi pysyä laukeneena ennen automaattista palautusta.",
        "autoResetAfterTimeout": "Automaattinen palautus aikakatkaisun jälkeen",
        "autoResetDescription": "Kun ei käytössä, hälytys pysyy laukeneena, kunnes viritys poistetaan.",
        "activeZonesAndDelays": "Aktiiviset vyöhykkeet",
        "excludedSensors": "Anturipoikkeukset",
        "excludedSensorsDescription": "Sulje yksittäisiä antureita pois vain tästä tilasta, kun vyöhykevalinta ei riitä.",
        "delay": "Viive",
        "delayMinusOne": "Käytä tilan viivettä",
        "zoneDelayDescription": "Valitse, mitkä vyöhykkeet ovat suojattuja tässä tilassa.",
        "useTranslatedDefault": "Käytä käännettyä oletusta"
      },
      "triggerTypes": {
        "instant": "Välitön",
        "entry": "Sisääntuloviive"
      },
      "delays": {
        "title": "Ajoitus",
        "edit": "Aseta poistumisaika, sisääntuloaika ja hälytyksen kesto.",
        "exitDelay": "Poistumisviive",
        "entryDelay": "Sisääntuloviive",
        "triggerTimeout": "Laukeamisen aikakatkaisu",
        "autoReset": "Automaattinen palautus aikakatkaisun jälkeen",
        "summary": "Poistuminen: {exit} s · Sisääntulo: {entry} s · Laukeamisen aikakatkaisu: {timeout}",
        "stayTriggeredUntilDisarmed": "Hälytys pysyy laukeneena, kunnes viritys poistetaan.",
        "untilDisarmed": "Kunnes viritys poistetaan"
      },
      "zoneDelays": {
        "title": "Vyöhykeviiveet",
        "description": "Aseta eri sisääntuloviiveet yksittäisille vyöhykkeille.",
        "edit": "Muokkaa vyöhykeviiveitä",
        "useModeDefault": "Käytä tilan viivettä",
        "instant": "Välitön",
        "custom": "Mukautettu viive",
        "customSeconds": "Mukautettu viive sekunteina",
        "inactive": "Ei aktiivinen",
        "summary": {
          "default": "Käyttää tilan viivettä",
          "instant": "Välitön",
          "custom": "Mukautettu viive: {seconds} s"
        },
        "validation": {
          "invalid": "Anna mukautettu viive sekunteina."
        },
        "sharedSensorHelp": "Kun anturi kuuluu useampaan aktiiviseen vyöhykkeeseen, jokaisen sen sisältävän vyöhykkeen on annettava sille sama tehollinen viive. Yhdenmukaista nämä vyöhykeviiveet, ennen kuin tallennat tilan."
      },
      "summary": {
        "modes": "Tilat",
        "zonesUsed": "Käytetyt vyöhykkeet",
        "enabled": "Käytössä olevat tilat",
        "customDelays": "Mukautetut viiveet",
        "exceptions": "Anturipoikkeukset",
        "label": "Tilan asetusten yhteenveto"
      },
      "sections": {
        "timing": "Ajoitus",
        "protection": "Suojaus",
        "zoneDelays": "Vyöhykeviiveet",
        "identity": "Tilan tunniste",
        "exceptions": "Anturipoikkeukset",
        "impact": "Asetusten vaikutus",
        "identityHelp": "Aseta näyttönimi ja valitse, laukeaako suojattu anturin toiminta heti vai käynnistääkö se sisääntuloviiveen.",
        "impactHelp": "Nämä luvut kuvaavat mahdollisesti suojattuja antureita nykyisten asetusten mukaan. Anturien tosiaikainen saatavuus ja hälytysehdot arvioidaan, kun tilaa käytetään.",
        "notifications": "Hälytysilmoitukset",
        "notificationsHelp": "Valitse vakavuustaso, jota käytetään, kun tämä tila laukeaa ja myöhemmissä muistutuksissa laukeamisen jatkuessa. Sisääntuloviive ja muut ilmoitukset noudattavat omaa käytäntöään."
      },
      "card": {
        "emptyZone": "Tyhjä vyöhyke",
        "sensorCount": "{{count}} anturia",
        "sensorCount_one": "{{count}} anturi",
        "exceptionCount": "{{count}} poikkeusta",
        "exceptionCount_one": "{{count}} poikkeus",
        "zoneCount": "{{count}} aktiivista vyöhykettä",
        "zoneCount_one": "{{count}} aktiivinen vyöhyke",
        "customDelayCount": "{{count}} mukautettua viivettä",
        "customDelayCount_one": "{{count}} mukautettu viive",
        "noProtectedZones": "Ei suojattuja vyöhykkeitä",
        "activeExceptions": "Poikkeukset aktiivisissa vyöhykkeissä",
        "includesUnassigned": "Sisältää määrittämättömät anturit",
        "potentiallyProtected": "Mahdollisesti suojatut anturit",
        "noSensorsConfigured": "Tilakohtaisille poikkeuksille ei ole antureita käytettävissä.",
        "redundantException": "Ei tällä hetkellä aktiivisessa vyöhykkeessä; säilytetään tulevaa määritystä varten",
        "alwaysOnSensor": "Aina päällä -vyöhykkeessä; aina aktiivinen",
        "activateZoneForDelay": "Aktivoi vyöhyke kohdassa Suojaus, ennen kuin asetat vyöhykekohtaisen viiveen.",
        "noZonesConfigured": "Suojausvyöhykkeitä ei ole vielä määritetty. Luo vyöhykkeet, ennen kuin luotat tähän tilaan.",
        "noProtectedZonesHelp": "Tässä tilassa ei ole tällä hetkellä yhtään aktiivista suojausvyöhykettä. Se voidaan virittää, mutta tavalliset vyöhykkeiden anturit eivät laukaise sitä.",
        "unassignedWarning": "Määrittämättömät anturit ovat mukana. Uudet tai järjestämättömät anturit voivat vaikuttaa tähän tilaan, kunnes ne on määritetty tavalliseen vyöhykkeeseen."
      },
      "expand": "Laajenna tilan tiedot",
      "collapse": "Tiivistä tilan tiedot",
      "subtitle": "Vertaile ja määritä, miten kukin viritystila suojaa vyöhykkeitä, käsittelee ajoitusta ja sulkee pois yksittäisiä antureita.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Varoitus",
          "critical": "Kriittinen",
          "emergency": "Hätä",
          "device_default": "Käytä ilmoituslaitteen oletusta"
        },
        "cardSummary": "Ilmoitukset: {{severity}}",
        "label": "Hälytysilmoituksen vakavuus",
        "help": {
          "info": "Käyttää kunkin kohteen määritettyä Info-toimintaa.",
          "warning": "Käyttää kunkin kohteen määritettyä Varoitus-toimintaa.",
          "device_default": "Jokainen kohde käyttää omaa oletusilmoitustilaansa, ellei Viestieditori nimenomaisesti ohita sitä.",
          "emergency": "Käyttää kunkin kohteen määritettyä Hätä-toimintaa. Tämä voi käyttää vahvinta määritettyä toimitustapaa.",
          "critical": "Käyttää kunkin kohteen määritettyä Kriittinen-toimintaa. Tarkista äänen ja äänenvoimakkuuden ylikirjoituksen asetukset, ennen kuin luotat siihen."
        },
        "description": "Koskee Hälytys lauennut- ja Muistutus edelleen laukeneesta hälytyksestä -ilmoituksia tässä tilassa alkaneille tapahtumille. Viestieditorin nimenomainen toimitustapa on ensisijainen."
      },
      "sharedZones": "Yhteinen kaikille vyöhykkeille",
      "openSensors": {
        "title": "Avoimet ovet ja ikkunat",
        "description": "Mitä RUBISE tekee, kun ovi, ikkuna tai muu kontakti on auki viritettäessä. Liiketunnistimia ei tarkisteta.",
        "promptLabel": "Kun viritetään älyhälytyskortista",
        "prompt": {
          "confirm": "Kysy vahvistusta",
          "confirmHelp": "Luettele avoimet anturit ja viritä vasta, kun valitset Viritä silti.",
          "warn": "Viritä ja varoita",
          "warnHelp": "Viritä heti ja näytä, mitkä anturit ovat auki."
        },
        "armedLabel": "Jos anturi on yhä auki, kun hälytys viritetään",
        "armed": {
          "bypass": "Ohita, kunnes se sulkeutuu",
          "bypassHelp": "Hälytys viritetään, lähetetään Viritetty avoimilla antureilla -ilmoitus ja kyseinen anturi ohitetaan, kunnes se sulkeutuu. Sen jälkeen se suojaa normaalisti.",
          "violation": "Käsittele avautumisena",
          "violationHelp": "Avoin sisääntuloanturi käynnistää sisääntuloviiveen ja avoin välitön anturi laukaisee hälytyksen aivan kuin se olisi juuri avautunut."
        },
        "unattendedNote": "Ajastukset, puhelimen lähtö, MQTT, NFC-tagit sekä HomeKit tai Google eivät voi kysyä, joten ne virittävät ja varoittavat. Sovelluksen widgetit ja ilmoituspainikkeet virittävät ja varoittavat myös.",
        "allowedTitle": "Sallittu auki",
        "allowedDescription": "Kontaktit, jotka saavat olla auki tässä tilassa, kuten makuuhuoneen ovi yöllä. Niistä ei koskaan ilmoiteta, ja ne pysyvät ohitettuina, kunnes ne sulkeutuvat.",
        "notProtectedInMode": "ei suojattu tässä tilassa",
        "noContacts": "Ovi-, ikkuna- tai kontaktiantureita ei ole määritetty."
      }
    },
    "zones": {
      "title": "Vyöhykkeet",
      "addZone": "Lisää vyöhyke",
      "editZone": "Muokkaa vyöhykettä",
      "noZones": "Vyöhykkeitä ei ole määritetty",
      "zoneName": "Vyöhykkeen nimi",
      "zoneNameRequired": "Vyöhykkeen nimi vaaditaan",
      "options": {
        "title": "Vyöhykkeen toiminta"
      },
      "alwaysOn": {
        "label": "Aina päällä (24 tuntia)",
        "help": "Tämän vyöhykkeen anturit laukaisevat hälytyksen heti jokaisessa tilassa, myös tilassa Viritys poistettu sekä poistumis- ja sisääntuloviiveiden aikana. Mikään tila ei voi kytkeä niitä pois. Käytä kaasu-, vesi- tai peukalointiantureille, joiden on soitettava sireeniä.",
        "warning": "Hälytys, sireenit ja Hälytysreaktiot lauenvat yöt ja päivät, myös silloin, kun olet kotona ja viritys on poistettu. Lisää vain antureita, joiden on aina nostettava hälytys.",
        "badge": "Aina päällä",
        "impact": "Välitön jokaisessa tilassa, myös tilassa Viritys poistettu"
      },
      "confirmation": {
        "label": "Vaatii toisen anturin",
        "help": "Yksittäinen anturi ei laukaise hälytystä. Toisen, eri anturin tässä vyöhykkeessä on myös lauettava aikaikkunan sisällä. Vähentää vääriä hälytyksiä yksittäisestä viallisesta tai liian herkästä anturista.",
        "notWithAlwaysOn": "Ei käytettävissä Aina päällä -vyöhykkeelle, joka laukeaa heti.",
        "window": "Vahvistusikkuna",
        "note": "Yksittäinen laukeaminen tallennetaan vain historiaan. Yksittäinen ovikontakti tässä vyöhykkeessä ei laukaise hälytystä yksinään.",
        "needsTwo": "Kahden anturin vahvistus vaatii vähintään kaksi anturia vyöhykkeessä.",
        "windowRange": "Vahvistusikkunan on oltava 10–600 sekuntia.",
        "badge": "Toinen anturi {seconds} s sisällä"
      },
      "deleteZone": "Poista vyöhyke",
      "sensorsInZone": "Tämän vyöhykkeen anturit",
      "noSensorsDiscovered": "Antureita ei ole vielä löydetty",
      "assignedSensors": "Määritetyt anturit",
      "sensorCount": "{{count}} anturia",
      "sensorCount_one": "{{count}} anturi",
      "unassignedDescription": "{{count}} anturia, jotka eivät kuulu mihinkään vyöhykkeeseen",
      "unassignedDescription_one": "{{count}} anturi, joka ei kuulu mihinkään vyöhykkeeseen",
      "builtin": {
        "entrance": "Sisäänkäynti",
        "perimeter": "Ulkokehä",
        "interior": "Sisätilat",
        "unassigned": "Määrittämätön"
      },
      "summary": {
        "zones": "Vyöhykkeet",
        "empty": "Tyhjät vyöhykkeet",
        "assigned": "Määritetyt anturit",
        "unassigned": "Määrittämättömät anturit",
        "label": "Vyöhykkeiden asetusten yhteenveto"
      },
      "instant": "Välitön",
      "modeImpact": "Vaikutus tiloihin",
      "entryDelay": "Sisääntuloviive",
      "deleteDialog": {
        "title": "Poista vyöhyke",
        "confirm": "Poista vyöhyke",
        "delays": "Mukautettujen viiveiden viittaukset",
        "sensors": "Anturit, joilla ei ole muuta vyöhykettä, jäävät määrittämättömiksi",
        "modes": "Käytössä olevat tilat käyttävät tätä vyöhykettä",
        "question": "Poistetaanko {{zone}}? Tarkista vaikutukset ennen jatkamista.",
        "result": "Anturit itse säilytetään. Anturi jää määrittämättömäksi vain, jos sillä ei ole muuta tavallista vyöhykejäsenyyttä. Hälytystiloja ja ajoitusasetuksia ei muuteta muutoin."
      },
      "reviewModes": "Tarkista tilat",
      "customDelay": "{{seconds}} s mukautettu",
      "zoneIdentity": "Vyöhykkeen tunniste",
      "manageSensors": "Hallitse antureita",
      "assignSensors": "Määritä anturit",
      "modeCount": "{{count}} aktiivista tilaa",
      "modeCount_one": "{{count}} aktiivinen tila",
      "notUsedByModesShort": "Ei tilojen käytössä",
      "noSensors": "Antureita ei ole määritetty",
      "expand": "Laajenna vyöhykkeen tiedot",
      "entryDelayCount": "{{count}} sisääntuloviiveellä",
      "entryDelayCount_one": "{{count}} sisääntuloviiveellä",
      "collapse": "Tiivistä vyöhykkeen tiedot",
      "emptyState": {
        "title": "Luo ensimmäinen suojausvyöhykkeesi",
        "body": "Vyöhykkeet ryhmittelevät anturit alueiksi, joita viritetyt tilat voivat suojata. Lisää vyöhyke nyt ja määritä sitten löydetyt anturit."
      },
      "unassignedEmpty": "Kaikki löydetyt anturit on määritetty",
      "notUsedByModes": "Mikään käytössä oleva viritystila ei käytä tätä vyöhykettä.",
      "unassignedHelp": "Uudet anturit, joita ei ole vielä määritetty, näkyvät tässä.",
      "emptyZoneHelp": "Määritä anturit nyt tai pidä tämä vyöhyke valmiina tuleville laitteille.",
      "modeImpactHelp": "Vyöhykkeen jäsenyyden muutos vaikuttaa jokaiseen käytössä olevaan tilaan, joka suojaa tätä vyöhykettä.",
      "sensorPickerHelp": "Valitse tämän vyöhykkeen suojaamat anturit. Anturi voi kuulua useampaan kuin yhteen tavalliseen vyöhykkeeseen.",
      "subtitle": "Järjestä hälytysanturit selkeiksi suojausalueiksi ja tarkista, miten kukin vyöhyke osallistuu viritettyihin tiloihin.",
      "membershipWarning": "Jäsenyyden muuttaminen vaikuttaa {{count}} käytössä olevaan tilaan, jotka käyttävät tätä vyöhykettä. Tarkista niiden suojaus tallennuksen jälkeen.",
      "membershipWarning_one": "Jäsenyyden muuttaminen vaikuttaa {{count}} käytössä olevaan tilaan, joka käyttää tätä vyöhykettä. Tarkista sen suojaus tallennuksen jälkeen.",
      "unassignedWarning": "Näillä antureilla ei ole vyöhykettä, joten ne lasketaan jokaisessa viritystilassa. Valitse kullekin vyöhyke.",
      "overlapReview": {
        "back": "Takaisin",
        "memberships": "Vyöhykkeet: {{zones}}",
        "confirm": "Vahvista jaettu jäsenyys",
        "delayConflictTitle": "Yhdenmukaista vyöhykeviiveet ennen tallennusta",
        "title": "Vahvista jaettu anturijäsenyys",
        "modes": "Mahdollisesti vaikutuksen alaiset tilat: {{modes}}",
        "delayConflict": "Anturilla {{sensor}} on ristiriitaiset tehokkaat viiveet tilassa {{mode}}: {{zones}}.",
        "body": "Nämä anturit kuuluvat jo toiseen tavalliseen vyöhykkeeseen. Tarkista jaettu suojaus ennen tallennusta.",
        "warning": "Minkä tahansa jaetun anturin sisältävän vyöhykkeen aktivointi suojaa kyseistä fyysistä anturia. Yksi tapahtuma arvioidaan vain kerran."
      },
      "alsoBelongsTo": "Kuuluu myös: {{zones}}",
      "chooseZone": "Valitse vyöhyke",
      "elsewhere": {
        "updated": "Tätä vyöhykettä muutettiin juuri muualla. Muutokset näkyvät nyt myös tässä.",
        "conflict": "Tätä muutettiin myös muualla: {{changes}}. Tallennus säilyttää sinun versiosi.",
        "deleted": "Tämä vyöhyke poistettiin muualla. Jatka sulkemalla tämä ikkuna."
      },
      "alertOnlyMember": "Nyt vain huomautus: se ilmoittaa, mutta ei laukaise hälytystä. Valitse se, niin se siirtyy tähän vyöhykkeeseen.",
      "zoneNameTaken": "Vyöhyke nimeltä ”{{name}}” on jo olemassa. Valitse toinen nimi."
    },
    "sensorTypes": {
      "door": "Ovi",
      "contact": "Kontakti",
      "window": "Ikkuna",
      "pir": "Liike (PIR)",
      "motion": "Liike",
      "rf": "RF-signaali",
      "remote": "Kaukosäädin / painike",
      "vibration": "Tärinä",
      "smoke": "Savu",
      "co": "Hiilimonoksidi",
      "water": "Vesi",
      "unknown": "Tuntematon",
      "camera": "Kamera",
      "garage_door": "Autotallin ovi",
      "garage": "Autotallin ovi",
      "opening": "Aukko",
      "laser": "Lasersäde",
      "glass_break": "Lasin rikkoutuminen",
      "tamper": "Peukalointi",
      "gas": "Kaasu",
      "moisture": "Vesivuoto",
      "leak": "Vesivuoto",
      "occupancy": "Läsnäolo",
      "presence": "Läsnäolo",
      "heat": "Lämpö",
      "sound": "Ääni",
      "safety": "Turvallisuus"
    },
    "sensors": {
      "title": "Anturit",
      "managed": "Hallinnoidut anturit",
      "unmanaged": "Hallitsemattomat anturit",
      "integratedRfBridge": "Integroidun RF Bridgen anturit",
      "externalRfBridge": "Ulkoisen RF Bridgen yhteensopivuusanturit",
      "external": "Ulkoiset anturit",
      "custom": "Mukautetut anturit",
      "externalEventNormalization": "Ulkoisten tapahtumien normalisointi",
      "addSensor": "Lisää anturi",
      "promoteToManaged": "Ota hallintaan",
      "resetStats": "Nollaa tilastot",
      "clearHistory": "Tyhjennä historia",
      "inject": "Syötä",
      "reportStatistics": "Raportoi tilastot",
      "noCustomSensors": "Mukautettuja antureita ei ole vielä – lisää yksi alla, tai ne näkyvät tässä, kun ne otetaan hallintaan.",
      "unmanagedDescription": "{{count}} anturilla on toimintahistoria mutta ei hallinnoitua tietuetta",
      "unmanagedDescription_one": "{{count}} anturilla on toimintahistoria mutta ei hallinnoitua tietuetta",
      "unmanagedHelp": "joilla on toimintahistoria mutta ei hallinnoitua tietuetta",
      "unmanagedBadge": "Hallitsematon",
      "lastSeen": "Viimeksi nähty",
      "origins": {
        "integratedRfBridge": "RF Bridge, sisäinen",
        "externalRfBridge": "RF Bridge, ulkoinen yhteensopivuus",
        "external": "Ulkoinen"
      },
      "fields": {
        "sensorId": "Anturin tunnus",
        "sensorIdHelp": "Vain pieniä kirjaimia, numeroita ja alaviivoja",
        "sensorName": "Anturin nimi",
        "displayName": "Näyttönimi",
        "stateOverride": "Tilan ylikirjoitus (valinnainen)",
        "stateOverrideHelp": "esim. ”open” – jätä tyhjäksi tunnistaaksesi automaattisesti",
        "alarmStateOverride": "Hälytyksen tilan ylikirjoitus (valinnainen)",
        "alarmStateOverrideHelp": "Jätä tyhjäksi käyttääksesi hälytyksen nykyistä tilaa",
        "removeFromZones": "Poista vyöhykkeistä",
        "removeFromZonesHelp": "Poista tämä anturi kaikista määritetyistä hälytysvyöhykkeistä.",
        "removeFromHeatmap": "Poista lämpökartasta",
        "removeFromHeatmapHelp": "Piilota tämä anturi Lämpökartasta säilyttäen tavallinen toimintahistoria.",
        "clearHistoryHelp": "Poista tämän anturin toimintahistoria ja lämpökartta-/tilastotiedot pysyvästi.",
        "eventType": "Tapahtumatyyppi",
        "maps": "Kartoittaa",
        "label": "Nimike",
        "haEventType": "HA-tapahtumatyyppi",
        "mqttPerSensorTopic": "Anturikohtainen state topic",
        "mqttGenericSensorEvent": "Yleinen MQTT sensor_event -topic",
        "mqttGenericSensorEventHelp": "Tämä anturi kuuntelee jaetun MQTT sensor_event -topicin kautta. Payloadin on sisällettävä tämän anturin tunnus.",
        "activeOpenPayloads": "Aktiiviset/auki-payloadit",
        "inactiveClosedPayloads": "Ei aktiiviset/kiinni-payloadit",
        "binarySensorEntityHelp": "Tässä versiossa vain binary_sensor-entiteetit tuetaan hälytyssyötteinä.",
        "sensorType": "Anturin tyyppi"
      },
      "bindings": {
        "entityBindings": "Entiteettisidonnat",
        "noBindings": "Ei sidontoja – anturi vastaanottaa vain RF-tapahtumia",
        "addBinding": "Lisää sidonta",
        "addEntityBinding": "Lisää entiteettisidonta",
        "entityBinding": "Entiteettisidonta",
        "rfBridgeEvent": "RF Bridge -tapahtuma",
        "manualOnly": "Vain manuaalinen",
        "entityId": "Entiteetin tunnus",
        "activeStates": "Aktiiviset tilat (pilkuilla erotettuna)",
        "activeStatesHelp": "Oletus: ”on”",
        "kinds": {
          "ha_entity_state": "Entiteettisidonta",
          "rf_bridge_event": "RF Bridge -tapahtuma",
          "manual": "Vain manuaalinen",
          "mqtt_state": "MQTT-tilan aihe",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT-tilan aihe",
        "enableBinding": "Ota sidonta käyttöön",
        "mqttHelp": "MQTT-sidonnat muuntavat olemassa olevat MQTT-laiteviestit Home Alarm -anturitapahtumiksi.",
        "topic": "Topic",
        "topicHelp": "Jokerimerkkejä ei tueta versiossa v1.1.",
        "payloadFormatText": "Tekstipayload",
        "payloadFormatJson": "JSON-payload",
        "qos": "QoS",
        "ignoreRetained": "Ohita retained-viestit",
        "ignoreRetainedHelp": "Suositus. Retained MQTT -viestien ei yleensä pitäisi laukaista hälytyksiä.",
        "retainedCanTriggerAlarm": "Retained-viestit voivat laukaista hälytyksen",
        "retainedCanTriggerAlarmHelp": "Ota käyttöön vain, jos ymmärrät toistettujen retained-tilojen riskin.",
        "openPayloads": "Auki-payloadit",
        "closedPayloads": "Kiinni-payloadit",
        "activePayloads": "Aktiiviset payloadit",
        "inactivePayloads": "Ei aktiiviset payloadit",
        "wetPayloads": "Märät payloadit",
        "dryPayloads": "Kuivat payloadit",
        "detectedPayloads": "Havaittu-payloadit",
        "clearPayloads": "Ei havaintoa -payloadit",
        "jsonSensorIdPath": "JSON-anturitunnuksen polku",
        "jsonSensorIdPathHelp": "Pistepolku jaetuille topiceille, esimerkiksi payload.id",
        "jsonStatePath": "JSON-tilan polku",
        "jsonStatePathHelp": "Pakollinen JSON-tilassa, esimerkiksi state tai payload.state",
        "jsonEventPath": "JSON-tapahtuman polku",
        "jsonEventPathHelp": "Valinnainen. Ohittaa johdetun tapahtuman, jos se on olemassa.",
        "jsonNamePath": "JSON-nimen polku",
        "jsonNamePathHelp": "Valinnainen näyttönimen ohitus vain historiaa ja lokia varten.",
        "matchSensorId": "Täsmäytä anturin tunnus",
        "matchSensorIdHelp": "Suositellaan jaetuille JSON-topiceille, jotta yksi topic voi syöttää useita hallinnoituja antureita.",
        "retainedWarning": "Älä anna retained-viestien laukaista hälytyksiä, ellet nimenomaisesti halua toistetun retained-tilan pääsevän hälytysputkeen.",
        "validation": {
          "entityIdRequired": "Entiteetin tunnus vaaditaan",
          "topicRequired": "Topic vaaditaan",
          "wildcardsNotSupported": "MQTT-jokerimerkkejä ei vielä tueta tässä",
          "invalidQos": "QoS:n on oltava 0, 1 tai 2",
          "payloadMappingRequired": "Lisää tekstitilaa varten vähintään yksi payload-kartoitus",
          "jsonStatePathRequired": "JSON-tilan polku vaaditaan",
          "payloadMappingOverlap": "Sama normalisoitu arvo ei voi tarkoittaa sekä aktiivista että ei aktiivista: {{values}}",
          "invalidNumber": "Anna kokonaisluku väliltä 0–{{max}}."
        },
        "editBinding": "Muokkaa sidontaa",
        "normalization": "Payloadin normalisointi",
        "trimWhitespace": "Poista ympäröivät tyhjät merkit",
        "trimWhitespaceHelp": "Poistaa välilyönnit, sarkaimet ja rivinvaihdot ennen täsmäytystä.",
        "normalizeLineEndings": "Normalisoi rivinvaihdot",
        "normalizeLineEndingsHelp": "Käsittelee Windowsin ja Unixin rivinvaihtoja yhdenmukaisesti.",
        "caseSensitive": "Kirjainkoon huomioiva täsmäytys",
        "caseSensitiveHelp": "Kun käytössä, ON ja on ovat eri payloadeja.",
        "stripSurroundingQuotes": "Poista täsmäävät ympäröivät lainausmerkit",
        "stripSurroundingQuotesHelp": "Edistynyt yhteensopivuusasetus laitteille, jotka sisältävät kirjaimellisia lainausmerkkejä.",
        "unknownPayloadPolicy": "Tuntemattoman payloadin toiminta",
        "rejectKeepState": "Hylkää ja säilytä anturin nykyinen tila",
        "removeKeepsSensor": "Sidonnan poistaminen säilyttää hallinnoidun anturin ja varaa sen anturitunnuksen. Käytä Poista anturi -toimintoa poistaaksesi anturin ja vapauttaaksesi sen tunnuksen.",
        "autoClearSeconds": "Palauta tilaan ei havaintoa (sekuntia)",
        "burstAndHealth": "Toistot ja valvonta",
        "retriggerSeconds": "Toistoikkuna (sekuntia)",
        "supervisionHours": "Ilmoita puuttuvaksi (tuntia)",
        "presetHealth": "Ohjattu asennus määrittää myös: {{fields}}.",
        "supervisionHoursHelp": "Merkitse anturi hiljaiseksi ja ilmoita, kun mitään ei ole saapunut näin pitkään aikaan. Arvo 0 tai tyhjä poistaa toiminnon käytöstä.",
        "autoClearSecondsHelp": "Antureille, jotka raportoivat vain laukeamisen yhteydessä: palaa tilaan ei havaintoa tämän ajan jälkeen. Ohitetaan, kun anturi raportoi oman palautumisarvonsa.",
        "retriggerSecondsHelp": "Saman aktiivisen viestin toistot tämän ikkunan sisällä lasketaan yhdeksi tapahtumaksi. Hyödyllinen RF-antureille, jotka lähettävät koodinsa useita kertoja.",
        "entityMissing": "Home Assistantissa ei ole entiteettiä nimeltä {{entity}}. Tarkista kirjoitusasu. Ennen kuin se on olemassa, tämä anturi ei suojaa mitään."
      },
      "dialogs": {
        "injectEvent": "Syötä tapahtuma",
        "injectHelp": "Lähettää anturitapahtuman käsin hälytysputkeen aivan kuin anturi olisi laukennut.",
        "resetStatsHelp": "Tämä nollaa anturin {{name}} analytiikkatiedot. Toimintahistoria säilyy ehjänä ja selattavana.",
        "clearHistoryWarning": "Tämä poistaa pysyvästi kaikki tämän anturin toimintalokin merkinnät kaikilta päiviltä. Tätä ei voi perua. Tilastot nollataan myös.",
        "clearHistoryCannotUndo": "Tämä poistaa pysyvästi kaikki tämän anturin toimintalokin merkinnät kaikilta päiviltä. Tätä ei voi perua.",
        "typeSensorNameToConfirm": "Vahvista kirjoittamalla anturin nimi",
        "deleteSensor": "Poista anturi",
        "deleteWarning": "Poistaa anturin {{name}} hallinnoidun tietueen. Toimintahistoria säilyy, ellet nimenomaisesti tyhjennä sitä alla."
      },
      "actions": {
        "injecting": "Syötetään...",
        "clearAllHistory": "Tyhjennä koko historia",
        "addMqttSensor": "Lisää MQTT-anturi",
        "addCustomSensor": "Lisää mukautettu anturi",
        "addHaEntitySensor": "Lisää HA-entiteettianturi",
        "addFromDevices": "Lisää Laitteet-osiosta",
        "openRfBridge": "Avaa RF Bridge",
        "promoteToMqtt": "Ota hallintaan MQTT:nä",
        "promoteToCustom": "Ota hallintaan mukautettuna",
        "promoteToHaEntity": "Ota hallintaan HA-entiteettinä",
        "configureMqttBinding": "Määritä MQTT-sidonta",
        "configureEntityBinding": "Määritä entiteettisidonta",
        "injectAccepted": "Anturitapahtuma hyväksytty käsiteltäväksi."
      },
      "validation": {
        "sensorIdRequired": "Anturin tunnus vaaditaan",
        "sensorIdFormat": "Tunnuksessa saa olla vain pieniä kirjaimia, numeroita tai alaviivoja",
        "sensorNameRequired": "Anturin nimi vaaditaan",
        "sensorIdExists": "Anturi tällä tunnuksella on jo olemassa",
        "injectFailed": "Syöttö epäonnistui",
        "nameDoesNotMatch": "Nimi ei täsmää – kirjoita anturin nimi täsmälleen vahvistaaksesi",
        "nameDoesNotMatchClearHistory": "Nimi ei täsmää – kirjoita anturin nimi täsmälleen tyhjentääksesi historian",
        "labelRequired": "Nimike vaaditaan",
        "eventTypeRequired": "Tapahtumatyyppi vaaditaan",
        "sensorIdMappingRequired": "sensor_id-kentän kartoitus vaaditaan – järjestelmän on tunnistettava anturi",
        "binarySensorRequired": "Käytä hälytyssyötteissä binary_sensor-entiteettiä"
      },
      "externalEventHelp": "Kartoita mukautetut HA-tapahtumatyypit hälytysputkeen määrittämällä, mitkä saapuvan tapahtuman kentät vastaavat kenttiä sensor_id, name, type ja state. Kartoittamattomat kentät käyttävät turvallisia varaarvoja.",
      "noExternalEventSources": "Ulkoisia tapahtumalähteitä ei ole määritetty.",
      "externalSources": {
        "notes": {
          "sensorId": "Yksilöi anturin",
          "sensorName": "Tyhjä käyttää anturin tunnusta",
          "state": "Esimerkiksi motion tai open; voi olla tyhjä",
          "time": "Tyhjä käyttää nykyistä aikaa",
          "unused": "Tallennetaan tapahtuman mukana, mutta hälytysjärjestelmä ei käytä sitä"
        },
        "add": "Lisää ulkoinen tapahtumalähde",
        "edit": "Muokkaa ulkoista tapahtumalähdettä"
      },
      "sections": {
        "integratedRfBridge": "Integroidun RF Bridgen anturit",
        "integratedRfBridgeDesc": "Integroidun RF Bridgen paritus- ja tuontivirran omistamat anturit.",
        "mqtt": "MQTT-anturit",
        "mqttDesc": "Anturit, joita ohjaavat yleiset MQTT sensor_event -payloadit tai anturikohtaiset MQTT state-topic-sidonnat.",
        "haEntity": "HA-entiteettianturit",
        "haEntityDesc": "Hälytyssyötteiksi sidotut Home Assistant binary_sensor -entiteetit.",
        "custom": "Mukautetut anturit",
        "customDesc": "Manuaaliset, paikkamerkki-, testi- tai ulkoisten integraatioiden anturit, jotka eivät kuulu omaan lähdehallintaansa.",
        "unmanaged": "Hallitsemattomat anturit",
        "unmanagedDesc": "Anturit, joilla on toimintahistoria mutta ei hallinnoitua tietuetta.",
        "externalNormalization": "Ulkoisten tapahtumien normalisointi",
        "externalNormalizationDesc": "Kartoita mukautetut Home Assistant -tapahtumatyypit hälytysputkeen määrittämällä, mitkä saapuvan tapahtuman kentät vastaavat anturin tunnusta, nimeä, tyyppiä, tilaa ja tapahtumaa."
      },
      "empty": {
        "noRfBridgeSensors": "Ei integroidun RF Bridgen antureita. Parita tai tuo anturit RF Bridge -välilehdellä.",
        "noMqttSensors": "Ei vielä MQTT-antureita.",
        "noHaEntitySensors": "Ei HA-entiteettiantureita. Lisää yksi kohdassa Laitteet -> Hälytyssyötteet.",
        "noCustomSensors": "Ei vielä mukautettuja antureita."
      },
      "warnings": {
        "rfBridgeDisabled": "Integroitu RF Bridge on pois käytöstä. Olemassa olevat RF-anturit ovat edelleen käytettävissä historiaa, vyöhykkeitä ja asetuksia varten, mutta tosiaikainen RF-vastaanotto on pois käytöstä.",
        "mqttDisabled": "MQTT-silta on pois käytöstä. Olemassa olevat MQTT-anturit on tallennettu, mutta ne eivät saa MQTT-päivityksiä."
      },
      "details": {
        "genericMqttSensorEvent": "Yleinen MQTT sensor_event -lähde",
        "entity": "Entiteetti",
        "rfBridgeBinding": "RF Bridge -sidonta",
        "sourceHint": "Lähde",
        "format": "Muoto"
      },
      "badges": {
        "haEntityExposed": "HA-entiteetti julkaistu",
        "internalOnly": "Vain sisäinen"
      },
      "delete": {
        "title": "Poista anturi",
        "description": "Poista anturi {{name}} ({{id}}) ja kaikki sen aktiiviset sidonnat pysyvästi.",
        "dependencies": "Vaikutuksen alainen aktiivinen määritys",
        "bindingsRemoved": "{{count}} sidontaa poistetaan.",
        "bindingsRemoved_one": "{{count}} sidonta poistetaan.",
        "membershipsRemoved": "{{count}} vyöhyke- tai tilajäsenyyttä poistetaan.",
        "membershipsRemoved_one": "{{count}} vyöhyke- tai tilajäsenyys poistetaan.",
        "rulesDisabled": "{{count}} anturihuomautus- tai reseptisääntöä poistetaan käytöstä.",
        "rulesDisabled_one": "{{count}} anturihuomautus- tai reseptisääntö poistetaan käytöstä.",
        "historyPreserved": "Historiallinen toiminta ja analytiikka pysyvät luettavissa.",
        "releaseId": "Anturin tunnus {{id}} vapautuu heti uudelleenkäytettäväksi.",
        "confirm": "Poista anturi",
        "success": "{{name}} poistettu. Tunnus {{id}} on nyt vapaana.",
        "failed": "Anturia ei voitu poistaa.",
        "instanceMismatch": "Tämä anturi muuttui valintaikkunan avaamisen jälkeen. Päivitä ennen poistamista.",
        "idNowAvailable": "Tunnus {{id}} on nyt vapaana."
      },
      "help": {
        "openAria": "Avaa Anturit-ohje",
        "links": {
          "custom": "Miten mukautetut anturit toimivat",
          "ha": "Miten Home Assistant -entiteettianturit toimivat",
          "rf": "Miten RF-anturien omistajuus toimii",
          "mqtt": "Miten MQTT-anturisidonnat toimivat",
          "unmanaged": "Tarkista hallitsemattomat toimintalähteet",
          "externalEvents": "Miten ulkoisten tapahtumien normalisointi toimii"
        },
        "panelDescription": "Hallitse anturien tunnistetta, lähdesidontoja, hälytykseen osallistumista ja diagnostiikkaa RF-, MQTT-, Home Assistant- ja mukautetuissa integraatioissa."
      },
      "modern": {
        "actions": {
          "openMqtt": "Avaa MQTT-hallinta",
          "configure": "Määritä",
          "openZones": "Avaa vyöhykkeet",
          "openModes": "Avaa tilat",
          "addMapping": "Lisää kartoitus",
          "openAlerts": "Avaa anturihuomautukset",
          "more": "Lisää anturitoimintoja",
          "expand": "Laajenna anturin tiedot",
          "collapse": "Tiivistä anturin tiedot",
          "openRf": "Avaa RF Bridge",
          "splitCameraChannel": "Erota anturi",
          "channelSplit": "Tunnistus siirrettiin omalle anturilleen. Määritä sen vyöhyke Vyöhykkeet-osiossa."
        },
        "filters": {
          "all": "Kaikki",
          "custom": "Mukautettu",
          "unmanaged": "Hallitsematon",
          "event_mappings": "Tapahtumakartoitukset",
          "source": "Suodata lähteen mukaan",
          "status": "Suodata tilan mukaan",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Vyöhyke",
          "origin": "Alkuperä",
          "policy": "Käytäntö",
          "bindings": "Sidonnat",
          "currentState": "Nykyinen tila",
          "bindingHealth": "Sidonnan kunto",
          "activeModes": "Aktiivinen tiloissa",
          "sourceBinding": "Lähde ja sidonta",
          "participation": "Osallistuminen hälytykseen",
          "zoneModes": "Vyöhyke- ja tilavaikutus",
          "identity": "Tunniste ja osallistuminen",
          "normalPolicy": "Normaali osallistuminen hälytykseen"
        },
        "title": "Anturit",
        "summary": {
          "disabled": "Pois käytöstä",
          "alertOnly": "Vain huomautus",
          "label": "Anturien yhteenveto",
          "attention": "Vaativat huomiota",
          "total": "Hallinnoidut anturit",
          "enabled": "Käytössä",
          "unassigned": "Määrittämätön"
        },
        "status": {
          "disabled": "Pois käytöstä",
          "alert_only": "Vain huomautus",
          "all": "Kaikki tilat",
          "needs_attention": "Vaatii huomiota",
          "enabled": "Käytössä",
          "unassigned": "Määrittämätön"
        },
        "addSensor": "Lisää anturi",
        "badges": {
          "alertOnly": "Vain huomautus",
          "unassigned": "Määrittämätön"
        },
        "groups": {
          "count": "{{count}} kohdetta",
          "count_one": "{{count}} kohde",
          "mqtt": {
            "title": "MQTT-anturit",
            "description": "Anturit, joita ohjaavat yleiset MQTT-tapahtumat tai state-topic-sidonnat."
          },
          "custom": {
            "title": "Mukautetut anturit",
            "description": "RUBISEn suoraan hallinnoimat manuaaliset ja ulkoisten integraatioiden anturit."
          },
          "unmanaged": {
            "title": "Hallitsemattomat anturit",
            "description": "Toimintatietueet, joilla ei vielä ole hallinnoitua anturitunnistetta."
          },
          "attention": "{{count}} vaatii huomiota",
          "attention_one": "{{count}} vaatii huomiota",
          "ha_entity": {
            "title": "Home Assistant -entiteettianturit",
            "description": "Hälytyssyötteiksi sidotut Home Assistant -entiteetit."
          },
          "integrated_rf_bridge": {
            "title": "Integroidun RF Bridgen anturit",
            "description": "Integroidun RF Bridgen omistamat paritetut anturit."
          },
          "event_mappings": {
            "title": "Ulkoisten tapahtumien normalisointi",
            "description": "Kartoitukset, jotka muuntavat mukautetut Home Assistant -tapahtumat normalisoiduksi anturitoiminnaksi."
          },
          "camera": {
            "title": "Kameranturit",
            "description": "Keskitetyn anturiputken kautta hallinnoidut kameratunnistukset."
          }
        },
        "addFromHa": "Lisää Home Assistantista",
        "pairRf": "Parita RF-anturi",
        "search": "Hae antureita",
        "addMqtt": "Lisää MQTT-anturi",
        "health": {
          "healthy": "Sidonta kunnossa",
          "sourceUnavailable": "Lähde ei saatavilla",
          "manual": "Ei automaattista sidontaa",
          "missingBinding": "Vaadittu sidonta puuttuu",
          "available": "Entiteetti saatavilla",
          "deviceIssue": "Laite vaatii huomiota"
        },
        "addCustom": "Lisää mukautettu anturi",
        "lastActivity": "Viimeisin toiminta: {{value}}",
        "empty": {
          "noMatchesTitle": "Ei vastaavia antureita",
          "noMappings": "Nykyisiin suodattimiin ei täsmää yhtään ulkoisten tapahtumien kartoitusta.",
          "noUnmanaged": "Nykyisiin suodattimiin ei täsmää yhtään hallitsematonta toimintatietuetta.",
          "noMatches": "Muuta hakua tai suodattimia tai lisää anturi tälle lähteelle."
        },
        "subtitle": "Hallitse anturien tunnistetta, lähdesidontoja, hälytykseen osallistumista, vyöhykkeitä, toimintaa ja diagnostiikkaa."
      },
      "guidedTest": {
        "setup": {
          "zones": "Vyöhykkeet",
          "sensors": "Anturit",
          "phases": "Testivaiheet",
          "name": "Istunnon nimi",
          "duration": "Istunnon kesto",
          "namePlaceholder": "Asennustesti",
          "noMode": "Ei viitetilaa",
          "session": "Testi-istunnon asetukset",
          "mode": "Viitevirityksen tila",
          "acknowledge": "Ymmärrän, että tämä on varjotesti ja todellinen hälytys pysyy viritys poistettuna.",
          "readers": "Tunnistelukijat",
          "notificationTarget": "Ilmoituskohde",
          "credentials": "Tunnisteet ja lukijat",
          "actionTargets": "Toiminto- ja sireenikohteet",
          "outputs": "Ilmoitukset ja lähdöt",
          "credentialsHelp": "Valitse todelliset tunnisteet ja lukijat, joita saa käyttää varjoistunnon aikana.",
          "outputsHelp": "Valitse valinnaiset ilmoitus- ja lähtökohteet. Ilmoitukset käyttävät normaalia toimitusputkea. Valittu lähtö suoritetaan vasta nimenomaisen vahvistuksen ja ylläpitäjän PIN-valtuutuksen jälkeen.",
          "sessionType": "Istunnon tyyppi",
          "presets": "Pikatestien esiasetukset"
        },
        "metrics": {
          "passed": "Läpäisty",
          "attention": "Vaatii huomiota",
          "total": "Valittu",
          "progress": "Eteneminen",
          "credentials": "Havaitut tunnisteet"
        },
        "tabs": {
          "reports": "Raportit",
          "session": "Testi-istunto"
        },
        "actions": {
          "start": "Aloita testi",
          "finish": "Lopeta testi",
          "sessions": "Testi-istunnot",
          "run": "Suorita ohjattu testi",
          "inaccessible": "Merkitse tavoittamattomaksi",
          "needsReview": "Vaatii tarkistuksen",
          "retest": "Testaa uudelleen",
          "resume": "Jatka",
          "pause": "Keskeytä",
          "skip": "Ohita",
          "sendNotification": "Lähetä testi-ilmoitus",
          "testOutput": "Suorita kohdennettu testi",
          "adminPin": "Ylläpitäjän PIN",
          "liveTitle": "Kohdennettu live-lähtötesti",
          "rehearseDelays": "Suorita varjoviiveharjoitus",
          "none": "Tälle istunnolle ei valittu toiminto- tai sireenikohdetta.",
          "confirmOutput": "Suoritetaanko kohdennettu live-testi kohteelle {target}? Valittu laite voi kytkeytyä, soida tai liikkua. Hälytyksen tila ei muutu.",
          "liveWarning": "Tämä valinnainen testi voi aktivoida valitun laitteen. Se vaatii nimenomaisen vahvistuksen ja ylläpitäjän PIN-koodin. Se ei koskaan virittä RUBISEa eikä poista sen viritystä."
        },
        "phases": {
          "delays": "Viiveiden tarkistus",
          "review": "Loppukatselmus",
          "credentials": "Tunnistetesti",
          "walk_test": "Anturien kävelytesti",
          "notifications": "Ilmoitusten tarkistus",
          "actions": "Toimintojen ja lähtöjen tarkistus"
        },
        "events": "Havaitut tapahtumat",
        "title": "Ohjattu hälytystesti",
        "session": {
          "expires": "Istunto päättyy {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Ei voitu tavoittaa turvallisesti tämän istunnon aikana.",
          "reviewed": "Tarkistettu varjotilassa; hallittu live-vahvistus voi silti olla tarpeen."
        },
        "waiting": "Odotetaan fyysisen anturin toimintaa...",
        "reports": {
          "empty": "Ohjattujen testien raportteja ei ole vielä saatavilla.",
          "json": "Lataa JSON",
          "csv": "Lataa CSV"
        },
        "shadow": {
          "title": "Varjotesti: varsinainen hälytys pysyy viritys poistettuna",
          "body": "Valittujen fyysisten anturien ja tunnisteiden tapahtumia seurataan käynnistämättä sisääntuloviivettä, laukaisematta hälytystä, suorittamatta reseptejä tai ohjaamatta laitteistoa."
        },
        "notReady": "Testiä ei voi käynnistää, ennen kuin valmiustarkistukset on läpäisty.",
        "errors": {
          "acknowledge": "Vahvista varjotestin turvarajoitus, ennen kuin aloitat.",
          "popupBlocked": "Selain esti tulostusikkunan. Salli ponnahdusikkunat Home Assistantille ja yritä uudelleen."
        },
        "phaseHelp": {
          "review": "Vahvista tulokset, rajoitukset ja jatkotoimet, ennen kuin viimeistelet raportin.",
          "delays": "Tarkista valitun tilan sisääntulo- ja poistumisajoitus käynnistämättä live-laskuria.",
          "actions": "Tarkista sireenit, releet, MQTT-, ESPHome- ja reseptilähdöt. Tämä varjoistunto ei aktivoi niitä.",
          "notifications": "Tarkista reititys ja käytä olemassa olevaa hallittua ilmoitustestiä, kun toimituksen varmistus on tarpeen.",
          "credentials": "Esitä hyväksytyt tunnisteet niiden normaaleille lukijoille. Lukeminen havaitaan, mutta mitään hälytystoimintoa ei suoriteta.",
          "walk_test": "Aktivoi jokainen valittu fyysinen anturi. Kontaktit on avattava ja suljettava; liiketunnistimet tarvitsevat yhden aktivoinnin."
        },
        "subtitle": "Varmista anturit, tunnisteet, viiveet, ilmoitukset ja lähdöt hallitussa varjoistunnossa.",
        "status": {
          "passed": "Läpäisty",
          "needs_review": "Vaatii tarkistuksen",
          "skipped": "Ohitettu",
          "active": "Aktiivinen",
          "paused": "Keskeytetty",
          "cancelled": "Peruttu",
          "expired": "Vanhentunut",
          "failed": "Epäonnistui",
          "unavailable": "Ei saatavilla",
          "denied": "Evätty",
          "waiting": "Odottaa",
          "starting": "Käynnistyy",
          "completed": "Valmis",
          "recognized": "Tunnistettu",
          "in_progress": "Käynnissä",
          "inaccessible": "Tavoittamaton",
          "idle": "Ei käynnissä"
        },
        "event": {
          "pause": "Testi keskeytetty",
          "start": "Testi aloitettu",
          "resume": "Testi jatkettu",
          "finish": "Testi päättynyt",
          "skip": "Anturi ohitettu",
          "credential_observed": "Tunniste havaittu",
          "phase_result": "Vaiheen tulos tallennettu",
          "retest_sensor": "Anturin uusintatesti aloitettu",
          "sensor_observed": "Fyysinen anturi havaittu",
          "needs_review": "Anturi merkitty tarkistettavaksi",
          "observation_ignored": "Turvaton havainto ohitettu",
          "inaccessible": "Anturi merkitty tavoittamattomaksi",
          "out_of_scope_sensor_observed": "Soveltamisalan ulkopuolinen anturi havaittu turvallisesti",
          "cancel": "Testi peruttu"
        },
        "confirm": {
          "finish": "Lopetetaanko tämä ohjattu testi ja luodaanko sen raportti?",
          "cancel": "Peruutetaanko tämä ohjattu testi? Jo kerätyt havainnot säilyvät sen raportissa.",
          "finishIncomplete": "{{count}} valittua anturia on yhä keskeneräisiä. Lopetetaanko testi ja kirjataanko ne huomiota vaativiksi?",
          "finishIncomplete_one": "{{count}} valittu anturi on yhä keskeneräinen. Lopetetaanko testi ja kirjataanko se huomiota vaativaksi?"
        },
        "credentials": {
          "waiting": "Esitä todellinen tunniste määritetylle lukijalle. Tunnistaminen tallennetaan, mutta mitään hälytystoimintoa ei suoriteta."
        },
        "unknownReader": "Tuntematon lukija",
        "presets": {
          "credentials": "Tunnisteet ja lukijat",
          "full_installation": "Koko asennus",
          "sensors": "Kaikki hälytysanturit",
          "notifications": "Vain ilmoitukset",
          "actions": "Vain sireenit ja toiminnot"
        },
        "sessionTypes": {
          "selected_sensors": "Valitut anturit",
          "selected_zones": "Valitut vyöhykkeet",
          "full_installation": "Koko asennus",
          "failed_items_retest": "Testaa epäonnistuneet kohteet uudelleen",
          "post_maintenance": "Huollon jälkeinen tarkistus"
        },
        "delays": {
          "exit": "Poistumisviive",
          "entry": "Sisääntuloviive",
          "trigger": "Laukaisuviive",
          "mode": "Viitetila",
          "noMode": "Valitse viitetila istuntoa luodessasi harjoitellaksesi sen ajoitusasetuksia."
        },
        "readiness": {
          "warningTitle": "Valmiusvaroitus",
          "session_already_active": "Ohjattu testi on jo käynnissä.",
          "alarm_not_disarmed": "Poista hälytyksen viritys ennen ohjatun testin aloittamista.",
          "system_restore_active": "Odota, että järjestelmän palautus päättyy.",
          "rf_pairing_active": "RF-paritus on käynnissä ja voi vaikuttaa anturihavaintoihin.",
          "sos_incident_active": "Ratkaise aktiivinen SOS- tai pakkohälytystapahtuma ennen testausta.",
          "alarm_transition_or_incident_active": "Odota, että aktiivinen hälytyksen siirtymä tai tapahtuma päättyy.",
          "credential_enrollment_active": "Tunnisteen rekisteröinti on käynnissä ja voi vaikuttaa tunnistehavaintoihin."
        },
        "notifications": {
          "none": "Tälle istunnolle ei valittu ilmoituskohdetta."
        }
      },
      "mqttHealth": {
        "turnOn": "Ota käyttöön",
        "online": "Verkossa",
        "offline": "Ei verkossa",
        "silent": "Hiljainen",
        "tamper": "Peukalointi",
        "connection": "Yhteys",
        "unknown": "Tuntematon",
        "batteryLabel": "Akku",
        "refresh": "Päivitä",
        "signal": "Signaali",
        "lastMessage": "Viimeisin viesti",
        "state": "Tila: {{value}}",
        "title": "MQTT-laite",
        "recent": "Viimeisimmät viestit",
        "battery": "Akku {{value}} %",
        "subscribed": "Kuunnellaan topicia",
        "batteryLow": "Akku vähissä {{value}} %",
        "importZigbee2mqtt": "Tuo Zigbee2MQTT:stä",
        "notReported": "Laite ei ilmoita",
        "listenFailed": "Kuuntelua ei voitu aloittaa.",
        "listen": "Kuuntele seuraavaa viestiä",
        "listening": "Kuunnellaan 2 minuuttia. Laukaise anturi nyt.",
        "noRecent": "Ei viimeaikaisia viestejä. Käytä Kuuntele ja laukaise sitten anturi.",
        "inputOff": "MQTT-anturisyöte on pois päältä. MQTT-antureita ei huomioida, ennen kuin se otetaan käyttöön."
      }
    },
    "sensorAlerts": {
      "title": "Anturihuomautukset",
      "rules": "Säännöt",
      "addRule": "Lisää sääntö",
      "enable": "Ota anturihuomautukset käyttöön",
      "enableDescription": "Lähetä ilmoituksia, kun yksittäiset anturit laukeavat hälytyksen ulkopuolella",
      "noRules": "Sääntöjä ei ole määritetty. Lisää sääntö saadaksesi huomautuksia yksittäisiltä antureilta.",
      "addRuleDialog": "Lisää anturihuomautussääntö",
      "editRuleDialog": "Muokkaa anturihuomautussääntöä",
      "deleteRule": "Poista sääntö",
      "monitoring": {
        "title": "Home Assistantin binary sensor -huomautukset",
        "description": "Home Assistantin binary sensor -huomautukset ilmoittavat, kun valitut anturit havaitsevat toimintaa, vaikka hälytyksen viritys olisi poistettu. Ne eivät laukaise hälytystä eivätkä muuta hälytyksen tilaa.",
        "notAlarm": "Home Assistantin binary sensor -huomautukset ovat riippumattomia hälytyksen virittämisestä. Ne lähettävät ilmoituksia ja tapahtumia, mutta eivät laukaise hälytystä."
      },
      "tabs": {
        "rules": "Säännöt",
        "active": "Viimeaikaiset huomautukset",
        "settings": "Asetukset"
      },
      "actions": {
        "addRule": "Lisää huomautussääntö",
        "addMonitoringAlert": "Lisää Home Assistantin binary sensor -huomautus",
        "addRuleShort": "Lisää sääntö",
        "test": "Testi",
        "edit": "Muokkaa",
        "delete": "Poista",
        "acknowledge": "Kuittaa",
        "mute": "Mykistä 1 tunniksi",
        "muteUntilCleared": "Mykistä kunnes palautuu",
        "save": "Tallenna",
        "cancel": "Peruuta",
        "createAlert": "Luo huomautus",
        "selectSensors": "Valitse anturit",
        "selectZones": "Valitse vyöhykkeet",
        "selectTargets": "Valitse kohteet",
        "advancedSettings": "Lisäasetukset",
        "saveSelection": "Tallenna valinta",
        "saveTargets": "Tallenna kohteet",
        "saveAdvanced": "Tallenna lisäasetukset",
        "addSensorAlert": "Lisää huomautussääntö",
        "refreshHelp": "Lataa anturihuomautussäännöt ja viimeaikaisten huomautusten tila uudelleen"
      },
      "dialog": {
        "addTitle": "Lisää anturihuomautus",
        "editTitle": "Muokkaa anturihuomautusta",
        "subtitle": "Lähetä ilmoitus, kun valitut anturit tai vyöhykkeet aktivoituvat. Tämä ei laukaise hälytystä.",
        "selectSensorsTitle": "Valitse anturit",
        "selectTargetsTitle": "Valitse ilmoituskohteet",
        "advancedTitle": "Lisäasetukset",
        "selectMonitoringSensorsTitle": "Valitse valvottavat anturit"
      },
      "alertTypes": {
        "default": {
          "title": "Oletus – mikä tahansa anturitoiminta",
          "description": "Ilmoita, kun valitut anturit muuttuvat tai aktivoituvat."
        },
        "activity": {
          "title": "Toimintaa havaittu",
          "description": "Liike-, läsnäolo-, tärinä-, läsnäolotunnistus- ja ääniantureille."
        },
        "opened": {
          "title": "Ovi/ikkuna avattu",
          "description": "Ovia, ikkunoita, portteja, autotallin ovia ja postilaatikkoantureita varten."
        },
        "leftOpen": {
          "title": "Jäänyt auki",
          "description": "Ilmoita, jos ovi, ikkuna, portti tai autotallin ovi pysyy auki liian kauan."
        },
        "safety": {
          "title": "Turvallisuusongelma havaittu",
          "description": "Vesivuoto-, savu-, CO-, kaasu-, lämpö- ja turvallisuusantureille."
        },
        "deviceHealth": {
          "title": "Laite vaatii huomiota",
          "description": "Akku vähissä, peukalointi, ongelma, ei saatavilla tai vanhentuneet anturit."
        },
        "unavailable": {
          "title": "Anturi ei saatavilla",
          "description": "Ilmoita, jos valitut anturit pysyvät pois saatavilta."
        },
        "silent": {
          "title": "Anturi on ollut hiljaa liian kauan",
          "description": "Ilmoita, jos valitut anturit eivät ole raportoineet liian pitkään aikaan."
        },
        "custom": {
          "title": "Mukautettu binäärihuomautus",
          "description": "Valitse laukaisutoiminta käsin."
        }
      },
      "steps": {
        "template": "Valitse pohja"
      },
      "fields": {
        "ruleName": "Säännön nimi",
        "sensors": "Anturit",
        "targets": "Kohteet",
        "zones": "Vyöhykkeet",
        "eventTypes": "Tapahtumatyypit",
        "onlySpecificModes": "Vain tietyissä tiloissa",
        "notifyGroups": "Ilmoita ryhmille",
        "notifySpecificDevices": "Ilmoita tietyille laitteille",
        "cooldown": "Jäähtymisaika",
        "cooldownSeconds": "Jäähtymisaika (sekuntia)",
        "ruleEnabled": "Sääntö käytössä",
        "sensor": "Anturi",
        "trigger": "Laukaisin",
        "duration": "Kesto (sekuntia)",
        "noActivityDuration": "Toiminnattomuuden kesto (sekuntia)",
        "notificationGroups": "Ilmoitusryhmät",
        "repeat": "Toista ilmoitukset",
        "repeatInterval": "Toistoväli",
        "notifyOnClear": "Ilmoita palautumisesta",
        "title": "Huomautuksen nimi",
        "message": "Mukautettu viesti",
        "messagePreview": "Viestin esikatselu",
        "fireEvents": "Laukaise Home Assistant -tapahtumia",
        "defaultGroup": "Oletusilmoitusryhmä",
        "showAcknowledged": "Näytä kuitatut huomautukset",
        "severity": "Vakavuus",
        "category": "Luokka",
        "alertType": "Huomautuksen tyyppi",
        "searchSensors": "Hae antureita...",
        "notify": "Ilmoita",
        "summary": "Yhteenveto",
        "advancedOptions": "Lisäasetukset",
        "notifyWhen": "Ilmoita, kun",
        "waitBeforeNotifying": "Odota ennen ilmoittamista",
        "activeStates": "Aktiiviset tilat",
        "clearStates": "Ei havaintoa -tilat",
        "alarmStateCondition": "Vain kun hälytys on",
        "groups": "Ryhmät",
        "mobileDevices": "Mobiililaitteet",
        "customEventTargets": "Mukautetut tapahtumakohteet",
        "sendTo": "Lähetä",
        "off": "Pois",
        "source": "Lähde",
        "schedule": "Aikataulu",
        "searchZones": "Hae vyöhykkeitä",
        "devices": "Laitteet",
        "modeFilter": "Tilasuodatin",
        "searchMonitoringSensors": "Hae valvottavia antureita",
        "unknownBinaryClass": "Tuntematon binääriluokka"
      },
      "types": {
        "specificSensors": "Tietyt anturit",
        "zone": "Vyöhyke"
      },
      "eventTypes": {
        "any": "Mikä tahansa tapahtuma",
        "motion": "Liike",
        "contact": "Kontakti (auki/kiinni)",
        "signal": "Signaali kadotettu",
        "vibration": "Tärinä",
        "smoke": "Savu",
        "co": "CO",
        "water": "Vesi",
        "activity": "Toiminta"
      },
      "categories": {
        "activity": "Toiminta",
        "safety": "Turvallisuus",
        "maintenance": "Huolto",
        "perimeter": "Ulkokehä",
        "deviceHealth": "Laitteen kunto",
        "custom": "Mukautettu"
      },
      "severity": {
        "info": "Info",
        "warning": "Varoitus",
        "critical": "Kriittinen",
        "emergency": "Hätä"
      },
      "templates": {
        "activityDetected": {
          "title": "Toimintaa havaittu",
          "description": "Käytä liike-, läsnäolo-, tärinä-, ääni- tai läsnäolotoimintaan."
        },
        "opened": {
          "title": "Ovi/ikkuna avattu",
          "description": "Käytä ovia, ikkunoita, aukkoja ja autotallin ovia varten."
        },
        "leftOpen": {
          "title": "Jäänyt auki",
          "description": "Ilmoita, jos ovi, ikkuna tai aukko pysyy aktiivisena jonkin aikaa."
        },
        "waterLeak": {
          "title": "Vesivuoto",
          "description": "Kriittinen huomautus vuoto- tai kosteusantureille."
        },
        "smokeFire": {
          "title": "Savu / tulipalo",
          "description": "Hätähuomautus savu- tai lämpöantureille."
        },
        "coGas": {
          "title": "CO / kaasu",
          "description": "Hätähuomautus hiilimonoksidi- tai kaasuantureille."
        },
        "tamperDetected": {
          "title": "Peukalointi havaittu",
          "description": "Kriittinen huomautus peukalointi- tai ongelma-antureille."
        },
        "batteryLow": {
          "title": "Akku vähissä",
          "description": "Huoltohuomautus akku- tai ongelma-antureille."
        },
        "sensorUnavailable": {
          "title": "Anturi ei saatavilla",
          "description": "Varoita, jos Home Assistantin binary sensor pysyy pois saatavilta."
        },
        "sensorSilent": {
          "title": "Anturi on ollut hiljaa liian kauan",
          "description": "Varoita, jos hallinnoitu anturi tai binary sensor ei ole raportoinut liian pitkään aikaan."
        },
        "customBinary": {
          "title": "Mukautettu Home Assistantin binary sensor -huomautus",
          "description": "Luo mukautettu huomautus hallinnoiduille antureille tai binary_sensor-entiteeteille."
        }
      },
      "triggers": {
        "becomesActive": "Anturi aktivoituu",
        "staysActive": "Anturi pysyy aktiivisena jonkin aikaa",
        "becomesInactive": "Anturi muuttuu ei-aktiiviseksi",
        "anyChange": "Anturin tila muuttuu",
        "unavailableFor": "Anturi ei ole saatavilla",
        "noActivityFor": "Anturi ei ole raportoinut jonkin aikaan"
      },
      "durations": {
        "immediately": "Heti",
        "seconds30": "30 sekuntia",
        "minute1": "1 minuutti",
        "minutes5": "5 minuuttia",
        "minutes10": "10 minuuttia",
        "minutes30": "30 minuuttia",
        "hour1": "1 tunti",
        "hours24": "24 tuntia",
        "custom": "Mukautettu"
      },
      "summary": {
        "selectedSensor": "Valittu anturi",
        "selectedSensors": "Valitut anturit",
        "noSensorsSelected": "0 valittu",
        "noTargetsSelected": "Ei valittuja kohteita",
        "oneSensor": "1 anturi",
        "sensorCount": "{{count}} anturia",
        "sensorCount_one": "{{count}} anturi",
        "targetCount": "{{count}} kohdetta",
        "targetCount_one": "{{count}} kohde",
        "zoneCount": "{{count}} vyöhykettä",
        "zoneCount_one": "{{count}} vyöhyke",
        "default": "{{sensor}} ilmoittaa kohteille {{targets}}, kun toimintaa havaitaan.",
        "activity": "{{sensor}} ilmoittaa kohteille {{targets}}, kun toimintaa havaitaan.",
        "opened": "{{sensor}} ilmoittaa kohteille {{targets}}, kun se avautuu.",
        "leftOpen": "{{sensor}} ilmoittaa kohteille {{targets}}, jos se pysyy auki {{duration}}.",
        "safety": "{{sensor}} ilmoittaa kohteille {{targets}}, kun turvallisuusongelma havaitaan.",
        "deviceHealth": "{{sensor}} ilmoittaa kohteille {{targets}}, kun laite vaatii huomiota.",
        "unavailable": "{{sensor}} ilmoittaa kohteille {{targets}}, jos se pysyy pois saatavilta.",
        "silent": "{{sensor}} ilmoittaa kohteille {{targets}}, jos se ei ole raportoinut {{duration}}.",
        "custom": "{{sensor}} ilmoittaa kohteille {{targets}} valitun laukaisimen mukaisesti.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor -anturia -> {{targets}} kohdetta · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} hallinnoitua anturia -> {{targets}} kohdetta · {{severity}}",
        "zoneWithSeverity": "{{sensors}} vyöhykettä -> {{targets}} kohdetta · {{severity}}"
      },
      "conditions": {
        "always": "Aina",
        "disarmedOnly": "Vain kun viritys on poistettu",
        "armedOnly": "Vain kun viritetty",
        "selectedStates": "Valitut hälytystilat"
      },
      "discovery": {
        "recommended": "Suositellut Home Assistant -anturit",
        "rubiseManaged": "RUBISEn hallinnoimat anturit",
        "sourceManaged": "RF Bridge / MQTT-anturit",
        "otherBinary": "Muut Home Assistantin binary sensor -anturit",
        "usesDevicesDiscovery": "Ehdokkaiden löytö käyttää uudelleen Laitteet-näkymän tietomallia.",
        "custom": "Mukautettu",
        "recommendedManaged": "Suositellut hallinnoidut anturit",
        "recommendedBinary": "Suositellut binary sensor -anturit",
        "securityBinary": "Turvallisuuden binary sensor -anturit",
        "deviceHealthBinary": "Laitteen kunnon binary sensor -anturit",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entiteetti"
      },
      "help": {
        "numericThresholds": "Lämpötilan, kosteuden, CO2:n tai muiden numeeristen kynnysarvojen osalta luo ensin Home Assistantin kynnys- tai malli-binary_sensor ja lisää se sitten tänne.",
        "binaryOnly": "Home Assistant -entiteettikohteet rajoittuvat tässä vaiheessa binary_sensor-tyyppiin, mutta Home Assistantin binary sensor -huomautukset voivat seurata myös RUBISEn hallinnoimia antureita suoraan.",
        "canAlsoTriggerAlarm": "Tämä lisää vain ilmoituksia. Jos hallinnoitua anturia käytetään myös Vyöhykkeet-osiossa, se voi silti laukaista hälytyksen, kun viritys on päällä.",
        "numericSensorsUnsupported": "Numeerisia antureita ei vielä tueta Home Assistantin binary sensor -huomautuksissa.",
        "safetyBinarySensor": "Turvallisuusantureiden tulisi yleensä käyttää kriittistä tai hätä-vakavuutta.",
        "severityBehavior": "Vakavuus määrittää valittujen kohteiden käyttämän ilmoitustoiminnan.",
        "notificationOnly": "Anturihuomautukset lähettävät vain ilmoituksia ja tapahtumia. Ne eivät laukaise hälytystä.",
        "rulesIntro": "Anturihuomautukset ilmoittavat valituille kohteille, kun anturit tai vyöhykkeet aktivoituvat. Ne toimivat myös silloin, kun hälytyksen viritys on poistettu, eivätkä koskaan laukaise hälytystä.",
        "recentAlerts": "Viimeaikaiset anturihuomautukset näkyvät tässä. Huomautuksia ei lisätä käsin tältä välilehdeltä."
      },
      "sourceTypes": {
        "sensorRule": "Anturisääntö",
        "zoneRule": "Vyöhykesääntö",
        "binaryRule": "Binary sensor -sääntö",
        "managedSensors": "Hallinnoidut anturit",
        "zones": "Vyöhykkeet",
        "homeAssistantBinarySensors": "Home Assistantin binary sensor -anturit"
      },
      "schedule": {
        "always": "Aina aktiivinen",
        "scheduled": "Ajastettu",
        "disabled": "Pois käytöstä",
        "from": "Aktiivinen alkaen",
        "to": "Aktiivinen asti",
        "timezone": "Ajastuksen aika",
        "scheduledRange": "Ajastettu {{start}}–{{end}}",
        "overnightHelp": "Yön yli ulottuvat välit tuetaan. Esimerkiksi 22:00–06:00 alkaa valittuna päivänä ja jatkuu seuraavaan aamuun."
      },
      "zonePicker": {
        "title": "Valitse vyöhykkeet",
        "subtitle": "Vyöhykesäännöt kattavat automaattisesti kuhunkin valittuun vyöhykkeeseen tällä hetkellä määritetyt anturit.",
        "sensorCount": "{{count}} anturia",
        "sensorCount_one": "{{count}} anturi",
        "emptyWarning": "Tähän vyöhykkeeseen ei ole määritetty antureita.",
        "emptyBadge": "Tyhjä vyöhyke"
      },
      "preview": {
        "willNotify": "Ilmoittaa:"
      },
      "empty": {
        "noSensors": "Antureita ei löytynyt",
        "noRulesTitle": "Ei vielä anturihuomautussääntöjä",
        "noRulesBody": "Luo huomautuksia liike-, ovi-, vuoto-, savu-, akku-, peukalointi- tai ei saatavilla -antureille. Anturihuomautukset lähettävät ilmoituksia myös silloin, kun hälytyksen viritys on poistettu.",
        "noRules": "Home Assistantin binary sensor -huomautussääntöjä ei ole määritetty. Lisää sääntö saadaksesi ilmoituksia valituilta antureilta myös silloin, kun hälytyksen viritys on poistettu.",
        "noActiveAlerts": "Ei viimeaikaisia anturihuomautuksia.",
        "noRecentAlertsTitle": "Ei viimeaikaisia anturihuomautuksia.",
        "noRecentAlertsBody": "Kun anturihuomautussääntö laukeaa, se näkyy tässä sääntöineen, antureineen, vakavuuksineen, kohteineen ja aikoineen."
      },
      "status": {
        "active": "aktiivinen",
        "critical": "kriittinen",
        "acknowledged": "kuitattu"
      },
      "validation": {
        "ruleNameRequired": "Säännön nimi vaaditaan",
        "selectSensor": "Valitse vähintään yksi anturi",
        "selectZone": "Valitse vähintään yksi vyöhyke",
        "selectEventType": "Valitse vähintään yksi tapahtumatyyppi",
        "selectTarget": "Valitse vähintään yksi ilmoituskohde",
        "invalidSchedule": "Korjaa ajastuksen aikaväli.",
        "invalidCooldown": "Anna jäähtymisaika väliltä 0–86400 sekuntia."
      },
      "description": "Lähetä ilmoituksia valituilta antureilta myös silloin, kun hälytyksen viritys on poistettu.",
      "saved": "Anturihuomautus tallennettu.",
      "alertSent": "Testihuomautus lähetetty.",
      "confirmDelete": "Poistetaanko tämä anturihuomautussääntö?",
      "sections": {
        "managed": "Hallinnoidut anturit",
        "binary": "Home Assistantin binary sensor -anturit"
      },
      "sources": {
        "managed": "Hallinnoidut anturit",
        "managedShort": "Hallinnoidut",
        "binary": "Home Assistantin binary sensor -anturit",
        "binaryShort": "HA-binaari",
        "zone": "Vyöhykkeet",
        "zoneShort": "Vyöhyke"
      },
      "cooldowns": {
        "none": "Ei jäähtymisaikaa"
      },
      "alertOnly": {
        "label": "Vain huomautus -tila",
        "badge": "Vain huomautus",
        "help": "Siirrä valitut hallinnoidut anturit ei-laukaisevaan vain huomautus -vyöhykkeeseen. Ne voivat lähettää anturihuomautusilmoituksia, mutta eivät laukaise päähälytystä kyseisestä vyöhykkeestä.",
        "zoneName": "Vain huomautus -anturit",
        "unassignWhenUnchecked": "Kun valinta on poistettu, RUBISE voi poistaa valitut hallinnoidut anturit vain huomautus -vyöhykkeestä ja jättää ne määrittämättömiksi.",
        "confirmTitle": "Siirretäänkö anturit vain huomautus -tilaan?",
        "confirmMessage": "Jotkin valitut anturit on määritetty hälytysvyöhykkeisiin. Niiden siirtäminen vain huomautus -tilaan poistaa ne näistä vyöhykkeistä.",
        "confirmMove": "Siirrä vain huomautus -tilaan",
        "secondaryHelp": "Käytä tätä antureille, joita haluat valvoa tekemättä niistä hälytyksen laukaisimia."
      },
      "settings": {
        "description": "Näitä oletuksia käytetään, kun uudet anturihuomautussäännöt eivät määritä omia kohteitaan, vakavuuttaan tai jäähtymisaikaansa. Aikataulut käyttävät automaattisesti Home Assistantin aikaa. Ne eivät vaikuta päähälytykseen.",
        "defaultGroupHelp": "Käytetään, kun uusi anturihuomautussääntö ei valitse omaa ilmoituskohdetta.",
        "defaultSeverity": "Oletusvakavuus",
        "defaultSeverityHelp": "Käytetään uusissa tai määrittämättömissä anturihuomautussäännöissä. Vakavuus määrittää, miten nykyinen ilmoitusmoottori toimittaa huomautuksen.",
        "defaultCooldown": "Oletusjäähtymisaika",
        "defaultCooldownHelp": "Kuinka kauan saman säännön ja anturin on odotettava, ennen kuin se voi ilmoittaa uudelleen.",
        "scheduleTimezoneHelp": "Käytetään ajastetuille anturihuomautusikkunoille, myös yön yli ulottuville väleille, kuten 22:00–06:00.",
        "fireEventsHelp": "Lähetä myös rubise_home_alarm_sensor_alert-tapahtuma, kun anturihuomautus laukeaa. Tämä on tarkoitettu vain Home Assistant -automaatioille ja lokitukselle; se ei laukaise hälytystä. Säännöön liitetyt hälytysreaktiot suoritetaan riippumatta siitä, onko tämä käytössä."
      },
      "sourceDescriptions": {
        "managed": "Hälytysjärjestelmän hallinnoimat RUBISE-anturit. Parhaita ovi-, liike-, RF Bridge- ja muille määritetyille hälytysantureille.",
        "zone": "Valvo jokaista valittuihin vyöhykkeisiin määritettyä hallinnoitua anturia. Myöhemmin vyöhykkeeseen lisätyt anturit sisältyvät automaattisesti.",
        "binary": "Home Assistantin turvallisuus- tai läsnäoloanturit, kuten savu-, kaasu-, vuoto-, ovi-, liike-, tärinä- tai läsnäoloanturit."
      },
      "selection": {
        "managedHelp": "Valitse yksi tai useampi valvottava RUBISEn hallinnoima anturi.",
        "zoneHelp": "Valitse yksi tai useampi vyöhyke. Sääntö valvoo kyseisiin vyöhykkeisiin tällä hetkellä määritettyjä antureita.",
        "zonesHelp": "Valitse yksi tai useampi vyöhyke. Sääntö valvoo kyseisiin vyöhykkeisiin tällä hetkellä määritettyjä antureita.",
        "binaryHelp": "Valitse yksi tai useampi valvottava Home Assistantin binary sensor.",
        "missingSaved": "Tallennetut anturit, jotka vaativat huomiota",
        "missingSavedHelp": "Tätä tallennettua anturia ei enää löydy nykyisestä ehdokasluettelosta. Poista valinta poistaaksesi viittauksen."
      },
      "scheduleDescriptions": {
        "always": "Tämä sääntö voi ilmoittaa milloin tahansa.",
        "scheduled": "Tämä sääntö ilmoittaa vain valittujen aikaikkunoiden aikana.",
        "disabled": "Sääntö on tallennettu, mutta se ei ilmoita, ennen kuin se otetaan uudelleen käyttöön."
      },
      "errors": {
        "invalid_source": "Valitse, mitä tämän säännön tulee valvoa.",
        "notification_target_required": "Valitse ilmoituskohde.",
        "unknown_notification_groups": "Yhtä valituista ilmoitusryhmistä ei ole enää olemassa.",
        "unknown_notification_devices": "Yhtä valituista ilmoituslaitteista ei ole enää olemassa.",
        "invalid_severity": "Valitse kelvollinen vakavuus.",
        "invalid_sensor_alert_severity": "Valitse kelvollinen oletusvakavuus.",
        "invalid_schedule_mode": "Valitse kelvollinen ajastustila.",
        "invalid_schedule_window": "Korjaa ajastuksen aikaväli.",
        "scheduled_windows_required": "Lisää ajastusikkuna tai valitse Aina aktiivinen.",
        "invalid_schedule_time": "Käytä kelvollisia HH:MM-ajastusaikoja.",
        "invalid_schedule_day": "Valitse kelvolliset ajastuspäivät.",
        "invalid_cooldown": "Anna jäähtymisaika väliltä 0–86400 sekuntia.",
        "zones_required": "Valitse vähintään yksi vyöhyke.",
        "sensors_required": "Valitse vähintään yksi anturi.",
        "entities_required": "Valitse vähintään yksi Home Assistantin binary sensor.",
        "only_binary_sensor_supported": "Tässä voi käyttää vain Home Assistantin binary_sensor-entiteettejä.",
        "unknown_managed_sensors": "Yhtä valituista hallinnoiduista antureista ei ole enää olemassa.",
        "rule_not_found": "Tätä anturihuomautussääntöä ei löytynyt.",
        "duplicate_rule_id": "Anturihuomautussääntö tällä tunnuksella on jo olemassa.",
        "no_enabled_notification_targets": "Yksikään valittu ilmoituskohde ei ole tällä hetkellä käytössä ja valmis.",
        "notification_delivery_failed": "Testiä ei voitu toimittaa millekään valitulle ilmoituskohteelle.",
        "unknown_notification_users": "Yksi valituista henkilöistä ei ole enää olemassa."
      },
      "badges": {
        "info": "Info",
        "warning": "Varoitus",
        "critical": "Kriittinen",
        "emergency": "Hätä"
      },
      "recent": {
        "clear": "Tyhjennä viimeaikaiset huomautukset",
        "clearConfirmTitle": "Tyhjennetäänkö viimeaikaiset huomautukset?",
        "clearConfirmBody": "Tyhjennetäänkö Viimeaikaiset huomautukset -syöte? Tämä tyhjentää vain anturihuomautusten syötteen. Se ei poista hälytyshistoriaa tai huomautussääntöjä.",
        "clearSuccess": "Viimeaikaiset huomautukset tyhjennetty.",
        "retentionTitle": "Viimeaikaisten huomautusten syöte",
        "retentionDescription": "Viimeaikaiset huomautukset on kevyt syöte anturihuomautusten laukeamisista. Se auttaa varmistamaan, mikä sääntö laukesi hiljattain.",
        "retentionDays": "Säilytä viimeaikaiset huomautukset",
        "retentionDaysHelp": "Päiviä, joiden ajan anturihuomautussyötteen merkinnät säilytetään. Sallittu vaihteluväli: 1–365.",
        "maxEntries": "Viimeaikaisten huomautusten enimmäismäärä",
        "maxEntriesHelp": "Anturihuomautussyötteen säilytettävien merkintöjen enimmäismäärä. Sallittu vaihteluväli: 10–1000.",
        "notAlarmHistory": "Tämä syöte ei ole hälytyshistoria eikä auditointiloki.",
        "invalidSettings": "Anna viimeaikaisten huomautusten säilytysarvot sallitulla vaihteluvälillä.",
        "timeToday": "Tänään, {{time}}",
        "timeYesterday": "Eilen, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Käytössä olevat säännöt",
          "user_disabled": "Käyttäjän poistama käytöstä",
          "needs_attention": "Vaatii huomiota / manuaalista korjausta",
          "temporarily_suspended": "Tilapäisesti keskeytetty"
        },
        "badges": {
          "needsAttention": "Vaatii huomiota",
          "suspended": "Keskeytetty"
        },
        "openDevices": "Avaa laitteet",
        "unknownDevice": "poistettu tai käytöstä poistettu kohde",
        "blockedBy": "Ilmoituslaitteen riippuvuus estää: {{devices}}",
        "descriptions": {
          "enabled": "Näiden sääntöjen on tarkoitus toimia, eikä niillä ole poistettujen laitteiden riippuvuusestettä.",
          "user_disabled": "Ylläpitäjä on poistanut nämä säännöt käytöstä, eikä niitä oteta koskaan automaattisesti käyttöön.",
          "needs_attention": "Palautus ei ole enää turvallinen tai mahdollinen. Tarkista ja tallenna kelvollinen korvaava kohde, ennen kuin otat säännön käyttöön.",
          "temporarily_suspended": "Nämä säännöt ovat päällä, mutta ne eivät voi lähettää nyt mitään. Jokaisessa kerrotaan, mitä se odottaa."
        },
        "noPhone": "Kukaan ei saisi tietoa. Ota puhelin käyttöön kohdassa Laitteet tai muokkaa sääntöä ja valitse, kenelle ilmoitetaan."
      },
      "alertSentCount": "{{count}} kohdetta hyväksyi testihuomautuksen.",
      "alertSentCount_one": "{{count}} kohde hyväksyi testihuomautuksen.",
      "testPartial": "{{accepted}} kohdetta hyväksyi testihuomautuksen; {{failed}} kohteella epäonnistui.",
      "testOutcomeUnknown": "Ilmoituspyyntö aikakatkaistiin lähetyksen jälkeen, ja se on voinut silti mennä perille.",
      "testNotSent": "Testiä ei lähetetty. Tämä sääntö ei voi tällä hetkellä toimittaa huomautuksia. Tarkista, että sääntö ja anturihuomautukset ovat päällä.",
      "testWouldNotFireNow": "Testi lähetetty. Todellinen huomautus ei laukeaisi juuri nyt tämän säännön ajastuksen tai tilasuodattimen vuoksi.",
      "cameraChannels": "Tämän huomautuksen tunnistuskanavat",
      "deviceRules": {
        "help": "Hallinnoitujen laitteiden luomat säännöt, kuten ESPHome-hälytyspaneeli. Muokkaa niitä tässä tai laitteessa.",
        "status": "Tila",
        "empty": "Ei vielä laitesääntöjä. Hallinnoidut laitteet, jotka luovat omia huomautussääntöjään, luettelevat ne tässä."
      },
      "reactions": {
        "runs": "Suorittaa: {{reactions}}"
      }
    },
    "devices": {
      "title": "Laitteet",
      "mobileDevices": "Mobiililaitteet",
      "manualAddedDevices": "Käsin lisätyt laitteet",
      "customEventTargets": "Mukautetut tapahtumakohteet",
      "alarmInputs": "Hälytyssyötteet – binary sensor -anturit",
      "alarmInputsTab": "Hälytyssyötteet",
      "actionTargets": {
        "title": "Hälytystoiminnot",
        "description": "Yhdistä valot, kytkimet, painikkeet, skriptit, skenet, sireenit ja muut ohjattavat entiteetit, jotta Reseptit voivat reagoida, kun hälytyksen tila muuttuu.",
        "sections": {
          "connected": "Yhdistetyt toimintolaitteet",
          "available": "Saatavilla olevat toimintolaitteet",
          "manual": "Manuaalinen toimintolaite"
        },
        "actions": {
          "addAsActionDevice": "Lisää toimintolaitteeksi",
          "useInRecipes": "Käytä Resepteissä",
          "addManualActionDevice": "Lisää manuaalinen toimintolaite"
        }
      },
      "rfBridgeBinarySensors": "RF Bridgen binary sensor -anturit",
      "manualInput": "Manuaalinen syöte",
      "registeredTargets": "Rekisteröidyt kohteet",
      "discoveredOutputEntities": "Löydetyt lähtöentiteetit",
      "eventEntities": "Tapahtumaentiteetit",
      "managedDevices": "Hallinnoidut laitteet",
      "notes": {
        "mobileDevices": "Android- ja iPhone-kohteet löydetään Home Assistantin mobile_app notify -palveluista. Laitteet- tai Ilmoitukset-osion avaaminen päivittää tämän luettelon. Saatavuus on vain tiedoksi.",
        "manualNotify": "Lisää notify-palvelut, joita ei löydetä automaattisesti. Käytä palvelun nimeä sellaisena kuin se näkyy HA:ssa, esimerkiksi notify.mobile_app_phone tai mobile_app_phone.",
        "customEventTargets": "Mukautetut tapahtumakohteet ovat valittavissa kaikkialla, missä puhelinkohde on valittavissa, mutta toimitus laukaisee Home Assistant -tapahtuman push-ilmoituksen sijaan.",
        "rfBridgeBinarySensors": "RF Bridge hallinnoi näitä antureita ja seuraa niitä automaattisesti. Käytä Sido syötteeksi -toimintoa lisätäksesi entiteettisidonnan tosiaikaisia tilamuutoksia varten.",
        "manualInput": "Lisää mikä tahansa HA-entiteetti hälytyssyötteeksi – hyödyllinen entiteeteille, joita ei löydetä automaattisesti, virtuaaliantureille tai mukautetuille integraatioille.",
        "registeredTargets": "Nämä kohteet ovat käytettävissä Hälytystoiminnoissa ja Ajastuksissa. Lisää mukautettuja kohteita entiteeteille, joita ei löydetä automaattisesti.",
        "discoveredOutputs": "Automaattisesti löydetyt valot, kytkimet ja muut ohjattavat entiteetit.",
        "eventEntities": "Tapahtumaentiteetit laukeavat fyysisistä toiminnoista, kuten painikkeen painalluksista ja ovikellon soitoista. Niiden tila on aina aikaleima; mikä tahansa tilamuutos tarkoittaa, että tapahtuma on tapahtunut. Lisää ne alla anturilähteeksi reitittääksesi tapahtumat hälytysputkeen."
      },
      "empty": {
        "noMobileDevices": "Mobiilisovelluksen ilmoituslaitteita ei ole vielä löydetty.",
        "noManualDevices": "Manuaalisia ilmoituslaitteita ei ole lisätty.",
        "noCustomEventTargets": "Mukautettuja tapahtumailmoituskohteita ei ole lisätty.",
        "noBinarySensors": "Yhteensopivia binary sensor -antureita ei löytynyt.",
        "noRegisteredTargets": "Rekisteröityjä kohteita ei vielä ole. Rekisteröi entiteettejä alla tai lisää mukautettuja.",
        "noOutputEntities": "Lähtöentiteettejä ei löytynyt.",
        "noEventEntities": "Tapahtumaentiteettejä ei löytynyt löydön kautta.",
        "noConnectedEventSources": "Tapahtumalähteitä ei ole vielä yhdistetty. Lisää yksi alla olevasta luettelosta."
      },
      "actions": {
        "bindAsInput": "Sido syötteeksi",
        "scanning": "Etsitään...",
        "refreshMobileDevices": "Etsi ilmoituskohteet",
        "manualNotifyDevice": "Manuaalinen notify-laite",
        "customEventTarget": "Mukautettu tapahtumakohde",
        "addAlarmInput": "Lisää hälytyssyöte",
        "customTarget": "Mukautettu kohde",
        "customEvent": "Mukautettu tapahtuma",
        "registerAsTarget": "Rekisteröi kohteeksi",
        "addAsSensorSource": "Lisää anturilähteeksi",
        "addCustomEventEntity": "Lisää mukautettu tapahtumaentiteetti"
      },
      "labels": {
        "customEvent": "Mukautettu tapahtuma",
        "registered": "Rekisteröity",
        "sensorSourceActive": "Anturilähde aktiivinen"
      },
      "intro": {
        "title": "Yhdistä laitteita",
        "body": "Yhdistä Home Assistant -entiteetit RUBISE Home Alarmiin. Laitteet auttaa löytämään ja lisäämään entiteettejä; pitkäaikainen hallinta tapahtuu kohdissa Anturit, Reseptit ja Ilmoitukset."
      },
      "tabs": {
        "alarmSensors": "Hälytysanturit",
        "alarmActions": "Hälytystoiminnot",
        "eventSources": "Tapahtumalähteet",
        "notificationDevices": "Ilmoituslaitteet",
        "lifecycle": "Elinkaari"
      },
      "alarmSensors": {
        "title": "Hälytysanturit",
        "description": "Yhdistä Home Assistantin binary sensor -anturit, kuten ovi-, ikkuna-, liike-, savu- ja vuotoanturit, jotta ne voivat laukaista hälytyksen.",
        "recommendedDescription": "Suositellut ulkoiset Home Assistantin binary sensor -anturit ovat yleensä parhaita ehdokkaita lisättäväksi hälytysantureiksi.",
        "rubiseEntitiesDescription": "RUBISE Home Alarm luo nämä binary sensor -anturit näkyvyyttä varten Home Assistantissa. Ne on yleensä jo yhdistetty lähdejärjestelmänsä kautta, eikä niitä tarvitse lisätä takaisin hälytysantureiksi.",
        "sourceManagedDescription": "Nämä entiteetit tulevat MQTT- tai RF Bridge -lähteistä, joita RUBISE Home Alarm voi jo hallita Anturit-, MQTT-hallinta- tai RF Bridge -välilehdillä. Ne on oletuksena piilotettu täältä päällekkäisten sidontojen välttämiseksi.",
        "otherDescription": "Muut binary sensor -anturit voivat silti olla käyttökelpoisia, mutta niiden laiteluokka ei ole jokin yleisistä hälytysanturityypeistä. Tarkista entiteetin tila ennen lisäämistä.",
        "manualDescription": "Lisää mikä tahansa Home Assistantin binary_sensor hälytyssyötteeksi, jos sitä ei löydetty automaattisesti. Käytä entiteetin tunnusta täsmälleen sellaisena kuin se näkyy Home Assistantissa.",
        "sections": {
          "connected": "Yhdistetyt hälytysanturit",
          "recommended": "Suositellut Home Assistant -anturit",
          "rubiseEntities": "RUBISE Home Alarm -entiteetit",
          "sourceManaged": "Lähteen hallinnoimat binary sensor -anturit",
          "mqttBinary": "MQTT binary sensor -anturit",
          "rfBridgeBinary": "RF Bridgen binary sensor -anturit",
          "other": "Muut binary sensor -anturit",
          "manual": "Manuaalinen hälytysanturi"
        },
        "empty": {
          "noConnected": "Home Assistant -hälytysantureita ei ole vielä yhdistetty.",
          "noRecommended": "Suositeltuja ulkoisia binary sensor -antureita ei löytynyt.",
          "noOther": "Muita binary sensor -antureita ei löytynyt."
        },
        "actions": {
          "addAsAlarmSensor": "Lisää hälytysanturiksi",
          "manageInSensors": "Hallitse Antureissa",
          "viewInSensors": "Näytä Antureissa",
          "alreadyRepresented": "Jo edustettuna",
          "addManualAlarmSensor": "Lisää manuaalinen hälytysanturi",
          "manageInMqttManager": "Hallitse MQTT-hallinnassa",
          "manageInRfBridge": "Hallitse RF Bridgessä"
        },
        "typesHelp": "Mitä nämä tyypit tarkoittavat?"
      },
      "eventSources": {
        "title": "Tapahtumalähteet",
        "description": "Yhdistä Home Assistant -tapahtumaentiteetit, kuten painikkeet, ovikellot, kaukosäätimet tai kertaluonteiset toiminnot, jotta niiden tapahtumat voidaan muuntaa hälytysanturin toiminnaksi.",
        "help": "Tapahtumalähteet eivät toimi kuten tavalliset auki/kiinni-anturit. Ne laukeavat, kun tapahtuma sattuu, ja palaavat sitten odottamaan seuraavaa tapahtumaa.",
        "sections": {
          "connected": "Yhdistetyt tapahtumalähteet",
          "available": "Saatavilla olevat tapahtumalähteet",
          "manual": "Manuaalinen tapahtumalähde"
        },
        "actions": {
          "addEventSource": "Lisää tapahtumalähde",
          "manageNormalization": "Hallitse normalisointia",
          "addManualEventSource": "Lisää manuaalinen tapahtumalähde"
        },
        "lastLabel": "viimeisin",
        "typesLabel": "tyyppiä"
      },
      "notificationDevices": {
        "title": "Ilmoituslaitteet",
        "description": "Hallitse Companion-sovelluksen, HTML5-selaimen push-, notify-entiteetti-, vanhoja palvelu- ja tapahtumalähtökohteita.",
        "help": "Etsi ilmoituskohteet Home Assistantista ja tarkista ja ota ne sitten käyttöön RUBISEssa. Manuaaliset palvelut ja tapahtumalähdöt ovat edelleen käytettävissä integraatioille, joita ei voi löytää.",
        "sections": {
          "mobile": "Löydetyt ilmoituskohteet",
          "manual": "Manuaaliset ilmoituspalvelut",
          "customEvents": "Mukautetut tapahtumailmoituskohteet"
        },
        "actions": {
          "configureInNotifications": "Määritä Ilmoituksissa",
          "addManualNotifyService": "Lisää manuaalinen notify-palvelu",
          "addCustomEventTarget": "Lisää mukautettu tapahtumakohde",
          "removeFromRubise": "Poista RUBISEsta",
          "restore": "Palauta",
          "deletePermanently": "Poista pysyvästi",
          "completeSetup": "Viimeistele asennus",
          "manage": "Hallitse",
          "editEventTarget": "Muokkaa tapahtumaa"
        },
        "lifecycle": {
          "removedTitle": "Poistetut laitteet",
          "removedDescription": "Poissuljetut kohteet pysyvät tallennettuina, jotta löytö ei voi lisätä niitä uudelleen. Ne on poistettu käytöstä ja irrotettu kaikista RUBISE-reiteistä.",
          "empty": "Ei poistettuja ilmoituslaitteita.",
          "removedAt": "Poistettu: {{time}}",
          "stableId": "Vakaa tunnus: {{id}}",
          "notAvailable": "Ei saatavilla",
          "feedback": {
            "removed": "Laite poistettu RUBISEsta ja {{count}} live-viittausta irrotettiin. Turvalliset reitit tallennettiin palautusta varten.",
            "removed_one": "Laite poistettu RUBISEsta ja {{count}} live-viittaus irrotettiin. Turvalliset reitit tallennettiin palautusta varten.",
            "restored": "Laite palautettu pois käytöstä. {{restored}} turvallista reittiä palautettiin; {{conflicts}} ristiriitaa ja {{manual}} manuaalista riippuvuutta vaativat vielä tarkistuksen.",
            "purged": "Laitteen määritys poistettiin pysyvästi. Toimitushistoria säilyy. Keskeytetyt säännöt, jotka riippuivat siitä, vaativat nyt manuaalisen korjauksen.",
            "restoredStillOff": "Laite on palautettu, mutta se on yhä pois päältä, joten se ei vielä vastaanota mitään. Ota se käyttöön, kun olet valmis.",
            "turnOn": "Ota käyttöön"
          },
          "dialog": {
            "title": "Poistetaanko ilmoituslaite RUBISEsta?",
            "detach": "Kohde poistetaan käytöstä ja irrotetaan kaikista RUBISEn ilmoitusreiteistä.",
            "discovery": "Löytö muistaa poissulkemisen eikä lisää tai ota tätä kohdetta uudelleen käyttöön.",
            "homeAssistant": "Taustalla olevaa Home Assistant -entiteettiä, laitetta, palvelua tai HTML5-selainrekisteröintiä ei poisteta.",
            "restore": "Voit palauttaa sen myöhemmin, mutta se palaa pois käytöstä ja reitittämättömänä."
          },
          "purgeDialog": {
            "title": "Poistetaanko tämä poistettu laite pysyvästi?",
            "warning": "Tämä poistaa pysyvästi RUBISE-laitteen määrityksen, tallennetut asetukset ja laitekohtaiset viestipohjaohitukset. Sitä ei voi palauttaa.",
            "history": "Olemassa oleva ilmoitusten toimitushistoria säilytetään.",
            "homeAssistant": "Taustalla olevaa Home Assistant -entiteettiä, laitetta, palvelua tai HTML5-selainrekisteröintiä ei poisteta.",
            "suppression": "Home Assistantin löytämille kohteille RUBISE säilyttää vain piilotetun estomerkinnän, jotta löytö ei voi luoda laitetta uudelleen."
          },
          "preview": {
            "automatic": "Riippuvuusturvalliset reittimuutokset",
            "manual": "Manuaalinen uudelleenhyväksyntä tai pysyvästi mitätöity tila",
            "routeCount": "{{count}} turvallista reittisidontaa voidaan irrottaa tai palauttaa automaattisesti.",
            "routeCount_one": "{{count}} turvallinen reittisidonta voidaan irrottaa tai palauttaa automaattisesti.",
            "sensorAlerts": "{{count}} anturihuomautussääntöä voi keskeytyä tai jatkua käyttökelpoisten käytössä olevien kohteiden mukaan.",
            "sensorAlerts_one": "{{count}} anturihuomautussääntö voi keskeytyä tai jatkua käyttökelpoisten käytössä olevien kohteiden mukaan.",
            "conflicts": "{{count}} reittiä ei voi palauttaa automaattisesti, koska niiden omistajaa muokattiin tai se poistettiin.",
            "conflicts_one": "{{count}} reittiä ei voi palauttaa automaattisesti, koska sen omistajaa muokattiin tai se poistettiin."
          },
          "restoreDialog": {
            "title": "Palautetaanko tämä ilmoituslaite RUBISEen?",
            "manual": "Luotettua PIN-kooditonta valtuutta, Pikaviritys-valtuutta ja mitätöityjä ajonaikaisia toimintoja ei koskaan palauteta automaattisesti.",
            "disabled": "Laite palaa pois käytöstä. Reitit voidaan palauttaa, mutta toimitus ei jatku, ennen kuin ylläpitäjä ottaa laitteen käyttöön."
          }
        },
        "html5": {
          "status": {
            "available": "Saatavilla",
            "entityMissing": "Entiteetti puuttuu",
            "disabled": "Pois käytöstä",
            "subscriptionExpired": "Tilaus vanhentunut",
            "registrationRemoved": "Rekisteröinti poistettu",
            "replacementAvailable": "Korvaava saatavilla",
            "temporarilyUnavailable": "Tilapäisesti ei saatavilla",
            "pendingReload": "Uudelleenlataus käynnissä",
            "unknown": "Tila tuntematon"
          },
          "actions": {
            "sendTest": "Lähetä testi",
            "recheck": "Tarkista uudelleen",
            "addTarget": "Lisää kohde",
            "useReplacement": "Käytä korvaavaa",
            "reload": "Lataa integraatio uudelleen",
            "registrationReady": "Rekisteröin tämän selaimen",
            "repair": "Korjaa"
          },
          "repair": {
            "stepsTitle": "Palautusvaiheet",
            "manualPath": "Manuaalinen polku: {{path}}.",
            "chooseReplacement": "Valitse korvaava",
            "title": "Korjaa selaimen push-kohde",
            "endpoint": "Uusi löydetty HTML5-päätepiste",
            "stepRegister": "Salli ilmoitukset ja rekisteröi HTML5-selaimen push uudelleen.",
            "stepOpen": "Avaa Home Assistant selaimessa, jonka tulee vastaanottaa ilmoituksia.",
            "stepRecheck": "Palaa tänne ja valitse Tarkista uudelleen. Jos uusi päätepiste ilmestyy, korvaa tallennettu päätepiste alla.",
            "preserveReferences": "Korvaus muuttaa vain Home Assistantin päätepistettä. Vakaa RUBISE-kohteen tunnus ja kaikki olemassa olevat viittaukset säilytetään."
          },
          "candidates": {
            "available": "Lisättävissä",
            "title": "Uudet selainrekisteröinnit",
            "description": "Nämä HTML5-päätepisteet näkyvät Home Assistantissa, mutta niitä ei ole määritetty RUBISEssa. Tarkista selaimen nimi ennen kuin lisäät yhden; RUBISE ei koskaan arvaa omistajuutta nimen perusteella."
          },
          "lastFailure": "Viimeisin lähetysvirhe: {{time}}",
          "feedback": {
            "rechecked": "Ajonaikainen tila tarkistettu uudelleen.",
            "reloaded": "HTML5 Push Notifications ladattu uudelleen ja ajonaikainen tila tarkistettu uudelleen.",
            "reloadUnavailable": "Automaattinen uudelleenlataus ei ollut käytettävissä. Avaa {{path}}, lataa se uudelleen ja tarkista sitten uudelleen.",
            "testAccepted": "Home Assistant hyväksyi testipyynnön. Tämä ei todista, että selain näytti sen.",
            "testConfirmed": "Selain vahvisti testi-ilmoituksen vastaanoton.",
            "testUnconfirmed": "Home Assistantin push-palveluntarjoaja hyväksyi testin, mutta RUBISE ei saanut selaimen vahvistusta 3 sekunnin kuluessa. Tarkista selaimen ja käyttöjärjestelmän ilmoitusoikeudet, sivuston data ja service worker sekä käänteisen välityspalvelimen HTTPS- ja WebSocket-käsittely.",
            "registrationReady": "Selainrekisteröinti merkitty. Lataa HTML5 Push Notifications uudelleen ja tarkista sitten uusi päätepiste uudelleen.",
            "replaced": "Korvaus tallennettu. Olemassa olevat ryhmät, säännöt ja pohjat viittaavat edelleen samaan RUBISE-kohteeseen."
          },
          "reason": {
            "available": "Home Assistant tarjoaa tällä hetkellä tämän selaimen push-kohteen.",
            "entityMissing": "Tallennettua Home Assistant -ilmoitusentiteettiä ei ole tällä hetkellä ladattu.",
            "registrationRemoved": "Edellistä selainrekisteröintiä ei enää ole Home Assistantissa.",
            "disabled": "Tämä ilmoitusentiteetti on poistettu käytöstä Home Assistantin entiteettirekisterissä.",
            "unknown": "RUBISE ei pystynyt selvittämään tämän kohteen nykyistä ajonaikaista kuntoa.",
            "pendingReload": "RUBISE pyysi Home Assistantia lataamaan HTML5 Push Notifications uudelleen ja odottaa täsmäytystä.",
            "temporarilyUnavailable": "Tallennettu kohde ei ole tilapäisesti saatavilla. Sen määritys ja viittaukset säilytetään.",
            "replacementAvailable": "Uusi määrittämätön selainrekisteröinti on saatavilla. Tarkista se, ennen kuin korvaat tallennetun päätepisteen.",
            "subscriptionExpired": "Selaimen tilaus hylkäsi lähetyksen vanhentuneena. Rekisteröi selaimen push uudelleen ja korvaa tämä kohde sitten uudella päätepisteellä."
          },
          "manualPath": "Asetukset > Laitteet ja palvelut > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Henkilökohtainen",
            "notification_only": "Vain ilmoitukset",
            "shared_alarm_interface": "Hälytyspaneeli"
          },
          "configured": "määritetty",
          "notConfigured": "ei määritetty",
          "summary": "{{profile}} · suojatut toiminnot: {{status}}",
          "configure": "Määritä Tunnisteiden hallinnassa"
        },
        "setup": {
          "assignedUser": "Määritetty RUBISE-käyttäjä",
          "usageProfile": "Laitteen käyttöprofiili",
          "pinFallback": "Salli RUBISE PIN -varajärjestely",
          "testSeverity": "Testin vakavuus",
          "sendTest": "Lähetä testi",
          "browserPush": "Selaimen push",
          "unassigned": "Ei määritetty",
          "total": "Kohteita yhteensä",
          "delivery": "Vastaanota RUBISE-huomautukset tällä laitteella",
          "companionDevices": "Companion-sovelluksen laitteet",
          "testTitle": "Testaa ilmoituskohde",
          "otherServices": "Muut ilmoituspalvelut",
          "companionSecurity": "Henkilökohtaisen Companion-laitteen suojaus",
          "secureApproval": "Salli suojattu laitehyväksyntä",
          "title": "Määritä ilmoituskohde",
          "noBrowserPush": "Selaimen push-kohteita ei ole määritetty.",
          "deliveryHelp": "Kun käytössä, RUBISE lähettää hälytys- ja järjestelmäviestit tälle laitteelle. Käytöstä poistaminen keskeyttää huomautukset poistamatta laitteen asennusta.",
          "securityHelp": "Suojatun toiminnon hyväksyntä on tietoturvaherkkä, ja se tallennetaan heti Tunnisteiden hallinnan kautta ylläpitäjän ja Asetuslukon tarkistuksin.",
          "effectiveMode": "Tehokas tila",
          "addTarget": "Lisää kohde",
          "transport": "Siirto",
          "useDeviceDefault": "Käytä laitteen oletusta",
          "readiness": "Asennuksen valmius",
          "overrideApplied": "Äänenvoimakkuuden ylikirjoitus käytetty",
          "receipt": "Kuittauksen tila",
          "testConfirmed": "Kohde vahvisti testi-ilmoituksen vastaanoton.",
          "testAccepted": "Home Assistant hyväksyi testin. Tarkista kohteesta, että se näytettiin.",
          "testKind": "Testin tyyppi",
          "testActionable": "Toimintopainikkeet",
          "testPlain": "Tavallinen ilmoitus",
          "testPlainHelp": "Testaa perustoimitusta ilman toimintopainikkeita.",
          "testActionableHelp": "Lähettää vaarattoman Avaa RUBISE -painikkeen. Se ei virittä, poista virityksen, kuittaa tai sulje mitään.",
          "testUnconfirmed": "Home Assistant suoritti lähetyspyynnön, mutta RUBISE ei saanut laitteen vahvistusta. Tarkista Companion-sovelluksen ilmoitusrekisteröinti, oikeudet ja push-diagnostiikka.",
          "essentials": "Perusasiat",
          "appRegistration": "Sovelluksen rekisteröinti",
          "appRegistrationHelp": "Valitse odottava RUBISE App -rekisteröinti, joka näkyy määrittämässäsi puhelimessa.",
          "selectAppRegistration": "Valitse sovelluksen rekisteröinti",
          "appRegistrationRequired": "Valitse tämän ilmoituskohteen odottava RUBISE App -rekisteröinti.",
          "saveAndVerify": "Tallenna ja varmenna",
          "appTitle": "Määritä RUBISE App",
          "savingAndVerifying": "Tallennetaan ja varmennetaan…",
          "advancedSecurity": "Suojatun toiminnon käytäntö",
          "readinessNotChecked": "Tallenna ja varmenna tarkistaaksesi tämän laitteen.",
          "saveFailed": "Companion-sovelluksen asennusta ei voitu tallentaa.",
          "verifiedReady": "Asennus tallennettiin ja tämä laite on valmis.",
          "advanced": "Ilmoitusten ja suojauksen lisäasetukset",
          "verifiedAttention": "Asennus tallennettiin, mutta yksi tai useampi valmiustarkistus vaatii huomiota.",
          "userRequired": "Valitse määritetty RUBISE-käyttäjä Henkilökohtaiselle tai Jaetulle hälytyskäyttöliittymäprofiilille.",
          "deliveryReadinessHelp": "Varmennus tarkistaa toimituksen ja valitun käyttöprofiilin vaatimukset.",
          "readinessHelp": "Jokaisen tarkistuksen on läpäistävä, ennen kuin tämä henkilökohtainen laite voi hyväksyä suojattuja hälytystoimintoja turvallisesti.",
          "savedVerificationFailed": "Asennus tallennettiin, mutta valmiutta ei voitu tarkistaa. Tarkista yhteys ja yritä varmennusta uudelleen.",
          "partialSave": "Companion-suojaus tallennettiin, mutta ilmoitusasetuksia ei. Tallennettu suojaustila päivitettiin; tarkista virhe ja tallenna uudelleen.",
          "reviewStep": "Tarkistus",
          "previous": "Takaisin",
          "next": "Seuraava",
          "identityStep": "Tunniste",
          "alertsStep": "Huomautukset ja suojaus",
          "progressLabel": "Laitteen asennuksen eteneminen",
          "staleConflict": "Tämä asennus muuttui muualla muokkauksesi aikana. Luonnoksesi säilytetään. Tarkista nämä kentät ennen uutta tallennusta: {{fields}}"
        },
        "status": {
          "ready": "Valmis",
          "setupRequired": "Asennus vaaditaan",
          "needsAttention": "Vaatii huomiota"
        },
        "summary": {
          "user": "Käyttäjä: {{user}}",
          "profile": "Profiili: {{profile}}",
          "delivery": "Toimitus: {{status}}",
          "secureActions": "Suojatut toiminnot: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Sovelluksen rekisteröinnit",
          "description": "Hallitse RUBISE App -asennuksia, jotka ovat yhdistyneet tähän Home Assistant -instanssiin. Rekisteröinnin valtuus on erillinen ilmoituskohteen toimituksesta.",
          "status": {
            "pending": "Odottaa asennusta",
            "active": "Aktiivinen",
            "signed_out": "Kirjattu ulos",
            "disabled": "Pois käytöstä",
            "revoked": "Mitätöity"
          },
          "select": "Valitse {{name}}",
          "reportedName": "Ilmoitettu laitteen nimi: {{name}}",
          "platformVersion": "{{platform}} · sovellus {{version}}",
          "lastSeen": "Viimeksi nähty: {{time}}",
          "stableId": "Rekisteröinnin tunnus: {{id}}",
          "assignedUser": "Määritetty käyttäjä: {{user}}",
          "linkedTarget": "Ilmoituskohde: {{target}}",
          "notLinked": "Ei yhdistetty",
          "revokedAt": "Mitätöity: {{time}}",
          "manageTarget": "Hallitse kohdetta",
          "rename": "Nimeä uudelleen",
          "enable": "Ota uudelleen käyttöön",
          "disable": "Poista käytöstä",
          "revoke": "Mitätöi",
          "selected": "{{count}} odottavaa rekisteröintiä valittu",
          "selected_one": "{{count}} odottava rekisteröinti valittu",
          "revokeSelected": "Mitätöi valitut",
          "empty": "RUBISE App -rekisteröintejä ei ole vielä yhdistetty.",
          "revokedTitle": "Lisäasetukset · Rekisteröintihistoria",
          "revokedDescription": "Mitätöidyt tietueet piilotetaan ensisijaisesta laiteluettelosta ja poistetaan automaattisesti määritetyn säilytysajan jälkeen.",
          "noRevoked": "Yhtään rekisteröintiä ei ole mitätöity.",
          "feedback": {
            "set_alias": "Rekisteröinnin nimi tallennettu.",
            "disable": "{{count}} rekisteröintiä poistettu käytöstä.",
            "disable_one": "{{count}} rekisteröinti poistettu käytöstä.",
            "enable": "{{count}} rekisteröintiä otettu uudelleen käyttöön.",
            "enable_one": "{{count}} rekisteröinti otettu uudelleen käyttöön.",
            "revoke": "{{count}} rekisteröintiä mitätöity ja irrotettu RUBISEsta.",
            "revoke_one": "{{count}} rekisteröinti mitätöity ja irrotettu RUBISEsta.",
            "reject_takeover": "Tilin vaihtopyyntö hylätty.",
            "approve_takeover": "Tilin vaihto hyväksytty. Laitteen on suoritettava asennus uudelleen.",
            "deny_role_request": "Roolipyyntö hylätty. Nykyinen hyväksytty rooli ei muutu.",
            "approve_targetless_panel": "Hälytyspaneeli hyväksytty. Ilmoitusten toimitus pysyy yhdistämättömänä.",
            "sos_button_on": "SOS-painike otettu käyttöön tälle puhelimelle.",
            "sos_button_off": "SOS-painike poistettu käytöstä tältä puhelimelta."
          },
          "manageFailed": "Sovelluksen rekisteröinnin muutosta ei voitu tallentaa.",
          "noTarget": "RUBISE ei voinut vielä luoda asennuskohdetta tälle sovelluksen rekisteröinnille. Pidä sovellus yhdistettynä ja yritä Viimeistele asennus uudelleen.",
          "renameTitle": "Nimeä sovelluksen rekisteröinti uudelleen",
          "selectTargetTitle": "Valitse ilmoituskohde",
          "revokeTitle": "Mitätöidäänkö {{count}} sovellusrekisteröintiä?",
          "revokeTitle_one": "Mitätöidäänkö {{count}} sovellusrekisteröinti?",
          "alias": "Ylläpitäjän alias",
          "aliasHelp": "Tämä nimi tallennetaan vain RUBISEen, eikä sitä korvata, kun sovellus yhdistyy uudelleen. Jätä tyhjäksi käyttääksesi ilmoitettua laitteen nimeä.",
          "selectTargetHelp": "Valitse Home Assistant -ilmoituskohde laitteelle {{name}}.",
          "notificationTarget": "Ilmoituskohde",
          "revokeWarning": "Mitätöinti on lopullinen. Valittujen rekisteröintien RUBISE-käyttöoikeus, rekisteröidyt avaimet, määritykset ja odottavat suojatut hyväksynnät poistetaan.",
          "haRegistrationRemains": "RUBISE poistaa myös tämän puhelimen laitteen ja sen anturit Home Assistantista. Home Assistant Companion -laitteisiin tämä ei vaikuta.",
          "confirmRevoke": "Mitätöi rekisteröinti",
          "ready": "Valmis",
          "setupRequired": "Asennus vaaditaan",
          "offline": "Ei verkossa",
          "needsAttention": "Vaatii huomiota",
          "advancedDiagnostics": "Lisädiagnostiikka",
          "saveRetention": "Tallenna säilytysasetukset",
          "haCleanup": "Siivoa Home Assistantin sovelluslaitteet",
          "haCleanupHelp": "Poistaa laitteet ja anturit, jotka vanhat tai korvatut RUBISE-sovelluskirjautumiset jättivät Home Assistantiin. Home Assistant Companion -laitteisiin ei koskaan kosketa.",
          "haCleanupConfirm": "Poistetaanko {count} vanhentunutta RUBISE-sovelluslaitetta Home Assistantista? {names}",
          "haCleanupNone": "Home Assistantissa ei ole vanhentuneita RUBISE-sovelluslaitteita.",
          "haCleanupDone": "{count} vanhentunutta RUBISE-sovelluslaitetta poistettu Home Assistantista.",
          "signedOut": "Kirjattu ulos",
          "revocationReason": "Syy: {{reason}}",
          "rejectTakeover": "Hylkää pyyntö",
          "historyPage": "Sivu {{page}} / {{pages}}",
          "notificationReady": "RUBISE-huomautukset valmiina",
          "registrationHistory": "Rekisteröintihistoria",
          "notificationPaused": "RUBISE-huomautukset keskeytetty",
          "approveTakeover": "Hyväksy tilin vaihto",
          "rejectTakeoverTitle": "Hylätäänkö tämä tilin vaihto?",
          "lastTrustedActivity": "Viimeisin luotettu toiminta: {{time}}",
          "approveTakeoverTitle": "Hyväksytäänkö tämä tilin vaihto?",
          "revokedRetention": "Mitätöidyn tietueen säilytys (päivää)",
          "inactiveExpiry": "Passiivisen rekisteröinnin vanheneminen (päivää)",
          "rejectTakeoverWarning": "Pyytävä tili ei saa mitään valtuuksia. Nykyinen rekisteröinti ja määritys pysyvät ennallaan.",
          "retentionConfirm": "{{count}} rekisteröintiä on jo ylittänyt {{days}} päivän passiivisuuden ja ne mitätöidään heti. Otetaanko tämä lyhyempi vanheneminen käyttöön?",
          "retentionConfirm_one": "{{count}} rekisteröinti on jo ylittänyt {{days}} päivän passiivisuuden ja se mitätöidään heti. Otetaanko tämä lyhyempi vanheneminen käyttöön?",
          "retentionHelp": "Odottavat, aktiiviset ja uloskirjatut laitteet mitätöidään 1–365 passiivisen päivän jälkeen. Käytöstä poistetut laitteet ovat vapautettuja. Mitätöityjen tiedot säilytetään 7–365 päivää.",
          "approveTakeoverWarning": "Aiempi määritys ja jokainen laitteen toiminta-avain poistetaan. Uuden Home Assistant -tilin on suoritettava asennus loppuun, ennen kuin se saa mitään RUBISE-valtuuksia.",
          "orphanedTransport": "Korvattua Home Assistantin mobiilisovelluksen siirtoyhteyttä ei voitu poistaa automaattisesti. Sillä ei ole RUBISE-valtuuksia; poista vanha Home Assistant -laitemerkintä huollon aikana.",
          "takeoverPending": "Tämä laite varmensi uudelleenyhdistämisen toiselta Home Assistant -käyttäjältä {{time}}. Valtuutta ei siirretty. Tarkista tili ja mitätöi tämä rekisteröinti, jos muutos ei ole odotettu.",
          "denyRoleRequest": "Hylkää roolipyyntö",
          "effectiveRole": "Hyväksytty rooli: {{role}}",
          "approveWithoutNotifications": "Hyväksy ilman ilmoituksia",
          "roleRequestPending": "Pyydetty rooli: {{role}}. Hälytysohjaimet on keskeytetty, kunnes tämä pyyntö ratkaistaan laitteen asennuksessa.",
          "denyRoleConfirm": "Hylätäänkö pyyntö roolista {{role}}? Nykyinen hyväksytty rooli ja laitteen rekisteröinti säilytetään.",
          "disabled": "Pois käytöstä",
          "manageRegistration": "Hallitse rekisteröintiä",
          "sosButton": {
            "title": "SOS-painike",
            "confirm": "Tämä puhelin näyttää SOS-painikkeen. Pitkä painallus käynnistää hätätilanteen. PIN-koodia ei tarvita.",
            "limit": "Tässä julkaisussa vain henkilökohtaiset puhelimet.",
            "hiddenUntilOn": "Kunnes SOS otetaan käyttöön, painike pysyy piilossa."
          },
          "notifyNameConflict": "Tämä RUBISE-rekisteröinti ja toinen sovellus samassa puhelimessa, yleensä Home Assistant Companion, jakavat Home Assistantin notify-nimen {{service}}. Sitä käyttävät automaatiot voivat tavoittaa väärän sovelluksen. Mitätöi tämä rekisteröinti, jos RUBISE-sovellusta ei enää ole asennettuna, tai avaa RUBISE-sovellus, jotta se rekisteröityy omalla nimellään.",
          "replacedTargetOff": "Tämä puhelin oli ottanut ilmoitukset haltuunsa kohteelta {{name}}, joka ei edelleenkään vastaanota huomautuksia.",
          "bringBackReplaced": "Palauta {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Laite on aktiivinen",
            "help": "Palauta tämä laite, jos se poistettiin RUBISEsta."
          },
          "target_available": {
            "label": "Home Assistant tavoittaa sovelluksen",
            "help": "Avaa sovellus ja tarkista sen Home Assistant -ilmoitusrekisteröinti ja oikeudet."
          },
          "user_assigned": {
            "label": "RUBISE-käyttäjä on määritetty",
            "help": "Valitse henkilö, joka omistaa tai käyttää tätä laitetta."
          },
          "personal_profile": {
            "label": "Henkilökohtainen profiili on valittu",
            "help": "Suojattu laitehyväksyntä vaatii Henkilökohtaisen profiilin."
          },
          "target_enabled": {
            "label": "RUBISE-huomautukset ovat käytössä",
            "help": "Ota käyttöön Vastaanota RUBISE-huomautukset tällä laitteella ja tallenna sitten uudelleen."
          },
          "secure_action_enabled": {
            "label": "Suojattu laitehyväksyntä on käytössä",
            "help": "Ota suojattu laitehyväksyntä käyttöön suojatuille hälytystoiminnoille."
          },
          "capability_supported": {
            "label": "Todennetut toiminnot ovat tuettuja",
            "help": "Päivitä tai rekisteröi RUBISE-sovellus uudelleen, jotta Home Assistant ilmoittaa todennettujen toimintojen tuen."
          },
          "restore_reconciled": {
            "label": "Palautettu suojaustila on täsmäytetty",
            "help": "Tarkista ja tallenna laitteen määritys varmuuskopion palautuksen jälkeen."
          },
          "user_access": {
            "label": "Määritetyllä käyttäjällä on tällä hetkellä käyttöoikeus",
            "help": "Tarkista käyttäjän käyttöoikeusaikataulu ja oikeudet."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Ovi / portti",
          "description": "Ilmoittaa, onko ovi, portti tai vastaava kontaktianturi auki vai kiinni. Laukaisee yleensä hälytyksen, kun se avautuu."
        },
        "window": {
          "label": "Ikkuna",
          "description": "Ilmoittaa, onko ikkunan kontaktianturi auki vai kiinni. Laukaisee yleensä hälytyksen, kun se avautuu."
        },
        "opening": {
          "label": "Aukko",
          "description": "Ilmoittaa, onko ovi, ikkuna, luukku tai vastaava aukko auki vai kiinni."
        },
        "motion": {
          "label": "Liike",
          "description": "Ilmoittaa liikkeestä. Laukaisee yleensä hälytyksen, kun liike aktivoituu."
        },
        "occupancy": {
          "label": "Läsnäolo",
          "description": "Ilmoittaa läsnäolosta. Laukaisee yleensä hälytyksen, kun läsnäolo aktivoituu."
        },
        "vibration": {
          "label": "Tärinä",
          "description": "Ilmoittaa suojatun kohteen tärinästä, peukaloinnista, iskusta tai liikkeestä."
        },
        "smoke": {
          "label": "Savu",
          "description": "Ilmoittaa savun havaitsemisesta. Käytetään yleensä turvallisuushuomautuksiin ja kiireellisiin ilmoituksiin."
        },
        "moisture": {
          "label": "Kosteus / vesivuoto",
          "description": "Ilmoittaa veden tai kosteuden havaitsemisesta. Käytetään yleensä turvallisuushuomautuksiin tai automaatioreaktioihin."
        },
        "gas": {
          "label": "Kaasu",
          "description": "Ilmoittaa vaarallisen kaasun havaitsemisesta. Käytetään yleensä turvallisuushuomautuksiin ja kiireellisiin ilmoituksiin."
        },
        "carbonMonoxide": {
          "label": "Hiilimonoksidi",
          "description": "Ilmoittaa hiilimonoksidin havaitsemisesta. Käytetään yleensä turvallisuushuomautuksiin ja kiireellisiin ilmoituksiin."
        },
        "tamper": {
          "label": "Peukalointi",
          "description": "Ilmoittaa, että anturi tai laite on voitu avata, siirtää tai sitä on voitu peukaloida."
        },
        "battery": {
          "label": "Akku",
          "description": "Ilmoittaa akun vähäisestä varauksesta. Hyödyllinen yleensä huoltoilmoituksiin, ei tunkeutumishälytyksen laukaisimeksi."
        },
        "unknown": {
          "label": "Tuntematon",
          "description": "Entiteetti ei tarjoa tunnistettua laiteluokkaa. Voit silti lisätä sen käsin, mutta varmista, mikä tila lasketaan aktiiviseksi."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Valo",
          "description": "Voidaan kytkeä päälle ja pois, ja se voi tukea kirkkautta, väriä tai tehosteita."
        },
        "switch": {
          "label": "Kytkin",
          "description": "Yksinkertainen päälle/pois-laite, kuten sireenirele, pistorasia tai virtakytkin."
        },
        "button": {
          "label": "Painike",
          "description": "Hetkellinen toiminto, kuten uudelleenkäynnistys, pulssi, testi tai laukaisu. Painikkeet eivät pysy päällä tai pois."
        },
        "script": {
          "label": "Skripti",
          "description": "Suorittaa Home Assistant -skriptin. Hyödyllinen monimutkaisiin hälytysreaktioihin."
        },
        "scene": {
          "label": "Skene",
          "description": "Aktivoi tallennetun Home Assistant -skenen."
        },
        "siren": {
          "label": "Sireeni",
          "description": "Ohjaa sireeniä, jos se on saatavilla. Hyödyllinen hälytyksen laukaisemiin reaktioihin."
        },
        "select": {
          "label": "Valinta",
          "description": "Edistynyt ohjattava entiteetti, jolla on valittavia vaihtoehtoja. Käytä vain, jos ymmärrät laitteen toiminnan."
        },
        "number": {
          "label": "Numero",
          "description": "Edistynyt ohjattava entiteetti numeroarvoilla. Käytä vain, jos ymmärrät laitteen toiminnan."
        }
      },
      "badges": {
        "connected": "Yhdistetty",
        "available": "Saatavilla",
        "unavailable": "Ei saatavilla",
        "unknown": "Tuntematon",
        "rubiseEntity": "RUBISE-entiteetti",
        "sourceManaged": "Lähteen hallinnoima",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integroitu RF Bridge",
        "externalRfBridge": "Ulkoinen RF Bridge",
        "autoDiscovered": "Automaattinen"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridgen binary sensor -anturit"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Integroidun RF Bridgen tarjoamat binary sensor -anturit. Ne näytetään vain, kun RF Bridgen binary sensor -julkaisu on käytössä."
      },
      "sourceManaged": {
        "title": "Lähteen hallinnoimat binary sensor -anturit",
        "description": "RUBISE Home Alarmin lähteet, kuten MQTT tai RF Bridge, luovat tai hallitsevat nämä entiteetit. Ne on oletuksena piilotettu täältä päällekkäisten sidontojen välttämiseksi.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Ulkoinen RF Bridge",
          "haEntity": "HA-entiteetti",
          "rubiseInternal": "RUBISE",
          "unknown": "Tuntematon"
        },
        "actions": {
          "manageMqtt": "Hallitse MQTT-hallinnassa",
          "manageRfBridge": "Hallitse RF Bridgessä",
          "manageSensors": "Hallitse Antureissa",
          "internalSource": "Sisäinen lähde",
          "unknownSource": "Tuntematon lähde"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Poistetaanko tämä poistettu entiteetti pysyvästi RUBISEsta?",
        "homeAssistantUnchanged": "Taustalla olevaa Home Assistant -entiteettiä tai laitetta ei poisteta.",
        "purgedFeedback": "Poistettu entiteetti poistettiin pysyvästi RUBISEn tallennustilasta. Se voidaan löytää uudelleen, jos se on yhä olemassa Home Assistantissa.",
        "excludeWarning": "Poistetaanko tämä entiteetti RUBISEsta? Sen live-linkit irrotetaan, ja se pysyy saatavilla Poistetut laitteet -luettelossa palautusta varten.",
        "purgeWarning": "Tämä poistaa tallennetun poissulkemisen eikä sitä voi perua. Jos entiteetti on yhä olemassa Home Assistantissa, löytö voi tarjota sen uudelleen uutena ehdokkaana.",
        "excludedFeedback": "Entiteetti poistettiin RUBISEsta. {{count}} live-linkkiä irrotettiin.",
        "excludedFeedback_one": "Entiteetti poistettiin RUBISEsta. {{count}} live-linkki irrotettiin.",
        "restoredFeedback": "Entiteetti palautettiin löytöön. Tarkista ja ota se uudelleen käyttöön, ennen kuin se voi laukaista hälytysreittejä."
      },
      "lifecycle": {
        "sosUse": "Tätä anturia käyttävät SOS-laukaisulähteet: {{count}}. Ne eivät voi käynnistää SOS-hälytystä, kun anturi on poistettu, ja tyhjennys poistaa ne.",
        "recoveryUnavailable": "Tämän kohteen tallennetut asetukset puuttuvat, joten sitä ei voi palauttaa. Valitse ”{{purge}}”, sitten ”{{forget}}” kohdassa ”{{suppressed}}” ja lisää se uudelleen.",
        "views": {
          "active": "Aktiiviset",
          "suppressed": "Estetyt",
          "needs_attention": "Vaativat huomiota",
          "excluded": "Suljetut pois"
        },
        "types": {
          "action_target": "Hälytystoiminto",
          "notification_target": "Ilmoituskohde",
          "alarm_sensor": "Hälytysanturi",
          "event_source": "Tapahtumalähde",
          "credential_reader": "Tunnistelukija"
        },
        "actions": {
          "enable": "Ota käyttöön",
          "disable": "Poista käytöstä",
          "restore": "Palauta",
          "purge": "Tyhjennä",
          "forget": "Unohda",
          "exclude": "Sulje pois"
        },
        "selectResource": "Valitse {{name}}",
        "selected": "{{count}} valittu",
        "selected_one": "{{count}} valittu",
        "viewsLabel": "Elinkaarinäkymät",
        "title": "Elinkaarikeskus",
        "previewTitle": "Tarkista elinkaarimuutokset",
        "empty": "Mikään resurssi ei vastaa tätä elinkaarinäkymää.",
        "confirm": {
          "enable": "Ajonaikainen käyttö jatkuu. Muuttumattomat riippuvuudet jatkuvat vasta, kun jokainen vaadittu resurssi on aktiivinen ja käytössä.",
          "disable": "Ajonaikainen käyttö keskeytyy, mutta tallennetut riippuvuudet pysyvät liitettyinä.",
          "forget": "Eston hautakivimerkintä poistetaan pysyvästi. Löytö voi tarjota tätä resurssia uudelleen.",
          "restore": "Resurssi palautetaan pois käytöstä. Siitä riippuvat säännöt pysyvät keskeytettyinä, kunnes painat Ota käyttöön. Muuttumattomat turvalliset suhteet palautetaan nyt; suojausvaltuus vaatii silti manuaalisen hyväksynnän.",
          "purge": "Asetus- ja palautustiedot poistetaan pysyvästi. Vähäinen hautakivimerkintä säilyy, jotta löytö ei voi luoda resurssia uudelleen.",
          "exclude": "Resurssi poistetaan käytöstä, irrotetaan live-käytöstä ja estetään löydöstä. Turvalliset suhteet säilytetään ristiriitatarkistettua palautusta varten."
        },
        "previewDescription": "Tarkista toiminto {{action}} {{count}} resurssille. Koko erä onnistuu tai mitään muutosta ei tallenneta.",
        "previewDescription_one": "Tarkista toiminto {{action}} {{count}} resurssille. Koko erä onnistuu tai mitään muutosta ei tallenneta.",
        "description": "Hallitse yleisiä RUBISE-resursseja yhdessä paikassa. ESPHome-hallinnan ja RF Bridgen resurssit pysyvät omilla paneeleillaan.",
        "providers": {
          "manual": "Manuaalinen",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-sovellus",
          "mobile_app": "Mobiilisovellus",
          "ha_entity": "Home Assistant -entiteetti",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant -tagi",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Tila tuntematon",
          "runtime": "Ajonaikainen",
          "available": "Saatavilla",
          "unavailable": "Ei saatavilla"
        }
      },
      "dialogs": {
        "activeStates": "Aktiiviset tilat (pilkuilla erotettuna)",
        "activeStatesHelp": "Oletus: on",
        "addAlarmInput": "Lisää hälytyssyöte",
        "addCustomEvent": "Lisää mukautettu tapahtuma",
        "addCustomTarget": "Lisää mukautettu kohde",
        "addEvent": "Lisää tapahtuma",
        "addSensorSource": "Lisää anturilähteeksi",
        "addTarget": "Lisää kohde",
        "bind": "Sido",
        "bindHeading": "Sido — {{name}}",
        "createNewSensor": "Luo uusi anturi",
        "customEventIntro": "Mukautetut tapahtumat näkyvät Reseptien toimintorakentajassa ja laukeavat Home Assistantin tapahtumaväylän kautta. Käytä näitä, kun haluat laukaista omia automaatioitasi laitteiden suoran ohjauksen sijaan.",
        "customEventNameHelp": "Ihmisluettava nimike, joka näytetään Reseptien toimintovalitsimessa",
        "customEventTypeHelp": "Laukaistava Home Assistant -tapahtumatyypin merkkijono",
        "customEventTypes": "Mukautetut tyypit (pilkuilla erotettuna, valinnainen)",
        "customTargetEntityHelp": "Laitteen täydellinen Home Assistant -entiteetin tunnus",
        "customTargetNameHelp": "Oletuksena entiteetin kutsumanimi tai tunnus",
        "displayNameHelp": "Oletuksena palvelun nimen luettava versio",
        "displayNameOptional": "Näyttönimi (valinnainen)",
        "displayNamePickerHelp": "Näytetään ilmoituskohteiden valitsimissa",
        "enableTargetNow": "Ota nyt käyttöön ilmoituskohteena",
        "entityFound": "Löytyi: {{name}} — tila: {{state}}",
        "entityFoundName": "Löytyi: {{name}}",
        "entityId": "Entiteetin tunnus",
        "entityIdHelp": "Täydellinen Home Assistant -entiteetin tunnus, jota käytetään hälytyssyötteen laukaisimena",
        "entityLabel": "Entiteetti",
        "entityNotFound": "Ei löydy Home Assistantista — tallennetaan silti.",
        "eventType": "Tapahtumatyyppi",
        "eventTypeHelp": "Home Assistant -tapahtumatyyppi, joka laukaistaan, kun tämä kohde vastaanottaa ilmoituksen",
        "eventTypesFilter": "Tapahtumatyyppien suodatin (valinnainen — jos mitään ei valita, kaikki tapahtumat laukaisevat)",
        "label": "Nimike",
        "linkExistingSensor": "Liitä olemassa olevaan anturiin",
        "missingEventType": "tapahtumatyyppi puuttuu",
        "notifyEntityHelp": "Valitse tai anna Home Assistant notify -entiteetti. Selaimen Push-kohteet käyttävät HTML5-takaisinkutsuja, kun ne ovat saatavilla.",
        "notifyService": "Notify-palvelu",
        "notifyServiceHelp": "Käytä Home Assistantin notify-palvelun nimeä. Etuliite notify. on valinnainen.",
        "outputModes": {
          "notificationMirror": "Peilaa jokainen vastaava ilmoitus",
          "routedTarget": "Reititetty kohde"
        },
        "payloadPresets": {
          "compact": "Tiivis",
          "custom_fields": "Mukautetut kentät",
          "custom_payload": "Mukautettu payload",
          "full_safe": "Täysi turvallinen",
          "standard": "Tavallinen"
        },
        "payloadProfiles": {
          "basicMessage": "Perusviesti",
          "customData": "Mukautettu data",
          "mobileApp": "Mobiilisovelluksen yhteensopivuus",
          "titleMessage": "Otsikko + viesti"
        },
        "selectSensor": "Valitse anturi",
        "sensorIdExtHelp": "Täytyy päättyä _ext entiteettiin sidotuille antureille",
        "sensorIdPatternHelp": "Täytyy vastata muotoa [a-z0-9_]+; päättyminen _ext on suositeltavaa",
        "staticEventData": "Staattisen tapahtuman JSON-data",
        "staticEventDataHelp": "Valinnainen objekti, joka yhdistetään laukaistuun Home Assistant -tapahtumaan. Esimerkki: {\"route\":\"security\"}",
        "targetExists": "Tämä kohde on jo olemassa. Tallennus päivittää sen nimen ja käyttöönoton tilan.",
        "targetSensor": "Kohdeanturi"
      },
      "errors": {
        "eventTypeFormat": "Tapahtumatyypissä saa olla vain kirjaimia, numeroita ja alaviivoja",
        "alreadyRegistered": "Tämä kohde on jo rekisteröity",
        "bindingFailed": "Anturin sidonta epäonnistui",
        "entityIdRequired": "Entiteetin tunnus vaaditaan",
        "eventTypeRequired": "Tapahtumatyyppi vaaditaan",
        "lifecycleFailed": "Ilmoituslaitteen elinkaarimuutos epäonnistui",
        "notifyEntityRequired": "Notify-entiteetti vaaditaan",
        "notifyServiceRequired": "Notify-palvelu vaaditaan",
        "selectExistingSensor": "Valitse olemassa oleva anturi",
        "sensorIdExists": "Anturin tunnus on jo olemassa",
        "sensorIdFormat": "Anturin tunnuksen on vastattava muotoa [a-z0-9_]+",
        "sensorIdRequired": "Anturin tunnus vaaditaan",
        "sensorNameRequired": "Anturin nimi vaaditaan",
        "sensorNotFound": "Anturia ei löytynyt"
      }
    },
    "recipes": {
      "title": "Reseptit",
      "alarmReactions": "Hälytysreaktiot",
      "inputAdapters": "Syöttösovittimet",
      "vacationSchedules": "Lomaajastukset",
      "addAlarmAction": "Lisää hälytystoiminto",
      "editAlarmAction": "Muokkaa hälytystoimintoa",
      "addSchedule": "Lisää ajastus",
      "editSchedule": "Muokkaa ajastusta",
      "noAlarmActions": "Hälytystoimintoja ei ole määritetty.",
      "noSchedules": "Ajastuksia ei ole määritetty.",
      "noActions": "Ei toimintoja",
      "test": "Testi",
      "testing": "Testataan...",
      "fired": "Laukesi!",
      "vacation": {
        "title": "Lomaajastukset",
        "haTime": "HA-aika",
        "schedulerStatus": "Ajastin",
        "schedulerActive": "aktiivinen",
        "schedulerDisabled": "poistettu käytöstä",
        "registeredSchedules": "rekisteröityä ajastusta",
        "invalidSchedulesWarning": "{{count}} virheellistä ajastusta ei ole rekisteröity.",
        "invalidSchedulesWarning_one": "{{count}} virheellinen ajastus ei ole rekisteröity.",
        "addSchedule": "Lisää lomaajastus",
        "editSchedule": "Muokkaa ajastusta",
        "empty": {
          "title": "Lomaajastuksia ei ole vielä.",
          "description": "Luo yksinkertainen ajastus, joka kytkee valoja tai kytkimiä päälle poissaolosi aikana."
        },
        "name": "Ajastuksen nimi",
        "enabled": "Käytössä",
        "manualOn": "Manuaalisesti päällä",
        "manualOnHelp": "Tämän ajastuksen manuaalinen lomatila. Se ei poista ajastettua suoritusta käytöstä.",
        "days": "Päivät",
        "everyDay": "Joka päivä",
        "startTime": "Alkamisaika",
        "endTime": "Päättymisaika",
        "startAction": "Aloitustoiminto",
        "endActionHelp": "Lopetustoiminnot suoritetaan vain, kun ajastuksella on nimenomainen lopetustoiminto.",
        "test": "Testi",
        "nextRun": "Seuraava",
        "nextRunNone": "Ei seuraavaa suoritusta",
        "lastRun": "Viimeisin",
        "neverRun": "Ei koskaan suoritettu",
        "lastResult": "Viimeisin tulos",
        "errors": {
          "scheduleFailed": "Ajastus epäonnistui."
        },
        "validation": {
          "nameRequired": "Ajastuksen nimi vaaditaan",
          "daysRequired": "Valitse vähintään yksi päivä",
          "invalidTime": "Anna kelvollinen aika",
          "actionRequired": "Valitse toiminnon kohde ja palvelu"
        },
        "requireVacationMode": "Vaadi Lomatila",
        "requireVacationModeHelp": "Kun käytössä, tämä ajastus toimii vain, kun hälytys on viritetty lomatilaan.",
        "status": {
          "disabled": "Pois käytöstä",
          "invalid": "Virheellinen",
          "no_action": "Ei toimintoa",
          "scheduled": "Ajastettu",
          "completed": "Valmis"
        },
        "scope": "Laajuus",
        "manualSimulation": {
          "label": "Manuaalinen lomasimulaatio",
          "description": "Kytkee tämän ajastuksen heti päälle manuaalista läsnäolosimulaatiota tai testausta varten. Ajastetut alku- ja loppuajat toimivat silti normaalisti.",
          "badge": "Manuaalinen simulaatio",
          "help": "Suorittaa tämän lomaajastuksen ikään kuin se olisi parhaillaan aktiivinen. Hyödyllinen läsnäolosimulaatioon tai testaukseen. Ajastetut alku- ja loppuajat toimivat silti normaalisti.",
          "on": "Manuaalinen simulaatio päällä",
          "off": "Manuaalinen simulaatio pois"
        },
        "onlyVacationMode": {
          "label": "Suorita vain Lomatilassa",
          "description": "Kun käytössä, tämä ajastus toimii vain, kun hälytys on viritetty lomatilaan. Kytke tämä pois, jos haluat saman läsnäolorutiinin toimivan myös silloin, kun Lomatila ei ole aktiivinen.",
          "badge": "Vain Lomatila"
        },
        "startActions": "Aloitustoiminnot",
        "endActions": "Lopetustoiminnot",
        "actionsHelp": "Aloitustoiminnot suoritetaan alkamisaikana. Lopetustoiminnot suoritetaan vain, kun päättymisaika on määritetty.",
        "endActionsHelp": "Lopetustoiminnot suoritetaan päättymisaikana. Jätä tyhjäksi, jos haluat RUBISEn johtavan turvalliset käänteistoiminnot, kun mahdollista.",
        "enabledHelp": "Sallii tämän lomaajastuksen suorittamisen ajastettuna aikana.",
        "enabledBadge": "Käytössä",
        "disabledBadge": "Pois käytöstä",
        "controls": "Ohjaimet",
        "scheduleControls": "Ajastuksen ohjaimet",
        "scopeAndControl": "Laajuus ja ohjaus",
        "browserTime": "Selainaika",
        "timezoneMismatch": "Aikavyöhykkeet eroavat – ajastusten ajat tulkitaan Home Assistantin ajassa."
      },
      "manualOn": "Manuaalinen PÄÄLLÄ",
      "fields": {
        "label": "Nimi",
        "triggerWhenAlarmStateIs": "Laukaise, kun hälytyksen tila on:",
        "offTime": "Pois-aika",
        "activeDays": "Aktiiviset päivät",
        "onlyVacationMode": "Aktiivinen vain Lomatilassa",
        "manualOverrideActive": "Manuaalinen ohitus aktiivinen",
        "manualOverrideHelp": "Pakottaa päälle-toiminnot suoritettavaksi heti hälytyksen tilasta riippumatta. Hyödyllinen testaukseen.",
        "onTimeActions": "Päälle-ajan toiminnot (pois-aika kumoaa turn_on -> turn_off automaattisesti):",
        "triggerWhenSensorAlertFires": "Kun Anturihuomautus lauennut:"
      },
      "description": "Reseptit suorittavat yksinkertaisia toimintoja, kun hälytyksen tila muuttuu tai kun ajastus saavutetaan. Ne voivat ohjata valoja, kytkimiä, skenejä, skriptejä tai lähettää yhteensopivuustapahtumia. Reseptit eivät korvaa Home Assistant -automaatioita; ne tarjoavat yleisiä hälytykseen keskittyviä pikakuvakkeita.",
      "tabs": {
        "alarmReactions": "Hälytysreaktiot",
        "actionSchedules": "Toimintoajastukset",
        "vacationSchedules": "Lomaajastukset",
        "alarmScheduler": "Hälytysajastin",
        "smartArmTriggers": "Älyviritysliipaisimet",
        "tags": "Tunnisteet"
      },
      "help": {
        "alarmReactions": "Suorita toimintoja, kun hälytys siirtyy valittuun tilaan, kuten lauennut, viritetty poissa tai viritys poistettu, tai kun liitetty anturihuomautussääntö laukeaa.",
        "actionSchedules": "Suorita toimintoja kiinteänä ajankohtana. Voit halutessasi rajoittaa ajastuksen yhteen hälytystilaan.",
        "vacationSchedules": "Suorita läsnäolon jäljittelytoimintoja, kun olet poissa tai kun Loma-tila on aktiivinen.",
        "alarmScheduler": "Virittää hälytyksen automaattisesti kiinteinä aikoina. Ajastettu virityksen poisto on valinnainen, ja sitä tulee käyttää varoen.",
        "smartArmTriggers": "Anna valittujen anturien pyytää virittämistä normaalin hälytysputken kautta. Älyviritys voi vain virittää; se ei koskaan poista hälytyksen viritystä."
      },
      "actions": {
        "title": "Toiminnot",
        "add": "Lisää toiminto",
        "addReaction": "Lisää reaktio",
        "deviceAction": "Laitetoiminto",
        "deviceActionHelp": "Ohjaa tunnettua Home Assistant -entiteettiä, jota RUBISE voi käsitellä suoraan, kuten valoa, kytkintä, skeneä, skriptiä tai apuria.",
        "customEvent": "Mukautettu tapahtuma",
        "customEventHelp": "Mukautettu tapahtuma laukaisee Home Assistant -tapahtuman yhteensopivuutta varten automaatioiden tai integraatioiden kanssa, joita RUBISE ei ohjaa suoraan.",
        "editorHelp": "Valitse rekisteröity kohde, kun se on saatavilla. Käytä manuaalista entiteetin tunnusta vain, kun kohdetta ei ole luettelossa.",
        "eventType": "Tapahtumatyyppi",
        "eventData": "Tapahtuman JSON-data",
        "eventDataHelp": "Käytä kelvollista JSONia. Käytä {}, jos dataa ei tarvita.",
        "customEvents": "Mukautetut tapahtumat",
        "noTargets": "Rekisteröityjä kohteita ei vielä ole. Avaa Laitteet ja rekisteröi kohde tai anna entiteetin tunnus käsin.",
        "entityId": "Entiteetin tunnus",
        "state": "Tila",
        "entityNotFound": "Entiteettiä ei löydy Home Assistantista",
        "selectAction": "Valitse toiminto...",
        "service": "Palvelu, esimerkiksi turn_on",
        "types": {
          "device": "Laitetoiminto",
          "homeAssistantService": "Home Assistant -palvelu",
          "sceneScript": "Skene tai skripti",
          "customEvent": "Mukautettu tapahtuma"
        },
        "helpers": {
          "device": "Ohjaa tunnettua Home Assistant -entiteettiä, jota RUBISE voi käsitellä suoraan, kuten valoa, kytkintä, skeneä, skriptiä tai apuria.",
          "homeAssistantService": "Kutsu Home Assistant -palvelua, kuten light.turn_on, switch.turn_off tai script.turn_on.",
          "sceneScript": "Aktivoi skene tai suorita skripti.",
          "customEvent": "Laukaise Home Assistant -tapahtuma yhteensopivuutta varten muiden automaatioiden tai integraatioiden kanssa.",
          "eventData": "Tapahtuman datan on oltava kelvollista JSONia. Käytä {}, jos dataa ei tarvita.",
          "serviceData": "Valinnainen Home Assistant -palvelun data JSONina. Käytä {}, jos dataa ei tarvita."
        },
        "editor": {
          "type": "Toiminnon tyyppi",
          "chooseRegisteredTarget": "Valitse rekisteröity kohde",
          "manualEntityHelp": "Käytä tätä vain, kun kohdetta ei ole luettelossa.",
          "noTargets": "Rekisteröityjä kohteita ei löytynyt. Anna Home Assistant -entiteetin tunnus käsin.",
          "serviceName": "Palvelun nimi",
          "serviceData": "Palvelun JSON-data",
          "addSuccessAction": "Lisää onnistumistoiminto",
          "addReactionAction": "Lisää reaktiotoiminto",
          "addScheduledAction": "Lisää ajastettu toiminto",
          "addStartAction": "Lisää aloitustoiminto",
          "addEndAction": "Lisää lopetustoiminto",
          "target": "Kohde",
          "manualEntityId": "Manuaalinen entiteetin tunnus",
          "remove": "Poista toiminto"
        },
        "validation": {
          "invalidJson": "Tapahtuman datan on oltava kelvollista JSONia. Käytä {}, jos dataa ei tarvita."
        },
        "compatibilityAcknowledge": "Ymmärrän, että tämä yhteensopivuustoiminto voi ohjata valittua Home Assistant -entiteettiä.",
        "compatibilityWarning": "Edistyneet manuaaliset palvelukutsut ohittavat rekisteröidyn toimintoeditorin. RUBISE validoi silti niiden toimialueen, palvelun, entiteetin ja datan suorituksen aikana.",
        "devicesGroup": "Laitteet",
        "eventOptionPrefix": "[Tapahtuma] {{name}}"
      },
      "dialogs": {
        "addReaction": "Lisää hälytysreaktio",
        "editReaction": "Muokkaa hälytysreaktiota",
        "reactionSubtitle": "Lähetä Home Assistant -toiminto, kun valitut hälytystilat esiintyvät tai liitetty anturihuomautus laukeaa.",
        "triggerHelp": "Valitse, mitkä hälytystilat suorittavat tämän reaktion. Esimerkki: Lauennut sytyttää valot, kun hälytys laukeaa.",
        "actionScheduleSubtitle": "Suorita toimintoja kiinteänä ajankohtana. Voit halutessasi rajoittaa ajastuksen yhteen hälytystilaan.",
        "vacationSubtitle": "Suorita läsnäolon jäljittelytoimintoja, kun olet poissa tai kun Loma-tila on aktiivinen.",
        "alarmScheduleSubtitle": "Pyydä hälytyksen virittämistä tai valinnaisesti sen poistamista olemassa olevan hälytysputken kautta.",
        "overnightHelp": "Yön yli ulottuvat välit tuetaan. Esimerkiksi 22:00–06:00 alkaa valittuna päivänä ja jatkuu seuraavaan aamuun.",
        "sensorAlertTriggerHelp": "Valitse anturihuomautussäännöt, jotka suorittavat tämän reaktion, kun ne laukeavat, vaikka mikään puhelin ei vastaanottaisi huomautusta. Käytä hälytystiloja, anturihuomautussääntöjä tai molempia.",
        "noSensorAlertRules": "Ei vielä anturihuomautussääntöjä. Lisää yksi Anturihuomautukset-välilehdellä."
      },
      "validation": {
        "nameRequired": "Nimi vaaditaan",
        "daysRequired": "Valitse vähintään yksi päivä",
        "invalidTime": "Anna kelvollinen aika",
        "invalidJson": "Tapahtuman datan on oltava kelvollista JSONia. Käytä {}, jos dataa ei tarvita.",
        "triggerRequired": "Valitse vähintään yksi hälytystila tai anturihuomautussääntö"
      },
      "modeFilters": {
        "always": "Aina",
        "disarmed": "Vain kun viritys on poistettu",
        "armedHome": "Vain kun viritetty kotona",
        "armedAway": "Vain kun viritetty poissa",
        "armedNight": "Vain kun viritetty yöksi",
        "armedVacation": "Vain kun viritetty lomalle",
        "armedCustomBypass": "Vain kun viritetty mukautetulla ohituksella"
      },
      "actionSchedules": {
        "add": "Lisää toimintoajastus",
        "edit": "Muokkaa toimintoajastusta",
        "modeFilter": "Hälytystilan rajoitus",
        "empty": {
          "title": "Toimintoajastuksia ei ole vielä.",
          "description": "Lisää ajastus suorittamaan yksinkertaisia Home Assistant -toimintoja kiinteänä ajankohtana."
        },
        "startActions": "Aloitustoiminnot",
        "endActions": "Lopetustoiminnot",
        "regenerateEndActions": "Luo lopetustoiminnot uudelleen",
        "regenerateConfirm": "Korvataanko nykyiset lopetustoiminnot aloitustoiminnoista johdetuilla turvallisilla käänteisillä?",
        "endActionsHelp": "Lopetustoiminnot suoritetaan päättymisajankohtana näytetyssä järjestyksessä. Ne tallennetaan erillään aloitusvaiheesta."
      },
      "scheduler": {
        "add": "Lisää hälytysajastus",
        "edit": "Muokkaa hälytysajastusta",
        "alarmAction": "Hälytystoiminto",
        "time": "Aika",
        "timezone": "Aikavyöhyke",
        "allowDisarm": "Salli tämän ajastuksen poistaa hälytyksen viritys",
        "allowDisarmHelp": "Ajastettu virityksen poisto voi heikentää turvallisuutta. Ota se käyttöön vain luotetuille rutiineille.",
        "disarmWarning": "Ajastettu virityksen poisto voi heikentää turvallisuutta. Käytä vain luotetuille rutiineille.",
        "disarmBadge": "Ajastettu virityksen poisto",
        "successActions": "Toiminnot onnistumisen jälkeen",
        "successActionsHelp": "Valinnaiset toiminnot, jotka suoritetaan vasta, kun ajastettu hälytystoiminto onnistuu.",
        "empty": {
          "title": "Hälytysajastuksia ei ole vielä.",
          "description": "Lisää ajastus virittämään hälytys automaattisesti."
        },
        "actions": {
          "armHome": "Viritä kotona",
          "armAway": "Viritä poissa",
          "armNight": "Viritä yöksi",
          "armVacation": "Viritä lomalle",
          "armCustomBypass": "Viritä mukautetulla ohituksella",
          "disarm": "Poista viritys"
        },
        "pinPolicies": {
          "backend": "Käytä hälytyksen asetuksia",
          "always": "Vaadi aina PIN",
          "never": "Ei PIN-koodia, vain jos taustajärjestelmä sallii"
        },
        "validation": {
          "disarmRequiresConfirmation": "Ota ajastetun virityksen poiston vahvistus käyttöön, ennen kuin tallennat virityksen poiston ajastuksen."
        },
        "approved": "Hyväksytty",
        "approvalRequired": "Hyväksyntä vaaditaan",
        "reviewApprove": "Tarkista ja hyväksy",
        "approvalConfirm": "Hyväksytäänkö tämä tarkka ajastus? Myöhemmät muutokset sen toimintoon, ajoitukseen, toistoon tai onnistumistoimintoihin mitätöivät hyväksynnän. Aika seuraa Home Assistantia automaattisesti.",
        "scopedApprovalHelp": "Muutosten tallentaminen mitätöi aiemman hyväksynnän. Ylläpitäjän on tarkistettava ja hyväksyttävä tämä tarkka toiminto, ajoitus, toisto ja onnistumistoiminnon määritys, ennen kuin se voidaan ottaa käyttöön. Ajastuksen aika seuraa Home Assistantia automaattisesti."
      },
      "reactions": {
        "add": "Lisää reaktio",
        "edit": "Muokkaa reaktiota",
        "sensorAlertBadge": "Anturihuomautus: {{name}}",
        "ruleRemoved": "Sääntö poistettu"
      },
      "schedules": {
        "addActionSchedule": "Lisää toimintoajastus",
        "addVacationSchedule": "Lisää lomaajastus"
      },
      "smartArm": {
        "add": "Lisää älyviritysliipaisin",
        "enableFeature": "Ota älyviritysliipaisimet käyttöön",
        "globalStatus": "Älyviritys",
        "enabled": "Käytössä",
        "disabled": "Pois käytöstä",
        "invalid": "Virheellinen",
        "rulesConfigured": "sääntöä määritetty",
        "conditions": "Ehdot",
        "cooldown": "{{seconds}} s jäähtymisaika",
        "oncePerWindow": "Kerran ajastusikkunaa kohden",
        "delay": "odottava viive",
        "lastResult": "Viimeisin tulos",
        "lastOk": "Valmis viritettäväksi",
        "test": "Testi",
        "testWouldRun": "Testi pyytäisi virittämistä",
        "testWouldNotRun": "Testi ei suoriutuisi",
        "sourceUnknown": "Tuntematon lähde",
        "safetyNote": "Älyviritysliipaisimet pyytävät vain virittämistä olemassa olevan hälytysputken kautta. Ne eivät voi poistaa virityksen, ohittaa PIN-sääntöjä tai muuttaa hälytyksen tilaa suoraan.",
        "armOnlyWarning": "Älyviritys voi vain virittää. Käytä Hälytysajastinta kellopohjaiseen virityksen poistoon ja pidä virityksen poisto siellä valinnaisena.",
        "empty": {
          "title": "Ei vielä älyviritysliipaisimia.",
          "description": "Lisää liipaisin, jotta luotettu anturi voi pyytää virittämistä, kun oikeat ehdot täyttyvät."
        },
        "pending": {
          "title": "Älyviritys odottaa",
          "runsAt": "suoritetaan klo",
          "cancel": "Peruuta odottava viritys"
        },
        "dialog": {
          "add": "Lisää älyviritysliipaisin",
          "edit": "Muokkaa älyviritysliipaisinta",
          "subtitle": "Valitse anturi, liipaisin, viritystoiminto, ajastus ja suojaukset. Tämä ominaisuus pyytää vain virittämistä."
        },
        "templates": {
          "title": "Aloituspohjat",
          "leave_house": {
            "title": "Poistu talosta",
            "description": "Käytä viimeistä uloskäyntiä, porttia tai ulko-ovea pyytämään Viritä poissa."
          },
          "bedtime": {
            "title": "Nukkumaanmeno",
            "description": "Käytä käytävän tai makuuhuoneen anturia pyytämään Viritä yöksi illan aikana."
          },
          "manual_sensor": {
            "title": "Mukautettu anturi",
            "description": "Aloita yksinkertaisesta anturipohjaisesta virityspyynnöstä."
          },
          "area_protection": {
            "title": "Alueen suojaus",
            "description": "Käytä alueanturia pyytämään valitun tilan virittämistä odottavan viiveen jälkeen."
          }
        },
        "sections": {
          "source": "Lähde",
          "trigger": "Liipaisin",
          "action": "Virityspyyntö",
          "schedule": "Ajastus",
          "conditions": "Suojaukset"
        },
        "fields": {
          "name": "Liipaisimen nimi",
          "enabledHelp": "Käytöstä poistetut älyviritysliipaisimet pysyvät tallennettuina, mutta eivät pyydä virittämistä.",
          "manualEntity": "Manuaalinen Home Assistant -entiteetin tunnus",
          "durationSeconds": "Kesto sekunteina",
          "windowSeconds": "Sulkeutumisikkuna sekunteina",
          "delaySeconds": "Odottavan viiveen sekunnit",
          "pinPolicy": "PIN-käytäntö",
          "allowCancel": "Salli peruutus odottavan viiveen aikana",
          "allowCancelHelp": "Jos anturi palaa takaisin viiveen aikana, odottava viritys perutaan. Tämä ei koske liipaisimia ”Aktivoituu” ja ”Avautuu”, koska painikkeet ja liiketunnistimet palautuvat itsestään.",
          "from": "Alkaen",
          "to": "Asti",
          "timezone": "Aikavyöhyke",
          "blockTriggered": "Estä, kun hälytys on lauennut",
          "blockTriggeredHelp": "Välttää uuden virityspyynnön aloittamisen aktiivisen hälytyksen aikana.",
          "blockPending": "Estä, kun hälytys odottaa",
          "blockPendingHelp": "Välttää älyvirityspyyntöjen kasaantumisen sisääntulo- tai poistumisviiveen päälle.",
          "blockSos": "Estä SOS / Pakko -tilassa",
          "blockSosHelp": "Hätätapahtumat estävät automaattiset virityspyynnöt.",
          "cooldownSeconds": "Jäähtymisaika sekunteina",
          "disarmBlockSeconds": "Odotus virityksen poiston jälkeen (sekuntia)",
          "disarmBlockHelp": "Anturi ei voi virittää näin pian virityksen poiston jälkeen, joten kotiin tulo ei viritä hälytystä uudelleen. 0 poistaa tämän käytöstä.",
          "oncePerWindow": "Kerran ajastusikkunaa kohden",
          "oncePerWindowHelp": "Estää saman liipaisimen virittämästä toistuvasti yhden ajastetun ikkunan aikana."
        },
        "sources": {
          "choose": "Valitse anturilähde",
          "managed": "Hallinnoidut anturit",
          "rfBridge": "RF Bridge -anturit",
          "binarySensors": "Home Assistantin binary sensor -anturit",
          "sensor": "Hallinnoitu anturi",
          "rf_bridge_sensor": "RF Bridge -anturi",
          "ha_binary_sensor": "Home Assistantin binary sensor",
          "service": "Palvelulähde"
        },
        "sourceHelp": "Käytä luotettuja antureita, jotka edustavat tarkoituksellista läsnäoloa tai poistumista. Älyvirityslähteiden ei pitäisi olla antureita, jotka usein vilkkuvat tai laukeavat vahingossa.",
        "triggers": {
          "becomesActive": "Aktivoituu",
          "becomesInactive": "Muuttuu ei-aktiiviseksi",
          "opens": "Avautuu",
          "closes": "Sulkeutuu",
          "activeFor": "Aktiivinen yhtäjaksoisesti",
          "inactiveFor": "Ei-aktiivinen yhtäjaksoisesti",
          "opensThenCloses": "Avautuu ja sulkeutuu"
        },
        "triggerHelp": "Valitse anturin siirtymä, jonka tulee pyytää virittämistä. Kestoliipaisimet odottavat ennen ehtojen arviointia.",
        "pinPolicies": {
          "useAlarmSettings": "Käytä hälytyksen asetuksia",
          "neverRequirePin": "Ei PIN-koodia, vain jos taustajärjestelmä sallii",
          "requireConfirmation": "Vaadi vahvistus"
        },
        "schedule": {
          "always": "Aina aktiivinen",
          "scheduled": "Ajastettu",
          "disabled": "Pois käytöstä"
        },
        "scheduleHelp": {
          "always": "Tämä liipaisin voi pyytää virittämistä milloin tahansa.",
          "scheduled": "Tämä liipaisin pyytää virittämistä vain valitun aikaikkunan aikana. Yön yli ulottuvat välit tuetaan.",
          "disabled": "Liipaisin on tallennettu, mutta se ei pyydä virittämistä, ennen kuin se otetaan uudelleen käyttöön."
        },
        "validation": {
          "sourceRequired": "Valitse lähdeanturi tai anna Home Assistantin binary sensor -entiteetti."
        },
        "blockReasons": {
          "none": "Ei estävää syytä",
          "disabled": "Pois käytöstä",
          "global_disabled": "Älyviritys pois käytöstä",
          "validation_failed": "Validointi epäonnistui",
          "schedule_disabled": "Ajastus pois käytöstä",
          "outside_schedule": "Ajastuksen ulkopuolella",
          "alarm_state_not_allowed": "Hälytyksen tila ei sallittu",
          "alarm_triggered": "Hälytys on lauennut",
          "alarm_pending": "Hälytys odottaa",
          "sos_active": "SOS / Pakko aktiivinen",
          "pending_exists": "Toinen älyvirityspyyntö odottaa",
          "cooldown_active": "Jäähtymisaika käynnissä",
          "already_ran_this_window": "Suoritettu jo tämän ajastusikkunan aikana",
          "clear_zone_active": "Vaadittu ei havaintoa -vyöhyke on aktiivinen",
          "clear_sensor_active": "Vaadittu ei havaintoa -anturi on aktiivinen",
          "required_entity_inactive": "Vaadittu entiteetti ei ole aktiivinen",
          "required_entity_active": "Entiteetti, jonka tulee olla ei-aktiivinen, on aktiivinen",
          "no_motion_window": "Ei liikettä -ehto ei täyty",
          "presence_home": "Läsnäoloehdon mukaan joku on kotona",
          "presence_away": "Läsnäoloehdon mukaan kaikki ovat poissa",
          "requires_confirmation": "Vahvistus vaaditaan",
          "pending_expired": "Viive päättyi, kun Home Assistant oli pois päältä",
          "confirmation_not_sent": "Yhdeltäkään puhelimelta ei voitu pyytää vahvistusta",
          "dependency_suspended": "Keskeytetty: käytetty anturi poistettiin tai poistettiin käytöstä",
          "no_matching_rule": "Ei vastaavaa sääntöä",
          "source_inactive": "Lähde ei ole aktiivinen",
          "rule_not_found": "Sääntöä ei löytynyt",
          "disarm_not_supported": "Älyviritys ei voi poistaa viritystä",
          "invalid_alarm_action": "Virheellinen viritystoiminto",
          "source_required": "Lähde vaaditaan",
          "invalid_schedule": "Virheellinen ajastus",
          "days_required": "Valitse vähintään yksi päivä",
          "allowed": "Sallittu",
          "feature_disabled": "Älyviritys pois käytöstä",
          "rule_disabled": "Sääntö pois käytöstä",
          "schedule_inactive": "Ajastuksen ulkopuolella",
          "pending_rule_exists": "Toinen älyvirityspyyntö odottaa",
          "already_fired_this_window": "Suoritettu jo tämän ajastusikkunan aikana",
          "zone_not_clear": "Vaadittu ei havaintoa -vyöhyke on aktiivinen",
          "sensor_not_clear": "Vaadittu ei havaintoa -anturi on aktiivinen",
          "entity_condition_failed": "Entiteettiehto ei täyty",
          "motion_recently_detected": "Viimeaikaisen liikkeen ehto ei täyty",
          "manual_disarm_block": "Estetty manuaalisen virityksen poiston jälkeen",
          "unknown_source": "Tuntematon lähde",
          "trigger_not_matched": "Liipaisinehto ei täsmää",
          "waiting_for_close": "Odotetaan sulkemistapahtumaa",
          "location_profile_disabled": "Puhelimen lähtöprofiili pois käytöstä",
          "location_safety_ack_required": "Turvallisuusvahvistus vaaditaan",
          "location_entity_required": "Läsnäoloentiteetti vaaditaan",
          "location_invalid_entity": "Virheellinen läsnäoloentiteetti",
          "location_state_unsafe": "Läsnäolon tila on tuntematon tai ei saatavilla",
          "location_not_home_before_departure": "Entiteetti ei ollut kotona ennen lähtöä",
          "location_not_away": "Entiteetti ei ole poissa kotoa",
          "location_not_everyone_away": "Kaikki valitut eivät ole poissa",
          "location_stale": "Läsnäolopäivitys on liian vanha",
          "location_condition_failed": "Älä viritä -ehto on aktiivinen",
          "location_episode_active": "Lähtötapahtuma odottaa jo",
          "location_episode_completed": "Tämä lähtötapahtuma on jo suoritettu",
          "location_alarm_not_disarmed": "Hälytyksen viritys ei ole poistettu",
          "household_home": "Joku on kotona",
          "household_unavailable": "Kotitalouden läsnäolo ei ole saatavilla",
          "household_unknown": "Kotitalouden jäsenen sijainti on tuntematon",
          "user_absent": "Henkilö on merkitty Poissa-tilaan"
        }
      },
      "locationAware": {
        "title": "Puhelimen lähtöviritys",
        "description": "Voit halutessasi virittää hälytyksen, kun valitut Home Assistant -läsnäoloentiteetit poistuvat Kotoa. Tämä käyttää vain Home Assistantin Koti-vyöhykettä.",
        "globalEnabled": "Ota puhelimen lähtöviritys käyttöön",
        "add": "Lisää puhelimen viritysprofiili",
        "minutes": "min lisäaika",
        "episode": "Tapahtuma",
        "resetEpisode": "Nollaa tapahtuma",
        "testWouldArm": "Testi pyytäisi virittämistä",
        "testWouldNotArm": "Testi ei virittäisi",
        "testArmAccepted": "Testiviritys hyväksytty",
        "testArmFailed": "Testiviritys epäonnistui",
        "safetyNote": "Puhelimen lähtöviritys on valinnainen ja varovainen. Se ei koskaan poista virityksen, tallentaa GPS-sijainteja vain, jos se on otettu käyttöön, ja tarkistaa, että hälytyksen viritys on yhä poistettu, ennen kuin se pyytää virittämistä.",
        "armOnlyWarning": "Tämä ominaisuus voi vain virittää. Se ei koskaan poista hälytyksen viritystä eikä koskaan ohita normaalia hälytysputkea.",
        "policyHelp": "Tietty henkilö seuraa yhtä valittua henkilöä. Mikä tahansa valittu seuraa ensimmäistä valittua entiteettiä, joka poistuu Kotoa. Kaikki valitut odottaa, kunnes kaikki valitut entiteetit ovat poissa.",
        "noPresenceEntities": "Henkilö- tai device_tracker-entiteettejä ei löytynyt. Luo ensin Home Assistant -henkilö tai laiteseuraaja.",
        "safetyAckText": "Tarkista tämä huolellisesti ennen käyttöönottoa. Tuntemattomat tai ei saatavilla olevat sijaintitilat estävät turvallisesti, ja uudelleenkäynnistyksen jälkeen jo poissa olevat puhelimet eivät viritä, ennen kuin ne palaavat Kotiin ja lähtevät uudelleen.",
        "empty": {
          "title": "Puhelimen lähtöprofiileja ei ole vielä.",
          "description": "Lisää profiili pyytämään virittämistä, kun valittu puhelin tai henkilö poistuu Kotoa."
        },
        "dialog": {
          "add": "Lisää puhelimen lähtöviritys",
          "edit": "Muokkaa puhelimen lähtövirittämistä",
          "subtitle": "Käytä Home Assistantin henkilö- tai device_tracker-entiteettejä pyytämään virittämistä lähdön jälkeen. RUBISE ei tallenna sijaintiarvoja."
        },
        "sections": {
          "departure": "Lähtölaukaisin",
          "armRequest": "Virityspyyntö",
          "conditions": "Älä viritä, kun",
          "notificationRouting": "Ilmoitusten reititys"
        },
        "fields": {
          "name": "Profiilin nimi",
          "enabledHelp": "Käytöstä poistetut profiilit pysyvät tallennettuina, mutta eivät pyydä virittämistä.",
          "triggerPolicy": "Laukaisukäytäntö",
          "entities": "Läsnäoloentiteetit",
          "primaryEntity": "Tietty henkilö",
          "graceMinutes": "Lisäajan minuutit",
          "recentUpdateHours": "Viimeaikaisen päivityksen ikkuna tunteina",
          "requireRecentUpdate": "Vaadi viimeaikainen läsnäolopäivitys",
          "requireRecentUpdateHelp": "Estää virittämisen, jos valitut läsnäoloentiteetit eivät ole päivittyneet hiljattain.",
          "requireConfirmedLocation": "Odota vahvistettua sijaintia ennen virittämistä",
          "requireConfirmedLocationHelp": "Kun pois päältä, RUBISE virittää, kun lasku päättyy, vaikka tämä puhelin ei voisi lähettää tuoretta sijaintia. Kotiraportti peruu sen silti.",
          "manualDisarmSuppression": "Estä manuaalisen virityksen poiston jälkeen",
          "manualDisarmSuppressionHelp": "Kun tämä profiili on virittänyt, se ei viritä uudelleen, ennen kuin lähtöentiteetti palaa Kotiin ja lähtee uudelleen.",
          "safetyAcknowledged": "Ymmärrän, että tämä voi virittää hälytyksen, kun valitut puhelimet poistuvat Kotoa.",
          "graceRadiusEnabled": "Näytä diagnostiikan karttamarginaali",
          "graceRadiusDistance": "Kartan näyttömarginaali",
          "graceRadiusUnit": "Yksikkö",
          "graceRadiusHelp": "Vain visuaalinen apu. Home Assistantin tila päättää edelleen, onko Kotona vai Poissa; tämä marginaali ei koskaan valtuuta virittämistä.",
          "behavior": "Lähdön lisäajan jälkeen",
          "targetArmMode": "Kohteena oleva viritystila",
          "quickArmDevice": "Pikaviritys-ilmoituslaite",
          "chooseNotificationDevice": "Valitse ilmoituslaite",
          "quickArmDeviceHelp": "Lähtökehote lähetetään vain tälle määritetylle ilmoituslaitteelle.",
          "quickArmAuthentication": "Pikaviritys-todennus",
          "assignedUser": "Määritetty RUBISE-käyttäjä",
          "chooseUser": "Valitse käyttäjä",
          "assignedUserHelp": "Vaaditaan PIN-koodittomaan Pikaviritykseen, jotta oikeudet voidaan tarkistaa arvaamatta.",
          "blockedResultRoute": "Ilmoita, kun virityspyyntö estetään",
          "primaryNotificationTarget": "Ensisijainen ilmoituskohde",
          "notificationGroups": "Ilmoitusryhmät"
        },
        "policies": {
          "specificPerson": "Tietty henkilö poistuu",
          "anySelected": "Mikä tahansa valittu henkilö poistuu",
          "everyoneSelected": "Kaikki valitut ovat poissa"
        },
        "conditions": {
          "help": "Nämä valinnaiset suojaukset ovat erillään lähtölaukaisimesta. Jos ehtoa ei voida arvioida, profiili ei viritä.",
          "add": "Lisää ehto",
          "entity": "Entiteetin tunnus",
          "operator": "Operaattori",
          "value": "Arvo",
          "operators": {
            "stateEquals": "Tila on yhtä suuri kuin",
            "stateNotEquals": "Tila ei ole yhtä suuri kuin",
            "stateIn": "Tila on jokin seuraavista",
            "numericAbove": "Numeerinen tila yli",
            "numericBelow": "Numeerinen tila alle",
            "isUnknown": "On tuntematon",
            "isUnavailable": "Ei ole saatavilla"
          }
        },
        "validation": {
          "entityRequired": "Valitse vähintään yksi henkilö tai laiteseuraaja.",
          "primaryRequired": "Valitse seurattava henkilö.",
          "safetyAckRequired": "Kuittaa turvahuomautus, ennen kuin otat tämän profiilin käyttöön.",
          "quickArmDeviceRequired": "Valitse ilmoituslaite, jonka tulee vastaanottaa Pikaviritys-kehote.",
          "quickArmUserRequired": "Valitse RUBISE-käyttäjä PIN-koodittomalle Pikavirittämiselle.",
          "quickArmNoPinAckRequired": "Kuittaa PIN-koodittoman Pikaviritys-varoitus ennen tallentamista.",
          "notificationTargetRequired": "Valitse tälle lähtöprofiilille vähintään yksi ilmoituslaite tai ryhmä."
        },
        "setupAndTest": "Määritä ja testaa",
        "setupPrimary": "Määritä puhelimen lähtöviritys",
        "onboardingAction": "Lisää profiili",
        "viewSetupSteps": "Näytä asennusvaiheet",
        "status": {
          "noProfiles": "Pois – ei profiileja",
          "paused": "Keskeytetty",
          "monitoring": "Valvotaan profiileja: {count}"
        },
        "master": {
          "title": "Puhelimen lähtöautomaatio",
          "description": "Kun pois päältä, kaikki puhelimen lähtöprofiilit on keskeytetty. Manuaaliset hälytysohjaimet ja tallennetut profiiliasetukset eivät muutu."
        },
        "readiness": {
          "ready": "Valmis",
          "paused": "Keskeytetty",
          "needs_home_zone": "Vaatii huomiota",
          "needs_presence_entity": "Vaatii huomiota",
          "entity_unavailable": "Vaatii huomiota",
          "presence_stale": "Vaatii huomiota",
          "coordinates_unavailable": "Karttamerkki ei saatavilla",
          "invalid_profile": "Vaatii huomiota",
          "condition_error": "Estetty",
          "blocked": "Estetty",
          "waiting_for_departure": "Odotetaan lähtöä",
          "grace_active": "Lisäaika",
          "already_armed": "Ohitettu",
          "suppressed": "Estetty tilapäisesti",
          "needs_notification_target": "Vaatii ilmoituskohteen"
        },
        "readinessDescriptions": {
          "ready": "Profiilissa on tarvittavat tiedot turvallista lähtötapahtumaa varten.",
          "feature_disabled": "Puhelimen lähtöautomaatio tai Älyviritys on keskeytetty.",
          "location_profile_disabled": "Tämä profiili on tallennettu, mutta pois käytöstä.",
          "needs_home_zone": "Home Assistantin Koti-vyöhykkeen sijainti tai säde ei ole saatavilla.",
          "needs_presence_entity": "Valitse kelvollinen henkilö- tai device_tracker-entiteetti.",
          "entity_unavailable": "Valittu läsnäoloentiteetti on tuntematon tai ei saatavilla.",
          "presence_stale": "Valittu puhelin tai henkilö ei ole antanut tuoretta päivitystä.",
          "coordinates_unavailable": "Tämä seuraaja jakaa vain vyöhyketilan. Lähtövirityksen toiminta voi silti onnistua, mutta merkkiä ei voida näyttää.",
          "invalid_profile": "Profiilissa on puuttuvia tai virheellisiä asetuksia.",
          "condition_error": "Älä viritä -ehtoa ei voitu arvioida.",
          "location_condition_failed": "Älä viritä -ehto on aktiivinen.",
          "already_armed": "Hälytyksen viritys ei ole poistettu, joten automaattista virityspyyntöä ei tehdä.",
          "waiting_for_departure": "Profiili odottaa todellista siirtymää Kotona → Poissa.",
          "already_away_no_episode": "Valittu entiteetti on jo poissa. Palaa Kotiin ja lähde sitten uudelleen aloittaaksesi uuden lähtötapahtuman.",
          "grace_active": "Lähtö havaittiin ja lisäaika on käynnissä.",
          "suppressed": "Manuaalisen virityksen poiston suojaus estää toisen automaattisen virityspyynnön tälle lähdölle.",
          "allowed": "Nykyiset tarkistukset läpäisty.",
          "location_not_away": "Valittu entiteetti ei ole poissa Kotoa.",
          "location_not_everyone_away": "Kaikki valitut eivät ole vielä poissa.",
          "location_stale": "Läsnäolotiedot ovat liian vanhoja.",
          "location_alarm_not_disarmed": "Hälytyksen viritys ei ole poistettu.",
          "paused_alarm_not_disarmed": "Sijainnin päivitys on keskeytetty, koska hälytyksen viritys ei ole poistettu. Tarkistukset jatkuvat, kun hälytyksen viritys poistetaan.",
          "location_grace_radius_unavailable": "Karttamarginaalin esikatselu tarvitsee valitun seuraajan live-koordinaatit.",
          "location_within_grace_radius": "Valittu seuraaja on visuaalisesti Koti-vyöhykkeen ja diagnostiikan karttamarginaalin sisällä.",
          "quick_arm_device_required": "Valitse ilmoituslaite, jonka tulee vastaanottaa Pikaviritys-kehote.",
          "quick_arm_user_required": "Valitse RUBISE-käyttäjä, jonka tämä PIN-kooditon Pikaviritys-profiili valtuuttaa.",
          "quick_arm_no_pin_ack_required": "Vahvista PIN-koodittoman Pikaviritys-varoituksen luku, ennen kuin otat tämän profiilin käyttöön.",
          "quick_arm_prompt_failed": "RUBISE ei voinut lähettää Pikaviritys-kehotetta.",
          "monitor_only": "Tämä profiili kirjaa lähtötuloksen, mutta ei viritä eikä lähetä toimintokehotetta.",
          "stale_departure_episode": "Tämä Pikaviritys-toiminto ei enää vastaa nykyistä lähtötapahtumaa.",
          "notification_target_required": "Valitse vähintään yksi ilmoituslaite tai ryhmä, ennen kuin otat tämän profiilin käyttöön.",
          "notification_target_unavailable": "Määritetyllä lähtöilmoituksen kohteella ei ole käytössä olevia laitteita.",
          "diagnostic_map_margin_only": "Näyttömarginaali on vain visuaalinen. Home Assistantin Kotona/Poissa-tila on edelleen ensisijainen.",
          "stale_home_verification_disabled": "Vanhentuneen Koti-tilan varmennus on pois käytöstä tässä profiilissa.",
          "fresh_home": "Valittu puhelin tai henkilö on Kotona ja sen päivitys on yhä tuore.",
          "stale_home": "Valittu puhelin tai henkilö on yhä Kotona, mutta ei ole päivittynyt hiljattain.",
          "no_companion_refresh_target": "Tälle profiilille ei ole määritetty yhteensopivaa Companion-sovelluksen ilmoituslaitetta.",
          "multiple_companion_refresh_targets": "Löytyi useampi kuin yksi yhteensopiva Companion-sovelluksen kohde. Valitse yksi ilmoituskohde.",
          "stale_home_no_refresh_target": "Koti-päivitys on vanhentunut, mutta RUBISElla ei ole yhteensopivaa Companion-sovelluksen laitetta, jolta pyytää tuore päivitys.",
          "location_refresh_pending": "Sijainnin päivityspyyntö odottaa jo vastausta.",
          "location_refresh_cooldown": "Sijainnin päivitystä pyydettiin hiljattain. RUBISE odottaa, ennen kuin kysyy uudelleen.",
          "location_refresh_no_timely_response": "Home Assistant hyväksyi päivityskomennon, mutta seuraajan päivitystä ei havaittu ajoissa vastausikkunan aikana.",
          "location_refresh_command_received_no_tracker_yet": "Puhelin näyttää vastaanottaneen päivityskomennon, mutta Home Assistant ei ole vielä saanut tuoretta seuraajan päivitystä.",
          "location_refresh_phone_ack_no_tracker_update": "Puhelin näyttää vastaanottaneen päivityskomennon, mutta Home Assistant ei saanut tuoretta seuraajan päivitystä ennen myöhäisen vastausikkunan päättymistä.",
          "location_refresh_no_phone_ack": "RUBISE ei voinut vahvistaa, että puhelin vastaanotti sijainnin päivityskomennon, eikä tuoretta seuraajan päivitystä havaittu.",
          "location_refresh_no_response": "Tuoretta Home Assistantin sijaintipäivitystä ei havaittu ennen myöhäisen vastausikkunan päättymistä.",
          "location_refresh_no_response_final": "Seuraajan päivitystä ei havaittu ennen myöhäisen vastausikkunan päättymistä.",
          "location_refresh_request_failed": "Home Assistant hylkäsi Companionin sijainnin päivityspyynnön.",
          "tracker_updated_after_refresh": "Home Assistant päivitti tämän seuraajan päivityspyynnön jälkeen.",
          "tracker_updated_still_home": "Seuraaja päivittyi päivityspyynnön jälkeen ja on yhä Kotona.",
          "tracker_updated_away": "Seuraaja päivittyi päivityspyynnön jälkeen ja on Poissa. Virittämiseen vaaditaan edelleen tavallinen tilamuutos Kotona → Poissa.",
          "tracker_updated_unavailable": "Seuraaja päivittyi päivityspyynnön jälkeen, mutta on tuntematon tai ei saatavilla.",
          "home_update_not_stale": "Valittu Koti-päivitys ei ole tarpeeksi vanha vanhentuneen Koti-tilan varmennuksen pyytämiseen.",
          "not_home": "Valittu puhelin tai henkilö ei ole tällä hetkellä Kotona.",
          "companion_location_refresh_unavailable": "Companionin sijainnin päivityssovitin ei ole saatavilla.",
          "last_update_trigger_push_notification": "Companion-sovellus ilmoitti push-ilmoituksen sijaintipäivityksen laukaisimesta.",
          "last_update_trigger_observed": "Companion-sovelluksen viimeisimmän päivityksen laukaisimen anturi muuttui päivityspyynnön jälkeen.",
          "user_absent": "Keskeytetty, kun tämä henkilö on merkitty Poissa-tilaan. Jatkuu itsestään, kun poissaolo päättyy."
        },
        "map": {
          "title": "Koti-vyöhykkeen esikatselu",
          "currentHomeZone": "Nykyinen Koti-vyöhyke",
          "radius": "Säde: {radius} m",
          "homeZoneNeedsAttention": "Koti-vyöhyke vaatii huomiota. RUBISE ei voi käyttää puhelimen lähtövirityksestä turvallisesti, ennen kuin Home Assistantilla on kelvollinen Koti-sijainti ja säde.",
          "liveLocationNote": "Live-sijainnit näytetään vain tässä asennuksen esikatselussa, eikä RUBISE tallenna niitä.",
          "coordinatesUnavailable": "Koordinaatit eivät ole saatavilla. Tämä seuraaja antaa tällä hetkellä vain vyöhyketilan.",
          "coordinatesUnavailableShort": "Karttamerkki ei saatavilla: tämä seuraaja antaa vain vyöhyketilan.",
          "lastUpdated": "Viimeksi päivitetty",
          "updatedSeconds": "Päivitetty {seconds} s sitten",
          "accuracy": "Tarkkuus +/- {meters} m",
          "diagnosticOnly": "Kartta on vain diagnostiikkaa; Home Assistant -entiteetin tila on edelleen ensisijainen automaatiossa.",
          "markerAvailable": "Karttaesikatselu saatavilla",
          "noSelectedTrackers": "Valittuja seuraajia ei ole vielä."
        },
        "test": {
          "safeReadiness": "Suorita turvallinen valmiustesti",
          "simulateDeparture": "Simuloi lähtö",
          "noAlarmActionPerformed": "Hälytystoimintoa ei suoritettu.",
          "wouldRequest": "Testi pyytäisi virittämistä",
          "wouldNotRequest": "Testi ei virittäisi",
          "simulationComplete": "Simulointi valmis",
          "simulationWouldArm": "RUBISE pyytäisi: {action}"
        },
        "setup": {
          "title": "Määritä puhelimen lähtöviritys",
          "subtitle": "RUBISE käyttää Home Assistantin Koti-vyöhykettä ja läsnäoloentiteettejä. Se ei käytä ulkoista karttapalvelua eikä koskaan poista virityksen automaattisesti.",
          "homeBoundary": "1. Kotisi raja",
          "homeBoundaryIntro": "RUBISE ei luo omaa karttarajaa. Se käyttää Home Assistantin Koti-vyöhykkeen keskipistettä ja sädettä ja seuraa sitten määritettyä henkilöä tai puhelinta muutoksen Kotona → Poissa varalta.",
          "openZoneSettings": "Avaa Home Assistantin vyöhykeasetukset",
          "zoneSteps": {
            "openSettings": "Avaa Home Assistantin asetukset.",
            "openZones": "Avaa Alueet, nimiöt ja vyöhykkeet.",
            "selectHome": "Valitse Koti-vyöhyke.",
            "adjust": "Muokkaa tarvittaessa kartan sijaintia, GPS-koordinaatteja tai sädettä.",
            "save": "Tallenna, palaa sitten RUBISEen ja päivitä tämä tarkistuslista."
          },
          "phoneTracking": "2. Määritä puhelimen sijainnin seuranta",
          "phoneTrackingIntro": "Luotettavaa lähdön havaitsemista varten Home Assistantin on saatava taustasijaintipäivityksiä puhelimelta.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Asenna Home Assistant Companion -sovellus ja kirjaudu sisään.",
          "iphoneAlways": "Salli iOS:n asetuksissa sijainnin käyttö: Aina.",
          "iphonePrecise": "Pidä Tarkka sijainti käytössä.",
          "androidTitle": "Android",
          "androidInstall": "Asenna Home Assistant Companion -sovellus ja kirjaudu sisään.",
          "androidAlways": "Salli sijainti koko ajan ja pidä sijaintipalvelut käytössä.",
          "androidBackground": "Ota Companion-sovelluksessa käyttöön Taustasijainti ja Vyöhykepohjainen seuranta.",
          "confirmTracker": "Varmista, että puhelin näkyy Home Assistantissa.",
          "mapPrivacy": "Lähtövirityksessä voidaan käyttää Kotona/Poissa-vyöhyketilaa. Tarkkoja koordinaatteja tarvitaan vain asennuksen live-karttamerkkiin.",
          "personSetup": "3. Luo tai tarkista Home Assistant -henkilö",
          "personIntro": "Home Assistant -henkilö on suositeltava, kun yhdellä kotitalouden jäsenellä on useampi kuin yksi seuraaja. Suoraa puhelimen lähtötoimintaa varten voit myös valita tietyn device_trackerin.",
          "openPeopleSettings": "Avaa Home Assistantin henkilöasetukset",
          "personCaution": "Huomio: jos henkilö sisältää paikallaan pysyvän seuraajan, kuten Wi-Fi- tai reitittimen läsnäolon, Home Assistant voi pitää tämän henkilön Kotona pidempään kuin puhelimen GPS-seuraaja.",
          "createProfile": "4. Valitse, milloin RUBISEn tulee pyytää virittämistä",
          "createProfileIntro": "Valitse kotitaloutesi rutiiniin sopiva laukaisutapa.",
          "specificExample": "Valittu henkilö poistuu Kotoa, lisäaika päättyy ja sitten RUBISE pyytää Viritä poissa. Muut kotitalouden jäsenet eivät estä tätä, ellei heitä lisätä Älä viritä -ehdoiksi.",
          "anyExample": "Ensimmäinen valittu henkilö tai puhelin, joka poistuu Kotoa, voi käynnistää profiilin.",
          "everyoneExample": "RUBISE odottaa, kunnes kaikki valitut ovat poissa, ennen kuin lisäaika alkaa.",
          "anyWarning": "Mikä tahansa valittu henkilö voi virittää, vaikka joku muu olisi yhä kotona. Käytä varoen.",
          "safetyBehavior": "5. Mitä tapahtuu, kun puhelin lähtee",
          "lifecycle": "Puhelin on Kotona → puhelin poistuu Home Assistantin Koti-vyöhykkeeltä → lisäaika alkaa → RUBISE tarkistaa turvaehdot → RUBISE pyytää normaalia virittämistä kerran.",
          "graceExplanation": "Lisäaika: odottaa ennen virittämistä, jotta lyhyt käynti vyöhykkeen ulkopuolella tai nopea paluu Kotiin ei viritä hälytystä. Valinnainen vanhentuneen Koti-tilan varmennus voi pyytää yhteensopivalta Companion-sovelluksen puhelimelta yhden tuoreen päivityksen, mutta vain todellinen tilamuutos Kotona → Poissa voi käynnistää virittämisen.",
          "alreadyArmedProtection": "Jo viritetty suojaus: RUBISE pyytää automaattista virittämistä vain, kun hälytyksen viritys on poistettu.",
          "manualDisarmProtection": "Manuaalisen virityksen poiston suojaus: automaattisen lähtövirityksen jälkeen manuaalinen virityksen poisto estää uuden yrityksen, kunnes henkilö palaa Kotiin ja lähtee uudelleen.",
          "safeTest": "6. Testaa ennen todellisen virityksen käyttöönottoa",
          "realWorldTest": "Hallittu todellinen testi",
          "realSteps": {
            "enableAfterSafe": "Ota ominaisuus käyttöön vasta, kun turvalliset testit on läpäisty.",
            "shortGrace": "Aseta lyhyt tilapäinen lisäaika, esimerkiksi 1 minuutti.",
            "disarmed": "Varmista, että hälytyksen viritys on poistettu ja voit poistaa virityksen normaalisti.",
            "leave": "Poistu Koti-vyöhykkeeltä valitulla puhelimella.",
            "confirm": "Odota Koti-vyöhykkeen ulkopuolella, kunnes lisäaika päättyy, ja varmista, että RUBISE pyytää valittua viritystilaa.",
            "disarm": "Palaa tai käytä valtuutettua manuaalista tunnistetta poistaaksesi virityksen.",
            "noSecondArm": "Varmista, ettei toista automaattista virityspyyntöä tule, kun puhelin pysyy poissa."
          },
          "realCaution": "Älä suorita todellista lähtötestiä, jos joku voi yllättyä hälytyksen virittymisestä.",
          "troubleshooting": "7. Yleisiä ongelmia",
          "reliabilityRefresh": "Valinnainen vanhentuneen Koti-tilan varmennus voi pyytää yhteensopivalta Companion-sovelluksen puhelimelta yhden tuoreen päivityksen, kun se näyttää jumittuneen tilaan Kotona. Päivitysvastaus ei koskaan itse viritä hälytystä.",
          "androidPrecise": "Pidä tarkka sijainti käytössä.",
          "androidSingleAccurate": "Ota Single Accurate Location -anturi käyttöön ja vältä liian tiukkaa tarkkuusvaatimusta.",
          "androidNotifications": "Salli ilmoitukset, jotta hiljainen sijainnin päivityskomento tavoittaa sovelluksen.",
          "androidBattery": "Poista akun optimointi käytöstä Home Assistant -sovellukselta tai aseta se rajoittamattomaksi.",
          "androidBackgroundData": "Salli Home Assistant -sovellukselle mobiilidatan käyttö taustalla.",
          "androidChecklist": "Android-tarkistuslista",
          "iosChecklist": "iPhone / iPad -tarkistuslista",
          "iosBackgroundRefresh": "Pidä Taustapäivitys käytössä, kun se on saatavilla.",
          "iosNotifications": "Salli ilmoitukset Home Assistant -sovellukselta.",
          "remoteAccess": "Varmista, että etäyhteys Home Assistantiin toimii Wi-Fin ulkopuolella.",
          "remoteAccessWarning": "Jos päivitykset toimivat Wi-Fi-verkossa mutta eivät Wi-Fin ulkopuolella, tarkista Companion-sovelluksen ulkoinen URL, Home Assistant Cloud tai etäkäyttö, mobiilidatan oikeus ja TLS/SSL-yhteys.",
          "refreshTroubleshooting": "Miksi päivitys ei ehkä toimi",
          "refreshTroubleshootingIntro": "RUBISE voi pyytää Companion-sovellusta pyytämään sijaintipäivitystä. Puhelin, käyttöjärjestelmä, verkko ja sovelluksen oikeudet voivat silti kieltäytyä, viivyttää tai ohittaa päivityksen. RUBISE toimii vasta, kun Home Assistant saa tuoreen seuraajan tilan.",
          "refreshTarget": "Päivityskomennon kohde",
          "refreshTargetUnavailable": "Tälle profiilille ei ole tällä hetkellä selvitetty yhteensopivaa Companion-sovelluksen notify-kohdetta.",
          "refreshWatchedEntities": "Seurattu seuraajan vastaus",
          "refreshWatchedUnavailable": "Päivitykseen kykenevää seuraajaa ei ole vielä selvitetty.",
          "directServiceIntro": "Voit varmistaa, vastaako Home Assistant Companion itse, suorittamalla tämän Home Assistantin Kehittäjätyökalut -> Palvelut -osiossa:",
          "directServiceAfter": "Suorittamisen jälkeen tarkista, päivittyykö laiteseuraaja, vaihtuuko Companionin viimeisimmän päivityksen laukaisin arvoon Push Notification ja tavoittaako puhelin Home Assistantin Wi-Fin ulkopuolella.",
          "directServiceNeedsProfile": "Luo tai valitse profiili luodaksesi tarkan Home Assistant -palvelukutsun sen mobiilikohteelle."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Puhelin ei koskaan poistu Kotoa",
            "body": "Tarkista taustasijainnin oikeus, Companion-sovelluksen sijainnin seuranta, Androidin Vyöhykepohjainen seuranta, iPhonen Aina ja Tarkka sijainti, valittu entiteetti ja se, saako Home Assistant päivityksiä, kun puhelin on poissa."
          },
          "markerMissing": {
            "title": "Puhelimen merkki ei näy kartalla",
            "body": "Seuraaja voi lähettää vain vyöhykkeiden nimiä tarkkojen koordinaattien sijaan. Lähtövirityksessä voidaan silti käyttää Kotona/Poissa-tilaa."
          },
          "personStaysHome": {
            "title": "Henkilö pysyy Kotona, kun puhelin lähtee",
            "body": "Henkilö voi käyttää paikallaan pysyvää seuraajaa, kuten Wi-Fi-, Bluetooth- tai reitittimen läsnäoloa. Valitse puhelimen device_tracker suoraan puhelinkohtaista lähtötoimintaa varten."
          },
          "needsAttention": {
            "title": "Profiili näyttää: Vaatii huomiota",
            "body": "Avaa profiilin tilan tiedot. RUBISEn pitäisi näyttää tarkka ongelma, kuten puuttuva entiteetti, ei saatavilla oleva entiteetti, vanhentunut päivitys, puuttuva Koti-vyöhyke, virheellinen ehto tai kelpaamaton hälytyksen tila."
          },
          "didNotArm": {
            "title": "Se ei virittänyt",
            "body": "Tarkista, että todellinen siirtymä Kotona → Poissa tapahtui RUBISEn käynnistymisen jälkeen, lisäaika päättyi, hälytyksen viritys oli poistettu, mikään Älä viritä -ehto ei täsmännyt, sijaintitiedot olivat tuoreita ja valittu tila läpäisi tavalliset viritystarkistukset."
          }
        },
        "liveMap": {
          "action": "Live-sijaintitesti",
          "actionShort": "Live-testi",
          "openForProfile": "Avaa tämän profiilin live-sijaintitesti",
          "title": "Live Koti-vyöhyketesti",
          "description": "Varmista Home Assistantin Koti-vyöhyke ja Puhelimen lähtövirityksen käyttämät laitteiden live-sijainnit.",
          "safetyNote": "Tämä on vain live-diagnostiikkanäkymä. Se ei koskaan muuta hälytyksen tilaa, eikä RUBISE tallenna sijaintihistoriaa.",
          "trackedOnly": "Vain seuratut laitteet",
          "allLocationDevices": "Kaikki sijaintia tukevat HA-laitteet",
          "deviceScope": "Sijaintilaitteiden laajuus",
          "homeZone": "Koti-vyöhyke",
          "devices": "Laitteet ja seurannan tila",
          "available": "Saatavilla",
          "unavailable": "Ei saatavilla",
          "needsAttention": "Vaatii huomiota",
          "radius": "Säde",
          "sourceHomeAssistant": "Lähde: Home Assistant",
          "centerConfigured": "Keskipiste määritetty",
          "coordinatesHidden": "Koordinaatit on piilotettu RUBISEn diagnostiikassa.",
          "homeZoneNeedsAttention": "Home Assistant ei ole antanut käyttökelpoista Koti-vyöhykkeen sijaintia ja sädettä.",
          "liveDiagnosticOnly": "Vain live-diagnostiikka",
          "diagnosticOnly": "Vain visuaalinen diagnostiikka. Home Assistant -entiteetin tila on edelleen ensisijainen lähtövirityksessä.",
          "coordinatesAvailable": "Koordinaatit saatavilla",
          "coordinatesUnavailable": "Koordinaatit eivät ole saatavilla",
          "mapPreviewLimited": "Karttaesikatselu rajoitettu",
          "nativeRendererUnavailable": "Natiivi karttapiirturi ei ole saatavilla",
          "fallbackDiagram": "Koti-vyöhykkeen sijaintikaavio",
          "retryRenderer": "Yritä karttapiirturia uudelleen",
          "copySafeDiagnostics": "Kopioi turvalliset diagnostiikkatiedot",
          "copied": "Kopioitu",
          "refreshState": "Päivitä live-tila",
          "profileSelector": "Testattava profiili",
          "allProfiles": "Kaikki profiilit",
          "trackedByRubise": "RUBISEn seuraama",
          "trackedByProfile": "Profiilin {profile} seuraama",
          "diagnosticsOnly": "Vain diagnostiikka",
          "lastUpdated": "Viimeksi päivitetty",
          "updatedSeconds": "Päivitetty {seconds} s sitten",
          "updatedMinutes": "Päivitetty {minutes} min sitten",
          "updatedHours": "Päivitetty {hours} t sitten",
          "updatedDays": "Päivitetty {days} pv sitten",
          "unknownAge": "Viimeisin päivitys tuntematon",
          "accuracy": "Tarkkuus +/- {meters} m",
          "notStored": "Live-sijainnit näytetään vain tässä asennuksen esikatselussa, eikä RUBISE tallenna niitä.",
          "noProfiles": "Käytössä olevia puhelimen lähtöprofiileja ei ole vielä määritetty.",
          "noEntities": "Tälle valinnalle ei näy sijaintia tukevia entiteettejä.",
          "noMarkerExplanation": "Lähtövirityksessä voidaan silti käyttää Kotona/Poissa-tilaa, mutta live-merkkiä ei ole saatavilla.",
          "visualOnly": "Diagnostiikkakaavio",
          "insideVisual": "Visuaalisesti Koti-vyöhykkeen sisällä",
          "outsideVisual": "Visuaalisesti Koti-vyöhykkeen ulkopuolella",
          "mapUnavailable": "Karttaesikatselu ei ole saatavilla. Puhelimen lähtövirityksen toimintaan se ei vaikuta.",
          "diagnosticListAvailable": "Live-diagnostiikkaluettelo on yhä saatavilla, eikä mitään hälytystoimintoa suoriteta.",
          "readinessResult": "Valmiuden tulos",
          "simulationResult": "Lähdön simulointi",
          "unnamedProfile": "Nimeämätön profiili",
          "stale": "Vanhentunut",
          "states": {
            "home": "Kotona",
            "not_home": "Poissa",
            "away": "Poissa",
            "unknown": "Tuntematon",
            "unavailable": "Ei saatavilla",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historiallinen tilannekuva",
          "historicalDiagnosticSnapshot": "Historiallinen diagnostiikan tilannekuva. Home Assistantin live-tila on edelleen ensisijainen.",
          "takeoverPending": "Tämä laite varmensi uudelleenyhdistämisen toiselta Home Assistant -käyttäjältä {{time}}. Valtuutta ei siirretty. Tarkista tili ja mitätöi tämä rekisteröinti, jos muutos ei ole odotettu.",
          "orphanedTransport": "Korvattua Home Assistantin mobiilisovelluksen siirtoyhteyttä ei voitu poistaa automaattisesti. Sillä ei ole RUBISE-valtuuksia; poista vanha Home Assistant -laitemerkintä huollon aikana.",
          "denyRoleRequest": "Hylkää roolipyyntö",
          "roleRequestPending": "Pyydetty rooli: {{role}}. Hälytysohjaimet on keskeytetty, kunnes tämä pyyntö ratkaistaan laitteen asennuksessa.",
          "denyRoleConfirm": "Hylätäänkö pyyntö roolista {{role}}? Nykyinen hyväksytty rooli ja laitteen rekisteröinti säilytetään."
        },
        "graceRadiusSummary": "+ {distance} {unit} karttamarginaali",
        "units": {
          "meters": "Metriä",
          "feet": "Jalkaa",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Viritä automaattisesti",
          "quickArmPrompt": "Lähetä pikaviritysilmoitus",
          "monitorOnly": "Vain seuranta",
          "help": "Valitse, mitä tapahtuu, kun lähdön lisäaika on päättynyt ja kaikki turvatarkistukset on läpäisty."
        },
        "noNotificationDestination": "Ilmoituslaitteita ei ole vielä määritetty.",
        "quickArm": {
          "title": "Pikaviritys-ilmoitus",
          "description": "Lähetä lähtevälle henkilölle ilmoituspainike automaattisen virittämisen sijaan.",
          "requirePin": "Vaadi PIN",
          "noPin": "Älä vaadi PIN-koodia",
          "noPinWarning": "PIN-kooditon Pikaviritys antaa tämän laitteen pyytää valittua viritystilaa antamatta PIN-koodia. Käytä vain luotetulla henkilökohtaisella laitteella.",
          "noPinAck": "Ymmärrän, että tämä luotettu laite voi pyytää tätä viritystilaa ilman PIN-koodia nykyisen lähtötapahtuman aikana."
        },
        "confirmation": {
          "title": "Viritysvahvistus",
          "description": "Valitse, kuka saa tuloksen, kun lähtövirityksen pyyntö onnistuu tai estetään.",
          "phoneArmingDevices": "Kaikki puhelimet, joilla on puhelinviritys",
          "initiatorOnly": "Vain lähtö- tai käynnistävä laite",
          "initiatorPlusSelected": "Lähtö- tai käynnistävä laite sekä valitut vastaanottajat",
          "selectedRecipients": "Vain valitut vastaanottajat",
          "allEnabledDevices": "Kaikki käytössä olevat ilmoituslaitteet"
        },
        "blockedRoute": {
          "off": "Pois",
          "initiatorOnly": "Vain lähtö- tai käynnistävä laite",
          "fallback": "Valitut varavastaanottajat"
        },
        "notificationRouting": {
          "title": "Ilmoitusten reititys",
          "description": "Valitse, minne RUBISE lähettää tämän profiilin Pikaviritys-kehotteet ja lähtövirityksen tulokset.",
          "required": "Tämä profiili tarvitsee ilmoituskohteen, ennen kuin se voidaan ottaa käyttöön.",
          "help": "Automaattiset Viritä- ja Pikaviritys-profiilit ilmoittavat aina vaikutuksen alaiselle lähtölaitteelle tai valitulle reitille. Vain seurantaprofiilit voivat pysyä hiljaa.",
          "enabledDevices": "käytössä olevaa laitetta"
        },
        "reliability": {
          "title": "Sijainnin luotettavuus",
          "description": "Valinnaiset tarkistukset puhelimille, jotka näyttävät jumittuneen tilaan Kotona, koska Home Assistant ei ole saanut tuoretta päivitystä. Nämä tarkistukset eivät koskaan itse viritä.",
          "summary": "vanhentuneen tilan tarkistus {minutes} min",
          "staleHomeVerification": "Varmenna vanhentuneet Koti-päivitykset",
          "staleHomeHelp": "Kun valittu puhelin on yhä Kotona mutta ei ole päivittynyt hiljattain, RUBISE voi pyytää yhtä yhteensopivaa Companion-sovelluksen laitetta antamaan tuoreen sijaintipäivityksen.",
          "maxHomeAgeMinutes": "Koti-päivityksen enimmäisikä (minuuttia)",
          "minRefreshIntervalMinutes": "Päivityksen vähimmäisväli (minuuttia)",
          "responseWindowSeconds": "Vastausikkuna (sekuntia)",
          "lateWindowMinutes": "Myöhäinen vastausikkuna (minuuttia)",
          "wifiHint": "Käytä Wi-Fi-yhteyden katkeamista päivitysvihjeenä",
          "wifiHintHelp": "Vain valinnainen vihje. Wi-Fi-tilan muutos voi pyytää tuoreen puhelinpäivityksen, mutta se ei koskaan lasketa lähdöksi.",
          "wifiStatusEntity": "Wi-Fi-tilan entiteetti",
          "wifiHintNotice": "Käytä binary sensoria tai apuria, joka kuvaa Wi-Fi-yhteyden tilaa. Tämä ei ole koskaan virityksen laukaisin.",
          "notifyOnStale": "Ilmoita, kun Koti-päivitys vanhenee",
          "notifyOnRefreshFailure": "Ilmoita, kun päivityspyyntö epäonnistuu",
          "notifyOnRecovery": "Ilmoita, kun vanhentunut seuraaja palautuu",
          "requestLocationUpdate": "Pyydä puhelimen sijaintipäivitystä",
          "testAction": "Testaa luotettavuus",
          "testResult": "Luotettavuustesti",
          "refreshResult": "Sijainnin päivityspyyntö",
          "refreshRequested": "Companionin sijaintipäivitystä pyydetty. Odotetaan enintään {seconds} s ajoissa saapuvaa seuraajan päivitystä; myöhäiset vastaukset yhdistetään silti jälkeenpäin.",
          "diagnosticOnly": "Päivitystulos on vain diagnostiikkaa. Virittäminen vaatii edelleen tavallisen tilamuutoksen Kotona → Poissa.",
          "fullTestAction": "Suorita täysi Companionin sijainnin päivitystesti",
          "fullTestRunning": "Suoritetaan täyttä päivitystestiä. Tämä voi odottaa enintään {seconds} s ajoissa saapuvaa seuraajan vastausta.",
          "target": "Kohde: {target}",
          "commandLabel": "Komento: {command}",
          "stagePreflight": "Esitarkistus",
          "stageNotify": "Notify-palvelukutsu",
          "stageReceipt": "Companionin kuittaus",
          "stageUpdateTrigger": "Viimeisimmän päivityksen laukaisin",
          "stageTracker": "Seuraajan päivitys",
          "stageResult": "Tulos",
          "stagePassed": "Läpäisty",
          "notifyAccepted": "Home Assistant hyväksyi palvelun {service} kautta.",
          "receiptRequested": "Kuittausta pyydetty. Ilmoitushistoria näyttää, vastasiko Companionin kuittaustapahtuma tätä komentoa.",
          "receiptNotRequested": "Kuittausta ei pyydetty tälle kohteelle.",
          "triggerEntitiesWatched": "Seurataan {count} mahdollista viimeisimmän päivityksen laukaisimen anturia.",
          "triggerUnavailable": "Mikään Companionin viimeisimmän päivityksen laukaisimen anturi ei ole turvallisesti yhdistetty tähän profiiliin.",
          "trackerTimely": "Seuraaja päivittyi ajoissa {seconds} s kuluttua.",
          "trackerLate": "Seuraaja päivittyi myöhässä {seconds} s kuluttua.",
          "noTimelyResponse": "Seuraajan päivitystä ei havaittu {seconds} s sisällä. Myöhäisiä vastauksia seurataan edelleen.",
          "noResponse": "Seuraajan päivitystä ei havaittu ennen kuin {minutes} minuutin myöhäinen vastausikkuna päättyi.",
          "waitingForTracker": "Odotetaan enintään {seconds} s ajoissa saapuvaa seuraajan päivitystä.",
          "watchedTrackers": "Seuratut seuraajan vastausentiteetit: {entities}"
        },
        "history": {
          "title": "Puhelimen lähdön toimintahistoria",
          "description": "Viimeaikaiset Puhelimen lähtövirityksen päätökset, seuraajapäivitykset, päivityspyynnöt, lisäajat ja viritystulokset. Tämä loki on vain diagnostiikkaa, eikä se koskaan ohjaa virittämistä.",
          "unavailable": "Puhelimen lähdön toimintahistoria ei ole tilapäisesti saatavilla.",
          "capacityWarning": "Vanhemmat puhelimen lähdön toimintatietueet siivottiin, koska turvaraja saavutettiin.",
          "retention": "Säilytys",
          "retentionHelp": "Tietueet siivotaan automaattisesti valitun säilytysajan jälkeen.",
          "days": "{count} pv",
          "coordinatePolicy": "Koordinaattitilannekuvat",
          "coordinatePolicyHelp": "Oletus on ei mitään. Likimääräiset ja tarkat tilannekuvat ovat valinnaista vianmääritysdataa, eikä niitä koskaan näytetä massahistoriassa, ilmoituksissa tai lokeissa.",
          "detailedUpdates": "Tallenna yksityiskohtaiset seuraajapäivitykset",
          "detailedUpdatesHelp": "Kun käytössä, merkitykselliset seuraajapäivitysten havainnot säilytetään yhteenvetotoiminnan lisäksi.",
          "coordinateScope": "Koordinaattien tallennuksen laajuus",
          "profileSection": "Toimintahistoria",
          "profileSectionHelp": "Valitse, tallentaako tämä profiili ylimääräisiä seuraajapäivityksiä tai ohittaako se yleisen koordinaattitilannekuvien käytännön.",
          "profileDetailedUpdates": "Tallenna tämän profiilin yksityiskohtaiset päivitykset",
          "profileDetailedUpdatesHelp": "Käytä tätä, kun diagnosoit yhtä puhelinta tai henkilöä ottamatta yksityiskohtaista tallennusta käyttöön jokaiselle profiilille.",
          "profileCoordinatePolicy": "Profiilin koordinaattitilannekuvien käytäntö",
          "profileCoordinatePolicyHelp": "Yleinen käyttää järjestelmänlaajuista Puhelimen lähdön toimintahistoria -asetusta.",
          "clearConfirm": "Tyhjennetäänkö Puhelimen lähdön toimintahistoria? Hälytyshistoria, ilmoitushistoria ja profiiliasetukset eivät muutu.",
          "retry": "Yritä uudelleen",
          "downloadSnapshot": "Lataa historian tilannekuva",
          "downloadSnapshotFailed": "Puhelimen lähdön toimintahistorian tilannekuvaa ei voitu ladata.",
          "downloadSnapshotPrivacy": "Tämä diagnostiikan tilannekuva sisältää vain turvallisen massahistorianäkymän. Tarkkoja koordinaatteja, PIN-koodeja, tageja, tunnisteita, ilmoitustunnuksia ja raakoja seuraajan payloadeja ei sisällytetä.",
          "clear": "Tyhjennä toimintahistoria",
          "loadMore": "Lataa lisää",
          "noRecords": "Yksikään puhelimen lähdön toimintatietue ei vastaa tätä näkymää.",
          "unknownProfile": "Tuntematon profiili",
          "noReason": "Lisäsyytä ei kirjattu.",
          "coordinatesStored": "Koordinaattitilannekuva tallennettu",
          "coordinatesHidden": "Ei koordinaattitilannekuvaa",
          "coordinatesHiddenHelp": "Koordinaatit on poistettu käytöstä tälle tietueelle, ne eivät ole saatavilla Home Assistantista tai käytäntö piilottaa ne.",
          "coordinateSnapshotVisible": "Koordinaattitilannekuva näkyy vain tässä tietonäkymässä, koska se otettiin nimenomaisesti käyttöön.",
          "ranges": {
            "1": "Viimeiset 24 tuntia",
            "7": "Viimeiset 7 päivää",
            "30": "Viimeiset 30 päivää",
            "90": "Viimeiset 90 päivää"
          },
          "filters": {
            "timeRange": "Aikaväli",
            "profile": "Profiili",
            "entity": "Henkilö tai seuraaja",
            "category": "Luokka",
            "outcome": "Lopputulos",
            "detailLevel": "Tarkkuus",
            "coordinates": "Koordinaatit",
            "allProfiles": "Kaikki profiilit",
            "allEntities": "Kaikki henkilöt ja seuraajat",
            "allCategories": "Kaikki luokat",
            "allOutcomes": "Kaikki lopputulokset",
            "allDetails": "Yhteenveto ja yksityiskohtaiset",
            "allCoordinates": "Kaikki koordinaattitilat",
            "withCoordinates": "Koordinaattitilannekuvalla",
            "withoutCoordinates": "Ilman koordinaattitilannekuvaa",
            "clear": "Tyhjennä suodattimet"
          },
          "summary": {
            "total": "{count} yhteensä",
            "success": "{count} onnistui",
            "failure": "{count} epäonnistui",
            "blocked": "{count} estetty",
            "cancelled": "{count} peruttu",
            "with_coordinates": "{count} koordinaateilla"
          },
          "categories": {
            "tracker": "Seuraaja",
            "refresh": "Sijainnin päivitys",
            "episode": "Lähtötapahtuma",
            "grace": "Lisäaika",
            "arm": "Virityspyyntö",
            "quick_arm": "Pikaviritys",
            "profile": "Profiili",
            "system": "Järjestelmä"
          },
          "outcomes": {
            "success": "Onnistui",
            "failure": "Epäonnistui",
            "blocked": "Estetty",
            "skipped": "Ohitettu",
            "cancelled": "Peruttu",
            "info": "Info",
            "pending": "Odottaa",
            "no_timely_response": "Ei vastausta ajoissa",
            "no_response": "Ei vastausta"
          },
          "detailLevels": {
            "summary": "Yhteenveto",
            "detailed": "Yksityiskohtainen"
          },
          "coordinatePolicies": {
            "global": "Käytä yleistä asetusta",
            "none": "Älä tallenna koordinaatteja",
            "approximate": "Tallenna likimääräiset tilannekuvat",
            "exact": "Tallenna tarkat tilannekuvat"
          },
          "coordinateScopes": {
            "significant": "Vain merkittävät tapahtumat",
            "detailed": "Yhteenveto ja yksityiskohtaiset päivitykset"
          },
          "events": {
            "tracker_state_changed": "Seuraajan tila muuttui",
            "tracker_update_observed": "Seuraajan päivitys havaittu",
            "tracker_stale_detected": "Seuraaja vanhentui",
            "tracker_recovered": "Seuraaja palautui",
            "wifi_hint_detected": "Wi-Fi-lähtövihje havaittu",
            "wifi_hint_ignored": "Wi-Fi-lähtövihje ohitettu",
            "location_refresh_planned": "Sijainnin päivitys suunniteltu",
            "location_refresh_preflight_blocked": "Sijainnin päivityksen esitarkistus esti",
            "location_refresh_requested": "Sijainnin päivitystä pyydetty",
            "location_refresh_accepted": "Sijainnin päivitys hyväksytty",
            "location_refresh_failed": "Sijainnin päivitys epäonnistui",
            "location_refresh_receipt_confirmed": "Sijainnin päivityksen kuittaus vahvistettu",
            "location_refresh_command_accepted": "Sijainnin päivityskomento hyväksytty",
            "location_refresh_command_failed": "Sijainnin päivityskomento epäonnistui",
            "location_refresh_update_trigger_observed": "Sijaintipäivityksen laukaisin havaittu",
            "location_refresh_tracker_response_timely": "Ajoissa saapunut seuraajan vastaus havaittu",
            "location_refresh_tracker_response_late": "Myöhässä saapunut seuraajan vastaus havaittu",
            "location_refresh_no_timely_response": "Ei vastausta ajoissa",
            "location_refresh_command_received_no_tracker_yet": "Komento vastaanotettu, odotetaan seuraajaa",
            "location_refresh_phone_ack_no_tracker_update": "Puhelin kuittasi, mutta seuraaja ei päivittynyt",
            "location_refresh_no_phone_ack": "Ei puhelimen kuittausta",
            "location_refresh_no_response_final": "Ei vastausta ennen myöhäisen ikkunan päättymistä",
            "location_refresh_paused_alarm_not_disarmed": "Sijainnin päivitys keskeytetty, koska hälytyksen viritys ei ole poistettu",
            "location_refresh_response_fresh": "Tuore sijaintipäivitys havaittu",
            "location_refresh_response_late": "Myöhässä saapunut sijaintipäivitys havaittu",
            "location_refresh_no_response": "Ei vastausta sijainnin päivitykseen",
            "departure_episode_started": "Lähtötapahtuma alkoi",
            "departure_grace_started": "Lähdön lisäaika alkoi",
            "departure_grace_cancelled": "Lähdön lisäaika peruttu",
            "departure_grace_completed": "Lähdön lisäaika päättyi",
            "quick_arm_prompt_sent": "Pikaviritys-kehote lähetetty",
            "quick_arm_action_used": "Pikaviritys-toimintoa käytetty",
            "auto_arm_requested": "Automaattista virittämistä pyydetty",
            "arm_request_accepted": "Virityspyyntö hyväksytty",
            "arm_request_blocked": "Virityspyyntö estetty",
            "arm_request_failed": "Virityspyyntö epäonnistui",
            "arm_request_skipped_already_armed": "Virityspyyntö ohitettu, koska hälytys oli jo viritetty",
            "profile_paused": "Profiili keskeytetty",
            "profile_resumed": "Profiili jatkettu",
            "profile_needs_attention": "Profiili vaatii huomiota",
            "history_capacity_cleanup": "Historian kapasiteetin siivous"
          },
          "detailTitle": "Puhelimen lähdön toiminnan tiedot",
          "detail": {
            "event": "Tapahtuma",
            "time": "Aika",
            "outcome": "Lopputulos",
            "profile": "Profiili",
            "entity": "Henkilö tai seuraaja",
            "state": "Tilan muutos",
            "category": "Luokka",
            "detailLevel": "Tarkkuustaso",
            "reason": "Syy",
            "coordinates": "Koordinaattitilannekuva",
            "safeSummaryParams": "Turvalliset yhteenvetotiedot",
            "safeDiagnostics": "Turvallinen diagnostiikka",
            "privacyNote": "Tämä tietonäkymä ei koskaan tallenna PIN-koodeja, tageja, tunnisteita, ilmoitustunnuksia tai raakoja seuraajan payloadeja. Koordinaattitilannekuvat näkyvät vain, kun ne on nimenomaisesti otettu käyttöön."
          },
          "disabledNotice": "Puhelimen lähdön toimintahistoria on keskeytetty. Puhelimen lähtöviritys toimii silti normaalisti, mutta uutta diagnostiikkatoimintaa ei tallenneta.",
          "enabled": "Tallenna Puhelimen lähdön toimintahistoria",
          "enabledHelp": "Säilyttää lyhyen diagnostiikkahistorian läsnäolomuutoksista, päivityspyynnöistä, lisäajoista ja lähtövirityksen tuloksista.",
          "longRetentionConfirm": "Pitkä säilytys voi paljastaa kotitalouden rutiineja ja kasvattaa tallennustilaa nopeasti. Jatketaanko tällä säilytysajalla?",
          "exactCoordinatesConfirm": "Tarkat sijaintitilannekuvat voivat paljastaa kotitalouden matkustuskuvioita, ja ne tallennetaan paikallisesti siivoukseen asti. Otetaanko tarkkojen koordinaattien tallennus käyttöön?",
          "viewOnMap": "Näytä Koti-vyöhyketestin kartalla",
          "open": "Avaa toimintahistoria",
          "modalTitle": "Puhelimen lähdön toimintahistoria",
          "modalDescription": "Tarkista viimeaikaiset seuraajapäivitykset, päivityspyynnöt, lisäajat ja lähtövirityksen tulokset lataamatta koko lokia pääsivulle.",
          "settings": "Historian asetukset",
          "advancedFilters": "Suodattimet",
          "calendarView": "Kalenterinäkymä",
          "monthPrevious": "Edellinen kuukausi",
          "monthNext": "Seuraava kuukausi",
          "calendarUnavailable": "Kalenterinäkymä ei ole tilapäisesti saatavilla.",
          "coordinateMarker": "Sijainteja: {count}",
          "selectedDay": "Valittu päivä: {day}",
          "noActivityForDay": "Tälle päivälle ei kirjattu puhelimen lähtötoimintaa.",
          "lastActivity": "Viimeisin toiminta",
          "noRecentActivity": "Ei viimeaikaista toimintaa",
          "viewActivity": "Näytä toiminta",
          "closeDetail": "Sulje tiedot",
          "weekdays": {
            "sun": "Su",
            "mon": "Ma",
            "tue": "Ti",
            "wed": "Ke",
            "thu": "To",
            "fri": "Pe",
            "sat": "La"
          }
        },
        "warning": {
          "title": "Puhelimen sijainti voi viivästyä",
          "body": "Puhelimen lähtöviritys riippuu Home Assistantin läsnäolopäivityksistä. Puhelimet voivat viivästyttää taustalla tapahtuvia GPS-päivityksiä akun, mobiilidatan, käyttöjärjestelmän tai Companion-sovelluksen rajoitusten vuoksi. Testaa tätä ominaisuutta omalla puhelimellasi, ennen kuin luotat siihen.",
          "learnMore": "Avaa asennus- ja testausopas",
          "dismissForever": "Hylkää pysyvästi",
          "dismissConfirmBody": "Piilotetaanko tämä Puhelimen lähtövirityksen luotettavuusvaroitus? Voit näyttää sen uudelleen kohdasta Järjestelmä > Käyttöliittymän asetukset."
        },
        "departureSystem": {
          "peerRefresh": "Pyydä muilta puhelimilta tuore sijainti, kun joku lähtee",
          "peerRefreshHelp": "Virittäminen odottaa enintään 60 sekuntia lisäajan jälkeen heidän vastauksiaan. Puhelimilta, joilla sijaintipäivitykset on kytketty pois, ei koskaan kysytä.",
          "state": {
            "home": "Kotona",
            "away": "Poissa",
            "unknown": "Tuntematon",
            "absent": "Poissa (poissaolo)"
          },
          "unknownPhone": "puhelin",
          "wifiModes": {
            "wifi_only": "Vain Wi-Fi",
            "wifi_or_location": "Wi-Fi tai sijainti",
            "wifi_and_location": "Wi-Fi ja sijainti (turvallisin)"
          },
          "householdTitle": "Kotitalouden tarkistus",
          "reportingZones": "Vain vyöhykepäivitykset",
          "createdOn": "Luotu laitteella {name}",
          "reportingOff": "Sijaintipäivitykset pois",
          "exempt": "Ohittaa kotitalouden tarkistuksen",
          "extraPeople": "Laske mukaan myös nämä henkilöt:",
          "reportingInterval": "Päivitykset {minutes} min välein",
          "homeNetworks": "Kodin Wi-Fi-verkkoja: {count}",
          "departureGrace": "Lähtöetäisyys: {meters} m",
          "wifiArming": "Kodin Wi-Fi-viritys",
          "exemptLabel": "Viritä, vaikka muut ovat kotona",
          "wifiGrace": "Minuuttia poissa kodin Wi-Fistä",
          "unknownAsHome": "Laske tuntemattoman sijainnin jäsenet kotona oleviksi",
          "wifiOnlyAckRequired": "Vahvista Vain Wi-Fi -varoitus ennen tallennusta.",
          "exemptAckRequired": "Vahvista kotitalouden tarkistuksen varoitus ennen tallennusta.",
          "wifiOnlyAck": "Ymmärrän pelkän Wi-Fin perusteella virittämisen riskin",
          "exemptAck": "Ymmärrän, että tämä sääntö voi virittää hälytyksen, vaikka sisällä on ihmisiä",
          "unknownAsHomeWarning": "Jos tämä on päällä, puhelin, joka on sammutettu tai offline-tilassa, estää jokaisen lähtösäännön.",
          "exemptHelp": "Ohittaa kotitalouden tarkistuksen tämän säännön osalta. Käytä vain tiloissa Kotona tai Yö.",
          "householdOffWarning": "Kotitalouden tarkistus on pois päältä: jokainen sääntö virittää itsenäisesti, vaikka joku muu olisi yhä kotona.",
          "wifiArmingHelp": "{name} ilmoittaa, kun se poistuu kodin Wi-Fi-verkosta. RUBISE päättää silti ja soveltaa jokaista kotitalouden tarkistusta.",
          "wifiOnlyWarning": "Wi-Fi voi katketa monesta syystä, kuten reitittimen uudelleenkäynnistyksestä tai heikosta signaalista. Pelkällä Wi-Fillä lisäaika on ainoa suoja.",
          "householdHelp": "Lähtösäännöt eivät viritä, kun joku muu RUBISEn seuraamista on kotona. Jokainen säännön valvoma henkilö lasketaan, sekä tässä valitsemasi henkilöt."
        },
        "pausedAbsent": "Keskeytetty: poissa"
      },
      "operationalStates": {
        "active": "Valmis",
        "suspended": "Keskeytetty",
        "needs_attention": "Vaatii huomiota",
        "invalid": "Virheellinen"
      },
      "issues": {
        "invalid_name": "Nimi on virheellinen",
        "invalid_alarm_action": "Hälytystoiminto on virheellinen",
        "days_required": "Valitse vähintään yksi viikonpäivä",
        "action_target_removed": "Toimintokohde poistettiin",
        "invalid_time": "Ajastettu aika on virheellinen",
        "approval_schedule_changed": "Ajastuksen muutokset mitätöivät hyväksynnän",
        "recipe_changed_while_suspended": "Resepti muuttui keskeytyksen aikana",
        "approval_required": "Ylläpitäjän hyväksyntä vaaditaan",
        "approval_revoked": "Ylläpitäjän hyväksyntä peruutettiin",
        "action_target_purged": "Toimintokohde poistettiin pysyvästi",
        "invalid_timezone": "Aikavyöhyke ei ole kelvollinen IANA-aikavyöhyke",
        "scheduled_disarm_not_allowed": "Ajastettua virityksen poistoa ei ole nimenomaisesti sallittu",
        "legacy_pin_migration_review_required": "Tarkistus vaaditaan vanhan tallennetun PIN-valtuuden poistamisen jälkeen",
        "action_required": "Lisää vähintään yksi toiminto",
        "invalid_start_time": "Alkamisaika on virheellinen",
        "action_target_disabled": "Toimintokohde on poistettu käytöstä",
        "invalid_mode_filter": "Hälytystilarajoitus on virheellinen",
        "id_required": "Reseptin tunniste puuttuu",
        "invalid_trigger_state": "Laukaisutila ei ole tuettu",
        "invalid_action": "Toiminnon määritys on virheellinen",
        "trigger_states_required": "Valitse vähintään yksi hälytystila tai anturihuomautussääntö",
        "invalid_json_payload": "Toiminnon data ei ole kelvollista JSONia",
        "json_payload_must_be_object": "Toiminnon datan on oltava JSON-objekti",
        "invalid_event_action": "Mukautetun tapahtuman toiminto on virheellinen",
        "invalid_service_action": "Home Assistant -palvelutoiminto on virheellinen",
        "too_many_actions": "Resepti sisältää liikaa toimintoja",
        "action_payload_too_large": "Toiminnon data ylittää kokorajan",
        "no_end_action": "Päättymisaika vaatii nimenomaisen lopputoiminnon",
        "missing_event_type": "Mukautetun tapahtuman nimi puuttuu tai on virheellinen",
        "manual_action_acknowledgement_required": "Yhteensopivuustoiminto vaatii ylläpitäjän vahvistuksen",
        "invalid_days": "Virheelliset päivät",
        "invalid_delay_seconds": "Virheellinen viive",
        "invalid_cooldown_seconds": "Virheellinen jäähtymisaika",
        "invalid_date_range": "Virheellinen päivämääräväli",
        "invalid_time_window": "Virheellinen aikaikkuna",
        "invalid_random_offset": "Virheellinen satunnainen siirtymä",
        "invalid_recurrence": "Virheellinen toistoasetus",
        "nobody_home_requires_arm": "Kukaan ei kotona -tarkistus on tarkoitettu vain virittämiseen",
        "invalid_sensor_alert_rule_ids": "Liitetty anturihuomautussääntö on virheellinen",
        "too_many_sensor_alert_rules": "Liitä enintään 16 anturihuomautussääntöä"
      },
      "confirmDelete": "Poistetaanko {{name}}? Sen ajonaikainen tila poistetaan myös.",
      "testUnnamedRecipe": "tämä resepti",
      "testLiveConfirm": "Tämä on kohteen {{name}} live-testi, ja se suorittaa {{count}} todellista toimintoa. Se voi käyttää yhdistettyjä laitteita tai muuttaa hälytyksen tilaa. Jatketaanko?",
      "testLiveConfirm_one": "Tämä on kohteen {{name}} live-testi, ja se suorittaa {{count}} todellisen toiminnon. Se voi käyttää yhdistettyjä laitteita tai muuttaa hälytyksen tilaa. Jatketaanko?",
      "time": {
        "automaticTimezone": "Käyttää Home Assistantin aikaa automaattisesti ({{timezone}}). Aikavyöhykkeen ja 12/24 tunnin näytön muutokset otetaan käyttöön ilman tämän ajastuksen muokkaamista."
      },
      "dateRange": {
        "from": "Alkaen",
        "to": "Asti",
        "label": "Rajoita päiviin",
        "badge": "{{start}} – {{end}}",
        "help": "Suoritetaan vain näiden päivämäärien välillä ja kytkeytyy sitten itse pois."
      },
      "results": {
        "skipped_by_user": "Ohitettu",
        "cooldown_active": "Jäähtymisaika",
        "household_home": "Joku oli kotona",
        "householdHomeNamed": "{{name}} oli kotona",
        "outside_schedule": "Päivien tai aikojen ulkopuolella",
        "mode_filter_inactive": "Hälytystila ei täsmännyt",
        "missed_while_offline": "Jäi väliin, kun Home Assistant oli offline-tilassa",
        "household_unavailable": "Kotitalouden läsnäolo ei ollut saatavilla",
        "state_changed_during_delay": "Hälytyksen tila muuttui viiveen aikana",
        "household_unknown": "Kotitalouden jäsenen sijainti oli tuntematon",
        "action_target_not_registered": "Laitetta ei ole lisätty kohdassa Laitteet → Hälytystoiminnot",
        "action_target_unavailable": "Laite ei ole saatavilla",
        "action_capability_changed": "Laite ei enää tue tätä toimintoa",
        "action_confirmation_required": "Toiminto on vahvistettava reseptissä",
        "action_target_excluded": "Laite poistettiin Hälytystoiminnoista",
        "action_validation_failed": "Toiminnon asetukset eivät sovi laitteelle",
        "incomplete_action": "Toiminto on keskeneräinen",
        "service_call_timeout": "Home Assistant ei vahvistanut toimintoa ajoissa"
      },
      "repeat": {
        "once": "Kerran",
        "date": "Päivämäärä",
        "label": "Toisto",
        "weekly": "Joka viikko",
        "onceOn": "Kerran {{date}}",
        "dateRequired": "Valitse suorituspäivä.",
        "onceHelp": "Suoritetaan kerran tänä päivänä ja kytkeytyy sitten itse pois. Voit ottaa sen uudelleen käyttöön jälkeenpäin."
      },
      "runOnce": {
        "rearm": "Kytke päälle uudelleen",
        "badge": "Suoritetaan kerran",
        "label": "Suorita kerran ja kytke sitten pois",
        "help": "Kytkeytyy itse pois seuraavan onnistuneen suorituksen jälkeen. Ota se uudelleen käyttöön, jos haluat käyttää sitä uudelleen."
      },
      "skip": {
        "undo": "Kumoa ohitus",
        "skipNext": "Ohita seuraava suoritus",
        "skipping": "Ohitetaan {{date}}"
      },
      "nobodyHome": {
        "badge": "Kukaan ei kotona",
        "label": "Vain kun kukaan ei ole kotona",
        "help": "Käyttää Puhelimen lähdön kotitaloutta tai jokaista Home Assistant -henkilöä, jos sitä ei ole. Jos joku on kotona tai läsnäoloa ei voi tarkistaa, mitään ei virittää."
      },
      "randomOffset": {
        "badge": "Satunnainen ±{{minutes}} min",
        "label": "Satunnainen siirtymä (minuuttia)",
        "help": "Siirtää jokaista alkua ja loppua enintään näin monta minuuttia, joka päivä eri tavalla, jotta talo ei näytä automatisoidulta. 0 poistaa sen käytöstä."
      },
      "reactionLimits": {
        "title": "Milloin reagoida",
        "delay": "Viive (sekuntia)",
        "delayBadge": "{{seconds}} s jälkeen",
        "cooldown": "Jäähtymisaika (minuuttia)",
        "mode": "Vain kun viritetty tilassa",
        "cooldownBadge": "Jäähtymisaika {{minutes}} min",
        "window": "Vain näiden aikojen välillä",
        "windowHelp": "Aikaväli voi ylittää keskiyön.",
        "modeHelp": "Tarkistaa tilan, jossa hälytys viritettiin.",
        "delayHelp": "Viiveen kanssa toiminnot suoritetaan vain, jos hälytys on yhä samassa tilassa viiveen päättyessä.",
        "sensorAlertNote": "Anturihuomautuksen osalta tila on hälytyksen nykyinen tila, ja Vain kun viritys on poistettu täsmää, kun hälytyksen viritys on poistettu. Viiveen jälkeen toiminnot suoritetaan, jos reaktio on yhä päällä ja yhä liitetty sääntöön."
      },
      "errors": {
        "invalid_recurrence": "Valitse kelvollinen toistoasetus.",
        "no_next_run": "Ohitettavaa tulevaa suoritusta ei ole.",
        "date_range_in_past": "Kyseinen päivämääräväli on jo päättynyt.",
        "invalid_delay_seconds": "Viiveen on oltava 0–3600 sekuntia.",
        "invalid_time_window": "Valitse eri alkamis- ja päättymisajat.",
        "once_date_in_past": "Kyseinen päivämäärä ja aika ovat jo ohi.",
        "invalid_cooldown_seconds": "Jäähtymisajan on oltava 0–1440 minuuttia.",
        "invalid_random_offset": "Satunnaisen siirtymän on oltava 0–60 minuuttia.",
        "invalid_date_range": "Valitse alkupäivä, joka on päättymispäivänä tai sitä ennen.",
        "scheduler_unavailable": "Ajastin ei ole vielä käynnissä. Yritä hetken kuluttua uudelleen.",
        "nobody_home_requires_arm": "”Vain kun kukaan ei ole kotona” on tarkoitettu vain virittämiseen.",
        "smart_arm_rule_revision_conflict": "Tätä sääntöä muutettiin jossain muualla, esimerkiksi RUBISE-sovelluksessa. Lataa uudelleen ja yritä uudelleen.",
        "tag_is_personal": "Tämä on jonkun henkilökohtainen tunniste, joten se ei voi suorittaa toimintoja.",
        "tag_already_used": "Toinen tämän luettelon tunniste käyttää sitä jo.",
        "tag_not_in_home_assistant": "Home Assistantissa ei enää ole tätä tunnistetta.",
        "alarm_step_not_allowed": "Valitse hälytyksen toiminta kohdassa Hälytys, älä toimintona."
      },
      "tags": {
        "help": "Käytä tunnistetta skannaamalla se puhelimella tai hälytyspaneelilla. Tunniste ei koskaan todista, kuka sen skannasi, joten virityksen poisto tarkistetaan samoin kuin Poista viritys -painikkeella.",
        "empty": "Ei vielä tunnisteita. Lisää sellainen ulko-ovelle, yöpöydälle tai autotalliin.",
        "add": "Uusi tunniste",
        "neverUsed": "Ei koskaan käytetty",
        "lastUsed": "Viimeksi käytetty: {{details}}",
        "alarmNone": "Jätä ennalleen",
        "alarmSwitch": "Viritä, kun pois päältä; poista viritys, kun päällä",
        "alarmMode": "Viritä tähän tilaan",
        "actionsAfterAlarm": "Valinnaiset toiminnot, jotka suoritetaan, kun hälytys on hyväksynyt pyynnön.",
        "homeAssistant": "Käynnistä myös Home Assistantin automaatiot",
        "homeAssistantHelp": "Home Assistant saa tämännimisen tunnisteen automaatioitasi varten.",
        "who": "Kuka voi käyttää sitä",
        "onPanel": "Hälytyspaneelissa",
        "ask": "Kysy, kuka on kyseessä",
        "anyone": "Kuka tahansa",
        "onPanelHelp": "Viritykseen ja virityksen poistoon tarvitaan aina PIN-koodi tai henkilökohtainen tunniste.",
        "anyoneWarning": "Kuka tahansa paneelin luona voi suorittaa nämä toiminnot, ja yksi niistä avaa jotain tai suorittaa skriptin.",
        "people": "Vain nämä henkilöt",
        "devices": "Vain näillä laitteilla",
        "noneIsAll": "Salli kaikki jättämällä valitsematta.",
        "when": "Milloin se toimii",
        "onlyBetween": "Vain näiden aikojen välillä",
        "ends": "Lopeta tietyn päivän jälkeen",
        "lastDay": "Viimeinen päivä",
        "pause": "Tauko skannausten välillä (sekuntia)",
        "link": "Tunniste",
        "linkRubise": "RUBISE-tarra tai -etiketti",
        "linkScanned": "Tarra tai koodi, joka sinulla jo oli",
        "linkHomeAssistant": "Home Assistant -tunniste ”{{name}}”",
        "replace": "Korvaa kadonnut tunniste",
        "replaceBody": "Vanha tarra tai etiketti lakkaa toimimasta, kun tallennat. Kirjoita tai tulosta uusi sen jälkeen.",
        "label": "Tarra ja etiketti",
        "nothing": "Lisää toiminto tai valitse, mitä hälytys tekee.",
        "start": {
          "title": "Valmiit pohjat",
          "good_night": "Hyvää yötä",
          "leaving": "Lähdössä kotoa",
          "home": "Olen kotona",
          "lights": "Valot",
          "garage": "Autotalli"
        },
        "nextScan": "Seuraavalla lukukerralla",
        "nextScanHelp": "Lisää tähän toimintoja, niin tunniste vuorottelee: yksi lukukerta suorittaa yllä olevat toiminnot ja seuraava nämä.",
        "whenDisarming": "Kun se poistaa virityksen",
        "whenDisarmingHelp": "Jätä tyhjäksi, niin suoritetaan samat toiminnot kuin viritettäessä.",
        "notify": "Kerro ylläpitäjille, kun sitä käytetään",
        "notifyHelp": "He saavat puhelimeensa ilmoituksen, jossa on tunnisteen nimi, kuka sitä käytti ja missä.",
        "readers": "Myös näillä lukijoilla",
        "readersHelp": "Jos tunniste virittää, poistaa virityksen, avaa jotain tai kysyy, kuka on kyseessä, henkilö lukee heti perään oman tunnisteensa tai sormensa samalla lukijalla.",
        "labelHelp": "Tulosta tämä koodi ja kiinnitä se paikkaan, jossa käytät sitä. Jos haluat mieluummin kirjoittaa NFC-tarran, avaa tunniste sovelluksessa kohdassa Työkalut > Tunnisteet.",
        "personalNote": "Tunnisteet, jotka osoittavat, kuka joku on, löytyvät Tunnisteiden hallinnasta.",
        "openCredentialManager": "Avaa Tunnisteiden hallinta"
      }
    },
    "system": {
      "statistics": "Tilastot",
      "sensors": "Anturit",
      "zones": "Vyöhykkeet",
      "alertRules": "Hälytyssäännöt",
      "users": "Käyttäjät",
      "uiSettings": "Käyttöliittymän asetukset",
      "panelLanguage": "Paneelin kieli",
      "panelLanguageHelp": "Koskee RUBISE Home Alarm- ja Hälytyshistoria-paneeleja. Ilmoituslaitteet pitävät oman kielensä.",
      "ui": {
        "clockFormat": {
          "label": "Kellon muoto",
          "description": "Määrittää, miten ajat näytetään RUBISE Home Alarm -paneeleissa. Ajastusten suoritus käyttää edelleen Home Assistantin paikallista aikaa.",
          "options": {
            "auto": "Automaattinen",
            "24h": "24 tuntia",
            "12h": "12 tuntia"
          }
        }
      },
      "historyAppearance": {
        "title": "Hälytyshistorian ulkoasu",
        "description": "Valitse natiivin Hälytyshistoria-paneelin värimaailma. Vaalea ja tumma tila vaihtuvat silti dynaamisesti Hälytyshistorian sisällä.",
        "theme": {
          "label": "Hälytyshistorian teema",
          "description": "Ohjaa vain natiivin Hälytyshistoria-paneelin värejä ja visuaalisia tehosteita.",
          "options": {
            "blue": "Sininen / Oletus",
            "noir": "Noir",
            "red": "Punainen",
            "gold": "Kulta",
            "green": "Vihreä",
            "pink": "Pinkki",
            "barebones": "Perusversio"
          },
          "optionDescriptions": {
            "blue": "RUBISEn oletusarvoinen sininen teema, jossa on sini/indigo tumma paletti ja syaani vaalea paletti.",
            "noir": "Mustat ja harmaasävypaletit, joissa on vain vähän värisävyä.",
            "red": "Viininpunainen tumma paletti ja helakanpunainen vaalea paletti.",
            "gold": "Hunajankultainen tumma paletti ja kullankeltainen vaalea paletti.",
            "green": "Smaragdinvihreä metsäinen tumma paletti ja limetinvihreä vaalea paletti.",
            "pink": "Vadelmanpinkki tumma paletti ja mansikanpinkki vaalea paletti.",
            "barebones": "Nopea tila täysillä vaalean/tumman paleteilla sekä vähennetyillä varjoilla, hohteella, sumennuksella, liukuväreillä ja animaatioilla hitaille selaimille tai seinäpaneeleille."
          }
        },
        "themeUiElements": {
          "label": "Teeman tapahtumavärit",
          "description": "Valitse, säilyttävätkö tapahtumaluokkien ohjaimet tutut värinsä vai mukautuvatko ne valittuun Historia-teemaan.",
          "options": {
            "semantic": "Säilytä tapahtumavärit",
            "themed": "Mukauta valittuun teemaan"
          },
          "optionDescriptions": {
            "semantic": "Hälytyksen laukeaminen, laukaissut anturi, anturitapahtuma ja viritys-/virityksen poisto -ohjaimet säilyttävät tutut luokkavärinsä.",
            "themed": "Tapahtumaohjaimet mukautuvat valittuun teemaan yhtenäisemmän ilmeen saamiseksi."
          }
        },
        "note": "Tämä muuttaa vain Hälytyshistoria-paneelia. Se ei muuta pääasetuspaneelia eikä Home Assistantin teemaa."
      },
      "hideDisabledArmModes": "Piilota käytöstä poistetut viritystilat",
      "hideDisabledArmModesHelp": "Näytä yleiskatsauspaneelissa vain käytössä olevat tilat",
      "sidebarPanels": "Sivupalkin paneelit",
      "configurationPanel": "RUBISE Home Alarm -asetuspaneeli",
      "configurationPanelHelp": "Vaihda kohdasta Asetukset > Laitteet ja palvelut > RUBISE Home Alarm > Määritä",
      "alarmHistoryPanel": "Hälytyshistoria-paneeli",
      "reloadIntegrationHelp": "Lataa integraatio uudelleen ottaaksesi muutokset käyttöön",
      "reloadIntegration": "Lataa integraatio uudelleen",
      "reloadPanelVisibility": "Ota paneelin näkyvyysmuutokset käyttöön (päivittää sivun)",
      "integratedRfBridge": "Integroitu RF Bridge",
      "integratedRfBridgeEnabled": "Integroitu RF Bridge käytössä",
      "integratedRfBridgeEnabledHelp": "Ottaa käyttöön sisäisen pariutuksen, vastaanoton ja RF-rekisterin suoritusympäristön.",
      "consumeExternalRfBridgeEvents": "Ulkoinen RF-tapahtumien vastaanotto poistettu",
      "consumeExternalRfBridgeEventsHelp": "RUBISE ei enää käsittele ulkoisesti laukaistuja rf_bridge_*-tapahtumia.",
      "emitCompatRfBridgeEvents": "Lähetä ulkoisen yhteensopivuuden tapahtumat",
      "emitCompatRfBridgeEventsHelp": "Julkaise validoitu integroitu RF-toiminta dokumentoituina rf_bridge_*-tapahtumina automaatioita ja muita integraatioita varten.",
      "createRfBinarySensors": "Luo RF binary sensor -entiteetit",
      "createRfBinarySensorsHelp": "Tarjoa integroidut RF-anturit Home Assistantin binary_sensor-entiteetteinä.",
      "pairingWindowSeconds": "Pariutusikkunan sekunnit",
      "pairingWindowSecondsHelp": "Kuinka kauan oppimisikkuna pysyy auki ennen lisäaikaa.",
      "pairingSafetyEnabled": "Pariutuksen turvaikkuna käytössä",
      "pairingSafetyEnabledHelp": "Hyväksy lyhyt myöhäisten purskeiden lisäaika pääasiallisen pariutusikkunan sulkeutumisen jälkeen.",
      "pairingSafetySeconds": "Pariutuksen turvaikkunan sekunnit",
      "pairingSafetySecondsHelp": "Myöhäisten purskeiden lisäajan pituus pääasiallisen oppimisikkunan jälkeen.",
      "maxStoredBursts": "Tallennettujen purskeiden enimmäismäärä",
      "maxStoredBurstsHelp": "Rajoita diagnostiikassa ja tuontikontekstissa käytettävän säilytetyn purskepuskurin kokoa.",
      "integratedRuntime": "Integroitu suoritusympäristö",
      "standaloneCompatRuntime": "Poistettu ulkoinen vastaanottoympäristö",
      "pairedRfSensors": "Pariutetut RF-anturit",
      "storedBursts": "Tallennetut purskeet",
      "externalPlatforms": {
        "title": "Ulkoiset alustat",
        "alarmEntity": "Hälytysentiteetti",
        "pinPolicy": "Ulkoisten alustojen PIN-käytäntö",
        "pinPolicyHelp": "Määrittää, miten Home Assistantin alarm_control_panel-palvelukutsut toimivat HomeKitille, Google Homelle ja muille ulkoisille alustoille.",
        "codeRequiredForArming": "Koodi vaaditaan virittämiseen",
        "enabledModes": "Käytössä olevat tilat",
        "configureInHomeAssistant": "Määritä HomeKit ja Google Home Home Assistantissa, ei täällä.",
        "noPinWarning": "Virityksen poisto ilman PIN-koodia on käytössä ulkoisille alustoille. Käytä tätä vain, jos Home Assistant -instanssisi, ääniavustajasi ja verkkosi ovat täysin luotettuja.",
        "policies": {
          "armWithoutPin": "Viritys ilman PIN-koodia, virityksen poisto PIN-koodilla",
          "alwaysRequirePin": "Vaadi aina PIN",
          "noPinRequired": "Salli viritys ja virityksen poisto ilman PIN-koodia"
        }
      },
      "systemInfo": "Järjestelmätiedot",
      "haVersion": "Home Assistantin versio",
      "alarmState": "Hälytyksen tila",
      "integration": "Integraatio",
      "alwaysOn": "PÄÄLLÄ",
      "officialLanguages": "Viralliset kielet",
      "funStyles": "Hauskat tyylit",
      "selectedLanguage": "Valittu kieli: {{language}}",
      "description": "Kuvaus: {{description}}",
      "panelTabs": {
        "title": "Paneelin välilehdet",
        "description": "Valitse, mitkä asetusvälilehdet näkyvät yläreunan navigoinnissa. Välilehden piilottaminen ei poista kyseistä ominaisuutta käytöstä eikä poista sen asetuksia.",
        "alwaysVisible": "Aina näkyvissä",
        "showAll": "Näytä kaikki",
        "hideIntegrationManagers": "Piilota integraatioiden hallinnat",
        "errorCannotHideAll": "Vähintään yhden määritettävän välilehden on pysyttävä näkyvissä.",
        "errorInvalidTabs": "Yksi tai useampi välilehden tunnus ei ole kelvollinen."
      },
      "smartCardSetup": {
        "title": "Älykäs RUBISE Home Alarm -kortti",
        "description": "Ota moderni RUBISE-hälytyskortti käyttöön Home Assistant -kojelaudallasi. Home Assistantin oletushälytysentiteetti toimii edelleen taustalla.",
        "profile": {
          "expert": {
            "title": "Asiantuntija",
            "description": "Rekisteröi vain kortti. Paras, jos haluat muokata kojelautoja itse.",
            "action": "Käytä asiantuntija-asetusta"
          },
          "recommended": {
            "title": "Suositeltu",
            "description": "Lisää RUBISE-kortti Yleiskatsaukseen ja piilota Home Assistantin oletushälytyskortti, kun se on tuettu.",
            "action": "Käytä suositeltua asetusta"
          },
          "compatibility": {
            "title": "Yhteensopivuus",
            "description": "Lisää RUBISE-kortti, mutta pidä myös Home Assistantin oletushälytyskortti näkyvissä.",
            "action": "Käytä yhteensopivuusasetusta"
          }
        },
        "resource": {
          "title": "Korttiresurssi",
          "register": "Rekisteröi Älykortin resurssi",
          "installed": "Asennettu",
          "missing": "Puuttuu",
          "needsReload": "Vaatii uudelleenlatauksen",
          "manualRequired": "Vaatii manuaalisen asennuksen",
          "unknown": "Tuntematon"
        },
        "dashboard": {
          "title": "Kojelautakortti",
          "add": "Lisää RUBISE Älykortti Yleiskatsaukseen",
          "remove": "Poista RUBISEn luoma kortti",
          "added": "Lisätty",
          "notAdded": "Ei lisätty",
          "alreadyExists": "On jo olemassa",
          "manualRequired": "Vaatii manuaalisen asennuksen",
          "target": "Kohdekojelauta",
          "unknown": "Tuntematon"
        },
        "defaultCard": {
          "title": "Home Assistantin oletushälytyskortti",
          "hide": "Piilota Home Assistantin oletushälytyskortti",
          "show": "Näytä Home Assistantin oletushälytyskortti",
          "visible": "Näkyvissä",
          "hidden": "Piilotettu",
          "notSupported": "Ei tuettu",
          "manualRequired": "Vaatii manuaalisen asennuksen",
          "unknown": "Tuntematon",
          "description": "Säilyttää hälytysentiteetin, automaatiot, palvelut ja historian toiminnassa, mutta piilottaa oletuskortin automaattisista Yleiskatsaus-kojelaudoista, kun se on tuettu."
        },
        "actions": {
          "check": "Tarkista asennus",
          "copyYaml": "Kopioi manuaalinen kortin YAML",
          "copyResource": "Kopioi resurssin URL",
          "copied": "Kopioitu",
          "openHelp": "Avaa asennusohje"
        },
        "manual": {
          "title": "Manuaalinen asennus",
          "description": "Käytä näitä tietoja, jos Home Assistant ei voi päivittää kojelautaa automaattisesti turvallisesti."
        },
        "result": {
          "applied": "Älykortin asennus otettu käyttöön.",
          "expertApplied": "Asiantuntijan Älykortin asennus otettu käyttöön.",
          "recommendedApplied": "Suositeltu Älykortin asennus otettu käyttöön.",
          "compatibilityApplied": "Yhteensopivuuden Älykortin asennus otettu käyttöön.",
          "resourceRegistered": "Älykortin resurssi rekisteröity.",
          "cardAdded": "RUBISE-kortti lisätty Yleiskatsaukseen.",
          "cardRemoved": "RUBISEn luoma kortti poistettu.",
          "defaultHidden": "Home Assistantin oletushälytyskortti piilotettu.",
          "defaultShown": "Home Assistantin oletushälytyskortti näytetään.",
          "noDuplicate": "RUBISE Home Alarm -kortti on jo tällä kojelaudalla.",
          "notManaged": "RUBISE ei luonut tätä korttia, eikä sitä poisteta automaattisesti.",
          "manualFallback": "Automaattinen asennus ei onnistunut. Voit silti lisätä kortin manuaalisesti.",
          "notSafe": "Tätä kojelautaa ei voitu muuttaa turvallisesti, joten automaattisia muutoksia ei tehty.",
          "reloadRequired": "Rekisteröity",
          "copied": "Kopioitu",
          "copyFailed": "Kopiointi epäonnistui.",
          "statusFailed": "Asennuksen tilaa ei voitu tarkistaa.",
          "actionFailed": "Älykortin asennustoiminto epäonnistui.",
          "ok": "Valmis.",
          "registered": "Älykortin resurssi rekisteröity.",
          "updated": "Älykortin resurssi päivitetty.",
          "removed": "RUBISEn luoma kortti poistettu.",
          "hidden": "Home Assistantin oletushälytyskortti piilotettu.",
          "visible": "Home Assistantin oletushälytyskortti näytetään.",
          "notFound": "RUBISEn luomaa korttia ei löytynyt.",
          "addFailed": "RUBISE-korttia ei voitu lisätä automaattisesti.",
          "manualRequired": "Vaatii manuaalisen asennuksen.",
          "targetViewMissing": "Kohdekojelaudan näkymää ei löytynyt.",
          "entityNotFound": "Hälytysentiteettiä ei löytynyt entiteettirekisteristä.",
          "notManagedOrEdited": "RUBISEn luomaa korttia oli muokattu tai sitä ei voitu varmentaa, joten sitä ei poistettu automaattisesti.",
          "defaultNotHiddenCardMissing": "Oletuskorttia ei piilotettu, koska RUBISE-korttia ei voitu ensin varmentaa.",
          "invalidProfile": "Tuntematon älykortin asennusprofiili."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Hälytyskortti",
          "description": "Mukauta RUBISE-hälytyskorttia ja kojelaudan asennusta erillisestä Hälytyskortti-välilehdestä.",
          "open": "Avaa Hälytyskortti"
        }
      },
      "guidedSetup": {
        "title": "Ohjattu asennus",
        "heading": "Suorita ohjattu hälytyksen asennus",
        "description": "Tarkista hälytyksen perusasennuksen tarkistuslista milloin tahansa: käyttäjät, vyöhykkeet, anturit, viritystilat, ilmoitukset, toimintokohteet, historia ja Älyhälytyskortti.",
        "run": "Suorita ohjattu asennus",
        "lastCompleted": "Viimeksi suoritettu: {{time}}",
        "never": "ei koskaan"
      },
      "warnings": {
        "title": "Varoitukset",
        "phoneDepartureReliability": "Puhelimen lähtövirityksen luotettavuusvaroitus",
        "phoneDepartureReliabilityHelp": "Näytä keltainen asennusvaroitus uudelleen, jos se hylättiin Puhelimen lähtövirityksen sivulta.",
        "showPhoneDepartureReliabilityAgain": "Näytä varoitus uudelleen"
      },
      "storageHealth": {
        "status": "Tila",
        "needsAttention": "Vaatii huomiota",
        "schema": "Skeema",
        "issues": "Ongelmat",
        "validate": "Validoi nyt",
        "notCommitted": "Ei vahvistettu",
        "classification": "Luokitus",
        "lastMigration": "Viimeisin vanhan järjestelmän silta",
        "committed": "Vahvistettu ja todennettu",
        "openRecovery": "Avaa varmuuskopiointi ja palautus",
        "downloadDiagnostics": "Lataa turvallinen diagnostiikka",
        "loadFailed": "Tallennustilan kunto ei ole tilapäisesti saatavilla.",
        "description": "RUBISEn live-tallennustilan vain luku -validointi. Validointi ei koskaan kirjoita, nollaa tai migroi tietoja uudelleen.",
        "title": "Tallennustilan kunto",
        "valid": "Kelvollinen",
        "recommended": "Suositeltu",
        "categories": {
          "access": "Tallennustilan käyttö",
          "integrity": "Tallennustilan eheys",
          "schema": "Skeema tai migraatio",
          "orphaned": "Orpo tai vanha data",
          "general": "Tallennustilan validointi"
        },
        "unknownIssue": "RUBISE havaitsi tallennustilassa tilanteen, joka vaatii tarkistuksen.",
        "guidance": {
          "access": "Tarkista Home Assistantin tallennustilan oikeudet ja vapaa levytila ja validoi sitten uudelleen.",
          "orphaned": "Tarkista kohde ennen poistamista käytöstä. Älä poista live-tallennustilaa pelkän nimen perusteella.",
          "schema": "Luo varmuuskopio ja tarkista sitten migraation diagnostiikka ennen tallennustilan muuttamista tai poistamista käytöstä.",
          "integrity": "Lataa turvallinen diagnostiikka ja palauta tunnetusti toimiva varmuuskopio, jos validointi epäonnistuu edelleen.",
          "general": "Lataa turvallinen diagnostiikka ja tarkista validoinnin tiedot ennen tallennustilan muuttamista."
        },
        "retained": "Säilytetty",
        "notPresent": "Ei olemassa",
        "layout": "Tallennustilan rakenne",
        "migrationRecovery": "Migraatiota edeltävä palautus",
        "removeMigrationRecovery": "Poista migraation palautus",
        "removeRecoveryFailed": "Migraation palautuskopiota ei voitu poistaa.",
        "removeRecoveryPrompt": "Kirjoita REMOVE MIGRATION RECOVERY poistaaksesi pysyvästi säilytetyn migraatiota edeltävän palautuskopion.",
        "recoverAlarmState": "Palauta hälytyksen tila",
        "recoverAlarmStateHelp": "Hälytys on viritysvaiheessa. Tämä jatkaa sen ajastinta tai viimeistelee vanhentuneen siirtymän; se ei koskaan viritä ennen määräaikaa.",
        "transitionRecoveryFailed": "Hälytyksen tilaa ei voitu palauttaa."
      },
      "navigation": {
        "interface": "Käyttöliittymä",
        "label": "Järjestelmän osiot",
        "activitySaving": "Toiminta ja tallennus",
        "securityRecovery": "Tietoturva ja palautus",
        "systemDiagnostics": "Järjestelmä ja diagnostiikka"
      },
      "help": {
        "title": "Järjestelmäasetusten opas",
        "description": "Käyttöliittymän ohjaimet muuttavat vain esitystapaa. Tallennus- ja alustaohjaimet vaikuttavat taustatoimintaan. Tietoturva ja palautus sisältää suojatun hallinnan, varmuuskopiot, tallennustilan validoinnin ja tarkastustietueet. Diagnostiikka sisältää asennus- ja suoritusaikaiset tiedot. RF Bridgen asetukset ovat nyt RF Bridge -välilehdellä."
      },
      "subtitle": "Järjestä käyttöliittymän asetukset, toiminta ja tallennus, tietoturva ja palautus sekä diagnostiikkatyökalut.",
      "sync": {
        "status": "Tila",
        "copyDiagnostics": "Kopioi turvallinen diagnostiikka",
        "copied": "Kopioitu",
        "online": "Online",
        "connection": "Yhteys",
        "states": {
          "synchronized": "Synkronoitu",
          "reconciling": "Synkronoidaan",
          "conflict": "Tarkistus vaaditaan",
          "stale": "Versiotarkistus tarvitaan",
          "error": "Synkronointivirhe",
          "offline": "Offline"
        },
        "notAvailable": "Ei saatavilla",
        "reconcileNow": "Synkronoi nyt",
        "keepLocal": "Säilytä paikalliset muokkaukset",
        "lastChecked": "Viimeisin versiotarkistus",
        "lastReconciled": "Viimeisin täsmäytys",
        "title": "Paneelin synkronointi",
        "revision": "Asetusten versio",
        "conflictTitle": "Ulkoisia muutoksia havaittu",
        "discardLocal": "Hylkää paikalliset muokkaukset ja synkronoi",
        "copyFailed": "Synkronoinnin diagnostiikkaa ei voitu kopioida.",
        "conflictDescription": "Tässä paneelissa on tallentamattomia muokkauksia. Paikallisten muokkausten säilyttäminen siirtää ne uudemman palvelinasetuksen päälle; hylkääminen poistaa ne.",
        "description": "Pitää asetukset ja live-hälytyksen tilan ajan tasalla lataamatta paneelia uudelleen tai hylkäämättä paikallisia muokkauksia.",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Käyttö RUBISE-sovelluksesta",
        "help": "Vain RUBISEn ylläpitäjäprofiilit aktiivisilla henkilökohtaisilla puhelimilla voivat avata Asetukset ja Hälytyshistorian.",
        "allowUsers": "Salli Käyttäjä-profiilien avata Asetukset",
        "usersHelp": "Ylläpitäjät voivat avata molemmat paneelit. Käyttäjät aktiivisilla henkilökohtaisilla puhelimilla voivat avata Asetukset. Vieraat eivät koskaan saa pääsyä.",
        "configLockRecommendation": "Tämä antaa täyden asetusten käyttöoikeuden. Asetuslukko on suositeltava muutosten suojaamiseksi. Vieraat eivät koskaan saa pääsyä.",
        "allowUsersHistory": "Salli Käyttäjä-profiilien avata Hälytyshistoria",
        "historyUsersHelp": "Vaatii, että Hälytyshistoria on käytössä. Asetusten käyttöoikeus on erillinen. Vieraat eivät pääse.",
        "options": {
          "all": "Suora pääsy",
          "elevation": "Vahvistus vaaditaan",
          "disabled": "Ei sallittu"
        },
        "optionDescriptions": {
          "all": "Sallitut profiilit voivat avata suoraan.",
          "elevation": "Vahvista puhelimen lukituksen avauksella tai ylläpitäjän PIN-koodilla.",
          "disabled": "Ei sallittu"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Ennen palautusta",
          "manual": "Manuaalinen tilannekuva",
          "recovery": "Palautustilannekuva",
          "pre_import": "Ennen tuontia",
          "scheduled": "Ajastettu tilannekuva"
        }
      },
      "pushServices": {
        "title": "Push-palvelut",
        "description": "Miten pilvihälytykset tavoittavat puhelimet, kun RUBISE ei ole yhteydessä Home Assistantiin. Jokainen puhelin valitsee kohdassa Asetukset > Lisäasetukset > Toimitusvalmius > Push-palvelu. Hälytykset salataan päästä päähän riippumatta siitä, mikä palvelu ne kuljettaa.",
        "saved": "Tallennettu. Puhelimet voivat nyt valita tämän kodin Firebase-projektin.",
        "removed": "Poistettu. Sitä käyttävät puhelimet siirtyvät tilaan Vain paikallinen, kunnes ne valitsevat toisen palvelun.",
        "updated": "Päivitetty.",
        "service": {
          "rubiseCloud": "RUBISE-pilvi",
          "homeFirebase": "Tämän kodin Firebase-projekti",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Vain paikallinen"
        },
        "homeFirebase": {
          "title": "Tämän kodin Firebase-projekti",
          "description": "Home Assistant lähettää hälytykset omalla Firebase-projektillasi ilman RUBISE-yhdyskäytävää välissä. Google kuljettaa ne silti.",
          "project": "Projekti",
          "sender": "Lähettäjä",
          "remove": "Poista",
          "keyWarning": "Palvelutilin avain voi lähettää ilmoituksia projektisi nimissä. Home Assistant pitää sen yksityisenä, eikä se näytä sitä enää uudelleen eikä sisällytä sitä varmuuskopioihin.",
          "keyFile": "Palvelutilin avain (JSON)",
          "clientFile": "google-services.json",
          "save": "Käytä tätä projektia"
        },
        "unifiedpush": {
          "title": "Salli UnifiedPush",
          "description": "Puhelimet voivat käyttää UnifiedPush-jakelijaa, kuten ntfy, jolloin mikään Google-palvelu ei kuljeta hälytyksiä. Sen osoitteen on käytettävä https:ää."
        },
        "phones": {
          "title": "Puhelimet",
          "unavailable": "ei saatavilla tässä kodissa"
        },
        "errors": {
          "projectMismatch": "Nämä kaksi tiedostoa kuuluvat eri Firebase-projekteihin.",
          "keyInvalid": "Tämä ei ole Firebase-palvelutilin avaintiedosto.",
          "clientInvalid": "Tässä google-services.json-tiedostossa ei ole Android-sovellusta tunnukselle eu.rubise.homealarm.",
          "keyRefused": "Google hylkäsi tämän avaimen. Tarkista, että se on yhä aktiivinen ja saa lähettää Firebase Cloud Messagingilla.",
          "googleUnreachable": "Google ei voinut tarkistaa tätä avainta, joten mitään ei muutettu. Tarkista Home Assistantin internetyhteys ja yritä uudelleen.",
          "failed": "Push-palveluita ei voitu muuttaa. Yritä uudelleen.",
          "filesRequired": "Valitse molemmat tiedostot.",
          "fileTooLarge": "Nämä tiedostot eivät ole koskaan yli 64 kt.",
          "notJson": "Yksi tiedostoista ei ole kelvollista JSONia."
        }
      },
      "safetyDisclaimer": "Turvallisuusilmoitus",
      "disclaimerAccepted": "Hyväksytty {{date}} (versio {{version}})",
      "disclaimerNotAccepted": "Ei vielä hyväksytty — tarkista se kohdassa Asetukset › Korjaukset"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integroidut RF-anturit, pariutus ja diagnostiikka",
      "disabledNotice": "Integroitu RF Bridge on pois käytöstä. Voit silti tarkastella rekisteritietoja ja diagnostiikkaa täällä, mutta pariutus- ja live-vastaanottotoiminnot pysyvät estettyinä, kunnes otat sen käyttöön RF Bridgen asetuksissa.",
      "refreshed": "RF Bridgen tiedot päivitetty.",
      "views": {
        "overview": "Yleiskatsaus",
        "pairing": "Pariutus",
        "sensors": "Anturit",
        "importExport": "Tuonti / vienti",
        "diagnostics": "Diagnostiikka",
        "help": "Ohje",
        "settings": "Asetukset"
      },
      "navSections": "RF Bridgen osiot",
      "startPairing": "Aloita pariutus",
      "refreshSensors": "Päivitä anturit",
      "exportSensors": "Vie anturit",
      "downloadDiagnostics": "Lataa diagnostiikka",
      "openLiveView": "Avaa live-näkymä",
      "notices": {
        "liveOpened": "Live-anturitoiminta avattu.",
        "liveEnabled": "Live-anturitoiminta otettu käyttöön.",
        "livePaused": "Live-anturitoiminta keskeytetty.",
        "liveClosed": "Live-anturitoiminta suljettu.",
        "liveRefreshed": "Live-anturitoiminta päivitetty.",
        "pairingStarted": "Pariutusikkuna käynnistetty{{suffix}}.",
        "manualCreated": "Manuaalinen anturi luotu tunnuksella {{sensorId}}.",
        "metadataUpdated": "Anturin metatiedot päivitetty.",
        "resetDone": "{{name}} nollattiin tilassa {{mode}}.",
        "codesUpdated": "Koodit päivitetty.",
        "codesUpdatedResetRecommended": "Koodit päivitetty. Oppimisen nollaus on suositeltava merkittävien allekirjoitusmuutosten jälkeen.",
        "importFileLoaded": "Tuontitiedosto {{name}} ladattu. Validoi se ennen toteuttamista.",
        "invalidJson": "Valittu tiedosto ei ole kelvollista JSONia.",
        "chooseImportFile": "Valitse ensin tuontitiedosto.",
        "importPreviewUpdated": "Tuonnin esikatselu päivitetty.",
        "importComplete": "Tuonti valmis. Lisätty: {{added}}, korvattu: {{replaced}}, ohitettu: {{skipped}}.",
        "noExistingSignatureMatch": "Ei olemassa olevaa allekirjoitusta vastaavuutta",
        "exactSignatureMatch": "Täsmälleen sama allekirjoitus on jo olemassa{{suffix}}",
        "overlappingSignatureMatch": "Päällekkäinen allekirjoitus on olemassa{{suffix}}",
        "onSensor": " anturissa {{name}}",
        "anomalyUpdated": "Poikkeama päivitetty.",
        "anomaliesDismissed": "Poikkeamat hylätty.",
        "guidedPairingSaved": "Ohjattu pariutus tallensi {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} poistettiin RF Bridgestä. Voit palauttaa sen myöhemmin.",
        "resetLearningTitle": "Nollaa oppiminen",
        "resetLearningAndOverrideTitle": "Nollaa oppiminen ja tyhjennä ohitus",
        "resetLearningMessage": "Tämä säilyttää omistajuuden ja käyttäjän tyypin, mutta tyhjentää opitun suoritusaikaisen tilan.",
        "resetLearningAndOverrideMessage": "Tämä säilyttää omistajuuden, mutta tyhjentää opitun suoritusaikaisen tilan ja käyttäjän tyypin ohituksen.",
        "deleteSensorTitle": "Poista anturi",
        "deleteSensorMessage": "Poistetaanko {{name}}? Tämä poistaa pariutetun anturin ja sen opitun mallin.",
        "editCodesTitle": "Muokkaa pariutettuja koodeja",
        "editCodesMessage": "Pariutettujen koodien muuttaminen voi rikkoa tunnistuksen, mitätöidä opitun käyttäytymisen ja saattaa vaatia oppimisen nollauksen.",
        "editCodesAcknowledge": "Ymmärrän, että tämä voi rikkoa tunnistuksen",
        "fullReplaceTitle": "Täyden korvauksen tuonti",
        "fullReplaceMessage": "Tämä korvaa nykyisen anturijoukon tuoduilla antureilla.",
        "replaceAll": "Korvaa kaikki",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Nykyisiä antureita: {{count}}",
        "currentSensors_one": "Nykyinen anturi: {{count}}",
        "incomingSensors": "Saapuvia antureita: {{count}}",
        "incomingSensors_one": "Saapuva anturi: {{count}}",
        "replaceConflictsTitle": "Korvaa ristiriitaiset anturit",
        "replaceConflictsMessage": "Tämä voi ylikirjoittaa olemassa olevat anturit, joilla on tuonnin kanssa päällekkäiset allekirjoitukset.",
        "applyImport": "Toteuta tuonti",
        "sensorId": "Anturin tunnus: {{id}}",
        "type": "Tyyppi: {{type}}",
        "signature": "Allekirjoitus: {{signature}}",
        "currentSignature": "Nykyinen allekirjoitus: {{signature}}",
        "typeToContinue": "Kirjoita {{value}} jatkaaksesi",
        "lifecycleDone": "RF-anturin elinkaaritoiminto suoritettu: {{action}}.",
        "lifecycleForget": "Unohda vaimennus",
        "lifecycleIrreversibleMessage": "Tämä toiminto ei voi palauttaa edellistä RF-asetusta automaattisesti.",
        "lifecyclePreviewFailed": "RF Bridgen elinkaaren esikatselu epäonnistui",
        "lifecyclePurge": "Poista asetukset pysyvästi",
        "lifecycleRestore": "Palauta käytöstä poistettuna",
        "lifecycleRestoreMessage": "Johdetut RUBISE-tietueet luodaan uudelleen ilman laukaisuvaltuutta.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Järjestelmän yhteenveto",
        "systemSummaryDescription": "RF Bridgen nykyinen luettelo ja tunnistuskattavuus.",
        "pairedSensors": "Pariutetut anturit",
        "manualOverrides": "Manuaaliset ohitukset",
        "sensorsWithWarnings": "Anturit, joissa on varoituksia",
        "pairingStatus": "Pariutuksen tila",
        "pairingStatusDescription": "Nykyinen pariutuksen tila ja viimeisin tulos.",
        "pairingIdle": "Pariutus joutilaana",
        "recentActivitySnapshot": "Viimeaikaisen toiminnan tilannekuva",
        "recentActivityDescription": "Viimeksi nähdyt anturit viimeisimmästä päivityksestä.",
        "noRecentActivity": "Ei viimeaikaisen toiminnan tilannekuvaa",
        "liveViewHint": "Käytä kohtaa Anturit > Live-näkymä seurataksesi anturitoimintaa reaaliajassa.",
        "sensorHealth": "Anturin kunto / varoitukset",
        "sensorHealthDescription": "Avaa varoitusryhmät ja anturit, jotka vaativat tarkistusta.",
        "diagnosticsHint": "Edistyneet poikkeama- ja oppimistiedot ovat saatavilla Diagnostiikassa.",
        "quickActions": {
          "title": "Pikatoiminnot",
          "description": "Yleiset RF Bridgen huoltotoiminnot.",
          "pair": {
            "title": "Pariuta anturi",
            "description": "Avaa pariutusikkuna ja opeta uusi RF-anturi."
          },
          "sensors": {
            "title": "Tarkista anturit",
            "description": "Hae, tarkastele ja hallitse pariutettuja RF-antureita."
          },
          "importExport": {
            "title": "Varmuuskopioi tai palauta",
            "description": "Vie pariutetut RF-anturit tai validoi tuontitiedosto."
          },
          "diagnostics": {
            "title": "Diagnostiikka",
            "description": "Tarkista varoitukset ja lataa RF Bridgen diagnostiikka."
          }
        },
        "quickActionsDescription": "Yleiset RF Bridgen huoltotoiminnot.",
        "remaining": "{{seconds}} s jäljellä",
        "status": {
          "title": "RF Bridgen tila",
          "description": "RF Bridgen nykyinen luettelo ja tunnistuskattavuus."
        },
        "runtime": "Suoritusympäristö",
        "recentActivityCount": "Viimeaikainen toiminta",
        "warnings": {
          "title": "Varoitukset"
        },
        "recentActivity": {
          "title": "Viimeaikaisen toiminnan tilannekuva",
          "description": "Viimeksi nähdyt anturit viimeisimmästä päivityksestä.",
          "emptyTitle": "Ei viimeaikaisen toiminnan tilannekuvaa",
          "emptyDescription": "Käytä kohtaa Anturit > Live-näkymä seurataksesi anturitoimintaa reaaliajassa."
        },
        "noWarnings": "Ei RF Bridgen anturivaroituksia.",
        "warningGroups": {
          "mappingPending": "Auki/kiinni ei vielä tiedossa",
          "modeBlocked": "Tila esti",
          "suppressed": "Vaimennettu",
          "needsReview": "Vaatii tarkistuksen",
          "noTriggerAnchor": "Ei laukaisuankkuria",
          "anomaly": "Poikkeama",
          "override": "Ohitus",
          "sliceEmpty": "Tyhjä siivu",
          "codeEvidence": "Koodin todisteet"
        }
      },
      "live": {
        "title": "Live-anturitoiminta",
        "description": "Reaaliaikaiset anturiosumat, kun tämä laatikko on auki.",
        "emptyTitle": "Ei vielä live-anturitoimintaa",
        "emptyDescription": "Laukaise anturi, kun tämä laatikko on auki, nähdäksesi toiminnan ilmestyvän tähän."
      },
      "importExport": {
        "exportTitle": "Vie",
        "exportDescription": "Lataa nykyiset pariutetut anturit tai diagnostiikan tilannekuva.",
        "exportSensors": "Vie anturit",
        "downloadDiagnostics": "Lataa diagnostiikka",
        "importTitle": "Tuo",
        "importDescription": "Valitse anturien JSON-tiedosto ja validoi se ennen toteuttamista.",
        "chooseJson": "Valitse anturien JSON",
        "validateImport": "Validoi tuonti",
        "previewTitle": "Esikatsele / toteuta",
        "previewDescription": "Tarkista saapuvat muutokset ja valitse, miten ne toteutetaan.",
        "safe": "Turvallinen",
        "duplicates": "Kaksoiskappaleet",
        "conflicts": "Ristiriidat",
        "addSafe": "Lisää turvallisesti",
        "replaceConflicts": "Korvaa ristiriidat",
        "fullReplace": "Täysi korvaus",
        "fullReplaceWarning": "Täysi korvaus poistaa ja korvaa olemassa olevat anturit.",
        "applyImport": "Toteuta tuonti",
        "noPreviewTitle": "Ei vielä tuonnin esikatselua",
        "noPreviewDescription": "Valitse tiedosto ja validoi se nähdäksesi muutosten esikatselun.",
        "table": {
          "nameId": "Nimi / tunnus",
          "type": "Tyyppi",
          "action": "Toiminto",
          "reason": "Syy"
        },
        "backup": {
          "title": "Varmuuskopio",
          "description": "Vie pariutetut RF-anturit tai lataa diagnostiikan tilannekuva."
        },
        "restore": {
          "title": "Palautus",
          "description": "Valitse anturien JSON-tiedosto ja validoi se ennen muutosten toteuttamista."
        },
        "noPreview": "Ei vielä tuonnin esikatselua."
      },
      "diagnostics": {
        "emptyTitle": "Diagnostiikkaa ei ladattu",
        "emptyDescription": "Käytä päivitystä tai latausta ladataksesi uusimman diagnostiikan tilannekuvan.",
        "snapshotSummary": "Tilannekuvan yhteenveto",
        "snapshotDescription": "Home Assistant -ympäristön ja RF Bridgen tilannekuvan summat.",
        "generated": "Luotu",
        "haVersion": "HA-versio",
        "python": "Python",
        "timeZone": "Aikavyöhyke",
        "totalSensors": "Antureita yhteensä",
        "uniqueCodes": "Yksilöllisiä RF-koodeja",
        "dominantCodes": {
          "title": "Hallitsevat RF-koodit"
        },
        "sensorSummary": "Anturidiagnostiikan yhteenveto",
        "sensorSummaryDescription": "Pariutetut anturit ja nykyiset varoitusryhmät.",
        "anomalies": "Poikkeamat",
        "codeEvidence": "Koodin todisteet",
        "sliceEmpty": "Tyhjä siivu",
        "downloadTitle": "Lataus / raakadiagnostiikka",
        "downloadDescription": "Lataa tilannekuva tai tarkastele raakaa diagnostiikan payloadia.",
        "downloadJson": "Lataa diagnostiikan JSON",
        "rawJson": "Raaka diagnostiikan JSON",
        "snapshot": {
          "title": "Tilannekuvan yhteenveto"
        },
        "warnings": {
          "title": "Anturivaroitukset"
        },
        "dominantCodesDescription": "Nykyisessä diagnostiikan tilannekuvassa useimmin havaitut RF-koodit.",
        "noDominantCodes": "Tässä tilannekuvassa ei ole hallitsevia RF-koodeja.",
        "showingTopCodes": "Näytetään yleisimmät RF-koodit.",
        "anomalyReview": {
          "title": "Poikkeamien tarkistus",
          "description": "Tarkista RF-koodit, jotka näyttävät liittyvän pariutettuihin antureihin mutta eivät ole luotettuja laukaisukoodeja.",
          "empty": "Ei ratkaisemattomia RF-poikkeamia.",
          "unresolved": "Ratkaisematon",
          "associated": "Liitetty",
          "dismissed": "Hylätty",
          "doesNotTrigger": "Ei laukaise hälytystä",
          "associateNonTriggering": "Liitä laukaisemattomana",
          "dismiss": "Hylkää",
          "restore": "Palauta",
          "unassociate": "Poista liitos",
          "markAsBattery": "Merkitse paristoksi",
          "markAsTamper": "Merkitse peukaloinniksi",
          "autoEvidenceNote": "Automaattinen todistus merkitsee vain mahdollisia liitännäis- tai tilakoodeja. Peukalointi- tai tilatyyppi on vahvistettava manuaalisesti tai nimenomaisella laitetodisteella. RF Bridge ei voi havaita alhaista paristotasoa.",
          "seenInLastActivations": "Nähty {{count}}/{{total}} viimeisimmässä hyväksytyssä aktivoinnissa",
          "seenInLastActivations_one": "Nähty {{count}}/{{total}} viimeisimmässä hyväksytyssä aktivoinnissa"
        }
      },
      "detail": {
        "selectTitle": "Valitse anturi",
        "selectDescription": "Valitse anturi luettelosta tarkastellaksesi sitä tässä.",
        "summary": "Yhteenveto",
        "summaryDescription": "Hallitse anturin identiteettiä ja ohituksen metatietoja.",
        "name": "Nimi",
        "nameHelp": "Paneelissa näytettävä nimi",
        "userTypeOverride": "Käyttäjän tyypin ohitus",
        "userTypeOverrideHelp": "Valinnainen manuaalinen ohitus. Jätä asettamatta säilyttääksesi päätellyn käyttäytymisen.",
        "useInferredType": "Käytä päätelty tyyppi",
        "sensorId": "Anturin tunnus",
        "effectiveType": "Tehollinen tyyppi",
        "userType": "Käyttäjän tyyppi",
        "inherited": "Peritty",
        "inferredType": "Päätelty tyyppi",
        "managedZone": "Hallittu vyöhyke",
        "managedOrigin": "Hallittu alkuperä",
        "confidence": "Luotettavuus",
        "created": "Luotu",
        "saveChanges": "Tallenna muutokset",
        "resetChanges": "Palauta muutokset",
        "alarmRouting": "Hälytyksen reititys",
        "alarmRoutingDescription": "Miten hälytysputki arvioi tätä anturia tällä hetkellä.",
        "alarmState": "Hälytyksen tila",
        "currentArmMode": "Nykyinen viritystila",
        "triggerPathNow": "Laukaisupolku nyt",
        "blockReason": "Eston syy",
        "noTriggerContext": "Ei aktiivista laukaisuyhteyttä",
        "blocked": "Estetty",
        "notBlocked": "Ei estetty",
        "recognition": "Tunnistus",
        "recognitionDescription": "Nykyinen laukaisuvaltuus ja tunnistuksen kunto.",
        "recognitionMode": "Tunnistustila",
        "triggerGate": "Laukaisuportti",
        "totalAttempts": "Yrityksiä yhteensä",
        "recognizedBursts": "Tunnistetut purskeet",
        "suppressionRatio": "Vaimennussuhde",
        "lastSuppressedReason": "Viimeisin vaimennuksen syy",
        "triggerCapableCodes": "Laukaisukykyiset koodit",
        "triggerCapableHelp": "Koodit, joiden sallitaan laukaista tämä anturi",
        "associatedOnlyCodes": "Vain liitetyt koodit",
        "associatedOnlyHelp": "Omistetut koodit, jotka eivät ole alkuperäisiä laukaisuankkureita",
        "stateLearning": "Tilan oppiminen",
        "stateLearningDescription": "Oven tilan ryhmät, semantiikka ja siirtymän todisteet.",
        "stateKind": "Tilan laji",
        "learningStatus": "Oppimisen tila",
        "semanticMapping": "Semanttinen kartoitus",
        "mappingReady": "Kartoitus valmis",
        "mappingSource": "Kartoituksen lähde",
        "transitions": "Siirtymät",
        "longIdleResolutions": "Pitkän joutilaisuuden ratkaisut",
        "bucketA": "Signaali A",
        "bucketAHelp": "Nykyisen tilan ryhmä A",
        "bucketB": "Signaali B",
        "bucketBHelp": "Nykyisen tilan ryhmä B",
        "seedBucketA": "Siemenryhmä A",
        "seedBucketAHelp": "Alkuperäiset A-puolen pariutussiemenet",
        "seedBucketB": "Siemenryhmä B",
        "seedBucketBHelp": "Alkuperäiset B-puolen pariutussiemenet",
        "noStateTitle": "Ei pysyvää tilamallia",
        "noStateDescription": "Tämä anturi ei tällä hetkellä tarjoa pysyvää tilamallia.",
        "diagnosticsSummary": "Diagnostiikan yhteenveto",
        "diagnosticsSummaryDescription": "Yksinkertainen yhteenveto syvemmistä suoritusaikaisista signaaleista. Täydet erittelyt ovat Diagnostiikassa.",
        "anomaliesDetected": "Havaitut poikkeamat",
        "recognitionSuppressions": "Tunnistuksen vaimennukset",
        "sliceEmptyCount": "Tyhjien siivujen määrä",
        "advancedDiagnostics": "Edistynyt diagnostiikka",
        "availableInDiagnostics": "Saatavilla Diagnostiikassa",
        "viewDiagnostics": "Näytä diagnostiikka",
        "codes": "Koodit",
        "codesDescription": "Vain luku -omistajuus- ja laukaisukoodiryhmät.",
        "primarySignatureCodes": "Ensisijaiset / allekirjoituskoodit",
        "primarySignatureHelp": "Ensisijaiset omistajuusankkurit",
        "baseline": "Perustaso",
        "baselineHelp": "Omistetut perustason koodit",
        "triggerCapable": "Laukaisukykyinen",
        "triggerCapableInitialHelp": "Alkuperäiset laukaisuankkurit",
        "secondaryAssociated": "Toissijaiset / liitetyt",
        "secondaryAssociatedHelp": "Omistetut ei-laukaisevat koodit",
        "editPairedCodes": "Muokkaa pariutettuja koodeja",
        "actionsDescription": "Turvalliset, arkaluonteiset ja vaaralliset huoltotoimet.",
        "safe": "Turvallinen",
        "sensitive": "Arkaluonteinen",
        "dangerous": "Vaarallinen",
        "saveNameType": "Tallenna nimi/tyyppi",
        "resetLearning": "Nollaa oppiminen",
        "resetLearningAndOverride": "Nollaa oppiminen ja tyhjennä ohitus",
        "deleteSensor": "Poista anturi",
        "openClosedOverride": "Auki / kiinni -ohitus",
        "needsBothSides": "Tarvitsee ensin sekä A- että B-oven puolen",
        "mappingConfidence": "Luotettavuus {{confidence}} - {{reason}}",
        "unmapped": "kartoittamaton",
        "swap": "Vaihda",
        "automatic": "Automaattinen",
        "lastSeen": "Viimeksi nähty",
        "primaryCodes": "Ensisijaiset koodit",
        "secondaryCodes": "Toissijaiset koodit",
        "acceptedValues": "Hyväksytyt arvot"
      },
      "codeList": {
        "none": "Ei mitään",
        "codes": "Koodit",
        "copied": "{{title}} kopioitu"
      },
      "signature": {
        "title": "Muokkaa pariutettuja koodeja",
        "warning": "Allekirjoitusmuutokset voivat rikkoa tunnistuksen, mitätöidä opitun käyttäytymisen ja saattavat vaatia oppimisen nollauksen jälkeenpäin.",
        "currentSignature": "Nykyinen allekirjoitus",
        "currentBaseline": "Nykyinen perustaso",
        "currentTriggerCodes": "Nykyiset laukaisukykyiset koodit",
        "proposedSignature": "Ehdotettu allekirjoitus",
        "added": "Lisätty",
        "removed": "Poistettu",
        "validation": "Validointi",
        "valid": "Allekirjoitus näyttää kelvolliselta",
        "invalid": "Allekirjoitus ei voi olla tyhjä",
        "likelyConflicts": "Todennäköiset ristiriidat",
        "exact": "täsmälleen sama",
        "overlap": "päällekkäinen",
        "acknowledge": "Ymmärrän, että tämä voi rikkoa tunnistuksen",
        "typeUpdate": "Kirjoita UPDATE jatkaaksesi",
        "saveCodes": "Tallenna koodit",
        "discardConfirm": "Hylätäänkö tallentamattomat allekirjoitusmuutokset?"
      },
      "time": {
        "never": "Ei koskaan",
        "none": "Ei mitään",
        "noRecentActivity": "Ei viimeaikaista toimintaa",
        "justNow": "Juuri nyt",
        "secondsAgo": "{{count}} s sitten",
        "secondsAgo_one": "{{count}} s sitten",
        "minutesAgo": "{{count}} min sitten",
        "minutesAgo_one": "{{count}} min sitten",
        "hoursAgo": "{{count}} t sitten",
        "hoursAgo_one": "{{count}} t sitten"
      },
      "warnings": {
        "mappingPending": {
          "label": "Auki/kiinni ei vielä tiedossa",
          "description": "Tämä anturi vaatii vielä tarkistuksen, ennen kuin RUBISE voi luokitella sen RF-toiminnan täysin.",
          "effect": "Anturi voi olla tunnistettu, mutta osaan sen käyttäytymisestä ei ehkä vielä voi luottaa.",
          "recommendedAction": "Avaa Anturit ja tarkista anturin kartoitus."
        },
        "modeBlocked": {
          "label": "Tila esti",
          "description": "Tämän anturin toiminta on estetty yhdessä tai useammassa hälytystilassa.",
          "effect": "Toimintaa voidaan ohittaa tiloissa, joissa anturi ei saa laukaista.",
          "recommendedAction": "Tarkista anturin tila-asetukset ja vyöhykemääritykset."
        },
        "suppressed": {
          "label": "Vaimennettu",
          "description": "Tämän anturin toiminta on tällä hetkellä vaimennettu RF Bridgen turvasäännöillä.",
          "effect": "Vaimennettua toimintaa ei ylennetä luotetuksi laukaisimeksi.",
          "recommendedAction": "Avaa Diagnostiikka ja tarkista viimeaikainen RF-toiminta ennen käyttäytymisen muuttamista."
        },
        "needsReview": {
          "label": "Vaatii tarkistuksen",
          "description": "Tällä anturilla on opittua käyttäytymistä tai metatietoja, jotka tulisi tarkistaa.",
          "effect": "RUBISE voi jatkaa toimintaansa, mutta anturia ei ehkä ole luokiteltu optimaalisesti.",
          "recommendedAction": "Avaa Anturit ja varmista anturin tyyppi, huone ja laukaisukäyttäytyminen."
        },
        "noTriggerAnchor": {
          "label": "Ei laukaisuankkuria",
          "description": "RUBISE ei ole tunnistanut tälle anturille luotettua laukaisukykyistä RF-koodia.",
          "effect": "Anturi ei ehkä pysty laukaisemaan hälytystä, ennen kuin luotettava koodi on opittu.",
          "recommendedAction": "Laukaise anturi normaalisti tai pariuta se uudelleen, jotta RUBISE oppii oikean koodin."
        },
        "common": {
          "whatItMeans": "Mitä se tarkoittaa:",
          "effect": "Vaikutus:",
          "recommendedAction": "Mitä tehdä:"
        },
        "anomaly": {
          "label": "Poikkeama",
          "description": "Tämä anturi lähettää RF-koodeja, jotka eivät vastaa sen tavallista opittua käyttäytymistä.",
          "effect": "Jotkin koodit voivat edustaa peukalointia, palautusta, tilaa tai laitekohtaisia signaaleja.",
          "recommendedAction": "Tarkista Diagnostiikka ja päätä, pitäisikö lisäkoodien pysyä vain liitettyinä vai ylennetäänkö ne toistuvien todisteiden jälkeen."
        },
        "override": {
          "label": "Ohitus",
          "description": "Tällä anturilla on manuaalisia asetuksia, jotka ohittavat opitun RF Bridgen käyttäytymisen.",
          "effect": "Manuaaliset valinnat ovat automaattista oppimista tärkeämpiä.",
          "recommendedAction": "Tarkista anturi, jos ohitusta ei enää tarvita."
        },
        "sliceEmpty": {
          "label": "Tyhjä siivu",
          "description": "RUBISE ei voinut johtaa viimeaikaisesta RF-toiminnasta käyttökelpoista aktivointisiivua.",
          "effect": "Oppimisella ja diagnostiikalla voi olla vähemmän todisteita tästä anturista.",
          "recommendedAction": "Laukaise anturi uudelleen ja tarkista Diagnostiikka, jos varoitus säilyy."
        },
        "codeEvidence": {
          "label": "Koodin todisteet",
          "description": "Tällä anturilla on RF-koodin todisteita, jotka eivät vielä ole tarpeeksi vahvoja automaattiseen ylentämiseen.",
          "effect": "RUBISE pitää koodin varovaisena, kunnes toistuva toiminta vahvistaa sen roolin.",
          "recommendedAction": "Käytä anturia normaalisti ja tarkista, pitäisikö koodin pysyä vain liitettynä."
        }
      },
      "status": {
        "idle": "Joutilas",
        "success": "Onnistui",
        "failed": "Epäonnistui",
        "duplicate": "Kaksoiskappale",
        "latestOutcome": "Viimeisin pariutuksen tulos",
        "warning": "Varoitus",
        "review": "Vaatii tarkistuksen",
        "confirm": "Vahvista"
      },
      "warningFilters": {
        "override": "Ohitus",
        "mapping_pending": "Auki/kiinni ei vielä tiedossa",
        "suppressed": "Vaimennettu",
        "mode_blocked": "Tila esti",
        "unresolved": "Ratkaisematon",
        "no_trigger_anchor": "Ei laukaisuankkuria",
        "anomaly": "Poikkeama",
        "needs_review": "Vaatii tarkistuksen",
        "slice_empty": "Tyhjä siivu",
        "code_evidence": "Koodin todisteet"
      },
      "sort": {
        "name": "Nimi",
        "activity": "Toiminta",
        "type": "Tyyppi",
        "created": "Luotu"
      },
      "sensors": {
        "description": "Hae, suodata ja tarkastele pariutettuja antureita.",
        "searchPlaceholder": "Hae nimellä, tunnuksella tai koodeilla",
        "type": "Tyyppi",
        "warning": "Varoitus",
        "sort": "Järjestä",
        "liveViewOpen": "Live-näkymä auki",
        "resetFilters": "Nollaa suodattimet",
        "filtersActive": "Suodattimet käytössä",
        "clearFilters": "Tyhjennä suodattimet",
        "activeSearch": "Haku: {{value}}",
        "activeType": "Tyyppi: {{value}}",
        "activeWarning": "Varoitus: {{value}}",
        "noMatch": "Mikään anturi ei vastaa nykyisiä suodattimia",
        "noMatchDescription": "Yritä tyhjentää haku- tai varoitussuodattimet.",
        "backToSensors": "Takaisin antureihin",
        "empty": {
          "title": "Pariutettuja RF-antureita ei ole vielä",
          "description": "Aloita pariutus opettaaksesi uuden RF-oven, PIR-, kaukosäädin- tai tuntemattoman anturin."
        },
        "details": {
          "triggerCapableCodes": "Laukaisukykyiset koodit",
          "triggerCapableDescription": "Koodit, joihin luotetaan tämän RF-anturin aktivoinnissa.",
          "associatedCodes": "Liitetyt laukaisemattomat koodit",
          "associatedDescription": "Tähän anturiin liittyvät koodit, kuten peukalointi, valvonta, tila tai tuntemattomat toissijaiset signaalit. Nämä eivät laukaise hälytystä.",
          "unresolvedAnomalies": "Ratkaisemattomat poikkeamat",
          "noAssociatedCodes": "Ei liitettyjä laukaisemattomia koodeja.",
          "noUnresolvedAnomalies": "Ei ratkaisemattomia poikkeamia."
        },
        "lifecycleRemovedTitle": "Poistetut RF-anturit",
        "lifecycleRemovedBody": "RF Bridge säilyttää nämä tietueet, jotta ne voidaan palauttaa turvallisesti. Palautetut anturit pysyvät pois käytöstä.",
        "lifecycleSuppressedTitle": "Estetyt RF-allekirjoitukset",
        "lifecycleSuppressedBody": "Unohda estetty allekirjoitus, jotta sama RF-laite voidaan parittaa uudelleen."
      },
      "pairing": {
        "control": "Pariutuksen hallinta",
        "controlDescription": "Käynnistä pariutusikkuna ja seuraa sen nykyistä tilaa.",
        "window": "Pariutusikkuna",
        "windowHelp": "Oletus on {{defaultSeconds}} s. Voit valita istuntokohtaisen ikkunan väliltä {{minSeconds}}–{{maxSeconds}} s.",
        "finalizing": "Viimeistellään - hyväksytään myöhäisiä purskeita {{seconds}} s ajan",
        "active": "Pariutus aktiivinen - {{remaining}} s jäljellä {{window}} s ikkunasta",
        "notRunYet": "Pariutusta ei ole vielä suoritettu.",
        "manualAdd": "Lisää anturi manuaalisesti",
        "manualAddDescription": "Vain edistyneille tarkoitettu vaihtoehto anturin lisäämiseen suoraan tunnetuista koodeista.",
        "optionalDisplayName": "Valinnainen näyttönimi",
        "typeOverride": "Tyypin ohitus",
        "unknownUnset": "Tuntematon / asettamatta",
        "signatureCodes": "Allekirjoituskoodit",
        "signaturePlaceholder": "Yksi koodi riviä kohti tai pilkuilla erotettuna",
        "signatureHelp": "Lisää vain omistetut allekirjoituskoodit. Anturin tunnus luodaan automaattisesti.",
        "result": "Pariutuksen tulos",
        "resultDescription": "Viimeisin pariutuksen tulos ja omistetut koodiryhmät.",
        "diagnostics": "Pariutuksen diagnostiikka",
        "diagnosticsDescription": "Voittajan valinta ja pariutusprofiilin yhteenveto.",
        "summaryMode": "Tila",
        "summaryWinnerReject": "Voittaja / hylätty",
        "summaryCoverage": "Kattavuus",
        "summaryMargin": "Marginaali",
        "stateAnchorPrimaryCodes": "Tila-ankkurin ensisijaiset koodit",
        "familyAuxiliaryCodes": "Perheen apukoodit",
        "companionOnlyCodes": "Vain liitännäiskoodit",
        "rawPairingProfile": "Raaka pariutusprofiili",
        "lastCreated": "Viimeisin pariutus loi {{sensor}}",
        "lastDuplicate": "Viimeisin pariutus vastasi olemassa olevaa anturia.",
        "lastFailed": "Viimeisin pariutus epäonnistui: {{reason}}",
        "pairedWithAuxiliary": "Pariutettu apukoodeilla",
        "pairedAsDoorFamilySensor": "Pariutettu ovi-perheen anturina",
        "pairedAsSimpleSensor": "Pariutettu yksinkertaisena anturina",
        "matchedExistingSensor": "Vastasi olemassa olevaa anturia {{sensor}}",
        "failedGeneric": "Pariutus epäonnistui.",
        "openSensor": "Avaa anturi",
        "openExistingSensor": "Avaa olemassa oleva anturi",
        "pairAnother": "Pariuta toinen",
        "openDiagnostics": "Avaa diagnostiikka",
        "title": "Pariuta RF-anturi",
        "description": "Avaa tilapäinen oppimisikkuna ja laukaise yksi RF-anturi.",
        "disabled": "Pariutus ei ole käytettävissä, kun RF Bridge on pois käytöstä.",
        "status": {
          "idle": "Joutilas",
          "listening": "Kuunnellaan",
          "success": "Onnistui",
          "failed": "Epäonnistui",
          "duplicate": "Kaksoiskappale"
        },
        "profile": {
          "title": "Mitä pariutat?",
          "auto": {
            "label": "Automaattinen / älykäs tunnistus",
            "description": "RUBISE analysoi RF-toiminnan ja päättää parhaan anturimallin automaattisesti. Tämä on oletus ja toimii hyvin useimmille antureille."
          },
          "doorContact": {
            "label": "Ovi- / kontaktianturi",
            "description": "Käytä auki/kiinni-antureille, kuten ovet, ikkunat, portit, vetolaatikot tai kontaktianturit. RUBISE vaatii todisteen molemmista tiloista ennen tallentamista luotettuna ovianturina."
          },
          "pirMotion": {
            "label": "PIR- / liiketunnistin",
            "description": "Käytä liiketunnistimille. RUBISE odottaa toistuvaa liiketyylistä aktivointia ilman pysyviä auki/kiinni-tiloja."
          },
          "remoteOther": {
            "label": "Kaukosäädin / painike / muu",
            "description": "Käytä kaukosäätimille, paniikkipainikkeille, ovikelloille, kertalaukaisuantureille tai tuntemattomille RF-laitteille. RUBISE välttää käsittelemästä tätä ovi-/kontaktianturina, ellet myöhemmin tarkista sitä."
          }
        },
        "instructions": {
          "auto": "Käytä olemassa olevaa automaattista pariutuslogiikkaa. Paras, kun olet epävarma tai anturilla on epätavallinen RF-käyttäytyminen.",
          "doorContact": "Suorita ovi-/kontaktiantureille pariutuksen aikana 3 täyttä avaus-/sulkemissykliä. Odota 2–3 sekuntia jokaisen liikkeen välillä, jotta RUBISE voi erottaa tilat selvästi.\n\nEsimerkki:\nAvaa -> odota 2–3 s -> Sulje -> odota 2–3 s -> Avaa -> odota 2–3 s -> Sulje -> odota 2–3 s -> Avaa -> odota 2–3 s -> Sulje\n\nÄlä pariuta ovianturia vain yhdellä liikkeellä. RUBISE tarvitsee molemmat tilat, jotta sitä voi turvallisesti käyttää ovi-/kontaktianturina.",
          "pirMotion": "Laukaise liiketunnistin useita kertoja pariutuksen aikana. Odota muutama sekunti laukaisujen välillä, jos anturilla on jäähtymisaika.",
          "remoteOther": "Käytä tätä kaukosäätimille, painikkeille, ovikelloille, paniikkipainikkeille tai RF-laitteille, jotka eivät edusta pysyvää auki/kiinni-tilaa."
        },
        "lastNeedsReview": "Viimeisin pariutus vaatii tarkistuksen: {{reason}}",
        "confirm": {
          "title": "Uusi RF-anturi löytyi",
          "detectedType": "Havaittu tyyppi",
          "expectedProfile": "Odotettu profiili",
          "triggerCapableCodes": "Laukaisukykyiset koodit",
          "nonTriggeringCodes": "Vain liitetyt / laukaisemattomat koodit",
          "stateMapping": "Auki/kiinni-tilan kartoitus",
          "warnings": "Varoitukset"
        },
        "review": {
          "title": "Pariutus vaatii tarkistuksen"
        },
        "validation": {
          "autoMode": "Automaattinen tila säilytti olemassa olevan pariutuskäyttäytymisen.",
          "guidedConfirmRequired": "Tarkista havaittu RF-anturi ennen tallentamista.",
          "doorTwoStateConfirmed": "Ovi-/kontaktipariutus löysi luotettavan todisteen molemmille tiloille.",
          "pirStatelessTriggerConfirmed": "Liiketyylinen pariutus löysi luotettavan laukaisutodisteen.",
          "remoteStatelessTriggerConfirmed": "Kaukosäädin-/painikepariutus löysi luotettavan laukaisutodisteen.",
          "doorMissingSecondState": "Ovipariutus on keskeneräinen. RUBISE havaitsi vain yhden luotettavan oven tilan, joten sitä ei tallennettu luotettuna ovi-/kontaktianturina.",
          "doorSemanticMappingAmbiguous": "Oven tilan kartoitus on epäselvä. Vahvista auki/kiinni-puolet, ennen kuin luotat tähän ovi-/kontaktianturina.",
          "doorSecondSideOnlyAnomaly": "Toinen oven puoli ilmeni vain poikkeamana tai laukaisemattomana todisteena.",
          "doorNoTriggerAnchor": "Ovipariutus ei löytänyt laukaisukykyistä ankkurikoodia.",
          "pirLooksTwoState": "Tämä näyttää enemmän ovi-/kontaktianturilta kuin PIR-liiketunnistimelta.",
          "pirNoReliableTrigger": "PIR-pariutus ei löytänyt luotettavaa laukaisukoodia.",
          "remoteLooksTwoState": "Tämä näyttää enemmän ovi-/kontaktianturilta kuin kaukosäädin-/painikelaitteelta.",
          "ownerConflict": "Pariutus löysi koodeja, jotka näyttävät kuuluvan toiselle anturille.",
          "duplicateSensor": "Pariutus vastasi olemassa olevaa anturia.",
          "notEnoughEvidence": "Pariutus ei kerännyt tarpeeksi luotettavaa RF-todistusaineistoa."
        },
        "actions": {
          "tryAgain": "Yritä pariutusta uudelleen",
          "saveAsUnknown": "Tallenna tuntemattomana / tilattomana anturina",
          "saveForReview": "Tallenna vain tarkistusta varten",
          "confirmSave": "Vahvista tallennus",
          "saveAsPirAnyway": "Tallenna silti PIR:nä",
          "saveAsRemoteAnyway": "Tallenna silti kaukosäätimenä/painikkeena"
        },
        "lastPendingConfirmation": "Viimeisin pariutus on valmis vahvistettavaksi: {{reason}}",
        "sharedCodesWarning": "Myös toisen anturin käyttämä: {{codes}}. Nämä koodit eivät koskaan laukaise tätä anturia.",
        "openSettings": "Avaa RF-asetukset",
        "signalsHeard": "Kuultuja signaaleja: {{count}}",
        "failure": {
          "noSignal": "RUBISE ei kuullut signaalia. Tarkista, että RF-moduuli on verkossa, siirrä anturi lähemmäs ja yritä uudelleen.",
          "tooFew": "RUBISE ei kuullut tarpeeksi selviä signaaleja. Laukaise anturi 3–4 kertaa muutaman sekunnin välein ja yritä uudelleen."
        },
        "doorNow": {
          "question": "Onko ovi juuri nyt auki vai kiinni?",
          "help": "Näin RUBISE tietää, mikä signaali tarkoittaa avaamista, eikä oven sulkeminen koskaan näytä avaamiselta.",
          "notSure": "En ole varma",
          "savedOpen": "Tallennettu: ovi on auki.",
          "savedClosed": "Tallennettu: ovi on kiinni."
        }
      },
      "actions": {
        "startPairing": "Aloita pariutus",
        "openSensors": "Avaa anturit",
        "openImportExport": "Avaa tuonti / vienti",
        "openDiagnostics": "Avaa diagnostiikka",
        "openLiveView": "Avaa live-näkymä",
        "openSystemSettings": "Avaa RF Bridgen asetukset",
        "openDiagnosticsFiltered": "Avaa Diagnostiikka",
        "openSensorsFiltered": "Avaa Anturit",
        "openSensor": "Avaa anturi",
        "dismissAllAnomalies": "Hylkää kaikki poikkeamat",
        "openSettings": "Avaa asetukset"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Tarjoa RF Bridgen binary sensorit",
          "description": "Luo Home Assistant binary_sensor -entiteetit integroiduille RF Bridgen antureille. Kytke tämä pois, jos haluat RUBISEn hallitsevan RF-antureita vain sisäisesti.",
          "warningDuplicateAvoidance": "RF Bridgen anturit pysyvät hallittuina RF Bridge -välilehdellä kummassakin tapauksessa. Poista tarjonta käytöstä välttääksesi päällekkäiset Home Assistant binary_sensor -rivit."
        },
        "title": "RF Bridgen asetukset",
        "status": {
          "title": "Suoritusympäristön tila",
          "description": "Vain luku -tila integroidulle suoritusympäristölle, ulkoisten yhteensopivuustapahtumien lähetykselle, pariutetuille antureille ja säilytetyille purskeille."
        },
        "pairing": {
          "title": "Pariutus ja säilytys",
          "description": "Säädä oppimisikkunaa, myöhäisten purskeiden turva-aikaa ja diagnostiikkapurskeiden kapasiteettia."
        },
        "runtime": {
          "title": "Suoritusympäristö ja ulkoiset integraatiot",
          "description": "Ohjaa integroitua vastaanottoa, ulkoisten yhteensopivuustapahtumien lähetystä ja valinnaisia Home Assistant -entiteettejä."
        },
        "description": "Määritä integroitu RF-vastaanotto, ulkoisten yhteensopivuustapahtumien lähetys, pariutusikkunat ja säilytetty diagnostiikkakapasiteetti."
      },
      "disabled": {
        "title": "RF Bridge on pois käytöstä",
        "description": "Tallennetut RF-anturit ja diagnostiikka pysyvät käytettävissä. Pariutus ja live-vastaanotto vaativat integroidun RF Bridgen suoritusympäristön käyttöönoton."
      },
      "codeKinds": {
        "batteryLow": "Paristo vähissä",
        "tamper": "Peukalointi",
        "supervision": "Valvonta",
        "status": "Tilakoodi",
        "unknownSecondary": "Tuntematon toissijainen koodi",
        "other": "Muu koodi",
        "associated": "Liitetty koodi",
        "trigger": "Laukaisukoodi",
        "unknownCompanion": "Tuntematon liitännäiskoodi",
        "possibleCompanion": "Mahdollinen liitännäiskoodi",
        "possibleStatusCompanion": "Mahdollinen tila-/liitännäiskoodi",
        "possibleBatteryStatusCompanion": "Mahdollinen paristo-/tilaliitännäinen",
        "possibleTamperStatusCompanion": "Mahdollinen peukalointi-/tilaliitännäinen"
      },
      "help": {
        "actions": {
          "openPairing": "Avaa Pariutus",
          "openSensors": "Avaa Anturit",
          "openDiagnostics": "Avaa Diagnostiikka",
          "openSystem": "Avaa Järjestelmäasetukset",
          "openImportExport": "Avaa Tuonti / vienti"
        },
        "registry": {
          "services": "RF Bridgen palvelut",
          "sensorTypes": "Hallitut RF-anturityypit",
          "warningCategories": "Diagnostiikan varoitusluokat",
          "compatibilityEvents": "Valinnaiset yhteensopivuustapahtumat",
          "pairingProfiles": "Tämän version tukemat pariutusprofiilit",
          "anomalyActions": "Käytettävissä olevat poikkeamien tarkistustoiminnot"
        },
        "sections": {
          "setup": {
            "title": "Alkuasennus",
            "points": {
              "1": "Yhdistä ja validoi vastaanotin tai ESPHome-silta Home Assistantissa.",
              "2": "Ota Integroitu RF Bridge käyttöön Järjestelmäasetuksissa.",
              "3": "Valitse, käsitelläänkö erilliset yhteensopivuustapahtumat migraation aikana.",
              "4": "Vältä päällekkäisten auktoritatiivisten putkien ajamista, jotka vastaanottavat saman kehyksen kahdesti.",
              "5": "Avaa Diagnostiikka ja varmista, että havaintoja saapuu, ennen kuin aloitat pariutuksen."
            },
            "summary": "Ota käyttöön yksi auktoritatiivinen suoritusympäristö ja varmista puhdas RF-vastaanotto.",
            "intro": "Aloita laitteiston vastaanotosta, ota sitten käyttöön integroitu hallinta ja pariuta hälytysanturit vasta sen jälkeen."
          },
          "pairing": {
            "title": "Pariutusopas",
            "points": {
              "1": "Ovikontakti: aloita suljettuna, käynnistä Ovikontaktin pariutus ja avaa ja sulje se sitten useita kertoja.",
              "2": "PIR: anna sen asettua, käynnistä PIR-liiketunnistimen pariutus ja luo sitten useita erillisiä liikeaktivaatioita.",
              "3": "Kaukosäädin: käynnistä Kaukosäädin / Muu -pariutus ja paina vain haluttua painiketta toistuvasti.",
              "4": "Tarkista ensisijaiset laukaisukoodit ja toissijaiset/tilatodisteet ennen vahvistamista.",
              "5": "Kaksoiskappaleen allekirjoitus hylätään, koska yksi RF-identiteetti ei voi turvallisesti kuulua kahdelle tietueelle.",
              "6": "Jos tallenne on kohinainen tai epäselvä, peruuta ja toista sen sijaan, että pakottaisit kartoituksen."
            },
            "summary": "Tallenna tarkoituksellisia, toistettuja fyysisiä toimia rajatun pariutusikkunan sisällä.",
            "intro": "Pariuta yksi laite kerrallaan hiljaisessa RF-ympäristössä ja käytä vastaavaa profiilia."
          },
          "troubleshooting": {
            "title": "Vianmääritys",
            "summary": "Paikanna viat tarkistamalla kuljetus, omistajuus, oppiminen ja käytäntö järjestyksessä.",
            "points": {
              "1": "Ei toimintaa: tarkista vastaanottimen virta, lokit, taajuus, protokollatuki, antenni ja vastaanoton asetukset.",
              "2": "Pariutus ei löydä mitään: siirry lähemmäs, lisää tarkoituksellisia toistoja ja vähennä lähistön RF-liikennettä.",
              "3": "Kaksoiskappale hylätty: etsi olemassa oleva omistaja sen sijaan, että loisit toisen tietueen.",
              "4": "Tunnistettu mutta ei hälytystä: tarkista laukaisuvaltuus, anturin käyttöönotto, vyöhyke, tila ja hälytyksen nykyinen tila.",
              "5": "Väärä auki/kiinni-tila: toista puhdas suuntatestaus ja tarkista kartoituksen todisteet.",
              "6": "Liikaa poikkeamia: tarkista vastaanottimen kohina ja laitteiston sijoitus ennen koodien manuaalista luokittelua."
            },
            "intro": "Aloita vastaanottimesta ja etene putkea eteenpäin sen sijaan, että muuttaisit useita asetuksia kerralla."
          },
          "esphome": {
            "title": "Suhde ESPHomeen",
            "points": {
              "1": "Käytä dokumentoitua RUBISEn RF-vastaanottopalvelua tai tuettua tapahtumasiltaa.",
              "2": "Pidä salaisuudet ESPHomen/Home Assistantin asetuksissa, älä koskaan RF-diagnostiikassa tai -viennissä.",
              "3": "Validoi luotu ESPHome YAML ennen flashausta ja testaa vastaanotto ennen hälytysvyöhykkeiden käyttöönottoa."
            },
            "summary": "ESPHome voi kuljettaa RF-havaintoja; RUBISE pysyy tunnistuksen auktoriteettina.",
            "intro": "ESPHome-vastaanotin voi tarjota tallennettua dataa Home Assistantille ja RUBISElle omistamatta hälytyspäätöksiä."
          },
          "what": {
            "title": "Mitä RF Bridge tekee",
            "summary": "Yhdistä yleiset 433 MHz:n anturit RUBISEn hallittuun hälytysputkeen.",
            "points": {
              "1": "Käytä sitä yhteensopivien ovikontaktien, PIR-liiketunnistimien, kaukosäätimien ja vastaavien yksisuuntaisten RF-laitteiden kanssa.",
              "2": "RF on usein todentamatonta ja yksisuuntaista. Käsittele sitä hälytyksen tulona, ei henkilöllisyyden todisteena.",
              "3": "RF Bridge ei korvaa käyttäjiä, vyöhykkeitä, tiloja, Anturienhallintaa eikä hälytyksen tilakonetta."
            },
            "intro": "Integroitu RF Bridge vastaanottaa radiohavaintoja, ryhmittelee purskeet, tunnistaa pariutetut laitteet ja lähettää normalisoitua anturitoimintaa."
          },
          "sensorManagement": {
            "title": "RF-anturien hallinta",
            "points": {
              "1": "Pariutettu RF-anturitietue tallentaa tunnistus- ja oppimismetatiedot.",
              "2": "Anturienhallinnan tietue ohjaa nimeä, tyyppiä, käyttöönottotilaa, vyöhykettä ja hälytyskäyttäytymistä.",
              "3": "Valinnainen Home Assistantin binary_sensor on mukavuusprojektio, ei RF:n totuuden lähde.",
              "4": "Yhden kerroksen poistaminen tai käytöstä poistaminen ei tarkoita, että kaikki muut kerrokset poistettiin."
            },
            "summary": "Tunne ero pariutettujen RF-tietueiden, hallittujen anturien ja HA-entiteettien välillä.",
            "intro": "RF Bridgen rekisteri omistaa radioidentiteetin; Anturienhallinta omistaa hälytykseen liittyvän asetuksen."
          },
          "edgeCases": {
            "title": "Tärkeitä reunatapauksia",
            "points": {
              "1": "Yksi fyysinen toiminto luo yleisesti monta kaksoiskehystä; purskeiden vaimennus on odotettua.",
              "2": "Paristo- tai valvontakehyksiä voi saapua ilman käyttäjän toimintaa.",
              "3": "Kadonnut sulkemiskehys voi jättää projisoidun kontaktin tilan vanhentuneeksi seuraavaan havaintoon asti.",
              "4": "Kahdelle päällekkäisiä tunnisteita käyttävälle laitteelle ei saa antaa ristiriitaista omistajuutta.",
              "5": "Häirintä, uudelleentoisto, häiriöt tai tyhjä paristo voivat estää luotettavan vastaanoton."
            },
            "intro": "Yksinkertaisilla RF-laitteilla on todellisia rajoituksia, joita asetukset eivät voi täysin poistaa.",
            "summary": "Varaudu kaksoiskehyksiin, paristoviesteihin, häiriöihin ja yksisuuntaiseen tilan epävarmuuteen."
          },
          "security": {
            "title": "Tietoturva ja yksityisyys",
            "points": {
              "1": "Älä käytä RF-kaukosäädintä tai -anturia ainoana tunnistustekijänä arkaluonteiseen virityksen poiston valtuutukseen.",
              "2": "Käytä PIN-koodia, tagia tai muita hallittuja tunnisteita RUBISEn tavallisen valtuutusputken kautta.",
              "3": "Älä koskaan julkaise raakoja RF-koodeja, tunnisteita, PIN-koodeja tai kotitalouden allekirjoituksia kuvakaappauksissa tai julkisissa lokeissa.",
              "4": "Rajoita yhteensopivuustapahtumien näkyvyyttä ja suojaa Home Assistantin, MQTT:n, ESPHomen ja verkon käyttöoikeudet.",
              "5": "Pidä testattu varmuuskopio ja tarkista epätavallinen RF-toiminta, ennen kuin luotat uusiin kartoituksiin."
            },
            "intro": "Useimmat edulliset 433 MHz:n anturit eivät tarjoa vahvaa todennusta tai luottamuksellisuutta.",
            "summary": "Käsittele RF:ää havaittavana, toistettavana syötteenä ja pidä arkaluonteiset todisteet poissa tavallisesta käyttöliittymästä."
          },
          "frequency": {
            "title": "433 MHz:n yhteensopivuus",
            "summary": "Pelkkä taajuus ei takaa protokollan yhteensopivuutta.",
            "points": {
              "1": "Varmista laitteen taajuus ja paikalliset radiosäädökset ennen laitteiston ostamista.",
              "2": "Salattuja, vaihtuvakoodisia, kaksisuuntaisia tai suljettuja tuotteita ei välttämättä voi opettaa.",
              "3": "Kantama riippuu antenneista, seinistä, häiriöistä, paristoista ja vastaanottimen sijoituksesta."
            },
            "intro": "Vastaanottimen on tuettava fyysisen anturin tuottamaa modulaatiota ja protokollaa."
          },
          "zonesModes": {
            "title": "Vyöhykkeet ja viritystilat",
            "points": {
              "1": "Määritä hallittu anturi haluttuun vyöhykkeeseen pariutuksen jälkeen.",
              "2": "Sisällytä tai jätä pois kyseinen vyöhyke jokaisessa viritystilassa harkitusti.",
              "3": "Käytä live-toimintaa ja hallittua viritystestiä koko polun varmistamiseen."
            },
            "summary": "Tunnistus tapahtuu ensin; nykyinen hälytyskäytäntö päättää seurauksen.",
            "intro": "Kelvollinen RF-aktivointi voidaan tarkoituksella estää vyöhyke- ja tila-asetuksilla."
          },
          "architecture": {
            "title": "Miten data tavoittaa RUBISEn",
            "intro": "RUBISE erottaa radiokuljetuksen tunnistuksesta ja hälytysvaltuutuksesta.",
            "points": {
              "1": "Vastaanotin tallentaa kehyksen ja luotettu integraatio välittää normalisoidun havainnon.",
              "2": "RF Bridge ryhmittelee toistuvat kehykset purskeiksi ja yhdistää ne omistettuun pariutettuun anturiin.",
              "3": "Tunnistettu tapahtuma siirtyy Anturienhallintaan, jossa vyöhyke- ja tilakäytäntö otetaan käyttöön.",
              "4": "Raakojen RF-kehysten ei tule kutsua hälytyssiirtymiä suoraan eikä ohittaa hallittua anturiputkea."
            },
            "summary": "Vastaanotin ESPHomeen tai integraatioon, sitten tunnistus, Anturienhallinta ja hälytyslogiikka."
          },
          "testing": {
            "title": "Turvallisen testauksen tarkistuslista",
            "points": {
              "1": "Pidä hälytyksen viritys poistettuna ja varmista, että vastaanotin näkee fyysisen laitteen.",
              "2": "Pariuta yksi laite ja varmista sen nimi, tyyppi ja allekirjoituksen omistajuus.",
              "3": "Käytä live-toimintaa jokaisen aiotun tilan tai liikeaktivaation testaamiseen.",
              "4": "Varmista, ettei liitännäis-/tilaliikennettä ole merkitty laukaisukykyiseksi.",
              "5": "Määritä oikea vyöhyke ja varmista sisällyttäminen aiottuun viritystilaan.",
              "6": "Suorita hallittu viritystesti niin, että valtuutettu virityksen poistotapa on valmiina."
            },
            "intro": "Onnistunut radiotallenne ei yksin ole kokonaisvaltainen hälytystesti.",
            "summary": "Varmista vastaanotto, tunnistus, käytäntö ja hälytyksen toiminta yksi kerros kerrallaan."
          },
          "diagnostics": {
            "title": "Diagnostiikka ja varoitukset",
            "points": {
              "1": "”Auki/kiinni ei vielä tiedossa” ja puuttuva laukaisuankkuri viittaavat keskeneräiseen oppimiseen.",
              "2": "Tila esti tarkoittaa, että tunnistus onnistui, mutta hälytyskäytäntö esti laukaisun.",
              "3": "Vaimennettu viittaa yleensä kaksoispurskeeseen tai laukaisemattomaan liitännäisliikenteeseen.",
              "4": "Vaatii tarkistuksen, poikkeama ja koodin todisteet vaativat tarkoituksellista ihmisen tulkintaa.",
              "5": "Lataa diagnostiikka tukea varten, mutta käsittele tiedostoa arkaluonteisena kotitalouden metatietona."
            },
            "summary": "Lue todisteita, estoja ja käytäntöesteitä paljastamatta kotitalouden raakoja signaaleja.",
            "intro": "Diagnostiikka selittää tunnistuksen laadun ja sen, miksi havainnosta tuli tai ei tullut aktivointia."
          },
          "sensorBehavior": {
            "title": "Anturin käyttäytyminen ja oppiminen",
            "points": {
              "1": "Ensisijaiset koodit tunnistavat aktivointitodisteen, joka on opittu tarkoituksellisen pariutuksen aikana.",
              "2": "Toissijaiset koodit voivat edustaa paristoa, peukalointia, valvontaa, tilaa tai tuntematonta liitännäisliikennettä.",
              "3": "Oppiminen paranee puhtailla toistetuilla todellisen maailman havainnoilla.",
              "4": "Nollaa oppiminen vain, kun todisteet ovat vanhentuneita tai tarkoituksellinen laitteistomuutos sitä vaatii."
            },
            "summary": "Toistetut havainnot erottavat laukaisutodisteet pariston, peukaloinnin ja valvonnan liikenteestä.",
            "intro": "Monet RF-anturit lähettävät useita toisiinsa liittyviä koodeja; kaikkien omistettujen koodien ei pidä aktivoida hälytystä."
          },
          "doorMapping": {
            "title": "Oven avoin- ja suljettu-kartoitus",
            "summary": "Oven tila vaatii luotettavaa suuntatodistetta.",
            "points": {
              "1": "Käytä pariutuksen aikana tarkoituksellisia avaus- ja sulkemissyklejä ja vältä muiden RF-laitteiden liikuttamista.",
              "2": "”Auki/kiinni ei vielä tiedossa” tarkoittaa, että RUBISE tunnistaa anturin mutta ei tiedä, mikä signaali tarkoittaa avaamista.",
              "3": "Älä pakota tilakartoitusta manuaalisesti yhden havainnon perusteella.",
              "4": "Testaa molemmat siirtymät live-toiminnassa, ennen kuin luotat avoin/suljettu-historiaan."
            },
            "intro": "Pariutettu kontakti voidaan tunnistaa ennen kuin RUBISE tietää varmasti, mikä havainto tarkoittaa avointa tai suljettua."
          },
          "importExport": {
            "title": "Tuonti, vienti ja palautus",
            "summary": "Validoi rekisterin muutokset ennen niiden toteuttamista.",
            "points": {
              "1": "Vie ennen merkittävää RF-rekisterin huoltoa.",
              "2": "Validoi tuonti ja tarkista turvalliset, kaksoiskappale- ja ristiriitaiset allekirjoitukset.",
              "3": "Lisää turvallisesti on varovainen oletus; korvaa ristiriidat ja täysi korvaus vaativat harkitun tarkistuksen.",
              "4": "Tuonnit eivät korvaa hallittua fyysistä testiä palautuksen jälkeen."
            },
            "intro": "Viennit säilyttävät pariutettujen anturien asetukset migraatiota ja palautusta varten; tuonnit voivat olla ristiriidassa nykyisen omistajuuden kanssa."
          },
          "binarySensors": {
            "title": "Valinnaiset Home Assistant binary sensorit",
            "points": {
              "1": "Nämä entiteetit peilaavat hallittua RF-tilaa ja ovat valinnaisia.",
              "2": "Niiden poistaminen käytöstä ei poista RUBISEn sisäistä RF-tunnistusta käytöstä.",
              "3": "Älä syötä projisoitua entiteettiä takaisin RUBISEen kaksoishälytyslähteenä."
            },
            "intro": "RUBISE voi luoda HA binary_sensor -entiteetit integroiduille RF-antureille.",
            "summary": "Tarjoa tunnistetut tilat kojelaudoille ja automaatioille luomatta toista hälytyspolkua."
          },
          "triggerAuthority": {
            "title": "Omistajuus vs. laukaisuvaltuus",
            "points": {
              "1": "Pariutus osoittaa, että koodit kuuluvat yhdelle RF-anturitietueelle.",
              "2": "Laukaisuun kykenevät koodit ovat suppeampi osajoukko, jota aktivointitodiste tukee.",
              "3": "Laukaisemattomat liitännäiskoodit voivat päivittää diagnostiikkaa lähettämättä aktivointia.",
              "4": "Anturin käyttöönotto, vyöhykkeen sisällyttäminen, viritystila, ohitukset ja hälytyksen tila vaikuttavat edelleen."
            },
            "summary": "Tunnistettu koodi ei automaattisesti saa laukaista.",
            "intro": "Liittäminen ei anna laukaisuvaltuutta. RUBISE vaatii nimenomaisen opitun laukaisutodisteen ja tavallisen hälytyskäytännön."
          },
          "compatibility": {
            "title": "Ulkoiset yhteensopivuustapahtumat",
            "summary": "Julkaise validoitu integroitu RF-toiminta automaatioita ja muita integraatioita varten.",
            "points": {
              "1": "Ota lähetys käyttöön vain, kun luotettu automaatio tai integraatio tarvitsee julkisen tapahtumasopimuksen.",
              "2": "Tapahtumien nimet pysyvät vakaina: rf_bridge_burst, rf_bridge_frame, sensor, battery ja pariutustulokset.",
              "3": "Jokainen lähetetty tapahtuma sisältää integroidun alkuperän merkinnät ja normalisoidut kentät.",
              "4": "Käsittele RF-arvoja ja anturitunnuksia yksityisenä kotitalouden telemetriana."
            },
            "intro": "Ulkoiset yhteensopivuustapahtumat ovat valinnaisia vain lähtötapahtumia. RUBISE ei koskaan käsittele ulkoisesti laukaistuja rf_bridge_*-tapahtumia RF-vastaanottona."
          },
          "advanced": {
            "title": "Edistynyt tila ja palveluviite",
            "points": {
              "1": "Käytä palveluita hallittuun vastaanottoon, pariutukseen, vientiin/tuontiin, käynnistysilmoitukseen ja oppimisen nollaukseen.",
              "2": "Palvelukutsut validoivat silti payloadit ja kulkevat RF Bridgen hallinnan kautta.",
              "3": "Vältä allekirjoitusten manuaalista muokkausta, ellet ole tallentanut ja varmentanut fyysistä toimintaa."
            },
            "summary": "Käytä matalan tason työkaluja vain, kun tavallinen ohjattu työnkulku ei riitä.",
            "intro": "Edistynyt tila paljastaa todisteita ja huoltoon liittyviä ohjaimia; se ei höllennä hälytyksen turvasääntöjä."
          },
          "anomalies": {
            "points": {
              "1": "Liitä vain hyvin ymmärretyt peukaloinnin, valvonnan tai tilan todisteet.",
              "2": "Hylkääminen piilottaa tarkistetun poikkeaman; se ei tee koodista laukaisukykyistä.",
              "3": "Poista koodin liitos, kun myöhemmät todisteet osoittavat, ettei se kuulu anturille.",
              "4": "Toista hallittu testaus jokaisen mallimuutoksen jälkeen."
            },
            "intro": "Poikkeamat ovat havaintoja, jotka eivät vielä sovi luotettavasti opittuun malliin.",
            "summary": "Luokittele tai hylkää todisteet ylentämättä niitä vahingossa hälytyslaukaisimeksi.",
            "title": "Poikkeamien tarkistus"
          }
        },
        "backToOverview": "Takaisin yleiskatsaukseen",
        "context": {
          "what": {
            "title": "Onko RF Bridge uusi sinulle?",
            "description": "Tutustu arkkitehtuuriin, alkuasennukseen ja turvarajoihin ennen pariutusta."
          },
          "openGuide": "Avaa aiheeseen liittyvä opas",
          "diagnostics": {
            "title": "Muuta varoitukset turvallisiksi toimiksi",
            "description": "Käytä todisteita ja poikkeamien tarkistusta ilman, että epävarmoja RF-koodeja ylennetään."
          },
          "pairing": {
            "title": "Pariuta harkitulla testisarjalla",
            "description": "Katso anturikohtaiset pariutusvaiheet, odotetut tallenteet ja kaksoiskappaleiden käsittely."
          },
          "sensorManagement": {
            "title": "Ymmärrä omistajuus ja laukaisuvaltuus",
            "description": "Opi, miten pariutetut tietueet, hallitut anturit, vyöhykkeet, tilat ja valinnaiset HA-entiteetit eroavat toisistaan."
          },
          "importExport": {
            "title": "Varmuuskopioi tuomatta vaarallisia ristiriitoja",
            "description": "Tarkista validointi, yhdistämisstrategiat ja se, mitä RF-vienti sisältää."
          },
          "settings": {
            "title": "Määritä integroitu suoritusympäristö",
            "description": "Ota RF-käsittely, yhteensopivuustapahtumat, Home Assistant -entiteetit ja pariutuksen säilytys käyttöön tästä erillisestä asetusnäkymästä."
          }
        },
        "safetyTitle": "Turvaraja",
        "snapshot": {
          "paired": "Pariutetut RF-anturit",
          "binarySensors": "HA binary sensorit",
          "runtime": "Integroitu suoritusympäristö",
          "compatEvents": "Vanhojen tapahtumien lähetys",
          "bursts": "Tallennetut diagnostiikkapurskeet",
          "externalEvents": "Erillisten tapahtumien yhteensopivuus"
        },
        "loading": "Ladataan RF Bridgen opasta...",
        "jumpLabel": "Siirry RF Bridgen ohjeosioon",
        "title": "RF Bridgen asennus- ja turvaopas",
        "snapshotTitle": "Nykyisen asennuksen tilannekuva",
        "snapshotUnavailable": "RF Bridgen live-tilannekuva ei saatavilla",
        "loadFailed": "Ohjenäkymää ei voitu ladata.",
        "snapshotUnavailableHelp": "Opas on edelleen saatavilla. Suoritusaikaisia metatietoja ei voitu ladata, eikä RF-toimintaa muutettu.",
        "snapshotDescription": "Yksityisyyttä suojaavat määrät ja kytkimet nykyisestä RF Bridgen rekisteristä. Raakoja RF-koodeja ei koskaan näytetä täällä.",
        "failureIsolation": "RF Bridgen pariutus, tunnistus ja hälytyksen toiminta eivät ole vaikutuksen alaisia. Yritä opasta uudelleen tai jatka muiden välilehtien käyttöä.",
        "description": "Opi, miten 433 MHz:n laitteet tavoittavat RUBISEn, miten anturit pariutetaan turvallisesti, miten diagnostiikka tulkitaan ja miten testataan heikentämättä hälytyksen suojauksia.",
        "safetySummary": "Raakojen RF-kehysten ei tule ohittaa RF Bridgen pariutus- ja tunnistushallintaa. Pariutus tunnistaa omistajuuden; tavalliset Anturienhallinnan, vyöhykkeen, tilan ja hälytyksen tarkistukset päättävät silti, voiko tapahtuma laukaista.",
        "eventsOutputOnly": "Nämä tapahtumat ovat vain lähteviä. RUBISE ei reagoi muiden järjestelmien lähettämiin rf_bridge_*-tapahtumiin.",
        "eventField": "Kenttä",
        "eventFieldType": "Tyyppi",
        "eventFieldRequired": "Pakollinen"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Yksi näistä RF-koodeista kuuluu jo toiselle anturille, joten sitä ei tallennettu. Avaa kyseinen anturi tai pariuta uudelleen."
      }
    },
    "esphome": {
      "title": "ESPHome-hallinta",
      "yamlBuilder": "YAML-rakentaja",
      "devices": "Hallitut laitteet",
      "managedDevices": "Hallitut ESPHome-laitteet",
      "discoveryResults": "Etsinnän tulokset",
      "relay": "Rele",
      "stateChecker": "Tilantarkistin",
      "alarmPanel": "Hälytyspaneeli",
      "manager": {
        "intro": "Lisää Home Assistantiin jo yhdistettyjä ESPHome-laitteita, määritä niiden RUBISE Home Alarm -rooli ja tarkastele niille luotuja roolikohtaisia palveluita.",
        "discoveryHint": "Etsintä on valinnainen. Havaittuja laitteita ei koskaan hallita, ennen kuin lisäät ne.",
        "discovering": "Etsitään...",
        "discover": "Etsi ESPHome",
        "reloadBridge": "Lataa silta uudelleen",
        "addManually": "Lisää manuaalisesti",
        "noManagedDevices": "Hallittuja ESPHome-laitteita ei ole vielä. Käytä etsintää tai lisää laite manuaalisesti.",
        "discoveryIntro": "ESPHome-laitteet havaitaan Home Assistantin laite-/entiteettirekistereistä. Roolin päättely on varovainen; tarkista tai ohita rooli ennen tallentamista.",
        "noDiscoveryResults": "ESPHome-laitteita ei löytynyt. Voit silti lisätä laitteen manuaalisesti sen ESPHome-solmun/palvelun etuliitteellä.",
        "availableEntities": "Saatavilla olevat entiteetit",
        "alreadyManaged": "Jo hallittu",
        "addDevice": "Lisää hallittu ESPHome-laite",
        "editDevice": "Muokkaa hallittua ESPHome-laitetta",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostiikka",
            "refresh": "Päivitä tila",
            "openBuilder": "Avaa laiteohjelmiston rakentaja",
            "openStage2": "Avaa Vaiheen 2 laiteohjelmisto",
            "reviewUnprotected": "Tarkista suojaamaton tila"
          },
          "permission": {
            "enabled": "Käytössä",
            "disabled": "Pois käytöstä",
            "unknown": "Ei varmennettu"
          },
          "registration": {
            "ready": "Rekisteröity",
            "unknown": "Ei varmennettu",
            "pending": "Rekisteröinti odottaa"
          },
          "labels": {
            "readinessReason": "Valmius",
            "actionRegistration": "Vaaditut toiminnot",
            "haPermission": "HA-toiminnon oikeus",
            "lastManifest": "Viimeisin laiteohjelmiston manifesti"
          },
          "stage": "vaihe {{stage}}",
          "grow": {
            "ready": "Alustettu",
            "unknown": "Ei varmennettu",
            "failed": "Alustus epäonnistui"
          },
          "methods": {
            "unknown": "Ei raportoitu",
            "enhanced_github": "Parannettu GitHub",
            "native_two_flash": "Natiivi kahden flashauksen",
            "unprotected_native": "Suojaamaton natiivi",
            "enhanced_local_copy": "Parannettu paikallinen kopio"
          },
          "notObserved": "Ei havaittu",
          "readiness": {
            "unknown": "Valmius tuntematon"
          },
          "refreshing": "Päivitetään sormenjälkien tilaa…",
          "statusRefreshed": "Sormenjälkien valmius päivitetty.",
          "title": "Sormenjälkien tietoturva ja valmius",
          "openingBuilder": "Avataan linkitettyä laiteohjelmiston määritystä…",
          "statusRefreshFailed": "Sormenjälkien valmiutta ei voitu päivittää.",
          "builderUnavailable": "Tähän lukijaan ei ole linkitetty täsmällistä YAML-rakentajan määritystä.",
          "help": "ESPHome-hallinta omistaa laiteohjelmiston ja fyysisen moduulin tietoturvan. Tunnisteiden hallinta omistaa käyttäjäsidonnat ja rekisteröinnin."
        },
        "modern": {
          "notLinked": "Ei linkitetty",
          "relayTransport": {
            "healthy": "Kunnossa",
            "disconnected": "Yhteys katkaistu",
            "unknown": "Koetta ei havaittu",
            "transport_unconfirmed": "Kuljetusta ei vahvistettu",
            "application_error": "Home Alarm -reitti ei saatavilla"
          },
          "groups": {
            "credential_reader": "Tunnistinlukijat",
            "relay": "Releet",
            "alarm_panel": "Hälytyspaneelit",
            "other": "Muut laitteet",
            "state_checker": "Tilantarkistimet"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Ei saatavilla",
            "waiting": "Odottaa"
          },
          "actions": {
            "details": "Tiedot",
            "copy": "Kopioi",
            "testReader": "Testaa lukija",
            "more": "Lisää toimintoja",
            "toggle": "Ota käyttöön tai poista käytöstä {{name}}"
          },
          "sections": {
            "removed": "Poistetut laitteet",
            "suppressed": "Estetyt etsintätulokset"
          },
          "discovery": {
            "reachable": "Tavoitettavissa",
            "unknownRole": "Rooli tuntematon",
            "prefixConflict": "Etuliiteristiriita",
            "noLiveEntities": "Ei live-entiteettejä",
            "addressConflict": "HA-osoiteristiriita",
            "resolveFirst": "Ratkaise ensin HA:ssa",
            "cleanupCandidate": "HA-siivousehdokas",
            "identityChanged": "Solmun identiteetti muuttui",
            "conflictHelp": "RUBISE ei linkitä sitä uudelleen automaattisesti. Ratkaise ristiriitainen ESPHome-merkintä ensin Home Assistantissa."
          },
          "drawer": {
            "overview": "Yleiskatsaus",
            "diagnostics": "Diagnostiikka",
            "entities": "Entiteetit",
            "services": "Palvelut",
            "navigation": "Laitteen tiedot"
          },
          "labels": {
            "role": "Rooli",
            "state": "Tila",
            "origin": "Alkuperä",
            "availability": "Saatavuus",
            "entities": "Entiteetit",
            "services": "Palvelut",
            "node": "ESPHome-solmu",
            "lastEvent": "Viimeisin tapahtuma",
            "lastProbe": "Viimeisin koe",
            "haDevice": "Home Assistant -laite",
            "capabilities": "Ominaisuudet",
            "profile": "Roolin profiili",
            "probeResult": "Kokeen tulos",
            "readerChannel": "Lukijakanava",
            "relayTransport": "Releen kuljetus",
            "credentialClass": "Tunnisteluokka",
            "inputs": "Tunnistesyötteet",
            "lastActivity": "Viimeisin turvallinen toiminta",
            "lastProbeSuccess": "Viimeisin onnistunut koe",
            "bootAnnouncement": "Käynnistysilmoitus",
            "transport": "Native API -kuljetus",
            "synchronization": "Tilan synkronointi",
            "pendingReboot": "Odottava uudelleenkäynnistyksen syy",
            "recoveryLevel": "Palautuksen perääntymistaso"
          },
          "manual": "Manuaalinen",
          "deviceCountOne": "1 laite",
          "deviceCount": "{{count}} laitetta",
          "deviceCount_one": "{{count}} laite",
          "unknownNode": "Tuntematon solmu",
          "outgoingServices": "Home Assistantista ESPHomeen",
          "navigation": "ESPHome-hallinnan näkymät",
          "incomingServices": "ESPHomesta Home Alarmiin",
          "health": {
            "online": "Yhdistetty Home Assistantiin.",
            "fingerprintReady": "Sormenjälkilukija on valmis.",
            "disabled": "Laite on poistettu käytöstä RUBISEssa.",
            "waiting": "Odotetaan linkitetyn entiteetin tilaa.",
            "fingerprintAction": "Sormenjälkien tietoturva vaatii huomiota.",
            "firmwareAction": "Sormenjälkien laiteohjelmisto vaatii huomiota.",
            "unavailable": "Yksikään linkitetty entiteetti ei ole tällä hetkellä saatavilla."
          },
          "subtitle": "{{count}} hallittua laitetta",
          "subtitle_one": "{{count}} hallittu laite",
          "copied": "Kopioitu leikepöydälle.",
          "sectionHelp": {
            "removed": "Suljettu pois etsinnästä.",
            "discovered": "Home Assistantista löytyneet ehdokkaat.",
            "suppressed": "Automaattinen uudelleenetsintä on estetty."
          },
          "entitySummary": "{{count}} linkitettyä Home Assistant -entiteettiä",
          "entitySummary_one": "{{count}} linkitetty Home Assistant -entiteetti",
          "notObserved": "Ei havaittu uudelleenkäynnistyksen jälkeen",
          "noEntities": "Home Assistant -entiteettejä ei ole linkitetty.",
          "serviceCount": "{{incoming}} saapuvaa · {{outgoing}} lähtevää",
          "copyFailed": "Leikepöydälle kopiointi ei onnistunut.",
          "noOutgoingServices": "Tällä roolilla ei ole lähteviä palveluita.",
          "noIncomingServices": "Tällä roolilla ei ole saapuvia palveluita.",
          "noFingerprint": "Tämä lukija ei ilmoita sormenjälkiominaisuutta.",
          "noReaderDiagnostics": "Tälle laiteroolille ei ole saatavilla lukijakohtaista diagnostiikkaa.",
          "bootAnnouncement": {
            "pending": "Odottaa",
            "received": "Vastaanotettu"
          },
          "synchronization": {
            "pending": "Odottaa",
            "ready": "Valmis",
            "unavailable": "Ei saatavilla",
            "unknown": "Ei havaittu"
          },
          "transportHealthySyncUnavailable": "Kuljetus on kunnossa, tilan synkronointi ei ole saatavilla.",
          "form": {
            "role": "Rooli",
            "chooseRole": "Valitse rooli",
            "deviceLabel": "Laitteen nimi",
            "haDeviceId": "HA-laitteen tunnus",
            "noBuilderLink": "Ei rakentajalinkkiä",
            "bridgeBehavior": "Sillan käyttäytyminen",
            "credentialReader": "Tunnistinlukija",
            "entityIds": "Linkitettyjen entiteettien tunnukset",
            "suggestedRole": "Ehdotettu rooli: {{role}}.",
            "node": "ESPHome-solmun / palvelun etuliite",
            "builderModule": "Linkitetty YAML-rakentajan moduuli",
            "deviceLabelHelp": "Näyttönimi vain Home Alarmissa.",
            "roleRequired": "Valitse hallitun laitteen rooli ennen tallentamista.",
            "nodeHelp": "Käytetään palveluiden nimien, kuten node_alarm_state_update, muodostamiseen.",
            "roleHelp": "Ohjaa luotua saapuvaa ja lähtevää palveluprofiilia.",
            "haDeviceIdHelp": "Valinnainen rekisterin laitetunnus. Etsintä täyttää tämän automaattisesti, kun se on saatavilla.",
            "entityIdsHelp": "Valinnaiset pilkuilla erotetut entiteetit, joita käytetään kontekstiin ja tulevaan ominaisuuksien päättelyyn.",
            "builderModuleHelp": "Vain valinnainen suhde. Rakentajan YAML ja live-laitehallinta pysyvät toisistaan riippumattomina.",
            "bridgeBehaviorHelp": "Saapuvat ESPHomen viritys- ja virityksen poistopalvelut käyttävät Home Assistantin tavallista hälytyspolkua annetulla koodilla tai PIN-koodilla. Ne eivät koskaan ohita PIN- tai lukitustarkistuksia."
          },
          "purge": {
            "title": "Tyhjennä {{name}}",
            "resetSecurity": "Nollaa moduulin tietoturva",
            "keepSecurityHelp": "Ilman tätä nollausta moduuli jää lukituksi. RUBISE säilyttää sen salasanan, joten moduulin voi lisätä uudelleen.",
            "deleteSlot": "Poista yksi mallipaikka",
            "deleteAll": "Poista kaikki sormenjälkimallit",
            "warning": "Poista tämä ESPHome-asetus pysyvästi. Tämän ilmentymän sormenjälkitunnisteet peruutetaan välittömästi. Laitteiston siivous suoritetaan nyt, kun mahdollista, ja jää odottamaan täsmälleen poistettua laitetta, jos se on offline-tilassa."
          },
          "confirm": {
            "restore": "Palautetaanko {{name}}?",
            "rediscovery": "Sallitaanko {{name}} uudelleenetsintä?",
            "remove": "Poistetaanko {{name}} ESPHome-hallinnasta? Sen RUBISE-palvelut ja johdettu tunnistevaltuus peruutetaan, mutta historia säilyy ja laite voidaan palauttaa käytöstä poistettuna."
          },
          "feedback": {
            "reloaded": "ESPHome-silta ladattu uudelleen.",
            "purged": "Hallittu ESPHome-laite tyhjennetty pysyvästi.",
            "enabled": "Laite otettu käyttöön ja silta ladattu uudelleen.",
            "disabled": "Laite poistettu käytöstä ja silta ladattu uudelleen.",
            "rediscoveryAllowed": "Automaattinen uudelleenetsintä on taas sallittu.",
            "saved": "Hallittu ESPHome-laite tallennettu ja silta ladattu uudelleen.",
            "discoveryFound": "Etsintä löysi {{count}} ESPHome-laiteehdokasta.",
            "discoveryFound_one": "Etsintä löysi {{count}} ESPHome-laiteehdokkaan.",
            "excluded": "Hallittu ESPHome-laite suljettu pois ja silta ladattu uudelleen.",
            "restored": "Hallittu ESPHome-laite palautettu käytöstä poistettuna.",
            "operationFailed": "ESPHome-hallinnan toiminto ei valmistunut. Päivitä laitteen tila ennen uudelleenyritystä.",
            "partialFailure": "Asetukset tallennettiin, mutta jatkotoimi on yhä kesken tai epäonnistui. Tarkista laitteen tila ja yritä uudelleen."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA-toiminnon oikeus",
            "expectedFirmware": "Odotettu laiteohjelmisto",
            "observedFirmware": "Havaittu laiteohjelmisto",
            "connection": "Ratkaistu yhteys",
            "connectionEvidence": "Yhteyden todisteet",
            "lastIngressResult": "Viimeisin vastaanoton tulos",
            "actionRegistered": "RF-toiminto rekisteröity",
            "lastIngress": "Viimeisin hyväksytty RF-vastaanotto",
            "ingressCounts": "Vastaanotto vastaanotettu / hyväksytty / hylätty"
          },
          "actions": {
            "regenerateV3": "Luo uusi laiteohjelmisto",
            "openBuilder": "Avaa releen laiteohjelmiston rakentaja"
          },
          "health": {
            "applicationError": "Native API:n edestakainen kierros toimii, mutta integroitu RF-reitti ei ole saatavilla.",
            "firmwareUpdateRequired": "Tämän laitteen laiteohjelmisto on liian vanha tälle RUBISE-versiolle, joten mikään sen lähettämä ei tule perille."
          }
        }
      },
      "help": {
        "title": "Ohje",
        "required": "Pakollinen",
        "optional": "Valinnainen",
        "sensitive": "Arkaluonteinen",
        "roles": {
          "alarm_panel": {
            "title": "Hälytyspaneeli",
            "description": "Näppäimistö-/näyttölaite, joka vastaanottaa live-tilan ja käytäntöpäivitykset ja pyytää viritys-, virityksen poisto-, tunniste-, pariutus- ja hätäpyyntöjä RUBISEn tavallisen tietoturvaputken kautta."
          },
          "title": "Hallitut roolit",
          "state_checker": {
            "title": "Tilantarkistin",
            "description": "Näyttö- tai LED-tilalaite, joka vastaanottaa hälytyksen tilan, laukaisun, anturin, pariutuksen ja SOS-päivitykset. Home Assistant pysyy auktoriteettina."
          },
          "relay": {
            "title": "RF-vastaanotinsilta",
            "description": "Vastaanottaa raakaa tai normalisoitua RF-anturitoimintaa ja välittää sen RUBISEen. Tämä rooli ei ole yleinen fyysisen sireenin, strobon tai lähtörelleen ohjain."
          }
        },
        "copyExample": "Kopioi esimerkki",
        "builder": {
          "title": "YAML-rakentaja",
          "description": "YAML-rakentaja luo tuetun lähtöasetuksen ja palvelusopimuksen valitulle alustalle, näytölle ja RUBISE-roolille.",
          "limit": "Se ei ole ESPHome Dashboard, kääntäjä tai flashaaja. Validoi luotu YAML ESPHome-asennuksessasi, pidä salaisuudet ESPHomen secrets-tiedostossa, käännä se ja testaa todellinen laitteisto, ennen kuin luotat siihen.",
          "supportedRoles": "Tuetut roolit",
          "supportedBoards": "Tuetut alustaesiasetukset",
          "generatorVersion": "Generaattorin sopimusversio",
          "guideline": "Käsittele luotua YAML:ää toimivana esimerkkinä, ei ainoana tuettuna mallina. ESPHome-hallinnan arvo on sen protokollissa: roolipohjaiset palvelut natiivin API:n yli, etsintä palvelun allekirjoituksen perusteella, tilan ja käytäntöjen synkronointi, yhteystarkistukset ja RUBISEn komentojen tietoturva. Mukautettu tai käsin kirjoitettu YAML, joka toteuttaa samat palvelut, on tuettu samalla tavalla."
        },
        "copySuccess": "Esimerkki kopioitu.",
        "direction": {
          "deviceToRubise": "Laitteesta RUBISEen",
          "rubiseToDevice": "RUBISEsta laitteeseen"
        },
        "manager": {
          "title": "Hallitut laitteet",
          "description": "Hallitut laitteet yhdistää Home Assistantiin jo rekisteröidyn ESPHome-solmun RUBISE-rooliin. Rooli määrää, mitkä solmukohtaiset palvelut RUBISE rekisteröi ja kutsuu.",
          "discovery": "Etsintä ehdottaa vain ehdokkaita. Tarkista solmun etuliite ja rooli ennen laitteen lisäämistä; roolin päättely on tarkoituksella varovainen. Lataa silta uudelleen mukautettujen YAML-palveluiden muuttamisen jälkeen."
        },
        "troubleshooting": {
          "title": "Vianmääritys",
          "item2": "Ei tilapäivityksiä: lähetä status_ping, varmista, että laite on käytössä ja online-tilassa, ja tarkista sitten ESPHomen ja Home Assistantin lokit.",
          "item3": "Komento hylätty: lue command_result; tarkista hälytyksen tila, tilan saatavuus, PIN-käytäntö, oikeudet ja lukitus.",
          "item1": "Puuttuvat palvelut: varmista solmun etuliite, rooli, luodut API-palvelut, sillan uudelleenlataus ja Home Assistantin toimintaoikeus.",
          "item4": "RF-toiminta ohitettu: varmista RF-vastaanottimen rooli ja lähetä joko kelvollisia raakakehyksiä tai täydellinen normalisoitu anturitapahtuma.",
          "item7": "Ohjeen esimerkki on vanhentunut: käytä tässä näytettyä täsmällistä suoritusaikaista palveluluetteloa ja ilmoita skeemaversio turvallisen diagnostiikan mukana.",
          "item6": "Luotu YAML ei enää validoidu: vertaa ESPHome-julkaisun muutoksia ja luo uudelleen, suorita sitten ESPHomen validointi ja käännös uudelleen.",
          "item5": "Näyttö tai näppäimistö toimii väärin: vertaa luotua alustaa, näyttöä, kiertoa, mittoja, nastoja ja kosketus-/näppäinmatriisin asetuksia todelliseen laitteistoon."
        },
        "openBuilder": "Avaa YAML-rakentaja",
        "limitations": {
          "title": "Nykyiset rajoitukset",
          "item1": "ESPHome-hallinta ei käännä, flashaa, päivitä eikä palauta ESPHome-laiteohjelmistoa.",
          "item3": "RF-vastaanotinrooli ei tarjoa yleistä fyysisen hälytyslähdön releen sopimusta.",
          "item2": "Roolien etsintä ja laitteiston päättely ovat ehdotuksia, eivät todiste johdotuksesta tai ominaisuuksista.",
          "item4": "Mukautettu YAML ja kolmannen osapuolen komponentit pysyvät ylläpitäjän vastuulla ja voivat muuttua ESPHome-julkaisujen välillä.",
          "item5": "Palvelun hyväksyminen vahvistaa, että RUBISE käsitteli pyynnön; se ei todista, että fyysinen näyttö, summeri, lukija tai rele toimi oikein.",
          "item6": "Luotu Hälytyspaneelin YAML voi julistaa fingerprint_delete_all-toiminnon paikallisena yhteensopivuuskoukkuna, mutta RUBISE ei tällä hetkellä kutsu sitä hallitun suoritusaikaisen sopimuksen kautta."
        },
        "testing": {
          "title": "Turvallinen testaustyönkulku",
          "step1": "Pidä toimiva palautuspolku ja varmuuskopioi käyttöön otettu YAML.",
          "step4": "Käytä status_pingiä ja tarkista palautettu tila ennen ohjainten testaamista.",
          "step2": "Validoi ja käännä ennen flashausta; varoitukset eivät ole todiste laitteiston toiminnasta.",
          "step3": "Varmista Wi-Fi, natiivi API, salaus, OTA ja ajan synkronointi.",
          "step5": "Testaa yksi valtuutettu toiminto kerrallaan, kun hälytyksen viritys on poistettu eikä tapahtumaa ole aktiivisena.",
          "step6": "Varmista command_result, Historia, PIN-lukituksen käyttäytyminen, uudelleenyhdistämisen käyttäytyminen ja fyysiset syötteet todellisella laitteella."
        },
        "filterRole": "Suodata palvelut roolin mukaan",
        "setup": {
          "title": "Täydellinen asennusopas",
          "step1": "Asenna ESPHome ja lisää ESPHome-integraatio Home Assistantiin.",
          "step4": "Validoi ja käännä YAML ESPHome-asennuksessasi ennen laitteen flashausta.",
          "step2": "Luo YAML-rakentajan moduuli, valitse rooli ja tuettu laitteisto ja luo sitten YAML.",
          "step3": "Tarkista substituutiot, nastat, näytön johdotus, API-salaus, OTA-todennus ja Wi-Fi-salaisuudet.",
          "step7": "Lataa ESPHome-silta uudelleen ja varmista, että odotetut solmukohtaiset palvelut ovat olemassa Home Assistantin Kehittäjätyökaluissa.",
          "step5": "Lisää laite Home Assistantiin ja ota käyttöön Allow the device to perform Home Assistant actions, kun se kutsuu RUBISE-palveluita.",
          "step6": "Avaa Hallitut laitteet, etsi tai lisää solmu, varmista sen palvelun etuliite ja määritä vastaava rooli.",
          "step8": "Testaa ensin tilan synkronointi ja testaa sitten komennot niin, että hälytyksen viritys on poistettu ja käytössä on tavallinen valtuutettu tunniste."
        },
        "serviceReference": {
          "title": "Täydellinen palveluviite",
          "description": "Palvelut rajataan ESPHome-solmuun. Korvaa <NODE> määritetyllä palvelun etuliitteellä. RUBISE rekisteröi laitteesta RUBISEen -palvelut; RUBISEsta laitteeseen -palvelut on julistettava laitteen YAML:ssä."
        },
        "filterDirection": "Suodata palvelut suunnan mukaan",
        "pinPolicies": "Ulkoisten alustojen PIN-käytännöt",
        "copyError": "Esimerkkiä ei voitu kopioida.",
        "custom": {
          "title": "Luodun tai mukautetun YAML:n muuttaminen",
          "warning": "Luo uudelleen erilliseen tiedostoon ja vertaa muutoksia, ennen kuin korvaat käyttöön otetun YAML:n. Validoi ja käännä uudelleen jokaisen ESPHome-version, alustan, kehyksen, nastan, komponentin tai palveluskeeman muutoksen jälkeen.",
          "description": "Voit vapaasti mukauttaa luotua YAML:ää tai kirjoittaa omasi muille alustoille, näytöille, näppäimistöille, asetteluille tai lisäantureille. Pidä solmun etuliite, palveluavaimet, kenttien nimet ja kenttien tyypit linjassa tämän suoritusaikaisen viitteen kanssa: siihen RUBISE luottaa. Säilytä tai toteuta uudelleen luotu palautus- ja sormenjälkisuojauslogiikka, kun kirjoitat sen uudelleen."
        },
        "noFields": "Tällä palvelulla ei ole payload-kenttiä.",
        "sync": {
          "title": "Tilan, käytännön ja tuloksen synkronointi",
          "authority": "Viritys- ja virityksen poistopyynnöt kulkevat RUBISEn tavallisen komentopolun kautta. PIN-oikeudet, lukitus, tilan saatavuus, lauenneen tilan säännöt ja yleinen viritystilan suoja toteutetaan, ennen kuin laite saa komennon tuloksen.",
          "description": "Laitteen tilakysely pyytää RUBISEa palauttamaan hälytyksen nykyisen tilan ja Hälytyspaneeleille nykyisen komento-/PIN-käytännön. Tilantarkistimen ja Hälytyspaneelin päivitykset sisältävät taustajärjestelmän tilannekuvat sen sijaan, että loisivat toisen hälytyksen tilakoneen."
        },
        "contract": {
          "device_policy_sync": "Lähettää nykyiset PIN-vaatimukset ja ulkoisen alustan käytännön Hälytyspaneelille.",
          "state_sync": "Pyytää live-taustajärjestelmän tilannekuvan; Hälytyspaneelit saavat myös komentokäytännön synkronoinnin.",
          "intent_pipeline": "Reitittää näppäimistön, tunnisteen, pariutuksen, SOS:n tai pakon aikomuksen vastaavaan RUBISEn työnkulkuun.",
          "sensor_pipeline": "Reitittää kelvolliset raa'at RF-kehykset tai normalisoidun anturitoiminnan asianmukaisen RUBISEn anturiputken kautta.",
          "device_feedback": "Palauttaa taustajärjestelmän komennon tuloksen, jotta laite voi näyttää hyväksytty-, hylätty-, lukittu- tai virhepalautteen.",
          "event_or_state_update": "Lähettää taustajärjestelmän auktoritatiivisen tapahtuman tai tilannekuvan laitteelle. Toimituksen epäonnistuminen ei muuta hälytyksen tilaa.",
          "pairing_event": "Julkaisee pariutussignaalin määritetylle RUBISEn pariutustyönkululle; se ei suoraan luo hälytysanturia.",
          "command_result": "Suorittaa RUBISEn tavallisen hälytyskomentoputken ja palauttaa jäsennellyn komennon tuloksen alkuperäiselle hallitulle laitteelle, kun se on tuettu."
        },
        "unavailable": "ESPHome-ohje ei ole tilapäisesti saatavilla. Hallitut laitteet ja YAML-rakentaja pysyvät käytettävissä.",
        "nativeApiNotice": "RUBISEn ESPHome-moduulit käyttävät Home Assistantin natiivia ESPHome API:a. MQTT:tä ei tarvita näihin hallittuihin palvelusopimuksiin.",
        "description": "Määritä ESPHome-laitteet RUBISElle, ymmärrä jokainen hallittu rooli ja käytä täydellistä natiivin API:n palveluviitettä.",
        "acceptedValues": "Hyväksytyt arvot",
        "availableRoles": "Saatavilla rooleille"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Kello / SCK",
          "reset": "Nollaus / RST",
          "clockHelp": "Pakollinen RC522:n SPI-kello.",
          "mosiHelp": "Ohjaimen lähtö lukijalle.",
          "misoHelp": "Lukijan lähtö ohjaimelle.",
          "resetHelp": "Valinnainen. IRQ jätetään yleensä kytkemättä.",
          "csHelp": "RC522:n SDA-merkitty nasta on SPI-piirin valinta, ei I²C SDA.",
          "cs": "Piirin valinta / SDA"
        },
        "spi": {
          "title": "RC522 SPI-väylä",
          "useBoardDefaults": "Käytä tämän alustan suositeltuja SPI-nastoja",
          "custom": "Mukautettu SPI-tila: Kello, MOSI ja MISO on valittava kaikki.",
          "resolved": "Ratkaistu valitusta alustasta: Kello {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Tällä mukautetulla alustalla ei ole tunnettuja SPI-oletuksia. Kytke alustan oletukset pois ja valitse kaikki kolme SPI-nastaa."
        },
        "enable": "Ota RC522 RFID/NFC-lukija käyttöön",
        "powerWarning": "Syötä RC522:lle virta vain 3,3 V:sta. Kytkeminen 5 V:iin voi vahingoittaa lukijaa.",
        "description": "RC522 vaatii täydellisen SPI-väylän. Kello, MOSI ja MISO tulevat oletuksena valitusta alustaprofiilista."
      },
      "gpioPlanner": {
        "displayEnable": "Ota näyttö käyttöön",
        "planning": "Suunnitellaan…",
        "auto": "Automaattisesti valittu",
        "removeButton": "Poista painike",
        "moveUp": "Siirrä painiketta ylös",
        "hold3": "Pito 3–5 sekuntia",
        "moveDown": "Siirrä painiketta alas",
        "risky": "Riskialttiit nastat: {details}.",
        "custom": "Mukautettu määritys",
        "hold5": "Pito 5–10 sekuntia",
        "ledEnable": "Ota tilan LEDit käyttöön",
        "addButton": "Lisää fyysinen painike",
        "press": "Painallus (alle 3 sekuntia)",
        "hold10": "Pito 10 sekuntia tai kauemmin",
        "shared": "{source}; jaettu {bus}-väylän linja.",
        "unverified": "Varmentamattomat alustan nastat: {details}.",
        "applied": "Ristiriidaton GPIO-suunnitelma otettiin käyttöön.",
        "extendedTitle": "Käytän alustaa, jossa on lisää GPIO-nastoja",
        "resolve": "Ratkaise ristiriidat / Käytä suositukset uudelleen",
        "displayHelp": "Poista tämä käytöstä vain painikkeita, vain tunnisteita tai ilman näyttöä (headless) oleville paneeleille.",
        "ledHelp": "Poista tämä käytöstä, kun paneelilla ei ole erillistä tai RGB-tilan ilmaisinta.",
        "insufficient": "Valitut moduulit tarvitsevat lisää GPIO-nastoja; tarkista raportoidut määritykset.",
        "buttonLimit": "Enintään kahdeksan painiketta. Jokainen suoritettu painallus suorittaa vapautettaessa täsmälleen yhden kestotoiminnon.",
        "capacity": "Kohteille {roles} ei ole jäljellä turvallista GPIO-nastaa. Poista moduuli käytöstä, pienennä näppäimistön kokoa tai määritä alla suurempi kehitysalusta.",
        "extendedHelp": "Sallii manuaalisen GPIO0–GPIO99-syötön valitun perinteisen ESP32-profiilin ulkopuolella. Se ei salli päällekkäistä väylän ulkopuolista johdotusta eikä tunnettuja sähköisesti virheellisiä määrityksiä."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopioitu",
          "copyYaml": "Kopioi YAML",
          "copyKey": "Kopioi avain",
          "download": "Lataa",
          "title": "Luotu YAML",
          "downloadStageOne": "Lataa Vaihe 1",
          "downloadStageTwo": "Lataa Vaihe 2",
          "copyStageOne": "Kopioi Vaiheen 1 YAML",
          "copyStageTwo": "Kopioi Vaiheen 2 YAML",
          "stageOneTitle": "Vaihe 1: vaihda moduulin salasana",
          "savedApiKey": "Tälle YAML:lle tallennettu API-salausavain",
          "stageTwoTitle": "Vaihe 2: yhdistä uudelleen uudella salasanalla",
          "stageTwoLocked": "Vahvista Vaiheen 1 valmistuminen paljastaaksesi ja ottaaksesi käyttöön Vaiheen 2.",
          "stageOneAck": "Flashasin Vaiheen 1 onnistuneesti ja pidin luodun salasanan saatavilla.",
          "savedApiKeyHelp": "Tämä avain tallennetaan tämän rakentajamoduulin kanssa ja käytetään uudelleen, kun tämä YAML luodaan uudelleen.",
          "stageTwoHelp": "Flashaa tämä tiedosto toisena. Se käyttää samaa luotua salasanaa eikä yritä uutta vaihtoa.",
          "stageOneHelp": "Flashaa tämä tiedosto ensin. Se yhdistää nykyisellä tai tehdassalasanalla ja kirjoittaa uuden luodun salasanan."
        },
        "localTo": "kohteeseen",
        "consider": "Huomioi:",
        "meta": {
          "noManualFiles": "Ei manuaalisia tiedostoja",
          "oneFlash": "1 laiteohjelmiston flashaus",
          "passwordBinding": "Salasanan sidonta",
          "twoFlashes": "2 laiteohjelmiston flashausta",
          "stockEsphome": "ESPHomen vakiokomponentti",
          "manualCopy": "Manuaalinen komponentin kopiointi",
          "offlineCompile": "Offline paikallisen kopion jälkeen",
          "noModuleIdentity": "Ei moduulin identiteetin tarkistusta",
          "firstCompileInternet": "Internet ensimmäiseen käännökseen",
          "enhanced": "Salasanan ja osoitteen sidonta"
        },
        "default": "Suositeltu oletus",
        "title": "Sormenjälkimoduulin tietoturva",
        "methods": {
          "native": {
            "title": "Natiivi ESPHomen kahden flashauksen suojaus",
            "risk": "Molemmat flashaukset vaaditaan. Luodun salasanan menettäminen tai vaiheen 2 ohittaminen voi jättää moduulin ulottumattomiin.",
            "body": "Käyttää ESPHomen vakioversiota. Vaihe 1 vaihtaa moduulin salasanan; Vaihe 2 yhdistää uudelleen samalla salasanalla ja poistaa salasanan vaihto-ohjeen."
          },
          "unprotected": {
            "title": "Suojaamaton natiivi yhteensopivuustila",
            "body": "Käyttää vakiomuotoista paikkapohjaista sormenjälkitoimintaa yhdellä flashauksella ja ilman ulkoista komponenttia.",
            "risk": "Onnistunut tiedonsiirto ei tunnista alkuperäistä fyysistä moduulia. Yhteensopiva korvaava moduuli, jolla on vastaavat tallennetut paikat, voidaan hyväksyä."
          },
          "github": {
            "title": "Parannettu suojaus kiinnitetystä GitHub-julkaisusta",
            "risk": "Ensimmäinen käännös tarvitsee pääsyn GitHubiin. Julkaisu on kiinnitetty ja muuttuu vain, kun valitset tietoisesti uudemman version.",
            "body": "Liitä yksi YAML ja flashaa kerran. ESPHome lataa RUBISEn erillisen sormenjälkikomponentin muuttumattomasta julkaisusta. Yhteyden muodostuttua RUBISE määrittää ja varmentaa satunnaisen moduulin salasanan ja osoitteen."
          },
          "local": {
            "title": "Parannettu suojaus paikallisesta komponenttikopiosta",
            "risk": "Sinun on pidettävä paikallinen kopio täydellisenä ja päivitettävä se manuaalisesti, kun valitset uudemman komponenttiprotokollan.",
            "body": "Käyttää samaa parannettua komponenttia ilman verkossa tapahtuvaa käännösriippuvuutta, kun olet kopioinut viisi komponenttitiedostoa manuaalisesti ESPHomen components-kansioon."
          }
        },
        "localFiles": "Kohteen on sisällettävä täsmälleen:",
        "localIntro": "Kopioi vain komponentin sisältävä julkaisu tai kopioi",
        "nativeWarning": "Suorita Vaihe 1 ennen Vaihetta 2. Molemmat luodut tiedostot jakavat saman salasanan. Säilytä se turvallisesti; RUBISE ei koskaan tulosta sitä diagnostiikkaan."
      },
      "builder": {
        "addModule": "Lisää moduuli/laite",
        "addModuleHeading": "Lisää ESPHome-moduuli",
        "cancel": "Peruuta",
        "close": "Sulje",
        "configureRc522": "Määritä RC522",
        "copied": "Kopioitu!",
        "copySecrets": "Kopioi secrets.yaml",
        "currentGenerator": "Nykyinen generaattori",
        "definitionValid": "Määritys kelvollinen",
        "definitionValidWarnings": "Määritys kelvollinen varoituksin",
        "delete": "Poista",
        "deleteConfirm": "Poistetaanko {{name}}?",
        "downloadSecrets": "Lataa secrets.yaml",
        "duplicate": "Monista",
        "edit": "Muokkaa",
        "editModule": "Muokkaa ESPHome-moduulia",
        "empty": "Laitteistomoduuleja ei ole vielä. Lisää Rele-, Tilantarkistin-, Hälytyspaneeli- tai Tunnistinlukija-moduuli luodaksesi ensimmäisen ESPHome YAML:n.",
        "expandedHint": "Nykyisen johdotuksen esikatselun laajennettu näkymä.",
        "generate": "Luo",
        "generatedSecrets": "Luotu secrets.yaml",
        "generatedSecretsHelp": "Tämä tiedosto sisältää pääasiallisessa YAML:ssä viitattujen salaisuuksien nimien selkeät arvot. Sijoita nämä merkinnät ESPHomen secrets.yaml-tiedostoon tai yhdistä ne olemassa olevaan tiedostoon.",
        "intro": "Rakenna Home Alarm -laitteiston YAML tallennetuista moduulimäärityksistä. Rele-, Tilantarkistin-, Hälytyspaneeli- ja Tunnistinlukija-generointi jakavat tämän rakennustyönkulun.",
        "moduleDeleted": "Moduuli poistettu.",
        "moduleLabel": "Moduulin nimi",
        "moduleLabelHelp": "Tallennettu rakentajan nimi, joka näytetään tässä paneelissa; se myös esitäyttää näyttönimen, slugin ja salaisuuksien nimien oletukset.",
        "moduleType": "Moduulin tyyppi",
        "moduleTypeHelp": "Valitse laitteiston rooli. Rele, Tilantarkistin, Hälytyspaneeli ja Tunnistinlukija käyttävät samaa rakennustyönkulkua, mutta näyttävät vain vastaavat ohjaimet.",
        "needsConfiguration": "Vaatii määrityksen",
        "noYamlUntilValid": "YAML:ää ei näytetä, ennen kuin validointi läpäisee. ESPHomen kääntäminen tapahtuu edelleen Home Assistantin ulkopuolella.",
        "notValidated": "Ei validoitu",
        "save": "Tallenna",
        "saving": "Tallennetaan…",
        "scaffold": "Runko",
        "scaffoldOnly": "YAML-generointi on tälle tyypille vain runko versiossa v1.",
        "toolbarHint": "Tämä rakentaja validoi asetukset ja luodun rakenteen, mutta ei käännä ESPHomea Home Assistantin sisällä.",
        "validate": "Validoi",
        "validationBlocked": "Määrityksen validointi esti luonnin.",
        "validationPassed": "Määrityksen validointi läpäisty. ESPHome CLI:n validointi ja kääntäminen ovat erillisiä tarkistuksia.",
        "validationWarnings": "Määrityksen validointi läpäisty varoituksin. ESPHome CLI:n validointi ja kääntäminen ovat erillisiä tarkistuksia.",
        "wiringPreview": "Johdotuksen esikatselu",
        "zoomTip": "Vinkki: selaimen zoomaus tai nipistyszoomaus toimii tässä hyvin tiukkojen reititysyksityiskohtien tarkasteluun.",
        "guidelineTitle": "Luotu YAML on lähtökohta",
        "guidelineNotice": "Se toimii sellaisenaan, mutta käsittele sitä ohjeena ja mukauta se omaan laitteistoosi ja tarpeisiisi. Todellinen arvo on ESPHome-hallinnan protokollissa: se löytää jokaisen ESPHome-laitteen, joka säilyttää solmun etuliitteen sekä roolinsa palvelujen nimet ja kentät, pitää sen synkronoituna hälytyksen kanssa, tarkistaa sen yhteyden ja välittää sen komennot RUBISEn tavallisten turvatarkistusten läpi. Ohje luettelee jokaisen palvelun."
      },
      "ui": {
        "actionButtons": "Toimintopainikkeet",
        "activeBuzzer": "Aktiivinen summeri",
        "activeBuzzerSounder": "Aktiivinen summeri / pietsoäänimerkinanto",
        "advanced": "Lisäasetukset",
        "advancedPathBoardsNotListed": "Laajennettu reitti korteille, joita ei ole lueteltu yllä. Anna tarkka ESPHome-kortin tunnus.",
        "alarmPanelWiringGuide": "Hälytyspaneelin johdotusopas",
        "alarmPanelWiringPreview": "Hälytyspaneelin johdotuksen esikatselu",
        "allListedLevelsEmittedExactly": "Kaikki luetellut tasot tulostetaan täsmälleen valitulla tavalla. NONE sammuttaa laiteohjelmiston lokit; DEBUG, VERBOSE ja VERY_VERBOSE ottavat lisäksi käyttöön sarjamuotoisen UART-lokituksen nopeudella 115200 baudia.",
        "allowedControlledBenchSetupBut": "Sallittu hallittuun koeasennukseen, mutta ei suositella lainkaan, koska kuka tahansa lähistöllä voi muodostaa yhteyden varayhteyspisteeseen sen ollessa aktiivinen.",
        "allowedControlledBenchSetupBut2": "Sallittu hallittuun koeasennukseen, mutta ei suositella lainkaan.",
        "alwaysRequirePinLocally": "Vaadi PIN aina paikallisesti",
        "anyInputCapableGpioChoose": "Mikä tahansa syötteen vastaanottava GPIO valintasi mukaan. Yhdistä tämä ESP32:n nasta sormenjälkimoduulin TX-liittimeen.",
        "anyOutputCapableGpioChoose": "Mikä tahansa tulosteen lähettävä GPIO valintasi mukaan. Yhdistä tämä ESP32:n nasta sormenjälkimoduulin RX-liittimeen.",
        "apiEncryptionKeyCopied": "API-salausavain kopioitu.",
        "apiEncryptionKeyGeneratedSave": "API-salausavain luotu. Tallenna moduuli, jotta se säilyy tässä YAML-tiedostossa.",
        "apiEncryptionKeyValue": "API-salausavaimen arvo",
        "apiSecretName": "API-salaisuuden nimi",
        "arduinoDefaultAlarmPanelCredential": "Arduino on oletus hälytyspaneelin, tunnistelukijan ja tilantarkistimen versioille, mutta voit vaihtaa sen, jos haluat kokeilla toista kehystä.",
        "armingRepeatInterval": "Toistoväli virityksen aikana",
        "assignManagedSensor": "määritä hallittu anturi",
        "backendStillValidatesEveryCommand": "Taustajärjestelmä tarkistaa silti jokaisen komennon; tämä asetus ohjaa vain sitä, milloin fyysinen paneeli pyytää vahvistusta paikallisesti.",
        "backlightGpio": "Taustavalon GPIO",
        "base64Hint": "ESPHome odottaa base64-arvoa, joka on luotu 32 satunnaisesta tavusta.",
        "beepDuringArmingCountdown": "Äänimerkki virityksen laskennan aikana",
        "beepDuringTrigger": "Äänimerkki laukeamisessa",
        "beepSensorEvents": "Äänimerkki anturitapahtumissa",
        "beepStateChanges": "Äänimerkki tilanmuutoksissa",
        "bindEachLed": "Määritä jokainen LED-lähtö hallittuun RUBISE-anturiin. Tämä korvaa aiemman kiinteän nimeämisen {{first}}, {{second}} jne.",
        "blueLed": "Sininen LED",
        "boardIdHint": "Valitse ESPHome-kortin tunnus erikseen kehyksestä. Rele käyttää oletuksena ESP-IDF:ää; hälytyspaneeli, tunnistelukija ja tilantarkistin käyttävät Arduinoa.",
        "boardPreset": "Korttiesiasetus",
        "boardSpiDefaults": "Käytä kortin oletusarvoja SPI:lle",
        "builderGeneratesEsphomeMatrixKeypad": "Generaattori luo ESPHomen matrix_keypad-komponentin sekä key_collectorin. Jos 2:n painaminen antaa 4:n tai A antaa *:n, rivien ja sarakkeiden johdotus on vaihtunut.",
        "buzzerBeepDuration": "Summerin äänimerkin kesto",
        "buzzerSignalGpio": "Summerin signaalin GPIO",
        "buzzerVoltage": "Summerin jännite",
        "chooseHomeAlarmManagedSensor": "Valitse hallittu RUBISE-anturi, joka sytyttää tämän LEDin.",
        "clearGpios": "Tyhjennä GPIO",
        "clockFormat": "Kellon muoto",
        "colorTag": "Värimerkintä",
        "columnsFirst": "sarakkeet ensin",
        "columnsFirst2": "Sarakkeet ensin",
        "commandFeedbackWakeDuration": "Hereillä pysymisen kesto komennon jälkeen",
        "commonAnodeShownFourthLed": "Yhteinen anodi näytetään vain LEDin neljäntenä nastana. Syöttö- ja yhteistä johdotusta ei tarkoituksella reititetä.",
        "commonCathodeShownFourthLed": "Yhteinen katodi näytetään vain LEDin neljäntenä nastana. Maa- ja yhteistä johdotusta ei tarkoituksella reititetä.",
        "compactDashboardLayoutEnabledLarger": "Kompakti paneeliasettelu on käytössä suuremmille anturiryhmille.",
        "connectPn532Sck": "Yhdistä PN532:n SCK-nastaan.",
        "connectorOrder": "Liittimien järjestys",
        "connectorOrderCurrently": "Nykyinen liittimien järjestys on {{order}}.",
        "connectorOrderPreviewNote": "Liittimien järjestys: {{order}} · Esikatselu käyttää generaattorin nykyisiä GPIO-valintoja.",
        "connectorShort": "Liitin: {{order}}",
        "controlsSmallClockShownGenerated": "Ohjaa luotujen hälytyspaneelien näytöillä näkyvää pientä kelloa.",
        "copied": "Kopioitu!",
        "copy": "Kopioi",
        "copyFailedSelectTextCopy": "Kopiointi epäonnistui. Valitse teksti ja kopioi se käsin.",
        "credentialOutput": "Tunnisteiden lähtö",
        "credentials": "Tunnisteet",
        "currentlyDisabled": "tällä hetkellä pois käytöstä",
        "customBoardHasNoKnown": "Tällä mukautetulla kortilla ei ole tunnettuja SPI-oletusarvoja. Valitse kaikki kolme väylän nastaa.",
        "customSpiStored": "Mukautetut SPI-väylän nastat tallennetaan tämän paneelin määritykseen.",
        "dedicatedPn532ChipSelectPin": "PN532:n oma Chip Select -nasta.",
        "defaultBackendBehaviorRequiresPin": "Oletuksena taustajärjestelmä vaatii PIN-koodin virityksen poistamiseen, ellei RUBISEa ole määritetty toisin.",
        "defaultOneBeepPerSecond": "Oletuksena kuuluu yksi äänimerkki sekunnissa, kun paneeli odottaa tai viritetään.",
        "defaultPathLowCurrentActive": "Oletusreitti pienivirtaisille aktiivisille summereille, joita voi ohjata suoraan 3,3 V:n GPIO:sta.",
        "definitionValidationFoundIssues": "Määrityksen tarkistus löysi ongelmia.",
        "definitionValidationPassed": "Määrityksen tarkistus onnistui.",
        "deviceSlug": "Laitteen tunnus (slug)",
        "disabled": "pois käytöstä",
        "disabledBecauseSetupApOpen": "Pois käytöstä, koska asennuksen yhteyspiste on auki.",
        "discreteLedCount": "Yksittäisten LEDien määrä",
        "display": "Näyttö",
        "displayBacklight": "Näytön taustavalo",
        "displayDisabled": "Näyttö pois käytöstä",
        "displayI2cAddress": "Näytön I2C-osoite",
        "displayPreset": "Näytön esiasetus",
        "displayReset": "Näytön nollaus",
        "displayUpdateInterval": "Näytön päivitysväli",
        "displayedHomeAssistantUsedFallback": "Näytetään Home Assistantissa ja käytetään asennuksen varayhteyspisteen nimenä.",
        "displayedHomeAssistantUsedSetup": "Näytetään Home Assistantissa ja käytetään asennuksen yhteyspisteen nimiönä.",
        "eachLedSlotBindsOne": "Jokainen LED-paikka yhdistetään hallittuun anturiin. Useita LEDejä voi palaa samanaikaisesti.",
        "editMs": "Muokkaa ms",
        "editSeconds": "Muokkaa sekunteina",
        "effectiveMatrixMapping": "Todellinen matriisin kuvaus",
        "enableActiveBuzzerSounder": "Ota käyttöön aktiivinen summeri / pietsoäänimerkinanto",
        "enableAs608GrowFingerprintReader": "Ota käyttöön AS608 / Grow -sormenjälkilukija",
        "enableMatrixKeypad": "Ota käyttöön matriisinäppäimistö",
        "enablePhysicalActionButtons": "Ota käyttöön fyysiset toimintopainikkeet",
        "enablePn532NfcReaderSpi": "Ota käyttöön PN532 NFC -lukija (SPI)",
        "enabledDefaultPanelSoundsAlive": "Käytössä oletuksena, jotta paneeli kuuluu, kun hälytys laukeaa.",
        "enabledLedChannels": "Käytössä olevat LED-kanavat",
        "enablesDetailedFingerprintComponentMessages": "Ottaa käyttöön sormenjälkikomponentin yksityiskohtaiset viestit, kun lokitaso on DEBUG tai tarkempi. Valittu lokitaso on edelleen ratkaiseva, ja GPIO1/GPIO3 pysyvät varattuina, kun lukija käyttää niitä.",
        "encryptedApiKeyEsphome2026": "Salattu API-avaimella (ESPHome 2026.9 tai uudempi)",
        "esp32ControllerOutputPn532Mosi": "ESP32-ohjaimen lähtö PN532:n MOSI:hin.",
        "espIdfDefaultRelayBuilds": "ESP-IDF on oletus releversioille.",
        "espIdfDefaultsCanVery": "ESP-IDF:n oletukset voivat olla liian lyhyitä rajatapauksen OLED-johdotukselle. Käytä 10 ms tai 13 ms, kun näyttö vastaa NACKilla tai antaa satunnaisia virheitä.",
        "esphomeApiEncryptionExpectsBase64": "ESPHomen API-salaus vaatii base64-arvon, joka on luotu täsmälleen 32 satunnaisesta tavusta.",
        "esphomeDefault50khz": "ESPHomen oletus (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Käytä tätä vain, jos ESPHome Device Builder on versiota 2026.9 vanhempi eikä tunne OTA-salausta. Salasana todentaa päivitykset, mutta laiteohjelmisto lähetetään salaamattomana, ja ESPHome 2026.9+ varoittaa, että se tuhlaa flashia ja RAMia. Laite, jossa on jo salattu laiteohjelmisto, tarvitsee tässä tilassa asennuksen 2026.9+ -builderista (tai flashauksen USB:n kautta), ennen kuin vanhempi builder voi päivittää sen.",
        "esphomeFrameworkDefault": "ESPHomen / kehyksen oletus",
        "esphomeManagerCompatibility": "ESPHome Managerin yhteensopivuus",
        "esphomeNodeNameHaService": "ESPHome-solmun nimi. HA-palvelun etuliite käyttää alaviivoja väliviivojen sijaan.",
        "esphomeNodeNameKeepLowercase": "ESPHome-solmun nimi. Kirjoita se pienillä kirjaimilla ja väliviivoilla.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-solmun nimi. Käytä pieniä kirjaimia, numeroita ja väliviivoja.",
        "esphomeReportsDisplayCommunicationFailed": "Jos ESPHome ilmoittaa, että viestintä näytön kanssa epäonnistui, aloita oletusarvosta tai 50 kHz:stä, vahvista osoite I2C-skannauksen lokista ja tarkista sitten SDA/SCL-johdotus ja ylösvetovastukset.",
        "esphomeSecretsYamlReferences": "Käytä ESPHomen secrets.yaml-viittauksia",
        "expandPreview": "Laajenna esikatselu",
        "expandTimingLedBehaviorControls": "Laajenna nähdäksesi LEDien ajoituksen ja toiminnan säätimet. Ne on oletuksena piilotettu, jotta yleisin johdotus pysyy selkeänä.",
        "expandedViewDisplayBusPer": "Laajennettu näkymä näytön väylälle ja anturikohtaisille LED-lähdöille.",
        "expandedViewEsp32RelayBoard": "Laajennettu näkymä ESP32-relekortille ja RF-vastaanottimen johdotukselle.",
        "expandedViewKeypadDisplayLeds": "Laajennettu näkymä näppäimistölle, näytölle, LEDeille, summerille ja valinnaisten moduulien reitityksille.",
        "fingerprintReader": "Sormenjälkilukija",
        "fingerprintSensing": "Sormenjäljen tunnistus",
        "fingerprintStartupDiagnostics": "Sormenjäljen käynnistysdiagnostiikka",
        "fingerprintUartBaudRate": "Sormenjälkilukijan UART-siirtonopeus",
        "fingerprintWorkflow": "Sormenjälkivirta ”{{action}}” avattu. Tarkista luotu laiteohjelmisto ennen asentamista.",
        "fingerprintWorkflowStage": "Sormenjälkivirta ”{{action}}” avattu vaiheelle {{stage}}. Tarkista, lataa ja asenna korostettu laiteohjelmistovaihe.",
        "firmwareUpdatesApiEncryptionKey": "Laiteohjelmistopäivitykset käyttävät API-salausavainta, joten siirto on salattu eikä erillistä OTA-salasanaa tarvita. Vaatii ESPHome Device Builder 2026.9:n tai uudemman. Jos laite käyttää vielä laiteohjelmistoa, joka on rakennettu ESPHomella ennen versiota 2026.9, builder ei lähetä sille salattua päivitystä: asenna kerran vanhassa tilassa 2026.9+ -builderista ja vaihda sitten takaisin normaaliin tilaan.",
        "firstKeypadWiresInterpretedColumns": "Näppäimistön ensimmäiset johdot luetaan sarakkeina, loput riveinä.",
        "firstKeypadWiresInterpretedRows": "Näppäimistön ensimmäiset johdot luetaan riveinä, loput sarakkeina.",
        "followRubiseBackendPolicy": "Noudata RUBISEn taustajärjestelmän käytäntöä",
        "framework": "Kehys",
        "friendlyDeviceName": "Laitteen näyttönimi",
        "future": "tuleva",
        "generatedPanelServicesMatchAlarm": "Luodut paneelipalvelut vastaavat roolia alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update sekä lähtevät kutsut arm/disarm/keypad_intent. Hälytyspaneelit käyttävät Home Assistantin ESPHome API -palveluja, eivät MQTT:tä.",
        "generatedServicesMatchCredentialReader": "Luodut palvelut vastaavat roolia credential_reader: kanoninen syöte credential_scan sekä siihen liittyvät lukijan palautteen, rekisteröinnin, tunnistuksen ja tilan palvelut. Tämä laite ei koskaan tarjoa virityksen tai viritystilan poiston komentoja eikä koskaan valtuuta tunnisteita paikallisesti.",
        "generationBlockedValidation": "Tarkistus esti luonnin.",
        "genericSensorType": "yleinen",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 on suositeltu oletus yleisimmille ESP32-releversioille. GPIO39:n yläpuoliset nastat näytetään suunnittelua varten, mutta tarkistus estää ne ESP32:lle.",
        "gpioAssignments": "GPIO-määritykset",
        "gpioNumber": "GPIO-numero",
        "greenLed": "Vihreä LED",
        "ground3v3OtherCommonReturn": "Maa, 3V3 ja muut yhteiset paluujohdot jätetään tarkoituksella pois, jotta reititys pysyy luettavana.",
        "groundReturnShownPinoutRouted": "Maa/paluu näytetään vain nastajärjestyksessä. Reititetty esikatselu piirtää vain signaalitien.",
        "howLongDisplayStaysAwake": "Kuinka kauan näyttö pysyy aktiivisena tilanmuutoksen tai uudelleenyhdistämisen jälkeen.",
        "howLongEachSensorLed": "Kuinka kauan jokainen anturin LED palaa toiminnan jälkeen.",
        "howLongPairingSuccessDuplicate": "Kuinka kauan parituksen onnistumis-, kaksoiskappale- tai virheviestit pysyvät näkyvissä.",
        "howLongSensorActivityStays": "Kuinka kauan anturin toiminta pysyy näkyvissä näytöllä.",
        "howLongStartupScreenStays": "Kuinka kauan käynnistysnäyttö pysyy näkyvissä virran kytkemisen jälkeen.",
        "howLongStartupStatusLed": "Kuinka kauan käynnistystila ja LEDien itsetesti pysyvät aktiivisina virran kytkemisen jälkeen.",
        "howManyPerSensorLeds": "Kuinka monta LEDiä anturia kohden tämän paneelin tulee ohjata.",
        "i2cAddress": "I2C-osoite",
        "i2cBusSpeed": "I2C-väylän nopeus",
        "i2cDisplayHeader": "I2C-näytön otsikko",
        "i2cTimeout": "I2C-aikakatkaisu",
        "inputFeedbackWakeDuration": "Hereillä pysymisen kesto syötteen jälkeen",
        "integratedHomeAlarmRfBridge": "Sisäänrakennettu RUBISE RF Bridge",
        "keep0DoNotWant": "Jätä arvoon 0, jos heartbeat-liikenteen ei pidä herättää paneelin näyttöä.",
        "keypad": "Näppäimistö",
        "keypadConnectorStatus": "Näppäimistön liittimien järjestykseksi asetettu {{order}}. Todelliset rivit: {{rows}}. Todelliset sarakkeet: {{columns}}.",
        "keypadDisabled": "Näppäimistö pois käytöstä",
        "keypadRecommendedDefaults": "Suositellut oletukset: A = Viritä kotona, B = Viritä poissa, C = Tyhjennä syöte, D = Poista viritys. #-näppäin voi vahvistaa virityksen poiston ja *-näppäin voi tyhjentää syötetyn PIN-koodin.",
        "keypadSize": "Näppäimistön koko",
        "keypadTransposedHint": "Jos näppäimet vaikuttavat vaihtuneilta, vaihda yllä olevaa liittimien järjestyksen kytkintä sen sijaan, että kirjoittaisit jokaisen nastan käsin uudelleen.",
        "keypadWithSize": "{{size}}-näppäimistö",
        "label": "Nimiö",
        "ledCommandDuration": "LEDin komennon kesto",
        "ledCommandFeedback": "LED komennon kuittauksessa",
        "ledDuringPairing": "LED parituksen aikana",
        "ledHeartbeatDuration": "LED-heartbeatin kesto",
        "ledHoldDuration": "LEDin pitoaika",
        "ledPairingResult": "LED parituksen tuloksessa",
        "ledSelfTestDuration": "LEDin itsetestin kesto",
        "ledSensorEventDuration": "LEDin kesto anturitapahtumassa",
        "ledSensorEvents": "LEDit anturitapahtumissa",
        "ledSlotCount": "LED-paikkojen määrä",
        "ledStartupSelfTest": "LEDin itsetesti käynnistyksessä",
        "ledStateHeartbeat": "LED tilan heartbeatissa",
        "ledStateUpdates": "LEDit tilapäivityksissä",
        "ledTriggeredAlarm": "LED hälytyksen laukeamisessa",
        "ledType": "LED-tyyppi",
        "leds": "LEDit",
        "legacyOtaPasswordEsphomeDevice": "Vanha OTA-salasana (ESPHome Device Builder versiota 2026.9 vanhempi)",
        "lengthEachOffBeepPulse": "Kunkin äänimerkin kesto.",
        "loggerLevel": "Lokitaso",
        "lowCurrent33vActive": "Pienivirtaisia aktiivisia 3,3 V:n summereita voi usein ohjata suoraan ESP32:n GPIO:sta, mutta tarkista ensin virrankulutus.",
        "lowerValuesMakeKeypadPresses": "Pienemmät arvot saavat näppäinpainallukset näkymään näytöllä nopeammin, mutta se lisää uudelleenpiirtoja.",
        "lowerValuesRedrawOledMore": "Pienemmät arvot piirtävät OLEDin uudelleen useammin ja näyttävät muutokset aiemmin.",
        "managedSensor": "Hallittu anturi",
        "managedSensorLabelsComeHome": "Hallittujen anturien nimiöt tulevat RUBISEsta. Syöttö ja maa on jätetty pois, jotta signaalitie pysyy luettavana.",
        "managedSensorLedMap": "Hallittujen anturien LED-kartta",
        "manualBoardId": "Manuaalinen kortin tunnus",
        "mapsOneGpioOutputOne": "Yhdistä GPIO-lähtö hallitun anturin toimintailmaisimeen.",
        "matrixColumns": "Sarakkeet: {{pins}}",
        "matrixRows": "Rivit: {{pins}}",
        "milliseconds": "Millisekuntia",
        "moduleDuplicated": "Moduuli monistettu.",
        "moduleSaved": "Moduuli tallennettu.",
        "mostGrowCompatibleReaders57600": "Useimmat Grow-yhteensopivat lukijat käyttävät 57600:aa. Muuta sitä vain, jos lukijan ohjeissa mainitaan toinen nopeus.",
        "mostSmallOleds0x3cTry": "Useimmat pienet OLEDit käyttävät 0x3C:tä; kokeile 0x3D:tä, jos paneeli ei vastaa.",
        "mustLeast8CharactersUsed": "Käytettäessä vähintään 8 merkkiä.",
        "n100khzStandardMode": "100 kHz – vakiotila",
        "n10khzConservativeOledDefault": "10 kHz – varovainen arvo OLEDille",
        "n10khzTroubleshootingLongWires": "10 kHz – vianmääritys / pitkät johdot",
        "n10msRecommendedEspIdfOled": "10 ms – suositeltu OLEDin vianmääritykseen ESP-IDF:llä",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF:n enimmäisarvo",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDiä",
        "n33vActiveBuzzer": "Aktiivinen 3,3 V:n summeri",
        "n33vActiveBuzzerDirect": "Aktiivinen 3,3 V:n summeri · suora GPIO mahdollinen pienellä virralla",
        "n3Leds": "3 LEDiä",
        "n3x3KeypadsCanCollectDigits": "3x3-näppäimistöt voivat kerätä vain numerot 1–9. Lisää toimintopainikkeet virityksen ja virityksen poiston komennoille.",
        "n433MhzRfReceiver": "433 MHz:n RF-vastaanotin",
        "n50khzConservative": "50 kHz – varovainen",
        "n50khzModerate": "50 kHz – kohtalainen",
        "n50msArduinoStyleForgivingTimeout": "50 ms – väljä Arduino-tyylinen aikakatkaisu",
        "n5vActiveBuzzer": "Aktiivinen 5 V:n summeri",
        "n5vActiveBuzzerDriverTransistor": "Aktiivinen 5 V:n summeri · tarvitaan ohjain tai transistori",
        "n5vActiveBuzzersShouldDriven": "Aktiivisia 5 V:n summereita tulee ohjata transistorin tai ohjainasteen kautta, ei suoraan ESP32:n nastasta.",
        "noBoardSelected": "Korttia ei ole valittu",
        "noManagedSensorsAvailableYet": "Hallittuja antureita ei ole vielä saatavilla. Lisää ne ensin Anturit/Laitteet-alueella ja palaa sitten tänne määrittämään ne LED-paikoille.",
        "noOutgoingServices": "ei lähteviä palveluja",
        "noTagGeneric": "Ei tagia / yleinen",
        "none": "ei mitään",
        "normalizedEsphome": "normalisoitu ESPHomessa",
        "notUsed": "Ei käytössä",
        "offDefaultBecauseStateChanges": "Oletuksena pois käytöstä, koska tilanmuutokset näkyvät yleensä jo näytöllä.",
        "offDefaultKeepNormalActivity": "Oletuksena pois käytöstä, jotta tavallinen toiminta pysyy hiljaisena.",
        "oledDisplay": "OLED-näyttö",
        "oneTwoThreeChannelsDepending": "Käytä yhtä, kahta tai kolmea kanavaa sen mukaan, kuinka monta LED-väriä olet todella kytkenyt.",
        "openSectionTuneDisplayWording": "Avaa tämä osio säätääksesi näyttötekstejä käynnistyksessä, anturitapahtumissa, hälytyspeitoissa ja paritettaessa.",
        "openSectionTuneTextPrinted": "Avaa tämä osio säätääksesi paneelin näytöllä näkyvää tekstiä. Jokainen alla oleva ryhmä ohjaa paneelin eri hetkeä.",
        "openSetupApWithoutPassword": "Avaa asennuksen yhteyspiste ilman salasanaa",
        "optionalBacklightControlTftPresets": "Valinnainen taustavalon ohjaus TFT-esiasetuksille.",
        "optionalConnectReaderPinExplicitly": "Valinnainen. Yhdistä vain lukijan nastaan, joka on selvästi merkitty WAKEUP, TOUCH tai sormentunnistus; muuten jätä tyhjäksi.",
        "optionalModules": "Valinnaiset moduulit",
        "optionalOledsRequiredSomeTft": "Valinnainen OLEDille; vaaditaan joissakin TFT-esiasetuksissa.",
        "optionalResetLineDisplaysExpose": "Valinnainen nollauslinja näytöille, joissa sellainen on.",
        "optionalTftBacklightControl": "Valinnainen TFT-taustavalon ohjaus.",
        "otaPasswordValue": "OTA-salasanan arvo",
        "otaSecretName": "OTA-salaisuuden nimi",
        "otaUpdateSecurity": "OTA-päivitysten suojaus",
        "outputStaysConfiguredHoldTime": "Tämä lähtö pysyy aktiivisena määritetyn pitoajan, kun liitetty anturi ilmoittaa toiminnasta.",
        "pairingResultWakeDuration": "Hereillä pysymisen kesto parituksen tuloksen jälkeen",
        "pathDesignedActiveBuzzersBuilt": "Tämä reitti on tarkoitettu aktiivisille summereille, joissa on sisäänrakennettu oskillaattori. ESP32 vain kytkee summerin päälle ja pois tuottaakseen hälytyksen äänimerkit.",
        "pinMaxLength": "PIN-koodin enimmäispituus",
        "pinPolicyArming": "PIN-käytäntö virittämiseen",
        "pinPolicyDisarming": "PIN-käytäntö virityksen poistamiseen",
        "pinoutPreview13Discrete": "Nastajärjestyksen esikatselu 1–3 yksittäiselle LEDille",
        "pinsColumnsThenRows": "Nastat 1–{{count}} käsitellään sarakkeina, sitten nastat {{start}}–{{end}} riveinä.",
        "pinsColumnsThenRows_one": "Nastat 1–{{count}} käsitellään sarakkeina, sitten nastat {{start}}–{{end}} riveinä.",
        "pinsRowsThenColumns": "Nastat 1–{{count}} käsitellään riveinä, sitten nastat {{start}}–{{end}} sarakkeina.",
        "pinsRowsThenColumns_one": "Nastat 1–{{count}} käsitellään riveinä, sitten nastat {{start}}–{{end}} sarakkeina.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Maa",
        "pn532OutputEsp32ControllerInput": "PN532:n lähtö ESP32-ohjaimen tuloon.",
        "pn532SpiClock": "PN532 SPI -kello",
        "pn532SpiWiring": "PN532 SPI -johdotus",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (tarkista korttisi)",
        "presetsLimitedVerifiedEsphomeDriver": "Esiasetukset rajoittuvat varmennettuihin ESPHomen ohjain-/väyläyhdistelmiin, eivät yleisiin kauppanimiin.",
        "previewShowsCurrentDisplayBus": "Esikatselu näyttää näytön väylän nykyisen johdotuksen ja hallittuihin RUBISE-antureihin yhdistettyjen LED-paikkojen kartan.",
        "previewShowsPhysicalReceiverWiring": "Esikatselu näyttää vain vastaanottimen fyysisen johdotuksen.",
        "quickVisualCheckBeforeSaving": "Nopea silmämääräinen tarkistus ennen tallennusta tai flashausta. Näyttää nykyisen nastasuunnitelman, liittimien järjestyksen ja valinnaiset moduulit.",
        "rc522GndGround": "RC522 GND -> Maa",
        "rc522ResetNotConnected": "RC522 RESET -> Ei kytketty",
        "rc522Vcc3v3": "RC522 VCC -> vain 3V3",
        "readsIso14443NfcTags": "Lukee ISO 14443-A -NFC-tageja ja lähettää jokaisen UID:n RUBISEn tunnisteiden hallintaan.",
        "recommendedAlternativeRc522Rc522Pn532": "Suositeltu vaihtoehto RC522:lle. RC522 ja PN532 sulkevat toisensa pois samassa paneelimäärityksessä.",
        "recommendedDefaultGpio4DataCommon": "Suositeltu oletus: käytä GPIO4:ää DATA:lle yleisissä ESP32-releversioissa. Esikatselu seuraa generaattorin nykyistä valintaa.",
        "recommendedGpios": "Käytä suositeltuja GPIOita",
        "recommendedGpiosMirrorKnownGood": "Suositellut GPIOt vastaavat aiemman ohjaimen koeteltua asettelua. Muokkaa niitä, jos johdotuksesi on erilainen.",
        "recommendedGpiosPreselectedWorkingBaseline": "Suositellut GPIOt on esivalittu toimivaa lähtökohtaa varten. Muuta mitä tahansa niistä johdotuksesi mukaan.",
        "recommendedHomeAssistantAllowsAction": "Suositeltu. Kun Home Assistant sallii toiminnon ilman PIN-koodia, vaadi #-näppäimen painallus ennen lähetystä vahingossa tapahtuvan aktivoinnin estämiseksi.",
        "redLed": "Punainen LED",
        "relayConnectionCaption": "Esikatselu näyttää vain vastaanottimen fyysisen liitännän: DATA -> {{pin}}, sekä 3V3 ja GND.",
        "relayManagerCompat": "Luodut releen purskeet lähetetään kautta {{burst}}, solmu ilmoittautuu käyttäen {{ping}} ja rele tarjoaa {{outgoing}} hallinnan ohjaamaa synkronointia varten. Releen nykyinen roolinprofiili: saapuva {{incoming}}.",
        "relayV3SendsRawRf": "Rele lähettää raakoja RF-purskeita sisäänrakennetun RF Bridgen hallitun reitin kautta.",
        "relayV3WorkflowOpenedRegenerate": "Laitteen tiedosto on auki. Luo se uudelleen, tarkista se ja flashaa laite itse.",
        "relayWiringGuide": "Releen johdotusopas",
        "relayWiringPreview": "Releen johdotuksen esikatselu",
        "requireConfirmationPinFreeActions": "Vaadi vahvistus toiminnoille ilman PIN-koodia",
        "resolvedSpiBus": "SPI-väylä ratkaistu: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-purske vastaanotettu",
        "rfBurstTarget": "RF-purskeen kohde",
        "rfReceiverGpio": "RF-vastaanottimen GPIO",
        "routingLegend": "Reitityksen selite",
        "rowsFirst": "rivit ensin",
        "rowsFirst2": "Rivit ensin",
        "rubisePanelSetting": "Käytä RUBISE-paneelin asetusta",
        "saveBeforeGenerating": "Tallenna moduuli ennen YAMLin luomista, jotta vaihdettu kuvaus viedään.",
        "savedModuleUsedOptionalSecrets": "Tallennetaan tämän moduulin mukana ja käytetään valinnaisessa secrets.yaml-esikatselussa.",
        "savedModuleWrittenDirectlyMain": "Tallennetaan tämän moduulin mukana ja kirjoitetaan suoraan pää-YAMLiin.",
        "screenText": "Teksti näytöllä",
        "seconds": "Sekuntia",
        "secretsModeExplainer": "secrets.yaml-tila pitää laitteen pää-YAMLin siistinä ja viittaa ESPHomen secrets.yamliin tallennettuihin nimiin. Tavallinen tila kirjoittaa avainten ja salasanojen todelliset arvot suoraan luotuun YAMLiin.",
        "secretsModeKeepsMainYaml": "Salaisuustila pitää pää-YAMLin siistinä ja voi luoda vastaavan secrets.yaml-esikatselun. Tavallinen tila kirjoittaa arkaluonteiset arvot suoraan laitteen YAMLiin.",
        "secretsYamlKeyFallbackProvisioning": "secrets.yaml-avain varayhteyspisteen salasanalle. ESPHome-/WPA-salasanojen on oltava vähintään 8 merkkiä.",
        "secretsYamlKeyUsedEsphome": "secrets.yaml-avain, jota ESPHome käyttää API-salaukseen.",
        "secretsYamlKeyUsedLegacy": "secrets.yaml-avain, jota käytetään vanhalle ESPHomen OTA-salasanalle.",
        "selectGpio": "Valitse GPIO",
        "selectManagedSensor": "Valitse hallittu anturi",
        "sendWithoutPin": "Lähetä ilman PIN-koodia",
        "sensorEventRepeatInterval": "Anturitapahtumien toistoväli",
        "sensorEventWakeDuration": "Hereillä pysymisen kesto anturitapahtumaa kohden",
        "sensorLeds": "Anturien LEDit",
        "sensorOfType": "Tyyppiä {{type}} oleva anturi",
        "sensorWakeDuration": "Hereillä pysymisen kesto anturia kohden",
        "sentUpstreamHomeAlarm": "lähetetty RUBISEen",
        "setHardwareSwitchesJumpersSpi": "Aseta laitteen kytkimet/jumpperit SPI-tilaan ennen virran kytkemistä",
        "setPn532BoardSwitchesJumpers": "Aseta PN532-kortin kytkimet tai jumpperit SPI-tilaan ennen virran kytkemistä. Noudata juuri sinun moduuliisi painettuja jännitevaatimuksia.",
        "setupApPasswordValue": "Asennuksen yhteyspisteen salasanan arvo",
        "setupApSecretName": "Asennuksen yhteyspisteen salaisuuden nimi",
        "setupApSecurity": "Asennuksen yhteyspisteen suojaus",
        "shownHomeAssistantUsedSetup": "Näytetään Home Assistantissa ja käytetään asennuksen yhteyspisteen nimenä.",
        "showsTimeAlarmStateMost": "Näyttää kellonajan, hälytystilan ja hallitun anturin viimeisimmän toiminnan.",
        "signalFlow": "Signaalin kulku",
        "singleColumnLayoutShownSmaller": "Yhden sarakkeen asettelu näytetään pienemmille anturiryhmille.",
        "singleLedsShownStandardTwo": "Yksittäiset LEDit näytetään tavallisina kaksinastaisina komponentteina. Syöttö- ja yhteiset paluut näkyvät vain nastajärjestyksessä, eikä niitä reititetä.",
        "spiDisplayHeader": "SPI-näytön otsikko",
        "startupMessageDuration": "Käynnistysviestin kesto",
        "startupScreenDuration": "Käynnistysnäytön kesto",
        "stateChangeRepeatInterval": "Tilanmuutosten toistoväli",
        "stateCheckerCaption": "Tilantarkistin yhdistää jokaisen LED-paikan hallittuun RUBISE-anturiin, joten laitteen paneeli heijastaa anturinhallinnan todellisia tunnuksia kiinteiden nimien sijaan.",
        "stateCheckerReusesVerifiedDisplay": "Tilantarkistin käyttää uudelleen hälytyspaneelin varmennettujen näyttöesiasetusten luetteloa, mutta tässä luodaan vain näyttö- ja lähtötoiminnot.",
        "stateCheckerUsesManagedSensor": "Tilantarkistin käyttää hallittujen RUBISE-anturien tunnuksia. Määritä anturit tässä generaattorissa sen sijaan, että kiinnittäisit sensor_1, sensor_2 jne.",
        "stateCheckerWiringGuide": "Tilantarkistimen johdotusopas",
        "stateCheckerWiringPreview": "Tilantarkistimen johdotuksen esikatselu",
        "stateHeartbeatWakeDuration": "Hereillä pysymisen kesto tilan heartbeatia kohden",
        "stateUpdateWakeDuration": "Hereillä pysymisen kesto tilapäivitystä kohden",
        "stateWakeDuration": "Hereillä pysymisen kesto tilaa kohden",
        "switchBetweenSecondsMillisecondsEditing": "Vaihda sekuntien ja millisekuntien välillä muokatessasi näytön ja LEDien aikoja.",
        "taggedBlue": "Merkitty siniseksi",
        "taggedGreen": "Merkitty vihreäksi",
        "taggedRed": "Merkitty punaiseksi",
        "theseLabelsFeedStraightGenerated": "Nämä nimiöt syöttävät suoraan luotua näytön lambdaa, joten voit muuttaa paneelin tekstejä muokkaamatta YAMLia käsin viennin jälkeen.",
        "theseLabelsFeedStraightGenerated2": "Nämä nimiöt syöttävät suoraan tilantarkistimen luotua näytön lambdaa, joten voit mukauttaa paneelin tekstejä muokkaamatta YAMLia käsin viennin jälkeen.",
        "timingEditorUnits": "Ajoitusmuokkaimen yksiköt",
        "timingValuesStoredMillisecondsCan": "Ajat tallennetaan millisekunteina. Täällä voit muokata niitä sekunteina tai raakoina millisekunteina.",
        "timingsOptionalDisplayWordingState": "Valinnaiset ajat ja näyttötekstit tilantarkistimen paneelille.",
        "transistorDriverStage5vActive": "Käytä transistoria tai ohjainastetta aktiivisille 5 V:n summereille. Generaattori säilyttää saman GPIO-logiikan, mutta laitteistopolun on oltava puskuroitu.",
        "triggerRepeatInterval": "Laukeamisen toistoväli",
        "triggeredWakeDuration": "Hereillä pysymisen kesto laukeamista kohden",
        "uartLinesCrossEsp32Tx": "UART-linjat ristiin: ESP32 TX → lukijan RX ja lukijan TX → ESP32 RX. Käytä yhteistä maata ja jännitettä, jonka juuri tämä lukijamalli vaatii.",
        "unassigned": "Ei määritetty",
        "upThreeSeparateSingleColor": "Käytä enintään kolmea itsenäistä yksiväristä LEDiä. Kun merkitset ne punaiseksi, vihreäksi ja siniseksi, ne toimivat erillisenä RGB-ilmaisimena.",
        "usedGenerateOptionalSecretsYaml": "Käytetään valinnaisen secrets.yaml-esikatselun luomiseen. Annettaessa vähintään 8 merkkiä.",
        "usedGenerateOptionalSecretsYaml2": "Käytetään valinnaisen secrets.yaml-esikatselun luomiseen.",
        "usedOledDisplayBus": "Käytetään OLED-näytön väylälle.",
        "useful3x3KeypadsPanelsDedicated": "Hyödyllinen 3x3-näppäimistöille tai paneeleille, joissa on omat Kotona/Poissa/Poista viritys -painikkeet.",
        "usesEsphomeFingerprintGrowOver": "Käyttää ESPHomen fingerprint_grow-komponenttia UART:n kautta. Rekisteröinnin ja todennuksen hoitaa keskitetysti tunnisteiden hallinta.",
        "vcc3v3GndGroundIrq": "VCC: vain 3V3 · GND: Maa · IRQ: Ei kytketty",
        "visualGuideDisplayBusSensor": "Visuaalinen opas näytön väylään ja generaattorissa tällä hetkellä määritettyihin anturien LED-lähtöihin.",
        "visualGuideEsp32RelayBoard": "Visuaalinen opas ESP32-relekorttiin ja RF-vastaanottimen johdotukseen.",
        "wakeDisplayShowState": "Herätä näyttö / näytä tila",
        "wiringBoardPins": "Korttisi pinnit",
        "wiringBoardPinsHelp": "Laske pinnit korttisi molemmilta reunoilta ja valitse tästä sama määrä.",
        "wiringBuiltInScreen": "Kortissa valmiina, ei kytkettävää.",
        "wiringChoiceCaution": "{{net}}, myös ESP32 itse käyttää tätä",
        "wiringChoiceSwap": "{{net}}, vaihda paikkaa: {{pin}}",
        "wiringChoosePin": "Valitse pinni",
        "wiringClear": "Poista merkinnät",
        "wiringFit": "Sovita ikkunaan",
        "wiringFixAll": "Korjaa kaikki",
        "wiringFixMove": "Siirrä: {{pins}}",
        "wiringFixScreen": "Käytä näitä pinnejä",
        "wiringFixUse": "Käytä: {{pins}}",
        "wiringGenericBoard": "RUBISE ei tiedä, missä pinnit ovat tällä kortilla, joten se luettelee vain käytössä olevat. Noudata korttiin painettuja nimiä.",
        "wiringIntro": "Osoita johtoa, pinniä tai osaa, niin näet sen kytkennän. Merkitse jokainen kytkentä tehdyksi sitä mukaa kuin teet sen.",
        "wiringIssueBoot": "ESP32 tarkistaa käynnistyessään myös nämä pinnit: {{pins}}. Jos kortti ei käynnisty, kun kaikki on kytketty, siirrä jokin niistä toiseen pinniin.",
        "wiringIssueBuiltIn": "Tämän kortin näyttö on kytketty kiinteisiin pinneihin, joten asetusten on vastattava niitä: {{pins}}.",
        "wiringIssueConflict": "{{pin}} on käytössä useammin kuin kerran: {{parts}}.",
        "wiringIssueConsole": "USB-yhteys käyttää myös näitä pinnejä: {{pins}}. Lataus USB:n kautta voi epäonnistua, kun niihin on kytketty jotakin.",
        "wiringIssueFlash": "{{pin}} kuuluu ESP32:n omaan muistiin, eikä sitä voi käyttää.",
        "wiringIssueInputOnly": "{{pin}} voi vain lukea signaaleja, joten se ei voi ohjata: {{parts}}.",
        "wiringIssueMissing": "{{pin}}: pinniä ei ole vielä valittu.",
        "wiringIssueNoPull": "{{pin}}: ESP32:ssa ei ole tälle sisäistä ylös- tai alasvetovastusta, joten se pitäisi lisätä itse ({{parts}}).",
        "wiringIssueNotOnBoard": "{{pin}} ei ole tämän kortin pinnien joukossa.",
        "wiringIssueOctal": "Kortit, joissa on lisämuistia (moduulin nimen lopussa on R8 tai R16), käyttävät siihen näitä pinnejä: {{pins}}. Tarkista omasi, ennen kuin kytket niihin mitään.",
        "wiringMove": "{{pin}} on kytketty: {{net}}. Siirrä se valitsemalla valaistu pinni. Vihreät pinnit ovat vapaita. Oranssit ovat toisen johdon käytössä, jolloin johdot vaihtavat paikkaa, tai niillä on toinen tehtävä ESP32:ssa.",
        "wiringMoveMissing": "{{pin}}: pinniä ei ole vielä valittu. Valitse jokin valaistuista pinneistä.",
        "wiringMoveNone": "Mikään muu tämän kortin pinni ei sovi: {{pin}}.",
        "wiringMoveTo": "Siirrä pinniin",
        "wiringNeedBaseResistor": "1 kΩ:n vastus transistorille",
        "wiringNeedBreadboard": "Koekytkentälevy tai piirilevy juottamista varten",
        "wiringNeedButton": "Painonappi",
        "wiringNeedBuzzer3": "Aktiivinen summeri, 3,3 V",
        "wiringNeedBuzzer5": "Aktiivinen summeri, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω:n vastus LEDeille",
        "wiringNeedPullResistor": "10 kΩ:n vastus pinneille, joissa ei ole sisäistä vastusta",
        "wiringNeedRgbAnode": "RGB-LED, yhteinen anodi",
        "wiringNeedRgbCathode": "RGB-LED, yhteinen katodi",
        "wiringNeedTransistor": "NPN-transistori, esimerkiksi BC547 tai 2N2222",
        "wiringNeedUsb": "USB-kaapeli, joka siirtää myös dataa, ei vain virtaa",
        "wiringNeedWires": "Hyppylankoja, mielellään muutama ylimääräinen",
        "wiringNeeds": "Mitä tarvitset",
        "wiringNoFreePin": "Tähän ei ole enää vapaata pinniä. Poista jokin osa käytöstä tai käytä korttia, jossa on enemmän pinnejä.",
        "wiringNotConnected": "Ei kytketty",
        "wiringPinCount": "{{count}} pinniä",
        "wiringPlaceLeft": "Kortin vasen reuna, pinni {{hole}} antennin päästä laskien",
        "wiringPlaceLeftInner": "Vasen puoli, sisempi rivi, pinni {{hole}} antennin päästä laskien",
        "wiringPlaceRight": "Kortin oikea reuna, pinni {{hole}} antennin päästä laskien",
        "wiringPlaceRightInner": "Oikea puoli, sisempi rivi, pinni {{hole}} antennin päästä laskien",
        "wiringPreview": "Johdotuksen esikatselu",
        "wiringPrint": "Tulosta",
        "wiringPrintCheck": "Tarkista ennen kuin kytket mitään",
        "wiringPrintPart": "Osa",
        "wiringPrintPin": "Osan pinni",
        "wiringPrintPlace": "Mistä se löytyy",
        "wiringPrintProblems": "Ratkaise nämä ongelmat ennen kuin kytket mitään",
        "wiringPrintTarget": "Kytketään",
        "wiringPrintWires": "Kytkennät",
        "wiringProgress": "{{done}}/{{total}} kytketty",
        "wiringRail": "{{net}}-kisko",
        "wiringRailHint": "Kisko on koekytkentälevyn pitkä rivi tai pieni riviliitin. Yksi johto kortilta syöttää sitä, ja jokainen osa, joka tarvitsee jännitteen {{net}}, kytketään siihen.",
        "wiringRails": "Virtakiskot",
        "wiringResistor": "220–330 Ω:n vastus sarjaan joka värille",
        "wiringSave": "Tallenna kuva",
        "wiringStepBack": "Takaisin",
        "wiringStepCount": "Johto {{step}}/{{total}}",
        "wiringStepDone": "Valmis, seuraava",
        "wiringStepPower": "Pidä kortti irti virrasta, kun kytket johtoja.",
        "wiringStepSkip": "Ohita",
        "wiringSteps": "Kytke vaihe vaiheelta",
        "wiringStepsFinished": "Kaikki on kytketty",
        "wiringStepsFinishedHelp": "Tarkista vielä kerran ennen virran kytkemistä, ettei mikään 3V3- tai 5V-johto kosketa GND:tä.",
        "wiringStepsLeave": "Näytä kaikki",
        "wiringTick": "{{part}}: {{pin}} kohteeseen {{target}}",
        "wiringTransistor": "Käytä NPN-transistoria, kuten BC547 tai 2N2222. Sen jalkojen järjestys (C, B, E) vaihtelee tyypeittäin, joten tarkista omasi.",
        "wiringUartCross": "TX ja RX kytketään ristiin",
        "wiringVoltageChoice": "Tarkista moduulisi: jotkin tarvitsevat 3,3 V, toiset 5 V.",
        "wiringWhichBoard": "Korttisi",
        "wiringWhichBoardHelp": "Tällä tunnuksella on useamman muotoisia kortteja. Valitse se, joka näyttää omaltasi.",
        "wiringZoomIn": "Lähennä",
        "wiringZoomOut": "Loitonna",
        "writePlainValuesYaml": "Kirjoita tavalliset arvot YAMLiin",
        "writtenDirectlyMainYaml": "Kirjoitetaan suoraan pää-YAMLiin.",
        "writtenDirectlyMainYamlMust": "Kirjoitetaan suoraan pää-YAMLiin. Vähintään 8 merkkiä.",
        "yamlCopied": "YAML kopioitu.",
        "yamlGenerated": "YAML luotu.",
        "messages": {
          "state_checker_startup": {
            "title": "Käynnistys ja lepo",
            "description": "Avaa tekstin, joka näytetään, kun näyttö käynnistyy, odottaa aikaa tai on irti Home Assistantista.",
            "fields": {
              "startup_title": {
                "label": "Käynnistyksen otsikko",
                "help": "Yläotsikko, joka näytetään käynnistyksen aikana."
              },
              "startup_line1": {
                "label": "Käynnistysrivi 1",
                "help": "Käynnistyksen päärivi, kun tarkistin tulee verkkoon."
              },
              "startup_line2": {
                "label": "Käynnistysrivi 2",
                "help": "Toissijainen käynnistysrivi otsikon alla."
              },
              "no_time": {
                "label": "Aikaa ei saatavilla -nimiö",
                "help": "Näytetään, kun tarkistimella ei vielä ole kelvollista kelloa."
              },
              "ha_off": {
                "label": "HA ei yhteydessä -nimiö",
                "help": "Näytetään, kun Wi-Fi toimii mutta HA:n API ei ole yhteydessä."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Anturien ja hälytyksen peitot",
            "description": "Avaa nimiöt nykyiselle anturitoiminnalle, anturin varanimelle sekä virityksen ja lähtölaskennan viesteille.",
            "fields": {
              "sensor_title": {
                "label": "Anturitapahtuman otsikko",
                "help": "Näytetään niin kauan kuin LED- tai anturitapahtumapeitto on aktiivinen."
              },
              "sensor_fallback": {
                "label": "Anturin varanimi",
                "help": "Käytetään, kun Home Assistant ei anna anturin nimeä."
              },
              "alarm_fallback": {
                "label": "Hälytyksen varanimiö",
                "help": "Varateksti, jos laukeavalla hälytyksellä ei ole anturin nimiötä."
              },
              "pending_title": {
                "label": "Virityksen otsikko",
                "help": "Näytetään, kun järjestelmä laskee kohti viritettyä tilaa."
              },
              "entry_title": {
                "label": "Sisääntuloviiveen otsikko",
                "help": "Näytetään, kun sisääntuloviive on käynnissä ja virityksen voi vielä poistaa."
              },
              "pending_default_mode": {
                "label": "Virityksen vara-tila",
                "help": "Käytetään, kun viritetyn tilan teksti puuttuu."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Paritusviestit",
            "description": "Avaa nimiöt, joita käytetään parituksen aikana sekä tuloksille onnistui, kaksoiskappale tai epäonnistui.",
            "fields": {
              "pairing_title": {
                "label": "Parituksen otsikko",
                "help": "Otsikko, joka näytetään niin kauan kuin paritustila on aktiivinen."
              },
              "pairing_result_title": {
                "label": "Parituksen tuloksen otsikko",
                "help": "Otsikko, joka näytetään, kun paritus päättyy."
              },
              "pairing_success": {
                "label": "Onnistuneen parituksen teksti",
                "help": "Pääteksti, joka näytetään, kun paritus onnistuu."
              },
              "pairing_duplicate": {
                "label": "Kaksoisparituksen teksti",
                "help": "Pääteksti, joka näytetään, kun anturi on jo tunnettu."
              },
              "pairing_fail": {
                "label": "Epäonnistuneen parituksen teksti",
                "help": "Pääteksti, joka näytetään, kun paritus epäonnistuu."
              }
            }
          },
          "startup_idle": {
            "title": "Käynnistys ja lepo",
            "description": "Avaa tekstin, joka näytetään, kun paneeli käynnistyy, odottaa aikaa tai on joutilas mutta ei vielä täysin yhteydessä.",
            "fields": {
              "startup_title": {
                "label": "Käynnistyksen otsikko",
                "help": "Yläotsikko, joka näytetään käynnistysnäytön aikana."
              },
              "startup_line1": {
                "label": "Käynnistysrivi 1",
                "help": "Ensimmäinen päärivi, kun paneeli tulee verkkoon."
              },
              "startup_line2": {
                "label": "Käynnistysrivi 2",
                "help": "Toissijainen rivi käynnistysviestin alla."
              },
              "no_time": {
                "label": "Aikaa ei saatavilla -nimiö",
                "help": "Näytetään, kun paneelilla ei vielä ole kelvollista kelloa."
              },
              "ha_off": {
                "label": "HA ei yhteydessä -nimiö",
                "help": "Näytetään, kun paneelissa on virta mutta Home Assistant ei ole yhteydessä."
              }
            }
          },
          "arming_pin": {
            "title": "Viritys ja PIN-kehotteet",
            "description": "Avaa tekstin, jota käytetään lähtölaskennalle, PIN-syötön valmiudelle ja paikalliselle näppäimistövirralle.",
            "fields": {
              "pending_title": {
                "label": "Virityksen otsikko",
                "help": "Otsikko, joka näytetään, kun järjestelmä laskee kohti viritettyä tilaa."
              },
              "entry_title": {
                "label": "Sisääntuloviiveen otsikko",
                "help": "Näytetään, kun sisääntuloviive on käynnissä ja virityksen voi vielä poistaa."
              },
              "pending_default_mode": {
                "label": "Virityksen vara-tila",
                "help": "Vara-tilan teksti, joka näytetään, kun tiettyä viritettyä tilaa ei ole saatavilla."
              },
              "pin_ready_title": {
                "label": "PIN valmis -otsikko",
                "help": "Otsikko, joka näytetään numeroiden syöttämisen jälkeen, kun paneeli odottaa toimintoa."
              },
              "pin_ready_detail": {
                "label": "PIN valmis -lisätieto",
                "help": "Pienempi ohjerivi, joka näytetään PIN valmis -otsikon alla."
              },
              "action_selected_title": {
                "label": "Valitun toiminnon otsikko",
                "help": "Pieni otsikko, joka näytetään virityksen tai virityksen poiston toiminnon valinnan jälkeen, kun paneeli odottaa todennusta."
              },
              "pin_confirm_detail": {
                "label": "Vahvistuksen lisätieto",
                "help": "Pienempi ohjerivi, joka näytetään toiminnon valinnan jälkeen ja jossa yleensä pyydetään syöttämään PIN-koodi ja vahvistamaan #:lla."
              },
              "pinless_confirm_detail": {
                "label": "Vahvistuksen lisätieto ilman PIN-koodia",
                "help": "Ohjerivi, joka näytetään, kun toiminto ilman PIN-koodia odottaa vahvistusta."
              },
              "cmd_pin_entry": {
                "label": "PIN-syötön nimiö",
                "help": "Komentopeiton teksti, joka näytetään numeroita syötettäessä."
              },
              "cmd_pin_ready": {
                "label": "PIN valmis -nimiö",
                "help": "Komentopeiton teksti, jota käytetään, kun näppäimistövirta ilmoittaa PIN-koodin olevan valmis."
              }
            }
          },
          "sensor_alarm": {
            "title": "Anturien ja hälytyksen peitot",
            "description": "Avaa nimiöt, joita käytetään, kun anturitoiminta, vara-hälytystila tai yleiset komentopeitot näkyvät näytöllä.",
            "fields": {
              "sensor_title": {
                "label": "Anturitapahtuman otsikko",
                "help": "Otsikko, joka näytetään nykyisen anturi- tai tapahtumapeiton yläpuolella."
              },
              "sensor_fallback": {
                "label": "Anturin varanimi",
                "help": "Käytetään, kun Home Assistantista ei ole saatavilla anturin nimeä."
              },
              "alarm_fallback": {
                "label": "Hälytyksen varanimiö",
                "help": "Varanimiö, jota käytetään, kun paneeli tarvitsee yleisen hälytyksen nimen."
              },
              "command_title": {
                "label": "Komennon otsikko",
                "help": "Otsikko, joka näytetään tilapäisten komento- tai toimintoviestien yläpuolella."
              }
            }
          },
          "pairing": {
            "title": "Paritusviestit",
            "description": "Avaa tekstin, jota käytetään paritustilan aikana sekä tuloksille onnistui, kaksoiskappale tai epäonnistui.",
            "fields": {
              "pairing_title": {
                "label": "Parituksen otsikko",
                "help": "Otsikko, joka näytetään niin kauan kuin paritustila on aktiivinen."
              },
              "pairing_result_title": {
                "label": "Parituksen tuloksen otsikko",
                "help": "Otsikko, joka näytetään, kun parituksen tulos esitetään."
              },
              "pairing_success": {
                "label": "Onnistuneen parituksen teksti",
                "help": "Pääasiallinen tulosteksti onnistuneelle paritukselle."
              },
              "pairing_duplicate": {
                "label": "Kaksoisparituksen teksti",
                "help": "Pääasiallinen tulosteksti, kun anturi on jo tunnettu."
              },
              "pairing_fail": {
                "label": "Epäonnistuneen parituksen teksti",
                "help": "Pääasiallinen tulosteksti, kun paritus epäonnistuu."
              }
            }
          },
          "commands": {
            "title": "Komentojen ja toimintojen nimiöt",
            "description": "Avaa paikallisen palautteen lyhyet nimiöt, kun paneeli herää, yhdistää, menettää Wi-Fin, suorittaa toimintoja tai lukee RFID-/sormenjälkitapahtumia.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Paneeli valmis",
                "help": "Näytetään, kun paneeli on käynnistynyt ja valmis."
              },
              "cmd_waiting_for_ha": {
                "label": "Odotetaan HA:ta",
                "help": "Näytetään, kun komento odottaa Home Assistantia tai kun API-yhteys ei ole käytettävissä."
              },
              "cmd_ha_connected": {
                "label": "HA yhdistetty",
                "help": "Näytetään, kun HA:n API-yhteys on palautunut."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi katkesi",
                "help": "Näytetään, kun paneeli menettää Wi-Fi-yhteyden."
              },
              "cmd_cleared": {
                "label": "Syöte tyhjennetty",
                "help": "Näytetään sen jälkeen, kun Tyhjennä syöte -toiminto on poistanut syötetyn PIN-koodin."
              },
              "cmd_disarm_first": {
                "label": "Varoitus: poista ensin viritys",
                "help": "Näytetään, kun yritetään virittää hälytyksen ollessa laukennut."
              },
              "cmd_arm_home": {
                "label": "Viritä kotona",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää Viritä kotona."
              },
              "cmd_arm_away": {
                "label": "Viritä poissa",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää Viritä poissa."
              },
              "cmd_arm_night": {
                "label": "Viritä yöksi",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää Viritä yöksi."
              },
              "cmd_arm_vacation": {
                "label": "Viritä lomalle",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää Viritä lomalle."
              },
              "cmd_arm_custom_bypass": {
                "label": "Mukautettu ohitus",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää mukautettua ohitusta."
              },
              "cmd_disarm": {
                "label": "Poista viritys",
                "help": "Toimintonimiö, joka näytetään, kun paneeli pyytää Poista viritys."
              },
              "cmd_pairing": {
                "label": "Paritustoiminto",
                "help": "Toimintonimiö, joka näytetään, kun paneeli aloittaa parituksen."
              },
              "cmd_no_action": {
                "label": "Ei toimintoa",
                "help": "Näytetään, kun näppäin tai painike on tarkoituksella määritetty tekemään ei mitään."
              },
              "cmd_rfid_tag": {
                "label": "RFID-tagi",
                "help": "Näytetään, kun RFID-/NFC-tagi luetaan."
              },
              "cmd_finger": {
                "label": "Sormea skannataan",
                "help": "Näytetään, kun sormenjälkilukija odottaa sormea."
              },
              "cmd_finger_ok": {
                "label": "Sormi tunnistettu",
                "help": "Näytetään, kun sormenjälkilukija ilmoittaa onnistuneesta osumasta."
              },
              "cmd_finger_fail": {
                "label": "Sormea ei tunnistettu",
                "help": "Näytetään, kun sormenjälkilukija ilmoittaa, ettei osumaa löytynyt."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-vastaanotinsilta, joka välittää puskuroidut 433 MHz:n purskeet Home Assistantille.",
          "state_checker": "ESP32-hälytyksen toimintapaneeli, jossa on yksi LED anturia kohden ja yhteinen tilanäyttö.",
          "alarm_panel": "ESP32-hälytyspaneeli, jossa on näppäimistö ja näyttö sekä valinnaiset painikkeet, RC522 ja sormenjälkilukija.",
          "credential_reader": "Erillinen ESP32 NFC-/sormenjälkilukija, jossa on valinnainen paikallinen tilapalaute."
        }
      }
    },
    "validation": {
      "required": "Pakollinen",
      "invalid": "Virheellinen"
    },
    "dialogs": {
      "confirmDelete": "Vahvista poisto",
      "confirm": "Vahvista"
    },
    "notifications": {
      "title": "Ilmoitukset",
      "general": {
        "label": "Yleiset",
        "shortcuts": {
          "title": "Pikavalinnat",
          "devices": {
            "title": "Laitteet",
            "description": "Tarkista ilmoituslaitteet ja äänenvoimakkuuden ohituksen käyttäytyminen.",
            "action": "Avaa laitteet"
          },
          "groups": {
            "title": "Ryhmät",
            "description": "Luo ja ylläpidä ilmoitusryhmiä.",
            "action": "Avaa ryhmät"
          },
          "rules": {
            "title": "Säännöt",
            "description": "Valitse, kuka saa kunkin hälytystapahtuman.",
            "action": "Avaa säännöt"
          },
          "escalation": {
            "title": "Eskalointi",
            "description": "Ota yhteys lisäkohteisiin, jos hälytys- tai SOS-tapahtuma pysyy ratkaisemattomana.",
            "action": "Avaa eskalointi"
          },
          "reminder": {
            "title": "Muistutus",
            "description": "Määritä yhä lauenneen tilan muistutusilmoitukset.",
            "action": "Avaa muistutus"
          },
          "messageEditor": {
            "title": "Viestieditori",
            "description": "Mukauta ilmoitustekstiä kielen ja tapahtuman mukaan.",
            "action": "Avaa viestieditori"
          },
          "actionable": {
            "title": "Toiminnalliset ilmoitukset",
            "description": "Salli luotettujen mobiiliilmoitusten tarjota turvallisia hälytys- ja SOS-toimintoja.",
            "action": "Avaa toiminnalliset ilmoitukset"
          }
        }
      },
      "devices": {
        "label": "Laitteet",
        "defaultMode": "Oletusilmoitustila",
        "defaultModeHelp": "Käytetään jokaiselle ilmoitustyypille, jolla ei ole omaa tilaa tällä laitteella, mukaan lukien Hälytys lauennut ja Yhä lauenneen muistutus. Vakavuuskäyttäytyminen, jota et koskaan muuttanut, seuraa tätä tilaa eikä ole koskaan äänekkäämpi.",
        "severity": {
          "warning": "Varoitus",
          "info": "Info",
          "critical": "Kriittinen",
          "emergency": "Hätä"
        },
        "severityBehavior": {
          "title": "Vakavuuskäyttäytyminen",
          "description": "Valitse, lähettääkö kukin vakavuus äänettömiä, värinä- vai ääni-ilmoituksia.",
          "osWarning": "Puhelimen käyttöjärjestelmät voivat silti soveltaa omia ääni- ja tarkennussääntöjään, ellei äänenvoimakkuuden ohitusta ole otettu käyttöön.",
          "resetDefaults": "Palauta oletukset"
        },
        "volumeOverride": {
          "title": "Äänenvoimakkuuden ohitus",
          "description": "Käytä kriittisiä ilmoituspayloadeja valituille vakavuuksille, kun tehokas tila on Ääni.",
          "allow": "Salli äänenvoimakkuuden/laitteen ohitus",
          "severities": "Ohita vakavuudet",
          "profile": "Ohitusprofiili",
          "profileCritical": "Kriittinen ilmoitus",
          "profileAndroidAlarmStream": "Androidin hälytysvirta",
          "profileIosCritical": "iOS:n kriittinen hälytys",
          "warning": "Ota tämä käyttöön vain hälytysvakavuuksille, joiden tulee ohittaa normaali laitteen äänenvoimakkuuskäyttäytyminen.",
          "test": "Lähetä kriittinen testi-ilmoitus",
          "testSent": "Testi-ilmoitus lähetetty.",
          "testFailed": "Testi-ilmoitus epäonnistui.",
          "lastTest": "Viimeisimmän testin tiedot",
          "effectiveMode": "Tehokas tila",
          "overrideActive": "Ohitus aktiivinen",
          "service": "Palvelu",
          "payloadPreview": "Payloadin esikatselu",
          "platformUnknownChooseProfile": "Alustaa ei havaittu. Valitse Androidin hälytysvirta tai iOS:n kriittinen hälytys manuaalisesti luotettavaa ohituskäyttäytymistä varten."
        },
        "platform": {
          "title": "Alusta",
          "detected": "Havaittu alusta",
          "effective": "Tehokas alusta",
          "source": "Lähde",
          "confidence": {
            "label": "Luotettavuus",
            "high": "Korkea",
            "medium": "Keskitaso",
            "low": "Matala",
            "unknown": "Tuntematon"
          },
          "override": "Alustan ohitus",
          "auto": "Automaattinen tunnistus",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Tuntematon / varovainen",
          "help": "Automaattinen tunnistus käyttää Home Assistantin mobiilisovelluksen metatietoja, kun ne ovat saatavilla. Jos tunnistus on väärä, valitse Android tai iOS manuaalisesti.",
          "detectedAndroidRecommendation": "Suositeltu ohitusprofiili: Androidin hälytysvirta.",
          "detectedIosRecommendation": "Suositeltu ohitusprofiili: iOS:n kriittinen hälytys.",
          "unknownWarning": "Alustaa ei havaittu. Valitse Androidin hälytysvirta tai iOS:n kriittinen hälytys manuaalisesti luotettavaa ohituskäyttäytymistä varten.",
          "profileMismatchWarning": "Valittu profiili ei vastaa havaittua alustaa. RUBISE kunnioittaa silti nimenomaista profiiliasi.",
          "sources": {
            "mobile_app_device_info": "Mobiilisovelluksen laitetiedot",
            "mobile_app_entities": "Mobiilisovelluksen entiteetit",
            "service_name": "Notify-palvelun nimi",
            "device_id": "Laitteen tunnus",
            "manual": "Manuaalinen ohitus",
            "auto": "Automaattinen tunnistus",
            "unknown": "Tuntematon"
          }
        },
        "defaultModeClarification": "Ilmoitustyypille valittu tila on aina voimassa. Muuten hälytys-, sisääntuloviive-, viritys- ja muistutusilmoitukset käyttävät tätä oletustilaa riippumatta siitä, minkä vakavuuden viritystila tai Viestieditori asettaa. SOS- ja Anturihuomautus-säännöt käyttävät alla olevaa vakavuuskäyttäytymistä.",
        "receipts": {
          "title": "Companionin vastaanoton seuranta",
          "description": "Kun tuettu, pyydä Home Assistant Companion -sovellusta vahvistamaan, että puhelin vastaanotti tämän ilmoituksen. Tämä ei todista, että käyttäjä luki sen.",
          "automatic": "Automaattinen",
          "request": "Pyydä aina",
          "disabled": "Pois käytöstä"
        },
        "setupMoved": {
          "open": "Avaa Ilmoituslaitteet",
          "enabled": "{{count}} käytössä",
          "enabled_one": "{{count}} käytössä",
          "removed": "{{count}} poistettua",
          "removed_one": "{{count}} poistettu",
          "total": "{{count}} aktiivista kohdetta",
          "total_one": "{{count}} aktiivinen kohde",
          "title": "Ilmoituslaitteen asennus on siirretty",
          "help": "Ryhmät, tapahtumasäännöt, eskalointikäytännöt, Viestieditorin pohjat ja ilmoitushistoria pysyvät kohdassa Ilmoitukset.",
          "description": "Laitteiden etsintä, toimitusasetukset, testaus, korjaus, Companionin tietoturva ja poisto hallitaan nyt yhdessä kohdassa Laitteet."
        },
        "lockScreenPrivacy": {
          "full": "Näytä koko sisältö",
          "title": "Lukitusnäytön yksityisyys",
          "hide_sensitive": "Piilota arkaluonteiset tiedot",
          "generic": "Näytä yleinen hälytysilmoitus",
          "hide_names": "Piilota käyttäjien ja anturien nimet",
          "duress": "Pakkoilmoitukset käyttävät aina huomaamatonta yleistä hälytystä eivätkä koskaan näytä toimintoja tai mediaa.",
          "companionNote": "Companion-sovelluksessa tämä teksti korvaa koko ilmoituksen, ei vain lukitusnäytön näkymää, eikä piilotetuissa ilmoituksissa ole painikkeita tai kuvia. RUBISEen siirtyneen puhelimen Companion-kopio noudattaa myös tiukempaa RUBISE-asetusta.",
          "description": "Valitse, mitä RUBISE-sovellus saa paljastaa ennen puhelimen lukituksen avaamista. Auktoritatiivinen ilmoitusten saapuneet-kansio ei muutu."
        },
        "alarmPresentation": {
          "title": "Lauenneen hälytyksen ilmoitus",
          "description": "Miten tämä laite näyttää lauenneen hälytyksen tai SOS:n. Pakkohälytykset pysyvät aina huomaamattomina.",
          "defaultsPanel": "Hälytyspaneelit aloittavat koko näytön ilmoituksella ja hälytyssireenillä.",
          "defaultsPersonal": "Henkilökohtaiset puhelimet aloittavat tavallisella ilmoituksella.",
          "style": "Ilmoitustyyli",
          "styles": {
            "notification": "Ilmoitus",
            "full_screen": "Koko näyttö, lukitusnäytön päällä"
          },
          "sound": "Ääni",
          "sounds": {
            "default": "Sama kuin ilmoitusasetukset",
            "alarm": "Hälytyssireeni",
            "notification": "Ilmoitusääni",
            "vibrate": "Vain värinä",
            "silent": "Äänetön"
          },
          "persistent": "Pidä, kunnes käsitelty",
          "repeatSound": "Toista ääni, kunnes avataan",
          "reset": "Käytä oletuksia"
        },
        "actionInput": {
          "title": "Hälytyspainikkeet",
          "description": "Miten tämä puhelin vahvistaa Virityksen poiston, Sireenin vaimennuksen ja Väärän hälytyksen ilmoituksesta. Hälytyksen PIN riittää, myös lukitusnäytöltä.",
          "noScreenLock": "Tässä puhelimessa ei ole näytön lukitusta, joten PIN-näppäimistöä käytetään, kunnes asetat sellaisen.",
          "methods": {
            "device_unlock": "Avaa tämän puhelimen lukitus (ei PIN-koodia)",
            "pin_keypad": "PIN-näppäimistön ponnahdusikkuna",
            "pin_reply": "Kirjoita PIN ilmoitukseen"
          }
        },
        "receives": {
          "title": "Mitä tämä laite vastaanottaa",
          "description": "Kunkin puhelimen omistaja voi muuttaa näitä RUBISE-sovelluksessa. Turvahälytyksiä ja hälytyksiä, jotka merkitset aina päälle, ei voi kytkeä pois.",
          "loadFailed": "Tätä luetteloa ei voitu ladata. Yritä uudelleen.",
          "skipOwnActions": "Ohita omat toiminnot",
          "skipOwnActionsHelp": "Älä ilmoita tälle laitteelle, kun se itse viritti tai poisti hälytyksen virityksen. Hälytykset, SOS ja viat tulevat aina läpi.",
          "reasons": {
            "groups": "Ryhmistä {groups}",
            "direct": "Mainittu säännössä",
            "sensorRules": "Säännöistä {rules}",
            "safety": "Aina päällä turvallisuuden vuoksi",
            "admin": "Aina päällä (sinun asettamasi)",
            "opt_in": "Ei lähetetä sen ryhmille; omistaja voi kytkeä sen päälle",
            "rule_off": "Kytketty pois säännöissä",
            "admins_only": "Vain ylläpitäjät voivat kytkeä tämän päälle",
            "not_offered": "Ei tarjota tälle laitteelle"
          },
          "viaPerson": "nimellä {{name}}"
        },
        "phoneSettings": {
          "title": "Tämä puhelin käyttää omia ilmoitusasetuksiaan",
          "upToDate": "Ajan tasalla Home Assistantin kanssa",
          "waiting": "Odotetaan, että puhelin synkronoi uusimmat muutokset"
        }
      },
      "groupTab": "Ryhmät",
      "rules": "Säännöt",
      "reminder": "Muistutus",
      "enableNotifications": "Ota ilmoitukset käyttöön",
      "enableNotificationsHelp": "Sallii RUBISE Home Alarmin lähettää ilmoituksia määritetyille kohteille.",
      "noTargets": "Ilmoituskohteita ei ole määritetty.",
      "silent": "Äänetön",
      "vibrate": "Värinä",
      "sound": "Ääni",
      "sameAsNotificationMode": "Sama kuin ilmoitustila",
      "customEventMeta": "Mukautettu tapahtuma: {{event}}",
      "notificationLanguage": "Ilmoituskieli",
      "delivery": "Toimitus",
      "deliveryHelp": "Tämä kohde lähettää mobiili-ilmoitusten sijaan mukautettuja tapahtumia.",
      "notificationMode": "Ilmoitustila",
      "notificationModeHelp": "Ohjaa, miten tämä laite vastaanottaa ilmoituksia.",
      "escalation": "Eskalointi",
      "escalationHelp": "Toista ilmoituksia, kun hälytys pysyy aktiivisena.",
      "repeatInterval": "Toistoväli (sekuntia)",
      "maxRepeats": "Toistojen enimmäismäärä",
      "maxRepeatsHelp": "0 = toista, kunnes hälytys ei ole enää aktiivinen.",
      "escalationOverride": "Eskalointitila",
      "virtualAllHelp": "Virtuaaliryhmä, joka sisältää jokaisen käytössä olevan ilmoituslaitteen.",
      "builtInGroupHelp": "RUBISE Home Alarmin hallinnoima sisäänrakennettu ryhmä.",
      "customGroupHelp": "Mukautettu ilmoituskohderyhmä.",
      "noDevices": "Ei laitteita.",
      "noEnabledDevices": "Ei käytössä olevia laitteita.",
      "customGroups": "Mukautetut ryhmät",
      "customGroupsHelp": "Luo uudelleenkäytettäviä ilmoitusryhmiä sääntöjä varten.",
      "addGroup": "Lisää ryhmä",
      "editGroup": "Muokkaa ryhmää",
      "addNotificationGroup": "Lisää ilmoitusryhmä",
      "groupName": "Ryhmän nimi",
      "groupNameRequired": "Ryhmän nimi vaaditaan.",
      "internalKey": "Sisäinen avain",
      "builtInFixedKey": "Tämä sisäänrakennettu ryhmä käyttää kiinteää avainta.",
      "members": "Jäsenet",
      "noTargetsConfigured": "Kohteita ei ole määritetty.",
      "nobody": "Ei kukaan",
      "ruleHelp": "Valitse, mitkä ryhmät tai laitteet saavat kunkin tapahtumatyypin.",
      "disabled": "pois käytöstä",
      "enabled": "käytössä",
      "notifyGroups": "Ilmoita ryhmille",
      "stillTriggeredReminder": "Yhä lauenneen toiminnan muistutus",
      "stillTriggeredReminderHelp": "Jäähtymisajan jälkeen lähetä muistutus, kun hälytys pysyy lauenneena. Pidä uusi anturitoiminta vaadittuna toimintaan sidotuille muistutuksille tai kytke se pois ajastinmuistutuksia varten.",
      "requireNewSensorEvent": "Vaadi uusi anturitoiminta",
      "requireNewSensorEventHelp": "Kun käytössä, muistutukset lähetetään vain, kun uutta anturitoimintaa tapahtuu jäähtymisajan jälkeen. Kytke tämä pois lähettääksesi ajastinpohjaisia muistutuksia, kun hälytys pysyy lauenneena.",
      "useWatchdogDelay": "Käytä laukaisun aikakatkaisua jäähtymisaikana",
      "useWatchdogDelayHelp": "Käytä viritystilan laukaisun aikakatkaisua toimintamuistutuksen jäähtymisaikana.",
      "customDelay": "Toimintamuistutuksen jäähtymisaika (sekuntia)",
      "eventTypes": {
        "alarm_triggered": "Hälytys lauennut",
        "alarm_armed": "Hälytys viritetty",
        "alarm_disarmed": "Hälytyksen viritys poistettu",
        "failed_pin": "Virheellinen PIN",
        "locked_out": "Tili lukittu",
        "sensor_anomaly": "Anturipoikkeama",
        "sos_triggered": "SOS / pakko",
        "entry_delay_started": "Sisääntuloviive alkoi",
        "alarm_still_triggered_reminder": "Hälytys yhä lauennut (muistutus)",
        "sensor_offline": "Anturi offline",
        "sensor_battery_low": "Anturin paristo vähissä",
        "sensor_tamper": "Anturia peukaloitu",
        "sensor_alert": "Anturihuomautukset",
        "armed_with_open_sensors": "Viritetty avoimilla antureilla"
      },
      "groups": {
        "builtin": {
          "all": "Kaikki laitteet",
          "securityAdmin": "Turvaylläpitäjä"
        }
      },
      "notifyGroupsLabel": "Ilmoita ryhmille",
      "modes": {
        "silent": "Äänetön",
        "vibrate": "Värinä",
        "sound": "Ääni"
      },
      "messageEditor": {
        "title": "Viestieditori",
        "description": "Mukauta ilmoitusten otsikoita ja viestejä. Pohjat voidaan ohittaa yleisesti kielen mukaan tai tietylle ilmoituslaitteelle. Jos mukautettu pohja on virheellinen, RUBISE palaa turvallisiin oletuksiin, jotta ilmoituksia ei koskaan estetä.",
        "enableCustomTemplates": "Ota mukautetut viestipohjat käyttöön",
        "enableCustomTemplatesHelp": "Kun pois käytöstä, RUBISE käyttää sisäänrakennettuja kielen oletuksia jokaiselle ilmoitukselle.",
        "language": {
          "label": "Kieli",
          "devicesUsing": "Tätä ilmoituskieltä käyttäviä laitteita: {count}.",
          "impact": "Muutokset koskevat laitteita: {count}, ellei niillä ole omaa laiteohitusta."
        },
        "eventType": {
          "label": "Tapahtumatyyppi",
          "defaultDescription": "Pohja tälle ilmoitustapahtumalle."
        },
        "editor": "Pohja",
        "titleField": "Otsikko",
        "messageField": "Viesti",
        "subtitleField": "Alaotsikko",
        "imageField": "Ilmoituksen kuva",
        "imageHelp": "Valinnainen Home Assistant -polku, joka alkaa merkkijonolla /api/ tai /local/. RUBISE lataa yhden kuvan suoraan sisäänkirjautuneella tilillä; uudelleenohjaukset, tukemattomat tyypit ja yli 2 Mt:n tiedostot hylätään.",
        "imagePreview": "Kuva: {path}",
        "advancedActions": "Valinnaiset toimintojen nimikkeet",
        "primaryAction": "Ensisijaisen toiminnon nimike",
        "secondaryAction": "Toissijaisen toiminnon nimike",
        "actionLabelsHelp": "Toimintojen nimikkeet tallennetaan tuetuille ilmoitusalustoille. Jätä tyhjäksi periäksesi oletukset.",
        "placeholders": {
          "title": "Käytettävissä olevat paikkamerkit",
          "description": "Napsauta paikkamerkkiä kopioidaksesi sen. Vain luetellut paikkamerkit sallitaan; tuntemattomat tai vaaralliset paikkamerkit hylätään validoinnin aikana. Käytä käännettyjä nimikepaikkamerkkejä, kuten {mode_label}, {alarm_state_label} ja {severity_label}, vastaanottajaystävälliseen tekstiin.",
          "translatedLabels": "Käännetyt nimikkeet",
          "translatedLabelsHelp": "Käytä näitä hälytyksen tiloille, tiloille, vakavuudelle, anturityypeille, lähteille, toiminnoille, tuloksille ja syille valitulla ilmoituskielellä.",
          "namesAndIds": "Nimet ja tunnukset",
          "namesAndIdsHelp": "Tapahtuman nimet ja tunnisteet, kuten anturin, vyöhykkeen, käyttäjän, tapahtuman, säännön tai ajastuksen tiedot.",
          "timing": "Ajoitus",
          "timingHelp": "Luettavat aikapaikkamerkit, kuten {duration_text} ja {remaining_text}, lokalisoidaan valitulle ilmoituskielelle.",
          "rawAdvanced": "Raa'at edistyneet arvot",
          "rawAdvancedHelp": "Raa'at paikkamerkit voivat olla hyödyllisiä diagnostiikassa tai ulkoisissa automaatioissa, mutta ne voivat näyttää tallennettuja tunnuksia, kuten armed_home.",
          "other": "Muut paikkamerkit",
          "otherHelp": "Tämän ilmoitustapahtuman tukemat muut turvalliset arvot."
        },
        "preview": {
          "title": "Esikatselu",
          "action": "Esikatsele viesti",
          "ok": "Esikatselu OK",
          "invalid": "Virheellinen pohja"
        },
        "defaultPreview": "Kielen oletus",
        "customPreview": "Mukautettu esikatselu",
        "resetEvent": "Nollaa tapahtuma",
        "resetLanguage": "Nollaa kieli",
        "resetAll": "Nollaa kaikki pohjat",
        "sendTest": "Lähetä testi",
        "testTarget": "Testikohde",
        "selectTarget": "Valitse laite tai ryhmä",
        "testHelp": "Lähettää testi-ilmoituksen esimerkkitapahtumadatalla. Reititys ja vakavuuskäyttäytyminen pysyvät ennallaan.",
        "testSent": "Testi-ilmoitus lähetetty.",
        "saved": "Ilmoituspohja tallennettu.",
        "futureReady": "Tämä tapahtumatyyppi on käytettävissä pohjille, mutta nykyinen putki ei välttämättä vielä lähetä sitä.",
        "emergencyWarning": "SOS-, Pakko- ja hälytys lauennut -viestit ovat hätäviestejä. Pidä ne selkeinä ja tunnistettavina.",
        "fallback": {
          "custom": "Käytetään mukautettua pohjaa",
          "languageDefault": "Käytetään kielen oletusta",
          "englishDefault": "Käytetään englannin oletusta",
          "hardcoded": "Käytetään hätävaravaihtoehtoa"
        },
        "validation": {
          "empty_required": "Tämä kenttä vaaditaan tälle hätätapahtumalle",
          "unsupported_syntax": "Vain yksinkertaiset {name}-paikkamerkit ovat tuettuja. Sulkeet, hakasulkeet, | ja ; eivät ole sallittuja.",
          "invalid_media_path": "Käytä turvallista Home Assistantin /api/- tai /local/-kuvapolkua",
          "media_placeholders_not_supported": "Kuvapolut eivät voi sisältää paikkamerkkejä",
          "unknown_placeholder": "Tuntematon paikkamerkki",
          "sensitive_placeholder": "Arkaluonteiset paikkamerkit eivät ole sallittuja",
          "too_long": "Teksti on liian pitkä",
          "missing_recommended_placeholder": "Suositeltu paikkamerkki puuttuu",
          "critical_terms_missing": "Hätäpohjien on mainittava selvästi hätätilanteen tyyppi",
          "target_required": "Valitse testikohde",
          "save_failed": "Tallennus epäonnistui",
          "preview_failed": "Esikatselu epäonnistui",
          "test_failed": "Testi epäonnistui",
          "invalid": "Virheellinen pohja",
          "errorTitle": "Pohjavirhe",
          "raw_duration_seconds": "Tämä käyttää raakoja sekunteja. Käytä {duration_text} tai {remaining_text} luonnollisemman ilmoituksen saamiseksi.",
          "raw_enum_placeholder": "Tämä paikkamerkki lisää sisäisen arvon. Käytä vastaavaa *_label-paikkamerkkiä käännetylle ilmoitustekstille."
        },
        "importExport": "Tuonti / vienti",
        "importExportHelp": "Vie vain mukautetut ohitukset. Tuonnit validoidaan ennen kuin ne korvaavat nykyiset ohitukset.",
        "exportTemplates": "Vie pohjat",
        "importTemplates": "Tuo pohjat",
        "importJson": "Pohjan JSON",
        "importInvalidJson": "Pohjien tuonnin on oltava kelvollista JSONia.",
        "importFailed": "Pohjien tuonti epäonnistui.",
        "importSucceeded": "Pohjien tuonti valmis.",
        "loadFailed": "Ilmoituspohjien lataus epäonnistui.",
        "updateFailed": "Ilmoituspohjien päivitys epäonnistui.",
        "resetFailed": "Ilmoituspohjien nollaus epäonnistui.",
        "exportFailed": "Pohjien vienti epäonnistui.",
        "scope": {
          "label": "Muokkauksen laajuus",
          "language": "Kieli",
          "device": "Laite"
        },
        "device": {
          "label": "Laite",
          "fallback": "Laitteen kieli: {language}. Varavaihtoehto: laiteohitus, sitten kieliohitus, sitten kielen oletus, sitten englannin oletus.",
          "inheritsLanguage": "Tämä laite perii tällä hetkellä mukautetun {language}-pohjan, kunnes tallennat laiteohituksen."
        },
        "titleTemplate": {
          "label": "Otsikkopohja"
        },
        "bodyTemplate": {
          "label": "Viestipohja"
        },
        "resetDevice": "Nollaa laite",
        "fallbackChain": "Laiteohitus -> kieliohitus -> kielen oletus -> englannin oletus -> hätävaravaihtoehto",
        "statusHelp": "Valittu pohja noudattaa varavaihtoehtojen ketjua automaattisesti. Virheellinen mukautettu teksti ohitetaan toimitushetkellä.",
        "actions": {
          "save": "Tallenna ohitus",
          "reset": "Palauta oletus",
          "test": "Lähetä testi-ilmoitus",
          "import": "Tuo pohjat",
          "export": "Vie pohjat",
          "saveLanguageOverride": "Tallenna kieliohitus",
          "saveDeviceOverride": "Tallenna laiteohitus",
          "resetThisEvent": "Nollaa tämä tapahtuma",
          "resetSelectedLanguage": "Nollaa valittu kieli",
          "resetSelectedDevice": "Nollaa valittu laite",
          "resetAllCustomTemplates": "Nollaa kaikki mukautetut pohjat"
        },
        "status": {
          "usingDefault": "Käytetään oletusta",
          "languageOverride": "Mukautettu kieliohitus aktiivinen",
          "deviceOverride": "Mukautettu laiteohitus aktiivinen",
          "deviceAndLanguageOverride": "Laiteohitus aktiivinen; myös kieliohitus on olemassa",
          "inheritsLanguageOverride": "Peritään kieliohitus",
          "invalidIgnored": "Virheellinen ohitus ohitettu",
          "unsavedChanges": "Tallentamattomia muutoksia",
          "languageOverrideActive": "Mukautettu kieliohitus aktiivinen",
          "deviceOverrideActive": "Mukautettu laiteohitus aktiivinen",
          "languageOverrideAvailable": "Kieliohitus saatavilla"
        },
        "errors": {
          "unknownPlaceholder": "Tuntematon paikkamerkki",
          "noDevices": "Ilmoituslaitteita ei ole vielä määritetty. Lisää ilmoituslaite ennen laitekohtaisten viestiohitusten luomista.",
          "saveFailed": "Tallennus epäonnistui",
          "previewFailed": "Esikatselu epäonnistui"
        },
        "confirmReset": {
          "title": "Nollataanko ilmoituspohja?",
          "body": "Nollataanko tämä ohitus perittyyn oletukseen? Toimitus jatkuu varavaihtoehtojen ketjun mukaisesti.",
          "allBody": "Nollataanko kaikki mukautetut ilmoituspohjat? Sisäänrakennetut kielen oletukset säilyvät."
        },
        "mode": {
          "languageTemplates": "Kielipohjat",
          "deviceTemplates": "Laitepohjat"
        },
        "languageList": {
          "title": "Kielipohjat",
          "deviceCount": "Laitteita: {count}",
          "customCount": "Mukautettuja pohjia: {count}",
          "usingDefaults": "Käytetään oletuksia"
        },
        "deviceList": {
          "title": "Laitepohjat",
          "customCount": "Laiteohituksia: {count}",
          "usingInherited": "Käytetään kielen/oletuksen pohjia"
        },
        "inheritedPreview": "Peritty varavaihtoehto",
        "devicePreview": "Laitteen mukautettu esikatselu",
        "resetOptions": "Nollausvaihtoehdot",
        "resetOptionsHelp": "Nollaustoiminnot poistavat vain mukautetut ohitukset. Sisäänrakennetut oletukset ja tarkastusturvallinen varakäyttäytyminen pysyvät käytettävissä.",
        "fallbackOrder": {
          "title": "Varavaihtoehtojen järjestys",
          "view": "Näytä varavaihtoehtojen järjestys",
          "deviceOverride": "Laiteohitus",
          "languageOverride": "Kieliohitus",
          "languageDefault": "Kielen oletus",
          "englishDefault": "Englannin oletus",
          "emergencyFallback": "Hätävaravaihtoehto"
        },
        "warnings": {
          "title": "Pohjan varoitus",
          "saveAnyway": "Tallenna silti",
          "ignoreForTemplate": "Ohita tämän pohjan osalta",
          "insertPlaceholder": "Lisää {placeholder}",
          "missingPlaceholder": {
            "title": "Suositeltu paikkamerkki puuttuu: {placeholder}",
            "description": "Tämä paikkamerkki lisää RUBISEn käännetyn hälytyksen tilan tai tapahtuman arvon, kuten Lauennut, Viritetty kotona tai Viritys poistettu. Se voi auttaa vastaanottajia ymmärtämään, mikä ilmoituksen aiheutti, mutta voit jättää sen pois, jos oma sanamuotosi on selkeämpi."
          },
          "emergencyClarity": {
            "title": "Hätätilanteen selkeyden varoitus",
            "description": "Tätä ilmoitusta käytetään SOS-, pakko-, paniikki- tai hätätilanteissa. Tee hätätilanteen tyyppi selväksi vastaanottajalle. Voit käyttää {incident_type}, {source}, {time} tai omaa selkeää sanamuotoa tällä kielellä."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} näyttää tallennetun arvon, ei käännettyä tekstiä",
            "description": "Tämä lisää sisäisen arvon, kuten armed_home. Käytä {replacement}, kun vastaanottajien tulee nähdä teksti omalla ilmoituskielellään."
          }
        },
        "stateLabels": {
          "title": "Tilanimikkeet",
          "description": "{alarm_state_label}, {mode_label} ja {severity_label} käyttävät RUBISEn käännettyjä nimikkeitä valitulle ilmoituskielelle. Raa'at paikkamerkit, kuten {mode}, ovat edelleen käytettävissä edistyneille tai diagnostiikkapohjille.",
          "triggered": "Lauennut",
          "armedHome": "Viritetty kotona",
          "armedAway": "Viritetty poissa",
          "disarmed": "Viritys poistettu",
          "pending": "Odottaa",
          "sosTriggered": "SOS / Pakko lauennut",
          "sosCleared": "SOS / Pakko suljettu"
        },
        "unsaved": {
          "title": "Tallentamattomat pohjamuutokset",
          "body": "Sinulla on tallentamattomia pohjamuutoksia. Tallenna ne, hylkää ne tai peruuta jatkaaksesi muokkausta.",
          "save": "Tallenna",
          "discard": "Hylkää",
          "cancel": "Peruuta"
        },
        "actionLabels": {
          "acknowledge": "Kuittaa",
          "arm": "Viritä",
          "arm_now": "Viritä nyt",
          "clear": "Sulje",
          "clear_with_pin": "Sulje PIN-koodilla",
          "disarm": "Poista viritys",
          "disarm_with_pin": "Poista viritys PIN-koodilla",
          "false_alarm": "Väärä hälytys",
          "false_alarm_with_pin": "Väärä hälytys (PIN)",
          "open": "Avaa-toiminto",
          "open_rubise": "Avaa RUBISE",
          "silence": "Vaimenna-toiminto",
          "silence_siren": "Vaimenna sireeni",
          "silence_siren_with_pin": "Vaimenna sireeni (PIN)"
        },
        "delivery": {
          "title": "Toimitustapa",
          "description": "Valitse, miten tämä tapahtuma toimitetaan. Tämä ohjaa äänetöntä, värinä-, ääni- ja äänenvoimakkuuden ohituskäyttäytymistä, ei viestin tekstiä.",
          "resolved": "Ratkaistu toimitus: {behavior} lähteestä {source}.",
          "preview": "Toimitus: {behavior} lähteestä {source}.",
          "guideTitle": "Toimitustavan opas",
          "guide": "Tapahtuman oletus säilyttää RUBISEn suositteleman käyttäytymisen valitulle ilmoitustyypille. Laitteen oletus käyttää kunkin kohdelaitteen oletuksena olevaa Äänetöntä, Värinä- tai Ääni-tilaa. Vakavuusvaihtoehdot käyttävät kyseisen laitteen vakavuuskäyttäytymistaulukkoa ja voivat käyttää äänenvoimakkuuden ohitusta, jos laite sallii sen.",
          "options": {
            "inherit": "Käytä tapahtuman oletusta",
            "device_default": "Käytä laitteen oletustilaa",
            "info": "Info",
            "warning": "Varoitus",
            "critical": "Kriittinen",
            "emergency": "Hätä",
            "rule_severity": "Käytä säännön vakavuutta"
          },
          "optionDescriptions": {
            "inherit": "Käytä RUBISEn oletustoimitustapaa tälle tapahtumatyypille.",
            "device_default": "Käytä kunkin kohdelaitteen oletusilmoitustilaa. Tämä on tavallinen hälytyksen elinkaaren polku.",
            "info": "Toimita Infona käyttäen kunkin laitteen Info-vakavuuskäyttäytymistä.",
            "warning": "Toimita Varoituksena käyttäen kunkin laitteen Varoitus-vakavuuskäyttäytymistä.",
            "critical": "Toimita Kriittisenä käyttäen kunkin laitteen Kriittinen-vakavuuskäyttäytymistä.",
            "emergency": "Toimita Hätänä käyttäen kunkin laitteen Hätä-vakavuuskäyttäytymistä.",
            "rule_severity": "Käytä Anturihuomautus-säännön tai tapahtumakontekstin vakavuutta."
          },
          "sources": {
            "runtime_override": "esikatselun ohitus",
            "device_override": "laiteohitus",
            "language_override": "kieliohitus",
            "event_default": "tapahtuman oletus",
            "safe_fallback": "turvallinen varavaihtoehto"
          },
          "testResult": "Viimeisin testi käytti {behavior} lähteestä {source}. Tehokas tila: {mode}. Äänenvoimakkuuden ohitus: {override}.",
          "ruleSeverityUnavailable": "Säännön vakavuus näytetään vain ilmoitustyypeille, joilla on sääntö tai tapahtuman vakavuus, kuten Anturihuomautuksille.",
          "recommendations": {
            "general": "Käytä tapahtuman oletusta, ellei tämä tapahtuma tarvitse tarkoituksellista toimituksen ohitusta.",
            "alarm": "Suositus hälytyksen elinkaaren tapahtumille: Käytä laitteen oletustilaa, jolloin hälytykseen liittyvät ilmoitukset noudattavat kunkin laitteen oletusilmoitustilaa.",
            "sos": "Suositus SOS / Pakko -tapahtumille: Hätä-vakavuus, ellei hiljaisen pakon käytäntö tarkoituksella pidä toimitusta hiljaisena.",
            "sensorAlert": "Suositus Anturihuomautuksille: Käytä säännön vakavuutta, jolloin kukin hälytyssääntö päättää, onko ilmoitus info, varoitus, kriittinen vai hätä."
          },
          "selected": "Valittu: {behavior}",
          "useEventDefaultWithValue": "Käytä tapahtuman oletusta · {behavior}",
          "useInheritedWithValue": "Käytä perittyä käyttäytymistä · {behavior} lähteestä {source}",
          "fromSource": "{behavior} lähteestä {source}",
          "effective": "Tehokas: {behavior}",
          "sourceLabel": "Lähde: {source}",
          "behavior": {
            "inherit": "Peritty käyttäytyminen",
            "device_default": "Laitteen oletustila",
            "info": "Info",
            "warning": "Varoitus",
            "critical": "Kriittinen",
            "emergency": "Hätä",
            "rule_severity": "Säännön vakavuus"
          },
          "source": {
            "runtime_override": "Esikatselun ohitus",
            "device_override": "Laiteohitus",
            "language_override": "Kieliohitus",
            "event_default": "Tapahtuman oletus",
            "rule_severity": "Anturihuomautus-sääntö",
            "safe_fallback": "Turvallinen varavaihtoehto",
            "invalid_fallback": "Virheellinen varavaihtoehto",
            "languageOverrideNamed": "{language}-kieliohitus",
            "deviceOverrideNamed": "{device}-laiteohitus"
          },
          "receipts": {
            "title": "Companionin vastaanoton vahvistus",
            "description": "Pyydä Home Assistant Companion -sovellusta vahvistamaan, että tämä ilmoitus saavutti mobiililaitteen. Tukemattomat kohteet näkyvät silti vain Home Assistantin hyväksymänä.",
            "inherit": "Käytä laitteen ja historian asetuksia",
            "request": "Pyydä vastaanoton vahvistusta",
            "disabled": "Älä pyydä vastaanottokuittauksia"
          },
          "modeSeverityInheritance": "Hälytys lauennut- ja Yhä lauenneen muistutus -tyypeille Peri käyttää tapahtuman alkaessa tallennettua viritystilan vakavuutta. Nimenomainen Viestieditorin valinta ohittaa tämän; Laitteen oletuksen nimenomainen valinta ohittaa viritystilan vakavuuden."
        },
        "testFailed": "Testi-ilmoitusta ei voitu lähettää.",
        "rubise": {
          "deviceDeliveryNote": "Tämä puhelin käyttää RUBISE-sovellusta. Otsikko, teksti ja painikkeiden nimiöt näytetään sellaisina kuin kirjoitat ne. Vakavuus valitsee vain kriittisen ja hätätilanteen välillä; ääni, värinä ja äänenvoimakkuuden ohitus koskevat vain puhelimia, joissa on Companion-sovellus.",
          "companionBehavior": "Noudattaa valittua toimintatapaa: ääntä, värinää, ilmoituskanavaa ja äänenvoimakkuuden ohitusta, kun laite sallii sen.",
          "appBehavior": "Näyttää otsikkosi, tekstisi ja painikkeesi. Hälytys-, SOS- ja pakkoilmoitukset käyttävät aina hälytyskanavaa, vakavuus valitsee kriittisen ja hätätilanteen välillä, ja pakko pysyy hiljaisena. Puhelimen omat ilmoitusasetukset voivat tehdä ilmoituksista huomaamattomampia.",
          "lengthHint": "Pilven kautta lähetettäessä puhelimet, joissa on RUBISE-sovellus, näyttävät enintään 128 tavua otsikkoa ja 512 tavua tekstiä.",
          "actionLengthHint": "Pilven kautta lähetettäessä puhelimet, joissa on RUBISE-sovellus, näyttävät enintään 40 merkkiä painikkeen nimiötä kohden.",
          "titleCut": "Tämä otsikko on yli 128 tavua pitkä, ja se lyhennetään pilven kautta lähetettäessä.",
          "bodyCut": "Tämä teksti on yli 512 tavua pitkä, ja se lyhennetään pilven kautta lähetettäessä.",
          "speechNote": "Ääneen luetut ilmoitukset, jotka eivät saa sanoa nimiä, käyttävät tekstiäsi vain, jos siinä ei ole henkilön, anturin tai alueen paikkamerkkejä. Muuten ne käyttävät oletusmuotoilua.",
          "lockScreenNote": "Jos puhelin piilottaa ilmoitusten tiedot lukitusnäytöllä, RUBISE-sovellus näyttää siellä yleisen tekstinsä tämän viestin sijaan.",
          "previewTitle": "RUBISE-sovelluksen esikatselu: {{device}}",
          "previewSeverity": "Näytetään muodossa: {{severity}}",
          "severity": {
            "emergency": "Hätätilanne (hälytyskanava)",
            "critical": "Kriittinen (hälytyskanava)",
            "high": "Korkea prioriteetti",
            "app_default": "Sovelluksen oletus"
          }
        },
        "textFallback": "Jos tällä tapahtumalla ei ole omaa tekstiä, se käyttää tapahtuman ”{{event}}” tekstiäsi."
      },
      "messageEvents": {
        "alarmTriggered": "Hälytys lauennut",
        "alarmDisarmed": "Hälytyksen viritys poistettu",
        "alarmArmed": "Hälytys viritetty",
        "alarmArmedHome": "Viritä kotona",
        "alarmArmedAway": "Viritä poissa",
        "alarmArmedNight": "Viritä yö",
        "alarmArmedVacation": "Viritä loma",
        "alarmArmedCustomBypass": "Viritä mukautettu ohitus",
        "alarmPending": "Hälytys odottaa",
        "entryDelay": "Sisääntuloviive",
        "exitDelay": "Poistumisviive",
        "invalidPin": "Virheellinen PIN",
        "failedPin": "Epäonnistunut PIN",
        "pinLockout": "PIN-lukitus",
        "lockedOut": "Järjestelmän lukitus",
        "sensorAlert": "Anturihuomautus",
        "zoneAlert": "Vyöhykehuomautus",
        "sosIncidentCreated": "SOS-tapahtuma luotu",
        "sosIncidentCleared": "SOS-tapahtuma suljettu",
        "duressIncidentCreated": "Pakkotapahtuma luotu",
        "duressIncidentCleared": "Pakkotapahtuma suljettu",
        "sosTriggered": "SOS / Pakko lauennut",
        "reminderAlarmActive": "Hälytys yhä aktiivinen -muistutus",
        "alarmStillActive": "Hälytys yhä aktiivinen",
        "reminderSensorOpen": "Anturi yhä auki -muistutus",
        "sensorAnomaly": "Anturipoikkeama",
        "rfBridgeSensorEvent": "RF Bridgen anturitapahtuma",
        "rfBridgeWarning": "RF Bridgen varoitus",
        "esphomePanelCommandResult": "ESPHome-paneelin komennon tulos",
        "vacationScheduleRun": "Lomaajastuksen suoritus",
        "alarmSchedulerRun": "Hälytysajastimen suoritus",
        "actionScheduleRun": "Toimintoajastuksen suoritus",
        "alarmEscalation": "Hälytyksen eskalointi",
        "sosEscalation": "SOS-eskalointi",
        "duressEscalation": "Pakkoeskalointi",
        "alarmTriggeredActionable": "Hälytys lauennut toiminnoilla",
        "sosIncidentCreatedActionable": "SOS-tapahtuma luotu toiminnoilla",
        "duressIncidentCreatedActionable": "Pakkotapahtuma luotu toiminnoilla",
        "notificationActionResult": "Ilmoitustoiminnon tulos",
        "alarmActionDisarmAccepted": "Hälytyksen virityksen poisto hyväksytty",
        "alarmActionDisarmRejected": "Hälytyksen virityksen poisto hylätty",
        "sosActionClearAccepted": "SOS:n sulkeminen hyväksytty",
        "sosActionClearRejected": "SOS:n sulkeminen hylätty",
        "sosActionAcknowledgeAccepted": "SOS:n kuittaus hyväksytty",
        "sosActionAcknowledgeRejected": "SOS:n kuittaus hylätty",
        "notificationActionExpired": "Ilmoitustoiminto vanhentunut",
        "notificationActionNoLongerApplies": "Ilmoitustoiminto ei enää päde",
        "alarmStillTriggeredReminder": "Hälytys yhä lauennut -muistutus",
        "alarmStillTriggeredReminderActionable": "Hälytys yhä lauennut -muistutus toiminnoilla",
        "sosStillActiveReminder": "SOS yhä aktiivinen -muistutus",
        "sosStillActiveReminderActionable": "SOS yhä aktiivinen -muistutus toiminnoilla",
        "duressStillActiveReminder": "Pakko yhä aktiivinen -muistutus",
        "duressStillActiveReminderActionable": "Pakko yhä aktiivinen -muistutus toiminnoilla",
        "entryDelayStarted": "Sisääntuloviive alkoi",
        "entryDelayStartedActionable": "Sisääntuloviive alkoi toiminnoilla",
        "entryDelayActionDisarmAccepted": "Sisääntuloviiveen virityksen poisto hyväksytty",
        "entryDelayActionDisarmRejected": "Sisääntuloviiveen virityksen poisto hylätty",
        "phoneDepartureQuickArmPrompt": "Puhelimen lähdön Pikaviritys-kehote",
        "smartArmConfirmation": "Älyvirityksen vahvistus",
        "phoneDepartureArmSuccess": "Puhelimen lähtöviritys onnistui",
        "phoneDepartureArmBlocked": "Puhelimen lähtöviritys estetty",
        "phoneDepartureArmFailed": "Puhelimen lähtöviritys epäonnistui",
        "phoneDepartureArmSkipped": "Puhelimen lähtöviritys ohitettu",
        "armRequestAlreadyArmed": "Virityspyyntö: jo viritetty",
        "sensorTamper": "Anturin peukalointi",
        "sensorOffline": "Anturi offline",
        "sensorBatteryLow": "Anturin paristo vähissä",
        "alarmActionSilenceAccepted": "Sireenin vaimennus hyväksytty",
        "alarmActionSilenceRejected": "Sireenin vaimennus hylätty",
        "armedWithOpenSensors": "Viritetty avoimilla antureilla",
        "userAbsenceStarted": "Poissaolo alkoi",
        "userAbsenceEnded": "Poissaolo päättyi",
        "tagUsed": "Tunnistetta käytettiin"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Lähetetään, kun hälytys siirtyy lauenneeseen tilaan.",
        "alarm_disarmed": "Lähetetään, kun hälytyksen viritys poistetaan.",
        "alarm_armed": "Lähetetään, kun hälytys viritetään.",
        "alarm_armed_home": "Lähetetään, kun Kotona-tila viritetään.",
        "alarm_armed_away": "Lähetetään, kun Poissa-tila viritetään.",
        "alarm_armed_night": "Lähetetään, kun Yö-tila viritetään.",
        "alarm_armed_vacation": "Lähetetään, kun Loma-tila viritetään.",
        "alarm_armed_custom_bypass": "Lähetetään, kun Mukautettu ohitus -tila viritetään.",
        "alarm_pending": "Lähetetään sisääntulo- tai poistumisviiveen aikana.",
        "entry_delay": "Lähetetään, kun sisääntuloviive alkaa.",
        "exit_delay": "Lähetetään, kun poistumisviive alkaa.",
        "invalid_pin": "Lähetetään, kun syötetään virheellinen PIN.",
        "failed_pin": "Lähetetään, kun PIN-yritys epäonnistuu.",
        "pin_lockout": "Lähetetään, kun PIN-lukitus on aktiivinen.",
        "locked_out": "Lähetetään, kun järjestelmä on lukittu.",
        "sensor_alert": "Lähetetään, kun Anturihuomautus-sääntö laukeaa.",
        "zone_alert": "Lähetetään, kun Vyöhykehuomautus-sääntö laukeaa.",
        "sos_incident_created": "Lähetetään, kun SOS-hätätapahtuma luodaan.",
        "sos_incident_cleared": "Lähetetään, kun SOS-tapahtuma suljetaan.",
        "duress_incident_created": "Lähetetään, kun käytetään pakko-PIN-koodia tai pakkolähdettä.",
        "duress_incident_cleared": "Lähetetään, kun pakkotapahtuma suljetaan.",
        "sos_triggered": "Lähetetään, kun SOS tai pakko laukeaa.",
        "reminder_alarm_active": "Lähetetään, kun hälytys on yhä aktiivinen ja muistutukset ovat käytössä.",
        "alarm_still_active": "Lähetetään, kun hälytys pysyy aktiivisena.",
        "reminder_sensor_open": "Lähetetään, kun tarkkailtu anturi pysyy auki.",
        "sensor_anomaly": "Lähetetään, kun RUBISE ilmoittaa anturipoikkeamasta.",
        "rf_bridge_sensor_event": "Lähetetään RF Bridgen anturitoimintailmoituksille.",
        "rf_bridge_warning": "Lähetetään RF Bridgen varoitusilmoituksille.",
        "esphome_panel_command_result": "Lähetetään, kun ESPHome-paneelin komento ilmoittaa tuloksen.",
        "vacation_schedule_run": "Lähetetään, kun lomaajastus suoritetaan.",
        "alarm_scheduler_run": "Lähetetään, kun hälytysajastus suoritetaan.",
        "action_schedule_run": "Lähetetään, kun toimintoajastus suoritetaan.",
        "alarm_escalation": "Lähetetään, kun hälytyksen eskalointi laukeaa hälytyksen pysyttyä lauenneena.",
        "sos_escalation": "Lähetetään, kun SOS-eskalointi laukeaa tapahtuman pysyttyä aktiivisena.",
        "duress_escalation": "Lähetetään, kun pakkoeskalointi laukeaa pakkotapahtuman pysyttyä aktiivisena.",
        "alarm_triggered_actionable": "Lähetetään, kun hälytys siirtyy lauenneeseen tilaan ja toimintopainikkeet ovat käytössä.",
        "sos_incident_created_actionable": "Lähetetään, kun SOS-hätätapahtuma luodaan ja toimintopainikkeet ovat käytössä.",
        "duress_incident_created_actionable": "Lähetetään, kun pakkotapahtuma luodaan ja toimintopainikkeet ovat käytössä.",
        "notification_action_result": "Lähetetään, kun ilmoitustoiminto hyväksytään tai hylätään.",
        "alarm_action_disarm_accepted": "Lähetetään toimivalle laitteelle, kun ilmoituksesta tehty virityksen poisto onnistuu.",
        "alarm_action_disarm_rejected": "Lähetetään toimivalle laitteelle, kun ilmoituksesta tehty virityksen poisto hylätään.",
        "sos_action_clear_accepted": "Lähetetään toimivalle laitteelle, kun SOS:n sulkeminen onnistuu.",
        "sos_action_clear_rejected": "Lähetetään toimivalle laitteelle, kun SOS:n sulkeminen hylätään.",
        "sos_action_acknowledge_accepted": "Lähetetään toimivalle laitteelle, kun SOS:n kuittaus onnistuu.",
        "sos_action_acknowledge_rejected": "Lähetetään toimivalle laitteelle, kun SOS:n kuittaus hylätään.",
        "notification_action_expired": "Lähetetään, kun PIN-kooditon ilmoitustoiminto on vanhentunut.",
        "notification_action_no_longer_applies": "Lähetetään, kun ilmoitustoiminto ei enää vastaa hälytyksen tai tapahtuman nykyistä tilaa.",
        "alarm_still_triggered_reminder": "Lähetetään, kun hälytys pysyy lauenneena ja muistutusilmoitukset ovat käytössä.",
        "alarm_still_triggered_reminder_actionable": "Lähetetään, kun hälytys pysyy lauenneena ja muistutusilmoitukset sisältävät toimintopainikkeet.",
        "sos_still_active_reminder": "Lähetetään, kun SOS-tapahtuma pysyy aktiivisena ja muistutusilmoitukset ovat käytössä.",
        "sos_still_active_reminder_actionable": "Lähetetään, kun SOS-tapahtuma pysyy aktiivisena ja muistutusilmoitukset sisältävät toimintopainikkeet.",
        "duress_still_active_reminder": "Lähetetään, kun pakkotapahtuma pysyy aktiivisena ja muistutusilmoitukset ovat käytössä.",
        "duress_still_active_reminder_actionable": "Lähetetään, kun pakkotapahtuma pysyy aktiivisena ja muistutusilmoitukset sisältävät toimintopainikkeet.",
        "entry_delay_started": "Lähetetään, kun suojattu anturi käynnistää sisääntuloviiveen ennen kuin hälytys laueaa täysin.",
        "entry_delay_started_actionable": "Lähetetään, kun sisääntuloviive alkaa ja toimintopainikkeet ovat käytössä.",
        "entry_delay_action_disarm_accepted": "Lähetetään toimivalle laitteelle, kun sisääntuloviiveen virityksen poisto onnistuu.",
        "entry_delay_action_disarm_rejected": "Lähetetään toimivalle laitteelle, kun sisääntuloviiveen virityksen poisto hylätään.",
        "phone_departure_quick_arm_prompt": "Lähetetään määritetylle lähtölaitteelle, kun profiili pyytää Pikaviritys-hyväksyntää.",
        "smart_arm_confirmation": "Lähetetään puhelimiin, joilla voi virittää, kun älyviritysliipaisin vaatii vahvistuksen.",
        "phone_departure_arm_success": "Lähetetään, kun puhelimen lähtövirityspyyntö onnistuu.",
        "phone_departure_arm_blocked": "Lähetetään, kun puhelimen lähtövirityspyyntö estetään, esimerkiksi kun hälytys on jo viritetty.",
        "phone_departure_arm_failed": "Lähetetään, kun puhelimen lähtövirityspyyntö ei läpäise tavallista validointia.",
        "phone_departure_arm_skipped": "Lähetetään, kun puhelimen lähtöprofiili tarkoituksella ohittaa virityksen tai kehotteen.",
        "arm_request_already_armed": "Lähetetään, kun virityspyyntö hylätään, koska hälytys on jo viritetty.",
        "sensor_tamper": "Lähetetään, kun MQTT-anturi ilmoittaa peukaloinnista.",
        "sensor_battery_low": "Lähetetään, kun MQTT-anturi ilmoittaa alhaisesta paristotasosta.",
        "sensor_offline": "Lähetetään, kun MQTT-anturi ilmoittaa olevansa offline tai lakkaa lähettämästä viestejä valvonta-aikaansa pidempään.",
        "alarm_action_silence_accepted": "Lähetetään toimivalle laitteelle, kun sireenin vaimennus ilmoituksesta onnistuu.",
        "alarm_action_silence_rejected": "Lähetetään toimivalle laitteelle, kun sireenin vaimennus ilmoituksesta epäonnistuu.",
        "armed_with_open_sensors": "Lähetetään, kun hälytys viritetään, vaikka ovi, ikkuna tai kontakti on yhä auki.",
        "user_absence_started": "Lähetetään poissaolevan henkilön omille puhelimille, kun poissaolo alkaa tai sen päättymisaika muuttuu. Asti-tekstin paikkamerkki on muotoa ”klo 18.00 asti” tai ”kunnes joku päättää poissaolosi”.",
        "user_absence_ended": "Lähetetään henkilön omille puhelimille, kun hänen poissaolonsa päättyy tai vanhenee.",
        "tag_used": "Lähetetään ylläpitäjille, kun joku käyttää tunnistetta, joka on asetettu kertomaan siitä heille."
      },
      "actionable": {
        "title": "Toiminnalliset",
        "description": "Lisää valinnaisia mobiili-ilmoitusten painikkeita hälytys- ja SOS-/Pakko-tapahtumille. Olemassa olevat ilmoitukset pysyvät ennallaan, kun tämä on pois käytöstä.",
        "defaultOff": "Pois käytöstä oletuksena. Ota tämä käyttöön vain luotetuille mobiilisovelluslaitteille. PIN-suojatut toiminnot pysyvät voimassa ja ne tarkistetaan hälytyksen tai SOS:n nykyistä tilaa vasten napautettaessa.",
        "enable": "Ota toiminnalliset ilmoitukset käyttöön",
        "enableHelp": "Sallii RUBISEn liittää suojattuja toimintopainikkeita valittuihin mobiili-ilmoituksiin.",
        "openUri": "Avaa RUBISE-URI",
        "openUriHelp": "Avaa RUBISE -toiminnon käyttämä URI, esimerkiksi /lovelace tai kojelautapolku.",
        "openRubise": "Näytä Avaa RUBISE -toiminto",
        "requireUnlock": "Vaadi laitteen lukituksen avaus, kun tuettu",
        "expiration": "Toiminnon enimmäisikä (sekuntia)",
        "expirationHelp": "Käytä 0 ilman aikarajaa tai 60–604800 sekuntia. Painike on kertakäyttöinen ja toimii vain niin kauan kuin sama tapahtuma, hälytyksen tila, laitemääritys ja käyttäjän oikeus ovat yhä voimassa.",
        "display": {
          "title": "Toiminnallisen ilmoituksen näyttö",
          "description": "Ohjaa, miten toiminnalliset hälytys- ja SOS-ilmoitukset näkyvät mobiililaitteilla. Korvaustilat vaikuttavat vain näkyvään ilmoitukseen; ne eivät peruuta vanhempia PIN-suojattuja toimintoja.",
          "mode": "Toiminnallisen ilmoituksen näyttötila",
          "compatibility": "Yhteensopivuustila",
          "compatibilityDescription": "Säilytä nykyinen ilmoituskäyttäytyminen. Paras yhteensopivuus ja oletus olemassa oleville järjestelmille.",
          "replace_per_incident": "Korvaa tapahtumaa kohden",
          "replace_per_incidentDescription": "Käytä yhtä näkyvää toiminnallista ilmoitusta hälytys- tai SOS-tapahtumaa kohden. Sisääntuloviiveen, lauenneen tilan, muistutuksen ja eskaloinnin päivitykset korvaavat edellisen tapahtumailmoituksen tuetuissa mobiilisovelluksissa.",
          "clear_then_replace": "Tyhjennä ja korvaa",
          "clear_then_replaceDescription": "Tyhjennä edellinen näkyvä tapahtumailmoitus ennen päivitetyn lähettämistä. Käytä vain, jos Korvaa tapahtumaa kohden ei ole luotettava Android-laitteellasi.",
          "warning": "Tämä vaikuttaa vain ilmoituksen esitystapaan. Vanhempien ilmoitusten PIN-suojatut toiminnot vaativat edelleen kelvollisen PIN-koodin ja ne arvioidaan hälytyksen tai SOS:n nykyistä tilaa vasten."
        },
        "alarm": {
          "title": "Hälytys lauennut -toiminnot",
          "description": "Lisää turvallisia toimintoja hälytys lauennut -ilmoituksiin. Virityksen poisto kysyy aina PIN-koodia ja kulkee tavallisen hälytysputken kautta.",
          "enable": "Ota hälytystoiminnot käyttöön",
          "enableHelp": "Liitä toiminnot hälytys lauennut -ilmoituksiin.",
          "disarmWithPin": "Näytä Poista viritys PIN-koodilla",
          "pinSafety": "Virityksen poisto ilmoituksesta ei koskaan ohita PIN-validointia tai lukitusta. PIN-suojatut toiminnot pysyvät käytettävissä vanhemmista ilmoituksista, mutta ne suoritetaan aina hälytyksen nykyistä tilaa vasten.",
          "reminderActions": "Näytä toiminnot hälytysmuistutuksissa",
          "silenceSiren": "Vaimenna sireeni (hälytys pysyy lauenneena; jokainen RUBISE-paneeli hiljenee ja automaatiot saavat tapahtuman)",
          "falseAlarm": "Merkitse väärä hälytys (poistaa virityksen ja kirjaa tapahtuman vääräksi hälytykseksi)"
        },
        "sos": {
          "title": "SOS / Pakko -toiminnot",
          "description": "Lisää Kuittaa-, Sulje- ja Avaa-toiminnot SOS-/Pakko-ilmoituksiin. Sulkeminen pysyy suojattuna määritetyllä käytännöllä.",
          "enable": "Ota SOS / Pakko -toiminnot käyttöön",
          "enableHelp": "Liitä toiminnot SOS-/Pakko-tapahtumailmoituksiin.",
          "acknowledge": "Näytä Kuittaa-toiminto",
          "acknowledgePolicy": "Kuittauskäytäntö",
          "acknowledgePolicyHelp": "Valitse, tarvitseeko ilmoituksesta kuittaaminen ylläpitäjän PIN-koodin.",
          "clear": "Näytä Sulje-toiminto",
          "clearPolicy": "Sulkemiskäytäntö",
          "clearPolicyHelp": "Valitse, miten ilmoitus saa sulkea aktiivisen tapahtuman.",
          "trustedDevices": "Luotetut sulkemislaitteet",
          "trustedDevicesHelp": "Vain valitut mobiililaitteet voivat sulkea ilman ylläpitäjän PIN-koodia. Käytä tätä säästeliäästi.",
          "noMobileDevices": "Mobiilisovelluksen ilmoituslaitteita ei ole määritetty.",
          "safety": "Hiljainen pakko pysyy rauhallisena tavallisilla pinnoilla. Ylläpitäjän PIN-koodilla tehtävät SOS-toiminnot pysyvät pysyvinä ja koskevat nykyistä tapahtumaa; luotetut PIN-koodittomat toiminnot pysyvät rajattuina alkuperäiseen tapahtumaansa.",
          "reminderActions": "Näytä toiminnot SOS / Pakko -muistutuksissa"
        },
        "policies": {
          "no_pin": "Ei PIN-koodia",
          "admin_pin": "Ylläpitäjän PIN vaaditaan",
          "trusted_device_no_pin": "Luotettu laite, ei PIN-koodia",
          "disabled": "Pois käytöstä"
        },
        "confirmations": {
          "title": "Toiminnon tuloksen vahvistukset",
          "description": "Kun ilmoitustoiminto on käsitelty, RUBISE voi lähettää parhaansa mukaan vahvistuksen takaisin laitteelle, jolla sitä napautettiin.",
          "enable": "Ota toiminnon tuloksen vahvistukset käyttöön",
          "enableHelp": "Vahvistukset lähetetään vain toimivalle laitteelle, eivätkä ne koskaan sisällä syötettyä PIN-tekstiä.",
          "accepted": "Lähetä hyväksytyt vahvistukset",
          "rejected": "Lähetä hylätyt vahvistukset",
          "expired": "Lähetä vanhentuneet tai ei enää päde -vahvistukset",
          "silentDuressStyle": "Hiljaisen pakon vahvistustyyli",
          "silentDuressStyleHelp": "Valitse, kuinka paljon yksityiskohtia lähetetään, kun hiljainen pakkotoiminto onnistuu.",
          "bestEffort": "Vahvistuksen toimitus tehdään parhaansa mukaan. Se ei koskaan peru suoritettua toimintoa, vaikka vahvistusilmoitus epäonnistuisi.",
          "styles": {
            "none": "Ei vahvistusta",
            "generic": "Yleinen vahvistus",
            "full": "Täydet hätätilanteen tiedot"
          }
        },
        "entryDelay": {
          "title": "Sisääntuloviiveen toiminnot",
          "description": "Lisää turvallisia toimintoja hälytystä edeltäviin sisääntuloviiveen varoituksiin. Nämä lähetetään ennen kuin hälytys laueaa täysin.",
          "enable": "Ota sisääntuloviiveen toiminnot käyttöön",
          "enableHelp": "Liitä toiminnot sisääntuloviiveen varoitusilmoituksiin.",
          "disarmWithPin": "Näytä Poista viritys PIN-koodilla",
          "pinSafety": "Sisääntuloviiveen virityksen poisto kysyy aina PIN-koodia ja käyttää tavallista hälytysputkea. Vanhemmat PIN-toiminnot hyväksytään vain, kun nykyinen tila ja PIN-validointi sallivat sen."
        },
        "secureDevice": {
          "unassigned": "Määrittämätön",
          "profiles": {
            "personal": "Henkilökohtainen",
            "notification_only": "Vain ilmoitukset",
            "shared_alarm_interface": "Hälytyspaneeli"
          },
          "policies": {
            "secure_device": "Suojattu laitteen hyväksyntä",
            "secure_device_with_pin_fallback": "Suojattu laite, PIN-varavaihtoehdolla",
            "rubise_pin": "RUBISE PIN"
          },
          "notConfigured": "PIN tai vain ilmoitus",
          "openCredentialManager": "Hallitse laitemäärityksiä",
          "configured": "Suojattu hyväksyntä määritetty",
          "title": "Suojatun toiminnon valtuutus",
          "policyHelp": {
            "rubise_pin": "Säilytä olemassa oleva ilmoituksen sisäinen RUBISE PIN -työnkulku.",
            "secure_device": "Tarjoa vain kertakäyttöinen suojattu hyväksyntäpainike valmiille määritetyille henkilökohtaisille laitteille.",
            "secure_device_with_pin_fallback": "Suosi suojattua laitteen hyväksyntää; luo olemassa oleva PIN-työnkulku, kun ominaisuus tai valmius ei ole saatavilla."
          },
          "sosUnchanged": "SOS:n kuittaus ja sulkeminen käyttävät edelleen olemassa olevaa PIN- tai nimenomaisesti luotetun laitteen käytäntöään.",
          "description": "Valitse hälytystoimintojen järjestelmänlaajuinen oletus. Laitteen määritys, käyttöprofiili, ominaisuus ja toimintokohtaiset ohitukset hallitaan Tunnisteiden hallinnassa.",
          "globalPolicy": "Yleinen suojatun toiminnon käytäntö"
        }
      },
      "rulesPanel": {
        "title": "Ilmoitussäännöt",
        "description": "Valitse, kuka saa hälytys-, SOS-, anturi- ja järjestelmäilmoitustapahtumat. Määritä toistuvat muistutukset ratkaisemattomille tapahtumille.",
        "eventRouting": "Tapahtumien reititys",
        "repeatPolicies": "Toisto- / muistutuskäytännöt",
        "reminderPolicy": "Yhä lauenneen muistutuskäytäntö",
        "reminderPolicyDescription": "Lähetä jatkoilmoituksia, kun hälytys- tai SOS-tila on yhä ratkaisematon.",
        "remindersAreFollowUps": "Muistutukset eivät ole uusia hälytystapahtumia. Ne ovat jatkoilmoituksia ratkaisemattomista hälytys- tai SOS-tiloista.",
        "diagnostics": "Sääntöjen diagnostiikka",
        "diagnosticsDescription": "Nykyisen reititysasetuksen pikalaskurit.",
        "routingCount": "Tapahtumareittejä: {count}",
        "enabledDevicesCount": "Käytössä olevia laitteita: {count}",
        "followsRule": "Seuraa sääntöä ”{rule}”, kunnes muutat sitä.",
        "phoneChoices": "Ihmisten puhelimissa",
        "safetyLocked": "Turvahälytys: aina päällä. Puhelin voi vain lopettaa kaikki hälytykset.",
        "alwaysOn": "Aina päällä (ihmiset eivät voi kytkeä pois)",
        "whoCanTurnOn": "Kuka muu voi kytkeä sen päälle",
        "optIn": {
          "anyone": "Kuka tahansa",
          "admins": "Vain ylläpitäjät",
          "none": "Ei kukaan"
        },
        "ringThrough": "Hälytä Äänettömän ja Älä häiritse -tilan läpi",
        "ringThroughHelp": "Pääsee puhelimen Äänettömän ja Älä häiritse -tilan läpi. Jokainen RUBISE-puhelin noudattaa silti omaa asetustaan: värinä pysyy värinänä."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Yhä lauenneen toiminnan muistutus",
          "description": "Jäähtymisajan jälkeen lähetä muistutus, kun hälytys pysyy lauenneena."
        },
        "activityGateDescription": "Toimintaan sidottu tila odottaa uutta anturitoimintaa jäähtymisajan jälkeen. Ajastintila lähettää, kun jäähtymisaika päättyy ja hälytys pysyy lauenneena. Käytä Eskalointia lisäkohteiden ilmoittamiseen tai automaatioiden käynnistämiseen.",
        "requireNewSensorEvent": "Vaadi uusi anturitoiminta",
        "requireNewSensorEventDescription": "Kun käytössä, muistutukset lähetetään vain, kun uutta anturitoimintaa tapahtuu jäähtymisajan jälkeen. Kytke tämä pois lähettääksesi ajastinpohjaisia muistutuksia, kun hälytys pysyy lauenneena.",
        "useWatchdogDelay": "Käytä laukaisun aikakatkaisua jäähtymisaikana",
        "useWatchdogDelayDescription": "Käytä viritystilan laukaisun aikakatkaisua toimintamuistutuksen jäähtymisaikana.",
        "customDelay": "Toimintamuistutuksen jäähtymisaika",
        "customDelayDescription": "Uuden anturitoiminnan on tapahduttava tämän ajan kuluttua hälytyksen laukeamisesta tai edellisestä toimintamuistutuksesta.",
        "actionableReminder": "Toiminnalliset muistutukset",
        "actionableReminderDescription": "Kun toiminnalliset ilmoitukset ovat käytössä, muistutukset voivat sisältää tuettuja toimintoja. Itse muistutusta ohjataan edelleen tältä välilehdeltä.",
        "actionableReminderActive": "Muistutusilmoitukset sisältävät tuoreet toimintopainikkeet, kun ne lähetetään tuetuille mobiililaitteille."
      },
      "individualDevices": "Yksittäiset laitteet",
      "history": {
        "title": "Historia",
        "heading": "Ilmoitushistoria",
        "description": "RUBISE Home Alarmin viimeaikaiset ilmoitusten toimitusyritykset. Tietueita säilytetään enintään 7 päivää ja ne siivotaan automaattisesti.",
        "retention": "Säilytys",
        "retentionDays": "{days} pv",
        "retentionHelp": "Ilmoitushistoria on lyhytaikainen toimituksen vianmäärityshistoria, ei pysyvä tapahtumatallennus.",
        "storeMessagePreview": "Tallenna ilmoitusviestin esikatselu historiaan",
        "storeMessagePreviewWarning": "Viestien esikatselut voivat sisältää hälytys- ja kotitaloustietoja. Pidä tämä poissa käytöstä, ellet tarvitse toimituksen vianmääritystä.",
        "retry": "Yritä uudelleen",
        "clearHistory": "Tyhjennä ilmoitushistoria",
        "clearHistoryConfirm": "Tyhjennetäänkö ilmoitushistoria? Hälytyshistoria, SOS-historia, tapahtumat ja ilmoitusasetukset eivät muutu.",
        "clearHistoryDone": "Ilmoitushistoria tyhjennetty.",
        "clearHistoryFailed": "Ilmoitushistorian tyhjennys epäonnistui.",
        "settingsSaved": "Ilmoitushistorian asetukset tallennettu.",
        "settingsFailed": "Ilmoitushistorian asetusten tallennus epäonnistui.",
        "last24Hours": "Viimeiset 24 tuntia",
        "last2Days": "Viimeiset 2 päivää",
        "last3Days": "Viimeiset 3 päivää",
        "last7Days": "Viimeiset 7 päivää",
        "customRange": "Mukautettu aikaväli",
        "timeRange": "Aikaväli",
        "destinationDevice": "Kohdelaite",
        "destinationGroup": "Kohderyhmä",
        "result": "Tulos",
        "categoryFilter": "Luokka",
        "allDevices": "Kaikki laitteet",
        "allGroups": "Kaikki ryhmät",
        "allResults": "Kaikki tulokset",
        "allCategories": "Kaikki luokat",
        "clearFilters": "Tyhjennä suodattimet",
        "loadMore": "Lataa lisää",
        "noRecords": "Ei ilmoitusyrityksiä tällä aikavälillä. Lähetä testi-ilmoitus tai odota seuraavaa RUBISE-tapahtumaa.",
        "noMatches": "Mikään ilmoitus ei vastaa näitä suodattimia.",
        "historyUnavailable": "Ilmoitushistoria ei ole tilapäisesti saatavilla. RUBISE voi silti lähettää ilmoituksia normaalisti.",
        "unknownDestination": "Tuntematon kohde",
        "viaGroup": "ryhmän {group} kautta",
        "viewDetails": "Näytä",
        "directDevice": "Suora laite",
        "defaultSeverity": "Laitteen oletus",
        "detailTitle": "Ilmoitus {status}",
        "messagePreview": "Viestin esikatselu",
        "column": {
          "time": "Aika",
          "result": "Tulos",
          "destination": "Kohde",
          "reason": "Syy",
          "category": "Luokka",
          "delivery": "Toimitus",
          "details": "Tiedot"
        },
        "status": {
          "accepted": "Hyväksytty",
          "failed": "Epäonnistui",
          "skipped": "Ohitettu",
          "pending": "Odottaa",
          "interrupted": "Keskeytynyt"
        },
        "resultHelp": {
          "accepted": "Home Assistant hyväksyi ilmoituspalvelupyynnön.",
          "failed": "RUBISE ei voinut lähettää ilmoituspyyntöä onnistuneesti.",
          "skipped": "RUBISE ei tarkoituksella lähettänyt tätä ilmoitusta.",
          "pending": "Ilmoituspyynnöllä ei ole vielä lopullista tulosta.",
          "interrupted": "RUBISE käynnistyi uudelleen tai latautui uudelleen ennen kuin lopullinen tulos oli tiedossa."
        },
        "category": {
          "alarm_lifecycle": "Hälytyksen elinkaari",
          "actionable_alarm": "Toiminnallinen hälytys",
          "sos_duress": "SOS / Pakko",
          "sensor_alerts": "Anturihuomautukset",
          "temporary_access": "Tilapäinen pääsy",
          "phone_departure": "Puhelimen lähtöviritys",
          "system": "Järjestelmä",
          "test": "Testi"
        },
        "detail": {
          "result": "Tulos",
          "time": "Aika",
          "destination": "Kohde",
          "originalRoute": "Alkuperäinen reitti",
          "category": "Luokka",
          "reason": "Syy",
          "severity": "Vakavuus",
          "deliveryBehavior": "Toimitustapa",
          "language": "Kieli",
          "actionable": "Toiminnallinen",
          "availableActions": "Käytettävissä olevat toiminnot",
          "sourceEvent": "Lähdetapahtuma",
          "failureReason": "Epäonnistumisen syy",
          "messagePreview": "Viestin esikatselu",
          "sendAttemptedAt": "Lähetysyritys",
          "haAcceptedAt": "Home Assistant hyväksyi",
          "deviceDelivery": "Laitteen toimituksen vahvistus",
          "receipt": "Companionin kuittaus",
          "interaction": "Vuorovaikutus",
          "deliveryResolutionSource": "Ratkaistu lähteestä",
          "messageEditorScope": "Viestieditorin laajuus",
          "effectiveNotificationMode": "Tehokas laitteen tila",
          "alarmMode": "Viritystilan tilannekuva",
          "modeNotificationSeverity": "Tilan ilmoitusvakavuus",
          "requestedDeliveryBehavior": "Pyydetty toimitustapa",
          "effectiveDeliveryBehavior": "Tehokas toimitustapa",
          "authorizationMethod": "Valtuutustapa",
          "assignedUser": "Määritetty käyttäjä",
          "authorizationResult": "Valtuutuksen tulos",
          "authorizationReason": "Valtuutuksen syy"
        },
        "reason": {
          "alarmTriggered": "Hälytyksen laukaisi {sensor_name}",
          "entryDelay": "Sisääntuloviive alkoi: {sensor_name}",
          "stillTriggeredActivity": "Hälytys on ollut lauennut {minutes} min",
          "alarmEscalation": "Hälytyksen eskalointi ratkaisemattomalle lauenneelle hälytykselle",
          "sos": "SOS / Pakko -tapahtuman ilmoitus",
          "sensorAlert": "Anturihuomautus-sääntö {rule_name}",
          "temporaryAccess": "Tilapäisen pääsyn ilmoitus käyttäjälle {user_name}",
          "locationAutoArm": "Puhelimen lähtövirityksen ilmoitus profiilille {profile_name}",
          "test": "Testi-ilmoitus",
          "system": "Järjestelmäilmoitus"
        },
        "sentAt": "Lähetetty Home Assistantille klo {time}",
        "acceptedAt": "Home Assistant hyväksyi klo {time}",
        "notSent": "Ei lähetetty",
        "notAccepted": "Ei vielä hyväksytty",
        "deviceDelivery": {
          "not_available": "Tälle kohteelle ei ole saatavilla laitteen toimituskuittausta. Home Assistant hyväksyi pyynnön, mutta RUBISE ei voi todistaa, että puhelin näytti sen.",
          "not_confirmed": "Laite ei ole vahvistanut.",
          "confirmed": "Laite on vahvistanut.",
          "failed": "Laitteen toimitus epäonnistui."
        },
        "receiptThreshold": "Vastaanoton aikakatkaisu (minuuttia)",
        "receiptThresholdHelp": "Tämän ajan jälkeen hyväksytty mobiili-ilmoitus, jolle ei ole Companionin vastaanottokuittausta, näytetään tilassa ei havaittua vastaanottoa. Sallittu alue: 5–60 minuuttia.",
        "receiptUntil": "odotetaan kunnes {time}",
        "receiptState": {
          "not_requested": "Kuittausta ei pyydetty.",
          "awaiting_receipt": "Odotetaan Companionin kuittausta.",
          "receipt_confirmed": "Companionin kuittaus vahvistettu.",
          "receipt_confirmed_late": "Companionin kuittaus vahvistettu aikakatkaisun jälkeen.",
          "receipt_event_unmatched": "Companionin kuittaustapahtuma nähty mutta ei yhdistetty.",
          "no_receipt_observed": "Companionin kuittausta ei havaittu.",
          "unsupported": "Kuittauksen seurantaa ei tueta tälle kohteelle."
        },
        "receiptMatch": {
          "device_alias": "yhdistetty laitteeseen",
          "no_device_id": "yhdistetty ilman laitetunnusta",
          "token_only": "yhdistetty kuittaustunnuksella",
          "fallback_correlation": "yhdistetty ilmoituksen metatiedoilla",
          "fallback_content": "yhdistetty ilmoituksen sisällöllä",
          "fallback_message": "yhdistetty ilmoituksen viestillä"
        },
        "receiptDiagnosticsTitle": "Viimeaikaista Companionin kuittaustapahtumaa ei voitu yhdistää.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Puhelin lähetti kuittaustapahtuman, mutta RUBISE ei voinut yhdistää sitä yhteen ilmoitustietueeseen.",
          "unmatched_cleared_event": "Puhelin lähetti tyhjennystapahtuman, mutta RUBISE ei voinut yhdistää sitä yhteen ilmoitustietueeseen.",
          "ambiguous_tokenless_receipt": "Kuittaustapahtuma ei sisältänyt toimitustunnusta ja vastasi useampaa kuin yhtä odottavaa ilmoitusta.",
          "receipt_not_requested": "Tapahtuma vastasi ilmoitusta, joka ei pyytänyt Companionin kuittausta."
        },
        "interactionState": {
          "none": "Ilmoitustoimintoa ei käytetty.",
          "action_used": "Ilmoitustoimintoa käytetty.",
          "notification_cleared": "Ilmoitus tyhjennetty."
        },
        "deliveryBehavior": {
          "device_default": "Laitteen oletus",
          "info": "Info",
          "warning": "Varoitus",
          "critical": "Kriittinen",
          "emergency": "Hätä",
          "rule_severity": "Säännön vakavuus"
        },
        "notificationMode": {
          "silent": "Äänetön",
          "vibrate": "Värinä",
          "sound": "Ääni"
        },
        "messageEditorScope": {
          "device": "Laite",
          "language": "Kieli",
          "event": "Tapahtuma"
        },
        "resolutionSource": {
          "device_default": "Ilmoituslaitteen oletus",
          "message_editor_rule_severity": "Viestieditorin säännön vakavuus",
          "fallback_device_default": "Turvallinen laitteen oletuksen varavaihtoehto",
          "message_editor_event": "Viestieditorin tapahtumaohitus",
          "message_editor_device": "Viestieditorin laiteohitus",
          "message_editor_language": "Viestieditorin kieliohitus",
          "arm_mode": "Viritystilan tapahtuman tilannekuva",
          "message_editor_device_default": "Viestieditorin nimenomainen laitteen oletus",
          "arm_mode_device_default": "Viritystilan laitteen oletuskäytäntö"
        },
        "authorizationResults": {
          "accepted": "Hyväksytty",
          "rejected": "Hylätty"
        },
        "authorizationMethods": {
          "secure_device": "Suojattu laitteen hyväksyntä",
          "trusted_device": "Nimenomaisesti luotettu laite",
          "rubise_pin": "RUBISE PIN"
        }
      },
      "compatibility": {
        "targetType": "Kohteen tyyppi",
        "targetTypes": {
          "generic": "Ilmoituskohde",
          "mobileApp": "Mobiilisovellus",
          "eventOutput": "Tapahtumalähtö",
          "notifyEntity": "Notify-entiteetti",
          "html5Push": "Selaimen push (HTML5)",
          "legacyNotifyService": "Vanha notify-palvelu"
        },
        "outputMode": "Lähtötila",
        "payloadPreset": "Payload-esiasetus",
        "payloadProfile": "Payload-profiili",
        "addEventOutput": "Lisää tapahtumalähtö",
        "capabilityCount": "{{count}} ominaisuutta",
        "capabilityCount_one": "{{count}} ominaisuus",
        "capabilitiesTitle": "Kuljetuksen ominaisuudet",
        "addTarget": "Lisää ilmoituskohde",
        "eventOutputSummary": "Laukaisee yksityisyyttä suojaavan Home Assistant -tapahtuman tilassa {{mode}} käyttäen payload-esiasetusta {{preset}}.",
        "capabilitiesHelp": "Asetukset rajataan ominaisuuksiin, joita tämä kohde voi esittää. Tukemattomia mobiilin ääni-, kriittisen äänenvoimakkuuden ja toimintoasetuksia ei käytetä.",
        "eventOutputPrivacy": "Tapahtumalähdöt tarjoavat rajatun, yksityisyyttä suojaavan kehyksen. Ne eivät koskaan sisällä PIN-koodeja, toimintotunnuksia, tunnisteita tai raakaa ilmoituspalvelun asetusta."
      },
      "targets": {
        "status": {
          "ready": "Valmis",
          "disabled": "Pois käytöstä",
          "needs_attention": "Vaatii huomiota"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Määritetty käyttäjälle {{user}}",
        "companionApp": "Companion-sovellus"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant -entiteetti",
          "manual": "Manuaalinen",
          "keypad": "Näppäimistö",
          "card_gesture": "Kortin ele",
          "esphome_panel": "ESPHome-paneeli",
          "pin": "PIN",
          "service": "Palvelu",
          "test": "Testi",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Älyhälytyskortti",
          "esphome": "ESPHome",
          "manual_test": "Asetuspaneelin testi"
        },
        "results": {
          "success": "Onnistui",
          "failure": "Epäonnistui",
          "failed": "Epäonnistui",
          "error": "Virhe",
          "accepted": "Hyväksytty",
          "rejected": "Hylätty",
          "expired": "Vanhentunut",
          "cancelled": "Peruttu",
          "canceled": "Peruttu",
          "no_longer_applies": "Ei enää päde",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Virheellinen PIN",
          "pin_required": "PIN vaaditaan",
          "code_required": "Koodi vaaditaan",
          "locked_out": "Lukittu",
          "lockout": "Lukittu",
          "permission_denied": "Oikeus evätty",
          "not_allowed": "Ei sallittu",
          "already_disarmed": "Viritys on jo poistettu",
          "already_armed": "Jo viritetty",
          "backend_error": "Taustajärjestelmän virhe",
          "ha_unavailable": "Home Assistant ei saatavilla",
          "open_sensors": "Avoimet anturit",
          "location_fix_unconfirmed": "Sijaintia ei voitu vahvistaa"
        },
        "incident_types": {
          "duress": "Pakko",
          "emergency": "Hätätilanne",
          "sos_incident": "SOS-tapahtuma",
          "duress_incident": "Pakkotapahtuma",
          "alarm_notification": "Hälytysilmoitus",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-silta",
      "description": "Siltaa RUBISE Home Alarmin tila, tapahtumat, komennot ja valinnaiset anturitapahtumat Home Assistantin MQTT:n kautta.",
      "general": {
        "enable": "Ota MQTT-silta käyttöön",
        "status": "MQTT:n tila",
        "baseTopic": "Perusaihe (base topic)",
        "baseTopicHelp": "Käytetään oletusaihe-etuliitteenä. Olemassa olevia mukautettuja aiheita ei ylikirjoiteta.",
        "qos": "QoS",
        "qosHelp": "MQTT:n palvelun laatu: 0, 1 tai 2."
      },
      "publishing": {
        "title": "Julkaisu",
        "availability": "Julkaise saatavuus",
        "availabilityTopic": "Saatavuuden topic",
        "state": "Julkaise tila",
        "stateTopic": "Tilan topic",
        "status": "Julkaise laaja tila",
        "statusTopic": "Tilan topic",
        "events": "Julkaise tapahtumat",
        "eventTopic": "Tapahtumien topic",
        "sensorActivity": "Julkaise anturitoiminta",
        "sensorActivityHelp": "Julkaisee normalisoitua anturitoimintaa vain, kun käytössä.",
        "retainState": "Säilytä tila (retain)",
        "retainStateHelp": "Säilyttää viimeisimmän yksinkertaisen hälytyksen tilan uusille tilaajille.",
        "retainStatus": "Säilytä status (retain)",
        "retainStatusHelp": "Säilyttää viimeisimmän laajan tilan JSONin uusille tilaajille.",
        "retainEvents": "Säilytä tapahtumat (retain)"
      },
      "commands": {
        "title": "Komennot",
        "enable": "Ota komento-topic käyttöön",
        "enableHelp": "Sallii MQTT-payloadien pyytää viritys-/virityksen poisto-/tilatoimintoja olemassa olevan PIN-validoinnin kautta.",
        "commandTopic": "Komento-topic",
        "requireCode": "Vaadi PIN komennoille",
        "requireCodeHelp": "Suositeltu. PIN-koodeja ei koskaan kirjata lokiin eikä julkaista.",
        "allowArmWithoutCode": "Salli viritys ilman PIN-koodia",
        "allowArmWithoutCodeHelp": "Koskee vain, kun PIN-vaatimus on poistettu käytöstä.",
        "allowDisarmWithoutCode": "Salli virityksen poisto ilman PIN-koodia",
        "allowDisarmWithoutCodeHelp": "Ei suositella vahvasti, ellei brokerisi ja verkkosi ole täysin luotettuja.",
        "publishResults": "Julkaise komentojen tulokset",
        "publishResultsHelp": "Julkaisee hyväksytyt/evätyt tulokset paljastamatta PIN-arvoja.",
        "commandResultTopic": "Komennon tuloksen topic",
        "allowedSources": "Sallitut lähteet",
        "allowedSourcesHelp": "Pilkuilla erotetut lähteiden nimet. Jätä tyhjäksi salliaksesi minkä tahansa lähteen."
      },
      "sensors": {
        "title": "MQTT-anturit",
        "enableGeneric": "Ota yleinen anturitapahtuman topic käyttöön",
        "enableGenericHelp": "Hyväksyy normalisoituja JSON-anturitapahtumia määritetyssä topicissa.",
        "sensorEventTopic": "Anturitapahtuman topic",
        "allowUnknown": "Salli tuntemattomat anturit",
        "allowUnknownHelp": "Tuntemattomat MQTT-anturit voivat kirjata toimintaa vain, kun tämä tai automaattinen ylentäminen on käytössä.",
        "autoPromote": "Ylennä tuntemattomat anturit automaattisesti",
        "autoPromoteHelp": "Luo Anturienhallinnan tietueet uusille MQTT-anturitunnuksille.",
        "ignoreRetained": "Ohita retained-anturitapahtumat",
        "ignoreRetainedHelp": "Suositeltu. Retained MQTT -anturiviestien ei yleensä pitäisi laukaista hälytyksiä.",
        "enableBindings": "Ota MQTT-anturisidonnat käyttöön",
        "enableBindingsHelp": "Tilaa hallittujen anturien Anturienhallinnan MQTT-tilatopic-sidonnat."
      },
      "discovery": {
        "title": "Etsintä / Lisäasetukset",
        "enable": "Ota MQTT-etsintä käyttöön",
        "enableHelp": "Julkaise valinnaiset MQTT-etsintäasetukset ulkoisille kuluttajille tai toissijaisille Home Assistant -instansseille.",
        "prefix": "Etsinnän etuliite",
        "publishAlarmPanel": "Julkaise hälytyspaneelin etsintä",
        "publishBinarySensors": "Julkaise tunnettujen anturien binary-etsintä",
        "managedSensorSources": "Hallitut anturilähteet",
        "managedSensorSourcesHelp": "MQTT-etsintä tarjoaa RUBISE Home Alarmin hallitut anturit, mukaan lukien RF Bridge-, MQTT-, ESPHome-, HA-entiteettiin sidotut ja manuaalisesti lisätyt anturit.",
        "sourceMqtt": "MQTT-anturit",
        "sourceRfBridge": "RF Bridge -anturit",
        "sourceEsphome": "ESPHome-anturit",
        "sourceHaEntity": "HA-entiteettiin sidotut anturit",
        "sourceManual": "Mukautetut / manuaaliset anturit",
        "warning": "MQTT-etsintä on tarkoitettu ulkoisille MQTT-kuluttajille tai toissijaisille Home Assistant -instansseille. Se voi luoda päällekkäisiä entiteettejä, jos se on käytössä samassa Home Assistant -instanssissa.",
        "publishSensorActivity": "Julkaise anturikohtaiset tilatopicit",
        "publishSensorActivityHelp": "Tarvitaan, jotta MQTT-etsinnän binary-anturit saavat ON/OFF-tilapäivityksiä.",
        "retainDiscovery": "Säilytä etsinnän asetukset (retain)",
        "retainDiscoveryHelp": "Suositeltu, jotta ulkoiset kuluttajat säilyttävät etsintäasetuksensa uudelleenyhdistämisten yli.",
        "alarmPanelUnavailable": "Hälytyksen etsintä ei ole saatavilla, kun komentojen käsittely vaatii yhä turvallista PIN-tietoista käyttäytymistä. Se muuttuu turvalliseksi vasta, kun MQTT-komennot on otettu käyttöön ja sekä viritys että virityksen poisto on nimenomaisesti sallittu ilman PIN-koodeja.",
        "statusWarning": "Etsinnän varoitus: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Hälytyspaneelin etsintä ohitettiin ({{value}}).",
          "binary_sensor_state_topics_disabled": "Anturietsintä on päällä, mutta anturikohtaiset tilatopicit ovat pois, joten löydetyt anturit eivät päivity.",
          "skipped_rf_bridge_duplicates": "RF Bridge -anturit ohitettiin päällekkäisten entiteettien välttämiseksi: {{value}}.",
          "stale_discovery_clear_failed": "Vanhoja etsinnän asetuksia ei voitu tyhjentää.",
          "discovery_publish_failed": "Etsinnän asetukset, joiden julkaisu epäonnistui: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testijulkaisu",
        "reload": "Lataa MQTT-silta uudelleen",
        "publishDiscovery": "Julkaise etsintä nyt",
        "clearDiscovery": "Tyhjennä etsinnän asetukset"
      },
      "warnings": {
        "security": "MQTT-komennot voivat ohjata hälytystä. Ota komento-topicit käyttöön vain luotetulla brokerilla ja verkossa.",
        "commands": "Virityksen poistokomentojen tulisi vaatia PIN. Älä koskaan julkaise retained-komentoviestejä.",
        "retainedEvents": "Retained-tapahtumat voivat hämmentää tilaajia. Jätä tämä pois, ellet tiedä tarvitsevasi sitä."
      },
      "status": {
        "available": "saatavilla",
        "unavailable": "MQTT ei saatavilla",
        "disabled": "pois käytöstä",
        "subscriptions": "{{count}} aktiivista tilausta",
        "subscriptions_one": "{{count}} aktiivinen tilaus",
        "lastError": "Viimeisin virhe: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT-sillan uudelleenlataus epäonnistui.",
        "testPublishFailed": "MQTT-testijulkaisu epäonnistui.",
        "discoveryPublishFailed": "MQTT-etsinnän julkaisu epäonnistui.",
        "discoveryClearFailed": "MQTT-etsinnän tyhjennys epäonnistui."
      },
      "tagReaders": {
        "help": "MQTT-tagilukijat hyväksyvät lukuja määritetyistä MQTT-topiceista. Lukija tunnistaa ensin käyttäjän; kaikki hälytystoiminnot käyttävät silti RUBISEn tavallista hälytysputkea.",
        "safety": "Tuntemattomat lukijat ja tuntemattomat tunnisteet ohitetaan. Retained MQTT -lukuviestit hylätään, eivätkä ne lasketa epäonnistuneiksi PIN-yrityksiksi.",
        "saved": "MQTT-tagilukija tallennettu.",
        "deleted": "MQTT-tagilukija poistettu.",
        "saveFailed": "MQTT-tagilukijan tallennus epäonnistui.",
        "deleteFailed": "MQTT-tagilukijan poisto epäonnistui.",
        "noTopic": "Topicia ei määritetty",
        "lastScan": "Viimeisin luku: {{time}}",
        "name": "Lukijan nimi",
        "topic": "MQTT-topic",
        "payloadFormat": "Payloadin muoto",
        "payloadFormats": {
          "plain": "Pelkkä teksti",
          "json": "JSON"
        },
        "jsonPath": "JSON-polku",
        "format": "Tunnisteen muoto",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Ulkoinen UID"
        },
        "normalization": {
          "label": "UID:n normalisointi",
          "raw": "Raaka",
          "upperHex": "Isot heksamerkit",
          "lower": "Pienet kirjaimet",
          "stripSeparators": "Poista erottimet",
          "help": "Normalisoi luetut tunnisteen arvot ennen tunnettujen aliasten vertaamista."
        },
        "operationMode": "Lukijan tila",
        "modes": {
          "authenticatePending": "Todenna odottava toiminto",
          "identityOnly": "Vain tunnistus",
          "directAction": "Suora toiminto"
        },
        "authenticationPolicy": "Todennuskäytäntö",
        "authPolicies": {
          "tagOnly": "Vain tagi",
          "tagThenPin": "Tagi ja sitten PIN"
        },
        "directAction": "Suora toiminto",
        "directActions": {
          "none": "Ei suoraa toimintoa",
          "armHome": "Viritä kotona",
          "armAway": "Viritä poissa",
          "armNight": "Viritä yö",
          "disarm": "Poista viritys"
        },
        "cooldown": "Lukujen jäähtymisaika sekunteina",
        "empty": "MQTT-tagilukijoita ei ole vielä määritetty.",
        "add": "Lisää MQTT-tagilukija",
        "subscriptionCount": "{{count}} tagilukijan tilausta",
        "subscriptionCount_one": "{{count}} tagilukijan tilaus",
        "defaultName": "MQTT-tagilukija",
        "readerIdentity": "Lukijan identiteetti",
        "scanFormat": "Saapuvan luvun muoto",
        "authenticationBehavior": "Todennuksen käyttäytyminen",
        "safetyTiming": "Turvallisuus ja ajoitus",
        "nameHelp": "Näyttönimi RUBISE Home Alarmissa.",
        "topicHelp": "Täsmällinen topic, johon tämä lukija julkaisee tagilukuja.",
        "payloadFormatHelp": "Valitse, lähettääkö lukija tunnisteen pelkkänä tekstinä vai JSON-payloadin sisällä. Pelkkä teksti käyttää koko payloadia tunnisteen arvona.",
        "jsonPathHelp": "JSON-kenttä, joka sisältää luetun tagin tai UID:n.",
        "formatHelp": "Miten RUBISEn tulee tulkita tämän lukijan tunnisteen arvo.",
        "pendingActionHelp": "Onnistunut luku valtuuttaa yhden sallitun Älyhälytyskortin toiminnon 30 sekunniksi. Hallitut paneelit voivat myös ensin esittää toiminnon ja pyytää sitten lukua.",
        "identityOnlyHelp": "Luvut tunnistavat tunnetun tunnisteen, mutta eivät muuta hälytyksen tilaa.",
        "directActionHelp": "Luvut voivat pyytää valittua toimintoa tavallisen hälytysputken kautta.",
        "authenticationPolicyHelp": "Valitse, riittääkö pelkkä tagi vai vaatiiko tämä lukija myös PIN-koodin.",
        "modeReview": "Tämän lukijan tilaksi valittiin täällä aiemmin ”{{chosen}}”, mutta se toimii yhä tilassa ”{{current}}”. Kumpaa haluat käyttää?",
        "useMode": "Käytä: {{mode}}",
        "trustLimit": "Lukijan luottamus on liian matala tähän tilaan. Luvut hylätään tai ne vain tunnistavat henkilön.",
        "directActionSelectHelp": "Toiminto, jota pyydetään, kun tämä lukija on Suora toiminto -tilassa.",
        "cooldownHelp": "Ohita saman tunnisteen toistuvat luvut tästä lukijasta tämän ajan.",
        "trust": {
          "trusted": "Luotettu",
          "untrusted": "Ei luotettu",
          "enrollmentOnly": "Vain rekisteröinti"
        },
        "deleteReader": "Poista lukija"
      },
      "diagnostics": {
        "title": "MQTT-diagnostiikka",
        "description": "Tarkastele sillan kuntoa, tilauksia, vastaanotettuja payload-tavuja, sidontapäätöksiä ja anturiputkea muuttamatta hälytyksen tilaa.",
        "bridgeHealth": "Sillan kunto",
        "bridge": "MQTT-silta",
        "bridgeEnabled": "Silta käytössä",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Kaikki tilaukset",
        "bindingSubscriptions": "Anturisidontojen topicit",
        "tagSubscriptions": "Tagilukijoiden topicit",
        "commandSubscription": "Komentotilaus",
        "lastMessage": "Viimeisin MQTT-viesti",
        "activeBindings": "MQTT-anturisidonnat",
        "topic": "Topic",
        "expectedActive": "Odotettu aktiivinen/auki",
        "expectedInactive": "Odotettu ei-aktiivinen/kiinni",
        "lastResult": "Viimeisin tulos",
        "inspect": "Tarkasta",
        "listenNext": "Kuuntele lähellä olevia",
        "testPayload": "Testaa payload",
        "openSensor": "Avaa Anturit",
        "noBindings": "MQTT-tilasidontoja ei ole määritetty.",
        "liveInspector": "Live-viestien tarkastelu",
        "listening": "Kuunnellaan",
        "notListening": "Ei kuunnella",
        "scope": "Kuuntelun laajuus",
        "scopeConfigured": "Määritetty sidontaliikenne",
        "scopeBinding": "Valittu sidonta ja lähellä olevat topicit",
        "scopeAllRubise": "Kaikki RUBISEn perusaiheen liikenne",
        "binding": "Anturisidonta",
        "duration": "Kesto",
        "startListening": "Aloita kuuntelu",
        "stopListening": "Lopeta kuuntelu",
        "clear": "Tyhjennä diagnostiikka",
        "listeningUntil": "Tilapäinen kuuntelija pysähtyy kello {{time}}.",
        "noEvents": "MQTT-viestejä ei ole havaittu tässä diagnostiikkapuskurissa.",
        "dryRun": "Kuivaharjoitus",
        "simulateRetained": "Arvioi retained-viestinä",
        "evaluate": "Arvioi",
        "wouldAccept": "Tämä payload hyväksyttäisiin.",
        "wouldReject": "Tämä payload hylättäisiin.",
        "noPublishNoAlarm": "Tämä testi ei julkaise MQTT:tä, päivitä anturia eikä vaikuta hälytykseen.",
        "rawPayload": "Raaka payload",
        "escapedPayload": "Escapattu payload",
        "hexPreview": "Heksatavut",
        "payloadLength": "Payloadin pituus",
        "normalizedPayload": "Normalisoitu payload",
        "expectedValues": "Odotetut arvot",
        "mappingResult": "Kartoituksen tulos",
        "generatedCommands": "Kopioitavat testikomennot",
        "windowsCmd": "Windowsin komentorivi",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windowsin komentorivi ei poista yksittäisiä lainausmerkkejä. Käytä -m OPEN, älä -m 'OPEN', tai heittomerkit tulevat osaksi MQTT-payloadia.",
        "retained": "retained",
        "notRetained": "ei retained",
        "bindingMatched": "Sidonta {{id}} täsmäsi",
        "noBindingMatched": "Mikään sidonta ei täsmännyt tähän topiciin",
        "closestTopic": "Lähin määritetty topic: {{topic}}",
        "sensitivePayloadHidden": "Arkaluonteinen payload piilotettu",
        "loadFailed": "MQTT-diagnostiikan lataus epäonnistui.",
        "listenFailed": "MQTT-diagnostiikan kuuntelijan käynnistys epäonnistui.",
        "stopFailed": "MQTT-diagnostiikan kuuntelijan pysäytys epäonnistui.",
        "evaluateFailed": "Tämän MQTT-payloadin arviointi epäonnistui.",
        "clearFailed": "MQTT-diagnostiikan tyhjennys epäonnistui.",
        "health": {
          "healthy": "Kunnossa",
          "never_received": "Odotetaan ensimmäistä viestiä",
          "repeated_unmapped_payloads": "Payloadeja ei kartoitettu",
          "subscription_missing": "Ei tilattu",
          "binding_conflict": "Topic-ristiriita",
          "sensor_disabled": "Anturi pois käytöstä",
          "binding_disabled": "Sidonta pois käytöstä"
        },
        "results": {
          "observed": "Havaittu",
          "accepted": "Hyväksytty",
          "rejected": "Hylätty",
          "passed": "Läpäisty",
          "failed": "Epäonnistui",
          "changed": "Muuttunut",
          "unchanged": "Muuttumaton",
          "submitted": "Lähetetty",
          "presentation_only": "Vain esitys",
          "not_reached": "Ei saavutettu",
          "not_run_dry_test": "Ei suoritettu kuivatestissä",
          "absent": "Puuttuu",
          "ignored": "Ohitettu"
        },
        "reasons": {
          "invalid_payload": "Payloadia ei voitu purkaa tai jäsentää.",
          "payload_not_mapped": "Normalisoitu arvo ei vastaa mitään tämän sidonnan määritetyistä arvoista.",
          "sensor_id_mismatch": "Jaetun topicin anturitunnus kuuluu toiselle sidonnalle.",
          "retained_message_ignored": "Retained-viestien turvakäytäntö hylkäsi tämän viestin.",
          "topic_not_matched": "Topic ei täsmää tarkasti määritettyyn sidontaan.",
          "internal_error": "Anturien käsittelyputki epäonnistui turvallisesti.",
          "duplicate_state": "Anturi toisti tilan, jonka se oli jo ilmoittanut.",
          "auto_clear": "Anturi palasi vapaaseen tilaan vapautusviiveen jälkeen.",
          "retrigger_suppressed": "Saman tapahtuman toisto toistoikkunan sisällä.",
          "retained_state_only": "Retained-viesti asetti nykyisen tilan ilman laukaisua.",
          "state_field_absent": "Viestissä ei ole tilakenttää (esimerkiksi pelkkä paristopäivitys), joten anturin tila ei muutu."
        },
        "stages": {
          "message_received": "Viesti vastaanotettu",
          "binding_match": "Topic vastasi sidontaa",
          "binding_enabled": "Sidonta käytössä",
          "payload_decode": "UTF-8-purku",
          "retained_policy": "Retained-viestien käytäntö",
          "payload_parse": "Payloadin jäsennys",
          "sensor_id_match": "Jaetun topicin anturitunnus",
          "normalization": "Normalisointi",
          "payload_mapping": "Payloadin kartoitus",
          "activity_coalescing": "Toimintahistorian yhdistäminen",
          "sensor_pipeline": "Kanoninen anturiputki",
          "state_field": "Tilakenttä",
          "payload_size": "Payloadin koko"
        },
        "pipelineResult": "Anturiputki",
        "submittedToPipeline": "Lähetetty tavalliseen hälytyksen anturiputkeen",
        "notSubmittedToPipeline": "Ei lähetetty",
        "overviewHelp": "Tarkasta anturisidonnan tilaukset, viimeaikaiset kartoitustulokset ja turvallinen payload-diagnostiikka.",
        "openDiagnostics": "Avaa Diagnostiikka",
        "identicalRepeated": "Havaittu {{count}} identtistä hylättyä viestiä; näytetään yhtenä rajattuna diagnostiikkatietueena.",
        "identicalRepeated_one": "Havaittu {{count}} identtinen hylätty viesti; näytetään yhtenä rajattuna diagnostiikkatietueena.",
        "qos": "QoS",
        "scopeTopic": "Yksi topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT-hallinta",
      "subtitle": "Määritä valinnainen MQTT-silta tilan julkaisua, turvallisia komentoja, anturitapahtumien vastaanottoa, anturikohtaisia sidontoja ja Etsintää varten.",
      "sections": {
        "overview": "Yleiskatsaus",
        "publishing": "Julkaisu",
        "commands": "Komennot",
        "sensors": "Anturit",
        "discovery": "Etsintä",
        "advanced": "Lisäasetukset",
        "tagReaders": "Tagilukijat",
        "help": "Ohje",
        "diagnostics": "Diagnostiikka"
      },
      "fields": {
        "securityEvents": "Julkaise tietoturvatapahtumat",
        "integrationEvents": "Julkaise integraatiotapahtumat",
        "schema": "MQTT-skeema",
        "topicSummary": "Topic-yhteenveto",
        "commandExample": "Komentoesimerkki",
        "sensorEventExample": "Anturitapahtuman esimerkki"
      },
      "warnings": {
        "mqttUnavailable": "Jotta MQTT olisi käytettävissä, määritä Home Assistantin MQTT-integraatio brokerilla ja käytä sitten tässä Lataa MQTT-silta uudelleen.",
        "commandTopicEnabled": "MQTT-komennot voivat ohjata hälytystä. Käytä tätä vain luotetulla brokerilla ja verkossa.",
        "commandsWithoutPin": "Komennot ilman PIN-koodia ovat vähemmän turvallisia. Vaadi PIN, ellei lähde ole täysin luotettu.",
        "disarmWithoutPin": "Virityksen poisto ilman PIN-koodia on turvaton, ellei brokerisi ja verkkosi ole tiukasti luotettuja.",
        "genericSensorEvents": "Yleiset MQTT-anturitapahtumat kulkevat tavallisen hälytyksen anturiputken kautta.",
        "unknownSensors": "Tuntemattomat MQTT-anturit sallitaan. Tarkista lähteiden nimet ja tunnukset huolellisesti.",
        "autoPromoteSensors": "Automaattinen ylennys voi luoda hallittuja antureita uusista MQTT-tunnuksista.",
        "retainEvents": "Retained-tapahtumaviestit voivat hämmentää tilaajia, ja niiden tulisi normaalisti pysyä pois käytöstä.",
        "discoveryEnabled": "MQTT Discovery on edistynyt ja voi luoda päällekkäisiä entiteettejä tässä Home Assistant -instanssissa."
      },
      "actions": {
        "openMqttManager": "Avaa MQTT-hallinta",
        "openSensors": "Määritä anturisidonnat kohdassa Anturit"
      },
      "status": {
        "bridge": "MQTT-silta",
        "baseTopic": "Perusaihe (base topic)",
        "stateTopic": "Tilan topic",
        "commandTopic": "Komento-topic",
        "genericSensorTopic": "Yleinen anturitopic",
        "sensorBindings": "Anturisidonnat",
        "discovery": "Etsintä",
        "reloaded": "MQTT-sillan uudelleenlataus pyydetty.",
        "testPublished": "MQTT-testijulkaisu pyydetty.",
        "discoveryPublished": "MQTT-etsinnän julkaisu pyydetty.",
        "discoveryCleared": "MQTT-etsinnän tyhjennys pyydetty."
      },
      "help": {
        "commands": {
          "summary": "RUBISE Home Alarm ei koskaan julkaise PIN-arvoja takaisin. Komentojen payloadit validoidaan olemassa olevalla hälytyslogiikalla.",
          "title": "Komennot ja komentojen tulokset",
          "description": "Tilaa ensin tulos-topic ja julkaise sitten pyyntö. Tuetut komennot ovat PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS ja DISARM.",
          "choose": "Komentoesimerkki",
          "code": "RUBISE-käyttäjän PIN säilytetään lainattuna merkkijonona, jotta alkunollat säilyvät. PING ja STATUS eivät tarvitse sitä.",
          "requestId": "Asiakkaan luoma korrelaatioarvo, joka kopioidaan komennon tulokseen.",
          "source": "Vakaa asiakkaan nimi, jota käytetään tarkastuskontekstissa ja valinnaisessa Sallitut lähteet -suodatuksessa.",
          "resultsTitle": "Tuloksen käsittely",
          "results": "accepted kertoo, sovelsiko RUBISE pyynnön. Hylätty tulos sisältää turvallisen syyn ja nykyisen lukituksen tilan.",
          "enabled": "Komentotilaus on tällä hetkellä käytössä.",
          "disabled": "Komentotilaus on tällä hetkellä pois käytöstä. Ota se käyttöön kohdassa Komennot ennen testausta.",
          "denials": "Yleisiä epäämisen syitä ovat invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed ja retained_message_ignored."
        },
        "sensors": "Yleinen sensor_event hyväksyy normalisoidun JSONin. Anturikohtaiset MQTT-sidonnat määritetään jokaiselle hallitulle anturille Anturit-välilehdellä.",
        "advanced": "Nämä arvot näytetään MQTT-asiakkaille ja diagnostiikkaa varten. Dataarvot, tila-avaimet, tapahtumien nimet ja topicien nimet pysyvät teknisinä.",
        "securityEvents": "Julkaise hälytyksen/tietoturvan elinkaaren tapahtumat, kuten lukitus, SOS ja komennon epääminen, kun saatavilla.",
        "integrationEvents": "Julkaise valitut silta-/integraatiotapahtumat, kuten RF Bridgen tai ESPHomen toiminta, kun käytössä.",
        "intro": "Opi yhdistämään MQTT-asiakkaat Home Assistantin käyttämään brokeriin, ymmärtämään RUBISEn topicit ja rakentamaan turvallisia komentoja, anturitapahtumia, sidontoja ja tagilukuja.",
        "platform": "Esimerkin muoto",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS -komentotulkki",
          "raw": "Raaka payload tai topic"
        },
        "bridgeAvailable": "MQTT saatavilla · {{count}} aktiivista tilausta",
        "bridgeAvailable_one": "MQTT saatavilla · {{count}} aktiivinen tilaus",
        "bridgeUnavailable": "MQTT ei ole saatavilla tai yhteys on katkaistu",
        "copy": "Kopioi",
        "copied": "Kopioitu",
        "copyLabel": "Kopioi {{label}}",
        "copySuccess": "MQTT-esimerkki kopioitu.",
        "copyFailed": "Selain ei voinut kopioida tätä MQTT-esimerkkiä.",
        "broker": {
          "title": "Brokerin ja yhteyden asennus",
          "description": "MQTT-broker on viestipalvelin, jota Home Assistant, RUBISE ja MQTT-asiakkaat jakavat. RUBISE käyttää Home Assistantin MQTT-integraatiota; se ei yhdistä brokeriin suoraan eikä tallenna brokerin tunnuksia.",
          "whereTitle": "Missä broker toimii",
          "whereBody": "Käytä Mosquitto Broker -lisäosaa Home Assistant OS:ssä, toista luotettua paikallisverkon laitetta tai toista Home Assistantille jo määritettyä brokeria.",
          "addressTitle": "Mitä osoitetta käyttää",
          "addressBody": "127.0.0.1 tarkoittaa konetta, jolla mosquitto_pub ajetaan. Käytä toiselta tietokoneelta brokerikoneen LAN-isäntänimeä tai IP-osoitetta.",
          "integrationTitle": "Home Assistant -yhteys",
          "integrationBody": "Määritä Asetukset → Laitteet ja palvelut → MQTT brokerin isännällä, portilla, todennuksella ja TLS-asetuksilla. MQTT-hallinta on käytettävissä, kun Home Assistant on yhdistänyt.",
          "securityTitle": "Portit ja tietoturva",
          "securityBody": "Portti 1883 tarkoittaa yleensä salaamatonta MQTT:tä ja 8883 yleensä MQTT:tä TLS:n yli, mutta käytä brokerillesi määritettyjä arvoja. Pidä komento-topicit luotetussa verkossa.",
          "stepInstall": "Asenna tai tunnista MQTT-broker ja luo tunnukset brokerin dokumentaation mukaan.",
          "stepIntegration": "Yhdistä Home Assistantin MQTT-integraatio kyseiseen brokeriin ja varmista, että se on käytettävissä.",
          "stepEnable": "Ota RUBISEn MQTT-silta käyttöön ja ota sitten käyttöön vain ne saapuvat ominaisuudet, joita aiot käyttää.",
          "stepSubscribe": "Tilaa tila- tai tulos-topic ennen testipyynnön julkaisua.",
          "authNote": "Todennetut asiakkaat voivat tarvita -u <USERNAME> ja asiakkaansa turvallisen salasanavaihtoehdon. Lisää TLS-asetukset, kuten --cafile, vain kun broker niitä vaatii. RUBISE ei koskaan tallenna näitä asiakasargumentteja."
        },
        "topics": {
          "title": "Topicit ja viestien suunta",
          "description": "Topic on julkaisijoiden ja tilaajien käyttämä nimetty kanava. Nämä arvot noudattavat RUBISEn nykyistä asetusta.",
          "purpose": "Tarkoitus",
          "topic": "Nykyinen topic",
          "direction": "Suunta",
          "behavior": "Käyttäytyminen",
          "availability": "Saatavuus",
          "availabilityDescription": "Retained online/offline-sillan tila.",
          "state": "Yksinkertainen tila",
          "stateDescription": "Retained koneluettava hälytyksen tila.",
          "status": "Laaja tila",
          "statusDescription": "Retained JSON-tila kojelaudoille ja paneeleille.",
          "events": "Tapahtumavirta",
          "eventsDescription": "Ei-retained hälytys-, tietoturva-, integraatio- ja valinnaiset anturitapahtumat.",
          "commands": "Komennot",
          "commandsDescription": "Ei-retained pyynnöt, jotka RUBISE vastaanottaa ja validoi.",
          "commandResults": "Komentojen tulokset",
          "commandResultsDescription": "Ei-retained hyväksytty tai evätty tulos, joka on yhdistetty request_id:llä.",
          "sensorEvents": "Yleiset anturitapahtumat",
          "sensorEventsDescription": "Ei-retained normalisoitu anturi-JSON, jonka RUBISE vastaanottaa.",
          "retainWarning": "Käytä retainia saatavuudelle, tilalle ja statukselle, kun ajantasainen tilannekuva on hyödyllinen. Älä koskaan käytä retainia komennoille, yleisille anturitapahtumille tai tagiluvuille."
        },
        "direction": {
          "inbound": "Asiakas → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Yleiset anturitapahtumat",
          "description": "Käytä sensor_event-tapahtumaa, kun julkaisija voi lähettää täydellisen normalisoidun anturiobjektin, joka sisältää tunnuksen, tyypin, tapahtuman ja tilan.",
          "enabled": "Yleisten anturitapahtumien vastaanotto on tällä hetkellä käytössä.",
          "disabled": "Yleisten anturitapahtumien vastaanotto on tällä hetkellä pois käytöstä. Ota se käyttöön kohdassa Anturit ennen testausta.",
          "distinction": "Yleiset anturitapahtumat kuvaavat jo normalisoitua RUBISE-tapahtumaa. Anturikohtaiset sidonnat sen sijaan muuntavat laitteen olemassa olevan yksinkertaisen tilapayloadin tuohon normalisoituun muotoon."
        },
        "bindings": {
          "title": "Anturikohtaiset MQTT-sidonnat",
          "description": "MQTT-tilasidonnat määritetään hallituille antureille Anturit-välilehdellä. Ne tilaavat olemassa olevan laitteen topicin ja muuntavat sen teksti- tai JSON-tilan RUBISE-anturitapahtumaksi.",
          "openSensors": "Avaa Anturit",
          "stepNew": "Uudelle MQTT-anturille avaa Anturit → MQTT-anturit → Lisää MQTT-anturi.",
          "stepExisting": "Muokkaa olemassa olevaa hallittua anturia ja lisää MQTT-tilatopic-sidonta.",
          "stepConfigure": "Aseta täsmällinen topic, payloadin muoto, QoS, hyväksytyt arvot, JSON-polut ja retained-viestien käytäntö.",
          "stepReload": "Tallenna anturi ja lataa MQTT-silta uudelleen, kun muutettu tilaus ei ole vielä aktiivinen.",
          "choose": "Määritetty sidonta",
          "topic": "Täsmällinen topic",
          "format": "Muoto ja QoS",
          "acceptedActive": "Auki / aktiiviset arvot",
          "acceptedInactive": "Kiinni / ei-aktiiviset arvot",
          "paths": "JSON-polut: tila={{state}}, anturin tunnus={{id}}, vaadittu tunnus={{match}}. Nämä ovat yksinkertaisia pistepolkuja, ei täyttä JSONPathia.",
          "mapping": "Tekstipayloadien luettelot ovat täsmällisiä ja kirjainkoon huomioivia. Kontaktianturit kartoittavat auki/kiinni-arvot kontaktitiloihin; liike- ja muut anturit kartoittavat määritetyt aktiiviset/ei-aktiiviset arvot hallitun anturin tyypin mukaan.",
          "observability": "Hylätyt sidontapayloadit eivät koskaan laukaise hälytystä. Turvalliset syyt kirjataan lokiin ja MQTT_SENSOR_EVENT_REJECTED lähetetään tapahtumavirtaan, kun tapahtumien julkaisu on saatavilla; PIN-koodeja ja tunnisteiden salaisuuksia ei sisällytetä.",
          "noBindings": "MQTT-tilasidontoja ei ole määritetty. Luo sellainen painikkeella Avaa Anturit ja palaa sitten tänne räätälöityjä esimerkkejä varten.",
          "bridgeDisabled": "MQTT-silta on pois käytöstä.",
          "globalDisabled": "Yleiset MQTT-anturisidonnat ovat pois käytöstä.",
          "sensorDisabled": "Hallittu anturi on pois käytöstä.",
          "bindingDisabled": "Tämä sidonta on pois käytöstä.",
          "topicMissing": "Tällä sidonnalla ei ole topicia.",
          "wildcardTopic": "Jokerimerkkitopiceja ei sallita anturisidonnoille.",
          "reservedTopic": "Tämä topic on ristiriidassa varatun RUBISE-topicin kanssa.",
          "ready": "Tämä sidonta kelpaa tilattavaksi.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-tagilukijat",
          "description": "Tagilukija tilaa yhden täsmällisen topicin ja esittää tunnisteen yhtenäiselle identiteettijärjestelmälle. Se ei ole sama asia kuin hälytyksen komento-topic.",
          "choose": "Määritetty lukija",
          "topic": "Täsmällinen lukemistopic",
          "payload": "Payloadin muoto ja JSON-polku",
          "mode": "Lukijan tila",
          "policy": "Todennus ja normalisointi",
          "noReaders": "MQTT-tagilukijoita ei ole määritetty. Lisää sellainen kohdassa Tagilukijat luodaksesi räätälöidyn esimerkin.",
          "safety": "Tuntemattomat tunnisteet eivät tee oletuksena mitään. Retained-luvut hylätään, toistuvat tapahtumatunnukset ja jäähtymisajat estävät kaksoiskappaleet, ja kaikki hälytystoiminnot käyttävät silti tavallista valtuutusputkea."
        },
        "examples": {
          "subscribeStatus": "Tilaa laaja tila",
          "subscribeResults": "Tilaa komentojen tulokset",
          "publishCommand": "Julkaise valittu komento",
          "publishSensorEvent": "Julkaise yleinen anturitapahtuma",
          "publishBindingActive": "Julkaise auki- tai aktiivisen sidonnan tila",
          "publishBindingInactive": "Julkaise kiinni- tai ei-aktiivisen sidonnan tila",
          "publishTagScan": "Julkaise tagilukijan luku"
        },
        "rejections": {
          "reason": "Syy",
          "meaning": "Merkitys",
          "action": "Mitä tarkistaa",
          "effect": "Vaikutus hälytykseen",
          "invalidPayload": "JSONin tai payloadin jäsennys epäonnistui.",
          "notMapped": "Havaittu tila ei vastannut mitään määritettyä payload-luetteloa.",
          "idMismatch": "Jaetun topicin JSON-viesti kuuluu toiselle anturitunnukselle.",
          "retained": "Broker merkitsi viestin retainediksi ja turvakäytäntö hylkäsi sen.",
          "internal": "Normalisoitu anturiputki ei ollut saatavilla tai käsittely epäonnistui.",
          "noSubscription": "Ei tilausta",
          "noSubscriptionMeaning": "RUBISE ei koskaan vastaanottanut viestiä, koska silta, yleinen sidonta, anturi, sidonta tai topic ei ole aktiivinen.",
          "checkJson": "Validoi JSON ja määritetyt pistepolut.",
          "checkLists": "Vertaa kirjoitusasua ja kirjainkokoa tarkasti hyväksyttyihin arvoihin.",
          "checkId": "Tarkista json_sensor_id_path ja match_sensor_id.",
          "publishWithoutRetain": "Julkaise ilman retain-lippua.",
          "checkLogs": "Tarkista turvalliset Home Assistant -lokit ja sillan saatavuus.",
          "reload": "Ota kaikki portit käyttöön, käytä täsmällistä ei-varattua topicia ja lataa silta uudelleen.",
          "noTrigger": "Hylätty; ei hälytyksen laukaisua.",
          "intentionalIgnore": "Ohitettu tämän sidonnan osalta.",
          "notReceived": "Mikään tapahtuma ei saavuta anturiputkea."
        },
        "troubleshooting": {
          "title": "Vianmääritys ja turvallisuus",
          "unavailable": "MQTT ei saatavilla tarkoittaa, ettei Home Assistant ole yhteydessä brokeriin tai MQTT-integraatiota ei ole ladattu.",
          "noResult": "Jos komennot eivät tuota tulosta, tilaa ensin, varmista täsmälliset nykyiset topicit, ota komentojen tulokset käyttöön ja varmista, että lähde on sallittu.",
          "invalidPayload": "Käytä tuotantoon oikeaa JSONia. PowerShell-käyttäjien kannattaa käyttää ConvertTo-Jsonia lainausmerkkien poistumisen välttämiseksi.",
          "retained": "Poista retained-komento-, anturi- tai lukuviestit brokerista ennen asiakkaiden uudelleenyhdistämistä.",
          "reload": "Lataa MQTT-silta uudelleen topicien, sidontojen, lukijoiden tai Etsinnän asetusten muuttamisen jälkeen, kun tilaukset eivät päivity.",
          "privacy": "RUBISE ei sisällytä PIN-arvoja, raakoja tunnisteita tai brokerin salasanoja julkaistuihin tuloksiin tai tavalliseen diagnostiikkaan."
        }
      },
      "errors": {
        "actionFailed": "MQTT-toiminto epäonnistui."
      },
      "modern": {
        "attention": "Vaatii huomiota",
        "bridgeHealth": "Sillan kunto",
        "editReader": "Muokkaa lukijaa",
        "section": "MQTT-hallinnan osio",
        "subscriptions": "Tilaukset",
        "inbound": "Saapuvat ominaisuudet",
        "security": "Tietoturvatilanne",
        "outbound": "Lähtevä julkaisu",
        "summary": "MQTT:n toimintayhteenveto",
        "collapseReader": "Tiivistä lukijan asetukset",
        "outboundHelp": "RUBISEn julkaisemat tila- ja tapahtumakanavat.",
        "noAttention": "Mikään MQTT-asetusvaroitus ei vaadi huomiota.",
        "attentionHelp": "Asetukset tai suoritusaikaiset tilat, jotka kannattaa tarkistaa.",
        "securityHelp": "Suuren vaikutuksen suojaukset ja valinnainen etsinnän käyttäytyminen.",
        "schemaHelp": "Nykyinen RUBISEn MQTT-skeema ja määritetty topic-rekisteri.",
        "bridgeHealthHelp": "Home Assistantin MQTT-saatavuus ja RUBISEn nykyinen yhteysyhteenveto.",
        "advancedDescription": "Tarkastele aktiivista skeemaa, topic-rekisteriä ja turvallisia payload-esimerkkejä.",
        "tagReadersDescription": "Hallitse luotettuja MQTT-tunnistelukijoita paljastamatta tunnisteiden arvoja.",
        "sensorsDescription": "Vastaanota normalisoituja anturitapahtumia ja hallitse anturikohtaisia MQTT-tilasidontoja.",
        "inboundHelp": "RUBISEn hyväksymät komennot, anturitapahtumat, sidonnat ja tunnistelukijat.",
        "discoveryDescription": "Julkaise valinnaiset Home Assistant MQTT Discovery -entiteetit ja valitse kelvolliset hallitut anturilähteet.",
        "publishingDescription": "Valitse, mitkä RUBISEn tila- ja tapahtumavirrat julkaistaan ja miten retained-tilaa käsitellään.",
        "overviewDescription": "Tarkista sillan kunto, lähtevä julkaisu, saapuvat ohjaimet ja turvallisuusasetukset yhdellä silmäyksellä.",
        "commandsDescription": "Ohjaa hälytystä luotetun MQTT-komento-topicin kautta käyttäen olemassa olevaa valtuutusputkea."
      },
      "sensorsTab": {
        "add": "Lisää MQTT-anturi",
        "turnOn": "Ota käyttöön",
        "listTitle": "MQTT-anturit",
        "online": "Online",
        "offline": "Offline",
        "silent": "Hiljaa",
        "tamper": "Peukalointi",
        "healthSensors": "MQTT-anturit",
        "listen": "Kuuntele",
        "lowBatteryCount": "Paristo vähissä",
        "healthTitle": "Anturin kunto",
        "state": "Tila: {{value}}",
        "edit": "Muokkaa kohdassa Anturit",
        "battery": "Paristo {{value}} %",
        "batteryLow": "Paristo vähissä {{value}} %",
        "open": "Avaa MQTT-anturit",
        "lastMessage": "Viimeisin viesti: {{value}}",
        "importZigbee2mqtt": "Tuo Zigbee2MQTT:stä",
        "genericTitle": "Lisäasetus: jaettu anturitapahtuman topic",
        "empty": "MQTT-antureita ei ole vielä. Käytä Lisää MQTT-anturi.",
        "healthHelp": "MQTT-anturien online-tila, paristo ja hiljaisuus.",
        "inputOff": "MQTT-anturisyöte on pois päältä, joten MQTT-anturit ohitetaan.",
        "summary": "Antureita: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Vaatii huomiota: {{attention}}",
        "description": "MQTT:n kautta ilmoittavat anturit kuntoineen. Lisää anturit tässä tai kohdassa Anturit."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Viritä poissa",
          "arm_home": "Viritä kotona",
          "arm_night": "Viritä yö",
          "arm_vacation": "Viritä loma",
          "arm_custom_bypass": "Viritä mukautettu ohitus",
          "disarm": "Poista viritys"
        },
        "compatible": "Yhteensopiva",
        "title": "Komennon muoto",
        "strict": "Tiukka (RUBISE)",
        "shellExample": "Komentorivitesti",
        "haExample": "Home Assistantin MQTT-hälytyspaneeli",
        "stateNames": "Tilojen nimet tilan topicissa",
        "help": "Valitse, mitä komento-topic hyväksyy.",
        "payloadNames": "Komentojen nimet (jätä tyhjäksi tavallisia nimiä varten)",
        "disarmNeedsCode": "Yhteensopivassa tilassa virityksen poisto vaatii aina koodin.",
        "stateNamesHelp": "Jätä tyhjäksi julkaistaksesi Home Assistantin tilojen nimet (armed_away, disarmed…). Aseta nimi vain, jos näppäimistösi odottaa toista.",
        "strictHelp": "Jokaisen viritys- tai virityksen poistokomennon on sisällettävä pyyntötunnus ja vanhenemisaika. Toistetut tai myöhästyneet viestit hylätään. Käytä tätä omille automaatioillesi ja RUBISE-laitteille.",
        "compatibleHelp": "Hyväksyy sen, mitä tavalliset MQTT-hälytysnäppäimistöt lähettävät: pelkkä ARM_AWAY tai DISARM tai JSON komennolla ja koodilla. Käytä tätä Home Assistantin MQTT-hälytyspaneelille, Alarmo-tyylisille näppäimistöille ja seinätableteille.",
        "compatibleRisk": "Kuka tahansa, joka voi julkaista tähän topiciin, voi yrittää komentoja. Virityksen poisto vaatii tässä tilassa aina koodin, ja väärät koodit lasketaan PIN-lukitukseen. Suojaa brokerisi käyttäjätunnuksella ja salasanalla."
      },
      "getStarted": {
        "fix": {
          "zones": "Avaa Vyöhykkeet",
          "haMqtt": "Määritä MQTT",
          "broker": "Avaa MQTT-asetukset"
        },
        "status": {
          "broker": "Broker yhteys katkaistu",
          "haMqtt": "Home Assistantin MQTT-integraatiota ei ole määritetty"
        },
        "steps": {
          "input": "MQTT-anturisyöte päällä",
          "haMqtt": "Home Assistantin MQTT-integraatio",
          "sensors": "MQTT-antureita lisätty: {{count}}",
          "sensors_one": "MQTT-anturi lisätty: {{count}}",
          "broker": "Yhdistetty MQTT-brokeriin",
          "zones": "Vyöhykkeessä olevia antureita: {{count}}/{{total}}",
          "zones_one": "Vyöhykkeessä olevia antureita: {{count}}/{{total}}"
        },
        "title": "Aloita MQTT-antureiden käyttö",
        "help": {
          "input": "Ottaa käyttöön MQTT-sillan ja anturikohtaiset sidonnat.",
          "sensors": "Ohjattu asennus kuuntelee, kun laukaiset jokaisen anturin.",
          "haMqtt": "Lisää MQTT-integraatio kohdassa Asetukset → Laitteet ja palvelut.",
          "broker": "Varmista, että broker on käynnissä ja että MQTT-integraatio voi kirjautua sisään.",
          "zones": "Anturi ilman vyöhykettä lasketaan jokaisessa viritystilassa."
        },
        "description": "Muutama vaihe siitä, ettei MQTT:tä ole, antureihin, jotka suojaavat kotiasi."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge, sisäinen",
      "externalRfBridge": "RF Bridge, ulkoinen",
      "mqtt": "MQTT",
      "haEntity": "HA-entiteetti",
      "custom": "Mukautettu",
      "unknown": "Tuntematon",
      "unmanaged": "Hallitsematon",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Viritys poistettu",
        "arming": "Viritetään",
        "arming_home": "Viritetään kotona",
        "arming_away": "Viritetään poissa",
        "armed_home": "Viritetty kotona",
        "armed_away": "Viritetty poissa",
        "armed_night": "Viritetty yöksi",
        "armed_vacation": "Viritetty lomalle",
        "armed_custom_bypass": "Viritetty mukautetulla ohituksella",
        "pending": "Sisääntuloviive",
        "triggered": "Lauennut",
        "unavailable": "Ei saatavilla",
        "unknown": "Tuntematon",
        "lockedOut": "Lukittu"
      },
      "actions": {
        "armHome": "Viritä kotona",
        "armAway": "Viritä poissa",
        "armNight": "Viritä yöksi",
        "armVacation": "Viritä lomalle",
        "armCustomBypass": "Viritä mukautettu",
        "disarm": "Poista viritys",
        "clear": "Tyhjennä",
        "enter": "Enter",
        "backspace": "Askelpalautin",
        "history": "Historia",
        "guidedTest": "Suorita ohjattu hälytystesti"
      },
      "timers": {
        "exit_delay": "Poistumisviive",
        "entry_delay": "Sisääntuloviive",
        "trigger_timeout": "Laukeamisen aikakatkaisu",
        "lockout": "PIN-lukitus"
      },
      "messages": {
        "ready": "Valmis",
        "readyToArm": "Valmis viritettäväksi",
        "sensorsActive": "{{count}} anturia aktiivisena",
        "sensorsActive_one": "{{count}} anturi aktiivisena",
        "noModesEnabled": "Yhtään viritystilaa ei ole käytössä. Määritä tilat RUBISE Home Alarmissa.",
        "enterPin": "Anna PIN",
        "pinRequired": "PIN vaaditaan",
        "wrongPin": "Väärä PIN",
        "pinLocked": "PIN lukittu",
        "commandAccepted": "Komento hyväksytty",
        "commandUnavailable": "Komento ei ole käytettävissä",
        "commandNotAllowed": "Komento ei ole sallittu",
        "missingCode": "PIN vaaditaan",
        "invalidPayload": "Virheellinen komennon payload",
        "triggeredBy": "Laukaisija: {{sensor}}",
        "recentActivity": "Viimeaikainen toiminta",
        "activeSensors": "Aktiiviset anturit",
        "lastAction": "Viimeisin toiminto",
        "sourceHealth": "Lähteen tila",
        "configError": "Määritä tälle kortille alarm_control_panel-entiteetti.",
        "eventsUnavailable": "Tosiaikaiset päivitykset eivät ole käytettävissä; kyselyyn perustuva varajärjestely voi olla tarpeen.",
        "safetyGestureEnabled": "Turvaele käytössä"
      },
      "editor": {
        "layout": "Asettelu",
        "autoProfile": "Automaattinen profiili",
        "updateMode": "Päivitystila",
        "pinEntryMode": "PIN-syötön tila",
        "showRecentSensors": "Näytä viimeaikaiset anturit",
        "showActiveSensors": "Näytä aktiiviset anturit",
        "showZones": "Näytä vyöhykkeet",
        "showSourceHealth": "Näytä lähteiden tila",
        "sosEnabled": "Turvaele",
        "sosGesture": "Ele",
        "sosHoldSeconds": "Pitoaika sekunteina",
        "activityTimeFormat": {
          "label": "Toiminnan aika",
          "elapsed": "Kuinka kauan sitten",
          "clock": "Kellonaika",
          "both": "Molemmat"
        },
        "moreViewMode": {
          "label": "Lisätietonäkymä",
          "takeover": "Korttinäyttö",
          "dialog": "Ponnahdusikkuna"
        },
        "iconUrl": {
          "label": "Mukautetun kuvakkeen URL",
          "description": "Valinnainen kuvan URL. Jos se ei ole saatavilla, käytetään RUBISE-tunnusta."
        },
        "hiddenAction": {
          "title": "Piilotettu toiminto",
          "enabled": "Ota piilotettu toiminto käyttöön",
          "description": "Valinnainen piilotettu ele hätä- ja SOS-toiminnoille ilman näkyvää SOS-painiketta.",
          "gesture": "Ele",
          "gestures": {
            "disabled": "Pois käytöstä",
            "cornerTopLeft": "Pidä vasenta yläkulmaa painettuna",
            "cornerTopRight": "Pidä oikeaa yläkulmaa painettuna",
            "cornerBottomLeft": "Pidä vasenta alakulmaa painettuna",
            "cornerBottomRight": "Pidä oikeaa alakulmaa painettuna",
            "holdDisarm": "Pidä Poista viritys -painiketta painettuna",
            "holdPinButton": "Pidä näppäimistön painiketta painettuna"
          },
          "holdSeconds": "Painalluksen kesto",
          "pinButton": "Näppäimistön painike",
          "confirm": "Vaadi vahvistus",
          "disarmWarning": "Jos Poista viritys avaa PIN-vahvistuksen, määritä varmuudeksi myös näppäimistön painikkeen ele."
        },
        "language": {
          "label": "Kieli",
          "auto": "Automaattinen",
          "description": "Automaattinen seuraa RUBISE-paneelin kieltä, jos se on saatavilla, sitten Home Assistantin kieltä; varakielenä on englanti."
        }
      },
      "pin": {
        "code": "Koodi",
        "enterCode": "Anna koodi",
        "enterCodeForAction": "Anna koodi toimintoa varten: {{action}}"
      },
      "status": {
        "ready": "Valmis",
        "readyToArm": "Valmis viritettäväksi",
        "protected": "Suojattu",
        "stateUnavailable": "Tila ei saatavilla",
        "alarmTriggered": "Hälytys lauennut",
        "triggeredBy": "Laukaisija: {{sensor}}",
        "entryDelay": "Sisääntuloviive · {{time}}",
        "exitDelay": "Poistumisviive · {{time}}",
        "lockedOutRemaining": "Lukittu · {{time}}",
        "activeSensors": "{{count}} aktiivista anturia",
        "activeSensors_one": "{{count}} aktiivinen anturi",
        "lastSensor": "Viimeisin anturi: {{sensor}}",
        "lastActivity": "Viimeisin toiminta: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktiiviset anturit",
        "recentActivity": "Viimeaikainen toiminta"
      },
      "sensors": {
        "more": "+ {{count}} lisää",
        "more_one": "+ {{count}} lisää",
        "noneActive": "Ei aktiivisia antureita",
        "noRecentActivity": "Ei viimeaikaista toimintaa"
      },
      "more": {
        "showAll": "Näytä kaikki",
        "back": "Takaisin",
        "close": "Sulje",
        "recentActivityTitle": "Viimeaikainen toiminta",
        "activeSensorsTitle": "Aktiiviset anturit",
        "count": "{{count}} kohdetta",
        "count_one": "{{count}} kohde"
      },
      "hiddenAction": {
        "ready": "Toiminto valmis",
        "confirm": "Vahvista",
        "cancel": "Peruuta",
        "sent": "Toiminto lähetetty",
        "failed": "Toiminto epäonnistui",
        "prompt": "Vahvista tämä toiminto tai peruuta."
      },
      "sensorStates": {
        "open": "Auki",
        "closed": "Kiinni",
        "detected": "Havaittu",
        "clear": "Ei havaintoa",
        "active": "Aktiivinen",
        "inactive": "Ei aktiivinen",
        "wet": "Märkä",
        "dry": "Kuiva",
        "on": "Päällä",
        "off": "Pois",
        "cleared": "Palautunut",
        "alarm": "Hälytys",
        "triggered": "Lauennut",
        "motion": "Liike",
        "no_motion": "Ei liikettä",
        "normal": "Normaali",
        "idle": "Lepotila",
        "activity": "Toiminta"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Mukautettu anturi"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Hyväksytty",
        "armingHome": "Viritetään kotona",
        "armingAway": "Viritetään poissa",
        "armingNight": "Viritetään yöksi",
        "armingVacation": "Viritetään lomalle",
        "armingCustom": "Viritetään mukautettuna",
        "disarmed": "Viritys poistettu",
        "sending": "Lähetetään...",
        "confirming": "Vahvistetaan...",
        "triggering": "Laukaistaan...",
        "codeRequired": "Koodi vaaditaan",
        "invalidCode": "Virheellinen koodi",
        "lockedOut": "Lukittu – {{time}}",
        "commandNotAllowed": "Komento ei ole sallittu",
        "cannotArmOpenSensors": "Ei voi virittää – anturit auki",
        "alarmUnavailable": "Hälytys ei saatavilla",
        "commandRejected": "Komento hylätty",
        "sosAcknowledged": "SOS kuitattu",
        "sosCleared": "SOS suljettu"
      },
      "settings": {
        "title": "Yleiskatsauskortti",
        "description": "Määritä Yleiskatsaus-välilehdellä näkyvä tiivis hälytyskortti.",
        "theme": {
          "label": "Kortin teema",
          "description": "Valitse Yleiskatsaus-hälytyskortin värityyli.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Sininen",
            "noir": "Noir",
            "red": "Punainen",
            "gold": "Kulta",
            "green": "Vihreä",
            "pink": "Vaaleanpunainen",
            "auto": "Automaattinen"
          }
        },
        "matchThemeElements": {
          "label": "Sovita kortin säätimet teemaan",
          "description": "Käytä valittua teemaväriä toimintopainikkeissa, näppäimistön korostuksissa, toimintapaneeleissa, reunuksissa ja hehkussa. Kriittiset hälytystilat käyttävät edelleen varoitusvärejä."
        },
        "themeGlow": {
          "label": "Teeman hehku",
          "description": "Lisää kortille pehmeä hehku ja kevyt teemavärin sävy. Poista käytöstä, jos haluat tavallisen kortin.",
          "options": {
            "off": "Pois",
            "soft": "Pehmeä",
            "full": "Täysi"
          }
        },
        "showHeaderIcon": {
          "label": "Näytä otsikon kuvake",
          "description": "Näytä RUBISE-tunnus tai oma kuvasi kortin otsikon vieressä."
        },
        "activeSensorLimit": {
          "label": "Näytettävät aktiiviset anturit",
          "description": "Aseta arvoon 0 piilottaaksesi aktiiviset anturit. Käytä suurempia arvoja monitori- tai seinäpaneeliasetteluissa."
        },
        "recentActivityLimit": {
          "label": "Näytettävä viimeaikainen toiminta",
          "description": "Aseta arvoon 0 piilottaaksesi viimeaikaisen toiminnan."
        },
        "keypadMode": {
          "label": "Näppäimistön toiminta",
          "description": "Näytä aina -asetus on hyödyllinen seinäpaneeleissa.",
          "options": {
            "auto": "Näytä tarvittaessa",
            "always": "Näytä näppäimistö aina",
            "hidden": "Piilota näppäimistö"
          }
        },
        "pinPromptArm": {
          "label": "PIN-kysely viritettäessä",
          "description": "Määrittää, milloin kortti kysyy PIN-koodia ennen virittämistä. Taustajärjestelmän PIN-tarkistukset ovat silti voimassa."
        },
        "pinPromptDisarm": {
          "label": "PIN-kysely virityksen poistossa",
          "description": "Määrittää, milloin kortti kysyy PIN-koodia ennen virityksen poistoa. Taustajärjestelmän PIN-tarkistukset ovat silti voimassa."
        },
        "pinPrompt": {
          "options": {
            "system": "Käytä hälytyksen asetuksia",
            "always": "Kysy aina ensin",
            "onReject": "Kysy vain tarvittaessa"
          }
        },
        "fastFeedback": {
          "label": "Nopea visuaalinen palaute",
          "description": "Päivitä kortti heti odottaessasi, että Home Assistant vahvistaa hälytyksen tilan."
        },
        "showSensorSource": {
          "label": "Näytä anturin lähde"
        },
        "showSensorDuration": {
          "label": "Näytä anturin kesto"
        },
        "layout": {
          "label": "Kortin asettelu",
          "description": "Valitse, kuinka paljon tietoa Yleiskatsaus-hälytyskortti näyttää.",
          "options": {
            "auto": "Automaattinen",
            "compact": "Tiivis",
            "standard": "Tavallinen",
            "monitor": "Monitori",
            "wallPanel": "Seinäpaneeli"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN-vahvistusnäyttö",
          "description": "Näytä keskittynyt PIN-vahvistusnäyttö, ennen kuin suojatut hälytyskomennot lähetetään."
        },
        "pinTakeoverTimeout": {
          "label": "PIN-vahvistuksen aikakatkaisu",
          "description": "Kuinka kauan vahvistusnäyttö pysyy auki, ennen kuin se peruuntuu automaattisesti."
        },
        "keypadButtonSize": {
          "label": "Näppäimistön painikkeiden koko",
          "description": "Valitse Yleiskatsaus-hälytyskortin näppäimistön painikkeiden koko."
        },
        "keypadDensity": {
          "label": "Näppäimistön välistys",
          "description": "Valitse, kuinka tiiviisti näppäimistön painikkeet sijoitetaan."
        },
        "unavailableGrace": {
          "label": "Saatavuuden siedettävä katko",
          "description": "Pidä kortin viimeisin tunnettu tila näkyvissä näin monta sekuntia, kun Home Assistant yhdistyy uudelleen. Aseta arvoon 0 näyttääksesi ei saatavilla heti."
        },
        "sos": {
          "title": "SOS / Pakko -näyttö",
          "description": "Määritä, miten älyhälytyskortti näyttää aktiiviset hätätapahtumat. Hiljainen pakkohälytys pysyy piilossa, ellei sitä nimenomaisesti oteta käyttöön.",
          "showSosIncidents": {
            "label": "Näytä SOS-tapahtumat",
            "description": "Näytä kortilla näkyvät SOS- tai äänekkään paniikin tapahtumat."
          },
          "showDuressIncidents": {
            "label": "Näytä pakkohälytystapahtumat",
            "description": "Näytä hiljaiset pakkohälytystapahtumat tällä kortilla. Jätä pois käytöstä yhteiskäyttöisillä tai julkisilla kojelaudoilla."
          },
          "showButton": {
            "label": "Näytä näkyvä SOS-painike",
            "description": "Lisää pitämällä vahvistettavan SOS-painikkeen. Se on oletuksena pois käytöstä vahingossa tehtyjen paniikkitoimintojen välttämiseksi."
          },
          "holdSeconds": {
            "label": "SOS-painikkeen painallusaika",
            "description": "Kuinka kauan näkyvää SOS-painiketta on pidettävä painettuna, ennen kuin vahvistus tulee näkyviin."
          },
          "showAcknowledge": {
            "label": "Näytä kuittaustoiminto",
            "description": "Salli kortin kuitata aktiivisia tapahtumia, kun taustajärjestelmän käytäntö sen sallii."
          },
          "showClear": {
            "label": "Näytä sulkemistoiminto",
            "description": "Salli kortin sulkea aktiivisia tapahtumia, kun taustajärjestelmän käytäntö sen sallii."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN-vahvistusnäyttö",
        "pinTakeoverTimeout": "PIN-vahvistuksen aikakatkaisu",
        "keypadButtonSize": "Näppäimistön painikkeiden koko",
        "keypadDensity": "Näppäimistön välistys",
        "advancedKeypad": "Näppäimistön asetukset",
        "keypadMode": "Näppäimistön toiminta",
        "activeSensorLimit": "Näytettävät aktiiviset anturit",
        "recentActivityLimit": "Näytettävä viimeaikainen toiminta"
      },
      "keypad": {
        "size": {
          "auto": "Automaattinen",
          "small": "Pieni",
          "medium": "Keskikokoinen",
          "large": "Suuri",
          "xl": "Erittäin suuri",
          "custom": "Mukautettu"
        },
        "density": {
          "compact": "Tiivis",
          "balanced": "Tasapainoinen",
          "comfortable": "Väljä"
        }
      },
      "takeover": {
        "title": "Vahvista komento",
        "prompt": "Anna kelvollinen PIN vahvistaaksesi toiminnon: {{action}}.",
        "cancel": "Peruuta",
        "ok": "OK",
        "timeout": "Peruuntuu {{seconds}} s kuluttua",
        "accepted": "Komento hyväksytty",
        "cancelled": "PIN-syöttö peruttu",
        "expired": "PIN-syöttö aikakatkaistiin",
        "invalidPin": "Virheellinen PIN",
        "lockedOut": "Lukittu",
        "commandRejected": "Komento hylätty"
      },
      "layouts": {
        "monitorLabel": "Anturimonitori",
        "recentCount": "{{count}} viimeaikaista",
        "recentCount_one": "{{count}} viimeaikainen"
      },
      "pin": {
        "sosControlGeneric": "Toiminto käytettävissä – anna ohjaus-PIN",
        "sosControlAcknowledge": "SOS aktiivinen – kuittaa antamalla SOS-ohjaus-PIN",
        "sosControlClear": "SOS aktiivinen – sulje antamalla SOS-ohjaus-PIN",
        "sosControlAcknowledgeThenClear": "SOS aktiivinen – kuittaa antamalla SOS-ohjaus-PIN. Anna uudelleen sulkeaksesi."
      },
      "unavailable": {
        "stateUnavailable": "Tila ei saatavilla",
        "reconnecting": "Yhdistetään uudelleen...",
        "lastKnown": "Viimeisin tunnettu",
        "reconnectingLastKnown": "Yhdistetään uudelleen... näytetään viimeisin tunnettu tila.",
        "commandNotSent": "Komentoa ei voitu lähettää. Home Assistant yhdistyy uudelleen."
      },
      "sos": {
        "title": "SOS-tapahtuma aktiivinen",
        "duressTitle": "Hätätapahtuma aktiivinen",
        "active": "Aktiivinen",
        "acknowledged": "Kuitattu",
        "activeFor": "aktiivinen {{time}}",
        "source": "Lähde: {{source}}",
        "acknowledge": "Kuittaa",
        "acknowledgeWithPin": "Kuittaa PIN-koodilla",
        "clear": "Sulje",
        "clearWithPin": "Sulje PIN-koodilla",
        "acknowledgeCommand": "Kuittaa SOS-tapahtuma",
        "clearCommand": "Sulje SOS-tapahtuma",
        "noActiveIncident": "Ei aktiivista SOS-tapahtumaa",
        "button": "SOS",
        "buttonAria": "Pidä painettuna käynnistääksesi SOS-hätätilanteen",
        "buttonHold": "Pidä {{seconds}} s",
        "behaviors": {
          "silent_duress": "Hiljainen pakkohälytys",
          "silent_disarm": "Hiljainen pakkohälytys",
          "loud_panic": "Äänekäs paniikki",
          "incident_only": "Vain tapahtuma",
          "trigger_alarm": "Laukaise hälytys",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Yhä auki",
        "consequenceBypass": "Jos ne ovat yhä auki, kun hälytys viritetään, ne ohitetaan, kunnes ne sulkeutuvat.",
        "consequenceViolation": "Jos ne ovat yhä auki, kun hälytys viritetään, ne laukaisevat hälytyksen.",
        "armAnyway": "Viritä silti",
        "cancel": "Peruuta",
        "cancelled": "Virittäminen peruttu.",
        "armingWithOpen": "Viritetään. Yhä auki: {{sensors}}",
        "bypassed": "Ohitettu, kunnes suljettu: {{sensors}}",
        "verificationFailed": "Ovien ja ikkunoiden tilaa ei voitu tarkistaa.",
        "unavailableSensor": "{{name}} (ei saatavilla)"
      }
    },
    "alarmCard": {
      "title": "Hälytyskortti",
      "description": "Rekisteröi RUBISE-kortin resurssi, kopioi kojelautapohjat ja hallitse varaoletuksia vähän määritetyille korteille.",
      "sections": {
        "appearance": {
          "title": "Kortin varaulkoasu",
          "description": "Määritä, miltä RUBISE-mukautettu hälytyskortti näyttää kojelaudoilla."
        },
        "content": {
          "title": "Kojelaudan varasisältö",
          "description": "Valitse, kuinka paljon anturitietoja kortilla näytetään."
        },
        "keypad": {
          "title": "Varanäppäimistö ja PIN",
          "description": "Määritä, miten kortti pyytää ja näyttää PIN-syötön."
        },
        "setup": {
          "title": "Älykortin asennus",
          "description": "Rekisteröi mukautetun kortin resurssi ja tarkista manuaalisen asennuksen ohjeet."
        },
        "manual": {
          "title": "Manuaalinen asennus",
          "description": "Kopioi resurssin URL tai kortin YAML, jos haluat asentaa kortin itse."
        }
      },
      "setupGuidance": {
        "title": "Asennusohje",
        "description": "Rekisteröi resurssi, käynnistä tai lataa Home Assistant uudelleen ja lisää ja määritä sitten jokainen RUBISE-kortti kojelaudan korttieditorissa.",
        "perCard": "Jokaisella kojelautakortilla voi olla oma asettelunsa, kokonsa, teemansa, näppäimistön toimintansa ja anturinäyttönsä.",
        "globalFallback": "Yleiset asetukset ovat vain varaoletuksia. Korttikohtaiset asetukset ovat ensisijaisia."
      },
      "templates": {
        "title": "Korttipohjat",
        "description": "Kopioi YAML-aloitusmääritys eri kojelautatyypeille.",
        "standard": "Tavallinen kojelautakortti",
        "mobile": "Mobiilin tiivis kortti",
        "wall": "Tabletin / seinäpaneelin kortti",
        "monitor": "Anturimonitorikortti",
        "compatibility": "Yhteensopivuuskortti",
        "copy": "Kopioi YAML",
        "copied": "Kopioitu"
      },
      "everyday": {
        "description": "Oletukset jokaiselle RUBISE-kortille. Kortti voi ohittaa ne kojelautaeditorissaan."
      },
      "globalFallback": {
        "title": "Yleiset varaoletukset",
        "description": "Käytetään vain, kun yksittäinen RUBISE-kortti ei määritä omia asetuksiaan. Määritä jokainen kortti kojelautaeditorissa laitekohtaisia asetteluja varten.",
        "advanced": "Laajennetut varaoletukset"
      },
      "smartSetup": {
        "title": "Älykäs RUBISE Home Alarm -kortti",
        "description": "Rekisteröi RUBISE-mukautetun kortin resurssi ja käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät kortin kojelautaan.",
        "resource": {
          "title": "Kortin resurssi",
          "register": "Rekisteröi älykortin resurssi",
          "check": "Tarkista resurssi",
          "installed": "Asennettu",
          "missing": "Puuttuu",
          "reloadRequired": "Rekisteröity",
          "manualRequired": "Manuaalinen asennus vaaditaan",
          "unknown": "Tuntematon",
          "registered": "Rekisteröity",
          "refreshNotice": "Resurssi rekisteröity. Käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät RUBISE-kortin kojelautaeditorissa.",
          "reloadNotice": "Käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät RUBISE-kortin kojelautaeditorissa.",
          "refreshHelp": "Jos kortti ei näy korttivalitsimessa, käynnistä tai lataa Home Assistant uudelleen ja avaa kojelautaeditori sitten uudelleen.",
          "refreshButton": "Lataa Home Assistant uudelleen",
          "refreshConfirm": "Ladataanko Home Assistant uudelleen nyt? Tallentamattomat kojelautamuutokset voivat kadota."
        },
        "suggestions": {
          "title": "Asennusehdotukset",
          "expert": {
            "title": "Asiantuntija",
            "description": "Rekisteröi kortin resurssi ja lisää kortti sitten manuaalisesti mihin tahansa kojelautaan."
          },
          "recommended": {
            "title": "Suositus",
            "description": "Käytä RUBISE-älykorttia pääasiallisena hälytyskorttinasi. Lisää se manuaalisesti Yleiskatsaus-näkymään resurssin rekisteröinnin jälkeen. Voit halutessasi poistaa tai piilottaa Home Assistantin oletushälytyskortin itse, jos haluat vain yhden näkyvän kortin."
          },
          "compatibility": {
            "title": "Yhteensopivuus",
            "description": "Käytä molempia kortteja. Pidä Home Assistantin oletushälytyskortti näkyvissä ja lisää RUBISE-älykortti sen viereen."
          }
        },
        "manual": {
          "title": "Manuaalinen kortin asennus",
          "subtitle": "Resurssin URL ja esimerkki-YAML edistynyttä tai manuaalista asennusta varten.",
          "resourceUrl": "Resurssin URL",
          "resourceType": "Resurssin tyyppi",
          "module": "JavaScript-moduuli",
          "cardYaml": "Kortin YAML",
          "copyResource": "Kopioi resurssin URL",
          "copyYaml": "Kopioi kortin YAML",
          "copied": "Kopioitu"
        }
      },
      "header": {
        "title": "Hälytyskortti",
        "description": "Rekisteröi RUBISE-kortin resurssi, käynnistä tai lataa Home Assistant uudelleen ja lisää ja määritä sitten jokainen RUBISE-kortti kojelaudan korttieditorissa.",
        "guidance": "Jokaisella kojelautakortilla voi olla oma asettelunsa, kokonsa, teemansa, näppäimistön toimintansa ja anturinäyttönsä. Korttikohtaiset asetukset ovat ensisijaisia."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Varoitus",
      "critical": "Kriittinen",
      "emergency": "Hätä"
    },
    "sos": {
      "title": "SOS / Pakko",
      "description": "Määritä hiljainen pakkohälytys, paniikkitoiminnot, vain hätätilanteisiin tarkoitetut lähteet, tapahtumailmoitukset ja ulkoiset SOS-automaatiotapahtumat.",
      "status": {
        "disabled": "Pois käytöstä",
        "ready": "Valmis",
        "active": "Aktiivinen tapahtuma",
        "acknowledged": "Kuitattu"
      },
      "profiles": {
        "duress": "Pakko",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Hiljainen pakkohälytys",
        "loudPanic": "Äänekäs paniikki",
        "incidentOnly": "Vain tapahtuma",
        "triggerAlarm": "Laukaise hälytys",
        "silentDuressDescription": "Pitää tavalliset hälytyspinnat rauhallisina luodessaan piilotetun hätätapahtuman ja ilmoittaessaan luotetuille kohteille.",
        "loudPanicDescription": "Luo näkyvän hätätapahtuman ja lähettää hätäilmoituksia. Voidaan yhdistää sireeneihin tai hätätoimintoihin.",
        "incidentOnlyDescription": "Luo SOS/Pakko-tapahtuman ja ilmoittaa siitä muuttamatta hälytyksen tilaa.",
        "triggerAlarmDescription": "Luo SOS/Pakko-tapahtuman ja laukaisee hälytyksen normaalin hälytysputken kautta.",
        "silent_duress": {
          "label": "Hiljainen pakkohälytys",
          "description": "Pitää tavalliset hälytyspinnat rauhallisina luodessaan piilotetun hätätapahtuman ja ilmoittaessaan luotetuille kohteille."
        },
        "loud_panic": {
          "label": "Äänekäs paniikki",
          "description": "Luo näkyvän hätätapahtuman ja lähettää hätäilmoituksia. Voidaan yhdistää sireeneihin tai hätätoimintoihin."
        },
        "incident_only": {
          "label": "Vain tapahtuma",
          "description": "Luo SOS/Pakko-tapahtuman ja ilmoittaa siitä muuttamatta hälytyksen tilaa."
        },
        "trigger_alarm": {
          "label": "Laukaise hälytys",
          "description": "Luo SOS/Pakko-tapahtuman ja laukaisee hälytyksen normaalin hälytysputken kautta."
        }
      },
      "behavior": {
        "title": "Toiminta",
        "guideTitle": "Toimintaopas"
      },
      "fields": {
        "clearAtPanelHelp": "Pakko- tai SOS-PIN käynnistää tapahtuman, ja fyysisellä paneelilla annettu tavallinen PIN päättää sen tämän asetuksen arvosta riippumatta.",
        "enabled": "Ota SOS / Pakko käyttöön",
        "enabledHelp": "Sallii hätä-PIN-koodien, määritettyjen lähteiden, korttieleiden ja laitteistopaneelien luoda SOS / Pakko -tapahtumia.",
        "defaultDuressBehavior": "Pakon oletustoiminta",
        "defaultDuressBehaviorHelp": "Hiljainen pakkohälytys pitää tavalliset hälytyspinnat rauhallisina ja ilmoittaa luotetuille kohteille.",
        "defaultSosBehavior": "SOS:n oletustoiminta",
        "defaultSosBehaviorHelp": "Äänekäs paniikki on tarkoitettu nimenomaisille hätäsignaaleille, ja se voidaan määrittää laukaisemaan hälytys.",
        "blockAudibleDuringDuress": "Pidä automaatiot hiljaisina pakkohälytyksen aikana",
        "blockAudibleDuringDuressHelp": "Kun pakkohälytys on aktiivinen, automaatiot ohittavat ääntä tuottavat vaiheet, kuten sireenit, kaiuttimet ja puhutut viestit. Valot, webhookit ja ilmoitukset toimivat silti. Jos poistat tämän käytöstä, automaatio voisi soittaa sireeniä ja paljastaa, että joku pyysi apua.",
        "unknownSoundTitle": "RUBISE ei pysty päättelemään, tuottavatko nämä vaiheet ääntä",
        "unknownSoundBody": "Nämä automaatiovaiheet jatkavat toimintaansa pakkohälytyksen aikana. Jos jokin ohjaa sireeniä tai kaiutinta, se voisi paljastaa, että joku pyysi apua. Tarkista jokainen ja poista kaikki ääntä tuottavat vaiheet.",
        "unknownSoundMore": "Ja {{count}} muuta.",
        "unknownSoundMore_one": "Ja {{count}} muu.",
        "includeDuressDetailsInEvents": "Sisällytä pakkohälytyksen tiedot tapahtumiin",
        "includeDuressDetailsInEventsHelp": "Oletuksena pois päältä, jotta Home Assistant -tapahtumat, MQTT ja ESPHome-solmut näyttävät pakkohälytystapahtuman tavallisena hiljaisena SOS:nä. Ota käyttöön vain yksityistä valvontaa varten: kaikki, mikä tilaa Home Assistant -tapahtumia tai MQTT:tä, voisi silloin nähdä, että pakkohälytystä käytettiin. ”SOS suljettu” -reaktiot eivät koskaan suoriteta pakkohälytystapahtumalle, vaikka tämä olisi käytössä."
      },
      "incident": {
        "title": "Nykyisen tapahtuman tila",
        "none": "Ei aktiivista SOS-tapahtumaa.",
        "activeTitle": "Hätätapahtuma aktiivinen",
        "acknowledgedTitle": "Hätätapahtuma kuitattu",
        "started": "Alkoi {{time}}",
        "source": "Lähde: {{source}}",
        "clearHelp": "Sulkeminen lopettaa toistuvat ilmoitukset ja kirjaa, kuka ratkaisi hätätilanteen.",
        "acknowledgedBy": "Kuittaaja {{actor}} klo {{time}}",
        "acknowledgeHelp": "Kuittaus kirjaa, että ylläpitäjä on nähnyt tapahtuman. Tapahtuma pysyy aktiivisena, kunnes se suljetaan.",
        "acknowledgeDialogHelp": "Kuittaa tämä tapahtuma antamalla ylläpitäjän PIN tai käytössä oleva SOS-tapahtuman ohjaus-PIN.",
        "acknowledgeAdminPinHelp": "Anna ylläpitäjän PIN tai kelvollinen SOS-tapahtuman ohjaus-PIN, jolla saa kuitata tapahtumia.",
        "clearAdminPinHelp": "Anna ylläpitäjän PIN tai kelvollinen SOS-tapahtuman ohjaus-PIN, jolla saa sulkea tapahtumia."
      },
      "pins": {
        "title": "PIN-asetukset",
        "duressTitle": "Pakko-PIN",
        "duressDescription": "Käytä tätä, kun joku pakotetaan poistamaan hälytyksen viritys. Järjestelmä voi näyttää poistavansa virityksen normaalisti, kun luotetuille yhteyshenkilöille ilmoitetaan hiljaa ja Pakko-tapahtuma kirjataan.",
        "sosTitle": "SOS-PIN",
        "sosDescription": "Käytä tätä nimenomaiseen paniikki- tai hätäaktivointiin. Se voi luoda äänekkään paniikin, laukaista hälytyksen tai luoda vain tapahtumana kirjattavan hätätilanteen valitun toiminnan mukaan.",
        "defaultWarning": "Oletushätä-PIN-koodit on helppo arvata. Vaihda Pakko-PIN, SOS-PIN ja SOS-tapahtuman ohjaus-PIN, ennen kuin luotat SOS / Pakko -tilaan, tai valitse ”Ymmärrän” salliaksesi oletus-PIN-koodit testausta varten.",
        "newDuressPin": "Uusi Pakko-PIN",
        "newSosPin": "Uusi SOS-PIN",
        "duressDefaultPin": "Pakon oletus-PIN: {{pin}}",
        "sosDefaultPin": "SOS:n oletus-PIN: {{pin}}",
        "defaultPinHelp": "Vaihda tämä PIN, ennen kuin luotat hätätilaan. Oletushätä-PIN-koodit on vaihdettava tai nimenomaisesti vahvistettava ennen käyttöönottoa.",
        "confirmDefaultPin": "Ymmärrän ja sallin oletushätä-PIN-koodit",
        "incidentControlSection": "Tapahtuman ohjaus",
        "incidentControlTitle": "SOS-tapahtuman ohjaus-PIN",
        "incidentControlDescription": "Valinnainen PIN, jolla aktiivinen SOS/Pakko-tapahtuma kuitataan tai suljetaan tavalliselta hälytysnäppäimistöltä. Tämä PIN ei laukaise SOS:ää. Se toimii vain, kun SOS/Pakko-tapahtuma on aktiivinen.",
        "incidentControlDefaultPin": "SOS-tapahtuman ohjaus-PIN:n oletus: {{pin}}",
        "incidentControlMode": "Kun tämä PIN annetaan",
        "incidentControlModeHelp": "Valitse, mitä tämä PIN tekee, kun SOS/Pakko-tapahtuma on aktiivinen.",
        "incidentControlModeHelpAcknowledgeThenClear": "Ensimmäinen kelvollinen syöttö kuittaa aktiivisen tapahtuman ja keskeyttää muistutukset. Toinen kelvollinen syöttö sulkee sen.",
        "incidentControlModes": {
          "disabled": "Ei tee mitään / pois käytöstä",
          "acknowledge": "Kuittaa tapahtuma",
          "clear": "Sulje tapahtuma",
          "acknowledgeThenClear": "Kuittaa ensin, sulje toisella syötöllä"
        },
        "newIncidentControlPin": "Uusi SOS-tapahtuman ohjaus-PIN",
        "adminPinDialogHelp": "Anna olemassa oleva ylläpitäjän PIN valtuuttaaksesi tämän hätä-PIN-muutoksen.",
        "defaultPinChanged": "Oletus-PIN on vaihdettu.",
        "offWarning": "SOS / Pakko on pois käytöstä, joten nämä PIN-koodit eivät vielä tee mitään."
      },
      "notifications": {
        "title": "Ilmoitukset ja eskalointi",
        "severity": "Vakavuus",
        "severityHelp": "Määrittää, miten nykyinen ilmoitusmoottori toimittaa SOS/Pakko-ilmoitukset, mukaan lukien laitekohtaiset ääni-, värinä- ja äänenvoimakkuuden ylikirjoitussäännöt.",
        "repeatUntil": "Toista ilmoitukset",
        "repeatUntilHelp": "Määrittää, milloin hätämuistutukset loppuvat.",
        "repeatInterval": "Toistoväli (sekuntia)",
        "repeatIntervalHelp": "Vähintään 30 sekuntia. Oletus on 300 sekuntia.",
        "groupsHelp": "Ilmoitusryhmät, jotka vastaanottavat SOS / Pakko -tapahtumat.",
        "devicesHelp": "Suorat ilmoituslaitteet, jotka vastaanottavat SOS / Pakko -tapahtumat.",
        "volumeOverrideTitle": "Äänenvoimakkuuden ylikirjoitus",
        "volumeOverrideHint": "Äänenvoimakkuuden ylikirjoitus määritetään laitekohtaisesti kohdassa Ilmoitukset > Laitteet.",
        "openDevices": "Avaa ilmoituslaitteet",
        "peopleLabel": "Ilmoitettavat henkilöt",
        "peopleHelp": "Jokaiselle henkilölle ilmoitetaan kaikilla hänelle määritetyillä puhelimilla. Puhelimelle, jossa on molemmat sovellukset, ilmoitetaan vain kerran RUBISE-sovelluksen kautta.",
        "personNoPhone": "Puhelinta ei ole määritetty. Määritä sellainen Käyttäjät-osiossa.",
        "noPeople": "Käyttäjiä ei ole vielä otettu käyttöön. Lisää henkilöitä Käyttäjät-osiossa.",
        "moreTargets": "Muut kohteet",
        "moreTargetsCount": "Muut kohteet ({{count}} valittu)",
        "moreTargetsCount_one": "Muut kohteet ({{count}} valittu)",
        "moreTargetsHelp": "Ilmoitusryhmät ja yksittäiset puhelimet asennuksiin, jotka eivät perustu henkilöihin.",
        "volumeOverrideCompanionHint": "Koskee vain puhelimia, joissa on Companion-sovellus, ja se asetetaan laitekohtaisesti kohdassa Ilmoitukset > Laitteet. Puhelimet, joissa on RUBISE-sovellus, käyttävät sovelluksessa asetettua hälytysääntä."
      },
      "repeat": {
        "never": "Älä toista",
        "acknowledged": "Kunnes kuitattu",
        "cleared": "Kunnes suljettu"
      },
      "sources": {
        "title": "Hätälähteet",
        "description": "Omat anturit ja laitteistosyötteet voivat luoda SOS / Pakko -tapahtumia ilman, että niistä tulee tavallisia hälytysohjaimia.",
        "addTitle": "Lisää hätälähde",
        "editTitle": "Muokkaa hätälähdettä",
        "profile": "Profiili",
        "behavior": "Toiminta",
        "participation": "Osallistuminen hälytykseen",
        "emergencyOnly": "Vain hätätilanteen lähde",
        "alsoAlarmSensor": "Myös hälytysanturi",
        "emergencyOnlyHelp": "Vain hätätilanteen lähteet siirretään piilotettuun, ei-laukaisevaan SOS-vyöhykkeeseen. Käytä Myös hälytysanturi -asetusta vain, jos saman syötteen tulee osallistua tavallisiin hälytystiloihin."
      },
      "actions": {
        "acknowledge": "Kuittaa",
        "clearIncident": "Sulje tapahtuma",
        "setDuressPin": "Aseta Pakko-PIN",
        "setSosPin": "Aseta SOS-PIN",
        "addSource": "Lisää lähde",
        "testDuress": "Testaa Pakko-tapahtuma",
        "testSos": "Testaa SOS-tapahtuma",
        "setIncidentControlPin": "Aseta SOS-ohjaus-PIN"
      },
      "recent": {
        "title": "Viimeaikaiset tapahtumat",
        "empty": "Ei näytettäviä viimeaikaisia tapahtumia.",
        "description": "Viimeaikainen SOS/Pakko-toiminta näytetään nopeaa tarkistusta varten. Auditointitietueet säilytetään, vaikka tämä luettelo tyhjennettäisiin.",
        "displayWindow": "Viimeaikaisten tapahtumien näyttöikkuna",
        "displayWindowHelp": "Määrittää, kuinka kauan suljetut tapahtumat pysyvät näkyvissä tässä luettelossa. Se ei poista auditointitietueita.",
        "displayWindow7": "7 päivää",
        "displayWindow14": "14 päivää",
        "displayWindow30": "30 päivää",
        "displayWindowAll": "Kaikki",
        "clear": "Tyhjennä viimeaikaiset tapahtumat",
        "clearConfirmTitle": "Tyhjennetäänkö viimeaikaiset tapahtumat?",
        "clearConfirmBody": "Tämä vain piilottaa suljetut tapahtumat SOS / Pakko -viimeaikaisten luettelosta. Auditointitietueet ja hälytyshistoria säilytetään.",
        "emptyAfterClear": "Suljetut tapahtumat säilytetään edelleen auditointihistoriassa."
      },
      "audit": {
        "sos_triggered": "Tapahtuma luotu",
        "sos_cleared": "Tapahtuma suljettu",
        "sos_acknowledged": "Tapahtuma kuitattu",
        "sos_pin_changed": "SOS-PIN vaihdettu",
        "duress_pin_changed": "Pakko-PIN vaihdettu",
        "sos_clear_policy_changed": "Sulkemiskäytäntö muuttui",
        "ack_clear_pin_changed": "SOS-tapahtuman ohjaus-PIN vaihdettu",
        "sos_acknowledged_by_incident_control_pin": "Tapahtuma kuitattu SOS-tapahtuman ohjaus-PINillä",
        "sos_cleared_by_incident_control_pin": "Tapahtuma suljettu SOS-tapahtuman ohjaus-PINillä",
        "sos_incident_control_pin_rejected": "SOS-tapahtuman ohjaus-PIN hylätty",
        "sos_notification_action_rejected": "SOS-ilmoituksen toiminto hylätty",
        "sos_audible_action_blocked": "Automaatiovaihe pidetty hiljaa pakkohälytyksen aikana"
      },
      "errors": {
        "pinMin6": "Hätä-PIN-koodin on oltava vähintään 6 numeroa",
        "pickSource": "Valitse ensin hallinnoitu hätälähde",
        "confirmDefaultDuressPin": "Vaihda Pakko-PIN tai valitse ”Ymmärrän”, ennen kuin otat Pakko-PINin käyttöön.",
        "confirmDefaultSosPin": "Vaihda SOS-PIN tai valitse ”Ymmärrän”, ennen kuin otat SOS-PINin käyttöön.",
        "confirmDefaultIncidentControlPin": "Vaihda SOS-tapahtuman ohjaus-PIN tai valitse ”Ymmärrän”, ennen kuin otat sen käyttöön."
      },
      "haEvents": {
        "title": "Home Assistant -tapahtumat",
        "description": "SOS/Pakko-tapahtumat lähettävät myös Home Assistant -tapahtumia, jotta edistyneet käyttäjät voivat rakentaa automaatioita RUBISE Home Alarmin ulkopuolelle.",
        "expand": "Näytä tapahtumien nimet"
      },
      "incidents": {
        "duressCreated": "Pakko-tapahtuma luotu",
        "sosCreated": "SOS-tapahtuma luotu",
        "cleared": "SOS-tapahtuma suljettu",
        "acknowledged": "SOS-tapahtuma kuitattu",
        "event": "SOS / Pakko -tapahtuma",
        "testIncident": "Testitapahtuma",
        "sourceLine": "Lähde: {{source}}",
        "actorLine": "Lähde: {{source}} · Tekijä: {{actor}}",
        "statusCreated": "Aktiivinen",
        "statusAcknowledged": "Kuitattu",
        "statusCleared": "Suljettu",
        "acknowledgeAdminPinHelp": "Anna ylläpitäjän PIN tai kelvollinen SOS-tapahtuman ohjaus-PIN, jolla saa kuitata tapahtumia.",
        "clearAdminPinHelp": "Anna ylläpitäjän PIN tai kelvollinen SOS-tapahtuman ohjaus-PIN, jolla saa sulkea tapahtumia.",
        "statusHeldBack": "Pidetty hiljaa"
      },
      "readiness": {
        "title": "Hätävalmius",
        "description": "Käytä tätä tarkistuslistaa, ennen kuin luotat SOS / Pakko -toimintoon todellisessa hätätilanteessa. Se on vain opas; taustajärjestelmä valvoo edelleen kaikkia turvasääntöjä.",
        "readyBadge": "Valmis",
        "summaryReady": "SOS / Pakko -perusasetukset näyttävät valmiilta.",
        "summaryWarnings": "{{count}} kohtaa saattaa vaatia tarkistuksen, ennen kuin niihin luotetaan.",
        "summaryWarnings_one": "{{count}} kohta saattaa vaatia tarkistuksen, ennen kuin siihen luotetaan.",
        "privacyTitle": "Hiljaisen pakkohälytyksen yksityisyys",
        "privacyDesc": "Hiljainen pakkohälytys pitää tavalliset hälytyspinnat rauhallisina. Ylläpito- ja asetuskäyttöliittymä voi silti näyttää tapahtumat turvallisuus- ja auditointitarkistusta varten.",
        "systemEnabledTitle": "SOS / Pakko käytössä",
        "systemEnabledDesc": "Hätä-PIN-koodit, lähteet, eleet ja paneelien aikomukset voivat luoda tapahtumia.",
        "systemDisabledTitle": "SOS / Pakko pois käytöstä",
        "systemDisabledDesc": "Hätäsignaalit eivät luo SOS / Pakko -tapahtumia, ennen kuin ominaisuus otetaan käyttöön.",
        "duressReadyTitle": "Pakko-PIN valmis",
        "duressReadyDesc": "Pakko-PIN on käytössä eikä käytä oletushätä-PIN-koodia.",
        "duressDefaultTitle": "Pakko-PIN on yhä oletus",
        "duressDefaultDesc": "Vaihda Pakko-PIN tai vahvista oletus nimenomaisesti, ennen kuin otat tämän todelliseen käyttöön.",
        "duressDisabledTitle": "Pakko-PIN pois käytöstä",
        "duressDisabledDesc": "PIN-koodilla tehtävä pakotettu virityksen poiston pakkohälytys on pois päältä. Muita hätälähteitä voi silti käyttää, jos ne on otettu käyttöön.",
        "sosReadyTitle": "SOS-PIN valmis",
        "sosReadyDesc": "SOS-PIN on käytössä eikä käytä oletushätä-PIN-koodia.",
        "sosDefaultTitle": "SOS-PIN on yhä oletus",
        "sosDefaultDesc": "Vaihda SOS-PIN tai vahvista oletus nimenomaisesti, ennen kuin otat tämän todelliseen käyttöön.",
        "sosDisabledTitle": "SOS-PIN pois käytöstä",
        "sosDisabledDesc": "Nimenomainen hätäaktivointi SOS-PINillä on pois päältä. Muita hätälähteitä voi silti käyttää, jos ne on otettu käyttöön.",
        "notificationsReadyTitle": "Ilmoitukset saatavilla",
        "notificationsReadyDesc": "SOS / Pakko voi käyttää nykyistä ilmoitusmoottoria ja laitteiden toimitussääntöjä.",
        "notificationsDisabledTitle": "Ilmoitukset pois käytöstä",
        "notificationsDisabledDesc": "Hätätapahtumat voidaan yhä tallentaa, mutta ilmoitukset eivät välttämättä tavoita ketään.",
        "targetsReadyTitle": "Ilmoituskohteet valittu",
        "targetsReadyDesc": "Määritetyt ryhmät tai laitteet vastaanottavat SOS / Pakko -ilmoitukset.",
        "targetsMissingTitle": "SOS / Pakko -kohteita ei ole valittu",
        "targetsMissingDesc": "Valitse vähintään yksi ilmoitusryhmä tai -laite, jotta luotetuille yhteyshenkilöille ilmoitetaan.",
        "testReadyTitle": "Testi lähetetty hiljattain",
        "testReadyDesc": "Auditointilokissa on asetuspaneelin SOS / Pakko -testi.",
        "testMissingTitle": "Viimeaikaista testiä ei löytynyt",
        "testMissingDesc": "Lähetä testitapahtuma kohteiden ja laitteiden toimitustoiminnan määrittämisen jälkeen.",
        "repeatReadyTitle": "Toistomuistutukset käytössä",
        "repeatReadyDesc": "Aktiiviset tapahtumat toistuvat, kunnes määritetty pysäytysehto täyttyy.",
        "repeatOffTitle": "Toistomuistutukset pois",
        "repeatOffDesc": "Hätäilmoitukset lähetetään kerran, ellei tapahtumalle tehdä muuta toimintoa.",
        "clearProtectedTitle": "Sulkeminen vaatii ylläpitäjän PIN-koodin",
        "clearProtectedDesc": "Aktiivisen tapahtuman sulkeminen vaatii ylläpitäjän vahvistuksen.",
        "clearUnprotectedTitle": "Sulkeminen ei vaadi ylläpitäjän PIN-koodia",
        "clearUnprotectedDesc": "Tapahtumat voi sulkea tästä paneelista antamatta ylläpitäjän PIN-koodia.",
        "sourcesReadyTitle": "Hätälähteet määritetty",
        "sourcesReadyDesc": "Vähintään yksi oma anturi tai laitteistolähde voi luoda tapahtumia.",
        "sourcesMissingTitle": "Hätälähteitä ei ole määritetty",
        "sourcesMissingDesc": "Tämä on hyvin, jos käytät vain hätä-PIN-koodeja tai korttieleitä.",
        "warningBadgeOne": "1 kohta",
        "warningBadgeMany": "{{count}} kohtaa",
        "warningBadgeMany_one": "{{count}} kohta",
        "summaryWarningOne": "1 kohta saattaa vaatia tarkistuksen, ennen kuin siihen luotetaan."
      },
      "testing": {
        "title": "Testaus ja toimituksen esikatselu",
        "summary": "Esikatsele, ketkä saavat ilmoituksen, ja lähetä tarkoituksellisia testitapahtumia.",
        "description": "Käytä tätä, ennen kuin luotat SOS / Pakko -toimintoon. Testit luovat auditointimerkintöjä, mutta ne merkitään asetuspaneelin testeiksi.",
        "severity": "Vakavuus",
        "targets": "Ilmoittaa",
        "repeat": "Toistokäytäntö",
        "lastTest": "Viimeisin testi",
        "noLastTest": "Testitapahtumaa ei ole vielä lähetetty",
        "lastTestBadge": "Testattu",
        "noTestBadge": "Ei testattu",
        "noTargets": "Kohteita ei ole valittu",
        "moreTargets": "+ {{count}} muuta",
        "moreTargets_one": "+ {{count}} muu",
        "deliveryTitle": "Laitteen toimitustapa",
        "deliveryDesc": "SOS / Pakko käyttää nykyistä ilmoitusmoottoria, mukaan lukien laitekohtaiset ääni-, värinä-, kieli- ja äänenvoimakkuuden ylikirjoitusasetukset.",
        "confirm": "Tämä lähettää todellisia ilmoituksia kaikille, jotka vastaanottavat SOS / Pakko -tapahtumat, ja luo testitapahtuman. Sulje se, kun olet valmis.",
        "send": "Lähetä testi"
      },
      "escalation": {
        "summary": "SOS / Pakko -eskalointi määritetään kohdassa Ilmoitukset. Se suoritetaan vain, jos tapahtuma pysyy aktiivisena eskalointiviiveen jälkeen.",
        "openSettings": "Avaa eskalointiasetukset"
      },
      "acknowledgement": {
        "title": "Kuittauksen toiminta",
        "description": "Kuittaus vahvistaa, että tapahtuma on nähty. Se ei yksinään sulje hätätilannetta.",
        "stopReminders": "Kuittaus lopettaa toistuvat muistutukset",
        "stopRemindersHelp": "Oletuksena päällä. Tapahtuma pysyy aktiivisena, mutta muistutusilmoitukset loppuvat kuittauksen jälkeen.",
        "stopEscalation": "Kuittaus lopettaa eskaloinnin",
        "stopEscalationHelp": "Oletuksena pois. Jätä eskalointi aktiiviseksi, ellei työnkulkusi katso kuittauksen riittävän eskaloinnin lopettamiseen.",
        "sendConfirmation": "Lähetä kuittauksen vahvistus",
        "sendConfirmationHelp": "Lähetä tulosvahvistus takaisin laitteelle, joka kuittasi tapahtuman, kun toiminnalliset vahvistukset ovat käytössä.",
        "requirePin": "Vaadi PIN kuittaukseen",
        "requirePinHelp": "Kun käytössä, tämän paneelin kuittaus vaatii ylläpitäjän PIN-koodin tai käytössä olevan SOS-tapahtuman ohjaus-PINin."
      },
      "recipients": {
        "title": "Ketkä saavat tiedon",
        "noOneElse": "Kukaan muu ei saisi tietoa. Lisää toinen puhelin tai henkilö.",
        "noOneElseHelp": "Voit silti tallentaa. Yhden hengen koti voi luottaa sireeneihin tai automaatioihin.",
        "affected": "Vaikuttaa: {{ways}}",
        "checking": "Tarkistetaan, ketkä saisivat tiedon...",
        "unavailable": "Ei voitu tarkistaa, ketkä saisivat tiedon.",
        "unavailableHelp": "Tämä ei vahvista, että kukaan saisi tiedon.",
        "nobodyElse": "Ei ketään muuta",
        "viaEscalation": "{{name}} (myöhemmin, jos ei suljettu)",
        "noWays": "SOS:n käynnistämiseen ei ole vielä käytössä yhtään tapaa.",
        "phoneWay": "SOS-painike laitteella {{name}}",
        "pill": "Tarkista, ketkä saavat tiedon",
        "personNoPhone": "Henkilöllä {{name}} ei ole puhelinta, joka voisi vastaanottaa hälytysilmoituksia.",
        "personDisabled": "{{name}} on poistettu käytöstä tai häntä ei enää ole."
      },
      "guide": {
        "howItEnds": "Tapahtuman päättämiseksi anna tavallinen PIN seinäpaneelilla tai näppäimistöllä, vaikka hälytys näyttäisi jo tilaa Viritys poistettu.",
        "open": "Ohjattu asennus",
        "stepOf": "Vaihe {{step}} / {{total}}: {{title}}",
        "stepStart": "Miten se alkaa",
        "stepAction": "Mitä se tekee",
        "stepWho": "Ketkä saavat tiedon",
        "stepTest": "Turvallinen testi",
        "testHelp": "Tämä lähettää testi-ilmoituksen näille puhelimille. Ei sireeniä, ei hälytystä eikä tapahtumaa.",
        "testSend": "Lähetä testi",
        "checkReceipts": "Tarkista kuittaukset",
        "sent": "Lähetetty",
        "received": "Vastaanotettu",
        "unknown": "Ei vahvistettu",
        "failed": "Ei vastaanotettu",
        "cooldown": "Odota muutama sekunti ja yritä sitten uudelleen.",
        "testFailed": "Testiä ei voitu lähettää."
      }
    },
    "setupWizard": {
      "title": "Ohjattu hälytyksen asennus",
      "description": "Määritä käyttäjät, vyöhykkeet, tilat, ilmoituskohteet, RUBISE App -puhelimet, SOS, Laitteet/kamerat ja anturikartta – täydet välilehdet ovat aina yhden napsautuksen päässä.",
      "loading": "Ladataan asennuksen tilaa...",
      "exit": "Sulje",
      "back": "Takaisin",
      "next": "Seuraava",
      "skip": "Ohita toistaiseksi",
      "finish": "Viimeistele asennuksen tarkistus",
      "notCompleted": "Asennusvelhoa ei ole vielä suoritettu loppuun.",
      "lastCompleted": "Viimeksi suoritettu: {{time}}",
      "stepProgress": "Vaihe {{current}} / {{total}}",
      "testResult": "{{status}} klo {{time}}",
      "overviewPrompt": {
        "title": "Viimeistele ohjattu hälytyksen asennus",
        "description": "Lyhyt velho tarkistaa käyttäjät, vyöhykkeet, viritystilat, ilmoitukset, RUBISE App -puhelimet, SOS / Pakko, historian, Laitteet/kamerat ja sen, miten anturit lisätään.",
        "start": "Aloita ohjattu asennus",
        "dismiss": "Hylkää"
      },
      "status": {
        "ready": "Valmis",
        "warning": "Vaatii tarkistuksen",
        "missing": "Puuttuu",
        "optional": "Valinnainen",
        "skipped": "Ohitettu"
      },
      "overall": {
        "ready": {
          "title": "Asennus näyttää valmiilta",
          "description": "Pakolliset hälytyksen asennustarkistukset läpäistiin. Valinnaisia kohtia voi hioa myöhemmin."
        },
        "warning": {
          "title": "Asennus on käyttökelpoinen, mutta tarkistettavaa on",
          "description": "Yhtään pakollista asennuskohtaa ei puutu, mutta yksi tai useampi alue tulisi testata tai tarkistaa, ennen kuin luotat järjestelmään."
        },
        "missing": {
          "title": "Asennus vaatii vielä pakollisia kohtia",
          "description": "Suorita puuttuvat kohdat loppuun, ennen kuin luotat RUBISE Home Alarmiin suojauksessa."
        }
      },
      "steps": {
        "users": {
          "short": "Käyttäjät",
          "title": "Käyttäjät ja PIN-koodit",
          "description": "Varmista, että vähintään yksi käytössä oleva ylläpitäjä voi hallita ja palauttaa hälytyksen.",
          "helper": "Luo ylläpitäjäkäyttäjä PIN-koodilla tai tuetulla tunnisteella. PIN-arvot kirjoitetaan samojen suojattujen käyttäjärajapintojen kautta kuin Käyttäjät-välilehdellä."
        },
        "zones": {
          "short": "Vyöhykkeet",
          "title": "Hälytysvyöhykkeet",
          "description": "Luo tavalliset hälytysalueet, joihin anturit kuuluvat.",
          "helper": "Käytä vyöhykkeitä varsinaiseen hälytyskattavuuteen. Vain huomautuksia antavat ja vain SOS-alueet pysyvät erillään tavallisesta hälytyksen laukaisusta."
        },
        "sensors": {
          "short": "Anturit",
          "title": "Anturit",
          "description": "Tarkista hallinnoidut anturit ja määritä käytössä olevat anturit tavallisiin hälytysvyöhykkeisiin.",
          "helper": "Anturit määritetään täydellä Anturit-välilehdellä, jotta paritus, sidonnat ja tarkistusjonot pysyvät näkyvissä."
        },
        "modes": {
          "short": "Tilat",
          "title": "Viritystilat",
          "description": "Varmista, että Viritä kotona tai Viritä poissa suojaa vähintään yhtä tavallista vyöhykettä.",
          "helper": "Tarkista, mitkä vyöhykkeet osallistuvat kuhunkin viritystilaan. Velho vain tarkistaa valmiuden; se ei virittä hälytystä."
        },
        "notifications": {
          "short": "Kohteet",
          "title": "Ilmoituskohteet",
          "description": "Määritä vähintään yksi käytössä oleva ilmoituslaite tai ryhmä (Home Assistant notify -palvelut, HTML5 tai muut kohteet).",
          "helper": "Käytä tätä vaihetta yleisille notify-palveluille ja ryhmille. RUBISE App -puhelimet määritetään seuraavassa vaiheessa kohdassa Laitteet."
        },
        "notification_test": {
          "short": "Testi-ilmoitus",
          "title": "Ilmoitusten toimitustesti",
          "description": "Lähetä turvallinen asennuksen testi-ilmoitus vahvistaaksesi, että toimitus toimii.",
          "helper": "Tämä lähettää vain testiviestin. Se ei laukaise hälytystä, SOS / Pakko -toimintoa, anturihuomautuksia tai reseptejä."
        },
        "history_card": {
          "short": "Historia/kortti",
          "title": "Historia ja älyhälytyskortti",
          "description": "Varmista, että sinulla on selkeä päivittäinen ohjauspinta ja tapa tarkistaa historiaa.",
          "helper": "Yleiskatsaus on kuntokojelauta. Älyhälytyskortti on ohjauspinta, ja Historia on yksityiskohtainen tapahtumaloki."
        },
        "review": {
          "short": "Tarkistus",
          "title": "Valmiuden tarkistus",
          "description": "Tarkista asennuksen yhteenveto ja viimeistele velho.",
          "helper": "Velhon suorittaminen loppuun tallentaa valmiustilannekuvan käyttöliittymää varten. Se ei muuta hälytyksen tilaa tai toimintaa."
        },
        "welcome": {
          "short": "Tervetuloa",
          "title": "Tervetuloa",
          "description": "Aloita olennaisista ja pidä edistyneet asetukset yhden napsautuksen päässä.",
          "helper": "Käytä tätä velhoa ensimmäisen käyttökerran asennukseen. Avaa täydet välilehdet aina, kun tarvitset yksityiskohtaista säätöä."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Pakko",
          "description": "Tarkista hätä-PIN-koodit, hiljainen pakkohälytys, paniikin toiminta ja ilmoituskohteet.",
          "helper": "SOS / Pakko on valinnainen, mutta hätätoiminnan tulisi olla harkittua, ennen kuin kukaan luottaa siihen."
        },
        "mobile": {
          "short": "Puhelimet",
          "title": "RUBISE App / mobiilipuhelimet",
          "description": "Rekisteröi Companion-puhelimet, jotta niistä tulee ilmoituskohteita ja ne voivat myöhemmin avata suojattuja puhelintoimintoja.",
          "helper": "Puhelimet rekisteröidään kohdassa Laitteet → Ilmoituslaitteet. Tämä vaihe ei määritä pilvipohjaista App Checkiä."
        },
        "devices": {
          "short": "Laitteet",
          "title": "Laitteet ja kamerat",
          "description": "Käytä Laitteet-keskusta puhelimille, kameroille, hälytystoiminnoille, tapahtumalähteille ja elinkaarityökaluille.",
          "helper": "Tässä rekisteröidyt kamerat luovat hallinnoituja kameraantureita, jotka määrität myöhemmin Anturit- tai Vyöhykkeet-osiossa."
        },
        "sensors_guide": {
          "short": "Anturikartta",
          "title": "Miten anturit tulevat RUBISEen",
          "description": "Anturit sijaitsevat Anturit-välilehdellä. RF Bridge, MQTT-hallinta, ESPHome-hallinta ja Kamerat syöttävät kukin kyseistä rekisteriä eri tavalla.",
          "helper": "Tämä vaihe selittää kartan. Se ei parita laitteistoa eikä muokkaa anturitietueita."
        }
      },
      "actions": {
        "openUsers": "Avaa käyttäjät",
        "openZones": "Avaa vyöhykkeet",
        "openSensors": "Avaa anturit",
        "openRfBridge": "Avaa RF Bridge",
        "openModes": "Avaa tilat",
        "openNotifications": "Avaa ilmoitukset",
        "sendTestNotification": "Lähetä testi-ilmoitus",
        "openRecipes": "Avaa reseptit",
        "openAlarmCard": "Avaa hälytyskortti",
        "openHistory": "Avaa historia",
        "openOverview": "Avaa yleiskatsaus",
        "openDevices": "Avaa laitteet",
        "saveUser": "Tallenna käyttäjä",
        "updateUser": "Päivitä käyttäjä",
        "saveZone": "Tallenna vyöhyke",
        "saveMode": "Tallenna tila",
        "saveNotifyTarget": "Tallenna kohde",
        "saveNotificationGroup": "Tallenna ryhmä",
        "saveHistoryCard": "Tallenna historia- ja korttiasetukset",
        "openSos": "Avaa SOS / Pakko",
        "saveSos": "Tallenna SOS / Pakko -perusasetukset",
        "openTab": "Avaa välilehti",
        "markReviewed": "Merkitse tarkistetuksi",
        "openMqttManager": "Avaa MQTT-hallinta",
        "openEsphomeManager": "Avaa ESPHome-hallinta",
        "openMobileDevices": "Avaa laitteet (puhelimet)",
        "openCameras": "Avaa kamerat",
        "openAlarmActions": "Avaa hälytystoiminnot"
      },
      "fields": {
        "testTarget": "Testaa kohde",
        "severity": "Testin vakavuus",
        "userToEdit": "Muokattava käyttäjä",
        "createNewUser": "Luo uusi käyttäjä",
        "userName": "Käyttäjän nimi",
        "role": "Rooli",
        "userEnabled": "Käyttäjä käytössä",
        "pin": "PIN",
        "confirmPin": "Vahvista PIN",
        "adminPin": "Ylläpitäjän PIN",
        "zoneToEdit": "Muokattava vyöhyke",
        "createNewZone": "Luo uusi vyöhyke",
        "zoneName": "Vyöhykkeen nimi",
        "zoneSensors": "Tämän vyöhykkeen anturit",
        "sensorToEdit": "Muokattava anturi",
        "createNewSensor": "Luo uusi anturi",
        "sensorSource": "Anturin lähde",
        "sensorId": "Anturin tunnus",
        "sensorIdHelper": "Käytä vakaata pienaakkostunnusta, kuten entry_door.",
        "sensorName": "Anturin nimi",
        "sensorType": "Anturin tyyppi",
        "zone": "Vyöhyke",
        "noZone": "Ei vielä vyöhykettä",
        "recommendedHaSensor": "Suositeltu Home Assistant -anturi",
        "chooseHaSensor": "Valitse Home Assistant -anturi",
        "entityId": "Entiteetin tunnus",
        "mqttTopic": "MQTT-topic",
        "mqttTopicHelper": "Käytä anturikohtaista topicia, joka julkaisee tämän anturin tilan.",
        "sensorEnabled": "Anturi käytössä",
        "armMode": "Viritystila",
        "modeLabel": "Tilan nimi",
        "triggerType": "Laukaisutyyppi",
        "exitDelay": "Poistumisviive",
        "entryDelay": "Sisääntuloviive",
        "modeEnabled": "Tila käytössä",
        "activeZones": "Aktiiviset vyöhykkeet",
        "notificationsEnabled": "Ilmoitukset käytössä",
        "notifyService": "Notify-palvelu",
        "notifyServiceHelper": "Esimerkki: notify.mobile_app_pixel_9",
        "notifyName": "Kohteen nimi",
        "notificationLanguage": "Ilmoitusten kieli",
        "targetEnabled": "Kohde käytössä",
        "groupName": "Ryhmän nimi",
        "actionType": "Toiminnon tyyppi",
        "actionName": "Toimintokohteen nimi",
        "actionEntityId": "Toiminnon entiteetin tunnus",
        "eventType": "Tapahtumatyyppi",
        "eventDataJson": "Tapahtuman JSON-data",
        "actionTarget": "Toimintokohde",
        "testAction": "Testaa toiminto",
        "historyPanel": "Ota Historia-paneeli käyttöön",
        "cardResourceUrl": "Älyhälytyskortin resurssin URL",
        "sosEnabled": "Ota SOS / Pakko käyttöön",
        "defaultDuressBehavior": "Pakon oletustoiminta",
        "defaultSosBehavior": "SOS:n oletustoiminta"
      },
      "empty": {
        "noNotificationTargets": "Ei käytössä olevia ilmoituskohteita",
        "noneYet": "Ei vielä yhtään",
        "noSensors": "Ei vielä hallinnoituja antureita",
        "noZones": "Ei vielä tavallisia vyöhykkeitä",
        "noActionTargets": "Ei vielä toimintokohteita"
      },
      "errors": {
        "loadFailed": "Ohjatun asennuksen tilan lataus epäonnistui.",
        "saveFailed": "Ohjatun asennuksen edistymisen tallennus epäonnistui.",
        "testFailed": "Asennuksen testin lähetys epäonnistui.",
        "nameRequired": "Nimi vaaditaan.",
        "pinRequired": "PIN vaaditaan.",
        "pinMismatch": "PIN-arvot eivät täsmää.",
        "adminPinRequired": "Ylläpitäjän PIN vaaditaan.",
        "userRequired": "Valitse ensin käyttäjä.",
        "zoneNameRequired": "Vyöhykkeen nimi vaaditaan.",
        "sensorIdRequired": "Anturin tunnus vaaditaan.",
        "sensorIdFormat": "Anturin tunnuksessa voi olla kirjaimia, numeroita, alaviivoja ja yhdysmerkkejä.",
        "sensorNameRequired": "Anturin nimi vaaditaan.",
        "entityRequired": "Entiteetin tunnus vaaditaan.",
        "topicRequired": "MQTT-topic vaaditaan.",
        "notifyServiceRequired": "Notify-palvelu vaaditaan.",
        "groupNameRequired": "Ryhmän nimi vaaditaan.",
        "eventTypeRequired": "Tapahtumatyyppi vaaditaan.",
        "jsonRequired": "Tapahtumadatan on oltava kelvollista JSONia. Käytä {}, jos dataa ei tarvita.",
        "actionTargetRequired": "Valitse ensin toimintokohde."
      },
      "metrics": {
        "users": "Käyttäjät",
        "admins": "Ylläpitäjät",
        "admin_credentials": "Ylläpitäjän tunnisteet",
        "normal_zones": "Tavalliset vyöhykkeet",
        "managed": "Hallinnoidut",
        "enabled": "Käytössä",
        "assigned_enabled": "Määritetyt käytössä olevat",
        "unassigned_enabled": "Määrittämättömät käytössä olevat",
        "rf_bridge_paired": "RF-paritetut",
        "armed_home_sensors": "Viritä kotona -anturit",
        "armed_away_sensors": "Viritä poissa -anturit",
        "notifications_enabled": "Ilmoitukset käytössä",
        "enabled_devices": "Käytössä olevat laitteet",
        "groups": "Ryhmät",
        "unavailable": "Ei saatavilla",
        "ok": "Tulos",
        "target_type": "Kohteen tyyppi",
        "target_id": "Kohde",
        "sent_devices": "Lähetetyt laitteet",
        "tested_at": "Testattu",
        "alarm_reactions": "Hälytysreaktiot",
        "action_targets": "Toimintokohteet",
        "last_test": "Viimeisin testi",
        "history_enabled": "Historia käytössä",
        "smart_card_ready": "Älykortti valmis",
        "skipped": "Ohitettu",
        "execution": "Suoritus",
        "message": "Viesti",
        "enabled_modes": "Käytössä olevat tilat",
        "armed_home_zones": "Viritä kotona -vyöhykkeet",
        "armed_away_zones": "Viritä poissa -vyöhykkeet",
        "sos_enabled": "SOS käytössä",
        "duress_pin_enabled": "Pakko-PIN",
        "sos_pin_enabled": "SOS-PIN",
        "companion_devices": "Companion-puhelimet",
        "pending_registrations": "Odottavat rekisteröinnit",
        "active_registrations": "Aktiiviset rekisteröinnit",
        "managed_cameras": "Hallinnoidut kamerat",
        "cameras": "Kamerat",
        "devices_reviewed": "Tarkistetut laitteet",
        "enabled_managed": "Käytössä olevat anturit"
      },
      "readiness": {
        "ready": "Nykyinen määritys läpäisee tämän tarkistuksen.",
        "warning": "Tämä alue on käyttökelpoinen, mutta se tulisi tarkistaa tai testata.",
        "missing": "Tämä pakollinen alue vaatii vielä asennuksen, ennen kuin luotat hälytykseen.",
        "optional": "Tämä vaihe on valinnainen vain ilmoituksia käyttäville tai manuaalisille asennuksille.",
        "skipped": "Päätit ohittaa tämän vaiheen toistaiseksi."
      },
      "saved": "Tallennettu. Ohjattu asennus päivitti valmiustarkistukset.",
      "welcome": {
        "title": "Määritä RUBISE Home Alarm poistumatta velhosta",
        "description": "Tämä avustaja luo olennaiset käyttäjät, vyöhykkeet, tilat, ilmoituskohteet, RUBISE App -puhelimen reitin, SOS / Pakko -tarkistuksen, historia-asetukset, Laitteet/kamerat-ohjeistuksen ja anturien orientaation, joita muu paneeli käyttää.",
        "principle": "Velho kirjoittaa samaan määritykseen kuin tavalliset välilehdet. Se tallentaa erikseen vain asennuksen etenemisen."
      },
      "lists": {
        "users": "Käyttäjät",
        "zones": "Vyöhykkeet",
        "sensors": "Anturit",
        "notificationTargets": "Ilmoituskohteet",
        "actionTargets": "Toimintokohteet",
        "credentials": "Tunnisteen uudelleensidonnan metatiedot",
        "companionTargets": "RUBISE App -companion-kohteet",
        "cameras": "Hallinnoidut kamerat"
      },
      "direct": {
        "users": {
          "title": "Luo tai muokkaa käyttäjää",
          "enabledHelp": "Käytöstä poistetut käyttäjät pysyvät tallennettuina, mutta eivät voi käyttää hälytystä.",
          "adminPinHelp": "Vaaditaan, kun olemassa olevat suojatut asetukset vaativat ylläpitäjän vahvistuksen.",
          "firstAdminHelp": "RUBISE-ylläpitäjää ei vielä ole, joten voit luoda ensimmäisen ylläpitäjän ilman olemassa olevaa ylläpitäjän PIN-koodia. Ylläpitäjäprofiilit voivat muuttaa kaikkia asetuksia ja avata asetukset sovelluksesta. Päivittäiseen käyttöön määritä Käyttäjä-profiili."
        },
        "zones": {
          "title": "Luo tai muokkaa tavallista hälytysvyöhykettä",
          "templates": {
            "entrance": "Sisäänkäynti",
            "garage": "Autotalli",
            "interior": "Sisätilat",
            "outdoor": "Ulkotilat",
            "perimeter": "Ulkokehä"
          }
        },
        "sensors": {
          "title": "Luo tai muokkaa hallinnoitua anturia",
          "enabledHelp": "Käytöstä poistetut anturit pysyvät tallennettuina, mutta eivät osallistu viritystiloihin.",
          "rfHelp": "RF-paritus hoidetaan RF Bridge -välilehdellä, jotta paritustiedot eivät katoa tarkistuksen aikana."
        },
        "modes": {
          "title": "Määritä tavallinen viritystila",
          "enabledHelp": "Käytöstä poistetut tilat pysyvät tallennettuina, mutta eivät ole käytettävissä tavallisina viritystoimintoina.",
          "advancedTitle": "Tilan kattavuus",
          "advancedHelp": "Valitse, mitä vyöhykkeitä tämä tila suojaa. Sisääntulo- ja poistumisviiveet käyttävät sekunteja."
        },
        "notifications": {
          "explanation": "Luo käytössä oleva ilmoituskohde tai ryhmä, jotta hälytystapahtumat tavoittavat ihmiset.",
          "enabledHelp": "Ilmoitusten poistaminen käytöstä säilyttää kohteet tallennettuina, mutta lopettaa normaalin toimituksen.",
          "targetTitle": "Lisää notify-palvelu tai yleinen kohde",
          "targetEnabledHelp": "Käytöstä poistetut kohteet pysyvät tallennettuina, mutta niitä ei käytetä toimitukseen.",
          "groupTitle": "Lisää ilmoitusryhmä",
          "groupsExisting": "Olemassa olevat ryhmät on lueteltu kohdassa Ilmoitukset > Ryhmät.",
          "groupsEmpty": "Ilmoitusryhmiä ei ole vielä määritetty."
        },
        "actions": {
          "title": "Lisää turvallinen toimintokohde",
          "entityHelp": "Käytä ohjattavaa Home Assistant -entiteettiä, kuten light.hall, switch.siren, scene.night tai script.alert."
        },
        "history": {
          "explanation": "Ota Historia käyttöön ja varmista, että älyhälytyskortin resurssi on kojelautojen käytettävissä.",
          "historyHelp": "Historia tallentaa yksityiskohtaisen tapahtumalokin, jota käytetään tarkistukseen ja vianmääritykseen.",
          "cardHelp": "Käytä asennettua älyhälytyskortin resurssin URL:ää, ellet isännöi korttia muualla."
        },
        "mobile": {
          "explanation": "RUBISE App rekisteröityy kohdassa Laitteet → Ilmoituslaitteet. Kun puhelin on yhdistetty, siitä tulee ilmoituskohde ja se voi myöhemmin avata suojattuja puhelintoimintoja asennuksen valmiustarkistusten jälkeen.",
          "statusTitle": "Puhelimen rekisteröinnin tila",
          "empty": "RUBISE App -companion-ilmoituskohteita ei ole vielä yhdistetty.",
          "pendingHelp": "{{count}} odottavaa rekisteröintiä odottaa ylläpitäjän asennusta kohdassa Laitteet.",
          "pendingHelp_one": "{{count}} odottava rekisteröinti odottaa ylläpitäjän asennusta kohdassa Laitteet.",
          "helper": "Salli tarvittaessa henkilökohtaisen puhelimen rekisteröinti käyttäjälle ja suorita sitten odottava rekisteröinti kohdassa Laitteet → Ilmoituslaitteet."
        },
        "devices": {
          "explanation": "Laitteet on keskus puhelimille, kameroille, hälytystoiminnoille, tapahtumalähteille ja elinkaarityökaluille. Raskas rekisteröinti pysyy kyseisellä välilehdellä.",
          "hubTitle": "Laitteet-keskus",
          "hubBody": "Käytä Ilmoituslaitteita RUBISE App -puhelimille, Kameroita tunnistuslähteille, Hälytystoimintoja sireeneille/valoille/skripteille ja Tapahtumalähteitä mukautetulle sisääntulolle.",
          "camerasTitle": "Kamerat",
          "camerasBody": "Rekisteröi Home Assistant- tai ONVIF-kamerat, ota tunnistuskanavat (esimerkiksi Person) käyttöön ja määritä sitten syntyneet kameraanturit Anturit- tai Vyöhykkeet-osiossa.",
          "camerasEmpty": "Ei vielä hallinnoituja kameroita."
        },
        "sensorsGuide": {
          "title": "Lisää anturisi",
          "description": "Hälytin reagoi vain antureihin, jotka lisäät. Valitse, mistä omasi tulevat.",
          "pathsTitle": "Mistä anturit tulevat",
          "assignReminder": "Kun anturit on luotu, määritä ne vyöhykkeisiin ja varmista, että Viritä kotona / Viritä poissa kattaa nämä vyöhykkeet.",
          "paths": {
            "sensors": {
              "title": "Anturit-välilehti",
              "body": "Lisää Home Assistantin binary sensor -anturit ja muut entiteetit, tarkista hallitsemattomat ehdokkaat ja muokkaa hallinnoitujen anturien tietoja."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Parita RF-anturit täällä. Paritetut laitteet näkyvät hallinnoituina RF-antureina Anturit-välilehdellä."
            },
            "mqtt_manager": {
              "title": "MQTT-hallinta",
              "body": "Ota MQTT-sidonnat ja löytö käyttöön. Sidotuista topiceista tulee hallinnoituja MQTT-antureita."
            },
            "esphome_manager": {
              "title": "ESPHome-hallinta",
              "body": "Rakenna ja hallitse näppäimistöjä, paneeleita ja tunnistelukijoita. Tämä polku on enemmän laitteisto- ja ohjauspolku kuin ovi- ja ikkunaantureita."
            },
            "cameras": {
              "title": "Laitteet → Kamerat",
              "body": "Kameran tunnistuskanavat luovat hallinnoituja kameraantureita, jotka voivat laukaista tai huomauttaa, kun ne on määritetty."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Manuaalinen/mukautettu anturi",
        "mqtt": "MQTT-tilan aihe",
        "ha_entity": "Home Assistantin binaarianturi"
      },
      "actionTypes": {
        "light": "Valo",
        "switch": "Kytkin",
        "siren": "Sireeni",
        "scene": "Skene",
        "script": "Skripti",
        "helper": "Apuri",
        "custom_event": "Mukautettu tapahtuma"
      },
      "testActions": {
        "turnOn": "Kytke päälle",
        "turnOff": "Kytke pois",
        "toggle": "Vaihda tilaa"
      },
      "sos": {
        "explanation": "SOS / Pakko käsittelee vain hätätilanteisiin tarkoitettuja signaaleja. Pakko on salaisiin pakotetun virityksen poiston tilanteisiin; SOS on nimenomaisiin paniikki- tai apua heti -työnkulkuihin.",
        "enabledHelp": "Sallii hätä-PIN-koodien, määritettyjen lähteiden, korttieleiden ja laitteistopaneelien luoda SOS / Pakko -tapahtumia.",
        "duressPinHelp": "Pakon oletus-PIN: {{pin}}. Käytä, kun joku pakottaa sinut poistamaan virityksen; luotetuille yhteyshenkilöille voidaan ilmoittaa hiljaa.",
        "sosPinHelp": "SOS:n oletus-PIN: {{pin}}. Käytä nimenomaiseen hätäaktivointiin, äänekkääseen paniikkiin, vain tapahtumana kirjaamiseen tai hälytyksen laukaisuun toiminnasta riippuen.",
        "defaultPinWarning": "Oletushätä-PIN-koodit on helppo arvata. Vaihda molemmat PIN-koodit, ennen kuin luotat SOS / Pakko -tilaan, tai salli oletukset nimenomaisesti testausta varten.",
        "adminPinHelp": "Vaaditaan, koska SOS / Pakko -asetukset ovat tietoturvaherkkiä.",
        "behaviorGuide": "Toimintaopas",
        "targetsConfigured": "SOS / Pakko -toiminnolle on valittu {{groups}} ilmoitusryhmää ja {{devices}} suoraa laitetta.",
        "inheritsNotificationTargets": "Omia SOS / Pakko -kohteita ei ole vielä valittu. Se voi silti käyttää olemassa olevia ilmoitusten toimitusasetuksia; {{count}} käytössä olevaa ilmoituskohdetta on saatavilla.",
        "inheritsNotificationTargets_one": "Omia SOS / Pakko -kohteita ei ole vielä valittu. Se voi silti käyttää olemassa olevia ilmoitusten toimitusasetuksia; {{count}} käytössä oleva ilmoituskohde on saatavilla.",
        "noNotificationTargets": "Käytössä olevia ilmoituskohteita ei ole vielä määritetty. Lisää ilmoituskohde, ennen kuin luotat SOS / Pakko -huomautuksiin."
      },
      "review": {
        "coreTitle": "Perusasennuksen yhteenveto",
        "optionalTitle": "Valinnaiset edistyneet alueet",
        "optionalDescription": "Nämä välilehdet ovat hyödyllisiä, mutta niitä ei tarvita ensimmäisen asennuksen viimeistelyyn. Avaa ne, kun asennuksesi tarvitsee tarkempaa säätöä.",
        "tabGuideTitle": "Mitä kukin välilehti tekee",
        "tabGuideDescription": "Käytä tätä pikakarttaa, kun haluat tietää, mihin asetus kuuluu.",
        "status": {
          "configured": "Määritetty",
          "reviewed": "Tarkistettu",
          "notReviewed": "Ei tarkistettu",
          "available": "Saatavilla",
          "disabled": "Pois käytöstä"
        },
        "optionalDetails": {
          "configured": "Tällä alueella on määritys.",
          "notConfigured": "Asennusta ei ole vielä löytynyt; tarkista vain, jos tarvitset tätä ominaisuutta.",
          "available": "Saatavilla myöhempää määritystä varten.",
          "disabled": "Ominaisuus on pois käytöstä tai ei saatavilla."
        },
        "tabs": {
          "overview": {
            "title": "Yleiskatsaus",
            "description": "Kuntokojelauta, valmiuden yhteenveto, huomiota vaativat kohteet, viimeaikainen toiminta ja pikavalinnat."
          },
          "users": {
            "title": "Käyttäjät",
            "description": "Ihmiset, ylläpitäjien PIN-koodit, tunnisteet, PIN-lukitus ja tilien käyttöoikeudet."
          },
          "modes": {
            "title": "Tilat",
            "description": "Viritä kotona, Viritä poissa, Yö, Loma, viiveet ja vyöhykkeiden osallistuminen."
          },
          "zones": {
            "title": "Vyöhykkeet",
            "description": "Nimetyt hälytysalueet, kuten sisäänkäynti, ulkokehä, sisätilat, autotalli tai ulkotilat."
          },
          "sensors": {
            "title": "Anturit",
            "description": "Hallinnoitu hälytysanturirekisteri. HA-entiteetit voidaan lisätä tänne; RF, MQTT, ESPHome ja Kamerat syöttävät kukin tätä luetteloa."
          },
          "sensor_alerts": {
            "title": "Anturihuomautukset",
            "description": "Vain huomautussäännöt, jotka ilmoittavat muuttamatta päähälytyksen tilaa."
          },
          "sos": {
            "title": "SOS / Pakko",
            "description": "Hiljainen pakkohälytys, paniikin toiminta, hätä-PIN-koodit, lähteet, tapahtumat ja testit."
          },
          "notifications": {
            "title": "Ilmoitukset",
            "description": "Ilmoituslaitteet, ryhmät, säännöt, eskalointi, muistutukset ja viestipohjat."
          },
          "recipes": {
            "title": "Reseptit",
            "description": "Hälytysreaktiot, ajastetut toiminnot, lomaajastukset ja hälytysajastimen pikavalinnat."
          },
          "devices": {
            "title": "Laitteet",
            "description": "Ilmoituslaitteet (RUBISE App -puhelimet), Kamerat, Hälytysanturit, Hälytystoiminnot, Tapahtumalähteet ja elinkaarityökalut."
          },
          "mqtt_manager": {
            "title": "MQTT-hallinta",
            "description": "Valinnainen MQTT-julkaisu, komennot, löytö ja MQTT-ohjatut anturit."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integroitu RF-paritus, anturien tunnistus, tarkistusjonot, diagnostiikka sekä tuonti ja vienti."
          },
          "esphome_manager": {
            "title": "ESPHome-hallinta",
            "description": "Luodut ESPHome-hälytyspaneelit, näppäimistön aikomukset, paneelit ja laitteiden tila."
          },
          "alarm_card": {
            "title": "Hälytyskortti",
            "description": "Älyhälytyskortin asennus, resurssit, kojelaudan toiminta ja kortin visuaaliset asetukset."
          },
          "system": {
            "title": "Järjestelmä",
            "description": "Yleiset asetukset, varmuuskopiointi ja palautus, auditointiloki, ohjattu asennus ja huoltotyökalut."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Käytössä",
        "disabled": "Pois käytöstä",
        "passwordSet": "Ylläpitäjän PIN tai asetussalasana",
        "adminPinOnly": "Vain ylläpitäjän PIN"
      },
      "dialog": {
        "title": "Valtuuta asetusmuutos",
        "description": "Asetuslukko on käytössä. Anna ylläpitäjän PIN tai Asetuslukon salasana tämän yhden muutoksen toteuttamiseksi.",
        "placeholder": "Ylläpitäjän PIN tai Asetuslukon salasana",
        "authorize": "Valtuuta muutos",
        "invalidSecret": "Tätä ylläpitäjän PIN-koodia tai Asetuslukon salasanaa ei hyväksytty.",
        "lockedOut": "Asetusmuutokset on lukittu {{seconds}} sekunniksi epäonnistuneiden yritysten jälkeen."
      },
      "system": {
        "title": "Asetuslukko",
        "heading": "Vaadi valtuutus jokaiselle asetusmuutokselle",
        "description": "Kun käytössä, paneeli pysyy näkyvissä, mutta jokainen tallennus, poisto, paritushyväksyntä, tuonti, nollaus tai asennusmuutos vaatii ylläpitäjän PIN-koodin tai Asetuslukon salasanan. Tämä ei avaa istuntoa.",
        "passwordStatus": "Valtuutustapa",
        "lastAuthorized": "Viimeksi valtuutettu muutos",
        "lockoutUntil": "Asetusmuutokset on lukittu kello {{time}} asti epäonnistuneiden valtuutusyritysten jälkeen.",
        "noAuthorizer": "Luo käytössä oleva ylläpitäjän PIN tai aseta Asetuslukon salasana ennen käyttöönottoa.",
        "enable": "Ota Asetuslukko käyttöön",
        "disable": "Poista Asetuslukko käytöstä",
        "setPassword": "Aseta asetussalasana",
        "changePassword": "Vaihda asetussalasana",
        "adminPin": "Ylläpitäjän PIN",
        "password": "Asetussalasana",
        "confirmPassword": "Vahvista salasana",
        "editor": {
          "enable": "Anna ylläpitäjän PIN. Voit myös asettaa Asetuslukon salasanan tulevia muutoksia varten.",
          "disable": "Anna ylläpitäjän PIN poistaaksesi Asetuslukon käytöstä. Valinnainen asetussalasana yksin ei voi poistaa sitä käytöstä.",
          "change_password": "Anna ylläpitäjän PIN ja aseta sitten uusi Asetuslukon salasana. Jätä salasana tyhjäksi käyttääksesi vain ylläpitäjän PIN-koodia."
        },
        "errors": {
          "adminPinRequired": "Anna ylläpitäjän PIN.",
          "passwordMismatch": "Salasanan vahvistus ei täsmää."
        }
      },
      "lockNow": "Lukitse nyt",
      "applyMine": "Käytä omaani",
      "useCurrent": "Käytä nykyistä",
      "editHistory": "Viimeaikaiset muutokset",
      "editingUntil": "Muokkaus avattu {{time}} asti",
      "runtimeDegraded": "Tallennettu; suoritusaikainen käyttöönotto epäonnistui.",
      "auditPending": "Muutos vahvistettu; toimintatallennus odottaa palautusta. Älä toista toimintoa.",
      "setupCodeUnavailable": "Nollaus on jo vahvistettu. Sen asetuskoodia ei voi näyttää uudelleen; aloita tarvittaessa uusi nollaus.",
      "saving": "Tallennetaan..."
    },
    "backup": {
      "title": "Varmuuskopio / palautus",
      "heading": "Varmuuskopioinnin ja palautuksen avustaja",
      "description": "Vie turvallinen RUBISE Home Alarm -varmuuskopio, validoi tuotu varmuuskopio, vertaa sitä tähän järjestelmään ja palauta valitut osiot harkitusti.",
      "safety": {
        "title": "Turvallisuus",
        "summary": "Salaisuudet jätetään oletuksena pois. Palautus vaatii Asetuslukon valtuutuksen, kun Asetuslukko on käytössä.",
        "blocked": "Estetty: {{blockers}}.",
        "ready": "Valmis: hälytys- ja turvatyönkulut ovat joutilaina."
      },
      "actions": {
        "createBackup": "Luo varmuuskopio",
        "importBackup": "Tuo / vertaa varmuuskopiota",
        "download": "Lataa varmuuskopio",
        "validate": "Validoi varmuuskopio",
        "compare": "Vertaa nykyiseen asetukseen",
        "previewRestore": "Esikatsele palautusta",
        "applyRestore": "Toteuta palautus"
      },
      "export": {
        "scope": "Varmuuskopion laajuus",
        "customSectionsHelp": "Valitse tarkasti, mitkä asetusosiot sisällytetään.",
        "name": "Varmuuskopion nimi",
        "note": "Valinnainen huomautus",
        "namePlaceholder": "Ennen suurta asetusmuutosta",
        "notePlaceholder": "Kuvaile, miksi tämä varmuuskopio luotiin"
      },
      "exportScope": {
        "full": "Täysi varmuuskopio",
        "core": "Hälytyksen perusasetus",
        "rfBridge": "Vain RF Bridge",
        "notifications": "Ilmoitukset",
        "recipes": "Reseptit",
        "sosDuress": "SOS / Pakko",
        "esphomeManager": "ESPHome-hallinta",
        "mqtt": "MQTT",
        "ui": "Paneelin ja kortin käyttöliittymä",
        "custom": "Mukautetut osiot",
        "auditLog": "Asetusten tarkastusloki"
      },
      "exportScopeDescriptions": {
        "full": "Sisältää kaikki tuetut asetusosiot, joista arkaluonteiset salaisuudet on poistettu.",
        "core": "Käyttäjät, tunnisteiden uudelleenlinkityksen metatiedot, vyöhykkeet, tilat ja hallitut anturit.",
        "rfBridge": "Pariutetut RF-anturit, paritusmetatiedot ja RF Bridgen asetukset.",
        "notifications": "Ilmoituslaitteet, ryhmät, säännöt, Anturihuomautukset ja viestipohjat.",
        "recipes": "Hälytysreaktiot, ajastukset, toimintokohteet ja älyviritysliipaisimet.",
        "sosDuress": "SOS / Pakko -asetukset ja lähteet.",
        "esphomeManager": "ESPHome-hallinnan ja rakentajan asetukset.",
        "mqtt": "MQTT-sillan asetukset ilman salaisuuksia.",
        "ui": "Hälytyskortin, historiapaneelin, kielen, kellon ja yhteensopivuuden käyttöliittymäasetukset.",
        "custom": "Vain alla valitut osiot.",
        "auditLog": "Arkistoidut asetusten tarkastusmerkinnät. Tätä ei sisällytetä tavallisiin varmuuskopioihin, ellei sitä valita."
      },
      "sections": {
        "users": "Käyttäjät",
        "zones": "Vyöhykkeet",
        "modes": "Tilat",
        "sensors": "Anturit",
        "sensorAlerts": "Anturihuomautukset",
        "notifications": "Ilmoitukset",
        "notificationTemplates": "Ilmoituspohjat",
        "recipes": "Reseptit",
        "smartArmTriggers": "Älyviritysliipaisimet",
        "sosDuress": "SOS / Pakko",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-hallinta",
        "mqtt": "MQTT",
        "alarmCard": "Hälytyskortti",
        "history": "Historia",
        "system": "Järjestelmä",
        "auditLog": "Asetusten tarkastusloki",
        "deviceCapabilities": "Laitteen ominaisuudet",
        "mobileApp": "Mobiilisovelluksen metatiedot (vaatii uudelleenrekisteröinnin)",
        "credentials": "Tunnisteiden uudelleenlinkityksen metatiedot",
        "guidedTest": "Suorita ohjattu hälytystesti",
        "escalation": "Eskalointi",
        "resourceLifecycle": "Resurssien elinkaari (poistetut ja palautetut kohteet)"
      },
      "options": {
        "includeHistory": "Sisällytä toiminta-/historiatietueet",
        "includeSosIncidents": "Sisällytä SOS-tapahtumien käyttöliittymätietueet",
        "includeRfEvidence": "Sisällytä RF Bridgen todisteet ja paritustarkistukset",
        "includeHashedCredentials": "Sisällytä turvalliset tiivistetyt käyttäjien PIN-tunnisteet",
        "hashedCredentialsWarning": "Sisällytä tiivistetyt käyttäjien PIN-koodit vain siirtäessäsi luotettavien järjestelmien välillä. Selkeitä PIN-koodeja, Asetuslukon salasanoja, tunnuksia ja raakoja tunnisteita ei koskaan viedä.",
        "secretSafety": "Siirrettävät varmuuskopiot eivät sisällä PIN-tiivisteitä, Asetuslukon salaisuuksia, tunnisteiden tiivisteitä, tunnuksia, suoritusaikaista tilaa, tapahtumia eikä sijaintitietoja. Tunnisteiden metatiedot palautetaan pois käytöstä ja ne on linkitettävä uudelleen.",
        "includeAuditLog": "Sisällytä asetusten tarkastusloki",
        "includeRfDetail": "Lisää säilytetyt paritustarkistukset ja RF-purskeet.",
        "includeAuditDetail": "Lisää sensuroidun ylläpitäjän asetusten tarkastusosion.",
        "includeSosDetail": "Lisää säilytetyt tapahtumatietueet siirrettävän salaisuussuodatuksen jälkeen.",
        "includeHistoryDetail": "Lisää säilytetyn toiminnan, hälytystapahtumat, ilmoitusten toimituksen ja koordinaatittoman lähtöhistorian."
      },
      "import": {
        "file": "Siirrettävä varmuuskopiotiedosto",
        "fileHelp": "Valitse RUBISE .rubisebackup -arkisto. Sen manifesti, osiot, tarkistussummat ja turvarajat validoidaan ennen vertailua.",
        "pasteJson": "Liitä varmuuskopion JSON",
        "placeholder": "Liitä varmuuskopion JSON tähän..."
      },
      "summary": {
        "valid": "Varmuuskopioarkisto on kelvollinen",
        "invalid": "Varmuuskopioarkisto vaatii huomiota",
        "created": "Luotu: {{time}}",
        "warnings": "Varoitukset",
        "errors": "Virheet",
        "counts": {
          "users": "Käyttäjät",
          "zones": "Vyöhykkeet",
          "managedSensors": "Hallitut anturit",
          "rfBridgeSensors": "RF Bridge -anturit",
          "notificationDevices": "Ilmoituslaitteet",
          "notificationRules": "Ilmoitussäännöt",
          "notificationTemplates": "Ilmoituspohjat",
          "recipes": "Reseptit",
          "sosSources": "SOS-lähteet",
          "esphomeDevices": "ESPHome-laitteet",
          "auditEntries": "Tarkastusmerkinnät",
          "registeredActionTargets": "Rekisteröidyt toimintokohteet"
        }
      },
      "compare": {
        "ready": "Palautuksen esikatselu valmis",
        "blocked": "Palautuksen esikatselu löysi estäviä ristiriitoja",
        "description": "Tarkista muuttuneet osiot ennen palautuksen toteuttamista.",
        "diff": "{{added}} lisätty · {{changed}} muutettu · {{removed}} poistettu",
        "status": {
          "missing": "Puuttuu",
          "unchanged": "Muuttumaton",
          "changed": "Muuttunut",
          "added": "Lisätty"
        },
        "revisionBound": "Tämä palautussuunnitelma on sidottu nykyiseen asetukseen ja vanhenee 15 minuutin kuluttua."
      },
      "restore": {
        "title": "Palauta varmuuskopio",
        "description": "Valitse osiot, esikatsele muutokset ja kirjoita RESTORE ennen toteuttamista. Palautus päivittää asetukset vasta tämän nimenomaisen vahvistuksen jälkeen.",
        "sectionsHelp": "Valitse palautettavat osiot. Jätä riskialttiit osiot valitsematta, jos tarvitset vain osan varmuuskopiosta.",
        "confirmationRequired": "Kirjoita RESTORE ennen tämän varmuuskopion toteuttamista.",
        "mode": {
          "label": "Palautustila",
          "selective": "Valikoiva korvaus",
          "mergeSafe": "Turvallinen yhdistäminen",
          "fullReplace": "Täysi korvaus"
        },
        "modeDescriptions": {
          "selective": "Korvaa vain varmuuskopion valitut osiot.",
          "mergeSafe": "Lisää puuttuvat yhteensopivat kohteet ja estä tunnetut ristiriidat.",
          "fullReplace": "Korvaa valitut osiot täsmälleen sellaisina kuin ne on tallennettu varmuuskopioon."
        },
        "confirm": {
          "label": "Vahvistus",
          "placeholder": "Kirjoita RESTORE",
          "description": "Tämä estää vahingossa tapahtuvat palautukset. Varmuuskopioavustaja ei muuta aktiivista hälytyksen toimintaa suoraan."
        }
      },
      "results": {
        "exportReady": "Varmuuskopion lataus on valmis.",
        "fileLoaded": "Ladattu {{name}}.",
        "restoreComplete": "Palautus suoritettu {{count}} osiolle.",
        "restoreComplete_one": "Palautus suoritettu {{count}} osiolle.",
        "restoreCleanupWarning": "Palautus suoritettu. Jotkin tallennuksen jatkotyöt vaativat huomiota."
      },
      "errors": {
        "requestFailed": "Varmuuskopiopyyntö epäonnistui.",
        "exportMissingBackup": "Vientivastaus ei sisältänyt varmuuskopiota.",
        "fileReadFailed": "Valittua varmuuskopiotiedostoa ei voitu lukea.",
        "backupJsonRequired": "Valitse tai liitä varmuuskopion JSON-tiedosto.",
        "invalidJson": "Varmuuskopion JSON on virheellinen.",
        "noRestoreSections": "Valitse palautettavaksi vähintään yksi osio.",
        "archiveRequired": "Valitse ensin .rubisebackup-tiedosto.",
        "archiveTooLarge": "Valittu varmuuskopio ylittää 10 Mt:n rajan.",
        "previewRequired": "Esikatsele palautus uudelleen ennen sen toteuttamista."
      },
      "recovery": {
        "create": "Luo paikallinen tilannekuva",
        "title": "Paikalliset palautustilannekuvat",
        "restore": "Palauta valittu tilannekuva",
        "created": "Paikallinen palautustilannekuva luotu.",
        "restored": "Paikallinen palautustilannekuva palautettu.",
        "empty": "Paikallisia palautustilannekuvia ei ole saatavilla.",
        "createConfirmation": "Kirjoita CREATE luodaksesi paikallisen palautustilannekuvan.",
        "restoreConfirmation": "Valitse tilannekuva ja kirjoita RESTORE palauttaaksesi sen.",
        "confirmation": "Kirjoita CREATE uutta tilannekuvaa varten tai RESTORE valittua tilannekuvaa varten",
        "description": "Yksityisiä, täsmälleen saman asennuksen tilannekuvia. Ne eivät koskaan poistu Home Assistantista, eikä niitä voi ladata."
      }
    },
    "auditLog": {
      "title": "Asetusten tarkastusloki",
      "heading": "Seuraa asetusmuutoksia",
      "description": "Tarkista, kuka muutti RUBISE Home Alarm -asetuksia, milloin se tapahtui ja mitkä kentät muuttuivat. Salaisuudet sensuroidaan aina.",
      "open": "Avaa tarkastusloki",
      "close": "Sulje tarkastusloki",
      "empty": "Mikään asetusten tarkastusmerkintä ei vastaa nykyisiä suodattimia.",
      "loaded": "Ladattu {{count}} tarkastusmerkintää.",
      "loaded_one": "Ladattu {{count}} tarkastusmerkintä.",
      "exported": "Tarkastusloki on valmis vietäväksi.",
      "confirmPurge": "Poistetaanko valittua säilytysaikaa vanhemmat tarkastusmerkinnät? Tämä toiminto luo uuden tarkastusmerkinnän.",
      "purged": "Poistettu {{count}} tarkastusmerkintää.",
      "purged_one": "Poistettu {{count}} tarkastusmerkintä.",
      "filters": {
        "category": "Luokka",
        "actor": "Toimija",
        "dateRange": "Aikaväli",
        "search": "Haku"
      },
      "actions": {
        "refresh": "Päivitä",
        "export": "Vie",
        "exportJson": "Vie JSON",
        "exportCsv": "Vie CSV",
        "purge": "Poista vanhat merkinnät",
        "viewDetails": "Näytä tiedot",
        "hideDetails": "Piilota tiedot"
      },
      "settings": {
        "title": "Tarkastusasetukset",
        "enabled": "Tarkastusloki käytössä",
        "retentionDays": "Säilytysaika",
        "maxEntries": "Merkintöjen enimmäismäärä",
        "saved": "Tarkastusasetukset tallennettu."
      },
      "retention": {
        "days": "{{days}} pv",
        "forever": "Ikuisesti"
      },
      "categories": {
        "users": "Käyttäjät",
        "modes": "Tilat",
        "zones": "Vyöhykkeet",
        "sensors": "Anturit",
        "sensorAlerts": "Anturihuomautukset",
        "notifications": "Ilmoitukset",
        "notificationTemplates": "Ilmoituspohjat",
        "recipes": "Reseptit",
        "smartArmTriggers": "Älyviritysliipaisimet",
        "sosDuress": "SOS / Pakko",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-hallinta",
        "mqtt": "MQTT",
        "alarmCard": "Hälytyskortti",
        "system": "Järjestelmä",
        "configLock": "Asetuslukko",
        "backupRestore": "Varmuuskopio / palautus",
        "guidedSetup": "Ohjattu asennus",
        "history": "Historia",
        "auditLog": "Asetusten tarkastusloki",
        "deviceCapabilityRegistry": "Laiteominaisuuksien rekisteri",
        "guidedTest": "Suorita ohjattu hälytystesti"
      },
      "actor": {
        "system": "Järjestelmä"
      },
      "details": {
        "action": "Toiminto",
        "method": "Tapa",
        "noFieldChanges": "Tälle merkinnälle ei kirjattu kenttätason muutoksia."
      },
      "sensitive": {
        "changed": "Muuttunut",
        "set": "Asetettu",
        "notSet": "Ei asetettu"
      },
      "summary": {
        "updated": "Asetukset päivitetty",
        "created": "Asetukset luotu",
        "deleted": "Asetukset poistettu",
        "enabled": "Asetukset otettu käyttöön",
        "disabled": "Asetukset poistettu käytöstä",
        "restored": "Asetukset palautettu",
        "exported": "Asetukset viety"
      },
      "errors": {
        "loadFailed": "Tarkastusloki ei latautunut.",
        "exportFailed": "Tarkastuslokin vienti epäonnistui.",
        "purgeFailed": "Tarkastuslokin poisto epäonnistui.",
        "settingsFailed": "Tarkastusasetusten tallennus epäonnistui."
      }
    },
    "deviceCapabilities": {
      "title": "Laiteominaisuuksien rekisteri",
      "description": "Tarkista ohjattavat Home Assistant -entiteetit, rekisteröi luotetut toimintokohteet ja testaa hälytysresepteissä käytettävät toiminnot.",
      "open": "Avaa rekisteri",
      "refresh": "Päivitä ominaisuudet",
      "system": {
        "heading": "Tarkista toimintokohteet",
        "summary": "{{registered}} rekisteröity · {{available}} saatavilla · {{untested}} testaamatta · {{unavailable}} ei saatavilla"
      },
      "summary": {
        "availableEntities": "Saatavilla olevat entiteetit",
        "registeredTargets": "Rekisteröidyt kohteet",
        "untestedTargets": "Testaamattomat kohteet",
        "unavailableTargets": "Ei saatavilla olevat kohteet"
      },
      "sections": {
        "registered": "Rekisteröidyt toimintokohteet",
        "registeredDescription": "Luotetut kohteet, joita RUBISE voi tarjota Resepteissä, ajastuksissa ja hälytysreaktioiden muokkaimissa.",
        "available": "Saatavilla olevat ohjattavat entiteetit",
        "availableDescription": "Home Assistant -entiteetit, joilla on tunnetut turvalliset toiminnot. Tuntemattomia verkkotunnuksia voi silti käyttää manuaalisilla palvelukutsuilla.",
        "manual": "Manuaaliset vaihtoehdot",
        "manualDescription": "Rekisteröi Home Assistant -entiteetti manuaalisesti tai käytä edelleen mukautettuja tapahtumia ja edistyneitä palvelukutsuja."
      },
      "filters": {
        "search": "Haku",
        "domain": "Verkkotunnus",
        "area": "Alue",
        "availableOnly": "Vain saatavilla olevat",
        "registeredOnly": "Vain rekisteröidyt"
      },
      "actions": {
        "registerTarget": "Rekisteröi kohde",
        "editTarget": "Muokkaa kohdetta",
        "deleteTarget": "Poista kohde",
        "test": "Testi",
        "refresh": "Päivitä"
      },
      "fields": {
        "entity": "Entiteetti",
        "friendlyName": "Näyttönimi",
        "category": "Luokka",
        "preferredAction": "Ensisijainen toiminto",
        "defaultParameters": "Oletusparametrit",
        "notes": "Muistiinpanot",
        "lastTested": "Viimeksi testattu"
      },
      "capabilities": {
        "turnOn": "Kytke päälle",
        "turnOff": "Kytke pois",
        "toggle": "Vaihda",
        "activate": "Aktivoi",
        "run": "Suorita",
        "lock": "Lukitse",
        "unlock": "Avaa lukitus",
        "openCover": "Avaa",
        "closeCover": "Sulje",
        "stopCover": "Pysäytä",
        "press": "Paina",
        "volumeSet": "Aseta äänenvoimakkuus",
        "manualService": "Manuaalinen palvelukutsu"
      },
      "capabilityDescriptions": {
        "turn_on": "Kytke entiteetti päälle.",
        "turn_off": "Kytke entiteetti pois.",
        "toggle": "Vaihda entiteetin tilaa.",
        "activate_scene": "Aktivoi skene.",
        "run_script": "Suorita skripti.",
        "lock": "Lukitse lukko-entiteetti.",
        "unlock": "Avaa lukko-entiteetin lukitus.",
        "open_cover": "Avaa kate.",
        "close_cover": "Sulje kate.",
        "stop_cover": "Pysäytä katteen liike.",
        "press_button": "Paina painike-entiteettiä.",
        "volume_set": "Aseta mediasoittimen äänenvoimakkuus.",
        "manual_service": "Käytä edistynyttä Home Assistant -palvelukutsua."
      },
      "parameters": {
        "brightness": "Kirkkaus",
        "brightnessPct": "Kirkkaus",
        "transition": "Siirtymä",
        "duration": "Kesto",
        "tone": "Äänimerkki",
        "volume": "Äänenvoimakkuus"
      },
      "status": {
        "available": "Saatavilla",
        "unavailable": "Ei saatavilla",
        "unknown": "Tuntematon"
      },
      "warnings": {
        "entityUnavailable": "Entiteetti ei saatavilla",
        "entityMissing": "Entiteetti puuttuu",
        "unsupportedAction": "Toimintoa ei tueta",
        "unknownCapability": "Tuntematon ominaisuus",
        "untestedTarget": "Testaamaton kohde",
        "securitySensitiveAction": "Tietoturvan kannalta arkaluonteinen toiminto",
        "loudActionRequiresConfirmation": "Äänekäs toiminto",
        "manualServiceUsed": "Manuaalinen palvelu"
      },
      "test": {
        "title": "Testaa toimintokohde",
        "warningSiren": "Tämä voi aktivoida sireenin tai äänekkään laitteen. Jatketaanko?",
        "warningUnlock": "Lukituksen avaaminen on tietoturvan kannalta arkaluonteista, eikä sitä suositella hälytysautomaatioihin.",
        "confirmRisky": "Tämä toiminto voi olla äänekäs tai tietoturvan kannalta arkaluonteinen. Jatketaanko?",
        "testing": "Testataan...",
        "success": "Testi onnistui",
        "failed": "Testi epäonnistui"
      }
    },
    "escalation": {
      "title": "Eskalointi",
      "description": "Määritä lisäilmoitukset, jos hälytys tai SOS-tapahtuma pysyy ratkaisematta. Oletuskohteille ilmoitetaan heti kuten ennenkin; eskalointikohteisiin otetaan yhteyttä vasta viiveen jälkeen.",
      "enabled": "Ota eskalointi käyttöön",
      "delayValue": "{{seconds}} s viive",
      "delay": {
        "label": "Eskaloi kun on kulunut",
        "default": "Oletus on 600 sekuntia (10 minuuttia). Vähintään 60 sekuntia."
      },
      "targets": "Eskalointikohteet",
      "targetsHelp": "Valitse lisäilmoitusryhmät tai yksittäiset laitteet, joihin otetaan yhteyttä vain eskaloinnin aikana.",
      "targetCount": "{{count}} kohdetta",
      "targetCount_one": "{{count}} kohde",
      "groups": "Ilmoitusryhmät",
      "devices": "Yksittäiset laitteet",
      "severity": "Vakavuus",
      "fireEvent": "Laukaise Home Assistant -tapahtuma",
      "eventName": "Tapahtuman nimi",
      "eventHelp": "Edistyneet automaatiot voivat kuunnella tätä Home Assistant -tapahtumaa.",
      "stopWhenAcknowledged": "Lopeta kuittaukseen",
      "alarm": {
        "title": "Hälytyksen eskalointi",
        "description": "Eskaloi, kun hälytys pysyy lauenneena viiveen jälkeen.",
        "flowHelp": "Tavallisille hälytyskohteille ilmoitetaan heti. Eskalointikohteille ilmoitetaan vain, jos hälytys pysyy aktiivisena viiveen jälkeen."
      },
      "sos": {
        "title": "SOS / Pakko -eskalointi",
        "description": "Eskaloi, kun SOS- tai pakkohälytystapahtuma pysyy aktiivisena viiveen jälkeen.",
        "flowHelp": "Tavallisille SOS-kohteille ilmoitetaan heti. Eskalointikohteille ilmoitetaan vain, jos tapahtuma on yhä aktiivinen viiveen jälkeen."
      },
      "repeat": {
        "enabled": "Toista eskalointi",
        "interval": "Toista joka",
        "maxRepeats": "Toistojen enimmäismäärä",
        "maxRepeatsHelp": "0 tarkoittaa, että toistoa jatketaan, kunnes hälytys tai tapahtuma on ratkaistu."
      },
      "warning": {
        "title": "Käytä eskalointia varoen",
        "body": "Eskalointi voi ilmoittaa lisähenkilöille tai laukaista ulkoisia automaatioita, jos hälytys tai SOS-tapahtuma pysyy ratkaisematta. Testaa työnkulku ja varmista, että vastaanottajat ymmärtävät, mitä viesti tarkoittaa.",
        "silentDuress": "Hiljaisen pakkohälytyksen eskalointi voi paljastaa hätätilan useammille vastaanottajille tai automaatioille. Eskaloi vain luotetuille kohteille.",
        "autoReset": "Nämä tilat palauttavat hälytyksen ennen viiveen päättymistä, joten sitä ei koskaan eskaloida: {modes}. Käytä lyhyempää viivettä tai poista ”Automaattinen palautus aikakatkaisun jälkeen” käytöstä näissä tiloissa."
      },
      "test": {
        "alarmNotification": "Testaa hälytyksen eskalointi-ilmoitus",
        "sosNotification": "Testaa SOS-eskalointi-ilmoitus",
        "event": "Laukaise eskalointitestitapahtuma",
        "success": "Eskalointitesti lähetetty.",
        "failed": "Eskalointitesti epäonnistui."
      },
      "history": {
        "alarmScheduled": "Hälytyksen eskalointi ajastettu",
        "alarmCancelled": "Hälytyksen eskalointi peruttu",
        "alarmSent": "Hälytyksen eskalointi lähetetty",
        "sosScheduled": "SOS-eskalointi ajastettu",
        "sosCancelled": "SOS-eskalointi peruttu",
        "sosSent": "SOS-eskalointi lähetetty"
      },
      "events": {
        "alarmEscalated": "Hälytys eskaloitui",
        "sosEscalated": "SOS eskaloitui"
      },
      "errors": {
        "noTargets": "Valitse eskalointikohteet tai ota Home Assistant -tapahtuma käyttöön.",
        "invalidDelay": "Eskalointiviiveen on oltava vähintään 60 sekuntia.",
        "targetMissing": "Yksi tai useampi eskalointikohde ei ole enää olemassa."
      },
      "people": "Henkilöt"
    },
    "settingsSave": {
      "saved": "Tallennettu",
      "unsaved": "{{count}} tallentamatonta muutosta",
      "unsaved_one": "{{count}} tallentamaton muutos",
      "saving": "Tallennetaan...",
      "discard": "Hylkää",
      "retry": "Yritä uudelleen",
      "failed": "Tallennus epäonnistui",
      "failedWithReason": "Tallennus epäonnistui: {{reason}}",
      "configLockRequired": "Avaus vaaditaan",
      "conflict": "Asetukset muuttuivat muualla. Päivitä ja tarkista ennen tallennusta.",
      "partialFailure": "Joitakin asetuksia ei voitu tallentaa.",
      "reloaded": "Asetukset tallennettu ja päivitetty.",
      "noPendingChanges": "Ei odottavia muutoksia",
      "discardConfirm": "Hylätäänkö {{count}} tallentamatonta muutosta?",
      "discardConfirm_one": "Hylätäänkö {{count}} tallentamaton muutos?",
      "leaveConfirm": "Joidenkin muutosten tallennusta ei ole vielä vahvistettu. Poistutaanko silti?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Toiminta ja historia",
        "description": "Tiivistä toistuvat PIR- tai liikepurskeet yhdeksi luettavaksi toimintajaksoksi Yleiskatsauksessa, Historiassa ja älyhälytyskortissa. Raakat RF Bridge -diagnostiikat ja hälytyksen laukaisun arviointi eivät muutu.",
        "enabled": {
          "label": "Tiivistä toistuva liiketoiminta",
          "description": "Kun käytössä, saman anturin toistuvat liiketapahtumat näytetään yhtenä lyhyenä jaksona monen päällekkäisen rivin sijaan."
        },
        "viewMode": {
          "label": "Oletustoimintanäkymä",
          "description": "Ryhmitelty näkymä pitää tavallisen historian luettavana. Raakanäkymä on edelleen saatavilla toimintarajapinnan kautta parametrilla view=raw."
        }
      },
      "viewModes": {
        "grouped": "Ryhmitellyt jaksot",
        "raw": "Raakatapahtumat"
      },
      "types": {
        "pir": "PIR-liike",
        "motion": "Liike",
        "door": "Ovi",
        "contact": "Kontakti",
        "window": "Ikkuna",
        "generic": "Yleinen toiminta"
      },
      "typeHelp": {
        "pir": "Oletuksena käytössä tavallisille PIR-purskeille.",
        "motion": "Oletuksena käytössä liiketyyppisille tapahtumille.",
        "door": "Oletuksena pois käytöstä, jotta avaus- ja sulkemishistoria pysyy tarkkana.",
        "contact": "Oletuksena pois käytöstä, jotta kontaktisiirtymät pysyvät tarkkoina.",
        "window": "Oletuksena pois käytöstä, jotta ikkunan avaus- ja sulkemishistoria pysyy tarkkana.",
        "generic": "Oletuksena pois käytöstä tuntemattomalle tai sekalaiselle toiminnalle."
      },
      "fields": {
        "gapSeconds": "Aloita uusi jakso, kun on kulunut",
        "gapSecondsHelp": "Jos sama anturi raportoi uudelleen näin monen sekunnin jälkeen, näytä se uutena toimintarivinä.",
        "maxSessionSeconds": "Ryhmitellyn jakson enimmäiskesto",
        "maxSessionSecondsHelp": "Pisin aika, jonka yksi tiivistetty jakso voi kattaa, ennen kuin myöhemmät tapahtumat aloittavat uuden jakson."
      },
      "sensor": {
        "title": "Toiminnan yhdistäminen",
        "description": "Ohita toiminnan ryhmittely vain tämän anturin osalta. Hälytyksen laukaisu käyttää silti ensimmäistä tapahtumaa välittömästi.",
        "modes": {
          "default": "Käytä järjestelmän oletusta",
          "enabled": "Ryhmitä tämä anturi aina",
          "disabled": "Älä koskaan ryhmitä tätä anturia"
        }
      },
      "card": {
        "repeatCount": "{{count}} tapahtumaa",
        "repeatCount_one": "{{count}} tapahtuma"
      },
      "history": {
        "session": "Toimintajakso",
        "sessionSummary": "{{count}} raakatapahtumaa {{seconds}} s aikana",
        "sessionSummary_one": "{{count}} raakatapahtuma {{seconds}} s aikana",
        "started": "Alkoi",
        "ended": "Päättyi"
      },
      "defaults": {
        "title": "Oletusryhmittelykäytäntö",
        "description": "Näitä ajoituksia käyttää jokainen toimintatyyppi, joka on asetettu käyttämään oletuskäytäntöä."
      },
      "overrides": {
        "title": "Anturityyppien käytännöt",
        "description": "Valitse, mitkä toimintatyypit ryhmitellään. Avaa rivi vain, kun kyseinen tyyppi tarvitsee mukautetun ajoituksen.",
        "effectiveTiming": "{{gap}} s väli · {{max}} s enintään"
      },
      "status": {
        "enabled": "Käytössä",
        "disabled": "Pois käytöstä",
        "default": "Käyttää oletusta",
        "custom": "Mukautettu ajoitus"
      },
      "override": {
        "edit": "Muokkaa",
        "close": "Sulje",
        "done": "Valmis",
        "reset": "Palauta oletus",
        "policy": "Käytäntö",
        "defaultDescription": "Tämä tyyppi käyttää yleistä oletusta: {{gap}} s ennen uutta jaksoa ja {{max}} s jakson enimmäiskesto.",
        "disabledDescription": "Tämä toimintatyyppi pysyy tarkkana eikä sitä ryhmitellä.",
        "modes": {
          "default": "Käytä oletusta",
          "custom": "Mukautettu",
          "disabled": "Pois käytöstä"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Päällä",
        "action": "? Ohje",
        "close": "Sulje ohje",
        "open": {
          "zones": "Avaa Vyöhykkeet",
          "modes": "Avaa Tilat",
          "system": "Avaa Järjestelmä",
          "devices": "Avaa Laitteet",
          "sensors": "Avaa Anturit",
          "alarm_card": "Avaa Hälytyskortti",
          "esphome_manager": "Avaa ESPHome-hallinta",
          "notifications": "Avaa Ilmoitukset",
          "sos": "Avaa SOS / Pakko",
          "mqtt_manager": "Avaa MQTT-hallinta"
        },
        "related": "Liittyvät asetukset",
        "currentSnapshot": "Nykyisten asetusten yhteenveto",
        "readOnly": "Tämä opas on vain luku -tilassa. Sen avaaminen ei lähetä tai viivästytä asetusmuutoksia.",
        "contents": "Ohjeen sisältö",
        "off": "Pois"
      },
      "users": {
        "snapshot": {
          "total": "Käyttäjät",
          "lockout": "PIN-lukitus",
          "enabled": "Käytössä olevat käyttäjät",
          "temporary": "Tilapäisen pääsyn ajastukset"
        },
        "title": "Käyttäjien ohje",
        "sections": {
          "troubleshooting": {
            "title": "Vianmääritys",
            "bullet1": "PIN hylätty: varmista oikea käyttäjän PIN, tilapäinen ikkuna ja nykyinen lukituksen tila.",
            "bullet3": "Sormenjälki tai RFID puuttuu: varmista, että hallittu ESPHome-laite ja rekisteröintipalvelu ovat saatavilla.",
            "body": "Kun pääsy evätään, tarkista tili, ajastus, rooli, tunniste, lukija ja lukituksen tila tässä järjestyksessä.",
            "bullet5": "Odottamaton pääsy: poista käyttäjä ensin käytöstä ja tarkista sitten jokainen tunniste ja viimeaikainen toiminta, ennen kuin otat mitään uudelleen käyttöön.",
            "bullet2": "Tagi ohitettu: varmista, että rekisteröinti valmistui, alias on käytössä ja määritetty lukija vastaanotti ei-retained-luvun.",
            "bullet4": "Toiminto evätty tunnistuksen jälkeen: tunniste toimi, mutta käyttäjän rooli tai sallittujen toimintojen käytäntö ei sallinut pyydettyä toimintoa."
          },
          "testing": {
            "title": "Testaa pääsy turvallisesti",
            "bullet1": "Varmista, että käyttäjä on käytössä ja tilapäisen pääsyn tila on Aktiivinen tai Rajoittamaton.",
            "bullet4": "Peruuta testitunniste validoinnin jälkeen, kun sitä ei ole tarkoitettu jatkuvaan käyttöön.",
            "bullet2": "Viritä vähäriskinen testitila ja varmista sitten, että odotettu käyttäjä voi poistaa virityksen, kun hänen roolinsa sen sallii.",
            "bullet3": "Testaa yksi tunniste kerrallaan ja tarkista käyttäjätoiminta tai diagnostiikka ratkaistun identiteetin osalta.",
            "warning": "Älä testaa lukitusta, pakkoa tai SOS-käyttäytymistä varoittamatta muita ihmisiä, jotka voivat saada hätäilmoituksia.",
            "body": "Testaa uudet käyttäjät ja tunnisteet, kun hälytyksen viritys on poistettu ja toinen ylläpitäjän hallitsema virityksen poistotapa on käytettävissä."
          },
          "roles": {
            "title": "Roolit ja oikeudet",
            "bullet2": "Käyttäjä: viritys ja virityksen poisto hyväksyttyjen RUBISE-ohjauspolkujen kautta.",
            "body": "Ylläpitäjä-, Käyttäjä- ja Vieras-roolit ovat tarkoituksella eri valtuuksilla. Ylläpitäjäprofiilit voivat muuttaa jokaista asetusta ja avata asetukset sovelluksesta. Päivittäiseen käyttöön määritä Käyttäjä-profiili.",
            "warning": "Valitse pienin rooli, joka vielä tukee henkilön tavallista rutiinia.",
            "bullet1": "Ylläpitäjä: viritys, virityksen poisto, PIN-koodien vaihto ja suojattujen ajoitusasetusten määritys.",
            "bullet3": "Vieras: vain viritys. Vieras ei voi poistaa virityksen, ellei roolia tai toteutusta muuteta tulevalla nimenomaisella käytännöllä.",
            "example": "Esimerkki: kotitalouden jäsen, joka käyttää hälytystä normaalisti, käyttää Käyttäjä-roolia. Lyhytaikainen vieras, jonka tulee vain turvata kiinteistö, voi käyttää Vieras-roolia."
          },
          "examples": {
            "title": "Yleisiä asennusmalleja",
            "bullet3": "Lyhyt vierailu: Vieras-rooli rajatulla tilapäisen pääsyn ikkunalla.",
            "body": "Rakenna pääsy ihmisten ja vastuiden ympärille, ei laitteiden.",
            "bullet1": "Pääasiallinen asukas: Käyttäjä-rooli, yksilöllinen PIN ja valinnainen henkilökohtainen tagi tai sormenjälki.",
            "bullet2": "Järjestelmän ylläpitäjä: Ylläpitäjä-rooli vahvalla PIN-koodilla, jota käytetään vain suojattuun asetusten muutokseen.",
            "bullet4": "Kadonnut tagi: peruuta tai poista kyseinen alias ja rekisteröi sitten korvaava muuttamatta käyttäjän PIN-koodia.",
            "example": "Kun yksi tunniste katoaa, poista vain kyseinen tunniste, ellei kaiken henkilön pääsyn pitäisi loppua."
          },
          "temporary": {
            "title": "Tilapäinen ja vanheneva pääsy",
            "bullet2": "Päättymisaika vaaditaan, kun tilapäinen pääsy on käytössä.",
            "bullet3": "Valinnaiset alku-, vanhenemista edeltävät ja vanhenemisilmoitukset käyttävät tavallista ilmoitusten reititystä.",
            "bullet1": "Ajat tallennetaan turvallisesti ja näytetään määritetyllä Home Assistantin aikavyöhykkeellä ja RUBISEn kellomuodossa.",
            "example": "Esimerkki: luo Vieras, jonka pääsy alkaa ennen suunniteltua vierailua ja vanhenee pian sen jälkeen. Testaa tunniste, kun ikkuna on aktiivinen.",
            "body": "Tilapäinen pääsy lisää käyttäjälle alku- ja loppuikkunan luomatta erillistä hälytysmoottoria. Ennen ikkunaa pääsy on ajastettu; sen aikana tunnisteet toimivat normaalisti; sen jälkeen valtuutus evätään."
          },
          "overview": {
            "title": "Miten käyttäjät ja valtuutus toimivat",
            "bullet1": "Käytä yhtä käyttäjää henkilöä kohden, jotta toiminta ja pääsypäätökset pysyvät ymmärrettävinä.",
            "bullet3": "Suojattujen käyttäjäasetusten muutokset noudattavat olemassa olevaa Asetuslukon käytäntöä.",
            "bullet2": "Käytä kuvaavia nimiä, mutta älä koskaan sijoita PIN-koodia tai raakaa tunnisteen arvoa nimeen tai nimikkeeseen.",
            "body2": "Käyttäjän poistaminen käytöstä estää jokaisen kyseiseen käyttäjään liitetyn tunnisteen. Tunniste ei koskaan anna enempää oikeuksia kuin sen omistajalla on.",
            "body": "RUBISE-käyttäjä edustaa yhtä henkilöä tai pääsyidentiteettiä. Rooli määrittää sallitut hälytystoiminnot, ja jokainen PIN, tagi, RFID-tunniste tai sormenjälki osoittaa, mikä käyttäjä pyytää toimintoa."
          },
          "lockout": {
            "title": "PIN-lukitus ja epäonnistuneet yritykset",
            "bullet3": "Tunnistelukijan hylkäys pidetään erillään PIN-virheiden kirjanpidosta.",
            "bullet1": "Onnistunut PIN-todennus nollaa kertyneen lukituksen eskalointitilan.",
            "bullet2": "Tyhjät tai virheelliset numeeriset asetukset hylätään sen sijaan, että ne hiljaa korvaisivat tallennetut arvot.",
            "warning": "Älä poista lukitusta käytöstä pelkästään testauksen helpottamiseksi. Käytä erillistä testikäyttäjää ja varmista tallennettu PIN.",
            "body": "PIN-lukitus hidastaa toistuvia virheellisiä PIN-yrityksiä. Määritetyn epäonnistumisrajan jälkeen RUBISE estää PIN-todennuksen alkuperäisen keston ajaksi; myöhemmät lukitukset pitenevät eskalointikertoimella."
          },
          "credentials": {
            "title": "PIN-koodit, tagit, RFID ja sormenjäljet",
            "bullet2": "RFID- ja sormenjälkirekisteröinti käyttää valittua hallittua ESPHome-paneelia, kun se on tuettu.",
            "warning": "Varmista rekisteröintipaneelissa näytetty lukija ja käyttäjä, ennen kuin hyväksyt uuden tunnisteen.",
            "bullet1": "Tagin rekisteröinti vaatii odotetun lukijan ja täsmäävät varmistusluvut ennen vahvistusta.",
            "bullet3": "Yhden tunnisteen poistaminen käytöstä tai peruuttaminen ei automaattisesti poista käyttäjää tai hänen muita tunnisteitaan käytöstä.",
            "bullet4": "Tuntemattomat lukijat, tuntemattomat tunnisteet ja hylätyt retained MQTT -luvut eivät lasketa epäonnistuneiksi PIN-yrityksiksi.",
            "example": "Esimerkki: yhdellä käyttäjällä voi olla PIN näppäimistölle ja tagialias seinälukijalle. Molemmat ratkeavat samoihin oikeuksiin ja käyttäjän toimintaidentiteettiin.",
            "body": "RUBISE varmentaa PIN-koodin, eikä sitä näytetä tallennuksen jälkeen. Tagit ja laitteistotunnisteet tallennetaan suojattuina identiteetteinä tai peitettyinä aliaksina, ei paljastettuina raaka-arvoina."
          }
        },
        "intro": "Ymmärrä roolit, PIN-koodit, tilapäinen pääsy ja tunnisteet, jotka tunnistavat ihmiset RUBISE Home Alarmille.",
        "safetyNote": "Tunnisteet valtuuttavat hälytystoimintoja. Poista tili tai tunniste käytöstä välittömästi, kun pääsyn pitää loppua; älä jaa ylläpitäjän PIN-koodeja."
      },
      "modes": {
        "title": "Tilojen ohje",
        "snapshot": {
          "zones": "Nimetyt vyöhykkeet",
          "enabled": "Käytössä olevat tilat",
          "sensors": "Tunnetut anturit",
          "total": "Tuetut tilat"
        },
        "sections": {
          "troubleshooting": {
            "title": "Vianmääritys",
            "bullet3": "Väärä viive: tarkista vyöhykekohtainen ohitus ennen tilan laajuista sisääntuloviivettä.",
            "bullet5": "Uusi vyöhyke odottamatta aktiivinen: tallenna nimenomainen vyöhykeasetus jokaiseen vaikutuksen alaiseen tilaan.",
            "body": "Kun tila toimii odottamattomasti, vertaa anturin, vyöhykkeen, poikkeuksen ja ajoituksen kerroksia.",
            "bullet4": "Hälytys nollautui odottamatta: tarkista, onko automaattinen laukaisun nollaus käytössä, ja sen aikakatkaisu.",
            "bullet1": "Tila puuttuu: varmista, että se on käytössä; piilotetut käytöstä poistetut tilat voidaan myös sulkea pois käyttöliittymäasetuksilla.",
            "bullet2": "Anturi ei laukaissut: varmista, että anturi on käytössä, ei vain huomautus, ei suljettu pois ja aktiivisessa vyöhykkeessä."
          },
          "testing": {
            "title": "Testaa tila turvallisesti",
            "bullet4": "Poista viritys sisääntuloviiveen aikana ja varmista, ettei Lauennut-tapahtumaa seuraa.",
            "bullet1": "Varmista, että tila on käytössä, ja merkitse muistiin sen poistumis-, sisääntulo- ja vyöhykekohtaiset viiveet.",
            "warning": "Varoita kotitalouden jäseniä ja poista sireenitoiminnot käytöstä, kun tarvitaan hiljainen testi.",
            "body": "Käytä hallittua läpikäyntiä niin, että ilmoitukset ja tunnettu virityksen poiston tunniste ovat käytettävissä.",
            "bullet2": "Viritä tila ja varmista, että Viritetään-lasku päättyy ennen kuin suojattu tila ilmestyy.",
            "bullet3": "Aktivoi yksi anturi jokaisesta aktiivisesta vyöhykkeestä ja varmista odotettu Odottaa- tai Lauennut-käyttäytyminen.",
            "bullet5": "Tarkista Hälytyshistoriasta ja Ilmoitushistoriasta erilliset sisääntuloviiveen ja laukaisun elinkaaritapahtumat."
          },
          "overview": {
            "title": "Mitä viritystila ohjaa",
            "bullet1": "Käytöstä poistetut tilat pysyvät määritettyinä, mutta eivät voi aloittaa uutta viritysvaihetta.",
            "bullet3": "Jo viritetty hälytys on poistettava virityksestä, ennen kuin toinen tila voidaan valita.",
            "bullet2": "Nolla poistumisviive virittää heti; positiivinen viive siirtyy ensin Viritetään-tilaan.",
            "body2": "Vakaa tekninen tila-avain ei muutu, kun mukautat näyttönimikettä, joten automaatiot ja tallennetut viittaukset pysyvät yhteensopivina.",
            "body": "Viritystila on tallennettu suojauskäytäntö. Se ohjaa, onko tila käytettävissä, sen näyttönimikettä, mitkä vyöhykkeet osallistuvat, mitkä anturit suljetaan pois ja miten poistumis-, sisääntulo- ja laukaisuajoitus toimii."
          },
          "zones": {
            "title": "Vyöhykkeet ja anturipoikkeukset",
            "bullet4": "Anturin sulkeminen pois ohittaa sen aktiivisen vyöhykkeen kyseisessä tilassa.",
            "bullet3": "Vyöhykkeen poistaminen käytöstä estää sen jäsenanturien laukaisun kyseisessä tilassa.",
            "bullet2": "Määrittämätön on todellinen käytäntöryhmä antureille, jotka eivät ole nimetyssä vyöhykkeessä.",
            "bullet1": "Vyöhykettä, jota ei ole vielä tallennettu vanhempaan tila-asetukseen, käsitellään oletuksena aktiivisena.",
            "warning": "Kun olet lisännyt, siirtänyt, nimennyt uudelleen tai poistanut vyöhykkeitä, avaa jokainen käytössä oleva tila ja varmista vyöhykkeiden jäsenyys ja viiveet.",
            "body": "Vyöhykkeet ovat laajoja suojausryhmiä. Anturipoikkeukset ovat kapeita poikkeuksia yhden tilan sisällä. Käytä vyöhykkeitä tavalliseen rakenteeseen ja poikkeuksia vain tarkoituksellisiin anturikohtaisiin eroihin."
          },
          "examples": {
            "title": "Tilaesimerkkejä ja reunatapauksia",
            "bullet3": "Yö: valitut alakerran liiketunnistimet suljettu pois, kun ulkoiset aukot pysyvät aktiivisina.",
            "bullet1": "Kotona: sisäänkäynti ja ulkokehä aktiivisia, sisätilojen liike ei-aktiivinen, sisäänkäyntiovi viivästetty.",
            "bullet2": "Poissa: sisäänkäynti, ulkokehä ja sisätilat aktiivisia, ja poistumiseen riittävästi aikaa.",
            "body": "Käsittele jokaista tilaa itsenäisenä tarkistuslistana sen sijaan, että olettaisit yhden tilan perivän toisen.",
            "bullet4": "Avoin anturi virityshetkellä: tavallinen viritysvalidointi voi estää tai raportoida tilan nykyisen käytännön mukaan.",
            "example": "Uuteen vyöhykkeeseen siirretty anturi voi muuttua aktiiviseksi tiloissa, joissa kyseisellä vyöhykkeellä ei vielä ole tallennettua asetusta. Tarkista tila sen sijaan, että luottaisit vanhaan vyöhykemääritykseen."
          },
          "evaluation": {
            "title": "Miten anturitapahtumat arvioidaan",
            "bullet2": "Tilan poikkeuksiin lueteltu anturi ohitetaan kyseisessä tilassa.",
            "bullet1": "Hallitun anturin on oltava käytössä ja kelvollinen hälytyksen laukaisuun.",
            "bullet5": "Kaksoiskappale tai myöhempi tapahtuma ei voi ohittaa kanonisia hälytyksen tilasääntöjä.",
            "bullet3": "Anturin nimetyn vyöhykkeen, tai Määrittämätön, jos sillä ei ole, on oltava aktiivinen tilassa.",
            "bullet4": "Vyöhykkeen ajoituksen ohitus otetaan käyttöön; muuten käytetään tilan laukaisutyyppiä ja sisääntuloviivettä.",
            "body": "RUBISE arvioi hallitun anturitapahtuman kiinteässä järjestyksessä ennen sisääntuloviiveen tai laukaisun aloittamista.",
            "example": "Esimerkki: käytössä oleva ovianturi aktiivisessa Sisäänkäynti-vyöhykkeessä, jolla on 30 sekunnin mukautettu vyöhykeviive, aloittaa Odottaa-tilan 30 sekunniksi, vaikka tilan oletus olisi välitön."
          },
          "settings": {
            "title": "Nimikkeet, viiveet ja laukaisukäyttäytyminen",
            "bullet1": "Välitön laukaisukäyttäytyminen ei käytä sisääntulovaroitusta kyseiselle vyöhykkeelle.",
            "bullet3": "Kun automaattinen nollaus on pois, Lauennut pysyy aktiivisena, kunnes valtuutettu poistaa virityksen.",
            "bullet4": "Vyöhykekohtainen ajoitus voi käyttää tilan oletusta, pakottaa välittömän käyttäytymisen tai määrittää mukautetun viiveen.",
            "bullet2": "Sisääntuloviiveen käyttäytyminen alkaa tilasta Odottaa ja laukeaa vain, jos virityksen poisto ei tapahdu ajoissa.",
            "warning": "Lyhyt sisääntuloviive lyhentää vasteaikaa. Pitkä viive jättää enemmän aikaa, ennen kuin hälytys laueaa täysin.",
            "body": "Poistumisviive ohjaa, kuinka kauan virittäminen odottaa. Sisääntuloviive ohjaa varoitusaikaa, ennen kuin suojattu tapahtuma muuttuu laukaisuksi. Laukaisun aikakatkaisu koskee vain, kun automaattinen laukaisun nollaus on käytössä."
          },
          "types": {
            "title": "Kotona, Poissa, Yö, Loma ja Mukautettu ohitus",
            "bullet3": "Viritä yö voidaan räätälöidä nukkumatiloille ja yöaikaiselle sisäänkäyntikäyttäytymiselle.",
            "warning": "Tilojen nimet ovat vain ohjeellisia. Tarkista jokaisen tilakortin näyttämät aktiiviset vyöhykkeet.",
            "bullet4": "Viritä loma voi käyttää tiukempaa tai pidempikestoista suojausta tyhjälle kiinteistölle.",
            "bullet1": "Viritä kotona suojaa yleensä sisäänkäynnit ja ulkokehän anturit, kun ihmiset ovat sisällä.",
            "bullet5": "Viritä mukautettu ohitus on lisäksi nimenomainen käytäntö, ei automaattinen tilapäinen poikkeus.",
            "bullet2": "Viritä poissa sisältää yleensä sisätilojen liiketunnistimet sekä sisäänkäynnit ja ulkokehän anturit.",
            "body": "RUBISE tukee viittä vakaata tilaa: Viritä kotona, Viritä poissa, Viritä yö, Viritä loma ja Viritä mukautettu ohitus. Niiden nimet kuvaavat aiottua käyttöä, mutta todellinen suojaus tulee tallennetuista vyöhyke- ja ajoitusasetuksistasi."
          }
        },
        "intro": "Opi, miten kukin viritystila valitsee vyöhykkeet, viiveet ja anturipoikkeukset ennen kuin hälytys voi laueta.",
        "safetyNote": "Tilamuutokset vaikuttavat tuleviin viritys- ja laukaisupäätöksiin. Testaa muutokset, kun hälytyksen viritys on poistettu, ja varmista jokainen suojattu sisäänkäynti, ennen kuin luotat niihin."
      },
      "zones": {
        "title": "Vyöhykkeiden ohje",
        "snapshot": {
          "named": "Nimetyt vyöhykkeet",
          "empty": "Tyhjät vyöhykkeet",
          "assigned": "Määritetyt anturit",
          "unassigned": "Määrittämättömät anturit"
        },
        "sections": {
          "overview": {
            "title": "Mitä vyöhykkeet tekevät",
            "bullet2": "Vyöhyke voi olla tyhjä, kun laitteita suunnitellaan tai vaihdetaan.",
            "bullet3": "Anturihuomautukset ja vain huomautus -lähteet ovat erillään tavallisesta vyöhykkeen laukaisuarvioinnista.",
            "body2": "Vyöhykkeiden nimet ovat ihmisiä varten; RUBISE säilyttää vakaan sisäisen vyöhyke-avaimen, kun nimeät olemassa olevan vyöhykkeen uudelleen.",
            "bullet1": "Käytä vyöhykkeitä, jotka vastaavat suojauskäyttäytymistä, kuten Sisäänkäynti, Ulkokehä, Sisätila tai kerros tai alue.",
            "body": "Vyöhyke ryhmittelee hallitut hälytysanturit, jotta jokainen tila voi ottaa ryhmän käyttöön ja soveltaa yhtä ajoituskäytäntöä. Anturi voi kuulua useampaan nimettyyn vyöhykkeeseen."
          },
          "troubleshooting": {
            "title": "Vianmääritys",
            "bullet1": "Anturi puuttuu: varmista, että se on olemassa ja käytössä Antureissa, ennen kuin määrität sen.",
            "bullet5": "Samannäköiset nimet: vertaa hallittuja anturitunnuksia Antureissa, ennen kuin muutat jäsenyyttä.",
            "bullet3": "Poistettu vyöhyke vaikuttaa yhä tilan yhteenvetoon: avaa ja tallenna tila poistaaksesi tai korvataksesi vanhentuneet ajoitusviittaukset.",
            "bullet4": "Anturi laukeaa, vaikka sen luultiin olevan suojaamaton: tarkista kohdevyöhyke tai Määrittämättömän käytäntö ja tilan poikkeukset.",
            "bullet2": "Anturi näkyy useassa käytännössä: tarkista kaikki sen tavalliset vyöhykejäsenyydet ja nykyisen tilan aktiiviset vyöhykkeet.",
            "body": "Kun anturi näkyy väärässä käytännössä, aloita sen hallitusta anturitunnuksesta, tarkista jokainen sen sisältävä tavallinen vyöhyke ja katso sitten, mitkä niistä ovat tilassa aktiivisia."
          },
          "unassigned": {
            "title": "Määrittämättömät anturit",
            "bullet1": "Jokainen tila voi suojata tai ohittaa Määrittämättömän erikseen.",
            "bullet2": "Kun nimetty vyöhyke poistetaan, sen anturit, joilla ei ole muuta vyöhykettä, siirtyvät automaattisesti Määrittämättömään.",
            "bullet3": "Uudet anturit pysyvät Määrittämättöminä, kunnes sijoitat ne tarkoituksella nimettyyn vyöhykkeeseen.",
            "warning": "Älä oleta, että määrittämätön anturi ohitetaan. Tilan oletuskäytäntö voi suojata Määrittämättömän.",
            "body": "Määrittämätön on laskettu ryhmä hallittuja antureita, jotka eivät kuulu mihinkään nimettyyn vyöhykkeeseen. Se ei ole tallennettu vyöhyke, jonka voisi nimetä uudelleen tai poistaa."
          },
          "testing": {
            "title": "Testaa vyöhykemuutokset turvallisesti",
            "bullet1": "Laajenna jokainen vyöhyke ja varmista, että siinä ovat odottamasi anturit.",
            "bullet3": "Avaa jokainen käytössä oleva tila ja varmista aktiiviset vyöhykkeet ja vyöhykekohtaiset viiveet.",
            "bullet2": "Tarkista Määrittämättömät-luettelosta poiston tai keskeneräisen muokkauksen siirtämät anturit.",
            "bullet4": "Viritä hallittu testitila ja aktivoi yksi edustava anturi jokaisesta muuttuneesta vyöhykkeestä.",
            "bullet5": "Varmista odotettu sisääntuloviive tai välitön laukaisu ja poista sitten viritys valtuutetulla tunnisteella.",
            "body": "Kun olet muokannut vyöhykkeitä, varmista syntyvä käytäntö sekä Vyöhykkeet- että Tilat-sivuilta, ennen kuin viritä normaalisti."
          },
          "membership": {
            "title": "Lisää, nimeä uudelleen, siirrä ja poista",
            "bullet3": "Poistaminen poistaa nimetyn vyöhykkeen. Anturit, joilla ei ole muuta vyöhykettä, jäävät Määrittämättömiksi.",
            "bullet1": "Uudelleennimeäminen säilyttää olemassa olevan sisäisen vyöhyke-avaimen ja anturijäsenyyden.",
            "bullet4": "Vyöhykkeen poistaminen ei poista sen antureita tai niiden toimintahistoriaa.",
            "bullet2": "Anturin siirtäminen muuttaa sitä, mikä vyöhykekäytäntö ja vyöhykekohtainen viive koskee tulevia tapahtumia.",
            "warning": "Nykyinen poisto ei automaattisesti kirjoita uudelleen jokaista tallennettua tilan viiveviittausta. Tarkista ja tallenna vaikutuksen alaiset tilat poiston jälkeen.",
            "body": "Kun lisäät vyöhykkeen tai muokkaat sitä, määrität, mitkä anturit siihen kuuluvat. Valitut anturit pysyvät myös muissa nimetyissä vyöhykkeissä, joihin ne kuuluvat."
          },
          "modeImpact": {
            "title": "Miten vyöhykemuutokset vaikuttavat tiloihin",
            "bullet3": "Uudelleennimetty vyöhyke säilyttää käytäntönsä, koska sisäinen avain ei muutu.",
            "bullet2": "Vasta luotua vyöhykettä, jolla ei ole nimenomaista vanhempaa tila-asetusta, käsitellään aktiivisena.",
            "bullet4": "Poistettu vyöhyke katoaa Vyöhykkeet-käyttöliittymästä; sen anturit, joilla ei ole muuta vyöhykettä, noudattavat Määrittämättömän käytäntöä.",
            "bullet1": "Toiseen vyöhykkeeseen siirretty anturi noudattaa heti kohdevyöhykkeen tilakäytäntöä.",
            "example": "Esimerkki: sisätilan liiketunnistimen siirtäminen Sisäänkäyntiin voi antaa sille sisääntuloviiveen Poissa-tilassa, jos Sisäänkäynnillä on viivästetty ohitus.",
            "body": "Tilat tallentavat aktiiviset vyöhykevalinnat ja valinnaiset viiveet vakaalla vyöhyke-avaimella. Jäsenyyden muuttaminen voi siksi muuttaa suojausta muuttamatta itse tilakorttia."
          },
          "behavior": {
            "title": "Aina päällä ja kahden anturin vahvistus",
            "body": "Jokaisella vyöhykkeellä on kaksi valinnaista käyttäytymistä vyöhykedialogin kohdassa Vyöhykkeen käyttäytyminen.",
            "bullet1": "Aina päällä (24 tuntia): vyöhykkeen anturit laukaisevat hälytyksen heti jokaisessa tilassa, myös tilassa Viritys poistettu sekä poistumis- tai sisääntuloviiveiden aikana. Mikään tila, poikkeus tai avoimen anturin ohitus ei voi vaientaa niitä.",
            "bullet2": "Käytä Aina päällä -asetusta kaasu-, vesi- tai peukalointiantureille, joiden on soitettava sireeniä. Ilman sitä nämä anturit lähettävät vain Anturihuomautuksensa, kun hälytyksen viritys on poistettu.",
            "bullet3": "Vaatii toisen anturin: yksittäinen laukeaminen ei laukaise hälytystä. Toisenkin saman vyöhykkeen anturin on laukettava ikkunan sisällä (10–600 sekuntia). Vahvistamaton laukeaminen kirjataan vain historiaan.",
            "bullet4": "Vahvistus vaatii vähintään kaksi anturia, eikä sitä voi yhdistää Aina päällä -asetukseen. Anturi, joka on myös vyöhykkeessä ilman vahvistusta, laukaisee silti omillaan.",
            "warning": "Aina päällä -vyöhyke hälyttää yötä päivää, myös kun olet kotona ja viritys on poistettu. Yksittäinen ovikontakti vahvistusvyöhykkeessä ei koskaan laukaise hälytystä itsestään."
          },
          "examples": {
            "title": "Käytännön asettelut ja reunatapaukset",
            "bullet1": "Sisäänkäynti: tavalliseen saapumiseen käytetyt ovet, usein sisääntuloviiveellä.",
            "bullet2": "Ulkokehä: ikkunat ja ulkoiset aukot, jotka voivat laukaista välittömästi.",
            "bullet3": "Sisätila: liiketunnistimet, jotka ovat yleensä aktiivisia tilassa Poissa ja ei-aktiivisia tilassa Kotona.",
            "bullet4": "Määrittämätön: väliaikainen säilytysalue, joka on silti tarkistettava jokaisessa tilassa.",
            "body": "Suosi pientä määrää käyttäytymiseen perustuvia vyöhykkeitä useiden samanlaisilla käytännöillä varustettujen huoneiden sijaan.",
            "example": "Jos yksi ikkuna tarvitsee erilaista käyttäytymistä kuin muu Ulkokehä, käytä tilan anturipoikkeusta tai erillistä vyöhykettä vain, kun ero on tarkoituksellinen ja ylläpidetty."
          }
        },
        "intro": "Järjestä hallitut anturit nimettyihin suojausryhmiin ja ymmärrä, miten vyöhykemuutokset vaikuttavat viritettyihin tiloihin.",
        "safetyNote": "Vyöhykkeet järjestävät hälytyspäätöksiä; ne eivät korvaa anturin käyttöönottoa, tilapoikkeuksia tai tilakohtaista ajoitusta.",
        "modeReviewWarning": "Tärkeää: tarkista jokainen käytössä oleva tila vyöhykkeen jäsenyyden, nimen tai poiston muutoksen jälkeen. Uuden tai määrittämättömän vyöhykkeen käytäntö voi olla oletuksena aktiivinen, ja poistetun vyöhykkeen ajoitusviittaukset voivat jäädä tallennettuun tilatietoon, kunnes tila päivitetään."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Varoitus",
          "critical": "Kriittinen",
          "emergency": "Hätä"
        },
        "snapshot": {
          "total": "Säännöt",
          "enabled": "Käytössä olevat säännöt",
          "recent": "Viimeaikaiset huomautukset",
          "disabled": "Pois käytöstä olevat säännöt",
          "scheduled": "Ajastetut säännöt",
          "severity": "Oletusvakavuus"
        },
        "related": {
          "rules": "Avaa Säännöt",
          "zones": "Avaa Vyöhykkeet",
          "sensors": "Avaa Anturit",
          "recent": "Avaa Viimeaikaiset huomautukset",
          "notifications": "Avaa Ilmoitukset",
          "messageEditor": "Avaa Viestieditori",
          "history": "Avaa Ilmoitushistoria",
          "settings": "Avaa Anturihuomautusten asetukset"
        },
        "sections": {
          "tutorials": {
            "title": "12. Opastukset",
            "bullet1": "Varmista, että Testaa näkyy Ilmoitushistoriassa.",
            "bullet3": "Toista jäähtymisajan sisällä ja varmista, ettei toista huomautusta lähetetä.",
            "bullet4": "Käytä lyhyttä väliaikaista ajastusikkunaa varmistaaksesi käyttäytymisen ikkunan sisä- ja ulkopuolella.",
            "bullet2": "Varmista, että todellinen aktivointi näkyy sekä Ilmoitushistoriassa että Viimeaikaisissa huomautuksissa.",
            "example": "Postilaatikon kontaktille valitse kontaktilähde, Info-vakavuus, Aina, yksi henkilökohtainen laite ja tyhjennä ilmoitus pois.",
            "body": "Aloita yhdellä vähäriskisellä lähteellä ja yhdellä tunnetulla laitteella. Tallenna aina aktiivinen Info-sääntö lyhyellä jäähtymisajalla, käytä Testaa ja tee sitten yksi todellinen aktivointi, kun hälytyksen viritys on poistettu."
          },
          "edgeCases": {
            "title": "14. Reunatapaukset",
            "bullet1": "Käytöstä poistetut tai ei saatavilla olevat lähteet eivät tuota huomautusta tai muuta hälytyksen tilaa.",
            "bullet2": "Vyöhykkeen jäsenyyden muutokset tulevat voimaan ajon aikana; tyhjät tai poistetut vyöhykkeet eivät voi laueta.",
            "bullet3": "Poistettu kohde tai tyhjä ryhmä voi jättää ilman käytössä olevaa kohdetta, jolloin lähetystä ei väitetä tehdyn.",
            "warning": "Viritetty hälytys voi itsenäisesti käsitellä samaa lähdettä tavallisen tilakäytäntönsä mukaan.",
            "bullet4": "Ilmoituksen epäonnistuminen ei koskaan muuta hälytyksen tilaa, ja muita ratkaistuja laitteita yritetään edelleen peräkkäin.",
            "bullet5": "Säännöt, asetukset, Viimeaikaiset huomautukset ja jäähtymisajan aikaleimat tallennetaan Anturihuomautusten tallennustilaan; säilytyksen siivous on silti voimassa.",
            "body": "Hallitut tapahtumat arvioidaan toimintana; nimenomaiset ei-aktiiviset tapahtumat ja ei-aktiiviset tilat ohitetaan. Home Assistant binary sensorit laukeavat vain todellisesta siirtymästä ei-aktiivisesta arvosta määritettyyn aktiiviseen arvoon, eivät jatkuvasti aktiivisena ollessaan."
          },
          "events": {
            "title": "11. Home Assistant -tapahtumat",
            "warning": "Vältä automaatiosilmukoita, jotka muuttavat samaa lähdettä toistuvasti. Lisää ehtoja ja sopiva jäähtymisaika.",
            "bullet2": "Se on tarkoitettu edistyneisiin Home Assistant -automaatioihin. Jos haluat suorittaa toimintoja RUBISEsta itsestään, linkitä sääntö Hälytysreaktioon; Anturihuomautukset eivät suorita muita toimintoja.",
            "bullet1": "Tapahtuma sisältää puhdistetut sääntö-, lähde-, anturi-, vyöhyke-, vakavuus-, ajastus- ja kohdemetatiedot, kun ne ovat saatavilla.",
            "body": "Kun yleinen tapahtumien julkaisu ja säännön tapahtumavalinta ovat käytössä, RUBISE laukaisee rubise_home_alarm_sensor_alert-tapahtuman kelvollisen huomautuksen tallentamisen jälkeen."
          },
          "uses": {
            "title": "13. Yleisiä käyttötapoja",
            "bullet4": "Portti: kontakti, Aina, 30 sekunnin jäähtymisaika.",
            "bullet3": "Lääkekaappi: kontakti, Aina, hoitajan laite, Varoitus.",
            "bullet1": "Takavaja: liike, Aina, omistajan laite, Varoitus, 5 minuutin jäähtymisaika.",
            "bullet2": "Erillinen autotalli: vyöhyke, 22.00–07.00, turvaryhmä, Varoitus, 2 minuutin jäähtymisaika.",
            "bullet5": "Pakastimen ovi: template binary sensor, joka aktivoituu vasta halutun avoinna olon keston jälkeen.",
            "body": "Valitse vakavuus ja jäähtymisaika, jotka vastaavat toistuvan toiminnan hintaa, ei huoneen nimen tärkeyttä."
          },
          "recent": {
            "title": "9. Viimeaikaiset huomautukset",
            "bullet1": "Se ei ole Hälytyshistoria, Ilmoitushistoria tai pysyvä tarkastustallenne.",
            "bullet2": "Säilytyspäivät ja enimmäismerkinnät hallitaan Asetuksissa, ja ne siivotaan automaattisesti.",
            "bullet3": "Viimeaikaisten huomautusten tyhjentäminen poistaa vain tämän syötteen, ei sääntöjä, antureita, jäähtymisajan aikaleimoja, Hälytyshistoriaa tai Ilmoitushistoriaa.",
            "body": "Viimeaikaiset huomautukset on lyhyt ajonaikainen syöte todellisista Anturihuomautusten laukeamisista, jotka läpäisivät lähteen täsmäyksen, ajastuksen, jäähtymisajan ja kohteen ratkaisun. Se voi näyttää säännön, lähteen, vyöhykkeen, vakavuuden, kohteiden yhteenvedon ja ajan."
          },
          "testing": {
            "title": "15. Turvallinen testaus",
            "bullet1": "Käytä yhtä testilaitetta ja Info- tai Varoitus-vakavuutta.",
            "bullet4": "Testaa yön yli kestävä ajastus sen alun, keskiyön ja lopun lähellä.",
            "bullet3": "Toista jäähtymisajan sisällä ja sen jälkeen varmistaaksesi vaimennuksen rajat.",
            "bullet2": "Kun viritys on poistettu, aktivoi lähde ja varmista, että hälytyksen pääjärjestelmä pysyy tilassa Viritys poistettu.",
            "bullet5": "Testaa viritetyn tilan vuorovaikutusta vasta, kun olet tarkistanut sireenit, eskaloinnit, reaktiot ja luotettavan virityksen poistotavan.",
            "warning": "Varoita ihmisiä, jotka voivat saada turvailmoituksia, ennen kuin testaat Kriittinen-, Hätä- tai viritetyn hälytyksen käyttäytymistä.",
            "body": "Testaa ensin reititys, sitten todellinen aktivointi, jäähtymisaika, ajastus ja lopuksi vuorovaikutus hälytyksen kanssa hallitussa ympäristössä."
          },
          "creating": {
            "title": "4. Säännön luominen",
            "bullet2": "Valitse vakavuudeksi Info, Varoitus, Kriittinen tai Hätä.",
            "bullet1": "Valitse yksi tai useampi käytössä oleva ilmoituslaite tai ryhmä.",
            "bullet3": "Valitse Aina, Ajastettu tai Pois käytöstä ja määritä jäähtymisaika.",
            "bullet4": "Valinnaisia säätimiä ovat Home Assistant -tapahtuma ja vain huomautus -sijoitus, jos lähdetyyppi tukee sitä.",
            "bullet5": "Tallenna ja käytä sitten Testaa varmistaaksesi reitityksen ja viestin renderöinnin simuloimatta anturin tilan muutosta.",
            "example": "Selkeä nimi, kuten Takavajan toiminta, on helpompi selvittää kuin laitemalli tai sisäinen entiteetin tunnus.",
            "body": "Avaa Säännöt, valitse Lisää huomautussääntö, anna sille käyttötarkoitukseen perustuva nimi ja valitse sitten Hallittu anturi, Home Assistant binary sensor tai Vyöhyke ja valitse täsmälliset lähteet."
          },
          "troubleshooting": {
            "title": "16. Vianmääritys",
            "bullet4": "Väärä aika: varmista Home Assistantin aikavyöhyke, sen 12/24 tunnin asetus ja yön yli kestävän ikkunan aloituspäivä.",
            "bullet5": "Vyöhykesääntö lakkasi: varmista, että vyöhyke on yhä olemassa ja sisältää käytössä olevia antureita.",
            "bullet2": "Ei merkintää Viimeaikaisissa: tapahtuma ei läpäissyt täsmäystä, ajastusta, jäähtymisaikaa tai kohteen ratkaisua.",
            "bullet6": "HA-tapahtuma puuttuu: ota käyttöön sekä yleiset Anturihuomautusten tapahtumat että säännön tapahtumavalinta.",
            "bullet1": "Viimeaikaisissa on merkintä mutta puhelimeen ei tullut ilmoitusta: tarkista Ilmoitushistoria ja laitteen toimituskäyttäytyminen.",
            "bullet3": "Liian monta huomautusta: pidennä jäähtymisaikaa, kavenna ajastusta tai käytä kestoa huomioivaa template binary sensoria.",
            "body": "Jos Testaa toimii mutta todellinen toiminta ei, tarkista tässä järjestyksessä yleinen käyttöönotto, sääntö, lähteen tilasiirtymä, ajastus, jäähtymisaika, lähteen käyttöönotto, vyöhykkeen nykyinen jäsenyys ja kohteen saatavuus."
          },
          "alertOnly": {
            "title": "8. Vain huomautus -anturit",
            "bullet3": "Anturin siirtäminen muuttaa sen tavallista tila- ja vyöhykekäyttäytymistä.",
            "bullet1": "Vain huomautus on anturien järjestelyvalinta, ei ilmoituskytkin.",
            "warning": "Tarkista Tilat ja vyöhykkeiden jäsenyys, ennen kuin vahvistat vain huomautus -siirron.",
            "bullet2": "Se ei koske Home Assistant binary sensor -sääntöjä eikä suoraan vyöhykesääntöjä.",
            "body": "Tuetut hallitun anturin säännöt voivat siirtää antureita erilliselle vain huomautus -alueelle. Anturi pysyy käytössä Anturihuomautuksille, mutta ei laukaise hälytyksen pääjärjestelmää kyseisen vyöhykemäärityksen kautta."
          },
          "targets": {
            "title": "5. Kohteet ja vakavuus",
            "bullet1": "Info sopii rutiinitoimintaan.",
            "bullet2": "Varoitus on huomiota vaativalle toiminnalle.",
            "bullet3": "Kriittinen ja Hätä voivat valita voimakkaamman laitekäyttäytymisen, ja niitä tulee käyttää harkitusti.",
            "bullet4": "Ilmoitushistoria kirjaa todelliset laitekohtaiset toimitusyritykset; Viimeaikaiset huomautukset on vain Anturihuomautusten laukeamissyöte.",
            "warning": "Rutiiniliike Kriittinen- tai Hätä-vakavuudella voi tuottaa äänen tai äänenvoimakkuuden ohituksen, joka on määritetty kyseiselle laitteelle.",
            "body": "Sääntö ratkaisee valitut ryhmänsä ja laitteensa nykyisiin käytössä oleviin ilmoituslaitteisiin. Ryhmät käyttävät nykyistä jäsenyyttään. Jos yhtään käytössä olevaa kohdetta ei ratkea, RUBISE ei lähetä eikä luo onnistunutta Viimeaikaiset huomautukset -laukeamista."
          },
          "overview": {
            "title": "1. Mitä Anturihuomautukset tekevät",
            "bullet1": "Ne eivät viritä eivätkä poista hälytyksen virityksen.",
            "bullet2": "Ne eivät siirry Sisääntuloviiveeseen tai tilaan Lauennut.",
            "bullet3": "Ne eivät aktivoi sireenejä, hälytysreaktioita tai Reseptejä.",
            "bullet4": "Ilmoituslaitteen toimitusasetukset ja Viestieditorin käyttäytyminen pätevät edelleen.",
            "body2": "Kun todellista lähetystä on yritetty, RUBISE tallentaa puhdistetun Viimeaikaiset huomautukset -merkinnän ja voi laukaista valinnaisen Home Assistant -tapahtuman.",
            "example": "Käytä Anturihuomautuksia vajalle, portille, postilaatikolle, kaapille, pakastimen ovelle, työpajalle, varastohuoneelle tai muulle toiminnalle, josta on hyvä tietää ilman, että sitä käsitellään tunkeutumisena.",
            "body": "Anturihuomautukset ilmoittavat, kun valitut binääriset toimintalähteet muuttuvat aktiivisiksi, myös kun RUBISE Home Alarmin viritys on poistettu. Täsmäävä sääntö tarkistaa ajastuksensa, lähdekohtaisen jäähtymisaikansa ja käytössä olevat ilmoituskohteet ennen lähettämistä."
          },
          "sources": {
            "title": "3. Lähteet ja sääntötyypit",
            "bullet2": "Vyöhykesäännöt tallentavat vyöhyketunnukset ja ratkaisevat nykyisen jäsenyyden ajon aikana.",
            "bullet3": "Anturin siirtäminen valittuun vyöhykkeeseen tai sieltä pois muuttaa sitä, mitä sen vyöhykesääntö seuraa.",
            "bullet4": "Tyhjä, poistettu tai virheellinen vyöhyke ei voi tuottaa huomautusta ja vaatii asetusten tarkistuksen.",
            "bullet1": "Numeerisia entiteettejä ei seurata suoraan; luo ensin Home Assistantiin threshold- tai template-binary sensor.",
            "example": "Pakastimen lämpötila yli rajan: numeerinen anturi -> Home Assistant threshold binary sensor -> Anturihuomautussääntö.",
            "body": "Hallitun anturin säännöt seuraavat RUBISEn hallitsemia lähteitä, mukaan lukien tuetut RF Bridge-, MQTT-, ESPHome-, Home Assistant- ja mukautetut anturit. Home Assistant binary sensor -säännöt seuraavat valittuja binary_sensor-entiteettejä. Vyöhykesäännöt seuraavat valittujen RUBISE-vyöhykkeiden nykyisiä jäseniä."
          },
          "settings": {
            "title": "10. Anturihuomautusten asetukset",
            "bullet2": "Oletukset täyttävät uudet tai puutteelliset sääntöarvot; ne eivät muuta hälytyksen päätiloja.",
            "bullet3": "Nämä asetukset eivät muuta sisääntuloviivettä, laukaisumuistutuksia, sireenejä tai hälytysilmoitusten sääntöjä.",
            "bullet1": "Sääntökohtaiset kohteet, vakavuus, jäähtymisaika, ajastus ja tapahtuma-asetukset ovat etusijalla, kun ne on tallennettu.",
            "body": "Asetukset sisältää Anturihuomautusten oletukset ja ajonaikaisen syötteen rajat: oletusryhmän, vakavuuden, jäähtymisajan, automaattisen Home Assistant -ajan, Home Assistant -tapahtumakäytännön sekä Viimeaikaisten huomautusten säilytyksen ja enimmäismerkinnät."
          },
          "schedules": {
            "title": "6. Ajastukset ja aikaikkunat",
            "example": "Erillinen autotalli: arkisin 22.00–06.00 ja viikonloppuisin 23.00–08.00.",
            "bullet1": "Useat ikkunat voivat kattaa eri arkipäivien ja viikonloppujen jaksot.",
            "bullet3": "Kesäaikamuutokset noudattavat Home Assistantin tarjoamia aikavyöhyketietoja.",
            "bullet2": "Home Assistantin nykyistä aikavyöhykettä käytetään automaattisesti; virheellinen alustan aikavyöhyke palautuu ajon aikana turvallisesti UTC:hen.",
            "body2": "Yön yli kestävä ikkuna, kuten maanantai 22.00–06.00, alkaa maanantai-iltana ja jatkuu tiistaiaamuun. Valittu päivä on aloituspäivä.",
            "body": "Aina sallii toiminnan milloin tahansa. Ajastettu sallii toiminnan vain jossakin tallennetuista ikkunoista. Pois käytöstä säilyttää säännön mutta ei koskaan anna sen laueta."
          },
          "limits": {
            "title": "17. Rajat ja Home Assistant -automaatiot",
            "bullet2": "Käytä Home Assistant -automaatioita mielivaltaisille palveluille, skripteille, uudelleenyrityksille, haarautumiselle tai laiteohjaukselle.",
            "bullet3": "Käytä hälytyksen pääjärjestelmää tunkeutumistilaan, sisääntuloviiveeseen, sireeneihin, reaktioihin, muistutuksiin ja eskalointiin.",
            "bullet1": "Käytä Home Assistantin threshold- tai template-binary sensoria numeerisille arvoille, kestoille tai yhdistetyille ehdoille.",
            "bullet4": "Käytä Anturihuomautuksia tiiviiseen toiminnan tiedostamiseen ennustettavilla ajastuksilla, jäähtymisajoilla, kohteilla ja vakavuudella.",
            "body": "Anturihuomautukset seuraavat tarkoituksella binääristä toimintaa ja tarjoavat vain ilmoituksia käyttävän reitityksen. Ne eivät ole yleinen automaatiomoottori."
          },
          "cooldown": {
            "title": "7. Jäähtymisaika ja toistuva toiminta",
            "bullet4": "Viimeaikaiset huomautukset -luettelon tyhjentäminen ei nollaa säännön jäähtymisajan aikaleimoja.",
            "bullet1": "Jäähtymisajan sisällä tapahtuva toiminta hylätään, sitä ei jonoteta myöhempää toimitusta varten.",
            "bullet2": "Aktivoituminen on kelvollinen, kun kulunut aika on yhtä suuri tai suurempi kuin jäähtymisaika.",
            "bullet3": "Jäähtymisajan aikaleimat päivittyvät, kun kohteet on ratkaistu ja ilmoitusyritykset on suoritettu.",
            "example": "60 sekunnin jäähtymisajalla toiminta kello 12.00.20 vaimennetaan kello 12.00.00 lähetetyn huomautuksen jälkeen; toiminta kello 12.01.00 voi olla kelvollinen.",
            "body": "Jäähtymisaika tarkistetaan sääntökohtaisesti ja laukaisevan lähteen mukaan. Vyöhykesäännössä yhden anturin jäähtymisaika ei automaattisesti estä toista saman vyöhykkeen anturia."
          },
          "comparison": {
            "title": "2. Anturihuomautukset vs. hälytyksen pääjärjestelmä",
            "bullet1": "Sama fyysinen anturi voi osallistua molempiin järjestelmiin.",
            "bullet2": "Anturihuomautus ei koskaan estä tavallista hälytyksen laukaisua, kun kyseinen anturi on kelvollinen viritetyssä tilassa.",
            "bullet3": "Anturin lisääminen jokaiseen tilaan tekee siitä tunkeutumisen tunnistuksen; huomautussäännön lisääminen vain raportoi kelvollisen toiminnan.",
            "warning": "Kun testaat anturia, joka kuuluu myös aktiiviseen hälytysvyöhykkeeseen, odota molempia lopputuloksia ja varaudu sireeneihin, eskalointeihin ja hälytysilmoituksiin.",
            "body": "Hälytyksen pääjärjestelmä suojaa aktiiviset vyöhykkeet nykyisen viritystilan mukaan ja voi siirtyä Sisääntuloviiveeseen tai tilaan Lauennut. Anturihuomautukset ovat itsenäisiä, vain ilmoituksia käyttäviä sääntöjä, joilla on omat lähteensä, ajastuksensa, kohteensa, vakavuutensa ja jäähtymisaikansa."
          }
        },
        "title": "Anturihuomautusten ohje",
        "openAria": "Avaa Anturihuomautusten ohje",
        "intro": "Opi, miten vain ilmoituksia käyttävä anturi- ja vyöhykeseuranta toimii muuttamatta hälytyksen pääasiallista tilaa.",
        "safetyNote": "Anturihuomautukset voivat ilmoittaa, kun hälytyksen viritys on poistettu, mutta ne eivät koskaan virit tai poista virityksen, käynnistä Sisääntuloviivettä, laukaise sireenejä tai suorita hälytysreaktioita."
      },
      "sosDuress": {
        "title": "SOS / Pakko -ohje",
        "intro": "Ymmärrä hätäprofiilit, PIN-koodit, tapahtumat, ilmoitukset, Älyhälytyskortin ohjaimet, laitteistolähteet ja turvallinen testaus.",
        "openAria": "Avaa SOS- ja Pakko-ohje",
        "safetyNote": "SOS ja Pakko voivat ottaa yhteyttä luotettaviin henkilöihin, luoda pysyviä hätätapahtumia tai laukaista tavallisen hälytyksen. Tarkista jokainen käyttäytyminen ja toimituskohde, ennen kuin kukaan luottaa niihin.",
        "snapshot": {
          "enabled": "Hätätyönkulku",
          "incident": "Nykyinen tapahtuma",
          "targets": "Suorat reitit",
          "sources": "Käytössä olevat lähteet",
          "repeat": "Toistokäytäntö",
          "escalation": "Eskalointi"
        },
        "related": {
          "devices": "Avaa Ilmoituslaitteet",
          "messageEditor": "Avaa Viestieditori",
          "history": "Avaa Ilmoitushistoria",
          "alarmCard": "Avaa Hälytyskortin asetukset",
          "esphome": "Avaa ESPHome-hallinta",
          "users": "Avaa Käyttäjät ja tunnisteet",
          "system": "Avaa Järjestelmäasetukset",
          "alarmHistory": "Avaa Hälytyshistoria"
        },
        "sections": {
          "overview": {
            "title": "1. Mitä SOS / Pakko on",
            "body": "SOS / Pakko on RUBISEn vain hätätilanteisiin tarkoitettu työnkulku. Se luo erillisen, pysyvän tapahtuman, jolla on hätäprofiili, käyttäytyminen, lähde, ilmoitusreitti ja tapahtuman elinkaari.",
            "body2": "Se voi pysyä riippumattomana tavallisesta hälytyksestä tai siirtyä tarkoituksella tavalliseen Lauennut-polkuun. Valittu käyttäytyminen ratkaisee, mikä vaikutus tapahtuu.",
            "bullet1": "Pakko on tarkoitettu salaisiin pakotetun virityksen poiston tilanteisiin.",
            "bullet2": "SOS on tarkoitettu nimenomaisiin hätä- tai apua heti -tilanteisiin.",
            "bullet3": "Aktiivinen tapahtuma pysyy erikseen tarkasteltavana, vaikka tavallinen hälytys vaikuttaisi rauhalliselta tai muuttaisi myöhemmin tilaa.",
            "example": "Oma hätäpainike voi luoda näkyvän SOS-tapahtuman, kun taas Pakko-PIN voi luoda salaisen tapahtuman näennäisen tavallisen virityksen poiston aikana."
          },
          "separation": {
            "title": "2. Miksi se on erillään hälytyksestä",
            "body": "Tavallinen hälytyksen tila vastaa siihen, onko kiinteistö Viritys poistettu, Viritetään, Odottaa, Viritetty vai Lauennut. Hätätapahtuma vastaa siihen, ilmoittiko joku SOS:n tai Pakon ja kuittasivatko vai sulkivatko auttajat sen.",
            "bullet1": "Vain tapahtuma voi ilmoittaa ja kirjata tarkastusta varten muuttamatta hälytyksen tilaa.",
            "bullet2": "Hiljainen pakko voi soveltaa salaista vaikutustaan, kun tapahtuma pysyy aktiivisena.",
            "bullet3": "Laukaise hälytys luo tarkoituksella sekä hätätapahtuman että tavallisen hälytyksen laukaisun.",
            "warning": "Älä pidä rauhallista tai Viritys poistettu -hälytyspintaa todisteena siitä, ettei Pakko-tapahtumaa ole."
          },
          "comparison": {
            "title": "3. Pakko vs. SOS",
            "body": "Profiili ilmaisee aktivoinnin merkityksen. Pakko painottaa huomaamattomuutta; SOS painottaa näkyvää hätäapua. Kumpaankin profiiliin voi yhdistää yhteensopivan käyttäytymisen, mutta yhdistelmän tulee vastata todellista käyttötapausta.",
            "bullet1": "Pakko-profiili: pakotettu vuorovaikutus, salainen ilmoittaminen, luotetut vastaanottajat, oletuksena huomaamaton käyttöliittymä.",
            "bullet2": "SOS-profiili: nimenomainen hätätilanne, näkyvä tapahtuma, hätäilmoitukset, valinnainen hälytyksen laukaisu.",
            "bullet3": "Käytä eri PIN-koodeja ja selvästi nimettyjä laitteistolähteitä kahdelle profiilille.",
            "warning": "Älä määritä salaista Pakko-työnkulkua lähettämään näkyviä merkkejä, jotka voisivat asettaa jonkun suurempaan vaaraan."
          },
          "behaviors": {
            "title": "4. Käyttäytymistilat",
            "body": "Jokainen aktivointi käyttää yhtä neljästä taustajärjestelmän omistamasta käyttäytymistilasta.",
            "bullet1": "Hiljainen pakko: luo salaisen tapahtuman, lähettää luotetut ilmoitukset ja soveltaa määritettyä rauhalliselta näyttävää vaikutusta.",
            "bullet2": "Äänekäs hätäsignaali: luo näkyvän hätätapahtuman, ja se voidaan yhdistää sireeneihin tai hätätoimintoihin.",
            "bullet3": "Vain tapahtuma: luo tapahtuman ja ilmoittaa siitä muuttamatta hälytyksen tavallista tilaa.",
            "bullet4": "Laukaise hälytys: luo tapahtuman ja siirtyy tavalliseen hälytyksen laukaisuputkeen, mukaan lukien sen reaktiot ja hälytysilmoitukset.",
            "warning": "Laukaise hälytys voi tuottaa sekä SOS / Pakko -ilmoituksia että tavallisia Hälytys lauennut -ilmoituksia. Testaa molemmat reitit."
          },
          "pins": {
            "title": "5. PIN-koodit, oletukset ja lukitus",
            "body": "Pakon aktivointi, SOS-aktivointi ja tapahtuman hallinta käyttävät erillisiä PIN-asetuksia. Raakoja PIN-arvoja ei koskaan näytetä tässä oppaassa, palauteta asetusrajapinnoissa eikä sisällytetä ilmoituksiin ja tapahtumiin.",
            "bullet1": "Toimitettu Pakko-PIN on 000000. Vaihda se ennen todellista käyttöä; Pakko-PIN-tuki on oletusasetuksissa käytössä.",
            "bullet2": "Toimitettu SOS-PIN on 111111. SOS-PIN-tuki on aluksi pois käytöstä.",
            "bullet3": "Toimitettu tapahtuman hallinnan PIN on 222222. Tapahtuman hallinta on aluksi pois käytöstä, eikä se voi aktivoida SOS:ää.",
            "bullet4": "Oletushätä-PIN-koodit vaativat nimenomaisen testauskuittauksen, kun ne säilytetään.",
            "bullet5": "Hätäaktivointi voidaan käytännöllä sallia tavallisen PIN-lukituksen aikana. Tapahtuman hallinnan pääsy lukituksen aikana on erillinen asetus, ja se on oletuksena pois päältä.",
            "bullet6": "Asetusten muutokset ja ylläpitäjäsuojattu sulkeminen noudattavat edelleen Asetuslukkoa ja taustajärjestelmän valtuutusta.",
            "warning": "Älä koskaan käytä uudelleen tavallista käyttäjän PIN-koodia, Pakko-PIN-koodia, SOS-PIN-koodia tai tapahtuman hallinnan PIN-koodia."
          },
          "lifecycle": {
            "title": "6. Tapahtuman elinkaari",
            "body": "Tapahtuma etenee tiloissa Aktiivinen, Kuitattu ja Suljettu. Nämä tilat ovat riippumattomia hälytyksen tavallisesta tilasta.",
            "bullet1": "Aktiivinen: hätätilanne on yhä ratkaisematta, ja toistot tai eskalointi voivat jatkua.",
            "bullet2": "Kuitattu: valtuutettu henkilö kirjaa, että tapahtuma on nähty; tapahtumaa ei ole ratkaistu.",
            "bullet3": "Suljettu: tapahtuma on ratkaistu, toistuvat ilmoitukset loppuvat ja ratkaisija kirjataan turvallisesti.",
            "bullet4": "Toistuva aktivointi tapahtuman ollessa aktiivinen päivittää aktiivista tapahtumaa sen sijaan, että loisi liittymättömän tavallisen hälytyksen tilan.",
            "bullet5": "Viimeaikaisten tapahtumien luettelo on tarkastelupinta; tarkastusloki ja hälytyshistoria ovat edelleen pysyviä todistepintoja.",
            "warning": "Kuitattu ei tarkoita turvallista, eikä se automaattisesti tarkoita Suljettua."
          },
          "notifications": {
            "title": "7. Ilmoitukset, toistot ja eskalointi",
            "body": "SOS / Pakko käyttää tavallista ilmoitusmoottoria, mukaan lukien laitekohtainen kieli, vakavuuskäyttäytyminen, toimituskäyttäytyminen, suorat laitteet, ryhmät, Viestieditorin pohjat ja Ilmoitushistoria.",
            "bullet1": "Toisto voidaan poistaa käytöstä, jatkaa kuittaukseen asti tai jatkaa sulkemiseen asti.",
            "bullet2": "Oletustoistoväli on viisi minuuttia; ajonaikainen validointi vaatii vähintään 30 sekuntia.",
            "bullet3": "Kuittaus pysäyttää muistutukset, kun kyseinen käytäntö on käytössä. Sulkeminen pysäyttää aina aktiivisen tapahtuman toistot.",
            "bullet4": "Eskalointi on valinnainen ja oletuksena pois käytöstä. Se suoritetaan vain, kun tapahtuma pysyy ratkaisemattomana määritetyn viiveen jälkeen.",
            "bullet5": "Kuittaus pysäyttää eskaloinnin vain, kun eskalointikäytäntö nimenomaisesti niin sanoo; sulkeminen pysäyttää sen.",
            "bullet6": "Ilmoitushistoria kirjaa laitekohtaiset yritykset tiloina Hyväksytty, Epäonnistui, Ohitettu, Odottaa tai Keskeytetty väittämättä, että ihminen olisi vastaanottanut viestin.",
            "warning": "Valitse vain luotettuja vastaanottajia. Hätäviestit voivat paljastaa, että tapahtuma tai salainen Pakko-tapahtuma on tapahtunut."
          },
          "incidentControl": {
            "title": "8. Kuittaus ja sulkeminen",
            "body": "Paneelin ja Älyhälytyskortin ohjaimet käyttävät taustajärjestelmän valtuutuslippuja. Käytännöstä riippuen toiminto voi olla suoraan käytettävissä, vaatia tapahtuman hallinnan PIN-koodin tai vaatia ylläpitäjän PIN-koodin.",
            "bullet1": "Kuittaus kirjaa, että joku näki tapahtuman, ja voi pysäyttää muistutukset, kun se on määritetty.",
            "bullet2": "Sulje ratkaisee tapahtuman, pysäyttää toistuvat ilmoitukset ja kirjaa, kuka sen ratkaisi.",
            "bullet3": "Vaadi ylläpitäjä sulkemiseen on oletuksena käytössä.",
            "bullet4": "Valinnainen tapahtuman hallinnan PIN voidaan määrittää kuittaukseen, sulkemiseen tai kuittaukseen ja sen jälkeen sulkemiseen.",
            "bullet5": "Tapahtuman hallinnan PIN:n syöttö toimii vain, kun SOS / Pakko -tapahtuma on aktiivinen, eikä se itse laukaise SOS:ää.",
            "warning": "Älä sulje tapahtumaa pelkästään ilmoitusten hiljentämiseksi. Varmista ensin, että hätätilanne on ratkaistu."
          },
          "sources": {
            "title": "9. Hätälähteet",
            "body": "Omat lähdetietueet voivat tunnistaa hallitun anturin tai laitteistosignaalin Pakoksi tai SOS:ksi ja valita sen käyttäytymisen. Lähteitä voivat syöttää tuetut RF Bridge-, MQTT-, Home Assistant-, ESPHome- tai hallitun anturin polut.",
            "bullet1": "Vain hätä sulkee lähteen pois tavallisesta hälytysosallistumisesta.",
            "bullet2": "Myös hälytysanturi antaa lähteen pysyä kelvollisena tavalliseen tila-arviointiin hätäaktivoinnin lisäksi.",
            "bullet3": "Käytöstä poistetut, puuttuvat, tuntemattomat tai virheelliset lähteet eivät saa hätävaltuutta.",
            "bullet4": "Säilytetty MQTT-skannaus tai tuntematon tunniste hylätään omalla turvapolullaan, eikä siitä tule hätä-PIN-yritystä.",
            "warning": "Käytä Vain hätä -asetusta omille hätä- tai salaisille syötteille, ellei tavallista tunkeutumiskäyttäytymistä nimenomaan tarvita."
          },
          "smartCard": {
            "title": "10. Älyhälytyskortin asetukset",
            "body": "Hälytyskortin asetukset ohjaavat tapahtumien näkyvyyttä, valinnaisia toimintoja, näkyvää SOS-pitopainiketta ja piilotettuja eleitä. Nämä ovat esitys- ja syöteohjaimia; taustajärjestelmä validoi silti jokaisen pyynnön.",
            "bullet1": "Näkyvät SOS-tapahtumat ovat oletuksena käytössä; huomaamattomat Pakko-tapahtumat ovat oletuksena piilotettuja.",
            "bullet2": "Kuittaus- ja Sulje-ohjaimet ovat oletuksena käytössä, mutta ne näkyvät vain, kun tapahtuma ja taustajärjestelmän käytäntö sallivat sen.",
            "bullet3": "Näkyvä SOS-painike on oletuksena pois päältä. Kun se on käytössä, se käyttää vahvistettua pitoa, jonka oletus on kolme sekuntia.",
            "bullet4": "Piilotetut hätätoiminnot ovat oletuksena pois päältä, ja ne voivat käyttää vasemman ylä-, oikean ylä-, vasemman ala- tai oikean alakulman pitoa, Poista viritys -painikkeen pitoa tai valitun PIN-painikkeen pitoa.",
            "bullet5": "Piilotettujen pitojen oletus on kolme sekuntia, ja ne voivat vaatia vahvistusvaiheen.",
            "bullet6": "PIN-suojatut toimintaohjaimet ovat myöhemmin käytettäessä edelleen nykyisen tapahtuman tilan ja valtuutuksen alaisia.",
            "warning": "Piilotetut eleet eivät ole turvallisuutta hämäryyden kautta. Testaa vahingossa aktivoinnin riski jokaisessa puhelimen ja tabletin asettelussa."
          },
          "hardware": {
            "title": "11. ESPHome- ja laitteistopaneelit",
            "body": "Hallitut ESPHome-paneelit ja muut määritetyt integraatiot voivat lähettää SOS / Pakko -aikomuksen RUBISEn tavallisen hätäputken kautta. Paneeli tarjoaa aikomuksen; RUBISE omistaa identiteetin, valtuutuksen, käyttäytymisen, tapahtuman luonnin ja ilmoitusten reitityksen.",
            "bullet1": "Älä sijoita todellisia PIN-koodeja, tageja tai tunnisteiden salaisuuksia luotuun YAMLiin, MQTT-topiceihin, lokeihin tai painikkeiden nimikkeisiin.",
            "bullet2": "Käytä erillisiä ohjaimia ja harkittua pitokäyttäytymistä SOS-, Pakko-, kuittaus- ja sulkemistoimintoihin.",
            "bullet3": "Varmista offline-tila, uudelleenyhdistäminen, kaksoispainallus ja ei saatavilla olevan palvelun käyttäytyminen, ennen kuin luotat laitteistoon.",
            "bullet4": "Laitteiston onnistumisen merkkivalon on heijastettava taustajärjestelmän tulosta, ei pelkästään paikallista painikkeen painallusta.",
            "example": "Seinän hätäpainike lähettää SOS-aikomuksen. RUBISE luo tapahtuman ja palauttaa hyväksytyn tai hylätyn tuloksen hallitun paneelipolun kautta."
          },
          "events": {
            "title": "12. Home Assistant -tapahtumat",
            "body": "Edistyneet automaatiot voivat kuunnella puhdistettuja elinkaaritapahtumia saamatta PIN-koodeja tai tunnisteiden salaisuuksia.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automaatiot eivät saa olettaa, että tapahtuman on tarkastanut ihminen. Lisää nimenomaisia ehtoja, vältä silmukoita ja säilytä ero Kuitattu- ja Suljettu-tilojen välillä."
          },
          "uses": {
            "title": "13. Suositellut käyttötavat",
            "body": "Käytä hätäprofiileja vain tilanteisiin, joissa pysyvä tapahtuma ja harkittu vastauspolku ovat arvokkaita.",
            "bullet1": "Salainen pakotetun virityksen poiston raportointi yksilöllisellä Pakko-PIN-koodilla ja luotetuilla yksityisillä vastaanottajilla.",
            "bullet2": "Harkittu hätäpainike, joka luo näkyvän SOS-tapahtuman.",
            "bullet3": "Lääketieteellinen tai avunpyyntöpainike, joka käyttää Vain tapahtuma -tilaa, kun tavallinen hälytyksen laukaisu ei sovellu.",
            "bullet4": "Hätäsyöte, joka tarkoituksella laukaisee sireenit ja tavallisen hälytyksen Laukaise hälytys -tilan kautta.",
            "bullet5": "Hallittu seinäpaneeli, jossa on nimenomaiset kuittaus- ja sulkemisohjaimet valtuutetuille auttajille."
          },
          "unsafeUses": {
            "title": "14. Vältettävät vaaralliset käyttötavat",
            "body": "Hätäkäyttäytymistä ei tule liittää rutiini-, meluisiin tai epäselviin ohjaimiin.",
            "bullet1": "Älä käytä helposti arvattavaa oletus-PIN-koodia hallitun testauksen ulkopuolella.",
            "bullet2": "Älä lähetä salaisia Pakko-ilmoituksia epäluotettaville, jaetuille tai näkyvästi esillä oleville laitteille.",
            "bullet3": "Älä käytä tavallisia liiketunnistimia hätäsyötteinä ilman vahvaa suodatusta ja selkeää syytä.",
            "bullet4": "Älä anna yhden vahingossa tehdyn napautuksen luoda hätätilannetta; käytä harkittuja pitoja tai suojattua laitteistoa.",
            "bullet5": "Älä oleta, että kuittaus ratkaisee vaaran tai että ilmoituksen hyväksyminen todistaa jonkun nähneen sen.",
            "bullet6": "Älä luo Home Assistant -automaatioita, jotka sulkevat tapahtumia automaattisesti ilman todennettua turvaprosessia."
          },
          "setup": {
            "title": "15. Täydellinen asennusopas",
            "body": "Rakenna hätätyönkulku ilmoitusten toimituksesta sisäänpäin ja testaa sitten jokainen kerros, kun kaikki asianosaiset tietävät sen olevan testi.",
            "bullet1": "Lisää ja testaa luotetut Ilmoituslaitteet, ryhmät, kieli ja toimituskäyttäytyminen.",
            "bullet2": "Ota SOS / Pakko käyttöön ja valitse erilliset oletuskäyttäytymiset Pakolle ja SOS:lle.",
            "bullet3": "Vaihda jokainen hätä-PIN, jota aiot käyttää; jätä käyttämättömät PIN-tyypit pois käytöstä.",
            "bullet4": "Valitse toiston ja eskaloinnin pysäytyskäytännöt ja varmista niiden kohteet.",
            "bullet5": "Määritä tapahtuman hallinta ja ylläpitäjän sulkemiskäytäntö harkiten.",
            "bullet6": "Lisää omat hätälähteet ja päätä, onko Vain hätä vai Myös hälytysanturi.",
            "bullet7": "Määritä Älyhälytyskortin näkyvyys, ohjaimet, pidot ja tarvittaessa piilotetut eleet.",
            "bullet8": "Määritä ja validoi ESPHome- tai laitteistoaikomukset upottamatta salaisuuksia.",
            "bullet9": "Lähetä toimitustestit ja luo, kuittaa ja sulje sitten yksi merkitty testitapahtuma.",
            "bullet10": "Tarkista Ilmoitushistoria, Hälytyshistoria ja Asetusten tarkastusloki, ennen kuin julistat työnkulun valmiiksi.",
            "warning": "Kerro jokaiselle vastaanottajalle ennen testejä. Äänekäs hätäsignaali ja Laukaise hälytys voivat aktivoida todellisia kotitalouden reaktioita."
          },
          "testing": {
            "title": "16. Turvallisen testauksen opas",
            "body": "Aloita ilmoituksista ja Vain tapahtuma -tilasta, ennen kuin testaat näkyvää hätäsignaalia tai tavallista hälytyksen laukaisua.",
            "bullet1": "Varmista, että hälytyksen viritys on poistettu ja luotettava ylläpitäjän tunniste on käytettävissä.",
            "bullet2": "Käytä paneelin toimitustestiä ja varmista jokainen aiottu laite Ilmoitushistoriassa.",
            "bullet3": "Luo Vain tapahtuma -testi, varmista Aktiivinen, kuittaa se, varmista Kuitattu ja sulje se sitten.",
            "bullet4": "Testaa toisto kuittaukseen asti ja toisto sulkemiseen asti lyhyellä turvallisella välillä ja palauta sitten aiottu väli.",
            "bullet5": "Testaa yksi laitteisto- tai korttilähde kerrallaan ja varmista sen profiili, käyttäytyminen, lähteen nimike ja tapahtuman näkyvyys.",
            "bullet6": "Vasta sitten testaa Hiljainen pakko, Äänekäs hätäsignaali tai Laukaise hälytys hallituilla sireeneillä ja reaktioilla.",
            "warning": "Älä koskaan tee ilmoittamatonta Pakko- tai hätäsignaalitestiä. Hätävastaanottajat voivat toimia ikään kuin tapahtuma olisi todellinen."
          },
          "edgeCases": {
            "title": "17. Reunatapaukset",
            "body": "Hätäkäsittely pysyy varovaisena, kun asetukset, identiteetti, tila tai toimitus on puutteellinen.",
            "bullet1": "Kuittaus voi pysäyttää muistutukset, mutta jättää tapahtuman ratkaisemattomaksi.",
            "bullet2": "Eskalointi voi jatkua kuittauksen jälkeen, ellei sen pysäytä kuittaukseen -asetus ole käytössä.",
            "bullet3": "Ilmoituspalvelun virhe ei poista tai sulje tapahtumaa.",
            "bullet4": "Laukaise hälytys voi tuottaa sekä hätä- että tavalliset Hälytys lauennut -ilmoitusvirrat.",
            "bullet5": "Huomaamattomat Pakko-tapahtumat on kortilla piilotettu, ellei niitä ole nimenomaisesti otettu käyttöön, mutta ne pysyvät aktiivisina taustajärjestelmässä.",
            "bullet6": "Käytöstä poistettu tapahtuman hallinnan PIN ei voi kuitata tai sulkea tavalliselta näppäimistöltä.",
            "bullet7": "Tapahtuman hallinnan pääsy tavallisen lukituksen aikana evätään, ellei sitä ole erikseen otettu käyttöön.",
            "bullet8": "Viimeaikaisten käyttöliittymämerkintöjen tyhjentäminen ei poista tarkastus- tai hälytyshistorian todisteita.",
            "bullet9": "Kaksoisaktivointi tai toistuva aktivointi päivittää aktiivista hätäkontekstia sen sijaan, että valtuuttaisi liittymättömiä toimintoja.",
            "bullet10": "Asetuslukko suojaa asetusten muutoksia, mutta ei korvaa ajonaikaista hätävaltuutusta."
          },
          "troubleshooting": {
            "title": "18. Vianmääritys",
            "body": "Jäljitä työnkulku järjestyksessä: yleinen käyttöönotto, lähde tai PIN, valittu käyttäytyminen, aktiivinen tapahtuma, kohteen ratkaisu, laitekohtainen toimitus ja tapahtuman hallinnan valtuutus.",
            "bullet1": "Ei tapahtumaa: varmista, että SOS / Pakko, PIN tai lähde ja sen profiili ovat käytössä.",
            "bullet2": "Tapahtuma mutta ei puhelinviestiä: tarkista määritetyt kohteet, Ilmoituslaitteet ja Ilmoitushistoria.",
            "bullet3": "Pakko ei näy kortilla: huomaamattomat tapahtumat ovat oletuksena piilotettuja; tarkista kortin näyttöasetus turvallisesti.",
            "bullet4": "Kuittaus tai Sulje puuttuu: tarkista kortin näkyvyys sekä taustajärjestelmän can_acknowledge- ja can_clear-käytäntö.",
            "bullet5": "Ylläpitäjän PIN pyydetty: sulkeminen on oletuksena ylläpitäjäsuojattu.",
            "bullet6": "Toisto jatkuu kuittauksen jälkeen: toisto voi olla määritetty sulkemiseen asti, tai pysäytä kuittaukseen -asetus voi olla pois päältä.",
            "bullet7": "Eskalointitapahtuma puuttuu: varmista, että eskalointi on käytössä, viive on kulunut, tapahtuma pysyi ratkaisemattomana ja tapahtumien lähetys on käytössä.",
            "bullet8": "Laitteiston painallus hylättiin: tarkista hallitun paneelin tulos ja taustajärjestelmän lokit; älä luota pelkkään paikalliseen LEDiin."
          },
          "security": {
            "title": "19. Turvallisuus- ja yksityisyysrajat",
            "body": "RUBISE pitää hätävaltuutuksen ja tapahtuman tilan taustajärjestelmässä. Tämä opas ja sen live-yhteenveto ovat vain luku -tilassa, eivätkä ne koskaan näytä määritettyjä PIN-koodeja, raakoja tageja, tunnisteiden aliaksia, toimintotokeneita tai ilmoitusten tunnistetietoja.",
            "bullet1": "PIN-koodit varmennetaan suojatuilla taustajärjestelmän poluilla, eikä niitä palauteta paneeliin.",
            "bullet2": "Ilmoitukset ja tapahtumat sisältävät puhdistettua kontekstia, eivät raakoja tunnisteita.",
            "bullet3": "Tapahtuma- ja tarkastustietueet tunnistavat turvalliset toimijat ja lähteet, kun ne ovat saatavilla, paljastamatta salaisuuksia.",
            "bullet4": "Vain valtuutettujen asetuskäyttäjien tulisi päästä hätäasetuksiin, live-tapahtumatietoihin ja toimituskohteisiin.",
            "bullet5": "Tarkista varmuuskopio-, diagnostiikka-, MQTT-, ESPHome- ja automaatiotulosteet, ennen kuin jaat ne kotitalouden ulkopuolelle.",
            "warning": "SOS / Pakko on paikallinen turvallisuusapu, ei valvottu hätäpalvelu. Varmista, miten todellista apua kutsutaan sijainnissasi."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Avaa Tilat",
          "sensors": "Avaa Anturit",
          "alarmHistory": "Avaa Hälytyshistoria",
          "alarmScheduler": "Avaa Hälytysajastin",
          "alarmReactions": "Avaa Hälytysreaktiot",
          "actionSchedules": "Avaa Toimintoajastukset",
          "smartArm": "Avaa Älyviritysliipaisimet",
          "vacationSchedules": "Avaa Lomaajastukset",
          "notificationHistory": "Avaa Ilmoitushistoria",
          "phoneDeparture": "Avaa Puhelimen lähdön asetukset",
          "tags": "Avaa Tunnisteet"
        },
        "title": "Reseptien ohje",
        "snapshot": {
          "current": "Nykyinen näkymä",
          "reactions": "Käytössä olevat reaktiot",
          "alarmSchedules": "Käytössä olevat hälytysajastukset",
          "smartArm": "Käytössä olevat Älyvirityssäännöt",
          "actionSchedules": "Käytössä olevat toimintoajastukset",
          "vacationSchedules": "Käytössä olevat lomaajastukset"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Reunatapaukset",
            "bullet3": "Uudelleenkäynnistykset eivät toista ohitettuja aikakutsuja.",
            "bullet1": "Poistetut tai ei saatavilla olevat entiteetit estävät toiminnon tai saavat sen epäonnistumaan sen sijaan, että niitä arvattaisiin.",
            "bullet2": "Päällekkäiset ajastukset voivat molemmat suorittua, ellei niiden tilarajoitukset tai ajat estä sitä.",
            "bullet5": "Kaksoiskutsut suojataan mahdollisuuksien mukaan, mutta itsenäiset reseptit pysyvät itsenäisinä.",
            "body": "Ajonaikaiset tarkistukset ovat tarkoituksella varovaisia, kun asetukset tai Home Assistantin tila muuttuvat odottamatta.",
            "bullet4": "Yleinen viritysvahti hylkää jokaisen viritys-pyynnön, ellei hälytyksen nykyinen tila ole Viritys poistettu."
          },
          "overview": {
            "title": "1. Mitä Reseptit tekevät",
            "bullet3": "Hälytysreaktiot suorittavat toimintoja, kun valitut hälytyksen elinkaaritilat tapahtuvat.",
            "bullet1": "Hälytysajastin pyytää viritystä tai valinnaista virityksen poistoa määritettynä aikana.",
            "bullet4": "Toiminto- ja lomaajastukset suorittavat rekisteröityjä Home Assistant -toimintoja tai turvallisia yhteensopivuustapahtumia.",
            "bullet2": "Älyviritysliipaisimet pyytävät viritystä, kun anturi- tai läsnäolosääntö läpäisee suojauksensa.",
            "body": "Reseptit tarjoavat yleisen hälytyskeskeisen orkestroinnin ilman, että jokaiselle rutiinille tarvitaan erillistä Home Assistant -automaatiota."
          },
          "alarmScheduler": {
            "title": "5. Hälytysajastin",
            "warning": "Hälytysajastimen merkinnän testaus voi virittää tai poistaa virityksen todelliselta hälytykseltä.",
            "bullet2": "Ajastettu virityksen poisto on tarkoituksella valinnainen, koska se heikentää turvallisuutta.",
            "bullet3": "Tavallinen tilan saatavuus, anturitarkistukset, valtuutus ja nykytilan suojaukset ovat edelleen voimassa.",
            "bullet1": "Nimi, käyttötila, toiminto, aika, viikonpäivät, PIN-käytäntö, jäähtymisaika ja valinnaiset onnistumistoiminnot määrittävät jokaisen merkinnän.",
            "body": "Hälytysajastin lähettää Viritä kotona-, Poissa-, Yö-, Loma-, Mukautettu ohitus- tai nimenomaisesti sallitun Poista viritys -pyynnön tavallisen hälytysputken kautta."
          },
          "alarmReactions": {
            "title": "8. Hälytysreaktiot",
            "bullet2": "Toiminnot suoritetaan järjestyksessä jaetun toimintosuorittajan kautta.",
            "bullet1": "Nimike selittää rutiinin; valitut tilasirut määrittävät, milloin se suoritetaan.",
            "warning": "Estä silmukat, kun reaktion toiminto voi tuottaa toisen valitun elinkaaritapahtuman.",
            "bullet3": "Reaktio ei suoraan muuta hälytyksen tilaa, ellei sen määritetty toiminto nimenomaisesti kutsu hälytyspalvelua.",
            "body": "Hälytysreaktiot suorittavat toimintoluettelonsa, kun hälytys siirtyy johonkin valituista elinkaaritiloista, mukaan lukien viritetty, virityksen poisto, lauennut, odottaa tai määritetyt SOS-tilat."
          },
          "actionSchedules": {
            "title": "9. Toimintoajastukset",
            "bullet2": "Yön yli kestävät lopetustoiminnot suoritetaan seuraavana päivänä.",
            "warning": "Testaa suorittaa määritetyt toiminnot todellisia Home Assistant -kohteita vastaan.",
            "bullet3": "Vain määritetyt lopetustoiminnot suoritetaan; RUBISE ei päättele, miten jokainen palvelukutsu peruutetaan.",
            "bullet1": "Nimi, käyttötila, viikonpäivät, alkamis- ja päättymisaika sekä valinnainen hälytystilan rajoitus ohjaavat kelpoisuutta.",
            "body": "Toimintoajastukset suorittavat aloitustoimintoluettelon kiinteänä aikana ja voivat suorittaa lopetustoimintoja aikavälin lopussa."
          },
          "troubleshooting": {
            "title": "17. Vianmääritys",
            "bullet5": "Kaksoistoiminto: etsi päällekkäisiä Reseptejä ja Home Assistant -automaatioita.",
            "bullet1": "Ei seuraavaa suoritusta: tarkista käyttötila, viikonpäivät, aika ja ajastimen tila.",
            "bullet4": "Väärä paikallinen aika: tarkista Home Assistantin aikavyöhyke ja paneelin kellonäytön asetus.",
            "bullet3": "Toiminto epäonnistui: varmista, että kohde on yhä olemassa ja palvelun tai tapahtuman data on kelvollista.",
            "bullet2": "Estetty viritys: tarkista hälytyksen nykytila, tilan saatavuus, PIN-käytäntö, anturit ja ehdot.",
            "body": "Kun resepti ei suorita, jäljitä sen tallennettu käyttöönotto, ajastus tai liipaisin, ajonaikaiset suojaukset, kohteen ratkaisu ja viimeinen tulos tässä järjestyksessä."
          },
          "scheduleConcepts": {
            "title": "4. Ajastuskäsitteet",
            "bullet3": "Tilarajoitukset tarkistetaan suoritushetkellä.",
            "bullet1": "Käytössä-asetuksen ja viikonpäivien on molempien sallittava suoritus.",
            "warning": "Tarkista Home Assistantin aikavyöhyke, ennen kuin luotat valvomattomiin ajastuksiin.",
            "bullet4": "Uudelleenkäynnistyksen tai katkon aikana ohitettuja suorituksia ei toisteta automaattisesti.",
            "bullet2": "Yön yli kestävä aikaväli alkaa valittuna päivänä ja päättyy seuraavana aamuna.",
            "body": "Ajastukset käyttävät Home Assistantin paikallista aikaa. Tallennetut ajat pysyvät 24 tunnin muodossa, vaikka paneeli näyttäisi 12 tunnin kellon."
          },
          "vacationSchedules": {
            "title": "10. Lomaajastukset",
            "bullet3": "Aloitus- ja lopetustoiminnot pysyvät nimenomaisina, myös yön yli kestävissä ikkunoissa.",
            "warning": "Poista käytöstä tai tyhjennä Manuaalinen päällä, kun tilapäistä ohitusta ei enää tarvita.",
            "bullet2": "Vain Loma-tila voidaan vaatia, kun rutiinin ei pidä toimia muissa hälytystiloissa.",
            "bullet1": "Manuaalinen päällä on tarkoituksellinen ohitus, ja se on erillään lasketusta ajastusikkunasta.",
            "body": "Lomaajastukset tarjoavat päivämäärän kaltaisia toistuvia ikkunoita rutiineille, joiden tulee toimia vain valittuina päivinä ja aikoina."
          },
          "examples": {
            "title": "13. Käytännön esimerkkejä",
            "bullet1": "Viritä Poissa joka arki-ilta Hälytysajastimen merkinnällä.",
            "bullet2": "Pyydä Viritä poissa, kun vakaa viimeisen poistumisen anturi sulkeutuu, Älyvirityksellä.",
            "bullet4": "Suorita valaistusskene auringonlaskun kaltaisina kiinteinä aikoina Toimintoajastuksella.",
            "bullet3": "Kytke valitut valot päälle, kun hälytys muuttuu tilaan Lauennut, Hälytysreaktiolla.",
            "bullet5": "Käytä Lomaajastusta asuttuna näyttäviin rutiineihin, kun Loma-tila on aktiivinen.",
            "body": "Aloita yhdellä kapealla rutiinilla, varmista se ja lisää vasta sitten ehtoja tai vastaanottajia."
          },
          "statusResults": {
            "title": "12. Tilat ja tulokset",
            "bullet1": "Pois käytöstä tarkoittaa, että tallennettu sääntö pysyy saatavilla mutta ei voi suorittaa.",
            "bullet2": "Estetty tai ohitettu selittää, miksi pyydettyä toimintoa ei sovellettu.",
            "bullet4": "Käytä Hälytys- ja Ilmoitushistoriaa liittyvien elinkaari- ja toimitustodisteiden löytämiseen.",
            "bullet3": "Onnistunut toimintotulos tarkoittaa, että määritetty putki hyväksyi pyynnön; tarkista kohteen Home Assistant -tila sen lopullisen tilan selvittämiseksi.",
            "body": "Reseptirivit näyttävät tallennetun käyttöönoton ja ajonaikaiset tiedot, kuten seuraavan suorituksen, viimeisen suorituksen, viimeisen tuloksen, odottavan viiveen, valmis, estetty, ohitettu tai pois käytöstä."
          },
          "safeTesting": {
            "title": "16. Turvallinen testaustyönkulku",
            "bullet2": "Käytä kuivaharjoitustestejä, kun ne ovat saatavilla, ja lue jokainen estäjä.",
            "bullet1": "Pidä resepti pois käytöstä kenttiä ja kohteita tarkistaessasi.",
            "bullet4": "Varmista yön yli kestävä ajoitus, aikavyöhyke, tilarajoitukset ja uudelleenkäynnistyksen käyttäytyminen.",
            "bullet5": "Ota lopullinen resepti käyttöön vasta, kun sen tulos ja historia ovat ymmärrettäviä.",
            "bullet3": "Valitse todellisten toimintojen testeihin vaaraton kohde ja seuraa Home Assistantin tilaa ja lokeja.",
            "body": "Testaa uudet rutiinit hallitussa ikkunassa yhdellä havaittavalla kohteella, ennen kuin otat käyttöön valvomattoman suorituksen."
          },
          "actions": {
            "title": "3. Toimintotyypit ja turvallisuus",
            "bullet1": "Suosi rekisteröityjä kohteita, koska RUBISE voi validoida ja kuvata ne selkeästi.",
            "bullet2": "Manuaaliset entiteettien tunnukset on tarkoitettu kohteille, joita ei ole luettelossa, ja niiden on vastattava Home Assistantia täsmälleen.",
            "warning": "Manuaalinen toimintotesti voi kytkeä todellisen laitteen, suorittaa skriptin tai lähettää todellisen tapahtuman.",
            "bullet3": "Mukautetun tapahtuman datan on oltava kelvollista JSONia, eikä se saa sisältää PIN-koodeja, tokeneita tai tunnistetietoja.",
            "body": "Reseptitoiminnot voivat ohjata rekisteröityä Home Assistant -kohdetta, kutsua tuettua palvelua, aktivoida skenen tai skriptin tai lähettää mukautetun tapahtuman."
          },
          "phoneDeparture": {
            "title": "7. Puhelimen lähdön viritys",
            "bullet3": "Live-kartta on vain diagnostiikkaa, eikä se koskaan päätä, saako hälytyksen virittää.",
            "bullet2": "Ilmoitusten reitityksen, tuoreuden, Koti-vyöhykkeen valmiuden ja Älä viritä -ehtojen on läpäistävä.",
            "warning": "Companionin sijainnin päivitys on paras mahdollinen. Vanhentunut tai ei saatavilla oleva läsnäolotieto estää turvallisesti.",
            "body": "Puhelimen lähdön profiilit käyttävät Home Assistantin henkilö- tai laiteseurantatilaa auktoriteettina Kotona- ja Poissa-siirtymille.",
            "bullet1": "Profiilit voivat valvoa, lähettää Pikavirityksen kehotteen tai pyytää automaattista viritystä lisäajan jälkeen.",
            "bullet4": "Puhelimen lähtö ei koskaan poista viritystä, eikä se voi muuttaa hälytystä, joka on jo viritetty, odottaa, viritetään, lauennut, tuntematon tai ei saatavilla."
          },
          "haAutomations": {
            "title": "2. Reseptit ja Home Assistant -automaatiot",
            "bullet1": "Käytä Reseptejä, kun näkyvät kentät kuvaavat koko rutiinin.",
            "warning": "Vältä saman rutiinin suorittamista molemmissa järjestelmissä, ellei kaksoissuoritus ole tarkoituksellinen.",
            "body": "Reseptit ovat ylläpidettyjä oikoteitä yleisiin hälytysrutiineihin. Ne eivät korvaa Home Assistant -automaatioita.",
            "bullet2": "Käytä Home Assistant -automaatioita monimutkaiseen haarautumiseen, malleihin, numeerisiin kynnyksiin, uudelleenyrityksiin, pitkiin toimintoketjuihin tai integraatioihin, joita täällä ei ole."
          },
          "tests": {
            "title": "11. Testaus ja manuaalisen suorituksen käyttäytyminen",
            "body": "Testaa ei tarkoita samaa jokaisella Reseptien alueella.",
            "bullet2": "Hälytysajastimen testaus noudattaa tavallista hälytysputkea ja voi muuttaa hälytyksen tilaa.",
            "bullet3": "Hälytysreaktion, Toimintoajastuksen ja Lomaajastuksen testit suorittavat todellisia määritettyjä toimintoja.",
            "bullet1": "Älyvirityssäännön testaus ja Puhelimen lähdön valmiuden tai simuloinnin testaus ovat kuivaharjoituksia, eivätkä ne virit.",
            "warning": "Tunnista ennen testausta jokainen kohde ja varmista, että sireenit, lukot, ovet, valaistus ja kotitalouden jäsenet ovat valmistautuneet."
          },
          "limits": {
            "title": "18. Rajat ja edistynyt ohjeistus",
            "bullet2": "Ne eivät toista ohitettuja ajastuksia seisokin jälkeen.",
            "bullet4": "Siirrä edistynyt logiikka Home Assistant -automaatioihin ja pidä jokaiselle rutiinille yksi selkeä omistaja.",
            "body": "Reseptit suosivat näkyviä, ennustettavia rutiineja yleiskäyttöisen automaatiokielen sijaan.",
            "bullet1": "Ne eivät tarjoa mielivaltaisia malleja, silmukoita, haarautumiskaavioita tai taattuja uudelleenyrityksiä.",
            "bullet3": "Ne eivät päättele omistajuutta, peruuta toimintoja tai ohita hälytyksen valtuutus- ja turvatarkistuksia."
          },
          "connections": {
            "title": "14. Yhteydet muuhun RUBISEen",
            "bullet1": "Tilojen nimikkeet ja saatavuus tulevat Tiloista.",
            "bullet2": "Älyviritysten lähteet tulevat hallituista Antureista ja niiden nykyisestä tilasta.",
            "bullet3": "Puhelimen lähdön tulokset ja kehotteet käyttävät määritettyjä ilmoituslaitteita ja ryhmiä.",
            "bullet4": "Hälytyshistoria selittää tilasiirtymät; Ilmoitushistoria selittää lähetysyritykset ja kuittaukset.",
            "body": "Reseptit käyttävät uudelleen olemassa olevia Tiloja, Antureita, Käyttäjiä, Ilmoituksia, toimintokohteita, historiaa ja kanonista hälytysputkea."
          },
          "smartArm": {
            "bullet2": "Älyviritys vain virittää, eikä koskaan poista virityksestä.",
            "bullet1": "Pohjat ovat lähtökohtia; tarkista jokainen luotu kenttä.",
            "bullet3": "Odottava viive peruutetaan, kun sääntö ei enää täyty.",
            "warning": "Käytä vakaita tarkoituksellisia lähteitä, ei antureita, jotka usein vaihtelevat tai aktivoituvat vahingossa.",
            "bullet4": "Testiarvioija on kuivaharjoitus, ja se raportoi, pyytäisikö sääntö viritystä.",
            "body": "Älyviritys tarkkailee määritettyä hallittua anturia ja voi pyytää yhtä viritystilaa, kun sen liipaisin, viive, ajastus, PIN-käytäntö, ehdot ja jäähtymisaika täyttyvät.",
            "title": "6. Älyviritysliipaisimet"
          },
          "tags": {
            "title": "19. Tunnisteet",
            "body": "Tunniste on tarra tai tulostettu koodi, joka virittää, poistaa virityksen tai suorittaa toimintoja, kun joku skannaa sen puhelimella tai hälytyspaneelilla.",
            "bullet1": "Tunniste ei koskaan todista, kuka sen skannasi. Viritykseen ja virityksen poistoon tarvitaan edelleen PIN-koodi, henkilökohtainen tunniste tai henkilön oma puhelin.",
            "bullet2": "Valitse jokaiselle tunnisteelle, voiko kuka tahansa suorittaa sen toiminnot hälytyspaneelissa vai kysyykö paneeli ensin, kuka on kyseessä.",
            "bullet3": "Jos hälytys hylkää pyynnön, tunnisteen muitakaan toimintoja ei suoriteta.",
            "bullet4": "Korvaa kadonnut tunniste täällä. Vanha tarra tai etiketti lakkaa toimimasta, kun tallennat.",
            "warning": "Kuka tahansa tulostetun koodin nähnyt voi kopioida sen. Anna paneelin kysyä lukkojen, autotallin ovien ja porttien kohdalla, kuka on kyseessä."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Hälytysajastin",
          "reactions": "Hälytysreaktiot",
          "action_schedules": "Toimintoajastukset",
          "vacation_schedules": "Lomaajastukset",
          "smart_arm": "Älyviritysliipaisimet",
          "tags": "Tunnisteet"
        },
        "openAria": "Avaa Reseptien ohje",
        "intro": "Ymmärrä RUBISEn hälytyskeskeiset ajastukset ja toiminnot, valitse oikea työkalu ja testaa muutokset yllätyksittä.",
        "safetyNote": "Jotkin Reseptitestit suorittavat todellisia toimintoja, ja Hälytysajastimen testit voivat muuttaa hälytyksen tilaa. Lue testiosio ennen Testaa-toiminnon käyttöä."
      },
      "devices": {
        "related": {
          "mqtt": "Avaa MQTT-hallinta",
          "sensors": "Avaa Anturit",
          "recipes": "Avaa Reseptit",
          "esphome": "Avaa ESPHome-hallinta",
          "alarmSensors": "Avaa Hälytysanturit",
          "alarmActions": "Avaa Hälytystoiminnot",
          "eventSources": "Avaa Tapahtumalähteet",
          "sensorAlerts": "Avaa Anturihuomautukset",
          "notifications": "Avaa Ilmoitukset",
          "notificationDevices": "Avaa Ilmoituslaitteet",
          "rfBridge": "Avaa RF Bridge"
        },
        "title": "Laitteiden ohje",
        "snapshotTabs": {
          "inputs": "Hälytysanturit",
          "outputs": "Hälytystoiminnot",
          "events": "Tapahtumalähteet",
          "mobile": "Ilmoituslaitteet"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Reunatapaukset",
            "bullet3": "Kaksoislähde: kaksi sidontaa yhdelle fyysiselle anturille voi luoda toistuvaa toimintaa.",
            "bullet5": "Mukautetun tapahtuman skeeman muutos: päivitä kenttäkartoitukset ja testaa uudelleen ennen hälytysseurausten käyttöönottoa.",
            "warning": "Home Assistant -entiteetin poistaminen ei automaattisesti poista jokaista RUBISEn viittausta sen hallittuun anturiin tai toimintokohteeseen.",
            "bullet4": "Palautettu entiteetti: varmista lähteen omistajuus ennen uudelleenyhdistämistä, jotta sisäistä peiliä ei sekoiteta ulkoiseen lähteeseen.",
            "bullet2": "Poistettu laite: poista sen hallittu RUBISE-tietue käytöstä tai poista se, kun olet varmistanut, ettei mikään Resepti, vyöhyke tai sääntö enää viittaa siihen.",
            "bullet1": "Uudelleennimetty entiteetti: päivitä tai luo sidonta uudelleen; vanha entiteetin tunnus ei automaattisesti muutu uudeksi jokaisessa tallennetussa tietueessa.",
            "body": "Entiteettirekisterit ja fyysiset integraatiot muuttuvat ajan myötä. RUBISE säilyttää tallennetut asetukset, joten vanhentuneet viittaukset vaativat tarkoituksellisen tarkistuksen."
          },
          "alarmSensors": {
            "title": "4. Hälytysanturit",
            "bullet1": "Luo uusi anturi antaa entiteetille uuden hallitun anturitunnuksen ja näyttönimen.",
            "bullet3": "Valitse anturityyppi fyysisen käyttäytymisen perusteella, ei pelkästään entiteetin nimestä.",
            "bullet5": "Yhdistämisen jälkeen varmista käyttöönottotila, sidonnat ja lähteen omistajuus kohdassa Anturit.",
            "bullet4": "Käytä vain huomautus -tilaa, kun toiminnan tulee tukea Anturihuomautuksia laukaisematta viritettyä hälytystä.",
            "example": "Luo binary_sensor.front_door-entiteetille Ovi-anturi, määritä se Sisäänkäynti-vyöhykkeeseen ja testaa kiinni-auki-siirtymät, kun hälytyksen viritys on poistettu.",
            "bullet2": "Linkitä olemassa olevaan anturiin liittää entiteetin hallittuun tietueeseen, joka jo edustaa samaa fyysistä lähdettä.",
            "warning": "Älä yhdistä samaa fyysistä kontaktia usean live-lähteen kautta, ellei kaksoistapahtumia tarkoituksella käsitellä.",
            "body": "Ulkoisen binary_sensorin yhdistäminen luo tai linkittää hallitun RUBISE-anturin ha_entity_state-sidonnalla. Sidonta muuntaa Home Assistantin tilamuutokset normalisoiduksi toiminnaksi vyöhykkeille, tiloille, historialle ja Anturihuomautuksille."
          },
          "alarmActions": {
            "title": "5. Hälytystoiminnot",
            "bullet1": "Valot ja kytkimet tukevat yleensä päälle kytkemistä, pois kytkemistä ja vaihtamista.",
            "bullet4": "Lukituksen avaus- ja sireenitoiminnot on merkitty riskialttiiksi, ja ne voivat vaatia vahvistuksen.",
            "bullet3": "Sireenit voivat tarjota äänimerkin, keston ja äänenvoimakkuuden; yhden aktivoiminen on todellinen suuren vaikutuksen testi.",
            "example": "Rekisteröi eteisen valo ja käytä sitten Hälytysreaktiota Resepteissä kytkeäksesi sen päälle vain, kun Lauennut tapahtuu.",
            "warning": "Testaa-toiminto voi kutsua todellista Home Assistant -palvelua. Varoita asukkaita ja valitse harmiton tila ennen testausta.",
            "bullet5": "Manuaalinen palveluvaihtoehto on edistynyt, sitä ei ehkä voi testata, ja sen on käytettävä täsmällistä verkkotunnusta, palvelua ja entiteetin tunnusta.",
            "bullet2": "Skriptit suoritetaan, skenet aktivoidaan, painikkeita painetaan, lukot lukitaan tai avataan ja katteet avataan, suljetaan tai pysäytetään, kun se on tuettu.",
            "body": "Hälytystoiminnot rekisteröi kohteet, joita Reseptit voivat ohjata hälytystapahtumien tai ajastusten jälkeen. Ominaisuuksien tunnistus rajaa jokaisen kohteen sen Home Assistant -verkkotunnuksen ja ominaisuuslippujen tukemiin toimintoihin."
          },
          "eventSources": {
            "title": "6. Tapahtumalähteet",
            "example": "Kartoita event.doorbell hallittuun Ovikello-anturiin ja hyväksy vain painallus-tapahtumatyyppi.",
            "bullet1": "Linkitä jokainen lähde olemassa olevaan hallittuun anturiin tai luo selkeästi nimetty kohdeanturi.",
            "bullet4": "Ei-aktiiviset kartoitukset voivat luoda erillisen normalisoidun ei-aktiivisen tapahtuman, kun lähde tarjoaa sellaisen.",
            "bullet3": "Väylätapahtumille kartoitettu anturitunnus on pakollinen; puuttuvat tai tuntemattomat kohteet hylätään turvallisesti.",
            "bullet2": "Valitse tapahtumaentiteeteille hyväksytyt tapahtumatyypit, kun vain jotkin painallukset tai eleet tulee laskea.",
            "warning": "Tapahtuman payload-rakenteet kuuluvat lähdeintegraatiolle ja voivat muuttua. Testaa kyseisen integraation päivityksen jälkeen.",
            "body2": "Manuaalinen ulkoinen tapahtumalähde kuuntelee yhtä täsmällistä Home Assistantin väylätapahtuman nimeä ja kartoittaa valitut payload-kentät anturitunnukseen, nimeen, tyyppiin, tilaan ja aikaleimaan.",
            "body": "Home Assistantin tapahtumaentiteetti edustaa kertaluonteista tapahtumaa, kuten painikkeen painallusta tai ovikellon soittoa. RUBISE havaitsee sen aikaleiman muutoksen ja voi valinnaisesti suodattaa event_type-attribuutin ennen normalisoidun anturitoiminnan luomista."
          },
          "troubleshooting": {
            "title": "15. Vianmääritys",
            "bullet7": "Vanhentunut näkymä: tarkista synkronoinnin tila ja ratkaise kaikki näkyvät tallentamattomat muutokset tai ristiriidat.",
            "bullet3": "Syöte ei-aktiivinen: varmista, että entiteetti vaihtaa tilaa ja että hallittu anturi ja sidonta ovat käytössä.",
            "bullet2": "Väärä lähderyhmä: tarkista hallitun anturin alkuperä ja sidonta kohdassa Anturit tai sen lähdehallinnassa.",
            "bullet5": "Tapahtuma ohitettu: varmista täsmällinen tapahtuman nimi, tapahtumatyypin suodatin, anturitunnuksen kartoitus ja payload-kentät.",
            "bullet4": "Toiminto ei saatavilla: tarkista ominaisuusrekisteri, ominaisuuslaput, entiteetin saatavuus ja täsmällinen palvelu.",
            "body": "Seuraa ketjua omistavasta integraatiosta Home Assistantin tilaan, RUBISEn etsintään, tallennettuun sidontaan, käytäntöön ja lopulliseen toimintoon.",
            "bullet1": "Entiteetti puuttuu: päivitä, varmista että se on olemassa Home Assistantissa ja että sen verkkotunnus on tuettu asianomaisessa etsintänäkymässä.",
            "bullet6": "Ilmoitus puuttuu: testaa lopullinen laite kohdassa Ilmoitukset ja tarkista Ilmoitushistoriasta Hyväksytty, Epäonnistui tai Ohitettu."
          },
          "overview": {
            "title": "1. Mitä Laitteet tekee",
            "bullet2": "Hälytystoiminnot rekisteröivät ohjattavat Home Assistant -entiteetit Resepteille.",
            "bullet1": "Hälytysanturit yhdistävät toimintasyötteet hallittuun anturiputkeen.",
            "bullet3": "Tapahtumalähteet muuntavat kertaluonteiset Home Assistant -tapahtumat hallituksi anturitoiminnaksi.",
            "bullet4": "Ilmoituslaitteet rekisteröivät mobiilin notify-palvelut, manuaaliset notify-palvelut tai mukautetut Home Assistant -tapahtumakohteet.",
            "example": "Ovikontakti voidaan löytää täältä, yhdistää Hälytysanturiksi, määrittää vyöhykkeeseen ja arvioida sitten käytössä olevilla viritystiloilla.",
            "body": "Laitteet etsii Home Assistantissa jo olevat yhteensopivat entiteetit ja auttaa yhdistämään ne RUBISEen. Se ei korvaa integraatiota, joka omistaa fyysisen laitteen.",
            "body2": "Käyttöönoton jälkeen hallitse hälytysanturitietueita kohdassa Anturit, toimintoja kohdassa Reseptit, ilmoitusten reititystä kohdassa Ilmoitukset ja lähdekohtaista laitteistoa MQTT-hallinnassa, RF Bridgessä tai ESPHome-hallinnassa."
          },
          "notificationDevices": {
            "title": "7. Ilmoituslaitteet",
            "bullet3": "Notify-entiteettikohteet kutsuvat löydettyä notify.*-entiteettiä tuetun notify-toimintopolun kautta. Ne ovat hyödyllisiä integraatioille, jotka tarjoavat entiteettejä yksittäisten palveluiden sijaan.",
            "bullet5": "Tapahtumalähdöt laukaisevat määritetyn Home Assistant -tapahtuman rajatulla, versioidulla kehyksellä automaatioita ja ulkoisia siltoja varten; ne eivät ole push-laitteita.",
            "warning": "Se, että Home Assistant hyväksyy notify-palvelukutsun, ei todista, että puhelin näytti tai ihminen luki viestin. Muille kohdetyypeille hyväksyntä vastaavasti vahvistaa vain, että Home Assistant hyväksyi palvelu-, toiminto- tai tapahtumapyynnön.",
            "bullet1": "Mobiilisovellus-kohteet käyttävät notify.mobile_app_*-palveluita ja voivat tukea toimintoja, alustakohtaista toimitustapaa ja Companionin kuittaustapahtumia.",
            "bullet4": "Vanhat notify-palvelukohteet säilyttävät yhteensopivuuden asennettujen notify-palveluiden kanssa, joita ei voi esittää notify-entiteettinä.",
            "bullet2": "HTML5-selainpush-kohteet käyttävät Home Assistantin HTML5 notify -palvelua. Selaimen ja oikeuksien tila vaikuttavat toimitukseen; vain Companionille tarkoitetut kuittaukset ja mobiilitoiminnot eivät ole käytettävissä.",
            "example": "Etsi Companion-puhelin, HTML5-selainkohde tai notify-entiteetti täältä; määritä ja testaa kohde ja avaa sitten Ilmoitukset vain, kun tarvitset ryhmiä, tapahtumareittejä, pohjia tai Historiaa.",
            "body": "Ilmoituslaitteet rekisteröi toimituskohteet yhdellä yhteisellä RUBISE-mallilla. Tuettuja kohteita ovat Companion-sovelluksen Mobiilisovellus-palvelut, HTML5-selaimen push, notify-entiteetit, vanhat notify-palvelut ja Home Assistantin Tapahtumalähdöt. Rekisteröinti ei automaattisesti lisää kohdetta jokaiseen ilmoitussääntöön.",
            "bullet8": "Käytä kohteen Testaa-työnkulkua ja tarkista sen kuljetus, tehokas käytäntö ja kuittauksen tulos, ennen kuin luotat hälytys-, SOS- tai Anturihuomautus-reititykseen.",
            "bullet7": "Määritä jokainen kohde täällä: käyttöönotto, kieli, oletus- ja vakavuuskäyttäytyminen, äänenvoimakkuuden ohitus, kuittaukset, eskalointi ja alustadiagnostiikka käyttävät kaikki kanonista Ilmoitukset-asetusta.",
            "bullet6": "Automaattinen etsintä kirjaa Home Assistantin omistajuuden metatiedot ja välttää hiljaa yhdistämästä kohteita, joilla vain sattuu olemaan samankaltaiset nimet.",
            "body2": "Jokainen kohde ilmoittaa ominaisuutensa. RUBISE pitää reitityksen, kielen, pohjat, ryhmät ja Historian yhdenmukaisina ja ottaa käyttöön vain ominaisuudet, joita valittu kuljetus voi turvallisesti tukea.",
            "bullet12": "Ryhmät, tapahtumien reititys, pohjat, eskalointikäytännön omistajuus ja toimitushistoria pysyvät kohdassa Ilmoitukset. Tämä sivu muokkaa kohteen tietuetta kopioimatta noita säilöjä.",
            "bullet10": "HTML5-selainkohteissa on korjaus, uudelleentarkistus, integraation uudelleenlataus, testi ja nimenomainen korvausohje. Palvelun hyväksyntä ei todista, että selain näytti ilmoituksen.",
            "bullet9": "Henkilökohtaiselle Companion-laitteelle määritä yksi RUBISE-käyttäjä ja tarkista suojattu hyväksyntä, PIN-varavaihtoehto, suojatun toiminnon oletuskäytäntö, toimintokohtaiset ohitukset ja valmius. Jaetut tai vain ilmoituksia vastaanottavat laitteet eivät voi esiintyä käyttäjänä.",
            "bullet11": "Poista RUBISEsta on peruutettavissa ja estää uudelleenetsinnän. Palauta palauttaa kohteen käytöstä poistettuna; ota se käyttöön tarkoituksella palautettujen reittien tarkistuksen jälkeen. Pysyvä poisto säilyttää RUBISEn dokumentoimat elinkaaren vaimennussäännöt."
          },
          "examples": {
            "title": "12. Yleisiä asennusesimerkkejä",
            "bullet4": "Hälytysvalo: rekisteröi valo ja lisää Lauennut-reaktio Resepteissä.",
            "bullet1": "Ovikontakti: yhdistä binary_sensor.entry_door, valitse Ovi, määritä Sisäänkäynti ja määritä sisääntuloviive.",
            "bullet5": "Ovikellotapahtuma: kartoita tapahtumaentiteetti hallittuun lähteeseen ja käytä vain ilmoituksia käyttävää työnkulkua.",
            "body": "Aloita yhdellä syötteellä ja yhdellä vaarattomalla lähdöllä, varmista koko polku ja lisää sitten lisää laitteita.",
            "bullet2": "Liike: yhdistä liike-binary sensor, määritä Sisätila ja ota kyseinen vyöhyke käyttöön vain sopivissa tiloissa.",
            "example": "Testaa lähde Home Assistantissa, yhdistä se Laitteissa, varmista se Antureissa, määritä sen käytäntö ja suorita lopuksi hallittu päästä päähän -testi.",
            "bullet3": "Vuotovaroitus: yhdistä kosteus-binary sensor ja käytä Anturihuomautuksia tai vain huomautus -käyttäytymistä, kun sen ei koskaan pitäisi laukaista murtohälytystä."
          },
          "discovery": {
            "title": "2. Etsintä ja omistajuus",
            "bullet1": "MQTT-omisteisia antureita hallitaan MQTT-hallinnassa.",
            "bullet2": "Integroituja tai ulkoisia RF Bridge -antureita hallitaan RF Bridgessä.",
            "bullet3": "Home Assistant -entiteettisidontoja ja mukautettuja hallittuja tietueita hallitaan kohdassa Anturit.",
            "bullet4": "RUBISEn luomat peilit ryhmitellään erikseen, jotta niitä ei yhdistetä toista kertaa.",
            "bullet5": "Etsintä ei ota omistajuutta pois Home Assistant -integraatiolta, joka loi entiteetin.",
            "warning": "Älä sido RUBISE-peiliä takaisin RUBISEen. Käytä rivin vieressä näkyvää lähdehallinnan toimintoa.",
            "example": "Integroitu RF Bridgen binary sensor on Laitteet-näkymässä vain tiedoksi, koska sen pariutettu hallittu anturi on jo olemassa RF Bridgessä ja Antureissa.",
            "body": "Päivitys lukee Home Assistantin live-tilat ja rekisterin metatiedot. RUBISE luokittelee hallitut lähteet tallennetun alkuperän ja sidontatietojen perusteella ennen vähemmän luotettavien entiteettien metatietojen käyttöä."
          },
          "safeTesting": {
            "title": "14. Turvallisen testauksen tarkistuslista",
            "bullet1": "Varmista lähdeentiteetin tila tai tapahtuma ensin Home Assistantissa.",
            "bullet4": "Lähetä ilmoituksissa ensin yhdelle testilaitteelle ennen ryhmien testaamista.",
            "bullet2": "Yhdistä yksi laite ja varmista sen hallittu tietue ja lähteen omistajuus.",
            "bullet6": "Tarkista jälkeenpäin Hälytyshistoria, Ilmoitushistoria ja lähdediagnostiikka.",
            "bullet3": "Valitse toiminnoille vaaraton kohdetila ja vältä lukituksen avausta, sireeniä tai tuhoavia skriptejä.",
            "body": "Testaa, kun hälytyksen viritys on poistettu, ihmisille on kerrottu ja tunnettu virityksen poistotapa on käytettävissä.",
            "warning": "Laitteiden ohjeen dialogi on vain luku -tilassa, mutta muualla olevat Testaa-ohjaimet voivat suorittaa todellisia palvelukutsuja.",
            "bullet5": "Viritä hälytyssyötteiden osalta hallittu tila, käytä aiottua viivettä ja poista viritys ennen eskalointia."
          },
          "compatibility": {
            "title": "3. Yhteensopivat Home Assistant -entiteetit",
            "bullet2": "Tapahtumalähteet käyttävät event.*-entiteettejä; ulkoiset tapahtumalähteet voivat myös kuunnella nimettyä Home Assistantin väylätapahtumaa.",
            "bullet1": "Home Assistantin laiteluokka muuttaa merkitystä ja näyttöä, mutta ei todista, että anturi sopii hälytyskäyttöön.",
            "bullet3": "Ei saatavilla olevat ja tuntemattomat entiteetit pysyvät näkyvissä diagnosointia varten, mutta niihin ei pidä luottaa, ennen kuin niiden omistava integraatio on kunnossa.",
            "example": "Numeerinen lämpötila-anturi ei suoraan ole hälytyssyöte. Luo Home Assistantiin Threshold-apuri tai malli-binary sensor ja yhdistä sitten kyseinen binary sensor.",
            "body2": "Automaattinen toimintojen etsintä luettelee valo-, kytkin-, painike-, select-, number-, skripti-, skene- ja sireeni-entiteetit. Ominaisuusrekisteri voi lisäksi mallintaa lukko-, kate-, tuuletin-, input_boolean- ja media_player-kohteita, kun ne rekisteröidään tuetuilla tai manuaalisilla työnkuluilla.",
            "body": "Hälytyssyötteiden etsintä hyväksyy binary_sensor-entiteetit. Se tunnistaa ovi-, aukko-, liike-, ikkuna-, autotallinovi-, läsnäolo-, savu-, kosteus-, tärinä-, kaasu-, hiilimonoksidi-, peukalointi-, lukko-, ääni-, ongelma-, turvallisuus- ja paristo-laiteluokat, kun taas muut binary sensorit pysyvät käytettävissä tarkoitukselliseen manuaaliseen tarkistukseen."
          },
          "manualFallbacks": {
            "title": "8. Manuaaliset lisäykset ja varavaihtoehdot",
            "bullet1": "Lisää manuaalinen hälytysanturi hyväksyy täsmällisen binary_sensor-entiteetin tunnuksen.",
            "bullet4": "Manuaaliset tapahtumalähteet vaativat täsmällisen tapahtuman nimen ja nimenomaiset kenttäkartoitukset.",
            "bullet2": "Manuaaliset toimintokohteet vaativat täsmällisen entiteetin tai palvelupolun ja ne tulisi testata varovasti.",
            "bullet3": "Manuaaliset notify-palvelut jättävät notify.-etuliitteen pois, kun lomake kuvaa palvelun tunnuksen niin.",
            "warning": "Älä koskaan liitä käyttötunnuksia, salasanoja, PIN-koodeja, tagiarvoja, webhook-salaisuuksia tai brokerin tunnuksia nimiin tai tapahtumadataan.",
            "bullet5": "Manuaalinen merkintä riippuu yhä omistavasta Home Assistant -integraatiosta ja voi muuttua ei saatavilla olevaksi, jos kyseinen entiteetti tai palvelu nimetään uudelleen.",
            "example": "Jos tuettu notify-palvelu on asennettu mutta sitä ei löydetty, lisää sen täsmällinen notify-palvelu ja lähetä vähäriskinen testi kohdassa Ilmoitukset.",
            "body": "Manuaaliset lisäykset on tarkoitettu entiteeteille tai palveluille, joita turvallinen etsintä ei voi luokitella. Ne vaativat täsmälliset tunnisteet eivätkä ohita tavallista validointia."
          },
          "statesTesting": {
            "title": "11. Tilat, saatavuus ja testaus",
            "bullet2": "Varmista, että tapahtumaentiteetit päivittyvät jokaisesta aiotusta painalluksesta tai eleestä.",
            "bullet4": "Varmista, että ilmoituspalvelut ovat käytössä, ja testaa jokainen lopullinen ratkaistu laite.",
            "bullet5": "Toista testit entiteettien uudelleennimeämisen, integraatioiden uudelleenlatausten, laiteohjelmistopäivitysten tai rekisterimuutosten jälkeen.",
            "bullet1": "Varmista, että binary sensorit vaihtavat tilaa pois ja päälle Home Assistantin Kehittäjätyökaluissa, ennen kuin yhdistät ne.",
            "bullet3": "Varmista, että toimintokohteet tarjoavat odotetun tuetun toiminnon, ja tarkista varoitukset ennen testausta.",
            "example": "Ei saatavilla -tilassa näkyvä ovi tulisi korjata omistavassa integraatiossaan ennen hälytystilojen testausta.",
            "body": "Home Assistant -entiteetin tila on live-käyttötietoa. RUBISE ei tee ei saatavilla olevasta entiteetistä luotettavaa rekisteröimällä sitä."
          },
          "limits": {
            "title": "16. Rajat ja edistynyt Home Assistant -ohjeistus",
            "bullet1": "Vain binary_sensor-entiteetit ovat suoria hälytyssyötteitä tässä Laitteet-työnkulussa.",
            "bullet3": "Mukautetut tapahtumat ja manuaaliset palveluvaihtoehdot vaativat edistynyttä Home Assistant -osaamista.",
            "bullet4": "Käytä Home Assistantin Threshold- tai Template-apureita tukemattoman datan normalisointiin ennen RUBISEa.",
            "bullet5": "Käytä MQTT-hallintaa, RF Bridgeä tai ESPHome-hallintaa lähdekohtaiseen asetukseen ja diagnostiikkaan.",
            "bullet2": "Etsintä perustuu verkkotunnukseen eikä takaa, että fyysinen laite sopii turvakäyttöön.",
            "bullet6": "RUBISE ei korjaa radiokuuluvuutta, mobiilipushin toimitusta, laitteen laiteohjelmistoa tai ei saatavilla olevia Home Assistant -integraatioita.",
            "example": "Pidä monimutkaiset muunnokset Home Assistantin apureissa tai automaatioissa ja tarjoa RUBISEen pieni, vakaa binary sensor-, tapahtuma- tai palvelusopimus.",
            "body": "Laitteet tarjoaa tarkoituksella turvallisen käyttöönoton, ei yleistä entiteettieditoria tai automaatiorakentajaa. Home Assistant vastaa edelleen integraatioista, apureista, malleista, entiteettirekisterin muutoksista ja palvelujen saatavuudesta."
          },
          "unsupportedData": {
            "title": "10. Tukemattoman datan tekeminen yhteensopivaksi",
            "bullet3": "Määritä sopiva binary sensorin laiteluokka, jotta Home Assistant esittää päällä ja pois -tilat mielekkäästi.",
            "bullet1": "Käytä Threshold-apuria, kun numeerisen anturin tulisi muuttua aktiiviseksi rajan ylä- tai alapuolella.",
            "bullet2": "Käytä Template binary sensoria olosuhteisiin, joissa on useita entiteettejä tai epästandardeja tiloja.",
            "bullet4": "Käytä delay_on- tai delay_off-asetusta template binary sensorissa, kun lähteen kohina vaatii tarkoituksellista vakauttamista.",
            "warning": "RUBISE käyttää vastaanottamaansa binary sensorin tilaa. Huono kynnys tai malli voi luoda vääriä hälytyksiä tai piilottaa todellisen tilanteen.",
            "body": "RUBISEn hälytyssyötteet ovat binäärisiä toimintalähteitä. Muunna numeerinen, teksti- tai yhdistelmädata merkitykselliseksi Home Assistant binary sensoriksi ennen yhdistämistä.",
            "example": "Nykyinen Home Assistant YAML -malli: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Suosi Threshold-apuria, kun yksi numeerinen kynnys riittää."
          },
          "customEvents": {
            "title": "9. Tapahtumalähdöt ja yhteensopivuusautomaatiot",
            "bullet1": "Käytä vakaata pienaakkosista tapahtuman nimeä, joka vastaa projektin validointisääntöjä, ja dokumentoi sen omistava kuuntelija.",
            "bullet3": "Minimilähtö jättää valinnaiset yksityiskohdat pois integraatioille, jotka tarvitsevat vain reititys- ja tuloskontekstin; vakiolähtö tarjoaa tavalliset turvalliset vianmääritykset kentät.",
            "bullet4": "Tapahtuman kuluttajien on validoitava skeemaversio ja kentät ennen toimimista, ja niiden tulee ohittaa kentät, joita ne eivät ymmärrä.",
            "example": "Luo Tapahtumalähtö-kohde, kuuntele sen tapahtumaa Home Assistant -automaatiossa, validoi kehyksen versio ja välitä vain kohteen tarvitsemat kentät.",
            "warning": "Älä välitä koko tapahtumakehystä epäluotettavaan järjestelmään. Jopa sensuroitu ilmoituskonteksti voi paljastaa kotitalouden, hälytyksen, tapahtuman tai vastaanottajan tietoja.",
            "bullet2": "Kanoninen kehys on versioitu ja rajattu. Se tunnistaa tapahtuman, luokan, kohteen tilannekuvan, renderöidyn sisällön, käytännön, turvallisen kontekstin ja aikaleiman paljastamatta suoritettavia toimintosalaisuuksia.",
            "body": "Tapahtumalähdöt antavat RUBISEn lähettää Home Assistantin väylätapahtuman automaatiota tai yhteensopivuussiltaa varten. Ne käyttävät samaa ilmoitusten reititysmallia, mutta eivät kutsu puhelinta, selainta tai notify-palvelua.",
            "bullet5": "Pidä kuluttajat idempotentteina, koska uudelleenkäynnistykset, uudelleenyritykset tai ylävirran kaksoistapahtumat voivat vaikuttaa ulkoisiin työnkulkuihin.",
            "body2": "Valitse suora tila määritetylle tapahtuman nimelle tai jaettu tila yhteiselle RUBISE-lähtötapahtumalle. Vakio- ja minimiesiasetukset ohjaavat, kuinka paljon turvallista kontekstia sisällytetään."
          }
        },
        "openAria": "Avaa Laitteiden ohje",
        "snapshot": {
          "notifications": "Ilmoituskohteet",
          "current": "Nykyinen Laitteet-näkymä",
          "inputs": "Löydetyt binary sensorit",
          "events": "Löydetyt tapahtumaentiteetit",
          "outputs": "Löydetyt toimintoentiteetit"
        },
        "intro": "Opi, miten RUBISE etsii Home Assistant -entiteetit ja yhdistää hälytysanturit, toimintokohteet, tapahtumalähteet ja ilmoituskohteet.",
        "safetyNote": "Laitteet on käyttöönottokeskus. Entiteetin yhdistäminen muuttaa RUBISEn asetuksia, mutta tämä vain luku -opas ei koskaan tallenna, testaa tai ohjaa laitetta."
      },
      "sensors": {
        "related": {
          "rfBridge": "Avaa RF Bridge",
          "sos": "Avaa SOS / Pakko",
          "zones": "Avaa Vyöhykkeet",
          "modes": "Avaa Tilat",
          "sensorAlerts": "Avaa Anturihuomautukset",
          "history": "Avaa Hälytyshistoria",
          "mqttDiagnostics": "Avaa MQTT-diagnostiikka",
          "recipes": "Avaa Älyviritysliipaisimet",
          "mqtt": "Avaa MQTT-anturiasetukset",
          "devices": "Avaa Laitteiden hälytysanturit"
        },
        "title": "Anturien ohje",
        "sections": {
          "bestPractices": {
            "title": "Parhaat käytännöt",
            "body": "Suosi nimenomaista identiteettiä, yhtä totuuden lähdettä ja varovaisia oletuksia.",
            "bullet2": "Vältä yhteensopivuuspeilien syöttämistä takaisin alkuperäiseen putkeen.",
            "bullet4": "Pidä tuntemattomat tai ei saatavilla olevat lähteet suojattujen tilojen ulkopuolella, kunnes ne on varmennettu.",
            "bullet5": "Dokumentoi vyöhyke-, tila-, huomautus-, SOS- ja reseptiriippuvuudet ennen anturin poistamista.",
            "bullet1": "Käytä vakaita tunnuksia ja kuvaavia nimiä, jotka tunnistavat fyysisen sijainnin ja tarkoituksen.",
            "bullet3": "Hylkää retained-hälytyssyötteet ja validoi MQTT- tai tapahtumalähteet luotetussa verkossa."
          },
          "troubleshooting": {
            "title": "Vianmääritys",
            "body": "Jäljitä viat lähteen kuljetuksesta identiteettiin, kartoitukseen, käytäntöön ja lopulliseen hälytyksen tulokseen.",
            "bullet6": "Odottamattomat kaksoiskappaleet: tarkista useat sidonnat, yhteensopivuustapahtumien välitys ja peilatut entiteetit.",
            "bullet5": "RF-epäsuhta: tarkista pariutettu protokolla/koodi ja integroidun ja ulkoisen yhteensopivuuden törmäys.",
            "bullet4": "HA-entiteetti ohitettu: varmista, että entiteetti on yhä olemassa, saatavilla ja siirtyi määritettyyn aktiiviseen tilaan.",
            "bullet2": "Rivi ilmestyy mutta ei hälytystä: tarkista käyttöönottotila, vain huomautus -sijoitus, vyöhyke, nykyinen tila, tapahtumakartoitus ja hälytyksen tila.",
            "bullet3": "MQTT ohitettu: tarkista tilauksen valmius, retain-lippu, täsmällinen tekstikartoitus, JSON-polku, jaettu anturitunnus ja diagnostiikan syy.",
            "bullet1": "Riviä ei ilmesty: varmista, että lähdehallinta on käytössä, tilattu tai kuuntelee ja käyttää odotettua topicia, entiteettiä, koodia tai tapahtumatyyppiä."
          },
          "sources": {
            "title": "Lähteen omistajuus",
            "bullet3": "HA-entiteetti: Home Assistant omistaa lähdeentiteetin; RUBISE tarkkailee sen tilaa sidonnan kautta.",
            "bullet4": "Mukautettu: RUBISE tai ulkoinen integraatio omistaa tapahtumien toimituksen manuaalisesti luodulle identiteetille.",
            "bullet5": "Hallitsematon: toimintaa on olemassa ilman kanonista hallittua tietuetta, eikä siihen luoteta automaattisesti.",
            "bullet1": "Integroitu RF Bridge: RF Bridge omistaa pariutuksen ja radion metatiedot; Anturienhallinta peilaa hallitun identiteetin.",
            "bullet6": "Ulkoisten tapahtumien normalisointi: kartoitus muuntaa valitun Home Assistant -tapahtuman hallituksi anturitapahtumaksi.",
            "bullet2": "MQTT: MQTT-hallinta omistaa tilaukset ja payloadin kuljetuksen; Anturit-sidonta kartoittaa payloadit normalisoiduiksi tapahtumiksi.",
            "body": "Lähdenimike kertoo, mikä osajärjestelmä omistaa etsinnän ja kuljetuksen. Anturienhallinta omistaa jaetun identiteetin ja hälytyskäytännön."
          },
          "ha": {
            "title": "Home Assistant -entiteettianturit",
            "bullet3": "Valitse aktiiviset tilat, jotka vastaavat entiteetin todellista verkkotunnusta ja laiteluokkaa.",
            "bullet1": "Käytä Laitteet -> Hälytysanturit tukemien binary_sensor-entiteettien etsimiseen ja yhdistämiseen.",
            "bullet4": "Älä sido RUBISEn luomaa yhteensopivuuspeiliä takaisin samaan anturiputkeen.",
            "body": "Home Assistant -entiteettisidonnat tarkkailevat olemassa olevaa entiteettiä ja muuntavat määritetyt aktiiviset tilat RUBISE-tapahtumiksi.",
            "bullet2": "Lähdeentiteetti pysyy Home Assistantin omistuksessa; sen poistaminen siellä jättää RUBISE-sidonnan ei saatavilla -tilaan, kunnes se korjataan tai poistetaan."
          },
          "zonesModes": {
            "title": "Vyöhykkeet ja viritystilat",
            "bullet2": "Anturin siirtäminen muuttaa sitä, mitä vyöhyketason tilasääntöjä siihen sovelletaan.",
            "bullet3": "Tilakohtaiset anturipoikkeukset voivat ohittaa laajemman vyöhykekäyttäytymisen.",
            "bullet1": "Uudet anturit voivat alkaa tilassa Määrittämätön, kunnes sijoitat ne tarkoituksella.",
            "body": "Vyöhykkeet ryhmittelevät anturit alueen tai tarkoituksen mukaan. Viritystilat päättävät, mitkä vyöhykkeet ja anturipoikkeukset ovat suojattuja.",
            "bullet4": "Tarkista sisääntuloviiveen ja välittömän laukaisun käytäntö, kun olet muuttanut oven, ulkokehän tai sisätilan anturin vyöhykettä."
          },
          "edgeCases": {
            "title": "Tärkeitä reunatapauksia",
            "bullet2": "Ei saatavilla oleva Home Assistant -entiteetti ei voi tarjota tuoretta siirtymää.",
            "bullet3": "Retained MQTT -viesti voidaan vastaanottaa ja silti tarkoituksella hylätä.",
            "bullet1": "Käytöstä poistetulla anturilla voi yhä olla vanhaa historiaa, mutta se ei osallistu normaalisti.",
            "bullet5": "Tunnuksen poistaminen ja uudelleenluonti edustaa uutta anturi-instanssia, vaikka näkyvä tunnus käytettäisiin uudelleen.",
            "body": "Lähde voi olla kunnossa, vaikka sen sidonta tai käytäntö estää hälytyksen tuloksen, ja päinvastoin.",
            "bullet4": "Kaksi sidontaa yhdelle identiteetille voi tuottaa kaksoistoimintaa, ellei lähde tarjoa vakaita tapahtumatunnuksia tai jäähtymiskäyttäytymistä."
          },
          "security": {
            "title": "Tietoturva ja yksityisyys",
            "bullet1": "Käytä todennettua MQTT:tä, rajattua verkkokäyttöä, täsmällisiä topiceja ja ei-retained-turvaviestejä.",
            "bullet4": "Käytä vähimmän oikeuden periaatetta ulkoisille integraatioille ja poista vaarantunut lähde käytöstä ennen sen tutkimista.",
            "bullet2": "Suojaa anturimuokkaukset, poisto, ulkoisten tapahtumien kartoitukset ja lähdeasetukset olemassa olevalla Asetuslukon käytännöllä.",
            "bullet3": "Tavallinen diagnostiikka ei saa paljastaa raakoja payloadeja, tunnisteita, PIN-koodeja, tageja, webhook-salaisuuksia tai koordinaatteja.",
            "body": "Anturisyötteet voivat käynnistää turvatoimia, joten kuljetuksia ja asetusten käyttöoikeutta tulee käsitellä luotettuina ohjauspintoina.",
            "warning": "Luotettu kuljetus ei tee jokaisesta saapuvasta anturitunnuksesta luotettavaa. Identiteetti ja käytäntö on silti määritettävä tarkoituksella."
          },
          "useCases": {
            "title": "Yleisiä asennusmalleja",
            "body": "Valitse yksi selkeä omistuspolku jokaiselle fyysiselle lähteelle.",
            "bullet5": "Kolmannen osapuolen tapahtumaintegraatio: ulkoisen tapahtuman kartoitus vakaaseen hallittuun tunnukseen.",
            "bullet2": "Sisätilan PIR: aktiivinen/ei-aktiivinen-liikekartoitus toiminnan ryhmittelyllä luettavaa historiaa varten.",
            "bullet4": "Olemassa oleva MQTT-laite: anturikohtainen täsmällinen topic-sidonta retained-viestit pois käytöstä.",
            "bullet1": "Ovikontakti: tilallinen auki/kiinni-kartoitus, sisäänkäynti- tai ulkokehävyöhyke, valinnainen sisääntuloviive.",
            "bullet3": "Savu- tai vesianturi: nimenomainen havaittu/vapaa-kartoitus, turvallisuuteen keskittyvät huomautukset ja huolellisesti valittu osallistuminen hälytykseen."
          },
          "custom": {
            "title": "Mukautetut hallitut anturit",
            "bullet3": "Ulkoinen integraatio vastaa edelleen luotettavasta toimituksesta ja kaksoiskappaleiden poistosta.",
            "bullet1": "Mukautettu anturi ilman sidontaa on toimeton, kunnes syöttö tai integraatio lähettää toimintaa.",
            "warning": "Manuaalinen syöttö on toiminnallinen testi ja voi laukaista hälytyksen, kun nykyinen käytäntö sen sallii.",
            "bullet2": "Pidä sama anturitunnus yhden fyysisen lähteen koko eliniän, jotta vyöhykkeet, historia ja säännöt pysyvät johdonmukaisina.",
            "body": "Mukautettu anturi on vakaa hallittu identiteetti manuaaliseen testaukseen tai ulkoiseen integraatioon, joka ei käytä sisäänrakennettua lähdehallintaa."
          },
          "overview": {
            "title": "Mitä Anturienhallinta tekee",
            "bullet3": "Pelkkä toimintahistoria ei automaattisesti tee tuntemattomasta lähteestä luotettua tai hälytykseen kykenevää.",
            "bullet2": "RF Bridge, MQTT, Home Assistant -entiteetit, mukautetut integraatiot ja ulkoiset tapahtumat kulkevat kaikki yhden normalisoidun anturiputken kautta.",
            "bullet1": "Hallitulla anturilla on vakaa anturitunnus, näyttönimi, tyyppi, käyttöönottotila, lähteen metatiedot, sidonnat ja käytäntökonteksti.",
            "body": "Anturienhallinta on anturin identiteetin ja hälytyskäytännön kanoninen rekisteri. Lähdeosiot ovat näkymiä samoihin hallittuihin tietueisiin, eivät erillisiä anturitietokantoja."
          },
          "controls": {
            "title": "Mitä ohjaimet muuttavat",
            "warning": "Syötä toiminta käyttää todellista anturiputkea. Käytä sitä vain tarkoitukselliseen testiin.",
            "bullet2": "Nollaa tilastot tyhjentää johdetut laskurit, ei hallittua anturia tai sen asetuksia.",
            "bullet4": "Poisto on lähdetietoinen ja poistaa hallitun tietueen sekä omistetut viittaukset vahvistuksen jälkeen.",
            "body": "Muokkaus muuttaa identiteetti- ja käytäntökenttiä. Sidontaohjaimet muuttavat sitä, miten lähde tavoittaa kyseisen identiteetin.",
            "bullet3": "Tyhjennä historia poistaa tallennetun toiminnan huoltosuojausten mukaan, ei anturin määritystä.",
            "bullet1": "Ota käyttöön tai poista käytöstä ohjaa, osallistuuko anturi tavalliseen käsittelyyn; se ei poista historiaa."
          },
          "mqtt": {
            "title": "MQTT-anturit ja sidonnat",
            "bullet4": "Retained-turvaviestit hylätään oletuksena toiston estämiseksi uudelleenkäynnistyksen jälkeen.",
            "bullet3": "Jaetut topicit voivat vaatia täsmäävän anturitunnuksen, jotta yksi viesti tavoittaa vain tarkoitetun sidonnan.",
            "warning": "Älä koskaan julkaise komentoja, tunnisteita, tagilukuja tai aktiivisia hälytysanturitapahtumia MQTT:n retain-lipulla.",
            "bullet1": "Anturikohtainen sidonta tilaa yhden täsmällisen, ei-varatun topicin ja kartoittaa määritetyt teksti- tai JSON-arvot.",
            "bullet2": "Tekstikartoitukset ovat oletuksena täsmällisiä ja kirjainkoon huomioivia. JSON-polut ovat yksinkertaisia pisteillä erotettuja ominaisuuspolkuja, eivät täysiä JSONPath-lausekkeita.",
            "bullet5": "Virheelliset, kartoittamattomat, epäsopivat, retained- tai tilaamattomat payloadit eivät laukaise hälytystä; tarkista MQTT-diagnostiikasta turvallinen syy.",
            "body": "MQTT voi toimittaa normalisoituja yleisiä anturitapahtumia tai yksinkertaisia anturikohtaisia tilapayloadeja. Molemmat reitit kulkevat tavallisen hallitun anturiputken kautta."
          },
          "unmanaged": {
            "title": "Hallitsemattomat toimintalähteet",
            "bullet2": "Ylennä lähde vasta, kun olet tunnistanut sen alkuperän, tyypin ja aiotun vyöhykkeen.",
            "bullet1": "Ne näkyvät tarkistusta ja diagnostiikkaa varten, mutta niihin ei automaattisesti luoteta tavallisina hälytysantureina.",
            "bullet3": "Automaattisten ylennyskäytäntöjen tulisi rajoittua luotettuihin kuljetuksiin ja hyvin muodostettuihin normalisoituihin tapahtumiin.",
            "body": "Hallitsemattomat rivit ovat ilmestyneet toimintaan tai tilastoihin, mutta niillä ei vielä ole kanonista hallittua anturitietuetta.",
            "warning": "Tuntematon tunnus voi olla kohinaa, vanhentunut integraatio tai epäluotettava tapahtumalähde. Tutki se ennen ylennystä."
          },
          "externalEvents": {
            "title": "Ulkoisten tapahtumien normalisointi",
            "bullet3": "Esikatselu validoi kartoituksen lähettämättä hälytystapahtumaa.",
            "bullet4": "Tuntemattomien anturien käsittely määrää, ohitetaanko uusi identiteetti, tarkistetaanko se vai ylennetäänkö se.",
            "warning": "Normalisoi tapahtumia vain luotetuista integraatioista. Muuten Home Assistant -tapahtumasta voi tulla hälytyssyöte.",
            "bullet2": "Käytä staattista anturitunnusta yhdelle omistetulle lähteelle tai dynaamista polkua luotetulle usean anturin tapahtumavirralle.",
            "body": "Ulkoisen tapahtuman kartoitus kuuntelee yhtä Home Assistant -tapahtumatyyppiä ja muuntaa sen kentät normalisoiduksi RUBISE-anturitapahtumaksi.",
            "bullet1": "Määritä tapahtumatyyppi sekä anturin tunnuksen ja tapahtuman ominaisuuspolut; nimi, tyyppi, tila ja aikaleima ovat valinnaisia."
          },
          "testing": {
            "title": "Anturin lisääminen ja testaus turvallisesti",
            "bullet4": "Pidä valtuutettu virityksen poistotapa saatavilla jokaisen live-hälytystestin ajan.",
            "warning": "Esikatselutyökalut eivät muuta mitään; Syötä toiminta ja todelliset lähdetapahtumat muuttavat.",
            "bullet1": "Käytä ensin RF-pariutusta, MQTT-diagnostiikkaa, Home Assistant -entiteetin tilaa tai lähdeintegraation omaa testiä.",
            "bullet2": "Varmista hallittu tunnus, tyyppi, käyttöönottotila, vyöhyke, viritystilaan osallistuminen ja odotettu aktiivinen/vapaa-kartoitus.",
            "bullet3": "Suorita ensimmäinen fyysinen toimintatesti, kun hälytyksen viritys on poistettu, ja varmista historia ennen hallitun viritystilan testausta.",
            "body": "Aloita lähteen omistajasta, luo tai etsi identiteetti, varmista sen sidonta ja varmista sitten käytäntö ennen viritettyä testiä."
          },
          "pipeline": {
            "title": "Normalisoitu tapahtumaputki",
            "bullet4": "Normalisoitu tapahtuma voi päivittää tilaa ja historiaa laukaisematta hälytystä.",
            "bullet1": "Lähteen kuljetus vastaanottaa tapahtuman ja ratkaisee sen sitten hallituksi anturin identiteetiksi.",
            "bullet2": "Anturin tyyppi ja kartoitettu tapahtuma määräävät aktiivisen, ei-aktiivisen, auki-, kiinni-, havaittu- tai vapaa-käyttäytymisen.",
            "bullet3": "Käyttöönottotila, vain huomautus -sijoitus, vyöhykkeen jäsenyys, tilakäytäntö, sisääntuloviive ja muut suojaukset ratkaisevat lopputuloksen.",
            "body": "RUBISE muuntaa jokaisen tuetun lähteen normalisoiduksi anturitapahtumaksi ennen anturi-, vyöhyke-, tila- ja hälytyssääntöjen soveltamista."
          },
          "identity": {
            "title": "Anturin identiteetti ja vakaat tunnukset",
            "bullet1": "Näyttönimen muuttaminen ei muuta anturin tunnusta.",
            "bullet3": "Todellinen hallittu poisto poistaa omistetut viittaukset ja vapauttaa tunnuksen tarkoitukselliseen uudelleenkäyttöön.",
            "warning": "Älä koodaa PIN-koodeja, tageja, tunnisteita, koordinaatteja tai muita salaisuuksia anturien tunnuksiin tai nimiin.",
            "bullet2": "Useat sidonnat voivat syöttää samaa hallittua identiteettiä, kun ne edustavat samaa fyysistä anturia.",
            "body": "Anturin tunnus on RUBISEn sisäinen sopimus sidontojen, vyöhykkeiden, tilojen, historian, huomautusten, reseptien ja integraatioiden välillä."
          },
          "states": {
            "title": "Anturityypit, tilat ja tapahtumat",
            "bullet1": "Ovi-, kontakti- ja ikkunalähteet kartoitetaan yleensä tiloihin auki ja kiinni.",
            "bullet4": "Tuntemattomia tyyppejä käsitellään varovaisesti, kunnes niiden merkitys on määritetty.",
            "bullet3": "Savu-, hiilimonoksidi-, vesi- ja tärinäanturien tulisi käyttää nimenomaisia havaittu/vapaa- tai märkä/kuiva-kartoituksia.",
            "bullet5": "Kaukosäädin- ja painiketapahtumat vaativat nimenomaisen käytännön, ennen kuin ne saavat pyytää hälytys-, SOS- tai reseptitoimintoja.",
            "bullet2": "Liike- ja PIR-lähteet kartoitetaan yleensä tiloihin aktiivinen ja ei-aktiivinen; toistuva toiminta voidaan ryhmitellä näyttöä varten viivyttämättä ensimmäistä hälytystapahtumaa.",
            "body": "Anturityyppi antaa tapahtumille merkityksen. Ovet ja kontaktit ovat tilallisia; liike-, tärinä-, savu-, vesi- ja kaukosäädinsyötteillä voi olla erilaiset aktiivinen- ja vapaa-semantiikat."
          },
          "sosRecipes": {
            "title": "SOS, Reseptit ja etäsyötteet",
            "bullet3": "Kaukosäädin- ja painikeantureille tulisi antaa yksi selkeä tarkoitus kaksoistoimintojen välttämiseksi.",
            "body": "Hätälähteet ja automaatiolaukaisimet käyttävät nimenomaisia käytäntöjä hallitun anturin identiteetin päällä.",
            "bullet1": "SOS / Pakko -lähteet määritetään erikseen ja ne voivat olla vain hätätilanteisiin tai osallistua myös hälytykseen.",
            "warning": "Testaa hätä- ja automaatiosyötteet vasta, kun olet varoittanut jokaista henkilöä, joka voi saada ilmoituksia tai laitetoimintoja.",
            "bullet2": "Älyviritysliipaisimet voivat pyytää virittämistä tavallisen hälytysputken kautta; ne eivät koskaan ohita sen tila- ja valtuutussääntöjä."
          },
          "history": {
            "title": "Historia, tilastot ja lämpökartta",
            "bullet4": "Hälytyshistoria kirjaa hälytyksen tulokset, ei jokaista kuljetustason viestiä.",
            "bullet3": "RF-diagnostiikka ja lähdelokit voivat säilyttää kuljetuskontekstia erillään tavallisesta anturihistoriasta.",
            "bullet2": "Tilastojen nollaus, toimintahistorian tyhjennys, lämpökartan siivous ja hallittu poisto ovat erillisiä toimintoja.",
            "bullet1": "Toiminnan ryhmittely muuttaa vain esitystapaa; ensimmäinen normalisoitu tapahtuma saavuttaa hälytyksen arvioinnin heti.",
            "body": "Anturitoiminta tukee viimeaikaista toimintaa, anturihistoriaa, tilastoja, lämpökartan analytiikkaa ja hälytystapahtuman kontekstia."
          },
          "rf": {
            "title": "Integroidut ja ulkoiset RF-anturit",
            "warning": "Varmista protokolla, koodi, anturityyppi ja vyöhyke, ennen kuin testaat RF-lähdettä hälytyksen ollessa viritetty.",
            "bullet3": "Ulkoiset yhteensopivuustapahtumat ovat vain lähtötapahtumia, eikä niitä koskaan hyväksytä takaisin RUBISEen RF-havaintoina.",
            "bullet4": "Integroidun RF-anturin poisto poistaa sen pariutetun RF Bridge -tietueen omistavan hallinnan kautta.",
            "bullet1": "Muokkaa hallittua nimeä tai tyyppiä täällä; integroidun RF:n metatiedot synkronoidaan takaisin pariutettuun tietueeseen.",
            "bullet2": "Valinnaiset Home Assistantin RF binary sensorit ovat yhteensopivuuspeilejä, eivät toinen lähde, jota pitäisi syöttää takaisin RUBISEen.",
            "body": "Pariuta ja diagnosoi integroidut 433 MHz:n anturit RF Bridgessä. Pariutettu tietue peilataan Anturienhallintaan samalla vakaalla anturitunnuksella."
          },
          "alerts": {
            "title": "Anturihuomautukset ja vain huomautusanturit",
            "bullet2": "Vain huomautus -toiminta voi silti näkyä anturihistoriassa ja diagnostiikassa.",
            "bullet3": "Ajastukset, jäähtymisajat, kohteet ja toimitustapa kuuluvat Anturihuomautus-säännölle.",
            "warning": "Suojatun anturin siirtäminen tilaan vain huomautus poistaa sen hälytyksen laukaisusta kaikissa tiloissa.",
            "body": "Anturihuomautukset voivat ilmoittaa anturitoiminnasta riippumatta hälytyksen pääasiallisesta elinkaaresta.",
            "bullet1": "Piilotettu vain huomautus -vyöhyke pitää anturin Anturihuomautusten käytettävissä ja sulkee sen pois tavallisesta hälytyksen laukaisusta."
          }
        },
        "snapshot": {
          "managed": "Hallitut anturit",
          "enabled": "Käytössä olevat anturit",
          "alertOnly": "Vain huomautusanturit",
          "unassigned": "Määrittämättömät anturit",
          "externalMappings": "Ulkoisten tapahtumien kartoitukset",
          "unmanaged": "Hallitsemattomat toimintalähteet"
        },
        "intro": "Ymmärrä anturin identiteetti, lähteen omistajuus, sidonnat, osallistuminen hälytykseen, testaus ja turvallinen poisto RUBISE Home Alarmissa.",
        "safetyNote": "Anturimuutokset voivat muuttaa sitä, mikä laukaisee hälytyksen. Tarkista anturin vyöhyke, käyttöönottotila, sidonnat ja viritystilaan osallistuminen, ennen kuin luotat siihen."
      },
      "cameras": {
        "snapshot": {
          "managed": "Hallitut kamerat",
          "alerts": "Huomautuksiin käytössä olevat kanavat",
          "alarm": "Hälytykseen käytössä olevat kanavat"
        },
        "related": {
          "sensors": "Avaa Anturit",
          "zones": "Avaa Vyöhykkeet",
          "modes": "Avaa Tilat",
          "alerts": "Avaa Anturihuomautukset",
          "cameras": "Avaa Kamerat"
        },
        "sections": {
          "testing": {
            "title": "Testaus",
            "bullet1": "Testi ei vaimenna tuotannon hälytysten käsittelyä. Testaa huolellisesti, kun hälytys on viritetty.",
            "bullet2": "Tarkista viimeisin havainto, lähteen saatavuus, jonon syvyys ja ONVIF-uudelleenyhdistämisen tila.",
            "body": "Suorita passiivinen kameran havaintotesti, laukaise Henkilö ja yleinen Liike erikseen ja varmista, että vain määritetty Henkilö-anturi siirtyy hälytyspolkuun."
          },
          "privacy": {
            "title": "Yksityisyys",
            "warning": "Älä sijoita salasanallisia striimi-URL-osoitteita kameroiden nimiin, topiceihin tai manuaalisten lähteiden nimikkeisiin.",
            "body": "RUBISE tallentaa kameran identiteetin, havaintotyypin, aikaleiman ja hälytyksen kontekstin. Se ei tallenna videota, ääntä, kasvoja tai asennuksen otoksia."
          },
          "onvif": {
            "title": "Suora ONVIF",
            "bullet1": "Etsi paikallinen laite tai anna sen yksityinen IP-osoite ja portti, testaa tunnukset ja tarkista sitten profiilit ja topicit.",
            "bullet3": "Tunnukset säilytetään HA:n asetusmerkinnässä, ei RUBISEn kamerarekisterissä tai siirrettävässä Anturit-varmuuskopiossa.",
            "bullet2": "Suorat topicit alkavat vain diagnostiikkana. Tarkkaile todellista topicia ja täsmällistä boolean-kohdetta, ennen kuin ylennät Henkilö-kanavan.",
            "warning": "Epäonnistunut ONVIF-yhteys vaikuttaa vain kyseiseen suoraan kameraan; linkitä tunnukset uudelleen palautettuasi toiseen HA-asennukseen.",
            "body": "Käytä HA ONVIF -entiteettejä, kun kamera on jo määritetty Home Assistantissa. Suora ONVIF on tarkoitettu paikallisille kameroille, jotka tarvitsevat erillisen tapahtumapolun."
          },
          "sources": {
            "title": "Kameralähteet",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC ja otokset ovat mediapolkuja, eivät havaintolähteitä.",
            "bullet1": "Käytä manuaalista sidontaa NVR-laitteille, malliententiteeteille ja kameralaitteen ulkopuoliselle analytiikalle. Erota kanava Anturienhallinnassa, kun se tarvitsee eri vyöhykkeen.",
            "body": "Home Assistantin kamerat tarjoavat saman laitteen binary sensorit ja tapahtumaentiteetit automaattisesti, mukaan lukien laitteet, joilla on useita ONVIF-videoprofiileja."
          },
          "overview": {
            "title": "Kameran omistajuus",
            "body": "Kamera on laite, jolla on itsenäiset media- ja havaintoominaisuudet. RUBISE käyttää havaintojen metatietoja; Home Assistant ja kameraintegraatio omistavat videon, koodekit, striimit ja valmistajakohtaiset ohjaimet."
          },
          "alerts": {
            "title": "Huomautukset ja kunto",
            "bullet1": "Järjestelmän kunto varoittaa, kun käytössä oleva, aktiivisesti käytetty kameran havaintolähde puuttuu tai ei ole saatavilla.",
            "body": "Huomautus ja Hälytyksen laukaisu ovat toisistaan riippumattomia kanavaohjaimia. Anturihuomautus-säännöt voivat kohdistua täsmällisiin kanaviin yhdellä Kameraanturilla. Pelkkä offline-media ei kumoa toimivaa havaintoentiteettiä."
          },
          "media": {
            "title": "Media ja ohjaimet",
            "bullet2": "Käytä omistavaa HA-integraatiota valmistajakohtaisiin ohjaimiin ja striimiasetuksiin.",
            "bullet1": "Vain videolähde ei voi laukaista hälytystä ilman havaintoentiteettiä.",
            "body": "Avaa kamera käyttää Home Assistantin kameranäkymää. Ota otos pyytää kertaluonteisen HA-välityskuvan asennusta varten, eikä sitä tallenneta RUBISEen."
          },
          "recovery": {
            "title": "Korjaus ja palautus",
            "bullet2": "Siirrettävät Anturit-varmuuskopiot sisältävät kameran metatiedot ja kanavat mutta eivät suorien ONVIF-yhteyksien salasanoja.",
            "bullet1": "Käytöstä poistetut kamerat säilyttävät tietueensa mutta eivät käsittele tapahtumia. Pois suljetut kamerat pysyvät aktiivisen etsinnän ulkopuolella.",
            "body": "Päivitä ominaisuudet lisätäksesi uusia HA-havaintoentiteettejä korvaamatta olemassa olevia kartoituksia. Sido olemassa oleva kanava uudelleen säilyttääksesi sen Anturienhallinnan tunnuksen."
          },
          "personOnly": {
            "title": "Vain Henkilö -hälytysasetus",
            "warning": "Uusia kanavia havainnoidaan passiivisesti; huomautus- ja hälytysreitit ovat aluksi pois.",
            "bullet1": "Jätä yleinen Liike vain havaituksi tai ota Anturihuomautukset käyttöön ottamatta hälytyksen laukaisua käyttöön.",
            "bullet2": "Kanavan nimi voi viitata Henkilön havaitsemiseen, mutta ei todista, että tapahtumia toimitetaan. Varmista ensin live-siirtymä.",
            "body": "Rekisteröi kamera, ota Hälytyksen laukaisu käyttöön sen havaitulla Henkilö-kanavalla ja määritä sitten sen hallittu Kameraanturi sisäänkäyntivyöhykkeeseen kohdassa Anturit tai Vyöhykkeet. Valitse viritystilaan osallistuminen siellä."
          }
        },
        "title": "Kameroiden ohje",
        "intro": "Yhdistä kameran havainnot RUBISEen siirtämättä videokuljetusta tai analyysia hälytysintegraatioon.",
        "safetyNote": "Kameran havaintojen muutokset voivat vaikuttaa hälytyksen kattavuuteen. Varmista täsmällinen Henkilö-lähde ja sen vyöhyke, ennen kuin luotat siihen."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "Poistetut laitteet vaikuttavat {{count}} ilmoitusreittiin. Tarkista palautus tai korvaa reitit.",
      "notifications_one": "Poistetut laitteet vaikuttavat {{count}} ilmoitusreittiin. Tarkista palautus tai korvaa reitti.",
      "recipes": "Poistetut laitteet vaikuttavat {{count}} Älyviritys-ilmoituksen tai Pikaviritys-riippuvuuteen.",
      "recipes_one": "Poistettu laite vaikuttaa {{count}} Älyviritys-ilmoituksen tai Pikaviritys-riippuvuuteen.",
      "sos": "Poistetut laitteet vaikuttavat {{count}} SOS-toimituksen tai luotetun laitteen riippuvuuteen. Tietoturvavaltuus vaatii manuaalisen uudelleenhyväksynnän.",
      "sos_one": "Poistettu laite vaikuttaa {{count}} SOS-toimituksen tai luotetun laitteen riippuvuuteen. Tietoturvavaltuus vaatii manuaalisen uudelleenhyväksynnän.",
      "action": "Tarkista poistetut laitteet"
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Esikatsele palautusta",
        "package": "Tuo salattu paketti",
        "export": "Vie salattu paketti",
        "apply": "Palauta täsmäävät merkinnät",
        "raw": "Palauta raaka holvi ja avain",
        "download": "Lataa salattu paketti"
      },
      "title": "Sormenjälkiholvin palautus",
      "raw": {
        "vault": "Sormenjälkiholvin raaka tiedosto",
        "key": "Sormenjälkiholvin raaka avaintiedosto"
      },
      "package": {
        "file": "Salattu palautuspaketti",
        "passphrase": "Palautuspaketin tunnuslause",
        "newPassphrase": "Uusi palautuspaketin tunnuslause"
      },
      "errors": {
        "fileRequired": "Valitse kaikki tarvittavat palautustiedostot.",
        "fileTooLarge": "Sormenjälkien palautustiedostojen on oltava enintään 4 Mt."
      },
      "preview": "Täsmäsi {{matched}}, ristiriitoja {{conflicts}}, ohitettu {{ignored}}.",
      "exported": "Salattu sormenjälkien palautuspaketti ladattu.",
      "acknowledgement": "Ymmärrän, että tämä toiminto käsittelee uudelleenkäytettävää moduulin valtuutusaineistoa.",
      "description": "Palauta uudelleenkäytettävä Grow-moduulin valtuutusaineisto erillään tavallisista siirrettävistä varmuuskopioista.",
      "restored": "Puuttuvat täsmäävät holvimerkinnät palautettu. Jokainen vaikutuksen alainen lukija vaatii nyt uuden live-varmennuksen.",
      "warning": "Tämä aineisto voi valtuuttaa suojatut sormenjälkimoduulit. Säilytä viedyt paketit offline-tilassa äläkä koskaan sisällytä niitä diagnostiikkaan tai tavallisiin varmuuskopioihin."
    },
    "mqttWizard": {
      "title": "Lisää MQTT-anturi",
      "steps": {
        "confirm": "Vahvista",
        "details": "Nimi",
        "done": "Valmis",
        "listen": "Kuuntele",
        "ecosystem": "Laitetyyppi",
        "import": "Valitse laitteet",
        "test": "Testi",
        "protect": "Suojaa"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Anturit, jotka vastaanottaa rtl_433-radiovastaanotin."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shellyn ovi-, ikkuna- ja liiketunnistimet sekä Shellyn tulot."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-kytkimet ja -tulot, jotka on kytketty oven, ikkunan tai liikkeen kontaktiin."
        },
        "generic": {
          "name": "Muu laite",
          "description": "Mikä tahansa muu laite: anna kuunneltava topic."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-anturit Zigbee2MQTT:n kautta. Voit myös tuoda ne kaikki kerralla."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz:n anturit, jotka vastaanottaa Tasmotaa ajava Sonoff RF Bridge."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "MQTT:hen julkaisevat ESPHomen binary sensorit."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz:n anturit, jotka vastaanottaa OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Laite",
        "topic": "Topic",
        "code": "Koodi",
        "sensorType": "Anturin tyyppi",
        "name": "Nimi",
        "sensorId": "Anturin tunnus",
        "stateField": "Tilakenttä",
        "health": "Kuntoraportointi",
        "learnTopic": "Kuunneltava topic",
        "baseTopicHelp": "Yleensä zigbee2mqtt.",
        "baseTopic": "Zigbee2MQTT:n perusaihe (base topic)",
        "sensorIdHelp": "Pieniä kirjaimia, numeroita ja alaviivoja.",
        "learnTopicHelp": "Esimerkiksi home/garage/#. Koko brokerin jokerimerkkiä ei sallita.",
        "protection": "Suojaus",
        "advanced": "Lisäasetukset"
      },
      "actions": {
        "listen": "Aloita kuuntelu",
        "stop": "Pysäytä",
        "back": "Takaisin",
        "next": "Seuraava",
        "add": "Lisää anturi",
        "refresh": "Päivitä",
        "useSecondCode": "Käytä sitä",
        "finish": "Valmis",
        "saving": "Tallennetaan…",
        "addAnother": "Lisää toinen",
        "listenAgain": "Kuuntele uudelleen",
        "importDevices": "Tuo laitteet",
        "importSelected": "Tuo {{count}}",
        "importSelected_one": "Tuo {{count}}",
        "swap": "Vaihda kaksi arvoa keskenään",
        "advanced": "Määritä sen sijaan manuaalisesti",
        "turnOnInput": "Ota MQTT-anturisyöte käyttöön",
        "walkTest": "Suorita täysi kävelytesti"
      },
      "values": {
        "open": "Auki",
        "closed": "Kiinni",
        "detected": "Havaittu",
        "clear": "Ei havaintoa",
        "active": "Aktiivinen",
        "inactive": "Ei aktiivinen",
        "wet": "Märkä",
        "dry": "Kuiva"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "ei mitään",
        "tamper": "peukalointi",
        "signal": "signaali",
        "battery": "paristo"
      },
      "badges": {
        "likely": "Todennäköisin",
        "alreadyAdded": "Jo lisätty",
        "bothStates": "Molemmat tilat nähty",
        "messages": "{{count}} viestiä",
        "messages_one": "{{count}} viesti"
      },
      "codeLabel": "Koodi {{code}}",
      "errors": {
        "nameRequired": "Anna nimi.",
        "unknown_preset": "Tuntematon laitetyyppi.",
        "invalid_topic": "Topic ei ole kelvollinen.",
        "nothingSelected": "Valitse vähintään yksi laite.",
        "topic_required": "Anna kuunneltava topic.",
        "invalid_base_topic": "Perusaihe ei ole kelvollinen.",
        "sensor_id_exists": "Anturi, jolla on tämä tunnus, on jo olemassa.",
        "generic": "MQTT-anturia ei voitu määrittää.",
        "noActiveValue": "Laukaistulle tilalle ei tallennettu arvoa.",
        "binding_overlap": "Toinen anturi käyttää jo tätä topicia ja arvoa.",
        "idFormat": "Käytä anturin tunnuksessa pieniä kirjaimia, numeroita ja alaviivoja.",
        "topic_too_broad": "Tuo topic kuuntelisi koko brokeria. Käytä kapeampaa topicia.",
        "mqtt_unavailable": "MQTT-silta ei ole käynnissä. Ota MQTT-silta ensin käyttöön MQTT-hallinnassa.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT ei vastannut. Tarkista perusaihe ja että Zigbee2MQTT on käynnissä.",
        "mqtt_bridge_off": "MQTT-anturisyöte on pois päältä. Ota se ensin käyttöön.",
        "unknown_zone": "Tuota vyöhykettä ei enää ole. Valitse toinen.",
        "invalid_protection": "Valitse, miten anturin tulisi suojata kotiasi.",
        "ha_mqtt_not_set_up": "Home Assistantin MQTT-integraatiota ei ole määritetty. Lisää se ensin kohdassa Asetukset → Laitteet ja palvelut.",
        "broker_disconnected": "Home Assistant ei ole yhteydessä MQTT-brokeriin. Tarkista broker ja MQTT-integraatio."
      },
      "listenEnded": "Kuuntelu pysäytetty",
      "confirmed": "Molemmat tilat vahvistettu.",
      "waiting": "Odotetaan anturia…",
      "done": "{{count}} anturia lisätty.",
      "done_one": "{{count}} anturi lisätty.",
      "listening": "Kuunnellaan… {{seconds}} s jäljellä",
      "autoClears": "Palautuu itsestään {{seconds}} s kuluttua",
      "loadingDevices": "Luetaan Zigbee2MQTT-laiteluetteloa…",
      "noDevices": "Tuettuja Zigbee2MQTT-antureita ei löytynyt.",
      "willTurnOnInput": "MQTT-anturisyöte otetaan käyttöön, kun tallennat.",
      "nothingHeard": "Mitään ei kuultu. Tarkista laitetyyppi ja kuuntele uudelleen.",
      "triggerNow": {
        "openmqttgateway": "Laukaise nyt anturi: avaa ovi tai paina kaukosäätimen painiketta.",
        "rtl_433": "Laukaise nyt anturi: avaa ovi tai paina kaukosäätimen painiketta.",
        "generic": "Laukaise nyt anturi. Viestin lähettävät laitteet näkyvät alla.",
        "tasmota": "Laukaise nyt anturi: avaa ovi tai ikkuna tai paina painiketta.",
        "esphome": "Laukaise nyt anturi: avaa ovi tai ikkuna tai kävele liiketunnistimen ohi.",
        "shelly": "Laukaise nyt anturi: avaa ovi tai ikkuna tai kävele liiketunnistimen ohi.",
        "zigbee2mqtt": "Laukaise nyt anturi: avaa ovi tai ikkuna, kävele liiketunnistimen edessä tai paina painiketta.",
        "tasmota_rf": "Laukaise nyt anturi: avaa ovi tai paina kaukosäätimen painiketta. RF-anturit toistavat koodinsa useita kertoja; se on normaalia."
      },
      "unconfirmedNote": "Vain yksi tila nähtiin. Voit jatkaa, mutta tarkista ensin arvot.",
      "inputOff": "MQTT-anturisyöte on pois päältä, joten MQTT-anturit eivät vielä tavoita hälytystä.",
      "doOpposite": "Tee nyt päinvastoin (sulje ovi tai ikkuna), jotta RUBISE voi vahvistaa molemmat tilat.",
      "ecosystemIntro": "Mistä anturi lähettää MQTT-viestinsä? RUBISE täyttää topicin ja arvot puolestasi.",
      "importIntro": "Valitse lisättävät anturit. Jokaiselle määritetään puolestasi tilakenttä, auki/kiinni-arvot, saatavuus ja paristo.",
      "secondCode": "Toinen koodi ({{code}}) saapui heti tämän jälkeen. Jos tämä on ovianturi, jolla on erilliset auki- ja kiinni-koodit, käytä sitä kiinni-koodina.",
      "readiness": {
        "blocked": {
          "input": "MQTT-anturisyöte on pois päältä, joten MQTT-anturit eivät vielä tavoita hälytystä.",
          "broker": "Home Assistant ei tavoita MQTT-brokeria juuri nyt.",
          "haMqtt": "Home Assistantin MQTT-integraatiota ei ole vielä määritetty, joten RUBISE ei kuule yhtään MQTT-laitetta."
        },
        "haMqtt": {
          "fix": "Määritä MQTT",
          "label": "Home Assistantin MQTT-integraatio",
          "help": "Lisää MQTT-integraatio (esimerkiksi Mosquitto broker -lisäosalla) kohdassa Asetukset → Laitteet ja palvelut."
        },
        "title": "Ennen kuin aloitat",
        "broker": {
          "fix": "Avaa MQTT-asetukset",
          "label": "Yhdistetty MQTT-brokeriin",
          "help": "Varmista, että broker on käynnissä ja että MQTT-integraation osoite, käyttäjätunnus ja salasana ovat oikein."
        },
        "input": {
          "label": "RUBISEn MQTT-anturisyöte",
          "help": "Ottaa käyttöön MQTT-sillan ja anturikohtaiset sidonnat."
        },
        "allReady": "MQTT on yhdistetty ja anturisyöte on päällä."
      },
      "test": {
        "waiting": "Odotetaan anturia…",
        "message": "viesti",
        "received": "Vastaanotettu: {{state}}",
        "policyOff": "Ohitetaan viritettynä: {{modes}}.",
        "policyInstant": "{{mode}}: hälytys soi heti.",
        "trigger": {
          "moment": "Laukaise se nyt kerran. RUBISE näyttää tässä, kun se kuulee sen.",
          "stateful": "Avaa ja sulje se nyt kerran. RUBISE näyttää tässä, kun se kuulee sen."
        },
        "policyNotify": "Se ilmoittaa ryhmälle {{group}} milloin tahansa eikä koskaan soita hälytystä.",
        "policyDelay": "{{mode}}: sinulla on {{seconds}} s aikaa poistaa viritys ennen kuin hälytys soi.",
        "triggerMany": "Laukaise jokainen anturi kerran. Jokainen saa rastin, kun RUBISE kuulee sen.",
        "sensorAlertsOn": "Anturihuomautukset olivat pois ja ovat nyt päällä, joten vaaratilanneilmoituksia voidaan lähettää."
      },
      "protect": {
        "none": "Ei vyöhykettä",
        "suggested": "Ehdotettu",
        "notify": "Ilmoita milloin tahansa",
        "noAlarmType": "Painikkeet ja kaukosäätimet eivät koskaan soita hälytystä; käytä niitä Resepteissä.",
        "noneHelp": "Ei suositella: anturi lasketaan jokaisessa viritystilassa, kunkin tilan omalla sisääntuloviiveellä.",
        "noneWarning": "Ilman vyöhykettä tämä anturi on aktiivinen jokaisessa viritystilassa: {{summary}}.",
        "noTargets": "Ryhmässä {{group}} ei ole vielä ketään, joten ilmoitukset eivät menisi minnekään. Lisää puhelin kohdassa Ilmoitukset.",
        "notifyHelp": "Ei koskaan soita hälytystä. Lähettää ilmoituksen ryhmälle {{group}} aina, kun se laukeaa, viritettynä tai ei.",
        "introHazard": "Savu-, vuoto- ja CO-anturit ilmoittavat yleensä milloin tahansa sen sijaan, että ne soittaisivat murtohälytystä.",
        "intro": "Miten tämän anturin tulisi suojata kotiasi? Jokaisen vaihtoehdon alla oleva rivi näyttää, mitä se tekee kussakin viritystilassa."
      }
    },
    "zonePolicy": {
      "off": "Pois",
      "instant": "Välitön",
      "delay": "{{seconds}} s virityksen poistoon",
      "unassignedWarning": "Ei vyöhykettä: aktiivinen jokaisessa viritystilassa, kunkin tilan omalla viiveellä. Valitse vyöhyke kohdassa Vyöhykkeet.",
      "autoZone": "RUBISE lisäsi anturin {{sensor}} vyöhykkeelle {{zone}}, kun siitä tuli ensimmäinen ilmoitus.",
      "changeZone": "Vaihda vyöhyke"
    }
  },
  "history": {
    "title": "Hälytyshistoria",
    "subtitle": "Tapahtumaloki · anturitoiminta · toisto",
    "panelFailed": "Hälytyshistoria-paneelin lataus epäonnistui",
    "loading": "Ladataan...",
    "failedToLoad": "Lataus epäonnistui",
    "failedToLoadData": "Datan lataus epäonnistui",
    "retry": "Yritä uudelleen",
    "refresh": "Päivitä",
    "csvLabel": "CSV",
    "exportCsv": "Vie CSV",
    "print": "Tulosta",
    "choosePrint": "Valitse tulostettava",
    "theme": "Teema",
    "noDataTitle": "Ei vielä dataa",
    "noDataDetail": "Tapahtumat näkyvät tässä, kun hälytysjärjestelmää käytetään.",
    "newActivity": "Uutta hälytystoimintaa havaittu",
    "dismiss": "Hylkää",
    "tabs": {
      "timeline": "Aikajana",
      "timelineShort": "Aika",
      "alarms": "Hälytykset",
      "alarmsShort": "Häl.",
      "sensors": "Anturit",
      "sensorsShort": "Ant.",
      "users": "Käyttäjät",
      "usersShort": "Käytt.",
      "heatmap": "Lämpökartta",
      "heatmapShort": "Läm.",
      "maintenance": "Huolto",
      "maintenanceShort": "Huol."
    },
    "date": {
      "today": "Tänään"
    },
    "common": {
      "unknown": "Tuntematon",
      "unknownMode": "Tuntematon tila",
      "unknownSensor": "Tuntematon anturi",
      "unknownAction": "tuntematon toiminto",
      "eventSingular": "{{count}} tapahtuma",
      "eventSingular_one": "{{count}} tapahtuma",
      "eventPlural": "{{count}} tapahtumaa",
      "eventPlural_one": "{{count}} tapahtuma",
      "triggerSingular": "{{count}} laukaisu",
      "triggerSingular_one": "{{count}} laukaisu",
      "triggerPlural": "{{count}} laukaisua",
      "triggerPlural_one": "{{count}} laukaisu",
      "itemSingular": "{{count}} vastaava kohde",
      "itemSingular_one": "{{count}} vastaava kohde",
      "itemPlural": "{{count}} vastaavaa kohdetta",
      "itemPlural_one": "{{count}} vastaava kohde",
      "itemForDaySingular": "{{count}} vastaava kohde tälle päivälle",
      "itemForDaySingular_one": "{{count}} vastaava kohde tälle päivälle",
      "itemForDayPlural": "{{count}} vastaavaa kohdetta tälle päivälle",
      "itemForDayPlural_one": "{{count}} vastaava kohde tälle päivälle",
      "noEvents": "Ei tapahtumia"
    },
    "themes": {
      "light": "Vaalea",
      "dark": "Tumma",
      "system": "Järjestelmä"
    },
    "themeFamilies": {
      "current": "Nykyinen teema",
      "blue": "Sininen / Oletus",
      "noir": "Noir",
      "red": "Punainen",
      "gold": "Kulta",
      "green": "Vihreä",
      "pink": "Pinkki",
      "barebones": "Perusversio"
    },
    "modes": {
      "disarmed": "Viritys poistettu",
      "armed_home": "Kotona",
      "armed_away": "Poissa",
      "armed_night": "Yö",
      "armed_vacation": "Loma",
      "armed_custom_bypass": "Mukautettu ohitus",
      "triggered": "Lauennut",
      "pending": "Odottaa",
      "arming": "Viritetään"
    },
    "contexts": {
      "instant": "Välitön",
      "triggered": "Lauennut"
    },
    "results": {
      "success": "onnistui",
      "failure": "epäonnistui",
      "blocked": "estetty",
      "warn": "varoitus",
      "cancelled": "peruttu"
    },
    "actions": {
      "arm_home": "Viritä kotona",
      "arm_away": "Viritä poissa",
      "arm_night": "Viritä yö",
      "arm_vacation": "Viritä loma",
      "arm_custom_bypass": "Viritä mukautettu ohitus",
      "disarm": "Poista viritys",
      "set_pin": "Aseta PIN",
      "set_delays": "Aseta viiveet",
      "failed_pin": "Epäonnistunut PIN",
      "locked_out": "Järjestelmän lukitus",
      "locked": "Hylätty (järjestelmä lukittu)",
      "command_pin_cancelled": "PIN-syöttö peruttu",
      "history_purge_recoverable": "Historia tyhjennetty",
      "history_cleanup": "Historian siivous",
      "history_restore": "Historia palautettu",
      "history_recovery_deleted": "Palautustilannekuva poistettu",
      "history_settings_update": "Historian asetukset päivitetty",
      "armed_with_open_sensors": "Viritetty avoimilla antureilla",
      "entry_delay_started": "Sisääntuloviive alkoi",
      "configuration_updated": "Asetukset päivitetty",
      "configuration_auto_configured": "Anturi määritetty automaattisesti",
      "configuration_created": "Asetuskohde luotu",
      "configuration_deleted": "Asetuskohde poistettu",
      "tag_run": "Tunnistetta käytetty"
    },
    "timeline": {
      "filters": {
        "trigger": "Hälytyksen laukeaminen",
        "trigger_event": "Laukaissut anturi",
        "sensor": "Anturitapahtuma",
        "user": "Viritys / virityksen poisto",
        "system": "Järjestelmä"
      },
      "types": {
        "trigger": "Hälytyksen laukeaminen",
        "trigger_event": "Laukaissut anturi",
        "sensor": "Anturitapahtuma",
        "user": "Käyttäjän toiminto",
        "system": "Järjestelmätapahtuma"
      },
      "openCalendar": "Avaa kalenteri",
      "calendar": "Kalenteri",
      "noMatchingEvents": "Mikään tapahtuma ei vastaa nykyisiä suodattimia.",
      "replay": "Toisto",
      "session": "Istunto",
      "details": {
        "mode": "Tila",
        "sensor": "Anturi",
        "events": "Tapahtumat",
        "closed": "Kiinni",
        "zone": "Vyöhyke",
        "context": "Konteksti",
        "id": "Tunnus",
        "type": "Tyyppi",
        "event": "Tapahtuma",
        "state": "Tila",
        "time": "Aika",
        "user": "Käyttäjä",
        "action": "Toiminto",
        "result": "Tulos",
        "details": "Tiedot"
      }
    },
    "alarms": {
      "noTriggers": "Hälytyksen laukeamisia ei ole vielä kirjattu.",
      "noSubEvents": "Alitapahtumia ei ole kirjattu."
    },
    "sensors": {
      "noActivity": "Anturitoimintaa ei ole vielä kirjattu."
    },
    "users": {
      "noActivity": "Käyttäjätoimintaa ei ole vielä kirjattu.",
      "correctPinLockout": "Oikea PIN - lukitus voimassa",
      "failedAttemptBefore": "{{count}} epäonnistunut yritys ennen oikeaa koodia",
      "failedAttemptBefore_one": "{{count}} epäonnistunut yritys ennen oikeaa koodia",
      "failedAttemptsBefore": "{{count}} epäonnistunutta yritystä ennen oikeaa koodia",
      "failedAttemptsBefore_one": "{{count}} epäonnistunut yritys ennen oikeaa koodia",
      "timestamp": "Aikaleima",
      "userId": "Käyttäjätunnus",
      "details": "Tiedot",
      "pinEntered": "PIN syötetty",
      "digits": "{{count}} numeroa",
      "digits_one": "{{count}} numero",
      "note": "Huomautus",
      "validPinRejected": "Kelvollinen PIN hylätty - järjestelmän lukitus aktiivinen",
      "unknown": "Tuntematon",
      "pinFailures": "PIN-virheet",
      "episode": "jakso {{number}}",
      "attemptSingular": "{{count}} yritys",
      "attemptSingular_one": "{{count}} yritys",
      "attemptPlural": "{{count}} yritystä",
      "attemptPlural_one": "{{count}} yritys",
      "lockedDuration": "lukittu {{duration}}",
      "noLockout": "ei lukitusta",
      "failedAttempts": "Epäonnistuneet yritykset",
      "systemLocked": "Järjestelmä lukittu",
      "duringLockout": "Lukituksen aikana",
      "correctPin": "Oikea PIN",
      "accessRejected": "Pääsy hylätty",
      "correctPinBadge": "OIKEA PIN"
    },
    "heatmap": {
      "noData": "Lämpökartalle ei ole saatavilla anturidataa.",
      "activeSensors": "Aktiiviset anturit",
      "events": "Tapahtumat",
      "anomalies": "Poikkeamat",
      "days": "{{count}} päivää",
      "days_one": "{{count}} päivä",
      "sensor": "Anturi",
      "eventSingular": "{{count}} tapahtuma",
      "eventSingular_one": "{{count}} tapahtuma",
      "eventPlural": "{{count}} tapahtumaa",
      "eventPlural_one": "{{count}} tapahtuma",
      "noEvents": "ei tapahtumia",
      "anomaly": "Poikkeama",
      "lastSeen": "Viimeksi nähty",
      "avgInterval": "Keskimääräinen väli",
      "samples": "Näytteet",
      "pattern": "Kaava",
      "activeDays": "Aktiiviset päivät",
      "totalEvents": "Tapahtumia yhteensä",
      "stateBreakdown": "Tilojen erittely",
      "lessThanOneDay": "< 1 päivä",
      "avgDays": "{{count}} päivää",
      "avgDays_one": "{{count}} päivä",
      "inRange": "{{count}} aikavälillä",
      "inRange_one": "{{count}} aikavälillä",
      "activeInRange": "Aktiiviset aikavälillä",
      "trackedAnalytics": "Seurattu analytiikka",
      "hiddenRows": "Piilotetut rivit",
      "showAllAnalytics": "Näytä kaikki analytiikkarivit",
      "showAllAnalyticsHelp": "Sisällytä seuratut analytiikkarivit, vaikka anturilla ei olisi ollut toimintaa valitulla aikavälillä.",
      "hide": "Piilota",
      "hideFromHeatmap": "Piilota lämpökartasta",
      "noActivityInRange": "Yhdelläkään anturilla ei ollut toimintaa valitulla {{days}} päivän aikavälillä. Käytä Näytä kaikki analytiikkarivit tarkistaaksesi vanhempia seurattuja antureita.",
      "status": {
        "current": "Nykyinen",
        "inactive": "Ei aktiivinen",
        "removed": "Poistettu",
        "history_only": "Vain historia",
        "analytics_only": "Vain analytiikka",
        "hidden": "Piilotettu"
      }
    },
    "calendar": {
      "previousMonth": "Edellinen kuukausi",
      "nextMonth": "Seuraava kuukausi",
      "close": "Sulje",
      "latest": "Uusin",
      "activeDaySingular": "{{count}} aktiivinen päivä tässä kuussa",
      "activeDaySingular_one": "{{count}} aktiivinen päivä tässä kuussa",
      "activeDayPlural": "{{count}} aktiivista päivää tässä kuussa",
      "activeDayPlural_one": "{{count}} aktiivinen päivä tässä kuussa",
      "noActivityThisMonth": "Ei toimintaa tässä kuussa",
      "jumpHere": "{{date}} - siirry tähän",
      "weekdays": {
        "su": "Su",
        "mo": "Ma",
        "tu": "Ti",
        "we": "Ke",
        "th": "To",
        "fr": "Pe",
        "sa": "La",
        "mon": "Maa",
        "tue": "Tii",
        "wed": "Kes",
        "thu": "Tor",
        "fri": "Per",
        "sat": "Lau",
        "sun": "Sun"
      }
    },
    "replay": {
      "title": "Toistotila",
      "stop": "Pysäytä",
      "noEvents": "Ei toistettavia tapahtumia."
    },
    "printDialog": {
      "title": "Tulosta {{title}}",
      "description": "Valitse mukaan otettavat päivät ja kohdetyypit, ennen kuin tulosteen esikatselu luodaan.",
      "allDays": "Kaikki päivät",
      "latest7": "Viimeiset 7 päivää",
      "latest30": "Viimeiset 30 päivää",
      "clearDays": "Tyhjennä päivät",
      "allTypes": "Kaikki {{type}}",
      "clearTypes": "Tyhjennä {{type}}",
      "daysHelp": "Rajaa arkisto vain niihin päiviin, jotka todella haluat paperille.",
      "typesHelp": "Säilytä vain tälle raportille tärkeät rivien luokat.",
      "noFilters": "Tämä välilehti ei tällä hetkellä tarjoa lisätulostussuodattimia, joten koko näkymä tulostetaan.",
      "cancel": "Peruuta",
      "print": "Tulosta",
      "defaultRecentNote": "Oletuksena viimeiset 7 päivää, jotta tulosteen esikatselu pysyy kevyenä. Vaihda kaikkiin päiviin aina, kun tarvitset koko arkiston.",
      "allRowsSummary": "Kaikki rivit nykyiseltä välilehdeltä",
      "allDaysSummary": "kaikki päivät",
      "allTypesSummary": "kaikki kohdetyypit",
      "unableToPrepare": "Tulostussuodattimia ei voitu valmistella",
      "printFailed": "Tulostus epäonnistui",
      "noDataForView": "Ei dataa tälle näkymälle.",
      "documentTitle": "Hälytyshistoria - {{title}}",
      "eventLog": "RUBISE Home Alarmin tapahtumaloki",
      "printed": "Tulostettu {{time}}",
      "rows": "Rivejä: {{count}}",
      "rows_one": "Rivi: {{count}}",
      "footer": "Luonut RUBISE Home Alarmin Historia-paneeli."
    },
    "printDatasets": {
      "timeline": "Aikajana",
      "alarms": "Hälytykset",
      "sensors": "Anturit",
      "users": "Käyttäjät",
      "heatmap": "Lämpökartta ({{days}} päivää)",
      "days": "Päivät",
      "itemTypes": "Kohdetyypit",
      "timelineItemTypes": "Aikajanan kohdetyypit",
      "alarmItemTypes": "Hälytyksen kohdetyypit",
      "sensorEventTypes": "Anturitapahtumien tyypit",
      "userActionTypes": "Käyttäjätoimintojen tyypit",
      "daysColumns": "Päivät / sarakkeet",
      "sensorStatus": "Anturin tila",
      "triggerSummary": "Laukaisuyhteenveto",
      "anomalySensors": "Poikkeavat anturit",
      "activeSensors": "Aktiiviset anturit",
      "idleSensors": "Joutilaat anturit",
      "statusAnomaly": "Poikkeama",
      "statusActive": "Aktiivinen",
      "statusIdle": "Joutilas"
    },
    "csv": {
      "ts": "Aikaleima",
      "type": "Tyyppi",
      "title": "Otsikko",
      "start": "Alku",
      "mode": "Tila",
      "initialSensor": "Alkuperäinen anturi",
      "eventTs": "Tapahtuman aikaleima",
      "eventSensor": "Tapahtuman anturi",
      "zone": "Vyöhyke",
      "context": "Konteksti",
      "day": "Päivä",
      "sensorId": "Anturin tunnus",
      "sensorName": "Anturin nimi",
      "sensorType": "Anturin tyyppi",
      "event": "Tapahtuma",
      "state": "Tila",
      "userId": "Käyttäjätunnus",
      "userName": "Käyttäjän nimi",
      "action": "Toiminto",
      "result": "Tulos",
      "details": "Tiedot",
      "time": "Aika",
      "sensor": "Anturi",
      "id": "Tunnus",
      "total": "Yhteensä",
      "lastSeen": "Viimeksi nähty",
      "status": "Tila"
    },
    "maintenance": {
      "title": "Historian huolto",
      "description": "Siivoa vanhaa toimintaa, hallitse säilytystä ja palauta viimeaikaiset huoltomuutokset. Aikajana pysyy pääasiallisena historianäkymänä.",
      "adminPin": "Ylläpitäjän PIN",
      "retention": {
        "title": "Säilytyskäytäntö",
        "description": "Valitse, kuinka kauan RUBISE säilyttää näkyvän historian ja palautustilannekuvat. Säilytys on lukittu 30 päivään tai pidemmäksi, paitsi että tietoturvatapahtumat voidaan säilyttää ikuisesti arvolla -1.",
        "security": "Tietoturvatapahtumien säilytyspäivät",
        "foreverHint": "Käytä -1 säilyttääksesi tietoturvatapahtumat ikuisesti. Mikä tahansa muu arvo säilytetään vähintään 30 päivää.",
        "sensorActivity": "Anturitoiminnan säilytyspäivät",
        "heatmap": "Lämpökartan analytiikan säilytyspäivät",
        "recovery": "Palautettavan tyhjennyksen päivät",
        "minimumHelp": "Vähintään 30 päivää.",
        "recoveryHelp": "Vähintään 30 päivää. Palautustilannekuvat vanhenevat tämän säilytyskäytännön mukaan, eikä niitä poisteta täällä manuaalisesti.",
        "flushInterval": "Tallenna historia joka (sekuntia)",
        "flushIntervalHelp": "2–60 sekuntia; oletus 10. Sähkökatko voi menettää tallentamatonta tiedollista historiaa. Tietoturvalaskurit ja kuittaukset tallennetaan välittömästi.",
        "mergeInterval": "Yhdistä historia joka (minuuttia)",
        "mergeIntervalHelp": "1–1440 minuuttia; oletus 15. Päiväkirjan tallennukset jatkuvat yhdistämisten aikana.",
        "rfLearningHelp": "Nämä välit koskevat myös RF-oppimista. Historian säilytys ei poista RF-koulutusdataa."
      },
      "counts": {
        "visibleEvents": "Näkyvät tapahtumat",
        "alarmTriggers": "Hälytyksen laukeamiset",
        "sensorActivity": "Anturitoiminta",
        "sensorProfiles": "Anturiprofiilit",
        "visible_events": "Näkyvät tapahtumat",
        "activity_days": "Toimintapäivät",
        "activity_events": "Toimintatapahtumat",
        "user_activity_days": "Käyttäjätoiminnan päivät",
        "user_events": "Käyttäjätapahtumat",
        "alarm_triggers": "Hälytyksen laukeamiset",
        "alarm_trigger_events": "Laukaisutapahtumat",
        "sensor_stats": "Anturiprofiilit",
        "activity_sessions": "Toimintaistunnot",
        "heatmap_analytics": "Lämpökartan analytiikka",
        "security_events": "Tietoturvatapahtumat",
        "internalDiagnostics": "Sisäinen diagnostiikka"
      },
      "scopes": {
        "sensorActivity": "Anturitoiminta",
        "sensorActivityHelp": "Poistaa vanhat anturitoimintarivit Aikajanalta ja Antureista.",
        "heatmapAnalytics": "Lämpökartan analytiikka",
        "heatmapAnalyticsHelp": "Poistaa vanhan anturiprofiilianalytiikan Lämpökartasta.",
        "securityEvents": "Tietoturvatapahtumat",
        "securityEventsHelp": "Sisältää hälytyksen laukeamiset ja käyttäjän/ylläpitäjän tarkastusrivit. Käytä vain tarkoituksellisessa huollossa."
      },
      "cleanup": {
        "title": "Siivousavustaja",
        "description": "Esikatsele vanhoja tietueita ennen siivousta. Palautustilannekuva luodaan ennen kuin mitään poistetaan.",
        "olderThan": "Poista tietueet, jotka ovat vanhempia kuin (päivää)",
        "securityWarning": "Tietoturvahistoria on tarkastukseen liittyvää arkaluonteista tietoa. Sisällytä se vain, kun haluat tarkoituksella siivota vanhoja hälytys- ja käyttäjätietueita.",
        "confirmSecurity": "Ymmärrän, että tämä siivous sisältää tietoturvatapahtumia.",
        "olderThanHelp": "Vähintään 14 päivää. Esikatsele ensin varmistaaksesi, mitä täsmälleen poistetaan.",
        "fullWarning": "Tämä siivous poistaisi kaiken tällä hetkellä näkyvän Historian. Käytä tätä vain, kun haluat tarkoituksella tyhjennystyyppisen siivouksen.",
        "confirmFull": "Ymmärrän, että tämä siivous poistaa kaiken tällä hetkellä näkyvän Historian."
      },
      "purge": {
        "title": "Palautettava tyhjennys",
        "description": "Tyhjennä näkyvä Historia heti säilyttäen palautustilannekuva määritetyn palautusikkunan ajan.",
        "warning": "Tämä piilottaa Historia-paneelin nykyiset tiedot välittömästi. Palautustilannekuva säilytetään tilapäisesti, jotta voit palauttaa sen tältä välilehdeltä.",
        "confirm": "Ymmärrän, että tämä tyhjentää näkyvän Historian nyt.",
        "confirmHelp": "Palautustilannekuva pysyy saatavilla, kunnes säilytyskäytäntö vanhentaa sen.",
        "quotaTitle": "Kuukausittainen tyhjennysraja",
        "quotaHelp": "{{remaining}}/{{limit}} palautettavaa tyhjennystä jäljellä kuulle {{month}}.",
        "quotaBlocked": "Kuukausittainen palautettavan tyhjennyksen raja on saavutettu. Uudet tyhjennystilannekuvat on estetty ensi kuuhun asti."
      },
      "preview": {
        "title": "Esikatselu",
        "cutoff": "{{total}} kohdetta vaikuttaa, kun tietueet ovat vanhempia kuin {{days}} päivää.",
        "total": "{{total}} kohdetta vaikuttaa."
      },
      "recovery": {
        "title": "Palautustilannekuvat",
        "description": "Tilannekuvat luodaan ennen palautettavaa tyhjennystä tai siivousta, ja ne vanhenevat automaattisesti.",
        "snapshotTitle": "Tilannekuva {{id}}",
        "created": "Luotu {{time}}",
        "expires": "Vanhenee {{time}}",
        "empty": "Palautustilannekuvia ei ole saatavilla.",
        "additiveHelp": "Palautus on lisäävä: se yhdistää palautetut rivit takaisin nykyiseen Historiaan korvaamatta uudempia merkintöjä.",
        "retentionManagedHelp": "Tilannekuvat poistetaan vain säilytyskäytännön mukaan, ei tästä huolto-käyttöliittymästä."
      },
      "actions": {
        "saveSettings": "Tallenna säilytysasetukset",
        "previewCleanup": "Esikatsele siivous",
        "runCleanup": "Suorita siivous",
        "previewPurge": "Esikatsele tyhjennys",
        "purgeVisible": "Tyhjennä näkyvä historia",
        "restoreMerge": "Palauta yhdistämällä",
        "restoreReplace": "Palauta korvaamalla",
        "deleteSnapshot": "Poista tilannekuva",
        "restoreSnapshot": "Palauta tilannekuva"
      },
      "messages": {
        "settingsSaved": "Historian asetukset tallennettu.",
        "purgeComplete": "Näkyvä historia tyhjennettiin ja palautus on saatavilla.",
        "cleanupComplete": "Historian siivous valmis.",
        "restoreComplete": "Palautustilannekuva palautettu.",
        "snapshotDeleted": "Palautustilannekuva poistettu.",
        "heatmapSensorUnhidden": "Lämpökarttarivi palautettu."
      },
      "errors": {
        "noHass": "Home Assistant API ei ole valmis.",
        "loadFailed": "Historian huoltotietojen lataus epäonnistui.",
        "saveFailed": "Historian asetusten tallennus epäonnistui.",
        "previewFailed": "Huoltotoiminnon esikatselu epäonnistui.",
        "purgeFailed": "Näkyvän historian tyhjennys epäonnistui.",
        "cleanupFailed": "Siivouksen suoritus epäonnistui.",
        "restoreFailed": "Palautustilannekuvan palautus epäonnistui.",
        "deleteFailed": "Palautustilannekuvan poisto epäonnistui.",
        "heatmapDisplayFailed": "Lämpökartan näyttöasetusten päivitys epäonnistui."
      },
      "adminPinAction": "Ylläpitäjän PIN suojattuja toimintoja varten",
      "adminPinActionHelp": "Vaaditaan asetusten tallentamiseen, siivouksen suorittamiseen, näkyvän historian tyhjentämiseen tai tilannekuvien palauttamiseen. Esikatselutoiminnot eivät tarvitse PIN-koodia.",
      "pinRequired": "Anna ylläpitäjän PIN suorittaaksesi tämän suojatun toiminnon.",
      "heatmapDisplay": {
        "title": "Lämpökartan näyttö",
        "description": "Hallitse, mitkä analytiikkarivit näkyvät Lämpökartassa poistamatta historiaa tai anturianalytiikkaa.",
        "explanation": "Lämpökartta näyttää nyt oletuksena anturit, joilla on toimintaa valitulla aikavälillä. Piilotetut rivit piilotetaan vain näytöltä; hälytyshistoria ja lämpökartan analytiikka pysyvät käytettävissä, kunnes säilytyssiivous poistaa ne.",
        "analyticsRetentionHelp": "Lämpökartan analytiikan säilytystä ohjataan yllä olevalla säilytyskäytännöllä, ja se on riippumaton 7/14/30 päivän Lämpökartan näkymäaikavälistä.",
        "hiddenTitle": "Piilotetut lämpökarttarivit",
        "hiddenEmpty": "Yhtään lämpökarttariviä ei ole piilotettu.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Näytä"
      }
    },
    "appearancePreview": {
      "alarm": "Hälytyksen laukeaminen",
      "sensor": "Anturitoiminta",
      "user": "Käyttäjän toiminto",
      "title": "Ulkoasun esikatselu"
    },
    "eventColorModes": {
      "themed": "Mukauta valittuun teemaan",
      "semantic": "Säilytä luokkavärit"
    },
    "appearance": "Ulkoasu",
    "themeFamily": "Väriteema",
    "navigation": "Historian näkymä",
    "eventColors": "Tapahtumavärit",
    "search": "Hae historiasta",
    "colorMode": "Vaalea ja tumma tila",
    "appearanceDescriptions": {
      "semantic": "Säilyttää erilliset hälytys-, anturi- ja käyttäjävärit, jotta tapahtumaluokat pysyvät heti tunnistettavina.",
      "themed": "Käyttää valittua väriteemaa tapahtumien korostuksiin säilyttäen nimikkeet, kuvakkeet ja saavutettavan tekstin.",
      "family": "Muuttaa paneelin pintoja, reunoja, korostuksia, kaavioita ja valittuja ohjaimia muuttamatta tapahtuman merkitystä."
    },
    "searchPlaceholder": "Hae nimistä, toiminnoista, antureista, tiloista ja tuloksista"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Hälytys lauennut",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Hälytys viritetty",
      "message": "Tila: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Hälytys viritetty",
      "message": "{{user_name}} viritti hälytyksen · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Hälytyksen viritys poistettu",
      "message": "Järjestelmän viritys poistettu"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Hälytyksen viritys poistettu",
      "message": "{{user_name}} poisti hälytyksen virityksen"
    },
    "failed_pin": {
      "title": "⚠️ Epäonnistunut PIN-yritys",
      "message": "Mahdollinen luvaton pääsy"
    },
    "locked_out": {
      "title": "🔒 Järjestelmä lukittu",
      "message": "Liian monta yritystä. Lukittu {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Pakko -hälytys",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Anturi hiljaa",
      "message": "{{sensor}} ei ole ollut aktiivinen {{days}} päivään"
    },
    "sensor_alert": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor}} havaitsi toimintaa"
    },
    "sensor_alert_open": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor_name}} avattiin"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor_name}} havaitsi liikettä"
    },
    "sensor_alert_water": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor_name}} havaitsi vettä"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor_name}} havaitsi savua"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Anturihuomautus",
      "message": "{{sensor_name}} havaitsi kaasua"
    },
    "sensor_alert_test": {
      "title": "🧪 Testihälytys",
      "message": "Säännön {{rule_name}} testi. Hälytystä ei laukaistu."
    },
    "alarm_still_active": {
      "title": "🚨 Hälytys yhä aktiivinen",
      "message": "Hälytys on ollut aktiivinen {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Hälytyksen eskalointi",
      "message": "Hälytys on yhä aktiivinen {{duration_text}} jälkeen."
    },
    "sos_escalation": {
      "title": "SOS-eskalointi",
      "message": "SOS- / Pakko-tapahtuma on yhä aktiivinen {{duration_text}} jälkeen."
    },
    "duress_escalation": {
      "title": "SOS-eskalointi",
      "message": "SOS- / Pakko-tapahtuma on yhä aktiivinen {{duration_text}} jälkeen."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Hälytys lauennut",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-hätätilanne aktiivinen",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-hätätilanne aktiivinen",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Virityksen poisto hyväksytty",
      "message": "Hälytyksen viritys poistettiin ilmoituksen toiminnolla."
    },
    "alarm_action_disarm_rejected": {
      "title": "Virityksen poisto hylätty",
      "message": "Hälytyksen virityksen poisto ei onnistunut ilmoituksen toiminnolla."
    },
    "sos_action_clear_accepted": {
      "title": "SOS suljettu",
      "message": "SOS-tapahtuma suljettiin."
    },
    "sos_action_clear_rejected": {
      "title": "SOS:n sulkeminen hylätty",
      "message": "SOS-tapahtumaa ei voitu sulkea."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kuitattu",
      "message": "SOS-tapahtuma kuitattiin. Sulje se, kun hätätilanne on ratkaistu."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS:n kuittaus hylätty",
      "message": "SOS-tapahtumaa ei voitu kuitata."
    },
    "notification_action_expired": {
      "title": "Toiminto vanhentui",
      "message": "Tämä PIN-kooditon ilmoitustoiminto on vanhentunut. Avaa RUBISE Home Alarm nähdäksesi nykyisen tilan."
    },
    "notification_action_no_longer_applies": {
      "title": "Toiminto ei enää päde",
      "message": "Tämä ilmoitustoiminto ei enää vastaa hälytyksen tai tapahtuman nykyistä tilaa."
    },
    "alarm_still_triggered_reminder": {
      "title": "Hälytys yhä lauennut",
      "message": "Hälytys on ollut lauennut {{duration_text}}. Viimeisin anturi: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Hälytys yhä lauennut",
      "message": "Hälytys on ollut lauennut {{duration_text}}. Viimeisin anturi: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {{incident_id}} on ollut aktiivinen {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {{incident_id}} on ollut aktiivinen {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {{incident_id}} on ollut aktiivinen {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {{incident_id}} on ollut aktiivinen {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Sisääntuloviive alkoi",
      "message": "{{sensor_name}} avattiin tilassa {{alarm_state_label}}. Poista viritys {{remaining_text}} kuluessa estääksesi hälytyksen."
    },
    "entry_delay_started_actionable": {
      "title": "Sisääntuloviive alkoi",
      "message": "{{sensor_name}} avattiin tilassa {{alarm_state_label}}. Poista viritys {{remaining_text}} kuluessa estääksesi hälytyksen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Sisääntuloviiveen viritys poistettu",
      "message": "Sisääntuloviiveen varoituksen viritys poistettiin."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Sisääntuloviiveen virityksen poisto hylätty",
      "message": "Sisääntuloviiveen varoituksen virityksen poisto ei onnistunut ilmoituksen toiminnolla."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Pikaviritys saatavilla",
      "message": "{{departure_entity_name}} poistui Kotoa. Napauta virittääksesi hälytyksen tilassa {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Viritetäänkö hälytys?",
      "message": "{{rule_name}} pyytää virittämään hälytyksen tilassa {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Hälytys viritetty: {{mode_label}}",
      "message": "Hälytys viritettiin puhelimen lähdöllä klo {{time}}, kun {{departure_subjects}} lähti."
    },
    "phone_departure_arm_blocked": {
      "title": "Virityspyyntöä ei toteutettu",
      "message": "Hälytys on jo viritetty tilassa {{current_mode}}. Poista viritys ja viritä uudelleen vaihtaaksesi tilaa."
    },
    "phone_departure_arm_failed": {
      "title": "Lähtövirityksen epäonnistuminen",
      "message": "Tilaa {{mode_label}} ei voitu pyytää lähdön jälkeen. Syy: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Lähtövirityksen ohitus",
      "message": "{{profile_name}} ei pyytänyt virittämistä. Syy: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Virityspyyntöä ei toteutettu",
      "message": "Hälytys on jo viritetty tilassa {{current_mode}}. Poista viritys ja viritä uudelleen vaihtaaksesi tilaa."
    },
    "sensor_battery_low": {
      "title": "🪫 Paristo vähissä",
      "message": "{{sensor}}: paristo on vähissä"
    },
    "sensor_offline": {
      "title": "📴 Anturi offline",
      "message": "{{sensor}} lakkasi ilmoittamasta"
    },
    "sensor_tamper": {
      "title": "⚠️ Anturin peukalointi",
      "message": "{{sensor}} ilmoittaa peukaloinnista"
    },
    "alarm_action_silence_accepted": {
      "title": "Sireeni vaimennettu",
      "message": "Sireeni vaimennettiin. Hälytys on yhä lauennut."
    },
    "alarm_action_silence_rejected": {
      "title": "Sireeniä ei vaimennettu",
      "message": "Sireeniä ei voitu vaimentaa ilmoituksen toiminnolla."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Viritetty antureiden ollessa auki",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kortin koko",
        "description": "Skaalaa Yleiskatsaus-hälytyskortti kojelaudoille, tableteille tai seinäpaneeleille.",
        "custom": "Mukautettu koko",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "SOS / Pakko -näyttö",
        "description": "Määritä, miten älyhälytyskortti näyttää aktiiviset hätätapahtumat. Hiljainen pakkohälytys pysyy piilossa, ellei sitä nimenomaisesti oteta käyttöön.",
        "showSosIncidents": {
          "label": "Näytä SOS-tapahtumat",
          "description": "Näytä kortilla näkyvät SOS- tai äänekkään paniikin tapahtumat."
        },
        "showDuressIncidents": {
          "label": "Näytä pakkohälytystapahtumat",
          "description": "Näytä hiljaiset pakkohälytystapahtumat tällä kortilla. Jätä pois käytöstä yhteiskäyttöisillä tai julkisilla kojelaudoilla."
        },
        "showButton": {
          "label": "Näytä näkyvä SOS-painike",
          "description": "Lisää pitämällä vahvistettavan SOS-painikkeen. Se on oletuksena pois käytöstä vahingossa tehtyjen paniikkitoimintojen välttämiseksi."
        },
        "holdSeconds": {
          "label": "SOS-painikkeen painallusaika",
          "description": "Kuinka kauan näkyvää SOS-painiketta on pidettävä painettuna, ennen kuin vahvistus tulee näkyviin."
        },
        "showAcknowledge": {
          "label": "Näytä kuittaustoiminto",
          "description": "Salli kortin kuitata aktiivisia tapahtumia, kun taustajärjestelmän käytäntö sen sallii."
        },
        "showClear": {
          "label": "Näytä sulkemistoiminto",
          "description": "Salli kortin sulkea aktiivisia tapahtumia, kun taustajärjestelmän käytäntö sen sallii."
        }
      }
    },
    "editor": {
      "size": "Kortin koko",
      "custom": "Mukautettu",
      "customSize": "Mukautettu koko",
      "theme": "Teema",
      "matchThemeElements": "Sovita säätimet teemaan",
      "themeGlow": "Teeman hehku",
      "everyday": "Päivittäinen",
      "appearance": "Ulkoasu",
      "changed": "Muutettu",
      "showHeaderIcon": "Näytä otsikon kuvake",
      "pinTakeoverEnabled": "PIN-vahvistusnäyttö",
      "pinTakeoverTimeout": "PIN-vahvistuksen aikakatkaisu",
      "keypadButtonSize": "Näppäimistön painikkeiden koko",
      "keypadDensity": "Näppäimistön välistys",
      "advancedKeypad": "Näppäimistön asetukset",
      "keypadMode": "Näppäimistön toiminta",
      "activeSensorLimit": "Näytettävät aktiiviset anturit",
      "recentActivityLimit": "Näytettävä viimeaikainen toiminta",
      "general": "Yleiset",
      "entity": "Entiteetti",
      "name": "Nimi",
      "content": "Sisältö",
      "keypadPin": "Näppäimistö ja PIN",
      "feedback": "Palaute"
    },
    "keypad": {
      "size": {
        "auto": "Automaattinen",
        "small": "Pieni",
        "medium": "Keskikokoinen",
        "large": "Suuri",
        "xl": "Erittäin suuri",
        "custom": "Mukautettu"
      },
      "density": {
        "compact": "Tiivis",
        "balanced": "Tasapainoinen",
        "comfortable": "Väljä"
      }
    },
    "takeover": {
      "title": "Vahvista komento",
      "prompt": "Anna kelvollinen PIN vahvistaaksesi toiminnon: {{action}}.",
      "cancel": "Peruuta",
      "ok": "OK",
      "timeout": "Peruuntuu {{seconds}} s kuluttua",
      "accepted": "Komento hyväksytty",
      "cancelled": "PIN-syöttö peruttu",
      "expired": "PIN-syöttö aikakatkaistiin",
      "invalidPin": "Virheellinen PIN",
      "lockedOut": "Lukittu",
      "commandRejected": "Komento hylätty"
    },
    "layouts": {
      "monitorLabel": "Anturimonitori",
      "recentCount": "{{count}} viimeaikaista",
      "recentCount_one": "{{count}} viimeaikainen"
    },
    "sos": {
      "title": "SOS-tapahtuma aktiivinen",
      "duressTitle": "Hätätapahtuma aktiivinen",
      "active": "Aktiivinen",
      "acknowledged": "Kuitattu",
      "activeFor": "aktiivinen {{time}}",
      "source": "Lähde: {{source}}",
      "acknowledge": "Kuittaa",
      "acknowledgeWithPin": "Kuittaa PIN-koodilla",
      "clear": "Sulje",
      "clearWithPin": "Sulje PIN-koodilla",
      "acknowledgeCommand": "Kuittaa SOS-tapahtuma",
      "clearCommand": "Sulje SOS-tapahtuma",
      "noActiveIncident": "Ei aktiivista SOS-tapahtumaa",
      "button": "SOS",
      "buttonAria": "Pidä painettuna käynnistääksesi SOS-hätätilanteen",
      "buttonHold": "Pidä {{seconds}} s",
      "behaviors": {
        "silent_duress": "Hiljainen pakkohälytys",
        "silent_disarm": "Hiljainen pakkohälytys",
        "loud_panic": "Äänekäs paniikki",
        "incident_only": "Vain tapahtuma",
        "trigger_alarm": "Laukaise hälytys",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Viimeisin toiminta:",
      "lastActivityShortLabel": "Viimeisin:"
    },
    "more": {
      "showAll": "Näytä kaikki",
      "back": "Takaisin",
      "close": "Sulje",
      "recentActivityTitle": "Viimeaikainen toiminta",
      "activeSensorsTitle": "Aktiiviset anturit",
      "count": "{{count}} kohdetta",
      "count_one": "{{count}} kohde"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Toiminnan aika",
        "elapsed": "Kuinka kauan sitten",
        "clock": "Kellonaika",
        "both": "Molemmat"
      },
      "moreViewMode": {
        "label": "Lisätietonäkymä",
        "takeover": "Korttinäyttö",
        "dialog": "Ponnahdusikkuna"
      },
      "iconUrl": {
        "label": "Mukautetun kuvakkeen URL",
        "description": "Valinnainen kuvan URL. Jos se ei ole saatavilla, käytetään RUBISE-tunnusta."
      },
      "hiddenAction": {
        "title": "Piilotettu toiminto",
        "enabled": "Ota piilotettu toiminto käyttöön",
        "description": "Valinnainen piilotettu ele hätä- ja SOS-toiminnoille ilman näkyvää SOS-painiketta.",
        "gesture": "Ele",
        "gestures": {
          "disabled": "Pois käytöstä",
          "cornerTopLeft": "Pidä vasenta yläkulmaa painettuna",
          "cornerTopRight": "Pidä oikeaa yläkulmaa painettuna",
          "cornerBottomLeft": "Pidä vasenta alakulmaa painettuna",
          "cornerBottomRight": "Pidä oikeaa alakulmaa painettuna",
          "holdDisarm": "Pidä Poista viritys -painiketta painettuna",
          "holdPinButton": "Pidä näppäimistön painiketta painettuna"
        },
        "holdSeconds": "Painalluksen kesto",
        "pinButton": "Näppäimistön painike",
        "confirm": "Vaadi vahvistus",
        "disarmWarning": "Jos Poista viritys avaa PIN-vahvistuksen, määritä varmuudeksi myös näppäimistön painikkeen ele."
      }
    },
    "hiddenAction": {
      "ready": "Toiminto valmis",
      "confirm": "Vahvista",
      "cancel": "Peruuta",
      "sent": "Toiminto lähetetty",
      "failed": "Toiminto epäonnistui",
      "prompt": "Vahvista tämä toiminto tai peruuta."
    },
    "credentialAuth": {
      "ready": "{{user}} tunnistettu",
      "nextAction": "Seuraava sallittu viritys- tai virityksen poistotoiminto käyttää tätä tunnistetta."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Älykäs RUBISE Home Alarm -kortti",
      "description": "Rekisteröi RUBISE-mukautetun kortin resurssi ja käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät kortin kojelautaan.",
      "resource": {
        "title": "Kortin resurssi",
        "register": "Rekisteröi älykortin resurssi",
        "check": "Tarkista resurssi",
        "installed": "Asennettu",
        "missing": "Puuttuu",
        "reloadRequired": "Rekisteröity",
        "manualRequired": "Manuaalinen asennus vaaditaan",
        "unknown": "Tuntematon",
        "registered": "Rekisteröity",
        "refreshNotice": "Resurssi rekisteröity. Käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät RUBISE-kortin kojelautaeditorissa.",
        "reloadNotice": "Käynnistä tai lataa Home Assistant uudelleen, ennen kuin lisäät RUBISE-kortin kojelautaeditorissa.",
        "refreshHelp": "Jos kortti ei näy korttivalitsimessa, käynnistä tai lataa Home Assistant uudelleen ja avaa kojelautaeditori sitten uudelleen.",
        "refreshButton": "Lataa Home Assistant uudelleen",
        "refreshConfirm": "Ladataanko Home Assistant uudelleen nyt? Tallentamattomat kojelautamuutokset voivat kadota."
      },
      "suggestions": {
        "title": "Asennusehdotukset",
        "expert": {
          "title": "Asiantuntija",
          "description": "Rekisteröi kortin resurssi ja lisää kortti sitten manuaalisesti mihin tahansa kojelautaan."
        },
        "recommended": {
          "title": "Suositus",
          "description": "Käytä RUBISE-älykorttia pääasiallisena hälytyskorttinasi. Lisää se manuaalisesti Yleiskatsaus-näkymään resurssin rekisteröinnin jälkeen. Voit halutessasi poistaa tai piilottaa Home Assistantin oletushälytyskortin itse, jos haluat vain yhden näkyvän kortin."
        },
        "compatibility": {
          "title": "Yhteensopivuus",
          "description": "Käytä molempia kortteja. Pidä Home Assistantin oletushälytyskortti näkyvissä ja lisää RUBISE-älykortti sen viereen."
        }
      },
      "manual": {
        "title": "Manuaalinen kortin asennus",
        "subtitle": "Resurssin URL ja esimerkki-YAML edistynyttä tai manuaalista asennusta varten.",
        "resourceUrl": "Resurssin URL",
        "resourceType": "Resurssin tyyppi",
        "module": "JavaScript-moduuli",
        "cardYaml": "Kortin YAML",
        "copyResource": "Kopioi resurssin URL",
        "copyYaml": "Kopioi kortin YAML",
        "copied": "Kopioitu"
      }
    },
    "header": {
      "title": "Hälytyskortti",
      "description": "Rekisteröi RUBISE-kortin resurssi, käynnistä tai lataa Home Assistant uudelleen ja lisää ja määritä sitten jokainen RUBISE-kortti kojelaudan korttieditorissa.",
      "guidance": "Jokaisella kojelautakortilla voi olla oma asettelunsa, kokonsa, teemansa, näppäimistön toimintansa ja anturinäyttönsä. Korttikohtaiset asetukset ovat ensisijaisia."
    }
  },
  "notificationsHelp": {
    "historyResults": {
      "skipped": {
        "title": "Ohitettu",
        "description": "RUBISE ei tarkoituksella lähettänyt tähän kohteeseen, koska se oli pois käytöstä, tyhjä, suodatettu, deduplikoitu tai korvattu."
      },
      "failed": {
        "title": "Epäonnistui",
        "description": "RUBISE yritti pyyntöä, mutta se epäonnistui tai aikakatkaistiin. Selitys on puhdistettu."
      },
      "accepted": {
        "title": "Hyväksytty",
        "description": "Home Assistant suoritti notify-palvelukutsun. Tämä ei todista puhelimen näyttöä tai ihmisen lukemista."
      },
      "interrupted": {
        "title": "Keskeytynyt",
        "description": "RUBISE käynnistyi uudelleen tai latautui uudelleen ennen kuin tulos oli tiedossa."
      },
      "pending": {
        "description": "Pyyntö alkoi, mutta sillä ei ole vielä lopullista palvelutulosta.",
        "title": "Odottaa"
      }
    },
    "tab": "Ohje",
    "copy": "Kopioi",
    "sections": {
      "rules": "Säännöt",
      "groups": "Ryhmät",
      "general": "Yleiset",
      "devices": "Laitteet",
      "escalation": "Eskalointi",
      "quickSetup": "Täydellinen asennus",
      "editor": "Viestieditori",
      "testing": "Testin tarkistuslista",
      "troubleshooting": "Vianmääritys",
      "history": "Ilmoitushistoria",
      "security": "Yksityisyys ja tietoturva",
      "overview": "Miten ilmoitukset toimivat",
      "actionable": "Toiminnalliset ilmoitukset",
      "reminders": "Yhä lauenneen tilan muistutukset",
      "transports": "Kohdetyypit ja yhteensopivuus"
    },
    "copied": "Kopioitu",
    "content": {
      "escalationEventTitle": "Home Assistant -tapahtuma",
      "placeholderTitle": "Paikkamerkit",
      "groupsPurposeTitle": "Miksi käyttää ryhmiä",
      "ruleSeverityTitle": "Tapahtuman vakavuus",
      "timerModeTitle": "Ajastinmuistutus",
      "alarmEscalationTitle": "Hälytyksen eskalointi",
      "severityTitle": "Vakavuuskäyttäytyminen",
      "escalationTargetsTitle": "Lisäkohteet",
      "actionableOptionalTitle": "Valinnainen tarkoituksella",
      "compatibilityTitle": "Yhteensopivuustila",
      "clearReplaceTitle": "Tyhjennä ja korvaa",
      "languageTemplatesTitle": "Kielipohjat",
      "rulesPurposeTitle": "Tapahtumien reitityssäännöt",
      "generalEnableTitle": "Ota ilmoitukset käyttöön",
      "groupResolutionTitle": "Laajennus laitteittain",
      "activityGatedTitle": "Vaadi uutta toimintaa",
      "replaceIncidentTitle": "Korvaa tapahtumaa kohden",
      "deviceLanguageTitle": "Ilmoituskieli",
      "platformTitle": "Alustan ominaisuudet",
      "sosActionsTitle": "SOS-tapahtuman toiminnot",
      "currentRegistryTitle": "Nykyinen tapahtumarekisteri",
      "noPinActionsTitle": "Toiminnot ilman PIN-koodia",
      "validationTitle": "Esikatselu ja validointi",
      "historyRetentionTitle": "Säilytys ja tyhjennys",
      "generalShortcutsTitle": "Asetusten pikavalinnat",
      "writingTitle": "Hyödyllisten viestien kirjoittaminen",
      "emptyGroupTitle": "Tyhjät tai käytöstä poistetut ryhmät",
      "reminderRepeatTitle": "Toisto ja enimmäismäärä",
      "defaultModeTitle": "Oletusilmoitustila",
      "deliveryOrderTitle": "Toimitustavan ratkaisujärjestys",
      "deviceTemplatesTitle": "Laitekohtaiset pohjat",
      "sharedEngineTitle": "Yksi yhteinen toimitusmoottori",
      "volumeOverrideTitle": "Äänenvoimakkuuden ja laitteen ohitus",
      "reminderEscalationTitle": "Muistutus vs. eskalointi",
      "sosEscalationTitle": "SOS:n ja pakon eskalointi",
      "editorDeliveryTitle": "Toimitustavan ohitus",
      "historyGroupsTitle": "Ryhmät ja ratkaistut laitteet",
      "historyDismissedTitle": "Vastaanotetut ja tyhjennetyt tapahtumat",
      "historyPrivacyTitle": "Viestin esikatselu ja yksityisyys",
      "earlyActivityTitle": "Toiminta ennen väliä",
      "disarmActionTitle": "Virityksen poisto ja PIN-varmennus",
      "receiptTitle": "Companionin kuittauskäytäntö",
      "ruleTemplateDifferenceTitle": "Reititysäännöt vs. pohjat",
      "durableActionsTitle": "Pysyvät PIN-suojatut toiminnot",
      "deliveryKeysTitle": "Käytettävissä olevat toimitustavan avaimet",
      "ruleTargetsTitle": "Kohteet ja kaksoiskappaleiden esto",
      "deviceIdentityTitle": "Kohteen identiteetti ja kuljetus",
      "editorReceiptTitle": "Kuittauskäytännön ohitus",
      "groupHistoryTitle": "Historia asetusmuutosten jälkeen",
      "receiptKeysTitle": "Käytettävissä olevat kuittauskäytännön avaimet",
      "historyReceiptsTitle": "Palvelun hyväksyntä vs. kuittaus",
      "deviceLanguageBody": "Jokainen laite voi saada oman kielensä riippumatta paneelin kielestä.",
      "compatibilityBody": "Lähetä elinkaariviestit erikseen laitteille, joilla on rajoitettu korvaustuki.",
      "groupsPurposeBody": "Ryhmät tarjoavat uudelleenkäytettäviä vastaanottajajoukkoja, kuten ylläpitäjät tai hätäyhteyshenkilöt.",
      "historyGroupsBody": "Ryhmälähetys luo yhden tietueen jokaista ratkaistua laitetta kohden ja säilyttää alkuperäisen reitin.",
      "escalationTargetsBody": "Eskalointikohteisiin otetaan yhteyttä viiveen jälkeen, eivätkä ne korvaa välittömiä tapahtumakohteita.",
      "openRubiseBody": "Avaa RUBISE siirtyy asianmukaiseen paneeliin. Se ei itse muuta hälytyksen tai tapahtuman tilaa.",
      "activityGatedBody": "Muistutus lähetetään vasta kelvollisen uuden anturitoiminnan jälkeen, kun hälytys pysyy lauenneena.",
      "ruleSeverityBody": "Vakavuus vaikuttaa laitteen käyttäytymiseen, ellei tarkempaa tapahtuma- tai Viestieditorin ohitusta ole.",
      "actionableOptionalBody": "Ilmoitus voi pysyä pelkästään tiedottavana. Ota toiminnot käyttöön vain siellä, missä etäohjaus on sopivaa.",
      "templateFallbackDiagram": "laiteohitus\n  -> kielen tapahtumaohitus\n  -> tapahtuman perusmalli\n  -> turvallinen sisäänrakennettu varavaihtoehto",
      "escalationEventBody": "Valinnainen tapahtuma antaa edistyneiden automaatioiden reagoida. Käytä vakaata nimeä ja vältä salaisuuksia payloadeissa.",
      "sosActionsBody": "SOS:n kuittaus- tai sulkemistoiminnot käyttävät tapahtumanhallinnan käytäntöä ja määritettyä valtuutuspolkua.",
      "clearReplaceBody": "Tyhjennä aiempi näyttö ennen uudemman vaiheen lähettämistä mitätöimättä pysyviä toimintoja tai historiaa.",
      "deviceTemplatesBody": "Laiteohitus voi erikoistaa yhden päätepisteen. Pidä ohitukset harvinaisina, jotta yhteinen sanamuoto pysyy ylläpidettävänä.",
      "ruleTemplateDifferenceBody": "Säännöt vastaavat kysymykseen, kuka saa tapahtuman. Viestieditori vastaa kysymykseen, mitä he näkevät, ja voi ohittaa toimitustavan.",
      "rulesPurposeBody": "Säännöt päättävät, mitkä laitteet tai ryhmät saavat kunkin jäsennellyn tapahtuman. Ne eivät vertaa renderöityjä viestien otsikoita.",
      "disarmActionBody": "PIN-suojattu Poista viritys avaa suojatun RUBISE-työnkulun. PIN-koodeja ei koskaan tallenneta pohjiin tai Ilmoitushistoriaan.",
      "validationBody": "Esikatsele jokainen kieli ja testaa aiottu laite, pitkät nimet, toimintojen nimikkeet, vakavuus, toimitustapa ja kuittaukset.",
      "historyRetentionBody": "Tyhjennys poistaa vain ilmoitusten toimitustietueet, ei Hälytyshistoriaa, SOS-historiaa, asetuksia eikä tapahtumia.",
      "noPinActionsBody": "PIN-koodittomat toiminnot vaativat nimenomaisen määrityksen ja rajatun laajuuden; niistä ei saa tulla uudelleenkäytettäviä pysyviä ohjaimia.",
      "replaceIncidentBody": "Korkeampi elinkaaren vaihe voi visuaalisesti korvata aiemman vaiheen. Hälytys lauennut -ilmoituksen on pysyttävä uudempana kuin Sisääntuloviive.",
      "escalationSafety": "Eskalointi voi ilmoittaa lisähenkilöille tai paljastaa SOS-tilan. Testaa viiveet, toistorajat, vastaanottajat ja kuuntelijat.",
      "historyDismissedBody": "Tuetut vastaanotto- ja tyhjennysaikaleimat ovat laitteen vuorovaikutuksen todiste. Tyhjennetty voi tarkoittaa hylkäämistä tai korvaamista.",
      "groupHistoryBody": "Historia säilyttää turvalliset kohde- ja ryhmänimitilannekuvat säilytysikkunansa ajan säilyttämättä palvelutunnuksia.",
      "placeholderBody": "Käytä vain tapahtumalle lueteltuja paikkamerkkejä. Testaa puuttuva valinnainen konteksti sen sijaan, että lisäisit hiljaa asiaan kuulumatonta dataa.",
      "quickSetupIntro": "Suorita nämä vaiheet järjestyksessä ennustettavaa ensiasennusta varten. Testaa jokainen kerros ennen eskaloinnin tai laiteohitusten lisäämistä.",
      "alarmEscalationBody": "Määritä viive, vakavuus, lisäkohteet, valinnainen tapahtuma, toistoväli ja toistojen enimmäismäärä ratkaisemattomille hälytyksille.",
      "sosEscalationBody": "SOS-eskalointi on itsenäinen. Hiljainen pakko voi paljastaa hätätilan, joten valitse luotetut kohteet ja testaa työnkulku.",
      "editorDeliveryBody": "Peri säilyttää normaalin käyttäytymisen. Nimenomainen Äänetön, Värinä tai Ääni ohittaa kyseisen tapahtumapohjan ja kirjataan historiaan.",
      "escalationIntro": "Eskalointi suoritetaan vain, kun hälytys- tai SOS-tapahtuma on yhä ratkaisematon viiveensä jälkeen. Välittömät kohteet ilmoitetaan ensin.",
      "testingIntro": "Testaa yksinkertaisesta toimituksesta elinkaaren käyttäytymiseen. Perustesti ei todista hälytyksen reititystä, ohitusta, toimintoja tai kuittauksia.",
      "emptyGroupBody": "Ryhmä, jolla ei ole käytössä olevia kohteita, ei voi toimittaa. RUBISE kirjaa turvallisen ohitetun tuloksen eikä keksi varavastaanottajaa.",
      "historyIntro": "Ilmoitushistoria on lyhytaikaisesti säilytettävä toiminnallinen tietue, joka selittää, miksi RUBISE valitsi kohteen ja mitä se pystyi varmentamaan.",
      "deviceIdentityBody": "Valitse päätepisteen täsmällinen löydetty kohde tai tunniste. RUBISE-näyttönimi on vain nimike; toimitus käyttää tallennettua kohdetyyppiä ja kuljetuksen tunnistetta.",
      "severityBody": "Info, Varoitus, Kriittinen ja Hätä voivat ratketa äänettömäksi, värinäksi tai ääneksi. Nimenomaiset Viestieditorin ohitukset ovat ensisijaisia.",
      "generalShortcutsBody": "Käytä Yleiset-pikavalintoja siirtyäksesi suoraan aiheeseen liittyviin asetuksiin. Välilehtien vaihto säilyttää Ilmoitusten jo hallussaan pitämät luonnosarvot.",
      "reminderRepeatBody": "Toiston ajoitus ohjaa myöhempiä muistutuksia. Enimmäismäärä rajoittaa lähetyksiä; nolla voi jatkua ratkaisuun asti, kun käyttöliittymä ilmoittaa tämän käyttäytymisen.",
      "actionableIntro": "Toiminnalliset ilmoitukset lisäävät komentoja, kuten Poista viritys tai Avaa RUBISE. Pyynnöt kulkevat silti RUBISEn valtuutuksen ja tilatarkistusten läpi.",
      "timerModeBody": "Kun uutta toimintaa ei vaadita, muistuta määritetyllä välillä. Viestin painopiste on edelleen se, kuinka kauan hälytys on ollut lauennut.",
      "actionSecurityWarning": "Käsittele toiminnallisia ilmoituksia kaukosäätiminä. Suosi PIN-suojausta, luotettuja laitteita ja pienintä tarvittavaa toimintojoukkoa.",
      "languageTemplatesBody": "Muokkaa yhtä tapahtumaa ja kieltä kerrallaan. Laitteen kieli valitsee renderöitävän katalogin, ja puuttuva mukautettu teksti noudattaa varavaihtoehtojen ketjua.",
      "reminderEscalationBody": "Muistutukset pitävät nykyiset vastaanottajat ajan tasalla. Eskalointi voi ottaa yhteyttä lisävastaanottajiin tai laukaista automaatiotapahtuman toisen viiveen jälkeen.",
      "writingBody": "Aloita elinkaaren tosiasialla ja jatka lähteellä ja ajoituksella. Muistutuksissa hälytyksen kesto on ensisijainen ja anturitoiminta tukeva konteksti.",
      "historyReceiptsBody": "Hyväksytty tarkoittaa, että Home Assistant suoritti palvelukutsun. Companionin vahvistama tarkoittaa, että korreloitu sovellustapahtuma saapui. Kumpikaan ei todista ihmisen lukemista.",
      "platformBody": "Android ja iOS eroavat kanavissa, korvaamisessa, kuittauksissa ja toiminnoissa. RUBISE soveltaa tuettuja turvallisia kenttiä pitäen reitityksen yhdenmukaisena.",
      "editorIntro": "Viestieditori mukauttaa rekisteröityjen tapahtumien otsikoita, sisältöjä, toimitustapaa, kuittauskäytäntöä ja toimintoja muuttamatta reititysääntöjä.",
      "earlyActivityBody": "Toimintaa voidaan havaita ennen kuin muistutus erääntyy. Moottori odottaa määritettyä ajoitusporttia sen sijaan, että lähettäisi hallitsemattomia kaksoiskappaleita.",
      "editorReceiptBody": "Peri käyttää laitteen käytäntöä. Pyydä kuittausta pyytää tuetuilta Companion-sovelluksilta korrelaatiotapahtumia. Ei pyydetty välttää odottamista.",
      "globalDisableWarning": "Ilmoitusten poistaminen käytöstä voi poistaa etävaroitus- ja ohjauspolkuja. Varmista paikalliset sireenit ja paneelit erikseen, ennen kuin luotat tähän asetukseen.",
      "overrideWarning": "Ääni- tai äänenvoimakkuuden ohitus voi ohittaa puhelimen tavanomaisen äänenvoimakkuuden tai tarkennustilan odotukset. Varaa se tarkoituksellisille kiireellisille poluille ja testaa jokainen laite.",
      "durableActionsBody": "Uudempi ilmoitus tai visuaalinen korvaus ei mitätöi vanhempaa PIN-suojattua toimintoa. Kelvollinen PIN ja nykyinen tila ratkaisevat tuloksen.",
      "volumeOverrideBody": "Alustan ohituspayloadit voivat ohittaa puhelimen tavallisen äänikäyttäytymisen valituille vakavuuksille. Tuki vaihtelee käyttöjärjestelmän ja sovellusversion mukaan.",
      "securityIntro": "Ilmoitukset voivat paljastaa kotitalouden tilan ja tarjota etäohjausta. Noudata vähimmän oikeuden periaatetta vastaanottajien, toimintojen, esikatseluiden ja kiireellisten ohitusten osalta.",
      "historyPrivacyBody": "Esikatselun tallennus on oletuksena pois. PIN-koodeja, toimintotunnuksia, tunnisteita, tagitunnuksia, koordinaatteja, palvelusalaisuuksia ja raakoja payloadeja ei saa koskaan tallentaa.",
      "deliveryOrderBody": "RUBISE ratkaisee ensin nimenomaisen Viestieditorin ohituksen, sitten tapahtuman ja hälytysvirran käytännön, sitten vakavuuskäyttäytymisen ja lopuksi laitteen oletuksen.",
      "remindersIntro": "Yhä lauenneen tilan muistutukset kertovat, että hälytys on yhä Lauennut-tilassa. Ne ovat erillisiä alkuperäisestä Hälytys lauennut -ilmoituksesta ja pelkistä anturihuomautuksista.",
      "ruleTargetsBody": "Valitse vain vastaanottajat, jotka tarvitsevat tapahtuman. Suorat laitteet ja ryhmät voivat ratketa samaan päätepisteeseen; reititys soveltaa kaksoiskappaleiden estoa tapahtumaa ja kohdetta kohden.",
      "groupResolutionBody": "Lähetyshetkellä ryhmä laajenee käytössä oleviksi laitteiksi. Jokainen kohde saa oman kielensä, toimitustapansa, palvelukutsunsa ja Historia-tietueensa säilyttäen ryhmäreitin.",
      "defaultModeBody": "Hälytyslaukaisutapahtumat ja tapahtumat, joilla ei ole tarkempaa toimitustapaa, käyttävät laitteen oletusta. Vakavuusnimikkeet luokittelevat muita tapahtumia eivätkä korvaa hälytysvirran oletusta.",
      "currentRegistryBody": "Käynnissä oleva järjestelmä ilmoittaa {{count}} rekisteröityä ilmoitustapahtumamääritystä. Tekniset tunnukset näytetään automaatiota ja vianmääritystä varten; tavalliset viestit käyttävät käännettyjä nimikkeitä.",
      "currentRegistryBody_one": "Käynnissä oleva järjestelmä ilmoittaa {{count}} rekisteröidyn ilmoitustapahtumamäärityksen. Tekniset tunnukset näytetään automaatiota ja vianmääritystä varten; tavalliset viestit käyttävät käännettyjä nimikkeitä.",
      "receiptBody": "Home Assistantin hyväksyntä todistaa vain, että notify-kutsu valmistui. Tuetut Companion-sovellukset voivat myöhemmin lähettää vastaanotettu- tai tyhjennetty-tapahtumia. Nämä ovat sovelluksen signaaleja, eivät todiste siitä, että ihminen luki viestin.",
      "devicesIntro": "Ilmoituslaite on RUBISE-kohde, jonka takana on tyypitetty Home Assistant -kuljetus. Se tallentaa kielen, oletuskäyttäytymisen, vakavuuskäyttäytymisen, kuittauskäytännön, alustan metatiedot ja ominaisuudet riippumatta näyttönimestään.",
      "entryTriggeredBoundary": "Sisääntuloviive on vain laukaisua edeltävä varoitus. Jos hälytys siirtyy tilaan Lauennut, RUBISE luo ja reitittää Hälytys lauennut -ilmoituksen itsenäisesti. Sisääntuloviive ei saa koskaan estää tai korvata sitä.",
      "generalEnableBody": "Yleinen kytkin ohjaa RUBISE-ilmoitusten lähetystä. Sen poistaminen käytöstä keskeyttää tavalliset lähetykset, mutta ei muuta hälytyksen tilaa, tapahtumia, sääntöjä, laitetietueita tai muualla luotuja Home Assistant -ilmoituksia.",
      "overviewIntro": "RUBISE luo jäsennellyn tapahtuman, ratkaisee säännöt ja kohteet, renderöi oikean kielen ja pohjan, soveltaa toimitustapaa, pyytää Home Assistantia kutsumaan kutakin notify-palvelua ja kirjaa yhden toimitustuloksen jokaiselle ratkaistulle laitteelle.",
      "pipelineDiagram": "RUBISE-tapahtuma\n  -> tapahtuman asetukset ja reitityssäännöt\n  -> ryhmien ja laitteiden ratkaisu\n  -> kieli ja viestipohja\n  -> vakavuus ja toimitustapa\n  -> Home Assistantin notify-palvelu\n  -> valinnainen Companionin kuittaus\n  -> Ilmoitushistoria",
      "sharedEngineBody": "Hälytyksen elinkaari, SOS, Anturihuomautukset, muistutukset, eskalointi, tilapäinen pääsy, puhelimen lähtö, järjestelmäviestit ja testilähetykset käyttävät samaa laite-, ryhmä-, toimitustapa-, kieli- ja historiamallia. Historian kirjoituksen epäonnistuminen ei saa koskaan estää hälytys- tai SOS-ilmoitusta.",
      "openRubiseTitle": "Avaa RUBISE",
      "mobileAppTransportTitle": "Mobiilisovellus",
      "html5TransportTitle": "Selaimen push (HTML5)",
      "notifyEntityTransportTitle": "Notify-entiteetti",
      "legacyTransportTitle": "Vanha notify-palvelu",
      "eventOutputTransportTitle": "Tapahtumalähtö",
      "transportDiscoveryTitle": "Etsintä ja omistajuus",
      "transportReceiptTitle": "Hyväksynnän ja kuittauksen rajat",
      "legacyTransportBody": "Kutsuu nimenomaisesti määritettyä notify-palvelua integraatioille, jotka eivät tarjoa notify-entiteettiä. Tämä säilyttää yhteensopivuuden, mutta palvelukohtaisia asetuksia ei käsitellä siirrettävinä ominaisuuksina.",
      "transportsIntro": "RUBISE normalisoi useita Home Assistantin ilmoituskuljetuksia yhdeksi reititysmalliksi. Kohdetyyppi määrää, mitkä toimitusominaisuudet ovat käytettävissä; tukemattomat ominaisuudet jätetään pois arvaamisen sijaan.",
      "capabilityNegotiationTitle": "Ominaisuuksia huomioiva toimitus",
      "mobileAppTransportBody": "Kutsuu Companion-sovelluksen rekisteröinnin omistamaa notify.mobile_app_*-palvelua. Se on monipuolisin kohdetyyppi ja voi tukea toimintopainikkeita, Androidin tai iOS:n toimitusvaihtoehtoja, korvauskäyttäytymistä ja Companionin kuittaustapahtumia.",
      "transportDiscoveryBody": "Etsintä käyttää Home Assistantin rekisteri- ja palvelumetatietoja, kun niitä on. Tarkista epäselvät ehdokkaat manuaalisesti; RUBISE ei saa määrittää omistajuutta sumealla nimivertailulla eikä hiljaa ohjata kohdetta toiselle kotitalouden laitteelle.",
      "notifyEntityTransportBody": "Kutsuu löydettyä notify.*-entiteettiä Home Assistantin tuetun notify-toiminnon kautta. Ominaisuudet riippuvat entiteetin omistavasta integraatiosta, joten RUBISE lähettää siirrettävän otsikko- ja viestikehyksen, ellei rikkaampaa tukea ole ilmoitettu.",
      "html5TransportBody": "Käyttää Home Assistantin HTML5-pushia rekisteröidyille selaimille. Selaimen oikeudet, taustarajoitukset ja tilauksen kunto vaikuttavat toimitukseen. Jos rekisteröinti vanhenee, rekisteröi kyseinen selain uudelleen, lataa HTML5 Push Notifications uudelleen, tarkista uudelleen ja korvaa tallennettu päätepiste, kun uusi ilmestyy. RUBISE säilyttää vakaan kohteen ja sen reitit. Vain mobiilille tarkoitettuja toimintoja, alustakanavia ja Companionin kuittausvahvistusta ei oleteta.",
      "capabilityNegotiationBody": "Toimintoja, kuittauspyyntöjä, äänenohituksia, alustapayloadeja ja korvausmetatietoja sovelletaan vain, kun kohde ilmoittaa tuen. Kieli, pohjat, ryhmät, säännöt ja Historia ovat yhteisiä kaikille kohdetyypeille.",
      "eventOutputTransportBody": "Laukaisee Home Assistant -tapahtuman rajatulla, versioidulla ilmoituskehyksellä. Se on tarkoitettu automaatioille ja yhteensopivuussilloille, ei todisteeksi laitteelle toimittamisesta. Suora ja jaettu tapahtumatila sekä vakio- tai minimiesiasetukset ohjaavat reititystä ja yksityiskohtia.",
      "eventOutputPrivacyHelp": "Tapahtumalähdöt voivat paljastaa renderöidyn ilmoituksen ja hälytyksen kontekstin automaatioille. Käytä minimilähtöä, kun mahdollista, validoi skeemaversio ja välitä vain tarvittavat kentät. RUBISE ei koskaan sisällytä PIN-koodeja, toimintotunnuksia, tunnisteiden salaisuuksia tai raakoja sijaintikoordinaatteja kanoniseen kehykseen.",
      "transportReceiptBody": "Hyväksytty tarkoittaa, että Home Assistant suoritti palvelu- tai toimintokutsun. Tuetut Companion-kohteet voivat myöhemmin vahvistaa sovelluksen kuittauksen, ja tuetut HTML5-selaimet voivat lähettää vastaanotettu-, napsautettu- tai suljettu-takaisinkutsuja. Muilla notify-entiteeteillä, vanhoilla palveluilla ja Tapahtumalähdöillä ei välttämättä ole vastaavaa laitepuolen kuittausta, joten Historia ei saa kutsua niitä toimitetuiksi tai luetuiksi."
    },
    "tests": {
      "group": {
        "title": "Ryhmän laajennus",
        "description": "Varmista yksi historiatulos jokaiselle ratkaistulle laitteelle."
      },
      "severity": {
        "title": "Vakavuuskäyttäytyminen",
        "description": "Testaa Info-, Varoitus-, Kriittinen- ja Hätä-kartoitukset."
      },
      "editor": {
        "title": "Pohjan varavaihtoehto",
        "description": "Testaa kielet, pitkät nimikkeet, puuttuva konteksti ja toimitustavan ohitukset."
      },
      "actionable": {
        "title": "Toimintojen valtuutus",
        "description": "Testaa kelvolliset ja virheelliset PIN-koodit, tilan hylkäys, pysyvät vanhemmat toiminnot ja tapahtumanhallinta."
      },
      "basic": {
        "title": "Laitteen perustoimitus",
        "description": "Lähetä yksi tavallinen testi jokaiselle määritetylle laitteelle."
      },
      "reminder": {
        "title": "Yhä lauenneen tilan muistutus",
        "description": "Varmista ajoitus, toimintaan sidonta, hälytykseen keskittyvä sanamuoto ja pysäytyskäyttäytyminen."
      },
      "override": {
        "title": "Äänen ja äänenvoimakkuuden ohitus",
        "description": "Varmista kiireelliset tapahtumat oikealla puhelimella sen tarkennus- ja äänenvoimakkuusasetuksilla."
      },
      "escalation": {
        "title": "Eskalointiviive ja toistot",
        "description": "Varmista lisäkohteet, tapahtuman laukaisu, väli ja enimmäismäärä."
      },
      "receipt": {
        "title": "Kuittauksen korrelaatio",
        "description": "Varmista, että tuetut vastaanotettu- tai tyhjennetty-tapahtumat vastaavat oikeaa riviä; puuttuvat kuittaukset pysyvät tuntemattomina."
      },
      "lifecycle": {
        "description": "Anna sisääntuloviiveen päättyä ja varmista erillinen Hälytys lauennut -ilmoitus ja historiatietue.",
        "title": "Sisääntuloviiveestä Hälytys lauennut -tilaan"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Mitään ei lähetetty",
        "description": "Tarkista yleinen kytkin, tapahtumasääntö, laite, notify-palvelu, ryhmän jäsenyys ja ohitettu historia."
      },
      "actionRejected": {
        "title": "Toiminto hylättiin",
        "description": "Tarkista PIN-valtuutus, lukitus, nykyinen tila, oikeudet ja PIN-koodittoman toiminnon laajuus."
      },
      "noSound": {
        "title": "Puhelin pysyi hiljaa",
        "description": "Tarkista ratkaistu toimitustapa, vakavuuskartoitus, kanava, tarkennustila, äänenvoimakkuus ja alustan rajoitukset."
      },
      "olderAction": {
        "title": "Vanhempi toiminto toimii yhä",
        "description": "Tämä on odotettua pysyville PIN-suojatuille toiminnoille; kelvollinen PIN ja nykyinen tila ratkaisevat tuloksen."
      },
      "overrideMissing": {
        "title": "Äänenvoimakkuuden ohitus ei tullut voimaan",
        "description": "Varmista valittu vakavuus, tehokas Ääni-käyttäytyminen, alustan tuki ja historian tiedot."
      },
      "editorOverride": {
        "title": "Viestieditorin käyttäytyminen eroaa",
        "description": "Nimenomainen tapahtumaohitus ohittaa laitteen oletukset. Valitse Peri palauttaaksesi normaalin ratkaisun."
      },
      "partialGroup": {
        "title": "Vain osa ryhmästä sai sen",
        "description": "Suodata ryhmän mukaan ja vertaa jokaista laitetta pois käytöstä, ohitettu-, epäonnistui- tai tukematon-tulosten osalta."
      },
      "actionsMissing": {
        "title": "Ilmoitustoimintoja puuttuu",
        "description": "Varmista, että tapahtuma ja laite tukevat toimintoja ja että lähetys käytti toiminnallista polkua."
      },
      "receiptMissing": {
        "title": "Companionin kuittausta ei ilmestynyt",
        "description": "Tuki vaihtelee. Varmista, että kuittausta pyydettiin, ja tarkista yhdistämättömät diagnostiikkatiedot. Puuttuminen on tuntematon, ei todiste epäonnistumisesta."
      },
      "triggerMissing": {
        "title": "Sisääntuloviive saapui, mutta Hälytys lauennut ei",
        "description": "Varmista, että hälytys saavutti tilan Lauennut ja että Hälytys lauennut on käytössä ja reititetty. Sisääntuloviive ei koskaan korvaa sitä."
      },
      "acceptedNotReceived": {
        "title": "Historia sanoo Hyväksytty, mutta puhelin ei näyttänyt sitä",
        "description": "Hyväksytty tarkoittaa vain, että Home Assistant hyväksyi kutsun. Tarkista verkko, sovelluksen rekisteröinti, käyttöjärjestelmän rajoitukset, kanavat ja oikeudet."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Lähetä perustesti",
        "description": "Varmista, että Home Assistant hyväksyy palvelukutsun ja aiottu päätepiste vastaanottaa sen."
      },
      "rules": {
        "title": "Määritä tapahtumasäännöt",
        "description": "Valitse vastaanottajat ja vakavuus rekisteröidyille tapahtumille."
      },
      "editor": {
        "title": "Mukauta viestit",
        "description": "Esikatsele käännökset, paikkamerkit, toimitustapa, kuittauskäytäntö ja toiminnot."
      },
      "reminders": {
        "title": "Määritä muistutukset",
        "description": "Valitse vain ajastin tai toimintaan sidonta, toistoajoitus ja rajat."
      },
      "configureDevice": {
        "title": "Määritä jokainen laite",
        "description": "Aseta kieli, oletustila, vakavuuskäyttäytyminen, kuittauskäytäntö ja tarvittavat alustaohitukset."
      },
      "groups": {
        "title": "Rakenna vastaanottajaryhmät",
        "description": "Luo uudelleenkäytettäviä ryhmiä ja varmista, että jokainen jäsen on käytössä."
      },
      "discover": {
        "title": "Etsi tai lisää laitteita",
        "description": "Rekisteröi jokainen aiottu notify-palvelu ja anna sille selkeä nimi."
      },
      "actionable": {
        "title": "Ota tarvittavat toiminnot käyttöön",
        "description": "Suosi PIN-suojattuja toimintoja ja testaa sekä hylkäys että onnistuminen."
      },
      "escalation": {
        "title": "Lisää eskalointi huolellisesti",
        "description": "Valitse viivästetyt lisäkohteet, valinnaiset tapahtumat ja rajatut toistot."
      },
      "history": {
        "title": "Varmista Ilmoitushistoria",
        "description": "Tarkista laitekohtaiset yritykset, reitit, hyväksyntä, kuittaukset, epäonnistumiset ja ohitukset."
      },
      "enable": {
        "title": "Ota ilmoitusten toimitus käyttöön",
        "description": "Kytke Ilmoitukset päälle ja varmista, että Home Assistantin notify-palvelut ovat saatavilla."
      }
    },
    "title": "Ilmoitusten ohje",
    "tableOfContents": "Ilmoitusohjeen aiheet",
    "copyAria": "Kopioi esimerkki leikepöydälle",
    "unavailable": "Ilmoitusohje ei ole tilapäisesti saatavilla.",
    "deliveryUnaffected": "Ilmoitusten asetukset ja toimitus pysyvät käytettävissä.",
    "security": {
      "coordinates": "Ilmoitukset ja niiden historia eivät saa tallentaa GPS-koordinaatteja tai seuraajan payloadeja.",
      "receipts": "Companionin kuittaukset vahvistavat korreloidun sovellustapahtuman, eivät sitä, että ihminen luki tai ymmärsi viestin.",
      "tokens": "Toimintojen allekirjoitukset, webhook-URL-osoitteet, palvelutunnukset ja raa'at payloadit jätetään pois käyttäjälle näkyvästä historiasta ja ohjeen metatiedoista.",
      "sharedDevices": "Tarkista jaetut tabletit, ryhmät, eskalointikohteet ja esikatselut, koska viestit voivat paljastaa kotitalouden ja turvallisuuden tietoja.",
      "pin": "PIN-koodit validoidaan vain turvallisissa hälytys- tai tapahtumatyönkuluissa, eikä niiden kuulu koskaan olla pohjissa, esikatseluissa, historiassa tai diagnostiikassa."
    },
    "context": {
      "description": "Tarvitsetko apua tähän osioon? Avaa vastaava aihe poistumatta Ilmoituksista.",
      "open": "Avaa {{section}}-ohje"
    },
    "readOnly": "Tämä opas on vain luku -tilassa. Sen avaaminen ei tallenna asetuksia, hylkää luonnoksia eikä lähetä ilmoituksia.",
    "metadataUnavailable": "Live-ilmoitusrekisteriä ei voitu ladata. Asennusopas pysyy saatavilla, mutta tekniset luettelot voivat olla puutteellisia.",
    "introduction": "Määritä, testaa ja vianmääritä RUBISE-ilmoituksia reitityksestä laitteen vastaanottoon. Tämä opas noudattaa nykyistä ilmoitusmoottoria."
  },
  "credentialManager": {
    "title": "Tunnisteiden hallinta",
    "tabs": {
      "credentials": "Tunnisteet",
      "help": "Ohje",
      "readers": "Lukijat"
    },
    "actions": {
      "activity": "Toiminta",
      "test": "Testi",
      "add": "Lisää tunniste",
      "close": "Sulje",
      "next": "Seuraava",
      "previous": "Edellinen",
      "addOverride": "Lisää ohitus",
      "removeSource": "Poista lähde",
      "applyFilters": "Käytä suodattimia",
      "runSafeTest": "Suorita turvallinen testi",
      "removeOverride": "Poista ohitus",
      "enroll": "Rekisteröi tunniste",
      "forgetReader": "Unohda vanhentunut lukija",
      "configureBehavior": "Määritä lukijan toiminta",
      "configureSource": "Määritä tai poista lähde",
      "clearAll": "Tyhjennä kaikki",
      "cleanupNow": "Siivoa nyt",
      "deleteFiltered": "Poista suodatetut",
      "enableReader": "Ota lukija käyttöön",
      "disableReader": "Poista lukija käytöstä",
      "restoreReader": "Palauta lukija",
      "configureDefault": "Määritä oletus",
      "addTag": "Lisää tunniste tai sormenjälki"
    },
    "labels": {
      "active": "Aktiivinen",
      "signed_out": "Kirjattu ulos",
      "disabled": "Pois käytöstä",
      "removed": "Poistettu",
      "unavailable": "Ei saatavilla",
      "event": "Tapahtuma",
      "result": "Tulos",
      "allUsers": "Kaikki käyttäjät",
      "allCredentials": "Kaikki tunnisteet",
      "allReaders": "Kaikki lukijat",
      "chooseCredential": "Valitse tunniste",
      "chooseReader": "Valitse lukija",
      "unknownReader": "Tuntematon lukija",
      "reader": "Lukija",
      "replaced": "Korvattu",
      "credential": "Tunniste",
      "securityCapability": "Suojausominaisuus",
      "additionalVerification": "Lisävarmennus",
      "orphaned": "Orpo",
      "unknownUser": "Tuntematon käyttäjä",
      "review": "Tarkista",
      "user": "Käyttäjä",
      "label": "Nimike"
    },
    "behavior": {
      "identifyOnly": "Vain tunnistus",
      "directAction": "Suora toiminto",
      "singleAction": "Yksittäinen toiminto",
      "inheritReader": "Peri lukijalta",
      "credentialOnly": "Vain tunniste",
      "credentialThenPin": "Tunniste ja sitten PIN",
      "stateAware": "Tilatietoinen Viritä / Poista viritys",
      "authorizeNextAction": "Todennus"
    },
    "readers": {
      "overrides": "Tunniste- ja lukijaohitukset",
      "sources": {
        "homeAssistant": "Home Assistant -tagit",
        "esphome": "ESPHome-lukijat",
        "mqtt": "MQTT-lukijat",
        "rfBridge": "RF Bridge -lukijat",
        "external": "Ulkoiset lukijat",
        "companion": "Home Assistant / Companion-lukijat"
      },
      "safeFallback": "Turvallinen järjestelmän varajärjestely",
      "inactiveGroup": "Ei saatavilla, poistettu ja orpo",
      "safeFallbackHelp": "Käytetään vain, kun mikään tunniste-ja-lukija-ohitus tai lukijan oletus ei valitse toimintaa.",
      "overridesHelp": "Käytä näitä vain, kun yhden tunnisteen tulee toimia eri tavalla yhdellä lukijalla. Paria koskevat ohitukset ovat ensisijaisia tunnisteen oletukseen nähden; orvot ohitukset pysyvät näkyvissä, mutta eivät voi myöntää toimivaltaa.",
      "retiredHelp": "Tämä lukija säilytetään auditointia ja orpojen käytäntöjen näkyvyyttä varten. Se ei voi tunnistaa, valtuuttaa, rekisteröidä tai suorittaa toimintoja.",
      "pairHelp": "Tämä poikkeus koskee vain yllä nimettyä tunnistetta ja lukijaa. Poista se palataksesi tunnisteen oletukseen.",
      "openEsphomeManager": "Avaa ESPHome-hallinta",
      "labels": {
        "growStatus": "Grow-moduuli",
        "desiredMethod": "Haluttu menetelmä",
        "expectedFirmware": "Odotettu laiteohjelmisto",
        "observedFirmware": "Havaittu laiteohjelmisto"
      },
      "readiness": {
        "ready": "Valmis rekisteröintiin",
        "notReady": "Ei valmis rekisteröintiin"
      },
      "chooseExactBinding": "Valitse tarkka lukijasidonta",
      "availableUnlinked": "Saatavilla olevat / liittämättömät ESPHome-lukijat",
      "physicalManagedByEsphome": "Fyysinen lukija, jota hallitaan ESPHome-hallinnassa",
      "exactBindingRequired": "Valitse nykyinen lukijasidonta, jolla on varmennettu lukijatunniste, ennen kuin aloitat sormenjäljen rekisteröinnin.",
      "availableUnlinkedHelp": "Tarkista hallinnoidut ESPHome-lukijat, joita ei ole liitetty nykyiseen lukijasidontaan, jotka tarvitsevat elinkaarikorjausta tai jotka eivät ole verkossa.",
      "physicalManagedByEsphomeHelp": "Laiteohjelmisto, moduulin suojaus, palautus, vaihto ja laitteiston diagnostiikka hallitaan ESPHome-hallinnassa. Tunnisteiden hallinta hallitsee vain loogisia sidontoja ja rekisteröintiä.",
      "templatePolicy": "Olemassa olevat mallit",
      "chooseAdoptUser": "Valitse käyttäjä, joka omistaa tämän sormenjäljen",
      "templatePolicyAdoptConfirm": "Ota täsmännyt malli käyttöön",
      "templatePolicyFresh": "Rekisteröi seuraavaan tyhjään paikkaan",
      "templatePolicyErase": "Poista mallit ja rekisteröi uudelleen",
      "templatePolicyAdopt": "Säilytä ja ota käyttöön olemassa olevat mallit (live-täsmäys)",
      "templatePolicyAdoptMatched": "Täsmännyt paikka {{slot}}. Valitse käyttäjä ja nimike. Paikkanumero yksin ei määritä omistajuutta.",
      "templatePolicyHelp": "Ota live-täsmäys käyttöön vasta, kun täsmännyt paikka on näytetty; paikkanumerot eivät koskaan määritä omistajuutta. Poisto poistaa kaikki moduulin mallit, myös käyttäjille jo määritetyt sormenjäljet.",
      "templateInventory": "Fyysisen moduulin luettelo: {{occupied}} / {{capacity}} paikkaa käytössä.",
      "policySummary": "Toiminta: {{behavior}} · Varmennus: {{verification}} · Enimmäistoimivalta: {{capability}}"
    },
    "test": {
      "ready": "Valmis",
      "needsAttention": "Vaatii huomiota",
      "testing": "Testataan…",
      "title": "Testaa tagit ja sormenjäljet",
      "help": "Tämä testi selvittää tunnistuksen valmiuden ja tehollisen käytännön. Se ei koskaan rekisteröi tunnistetta eikä käytä hälytystä.",
      "scanHelp": "Lue tagi tai sormi nähdäksesi, tunnistetaanko se. Testin aikana tämän lukijan luennat vain näyttävät tuloksen tässä. Ne eivät ohjaa hälytintä. Muut lukijat toimivat tavalliseen tapaan.",
      "start": "Aloita testi",
      "stop": "Lopeta testi",
      "waiting": "Odotetaan luentaa. Aikaa jäljellä: {{time}}",
      "ended": "Testi on päättynyt.",
      "endedArmed": "Testi päättyi, koska hälyttimen viritys ei ole enää poistettu. Luennat toimivat taas normaalisti.",
      "withoutScan": "Tarkista ilman luentaa",
      "recognized": "Tunnistettu",
      "notRecognized": "Ei tunnistettu",
      "refused": "Tunnistettu, mutta hylätty",
      "outcome": "Normaalikäytössä: {{result}}",
      "failed": "Luentatestiä ei voitu aloittaa tai päivittää.",
      "reasons": {
        "credentialDisabled": "Tämä tunniste on poistettu käytöstä.",
        "userDisabled": "Tämän henkilön tili on poistettu käytöstä.",
        "access": "Tämän henkilön pääsy ei ole juuri nyt voimassa.",
        "credentialKind": "Tämä lukija ei hyväksy tämäntyyppistä tunnistetta.",
        "role": "Tämän henkilön roolia ei sallita tällä lukijalla.",
        "credentialReader": "Tätä tunnistetta ei sallita tällä lukijalla.",
        "reader": "Tämä lukija on poissa käytöstä tai ei ole riittävän luotettu.",
        "action": "Tätä toimintoa ei sallita tai sitä ei ole määritetty.",
        "tagContent": "Tagin sisältö on muuttunut tai sitä ei voi tarkistaa.",
        "fingerprintModule": "Sormenjälkimoduuli ei voinut varmentaa tätä luentaa.",
        "tagReader": "Tätä tunnistetta ei ole määritetty tälle lukijalle.",
        "tagLimits": "Tunnistetta ei voi käyttää juuri nyt. Tarkista sen päivät, kellonajat ja viimeinen päivä Resepteistä."
      }
    },
    "help": {
      "policy": "Käytäntö",
      "troubleshooting": "Vianmääritys",
      "verify": "Varmenna",
      "present": "Esitä",
      "security": "Turvallisuus",
      "ownership": "Omistajuus",
      "flow": "Miten se toimii",
      "applyPolicy": "Käytä käytäntöä",
      "flowTitle": "Tunnisteen kulku",
      "topics": "Tunnisteiden hallinnan ohjeaiheet",
      "presentHelp": "Lukija ilmoittaa tunnisteen aliaksen.",
      "verifyHelp": "RUBISE selvittää sen käyttäjän ja tarkistaa käyttöoikeudet.",
      "applyPolicyHelp": "Ohitus, lukijan oletus ja sitten turvallinen varajärjestely.",
      "troubleshootingHelp": "Käytä Testiä vahvistaaksesi tunnistuksen ja tehollisen käytännön virittämättä tai poistamatta viritystä. Määritä ESPHome- ja MQTT-siirto niiden omilla paneeleilla. Poistetut lukijat pysyvät näkyvissä auditointia varten, kunnes ne nimenomaisesti unohdetaan."
    },
    "activity": {
      "loading": "Ladataan…",
      "title": "Tunnistetoiminta",
      "records": "{{count}} tietuetta · sivu {{page}} / {{pages}}",
      "records_one": "{{count}} tietue · sivu {{page}} / {{pages}}",
      "cleanupHelp": "Siivoustoiminnot vaativat ylläpitäjän PIN-koodin ja Asetuslukon valtuutuksen. Poista suodatetut vaatii vähintään yhden aktiivisen suodattimen.",
      "entry": "Tunnistetoiminta",
      "actions": {
        "credential_authenticated": "Tunniste hyväksytty",
        "credential_denied": "Tunniste evätty",
        "credential_identity_denied": "Tunniste evätty",
        "credential_identity_seen": "Tunniste tunnistettu",
        "credential_identity_missing": "Tuntematon tunniste",
        "credential_identity_unknown_reader": "Lukeminen tuntemattomalta lukijalta",
        "credential_identity_created": "Tunniste luotu",
        "credential_identity_deleted": "Tunniste poistettu",
        "credential_alias_added": "Alias lisätty",
        "credential_alias_deleted": "Alias poistettu",
        "credential_alias_revoked": "Alias mitätöity",
        "credential_removed": "Tunniste poistettu",
        "credential_authorization_defaults_changed": "Valtuutuksen oletukset muuttuivat",
        "credential_enrollment_started": "Rekisteröinti aloitettu",
        "credential_enrollment_scan_captured": "Rekisteröintilukeminen tallennettu",
        "credential_enrollment_verified": "Rekisteröinti varmennettu",
        "credential_enrollment_completed": "Rekisteröinti valmis",
        "credential_enrollment_cancelled": "Rekisteröinti peruttu",
        "credential_enrollment_failed": "Rekisteröinti epäonnistui",
        "credential_enrollment_confirmation_failed": "Rekisteröinnin vahvistus epäonnistui",
        "credential_enrollment_duplicate": "Tunniste on jo rekisteröity",
        "credential_enrollment_mismatch": "Rekisteröintilukemat eivät täsmänneet",
        "credential_enrollment_wrong_device": "Lukeminen väärältä lukijalta",
        "credential_enrollment_inventory_rejected": "Lukijan luettelo hylätty",
        "credential_enrollment_event_ignored": "Rekisteröintitapahtuma ohitettu",
        "credential_enrollment_changed": "Rekisteröinti muuttui",
        "credential_enrollment_update": "Rekisteröinti päivitetty",
        "credential_session_started": "Valtuutus aloitettu",
        "credential_session_consumed": "Valtuutus käytetty",
        "credential_session_denied": "Valtuutus evätty",
        "credential_session_expired": "Valtuutus vanheni",
        "credential_session_invalidated": "Valtuutus peruttu",
        "credential_session_absent": "Ei aktiivista valtuutusta",
        "credential_issuance_prepared": "Tunnisteen myöntö valmisteltu",
        "credential_issuance_cancelled": "Tunnisteen myöntö peruttu",
        "credential_issued": "Tunniste myönnetty",
        "fingerprint_backend_mapping_removed": "Sormenjälkikartoitus poistettu",
        "fingerprint_delete_requested": "Sormenjäljen poisto pyydetty",
        "credential_scan_test_started": "Luentatesti aloitettu",
        "credential_scan_test_ended": "Luentatesti päättynyt",
        "tag_run": "Tunnistetta käytetty"
      },
      "results": {
        "success": "Onnistui",
        "failure": "Epäonnistui",
        "denied": "Evätty",
        "accepted": "Hyväksytty",
        "failed": "Epäonnistui",
        "info": "Info",
        "pending": "Odottaa",
        "cancelled": "Peruttu"
      }
    },
    "add": {
      "failed": "Tunnistetta ei voitu luoda.",
      "help": "Luo looginen tunniste ensin. Se pysyy ei-aktiivisena, kunnes rekisteröit tai liität lukija-aliaksen."
    },
    "discovery": {
      "notAdded": "Ei lisätty",
      "added": "Lisätty",
      "add": "Lisää pois käytöstä",
      "deviceId": "Home Assistant -laitteen tunnus",
      "title": "Etsi lukijoita",
      "scanning": "Etsitään lukijoita…",
      "scan": "Etsi todennäköisiä lukijoita",
      "showAll": "Näytä kaikki HA-laitteet",
      "unknownIntegration": "Tuntematon integraatio",
      "manual": "Lisäasetus: lisää Home Assistant -laitteen tunnuksella",
      "help": "Etsi Home Assistant -laitteita, jotka lähettävät tag_scanned-tapahtumia, sekä hallinnoituja ESPHome-lukijoita. Uudet lukijat alkavat pois käytöstä ja tilassa Vain tunnistus. Home Assistant -lukija voidaan myös oppia turvallisesti, kun sen ensimmäinen lukeminen saapuu.",
      "working": "Työstetään…",
      "actions": {
        "enable": "Ota lukija käyttöön",
        "restore": "Palauta lukija",
        "open": "Avaa lukija",
        "diagnose": "Diagnosoi lukija",
        "add_to_reader_bindings": "Lisää lukijasidontoihin",
        "forget_and_add": "Unohda esto ja lisää",
        "retire_and_add": "Poista vanhentunut sidonta käytöstä ja lisää"
      },
      "states": {
        "not_registered": "Ei rekisteröity",
        "active_current": "Nykyinen sidonta",
        "offline": "Lukija ei ole verkossa",
        "stale_incarnation": "Vanhentunut lukijaesiintymä",
        "suppressed": "Uudelleenlöytö on estetty",
        "disabled_current": "Nykyinen sidonta on pois käytöstä",
        "excluded_current": "Nykyinen sidonta on suljettu pois"
      },
      "actionFailed": "Lukijan elinkaaritoimintoa ei voitu suorittaa loppuun.",
      "noEsphomeReaders": "Saatavilla olevia tai liittämättömiä ESPHome-tunnistelukijoita ei löytynyt."
    },
    "defaults": {
      "title": "Tunnisteiden oletukset",
      "help": "Valitse, mitä kukin tunniste normaalisti tekee jokaisella yhteensopivalla lukijalla. Tietty tunniste-ja-lukija-ohitus on edelleen ensisijainen."
    },
    "scope": {
      "manualCompatibility": "Lisäasetus: vanhat tai ulkoiset ohjaintunnukset",
      "selectedHelp": "Vain valitut RUBISE- tai Home Assistant -ohjaimet voivat kuluttaa valtuutuksen.",
      "anyHelp": "Mikä tahansa tuettu vuorovaikutteinen RUBISE- tai Home Assistant -hälytysohjain voi kuluttaa sen. Taustaautomaatiot ja hallintatoiminnot jäävät edelleen pois.",
      "linkedHelp": "Vain tähän lukijaan fyysisesti tai loogisesti liitetyt ohjaimet voivat kuluttaa valtuutuksen. Oma hallinnoitu lukija liittyy RUBISEn sisäänrakennettuihin vuorovaikutteisiin hälytysohjaimiin; hallinnoitu hälytyspaneeli liittyy itseensä. Muille liittämättömille lukijoille käytä Valittuja ohjaimia."
    },
    "policy": {
      "inheritHelp": "Käytä seuraavaa määritettyä käytäntöä etusijajärjestyksessä.",
      "identifyHelp": "Kirjaa, kuka esitti tunnisteen, mutta älä valtuuta tai käytä hälytystä.",
      "authenticateHelp": "Luo lyhyt kertakäyttöinen valtuutus seuraavalle sopivalle vuorovaikutteiselle hälytystoiminnolle.",
      "directHelp": "Pyydä määritettyä hälytystoimintoa heti, kun kaikki käyttöoikeus- ja lukijatarkistukset on läpäisty."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Tämä laiteohjelmisto käyttää suojattua uudelleenflashausta. Avaa liitetty ESPHome Builder -määritys, suorita ilmoitettu flash-vaihe ja palaa tänne, kun lukija on yhdistynyt uudelleen.",
      "shortStates": {
        "offline": "Ei verkossa",
        "action_registration_pending": "Toiminnot odottavat",
        "component_failed": "Komponentti epäonnistui",
        "firmware_manifest_unavailable": "Luettelo puuttuu",
        "firmware_mismatch": "Laiteohjelmisto ei täsmää",
        "native_stage2_required": "Vaihe 2 vaaditaan",
        "native_stage2_ready": "Natiivisti suojattu",
        "protected_verified": "Suojattu",
        "unprotected": "Suojaamaton",
        "provisioning": "Valmistellaan",
        "provisioning_required": "Asennus vaaditaan",
        "recovery_required": "Palautus vaaditaan",
        "inventory_mismatch": "Luettelo ei täsmää",
        "replacement_suspected": "Vaihtoa epäillään",
        "verification_unavailable": "Varmennus ei saatavilla",
        "disabling": "Poistetaan käytöstä",
        "revision_stale": "Yritä Palauta uudelleen",
        "preview_required": "Avaa Palauta uudelleen",
        "service_rejected": "Toiminto hylätty"
      },
      "actions": {
        "recover": "Palauta",
        "verify": "Varmenna nyt",
        "provision": "Määritä lukija",
        "replace": "Vaihda moduuli",
        "disable": "Poista suojaus käytöstä",
        "refreshStatus": "Päivitä laiteohjelmiston tila",
        "setup_new": "Määritä tämä moduuli",
        "verifyCredentials": "Varmenna tunnisteet",
        "restore_credentials": "Palauta tunnisteet",
        "enterCredentials": "Anna moduulin valtuutustunnisteet",
        "useFactoryProfile": "Käytä Growin vakiotehdasprofiilia",
        "recoverExisting": "Palauta olemassa oleva moduuli",
        "reconnectExisting": "Yhdistä olemassa oleva moduuli uudelleen",
        "delete_slot": "Poista paikka",
        "manageSlots": "Hallitse tallennettuja paikkoja",
        "reviewSlots": "Tarkista tallennetut sormenjäljet",
        "setup_with_templates": "Määritä ja tarkista mallit",
        "reconnect_existing": "Yhdistä rekisteröity moduuli uudelleen"
      },
      "working": "Työstetään…",
      "dialogTitles": {
        "provision": "Suojaa sormenjälkimoduuli",
        "verify": "Varmenna sormenjälkimoduuli",
        "replace": "Vaihda sormenjälkimoduuli",
        "recover": "Määritä tai korjaa sormenjälkilukija",
        "disable": "Poista sormenjälkisuojaus käytöstä",
        "setup_new": "Suojaa ja määritä moduuli",
        "restore_credentials": "Palauta varmennetut moduulin tunnisteet",
        "restore_credentials_input": "Anna moduulin valtuutustunnisteet",
        "slots": "Tallennetut sormenjälkipaikat",
        "delete_slot": "Poista tallennettu sormenjälkipaikka",
        "setup_with_templates": "Määritä ja tarkista tallennetut sormenjäljet",
        "reconnect_existing": "Yhdistä rekisteröity sormenjälkimoduuli uudelleen"
      },
      "title": "Sormenjälkimoduulin suojaus",
      "failure": "Suojaustarkistus epäonnistui: {{reason}}",
      "states": {
        "offline": "Sormenjälkilukija ei ole verkossa.",
        "action_registration_pending": "Lukija on verkossa, mutta tarvittavia Home Assistant -toimintoja rekisteröidään vielä. Odota hetki ja päivitä sitten laiteohjelmiston tila.",
        "component_failed": "Sormenjälkimoduuli ei vastannut UART-yhteydellä. Yhdistä ESP32 TX moduulin RX:ään ja ESP32 RX moduulin TX:ään, yhteisellä maalla ja 57 600 baudilla. UART-signaalit käyttävät 3,3 V:n logiikkaa, mutta se ei välttämättä ole moduulin käyttöjännite: yhdistä moduulin V+ sen tietolehden vaatimaan jännitteeseen (yleensä 5 V optisille 300 paikan Grow-moduuleille). Älä yhdistä TX:ää TX:ään.",
        "firmware_manifest_unavailable": "Lukija ei ole julkaissut yhteensopivaa laiteohjelmistoluetteloa.",
        "firmware_mismatch": "Käynnissä oleva laiteohjelmisto ei vastaa määritettyä sormenjäljen suojausmenetelmää.",
        "native_stage2_required": "Natiivi suojauksen vaihe 1 on asennettu. Flashaa vaihe 2 ennen rekisteröintiä tai todennusta.",
        "native_stage2_ready": "Natiivi kahden flashauksen suojauksen vaihe 2 on aktiivinen.",
        "protected_verified": "Tämä lukija on sidottu varmennettuun fyysiseen sormenjälkimoduuliinsa.",
        "provisioning": "Moduulin suojausta valmistellaan. Sormenjälkivaltuutus pysyy estettynä.",
        "unprotected": "Moduulisidonta on pois käytöstä. Toinen moduuli, jolla on vastaavat käytössä olevat paikat, voidaan hyväksyä.",
        "replacement_suspected": "Yhdistetty moduuli ei todistanut odotettua identiteettiään. Sormenjälkivaltuutus on eristetty.",
        "recovery_required": "Paikallinen suojaussalaisuus ei ole saatavilla tai keskeytynyt toiminto vaatii ylläpitäjän palautusta. Grow-moduuleja ei voi nollata ohjelmallisesti ilman kelvollista nykyistä salasanaa; käytä dokumentoitua valmistajan palautusta tai vaihda moduuli, jos mikään holvattu ehdokas ei todennu.",
        "inventory_mismatch": "Moduulin paikkaluettelo muuttui odottamatta. Tarkista moduuli, ennen kuin palautat sormenjälkien käytön.",
        "provisioning_required": "Suojaus on käytössä, mutta fyysinen moduuli on suojattava, ennen kuin sormenjäljet voivat valtuuttaa toimintoja.",
        "verification_unavailable": "Viimeisintä moduulin varmennusta ei voitu suorittaa loppuun. Käytä Palauta ennen sormenjälkien käyttöä.",
        "disabling": "Moduuli palautetaan tehtaan suojausarvoihin. Sormenjälkivaltuutus pysyy estettynä, kunnes muutos on tallennettu pysyvästi.",
        "esphome_entry_unavailable": "Lukijan ESPHome-integraatiomerkintää ei ole ladattu. Lataa se uudelleen ja varmista, että solmu yhdistyy uudelleen.",
        "firmware_update_required": "Asennettu laiteohjelmisto ei pysty vastaamaan pyydettäessä sormenjäljen tilakyselyyn. Flashaa se uudelleen nykyisellä RUBISE-määrityksellä.",
        "firmware_response_timeout": "RUBISE pyysi tuoretta laiteohjelmistoluetteloa, mutta lukija ei vastannut ajoissa. Tarkista HA-toiminnon oikeus, yhteys ja luotu tilatoiminto.",
        "ha_actions_disabled": "Home Assistant estää tämän ESPHome-laitteen lähettämät toiminnot. Avaa Asetukset > Laitteet ja palvelut > ESPHome, avaa tämän laitteen asetukset ja ota käyttöön ”Allow the device to perform Home Assistant actions”.",
        "ha_actions_unknown": "RUBISE ei pystynyt varmentamaan tämän ESPHome-laitteen Home Assistant -toimintojen oikeutta. Varmista, että sen ESPHome-integraatiomerkintä omistaa yhä hallinnoidun laitteen, on ladattu ja sallii Home Assistant -toiminnot.",
        "unknown": "Sormenjäljen valmiutta ei ole vahvistettu. Päivitä tai diagnosoi lukija ESPHome-hallinnassa.",
        "preview_required": "Tämä vahvistus vanheni tai ei enää vastaa lukijaa. Aloita toiminto uudelleen nykyisen lukijan kortista.",
        "service_rejected": "Home Assistant hylkäsi sormenjälkitoiminnon payloadin. Lataa RUBISE uudelleen ja yritä Palauta uudelleen. Jos ongelma jatkuu, flashaa lukijan YAML uudelleen.",
        "revision_stale": "Lukijan määritys muuttui tämän vahvistuksen avaamisen jälkeen. Tarkista nykyinen tila ja aloita toiminto uudelleen.",
        "verification_required": "Laiteohjelmisto on yhdistetty, mutta holvattua moduulin tunnistetta ei ole todennettu tässä käynnistysistunnossa. Käytä Palauta."
      },
      "freshEnrollmentRequired": "Jokainen sormenjälki on rekisteröitävä uudelleen korvaavalle moduulille. Olemassa oleviin paikkanumeroihin ei luoteta.",
      "previews": {
        "replace": "RUBISE luo uuden moduulisidonnan sukupolven. Kaikki aiemmat sormenjälkitunnisteet keskeytetään ja ne vaativat uuden rekisteröinnin.",
        "verify": "RUBISE todentaa nykyisen moduulin ja vertaa sen kapasiteettia, suojaustasoa ja täydellistä paikkaluetteloa suojattuun tietueeseen.",
        "recover": "RUBISE kokeilee ensin nykyistä salaisuutta, tallennettuja osavaiheen pareja ja keskeytyneiden toimintojen jättämiä ei-eristettyjä paikallisia palautusmerkintöjä. Nämä tarkistukset ovat vain luku -tilassa; moduulin NVM:ää muutetaan vasta, kun jokin todentuu. Sormenjäljet pysyvät estettyinä, kunnes lopullinen varmennus onnistuu.",
        "provision": "RUBISE säilyttää olemassa olevat fyysisesti läsnä olevat mallit, asettaa moduulille yksityisen salasanan ja osoitteen, varmentaa paikkaluettelon ja sitoo tunnisteet tähän moduuliin.",
        "disable": "RUBISE todentaa nykyisen moduulin, nollaa sen salasanan ja osoitteen tehtaan oletusarvoihin ja sallii sitten vanhan vain paikkaan perustuvan täsmäyksen. Tämä heikentää vaihtosuojausta.",
        "restore_credentials_input": "Anna tunnettu nykyinen salasana ja osoite. RUBISE suorittaa vain luku -todennuksen ja luettelon varmennuksen, ennen kuin se tarjoutuu tallentamaan mitään.",
        "setup_new": "Tämä tyhjä moduuli todentui tunnetulla tehdasprofiililla. Vahvista, ennen kuin RUBISE luo uuden sidontasukupolven ja asentaa satunnaiset suojaustunnisteet.",
        "restore_credentials": "Annettu valtuutusyhdistelmä todentui nykyisessä käynnistysistunnossa. Vahvista peitetty tulos, ennen kuin palautat salatun holvimerkinnän tai suojaat tyhjän moduulin.",
        "delete_slot": "Tarkista tämä sitomaton fyysinen malli, ennen kuin poistat sen. Sidotut tunnisteet on poistettava Tunnisteiden hallinnassa.",
        "slots": "RUBISE todentaa suojatun moduulin ja lukee sen täydellisen paikkaluettelon. Tämä ei muuta moduulia.",
        "setup_with_templates": "Tämä ensimmäistä kertaa nähty moduuli todentui tunnetulla tehdasprofiililla ja sisältää tallennettuja sormenjälkiä. RUBISE suojaa sen poistamatta malleja ja avaa sitten tallennettujen sormenjälkien tarkistuksen.",
        "reconnect_existing": "Tehdasprofiililla todennetun moduulin luettelo vastaa täsmälleen tätä rekisteröityä lukijaa. RUBISE palauttaa olemassa olevan suojatun yhdistelmän ja säilyttää sen sidonnan, sukupolven ja tunnistemääritykset."
      },
      "refreshingStatus": "Päivitetään laiteohjelmiston tilaa…",
      "statusReady": "Sormenjälkilukijan laiteohjelmisto ja Grow-moduuli ovat valmiita rekisteröintiin.",
      "credentials": {
        "address": "Moduulin nykyinen osoite",
        "password": "Moduulin nykyinen salasana",
        "addressHelp": "Täsmälleen kahdeksan heksadesimaalinumeroa. Tehtaan vakio-osoite: FFFFFFFF.",
        "passwordHelp": "Täsmälleen kahdeksan heksadesimaalinumeroa. Se varmennetaan kerran, eikä sitä koskaan palauteta selaimelle."
      },
      "appearsFactoryDefault": "Näyttää tehdasasetuksilta",
      "inventoryCount": "Varmennettujen mallien määrä: {{count}}",
      "inventoryCount_one": "Varmennettujen mallien määrä: {{count}}",
      "detection": {
        "unsupported": "Tämä laiteohjelmisto ei voi suorittaa suojattua moduulin asennusta.",
        "factory_empty": "Näyttää tehdasasetuksilta ja tyhjältä. Valmis suojattuun asennukseen.",
        "unreachable": "Moduuli ei vastannut rajattuihin vain luku -tunnistuskyselyihin.",
        "known_protected": "Olemassa oleva holvattu valtuutusyhdistelmä todentaa tämän moduulin.",
        "ambiguous": "Moduuli vastasi epäjohdonmukaisesti. Tarkista diagnostiikka, ennen kuin muutat suojausta.",
        "credentials_required": "Moduuli kommunikoi, mutta mikään RUBISEn tunnetuista valtuutusyhdistelmistä ei todenna sitä.",
        "factory_with_templates": "Tehdastunnisteet todentuvat, mutta malleja on olemassa. Asennus on estetty, kunnes vaihto- tai käyttöönottotarkistus on tehty.",
        "known_recoverable": "Tämän saman moduulisidonnan tallennettu valtuutusyhdistelmä todentaa sen. Palautus säilyttää sen mallit, paikat, sukupolven ja tunnistesidonnat."
      },
      "credentialResults": {
        "restore_known_binding": "Tunnisteet vastaavat tämän lukijan luotettua moduulisidontaa.",
        "setup_empty": "Tunnisteet todentavat tyhjän moduulin. RUBISE korvaa ne uusilla suojatuilla tunnisteilla.",
        "inventory_review_required": "Tunnisteet todentuvat, mutta luettelo ei voi periä tätä sidontaa. Käytä vaihto- tai käyttöönottotarkistusta."
      },
      "credentialsAcknowledgement": "Tallenna nämä tunnisteet vasta, kun live-todennus ja luettelon varmennus onnistuvat.",
      "credentialsRestored": "Moduulin valtuutustunnisteet varmennettiin ja palautettiin. Päivitä valmius ennen rekisteröintiä.",
      "setupAcknowledgement": "Ymmärrän, että moduuli lukitaan tähän RUBISE-asennukseen, kunnes suojaus poistetaan käytöstä verkossa.",
      "freshEnrollmentAcknowledgement": "Ymmärrän, että aiemmat sormenjälkisidonnat keskeytetään ja jokainen sormenjälki on rekisteröitävä uudelleen.",
      "setupWarnings": "Grow-laitteisto ei voi todistaa olevansa aidosti uusi. RUBISE muuttaa tämän moduulin salasanan ja osoitteen pysyvästi, ja uudet tunnisteet ovat olemassa vain salatussa paikallisessa holvissa. Vakio- tai tehdasasetuksilla olevat määritykset eivät voi käyttää sitä, kun suojaus on käytössä. Poista suojaus käytöstä moduulin ollessa verkossa, ennen kuin siirrät sen toiselle ohjaimelle. Sekä holvin että moduulin tunnisteiden menettäminen voi vaatia valmistajan palautusta tai moduulin vaihtoa. Asennus ei rekisteröi eikä poista sormenjälkimalleja.",
      "slots": {
        "delete": "Poista",
        "slot": "Paikka {{slot}}",
        "empty": "{{count}} tyhjää paikkaa",
        "empty_one": "{{count}} tyhjä paikka",
        "identifyAssign": "Tunnista ja määritä",
        "bindingSummary": "{{bound}} sidottu · {{unbound}} sitomaton",
        "unbound": "Sitomaton fyysinen malli",
        "summary": "{{occupied}} / {{capacity}} paikkaa käytössä",
        "none": "Moduulissa ei ole tallennettuja sormenjälkimalleja.",
        "bound": "Sidottu käyttäjälle {{name}}. Poista se Tunnisteiden hallinnassa.",
        "deleted": "Tallennettu sormenjälkipaikka poistettiin ja varmennettu luettelo päivitettiin.",
        "deleteWarning": "Poistetaanko fyysiseen paikkaan {{slot}} tallennettu sormenjälkimalli? Tätä ei voi perua."
      },
      "uiStates": {
        "ready": "Valmis",
        "checking": "Tarkistetaan moduulia",
        "reviewTemplates": "Tarkista tallennetut sormenjäljet",
        "reconnecting": "Yhdistetään uudelleen automaattisesti",
        "replacementRequired": "Vaihdon tarkistus vaaditaan",
        "reconnectRequired": "Uudelleenyhdistämisen vahvistus vaaditaan"
      },
      "reconciliation": {
        "ready": "Moduuli varmennettu automaattisesti.",
        "recovered": "Keskeytynyt moduulin suojaus palautettiin automaattisesti.",
        "factory_empty": "Tämä moduuli näyttää tehdasasetuksilta ja on valmis asennettavaksi.",
        "unreachable": "Moduuli ei vastannut rajattuihin valtuutustarkistuksiin.",
        "ambiguous": "Moduuli vastasi, mutta sen tilaa ei voitu luokitella turvallisesti.",
        "disable_completed": "Keskeytynyt suojauksen käytöstä poisto päättyi automaattisesti.",
        "inventory_mismatch": "Tallennettujen sormenjälkien luettelo ei vastaa tätä rekisteröityä moduulia.",
        "credentials_required": "Moduuli kommunikoi, mutta mikään tunnettu valtuutusyhdistelmä ei todenna sitä.",
        "factory_with_templates": "Tämä moduuli näyttää tehdasasetuksilta ja sisältää tallennettuja sormenjälkiä, jotka vaativat tarkistuksen.",
        "factory_reconnect_required": "Rekisteröity moduuli käyttää tehdasvaltuutusta ja vaatii uudelleenyhdistämisen vahvistuksen.",
        "known_protected": "Rekisteröity RUBISE-valtuutusyhdistelmä todentui.",
        "unsupported": "Asennettu laiteohjelmisto ei tue tätä täsmäytystyönkulkua.",
        "known_recoverable": "Tallennettu palautustunniste todentui. Vahvista palautus, ennen kuin käytät tätä lukijaa."
      }
    },
    "companion": {
      "unassigned": "Määrittämätön",
      "assignedUser": "Määritetty RUBISE-käyttäjä",
      "chooseUser": "Valitse käyttäjä",
      "status": {
        "ready": "Valmis",
        "notReady": "Ei valmis"
      },
      "actions": {
        "disarm": "Poista viritys",
        "arm_home": "Viritä kotona",
        "arm_away": "Viritä poissa",
        "arm_night": "Viritä yöksi",
        "arm_vacation": "Viritä lomalle",
        "arm_custom_bypass": "Viritä mukautetulla ohituksella"
      },
      "profiles": {
        "personal": "Henkilökohtainen",
        "notification_only": "Vain ilmoitukset",
        "shared_alarm_interface": "Hälytyspaneeli"
      },
      "capabilities": {
        "supported": "Tuettu",
        "unsupported": "Ei tuettu",
        "unknown": "Ominaisuus tuntematon"
      },
      "check": "Tarkista valmius",
      "reason": "Valmius: {{reason}}",
      "unassign": "Poista laitteen määritys",
      "configure": "Määritä suojaus",
      "usageProfile": "Laitteen käyttöprofiili",
      "actionOverrides": "Toimintokohtaiset ohitukset",
      "dialogTitle": "Suojatut toiminnot — {{name}}",
      "policies": {
        "inherit": "Peri yleinen käytäntö",
        "secure_device": "Suojattu laitehyväksyntä",
        "secure_device_with_pin_fallback": "Suojattu laite, PIN-varajärjestelyllä",
        "rubise_pin": "RUBISE PIN"
      },
      "secureApproval": "Suojattu laitehyväksyntä",
      "title": "Henkilökohtaiset Companion-laitteet",
      "pinFallback": "Salli RUBISE PIN -varajärjestely",
      "defaultPolicy": "Suojatun toiminnon oletuskäytäntö",
      "ready": "Suojattu laitehyväksyntä on valmis.",
      "userSummary": "{{count}} määritettyä Companion-laitetta",
      "userSummary_one": "{{count}} määritetty Companion-laite",
      "saved": "Companion-laitteen suojaus tallennettiin.",
      "notReady": "Suojattu laitehyväksyntä ei ole valmis: {{reason}}.",
      "profileHelp": {
        "notification_only": "Vastaanottaa vain ilmoituksia eikä voi hyväksyä suojattuja toimintoja.",
        "personal": "Yhden määritetyn käyttäjän hallitsema laite. Soveltuu suojattuun laitehyväksyntään.",
        "shared_alarm_interface": "Jaettu hälytysohjain. Se voi vastaanottaa ilmoituksia, mutta ei voi esiintyä yhtenä käyttäjänä suojatussa hyväksynnässä."
      },
      "empty": "Companion-sovelluksen ilmoituskohteita ei ole rekisteröity. Etsi ensin yksi Laitteet-osiossa.",
      "sosUnchanged": "SOS:n kuittaus ja sulkeminen säilyttävät nykyiset RUBISE PIN- ja luotettujen laitteiden käytäntönsä; tämä asetus ei laajenna SOS-toimivaltaa.",
      "securityWarning": "Määritä vain tämän käyttäjän hallinnassa oleva henkilökohtainen laite. Jaetut hälytystabletit ja vain ilmoituksia vastaanottavat laitteet eivät voi hyväksyä suojattuja toimintoja.",
      "pinFallbackHelp": "Luo nykyisen PIN-toiminnon, kun suojattua hyväksyntää ei voida turvallisesti tarjota. Turvallisuusristiriita tai uusinta ei koskaan palaa varajärjestelyyn painikkeen napautuksen jälkeen.",
      "secureApprovalHelp": "Salli tämän henkilökohtaisen laitteen hyväksyä sopiva ilmoitustoiminto laitetodennuksen jälkeen. Valtuutus on kertakäyttöinen, lyhytikäinen ja sidottu tähän laitteeseen, käyttäjään, toimintoon ja tapahtumaan.",
      "description": "Määritä luotetut Companion-sovelluksen ilmoituskohteet RUBISE-käyttäjille ja valitse, miten suojatut hälytystoiminnot hyväksytään. Tunnisteiden hallinta on tämän turvasuhteen ensisijainen lähde."
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant -lukijaa ei voitu lisätä.",
      "defaultsSaveFailed": "Tunnisteiden oletuksia ei voitu tallentaa.",
      "activityLoadFailed": "Tunnistetoimintaa ei voitu ladata.",
      "readerPolicySaveFailed": "Tunnistelukijan käytäntöä ei voitu tallentaa.",
      "readerRestoreFailed": "Tunnistelukijaa ei voitu palauttaa.",
      "enrollmentFailed": "Tunnisteen rekisteröintiä ei voitu suorittaa loppuun.",
      "bindingSaveFailed": "Tunnistelukijan sidontaa ei voitu tallentaa.",
      "haDiscoveryFailed": "Home Assistant -lukijoiden etsintää ei voitu suorittaa loppuun.",
      "esphomeDiscoveryFailed": "ESPHome-lukijoiden etsintää ei voitu suorittaa loppuun.",
      "policyTestFailed": "Tunnistekäytännön testiä ei voitu suorittaa loppuun.",
      "bindingRemoveFailed": "Tunnistelukijan sidontaa ei voitu poistaa.",
      "activityCleanupFailed": "Tunnistetoiminnan siivousta ei voitu suorittaa loppuun.",
      "fingerprintPreviewFailed": "Sormenjälkisuojauksen esikatselua ei voitu ladata.",
      "enrollmentStatusFailed": "Tunnisteen rekisteröinnin tilaa ei voitu päivittää.",
      "fingerprintOperationFailed": "Sormenjälkisuojauksen toimintoa ei voitu suorittaa loppuun.",
      "readerLifecycleFailed": "Tunnistelukijan elinkaaren muutosta ei voitu suorittaa loppuun.",
      "alarm_not_disarmed": "Poista hälyttimen viritys ennen testin aloittamista.",
      "test_busy": "Toinen testi tai rekisteröinti on käynnissä. Yritä uudelleen, kun se on valmis."
    },
    "capability": {
      "untrusted": "Ei luotettu",
      "identity_only": "Vain tunnistus",
      "authentication": "Todennus",
      "direct_action": "Suora toiminto"
    },
    "actionTags": {
      "title": "Toimintoja suorittavat tunnisteet",
      "count_one": "{{count}} tunniste",
      "count": "{{count}} tunnistetta",
      "edit": "Muokkaa Resepteissä",
      "purpose": "Mihin sitä käytetään?",
      "person": "Osoittaa, kuka joku on",
      "personHelp": "Tunniste, kortti tai sormi, joka virittää ja poistaa hälytyksen kyseisen henkilön nimissä.",
      "actions": "Suorittaa toimintoja",
      "actionsHelp": "Tarra tai koodi, joka sammuttaa valot, virittää yöksi ja paljon muuta. Määrität sen Resepteissä.",
      "homeAssistantTitle": "Home Assistantin tunnisteet",
      "homeAssistantHelp": "RUBISEssa ei ole näille asetuksia. Home Assistant saattaa jo käyttää niitä automaatiossa.",
      "giveActions": "Anna sille toimintoja",
      "makePersonal": "Tee henkilökohtaiseksi",
      "open": "Näytä tämä tunniste",
      "loadFailed": "Home Assistantin tunnisteita ei voitu ladata.",
      "labelFailed": "Tarraa ei voitu avata."
    }
  },
  "mqttReliability": {
    "queueDepth": "Jonossa olevat viestit",
    "overflow": "Pudotetut viestit",
    "expired": "Vanhentuneet komennot",
    "duplicates": "Päällekkäiset komennot",
    "retainedState": "Välittäjän tallennettu tila",
    "retainedPolicy": "Välittäjän tallennetut lukemat",
    "ignore": "Ohita tallennetut lukemat",
    "cleanup": "Odottava topic-siivous",
    "state_only": "Näytä vain tallennettu tila",
    "trigger": "Salli tallennettujen lukemien laukaista toimintoja"
  },
  "cameras": {
    "previewOff": "Automaattinen esikatselu pois",
    "genericMediaOnly": "Generic Camera julkaisee videota, ei tunnistustapahtumia. Kameran tila ”idle” ei tarkoita liikettä tai henkilöä. Lisää valmistajan tai ONVIFin tunnistuslähde tai valitse alta olemassa oleva HA-entiteetti.",
    "availableDetectionSources": "Home Assistantin tunnistuslähteet",
    "chooseDetectionSource": "Valitse tunnistuslähde",
    "sameDevice": "Sama laite",
    "sameDeviceSources": "kartoittamatonta lähdettä tässä HA-laitteessa",
    "noPublishedSources": "Home Assistant ei ole julkaissut yhtään tunnistusentiteettiä. Pelkkä kamerasyöte ei voi tarjota henkilötunnistusta.",
    "catalogSafety": "Uudet lähteet alkavat vain diagnostiikkana. Valitse tarkka henkilölähde ja hälytysvyöhyke, ennen kuin otat sen hälytyskäyttöön.",
    "refreshPartial": "Muutos on voinut tallentua, mutta kameran tilaa ei voitu päivittää. Päivitä sivu ennen uutta yritystä.",
    "snapshotSourceFailed": "Home Assistant ei pystynyt hakemaan still-kuvaa. Tarkista kameran Still Image URL tai stream-lähde Home Assistantissa.",
    "snapshotNotSupported": "Tällä kameralla ei ole toimivaa still-kuvalähdettä. Määritä still-kuvan tarjoaja Home Assistantissa tai käytä ONVIF-kuvia.",
    "attention": "Vaativat huomiota",
    "available": "Saatavilla",
    "unavailable": "Ei saatavilla",
    "configure": "Määritä",
    "save": "Tallenna",
    "close": "Sulje",
    "onvif": {
      "password": "Salasana",
      "up": "Kallista ylös",
      "zoom_in": "Lähennä",
      "username": "Käyttäjätunnus",
      "left": "Panoroi vasemmalle",
      "zoom_out": "Loitonna",
      "right": "Panoroi oikealle",
      "down": "Kallista alas",
      "port": "ONVIF-portti",
      "add": "Lisää kamera",
      "topics": "tapahtuma-topicia",
      "ptzAvailable": "PTZ saatavilla",
      "profiles": "mediaprofiilia",
      "test": "Testaa yhteys",
      "select": "Käytä tätä kameraa",
      "ptzUnavailable": "Ei PTZ-ominaisuutta",
      "probeReady": "Yhteys varmennettu",
      "relink": "Yhdistä ONVIF-kamera uudelleen",
      "discover": "Etsi paikallisia kameroita",
      "title": "Lisää suora ONVIF-kamera",
      "host": "Kameran paikallinen IP-osoite",
      "name": "Näyttönimi (valinnainen)",
      "ptzControls": "Kameran panorointi, kallistus ja zoomaus",
      "safeDefaults": "Tapahtuma-topicit alkavat vain diagnostiikkana. Valitse hälytyssyöte nimenomaisesti rekisteröinnin jälkeen.",
      "clockProblem": "Kameran kello on väärässä tai sitä ei voi lukea, joten RUBISE ohittaa sen tunnistukset. Aseta kameran päivämäärä ja kellonaika ja tarkista sitten live-tunnistus.",
      "haTransportGuidance": "Avaa Home Assistantissa Asetukset > Laitteet ja palvelut > ONVIF > Määritä. Tapo C200:lle kokeile ensin RTSP-siirtona UDP:tä; UDP-multicast toimitti Person-tapahtumat myös yhdessä testissä, kun taas TCP/HTTP ei. RTSP-siirto ohjaa videota, joten varmista live Person-tapahtuma jokaiselle kameralle ennen hälytyskäyttöä."
    },
    "enable": "Ota käyttöön",
    "disable": "Poista käytöstä",
    "exclude": "Sulje pois",
    "restore": "Palauta",
    "forget": "Unohda",
    "reconcile": "Päivitä ominaisuudet",
    "lifecycle": {
      "managed": "Hallinnoidut",
      "disabled": "Pois käytöstä",
      "excluded": "Suljettu pois"
    },
    "zone": "Vyöhyke",
    "destination": {
      "diagnostics": "Vain diagnostiikka",
      "ignore": "Ohita",
      "alert_only": "Vain huomautus",
      "alarm_sensor": "Hälytysanturi"
    },
    "type": {
      "motion": "Liike",
      "occupancy": "Läsnäolo",
      "sound": "Ääni",
      "tamper": "Peukalointi",
      "custom": "Mukautettu",
      "pet": "Lemmikki",
      "person": "Henkilö",
      "vehicle": "Ajoneuvo",
      "package": "Paketti",
      "doorbell": "Ovikello",
      "intrusion": "Tunkeutuminen",
      "crying": "Vauvan itku",
      "glass_break": "Lasin rikkoutuminen",
      "scene_change": "Näkymän muutos",
      "line_crossing": "Rajanylitys",
      "health_problem": "Kameraongelma"
    },
    "title": "Kamerat",
    "stopTest": "Pysäytä testi",
    "alertOnly": "Vain huomautus",
    "working": "Työstetään...",
    "openCamera": "Avaa kamera",
    "name": "Kameran nimi",
    "destinationLabel": "RUBISE-käyttö",
    "add": "Hallitse kameraa",
    "takeSnapshot": "Ota kuvakaappaus",
    "alarmSensors": "Kameraanturit",
    "lastDetection": "Viimeisin tunnistus",
    "detectionType": "Tunnistuksen tyyppi",
    "managed": "Hallinnoidut kamerat",
    "candidates": "Home Assistantin kamerat",
    "test": "Testaa tunnistukset",
    "group": {
      "home_assistant": "Home Assistantin kamerat",
      "onvif": "Suorat ONVIF-kamerat",
      "manual": "Yleiset / manuaaliset kamerat",
      "unavailable": "Ei saatavilla / vaatii korjausta"
    },
    "discover": "Etsi kameroita",
    "noMedia": "Ei kameraentiteettiä",
    "detectionSource": "Tunnistusentiteetti",
    "snapshotLoading": "Ladataan kuvakaappausta",
    "addManual": "Lisää kameralähde",
    "sourceEventType": "Lähteen tapahtumatyyppi",
    "onvifTopic": "ONVIF-tapahtuman topic",
    "keepZone": "Säilytä nykyinen vyöhyke",
    "detections": "Tunnistuskanavat",
    "mapTopic": "Lisää diagnostiikkana",
    "testObserved": "Havaitut tunnistukset",
    "addDetection": "Lisää tunnistuslähde",
    "unknownTopics": "Kartoittamattomat ONVIF-topicit",
    "snapshotAlt": "Kameran asennuksen kuvakaappaus",
    "saved": "Kameran asetukset tallennettu.",
    "identity": "Vakaa lähteen tunniste",
    "empty": "Kameroita ei ole vielä hallinnoitu.",
    "cameraEntity": "Home Assistantin kameraentiteetti (valinnainen)",
    "errors": {
      "onvif_ptz_busy": "Toinen PTZ-liike on käynnissä.",
      "onvif_credentials_invalid": "Anna kameran käyttäjätunnus ja salasana.",
      "onvif_endpoint_invalid": "Anna kelvollinen paikallinen ONVIF-isäntä ja -portti.",
      "onvif_connect_timeout": "ONVIF-kamera ei vastannut ajoissa.",
      "onvif_ptz_failed": "PTZ-komento epäonnistui. Tunnistus ei häiriinny.",
      "onvif_endpoint_already_managed": "RUBISE hallinnoi jo tätä ONVIF-päätepistettä.",
      "sensor_binding_conflict": "Tämä entiteetti on jo sidottu toiseen hallinnoituun anturiin.",
      "camera_zone_required": "Valitse vyöhyke, ennen kuin käytät tätä tunnistusta hälytykseen.",
      "camera_test_already_active": "Kameratunnistuksen testi on jo käynnissä. Pysäytä se ensin.",
      "onvif_discovery_failed": "ONVIF-etsintä epäonnistui; anna kameran osoite käsin.",
      "camera_detection_entity_missing": "Tunnistusentiteetti ei ole tällä hetkellä saatavilla Home Assistantissa.",
      "onvif_probe_busy": "Liian monta kameran yhteystestiä on käynnissä. Yritä hetken kuluttua uudelleen.",
      "onvif_ptz_unsupported": "Tämä kameraprofiili ei tue turvallista jatkuvaa PTZ-liikettä.",
      "camera_detection_source_conflict": "Tämä tunnistuslähde on jo määritetty toiselle kameran kanavalle.",
      "camera_save_failed": "Kameran asetuksia ei voitu tallentaa. Muutoksia ei otettu käyttöön.",
      "onvif_discovery_unavailable": "Paikallinen ONVIF-etsintä ei ole saatavilla; anna kameran osoite käsin.",
      "onvif_connect_failed": "ONVIF-kameraan ei saatu yhteyttä. Tarkista sen osoite ja tunnistetiedot.",
      "camera_event_type_required": "Anna tarkka lähteen tapahtumatyyppi, ennen kuin käytät tätä tapahtumaa huomautuksiin tai hälytyksiin.",
      "onvif_already_in_home_assistant": "Tämä ONVIF-kamera on jo määritetty Home Assistantissa. Käytä sen HA-entiteettejä.",
      "onvif_dependency_unavailable": "Valinnaista ONVIF-kirjastoa ei voitu asentaa. Home Assistantin kameratunnistukset eivät häiriinny.",
      "onvif_ptz_stop_failed": "PTZ-pysäytyskomento epäonnistui. Tarkista kameran asento; laitteen aikakatkaisun pitäisi pysäyttää liike."
    },
    "onvifItem": "ONVIF-tapahtumakohde (tarkka syöte, esim. ishuman)",
    "snapshotPrivacy": "RUBISE ei tallenna tätä asennuksen esikatselua.",
    "error": "Kameratoimintoa ei voitu suorittaa loppuun.",
    "snapshotUnavailable": "Home Assistant ei tarjoa kuvakaappausvälityspalvelinta tälle kameralle.",
    "forgetConfirm": "Unohdetaanko tämä kamera ja kaikki tallennetut suorien ONVIF-yhteyksien tunnistetiedot?",
    "snapshotFailed": "Kuvakaappauspyyntö epäonnistui; kameratunnistus ei häiriinny.",
    "noDetections": "Tunnistuslähteitä ei ole määritetty. Lisää tuettu Home Assistant -entiteetti.",
    "discoveryUnavailable": "Kameroiden etsintä ei ole saatavilla. Hallinnoidut kameratunnistukset pysyvät aktiivisina.",
    "intro": "Käytä kameratunnistuksia hälytysantureina ja huomautuksina. Home Assistant hoitaa live-videon.",
    "manualMediaNote": "Pelkät videolähteet eivät tarjoa tunnistuksia. Sido binary sensor- tai event-entiteetti hälytyskäyttöä varten.",
    "monitor": "Valvonta",
    "manage": "Hallinta",
    "previous": "Edellinen",
    "next": "Seuraava",
    "seconds": "sekuntia",
    "off": "Pois",
    "detectedAt": "Havaittu",
    "capturedAt": "Otettu",
    "refreshPreview": "Päivitä still-kuva",
    "noPreview": "Ei vielä esikatselua",
    "captureFailed": "Kuvan otto epäonnistui",
    "eventStills": "Tunnistusten still-kuvat",
    "captureInterval": "Automaattinen esikatselu",
    "noEventStills": "Ei tunnistusten still-kuvia",
    "captureQueued": "Still-kuvan otto jonossa.",
    "eventStillAlt": "Kameratunnistuksen still-kuva",
    "captureOnDetection": "Ota still-kuva tästä tunnistuksesta",
    "actionsMore": "Lisää toimintoja",
    "overview": "Yleiskatsaus",
    "diagnostics": "Diagnostiikka",
    "useForAlerts": "Anturihuomautukset",
    "useForAlarm": "Hälytyksen laukaisu",
    "observedLive": "Tosiaikainen toiminta havaittu",
    "inferredType": "Tyyppi päätelty nimestä",
    "advertisedOnly": "Saatavilla, ei vielä havaittu",
    "addOrRepairSource": "Lisää tai korjaa tunnistuslähde",
    "advancedSource": "Lähteen tiedot ja manuaalinen kartoitus",
    "neverObserved": "Tunnistustoimintaa ei ole vielä tallennettu",
    "motionWarning": "Yleinen liike voi laueta hyönteisistä, lemmikeistä tai kameran herkkyydestä. Varmista oikeat tapahtumat, ennen kuin käytät sitä hälytykseen.",
    "access": "Mobiilipääsy",
    "mobileControls": "Mobiilin kameran ohjaimet",
    "mobileAccess": "Kuka voi katsoa tätä kameraa",
    "mobileAccessModes": {
      "admin_only": "Vain ylläpitäjät",
      "all": "Kaikki mobiiliprofiilit",
      "restricted": "Vain valitut käyttäjät"
    },
    "mobileAccessAllow": "Sallitut käyttäjät",
    "mobileAccessMode": "Katselukäytäntö",
    "mobileAccessDeny": "Suljetut käyttäjät",
    "addCatalogDetection": "Lisää luettelosta",
    "addManualDetection": "Lisää käsin"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Tallennustila {used}; palautus {recovery}; vapaana {free}",
      "capacityForecast": "Päiväkirjan kasvu {daily}/pv; varakapasiteetti {days} päivää (ei vapautusta)",
      "capacityWarning": "Tallennustila voi saavuttaa päiväkirjan varan 7 päivän sisällä.",
      "pendingMutations": "Odottaa {count}; arvioitu koko {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Vienti mahtuu tuojan rajoihin.",
      "importWarning": "Vienti on tuojan rajojen lähellä tai ulkopuolella, tai yhteensopivuus on tuntematon.",
      "importNearLimit": "Vienti mahtuu, mutta on lähellä tuojan kokorajaa.",
      "importIncompatible": "Vienti ei täytä nykyisiä tuojan rajoja tai skeemaa.",
      "importUnknown": "Viennin yhteensopivuus on tuntematon, koska HTTP-raja ei ole saatavilla."
    }
  }
};
