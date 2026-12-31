# Troubleshooting

Find your problem below and work through its checks in order. Most tabs in the
panel also have **? Help**, with troubleshooting for that tab.

## First checks

These cause most problems, so check them first:

1. **Overview → Needs Attention and System Health.** RUBISE lists most
   problems there, with what to do. See [Overview](panels/overview.md).
2. **Is the sensor working in Home Assistant?** If its state doesn't change
   in Home Assistant, RUBISE can't see it either.
3. **Is the sensor in a zone, and is that zone on in the mode you armed?**
   See [Modes → How a sensor is checked](panels/modes.md#how-a-sensor-is-checked).
4. **For phones:** run **Settings → Phone readiness** in the app. See the
   [app guide](https://rubise.eu/app/).
5. **Did you just change something?** Refresh the browser. Some changes need
   **Reload Integration**.

## Installing and the panel

### Home Assistant doesn't list RUBISE when adding an integration

- Check that the files are in `custom_components/home_alarm`, with
  `manifest.json` directly inside `home_alarm`.
- Restart Home Assistant, then try again.
- Check the Home Assistant log for errors from `home_alarm`.

The warning that RUBISE is a custom integration is normal.

### The panel doesn't load or looks out of date

1. Hard-refresh the browser.
2. Reload the integration: **Settings → Devices & services → RUBISE Home Alarm
   → ⋮ → Reload**.
3. If that doesn't help, restart Home Assistant.
4. Check the Home Assistant log, and the browser console, for errors.

After an update, Home Assistant can keep old JavaScript in the browser. A hard
refresh usually fixes this.

### Something changed in another browser while I was editing

[System](panels/system.md) → System & Diagnostics → **Panel synchronization**
shows **External changes detected**. Keep your edits or load the new version.

### Configuration Lock blocks my changes

Enter an admin PIN or the Config Lock password when asked. If you are locked
out, use **Settings → Devices & services → RUBISE Home Alarm → Configure** for
the recovery reset; see [System](panels/system.md#configuration-lock).

### When to restart Home Assistant

Reloading the integration is usually enough. Sidebar panel changes need only
**Reload Integration** and a browser refresh. Restart Home Assistant after you
update RUBISE, if the Alarm Card still doesn't load after a browser refresh,
or when an error persists after a reload.

## Sensors and arming

### A sensor reports but the alarm doesn't react

Check, in order:

1. The sensor is **enabled** in [Sensors](panels/sensors.md) and not
   **Alert-only**.
2. It is in a zone, and that zone is on in the current mode in
   [Modes](panels/modes.md).
3. The mode doesn't list it under **Sensor exceptions**.
4. An entry delay may be running. The alarm triggers when it ends.
5. The contact was open when you armed, so it was **bypassed until it
   closes**.
6. The zone has **Needs a second sensor** turned on.
7. The sensor is a remote. Remotes never trigger.

**Sensors → Help → Troubleshooting** traces a sensor from its source to the
alarm.

### A sensor never reports

- **Home Assistant entity**: check that the entity itself changes in Home
  Assistant. If it doesn't, fix it in its own integration first.
- **MQTT**: open [MQTT Manager](panels/mqtt.md) → Diagnostics. Check the topic,
  whether messages arrive, and why they were ignored or rejected.
- **RF Bridge**: see [RF Bridge](#rf-bridge) below.
- **Zigbee**: pair the sensor in ZHA or Zigbee2MQTT first. Then add it as a
  Home Assistant entity, or import it in MQTT Manager. Use one path per
  sensor.

### A door shows open when it is closed

Fix the mapping on the binding: **Edit binding** in Sensors, **Swap the two
values** in the MQTT setup, or the open/closed mapping in RF Bridge. A
Zigbee2MQTT contact reports `contact: true` when **closed**.

### Every opening is recorded twice

The same physical sensor is connected twice. For example, it is a Home
Assistant entity and an MQTT binding, or a RUBISE RF Bridge entity added back
in Devices. Keep one and delete the other.

### Arming warns about open doors, or a sensor shows Unavailable

The contact was open, or its position is unknown. Close it, or choose how to
handle open contacts in [Modes](panels/modes.md#open-doors-and-windows). An
**Unavailable** contact needs its source fixed. A Zigbee2MQTT sensor reports
offline only when device availability is turned on.

### The alarm doesn't stop after the trigger timeout

With **Auto-reset after timeout** off (the default), the alarm stays
triggered until someone disarms; the timeout only makes reminders possible.
With it on, the alarm doesn't disarm either: it re-arms in the mode it was
in. See [Modes](panels/modes.md#timing).

## Notifications

### An alert doesn't arrive

1. **Enable notifications** is on in [Notifications](panels/notifications.md)
   → General.
2. The event's rule is on and routes to a group or device.
3. The group contains the device, and the device is **enabled**. New devices
   start disabled.
4. The person isn't marked **Absent** in [Users](panels/users.md).
5. **Test** from Devices → Notification Devices works.
6. The phone allows notifications from the app.

Then check Notifications → History. **Accepted** means Home Assistant took the
message. **Skipped** says why it wasn't sent. For the RUBISE app, run
**Settings → Phone readiness → Run readiness check** on the phone.

**Notifications → Help → Troubleshooting** has the full decision tree.

### Home Assistant says a phone doesn't confirm alarms

RUBISE adds a notice under **Settings → System → Repairs** when a phone
doesn't confirm three alarm alerts in a row. The notice says which case it is:

| Notice | What to do |
| --- | --- |
| **may have an old registration** | The app was probably installed again and its old registration is still there. In [Devices](panels/devices.md#connect-a-phone) → Notification Devices → App registrations, revoke the older one. |
| **has no backup delivery for alarm alerts** | Alerts only reach this phone while the app is connected. On the phone, choose a push service in **Settings → Advanced → Delivery readiness → Push service**. |
| **is not confirming alarm alerts** | Backup delivery is on, but nothing was confirmed. Open the app on that phone, check that it is signed in, and run **Settings → Phone readiness**. On an Alarm Panel, look at **Settings → Alarm Panel** instead. |

The notice goes away when the phone confirms its next RUBISE notification, or
within five minutes after you revoke the phone.

### An alert is silent, or isn't loud enough

- The alarm uses the device's **Default notification mode**. SOS and Sensor
  Alerts use the per-severity settings.
- **Volume override** must be on for that device and severity, and the mode
  must be Sound.
- **Android**: the notification channel settings on the phone have the final
  say.
- **iOS**: Critical Alerts must be allowed for the app.
- If the platform isn't detected, set it on the device: **Android alarm
  stream** or **iOS critical alert**.

### The entry delay message arrives, but the reminder doesn't

Check, in order:

1. Reminders are **off by default**: turn them on under **Notifications → Rules → Repeat / reminder policies**.
2. Reminders only start once the alarm is **triggered**.
3. By default the first reminder waits until the mode's **trigger timeout**
   ends (300 seconds), not from the moment of triggering. Choose a custom
   delay in Reminder to start sooner.
4. With **Auto-reset after timeout** on, there are never reminders: the
   alarm re-arms instead.
5. With **Require new sensor activity** on (the default), a reminder needs a
   new sensor report after the cooldown.

### A Sensor Alert doesn't fire

- **Enable sensor alerts** is on, and so is the rule.
- The schedule is active now, in Home Assistant's time zone.
- The cooldown has passed for that sensor.
- The rule has an enabled recipient. A rule whose recipient was removed is
  suspended.

### A browser (HTML5) notification target needs attention

Follow the repair steps in
[Notifications](panels/notifications.md#fix-a-browser-html5-target).

## Phone app and departure

### The app can't connect

Open the same Home Assistant URL in the phone's browser. Check that it reaches
the right Home Assistant and that the certificate is trusted. Use an HTTPS
address for alarm controls.

### The app connects but the arm buttons are grayed out

The phone needs an approved role. A personal phone must be assigned to a
RUBISE user in [Devices](panels/devices.md#connect-a-phone) → App
registrations.

### Phone departure doesn't arm

- The rule is enabled, and its safety acknowledgement is ticked.
- The phone was **Home** before it left, and its state isn't `unknown` or
  `unavailable`.
- After a Home Assistant restart, phones already away must come home and leave
  again.
- After you disarm by hand, the phone must come home and leave again.
- **Household check**: someone else in the household is still home.
- The phone reports location in the background. Check battery saving,
  background location permission and mobile data.
- A Person with a Wi-Fi or Bluetooth tracker can stay Home longer than the
  phone's GPS.

**Set up & test → Run safe readiness test** in
[Recipes](panels/recipes.md) shows what is blocking it, without arming.

## Devices and hardware

### A Home Assistant entity is missing in Devices

Select refresh. Check that the entity exists and is a type Devices supports.
Numeric sensors need a threshold or template `binary_sensor` first.

### An ESPHome keypad says it is waiting for Home Assistant

- The node is online, and its API encryption key matches.
- **Allow the device to perform Home Assistant actions** is on in its ESPHome
  integration options.
- The managed device is enabled, and its node prefix matches the node.
- **Reload bridge** in [ESPHome Manager](panels/esphome.md).

An ESPHome `connection refused` message means no device answered at that
address. Check power, the IP address, and that two node names don't resolve to
the same address.

### A fingerprint reader isn't ready

In [Credential Manager](panels/credentials.md), **Refresh firmware status**
runs a live check. Check the UART TX/RX pins, 57,600 baud, the power supply and
the free slots. Enhanced-protection readers stay blocked until the module shows
**Protected** in ESPHome Manager.

### RF Bridge

**RF Bridge → Help → Troubleshooting** and **Diagnostics** first. Then check:

1. The receiver produces activity, and RF Bridge is enabled in Settings.
2. The code is linked to the right paired sensor.
3. The sensor appears in the main Sensors tab, is enabled, and is in a zone
   that the current mode uses.
4. Diagnostics shows the code as a trusted trigger, not an anomaly or a
   battery or tamper code.

For a door, open and close it a few times, a few seconds apart, so both states
are learned. If it reports the wrong way round, swap the mapping rather than
pairing again. Never post raw RF codes in public support requests.

### MQTT command not accepted

The result topic says why. Check that commands are enabled, the topic matches
exactly, a PIN is included, the mode is enabled, and **Allowed sources**
includes the sender. See [MQTT reference](reference/mqtt.md#troubleshooting).

## SOS and History

### An SOS incident won't clear

Clearing needs an administrator by default, or the SOS incident control PIN
if you turned it on. Acknowledging doesn't clear. See
[SOS / Duress](panels/sos.md#incidents).

### History shows old sensors in the Heatmap

**Show all analytics rows** may be on. Hidden rows can be restored from
**Maintenance → Heatmap display**. Hiding a row deletes nothing.

### Restore shows warnings

Read the preview. Prefer **Selective replace** unless you mean to replace
everything, and export a fresh backup before restoring.
