# MQTT Manager

MQTT Manager connects RUBISE to devices and systems that use MQTT, a messaging
system many smart-home devices share.

You only need this tab if you already use MQTT, for example with Zigbee2MQTT,
Tasmota, Shelly, an MQTT keypad, or another system that should follow the
alarm. If your sensors already show up as Home Assistant entities, add them from
[Devices](devices.md) and skip this tab.

It can read sensors straight from MQTT, publish the alarm state, accept
commands from a keypad and read MQTT tag readers. Everything is off by default,
so turn on only what you use.

RUBISE works through Home Assistant's own MQTT integration. It doesn't open its
own broker connection or store broker passwords. The
**broker** is the program that passes MQTT messages around, usually the
Mosquitto add-on. Set it up in Home Assistant under **Settings → Devices &
services → MQTT**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-mqtt-manager-dark.webp">
  <img src="../images/manual/tab-mqtt-manager-light.webp" width="760" alt="The MQTT Manager tab with the bridge status and its Publishing, Commands, Sensors, Tag Readers, Diagnostics, Discovery, Advanced and Help sections.">
</picture>

## The sections

| Section | What it is for |
| --- | --- |
| **Overview** | Bridge status, warnings, **Test publish** and **Reload MQTT bridge**. Shows **Get started with MQTT sensors** until MQTT is connected and every MQTT sensor is in a zone. |
| **Publishing** | Publishes the alarm state, status and events for other systems. |
| **Commands** | Accepts arm and disarm commands on a topic. Off by default. |
| **Sensors** | MQTT sensors and their health, **Add MQTT sensor** and the Zigbee2MQTT import. |
| **Tag Readers** | RFID or NFC readers that send a tag ID over MQTT. |
| **Diagnostics** | What arrived on each topic, and why a message was accepted, ignored or rejected. |
| **Discovery** | Publishes RUBISE entities through MQTT Discovery for another consumer. Advanced. |
| **Advanced** | Topic summary and example payloads. |
| **Help** | Broker setup, your live topics and copy-ready examples. |

If the status says **MQTT unavailable**, Home Assistant's MQTT integration isn't
loaded or connected. The alarm works normally, but MQTT features are paused.

## Common tasks

### Add an MQTT sensor

Open **Sensors → Add MQTT sensor**. The guided setup:

1. **Checks that RUBISE can listen.** The MQTT integration must be set up and
   connected, and RUBISE's MQTT sensor input on. Each check has a button to
   fix it.
2. **Asks for the device type**: Zigbee2MQTT, Tasmota, Tasmota RF bridge,
   ESPHome, Shelly, OpenMQTTGateway, rtl_433 or another device.
3. **Listens** for up to two minutes while you trigger the sensor. The device
   that changed last is marked **Most likely**.
4. **Confirms both states.** For a door, close it again until **Both states
   seen** appears. **Swap the two values** fixes a reversed sensor.
5. **Protection.** Choose a zone, or **Notify me any time** for smoke, leak and
   CO sensors. That makes the sensor alert-only, with a Sensor Alert that is
   always on. Each choice shows what happens in every arm mode.
6. **Name** it, then trigger it once more to confirm RUBISE hears it.

Zigbee2MQTT reports `"contact": true` when the door is **closed**. The setup
already maps this correctly. Don't invert it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mqtt-sensor-list-dark.webp">
  <img src="../images/manual/mqtt-sensor-list-light.webp" width="760" alt="Three MQTT sensors, all online, with topic, battery and state, and Listen and Edit in Sensors buttons.">
</picture>

### Import all your Zigbee2MQTT sensors

In the guided setup, choose **Zigbee2MQTT**, enter the base topic (usually
`zigbee2mqtt`) and select **Import devices**. Choose the protection for each
sensor and import. The last step, **Test**, asks you to trigger each sensor.

If the list doesn't load, check that Zigbee2MQTT uses the same broker as Home
Assistant and that the base topic matches. Turn on device availability in
Zigbee2MQTT if you want RUBISE to see sensors going offline.

If Home Assistant already shows the sensor as an entity (through ZHA, or
Zigbee2MQTT's own discovery), you can add that entity in
[Devices](devices.md) instead. You don't need both. Use one path per
sensor.

### Map a topic by hand

**Set it up manually instead**, or **Sensors → Edit sensor → MQTT state
topic**, lets you enter the topic, text payloads such as `OPEN` and `CLOSED`,
or a JSON field. See the [MQTT reference](../reference/mqtt.md).

### Connect an MQTT keypad or alarm panel

1. In **Commands**, turn on commands.
2. Set **Command format** to **Compatible** for a standard MQTT keypad or Home
   Assistant's MQTT alarm panel. The default, strict format needs a request ID
   and an expiry on every command.
3. Keep **Require PIN for commands** on. Disarm always needs a code in
   Compatible mode.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mqtt-commands-dark.webp">
  <img src="../images/manual/mqtt-commands-light.webp" width="760" alt="Command format set to Compatible, with the standard command names and an example for Home Assistant's MQTT alarm panel.">
</picture>

Commands use the same PIN check, lockout and roles as every other control.
Retained command messages are ignored. Anyone who can publish to the command
topic can try commands, so protect the broker with a password and keep it on a
trusted network.

### Add an MQTT tag reader

In **Tag Readers**, add a reader with its exact topic. Wildcards aren't
allowed. Choose a mode:

- **Identify only**: records who scanned. This is the safe default.
- **Authenticate pending action**: a known tag allows the person's next arm or
  disarm at a control for 30 seconds.
- **Direct action**: requests the configured action at once.

A reader may say it was set to one mode earlier but still works as another.
Older versions saved that choice without applying it. Pick the mode you want.
If it says reader trust is too low for the mode, raise the trust in
[Credential Manager](credentials.md).

Then enroll tags in [Credential Manager](credentials.md). Never retain a tag
scan message. Unknown tags do nothing.

### Let another system follow the alarm

**Publishing** sends the alarm state, a status message and alarm events to MQTT
topics. Turn it on when something outside Home Assistant (a wall display, a
second system, Node-RED) should know when the alarm arms, disarms or triggers.
The topics and payloads are in the [MQTT reference](../reference/mqtt.md).
**Test publish** in Overview sends a test message.

### Report sensors through one shared topic (advanced)

**Advanced: shared sensor event topic** lets any device or script report for a
RUBISE sensor by sending a message to `home_alarm/sensor_event` with the
sensor's ID. It suits [custom sensors](sensors.md#add-a-custom-sensor). For a
normal device, a per-sensor binding (Add MQTT sensor) is simpler.

### Publish entities for another system

**Discovery** publishes RUBISE's alarm panel and sensors over MQTT Discovery, for
example for a second Home Assistant. Turn it on only when another consumer
should create those entities. Use the source filters so you don't publish
entities it already has.

## Diagnostics

If the broker is connected but a sensor never changes:

1. Open **Diagnostics** and check the exact topic RUBISE subscribes to.
2. Check whether messages arrive, and why each was accepted, ignored or
   rejected.
3. On the sensor card, **Listen for the next message** watches the binding for
   two minutes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mqtt-diagnostics-dark.webp">
  <img src="../images/manual/mqtt-diagnostics-light.webp" width="760" alt="MQTT diagnostics for two sensors: the topic, the open and closed values it expects, the last result, and buttons to listen or test a payload.">
</picture>

A battery or availability message doesn't prove the contact works. Check that
both open and closed arrive.

MQTT sensor cards show online state, battery, tamper and the last message.
Offline, silent, low-battery and tamper problems send a notification through
the **Sensor anomaly** rule in [Notifications](notifications.md).

## Technical details

- **Publishing defaults:** base topic `home_alarm`, QoS 1. State and status
  are retained, events aren't, and availability (`online` / `offline`) is
  always retained. Sensor-activity publishing is off by default. A message
  that names duress is never retained, and any stored one is wiped at startup.
  An ordinary SOS event is retained only if you turn on event retention.
- **Commands** need a PIN for arming *and* disarming by default, which is
  stricter than the External Platforms default. The External Platforms policy
  doesn't apply here. A code that is sent is always checked, even when
  commands without a PIN are allowed.
- **Discovery** uses the `homeassistant` prefix with retained configs:
  `<prefix>/alarm_control_panel/rubise_home_alarm/config` (unique ID
  `rubise_home_alarm_alarm`) and `<prefix>/binary_sensor/rubise_home_alarm_<slug>/config`
  (unique ID `rubise_home_alarm_sensor_<slug>`), on the device
  `rubise_home_alarm`.
- **Upgrading from SPIKE IDs:** an install that published discovery under the
  old `spike_home_alarm` IDs migrates once, on its next publish. It clears
  the old retained configs, waits 3 seconds so the consumer can remove the
  old entities, then publishes the new ones with `default_entity_id` set to
  the old entity ID, and with the old device identifier added, so
  automations and the device carry over. On the consumer, settings made on
  the old *entities* themselves (a custom name, icon or area) need setting
  again. Keeping the entity ID needs Home Assistant 2025.10 or later on the
  consumer.
  Sensors from the built-in RF Bridge are always left out. Binary sensors
  have no state unless **Publish per-sensor state topics** is on. Then a
  sensor that reads Home Assistant entities shows their current state right
  away; the others wait for their first report. The discovered
  panel sends JSON commands with a 30-second expiry.
- **Add MQTT sensor** listens for 120 seconds by default (up to 300).
- **After a broker outage:** a door that was closed and is now stored as open
  counts as opened, and can trigger the alarm if it is armed.
- **Silent-sensor check:** per binding, off by default (`supervision_hours`
  0). It runs every 5 minutes, and its timer restarts when Home Assistant
  restarts. Health notifications repeat at most every 30 minutes.

Every topic and payload is in the [MQTT reference](../reference/mqtt.md).

## Help

**Help** explains where the broker runs, lists your configured topics and gives
copy-ready commands for PowerShell and Linux. It can explain why a payload was
rejected. Opening it doesn't publish anything or change settings.

## Related

- [MQTT reference](../reference/mqtt.md): every topic, payload and command
  result.
- [Sensors](sensors.md), [Credential Manager](credentials.md)
